import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="not-found">
        <span className="not-found-blob" aria-hidden="true" />
        <div className="wrap not-found-inner">
          <span className="eyebrow">
            <i aria-hidden="true" />
            ERROR 404
          </span>
          <p className="not-found-code" aria-hidden="true">
            ۴۰۴
          </p>
          <h1>این صفحه در دنیای Plixo پیدا نشد.</h1>
          <p>ممکن است نشانی تغییر کرده باشد یا صفحه‌ای با این مشخصات وجود نداشته باشد.</p>
          <div className="not-found-actions">
            <Link className="btn btn-primary btn-lg" href="/">
              بازگشت به صفحه اصلی
              <ArrowLeft size={18} aria-hidden="true" />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="/#services">
              مشاهده خدمات
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
