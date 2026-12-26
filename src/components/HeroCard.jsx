import { useRef, useState } from "react";
import { GoldButton } from "./GoldButton";
import { useLeaf } from "../hooks/useLeaf";
import { useI18n, pick } from "../i18n";
import { sortedDraws } from "../data/draws";
import { getBulletin } from "../data/bulletin";

const awarded = sortedDraws().find((draw) => draw.winners.length);
const paper = getBulletin("2026-12-22-wp-interest-is-all-you-need");

export function HeroCard() {
  const { lang, t } = useI18n();
  const { color, setColor } = useLeaf();
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const h = t.home;
  const slides = [
    {
      label: "The Halface Prize",
      title: h.slogan,
      subtitle: h.sloganLatin,
      description: h.heroSubtitle,
      primary: [h.applyButton, "/apply"],
      secondary: [h.charterButton, "/charter"],
    },
    awarded && {
      label: h.lastAward + "  /  " + t.draw.period(awarded.period),
      title: pick(awarded.winners[0], "award", lang),
      subtitle: awarded.winners.map(w => pick(w, "name", lang)).join(h.recentAwardSep),
      description: awarded.winners.length === 1
        ? pick(awarded.winners[0], "metricLabel", lang) + "  ·  " + awarded.winners[0].metric
        : t.draw.laureatesCount(awarded.winners.length),
      primary: [h.readAward, "/winners/" + awarded.id],
      secondary: [t.nav.winners, "/winners"],
    },
    paper && {
      label: h.paper + "  /  WP-HF-2026-01",
      title: pick(paper, "title", lang),
      subtitle: pick(paper, "title", lang === "zh" ? "en" : "zh"),
      description: h.question,
      primary: [h.readPaper, "/bulletin/" + paper.id],
      secondary: [h.notices, "/bulletin"],
    },
  ].filter(Boolean);
  const step = delta => setIndex(i => (i + delta + slides.length) % slides.length);

  return (
    <section className="prize-cover" aria-label={h.highlights}
      onTouchStart={e => { touch.current = e.touches[0]; }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.clientX;
        const dy = e.changedTouches[0].clientY - touch.current.clientY;
        if (Math.abs(dx) > Math.max(60, 2 * Math.abs(dy))) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
      onKeyDown={e => {
        if (e.target.tagName === "INPUT") return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
      <div className="cover-art">
        <img src={import.meta.env.BASE_URL + "prize-ribbon.jpg"} alt="" fetchPriority="high" />
        <label className="cover-leaf" title={t.committee.leafPick}>
          <svg viewBox="120 104 50 75" aria-hidden="true">
            <path d="M126 173 C124 135 133 120 164 110 C168 146 155 164 126 173Z" fill={color} />
            <path d="M126 173 Q138 142 156 122" fill="none" stroke="#fff" strokeOpacity=".52" />
          </svg>
          <input aria-label={t.committee.leafPick} type="color" value={color}
            onChange={e => setColor(e.target.value.toUpperCase())} />
        </label>
      </div>
      <div aria-live="polite" aria-atomic="true" className="relative grid min-w-0 pointer-events-none">
        {slides.map((slide, i) => (
          <div key={slide.label} aria-hidden={index !== i}
            className={"cover-copy" + (i === index ? " is-active" : "")}>
            <div className="eyebrow">{slide.label}</div>
            <h1 className={i ? "feature-title" : ""}>{slide.title}</h1>
            <p className="cover-sub">{slide.subtitle}</p>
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
            <svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d={dir < 0 ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"} />
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}
