import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収550万円の手取りは約425万〜430万円｜賞与の配分と546万円の境目を当サイトが計算【2026年】";
const DESCRIPTION =
  "年収550万円（東京都・独身・協会けんぽ）の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約425万〜430万円です。賞与の配分7通りの差と、手取りが減る年収546万円の境目も示しています。";
const URL = "/knowledge/take-home-550man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収550万円の手取り（年齢別・賞与なし）" },
  { id: "bonus", label: "賞与の配分で変わる手取り（7通りの比較）" },
  { id: "boundary", label: "年収546万円で手取りが減る境目" },
  { id: "compare", label: "年収500万〜600万円の手取り早見表" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収550万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、賞与がない場合、当サイトの計算では40歳未満で年間428万5,592円、40〜64歳で424万9,208円です。勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収550万円の月の手取りはいくらですか？",
    a: "賞与なし・40歳未満の場合、給与明細の手取りは約35.2万円、年間の手取りを12で割ると約35.7万円です。賞与がある会社では、毎月の手取りはこれより少なくなります。",
  },
  {
    q: "年収500万円から550万円に転職すると、手取りはいくら増えますか？",
    a: "賞与なし・40歳未満・扶養なしの場合、額面の増加50万円に対して、手取りの増加は34万3,324円です。標準報酬月額が41万円から47万円に上がり、社会保険料が年10万4,676円増えることが主な理由です。",
  },
  {
    q: "賞与が多い会社と月給が高い会社では、どちらの手取りが多いですか？",
    a: "どちらが多いとは一概にいえません。手取りは、月給が標準報酬月額の等級のどこに当てはまるかで変わります。当サイトが7通りの配分を計算した結果、年収550万円での差は最大で年1万5,860円（40歳未満）でした。",
  },
];

export default function TakeHome550manPage() {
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
          { name: "年収550万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収550万円の手取りは約425万〜430万円｜賞与の配分と546万円の境目を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収550万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・賞与なし）の場合、年収550万円の手取りは、40歳未満で年間約428.6万円（428万5,592円）、40〜64歳で約424.9万円（424万9,208円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・差し引かれる額は、40歳未満で社会保険料82万7,808円、所得税11万4,000円、住民税27万2,600円の合計121万4,408円です</li>
              <li>・同じ年収550万円でも、月給と賞与の配分によって手取りは年428万5,592円〜430万1,452円（40歳未満）の幅があります</li>
              <li>・賞与なしの場合、年収546万円で標準報酬月額の等級が上がり、手取りが4万1,460円減ります。年収550万円は、この減少分をまだ取り戻していない年収です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            年収550万円は、月給に換算すると45万8,333円です。健康保険・厚生年金の保険料を決める標準報酬月額は、月給45万5,000円で44万円から47万円に上がるため、年収550万円（賞与なし）は等級が上がった直後に当たります。本記事では、手取り額とあわせて、この境目と賞与の配分による差を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>・<Link href="/knowledge/take-home-650man/" className="text-blue-600 hover:underline">年収650万円の手取り</Link>と同じです。同じプログラムで計算した年収500万円・600万円の値は、既存の各ページに掲載している値と一致しています。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 源泉徴収税額表（令和9年分）月額表",
            "所得税法・租税特別措置法・地方税法",
            "東京都主税局 個人住民税",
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

        <section id="conditions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算の前提条件と料率</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">本記事の前提</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみ。賞与なしは月45万8,333円×12か月（12か月目で合計を調整）</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％。いずれも労使折半</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得</td><td className="border border-slate-200 px-3 py-2">396万円（年収550万円×80％－44万円）</td><td className="border border-slate-200 px-3 py-2">所得税法・租税特別措置法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">104万円（令和8年分、合計所得金額489万円以下の場合）</td><td className="border border-slate-200 px-3 py-2">租税特別措置法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。所得割10％、基礎控除43万円、均等割と森林環境税で5,000円</td><td className="border border-slate-200 px-3 py-2">地方税法・東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">社会保険料は令和8年度の料率が12か月続くものとし、住民税は同じ年収に対して翌年度に課される額で計算しています。iDeCo・生命保険料控除・ふるさと納税などは含めていません。</p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収550万円の手取り（年齢別・賞与なし）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">277,764</td><td className="border border-slate-200 px-3 py-2 text-right">323,448</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">6,480</td><td className="border border-slate-200 px-3 py-2 text-right">6,480</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">516,060</td><td className="border border-slate-200 px-3 py-2 text-right">516,060</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">27,504</td><td className="border border-slate-200 px-3 py-2 text-right">27,504</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">827,808</td><td className="border border-slate-200 px-3 py-2 text-right">873,492</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得</td><td className="border border-slate-200 px-3 py-2 text-right">2,092,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,046,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（復興特別所得税を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">114,000</td><td className="border border-slate-200 px-3 py-2 text-right">109,300</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">272,600</td><td className="border border-slate-200 px-3 py-2 text-right">268,000</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">4,285,592</td><td className="border border-slate-200 px-3 py-2 text-right">4,249,208</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">77.9％</td><td className="border border-slate-200 px-3 py-2 text-right">77.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月17日、Pythonで計算、単位：円）。所得税は年税額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            収入のない70歳未満の配偶者を扶養している場合（賞与なし・40歳未満）は、配偶者控除により所得税が8万7,300円、住民税が23万9,600円となり、年間の手取りは434万5,292円です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">毎月の給与明細のイメージ</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">額面</td><td className="border border-slate-200 px-3 py-2 text-right">458,333</td><td className="border border-slate-200 px-3 py-2 text-right">458,333</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">68,984</td><td className="border border-slate-200 px-3 py-2 text-right">72,791</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（令和9年分の月額表・扶養0人）</td><td className="border border-slate-200 px-3 py-2 text-right">14,580</td><td className="border border-slate-200 px-3 py-2 text-right">14,090</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約22,717</td><td className="border border-slate-200 px-3 py-2 text-right">約22,333</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">約352,052</td><td className="border border-slate-200 px-3 py-2 text-right">約349,119</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り÷12</td><td className="border border-slate-200 px-3 py-2 text-right">約357,133</td><td className="border border-slate-200 px-3 py-2 text-right">約354,101</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。所得税は国税庁の令和9年分（2027年1月から適用）の源泉徴収税額表（甲欄）で求めています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月の所得税は概算で差し引かれ、年末調整で年税額との差が精算されます。そのため、給与明細の手取りは、年間の手取りを12で割った額より少なくなります。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与の配分で変わる手取り（7通りの比較）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の年収が同じ550万円でも、月給と賞与の配分は会社によって異なります。賞与を年2回・同額として、配分を変えて計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月給</th><th className="border border-slate-200 px-3 py-2 text-right">賞与（1回）</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">手取り（40歳未満）</th><th className="border border-slate-200 px-3 py-2 text-right">手取り（40〜64歳）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">45万8,333円</td><td className="border border-slate-200 px-3 py-2 text-right">なし</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">827,808</td><td className="border border-slate-200 px-3 py-2 text-right">4,285,592</td><td className="border border-slate-200 px-3 py-2 text-right">4,249,208</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40万円</td><td className="border border-slate-200 px-3 py-2 text-right">35万円</td><td className="border border-slate-200 px-3 py-2 text-right">41万円</td><td className="border border-slate-200 px-3 py-2 text-right">824,964</td><td className="border border-slate-200 px-3 py-2 text-right">4,287,736</td><td className="border border-slate-200 px-3 py-2 text-right">4,251,614</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">38万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">38万円</td><td className="border border-slate-200 px-3 py-2 text-right">807,948</td><td className="border border-slate-200 px-3 py-2 text-right">4,301,452</td><td className="border border-slate-200 px-3 py-2 text-right">4,266,002</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">36万円</td><td className="border border-slate-200 px-3 py-2 text-right">59万円</td><td className="border border-slate-200 px-3 py-2 text-right">36万円</td><td className="border border-slate-200 px-3 py-2 text-right">807,948</td><td className="border border-slate-200 px-3 py-2 text-right">4,301,452</td><td className="border border-slate-200 px-3 py-2 text-right">4,266,002</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35万円</td><td className="border border-slate-200 px-3 py-2 text-right">65万円</td><td className="border border-slate-200 px-3 py-2 text-right">36万円</td><td className="border border-slate-200 px-3 py-2 text-right">824,976</td><td className="border border-slate-200 px-3 py-2 text-right">4,287,724</td><td className="border border-slate-200 px-3 py-2 text-right">4,251,602</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">34万円</td><td className="border border-slate-200 px-3 py-2 text-right">71万円</td><td className="border border-slate-200 px-3 py-2 text-right">34万円</td><td className="border border-slate-200 px-3 py-2 text-right">807,948</td><td className="border border-slate-200 px-3 py-2 text-right">4,301,452</td><td className="border border-slate-200 px-3 py-2 text-right">4,266,002</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">33万円</td><td className="border border-slate-200 px-3 py-2 text-right">77万円</td><td className="border border-slate-200 px-3 py-2 text-right">34万円</td><td className="border border-slate-200 px-3 py-2 text-right">824,976</td><td className="border border-slate-200 px-3 py-2 text-right">4,287,724</td><td className="border border-slate-200 px-3 py-2 text-right">4,251,602</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。色を付けた行は、月給と標準報酬月額が一致する配分です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取りの差は最大で年1万5,860円（40歳未満）です。差が生じるのは、月給がそのまま保険料の基準になるのではなく、等級ごとに決まった標準報酬月額に置き換えられるためです。月給40万円は41万円、35万円は36万円として計算され、実際の月給より高い額に保険料がかかります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            差は年収の0.3％ほどであり、会社を選ぶ基準になるほどの金額ではありません。標準報酬月額は傷病手当金や将来の厚生年金の額にも関係するため、低いほど有利とも限りません。なお、賞与は業績によって変わることがあるため、提示年収に含まれる賞与が確定額か見込み額かを確認することをおすすめします。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収546万円で手取りが減る境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なし・40歳未満・扶養なしの条件では、年収550万円の前後に、額面が増えても手取りが減る境目が3つあります。いずれも標準報酬月額の等級が上がることが理由です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">標準報酬月額の変化</th><th className="border border-slate-200 px-3 py-2 text-right">年収</th><th className="border border-slate-200 px-3 py-2 text-right">手取り</th><th className="border border-slate-200 px-3 py-2 text-right">直前との差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">41万円→44万円（月給42万5,000円）</td><td className="border border-slate-200 px-3 py-2 text-right">509万9,988円 → 510万円</td><td className="border border-slate-200 px-3 py-2 text-right">4,030,052 → 3,986,168</td><td className="border border-slate-200 px-3 py-2 text-right">−43,884</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">44万円→47万円（月給45万5,000円）</td><td className="border border-slate-200 px-3 py-2 text-right">545万9,988円 → 546万円</td><td className="border border-slate-200 px-3 py-2 text-right">4,293,656 → 4,252,196</td><td className="border border-slate-200 px-3 py-2 text-right">−41,460</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">47万円→50万円（月給48万5,000円）</td><td className="border border-slate-200 px-3 py-2 text-right">581万9,988円 → 582万円</td><td className="border border-slate-200 px-3 py-2 text-right">4,553,284 → 4,511,800</td><td className="border border-slate-200 px-3 py-2 text-right">−41,484</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収550万円の手取り（428万5,592円）は、年収545万9,988円の手取り（429万3,656円）より8,064円少なくなります。直前の水準に戻るのは、当サイトの計算では年収約551万円です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準報酬月額は原則として4〜6月の報酬の平均で決まります。残業代や通勤手当も報酬に含まれるため、基本給が同じでも等級が変わることがあります。通勤手当の扱いは<Link href="/knowledge/commuting-allowance/" className="text-blue-600 hover:underline">通勤手当の非課税限度額</Link>でご説明しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収500万〜600万円の手取り早見表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">所得税</th><th className="border border-slate-200 px-3 py-2 text-right">住民税</th><th className="border border-slate-200 px-3 py-2 text-right">手取り</th><th className="border border-slate-200 px-3 py-2 text-right">手取り率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">500万円</td><td className="border border-slate-200 px-3 py-2 text-right">41万円</td><td className="border border-slate-200 px-3 py-2 text-right">723,132</td><td className="border border-slate-200 px-3 py-2 text-right">91,600</td><td className="border border-slate-200 px-3 py-2 text-right">243,000</td><td className="border border-slate-200 px-3 py-2 text-right">3,942,268</td><td className="border border-slate-200 px-3 py-2 text-right">78.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">510万円</td><td className="border border-slate-200 px-3 py-2 text-right">44万円</td><td className="border border-slate-200 px-3 py-2 text-right">774,732</td><td className="border border-slate-200 px-3 py-2 text-right">93,100</td><td className="border border-slate-200 px-3 py-2 text-right">246,000</td><td className="border border-slate-200 px-3 py-2 text-right">3,986,168</td><td className="border border-slate-200 px-3 py-2 text-right">78.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">520万円</td><td className="border border-slate-200 px-3 py-2 text-right">44万円</td><td className="border border-slate-200 px-3 py-2 text-right">775,236</td><td className="border border-slate-200 px-3 py-2 text-right">97,100</td><td className="border border-slate-200 px-3 py-2 text-right">253,800</td><td className="border border-slate-200 px-3 py-2 text-right">4,073,864</td><td className="border border-slate-200 px-3 py-2 text-right">78.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">530万円</td><td className="border border-slate-200 px-3 py-2 text-right">44万円</td><td className="border border-slate-200 px-3 py-2 text-right">775,728</td><td className="border border-slate-200 px-3 py-2 text-right">103,000</td><td className="border border-slate-200 px-3 py-2 text-right">261,800</td><td className="border border-slate-200 px-3 py-2 text-right">4,159,472</td><td className="border border-slate-200 px-3 py-2 text-right">78.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">540万円</td><td className="border border-slate-200 px-3 py-2 text-right">44万円</td><td className="border border-slate-200 px-3 py-2 text-right">776,232</td><td className="border border-slate-200 px-3 py-2 text-right">111,000</td><td className="border border-slate-200 px-3 py-2 text-right">269,700</td><td className="border border-slate-200 px-3 py-2 text-right">4,243,068</td><td className="border border-slate-200 px-3 py-2 text-right">78.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">550万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">827,808</td><td className="border border-slate-200 px-3 py-2 text-right">114,000</td><td className="border border-slate-200 px-3 py-2 text-right">272,600</td><td className="border border-slate-200 px-3 py-2 text-right">4,285,592</td><td className="border border-slate-200 px-3 py-2 text-right">77.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">560万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">828,300</td><td className="border border-slate-200 px-3 py-2 text-right">122,100</td><td className="border border-slate-200 px-3 py-2 text-right">280,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,369,100</td><td className="border border-slate-200 px-3 py-2 text-right">78.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">570万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">828,804</td><td className="border border-slate-200 px-3 py-2 text-right">130,200</td><td className="border border-slate-200 px-3 py-2 text-right">288,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,452,496</td><td className="border border-slate-200 px-3 py-2 text-right">78.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">580万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">829,308</td><td className="border border-slate-200 px-3 py-2 text-right">138,300</td><td className="border border-slate-200 px-3 py-2 text-right">296,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,535,892</td><td className="border border-slate-200 px-3 py-2 text-right">78.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">590万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">880,896</td><td className="border border-slate-200 px-3 py-2 text-right">141,300</td><td className="border border-slate-200 px-3 py-2 text-right">299,300</td><td className="border border-slate-200 px-3 py-2 text-right">4,578,504</td><td className="border border-slate-200 px-3 py-2 text-right">77.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">600万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">881,400</td><td className="border border-slate-200 px-3 py-2 text-right">149,300</td><td className="border border-slate-200 px-3 py-2 text-right">307,200</td><td className="border border-slate-200 px-3 py-2 text-right">4,662,100</td><td className="border border-slate-200 px-3 py-2 text-right">77.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし・40歳未満・扶養なし、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収が500万円から550万円に上がると、手取りの増加は34万3,324円です。550万円から600万円では37万6,508円増えます。額面の増加はどちらも50万円で、差は標準報酬月額の等級と所得税率によるものです。所得税率は課税所得が195万円を超えると5％から10％に上がり、この条件では年収約526万円から10％の部分が生じます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収500万円台・600万円台で求められる役割は、<Link href="/salary/500man/" className="text-blue-600 hover:underline">年収500万円のエンジニア</Link>・<Link href="/salary/600man/" className="text-blue-600 hover:underline">年収600万円のエンジニア</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def ins(v):  # 標準報酬月額または標準賞与額に対する本人負担
    return sum(half(D(v) * D(r) / 2) for r in ("0.0985", "0.0023", "0.183"))
def take(month, std, bonus=0, gross=None):  # 40歳未満・扶養なし
    gross = gross or month * 12 + bonus * 2
    pays = [month] * 12 + [bonus] * 2 if bonus else [month] * 11 + [gross - month * 11]
    soc = 12 * ins(std) + (2 * ins(bonus) if bonus else 0)
    soc += sum(half(D(p) * D("0.005")) for p in pays)
    kyuyo = int(gross // 4000 * 4000 * D("0.8")) - 440000
    t = (kyuyo - soc - 1040000) // 1000 * 1000
    base = int(t * D("0.05")) if t <= 1949000 else int(t * D("0.10")) - 97500
    itax = int(base * D("1.021")) // 100 * 100
    r = (kyuyo - soc - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return gross, soc, t, itax, res, gross - soc - itax - res
print(take(458333, 470000, gross=5500000))
print(take(400000, 410000, 350000))
print(take(380000, 380000, 470000))
print(take(350000, 360000, 650000))
print(take(454999, 440000, gross=5459988))
print(take(455000, 470000, gross=5460000))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`(5500000, 827808, 2092000, 114000, 272600, 4285592)
(5500000, 824964, 2095000, 114300, 273000, 4287736)
(5500000, 807948, 2112000, 116000, 274600, 4301452)
(5500000, 824976, 2095000, 114300, 273000, 4287724)
(5459988, 776532, 2108000, 115600, 274200, 4293656)
(5460000, 827604, 2060000, 110700, 269500, 4252196)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、社会保険料、課税所得、所得税、住民税、手取りの順です。2026年12月17日に Python 3 で実行しました。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>e-Gov 法令検索「租税特別措置法」：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「地方税法」：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収500万円の手取り", href: "/knowledge/take-home-500man/" },
              { name: "年収650万円の手取り", href: "/knowledge/take-home-650man/" },
              { name: "年収450万円の手取り", href: "/knowledge/take-home-450man/" },
              { name: "年収交渉の進め方", href: "/knowledge/salary-negotiation/" },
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
