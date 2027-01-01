import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "jQueryでできることは？5つの機能とJavaScriptだけで書く場合の違いを、動作結果で比較【2027年】";
const DESCRIPTION =
  "jQueryでできることを、要素の変更、クリックの処理、絞り込み、通信、アニメーションの5つに分けて説明します。jQuery 4.1.0とJavaScriptだけの書き方を同じページで実行し、結果の違いと、今から学ぶ必要性を整理します。";
const URL = "/knowledge/jquery-uses/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "jQueryの主な5つの機能" },
  { id: "compare", label: "同じ処理を、JavaScriptだけで書いて比較" },
  { id: "behavior", label: "結果が異なった2つの場面" },
  { id: "versions", label: "jQueryの最新版と、古い版からの変更点" },
  { id: "usage", label: "jQueryは今も使われているか" },
  { id: "cannot", label: "jQueryに向いていないこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "jQueryとJavaScriptの違いは何ですか？",
    a: "JavaScriptはプログラミング言語で、jQueryはJavaScriptで書かれたライブラリです。jQueryを使ったコードも、JavaScriptとして実行されます。",
  },
  {
    q: "jQueryはもう使わないほうがよいですか？",
    a: "既存のサイトで問題なく動いている場合、急いで取り除く必要があるとは限りません。新しく作る場合は、標準のJavaScriptだけで書けるかを先に確認することをおすすめします。",
  },
  {
    q: "jQueryは無料で使えますか？",
    a: "無料で利用できます。MITライセンスで公開されており、商用のサイトでも使えます。ファイルに含まれる著作権の表示は残す必要があります。",
  },
  {
    q: "jQueryとReactは一緒に使えますか？",
    a: "技術的には可能ですが、同じ要素を両方から変更すると、表示が食い違う原因になります。Reactが管理する部分は、Reactだけで変更するのが基本です。",
  },
];

export default function JqueryUsesPage() {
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
          { name: "jQueryでできること" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">jQueryでできることは？5つの機能とJavaScriptだけで書く場合の違いを、動作結果で比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】jQueryでできること</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>jQueryは、Webページの要素の変更、クリックなどの処理、サーバーとの通信、アニメーションを、短い書き方で実現するJavaScriptのライブラリです。現在は、同じ処理の多くをJavaScriptだけでも書けます。既存サイトの保守では、引き続き読み書きする力が役立ちます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトで4つの処理を両方の書き方で実行し、画面の結果は同じになりました</li>
              <li>・対象の要素がない場合と、通信が404だった場合の動作は異なりました</li>
              <li>・最新版は4.1.0です（2027年1月1日時点）。全Webサイトの61.0％で使われています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            JavaScriptそのものの用途は<Link href="/knowledge/javascript-uses/" className="text-blue-600 hover:underline">JavaScriptでできること</Link>で説明しています。本記事では、jQueryを使うと何が短く書けるか、使わない場合とどこが違うかを説明します。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "jQuery公式サイト・公式ブログ（2027年1月1日確認）、MDN Web Docs",
            "W3Techs、Stack Overflow Developer Survey 2025",
            "動作の比較とファイルの大きさは、当サイトがChrome 148・jQuery 4.1.0で2027年1月1日に確認",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">jQueryの主な5つの機能</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">機能と使用例</th><th className="border border-slate-200 px-3 py-2 text-left">jQueryの書き方の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><strong>要素の選択と変更</strong>：文字、クラス、見た目の変更</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">$('.item').addClass('on')</code></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><strong>操作への反応</strong>：クリックや入力に応じた処理</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">$('#list').on('click', '.item', f)</code></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><strong>要素の追加・削除</strong>：一覧に行を加える</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">$('#list').append('&lt;li&gt;追加&lt;/li&gt;')</code></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><strong>サーバーとの通信</strong>：ページを移動せずにデータを取得する</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">$.getJSON('/items.json')</code></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><strong>アニメーション</strong>：要素をゆっくり表示する・隠す</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">$('#menu').slideToggle()</code></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://jquery.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式サイト</a>は、HTMLの操作、イベント処理、アニメーション、通信（Ajax）を簡単にするライブラリと説明しています。使うには、HTMLの中で次のように読み込みます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`<script src="https://code.jquery.com/jquery-4.1.0.min.js"></script>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            外部のサーバーから読み込む場合は、改ざんを検知するための属性（integrity）も付けると安全性が高まります。この属性を含む読み込み用のタグは、<a href="https://jquery.com/download/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式のダウンロードページ</a>から案内されています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ処理を、JavaScriptだけで書いて比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            3つの果物の名前が並ぶページを用意し、jQuery 4.1.0と、JavaScriptだけの書き方で、同じ処理を実行しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">処理</th><th className="border border-slate-200 px-3 py-2 text-left">jQuery</th><th className="border border-slate-200 px-3 py-2 text-left">JavaScriptだけ</th><th className="border border-slate-200 px-3 py-2 text-left">結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全項目にクラスを付ける</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">$('.item').addClass('on')</code></td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">querySelectorAll('.item')</code>で取得し、1つずつ<code className="bg-slate-100 px-1 rounded text-sm">classList.add('on')</code></td><td className="border border-slate-200 px-3 py-2">同じ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">後から追加した項目のクリックにも反応する</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">on('click', '.item', f)</code></td><td className="border border-slate-200 px-3 py-2">一覧に<code className="bg-slate-100 px-1 rounded text-sm">addEventListener</code>を付け、<code className="bg-slate-100 px-1 rounded text-sm">closest('.item')</code>で判定</td><td className="border border-slate-200 px-3 py-2">同じ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入力した文字で絞り込む</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">each</code>と<code className="bg-slate-100 px-1 rounded text-sm">toggle(条件)</code></td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">forEach</code>と<code className="bg-slate-100 px-1 rounded text-sm">style.display</code></td><td className="border border-slate-200 px-3 py-2">同じ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JSONを取得して一覧に加える</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">$.getJSON(url)</code></td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">fetch(url)</code>と<code className="bg-slate-100 px-1 rounded text-sm">json()</code></td><td className="border border-slate-200 px-3 py-2">同じ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトがChrome 148で2027年1月1日に実行し、処理後の一覧の内容を比較しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            複数の要素を選ぶ<a href="https://developer.mozilla.org/ja/docs/Web/API/Document/querySelectorAll" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">querySelectorAll</a>や、通信を行う<a href="https://developer.mozilla.org/ja/docs/Web/API/Fetch_API" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">fetch</a>など、以前はjQueryを使う理由になっていた機能が、ブラウザに標準で備わっています。
          </p>
        </section>

        <section id="behavior" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">結果が異なった2つの場面</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">場面</th><th className="border border-slate-200 px-3 py-2 text-left">jQuery 4.1.0</th><th className="border border-slate-200 px-3 py-2 text-left">JavaScriptだけ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">指定した要素がページにない</td><td className="border border-slate-200 px-3 py-2">何も起こらず、エラーも出ません</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">querySelector</code>で1つ取得する書き方では、エラーになり、その後の処理が止まります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">通信先が404を返した</td><td className="border border-slate-200 px-3 py-2">失敗として扱われます</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">fetch</code>は成功として扱い、<code className="bg-slate-100 px-1 rounded text-sm">ok</code>が<code className="bg-slate-100 px-1 rounded text-sm">false</code>になります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            1つ目の違いは、使い方によって長所にも短所にもなります。jQueryでは要素がないページでも処理が止まりませんが、要素名の書き間違いに気づきにくくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つ目は、jQueryから書き換えるときに見落としやすい点です。<code className="bg-slate-100 px-1 rounded text-sm">fetch</code>では、次のように自分で確認する必要があります。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`const res = await fetch('/items.json');
if (!res.ok) throw new Error('取得に失敗しました: ' + res.status);
const items = await res.json();`}</code></pre>
        </section>

        <section id="versions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">jQueryの最新版と、古い版からの変更点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            jQuery 4.0.0は、2026年1月に<a href="https://blog.jquery.com/2026/01/17/jquery-4-0-0/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公開</a>されました。大きな番号の更新は約10年ぶりです。その後、<a href="https://blog.jquery.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">4.1.0と3.8.0</a>が公開され、3系は今後、重大なセキュリティ問題と不具合の修正だけになると案内されています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">対応するブラウザ</td><td className="border border-slate-200 px-3 py-2"><a href="https://jquery.com/browser-support/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Chrome・Edge・Firefox・Safariの新しい版と、Internet Explorer 11</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">削除された機能</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">jQuery.trim</code>・<code className="bg-slate-100 px-1 rounded text-sm">jQuery.isArray</code>・<code className="bg-slate-100 px-1 rounded text-sm">jQuery.parseJSON</code>など。JavaScriptの標準機能で置き換えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">軽量版（slim）</td><td className="border border-slate-200 px-3 py-2">通信とアニメーションなどを除いた版です。該当する機能は使えません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの確認でも、4.1.0では<code className="bg-slate-100 px-1 rounded text-sm">$.trim</code>と<code className="bg-slate-100 px-1 rounded text-sm">$.isArray</code>が存在しませんでした。古いプラグインがこれらを使っている場合は、エラーの原因になります。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">ファイル（4.1.0・圧縮版）</th><th className="border border-slate-200 px-2 py-2 text-right">大きさ</th><th className="border border-slate-200 px-2 py-2 text-right">転送時の目安（gzip）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">通常版</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">78,965バイト</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">27,633バイト</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">軽量版（slim）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">56,030バイト</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">19,460バイト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">npmで配布されているファイルを当サイトで測定しました。gzipは最高の圧縮の設定です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            更新するときは、<a href="https://jquery.com/upgrade-guide/4.0/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の移行ガイド</a>と、変更が必要な箇所を知らせる公式の補助ツール「jQuery Migrate」を利用できます。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">jQueryは今も使われているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://w3techs.com/technologies/details/js-jquery" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">W3Techsの調査</a>（2027年1月1日）では、jQueryを使うサイトは全Webサイトの61.0％でした。そのうち、3系が79.4％、1系が16.5％、2系が4.1％です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、Stack Overflowの<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025年の開発者調査</a>で、jQueryを使ったと答えた人は23.4％で、Reactの44.7％を下回りました。2つの調査は対象が異なるため直接は比べられませんが、既存のサイトに多く残る一方、開発者の利用はReactより少ないことがうかがえます。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">おすすめの学び方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">これからWeb開発を学ぶ</td><td className="border border-slate-200 px-3 py-2">JavaScriptの基本を先に学びます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">既存サイトの保守を担当する</td><td className="border border-slate-200 px-3 py-2">JavaScriptに加えて、jQueryの選択・イベント・通信を学びます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">画面の状態が複雑なアプリを作る</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/react/" className="text-blue-600 hover:underline">React</Link>などの利用を検討します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">学び方は当サイトの整理です。</p>
        </section>

        <section id="cannot" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">jQueryに向いていないこと</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>サーバー側の処理や、データベースへの保存。jQueryはブラウザの画面を扱うライブラリです</li>
            <li>多くの画面と状態を持つアプリの構成管理。表示とデータの対応を、自分で管理する必要があります</li>
            <li>標準の機能だけで足りる小さな処理。ライブラリの読み込みが増えます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ライブラリとフレームワークの役割の違いは<Link href="/knowledge/framework/" className="text-blue-600 hover:underline">フレームワークとは</Link>、1つのページで画面を切り替える仕組みは<Link href="/knowledge/spa/" className="text-blue-600 hover:underline">SPAとは</Link>で説明しています。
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
            <li>jQuery公式サイト：<a href="https://jquery.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jquery.com/</a></li>
            <li>jQuery「Download」：<a href="https://jquery.com/download/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jquery.com/download/</a></li>
            <li>jQuery「Browser Support」：<a href="https://jquery.com/browser-support/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jquery.com/browser-support/</a></li>
            <li>jQuery Blog「jQuery 4.0.0」：<a href="https://blog.jquery.com/2026/01/17/jquery-4-0-0/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://blog.jquery.com/2026/01/17/jquery-4-0-0/</a></li>
            <li>jQuery Blog「jQuery 4.1.0 and 3.8.0 Released」：<a href="https://blog.jquery.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://blog.jquery.com/</a></li>
            <li>jQuery「4.0 Upgrade Guide」：<a href="https://jquery.com/upgrade-guide/4.0/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jquery.com/upgrade-guide/4.0/</a></li>
            <li>MDN「フェッチ API」：<a href="https://developer.mozilla.org/ja/docs/Web/API/Fetch_API" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/API/Fetch_API</a></li>
            <li>MDN「querySelectorAll()」：<a href="https://developer.mozilla.org/ja/docs/Web/API/Document/querySelectorAll" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/API/Document/querySelectorAll</a></li>
            <li>W3Techs「jQuery」：<a href="https://w3techs.com/technologies/details/js-jquery" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://w3techs.com/technologies/details/js-jquery</a></li>
            <li>Stack Overflow Developer Survey 2025：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "JavaScriptでできること", href: "/knowledge/javascript-uses/" },
              { name: "Reactとは", href: "/knowledge/react/" },
              { name: "ライブラリとは", href: "/knowledge/library/" },
              { name: "フレームワークとは", href: "/knowledge/framework/" },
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
