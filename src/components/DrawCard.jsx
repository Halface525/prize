import { LeafArrow } from "./LeafArrow";
import { LaureateName } from "./LaureateName";
import { Link } from "react-router";
import { useI18n, pick } from "../i18n";
import { formatAmount } from "../data/fund";

export function DrawCard({ draw, compact, domain }) {
  const {lang,t} = useI18n();
  const list = draw.winners.filter(w => !domain || w.domainId === domain);
  return (
    <Link className={"archive-row" + (compact ? " compact" : "")} to={"/winners/" + draw.id}>
      <div className="round-id">
        <strong>{t.draw.period(draw.period)}</strong>
        <time>{draw.date}</time>
        {draw.placeholder && <span>{t.draw.placeholder}</span>}
      </div>
      <div>
        {!list.length && <span className="muted">{t.draw.vacant}</span>}
        {list.map((w,i) => (
          <div className="record-line" key={i}>
            <div>
              <h2><LaureateName name={pick(w, "name", lang)} /></h2>
              <p>{pick(w, "award", lang)}</p>
            </div>
            {!compact && w.metric != null && <div>
              <strong className="figure">{pick(w, "metric", lang)}</strong>
              <p>{pick(w, "metricLabel", lang) || t.draw.metricDefault}</p>
            </div>}
          </div>
        ))}
      </div>
      {compact && <span>{t.draw.pool} {formatAmount(draw.pool)}</span>}
      <LeafArrow />
    </Link>
  );
}
