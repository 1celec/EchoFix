/*
 * Main-process side: runs the PowerShell helper and talks to it over
 * newline-delimited JSON on stdin/stdout.
 */

import { spawn, type ChildProcessWithoutNullStreams } from "child_process";
import { app, type IpcMainInvokeEvent } from "electron";
import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "fs";
import { join } from "path";

import { BRIDGE_SCRIPT } from "./bridge";

const SCRIPT_NAME = "EchoFixBridge.ps1";
const FIRST_CALL_TIMEOUT = 40000;
const CALL_TIMEOUT = 8000;

interface Pending {
    resolve: (value: any) => void;
    reject: (err: any) => void;
    timer: NodeJS.Timeout;
}

let child: ChildProcessWithoutNullStreams | null = null;
let outBuf = "";
let seq = 0;
let firstCallDone = false;
let starting: Promise<void> | null = null;
let readyResolve: (() => void) | null = null;
let readyReject: ((err: any) => void) | null = null;
const pending = new Map<number, Pending>();

function appDataDir(): string {
    return process.env.APPDATA || join(process.env.USERPROFILE || ".", "AppData", "Roaming");
}

function pluginDir(): string {
    const dir = join(appDataDir(), "Vencord", "EchoFix");
    try {
        mkdirSync(dir, { recursive: true });
    } catch { }
    return dir;
}

function ensureScript(): string {
    const dir = pluginDir();
    const path = join(dir, SCRIPT_NAME);
    try {
        if (readFileSync(path, "utf8") === BRIDGE_SCRIPT) return path;
    } catch { }

    writeFileSync(path, BRIDGE_SCRIPT, "utf8");

    // the cached compiled core is only valid for the script that produced it
    try {
        unlinkSync(join(dir, "EchoFixCore.dll"));
    } catch { }

    return path;
}

function failAll(reason: string) {
    for (const [, p] of pending) {
        clearTimeout(p.timer);
        p.reject(new Error(reason));
    }
    pending.clear();
    if (readyReject) {
        readyReject(new Error(reason));
        readyReject = null;
        readyResolve = null;
    }
}

function handleLine(line: string) {
    const text = line.trim();
    if (!text) return;

    let msg: any;
    try {
        msg = JSON.parse(text);
    } catch {
        return;
    }

    if (msg.event === "ready") {
        if (readyResolve) {
            readyResolve();
            readyResolve = null;
            readyReject = null;
        }
        return;
    }

    const p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    clearTimeout(p.timer);

    if (msg.ok) p.resolve(msg.data);
    else p.reject(new Error(msg.error || "bridge error"));
}

function kill() {
    const proc = child;
    child = null;
    starting = null;
    firstCallDone = false;
    outBuf = "";
    failAll("bridge stopped");
    if (proc) {
        try { proc.stdin.end(); } catch { }
        try { proc.kill(); } catch { }
    }
}

function start(): Promise<void> {
    if (child && !child.killed) return Promise.resolve();
    if (starting) return starting;

    starting = new Promise<void>((resolve, reject) => {
        readyResolve = resolve;
        readyReject = reject;

        let proc: ChildProcessWithoutNullStreams;
        try {
            proc = spawn(
                "powershell.exe",
                ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ensureScript()],
                { windowsHide: true, stdio: ["pipe", "pipe", "pipe"] }
            );
        } catch (e) {
            starting = null;
            readyResolve = null;
            readyReject = null;
            reject(e);
            return;
        }

        child = proc;
        outBuf = "";

        proc.stdout.setEncoding("utf8");
        proc.stdout.on("data", (chunk: string) => {
            outBuf += chunk;
            let idx: number;
            while ((idx = outBuf.indexOf("\n")) !== -1) {
                const line = outBuf.slice(0, idx);
                outBuf = outBuf.slice(idx + 1);
                handleLine(line);
            }
        });

        proc.stderr.setEncoding("utf8");
        proc.stderr.on("data", () => { /* ignored, failures surface on stdout */ });

        proc.on("exit", () => {
            if (child === proc) {
                child = null;
                starting = null;
                firstCallDone = false;
            }
            failAll("bridge exited");
        });

        proc.on("error", (e: Error) => {
            if (child === proc) {
                child = null;
                starting = null;
            }
            if (readyReject) {
                readyReject(e);
                readyReject = null;
                readyResolve = null;
            }
        });

        // if the helper never says "ready", do not hang forever
        setTimeout(() => {
            if (readyResolve) {
                readyResolve();
                readyResolve = null;
                readyReject = null;
            }
        }, FIRST_CALL_TIMEOUT);
    });

    return starting;
}

async function request(cmd: string, cfg?: any): Promise<any> {
    await start();

    const proc = child;
    if (!proc) throw new Error("bridge is not running");

    const id = ++seq;
    const payload = JSON.stringify({ id, cmd, cfg }) + "\n";
    const timeout = firstCallDone ? CALL_TIMEOUT : FIRST_CALL_TIMEOUT;

    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            pending.delete(id);
            reject(new Error("EchoFix bridge timed out"));
            // a stuck helper is worse than a restart: drop it so the next call
            // spawns a clean one instead of queueing behind a dead pipe
            kill();
        }, timeout);

        pending.set(id, { resolve, reject, timer });

        try {
            proc.stdin.write(payload);
            firstCallDone = true;
        } catch (e) {
            clearTimeout(timer);
            pending.delete(id);
            reject(e);
        }
    });
}

try {
    if (app && typeof app.on === "function") {
        app.on("before-quit", () => kill());
    }
} catch { }

/*
 * Every export below is registered with ipcMain.handle, which always passes the
 * IPC event as the first argument. The parameter has to be declared here or the
 * event silently takes the place of the real argument and every call falls back
 * to the default settings.
 */

export function ping(_event: IpcMainInvokeEvent) {
    return request("ping");
}

export function status(_event: IpcMainInvokeEvent, cfg: any) {
    return request("status", cfg);
}

export function fix(_event: IpcMainInvokeEvent, cfg: any) {
    return request("fix", cfg);
}

export function undo(_event: IpcMainInvokeEvent, cfg: any) {
    return request("undo", cfg);
}

export function scan(_event: IpcMainInvokeEvent) {
    return request("scan");
}

export function dispose(_event: IpcMainInvokeEvent) {
    kill();
}

export function restart(_event: IpcMainInvokeEvent) {
    kill();
    return request("ping");
}
