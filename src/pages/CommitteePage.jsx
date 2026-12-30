import { LeafArrow } from "../components/LeafArrow";
import { useRef } from "react";
import { Monogram } from "../components/Monogram";
import { SectionHeading } from "../components/SectionHeading";
import { MarkdownBody } from "../components/MarkdownBody";
import { LeafPicker } from "../components/LeafPicker";
import { committee, history } from "../data/committee";
import { site } from "../data/site";
import { formatDate } from "../utils/time";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useI18n, pick } from "../i18n";

/** 区块标题：与 .section-rule 同一套，但右边能挂一个计数 */
function SectionHead({ title, right }) {
  return (
    <div
      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-[0.6rem]"
      style={{ borderColor: "var(--line)" }}
    >
      <h2 className="font-display text-[1.2rem] font-bold">{title}</h2>
      {right && <span className="font-sans text-[13px] text-[var(--muted)]">{right}</span>}
    </div>
  );
}

function Introduction({ member }) {
  const dialog = useRef(null);
  const { lang } = useI18n();
  const { title, text } = member.introduction;
  return (
    <>
      <button type="button" className="text-link" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        {lang === "zh" ? "读《" + title + "》" : "Read the poem (Chinese)"} <LeafArrow />
      </button>
      <dialog ref={dialog} className="poem" lang="zh" aria-labelledby={member.id + "-title"}>
        <form method="dialog">
          <button aria-label={lang === "zh" ? "关闭" : "Close"}>×</button>
        </form>
        <img src={import.meta.env.BASE_URL + member.avatar} alt="" width="62" height="62" />
        <h2 id={member.id + "-title"}>{title}</h2>
        <div>{member.name}</div>
        <p>{text}</p>
      </dialog>
    </>
  );
}

export function CommitteePage() {
  const { lang, t } = useI18n();
  useDocumentTitle(t.committee.pageTitle);

  return (
    <div className="edition committee">
      <SectionHeading
        eyebrow="The Selection Committee"
        title={t.committee.title}
        description={lang === "zh"
          ? `委员会现有 ${committee.length} 位委员，比成立之初增加了 ${(committee.length-1)*100}%。`
          : `The Committee now has ${committee.length} members. That’s a ${(committee.length-1)*100}% increase since its founding.`}
      />

      {/* 现任委员 */}
      <section className="mt-14">
        <SectionHead
          title={t.committee.membersTitle}
          right={t.committee.memberCount(committee.length)}
        />

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {committee.map((m) => (
            <div key={m.id} className="appointment">
              {m.avatar ? <img className="monogram portrait" src={import.meta.env.BASE_URL + m.avatar}
                alt={lang === "zh" ? m.name + "的头像" : m.nameEn + "’s avatar"} width="108" height="108" /> :
                <Monogram id={m.id}/>}
              <div className="border-l-2 pl-4" style={{ borderColor: "var(--goldlight)" }}>
                <div className="font-display text-[25px] font-bold leading-snug">
                  {pick(m, "name", lang)}
                </div>
                <div className="font-sans mt-1 text-[13px] text-[var(--muted)]">
                  {pick(m, "role", lang)}
                </div>

                <dl className="font-sans mt-4 space-y-1.5 text-[13px]">
                  <div className="flex gap-2">
                    <dt className="text-[var(--muted)]">{t.committee.termLabel}</dt>
                    <dd className="text-[var(--ink)]">{pick(m, "term", lang)}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[var(--muted)]">{t.committee.sinceLabel}</dt>
                    <dd className="text-[var(--ink)]">{pick(m, "since", lang)}</dd>
                  </div>
                </dl>
                {m.homepage && (
                  <a className="text-link inline-flex min-h-11 items-center gap-1" href={m.homepage} target="_blank" rel="noopener noreferrer">
                    {lang === "zh" ? "个人主页" : "Personal website"} <LeafArrow />
                  </a>
                )}
                {m.introduction && <Introduction member={m} />}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="committee-columns">
      {/* 委员会如何工作 */}
      <section className="mt-14">
        <SectionHead title={t.committee.workTitle} />
        <div className="mt-5">
          <p className="mb-4">{t.committee.desc}</p>
          <MarkdownBody>{t.committee.workBody}</MarkdownBody>
        </div>
      </section>

      {/* 沿革 */}
      <section className="mt-12">
        <SectionHead title={t.committee.historyTitle} />

        <ol className="relative mt-6 border-l pl-6" style={{ borderColor: "var(--line)" }}>
          {history.map((h, i) => (
            <li key={h.date} className={`relative ${i === history.length - 1 ? "" : "pb-6"}`}>
              {/* 圆点压在竖线上：li 左边距 24px，圆点宽 8px，所以左移 28px 让圆心落在线上 */}
              <span
                className="absolute -left-[28px] top-[6px] h-2 w-2 rounded-full"
                style={{ background: "var(--goldlight)" }}
              />
              <div className="font-sans text-[13px] text-[var(--muted)]">
                {formatDate(h.date, lang)}
              </div>
              <div className="mt-1 text-[15px] leading-relaxed">{lang === "zh" ? h.zh : h.en}</div>
            </li>
          ))}
        </ol>
      </section>

      </div>
      {/* 标识 */}
      <section className="mt-14">
        <SectionHead title={t.committee.markTitle} />

        <LeafPicker />
      </section>

      {/* 联系 */}
      <section className="mt-14">
        <SectionHead title={t.committee.contactTitle} />
        <div
          className="mt-5 rounded-2xl border px-6 py-6"
          style={{ borderColor: "var(--line)", background: "var(--cream)" }}
        >
          <a
            href={`mailto:${site.email}`}
            className="font-sans text-[16px] transition-opacity hover:opacity-70"
            style={{ color: "var(--gold)" }}
          >
            {site.email}
          </a>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--muted)]">
            {t.committee.contactNote}
          </p>
        </div>
      </section>
    </div>
  );
}
