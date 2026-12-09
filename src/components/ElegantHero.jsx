import { useEffect, useRef, useState } from "react";
import "./elegant-hero.css";

/** طول یک دور کامل موشن؛ با مدت انیمیشن scene-cycle یکی است. */
const LOOP_MS = 7500;

/**
 * هر محصول یک لایهٔ تصویری مستقل است.
 * فایل‌ها WebP با پس‌زمینهٔ شفاف هستند و در public/products قرار دارند.
 */
const LAYERS = [
  { id: "pot", src: "/products/pot.webp", alt: "قابلمهٔ سرامیکی کرم الگانته" },
  { id: "knife", src: "/products/knife.webp", alt: "چاقوی سرآشپز الگانته با دستهٔ مشکی" },
  { id: "turner", src: "/products/turner.webp", alt: "کفگیر سیلیکونی تیرهٔ الگانته" },
  { id: "peeler", src: "/products/peeler.webp", alt: "پوست‌کن الگانته" },
];

export default function ElegantHero() {
  const [cycle, setCycle] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const loadedRef = useRef(new Set());

  const staticMode = reduced || failed;

  // احترام به تنظیم کاهش حرکت سیستم
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // فقط وقتی همهٔ لایه‌ها آماده‌اند دور موشن اجرا می‌شود
  useEffect(() => {
    if (staticMode || !ready) return;
    const id = window.setInterval(() => setCycle((n) => n + 1), LOOP_MS);
    return () => window.clearInterval(id);
  }, [staticMode, ready]);

  const handleLoad = (id) => {
    if (loadedRef.current.has(id)) return;
    loadedRef.current.add(id);
    if (loadedRef.current.size === LAYERS.length) setReady(true);
  };

  return (
    <section
      className={`elegant-hero${staticMode ? " is-static" : ""}`}
      aria-labelledby="elegant-hero-title"
    >
      <div className="elegant-hero__grid">
        <div className="elegant-hero__copy">
          <p className="elegant-hero__eyebrow">ابزار آشپزخانهٔ الگانته</p>
          <h1 className="elegant-hero__title" id="elegant-hero-title">
            از آشپزخانه
            <br />
            تا سفره
          </h1>
          <p className="elegant-hero__lede">
            چاقو، پوست‌کن و ابزار سیلیکونی؛ ساخته‌شده برای هر روز.
          </p>
          <a className="elegant-hero__cta" href="#products">
            دیدن محصولات
          </a>
        </div>

        <div
          className={`elegant-hero__stage${ready && !staticMode ? " is-ready" : ""}`}
          aria-hidden="true"
        >
          <div key={cycle} className="elegant-hero__scene">
            <div className="stage-slab stage-slab--back" />
            <div className="stage-slab stage-slab--mid" />
            <div className="stage-slab stage-slab--front" />

            {LAYERS.map((layer) => (
              <div key={layer.id} className={`hero-layer hero-layer--${layer.id}`}>
                <span className="hero-layer__shadow" />
                <div className="hero-layer__float">
                  <img
                    src={layer.src}
                    alt={layer.alt}
                    draggable="false"
                    decoding="async"
                    onLoad={() => handleLoad(layer.id)}
                    onError={() => setFailed(true)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
