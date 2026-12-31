import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "PHPとHTMLの違い｜書き方と動く場所、拡張子を間違えたときの表示を実際に確認【2027年】";
const DESCRIPTION =
  "PHPとHTMLの違いを、役割、動く場所、ファイルの扱いから解説します。PHPのコードを含むページを実行した結果と、.htmlのまま開いた場合の表示を実際に確認し、組み合わせ方、安全な書き方、学ぶ順番も紹介します。";
const URL = "/knowledge/php-html-difference/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "PHPとHTMLの比較表" },
  { id: "example", label: "同じページをPHPとHTMLで見比べる" },
  { id: "extension", label: "PHPのコードを.htmlで開くとどうなるか" },
  { id: "security", label: "入力された内容をHTMLに出すときの注意" },
  { id: "choose", label: "HTMLだけで十分な場合と、PHPが必要な場合" },
  { id: "learn", label: "学ぶ順番と仕事での使われ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "HTMLとPHPは、どちらを先に学ぶべきですか？",
    a: "HTMLを先に学ぶことをおすすめします。PHPはHTMLを作り出す用途で使うことが多く、出力するHTMLが分からないと、結果の誤りに気付きにくいためです。",
  },
  {
    q: "PHPのファイルにHTMLだけを書いてもよいですか？",
    a: "問題ありません。PHPの開始の印がない部分は、そのまま出力されます。後からPHPの処理を加えることもできます。",
  },
  {
    q: "HTMLはプログラミング言語ですか？",
    a: "一般に、プログラミング言語ではなくマークアップ言語に分類されます。計算や条件分岐の機能はなく、文書の構造と意味を表すための言語です。",
  },
  {
    q: "ブラウザでPHPのコードを見ることはできますか？",
    a: "通常は見られません。PHPの公式マニュアルも、利用者は結果を受け取るだけで、元のコードを知ることはできないと説明しています。ただし、サーバーの設定を誤ると、コードがそのまま送られる場合があります。",
  },
  {
    q: "PHPを使わずに、内容が変わるページを作れますか？",
    a: "作れます。ブラウザ側ではJavaScript、サーバー側ではPython、Ruby、Java、Node.jsなどを使えます。",
  },
];

export default function PhpHtmlDifferencePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url={URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "PHPとHTMLの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">PHPとHTMLの違い：書き方と動く場所、拡張子を間違えたときの表示を実際に確認</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】PHPとHTMLの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>HTMLは、見出しや段落、リンクなど、Webページの構造を表す言語です。PHPは、サーバーで処理を行い、その結果としてHTMLなどを作り出すプログラミング言語です。ブラウザが受け取るのは、PHPのコードではなく、PHPが作ったHTMLです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・HTMLだけのページは、誰が開いても同じ内容です。PHPを使うと、データや時刻に応じて内容を変えられます</li>
              <li>・PHPはHTMLの中に書けますが、ファイルをサーバーのPHPで処理する必要があります</li>
              <li>・PHPのコードを<code className="bg-slate-100 px-1 rounded text-sm">.html</code>のファイルに書いてブラウザで開くと、エラーは出ず、内容が欠けて表示されました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事のコードは、当サイトがPHP 8.5.10で実行し、Chrome 148で表示を確認しました。PHPの文法は<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>、JavaScriptとの比較は<Link href="/knowledge/php-javascript/" className="text-blue-600 hover:underline">PHPとJavaScriptの違い</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "PHP公式マニュアル、MDN、HTML Living Standard（WHATWG）",
            "コードの実行結果と表示は、当サイトが2027年1月1日に確認しました。",
          ]}
        />

        <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-800 mb-3 text-sm">目次</p>
          <ol className="space-y-2 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PHPとHTMLの比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">HTML</th><th className="border border-slate-200 px-3 py-2 text-left">PHP</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">種類</td><td className="border border-slate-200 px-3 py-2">マークアップ言語</td><td className="border border-slate-200 px-3 py-2">プログラミング言語（スクリプト言語）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">役割</td><td className="border border-slate-200 px-3 py-2">ページの構造と意味を表す</td><td className="border border-slate-200 px-3 py-2">データの処理、HTMLなどの作成</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">処理する場所</td><td className="border border-slate-200 px-3 py-2">ブラウザ</td><td className="border border-slate-200 px-3 py-2">サーバー（コマンドでも実行できる）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計算・条件分岐・繰り返し</td><td className="border border-slate-200 px-3 py-2">できない</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベースとの接続</td><td className="border border-slate-200 px-3 py-2">できない</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">必要なもの</td><td className="border border-slate-200 px-3 py-2">ブラウザ</td><td className="border border-slate-200 px-3 py-2">PHPの実行環境とWebサーバー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な拡張子</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">.html</code></td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">.php</code></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用者がコードを見られるか</td><td className="border border-slate-200 px-3 py-2">見られる</td><td className="border border-slate-200 px-3 py-2">通常は見られない（結果だけが届く）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://developer.mozilla.org/ja/docs/Web/HTML" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MDN</a>と<a href="https://www.php.net/manual/ja/introduction.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">PHP公式マニュアル</a>をもとに、当サイトが整理しました（確認日：2027年1月1日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つは、どちらかを選ぶ関係ではなく、組み合わせて使う関係です。PHPで作られたWebサイトでも、ブラウザに表示される部分にはHTMLが使われています。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じページをPHPとHTMLで見比べる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            商品のデータから一覧のページを作るPHPの例です。HTMLの中に、<code className="bg-slate-100 px-1 rounded text-sm">&lt;?php</code>と<code className="bg-slate-100 px-1 rounded text-sm">?&gt;</code>で囲んだPHPのコードを書いています。<code className="bg-slate-100 px-1 rounded text-sm">&lt;?= ... ?&gt;</code>は、値を表示するための短い書き方です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`<?php
$items = [
    ["name" => "本", "price" => 1200],
    ["name" => "ペン", "price" => 150],
    ["name" => "机", "price" => 9800],
];
?>
<!DOCTYPE html>
<html lang="ja">
<meta charset="utf-8">
<title>商品一覧</title>
<h1>商品一覧</h1>
<ul>
<?php foreach ($items as $item): ?>
  <li><?= htmlspecialchars($item["name"]) ?>：<?= number_format($item["price"]) ?>円</li>
<?php endforeach; ?>
</ul>
</html>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            PHPで処理すると、次のHTMLになりました。ブラウザに届くのは、この結果だけです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`<!DOCTYPE html>
<html lang="ja">
<meta charset="utf-8">
<title>商品一覧</title>
<h1>商品一覧</h1>
<ul>
  <li>本：1,200円</li>
  <li>ペン：150円</li>
  <li>机：9,800円</li>
</ul>
</html>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            商品を追加する場合、HTMLだけで作ったページでは、<code className="bg-slate-100 px-1 rounded text-sm">&lt;li&gt;</code>の行を手作業で増やします。PHPでは、データを1件増やせば行が増えます。データの部分をデータベースに置き換えると、管理画面から商品を追加するWebサイトに発展させられます。
          </p>
        </section>

        <section id="extension" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PHPのコードを.htmlで開くとどうなるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            初心者がつまずきやすいのが、ファイルの拡張子と開き方です。PHPのコードを含む内容を<code className="bg-slate-100 px-1 rounded text-sm">.html</code>として保存し、PHPで処理せずにブラウザで開きました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ファイルに書いた内容</th><th className="border border-slate-200 px-3 py-2 text-left">PHPで処理した場合</th><th className="border border-slate-200 px-3 py-2 text-left"><code className="bg-slate-100 px-1 rounded text-sm">.html</code>のまま開いた場合の表示</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">今日は&lt;?php echo date("Y年n月j日"); ?&gt;です</code></td><td className="border border-slate-200 px-3 py-2">今日は2026年12月31日です</td><td className="border border-slate-200 px-3 py-2">今日はです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">在庫：&lt;?php if ($n &gt; 0) &#123; echo "あり"; &#125; ?&gt;</code></td><td className="border border-slate-200 px-3 py-2">条件に応じて「あり」と表示</td><td className="border border-slate-200 px-3 py-2">在庫： 0) &#123; echo "あり"; &#125; ?&gt;</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実行結果（2027年1月1日、Chrome 148.0・PHP 8.5.10）。1行目のPHPは、時刻の設定が協定世界時（UTC）だったため、日本時間より前の日付になりました。2行目は、<code className="bg-slate-100 px-1 rounded text-sm">.html</code>で開いた表示だけを確認しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1行目では、PHPの部分が消え、エラーも表示されませんでした。<a href="https://html.spec.whatwg.org/multipage/parsing.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">HTMLの仕様</a>では、<code className="bg-slate-100 px-1 rounded text-sm">&lt;?</code>で始まる部分はコメントとして扱われます。コメントは最初の<code className="bg-slate-100 px-1 rounded text-sm">&gt;</code>で終わるため、2行目のように途中で<code className="bg-slate-100 px-1 rounded text-sm">&gt;</code>を使うコードでは、続きが画面に表示されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            何も表示されない場合や、コードの一部が見える場合は、次の点を確認してください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>拡張子が<code className="bg-slate-100 px-1 rounded text-sm">.php</code>になっているか</li>
            <li>ファイルをダブルクリックせず、<code className="bg-slate-100 px-1 rounded text-sm">http://localhost/</code>などのサーバー経由で開いているか</li>
            <li>WebサーバーでPHPが有効になっているか</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            <code className="bg-slate-100 px-1 rounded text-sm">date</code>の例のように、サーバーの時刻の設定も結果に影響します。日本の日付を表示する場合は、<code className="bg-slate-100 px-1 rounded text-sm">date_default_timezone_set("Asia/Tokyo")</code>などで時間帯を指定します。手元で試す環境は<Link href="/knowledge/xampp/" className="text-blue-600 hover:underline">XAMPPとは</Link>で紹介しています。
          </p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入力された内容をHTMLに出すときの注意</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PHPで受け取った文字をそのままHTMLに出力すると、文字の中のタグがページの一部として動きます。名前の欄に、ページのタイトルを書き換えるスクリプトを入れた場合を想定して、表示を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">出力の方法</th><th className="border border-slate-200 px-3 py-2 text-left">ブラウザでの結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">そのまま出力：<code className="bg-slate-100 px-1 rounded text-sm">&lt;?= $name ?&gt;</code></td><td className="border border-slate-200 px-3 py-2">スクリプトが実行され、ページのタイトルが書き換わった</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">変換して出力：<code className="bg-slate-100 px-1 rounded text-sm">&lt;?= htmlspecialchars($name) ?&gt;</code></td><td className="border border-slate-200 px-3 py-2">入力した文字がそのまま表示され、スクリプトは実行されなかった</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実行結果（2027年1月1日、手元の環境で確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.php.net/manual/ja/function.htmlspecialchars.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">htmlspecialchars</a>は、<code className="bg-slate-100 px-1 rounded text-sm">&lt;</code>や<code className="bg-slate-100 px-1 rounded text-sm">&gt;</code>など、HTMLで特別な意味を持つ文字を、表示用の表現に変換する関数です。利用者が入力した内容や、データベースから取り出した文字を本文に出すときは、出力する直前に変換します。HTMLだけを扱っていたときには意識しにくい、PHPを使う場合の重要な注意点です。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">HTMLだけで十分な場合と、PHPが必要な場合</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">作りたいもの</th><th className="border border-slate-200 px-3 py-2 text-left">HTMLだけ</th><th className="border border-slate-200 px-3 py-2 text-left">PHPなどサーバー側の処理</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">会社案内、個人の紹介ページ</td><td className="border border-slate-200 px-3 py-2">作れる</td><td className="border border-slate-200 px-3 py-2">必須ではない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">お問い合わせフォーム</td><td className="border border-slate-200 px-3 py-2">入力欄は作れる</td><td className="border border-slate-200 px-3 py-2">内容の送信・保存に必要（外部のサービスでも代用できる）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">商品の検索、在庫の表示</td><td className="border border-slate-200 px-3 py-2">難しい</td><td className="border border-slate-200 px-3 py-2">必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会員登録、ログイン</td><td className="border border-slate-200 px-3 py-2">作れない</td><td className="border border-slate-200 px-3 py-2">必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブログの更新機能</td><td className="border border-slate-200 px-3 py-2">手作業で更新する</td><td className="border border-slate-200 px-3 py-2">WordPressなどで使われている</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            更新が少ないページは、HTMLだけで作ると管理が簡単です。サーバー側の処理は、PHP以外の言語でも作れます。候補の比較は<Link href="/knowledge/webapp-languages/" className="text-blue-600 hover:underline">Webアプリの開発言語</Link>で扱っています。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学ぶ順番と仕事での使われ方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>HTMLで、見出し、段落、リンク、フォームを書けるようにする</li>
            <li>CSSで、見た目を整える</li>
            <li>PHPの変数、条件分岐、繰り返しを学ぶ</li>
            <li>フォームの内容をPHPで受け取り、変換して表示する</li>
            <li>データベースと接続し、登録と一覧の機能を作る</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            PHPはHTMLを作り出すために使うことが多いため、HTMLを先に学ぶと理解しやすくなります。学習を始める場合は、<a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">サポートが続いている版</a>を選びます。2027年1月1日時点では8.3から8.6が掲載されており、このうち8.3と8.4は、重大なセキュリティの問題だけに対応する期間に入っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事では、HTMLとCSSの知識はWebデザイナーやフロントエンドの担当者、PHPはサーバー側の開発者に求められる場面が多くなります。PHPの求人の探し方は<Link href="/skill/php/" className="text-blue-600 hover:underline">PHPエンジニアの転職ガイド</Link>、Web制作の仕事は<Link href="/knowledge/web-designer/" className="text-blue-600 hover:underline">Webデザイナーとは</Link>をご覧ください。
          </p>
        </section>

        <section id="faq" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-slate-200 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-3 bg-slate-50 hover:bg-slate-100 transition-colors font-medium text-sm text-slate-800">
                  <span>Q. {faq.q}</span>
                  <span className="ml-4 text-slate-400 group-open:rotate-180 transition-transform">&#9662;</span>
                </summary>
                <div className="px-5 py-3 text-sm text-slate-600 leading-relaxed">A. {faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section id="sources" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月1日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>PHP公式マニュアル「はじめに」：<a href="https://www.php.net/manual/ja/introduction.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/manual/ja/introduction.php</a></li>
            <li>PHP公式マニュアル「HTML からの脱出」：<a href="https://www.php.net/manual/ja/language.basic-syntax.phpmode.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/manual/ja/language.basic-syntax.phpmode.php</a></li>
            <li>PHP公式マニュアル「htmlspecialchars」：<a href="https://www.php.net/manual/ja/function.htmlspecialchars.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/manual/ja/function.htmlspecialchars.php</a></li>
            <li>PHP公式「Supported Versions」：<a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/supported-versions.php</a></li>
            <li>MDN「HTML: ハイパーテキストマークアップ言語」：<a href="https://developer.mozilla.org/ja/docs/Web/HTML" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/HTML</a></li>
            <li>WHATWG「HTML Living Standard：Parsing HTML documents」：<a href="https://html.spec.whatwg.org/multipage/parsing.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://html.spec.whatwg.org/multipage/parsing.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "PHPの基礎", href: "/knowledge/php-basics/" },
              { name: "PHPとJavaScriptの違い", href: "/knowledge/php-javascript/" },
              { name: "XAMPPとは", href: "/knowledge/xampp/" },
              { name: "Webサイトの作り方", href: "/knowledge/website-howto/" },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
                {item.name} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
