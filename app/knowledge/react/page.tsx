import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Reactとは？できること・JSXの仕組み・バージョン一覧を公式情報で解説【2026年】";
const DESCRIPTION =
  "Reactは、Webとネイティブの画面を部品（コンポーネント）から組み立てるJavaScriptのライブラリです。JSX・props・stateの仕組みを実行例で示し、フレームワークとの違い、15〜19の公開日、利用率、2025年の脆弱性と対応版を公式情報で整理しました。";
const URL = "/knowledge/react/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "what", label: "Reactでできること" },
  { id: "mechanism", label: "コンポーネント・JSX・props・stateの仕組み" },
  { id: "framework", label: "ライブラリとフレームワークの違い" },
  { id: "versions", label: "バージョンの一覧と主な変更点" },
  { id: "security", label: "2025年12月に公表された脆弱性と対応" },
  { id: "usage", label: "Reactの利用率" },
  { id: "learn", label: "学習の順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Reactとは何ですか？",
    a: "Webとネイティブアプリの画面を、コンポーネントと呼ばれる部品から組み立てるための JavaScript のライブラリです。React Foundation が所有し、オープンソースとして公開されています。",
  },
  {
    q: "Reactはプログラミング言語ですか？",
    a: "言語ではなく、JavaScript のライブラリです。画面の記述に使う JSX も、JavaScript の構文拡張です。",
  },
  {
    q: "ReactとNext.jsの違いは何ですか？",
    a: "React は画面を作るライブラリ、Next.js は React を使ってアプリケーション全体を作るフレームワークです。ページの切り替えやデータ取得などの仕組みは Next.js が提供します。",
  },
  {
    q: "Reactの最新バージョンはいくつですか？",
    a: "2026年12月27日時点で、npm の最新版は19.3.1（2026年10月14日公開）です。",
  },
  {
    q: "Create React Appは今も使えますか？",
    a: "2025年2月14日に、新規アプリでの使用が非推奨になりました。公式は、Next.js などのフレームワークか、Vite などのビルドツールの利用を勧めています。",
  },
];

export default function ReactPage() {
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
          { name: "Reactとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Reactとは？できること・仕組み・バージョンを公式情報で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Reactとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>React（リアクト）は、Webとネイティブアプリの画面を、コンポーネントと呼ばれる部品から組み立てるための JavaScript のライブラリです。2026年12月27日時点の最新版は19.3.1です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・できること：データに応じて表示が変わる画面を、再利用できる部品として作れます</li>
              <li>・できないこと：ページの切り替えやデータ取得の方法は React だけでは決まらず、Next.js などのフレームワークと組み合わせます</li>
              <li>・運営：2026年2月に、開発元の Meta から Linux Foundation 傘下の React Foundation へ所有が移りました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、React の公式サイト（react.dev）と、配布元の npm の公開情報をもとに、React の意味と仕組みを整理したものです。年収や求人の探し方は<Link href="/skill/react/" className="text-blue-600 hover:underline">Reactエンジニアの転職ガイド</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "React 公式サイト（react.dev）・公式ブログ",
            "npm の公開情報（react）",
            "Stack Overflow「2025 Developer Survey」",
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

        <section id="what" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Reactでできること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式サイトは、React を「The library for web and native user interfaces」（Webとネイティブのユーザーインターフェースのためのライブラリ）と紹介しています。ボタンや一覧などの部品を個別に作り、それらを組み合わせて画面やアプリケーション全体を構成します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>データの変化に応じて、画面の必要な部分を更新する</li>
            <li>同じ部品を複数の画面で再利用する</li>
            <li>既存のHTMLページの一部だけに React を組み込む</li>
            <li>React Native と Expo を使い、Android・iOS のアプリを作る</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ページ全体を React で作る必要はなく、既存のページの一部に動きのある部品を加える使い方も公式に案内されています。
          </p>
        </section>

        <section id="mechanism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">コンポーネント・JSX・props・stateの仕組み</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">コンポーネント</td><td className="border border-slate-200 px-3 py-2">画面の部品です。JavaScript の関数として書き、名前は大文字で始めます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JSX</td><td className="border border-slate-200 px-3 py-2">JavaScript の中にHTMLに似た記法で画面を書く構文拡張です。React とは別のもので、単独でも使えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">props</td><td className="border border-slate-200 px-3 py-2">親の部品から子の部品へ渡すデータです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">state</td><td className="border border-slate-200 px-3 py-2">入力中の文字や選択中の画像など、部品が記憶しておくデータです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">フック（Hooks）</td><td className="border border-slate-200 px-3 py-2">state などの機能を使うための、use で始まる関数です。部品の最上位でのみ呼び出せます</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行例：データが変わると出力が変わる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            次のプログラムは、作業の一覧を表示する部品に、変更前と変更後のデータを渡したものです。当サイトで React 19.3.1 を使って実行し、出力されたHTMLを掲載しています。JSX を使わず、JSX の変換後と同じ役割の関数 createElement で書いています。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import { createElement as h, version } from "react";
import { renderToStaticMarkup } from "react-dom/server";

function Task({ name, done }) {
  return h("li", null, done ? "済：" : "未：", name);
}
function TaskList({ tasks }) {
  const rest = tasks.filter((t) => !t.done).length;
  return h("section", null,
    h("p", null, \`残り\${rest}件\`),
    h("ul", null, tasks.map((t) => h(Task, { key: t.id, ...t }))));
}
const before = [{ id: 1, name: "設計", done: true }, { id: 2, name: "実装", done: false }];
const after = before.map((t) => ({ ...t, done: true }));
console.log("React", version);
console.log(renderToStaticMarkup(h(TaskList, { tasks: before })));
console.log(renderToStaticMarkup(h(TaskList, { tasks: after })));`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`React 19.3.1
<section><p>残り1件</p><ul><li>済：設計</li><li>未：実装</li></ul></section>
<section><p>残り0件</p><ul><li>済：設計</li><li>済：実装</li></ul></section>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            開発者が書いたのは「データに対してどう表示するか」だけで、「残り1件」を「残り0件」に書き換える手順は書いていません。画面を直接操作する手順を書く方法との違いがここにあります。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月27日に Node.js で実行しました。サーバー側でHTMLを出力する関数を使っているため、ブラウザ上の画面更新そのものを示すものではありません。</p>
        </section>

        <section id="framework" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ライブラリとフレームワークの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式サイトは、React はライブラリであり、ページの切り替え（ルーティング）やデータ取得の方法は定めないと説明しています。新しくアプリケーションを作る場合は、フレームワークから始めることを推奨しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">公式サイトが推奨するフレームワーク</th><th className="border border-slate-200 px-3 py-2 text-left">主な用途</th><th className="border border-slate-200 px-3 py-2 text-left">保守している組織</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Next.js（App Router）</td><td className="border border-slate-200 px-3 py-2">Webアプリケーション全般</td><td className="border border-slate-200 px-3 py-2">Vercel</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">React Router（v7）</td><td className="border border-slate-200 px-3 py-2">Vite と組み合わせたWebアプリケーション</td><td className="border border-slate-200 px-3 py-2">Shopify</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Expo</td><td className="border border-slate-200 px-3 py-2">Android・iOS・Web のアプリ</td><td className="border border-slate-200 px-3 py-2">Expo</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">react.dev「Creating a React App」をもとに当サイトが作成（2026年12月27日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            以前の入門書で使われることの多かった Create React App は、2025年2月14日に新規アプリでの使用が非推奨となりました。公式は、既存のアプリについてもフレームワーク、または Vite などのビルドツールへの移行を勧めています。フレームワークを使わず、ビルドツールから始める方法も用意されています。1ページで動作するアプリの考え方は<Link href="/knowledge/spa/" className="text-blue-600 hover:underline">SPAとは</Link>をご覧ください。
          </p>
        </section>

        <section id="versions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">バージョンの一覧と主な変更点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">メジャー版</th><th className="border border-slate-200 px-3 py-2 text-left">公開日</th><th className="border border-slate-200 px-3 py-2 text-right">前の版からの日数</th><th className="border border-slate-200 px-3 py-2 text-left">最後に公開された安定版</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">15</td><td className="border border-slate-200 px-3 py-2">2016年4月7日</td><td className="border border-slate-200 px-3 py-2 text-right">―</td><td className="border border-slate-200 px-3 py-2">15.7.0（2020年10月14日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16</td><td className="border border-slate-200 px-3 py-2">2017年9月26日</td><td className="border border-slate-200 px-3 py-2 text-right">537日</td><td className="border border-slate-200 px-3 py-2">16.14.0（2020年10月14日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">17</td><td className="border border-slate-200 px-3 py-2">2020年10月20日</td><td className="border border-slate-200 px-3 py-2 text-right">1,120日</td><td className="border border-slate-200 px-3 py-2">17.0.2（2021年3月22日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">18</td><td className="border border-slate-200 px-3 py-2">2022年3月29日</td><td className="border border-slate-200 px-3 py-2 text-right">525日</td><td className="border border-slate-200 px-3 py-2">18.3.1（2024年4月26日）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">19</td><td className="border border-slate-200 px-3 py-2">2024年12月5日</td><td className="border border-slate-200 px-3 py-2 text-right">982日</td><td className="border border-slate-200 px-3 py-2">19.3.1（2026年10月14日）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">npm の公開日時（UTC）をもとに当サイトが集計しました（2026年12月27日取得）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            19系では、2025年3月に19.1、2025年10月に19.2、2026年9月に19.3が公開されています。19.3では、要素の表示・非表示や移動に動きを付ける ViewTransition が安定版になりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、2025年10月には、再計算を自動で省く React Compiler の最初の安定版が公開されました。これまで useMemo や useCallback を使って手作業で行っていた最適化を、ビルド時に自動で行うツールです。
          </p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2025年12月に公表された脆弱性と対応</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            React を業務で使う場合は、版の確認が必要です。2025年12月3日、React Server Components に、認証なしで遠隔からプログラムを実行される脆弱性（CVE-2025-55182、深刻度の評価 CVSS 10.0）が公表されました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>影響を受ける版：19.0、19.1.0、19.1.1、19.2.0 の react-server-dom-webpack などの関連パッケージ</li>
            <li>最初の修正版：19.0.1、19.1.2、19.2.1</li>
            <li>影響を受けない構成：React のコードをサーバーで使っていないアプリケーション</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ブログは、その後に見つかった別の脆弱性（2026年1月26日公表の CVE-2026-23864 など）も追記し、Next.js の利用者には各系列の最新の修正版への更新を求めています。最初の修正版で止めず、使用中の系列の最新版を確認してください。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Reactの利用率</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow の2025年の開発者調査では、過去1年間に React を使って開発した人の割合は44.7％で、Webフレームワーク・技術の中では Node.js に次ぐ2番目でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">技術</th><th className="border border-slate-200 px-3 py-2 text-right">全回答者</th><th className="border border-slate-200 px-3 py-2 text-right">職業開発者</th><th className="border border-slate-200 px-3 py-2 text-right">学習中の人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Node.js</td><td className="border border-slate-200 px-3 py-2 text-right">48.7％</td><td className="border border-slate-200 px-3 py-2 text-right">49.1％</td><td className="border border-slate-200 px-3 py-2 text-right">53.3％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">React</td><td className="border border-slate-200 px-3 py-2 text-right">44.7％</td><td className="border border-slate-200 px-3 py-2 text-right">46.9％</td><td className="border border-slate-200 px-3 py-2 text-right">43.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">jQuery</td><td className="border border-slate-200 px-3 py-2 text-right">23.4％</td><td className="border border-slate-200 px-3 py-2 text-right">24.1％</td><td className="border border-slate-200 px-3 py-2 text-right">13.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Next.js</td><td className="border border-slate-200 px-3 py-2 text-right">20.8％</td><td className="border border-slate-200 px-3 py-2 text-right">21.5％</td><td className="border border-slate-200 px-3 py-2 text-right">21.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Angular</td><td className="border border-slate-200 px-3 py-2 text-right">18.2％</td><td className="border border-slate-200 px-3 py-2 text-right">19.8％</td><td className="border border-slate-200 px-3 py-2 text-right">9.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Vue.js</td><td className="border border-slate-200 px-3 py-2 text-right">17.6％</td><td className="border border-slate-200 px-3 py-2 text-right">18.4％</td><td className="border border-slate-200 px-3 py-2 text-right">14.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Stack Overflow「2025 Developer Survey」Web frameworks and technologies をもとに、主な技術を当サイトが抜粋しました。複数回答です。回答数は全回答者23,678件、職業開発者19,460件、学習中の人1,722件です。日本だけの数値ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            他の技術との比較は、<Link href="/skill/vue/" className="text-blue-600 hover:underline">Vue.jsエンジニアの転職ガイド</Link>、<Link href="/skill/nextjs/" className="text-blue-600 hover:underline">Next.jsエンジニアの転職ガイド</Link>もご参照ください。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習の順番</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            React の部品は JavaScript の関数として書くため、先に JavaScript の基礎を学ぶと理解しやすくなります。公式サイトの「Learn React」は、次の順に構成されています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>画面の記述（コンポーネント、JSX、props）</li>
            <li>動きの追加（イベント、state）</li>
            <li>state の管理（部品間の共有、まとめ方）</li>
            <li>外部との連携（ref、Effect）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務では TypeScript と組み合わせる例も多くあります。違いは<Link href="/knowledge/typescript-javascript/" className="text-blue-600 hover:underline">TypeScriptとJavaScriptの違い</Link>、担当範囲は<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月27日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>React 公式サイト：<a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/</a></li>
            <li>React「Creating a React App」：<a href="https://react.dev/learn/creating-a-react-app" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/learn/creating-a-react-app</a></li>
            <li>React「Your First Component」：<a href="https://react.dev/learn/your-first-component" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/learn/your-first-component</a></li>
            <li>React「Writing Markup with JSX」：<a href="https://react.dev/learn/writing-markup-with-jsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/learn/writing-markup-with-jsx</a></li>
            <li>React「State: A Component's Memory」：<a href="https://react.dev/learn/state-a-components-memory" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/learn/state-a-components-memory</a></li>
            <li>React「React Versions」：<a href="https://react.dev/versions" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/versions</a></li>
            <li>React Blog「React 19.3」：<a href="https://react.dev/blog/2026/09/09/react-19-3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/blog/2026/09/09/react-19-3</a></li>
            <li>React Blog「The React Foundation」：<a href="https://react.dev/blog/2026/02/24/the-react-foundation" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/blog/2026/02/24/the-react-foundation</a></li>
            <li>React Blog「Critical Security Vulnerability in React Server Components」：<a href="https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components</a></li>
            <li>React Blog「React Compiler v1.0」：<a href="https://react.dev/blog/2025/10/07/react-compiler-1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/blog/2025/10/07/react-compiler-1</a></li>
            <li>React Blog「Sunsetting Create React App」：<a href="https://react.dev/blog/2025/02/14/sunsetting-create-react-app" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/blog/2025/02/14/sunsetting-create-react-app</a></li>
            <li>npm「react」：<a href="https://www.npmjs.com/package/react" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.npmjs.com/package/react</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Reactエンジニアの転職ガイド", href: "/skill/react/" },
              { name: "Next.jsエンジニアの転職ガイド", href: "/skill/nextjs/" },
              { name: "SPAとは", href: "/knowledge/spa/" },
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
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
