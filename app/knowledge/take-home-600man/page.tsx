import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収600万円の手取りは約462万〜466万円｜月約38.3万円、618万円で手取りが減る境目を計算【2026年】";
const DESCRIPTION =
  "年収600万円（東京都・独身・協会けんぽ）の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約462万〜466万円です。月の手取り、配偶者がいる場合、昇給しても手取りが減る境目も示します。";
const URL = "/knowledge/take-home-600man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収600万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "年収600万円の月の手取り" },
  { id: "boundary", label: "年収600万円前後で手取りが減る2つの境目" },
  { id: "compare", label: "年収550万〜650万円の手取り早見表" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収600万円の手取りは月いくらですか？",
    a: "賞与なし（月50万円）・40歳未満・扶養なしの場合、住民税が引かれる月の給与明細の手取りは約38万3,430円です。40〜64歳では約38万12円です。賞与がある場合は、月給が少ない分だけ毎月の手取りも少なくなり、月給40万円では約30万3,954円です（いずれも当サイト算出）。",
  },
  {
    q: "年収600万円の所得税と住民税はいくらですか？",
    a: "東京都・独身・40歳未満・賞与なしの前提では、所得税が年14万9,300円（復興特別所得税を含む）、住民税が年30万7,200円です。所得税の課税所得は243万8,000円で、税率10％の区分に入ります。",
  },
  {
    q: "年収600万円から620万円に上がると、手取りはいくら増えますか？",
    a: "賞与なし・40歳未満・扶養なしの場合、手取りの増加は12万6,132円です。年収618万円で標準報酬月額が50万円から53万円に上がり、社会保険料が増えるためです。",
  },
  {
    q: "扶養家族がいると手取りは変わりますか？",
    a: "変わります。収入のない70歳未満の配偶者を扶養している場合、当サイトの計算では年間の手取りが473万3,900円となり、独身の場合より7万1,800円多くなります。16歳未満の子どもは所得税・住民税の扶養控除の対象外のため、税額は変わりません。",
  },
];

export default function TakeHome600manPage() {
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
          { name: "年収600万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収600万円の手取りは約462万〜466万円｜618万円で手取りが減る境目を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収600万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・賞与なし）の場合、年収600万円の手取りは、40歳未満で年間約466.2万円（466万2,100円）、40〜64歳で約462.3万円（462万3,100円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・差し引かれる額は、40歳未満で社会保険料88万1,400円、所得税14万9,300円、住民税30万7,200円の合計133万7,900円です</li>
              <li>・賞与なし（月50万円）の給与明細の手取りは、住民税が引かれる月で約38.3万円（40歳未満）です</li>
              <li>・年収618万円になると社会保険料の等級が上がり、手取りが約4万1,000円減ります。水準が戻るのは年収約623万円です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            年収600万円は、月50万円を12か月受け取ると到達する年収です。本記事では、年間と毎月の手取りに加えて、賞与の配分・年齢・配偶者の有無による違いと、年収が少し増えると手取りが減る境目を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-650man/" className="text-blue-600 hover:underline">年収650万円の手取り</Link>・<Link href="/knowledge/take-home-550man/" className="text-blue-600 hover:underline">年収550万円の手取り</Link>と同じです。年収600万円に届くために求められる経験やスキルは、<Link href="/salary/600man/" className="text-blue-600 hover:underline">年収600万円のエンジニア</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（給与所得控除・基礎控除・所得税の税率）",
            "国税庁 源泉徴収税額表（令和9年分）月額表",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみ。賞与なしは月50万円×12か月、賞与ありは月給40万円×12か月＋賞与60万円×2回</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％。いずれも労使折半</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得</td><td className="border border-slate-200 px-3 py-2">436万円（年収600万円−給与所得控除164万円）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">104万円（令和8年分・令和9年分、合計所得金額489万円以下の場合）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。所得割10％、基礎控除43万円、均等割と森林環境税で5,000円</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">社会保険料は令和8年度の料率が12か月続くものとし、住民税は同じ年収に対して翌年度に課される額で計算しています。iDeCo・生命保険料控除・ふるさと納税などは含めていません。勤務先が健康保険組合に加入している場合や、東京都以外の協会けんぽ支部の場合は、保険料率が異なります。</p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収600万円の手取り（賞与の有無・年齢別）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40〜64歳</th><th className="border border-slate-200 px-3 py-2 text-right">賞与あり 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与あり 40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">41万円</td><td className="border border-slate-200 px-3 py-2 text-right">41万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">295,500</td><td className="border border-slate-200 px-3 py-2 text-right">344,100</td><td className="border border-slate-200 px-3 py-2 text-right">301,404</td><td className="border border-slate-200 px-3 py-2 text-right">350,976</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">6,900</td><td className="border border-slate-200 px-3 py-2 text-right">6,900</td><td className="border border-slate-200 px-3 py-2 text-right">7,032</td><td className="border border-slate-200 px-3 py-2 text-right">7,032</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">549,000</td><td className="border border-slate-200 px-3 py-2 text-right">549,000</td><td className="border border-slate-200 px-3 py-2 text-right">559,980</td><td className="border border-slate-200 px-3 py-2 text-right">559,980</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">30,000</td><td className="border border-slate-200 px-3 py-2 text-right">30,000</td><td className="border border-slate-200 px-3 py-2 text-right">30,000</td><td className="border border-slate-200 px-3 py-2 text-right">30,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">881,400</td><td className="border border-slate-200 px-3 py-2 text-right">930,000</td><td className="border border-slate-200 px-3 py-2 text-right">898,416</td><td className="border border-slate-200 px-3 py-2 text-right">947,988</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得</td><td className="border border-slate-200 px-3 py-2 text-right">2,438,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,421,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,372,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（復興特別所得税を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">149,300</td><td className="border border-slate-200 px-3 py-2 text-right">144,400</td><td className="border border-slate-200 px-3 py-2 text-right">147,600</td><td className="border border-slate-200 px-3 py-2 text-right">142,600</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">307,200</td><td className="border border-slate-200 px-3 py-2 text-right">302,500</td><td className="border border-slate-200 px-3 py-2 text-right">305,500</td><td className="border border-slate-200 px-3 py-2 text-right">300,600</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">4,662,100</td><td className="border border-slate-200 px-3 py-2 text-right">4,623,100</td><td className="border border-slate-200 px-3 py-2 text-right">4,648,484</td><td className="border border-slate-200 px-3 py-2 text-right">4,608,812</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">77.7％</td><td className="border border-slate-200 px-3 py-2 text-right">77.1％</td><td className="border border-slate-200 px-3 py-2 text-right">77.5％</td><td className="border border-slate-200 px-3 py-2 text-right">76.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月21日、Pythonで計算、単位：円）。所得税は年税額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与ありの手取りが年1万3,616円（40歳未満）少ないのは、月給40万円に当てはまる標準報酬月額が41万円で、実際の給与より1万円高い額で保険料が計算されるためです。月給38万円・賞与72万円×2回の配分では、標準報酬月額が月給と同じ38万円になり、手取りは賞与なしと同じ466万2,100円でした。賞与があると必ず手取りが減るわけではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            収入のない70歳未満の配偶者を扶養している場合（賞与なし・40歳未満）は、配偶者控除により所得税が11万500円、住民税が27万4,200円となり、年間の手取りは473万3,900円です。独身の場合より年7万1,800円多くなります。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収600万円の月の手取り</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">月50万円 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">月50万円 40〜64歳</th><th className="border border-slate-200 px-3 py-2 text-right">月給40万円の月 40歳未満</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">額面</td><td className="border border-slate-200 px-3 py-2 text-right">500,000</td><td className="border border-slate-200 px-3 py-2 text-right">500,000</td><td className="border border-slate-200 px-3 py-2 text-right">400,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">73,450</td><td className="border border-slate-200 px-3 py-2 text-right">77,500</td><td className="border border-slate-200 px-3 py-2 text-right">60,178</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（令和9年分の月額表・扶養0人）</td><td className="border border-slate-200 px-3 py-2 text-right">17,520</td><td className="border border-slate-200 px-3 py-2 text-right">17,280</td><td className="border border-slate-200 px-3 py-2 text-right">10,410</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約25,600</td><td className="border border-slate-200 px-3 py-2 text-right">約25,208</td><td className="border border-slate-200 px-3 py-2 text-right">約25,458</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">約383,430</td><td className="border border-slate-200 px-3 py-2 text-right">約380,012</td><td className="border border-slate-200 px-3 py-2 text-right">約303,954</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">（参考）住民税が引かれない月</td><td className="border border-slate-200 px-3 py-2 text-right">409,030</td><td className="border border-slate-200 px-3 py-2 text-right">405,220</td><td className="border border-slate-200 px-3 py-2 text-right">329,412</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。所得税は国税庁の令和9年分（2027年1月から適用）の源泉徴収税額表（甲欄）で求めています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月の所得税は概算で差し引かれ、年末調整で精算されます。月50万円・40歳未満の場合、毎月の源泉徴収額の合計は21万240円で、年税額14万9,300円との差の約6万940円が年末調整で戻る計算です。このため、年間の手取りを12で割った額（約38.9万円）は、給与明細の手取りより多くなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職した年は、前年の所得に対する住民税が引き続きかかります。前の勤務先より年収が上がった場合は、翌年6月から住民税が増える点にご注意ください。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収600万円前後で手取りが減る2つの境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料は、月の報酬を等級に当てはめた標準報酬月額で決まります。等級が上がる年収では、額面が増えても手取りが減ります。賞与なし・40歳未満・扶養なしの条件で計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">境目</th><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-left">手取り</th><th className="border border-slate-200 px-3 py-2 text-left">直前との差</th><th className="border border-slate-200 px-3 py-2 text-left">手取りが戻る年収</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額が47万円から50万円に上がる（月48万5,000円）</td><td className="border border-slate-200 px-3 py-2">581万9,988円 → 582万円</td><td className="border border-slate-200 px-3 py-2">4,553,284 → 4,511,800</td><td className="border border-slate-200 px-3 py-2">−41,484</td><td className="border border-slate-200 px-3 py-2">約587万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額が50万円から53万円に上がる（月51万5,000円）</td><td className="border border-slate-200 px-3 py-2">617万9,988円 → 618万円</td><td className="border border-slate-200 px-3 py-2">4,812,888 → 4,771,428</td><td className="border border-slate-200 px-3 py-2">−41,460</td><td className="border border-slate-200 px-3 py-2">約623万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。等級の区切りは協会けんぽの令和8年度保険料額表によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収600万円の方に620万円の提示があった場合、額面は20万円増えますが、手取りの増加は12万6,132円です。標準報酬月額は原則として4〜6月の報酬の平均で決まり、残業代や通勤手当も含まれます。月給が同じでも、4〜6月の残業が多いと等級が上がることがあります。なお、厚生年金の給付額は標準報酬月額をもとに計算されるため、保険料が増えることが一概に不利とはいえません。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収550万〜650万円の手取り早見表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">所得税</th><th className="border border-slate-200 px-3 py-2 text-right">住民税</th><th className="border border-slate-200 px-3 py-2 text-right">手取り</th><th className="border border-slate-200 px-3 py-2 text-right">手取り率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">550万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">827,808</td><td className="border border-slate-200 px-3 py-2 text-right">114,000</td><td className="border border-slate-200 px-3 py-2 text-right">272,600</td><td className="border border-slate-200 px-3 py-2 text-right">4,285,592</td><td className="border border-slate-200 px-3 py-2 text-right">77.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">560万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">828,300</td><td className="border border-slate-200 px-3 py-2 text-right">122,100</td><td className="border border-slate-200 px-3 py-2 text-right">280,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,369,100</td><td className="border border-slate-200 px-3 py-2 text-right">78.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">570万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">828,804</td><td className="border border-slate-200 px-3 py-2 text-right">130,200</td><td className="border border-slate-200 px-3 py-2 text-right">288,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,452,496</td><td className="border border-slate-200 px-3 py-2 text-right">78.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">580万円</td><td className="border border-slate-200 px-3 py-2 text-right">47万円</td><td className="border border-slate-200 px-3 py-2 text-right">829,308</td><td className="border border-slate-200 px-3 py-2 text-right">138,300</td><td className="border border-slate-200 px-3 py-2 text-right">296,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,535,892</td><td className="border border-slate-200 px-3 py-2 text-right">78.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">590万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">880,896</td><td className="border border-slate-200 px-3 py-2 text-right">141,300</td><td className="border border-slate-200 px-3 py-2 text-right">299,300</td><td className="border border-slate-200 px-3 py-2 text-right">4,578,504</td><td className="border border-slate-200 px-3 py-2 text-right">77.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">600万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">881,400</td><td className="border border-slate-200 px-3 py-2 text-right">149,300</td><td className="border border-slate-200 px-3 py-2 text-right">307,200</td><td className="border border-slate-200 px-3 py-2 text-right">4,662,100</td><td className="border border-slate-200 px-3 py-2 text-right">77.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">610万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">881,904</td><td className="border border-slate-200 px-3 py-2 text-right">157,500</td><td className="border border-slate-200 px-3 py-2 text-right">315,200</td><td className="border border-slate-200 px-3 py-2 text-right">4,745,396</td><td className="border border-slate-200 px-3 py-2 text-right">77.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">620万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">933,468</td><td className="border border-slate-200 px-3 py-2 text-right">160,300</td><td className="border border-slate-200 px-3 py-2 text-right">318,000</td><td className="border border-slate-200 px-3 py-2 text-right">4,788,232</td><td className="border border-slate-200 px-3 py-2 text-right">77.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">630万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">933,972</td><td className="border border-slate-200 px-3 py-2 text-right">168,500</td><td className="border border-slate-200 px-3 py-2 text-right">326,000</td><td className="border border-slate-200 px-3 py-2 text-right">4,871,528</td><td className="border border-slate-200 px-3 py-2 text-right">77.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">640万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">934,476</td><td className="border border-slate-200 px-3 py-2 text-right">176,600</td><td className="border border-slate-200 px-3 py-2 text-right">334,000</td><td className="border border-slate-200 px-3 py-2 text-right">4,954,924</td><td className="border border-slate-200 px-3 py-2 text-right">77.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">650万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">934,968</td><td className="border border-slate-200 px-3 py-2 text-right">184,800</td><td className="border border-slate-200 px-3 py-2 text-right">342,000</td><td className="border border-slate-200 px-3 py-2 text-right">5,038,232</td><td className="border border-slate-200 px-3 py-2 text-right">77.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし・40歳未満・扶養なし、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収550万円から600万円への増加では手取りが37万6,508円、600万円から650万円への増加では37万6,132円増えます。どちらも、額面の増加50万円に対して約75％が手取りの増加分です。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def take(gross, std):  # std＝標準報酬月額・40歳未満・賞与なし・年収360万超660万円未満
    m = gross // 12
    pays = [m] * 11 + [gross - m * 11]
    soc = 12 * sum(half(D(std) * D(r) / 2) for r in ("0.0985", "0.0023", "0.183"))
    soc += sum(half(D(p) * D("0.005")) for p in pays)
    kyuyo = int(gross // 4000 * 4000 * D("0.8")) - 440000
    t = (kyuyo - soc - 1040000) // 1000 * 1000        # 基礎控除104万円
    base = int(t * D("0.10")) - 97500                 # 課税所得195万〜329.9万円
    itax = int(base * D("1.021")) // 100 * 100
    r = (kyuyo - soc - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return soc, t, itax, res, gross - soc - itax - res
for g, s in [(5819988, 470000), (5820000, 500000), (6000000, 500000),
             (6179988, 500000), (6180000, 530000)]:
    print(g, take(g, s))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`5819988 (829404, 2343000, 139600, 297700, 4553284)
5820000 (880500, 2295000, 134700, 293000, 4511800)
6000000 (881400, 2438000, 149300, 307200, 4662100)
6179988 (882300, 2578000, 163600, 321200, 4812888)
6180000 (933372, 2530000, 158700, 316500, 4771428)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、社会保険料、課税所得、所得税、住民税、手取りの順です。2026年12月21日に Python 3 で実行しました。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月21日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「No.2260 所得税の税率」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁「No.1191 配偶者控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収550万円の手取り", href: "/knowledge/take-home-550man/" },
              { name: "年収650万円の手取り", href: "/knowledge/take-home-650man/" },
              { name: "年収600万円のエンジニア", href: "/salary/600man/" },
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
