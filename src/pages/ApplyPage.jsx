import { LeafArrow } from "../components/LeafArrow";
import { Link } from "react-router";
import { SectionHeading } from "../components/SectionHeading";
import { Letter } from "../components/Letter";
import { MarkdownBody } from "../components/MarkdownBody";
import { site } from "../data/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n } from "../i18n";
import { charterLink, charterRefClass } from "../utils/charter";

export function ApplyPage() {
  const { lang, t } = useI18n();
  useDocumentTitle(t.apply.pageTitle);
  return (
    <div className="edition">
      <SectionHeading eyebrow="Correspondence"
        title={lang === "zh" ? "给委员会写一封信。" : "Write to the Committee."}
        description={lang === "zh" ? "如果最近发生了一件值得讲讲的事，我们愿意听。" : "If something worth telling happened lately, we’d love to hear it."}/>
      <div className="correspondence">
        <Letter />
        <div>
          <div className="paper-note">
            <div className="folio">{t.apply.emailLabel}</div>
            <a className="font-display text-2xl font-bold" href={"mailto:" + site.email}>{site.email}</a>
            <p className="mt-4">{t.apply.desc}</p>
            <p className="mt-3">{t.apply.templateNote}</p>
            <details><summary>{t.apply.templateTitle}</summary><pre>{t.emailTemplate}</pre></details>
          </div>
        {/* 须知 */}
        <section className="mt-10">
          <MarkdownBody>{t.apply.notice}</MarkdownBody>
        </section>

        {/* 声明 */}
        <section className="mt-14">
          <div
            className="rounded-2xl border px-6 py-6"
            style={{ borderColor: "var(--line)", background: "var(--cream)" }}
          >
            <h3 className="font-display text-lg font-bold">{t.apply.noDonationTitle}</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--muted)]">
              {t.apply.noDonationBefore}
              <strong className="font-semibold text-[var(--ink)]">{t.apply.noDonationStrong}</strong>
              {t.apply.noDonationAfter}
            </p>
            <Link
              to={charterLink.article(8)}
              className={`${charterRefClass} mt-4 inline-block`}
              style={{ color: "var(--gold)" }}
            >
              {t.charter.refArticle(8)} <LeafArrow>→</LeafArrow>
            </Link>
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
