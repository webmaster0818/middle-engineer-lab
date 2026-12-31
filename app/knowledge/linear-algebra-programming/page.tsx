import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "プログラミングで使う線形代数とは？必要な範囲と使い道を、Pythonの実行例で解説【2026年】";
const DESCRIPTION =
  "プログラミングで線形代数が使われる場面と、学ぶ範囲を解説します。スキルの類似度、図形の回転、売上のような数値の予測、ページの重要度の計算をPythonで実行した結果と、行列計算の速度の実測を掲載しています。";
const URL = "/knowledge/linear-algebra-programming/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "field", label: "分野別に見る必要度" },
  { id: "vector", label: "ベクトル：似ている度合いを計算する" },
  { id: "matrix", label: "行列：図形の変換をまとめて行う" },
  { id: "equation", label: "連立方程式：データに合う式を求める" },
  { id: "eigen", label: "固有ベクトルと特異値分解：重要な要素を取り出す" },
  { id: "speed", label: "自分で書くか、ライブラリを使うか" },
  { id: "learn", label: "学ぶ順番と目安" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "プログラマーになるには線形代数が必要ですか？",
    a: "必須ではありません。Web開発や業務システムの開発では、直接使わない場面が多くあります。機械学習、3Dグラフィックス、画像処理の仕事を目指す場合は、学ぶ必要性が高くなります。",
  },
  {
    q: "数学が苦手でも学べますか？",
    a: "学べます。証明から始めるのではなく、2つの数値を並べた小さな例をコードで計算し、結果を図に描く方法が取り組みやすいと考えられます。",
  },
  {
    q: "線形代数と微分は、どちらを先に学ぶべきですか？",
    a: "機械学習が目的であれば、データの表し方を理解するために、ベクトルと行列の基本を先に学ぶ方法があります。微分は、モデルの学習の仕組みを理解する段階で必要になります。",
  },
  {
    q: "どのプログラミング言語が向いていますか？",
    a: "PythonはNumPyやSciPyなど、線形代数のライブラリを利用できるため、学習に向いています。3Dグラフィックスが目的であれば、使う開発環境の言語で学ぶ方法もあります。",
  },
  {
    q: "逆行列は計算できる必要がありますか？",
    a: "意味を理解していれば、手計算の練習を重ねる必要性は高くありません。連立方程式を解く場合は、逆行列を求めずに、NumPyのnumpy.linalg.solveのような専用の関数を使えます。",
  },
];

export default function LinearAlgebraProgrammingPage() {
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
          { name: "プログラミングと線形代数" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">プログラミングで使う線形代数とは？必要な範囲と使い道を、Pythonの実行例で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】線形代数はプログラミングのどこで使われるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>線形代数は、数値をまとめて扱うベクトルと行列の数学です。プログラミングでは、機械学習、画像や3Dの処理、検索や推薦の仕組みで使われます。一般的なWeb開発や業務システムの開発では、線形代数を直接使わない場面も多くあります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・最初に学ぶ範囲は、ベクトルの内積、行列の積、連立方程式の3つが目安です</li>
              <li>・当サイトの実測では、300×300の行列の積は、NumPyを使うとPythonの繰り返し処理の約1万倍の速さでした</li>
              <li>・手計算の速さよりも、「どの計算が何を表すか」を理解し、ライブラリを正しく使うことが重要です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、数学の証明ではなく、プログラムでの使い道を説明します。コードは、当サイトがPythonとNumPyで実行して確認しました。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "IPA 基本情報技術者試験 シラバス",
            "scikit-learn・SciPyの公式ドキュメント",
            "計算例と速度は、当サイトが2026年12月31日に実行して確認しました。",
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

        <section id="field" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">分野別に見る必要度</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分野</th><th className="border border-slate-200 px-3 py-2 text-left">線形代数の必要度</th><th className="border border-slate-200 px-3 py-2 text-left">主な使い道</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">機械学習・データ分析</td><td className="border border-slate-200 px-3 py-2">高い</td><td className="border border-slate-200 px-3 py-2">データを行列で表す、予測の計算、次元の削減</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3Dグラフィックス・ゲーム</td><td className="border border-slate-200 px-3 py-2">高い</td><td className="border border-slate-200 px-3 py-2">移動、回転、拡大・縮小、視点の変換</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">画像処理・ロボット制御</td><td className="border border-slate-200 px-3 py-2">高い</td><td className="border border-slate-200 px-3 py-2">画像の変形、位置と向きの計算</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">検索・推薦</td><td className="border border-slate-200 px-3 py-2">中程度</td><td className="border border-slate-200 px-3 py-2">文章や商品の類似度の計算</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Web開発・業務システム</td><td className="border border-slate-200 px-3 py-2">低い</td><td className="border border-slate-200 px-3 py-2">直接使うことは少なく、必要なときに学べばよい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">一般的な目安として当サイトが整理しました。担当する機能によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">基本情報技術者試験のシラバス</a>では、数値計算の用語例として、線形代数、ベクトル、行列、逆行列、固有値、固有ベクトルなどが挙げられています。
          </p>
        </section>

        <section id="vector" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ベクトル：似ている度合いを計算する</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ベクトルは、数値を順番に並べたものです。例えば、5つの技術の経験年数を並べると、1人のスキルを1つのベクトルで表せます。求人が求める経験と、3人の経験がどのくらい似ているかを、コサイン類似度で計算しました。値が1に近いほど、経験の配分が似ています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-right">Java</th><th className="border border-slate-200 px-3 py-2 text-right">Python</th><th className="border border-slate-200 px-3 py-2 text-right">SQL</th><th className="border border-slate-200 px-3 py-2 text-right">AWS</th><th className="border border-slate-200 px-3 py-2 text-right">Docker</th><th className="border border-slate-200 px-3 py-2 text-right">求人との類似度</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">求人</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">－</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">社員A</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">0.992</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社員B</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">0</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">0.959</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社員C</td><td className="border border-slate-200 px-3 py-2 text-right">0</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">0.524</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">説明用に当サイトが作った架空の数値です。</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import numpy as np

job = np.array([5, 1, 4, 2, 2])
a = np.array([5, 1, 4, 3, 2])
print(a @ job / (np.linalg.norm(a) * np.linalg.norm(job)))  # 約0.992`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            <code className="bg-slate-100 px-1 rounded text-sm">@</code>は内積を計算する記号です。文章の検索や商品の推薦でも、対象をベクトルに変換し、同じ計算で似ているものを探す方法が使われます。コサイン類似度は配分の似方を見るため、経験年数の長さそのものは反映しません。
          </p>
        </section>

        <section id="matrix" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">行列：図形の変換をまとめて行う</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            行列は、数値を縦横に並べたものです。行列とベクトルを掛けると、図形の回転や拡大を1回の計算で行えます。点（2, 1）を、原点を中心に反時計回りに90度回転させると、（-1, 2）になりました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`t = np.radians(90)
R = np.array([[np.cos(t), -np.sin(t)],
              [np.sin(t),  np.cos(t)]])
print(np.round(R @ [2, 1], 6))  # [-1.  2.]`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            変換は、掛ける順番によって結果が変わります。同じ点（2, 1）に、横方向の2倍の拡大と90度の回転を行った結果を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">順番</th><th className="border border-slate-200 px-3 py-2 text-left">結果の座標</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">拡大してから回転</td><td className="border border-slate-200 px-3 py-2">（-1, 4）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">回転してから拡大</td><td className="border border-slate-200 px-3 py-2">（-2, 2）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            3Dの処理で図形が思わぬ場所に表示されるときは、変換の順番の誤りが原因の1つとして考えられます。また、NumPyでは<code className="bg-slate-100 px-1 rounded text-sm">*</code>が同じ位置の要素どうしの掛け算、<code className="bg-slate-100 px-1 rounded text-sm">@</code>が行列の積を表します。同じ2つの行列でも結果が異なるため、記号の使い分けに注意が必要です。
          </p>
        </section>

        <section id="equation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">連立方程式：データに合う式を求める</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習時間と点数のような関係を、1本の直線で表す計算にも線形代数が使われます。実際のデータは直線の上にきれいに並ばないため、ずれの2乗の合計が最も小さくなる直線を求めます。<a href="https://scikit-learn.org/stable/modules/linear_model.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">最小二乗法</a>と呼ばれる方法です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`x = np.array([1, 2, 3, 4, 5])
y = np.array([52, 55, 61, 64, 70])
M = np.c_[x, np.ones(5)]
print(np.linalg.lstsq(M, y, rcond=None)[0])  # [ 4.5 46.9]`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            結果は「点数＝4.5×時間＋46.9」でした。1時間増えるごとに4.5点上がる直線です。入力の項目が増えても、行列の列を増やすだけで同じ計算ができます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">計算はできても、結果を信用できない場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            2本の式がほとんど同じ連立方程式では、わずかな誤差で答えが大きく変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">式</th><th className="border border-slate-200 px-3 py-2 text-left">右辺の値</th><th className="border border-slate-200 px-3 py-2 text-left">求めた答え</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">x＋y＝2、x＋1.0001y＝右辺</td><td className="border border-slate-200 px-3 py-2">2.0001</td><td className="border border-slate-200 px-3 py-2">x＝1、y＝1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">x＋y＝2、x＋1.0001y＝右辺</td><td className="border border-slate-200 px-3 py-2">2.0002</td><td className="border border-slate-200 px-3 py-2">x＝0、y＝2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            右辺を0.0001変えただけで、答えが変わりました。この影響の受けやすさは条件数という値で確認でき、この例では約4万です。機械学習でも、ほぼ同じ意味の項目を2つ入れると、係数が不安定になることがあります。
          </p>
        </section>

        <section id="eigen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">固有ベクトルと特異値分解：重要な要素を取り出す</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            固有ベクトルは、行列を掛けても向きが変わらないベクトルです。例えば、4つのページが互いにリンクしているとき、リンクをたどり続けた場合に各ページを見ている割合は、固有ベクトルとして求められます。当サイトの計算例では、100回の掛け算を繰り返した結果と、固有ベクトルから求めた結果が、いずれも38.7％、12.9％、29.0％、19.4％で一致しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            特異値分解は、行列を重要な順に分ける計算です。<a href="https://scikit-learn.org/stable/modules/decomposition.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">主成分分析</a>など、データの項目を減らす処理に使われます。64個の数値で表した手書き数字の画像1,797枚で、項目を減らしたときに残る情報の割合を調べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-right">残す項目の数</th><th className="border border-slate-200 px-3 py-2 text-right">残る情報の割合（寄与率）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">54.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2 text-right">73.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2 text-right">20</td><td className="border border-slate-200 px-3 py-2 text-right">89.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">30</td><td className="border border-slate-200 px-3 py-2 text-right">95.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">64（すべて）</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの計算（scikit-learn付属のデータ）。寄与率は、元のデータのばらつきのうち、残した項目で表せる割合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            項目を64個から20個に減らしても、ばらつきの約9割が残りました。データの保存や学習にかかる負担を減らしたいときに役立つ考え方です。
          </p>
        </section>

        <section id="speed" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自分で書くか、ライブラリを使うか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            行列の積を、Pythonの繰り返し処理とNumPyで計算し、時間を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">行列の大きさ</th><th className="border border-slate-200 px-3 py-2 text-right">繰り返し処理</th><th className="border border-slate-200 px-3 py-2 text-right">NumPy</th><th className="border border-slate-200 px-3 py-2 text-right">速さの比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">100×100</td><td className="border border-slate-200 px-3 py-2 text-right">44.0ミリ秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.009ミリ秒</td><td className="border border-slate-200 px-3 py-2 text-right">約5,000倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">200×200</td><td className="border border-slate-200 px-3 py-2 text-right">356.0ミリ秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.045ミリ秒</td><td className="border border-slate-200 px-3 py-2 text-right">約7,900倍</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">300×300</td><td className="border border-slate-200 px-3 py-2 text-right">1,260.7ミリ秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.127ミリ秒</td><td className="border border-slate-200 px-3 py-2 text-right">約9,900倍</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実測（2026年12月31日、Apple M4、Python 3.9.6、NumPy 2.0.2）。NumPyは21回の中央値です。比は機器とバージョンで変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習のために自分で書いてみることは理解に役立ちますが、実際の開発ではライブラリを使います。より高度な計算には、<a href="https://docs.scipy.org/doc/scipy/tutorial/linalg.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">SciPyの線形代数の機能</a>などがあります。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学ぶ順番と目安</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>ベクトルの足し算と内積</strong>：類似度を計算するコードを書く</li>
            <li><strong>行列の積</strong>：掛ける順番と、行数・列数の関係を確認する</li>
            <li><strong>連立方程式と最小二乗法</strong>：手元のデータに直線を当てはめる</li>
            <li><strong>固有値・特異値分解</strong>：機械学習で必要になった段階で学ぶ</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            最もつまずきやすいのは、行列の大きさが合わないエラーです。NumPyの<code className="bg-slate-100 px-1 rounded text-sm">shape</code>で行数と列数を表示し、計算の前後で確認する習慣を付けると、原因を見つけやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職で機械学習の仕事を目指す場合は、数式を暗記するよりも、ライブラリの計算が何を求めているかを説明できるように準備することをおすすめします。仕事の内容は<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>で説明しています。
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
            <li>IPA「基本情報技術者試験 シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
            <li>scikit-learn公式「Linear Models」：<a href="https://scikit-learn.org/stable/modules/linear_model.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/linear_model.html</a></li>
            <li>scikit-learn公式「Decomposing signals in components」：<a href="https://scikit-learn.org/stable/modules/decomposition.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/decomposition.html</a></li>
            <li>SciPy公式「Linear Algebra」：<a href="https://docs.scipy.org/doc/scipy/tutorial/linalg.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.scipy.org/doc/scipy/tutorial/linalg.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "多層パーセプトロンとは", href: "/knowledge/multilayer-perceptron/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "プログラミングで使う論理的思考", href: "/knowledge/programming-logical-thinking/" },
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
