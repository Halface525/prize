import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useI18n, pick } from "../i18n";
import { LeafArrow } from "./LeafArrow";

function timestamp(seconds) {
  return [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map(n => String(n).padStart(2, "0")).join(":");
}

export function AddressFilm({ item }) {
  const { lang } = useI18n();
  const zh = lang === "zh";
  const player = useRef(null);
  const { hash, key } = useLocation();
  const [current, setCurrent] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (hash === "#watch") {
      video.scrollIntoView({ block: "center" });
      // Native controls remain available when the browser requires a second tap.
      video.play().catch(() => {});
    } else if (hash === "#text" || hash === "#paper" || hash.startsWith("#sketch-")) {
      video.pause();
    }
  }, [hash, key]);

  function jump(seconds) {
    const video = player.current;
    video.currentTime = seconds;
    video.play().catch(() => video.focus());
    video.scrollIntoView({ block: "center" });
  }

  return (
    <section className="address-film" aria-label={pick(item, "edition", lang)}>
      <video ref={player} id="watch" controls playsInline preload="none"
        aria-label={pick(item, "title", lang)} poster={import.meta.env.BASE_URL + item.cover}
        src={import.meta.env.BASE_URL + item.film} onError={() => setFailed(true)}
        onTimeUpdate={e => setCurrent(item.chapters.findLastIndex(([s]) => s <= e.currentTarget.currentTime))} />
      {failed && <p role="status">{zh ? "视频暂时无法播放，仍可阅读下方全文。" : "The film is unavailable. The full text is below."}</p>}
      <div className="film-info">
        <span>{item.duration} · {zh ? "中文旁白 · 中英字幕" : "Mandarin · Chinese and English subtitles"}</span>
        <Link to="#text" className="text-link">{zh ? "阅读献词" : "Read"} <LeafArrow>↓</LeafArrow></Link>
      </div>
      <details>
        <summary>{zh ? "影片章节与制作信息" : "Chapters and credits"}</summary>
        <div className="chapter-list">
          {item.chapters.map(([s, title, titleEn], i) => (
            <button type="button" key={s} aria-current={i === current ? "true" : undefined}
              onClick={() => jump(s)}>
              <span>{timestamp(s)}</span>{zh ? title : titleEn}
            </button>
          ))}
        </div>
        <div className="border-t border-[var(--line)] py-4 font-sans text-sm leading-relaxed text-[var(--muted)]">
          <p>{zh ? "合成旁白 MiniMax · 配乐与拟音 Sound" : "AI narration by MiniMax · Score and effects by Sound"}</p>
          <p className="my-2">{zh ? "实景片段经剪辑、变速、调色、裁切或与手绘动画合成，未使用原声。" : "Footage was trimmed, retimed, color graded, cropped or combined with pencil animation. No source audio was used."}</p>
          <ul>
            {item.footage.map(([author, title, license]) => (
              <li key={title}>{author} · <a className="text-link" target="_blank" rel="noreferrer"
                href={"https://commons.wikimedia.org/wiki/File:" + title.replaceAll(" ", "_") + ".webm"}>{title}</a>
                {" · "}{license === "CC0"
                  ? <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>
                  : <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>}
              </li>
            ))}
          </ul>
        </div>
      </details>
    </section>
  );
}
