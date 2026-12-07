import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1500万円の手取りはいくら？所得税33％・社会保険料の上限・賞与の有無で当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収1500万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約1,003万〜1,024万円です。所得税33％の区分、健康保険・厚生年金の上限の影響、年収1400万〜2000万円との比較も掲載しています。";
const URL = "/knowledge/take-home-1500man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収1500万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収1200万円・1400万円・1600万円・2000万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1500万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約1,003万〜1,024万円（手取り率66.9〜68.3％）です。40歳未満で賞与なしの場合は1,023万9,416円、40歳以上で賞与なしの場合は1,017万72円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収1500万円の月の手取りはいくらですか？",
    a: "賞与なし（月125万円）で40歳未満の場合、年間の手取りを12で割ると月約85.3万円です。毎月の給与から天引きされる社会保険料は12万9,732円（40歳以上は14万19円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収1500万円の所得税の税率は何％ですか？",
    a: "本記事の前提（40歳未満・賞与なし）では、課税所得は1,087万3,000円で、所得税の速算表の33％の区分（900万円以上1,800万円未満）に当たります（国税庁 No.2260）。33％がかかるのは課税所得のうち900万円を超えた187万3,000円の部分で、課税所得全体にかかるわけではありません。当サイトの計算では、同じ前提で年収約1,301万円（40歳以上は約1,312万円）から33％の区分に入り、年収2000万円（課税所得1,577万5,000円）までは33％の区分に収まりました。",
  },
  {
    q: "賞与がある場合とない場合で、手取りは変わりますか？",
    a: "当サイトの計算では、月125万円×12か月の場合のほうが、月給85万円×12か月＋賞与240万円×2回の場合より手取りが年14万708円多くなりました（40歳未満。40歳以上では年13万8,920円）。厚生年金の標準報酬月額は65万円が上限のため、賞与なしでは厚生年金保険料が年71万3,700円で頭打ちになる一方、賞与ありでは賞与1回につき150万円まで保険料がかかり年98万8,200円になるためです。健康保険料は賞与ありのほうが少なくなりますが、厚生年金保険料の増加分を下回ります。",
  },
  {
    q: "年収1500万円だと健康保険料は上限に達しますか？",
    a: "本記事の前提（賞与なし・月125万円）では、協会けんぽの健康保険の標準報酬月額は127万円（48等級）で、上限の139万円（50等級）の2等級下です。上限の等級は報酬月額135万5,000円以上に適用されるため、賞与なしの場合は年収約1,626万円以上で健康保険料が頭打ちになります。厚生年金の標準報酬月額は、年収1500万円ではすでに上限の65万円に達しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（code1500.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["15,000,000", "15,000,000", "15,000,000", "15,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["1,270,000", "1,270,000", "830,000", "830,000"] },
  { label: "標準報酬月額（厚生年金・上限65万円）", v: ["650,000", "650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["750,564", "874,008", "726,924", "846,480"] },
  { label: "子ども・子育て支援金", v: ["17,520", "17,520", "16,968", "16,968"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "988,200", "988,200"] },
  { label: "雇用保険料", v: ["75,000", "75,000", "75,000", "75,000"] },
  { label: "社会保険料 合計", v: ["1,556,784", "1,680,228", "1,807,092", "1,926,648"], strong: true },
  { label: "給与所得（年収－給与所得控除195万円）", v: ["13,050,000", "13,050,000", "13,050,000", "13,050,000"] },
  { label: "所得税の課税所得（基礎控除62万円）", v: ["10,873,000", "10,749,000", "10,622,000", "10,503,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["2,095,100", "2,053,400", "2,010,600", "1,970,500"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["11,063,000", "10,939,000", "10,812,000", "10,693,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["1,108,700", "1,096,300", "1,083,600", "1,071,700"], strong: true },
  { label: "差し引かれる額の合計", v: ["4,760,584", "4,829,928", "4,901,292", "4,968,848"] },
  { label: "手取り（年間）", v: ["10,239,416", "10,170,072", "10,098,708", "10,031,152"], strong: true },
  { label: "手取り率", v: ["68.3％", "67.8％", "67.3％", "66.9％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約853,300", "約847,500", "約841,600", "約835,900"] },
];

// 列：1200万／1400万／1500万／1600万／2000万（いずれも賞与なし）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険）", v: ["980,000", "1,150,000", "1,270,000", "1,330,000", "1,390,000（上限）"] },
  { label: "給与所得", v: ["10,050,000", "12,050,000", "13,050,000", "14,050,000", "18,050,000"] },
  { label: "社会保険料 40歳未満", v: ["1,366,404", "1,479,204", "1,556,784", "1,598,076", "1,654,356"] },
  { label: "所得税の課税所得 40歳未満", v: ["8,063,000", "9,950,000", "10,873,000", "11,831,000", "15,775,000"] },
  { label: "所得税の税率の区分 40歳未満", v: ["23％", "33％", "33％", "33％", "33％"] },
  { label: "所得税 40歳未満", v: ["1,244,000", "1,784,100", "2,095,100", "2,417,900", "3,746,800"] },
  { label: "住民税 40歳未満", v: ["827,700", "1,016,500", "1,108,700", "1,204,500", "1,599,000"] },
  { label: "手取り 40歳未満", v: ["8,561,896（71.3％）", "9,720,196（69.4％）", "10,239,416（68.3％）", "10,779,524（67.4％）", "12,999,844（65.0％）"], strong: true },
  { label: "社会保険料 40歳以上", v: ["1,461,660", "1,590,984", "1,680,228", "1,727,352", "1,789,464"] },
  { label: "所得税 40歳以上", v: ["1,221,700", "1,746,700", "2,053,400", "2,374,400", "3,701,300"] },
  { label: "住民税 40歳以上", v: ["818,200", "1,005,300", "1,096,300", "1,191,600", "1,585,500"] },
  { label: "手取り 40歳以上", v: ["8,498,440（70.8％）", "9,657,016（69.0％）", "10,170,072（67.8％）", "10,706,648（66.9％）", "12,923,736（64.6％）"], strong: true },
];

// 差し引かれる額の内訳（40歳未満・賞与なし、年収に対する割合）
const breakdownRows: { label: string; v: string[] }[] = [
  { label: "社会保険料", v: ["1,366,404（11.4％）", "1,556,784（10.4％）", "1,654,356（8.3％）"] },
  { label: "所得税", v: ["1,244,000（10.4％）", "2,095,100（14.0％）", "3,746,800（18.7％）"] },
  { label: "住民税", v: ["827,700（6.9％）", "1,108,700（7.4％）", "1,599,000（8.0％）"] },
  { label: "合計", v: ["3,438,104（28.7％）", "4,760,584（31.7％）", "7,000,156（35.0％）"] },
  { label: "手取り率", v: ["71.3％", "68.3％", "65.0％"] },
];

export default function TakeHome1500manPage() {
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
          { name: "年収1500万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収1500万円の手取りはいくら？所得税33％・社会保険料の上限・賞与の有無で当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1500万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収1500万円の手取りは年間約1,003万〜1,024万円（手取り率66.9〜68.3％）です（当サイト算出）。月あたりに直すと約83.6万〜85.3万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月125万円×12か月）：手取り1,023万9,416円。差し引かれる額は社会保険料155.7万円、所得税209.5万円、住民税110.9万円で、所得税が最も大きくなります</li>
              <li>・所得税は33％の区分（課税所得900万円以上1,800万円未満）です。年収1200万円（課税所得806.3万円・23％の区分）より税率が一段上がります</li>
              <li>・賞与あり（月給85万円×12か月＋賞与240万円×2回）では、厚生年金保険料が増えるため手取りは1,009万8,708円（年約14.1万円少ない）になります。協会けんぽ東京支部の令和8年度の料率、子ども・子育て支援金（0.23％）、令和8年分の所得税の基礎控除（62万円）を反映した目安です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、転職先を比べるときや生活設計を考えるときには手取り額の確認が欠かせません。年収1500万円は、所得税の33％の区分に入り、厚生年金と給与所得控除はすでに上限に達し、健康保険の標準報酬月額も上限に近づく水準です。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、年収1500万円の手取り額と、これらの上限が手取り率に与える影響を当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>もあわせてご覧ください。年収1500万円に届くための職種・役職については<Link href="/salary/1500man/" className="text-blue-600 hover:underline">年収1500万円のエンジニアに必要なスキル・役職・職種</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表・標準報酬月額と標準賞与額",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260・No.1411",
            "総務省 個人住民税",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算の前提条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取り額は、住んでいる地域、加入している健康保険、年齢、家族構成、賞与の配分によって変わります。本記事では次の条件で計算しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>本記事の前提</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>収入</td><td className={td}>給与収入のみ（副業・不動産・株式などの所得なし）</td></tr>
                <tr><td className={td}>住所・健康保険</td><td className={td}>東京都特別区（23区）に住み、全国健康保険協会（協会けんぽ）東京支部に加入</td></tr>
                <tr><td className={td}>家族構成</td><td className={td}>独身・扶養する家族なし</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月125万円×12か月<br />賞与あり：月給85万円×12か月＋賞与240万円×2回（賞与計480万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。本記事では、2026年の年収1500万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。そのため、2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月8日に公式サイトで確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。年収1500万円の計算では、表のうち上限に関する項目（健康保険の50等級、厚生年金の65万円、標準賞与額の上限、給与所得控除の195万円）と所得税の33％の区分が結果に大きく関係します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>料率・金額</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>健康保険料率（協会けんぽ東京支部）</td><td className={td}>9.85％（令和8年3月分から）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>介護保険料率（40〜64歳）</td><td className={td}>1.62％（健康保険料率と合わせて11.47％）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>子ども・子育て支援金率</td><td className={td}>0.23％（令和8年4月分・5月納付分から）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>厚生年金保険料率</td><td className={td}>18.3％（平成29年9月から固定）</td><td className={td}>日本年金機構 厚生年金保険料額表</td></tr>
                <tr><td className={td}>標準報酬月額の等級（健康保険・本記事で使うもの）</td><td className={td}>報酬月額81万〜85万5,000円未満：83万円（40等級）、111万5,000〜117万5,000円未満：115万円（46等級）、123万5,000〜129万5,000円未満：127万円（48等級）、129万5,000〜135万5,000円未満：133万円（49等級）、135万5,000円以上：139万円（50等級・上限）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準報酬月額（厚生年金）</td><td className={td}>報酬月額63万5,000円以上はすべて65万円（上限）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>標準賞与額の上限</td><td className={td}>賞与の1,000円未満を切り捨てた額。健康保険・介護保険・子ども・子育て支援金は年度（4月1日〜翌年3月31日）の累計で573万円、厚生年金は支給1回につき150万円が上限</td><td className={td}>協会けんぽ 保険料額表の注記／日本年金機構 標準報酬月額・標準賞与額とは？</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額655万円超2,350万円以下：62万円（令和7年分は58万円）</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得695万円以上900万円未満：23％（控除額63万6,000円）、900万円以上1,800万円未満：33％（控除額153万6,000円）、1,800万円以上4,000万円未満：40％（控除額279万6,000円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>合計所得金額2,400万円以下：43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合は算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除・給与所得控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199・No.1410）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。賞与ありの例では、健康保険の標準賞与額は年480万円（240万円×2回）で、年度の上限573万円の範囲内です。一方、厚生年金の標準賞与額は1回150万円が上限のため、賞与240万円のうち90万円には厚生年金保険料がかかりません。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1500万円の手取り（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前提条件の4つの組み合わせについて、社会保険料、所得税、住民税を順に計算した結果です（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>賞与なし 40歳未満</th>
                  <th className={thr}>賞与なし 40歳以上</th>
                  <th className={thr}>賞与あり 40歳未満</th>
                  <th className={thr}>賞与あり 40歳以上</th>
                </tr>
              </thead>
              <tbody>
                {resultRows.map((r) => (
                  <tr key={r.label} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月8日、Pythonで計算）。賞与なしは月125万円×12か月、賞与ありは月給85万円×12か月＋賞与240万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月125万円は健康保険では「123万5,000円以上129万5,000円未満」の127万円（48等級）、月給85万円は「81万円以上85万5,000円未満」の83万円（40等級）です。厚生年金はどちらも上限の65万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額（健康保険は年度累計573万円まで、厚生年金は1回150万円まで）に同じ料率を掛けます。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収1500万円から給与所得控除の上限195万円を引き、給与所得1,305万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税62万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の33％の区分（課税所得900万円以上1,800万円未満、控除額153万6,000円）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
            <li>住民税は、区民税6％・都民税4％からそれぞれ調整控除（最低額2,500円の内訳として1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
          </ol>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与・賞与1回あたりの社会保険料</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与明細で確認しやすいよう、給与・賞与の支給1回ごとに天引きされる社会保険料を示します（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>支給の種類</th>
                  <th className={thr}>健康保険（介護含む）</th>
                  <th className={thr}>子ども・子育て支援金</th>
                  <th className={thr}>厚生年金</th>
                  <th className={thr}>雇用保険</th>
                  <th className={thr}>合計</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>月125万円 40歳未満</td><td className={tdr}>62,547</td><td className={tdr}>1,460</td><td className={tdr}>59,475</td><td className={tdr}>6,250</td><td className={tdr}>129,732</td></tr>
                <tr><td className={td}>月125万円 40歳以上</td><td className={tdr}>72,834</td><td className={tdr}>1,460</td><td className={tdr}>59,475</td><td className={tdr}>6,250</td><td className={tdr}>140,019</td></tr>
                <tr><td className={td}>月給85万円 40歳未満</td><td className={tdr}>40,877</td><td className={tdr}>954</td><td className={tdr}>59,475</td><td className={tdr}>4,250</td><td className={tdr}>105,556</td></tr>
                <tr><td className={td}>月給85万円 40歳以上</td><td className={tdr}>47,600</td><td className={tdr}>954</td><td className={tdr}>59,475</td><td className={tdr}>4,250</td><td className={tdr}>112,279</td></tr>
                <tr><td className={td}>賞与240万円 40歳未満</td><td className={tdr}>118,200</td><td className={tdr}>2,760</td><td className={tdr}>137,250</td><td className={tdr}>12,000</td><td className={tdr}>270,210</td></tr>
                <tr><td className={td}>賞与240万円 40歳以上</td><td className={tdr}>137,640</td><td className={tdr}>2,760</td><td className={tdr}>137,250</td><td className={tdr}>12,000</td><td className={tdr}>289,650</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額127万円・83万円の「折半額」の欄（127万円：62,547.5円・介護含む72,834.5円・支援金1,460.5円、83万円：40,877.5円・介護含む47,600.5円・支援金954.5円）から、給与から控除するときの端数処理（50銭以下切り捨て）を行った額です。賞与240万円の厚生年金保険料は、上限の標準賞与額150万円に対する額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表によって決まり、年末調整で年税額との差が精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1200万円・1400万円・1600万円・2000万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の手取りを年収別に計算しました（単位：円）。厚生年金の標準報酬月額はいずれも上限の65万円、給与所得控除はいずれも上限の195万円です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収1200万円</th>
                  <th className={thr}>年収1400万円</th>
                  <th className={thr}>年収1500万円</th>
                  <th className={thr}>年収1600万円</th>
                  <th className={thr}>年収2000万円</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額は1200万円が100万円、1400万円が116万6,666円、1500万円が125万円、1600万円が133万3,333円、2000万円が166万6,666円（割り切れない場合は12か月目で合計を調整）です。かっこ内は手取り率です。年収1200万円の値は<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>の表と同じです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収1400万円から1500万円に100万円増えると手取りは51万9,220円（増えた額の51.9％）増え、1500万円から1600万円では54万108円（54.0％）増えました。1400万円から1500万円のほうが手取りの増え方が小さいのは、健康保険の標準報酬月額が115万円から127万円へ2等級上がり、健康保険料が年7万920円増えたためです（1500万円から1600万円では1等級・年3万5,460円の増加）。年収1200万円から1500万円への300万円の増加では手取りは167万7,520円（55.9％）増え、1500万円から2000万円への500万円の増加では276万428円（55.2％）増えました。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">所得税は33％の区分に入り、差し引かれる額のうち最も大きくなります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の税率は、年収ではなく課税所得（給与所得から社会保険料控除・基礎控除などを引いた額）で決まります（国税庁 No.2260）。40歳未満・賞与なしの課税所得は、年収1200万円で806万3,000円（23％）、1500万円で1,087万3,000円（33％）でした。当サイトが同じプログラムで年収を1万円刻みに変えて計算したところ、賞与なしの場合は40歳未満で年収約1,301万円、40歳以上で約1,312万円から課税所得が900万円以上となり、33％の区分に入りました。33％がかかるのは課税所得のうち900万円を超えた部分だけで、年収1500万円（40歳未満）では187万3,000円がこれに当たります（超過累進税率）。年収2000万円でも課税所得は1,577万5,000円で、40％の区分（1,800万円以上）には達しませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            その結果、40歳未満・賞与なしの差し引かれる額476万584円のうち、所得税が209万5,100円（44.0％）、社会保険料が155万6,784円（32.7％）、住民税が110万8,700円（23.3％）となり、所得税が社会保険料を上回りました（当サイト算出）。年収1200万円では社会保険料（136万6,404円）が所得税（124万4,000円）を上回っており、この間で順位が入れ替わります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">健康保険の標準報酬月額は上限の2等級下です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽの健康保険の標準報酬月額は139万円（50等級）が上限で、報酬月額135万5,000円以上はすべてこの等級になります（協会けんぽ 令和8年度保険料額表）。賞与なしの年収1500万円（月125万円）は127万円（48等級）で、上限まで2等級です。賞与なしの場合は年収約1,626万円（月135万5,000円）以上で健康保険料も頭打ちになり、年収2000万円（40歳未満）の健康保険料は年82万1,484円で、年収1500万円より7万920円多いだけでした。厚生年金の標準報酬月額は月63万5,000円以上で上限の65万円となるため、年収1500万円ではすでに頭打ちで、厚生年金保険料は年収1200万円から2000万円まで年71万3,700円で変わりません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">社会保険料の割合は下がる一方、所得税の割合が上がり手取り率は下がります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの手取り率は、年収1200万円で71.3％、1500万円で68.3％、2000万円で65.0％でした。差し引かれる額を年収に対する割合で見ると、次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（40歳未満・賞与なし）</th>
                  <th className={thr}>年収1200万円</th>
                  <th className={thr}>年収1500万円</th>
                  <th className={thr}>年収2000万円</th>
                </tr>
              </thead>
              <tbody>
                {breakdownRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。かっこ内は年収に対する割合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            厚生年金保険料が65万円の上限で一定になり、健康保険料も上限に近づくため、年収に対する社会保険料の割合は11.4％から8.3％に下がります。一方、給与所得控除は年収850万円超で195万円の上限に達しているため、年収が増えた分はほぼそのまま給与所得に加わり、課税所得が増えます。年収1200万円から1500万円への300万円の増加の内訳は、社会保険料の増加が19万380円（6.3％）、所得税の増加が85万1,100円（28.4％）、住民税の増加が28万1,000円（9.4％）、手取りの増加が167万7,520円（55.9％）でした。増えた部分には所得税33％（復興特別所得税を含めて約33.7％）と住民税10％がかかるため、手取り率は年収1200万円から1500万円で3.0ポイント、1500万円から2000万円で3.3ポイント下がりました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賞与なしのほうが手取りは年14万708円多くなりました</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満の場合、賞与なし（月125万円×12か月）の手取りは1,023万9,416円、賞与あり（月給85万円×12か月＋賞与240万円×2回）は1,009万8,708円で、賞与なしのほうが年14万708円多くなりました（40歳以上では13万8,920円）。差の大部分は厚生年金保険料です。賞与ありの場合は、毎月の厚生年金保険料5万9,475円に加えて賞与1回につき13万7,250円（標準賞与額の上限150万円に対する額）がかかるため、年間の厚生年金保険料は賞与なしより27万4,500円多くなります。一方、健康保険料は賞与ありのほうが年2万3,640円少なくなりました。保険料の対象となる額が、賞与なしでは127万円×12か月＝1,524万円、賞与ありでは83万円×12か月＋480万円＝1,476万円で、賞与ありのほうが小さいためです。社会保険料全体の差25万308円から、社会保険料控除が増える分の所得税（8万4,500円）・住民税（2万5,100円）の減少を差し引いた額が手取りの差です。賞与ありの場合は厚生年金の年金額の計算の基礎となる額も多くなる点は、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>でご説明しています。賞与の配分は勤務先の給与制度で決まるもので、従業員が選べるものではない点にもご留意ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。健康保険の標準報酬月額は、協会けんぽ東京支部の令和8年度保険料額表で該当する等級を確認して入力しています。厚生年金の標準報酬月額は上限の65万円で頭打ちにしています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def kyuyo_shotoku(gross):  # 令和8年分（国税庁 No.1410・所得税法別表第五）
    if gross < 2200000:
        raise ValueError("220万円未満は別表の注2による")
    if gross < 6600000:
        a = gross // 4000 * 4000           # 4,000円未満切捨て
        if gross <= 3600000:
            return int(a * D("0.7")) - 80000
        return int(a * D("0.8")) - 440000
    if gross <= 8500000:
        return int(gross * D("0.9")) - 1100000
    return gross - 1950000                 # 給与所得控除の上限195万円

def calc(pays, bonuses, std, age40):
    std_pension = min(std, 650000)         # 厚生年金の標準報酬月額の上限65万円
    gross = sum(pays) + sum(bonuses)
    hr = HEALTH + (CARE if age40 else 0)
    health = half(D(std) * hr / 2) * 12
    child = half(D(std) * CHILD / 2) * 12
    pension = half(D(std_pension) * PENSION / 2) * 12
    employ = sum(half(D(p) * EMPLOY) for p in pays)
    for b in bonuses:
        sb = b // 1000 * 1000              # 標準賞与額（健保は年度累計573万円・厚年は1回150万円が上限）
        health += half(D(sb) * hr / 2)
        child += half(D(sb) * CHILD / 2)
        pension += half(D(min(sb, 1500000)) * PENSION / 2)
        employ += half(D(b) * EMPLOY)
    social = health + child + pension + employ
    kyuyo = kyuyo_shotoku(gross)
    kiso = 1040000 if kyuyo <= 4890000 else 670000 if kyuyo <= 6550000 else 620000
    taxable = max(0, (kyuyo - social - kiso) // 1000 * 1000)
    for upper, rate, sub in [(1949000, D("0.05"), 0), (3299000, D("0.10"), 97500),
                             (6949000, D("0.20"), 427500), (8999000, D("0.23"), 636000),
                             (17999000, D("0.33"), 1536000), (39999000, D("0.40"), 2796000)]:
        if taxable <= upper:
            base = int(taxable * rate) - sub
            break
    income_tax = int(base * D("1.021")) // 100 * 100
    r_taxable = max(0, (kyuyo - social - 430000) // 1000 * 1000)
    ku = (int(r_taxable * D("0.06")) - 1500) // 100 * 100
    to = (int(r_taxable * D("0.04")) - 1000) // 100 * 100
    resident = ku + to + 3000 + 1000 + 1000
    take = gross - social - income_tax - resident
    return [gross, health, child, pension, employ, social, kyuyo, kiso,
            taxable, income_tax, r_taxable, resident, take]

def even(annual):
    m = annual // 12
    return [m] * 11 + [annual - m * 11]

# 標準報酬月額（健康保険）は協会けんぽ東京支部 令和8年度保険料額表の等級
cases = {
    "1500万円 賞与なし": (even(15000000), [], 1270000),   # 48等級
    "1500万円 賞与あり": ([850000] * 12, [2400000, 2400000], 830000),
    "1200万円 賞与なし": (even(12000000), [], 980000),
    "1400万円 賞与なし": (even(14000000), [], 1150000),
    "1600万円 賞与なし": (even(16000000), [], 1330000),
    "2000万円 賞与なし": (even(20000000), [], 1390000),   # 50等級（上限）
}
for name, (pays, bonuses, std) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月8日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`1500万円 賞与なし 40歳未満 [15000000, 750564, 17520, 713700, 75000, 1556784, 13050000, 620000, 10873000, 2095100, 11063000, 1108700, 10239416] 68.3%
1500万円 賞与なし 40歳以上 [15000000, 874008, 17520, 713700, 75000, 1680228, 13050000, 620000, 10749000, 2053400, 10939000, 1096300, 10170072] 67.8%
1500万円 賞与あり 40歳未満 [15000000, 726924, 16968, 988200, 75000, 1807092, 13050000, 620000, 10622000, 2010600, 10812000, 1083600, 10098708] 67.3%
1500万円 賞与あり 40歳以上 [15000000, 846480, 16968, 988200, 75000, 1926648, 13050000, 620000, 10503000, 1970500, 10693000, 1071700, 10031152] 66.9%
1200万円 賞与なし 40歳未満 [12000000, 579180, 13524, 713700, 60000, 1366404, 10050000, 620000, 8063000, 1244000, 8253000, 827700, 8561896] 71.3%
1200万円 賞与なし 40歳以上 [12000000, 674436, 13524, 713700, 60000, 1461660, 10050000, 620000, 7968000, 1221700, 8158000, 818200, 8498440] 70.8%
1400万円 賞与なし 40歳未満 [14000000, 679644, 15864, 713700, 69996, 1479204, 12050000, 620000, 9950000, 1784100, 10140000, 1016500, 9720196] 69.4%
1400万円 賞与なし 40歳以上 [14000000, 791424, 15864, 713700, 69996, 1590984, 12050000, 620000, 9839000, 1746700, 10029000, 1005300, 9657016] 69.0%
1600万円 賞与なし 40歳未満 [16000000, 786024, 18348, 713700, 80004, 1598076, 14050000, 620000, 11831000, 2417900, 12021000, 1204500, 10779524] 67.4%
1600万円 賞与なし 40歳以上 [16000000, 915300, 18348, 713700, 80004, 1727352, 14050000, 620000, 11702000, 2374400, 11892000, 1191600, 10706648] 66.9%
2000万円 賞与なし 40歳未満 [20000000, 821484, 19176, 713700, 99996, 1654356, 18050000, 620000, 15775000, 3746800, 15965000, 1599000, 12999844] 65.0%
2000万円 賞与なし 40歳以上 [20000000, 956592, 19176, 713700, 99996, 1789464, 18050000, 620000, 15640000, 3701300, 15830000, 1585500, 12923736] 64.6%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、いずれも合計課税所得金額が200万円を超え算式による額が2,500円を下回るため、最低額の2,500円（区民税1,500円・都民税1,000円）としています。年収1200万円の結果は<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>の表と一致することを確認しています。33％の区分に入る年収（約1,301万円・約1,312万円）は、同じ calc 関数に年収を1万円刻みで与え、その都度、保険料額表の等級から標準報酬月額を引いて求めました。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>23歳未満の扶養親族がいる場合など：給与収入850万円超の人には所得金額調整控除（{"{給与等の収入金額（1,000万円超の場合は1,000万円）－850万円}"}×10％、最大15万円）があり、年末調整で適用できます（国税庁 No.1411）。配偶者控除・扶養控除の適用には本人の所得の要件があるため、国税庁の案内でご確認ください</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、地震保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。本記事の前提では課税所得が33％の区分にあるため、控除額に対する所得税の軽減額も23％の区分より大きくなります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で所得税・住民税が軽減されます</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>残業代などで4〜6月の給与が多い場合：健康保険の標準報酬月額は原則として4〜6月の報酬の平均で決まるため、等級が上がり、健康保険料が増えることがあります（上限は139万円、厚生年金は上限の65万円のまま）</li>
            <li>賞与が年573万円を超える場合：健康保険の標準賞与額は年度の累計573万円が上限のため、超えた部分には健康保険料・子ども・子育て支援金がかかりません</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収1200万円・1000万円の手取り：<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取りはいくら？</Link></li>
            <li>年収1500万円に届くためのスキル・役職：<Link href="/salary/1500man/" className="text-blue-600 hover:underline">年収1500万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>高年収の企業の一覧：<Link href="/salary/company-ranking/" className="text-blue-600 hover:underline">IT企業の平均年収ランキング</Link></li>
            <li>賞与の平均額（公的統計）：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均はいくら？</Link></li>
            <li>収入と所得の違い・源泉徴収票の見方：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link></li>
          </ul>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月8日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>日本年金機構「厚生年金保険の保険料（標準報酬月額・標準賞与額）」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>総務省「個人住民税」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1200万円の手取りはいくら？", href: "/knowledge/take-home-1200man/" },
              { name: "年収1000万円の手取りはいくら？", href: "/knowledge/take-home-1000man/" },
              { name: "年収1500万円のエンジニアに必要なスキル・役職", href: "/salary/1500man/" },
              { name: "ボーナスの平均はいくら？", href: "/knowledge/bonus-average/" },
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
