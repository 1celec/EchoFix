/*
 * Settings and the device picker. The picker lists every playback endpoint,
 * tags the ones that currently carry Discord audio, and reports what actually
 * happened after a mute so a mismatch is never a dead end.
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType, PluginNative } from "@utils/types";
import { React } from "@webpack/common";

type EchoNative = PluginNative<typeof import("./native")>;

/** Resolved on use — see the note in index.ts. */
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

const C = {
    text: "var(--text-normal, #dbdee1)",
    muted: "var(--text-muted, #949ba4)",
    bg: "var(--background-secondary, #2b2d31)",
    bgAlt: "var(--background-tertiary, #1e1f22)",
    border: "var(--background-modifier-accent, #3f4147)",
    brand: "var(--brand-500, #5865f2)",
    ok: "var(--status-positive, #23a55a)",
    warn: "var(--status-danger, #f23f43)"
};

const DISCORD_PROC = /discord|vesktop|legcord/i;

interface Device {
    id?: string;
    name: string;
    isDefault?: boolean;
    apps?: { proc: string; pid: number; muted: boolean }[];
}

interface FixResult {
    changed?: number;
    targets?: number;
    devices?: { name: string; found: number; changed: number; procs?: string[] }[];
    elsewhere?: { id: string; name: string; pids: number[] }[];
    available?: string[];
}

interface Status {
    ok: boolean;
    text: string;
    adopt?: { id: string; name: string };
}

function hasDiscord(device: Device): boolean {
    return (device.apps ?? []).some(a => DISCORD_PROC.test(a.proc));
}

function isSonar(device: Device): boolean {
    return /sonar/i.test(device.name);
}

function tagFor(device: Device): string {
    const tags: string[] = [];
    if (hasDiscord(device)) tags.push("دسكورد يشتغل هنا");
    if (device.isDefault) tags.push("سماعتك الحالية");
    return tags.length ? "   — " + tags.join(" · ") : "";
}

/** Turns a bridge reply into one sentence the user can act on. */
function describe(res: FixResult, picked: string): Status {
    const devices = res.devices ?? [];
    const changed = res.changed ?? 0;

    if (changed > 0) {
        const on = devices.filter(d => (d.changed || 0) > 0).map(d => d.name).join(" · ");
        return { ok: true, text: "✔ انكتم صوت دسكورد على «" + (on || picked) + "»." };
    }

    const elsewhere = res.elsewhere ?? [];
    if (elsewhere.length) {
        const first = elsewhere[0];
        return {
            ok: false,
            text: "دسكورد ما يطلّع صوت على «" + picked + "» الآن. صوته رايح على «" + first.name + "».",
            adopt: { id: first.id, name: first.name }
        };
    }

    if (devices.length && devices.every(d => (d.found || 0) === 0)) {
        const procs: string[] = [];
        for (const d of devices) for (const p of d.procs ?? []) if (procs.indexOf(p) === -1) procs.push(p);
        return {
            ok: false,
            text: procs.length
                ? "«" + devices[0].name + "» عليه صوت هالبرامج: " + procs.join(" · ") + " — دسكورد مو منهم."
                : "«" + devices[0].name + "» ما عليه أي صوت الآن. شغّل صوت في دسكورد وجرّب."
        };
    }

    const available = res.available ?? [];
    if (available.length) {
        return {
            ok: false,
            text: "ما لقيت جهاز يطابق اختيارك. الأجهزة الموجودة: " + available.join(" · ")
        };
    }

    return { ok: false, text: "ما فيه أي جهاز إخراج متاح. تأكد إن السماعة موصولة." };
}

function DevicePicker() {
    const [devices, setDevices] = React.useState<Device[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [value, setValue] = React.useState<string>(settings.store.deviceName ?? "");
    const [busy, setBusy] = React.useState(false);
    const [status, setStatus] = React.useState<Status | null>(null);
    const [note, setNote] = React.useState<string | null>(null);
    const [ver, setVer] = React.useState<string>("");

    const load = React.useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await native().scan();
            setVer(res?.ver ? String(res.ver) : "");
            const list: Device[] = (res?.devices ?? []).filter((d: Device) => !!d.name);
            list.sort((a, b) => {
                const s = Number(hasDiscord(b)) - Number(hasDiscord(a));
                if (s !== 0) return s;
                return Number(isSonar(b)) - Number(isSonar(a));
            });
            setDevices(list);

            // the saved choice can point at a device this computer does not have
            // (another machine, or a driver that was reinstalled). When it does,
            // fall back to the endpoint that is actually carrying Discord audio.
            const savedId = settings.store.deviceId;
            const savedName = settings.store.deviceName;
            const found = list.some(d => (savedId && d.id === savedId) || d.name === savedName);

            if (!found) {
                const candidate = list.find(hasDiscord);
                if (candidate) {
                    settings.store.deviceName = candidate.name;
                    settings.store.deviceId = candidate.id ?? "";
                    setValue(candidate.name);
                    setNote("اخترنا «" + candidate.name + "» تلقائياً — عليه صوت دسكورد الآن.");
                } else {
                    setValue(savedName ?? "");
                }
            } else {
                setValue(savedName ?? "");
            }
        } catch (e: any) {
            setError(e?.message ?? String(e));
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void load();
    }, []);

    const selected = devices.find(d => (settings.store.deviceId && d.id === settings.store.deviceId) || d.name === value);
    const known = !!selected;
    const options: Device[] = known || !value ? devices : [...devices, { name: value }];

    const onPick = (name: string) => {
        const device = devices.find(d => d.name === name);
        setValue(name);
        settings.store.deviceName = name;
        settings.store.deviceId = device?.id ?? "";
        setStatus(null);
        setNote(null);
    };

    const run = async (mute: boolean, override?: { id: string; name: string }) => {
        const name = override?.name ?? settings.store.deviceName;
        const id = override?.id ?? settings.store.deviceId;

        if (override) {
            settings.store.deviceName = override.name;
            settings.store.deviceId = override.id;
            setValue(override.name);
            setNote(null);
        }

        setBusy(true);
        setStatus(null);
        try {
            const cfg = {
                deviceId: id ?? "",
                sonarPattern: name,
                muteSonar: true,
                mutePhysical: settings.store.mutePhysical
            };
            const res: FixResult = mute ? await native().fix(cfg) : await native().undo(cfg);

            if (!mute) {
                setStatus({
                    ok: (res.changed ?? 0) > 0,
                    text: (res.changed ?? 0) > 0
                        ? "✔ رجع صوت دسكورد على «" + name + "»."
                        : "ما كان فيه كتم أصلاً على «" + name + "»."
                });
            } else {
                setStatus(describe(res, name));
            }
        } catch (e: any) {
            setStatus({ ok: false, text: "تعذّر التنفيذ: " + (e?.message ?? String(e)) });
        }
        setBusy(false);
        void load();
    };

    const hint = selected
        ? (hasDiscord(selected)
            ? { text: "✔ هذا الجهاز عليه صوت دسكورد الآن — الكتم عليه يقطع الصدى.", color: C.ok }
            : { text: "هذا الجهاز ما عليه صوت دسكورد حالياً. شغّل صوت في دسكورد ثم اضغط تحديث.", color: C.muted })
        : { text: "ما فيه جهاز محدد.", color: C.warn };

    const btn = (label: string, onClick: () => void, disabled: boolean, primary: boolean) =>
        React.createElement(
            "button",
            {
                type: "button",
                onClick,
                disabled,
                style: {
                    padding: "9px 12px",
                    borderRadius: "4px",
                    border: primary ? "none" : "1px solid " + C.border,
                    background: primary ? C.brand : C.bg,
                    color: primary ? "#fff" : C.text,
                    fontSize: "13px",
                    fontWeight: primary ? 600 : 400,
                    cursor: disabled ? "default" : "pointer",
                    opacity: disabled ? 0.5 : 1,
                    whiteSpace: "nowrap"
                }
            },
            label
        );

    const line = (text: string, color: string, key?: string) =>
        React.createElement("div", { key, style: { fontSize: "12px", color, lineHeight: "1.6" } }, text);

    return React.createElement(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" } },

        React.createElement(
            "div",
            { style: { fontSize: "13px", lineHeight: "1.6", color: C.muted } },
            "اختر الجهاز اللي صوت دسكورد يمرّ عليه ويسبّب الصدى. ",
            React.createElement("b", { style: { color: C.text } }, "في SteelSeries Sonar اسمه: SteelSeries Sonar - Microphone"),
            ". لا تختر سماعتك الفعلية — الكتم عليها بيمنعك تسمع دسكورد كله."
        ),

        React.createElement(
            "div",
            { style: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" } },

            React.createElement(
                "select",
                {
                    value: value,
                    disabled: loading,
                    onChange: (e: any) => onPick(e.target.value),
                    style: {
                        flex: "1 1 260px",
                        minWidth: 0,
                        padding: "9px 10px",
                        borderRadius: "4px",
                        border: "1px solid " + C.border,
                        background: C.bgAlt,
                        color: C.text,
                        fontSize: "14px",
                        cursor: "pointer"
                    }
                },
                loading
                    ? React.createElement("option", { value: "" }, "جاري قراءة الأجهزة...")
                    : options.map(d => React.createElement(
                        "option",
                        { key: d.id ?? d.name, value: d.name },
                        d.name + tagFor(d)
                    ))
            ),

            btn(loading ? "..." : "تحديث", () => void load(), loading, false),
            btn(busy ? "..." : "كتم", () => void run(true), busy || !value, true),
            btn("إلغاء الكتم", () => void run(false), busy || !value, false)
        ),

        error ? line("تعذّر قراءة الأجهزة: " + error, C.warn) : line(hint.text, hint.color),

        note ? line(note, C.muted) : null,

        status
            ? line(status.text, status.ok ? C.ok : C.warn)
            : null,

        status?.adopt
            ? btn(
                "استخدم «" + status.adopt.name + "» واكتمه",
                () => void run(true, status.adopt!),
                busy,
                true
            )
            : null,

        line("الأجهزة اللي عليها صوت دسكورد تطلع فوق القائمة. جهازك الفعلي معلَّم بـ «سماعتك الحالية».", C.muted),
        ver ? line("EchoFix v" + ver, C.muted) : null
    );
}

export const settings = definePluginSettings({
    devicePicker: {
        type: OptionType.COMPONENT,
        component: DevicePicker
    },
    deviceName: {
        type: OptionType.STRING,
        description: "الجهاز المختار (يُدار من القائمة فوق)",
        default: "SteelSeries Sonar - Microphone",
        hidden: true
    },
    deviceId: {
        type: OptionType.STRING,
        description: "معرّف الجهاز المختار (يُدار من القائمة فوق)",
        default: "",
        hidden: true
    },
    muteSonar: {
        type: OptionType.BOOLEAN,
        description: "اكتم دسكورد على الجهاز المختار (هذا اللي يقطع الصدى)",
        default: true
    },
    mutePhysical: {
        type: OptionType.BOOLEAN,
        description: "واكتمه على سماعتك الفعلية بعد (تحذير: بتصير ما تسمع دسكورد)",
        default: false
    },
    autoFix: {
        type: OptionType.BOOLEAN,
        description: "مراقبة مستمرة: يعيد الكتم تلقائياً إذا رجع الصدى",
        default: true
    },
    showButton: {
        type: OptionType.BOOLEAN,
        description: "إظهار الزر وقت مشاركة الشاشة",
        default: true
    }
});

export function currentCfg() {
    return {
        deviceId: settings.store.deviceId,
        sonarPattern: settings.store.deviceName,
        muteSonar: settings.store.muteSonar,
        mutePhysical: settings.store.mutePhysical
    };
}
