// 印縄.D.OG ライブバイブコーディング Report #001 v5
// 15枚構成、可読性最大化（フォント大）、5/14-5/16 を1日1枚に分離、次の3日は優先順明示
// 全スライド Dark 統一

const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "印縄.D.OG (@livevibecoding)";
pres.title = "ライブバイブコーディング Report #001 v5";

const C = {
  dark: "0F172A", darkLighter: "1E293B", darkest: "020617",
  green: "10B981", greenBright: "34D399", greenDim: "065F46", greenSoft: "ECFDF5",
  white: "FFFFFF", gray: "94A3B8", grayDark: "475569", grayLight: "CBD5E1",
  red: "EF4444", redDim: "991B1B", redSoft: "FEF2F2",
  amber: "F59E0B", amberSoft: "FFFBEB",
  blue: "3B82F6", blueSoft: "EFF6FF",
  purple: "8B5CF6",
  cardLight: "F8FAFC", cardBorder: "E2E8F0",
};

const F = {
  jpHeader: "Yu Gothic",
  jpBody: "Yu Gothic",
  enHeader: "Helvetica Neue",
  mono: "Menlo",
};

const TOTAL = 15;

function termLabel(slide, text, color) {
  slide.addText(text, {
    x: 0.5, y: 0.4, w: 9, h: 0.3,
    fontSize: 11, fontFace: F.mono, color: color || C.green, margin: 0,
  });
}

function pageFooter(slide, page, dark) {
  slide.addText(`第1回 · 印縄.D.OG · ${page} / ${TOTAL}`, {
    x: 0.5, y: 5.25, w: 9, h: 0.25,
    fontSize: 10, fontFace: F.jpHeader, color: dark ? C.gray : C.grayDark, margin: 0,
  });
}

// =================== S1: タイトル + 自己紹介 ===================
const s1 = pres.addSlide();
s1.background = { color: C.dark };
termLabel(s1, "$ ./live_vibe_coding.report --n=001");

s1.addText("印縄.D.OG", {
  x: 0.5, y: 0.85, w: 9, h: 1.3,
  fontSize: 80, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});
s1.addText("第1回  ·  2026/05/14 → 05/16  ·  初の横型動画", {
  x: 0.5, y: 2.15, w: 9, h: 0.35,
  fontSize: 14, fontFace: F.jpHeader, color: C.gray, margin: 0,
});

s1.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 2.95, w: 0.14, h: 1.7,
  fill: { color: C.green }, line: { width: 0, color: C.green },
});
s1.addText("最初に自己紹介（読み上げる）", {
  x: 0.9, y: 2.95, w: 8.5, h: 0.3,
  fontSize: 13, fontFace: F.jpHeader, color: C.green, bold: true, margin: 0,
});
s1.addText([
  { text: "iOSアプリ1つで", options: { color: C.white } },
  { text: "月$16売上", options: { color: C.greenBright, bold: true } },
  { text: "、", options: { color: C.white } },
  { text: "AI代に月2万円", options: { color: C.red, bold: true } },
  { text: "。", options: { color: C.white } },
  { text: "これからプロダクトを増やしていく", options: { color: C.greenBright, bold: true } },
  { text: "印縄DOGです。", options: { color: C.white } },
], {
  x: 0.9, y: 3.4, w: 8.5, h: 1.25,
  fontSize: 24, fontFace: F.jpHeader, margin: 0, valign: "top",
});

s1.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 4.9, w: 3.8, h: 0.5,
  fill: { color: C.green }, line: { width: 0, color: C.green },
});
s1.addText([
  { text: "退職まで ", options: { color: C.dark, fontSize: 14 } },
  { text: "229", options: { color: C.dark, bold: true, fontSize: 22 } },
  { text: " 日", options: { color: C.dark, fontSize: 14 } },
], {
  x: 0.5, y: 4.9, w: 3.8, h: 0.5,
  fontFace: F.jpHeader, bold: true, align: "center", valign: "middle", margin: 0,
});
s1.addText(`@livevibecoding · 1 of ${TOTAL}`, {
  x: 4.5, y: 4.95, w: 5.0, h: 0.4,
  fontSize: 11, fontFace: F.mono, color: C.gray, align: "right", margin: 0,
});

// =================== S2: コンテキスト ===================
const s2 = pres.addSlide();
s2.background = { color: C.dark };
termLabel(s2, "$ cat README.md  # 初見の方へ");
s2.addText("これは何のシリーズ？", {
  x: 0.5, y: 0.85, w: 9, h: 0.9,
  fontSize: 40, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});
s2.addText("12月退職まで229日。3日に1回 PDCA を回しながら「売れるプロダクトと仕組み」を作る全記録。", {
  x: 0.5, y: 1.75, w: 9, h: 0.4,
  fontSize: 15, fontFace: F.jpBody, color: C.gray, margin: 0,
});

const ctxCardW = 2.95, ctxCardH = 2.9;
const ctxY = 2.3;
const ctxStartX = 0.5;
const ctxGap = 0.15;
const ctxCards = [
  {
    label: "目的地",
    title: "2026/12/31",
    subtitle: "退職して個人開発で生きる",
    desc: "サラリーマン辞めて、自分のプロダクトだけで生活。残り229日。",
    color: C.greenBright,
  },
  {
    label: "いま",
    title: "売上 $16",
    subtitle: "3人サブスク・赤字運用",
    desc: "iOS MuscleMap、AI代月2万円、収支 -¥17,600/月。",
    color: C.amber,
  },
  {
    label: "これから",
    title: "量産フェーズ",
    subtitle: "アプリをガンガン作る",
    desc: "AI 連携で複数プロダクトを試す（検証中）、外に向けた装置を作る。",
    color: C.red,
  },
];

ctxCards.forEach((card, i) => {
  const x = ctxStartX + i * (ctxCardW + ctxGap);
  s2.addShape(pres.shapes.RECTANGLE, {
    x: x, y: ctxY, w: ctxCardW, h: ctxCardH,
    fill: { color: C.darkLighter }, line: { width: 0, color: C.darkLighter },
  });
  s2.addShape(pres.shapes.RECTANGLE, {
    x: x, y: ctxY, w: 0.08, h: ctxCardH,
    fill: { color: card.color }, line: { width: 0, color: card.color },
  });
  s2.addText(card.label, {
    x: x + 0.3, y: ctxY + 0.25, w: ctxCardW - 0.5, h: 0.3,
    fontSize: 11, fontFace: F.mono, color: card.color,
    charSpacing: 3, bold: true, margin: 0,
  });
  s2.addText(card.title, {
    x: x + 0.3, y: ctxY + 0.6, w: ctxCardW - 0.5, h: 0.75,
    fontSize: 28, fontFace: F.enHeader, color: C.white, bold: true, margin: 0,
  });
  s2.addText(card.subtitle, {
    x: x + 0.3, y: ctxY + 1.4, w: ctxCardW - 0.5, h: 0.5,
    fontSize: 16, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
  });
  s2.addText(card.desc, {
    x: x + 0.3, y: ctxY + 1.95, w: ctxCardW - 0.5, h: 0.85,
    fontSize: 12, fontFace: F.jpBody, color: C.gray, margin: 0,
  });
});
pageFooter(s2, 2, true);

// =================== S3: どこに行くのか（売上ゴール）===================
const s3 = pres.addSlide();
s3.background = { color: C.dark };
termLabel(s3, "$ plot revenue_trajectory.py");
s3.addText("どこに行くのか。", {
  x: 0.5, y: 0.7, w: 9, h: 0.75,
  fontSize: 36, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});
s3.addText([
  { text: "現状 ", options: { color: C.gray, fontSize: 18 } },
  { text: "$16", options: { color: C.greenBright, fontSize: 28, bold: true } },
  { text: "  (5月時点)  →  プロダクトと収入源を増やしていく", options: { color: C.gray, fontSize: 16 } },
], {
  x: 0.5, y: 1.45, w: 9, h: 0.45,
  fontFace: F.jpHeader, margin: 0, valign: "middle",
});

s3.addChart(pres.charts.LINE, [
  {
    name: "現状",
    labels: ["5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    values: [16, null, null, null, null, null, null, null],
  },
  {
    name: "目標（月50万円）",
    labels: ["5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    values: [16, 100, 300, 600, 1200, 1800, 2500, 3500],
  },
  {
    name: "ストレッチ（月100万円）",
    labels: ["5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    values: [16, 150, 450, 900, 1800, 3000, 4800, 7000],
  },
], {
  x: 0.3, y: 1.9, w: 9.4, h: 3.25,
  chartColors: [C.greenBright, C.amber, C.red],
  chartArea: { fill: { color: C.dark }, border: { color: C.darkLighter, pt: 0 } },
  plotArea: { fill: { color: C.dark } },
  lineSize: 4,
  lineSmooth: true,
  lineDataSymbolSize: 8,
  showLegend: true,
  legendPos: "t",
  legendColor: C.gray,
  legendFontSize: 14,
  legendFontFace: F.jpHeader,
  catAxisLabelColor: C.gray,
  catAxisLabelFontSize: 14,
  catAxisLabelFontFace: F.mono,
  valAxisLabelColor: C.gray,
  valAxisLabelFontSize: 13,
  valAxisLabelFontFace: F.mono,
  valGridLine: { color: C.darkLighter, size: 0.5 },
  catGridLine: { style: "none" },
  valAxisTitle: "月の売上 ($)",
  showValAxisTitle: true,
  valAxisTitleColor: C.gray,
  valAxisTitleFontSize: 13,
  valAxisTitleFontFace: F.jpHeader,
});
pageFooter(s3, 3, true);

// =================== S4: 今ある手札 = 筋トレ記録アプリ ===================
const s4 = pres.addSlide();
s4.background = { color: C.dark };
termLabel(s4, "$ ls products/", C.green);
s4.addText("今ある手札 = 筋トレ記録アプリ、1つだけ。", {
  x: 0.5, y: 0.8, w: 9, h: 0.9,
  fontSize: 36, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});
s4.addText("これをグロースさせていく対象。", {
  x: 0.5, y: 1.75, w: 9, h: 0.4,
  fontSize: 16, fontFace: F.jpBody, color: C.gray, margin: 0,
});

const numCardW = 2.95, numCardH = 2.5;
const numY = 2.45;
const numStartX = 0.5;
const numGap = 0.15;
const numCards = [
  { label: "売上 / 月", value: "$16", sub: "つまり ¥2,400", color: C.greenBright },
  { label: "サブスク", value: "3 人", sub: "米国 2 + 日本 1 (キャンセル)", color: C.amber },
  { label: "累計 DL", value: "200+", sub: "App Store / 7言語対応", color: C.blue },
];

numCards.forEach((card, i) => {
  const x = numStartX + i * (numCardW + numGap);
  s4.addShape(pres.shapes.RECTANGLE, {
    x: x, y: numY, w: numCardW, h: numCardH,
    fill: { color: C.darkLighter }, line: { width: 0, color: C.darkLighter },
  });
  s4.addShape(pres.shapes.RECTANGLE, {
    x: x, y: numY, w: 0.08, h: numCardH,
    fill: { color: card.color }, line: { width: 0, color: card.color },
  });
  s4.addText(card.label, {
    x: x + 0.3, y: numY + 0.3, w: numCardW - 0.5, h: 0.35,
    fontSize: 15, fontFace: F.jpHeader, color: card.color, bold: true, margin: 0,
  });
  s4.addText(card.value, {
    x: x + 0.3, y: numY + 0.75, w: numCardW - 0.5, h: 1.1,
    fontSize: 60, fontFace: F.enHeader, color: C.white, bold: true, margin: 0,
  });
  s4.addText(card.sub, {
    x: x + 0.3, y: numY + 1.9, w: numCardW - 0.5, h: 0.5,
    fontSize: 13, fontFace: F.jpBody, color: C.gray, valign: "top", margin: 0,
  });
});
pageFooter(s4, 4, true);

// =================== S5: AI代、何に月2万円？ ===================
const s5 = pres.addSlide();
s5.background = { color: C.dark };
termLabel(s5, "$ ./show_ai_spending.sh");
s5.addText("AI代、何に月 2万円？", {
  x: 0.5, y: 0.8, w: 9, h: 0.9,
  fontSize: 44, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});
s5.addText("赤字¥17,600の正体。これがないと個人開発できない。", {
  x: 0.5, y: 1.75, w: 9, h: 0.4,
  fontSize: 16, fontFace: F.jpBody, color: C.gray, margin: 0,
});

const aiItems = [
  { name: "Claude Max", yen: 17000, pct: 85, color: C.green, use: "コーディング・ノート管理・戦略議論" },
  { name: "ChatGPT Plus", yen: 3000, pct: 15, color: C.blue, use: "デザイン草案・壁打ち" },
];

const aiY0 = 2.5, aiRowH = 1.0;
const aiLabelX = 0.5, aiLabelW = 2.5;
const aiBarX = 3.1, aiBarMaxW = 4.0;
const aiYenX = 7.2, aiYenW = 1.7;
const aiPctX = 9.0, aiPctW = 0.65;

aiItems.forEach((item, i) => {
  const y = aiY0 + i * aiRowH;
  s5.addText(item.name, {
    x: aiLabelX, y: y + 0.05, w: aiLabelW, h: 0.45,
    fontSize: 22, fontFace: F.jpHeader, color: C.white, bold: true, valign: "middle", margin: 0,
  });
  s5.addText(item.use, {
    x: aiLabelX, y: y + 0.5, w: aiLabelW + 0.5, h: 0.3,
    fontSize: 12, fontFace: F.jpBody, color: C.gray, valign: "middle", margin: 0,
  });
  s5.addShape(pres.shapes.RECTANGLE, {
    x: aiBarX, y: y + 0.18, w: aiBarMaxW, h: 0.4,
    fill: { color: C.darkLighter }, line: { width: 0, color: C.darkLighter },
  });
  s5.addShape(pres.shapes.RECTANGLE, {
    x: aiBarX, y: y + 0.18, w: aiBarMaxW * (item.pct / 100), h: 0.4,
    fill: { color: item.color }, line: { width: 0, color: item.color },
  });
  s5.addText(`¥${item.yen.toLocaleString()}`, {
    x: aiYenX, y: y + 0.1, w: aiYenW, h: 0.45,
    fontSize: 22, fontFace: F.enHeader, color: C.white, bold: true, align: "right", valign: "middle", margin: 0,
  });
  s5.addText(`${item.pct}%`, {
    x: aiPctX, y: y + 0.1, w: aiPctW, h: 0.45,
    fontSize: 14, fontFace: F.mono, color: C.gray, align: "right", valign: "middle", margin: 0,
  });
});

const totalY = aiY0 + aiItems.length * aiRowH + 0.2;
s5.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: totalY, w: 9.0, h: 0.04,
  fill: { color: C.grayDark }, line: { width: 0, color: C.grayDark },
});
s5.addText("TOTAL / 月", {
  x: 0.5, y: totalY + 0.12, w: 4.0, h: 0.4,
  fontSize: 14, fontFace: F.mono, color: C.gray, charSpacing: 3, bold: true, valign: "middle", margin: 0,
});
s5.addText("¥20,000", {
  x: 6.0, y: totalY + 0.08, w: 3.5, h: 0.45,
  fontSize: 34, fontFace: F.enHeader, color: C.red, bold: true, align: "right", valign: "middle", margin: 0,
});
pageFooter(s5, 5, true);

// =================== S6: 3日に1回、動画を出す理由 ===================
const s6_intro = pres.addSlide();
s6_intro.background = { color: C.dark };
termLabel(s6_intro, "$ cat why_this_series.md");
s6_intro.addText("3日に1回、動画を出す理由。", {
  x: 0.5, y: 0.75, w: 9, h: 0.85,
  fontSize: 40, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});
s6_intro.addText("思いつきだけど、続けてみる（ENFPなので）。", {
  x: 0.5, y: 1.65, w: 9, h: 0.4,
  fontSize: 14, fontFace: F.jpBody, color: C.gray, margin: 0,
});

const reasons = [
  { no: "01", title: "稼ぐ仕組みを作る。", desc: "サラリーマン → 個人事業主。こういうのやらないと、稼ぐ仕組みできない。", color: C.greenBright },
  { no: "02", title: "共感する人が増えそう。", desc: "顔出し発信で、考え方に共感してくれる人が増える気がする。livevibecoding という生き方を見せていく。", color: C.amber },
  { no: "03", title: "将来の証拠を残す。", desc: "目標達成したとき、過去のアーカイブが「ちゃんとやった証拠」になる。動画コンテンツ自体に価値が生まれる。", color: C.blue },
  { no: "04", title: "マーケが個人開発の壁。", desc: "決済ボタンを押させる前に、まず人を集める必要がある。発信（集客）が一番大事。", color: C.red },
];

reasons.forEach((r, i) => {
  const y = 2.25 + i * 0.72;
  s6_intro.addText(r.no, {
    x: 0.5, y: y, w: 0.7, h: 0.5,
    fontSize: 26, fontFace: F.enHeader, color: r.color, bold: true, valign: "top", margin: 0,
  });
  s6_intro.addText(r.title, {
    x: 1.3, y: y, w: 8.2, h: 0.4,
    fontSize: 18, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
  });
  s6_intro.addText(r.desc, {
    x: 1.3, y: y + 0.4, w: 8.2, h: 0.35,
    fontSize: 12, fontFace: F.jpBody, color: C.gray, valign: "top", margin: 0,
  });
});
pageFooter(s6_intro, 6, true);

// =================== 共通: 1日スライド生成関数 ===================
function dailySlide(slide, dateLabel, dayTitle, themeLabel, items, pageNo) {
  slide.background = { color: C.dark };
  termLabel(slide, `$ git log --date=${dateLabel}`, C.green);
  slide.addText(dayTitle, {
    x: 0.5, y: 0.75, w: 9, h: 0.55,
    fontSize: 34, fontFace: F.jpHeader, color: C.gray, margin: 0,
  });
  slide.addText(themeLabel, {
    x: 0.5, y: 1.35, w: 9, h: 0.85,
    fontSize: 40, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
  });
  const itemY0 = 2.45, itemH = 0.92;
  items.forEach((item, i) => {
    const y = itemY0 + i * itemH;
    slide.addText("✓", {
      x: 0.5, y: y, w: 0.6, h: 0.6,
      fontSize: 32, fontFace: F.enHeader, color: C.greenBright, bold: true, valign: "top", margin: 0,
    });
    slide.addText(item.main, {
      x: 1.15, y: y, w: 6.6, h: 0.5,
      fontSize: 18, fontFace: F.jpHeader, color: C.white, bold: true, valign: "top", margin: 0,
    });
    if (item.sub) {
      slide.addText(item.sub, {
        x: 1.15, y: y + 0.5, w: 8.3, h: 0.35,
        fontSize: 13, fontFace: F.jpBody, color: C.gray, valign: "top", margin: 0,
      });
    }
    if (item.tag) {
      slide.addShape(pres.shapes.RECTANGLE, {
        x: 7.85, y: y + 0.08, w: 1.65, h: 0.38,
        fill: { color: C.darkLighter }, line: { width: 1, color: item.tagTextColor || C.gray },
      });
      slide.addText(item.tag, {
        x: 7.85, y: y + 0.08, w: 1.65, h: 0.38,
        fontSize: 10, fontFace: F.mono, color: item.tagTextColor || C.gray,
        charSpacing: 1, bold: true, align: "center", valign: "middle", margin: 0,
      });
    }
  });
  pageFooter(slide, pageNo, true);
}

// =================== S7: 5/14 (木) 発信について考えた日 ===================
const s6 = pres.addSlide();
dailySlide(s6, "2026-05-14", "5/14 (木)", "発信って大事だな、と思った日", [
  { main: "発信が大事だな、と思った", tag: "気づき", tagColor: C.greenSoft, tagTextColor: C.greenDim, sub: "個人開発でも、見られないと意味ない" },
  { main: "でも時間がない、と思った", tag: "現実", tagColor: C.cardLight, sub: "サラリーマンしながらだと、何もかも足りない" },
  { main: "結局、何かやらないとな、と思った", tag: "決意", tagColor: C.cardLight, sub: "考えてるだけじゃ、何も動かない" },
], 7);

// =================== S8: 5/15 (金) とりあえず一本出してみるか ===================
const s7 = pres.addSlide();
dailySlide(s7, "2026-05-15", "5/15 (金)", "とりあえず一本、出してみるか", [
  { main: "動画一本、出してみるかと思った", tag: "決断", tagColor: C.greenSoft, tagTextColor: C.greenDim, sub: "考え続けるより、一回出してみる" },
  { main: "資料の型を AI に作らせ始めた", tag: "実装", tagColor: C.cardLight, sub: "この動画自体のテンプレを設計" },
  { main: "結果はこの動画で報告", tag: "進行中", tagColor: C.cardLight, sub: "今これ見てる、その動画です" },
], 8);

// =================== S9: 5/16 (土) 手を動かした日 ===================
const s8 = pres.addSlide();
dailySlide(s8, "2026-05-16", "5/16 (土)", "手を動かした日 ⭐ 今日", [
  { main: "livevibecoding.dev ドメイン取得 (¥4,096)", tag: "公開コミット", tagColor: C.greenSoft, tagTextColor: C.greenDim, sub: "退職に向けて、外に向けた装置を持つための入り口" },
  { main: "サイトの PRD を AI 同士でレビュー中", tag: "AI 連動", tagColor: C.blueSoft, tagTextColor: C.blue, sub: "Claude Code と Codex に交互にレビューさせて方向性とデザインを詰める" },
  { main: "MuscleMap のバグ調査 完了", tag: "プロダクト", tagColor: C.amberSoft, tagTextColor: C.amber, sub: "バグ3件が同じ原因と判明、まとめて1回で直す方針が確定" },
], 9);

// =================== S10: 3日の学び ===================
const s9 = pres.addSlide();
s9.background = { color: C.dark };
termLabel(s9, "$ cat learnings.md", C.green);

s9.addText("3日でわかったこと。", {
  x: 0.5, y: 0.7, w: 9, h: 0.95,
  fontSize: 48, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});

const learnings = [
  { no: "01", title: "AI を2つ使うと、量産できそう（仮説）。", desc: "Claude Code と Codex を組み合わせて交互レビューさせる。まだ PRD 段階だけど、3日くらいで形になりそうな手応えはある。本当に量産できるかは、これから検証する。", color: C.greenBright },
  { no: "02", title: "孤独だと続かない、外に約束しないと。", desc: "ガチで退職して個人開発で生きるって決めても、自分で管理するだけだと孤独で挫折する。外に向けて公開コミットして、外部要因で自分を動かす仕組みが必要。", color: C.amber },
  { no: "03", title: "人がやらないことを、やる。", desc: "サラリーマンが普通やらない「赤字を晒す」「月¥20,000 課金を告白」「退職カウントダウン公開」をやる。やる人が少ないことに価値が生まれる。", color: C.red },
];

learnings.forEach((l, i) => {
  const y = 1.95 + i * 1.1;
  s9.addText(l.no, {
    x: 0.5, y: y, w: 0.9, h: 0.8,
    fontSize: 40, fontFace: F.enHeader, color: l.color, bold: true, valign: "top", margin: 0,
  });
  s9.addText(l.title, {
    x: 1.55, y: y, w: 7.9, h: 0.5,
    fontSize: 22, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
  });
  s9.addText(l.desc, {
    x: 1.55, y: y + 0.5, w: 7.9, h: 0.55,
    fontSize: 14, fontFace: F.jpBody, color: C.gray, valign: "top", margin: 0,
  });
});
pageFooter(s9, 10, true);

// =================== S11: いまの数字 ===================
const s10 = pres.addSlide();
s10.background = { color: C.dark };
termLabel(s10, "$ ./show_numbers.sh");
s10.addText("いまの数字。", {
  x: 0.5, y: 0.8, w: 9, h: 0.9,
  fontSize: 44, fontFace: F.jpHeader, color: C.white, bold: true, margin: 0,
});

const mainCardW = 4.4, mainCardH = 2.3;
const mainY = 2.0;
const mainX1 = 0.5, mainX2 = 5.1;

s10.addShape(pres.shapes.RECTANGLE, {
  x: mainX1, y: mainY, w: mainCardW, h: mainCardH,
  fill: { color: C.darkLighter }, line: { width: 0, color: C.darkLighter },
});
s10.addShape(pres.shapes.RECTANGLE, {
  x: mainX1, y: mainY, w: 0.08, h: mainCardH,
  fill: { color: C.green }, line: { width: 0, color: C.green },
});
s10.addText("月の売上", {
  x: mainX1 + 0.35, y: mainY + 0.25, w: mainCardW - 0.55, h: 0.3,
  fontSize: 14, fontFace: F.jpHeader, color: C.gray, charSpacing: 2, bold: true, margin: 0,
});
s10.addText("$16", {
  x: mainX1 + 0.35, y: mainY + 0.65, w: mainCardW - 0.55, h: 1.2,
  fontSize: 80, fontFace: F.enHeader, color: C.greenBright, bold: true, margin: 0,
});
s10.addText("3人サブスク · ¥2,400/月", {
  x: mainX1 + 0.35, y: mainY + 1.9, w: mainCardW - 0.55, h: 0.3,
  fontSize: 13, fontFace: F.jpBody, color: C.gray, margin: 0,
});

s10.addShape(pres.shapes.RECTANGLE, {
  x: mainX2, y: mainY, w: mainCardW, h: mainCardH,
  fill: { color: C.darkLighter }, line: { width: 0, color: C.darkLighter },
});
s10.addShape(pres.shapes.RECTANGLE, {
  x: mainX2, y: mainY, w: 0.08, h: mainCardH,
  fill: { color: C.red }, line: { width: 0, color: C.red },
});
s10.addText("月の赤字", {
  x: mainX2 + 0.35, y: mainY + 0.25, w: mainCardW - 0.55, h: 0.3,
  fontSize: 14, fontFace: F.jpHeader, color: C.gray, charSpacing: 2, bold: true, margin: 0,
});
s10.addText([
  { text: "赤字 ", options: { color: C.red, fontSize: 22 } },
  { text: "¥17,600", options: { color: C.red, fontSize: 56, bold: true } },
], {
  x: mainX2 + 0.35, y: mainY + 0.75, w: mainCardW - 0.55, h: 1.1,
  fontFace: F.enHeader, margin: 0, valign: "middle",
});
s10.addText("AI代 月¥20,000の出血", {
  x: mainX2 + 0.35, y: mainY + 1.9, w: mainCardW - 0.55, h: 0.3,
  fontSize: 13, fontFace: F.jpBody, color: C.gray, margin: 0,
});

const subY = 4.5;
s10.addText([
  { text: "退職カウントダウン  ", options: { color: C.gray, fontSize: 14, fontFace: F.jpHeader } },
  { text: "229", options: { color: C.white, bold: true, fontSize: 36, fontFace: F.enHeader } },
  { text: " 日", options: { color: C.white, fontSize: 16 } },
], { x: mainX1, y: subY, w: mainCardW, h: 0.7, margin: 0, valign: "middle" });

s10.addText([
  { text: "過去3日でやったこと  ", options: { color: C.gray, fontSize: 14, fontFace: F.jpHeader } },
  { text: "5+", options: { color: C.greenBright, bold: true, fontSize: 36, fontFace: F.enHeader } },
  { text: " 件", options: { color: C.white, fontSize: 16 } },
], { x: mainX2, y: subY, w: mainCardW, h: 0.7, margin: 0, valign: "middle" });
pageFooter(s10, 11, true);

// =================== 共通: 優先度スライド生成関数 ===================
function priorityActionSlide(slide, priorityLabel, priorityColor, doText, whyText, movesText, dark, pageNo) {
  slide.background = { color: dark ? C.dark : C.white };
  termLabel(slide, `$ vim next_3_days.plan  # ${priorityLabel}`, dark ? C.green : C.greenDim);
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.75, w: 2.8, h: 0.55,
    fill: { color: priorityColor }, line: { width: 0, color: priorityColor },
  });
  slide.addText(priorityLabel, {
    x: 0.5, y: 0.75, w: 2.8, h: 0.55,
    fontSize: 18, fontFace: F.jpHeader, color: C.white, bold: true,
    align: "center", valign: "middle", margin: 0,
  });
  slide.addText(doText, {
    x: 0.5, y: 1.45, w: 9.0, h: 1.5,
    fontSize: 38, fontFace: F.jpHeader, color: dark ? C.white : C.dark, bold: true,
    valign: "top", margin: 0,
  });
  slide.addText("なぜ", {
    x: 0.5, y: 3.05, w: 1.5, h: 0.35,
    fontSize: 17, fontFace: F.jpHeader, color: C.amber, bold: true, margin: 0,
  });
  slide.addText(whyText, {
    x: 0.5, y: 3.4, w: 9.0, h: 1.0,
    fontSize: 17, fontFace: F.jpBody, color: dark ? C.gray : C.grayDark,
    valign: "top", margin: 0,
  });
  slide.addText("動く数字", {
    x: 0.5, y: 4.55, w: 3.0, h: 0.35,
    fontSize: 17, fontFace: F.jpHeader, color: C.red, bold: true, margin: 0,
  });
  slide.addText(movesText, {
    x: 0.5, y: 4.9, w: 9.0, h: 0.35,
    fontSize: 15, fontFace: F.jpBody, color: dark ? C.gray : C.grayDark,
    valign: "top", margin: 0,
  });
  pageFooter(slide, pageNo, dark);
}

// =================== S12: 最優先 livevibecoding.dev ===================
const s11 = pres.addSlide();
priorityActionSlide(s11, "最優先 1", C.green,
  "livevibecoding.dev を実際に動かす。",
  "いま PRD ができてる状態。これを俺の人生・Obsidian（個人ノート）と整合させながら、AI 同士で交互レビューさせて形にする。まずここを動かして、ある程度形にするのが最優先。外に向けた装置を機能させる。",
  "サイトを公開状態に / PRD レビュー継続 / 人生・Obsidian と整合",
  true, 12);

// =================== S13: 2番目 次の動画のクオリティ ===================
const s12 = pres.addSlide();
priorityActionSlide(s12, "2 番目", C.amber,
  "次の横型動画のクオリティを上げる。",
  "資料のクオリティと、人にうまく伝える技術を上げる。撮影技術、マイクの設定も含めて、ちゃんと人に見られる動画にする。これができないと、いくら作っても誰にも届かない。次回 Report #002 で実証する。",
  "資料のクオリティ向上 / マイク・撮影設定の改善 / 視聴維持率の設計",
  true, 13);

// =================== S14: 3番目 MuscleMap バグ修正 ===================
const s13 = pres.addSlide();
priorityActionSlide(s13, "3 番目", C.red,
  "MuscleMap のバグ修正（モチベ微妙）。",
  "バグ3件が同じ原因で、1回の修正で直せる。それは分かってる。けど正直モチベが微妙、優先順は3番目。動かないとはいえ、ここは率直に正直になっとく。気が向いたら直す。",
  "気が向いたら手をつける / 登録率改善は将来課題",
  true, 14);

// =================== S15: クロージング ===================
const s14 = pres.addSlide();
s14.background = { color: C.dark };
termLabel(s14, "$ open livevibecoding.dev");

s14.addText("詳しい動向は、", {
  x: 0.5, y: 0.85, w: 9, h: 0.6,
  fontSize: 28, fontFace: F.jpHeader, color: C.gray, margin: 0,
});
s14.addText("livevibecoding.dev", {
  x: 0.5, y: 1.5, w: 9, h: 1.1,
  fontSize: 56, fontFace: F.enHeader, color: C.greenBright, bold: true, margin: 0,
});
s14.addText("⭐ 5/16 取得 · サイト公開は次の3日でやる（まだ動いてない）", {
  x: 0.5, y: 2.65, w: 9, h: 0.4,
  fontSize: 14, fontFace: F.jpBody, color: C.gray, margin: 0,
});

const linkBoxW = 3.05, linkBoxH = 1.4;
const linkBoxGap = 0.1;
const linkBoxStartX = (10 - (linkBoxW * 3 + linkBoxGap * 2)) / 2;
const linkGridY = 3.4;
const links = [
  { label: "X", handle: "@livevibecoding", letter: "X" },
  { label: "YouTube", handle: "OGfromJapan", letter: "Y" },
  { label: "note", handle: "claude_obsidian", letter: "n" },
];

links.forEach((link, i) => {
  const x = linkBoxStartX + i * (linkBoxW + linkBoxGap);
  s14.addShape(pres.shapes.RECTANGLE, {
    x: x, y: linkGridY, w: linkBoxW, h: linkBoxH,
    fill: { color: C.darkLighter }, line: { width: 0, color: C.darkLighter },
  });
  s14.addShape(pres.shapes.OVAL, {
    x: x + 0.25, y: linkGridY + 0.3, w: 0.55, h: 0.55,
    fill: { color: C.green }, line: { width: 0, color: C.green },
  });
  s14.addText(link.letter, {
    x: x + 0.25, y: linkGridY + 0.3, w: 0.55, h: 0.55,
    fontSize: 22, fontFace: F.enHeader, color: C.dark, bold: true,
    align: "center", valign: "middle", margin: 0,
  });
  s14.addText(link.label.toUpperCase(), {
    x: x + 0.9, y: linkGridY + 0.3, w: linkBoxW - 1.05, h: 0.3,
    fontSize: 10, fontFace: F.mono, color: C.green, charSpacing: 3, margin: 0,
  });
  s14.addText(link.handle, {
    x: x + 0.9, y: linkGridY + 0.55, w: linkBoxW - 1.05, h: 0.5,
    fontSize: 13, fontFace: F.enHeader, color: C.white, bold: true, margin: 0,
  });
});

s14.addText("印縄.D.OG  ·  また3日後に。次回は 5/19 (火) 予定。", {
  x: 0.5, y: 5.25, w: 9, h: 0.25,
  fontSize: 12, fontFace: F.jpHeader, color: C.gray, align: "right", margin: 0,
});

pres.writeFile({ fileName: "livevibecoding_report_001_v5.pptx" }).then((fileName) => {
  console.log("Wrote:", fileName);
});
