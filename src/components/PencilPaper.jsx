import { useEffect, useRef, useState } from "react";
import { useLeaf, LEAF_PATH } from "../hooks/useLeaf";
import { useI18n } from "../i18n";

// 画布保持固定比例和分辨率，旋转手机或缩放页面时不清空笔迹。
function point(event, bounds) {
  return {
    x: (event.clientX - bounds.left) * 1440 / bounds.width,
    y: (event.clientY - bounds.top) * 900 / bounds.height,
    pressure: event.pointerType === "pen" ? event.pressure : 0.5,
  };
}

// 每隔一个画布像素落一簇深浅不一的石墨颗粒，笔尖外沿逐渐变稀。
function pencil(ctx, from, to, width) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = from.x + dx * t;
    const y = from.y + dy * t;
    const pressure = from.pressure + (to.pressure - from.pressure) * t;
    const radius = width * (0.55 + pressure);
    for (let j = 0; j < 9; j++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * radius;
      ctx.globalAlpha = (0.2 + Math.random() * 0.55) * (0.55 + pressure * 0.55);
      ctx.fillRect(x + r * Math.cos(angle), y + r * Math.sin(angle), 1.35, 1.35);
    }
  }
}

export function PencilPaper() {
  const { lang } = useI18n();
  const { color } = useLeaf();
  const [drawn, setDrawn] = useState(false);
  const [floating, setFloating] = useState(false);
  const stroke = useRef(null);
  const timer = useRef(null);
  const zh = lang === "zh";

  useEffect(() => () => clearTimeout(timer.current), []);

  function start(event) {
    if (stroke.current || event.button !== 0 || !event.isPrimary) return;
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    if (!context) return;
    canvas.setPointerCapture(event.pointerId);
    clearTimeout(timer.current);
    setFloating(false);
    setDrawn(true);
    context.fillStyle = "#302e2c";
    const bounds = canvas.getBoundingClientRect();
    const first = point(event, bounds);
    const width = Math.min(4.2, 1550 / bounds.width);
    pencil(context, first, first, width);
    stroke.current = { pointer: event.pointerId, context, width, last: first };
  }

  function move(event) {
    const active = stroke.current;
    if (!active || active.pointer !== event.pointerId) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const samples = event.nativeEvent.getCoalescedEvents?.();
    for (const sample of samples?.length ? samples : [event]) {
      const next = point(sample, bounds);
      pencil(active.context, active.last, next, active.width);
      active.last = next;
    }
  }

  function finish(event) {
    if (stroke.current?.pointer !== event.pointerId) return;
    stroke.current = null;
    timer.current = setTimeout(() => setFloating(true), 2600);
  }

  const prompt = zh ? "本页余下的空白，归你。" : "The rest of this page is yours.";
  return <div id="paper" className="pencil-paper"
    style={{ backgroundImage: `url("${import.meta.env.BASE_URL}media/new-year-2027/paper.jpg")` }}>
    <canvas width="1440" height="900"
      aria-label={prompt + (zh ? "可以用鼠标、手指或笔在这里画画。" : " Draw here with a mouse, finger or pen.")}
      onPointerDown={start} onPointerMove={move} onPointerUp={finish}
      onPointerCancel={finish} onLostPointerCapture={finish} />
    <span aria-hidden="true" className={"paper-prompt" + (drawn ? " has-ink" : "")}>
      {prompt}
      <svg viewBox="0 0 92 23" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18C27 6 10 26 35 16S31 25 55 17L65 17M65 17l7-7 14-8 3 5-14 8zM72 10l3 5M68 14l1 2M83 4l3 5" />
      </svg>
    </span>
    {floating && <svg aria-hidden="true" className="paper-leaf" viewBox="122 106 47 71"
      onAnimationEnd={() => setFloating(false)}>
      <path d={LEAF_PATH} fill={color} />
    </svg>}
  </div>;
}
