const items = [
  "طراحی و توسعه وب",
  "تولید محتوای خلاق",
  "هویت بصری برند",
  "ویدیو و موشن",
  "راهکارهای هوشمند",
  "تجربه‌های دیجیتال",
  "تبلیغات خلاق",
  "اتوماسیون فرایندها",
] as const;

export function ServiceStrip() {
  return (
    <div className="strip" aria-label="خدمات پلیکسو">
      <div className="strip-track">
        {[0, 1].map((copy) => (
          <div className="strip-group" key={copy} aria-hidden={copy > 0}>
            {items.map((item, index) => (
              <span className="strip-item" key={`${copy}-${item}`}>
                <b className={index % 3 === 1 ? "is-outline" : undefined}>{item}</b>
                <i aria-hidden="true">✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
