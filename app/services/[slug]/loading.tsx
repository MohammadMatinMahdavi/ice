export default function ServiceLoading() {
  return (
    <main className="service-loading" aria-label="در حال بارگذاری خدمات">
      <div className="container">
        <div className="service-loading-panel">
          <span className="service-loading-line service-loading-short" />
          <span className="service-loading-line service-loading-title" />
          <span className="service-loading-line" />
          <span className="service-loading-line service-loading-medium" />
          <span className="service-loading-visual" />
        </div>
      </div>
    </main>
  );
}
