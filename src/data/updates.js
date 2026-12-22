// 显式写 .js 扩展名：数据层保持「纯 JS、可被 Node 直接 import」。
import { draws } from "./draws.js";
import { bulletins } from "./bulletin.js";

/**
 * 首页「最近动态」。
 *
 * 从开奖记录与公报两个数组按日期合并、倒序取若干条。只读元数据，不拉 markdown。
 * 首页的「最新一期」已经整块展示了最近一期开奖，所以调用方会把那一期排除掉，
 * 免得同一期在首屏出现两次。
 *
 * 每期「评选结束公告」（id 形如 <date>-round-<n>-vacant|award|closed）只是把
 * 该期开奖结果复述一遍，开奖记录本身已经在列。不跳过的话，一期会在动态里出现
 * 两次（「第 8 期 · 元申请奖」+「第 8 期评选结束公告」）。这里按 id 约定识别；
 * 日后新增公报若属于此类，沿用同一命名即可自动归并。
 */
const ROUTINE_BULLETIN = /-round-\d+-(vacant|award|closed)$/;

/**
 * @param {{ excludeDrawId?: string | null, limit?: number }} options
 * @returns {Array<
 *   | { key: string, kind: "draw", date: string, draw: object, to: string }
 *   | { key: string, kind: "notice" | "dispatch", date: string, bulletin: object, to: string }
 * >}
 */
export function recentUpdates({ excludeDrawId = null, limit = 6 } = {}) {
  const items = [];

  for (const d of draws) {
    if (d.id === excludeDrawId) continue;
    items.push({
      key: `draw-${d.id}`,
      kind: "draw",
      date: d.date,
      draw: d,
      to: `/winners/${d.id}`,
    });
  }

  for (const b of bulletins) {
    if (ROUTINE_BULLETIN.test(b.id)) continue;
    items.push({
      key: `bulletin-${b.id}`,
      kind: b.kind,
      date: b.date,
      bulletin: b,
      to: `/bulletin/${b.id}`,
    });
  }

  // 日期倒序；同日的开奖排在公报前（开奖是结果，公报是附注）
  items.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    if (a.kind === "draw" && b.kind !== "draw") return -1;
    if (a.kind !== "draw" && b.kind === "draw") return 1;
    return 0;
  });

  return items.slice(0, limit);
}
