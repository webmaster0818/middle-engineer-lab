import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "構造化マークアップとは？JSON-LDの書き方とエラーの例、当サイト923ページの集計【2027年】";
const DESCRIPTION =
  "構造化マークアップとは、ページの内容を検索エンジンなどが読み取れる形式で記述することです。JSON-LDの書き方、3つの形式の違い、書き間違い5種類の検証結果、FAQの表示終了などの注意点を、Googleの公式資料で解説します。";
const URL = "/knowledge/structured-data-markup/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "write", label: "JSON-LDの書き方" },
  { id: "format", label: "3つの形式の違い" },
  { id: "error", label: "書き間違い5種類を検証" },
  { id: "site", label: "当サイト923ページの集計" },
  { id: "google", label: "Google検索で使うときの注意点" },
  { id: "career", label: "Webエンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "構造化マークアップをすると検索順位は上がりますか？",
    a: "順位の上昇が保証されるものではありません。Googleは、ページの内容を正確に理解する手がかりになり、対象の機能ではリッチリザルトとして表示される可能性があると説明しています。",
  },
  {
    q: "構造化データと構造化マークアップは違いますか？",
    a: "構造化データは、決まった形式で整理されたデータそのものを指します。構造化マークアップは、そのデータをページに記述すること、または記述したコードを指します。実務では同じ意味で使われることもあります。",
  },
  {
    q: "FAQPageは削除したほうがよいですか？",
    a: "Google検索での特別な表示は終了しましたが、ページに表示している質問と内容が一致していれば、急いで削除する必要性は高くありません。新しく追加する場合は、検索結果での表示を目的にしないことが適切です。",
  },
  {
    q: "JSON-LDはheadとbodyのどちらに書きますか？",
    a: "Googleの資料では、headとbodyのどちらにも記述できるとされています。",
  },
];

export default function StructuredDataMarkupPage() {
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
          { name: "構造化マークアップとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">構造化マークアップとは？JSON-LDの書き方とエラーの例、当サイト923ページの集計</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】構造化マークアップとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>構造化マークアップとは、ページの題名、著者、日付、価格などの意味を、検索エンジンなどのプログラムが読み取れる決まった形式で記述することです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>主な形式</strong>：JSON-LD、microdata、RDFaの3つです。Googleは、ほとんどの場合にJSON-LDを推奨しています</li>
              <li>・<strong>効果</strong>：内容が正確に伝わりやすくなり、検索結果に画像やパンくずなどが表示される場合があります。表示は保証されません</li>
              <li>・<strong>最近の変更</strong>：FAQ（よくある質問）の検索結果での特別な表示は、2026年5月7日以降、終了しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            見出しや段落をHTMLの適切なタグで書くことを「構造化マークアップ」と呼ぶ場合もあります。本記事では、検索エンジン向けの構造化データを記述する意味で説明します。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "Google検索セントラルの公式資料",
            "schema.org",
            "当サイトの実行結果・集計",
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

        <section id="write" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">JSON-LDの書き方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JSON-LDは、HTMLの<code className="bg-slate-100 px-1 rounded text-sm">&lt;script&gt;</code>タグの中に、項目名と値の組を並べて書きます。記事ページの最小限の例は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "記事のタイトル",
  "datePublished": "2027-01-02",
  "author": { "@type": "Organization", "name": "編集部" }
}
</script>`}</code></pre>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><code className="bg-slate-100 px-1 rounded text-sm">@context</code>：使う語彙の場所。検索エンジン向けでは主に<code className="bg-slate-100 px-1 rounded text-sm">https://schema.org</code>を指定します</li>
            <li><code className="bg-slate-100 px-1 rounded text-sm">@type</code>：内容の種類。記事は<code className="bg-slate-100 px-1 rounded text-sm">Article</code>、求人は<code className="bg-slate-100 px-1 rounded text-sm">JobPosting</code>、パンくずは<code className="bg-slate-100 px-1 rounded text-sm">BreadcrumbList</code>です</li>
            <li>残りの行：種類ごとに決められた項目と値</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            項目の意味はschema.orgで定義されています。ただし、Google検索での必須項目は、schema.orgではなく<strong>Googleの資料</strong>を基準に確認します。
          </p>
        </section>

        <section id="format" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">3つの形式の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">形式</th><th className="border border-slate-200 px-2 py-2 text-left">書く場所</th><th className="border border-slate-200 px-2 py-2 text-left">特徴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">JSON-LD</td><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">&lt;script&gt;</code>タグの中</td><td className="border border-slate-200 px-2 py-2">本文のHTMLと分けて管理できる。Googleが推奨</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">microdata</td><td className="border border-slate-200 px-2 py-2">本文のHTMLタグの属性</td><td className="border border-slate-200 px-2 py-2">表示する文字と同じ場所に書く</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">RDFa</td><td className="border border-slate-200 px-2 py-2">本文のHTMLタグの属性</td><td className="border border-slate-200 px-2 py-2">HTML5の拡張。リンクでつながるデータを表せる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleは、正しく実装されていれば3つの形式はいずれも有効だとしています。JSON-LDを勧める理由は、実装と管理が容易で、誤りが起きにくいためです。
          </p>
        </section>

        <section id="error" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書き間違い5種類を検証</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JSON-LDは、記号が一つ違うだけで全体が読み取れなくなることがあります。記事のデータに5種類の誤りを入れ、Node.js 25.8.0の<code className="bg-slate-100 px-1 rounded text-sm">JSON.parse</code>で読み取れるかを確かめました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">誤りの種類</th><th className="border border-slate-200 px-2 py-2 text-left">読み取り</th><th className="border border-slate-200 px-2 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">最後の項目の後にカンマが残る</td><td className="border border-slate-200 px-2 py-2">失敗</td><td className="border border-slate-200 px-2 py-2">項目を削除したときに起きやすい</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">引用符が全角の“ ”になる</td><td className="border border-slate-200 px-2 py-2">失敗</td><td className="border border-slate-200 px-2 py-2">文書ソフトからの貼り付けで起きやすい</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">値の途中で改行する</td><td className="border border-slate-200 px-2 py-2">失敗</td><td className="border border-slate-200 px-2 py-2">改行は<code className="bg-slate-100 px-1 rounded text-sm">\n</code>と書く必要がある</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">/* */</code>でコメントを書く</td><td className="border border-slate-200 px-2 py-2">失敗</td><td className="border border-slate-200 px-2 py-2">JSONにはコメントの書き方がない</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">種類の名前の誤字（Artcle）</td><td className="border border-slate-200 px-2 py-2">成功</td><td className="border border-slate-200 px-2 py-2">文法は正しいため、この方法では見つからない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 2027年1月2日に当サイトで実行。検索エンジンの読み取り結果ではなく、JSONの文法の確認です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            5種類目のように、<strong>文法が正しくても、種類や項目の名前が誤っていれば役に立ちません</strong>。文法の確認に加え、Googleの「リッチリザルト テスト」で、対象の機能として認識されるかを確認することが必要です。プログラムで出力する場合は、文字列をつなげず、<code className="bg-slate-100 px-1 rounded text-sm">JSON.stringify</code>などの関数で作ると、上の4種類の失敗を防ぎやすくなります。
          </p>
        </section>

        <section id="site" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイト923ページの集計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            実例として、当サイトの配信用HTML 923ファイル（エラー用のページを含む）にあるJSON-LDを、プログラムで数えました。microdataは使用していません。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">種類</th><th className="border border-slate-200 px-2 py-2 text-right">ページ数</th><th className="border border-slate-200 px-2 py-2 text-left">用途</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">Organization・WebSite</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">923</td><td className="border border-slate-200 px-2 py-2">サイトの運営者と名称</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">BreadcrumbList</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">920</td><td className="border border-slate-200 px-2 py-2">パンくずリスト</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Article</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">915</td><td className="border border-slate-200 px-2 py-2">記事の題名・日付など</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">FAQPage</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">903</td><td className="border border-slate-200 px-2 py-2">よくある質問</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">ItemList</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10</td><td className="border border-slate-200 px-2 py-2">一覧</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Dataset</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">9</td><td className="border border-slate-200 px-2 py-2">集計データ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 2027年1月2日、本記事の公開前に集計。1ページに複数の種類を含みます。主な種類だけを掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            JSON-LDの合計は約484万バイトで、1ページ当たり約5.2キロバイト、HTML全体の約1.8％でした。この規模では、ページの重さへの影響は小さいといえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            集計で分かった課題もあります。903ページにあるFAQPageは、次の節で説明するとおり、<strong>現在はGoogle検索での特別な表示にはつながりません</strong>。
          </p>
        </section>

        <section id="google" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Google検索で使うときの注意点</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">FAQの表示は終了した</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleは、よくある質問のリッチリザルト（検索結果での特別な表示）のサポートを終了しました。2026年5月7日以降は検索結果に表示されなくなり、6月には専用の資料も削除されています。<strong>古い解説記事には、FAQの追加で検索結果が目立つと書かれている場合がある</strong>ため、更新日の確認が必要です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">表示されない内容を書かない</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleの指針は、ユーザーに表示されない内容や、虚偽のレビューなど誤解を招く内容を構造化データに書かないよう求めています。違反すると、手動による対策を受け、リッチリザルトが表示されなくなることがあります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">対応する種類は資料で確認する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleが対応する種類には、記事、パンくずリスト、イベント、求人情報、商品、レシピ、動画などがあります。対応状況は変わるため、実装の前に「検索ギャラリー」の一覧を確認することをおすすめします。検索エンジンがページを集める仕組みは<Link href="/knowledge/crawling/" className="text-blue-600 hover:underline">クローリング</Link>で説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Webエンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            構造化マークアップは、HTMLの知識に加えて、データの出力と確認を自動化する力が生きる作業です。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>対象のページと、表示させたい機能をGoogleの資料で決める</li>
            <li>データベースなどの値からJSON-LDを自動で出力する</li>
            <li>公開前に、文法と必須項目の確認を自動で実行する</li>
            <li>公開後に、Search Consoleでエラーの増減を確認する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人サイトの開発では、<code className="bg-slate-100 px-1 rounded text-sm">JobPosting</code>の勤務地や有効期限を、募集の終了に合わせて更新する処理も必要になります。関連する職種は<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニア</Link>の記事をご確認ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Google「構造化データのマークアップの概要」：<a href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=ja</a></li>
            <li>Google「Google検索がサポートする構造化データ マークアップ」：<a href="https://developers.google.com/search/docs/appearance/structured-data/search-gallery?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/appearance/structured-data/search-gallery?hl=ja</a></li>
            <li>Google「構造化データに関する一般的なガイドライン」：<a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=ja</a></li>
            <li>Google「求人情報（JobPosting）の構造化データ」：<a href="https://developers.google.com/search/docs/appearance/structured-data/job-posting?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/appearance/structured-data/job-posting?hl=ja</a></li>
            <li>Google「ドキュメントの更新履歴」（FAQの表示終了）：<a href="https://developers.google.com/search/updates?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/updates?hl=ja</a></li>
            <li>schema.org「Getting started」：<a href="https://schema.org/docs/gs.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://schema.org/docs/gs.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "クローリングとは", href: "/knowledge/crawling/" },
              { name: "Webサイトの作り方", href: "/knowledge/website-howto/" },
              { name: "Webエンジニアとは", href: "/knowledge/web-engineer/" },
              { name: "APIとは", href: "/knowledge/api/" },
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
