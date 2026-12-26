import { LeafArrow } from "./LeafArrow";
import { useState } from "react";
import { useI18n } from "../i18n";
import { site } from "../data/site";
import { Mark } from "./Mark";

const fields = [
  ["name", "申请人称谓", "Applicant", "真名、化名或通用称呼", "A name or pseudonym"],
  ["award", "申请奖项", "Award", "可留空，由委员会归类", "Optional. We can choose one."],
  ["story", "事由", "Grounds", "发生了什么？", "What happened?"],
  ["metric", "可公示的数据", "Figure for publication", "例如次数、时长或年数", "A count, a duration or a number of years"],
  ["publication", "公示方式", "Publication preference"],
  ["notes", "补充说明", "Further remarks", "可留空", "Optional"],
];
const choices = [
  ["请选择", "Select a preference"],
  ["同意实名公示", "Publish my real name"],
  ["仅以化名公示", "Publish under a pseudonym only"],
];

export function Letter() {
  const { lang, t } = useI18n();
  const zh = lang === "zh";
  const [draft, setDraft] = useState({});
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState(false);
  const greeting = zh ? "半面奖评选委员会：" : "Dear Halface Prize Selection Committee,";
  const name = draft.name?.trim() || "____";
  const subject = (zh ? "【半面奖申请】" : "[Halface Prize Application] ") + name;
  const body = [
    greeting,
    zh ? "本人" + name + "，依据《半面奖章程》第四章，申请半面奖。" :
      "I, " + name + ", apply for the Halface Prize under Chapter 4 of the Charter.",
    ...fields.map(([key,cn,en],i) => {
      const value = key === "publication" && draft[key] ? choices[draft[key]][zh ? 0 : 1] : draft[key];
      return (i+1) + ". " + (zh ? cn : en) + "\n" + (value || "____");
    }),
    (zh ? "此致\n" : "Yours,\n") + name + "\n" + new Date().toLocaleDateString(zh ? "zh-CN" : "en-GB"),
  ].join("\n\n");
  const message = (zh ? "主题：" : "Subject: ") + subject + "\n\n" + body;
  const base = "mailto:" + site.email + "?subject=" + encodeURIComponent(subject);
  const mail = base + "&body=" + encodeURIComponent(body.replaceAll("\n","\r\n"));
  const long = mail.length > 1900;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setPreview(true);
      setStatus("error");
    }
  }
  return (
    <section className="letter">
      <div className="pair"><strong>{greeting}</strong><Mark size={48}/></div>
      {fields.map(([key,cn,en,hint,hintEn]) => {
        const props = {
          value: draft[key] || "",
          onChange: e => {
            setDraft({...draft, [key]:e.target.value});
            setStatus("");
          },
          placeholder: zh ? hint : hintEn,
        };
        return <label key={key}>{zh ? cn : en}
          {key === "publication" ? <select {...props}>
            {choices.map(([a,b],i) => <option key={a} value={i || ""}>{zh ? a : b}</option>)}
          </select> : key === "story" || key === "notes" ?
            <textarea {...props} rows={key === "story" ? 4 : 2} /> : <input {...props} />}
        </label>;
      })}
      <div className="letter-notes">
        <strong>{zh ? "写信提示" : "Notes on writing"}</strong>
        <ul>
          <li>{zh ? "不必正式，也不必长——写清楚发生了什么就好。" : "No need to be formal or long — just say what happened."}</li>
          <li>{zh ? "写具体的事，而不是评价；越具体，越容易归类。" : "Describe something concrete rather than pass judgement; the more concrete, the easier it is to file."}</li>
          <li>{zh ? "可以为自己申请，也可代为他人、动物、器物或人工智能申请。" : "Apply for yourself, or on behalf of another person, an animal, an object or an artificial intelligence."}</li>
        </ul>
      </div>
      <div className="letter-sign">
        <p>{zh ? "此致" : "Yours sincerely,"}</p>
        <p className="sign-line">{name === "____" ? (zh ? "申请人" : "Applicant") : name}</p>
        <p>{new Date().toLocaleDateString(zh ? "zh-CN" : "en-GB")}</p>
      </div>
      <details open={preview} onToggle={e => setPreview(e.currentTarget.open)}>
        <summary>{zh ? "预览邮件" : "Preview email"}</summary>
        <pre>{message}</pre>
      </details>
      {long && <p role="status">{zh ? "信件较长，请先复制，再粘贴到邮件正文。" : "For longer letters, copy and paste the text into your email."}</p>}
      <div className="flex flex-wrap gap-3 mt-5">
        <button className="action" onClick={copy}>{zh ? "复制申请" : "Copy letter"}</button>
        <a className="action primary" href={long ? base : mail}>{t.apply.openMail} <LeafArrow /></a>
      </div>
      <p aria-live="polite">{status === "copied" ? t.apply.copied : status === "error" ? t.apply.copyFailed : ""}</p>
    </section>
  );
}
