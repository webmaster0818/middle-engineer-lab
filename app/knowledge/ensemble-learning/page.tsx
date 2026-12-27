import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "アンサンブル学習とは？バギング・ブースティング・スタッキングの違いをscikit-learnで実測比較【2026年】";
const DESCRIPTION =
  "アンサンブル学習とは、複数のモデルの予測を組み合わせ、単一のモデルより精度と安定性を高める手法です。バギング・ブースティング・投票・スタッキングの仕組みを公式ドキュメントと原論文で整理し、scikit-learnで交差検証の精度と学習時間を当サイトが実測した結果を掲載しています。";
const URL = "/knowledge/ensemble-learning/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "types", label: "主な手法の比較表" },
  { id: "bagging", label: "バギングとランダムフォレスト" },
  { id: "boosting", label: "ブースティング（AdaBoost・勾配ブースティング）" },
  { id: "voting-stacking", label: "投票とスタッキング" },
  { id: "benchmark", label: "当サイトの実測：精度と学習時間" },
  { id: "choose", label: "手法を選ぶ際の目安" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "アンサンブル学習を簡単に説明するとどうなりますか？",
    a: "複数のモデルを学習させ、その予測を組み合わせて1つの予測を出す手法です。scikit-learn の公式ドキュメントでは、単一のモデルより汎化性能や頑健性を高めるために、複数のモデルの予測を組み合わせる方法と説明されています。",
  },
  {
    q: "バギングとブースティングの違いは何ですか？",
    a: "バギングは、訓練データから復元抽出した複数の標本でモデルを独立に学習させ、予測を平均または多数決でまとめます。ブースティングは、前のモデルの誤りを補うように次のモデルを順番に学習させます。scikit-learn の公式ドキュメントでは、バギングは深い決定木のような複雑なモデル、ブースティングは浅い決定木のような弱いモデルと組み合わせると効果が出やすいとされています。",
  },
  {
    q: "ランダムフォレストはバギングの一種ですか？",
    a: "復元抽出した標本で決定木を作る点はバギングと同じです。これに加えて、ランダムフォレストは木の分割のたびに特徴量の一部を無作為に選んで使います。scikit-learn の公式ドキュメントでは、この2つの無作為性により、予測のばらつき（分散）を小さくすると説明されています。",
  },
  {
    q: "XGBoost・LightGBM・CatBoostはアンサンブル学習ですか？",
    a: "いずれも決定木を順番に追加していく勾配ブースティングのライブラリで、ブースティング型のアンサンブル学習に当たります。2026年12月27日時点のGitHub上の最新リリースは、XGBoost が v3.5.0、LightGBM が v4.7.0、CatBoost が v1.2.10 です。",
  },
  {
    q: "アンサンブル学習を使えば必ず精度が上がりますか？",
    a: "必ず上がるとは限りません。当サイトの実測では、2つのデータセットのいずれでも各アンサンブル手法の平均正解率が単一の決定木を上回りましたが、データの規模や性質、設定によって結果は変わります。また、学習時間とモデルの説明のしやすさは、単一のモデルより不利になる場合があります。",
  },
];

export default function EnsembleLearningPage() {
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
          { name: "アンサンブル学習とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">アンサンブル学習とは｜4つの手法の違いと精度の実測比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日・実測日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】アンサンブル学習とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>アンサンブル学習とは、複数のモデルの予測を組み合わせ、単一のモデルより汎化性能（未知のデータに対する精度）と頑健性を高める機械学習の手法です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・バギング：復元抽出した複数の標本でモデルを独立に学習させ、予測を平均または多数決でまとめます（例：ランダムフォレスト）</li>
              <li>・ブースティング：前のモデルの誤りを補うように、モデルを順番に追加します（例：AdaBoost、勾配ブースティング、XGBoost）</li>
              <li>・投票：種類の異なるモデルの予測を、多数決または確率の平均でまとめます</li>
              <li>・スタッキング：複数のモデルの予測を入力として、別のモデルに最終的な予測をさせます</li>
            </ul>
            <p className="text-sm leading-7 text-slate-700 mt-3">
              当サイトが scikit-learn の乳がん診断データで5分割交差検証を行ったところ、単一の決定木の平均正解率0.9262に対し、ランダムフォレストは0.9649、スタッキングは0.9754でした。
            </p>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、scikit-learn の公式ドキュメント、各手法の原論文、XGBoost・LightGBM・CatBoost の公式ドキュメントをもとに、アンサンブル学習の主な手法を整理します。あわせて、当サイトが実行した比較実験の結果を、コードの要旨と実行環境とともに掲載しています。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "scikit-learn User Guide「1.11. Ensembles: Gradient boosting, random forests, bagging, voting, stacking」",
            "Breiman（1996, 2001）、Freund & Schapire（1997）、Friedman（2001）、Wolpert（1992）の各論文の書誌情報",
            "XGBoost・LightGBM・CatBoost の公式ドキュメントと GitHub のリリース情報",
            "当サイトによる実測（scikit-learn 1.6.1、5分割交差検証、2026年12月27日実行）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">主な手法の比較表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learn の公式ドキュメントは、アンサンブル学習の代表例として勾配ブースティング木とランダムフォレストを挙げ、決定木以外のモデルにもバギング、スタッキング、投票、ブースティングを適用できるとしています。各手法の違いを当サイトで整理すると、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-left">モデルの作り方</th><th className="border border-slate-200 px-3 py-2 text-left">予測のまとめ方</th><th className="border border-slate-200 px-3 py-2 text-left">主な原論文</th><th className="border border-slate-200 px-3 py-2 text-left">scikit-learn のクラス</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">バギング</td><td className="border border-slate-200 px-3 py-2">復元抽出した標本ごとに、同じ種類のモデルを独立に学習</td><td className="border border-slate-200 px-3 py-2">平均・多数決</td><td className="border border-slate-200 px-3 py-2">Breiman（1996）</td><td className="border border-slate-200 px-3 py-2">BaggingClassifier</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ランダムフォレスト</td><td className="border border-slate-200 px-3 py-2">バギングに加え、分割ごとに特徴量の一部を無作為に選んで決定木を学習</td><td className="border border-slate-200 px-3 py-2">平均（確率の平均）</td><td className="border border-slate-200 px-3 py-2">Breiman（2001）</td><td className="border border-slate-200 px-3 py-2">RandomForestClassifier</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブースティング</td><td className="border border-slate-200 px-3 py-2">前のモデルの誤りを補うように、弱いモデルを順番に追加</td><td className="border border-slate-200 px-3 py-2">重み付きの和</td><td className="border border-slate-200 px-3 py-2">Freund & Schapire（1997）、Friedman（2001）</td><td className="border border-slate-200 px-3 py-2">AdaBoostClassifier、GradientBoostingClassifier、HistGradientBoostingClassifier</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">投票</td><td className="border border-slate-200 px-3 py-2">種類の異なるモデルをそれぞれ学習</td><td className="border border-slate-200 px-3 py-2">多数決（ハード）・確率の平均（ソフト）</td><td className="border border-slate-200 px-3 py-2">－</td><td className="border border-slate-200 px-3 py-2">VotingClassifier</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スタッキング</td><td className="border border-slate-200 px-3 py-2">種類の異なるモデルをそれぞれ学習</td><td className="border border-slate-200 px-3 py-2">各モデルの予測を入力に、最終段のモデルが予測</td><td className="border border-slate-200 px-3 py-2">Wolpert（1992）</td><td className="border border-slate-200 px-3 py-2">StackingClassifier</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">scikit-learn User Guide 1.11 の記述をもとに当サイトが作成しました（2026年12月27日確認）。回帰用には、それぞれ Regressor の名前のクラスがあります。</p>
        </section>

        <section id="bagging" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">バギングとランダムフォレスト</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            バギング（Bagging）は、Leo Breiman が1996年に論文「Bagging predictors」（Machine Learning 24巻2号）で発表した手法です。訓練データから重複を許して標本を抜き出し（復元抽出、ブートストラップ）、標本ごとに学習させたモデルの予測をまとめます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learn の公式ドキュメントでは、無作為に抜き出す対象によって次の4つの呼び名が区別されています。BaggingClassifier の引数 max_samples・max_features・bootstrap・bootstrap_features の組み合わせで、いずれも実行できます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">呼び名</th><th className="border border-slate-200 px-3 py-2 text-left">無作為に抜き出す対象</th><th className="border border-slate-200 px-3 py-2 text-left">文献</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Pasting</td><td className="border border-slate-200 px-3 py-2">標本（重複なし）</td><td className="border border-slate-200 px-3 py-2">Breiman（1999）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Bagging</td><td className="border border-slate-200 px-3 py-2">標本（重複あり）</td><td className="border border-slate-200 px-3 py-2">Breiman（1996）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Random Subspaces</td><td className="border border-slate-200 px-3 py-2">特徴量</td><td className="border border-slate-200 px-3 py-2">Ho（1998）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Random Patches</td><td className="border border-slate-200 px-3 py-2">標本と特徴量の両方</td><td className="border border-slate-200 px-3 py-2">Louppe & Geurts（2012）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">scikit-learn User Guide 1.11.3「Bagging meta-estimator」をもとに当サイトが作成しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ランダムフォレストは、Breiman が2001年の論文「Random Forests」（Machine Learning 45巻1号）で発表しました。scikit-learn の公式ドキュメントによると、各決定木は復元抽出した標本から作られ、さらに木の分割のたびに特徴量の一部が無作為に選ばれます。この2つの無作為性の目的は予測の分散を小さくすることで、単独の決定木は分散が大きく過学習しやすいため、誤りの傾向が異なる木の予測を平均すると誤りの一部が打ち消し合う、と説明されています。一方で、偏り（バイアス）がわずかに大きくなる場合があるとも記載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同ドキュメントは、バギングは過学習を抑える方法であるため、深く伸ばした決定木のような強く複雑なモデルと組み合わせると効果が出やすいとしています。
          </p>
        </section>

        <section id="boosting" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ブースティング（AdaBoost・勾配ブースティング）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ブースティングは、モデルを1つずつ順番に追加し、後のモデルに前のモデルの誤りを補わせる手法です。scikit-learn の公式ドキュメントでは、浅い決定木のような弱いモデルと組み合わせると効果が出やすいとされています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>AdaBoost：Freund と Schapire が提案した手法です。scikit-learn の公式ドキュメントでは、ランダムな推測よりわずかに良い程度の弱いモデルを、重みを変えたデータで繰り返し学習させ、予測を重み付きの多数決（または和）でまとめると説明されています。論文は「A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting」（Journal of Computer and System Sciences 55巻1号、1997年）です。</li>
            <li>勾配ブースティング：Jerome H. Friedman の論文「Greedy function approximation: A gradient boosting machine」（The Annals of Statistics 29巻5号、2001年）にもとづく手法です。scikit-learn の公式ドキュメントでは、微分可能な任意の損失関数へブースティングを一般化したもので、表形式のデータの分類と回帰に優れたモデルと説明されています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learn には勾配ブースティングの実装が2つあります。公式ドキュメントによると、HistGradientBoostingClassifier は特徴量の値を区間（ビン）にまとめて扱う方式で、標本数が数万を超える場合には GradientBoostingClassifier より桁違いに速くなることがあり、欠損値とカテゴリ変数にもそのまま対応しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実務では、scikit-learn 以外の勾配ブースティングのライブラリも広く使われています。各ライブラリの公式ドキュメントの説明と、GitHub 上の最新リリースは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ライブラリ</th><th className="border border-slate-200 px-3 py-2 text-left">公式ドキュメントに記載された特徴</th><th className="border border-slate-200 px-3 py-2 text-left">最新リリース（公開日）</th><th className="border border-slate-200 px-3 py-2 text-left">ライセンス</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">XGBoost</td><td className="border border-slate-200 px-3 py-2">効率性・柔軟性・移植性を重視した分散型の勾配ブースティングのライブラリ。並列の木のブースティングを提供</td><td className="border border-slate-200 px-3 py-2">v3.5.0（2026年12月21日）</td><td className="border border-slate-200 px-3 py-2">Apache-2.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LightGBM</td><td className="border border-slate-200 px-3 py-2">ヒストグラムにもとづく学習で計算量とメモリを削減。木を葉ごと（best-first）に成長させ、データが少ない場合の過学習には max_depth で深さを制限</td><td className="border border-slate-200 px-3 py-2">v4.7.0（2026年7月18日）</td><td className="border border-slate-200 px-3 py-2">MIT</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CatBoost</td><td className="border border-slate-200 px-3 py-2">決定木の勾配ブースティング。木の分割を選ぶ前に、カテゴリ変数を各種の統計量で数値に変換</td><td className="border border-slate-200 px-3 py-2">v1.2.10（2026年2月19日）</td><td className="border border-slate-200 px-3 py-2">Apache-2.0</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各ライブラリの公式ドキュメントと GitHub API のリリース情報（releases/latest）をもとに当サイトが作成しました（2026年12月27日確認）。公開日は UTC です。LightGBM のリポジトリは現在 lightgbm-org/LightGBM に移っています。</p>
        </section>

        <section id="voting-stacking" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">投票とスタッキング</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            投票（Voting）は、考え方の異なる複数のモデルの予測を、多数決（ハード投票）または予測確率の平均（ソフト投票）でまとめます。scikit-learn の公式ドキュメントでは、同程度の性能のモデルを組み合わせ、それぞれの弱点を補い合う用途に向くとされています。ソフト投票では、引数 weights でモデルごとの重みを指定できます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            スタッキング（Stacked generalization）は、David H. Wolpert の論文「Stacked generalization」（Neural Networks 5巻2号、1992年）に由来する手法です。各モデルの予測を並べて最終段のモデル（final_estimator）の入力にします。scikit-learn の StackingClassifier は、過学習を避けるため、内部で cross_val_predict を使い、学習に使っていないデータに対する予測で最終段のモデルを学習させます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメントは、スタッキングの予測精度は実際には土台となるモデルのうち最良のものと同程度で、各モデルの長所を組み合わせることで上回る場合もある一方、学習の計算コストは大きいとしています。
          </p>
        </section>

        <section id="benchmark" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイトの実測：精度と学習時間</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、scikit-learn に同梱されている2つのデータセットを使い、単一の決定木と7種類のアンサンブル手法の正解率と学習時間を比較しました。条件は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>実行日：2026年12月27日</li>
            <li>実行環境：Python 3.9.6、scikit-learn 1.6.1、NumPy 2.0.2、macOS 26.5.2（Apple M4、arm64）</li>
            <li>データ：乳がん診断データ（load_breast_cancer、569件・特徴量30・2クラス）、ワインデータ（load_wine、178件・特徴量13・3クラス）</li>
            <li>評価：層化5分割交差検証（StratifiedKFold、shuffle=True、random_state=0）の正解率の平均と標準偏差、各分割の学習時間の平均</li>
            <li>設定：random_state=0 で固定し、n_jobs=1（逐次実行）とし、ハイパーパラメータの調整は行っていません</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">実行したコードの要旨は次のとおりです。</p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4 leading-6"><code>{`from sklearn.datasets import load_breast_cancer, load_wine
from sklearn.model_selection import StratifiedKFold, cross_validate
from sklearn.ensemble import (BaggingClassifier, RandomForestClassifier,
    AdaBoostClassifier, GradientBoostingClassifier,
    HistGradientBoostingClassifier, VotingClassifier, StackingClassifier)
from sklearn.tree import DecisionTreeClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

RS = 0
base = [
    ("lr", make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))),
    ("knn", make_pipeline(StandardScaler(), KNeighborsClassifier())),
    ("dt", DecisionTreeClassifier(random_state=RS)),
]
models = {
    "決定木（単体）": DecisionTreeClassifier(random_state=RS),
    "バギング": BaggingClassifier(DecisionTreeClassifier(random_state=RS),
                                n_estimators=100, random_state=RS),
    "ランダムフォレスト": RandomForestClassifier(n_estimators=100, random_state=RS),
    "AdaBoost": AdaBoostClassifier(n_estimators=100, random_state=RS),
    "勾配ブースティング": GradientBoostingClassifier(n_estimators=100, random_state=RS),
    "HistGradientBoosting": HistGradientBoostingClassifier(random_state=RS),
    "投票": VotingClassifier(base, voting="soft"),
    "スタッキング": StackingClassifier(base,
        final_estimator=LogisticRegression(max_iter=1000), cv=5),
}
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=RS)
for loader in (load_breast_cancer, load_wine):
    X, y = loader(return_X_y=True)
    for name, m in models.items():
        r = cross_validate(m, X, y, cv=cv, scoring="accuracy", n_jobs=1)
        print(name, r["test_score"].mean(), r["test_score"].std(),
              r["fit_time"].mean())`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は次のとおりです。正解率は0から1の値で、0.9262は92.62％を表します。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">乳がん診断データ（569件・2クラス）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-right">正解率（平均）</th><th className="border border-slate-200 px-3 py-2 text-right">標準偏差</th><th className="border border-slate-200 px-3 py-2 text-right">学習時間（秒）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-slate-50"><td className="border border-slate-200 px-3 py-2">決定木（単体）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9262</td><td className="border border-slate-200 px-3 py-2 text-right">0.0218</td><td className="border border-slate-200 px-3 py-2 text-right">0.0036</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">バギング（決定木100本）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9596</td><td className="border border-slate-200 px-3 py-2 text-right">0.0171</td><td className="border border-slate-200 px-3 py-2 text-right">0.2209</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ランダムフォレスト（100本）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9649</td><td className="border border-slate-200 px-3 py-2 text-right">0.0146</td><td className="border border-slate-200 px-3 py-2 text-right">0.0660</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AdaBoost（100回）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9719</td><td className="border border-slate-200 px-3 py-2 text-right">0.0066</td><td className="border border-slate-200 px-3 py-2 text-right">0.1125</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">勾配ブースティング（100回）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9649</td><td className="border border-slate-200 px-3 py-2 text-right">0.0184</td><td className="border border-slate-200 px-3 py-2 text-right">0.1884</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HistGradientBoosting</td><td className="border border-slate-200 px-3 py-2 text-right">0.9701</td><td className="border border-slate-200 px-3 py-2 text-right">0.0089</td><td className="border border-slate-200 px-3 py-2 text-right">0.2440</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">投票（ソフト：LR・kNN・決定木）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9684</td><td className="border border-slate-200 px-3 py-2 text-right">0.0142</td><td className="border border-slate-200 px-3 py-2 text-right">0.0086</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スタッキング（LR・kNN・決定木→LR）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9754</td><td className="border border-slate-200 px-3 py-2 text-right">0.0151</td><td className="border border-slate-200 px-3 py-2 text-right">0.0487</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">ワインデータ（178件・3クラス）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-right">正解率（平均）</th><th className="border border-slate-200 px-3 py-2 text-right">標準偏差</th><th className="border border-slate-200 px-3 py-2 text-right">学習時間（秒）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-slate-50"><td className="border border-slate-200 px-3 py-2">決定木（単体）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9273</td><td className="border border-slate-200 px-3 py-2 text-right">0.0513</td><td className="border border-slate-200 px-3 py-2 text-right">0.0005</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">バギング（決定木100本）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9552</td><td className="border border-slate-200 px-3 py-2 text-right">0.0220</td><td className="border border-slate-200 px-3 py-2 text-right">0.0627</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ランダムフォレスト（100本）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9719</td><td className="border border-slate-200 px-3 py-2 text-right">0.0176</td><td className="border border-slate-200 px-3 py-2 text-right">0.0369</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AdaBoost（100回）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9665</td><td className="border border-slate-200 px-3 py-2 text-right">0.0207</td><td className="border border-slate-200 px-3 py-2 text-right">0.0483</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">勾配ブースティング（100回）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9494</td><td className="border border-slate-200 px-3 py-2 text-right">0.0210</td><td className="border border-slate-200 px-3 py-2 text-right">0.1173</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HistGradientBoosting</td><td className="border border-slate-200 px-3 py-2 text-right">0.9717</td><td className="border border-slate-200 px-3 py-2 text-right">0.0181</td><td className="border border-slate-200 px-3 py-2 text-right">0.2633</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">投票（ソフト：LR・kNN・決定木）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9721</td><td className="border border-slate-200 px-3 py-2 text-right">0.0248</td><td className="border border-slate-200 px-3 py-2 text-right">0.0029</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スタッキング（LR・kNN・決定木→LR）</td><td className="border border-slate-200 px-3 py-2 text-right">0.9776</td><td className="border border-slate-200 px-3 py-2 text-right">0.0112</td><td className="border border-slate-200 px-3 py-2 text-right">0.0202</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトによる実測（2026年12月27日、上記の実行環境）。学習時間は5分割それぞれの学習（fit）にかかった時間の平均で、予測にかかった時間は含みません。LR はロジスティック回帰、kNN は k近傍法です。</p>

          <p className="text-slate-600 leading-relaxed mb-4">結果から読み取れる点は次のとおりです。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>両方のデータセットで、7種類のアンサンブル手法すべての平均正解率が単一の決定木（0.9262、0.9273）を上回りました。</li>
            <li>標準偏差も、両データセットとも全手法で単一の決定木（0.0218、0.0513）より小さく、分割による精度のばらつきが小さくなりました。</li>
            <li>平均正解率が最も高かったのは両データセットともスタッキング（0.9754、0.9776）でした。ただし、上位の手法どうしの差は標準偏差の範囲に収まっており、この実験だけでどの手法が優れているとは判断できません。</li>
            <li>乳がん診断データでの学習時間は、単一の決定木の0.0036秒に対し、ランダムフォレストが約18倍、バギングが約61倍でした。</li>
            <li>HistGradientBoosting は、今回のような数百件規模のデータでは GradientBoostingClassifier より学習時間が長くなりました。公式ドキュメントが高速化の効果を示しているのは標本数が数万を超える場合で、今回の結果はそれと矛盾するものではありません。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じコードを2回実行したところ、正解率と標準偏差はすべて同じ値になりました。学習時間は実行のたびに変わり、最も差が大きかったワインデータの HistGradientBoosting では、1回目0.2633秒、2回目0.1797秒でした。学習時間は傾向をつかむための目安としてご覧ください。また、HistGradientBoostingClassifier は公式ドキュメントのとおり内部で並列処理を行うため、ほかの手法と完全に同じ条件の逐次実行にはなっていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この実験は、件数の少ない2つのデータセットで、初期設定に近い条件のまま比較したものです。データの規模や性質が異なる場合、またハイパーパラメータを調整した場合には、順位が入れ替わる可能性があります。なお、実験には Python 3.9 で動作する scikit-learn 1.6.1 を使いました。2026年12月27日時点の公式ドキュメントの安定版は 1.10.0 です。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手法を選ぶ際の目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメントの説明と当サイトの実測をもとに整理した目安です。最終的には、対象のデータで交差検証を行って比較することをおすすめします。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">候補</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">まず基準となる精度を手早く確認したい</td><td className="border border-slate-200 px-3 py-2">ランダムフォレスト</td><td className="border border-slate-200 px-3 py-2">公式ドキュメントのとおり引数 n_jobs で木の構築を並列化でき、今回の実測でも初期設定のまま単一の決定木を上回りました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">数万件以上の表形式データで精度を詰めたい</td><td className="border border-slate-200 px-3 py-2">HistGradientBoosting、XGBoost、LightGBM、CatBoost</td><td className="border border-slate-200 px-3 py-2">各公式ドキュメントで、学習の高速化や大規模データへの対応が説明されています。HistGradientBoosting と LightGBM は、特徴量の値を区間にまとめるヒストグラム方式を採用しています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">カテゴリ変数が多い</td><td className="border border-slate-200 px-3 py-2">CatBoost、HistGradientBoosting</td><td className="border border-slate-200 px-3 py-2">公式ドキュメントで、カテゴリ変数をそのまま扱えることが説明されています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">種類の異なるモデルがすでに複数ある</td><td className="border border-slate-200 px-3 py-2">投票、スタッキング</td><td className="border border-slate-200 px-3 py-2">既存のモデルを土台として組み合わせられます。スタッキングは内部で交差検証を行うため、学習の計算量が増えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">予測の根拠を説明する必要がある</td><td className="border border-slate-200 px-3 py-2">単一のモデルと比較したうえで判断</td><td className="border border-slate-200 px-3 py-2">モデルの数が増えるほど、個々の予測の根拠をたどる作業は難しくなります</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learn の公式ドキュメントは、勾配ブースティング木を表形式のデータに優れたモデルとしています。売上・顧客・設備などの表形式のデータから予測モデルを作る業務では、アンサンブル学習が比較の候補に入ります。担当する職種によって、関わり方は次のように異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>データサイエンティスト：手法の選定、交差検証による比較、特徴量の設計、結果の解釈と説明を担当する場合があります。詳しくは<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>でご説明しています。</li>
            <li>機械学習エンジニア・AIエンジニア：学習したモデルを本番環境に組み込み、学習時間・推論時間・メモリ使用量・再学習の運用を担当する場合があります。本記事の実測のように、手法によって学習時間は数十倍変わるため、精度とあわせて計算コストを見積もる場面があります。詳しくは<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>をご覧ください。</li>
            <li>データアナリスト：予測モデルを作る機会は職場によって異なりますが、ランダムフォレストなどの特徴量の重要度を、要因の分析に使う場合があります。<Link href="/knowledge/data-analyst/" className="text-blue-600 hover:underline">データアナリストとは</Link>もあわせてご覧ください。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実験で使った scikit-learn は Python のライブラリで、XGBoost・LightGBM・CatBoost にも Python 用のパッケージがあります。Python の基礎は<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>、機械学習分野への転職の進め方は<Link href="/skill/ai-ml/" className="text-blue-600 hover:underline">AI・機械学習エンジニア転職の進め方</Link>、機械学習を含むAIの分類は<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類とは</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票に「機械学習の実務経験」と書かれている場合は、面談で、扱うデータの規模（件数・特徴量の数）と、使っている手法やライブラリを確認すると、求められる業務の範囲を把握しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月27日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>scikit-learn User Guide「1.11. Ensembles: Gradient boosting, random forests, bagging, voting, stacking」：<a href="https://scikit-learn.org/stable/modules/ensemble.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/ensemble.html</a></li>
            <li>Breiman, L. (1996). Bagging predictors. Machine Learning, 24(2), 123-140：<a href="https://doi.org/10.1007/BF00058655" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doi.org/10.1007/BF00058655</a></li>
            <li>Breiman, L. (2001). Random Forests. Machine Learning, 45(1), 5-32：<a href="https://doi.org/10.1023/A:1010933404324" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doi.org/10.1023/A:1010933404324</a></li>
            <li>Freund, Y. and Schapire, R. E. (1997). A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting. Journal of Computer and System Sciences, 55(1), 119-139：<a href="https://doi.org/10.1006/jcss.1997.1504" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doi.org/10.1006/jcss.1997.1504</a></li>
            <li>Friedman, J. H. (2001). Greedy function approximation: A gradient boosting machine. The Annals of Statistics, 29(5), 1189-1232：<a href="https://doi.org/10.1214/aos/1013203451" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doi.org/10.1214/aos/1013203451</a></li>
            <li>Wolpert, D. H. (1992). Stacked generalization. Neural Networks, 5(2), 241-259：<a href="https://doi.org/10.1016/S0893-6080(05)80023-1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doi.org/10.1016/S0893-6080(05)80023-1</a></li>
            <li>XGBoost Documentation：<a href="https://xgboost.readthedocs.io/en/stable/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://xgboost.readthedocs.io/en/stable/</a>／リリース v3.5.0：<a href="https://github.com/dmlc/xgboost/releases/tag/v3.5.0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/dmlc/xgboost/releases/tag/v3.5.0</a></li>
            <li>LightGBM Documentation「Features」：<a href="https://lightgbm.readthedocs.io/en/stable/Features.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://lightgbm.readthedocs.io/en/stable/Features.html</a>／リリース v4.7.0：<a href="https://github.com/lightgbm-org/LightGBM/releases/tag/v4.7.0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/lightgbm-org/LightGBM/releases/tag/v4.7.0</a></li>
            <li>CatBoost Documentation「Transforming categorical features to numerical features」：<a href="https://catboost.ai/docs/en/concepts/algorithm-main-stages_cat-to-numberic" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://catboost.ai/docs/en/concepts/algorithm-main-stages_cat-to-numberic</a>／リリース v1.2.10：<a href="https://github.com/catboost/catboost/releases/tag/v1.2.10" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/catboost/catboost/releases/tag/v1.2.10</a></li>
            <li>当サイトによる実測：scikit-learn 1.6.1 の同梱データセット（load_breast_cancer、load_wine）を使用し、2026年12月27日に実行</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "データアナリストとは", href: "/knowledge/data-analyst/" },
              { name: "AIの種類とは", href: "/knowledge/ai-types/" },
              { name: "AI・機械学習エンジニア転職の進め方", href: "/skill/ai-ml/" },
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
