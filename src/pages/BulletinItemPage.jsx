import { LeafArrow } from "../components/LeafArrow";
import { Link, useParams } from "react-router";
import { MarkdownBody } from "../components/MarkdownBody";
import { EmptyState } from "../components/EmptyState";
import { getBulletin, bulletinNumber, paperURL } from "../data/bulletin";
import { useArticle } from "../hooks/useArticle";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n, pick, localizedPath } from "../i18n";
import { formatDate } from "../utils/time";

const KIND_LABEL_KEY = { notice: "kindNotice", dispatch: "kindDispatch" };

export function BulletinItemPage() {
  const { id } = useParams();
  const { lang, t } = useI18n();

  const item = getBulletin(id);
  const { data, loading, error } = useArticle(item ? localizedPath(item.file, lang) : null);

  useDocumentTitle(item ? pick(item, "title", lang) : t.bulletin.pageTitle);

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
    <div className="edition reader">
      <Link to="/bulletin" className="text-link"><LeafArrow reverse>←</LeafArrow> {t.bulletin.back}</Link>
      <header className={"mt-8 " + (item.kind === "notice" ? "notice-heading" : "story-heading")}>
        <div className="folio">{t.bulletin[KIND_LABEL_KEY[item.kind]]} · {bulletinNumber(item)}</div>
        <h1>{pick(item,"title",lang)}</h1>
        <div className="pair flex-wrap">
          <time>{formatDate(item.date,lang)}</time>
          {item.pdf && <a className="action" href={paperURL(item,lang)} download>{lang === "zh" ? "下载论文" : "Download paper"} PDF <LeafArrow>↓</LeafArrow></a>}
        </div>
      </header>
      <div className="mt-8">
        {loading && <p className="py-12 text-center text-sm text-[var(--muted)]">{t.common.loading}</p>}

        {error && (
          <p className="py-12 text-center text-sm" style={{ color: "var(--gold)" }}>
            {t.common.loadFailed}: {error}
          </p>
        )}

        {data && <MarkdownBody>{data.content}</MarkdownBody>}
      </div>
    </div>
  );
}
