import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SPA（シングルページアプリケーション）とは？動くコードで確認する仕組みとSSR・SSGとの違い【2026年】";
const DESCRIPTION =
  "SPAは、最初に1つのWebページだけを読み込み、以降はJavaScriptで本文を差し替えるWebアプリの作り方です。26行のコードを動かして通信回数と404エラーを確認し、SSR・SSGとの違いと向き不向きを整理します。";
const URL = "/knowledge/spa/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "SPAと従来のWebサイト（MPA）の違い" },
  { id: "code", label: "動くコードで確認するSPAの仕組み" },
  { id: "pros-cons", label: "SPAのメリットとデメリット" },
  { id: "ssr", label: "SSR・SSGとの違いと選び方" },
  { id: "frameworks", label: "SPA開発に使われるフレームワークと利用率" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SPAは何の略ですか？",
    a: "Single Page Application（シングルページアプリケーション）の略です。1つのHTMLだけを読み込み、JavaScriptで本文を差し替えるWebアプリの作り方を指します。",
  },
  {
    q: "SPAとMPAの違いは何ですか？",
    a: "SPAは1つのHTMLの本文をJavaScriptで差し替え、MPAは画面ごとに新しいHTMLをサーバーから読み込みます。操作の多い画面にはSPA、読むことが中心のページにはMPAが向いています。",
  },
  {
    q: "SPAは検索エンジンに不利ですか？",
    a: "GoogleはJavaScriptで作られたページも処理しますが、内容の表示にJavaScriptの実行が必要です。検索からの流入が重要なページでは、SSRやSSGで最初のHTMLに本文を含める方法が案内されています。",
  },
  {
    q: "SPAで再読み込みすると404になるのはなぜですか？",
    a: "画面のURLがJavaScriptで書き換えられたもので、サーバーに該当するファイルがないためです。存在しないパスへの要求にもindex.htmlを返すようサーバーを設定すると表示できます。",
  },
  {
    q: "ReactとSPAの違いは何ですか？",
    a: "SPAはWebアプリの作り方、Reactは画面を作るためのライブラリです。Reactを使ってSPAを作れますが、SSRやSSGの構成でも使われます。",
  },
];

export default function SpaPage() {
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
          { name: "SPAとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">SPA（シングルページアプリケーション）とは？仕組みを動くコードで確認</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SPA（シングルページアプリケーション）とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SPAは、最初に1つのHTMLだけを読み込み、画面が変わるときはJavaScriptで本文だけを差し替えるWebアプリの作り方です。ページ全体を読み直さないため、画面の切り替えが滑らかになります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトの動作確認では、画面を切り替えたときのサーバーへの通信は0回でした</li>
              <li>・最初に届くHTMLの本文は空で、JavaScriptの実行後に表示されます。検索エンジンへの対応や初回表示の速さに注意が必要です</li>
              <li>・代表的なライブラリ・フレームワークは、React・Angular・Vue.jsです</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            SPAは、Single Page Application（シングルページアプリケーション）の略です。地図・メール・業務用の管理画面など、同じ画面で操作を続けるWebアプリでよく使われます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、公式資料で定義を確かめたうえで、ライブラリを使わない小さなSPAを実際に動かし、長所と短所がどこから生じるかを確認しました。画面側の仕事の全体像は<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "MDN Web Docs（SPA・History API）",
            "Google 検索セントラル（JavaScript SEO の基本）",
            "web.dev・Vue.js・React 各公式",
            "Stack Overflow 2025 Developer Survey",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SPAと従来のWebサイト（MPA）の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MDNは、SPAを「1つのWeb文書だけを読み込み、別の内容を表示するときは、FetchなどのJavaScript APIを使ってその文書の本文を更新するWebアプリの実装」と定義しています。これに対し、画面ごとに別のHTMLを読み込む従来の作り方は、MPA（マルチページアプリケーション）と呼ばれます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">SPA</th><th className="border border-slate-200 px-3 py-2 text-left">MPA（従来の作り方）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">画面の切り替え</td><td className="border border-slate-200 px-3 py-2">JavaScriptが本文だけを差し替える</td><td className="border border-slate-200 px-3 py-2">サーバーから新しいHTMLを読み込む</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最初に届くHTML</td><td className="border border-slate-200 px-3 py-2">本文が空、または最小限の場合が多い</td><td className="border border-slate-200 px-3 py-2">本文が入っている</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">URLの変更</td><td className="border border-slate-200 px-3 py-2">History APIで書き換える</td><td className="border border-slate-200 px-3 py-2">ページの移動で変わる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバーの役割</td><td className="border border-slate-200 px-3 py-2">主にデータ（API）を返す</td><td className="border border-slate-200 px-3 py-2">HTMLを作って返す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">向いている用途</td><td className="border border-slate-200 px-3 py-2">管理画面・地図・チャットなど操作の多い画面</td><td className="border border-slate-200 px-3 py-2">記事・会社案内・商品ページなど読む画面</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">SPAの定義はMDN「SPA (Single-page application)」、比較表は当サイト整理です。データの受け渡しは<Link href="/knowledge/api/" className="text-blue-600 hover:underline">APIとは</Link>をご覧ください。</p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">動くコードで確認するSPAの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次のHTMLファイル1つで、2つの画面を持つSPAになります。リンクが押されたときに、通常のページ移動を止め、URLの書き換えと本文の差し替えだけを行います。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><title>SPAの例</title></head>
<body>
<nav><a href="/">ホーム</a> <a href="/about">会社概要</a></nav>
<main id="app"></main>
<script>
const pages = {
  "/": "<h1>ホーム</h1><p>トップページの本文です。</p>",
  "/about": "<h1>会社概要</h1><p>会社概要の本文です。</p>",
};
const show = () => {
  document.querySelector("#app").innerHTML =
    pages[location.pathname] ?? "<h1>ページがありません</h1>";
};
document.querySelector("nav").addEventListener("click", (e) => {
  if (!e.target.matches("a")) return;
  e.preventDefault();                        // 通常のページ移動を止める
  history.pushState({}, "", e.target.href);  // URLだけを書き換える
  show();                                    // 本文だけを差し替える
});
addEventListener("popstate", show);          // 「戻る」ボタンに対応
show();
</script>
</body>
</html>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            このファイルをPythonの簡易サーバー（python3 -m http.server）で公開し、ブラウザ（Chrome 148）を自動操作して動作を記録した結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">操作</th><th className="border border-slate-200 px-3 py-2 text-left">表示されたURLと本文</th><th className="border border-slate-200 px-3 py-2 text-left">サーバーへの通信</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">「/」を開く</td><td className="border border-slate-200 px-3 py-2">/ ：トップページの本文</td><td className="border border-slate-200 px-3 py-2">1回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「会社概要」を押す</td><td className="border border-slate-200 px-3 py-2">/about ：会社概要の本文</td><td className="border border-slate-200 px-3 py-2">0回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブラウザの「戻る」を押す</td><td className="border border-slate-200 px-3 py-2">/ ：トップページの本文</td><td className="border border-slate-200 px-3 py-2">0回</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">「/about」で再読み込みする</td><td className="border border-slate-200 px-3 py-2">404 エラー</td><td className="border border-slate-200 px-3 py-2">1回（404）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトで2026年12月22日に実行。アイコン（favicon）の要求は除いて数えています。実際のアプリでは、本文のデータを取得するAPIへの通信が別に発生します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            最初に届いたHTMLの本文の部分は「&lt;main id="app"&gt;&lt;/main&gt;」で、中身は空でした。文章はJavaScriptを実行した後に初めて現れます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">再読み込みで404になる理由</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            「/about」というURLはJavaScriptが書き換えたもので、サーバーに同名のファイルはありません。History APIのpushState()は、URLを履歴に加えるだけで、そのURLの読み込みは行いません。そのため、再読み込みやURLの共有で直接開くと404になります。公開する際は、存在しないパスへの要求にもindex.htmlを返すよう、サーバー側で設定します。
          </p>
        </section>

        <section id="pros-cons" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SPAのメリットとデメリット</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">観点</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">対応の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">メリット：切り替えの速さ</td><td className="border border-slate-200 px-3 py-2">ページ全体を読み直さず、必要な部分だけを更新できます</td><td className="border border-slate-200 px-3 py-2">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メリット：配信のしやすさ</td><td className="border border-slate-200 px-3 py-2">完全に静的なSPAは、静的ファイルのサーバーに置くだけで動きます</td><td className="border border-slate-200 px-3 py-2">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デメリット：初回表示</td><td className="border border-slate-200 px-3 py-2">JavaScriptの取得と実行が終わるまで本文が表示されません。機能が増えるほどJavaScriptの量が増え、操作への反応にも影響します</td><td className="border border-slate-200 px-3 py-2">コードの分割、SSR・SSGの併用</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デメリット：検索エンジン</td><td className="border border-slate-200 px-3 py-2">内容の表示にJavaScriptの実行が必要です</td><td className="border border-slate-200 px-3 py-2">SSR・SSGの併用、正しいHTTPステータスの返却</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デメリット：実装の手間</td><td className="border border-slate-200 px-3 py-2">画面の状態の保持、画面遷移、性能の計測を自分で実装する必要があります</td><td className="border border-slate-200 px-3 py-2">ルーティング機能を持つフレームワークの利用</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">MDN・web.dev・Vue.js公式の説明をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleは、JavaScriptで作られたページも処理の対象としています。ただし、SPAについては、URLの「#」以降で内容を切り替えず、History APIを使うこと、存在しない画面では404を返すURLへ移動するか、noindexを付けることを案内しています。
          </p>
        </section>

        <section id="ssr" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SSR・SSGとの違いと選び方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SPAの弱点を補う方法として、最初のHTMLをあらかじめ作っておくSSR（サーバーサイドレンダリング）とSSG（静的サイト生成）があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方式</th><th className="border border-slate-200 px-3 py-2 text-left">HTMLを作る時点</th><th className="border border-slate-200 px-3 py-2 text-left">長所</th><th className="border border-slate-200 px-3 py-2 text-left">注意点</th><th className="border border-slate-200 px-3 py-2 text-left">向いている例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">SPA（CSR）</td><td className="border border-slate-200 px-3 py-2">ブラウザで表示するとき</td><td className="border border-slate-200 px-3 py-2">サーバーの構成が単純</td><td className="border border-slate-200 px-3 py-2">初回表示と検索エンジンへの対応</td><td className="border border-slate-200 px-3 py-2">社内の管理画面</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SSR</td><td className="border border-slate-200 px-3 py-2">アクセスのたびにサーバーで</td><td className="border border-slate-200 px-3 py-2">初回表示が速く、最新の内容を返せる</td><td className="border border-slate-200 px-3 py-2">Node.jsなどの実行環境と負荷対策が必要</td><td className="border border-slate-200 px-3 py-2">ログイン後に内容が変わる公開サービス</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SSG</td><td className="border border-slate-200 px-3 py-2">公開前のビルド時</td><td className="border border-slate-200 px-3 py-2">初回表示が速く、静的ファイルとして配信できる</td><td className="border border-slate-200 px-3 py-2">内容の変更のたびにビルドが必要</td><td className="border border-slate-200 px-3 py-2">記事・ドキュメント・会社案内</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Vue.js公式・web.devの説明をもとに当サイトが整理しました。CSRはクライアントサイドレンダリングの略です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Vue.js公式は、初回表示の数百ミリ秒の差が問題にならない社内用の管理画面では、SSRは過剰になると説明しています。React公式も、紹介しているフレームワークがCSR・SPA・SSGに対応し、必要な画面だけに後からSSRを加えられると案内しています。1つのサイトの中で方式を使い分けることも可能です。
          </p>
        </section>

        <section id="frameworks" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SPA開発に使われるフレームワークと利用率</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-right">使用した人の割合</th><th className="border border-slate-200 px-3 py-2 text-left">種類</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">React</td><td className="border border-slate-200 px-3 py-2 text-right">44.7％</td><td className="border border-slate-200 px-3 py-2">画面を作るライブラリ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Next.js</td><td className="border border-slate-200 px-3 py-2 text-right">20.8％</td><td className="border border-slate-200 px-3 py-2">Reactを使うフレームワーク（SSR・SSGに対応）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Angular</td><td className="border border-slate-200 px-3 py-2 text-right">18.2％</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Vue.js</td><td className="border border-slate-200 px-3 py-2 text-right">17.6％</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Svelte</td><td className="border border-slate-200 px-3 py-2 text-right">7.2％</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Nuxt</td><td className="border border-slate-200 px-3 py-2 text-right">4.0％</td><td className="border border-slate-200 px-3 py-2">Vue.jsを使うフレームワーク（SSR・SSGに対応）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Stack Overflow「2025 Developer Survey」（Web技術・複数回答、2026年12月22日確認）。種類の列は当サイト整理です。割合はSPAの開発に限った値ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の求人では「React・Vue.jsなどを用いたSPAの開発経験」のように書かれることがあります。応募書類では、使った名称に加えて、画面遷移・状態管理・初回表示の改善のどこを担当したかを書くと、経験の範囲が伝わりやすくなります。各技術の求人は<Link href="/skill/react/" className="text-blue-600 hover:underline">Reactエンジニアの転職ガイド</Link>・<Link href="/skill/vue/" className="text-blue-600 hover:underline">Vue.jsエンジニアの転職ガイド</Link>でご紹介しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月22日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>MDN「SPA (Single-page application)」：<a href="https://developer.mozilla.org/en-US/docs/Glossary/SPA" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/en-US/docs/Glossary/SPA</a></li>
            <li>MDN「History: pushState() method」：<a href="https://developer.mozilla.org/en-US/docs/Web/API/History/pushState" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/en-US/docs/Web/API/History/pushState</a></li>
            <li>Google 検索セントラル「JavaScript SEO の基本」（英語版）：<a href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics</a></li>
            <li>web.dev「Rendering on the Web」：<a href="https://web.dev/articles/rendering-on-the-web" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.dev/articles/rendering-on-the-web</a></li>
            <li>Vue.js「Server-Side Rendering (SSR)」：<a href="https://vuejs.org/guide/scaling-up/ssr.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://vuejs.org/guide/scaling-up/ssr.html</a></li>
            <li>React「Creating a React App」：<a href="https://react.dev/learn/creating-a-react-app" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/learn/creating-a-react-app</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "Webアプリの開発言語", href: "/knowledge/webapp-languages/" },
              { name: "Reactエンジニアの転職ガイド", href: "/skill/react/" },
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
