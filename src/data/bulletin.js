/**
 * 公报。
 *
 * 这里放「关于这个奖本身」的一切正式文本，与「获奖名单」分工明确：
 *   获奖名单 = 结果（谁赢了、赢了什么、获奖理由）
 *   公报     = 关于奖的事（开奖预告、空缺说明、勘误、章程修订、委员会声明、谈话记录）
 *
 * 开奖内容只在获奖名单出现，公报不重复。两个栏目一旦互相重复，就都会变得可有可无。
 *
 * 与 draws.js 的差别：开奖记录的获奖人数据只有详情页用得上，所以放 markdown 的
 * frontmatter；公报的元数据全部是列表页就要用的，所以全放这里，markdown 只写正文。
 *
 * 新增一条：
 *   1. 在 public/content/bulletin/ 下加 <id>.md 和 <id>.en.md（正文，无需 frontmatter）
 *   2. 在本数组最前面加一项
 */

/** kind: "notice"（公告） | "dispatch"（通讯，含谈话记录与介绍） */
export const bulletins = [
  {
    id: "2027-01-01-new-year",
    kind: "dispatch",
    number: "2027",
    date: "2027-01-01",
    title: "愿你仍有无用的时间",
    titleEn: "May You Still Have Time to Waste",
    edition: "半面奖二〇二七年新年献词",
    editionEn: "The Halface Prize · New Year’s Address 2027",
    summary: "愿你珍惜时间，也拥有浪费时间的自由。",
    summaryEn: "May you treasure time and have the freedom to waste it.",
    file: "content/bulletin/2027-01-01-new-year.md",
    cover: "media/new-year-2027/cover.webp",
    landscape: "media/new-year-2027/landscape.webp",
    film: "media/new-year-2027/film-720p.mp4",
    footage: [
      ["Amit Haware", "The Himalayan - Mt.Everest Base Camp trek HD Time Lapse"],
      ["jendall", "Timelapse of Swiss mountains"],
      ["Ajith Samuel", "Time-lapse of a flower blooming"],
      ["MGA Photography (Mike Abbott)", "Overhead view of waves on the shore"],
      ["Asanagi", "Shibuya crossing time-lapse 2019-01-05", "CC0"],
    ],
    duration: "27:12",
    chapters: [
      [0, "序言", "Prologue"],
      [185.417, "一枚耳机", "An earbud"],
      [415.167, "有用的理由", "Practical reasons"],
      [622.083, "当机器越来越擅长工作", "When machines get better at work"],
      [879.5, "那些没有被写进时代叙事的人", "Those left out of the story"],
      [1064.667, "关于等待", "On waiting"],
      [1270.333, "愿你仍有无用的时间", "May you still have time to waste"],
      [1598.583, "新年快乐", "Happy New Year"],
    ],
  },
  {
    id: "2026-12-28-mark",
    kind: "notice",
    date: "2026-12-28",
    title: "关于半面奖启用新徽记的公告",
    titleEn: "Notice of a new mark for the Halface Prize",
    file: "content/bulletin/2026-12-28-mark.md",
  },
  {
    id: "2026-12-28-domain",
    kind: "notice",
    date: "2026-12-28",
    title: "关于半面奖网站启用新域名的公告",
    titleEn: "Notice of a new web address for the Halface Prize",
    file: "content/bulletin/2026-12-28-domain.md",
  },
  {
    id: "2026-12-27-round-15-award",
    kind: "notice",
    date: "2026-12-27",
    title: "第 15 期评选结束公告",
    titleEn: "Notice: round 15 closed",
    file: "content/bulletin/2026-12-27-round-15-award.md",
  },
  {
    id: "2026-12-22-wp-interest-is-all-you-need",
    kind: "dispatch",
    number: "WP-HF-2026-01",
    pdf: true,
    summary: "当执行变得便宜，做什么、问什么、为何而做，成了更稀缺的能力。",
    summaryEn: "When execution gets cheaper, choosing what to do, what to ask and why becomes the scarce skill.",
    date: "2026-12-22",
    // 通讯标题只显示论文主标题：不带编号前缀，也不带副标题
    title: "有趣是你所需要的一切",
    titleEn: "Interest Is All You Need",
    file: "content/bulletin/2026-12-22-wp-interest-is-all-you-need.md",
  },
  {
    // 第 14 期空缺，2026-12-21 补记（应公示 12-19，迟延二日，见开奖记录备注）。
    // date 仍取应公示日，与第 7–13 期同一存法：期次按应公示日归档，迟延在正文里写明。
    id: "2026-12-19-round-14-vacant",
    kind: "notice",
    date: "2026-12-19",
    title: "第 14 期评选结束公告",
    titleEn: "Notice: round 14 closed",
    file: "content/bulletin/2026-12-19-round-14-vacant.md",
  },
  {
    // 第 9–13 期一并补记（迟延，见各期开奖记录备注）。date 仍取各自应公示日，
    // 与第 7、8 期同一存法：期次按应公示日归档，迟延在正文里写明。
    id: "2026-12-12-round-13-vacant",
    kind: "notice",
    date: "2026-12-12",
    title: "第 13 期评选结束公告",
    titleEn: "Notice: round 13 closed",
    file: "content/bulletin/2026-12-12-round-13-vacant.md",
  },
  {
    id: "2026-12-05-round-12-vacant",
    kind: "notice",
    date: "2026-12-05",
    title: "第 12 期评选结束公告",
    titleEn: "Notice: round 12 closed",
    file: "content/bulletin/2026-12-05-round-12-vacant.md",
  },
  {
    id: "2026-11-28-round-11-vacant",
    kind: "notice",
    date: "2026-11-28",
    title: "第 11 期评选结束公告",
    titleEn: "Notice: round 11 closed",
    file: "content/bulletin/2026-11-28-round-11-vacant.md",
  },
  {
    id: "2026-11-21-round-10-vacant",
    kind: "notice",
    date: "2026-11-21",
    title: "第 10 期评选结束公告",
    titleEn: "Notice: round 10 closed",
    file: "content/bulletin/2026-11-21-round-10-vacant.md",
  },
  {
    id: "2026-11-14-round-9-vacant",
    kind: "notice",
    date: "2026-11-14",
    title: "第 9 期评选结束公告",
    titleEn: "Notice: round 9 closed",
    file: "content/bulletin/2026-11-14-round-9-vacant.md",
  },
  {
    // 第 8 期。正文落款是实际发出的 11-13，而 date 记该期公示日 11-07 ——
    // 与第 7 期同一存法：期次按应公示日归档，迟延在正文里写明。
    id: "2026-11-07-round-8-award",
    kind: "notice",
    date: "2026-11-07",
    title: "第 8 期评选结束公告",
    titleEn: "Notice: round 8 closed",
    file: "content/bulletin/2026-11-07-round-8-award.md",
  },
  {
    // 联系方式变更。这条不改历史公报——第三十三条，公示过的文本不动。
    id: "2026-11-04-contact-change",
    kind: "notice",
    date: "2026-11-04",
    title: "联系方式变更公告",
    titleEn: "Notice: change of contact address",
    file: "content/bulletin/2026-11-04-contact-change.md",
  },
  {
    id: "2026-10-31-round-7-vacant",
    kind: "notice",
    date: "2026-10-31",
    title: "第 7 期评选结束公告",
    titleEn: "Notice: round 7 closed",
    file: "content/bulletin/2026-10-31-round-7-vacant.md",
  },
  {
    id: "2026-10-24-round-6-award",
    kind: "notice",
    date: "2026-10-24",
    title: "第 6 期评选结束公告",
    titleEn: "Notice: round 6 closed",
    file: "content/bulletin/2026-10-24-round-6-award.md",
  },
  {
    id: "2026-10-17-round-5-vacant",
    kind: "notice",
    date: "2026-10-17",
    title: "第 5 期评选结束公告",
    titleEn: "Notice: round 5 closed",
    file: "content/bulletin/2026-10-17-round-5-vacant.md",
  },
  {
    id: "2026-10-10-round-4-vacant",
    kind: "notice",
    date: "2026-10-10",
    title: "第 4 期评选结束公告",
    titleEn: "Notice: round 4 closed",
    file: "content/bulletin/2026-10-10-round-4-vacant.md",
  },
  {
    id: "2026-10-02-round-3-preview",
    kind: "notice",
    date: "2026-10-02",
    title: "第 3 期开奖预告",
    titleEn: "Notice: the third drawing",
    file: "content/bulletin/2026-10-02-round-3-preview.md",
  },
  {
    id: "2026-09-26-round-2-vacant",
    kind: "notice",
    date: "2026-09-26",
    title: "第 2 期评选结束公告",
    titleEn: "Notice: round 2 closed",
    file: "content/bulletin/2026-09-26-round-2-vacant.md",
  },
  {
    id: "2026-09-19-committee-composition",
    kind: "notice",
    date: "2026-09-19",
    title: "委员会组成变更公告",
    titleEn: "Notice: change in the composition of the Committee",
    file: "content/bulletin/2026-09-19-committee-composition.md",
  },
  {
    id: "2026-09-19-charter-amendment",
    kind: "notice",
    date: "2026-09-19",
    title: "章程修订通知",
    titleEn: "Notice of amendment to the Charter",
    file: "content/bulletin/2026-09-19-charter-amendment.md",
  },
  {
    id: "2026-09-19-round-1-closed",
    kind: "notice",
    date: "2026-09-19",
    title: "第 1 期评选结束公告",
    titleEn: "Notice: round 1 closed",
    file: "content/bulletin/2026-09-19-round-1-closed.md",
  },
  {
    id: "2026-09-18-first-drawing",
    kind: "notice",
    date: "2026-09-18",
    title: "第 1 期开奖预告",
    titleEn: "Notice: the first drawing",
    file: "content/bulletin/2026-09-18-first-drawing.md",
  },
  {
    id: "2026-09-17-established",
    kind: "notice",
    date: "2026-09-17",
    title: "本奖设立公告",
    titleEn: "Notice of establishment",
    file: "content/bulletin/2026-09-17-established.md",
  },
];

export const BULLETIN_KINDS = ["notice", "dispatch"];

/** 按日期倒序，最新的在前 */
export function sortedBulletins(kind = null) {
  const list = kind ? bulletins.filter((b) => b.kind === kind) : bulletins;
  return [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** 按 id 取一条 */
export function getBulletin(id) {
  return bulletins.find((b) => b.id === id);
}

export function bulletinNumber(item) {
  return item.number || item.id;
}

export function paperURL(item, lang) {
  return import.meta.env.BASE_URL + "content/bulletin/" + item.id + "/" + item.id + "-" + lang + ".pdf";
}
