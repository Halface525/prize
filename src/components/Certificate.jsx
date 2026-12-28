import { LeafArrow } from "./LeafArrow";
import { LaureateName } from "./LaureateName";
import { Link } from "react-router";
import { getDomain } from "../data/domains";
import { winnerCount } from "../data/draws";
import { formatAmount } from "../data/fund";
import { formatDate } from "../utils/time";
import { useI18n, pick } from "../i18n";

export function Certificate({ draw, home = false }) {
  const { lang, t } = useI18n();
  return (
    <section className="ceremony">
      <div className="certificate-body">
        <div>
          {draw.winners.map((winner, i) => {
            const domain = getDomain(winner.domainId);
            return (
              <div className="recipient" key={i}>
                {domain && <p className="award-domain">Domain {domain.indexEn} · {domain.nameEn}</p>}
                <h3><LaureateName name={pick(winner, "name", lang)} /></h3>
                <p className="award-names">
                  <span lang="zh">「{winner.award}」</span>
                  {winner.awardEn && <span lang="en"> · {winner.awardEn}</span>}
                </p>
              </div>
            );
          })}
        </div>
        <div className="certificate-amount">
          <strong className="figure">{formatAmount(draw.perWinner)}</strong>
          <p>{t.draw.pool} {formatAmount(draw.pool)} ÷ {t.draw.awardShareCount(winnerCount(draw))}</p>
        </div>
      </div>
      <div className="ceremony-meta">
        <h2>{home ? t.home.latestTitle : "The Halface Prize"} · {t.draw.period(draw.period)}</h2>
        <time dateTime={draw.date}>{formatDate(draw.date, lang)}</time>
        {home && <Link to={"/winners/" + draw.id}>{t.home.record} <LeafArrow>→</LeafArrow></Link>}
      </div>
    </section>
  );
}
