import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SVM（サポートベクターマシン）とは？機械学習での仕組みとカーネル・Cの選び方を実測つきで解説【2026年】";
const DESCRIPTION =
  "SVM（サポートベクターマシン）は、2つのグループの間隔が最も広くなる境界線を引く機械学習の手法です。マージンの計算例、カーネル4種類の正解率、Cとgammaの影響、データ件数と学習時間の関係を、scikit-learnの実測結果で説明します。";
const URL = "/knowledge/svm/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "structure", label: "SVMの仕組み：マージンとサポートベクター" },
  { id: "kernel", label: "カーネルの種類と正解率の比較" },
  { id: "scaling", label: "標準化の有無による違い" },
  { id: "params", label: "Cとgammaの決め方" },
  { id: "speed", label: "データ件数と学習時間" },
  { id: "merit", label: "SVMの長所と短所" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SVMは教師あり学習ですか？",
    a: "分類と回帰に使うSVMは、正解の付いたデータで学習する教師あり学習です。外れ値の検出に使うOne-Class SVMは、正解を付けずに学習します。",
  },
  {
    q: "SVMとSVCの違いは何ですか？",
    a: "SVMは手法全体の名称で、SVCはscikit-learnで分類に使うクラスの名前です。回帰にはSVR、線形の分類にはLinearSVCなどが用意されています。",
  },
  {
    q: "SVMで3つ以上のグループを分類できますか？",
    a: "分類できます。scikit-learnのSVCは、2グループずつの組み合わせで学習する方式（one-vs-one）で多クラス分類に対応しています。本記事の手書き数字は10グループの分類です。",
  },
  {
    q: "SVMは現在も使われていますか？",
    a: "scikit-learnの現行版でも提供されており、件数が多くない表形式のデータなどで選択肢になります。利用割合を示す公的な統計は、当サイトでは確認できていません。",
  },
  {
    q: "SVMとロジスティック回帰はどちらがよいですか？",
    a: "データによって異なります。本記事の実測では、円状のデータでSVM（RBF）が大きく上回り、乳がんの診断データではほぼ同じでした。確率が必要な場合は、ロジスティック回帰の方が扱いやすいといえます。",
  },
];

export default function SvmPage() {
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
          { name: "SVMとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">SVM（サポートベクターマシン）とは？機械学習での仕組みとカーネル・Cの選び方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SVM（サポートベクターマシン）とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SVM（Support Vector Machine：サポートベクターマシン）とは、グループの間隔（マージン）が最も広くなる位置に境界を引く、機械学習の教師あり学習の手法です。分類のほか、回帰や外れ値の検出にも使われます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・境界の位置を決めるのは、境界に近い一部のデータ（サポートベクター）だけです</li>
              <li>・直線で分けられないデータも、カーネルを使うと分類できます。円状のデータでは、線形カーネルの正解率が50.8％、RBFカーネルが99.6％でした（当サイト実測）</li>
              <li>・件数が増えると学習時間が大きく伸びます。1,000件で0.01秒、16,000件では1.79秒でした（同）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実測は、2026年12月30日に当サイトがApple M4のMac（Python 3.9.6、scikit-learn 1.6.1）で行いました。別のデータや環境では、結果が変わる場合があります。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "scikit-learn公式ドキュメント「Support Vector Machines」「SVC」",
            "実測のデータは、scikit-learnに付属する乳がんの診断データ・手書き数字と、当サイトが生成したデータです。",
            "正解率は同じプログラムを2回実行し、同じ値になることを確認しました。学習時間は実行のたびに変わります。",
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

        <section id="structure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SVMの仕組み：マージンとサポートベクター</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つのグループを分ける直線は何本も引けます。SVMは、その中から両方のグループまでの間隔が最も広い直線を選びます。この間隔をマージン、境界に最も近いデータをサポートベクターと呼びます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            6つの点を使った例で確かめます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import numpy as np
from sklearn.svm import SVC
X = np.array([[1, 1], [2, 1], [1, 2], [4, 4], [5, 4], [4, 5]])
y = np.array([0, 0, 0, 1, 1, 1])
m = SVC(kernel="linear", C=1000).fit(X, y)
w, b = m.coef_[0], m.intercept_[0]
print("w =", w.round(3), " b =", round(b, 3))
print("サポートベクター:", m.support_vectors_.tolist())
print("マージンの幅:", round(2 / np.linalg.norm(w), 3))
print("[3, 2] の判定:", m.predict([[3, 2]])[0])
print("[3, 4] の判定:", m.predict([[3, 4]])[0])`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`w = [0.4 0.4]  b = -2.2
サポートベクター: [[2.0, 1.0], [1.0, 2.0], [4.0, 4.0]]
マージンの幅: 3.536
[3, 2] の判定: 0
[3, 4] の判定: 1`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            6点のうち、サポートベクターは3点だけでした。残りの3点を取り除いて学習し直しても、境界は変わりません。境界の式は0.4×x＋0.4×y−2.2＝0で、マージンの幅は2÷√(0.4²＋0.4²)＝約3.54と計算できます。
          </p>
        </section>

        <section id="kernel" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">カーネルの種類と正解率の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            カーネルは、2つのデータの近さを測る関数です。直線では分けられないデータも、カーネルを使うことで曲線の境界で分けられます。scikit-learnのSVCでは、RBFカーネルが初期設定です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-right">円状のデータ（1,000件・2項目）</th><th className="border border-slate-200 px-3 py-2 text-right">乳がんの診断データ（569件・30項目）</th><th className="border border-slate-200 px-3 py-2 text-right">手書き数字（1,797枚・64項目）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">SVM 線形（linear）</td><td className="border border-slate-200 px-3 py-2 text-right">50.8％</td><td className="border border-slate-200 px-3 py-2 text-right">97.5％</td><td className="border border-slate-200 px-3 py-2 text-right">97.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SVM 多項式（poly、3次）</td><td className="border border-slate-200 px-3 py-2 text-right">59.7％</td><td className="border border-slate-200 px-3 py-2 text-right">89.8％</td><td className="border border-slate-200 px-3 py-2 text-right">95.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">SVM RBF（rbf）</td><td className="border border-slate-200 px-3 py-2 text-right">99.6％</td><td className="border border-slate-200 px-3 py-2 text-right">97.7％</td><td className="border border-slate-200 px-3 py-2 text-right">98.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SVM シグモイド（sigmoid）</td><td className="border border-slate-200 px-3 py-2 text-right">52.1％</td><td className="border border-slate-200 px-3 py-2 text-right">95.3％</td><td className="border border-slate-200 px-3 py-2 text-right">94.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ロジスティック回帰</td><td className="border border-slate-200 px-3 py-2 text-right">46.4％</td><td className="border border-slate-200 px-3 py-2 text-right">97.9％</td><td className="border border-slate-200 px-3 py-2 text-right">96.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ランダムフォレスト（100本）</td><td className="border border-slate-200 px-3 py-2 text-right">98.3％</td><td className="border border-slate-200 px-3 py-2 text-right">96.5％</td><td className="border border-slate-200 px-3 py-2 text-right">97.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。5分割の交差検証の平均です。ランダムフォレスト以外は標準化を行い、パラメータは初期設定のままにしました。円状のデータはmake_circles（ノイズ0.1）で作成しています。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>円状のデータ</strong>：線形の手法は、2択を当てずっぽうで答えるのと同じ程度でした。RBFカーネルでは99.6％になりました</li>
            <li><strong>乳がんの診断データ</strong>：線形カーネルとRBFカーネルの差は0.2ポイントで、ロジスティック回帰が最も高い値でした。項目が多いデータでは、単純な手法で十分な場合があります</li>
            <li><strong>手書き数字</strong>：RBFカーネルが98.1％で、この表の中では最も高い値でした</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            最初にRBFカーネルと線形の手法を両方試し、差が小さければ、説明しやすく速い線形の手法を選ぶ方法が考えられます。
          </p>
        </section>

        <section id="scaling" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">標準化の有無による違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SVMはデータの間の距離を使うため、項目ごとの数値の大きさに影響を受けます。scikit-learnの公式ドキュメントも、データの尺度をそろえることを強く推奨しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">データ</th><th className="border border-slate-200 px-3 py-2 text-right">標準化なし（RBF）</th><th className="border border-slate-200 px-3 py-2 text-right">標準化あり（RBF）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">乳がんの診断データ</td><td className="border border-slate-200 px-3 py-2 text-right">92.1％</td><td className="border border-slate-200 px-3 py-2 text-right">97.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手書き数字</td><td className="border border-slate-200 px-3 py-2 text-right">98.7％</td><td className="border border-slate-200 px-3 py-2 text-right">98.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。条件は前の表と同じです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            乳がんのデータは、項目によって数値の桁が大きく異なるため、標準化によって5.6ポイント上がりました。一方、すべての項目が0〜16の濃さで表される手書き数字では、標準化しない方がわずかに高くなりました。項目の単位がそろっているデータでは、標準化の効果を実際に確かめて判断する必要があります。
          </p>
        </section>

        <section id="params" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Cとgammaの決め方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            RBFカーネルのSVMでは、主に2つのパラメータを調整します。<strong>C</strong>は誤分類をどの程度厳しく扱うか、<strong>gamma</strong>は1件のデータの影響がどの範囲まで届くかを決めます。gammaが大きいほど、影響の範囲は狭くなります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">C（gammaは初期設定）</th><th className="border border-slate-200 px-3 py-2 text-right">学習データの正解率</th><th className="border border-slate-200 px-3 py-2 text-right">テストデータの正解率</th><th className="border border-slate-200 px-3 py-2 text-right">サポートベクターの数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">0.01</td><td className="border border-slate-200 px-3 py-2 text-right">62.8％</td><td className="border border-slate-200 px-3 py-2 text-right">62.6％</td><td className="border border-slate-200 px-3 py-2 text-right">298件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">0.1</td><td className="border border-slate-200 px-3 py-2 text-right">96.2％</td><td className="border border-slate-200 px-3 py-2 text-right">91.8％</td><td className="border border-slate-200 px-3 py-2 text-right">183件</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1（初期設定）</td><td className="border border-slate-200 px-3 py-2 text-right">99.5％</td><td className="border border-slate-200 px-3 py-2 text-right">95.3％</td><td className="border border-slate-200 px-3 py-2 text-right">96件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10</td><td className="border border-slate-200 px-3 py-2 text-right">99.5％</td><td className="border border-slate-200 px-3 py-2 text-right">94.7％</td><td className="border border-slate-200 px-3 py-2 text-right">74件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">93.6％</td><td className="border border-slate-200 px-3 py-2 text-right">70件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">93.6％</td><td className="border border-slate-200 px-3 py-2 text-right">70件</td></tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">gamma（C＝1）</th><th className="border border-slate-200 px-3 py-2 text-right">学習データの正解率</th><th className="border border-slate-200 px-3 py-2 text-right">テストデータの正解率</th><th className="border border-slate-200 px-3 py-2 text-right">サポートベクターの数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">0.0001</td><td className="border border-slate-200 px-3 py-2 text-right">77.1％</td><td className="border border-slate-200 px-3 py-2 text-right">76.0％</td><td className="border border-slate-200 px-3 py-2 text-right">291件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">0.001</td><td className="border border-slate-200 px-3 py-2 text-right">95.5％</td><td className="border border-slate-200 px-3 py-2 text-right">95.3％</td><td className="border border-slate-200 px-3 py-2 text-right">157件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">0.01</td><td className="border border-slate-200 px-3 py-2 text-right">98.2％</td><td className="border border-slate-200 px-3 py-2 text-right">95.3％</td><td className="border border-slate-200 px-3 py-2 text-right">85件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">0.1</td><td className="border border-slate-200 px-3 py-2 text-right">99.5％</td><td className="border border-slate-200 px-3 py-2 text-right">92.4％</td><td className="border border-slate-200 px-3 py-2 text-right">166件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">63.2％</td><td className="border border-slate-200 px-3 py-2 text-right">397件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">62.6％</td><td className="border border-slate-200 px-3 py-2 text-right">398件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。乳がんの診断データを学習398件・テスト171件に分け、標準化して学習しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            gammaを1以上にすると、学習データの正解率は100％になりますが、テストデータでは63％前後まで下がりました。学習データを丸ごと覚えただけの状態（過学習）で、398件のほぼすべてがサポートベクターになっています。学習データの正解率だけを見て設定を決めてはいけないことが分かります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメントは、Cとgammaを10倍ずつなど指数的に間隔を空けて試す方法（グリッドサーチ）を勧めています。
          </p>
        </section>

        <section id="speed" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データ件数と学習時間</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">件数（20項目）</th><th className="border border-slate-200 px-3 py-2 text-right">SVC（RBFカーネル）</th><th className="border border-slate-200 px-3 py-2 text-right">LinearSVC（線形専用）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,000件</td><td className="border border-slate-200 px-3 py-2 text-right">0.01秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.001秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2,000件</td><td className="border border-slate-200 px-3 py-2 text-right">0.04秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.001秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4,000件</td><td className="border border-slate-200 px-3 py-2 text-right">0.16秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.001秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8,000件</td><td className="border border-slate-200 px-3 py-2 text-right">0.54秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.002秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16,000件</td><td className="border border-slate-200 px-3 py-2 text-right">1.79秒</td><td className="border border-slate-200 px-3 py-2 text-right">0.005秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（1回の測定）。乱数で作成した2分類のデータです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            件数が2倍になるごとに、SVCの学習時間は3.3〜4倍に増えました。公式ドキュメントも、学習時間は少なくとも件数の2乗に比例して増え、数万件を超えると実用的でない場合があるとしています。大量のデータでは、線形専用のLinearSVCや、<Link href="/knowledge/ensemble-learning/" className="text-blue-600 hover:underline">アンサンブル学習</Link>などの手法が候補になります。
          </p>
        </section>

        <section id="merit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SVMの長所と短所</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">観点</th><th className="border border-slate-200 px-3 py-2 text-left">長所</th><th className="border border-slate-200 px-3 py-2 text-left">短所</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">項目の数</td><td className="border border-slate-200 px-3 py-2">項目が多いデータでも有効。項目の数が件数を上回る場合にも使える</td><td className="border border-slate-200 px-3 py-2">項目の数が件数を大きく上回る場合は、カーネルとCの選び方で過学習を避ける必要がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">件数</td><td className="border border-slate-200 px-3 py-2">少ない件数でも使いやすい</td><td className="border border-slate-200 px-3 py-2">数万件を超えると学習時間が長くなる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">予測</td><td className="border border-slate-200 px-3 py-2">サポートベクターだけを使うため、メモリ効率がよい</td><td className="border border-slate-200 px-3 py-2">確率を直接出力できず、追加の計算が必要になる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">境界の形</td><td className="border border-slate-200 px-3 py-2">カーネルを替えて、さまざまな形に対応できる</td><td className="border border-slate-200 px-3 py-2">RBFカーネルでは、判定の理由を説明しにくい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://scikit-learn.org/stable/modules/svm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">scikit-learnの公式ドキュメント</a>と本記事の実測をもとに、当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            画像や音声、文章のように、特徴を人が設計しにくいデータでは、<Link href="/knowledge/cnn/" className="text-blue-600 hover:underline">CNN</Link>などのディープラーニングが広く使われています。表形式で件数が多くないデータでは、SVMも比較の候補に入ります。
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
            <li>scikit-learn「1.4. Support Vector Machines」：<a href="https://scikit-learn.org/stable/modules/svm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/svm.html</a></li>
            <li>scikit-learn「SVC」：<a href="https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "アンサンブル学習とは", href: "/knowledge/ensemble-learning/" },
              { name: "多層パーセプトロンとは", href: "/knowledge/multilayer-perceptron/" },
              { name: "AIの種類", href: "/knowledge/ai-types/" },
              { name: "データサイエンティスト検定の難易度", href: "/knowledge/ds-kentei/" },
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
