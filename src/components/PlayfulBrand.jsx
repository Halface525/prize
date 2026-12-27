import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router";
import { useLeaf, markURL } from "../hooks/useLeaf";
import { useI18n } from "../i18n";

const bare = markURL(null, false);
const hints = [
  ["叶子动了。再点三下？", "The leaf stirred. Three more taps?"],
  ["再点两下，可能有风。", "Two more taps may bring a breeze."],
  ["最后一下。小心落叶。", "One more tap. Mind the falling leaves."],
  ["委员会正在处理落叶。", "The Committee is tending to the leaves."],
];

function LeafRain() {
  const { color } = useLeaf();
  const [drops] = useState(() => {
    const count = Math.min(84, Math.max(32, Math.round(window.innerWidth / 16)));
    return Array.from({ length: count }, (_, i) => ({
      left: (i + Math.random()) * 100 / count + "%",
      width: 12 + Math.random() * 19,
      animationDelay: Math.random() * 1.6 + "s",
      animationDuration: 2.7 + Math.random() * 1.6 + "s",
      "--wind": (i % 2 ? 1 : -1) * (18 + Math.random() * 55) + "px",
      "--turn": Math.random() * 360 + "deg",
      opacity: 0.55 + Math.random() * 0.45,
    }));
  });
  return <div className="leaf-rain" aria-hidden="true">
    {drops.map((style, i) => (
      <svg key={i} style={style} viewBox="124 108 44 67" fill={i % 4 ? color : "#BC934C"}>
        <path d={leafPath} />
      </svg>
    ))}
  </div>;
}

const leafPath = "M126 173 C124 135 133 120 164 110 C168 146 155 164 126 173Z";

function Leaf() {
  const { color } = useLeaf();
  return <svg viewBox="0 0 240 240" aria-hidden="true">
    <path d={leafPath} fill={color}/>
  </svg>;
}

export function PlayfulBrand({ children }) {
  const { lang } = useI18n();
  const { pathname } = useLocation();
  const mark = useRef(null);
  const [count, setCount] = useState(0);
  const [origin, setOrigin] = useState(null);
  const [returning, setReturning] = useState(false);
  const zh = lang === "zh";
  const step = pathname === "/" ? count : 0;

  useEffect(() => {
    if (!count) return;
    const timer = setTimeout(() => setCount(0), count === 5 ? 6100 : 4500);
    return () => clearTimeout(timer);
  }, [count]);

  function markPosition() {
    const { left, top } = mark.current.getBoundingClientRect();
    return { "--start-x": left + 22 + "px", "--start-y": top + 22 + "px" };
  }

  function activate(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (pathname === "/") {
      event.preventDefault();
      if (!step) window.scrollTo(0, 0);
    }
    if (origin || step === 5) return;
    setCount(step + 1);
    if (step === 4) setOrigin(markPosition());
  }

  function finishReturn() {
    setOrigin(null);
    setReturning(false);
    mark.current.closest("a").focus({ preventScroll: true });
  }

  function flyHome() {
    if (returning) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishReturn();
      return;
    }
    // The navigation may have moved since the leaf fell.
    setOrigin(markPosition());
    setReturning(true);
  }

  const returnLabel = zh ? "让叶子回到标识" : "Return the leaf to the logo";

  return <>
    <Link to="/" aria-label={zh ? "半面奖" : "The Halface Prize"} onClick={activate}
      className="prize-brand flex shrink-0 items-center gap-2.5">
      <span ref={mark} className="relative block size-[37px]">
        <img src={bare} width="37" height="37" alt="" />
        {!origin && <Leaf />}
        <span role="status" className="leaf-hint">
          {step >= 2 && <span key={step}>{hints[step - 2][zh ? 0 : 1]}</span>}
        </span>
      </span>
      {children}
    </Link>
    {count === 5 && createPortal(<LeafRain />, document.body)}
    {origin && createPortal(
      <button className={returning ? "fallen-leaf returning" : "fallen-leaf"} style={origin}
        disabled={count === 5} title={returnLabel} aria-label={returnLabel}
        onClick={flyHome}
        onAnimationEnd={event => { if (event.animationName === "fly-home") finishReturn(); }}>
        <Leaf />
      </button>, document.body)}
  </>;
}
