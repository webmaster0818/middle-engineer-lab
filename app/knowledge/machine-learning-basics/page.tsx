import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "機械学習の入門｜Pythonで最初のモデルを作る手順と、初心者が間違えやすい3つの点を実測で解説【2027年】";
const DESCRIPTION =
  "機械学習の入門として、データの分割から学習、評価までの流れを、Pythonの短いコードで解説します。前処理の有無や手法による正解率の違いを100通りの分け方で測り、初心者が間違えやすい点を数値で示します。";
const URL = "/knowledge/machine-learning-basics/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "flow", label: "機械学習の基本の流れ" },
  { id: "first", label: "最初のモデルを作るコード" },
  { id: "mistake1", label: "間違いやすい点1：学習に使ったデータで評価する" },
  { id: "mistake2", label: "間違いやすい点2：数値の大きさをそろえない" },
  { id: "mistake3", label: "間違いやすい点3：評価用の情報が学習に混ざる" },
  { id: "choose", label: "最初に試す手法の選び方" },
  { id: "learn", label: "社会人が入門するときの学習の順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "機械学習の入門に数学は必要ですか？",
    a: "本記事のコードを動かす段階では、高度な数学は必要ありません。結果を正しく読むには、平均や標準偏差などの統計の基礎が役立ちます。手法の仕組みを理解したり、改善したりする段階で、線形代数、微分、確率を学びます。",
  },
  {
    q: "機械学習とAI、ディープラーニングの違いは何ですか？",
    a: "AIは広い概念で、機械学習はデータから規則を学ぶ方法の1つです。ディープラーニング（深層学習）は、多くの層を重ねたニューラルネットワークを使う、機械学習の手法の1つです。",
  },
  {
    q: "高性能なパソコンは必要ですか？",
    a: "本記事の例のように数百件の表形式のデータであれば、一般的なパソコンで動きます。画像や文章の深層学習では、GPUを備えた環境やクラウドの利用を検討します。",
  },
  {
    q: "機械学習にはどのくらいのデータが必要ですか？",
    a: "目的と手法によって異なり、一律の基準はありません。本記事の例は178件ですが、分け方によって結果が大きく変わりました。件数が少ない場合は、交差検証で結果のばらつきも確認してください。",
  },
  {
    q: "Python以外の言語でも学べますか？",
    a: "RやJavaなどでも機械学習を扱えます。入門者向けの資料やライブラリが多いことから、最初の言語としてはPythonが選びやすいといえます。",
  },
];

export default function MachineLearningBasicsPage() {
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
          { name: "機械学習の入門" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">機械学習の入門：Pythonで最初のモデルを作る手順と、初心者が間違えやすい3つの点を実測で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】機械学習の入門で最初に学ぶこと</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>機械学習の入門では、「データを学習用と評価用に分ける」「学習用だけで学習する」「評価用で正解率を確かめる」という流れを最初に身に付けます。Pythonとscikit-learnを使えば、この一連の流れを十数行のコードで試せます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・学習に使ったデータでの正解率は、実力の評価には使えません。本記事の例では、学習用で100％の手法が評価用では94.4％でした</li>
              <li>・同じ手法でも、数値の大きさをそろえる前処理の有無で、平均の正解率が70.3％から96.2％に変わりました</li>
              <li>・評価の手順を誤ると、意味のない乱数のデータでも正解率が86.7％になりました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の数値は、当サイトがscikit-learnに付属するワインの成分データで測定したものです。学習の種類の違いは<Link href="/knowledge/supervised-vs-unsupervised/" className="text-blue-600 hover:underline">教師あり学習と教師なし学習の違い</Link>、AI全体の分類は<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "scikit-learn公式ドキュメント",
            "数値は、当サイトが2027年1月1日にscikit-learn 1.6.1で測定した結果です。",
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

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">機械学習の基本の流れ</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>目的を決める</strong>：何を予測し、その結果を何に使うかを決めます</li>
            <li><strong>データを用意する</strong>：予測に使う項目（特徴量）と、正解（ラベル）をそろえます</li>
            <li><strong>データを分ける</strong>：学習用と評価用に分けます</li>
            <li><strong>学習する</strong>：学習用のデータだけを使ってモデルを作ります</li>
            <li><strong>評価する</strong>：評価用のデータで正解率などを確かめます</li>
            <li><strong>改善する</strong>：特徴量、前処理、手法を見直します</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonの機械学習ライブラリである<a href="https://scikit-learn.org/stable/getting_started.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">scikit-learn</a>は、モデルの学習、前処理、モデルの選択、評価などの機能を備えています。学習は<code className="bg-slate-100 px-1 rounded text-sm">fit</code>、予測は<code className="bg-slate-100 px-1 rounded text-sm">predict</code>という共通の書き方なので、手法を入れ替えて比べやすい点が入門に向いています。
          </p>
        </section>

        <section id="first" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">最初のモデルを作るコード</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            使用するのは、<a href="https://scikit-learn.org/stable/datasets/toy_dataset.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">178本のワインを13項目の成分で測定したデータ</a>です。イタリアの同じ地域にある3つの生産者のどれが作ったワインかを、成分から予測します。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`pip install scikit-learn`}</code></pre>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

X, y = load_wine(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y)

model = make_pipeline(StandardScaler(), KNeighborsClassifier())
model.fit(X_train, y_train)
print("正解率:", round(model.score(X_test, y_test), 3))
print("予測:", model.predict(X_test[:5]), "正解:", y_test[:5])`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は、次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`正解率: 0.963
予測: [0 1 0 0 1] 正解: [0 1 0 0 1]`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            178本のうち124本で学習し、残りの54本で評価したところ、52本を正しく分類できました。<code className="bg-slate-100 px-1 rounded text-sm">stratify=y</code>は、3つの生産者の割合を、学習用と評価用でそろえる指定です。<code className="bg-slate-100 px-1 rounded text-sm">random_state=0</code>は、分け方を固定して、同じ結果を再現するために指定しています。
          </p>
        </section>

        <section id="mistake1" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">間違いやすい点1：学習に使ったデータで評価する</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            5つの手法と、最も多い種類を常に答えるだけの方法について、学習用と評価用の正解率を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-right">学習用（124本）</th><th className="border border-slate-200 px-3 py-2 text-right">評価用（54本）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">最も多い種類を常に答える</td><td className="border border-slate-200 px-3 py-2 text-right">40.3％</td><td className="border border-slate-200 px-3 py-2 text-right">38.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">k近傍法（前処理なし）</td><td className="border border-slate-200 px-3 py-2 text-right">81.5％</td><td className="border border-slate-200 px-3 py-2 text-right">72.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">k近傍法（前処理あり）</td><td className="border border-slate-200 px-3 py-2 text-right">96.8％</td><td className="border border-slate-200 px-3 py-2 text-right">96.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">決定木</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td><td className="border border-slate-200 px-3 py-2 text-right">94.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ロジスティック回帰（前処理あり）</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ランダムフォレスト</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの測定結果（2027年1月1日、scikit-learn 1.6.1・Python 3.9.6、分け方は<code className="bg-slate-100 px-1 rounded text-sm">random_state=0</code>の1通り）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            決定木は、学習用では全問正解でしたが、評価用では3本を間違えました。学習用のデータに細かく合わせすぎると、初めて見るデータで間違いが増えます。この状態を過学習と呼びます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、正解率は「何もしない場合」と比べて判断します。このデータでは、最も多い種類を答えるだけでも評価用で38.9％になります。種類の数が偏ったデータでは、この値が90％を超えることもあるため、正解率の数字だけで良し悪しを決めることはできません。
          </p>
        </section>

        <section id="mistake2" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">間違いやすい点2：数値の大きさをそろえない</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            k近傍法は、データどうしの距離が近いものを探す手法です。ワインのデータでは、アルコール度数が11.03〜14.83の範囲であるのに対し、プロリンという成分は278〜1,680の範囲でした。そのまま距離を計算すると、プロリンの差が結果をほぼ決めてしまいます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            データの分け方を100通りに変え、正解率の平均と範囲を調べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-right">平均</th><th className="border border-slate-200 px-3 py-2 text-right">最低</th><th className="border border-slate-200 px-3 py-2 text-right">最高</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">k近傍法（前処理なし）</td><td className="border border-slate-200 px-3 py-2 text-right">70.3％</td><td className="border border-slate-200 px-3 py-2 text-right">59.3％</td><td className="border border-slate-200 px-3 py-2 text-right">81.5％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">k近傍法（前処理あり）</td><td className="border border-slate-200 px-3 py-2 text-right">96.2％</td><td className="border border-slate-200 px-3 py-2 text-right">90.7％</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">決定木（前処理なし）</td><td className="border border-slate-200 px-3 py-2 text-right">91.2％</td><td className="border border-slate-200 px-3 py-2 text-right">77.8％</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ロジスティック回帰（前処理あり）</td><td className="border border-slate-200 px-3 py-2 text-right">98.2％</td><td className="border border-slate-200 px-3 py-2 text-right">92.6％</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ランダムフォレスト（前処理なし）</td><td className="border border-slate-200 px-3 py-2 text-right">98.3％</td><td className="border border-slate-200 px-3 py-2 text-right">92.6％</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの測定結果（評価用は各回54本）。前処理は、平均を0、標準偏差を1にそろえる標準化です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            k近傍法では、標準化によって平均の正解率が25.9ポイント上がりました。一方、決定木やランダムフォレストは、1つの項目の大小で順に分ける手法のため、一般に数値の大きさをそろえる必要がありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            分け方による差にも注意が必要です。同じ決定木でも、分け方によって77.8％から100％まで変わりました。1回だけの結果で手法の優劣を決めず、分け方を変えて複数回評価する<a href="https://scikit-learn.org/stable/modules/cross_validation.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">交差検証</a>を使います。
          </p>
        </section>

        <section id="mistake3" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">間違いやすい点3：評価用の情報が学習に混ざる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            評価用のデータの情報が、学習の段階で使われてしまうことを、データリーケージ（情報の漏れ）と呼びます。影響を確かめるため、正解と無関係な乱数で実験しました。100件のデータに5,000項目の乱数を用意し、正解も無作為に決めたため、本来の正解率は約50％です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手順</th><th className="border border-slate-200 px-3 py-2 text-right">平均の正解率（20回）</th><th className="border border-slate-200 px-3 py-2 text-left">範囲</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全データで有効そうな20項目を選んでから、評価する</td><td className="border border-slate-200 px-3 py-2 text-right">86.7％</td><td className="border border-slate-200 px-3 py-2">80〜94％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">評価のたびに、学習用だけで20項目を選ぶ</td><td className="border border-slate-200 px-3 py-2 text-right">50.0％</td><td className="border border-slate-200 px-3 py-2">37〜58％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの測定結果（2027年1月1日）。5分割の交差検証で、手法はロジスティック回帰です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            誤った手順では、意味のないデータでも、優れたモデルができたように見えました。scikit-learnの<a href="https://scikit-learn.org/stable/common_pitfalls.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の注意点の解説</a>も、前処理より先にデータを分けることと、前処理と学習をまとめる<code className="bg-slate-100 px-1 rounded text-sm">pipeline</code>の使用を勧めています。本記事のコードで<code className="bg-slate-100 px-1 rounded text-sm">make_pipeline</code>を使ったのは、この間違いを防ぐためです。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">最初に試す手法の選び方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">予測したいこと</th><th className="border border-slate-200 px-3 py-2 text-left">例</th><th className="border border-slate-200 px-3 py-2 text-left">最初の候補</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">種類を当てる（分類）</td><td className="border border-slate-200 px-3 py-2">問い合わせの分類、不良品の判定</td><td className="border border-slate-200 px-3 py-2">ロジスティック回帰、ランダムフォレスト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">数値を当てる（回帰）</td><td className="border border-slate-200 px-3 py-2">売上や来客数の予測</td><td className="border border-slate-200 px-3 py-2">線形回帰、ランダムフォレスト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">似たものをまとめる（クラスタリング）</td><td className="border border-slate-200 px-3 py-2">顧客のグループ分け</td><td className="border border-slate-200 px-3 py-2">k-means</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">普段と違うものを見つける（異常検知）</td><td className="border border-slate-200 px-3 py-2">機械の故障の兆候</td><td className="border border-slate-200 px-3 py-2">Isolation Forest</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learnの公式サイトには、データの件数や目的から候補を選ぶための<a href="https://scikit-learn.org/stable/machine_learning_map.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">手法の選択図</a>があります。最初は単純な手法で基準となる正解率を出し、そのあとで複雑な手法と比べると、改善の効果を判断できます。画像や文章を扱う場合は、<Link href="/knowledge/cnn/" className="text-blue-600 hover:underline">CNN</Link>や<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">大規模言語モデル</Link>などの深層学習が候補になります。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">社会人が入門するときの学習の順番</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>Pythonの基本文法（リスト、関数、ファイルの読み込み）を学ぶ</li>
            <li>本記事のコードを動かし、手法と前処理を入れ替えて結果を比べる</li>
            <li>平均、標準偏差、相関など、結果を読むための統計を学ぶ</li>
            <li>自分の業務や公開データで、予測の目的を決めて試す</li>
            <li>評価の方法と限界を、文章で説明できるようにまとめる</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の資料として使う場合は、正解率の高さよりも、比べた基準、データの分け方、間違えた例の分析を示すと、手順を理解していることが伝わります。数学の内容は<Link href="/knowledge/linear-algebra-programming/" className="text-blue-600 hover:underline">線形代数とプログラミング</Link>、仕事としての進み方は<Link href="/skill/ai-ml/" className="text-blue-600 hover:underline">AI・機械学習エンジニアの転職ガイド</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月1日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>scikit-learn公式「Getting Started」：<a href="https://scikit-learn.org/stable/getting_started.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/getting_started.html</a></li>
            <li>scikit-learn公式「Toy datasets」（ワインのデータ）：<a href="https://scikit-learn.org/stable/datasets/toy_dataset.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/datasets/toy_dataset.html</a></li>
            <li>scikit-learn公式「Common pitfalls and recommended practices」：<a href="https://scikit-learn.org/stable/common_pitfalls.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/common_pitfalls.html</a></li>
            <li>scikit-learn公式「Cross-validation」：<a href="https://scikit-learn.org/stable/modules/cross_validation.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/cross_validation.html</a></li>
            <li>scikit-learn公式「Choosing the right estimator」：<a href="https://scikit-learn.org/stable/machine_learning_map.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/machine_learning_map.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "教師あり学習と教師なし学習の違い", href: "/knowledge/supervised-vs-unsupervised/" },
              { name: "アンサンブル学習とは", href: "/knowledge/ensemble-learning/" },
              { name: "機械学習による異常検知", href: "/knowledge/anomaly-detection/" },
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
