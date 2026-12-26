import { LeafArrow } from "../components/LeafArrow";
import { useState } from "react";
import { Link } from "react-router";
import { SectionHeading } from "../components/SectionHeading";
import { DomainCard } from "../components/DomainCard";
import { domains } from "../data/domains";
import { awards } from "../data/awards";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n, pick } from "../i18n";
import { charterLink } from "../utils/charter";

export function DomainsPage() {
  const { lang, t } = useI18n();
  useDocumentTitle(t.domains.pageTitle);

  const [sample, setSample] = useState(null);
  const zh = lang === "zh";

  function surprise() {
    const options = awards.filter(a => a !== sample);
    setSample(options[Math.floor(Math.random() * options.length)]);
  }

  return (
    <div className="edition">
      <SectionHeading eyebrow={"The Halface Atlas · " + t.domains.awardCount(awards.length)}
        title={zh ? "七个领域，以及一个例外。" : "Seven domains and one exception."}
        description={zh ? "任何一件生活里的事，原则上都能归入其中。" : "In principle, there’s a place here for everything you do."}>
        <button type="button" className="action" onClick={surprise}>
          {sample ? (zh ? "再抽一个" : "Draw again") : (zh ? "随便看看" : "Surprise me")} <LeafArrow>↝</LeafArrow>
        </button>
      </SectionHeading>
      {sample && <section key={sample.id} className="surprise pair" aria-live="polite">
        <div><h2>{pick(sample, "name", lang)}</h2><p>{pick(sample, "criterion", lang)}</p></div>
        <Link className="text-link" to={"/domains/" + sample.domain}>{t.domains.viewDomain} <LeafArrow>→</LeafArrow></Link>
      </section>}

      <div className="plates">
        {domains.map((d) => (
          <DomainCard key={d.id} domain={d} />
        ))}
      </div>

      <section className="atlas-notes">
        <div>
          <h2>{zh ? "关于具体奖项" : "On individual awards"}</h2>
          <p>{zh
            ? `奖项库现有 ${awards.length} 项。委员会可在每期评选时创设新奖项。已入库的奖项可以沿用，不能撤销，否则既往的开奖记录就会失去依据。`
            : `There are ${awards.length} awards in the library. The Committee may create new ones at any drawing. Existing awards can be reused and are never withdrawn, so past records keep their meaning.`}</p>
          <Link to={charterLink.article(17)} className="text-link">{t.charter.refArticle(17)} <LeafArrow>→</LeafArrow></Link>
        </div>
        <div>
          <h2>{zh ? "关于归类" : "On classification"}</h2>
          <p>{zh
            ? "申请人无需指定领域，委员会根据事由归类。前七个领域都装不下的事，归入「无用」。它存在的唯一理由，是让前七个领域可以永远不改。"
            : "Tell us what happened. The Committee will choose a domain. Anything outside the first seven goes into The Useless. It exists so the first seven never have to change."}</p>
          <Link to={charterLink.chapter(3)} className="text-link">{zh ? "章程第三章「领域」" : "Chapter 3 · Domains"} <LeafArrow>→</LeafArrow></Link>
        </div>
      </section>
    </div>
  );
}
