import { LeafArrow } from "./LeafArrow";
import { Link } from "react-router";
import { recentUpdates } from "../data/updates";
import { formatDate } from "../utils/time";
import { useI18n, pick } from "../i18n";

/**
 * 首页「最近动态」：静态的台账式摘要列表，不做轮播、不动效。
 *
 * 数据来自 updates.js（开奖记录 + 公报按日期合并），只显示元数据，不拉正文。
 * 每行：日期 · 类别 · 标题，整行是链接。窄屏折成两行，日期与类别并排。
 *
 * 不自动轮播是刻意的：本站是归档，条目应当同时可见、可扫读，而不是被切成一屏一条。
 */
export function RecentUpdates({ excludeDrawId = null, limit = 6 }) {
  const { lang, t } = useI18n();
  const items = recentUpdates({ excludeDrawId, limit });
  if (items.length === 0) return null;

  const kindLabel = (kind) =>
    kind === "draw"
      ? t.home.recentKindDraw
      : kind === "dispatch"
        ? t.bulletin.kindDispatch
        : t.bulletin.kindNotice;

  /** 获奖开奖的奖项名（多个奖项用顿号/逗号连接）；空缺返回 null */
  const awardOf = (draw) => {
    const awards = (draw.winners ?? [])
      .map((w) => pick(w, "award", lang))
      .filter(Boolean);
    return awards.length ? awards.join(t.home.recentAwardSep) : null;
  };

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ borderColor: "var(--line)" }}
    >
      <ul>
        {items.map((item, i) => {
          const isDraw = item.kind === "draw";
          const award = isDraw ? awardOf(item.draw) : null;
          return (
            <li
              key={item.key}
              style={i > 0 ? { borderTop: "1px solid var(--line)" } : undefined}
            >
              <Link
                to={item.to}
                className="group flex flex-wrap items-center gap-x-4 gap-y-1.5 bg-paper px-5 py-4 transition-colors hover:bg-[#faf8f4] sm:flex-nowrap sm:gap-x-5 sm:px-6"
              >
                {/* 窄屏：日期、类别、箭头一行，标题另起一行占满。
                    宽屏：四列一行，日期定宽，各行日期与类别纵向对齐。 */}
                <span className="font-sans order-1 shrink-0 text-[13px] tabular-nums text-[var(--muted)] sm:w-40">
                  {formatDate(item.date, lang)}
                </span>

                <span
                  className="font-sans order-2 shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-medium tracking-wider"
                  style={
                    isDraw
                      ? { background: "var(--cream)", color: "var(--navy)" }
                      : item.kind === "dispatch"
                        ? { background: "var(--cream)", color: "var(--gold)" }
                        : { color: "var(--muted)", boxShadow: "inset 0 0 0 1px var(--line)" }
                  }
                >
                  {kindLabel(item.kind)}
                </span>

                <span
                  className={`order-4 min-w-0 basis-full text-[15px] leading-snug sm:order-3 sm:flex-1 sm:basis-auto ${
                    isDraw && !award ? "text-[var(--muted)]" : "text-[var(--ink)]"
                  }`}
                >
                  {/* 获奖的开奖行，奖项名是这一行里最该被看见的东西 */}
                  {isDraw ? (
                    award ? (
                      <>
                        <span className="font-sans text-[13px] text-[var(--muted)]">
                          {t.draw.period(item.draw.period)}
                          {" · "}
                        </span>
                        <span className="font-display font-bold" style={{ color: "var(--navy)" }}>
                          {award}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-sans text-[13px]">{t.draw.period(item.draw.period)}</span>
                        {" · "}
                        {t.draw.vacant}
                      </>
                    )
                  ) : (
                    pick(item.bulletin, "title", lang)
                  )}
                </span>

                <span
                  className="font-sans order-3 ml-auto shrink-0 text-[13px] transition-opacity group-hover:opacity-60 sm:order-4 sm:ml-0"
                  style={{ color: "var(--gold)" }}
                  aria-hidden="true"
                >
                  <LeafArrow>→</LeafArrow>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
