# Live Vibe Coding Report — Design System v5

印縄.D.OG ライブバイブコーディング Report (3日に1回の横型動画) の PowerPoint テンプレ。
このドキュメント + `01_STRUCTURE.md` + `build_report_v5.js` の3点セットで、別の Claude が同じ品質の Report を作れる。

---

## コンセプト

- **PDCA 体験型**: 各 Report が「前回の3日 → 学び → 次の3日」の1サイクル
- **ターミナル感**: 各スライド上部に `$ command` ラベル、印縄.D.OG = エンジニア感
- **率直さ**: 数字を盛らない、モチベを正直に書く、「人がやらないことをやる」哲学
- **撮って出し前提**: 一発どりで読める可読性、編集なしで完成形

## カラー (16進)

```javascript
const C = {
  // 背景
  dark: "0F172A",          // メイン背景 (全スライド)
  darkLighter: "1E293B",   // カード背景
  darkest: "020617",       // 最暗

  // アクセント (緑系 = ポジティブ/最優先)
  green: "10B981",
  greenBright: "34D399",   // メインの緑
  greenDim: "065F46",
  greenSoft: "ECFDF5",

  // テキスト
  white: "FFFFFF",
  gray: "94A3B8",          // Dark背景のサブテキスト
  grayDark: "475569",
  grayLight: "CBD5E1",

  // 警戒/重要
  red: "EF4444",
  redDim: "991B1B",
  redSoft: "FEF2F2",

  // 注意/2番目
  amber: "F59E0B",
  amberSoft: "FFFBEB",

  // 補足/3番目
  blue: "3B82F6",
  blueSoft: "EFF6FF",

  purple: "8B5CF6",

  cardLight: "F8FAFC",     // 旧Light slide 用、現状未使用
  cardBorder: "E2E8F0",
};
```

**色の意味**:
- 緑 = ポジティブ、最優先、現状の数字 (売上等)
- 赤 = 警戒、赤字、3番目の優先度 (微妙モチベ)
- 橙 = 注意、2番目の優先度
- 青 = 補足、AI 連動系
- 白 = 主要テキスト
- グレー = サブテキスト

## フォント

```javascript
const F = {
  jpHeader: "Yu Gothic",     // 游ゴシック (Mac/Win 両対応)
  jpBody: "Yu Gothic",
  enHeader: "Helvetica Neue",
  mono: "Menlo",             // ターミナルラベル用
};
```

**フォントサイズ目安** (画面半分でも読める前提):
- 大タイトル (スライド名): 36-44pt
- 中タイトル (項目見出し): 18-22pt
- 本文: 14-17pt
- サブ: 12-14pt
- フッター: 10pt
- 大数字 (¥/$): 48-80pt

## レイアウト

- 16:9 (10 x 5.625 inch)
- 左右マージン: 0.5 inch
- 上マージン (ターミナルラベル): 0.4 inch
- フッター: y=5.25 inch

**ターミナルラベル**: 各スライド上部に `$ command` 風テキスト (緑、Menlo 11pt)

## 背景: 全スライド Dark 統一 (v5以降)

全15枚で `slide.background = { color: C.dark }`。
白背景は使わない。視覚的一貫性 + 印縄.D.OG のターミナル/エンジニア感のため。

## フッター

```
第N回 · 印縄.D.OG · {ページ番号} / {全ページ数}
```

右下、グレー 10pt。

## ボイス/トーン

- 思考のプロセスをそのまま出す (「思った」「思いつき」「ENFP なので」)
- 数字を率直に: $16, ¥17,600 赤字, 退職229日
- 「言葉所有」「物理装置」「ハーネス駆動」みたいな抽象語は使わない
- 具体動詞: 「手を動かす」「公開コミット」「AI 同士でレビュー」
- 仮説と確証を分ける: 「量産できる」じゃなく「量産できそう (仮説)」

## 改版履歴

- v1-v4: 9-12枚構成、白背景混在 (廃止)
- v5: 14-15枚、Dark 統一、PDCA 構造明確化
