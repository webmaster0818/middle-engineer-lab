import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1800万円の手取りは約1,161万〜1,188万円｜所得税33％・社会保険料の上限・手取りが下がる境目を当サイトが計算【2026年】";
const DESCRIPTION =
  "年収1800万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約1,161万〜1,188万円です。所得税33％の区分、健康保険・厚生年金の上限、年収1,626万円前後で手取りが下がる境目も掲載しています。";
const URL = "/knowledge/take-home-1800man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収1800万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収1500万円〜2000万円との比較" },
  { id: "boundary", label: "健康保険の等級が上がる年収で手取りが下がる境目" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1800万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約1,161万〜1,188万円（手取り率64.5〜66.0％）です。40歳未満で賞与なしの場合は1,187万9,340円、40歳以上で賞与なしの場合は1,180万3,232円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収1800万円の月の手取りはいくらですか？",
    a: "賞与なし（月150万円）で40歳未満の場合、年間の手取りを12で割ると月約99.0万円です。毎月の給与から天引きされる社会保険料は13万7,030円（40歳以上は14万8,289円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収1800万円の所得税の税率は何％ですか？",
    a: "本記事の前提（40歳未満・賞与なし）では、課税所得は1,378万5,000円で、所得税の速算表の33％の区分（900万円以上1,800万円未満）に当たります（国税庁 No.2260）。33％がかかるのは課税所得のうち900万円を超えた478万5,000円の部分です。「年収1800万円」と「課税所得1,800万円」は別のもので、当サイトの計算では40％の区分に入るのは年収約2,223万6,000円（40歳以上は約2,237万2,000円）からでした。",
  },
  {
    q: "年収1800万円だと社会保険料は上限に達しますか？",
    a: "賞与なし（月150万円）の場合、健康保険の標準報酬月額は上限の139万円（50等級）、厚生年金の標準報酬月額も上限の65万円で、どちらも頭打ちです。健康保険は報酬月額135万5,000円以上、つまり賞与なしでは年収1,626万円以上で上限になります。このため、年収1700万円から1800万円に増えても社会保険料は雇用保険料の5,004円しか増えませんでした（当サイト算出）。",
  },
  {
    q: "年収1800万円で賞与があると手取りは変わりますか？",
    a: "当サイトの計算では、月150万円×12か月の場合のほうが、月給110万円×12か月＋賞与240万円×2回の場合より手取りが年18万8,580円多くなりました（40歳未満。40歳以上では年19万3,900円）。賞与には1回150万円まで厚生年金保険料がかかるため厚生年金保険料が年27万4,500円増え、健康保険料も年5万9,100円増えるためです。",
  },
  {
    q: "年収1800万円で配偶者控除は使えますか？",
    a: "給与収入だけで年収1800万円の場合、合計所得金額（給与所得）は1,605万円で、配偶者控除・配偶者特別控除を受けられる本人の合計所得金額1,000万円以下の条件を超えるため、使えません（国税庁 No.1191）。23歳未満の扶養親族がいる場合などは所得金額調整控除（上限15万円）を受けられ、当サイトの計算では手取りが年6万5,600円増えました。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（prog1800.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["18,000,000", "18,000,000", "18,000,000", "18,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["1,390,000（上限）", "1,390,000（上限）", "1,090,000", "1,090,000"] },
  { label: "標準報酬月額（厚生年金・上限65万円）", v: ["650,000", "650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["821,484", "956,592", "880,584", "1,025,412"] },
  { label: "子ども・子育て支援金", v: ["19,176", "19,176", "20,556", "20,556"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "988,200", "988,200"] },
  { label: "雇用保険料", v: ["90,000", "90,000", "90,000", "90,000"] },
  { label: "社会保険料 合計", v: ["1,644,360", "1,779,468", "1,979,340", "2,124,168"], strong: true },
  { label: "給与所得（年収－給与所得控除195万円）", v: ["16,050,000", "16,050,000", "16,050,000", "16,050,000"] },
  { label: "所得税の課税所得（基礎控除62万円）", v: ["13,785,000", "13,650,000", "13,450,000", "13,305,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["3,076,300", "3,030,800", "2,963,400", "2,914,500"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["13,975,000", "13,840,000", "13,640,000", "13,495,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["1,400,000", "1,386,500", "1,366,500", "1,352,000"], strong: true },
  { label: "差し引かれる額の合計", v: ["6,120,660", "6,196,768", "6,309,240", "6,390,668"] },
  { label: "手取り（年間）", v: ["11,879,340", "11,803,232", "11,690,760", "11,609,332"], strong: true },
  { label: "手取り率", v: ["66.0％", "65.6％", "64.9％", "64.5％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約989,900", "約983,600", "約974,200", "約967,400"] },
];

// 列：1500万／1600万／1700万／1800万／1900万／2000万（いずれも賞与なし）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険）", v: ["1,270,000", "1,330,000", "1,390,000（上限）", "1,390,000（上限）", "1,390,000（上限）", "1,390,000（上限）"] },
  { label: "給与所得", v: ["13,050,000", "14,050,000", "15,050,000", "16,050,000", "17,050,000", "18,050,000"] },
  { label: "社会保険料 40歳未満", v: ["1,556,784", "1,598,076", "1,639,356", "1,644,360", "1,649,364", "1,654,356"] },
  { label: "所得税の課税所得 40歳未満", v: ["10,873,000", "11,831,000", "12,790,000", "13,785,000", "14,780,000", "15,775,000"] },
  { label: "所得税 40歳未満", v: ["2,095,100", "2,417,900", "2,741,000", "3,076,300", "3,411,500", "3,746,800"] },
  { label: "住民税 40歳未満", v: ["1,108,700", "1,204,500", "1,300,500", "1,400,000", "1,499,500", "1,599,000"] },
  { label: "手取り 40歳未満", v: ["10,239,416（68.3％）", "10,779,524（67.4％）", "11,319,144（66.6％）", "11,879,340（66.0％）", "12,439,636（65.5％）", "12,999,844（65.0％）"], strong: true },
  { label: "100万円前の年収からの手取りの増加 40歳未満", v: ["—", "+540,108", "+539,620", "+560,196", "+560,296", "+560,208"] },
  { label: "社会保険料 40歳以上", v: ["1,680,228", "1,727,352", "1,774,464", "1,779,468", "1,784,472", "1,789,464"] },
  { label: "所得税 40歳以上", v: ["2,053,400", "2,374,400", "2,695,500", "3,030,800", "3,366,000", "3,701,300"] },
  { label: "住民税 40歳以上", v: ["1,096,300", "1,191,600", "1,287,000", "1,386,500", "1,486,000", "1,585,500"] },
  { label: "手取り 40歳以上", v: ["10,170,072（67.8％）", "10,706,648（66.9％）", "11,243,036（66.1％）", "11,803,232（65.6％）", "12,363,528（65.1％）", "12,923,736（64.6％）"], strong: true },
];

// 健康保険の等級が上がる前後の手取り（賞与なし）
const boundaryRows: { label: string; v: string[] }[] = [
  { label: "年収1,553万円 → 1,554万円（127万円 → 133万円）", v: ["10,536,364 → 10,521,528（−14,836）", "10,466,720 → 10,449,052（−17,668）"] },
  { label: "直前の手取りを上回る年収", v: ["約1,556万7,000円", "約1,557万2,000円"] },
  { label: "年収1,625万円 → 1,626万円（133万円 → 139万円）", v: ["10,919,376 → 10,904,540（−14,836）", "10,846,600 → 10,828,332（−18,268）"] },
  { label: "直前の手取りを上回る年収", v: ["約1,628万7,000円", "約1,629万3,000円"] },
];

// 差し引かれる額の内訳（40歳未満・賞与なし、年収に対する割合）
const breakdownRows: { label: string; v: string[] }[] = [
  { label: "社会保険料", v: ["1,556,784（10.4％）", "1,644,360（9.1％）", "1,654,356（8.3％）"] },
  { label: "所得税", v: ["2,095,100（14.0％）", "3,076,300（17.1％）", "3,746,800（18.7％）"] },
  { label: "住民税", v: ["1,108,700（7.4％）", "1,400,000（7.8％）", "1,599,000（8.0％）"] },
  { label: "合計", v: ["4,760,584（31.7％）", "6,120,660（34.0％）", "7,000,156（35.0％）"] },
  { label: "手取り率", v: ["68.3％", "66.0％", "65.0％"] },
];

export default function TakeHome1800manPage() {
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
          { name: "年収1800万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収1800万円の手取りは約1,161万〜1,188万円｜所得税33％・社会保険料の上限・手取りが下がる境目を当サイトが計算
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1800万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収1800万円の手取りは年間約1,161万〜1,188万円（手取り率64.5〜66.0％）です（当サイト算出）。月あたりに直すと約96.7万〜99.0万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月150万円×12か月）：手取り1,187万9,340円。差し引かれる額612万660円のうち、所得税が307万6,300円で約半分を占めます</li>
              <li>・所得税は33％の区分（課税所得900万円以上1,800万円未満）です。課税所得は1,378万5,000円で、40％の区分に入るのは年収約2,224万円からです</li>
              <li>・健康保険（上限139万円）・厚生年金（上限65万円）・給与所得控除（上限195万円）はすべて上限に達しており、年収1700万円から100万円増えた分の手取りの増加は56万196円でした</li>
              <li>・賞与あり（月給110万円×12か月＋賞与240万円×2回）では、手取りは1,169万760円（年約18.9万円少ない）になります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、転職先を比べるときや生活設計を考えるときには手取り額の確認が欠かせません。年収1800万円は、所得税の33％の区分にあり、健康保険・厚生年金の標準報酬月額と給与所得控除がいずれも上限に達している水準です。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・東京都主税局が公表している2026年12月時点の料率と税制を使い、年収1800万円の手取り額と、その前後の年収での手取りの増え方を当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>・<Link href="/knowledge/take-home-2000man/" className="text-blue-600 hover:underline">年収2000万円の手取り</Link>もあわせてご覧ください。この年収帯に届くための職種・役職については、<Link href="/salary/1500man/" className="text-blue-600 hover:underline">年収1500万円のエンジニア</Link>・<Link href="/salary/2000man/" className="text-blue-600 hover:underline">年収2000万円のエンジニア</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表・標準報酬月額と標準賞与額",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260・No.1191・No.1411・No.1900",
            "地方税法 第314条の2（e-Gov法令検索）",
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
                <tr><td className={td}>収入</td><td className={td}>給与収入のみ（副業・不動産・株式などの所得なし）、勤務先は1か所</td></tr>
                <tr><td className={td}>住所・健康保険</td><td className={td}>東京都特別区（23区）に住み、全国健康保険協会（協会けんぽ）東京支部に加入</td></tr>
                <tr><td className={td}>家族構成</td><td className={td}>独身・扶養する家族なし</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月150万円×12か月<br />賞与あり：月給110万円×12か月＋賞与240万円×2回（賞与計480万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したもので、<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>と同じです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。本記事では、2026年の年収1800万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。そのため、2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月25日に公式サイトで確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。年収1800万円では、表のうち上限に関する項目（健康保険の50等級、厚生年金の65万円、給与所得控除の195万円）と所得税の33％の区分が結果に大きく関係します。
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
                <tr><td className={td}>子ども・子育て支援金率</td><td className={td}>0.23％</td><td className={td}>同上</td></tr>
                <tr><td className={td}>厚生年金保険料率</td><td className={td}>18.3％</td><td className={td}>日本年金機構 厚生年金保険料額表</td></tr>
                <tr><td className={td}>標準報酬月額の等級（健康保険・本記事で使うもの）</td><td className={td}>報酬月額105万5,000〜111万5,000円未満：109万円（45等級）、123万5,000〜129万5,000円未満：127万円（48等級）、129万5,000〜135万5,000円未満：133万円（49等級）、135万5,000円以上：139万円（50等級・上限）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準報酬月額（厚生年金）</td><td className={td}>報酬月額63万5,000円以上はすべて65万円（上限）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>標準賞与額の上限</td><td className={td}>賞与の1,000円未満を切り捨てた額。健康保険・介護保険・子ども・子育て支援金は年度（4月1日〜翌年3月31日）の累計で573万円、厚生年金は支給1回につき150万円が上限</td><td className={td}>協会けんぽ 保険料額表の注記／日本年金機構</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額655万円超2,350万円以下：62万円。2,350万円を超えると48万円・32万円・16万円・0円と段階的に減ります</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得900万円以上1,800万円未満：33％（控除額153万6,000円）、1,800万円以上4,000万円未満：40％（控除額279万6,000円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>前年の合計所得金額2,400万円以下：43万円（給与収入2,595万円超で逓減）</td><td className={td}>地方税法 第314条の2第2項／東京都主税局</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税1,000円</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合は算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除・給与所得控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199・No.1410）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            年収1800万円の給与所得（合計所得金額）は1,605万円で、所得税の基礎控除が62万円となる「655万円超2,350万円以下」の範囲の中ほどにあります。当サイトの計算では、所得税の基礎控除が減り始めるのは給与収入2,545万円超（給与所得2,350万円超）で、年収1800万円とは700万円以上の開きがあります。住民税の基礎控除43万円も、東京都主税局が示す給与収入2,595万円以下の範囲内です。被保険者負担分に1円未満の端数がある場合は、50銭以下を切り捨て、50銭を超える場合は切り上げています（協会けんぽ 保険料額表の注記）。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1800万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月25日、Pythonで計算）。賞与なしは月150万円×12か月、賞与ありは月給110万円×12か月＋賞与240万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月150万円は健康保険では「135万5,000円以上」の139万円（50等級・上限）、月給110万円は「105万5,000円以上111万5,000円未満」の109万円（45等級）です。厚生年金はどちらも上限の65万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額（健康保険は年度累計573万円まで、厚生年金は1回150万円まで）に同じ料率を掛けます。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収1800万円から給与所得控除の上限195万円を引き、給与所得1,605万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税62万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の33％の区分（控除額153万6,000円）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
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
                <tr><td className={td}>月150万円 40歳未満</td><td className={tdr}>68,457</td><td className={tdr}>1,598</td><td className={tdr}>59,475</td><td className={tdr}>7,500</td><td className={tdr}>137,030</td></tr>
                <tr><td className={td}>月150万円 40歳以上</td><td className={tdr}>79,716</td><td className={tdr}>1,598</td><td className={tdr}>59,475</td><td className={tdr}>7,500</td><td className={tdr}>148,289</td></tr>
                <tr><td className={td}>月給110万円 40歳未満</td><td className={tdr}>53,682</td><td className={tdr}>1,253</td><td className={tdr}>59,475</td><td className={tdr}>5,500</td><td className={tdr}>119,910</td></tr>
                <tr><td className={td}>月給110万円 40歳以上</td><td className={tdr}>62,511</td><td className={tdr}>1,253</td><td className={tdr}>59,475</td><td className={tdr}>5,500</td><td className={tdr}>128,739</td></tr>
                <tr><td className={td}>賞与240万円 40歳未満</td><td className={tdr}>118,200</td><td className={tdr}>2,760</td><td className={tdr}>137,250</td><td className={tdr}>12,000</td><td className={tdr}>270,210</td></tr>
                <tr><td className={td}>賞与240万円 40歳以上</td><td className={tdr}>137,640</td><td className={tdr}>2,760</td><td className={tdr}>137,250</td><td className={tdr}>12,000</td><td className={tdr}>289,650</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額139万円・109万円の「折半額」の欄（139万円：68,457.5円・介護含む79,716.5円・支援金1,598.5円、109万円：53,682.5円・介護含む62,511.5円・支援金1,253.5円）から、給与から控除するときの端数処理（50銭以下切り捨て）を行った額です。厚生年金は標準報酬月額65万円の折半額59,475円です。賞与240万円の厚生年金保険料は、上限の標準賞与額150万円に対する額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表によって決まり、年末調整で年税額との差が精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1500万円〜2000万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の手取りを年収100万円刻みで計算しました（単位：円）。厚生年金の標準報酬月額はいずれも上限の65万円、給与所得控除はいずれも上限の195万円、所得税はいずれも33％の区分です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収1500万円</th>
                  <th className={thr}>年収1600万円</th>
                  <th className={thr}>年収1700万円</th>
                  <th className={thr}>年収1800万円</th>
                  <th className={thr}>年収1900万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。かっこ内は手取り率です。割り切れない月額は12か月目で合計を調整しています。年収1500万円・2000万円の値は<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>・<Link href="/knowledge/take-home-2000man/" className="text-blue-600 hover:underline">年収2000万円の手取り</Link>の表と同じです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収1600万円から1700万円に100万円増えたときの手取りの増加は53万9,620円（増えた額の54.0％）でしたが、1700万円から1800万円では56万196円（56.0％）に増えました。1600万円（月133万3,333円）は健康保険の標準報酬月額が133万円（49等級）、1700万円（月141万6,666円）は上限の139万円（50等級）で、この間に健康保険料と子ども・子育て支援金が年3万6,288円増えたためです。年収1700万円以上では健康保険・厚生年金とも上限に達しているため、100万円の増加に対して社会保険料は雇用保険料の約5,000円しか増えず、増えた分には主に所得税33％（復興特別所得税を含めて33.693％）と住民税10％がかかります。この結果、1700万円から2000万円までは100万円ごとに約56万円ずつ手取りが増えました。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">健康保険の等級が上がる年収で手取りが下がる境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険の標準報酬月額は報酬月額の範囲ごとに決まるため、月給が等級の境目を超えると保険料が一段上がります。当サイトが同じプログラムで年収を1万円刻みに変えて計算したところ、賞与なしの場合、年収1500万円から2000万円の間で、年収が1万円増えると手取りが減る点が2か所ありました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年収の変化（健康保険の標準報酬月額）</th>
                  <th className={thr}>40歳未満</th>
                  <th className={thr}>40歳以上</th>
                </tr>
              </thead>
              <tbody>
                {boundaryRows.map((r, idx) => (
                  <tr key={idx}>
                    <td className={td}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（賞与なし、年収÷12を毎月支給）。「直前の手取りを上回る年収」は、年収を1,000円刻みで増やし、境目の直前（1,553万円・1,625万円）の手取りを初めて上回った年収です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            年収1,626万円では月額が135万5,000円となり、健康保険の標準報酬月額が133万円から上限の139万円に上がります。40歳未満の場合、健康保険料が年3万5,460円、子ども・子育て支援金が年828円増え、年収の増加1万円と税の減少分を差し引いても手取りは1万4,836円減りました。年収1,625万円の手取りを上回るには年収約1,628万7,000円が必要です。これより上では健康保険料はこれ以上増えないため、年収1800万円の前後には同じような境目はありません。実際の標準報酬月額は、原則として4〜6月に支払われた報酬の平均で決まるため（残業代などを含みます）、年収だけで等級が決まるわけではない点にご留意ください。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">所得税は差し引かれる額の約半分を占めます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの差し引かれる額612万660円のうち、所得税が307万6,300円（50.3％）、社会保険料が164万4,360円（26.9％）、住民税が140万円（22.9％）でした（当サイト算出）。所得税の税率は年収ではなく課税所得で決まり（国税庁 No.2260）、課税所得1,378万5,000円は33％の区分（900万円以上1,800万円未満）に当たります。33％がかかるのは課税所得のうち900万円を超えた478万5,000円の部分だけです（超過累進税率）。当サイトの計算では、同じ前提で40％の区分（課税所得1,800万円以上）に入るのは年収約2,223万6,000円（40歳以上は約2,237万2,000円）からで、年収1800万円とは400万円以上の開きがあります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">社会保険料の割合は下がり、所得税の割合が上がります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの手取り率は、年収1500万円で68.3％、1800万円で66.0％、2000万円で65.0％でした。差し引かれる額を年収に対する割合で見ると、次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（40歳未満・賞与なし）</th>
                  <th className={thr}>年収1500万円</th>
                  <th className={thr}>年収1800万円</th>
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
            年収1500万円から1800万円への300万円の増加の内訳は、社会保険料の増加が8万7,576円（2.9％）、所得税の増加が98万1,200円（32.7％）、住民税の増加が29万1,300円（9.7％）、手取りの増加が163万9,924円（54.7％）でした。社会保険料が上限で一定に近づく一方、給与所得控除も上限の195万円で一定のため、年収の増加分はほぼそのまま課税所得に加わります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賞与ありでは健康保険料も増え、手取りは年18万8,580円少なくなりました</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満の場合、賞与なし（月150万円×12か月）の手取りは1,187万9,340円、賞与あり（月給110万円×12か月＋賞与240万円×2回）は1,169万760円で、賞与なしのほうが年18万8,580円多くなりました（40歳以上では19万3,900円）。賞与ありの場合は、毎月の厚生年金保険料5万9,475円に加えて賞与1回につき13万7,250円（標準賞与額の上限150万円に対する額）がかかり、年間の厚生年金保険料が27万4,500円多くなります。また、健康保険料も賞与ありのほうが年5万9,100円多くなりました。賞与なしでは月150万円でも標準報酬月額は上限の139万円（139万円×12か月＝1,668万円）にとどまる一方、賞与ありでは109万円×12か月＋480万円＝1,788万円に保険料がかかるためです。年収1500万円の比較（<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>）では賞与ありのほうが健康保険料は少なくなっており、年収1800万円では向きが逆になります。社会保険料全体の差33万4,980円から、社会保険料控除が増える分の所得税（11万2,900円）・住民税（3万3,500円）の減少を差し引いた額が手取りの差です。賞与ありの場合は厚生年金の年金額の計算の基礎となる額も多くなります。賞与の配分は勤務先の給与制度で決まるもので、従業員が選べるものではない点にもご留意ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。健康保険の標準報酬月額は、協会けんぽ東京支部の令和8年度保険料額表の等級（報酬月額の下限と標準報酬月額）を入力して判定しています。所得税の税率の区分と基礎控除は、年収約1,312万〜2,545万円の範囲に当てはまるものだけを書いています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

# 協会けんぽ東京支部 令和8年度保険料額表（健康保険の標準報酬月額、千円）。LOWS は各等級の報酬月額の下限
STD = [58, 68, 78, 88, 98, 104, 110, 118, 126, 134, 142, 150, 160, 170, 180, 190, 200, 220, 240, 260,
       280, 300, 320, 340, 360, 380, 410, 440, 470, 500, 530, 560, 590, 620, 650, 680, 710, 750, 790, 830,
       880, 930, 980, 1030, 1090, 1150, 1210, 1270, 1330, 1390]
LOWS = [0, 63, 73, 83, 93, 101, 107, 114, 122, 130, 138, 146, 155, 165, 175, 185, 195, 210, 230, 250,
        270, 290, 310, 330, 350, 370, 395, 425, 455, 485, 515, 545, 575, 605, 635, 665, 695, 730, 770, 810,
        855, 905, 955, 1005, 1055, 1115, 1175, 1235, 1295, 1355]

def std_health(monthly):  # 報酬月額135万5,000円以上は139万円（50等級・上限）
    return max(s for s, low in zip(STD, LOWS) if monthly >= low * 1000) * 1000

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def calc(gross, age40, monthly=None, bonuses=()):  # 所得税33％・40％の区分と基礎控除62万円を前提とした年収約1,312万〜2,545万円用
    monthly = monthly or gross // 12
    pays = [monthly] * 12 if bonuses else [monthly] * 11 + [gross - monthly * 11]
    std = std_health(monthly)
    hr = HEALTH + (CARE if age40 else 0)
    health = half(D(std) * hr / 2) * 12
    child = half(D(std) * CHILD / 2) * 12
    pension = half(D(min(std, 650000)) * PENSION / 2) * 12   # 厚生年金の上限65万円
    employ = sum(half(D(p) * EMPLOY) for p in pays)
    for b in bonuses:
        sb = b // 1000 * 1000             # 標準賞与額（健保は年度累計573万円・厚年は1回150万円が上限）
        health += half(D(sb) * hr / 2)
        child += half(D(sb) * CHILD / 2)
        pension += half(D(min(sb, 1500000)) * PENSION / 2)
        employ += half(D(b) * EMPLOY)
    social = health + child + pension + employ
    kyuyo = gross - 1950000                # 給与所得控除の上限195万円（収入850万円超）
    kiso = 620000                          # 令和8年分：合計所得金額655万円超2,350万円以下
    taxable = (kyuyo - social - kiso) // 1000 * 1000
    if taxable < 18000000:
        base = int(taxable * D("0.33")) - 1536000
    else:
        base = int(taxable * D("0.40")) - 2796000
    income_tax = int(base * D("1.021")) // 100 * 100
    r_taxable = (kyuyo - social - 430000) // 1000 * 1000
    resident = ((int(r_taxable * D("0.06")) - 1500) // 100 * 100
                + (int(r_taxable * D("0.04")) - 1000) // 100 * 100 + 5000)
    take = gross - social - income_tax - resident
    return [gross, std, health, child, pension, employ, social, kyuyo,
            taxable, income_tax, r_taxable, resident, take]

cases = [("1800万円 賞与なし", 18000000, None, ()),
         ("1800万円 賞与あり", 18000000, 1100000, (2400000, 2400000))]
for g in (16000000, 17000000, 19000000, 20000000):
    cases.append((f"{g // 10000}万円 賞与なし", g, None, ()))
for name, g, m, b in cases:
    for age40 in (False, True):
        r = calc(g, age40, m, b)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")

# 健康保険の等級が上がる年収の前後（1万円刻み）
for age40 in (False, True):
    for g in (15530000, 15540000, 16250000, 16260000):
        print("境目", "40歳以上" if age40 else "40歳未満", g, calc(g, age40)[1], calc(g, age40)[-1])

# 境目の直前の手取りを上回る最小の年収（1,000円刻み）
for age40 in (False, True):
    for before, after in ((15530000, 15540000), (16250000, 16260000)):
        base = calc(before, age40)[-1]
        g = after
        while calc(g, age40)[-1] <= base:
            g += 1000
        print("回復", "40歳以上" if age40 else "40歳未満", before, g, calc(g, age40)[-1])`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月25日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`1800万円 賞与なし 40歳未満 [18000000, 1390000, 821484, 19176, 713700, 90000, 1644360, 16050000, 13785000, 3076300, 13975000, 1400000, 11879340] 66.0%
1800万円 賞与なし 40歳以上 [18000000, 1390000, 956592, 19176, 713700, 90000, 1779468, 16050000, 13650000, 3030800, 13840000, 1386500, 11803232] 65.6%
1800万円 賞与あり 40歳未満 [18000000, 1090000, 880584, 20556, 988200, 90000, 1979340, 16050000, 13450000, 2963400, 13640000, 1366500, 11690760] 64.9%
1800万円 賞与あり 40歳以上 [18000000, 1090000, 1025412, 20556, 988200, 90000, 2124168, 16050000, 13305000, 2914500, 13495000, 1352000, 11609332] 64.5%
1600万円 賞与なし 40歳未満 [16000000, 1330000, 786024, 18348, 713700, 80004, 1598076, 14050000, 11831000, 2417900, 12021000, 1204500, 10779524] 67.4%
1600万円 賞与なし 40歳以上 [16000000, 1330000, 915300, 18348, 713700, 80004, 1727352, 14050000, 11702000, 2374400, 11892000, 1191600, 10706648] 66.9%
1700万円 賞与なし 40歳未満 [17000000, 1390000, 821484, 19176, 713700, 84996, 1639356, 15050000, 12790000, 2741000, 12980000, 1300500, 11319144] 66.6%
1700万円 賞与なし 40歳以上 [17000000, 1390000, 956592, 19176, 713700, 84996, 1774464, 15050000, 12655000, 2695500, 12845000, 1287000, 11243036] 66.1%
1900万円 賞与なし 40歳未満 [19000000, 1390000, 821484, 19176, 713700, 95004, 1649364, 17050000, 14780000, 3411500, 14970000, 1499500, 12439636] 65.5%
1900万円 賞与なし 40歳以上 [19000000, 1390000, 956592, 19176, 713700, 95004, 1784472, 17050000, 14645000, 3366000, 14835000, 1486000, 12363528] 65.1%
2000万円 賞与なし 40歳未満 [20000000, 1390000, 821484, 19176, 713700, 99996, 1654356, 18050000, 15775000, 3746800, 15965000, 1599000, 12999844] 65.0%
2000万円 賞与なし 40歳以上 [20000000, 1390000, 956592, 19176, 713700, 99996, 1789464, 18050000, 15640000, 3701300, 15830000, 1585500, 12923736] 64.6%
境目 40歳未満 15530000 1270000 10536364
境目 40歳未満 15540000 1330000 10521528
境目 40歳未満 16250000 1330000 10919376
境目 40歳未満 16260000 1390000 10904540
境目 40歳以上 15530000 1270000 10466720
境目 40歳以上 15540000 1330000 10449052
境目 40歳以上 16250000 1330000 10846600
境目 40歳以上 16260000 1390000 10828332
回復 40歳未満 15530000 15567000 10536596
回復 40歳未満 16250000 16287000 10919608
回復 40歳以上 15530000 15572000 10466896
回復 40歳以上 16250000 16293000 10846764`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険の標準報酬月額、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、いずれも合計課税所得金額が200万円を超え算式による額が2,500円を下回るため、最低額の2,500円としています。年収1500万円・2000万円の手取りは、同じ計算で<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>・<Link href="/knowledge/take-home-2000man/" className="text-blue-600 hover:underline">年収2000万円の手取り</Link>の表の値（1,023万9,416円・1,299万9,844円など）と一致することを確認しています。40％の区分に入る年収（約2,223万6,000円・約2,237万2,000円）は、同じ calc 関数に年収を1,000円刻みで与えて求めました。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>23歳未満の扶養親族がいる場合など：給与収入850万円超の人には所得金額調整控除（{"{給与等の収入金額（1,000万円超の場合は1,000万円）－850万円}"}×10％、最大15万円）があり、年末調整で適用できます（国税庁 No.1411）。当サイトの計算では、年収1800万円でこの控除15万円を適用すると、所得税が5万600円、住民税が1万5,000円減り、手取りは年6万5,600円増えました（40歳未満・40歳以上とも）</li>
            <li>配偶者を扶養している場合：本人の合計所得金額が1,000万円を超えると配偶者控除・配偶者特別控除は受けられません（国税庁 No.1191）。年収1800万円（給与所得1,605万円）では、配偶者の扶養によって所得税・住民税は変わりません</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。本記事の前提では課税所得が33％の区分にあるため、控除額に対して所得税（復興特別所得税を含めて約33.7％）と住民税（10％）が軽減されます。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。また、同じ年の前職の給与と合わせて給与の年間収入金額が2,000万円を超えると、年末調整の対象外となり確定申告が必要です（国税庁 No.1900）</li>
            <li>2027年9月以降：厚生労働省によると、厚生年金の標準報酬月額の上限は2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられ、賃金などが月75万円以上の方の保険料（本人負担分）は月9,100円増えると説明されています。月150万円の方はいずれの時点でも上限に当たります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収1500万円・2000万円の手取り：<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-2000man/" className="text-blue-600 hover:underline">年収2000万円の手取りはいくら？</Link></li>
            <li>この年収帯に届くためのスキル・役職：<Link href="/salary/1500man/" className="text-blue-600 hover:underline">年収1500万円のエンジニア</Link>・<Link href="/salary/2000man/" className="text-blue-600 hover:underline">年収2000万円のエンジニア</Link></li>
            <li>高年収の企業の一覧：<Link href="/salary/company-ranking/" className="text-blue-600 hover:underline">IT企業の平均年収ランキング</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>日本年金機構「厚生年金保険の保険料（標準報酬月額・標準賞与額）」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁 タックスアンサー No.1191 配偶者控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>国税庁 タックスアンサー No.1900 給与所得者で確定申告が必要な人：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm</a></li>
            <li>e-Gov法令検索「地方税法」第314条の2（所得控除）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1500万円の手取りはいくら？", href: "/knowledge/take-home-1500man/" },
              { name: "年収2000万円の手取りはいくら？", href: "/knowledge/take-home-2000man/" },
              { name: "年収1500万円のエンジニア", href: "/salary/1500man/" },
              { name: "年収2000万円のエンジニア", href: "/salary/2000man/" },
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
