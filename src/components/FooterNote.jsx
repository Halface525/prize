import { useEffect, useState } from "react";
import { useLeaf } from "../hooks/useLeaf";
import { useI18n } from "../i18n";

const general = [
  ["委员会已读至页末。", "The Committee has read this far."],
  ["本页没有下一页。委员会对此没有异议。", "There is no next page. The Committee has no objection."],
  ["本行不计入任何人的工作量。", "This line counts towards nobody’s workload."],
  ["以下留白，未经评选。", "The blank space below has not been judged."],
  ["本页到此为止。其余部分留给明天。", "This page ends here. The rest can wait until tomorrow."],
  ["本行经反复删改，决定保留。", "After several cuts, this line survived."],
  ["关于散会的提议，全票通过。", "The motion to adjourn carried unanimously."],
  ["委员会曾考虑在此处放一句名言。", "The Committee considered putting a quotation here."],
  ["本页字数不作为评选依据。", "The word count carries no weight in the deliberations."],
  ["读到这里，不另发证书。", "No additional certificate is issued for reading this far."],
  ["委员会对页脚的高度暂无意见。", "The Committee has no comment on the height of the footer."],
  ["本次阅读无须提交心得。", "No reading report is required."],
  ["感谢您拨冗。冗请自行取回。", "Thank you for sparing the time. You may have it back now."],
  ["本行不设考核指标。", "No performance targets have been set for this line."],
  ["句号的位置，委员们倒是一致同意。", "At least the Committee agreed on where to put the full stop."],
  ["本页余下部分已提前下班。", "The rest of this page has gone home early."],
];

const pages = {
  home: [
    ["关于奖金数额，委员会也有同感。", "The Committee shares your feelings about the prize money."],
    ["以上为首页。以下为周末的可能性。", "That was the homepage. What follows might be a weekend."],
  ],
  winners: [
    ["名单按期次排列，人生不必。", "The list is in chronological order. Life needn’t be."],
    ["空缺占了位置，没占奖金。", "A vacancy takes up space, but no prize money."],
  ],
  domains: [
    ["如有遗漏，暂归入世界。", "Anything omitted is provisionally filed under the world."],
    ["先有事情，后有奖名。", "The deed came first. The prize was named later."],
  ],
  committee: [
    ["委员排名不分先后，下班除外。", "Members are unranked, except in the race to leave work."],
    ["关于叶子的颜色，委员会已放弃表决。", "The Committee has declined to vote on the colour of the leaf."],
  ],
  charter: [
    ["章程未规定您必须读到这里。", "The Charter did not require you to read this far."],
    ["本行不属于章程。幸好。", "Fortunately, this line is not part of the Charter."],
  ],
  apply: [
    ["不必把一件小事写大。", "A small thing can stay small on paper."],
    ["申请信的字数与奖金数额无关。", "There is no correlation between word count and prize money."],
  ],
  bulletin: [
    ["本行消息未经本行以外的渠道证实。", "This line has no independent corroboration."],
    ["本报不设每日必读。", "There is no required daily reading here."],
  ],
};

// Count only quick reloads in this tab, once per document even in Strict Mode.
function repeatedReload() {
  try {
    const key = "halface-reload";
    const [last, count] = JSON.parse(sessionStorage.getItem(key) || "[0,0]");
    const now = Date.now();
    const reload = performance.getEntriesByType("navigation")[0]?.type === "reload";
    const next = reload && now - last < 30000 ? count + 1 : 0;
    sessionStorage.setItem(key, JSON.stringify([now, next]));
    return next >= 3;
  } catch {
    return false;
  }
}

const refreshed = repeatedReload();
const initialHash = location.hash;

function chooseNote(path) {
  if (refreshed && location.hash === initialHash)
    return ["委员会的决定不会因刷新而改变。", "Refreshing the page will not sway the Committee."];
  const now = new Date();
  const hour = now.getHours();
  const beijing = new Date(now.getTime() + 8 * 3600000);
  const options = [...(pages[path.split("/")[1] || "home"] || [])];
  if (hour < 5 || hour >= 23)
    options.push(["委员会建议您明天再考虑此事。", "The Committee suggests sleeping on it."]);
  if (now.getDay() === 1 && hour < 12)
    options.push(["委员会理解您此刻的处境。", "The Committee understands your Monday morning predicament."]);
  if (beijing.getUTCDay() === 5 && beijing.getUTCHours() < 15)
    options.push(["委员会正在等一个与本奖无关的市场收盘。", "The Committee awaits the close of an unrelated market."]);
  const pool = options.length && Math.random() < 0.55 ? options : general;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function FooterNote({ path }) {
  const { lang } = useI18n();
  const { changes } = useLeaf();
  const [note] = useState(() => chooseNote(path));
  const [lingered, setLingered] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLingered(true), 180000);
    return () => clearTimeout(timer);
  }, []);
  const line = path === "/committee" && changes >= 5
    ? ["委员会尊重您不断变化的审美。", "The Committee respects your evolving taste."]
    : lingered ? ["委员会注意到了您的耐心。", "The Committee acknowledges your patience."] : note;
  return <p className="mt-6 italic text-white/75">{line[lang === "zh" ? 0 : 1]}</p>;
}
