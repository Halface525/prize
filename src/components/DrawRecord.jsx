import { Link } from "react-router";
import { MarkdownBody } from "./MarkdownBody";
import { Certificate } from "./Certificate";
import { formatDate } from "../utils/time";
import { formatAmount } from "../data/fund";
import { useI18n, pick } from "../i18n";
import { domainLabel } from "../utils/laureate";

export function DrawRecord({ draw, content, loading, error }) {
  const {lang,t} = useI18n();
  const vacant = draw.winners.length === 0;
  return (
    <>
      <header className="pair record-heading">
        <h1 className="font-display text-3xl font-bold">{t.draw.period(draw.period)} · {formatDate(draw.date,lang)}</h1>
        {draw.placeholder && <strong>{t.draw.placeholder}</strong>}
        {!vacant && !draw.placeholder && (
          <button className="action" onClick={() => window.print()}>
            {lang === "zh" ? "打印奖状 / 另存 PDF" : "Print certificate / Save PDF"}
          </button>
        )}
      </header>
      {vacant ? <div className="paper-note"><h2 className="section-title">{t.draw.vacant}</h2>{t.draw.vacantNote}</div>
        : <Certificate draw={draw}/>}
      <div className="read-split mt-12">
        <article>
          <h2 className="section-title mb-6">{vacant ? (lang === "zh" ? "本期公示" : "Record") : t.draw.grounds}</h2>
          {loading && <p>{t.common.loading}</p>}
          {error && <p>{t.common.loadFailed} {error}</p>}
          {content && <MarkdownBody>{content}</MarkdownBody>}
        </article>
        <aside className="paper-note settlement">
          {draw.winners.map((w,i) => (
            <div key={i}>
              <Link to={"/domains/"+w.domainId} className="text-link">{domainLabel(w,lang)} ↗</Link>
              <h3>{pick(w,"name",lang)}</h3>
              <p>{pick(w,"metricLabel",lang) || t.draw.metricDefault}</p>
              <strong className="figure">{w.metric}</strong>
            </div>
          ))}
          <p className="pair">{t.draw.pool}<strong>{formatAmount(draw.pool)}</strong></p>
          {!vacant && <p className="pair">{t.draw.perWinnerLabel}<strong>{formatAmount(draw.perWinner)}</strong></p>}
          <p className="pair">{t.draw.balanceAfter}<strong>{formatAmount(draw.balanceAfter)}</strong></p>
        </aside>
      </div>
    </>
  );
}
