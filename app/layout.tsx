import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Plixo — Creative Intelligence Studio", description: "Plixo؛ استودیو خلاقیت، فناوری و راهکارهای هوشمند برای رشد کسب‌وکار.", metadataBase: new URL("https://plixo.ir"), openGraph: { title: "Plixo — Creative Intelligence Studio", description: "خلاقیت، با قدرت هوش مصنوعی.", url: "https://plixo.ir", siteName: "Plixo" } };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="fa" dir="rtl"><body>{children}</body></html>; }