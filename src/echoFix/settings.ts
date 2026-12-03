/*
 * Settings and the device picker. The picker lists every playback endpoint and
 * tags the ones that currently carry Discord audio.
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

interface Device {
    name: string;
    isDefault?: boolean;
    apps?: { proc: string; pid: number; muted: boolean }[];
}

function hasDiscord(device: Device): boolean {
    return (device.apps ?? []).some(a => /^Discord/i.test(a.proc));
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

function DevicePicker() {
    const [devices, setDevices] = React.useState<Device[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [value, setValue] = React.useState<string>(settings.store.deviceName ?? "");
    const [applying, setApplying] = React.useState(false);

    const load = React.useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await native().scan();
            const list: Device[] = (res?.devices ?? []).filter((d: Device) => !!d.name);
            list.sort((a, b) => {
                const s = Number(hasDiscord(b)) - Number(hasDiscord(a));
                if (s !== 0) return s;
                return Number(isSonar(b)) - Number(isSonar(a));
            });
            setDevices(list);
        } catch (e: any) {
            setError(e?.message ?? String(e));
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void load();
    }, []);

    const selected = devices.find(d => d.name === value);
    const known = devices.some(d => d.name === value);
    const options: Device[] = known || !value ? devices : [...devices, { name: value }];

    const onPick = (name: string) => {
        setValue(name);
        settings.store.deviceName = name;
    };

    const apply = async () => {
        setApplying(true);
        try {
            await native().fix({
                sonarPattern: settings.store.deviceName,
                muteSonar: true,
                mutePhysical: settings.store.mutePhysical
            });
        } catch { }
        setApplying(false);
        void load();
    };

    const release = async () => {
        setApplying(true);
        try {
            await native().undo({
                sonarPattern: settings.store.deviceName,
                muteSonar: true,
                mutePhysical: settings.store.mutePhysical
            });
        } catch { }
        setApplying(false);
        void load();
    };

    const hint = selected
        ? (hasDiscord(selected)
            ? { text: "✔ هذا الجهاز عليه صوت دسكورد الآن — الكتم عليه يقطع الصدى.", color: C.ok }
            : { text: "هذا الجهاز ما عليه صوت دسكورد حالياً. شغّل صوت في دسكورد ثم اضغط تحديث.", color: C.muted })
        : { text: "ما فيه جهاز محدد.", color: C.warn };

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
            { style: { display: "flex", gap: "8px", alignItems: "center" } },

            React.createElement(
                "select",
                {
                    value: value,
                    disabled: loading,
                    onChange: (e: any) => onPick(e.target.value),
                    style: {
                        flex: 1,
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
                        { key: d.name, value: d.name },
                        d.name + tagFor(d)
                    ))
            ),

            React.createElement(
                "button",
                {
                    type: "button",
                    onClick: () => void load(),
                    disabled: loading,
                    style: {
                        padding: "9px 12px",
                        borderRadius: "4px",
                        border: "1px solid " + C.border,
                        background: C.bg,
                        color: C.text,
                        fontSize: "13px",
                        cursor: loading ? "default" : "pointer"
                    }
                },
                loading ? "..." : "تحديث"
            ),

            React.createElement(
                "button",
                {
                    type: "button",
                    onClick: () => void apply(),
                    disabled: applying || !value,
                    style: {
                        padding: "9px 12px",
                        borderRadius: "4px",
                        border: "none",
                        background: C.brand,
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: applying ? "default" : "pointer"
                    }
                },
                applying ? "..." : "كتم"
            ),

            React.createElement(
                "button",
                {
                    type: "button",
                    onClick: () => void release(),
                    disabled: applying || !value,
                    style: {
                        padding: "9px 12px",
                        borderRadius: "4px",
                        border: "1px solid " + C.border,
                        background: C.bg,
                        color: C.text,
                        fontSize: "13px",
                        cursor: applying ? "default" : "pointer"
                    }
                },
                "إلغاء الكتم"
            )
        ),

        React.createElement(
            "div",
            { style: { fontSize: "12px", color: hint.color } },
            error ? "تعذّر قراءة الأجهزة: " + error : hint.text
        ),

        React.createElement(
            "div",
            { style: { fontSize: "12px", color: C.muted, lineHeight: "1.6" } },
            "الأجهزة اللي عليها صوت دسكورد تطلع فوق القائمة. جهازك الفعلي معلَّم بـ «سماعتك الحالية»."
        )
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
        sonarPattern: settings.store.deviceName,
        muteSonar: settings.store.muteSonar,
        mutePhysical: settings.store.mutePhysical
    };
}
