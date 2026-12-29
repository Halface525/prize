import { useState, Children } from "react";
import { useI18n } from "../i18n";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { chapterId, articleId } from "../utils/charterAnchors";

/**
 * Markdown 渲染容器，排版交给 .charter-body（公文腔）。
 *
 * 附带一件事：给章程的章、条生成锚点 id，好让全站「依据章程第X条」
 * 这类说法能精确跳转，而不是只链到章程顶部。id 的推导规则见
 * utils/charterAnchors.js。落到页面上的用法见 utils/charter.js。
 */

/** 取 hast 节点的纯文本 */
function textOf(node) {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

/** 章号来自标题本身：「## 第二章 奖金」 */
function headingAnchor(node) {
  return chapterId(textOf(node));
}

/**
 * 条号来自段落开头的加粗部分——章程的写法是
 * `**第十一条（归零原则）** 本奖不设基金积累……`，
 * 条号不是标题，所以得从段落里抠。
 */
function paragraphAnchor(node) {
  const first = node?.children?.[0];
  if (!first || first.type !== "element" || first.tagName !== "strong") return null;
  return articleId(textOf(first));
}

/** 生成带锚点的自定义渲染器。node 必须解构掉，不能透传到 DOM。 */
function anchored(Tag, resolve) {
  return function Anchored({ node, children, ...rest }) {
    const id = resolve(node);
    return (
      <Tag id={id ?? undefined} className={id ? "anchor-target" : undefined} {...rest}>
        {children}
      </Tag>
    );
  };
}

const COMPONENTS = {
  h2: anchored("h2", headingAnchor),
  p: anchored("p", paragraphAnchor),
};

function Clause({ node, children }) {
  const {lang} = useI18n();
  const [status, setStatus] = useState("");
  const id = paragraphAnchor(node);
  if (!id) return <p>{children}</p>;
  const [title, ...body] = Children.toArray(children);
  const url = window.location.href.split("#")[0] + "#/charter#" + id;
  const hint = lang === "zh" ? "复制本条链接" : "Copy article link";
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("done");
      setTimeout(() => setStatus(""), 2200);
    } catch {
      setStatus("manual");
    }
  }
  return <p id={id} className="anchor-target clause">
    <button title={hint} onClick={copy}>{title} <span aria-live="polite">{status === "done" ?
      (lang === "zh" ? "已复制" : "Copied") : "§"}</span></button>
    {status === "manual" && <input aria-label={hint} value={url} readOnly onFocus={e => e.target.select()}/>}
    {body}
  </p>;
}

const CHARTER = { ...COMPONENTS, p: Clause };

/**
 * remark-math 把独占一行的 `$$...$$`（单行写法）当成行内公式解析，KaTeX 在行内模式下
 * 不认 `\tag`。这里把单行的 `$$...$$` 拆成三行块级写法，让它走 displayMode。
 */
function normalizeDisplayMath(src) {
  if (typeof src !== "string") return src;
  return src.replace(/^\$\$(.+?)\$\$[ \t]*$/gm, (_, body) => `$$\n${body.trim()}\n$$`);
}

export function MarkdownBody({ children, charter = false, className = "", components }) {
  return (
    <div className={`charter-body ${className}`}>
      {/* remark-math + rehype-katex：工作论文（公报·通讯）正文含 $...$ / $$...$$ 公式，
          KaTeX 的样式与字体随 npm 包本地打包，不依赖外部 CDN */}
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={charter ? CHARTER : { ...COMPONENTS, ...components }}
      >
        {normalizeDisplayMath(children)}
      </ReactMarkdown>
    </div>
  );
}
