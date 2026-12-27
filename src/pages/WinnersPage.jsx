import { SlidingPill } from "../components/SlidingPill";
import { LeafArrow } from "../components/LeafArrow";
import { Link, useSearchParams } from "react-router";
import { SectionHeading } from "../components/SectionHeading";
import { DrawCard } from "../components/DrawCard";
import { Keepsake } from "../components/Keepsake";
import { drawsByDomain, domainsWithLaureates } from "../data/draws";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n, pick } from "../i18n";
import { charterLink } from "../utils/charter";

export function WinnersPage() {
  const { lang, t } = useI18n();
  useDocumentTitle(t.winners.pageTitle);
  const [params, setParams] = useSearchParams();
  const all = params.get("view") === "all";
  const domains = domainsWithLaureates();
  const domain = !all && domains.find(d => d.id === params.get("domain"));
  const rounds = drawsByDomain(domain?.id).filter(d => all || d.winners.length);
  const zh = lang === "zh";

  return (
    <div className="edition">
      <SectionHeading eyebrow="The Halface Archive" title={all ? (zh ? "历期开奖" : "All rounds") : t.home.laureates}>
        <SlidingPill>
          <button aria-pressed={!all} onClick={() => setParams({})}>{t.draw.laureates}</button>
          <button aria-pressed={all} onClick={() => setParams({ view: "all" })}>{zh ? "全部期次" : "All rounds"}</button>
        </SlidingPill>
      </SectionHeading>
      <div className="archive-bar pair">
        {!all && <select aria-label={t.home.domainsEyebrow} value={domain?.id || ""}
          onChange={e => setParams(e.target.value ? {domain:e.target.value} : {})}>
          <option value="">{zh ? "全部领域" : "All domains"}</option>
          {domains.map(d => <option value={d.id} key={d.id}>{pick(d,"name",lang)}</option>)}
        </select>}
        <span>{t.winners.count(rounds.length)}</span>
      </div>
      {!rounds.length && <p className="py-10">{t.winners.empty}</p>}
      {rounds.map(d => <DrawCard key={d.id} draw={d} compact={all} domain={domain?.id}/>)}
      <section className="pair mt-10 flex-wrap gap-4 border-y border-line py-6">
        <div>
          <h2 className="section-title">{zh ? "名单上没有你？" : "Didn’t see your name?"}</h2>
          <p className="mt-2 text-sm">{zh ? "这件事也值得留个纪念。" : "That, too, is worth commemorating."}</p>
        </div>
        <Keepsake />
      </section>
      <section className="paper-note mt-12">
        <h2 className="section-title">{t.winners.vacancyTitle}</h2>
        <p className="my-3">{t.winners.vacancyDesc}</p>
        <p>{t.winners.desc}</p>
        <Link className="text-link" to={charterLink.article(29)}>{t.charter.refArticle(29)} <LeafArrow>→</LeafArrow></Link>
      </section>
    </div>
  );
}
