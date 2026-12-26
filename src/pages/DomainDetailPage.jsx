import { LeafArrow } from "../components/LeafArrow";
import { LaureateName } from "../components/LaureateName";
import { plateStyle } from "../data/plates";
import { Atlas } from "../components/Atlas";
import { drawsByDomain } from "../data/draws";
import { Link, useParams } from "react-router";
import { MarkdownBody } from "../components/MarkdownBody";
import { EmptyState } from "../components/EmptyState";
import { domains } from "../data/domains";
import { awardsOfDomain } from "../data/awards";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n, pick } from "../i18n";
import { charterLink } from "../utils/charter";

export function DomainDetailPage() {
  const { id } = useParams();
  const { lang, t } = useI18n();

  const idx = domains.findIndex((d) => d.id === id);
  const domain = idx >= 0 ? domains[idx] : null;

  useDocumentTitle(domain ? pick(domain, "name", lang) : t.domains.pageTitle);

  if (!domain) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-sm text-[var(--muted)]">{t.domains.noAwards}</p>
        <Link
          to="/domains"
          className="font-sans mt-6 inline-block text-[13px] transition-opacity hover:opacity-60"
          style={{ color: "var(--gold)" }}
        >
          <LeafArrow reverse>←</LeafArrow> {t.domains.back}
        </Link>
      </div>
    );
  }

  const awards = awardsOfDomain(domain.id);
  const records = drawsByDomain(id);
  const prev = idx > 0 ? domains[idx - 1] : null;
  const next = idx >= 0 && idx < domains.length - 1 ? domains[idx + 1] : null;

  return (
    <div className="edition">
      <Link
        to="/domains"
        className="font-sans text-[13px] transition-opacity hover:opacity-60"
        style={{ color: "var(--gold)" }}
      >
        <LeafArrow reverse>←</LeafArrow> {t.domains.back}
      </Link>

      <header className={"plate-hero" + (domain.special ? " special" : "")} style={plateStyle(domain)}>
        <div>
          <span>{domain.indexEn} · {lang === "zh" ? domain.nameEn : domain.name}</span>
          <h1>{pick(domain, "name", lang)}</h1>
          <p>{pick(domain, "covers", lang)}</p>
          <p className="mt-5">{pick(domain, "note", lang)}</p>
        </div>
        <Atlas domain={domain} />
      </header>
      <div className="domain-body">
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-xl font-bold">{t.nav.domains}</h2>
            <span className="font-sans text-[12px] text-[var(--muted)]">
              {t.domains.awardCount(awards.length)}
            </span>
          </div>

          {awards.length === 0 ? (
            <EmptyState className="mt-6" text={t.domains.noAwards} />
          ) : (
            <ul className="mt-6 space-y-5">
              {awards.map((a) => (
                <li
                  key={a.id}
                  className="border-t pt-5 first:border-t-0 first:pt-0"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5">
                    <span className="font-display text-[19px] font-semibold">
                      {pick(a, "name", lang)}
                    </span>
                    <span
                      className="font-sans rounded-full px-2 py-0.5 text-[11px] text-[var(--muted)]"
                      style={{ background: "var(--cream)" }}
                    >
                      {pick(a, "subject", lang)}
                    </span>
                    {/* createdIn 省略表示建库时已有，那批不给标记 —— 见 awards.js 顶部说明 */}
                    {a.createdIn > 0 && (
                      <span
                        className="font-sans rounded-full px-2 py-0.5 text-[11px]"
                        style={{ background: "var(--cream)", color: "var(--gold)" }}
                      >
                        {t.domains.createdIn(a.createdIn)}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                    {pick(a, "criterion", lang)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {records.length > 0 && (
          <section className="domain-records">
            <h2 className="section-title">{t.home.laureates}</h2>
            {records.map(d => d.winners.filter(w => w.domainId === id).map((w, i) => (
              <Link key={d.id + "-" + i} to={"/winners/" + d.id}>
                <span>{t.draw.period(d.period)}</span>
                <strong><LaureateName name={pick(w, "name", lang)} /></strong>
                <span>{pick(w, "award", lang)} <LeafArrow /></span>
              </Link>
            )))}
          </section>
        )}
        <section className="domain-footnote">
          <MarkdownBody>{lang === "zh"
            ? "具体奖项**不设限制**，委员会可于任一期开奖时创设新奖项。已创设的奖项列入奖项库，供后续各期沿用，且**一经入库不得撤销**。"
            : "Individual awards are **unrestricted**. The Committee may create one at any drawing. An award once in the library may be reused in later drawings and **may not be withdrawn**."}</MarkdownBody>
          <Link to={charterLink.article(17)} className="text-link">{t.charter.refArticle(17)} <LeafArrow>→</LeafArrow></Link>
        </section>
      </div>
      {/* 前后领域 */}
      {(prev || next) && (
        <nav
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
          style={{ borderColor: "var(--line)" }}
        >
          {prev ? (
            <Link
              to={`/domains/${prev.id}`}
              className="font-sans text-[13px] transition-opacity hover:opacity-60"
              style={{ color: "var(--muted)" }}
            >
              <LeafArrow reverse>←</LeafArrow> {pick(prev, "name", lang)}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/domains/${next.id}`}
              className="font-sans text-[13px] transition-opacity hover:opacity-60"
              style={{ color: "var(--muted)" }}
            >
              {pick(next, "name", lang)} <LeafArrow>→</LeafArrow>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
