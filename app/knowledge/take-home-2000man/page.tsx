import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収2000万円の手取りは約1,266万〜1,300万円｜税・社会保険料の内訳と昇給時の増え方【2026年】";
const DESCRIPTION =
  "年収2000万円（東京都・協会けんぽ）の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約1,266万〜1,300万円です。賞与の配分による差、使えない控除、確定申告が必要になる条件も示します。";
const URL = "/knowledge/take-home-2000man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と、年収2000万円で上限に達している項目" },
  { id: "result", label: "年収2000万円の手取り（賞与の有無・年齢別）" },
  { id: "increase", label: "年収が増えたときの手取りの増え方" },
  { id: "deduction", label: "年収2000万円で使えない控除と、使える控除" },
  { id: "return", label: "確定申告が必要になるのは「2,000万円を超える」場合です" },
  { id: "pension", label: "厚生年金の上限は2027年9月から引き上げられます" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収2000万円の手取りは月いくらですか？",
    a: "賞与なし・40歳未満・扶養なしの場合、年間の手取り1,299万9,844円を12で割ると月約108.3万円です。毎月の所得税は概算で差し引かれ、住民税は前年の所得で決まるため、実際の月ごとの手取りとは異なります。",
  },
  {
    q: "年収2000万円の税金はいくらですか？",
    a: "東京都・40歳未満・賞与なし・扶養なしの前提では、所得税が374万6,800円（復興特別所得税を含む）、住民税が159万9,000円で、合計534万5,800円です。このほかに社会保険料が165万4,356円かかります。",
  },
  {
    q: "年収2000万円だと確定申告は必要ですか？",
    a: "給与の年間収入が2,000万円を超えると必要です。ちょうど2,000万円で勤務先が1か所、ほかに所得がない場合は、この条件には当てはまりません。複数の勤務先から給与を受け取った場合や、給与以外の所得が20万円を超える場合は、国税庁のNo.1900で条件をご確認ください。",
  },
  {
    q: "配偶者を扶養すると手取りは増えますか？",
    a: "給与のみで年収2000万円の場合、合計所得金額が1,000万円を超えるため、配偶者控除・配偶者特別控除は使えません。配偶者の扶養によって所得税・住民税は変わらない計算です。",
  },
];

export default function TakeHome2000manPage() {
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
          { name: "年収2000万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収2000万円の手取りは約1,266万〜1,300万円｜税・社会保険料の内訳を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収2000万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む会社員（協会けんぽ加入・扶養なし・賞与なし）の場合、年収2000万円の手取りは、40歳未満で年間約1,300万円（1,299万9,844円）、40〜64歳で約1,292万円（1,292万3,736円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・差し引かれる額は、40歳未満で所得税374万6,800円、社会保険料165万4,356円、住民税159万9,000円の合計700万156円です。手取り率は65.0％です</li>
              <li>・月給120万円・賞与280万円×2回の配分では、40歳未満の手取りは1,274万7,864円となり、賞与なしより年25万1,980円少なくなります</li>
              <li>・年収2000万円から100万円増えた場合、手取りの増加は約56万円です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            年収2000万円では、給与所得控除・健康保険料・厚生年金保険料がいずれも上限に達しています。このため、年収が増えたときの手取りの増え方は、ほぼ所得税と住民税の税率で決まります。本記事では、手取り額と内訳、賞与の配分による差、年収1500万〜2300万円の比較を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>・<Link href="/knowledge/take-home-3000man/" className="text-blue-600 hover:underline">年収3000万円の手取り</Link>と同じです。この年収帯の職種や働き方は、<Link href="/salary/2000man/" className="text-blue-600 hover:underline">年収2000万円のエンジニア</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（給与所得控除・基礎控除・所得税の税率）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算の前提条件と、年収2000万円で上限に達している項目</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">本記事の前提</th><th className="border border-slate-200 px-3 py-2 text-left">上限に達しているか</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみ。賞与なしは月166万6,666円×12か月（12か月目で調整）、賞与ありは月給120万円×12か月＋賞与280万円×2回</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得控除</td><td className="border border-slate-200 px-3 py-2">195万円</td><td className="border border-slate-200 px-3 py-2">達している（年収850万円超で一律）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、支援金 0.23％（労使折半）</td><td className="border border-slate-200 px-3 py-2">月給は達している（標準報酬月額139万円・報酬月額135万5,000円以上）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）</td><td className="border border-slate-200 px-3 py-2">月給は達している（標準報酬月額65万円・報酬月額63万5,000円以上）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">上限なし（支給額に比例）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">62万円（令和8年分・令和9年分、合計所得金額655万円超2,350万円以下）</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。所得割10％、基礎控除43万円、均等割と森林環境税で5,000円</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">賞与の保険料は、厚生年金が1回150万円を上限として計算しています。健康保険の上限は年度累計573万円で、本記事の賞与560万円は上限の範囲内です。iDeCo・ふるさと納税・住宅ローン控除・株式報酬などは含めていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の説明によると、令和9年以後は防衛特別所得税が創設され、復興特別所得税の税率が引き下げられますが、2つの合計の税率は変わりません。本記事の所得税額は、令和9年分でも同じ計算となります。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収2000万円の手取り（賞与の有無・年齢別）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40〜64歳</th><th className="border border-slate-200 px-3 py-2 text-right">賞与あり 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与あり 40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">821,484</td><td className="border border-slate-200 px-3 py-2 text-right">956,592</td><td className="border border-slate-200 px-3 py-2 text-right">990,904</td><td className="border border-slate-200 px-3 py-2 text-right">1,153,876</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">19,176</td><td className="border border-slate-200 px-3 py-2 text-right">19,176</td><td className="border border-slate-200 px-3 py-2 text-right">23,132</td><td className="border border-slate-200 px-3 py-2 text-right">23,132</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">713,700</td><td className="border border-slate-200 px-3 py-2 text-right">713,700</td><td className="border border-slate-200 px-3 py-2 text-right">988,200</td><td className="border border-slate-200 px-3 py-2 text-right">988,200</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">99,996</td><td className="border border-slate-200 px-3 py-2 text-right">99,996</td><td className="border border-slate-200 px-3 py-2 text-right">100,000</td><td className="border border-slate-200 px-3 py-2 text-right">100,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">1,654,356</td><td className="border border-slate-200 px-3 py-2 text-right">1,789,464</td><td className="border border-slate-200 px-3 py-2 text-right">2,102,236</td><td className="border border-slate-200 px-3 py-2 text-right">2,265,208</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得</td><td className="border border-slate-200 px-3 py-2 text-right">15,775,000</td><td className="border border-slate-200 px-3 py-2 text-right">15,640,000</td><td className="border border-slate-200 px-3 py-2 text-right">15,327,000</td><td className="border border-slate-200 px-3 py-2 text-right">15,164,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（復興特別所得税を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">3,746,800</td><td className="border border-slate-200 px-3 py-2 text-right">3,701,300</td><td className="border border-slate-200 px-3 py-2 text-right">3,595,800</td><td className="border border-slate-200 px-3 py-2 text-right">3,540,900</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">1,599,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,585,500</td><td className="border border-slate-200 px-3 py-2 text-right">1,554,100</td><td className="border border-slate-200 px-3 py-2 text-right">1,537,800</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">12,999,844</td><td className="border border-slate-200 px-3 py-2 text-right">12,923,736</td><td className="border border-slate-200 px-3 py-2 text-right">12,747,864</td><td className="border border-slate-200 px-3 py-2 text-right">12,656,092</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">65.0％</td><td className="border border-slate-200 px-3 py-2 text-right">64.6％</td><td className="border border-slate-200 px-3 py-2 text-right">63.7％</td><td className="border border-slate-200 px-3 py-2 text-right">63.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月21日、Pythonで計算、単位：円）。所得税は年税額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与ありの手取りが少ないのは、賞与にも別の上限で保険料がかかるためです。月給だけで受け取る場合の厚生年金保険料は年71万3,700円で頭打ちになりますが、賞与が1回150万円以上あると、賞与分として年27万4,500円が加わります。保険料が増えた分だけ将来の厚生年金額も増えるため、一概に不利とはいえません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なし・40歳未満の場合、年間の手取りを12で割ると月約108.3万円です。毎月の給与から差し引かれる社会保険料は13万7,863円（40〜64歳は14万9,122円）です。
          </p>
        </section>

        <section id="increase" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収が増えたときの手取りの増え方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">所得税</th><th className="border border-slate-200 px-3 py-2 text-right">住民税</th><th className="border border-slate-200 px-3 py-2 text-right">手取り</th><th className="border border-slate-200 px-3 py-2 text-right">手取り率</th><th className="border border-slate-200 px-3 py-2 text-right">100万円前の年収との差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1500万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,556,784</td><td className="border border-slate-200 px-3 py-2 text-right">2,095,100</td><td className="border border-slate-200 px-3 py-2 text-right">1,108,700</td><td className="border border-slate-200 px-3 py-2 text-right">10,239,416</td><td className="border border-slate-200 px-3 py-2 text-right">68.3％</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1600万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,598,076</td><td className="border border-slate-200 px-3 py-2 text-right">2,417,900</td><td className="border border-slate-200 px-3 py-2 text-right">1,204,500</td><td className="border border-slate-200 px-3 py-2 text-right">10,779,524</td><td className="border border-slate-200 px-3 py-2 text-right">67.4％</td><td className="border border-slate-200 px-3 py-2 text-right">+540,108</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1700万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,639,356</td><td className="border border-slate-200 px-3 py-2 text-right">2,741,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,300,500</td><td className="border border-slate-200 px-3 py-2 text-right">11,319,144</td><td className="border border-slate-200 px-3 py-2 text-right">66.6％</td><td className="border border-slate-200 px-3 py-2 text-right">+539,620</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1800万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,644,360</td><td className="border border-slate-200 px-3 py-2 text-right">3,076,300</td><td className="border border-slate-200 px-3 py-2 text-right">1,400,000</td><td className="border border-slate-200 px-3 py-2 text-right">11,879,340</td><td className="border border-slate-200 px-3 py-2 text-right">66.0％</td><td className="border border-slate-200 px-3 py-2 text-right">+560,196</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1900万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,649,364</td><td className="border border-slate-200 px-3 py-2 text-right">3,411,500</td><td className="border border-slate-200 px-3 py-2 text-right">1,499,500</td><td className="border border-slate-200 px-3 py-2 text-right">12,439,636</td><td className="border border-slate-200 px-3 py-2 text-right">65.5％</td><td className="border border-slate-200 px-3 py-2 text-right">+560,296</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2000万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,654,356</td><td className="border border-slate-200 px-3 py-2 text-right">3,746,800</td><td className="border border-slate-200 px-3 py-2 text-right">1,599,000</td><td className="border border-slate-200 px-3 py-2 text-right">12,999,844</td><td className="border border-slate-200 px-3 py-2 text-right">65.0％</td><td className="border border-slate-200 px-3 py-2 text-right">+560,208</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2100万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,659,360</td><td className="border border-slate-200 px-3 py-2 text-right">4,082,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,698,500</td><td className="border border-slate-200 px-3 py-2 text-right">13,560,140</td><td className="border border-slate-200 px-3 py-2 text-right">64.6％</td><td className="border border-slate-200 px-3 py-2 text-right">+560,296</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2200万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,664,364</td><td className="border border-slate-200 px-3 py-2 text-right">4,417,300</td><td className="border border-slate-200 px-3 py-2 text-right">1,798,000</td><td className="border border-slate-200 px-3 py-2 text-right">14,120,336</td><td className="border border-slate-200 px-3 py-2 text-right">64.2％</td><td className="border border-slate-200 px-3 py-2 text-right">+560,196</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2300万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,669,356</td><td className="border border-slate-200 px-3 py-2 text-right">4,806,800</td><td className="border border-slate-200 px-3 py-2 text-right">1,897,500</td><td className="border border-slate-200 px-3 py-2 text-right">14,626,344</td><td className="border border-slate-200 px-3 py-2 text-right">63.6％</td><td className="border border-slate-200 px-3 py-2 text-right">+506,008</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし・40歳未満・扶養なし、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1800万円から2200万円の間は、100万円の増加に対して手取りが約56万円ずつ増えます。所得税33％（復興特別所得税を含めて33.693％）と住民税10％がかかり、保険料は雇用保険料しか増えないためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この前提で所得税の税率が40％の区分（課税所得1,800万円以上）に入るのは、年収約2,223万6,000円からです。40％がかかるのは課税所得のうち1,800万円以上の部分だけで、所得全体にかかるわけではありません。
          </p>
        </section>

        <section id="deduction" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収2000万円で使えない控除と、使える控除</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">控除</th><th className="border border-slate-200 px-3 py-2 text-left">年収2000万円（給与のみ）での扱い</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者控除・配偶者特別控除</td><td className="border border-slate-200 px-3 py-2">使えません。給与所得が1,805万円で、本人の合計所得金額1,000万円の上限を超えるためです</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1191</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得金額調整控除（子ども等）</td><td className="border border-slate-200 px-3 py-2">23歳未満の扶養親族がいる場合などに使えます。控除額は上限の15万円です</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1411</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基礎控除</td><td className="border border-slate-200 px-3 py-2">62万円です。合計所得金額489万円以下の方の104万円より42万円少なくなります</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1199</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            収入のない配偶者を扶養していても、年収2000万円では所得税・住民税の配偶者控除がないため、本記事の計算では手取りは独身の場合と同じです。転職先に家族手当や配偶者手当がある場合は、その手当の額で差がつきます。
          </p>
        </section>

        <section id="return" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">確定申告が必要になるのは「2,000万円を超える」場合です</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与の年間収入金額が2,000万円を超える方は、年末調整の対象外となり、確定申告が必要です（国税庁 No.1900）。ちょうど2,000万円の方はこの条件には当てはまりませんが、給与以外の所得が20万円を超える場合などは、別の条件により申告が必要になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収2000万円前後で転職する場合は、次の点を確認することをおすすめします。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>入社一時金や株式報酬を含めると、その年の給与収入が2,000万円を超えないか</li>
            <li>同じ年に受け取った前の勤務先の給与を合計すると、2,000万円を超えないか</li>
            <li>提示額の内訳（月給・賞与・株式報酬）と、賞与の支給条件</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            提示額の内訳の見方は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で確認すること</Link>、株式報酬の税制は<Link href="/purpose/stock-option/" className="text-blue-600 hover:underline">ストックオプションがある企業への転職</Link>でご説明しています。
          </p>
        </section>

        <section id="pension" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限は2027年9月から引き上げられます</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省によると、厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます。賃金などが月75万円以上の方の場合、保険料（本人負担分）は月9,100円増えると説明されています。月給75万円以上の方は、段階的な引き上げのいずれの時点でも上限に当たります。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def take(gross, kenpo_std=1390000):  # 40歳未満・賞与なし・年収1,626万円以上
    m = gross // 12
    pays = [m] * 11 + [gross - m * 11]
    soc = 12 * (half(D(kenpo_std) * D("0.0985") / 2) + half(D(kenpo_std) * D("0.0023") / 2)
                + half(D(650000) * D("0.183") / 2))    # 厚生年金は65万円が上限
    soc += sum(half(D(p) * D("0.005")) for p in pays)
    kyuyo = gross - 1950000
    t = (kyuyo - soc - 620000) // 1000 * 1000          # 基礎控除62万円
    base = int(t * D("0.33")) - 1536000 if t < 18000000 else int(t * D("0.40")) - 2796000
    itax = int(base * D("1.021")) // 100 * 100
    r = (kyuyo - soc - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return soc, t, itax, res, gross - soc - itax - res
for g in (18000000, 19000000, 20000000, 21000000, 22000000, 22236000, 23000000):
    print(g, take(g))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`18000000 (1644360, 13785000, 3076300, 1400000, 11879340)
19000000 (1649364, 14780000, 3411500, 1499500, 12439636)
20000000 (1654356, 15775000, 3746800, 1599000, 12999844)
21000000 (1659360, 16770000, 4082000, 1698500, 13560140)
22000000 (1664364, 17765000, 4417300, 1798000, 14120336)
22236000 (1665540, 18000000, 4496400, 1821500, 14252560)
23000000 (1669356, 18760000, 4806800, 1897500, 14626344)`}</code></pre>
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
            <li>国税庁「No.1411 所得金額調整控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>国税庁「No.1900 給与所得者で確定申告が必要な人」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1500万円の手取り", href: "/knowledge/take-home-1500man/" },
              { name: "年収3000万円の手取り", href: "/knowledge/take-home-3000man/" },
              { name: "年収2000万円のエンジニア", href: "/salary/2000man/" },
              { name: "オファー面談で確認すること", href: "/knowledge/offer-meeting/" },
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
