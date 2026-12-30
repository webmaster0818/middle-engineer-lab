import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ライブラリとは？プログラミングでの意味と使い方、依存関係の数を8種類で実測【2026年】";
const DESCRIPTION =
  "ライブラリとは、よく使う処理をまとめ、ほかのプログラムから呼び出せるようにした部品です。自作との違いを示す実行例、標準ライブラリと外部ライブラリの区別、8種類で数えた依存関係、選ぶときの確認項目を説明します。";
const URL = "/knowledge/library/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "ライブラリの意味" },
  { id: "example", label: "自作とライブラリの違い（実行例）" },
  { id: "difference", label: "フレームワーク・モジュール・API・SDKとの違い" },
  { id: "dependency", label: "ライブラリを1つ入れると何個増えるか" },
  { id: "use", label: "使い方の基本的な流れ" },
  { id: "choose", label: "選ぶときの確認項目" },
  { id: "career", label: "学習と転職での見られ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ライブラリとフレームワークの違いは何ですか？",
    a: "ライブラリは、自分のコードから必要なときに呼び出す部品です。フレームワークはアプリの骨組みを提供し、決められた場所に書いたコードを呼び出します。",
  },
  {
    q: "ライブラリは無料で使えますか？",
    a: "無料で公開されているものが多くありますが、使う条件はライセンスによって異なります。商用利用、著作権の表示、ソースコードの公開に関する条件を、導入前に確認する必要があります。",
  },
  {
    q: "標準ライブラリと外部ライブラリは、どちらを使うべきですか？",
    a: "標準ライブラリで足りる場合は、追加の導入や更新の管理が不要です。機能や書きやすさが足りない場合に、外部ライブラリを検討します。",
  },
  {
    q: "ライブラリを使わずに自作してもよいですか？",
    a: "学習の目的や、小さな処理であれば問題ありません。暗号化や認証のように、誤りが大きな被害につながる処理は、実績のあるライブラリを使う方が安全です。",
  },
  {
    q: "ライブラリの更新は必要ですか？",
    a: "必要です。脆弱性が見つかった場合、修正は新しい版で提供されます。更新で動作が変わることもあるため、テストで確認してから反映します。",
  },
];

export default function LibraryPage() {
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
          { name: "ライブラリとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ライブラリとは？プログラミングでの意味と使い方、依存関係の数を実測</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ライブラリとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ライブラリとは、よく使う処理をまとめて、ほかのプログラムから呼び出せるようにした部品です。自分で一から書かずに、日付の計算、データの読み込み、通信などの機能を使えます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・言語に最初から付いてくる「標準ライブラリ」と、追加で入れる「外部ライブラリ」があります</li>
              <li>・1つ入れると、それが必要とする別のライブラリも入ります。当サイトの実測では、expressを1つ入れると本体を含めて68個になりました</li>
              <li>・使う前に、ライセンス、更新の状況、既知の脆弱性を確認します</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実行例と件数は、2026年12月31日に当サイトが確認したものです。ライブラリの更新により、件数は変わります。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "Python公式ドキュメント、PyPI、Composer・npmの公式ドキュメント",
            "依存関係の数とプログラムの実行結果は、当サイトで確認しました。",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ライブラリの意味</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            英語のlibraryは「図書館」や「蔵書」を意味します。プログラミングでは、ほかのプログラムから使うことを目的に作られた、関数やクラスの集まりを指します。ライブラリだけでは完成したアプリにならず、自分のプログラムから呼び出して使います。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準ライブラリ</td><td className="border border-slate-200 px-3 py-2">言語と一緒に提供され、追加の導入なしで使えるもの</td><td className="border border-slate-200 px-3 py-2">Pythonのcsv、datetime、json</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">外部ライブラリ</td><td className="border border-slate-200 px-3 py-2">公開されているものを、必要に応じて追加するもの</td><td className="border border-slate-200 px-3 py-2">pandas、React、Lodash</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社内ライブラリ</td><td className="border border-slate-200 px-3 py-2">会社やチームの中で、共通の処理をまとめたもの</td><td className="border border-slate-200 px-3 py-2">認証や帳票の共通部品</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">分類は当サイトによる整理です。</p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自作とライブラリの違い（実行例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            カンマで区切られたデータ（CSV）を読み込む処理で比べます。3つ目の項目は「東京,在宅可」で、値の中にカンマが含まれています。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import csv, io

data = '社名,職種,メモ\\nA社,SE,"東京,在宅可"\\n'

# 自分で書いた処理: カンマで区切るだけ
own = [line.split(",") for line in data.strip().split("\\n")]
print("自作:", own[1])

# 標準ライブラリのcsvを使う
lib = list(csv.reader(io.StringIO(data)))
print("csv :", lib[1])`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            Python 3.9.6で実行した結果は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`自作: ['A社', 'SE', '"東京', '在宅可"']
csv : ['A社', 'SE', '東京,在宅可']`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            カンマで区切るだけの処理では、1つの値が2つに分かれてしまいました。標準ライブラリのcsvは、引用符で囲まれた値を正しく1つとして扱っています。こうした例外的な場合への対応がすでに組み込まれていることが、ライブラリを使う大きな利点です。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フレームワーク・モジュール・API・SDKとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">ライブラリとの関係</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">モジュール</td><td className="border border-slate-200 px-3 py-2">プログラムを分けたファイルなどの単位</td><td className="border border-slate-200 px-3 py-2">ライブラリは、1つまたは複数のモジュールで構成されます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">パッケージ</td><td className="border border-slate-200 px-3 py-2">配布や導入のためにまとめた単位</td><td className="border border-slate-200 px-3 py-2">外部ライブラリは、パッケージとして配布されるのが一般的です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2">アプリの骨組みを提供し、書いたコードを呼び出すもの</td><td className="border border-slate-200 px-3 py-2">ライブラリは自分のコードから呼び出します。呼び出す側が逆になります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">API</td><td className="border border-slate-200 px-3 py-2">機能を呼び出すための窓口や約束ごと</td><td className="border border-slate-200 px-3 py-2">ライブラリの関数の使い方も、APIと呼ばれます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SDK</td><td className="border border-slate-200 px-3 py-2">特定のサービスや製品向けの開発用具の一式</td><td className="border border-slate-200 px-3 py-2">SDKの中に、ライブラリが含まれることがあります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            呼び出す側の違いを示す実行例は、<Link href="/knowledge/framework/" className="text-blue-600 hover:underline">フレームワークとは</Link>に掲載しています。APIの詳細は、<Link href="/knowledge/api/" className="text-blue-600 hover:underline">APIとは</Link>をご覧ください。
          </p>
        </section>

        <section id="dependency" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ライブラリを1つ入れると何個増えるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            外部ライブラリの多くは、別のライブラリを利用して作られています。これを依存関係といいます。よく知られた8種類を新しい環境に1つずつ入れ、導入されたパッケージの数を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">導入したもの</th><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">用途</th><th className="border border-slate-200 px-3 py-2 text-right">導入された数（本体を含む）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">React 19.3.1</td><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">画面の作成</td><td className="border border-slate-200 px-3 py-2 text-right">1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Lodash 4.18.1</td><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">データの加工</td><td className="border border-slate-200 px-3 py-2 text-right">1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">axios 1.23.0</td><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">通信</td><td className="border border-slate-200 px-3 py-2 text-right">29</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Express 5.3.0</td><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">Webサーバー</td><td className="border border-slate-200 px-3 py-2 text-right">68</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Requests 2.32.5</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">通信</td><td className="border border-slate-200 px-3 py-2 text-right">5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">scikit-learn 1.6.1</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">機械学習</td><td className="border border-slate-200 px-3 py-2 text-right">5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">pandas 2.3.3</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">データの分析</td><td className="border border-slate-200 px-3 py-2 text-right">6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Flask 3.1.3</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">Webアプリ</td><td className="border border-slate-200 px-3 py-2 text-right">9</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（2026年12月31日、macOS、Node.js 25.8.0のnpm、Python 3.9.6のpip）。Pythonの版が古いため、Python側は最新版ではないものを含みます。Express・Flaskはフレームワークに分類されますが、同じ仕組みで導入するため比較に含めました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            数が多いこと自体が問題とは限りません。ただし、自分で選んでいないパッケージもアプリの一部になるため、更新や脆弱性の確認が必要な範囲は広がります。通信の機能だけが必要な場合に、標準の機能で足りるかを先に確かめることには意味があります。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使い方の基本的な流れ</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>探す</strong>：公式の配布サイトで検索します。Pythonは<a href="https://pypi.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">PyPI</a>、JavaScriptはnpm、PHPはPackagistが代表的です。</li>
            <li><strong>導入する</strong>：Pythonは<code className="bg-slate-100 px-1 rounded text-sm">pip install</code>、JavaScriptは<code className="bg-slate-100 px-1 rounded text-sm">npm install</code>、PHPは<code className="bg-slate-100 px-1 rounded text-sm">composer require</code>などの命令を使います。</li>
            <li><strong>読み込む</strong>：Pythonは<code className="bg-slate-100 px-1 rounded text-sm">import</code>、JavaScriptは<code className="bg-slate-100 px-1 rounded text-sm">import</code>や<code className="bg-slate-100 px-1 rounded text-sm">require</code>で、使う機能を指定します。</li>
            <li><strong>版を記録する</strong>：requirements.txtやpackage-lock.jsonに版を残し、ほかの人や本番の環境でも同じ状態を再現できるようにします。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            PyPIのトップページによると、2026年12月31日の時点で、登録されているプロジェクトは985,200件です。名前がよく似た別のパッケージもあるため、公式サイトに書かれた名前を写して導入すると、取り違えを防ぎやすくなります。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選ぶときの確認項目</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認すること</th><th className="border border-slate-200 px-3 py-2 text-left">見る場所</th><th className="border border-slate-200 px-3 py-2 text-left">判断の目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">更新の状況</td><td className="border border-slate-200 px-3 py-2">配布サイトの公開履歴</td><td className="border border-slate-200 px-3 py-2">最近の更新があるか、長く止まっていないか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ライセンス</td><td className="border border-slate-200 px-3 py-2">配布サイト、LICENSEファイル</td><td className="border border-slate-200 px-3 py-2">商用利用の可否と、表示やソースコード公開の条件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">既知の脆弱性</td><td className="border border-slate-200 px-3 py-2">npm auditなどの検査</td><td className="border border-slate-200 px-3 py-2">修正された版があるか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対応する版</td><td className="border border-slate-200 px-3 py-2">公式の説明</td><td className="border border-slate-200 px-3 py-2">使っている言語の版に対応しているか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">依存関係の数</td><td className="border border-slate-200 px-3 py-2">導入後の一覧</td><td className="border border-slate-200 px-3 py-2">必要な機能に対して、増えすぎていないか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">説明書</td><td className="border border-slate-200 px-3 py-2">公式サイト</td><td className="border border-slate-200 px-3 py-2">使い方の例と、変更の履歴があるか</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            npm auditは、プロジェクトの依存関係の一覧を送り、既知の脆弱性の報告を受け取る命令です。ライセンスの種類と条件は、<Link href="/knowledge/oss/" className="text-blue-600 hover:underline">OSSとは</Link>で説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習と転職での見られ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習では、まず標準ライブラリを使い、足りない部分を外部ライブラリで補う順序をおすすめします。何が言語の機能で、何がライブラリの機能なのかを区別できるようになり、ほかの環境に移ったときにも応用しやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            選考では、使ったライブラリの名前だけでなく、「なぜ選んだか」「ほかの候補と何を比べたか」「更新にどう対応したか」を説明できると、実務での判断力が伝わります。公開するコードには、使用したライブラリと版を書いておくと、読む側が動作を確かめやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月31日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Python公式ドキュメント「The Python Standard Library」：<a href="https://docs.python.org/3/library/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/3/library/index.html</a></li>
            <li>Python公式チュートリアル「Modules」：<a href="https://docs.python.org/3/tutorial/modules.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/3/tutorial/modules.html</a></li>
            <li>PyPI（登録件数）：<a href="https://pypi.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pypi.org/</a></li>
            <li>Composer「Introduction」：<a href="https://getcomposer.org/doc/00-intro.md" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://getcomposer.org/doc/00-intro.md</a></li>
            <li>npm「npm audit」：<a href="https://docs.npmjs.com/cli/v11/commands/npm-audit" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.npmjs.com/cli/v11/commands/npm-audit</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "フレームワークとは", href: "/knowledge/framework/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "OSSとは", href: "/knowledge/oss/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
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
