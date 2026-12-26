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
import { useI18n, pick } from "../i18n";
import "./home.css";

export function HomePage() {
  useDocumentTitle(null);
  const { lang, t } = useI18n();
  const h = t.home;
  const latest = latestDraw();
  const awards = sortedDraws().filter(d => d.winners.length).slice(0, 4);
  const notices = sortedBulletins().filter(n => !/-round-\d+-(vacant|award|closed)$/.test(n.id)).slice(0, 3);
  return (
    <div className="prize-home">
      <HeroCard />
      <div className="home-content">
        <div className="home-status">
          {latest && (
            <Link to={"/winners/" + latest.id} className="round-summary">
              <h2 className="eyebrow">{h.latestTitle} · {t.draw.period(latest.period)}</h2>
              <div className="status-value">{latest.winners.length
                ? latest.winners.map(w => pick(w, "award", lang)).join(h.recentAwardSep) : t.draw.vacant}</div>
              <p>{latest.winners.length
                ? latest.winners.map(w => pick(w, "name", lang)).join(h.recentAwardSep) : t.draw.vacantNote}</p>
              <div className="status-foot">
                <time>{formatDate(latest.date, lang)}</time>
                <span className="home-link">{h.record} →</span>
              </div>
            </Link>
          )}
          <section>
            <h2 className="eyebrow">{h.account}</h2>
            <div className="status-value figure">{formatAmount(fund.balance)}</div>
            <p>{lang === "zh" ? fund.source + fund.policy : fund.sourceEn + " " + fund.policyEn}</p>
            <div className="status-foot">
              <time>{t.fund.asOf} {fund.updatedAt}</time>
              <Link className="home-link" to={charterLink.chapter(2)}>{t.fund.charterRef}</Link>
            </div>
          </section>
          <Countdown className="selection-summary" />
        </div>
        <div className="home-news">
          {awards.length > 0 && <section className="home-awards">
            <div className="news-head flex flex-wrap items-baseline justify-between gap-3">
              <h2>{h.laureates}</h2>
              <Link className="home-link" to="/winners">{h.viewAllDraws}</Link>
            </div>
            {awards.map(d => <Link key={d.id} className="award-row" to={"/winners/" + d.id}>
              <span className="font-sans text-sm text-muted">{t.draw.period(d.period)}</span>
              <strong className="text-xl">{d.winners.map(w => pick(w,"award",lang)).join(h.recentAwardSep)}</strong>
              <span>{d.winners.map(w => pick(w,"name",lang)).join(h.recentAwardSep)}</span>
              <span className="text-gold" aria-hidden="true">↗</span>
            </Link>)}
          </section>}
          <section className="home-notices">
            <div className="news-head flex flex-wrap items-baseline justify-between gap-2">
              <h2>{t.bulletin.title}</h2>
              <Link className="home-link" to="/bulletin">{h.recentViewAll}</Link>
            </div>
            {notices.map(n => <Link className="notice-row" key={n.id} to={"/bulletin/" + n.id}>
              <div>
                <div className="mb-1 font-sans text-xs text-muted">
                  {n.date} · {n.kind === "dispatch" ? t.bulletin.kindDispatch : t.bulletin.kindNotice}
                </div>
                {pick(n, "title", lang)}
              </div>
              <span className="text-gold" aria-hidden="true">↗</span>
            </Link>)}
          </section>
        </div>
        <div className="home-about">
          <section className="origin-copy">
            <h2>{h.originTitle}</h2>
            <div className="min-w-0">
              <MarkdownBody>{h.origin}</MarkdownBody>
              <p className="font-display mt-6 text-xl italic text-muted">{h.originClosing}</p>
            </div>
          </section>
          <section className="home-apply">
            <div>
              <Mark size={52} />
              <h2>{h.ctaTitle}</h2>
              <p className="mt-3 leading-relaxed text-muted">{h.ctaDesc}</p>
              <a className="home-link mt-3 inline-block" href={"mailto:" + site.email}>{site.email}</a>
            </div>
            <GoldButton to="/apply">{h.ctaButton}</GoldButton>
          </section>
        </div>
      </div>
    </div>
  );
}
