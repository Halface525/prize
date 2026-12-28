import { useEffect, useId, useRef, useState } from "react";
import { useI18n, pick } from "../i18n";
import { useLeaf } from "../hooks/useLeaf";
import { formatDate } from "../utils/time";
import { formatAmount } from "../data/fund";
import { domainLabel } from "../utils/laureate";
import { paintAward, saveAward } from "../utils/awardSheet";
import { SlidingPill } from "./SlidingPill";

export function AwardDownloads({ draw }) {
  const { lang, t } = useI18n();
  const { url } = useLeaf();
  const zh = lang === "zh";
  const id = useId();
  const dialog = useRef(null);
  const sheet = useRef(null);
  const [index, setIndex] = useState(null);
  const [status, setStatus] = useState("");
  const winner = draw.winners[index];
  const title = zh ? "下载奖状" : "Download certificate";

  useEffect(() => {
    if (!winner) return;
    let active = true;
    const mark = new Image();
    mark.src = url;
    mark.decode().then(() => {
      if (!active) return;
      paintAward(sheet.current, mark, {
        zh, period: t.draw.period(draw.period), date: formatDate(draw.date, lang),
        domain: domainLabel(winner, lang), award: pick(winner, "award", lang),
        name: pick(winner, "name", lang), joint: winner.recipients?.length > 1,
        amount: formatAmount(draw.perWinner),
      });
      setStatus("ready");
    }).catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, [winner, draw, lang, zh, t, url]);

  function select(i) {
    if (i === index) return;
    setStatus("loading");
    setIndex(i);
  }

  async function download(format) {
    setStatus("saving");
    try {
      const filename = ["Halface", draw.period, pick(winner, "award", lang), lang].join("-");
      await saveAward(sheet.current, filename, format);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  return <>
    <button className="action" aria-haspopup="dialog" onClick={() => {
      select(0);
      dialog.current.showModal();
    }}>{title}</button>
    <dialog ref={dialog} aria-labelledby={id} className="keepsake award-downloads"
      onClose={() => setIndex(null)}>
      <div className="flex items-center justify-between">
        <h2 id={id} className="font-display text-xl font-bold">{title}</h2>
        <button className="size-11 text-2xl" aria-label={zh ? "关闭" : "Close"}
          onClick={() => dialog.current.close()}>×</button>
      </div>
      {draw.winners.length > 1 && <SlidingPill className="switcher award-options" role="group"
        aria-label={zh ? "选择奖项" : "Select award"}>
        {draw.winners.map((w, i) => (
          <button key={i} aria-pressed={index === i} disabled={status === "saving"}
            onClick={() => select(i)}>{pick(w, "award", lang)}</button>
        ))}
      </SlidingPill>}
      {winner && <canvas key={index} ref={sheet} width="3000" height="2100"
        className="mt-3 w-full" aria-label={[pick(winner, "name", lang), pick(winner, "award", lang),
          t.draw.period(draw.period), formatAmount(draw.perWinner)].join(" · ")} />}
      {status === "error" && <p role="alert">{zh ? "请关闭后重新打开奖状再试。" : "Please reopen the certificate and try again."}</p>}
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {["PDF", "PNG"].map(format => <button key={format} disabled={status !== "ready"}
          className={"action disabled:opacity-50" + (format === "PDF" ? " primary" : "")}
          onClick={() => download(format)}>{zh ? "下载 " : "Save "}{format}</button>)}
      </div>
    </dialog>
  </>;
}
