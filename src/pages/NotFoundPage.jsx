import { Link } from "react-router";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n } from "../i18n";
import { Atlas } from "../components/Atlas";
import { getDomain } from "../data/domains";

export function NotFoundPage() {
  const {t, lang} = useI18n();
  useDocumentTitle(t.notFound.code);
  return <div className="edition missing">
    <div className="paper-note text-center">
      <Atlas domain={getDomain("useless")} />
      <div className="folio">404 · {t.notFound.title}</div>
      <h1>{lang === "zh" ? "委员会未能找到此页。经审议，决定空缺。" : "The Committee could not locate this page. It shall remain vacant."}</h1>
      <Link className="action" to="/">{t.notFound.back}</Link>
    </div>
  </div>;
}
