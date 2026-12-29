import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1700万円の手取りは約1,109万〜1,132万円｜賞与・年齢・扶養別に当サイトが計算【2026年】";
const DESCRIPTION =
  "年収1700万円の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約1,109万〜1,132万円、月あたり約92万〜94万円です。賞与の配分や扶養による差、共働き850万円ずつとの差も掲載しています。";
const URL = "/knowledge/take-home-1700man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収1700万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "毎月の給与から差し引かれる社会保険料" },
  { id: "family", label: "子どもや配偶者を扶養している場合の手取り" },
  { id: "couple", label: "1人で1700万円と、共働き850万円ずつの比較" },
  { id: "boundary", label: "年収1600万〜1800万円の比較と、手取りが下がる境目" },
  { id: "offer", label: "転職の年収提示で確認する項目" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1700万円の手取りはいくらですか？",
    a: "東京都・独身・協会けんぽ加入の場合、当サイトの計算では年間約1,109万〜1,132万円です。賞与なしでは、40歳未満が1,131万9,144円、40歳以上が1,124万3,036円です。",
  },
  {
    q: "年収1700万円の月の手取りはいくらですか？",
    a: "年間の手取りを12で割ると、賞与なし・40歳未満で約94.3万円、40歳以上で約93.7万円です。賞与がある場合は、毎月の手取りはこれより少なくなり、賞与月に多く受け取ります。",
  },
  {
    q: "年収1700万円の所得税と住民税はいくらですか？",
    a: "40歳未満・賞与なし・扶養なしの場合、所得税（復興特別所得税を含む）は274万1,000円、住民税は130万500円です。課税所得は1,279万円で、所得税率33％の区分に当たります。",
  },
  {
    q: "年収1700万円で配偶者控除は受けられますか？",
    a: "給与収入だけの場合、合計所得金額が1,505万円となり1,000万円を超えるため、受けられません（国税庁 No.1191）。23歳未満の扶養親族がいる場合は、所得金額調整控除15万円を受けられます。",
  },
  {
    q: "年収1600万円と1700万円の手取りの差はいくらですか？",
    a: "当サイトの計算では53万9,620円です（40歳未満・賞与なし）。年収が100万円増えると、所得税が32万3,100円、住民税が9万6,000円、社会保険料が4万1,280円増えます。",
  },
];

export default function TakeHome1700manPage() {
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
          { name: "年収1700万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収1700万円の手取りは約1,109万〜1,132万円｜賞与・年齢・扶養別の計算結果</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1700万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入）の場合、年収1700万円の手取りは年間約1,109万〜1,132万円です。賞与なし・40歳未満では1,131万9,144円で、12で割ると月約94.3万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なしで差し引かれるのは、社会保険料163万9,356円、所得税274万1,000円、住民税130万500円の合計568万856円です</li>
              <li>・40歳以上では介護保険料が加わり、賞与なしの手取りは1,124万3,036円です</li>
              <li>・同じ世帯年収でも、夫婦が850万円ずつの場合の手取りの合計は約1,259万円で、1人で1700万円の場合より約127万円多くなります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、公表されている料率と税制をもとに当サイトが計算した目安です。勤務先の健康保険組合の料率、住宅ローン控除、生命保険料控除などによって実際の金額は変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-1600man/" className="text-blue-600 hover:underline">年収1600万円の手取り</Link>・<Link href="/knowledge/take-home-1800man/" className="text-blue-600 hover:underline">年収1800万円の手取り</Link>と同じです。同じプログラムで計算した年収1600万円・1800万円（賞与なし）の額が、両ページの値（1,077万9,524円・1,187万9,340円）と一致することを確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率・標準報酬月額の上限の引上げ",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみで年収1700万円。副業・配当などは含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（いずれも労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の標準報酬月額</td><td className="border border-slate-200 px-3 py-2">139万円（上限の50等級、報酬月額135万5,000円以上）。賞与なしの月収は約141.7万円です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1700万円の手取り（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なし（年収を12等分）、月120万円と賞与130万円が年2回、月100万円と賞与250万円が年2回の3通りで計算しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">40歳未満</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（年額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし</th><th className="border border-slate-200 px-3 py-2 text-right">賞与130万円×2</th><th className="border border-slate-200 px-3 py-2 text-right">賞与250万円×2</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">1,639,356</td><td className="border border-slate-200 px-3 py-2 text-right">1,899,436</td><td className="border border-slate-200 px-3 py-2 text-right">1,917,904</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税</td><td className="border border-slate-200 px-3 py-2 text-right">2,741,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,653,400</td><td className="border border-slate-200 px-3 py-2 text-right">2,647,400</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">1,300,500</td><td className="border border-slate-200 px-3 py-2 text-right">1,274,500</td><td className="border border-slate-200 px-3 py-2 text-right">1,272,600</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">11,319,144</td><td className="border border-slate-200 px-3 py-2 text-right">11,172,664</td><td className="border border-slate-200 px-3 py-2 text-right">11,162,096</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">66.6％</td><td className="border border-slate-200 px-3 py-2 text-right">65.7％</td><td className="border border-slate-200 px-3 py-2 text-right">65.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12で割った額</td><td className="border border-slate-200 px-3 py-2 text-right">約94.3万円</td><td className="border border-slate-200 px-3 py-2 text-right">約93.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">約93.0万円</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">40〜64歳（介護保険料を含む）</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（年額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし</th><th className="border border-slate-200 px-3 py-2 text-right">賞与130万円×2</th><th className="border border-slate-200 px-3 py-2 text-right">賞与250万円×2</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">1,774,464</td><td className="border border-slate-200 px-3 py-2 text-right">2,038,108</td><td className="border border-slate-200 px-3 py-2 text-right">2,053,660</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税</td><td className="border border-slate-200 px-3 py-2 text-right">2,695,500</td><td className="border border-slate-200 px-3 py-2 text-right">2,606,600</td><td className="border border-slate-200 px-3 py-2 text-right">2,601,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">1,287,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,260,500</td><td className="border border-slate-200 px-3 py-2 text-right">1,259,000</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">11,243,036</td><td className="border border-slate-200 px-3 py-2 text-right">11,094,792</td><td className="border border-slate-200 px-3 py-2 text-right">11,085,840</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">66.1％</td><td className="border border-slate-200 px-3 py-2 text-right">65.3％</td><td className="border border-slate-200 px-3 py-2 text-right">65.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12で割った額</td><td className="border border-slate-200 px-3 py-2 text-right">約93.7万円</td><td className="border border-slate-200 px-3 py-2 text-right">約92.5万円</td><td className="border border-slate-200 px-3 py-2 text-right">約92.4万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月29日、Pythonで計算）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なしの手取りは、賞与250万円×2回の場合より年15万7,048円多くなりました（40歳未満）。月給の厚生年金保険料は標準報酬月額65万円で頭打ちになりますが、賞与には1回150万円までの部分に別途保険料がかかるためです。差のうち厚生年金保険料の増加分は年27万4,500円で、将来の年金額の計算に反映されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険と介護保険の賞与の上限は、4月から翌年3月までの累計で573万円です。賞与の合計がこの額を超える配分では、超えた部分に健康保険料がかかりません。本記事の2通りの配分は、いずれも上限の範囲内です。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の給与から差し引かれる社会保険料</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">68,457</td><td className="border border-slate-200 px-3 py-2 text-right">79,716</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">1,598</td><td className="border border-slate-200 px-3 py-2 text-right">1,598</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">7,083</td><td className="border border-slate-200 px-3 py-2 text-right">7,083</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">136,613</td><td className="border border-slate-200 px-3 py-2 text-right">147,872</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与なし（月約141.7万円）の場合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与明細では、このほかに所得税の源泉徴収と住民税が差し引かれます。住民税は前年の所得に対して課されるため、転職で年収が上がった直後は、本記事の計算より住民税が少なくなります。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ引き上げられます（厚生労働省）。年収1700万円で賞与がない場合、本人負担の保険料は75万円になった時点で月6万8,625円となり、現在より月9,150円増える計算です。
          </p>
        </section>

        <section id="family" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">子どもや配偶者を扶養している場合の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収が850万円を超え、23歳未満の扶養親族がいる場合は、所得金額調整控除として15万円が給与所得から差し引かれます（国税庁 No.1411）。扶養控除と合わせた手取りは次のとおりです（賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">扶養の状況</th><th className="border border-slate-200 px-3 py-2 text-left">所得税の控除</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">扶養なしとの差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">扶養なし</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2 text-right">11,319,144</td><td className="border border-slate-200 px-3 py-2 text-right">11,243,036</td><td className="border border-slate-200 px-3 py-2 text-right">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16歳未満の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円</td><td className="border border-slate-200 px-3 py-2 text-right">11,384,644</td><td className="border border-slate-200 px-3 py-2 text-right">11,308,536</td><td className="border border-slate-200 px-3 py-2 text-right">＋65,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16〜18歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円＋扶養控除38万円</td><td className="border border-slate-200 px-3 py-2 text-right">11,545,644</td><td className="border border-slate-200 px-3 py-2 text-right">11,469,536</td><td className="border border-slate-200 px-3 py-2 text-right">＋226,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">19〜22歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除15万円＋特定扶養控除63万円</td><td className="border border-slate-200 px-3 py-2 text-right">11,641,944</td><td className="border border-slate-200 px-3 py-2 text-right">11,565,836</td><td className="border border-slate-200 px-3 py-2 text-right">＋322,800</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。住民税の扶養控除は一般33万円・特定45万円（地方税法第314条の2）で計算しています。年齢はその年の12月31日時点です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者控除は、本人の合計所得金額が1,000万円を超えると受けられません（国税庁 No.1191）。給与収入だけで年収1700万円の場合、合計所得金額は1,505万円のため、配偶者控除・配偶者特別控除による手取りの差はありません。
          </p>
        </section>

        <section id="couple" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">1人で1700万円と、共働き850万円ずつの比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">世帯の働き方（賞与なし）</th><th className="border border-slate-200 px-3 py-2 text-right">手取りの合計 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取りの合計 40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1人で年収1700万円</td><td className="border border-slate-200 px-3 py-2 text-right">11,319,144</td><td className="border border-slate-200 px-3 py-2 text-right">11,243,036</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2人とも年収850万円</td><td className="border border-slate-200 px-3 py-2 text-right">12,593,200</td><td className="border border-slate-200 px-3 py-2 text-right">12,496,976</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">差</td><td className="border border-slate-200 px-3 py-2 text-right">1,274,056</td><td className="border border-slate-200 px-3 py-2 text-right">1,253,940</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。いずれも扶養なしで計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税は1人ごとの課税所得に応じて税率が上がるため、収入が2人に分かれるほど低い税率で計算される部分が増えます。年収1700万円の方は、課税所得900万円以上の部分に33％の税率がかかります。一方、社会保険料は2人分の合計のほうが多くなり、その分は将来の厚生年金の額に反映されます。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1600万〜1800万円の比較と、手取りが下がる境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なしの場合、年収1,626万円で健康保険の等級が上限の50等級に上がり、手取りが一時的に下がります。1,625万円のときの手取りを上回るのは、年収1,629万円からです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,600万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,330,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,598,076</td><td className="border border-slate-200 px-3 py-2 text-right">10,779,524</td><td className="border border-slate-200 px-3 py-2 text-right">10,706,648</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,625万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,330,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,599,324</td><td className="border border-slate-200 px-3 py-2 text-right">10,919,376</td><td className="border border-slate-200 px-3 py-2 text-right">10,846,600</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,626万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,635,660</td><td className="border border-slate-200 px-3 py-2 text-right">10,904,540</td><td className="border border-slate-200 px-3 py-2 text-right">10,828,332</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,650万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,636,860</td><td className="border border-slate-200 px-3 py-2 text-right">11,038,840</td><td className="border border-slate-200 px-3 py-2 text-right">10,962,732</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1,700万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,639,356</td><td className="border border-slate-200 px-3 py-2 text-right">11,319,144</td><td className="border border-slate-200 px-3 py-2 text-right">11,243,036</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,750万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,641,864</td><td className="border border-slate-200 px-3 py-2 text-right">11,599,136</td><td className="border border-slate-200 px-3 py-2 text-right">11,523,028</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,800万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,644,360</td><td className="border border-slate-200 px-3 py-2 text-right">11,879,340</td><td className="border border-slate-200 px-3 py-2 text-right">11,803,232</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし。社会保険料は40歳未満の額）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1700万円から1800万円に100万円上がった場合、手取りの増加は56万196円です。健康保険と厚生年金の標準報酬月額が両方とも上限に達しているため、増えた分にかかる社会保険料は雇用保険料だけになります。手取りが年1,100万円を超えるのは、賞与なしの場合で年収1,644万円（40歳以上は1,657万円）、年1,200万円を超えるのは1,822万円（同1,836万円）からでした。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職の年収提示で確認する項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>月給と賞与の内訳：本記事の計算では、配分の違いだけで手取りに年約15万円の差が生じました</li>
            <li>賞与・業績給の扱い：1700万円が目標達成時の金額か、最低保証額か</li>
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
# 健康保険の標準報酬月額（令和8年度・報酬月額111万5,000円以上の等級、千円）
STD  = [1150, 1210, 1270, 1330, 1390]
LOWS = [1115, 1175, 1235, 1295, 1355]
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def calc(gross, age40, monthly=None, bonus=(), ded_adj=0):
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
    income = gross - 1950000 - ded_adj                    # 給与所得控除195万円
    t = (income - soc - 620000) // 1000 * 1000            # 基礎控除62万円
    itax = int((int(t * D("0.33")) - 1536000) * D("1.021")) // 100 * 100
    r = (income - soc - 430000) // 1000 * 1000            # 住民税の基礎控除43万円
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return std, soc, t, itax, res, gross - soc - itax - res
for a in (False, True):
    print("40歳以上" if a else "40歳未満")
    for g in (16000000, 16250000, 16260000, 16500000, 17000000, 17500000, 18000000):
        print(g, calc(g, a))
    print("賞与130万円×2", calc(17000000, a, 1200000, (1300000, 1300000)))
    print("16歳未満の子ども", calc(17000000, a, ded_adj=150000))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`40歳未満
16000000 (1330000, 1598076, 11831000, 2417900, 1204500, 10779524)
16250000 (1330000, 1599324, 12080000, 2501800, 1229500, 10919376)
16260000 (1390000, 1635660, 12054000, 2493000, 1226800, 10904540)
16500000 (1390000, 1636860, 12293000, 2573600, 1250700, 11038840)
17000000 (1390000, 1639356, 12790000, 2741000, 1300500, 11319144)
17500000 (1390000, 1641864, 13288000, 2908800, 1350200, 11599136)
18000000 (1390000, 1644360, 13785000, 3076300, 1400000, 11879340)
賞与130万円×2 (1210000, 1899436, 12530000, 2653400, 1274500, 11172664)
16歳未満の子ども (1390000, 1639356, 12640000, 2690500, 1285500, 11384644)
40歳以上
16000000 (1330000, 1727352, 11702000, 2374400, 1191600, 10706648)
16250000 (1330000, 1728600, 11951000, 2458300, 1216500, 10846600)
16260000 (1390000, 1770768, 11919000, 2447600, 1213300, 10828332)
16500000 (1390000, 1771968, 12158000, 2528100, 1237200, 10962732)
17000000 (1390000, 1774464, 12655000, 2695500, 1287000, 11243036)
17500000 (1390000, 1776972, 13153000, 2863300, 1336700, 11523028)
18000000 (1390000, 1779468, 13650000, 3030800, 1386500, 11803232)
賞与130万円×2 (1210000, 2038108, 12391000, 2606600, 1260500, 11094792)
16歳未満の子ども (1390000, 1774464, 12505000, 2645000, 1272000, 11308536)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、（標準報酬月額、社会保険料、課税所得、所得税、住民税、手取り）の順です。2026年12月29日に Python 3 で実行しました。年収1,500万〜1,900万円程度で、課税所得が900万円以上1,800万円未満の場合を対象としています。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月29日）</h2>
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
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1600万円の手取り", href: "/knowledge/take-home-1600man/" },
              { name: "年収1800万円の手取り", href: "/knowledge/take-home-1800man/" },
              { name: "年収2000万円の割合", href: "/knowledge/annual-income-2000man-ratio/" },
              { name: "年収交渉テクニック", href: "/knowledge/salary-negotiation/" },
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
