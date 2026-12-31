import type { Metadata, Viewport } from "next";
import "./globals.css";
import { RevealController } from "@/components/site/reveal-controller";

export const metadata: Metadata = {
  metadataBase: new URL("https://plixo.ir"),
  title: {
    default: "Plixo — Creative Intelligence Studio",
    template: "%s | Plixo",
  },
  description:
    "Plixo؛ استودیو خلاقیت، فناوری و راهکارهای هوشمند برای رشد کسب‌وکار. از طراحی و توسعه وب تا ویدیو، برندینگ، هوش مصنوعی و اتوماسیون.",
  keywords: ["Plixo", "پلیکسو", "طراحی سایت", "هوش مصنوعی", "برندینگ", "تولید محتوا", "اتوماسیون", "استودیو خلاق"],
  applicationName: "Plixo",
  authors: [{ name: "Plixo Studio", url: "https://plixo.ir" }],
  creator: "Plixo Studio",
  icons: {
    icon: [{ url: "/brand/favicon.png", type: "image/png", sizes: "64x64" }],
    shortcut: "/brand/favicon.png",
    apple: "/brand/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://plixo.ir",
    siteName: "Plixo",
    title: "Plixo — Creative Intelligence Studio",
    description: "خلاقیت، با قدرت هوش مصنوعی.",
    images: [{ url: "/brand/og-cover.jpg", width: 1200, height: 630, alt: "Plixo — Creative Intelligence Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plixo — Creative Intelligence Studio",
    description: "خلاقیت، با قدرت هوش مصنوعی.",
    images: ["/brand/og-cover.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#06060b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <a className="skip-link" href="#main-content">
          رفتن به محتوای اصلی
        </a>
        {children}
        <RevealController />
      </body>
    </html>
  );
}
