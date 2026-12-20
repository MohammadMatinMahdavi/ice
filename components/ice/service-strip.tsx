const items = ["طراحی و توسعه وب", "تولید محتوای خلاق", "هویت بصری برند", "ویدیو و موشن", "راهکارهای هوشمند", "تجربه‌های دیجیتال", "تبلیغات خلاق", "اتوماسیون فرایندها"];

export function ServiceStrip() {
  return <div className="hm-service-strip hm-service-strip-premium" aria-label="خدمات پلکسیو">
    <div className="hm-service-track">
      {[0, 1, 2].map((copy) => <div className="hm-service-group" key={copy} aria-hidden={copy > 0}>
        {items.map((item, i) => <span key={item + copy}>{item}<b aria-hidden="true">✦</b></span>)}
      </div>)}
    </div>
  </div>;
}
