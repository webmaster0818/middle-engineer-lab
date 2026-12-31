import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "JavaScriptでできることは？できないことも含め、ブラウザとNode.jsで動かした結果で解説【2027年】";
const DESCRIPTION =
  "JavaScriptでできることを、Webページの操作、サーバー、スマートフォンアプリ、業務の自動化などに分けて解説します。同じコードをブラウザとNode.jsで実行し、実行環境によってできることが変わる点も確認しました。";
const URL = "/knowledge/javascript-uses/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "JavaScriptでできることの一覧" },
  { id: "environment", label: "ブラウザとNode.jsでできることの違い" },
  { id: "browser", label: "ブラウザで動く例：合計金額の自動計算" },
  { id: "server", label: "サーバーで動く例：データを返すAPI" },
  { id: "cannot", label: "JavaScriptだけでは難しいこと" },
  { id: "usage", label: "利用率から見た位置付け" },
  { id: "learn", label: "目的別の学習の順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "JavaScriptだけでWebサービスを作れますか？",
    a: "画面はブラウザ、サーバー側はNode.jsで作れるため、プログラムの部分はJavaScriptでそろえられます。ただし、画面の構造と見た目にはHTMLとCSSが必要で、データの保存にはデータベースの知識も必要です。",
  },
  {
    q: "JavaScriptでゲームは作れますか？",
    a: "ブラウザで動くゲームを作れます。図形を描くCanvasや、3Dの描画に使うWebGLという機能がブラウザに用意されています。大規模な3Dゲームでは、UnityやUnreal Engineなどの専用の開発環境が使われます。",
  },
  {
    q: "JavaScriptでAIの開発はできますか？",
    a: "AIのサービスをAPIで呼び出す機能であれば作れます。モデルの学習やデータ分析を中心に行う場合は、関連するライブラリの多いPythonが候補になります。",
  },
  {
    q: "JavaScriptを使うのにインストールは必要ですか？",
    a: "ブラウザで動かす場合は不要です。メモ帳などでHTMLファイルを作り、ブラウザで開けば実行できます。サーバー側やコマンドで動かす場合は、Node.jsをインストールします。",
  },
  {
    q: "JavaScriptとJavaは同じものですか？",
    a: "別の言語です。名前は似ていますが、文法、型の扱い、実行の仕組みが異なります。",
  },
];

export default function JavascriptUsesPage() {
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
          { name: "JavaScriptでできること" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">JavaScriptでできることは？できないことも含め、ブラウザとNode.jsで動かした結果で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】JavaScriptでできること</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>JavaScriptでは、Webページに動きを付けるほか、サーバー側の処理、スマートフォンアプリ、パソコン用のアプリ、ブラウザの拡張機能、Google Workspaceの自動化などができます。ただし、できることは言語だけで決まらず、コードを動かす環境によって変わります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ブラウザでは画面の操作ができますが、パソコン内のファイルを自由に読み書きすることはできません</li>
              <li>・Node.jsではファイルの読み書きやサーバーの作成ができますが、画面を操作する機能はありません</li>
              <li>・2025年の開発者調査では、過去1年にJavaScriptを使った人は66％で、言語の中で最も高い割合でした</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事のコードは、当サイトがChrome 148とNode.js 25.8.0で実行しました。Javaとの違いは<Link href="/knowledge/java-javascript/" className="text-blue-600 hover:underline">JavaとJavaScriptの違い</Link>、型を加えた言語については<Link href="/knowledge/typescript-javascript/" className="text-blue-600 hover:underline">TypeScriptとJavaScriptの違い</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "MDN・Node.js・Electron・React Native・Google for Developersの公式資料",
            "Stack Overflow「2025 Developer Survey」",
            "コードの実行結果は、当サイトが2027年1月1日に確認しました。",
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">JavaScriptでできることの一覧</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分野</th><th className="border border-slate-200 px-3 py-2 text-left">できること</th><th className="border border-slate-200 px-3 py-2 text-left">主な実行環境・道具</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Webページ</td><td className="border border-slate-200 px-3 py-2">入力に応じた表示の更新、地図やグラフの表示、アニメーション</td><td className="border border-slate-200 px-3 py-2"><a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Core/Scripting/What_is_JavaScript" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ブラウザ</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバー</td><td className="border border-slate-200 px-3 py-2">データの受け渡し、ファイルの処理、データベースとの接続</td><td className="border border-slate-200 px-3 py-2"><a href="https://nodejs.org/en/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Node.js</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スマートフォンアプリ</td><td className="border border-slate-200 px-3 py-2">AndroidとiOSのアプリの開発</td><td className="border border-slate-200 px-3 py-2"><a href="https://reactnative.dev/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">React Native</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">パソコン用のアプリ</td><td className="border border-slate-200 px-3 py-2">Windows・macOS・Linuxで動くアプリの開発</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.electronjs.org/ja/docs/latest/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Electron</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務の自動化</td><td className="border border-slate-200 px-3 py-2">Gmail、Googleカレンダー、Googleドライブなどの操作</td><td className="border border-slate-200 px-3 py-2"><a href="https://developers.google.com/apps-script/overview?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Apps Script</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブラウザの拡張機能</td><td className="border border-slate-200 px-3 py-2">閲覧中のページへの機能の追加</td><td className="border border-slate-200 px-3 py-2"><a href="https://developer.chrome.com/docs/extensions/get-started?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Chrome拡張機能</a></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各公式資料の内容を当サイトが整理しました（確認日：2027年1月1日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1つの言語を覚えると、複数の分野に応用できる点がJavaScriptの特徴です。一方、分野ごとに使う道具と作法は異なるため、言語の文法を覚えただけで、すべてを作れるわけではありません。
          </p>
        </section>

        <section id="environment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ブラウザとNode.jsでできることの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ確認用のコードを、ブラウザ（Chrome）とNode.jsの両方で実行しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認した機能</th><th className="border border-slate-200 px-3 py-2 text-left">ブラウザ</th><th className="border border-slate-200 px-3 py-2 text-left">Node.js</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">計算、日付、JSONの処理</td><td className="border border-slate-200 px-3 py-2">できる</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">通信（<code className="bg-slate-100 px-1 rounded text-sm">fetch</code>）</td><td className="border border-slate-200 px-3 py-2">できる</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">画面の要素の操作（<code className="bg-slate-100 px-1 rounded text-sm">document</code>）</td><td className="border border-slate-200 px-3 py-2">できる</td><td className="border border-slate-200 px-3 py-2">できない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">図形の描画（Canvas）</td><td className="border border-slate-200 px-3 py-2">できる</td><td className="border border-slate-200 px-3 py-2">できない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">位置情報の取得機能</td><td className="border border-slate-200 px-3 py-2">ある</td><td className="border border-slate-200 px-3 py-2">ない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ファイルの読み書き（<code className="bg-slate-100 px-1 rounded text-sm">fs</code>）</td><td className="border border-slate-200 px-3 py-2">できない</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバーの作成（<code className="bg-slate-100 px-1 rounded text-sm">http</code>）</td><td className="border border-slate-200 px-3 py-2">できない</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベース（SQLite）の操作</td><td className="border border-slate-200 px-3 py-2">できない</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実行結果（2027年1月1日、Chrome 148.0・Node.js 25.8.0）。いずれも、追加のライブラリを使わず、標準の機能だけで確認しました。位置情報は、機能の有無だけを調べています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ブラウザで<code className="bg-slate-100 px-1 rounded text-sm">fs</code>を使おうとすると、<code className="bg-slate-100 px-1 rounded text-sm">ReferenceError</code>になりました。Webページを開いただけでパソコン内のファイルを読まれないように、ブラウザの機能は制限されています。利用者がファイルを選んだ場合に、その内容を読み取ることは可能です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            つまり、JavaScriptという言語が持つのは、計算や条件分岐などの基本的な機能です。画面の操作やファイルの読み書きは、ブラウザやNode.jsが提供する機能（<a href="https://developer.mozilla.org/ja/docs/Web/API" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">API</a>）によって使えるようになります。
          </p>
        </section>

        <section id="browser" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ブラウザで動く例：合計金額の自動計算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            単価と個数を入力すると、ページを読み込み直さずに合計金額が変わるプログラムです。ファイルを<code className="bg-slate-100 px-1 rounded text-sm">calc.html</code>という名前で保存し、ブラウザで開くと動作します。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`<!DOCTYPE html>
<html lang="ja">
<meta charset="utf-8">
<label>単価 <input id="price" type="number" value="1200"></label>
<label>個数 <input id="qty" type="number" value="3"></label>
<p id="total"></p>
<script>
  const price = document.getElementById("price");
  const qty = document.getElementById("qty");
  const total = document.getElementById("total");

  function update() {
    const sum = Number(price.value) * Number(qty.value);
    total.textContent = \`合計: \${sum.toLocaleString()}円\`;
  }

  price.addEventListener("input", update);
  qty.addEventListener("input", update);
  update();
</script>
</html>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行すると、最初に「合計: 3,600円」と表示され、個数を5に変えると「合計: 6,000円」に変わりました。<code className="bg-slate-100 px-1 rounded text-sm">addEventListener</code>で入力を検知し、<code className="bg-slate-100 px-1 rounded text-sm">textContent</code>で画面の文字を書き換えています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            MDNは、HTMLを構造と意味、CSSを見た目、JavaScriptを動きの担当として、<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Core/Scripting/What_is_JavaScript" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">3つの層に分けて説明</a>しています。入力の確認や、合計金額の表示は、JavaScriptが受け持つ代表的な処理です。
          </p>
        </section>

        <section id="server" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サーバーで動く例：データを返すAPI</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            商品のデータを返す小さなサーバーを、Node.jsの標準機能だけで作成した例です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`const http = require("node:http");

const items = [{ name: "本", price: 1200 }, { name: "ペン", price: 150 }];

http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(items));
}).listen(3000);`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            起動してから<code className="bg-slate-100 px-1 rounded text-sm">http://localhost:3000</code>を開くと、次のデータが返りました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`[{"name":"本","price":1200},{"name":"ペン","price":150}]`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            Node.jsの公式サイトは、Node.jsを、<a href="https://nodejs.org/en/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">拡張性のあるネットワークアプリケーションを作るための、非同期・イベント駆動の実行環境</a>と説明しています。実際の開発では、Expressなどのフレームワークを使い、利用者の確認やエラーの処理を加えます。
          </p>
        </section>

        <section id="cannot" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">JavaScriptだけでは難しいこと</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th><th className="border border-slate-200 px-3 py-2 text-left">対応の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ブラウザの処理だけで不正を防ぐ</td><td className="border border-slate-200 px-3 py-2">ブラウザに送ったコードは、利用者が読んだり書き換えたりできる</td><td className="border border-slate-200 px-3 py-2">金額や権限の確認はサーバーでも行う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">秘密の鍵をブラウザ側で隠す</td><td className="border border-slate-200 px-3 py-2">コードと通信の内容を利用者が確認できる</td><td className="border border-slate-200 px-3 py-2">鍵はサーバーに置き、サーバーから外部のサービスを呼び出す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ほかのWebサイトのデータを自由に読み取る</td><td className="border border-slate-200 px-3 py-2">ブラウザが、許可のない別サイトの応答の読み取りを制限する</td><td className="border border-slate-200 px-3 py-2">公式のAPIを使い、利用条件を確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">負荷の高い計算を高速に行う</td><td className="border border-slate-200 px-3 py-2">専用の計算ライブラリや、C++などの言語が向く場合がある</td><td className="border border-slate-200 px-3 py-2">処理の一部を別の言語に分ける</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            特に、入力内容の確認をブラウザだけで済ませる設計は避ける必要があります。先ほどの合計金額の例でも、注文を受け付ける場合は、サーバー側で単価を取得し、計算し直します。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用率から見た位置付け</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-right">JavaScript</th><th className="border border-slate-200 px-3 py-2 text-right">HTML/CSS</th><th className="border border-slate-200 px-3 py-2 text-right">Python</th><th className="border border-slate-200 px-3 py-2 text-right">TypeScript</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全回答者</td><td className="border border-slate-200 px-3 py-2 text-right">66％</td><td className="border border-slate-200 px-3 py-2 text-right">61.9％</td><td className="border border-slate-200 px-3 py-2 text-right">57.9％</td><td className="border border-slate-200 px-3 py-2 text-right">43.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職業として開発する人</td><td className="border border-slate-200 px-3 py-2 text-right">68.8％</td><td className="border border-slate-200 px-3 py-2 text-right">63％</td><td className="border border-slate-200 px-3 py-2 text-right">54.8％</td><td className="border border-slate-200 px-3 py-2 text-right">48.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学習中の人</td><td className="border border-slate-200 px-3 py-2 text-right">62.8％</td><td className="border border-slate-200 px-3 py-2 text-right">66.6％</td><td className="border border-slate-200 px-3 py-2 text-right">71.8％</td><td className="border border-slate-200 px-3 py-2 text-right">31.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Stack Overflowの2025年開発者調査</a>より（確認日：2027年1月1日）。過去1年に本格的に使った言語を、複数回答で尋ねた結果です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習中の人ではPythonの割合が高く、職業として開発する人ではJavaScriptが上回りました。また、TypeScriptの割合は、学習中の人の31.9％に対し、職業として開発する人では48.8％です。仕事で使うことを目指す場合は、JavaScriptの基礎のあとにTypeScriptへ進む流れが考えられます。この調査は世界の開発者を対象としたもので、日本の求人の割合を示すものではありません。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">目的別の学習の順番</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-left">学ぶ順番</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Webの画面を作る仕事に就く</td><td className="border border-slate-200 px-3 py-2">HTML・CSS → JavaScript → TypeScript → Reactなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバー側の開発も担当する</td><td className="border border-slate-200 px-3 py-2">JavaScript → Node.js → データベース → 認証とセキュリティ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事務作業を自動化する</td><td className="border border-slate-200 px-3 py-2">JavaScriptの基礎 → Google Apps Script</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スマートフォンアプリを作る</td><td className="border border-slate-200 px-3 py-2">JavaScript → React → React Native</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            作るものを先に決めると、必要な範囲を絞れます。文法を一通り覚えてから作り始めるよりも、合計金額の計算のような小さな部品を作り、機能を増やす方法が続けやすいといえます。仕事としての進み方は<Link href="/skill/frontend/" className="text-blue-600 hover:underline">フロントエンドエンジニアの転職ガイド</Link>と<Link href="/skill/nodejs/" className="text-blue-600 hover:underline">Node.jsエンジニアの転職ガイド</Link>で説明しています。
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
            <li>MDN「JavaScript とは」：<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Core/Scripting/What_is_JavaScript" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Learn_web_development/Core/Scripting/What_is_JavaScript</a></li>
            <li>MDN「Web API」：<a href="https://developer.mozilla.org/ja/docs/Web/API" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/API</a></li>
            <li>Node.js公式「About Node.js」：<a href="https://nodejs.org/en/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nodejs.org/en/about</a></li>
            <li>Electron公式「はじめに」：<a href="https://www.electronjs.org/ja/docs/latest/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.electronjs.org/ja/docs/latest/</a></li>
            <li>React Native公式サイト：<a href="https://reactnative.dev/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://reactnative.dev/</a></li>
            <li>Google「Google Apps Script の概要」：<a href="https://developers.google.com/apps-script/overview?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/apps-script/overview?hl=ja</a></li>
            <li>Chrome for Developers「拡張機能のスタートガイド」：<a href="https://developer.chrome.com/docs/extensions/get-started?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.chrome.com/docs/extensions/get-started?hl=ja</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "TypeScriptとJavaScriptの違い", href: "/knowledge/typescript-javascript/" },
              { name: "PHPとJavaScriptの違い", href: "/knowledge/php-javascript/" },
              { name: "Reactとは", href: "/knowledge/react/" },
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
