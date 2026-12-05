# LaTeX清書版

ホールバー測定の清書は、原本の導出順と式番号(1)〜(12)を保ち、配線図を原PDFから読み込みます。原本は変更しません。修正内容は清書版の末尾に記載しています。

LuaLaTeX、luatexja-fontspec、amsmath、amssymb、graphicx、TikZ、hyperref、Yu Minchoフォントを使用します。このフォルダーで次を2回実行すると、1_pdfに清書版が生成されます。

```powershell
lualatex --interaction=nonstopmode --halt-on-error '--output-directory=../1_pdf' '--jobname=20261205_HallBar_measurements_typeset' 20261205_HallBar_measurements.tex
```

原PDFは `../1_pdf/20261205_HallBar_measurements.pdf` に必要です。別の環境では日本語フォント指定をインストール済みのものに変更してください。
