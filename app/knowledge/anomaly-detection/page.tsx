import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "機械学習による異常検知とは？4つの手法を同じデータで比べた結果と、しきい値の決め方【2026年】";
const DESCRIPTION =
  "異常検知とは、普段と異なるデータを見つける技術です。3シグマ法、Isolation Forest、LOF、One-Class SVMの4つを同じデータで比べ、見つけられる異常の違い、誤報の数、しきい値の決め方を説明します。";
const URL = "/knowledge/anomaly-detection/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "types", label: "異常検知の種類" },
  { id: "methods", label: "代表的な4つの手法" },
  { id: "experiment", label: "実験：4つの手法を同じデータで比べる" },
  { id: "code", label: "Pythonで書く場合の例" },
  { id: "threshold", label: "しきい値の決め方と、見逃し・誤報の関係" },
  { id: "metric", label: "正解率だけで評価してはいけない理由" },
  { id: "steps", label: "業務で導入するときの手順" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "異常検知と外れ値検出は同じですか？",
    a: "近い意味で使われます。scikit-learnの公式ドキュメントでは、異常が混ざったデータから外れたものを探す方法を外れ値検知、正常なデータで学習して新しいデータを判定する方法を新規性検知と呼び、どちらも異常検知に使われると説明しています。",
  },
  {
    q: "異常のデータがなくても始められますか？",
    a: "正常なデータがあれば、学習は始められます。ただし、見つけられるかどうかを確かめるには、少数でも実際の異常の記録か、専門家が作った想定の例が必要です。",
  },
  {
    q: "どの手法を選べばよいですか？",
    a: "データによって結果が変わるため、最初から1つに決めず、簡単な方法と2つ以上の手法を同じデータで比べることをおすすめします。理由の説明が必要な業務では、分かりやすさも選ぶ基準になります。",
  },
  {
    q: "ディープラーニングは必要ですか？",
    a: "必須ではありません。温度や回転数のような表形式のデータであれば、本記事の手法から試せます。画像の傷を見つける場合などは、画像から特徴を取り出せるディープラーニングが候補になります。",
  },
  {
    q: "異常検知を学ぶには何から始めるとよいですか？",
    a: "Python、平均や標準偏差などの統計の基礎、scikit-learnの順に学ぶと、本記事のような比較を自分で行えるようになります。",
  },
];

export default function AnomalyDetectionPage() {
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
          { name: "機械学習による異常検知" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">機械学習による異常検知とは？4つの手法を同じデータで比べた結果と、しきい値の決め方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】機械学習による異常検知とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>異常検知とは、普段のデータから大きく外れたデータを見つけることです。機械学習を使うと、1つの項目だけでは分からない「組み合わせのおかしさ」も見つけられます。設備の故障の予兆、不正な取引、製品の傷の発見などに使われます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトの実験では、平均から外れた値を探す3シグマ法は、組み合わせの異常を1件も見つけられませんでした</li>
              <li>・LOFとOne-Class SVMは、用意した2種類の異常をすべて見つけました</li>
              <li>・異常が全体の2％の場合、すべて「正常」と答えても正解率は98％になります。正解率だけでは評価できません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、仕組みの説明に加えて、当サイトが作った設備の模擬データで4つの手法を比べた結果を紹介します。機械学習の種類の全体像は<Link href="/knowledge/supervised-vs-unsupervised/" className="text-blue-600 hover:underline">教師あり学習と教師なし学習の違い</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "scikit-learn公式ドキュメント",
            "実験の結果は、当サイトが作成した模擬データで2026年12月31日に実行しました。実際の設備のデータではありません。",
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

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">異常検知の種類</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            異常検知は、学習に使えるデータによって、大きく3つに分けられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">学習に使うデータ</th><th className="border border-slate-200 px-3 py-2 text-left">向いている場面</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">教師あり</td><td className="border border-slate-200 px-3 py-2">正常と異常の両方に、正解を付けたデータ</td><td className="border border-slate-200 px-3 py-2">過去の異常の記録が十分にある</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">正常データだけで学習（新規性検知）</td><td className="border border-slate-200 px-3 py-2">正常なデータだけ</td><td className="border border-slate-200 px-3 py-2">正常な記録は多いが、異常はほとんどない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">教師なし（外れ値検知）</td><td className="border border-slate-200 px-3 py-2">異常が混ざっている可能性のあるデータ</td><td className="border border-slate-200 px-3 py-2">どれが異常か分かっていない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：scikit-learn公式「<a href="https://scikit-learn.org/stable/modules/outlier_detection.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Novelty and Outlier Detection</a>」の説明をもとに、当サイトが教師ありの場合を加えて整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            設備の故障や不正な取引は、正常なデータに比べて数が少なく、新しい種類の異常も起こります。そのため、正常なデータだけで学習する方法がよく検討されます。
          </p>
        </section>

        <section id="methods" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代表的な4つの手法</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-left">考え方</th><th className="border border-slate-200 px-3 py-2 text-left">特徴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">3シグマ法</td><td className="border border-slate-200 px-3 py-2">平均から、標準偏差の3倍より離れた値を異常とする</td><td className="border border-slate-200 px-3 py-2">計算が簡単で、理由を説明しやすい。項目を1つずつ見る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Isolation Forest</td><td className="border border-slate-200 px-3 py-2">データを無作為に分割し、早く孤立するものを異常とする</td><td className="border border-slate-200 px-3 py-2">項目が多いデータにも使いやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LOF</td><td className="border border-slate-200 px-3 py-2">近くにあるデータの密度と比べ、周りより疎な場所にあるものを異常とする</td><td className="border border-slate-200 px-3 py-2">場所によって密度が違うデータに向く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">One-Class SVM</td><td className="border border-slate-200 px-3 py-2">正常なデータを囲む境界を作り、外側を異常とする</td><td className="border border-slate-200 px-3 py-2">複雑な形の境界を作れる。設定の影響を受けやすい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：scikit-learn公式「<a href="https://scikit-learn.org/stable/modules/outlier_detection.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Novelty and Outlier Detection</a>」「<a href="https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IsolationForest</a>」などをもとに当サイトが整理しました。3シグマ法は統計の手法で、機械学習には通常含めません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            One-Class SVMのもとになる考え方は、<Link href="/knowledge/svm/" className="text-blue-600 hover:underline">SVMとは</Link>で説明しています。
          </p>
        </section>

        <section id="experiment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実験：4つの手法を同じデータで比べる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            設備の「温度」と「回転数」を想定した模擬データを作りました。正常なときは、回転数が上がると温度も上がります。異常は、次の2種類を50件ずつ用意しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>異常A</strong>：温度が82〜90度で、正常な範囲を明らかに超えている</li>
            <li><strong>異常B</strong>：温度も回転数も、それぞれは普段と同じ範囲にある。ただし「回転数が低いのに温度が高い」など、組み合わせがおかしい</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            正常なデータ2,000件で学習し、別の正常なデータ2,000件でしきい値を決めました。そのうえで、正常4,900件と異常100件を判定しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-right">異常Aを見つけた割合</th><th className="border border-slate-200 px-3 py-2 text-right">異常Bを見つけた割合</th><th className="border border-slate-200 px-3 py-2 text-right">誤報（正常4,900件中）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">3シグマ法</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">0.0％</td><td className="border border-slate-200 px-3 py-2 text-right">0.0件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Isolation Forest</td><td className="border border-slate-200 px-3 py-2 text-right">87.9％</td><td className="border border-slate-200 px-3 py-2 text-right">37.5％</td><td className="border border-slate-200 px-3 py-2 text-right">45.4件</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">LOF</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">43.9件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">One-Class SVM</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">42.8件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実行（2026年12月31日、scikit-learn 1.6.1）。乱数を変えて20回行った平均です。3シグマ法以外は、しきい値用の正常データの上位1％を異常とする設定です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            3シグマ法は、温度と回転数を別々に見るため、異常Bを1件も見つけられませんでした。LOFとOne-Class SVMは、2つの項目の関係から外れた点を見つけています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Isolation Forestの割合が低いのは、この手法が劣っているためとはいえません。基本のIsolation Forestは、1つの項目ごとに区切ってデータを分けます。今回のように、正常なデータが斜めの細い帯に並ぶ場合は不利になります。模擬データの結果であり、別のデータでは順位が変わる可能性があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">最初に試す方法</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            1つの項目の大きな外れを見つけるだけであれば、3シグマ法で足りる場合があります。今回の実験でも、異常Aはすべて見つかり、誤報もありませんでした。簡単な方法を先に試し、見逃しが問題になる場合に機械学習を使うと、効果を比べやすくなります。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Pythonで書く場合の例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            LOFを使って、正常なデータから学習し、新しいデータを判定する部分は次のように書けます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from sklearn.neighbors import LocalOutlierFactor
from sklearn.preprocessing import StandardScaler
import numpy as np

# train: 正常な期間の記録 / valid: 学習に使わない正常な記録 / new: 判定したい記録
sc = StandardScaler().fit(train)
model = LocalOutlierFactor(n_neighbors=20, novelty=True).fit(sc.transform(train))

score = lambda x: -model.score_samples(sc.transform(x))  # 大きいほど異常
threshold = np.quantile(score(valid), 0.99)              # 正常の99％が収まる値
alert = score(new) > threshold`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            温度と回転数では数値の大きさが異なるため、<code className="bg-slate-100 px-1 rounded text-sm">StandardScaler</code>で尺度をそろえています。しきい値は、学習に使っていない正常なデータから決めました。学習に使ったデータで決めると、誤報の数を少なく見積もるおそれがあります。
          </p>
        </section>

        <section id="threshold" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">しきい値の決め方と、見逃し・誤報の関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じLOFでも、しきい値によって誤報の数は大きく変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">正常とみなす範囲</th><th className="border border-slate-200 px-3 py-2 text-right">見つけた異常（100件中）</th><th className="border border-slate-200 px-3 py-2 text-right">誤報（4,900件中）</th><th className="border border-slate-200 px-3 py-2 text-right">警報が本当に異常だった割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">正常データの95％</td><td className="border border-slate-200 px-3 py-2 text-right">100件</td><td className="border border-slate-200 px-3 py-2 text-right">229件</td><td className="border border-slate-200 px-3 py-2 text-right">30.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">正常データの99％</td><td className="border border-slate-200 px-3 py-2 text-right">100件</td><td className="border border-slate-200 px-3 py-2 text-right">34件</td><td className="border border-slate-200 px-3 py-2 text-right">74.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">正常データの99.9％</td><td className="border border-slate-200 px-3 py-2 text-right">100件</td><td className="border border-slate-200 px-3 py-2 text-right">6件</td><td className="border border-slate-200 px-3 py-2 text-right">94.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実行。上の実験のうち、1回分の結果です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この例では、しきい値を厳しくしても見逃しは増えませんでした。異常が正常なデータからはっきり離れているためです。実際のデータでは、誤報を減らすと見逃しが増えることが多く、どちらの損失が大きいかで決める必要があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>見逃しを減らしたい例</strong>：設備の重大な故障、医療の検査。誤報の確認に手間がかかっても、広めに警報を出します</li>
            <li><strong>誤報を減らしたい例</strong>：担当者が1日に確認できる件数が限られる場合。確認できる件数から逆算して、しきい値を決めます</li>
          </ul>
        </section>

        <section id="metric" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">正解率だけで評価してはいけない理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            今回のデータは、5,000件のうち異常が100件です。すべてを「正常」と判定する仕組みでも、4,900件は正解になり、正解率は98.0％になります。しかし、異常は1件も見つかりません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            異常検知では、次の2つをあわせて確認します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>再現率</strong>：実際の異常のうち、見つけられた割合。低いと見逃しが多いことを示します</li>
            <li><strong>適合率</strong>：警報のうち、本当に異常だった割合。低いと誤報が多いことを示します</li>
          </ul>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業務で導入するときの手順</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>見つけたい異常を決める</strong>：故障、不正、品質の不良など、対象と、見つけた後の対応を決めます。</li>
            <li><strong>正常なデータを集める</strong>：季節、曜日、製品の種類など、正常の範囲に含まれる変化を網羅します。</li>
            <li><strong>簡単な方法で試す</strong>：上限・下限の値や3シグマ法で、どこまで見つけられるかを確認します。</li>
            <li><strong>機械学習と比べる</strong>：同じデータで、見つけた件数と誤報の件数を比べます。</li>
            <li><strong>しきい値を決める</strong>：確認にあたる人数と、見逃したときの損失から決めます。</li>
            <li><strong>運用しながら見直す</strong>：設備の交換や利用者の変化で、正常の範囲は変わります。定期的に学習し直します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            特に見落としやすいのは2番目です。夏のデータだけで学習すると、冬の正常な状態を異常と判定する可能性があります。警報が増えたときは、設備の異常だけでなく、データの傾向が変わっていないかも確認してください。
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
            <li>scikit-learn公式「Novelty and Outlier Detection」：<a href="https://scikit-learn.org/stable/modules/outlier_detection.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/outlier_detection.html</a></li>
            <li>scikit-learn公式「IsolationForest」：<a href="https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "教師あり学習と教師なし学習の違い", href: "/knowledge/supervised-vs-unsupervised/" },
              { name: "SVMとは", href: "/knowledge/svm/" },
              { name: "AIの種類", href: "/knowledge/ai-types/" },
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
