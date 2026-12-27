import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1100万円の手取りは約770万〜792万円｜配偶者控除・共働きとの差も当サイトが計算【2026年】";
const DESCRIPTION =
  "年収1100万円の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約770万〜792万円、月あたり約64万〜66万円です。配偶者控除が減る境目、共働き550万円ずつとの差、手取りが下がる年収も示します。";
const URL = "/knowledge/take-home-1100man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収1100万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "毎月の給与から差し引かれる社会保険料" },
  { id: "spouse", label: "配偶者控除・扶養控除がある場合の手取り" },
  { id: "double-income", label: "共働きで年収550万円ずつの場合との差" },
  { id: "boundary", label: "年収1000万〜1200万円の比較と、手取りが下がる境目" },
  { id: "furusato", label: "ふるさと納税で自己負担が2,000円に収まる額の目安" },
  { id: "offer", label: "転職の年収提示で確認する項目" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1100万円の手取りはいくらですか？",
    a: "東京都・独身・協会けんぽ加入の場合、当サイトの計算では年間約770万〜792万円です。賞与なしの場合、40歳未満は792万252円、40歳以上は785万9,956円です。",
  },
  {
    q: "年収1100万円の月の手取りはいくらですか？",
    a: "年間の手取りを12で割ると、賞与なし・40歳未満で約66.0万円、40歳以上で約65.5万円です。賞与がある場合は、毎月の振込額はこれより少なくなります。",
  },
  {
    q: "年収1100万円で配偶者控除は受けられますか？",
    a: "受けられます。給与収入だけの場合、合計所得金額が905万円となるため、控除額は38万円ではなく26万円です。23歳未満の扶養親族がいて所得金額調整控除を受ける場合は890万円となり、38万円の控除を受けられます。",
  },
  {
    q: "年収1000万円と1100万円の手取りの差はいくらですか？",
    a: "当サイトの計算では64万5,928円です（40歳未満・賞与なし）。年収が100万円増えると、所得税が19万5,200円、住民税が9万3,400円、社会保険料が6万5,472円増えます。",
  },
  {
    q: "年収1100万円の所得税率は何％ですか？",
    a: "40歳未満・賞与なし・扶養なしの場合、課税所得は709万8,000円で、23％の区分に当たります。23％がかかるのは課税所得のうち695万円以上の部分で、全体にかかるわけではありません。",
  },
];

export default function TakeHome1100manPage() {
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
          { name: "年収1100万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収1100万円の手取りは約770万〜792万円｜賞与・年齢・扶養別の計算結果</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1100万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入）の場合、年収1100万円の手取りは年間約770万〜792万円です。賞与なし・40歳未満では792万252円で、12で割ると月約66.0万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なしで差し引かれるのは、社会保険料133万1,148円、所得税101万7,400円、住民税73万1,200円の合計307万9,748円です</li>
              <li>・40歳以上では介護保険料が加わり、賞与なしの手取りは785万9,956円です</li>
              <li>・年収1100万円では、配偶者控除の額が38万円から26万円に減ります。23歳未満の扶養親族がいる場合は38万円のまま受けられます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、公表されている料率と税制をもとに当サイトが計算した目安です。勤務先の健康保険組合の料率、住宅ローン控除、生命保険料控除などによって実際の金額は変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>・<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>と同じです。同じプログラムで年収1000万円と1200万円（賞与なし）を計算し、各ページの値（727万4,324円、856万1,896円）と一致することを確認しています。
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみで年収1100万円。副業・配当などは含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（いずれも労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の標準報酬月額</td><td className="border border-slate-200 px-3 py-2">93万円（報酬月額90万5,000円以上95万5,000円未満）。賞与なしの月収は約91.7万円です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）。標準報酬月額は上限の65万円、賞与は1回150万円が上限です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得控除</td><td className="border border-slate-200 px-3 py-2">195万円（収入850万円超の上限額）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">62万円（合計所得金額655万円超2,350万円以下、令和8年分・令和9年分）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税率</td><td className="border border-slate-200 px-3 py-2">課税所得695万円以上900万円未満は23％、控除額63万6,000円。695万円未満は20％、控除額42万7,500円。復興特別所得税2.1％を加算します</td><td className="border border-slate-200 px-3 py-2">国税庁 No.2260</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">所得割10％、基礎控除43万円、均等割と森林環境税で5,000円（東京都特別区）</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1100万円の手取り（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の配分は、賞与なし（年収を12等分）、月75万円と賞与100万円が年2回、月62万5,000円と賞与175万円が年2回の3通りで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（年額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">賞与100万円×2 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与100万円×2 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">1,331,148</td><td className="border border-slate-200 px-3 py-2 text-right">1,421,544</td><td className="border border-slate-200 px-3 py-2 text-right">1,506,088</td><td className="border border-slate-200 px-3 py-2 text-right">1,595,188</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税</td><td className="border border-slate-200 px-3 py-2 text-right">1,017,400</td><td className="border border-slate-200 px-3 py-2 text-right">996,300</td><td className="border border-slate-200 px-3 py-2 text-right">977,100</td><td className="border border-slate-200 px-3 py-2 text-right">959,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">731,200</td><td className="border border-slate-200 px-3 py-2 text-right">722,200</td><td className="border border-slate-200 px-3 py-2 text-right">713,700</td><td className="border border-slate-200 px-3 py-2 text-right">704,800</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">7,920,252</td><td className="border border-slate-200 px-3 py-2 text-right">7,859,956</td><td className="border border-slate-200 px-3 py-2 text-right">7,803,112</td><td className="border border-slate-200 px-3 py-2 text-right">7,741,012</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">72.0％</td><td className="border border-slate-200 px-3 py-2 text-right">71.5％</td><td className="border border-slate-200 px-3 py-2 text-right">70.9％</td><td className="border border-slate-200 px-3 py-2 text-right">70.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12で割った額</td><td className="border border-slate-200 px-3 py-2 text-right">約66.0万円</td><td className="border border-slate-200 px-3 py-2 text-right">約65.5万円</td><td className="border border-slate-200 px-3 py-2 text-right">約65.0万円</td><td className="border border-slate-200 px-3 py-2 text-right">約64.5万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月28日、Pythonで計算）。月62万5,000円と賞与175万円×2回の場合の手取りは、40歳未満が776万4,266円、40歳以上が770万2,752円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なしの場合は、賞与100万円×2回の場合より手取りが年11万7,140円多くなりました（40歳未満）。月給の厚生年金保険料は標準報酬月額65万円で頭打ちになる一方、賞与には1回150万円まで別に保険料がかかるためです。厚生年金保険料の差は年18万3,000円で、将来の年金額の計算に反映される部分でもあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            課税所得は、40歳未満・賞与なしで709万8,000円となり、所得税率23％の区分に入ります。賞与100万円×2回の場合は692万3,000円で、20％の区分にとどまります。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の給与から差し引かれる社会保険料</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">月約91.7万円 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">月約91.7万円 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">45,802</td><td className="border border-slate-200 px-3 py-2 text-right">53,335</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">1,069</td><td className="border border-slate-200 px-3 py-2 text-right">1,069</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">4,583</td><td className="border border-slate-200 px-3 py-2 text-right">4,583</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">110,929</td><td className="border border-slate-200 px-3 py-2 text-right">118,462</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与なしの場合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与明細では、このほかに所得税の源泉徴収と住民税が差し引かれます。住民税は前年の所得に対して課されるため、転職などで年収が上がった直後は本記事の計算より住民税が少なくなり、翌年の6月から増えます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="spouse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">配偶者控除・扶養控除がある場合の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者控除は、本人の合計所得金額が900万円を超えると38万円から26万円に、950万円を超えると13万円に減り、1,000万円を超えると受けられません（国税庁 No.1191）。給与収入だけの場合、年収に置き換えると境目は次のとおりです（当サイト算出）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">本人の年収</th><th className="border border-slate-200 px-3 py-2 text-left">合計所得金額</th><th className="border border-slate-200 px-3 py-2 text-left">配偶者控除（所得税）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,095万円以下</td><td className="border border-slate-200 px-3 py-2">900万円以下</td><td className="border border-slate-200 px-3 py-2">38万円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1,095万円超 1,145万円以下</td><td className="border border-slate-200 px-3 py-2">900万円超 950万円以下</td><td className="border border-slate-200 px-3 py-2">26万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,145万円超 1,195万円以下</td><td className="border border-slate-200 px-3 py-2">950万円超 1,000万円以下</td><td className="border border-slate-200 px-3 py-2">13万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,195万円超</td><td className="border border-slate-200 px-3 py-2">1,000万円超</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">70歳未満の配偶者の場合です。23歳未満の扶養親族がいる場合などは、所得金額調整控除の分だけ境目の年収が高くなります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1100万円の合計所得金額は905万円で、900万円をわずかに超えます。ただし、23歳未満の扶養親族がいる場合は所得金額調整控除15万円が差し引かれて890万円となり（国税庁 No.1411）、配偶者控除は38万円に戻ります。手取りの差は次のとおりです（賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">扶養の状況</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">扶養なしとの差（40歳未満）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">扶養なし</td><td className="border border-slate-200 px-3 py-2 text-right">7,920,252</td><td className="border border-slate-200 px-3 py-2 text-right">7,859,956</td><td className="border border-slate-200 px-3 py-2 text-right">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者のみ</td><td className="border border-slate-200 px-3 py-2 text-right">7,999,852</td><td className="border border-slate-200 px-3 py-2 text-right">7,936,856</td><td className="border border-slate-200 px-3 py-2 text-right">＋79,600</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16歳未満の子ども1人（共働き）</td><td className="border border-slate-200 px-3 py-2 text-right">7,970,352</td><td className="border border-slate-200 px-3 py-2 text-right">7,907,356</td><td className="border border-slate-200 px-3 py-2 text-right">＋50,100</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者と16歳未満の子ども1人</td><td className="border border-slate-200 px-3 py-2 text-right">8,080,952</td><td className="border border-slate-200 px-3 py-2 text-right">8,017,956</td><td className="border border-slate-200 px-3 py-2 text-right">＋160,700</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者と16〜18歳の子ども1人</td><td className="border border-slate-200 px-3 py-2 text-right">8,191,552</td><td className="border border-slate-200 px-3 py-2 text-right">8,128,556</td><td className="border border-slate-200 px-3 py-2 text-right">＋271,300</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者と19〜22歳の子ども1人</td><td className="border border-slate-200 px-3 py-2 text-right">8,254,652</td><td className="border border-slate-200 px-3 py-2 text-right">8,191,656</td><td className="border border-slate-200 px-3 py-2 text-right">＋334,400</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。配偶者は合計所得金額62万円以下（給与のみなら年収136万円以下）で70歳未満の場合です。住民税の配偶者控除は33万円または22万円、扶養控除は一般33万円・特定45万円（地方税法第314条の2）で計算しています。児童手当は含めていません。</p>
        </section>

        <section id="double-income" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">共働きで年収550万円ずつの場合との差</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            世帯の年収が同じ1100万円でも、1人で得る場合と2人で分ける場合では手取りが異なります。所得税の税率は所得が増えるほど高くなり、給与所得控除と基礎控除はそれぞれに適用されるためです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">世帯の働き方</th><th className="border border-slate-200 px-3 py-2 text-right">世帯の手取り（40歳未満）</th><th className="border border-slate-200 px-3 py-2 text-right">世帯の手取り（40歳以上）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1人で1100万円</td><td className="border border-slate-200 px-3 py-2 text-right">7,920,252</td><td className="border border-slate-200 px-3 py-2 text-right">7,859,956</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">550万円＋550万円</td><td className="border border-slate-200 px-3 py-2 text-right">8,571,184</td><td className="border border-slate-200 px-3 py-2 text-right">8,498,416</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">700万円＋400万円</td><td className="border border-slate-200 px-3 py-2 text-right">8,477,100</td><td className="border border-slate-200 px-3 py-2 text-right">8,409,304</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。いずれも賞与なし・扶養なしで、2人とも協会けんぽに加入している場合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            550万円ずつの場合は、1人で1100万円を得る場合より年65万932円多くなりました（40歳未満）。1人分の内訳は<Link href="/knowledge/take-home-550man/" className="text-blue-600 hover:underline">年収550万円の手取り</Link>をご覧ください。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1000万〜1200万円の比較と、手取りが下がる境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険の標準報酬月額は、月収に応じて等級が上がります。賞与なしの場合、年収1,026万円・1,086万円・1,146万円で等級が1つ上がり、社会保険料が増えるため、手取りが一時的に下がります（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,000万円</td><td className="border border-slate-200 px-3 py-2 text-right">830,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,265,676</td><td className="border border-slate-200 px-3 py-2 text-right">7,274,324</td><td className="border border-slate-200 px-3 py-2 text-right">7,218,348</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,025万円</td><td className="border border-slate-200 px-3 py-2 text-right">830,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,266,924</td><td className="border border-slate-200 px-3 py-2 text-right">7,447,376</td><td className="border border-slate-200 px-3 py-2 text-right">7,391,300</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,026万円</td><td className="border border-slate-200 px-3 py-2 text-right">880,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,297,224</td><td className="border border-slate-200 px-3 py-2 text-right">7,433,476</td><td className="border border-slate-200 px-3 py-2 text-right">7,373,740</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,085万円</td><td className="border border-slate-200 px-3 py-2 text-right">880,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,300,176</td><td className="border border-slate-200 px-3 py-2 text-right">7,841,024</td><td className="border border-slate-200 px-3 py-2 text-right">7,782,288</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,086万円</td><td className="border border-slate-200 px-3 py-2 text-right">930,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,330,452</td><td className="border border-slate-200 px-3 py-2 text-right">7,827,448</td><td className="border border-slate-200 px-3 py-2 text-right">7,764,752</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1,100万円</td><td className="border border-slate-200 px-3 py-2 text-right">930,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,331,148</td><td className="border border-slate-200 px-3 py-2 text-right">7,920,252</td><td className="border border-slate-200 px-3 py-2 text-right">7,859,956</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,200万円</td><td className="border border-slate-200 px-3 py-2 text-right">980,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,366,404</td><td className="border border-slate-200 px-3 py-2 text-right">8,561,896</td><td className="border border-slate-200 px-3 py-2 text-right">8,498,440</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし。社会保険料は40歳未満の額）。年収を1万円刻みで計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1000万円から1100万円に上がった場合、手取りの増加は64万5,928円です（40歳未満）。手取りが年800万円に届くのは、賞与なしの場合で年収約1,113万円（40歳以上は約1,122万円）、月平均70万円に届くのは年収約1,176万円（同 約1,186万円）でした。
          </p>
        </section>

        <section id="furusato" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ふるさと納税で自己負担が2,000円に収まる額の目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省が示す計算式では、住民税の特例分の控除は住民税所得割額の20％が上限です。この式から、年収1100万円（独身・賞与なし・他の控除なし）で自己負担が2,000円に収まる額を逆算すると、約22万円になりました（40歳未満 約22万300円、40歳以上 約21万7,600円、当サイト算出）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算式は「住民税所得割額×20％÷（90％−所得税率23％×1.021）＋2,000円」です。扶養控除、住宅ローン控除、医療費控除などがあると上限は下がります。寄附の前に、源泉徴収票の金額で計算し直すことをお勧めします。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職の年収提示で確認する項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>月給と賞与の内訳：本記事の計算では、配分の違いで手取りに年約12万〜16万円の差が生じました</li>
            <li>賞与・業績給の扱い：1100万円が目標達成時の金額か、最低保証額か</li>
            <li>配偶者控除の変化：現在の年収が1,095万円以下の場合、控除額が減る可能性があります</li>
            <li>加入する健康保険：健康保険組合の場合は、協会けんぽと料率や付加給付が異なります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            交渉の進め方は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉テクニック</Link>、複数社を比べる場合は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数オファーの比較方法</Link>をご覧ください。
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
    for g in (10000000, 10250000, 10260000, 10850000, 10860000, 11000000, 12000000):
        print(g, calc(g, a))
    print("賞与100万円×2", calc(11000000, a, 750000, (1000000, 1000000)))
    print("賞与175万円×2", calc(11000000, a, 625000, (1750000, 1750000)))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`40歳未満
10000000 (830000, 1265676, 6164000, 822200, 637800, 7274324)
10250000 (830000, 1266924, 6413000, 873000, 662700, 7447376)
10260000 (880000, 1297224, 6392000, 868700, 660600, 7433476)
10850000 (880000, 1300176, 6979000, 989500, 719300, 7841024)
10860000 (930000, 1330452, 6959000, 984800, 717300, 7827448)
11000000 (930000, 1331148, 7098000, 1017400, 731200, 7920252)
12000000 (980000, 1366404, 8063000, 1244000, 827700, 8561896)
賞与100万円×2 (750000, 1506088, 6923000, 977100, 713700, 7803112)
賞与175万円×2 (620000, 1561634, 6868000, 965900, 708200, 7764266)
40歳以上
10000000 (830000, 1346352, 6083000, 805600, 629700, 7218348)
10250000 (830000, 1347600, 6332000, 856500, 654600, 7391300)
10260000 (880000, 1382760, 6307000, 851400, 652100, 7373740)
10850000 (880000, 1385712, 6894000, 971200, 710800, 7782288)
10860000 (930000, 1420848, 6869000, 966100, 708300, 7764752)
11000000 (930000, 1421544, 7008000, 996300, 722200, 7859956)
12000000 (980000, 1461660, 7968000, 1221700, 818200, 8498440)
賞与100万円×2 (750000, 1595188, 6834000, 959000, 704800, 7741012)
賞与175万円×2 (620000, 1650248, 6779000, 947700, 699300, 7702752)`}</code></pre>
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
              { name: "年収1000万円の手取り", href: "/knowledge/take-home-1000man/" },
              { name: "年収1200万円の手取り", href: "/knowledge/take-home-1200man/" },
              { name: "年収550万円の手取り", href: "/knowledge/take-home-550man/" },
              { name: "年収1400万円の手取り", href: "/knowledge/take-home-1400man/" },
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
