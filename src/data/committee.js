/**
 * 评选委员会。
 *
 * 章程第五条**不写委员人数** —— 人数随时会变，章程是耐久文件，写进去就得跟着改。
 * 所以名单以本文件为准，章程只规定「委员会自行决定其委员人数」。
 *
 * 委员增减时：改本文件 → 在公报发一条通知。
 *
 * ⚠️ 这里的 name / nameEn 是**对外公示的称谓**，由委员本人决定。
 * 章程第三十四条对委员同样适用：选择仅以化名公示的，本奖不公开其真实身份。
 * **不要在站点任何地方写入委员的真名**，包括注释、commit message 和公报。
 */

export const committee = [
  {
    id: "halface",
    // 中文一格统一用「半面」，英文一格统一用「Halface」
    name: "半面",
    nameEn: "Halface",
    homepage: "https://halface.org/",
    role: "设立人 · 委员",
    roleEn: "Founder · Member",
    term: "长期",
    termEn: "Indefinite",
    since: "2026 年 9 月 17 日",
    sinceEn: "17 September 2026",
  },
  {
    id: "anonymous",
    name: "匿名者",
    nameEn: "Anonymous",
    homepage: "https://github.com/nimingzhe-ding",
    role: "委员",
    roleEn: "Member",
    term: "长期",
    termEn: "Indefinite",
    since: "2026 年 9 月 19 日",
    sinceEn: "19 September 2026",
  },
  {
    id: "shudaonan",
    avatar: "shudaonan.jpg",
    introduction: {
      title: "鼠道难吟",
      text: `豫野一鼠名道难，偶借太白蜀道篇。
少年辞却中原月，西入锦城千万山。
人言蜀道上青天，鼠行摇尾亦粲然。
案头残卷三更雪，屏上三般趣未阑：
掌中牌涌酒垆烟，块垒乾坤指上安；
更向交界寻赐福，一灯明灭夜漫漫。
钝性无工机巧语，逢花必惜遇人怜。
人呼鼠鼠吾呼诺，寸眸偏照夜微泉。
今来半面无他愿：
不题姓字不题官，只把孤明付寸笺。
半面人间一寸真，秋风长护野庭前。`,
    },
    name: "鼠道难",
    nameEn: "Shu Daonan",
    role: "委员",
    roleEn: "Member",
    term: "长期",
    termEn: "Indefinite",
    since: "2026 年 9 月 19 日",
    sinceEn: "19 September 2026",
  },
];

/**
 * 委员会沿革。只记组成与制度上的变更，不记开奖结果 —— 那是「获奖名单」的事。
 * 新条目加在**末尾**（这里按时间正序，跟公报的倒序相反：读史是顺着读的）。
 */
export const history = [
  {
    date: "2026-09-17",
    zh: "半面奖设立。评选委员会同时设立。",
    en: "The Halface Prize is established, and the Selection Committee with it.",
  },
  {
    date: "2026-09-18",
    zh: "委员会向两名候选人发出聘书。",
    en: "The Committee issues letters of appointment to two candidates.",
  },
  {
    date: "2026-09-19",
    zh: "两名委员就任。委员会由一人增至三人。",
    en: "Both take office. The Committee grows from one member to three.",
  },
];
