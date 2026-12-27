import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1400万円の手取りは約950万〜972万円｜所得税33％の影響と扶養・賞与別に計算【2026年】";
const DESCRIPTION =
  "年収1400万円の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約950万〜972万円、月あたり約79万〜81万円です。所得税33％の区分に入る年収、扶養・共働きによる差、手取りが下がる境目も示します。";
const URL = "/knowledge/take-home-1400man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収1400万円の手取り（賞与の有無・年齢別）" },
  { id: "bracket", label: "所得税33％の区分に入る年収" },
  { id: "monthly", label: "毎月の給与から差し引かれる社会保険料" },
  { id: "family", label: "子どもや配偶者を扶養している場合・共働きの場合" },
  { id: "boundary", label: "年収1300万〜1500万円の比較と、手取りが下がる境目" },
  { id: "furusato", label: "ふるさと納税で自己負担が2,000円に収まる額の目安" },
  { id: "offer", label: "転職の年収提示で確認する項目" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1400万円の手取りはいくらですか？",
    a: "東京都・独身・協会けんぽ加入の場合、当サイトの計算では年間約950万〜972万円です。賞与なしの場合、40歳未満は972万196円、40歳以上は965万7,016円です。",
  },
  {
    q: "年収1400万円の月の手取りはいくらですか？",
    a: "年間の手取りを12で割ると、賞与なし・40歳未満で約81.0万円、40歳以上で約80.5万円です。月100万円と賞与100万円×2回の場合は、賞与を含めた月平均で約79.6万〜80.2万円です。",
  },
  {
    q: "年収1400万円の所得税と住民税はいくらですか？",
    a: "40歳未満・賞与なし・扶養なしの場合、所得税（復興特別所得税を含む）は178万4,100円、住民税は101万6,500円です。課税所得は995万円で、所得税率33％の区分に当たります。",
  },
  {
    q: "年収1400万円で配偶者控除は受けられますか？",
    a: "給与収入だけの場合、合計所得金額が1,205万円となり1,000万円を超えるため、受けられません（国税庁 No.1191）。23歳未満の扶養親族がいる場合は、所得金額調整控除15万円を受けられます。",
  },
  {
    q: "年収1300万円と1400万円の手取りの差はいくらですか？",
    a: "当サイトの計算では54万920円です（40歳未満・賞与なし）。年収1400万円から1500万円では51万9,220円の増加でした。",
  },
];

export default function TakeHome1400manPage() {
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
          { name: "年収1400万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収1400万円の手取りは約950万〜972万円｜賞与・年齢・扶養別の計算結果</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1400万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入）の場合、年収1400万円の手取りは年間約950万〜972万円です。賞与なし・40歳未満では972万196円で、12で割ると月約81.0万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なしで差し引かれるのは、社会保険料147万9,204円、所得税178万4,100円、住民税101万6,500円の合計427万9,804円です</li>
              <li>・40歳以上では介護保険料が加わり、賞与なしの手取りは965万7,016円です</li>
              <li>・所得税率33％の区分に入るため、年収が1300万円から100万円増えても手取りの増加は54万920円です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、公表されている料率と税制をもとに当サイトが計算した目安です。勤務先の健康保険組合の料率、住宅ローン控除、生命保険料控除などによって実際の金額は変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-1300man/" className="text-blue-600 hover:underline">年収1300万円の手取り</Link>・<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>と同じです。同じプログラムで年収1500万円（賞与なし）を計算し、1500万円のページの値（1,023万9,416円）と一致することを確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（No.1410・1199・2260・1180・1191・1411）",
            "東京都主税局 個人住民税",
            "総務省 ふるさと納税ポータルサイト",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみで年収1400万円。副業・配当などは含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（いずれも労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の標準報酬月額</td><td className="border border-slate-200 px-3 py-2">115万円（報酬月額111万5,000円以上117万5,000円未満）。賞与なしの月収は約116.7万円です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）。標準報酬月額は上限の65万円、賞与は1回150万円が上限です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得控除</td><td className="border border-slate-200 px-3 py-2">195万円（収入850万円超の上限額）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">62万円（合計所得金額655万円超2,350万円以下、令和8年分・令和9年分）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税率</td><td className="border border-slate-200 px-3 py-2">課税所得900万円以上1,800万円未満は33％、控除額153万6,000円。復興特別所得税2.1％を加算します</td><td className="border border-slate-200 px-3 py-2">国税庁 No.2260</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">所得割10％、基礎控除43万円、均等割と森林環境税で5,000円（東京都特別区）</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1400万円の手取り（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の配分は、賞与なし（年収を12等分）、月100万円と賞与100万円が年2回、月75万円と賞与250万円が年2回の3通りで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（年額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">賞与100万円×2 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与100万円×2 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">1,479,204</td><td className="border border-slate-200 px-3 py-2 text-right">1,590,984</td><td className="border border-slate-200 px-3 py-2 text-right">1,660,204</td><td className="border border-slate-200 px-3 py-2 text-right">1,771,660</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税</td><td className="border border-slate-200 px-3 py-2 text-right">1,784,100</td><td className="border border-slate-200 px-3 py-2 text-right">1,746,700</td><td className="border border-slate-200 px-3 py-2 text-right">1,723,200</td><td className="border border-slate-200 px-3 py-2 text-right">1,685,800</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">1,016,500</td><td className="border border-slate-200 px-3 py-2 text-right">1,005,300</td><td className="border border-slate-200 px-3 py-2 text-right">998,300</td><td className="border border-slate-200 px-3 py-2 text-right">987,200</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">9,720,196</td><td className="border border-slate-200 px-3 py-2 text-right">9,657,016</td><td className="border border-slate-200 px-3 py-2 text-right">9,618,296</td><td className="border border-slate-200 px-3 py-2 text-right">9,555,340</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">69.4％</td><td className="border border-slate-200 px-3 py-2 text-right">69.0％</td><td className="border border-slate-200 px-3 py-2 text-right">68.7％</td><td className="border border-slate-200 px-3 py-2 text-right">68.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12で割った額</td><td className="border border-slate-200 px-3 py-2 text-right">約81.0万円</td><td className="border border-slate-200 px-3 py-2 text-right">約80.5万円</td><td className="border border-slate-200 px-3 py-2 text-right">約80.2万円</td><td className="border border-slate-200 px-3 py-2 text-right">約79.6万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月28日、Pythonで計算）。月75万円と賞与250万円×2回の場合の手取りは、40歳未満が955万9,712円、40歳以上が949万6,212円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なしの場合は、賞与250万円×2回の場合より手取りが年16万484円多くなりました（40歳未満）。月給の厚生年金保険料は標準報酬月額65万円で頭打ちになりますが、賞与には1回150万円まで別に保険料がかかるためです。
          </p>
        </section>

        <section id="bracket" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">所得税33％の区分に入る年収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税率は、課税所得が900万円以上になると23％から33％に上がります（国税庁 No.2260）。当サイトの計算では、賞与なし・扶養なしの場合、年収約1,301万円（40歳以上は約1,312万円）で課税所得が900万円に達しました。年収1400万円の課税所得は995万円です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            33％がかかるのは課税所得のうち900万円以上の部分だけです。年収1400万円の場合は95万円が33％の対象で、残りには5〜23％の税率がかかります。所得税の合計178万4,100円は年収の約12.7％に当たります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税の所得割10％と社会保険料も加わるため、年収1300万円から1500万円の範囲では、増えた額面の52〜54％ほどが手取りとして残る計算になりました。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の給与から差し引かれる社会保険料</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">月約116.7万円 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">月約116.7万円 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">56,637</td><td className="border border-slate-200 px-3 py-2 text-right">65,952</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">1,322</td><td className="border border-slate-200 px-3 py-2 text-right">1,322</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">5,833</td><td className="border border-slate-200 px-3 py-2 text-right">5,833</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">123,267</td><td className="border border-slate-200 px-3 py-2 text-right">132,582</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与なしの場合です。このほかに所得税の源泉徴収と住民税が差し引かれます。</p>
        </section>

        <section id="family" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">子どもや配偶者を扶養している場合・共働きの場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収850万円を超え、23歳未満の扶養親族がいる場合は、所得金額調整控除として15万円が給与所得から差し引かれます（国税庁 No.1411）。扶養控除と合わせた手取りは次のとおりです（賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">扶養の状況</th><th className="border border-slate-200 px-3 py-2 text-left">所得税の控除</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">扶養なしとの差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">扶養なし</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2 text-right">9,720,196</td><td className="border border-slate-200 px-3 py-2 text-right">9,657,016</td><td className="border border-slate-200 px-3 py-2 text-right">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16歳未満の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円</td><td className="border border-slate-200 px-3 py-2 text-right">9,785,696</td><td className="border border-slate-200 px-3 py-2 text-right">9,722,516</td><td className="border border-slate-200 px-3 py-2 text-right">＋65,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16〜18歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円＋扶養控除38万円</td><td className="border border-slate-200 px-3 py-2 text-right">9,946,696</td><td className="border border-slate-200 px-3 py-2 text-right">9,883,516</td><td className="border border-slate-200 px-3 py-2 text-right">＋226,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">19〜22歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円＋特定扶養控除63万円</td><td className="border border-slate-200 px-3 py-2 text-right">10,042,996</td><td className="border border-slate-200 px-3 py-2 text-right">9,979,816</td><td className="border border-slate-200 px-3 py-2 text-right">＋322,800</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。住民税の扶養控除は一般33万円・特定45万円（地方税法第314条の2）で計算しています。児童手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者控除は、本人の合計所得金額が1,000万円を超えると受けられません（国税庁 No.1191）。年収1400万円の合計所得金額は1,205万円（調整控除がある場合は1,190万円）のため、配偶者の収入が少なくても控除による手取りの差はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            世帯の年収が同じ1400万円でも、700万円ずつの共働きの場合の手取りは2人で1,061万7,512円となり、1人で1400万円を得る場合より年89万7,316円多くなりました（いずれも40歳未満・賞与なし・扶養なし）。1人分の内訳は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>をご覧ください。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1300万〜1500万円の比較と、手取りが下がる境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なしの場合、年収1,338万円と1,410万円で健康保険の標準報酬月額の等級が1つ上がり、社会保険料が増えるため、手取りが一時的に下がります（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,300万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,090,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,437,924</td><td className="border border-slate-200 px-3 py-2 text-right">9,179,276</td><td className="border border-slate-200 px-3 py-2 text-right">9,108,828</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,337万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,090,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,439,772</td><td className="border border-slate-200 px-3 py-2 text-right">9,387,328</td><td className="border border-slate-200 px-3 py-2 text-right">9,327,880</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,338万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,150,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,476,108</td><td className="border border-slate-200 px-3 py-2 text-right">9,372,892</td><td className="border border-slate-200 px-3 py-2 text-right">9,309,612</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1,400万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,150,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,479,204</td><td className="border border-slate-200 px-3 py-2 text-right">9,720,196</td><td className="border border-slate-200 px-3 py-2 text-right">9,657,016</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,409万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,150,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,479,660</td><td className="border border-slate-200 px-3 py-2 text-right">9,770,340</td><td className="border border-slate-200 px-3 py-2 text-right">9,707,660</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,410万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,210,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,515,996</td><td className="border border-slate-200 px-3 py-2 text-right">9,755,504</td><td className="border border-slate-200 px-3 py-2 text-right">9,689,392</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,500万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,270,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,556,784</td><td className="border border-slate-200 px-3 py-2 text-right">10,239,416</td><td className="border border-slate-200 px-3 py-2 text-right">10,170,072</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし。社会保険料は40歳未満の額）。年収を1万円刻みで計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1,410万円の手取りは1,409万円の場合より1万4,836円少なく、上回るのは年収1,413万円からです（40歳未満）。手取りが年1,000万円に届くのは、年収約1,454万円（40歳以上は約1,466万円）でした。
          </p>
        </section>

        <section id="furusato" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ふるさと納税で自己負担が2,000円に収まる額の目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省が示す計算式（住民税の特例分の控除は所得割額の20％が上限）から逆算すると、年収1400万円（独身・賞与なし・他の控除なし）で自己負担が2,000円に収まる額は約36万円です（40歳未満 約36万1,200円、40歳以上 約35万7,300円、当サイト算出）。所得税率は33％で計算しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            扶養控除、住宅ローン控除、医療費控除などがあると上限は下がります。寄附の前に、源泉徴収票の金額で計算し直すことをお勧めします。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職の年収提示で確認する項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>月給と賞与の内訳：本記事の計算では、配分の違いで手取りに年約10万〜16万円の差が生じました</li>
            <li>賞与・業績給の扱い：1400万円が目標達成時の金額か、最低保証額か</li>
            <li>株式報酬・入社時一時金：年収に含まれる場合、受け取る時期と課税される年</li>
            <li>2年目の住民税：住民税は前年の所得に対して課されるため、年収が上がった翌年の6月から増えます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            交渉の進め方は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉テクニック</Link>、住民税の切り替えは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>をご覧ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
# 健康保険の標準報酬月額（令和8年度・報酬月額60万5,000円以上の等級、千円）
STD  = [620, 650, 680, 710, 750, 790, 830, 880, 930, 980, 1030, 1090, 1150, 1210, 1270]
LOWS = [605, 635, 665, 695, 730, 770, 810, 855, 905, 955, 1005, 1055, 1115, 1175, 1235]
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def calc(gross, age40, monthly=None, bonus=()):
    monthly = monthly or gross // 12
    std = max(s for s, low in zip(STD, LOWS) if monthly >= low * 1000) * 1000
    hr = D("0.0985") + (D("0.0162") if age40 else 0)      # 健康保険＋介護保険
    pays = [monthly] * 12 if bonus else [monthly] * 11 + [gross - monthly * 11]
    soc = 12 * (half(D(std) * hr / 2) + half(D(std) * D("0.0023") / 2)
                + half(D(min(std, 650000)) * D("0.183") / 2))  # 厚生年金は上限65万円
    soc += sum(half(D(p) * D("0.005")) for p in pays)     # 雇用保険
    for b in bonus:                                       # 厚生年金は1回150万円まで
        soc += (half(D(b) * hr / 2) + half(D(b) * D("0.0023") / 2)
                + half(D(min(b, 1500000)) * D("0.183") / 2) + half(D(b) * D("0.005")))
    income = gross - 1950000                              # 給与所得控除195万円
    t = (income - soc - 620000) // 1000 * 1000            # 基礎控除62万円
    for top, rate, ded in ((6949000, "0.20", 427500), (8999000, "0.23", 636000),
                           (17999000, "0.33", 1536000)):
        if t <= top:
            break
    itax = int((int(t * D(rate)) - ded) * D("1.021")) // 100 * 100
    r = (income - soc - 430000) // 1000 * 1000            # 住民税の基礎控除43万円
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return std, soc, t, itax, res, gross - soc - itax - res
for a in (False, True):
    print("40歳以上" if a else "40歳未満")
    for g in (13000000, 13370000, 13380000, 14000000, 14090000, 14100000, 15000000):
        print(g, calc(g, a))
    print("賞与100万円×2", calc(14000000, a, 1000000, (1000000, 1000000)))
    print("賞与250万円×2", calc(14000000, a, 750000, (2500000, 2500000)))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`40歳未満
13000000 (1090000, 1437924, 8992000, 1462200, 920600, 9179276)
13370000 (1090000, 1439772, 9360000, 1585400, 957500, 9387328)
13380000 (1150000, 1476108, 9333000, 1576300, 954700, 9372892)
14000000 (1150000, 1479204, 9950000, 1784100, 1016500, 9720196)
14090000 (1150000, 1479660, 10040000, 1814500, 1025500, 9770340)
14100000 (1210000, 1515996, 10014000, 1805700, 1022800, 9755504)
15000000 (1270000, 1556784, 10873000, 2095100, 1108700, 10239416)
賞与100万円×2 (980000, 1660204, 9769000, 1723200, 998300, 9618296)
賞与250万円×2 (750000, 1763788, 9666000, 1688500, 988000, 9559712)
40歳以上
13000000 (1090000, 1543872, 8886000, 1437300, 910000, 9108828)
13370000 (1090000, 1545720, 9254000, 1549600, 946800, 9327880)
13380000 (1150000, 1587888, 9222000, 1538900, 943600, 9309612)
14000000 (1150000, 1590984, 9839000, 1746700, 1005300, 9657016)
14090000 (1150000, 1591440, 9928000, 1776700, 1014200, 9707660)
14100000 (1210000, 1633608, 9896000, 1766000, 1011000, 9689392)
15000000 (1270000, 1680228, 10749000, 2053400, 1096300, 10170072)
賞与100万円×2 (980000, 1771660, 9658000, 1685800, 987200, 9555340)
賞与250万円×2 (750000, 1877188, 9552000, 1650000, 976600, 9496212)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、（標準報酬月額、社会保険料、課税所得、所得税、住民税、手取り）の順です。2026年12月28日に Python 3 で実行しました。年収約900万〜1,540万円の範囲を対象としています。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「No.2260 所得税の税率」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁「No.1180 扶養控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm</a></li>
            <li>国税庁「No.1191 配偶者控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁「No.1411 所得金額調整控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>e-Gov法令検索「地方税法」：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
            <li>総務省 ふるさと納税ポータルサイト「税金の控除について」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/deduction.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/deduction.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1300万円の手取り", href: "/knowledge/take-home-1300man/" },
              { name: "年収1500万円の手取り", href: "/knowledge/take-home-1500man/" },
              { name: "年収1100万円の手取り", href: "/knowledge/take-home-1100man/" },
              { name: "給料が高い仕事ランキング", href: "/knowledge/high-paying-jobs-ranking/" },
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
