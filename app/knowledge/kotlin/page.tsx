import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Kotlinとは？特徴とJavaとの違い、できること、バージョンのサポート期限を実行例で解説【2026年】";
const DESCRIPTION =
  "KotlinはJetBrainsが開発するオープンソースのプログラミング言語で、Androidアプリやサーバーの開発に使われます。Javaとの違い、コンパイラが誤りを見つける実行例、2.0〜2.5の公開日とサポート期限を公式情報で整理します。";
const URL = "/knowledge/kotlin/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "Kotlinの定義と歩み" },
  { id: "example", label: "Kotlinの書き方（実行例）" },
  { id: "safety", label: "実行前に見つかる誤りの例" },
  { id: "java", label: "Javaとの違い" },
  { id: "use", label: "Kotlinでできること" },
  { id: "version", label: "バージョンの公開日とサポート期限" },
  { id: "popularity", label: "利用率と学び方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "KotlinとJavaは、どちらを先に学ぶべきですか？",
    a: "Androidアプリの開発が目的であれば、Kotlinから始められます。既存の業務システムに関わる予定がある場合は、Javaの基礎も学んでおくと、扱える範囲が広がります。",
  },
  {
    q: "Kotlinは無料で使えますか？",
    a: "無料です。Apache 2.0ライセンスで公開されており、公式のFAQでも、今後も無料であると説明されています。",
  },
  {
    q: "KotlinでiPhoneのアプリは作れますか？",
    a: "Kotlin Multiplatformを使うと、処理の部分をAndroidとiOSで共通にできます。画面をどこまで共通にするかは、プロジェクトの方針によって変わります。",
  },
  {
    q: "Kotlinは難しい言語ですか？",
    a: "公式のFAQは、数日で読み書きを始められるように作られているとし、全体として複雑な言語ではないと説明しています。Kotlinらしい書き方や応用的な機能には、もう少し時間がかかるとされています。",
  },
  {
    q: "Kotlinはどの会社が開発していますか？",
    a: "開発ツールを手がけるJetBrainsです。GitHubで公開されており、社外の開発者も開発に参加しています。",
  },
];

export default function KotlinPage() {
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
          { name: "Kotlinとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Kotlinとは？特徴とJavaとの違い、できること、サポート期限を実行例で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Kotlinとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Kotlin（コトリン）は、JetBrainsが開発しているオープンソースのプログラミング言語です。Javaと相互に呼び出すことができ、Androidアプリ、サーバー、複数のOSに対応するアプリの開発に使われています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Androidの開発は、2019年からKotlinを優先する方針（Kotlin-first）で進められています</li>
              <li>・値が入っていない状態（null）による誤りを、実行する前に見つけやすい設計です</li>
              <li>・最新の版は、2026年12月2日に公開された2.5.0です（2026年12月31日時点）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実行例は、2026年12月31日に当サイトがKotlin 2.5.0のコンパイラとJava 21で確認しました。転職市場や求人の探し方は、<Link href="/skill/kotlin/" className="text-blue-600 hover:underline">Kotlinエンジニアの転職ガイド</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "Kotlin公式ドキュメント（FAQ、Kotlin releases、Null safety、Comparison to Java）",
            "Android Developers「Android’s Kotlin-first approach」",
            "Stack Overflow Developer Survey 2025",
            "コードの実行結果は、当サイトで確認しました。",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Kotlinの定義と歩み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式のFAQは、Kotlinを「JVM、Android、JavaScript、Wasm、ネイティブを対象とする、オープンソースの静的型付け言語」と説明しています（当サイト訳）。静的型付けとは、変数や関数で扱うデータの種類を、実行前に確かめる方式です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">時期</th><th className="border border-slate-200 px-3 py-2 text-left">できごと</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2010年</td><td className="border border-slate-200 px-3 py-2">JetBrainsが開発を開始</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2016年2月</td><td className="border border-slate-200 px-3 py-2">最初の正式版1.0を公開</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2019年</td><td className="border border-slate-200 px-3 py-2">GoogleがAndroidの開発でKotlinを優先する方針を開始</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024年5月</td><td className="border border-slate-200 px-3 py-2">2.0.0を公開</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2026年12月</td><td className="border border-slate-200 px-3 py-2">2.5.0を公開</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Kotlin公式「<a href="https://kotlinlang.org/docs/faq.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">FAQ</a>」、Android Developers、GitHubの公開履歴。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ライセンスはApache 2.0で、無料で使えます。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Kotlinの書き方（実行例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データを入れるクラス、条件の分岐、nullの扱いを1つにまとめた例です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`data class Engineer(val name: String, val years: Int, val language: String?)

fun label(e: Engineer): String = when {
    e.years >= 10 -> "ベテラン"
    e.years >= 3 -> "中堅"
    else -> "若手"
}

fun main() {
    val list = listOf(
        Engineer("A", 12, "Java"),
        Engineer("B", 4, null),
        Engineer("C", 1, "Kotlin"),
    )
    for (e in list) {
        // languageがnullのときは「未登録」を使う
        println("\${e.name}: \${label(e)} / \${e.language?.uppercase() ?: "未登録"}")
    }
    println(list.filter { it.years >= 3 }.map { it.name })
    println(list[0].copy(years = 13))
}`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`A: ベテラン / JAVA
B: 中堅 / 未登録
C: 若手 / KOTLIN
[A, B]
Engineer(name=A, years=13, language=Java)`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            先頭の1行（data class）だけで、値の保持、比較、複製、文字での表示ができるクラスになります。<code className="bg-slate-100 px-1 rounded text-sm">String?</code>の「?」は、nullが入る可能性があることを示します。
          </p>
        </section>

        <section id="safety" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実行前に見つかる誤りの例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Kotlinの特徴は、誤りの一部をコンパイル（実行できる形への変換）の段階で止められることです。わざと誤りを含むコードを変換し、コンパイラの反応を確かめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">書いた内容</th><th className="border border-slate-200 px-3 py-2 text-left">コンパイラの反応（要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">nullかもしれない変数の長さを、そのまま調べる</td><td className="border border-slate-200 px-3 py-2">エラー。安全な呼び出し「?.」などを使うよう案内されました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">valで宣言した変数に、別の値を入れる</td><td className="border border-slate-200 px-3 py-2">エラー。valは再代入できないと表示されました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">nullを許さない型（String）に、nullを入れる</td><td className="border border-slate-200 px-3 py-2">エラー。nullは入れられないと表示されました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">決まった種類の結果を分岐する処理で、「失敗」の場合を書き忘れる</td><td className="border border-slate-200 px-3 py-2">エラー。足りない分岐の名前まで示されました</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトがKotlin 2.5.0で確認しました。4つ目はsealed interfaceとwhenを組み合わせた例です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、nullによる誤りが完全になくなるわけではありません。公式の説明では、「!!」による強制的な取り出しや、Javaのコードとの連携などが、発生する原因として挙げられています。
          </p>
        </section>

        <section id="java" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Javaとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Kotlin</th><th className="border border-slate-200 px-3 py-2 text-left">Java</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">nullの扱い</td><td className="border border-slate-200 px-3 py-2">型で区別します</td><td className="border border-slate-200 px-3 py-2">通常の参照型では区別しません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">検査例外（対処を書くことが必須の例外）</td><td className="border border-slate-200 px-3 py-2">ありません</td><td className="border border-slate-200 px-3 py-2">あります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">既存のクラスへの関数の追加</td><td className="border border-slate-200 px-3 py-2">拡張関数で書けます</td><td className="border border-slate-200 px-3 py-2">同じ仕組みはありません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">条件による値の選択</td><td className="border border-slate-200 px-3 py-2">ifがそのまま値になります</td><td className="border border-slate-200 px-3 py-2">三項演算子（a ? b : c）を使います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">静的メンバー（static）</td><td className="border border-slate-200 px-3 py-2">トップレベル関数やcompanion objectで代替します</td><td className="border border-slate-200 px-3 py-2">あります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">相互の呼び出し</td><td className="border border-slate-200 px-3 py-2">Javaのコードを呼び出せます</td><td className="border border-slate-200 px-3 py-2">Kotlinのコードを呼び出せます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Kotlin公式「<a href="https://kotlinlang.org/docs/comparison-to-java.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Comparison to Java</a>」をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式のFAQは、コードの行数がJavaより約40％少なくなるという概算を示しています。開発元による大まかな見積もりであり、書く内容によって変わります。既存のJavaのプロジェクトに、Kotlinのファイルを少しずつ加えることもできます。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Kotlinでできること</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用途</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Androidアプリ</td><td className="border border-slate-200 px-3 py-2">Android Studioは、新しいプロジェクトを標準でKotlinで作成します。画面を作るJetpack Composeは、Kotlin向けに作られています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバー</td><td className="border border-slate-200 px-3 py-2">Spring Bootなど、Java向けのフレームワークを利用できます。Kotlin製のKtorもあります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">複数のOS向けのアプリ</td><td className="border border-slate-200 px-3 py-2">Kotlin Multiplatformで、AndroidとiOSなどのコードの一部を共通にできます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Webの画面</td><td className="border border-slate-200 px-3 py-2">JavaScriptやWasmに変換して動かせます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デスクトップアプリ</td><td className="border border-slate-200 px-3 py-2">JavaFXやSwingなど、Javaの画面用の仕組みを使えます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Kotlin公式FAQ、Android Developers「Android’s Kotlin-first approach」。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            iPhone向けのアプリを中心に開発する場合は、<Link href="/knowledge/swift/" className="text-blue-600 hover:underline">Swiftとは</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">バージョンの公開日とサポート期限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            機能が加わる版（2.x.0）は、おおむね半年ごとに公開されています。2.0.0から2.5.0までの間隔は169〜208日でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">公開日</th><th className="border border-slate-200 px-3 py-2 text-right">前の版からの日数</th><th className="border border-slate-200 px-3 py-2 text-left">標準ライブラリのサポート終了</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2.0.0</td><td className="border border-slate-200 px-3 py-2">2024年5月21日</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2.1.0</td><td className="border border-slate-200 px-3 py-2">2024年11月27日</td><td className="border border-slate-200 px-3 py-2 text-right">190日</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2.2.0</td><td className="border border-slate-200 px-3 py-2">2025年6月23日</td><td className="border border-slate-200 px-3 py-2 text-right">208日</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2.3.0</td><td className="border border-slate-200 px-3 py-2">2025年12月16日</td><td className="border border-slate-200 px-3 py-2 text-right">176日</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2.4.0</td><td className="border border-slate-200 px-3 py-2">2026年6月3日</td><td className="border border-slate-200 px-3 py-2 text-right">169日</td><td className="border border-slate-200 px-3 py-2">2027年12月3日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2.5.0</td><td className="border border-slate-200 px-3 py-2">2026年12月2日</td><td className="border border-slate-200 px-3 py-2 text-right">182日</td><td className="border border-slate-200 px-3 py-2">2028年6月2日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Kotlin公式「<a href="https://kotlinlang.org/docs/releases.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Kotlin releases</a>」とGitHubの公開履歴。日数は当サイトが算出しました。18か月のサポートは、2.4.0以降のJVM向け標準ライブラリのセキュリティ対応が対象です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の版は、2.5.20が2027年3月、2.6.0が2027年6月に予定されています。
          </p>
        </section>

        <section id="popularity" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用率と学び方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年の開発者調査では、Kotlinを使ったと答えた人は全体の10.8％でした。Javaは29.4％です。利用者の規模はJavaの方が大きく、Kotlinの仕事でもJavaのコードを読む場面があります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>ブラウザで試す</strong>：公式のKotlin Playgroundを使うと、導入なしで書いて動かせます。</li>
            <li><strong>基本の文法を学ぶ</strong>：変数、関数、クラス、nullの扱い、リストの操作を順に確認します。</li>
            <li><strong>開発環境を入れる</strong>：Androidアプリを作る場合はAndroid Studio、サーバーの場合はIntelliJ IDEAが、公式に対応しています。</li>
            <li><strong>小さなアプリを作る</strong>：一覧の表示、データの保存、通信の3つを含むものを作ると、実務に近い練習になります。</li>
            <li><strong>非同期処理を学ぶ</strong>：通信などの待ち時間を扱うコルーチンは、Androidでもサーバーでも使われます。</li>
          </ol>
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
            <li>Kotlin公式「FAQ」：<a href="https://kotlinlang.org/docs/faq.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kotlinlang.org/docs/faq.html</a></li>
            <li>Kotlin公式「Kotlin releases」：<a href="https://kotlinlang.org/docs/releases.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kotlinlang.org/docs/releases.html</a></li>
            <li>Kotlin公式「Null safety」：<a href="https://kotlinlang.org/docs/null-safety.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kotlinlang.org/docs/null-safety.html</a></li>
            <li>Kotlin公式「Comparison to Java」：<a href="https://kotlinlang.org/docs/comparison-to-java.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kotlinlang.org/docs/comparison-to-java.html</a></li>
            <li>Android Developers「Android’s Kotlin-first approach」：<a href="https://developer.android.com/kotlin/first" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/kotlin/first</a></li>
            <li>GitHub「JetBrains/kotlin Releases」：<a href="https://github.com/JetBrains/kotlin/releases" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/JetBrains/kotlin/releases</a></li>
            <li>Stack Overflow「Developer Survey 2025 Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Kotlinエンジニアの転職ガイド", href: "/skill/kotlin/" },
              { name: "Javaとは", href: "/knowledge/java/" },
              { name: "Swiftとは", href: "/knowledge/swift/" },
              { name: "ネイティブアプリとは", href: "/knowledge/native-app/" },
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
