import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "量子機械学習とは？仕組みと課題を、5種類のデータで従来の手法と比べて検証【2026年】";
const DESCRIPTION =
  "量子機械学習は、量子コンピュータの計算を機械学習に利用する研究分野です。仕組みと主な手法を整理し、量子カーネルのシミュレーションを5種類のデータで従来のSVMと比べた正解率、実用化に向けた課題を説明します。";
const URL = "/knowledge/quantum-machine-learning/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "量子機械学習の意味と位置づけ" },
  { id: "method", label: "代表的な2つの手法" },
  { id: "test", label: "5種類のデータで従来の手法と比べた結果" },
  { id: "code", label: "量子カーネルの計算プログラム" },
  { id: "issue", label: "実用化に向けた課題" },
  { id: "learn", label: "学び方と仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "量子機械学習は、普通の機械学習より速いですか？",
    a: "常に速いわけではありません。特定の問題で有利になることを示す研究はありますが、データの読み込みや測定にかかる時間も含めて比べる必要があります。",
  },
  {
    q: "量子コンピュータがなくても学べますか？",
    a: "学べます。量子ビットが少ない回路は、通常のパソコンで再現できます。本記事の実測も、2〜10量子ビットの計算をパソコンで行ったものです。",
  },
  {
    q: "量子機械学習に必要な数学は何ですか？",
    a: "線形代数、確率、複素数の基礎が中心です。量子力学の全体を先に学ばなくても、小さな回路の計算から始められます。",
  },
  {
    q: "量子機械学習は、ChatGPTのような生成AIに使われていますか？",
    a: "今回確認した資料には、一般に提供されている生成AIで量子コンピュータが使われていることを示す記載はありませんでした。",
  },
  {
    q: "量子カーネルとRBFカーネルの違いは何ですか？",
    a: "どちらも2つのデータの似ている度合いを数値にします。RBFカーネルは距離から計算し、量子カーネルはデータを置き換えた量子の状態の重なりから求めます。",
  },
];

export default function QuantumMachineLearningPage() {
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
          { name: "量子機械学習とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">量子機械学習とは？仕組みと課題を、従来の手法と比べて検証</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】量子機械学習とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>量子機械学習とは、量子コンピュータの計算を、データの分類や予測などの機械学習に利用する研究分野です。論文では期待と課題の両方が示されており、あらゆるデータで従来の手法より優れることが確かめられた段階ではありません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・代表的な方法は、データを量子の状態に置き換えて似ている度合いを測る「量子カーネル」と、量子回路の調整値を学習する「変分量子回路」です</li>
              <li>・当サイトが5種類のデータで試した範囲では、量子カーネルの正解率は、いずれも従来のRBFカーネルのSVMを下回りました</li>
              <li>・学ぶ場合は、線形代数と機械学習の基礎を先に身につけると理解しやすくなります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実測は、量子コンピュータの実機ではなく、計算の誤差やノイズのない条件を通常のパソコンで再現したものです。実機の性能を示すものではありません。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "量子機械学習に関する論文5本（arXivで公開されている要旨）",
            "scikit-learnに含まれる公開データ（iris、wine、breast cancer）と、人工データの生成機能（moons、circles）",
            "正解率などの数値は、当サイトが作成したプログラムで測定しました。",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">量子機械学習の意味と位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            通常のコンピュータは、0か1のどちらかを表すビットで計算します。量子コンピュータの量子ビットは、0と1を重ね合わせた状態を扱えます。n個の量子ビットの状態を表すには、2のn乗個の数値が必要です。この大きな空間を機械学習に生かそうとするのが、量子機械学習の基本的な発想です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">データ</th><th className="border border-slate-200 px-3 py-2 text-left">計算する機械</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">通常のデータ</td><td className="border border-slate-200 px-3 py-2">通常のコンピュータ</td><td className="border border-slate-200 px-3 py-2">一般的な機械学習</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">通常のデータ</td><td className="border border-slate-200 px-3 py-2">量子コンピュータ</td><td className="border border-slate-200 px-3 py-2">量子カーネルによる分類（本記事で扱う内容）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">量子的なデータ</td><td className="border border-slate-200 px-3 py-2">通常のコンピュータ</td><td className="border border-slate-200 px-3 py-2">量子の実験結果を機械学習で分析する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">量子的なデータ</td><td className="border border-slate-200 px-3 py-2">量子コンピュータ</td><td className="border border-slate-200 px-3 py-2">量子の状態をそのまま学習に使う</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトによる整理です。「量子機械学習」は、1行目を除く範囲を広く指す場合と、量子コンピュータを使うものだけを指す場合があります。</p>
        </section>

        <section id="method" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代表的な2つの手法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2018年に公開された論文「Supervised learning with quantum enhanced feature spaces」は、超伝導方式の量子プロセッサを使い、次の2つの方法を実験で示しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-left">量子コンピュータの役割</th><th className="border border-slate-200 px-3 py-2 text-left">通常のコンピュータの役割</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">量子カーネル</td><td className="border border-slate-200 px-3 py-2">2つのデータが、量子の状態としてどれだけ重なるかを測る</td><td className="border border-slate-200 px-3 py-2">測った値を使って、SVMで分類の境界を決める</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">変分量子回路</td><td className="border border-slate-200 px-3 py-2">調整できる値を持つ回路で、予測の結果を出す</td><td className="border border-slate-200 px-3 py-2">誤差が小さくなるように、回路の値を更新する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらも、量子コンピュータだけで完結せず、通常のコンピュータと分担します。SVMの仕組みは、<Link href="/knowledge/svm/" className="text-blue-600 hover:underline">SVMとは</Link>で説明しています。
          </p>
        </section>

        <section id="test" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">5種類のデータで従来の手法と比べた結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            量子カーネルの計算をPythonで再現し、同じSVMで従来のカーネルと正解率を比べました。量子ビットの数は、データの項目数に合わせて2個または4個です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">データ</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-right">量子カーネル</th><th className="border border-slate-200 px-3 py-2 text-right">RBFカーネル</th><th className="border border-slate-200 px-3 py-2 text-right">線形カーネル</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">三日月形（moons）</td><td className="border border-slate-200 px-3 py-2 text-right">200</td><td className="border border-slate-200 px-3 py-2 text-right">95.0％</td><td className="border border-slate-200 px-3 py-2 text-right">99.5％</td><td className="border border-slate-200 px-3 py-2 text-right">86.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">二重の円（circles）</td><td className="border border-slate-200 px-3 py-2 text-right">200</td><td className="border border-slate-200 px-3 py-2 text-right">98.0％</td><td className="border border-slate-200 px-3 py-2 text-right">99.0％</td><td className="border border-slate-200 px-3 py-2 text-right">43.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アヤメの種類（iris）</td><td className="border border-slate-200 px-3 py-2 text-right">150</td><td className="border border-slate-200 px-3 py-2 text-right">89.3％</td><td className="border border-slate-200 px-3 py-2 text-right">95.3％</td><td className="border border-slate-200 px-3 py-2 text-right">97.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ワインの品種（wine）</td><td className="border border-slate-200 px-3 py-2 text-right">178</td><td className="border border-slate-200 px-3 py-2 text-right">92.7％</td><td className="border border-slate-200 px-3 py-2 text-right">97.2％</td><td className="border border-slate-200 px-3 py-2 text-right">96.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">乳がんの診断（breast cancer）</td><td className="border border-slate-200 px-3 py-2 text-right">569</td><td className="border border-slate-200 px-3 py-2 text-right">95.3％</td><td className="border border-slate-200 px-3 py-2 text-right">96.3％</td><td className="border border-slate-200 px-3 py-2 text-right">96.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（Python 3.9.6、scikit-learn 1.6.1、NumPy 2.0.2）。5分割の交差検証の平均です。設定値は、学習用のデータの中だけで選びました。wineとbreast cancerは、主成分分析で4項目に減らしています。2回実行し、同じ値になることを確かめました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            直線では分けられない二重の円では、量子カーネルも98.0％と高い正解率になりました。複雑な境界を作れることは確認できます。一方、RBFカーネルを上回ったデータはなく、irisとwineでは線形カーネルにも届きませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この結果は、使った回路と小さなデータに限ったものです。それでも、「量子を使えば正解率が上がる」とは限らないことがわかります。2020年に公開された論文「Power of data in quantum machine learning」も、データから学習することで、通常の機械学習が量子モデルに匹敵する場合があることを示しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">量子カーネルの計算プログラム</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データを量子の状態に置き換え、2つの状態の重なりを計算する部分です。上の論文の回路を参考に、隣り合う量子ビットだけを関連づける形に簡略化しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)

def state(x):
    """n個の量子ビットにデータxを2回埋め込んだ状態ベクトルを返す"""
    n = len(x)
    bits = (np.arange(2**n)[:, None] >> np.arange(n)[::-1]) & 1
    z = 1 - 2 * bits                       # 各量子ビットのZの値（+1 / -1）
    phase = z @ x
    for i in range(n - 1):                 # 隣どうしの量子ビットを関連づける
        phase = phase + (np.pi - x[i]) * (np.pi - x[i+1]) * z[:, i] * z[:, i+1]
    Hn = np.array([[1.0]])
    for _ in range(n): Hn = np.kron(Hn, H)
    s = np.zeros(2**n, complex); s[0] = 1
    for _ in range(2):
        s = np.exp(1j * phase) * (Hn @ s)
    return s

def qkernel(A, B):
    SA = np.array([state(a) for a in A]); SB = np.array([state(b) for b in B])
    return np.abs(SA.conj() @ SB.T) ** 2   # 2つの状態の重なり`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            状態を表す配列の長さは、量子ビットの数をnとすると2のn乗です。1つの数値を16バイトで保存する場合、30量子ビットで16GiB、40量子ビットでは16,384GiB（16TiB）のメモリが必要になります。通常のパソコンで状態をそのまま再現できるのは、30個前後までが目安です。
          </p>
        </section>

        <section id="issue" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実用化に向けた課題</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">測定の回数が必要になる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            実機では、重なりの値を直接読み取れません。同じ回路を何度も動かし、特定の結果が出た割合から推定します。irisの150件では、データの組み合わせが11,175通りあります。1組を1,000回ずつ測ると、合計で約1,118万回の測定が必要です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">1組あたりの測定回数</th><th className="border border-slate-200 px-3 py-2 text-right">カーネル値の誤差（平均）</th><th className="border border-slate-200 px-3 py-2 text-right">測定の合計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">100回</td><td className="border border-slate-200 px-3 py-2 text-right">0.0199</td><td className="border border-slate-200 px-3 py-2 text-right">約112万回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000回</td><td className="border border-slate-200 px-3 py-2 text-right">0.0063</td><td className="border border-slate-200 px-3 py-2 text-right">約1,118万回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10,000回</td><td className="border border-slate-200 px-3 py-2 text-right">0.0020</td><td className="border border-slate-200 px-3 py-2 text-right">約1億1,175万回</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの計算。測定回数による偶然の誤差だけを再現しており、装置のノイズは含みません。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">量子ビットを増やすと、値の差が見えにくくなる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            無作為に作った60件のデータで、異なるデータどうしの重なりの平均を調べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">量子ビットの数</th><th className="border border-slate-200 px-3 py-2 text-right">2</th><th className="border border-slate-200 px-3 py-2 text-right">4</th><th className="border border-slate-200 px-3 py-2 text-right">6</th><th className="border border-slate-200 px-3 py-2 text-right">8</th><th className="border border-slate-200 px-3 py-2 text-right">10</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">重なりの平均</td><td className="border border-slate-200 px-3 py-2 text-right">0.2892</td><td className="border border-slate-200 px-3 py-2 text-right">0.0805</td><td className="border border-slate-200 px-3 py-2 text-right">0.0217</td><td className="border border-slate-200 px-3 py-2 text-right">0.0048</td><td className="border border-slate-200 px-3 py-2 text-right">0.0012</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。本記事の回路に、0からπまでの無作為な値を入れた場合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            10量子ビットでは平均0.0012でした。1,000回測っても、目的の結果が出るのは平均で約1回です。似ているデータと似ていないデータを区別するには、さらに多くの測定が必要になります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">学習が進みにくくなる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            変分量子回路では、量子ビットが増えると、調整の手がかりになる勾配が非常に小さくなる場合があります。2018年の論文「Barren plateaus in quantum neural network training landscapes」は、広い範囲の無作為な回路で、この現象が起こることを示しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">装置のノイズ</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            2018年に公開された論文「Quantum Computing in the NISQ era and beyond」は、50〜100量子ビット規模の装置について、ノイズのために確実に実行できる回路の大きさが限られると述べています。誤りを訂正しながら計算する技術は、長期的な目標とされています。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学び方と仕事との関係</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>線形代数を学ぶ</strong>：ベクトル、行列の掛け算、複素数を扱えるようにします。本記事の計算は、ほとんどが行列とベクトルの計算です。</li>
            <li><strong>機械学習の基礎を学ぶ</strong>：分類、交差検証、カーネルの考え方を理解します。比較の基準になる従来の手法を正しく使えることが前提です。</li>
            <li><strong>小さな回路を再現する</strong>：2量子ビットの計算をPythonで書き、結果を手計算と比べます。</li>
            <li><strong>論文の条件を確認する</strong>：データの種類、量子ビットの数、実機かシミュレーションか、何と比べたのかを確認します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務で機械学習を担当したい場合は、まず通常の機械学習で課題を解決できる力が求められます。関連する職種は、<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>と<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>で説明しています。量子機械学習を専門にする場合は、企業や大学の研究職の募集要件を個別に確認してください。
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
            <li>Havlicek ほか「Supervised learning with quantum enhanced feature spaces」（2018年）：<a href="https://arxiv.org/abs/1804.11326" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1804.11326</a></li>
            <li>Huang ほか「Power of data in quantum machine learning」（2020年）：<a href="https://arxiv.org/abs/2011.01938" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/2011.01938</a></li>
            <li>McClean ほか「Barren plateaus in quantum neural network training landscapes」（2018年）：<a href="https://arxiv.org/abs/1803.11173" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1803.11173</a></li>
            <li>Preskill「Quantum Computing in the NISQ era and beyond」（2018年）：<a href="https://arxiv.org/abs/1801.00862" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1801.00862</a></li>
            <li>Biamonte ほか「Quantum Machine Learning」（2016年）：<a href="https://arxiv.org/abs/1611.09347" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1611.09347</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SVMとは", href: "/knowledge/svm/" },
              { name: "深層強化学習とは", href: "/knowledge/deep-reinforcement-learning/" },
              { name: "教師あり学習と教師なし学習の違い", href: "/knowledge/supervised-vs-unsupervised/" },
              { name: "AIの種類", href: "/knowledge/ai-types/" },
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
