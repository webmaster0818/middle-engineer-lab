import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "教師あり学習と教師なし学習の違いとは？使い分けと代表的な手法を同じデータで実測比較【2026年】";
const DESCRIPTION =
  "教師あり学習は正解の付いたデータから予測を学び、教師なし学習は正解のないデータから構造を見つけます。4種類のデータで両方を試した結果、正解ラベルの件数と正解率の関係、使い分けの手順、強化学習との違いを説明します。";
const URL = "/knowledge/supervised-vs-unsupervised/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "教師あり学習と教師なし学習の比較表" },
  { id: "test", label: "同じデータで両方を試した結果" },
  { id: "k", label: "教師なし学習でグループの数を決める方法" },
  { id: "label", label: "正解ラベルは何件必要か" },
  { id: "choose", label: "使い分けの手順" },
  { id: "others", label: "強化学習・自己教師あり学習との違い" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ディープラーニングは教師あり学習ですか？",
    a: "ディープラーニングは、層の深いニューラルネットワークを使う手法の名前で、学習の方法とは別の分類です。教師あり学習にも、教師なし学習や強化学習にも使われます。",
  },
  {
    q: "教師なし学習のデメリットは何ですか？",
    a: "正解がないため、結果が良いかどうかを数値だけで判断しにくい点です。見つかった集まりが、知りたい分け方と一致するとは限りません。本記事の手書き数字の例では、数字の種類との一致は58.9％でした。",
  },
  {
    q: "クラスタリングと分類の違いは何ですか？",
    a: "分類は、決まった種類のどれにあたるかを、正解から学んで予測する教師あり学習です。クラスタリングは、種類が決まっていないデータを似たものどうしに分ける教師なし学習です。",
  },
  {
    q: "異常検知はどちらの学習ですか？",
    a: "両方の方法があります。過去の異常の記録が十分にあれば教師あり学習を使えます。異常の例が少ない場合は、正常なデータの範囲から外れたものを見つける方法が使われます。",
  },
  {
    q: "初心者はどちらから学ぶとよいですか？",
    a: "正解と比べて結果を確認できる教師あり学習の方が、学んだことを確かめやすいといえます。分類と評価の方法を理解してから、クラスタリングや次元削減に進む順序が考えられます。",
  },
];

export default function SupervisedVsUnsupervisedPage() {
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
          { name: "教師あり学習と教師なし学習の違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">教師あり学習と教師なし学習の違いとは？使い分けと代表的な手法を同じデータで実測比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】教師あり学習と教師なし学習の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>違いは、学習に使うデータに正解（ラベル）が付いているかどうかです。教師あり学習は正解をもとに新しいデータの答えを予測し、教師なし学習は正解を使わずに、データの似たものどうしの集まりや特徴を見つけます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・予測したい答えが決まっていて、正解のデータを用意できるなら教師あり学習が向きます</li>
              <li>・正解がなく、データの傾向や集まりを知りたいなら教師なし学習が向きます</li>
              <li>・手書き数字の分類では、教師ありの正解率が92.0％、教師なしのグループ分けと正解との一致は58.9％でした（当サイト実測）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実測は、2026年12月30日に当サイトがPython 3.9.6とscikit-learn 1.6.1で行いました。使うデータや手法によって、結果は変わります。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "scikit-learn 公式ユーザーガイド",
            "scikit-learnに含まれる公開データ（iris、wine、breast cancer、digits）",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">教師あり学習と教師なし学習の比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">教師あり学習</th><th className="border border-slate-200 px-3 py-2 text-left">教師なし学習</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">学習に使うデータ</td><td className="border border-slate-200 px-3 py-2">入力と正解の組</td><td className="border border-slate-200 px-3 py-2">入力だけ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">目的</td><td className="border border-slate-200 px-3 py-2">新しいデータの答えを予測する</td><td className="border border-slate-200 px-3 py-2">データの構造や集まりを見つける</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な種類</td><td className="border border-slate-200 px-3 py-2">分類、回帰</td><td className="border border-slate-200 px-3 py-2">クラスタリング、次元削減、外れ値の検出</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">代表的な手法</td><td className="border border-slate-200 px-3 py-2">ロジスティック回帰、決定木、SVM、ランダムフォレスト</td><td className="border border-slate-200 px-3 py-2">k-means、階層クラスタリング、主成分分析（PCA）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">用途の例</td><td className="border border-slate-200 px-3 py-2">迷惑メールの判定、売上の予測、画像の分類</td><td className="border border-slate-200 px-3 py-2">顧客のグループ分け、データの可視化、ふだんと違う動きの発見</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">評価の方法</td><td className="border border-slate-200 px-3 py-2">正解と比べて、正解率や誤差を計算できます</td><td className="border border-slate-200 px-3 py-2">正解がないため、まとまりの良さの指標や、人による解釈が必要です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な負担</td><td className="border border-slate-200 px-3 py-2">正解を付ける作業</td><td className="border border-slate-200 px-3 py-2">結果の意味を読み取る作業</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">手法の分類は、scikit-learnの公式ユーザーガイドの構成（Supervised learning／Unsupervised learning）を参考に、当サイトが整理しました。</p>
        </section>

        <section id="test" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じデータで両方を試した結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            正解の付いた4種類の公開データを使い、教師あり学習（ロジスティック回帰）と、教師なし学習（k-means）を比べました。k-meansには正解を渡さず、グループの数だけを指定しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">データ</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-right">グループの数</th><th className="border border-slate-200 px-3 py-2 text-right">教師ありの正解率</th><th className="border border-slate-200 px-3 py-2 text-right">教師なしの一致率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">アヤメの種類（iris）</td><td className="border border-slate-200 px-3 py-2 text-right">150</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2 text-right">96.0％</td><td className="border border-slate-200 px-3 py-2 text-right">83.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ワインの品種（wine）</td><td className="border border-slate-200 px-3 py-2 text-right">178</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2 text-right">98.3％</td><td className="border border-slate-200 px-3 py-2 text-right">96.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">乳がんの診断（breast cancer）</td><td className="border border-slate-200 px-3 py-2 text-right">569</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">98.1％</td><td className="border border-slate-200 px-3 py-2 text-right">90.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手書き数字（digits）</td><td className="border border-slate-200 px-3 py-2 text-right">1,797</td><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2 text-right">92.0％</td><td className="border border-slate-200 px-3 py-2 text-right">58.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。教師ありは5分割の交差検証の平均で、学習に使っていないデータで採点しました。教師なしは全件をグループに分けたあと、正解との対応が最も良くなるようにグループを割り当てて計算した一致率です。採点の条件が違うため、差は目安としてご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ワインのデータでは、正解を一度も使わずに96.6％が品種と一致しました。品種ごとの成分の違いが、データの中にはっきり表れていたためと考えられます。一方、手書き数字では58.9％にとどまりました。k-meansは「見た目の数値が近いもの」をまとめるだけで、「数字の種類で分ける」という目的を知らないためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較に使ったプログラムは次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from sklearn.datasets import load_digits, load_iris, load_wine, load_breast_cancer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.cluster import KMeans
from sklearn.model_selection import cross_val_score
from sklearn.metrics import adjusted_rand_score, silhouette_score
from scipy.optimize import linear_sum_assignment
import numpy as np

for name, load in [("iris", load_iris), ("wine", load_wine),
                   ("cancer", load_breast_cancer), ("digits", load_digits)]:
    X, y = load(return_X_y=True)
    Xs = StandardScaler().fit_transform(X)
    k = len(set(y))
    # 教師あり: 正解ラベルyを使って学習し、未学習のデータで採点
    sup = cross_val_score(make_pipeline(StandardScaler(), LogisticRegression(max_iter=5000)), X, y, cv=5).mean()
    # 教師なし: yを使わずk個に分ける
    c = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(Xs)
    # 採点のときだけyを使い、グループと正解の最もよい対応を探す
    m = np.zeros((k, k), int)
    for a, b in zip(c, y): m[a, b] += 1
    r, s = linear_sum_assignment(-m)
    print(name, len(y), k, f"教師あり{sup:.3f} 教師なし{m[r, s].sum()/len(y):.3f} ARI{adjusted_rand_score(y, c):.3f}")
    if name in ("iris", "wine"): print(m.tolist())
X, y = load_wine(return_X_y=True); Xs = StandardScaler().fit_transform(X)
for k in range(2, 7):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs)
    print("wine k", k, round(silhouette_score(Xs, km.labels_), 3), round(km.inertia_))`}</code></pre>
        </section>

        <section id="k" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">教師なし学習でグループの数を決める方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            k-meansでは、グループの数を人が指定します。目安の1つに、まとまりの良さを表すシルエット係数があります。1に近いほど、グループの中がまとまり、ほかのグループと離れていることを示します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">グループの数（ワイン）</th><th className="border border-slate-200 px-3 py-2 text-right">2</th><th className="border border-slate-200 px-3 py-2 text-right">3</th><th className="border border-slate-200 px-3 py-2 text-right">4</th><th className="border border-slate-200 px-3 py-2 text-right">5</th><th className="border border-slate-200 px-3 py-2 text-right">6</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">シルエット係数</td><td className="border border-slate-200 px-3 py-2 text-right">0.268</td><td className="border border-slate-200 px-3 py-2 text-right">0.285</td><td className="border border-slate-200 px-3 py-2 text-right">0.246</td><td className="border border-slate-200 px-3 py-2 text-right">0.203</td><td className="border border-slate-200 px-3 py-2 text-right">0.196</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。データは標準化しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            最も高いのは3で、実際の品種の数と一致しました。ただし、2との差は0.017と小さく、数値だけで決められるほど明確ではありません。業務で使う場合は、分けた結果を説明できるか、対応を変える意味があるかも合わせて判断します。
          </p>
        </section>

        <section id="label" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">正解ラベルは何件必要か</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            教師あり学習の負担は、正解を付ける作業です。手書き数字のデータで、学習に使う正解の件数を変えて正解率を測りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">正解を付けた件数</th><th className="border border-slate-200 px-3 py-2 text-right">50件</th><th className="border border-slate-200 px-3 py-2 text-right">100件</th><th className="border border-slate-200 px-3 py-2 text-right">200件</th><th className="border border-slate-200 px-3 py-2 text-right">500件</th><th className="border border-slate-200 px-3 py-2 text-right">1,000件</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">正解率</td><td className="border border-slate-200 px-3 py-2 text-right">83.0％</td><td className="border border-slate-200 px-3 py-2 text-right">88.2％</td><td className="border border-slate-200 px-3 py-2 text-right">92.1％</td><td className="border border-slate-200 px-3 py-2 text-right">95.2％</td><td className="border border-slate-200 px-3 py-2 text-right">96.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。ロジスティック回帰を使い、学習データの選び方を変えて10回測った平均です。学習に使わなかった残りのデータで採点しました。前の表の92.0％とは、データの分け方が異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            50件から200件に増やすと9.1ポイント上がりましたが、500件から1,000件に倍増しても1.3ポイントの上昇でした。また、50件でも、正解を使わないk-meansの58.9％を上回っています。最初から大量に正解を付けるのではなく、少ない件数で試し、伸び方を見ながら追加する進め方が考えられます。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使い分けの手順</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>知りたいことを1文で書く</strong>：「解約しそうな顧客を当てたい」なら予測、「顧客にどのような集まりがあるか知りたい」なら構造の発見です。</li>
            <li><strong>正解のデータがあるか確認する</strong>：過去の解約の記録のように、すでに正解がある場合は教師あり学習を検討します。</li>
            <li><strong>正解がない場合は、付けられるかを考える</strong>：少ない件数で足りることもあります。付けられない場合は教師なし学習を検討します。</li>
            <li><strong>結果の使い方を決める</strong>：自動の判定に使うのか、人が分析する材料にするのかで、必要な精度が変わります。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つを組み合わせる方法もあります。教師なし学習で項目の数を減らしてから教師あり学習にかける方法や、一部のデータだけに正解を付けて学習する半教師あり学習が代表例です。
          </p>
        </section>

        <section id="others" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">強化学習・自己教師あり学習との違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">学習の方法</th><th className="border border-slate-200 px-3 py-2 text-left">学習の手がかり</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">教師あり学習</td><td className="border border-slate-200 px-3 py-2">人などが付けた正解</td><td className="border border-slate-200 px-3 py-2">画像の分類、需要の予測</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">教師なし学習</td><td className="border border-slate-200 px-3 py-2">なし（データ自体の構造）</td><td className="border border-slate-200 px-3 py-2">顧客のグループ分け</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">強化学習</td><td className="border border-slate-200 px-3 py-2">行動の結果として得られる報酬</td><td className="border border-slate-200 px-3 py-2">ゲーム、ロボットの制御</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自己教師あり学習</td><td className="border border-slate-200 px-3 py-2">データの一部を隠すなどして、自動で作った正解</td><td className="border border-slate-200 px-3 py-2">文章の続きを予測する言語モデルの事前学習</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            強化学習の仕組みは<Link href="/knowledge/deep-reinforcement-learning/" className="text-blue-600 hover:underline">深層強化学習とは</Link>、AI全体の分類は<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>scikit-learn「Supervised learning」：<a href="https://scikit-learn.org/stable/supervised_learning.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/supervised_learning.html</a></li>
            <li>scikit-learn「Unsupervised learning」：<a href="https://scikit-learn.org/stable/unsupervised_learning.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/unsupervised_learning.html</a></li>
            <li>scikit-learn「Clustering」：<a href="https://scikit-learn.org/stable/modules/clustering.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/clustering.html</a></li>
            <li>scikit-learn「Toy datasets」：<a href="https://scikit-learn.org/stable/datasets/toy_dataset.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/datasets/toy_dataset.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AIの種類", href: "/knowledge/ai-types/" },
              { name: "SVMとは", href: "/knowledge/svm/" },
              { name: "アンサンブル学習とは", href: "/knowledge/ensemble-learning/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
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
