import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "プログラミングに数学は必要？使う場面と分野別の必要度を、実際のコードで確かめて解説【2027年】";
const DESCRIPTION =
  "プログラミングに必要な数学を、Pythonの標準ライブラリ539ファイルの集計と、余り・切り上げ・誤差・探索の実行例で説明します。分野別の必要度と、基本情報技術者試験の出題範囲、学び直しの順番も整理します。";
const URL = "/knowledge/programming-math/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "survey", label: "Pythonの標準ライブラリで使われている計算を調べた結果" },
  { id: "field", label: "分野別に見る数学の必要度" },
  { id: "examples", label: "仕事でよく使う4つの計算" },
  { id: "error", label: "数学を知らないと気づきにくい、小数の誤差" },
  { id: "exam", label: "基本情報技術者試験で扱う数学" },
  { id: "study", label: "学び直しの順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "数学が苦手でもプログラマーになれますか？",
    a: "Webサイトや業務システムの開発では、中学校の範囲の計算と、条件を正しく組み立てる力が中心です。数学が苦手でも始められます。機械学習や3Dゲームの仕組みを作る仕事では、数学の学習が必要です。",
  },
  {
    q: "文系でもプログラミングはできますか？",
    a: "できます。最初に必要なのは、処理の手順と条件を正確に書く力です。必要になった数学は、目指す分野が決まってから学べます。",
  },
  {
    q: "プログラミングに必要な数学は、どの学年の範囲ですか？",
    a: "一般的な開発では、中学校の範囲が中心です。統計や三角関数は高校、線形代数や機械学習で使う微分は、高校から大学初年度の範囲です。",
  },
  {
    q: "数学の関数は自分で書く必要がありますか？",
    a: "多くの場合は必要ありません。平方根や対数はmath、二分探索はbisectのように、標準ライブラリに用意されています。どの計算が必要かを判断する知識が重要です。",
  },
];

export default function ProgrammingMathPage() {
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
          { name: "プログラミングと数学" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">プログラミングに数学は必要？使う場面と分野別の必要度を、実際のコードで確かめて解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】プログラミングに数学は必要か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>プログラミングを始める段階では、高度な数学は必要ありません。四則演算、割り算の余り、条件の組み合わせ（論理）が分かれば、多くの処理を書けます。一方、機械学習、3Dゲーム、画像処理などでは、線形代数や統計の知識が必要になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Pythonの標準ライブラリ539ファイルのうち、数学関数の<code className="bg-slate-100 px-1 rounded text-sm">math</code>を読み込むのは9ファイル（1.7％）でした</li>
              <li>・同じファイルの中で、条件分岐の<code className="bg-slate-100 px-1 rounded text-sm">if</code>は19,042か所、値の比較は13,738か所ありました</li>
              <li>・数学の知識がないと気づきにくい誤りの代表は、小数の計算の誤差です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「数学が苦手だとプログラマーになれないか」という疑問に対し、本記事では、実際のコードで使われている計算を調べて答えます。行列やベクトルの使い道は<Link href="/knowledge/linear-algebra-programming/" className="text-blue-600 hover:underline">線形代数はプログラミングのどこで使われるか</Link>で詳しく説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "Python公式文書、IPA「基本情報技術者試験 シラバス」",
            "標準ライブラリの集計と計算例は、当サイトがPython 3.9.6で2027年1月2日に実行",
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

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Pythonの標準ライブラリで使われている計算を調べた結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonに付属する標準ライブラリは、ファイル操作、通信、日付の計算などを行うプログラムの集まりです。当サイトは、そのソースコードを解析し、使われている計算を数えました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">調べた項目</th><th className="border border-slate-200 px-2 py-2 text-right">結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">対象のファイル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">539ファイル</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">math</code>（平方根、三角関数、対数など）を読み込むファイル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">9ファイル（1.7％）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">math</code>・<code className="bg-slate-100 px-1 rounded text-sm">random</code>・<code className="bg-slate-100 px-1 rounded text-sm">statistics</code>など7種類のいずれかを読み込むファイル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">17ファイル（3.2％）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">条件分岐（<code className="bg-slate-100 px-1 rounded text-sm">if</code>文）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">19,042か所</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">値の比較（等しい、大きいなど）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13,738か所</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">条件の組み合わせ（<code className="bg-slate-100 px-1 rounded text-sm">and</code>・<code className="bg-slate-100 px-1 rounded text-sm">or</code>）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">3,418か所</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">割り算（<code className="bg-slate-100 px-1 rounded text-sm">/</code>と<code className="bg-slate-100 px-1 rounded text-sm">//</code>）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">296か所</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Python 3.9.6の標準ライブラリを、2027年1月2日に当サイトが集計しました。テスト用のファイルと、開発環境・画面表示用の一部（idlelib、tkinterなど）は除いています。7種類は math、cmath、statistics、fractions、decimal、random、numbers です。C言語で書かれた部分は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            汎用的な処理の大半は、計算よりも「条件を正しく書くこと」で成り立っています。この結果は1つのライブラリの例で、数値計算を目的とするプログラムでは割合が変わります。
          </p>
        </section>

        <section id="field" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">分野別に見る数学の必要度</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分野</th><th className="border border-slate-200 px-3 py-2 text-left">主に使う数学</th><th className="border border-slate-200 px-3 py-2 text-left">必要度の目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Webサイト・業務システム</td><td className="border border-slate-200 px-3 py-2">四則演算、余り、割合、論理</td><td className="border border-slate-200 px-3 py-2">中学校の範囲が中心です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データ分析</td><td className="border border-slate-200 px-3 py-2">平均、標準偏差、相関、検定</td><td className="border border-slate-200 px-3 py-2">統計の基礎が必要です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機械学習・AI開発</td><td className="border border-slate-200 px-3 py-2">線形代数、微分、確率・統計</td><td className="border border-slate-200 px-3 py-2">仕組みを理解して改良する仕事では、大学初年度の範囲が必要です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3Dゲーム・画像処理</td><td className="border border-slate-200 px-3 py-2">ベクトル、行列、三角関数</td><td className="border border-slate-200 px-3 py-2">高校の範囲に加え、行列を使います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">暗号・数値計算の開発</td><td className="border border-slate-200 px-3 py-2">整数論、誤差の解析など</td><td className="border border-slate-200 px-3 py-2">専門的な知識が必要です</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。同じ分野でも、既製のライブラリを使う仕事と、仕組みを作る仕事では、必要な範囲が異なります。</p>
        </section>

        <section id="examples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕事でよく使う4つの計算</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">割り算の余り：曜日や、順番の繰り返し</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日曜日を0、土曜日を6とすると、土曜日の10日後は<code className="bg-slate-100 px-1 rounded text-sm">(6 + 10) % 7</code>で計算できます。結果は2で、火曜日です。表の行を3色で順に塗り分ける処理も、行番号を3で割った余りで書けます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">切り上げ：ページ数の計算</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            101件のデータを1ページに20件ずつ表示する場合、必要なページ数は6です。切り捨ての割り算を使うと5になり、最後の1件が表示されません。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`items, per = 101, 20
items // per               # 5（切り捨て。1件が表示されない）
(items + per - 1) // per   # 6（切り上げ）`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">論理：条件の書き換え</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            「会員であり、かつ購入済み」ではない、という条件は、「会員でない、または購入済みでない」と同じです。これをド・モルガンの法則と呼びます。2つの条件の真偽4通りをすべて試し、結果が一致することを確認しました。否定の条件を誤ると、対象者を逆に選ぶ不具合につながります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">計算量：データが増えたときの速さ</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            並べ替え済みのデータから値を探すとき、先頭から順に比べる方法と、中央の値と比べて範囲を半分にしていく方法（二分探索）の、最も多い比較回数を数えました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">データの件数</th><th className="border border-slate-200 px-2 py-2 text-right">先頭から探す</th><th className="border border-slate-200 px-2 py-2 text-right">二分探索</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">100件</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">100回</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">7回</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">1万件</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10,000回</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">14回</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">100万件</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">1,000,000回</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20回</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            件数が1万倍になっても、二分探索の回数は7回から20回にしか増えません。この関係を表すのが対数です。Pythonでは、二分探索を行う<a href="https://docs.python.org/ja/3/library/bisect.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline"><code className="bg-slate-100 px-1 rounded text-sm">bisect</code></a>が用意されており、自分で式を書く必要はありません。
          </p>
        </section>

        <section id="error" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数学を知らないと気づきにくい、小数の誤差</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の計算は、いずれもPythonで実行した結果です。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">コード</th><th className="border border-slate-200 px-3 py-2 text-left">想定しやすい結果</th><th className="border border-slate-200 px-3 py-2 text-left">実際の結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">0.1 + 0.2 == 0.3</code></td><td className="border border-slate-200 px-3 py-2">真</td><td className="border border-slate-200 px-3 py-2">偽</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">int(19.99 * 100)</code></td><td className="border border-slate-200 px-3 py-2">1999</td><td className="border border-slate-200 px-3 py-2">1998</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">int(0.29 * 100)</code></td><td className="border border-slate-200 px-3 py-2">29</td><td className="border border-slate-200 px-3 py-2">28</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">round(2.5)</code></td><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2">2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンピューターは小数を2進数で表すため、0.1や19.99を正確に保存できません。<a href="https://docs.python.org/ja/3/tutorial/floatingpoint.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Pythonの公式文書</a>も、2進法の浮動小数点数の性質だと説明しています。<code className="bg-slate-100 px-1 rounded text-sm">round(2.5)</code>が2になるのは、ちょうど中間の値を偶数の側に丸める仕様のためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            金額を扱う処理では、円や銭などの最小単位の整数で計算するか、10進数で計算する<code className="bg-slate-100 px-1 rounded text-sm">decimal</code>を使います。<code className="bg-slate-100 px-1 rounded text-sm">Decimal("0.1") + Decimal("0.2")</code>は、<code className="bg-slate-100 px-1 rounded text-sm">Decimal("0.3")</code>と等しくなりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            もう1つの例が、番号の重複です。365通りの番号を無作為に割り当てると、23件で、どれかが重複する確率が50.7％になります。番号の桁数を決めるときに、確率の考え方が役立ちます。
          </p>
        </section>

        <section id="exam" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本情報技術者試験で扱う数学</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT職の基礎を問う<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">基本情報技術者試験のシラバス</a>では、最初の大分類「基礎理論」に数学が含まれています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">主な内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">離散数学</td><td className="border border-slate-200 px-3 py-2">2進数・16進数、負の数と小数の表現、誤差、集合、論理演算</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">確率と統計</td><td className="border border-slate-200 px-3 py-2">順列・組合せ、確率、平均値、標準偏差、相関、回帰分析、仮説検定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">数値計算・数値解析</td><td className="border border-slate-200 px-3 py-2">行列、ベクトル、対数、三角関数、二分法、丸め誤差</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2">グラフ理論、待ち行列理論、最適化問題</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            範囲は広く見えますが、日常の開発で使う機会が多いのは、離散数学の項目です。試験の対策をする場合も、2進数と論理演算から始めると、ほかの分野の理解に役立ちます。
          </p>
        </section>

        <section id="study" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学び直しの順番</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>プログラミングの入門を先に始め、四則演算・余り・条件分岐を使った処理を書く</li>
            <li>2進数、論理演算、小数の誤差を学ぶ</li>
            <li>データを扱う仕事を目指す場合は、平均・標準偏差・相関などの統計を学ぶ</li>
            <li>機械学習や3Dを目指す場合は、線形代数と微分へ進む</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">順番は当サイトの整理です。数学の学習を終えてからプログラミングを始める必要はありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            数学と混同されやすい能力に、手順を筋道立てて組み立てる力があります。詳しくは<Link href="/knowledge/programming-logical-thinking/" className="text-blue-600 hover:underline">プログラミングと論理的思考</Link>で説明しています。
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
            <li>IPA「基本情報技術者試験 シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
            <li>Python「浮動小数点演算、その問題と制限」：<a href="https://docs.python.org/ja/3/tutorial/floatingpoint.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/tutorial/floatingpoint.html</a></li>
            <li>Python「math」：<a href="https://docs.python.org/ja/3/library/math.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/library/math.html</a></li>
            <li>Python「bisect」：<a href="https://docs.python.org/ja/3/library/bisect.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/library/bisect.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "線形代数とプログラミング", href: "/knowledge/linear-algebra-programming/" },
              { name: "プログラミングと論理的思考", href: "/knowledge/programming-logical-thinking/" },
              { name: "機械学習の入門", href: "/knowledge/machine-learning-basics/" },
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
