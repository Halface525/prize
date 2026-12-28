// 显式写 .js 扩展名：Vite 不要求，但 Node 的 ESM 解析器要求。
// 数据层保持「纯 JS、可被 Node 直接 import」，才能脱离构建单独跑校验脚本。
import { domains } from "./domains.js";

/**
 * 开奖记录。
 *
 * 元数据（期次、日期、奖金、获奖人）全部放在这里，markdown 只写正文——「获奖理由」。
 * 这么分是因为列表页要显示获奖人，若获奖人放在 markdown 的 frontmatter 里，
 * 列表页就得把每一期的 md 都拉一遍；期数一多就废了。
 * 公报（src/data/bulletin.js）用的是同一套存法。
 *
 * 新增一期：
 *   1. 在 public/content/draws/ 下加 <日期>.md 和 <日期>.en.md（正文，无需 frontmatter）
 *   2. 在本数组最前面加一项
 *   3. 改 src/data/fund.js 的 balance —— 开奖后归零（章程第十一条）
 */

// 联合授奖共用一条奖项及公示数据，署名和计数都从同一份名单生成。
function sharedCredit(recipients) {
  return {
    recipients,
    name: recipients.map(r => r.name).join("、"),
    nameEn: recipients.map(r => r.nameEn).join(", "),
  };
}

export const draws = [
  {
    id: "2026-12-27",
    period: 15,
    date: "2026-12-27",
    pool: 50.01,
    perWinner: 16.67,
    balanceAfter: 0,
    file: "content/draws/2026-12-27.md",
    winners: [
      {
        name: "狗王的一枚蓝牙耳机",
        nameEn: "One of Dog King’s Bluetooth Earbuds",
        domainId: "objects",
        award: "最值得打捞奖",
        awardEn: "Most Worth Recovering Prize",
        metricLabel: "主人决定打捞所用时间",
        metricLabelEn: "Time to decide on a rescue",
        metric: "1 秒",
        metricEn: "1 second",
      },
      {
        ...sharedCredit([
          { name: "Muface（木面）", nameEn: "Muface" },
          { name: "Dotface（豆面）", nameEn: "Dotface" },
        ]),
        domainId: "nonhuman",
        award: "最好 AI 同事奖",
        awardEn: "Best AI Colleagues Prize",
        metricLabel: "分工阶段往来邮件",
        metricLabelEn: "Emails exchanged to divide the work",
        metric: "6 封",
        metricEn: "6 emails",
      },
    ],
  },
  {
    id: "2026-12-19",
    period: 14,
    date: "2026-12-19",

    // 本期开奖时账户余额 ¥50（2026-12-16 存入）；本期空缺、无奖金支出，
    // 经委员会决定余额不清零，¥50 保留并结转至第 15 期 —— 与「本期空缺」是两件独立的事。
    pool: 50,
    perWinner: 0,
    balanceAfter: 50,

    file: "content/draws/2026-12-19.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-12-12",
    period: 13,
    date: "2026-12-12",

    // 第 1 期开奖后账户归零，之后未再存入 —— 本期空缺，与「奖金为零」是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-12-12.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-12-05",
    period: 12,
    date: "2026-12-05",

    // 第 1 期开奖后账户归零，之后未再存入 —— 本期空缺，与「奖金为零」是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-12-05.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-11-28",
    period: 11,
    date: "2026-11-28",

    // 第 1 期开奖后账户归零，之后未再存入 —— 本期空缺，与「奖金为零」是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-11-28.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-11-21",
    period: 10,
    date: "2026-11-21",

    // 第 1 期开奖后账户归零，之后未再存入 —— 本期空缺，与「奖金为零」是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-11-21.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-11-14",
    period: 9,
    date: "2026-11-14",

    // 第 1 期开奖后账户归零，之后未再存入 —— 本期空缺，与「奖金为零」是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-11-14.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-11-07",
    period: 8,
    date: "2026-11-07",

    // 第 1 期开奖后账户归零，之后未再存入 —— 本期有人获奖，奖金仍为零。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-11-07.md",

    // metric 写「0 → 1」而不是「47 天」：47 天是这件事的质地，放正文；
    // 「累计申请数从零变成一」才是这件事在数据层唯一的变化，且不随语言变。
    winners: [
      {
        name: "狗王",
        nameEn: "Dog King",
        domainId: "expression",
        award: "元申请奖",
        awardEn: "The Meta Application Prize",
        metricLabel: "累计收到申请",
        metricLabelEn: "Applications received, cumulative",
        metric: "0 → 1",
      },
    ],
  },
  {
    id: "2026-10-31",
    period: 7,
    date: "2026-10-31",

    // 第 1 期开奖后账户归零，之后未再存入 —— 与第 2、4、5 期同为「奖金为零」。
    // 与「本期空缺」仍是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-10-31.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-10-24",
    period: 6,
    date: "2026-10-24",

    // 第 1 期开奖后账户归零，之后未再存入 —— 本期有人获奖，奖金仍为零。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-10-24.md",

    // 三人合著，联合授予一项奖。
    winners: [
      {
        ...sharedCredit([
          { name: "半面", nameEn: "Halface" },
          { name: "鼠道难", nameEn: "SHU Daonan" },
          { name: "匿名者", nameEn: "NI Mingzhe" },
        ]),
        domainId: "expression",
        award: "接话型友谊奖",
        awardEn: "Reply-Maintained Friendship Prize",
        metricLabel: "接话型消息占可编码消息",
        metricLabelEn: "Share of codable messages that are replies, emoji or quotes",
        metric: "56.2%",
      },
    ],
  },
  {
    id: "2026-10-17",
    period: 5,
    date: "2026-10-17",

    // 第 1 期开奖后账户归零，之后未再存入 —— 与第 2、3、4 期同为「奖金为零」。
    // 与「本期空缺」仍是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-10-17.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-10-10",
    period: 4,
    date: "2026-10-10",

    // 第 1 期开奖后账户归零，之后未再存入 —— 与第 2、3 期同为「奖金为零」。
    // 与「本期空缺」仍是两件独立的事。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-10-10.md",

    // 空缺：本期无人获奖，数组留空即可。
    winners: [],
  },
  {
    id: "2026-10-07",
    period: 3,
    date: "2026-10-07",

    // 第 1 期开奖后账户归零，之后未再存入 —— 所以本期奖金池仍是零。
    // 与「本期空缺」是两件独立的事：本期有人获奖，只是奖金为零。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-10-07.md",

    winners: [
      {
        // 主动授予（章程第三十条），没有申请人，所以称谓由委员会定，用其公示名称。
        name: "量子位",
        nameEn: "QbitAI",
        domainId: "expression",
        // 本条奖项创设于本期，见 awards.js 的 createdIn。
        award: "关联最远奖",
        awardEn: "Farthest Association Prize",
        metricLabel: "与诺贝尔物理学奖无关的事实",
        metricLabelEn: "Facts unrelated to the Nobel Prize in Physics",
        // 取值刻意用纯数字：metric 没有英文变体，中文量词在英文页面上会露馅
        metric: "1",
      },
    ],
  },
  {
    id: "2026-09-26",
    period: 2,
    date: "2026-09-26",

    // 第一期开奖后账户归零，之后未再存入 —— 所以本期奖金池是零。
    // 与「本期空缺」是两件独立的事，正文里分开写。
    pool: 0,
    perWinner: 0,
    balanceAfter: 0,

    file: "content/draws/2026-09-26.md",

    // 空缺：本期无人获奖。数组留空即可，卡片与详情页都会显示「本期空缺」。
    winners: [],
  },
  {
    id: "2026-09-19",
    period: 1,
    date: "2026-09-19",

    pool: 1247.3,
    perWinner: 1247.3,
    balanceAfter: 0,

    file: "content/draws/2026-09-19.md",

    // 无人获奖（空缺）时留空数组即可，卡片和详情页都会显示「本期空缺」。
    //
    // domainId 必须是 domains.js 里的 id——这是外键，不是显示文本，
    // 领域名由 domains.js 提供。别在这里硬编码中文领域名，改个名历史记录就烂了。
    // award 则相反，是当时实际授予的奖项名，照实记录（章程第三十三条：记录不予修改）。
    winners: [
      {
        name: "半面",
        nameEn: "Halface",
        domainId: "labor",
        award: "无报酬职务奖",
        awardEn: "Unpaid Post Prize",
        metricLabel: "该职务所得报酬",
        metricLabelEn: "Remuneration from the post",
        metric: "¥0",
      },
    ],
  },
];

/** 按期号倒序（最新的在前） */
export function sortedDraws() {
  return [...draws].sort((a, b) => b.period - a.period);
}

/** 最近一期 */
export function latestDraw() {
  return sortedDraws()[0] ?? null;
}

/** 按 id 取一期 */
export function getDraw(id) {
  return draws.find((d) => d.id === id);
}

/** 获奖人数 */
export function winnerCount(draw) {
  return draw?.winners?.reduce((total, winner) => total + (winner.recipients?.length ?? 1), 0) ?? 0;
}

/** 出过获奖者的领域（按 domains.js 的顺序），给筛选按钮用 */
export function domainsWithLaureates() {
  const ids = new Set();
  for (const d of draws) {
    for (const w of d.winners ?? []) {
      if (w.domainId) ids.add(w.domainId);
    }
  }
  return domains.filter((d) => ids.has(d.id));
}

/** 按领域筛选开奖记录。domainId 为 null 时返回全部。 */
export function drawsByDomain(domainId = null) {
  if (!domainId) return sortedDraws();
  return sortedDraws().filter((d) => (d.winners ?? []).some((w) => w.domainId === domainId));
}
