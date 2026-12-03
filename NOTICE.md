# NOTICE

## Vencord

هذا المستودع يحتوي على نسخة مبنية من **Vencord 1.15.17** داخل مجلد `dist/`.

Vencord محمي برخصة GNU General Public License v3.0.
الكود المصدري الكامل متاح على:
https://github.com/Vendicated/Vencord

ملفات `*.LEGAL.txt` داخل `dist/` هي ملفات الترخيص الأصلية المرافقة لبناء Vencord.

## EchoFix

كود البلقن مكتوب من الصفر ومرفق كامل في `src/echoFix/`:

| الملف | الوظيفة |
| --- | --- |
| `index.ts` | الزر، مكانه، ومنطق المراقبة |
| `settings.ts` | الإعدادات وقائمة اختيار الأجهزة |
| `native.ts` | تشغيل مساعد PowerShell من العملية الرئيسية |
| `bridge.ts` | جسر stdio بين البلقن ومساعد الصوت |

كود الصوت نفسه (Windows Core Audio / WASAPI) مكتوب بلغة C# ومضمّن داخل
`bridge.ts`، ويُترجم عند أول تشغيل عبر `Add-Type` الموجود في ويندوز.

## ملاحظة

هذا المشروع غير مرتبط بـ Discord Inc. ولا بـ Vencord. استخدامك له على مسؤوليتك.
