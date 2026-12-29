import { useEffect, useId, useRef } from "react";
import { useLeaf, LEAF_PATH } from "../hooks/useLeaf";
import { sketches } from "../data/newYearSketches";

// 按笔画长度分配时间，画完后只让几处小景动一下。
function draw(svg, scene) {
  const animations = [];
  const lines = svg.querySelector(".pencil-lines");
  const strokes = Array.from(lines.children);
  const lengths = strokes.map(path => path.getTotalLength());
  const total = lengths.reduce((sum, length) => sum + length, 0);
  let delay = 0;
  function play(target, frames, duration, offset = 0) {
    animations.push(target.animate(frames, { delay: delay + offset, duration, fill: "backwards" }));
  }
  strokes.forEach((path, index) => {
    const duration = 1270 * lengths[index] / total + 55;
    play(path, { strokeDashoffset: [1, 0] }, duration);
    delay += duration + 36;
  });

  if (scene === "bell") {
    play(lines, { transform: [0, -13, 10, -6, 3, 0].map(a => `rotate(${a}deg)`) }, 1150);
  } else if (scene === "ant") {
    play(lines, { transform: [0, 4, 6, 6, 11, 15].map((x, i) =>
      `translate(${x}px, ${i === 1 || i === 4 ? -3 : 0}px)`) }, 850);
  } else if (scene === "dinner") {
    strokes.slice(-2).forEach((path, i) => play(path, {
      transform: ["translateY(0)", "translate(4px,-8px)", "translateY(-14px)", "translateY(0)"],
      opacity: [1, .62, 0, 1],
    }, 1750, i * 290));
  } else if (scene === "tree") {
    play(svg.querySelector(".new-bud"), {
      transform: ["scale(0)", "scale(1.12)", "scale(1)"],
    }, 850);
  } else if (scene === "window") {
    play(svg.querySelector("rect"), { opacity: [0, 1] }, 850);
  }
  return animations;
}

function MarginSketch({ sketch, left }) {
  const ref = useRef(null);
  const filter = useId();
  const { color } = useLeaf();
  const { name, weight = 3.7, viewBox = "-110 -100 220 200" } = sketch;
  useEffect(() => {
    const svg = ref.current;
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let animations = [];
    svg.style.visibility = "hidden";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      svg.style.visibility = "";
      animations = draw(svg, name);
    }, { rootMargin: "0px 0px -8% 0px" });
    observer.observe(svg);
    return () => {
      svg.style.visibility = "";
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    };
  }, [name]);

  return <svg ref={ref} aria-hidden="true" className={"margin-sketch " + name}
    data-side={left ? "left" : "right"} viewBox={viewBox}>
    <defs>
      <filter id={filter}>
        <feTurbulence type="fractalNoise" baseFrequency=".11" numOctaves="3" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale={weight * 1.15}
          xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    {name === "window" && <rect x="-78" y="-73" width="156" height="146" fill="#ffdf93" />}
    <g className="pencil-lines" fill="none" stroke="#454039" strokeWidth={weight}
      strokeLinecap="round" strokeLinejoin="round" filter={`url(#${filter})`}>
      {sketch.lines.map(d => <path key={d} d={d} pathLength="1" strokeDasharray="1 1" />)}
    </g>
    {name === "tree" && <g transform="translate(46 -27) scale(.47) translate(-126 -173)">
      <path className="new-bud" d={LEAF_PATH} fill={color} />
    </g>}
  </svg>;
}

export function IllustratedParagraph({ children }) {
  const index = typeof children === "string"
    ? sketches.findIndex(s => s.cues.some(cue => children.includes(cue))) : -1;
  if (index < 0) return <p>{children}</p>;
  const sketch = sketches[index];
  return <p className="sketched-line" id={"sketch-" + sketch.name}>
    {children}
    <MarginSketch key={sketch.name} sketch={sketch} left={index % 2 === 1} />
  </p>;
}
