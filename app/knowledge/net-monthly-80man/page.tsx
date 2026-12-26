import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収80万円の手取りは約58万円｜年収960万円・厚生年金の上限65万円の効果を当サイトが計算【2026年】";
const DESCRIPTION =
  "額面の月収80万円（賞与なし・年収960万円）の手取りを、協会けんぽ東京支部の令和8年度料率と令和9年分の源泉徴収税額表で当サイトが計算しました。独身・40歳未満の給与明細の手取りは約58.4万円です。厚生年金の上限65万円の効果と月収70万〜90万円の比較も掲載しています。";
const URL = "/knowledge/net-monthly-80man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "thresholds", label: "月収80万円（年収960万円）に当てはまる規定の境目" },
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率・等級・税額表（2026年12月時点）" },
  { id: "payslip", label: "当サイト計算の給与明細イメージ（40歳未満・扶養なし）" },
  { id: "result", label: "月収80万円の手取り（年齢・扶養・住民税の有無別）" },
  { id: "cap", label: "厚生年金の上限65万円による効果と2027年9月からの引上げ" },
  { id: "gensen", label: "令和9年分の源泉徴収税額表と年末調整の差" },
  { id: "dependents", label: "配偶者・子どもがいる場合（所得金額調整控除を含む）" },
  { id: "first-year", label: "入社1年目と2年目以降の違い（住民税）" },
  { id: "compare", label: "月収70万・75万・85万・90万円との比較" },
  { id: "annual", label: "年収960万円としての照合" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収80万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの40歳未満の会社員で、協会けんぽに加入し、賞与がない場合、当サイトの計算では、住民税が差し引かれる月の給与明細の手取りは約58.4万円（58万4,308円）です。住民税がかからない入社1年目は約63.4万円（63万4,350円）、年間の手取りを12で割ると約58.5万円（58万4,518円）でした。所得税は国税庁が公表している令和9年分（2027年1月から適用）の源泉徴収税額表（月額表・甲欄）にもとづく目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "月収80万円の社会保険料はいくらですか？",
    a: "協会けんぽ東京支部・40歳未満の場合、月10万3,290円です（健康保険料3万8,907円、子ども・子育て支援金908円、厚生年金保険料5万9,475円、雇用保険料4,000円）。健康保険は月収80万円が標準報酬月額79万円（第39等級、報酬月額77万円以上81万円未満）に当たりますが、厚生年金は上限の65万円（第32級）で計算されます。40歳以上は介護保険料6,399円が加わり、月10万9,689円です。",
  },
  {
    q: "厚生年金の上限があると手取りはどれくらい増えますか？",
    a: "当サイトの試算では、厚生年金保険料を上限65万円ではなく健康保険と同じ79万円で計算したと仮定すると、本人負担は月7万2,285円となり、現行の5万9,475円より月1万2,810円多くなります。上限があることで、給与明細の手取りは月9,318円、年間の手取りは10万6,720円多くなる計算です。一方で、将来の厚生年金の額の計算の基礎となる標準報酬月額も65万円で頭打ちになります。上限は2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ引き上げられ（厚生労働省）、月収80万円の方はいずれの段階でも上限に当たります。",
  },
  {
    q: "月収80万円は年収いくらですか？",
    a: "賞与がない場合は80万円×12か月で年収960万円です。当サイトの計算では、年間の手取りは701万4,220円（40歳未満・扶養なし、手取り率73.1％）、40歳以上は696万932円でした。同じ方法で計算した年収900万円（賞与なし）の手取り661万5,812円と、年収1000万円（賞与なし）の手取り727万4,324円の間に入ります。",
  },
  {
    q: "月収80万円で所得税の税率は何％ですか？",
    a: "本記事の前提では20％の区分です。40歳未満・扶養なしの場合、給与所得765万円から社会保険料123万9,480円と基礎控除62万円を引いた課税所得は579万円で、20％の区分（330万円超695万円以下）に当たります（所得税法第89条）。これに復興特別所得税2.1％が加わり、年税額は74万5,800円です。同じ前提では月収90万円でも課税所得は693万円で、20％の区分にとどまります。",
  },
  {
    q: "年末調整ではいくら戻りますか？",
    a: "当サイトの計算では、月収80万円・40歳未満・扶養なしの場合、令和9年分の源泉徴収税額表による毎月の所得税6万2,360円の12か月分（74万8,320円）と年税額74万5,800円の差は2,520円です。月収60万円の同じ条件では差が4万1,060円あったため、月収80万円では年末調整の還付額が小さい水準です。16歳以上23歳未満の子どもを扶養している場合は、年末調整で所得金額調整控除（11万円）を受けると、還付額は約2万5,000円になる計算です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。月収80万円・賞与なし。列：40歳未満 扶養0人／40歳未満 扶養1人／40歳以上 扶養0人／40歳以上 扶養1人
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月収（額面）", v: ["800,000", "800,000", "800,000", "800,000"] },
  { label: "標準報酬月額（健康保険）", v: ["790,000", "790,000", "790,000", "790,000"] },
  { label: "標準報酬月額（厚生年金・上限）", v: ["650,000", "650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["38,907", "38,907", "45,306", "45,306"] },
  { label: "子ども・子育て支援金", v: ["908", "908", "908", "908"] },
  { label: "厚生年金保険料", v: ["59,475", "59,475", "59,475", "59,475"] },
  { label: "雇用保険料", v: ["4,000", "4,000", "4,000", "4,000"] },
  { label: "社会保険料 合計（月）", v: ["103,290", "103,290", "109,689", "109,689"], strong: true },
  { label: "社会保険料等控除後の給与等の金額", v: ["696,710", "696,710", "690,311", "690,311"] },
  { label: "源泉所得税（令和9年分 月額表・甲欄、復興特別所得税を含む）", v: ["62,360", "55,890", "61,260", "54,790"] },
  { label: "源泉所得税（令和8年分 月額表・甲欄、同上）", v: ["63,040", "56,570", "61,930", "55,470"] },
  { label: "住民税（年税額÷12）", v: ["約50,042", "約47,292", "約49,392", "約46,642"] },
  { label: "給与明細の手取り：住民税あり（令和9年分の表）", v: ["584,308", "593,528", "579,659", "588,879"], strong: true },
  { label: "（参考）住民税あり・令和8年分の表", v: ["583,628", "592,848", "578,989", "588,199"] },
  { label: "給与明細の手取り：住民税なし・入社1年目など（令和9年分の表）", v: ["634,350", "640,820", "629,051", "635,521"], strong: true },
  { label: "年間の手取り÷12", v: ["584,518", "593,735", "580,078", "589,294"], strong: true },
];

// 年額（当サイト算出）。同じ4列
const annualRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（80万円×12か月）", v: ["9,600,000", "9,600,000", "9,600,000", "9,600,000"] },
  { label: "社会保険料 合計", v: ["1,239,480", "1,239,480", "1,316,268", "1,316,268"] },
  { label: "給与所得（年収－給与所得控除の上限195万円）", v: ["7,650,000", "7,650,000", "7,650,000", "7,650,000"] },
  { label: "所得税の基礎控除（合計所得金額655万円超）", v: ["620,000", "620,000", "620,000", "620,000"] },
  { label: "所得税の課税所得", v: ["5,790,000", "5,410,000", "5,713,000", "5,333,000"] },
  { label: "所得税の年税額（復興特別所得税を含む）", v: ["745,800", "668,200", "730,100", "652,500"], strong: true },
  { label: "住民税の課税所得", v: ["5,980,000", "5,650,000", "5,903,000", "5,573,000"] },
  { label: "住民税の年額（均等割・森林環境税を含む）", v: ["600,500", "567,500", "592,700", "559,700"], strong: true },
  { label: "手取り（年間）", v: ["7,014,220", "7,124,820", "6,960,932", "7,071,532"], strong: true },
  { label: "手取り率", v: ["73.1％", "74.2％", "72.5％", "73.7％"] },
];

// 厚生年金の上限別（月収80万円・40歳未満・扶養0人、当サイト算出。税制は令和8年分のまま据え置き）
const capRows: { label: string; pstd: string; pension: string; social: string; pay: string; year: string; diff: string; strong?: boolean }[] = [
  { label: "現行（2027年8月分まで）", pstd: "650,000", pension: "59,475", social: "103,290", pay: "584,308", year: "7,014,220", diff: "—", strong: true },
  { label: "2027年9月から", pstd: "680,000", pension: "62,220", social: "106,035", pay: "582,397", year: "6,991,380", diff: "−22,840" },
  { label: "2028年9月から", pstd: "710,000", pension: "64,965", social: "108,780", pay: "580,477", year: "6,968,540", diff: "−45,680" },
  { label: "2029年9月から", pstd: "750,000", pension: "68,625", social: "112,440", pay: "577,725", year: "6,937,920", diff: "−76,300" },
  { label: "（仮定）上限がない場合", pstd: "790,000", pension: "72,285", social: "116,100", pay: "574,990", year: "6,907,500", diff: "−106,720" },
];

// 源泉徴収額の12か月合計と年税額の差（当サイト算出）
const gensenRows: { label: string; r8: string; r9: string; year: string; d8: string; d9: string }[] = [
  { label: "40歳未満・扶養0人", r8: "756,480", r9: "748,320", year: "745,800", d8: "10,680", d9: "2,520" },
  { label: "40歳未満・扶養1人", r8: "678,840", r9: "670,680", year: "668,200", d8: "10,640", d9: "2,480" },
  { label: "40歳以上・扶養0人", r8: "743,160", r9: "735,120", year: "730,100", d8: "13,060", d9: "5,020" },
  { label: "40歳以上・扶養1人", r8: "665,640", r9: "657,480", year: "652,500", d8: "13,140", d9: "4,980" },
];

// 月収別の比較（40歳未満・扶養0人・賞与なし、当サイト算出）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険／厚生年金）", v: ["710,000／650,000", "750,000／650,000", "790,000／650,000", "830,000／650,000", "880,000／650,000"] },
  { label: "社会保険料（月）", v: ["98,758", "101,024", "103,290", "105,556", "108,327"] },
  { label: "社会保険料÷月収", v: ["14.1％", "13.5％", "12.9％", "12.4％", "12.0％"] },
  { label: "源泉所得税（令和9年分の表）", v: ["44,720", "53,540", "62,360", "71,907", "81,602"] },
  { label: "住民税（年税額÷12）", v: ["約40,567", "約45,258", "約50,042", "約54,808", "約59,542"] },
  { label: "給与明細の手取り：住民税あり", v: ["515,955", "550,178", "584,308", "617,729", "650,529"], strong: true },
  { label: "給与明細の手取り：住民税なし", v: ["556,522", "595,436", "634,350", "672,537", "710,071"] },
  { label: "年間の手取り", v: ["6,224,504", "6,615,812", "7,014,220", "7,412,828", "7,806,976"] },
  { label: "年間の手取り÷12", v: ["518,709", "551,318", "584,518", "617,736", "650,581"], strong: true },
  { label: "手取り率（年間）", v: ["74.1％", "73.5％", "73.1％", "72.7％", "72.3％"] },
  { label: "所得税の基礎控除", v: ["670,000", "620,000", "620,000", "620,000", "620,000"] },
  { label: "所得税の課税所得（税率）", v: ["4,604,000（20％）", "5,217,000（20％）", "5,790,000（20％）", "6,363,000（20％）", "6,930,000（20％）"] },
  { label: "（参考）40歳以上の給与明細の手取り：住民税あり", v: ["511,871", "545,811", "579,659", "612,898", "645,632"] },
  { label: "（参考）40歳以上の年間の手取り÷12", v: ["514,699", "547,093", "580,078", "613,063", "645,645"] },
];

export default function NetMonthly80manPage() {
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
          { name: "月収80万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          月収80万円の手取りは約58万円｜年収960万円・厚生年金の上限65万円の効果を当サイトが計算
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収80万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの40歳未満の会社員（協会けんぽ加入・賞与なし）の場合、額面の月収80万円の手取りは、住民税が差し引かれる月の給与明細で約58.4万円（58万4,308円）、住民税がかからない入社1年目で約63.4万円（63万4,350円）です（当サイト算出）。年齢・扶養・住民税の有無による幅は約58.0万〜64.1万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料10万3,290円、所得税6万2,360円（国税庁の令和9年分の源泉徴収税額表・月額表の甲欄、復興特別所得税を含む）、住民税約5万42円（年60万500円の12分の1）で、合計約21万5,692円です</li>
              <li>・健康保険料は標準報酬月額79万円で計算されますが、厚生年金保険料は上限の65万円で頭打ちになります。上限がないと仮定した場合と比べ、給与明細の手取りは月9,318円多くなる計算です</li>
              <li>・40歳以上は介護保険料が加わり約58.0万円（57万9,659円）、収入のない配偶者（70歳未満）がいる場合は約59.4万円（59万3,528円）です</li>
              <li>・年収960万円としての年間の手取りは701万4,220円（手取り率73.1％）で、12で割ると約58.5万円です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の「月給80万円」は、税金や社会保険料を差し引く前の額面の金額です。月収80万円（賞与なしで年収960万円）は、厚生年金保険料と給与所得控除がいずれも上限に達し、所得税の基礎控除の加算もなくなる水準です。そのため、月収60万円の水準とは手取りの決まり方が異なります。本記事では、協会けんぽ・日本年金機構・厚生労働省が公表している令和8年度の料率、国税庁が公表している令和9年分の源泉徴収税額表、e-Gov 法令検索に掲載されている所得税法・租税特別措置法・地方税法の条文を2026年12月13日に確認し、月収80万円の手取りを当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ前提条件・同じ方法で計算した<Link href="/knowledge/net-monthly-60man/" className="text-blue-600 hover:underline">月収60万円の手取り</Link>・<Link href="/knowledge/net-monthly-75man/" className="text-blue-600 hover:underline">月収75万円の手取り</Link>・<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link>もあわせてご覧ください。本記事の月収80万円の値は、月収100万円の手取りのページの比較表に掲載している値と一致しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
            "厚生労働省 厚生年金等の標準報酬月額の上限の段階的引上げについて",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 給与所得の源泉徴収税額表（令和9年分・令和8年分）月額表",
            "国税庁 タックスアンサー No.1411 所得金額調整控除",
            "所得税法 別表第二・第28条・第83条・第84条・第86条・第89条（e-Gov 法令検索）",
            "租税特別措置法 第41条の3の11・第41条の16の2（e-Gov 法令検索）",
            "地方税法 第314条の2・第314条の6（e-Gov 法令検索）",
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

        <section id="thresholds" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収80万円（年収960万円）に当てはまる規定の境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取りの計算に関わる規定には、金額の境目（上限・所得制限など）があります。当サイトで各規定の境目を整理し、月収80万円・賞与なし（年収960万円）がどこに当たるかを確認した結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規定</th>
                  <th className={th}>境目</th>
                  <th className={th}>月収80万円の位置</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>健康保険の標準報酬月額</td><td className={td}>報酬月額77万円以上81万円未満は第39等級の79万円（上限は第50等級の139万円）</td><td className={td}>79万円（上限に達しない）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>厚生年金の標準報酬月額</td><td className={td}>報酬月額63万5,000円以上は上限の65万円（第32級）</td><td className={td}>上限の65万円で計算</td></tr>
                <tr><td className={td}>雇用保険料</td><td className={td}>上限なし（支給額×1,000分の5）</td><td className={td}>4,000円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>給与所得控除</td><td className={td}>給与収入850万円超は上限の195万円（月収に換算すると約70.8万円超）</td><td className={td}>上限の195万円（給与所得765万円）</td></tr>
                <tr><td className={td}>所得税の基礎控除</td><td className={td}>合計所得金額655万円以下は加算あり。655万円超は62万円（給与収入だけの場合、給与収入850万円超が目安）</td><td className={td}>62万円（加算なし）</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得330万円超695万円以下は20％、695万円超900万円以下は23％</td><td className={td}>課税所得579万円で20％</td></tr>
                <tr><td className={td}>配偶者控除（所得税）</td><td className={td}>本人の合計所得金額900万円以下で38万円（給与収入だけの場合、給与収入1,095万円以下）</td><td className={td}>38万円（減額なし）</td></tr>
                <tr><td className={td}>所得金額調整控除</td><td className={td}>給与収入850万円超で、23歳未満の扶養親族がいる場合など</td><td className={td}>対象になる場合は11万円（<a href="#dependents" className="text-blue-600 hover:underline">配偶者・子どもがいる場合</a>を参照）</td></tr>
                <tr><td className={td}>源泉徴収税額表（月額表）</td><td className={td}>社会保険料等控除後の金額74万円未満は表の行、74万円以上は算式</td><td className={td}>69万6,710円で表の行（69万5,000円以上69万8,000円未満）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトが各出典（協会けんぽ 保険料額表、所得税法第28条・第83条・第86条・第89条、租税特別措置法第41条の3の11・第41条の16の2、国税庁の源泉徴収税額表）の該当箇所を整理し、月収80万円に当てはめたものです。給与収入1,095万円は、給与所得900万円＋給与所得控除195万円から当サイトが算出した目安です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収80万円で上限に達している規定は、厚生年金の標準報酬月額と給与所得控除の2つです。厚生年金保険料は月収がこれ以上増えても変わらない一方、給与所得控除も増えないため、月収の増加分はそのまま課税所得に加わります。社会保険料が月収に占める割合は、月収60万円の14.5％に対し、月収80万円では12.9％に下がります（当サイト算出）。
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
                <tr><td className={td}>収入</td><td className={td}>額面の月収80万円を毎月支給（賞与なし、年収960万円）。給与収入のみ（副業・不動産・株式などの所得なし）</td></tr>
                <tr><td className={td}>住所・健康保険</td><td className={td}>東京都特別区（23区）に住み、全国健康保険協会（協会けんぽ）東京支部に加入</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>扶養</td><td className={td}>扶養0人と、収入のない配偶者（70歳未満・障害者に該当しない）1人の2通り。16歳以上23歳未満の子どもがいる場合は別に計算</td></tr>
                <tr><td className={td}>住民税</td><td className={td}>あり（前年も同じ月収だった場合）となし（前年に所得がない入社1年目など）の2通り</td></tr>
                <tr><td className={td}>源泉徴収</td><td className={td}>「給与所得者の扶養控除等申告書」を提出している場合の甲欄。令和9年分（2027年1月から）と令和8年分（2026年12月まで）の月額表。いずれも復興特別所得税を含む額</td></tr>
                <tr><td className={td}>年税額の計算</td><td className={td}>社会保険料：令和8年度の料率と厚生年金の上限65万円が12か月続くものとして計算<br />所得税：令和8年分の規定（合計所得金額655万円超の基礎控除62万円は令和9年分も同じ）<br />住民税：上記の所得に対して翌年度に課される額</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除・基礎控除・配偶者控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率・等級・税額表（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月13日に公式の資料で確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>健康保険の標準報酬月額</td><td className={td}><strong>第39等級：報酬月額77万円以上81万円未満は79万円</strong>。折半額は健康保険3万8,907.5円（介護保険料を含む場合4万5,306.5円）、子ども・子育て支援金908.5円</td><td className={td}>同上</td></tr>
                <tr><td className={td}>厚生年金保険料率</td><td className={td}>18.3％（平成29年9月から固定）</td><td className={td}>日本年金機構 厚生年金保険料額表</td></tr>
                <tr><td className={td}>厚生年金の標準報酬月額の上限</td><td className={td}><strong>第32級の65万円（報酬月額63万5,000円以上）</strong>。折半額5万9,475円</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）・日本年金機構</td></tr>
                <tr><td className={td}>厚生年金の上限の引上げ</td><td className={td}>2027年9月に68万円、2028年9月に71万円、2029年9月に75万円</td><td className={td}>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和8年4月1日〜令和9年3月31日）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>源泉徴収税額表（月額表・甲欄）<br />社会保険料等控除後の給与等の金額 69万5,000円以上69万8,000円未満</td><td className={td}>令和9年分：扶養親族等0人6万2,360円・1人5万5,890円<br />令和8年分：0人6万3,040円・1人5万6,570円</td><td className={td}>国税庁 給与所得の源泉徴収税額表（令和9年分・令和8年分）月額表</td></tr>
                <tr><td className={td}>同 69万円以上（40歳以上）の行<br />68万9,000円以上69万2,000円未満</td><td className={td}>令和9年分：0人6万1,260円・1人5万4,790円<br />令和8年分：0人6万1,930円・1人5万5,470円</td><td className={td}>同上</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限）</td><td className={td}>所得税法 第28条</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分・令和9年分）</td><td className={td}>合計所得金額655万円超（2,350万円以下）は62万円。655万円以下の加算（42万円または5万円）は適用されない</td><td className={td}>所得税法 第86条・租税特別措置法 第41条の16の2</td></tr>
                <tr><td className={td}>配偶者控除（所得税）</td><td className={td}>本人の合計所得金額900万円以下で38万円（70歳未満の配偶者）</td><td className={td}>所得税法 第83条</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得330万円超695万円以下：20％、695万円超900万円以下：23％など7段階</td><td className={td}>所得税法 第89条</td></tr>
                <tr><td className={td}>所得金額調整控除</td><td className={td}>給与収入850万円超で23歳未満の扶養親族がいる場合など、（給与収入（1,000万円が上限）－850万円）×10％を給与所得から控除</td><td className={td}>租税特別措置法 第41条の3の11・国税庁 No.1411</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除・配偶者控除</td><td className={td}>基礎控除43万円（合計所得金額2,400万円以下）、配偶者控除33万円（本人の前年の合計所得金額900万円以下・70歳未満の配偶者）</td><td className={td}>地方税法 第314条の2</td></tr>
                <tr><td className={td}>住民税の調整控除（合計課税所得金額200万円超）</td><td className={td}>算式による額が2,500円未満のときは2,500円（都民税1,000円、区市町村民税1,500円）</td><td className={td}>地方税法 第314条の6・東京都主税局</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。令和9年分の源泉徴収税額表（月額表）は、令和8年4月30日財務省告示第127号の別表第一として国税庁ホームページに掲載されていることを2026年12月13日に確認しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。標準報酬月額79万円では、健康保険料3万8,907.5円は3万8,907円、子ども・子育て支援金908.5円は908円になります。雇用保険料は等級ではなく実際の支給額（80万円）に1,000分の5を掛けて4,000円です。
          </p>
        </section>

        <section id="payslip" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイト計算の給与明細イメージ（40歳未満・扶養なし）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前年も月収80万円だった方の、2027年1月以降のある月（住民税が差し引かれる月）の給与明細を、当サイトの計算で再現すると次のとおりです（単位：円）。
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
                <tr><td className={td}>支給</td><td className={td}>基本給など（額面）</td><td className={tdr}>800,000</td><td className={td}>—</td></tr>
                <tr><td className={td}>控除</td><td className={td}>健康保険料</td><td className={tdr}>38,907</td><td className={td}>79万円×9.85％÷2（50銭以下切り捨て）</td></tr>
                <tr><td className={td}>控除</td><td className={td}>子ども・子育て支援金</td><td className={tdr}>908</td><td className={td}>79万円×0.23％÷2（同上）</td></tr>
                <tr><td className={td}>控除</td><td className={td}>厚生年金保険料</td><td className={tdr}>59,475</td><td className={td}>65万円（上限）×18.3％÷2</td></tr>
                <tr><td className={td}>控除</td><td className={td}>雇用保険料</td><td className={tdr}>4,000</td><td className={td}>80万円×1,000分の5</td></tr>
                <tr><td className={td}>控除</td><td className={td}>所得税（復興特別所得税を含む）</td><td className={tdr}>62,360</td><td className={td}>令和9年分の月額表・甲欄・扶養親族等0人</td></tr>
                <tr><td className={td}>控除</td><td className={td}>住民税</td><td className={tdr}>約50,042</td><td className={td}>年60万500円÷12</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>控除合計</td><td className={td}>—</td><td className={tdr}>約215,692</td><td className={td}>月収の27.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>差引支給額</td><td className={td}>手取り</td><td className={tdr}>584,308</td><td className={td}>月収の73.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月13日、Pythonで計算）。住民税の年額60万500円は12で割り切れないため、表では12分の1の額を示しています。実際の各月の額は市区町村からの通知によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収80万円では、所得税と住民税の合計（約11万2,402円）が社会保険料の合計（10万3,290円）を上回ります。月収60万円では社会保険料（8万6,720円）が所得税と住民税の合計（6万2,255円）を上回っていたため（<Link href="/knowledge/net-monthly-60man/" className="text-blue-600 hover:underline">月収60万円の手取り</Link>を参照）、月収60万円から80万円の間で控除の内訳の比重が逆転します。厚生年金保険料が上限で一定になり、給与所得控除も上限に達するためです。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収80万円の手取り（年齢・扶養・住民税の有無別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前提条件の組み合わせについて、毎月の給与から差し引かれる額と手取りを計算した結果です（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（月額）</th>
                  <th className={thr}>40歳未満 扶養0人</th>
                  <th className={thr}>40歳未満 配偶者1人</th>
                  <th className={thr}>40歳以上 扶養0人</th>
                  <th className={thr}>40歳以上 配偶者1人</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。「配偶者1人」は、収入のない配偶者（70歳未満）1人です。23歳以上70歳未満の一般の控除対象扶養親族1人の場合も同じ金額になります。給与明細の手取りは1円未満を四捨五入しています。住民税は年税額を12で割った額です。</p>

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
                  <th className={thr}>40歳未満 配偶者1人</th>
                  <th className={thr}>40歳以上 扶養0人</th>
                  <th className={thr}>40歳以上 配偶者1人</th>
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
            <li>月収80万円を健康保険の等級表に当てはめると、「77万円以上81万円未満」の第39等級・79万円です。厚生年金は報酬月額63万5,000円以上が上限の65万円のため、65万円で計算します。</li>
            <li>健康保険は79万円に9.85％と0.23％の半分を掛けて月3万8,907円・908円、厚生年金は65万円に18.3％の半分を掛けて5万9,475円です。雇用保険料4,000円を加えた社会保険料は月10万3,290円（年123万9,480円）です。</li>
            <li>月収から社会保険料を引いた69万6,710円は、源泉徴収税額表（月額表）の「69万5,000円以上69万8,000円未満」の行に当たり、令和9年分の所得税は6万2,360円です。</li>
            <li>年収960万円は850万円を超えるため、給与所得控除は上限の195万円で、給与所得は765万円です。合計所得金額が655万円を超えるため、所得税の基礎控除は加算のない62万円です。社会保険料123万9,480円と基礎控除62万円を引き、1,000円未満を切り捨てた課税所得は579万円です。20％の税率（速算表の控除額42万7,500円）で計算し、復興特別所得税2.1％を加えて100円未満を切り捨てた年税額は74万5,800円です。</li>
            <li>住民税の課税所得は、基礎控除43万円を引いて598万円です。区民税6％・都民税4％から調整控除（1,500円・1,000円）を引いてそれぞれ100円未満を切り捨て、均等割と森林環境税の計5,000円を加えた年額は60万500円です。</li>
            <li>給与明細の手取りは、80万円－10万3,290円－6万2,360円－約5万42円＝約58万4,308円です。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳以上になると、標準報酬月額79万円に介護保険料率1.62％の半分が加わり、健康保険料は月6,399円増えて4万5,306円になります。介護保険料は健康保険と同じ79万円で計算されるため、厚生年金の上限の影響を受けません。当サイトの計算では、扶養0人の給与明細の手取りは月4,649円少ない57万9,659円、年間の手取りは5万3,288円少ない696万932円でした。
          </p>
        </section>

        <section id="cap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限65万円による効果と2027年9月からの引上げ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険の標準報酬月額は79万円ですが、厚生年金の標準報酬月額は上限の65万円です。この差（14万円）には厚生年金保険料がかかりません。厚生労働省によると、厚生年金の標準報酬月額の上限は2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます。月収80万円の方は、いずれの段階でも上限に当たります。上限の違いによる手取りの変化を当サイトで計算した結果は次のとおりです（40歳未満・扶養0人、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>厚生年金の上限</th>
                  <th className={thr}>標準報酬月額</th>
                  <th className={thr}>厚生年金保険料（月）</th>
                  <th className={thr}>社会保険料合計（月）</th>
                  <th className={thr}>給与明細の手取り</th>
                  <th className={thr}>年間の手取り</th>
                  <th className={thr}>現行との差（年）</th>
                </tr>
              </thead>
              <tbody>
                {capRows.map((r) => (
                  <tr key={r.label} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.label}</td>
                    <td className={tdr}>{r.pstd}</td>
                    <td className={tdr}>{r.pension}</td>
                    <td className={tdr}>{r.social}</td>
                    <td className={tdr}>{r.pay}</td>
                    <td className={tdr}>{r.year}</td>
                    <td className={tdr}>{r.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。上限の変更以外の条件（令和8年度の料率、令和8年分の所得税・住民税の規定、令和9年分の月額表）は据え置いて計算しています。2028年以後の税制・料率は異なる可能性があるため、引上げ後の値は目安です。「上限がない場合」は、厚生年金保険料を健康保険と同じ79万円で計算した当サイトの仮定の値で、実際の制度ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            上限がない場合と比べると、現行の上限65万円によって厚生年金保険料は月1万2,810円（年15万3,720円）少なくなっています。手取りの差が年10万6,720円にとどまるのは、社会保険料が少ない分だけ社会保険料控除も小さくなり、所得税（20％＋復興特別所得税）と住民税（10％）が増えるためです。2029年9月に上限が75万円になると、現行より厚生年金保険料は月9,150円増え、年間の手取りは7万6,300円少なくなる計算です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、将来受け取る厚生年金（報酬比例部分）は、標準報酬月額をもとに計算されます。上限によって保険料が少なくなる分、年金額の計算の基礎となる額も65万円で頭打ちになります。上限が引き上げられた場合は、保険料が増える一方で、年金額の計算の基礎となる額も増えます。月収100万円の場合の計算は<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link>に掲載しています。
          </p>
        </section>

        <section id="gensen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">令和9年分の源泉徴収税額表と年末調整の差</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月13日時点で、国税庁ホームページに令和9年分（2027年1月から適用）の源泉徴収税額表が掲載されています。月収80万円（40歳未満）の社会保険料等控除後の金額69万6,710円は、月額表の「69万5,000円以上69万8,000円未満」の行に当たり、扶養親族等0人の税額は令和9年分6万2,360円、令和8年分6万3,040円です。令和9年分のほうが月680円少なくなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、令和9年分の税額表を、所得税法別表第二（2027年1月1日施行版、復興特別所得税を含まない額）と照合しました。社会保険料等控除後の給与等の金額11万1,000円以上74万円未満の228行（扶養親族等0人・1人の欄）で、別表第二の金額に1.021を掛けて10円未満を四捨五入した額が、すべて国税庁の令和9年分の税額表と一致しました（当サイト照合）。74万円以上の算式の基準額（74万円：7万1,000円、79万円：8万1,210円、扶養親族等0人）も同じ換算で一致しています。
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。年税額は令和8年分の規定で計算しています。「扶養1人」は収入のない配偶者1人です。差は年末調整で還付される額の目安です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収80万円では、令和9年分の表による源泉徴収額の12か月合計と年税額の差は2,480〜5,020円で、年末調整の還付額は小さい水準です。月収60万円（40歳未満・扶養0人）では同じ差が4万1,060円あり、差の大きさは月収の水準によって異なります。月額表は毎月の概算として作られているため、年税額とは一致しません。
          </p>
        </section>

        <section id="dependents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">配偶者・子どもがいる場合（所得金額調整控除を含む）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収80万円・賞与なしの場合、給与所得（合計所得金額）は765万円で、配偶者控除の所得制限（900万円以下）の範囲内です。一方、給与収入が850万円を超えるため、23歳未満の扶養親族がいる場合は所得金額調整控除の対象になります（租税特別措置法第41条の3の11、国税庁 No.1411）。控除額は（960万円－850万円）×10％＝11万円で、給与所得から差し引かれます。国税庁によると、この控除は年末調整で適用を受けることができ、適用を受けるには所得金額調整控除申告書を勤務先に提出する必要があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>家族（1人）</th>
                  <th className={th}>所得税・住民税の控除</th>
                  <th className={th}>毎月の源泉徴収</th>
                  <th className={thr}>所得税の年税額（40歳未満）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>なし</td><td className={td}>—</td><td className={td}>扶養親族等0人</td><td className={tdr}>745,800</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>収入のない配偶者（70歳未満）</td><td className={td}>配偶者控除：所得税38万円・住民税33万円</td><td className={td}>扶養親族等1人</td><td className={tdr}>668,200</td></tr>
                <tr><td className={td}>23歳以上70歳未満の一般の控除対象扶養親族</td><td className={td}>扶養控除：所得税38万円・住民税33万円</td><td className={td}>扶養親族等1人</td><td className={tdr}>668,200</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>16歳以上19歳未満の子</td><td className={td}>扶養控除：所得税38万円・住民税33万円＋所得金額調整控除11万円</td><td className={td}>扶養親族等1人</td><td className={tdr}>645,700</td></tr>
                <tr><td className={td}>16歳未満の子</td><td className={td}>扶養控除の対象外。23歳未満の扶養親族のため所得金額調整控除の対象</td><td className={td}>扶養親族等の数に含めない</td><td className={tdr}>計算対象外</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">要件は所得税法第2条・第83条・第84条、租税特別措置法第41条の3の11、地方税法第314条の2によります。年税額は当サイト算出です。19歳以上23歳未満の特定扶養親族、70歳以上の親族、配偶者に収入がある場合（配偶者特別控除）は控除額が異なるため、本記事では計算していません。所得金額調整控除が住民税に与える影響も、本記事では計算していません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            収入のない配偶者がいる場合、当サイトの計算では、毎月の源泉所得税は令和9年分の表で6万2,360円から5万5,890円へ月6,470円、住民税は年60万500円から56万7,500円へ年3万3,000円少なくなりました。給与明細の手取りは月9,220円、年間の手取りは11万600円多くなります。16歳以上19歳未満の子どもを扶養している場合は、所得金額調整控除11万円によって所得税の年税額がさらに2万2,500円少ない64万5,700円となり、毎月の源泉徴収額の12か月合計（67万680円）との差の2万4,980円が年末調整で還付される計算です。健康保険の被扶養者がいても、協会けんぽの健康保険料は標準報酬月額で決まるため変わりません。
          </p>
        </section>

        <section id="first-year" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社1年目と2年目以降の違い（住民税）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は、その年の1月1日に住んでいる市区町村が前年の所得をもとに計算し、会社員の場合は6月から翌年5月までの12回に分けて給与から天引きされます（東京都主税局「個人住民税」）。前年に所得がない方は、入社1年目の給与から住民税が差し引かれません。月収80万円・40歳未満・扶養0人で、4月に入社した場合の例を当サイトで計算すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時期（前年に所得がない方が4月に入社した例）</th>
                  <th className={th}>差し引かれる住民税</th>
                  <th className={thr}>給与明細の手取り（円）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>1年目の4月〜2年目の5月</td><td className={td}>なし</td><td className={tdr}>634,350</td></tr>
                <tr><td className={td}>2年目の6月〜3年目の5月</td><td className={td}>1年目（4〜12月の9か月分、年収720万円）の所得に対する住民税：年404,500円（月約33,708円）</td><td className={tdr}>約600,642</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>3年目の6月以降</td><td className={td}>1年間（12か月分、年収960万円）の所得に対する住民税：年600,500円（月約50,042円）</td><td className={tdr}>約584,308</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。所得税はいずれも令和9年分の月額表（甲欄・扶養親族等0人）の6万2,360円で計算しています。2028年以後の源泉徴収税額表と基礎控除は令和9年分と異なる可能性があるため、2年目・3年目の手取りは目安です。1年目9か月分の社会保険料は、毎月10万3,290円を9回差し引いたものとして計算しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            1年目の4〜12月に月収80万円を受け取った場合、年収は720万円で、給与所得控除は上限に達しません（給与所得538万円）。合計所得金額が489万円超655万円以下のため、所得税の基礎控除は67万円（62万円＋5万円）になります。当サイトの計算では、1年目の所得税の年税額は33万5,300円で、毎月の源泉徴収額の合計56万1,240円（6万2,360円×9か月）との差の22万5,940円が年末調整で還付される計算です。転職者の場合は、前年に前の勤務先で得た所得に対する住民税が引き続き天引きされます。転職の年の住民税の徴収方法は<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収70万・75万・85万・90万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、月収70万〜90万円の手取りを計算しました（40歳未満・扶養0人・賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>月収70万円</th>
                  <th className={thr}>月収75万円</th>
                  <th className={thr}>月収80万円</th>
                  <th className={thr}>月収85万円</th>
                  <th className={thr}>月収90万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。源泉所得税は令和9年分の月額表（甲欄・扶養親族等0人）の額です。月収85万円・90万円は社会保険料等控除後の金額が74万円以上のため、月額表の算式（74万円の場合の税額に、74万円を超える金額の20.42％を加算。79万円以上は79万円の場合の税額に23.483％を加算）で計算しています。年収は月収×12か月（70万円：840万円、75万円：900万円、85万円：1,020万円、90万円：1,080万円）です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収70万円から90万円までは、いずれも厚生年金保険料が上限で一定のため、月収が5万円増えたときの社会保険料の増加は月2,266〜2,771円（健康保険料・子ども・子育て支援金・雇用保険料の増加分）にとどまります。当サイトの計算では、年間の手取りは月収が5万円（年60万円）増えるごとに、70万円から75万円で39万1,308円、75万円から80万円で39万8,408円、80万円から85万円で39万8,608円、85万円から90万円で39万4,148円増えました。増えた額のうち手元に残る割合は約65〜66％です。70万円から75万円で増え方がやや小さいのは、給与収入が850万円を超えて給与所得控除が上限に達し、所得税の基礎控除も67万円から62万円に下がるためです。同じ前提では月収90万円でも課税所得は693万円で、所得税の税率は20％の区分にとどまります。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収960万円としての照合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与がない場合、月収80万円の年収は80万円×12か月＝960万円です。当サイトが同じ方法で計算した<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>のページに掲載している年収900万円（賞与なし・40歳未満）の手取りは661万5,812円、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>（同）は727万4,324円で、本記事の年間の手取り701万4,220円はその間に入ります。本記事のプログラムで計算した月収75万円（年収900万円）の年間の手取り661万5,812円は、年収800万円の手取りのページの年収900万円の掲載値と一致しています。また、月収80万円・90万円の値は、<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link>のページの比較表の値と一致しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収960万円でも、賞与の有無によって手取りは変わります。賞与がある場合は、月給が下がって厚生年金の上限に達しない月が生じる一方、賞与にも保険料がかかるため、本記事の金額とは異なります。賞与ありの計算例は年収1000万円の手取りのページに掲載しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>年収900万円に届く職種・役職：<Link href="/salary/900man/" className="text-blue-600 hover:underline">年収900万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>年収1000万円のエンジニアの割合と到達ルート：<Link href="/salary/1000man/" className="text-blue-600 hover:underline">年収1000万円エンジニアの割合と到達ルート</Link></li>
          </ul>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額の等級と源泉徴収税額表は、本記事の計算に必要な範囲を公式の資料から入力しています。冒頭の(1)は、月収60万円の手取りのページの掲載値を同じプログラムで再現できることの確認です。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR, ROUND_HALF_UP

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")
PENSION_CAP = 650000  # 厚生年金の標準報酬月額の上限（2027年8月分まで）

# 健康保険の標準報酬月額（報酬月額の下限, 標準報酬月額）。協会けんぽ東京支部 令和8年度保険料額表の該当部分
GRADES = [(455000, 470000), (485000, 500000), (515000, 530000), (545000, 560000),
          (575000, 590000), (605000, 620000), (635000, 650000), (665000, 680000),
          (695000, 710000), (730000, 750000), (770000, 790000), (810000, 830000),
          (855000, 880000), (905000, 930000)]

# 源泉徴収税額表（月額表・甲欄）の該当行：(以上, 未満): (扶養親族等0人, 1人)
# 令和8年分：国税庁の税額表（復興特別所得税を含む）の値
NTA8 = {(422000, 425000): (17610, 14390), (425000, 428000): (17860, 14630), (461000, 464000): (21820, 17570),
        (467000, 470000): (22800, 18060), (506000, 509000): (29170, 22710), (512000, 515000): (30150, 23690),
        (548000, 551000): (36030, 29570), (554000, 557000): (37120, 30660), (593000, 596000): (44290, 37830),
        (599000, 602000): (45390, 38930), (641000, 644000): (53110, 46650), (647000, 650000): (54220, 47750),
        (683000, 686000): (60830, 54370), (686000, 689000): (61380, 54920), (689000, 692000): (61930, 55470),
        (692000, 695000): (62490, 56020), (695000, 698000): (63040, 56570), (737000, 740000): (71380, 64900)}
# 令和9年分：所得税法 別表第二（2027年1月1日施行版、所得税のみ）の値。1.021を掛けて10円未満を四捨五入して使う
LAW9 = {(422000, 425000): (16920, 13750), (425000, 428000): (17160, 13990), (461000, 464000): (20710, 16870),
        (467000, 470000): (21670, 17350), (506000, 509000): (27910, 21570), (512000, 515000): (28870, 22530),
        (548000, 551000): (34630, 28290), (554000, 557000): (35700, 29360), (593000, 596000): (42720, 36380),
        (599000, 602000): (43800, 37460), (641000, 644000): (51360, 45020), (647000, 650000): (52440, 46100),
        (683000, 686000): (58920, 52580), (686000, 689000): (59460, 53120), (689000, 692000): (60000, 53660),
        (692000, 695000): (60540, 54200), (695000, 698000): (61080, 54740), (737000, 740000): (69240, 62910)}
# 74万円以上は「基準額の税額＋超える金額×税率」で計算（月額表の注記）
TOP8 = {740000: (71680, 65210), 790000: (81890, 75420)}
TOP9 = {740000: (69540, 63210), 790000: (79540, 73210)}
RATE = {740000: D("0.2042"), 790000: D("0.23483")}  # 20%・23%×1.021


def std_of(monthly):
    return [s for lo, s in GRADES if monthly >= lo][-1]


def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)


def conv9(v):  # 別表第二の所得税額×1.021、10円未満四捨五入
    return int((D(v) * D("1.021") / 10).quantize(D(1), rounding=ROUND_HALF_UP)) * 10


def gensen(after, deps, year):
    rows, top = (NTA8, TOP8) if year == 8 else (LAW9, TOP9)
    conv = (lambda v: v) if year == 8 else conv9
    for (lo, hi), v in rows.items():
        if lo <= after < hi:
            return conv(v[deps])
    if after >= 740000:
        k = max(k for k in top if k <= after)
        return int((conv(top[k][deps]) + (D(after) - k) * RATE[k]).to_integral_value(rounding=ROUND_FLOOR))


def kyuyo_of(gross):  # 給与所得（所得税法第28条・別表第五）
    if gross < 6600000:
        a = gross // 4000 * 4000
        return int(a * D("0.8")) - 440000          # 360万円以上660万円未満の区分
    if gross <= 8500000:
        return gross - (1760000 + int((gross - 6600000) * D("0.1")))  # 660万円超850万円以下
    return gross - 1950000                         # 850万円超：給与所得控除の上限195万円


def basic(kyuyo):  # 所得税の基礎控除（所得税法第86条＋租税特別措置法第41条の16の2、令和8年分・令和9年分）
    return 620000 + (420000 if kyuyo <= 4890000 else 50000 if kyuyo <= 6550000 else 0)


def income_tax(t):  # 所得税法 第89条の税率（速算表の形）
    for lim, r, sub in ((1949000, "0.05", 0), (3299000, "0.10", 97500), (6949000, "0.20", 427500),
                        (8999000, "0.23", 636000), (17999000, "0.33", 1536000)):
        if t <= lim:
            return int(t * D(r)) - sub


def resident_tax(kyuyo, social, deps):  # 東京都特別区の住民税（翌年度分）
    r_taxable = (kyuyo - social - 430000 - 330000 * deps) // 1000 * 1000  # 基礎控除43万円・扶養控除33万円
    diff = 50000 + 50000 * deps                                           # 人的控除額の差（基礎＋扶養）
    adj = max(diff - (r_taxable - 2000000), 50000)                        # 合計課税所得200万円超（最低5万円）
    ku = (int(r_taxable * D("0.06")) - int(adj * D("0.03"))) // 100 * 100
    to = (int(r_taxable * D("0.04")) - int(adj * D("0.02"))) // 100 * 100
    return ku + to + 3000 + 1000 + 1000              # 均等割 区3,000・都1,000、森林環境税1,000


def calc(monthly, age40, deps, pcap=PENSION_CAP):
    std = std_of(monthly)
    pstd = min(std, pcap)
    hr = HEALTH + (CARE if age40 else 0)
    soc_m = (half(D(std) * hr / 2) + half(D(std) * CHILD / 2)
             + half(D(pstd) * PENSION / 2) + half(D(monthly) * EMPLOY))
    gross, social = monthly * 12, soc_m * 12
    kyuyo = kyuyo_of(gross)
    taxable = (kyuyo - social - basic(kyuyo) - 380000 * deps) // 1000 * 1000
    itax = int(income_tax(taxable) * D("1.021")) // 100 * 100  # 復興特別所得税2.1%込み
    resident = resident_tax(kyuyo, social, deps)
    take = gross - social - itax - resident
    after = monthly - soc_m
    g8, g9 = gensen(after, deps, 8), gensen(after, deps, 9)
    if g9 is None:  # 月額表の該当行を入力していない月収（検算用）
        return [std, pstd, soc_m, after, kyuyo, basic(kyuyo), taxable, itax, resident, take]
    return [std, pstd, soc_m, after, kyuyo, basic(kyuyo), taxable, itax, resident, take, round(take / 12),
            g8, g9, round(monthly - soc_m - g9 - D(resident) / 12), monthly - soc_m - g9, g9 * 12 - itax]


# (1) 再現確認：前日の calc_page60.py と同じ月収60万円の値が出るか
for age40 in (False, True):
    for deps in (0, 1):
        print(600000, "40歳以上" if age40 else "40歳未満", f"扶養{deps}人", calc(600000, age40, deps))

# (2) 月収80万円
for age40 in (False, True):
    for deps in (0, 1):
        print(800000, "40歳以上" if age40 else "40歳未満", f"扶養{deps}人", calc(800000, age40, deps))

# (3) 比較：月収70万・75万・85万・90万円
for m in (700000, 750000, 850000, 900000):
    for age40 in (False, True):
        print(m, "40歳以上" if age40 else "40歳未満", "扶養0人", calc(m, age40, 0))

# (4) 厚生年金の上限の効果：上限がなかった場合（790,000円で計算）と、上限引上げ後（68万・71万・75万円）
for cap in (790000, 680000, 710000, 750000):
    r = calc(800000, False, 0, cap)
    print("上限", cap, "厚生年金", half(D(min(790000, cap)) * PENSION / 2), r[2], r[9], r[13])

# (5) 4月入社で1年目に月80万円を9か月受け取った場合（40歳未満・扶養0人）。2年目6月からの住民税
soc_m = calc(800000, False, 0)[2]
gross, social = 800000 * 9, soc_m * 9
kyuyo = kyuyo_of(gross)
taxable = (kyuyo - social - basic(kyuyo)) // 1000 * 1000
itax = int(income_tax(taxable) * D("1.021")) // 100 * 100
g9 = calc(800000, False, 0)[12]
print("1年目9か月", gross, social, kyuyo, basic(kyuyo), taxable, itax, g9 * 9, g9 * 9 - itax,
      resident_tax(kyuyo, social, 0))

# (6) 16〜18歳の子（23歳未満の扶養親族）が1人いる場合：所得金額調整控除（租税特別措置法第41条の3の11）
#     (960万円－850万円)×10%＝11万円を給与所得から控除。所得税の年税額のみ計算（住民税は計算対象外）
adj = (min(800000 * 12, 10000000) - 8500000) // 10
for age40 in (False, True):
    r = calc(800000, age40, 1)
    t2 = (r[4] - adj - r[2] * 12 - basic(r[4] - adj) - 380000) // 1000 * 1000
    it2 = int(income_tax(t2) * D("1.021")) // 100 * 100
    print("調整控除", "40歳以上" if age40 else "40歳未満", adj, t2, it2, r[7] - it2, r[12] * 12 - it2)`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月13日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`600000 40歳未満 扶養0人 [590000, 590000, 86720, 513280, 5380000, 670000, 3669000, 312700, 393300, 5453360, 454447, 30150, 29480, 451025, 483800, 41060]
600000 40歳未満 扶養1人 [590000, 590000, 86720, 513280, 5380000, 670000, 3289000, 236200, 360300, 5562860, 463572, 23690, 23000, 460255, 490280, 39800]
600000 40歳以上 扶養0人 [590000, 590000, 91499, 508501, 5380000, 670000, 3612000, 301000, 387600, 5413412, 451118, 29170, 28500, 447701, 480001, 41000]
600000 40歳以上 扶養1人 [590000, 590000, 91499, 508501, 5380000, 670000, 3232000, 230400, 354600, 5517012, 459751, 22710, 22020, 456931, 486481, 33840]
800000 40歳未満 扶養0人 [790000, 650000, 103290, 696710, 7650000, 620000, 5790000, 745800, 600500, 7014220, 584518, 63040, 62360, 584308, 634350, 2520]
800000 40歳未満 扶養1人 [790000, 650000, 103290, 696710, 7650000, 620000, 5410000, 668200, 567500, 7124820, 593735, 56570, 55890, 593528, 640820, 2480]
800000 40歳以上 扶養0人 [790000, 650000, 109689, 690311, 7650000, 620000, 5713000, 730100, 592700, 6960932, 580078, 61930, 61260, 579659, 629051, 5020]
800000 40歳以上 扶養1人 [790000, 650000, 109689, 690311, 7650000, 620000, 5333000, 652500, 559700, 7071532, 589294, 55470, 54790, 588879, 635521, 4980]
700000 40歳未満 扶養0人 [710000, 650000, 98758, 601242, 6460000, 670000, 4604000, 503600, 486800, 6224504, 518709, 45390, 44720, 515955, 556522, 33040]
700000 40歳以上 扶養0人 [710000, 650000, 104509, 595491, 6460000, 670000, 4535000, 489500, 480000, 6176392, 514699, 44290, 43620, 511871, 551871, 33940]
750000 40歳未満 扶養0人 [750000, 650000, 101024, 648976, 7050000, 620000, 5217000, 628800, 543100, 6615812, 551318, 54220, 53540, 550178, 595436, 13680]
750000 40歳以上 扶養0人 [750000, 650000, 107099, 642901, 7050000, 620000, 5144000, 613900, 535800, 6565112, 547093, 53110, 52440, 545811, 590461, 15380]
850000 40歳未満 扶養0人 [830000, 650000, 105556, 744444, 8250000, 620000, 6363000, 862800, 657700, 7412828, 617736, 72587, 71907, 617729, 672537, 84]
850000 40歳以上 扶養0人 [830000, 650000, 112279, 737721, 8250000, 620000, 6282000, 846300, 649600, 7356752, 613063, 71380, 70690, 612898, 667031, 1980]
900000 40歳未満 扶養0人 [880000, 650000, 108327, 791673, 8850000, 620000, 6930000, 978600, 714500, 7806976, 650581, 82282, 81602, 650529, 710071, 624]
900000 40歳以上 扶養0人 [880000, 650000, 115455, 784545, 8850000, 620000, 6844000, 961000, 705800, 7747740, 645645, 80776, 80096, 645632, 704449, 152]
上限 790000 厚生年金 72285 116100 6907500 574990
上限 680000 厚生年金 62220 106035 6991380 582397
上限 710000 厚生年金 64965 108780 6968540 580477
上限 750000 厚生年金 68625 112440 6937920 577725
1年目9か月 7200000 929610 5380000 670000 3780000 335300 561240 225940 404500
調整控除 40歳未満 110000 5300000 645700 22500 24980
調整控除 40歳以上 110000 5223000 630000 22500 27480`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">月収の行の並びは、月収、年齢区分、扶養の人数、健康保険の標準報酬月額、厚生年金の標準報酬月額、社会保険料（月）、社会保険料等控除後の給与等の金額、給与所得、所得税の基礎控除、所得税の課税所得、所得税の年税額、住民税の年額、年間の手取り、年間の手取り÷12、源泉所得税（令和8年分の表）、源泉所得税（令和9年分の表）、給与明細の手取り（住民税あり・令和9年分の表）、給与明細の手取り（住民税なし・令和9年分の表）、令和9年分の表による12か月の源泉徴収額と年税額の差です。「上限」の行は、厚生年金の上限、厚生年金保険料（月）、社会保険料（月）、年間の手取り、給与明細の手取りです。「1年目9か月」の行は、年収、社会保険料、給与所得、基礎控除、課税所得、所得税の年税額、源泉徴収額の9か月合計、その差、2年目に課される住民税の年額です。「調整控除」の行は、所得金額調整控除額、課税所得、所得税の年税額、配偶者1人の場合との差、源泉徴収額の12か月合計との差です。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>月収80万円に残業代や手当が含まれる場合：標準報酬月額は原則として4〜6月の報酬（残業代や通勤手当を含みます）の平均で決まります。報酬月額が81万円以上になると、健康保険の標準報酬月額は83万円の等級になります。厚生年金は上限のため変わりません</li>
            <li>2027年9月以降：厚生年金の標準報酬月額の上限が68万円に引き上げられ、月収80万円の厚生年金保険料は月2,745円増える計算です（<a href="#cap" className="text-blue-600 hover:underline">厚生年金の上限</a>を参照）</li>
            <li>扶養控除等申告書を提出していない場合：源泉徴収税額表の乙欄が適用され、毎月の所得税が甲欄より多くなります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除などがある場合：課税所得が減ります。税率20％の区分では、所得控除1万円あたり所得税が約2,042円（復興特別所得税を含む）、住民税が1,000円少なくなる計算です。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で翌年度の住民税が軽減されます</li>
            <li>2028年以後：令和10年分以後の所得税の基礎控除は、租税特別措置法第41条の16の2で令和8年分・令和9年分と異なる規定になっています。合計所得金額655万円超の月収80万円では、令和8年分・令和9年分も加算がないため、本記事の前提では基礎控除は62万円のままです</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した月収別の手取り：<Link href="/knowledge/net-monthly-25man/" className="text-blue-600 hover:underline">月収25万円の手取り</Link>・<Link href="/knowledge/net-monthly-60man/" className="text-blue-600 hover:underline">月収60万円の手取り</Link>・<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link></li>
            <li>同じ方法で計算した年収別の手取り：<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月13日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和8年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>e-Gov 法令検索「所得税法」（2026年12月1日施行版。第2条・第28条・第83条・第84条・第86条・第89条）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「所得税法」（2027年1月1日施行版。別表第二）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012</a></li>
            <li>e-Gov 法令検索「租税特別措置法」（第41条の3の11・第41条の16の2）：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法」（第28条）：<a href="https://laws.e-gov.go.jp/law/423AC0000000117" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/423AC0000000117</a></li>
            <li>e-Gov 法令検索「地方税法」（第314条の2・第314条の6）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収60万円の手取り", href: "/knowledge/net-monthly-60man/" },
              { name: "月収100万円の手取り", href: "/knowledge/net-monthly-100man/" },
              { name: "年収800万円の手取りはいくら？", href: "/knowledge/take-home-800man/" },
              { name: "年収1000万円の手取りはいくら？", href: "/knowledge/take-home-1000man/" },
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
