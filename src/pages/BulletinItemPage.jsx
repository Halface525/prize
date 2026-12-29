import { useEffect } from "react";
import { LeafArrow } from "../components/LeafArrow";
import { AddressFilm } from "../components/AddressFilm";
import { IllustratedParagraph } from "../components/NewYearSketches";
import { PencilPaper } from "../components/PencilPaper";
import "./new-year.css";
import { Link, useLocation, useParams } from "react-router";
import { MarkdownBody } from "../components/MarkdownBody";
import { EmptyState } from "../components/EmptyState";
import { getBulletin, bulletinNumber, paperURL } from "../data/bulletin";
import { useArticle } from "../hooks/useArticle";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n, pick, localizedPath } from "../i18n";
import { formatDate } from "../utils/time";

const KIND_LABEL_KEY = { notice: "kindNotice", dispatch: "kindDispatch" };
const ADDRESS_COMPONENTS = { p: IllustratedParagraph };

export function BulletinItemPage() {
  const { id } = useParams();
  const { hash, key } = useLocation();
  const { lang, t } = useI18n();

  const item = getBulletin(id);
  const newYear = id === "2027-01-01-new-year";
  const { data, loading, error } = useArticle(item ? localizedPath(item.file, lang) : null);

  useDocumentTitle(item ? pick(item, "title", lang) : t.bulletin.pageTitle);

  useEffect(() => {
    if (!item?.film || !data) return;
    if (hash === "#text") document.getElementById("text")?.scrollIntoView();
    if (newYear && (hash === "#paper" || hash.startsWith("#sketch-"))) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [item, hash, key, data, newYear]);

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <EmptyState text={t.bulletin.empty}>
          <Link
            to="/bulletin"
            className="font-sans text-[13px] transition-opacity hover:opacity-60"
            style={{ color: "var(--gold)" }}
          >
            <LeafArrow reverse>←</LeafArrow> {t.bulletin.back}
          </Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className={"edition reader" + (item.film ? " address-reader" : "")}>
      <Link to="/bulletin" className="text-link"><LeafArrow reverse>←</LeafArrow> {t.bulletin.back}</Link>
      <header className={"mt-8 " + (item.kind === "notice" ? "notice-heading" : "story-heading")}>
        <div className="folio">{item.edition ? pick(item, "edition", lang) : t.bulletin[KIND_LABEL_KEY[item.kind]] + " · " + bulletinNumber(item)}</div>
        {!item.film && <h1>{pick(item,"title",lang)}</h1>}
        <div className="pair flex-wrap">
          <time>{formatDate(item.date,lang)}</time>
          {item.pdf && <a className="action" href={paperURL(item,lang)} download>{lang === "zh" ? "下载论文" : "Download paper"} PDF <LeafArrow>↓</LeafArrow></a>}
        </div>
      </header>
      {item.film && <AddressFilm key={id} item={item} />}
      <div className="mt-8 anchor-target" id="text">
        {item.film && <div className="address-intro">
          <h1>{pick(item, "title", lang)}</h1>
          <Link className="text-link" to="#watch">{lang === "zh" ? "观看影片" : "Watch"} <LeafArrow>↑</LeafArrow></Link>
        </div>}
        {loading && <p className="py-12 text-center text-sm text-[var(--muted)]">{t.common.loading}</p>}

        {error && (
          <p className="py-12 text-center text-sm" style={{ color: "var(--gold)" }}>
            {t.common.loadFailed}: {error}
          </p>
        )}

        {data && <MarkdownBody components={newYear ? ADDRESS_COMPONENTS : undefined}>{data.content}</MarkdownBody>}
        {newYear && data && <PencilPaper />}
        {item.credits && <footer className="film-info">
          <span>{lang === "zh" ? "合成旁白 MiniMax · 配乐与拟音 Sound" : "AI narration by MiniMax · Score and effects by Sound"}</span>
          <a className="text-link" href={import.meta.env.BASE_URL + item.credits} target="_blank" rel="noreferrer">
            {lang === "zh" ? "实景素材署名" : "Footage credits"} <LeafArrow>↗</LeafArrow>
          </a>
        </footer>}
      </div>
    </div>
  );
}
