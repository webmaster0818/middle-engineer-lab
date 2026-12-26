import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1600万円の手取りは約1,055万〜1,078万円｜賞与・年齢・扶養別に当サイトが計算【2026年】";
const DESCRIPTION =
  "年収1600万円の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約1,055万〜1,078万円、月あたり約88万〜90万円です。賞与の配分と子どもの扶養による差、手取りが一時的に下がる年収の境目も掲載しています。";
const URL = "/knowledge/take-home-1600man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収1600万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "毎月の給与から差し引かれる社会保険料" },
  { id: "family", label: "子どもや配偶者を扶養している場合の手取り" },
  { id: "boundary", label: "年収1500万〜1700万円の比較と、手取りが下がる境目" },
  { id: "offer", label: "転職の年収提示で確認する項目" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1600万円の手取りはいくらですか？",
    a: "東京都・独身・協会けんぽ加入の場合、当サイトの計算では年間約1,055万〜1,078万円です。賞与なしの場合、40歳未満は1,077万9,524円、40歳以上は1,070万6,648円です。",
  },
  {
    q: "年収1600万円の月の手取りはいくらですか？",
    a: "年間の手取りを12で割ると、賞与なし・40歳未満で約89.8万円、40歳以上で約89.2万円です。月100万円と賞与200万円×2回の場合は、賞与を含めた月平均で約88.0万〜88.6万円です。",
  },
  {
    q: "年収1600万円の所得税と住民税はいくらですか？",
    a: "40歳未満・賞与なし・扶養なしの場合、所得税（復興特別所得税を含む）は241万7,900円、住民税は120万4,500円です。課税所得は1,183万1,000円で、所得税率33％の区分に当たります。",
  },
  {
    q: "年収1600万円で配偶者控除は受けられますか？",
    a: "給与収入だけの場合、合計所得金額が1,405万円となり1,000万円を超えるため、受けられません（国税庁 No.1191）。23歳未満の扶養親族がいる場合は、所得金額調整控除15万円を受けられます。",
  },
  {
    q: "年収1500万円と1600万円の手取りの差はいくらですか？",
    a: "当サイトの計算では54万108円です（40歳未満・賞与なし）。年収が100万円増えると、所得税が32万2,800円、住民税が9万5,800円、社会保険料が4万1,292円増えます。",
  },
];

export default function TakeHome1600manPage() {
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
          { name: "年収1600万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収1600万円の手取りは約1,055万〜1,078万円｜賞与・年齢・扶養別の計算結果</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1600万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入）の場合、年収1600万円の手取りは年間約1,055万〜1,078万円です。賞与なし・40歳未満では1,077万9,524円で、12で割ると月約89.8万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なしで差し引かれるのは、社会保険料159万8,076円、所得税241万7,900円、住民税120万4,500円の合計522万476円です</li>
              <li>・40歳以上では介護保険料が加わり、賞与なしの手取りは1,070万6,648円です</li>
              <li>・年収1,553万円から1,554万円、1,625万円から1,626万円に上がる箇所では、健康保険の等級が上がり手取りが下がります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、公表されている料率と税制をもとに当サイトが計算した目安です。勤務先の健康保険組合の料率、住宅ローン控除、生命保険料控除などによって実際の金額は変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>・<Link href="/knowledge/take-home-1800man/" className="text-blue-600 hover:underline">年収1800万円の手取り</Link>と同じです。同じプログラムで年収1500万円（賞与なし）を計算し、1500万円のページの値（1,023万9,416円）と一致することを確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（No.1410・1199・2260・1180・1191・1411）",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみで年収1600万円。副業・配当などは含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（いずれも労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の標準報酬月額</td><td className="border border-slate-200 px-3 py-2">133万円（49等級、報酬月額129万5,000円以上135万5,000円未満）。賞与なしの月収は約133.3万円です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1600万円の手取り（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の配分は、賞与なし（年収を12等分）、月100万円と賞与200万円が年2回、月80万円と賞与320万円が年2回の3通りで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（年額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">賞与200万円×2 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与200万円×2 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">1,598,076</td><td className="border border-slate-200 px-3 py-2 text-right">1,727,352</td><td className="border border-slate-200 px-3 py-2 text-right">1,862,504</td><td className="border border-slate-200 px-3 py-2 text-right">1,990,160</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税</td><td className="border border-slate-200 px-3 py-2 text-right">2,417,900</td><td className="border border-slate-200 px-3 py-2 text-right">2,374,400</td><td className="border border-slate-200 px-3 py-2 text-right">2,329,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,285,800</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">1,204,500</td><td className="border border-slate-200 px-3 py-2 text-right">1,191,600</td><td className="border border-slate-200 px-3 py-2 text-right">1,178,100</td><td className="border border-slate-200 px-3 py-2 text-right">1,165,300</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">10,779,524</td><td className="border border-slate-200 px-3 py-2 text-right">10,706,648</td><td className="border border-slate-200 px-3 py-2 text-right">10,630,396</td><td className="border border-slate-200 px-3 py-2 text-right">10,558,740</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">67.4％</td><td className="border border-slate-200 px-3 py-2 text-right">66.9％</td><td className="border border-slate-200 px-3 py-2 text-right">66.4％</td><td className="border border-slate-200 px-3 py-2 text-right">66.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12で割った額</td><td className="border border-slate-200 px-3 py-2 text-right">約89.8万円</td><td className="border border-slate-200 px-3 py-2 text-right">約89.2万円</td><td className="border border-slate-200 px-3 py-2 text-right">約88.6万円</td><td className="border border-slate-200 px-3 py-2 text-right">約88.0万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月27日、Pythonで計算）。月80万円と賞与320万円×2回の場合の手取りは、40歳未満が1,062万7,060円、40歳以上が1,055万4,732円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ年収でも、賞与なしの場合は、賞与200万円×2回の場合より手取りが年14万9,128円多くなりました（40歳未満）。月給の厚生年金保険料は標準報酬月額65万円で頭打ちになる一方、賞与には1回150万円まで別に保険料がかかるためです。差のうち厚生年金保険料の増加分は年27万4,500円で、将来の年金額の計算に反映される部分でもあります。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の給与から差し引かれる社会保険料</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">月約133.3万円 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">月約133.3万円 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">65,502</td><td className="border border-slate-200 px-3 py-2 text-right">76,275</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">1,529</td><td className="border border-slate-200 px-3 py-2 text-right">1,529</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">6,667</td><td className="border border-slate-200 px-3 py-2 text-right">6,667</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">133,173</td><td className="border border-slate-200 px-3 py-2 text-right">143,946</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与なしの場合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与明細では、このほかに所得税の源泉徴収と住民税が差し引かれます。住民税は前年の所得に対して課されるため、年収が上がった直後の1年間は、本記事の計算より住民税が少なくなります。転職した年の住民税の扱いは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="family" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">子どもや配偶者を扶養している場合の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収が850万円を超え、23歳未満の扶養親族がいる場合は、所得金額調整控除として15万円が給与所得から差し引かれます（国税庁 No.1411）。扶養控除と合わせた手取りの差は次のとおりです（賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">扶養の状況</th><th className="border border-slate-200 px-3 py-2 text-left">所得税の控除</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">扶養なしとの差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">扶養なし</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2 text-right">10,779,524</td><td className="border border-slate-200 px-3 py-2 text-right">10,706,648</td><td className="border border-slate-200 px-3 py-2 text-right">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16歳未満の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円</td><td className="border border-slate-200 px-3 py-2 text-right">10,845,024</td><td className="border border-slate-200 px-3 py-2 text-right">10,772,148</td><td className="border border-slate-200 px-3 py-2 text-right">＋65,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16〜18歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円＋扶養控除38万円</td><td className="border border-slate-200 px-3 py-2 text-right">11,006,124</td><td className="border border-slate-200 px-3 py-2 text-right">10,933,148</td><td className="border border-slate-200 px-3 py-2 text-right">約＋226,600</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">19〜22歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円＋特定扶養控除63万円</td><td className="border border-slate-200 px-3 py-2 text-right">11,102,324</td><td className="border border-slate-200 px-3 py-2 text-right">11,029,448</td><td className="border border-slate-200 px-3 py-2 text-right">＋322,800</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。住民税の扶養控除は一般33万円・特定45万円（地方税法第314条の2）で計算しています。年齢はその年の12月31日時点です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者控除は、本人の合計所得金額が1,000万円を超えると受けられません（国税庁 No.1191）。給与収入だけで年収1600万円の場合、合計所得金額は1,405万円（調整控除がある場合は1,390万円）となるため、配偶者控除・配偶者特別控除による手取りの差はありません。一方、所得金額調整控除は、夫婦のそれぞれが給与収入850万円を超えていれば双方が適用を受けられます。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1500万〜1700万円の比較と、手取りが下がる境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険の標準報酬月額は月収に応じて等級が上がります。賞与なしの場合、年収1,554万円と1,626万円で等級が1つ上がり、社会保険料が年3万円以上増えるため、手取りが一時的に下がります（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,500万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,270,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,556,784</td><td className="border border-slate-200 px-3 py-2 text-right">10,239,416</td><td className="border border-slate-200 px-3 py-2 text-right">10,170,072</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,553万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,270,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,559,436</td><td className="border border-slate-200 px-3 py-2 text-right">10,536,364</td><td className="border border-slate-200 px-3 py-2 text-right">10,466,720</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,554万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,330,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,595,772</td><td className="border border-slate-200 px-3 py-2 text-right">10,521,528</td><td className="border border-slate-200 px-3 py-2 text-right">10,449,052</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1,600万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,330,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,598,076</td><td className="border border-slate-200 px-3 py-2 text-right">10,779,524</td><td className="border border-slate-200 px-3 py-2 text-right">10,706,648</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,625万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,330,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,599,324</td><td className="border border-slate-200 px-3 py-2 text-right">10,919,376</td><td className="border border-slate-200 px-3 py-2 text-right">10,846,600</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,626万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,635,660</td><td className="border border-slate-200 px-3 py-2 text-right">10,904,540</td><td className="border border-slate-200 px-3 py-2 text-right">10,828,332</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,700万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,639,356</td><td className="border border-slate-200 px-3 py-2 text-right">11,319,144</td><td className="border border-slate-200 px-3 py-2 text-right">11,243,036</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし。社会保険料は40歳未満の額）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1500万円から1600万円に100万円上がった場合、手取りの増加は54万108円です（40歳未満）。年収1600万円から1700万円では53万9,620円の増加で、増えた額面の約54％が手元に残る計算です。手取りが年1,000万円を超えるのは、賞与なしの場合で年収約1,454万円（40歳以上は約1,466万円）からでした。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職の年収提示で確認する項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            提示額が年収1600万円の場合、同じ金額でも条件によって手取りと受け取る時期が変わります。内定時には次の項目をご確認ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>月給と賞与の内訳：本記事の計算では、配分の違いだけで手取りに年約15万円の差が生じました</li>
            <li>賞与・業績給の扱い：1600万円が目標達成時の金額か、最低保証額か</li>
            <li>株式報酬・入社時一時金：年収に含まれる場合、受け取る時期と課税される年</li>
            <li>加入する健康保険：健康保険組合の場合は、協会けんぽと料率や付加給付が異なります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            条件の確認と交渉の進め方は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉テクニック</Link>、複数社を比べる場合は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数オファーの比較方法</Link>をご覧ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
# 健康保険の標準報酬月額（令和8年度・報酬月額73万円以上の等級、千円）
STD  = [750, 790, 830, 880, 930, 980, 1030, 1090, 1150, 1210, 1270, 1330, 1390]
LOWS = [730, 770, 810, 855, 905, 955, 1005, 1055, 1115, 1175, 1235, 1295, 1355]
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def calc(gross, age40, monthly=None, bonus=()):
    monthly = monthly or gross // 12
    std = max(s for s, low in zip(STD, LOWS) if monthly >= low * 1000) * 1000
    hr = D("0.0985") + (D("0.0162") if age40 else 0)      # 健康保険＋介護保険
    pays = [monthly] * 12 if bonus else [monthly] * 11 + [gross - monthly * 11]
    soc = 12 * (half(D(std) * hr / 2) + half(D(std) * D("0.0023") / 2)
                + half(D(650000) * D("0.183") / 2))       # 厚生年金は上限65万円
    soc += sum(half(D(p) * D("0.005")) for p in pays)     # 雇用保険
    for b in bonus:                                       # 厚生年金は1回150万円まで
        soc += (half(D(b) * hr / 2) + half(D(b) * D("0.0023") / 2)
                + half(D(min(b, 1500000)) * D("0.183") / 2) + half(D(b) * D("0.005")))
    income = gross - 1950000                              # 給与所得控除195万円
    t = (income - soc - 620000) // 1000 * 1000            # 基礎控除62万円
    rate, ded = (D("0.33"), 1536000) if t >= 9000000 else (D("0.23"), 636000)
    itax = int((int(t * rate) - ded) * D("1.021")) // 100 * 100
    r = (income - soc - 430000) // 1000 * 1000            # 住民税の基礎控除43万円
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return std, soc, t, itax, res, gross - soc - itax - res
for a in (False, True):
    print("40歳以上" if a else "40歳未満")
    for g in (15000000, 15530000, 15540000, 16000000, 16250000, 16260000, 17000000):
        print(g, calc(g, a))
    print("賞与200万円×2", calc(16000000, a, 1000000, (2000000, 2000000)))
    print("賞与320万円×2", calc(16000000, a, 800000, (3200000, 3200000)))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`40歳未満
15000000 (1270000, 1556784, 10873000, 2095100, 1108700, 10239416)
15530000 (1270000, 1559436, 11400000, 2272700, 1161500, 10536364)
15540000 (1330000, 1595772, 11374000, 2263900, 1158800, 10521528)
16000000 (1330000, 1598076, 11831000, 2417900, 1204500, 10779524)
16250000 (1330000, 1599324, 12080000, 2501800, 1229500, 10919376)
16260000 (1390000, 1635660, 12054000, 2493000, 1226800, 10904540)
17000000 (1390000, 1639356, 12790000, 2741000, 1300500, 11319144)
賞与200万円×2 (980000, 1862504, 11567000, 2329000, 1178100, 10630396)
賞与320万円×2 (790000, 1868540, 11561000, 2326900, 1177500, 10627060)
40歳以上
15000000 (1270000, 1680228, 10749000, 2053400, 1096300, 10170072)
15530000 (1270000, 1682880, 11277000, 2231300, 1149100, 10466720)
15540000 (1330000, 1725048, 11244000, 2220100, 1145800, 10449052)
16000000 (1330000, 1727352, 11702000, 2374400, 1191600, 10706648)
16250000 (1330000, 1728600, 11951000, 2458300, 1216500, 10846600)
16260000 (1390000, 1770768, 11919000, 2447600, 1213300, 10828332)
17000000 (1390000, 1774464, 12655000, 2695500, 1287000, 11243036)
賞与200万円×2 (980000, 1990160, 11439000, 2285800, 1165300, 10558740)
賞与320万円×2 (790000, 1997168, 11432000, 2283500, 1164600, 10554732)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、（標準報酬月額、社会保険料、課税所得、所得税、住民税、手取り）の順です。2026年12月27日に Python 3 で実行しました。年収約1,300万〜2,200万円の範囲を対象としています。</p>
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
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「No.2260 所得税の税率」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>e-Gov法令検索「地方税法」：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>国税庁「No.1180 扶養控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm</a></li>
            <li>国税庁「No.1191 配偶者控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁「No.1411 所得金額調整控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1500万円の手取り", href: "/knowledge/take-home-1500man/" },
              { name: "年収1800万円の手取り", href: "/knowledge/take-home-1800man/" },
              { name: "年収1300万円の手取り", href: "/knowledge/take-home-1300man/" },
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
