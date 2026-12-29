import { SlidingPill } from "../components/SlidingPill";
import { LeafArrow } from "../components/LeafArrow";
import { useEffect } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { SectionHeading } from "../components/SectionHeading";
import { sortedBulletins, bulletinNumber } from "../data/bulletin";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n, pick } from "../i18n";

function Entry({ item }) {
  const {lang,t} = useI18n();
  return <Link className="gazette-row" to={"/bulletin/" + item.id}>
    <time>{item.date}</time>
    <span>{pick(item,"title",lang)}</span>
    <small>{item.kind === "notice" ? t.bulletin.kindNotice : t.bulletin.kindDispatch} <LeafArrow /></small>
  </Link>;
}

export function BulletinPage() {
  const {lang,t} = useI18n();
  const zh = lang === "zh";
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const kind = params.get("kind");
  const {hash} = useLocation();
  useEffect(() => {
    if (hash === "#issues") document.getElementById("issues")?.scrollIntoView();
  }, [hash,kind]);
  const notices = sortedBulletins("notice");
  const [featured,...past] = sortedBulletins("dispatch");
  const list = sortedBulletins(["notice","dispatch"].includes(kind) ? kind : null);
  useDocumentTitle(t.bulletin.pageTitle);
  return <div className="edition">
    <SectionHeading eyebrow="The Halface Bulletin" title={t.home.gazette}/>
    {featured && <section className="gazette">
      <Link className="cover-story" to={"/bulletin/" + featured.id}>
        <div className="pair"><span>{featured.edition ? pick(featured, "edition", lang) : t.bulletin.kindDispatch + " / " + bulletinNumber(featured)}</span><time>{featured.date}</time></div>
        <img className={featured.film ? "film-cover" : ""} src={import.meta.env.BASE_URL + (featured.cover || "prize-dispatch.jpg")} alt="" />
        <h2>{pick(featured,"title",lang)}</h2>
        {featured.summary && <p>{pick(featured,"summary",lang)}</p>}
        <span className="text-link">{featured.film ? (zh ? "观看影片与阅读献词" : "Watch and read") : (zh ? "阅读全文" : "Read the story")} <LeafArrow /></span>
      </Link>
      <div>
        <h2 className="section-title">{zh ? "最近公告" : "Recent notices"}</h2>
        {notices.slice(0,5).map(item => <Entry key={item.id} item={item}/>)}
        <Link className="text-link" to="/bulletin?kind=notice#issues">{zh ? "查看全部公告" : "All notices"} <LeafArrow>→</LeafArrow></Link>
      </div>
    </section>}
    {past.length > 0 && <section className="mt-14">
      <h2 className="section-title">{zh ? "往期通讯" : "Previous dispatches"}</h2>
      {past.map(item => <Entry key={item.id} item={item}/>)}
    </section>}
    <section id="issues" className="anchor-target mt-16">
      <div className="pair flex-wrap mb-6">
        <h2 className="section-title">{zh ? "公报目录" : "Index"} · {list.length}</h2>
        <SlidingPill>
          {[[null,t.bulletin.filterAll],["notice",t.bulletin.kindNotice],["dispatch",t.bulletin.kindDispatch]].map(([id,label]) =>
            <button key={label} aria-pressed={id === kind} onClick={() => navigate("/bulletin" + (id ? "?kind=" + id : "") + "#issues")}>{label}</button>)}
        </SlidingPill>
      </div>
      {list.map(item => <Entry key={item.id} item={item}/>)}
      {!list.length && <p>{t.bulletin.emptyFiltered}</p>}
    </section>
  </div>;
}
