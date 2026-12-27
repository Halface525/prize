// The preview and the exported image share a single high-resolution drawing.
export function paintKeepsake(canvas, mark, { zh, title, recipient, date, period }) {
  const ctx = canvas.getContext("2d");
  const ink = "#16264d", gold = "#88642a", line = "#bc934c";
  ctx.setTransform(3, 0, 0, 3, 0, 0);
  ctx.fillStyle = "#fbf9f2";
  ctx.fillRect(0, 0, 600, 450);
  ctx.strokeStyle = line;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(10, 10, 580, 430);
  ctx.lineWidth = 0.55;
  ctx.strokeRect(15, 15, 570, 420);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  function text(value, y, size, color = ink, bold = false) {
    ctx.fillStyle = color;
    ctx.font = (bold ? "bold " : "") + size + 'px Georgia, "Songti SC", SimSun, serif';
    ctx.fillText(value, 300, y, 512);
  }
  for (const x of [25, 575]) {
    for (const y of [25, 425]) {
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = line;
      ctx.fillRect(-3,-3,6,6);
      ctx.restore();
    }
  }
  ctx.drawImage(mark, 276, 31, 48, 48);
  text("T H E   H A L F A C E   P R I Z E", 96, 12, gold, true);
  text(zh ? [...title].join(" ") : title, 134, 31, ink, true);
  text(period ? (zh ? "半面奖 · " : "") + period : (zh ? "访客纪念版 · 非官方" : "Unofficial visitor souvenir"), 168, 16, gold);
  text(period ? (zh ? "经半面奖评选委员会审议，兹证明" : "The Selection Committee certifies that")
    : (zh ? "据本人陈述，兹纪念" : "By the visitor’s own account,"), 208, 17);
  text(recipient || (zh ? "你的名字" : "Your name"), 253, 39, recipient ? ink : "#868993", true);
  ctx.fillStyle = line;
  ctx.fillRect(180, 281, 240, 0.7);
  text(period ? (zh ? "获得本期半面奖。" : "received the Halface Prize this round.")
    : (zh ? "截至今日，尚未获得半面奖。" : "has yet to receive the Halface Prize."), 311, 19);
  text(period ? (zh ? "特此证明。" : "So recorded.")
    : (zh ? "本证明不影响今后获奖的可能性，亦不增加这种可能性。" : "This souvenir leaves the odds of winning entirely unchanged."), 343, 15);
  text(period ? (zh ? "半面奖评选委员会" : "The Halface Prize Selection Committee")
    : (zh ? "半面奖 · 访客留念" : "The Halface Prize · Guest copy"), 386, 16, gold, true);
  text(date, 410, 14, gold);
}
