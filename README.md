# 物理の勉強ノート

GitHub Pagesで公開するHTMLとCSSだけの個人サイトです。ビルドやインストールは不要です。

## フォルダー

- index.html：トップページ・ノート一覧。公開の入口として最上位に置きます。
- 0_html/style.css：共通デザイン
- 0_html/about.html：このサイトについて
- 1_pdf/：公開する勉強ノート
- 2_image/mountains.jpg：トップページの写真
- 2_image/hotaruika.jpg：紹介ページの写真
- .nojekyll：Jekyllによる変換を無効化
- server.cjs、package.json：ローカル確認用。公開には不要。

すべて相対パスなので、リポジトリ名を含むGitHub PagesのURLでも動きます。

## ノートの追加

1. PDFを `1_pdf/` に入れます。例：`2026-12-04-mechanics.pdf`。半角英数字とハイフンのファイル名が管理しやすいです。
2. `index.html` の `<div class="empty">…</div>` を消し、同じ場所に次のHTMLを追加します。
3. 2冊目以降はarticle全体を複製して上に追加します。日付、タイトル、メモ、分野、PDFへのリンク2か所を更新します。
4. HTMLとPDFをGitHubにアップロードします。Pagesの更新後に公開されます。

```html
<article class="note-entry">
  <time datetime="2026-12-04">2026.12.04</time>
  <div>
    <h3><a href="1_pdf/2026-12-04-mechanics.pdf">単振動とエネルギー保存則</a></h3>
    <p>ばね振り子の運動方程式と、エネルギー保存について。</p>
    <div class="note-meta">
      <span>力学</span>
      <a href="1_pdf/2026-12-04-mechanics.pdf">PDFを読む</a>
    </div>
  </div>
</article>
```

上のタイトル・日付は記入例です。公開ページには架空のノートやリンクを置いていません。HTML内で & や < を文字として書く場合は &amp;、&lt; にします。

## GitHub Pagesでの公開

1. GitHubでリポジトリを用意し、このフォルダーの中身をアップロードします。index.htmlがリポジトリの最上位に来るようにします。
2. リポジトリの **Settings → Pages** を開きます。
3. **Build and deployment → Source** を **Deploy from a branch** にします。
4. ファイルを置いたブランチ（通常はmain）と **/ (root)** を選び、**Save** を押します。
5. デプロイが完了したら、Pages設定画面に表示されるURLを開きます。

GitHub Pagesは静的なファイルを公開する仕組みです。サイト上のボタンからPDFをサーバーに保存する機能はありません。更新はGitHubへのファイル追加・変更で行います。

以前の試作版でブラウザーに保存したPDFは自動的には公開されません。元のPDFファイルを1_pdfに追加してください。ブラウザー内の既存保存データ自体は削除していません。

公式手順：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 手元で確認

index.htmlをブラウザーで直接開けます。またはNode.jsがある場合、このフォルダーで `npm start` を実行して http://127.0.0.1:4173 を開きます。Node.jsは公開先では不要です。

## デザイン

CSSを変更したときは、index.htmlと0_html/about.htmlのCSS参照URLにある `?v=20261205-1` の版番号も両方更新します。公開後に古いCSSがブラウザーに残ることを防ぐためです。ローカル確認用サーバーはキャッシュを無効にしています。

端末の日本語フォントを使い、外部フォントやJavaScriptを読み込まない構成です。サイト名や紹介文はindex.htmlと0_html/about.html、色や余白は0_html/style.cssで変更できます。写真は追加された元画像を使用しています。
