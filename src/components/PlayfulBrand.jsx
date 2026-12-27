import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router";
import { useLeaf, markURL } from "../hooks/useLeaf";
import { useI18n } from "../i18n";

const bare = markURL(null, false);

function Leaf() {
  const { color } = useLeaf();
  return <svg viewBox="0 0 240 240" aria-hidden="true">
    <path d="M126 173 C124 135 133 120 164 110 C168 146 155 164 126 173Z" fill={color}/>
  </svg>;
}

export function PlayfulBrand({ children }) {
  const { lang } = useI18n();
  const { pathname } = useLocation();
  const mark = useRef(null);
  const clicks = useRef({ time: 0, count: 0 });
  const [origin, setOrigin] = useState(null);
  const zh = lang === "zh";

  function activate(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (pathname === "/" || origin) event.preventDefault();
    if (pathname === "/" && !origin) window.scrollTo(0, 0);
    if (origin) {
      setOrigin(null);
      return;
    }
    const now = performance.now();
    const count = now - clicks.current.time < 1000 ? clicks.current.count + 1 : 1;
    clicks.current = { time: now, count: count % 5 };
    if (count === 5) {
      const { left, top } = mark.current.getBoundingClientRect();
      setOrigin({ "--start-x": left + 22 + "px", "--start-y": top + 22 + "px" });
    }
  }

  return <>
    <Link to="/" aria-label={zh ? "半面奖" : "The Halface Prize"} onClick={activate}
      className="prize-brand flex shrink-0 items-center gap-2.5">
      <span ref={mark} className="relative block size-[37px]">
        <img src={bare} width="37" height="37" alt="" />
        {!origin && <Leaf />}
      </span>
      {children}
    </Link>
    {origin && createPortal(
      <button className="fallen-leaf" style={origin}
        aria-label={zh ? "让叶子回到标识" : "Return the leaf to the logo"}
        onClick={() => { setOrigin(null); mark.current.closest("a").focus({preventScroll:true}); }}>
        <Leaf />
        <span role="status">{zh ? "委员会正在处理落叶。" : "The Committee is tending to a fallen leaf."}</span>
      </button>, document.body)}
  </>;
}
