import { useEffect, useId, useRef } from "react";

// 复用影片 snow.py 和 plates.py 的笔画。用原稿里的短语定位，增删段落时插图仍跟着句子走。
const sketches = [
  {
    name: "mountains",
    cues: ["没有留下照片的旅行", "Journeys we took no pictures of."],
    viewBox: "75 50 820 410",
    weight: 8,
    lines: [
      "M128 384 193 319 224 273 248 290 293 253 309 211 380 152 419 144 442 122 452 126 505 196 544 242",
      "M474 159 512 119 522 122 578 181 627 206 669 232",
      "M339 184 368 211 392 182 412 208 433 178 458 192 472 157",
      "M495 143 513 159 527 144 548 155",
      "M358 387 436 303 491 211 527 227 575 265 618 245 693 225 730 239 828 318 862 344",
      "M96 393 170 375 249 371 330 378 419 405 490 422 529 422",
      "M425 407 521 393 612 389 786 415 864 439",
      "M576 388 576 355 618 323 659 353 658 394",
      "M566 358 617 319 669 357",
      "M608 389 607 366 625 366 626 390",
      "M267 372 268 307 252 331 261 331 245 352 289 351 275 330 281 330 268 307",
      "M307 376 308 331 297 347 302 347 292 362 322 361 314 347 317 347 308 331",
      "M658 117 Q678 113 691 128 Q701 108 724 109",
      "M748 82 Q762 78 772 89 Q780 75 796 74",
    ],
  },
  {
    name: "earbud",
    cues: ["关于一枚蓝牙耳机的申请", "an entry about a Bluetooth earbud"],
    viewBox: "-90 -110 220 210",
    weight: 3.5,
    lines: [
      "M35 -43 A55 44 0 1 1 -57 -63",
      "M-57 -63 C-45 -82 25 -101 52 -49",
      "M52 -49 C59 6 25 43 9 78 L-16 70 3 9",
      "M-28 -42 a20 17 0 1 1 -40 0 a20 17 0 1 1 40 0",
      "M-13 61 11 68",
      "M82 -43 a9 6 0 1 1 -18 0 a9 6 0 1 1 18 0 l2 -38 q4 9 16 9",
      "M111 -20 a6 4 0 1 1 -12 0 a6 4 0 1 1 12 0 l2 -24 q4 6 10 6",
    ],
  },
  {
    name: "chair",
    cues: ["然后等待人们来信", "and waited for letters."],
    viewBox: "-104 -104 212 220",
    weight: 3.7,
    lines: [
      "M-54 -84 -47 21 53 19 54 86",
      "M-47 21 -52 86",
      "M-51 -51 16 -62 21 16",
      "M-89 92 Q-48 86 11 89 T94 86",
      "M-61 98 7 95",
    ],
  },
  {
    name: "window",
    cues: ["新年快乐。", "Happy New Year."],
    viewBox: "-113 -106 226 212",
    weight: 3.2,
    lines: [
      "M-85 -80 H85 V80 H-85 Z",
      "M-78 -73 H78 V73 H-78 Z",
      "M0 -73 V73",
      "M-78 -9 H78",
      "M-98 84 H98",
      "M47 -26 A18 18 0 1 1 38 -60 C36 -45 35 -38 47 -26",
      "M-56 -58 v17 M-65 -49 h18",
      "M-30 -36 v11 M-35 -31 h10",
      "M-72 45 -43 15 -10 45",
      "M-67 41 V73 H-16 V40",
      "M-39 47 h13 v14 h-13 Z",
    ],
  },
];

function MarginSketch({ sketch }) {
  const ref = useRef(null);
  const filter = useId();
  useEffect(() => {
    const svg = ref.current;
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = [];
    svg.style.visibility = "hidden";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      svg.style.visibility = "";
      const strokes = Array.from(svg.querySelectorAll("path"));
      const lengths = strokes.map(path => path.getTotalLength());
      const total = lengths.reduce((sum, length) => sum + length, 0);
      let delay = 0;
      strokes.forEach((path, index) => {
        const duration = 1550 * lengths[index] / total + 55;
        animations.push(path.animate({ strokeDashoffset: [1, 0] }, { duration, delay, fill: "backwards" }));
        delay += duration + 36;
      });
      const light = svg.querySelector("rect");
      if (light) animations.push(light.animate({ opacity: [0, 1] }, { duration: 850, delay, fill: "backwards" }));
    }, { rootMargin: "0px 0px -8% 0px" });
    observer.observe(svg);
    return () => {
      svg.style.visibility = "";
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    };
  }, []);

  return <svg ref={ref} aria-hidden="true" className={"margin-sketch " + sketch.name} viewBox={sketch.viewBox}>
    <defs>
      <filter id={filter}>
        <feTurbulence type="fractalNoise" baseFrequency=".11" numOctaves="3" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale={sketch.weight * 1.15}
          xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    {sketch.name === "window" && <rect x="-78" y="-73" width="156" height="146" fill="#ffdf93" />}
    <g fill="none" stroke="#454039" strokeWidth={sketch.weight} strokeLinecap="round" strokeLinejoin="round"
      filter={`url(#${filter})`}>
      {sketch.lines.map(d => <path key={d} d={d} pathLength="1" strokeDasharray="1 1" />)}
    </g>
  </svg>;
}

export function IllustratedParagraph({ children }) {
  const sketch = typeof children === "string" && sketches.find(s => s.cues.some(cue => children.includes(cue)));
  if (!sketch) return <p>{children}</p>;
  return <p className="sketched-line">{children}<MarginSketch sketch={sketch} /></p>;
}
