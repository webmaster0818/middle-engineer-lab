import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収100万円の手取りは約71万円｜40歳以上・扶養あり・厚生年金の上限引上げによる変化を当サイトが計算【2026年】";
const DESCRIPTION =
  "額面の月収100万円（賞与なし）の手取りを、協会けんぽ東京支部の令和8年度料率と所得税・住民税の規定で当サイトが計算しました。独身・40歳未満の給与明細の手取りは約71.3万円、40歳以上は約70.8万円です。厚生年金の上限引上げの影響と月収80万〜120万円の比較も掲載しています。";
const URL = "/knowledge/net-monthly-100man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「月収100万円の手取り」の2つの考え方" },
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率・等級・税額表（2026年12月時点）" },
  { id: "payslip", label: "当サイト計算の給与明細イメージ（40歳未満・扶養なし）" },
  { id: "result", label: "月収100万円の手取り（年齢・扶養別）" },
  { id: "cap", label: "厚生年金の上限65万円と2027年9月からの段階的引上げ" },
  { id: "gensen", label: "月額表の上限を超える場合の源泉徴収額の計算" },
  { id: "dependents", label: "配偶者・扶養親族がいる場合の違い" },
  { id: "compare", label: "月収80万・90万・110万・120万円との比較" },
  { id: "annual", label: "年収1200万円の手取りとの照合" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収100万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの40歳未満の会社員で、協会けんぽに加入し、賞与がない場合、当サイトの計算では、住民税が差し引かれる月の給与明細の手取りは約71.3万円（71万3,374円）です。40歳以上は介護保険料が加わり約70.8万円（70万8,092円）でした。年間の手取りは856万1,896円（40歳未満）で、12で割ると約71.3万円です。所得税は2027年1月から適用される令和9年分の源泉徴収税額表（月額表・甲欄）にもとづく目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "月収100万円の社会保険料はいくらですか？",
    a: "協会けんぽ東京支部・40歳未満の場合、月11万3,867円です（健康保険料4万8,265円、子ども・子育て支援金1,127円、厚生年金保険料5万9,475円、雇用保険料5,000円）。健康保険は月収100万円が標準報酬月額98万円の等級（報酬月額95万5,000円以上100万5,000円未満）に当たり、厚生年金は上限の65万円で計算されます。40歳以上は介護保険料7,938円が加わり、月12万1,805円です。",
  },
  {
    q: "厚生年金保険料の上限が上がると手取りはどう変わりますか？",
    a: "厚生労働省によると、厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます。当サイトの計算では、月収100万円（40歳未満・扶養なし）の厚生年金保険料は月5万9,475円から、68万円で6万2,220円、71万円で6万4,965円、75万円で6万8,625円になります。税制を令和8年分のまま据え置いた場合、75万円になったときの給与明細の手取りは月約6,100円少ない70万7,289円です。保険料が増える分、将来の年金額も増えます。",
  },
  {
    q: "月収100万円の所得税の税率は何％ですか？",
    a: "本記事の前提（40歳未満・扶養なし・賞与なし）では、所得税の課税所得は806万3,000円で、所得税法第89条の税率表の23％の区分（695万円超900万円以下）に当たります。所得税の年税額は復興特別所得税を含めて124万4,000円、住民税は82万7,700円です。当サイトの計算では、月収110万円になると課税所得が900万円を超え、33％の区分に入ります。",
  },
  {
    q: "配偶者がいると手取りは増えますか？",
    a: "月収100万円・賞与なし（年収1,200万円）の場合、給与所得は1,005万円で、所得税・住民税の配偶者控除と配偶者特別控除の要件（本人の合計所得金額1,000万円以下）を超えるため、配偶者がいても税額は変わりません（所得税法第83条・地方税法第292条）。毎月の源泉徴収でも、源泉控除対象配偶者は本人の合計所得金額900万円以下が要件のため、扶養親族等の数に含めません。16歳以上の子どもなど一般の控除対象扶養親族が1人いる場合は、当サイトの計算で給与明細の手取りが月9,210円、年間の手取りが12万2,200円多くなります。",
  },
  {
    q: "月収100万円は年収いくらですか？",
    a: "賞与がない場合は100万円×12か月で年収1,200万円です。当サイトが同じ前提で計算した年収1200万円の手取り（賞与なし）は856万1,896円（40歳未満）・849万8,440円（40歳以上）で、本記事の年額と一致しています。同じ年収1,200万円でも、賞与がある場合は厚生年金保険料が増えるため手取りは少なくなります。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc_page100.py の実行結果）。月収100万円・賞与なし。列：40歳未満 扶養0人／40歳未満 扶養1人／40歳以上 扶養0人／40歳以上 扶養1人
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月収（額面）", v: ["1,000,000", "1,000,000", "1,000,000", "1,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["980,000", "980,000", "980,000", "980,000"] },
  { label: "標準報酬月額（厚生年金・上限）", v: ["650,000", "650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["48,265", "48,265", "56,203", "56,203"] },
  { label: "子ども・子育て支援金", v: ["1,127", "1,127", "1,127", "1,127"] },
  { label: "厚生年金保険料", v: ["59,475", "59,475", "59,475", "59,475"] },
  { label: "雇用保険料", v: ["5,000", "5,000", "5,000", "5,000"] },
  { label: "社会保険料 合計（月）", v: ["113,867", "113,867", "121,805", "121,805"], strong: true },
  { label: "社会保険料等控除後の給与等の金額", v: ["886,133", "886,133", "878,195", "878,195"] },
  { label: "源泉所得税（令和9年分 月額表・甲欄、復興特別所得税を含む）", v: ["103,784", "97,324", "101,920", "95,460"] },
  { label: "源泉所得税（令和8年分 月額表・甲欄、同上）", v: ["104,464", "97,994", "102,600", "96,130"] },
  { label: "住民税（年税額÷12）", v: ["68,975", "66,225", "約68,183", "約65,433"] },
  { label: "給与明細の手取り：住民税あり（令和9年分の表）", v: ["713,374", "722,584", "708,092", "717,302"], strong: true },
  { label: "（参考）住民税あり・令和8年分の表", v: ["712,694", "721,914", "707,412", "716,632"] },
  { label: "（参考）住民税が差し引かれない月（令和9年分の表）", v: ["782,349", "788,809", "776,275", "782,735"] },
  { label: "年間の手取り÷12", v: ["713,491", "723,675", "708,203", "718,387"], strong: true },
];

// 年額（当サイト算出）。同じ4列
const annualRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（100万円×12か月）", v: ["12,000,000", "12,000,000", "12,000,000", "12,000,000"] },
  { label: "社会保険料 合計", v: ["1,366,404", "1,366,404", "1,461,660", "1,461,660"] },
  { label: "給与所得（年収－給与所得控除195万円）", v: ["10,050,000", "10,050,000", "10,050,000", "10,050,000"] },
  { label: "所得税の課税所得", v: ["8,063,000", "7,683,000", "7,968,000", "7,588,000"] },
  { label: "所得税の年税額（復興特別所得税を含む）", v: ["1,244,000", "1,154,800", "1,221,700", "1,132,500"], strong: true },
  { label: "住民税の課税所得", v: ["8,253,000", "7,923,000", "8,158,000", "7,828,000"] },
  { label: "住民税の年額（均等割・森林環境税を含む）", v: ["827,700", "794,700", "818,200", "785,200"], strong: true },
  { label: "手取り（年間）", v: ["8,561,896", "8,684,096", "8,498,440", "8,620,640"], strong: true },
  { label: "手取り率", v: ["71.3％", "72.4％", "70.8％", "71.8％"] },
];

// 源泉徴収額の12か月合計と年税額の差（当サイト算出）
const gensenRows: { label: string; r8: string; r9: string; year: string; d8: string; d9: string }[] = [
  { label: "40歳未満・扶養0人", r8: "1,253,568", r9: "1,245,408", year: "1,244,000", d8: "9,568", d9: "1,408" },
  { label: "40歳未満・扶養1人", r8: "1,175,928", r9: "1,167,888", year: "1,154,800", d8: "21,128", d9: "13,088" },
  { label: "40歳以上・扶養0人", r8: "1,231,200", r9: "1,223,040", year: "1,221,700", d8: "9,500", d9: "1,340" },
  { label: "40歳以上・扶養1人", r8: "1,153,560", r9: "1,145,520", year: "1,132,500", d8: "21,060", d9: "13,020" },
];

// 厚生年金の上限別（月収100万円・40歳未満・扶養0人、当サイト算出。税制は令和8年分のまま据え置き）
const capRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "適用時期", v: ["2027年8月分まで", "2027年9月分から", "2028年9月分から", "2029年9月分から"] },
  { label: "厚生年金保険料（月・本人負担）", v: ["59,475", "62,220", "64,965", "68,625"] },
  { label: "社会保険料 合計（月）", v: ["113,867", "116,612", "119,357", "123,017"] },
  { label: "源泉所得税（令和9年分の表）", v: ["103,784", "103,140", "102,495", "101,636"] },
  { label: "給与明細の手取り：住民税あり", v: ["713,374", "711,540", "709,723", "707,289"], strong: true },
  { label: "現行との差（月）", v: ["—", "−1,834", "−3,651", "−6,085"] },
  { label: "年間の手取り", v: ["8,561,896", "8,539,856", "8,518,116", "8,488,896"] },
  { label: "現行との差（年）", v: ["—", "−22,040", "−43,780", "−73,000"] },
];

// 月収別の比較（40歳未満・扶養0人・賞与なし、当サイト算出）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険）", v: ["790,000", "880,000", "980,000", "1,090,000", "1,210,000"] },
  { label: "社会保険料（月）", v: ["103,290", "108,327", "113,867", "119,910", "126,458"] },
  { label: "源泉所得税（令和9年分の表）", v: ["62,360", "81,602", "103,784", "127,898", "159,385"] },
  { label: "住民税（年税額÷12）", v: ["約50,042", "約59,542", "約68,975", "約78,375", "約87,717"] },
  { label: "給与明細の手取り：住民税あり", v: ["584,308", "650,529", "713,374", "773,817", "826,440"], strong: true },
  { label: "年間の手取り", v: ["7,014,220", "7,806,976", "8,561,896", "9,292,180", "9,923,804"] },
  { label: "年間の手取り÷12", v: ["584,518", "650,581", "713,491", "774,348", "826,984"], strong: true },
  { label: "手取り率（年間）", v: ["73.1％", "72.3％", "71.3％", "70.4％", "68.9％"] },
  { label: "所得税の課税所得（税率）", v: ["5,790,000（20％）", "6,930,000（20％）", "8,063,000（23％）", "9,191,000（33％）", "10,312,000（33％）"] },
  { label: "（参考）40歳以上の給与明細の手取り：住民税あり", v: ["579,659", "645,632", "708,092", "768,837", "820,925"] },
  { label: "（参考）40歳以上の年間の手取り÷12", v: ["580,078", "645,645", "708,203", "769,369", "821,474"] },
];

export default function NetMonthly100manPage() {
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
          { name: "月収100万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          月収100万円の手取りは約71万円｜40歳以上・扶養あり・厚生年金の上限引上げによる変化を当サイトが計算
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収100万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの40歳未満の会社員（協会けんぽ加入・賞与なし）の場合、額面の月収100万円の手取りは、住民税が差し引かれる月の給与明細で約71.3万円（71万3,374円）です（当サイト算出）。40歳以上は約70.8万円（70万8,092円）で、年齢・扶養による幅は約70.8万〜72.3万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料11万3,867円、所得税10万3,784円（令和9年分の源泉徴収税額表・月額表の甲欄、復興特別所得税を含む）、住民税6万8,975円（年82万7,700円の12分の1）で、合計28万6,626円です</li>
              <li>・健康保険料は標準報酬月額98万円で計算されますが、厚生年金保険料は上限の65万円で頭打ちになります。上限は2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ引き上げられ、75万円になると手取りは月約6,100円少なくなる計算です</li>
              <li>・年収1,200万円（給与所得1,005万円）のため、配偶者がいても配偶者控除は受けられません。16歳以上の子どもなどの扶養親族が1人いる場合は月約72.3万円です</li>
              <li>・年間の手取りは856万1,896円で、当サイトの<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>（賞与なし）と一致します</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の「月給100万円」は、税金や社会保険料を差し引く前の額面の金額です。月収100万円の水準では、厚生年金保険料の上限、給与所得控除の上限、所得税の23％の税率区分、配偶者控除の所得制限など、月収25万円や40万円の水準とは異なる規定が手取りに影響します。本記事では、協会けんぽ・日本年金機構・厚生労働省が公表している令和8年度の料率と、e-Gov 法令検索に掲載されている所得税法・租税特別措置法・地方税法・厚生年金保険法の条文を2026年12月11日に確認し、月収100万円の手取りを当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、毎月の給与明細の手取りに焦点を当てています。同じ前提条件で計算した<Link href="/knowledge/net-monthly-25man/" className="text-blue-600 hover:underline">月収25万円の手取り</Link>、月の手取り額から必要な年収を逆算した<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
            "厚生労働省 厚生年金等の標準報酬月額の上限の段階的引上げについて",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 給与所得の源泉徴収税額表（令和8年分）月額表（Wayback の保存版）",
            "所得税法 別表第二・第28条・第83条・第84条・第86条・第89条（e-Gov 法令検索）",
            "厚生年金保険法 第20条（e-Gov 法令検索）",
            "地方税法 第292条・第314条の2・第314条の6（e-Gov 法令検索）",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「月収100万円の手取り」の2つの考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月の手取りには次の2つの考え方があります。本記事では両方を計算しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>考え方</th>
                  <th className={th}>計算方法</th>
                  <th className={th}>月収100万円の場合（40歳未満・扶養なし）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>① 毎月の給与明細の手取り</td><td className={td}>月収－社会保険料－源泉徴収税額表（月額表・甲欄）の所得税－住民税（特別徴収額）</td><td className={td}>713,374円</td></tr>
                <tr><td className={td}>② 年間の手取り÷12</td><td className={td}>（年収－社会保険料－所得税の年税額－住民税の年額）÷12</td><td className={td}>713,491円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。①の所得税は令和9年分（2027年1月から適用）の月額表によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収100万円では、①と②の差は117円にとどまりました。月収25万円では毎月の源泉徴収額が年税額を12で割った額の約2倍になり、年末調整で還付される額が大きくなりますが、月収100万円では源泉徴収額の12か月合計と年税額がほぼ一致するためです（<a href="#gensen" className="text-blue-600 hover:underline">源泉徴収額の計算</a>を参照）。
          </p>
        </section>

        <section id="conditions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算の前提条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取り額は、住んでいる地域、加入している健康保険、年齢、家族構成によって変わります。本記事では次の条件で計算しています。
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
                <tr><td className={td}>収入</td><td className={td}>額面の月収100万円を毎月支給（賞与なし、年収1,200万円）。給与収入のみ（副業・不動産・株式などの所得なし）</td></tr>
                <tr><td className={td}>住所・健康保険</td><td className={td}>東京都特別区（23区）に住み、全国健康保険協会（協会けんぽ）東京支部に加入</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>扶養</td><td className={td}>扶養0人と、一般の控除対象扶養親族（16歳以上19歳未満または23歳以上70歳未満の親族）1人の2通り。収入のない配偶者のみがいる場合は、扶養0人と同じ結果になります（理由は<a href="#dependents" className="text-blue-600 hover:underline">配偶者・扶養親族がいる場合の違い</a>を参照）</td></tr>
                <tr><td className={td}>住民税</td><td className={td}>前年も同じ月収だった場合の額。前年の所得がない場合の額も参考として掲載</td></tr>
                <tr><td className={td}>源泉徴収</td><td className={td}>「給与所得者の扶養控除等申告書」を提出している場合の甲欄。令和9年分（2027年1月から）と令和8年分（2026年12月まで）の月額表。いずれも復興特別所得税を含む額</td></tr>
                <tr><td className={td}>年税額の計算</td><td className={td}>社会保険料：令和8年度の料率と厚生年金の上限65万円が12か月続くものとして計算<br />所得税：令和8年分の規定（合計所得金額655万円超の基礎控除62万円は令和9年分も同じ）<br />住民税：上記の所得に対して翌年度に課される額</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除・基礎控除・扶養控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率・等級・税額表（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月11日に公式の資料で確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>子ども・子育て支援金率</td><td className={td}>0.23％（令和8年4月分から）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>厚生年金保険料率</td><td className={td}>18.3％（平成29年9月から固定）</td><td className={td}>日本年金機構 厚生年金保険料額表</td></tr>
                <tr><td className={td}>健康保険の標準報酬月額</td><td className={td}><strong>第43等級：報酬月額95万5,000円以上100万5,000円未満は98万円</strong>。上限は第50等級の139万円（報酬月額135万5,000円以上）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準報酬月額98万円の折半額</td><td className={td}>健康保険4万8,265円（介護保険料を含む場合5万6,203円）、子ども・子育て支援金1,127円</td><td className={td}>同上</td></tr>
                <tr><td className={td}>厚生年金の標準報酬月額の上限</td><td className={td}><strong>第32等級の65万円（報酬月額63万5,000円以上）</strong>。折半額5万9,475円</td><td className={td}>同上・日本年金機構 厚生年金保険料額表</td></tr>
                <tr><td className={td}>厚生年金の上限の引上げ</td><td className={td}>2027年9月：68万円（報酬月額66万5,000円以上）<br />2028年9月：71万円（報酬月額69万5,000円以上）<br />2029年9月：75万円（報酬月額73万円以上）</td><td className={td}>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」・厚生年金保険法第20条（各施行日時点の条文）</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和8年4月1日〜令和9年3月31日）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>源泉徴収税額表（月額表・甲欄）<br />社会保険料等控除後の給与等の金額 79万円超96万円未満</td><td className={td}>令和8年分：79万円の場合の税額（扶養親族等0人8万1,890円・1人7万5,420円）に、79万円を超える金額の23.483％を加算<br />令和9年分：所得税法 別表第二では79万円の場合の税額（0人7万9,540円・1人7万3,210円）に、79万円を超える金額の23％を加算（復興特別所得税を含まない額）</td><td className={td}>国税庁 給与所得の源泉徴収税額表（令和8年分）・所得税法 別表第二（2027年1月1日施行版）</td></tr>
                <tr><td className={td}>源泉徴収の際の復興特別所得税</td><td className={td}>所得税の額の2.1％を併せて徴収</td><td className={td}>東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法 第28条</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限）</td><td className={td}>所得税法 第28条</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額2,350万円以下：62万円。租税特別措置法第41条の16の2による加算は合計所得金額655万円以下が対象のため、給与所得1,005万円では加算なし</td><td className={td}>所得税法 第86条・租税特別措置法 第41条の16の2</td></tr>
                <tr><td className={td}>配偶者控除・扶養控除（所得税）</td><td className={td}>配偶者控除は本人の合計所得金額1,000万円以下が対象。一般の控除対象扶養親族は1人38万円（本人の所得制限なし）</td><td className={td}>所得税法 第83条・第84条</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得695万円超900万円以下：23％、900万円超1,800万円以下：33％など7段階</td><td className={td}>所得税法 第89条</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除・扶養控除</td><td className={td}>基礎控除43万円（合計所得金額2,400万円以下）、一般の扶養控除33万円。控除対象配偶者は本人の前年の合計所得金額1,000万円以下が要件</td><td className={td}>地方税法 第292条・第314条の2</td></tr>
                <tr><td className={td}>住民税の調整控除（合計課税所得金額200万円超）</td><td className={td}>算式による額が2,500円未満のときは2,500円（都民税1,000円、区市町村民税1,500円）</td><td className={td}>地方税法 第314条の6・東京都主税局</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。国税庁のホームページは2026年12月9日から一時停止中のため、令和8年分の源泉徴収税額表は Wayback Machine の保存版（2026年11月21日保存）で確認しました。現行の厚生年金保険法第20条の等級表は第31級62万円までで、65万円の第32級は政令による等級の追加です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。標準報酬月額98万円の折半額はいずれも1円未満の端数がありません。雇用保険料は等級ではなく実際の支給額（100万円）に1,000分の5を掛けて5,000円です。雇用保険料には上限がないため、月収に比例して増えます。
          </p>
        </section>

        <section id="payslip" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイト計算の給与明細イメージ（40歳未満・扶養なし）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前年も月収100万円だった方の、2027年1月以降のある月（住民税が差し引かれる月）の給与明細を、当サイトの計算で再現すると次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>項目</th>
                  <th className={thr}>金額</th>
                  <th className={th}>計算方法</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>支給</td><td className={td}>基本給など（額面）</td><td className={tdr}>1,000,000</td><td className={td}>—</td></tr>
                <tr><td className={td}>控除</td><td className={td}>健康保険料</td><td className={tdr}>48,265</td><td className={td}>98万円×9.85％÷2</td></tr>
                <tr><td className={td}>控除</td><td className={td}>子ども・子育て支援金</td><td className={tdr}>1,127</td><td className={td}>98万円×0.23％÷2</td></tr>
                <tr><td className={td}>控除</td><td className={td}>厚生年金保険料</td><td className={tdr}>59,475</td><td className={td}>65万円（上限）×18.3％÷2</td></tr>
                <tr><td className={td}>控除</td><td className={td}>雇用保険料</td><td className={tdr}>5,000</td><td className={td}>100万円×1,000分の5</td></tr>
                <tr><td className={td}>控除</td><td className={td}>所得税（復興特別所得税を含む）</td><td className={tdr}>103,784</td><td className={td}>令和9年分の月額表・甲欄・扶養親族等0人（<a href="#gensen" className="text-blue-600 hover:underline">計算方法</a>）</td></tr>
                <tr><td className={td}>控除</td><td className={td}>住民税</td><td className={tdr}>68,975</td><td className={td}>年82万7,700円÷12</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>控除合計</td><td className={td}>—</td><td className={tdr}>286,626</td><td className={td}>月収の28.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>差引支給額</td><td className={td}>手取り</td><td className={tdr}>713,374</td><td className={td}>月収の71.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月11日、Pythonで計算）。住民税の年額82万7,700円は12で割り切れるため、毎月6万8,975円です。40歳以上の住民税（年81万8,200円）のように割り切れない場合、端数は最初の月（6月）にまとめて徴収されます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            控除額のうち最も大きいのは所得税（10万3,784円）で、社会保険料の合計（11万3,867円）に近い額です。月収25万円では所得税が月5,000円未満にとどまるのに対し、月収100万円では所得税・住民税の合計が月17万円を超え、社会保険料を上回ります。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収100万円の手取り（年齢・扶養別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前提条件の組み合わせについて、毎月の給与から差し引かれる額と手取りを計算した結果です（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（月額）</th>
                  <th className={thr}>40歳未満 扶養0人</th>
                  <th className={thr}>40歳未満 扶養1人</th>
                  <th className={thr}>40歳以上 扶養0人</th>
                  <th className={thr}>40歳以上 扶養1人</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。「扶養1人」は一般の控除対象扶養親族1人です。収入のない配偶者のみの場合は「扶養0人」の列と同じです。給与明細の手取りは1円未満を四捨五入しています。住民税は年税額を12で割った額で、実際の各月の額は市区町村からの通知によります。「住民税が差し引かれない月」は、前年に所得がなかった場合などの参考値です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-2">年額で見た内訳</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ条件で1年間（12か月）の社会保険料・所得税・住民税を計算すると、次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（年額）</th>
                  <th className={thr}>40歳未満 扶養0人</th>
                  <th className={thr}>40歳未満 扶養1人</th>
                  <th className={thr}>40歳以上 扶養0人</th>
                  <th className={thr}>40歳以上 扶養1人</th>
                </tr>
              </thead>
              <tbody>
                {annualRows.map((r) => (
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。所得税は年末調整後の年税額です。住民税は、この1年間の所得に対して翌年度に課される額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            40歳未満・扶養0人の計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月収100万円を健康保険の標準報酬月額の等級表に当てはめると、「95万5,000円以上100万5,000円未満」の98万円です。厚生年金は報酬月額63万5,000円以上がすべて上限の65万円です。</li>
            <li>98万円に健康保険料率9.85％・子ども・子育て支援金率0.23％の半分、65万円に厚生年金保険料率18.3％の半分を掛け、月4万8,265円・1,127円・5万9,475円となります。雇用保険料5,000円を加えた社会保険料は月11万3,867円（年136万6,404円）です。</li>
            <li>月収から社会保険料を引いた88万6,133円は、源泉徴収税額表（月額表）の「79万円を超え96万円に満たない金額」の区分に当たります。計算方法は次の節でご説明します。</li>
            <li>年収1,200万円から給与所得控除の上限195万円を引いた給与所得は1,005万円です。社会保険料136万6,404円と基礎控除62万円を引き、1,000円未満を切り捨てた課税所得は806万3,000円です。23％の税率（速算表の控除額63万6,000円）で計算し、復興特別所得税2.1％を加えて100円未満を切り捨てた年税額は124万4,000円です。</li>
            <li>住民税の課税所得は、基礎控除43万円を引いて825万3,000円です。区民税6％・都民税4％から調整控除（1,500円・1,000円）を引いてそれぞれ100円未満を切り捨て、均等割と森林環境税の計5,000円を加えた年額は82万7,700円、12で割ると月6万8,975円です。</li>
            <li>給与明細の手取りは、100万円－11万3,867円－10万3,784円－6万8,975円＝71万3,374円です。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳以上になると、標準報酬月額98万円に介護保険料率1.62％の半分が加わり、健康保険料は月7,938円増えて5万6,203円になります。当サイトの計算では、扶養0人の給与明細の手取りは月5,282円少ない70万8,092円、年間の手取りは6万3,456円少ない849万8,440円でした。
          </p>
        </section>

        <section id="cap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限65万円と2027年9月からの段階的引上げ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険の標準報酬月額は139万円まで等級がありますが、厚生年金は65万円が上限です。月収100万円の場合、健康保険料は98万円、厚生年金保険料は65万円をもとに計算されるため、月収のうち35万円分には厚生年金保険料がかかりません。月収100万円に対する厚生年金保険料（5万9,475円）の割合は5.9％で、料率の半分（9.15％）を下回ります（当サイト算出）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省によると、2025年6月13日に成立した「社会経済の変化を踏まえた年金制度の機能強化のための国民年金法等の一部を改正する等の法律」により、上限は2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます。e-Gov 法令検索の厚生年金保険法第20条でも、2027年9月1日・2028年9月1日・2029年9月1日の各時点の条文に第33級68万円・第34級71万円・第35級75万円が加わることを確認しました。月収100万円の場合、当サイトの計算では次のように変わります（40歳未満・扶養0人、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>上限65万円（現行）</th>
                  <th className={thr}>上限68万円</th>
                  <th className={thr}>上限71万円</th>
                  <th className={thr}>上限75万円</th>
                </tr>
              </thead>
              <tbody>
                {capRows.map((r) => (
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。料率・健康保険の等級・所得税と住民税の規定は令和8年度・令和8年分のまま据え置き、各上限が12か月続いた場合の目安です。実際には上限の切り替えが9月分からのため、切り替えの年は月によって保険料が異なります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            上限が75万円になると、厚生年金保険料は月9,150円増えますが、社会保険料控除によって所得税と住民税が減るため、給与明細の手取りの減少は月6,085円です。厚生労働省は、月75万円以上の方の本人負担の保険料が月9,100円（社会保険料控除を考慮すると月約6,100円）上昇すると説明しており、当サイトの計算もほぼ同じ結果になりました。厚生年金の給付額は標準報酬月額をもとに計算されるため、保険料の増加に応じて将来の年金額も増えます。
          </p>
        </section>

        <section id="gensen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月額表の上限を超える場合の源泉徴収額の計算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            源泉徴収税額表（月額表）は、社会保険料等控除後の給与等の金額が74万円未満までは金額の区分ごとの税額を示し、74万円以上は計算式で税額を求める形になっています。月収100万円（40歳未満）の社会保険料等控除後の金額88万6,133円は、「79万円を超え96万円に満たない金額」の区分に当たり、次のように計算します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>令和8年分（国税庁の税額表、復興特別所得税を含む）：79万円の場合の税額8万1,890円＋（88万6,133円－79万円）×23.483％＝10万4,464円（1円未満切り捨て）</li>
            <li>令和9年分（当サイトが法令から換算）：所得税法別表第二の79万円の場合の税額7万9,540円に1.021を掛けて10円単位に丸めた8万1,210円＋（88万6,133円－79万円）×23.483％＝10万3,784円</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            所得税法の別表第二に記載されている金額は所得税だけの額で、給与から差し引く際は復興特別所得税（所得税の額の2.1％）を併せて徴収します（復興財源確保法第28条）。国税庁が公表する源泉徴収税額表は両者を合わせた額で、税率の23.483％は23％×1.021にあたります。令和9年分の国税庁の税額表は確認日に閲覧できなかったため、令和8年分の税額表と別表第二の関係（例：79万円の場合の税額は別表第二の8万210円×1.021≒8万1,890円）にならって当サイトが換算しました。実際の令和9年分の税額表とは数円程度異なる可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            毎月の源泉徴収額の12か月合計と年税額を比べると、次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={thr}>令和8年分の表×12か月</th>
                  <th className={thr}>令和9年分の表×12か月</th>
                  <th className={thr}>年税額</th>
                  <th className={thr}>差（令和8年分）</th>
                  <th className={thr}>差（令和9年分）</th>
                </tr>
              </thead>
              <tbody>
                {gensenRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={tdr}>{r.r8}</td>
                    <td className={tdr}>{r.r9}</td>
                    <td className={tdr}>{r.year}</td>
                    <td className={tdr}>{r.d8}</td>
                    <td className={tdr}>{r.d9}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。年税額は令和8年分の規定で計算しています。差は年末調整で還付される額の目安です。2027年は9月から厚生年金の上限が68万円になるため、2027年分の年税額は表の値よりわずかに少なくなる見込みです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            扶養0人の場合、令和9年分の表による12か月の合計と年税額の差は1,408円で、年末調整による精算はわずかです。扶養1人の場合に差が大きくなるのは、月額表では扶養親族1人あたりの差額が一定の金額で定められているのに対し、年税額では扶養控除38万円に23％の税率がかかるためと考えられます。
          </p>
        </section>

        <section id="dependents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">配偶者・扶養親族がいる場合の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収100万円・賞与なしの場合、給与所得（合計所得金額）は1,005万円です。この水準では、家族の続柄によって税額への影響が異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>家族</th>
                  <th className={th}>所得税・住民税の控除</th>
                  <th className={th}>毎月の源泉徴収</th>
                  <th className={thr}>給与明細の手取り（40歳未満）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>収入のない配偶者</td><td className={td}>なし（配偶者控除・配偶者特別控除は本人の合計所得金額1,000万円以下が要件）</td><td className={td}>扶養親族等の数に含めない（源泉控除対象配偶者は本人の合計所得金額900万円以下が要件）</td><td className={tdr}>713,374（扶養0人と同じ）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>16歳以上19歳未満の子など一般の控除対象扶養親族1人</td><td className={td}>所得税38万円・住民税33万円（本人の所得制限なし）</td><td className={td}>扶養親族等1人</td><td className={tdr}>722,584</td></tr>
                <tr><td className={td}>16歳未満の子</td><td className={td}>扶養控除の対象外</td><td className={td}>扶養親族等の数に含めない</td><td className={tdr}>713,374（扶養0人と同じ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">要件は所得税法第2条（源泉控除対象配偶者）・第83条・第84条、地方税法第292条（控除対象配偶者）によります。手取りは当サイト算出です。19歳以上23歳未満の特定扶養親族は控除額が異なるため、本記事では計算していません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            一般の控除対象扶養親族が1人いる場合、当サイトの計算では、毎月の源泉所得税は令和9年分の表で10万3,784円から9万7,324円へ月6,460円、住民税は年82万7,700円から79万4,700円へ年3万3,000円少なくなりました。給与明細の手取りは月9,210円、年間の手取りは12万2,200円多くなります。健康保険の被扶養者がいても、協会けんぽの健康保険料は標準報酬月額で決まるため変わりません。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収80万・90万・110万・120万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、月収80万〜120万円の手取りを計算しました（40歳未満・扶養0人・賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>月収80万円</th>
                  <th className={thr}>月収90万円</th>
                  <th className={thr}>月収100万円</th>
                  <th className={thr}>月収110万円</th>
                  <th className={thr}>月収120万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。厚生年金保険料はいずれも上限の65万円で計算しています。源泉所得税は令和9年分の月額表（甲欄・扶養親族等0人）を当サイトが換算した額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            給与明細の手取り（住民税あり）は、月収が10万円増えるごとに、80万円から90万円で6万6,221円、90万円から100万円で6万2,845円、100万円から110万円で6万443円、110万円から120万円で5万2,623円増えました（当サイト算出）。月収110万円では所得税の課税所得が900万円を超えて33％の区分に入るため、増えた額のうち手元に残る割合が小さくなります。厚生年金保険料が上限で一定のため、社会保険料の増え方は月収10万円あたり約5,000〜6,500円にとどまります。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1200万円の手取りとの照合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与がない場合、月収100万円の年収は100万円×12か月＝1,200万円です。当サイトの<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>の「賞与なし（月100万円×12か月）」の列と照合し、年間の手取り（40歳未満856万1,896円、40歳以上849万8,440円）、社会保険料（月11万3,867円・12万1,805円）、所得税・住民税の年額が一致することを確認しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ年収1,200万円でも、月給75万円×12か月＋賞与150万円×2回の場合は、賞与にも厚生年金保険料（1回150万円まで）がかかるため、年収1200万円の手取りのページの計算では年間の手取りが約19.1万円少なくなっています。求人票で月給と賞与の内訳が分かる場合は、その配分も手取りに影響します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>年収1,200万円に届く職種・役職：<Link href="/salary/1200man/" className="text-blue-600 hover:underline">年収1200万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>月の手取り額から必要な年収を逆算する方法：<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link></li>
          </ul>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額の等級と源泉徴収税額表は、本記事の計算に必要な範囲を公式の資料から入力しています。給与所得の計算は年収850万円超、所得税の税率は課税所得1,800万円以下の範囲に限っています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")
PENSION_CAP = 650000  # 厚生年金の標準報酬月額の上限（2027年8月分まで）

# 健康保険の標準報酬月額（報酬月額の下限, 標準報酬月額）。協会けんぽ東京支部 令和8年度保険料額表の該当部分
GRADES = [(770000, 790000), (810000, 830000), (855000, 880000), (905000, 930000),
          (955000, 980000), (1005000, 1030000), (1055000, 1090000), (1115000, 1150000),
          (1175000, 1210000), (1235000, 1270000)]

# 源泉徴収税額表（月額表・甲欄）の基準額：扶養親族等 (0人, 1人)
# 令和8年分：国税庁の税額表（復興特別所得税を含む）
NTA8 = {740000: (71680, 65210), 790000: (81890, 75420), 960000: (121820, 115340)}
NTA8_ROWS = {(689000, 692000): (61930, 55470), (695000, 698000): (63040, 56570)}
# 令和9年分：所得税法 別表第二（2027年1月1日施行版、所得税のみ）。1.021を掛けて10円単位に丸めて使う
LAW9 = {740000: (69540, 63210), 790000: (79540, 73210), 960000: (118640, 112310)}
LAW9_ROWS = {(689000, 692000): (60000, 53660), (695000, 698000): (61080, 54740)}
RATE = {740000: D("0.2042"), 790000: D("0.23483"), 960000: D("0.33693")}  # 20%・23%・33%×1.021


def std_of(monthly):
    return [s for lo, s in GRADES if monthly >= lo][-1]


def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)


def gensen(after, deps, year):
    rows, top = (NTA8_ROWS, NTA8) if year == 8 else (LAW9_ROWS, LAW9)
    conv = (lambda v: v) if year == 8 else (lambda v: int(round(v * 1.021, -1)))
    for (lo, hi), v in rows.items():
        if lo <= after < hi:
            return conv(v[deps])
    k = max(k for k in top if k <= after)
    return int((conv(top[k][deps]) + (D(after) - k) * RATE[k]).to_integral_value(rounding=ROUND_FLOOR))


def income_tax(t):  # 所得税法 第89条の税率（速算表の形）
    for lim, r, sub in ((1949000, "0.05", 0), (3299000, "0.10", 97500), (6949000, "0.20", 427500),
                        (8999000, "0.23", 636000), (17999000, "0.33", 1536000)):
        if t <= lim:
            return int(t * D(r)) - sub


def calc(monthly, age40, deps, pension_std=PENSION_CAP):
    std = std_of(monthly)
    hr = HEALTH + (CARE if age40 else 0)
    soc_m = (half(D(std) * hr / 2) + half(D(std) * CHILD / 2)
             + half(D(pension_std) * PENSION / 2) + half(D(monthly) * EMPLOY))
    gross, social = monthly * 12, soc_m * 12
    kyuyo = gross - 1950000                           # 給与所得控除の上限195万円（収入850万円超）
    taxable = (kyuyo - social - 620000 - 380000 * deps) // 1000 * 1000   # 基礎控除62万円・扶養控除38万円
    itax = int(income_tax(taxable) * D("1.021")) // 100 * 100           # 復興特別所得税2.1%込み
    r_taxable = (kyuyo - social - 430000 - 330000 * deps) // 1000 * 1000  # 基礎控除43万円・扶養控除33万円
    ku = (int(r_taxable * D("0.06")) - 1500) // 100 * 100  # 調整控除は最低額2,500円（区3%・都2%）
    to = (int(r_taxable * D("0.04")) - 1000) // 100 * 100
    resident = ku + to + 3000 + 1000 + 1000           # 均等割 区3,000・都1,000、森林環境税1,000
    take = gross - social - itax - resident
    after = monthly - soc_m
    g8, g9 = gensen(after, deps, 8), gensen(after, deps, 9)
    return [std, soc_m, itax, resident, take, round(take / 12), g8, g9,
            round(monthly - soc_m - g9 - resident / 12), g9 * 12 - itax]


for age40 in (False, True):
    for deps in (0, 1):
        print(1000000, "40歳以上" if age40 else "40歳未満", f"扶養{deps}人", calc(1000000, age40, deps))
for m in (800000, 900000, 1100000, 1200000):
    print(m, "40歳未満", "扶養0人", calc(m, False, 0))
for cap in (680000, 710000, 750000):   # 厚生年金の上限引上げ後（税制は令和8年分のまま）
    print("上限", cap, calc(1000000, False, 0, cap))`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月11日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`1000000 40歳未満 扶養0人 [980000, 113867, 1244000, 827700, 8561896, 713491, 104464, 103784, 713374, 1408]
1000000 40歳未満 扶養1人 [980000, 113867, 1154800, 794700, 8684096, 723675, 97994, 97324, 722584, 13088]
1000000 40歳以上 扶養0人 [980000, 121805, 1221700, 818200, 8498440, 708203, 102600, 101920, 708092, 1340]
1000000 40歳以上 扶養1人 [980000, 121805, 1132500, 785200, 8620640, 718387, 96130, 95460, 717302, 13020]
800000 40歳未満 扶養0人 [790000, 103290, 745800, 600500, 7014220, 584518, 63040, 62360, 584308, 2520]
900000 40歳未満 扶養0人 [880000, 108327, 978600, 714500, 7806976, 650581, 82282, 81602, 650529, 624]
1100000 40歳未満 扶養0人 [1090000, 119910, 1528400, 940500, 9292180, 774348, 128588, 127898, 773817, 6376]
1200000 40歳未満 扶養0人 [1210000, 126458, 1906100, 1052600, 9923804, 826984, 160075, 159385, 826440, 6520]
上限 680000 [980000, 116612, 1236300, 824500, 8539856, 711655, 103820, 103140, 711540, 1380]
上限 710000 [980000, 119357, 1228500, 821100, 8518116, 709843, 103175, 102495, 709723, 1440]
上限 750000 [980000, 123017, 1218200, 816700, 8488896, 707408, 102316, 101636, 707289, 1432]`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">各行の並びは、月収、年齢区分、扶養の人数、健康保険の標準報酬月額、社会保険料（月）、所得税の年税額、住民税の年額、年間の手取り、年間の手取り÷12、源泉所得税（令和8年分の表）、源泉所得税（令和9年分の表）、給与明細の手取り（住民税あり・令和9年分の表）、令和9年分の表による12か月の源泉徴収額と年税額の差です。「上限」の行は、厚生年金の標準報酬月額の上限を変えた場合の月収100万円・40歳未満・扶養0人の結果です。40歳以上の月収別の値は、同じ関数で age40=True として計算しています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>月収100万円に残業代や手当が含まれる場合：標準報酬月額は原則として4〜6月の報酬（残業代や通勤手当を含みます）の平均で決まり、月によって源泉所得税と雇用保険料も変わります</li>
            <li>2027年9月以降：厚生年金の上限引上げにより社会保険料が増えます（<a href="#cap" className="text-blue-600 hover:underline">上記の節</a>を参照）</li>
            <li>扶養控除等申告書を提出していない場合：源泉徴収税額表の乙欄が適用され、毎月の所得税が甲欄より多くなります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除などがある場合：課税所得が減ります。税率23％の区分では、所得控除1万円あたり所得税が約2,300円（復興特別所得税を含め約2,348円）、住民税が1,000円少なくなる計算です。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で翌年度の住民税が軽減されます</li>
            <li>転職した年：住民税は前年の所得に対して課されるため、前の勤務先の収入によって入社後の住民税の額が異なります。<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>をご覧ください</li>
            <li>2028年以後：令和10年分以後の所得税の基礎控除は、租税特別措置法第41条の16の2で令和8年分・令和9年分と異なる規定になっています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収別の手取り：<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>・<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>・<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link></li>
            <li>同じ方法で計算した月収別の手取り：<Link href="/knowledge/net-monthly-25man/" className="text-blue-600 hover:underline">月収25万円の手取り</Link></li>
            <li>月の手取りから必要な年収を逆算：<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link></li>
            <li>年収1,200万円に届く職種・役職：<Link href="/salary/1200man/" className="text-blue-600 hover:underline">年収1200万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>収入・所得・手取りの用語の違い：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月11日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>e-Gov 法令検索「厚生年金保険法」（第20条。2026年12月11日・2027年9月1日・2028年9月1日・2029年9月1日時点の条文を法令API v2で確認）：<a href="https://laws.e-gov.go.jp/law/329AC0000000115" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/329AC0000000115</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和8年分）月額表」（国税庁ホームページ停止中のため Wayback の保存版（2026年11月21日保存）で確認）：<a href="https://web.archive.org/web/20261121142112/https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20261121142112/https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf</a></li>
            <li>e-Gov 法令検索「所得税法」（2026年12月1日施行版。第2条・第28条・第83条・第84条・第86条・第89条、別表第二）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「所得税法」（2027年1月1日施行版。別表第二）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012</a></li>
            <li>e-Gov 法令検索「租税特別措置法」（第41条の16の2）：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法」（第13条・第28条）：<a href="https://laws.e-gov.go.jp/law/423AC0000000117" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/423AC0000000117</a></li>
            <li>e-Gov 法令検索「地方税法」（第292条・第314条の2・第314条の6）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1200万円の手取りはいくら？", href: "/knowledge/take-home-1200man/" },
              { name: "月収25万円の手取り", href: "/knowledge/net-monthly-25man/" },
              { name: "手取り40万円に必要な年収", href: "/knowledge/net-40man-annual-income/" },
              { name: "年収1200万円のエンジニアに必要なスキル・役職・職種", href: "/salary/1200man/" },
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
