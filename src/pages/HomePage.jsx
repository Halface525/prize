import { Link } from "react-router";
import { HeroCard } from "../components/HeroCard";
import { Countdown } from "../components/Countdown";
import { MarkdownBody } from "../components/MarkdownBody";
import { GoldButton } from "../components/GoldButton";
import { Mark } from "../components/Mark";
import { latestDraw, sortedDraws } from "../data/draws";
import { sortedBulletins } from "../data/bulletin";
import { formatAmount, fund } from "../data/fund";
import { site } from "../data/site";
import { charterLink } from "../utils/charter";
import { formatDate } from "../utils/time";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLeaf } from "../hooks/useLeaf";
import { useI18n, pick } from "../i18n";
import "./home.css";

const latest = latestDraw();
const awards = sortedDraws().flatMap(draw =>
  draw.winners.map(winner => ({ draw, winner }))
).slice(0, 4);

function LeafArrow() {
  const { color } = useLeaf();
  return (
    <span className="leaf-arrow" aria-hidden="true">
      <span>↗</span>
      <svg viewBox="120 104 50 75" width="19" height="28">
        <path d="M126 173 C124 135 133 120 164 110 C168 146 155 164 126 173Z"
          fill={color} stroke="#16264d" strokeOpacity=".22" />
      </svg>
    </span>
  );
}

function Result() {
  const { lang, t } = useI18n();
  if (!latest) return null;
  return (
    <section className="ceremony">
      <span className="seal"><Mark size={44} /></span>
      <h2 className="eyebrow">{t.home.latestTitle} · {t.draw.period(latest.period)}</h2>
      <h3>{latest.winners.length
        ? latest.winners.map(w => pick(w, "award", lang)).join(t.home.recentAwardSep)
        : t.draw.vacant}</h3>
      <p>{latest.winners.length
        ? latest.winners.map(w => pick(w, "name", lang)).join(t.home.recentAwardSep)
        : t.home.vacancy}</p>
      <p className="ceremony-meta">
        <time dateTime={latest.date}>{formatDate(latest.date, lang)}</time>
        <span>{t.draw.pool} · {formatAmount(latest.pool)}</span>
      </p>
      <Link to={"/winners/" + latest.id}>{t.home.record} →</Link>
    </section>
  );
}

export function HomePage() {
  useDocumentTitle(null);
  const { lang, t } = useI18n();
  const h = t.home;
  return (
    <div className="prize-home">
      <HeroCard />
      <div className="home-status">
        <section>
          <h2 className="eyebrow">{h.account}</h2>
          <div className="status-value figure">{formatAmount(fund.balance)}</div>
          <p>{lang === "zh" ? fund.source + fund.policy : fund.sourceEn + " " + fund.policyEn}</p>
          <div className="status-foot">
            <time dateTime={fund.updatedAt}>{t.fund.asOf} {fund.updatedAt}</time>
            <Link className="home-link" to={charterLink.chapter(2)}>{t.fund.charterRef}</Link>
          </div>
        </section>
        <Countdown className="selection-summary" />
      </div>
      <Result />
      {awards.length > 0 && (
        <section className="home-list">
          <div className="news-head">
            <h2>{h.laureates}</h2>
            <Link className="home-link" to="/winners">{h.viewAllDraws}</Link>
          </div>
          <div className="award-grid">
            {awards.map(({ draw, winner }, i) => (
              <Link key={draw.id + i} className="award-card" to={"/winners/" + draw.id}>
                <div className="award-top">
                  <span>{t.draw.period(draw.period)}</span>
                  <LeafArrow />
                </div>
                <h3>{pick(winner, "award", lang)}</h3>
                <p>{pick(winner, "name", lang)}</p>
                <time dateTime={draw.date}>{formatDate(draw.date, lang)}</time>
              </Link>
            ))}
          </div>
        </section>
      )}
      <section className="home-list">
        <div className="news-head">
          <h2>{h.gazette}</h2>
          <Link className="home-link" to="/bulletin">{h.recentViewAll}</Link>
        </div>
        {sortedBulletins().slice(0, 3).map(n => (
          <Link className="notice-row" key={n.id} to={"/bulletin/" + n.id}>
            <time dateTime={n.date}>{n.date}</time>
            <span className="notice-kind">{n.kind === "dispatch" ? t.bulletin.kindDispatch : t.bulletin.kindNotice}</span>
            <span className="notice-title">{pick(n, "title", lang)}</span>
            <LeafArrow />
          </Link>
        ))}
      </section>
      <section className="origin-copy">
        <h2>{h.originTitle}</h2>
        <div className="mx-auto max-w-[720px]">
          <MarkdownBody>{h.origin}</MarkdownBody>
          <p className="font-display mt-8 text-center text-xl italic">{h.originClosing}</p>
        </div>
      </section>
      <section className="home-apply">
        <img alt="" src={import.meta.env.BASE_URL + "prize-mist.jpg"} loading="lazy" />
        <h2>{h.ctaTitle}</h2>
        <p>{h.ctaDesc}</p>
        <a className="home-link" href={"mailto:" + site.email}>{site.email}</a>
        <GoldButton to="/apply">{h.ctaButton}</GoldButton>
      </section>
    </div>
  );
}
