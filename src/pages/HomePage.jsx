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

// Decorative gold-leaf ribbons frame the closing panel without competing with the text.
function ApplicationRibbon() {
  return (
    <svg className="application-ribbon" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="application-gold" x1="0" x2="1" y1="0" y2=".85">
          <stop offset="0" stopColor="#a57b39" />
          <stop offset=".28" stopColor="#e1bf7c" />
          <stop offset=".49" stopColor="#f8e9b9" />
          <stop offset=".78" stopColor="#c69b4e" />
          <stop offset="1" stopColor="#ae8440" />
        </linearGradient>
        <g id="application-ribbon-side">
          <path d="M-40 15 C48 35 65 143 166 164 C246 181 315 145 343 197 C286 173 233 211 157 194 C63 173 41 77-40 73Z" fill="url(#application-gold)" opacity=".83" />
          <path d="M-18 269 C70 256 101 197 198 216 C250 225 275 266 321 263 C270 295 232 254 182 248 C105 238 64 310-18 304Z" fill="url(#application-gold)" opacity=".44" />
          <path d="M-18 39 C62 56 86 161 160 178 C238 194 287 163 331 191 M-8 285 C77 279 115 216 190 232 C249 244 272 278 313 269" fill="none" stroke="#fff5d2" strokeWidth="1.4" strokeOpacity=".8" />
        </g>
      </defs>
      <use href="#application-ribbon-side" />
      <use href="#application-ribbon-side" transform="translate(1200 0) scale(-1 1)" />
    </svg>
  );
}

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
          <section className="account-summary">
            <h2 className="eyebrow">{h.account}</h2>
            <div className="status-value figure">{formatAmount(fund.balance)}</div>
            <p>{lang === "zh" ? fund.source + fund.policy : fund.sourceEn + " " + fund.policyEn}</p>
            <div className="status-foot">
              <span>{t.fund.asOf} <time dateTime={fund.updatedAt}>{fund.updatedAt}</time></span>
              <Link className="home-link" to={charterLink.chapter(2)}>{t.fund.charterRef}</Link>
            </div>
          </section>
          <Countdown className="selection-summary" />
        </div>

        {latest && (
          <section className="round-summary" aria-labelledby="home-round-title">
            <div className="round-frame" aria-hidden="true" />
            <div className="round-content">
              <p className="round-brand">The Halface Prize <span aria-hidden="true">·</span> No. {String(latest.period).padStart(3, "0")}</p>
              <div className="round-mark"><Mark size={38} /></div>
              <h2 id="home-round-title" className="eyebrow">{h.latestTitle} <span aria-hidden="true">·</span> {t.draw.period(latest.period)}</h2>
              <div className="round-result">{latest.winners.length
                ? latest.winners.map(w => pick(w, "award", lang)).join(h.recentAwardSep) : t.draw.vacant}</div>
              <p className="round-description">{latest.winners.length
                ? latest.winners.map(w => pick(w, "name", lang)).join(h.recentAwardSep) : h.vacantResult}</p>
              <div className="round-foot">
                <time dateTime={latest.date}>{formatDate(latest.date, lang)}</time>
                <Link className="round-link" to={"/winners/" + latest.id}>{h.record} <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </section>
        )}

        {awards.length > 0 && (
          <section className="home-awards" aria-labelledby="home-awards-title">
            <div className="news-head">
              <h2 id="home-awards-title">{h.laureates}</h2>
              <Link className="home-link" to="/winners">{h.viewAllDraws}</Link>
            </div>
            <div className="award-grid">
              {awards.map(d => (
                <Link key={d.id} className="award-card" to={"/winners/" + d.id}>
                  <div className="award-card-meta">
                    <span>{t.draw.period(d.period)}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <strong className="award-card-title">{d.winners.map(w => pick(w, "award", lang)).join(h.recentAwardSep)}</strong>
                  <span className="award-card-name">{d.winners.map(w => pick(w, "name", lang)).join(h.recentAwardSep)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="home-notices" aria-labelledby="home-notices-title">
          <div className="news-head">
            <h2 id="home-notices-title">{h.committeeGazette}</h2>
            <Link className="home-link" to="/bulletin">{h.recentViewAll}</Link>
          </div>
          <div className="notice-list">
            {notices.map(n => (
              <Link className="notice-row" key={n.id} to={"/bulletin/" + n.id}>
                <div className="notice-meta">
                  <time dateTime={n.date}>{n.date.replaceAll("-", ".")}</time>
                  <span>{n.kind === "dispatch" ? t.bulletin.kindDispatch : t.bulletin.kindNotice}</span>
                </div>
                <span className="notice-title">{pick(n, "title", lang)}</span>
                <span className="notice-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="origin-copy" aria-labelledby="home-origin-title">
          <div className="origin-inner">
            <p className="eyebrow">{h.originEyebrow}</p>
            <h2 id="home-origin-title">{h.originTitle}</h2>
            <span className="origin-rule" aria-hidden="true" />
            <MarkdownBody className="origin-body">{h.origin}</MarkdownBody>
            <p className="origin-signature" lang="en">{h.originClosing}</p>
          </div>
        </section>

        <section className="home-apply" aria-labelledby="home-apply-title">
          <ApplicationRibbon />
          <div className="application-content">
            <Mark size={44} />
            <h2 id="home-apply-title">{h.ctaTitle}</h2>
            <p>{h.ctaDesc}</p>
            <a className="home-link application-mail" href={"mailto:" + site.email}>{site.email}</a>
            <GoldButton to="/apply">{h.applyButton}</GoldButton>
          </div>
        </section>
      </div>
    </div>
  );
}
