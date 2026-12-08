import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収750万円の手取りはいくら？控除の内訳・40歳以上の介護保険料・月の手取りを当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収750万円（東京都・独身・協会けんぽ加入）の手取りを令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約559.3万〜563.5万円、月平均約46.6万〜47.0万円です。控除の内訳と年収700万・800万円との比較も掲載しています。";
const URL = "/knowledge/take-home-750man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収750万円の手取りと控除の内訳（賞与の有無・年齢別）" },
  { id: "monthly", label: "月の手取りと給与・賞与1回あたりの社会保険料" },
  { id: "bonus", label: "賞与の配分による手取りの違い" },
  { id: "compare", label: "年収700万・800万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収750万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約559.3万〜563.5万円（手取り率74.6〜75.1％）です。40歳未満で賞与なしの場合は563万4,764円、40歳以上で賞与なしの場合は559万2,800円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収750万円の月の手取りはいくらですか？",
    a: "年間の手取りを12で割った月平均は、40歳未満で約46.96万円、40歳以上で約46.61万円です（賞与なしの場合）。賞与なし（月62万5,000円）の場合、毎月の給与から天引きされる社会保険料は9万1,103円（40歳以上は9万6,125円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月までの12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収750万円の所得税と住民税はいくらですか？",
    a: "40歳未満・賞与なしの場合、当サイトの計算では所得税（復興特別所得税を含む）が年35万7,000円、住民税（均等割・森林環境税を含む）が年41万5,000円です。所得税の課税所得は388万6,000円で、税率20％の区分（330万円〜694.9万円）に当たります（国税庁 No.2260）。40歳以上は介護保険料の分だけ課税所得が減り、所得税34万4,700円、住民税40万9,000円です。",
  },
  {
    q: "40歳以上になると年収750万円の手取りはどのくらい減りますか？",
    a: "40歳から64歳までは介護保険料（協会けんぽの料率1.62％、本人負担はその半分）が健康保険料に加わります。当サイトの計算では、賞与なしの場合の介護保険料は年6万264円で、所得税・住民税が合わせて1万8,300円減るため、手取りの減少は年4万1,964円でした。",
  },
  {
    q: "年収750万円は賞与がある場合とない場合で手取りが変わりますか？",
    a: "当サイトの計算では、月62万5,000円×12か月（賞与なし）と、月給47万5,000円×12か月＋賞与90万円×2回（賞与あり）の手取りの差は年12円で、実質的に同じでした。どちらも標準報酬月額が実際の月給より5,000円低い等級に当てはまり、保険料の計算の基礎となる額の年間合計が744万円で一致するためです。月給45万円×12か月＋賞与105万円×2回の場合は、手取りが年5,716円（40歳未満）多くなりました。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（c1200.py の calc・even の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["7,500,000", "7,500,000", "7,500,000", "7,500,000"] },
  { label: "標準報酬月額（健康保険・厚生年金）", v: ["620,000", "620,000", "470,000", "470,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["366,420", "426,684", "366,414", "426,678"] },
  { label: "子ども・子育て支援金", v: ["8,556", "8,556", "8,550", "8,550"] },
  { label: "厚生年金保険料", v: ["680,760", "680,760", "680,760", "680,760"] },
  { label: "雇用保険料", v: ["37,500", "37,500", "37,500", "37,500"] },
  { label: "社会保険料 合計", v: ["1,093,236", "1,153,500", "1,093,224", "1,153,488"], strong: true },
  { label: "給与所得（年収×90％－110万円）", v: ["5,650,000", "5,650,000", "5,650,000", "5,650,000"] },
  { label: "所得税の課税所得（基礎控除67万円）", v: ["3,886,000", "3,826,000", "3,886,000", "3,826,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["357,000", "344,700", "357,000", "344,700"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["4,126,000", "4,066,000", "4,126,000", "4,066,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["415,000", "409,000", "415,000", "409,000"], strong: true },
  { label: "差し引かれる額の合計", v: ["1,865,236", "1,907,200", "1,865,224", "1,907,188"] },
  { label: "手取り（年間）", v: ["5,634,764", "5,592,800", "5,634,776", "5,592,812"], strong: true },
  { label: "手取り率", v: ["75.1％", "74.6％", "75.1％", "74.6％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約469,600", "約466,100", "約469,600", "約466,100"] },
];

// 年収700万円・800万円は /knowledge/take-home-700man/・/knowledge/take-home-800man/ の掲載値（同じプログラムで再計算し一致を確認）。いずれも賞与なし
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月額（賞与なし）", v: ["583,333前後", "625,000", "666,667前後"] },
  { label: "標準報酬月額（健康保険／厚生年金）", v: ["590,000／590,000", "620,000／620,000", "680,000／650,000（上限）"] },
  { label: "給与所得", v: ["5,200,000", "5,650,000", "6,100,000"] },
  { label: "社会保険料 40歳未満", v: ["1,039,644", "1,093,236", "1,164,960"] },
  { label: "所得税 40歳未満", v: ["276,100", "357,000", "434,400"] },
  { label: "住民税 40歳未満", v: ["375,500", "415,000", "453,000"] },
  { label: "手取り 40歳未満", v: ["5,308,756（75.8％）", "5,634,764（75.1％）", "5,947,640（74.3％）"], strong: true },
  { label: "社会保険料 40歳以上", v: ["1,096,992", "1,153,500", "1,231,056"] },
  { label: "所得税 40歳以上", v: ["264,500", "344,700", "420,700"] },
  { label: "住民税 40歳以上", v: ["369,700", "409,000", "446,200"] },
  { label: "手取り 40歳以上", v: ["5,268,808（75.3％）", "5,592,800（74.6％）", "5,902,044（73.8％）"], strong: true },
];

// 上の比較表の差額（当サイト算出）
const stepRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "社会保険料の増加", v: ["53,592", "71,724", "56,508", "77,556"] },
  { label: "所得税の増加", v: ["80,900", "77,400", "80,200", "76,000"] },
  { label: "住民税の増加", v: ["39,500", "38,000", "39,300", "37,200"] },
  { label: "手取りの増加", v: ["326,008（65.2％）", "312,876（62.6％）", "323,992（64.8％）", "309,244（61.8％）"], strong: true },
];

export default function TakeHome750manPage() {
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
          { name: "年収750万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収750万円の手取りはいくら？控除の内訳・40歳以上の介護保険料・月の手取りを当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月9日 | 公式資料の確認日: 2026年12月9日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収750万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収750万円の手取りは年間約559.3万〜563.5万円（手取り率74.6〜75.1％）です（当サイト算出）。月平均に直すと約46.6万〜47.0万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月62万5,000円×12か月）：手取り563万4,764円。差し引かれる額は社会保険料109.3万円、所得税35.7万円、住民税41.5万円です</li>
              <li>・40歳以上は介護保険料が加わり、同じ条件で手取りは559万2,800円（年4万1,964円少ない）になります</li>
              <li>・月給47万5,000円×12か月＋賞与90万円×2回の場合も、手取りは賞与なしとほぼ同じ（差は年12円）でした</li>
              <li>・所得税の税率は20％の区分です。年収700万円から750万円への増加では、増えた50万円のうち32万6,008円が手取りとして残ります</li>
              <li>・扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          年収750万円は、年収700万円台の求人や、700万円から800万円への昇給・転職を検討する際に比較の基準となる水準です。求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、生活設計には手取り額の確認が欠かせません。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、年収750万円の手取り額と控除の内訳を当サイトで計算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>と数値を並べて比較できるよう、前提条件と計算方法をそろえています。年収700万円・800万円に必要なスキルや役職は、<Link href="/salary/700man/" className="text-blue-600 hover:underline">年収700万円のエンジニア</Link>・<Link href="/salary/800man/" className="text-blue-600 hover:underline">年収800万円のエンジニア</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月9日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険の保険料・賞与の保険料",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260",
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
            手取り額は、住んでいる地域、加入している健康保険、年齢、家族構成、賞与の配分によって変わります。本記事では、年収700万円・800万円の手取りの記事と同じ次の条件で計算しています。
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
                <tr><td className={td}>家族構成</td><td className={td}>独身・扶養する家族なし（本人は障害者に該当しない）</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月62万5,000円×12か月（合計750万円）<br />賞与あり：月給47万5,000円×12か月＋賞与90万円×2回（賞与計180万円）<br />参考：月給45万円×12か月＋賞与105万円×2回（賞与計210万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます（東京都主税局）。本記事では、2026年の年収750万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。2026年1〜3月分の社会保険料には令和7年度の料率が適用され、子ども・子育て支援金は4月分からの徴収であるため、2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料は労使折半のため、従業員が負担するのは料率の半分です。次の料率・金額は、2026年12月9日に各公式サイトの該当ページを開いて確認しました。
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
                <tr><td className={td}>健康保険料率（協会けんぽ東京支部）</td><td className={td}>9.85％</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>介護保険料率（40〜64歳）</td><td className={td}>1.62％（健康保険料率と合わせて11.47％）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>子ども・子育て支援金率</td><td className={td}>0.23％（令和8年4月分から）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>厚生年金保険料率</td><td className={td}>18.3％</td><td className={td}>日本年金機構 厚生年金保険の保険料</td></tr>
                <tr><td className={td}>標準報酬月額（本記事で使う等級）</td><td className={td}>報酬月額42.5万〜45.5万円：44万円、45.5万〜48.5万円：47万円、60.5万〜63.5万円：62万円。厚生年金は63.5万円以上が65万円（上限）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準賞与額</td><td className={td}>賞与額の1,000円未満を切り捨てた額。上限は健康保険・介護保険・子ども・子育て支援金が年度累計573万円、厚生年金が1か月150万円</td><td className={td}>同上・日本年金機構</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（令和8年分）</td><td className={td}>給与収入660万円超850万円以下：収入金額×10％＋110万円（年収750万円で185万円）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円超655万円以下：67万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得330万〜694.9万円：20％（控除額42万7,500円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>最高43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>本記事の条件では最低額の2,500円（都民税1,000円、区市町村民税1,500円）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。国税庁 No.1410によると、令和8年分の給与所得控除の金額は令和8年12月1日に施行され、令和8年分および令和9年分に適用されます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収750万円の手取りと控除の内訳（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前提条件の4つの組み合わせについて、健康保険料・厚生年金保険料・雇用保険料などの社会保険料と、所得税、住民税を順に計算した結果です（単位：円）。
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月9日、Pythonで計算）。賞与なしは月62万5,000円×12か月、賞与ありは月給47万5,000円×12か月＋賞与90万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月62万5,000円は「60万5,000円以上63万5,000円未満」の62万円、月給47万5,000円は「45万5,000円以上48万5,000円未満」の47万円で、いずれも健康保険・厚生年金で同じ等級です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額に同じ料率を掛けます。</li>
            <li>雇用保険料は、実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収750万円に「収入金額×10％＋110万円」の給与所得控除（185万円）を適用し、給与所得565万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税67万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の20％の区分（控除額42万7,500円）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
            <li>住民税は、区民税6％・都民税4％からそれぞれ調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満・賞与なしの場合、差し引かれる額186万5,236円の内訳は、社会保険料が109万3,236円（58.6％）、住民税が41万5,000円（22.2％）、所得税が35万7,000円（19.1％）です。社会保険料のうち最も大きいのは厚生年金保険料の68万760円で、年収の9.1％に当たります。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月の手取りと給与・賞与1回あたりの社会保険料</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間の手取りを12で割った月平均は、賞与なしの場合で40歳未満が約46万9,600円、40歳以上が約46万6,100円です。給与明細で確認しやすいよう、給与・賞与の支給1回ごとに天引きされる社会保険料を示します（単位：円）。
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
                <tr><td className={td}>月62万5,000円 40歳未満</td><td className={tdr}>30,535</td><td className={tdr}>713</td><td className={tdr}>56,730</td><td className={tdr}>3,125</td><td className={tdr}>91,103</td></tr>
                <tr><td className={td}>月62万5,000円 40歳以上</td><td className={tdr}>35,557</td><td className={tdr}>713</td><td className={tdr}>56,730</td><td className={tdr}>3,125</td><td className={tdr}>96,125</td></tr>
                <tr><td className={td}>月給47万5,000円 40歳未満</td><td className={tdr}>23,147</td><td className={tdr}>540</td><td className={tdr}>43,005</td><td className={tdr}>2,375</td><td className={tdr}>69,067</td></tr>
                <tr><td className={td}>月給47万5,000円 40歳以上</td><td className={tdr}>26,954</td><td className={tdr}>540</td><td className={tdr}>43,005</td><td className={tdr}>2,375</td><td className={tdr}>72,874</td></tr>
                <tr><td className={td}>賞与90万円 40歳未満</td><td className={tdr}>44,325</td><td className={tdr}>1,035</td><td className={tdr}>82,350</td><td className={tdr}>4,500</td><td className={tdr}>132,210</td></tr>
                <tr><td className={td}>賞与90万円 40歳以上</td><td className={tdr}>51,615</td><td className={tdr}>1,035</td><td className={tdr}>82,350</td><td className={tdr}>4,500</td><td className={tdr}>139,500</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額62万円・47万円の「折半額」の欄（端数は50銭以下切り捨て）と一致することを確認しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            賞与なしの場合、月62万5,000円から社会保険料9万1,103円（40歳以上は9万6,125円）が差し引かれ、さらに所得税の源泉徴収と住民税の特別徴収が差し引かれます。住民税41万5,000円を12か月で割ると月約3万4,600円です。実際の住民税の月額は区市町村が決める特別徴収税額によります。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与の配分による手取りの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ年収750万円でも、月給と賞与の配分によって標準報酬月額が変わり、社会保険料が変わります。3つの配分で計算した結果は次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>配分</th>
                  <th className={thr}>標準報酬月額</th>
                  <th className={thr}>保険料の計算の基礎となる額（年間）</th>
                  <th className={thr}>社会保険料 40歳未満</th>
                  <th className={thr}>手取り 40歳未満</th>
                  <th className={thr}>手取り 40歳以上</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>月62万5,000円×12か月（賞与なし）</td><td className={tdr}>620,000</td><td className={tdr}>7,440,000</td><td className={tdr}>1,093,236</td><td className={tdr}>5,634,764</td><td className={tdr}>5,592,800</td></tr>
                <tr><td className={td}>月給47万5,000円×12か月＋賞与90万円×2回</td><td className={tdr}>470,000</td><td className={tdr}>7,440,000</td><td className={tdr}>1,093,224</td><td className={tdr}>5,634,776</td><td className={tdr}>5,592,812</td></tr>
                <tr><td className={td}>月給45万円×12か月＋賞与105万円×2回</td><td className={tdr}>440,000</td><td className={tdr}>7,380,000</td><td className={tdr}>1,084,720</td><td className={tdr}>5,640,480</td><td className={tdr}>5,598,902</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。保険料の計算の基礎となる額は「標準報酬月額×12＋標準賞与額の合計」で、健康保険・厚生年金に共通です（本記事の例では上限に達しません）。雇用保険料はいずれも実際の支給額にもとづき年3万7,500円です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月62万5,000円は標準報酬月額62万円、月給47万5,000円は47万円に当てはまり、いずれも実際の月給より5,000円低い等級です。賞与の保険料は1,000円未満を切り捨てた実額で計算されるため、2つの配分では保険料の計算の基礎となる額が年744万円で一致し、手取りの差は端数処理による12円にとどまりました。一方、月給45万円は標準報酬月額44万円（実際の月給より1万円低い等級）に当てはまるため、計算の基礎となる額が6万円少なくなり、社会保険料が年8,516円減ります。所得税・住民税は合わせて2,800円増えるため、手取りは年5,716円（40歳以上は6,102円）多くなりました。差の向きと大きさは月給がどの等級のどの位置にあるかで変わるため、賞与の割合が大きいほど手取りが多くなるとは限りません。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収700万・800万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで計算した賞与なしの場合の比較です。年収700万円は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>、年収800万円は<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>に掲載している値で、当サイトが本記事のプログラムで再計算し、一致することを確認しています（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収700万円</th>
                  <th className={thr}>年収750万円</th>
                  <th className={thr}>年収800万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。かっこ内は手取り率です。所得税の基礎控除はいずれも67万円です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">年収が50万円増えたときの手取りの増え方</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>700万→750万円 40歳未満</th>
                  <th className={thr}>750万→800万円 40歳未満</th>
                  <th className={thr}>700万→750万円 40歳以上</th>
                  <th className={thr}>750万→800万円 40歳以上</th>
                </tr>
              </thead>
              <tbody>
                {stepRows.map((r) => (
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（比較表の各年収の値の差）。かっこ内は年収の増加額50万円のうち手取りとして残る割合です。いずれも賞与なしの場合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            700万円から750万円への増加では手取りが32万6,008円（65.2％）増えますが、750万円から800万円への増加では31万2,876円（62.6％）にとどまります（40歳未満）。給与所得の増加はどちらも45万円ですが、750万円から800万円では健康保険の標準報酬月額が62万円から68万円に上がり、厚生年金も上限の65万円に達するため、社会保険料の増加が5万3,592円から7万1,724円に大きくなります。社会保険料が増えた分だけ課税所得の増加は小さくなり、所得税・住民税の増加はやや少なくなっていますが、社会保険料の増加を相殺するほどではありません。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収750万円の手取り率は約75％です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの手取り率は75.1％で、年収700万円（75.8％）と800万円（74.3％）のほぼ中間です。額面の約4分の1が社会保険料と税金として差し引かれ、そのうち約6割を社会保険料が占めます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">所得税は20％の区分で、実際の税額は課税所得の約9％です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の税率は、年収ではなく課税所得（給与所得から社会保険料控除・基礎控除などを引いた額）で決まります。年収750万円・40歳未満・賞与なしの課税所得は388万6,000円で、20％の区分（330万円〜694.9万円）に当たります。速算表の控除額があるため、所得税額（復興特別所得税を除く）は課税所得の約9.0％の34万9,700円です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">月給62万5,000円は厚生年金の上限の1つ手前の等級です</h3>
          <p className="text-slate-600 leading-relaxed">
            厚生年金の標準報酬月額は、報酬月額63万5,000円以上で上限の65万円になります（協会けんぽ 保険料額表の注記）。賞与なしの年収750万円（月62万5,000円）は上限の1つ手前の62万円の等級で、年収800万円（月66万6,667円）では上限の65万円に達します。転職で年収750万円前後の求人を比べる場合は、額面の差だけでなく手取りの差で比較すると条件の違いを把握しやすくなります。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額は、協会けんぽの保険料額表で該当する等級を確認して入力しています。年収700万円・800万円の手取りの記事に掲載している値も、このプログラムで再計算して一致することを確認しました。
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
        sb = b // 1000 * 1000              # 標準賞与額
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
    income_tax = int(base * D("1.021")) // 100 * 100   # 復興特別所得税2.1%込み
    r_taxable = max(0, (kyuyo - social - 430000) // 1000 * 1000)
    ku = (int(r_taxable * D("0.06")) - 1500) // 100 * 100
    to = (int(r_taxable * D("0.04")) - 1000) // 100 * 100
    resident = ku + to + 3000 + 1000 + 1000   # 均等割 区3,000・都1,000、森林環境税1,000
    take = gross - social - income_tax - resident
    return [gross, health, child, pension, employ, social, kyuyo, kiso,
            taxable, income_tax, r_taxable, resident, take]

def even(annual):  # 賞与なし：12回の支給額の合計を年収に一致させる
    m = annual // 12
    return [m] * 11 + [annual - m * 11]

cases = {
    "750万円 賞与なし": (even(7500000), [], 620000),
    "750万円 賞与あり": ([475000] * 12, [900000, 900000], 470000),
    "750万円 賞与あり(配分2)": ([450000] * 12, [1050000, 1050000], 440000),
}
for name, (pays, bonuses, std) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月9日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`750万円 賞与なし 40歳未満 [7500000, 366420, 8556, 680760, 37500, 1093236, 5650000, 670000, 3886000, 357000, 4126000, 415000, 5634764] 75.1%
750万円 賞与なし 40歳以上 [7500000, 426684, 8556, 680760, 37500, 1153500, 5650000, 670000, 3826000, 344700, 4066000, 409000, 5592800] 74.6%
750万円 賞与あり 40歳未満 [7500000, 366414, 8550, 680760, 37500, 1093224, 5650000, 670000, 3886000, 357000, 4126000, 415000, 5634776] 75.1%
750万円 賞与あり 40歳以上 [7500000, 426678, 8550, 680760, 37500, 1153488, 5650000, 670000, 3826000, 344700, 4066000, 409000, 5592812] 74.6%
750万円 賞与あり(配分2) 40歳未満 [7500000, 363464, 8486, 675270, 37500, 1084720, 5650000, 670000, 3895000, 358800, 4135000, 416000, 5640480] 75.2%
750万円 賞与あり(配分2) 40歳以上 [7500000, 423242, 8486, 675270, 37500, 1144498, 5650000, 670000, 3835000, 346600, 4075000, 410000, 5598902] 74.7%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。詳しくは<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">転職時の健康保険</Link>をご覧ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>配偶者や子どもを扶養している場合：配偶者控除・扶養控除により所得税・住民税が減ります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>賞与の配分が異なる場合：本記事の「賞与の配分による手取りの違い」のとおり、標準報酬月額が変わり社会保険料が変わります。賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>でご紹介しています</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額は原則として4〜6月の報酬の平均で決まるため、等級が上がり、社会保険料が増えることがあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算したほかの年収の手取り：<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link></li>
            <li>年収700万円・800万円に必要なスキル・役職：<Link href="/salary/700man/" className="text-blue-600 hover:underline">年収700万円のエンジニア</Link>・<Link href="/salary/800man/" className="text-blue-600 hover:underline">年収800万円のエンジニア</Link></li>
            <li>年代別の年収：<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収</Link>・<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収</Link></li>
            <li>収入と所得の違い：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link></li>
            <li>年収交渉の進め方：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">エンジニア転職の年収交渉ガイド</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月9日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表」：<a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08</a></li>
            <li>全国健康保険協会「健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険の保険料」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>日本年金機構「従業員に賞与を支給したときの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html</a></li>
            <li>厚生労働省「令和8年度 雇用保険料率のご案内」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>総務省「個人住民税」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収700万円の手取りはいくら？", href: "/knowledge/take-home-700man/" },
              { name: "年収800万円の手取りはいくら？", href: "/knowledge/take-home-800man/" },
              { name: "年収800万円のエンジニアに必要なスキル・役職・職種", href: "/salary/800man/" },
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
