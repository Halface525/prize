import { LeafArrow } from "./LeafArrow";
import { Link } from "react-router";
import { MarkdownBody } from "./MarkdownBody";
import { Certificate } from "./Certificate";
import { Keepsake } from "./Keepsake";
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
        {vacant && !draw.placeholder && <Keepsake key={draw.id} draw={draw} />}
        {!vacant && !draw.placeholder && (
          <button className="action" onClick={() => window.print()}>
            {lang === "zh" ? "打印奖状 / 另存 PDF" : "Print certificate / Save PDF"}
          </button>
        )}
      </header>
      {vacant ? <div className="paper-note"><h2 className="section-title">{t.draw.vacant}</h2>{t.draw.vacantNote}</div>
        : <Certificate draw={draw}/>}
      <div className="record-body">
        {draw.winners.map((w, i) => (
          <div className="public-metric" key={i}>
            <Link to={"/domains/" + w.domainId} className="text-link">{domainLabel(w, lang)} <LeafArrow /></Link>
            {draw.winners.length > 1 && <b>{pick(w, "name", lang)}</b>}
            <span>{pick(w, "metricLabel", lang) || t.draw.metricDefault}</span>
            <strong className="figure">{pick(w, "metric", lang)}</strong>
          </div>
        ))}
        <article>
          <h2 className="section-title mb-6">{vacant ? (lang === "zh" ? "本期公示" : "Record") : t.draw.grounds}</h2>
          {loading && <p>{t.common.loading}</p>}
          {error && <p>{t.common.loadFailed} {error}</p>}
          {content && <MarkdownBody>{content}</MarkdownBody>}
        </article>
        <dl className="settlement">
          <div><dt>{t.draw.pool}</dt><dd>{formatAmount(draw.pool)}</dd></div>
          {!vacant && <div><dt>{t.draw.perWinnerLabel}</dt><dd>{formatAmount(draw.perWinner)}</dd></div>}
          <div><dt>{t.draw.balanceAfter}</dt><dd>{formatAmount(draw.balanceAfter)}</dd></div>
        </dl>
      </div>
    </>
  );
}
