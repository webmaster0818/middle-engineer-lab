import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収25万円の手取りは約20万円｜40歳以上・扶養あり・入社1年目（住民税なし）の違いを当サイトが計算【2026年】";
const DESCRIPTION =
  "額面の月収25万円の手取りを、協会けんぽ東京支部の令和8年度料率と所得税・住民税の規定で当サイトが計算しました。独身・40歳未満の給与明細の手取りは約19.8万円、住民税がかからない入社1年目は約20.7万円です。40歳以上・扶養1人の場合と月収20万〜30万円の比較も掲載しています。";
const URL = "/knowledge/net-monthly-25man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「月収25万円の手取り」の2つの考え方" },
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率・等級・税額表（2026年12月時点）" },
  { id: "result", label: "月収25万円の手取り（年齢・扶養・住民税の有無別）" },
  { id: "first-year", label: "入社1年目と2年目以降の違い（住民税）" },
  { id: "gensen", label: "毎月の源泉徴収額と年税額÷12の違い" },
  { id: "dependents", label: "扶養が1人いる場合の違い" },
  { id: "grade", label: "月収24万9,000円のほうが手取りが多くなる理由" },
  { id: "compare", label: "月収20万・22万・28万・30万円との比較" },
  { id: "annual", label: "月収25万円の年収換算" },
  { id: "statistics", label: "賃金統計の中での月収25万円の位置" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収25万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの40歳未満の会社員で、協会けんぽに加入し、賞与がない場合、当サイトの計算では、住民税が差し引かれる月の給与明細の手取りは約19.8万円（19万7,633円）です。住民税がかからない入社1年目は約20.7万円（20万7,266円）、年間の手取りを12で割ると約20.0万円（20万6円）でした。所得税は2027年1月から適用される令和9年分の源泉徴収税額表（月額表・甲欄）で計算した目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "入社1年目と2年目で手取りが変わるのはなぜですか？",
    a: "住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされるためです。前年に所得がない新卒1年目は住民税が差し引かれず、2年目の6月から天引きが始まります。当サイトの計算では、月収25万円・40歳未満・扶養なしの場合、住民税の年額は11万5,600円（月あたり約9,633円）で、給与明細の手取りは住民税がない月の20万7,266円から19万7,633円になります。4月入社で1年目の給与が9か月分の場合、2年目6月からの住民税は年7万4,500円（月あたり約6,208円）でした。",
  },
  {
    q: "毎月の所得税（源泉徴収）は年税額を12で割った額と同じですか？",
    a: "同じではありません。毎月の給与から差し引かれる所得税は、源泉徴収税額表（月額表、復興特別所得税を含む）で決まる額で、年末調整で年税額との差が精算されます。当サイトの計算では、月収25万円・40歳未満・扶養なしの場合、令和9年分の月額表の甲欄では月4,590円（12か月で5万5,080円）ですが、令和8年分・令和9年分の基礎控除104万円で計算した年税額は2万6,600円（月あたり約2,217円）で、年末調整で約2万8,480円が還付される計算です。",
  },
  {
    q: "扶養が1人いると手取りはどのくらい増えますか？",
    a: "配偶者控除または一般の扶養控除の対象となる家族が1人いる場合、所得税は38万円、住民税は33万円の控除が加わります。当サイトの計算では、月収25万円・40歳未満の年間手取りは245万4,972円で、扶養なしより年5万4,900円多くなりました。給与明細の手取りは月20万2,201円で、扶養なしより月4,568円多い計算です。健康保険料・厚生年金保険料は扶養の有無で変わりません。",
  },
  {
    q: "40歳になると手取りはどのくらい減りますか？",
    a: "40歳から64歳までは介護保険料（協会けんぽ東京支部では1.62％、労使折半）が加わります。月収25万円（標準報酬月額26万円）では、社会保険料が月2,106円増えて4万250円になります。当サイトの計算では、扶養なしの給与明細の手取りは19万7,633円から19万5,805円に、年間手取りは240万72円から237万8,600円（年2万1,472円減）になりました。",
  },
  {
    q: "月収25万円は年収いくらですか？",
    a: "賞与がない場合は25万円×12か月で年収300万円です。賞与がある場合は、その分だけ年収が増えます。年収300万円の手取りは、同じ前提条件で計算した年収300万円の手取りのページで、月給20万円と賞与を組み合わせた例とあわせてご説明しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。月収25万円・賞与なし。列：40歳未満 扶養0人／40歳未満 扶養1人／40歳以上 扶養0人／40歳以上 扶養1人
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月収（額面）", v: ["250,000", "250,000", "250,000", "250,000"] },
  { label: "標準報酬月額", v: ["260,000", "260,000", "260,000", "260,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["12,805", "12,805", "14,911", "14,911"] },
  { label: "子ども・子育て支援金", v: ["299", "299", "299", "299"] },
  { label: "厚生年金保険料", v: ["23,790", "23,790", "23,790", "23,790"] },
  { label: "雇用保険料", v: ["1,250", "1,250", "1,250", "1,250"] },
  { label: "社会保険料 合計（月）", v: ["38,144", "38,144", "40,250", "40,250"], strong: true },
  { label: "社会保険料等控除後の給与等の金額", v: ["211,856", "211,856", "209,750", "209,750"] },
  { label: "源泉所得税（令和9年分 月額表・甲欄）", v: ["4,590", "2,980", "4,520", "2,910"] },
  { label: "源泉所得税（令和8年分 月額表・甲欄）", v: ["4,770", "3,150", "4,700", "3,080"] },
  { label: "住民税（年税額÷12）", v: ["約9,633", "約6,675", "約9,425", "約6,467"] },
  { label: "給与明細の手取り：住民税あり（令和9年分の表）", v: ["197,633", "202,201", "195,805", "200,373"], strong: true },
  { label: "給与明細の手取り：住民税なし（令和9年分の表）", v: ["207,266", "208,876", "205,230", "206,840"], strong: true },
  { label: "（参考）住民税あり・令和8年分の表", v: ["197,453", "202,031", "195,625", "200,203"] },
  { label: "（参考）住民税なし・令和8年分の表", v: ["207,086", "208,706", "205,050", "206,670"] },
  { label: "年間の手取り÷12", v: ["200,006", "204,581", "198,217", "202,792"], strong: true },
];

// 年額（当サイト算出）。同じ4列
const annualRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（25万円×12か月）", v: ["3,000,000", "3,000,000", "3,000,000", "3,000,000"] },
  { label: "社会保険料 合計", v: ["457,728", "457,728", "483,000", "483,000"] },
  { label: "給与所得（年収－給与所得控除98万円）", v: ["2,020,000", "2,020,000", "2,020,000", "2,020,000"] },
  { label: "所得税の課税所得", v: ["522,000", "142,000", "497,000", "117,000"] },
  { label: "所得税の年税額（復興特別所得税を含む）", v: ["26,600", "7,200", "25,300", "5,900"], strong: true },
  { label: "住民税の課税所得", v: ["1,132,000", "802,000", "1,107,000", "777,000"] },
  { label: "住民税の年額（均等割・森林環境税を含む）", v: ["115,600", "80,100", "113,100", "77,600"], strong: true },
  { label: "手取り（年間）", v: ["2,400,072", "2,454,972", "2,378,600", "2,433,500"], strong: true },
  { label: "手取り率", v: ["80.0％", "81.8％", "79.3％", "81.1％"] },
];

// 源泉徴収額の12か月合計と年税額の差（当サイト算出）
const gensenRows: { label: string; r8: string; r9: string; year: string; d8: string; d9: string }[] = [
  { label: "40歳未満・扶養0人", r8: "57,240", r9: "55,080", year: "26,600", d8: "30,640", d9: "28,480" },
  { label: "40歳未満・扶養1人", r8: "37,800", r9: "35,760", year: "7,200", d8: "30,600", d9: "28,560" },
  { label: "40歳以上・扶養0人", r8: "56,400", r9: "54,240", year: "25,300", d8: "31,100", d9: "28,940" },
  { label: "40歳以上・扶養1人", r8: "36,960", r9: "34,920", year: "5,900", d8: "31,060", d9: "29,020" },
];

// 月収別の比較（40歳未満・扶養0人・賞与なし、当サイト算出）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額", v: ["200,000", "220,000", "260,000", "280,000", "300,000"] },
  { label: "社会保険料（月）", v: ["29,380", "32,318", "38,144", "41,132", "44,070"] },
  { label: "源泉所得税（令和9年分 月額表・甲欄）", v: ["3,090", "3,740", "4,590", "5,510", "6,160"] },
  { label: "住民税（年税額÷12）", v: ["約7,008", "約8,125", "約9,633", "約11,433", "約12,542"] },
  { label: "給与明細の手取り：住民税あり", v: ["160,522", "175,817", "197,633", "221,925", "237,228"], strong: true },
  { label: "給与明細の手取り：住民税なし", v: ["167,530", "183,942", "207,266", "233,358", "249,770"], strong: true },
  { label: "年間の手取り", v: ["1,952,840", "2,137,384", "2,400,072", "2,691,616", "2,876,260"] },
  { label: "年間の手取り÷12", v: ["162,737", "178,115", "200,006", "224,301", "239,688"], strong: true },
  { label: "手取り率（年間）", v: ["81.4％", "81.0％", "80.0％", "80.1％", "79.9％"] },
  { label: "（参考）40歳以上の給与明細の手取り：住民税あり", v: ["159,060", "174,297", "195,805", "219,882", "235,160"] },
  { label: "（参考）40歳以上の年間の手取り÷12", v: ["161,358", "176,617", "198,217", "222,375", "237,625"] },
];

export default function NetMonthly25manPage() {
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
          { name: "月収25万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          月収25万円の手取りは約20万円｜40歳以上・扶養あり・入社1年目（住民税なし）の違いを当サイトが計算
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月10日（源泉徴収税額表は2026年12月12日）</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収25万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの40歳未満の会社員（協会けんぽ加入・賞与なし）の場合、額面の月収25万円の手取りは、住民税が差し引かれる月の給与明細で約19.8万円（19万7,633円）、住民税がかからない入社1年目で約20.7万円（20万7,266円）です（当サイト算出）。年齢・扶養・住民税の有無による幅は約19.6万〜20.9万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料3万8,144円、所得税4,590円（令和9年分の源泉徴収税額表・月額表の甲欄、復興特別所得税を含む）、住民税約9,633円（年11万5,600円の12分の1）です</li>
              <li>・40歳以上は介護保険料が加わり、給与明細の手取りは約19.6万円（19万5,805円）です。扶養が1人いる場合は約20.2万円（40歳未満、20万2,201円）です</li>
              <li>・毎月の所得税は年税額（2万6,600円）を12で割った額より多く、年末調整で約2.7万円が還付される計算です。還付分を含めた年間の手取り÷12は約20.0万円（20万6円）です</li>
              <li>・月収25万円は標準報酬月額26万円の等級の下限にあたり、実際の給与より1万円高い額で社会保険料が計算されます</li>
              <li>・協会けんぽ東京支部の令和8年度の料率、子ども・子育て支援金（0.23％）、令和8年分・令和9年分の所得税の基礎控除（104万円）を反映した目安です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の「月給25万円」は、税金や社会保険料を差し引く前の額面の金額です。転職先の条件を比べるときや、入社後の生活費を見積もるときには、実際に振り込まれる手取り額を把握しておく必要があります。本記事では、協会けんぽ・日本年金機構・厚生労働省が公表している令和8年度の料率と、e-Gov 法令検索に掲載されている所得税法・租税特別措置法・地方税法の条文（源泉徴収税額表を含みます）を2026年12月10日に確認し、月収25万円の手取りを当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、毎月の給与明細の手取りに焦点を当てています。年収を起点にした計算は<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>・<Link href="/knowledge/take-home-350man/" className="text-blue-600 hover:underline">年収350万円の手取り</Link>で、同じ前提条件によりご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月10日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
            "厚生労働省 令和8年度の雇用保険料率",
            "所得税法 別表第二（源泉徴収税額表 月額表）・第83条・第84条・第86条・第89条（e-Gov 法令検索）",
            "租税特別措置法 第41条の16の2（e-Gov 法令検索）",
            "地方税法 第314条の2・第314条の6（e-Gov 法令検索）",
            "東京都主税局 個人住民税",
            "厚生労働省 令和7年賃金構造基本統計調査 結果の概況",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">「月収25万円の手取り」の2つの考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月の手取りには次の2つの考え方があり、金額が異なります。本記事では両方を計算しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>考え方</th>
                  <th className={th}>計算方法</th>
                  <th className={th}>月収25万円の場合（40歳未満・扶養なし）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>① 毎月の給与明細の手取り</td><td className={td}>月収－社会保険料－源泉徴収税額表（月額表・甲欄）の所得税－住民税（特別徴収額）</td><td className={td}>住民税あり：197,633円<br />住民税なし：207,266円</td></tr>
                <tr><td className={td}>② 年間の手取り÷12</td><td className={td}>（年収－社会保険料－所得税の年税額－住民税の年額）÷12</td><td className={td}>200,006円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。①の所得税は令和9年分（2027年1月から適用）の月額表によります。住民税は年税額を12で割った概算です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ①と②の差は、主に所得税の扱いによるものです。毎月の給与から差し引かれる所得税は源泉徴収税額表で決まる額で、1年間の年税額よりも多く差し引かれ、年末調整で差額が還付されます。①の毎月の手取りに年末調整の還付額を加えて12で割ると、②とほぼ同じ金額になります。普段の生活費の見積もりには①、年間の収支の見積もりには②が適しています。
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
                <tr><td className={td}>収入</td><td className={td}>額面の月収25万円を毎月支給（賞与なし）。給与収入のみ（副業・不動産・株式などの所得なし）</td></tr>
                <tr><td className={td}>住所・健康保険</td><td className={td}>東京都特別区（23区）に住み、全国健康保険協会（協会けんぽ）東京支部に加入</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>扶養</td><td className={td}>扶養0人（独身）と扶養1人の2通り。扶養1人は、70歳未満の控除対象配偶者、または一般の控除対象扶養親族（16歳以上19歳未満または23歳以上70歳未満）1人とします。両者の控除額は同じです</td></tr>
                <tr><td className={td}>住民税</td><td className={td}>あり（前年も同じ月収だった場合）となし（前年に所得がない入社1年目など）の2通り</td></tr>
                <tr><td className={td}>源泉徴収</td><td className={td}>「給与所得者の扶養控除等申告書」を提出している場合の甲欄。令和9年分（2027年1月から）と令和8年分（2026年12月まで）の月額表</td></tr>
                <tr><td className={td}>年税額の計算</td><td className={td}>社会保険料：令和8年度の料率が12か月続くものとして計算<br />所得税：令和8年分の規定（基礎控除104万円は令和9年分も同じ）<br />住民税：上記の所得に対して翌年度に課される額</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除・基礎控除・配偶者控除または扶養控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            扶養0人・40歳未満の年額の計算結果は、<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>の「賞与なし（月25万円×12か月）」の列と同じ値（40歳未満240万72円、40歳以上237万8,600円）になることを確認しています。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率・等級・税額表（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月10日に公式の資料で確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>厚生年金保険料率</td><td className={td}>18.3％</td><td className={td}>日本年金機構 厚生年金保険料額表・協会けんぽ 同上</td></tr>
                <tr><td className={td}>標準報酬月額（本記事で使うもの）</td><td className={td}>報酬月額19万5,000〜21万円未満：20万円、21万〜23万円未満：22万円、23万〜25万円未満：24万円、<strong>25万〜27万円未満：26万円</strong>、27万〜29万円未満：28万円、29万〜31万円未満：30万円</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準報酬月額26万円の折半額</td><td className={td}>健康保険1万2,805円（介護保険料を含む場合1万4,911円）、子ども・子育て支援金299円、厚生年金2万3,790円</td><td className={td}>同上</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>源泉徴収税額表（月額表・甲欄）<br />社会保険料等控除後の給与等の金額 21万1,000円以上21万3,000円未満</td><td className={td}>令和8年分：扶養親族等0人4,770円・1人3,150円<br />令和9年分：所得税法 別表第二では0人4,500円・1人2,920円（復興特別所得税を含まない額。含めると0人4,590円・1人2,980円）</td><td className={td}>国税庁 給与所得の源泉徴収税額表（令和8年分）・所得税法 別表第二（2027年1月1日施行版）</td></tr>
                <tr><td className={td}>同 20万9,000円以上21万1,000円未満（40歳以上）</td><td className={td}>令和8年分：0人4,700円・1人3,080円<br />令和9年分：別表第二では0人4,430円・1人2,850円（含めると0人4,520円・1人2,910円）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>給与所得控除（収入360万円以下）</td><td className={td}>収入金額×30％＋8万円（収入660万円未満は所得税法別表第五により、収入金額を4,000円単位に切り捨てて計算）</td><td className={td}>所得税法 第28条・別表第五</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分・令和9年分）</td><td className={td}>合計所得金額489万円以下：104万円（所得税法第86条の62万円に、租税特別措置法第41条の16の2の42万円を加算）</td><td className={td}>所得税法 第86条・租税特別措置法 第41条の16の2</td></tr>
                <tr><td className={td}>配偶者控除・扶養控除（所得税）</td><td className={td}>控除対象配偶者（本人の合計所得金額900万円以下）・一般の控除対象扶養親族：各38万円</td><td className={td}>所得税法 第83条・第84条</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得195万円以下：5％、195万円超330万円以下：10％など7段階</td><td className={td}>所得税法 第89条</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法 第13条</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除・配偶者控除・扶養控除</td><td className={td}>基礎控除43万円（合計所得金額2,400万円以下）、配偶者控除・一般の扶養控除各33万円</td><td className={td}>地方税法 第314条の2</td></tr>
                <tr><td className={td}>住民税の調整控除（合計課税所得金額200万円以下）</td><td className={td}>人的控除額の差（基礎控除5万円＋配偶者または一般の扶養親族1人につき5万円）と合計課税所得金額のいずれか少ない額の5％（都民税2％、区市町村民税3％）</td><td className={td}>地方税法 第314条の6・東京都主税局</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。国税庁のホームページは2026年12月9日から一時停止中で、本記事の確認日には閲覧できなかったため、所得税は e-Gov 法令検索の条文で確認しています。基礎控除の令和8年分の金額は令和8年12月1日に施行され、令和8年分と令和9年分に適用されます。令和10年分以後の基礎控除は、租税特別措置法第41条の16の2で異なる規定になっています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。雇用保険料は等級ではなく実際の支給額（25万円）に1,000分の5を掛けて1,250円です。源泉徴収税額表は「社会保険料等控除後の給与等の金額」で引くため、月収25万円から社会保険料3万8,144円を差し引いた21万1,856円の行を使います。健康保険料・厚生年金保険料は標準報酬月額に料率を掛けて計算するため、扶養している家族の有無では変わりません。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収25万円の手取り（年齢・扶養・住民税の有無別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月10日、Pythonで計算）。給与明細の手取りは1円未満を四捨五入しています。住民税は年税額を12で割った概算で、実際の各月の額は市区町村からの通知によります（端数は最初の月にまとめて徴収されるため、6月の額はほかの月と異なることがあります）。</p>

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
            <li>月収25万円を標準報酬月額の等級表に当てはめると、「25万円以上27万円未満」の26万円です。</li>
            <li>26万円に健康保険料率9.85％・子ども・子育て支援金率0.23％・厚生年金保険料率18.3％のそれぞれ半分を掛け、月1万2,805円・299円・2万3,790円となります。雇用保険料1,250円を加えた社会保険料は月3万8,144円です。</li>
            <li>月収から社会保険料を引いた21万1,856円を源泉徴収税額表（月額表）の「21万1,000円以上21万3,000円未満」の行に当てはめ、甲欄・扶養親族等0人の所得税は令和9年分で4,590円（令和8年分で4,770円）です（いずれも復興特別所得税を含む）。</li>
            <li>年収300万円から給与所得控除98万円を引いた給与所得は202万円です。社会保険料45万7,728円と基礎控除104万円を引いた課税所得52万2,000円に5％を掛け、復興特別所得税2.1％を加えて100円未満を切り捨てた年税額は2万6,600円です。</li>
            <li>住民税の課税所得は、基礎控除43万円を引いて113万2,000円です。区民税6％・都民税4％から調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えた年額は11万5,600円、12で割ると月約9,633円です。</li>
            <li>給与明細の手取りは、25万円－3万8,144円－4,590円－約9,633円＝約19万7,633円です。住民税がない場合は20万7,266円です。</li>
          </ol>
        </section>

        <section id="first-year" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社1年目と2年目以降の違い（住民税）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は、その年の1月1日に住んでいる市区町村が前年の所得をもとに計算し、会社員の場合は6月から翌年5月までの12回に分けて給与から天引きされます（東京都主税局「個人住民税」）。前年に所得がない新卒の方は、入社1年目の給与から住民税が差し引かれません。月収25万円・40歳未満・扶養0人の場合、当サイトの計算では次のように変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時期（4月入社の新卒の例）</th>
                  <th className={th}>天引きされる住民税</th>
                  <th className={thr}>給与明細の手取り（月）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>1年目の4月〜2年目の5月</td><td className={td}>なし</td><td className={tdr}>207,266</td></tr>
                <tr><td className={td}>2年目の6月〜3年目の5月</td><td className={td}>1年目（4〜12月の9か月分）の所得に対する住民税：年74,500円（月約6,208円）</td><td className={tdr}>約201,058</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>3年目の6月以降（前年も12か月同じ月収の場合）</td><td className={td}>年115,600円（月約9,633円）</td><td className={tdr}>197,633</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。所得税はいずれも令和9年分の月額表（甲欄・扶養親族等0人、復興特別所得税を含む）の4,590円で計算しています。2028年以後の源泉徴収税額表と基礎控除は令和9年分と異なる可能性があるため、2年目・3年目の手取りは目安です。1年目9か月分の社会保険料は、毎月3万8,144円を9回差し引いたものとして計算しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            1年目の4〜12月に月収25万円を受け取った場合、年収は225万円、給与所得は149万3,600円です。当サイトの計算では、1年目の所得税の年税額は5,600円で、毎月の源泉徴収額の合計4万1,310円（4,590円×9か月）との差の3万5,710円が年末調整で還付される計算です。転職者の場合は、前年に前の勤務先で得た所得に対する住民税が引き続き天引きされるため、入社直後から住民税が差し引かれます。転職の年の住民税の徴収方法は<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="gensen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の源泉徴収額と年税額÷12の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月の給与から差し引かれる所得税は、源泉徴収税額表（月額表）の金額です。所得税法の別表第二の金額に、復興特別所得税（所得税の額の2.1％）を加えた額が差し引かれます。表による毎月の額は概算で、1年間の合計は年税額と一致せず、年末調整で精算されます。月収25万円の場合の12か月の源泉徴収額の合計と年税額を比べると、次のとおりです（単位：円）。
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。年税額は令和8年分の規定（基礎控除104万円）で計算しており、令和9年分も基礎控除は同じ104万円です。差は年末調整で還付される額の目安で、生命保険料控除などを申告した場合はさらに増えます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満・扶養0人の場合、令和9年分の月額表による毎月の所得税は4,590円で、年税額を12で割った約2,217円の約2倍です。令和9年分の表の値は令和8年分より月180円少なくなっていますが、それでも年末調整で約2万8,480円が還付される計算です。給与明細の手取り19万7,633円を12か月分合計し、この還付額を加えると240万76円となり、年間の手取り240万72円とほぼ一致します（差の4円は住民税を12で割った際の端数です）。年末調整は通常12月または翌年1月の給与で行われるため、その月の手取りはほかの月より多くなります。
          </p>
        </section>

        <section id="dependents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">扶養が1人いる場合の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者控除または一般の扶養控除の対象となる家族が1人いる場合、所得税では38万円（所得税法第83条・第84条）、住民税では33万円（地方税法第314条の2）が所得から差し引かれます。当サイトの計算では、月収25万円・40歳未満で次の差が生じました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>毎月の源泉所得税：令和9年分の月額表で4,590円から2,980円へ、月1,610円少なくなります</li>
            <li>住民税：年11万5,600円から8万100円へ、年3万5,500円（月あたり約2,958円）少なくなります</li>
            <li>所得税の年税額：2万6,600円から7,200円へ、年1万9,400円少なくなります</li>
            <li>給与明細の手取り（住民税あり）：19万7,633円から20万2,201円へ、月4,568円多くなります</li>
            <li>年間の手取り：240万72円から245万4,972円へ、年5万4,900円多くなります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            健康保険の被扶養者がいても、協会けんぽの健康保険料は標準報酬月額で決まるため、保険料は変わりません。配偶者控除の対象となるには配偶者の合計所得金額などの要件があり、配偶者に収入がある場合は配偶者特別控除となって控除額が変わることがあります。16歳未満の子どもは扶養控除の対象外のため、本記事の「扶養1人」には当たりません。
          </p>
        </section>

        <section id="grade" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収24万9,000円のほうが手取りが多くなる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収25万円は、標準報酬月額26万円の等級（25万円以上27万円未満）のちょうど下限にあたります。1,000円少ない月収24万9,000円では等級が1つ下の24万円（23万円以上25万円未満）となり、当サイトの計算では次のようになりました（40歳未満・扶養0人、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>月収</th>
                  <th className={thr}>標準報酬月額</th>
                  <th className={thr}>社会保険料（月）</th>
                  <th className={thr}>給与明細の手取り（住民税あり）</th>
                  <th className={thr}>年間の手取り</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>249,000</td><td className={tdr}>240,000</td><td className={tdr}>35,301</td><td className={tdr}>199,187</td><td className={tdr}>2,418,388</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>250,000</td><td className={tdr}>260,000</td><td className={tdr}>38,144</td><td className={tdr}>197,633</td><td className={tdr}>2,400,072</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。給与明細の手取りは令和9年分の月額表（24万9,000円の場合は社会保険料等控除後21万3,699円で4,670円）で計算しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収が1,000円増えて25万円になると、社会保険料は月2,843円（年3万4,116円）増え、年間の手取りは1万8,316円少なくなります。月収25万円では実際の給与より1万円高い26万円、24万9,000円では9,000円低い24万円で保険料が計算されるためです。ただし、厚生年金の給付額は標準報酬月額をもとに計算されるため、保険料が多いことが一概に不利とはいえません。また、標準報酬月額は原則として4〜6月の報酬（残業代や通勤手当を含みます）の平均で決まるため、月給が同じでも、4〜6月の残業代が多いと等級が上がることがあります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収20万・22万・28万・30万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、月収20万〜30万円の手取りを計算しました（40歳未満・扶養0人・賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>月収20万円</th>
                  <th className={thr}>月収22万円</th>
                  <th className={thr}>月収25万円</th>
                  <th className={thr}>月収28万円</th>
                  <th className={thr}>月収30万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。源泉所得税は令和9年分の月額表（甲欄・扶養親族等0人）です。月収28万円・30万円の給与明細の手取りの計算に使った月額表の行は、社会保険料等控除後23万6,000円以上23万9,000円未満、25万4,000円以上25万7,000円未満です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            給与明細の手取り（住民税あり）は、月収22万円から25万円に3万円増えると2万1,826円（増えた額の72.8％）増え、25万円から28万円に3万円増えると2万4,312円（81.0％）増えました（当サイト算出）。22万円から25万円で増える割合が小さいのは、月収22万円が標準報酬月額22万円（実際の給与と同額）であるのに対し、25万円では実際より1万円高い26万円で保険料が計算されるためです。手取りの月額を比べる際は、月収の差だけでなく、標準報酬月額の等級の当てはまり方も影響します。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収25万円の年収換算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与がない場合、月収25万円の年収は25万円×12か月＝300万円です。賞与がある場合は、その分だけ年収が増えます。求人票に「月給25万円・賞与年2回」などと書かれている場合は、賞与の支給実績（何か月分か）を確認したうえで年収を見積もることをおすすめします。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>賞与なし・年収300万円の手取りと、月給20万円＋賞与30万円×2回の例：<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link></li>
            <li>年収350万円（月29万1,666円相当）の手取り：<Link href="/knowledge/take-home-350man/" className="text-blue-600 hover:underline">年収350万円の手取り</Link></li>
            <li>年間の手取りから必要な年収を逆算する方法：<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link></li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            求人票の「年収」は額面の金額で、「所得」は年収から給与所得控除を差し引いた金額です。月収25万円・賞与なしの場合、年収300万円に対して給与所得は202万円になります。用語の違いは<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="statistics" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金統計の中での月収25万円の位置</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「令和7年賃金構造基本統計調査 結果の概況」では、短時間労働者を除く一般労働者の賃金（所定内給与額：残業代などを含まない2025年6月分の給与、額面）が公表されています。月収25万円と比べると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>月収25万円との差</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>男女計 20〜24歳</td><td className={tdr}>242,800</td><td className={tdr}>月収25万円が7,200円多い</td></tr>
                <tr><td className={td}>男女計 25〜29歳</td><td className={tdr}>279,400</td><td className={tdr}>月収25万円が29,400円少ない</td></tr>
                <tr><td className={td}>男女計 年齢計</td><td className={tdr}>340,600</td><td className={tdr}>月収25万円が90,600円少ない</td></tr>
                <tr><td className={td}>男性 年齢計</td><td className={tdr}>373,400</td><td className={tdr}>月収25万円が123,400円少ない</td></tr>
                <tr><td className={td}>女性 年齢計</td><td className={tdr}>285,900</td><td className={tdr}>月収25万円が35,900円少ない</td></tr>
                <tr><td className={td}>男女計 学歴別：高校（年齢計）</td><td className={tdr}>297,200</td><td className={tdr}>月収25万円が47,200円少ない</td></tr>
                <tr><td className={td}>男女計 学歴別：大学（年齢計）</td><td className={tdr}>396,300</td><td className={tdr}>月収25万円が146,300円少ない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査 結果の概況」第2表（性、年齢階級別賃金）・第3表（学歴別賃金）（2026年12月10日確認）。統計表は千円単位で、円単位に換算しています。「月収25万円との差」は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月収25万円は、20〜24歳の平均（24万2,800円）をやや上回り、25〜29歳の平均（27万9,400円）を下回る水準で、年齢計の平均34万600円の約73％にあたります（当サイト算出）。統計の所定内給与額は残業代を含まないため、残業代を含めた月収25万円と比べる場合は、統計の値より実際の基本給の水準が低いことになります。また、統計は平均値であり、企業規模や地域による差もあります。年齢別・IT職種別の月収は<Link href="/knowledge/average-monthly-income/" className="text-blue-600 hover:underline">平均月収はいくら？</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額の等級と源泉徴収税額表は、本記事の計算に必要な範囲を公式の資料から入力しています。源泉徴収税額表の値は、e-Gov 法令検索の所得税法（2026年12月1日施行版と2027年1月1日施行版）の別表第二から取り出し、1.021を掛けて10円未満を四捨五入して復興特別所得税を含む額にしています。令和8年分は、この方法の額が国税庁の令和8年分の税額表（Wayback の保存版）と一致することを確認しました。令和9年分の国税庁の税額表は確認日に閲覧できなかったため換算した値で、実際の税額表とは異なる可能性があります。給与所得の計算は年収220万円以上360万円以下の範囲に限っています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR, ROUND_HALF_UP

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

# 標準報酬月額（報酬月額の下限, 標準報酬月額）。協会けんぽ東京支部 令和8年度保険料額表の該当部分
GRADES = [(195000, 200000), (210000, 220000), (230000, 240000), (250000, 260000),
          (270000, 280000), (290000, 300000), (310000, 320000)]

# 源泉徴収税額表（月額表）甲欄の該当行：(以上, 未満): (令和8年分 0人, 1人, 令和9年分 0人, 1人)
# 所得税法 別表第二の金額（所得税のみ）。1.021を掛けて10円未満を四捨五入し、復興特別所得税を含む額にして使う
# （令和8年分は、この方法の額が国税庁の令和8年分の税額表と一致することを確認済み）
GENSEN = {(169000, 171000): (3200, 1620, 3030, 1450), (185000, 187000): (3760, 2180, 3590, 2010),
          (187000, 189000): (3830, 2250, 3660, 2080), (209000, 211000): (4600, 3020, 4430, 2850),
          (211000, 213000): (4670, 3090, 4500, 2920), (213000, 215000): (4740, 3160, 4570, 2990),
          (236000, 239000): (5560, 3980, 5400, 3810), (251000, 254000): (6090, 4500, 5920, 4340),
          (254000, 257000): (6190, 4610, 6030, 4440)}


def std_of(monthly):
    return [s for lo, s in GRADES if monthly >= lo][-1]


def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)


def gensen(after, deps, year):
    for (lo, hi), v in GENSEN.items():
        if lo <= after < hi:
            law = v[deps + (0 if year == 8 else 2)]
            return int((D(law) * D("1.021") / 10).quantize(D(1), rounding=ROUND_HALF_UP)) * 10


def calc(monthly, age40, deps):
    std = std_of(monthly)
    hr = HEALTH + (CARE if age40 else 0)
    soc_m = (half(D(std) * hr / 2) + half(D(std) * CHILD / 2)
             + half(D(std) * PENSION / 2) + half(D(monthly) * EMPLOY))
    gross, social = monthly * 12, soc_m * 12
    a = gross // 4000 * 4000                          # 給与所得（所得税法別表第五の方法）
    kyuyo = int(a * D("0.7")) - 80000 if gross <= 3600000 else int(a * D("0.8")) - 440000
    taxable = max(0, (kyuyo - social - 1040000 - 380000 * deps) // 1000 * 1000)
    base = int(taxable * D("0.05")) if taxable <= 1949000 else int(taxable * D("0.10")) - 97500
    income_tax = int(base * D("1.021")) // 100 * 100  # 復興特別所得税2.1%込み
    r_taxable = max(0, (kyuyo - social - 430000 - 330000 * deps) // 1000 * 1000)
    diff = 50000 + 50000 * deps                       # 人的控除額の差（基礎＋扶養）
    adj = min(diff, r_taxable) if r_taxable <= 2000000 else max(diff - (r_taxable - 2000000), 50000)
    ku = (int(r_taxable * D("0.06")) - int(adj * D("0.03"))) // 100 * 100
    to = (int(r_taxable * D("0.04")) - int(adj * D("0.02"))) // 100 * 100
    resident = ku + to + 3000 + 1000 + 1000           # 均等割 区3,000・都1,000、森林環境税1,000
    take = gross - social - income_tax - resident
    g8, g9 = gensen(monthly - soc_m, deps, 8), gensen(monthly - soc_m, deps, 9)
    return [std, soc_m, income_tax, resident, take, round(take / 12),
            g8, g9, round(monthly - soc_m - g9 - resident / 12), monthly - soc_m - g9]


for m in (200000, 220000, 249000, 250000, 280000, 300000):
    for age40 in (False, True):
        for deps in (0, 1):
            print(m, "40歳以上" if age40 else "40歳未満", f"扶養{deps}人", calc(m, age40, deps))

# 計算例：4月入社で1年目に月25万円を9か月受け取った場合（40歳未満・扶養0人、令和9年分の表と規定）
gross, social = 250000 * 9, 38144 * 9
a = gross // 4000 * 4000
kyuyo = int(a * D("0.7")) - 80000
taxable = (kyuyo - social - 1040000) // 1000 * 1000
income_tax = int(int(taxable * D("0.05")) * D("1.021")) // 100 * 100
r_taxable = (kyuyo - social - 430000) // 1000 * 1000
resident = ((int(r_taxable * D("0.06")) - 1500) // 100 * 100
            + (int(r_taxable * D("0.04")) - 1000) // 100 * 100 + 5000)
g9 = gensen(250000 - 38144, 0, 9)
print("1年目9か月", gross, social, kyuyo, income_tax, g9 * 9, g9 * 9 - income_tax, resident)`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月10日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`200000 40歳未満 扶養0人 [200000, 29380, 10500, 84100, 1952840, 162737, 3270, 3090, 160522, 167530]
200000 40歳未満 扶養1人 [200000, 29380, 0, 48600, 1998840, 166570, 1650, 1480, 165090, 169140]
200000 40歳以上 扶養0人 [200000, 31000, 9500, 82200, 1936300, 161358, 3270, 3090, 159060, 165910]
200000 40歳以上 扶養1人 [200000, 31000, 0, 46700, 1981300, 165108, 1650, 1480, 163628, 167520]
220000 40歳未満 扶養0人 [220000, 32318, 17300, 97500, 2137384, 178115, 3910, 3740, 175817, 183942]
220000 40歳未満 扶養1人 [220000, 32318, 0, 62000, 2190184, 182515, 2300, 2120, 180395, 185562]
220000 40歳以上 扶養0人 [220000, 34100, 16200, 95200, 2119400, 176617, 3840, 3670, 174297, 182230]
220000 40歳以上 扶養1人 [220000, 34100, 0, 59700, 2171100, 180925, 2230, 2050, 178875, 183850]
249000 40歳未満 扶養0人 [240000, 35301, 27900, 118100, 2418388, 201532, 4840, 4670, 199187, 209029]
249000 40歳未満 扶養1人 [240000, 35301, 8500, 82600, 2473288, 206107, 3230, 3050, 203766, 210649]
249000 40歳以上 扶養0人 [240000, 37245, 26700, 115800, 2398560, 199880, 4770, 4590, 197515, 207165]
249000 40歳以上 扶養1人 [240000, 37245, 7300, 80300, 2453460, 204455, 3150, 2980, 202083, 208775]
250000 40歳未満 扶養0人 [260000, 38144, 26600, 115600, 2400072, 200006, 4770, 4590, 197633, 207266]
250000 40歳未満 扶養1人 [260000, 38144, 7200, 80100, 2454972, 204581, 3150, 2980, 202201, 208876]
250000 40歳以上 扶養0人 [260000, 40250, 25300, 113100, 2378600, 198217, 4700, 4520, 195805, 205230]
250000 40歳以上 扶養1人 [260000, 40250, 5900, 77600, 2433500, 202792, 3080, 2910, 200373, 206840]
280000 40歳未満 扶養0人 [280000, 41132, 37600, 137200, 2691616, 224301, 5680, 5510, 221925, 233358]
280000 40歳未満 扶養1人 [280000, 41132, 18200, 101700, 2746516, 228876, 4060, 3890, 226503, 234978]
280000 40歳以上 扶養0人 [280000, 43400, 36200, 134500, 2668500, 222375, 5680, 5510, 219882, 231090]
280000 40歳以上 扶養1人 [280000, 43400, 16800, 99000, 2723400, 226950, 4060, 3890, 224460, 232710]
300000 40歳未満 扶養0人 [300000, 44070, 44400, 150500, 2876260, 239688, 6320, 6160, 237228, 249770]
300000 40歳未満 扶養1人 [300000, 44070, 25000, 115000, 2931160, 244263, 4710, 4530, 241817, 251400]
300000 40歳以上 扶養0人 [300000, 46500, 42900, 147600, 2851500, 237625, 6220, 6040, 235160, 247460]
300000 40歳以上 扶養1人 [300000, 46500, 23500, 112100, 2906400, 242200, 4590, 4430, 239728, 249070]
1年目9か月 2250000 343296 1493600 5600 41310 35710 74500`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">各行の並びは、月収、年齢区分、扶養の人数、標準報酬月額、社会保険料（月）、所得税の年税額、住民税の年額、年間の手取り、年間の手取り÷12、源泉所得税（令和8年分の表）、源泉所得税（令和9年分の表）、給与明細の手取り（住民税あり・令和9年分の表）、給与明細の手取り（住民税なし・令和9年分の表）です。最終行は、年収、社会保険料、給与所得、所得税の年税額、源泉徴収額の合計、年末調整の還付額、翌年度の住民税の順です。同じ計算を、源泉徴収税額表を法令データから直接読み込む別のプログラムでも行い、結果が一致することを確認しています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>月収25万円に残業代や手当が含まれる場合：月によって支給額が変わると、源泉所得税と雇用保険料も月ごとに変わります</li>
            <li>扶養控除等申告書を提出していない場合：源泉徴収税額表の乙欄が適用され、毎月の所得税が甲欄より多くなります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、地震保険料控除がある場合：課税所得が減り、年末調整の還付額が増えます。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で翌年度の住民税が軽減されます</li>
            <li>退職して次の入社まで期間が空く場合：国民健康保険や任意継続に切り替わり、保険料が変わります。<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保の選び方</Link>をご覧ください</li>
            <li>2028年以後：令和10年分以後の所得税の基礎控除は令和8年分・令和9年分と異なる規定になっているため、所得税と源泉徴収税額表が変わる見込みです</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収別の手取り：<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>・<Link href="/knowledge/take-home-350man/" className="text-blue-600 hover:underline">年収350万円の手取り</Link>・<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link></li>
            <li>月の手取りから必要な年収を逆算：<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link></li>
            <li>年齢別・IT職種別の平均月収（公的統計）：<Link href="/knowledge/average-monthly-income/" className="text-blue-600 hover:underline">平均月収はいくら？</Link></li>
            <li>収入・所得・手取りの用語の違い：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link></li>
            <li>転職の年の住民税の徴収方法：<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月10日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>e-Gov 法令検索「所得税法」（2026年12月1日施行版。第28条・第83条・第84条・第86条・第89条、別表第二・別表第五）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「所得税法」（2027年1月1日施行版。別表第二）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033/20270101_508AC0000000012</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和8年分）月額表」（国税庁ホームページ停止中のため Wayback の保存版（2026年11月21日保存）で確認）：<a href="https://web.archive.org/web/20261121142112/https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20261121142112/https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/01-07.pdf</a></li>
          <li>e-Gov 法令検索「租税特別措置法」（第41条の16の2）：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法」（第13条）：<a href="https://laws.e-gov.go.jp/law/423AC0000000117" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/423AC0000000117</a></li>
            <li>e-Gov 法令検索「地方税法」（第314条の2・第314条の6）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査 結果の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除・No.1410 給与所得控除（2026年12月10日時点では国税庁ホームページが一時停止中のため閲覧できず、同じ内容を上記の法令で確認しています）：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a>・<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収300万円の手取りはいくら？", href: "/knowledge/take-home-300man/" },
              { name: "年収350万円の手取り", href: "/knowledge/take-home-350man/" },
              { name: "平均月収はいくら？", href: "/knowledge/average-monthly-income/" },
              { name: "住民税と転職", href: "/knowledge/residence-tax/" },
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
