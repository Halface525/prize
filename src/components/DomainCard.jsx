import { LeafArrow } from "./LeafArrow";
import { plateStyle } from "../data/plates";
import { Link } from "react-router";
import { awardsOfDomain } from "../data/awards";
import { useI18n, pick } from "../i18n";
import { Atlas } from "./Atlas";

export function DomainCard({ domain }) {
  const { lang, t } = useI18n();
  const list = awardsOfDomain(domain.id);
  return (
    <Link to={"/domains/" + domain.id} style={plateStyle(domain)}
      className={"plate" + (domain.special ? " special" : "")}>
      <div className="pair"><span>{domain.indexEn}</span><LeafArrow /></div>
      <Atlas domain={domain} />
      <div className="pair">
        <h2>{pick(domain, "name", lang)}</h2>
        <small>{t.domains.awardCount(list.length)}</small>
      </div>
      <p>{lang === "zh" ? domain.nameEn : domain.name}</p>
      <div className="samples">{list.length
        ? list.slice(0, 2).map(a => pick(a, "name", lang)).join(" · ")
        : pick(domain, "note", lang)}</div>
    </Link>
  );
}
