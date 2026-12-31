export default function ServiceLoading() {
  return (
    <main className="service-page service-loading" aria-label="در حال بارگذاری خدمات" aria-busy="true">
      <div className="wrap">
        <div className="service-loading-hero">
          <div className="service-loading-copy">
            <span className="skeleton skeleton-line" style={{ width: "38%" }} />
            <span className="skeleton skeleton-title" />
            <span className="skeleton skeleton-line" style={{ width: "92%" }} />
            <span className="skeleton skeleton-line" style={{ width: "78%" }} />
            <span className="skeleton skeleton-line" style={{ width: "64%" }} />
            <div className="service-loading-actions">
              <span className="skeleton skeleton-btn" />
              <span className="skeleton skeleton-btn skeleton-btn-ghost" />
            </div>
          </div>
          <span className="skeleton skeleton-visual" />
        </div>
        <div className="service-loading-grid">
          {[0, 1, 2].map((item) => (
            <span className="skeleton skeleton-card" key={item} />
          ))}
        </div>
      </div>
    </main>
  );
}
