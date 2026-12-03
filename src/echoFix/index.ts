/*
 * EchoFix - mutes Discord on the virtual output device that feeds the screen
 * share, which is what produces the repeating echo.
 *
 * The button is placed next to the close control of an active screen share and
 * falls back to the voice panel when nothing is being shared.
 */

import definePlugin, { PluginNative } from "@utils/types";
import { ApplicationStreamingStore, showToast, UserStore } from "@webpack/common";

import { currentCfg, settings } from "./settings";

type EchoNative = PluginNative<typeof import("./native")>;

/**
 * Resolved on use, never at module load: the helper map is built by the preload
 * script, so a module-level read can capture undefined and stay broken forever.
 */
function native(): EchoNative {
    const g: any = typeof VencordNative === "undefined" ? null : (VencordNative as any);
    const helpers: any = g?.pluginHelpers;
    const api = helpers?.EchoFix ?? helpers?.echoFix;

    if (!api) {
        const known = helpers ? Object.keys(helpers).join(", ") : "none";
        throw new Error("جسر EchoFix غير متاح (المتاح: " + known + "). سكّر ديسكورد من أيقونة التراي ثم افتحه من جديد.");
    }

    return api;
}

const ICON_ATTRS = 'width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

const ICON_SOUND = `<svg xmlns="http://www.w3.org/2000/svg" ${ICON_ATTRS}><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9 9 0 0 1 0 13.2"/></svg>`;
const ICON_MUTED = `<svg xmlns="http://www.w3.org/2000/svg" ${ICON_ATTRS}><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;

const COLOR_IDLE = "var(--interactive-normal, #b5bac1)";
const COLOR_OK = "var(--status-positive, #23a55a)";
const COLOR_BAD = "var(--status-danger, #f23f43)";

let host: HTMLElement | null = null;
let button: HTMLButtonElement | null = null;
let anchorRef: HTMLElement | null = null;
let observer: MutationObserver | null = null;
let heartbeat: ReturnType<typeof setInterval> | null = null;
let watcher: ReturnType<typeof setInterval> | null = null;
let syncTimer: ReturnType<typeof setTimeout> | null = null;

let fixedState: boolean | null = null;
let pauseUntil = 0;
let nextAutoAt = 0;
let autoFailures = 0;
let lastAction = 0;

function paint() {
    const btn = button;
    if (!btn) return;

    if (fixedState === true) {
        btn.innerHTML = ICON_MUTED;
        btn.style.color = COLOR_OK;
        btn.title = "EchoFix — الصدى مقطوع ✔ (كليك يلغي الكتم)";
    } else if (fixedState === false) {
        btn.innerHTML = ICON_SOUND;
        btn.style.color = COLOR_BAD;
        btn.title = "EchoFix — الصدى راجع ✖ (كليك يصلّح)";
    } else {
        btn.innerHTML = ICON_SOUND;
        btn.style.color = COLOR_IDLE;
        btn.title = "EchoFix — دسكورد ما يطلع صوت على الجهاز المختار حالياً";
    }
}

async function refresh() {
    try {
        const res = await native().status(currentCfg());
        fixedState = res?.fixed ?? null;
    } catch {
        fixedState = null;
    }
    paint();
}

function startFix() {
    const now = Date.now();
    if (now - lastAction < 150) return;
    lastAction = now;

    // flip the icon right away; the helper catches up in a few ms and any real
    // failure is reported by its own toast
    fixedState = true;
    pauseUntil = 0;
    nextAutoAt = 0;
    autoFailures = 0;
    paint();

    let api: EchoNative;
    try {
        api = native();
    } catch (e: any) {
        fixedState = null;
        paint();
        showToast({ text: "EchoFix: " + (e?.message ?? e), variant: "critical" });
        return;
    }

    void api.fix(currentCfg())
        .then((res: any) => {
            const devices: any[] = res?.devices ?? [];
            const found = devices.reduce((a: number, d: any) => a + (d.found || 0), 0);

            if (found > 0) {
                showToast({ text: "EchoFix: الصدى انقطع ✔", variant: "success" });
                return;
            }

            fixedState = null;
            paint();

            // nothing was muted - say why, precisely, and point at the endpoint
            // that is actually carrying Discord audio when there is one
            const elsewhere: any[] = res?.elsewhere ?? [];
            if (elsewhere.length) {
                showToast({
                    text: "EchoFix: دسكورد يشتغل على «" + elsewhere[0].name + "» مو على «"
                        + currentCfg().sonarPattern + "». بدّله من إعدادات البلقن.",
                    variant: "critical"
                });
                return;
            }

            if (!devices.length) {
                const available: string[] = res?.available ?? [];
                showToast({
                    text: available.length
                        ? "EchoFix: ما لقيت الجهاز المختار. الموجود: " + available.join(" · ")
                        : "EchoFix: ما فيه أي جهاز إخراج متاح — تأكد إن السماعة موصولة.",
                    variant: "critical"
                });
                return;
            }

            const procs: string[] = [];
            for (const d of devices) for (const p of d.procs ?? []) if (!procs.includes(p)) procs.push(p);

            showToast({
                text: "EchoFix: على «" + devices[0].name + "» الأصوات الموجودة: "
                    + (procs.length ? procs.join(" · ") : "ما فيه أي برنامج يطلّع صوت"),
                variant: "critical"
            });
        })
        .catch((e: any) => {
            fixedState = null;
            paint();
            showToast({ text: "EchoFix: فشل — " + (e?.message ?? e), variant: "critical" });
        });
}

function startUndo() {
    const now = Date.now();
    if (now - lastAction < 150) return;
    lastAction = now;

    fixedState = false;
    pauseUntil = Date.now() + 60_000;
    paint();

    let api: EchoNative;
    try {
        api = native();
    } catch (e: any) {
        fixedState = null;
        paint();
        showToast({ text: "EchoFix: " + (e?.message ?? e), variant: "critical" });
        return;
    }

    void api.undo(currentCfg())
        .then(() => showToast({ text: "EchoFix: رجع صوت دسكورد.", variant: "success" }))
        .catch((e: any) => showToast({ text: "EchoFix: فشل — " + (e?.message ?? e), variant: "critical" }));
}

// "1440p 60FPS", or the two halves of it if Discord splits them into two nodes
const RES_LABEL = /\b\d{3,4}\s*p\b/i;
const FPS_LABEL = /fps/i;
const SCREEN_LABEL = /^(screen|شاشة|الشاشة)\s*\d+$/i;

/** Walks text nodes only - far cheaper than scanning every element. */
function* eachText(): Generator<string> {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
        const text = (node.nodeValue || "").trim();
        if (text && text.length <= 24) yield text;
        node = walker.nextNode();
    }
}

function isShareLabel(text: string) {
    if (SCREEN_LABEL.test(text)) return true;
    return RES_LABEL.test(text) && (FPS_LABEL.test(text) || text.length <= 6);
}

function hasShareLabel() {
    for (const text of eachText()) if (isShareLabel(text)) return true;
    return false;
}

let domCheckAt = 0;
let domCheckVal = false;

/** True while this client is pushing a screen share into the current call. */
function isSharing(): boolean {
    try {
        const store: any = ApplicationStreamingStore as any;

        if (typeof store?.getCurrentUserActiveStream === "function" && store.getCurrentUserActiveStream()) return true;

        const me: any = (UserStore as any)?.getCurrentUser?.();
        if (me && typeof store?.getAnyStreamForUser === "function" && store.getAnyStreamForUser(me.id)) return true;
    } catch { }

    // second opinion, throttled: the resolution label is only ever rendered
    // while a share is live, so it is a safe tie-breaker
    const now = Date.now();
    if (now - domCheckAt > 1000) {
        domCheckAt = now;
        domCheckVal = hasShareLabel();
    }
    return domCheckVal;
}

function findCloseIn(root: HTMLElement): HTMLElement | null {
    const direct = root.querySelector<HTMLElement>(
        '[aria-label*="stop" i], [aria-label*="close" i], [aria-label*="إغلاق" i], [aria-label*="إيقاف" i]'
    );
    if (direct) return direct;

    const clickables = root.querySelectorAll<HTMLElement>('button, [role="button"]');
    return clickables.length ? clickables[clickables.length - 1] : null;
}

/**
 * Locates the "Screen 1 / 1440p 60FPS" card Discord renders in the bottom-left
 * panel while a screen share is running. That card carries no <video> element,
 * so it is found by its resolution text and confirmed by its small box.
 */
function findStreamCard(): { bar: HTMLElement; close: HTMLElement | null } | null {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();

    while (node) {
        const text = (node.nodeValue || "").trim();
        if (text && text.length <= 24 && isShareLabel(text)) {
            const card = climbToCard(node.parentElement);
            if (card) return { bar: card, close: findCloseIn(card) };
        }
        node = walker.nextNode();
    }

    return null;
}

/** Climbs to the outermost box that still looks like a small preview card. */
function climbToCard(start: HTMLElement | null): HTMLElement | null {
    let best: HTMLElement | null = null;
    let node = start;

    for (let depth = 0; depth < 6 && node; depth++) {
        const rect = node.getBoundingClientRect();
        if (rect.width > 560 || rect.height > 190) break;
        if (rect.width >= 140 && rect.height >= 26) best = node;
        node = node.parentElement;
    }

    return best;
}

function createWrap(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.setAttribute("data-echofix", "1");
    wrap.style.cssText = "display:flex;align-items:center;justify-content:center;flex:0 0 auto;";
    return wrap;
}

function buildButton(): HTMLButtonElement {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "echofix-btn";
    btn.setAttribute("aria-label", "EchoFix");
    btn.style.cssText = [
        "flex:0 0 auto",
        "width:28px",
        "height:28px",
        "min-width:28px",
        "min-height:28px",
        "display:flex",
        "align-items:center",
        "justify-content:center",
        "border:0",
        "outline:0",
        "background:transparent",
        "border-radius:4px",
        "cursor:pointer",
        "padding:0",
        "margin:0 2px",
        "color:" + COLOR_IDLE,
        "transition:background .12s,color .12s",
        "filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))"
    ].join(";");

    btn.addEventListener("mouseenter", () => {
        btn.style.background = "var(--background-modifier-hover, rgba(255,255,255,.12))";
    });
    btn.addEventListener("mouseleave", () => {
        btn.style.background = "transparent";
    });

    // pointerdown instead of click: fires on press, so a re-render between
    // mousedown and mouseup can no longer swallow the action
    btn.addEventListener("pointerdown", e => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        if (fixedState === true) startUndo();
        else startFix();
    });

    btn.addEventListener("contextmenu", e => {
        e.preventDefault();
        e.stopPropagation();
        startUndo();
    });

    return btn;
}

/** Reuses the existing elements so the button is never swapped out mid-click. */
function ensureEls(): { wrap: HTMLElement; btn: HTMLButtonElement } {
    if (!host) host = createWrap();
    if (!button) {
        button = buildButton();
        host.appendChild(button);
    }
    return { wrap: host, btn: button };
}

/** Mirrors the sibling close button's box so the two look like one row. */
function matchSibling(btn: HTMLButtonElement, anchor: HTMLElement) {
    try {
        const cs = getComputedStyle(anchor);
        const size = (v: number) => (Number.isFinite(v) && v >= 14 && v <= 56 ? v : 28);

        btn.style.width = size(parseFloat(cs.width)) + "px";
        btn.style.height = size(parseFloat(cs.height)) + "px";
        btn.style.minWidth = btn.style.width;
        btn.style.minHeight = btn.style.height;

        if (cs.borderRadius && cs.borderRadius !== "0px") btn.style.borderRadius = cs.borderRadius;
    } catch {
        btn.style.width = btn.style.height = "28px";
    }
}

function clearFloat(wrap: HTMLElement, btn: HTMLButtonElement) {
    wrap.style.position = "";
    wrap.style.left = "";
    wrap.style.bottom = "";
    wrap.style.zIndex = "";
    btn.style.background = "transparent";
    btn.style.boxShadow = "";
}

function place(spot: { bar: HTMLElement; close: HTMLElement | null }) {
    const { wrap, btn } = ensureEls();
    clearFloat(wrap, btn);

    const close = spot.close;
    const parent = close?.parentElement;

    if (close && parent) {
        matchSibling(btn, close);
        parent.insertBefore(wrap, close);
        anchorRef = close;
    } else {
        btn.style.width = btn.style.height = "24px";
        btn.style.minWidth = btn.style.minHeight = "24px";
        spot.bar.appendChild(wrap);
        anchorRef = spot.bar;
    }

    paint();
}

/** Last resort: while sharing, the action must stay reachable even if the
 *  card cannot be identified. */
function placeFloating() {
    const { wrap, btn } = ensureEls();

    wrap.style.position = "fixed";
    wrap.style.left = "18px";
    wrap.style.bottom = "158px";
    wrap.style.zIndex = "3000";

    btn.style.width = btn.style.height = "30px";
    btn.style.minWidth = btn.style.minHeight = "30px";
    btn.style.borderRadius = "8px";
    btn.style.background = "var(--background-floating, #111214)";
    btn.style.boxShadow = "0 2px 10px rgba(0,0,0,.55)";

    document.body.appendChild(wrap);
    anchorRef = null;
    paint();
}

let cachedSpot: { bar: HTMLElement; close: HTMLElement | null } | null = null;
let cachedAt = 0;

function locate() {
    const now = Date.now();
    if (cachedSpot && cachedSpot.bar.isConnected && now - cachedAt < 1500) return cachedSpot;

    cachedSpot = findStreamCard();
    cachedAt = now;
    return cachedSpot;
}

function unmount() {
    host?.remove();
    host = null;
    button = null;
    anchorRef = null;
    cachedSpot = null;
}

function sync() {
    if (!settings.store.showButton || !isSharing()) {
        // the button only exists while a screen share is running
        if (host) unmount();
        return;
    }

    const spot = locate();

    if (!spot) {
        if (!host) placeFloating();
        else paint();
        return;
    }

    const anchor = anchorRef;
    if (host && host.isConnected && anchor && anchor.isConnected && spot.bar.contains(anchor)) {
        paint();
        return;
    }

    place(spot);
}

function scheduleSync() {
    if (syncTimer) return;
    syncTimer = setTimeout(() => {
        syncTimer = null;
        sync();
    }, 200);
}

export default definePlugin({
    name: "EchoFix",
    description: "يقطع صدى مشاركة الشاشة: زر جنب إغلاق السكرين يكتم دسكورد على الجهاز المختار، ويعيد الكتم تلقائياً.",
    authors: [{ name: "EchoFix", id: 0n }],
    tags: ["Voice", "Utility"],
    settings,

    start() {
        sync();

        observer = new MutationObserver(() => {
            if (!host || !host.isConnected) sync();
            else scheduleSync();
        });
        observer.observe(document.body, { childList: true, subtree: true });

        heartbeat = setInterval(() => {
            // always re-sync: this is what removes the button the moment the
            // share ends, including when it is floating instead of in the card
            sync();
        }, 1000);

        void refresh();

        watcher = setInterval(async () => {
            if (!settings.store.autoFix) return;
            if (Date.now() < pauseUntil) return;
            if (Date.now() < nextAutoAt) return;

            try {
                const res = await native().status(currentCfg());
                const fixed = res?.fixed ?? null;

                if (fixed !== fixedState) {
                    fixedState = fixed;
                    paint();
                }

                if (fixed === false) {
                    const r: any = await native().fix(currentCfg());
                    const changed = r?.changed ?? 0;
                    if (changed > 0) {
                        fixedState = true;
                        autoFailures = 0;
                        nextAutoAt = 0;
                        paint();
                    } else {
                        // nothing to mute on that device - back off instead of
                        // retrying every tick and hogging the helper
                        autoFailures++;
                        nextAutoAt = Date.now() + Math.min(10_000, 2_500 * autoFailures);
                    }
                } else {
                    autoFailures = 0;
                    nextAutoAt = 0;
                }
            } catch {
                autoFailures++;
                nextAutoAt = Date.now() + 10_000;
            }
        }, 2_500);
    },

    stop() {
        observer?.disconnect();
        observer = null;

        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = null;

        if (heartbeat) clearInterval(heartbeat);
        heartbeat = null;

        if (watcher) clearInterval(watcher);
        watcher = null;

        unmount();
        try { native().dispose(); } catch { }
    }
});
