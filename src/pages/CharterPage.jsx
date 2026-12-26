import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { SectionHeading } from "../components/SectionHeading";
import { MarkdownBody } from "../components/MarkdownBody";
import { useArticle } from "../hooks/useArticle";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { site } from "../data/site";
import { useI18n, localizedPath } from "../i18n";
import { chapterId, articleId } from "../utils/charterAnchors";

function outline(content) {
  const chapters = [];
  for (const line of content.split("\n")) {
    const title = line.match(/^## (.+)/)?.[1];
    const article = line.match(/^\*\*(.+?)\*\*/)?.[1];
    if (title && chapterId(title)) chapters.push({id: chapterId(title), title, articles: []});
    if (article && articleId(article)) chapters.at(-1)?.articles.push({id: articleId(article), title: article});
  }
  return chapters;
}

export function CharterPage() {
  const {lang,t} = useI18n();
  const {hash} = useLocation();
  const [active,setActive] = useState("ch-1");
  const [open,setOpen] = useState(false);
  useDocumentTitle(t.charter.pageTitle);
  const {data,loading,error} = useArticle(localizedPath("content/charter.md",lang));
  const chapters = useMemo(() => outline(data?.content || ""), [data]);
  const current = chapters.find(c => c.id === active) || chapters[0];
  const contents = lang === "zh" ? "章节目录" : "Contents";

  useEffect(() => {
    if (!data) return;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({behavior:"instant"});
    const headings = chapters.map(c => document.getElementById(c.id)).filter(Boolean);
    function track() {
      const atEnd = window.scrollY + window.innerHeight >= document.body.scrollHeight - 5;
      const heading = atEnd ? headings.at(-1) : headings.filter(h => h.getBoundingClientRect().top < 160).at(-1);
      setActive(heading?.id || "ch-1");
    }
    track();
    window.addEventListener("scroll",track,{passive:true});
    return () => window.removeEventListener("scroll",track);
  }, [data,hash,chapters]);

  function jump(item) {
    return <Link key={item.id} to={"/charter#" + item.id} aria-current={active === item.id ? "location" : undefined}
      onClick={() => {
        setOpen(false);
        if (hash === "#" + item.id) document.getElementById(item.id)?.scrollIntoView();
      }}>{item.title}</Link>;
  }
  return <div className="edition">
    <SectionHeading eyebrow="The Charter" title={t.charter.title}
      description={t.charter.desc(lang === "zh" ? site.committee : site.committeeEn)}/>
    <div className="statutes">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="chapters" className="toc-trigger">{contents} {open ? "−" : "+"}</button>
      <nav id="chapters" className={"toc" + (open ? " expanded" : "")} aria-label={contents}>
        <h2 className="folio">{contents}</h2>{chapters.map(jump)}
      </nav>
      <article>
        {loading && <p>{t.common.loading}</p>}
        {error && <p>{t.common.loadFailed} {error}</p>}
        {data && <MarkdownBody charter>{data.content.replace(/^# .+\n/, "")}</MarkdownBody>}
        <p className="paper-note mt-12">{t.charter.footnote}</p>
      </article>
      {current && <aside className="toc current">
        <h2>{current.title}</h2>{current.articles.map(jump)}
      </aside>}
    </div>
  </div>;
}
