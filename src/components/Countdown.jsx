import { useEffect, useState } from "react";
import { latestDraw } from "../data/draws";
import { nextDrawTime, splitDuration, formatDrawTime, drawPhase } from "../utils/time";
import { useI18n } from "../i18n";

const UNIT_KEYS = ["days", "hours", "minutes", "seconds"];
const latest = latestDraw();

/**
 * 距下期评选开始的倒计时。始终按北京时间（UTC+8）计算。
 *
 * 周五 15:00 到周日 24:00 之间不显示倒计时 —— 那段时间是评审期
 * （章程第二十六条：评选于每周五 A 股收市后开始），倒计的是什么？
 * 显示「本期评审中」，并把下期的开评时间列出来。
 */
export function Countdown({ className = "" }) {
  const [now, setNow] = useState(() => Date.now());
  const { lang, t } = useI18n();

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const target = nextDrawTime(now);

  const judging = drawPhase(now) === "judging";
  const published = judging && latest && !latest.placeholder &&
    latest.date >= new Date(target - 7 * 86400000).toISOString().slice(0, 10) &&
    latest.date <= new Date(now + 8 * 3600000).toISOString().slice(0, 10);
  const parts = splitDuration(target - now);

  return (
    <section className={className}>
      <svg className="week-art" viewBox="0 0 260 150" aria-hidden="true" fill="none">
        <circle cx="167" cy="64" r="36" fill="#bc934c" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M0 ${146+i*4} Q68 ${140-i*4} 135 ${85+i*4} T280 ${59+i*7}`} stroke="#6a877e" strokeWidth=".9" />
        ))}
        <path d="M64 42q7 -3 13 3q2 -7 10 -9M91 25q5 -2 9 2q2 -5 7 -6" stroke="#386657" strokeWidth="1.6" />
      </svg>
      <h2 className="eyebrow">{judging ? t.home.selection : t.countdown.toNext}</h2>
      {judging ? (
        <div className="status-value">{published ? t.countdown.stages[2] : t.countdown.judging}</div>
      ) : (
        <div className="clock-parts">
          {UNIT_KEYS.map(key => (
            <div key={key}>
              <span className="figure">{String(parts[key]).padStart(2, "0")}</span>
              <span>{t.countdown[key]}</span>
            </div>
          ))}
        </div>
      )}
      <p>{judging ? t.home.schedule : t.countdown.nextAt + ": " + formatDrawTime(target, lang) + t.countdown.beijingTime}</p>
      <ol className="week-track">
        {t.countdown.stages.map((stage, i) => (
          <li key={stage} aria-current={i === (published ? 2 : Number(judging)) ? "step" : undefined}>{stage}</li>
        ))}
      </ol>
    </section>
  );
}
