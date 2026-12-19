import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AtCoderは転職に使えるか｜色別の人数と中途求人135件の要求ランクを当サイト集計【2026年】";
const DESCRIPTION =
  "AtCoderのレーティングが転職でどう使われるかを公式資料で確認しました。色別の人数（アクティブ12.5万人）と、AtCoderJobsの中途求人135件の要求ランクを当サイトで集計し、企業公式の求人例とPAST・基本情報も比較しています。";
const URL = "/knowledge/atcoder-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "official", label: "AtCoder公式による色別の説明と業務との関係" },
  { id: "distribution", label: "色別の人数と割合（当サイト集計）" },
  { id: "atcoder-jobs", label: "AtCoderJobsでのレーティングの使われ方（中途求人135件を当サイト集計）" },
  { id: "company-examples", label: "企業の公式求人でAtCoderが条件に書かれている例" },
  { id: "compare", label: "アルゴリズム実技検定（PAST）・基本情報技術者試験との比較" },
  { id: "how-to", label: "30〜40代がAtCoderを転職で使うときの整理" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AtCoderの緑色は転職で評価されますか？",
    a: "AtCoderJobsの中途採用求人135件では、緑色（要求ランクC）以上を求める求人が68.9％で、緑色があれば約7割の求人の要求ランクを満たします。AtCoder公式も、緑色を業務上よく発生する複雑な処理に対応できる水準と説明しています。ただし、一般の求人で色を条件にしている例は限られるため、実務経験とあわせて示すのが目安です。",
  },
  {
    q: "AtCoderのレーティングがあれば年収は上がりますか？",
    a: "当サイトの集計では、AtCoderJobsの中途求人の年収下限の中央値は、要求ランクが茶色・緑色・水色のいずれでも600万円で、色による差はほとんどありませんでした。年収は職務内容や経験で決まる部分が大きいと考えられます。",
  },
  {
    q: "30代・40代からAtCoderを始めても転職に間に合いますか？",
    a: "AtCoder公式は、緑色について1年以上取り組んでいる人も多いと説明しています。転職時期が近い場合は、1回の受験で等級が付くアルゴリズム実技検定（PAST、一般8,800円）や、実務の成果で示す方法を併用するのが現実的です。AtCoderJobsの登録ユーザは35歳以下が大半とされています。",
  },
  {
    q: "AtCoderとアルゴリズム実技検定（PAST）はどちらが転職に向いていますか？",
    a: "AtCoderJobsの求人はAtCoderのレーティング（要求ランク）で応募条件が決まるため、AtCoderJobsを使う場合はレーティングが必要です。PASTは5段階の等級と点数基準が公開されており、2年間有効です。応募先の求人票に書かれている指標に合わせて選ぶのが目安です。",
  },
  {
    q: "職務経歴書にAtCoderの色はどう書けばよいですか？",
    a: "レーティングの数値と色、到達時期、参加回数を書き、AtCoderのユーザページのURLを添えると確認しやすくなります。AtCoder公式は生成AIの利用に触れて監視付きのテストでの確認を企業に勧めているため、選考でコーディングテストが課される場合があることも想定しておくことをおすすめします。",
  },
];

export default function AtcoderJobChangePage() {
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
          { name: "AtCoder 転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AtCoderは転職に使えるか｜色別の人数と中途求人135件の要求ランクを当サイト集計</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AtCoderのレーティングは転職でどう使われるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AtCoderのレーティングは、AtCoder社の求人サービス「AtCoderJobs」では応募条件（要求ランク）としてそのまま使われています。中途採用求人135件を当サイトで集計したところ、緑色（800）以上を求める求人が68.9％でした。一方、企業が自社の採用ページで応募条件に色を書いている例は、当サイトが確認した範囲では数理最適化などアルゴリズム職が中心で、一般のWeb開発職では経験や実績を補う材料として扱うのが目安です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・AtCoder公式は、緑色（800以上）を「業務上よく発生する複雑な処理」に対応できる水準、水色（1200以上）を「アルゴリズムの絡んだ開発が特技と呼べる」水準と説明しています</li>
              <li>・Algorithm部門のアクティブユーザ125,243人のうち、緑色以上は17.88％、水色以上は8.98％です（2026年12月19日のランキングを当サイト集計）</li>
              <li>・企業公式の求人では、株式会社グリッドが「AtCoder Algorithmレート水色以上」を歓迎要件に、Heuristicレート青色以上を必須要件の選択肢の1つに挙げていました</li>
              <li>・AtCoderJobsの採用担当者向けページには、登録ユーザは「35歳以下のユーザが大半を占めています」と書かれています。30〜40代は実務経験とあわせて示すことが前提になります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            AtCoderのレーティングや色は、プログラミングの力を数値で示せる指標として知られています。本記事では、AtCoder株式会社が公開している色別の説明、ランキングページ、求人サービスAtCoderJobsの掲載求人を当サイトで取得・集計し、レーティングが転職の場面でどのように使われているかを確認しました。あわせて、企業が自社の採用ページで応募条件・歓迎条件にAtCoderを書いている例を、URLつきで掲載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AtCoderの練習方法やLeetCode・paizaとの使い分けは<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト対策</Link>、基本情報技術者試験の科目Bで問われる論理は<Link href="/knowledge/programming-logical-thinking/" className="text-blue-600 hover:underline">プログラミングで論理的思考は身につくか</Link>でご説明しています。本記事は「転職での評価と使い方」に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "AtCoder「Algorithm部門のレーティングと業務における期待できる活躍」",
            "AtCoder ランキング（Algorithm・アクティブユーザ）を当サイト集計",
            "AtCoderJobs 中途採用求人135件を当サイト集計",
            "各社採用ページ（グリッド・OptHub・ALGO ARTIS・MagicPod・pluszero）",
            "アルゴリズム実技検定（PAST）公式・IPA 基本情報技術者試験",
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

        <section id="official" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AtCoder公式による色別の説明と業務との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AtCoderのAlgorithm部門のレーティングは、コンテストに参加するたびに成績に応じて上下し、400点刻みで色が付きます。当サイトでランキングページの表示色を確認したところ、0〜399が灰色、400〜799が茶色、800〜1199が緑色、1200〜1599が水色、1600〜1999が青色、2000〜2399が黄色、2400〜2799が橙色、2800以上が赤色でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AtCoder株式会社は、採用担当者向けのページ「Algorithm部門のレーティングと業務における期待できる活躍」で、色ごとに期待できる能力をAtCoder代表の所感として公開しています。要点を抜粋すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">色（レーティング）</th><th className="border border-slate-200 px-3 py-2 text-right">AtCoder公表の分布（実レーティング上位）</th><th className="border border-slate-200 px-3 py-2 text-left">業務との関係についての公式の説明（要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">茶色（400以上）</td><td className="border border-slate-200 px-3 py-2 text-right">26.14％</td><td className="border border-slate-200 px-3 py-2">コーディングへの安心感がある程度持てる。動的計画法・二分探索などの典型的なアルゴリズムを適用できる</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">緑色（800以上）</td><td className="border border-slate-200 px-3 py-2 text-right">14.55％</td><td className="border border-slate-200 px-3 py-2">業務上よく発生する複雑な処理はこの難易度までが多く、職種によってはこのレーティングを上限と見てよい</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">水色（1200以上）</td><td className="border border-slate-200 px-3 py-2 text-right">7.03％</td><td className="border border-slate-200 px-3 py-2">アルゴリズムの絡んだ開発が特技と呼べる水準。巨大なデータベースを扱うサーバサイドエンジニアなどはこのくらいあると良いことが多い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">青色（1600以上）</td><td className="border border-slate-200 px-3 py-2 text-right">3.08％</td><td className="border border-slate-200 px-3 py-2">大抵の業務では必要ないが、大きなデータ・数理的な処理・研究開発に近い業務では大きな力になる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">黄色（2000以上）</td><td className="border border-slate-200 px-3 py-2 text-right">1.2％</td><td className="border border-slate-200 px-3 py-2">研究開発などには役立つが、扱う内容は非常に専門的になり、多くの場合は青色と特に変わらない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AtCoder株式会社「Algorithm部門のレーティングと業務における期待できる活躍」の「AtCoderの色別に期待できる能力」。分布は同ページ記載の2026年6月15日時点の値で、全ユーザから計算した実レーティング分布です。説明文は当サイトで要約しています。灰色・橙色・赤色の行は省略しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じページでは、AtCoderで培った能力が業務で役立つかは「会社・業種・業務内容に依存します」とも書かれています。また、生成AIを使っても灰色上位（147以上）に到達するのは簡単であるため、監視付きのコーディングテストなどで確認する必要があるとしています。企業側がレーティングだけで判断せず、選考で別途確認する場合があることを前提にすることをおすすめします。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">レーティングと実装速度（公式データ）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同ページには、実装の重い問題（AtCoder Beginner Contest 322 D問題）の色別の正解率も掲載されています。1問以上正解した参加者に対する正解率です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">レーティング</th><th className="border border-slate-200 px-3 py-2 text-right">正解率</th><th className="border border-slate-200 px-3 py-2 text-right">正解までの平均時間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2000以上</td><td className="border border-slate-200 px-3 py-2 text-right">82.3％</td><td className="border border-slate-200 px-3 py-2 text-right">21分49秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">青</td><td className="border border-slate-200 px-3 py-2 text-right">81.4％</td><td className="border border-slate-200 px-3 py-2 text-right">30分16秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">水</td><td className="border border-slate-200 px-3 py-2 text-right">56.1％</td><td className="border border-slate-200 px-3 py-2 text-right">38分47秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">緑</td><td className="border border-slate-200 px-3 py-2 text-right">22.3％</td><td className="border border-slate-200 px-3 py-2 text-right">55分5秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">茶</td><td className="border border-slate-200 px-3 py-2 text-right">2.7％</td><td className="border border-slate-200 px-3 py-2 text-right">1時間4分12秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">灰</td><td className="border border-slate-200 px-3 py-2 text-right">0.1％</td><td className="border border-slate-200 px-3 py-2 text-right">1時間2分34秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同ページ「AtCoderのレーティングと実装速度」。平均時間は前の問題から D問題の正解までにかかった時間の平均です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            緑色と水色の間で正解率が2倍以上に開いており、公式の説明でも、レーティングは問題の理解・設計・コーディングの速度と大きく相関するとされています。
          </p>
        </section>

        <section id="distribution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">色別の人数と割合（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、AtCoderのランキングページ（Algorithm部門・アクティブユーザのみ）を、レーティングの範囲と国で絞り込み、色ごとの人数を数えました。アクティブユーザは「過去2年以内にRatedコンテストに一度でも参加したユーザ」です（同ページの注記）。取得は2026年12月19日、ページ更新は同日4時時点で、robots.txt で禁止されていないページを3秒以上の間隔をあけて取得しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">色</th><th className="border border-slate-200 px-3 py-2 text-left">レーティング</th><th className="border border-slate-200 px-3 py-2 text-right">全体（人）</th><th className="border border-slate-200 px-3 py-2 text-right">全体の割合</th><th className="border border-slate-200 px-3 py-2 text-right">その色以上（全体）</th><th className="border border-slate-200 px-3 py-2 text-right">国＝日本（人）</th><th className="border border-slate-200 px-3 py-2 text-right">日本の割合</th><th className="border border-slate-200 px-3 py-2 text-right">その色以上（日本）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">灰</td><td className="border border-slate-200 px-3 py-2">0〜399</td><td className="border border-slate-200 px-3 py-2 text-right">87,195</td><td className="border border-slate-200 px-3 py-2 text-right">69.62％</td><td className="border border-slate-200 px-3 py-2 text-right">100.00％</td><td className="border border-slate-200 px-3 py-2 text-right">15,967</td><td className="border border-slate-200 px-3 py-2 text-right">64.32％</td><td className="border border-slate-200 px-3 py-2 text-right">100.00％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">茶</td><td className="border border-slate-200 px-3 py-2">400〜799</td><td className="border border-slate-200 px-3 py-2 text-right">15,651</td><td className="border border-slate-200 px-3 py-2 text-right">12.50％</td><td className="border border-slate-200 px-3 py-2 text-right">30.38％</td><td className="border border-slate-200 px-3 py-2 text-right">4,254</td><td className="border border-slate-200 px-3 py-2 text-right">17.14％</td><td className="border border-slate-200 px-3 py-2 text-right">35.68％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">緑</td><td className="border border-slate-200 px-3 py-2">800〜1199</td><td className="border border-slate-200 px-3 py-2 text-right">11,154</td><td className="border border-slate-200 px-3 py-2 text-right">8.91％</td><td className="border border-slate-200 px-3 py-2 text-right">17.88％</td><td className="border border-slate-200 px-3 py-2 text-right">2,531</td><td className="border border-slate-200 px-3 py-2 text-right">10.19％</td><td className="border border-slate-200 px-3 py-2 text-right">18.55％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">水</td><td className="border border-slate-200 px-3 py-2">1200〜1599</td><td className="border border-slate-200 px-3 py-2 text-right">6,337</td><td className="border border-slate-200 px-3 py-2 text-right">5.06％</td><td className="border border-slate-200 px-3 py-2 text-right">8.98％</td><td className="border border-slate-200 px-3 py-2 text-right">1,206</td><td className="border border-slate-200 px-3 py-2 text-right">4.86％</td><td className="border border-slate-200 px-3 py-2 text-right">8.35％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">青</td><td className="border border-slate-200 px-3 py-2">1600〜1999</td><td className="border border-slate-200 px-3 py-2 text-right">3,152</td><td className="border border-slate-200 px-3 py-2 text-right">2.52％</td><td className="border border-slate-200 px-3 py-2 text-right">3.92％</td><td className="border border-slate-200 px-3 py-2 text-right">556</td><td className="border border-slate-200 px-3 py-2 text-right">2.24％</td><td className="border border-slate-200 px-3 py-2 text-right">3.50％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">黄</td><td className="border border-slate-200 px-3 py-2">2000〜2399</td><td className="border border-slate-200 px-3 py-2 text-right">1,406</td><td className="border border-slate-200 px-3 py-2 text-right">1.12％</td><td className="border border-slate-200 px-3 py-2 text-right">1.40％</td><td className="border border-slate-200 px-3 py-2 text-right">232</td><td className="border border-slate-200 px-3 py-2 text-right">0.93％</td><td className="border border-slate-200 px-3 py-2 text-right">1.26％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">橙</td><td className="border border-slate-200 px-3 py-2">2400〜2799</td><td className="border border-slate-200 px-3 py-2 text-right">250</td><td className="border border-slate-200 px-3 py-2 text-right">0.20％</td><td className="border border-slate-200 px-3 py-2 text-right">0.28％</td><td className="border border-slate-200 px-3 py-2 text-right">52</td><td className="border border-slate-200 px-3 py-2 text-right">0.21％</td><td className="border border-slate-200 px-3 py-2 text-right">0.32％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">赤</td><td className="border border-slate-200 px-3 py-2">2800以上</td><td className="border border-slate-200 px-3 py-2 text-right">98</td><td className="border border-slate-200 px-3 py-2 text-right">0.08％</td><td className="border border-slate-200 px-3 py-2 text-right">0.08％</td><td className="border border-slate-200 px-3 py-2 text-right">28</td><td className="border border-slate-200 px-3 py-2 text-right">0.11％</td><td className="border border-slate-200 px-3 py-2 text-right">0.11％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計</td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2 text-right">125,243</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td><td className="border border-slate-200 px-3 py-2 text-right"></td><td className="border border-slate-200 px-3 py-2 text-right">24,826</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td><td className="border border-slate-200 px-3 py-2 text-right"></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AtCoder「ランキング」（Algorithm・アクティブユーザのみ）を当サイトで集計（2026年12月19日取得）。人数は絞り込み後の最終ページ番号×1ページ100件から算出し、色ごとの合計が全体件数と一致することを確認しています。「国＝日本」はユーザが登録した国が日本の人数です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            前の節の公式の分布（全ユーザ基準、緑色以上14.55％）と比べると、アクティブユーザだけで数えた当サイト集計は緑色以上が17.88％とやや高くなります。参加をやめた人が分母から外れるためと考えられます。いずれの数え方でも、緑色はアクティブな参加者の上位2割弱、水色は上位1割弱に当たり、AtCoderJobsの求人の要求水準（次の節）もこの範囲に集中しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、AtCoderの参加登録者数は約900,000人（うち日本人約345,000人）とされています（アルゴリズム実技検定の公式サイトの会社紹介）。登録者のうち、過去2年以内にRatedコンテストに参加した人が上記の125,243人です。
          </p>
        </section>

        <section id="atcoder-jobs" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AtCoderJobsでのレーティングの使われ方（中途求人135件を当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AtCoderJobsは、AtCoder株式会社が運営する求人サービスで、「AtCoderで評価されたレーティングを使って企業に応募できるサービス」と説明されています。企業は求人ごとに「要求ランク」を設定でき、採用担当者向けページでは「ランクによる求人票の応募制限」ができると案内されています。求職者はAtCoderのアカウントでログインし、プロフィールを入力して応募します。中途採用向けには、AtCoder社員が求人を紹介する職業紹介サービス「AtCoderJobsAgent」もあります（利用者の費用負担はないと案内されています）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">要求ランクと色の対応</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            AtCoderJobsの要求ランクはSSS・SS・S・A・B・C・D・E・Fの記号で表示されます。対応表は公式ページに明記されていませんが、AtCoder公式のコンテストページ（ABC439）で同じ求人の要求ランクが色で表示されているため、当サイトで照合しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要求ランク</th><th className="border border-slate-200 px-3 py-2 text-left">色</th><th className="border border-slate-200 px-3 py-2 text-left">照合の根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">F</td><td className="border border-slate-200 px-3 py-2">なし（レーティングがないユーザも可）</td><td className="border border-slate-200 px-3 py-2">ABC439のページで「なし」と表示された求人（offers/2）がAtCoderJobsではF</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">E</td><td className="border border-slate-200 px-3 py-2">灰色（コンテスト参加経験あり）</td><td className="border border-slate-200 px-3 py-2">AtCoderJobsの説明「コンテスト参加経験があるユーザ」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">D</td><td className="border border-slate-200 px-3 py-2">茶色</td><td className="border border-slate-200 px-3 py-2">ABC439で「茶色」の求人（offers/917）がD</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C</td><td className="border border-slate-200 px-3 py-2">緑色</td><td className="border border-slate-200 px-3 py-2">ABC439で「緑色」の求人（offers/410）がC</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">B</td><td className="border border-slate-200 px-3 py-2">水色</td><td className="border border-slate-200 px-3 py-2">ABC439で「水色」の求人（offers/22）がB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">A</td><td className="border border-slate-200 px-3 py-2">青色</td><td className="border border-slate-200 px-3 py-2">ABC439で「青色」の求人（offers/405）がA</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">S・SS・SSS</td><td className="border border-slate-200 px-3 py-2">黄色・橙色・赤色に相当すると考えられます</td><td className="border border-slate-200 px-3 py-2">公式の割合（1.27％・0.31％・0.09％）が黄・橙・赤の分布と近いことからの当サイトの推定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AtCoder「ABC439」コンテストページのAtCoderJobs求人紹介欄、AtCoderJobsの各求人詳細ページ、AtCoderJobs「採用担当者の方へ」（2026年12月19日確認）。AtCoderJobsのページに掲載されたランクCの割合14.55％は、AtCoder公表の緑色以上の分布14.55％と一致しています。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">中途採用求人の要求ランク（当サイト集計）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月19日にAtCoderJobsの「中途採用」に掲載されていた求人135件（70社）を全件取得し、Algorithm部門の要求ランクと給与欄の年収下限を集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">Algorithmの要求ランク（色）</th><th className="border border-slate-200 px-3 py-2 text-right">求人数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th><th className="border border-slate-200 px-3 py-2 text-right">年収下限の中央値（件数）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">指定なし・F</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2 text-right">5.9％</td><td className="border border-slate-200 px-3 py-2 text-right">660万円（6）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">E（灰）</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">3.0％</td><td className="border border-slate-200 px-3 py-2 text-right">442.5万円（4）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">D（茶）</td><td className="border border-slate-200 px-3 py-2 text-right">30</td><td className="border border-slate-200 px-3 py-2 text-right">22.2％</td><td className="border border-slate-200 px-3 py-2 text-right">600万円（27）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">C（緑）</td><td className="border border-slate-200 px-3 py-2 text-right">47</td><td className="border border-slate-200 px-3 py-2 text-right">34.8％</td><td className="border border-slate-200 px-3 py-2 text-right">600万円（46）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">B（水）</td><td className="border border-slate-200 px-3 py-2 text-right">33</td><td className="border border-slate-200 px-3 py-2 text-right">24.4％</td><td className="border border-slate-200 px-3 py-2 text-right">600万円（31）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">A（青）</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2 text-right">8.1％</td><td className="border border-slate-200 px-3 py-2 text-right">695万円（10）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">S（黄）</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">1.5％</td><td className="border border-slate-200 px-3 py-2 text-right">850万円（2）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計</td><td className="border border-slate-200 px-3 py-2 text-right">135</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td><td className="border border-slate-200 px-3 py-2 text-right">600万円（126）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AtCoderJobs「中途採用」求人一覧（全14ページ）を当サイトで集計（2026年12月19日取得）。年収下限は給与欄が「年収○万円〜」形式の126件から算出しています（月給表記の9件は除外）。Heuristic部門の要求ランクを設定していた求人は38件でした。同一企業の複数求人を含み、最多はフィックスターズの14件です。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>緑色（C）以上を求める求人は93件（68.9％）で、最多は緑色の34.8％でした。</strong>茶色以下や指定なしの求人も42件（31.1％）あります。</li>
            <li><strong>要求ランクが上がっても年収下限の中央値はほとんど変わりません。</strong>D・C・Bはいずれも600万円で、給与は色よりも職務内容や経験で決まっていると読み取れます。件数が少ない青色・黄色の値は参考程度にとどめてください。</li>
            <li><strong>AtCoderJobsの登録ユーザは若年層が中心です。</strong>採用担当者向けページには「35歳以下のユーザが大半を占めています」と書かれており、AtCoderユーザには「コンテストに参加したいだけのユーザも多くいる」との注意書きもあります。</li>
          </ul>
        </section>

        <section id="company-examples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業の公式求人でAtCoderが条件に書かれている例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、AtCoderJobsに求人を出している企業などの自社採用ページを確認し、応募条件・歓迎条件にAtCoderが書かれていた中途採用の求人を抜き出しました（2026年12月19日確認）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">企業・職種</th><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">求人ページの記載</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://hrmos.co/pages/grid/jobs/0000220" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">株式会社グリッド「ヒューリスティック最適化エンジニア」</a></td><td className="border border-slate-200 px-3 py-2">必須（いずれか1つ）</td><td className="border border-slate-200 px-3 py-2">「AtCoderのHeuristicレート青色以上、もしくは黄色パフォーマンス以上を出したことがある」（ほかに最適化エンジンの開発経験、研究経験のいずれか）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">歓迎</td><td className="border border-slate-200 px-3 py-2">「AtCoder Algorithmレート水色以上」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://hrmos.co/pages/grid/jobs/0000210" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">株式会社グリッド「数理最適化エンジニア」</a></td><td className="border border-slate-200 px-3 py-2">歓迎</td><td className="border border-slate-200 px-3 py-2">「競技プログラミングでの実績（例：AtCoder Heuristics Contest）」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://opthub.ai/recruit" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">OptHub株式会社「アルゴリズムエンジニア」</a></td><td className="border border-slate-200 px-3 py-2">必須</td><td className="border border-slate-200 px-3 py-2">「大学等での研究、実案件・個人開発、AtCoder Heuristic Contestなどのアルゴリズムコンペティションのいずれかで、主体的に最適化アルゴリズムを構築した経験」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://herp.careers/v1/algoartis/D4Zv92rehop8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">株式会社ALGO ARTIS「FDE(Forward Deployed Engineer)」</a></td><td className="border border-slate-200 px-3 py-2">歓迎</td><td className="border border-slate-200 px-3 py-2">「競技プログラミング（AtCoder等）でのアクティビティ」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の採用ページ（2026年12月19日確認）。記載は原文のまま引用しています。求人の内容や募集状況は変わることがあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            確認できた例は、いずれも数理最適化・ヒューリスティック最適化を扱う職種でした。また、色を書いている場合も「いずれか1つ」の選択肢や歓迎要件としての扱いで、実務経験や研究経験で代替できる書き方になっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、AtCoderJobsにWeb開発などの求人を出している株式会社MagicPod（自社採用ページの求人6件）と株式会社pluszero（同8件）の採用ページを確認したところ、AtCoderや競技プログラミングに触れた求人はありませんでした。AtCoderのレーティングを活かしたい場合は、自社採用ページの応募条件だけで判断せず、AtCoderJobsのように色を前提に募集している経路も確認するのが目安です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">アルゴリズム実技検定（PAST）・基本情報技術者試験との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AtCoderのレーティング以外に、アルゴリズムの力を示す方法として、AtCoder株式会社のアルゴリズム実技検定（PAST）と、IPAの基本情報技術者試験（科目Bでアルゴリズムを出題）があります。公式の情報を並べると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">AtCoderのレーティング（色）</th><th className="border border-slate-200 px-3 py-2 text-left">アルゴリズム実技検定（PAST）</th><th className="border border-slate-200 px-3 py-2 text-left">基本情報技術者試験</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">主催</td><td className="border border-slate-200 px-3 py-2">AtCoder株式会社</td><td className="border border-slate-200 px-3 py-2">AtCoder株式会社</td><td className="border border-slate-200 px-3 py-2">IPA（情報処理推進機構）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">形式</td><td className="border border-slate-200 px-3 py-2">コンテストでプログラムを書いて提出。参加のたびに上下</td><td className="border border-slate-200 px-3 py-2">15問を5時間でプログラムを書いて解く（100点満点）</td><td className="border border-slate-200 px-3 py-2">科目A 90分・60問（四肢択一）、科目B 100分・20問（多肢選択式）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">結果の示し方</td><td className="border border-slate-200 px-3 py-2">レーティングと8色</td><td className="border border-slate-200 px-3 py-2">エントリー（25〜39点）・初級（40〜59点）・中級（60〜79点）・上級（80〜89点）・エキスパート（90〜100点）</td><td className="border border-slate-200 px-3 py-2">合格・不合格（国家試験）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">費用</td><td className="border border-slate-200 px-3 py-2">無料</td><td className="border border-slate-200 px-3 py-2">一般 8,800円（税込）</td><td className="border border-slate-200 px-3 py-2">7,500円（税込）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">有効期間</td><td className="border border-slate-200 px-3 py-2">なし（アクティブ表示は過去2年以内に参加した人）</td><td className="border border-slate-200 px-3 py-2">受験日から2年間</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">使用言語</td><td className="border border-slate-200 px-3 py-2">AtCoderの対応言語から選択</td><td className="border border-slate-200 px-3 py-2">AtCoderの対応言語から選択</td><td className="border border-slate-200 px-3 py-2">擬似言語（科目B）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AtCoder「ランキング」の注記、AtCoder株式会社「アルゴリズム実技検定（PAST）とは」の検定の詳細、IPA「基本情報技術者試験（FE）」、IPA「試験のスケジュール・手数料」（いずれも2026年12月19日確認）。PASTの次回は第26回（2026年12月5日〜2027年6月4日）です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            PASTの公式サイトは、団体受験のメリットとして「英語におけるTOEICと同じように」等級をプログラミングスキルのスコアとして活用できると説明しています。コンテストに毎回参加しなくても1回の受験で等級が付く点、点数の基準が公開されている点は、仕事と両立しながら準備する30〜40代には扱いやすい形式です。ただし、PASTの等級とAtCoderの色の対応は公式には示されていないため、当サイトでは換算していません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本情報技術者試験は国家試験で、応募書類の資格欄に書ける点が異なります。科目Bの出題内容は<Link href="/knowledge/programming-logical-thinking/" className="text-blue-600 hover:underline">プログラミングで論理的思考は身につくか</Link>、試験の概要は<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者試験</Link>のページでご紹介しています。
          </p>
        </section>

        <section id="how-to" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30〜40代がAtCoderを転職で使うときの整理</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの公式資料と集計から、当サイトでは次のように整理しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>応募先の職種を先に確認します。</strong>AtCoderの色が応募条件に直結しているのは、AtCoderJobsの求人と、数理最適化・アルゴリズム開発などの職種です。Web開発や社内SEでは、色は実務経験を補う材料として扱われるのが目安です。</li>
            <li><strong>色を書くときは数値と期間を添えます。</strong>職務経歴書やスキルシートには、レーティング（例：1,250・水色）、色の到達時期、参加回数を書き、AtCoderのユーザページのURLを添えると確認しやすくなります。書き方の全体は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>と<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシート</Link>をご覧ください。</li>
            <li><strong>実務との接点を言葉にします。</strong>公式の説明では、レーティングは課題を理解して実装するまでの速度と大きく相関するとされています。性能改善やデータ量の多い処理など、業務で計算量を意識した経験と結び付けて説明すると、面接で評価されやすくなると考えられます。面接の組み立ては<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接対策</Link>でご説明しています。</li>
            <li><strong>レーティングがない場合は、PASTや実務の成果物で代替します。</strong>コンテストに毎週参加できない場合は、1回の受験で等級が付くPASTや、<Link href="/knowledge/github-showcase/" className="text-blue-600 hover:underline">GitHubで公開したコード</Link>で示す方法があります。</li>
            <li><strong>練習時間の見積もりは現実的に置きます。</strong>公式の説明では、緑色は「この色を目標に1年以上取り組んでいる人も多く存在します」とされています。転職時期が決まっている場合は、色を上げることより、手持ちの実績の示し方を優先する方が確実です。学習時間の目安は<Link href="/knowledge/study-time/" className="text-blue-600 hover:underline">プログラマーの勉強時間</Link>で公的統計をまとめています。</li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月19日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>AtCoder株式会社「Algorithm部門のレーティングと業務における期待できる活躍」（AtCoderInfo）：<a href="https://info.atcoder.jp/utilize/jobs/rating-business-impact" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://info.atcoder.jp/utilize/jobs/rating-business-impact</a></li>
            <li>AtCoder「ランキング（Algorithm・アクティブユーザのみ）」（2026年12月19日 04:00更新分）：<a href="https://atcoder.jp/ranking?contestType=algo" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://atcoder.jp/ranking?contestType=algo</a></li>
            <li>AtCoderJobs トップページ：<a href="https://jobs.atcoder.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jobs.atcoder.jp/</a></li>
            <li>AtCoderJobs「中途採用」求人一覧（全135件）：<a href="https://jobs.atcoder.jp/offers/list?f.CategoryScreenName=jobchange" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jobs.atcoder.jp/offers/list?f.CategoryScreenName=jobchange</a></li>
            <li>AtCoderJobs「採用担当者の方へ」（AtCoder ランクとは）：<a href="https://jobs.atcoder.jp/info/recruit" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jobs.atcoder.jp/info/recruit</a></li>
            <li>AtCoder「AtCoder Beginner Contest 439（Promotion of AtCoderJobs）」コンテストページ：<a href="https://atcoder.jp/contests/abc439?lang=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://atcoder.jp/contests/abc439?lang=ja</a></li>
            <li>AtCoderInfo「AtCoderJobsAgentで転職する」：<a href="https://info.atcoder.jp/utilize/jobs/agent_user" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://info.atcoder.jp/utilize/jobs/agent_user</a></li>
            <li>AtCoder株式会社「アルゴリズム実技検定（PAST）とは」：<a href="https://past.atcoder.jp/feature" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://past.atcoder.jp/feature</a></li>
            <li>AtCoder株式会社「アルゴリズム実技検定」トップページ：<a href="https://past.atcoder.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://past.atcoder.jp/</a></li>
            <li>IPA「基本情報技術者試験（FE）」：<a href="https://www.ipa.go.jp/shiken/kubun/fe.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/fe.html</a></li>
            <li>IPA「試験のスケジュール・手数料」：<a href="https://www.ipa.go.jp/shiken/mousikomi/schedule.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mousikomi/schedule.html</a></li>
            <li>株式会社グリッド 採用情報「ヒューリスティック最適化エンジニア」：<a href="https://hrmos.co/pages/grid/jobs/0000220" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/grid/jobs/0000220</a></li>
            <li>株式会社グリッド 採用情報「数理最適化エンジニア」：<a href="https://hrmos.co/pages/grid/jobs/0000210" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/grid/jobs/0000210</a></li>
            <li>OptHub株式会社「採用情報」（アルゴリズムエンジニア）：<a href="https://opthub.ai/recruit" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://opthub.ai/recruit</a></li>
            <li>株式会社ALGO ARTIS 採用ページ「B007. FDE(Forward Deployed Engineer)」：<a href="https://herp.careers/v1/algoartis/D4Zv92rehop8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://herp.careers/v1/algoartis/D4Zv92rehop8</a></li>
            <li>株式会社MagicPod 採用ページ（求人一覧）：<a href="https://herp.careers/v1/magicpod" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://herp.careers/v1/magicpod</a></li>
            <li>株式会社pluszero 採用ページ（求人一覧）：<a href="https://herp.careers/v1/pluszero" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://herp.careers/v1/pluszero</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "コーディングテスト対策", href: "/knowledge/coding-test/" },
              { name: "プログラミングで論理的思考は身につくか", href: "/knowledge/programming-logical-thinking/" },
              { name: "技術面接対策", href: "/knowledge/tech-interview/" },
              { name: "プログラマーの勉強時間", href: "/knowledge/study-time/" },
              { name: "GitHubを転職でアピールする方法", href: "/knowledge/github-showcase/" },
              { name: "基本情報技術者試験", href: "/cert/basic-info/" },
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
