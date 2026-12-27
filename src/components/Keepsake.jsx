import { useEffect, useId, useRef, useState } from "react";
import { useLeaf } from "../hooks/useLeaf";
import { useI18n } from "../i18n";
import { formatDate } from "../utils/time";
import { sortedDraws } from "../data/draws";
import { paintKeepsake } from "../utils/paintKeepsake";

function vacancyRun(draw) {
  const rounds = sortedDraws().filter(d => d.period <= draw.period);
  let count = 0;
  for (const round of rounds) {
    if (round.placeholder || round.winners.length || round.period !== draw.period - count) break;
    count++;
  }
  return count;
}

export function Keepsake({ draw }) {
  const { lang, t } = useI18n();
  const zh = lang === "zh";
  const { url } = useLeaf();
  const dialog = useRef(null);
  const sheet = useRef(null);
  const id = useId();
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const title = draw ? (zh ? "空缺证明" : "Certificate of Vacancy")
    : (zh ? "未获奖证明" : "Certificate of Non-Award");
  const recipient = draw ? (zh ? "无人" : "Nobody") : name.trim();
  const run = draw ? vacancyRun(draw) : 0;

  useEffect(() => {
    if (!date) return;
    let active = true;
    const image = new Image();
    image.src = url;
    image.decode().then(() => {
      if (!active) return;
      paintKeepsake(sheet.current, image, {
        zh, title, recipient, date: formatDate(date, lang),
        period: draw ? t.draw.period(draw.period) : null,
      });
      setStatus("ready");
    }).catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, [date, draw, lang, recipient, title, url, zh, t]);

  function open() {
    setStatus("loading");
    setDate(draw?.date ?? new Date().toLocaleDateString("sv-SE", {timeZone:"Asia/Shanghai"}));
    dialog.current.showModal();
  }

  function download() {
    sheet.current.toBlob(blob => {
      if (!blob) return setStatus("error");
      const link = document.createElement("a");
      link.download = draw ? "halface-vacancy-" + draw.period + ".png" : "halface-souvenir.png";
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    });
  }

  return <>
    <button className="action" onClick={open} aria-haspopup="dialog">
      {zh ? (draw ? "查看空缺证明" : "制作未获奖证明") : (draw ? "View certificate of vacancy" : "Make a non-award certificate")}
    </button>
    <dialog ref={dialog} aria-labelledby={id} className="keepsake"
      onClose={() => {
        sheet.current.width = 1800;
        setDate("");
        setName("");
      }}>
      <header className="flex items-center justify-between gap-2">
        <h2 className="font-display text-xl font-bold" id={id}>{title}</h2>
        <button className="size-11 text-2xl" aria-label={zh ? "关闭" : "Close"}
          onClick={() => dialog.current.close()}>×</button>
      </header>
      {!draw && <label className="mb-4 block font-sans text-sm">
        {zh ? "署名或昵称 · 仅在本机生成" : "Name or alias · Created on this device"}
        <input className="mt-2 block w-full rounded-lg border border-line px-3 py-2 text-base"
          value={name} maxLength={32} autoComplete="off"
          placeholder={zh ? "在这里署名" : "Enter a name"}
          onChange={e => {
            const next = e.target.value;
            if (next.trim() !== recipient) setStatus("loading");
            setName(next);
          }}/>
      </label>}
      <canvas ref={sheet} width="1800" height="1350" className="w-full"
        aria-label={[title,recipient, date, draw && t.draw.period(draw.period)].filter(Boolean).join(" · ")} />
      {run > 1 && <p className="mt-4 text-center text-sm italic">
        {zh ? "至此，「无人」已连续 " + run + " 期获奖。" : "Nobody has now won " + run + " rounds in a row."}
      </p>}
      {status === "error" && <p role="alert">{zh ? "生成失败，请关闭后重试。" : "Please close and try again."}</p>}
      <div className="mt-5 flex justify-center">
        <button className="action primary disabled:opacity-40" disabled={!recipient || status !== "ready"}
          onClick={download}>{zh ? "保存为 PNG" : "Save PNG"}</button>
      </div>
    </dialog>
  </>;
}
