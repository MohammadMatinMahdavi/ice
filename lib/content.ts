import { Headphones, MessageSquareText, Rocket, ShieldCheck, Sparkles, Workflow } from "lucide-react";

export const heroCapabilities = [
  "هویت بصری",
  "طراحی و توسعه وب",
  "ویدیو و موشن",
  "هوش مصنوعی و اتوماسیون",
] as const;

export const heroStats = [
  { value: "۲۸", label: "خدمت تخصصی" },
  { value: "۴", label: "حوزه تخصصی" },
  { value: "۳", label: "مرحله شفاف همکاری" },
] as const;

export const marqueeItems = [
  { label: "خلاقیت", outline: true },
  { label: "طراحی وب", outline: false },
  { label: "هویت بصری", outline: false },
  { label: "هوش مصنوعی", outline: true },
  { label: "ویدیو و موشن", outline: false },
  { label: "تجربه دیجیتال", outline: false },
  { label: "اتوماسیون", outline: true },
  { label: "رشد برند", outline: false },
] as const;

export const channelFallbacks = {
  instagram: { name: "اینستاگرام", href: "https://www.instagram.com/plixo.ir/", handle: "@plixo.ir" },
  telegram: { name: "تلگرام", href: "https://t.me/plixo_ir", handle: "@plixo_ir" },
} as const;

export const messengerFallbacks = [
  { key: "bale", name: "بله", href: "https://ble.ir/plixo_ir", handle: "@plixo_ir" },
  { key: "soroush", name: "سروش", href: "https://splus.ir/plixo_ir", handle: "@plixo_ir" },
  { key: "eitaa", name: "ایتا", href: "https://eitaa.com/plixo_ir", handle: "@plixo_ir" },
] as const;

export const aiPoints = [
  {
    icon: Headphones,
    title: "پاسخ‌گویی همیشه‌بیدار",
    text: "ایجنت‌هایی که شبانه‌روز به پرسش‌های مشتری پاسخ می‌دهند و سرنخ‌ها را آماده پیگیری می‌کنند.",
  },
  {
    icon: Workflow,
    title: "فرایندهای خودکار",
    text: "اتصال ابزارها و سرویس‌ها با n8n تا کارهای تکراری حذف شوند و تمرکز تیم روی کارهای مهم بماند.",
  },
  {
    icon: ShieldCheck,
    title: "کنترل در دست شما",
    text: "راهکار بر پایه دانش کسب‌وکار شما ساخته می‌شود؛ با امکان نظارت انسانی و ارجاع هوشمند.",
  },
] as const;

export const processSteps = [
  {
    key: "process-01",
    numberFa: "۰۱",
    numberEn: "STEP 01",
    title: "نیاز خود را مطرح کنید",
    desc: "یک پیام کوتاه کافی است تا هدف، مخاطب و نیاز پروژه را بهتر بشناسیم.",
    icon: MessageSquareText,
    fallbackImage: "/media/process-01.webp",
  },
  {
    key: "process-02",
    numberFa: "۰۲",
    numberEn: "STEP 02",
    title: "با AI و تخصص انسانی می‌سازیم",
    desc: "درباره محدوده، هزینه و زمان توافق می‌کنیم؛ سپس اجرا را مرحله‌به‌مرحله شروع می‌کنیم.",
    icon: Sparkles,
    fallbackImage: "/media/process-02.webp",
  },
  {
    key: "process-03",
    numberFa: "۰۳",
    numberEn: "STEP 03",
    title: "راه‌اندازی و تحویل",
    desc: "فایل نهایی یا راهکار آماده‌ی استفاده را تحویل می‌گیرید و در مسیر راه‌اندازی همراهتان هستیم.",
    icon: Rocket,
    fallbackImage: "/media/process-03.webp",
  },
] as const;

export const faqs = [
  ["می‌توانید اپلیکیشن یا چت‌بات اختصاصی بسازید؟", "بله. مسئله‌ی کسب‌وکارت را توضیح بده تا راهکار، زمان‌بندی و برآورد هزینه را پیشنهاد کنیم."],
  ["قیمت‌ها ثابت هستند؟", "قیمت هر پروژه به محدوده و خروجی موردنیاز بستگی دارد. پیش از شروع، پیشنهاد قیمت شفاف ارائه می‌کنیم."],
  ["در فرایند خلاقیت از هوش مصنوعی استفاده می‌کنید؟", "بله، هرجا ارزش واقعی ایجاد کند. خروجی نهایی با کنترل کیفی و حفظ هویت برند آماده می‌شود."],
  ["تحویل پروژه چقدر زمان می‌برد؟", "زمان تحویل به نوع و حجم پروژه بستگی دارد و پس از بررسی brief مشخص می‌شود."],
  ["برای شروع چه اطلاعاتی لازم است؟", "هدف، مخاطب، راهنمای برند یا لوگو، محتوای موجود و زمان موردنظر کمک می‌کند دقیق‌تر شروع کنیم."],
  ["چند مرحله بازبینی در نظر گرفته می‌شود؟", "تعداد خروجی‌ها، بازبینی‌ها و زمان‌بندی پیش از شروع در محدوده پروژه مشخص می‌شوند."],
  ["می‌توانم پروژه تک‌مرحله‌ای سفارش بدهم؟", "بله؛ هم پروژه‌های مستقل و یک‌باره و هم همکاری‌های دوره‌ای قابل انجام‌اند."],
  ["با مشتریان خارج از ایران هم کار می‌کنید؟", "بله، امکان همکاری آنلاین با برندها و تیم‌ها در کشورهای مختلف وجود دارد."],
] as const;

export const portfolioCatalog = [
  { key: "service-01", title: "طراحی سایت", type: "طراحی وب" },
  { key: "service-02", title: "طراحی سایت فروشگاهی", type: "فروشگاه اینترنتی" },
  { key: "service-03", title: "طراحی UI و UX", type: "رابط و تجربه کاربری" },
  { key: "service-04", title: "لوگو و هویت بصری", type: "هویت بصری" },
  { key: "service-05", title: "طراحی پست و استوری", type: "طراحی شبکه‌های اجتماعی" },
  { key: "service-06", title: "چاپ و بسته‌بندی", type: "چاپ و بسته‌بندی" },
  { key: "service-07", title: "پرزنتیشن شرکتی", type: "ارائه شرکتی" },
  { key: "service-08", title: "برنامه‌نویسی اختصاصی", type: "توسعه اختصاصی" },
  { key: "service-09", title: "توسعه وردپرس", type: "وردپرس" },
  { key: "service-10", title: "اپلیکیشن موبایل", type: "اپلیکیشن موبایل" },
  { key: "service-11", title: "فروشگاه آنلاین", type: "فروشگاه آنلاین" },
  { key: "service-12", title: "ربات تلگرام و مینی‌اپ", type: "ربات و مینی‌اپ" },
  { key: "service-13", title: "CRM اختصاصی", type: "مدیریت ارتباط با مشتری" },
  { key: "service-14", title: "n8n و Workflow", type: "اتوماسیون فرایند" },
  { key: "service-15", title: "ویدیو تبلیغاتی", type: "ویدیو تبلیغاتی" },
  { key: "service-16", title: "ریلز و ویدیو کوتاه", type: "ویدیو کوتاه" },
  { key: "service-17", title: "موشن گرافیک و CGI", type: "موشن و تصاویر سه‌بعدی" },
  { key: "service-18", title: "عکاسی و تولید محتوا", type: "عکاسی و محتوا" },
  { key: "service-19", title: "مدیریت شبکه‌های اجتماعی", type: "شبکه‌های اجتماعی" },
  { key: "service-20", title: "تبلیغات و کمپین دیجیتال", type: "کمپین دیجیتال" },
  { key: "service-21", title: "سئو و استراتژی محتوا", type: "سئو و استراتژی محتوا" },
  { key: "service-22", title: "کپی‌رایتینگ", type: "متن تبلیغاتی" },
  { key: "service-23", title: "تصاویر محصول با AI", type: "تصاویر محصول هوشمند" },
  { key: "service-24", title: "ویدیو و آواتار هوشمند", type: "ویدیو و آواتار هوشمند" },
  { key: "service-25", title: "چت‌بات و ایجنت هوشمند", type: "چت‌بات هوشمند" },
  { key: "service-26", title: "اتوماسیون هوشمند", type: "اتوماسیون هوشمند" },
  { key: "service-27", title: "ابزارهای اختصاصی AI", type: "ابزارهای هوشمند اختصاصی" },
  { key: "service-28", title: "مشاوره و پیاده‌سازی AI", type: "مشاوره هوش مصنوعی" },
] as const;

export const benefitNotes = [
  "همه‌چیز از شناخت نیاز واقعی شما شروع می‌شود؛ نه از یک نسخه آماده برای همه.",
  "مسیر اجرا شفاف است و در هر مرحله می‌دانید دقیقاً کجا ایستاده‌اید.",
  "خروجی نهایی با معیارهای واقعی کسب‌وکار شما سنجیده و بهبود داده می‌شود.",
] as const;

export const deliverableNotes = [
  "خروجی مرحله‌ای، همراه با فرصت بازبینی و تأیید شما",
  "تحویل منظم فایل‌ها و مستندات در مسیر توافق‌شده",
  "همراهی در راه‌اندازی و انتقال تجربه برای استفاده بهتر",
] as const;
