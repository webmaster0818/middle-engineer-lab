import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収60万円の手取りは約45万円｜40歳以上・扶養あり・入社1年目（住民税なし）の違いを当サイトが計算【2026年】";
const DESCRIPTION =
  "額面の月収60万円（賞与なし）の手取りを、協会けんぽ東京支部の令和8年度料率と所得税・住民税の規定で当サイトが計算しました。独身・40歳未満の給与明細の手取りは約45.1万円、住民税のない入社1年目は約48.4万円です。月収50万〜70万円の比較も掲載しています。";
const URL = "/knowledge/net-monthly-60man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「月収60万円の手取り」の2つの考え方" },
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率・等級・税額表（2026年12月時点）" },
  { id: "payslip", label: "当サイト計算の給与明細イメージ（40歳未満・扶養なし）" },
  { id: "result", label: "月収60万円の手取り（年齢・扶養・住民税の有無別）" },
  { id: "first-year", label: "入社1年目と2年目以降の違い（住民税）" },
  { id: "gensen", label: "毎月の源泉徴収額と年税額の違い" },
  { id: "dependents", label: "配偶者・扶養親族がいる場合の違い" },
  { id: "compare", label: "月収50万・55万・65万・70万円との比較" },
  { id: "annual", label: "年収720万円としての照合" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収60万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの40歳未満の会社員で、協会けんぽに加入し、賞与がない場合、当サイトの計算では、住民税が差し引かれる月の給与明細の手取りは約45.1万円（45万1,025円）です。住民税がかからない入社1年目は約48.4万円（48万3,800円）、年間の手取りを12で割ると約45.4万円（45万4,447円）でした。所得税は2027年1月から適用される令和9年分の源泉徴収税額表（月額表・甲欄）にもとづく目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "月収60万円の社会保険料はいくらですか？",
    a: "協会けんぽ東京支部・40歳未満の場合、月8万6,720円です（健康保険料2万9,057円、子ども・子育て支援金678円、厚生年金保険料5万3,985円、雇用保険料3,000円）。月収60万円は、健康保険・厚生年金ともに標準報酬月額59万円の等級（報酬月額57万5,000円以上60万5,000円未満。健康保険は第33等級、厚生年金は第30級）に当たります。40歳以上は介護保険料4,779円が加わり、月9万1,499円です。",
  },
  {
    q: "入社1年目で住民税がない場合の手取りはいくらですか？",
    a: "住民税は前年の所得に対して課されるため、前年に所得がない場合は給与から住民税が差し引かれません。当サイトの計算では、月収60万円・40歳未満・扶養なしの住民税がない月の給与明細の手取りは48万3,800円です。4月に入社して1年目に9か月分（540万円）の給与を受け取った場合、2年目の6月から差し引かれる住民税は年26万9,300円（月あたり約2万2,442円）、3年目の6月からは年39万3,300円（月3万2,775円）になる計算です。転職者は前の勤務先の所得に対する住民税が引き続き差し引かれます。",
  },
  {
    q: "月収60万円は年収いくらですか？",
    a: "賞与がない場合は60万円×12か月で年収720万円です。当サイトの計算では、年間の手取りは545万3,360円（40歳未満・扶養なし、手取り率75.7％）、40歳以上は541万3,412円でした。同じ方法で計算した年収700万円（賞与なし）の手取り530万8,756円と、年収750万円（賞与なし）の手取り563万4,764円の間に入ります。",
  },
  {
    q: "配偶者や子どもがいると手取りは増えますか？",
    a: "月収60万円・賞与なしの場合、給与所得（合計所得金額）は538万円で900万円以下のため、収入のない配偶者（70歳未満）がいれば所得税38万円・住民税33万円の配偶者控除を受けられ、毎月の源泉徴収でも扶養親族等の数に含めます。16歳以上の子どもなど一般の控除対象扶養親族も同じ控除額です。当サイトの計算では、配偶者または扶養親族が1人いる場合、40歳未満の給与明細の手取りは月9,230円多い46万255円でした。16歳未満の子どもは扶養控除の対象外のため、税額は変わりません。",
  },
  {
    q: "毎月の所得税は年末調整でいくら戻りますか？",
    a: "当サイトの計算では、月収60万円・40歳未満・扶養なしの場合、令和9年分の源泉徴収税額表による毎月の所得税2万9,480円の12か月分（35万3,760円）が、年税額31万2,700円を4万1,060円上回ります。この差額が年末調整で還付される額の目安です。月額表は毎月の概算として作られているため、年税額とは一致しません。iDeCoや生命保険料控除などがある場合は、還付額がさらに変わります。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc_page60.py の実行結果）。月収60万円・賞与なし。列：40歳未満 扶養0人／40歳未満 扶養1人／40歳以上 扶養0人／40歳以上 扶養1人
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月収（額面）", v: ["600,000", "600,000", "600,000", "600,000"] },
  { label: "標準報酬月額（健康保険・厚生年金）", v: ["590,000", "590,000", "590,000", "590,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["29,057", "29,057", "33,836", "33,836"] },
  { label: "子ども・子育て支援金", v: ["678", "678", "678", "678"] },
  { label: "厚生年金保険料", v: ["53,985", "53,985", "53,985", "53,985"] },
  { label: "雇用保険料", v: ["3,000", "3,000", "3,000", "3,000"] },
  { label: "社会保険料 合計（月）", v: ["86,720", "86,720", "91,499", "91,499"], strong: true },
  { label: "社会保険料等控除後の給与等の金額", v: ["513,280", "513,280", "508,501", "508,501"] },
  { label: "源泉所得税（令和9年分 月額表・甲欄、復興特別所得税を含む）", v: ["29,480", "23,000", "28,500", "22,020"] },
  { label: "源泉所得税（令和8年分 月額表・甲欄、同上）", v: ["30,150", "23,690", "29,170", "22,710"] },
  { label: "住民税（年税額÷12）", v: ["32,775", "30,025", "32,300", "29,550"] },
  { label: "給与明細の手取り：住民税あり（令和9年分の表）", v: ["451,025", "460,255", "447,701", "456,931"], strong: true },
  { label: "（参考）住民税あり・令和8年分の表", v: ["450,355", "459,565", "447,031", "456,241"] },
  { label: "給与明細の手取り：住民税なし・入社1年目など（令和9年分の表）", v: ["483,800", "490,280", "480,001", "486,481"], strong: true },
  { label: "年間の手取り÷12", v: ["454,447", "463,572", "451,118", "459,751"], strong: true },
];

// 年額（当サイト算出）。同じ4列
const annualRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（60万円×12か月）", v: ["7,200,000", "7,200,000", "7,200,000", "7,200,000"] },
  { label: "社会保険料 合計", v: ["1,040,640", "1,040,640", "1,097,988", "1,097,988"] },
  { label: "給与所得（年収×90％－110万円）", v: ["5,380,000", "5,380,000", "5,380,000", "5,380,000"] },
  { label: "所得税の基礎控除（合計所得金額489万円超655万円以下）", v: ["670,000", "670,000", "670,000", "670,000"] },
  { label: "所得税の課税所得", v: ["3,669,000", "3,289,000", "3,612,000", "3,232,000"] },
  { label: "所得税の年税額（復興特別所得税を含む）", v: ["312,700", "236,200", "301,000", "230,400"], strong: true },
  { label: "住民税の課税所得", v: ["3,909,000", "3,579,000", "3,852,000", "3,522,000"] },
  { label: "住民税の年額（均等割・森林環境税を含む）", v: ["393,300", "360,300", "387,600", "354,600"], strong: true },
  { label: "手取り（年間）", v: ["5,453,360", "5,562,860", "5,413,412", "5,517,012"], strong: true },
  { label: "手取り率", v: ["75.7％", "77.3％", "75.2％", "76.6％"] },
];

// 源泉徴収額の12か月合計と年税額の差（当サイト算出）
const gensenRows: { label: string; r8: string; r9: string; year: string; d8: string; d9: string }[] = [
  { label: "40歳未満・扶養0人", r8: "361,800", r9: "353,760", year: "312,700", d8: "49,100", d9: "41,060" },
  { label: "40歳未満・扶養1人", r8: "284,280", r9: "276,000", year: "236,200", d8: "48,080", d9: "39,800" },
  { label: "40歳以上・扶養0人", r8: "350,040", r9: "342,000", year: "301,000", d8: "49,040", d9: "41,000" },
  { label: "40歳以上・扶養1人", r8: "272,520", r9: "264,240", year: "230,400", d8: "42,120", d9: "33,840" },
];

// 月収別の比較（40歳未満・扶養0人・賞与なし、当サイト算出）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険／厚生年金）", v: ["500,000／500,000", "560,000／560,000", "590,000／590,000", "650,000／650,000", "710,000／650,000（上限）"] },
  { label: "社会保険料（月）", v: ["73,450", "82,214", "86,720", "95,484", "98,758"] },
  { label: "源泉所得税（令和9年分の表）", v: ["17,520", "22,130", "29,480", "36,450", "44,720"] },
  { label: "住民税（年税額÷12）", v: ["25,600", "28,725", "32,775", "36,400", "約40,567"] },
  { label: "給与明細の手取り：住民税あり", v: ["383,430", "416,931", "451,025", "481,666", "515,955"], strong: true },
  { label: "給与明細の手取り：住民税なし", v: ["409,030", "445,656", "483,800", "518,066", "556,522"] },
  { label: "年間の手取り", v: ["4,662,100", "5,081,132", "5,453,360", "5,815,892", "6,224,504"] },
  { label: "年間の手取り÷12", v: ["388,508", "423,428", "454,447", "484,658", "518,709"], strong: true },
  { label: "手取り率（年間）", v: ["77.7％", "77.0％", "75.7％", "74.6％", "74.1％"] },
  { label: "所得税の基礎控除", v: ["1,040,000", "1,040,000", "670,000", "670,000", "670,000"] },
  { label: "所得税の課税所得（税率）", v: ["2,438,000（10％）", "2,813,000（10％）", "3,669,000（20％）", "4,104,000（20％）", "4,604,000（20％）"] },
  { label: "（参考）40歳以上の給与明細の手取り：住民税あり", v: ["380,012", "413,835", "447,701", "478,016", "511,871"] },
  { label: "（参考）40歳以上の年間の手取り÷12", v: ["385,258", "419,800", "451,118", "480,993", "514,699"] },
];

export default function NetMonthly60manPage() {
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
          { name: "月収60万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          月収60万円の手取りは約45万円｜40歳以上・扶養あり・入社1年目（住民税なし）の違いを当サイトが計算
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収60万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの40歳未満の会社員（協会けんぽ加入・賞与なし）の場合、額面の月収60万円の手取りは、住民税が差し引かれる月の給与明細で約45.1万円（45万1,025円）、住民税がかからない入社1年目で約48.4万円（48万3,800円）です（当サイト算出）。年齢・扶養・住民税の有無による幅は約44.8万〜49.0万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料8万6,720円、所得税2万9,480円（令和9年分の源泉徴収税額表・月額表の甲欄、復興特別所得税を含む）、住民税3万2,775円（年39万3,300円の12分の1）で、合計14万8,975円です</li>
              <li>・40歳以上は介護保険料が加わり、給与明細の手取りは約44.8万円（44万7,701円）です</li>
              <li>・収入のない配偶者（70歳未満）または16歳以上の子どもなどの扶養親族が1人いる場合は、約46.0万円（46万255円）です</li>
              <li>・年間の手取りは545万3,360円（手取り率75.7％）で、12で割ると約45.4万円です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の「月給60万円」は、税金や社会保険料を差し引く前の額面の金額です。月収60万円の水準では、所得税の税率が20％の区分に入り、租税特別措置法による所得税の基礎控除の加算額が月収55万円の水準より小さくなるなど、月収25万円の水準とは異なる規定が手取りに影響します。本記事では、協会けんぽ・日本年金機構・厚生労働省が公表している令和8年度の料率と、e-Gov 法令検索に掲載されている所得税法・租税特別措置法・地方税法の条文（源泉徴収税額表の基になる所得税法別表第二を含みます）を2026年12月12日に確認し、月収60万円の手取りを当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、毎月の給与明細の手取りに焦点を当てています。同じ前提条件で計算した<Link href="/knowledge/net-monthly-25man/" className="text-blue-600 hover:underline">月収25万円の手取り</Link>・<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 給与所得の源泉徴収税額表（令和8年分）月額表（Wayback の保存版）",
            "所得税法 別表第二・別表第五・第2条・第28条・第83条・第84条・第86条・第89条（e-Gov 法令検索）",
            "租税特別措置法 第41条の16の2（e-Gov 法令検索）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">「月収60万円の手取り」の2つの考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月の手取りには次の2つの考え方があります。本記事では両方を計算しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>考え方</th>
                  <th className={th}>計算方法</th>
                  <th className={th}>月収60万円の場合（40歳未満・扶養なし）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>① 毎月の給与明細の手取り</td><td className={td}>月収－社会保険料－源泉徴収税額表（月額表・甲欄）の所得税－住民税（特別徴収額）</td><td className={td}>451,025円（住民税なしの月は483,800円）</td></tr>
                <tr><td className={td}>② 年間の手取り÷12</td><td className={td}>（年収－社会保険料－所得税の年税額－住民税の年額）÷12</td><td className={td}>454,447円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。①の所得税は令和9年分（2027年1月から適用）の月額表によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ②が①より3,422円多いのは、毎月の源泉徴収額の12か月合計が所得税の年税額を4万1,060円上回り、その差額が年末調整で還付されるためです（<a href="#gensen" className="text-blue-600 hover:underline">源泉徴収額と年税額の違い</a>を参照）。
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
                <tr><td className={td}>収入</td><td className={td}>額面の月収60万円を毎月支給（賞与なし、年収720万円）。給与収入のみ（副業・不動産・株式などの所得なし）</td></tr>
                <tr><td className={td}>住所・健康保険</td><td className={td}>東京都特別区（23区）に住み、全国健康保険協会（協会けんぽ）東京支部に加入</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>扶養</td><td className={td}>扶養0人と、収入のない配偶者（70歳未満）または一般の控除対象扶養親族（16歳以上19歳未満または23歳以上70歳未満の親族）1人の2通り</td></tr>
                <tr><td className={td}>住民税</td><td className={td}>あり（前年も同じ月収だった場合）となし（前年に所得がない入社1年目など）の2通り</td></tr>
                <tr><td className={td}>源泉徴収</td><td className={td}>「給与所得者の扶養控除等申告書」を提出している場合の甲欄。令和9年分（2027年1月から）と令和8年分（2026年12月まで）の月額表。いずれも復興特別所得税を含む額</td></tr>
                <tr><td className={td}>年税額の計算</td><td className={td}>社会保険料：令和8年度の料率が12か月続くものとして計算<br />所得税：令和8年分の規定（租税特別措置法第41条の16の2による基礎控除の加算は令和9年分も同じ）<br />住民税：上記の所得に対して翌年度に課される額</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除・基礎控除・配偶者控除または扶養控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率・等級・税額表（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月12日に公式の資料で確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>標準報酬月額</td><td className={td}><strong>報酬月額57万5,000円以上60万5,000円未満は59万円（健康保険 第33等級・厚生年金 第30級）</strong></td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準報酬月額59万円の折半額</td><td className={td}>健康保険2万9,057.5円（介護保険料を含む場合3万3,836.5円）、子ども・子育て支援金678.5円、厚生年金保険5万3,985円</td><td className={td}>同上</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和8年4月1日〜令和9年3月31日）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>源泉徴収税額表（月額表・甲欄）<br />社会保険料等控除後の給与等の金額 51万2,000円以上51万5,000円未満</td><td className={td}>令和8年分：扶養親族等0人3万150円・1人2万3,690円<br />令和9年分：所得税法 別表第二では0人2万8,870円・1人2万2,530円（復興特別所得税を含まない額）</td><td className={td}>国税庁 給与所得の源泉徴収税額表（令和8年分）・所得税法 別表第二（2027年1月1日施行版）</td></tr>
                <tr><td className={td}>源泉徴収の際の復興特別所得税</td><td className={td}>所得税の額の2.1％を併せて徴収</td><td className={td}>東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法 第28条</td></tr>
                <tr><td className={td}>給与所得控除（収入660万円超850万円以下）</td><td className={td}>176万円＋（収入－660万円）×10％。年収720万円では182万円（給与所得538万円）</td><td className={td}>所得税法 第28条</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分・令和9年分）</td><td className={td}>62万円に、合計所得金額489万円以下は42万円、489万円超655万円以下は5万円を加算。<strong>給与所得538万円では67万円</strong></td><td className={td}>所得税法 第86条・租税特別措置法 第41条の16の2</td></tr>
                <tr><td className={td}>配偶者控除・扶養控除（所得税）</td><td className={td}>配偶者控除は本人の合計所得金額900万円以下で38万円（70歳未満の配偶者）。一般の控除対象扶養親族は1人38万円</td><td className={td}>所得税法 第83条・第84条</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得195万円超330万円以下：10％、330万円超695万円以下：20％など7段階</td><td className={td}>所得税法 第89条</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除・配偶者控除・扶養控除</td><td className={td}>基礎控除43万円（合計所得金額2,400万円以下）、配偶者控除33万円（本人の前年の合計所得金額900万円以下・70歳未満の配偶者）、一般の扶養控除33万円</td><td className={td}>地方税法 第314条の2</td></tr>
                <tr><td className={td}>住民税の調整控除（合計課税所得金額200万円超）</td><td className={td}>算式による額が2,500円未満のときは2,500円（都民税1,000円、区市町村民税1,500円）</td><td className={td}>地方税法 第314条の6・東京都主税局</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。国税庁のホームページは2026年12月9日から一時停止中のため、令和8年分の源泉徴収税額表は Wayback Machine の保存版（2026年11月21日保存）で確認しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。標準報酬月額59万円では、健康保険料2万9,057.5円は2万9,057円、子ども・子育て支援金678.5円は678円になります。雇用保険料は等級ではなく実際の支給額（60万円）に1,000分の5を掛けて3,000円です。
          </p>
        </section>

        <section id="payslip" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイト計算の給与明細イメージ（40歳未満・扶養なし）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前年も月収60万円だった方の、2027年1月以降のある月（住民税が差し引かれる月）の給与明細を、当サイトの計算で再現すると次のとおりです（単位：円）。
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
                <tr><td className={td}>支給</td><td className={td}>基本給など（額面）</td><td className={tdr}>600,000</td><td className={td}>—</td></tr>
                <tr><td className={td}>控除</td><td className={td}>健康保険料</td><td className={tdr}>29,057</td><td className={td}>59万円×9.85％÷2（50銭以下切り捨て）</td></tr>
                <tr><td className={td}>控除</td><td className={td}>子ども・子育て支援金</td><td className={tdr}>678</td><td className={td}>59万円×0.23％÷2（同上）</td></tr>
                <tr><td className={td}>控除</td><td className={td}>厚生年金保険料</td><td className={tdr}>53,985</td><td className={td}>59万円×18.3％÷2</td></tr>
                <tr><td className={td}>控除</td><td className={td}>雇用保険料</td><td className={tdr}>3,000</td><td className={td}>60万円×1,000分の5</td></tr>
                <tr><td className={td}>控除</td><td className={td}>所得税（復興特別所得税を含む）</td><td className={tdr}>29,480</td><td className={td}>令和9年分の月額表・甲欄・扶養親族等0人（<a href="#gensen" className="text-blue-600 hover:underline">計算方法</a>）</td></tr>
                <tr><td className={td}>控除</td><td className={td}>住民税</td><td className={tdr}>32,775</td><td className={td}>年39万3,300円÷12</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>控除合計</td><td className={td}>—</td><td className={tdr}>148,975</td><td className={td}>月収の24.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>差引支給額</td><td className={td}>手取り</td><td className={tdr}>451,025</td><td className={td}>月収の75.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月12日、Pythonで計算）。住民税の年額39万3,300円は12で割り切れるため、毎月3万2,775円です。割り切れない場合、端数は最初の月（6月）にまとめて徴収されます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            控除額のうち最も大きいのは社会保険料の合計（8万6,720円）で、所得税と住民税の合計（6万2,255円）を上回ります。月収100万円では所得税と住民税の合計が社会保険料を上回るため、月収60万円は社会保険料の比重が大きい水準といえます。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収60万円の手取り（年齢・扶養・住民税の有無別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。「扶養1人」は、収入のない配偶者（70歳未満）または一般の控除対象扶養親族1人です。給与明細の手取りは1円未満を四捨五入しています。住民税は年税額を12で割った額で、実際の各月の額は市区町村からの通知によります。</p>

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
            <li>月収60万円を標準報酬月額の等級表に当てはめると、「57万5,000円以上60万5,000円未満」の59万円です。健康保険・厚生年金とも同じ59万円で計算します。</li>
            <li>59万円に健康保険料率9.85％・子ども・子育て支援金率0.23％・厚生年金保険料率18.3％の半分を掛け、月2万9,057円・678円・5万3,985円となります。雇用保険料3,000円を加えた社会保険料は月8万6,720円（年104万640円）です。</li>
            <li>月収から社会保険料を引いた51万3,280円は、源泉徴収税額表（月額表）の「51万2,000円以上51万5,000円未満」の行に当たります。</li>
            <li>年収720万円から給与所得控除182万円を引いた給与所得は538万円です。合計所得金額が489万円を超え655万円以下のため、所得税の基礎控除は62万円に5万円を加えた67万円です。社会保険料104万640円と基礎控除67万円を引き、1,000円未満を切り捨てた課税所得は366万9,000円です。20％の税率（速算表の控除額42万7,500円）で計算し、復興特別所得税2.1％を加えて100円未満を切り捨てた年税額は31万2,700円です。</li>
            <li>住民税の課税所得は、基礎控除43万円を引いて390万9,000円です。区民税6％・都民税4％から調整控除（1,500円・1,000円）を引いてそれぞれ100円未満を切り捨て、均等割と森林環境税の計5,000円を加えた年額は39万3,300円、12で割ると月3万2,775円です。</li>
            <li>給与明細の手取りは、60万円－8万6,720円－2万9,480円－3万2,775円＝45万1,025円です。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳以上になると、標準報酬月額59万円に介護保険料率1.62％の半分が加わり、健康保険料は月4,779円増えて3万3,836円になります。当サイトの計算では、扶養0人の給与明細の手取りは月3,324円少ない44万7,701円、年間の手取りは3万9,948円少ない541万3,412円でした。
          </p>
        </section>

        <section id="first-year" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社1年目と2年目以降の違い（住民税）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は、その年の1月1日に住んでいる市区町村が前年の所得をもとに計算し、会社員の場合は6月から翌年5月までの12回に分けて給与から天引きされます（東京都主税局「個人住民税」）。前年に所得がない方は、入社1年目の給与から住民税が差し引かれません。月収60万円・40歳未満・扶養0人で、4月に入社した場合の例を当サイトで計算すると次のとおりです。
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
                <tr><td className={td}>1年目の4月〜2年目の5月</td><td className={td}>なし</td><td className={tdr}>483,800</td></tr>
                <tr><td className={td}>2年目の6月〜3年目の5月</td><td className={td}>1年目（4〜12月の9か月分）の所得に対する住民税：年269,300円（月約22,442円）</td><td className={tdr}>約461,358</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>3年目の6月以降</td><td className={td}>1年間（12か月分）の所得に対する住民税：年393,300円（月32,775円）</td><td className={tdr}>451,025</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。所得税はいずれも令和9年分の月額表（甲欄・扶養親族等0人）の2万9,480円で計算しています。2028年以後の源泉徴収税額表と基礎控除は令和9年分と異なる可能性があるため、2年目・3年目の手取りは目安です。1年目9か月分の社会保険料は、毎月8万6,720円を9回差し引いたものとして計算しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            1年目の4〜12月に月収60万円を受け取った場合、年収は540万円、給与所得は388万円です。合計所得金額が489万円以下のため、所得税の基礎控除は104万円（62万円＋42万円）になります。当サイトの計算では、1年目の所得税の年税額は11万600円で、毎月の源泉徴収額の合計26万5,320円（2万9,480円×9か月）との差の15万4,720円が年末調整で還付される計算です。転職者の場合は、前年に前の勤務先で得た所得に対する住民税が引き続き天引きされるため、入社直後から住民税が差し引かれます。転職の年の住民税の徴収方法は<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="gensen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の源泉徴収額と年税額の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収60万円（40歳未満）の社会保険料等控除後の金額51万3,280円は、源泉徴収税額表（月額表）の「51万2,000円以上51万5,000円未満」の行に当たります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>令和8年分（国税庁の税額表、復興特別所得税を含む）：扶養親族等0人3万150円、1人2万3,690円</li>
            <li>令和9年分（当サイトが法令から換算）：所得税法別表第二（2027年1月1日施行版）の2万8,870円に1.021を掛け、10円未満を四捨五入した2万9,480円（扶養親族等1人は2万2,530円から2万3,000円）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            所得税法の別表第二に記載されている金額は所得税だけの額で、給与から差し引く際は復興特別所得税（所得税の額の2.1％）を併せて徴収します（復興財源確保法第28条）。国税庁が公表する源泉徴収税額表は両者を合わせた額です。令和9年分の国税庁の税額表は確認日に閲覧できなかったため、当サイトでは令和8年分の税額表と別表第二（2026年12月1日施行版）の関係を確かめたうえで換算しました。社会保険料等控除後の給与等の金額10万5,000円以上74万円未満の231行（扶養親族等0人・1人の欄）では、別表第二の金額に1.021を掛けて10円未満を四捨五入した額が、すべて国税庁の令和8年分の税額表と一致しました（当サイト照合）。実際の令和9年分の税額表とは異なる可能性があります。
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。年税額は令和8年分の規定で計算しています。差は年末調整で還付される額の目安です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収60万円では、いずれの区分でも源泉徴収額の12か月合計が年税額を3万〜5万円程度上回り、その分が年末調整で還付される計算です。月額表は毎月の概算として作られているため、年税額とは一致しません。月収100万円・扶養0人ではこの差が1,408円にとどまっており（<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link>を参照）、差の大きさは月収の水準によって異なります。
          </p>
        </section>

        <section id="dependents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">配偶者・扶養親族がいる場合の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収60万円・賞与なしの場合、給与所得（合計所得金額）は538万円で、配偶者控除の所得制限（900万円以下）の範囲内です。家族の続柄による扱いは次のとおりです。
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
                <tr className="bg-petrol-soft font-medium"><td className={td}>収入のない配偶者（70歳未満）</td><td className={td}>配偶者控除：所得税38万円・住民税33万円</td><td className={td}>扶養親族等1人（源泉控除対象配偶者）</td><td className={tdr}>460,255</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>16歳以上19歳未満の子など一般の控除対象扶養親族1人</td><td className={td}>扶養控除：所得税38万円・住民税33万円</td><td className={td}>扶養親族等1人</td><td className={tdr}>460,255</td></tr>
                <tr><td className={td}>16歳未満の子</td><td className={td}>扶養控除の対象外</td><td className={td}>扶養親族等の数に含めない</td><td className={tdr}>451,025（扶養0人と同じ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">要件は所得税法第2条（源泉控除対象配偶者）・第83条・第84条、地方税法第314条の2によります。手取りは当サイト算出です。配偶者に収入がある場合（配偶者特別控除）、19歳以上23歳未満の特定扶養親族、70歳以上の親族は控除額が異なるため、本記事では計算していません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            配偶者または扶養親族が1人いる場合、当サイトの計算では、毎月の源泉所得税は令和9年分の表で2万9,480円から2万3,000円へ月6,480円、住民税は年39万3,300円から36万300円へ年3万3,000円少なくなりました。給与明細の手取りは月9,230円、年間の手取りは10万9,500円多くなります。所得税の課税所得は328万9,000円となり、税率は10％の区分（330万円以下）に入ります。健康保険の被扶養者がいても、協会けんぽの健康保険料は標準報酬月額で決まるため変わりません。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収50万・55万・65万・70万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、月収50万〜70万円の手取りを計算しました（40歳未満・扶養0人・賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>月収50万円</th>
                  <th className={thr}>月収55万円</th>
                  <th className={thr}>月収60万円</th>
                  <th className={thr}>月収65万円</th>
                  <th className={thr}>月収70万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。源泉所得税は令和9年分の月額表（甲欄・扶養親族等0人）を当サイトが換算した額です。年収は月収×12か月（50万円：600万円、55万円：660万円、65万円：780万円、70万円：840万円）です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            年間の手取りは、月収が5万円増えるごとに、50万円から55万円で41万9,032円、55万円から60万円で37万2,228円、60万円から65万円で36万2,532円、65万円から70万円で40万8,612円増えました（当サイト算出）。55万円から60万円で増え方が小さくなるのは、課税所得が330万円を超えて所得税の税率が10％から20％の区分に入ることに加え、合計所得金額が489万円を超えて所得税の基礎控除が104万円から67万円に下がるためです。賞与がない場合、合計所得金額489万円は年収約665.6万円（月収約55.5万円）に当たります。65万円から70万円で増え方が大きくなるのは、厚生年金保険料が上限の標準報酬月額65万円で頭打ちになり、社会保険料の増加が月3,274円にとどまるためです。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、厚生年金の標準報酬月額の上限は2027年9月に68万円、2028年9月に71万円へ引き上げられます（厚生労働省）。月収70万円（標準報酬月額71万円）の場合、厚生年金保険料の本人負担は、現行の5万9,475円から68万円で6万2,220円、71万円で6万4,965円になる計算です。月収60万円（59万円）は上限より低いため、この引上げの影響を受けません。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収720万円としての照合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与がない場合、月収60万円の年収は60万円×12か月＝720万円です。当サイトが同じ方法で計算した<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>（賞与なし・40歳未満）は530万8,756円、<Link href="/knowledge/take-home-750man/" className="text-blue-600 hover:underline">年収750万円の手取り</Link>（同）は563万4,764円で、本記事の年間の手取り545万3,360円はその間に入ります。本記事のプログラムで年収750万円（月62万5,000円×12か月）を計算すると、社会保険料は月9万1,103円、年間の手取りは563万4,764円（40歳以上は559万2,800円）となり、年収750万円の手取りのページの掲載値と一致することを確認しています。月収50万円の年間の手取り466万2,100円（年収600万円・賞与なし・40歳未満）も、年収700万円の手取りのページに掲載している年収600万円の値と一致しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>月収65万〜70万円（年収780万〜840万円）の水準：<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link></li>
            <li>年収700万円に届く職種・役職：<Link href="/salary/700man/" className="text-blue-600 hover:underline">年収700万円のエンジニアに必要なスキル・役職・職種</Link></li>
          </ul>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額の等級と源泉徴収税額表は、本記事の計算に必要な範囲を公式の資料から入力しています。給与所得の計算は年収360万円以上850万円以下、所得税の税率は課税所得695万円未満の範囲に限っています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR, ROUND_HALF_UP

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")
PENSION_CAP = 650000  # 厚生年金の標準報酬月額の上限（2027年8月分まで）

# 健康保険の標準報酬月額（報酬月額の下限, 標準報酬月額）。協会けんぽ東京支部 令和8年度保険料額表の該当部分
GRADES = [(455000, 470000), (485000, 500000), (515000, 530000), (545000, 560000),
          (575000, 590000), (605000, 620000), (635000, 650000), (665000, 680000),
          (695000, 710000), (730000, 750000)]

# 源泉徴収税額表（月額表・甲欄）の該当行：(以上, 未満): (扶養親族等0人, 1人)
# 令和8年分：国税庁の税額表（復興特別所得税を含む）の値
NTA8 = {(422000, 425000): (17610, 14390), (425000, 428000): (17860, 14630), (461000, 464000): (21820, 17570),
        (467000, 470000): (22800, 18060), (506000, 509000): (29170, 22710), (512000, 515000): (30150, 23690),
        (548000, 551000): (36030, 29570), (554000, 557000): (37120, 30660), (593000, 596000): (44290, 37830),
        (599000, 602000): (45390, 38930)}
# 令和9年分：所得税法 別表第二（2027年1月1日施行版、所得税のみ）の値。1.021を掛けて10円未満を四捨五入して使う
LAW9 = {(422000, 425000): (16920, 13750), (425000, 428000): (17160, 13990), (461000, 464000): (20710, 16870),
        (467000, 470000): (21670, 17350), (506000, 509000): (27910, 21570), (512000, 515000): (28870, 22530),
        (548000, 551000): (34630, 28290), (554000, 557000): (35700, 29360), (593000, 596000): (42720, 36380),
        (599000, 602000): (43800, 37460)}


def std_of(monthly):
    return [s for lo, s in GRADES if monthly >= lo][-1]


def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)


def gensen(after, deps, year):
    rows = NTA8 if year == 8 else LAW9
    for (lo, hi), v in rows.items():
        if lo <= after < hi:
            if year == 8:
                return v[deps]
            return int((D(v[deps]) * D("1.021") / 10).quantize(D(1), rounding=ROUND_HALF_UP)) * 10


def kyuyo_of(gross):  # 給与所得（所得税法第28条・別表第五）
    if gross < 6600000:
        a = gross // 4000 * 4000
        return int(a * D("0.8")) - 440000          # 360万円以上660万円未満の区分
    return gross - (1760000 + int((gross - 6600000) * D("0.1")))  # 660万円超850万円以下


def basic(kyuyo):  # 所得税の基礎控除（所得税法第86条＋租税特別措置法第41条の16の2、令和8年分・令和9年分）
    return 620000 + (420000 if kyuyo <= 4890000 else 50000 if kyuyo <= 6550000 else 0)


def income_tax(t):  # 所得税法 第89条の税率（速算表の形）
    for lim, r, sub in ((1949000, "0.05", 0), (3299000, "0.10", 97500), (6949000, "0.20", 427500)):
        if t <= lim:
            return int(t * D(r)) - sub


def resident_tax(kyuyo, social, deps):  # 東京都特別区の住民税（翌年度分）
    r_taxable = (kyuyo - social - 430000 - 330000 * deps) // 1000 * 1000  # 基礎控除43万円・扶養控除33万円
    diff = 50000 + 50000 * deps                                           # 人的控除額の差（基礎＋扶養）
    adj = max(diff - (r_taxable - 2000000), 50000)                        # 合計課税所得200万円超（最低5万円）
    ku = (int(r_taxable * D("0.06")) - int(adj * D("0.03"))) // 100 * 100
    to = (int(r_taxable * D("0.04")) - int(adj * D("0.02"))) // 100 * 100
    return ku + to + 3000 + 1000 + 1000              # 均等割 区3,000・都1,000、森林環境税1,000


def calc(monthly, age40, deps):
    std = std_of(monthly)
    pstd = min(std, PENSION_CAP)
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


for age40 in (False, True):
    for deps in (0, 1):
        print(600000, "40歳以上" if age40 else "40歳未満", f"扶養{deps}人", calc(600000, age40, deps))
for m in (500000, 550000, 650000, 700000):
    for age40 in (False, True):
        print(m, "40歳以上" if age40 else "40歳未満", "扶養0人", calc(m, age40, 0))

# 計算例：4月入社で1年目に月60万円を9か月受け取った場合（40歳未満・扶養0人）。2年目6月からの住民税
soc_m = calc(600000, False, 0)[2]
gross, social = 600000 * 9, soc_m * 9
kyuyo = kyuyo_of(gross)
taxable = (kyuyo - social - basic(kyuyo)) // 1000 * 1000
itax = int(income_tax(taxable) * D("1.021")) // 100 * 100
g9 = calc(600000, False, 0)[12]
print("1年目9か月", gross, social, kyuyo, basic(kyuyo), taxable, itax, g9 * 9, g9 * 9 - itax,
      resident_tax(kyuyo, social, 0))

# 検算：年収750万円・賞与なし（月62万5,000円）は /knowledge/take-home-750man/ の掲載値（手取り5,634,764円）と一致するか
print("検算 625000", calc(625000, False, 0)[2], calc(625000, False, 0)[9], calc(625000, True, 0)[9])`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月12日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`600000 40歳未満 扶養0人 [590000, 590000, 86720, 513280, 5380000, 670000, 3669000, 312700, 393300, 5453360, 454447, 30150, 29480, 451025, 483800, 41060]
600000 40歳未満 扶養1人 [590000, 590000, 86720, 513280, 5380000, 670000, 3289000, 236200, 360300, 5562860, 463572, 23690, 23000, 460255, 490280, 39800]
600000 40歳以上 扶養0人 [590000, 590000, 91499, 508501, 5380000, 670000, 3612000, 301000, 387600, 5413412, 451118, 29170, 28500, 447701, 480001, 41000]
600000 40歳以上 扶養1人 [590000, 590000, 91499, 508501, 5380000, 670000, 3232000, 230400, 354600, 5517012, 459751, 22710, 22020, 456931, 486481, 33840]
500000 40歳未満 扶養0人 [500000, 500000, 73450, 426550, 4360000, 1040000, 2438000, 149300, 307200, 4662100, 388508, 17860, 17520, 383430, 409030, 60940]
500000 40歳以上 扶養0人 [500000, 500000, 77500, 422500, 4360000, 1040000, 2390000, 144400, 302500, 4623100, 385258, 17610, 17280, 380012, 405220, 62960]
550000 40歳未満 扶養0人 [560000, 560000, 82214, 467786, 4840000, 1040000, 2813000, 187600, 344700, 5081132, 423428, 22800, 22130, 416931, 445656, 77960]
550000 40歳以上 扶養0人 [560000, 560000, 86750, 463250, 4840000, 1040000, 2759000, 182100, 339300, 5037600, 419800, 21820, 21140, 413835, 442110, 71580]
650000 40歳未満 扶養0人 [650000, 650000, 95484, 554516, 5920000, 670000, 4104000, 401500, 436800, 5815892, 484658, 37120, 36450, 481666, 518066, 35900]
650000 40歳以上 扶養0人 [650000, 650000, 100749, 549251, 5920000, 670000, 4041000, 388600, 430500, 5771912, 480993, 36030, 35360, 478016, 513891, 35720]
700000 40歳未満 扶養0人 [710000, 650000, 98758, 601242, 6460000, 670000, 4604000, 503600, 486800, 6224504, 518709, 45390, 44720, 515955, 556522, 33040]
700000 40歳以上 扶養0人 [710000, 650000, 104509, 595491, 6460000, 670000, 4535000, 489500, 480000, 6176392, 514699, 44290, 43620, 511871, 551871, 33940]
1年目9か月 5400000 780480 3880000 1040000 2059000 110600 265320 154720 269300
検算 625000 91103 5634764 5592800`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">各行の並びは、月収、年齢区分、扶養の人数、健康保険の標準報酬月額、厚生年金の標準報酬月額、社会保険料（月）、社会保険料等控除後の給与等の金額、給与所得、所得税の基礎控除、所得税の課税所得、所得税の年税額、住民税の年額、年間の手取り、年間の手取り÷12、源泉所得税（令和8年分の表）、源泉所得税（令和9年分の表）、給与明細の手取り（住民税あり・令和9年分の表）、給与明細の手取り（住民税なし・令和9年分の表）、令和9年分の表による12か月の源泉徴収額と年税額の差です。「1年目9か月」の行は、年収、社会保険料、給与所得、基礎控除、課税所得、所得税の年税額、源泉徴収額の9か月合計、その差、2年目に課される住民税の年額です。「検算」の行は、年収750万円（月62万5,000円）の社会保険料（月）と年間の手取り（40歳未満・40歳以上）です。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>月収60万円に残業代や手当が含まれる場合：標準報酬月額は原則として4〜6月の報酬（残業代や通勤手当を含みます）の平均で決まり、月によって源泉所得税と雇用保険料も変わります。報酬月額が60万5,000円以上になると、標準報酬月額は62万円の等級になります</li>
            <li>扶養控除等申告書を提出していない場合：源泉徴収税額表の乙欄が適用され、毎月の所得税が甲欄より多くなります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除などがある場合：課税所得が減ります。税率20％の区分では、所得控除1万円あたり所得税が2,000円（復興特別所得税を含め約2,042円）、住民税が1,000円少なくなる計算です。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で翌年度の住民税が軽減されます</li>
            <li>転職した年：住民税は前年の所得に対して課されるため、前の勤務先の収入によって入社後の住民税の額が異なります。<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>をご覧ください</li>
            <li>2028年以後：令和10年分以後の所得税の基礎控除は、租税特別措置法第41条の16の2で令和8年分・令和9年分と異なる規定（加算は合計所得金額132万円以下に限定）になっています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した月収別の手取り：<Link href="/knowledge/net-monthly-25man/" className="text-blue-600 hover:underline">月収25万円の手取り</Link>・<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link></li>
            <li>同じ方法で計算した年収別の手取り：<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-750man/" className="text-blue-600 hover:underline">年収750万円の手取り</Link>・<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link></li>
            <li>月の手取りから必要な年収を逆算：<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月12日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和8年分）月額表」（国税庁ホームページ停止中のため Wayback の保存版（2026年11月21日保存）で確認）：<a href="https://web.archive.org/web/20261121142112/https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20261121142112/https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf</a></li>
            <li>e-Gov 法令検索「所得税法」（2026年12月1日施行版。第2条・第28条・第83条・第84条・第86条・第89条、別表第二・別表第五）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「所得税法」（2027年1月1日施行版。別表第二）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012</a></li>
            <li>e-Gov 法令検索「租税特別措置法」（第41条の16の2）：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法」（第28条）：<a href="https://laws.e-gov.go.jp/law/423AC0000000117" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/423AC0000000117</a></li>
            <li>e-Gov 法令検索「地方税法」（第314条の2・第314条の6）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収700万円の手取りはいくら？", href: "/knowledge/take-home-700man/" },
              { name: "年収800万円の手取りはいくら？", href: "/knowledge/take-home-800man/" },
              { name: "月収100万円の手取り", href: "/knowledge/net-monthly-100man/" },
              { name: "月収25万円の手取り", href: "/knowledge/net-monthly-25man/" },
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
