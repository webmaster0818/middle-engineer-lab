import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "R言語とは？できることとPythonとの違いを、同じデータの分析結果を並べて解説【2027年】";
const DESCRIPTION =
  "R言語の特徴を、統計の集計・回帰分析・検定の実行例で説明します。同じデータをPythonでも分析して結果を比べ、番号の数え方や標準偏差など、初心者がつまずきやすい5つの違いと、選び方も整理します。";
const URL = "/knowledge/r-language/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "overview", label: "R言語の基本情報" },
  { id: "can", label: "R言語でできること" },
  { id: "example", label: "実行例：150件のデータを4行で分析する" },
  { id: "python", label: "同じ分析をPythonで行った結果" },
  { id: "diff", label: "RとPythonの違い：初心者がつまずきやすい5つの点" },
  { id: "choose", label: "R言語とPythonの選び方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "R言語は無料で使えますか？",
    a: "無料です。GNUの一般公衆ライセンスで配布されており、公式サイトCRANから入手できます。仕事でも使えますが、追加のパッケージはそれぞれのライセンスを確認してください。",
  },
  {
    q: "R言語は初心者には難しいですか？",
    a: "集計やグラフの作成は、短いコードで始められます。難しく感じやすいのは、言語の文法よりも、どの分析方法を選び、結果をどう読むかという統計の知識です。",
  },
  {
    q: "R言語とPythonは、どちらを先に学ぶべきですか？",
    a: "統計の分析や研究が目的ならR、アプリの開発や機械学習も行いたい場合はPythonが向いています。所属先で使われている言語がある場合は、それに合わせると質問や共有がしやすくなります。",
  },
  {
    q: "R言語でWebアプリは作れますか？",
    a: "分析の結果を画面で操作できるアプリを作るパッケージがあります。ただし、会員登録や決済を含む一般的なWebサービスの開発では、ほかの言語を選ぶことが一般的です。",
  },
];

export default function RLanguagePage() {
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
          { name: "R言語とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">R言語とは？できることとPythonとの違いを、同じデータの分析結果を並べて解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】R言語とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>R言語は、統計の計算とグラフの作成を目的としたプログラミング言語です。無料で使え、平均や回帰分析、検定などの機能が最初から入っています。データ分析や研究で使われ、Webサイトやアプリの開発には一般にほかの言語が選ばれます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・同じデータを分析すると、RとPythonの回帰分析・検定の結果は一致しました</li>
              <li>・標準偏差は、Rの<code className="bg-slate-100 px-1 rounded text-sm">sd</code>とPythonのNumPyの<code className="bg-slate-100 px-1 rounded text-sm">std</code>で、初期設定の計算式が異なります</li>
              <li>・追加機能の配布サイトCRANには、26,233個のパッケージが登録されています（2027年1月2日時点）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            データを扱う仕事を目指す場合、RとPythonのどちらを学ぶかで迷うことがあります。本記事では、両方で同じ分析を行い、違いを確認します。Python全般については<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "R公式サイト、R FAQ、CRAN、pandas公式文書",
            "Stack Overflow Developer Survey 2025",
            "実行例は、当サイトがR 4.6.0（WebAssembly版）とPython 3.9.6で2027年1月2日に実行",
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

        <section id="overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">R言語の基本情報</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">最初の開発者</td><td className="border border-slate-200 px-3 py-2">ロス・イハカ、ロバート・ジェントルマン（ニュージーランドのオークランド大学）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">元になった言語</td><td className="border border-slate-200 px-3 py-2">ベル研究所で開発されたS言語</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">現在の開発</td><td className="border border-slate-200 px-3 py-2">1997年から、R Core Teamが本体を管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">料金</td><td className="border border-slate-200 px-3 py-2">無料（GNUの一般公衆ライセンス）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対応するOS</td><td className="border border-slate-200 px-3 py-2">Windows、macOS、LinuxなどのUnix系</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最新版</td><td className="border border-slate-200 px-3 py-2">4.6.2（2026年10月29日公開）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            出典は、R公式の<a href="https://www.r-project.org/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Rとは</a>、<a href="https://cran.r-project.org/doc/FAQ/R-FAQ.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">よくある質問</a>、<a href="https://www.r-project.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式サイトのお知らせ</a>です。公式の説明では、Rは「統計計算とグラフィックスのための言語と環境」とされています。
          </p>
        </section>

        <section id="can" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">R言語でできること</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>データの集計：グループごとの平均、標準偏差、件数など</li>
            <li>統計の分析：検定、回帰分析、時系列の分析、分類など</li>
            <li>グラフの作成：散布図、箱ひげ図、ヒストグラムなど</li>
            <li>追加機能の利用：分野に合わせたパッケージの導入</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の配布サイトCRANには、<a href="https://cran.r-project.org/web/packages/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">26,233個のパッケージ</a>があります。分野別の案内（<a href="https://cran.r-project.org/web/views/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Task Views</a>）は50種類あり、計量経済学、疫学、臨床試験、金融、機械学習などが含まれます。研究の分野ごとに道具がそろっている点が、Rの特徴です。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実行例：150件のデータを4行で分析する</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Rには、練習用のデータが付属しています。ここでは、3種類のアヤメの花を50件ずつ測った<code className="bg-slate-100 px-1 rounded text-sm">iris</code>を使います。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`aggregate(Petal.Length ~ Species, data = iris, FUN = mean)   # 種類別の平均
fit <- lm(Petal.Width ~ Petal.Length, data = iris)           # 回帰分析
coef(fit)
summary(fit)$r.squared`}</code></pre>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`     Species Petal.Length
1     setosa        1.462
2 versicolor        4.260
3  virginica        5.552

 (Intercept) Petal.Length
  -0.3630755    0.4157554
[1] 0.9271098`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            花びらの長さが1センチメートル長いと、幅が約0.42センチメートル広い、という関係が求められました。<code className="bg-slate-100 px-1 rounded text-sm">~</code>（チルダ）を使い、「幅を長さで説明する」という統計の考え方をそのまま書ける点が、Rの書き方の特徴です。追加のパッケージは使っていません。
          </p>
        </section>

        <section id="python" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ分析をPythonで行った結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じデータをPythonでも分析しました。平均と回帰分析にはNumPy、検定にはSciPyという追加のライブラリを使っています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分析</th><th className="border border-slate-200 px-3 py-2 text-right">R</th><th className="border border-slate-200 px-3 py-2 text-right">Python</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">versicolorの平均</td><td className="border border-slate-200 px-3 py-2 text-right">4.260</td><td className="border border-slate-200 px-3 py-2 text-right">4.260</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">回帰直線の傾き</td><td className="border border-slate-200 px-3 py-2 text-right">0.4157554</td><td className="border border-slate-200 px-3 py-2 text-right">0.4157554</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">決定係数</td><td className="border border-slate-200 px-3 py-2 text-right">0.9271098</td><td className="border border-slate-200 px-3 py-2 text-right">0.9271098</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2種類の差の検定（p値）</td><td className="border border-slate-200 px-3 py-2 text-right">4.900288e-22</td><td className="border border-slate-200 px-3 py-2 text-right">4.900288e-22</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Pythonの結果は、Rの表示桁数に合わせて丸めています。検定は、versicolorとvirginicaの花びらの長さについて、ウェルチのt検定を行いました。実行環境は、Rが4.6.0（WebAssembly版）、Pythonが3.9.6・NumPy 2.0.2です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ計算式を使えば、言語が違っても結果は一致します。選ぶときの判断材料は、精度よりも、書き方と、分析のあとに何を作るかです。
          </p>
        </section>

        <section id="diff" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">RとPythonの違い：初心者がつまずきやすい5つの点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <code className="bg-slate-100 px-1 rounded text-sm">10, 20, 30</code>という3つの値を<code className="bg-slate-100 px-1 rounded text-sm">x</code>に入れ、同じように見える操作を実行しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">操作</th><th className="border border-slate-200 px-3 py-2 text-left">R</th><th className="border border-slate-200 px-3 py-2 text-left">Python</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1番目の値の指定</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">x[1]</code>で10</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">x[0]</code>で10（番号は0から）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">x[-1]</code></td><td className="border border-slate-200 px-3 py-2">1番目を除いた「20 30」</td><td className="border border-slate-200 px-3 py-2">最後の値の30</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">存在しない番号</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">x[4]</code>は欠損値のNA</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">x[3]</code>はエラー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">x + 1</code></td><td className="border border-slate-200 px-3 py-2">「11 21 31」</td><td className="border border-slate-200 px-3 py-2">リストではエラー。NumPyの配列では同じ結果</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">標準偏差</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">sd(x)</code>は10</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">np.std(x)</code>は約8.165、<code className="bg-slate-100 px-1 rounded text-sm">statistics.stdev(x)</code>は10</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準偏差の違いは、計算式の違いによるものです。Rの<code className="bg-slate-100 px-1 rounded text-sm">sd</code>は件数から1を引いた数で割り、NumPyの<code className="bg-slate-100 px-1 rounded text-sm">std</code>は初期設定では件数で割ります。NumPyでも<code className="bg-slate-100 px-1 rounded text-sm">ddof=1</code>を指定すると10になりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            欠損値（データの抜け）の扱いも異なります。Rの<code className="bg-slate-100 px-1 rounded text-sm">mean</code>は、欠損値が1つでもあると結果がNAになり、除く場合は<code className="bg-slate-100 px-1 rounded text-sm">na.rm = TRUE</code>を指定します。Pythonの集計でよく使われるpandasは、<a href="https://pandas.pydata.org/docs/user_guide/missing_data.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">初期設定で欠損値を除いて計算</a>します。抜けに気づきにくい場合があるため、件数も確認することをおすすめします。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">R言語とPythonの選び方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-left">向いている言語</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">統計の分析、論文や調査報告の作成</td><td className="border border-slate-200 px-3 py-2">R</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大学や研究室でRが使われている</td><td className="border border-slate-200 px-3 py-2">R</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">分析の結果を、Webサービスやアプリに組み込む</td><td className="border border-slate-200 px-3 py-2">Python</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">深層学習や生成AIの開発</td><td className="border border-slate-200 px-3 py-2">Python</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プログラミングも初めてで、用途を決めていない</td><td className="border border-slate-200 px-3 py-2">Python</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            利用者の割合には差があります。Stack Overflowの<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025年の開発者調査</a>では、Rを使ったと答えた割合は全体で4.9％、Pythonは57.9％でした。職業として開発する人では、Rが3.3％、Pythonが54.8％です。この調査の対象は主に開発者のため、研究者や分析の担当者の割合とは異なる可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人を探す場合は、Rだけを条件にするより、統計の知識とSQL、Pythonを組み合わせるほうが、対象となる求人を広げやすくなります。職種ごとの仕事は<Link href="/knowledge/data-analyst/" className="text-blue-600 hover:underline">データアナリストとは</Link>、<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>で説明しています。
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
            <li>R Project「What is R?」：<a href="https://www.r-project.org/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.r-project.org/about.html</a></li>
            <li>R Project（お知らせ）：<a href="https://www.r-project.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.r-project.org/</a></li>
            <li>R FAQ：<a href="https://cran.r-project.org/doc/FAQ/R-FAQ.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cran.r-project.org/doc/FAQ/R-FAQ.html</a></li>
            <li>CRAN「Contributed Packages」：<a href="https://cran.r-project.org/web/packages/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cran.r-project.org/web/packages/index.html</a></li>
            <li>CRAN Task Views：<a href="https://cran.r-project.org/web/views/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cran.r-project.org/web/views/</a></li>
            <li>pandas「Working with missing data」：<a href="https://pandas.pydata.org/docs/user_guide/missing_data.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pandas.pydata.org/docs/user_guide/missing_data.html</a></li>
            <li>Stack Overflow Developer Survey 2025：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "データアナリストとは", href: "/knowledge/data-analyst/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "データマイニングとは", href: "/knowledge/data-mining/" },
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
