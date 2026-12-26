import { SlidingPill } from "./SlidingPill";
import { LeafArrow } from "./LeafArrow";
import { useState } from "react";
import { useI18n } from "../i18n";
import { DEFAULT_LEAF, parseColor, useLeaf } from "../hooks/useLeaf";
import { Mark } from "./Mark";

const swatches = [DEFAULT_LEAF, "#96A349", "#BC934C", "#C64A35", "#B95780", "#7656AD", "#3377B6", "#16264D"];

async function downloadPNG(url, filename) {
  const image = new Image();
  image.src = url;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 960;
  canvas.getContext("2d").drawImage(image, 0, 0, 960, 960);
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = filename + ".png";
  link.click();
}

export function LeafPicker() {
  const { t: { committee: text } } = useI18n();
  const { color, setColor, url, temporary } = useLeaf();
  const [draft, setDraft] = useState(null);
  const [failed, setFailed] = useState(false);
  const invalid = draft !== null && !parseColor(draft);
  const filename = "halface-" + color.slice(1);

  function choose(next) {
    setColor(next.toUpperCase());
    setDraft(null);
    setFailed(false);
  }

  function randomize() {
    const offset = 1 + Math.floor(Math.random() * 0xffffff);
    const value = (parseInt(color.slice(1), 16) + offset) % 0x1000000;
    choose("#" + value.toString(16).padStart(6, "0"));
  }

  return (
    <div className="mt-6">
      <div className="mt-5 rounded-2xl border border-line bg-cream px-5 py-6 sm:p-8">
        <div className="grid items-center gap-6 sm:grid-cols-[minmax(180px,35%)_1fr] sm:gap-9">
          <label className="relative mx-auto block rounded-xl focus-within:ring-2 focus-within:ring-navy">
            <Mark size={220} />
            <input type="color" aria-label={text.leafPick} value={color}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              onChange={(e) => choose(e.target.value)} />
          </label>
          <div className="min-w-0">
            <div className="mark-parts" aria-hidden="true">
              <i /> + <i /> + <i style={{background:color}} />
            </div>
            <p className="mb-5">{text.markBody}</p>
            <h3 className="font-display text-xl font-bold text-navy">{text.leafTitle}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">{text.leafNote}</p>
            <SlidingPill className="swatches mt-4 flex flex-wrap gap-1" role="group" aria-label={text.leafPick}>
              {swatches.map((hex) => (
                <button key={hex} type="button" title={hex} aria-label={hex}
                  aria-pressed={color === hex} onClick={() => choose(hex)}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-full hover:bg-white/70">
                  <span style={{ background: hex }} className="h-7 w-7 rounded-full" />
                </button>
              ))}
            </SlidingPill>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-sm text-navy">
              <label className="flex h-11 items-center gap-2 rounded-lg border border-black/20 bg-white px-3 focus-within:ring-2">
                <span className="h-4 w-4 rounded-full border border-black/15" style={{ background: color }} />
                <input aria-label="HEX" className="w-[8ch] font-mono uppercase outline-none"
                  value={draft ?? color} spellCheck={false} autoComplete="off"
                  aria-invalid={invalid} aria-describedby={invalid ? "hex-error" : undefined}
                  onChange={(e) => {
                    const value = e.target.value;
                    setDraft(value);
                    const next = parseColor(value);
                    if (next) setColor(next);
                  }}
                  onBlur={() => { if (!invalid) setDraft(null); }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setDraft(null);
                    if (e.key === "Enter" && !invalid) e.currentTarget.blur();
                  }} />
              </label>
              <button type="button" className="min-h-11 cursor-pointer hover:underline" onClick={randomize}>{text.leafRandom}</button>
              <button type="button" className="min-h-11 cursor-pointer hover:underline" onClick={() => choose(DEFAULT_LEAF)}>{text.leafReset}</button>
            </div>
            {invalid && <p id="hex-error" className="mt-2 text-sm text-red-800">{text.leafInvalid}</p>}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
          <div className="min-w-0 flex-1 basis-64 text-[14px] leading-relaxed">
            <p>{text.leafHint}</p>
            {temporary && <p role="status" className="text-[var(--muted)]">{text.leafTemporary}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-2 font-sans text-sm text-navy">
            <span className="mr-1">{text.leafDownload}</span>
            <a className="inline-flex h-11 items-center rounded-full border border-navy px-4 hover:bg-navy hover:text-white"
              download={filename + ".svg"} href={url}>SVG <LeafArrow>↓</LeafArrow></a>
            <button type="button" className="h-11 cursor-pointer rounded-full border border-navy px-4 hover:bg-navy hover:text-white"
              onClick={() => downloadPNG(url, filename).catch(() => setFailed(true))}>PNG <LeafArrow>↓</LeafArrow></button>
          </div>
        </div>
        {failed && <p role="alert" className="mt-2 text-sm text-red-800">{text.leafError}</p>}
      </div>
    </div>
  );
}
