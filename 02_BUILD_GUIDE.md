# Live Vibe Coding Report — Build Guide

`build_report_v5.js` を使って Report の PowerPoint を生成する手順。

---

## 前提

- Node.js (v20+)
- npm パッケージ: `pptxgenjs`
  ```bash
  npm install -g pptxgenjs
  export NODE_PATH=$(npm root -g)
  ```
- PDF プレビュー化したい場合: LibreOffice (`soffice` コマンド)、`pdftoppm`

---

## 生成手順

```bash
# 1. ビルド (PowerPoint 生成)
node build_report_v5.js
# → livevibecoding_report_001_v5.pptx が出力される

# 2. PDF 化 (確認用、任意)
soffice --headless --convert-to pdf livevibecoding_report_001_v5.pptx

# 3. 画像化 (各スライドプレビュー、任意)
pdftoppm -jpeg -r 100 livevibecoding_report_001_v5.pdf slide
```

---

## 次回 Report (#002 以降) を作る場合

1. `build_report_v5.js` をコピーして `build_report_002.js` にする
2. 出力ファイル名を `pres.writeFile` で変える
3. `01_STRUCTURE.md` の「次回差し替えポイント」セクションに沿ってデータを更新

デザインシステム (色、フォント、レイアウト) は変えない。

---

## トラブルシューティング

**フォントが想定と違う表示**:
- macOS PowerPoint で漢字を1文字選択 → ホーム > フォントで確認
- 「游ゴシック」になってない場合、`F.jpHeader` を別フォント (例: `Hiragino Sans`, `メイリオ`, `BIZ UDPGothic`) に変更

**スライド構造が崩れる**:
- 1スライド = 1回の `pres.addSlide()` 呼び出し
- 各スライドは `pageFooter(slide, pageNo, dark)` で締める
- `dailySlide` / `priorityActionSlide` 関数は内部で `pageFooter` を呼ぶので、外で再度呼ばない

**ページ番号がずれる**:
- `TOTAL` 定数と各 `pageFooter` の番号引数を確認
- `addSlide()` の呼び出し順 = スライドの並び順 = ページ番号

---

## ファイル一覧

このフォルダに置くべき4点セット:
- `00_SYSTEM.md` — デザインシステム
- `01_STRUCTURE.md` — 15枚の構造、各スライド内容、視聴維持率設計
- `02_BUILD_GUIDE.md` — このファイル (使い方)
- `build_report_v5.js` — 実際の build script

---

## 設計の鉄則 (絶対変えない)

1. **全スライド Dark 背景統一** (v5以降)
2. **フォントは Yu Gothic** (Mac/Win 両対応)
3. **PDCA構造** (Intro → Why → Do → Check → Act → Closing)
4. **15枚構成**
5. **率直さ**: 数字を盛らない、モチベ微妙ならそう書く
6. **抽象語禁止**: 「言葉所有」「物理装置」「ハーネス駆動」は使わない、具体動詞で
7. **仮説と確証を分ける**: 「○○できる」じゃなく「○○できそう (仮説)」
