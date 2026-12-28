export function paintAward(canvas, mark, { zh, period, date, domain, name, award, amount, joint }) {
  const ctx = canvas.getContext("2d");
  const gold = "#dabc7f", cream = "#fffaf0";
  ctx.setTransform(canvas.width / 1000, 0, 0, canvas.height / 700, 0, 0);
  ctx.fillStyle = "#16264d";
  ctx.fillRect(0, 0, 1000, 700);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 960, 660);
  ctx.lineWidth = .8;
  ctx.strokeRect(28, 28, 944, 644);
  for (const x of [28, 972]) for (const y of [28, 672]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(x === 28 ? 1 : -1, y === 28 ? 1 : -1);
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 100 - i * 10);
      ctx.quadraticCurveTo(8 + i * 6, 8 + i * 6, 100 - i * 10, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  function text(value, y, size, color = cream, bold = false) {
    ctx.fillStyle = color;
    const font = 'px Georgia, "Songti SC", SimSun, serif';
    ctx.font = (bold ? "bold " : "") + size + font;
    const width = ctx.measureText(value).width;
    if (width > 855) ctx.font = (bold ? "bold " : "") + (size * 855 / width) + font;
    ctx.fillText(value, 500, y);
  }

  ctx.fillStyle = cream;
  ctx.beginPath();
  ctx.arc(500, 96, 43, 0, 2 * Math.PI);
  ctx.fill();
  ctx.drawImage(mark, 467, 63, 66, 66);
  text("T H E   H A L F A C E   P R I Z E", 166, 17, gold, true);
  text((zh ? "半面奖 · " : "") + period + "   /   " + domain, 209, 24);
  text(zh ? "兹 授 予" : "Presented to", 274, 22, gold);
  text(name, 344, 60, cream, true);
  ctx.fillStyle = gold;
  ctx.fillRect(305, 397, 168, 1);
  ctx.fillRect(527, 397, 168, 1);
  ctx.save();
  ctx.translate(500, 397);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-5, -5, 10, 10);
  ctx.restore();
  text(zh ? "「" + award + "」" : award, 454, 38, gold, true);
  const label = zh ? (joint ? "每位获奖者奖金" : "奖金") : (joint ? "Prize per laureate" : "Prize");
  text(label + "   " + amount, 510, 24);
  text(zh ? "半面奖评选委员会" : "The Halface Prize Selection Committee", 596, 23, cream, true);
  text(date, 634, 19, gold);
}

// Use the artwork itself as the page, independent of the browser's print settings.
export async function awardPDF(png, width, height) {
  const { PDFDocument } = await import("pdf-lib");
  const pdf = await PDFDocument.create();
  const art = await pdf.embedPng(png);
  const page = pdf.addPage([width, height]);
  page.drawImage(art, { x: 0, y: 0, width, height });
  return pdf.save();
}

export async function saveAward(canvas, filename, format) {
  const png = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  if (!png) throw new Error("PNG export failed");
  const file = format === "PDF"
    ? new Blob([await awardPDF(await png.arrayBuffer(), canvas.width * 72 / 300, canvas.height * 72 / 300)],
      { type: "application/pdf" })
    : png;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = filename + "." + format.toLowerCase();
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
