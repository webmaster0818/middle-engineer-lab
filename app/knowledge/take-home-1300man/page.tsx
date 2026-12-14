import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1300万円の手取りはいくら？所得税33％の境目・賞与の有無・子の扶養で当サイトが試算（東京都・協会けんぽ）【2026年】";
const DESCRIPTION =
  "年収1300万円の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。東京都・独身の場合は約893万〜918万円です。所得税33％の境目、賞与・40歳以上・子の扶養による差、1200万・1500万円との比較を掲載しています。";
const URL = "/knowledge/take-home-1300man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収1300万円の手取り（賞与の有無・年齢別）" },
  { id: "dependents", label: "子どもを扶養している場合の手取り" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収1200万円・1400万円・1500万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1300万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約893万〜918万円（手取り率68.7〜70.6％）です。40歳未満で賞与なしの場合は917万9,276円、40歳以上で賞与なしの場合は910万8,828円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、加入している健康保険や各種控除によって金額は変わります。",
  },
  {
    q: "年収1300万円の月の手取りはいくらですか？",
    a: "賞与なし（月108万3,333円）で40歳未満の場合、年間の手取りを12で割ると月約76.5万円です。毎月の給与から天引きされる社会保険料は11万9,827円（40歳以上は12万8,656円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、月ごとの実際の手取り額は一定ではありません。",
  },
  {
    q: "年収1300万円の所得税の税率は何％ですか？",
    a: "本記事の前提（40歳未満・賞与なし）では、課税所得は899万2,000円で、所得税の速算表の23％の区分（695万円以上900万円未満）に当たります（国税庁 No.2260）。33％の区分の下限まで8,000円しかなく、当サイトが年収を1万円刻みで計算したところ、40歳未満は年収1,301万円、40歳以上は年収1,312万円から課税所得が900万円以上となりました。33％がかかるのは900万円を超えた部分だけです。",
  },
  {
    q: "賞与がある場合とない場合で、手取りは変わりますか？",
    a: "当サイトの計算では、月108万3,333円×12か月の場合のほうが、月給80万円×12か月＋賞与170万円×2回の場合より手取りが年17万5,716円多くなりました（40歳未満。40歳以上では年17万4,696円）。厚生年金の標準報酬月額は65万円が上限で、賞与なしでは厚生年金保険料が年71万3,700円で頭打ちになる一方、賞与ありでは賞与1回につき150万円まで保険料がかかり年98万8,200円になるためです。",
  },
  {
    q: "年収1300万円で配偶者や子どもを扶養すると、手取りは増えますか？",
    a: "配偶者控除と配偶者特別控除は、納税者本人の合計所得金額が1,000万円を超えると受けられません（国税庁 No.1191）。年収1300万円の給与所得は1,105万円のため、収入のない配偶者を扶養していても本記事の計算では手取りは変わりません。一方、23歳未満の子どもを扶養している場合は所得金額調整控除（15万円）があり、16歳以上の子どもには扶養控除も加わります。当サイトの計算では、子ども1人の場合の手取りの増加は年5万200円〜24万3,200円でした（子どもの年齢による）。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果、2026年12月15日）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["13,000,000", "13,000,000", "13,000,000", "13,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["1,090,000", "1,090,000", "790,000", "790,000"] },
  { label: "標準報酬月額（厚生年金・上限65万円）", v: ["650,000", "650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["644,184", "750,132", "634,334", "738,662"] },
  { label: "子ども・子育て支援金", v: ["15,036", "15,036", "14,806", "14,806"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "988,200", "988,200"] },
  { label: "雇用保険料", v: ["65,004", "65,004", "65,000", "65,000"] },
  { label: "社会保険料 合計", v: ["1,437,924", "1,543,872", "1,702,340", "1,806,668"], strong: true },
  { label: "給与所得（年収－給与所得控除195万円）", v: ["11,050,000", "11,050,000", "11,050,000", "11,050,000"] },
  { label: "所得税の課税所得（基礎控除62万円）", v: ["8,992,000", "8,886,000", "8,727,000", "8,623,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["1,462,200", "1,437,300", "1,400,000", "1,375,500"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["9,182,000", "9,076,000", "8,917,000", "8,813,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["920,600", "910,000", "894,100", "883,700"], strong: true },
  { label: "差し引かれる額の合計", v: ["3,820,724", "3,891,172", "3,996,440", "4,065,868"] },
  { label: "手取り（年間）", v: ["9,179,276", "9,108,828", "9,003,560", "8,934,132"], strong: true },
  { label: "手取り率", v: ["70.6％", "70.1％", "69.3％", "68.7％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約764,900", "約759,100", "約750,300", "約744,500"] },
];

// 列：扶養なし／16歳未満の子1人／16〜18歳の子1人／19〜22歳の子1人（いずれも賞与なし）
const dependentRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "所得金額調整控除", v: ["0", "150,000", "150,000", "150,000"] },
  { label: "扶養控除（所得税）", v: ["0", "0", "380,000", "630,000"] },
  { label: "扶養控除（住民税）", v: ["0", "0", "330,000", "450,000"] },
  { label: "所得税の課税所得 40歳未満", v: ["8,992,000", "8,842,000", "8,462,000", "8,212,000"] },
  { label: "所得税 40歳未満", v: ["1,462,200", "1,427,000", "1,337,700", "1,279,000"] },
  { label: "住民税 40歳未満", v: ["920,600", "905,600", "872,600", "860,600"] },
  { label: "手取り 40歳未満", v: ["9,179,276（70.6％）", "9,229,476（71.0％）", "9,351,776（71.9％）", "9,422,476（72.5％）"], strong: true },
  { label: "手取り 40歳以上", v: ["9,108,828（70.1％）", "9,159,028（70.5％）", "9,281,328（71.4％）", "9,352,028（71.9％）"], strong: true },
  { label: "扶養なしとの差（40歳未満・40歳以上とも）", v: ["－", "＋50,200", "＋172,500", "＋243,200"] },
];

// 列：1200万／1300万／1400万／1500万（いずれも賞与なし）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険）", v: ["980,000", "1,090,000", "1,150,000", "1,270,000"] },
  { label: "給与所得", v: ["10,050,000", "11,050,000", "12,050,000", "13,050,000"] },
  { label: "社会保険料 40歳未満", v: ["1,366,404", "1,437,924", "1,479,204", "1,556,784"] },
  { label: "所得税の課税所得 40歳未満", v: ["8,063,000", "8,992,000", "9,950,000", "10,873,000"] },
  { label: "所得税の税率の区分 40歳未満", v: ["23％", "23％", "33％", "33％"] },
  { label: "所得税 40歳未満", v: ["1,244,000", "1,462,200", "1,784,100", "2,095,100"] },
  { label: "住民税 40歳未満", v: ["827,700", "920,600", "1,016,500", "1,108,700"] },
  { label: "手取り 40歳未満", v: ["8,561,896（71.3％）", "9,179,276（70.6％）", "9,720,196（69.4％）", "10,239,416（68.3％）"], strong: true },
  { label: "社会保険料 40歳以上", v: ["1,461,660", "1,543,872", "1,590,984", "1,680,228"] },
  { label: "所得税 40歳以上", v: ["1,221,700", "1,437,300", "1,746,700", "2,053,400"] },
  { label: "住民税 40歳以上", v: ["818,200", "910,000", "1,005,300", "1,096,300"] },
  { label: "手取り 40歳以上", v: ["8,498,440（70.8％）", "9,108,828（70.1％）", "9,657,016（69.0％）", "10,170,072（67.8％）"], strong: true },
];

export default function TakeHome1300manPage() {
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
          { name: "年収1300万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収1300万円の手取りはいくら？所得税33％の境目・賞与の有無・子の扶養で当サイトが試算（東京都・協会けんぽ）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1300万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収1300万円の手取りは年間約893万〜918万円（手取り率68.7〜70.6％）です（当サイト算出）。月あたりに直すと約74.5万〜76.5万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月108万3,333円×12か月）：手取り917万9,276円。差し引かれる額は社会保険料143.8万円、所得税146.2万円、住民税92.1万円です</li>
              <li>・所得税の課税所得は899万2,000円で、23％の区分の上限（900万円未満）まで8,000円です。当サイトの計算では、年収1,301万円（40歳以上は1,312万円）から33％の区分に入ります</li>
              <li>・賞与あり（月給80万円×12か月＋賞与170万円×2回）では手取りは900万3,560円（年約17.6万円少ない）、16歳以上19歳未満の子どもを1人扶養している場合は935万1,776円（年約17.3万円多い）です。いずれも令和8年度の保険料率と令和8年分の所得税の規定にもとづく目安です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          年収1300万円は、厚生年金保険料と給与所得控除がすでに上限に達し、所得税の課税所得が23％と33％の区分の境目に近づく水準です。わずかな条件の違いで所得税の区分が変わるため、賞与の配分、年齢（介護保険料の有無）、扶養している家族によって手取りがどの程度変わるかを、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局の公表資料（2026年12月15日確認）にもとづき当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>・<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>もあわせてご覧ください。本記事の年収1200万円・1400万円・1500万円の値は、これらの記事の表と同じです。
        </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表・標準報酬月額と標準賞与額",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260・No.1411・No.1180・No.1191",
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
            本記事の金額は、次の条件を置いて計算したものです。住所・健康保険・年齢・家族構成・賞与の配分のいずれかが異なると、手取り額も変わります。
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
                <tr><td className={td}>家族構成</td><td className={td}>基本は独身・扶養する家族なし。別表で、子ども1人（16歳未満／16〜18歳／19〜22歳）を扶養している場合も計算</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：年収÷12（月108万3,333円、12か月目は108万3,337円）<br />賞与あり：月給80万円×12か月＋賞与170万円×2回（賞与計340万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（扶養の別表では所得金額調整控除・扶養控除を追加）。iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は1年間の所得をもとに翌年度に課され、所得の翌年6月から翌々年5月までの給与から天引きされます。本記事では2026年の年収1300万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分から徴収されるため、2026年中に実際に差し引かれた額とは一致しません。住民税の所得控除の額は、東京都主税局が公表している令和8年度分の表の金額が令和9年度分も変わらないものとして計算しています。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月15日に各公式サイトの原本を開き、1200万円・1500万円の記事で使った値から変わっていないことを確認しました。社会保険料は労使折半のため、従業員の負担は料率の半分です。年収1300万円では、所得税の23％と33％の区分の境目、扶養に関する控除が結果に大きく関係します。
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
                <tr><td className={td}>標準報酬月額の等級（健康保険・本記事で使うもの）</td><td className={td}>報酬月額77万〜81万円未満：79万円（39等級）、105万5,000〜111万5,000円未満：109万円（45等級）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準報酬月額（厚生年金）</td><td className={td}>報酬月額63万5,000円以上はすべて65万円（上限）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>標準賞与額の上限</td><td className={td}>賞与の1,000円未満を切り捨てた額。健康保険・介護保険・子ども・子育て支援金は年度の累計で573万円、厚生年金は支給1回につき150万円が上限</td><td className={td}>協会けんぽ 保険料額表の注記／日本年金機構 標準報酬月額・標準賞与額とは？</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額655万円超2,350万円以下：62万円（令和7年分は58万円）</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得695万円以上900万円未満：23％（控除額63万6,000円）、900万円以上1,800万円未満：33％（控除額153万6,000円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％（令和9年分以後は防衛特別所得税との組み替えあり。合計税率は変わらないと記載）</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>所得金額調整控除</td><td className={td}>給与収入850万円超で23歳未満の扶養親族がいる場合など：{"{給与収入（1,000万円超は1,000万円）－850万円}"}×10％（最大15万円）</td><td className={td}>国税庁 No.1411／東京都主税局</td></tr>
                <tr><td className={td}>扶養控除</td><td className={td}>所得税：一般の控除対象扶養親族（16歳以上）38万円、特定扶養親族（19歳以上23歳未満）63万円<br />住民税：一般の扶養親族33万円、特定扶養親族45万円</td><td className={td}>国税庁 No.1180／東京都主税局（所得控除額の表）</td></tr>
                <tr><td className={td}>配偶者控除・配偶者特別控除</td><td className={td}>納税者本人の合計所得金額が1,000万円を超える場合は適用なし</td><td className={td}>国税庁 No.1191</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>43万円（合計所得金額2,400万円以下）</td><td className={td}>東京都主税局（所得控除額の表）</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合は算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除・給与所得控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199・No.1410）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分の1円未満の端数は、給与から控除する場合は50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。賞与ありの例では、健康保険の標準賞与額は年340万円で年度の上限573万円の範囲内ですが、厚生年金の標準賞与額は1回150万円が上限のため、賞与170万円のうち20万円には厚生年金保険料がかかりません。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1300万円の手取り（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            独身・扶養なしの場合について、賞与の有無と年齢の4つの組み合わせで計算した結果です（単位：円）。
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月15日、Pythonで計算）。賞与なしは年収÷12を毎月支給、賞与ありは月給80万円×12か月＋賞与170万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算は次の順に行っています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を協会けんぽの等級表に当てはめます。月108万3,333円は健康保険では「105万5,000円以上111万5,000円未満」の109万円（45等級）、月給80万円は「77万円以上81万円未満」の79万円（39等級）です。厚生年金はどちらも上限の65万円です。</li>
            <li>標準報酬月額に健康保険料率（40歳以上は介護保険料率を加算）・子ども・子育て支援金率・厚生年金保険料率のそれぞれ半分を掛け、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額（厚生年金は1回150万円まで）に同じ料率を掛けます。</li>
            <li>雇用保険料は、等級ではなく実際の給与・賞与の額に1,000分の5を掛けます。</li>
            <li>年収1300万円から給与所得控除の上限195万円を引き、給与所得1,105万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税62万円・住民税43万円）を引き、1,000円未満を切り捨てて課税所得とします。</li>
            <li>所得税は課税所得に応じた速算表の区分で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。本記事の独身の4例はいずれも23％の区分（控除額63万6,000円）です。</li>
            <li>住民税は、区民税6％・都民税4％からそれぞれ調整控除（最低額2,500円の内訳として1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
          </ol>
        </section>

        <section id="dependents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">子どもを扶養している場合の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1300万円の場合、扶養する家族によって使える控除が異なります。配偶者控除と配偶者特別控除は、納税者本人の合計所得金額が1,000万円を超えると受けられません（国税庁 No.1191）。本記事の前提では給与所得が1,105万円のため、収入のない配偶者を扶養していても手取りは独身の場合と同じになります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、子どもを扶養している場合には、本人の所得による制限がない控除を受けられます。23歳未満の扶養親族がいると所得金額調整控除（年収1,000万円以上は一律15万円）が給与所得から差し引かれ、子どもが16歳以上であれば扶養控除も加わります（国税庁 No.1411・No.1180）。所得金額調整控除は住民税の計算にも適用されます（東京都主税局）。賞与なし・子ども1人の場合を計算した結果は次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（賞与なし）</th>
                  <th className={thr}>扶養なし</th>
                  <th className={thr}>16歳未満の子1人</th>
                  <th className={thr}>16〜18歳の子1人</th>
                  <th className={thr}>19〜22歳の子1人</th>
                </tr>
              </thead>
              <tbody>
                {dependentRows.map((r) => (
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。子どもの年齢はその年12月31日時点で、子どもに所得がなく（扶養親族の合計所得金額の要件を満たし）、本人の扶養親族とした場合です。社会保険料は扶養の有無で変わりません（健康保険の被扶養者は保険料がかかりません）。かっこ内は手取り率です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            子ども1人を扶養している場合、手取りは扶養なしより年5万200円〜24万3,200円多くなりました。16歳未満の子どもでは扶養控除はありませんが、所得金額調整控除15万円により所得税が3万5,200円、住民税が1万5,000円少なくなります。19〜22歳の子ども（特定扶養親族）では所得税の扶養控除が63万円と大きく、課税所得は821万2,000円まで下がりました。共働きで夫婦ともに給与収入が850万円を超える場合、所得金額調整控除は同じ子どもについて夫婦それぞれが受けられますが、扶養控除はどちらか一方しか受けられません（国税庁 No.1411・No.1180）。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与・賞与1回あたりの社会保険料</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与明細と照らし合わせやすいよう、支給1回ごとに天引きされる社会保険料を示します（単位：円）。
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
                <tr><td className={td}>月108万3,333円 40歳未満</td><td className={tdr}>53,682</td><td className={tdr}>1,253</td><td className={tdr}>59,475</td><td className={tdr}>5,417</td><td className={tdr}>119,827</td></tr>
                <tr><td className={td}>月108万3,333円 40歳以上</td><td className={tdr}>62,511</td><td className={tdr}>1,253</td><td className={tdr}>59,475</td><td className={tdr}>5,417</td><td className={tdr}>128,656</td></tr>
                <tr><td className={td}>月給80万円 40歳未満</td><td className={tdr}>38,907</td><td className={tdr}>908</td><td className={tdr}>59,475</td><td className={tdr}>4,000</td><td className={tdr}>103,290</td></tr>
                <tr><td className={td}>月給80万円 40歳以上</td><td className={tdr}>45,306</td><td className={tdr}>908</td><td className={tdr}>59,475</td><td className={tdr}>4,000</td><td className={tdr}>109,689</td></tr>
                <tr><td className={td}>賞与170万円 40歳未満</td><td className={tdr}>83,725</td><td className={tdr}>1,955</td><td className={tdr}>137,250</td><td className={tdr}>8,500</td><td className={tdr}>231,430</td></tr>
                <tr><td className={td}>賞与170万円 40歳以上</td><td className={tdr}>97,495</td><td className={tdr}>1,955</td><td className={tdr}>137,250</td><td className={tdr}>8,500</td><td className={tdr}>245,200</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額109万円・79万円の「折半額」の欄（109万円：53,682.5円・介護含む62,511.5円・支援金1,253.5円、79万円：38,907.5円・介護含む45,306.5円・支援金908.5円）から、給与から控除するときの端数処理（50銭以下切り捨て）を行った額です。賞与170万円の厚生年金保険料は、上限の標準賞与額150万円に対する額です。月108万3,333円の雇用保険料は5,416.665円を50銭超切り上げで5,417円としています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表で決まり、年末調整で年税額との差が精算されます。住民税は区市町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1200万円・1400万円・1500万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件（独身・扶養なし）・同じプログラムで、賞与なしの場合の手取りを年収別に並べました（単位：円）。厚生年金の標準報酬月額はいずれも上限の65万円、給与所得控除はいずれも上限の195万円です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収1200万円</th>
                  <th className={thr}>年収1300万円</th>
                  <th className={thr}>年収1400万円</th>
                  <th className={thr}>年収1500万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額は1200万円が100万円、1300万円が108万3,333円、1400万円が116万6,666円、1500万円が125万円（割り切れない場合は12か月目で合計を調整）です。かっこ内は手取り率です。年収1200万円・1300万円の値は<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>の比較表と、年収1200万円・1400万円・1500万円の値は<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>の比較表と一致することを確認しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収1200万円から1300万円に100万円増えると手取りは61万7,380円（増えた額の61.7％）増えましたが、1300万円から1400万円では54万920円（54.1％）の増加にとどまりました。1300万円から1500万円への200万円の増加では、手取りの増加は106万140円（53.0％）です。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収1300万円は所得税23％の区分の上限付近です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の税率は、年収ではなく課税所得（給与所得から社会保険料控除・基礎控除などを差し引いた額）で決まります（国税庁 No.2260）。40歳未満・賞与なしの課税所得は899万2,000円で、33％の区分（900万円以上）まで8,000円でした。当サイトが同じプログラムで年収を1万円刻みに変えて計算したところ、40歳未満は年収1,301万円（課税所得900万2,000円）、40歳以上は年収1,312万円（同900万5,000円）から33％の区分に入りました。40歳以上の境目が高いのは、介護保険料（年10万5,948円）の分だけ社会保険料控除が大きいためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            33％がかかるのは課税所得のうち900万円を超えた部分だけで、課税所得全体の税率が上がるわけではありません（超過累進税率）。ただし、年収1300万円から1400万円への増加分では、ほぼ全体に33％（復興特別所得税を含めて約33.7％）と住民税10％がかかります。40歳未満の場合、増えた100万円の内訳は、所得税32万1,900円、住民税9万5,900円、社会保険料4万1,280円、手取り54万920円でした。年収1200万円から1300万円への増加では、所得税の増加は21万8,200円で、手取りの増加は61万7,380円でした。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">令和8年分の基礎控除の引き上げによる所得税の減少は年1万2,600円でした</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の基礎控除は、合計所得金額655万円超2,350万円以下の人について令和7年分の58万円から令和8年分は62万円になりました（国税庁 No.1199）。当サイトの計算では、年収1300万円（40歳未満・賞与なし）で令和7年分の基礎控除58万円を使うと課税所得は903万2,000円となり、33％の区分に入ります。令和8年分の62万円では899万2,000円で23％の区分に収まるため、所得税は年1万2,600円少なくなりました。同じ比較を年収1200万円で行った場合の差は9,400円（<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>）で、年収1300万円では控除の増加分4万円の一部が33％の区分にかかっていた分だけ差が大きくなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">40歳未満では所得税が社会保険料を上回ります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの場合、差し引かれる額382万724円のうち、所得税が146万2,200円（38.3％）、社会保険料が143万7,924円（37.6％）、住民税が92万600円（24.1％）でした（当サイト算出）。年収1200万円では社会保険料（136万6,404円）が所得税（124万4,000円）を上回っていたため、年収1300万円で順位が入れ替わったことになります。40歳以上では介護保険料が加わるため、社会保険料（154万3,872円）が所得税（143万7,300円）を上回ったままでした。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賞与なしのほうが手取りは年17万5,716円多くなりました</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満の場合、賞与なしの手取りは917万9,276円、賞与ありは900万3,560円で、差は年17万5,716円でした（40歳以上では17万4,696円）。差の大部分は厚生年金保険料で、賞与ありでは毎月の5万9,475円に加えて賞与1回につき13万7,250円がかかるため、年間で27万4,500円多くなります。一方、健康保険料は賞与ありのほうが年9,850円少なくなりました。保険料の対象となる額が、賞与なしでは109万円×12か月＝1,308万円、賞与ありでは79万円×12か月＋340万円＝1,288万円で、賞与ありのほうが小さいためです。社会保険料全体の差26万4,416円から、社会保険料控除が増える分の所得税（6万2,200円）・住民税（2万6,500円）の減少を差し引いた額が手取りの差です。賞与ありの場合は将来の厚生年金の年金額の計算の基礎となる額も多くなる点は、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>でご説明しています。賞与の配分は勤務先の給与制度で決まるもので、従業員が選べるものではない点にご留意ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上記の表は、次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。社会保険料と税の計算部分は年収1200万円・1500万円の記事と同じで、本記事では扶養の別表のために所得金額調整控除と扶養控除の引数を加えています。本記事の年収はいずれも850万円を超えるため、給与所得控除と所得税の税率表は該当する部分だけを残しています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR, ROUND_CEILING

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def kyuyo_shotoku(gross):  # 令和8年分（国税庁 No.1410）。本記事の年収は850万円超
    return gross - 1950000                 # 給与所得控除の上限195万円

def calc(pays, bonuses, std, age40, chosei=False, dep_it=0, dep_rt=0):
    # chosei：所得金額調整控除（23歳未満の扶養親族あり、No.1411）
    # dep_it・dep_rt：扶養控除（所得税・住民税）
    std_pension = min(std, 650000)         # 厚生年金の標準報酬月額の上限65万円
    gross = sum(pays) + sum(bonuses)
    hr = HEALTH + (CARE if age40 else 0)
    health = half(D(std) * hr / 2) * 12
    child = half(D(std) * CHILD / 2) * 12
    pension = half(D(std_pension) * PENSION / 2) * 12
    employ = sum(half(D(p) * EMPLOY) for p in pays)
    for b in bonuses:
        sb = b // 1000 * 1000              # 標準賞与額（本記事の例は健保の年度上限573万円未満）
        health += half(D(sb) * hr / 2)
        child += half(D(sb) * CHILD / 2)
        pension += half(D(min(sb, 1500000)) * PENSION / 2)
        employ += half(D(b) * EMPLOY)
    social = health + child + pension + employ
    kyuyo = kyuyo_shotoku(gross)
    if chosei:                             # {収入（1,000万円超は1,000万円）－850万円}×10％、1円未満切上げ
        kyuyo -= int((D(min(gross, 10000000) - 8500000) * D("0.1")).to_integral_value(rounding=ROUND_CEILING))
    kiso = 620000                          # 合計所得金額655万円超2,350万円以下（令和8年分）
    taxable = max(0, (kyuyo - social - kiso - dep_it) // 1000 * 1000)
    for upper, rate, sub in [(6949000, D("0.20"), 427500), (8999000, D("0.23"), 636000),
                             (17999000, D("0.33"), 1536000)]:
        if taxable <= upper:
            base = int(taxable * rate) - sub
            break
    income_tax = int(base * D("1.021")) // 100 * 100
    r_taxable = max(0, (kyuyo - social - 430000 - dep_rt) // 1000 * 1000)
    ku = (int(r_taxable * D("0.06")) - 1500) // 100 * 100
    to = (int(r_taxable * D("0.04")) - 1000) // 100 * 100
    resident = ku + to + 3000 + 1000 + 1000
    take = gross - social - income_tax - resident
    return [gross, health, child, pension, employ, social, kyuyo,
            taxable, income_tax, r_taxable, resident, take]

def even(annual):
    m = annual // 12
    return [m] * 11 + [annual - m * 11]

# 標準報酬月額（健康保険）は協会けんぽ東京支部 令和8年度保険料額表の等級
cases = {
    "1300万円 賞与なし": (even(13000000), [], 1090000, {}),                     # 45等級
    "1300万円 賞与あり": ([800000] * 12, [1700000, 1700000], 790000, {}),      # 39等級
    "1300万円 16歳未満の子1人": (even(13000000), [], 1090000, {"chosei": True}),
    "1300万円 16〜18歳の子1人": (even(13000000), [], 1090000,
                                {"chosei": True, "dep_it": 380000, "dep_rt": 330000}),
    "1300万円 19〜22歳の子1人": (even(13000000), [], 1090000,
                                {"chosei": True, "dep_it": 630000, "dep_rt": 450000}),
    "1200万円 賞与なし": (even(12000000), [], 980000, {}),
    "1400万円 賞与なし": (even(14000000), [], 1150000, {}),
    "1500万円 賞与なし": (even(15000000), [], 1270000, {}),
}
for name, (pays, bonuses, std, kw) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, age40, **kw)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月15日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`1300万円 賞与なし 40歳未満 [13000000, 644184, 15036, 713700, 65004, 1437924, 11050000, 8992000, 1462200, 9182000, 920600, 9179276] 70.6%
1300万円 賞与なし 40歳以上 [13000000, 750132, 15036, 713700, 65004, 1543872, 11050000, 8886000, 1437300, 9076000, 910000, 9108828] 70.1%
1300万円 賞与あり 40歳未満 [13000000, 634334, 14806, 988200, 65000, 1702340, 11050000, 8727000, 1400000, 8917000, 894100, 9003560] 69.3%
1300万円 賞与あり 40歳以上 [13000000, 738662, 14806, 988200, 65000, 1806668, 11050000, 8623000, 1375500, 8813000, 883700, 8934132] 68.7%
1300万円 16歳未満の子1人 40歳未満 [13000000, 644184, 15036, 713700, 65004, 1437924, 10900000, 8842000, 1427000, 9032000, 905600, 9229476] 71.0%
1300万円 16歳未満の子1人 40歳以上 [13000000, 750132, 15036, 713700, 65004, 1543872, 10900000, 8736000, 1402100, 8926000, 895000, 9159028] 70.5%
1300万円 16〜18歳の子1人 40歳未満 [13000000, 644184, 15036, 713700, 65004, 1437924, 10900000, 8462000, 1337700, 8702000, 872600, 9351776] 71.9%
1300万円 16〜18歳の子1人 40歳以上 [13000000, 750132, 15036, 713700, 65004, 1543872, 10900000, 8356000, 1312800, 8596000, 862000, 9281328] 71.4%
1300万円 19〜22歳の子1人 40歳未満 [13000000, 644184, 15036, 713700, 65004, 1437924, 10900000, 8212000, 1279000, 8582000, 860600, 9422476] 72.5%
1300万円 19〜22歳の子1人 40歳以上 [13000000, 750132, 15036, 713700, 65004, 1543872, 10900000, 8106000, 1254100, 8476000, 850000, 9352028] 71.9%
1200万円 賞与なし 40歳未満 [12000000, 579180, 13524, 713700, 60000, 1366404, 10050000, 8063000, 1244000, 8253000, 827700, 8561896] 71.3%
1200万円 賞与なし 40歳以上 [12000000, 674436, 13524, 713700, 60000, 1461660, 10050000, 7968000, 1221700, 8158000, 818200, 8498440] 70.8%
1400万円 賞与なし 40歳未満 [14000000, 679644, 15864, 713700, 69996, 1479204, 12050000, 9950000, 1784100, 10140000, 1016500, 9720196] 69.4%
1400万円 賞与なし 40歳以上 [14000000, 791424, 15864, 713700, 69996, 1590984, 12050000, 9839000, 1746700, 10029000, 1005300, 9657016] 69.0%
1500万円 賞与なし 40歳未満 [15000000, 750564, 17520, 713700, 75000, 1556784, 13050000, 10873000, 2095100, 11063000, 1108700, 10239416] 68.3%
1500万円 賞与なし 40歳以上 [15000000, 874008, 17520, 713700, 75000, 1680228, 13050000, 10749000, 2053400, 10939000, 1096300, 10170072] 67.8%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得（所得金額調整控除の後）、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、いずれも合計課税所得金額が200万円を超え算式による額が2,500円を下回るため、最低額の2,500円（区民税1,500円・都民税1,000円）としています。基礎控除は、所得金額調整控除の後の給与所得（合計所得金額）が1,005万〜1,305万円で、いずれも62万円の区分です。33％の区分に入る年収（1,301万円・1,312万円）は、同じ calc 関数に年収を1万円刻みで与え、その都度、保険料額表の等級から標準報酬月額を引いて求めました。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、地震保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。本記事の前提（40歳未満・賞与なし）では課税所得が33％の区分の手前にあるため、年収が少し増えた場合でも、こうした控除によって23％の区分にとどまることがあります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で所得税・住民税が軽減されます</li>
            <li>扶養する家族がいる場合：子どもについては本記事の別表をご覧ください。配偶者の所得や障害者控除などが関係する場合は、国税庁の案内でご確認ください</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>残業代などで4〜6月の給与が多い場合：健康保険の標準報酬月額は原則として4〜6月の報酬の平均で決まるため、等級が上がり、健康保険料が増えることがあります（厚生年金は上限の65万円のまま）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収1200万円・1500万円の手取り：<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取りはいくら？</Link></li>
            <li>年収1200万円・1500万円に届くためのスキル・役職：<Link href="/salary/1200man/" className="text-blue-600 hover:underline">年収1200万円のエンジニア</Link>・<Link href="/salary/1500man/" className="text-blue-600 hover:underline">年収1500万円のエンジニア</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>日本年金機構「厚生年金保険の保険料（標準報酬月額・標準賞与額）」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>国税庁 タックスアンサー No.1180 扶養控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm</a></li>
            <li>国税庁 タックスアンサー No.1191 配偶者控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>総務省「個人住民税」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html</a></li>
            <li>東京都主税局「個人住民税」（所得控除額の表・所得金額調整控除・調整控除・均等割）：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1200万円の手取りはいくら？", href: "/knowledge/take-home-1200man/" },
              { name: "年収1500万円の手取りはいくら？", href: "/knowledge/take-home-1500man/" },
              { name: "年収1200万円のエンジニアに必要なスキル・役職", href: "/salary/1200man/" },
              { name: "年収1500万円のエンジニアに必要なスキル・役職", href: "/salary/1500man/" },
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
