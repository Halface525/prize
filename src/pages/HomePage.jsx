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
        <section className="home-status">
          <div>
            <h2 className="eyebrow">{h.account}</h2>
            <div className="figure mt-3 text-5xl">{formatAmount(fund.balance)}</div>
            <p className="mt-3 font-sans text-xs text-muted">{t.fund.asOf} {fund.updatedAt}</p>
          </div>
          <div className="text-[15px] leading-relaxed text-muted">
            <p>{t.fund.note1}{" "}<strong className="text-ink">{t.fund.note1Strong}</strong></p>
            <p className="mt-1">{lang === "zh" ? fund.source + fund.policy : fund.sourceEn + " " + fund.policyEn}</p>
            <Link className="home-link mt-2 inline-block" to={charterLink.chapter(2)}>{t.fund.charterRef}</Link>
          </div>
          <Countdown />
        </section>
        <div className="home-news">
          {latest && <section>
            <h2>{h.latestTitle}</h2>
            <Link to={"/winners/" + latest.id} className="round-summary">
              <div className="flex flex-wrap items-center gap-3 font-sans text-sm">
                <Mark size={28} />{t.draw.period(latest.period)}
                <time className="ml-auto text-muted">{formatDate(latest.date, lang)}</time>
              </div>
              <h3 className="my-5 text-3xl font-bold">{latest.winners.length
                ? latest.winners.map(w => pick(w,"award",lang)).join(h.recentAwardSep) : t.draw.vacant}</h3>
              <p className="text-[15px] text-muted">{latest.winners.length
                ? latest.winners.map(w => pick(w,"name",lang)).join(h.recentAwardSep) : t.draw.vacantNote}</p>
              <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-black/10 pt-4 text-sm">
                <span>{t.draw.pool} · {formatAmount(latest.pool)}</span><span className="home-link">{h.record} →</span>
              </div>
            </Link>
          </section>}
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2>{t.bulletin.title}</h2>
              <Link className="home-link" to="/bulletin">{h.recentViewAll}</Link>
            </div>
            {notices.map(n => <Link className="notice-row" key={n.id} to={"/bulletin/" + n.id}>
              <div className="mb-1 font-sans text-xs text-muted">{n.date} · {n.kind === "dispatch" ? t.bulletin.kindDispatch : t.bulletin.kindNotice}</div>
              <span className="float-right text-gold">↗</span>{pick(n,"title",lang)}
            </Link>)}
          </section>
        </div>
        {awards.length > 0 && <section className="mt-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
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
        <section className="mt-20 grid items-start gap-7 lg:grid-cols-[1fr_2fr]">
          <h2>{h.originTitle}</h2>
          <div className="min-w-0">
            <MarkdownBody>{h.origin}</MarkdownBody>
            <p className="font-display mt-6 text-xl italic text-muted">{h.originClosing}</p>
          </div>
        </section>
        <section className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-cream p-7 sm:p-10">
          <div className="max-w-xl">
            <h2>{h.ctaTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted">{h.ctaDesc}</p>
            <a className="home-link mt-3 inline-block" href={"mailto:" + site.email}>{site.email}</a>
          </div>
          <GoldButton to="/apply">{h.ctaButton}</GoldButton>
        </section>
      </div>
    </div>
  );
}
