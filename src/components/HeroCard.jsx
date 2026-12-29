import { LeafArrow } from "./LeafArrow";
import { LaureateName } from "./LaureateName";
import { useRef, useState } from "react";
import { GoldButton } from "./GoldButton";
import { formatDate } from "../utils/time";
import { useI18n, pick } from "../i18n";
import { latestDraw } from "../data/draws";
import { sortedBulletins } from "../data/bulletin";

const latest = latestDraw();
const dispatches = sortedBulletins("dispatch");
const dispatch = dispatches.find(item => !item.film);
const special = dispatches[0]?.film ? dispatches[0] : null;

export function HeroCard() {
  const { lang, t } = useI18n();
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const h = t.home;
  const slides = [
    special && {
      art: "new-year",
      image: special.landscape,
      label: pick(special, "edition", lang),
      title: pick(special, "title", lang),
      description: pick(special, "summary", lang),
      primary: [<><svg width="13" height="14" viewBox="0 0 13 14" fill="currentColor" aria-hidden="true"><path d="M1 1v12l11-6z" /></svg>
        {lang === "zh" ? "观看影片" : "Watch"} · {special.duration}</>, "/bulletin/" + special.id + "#watch"],
      secondary: [lang === "zh" ? "阅读献词" : "Read", "/bulletin/" + special.id + "#text"],
    },
    {
      art: "ribbon",
      label: "The Halface Prize",
      title: h.slogan,
      subtitle: h.sloganLatin,
      description: h.heroSubtitle,
      primary: [h.applyButton, "/apply"],
      secondary: [h.charterButton, "/charter"],
    },
    latest && {
      art: "laurel",
      label: h.latestTitle + "  /  " + t.draw.period(latest.period),
      title: latest.winners.length
        ? <LaureateName name={latest.winners.map(w => pick(w, "name", lang)).join(h.recentAwardSep)} />
        : t.draw.vacant,
      subtitle: formatDate(latest.date, lang),
      description: latest.winners.length
        ? latest.winners.map(w => pick(w, "award", lang)).join(h.recentAwardSep)
        : h.vacancy,
      primary: [h.record, "/winners/" + latest.id],
      secondary: [t.nav.winners, "/winners"],
    },
    dispatch && {
      art: "dispatch",
      label: h.latestDispatch,
      title: pick(dispatch, "title", lang),
      subtitle: pick(dispatch, "title", lang === "zh" ? "en" : "zh"),
      description: formatDate(dispatch.date, lang),
      primary: [h.readDispatch, "/bulletin/" + dispatch.id],
      secondary: [h.notices, "/bulletin"],
    },
  ].filter(Boolean);
  const step = delta => setIndex(i => (i + delta + slides.length) % slides.length);

  return (
    <section className="prize-cover" data-art={slides[index].art} aria-label={h.highlights}
      onTouchStart={e => { touch.current = e.touches[0]; }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.clientX;
        const dy = e.changedTouches[0].clientY - touch.current.clientY;
        if (Math.abs(dx) > Math.max(60, 2 * Math.abs(dy))) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
      onKeyDown={e => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
      <div className="cover-art" style={special ? {
        "--paper": `url("${import.meta.env.BASE_URL + special.landscape}")`,
      } : undefined}>
        {slides.map(({ art, image }, i) => (
          <img key={art} data-image={art} src={import.meta.env.BASE_URL + (image || "prize-" + art + ".jpg")}
            alt="" fetchPriority={i ? "low" : "high"} className={i === index ? "is-active" : ""} />
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="relative grid min-w-0 pointer-events-none">
        {slides.map((slide, i) => (
          <div key={slide.art} data-slide={slide.art} aria-hidden={index !== i}
            className={"cover-copy" + (i === index ? " is-active" : "")}>
            <div className="eyebrow">{slide.label}</div>
            <h1 className={slide.art === "ribbon" ? "" : "feature-title"}>{slide.title}</h1>
            {slide.subtitle && <p className="cover-sub">{slide.subtitle}</p>}
            <p className="cover-desc">{slide.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <GoldButton className="pointer-events-auto" to={slide.primary[1]}>{slide.primary[0]}</GoldButton>
              <GoldButton className="pointer-events-auto" variant="ghost" to={slide.secondary[1]}>{slide.secondary[0]}</GoldButton>
            </div>
          </div>
        ))}
      </div>
      <div className="cover-controls">
        <span className="font-sans text-xs tabular-nums tracking-widest">0{index+1} / 0{slides.length}</span>
        {[-1, 1].map(dir => (
          <button key={dir} type="button" aria-label={dir < 0 ? h.prev : h.next} onClick={() => step(dir)}>
            <LeafArrow reverse={dir < 0}>
              <svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d={dir < 0 ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"} />
              </svg>
            </LeafArrow>
          </button>
        ))}
      </div>
    </section>
  );
}
