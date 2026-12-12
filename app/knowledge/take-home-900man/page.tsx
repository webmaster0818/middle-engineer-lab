import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収900万円の手取りはいくら？給与所得控除の上限・所得税の税率区分と年収850万〜1000万円の比較を当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収900万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約649.2万〜661.6万円です。所得税の税率区分が上がる年収の目安と、年収850万〜1000万円の比較も掲載しています。";
const URL = "/knowledge/take-home-900man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収900万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "rules", label: "年収900万円で上限・区分に達している3つの規定" },
  { id: "bracket", label: "所得税の税率区分と「課税所得900万円」の違い" },
  { id: "compare", label: "年収850万・950万・1000万円との比較" },
  { id: "bonus", label: "賞与の有無で手取りが年7万円余り変わる理由" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収900万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約649.2万〜661.6万円（手取り率72.1〜73.5％）です。40歳未満で賞与なしの場合は661万5,812円、40歳以上で賞与なしの場合は656万5,112円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収900万円の月の手取りはいくらですか？",
    a: "賞与なし（月75万円）で40歳未満の場合、年間の手取りを12で割ると月約55.1万円です。毎月の給与から天引きされる社会保険料は10万1,024円（40歳以上は10万7,099円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収900万円だと所得税の税率は23％や33％になりますか？",
    a: "本記事の前提ではどちらにもならず、20％の区分です。所得税の税率は年収ではなく「課税される所得金額」で決まり、23％は課税所得695万円超900万円以下の部分、33％は900万円超1,800万円以下の部分に適用されます（所得税法第89条・国税庁 No.2260）。年収900万円・40歳未満・賞与なしの課税所得は521万7,000円です。当サイトが1万円刻みで計算したところ、同じ前提で課税所得が695万円に達するのは年収約1,083万円（40歳以上は約1,095万円）からでした。",
  },
  {
    q: "年収900万円の場合、賞与がある場合とない場合で手取りは変わりますか？",
    a: "当サイトの計算では、月75万円×12か月（賞与なし）のほうが、月給56万2,500円×12か月＋賞与112万5,000円×2回（賞与あり）より手取りが年7万3,548円多くなりました（40歳未満）。賞与なしの場合は月給が厚生年金の標準報酬月額の上限65万円を超え、超えた部分に厚生年金保険料がかからないためです。賞与ありの場合は厚生年金保険料が年10万7,054円多くなる一方、将来の厚生年金の額の計算の基礎となる額も多くなります。",
  },
  {
    q: "年収850万円から900万円に上がると、手取りはどのくらい増えますか？",
    a: "40歳未満・賞与なしの場合、当サイトの計算では手取りは629万6,600円から661万5,812円へ31万9,212円増えます。年収の増加額50万円のうち手取りとして残るのは63.8％で、900万円から950万円への増加（65.8％）や800万円から850万円への増加（69.8％）より低くなります。給与収入850万円を超えると給与所得控除が上限の195万円に達し、所得税の基礎控除も67万円から62万円に下がるためです。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["9,000,000", "9,000,000", "9,000,000", "9,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["750,000", "750,000", "560,000", "560,000"] },
  { label: "標準報酬月額（厚生年金）", v: ["650,000（上限）", "650,000（上限）", "560,000", "560,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["443,244", "516,144", "441,772", "514,430"] },
  { label: "子ども・子育て支援金", v: ["10,344", "10,344", "10,316", "10,316"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "820,754", "820,754"] },
  { label: "雇用保険料", v: ["45,000", "45,000", "44,994", "44,994"] },
  { label: "社会保険料 合計", v: ["1,212,288", "1,285,188", "1,317,836", "1,390,494"], strong: true },
  { label: "給与所得（年収－給与所得控除の上限195万円）", v: ["7,050,000", "7,050,000", "7,050,000", "7,050,000"] },
  { label: "所得税の課税所得（基礎控除62万円）", v: ["5,217,000", "5,144,000", "5,112,000", "5,039,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["628,800", "613,900", "607,300", "592,400"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["5,407,000", "5,334,000", "5,302,000", "5,229,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["543,100", "535,800", "532,600", "525,300"], strong: true },
  { label: "差し引かれる額の合計", v: ["2,384,188", "2,434,888", "2,457,736", "2,508,194"] },
  { label: "手取り（年間）", v: ["6,615,812", "6,565,112", "6,542,264", "6,491,806"], strong: true },
  { label: "手取り率", v: ["73.5％", "72.9％", "72.7％", "72.1％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約551,300", "約547,100", "約545,200", "約541,000"] },
];

// calc.py の実行結果（いずれも賞与なし）。800万・850万円は /knowledge/take-home-800man/、1000万円は /knowledge/take-home-1000man/ の値と一致
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月額（年収÷12）", v: ["666,667前後", "708,333前後", "750,000", "791,667前後", "833,333前後"] },
  { label: "標準報酬月額（健康保険／厚生年金）", v: ["680,000／650,000", "710,000／650,000", "750,000／650,000", "790,000／650,000", "830,000／650,000"] },
  { label: "給与所得控除", v: ["1,900,000", "1,950,000", "1,950,000（上限）", "1,950,000（上限）", "1,950,000（上限）"] },
  { label: "給与所得", v: ["6,100,000", "6,550,000", "7,050,000", "7,550,000", "8,050,000"] },
  { label: "所得税の基礎控除（令和8年分）", v: ["670,000", "670,000", "620,000", "620,000", "620,000"] },
  { label: "所得税の課税所得 40歳未満", v: ["4,265,000", "4,694,000", "5,217,000", "5,691,000", "6,164,000"] },
  { label: "社会保険料 40歳未満", v: ["1,164,960", "1,185,600", "1,212,288", "1,238,976", "1,265,676"] },
  { label: "所得税 40歳未満", v: ["434,400", "522,000", "628,800", "725,600", "822,200"] },
  { label: "住民税 40歳未満", v: ["453,000", "495,800", "543,100", "590,500", "637,800"] },
  { label: "手取り 40歳未満", v: ["5,947,640（74.3％）", "6,296,600（74.1％）", "6,615,812（73.5％）", "6,944,924（73.1％）", "7,274,324（72.7％）"], strong: true },
  { label: "手取り 40歳以上", v: ["5,902,044（73.8％）", "6,248,488（73.5％）", "6,565,112（72.9％）", "6,891,536（72.5％）", "7,218,348（72.2％）"], strong: true },
];

// 上の比較表の差額（当サイト算出・40歳未満）
const stepRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収の増加額", v: ["500,000", "500,000", "500,000", "500,000"] },
  { label: "給与所得の増加", v: ["450,000", "500,000", "500,000", "500,000"] },
  { label: "所得税の基礎控除の変化", v: ["なし（67万円）", "67万円→62万円", "なし（62万円）", "なし（62万円）"] },
  { label: "社会保険料の増加", v: ["20,640", "26,688", "26,688", "26,700"] },
  { label: "所得税の増加", v: ["87,600", "106,800", "96,800", "96,600"] },
  { label: "住民税の増加", v: ["42,800", "47,300", "47,400", "47,300"] },
  { label: "手取りの増加", v: ["348,960（69.8％）", "319,212（63.8％）", "329,112（65.8％）", "329,400（65.9％）"], strong: true },
];

// 当サイト算出（calc.py、賞与なし・1万円刻み）
const bracketRows: { label: string; rate: string; under40: string; over40: string }[] = [
  { label: "330万円超695万円以下", rate: "20％", under40: "年収900万円（課税所得521万7,000円）はこの区分", over40: "年収900万円（課税所得514万4,000円）はこの区分" },
  { label: "695万円超900万円以下", rate: "23％", under40: "年収約1,083万円から", over40: "年収約1,095万円から" },
  { label: "900万円超1,800万円以下", rate: "33％", under40: "年収約1,301万円から", over40: "年収約1,312万円から" },
];

export default function TakeHome900manPage() {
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
          { name: "年収900万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収900万円の手取りはいくら？給与所得控除の上限・所得税の税率区分と年収850万〜1000万円の比較を当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収900万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収900万円の手取りは年間約649.2万〜661.6万円（手取り率72.1〜73.5％）です（当サイト算出）。月あたりに直すと約54.1万〜55.1万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月75万円×12か月）：手取り661万5,812円。差し引かれる額は社会保険料121.2万円、所得税62.9万円、住民税54.3万円です</li>
              <li>・40歳以上は介護保険料が加わり、同じ条件で手取りは656万5,112円（年約5.1万円少ない）になります</li>
              <li>・年収900万円では、給与所得控除が上限の195万円、厚生年金の標準報酬月額が上限の65万円に達し、所得税の基礎控除は62万円です</li>
              <li>・所得税の税率は20％の区分です。33％がかかるのは「課税所得」900万円超の部分で、年収900万円とは別の基準です</li>
              <li>・扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          年収900万円は、エンジニアがテックリードやプロジェクトマネージャーなどの立場で目指すことの多い水準です。給与収入が850万円を超えると、給与所得控除が上限に達するなど、所得税の計算の仕組みが年収800万円台前半とは一部変わります。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・東京都主税局の公表資料と、e-Gov法令検索で確認した所得税法・地方税法の条文（2026年12月13日時点）を使い、年収900万円の手取り額を当サイトで計算しました。あわせて、所得税の税率区分が20％から23％・33％に上がるのが年収いくらからかを、同じ前提で計算しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          年収900万円に届く役職や到達ルートについては、<Link href="/salary/900man/" className="text-blue-600 hover:underline">年収900万円のエンジニアに必要なスキル・役職・職種</Link>でご説明しています。本記事は、その年収を得た場合に実際に受け取る金額の計算に絞っています。同じ方法で計算した<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険の保険料",
            "厚生労働省 令和8年度の雇用保険料率",
            "所得税法 第28条・第86条・第89条（e-Gov法令検索）",
            "国税庁 タックスアンサー No.1410・No.1411・No.1199・No.2260",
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
            手取り額は、住んでいる地域、加入している健康保険、年齢、家族構成、賞与の配分によって変わります。本記事は、<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>と同じ条件で計算しており、年収どうしを直接比べられるようにしています。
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月75万円×12か月<br />賞与あり：月給56万2,500円×12か月＋賞与112万5,000円×2回（年収の16分の1を月給とし、賞与は月給の2か月分を年2回）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。賞与ありの配分は、年収800万円・1000万円の記事と同じ比率（月給×16＝年収）にしています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課されるため、本記事では2026年の年収900万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収のため、2026年中に実際に差し引かれた額とは少し異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            給与収入が850万円を超えるため、23歳未満の扶養親族がいる場合などは「所得金額調整控除」の対象になります（国税庁 No.1411）。控除額は（給与収入－850万円）×10％で、年収900万円では5万円です。本記事の前提（独身・扶養なし・本人は障害者に該当しない）では対象外のため、計算に含めていません。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料は労使折半のため、従業員が負担するのは料率の半分です。税制は、国税庁のタックスアンサーに加えて、e-Gov法令検索で2026年12月13日時点の所得税法・地方税法の条文を確認しています。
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
                <tr><td className={td}>厚生年金保険料率</td><td className={td}>18.3％（平成29年9月から固定）</td><td className={td}>日本年金機構 厚生年金保険の保険料</td></tr>
                <tr><td className={td}>標準報酬月額（本記事で使う等級）</td><td className={td}>報酬月額54.5万〜57.5万円：56万円、73万〜77万円：75万円。厚生年金は63.5万円以上が65万円（32等級・上限）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）・日本年金機構</td></tr>
                <tr><td className={td}>標準賞与額</td><td className={td}>賞与額の1,000円未満を切り捨てた額。厚生年金は支給1回につき150万円が上限</td><td className={td}>日本年金機構</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（令和8年分）</td><td className={td}>給与収入660万円超850万円以下：収入金額×10％＋110万円、850万円超：195万円（上限）</td><td className={td}>所得税法第28条第3項・国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円超655万円以下：67万円、655万円超2,350万円以下：62万円</td><td className={td}>国税庁 No.1199（62万円は所得税法第86条第1項第1号）</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得330万円超695万円以下：20％、695万円超900万円以下：23％、900万円超1,800万円以下：33％など7段階</td><td className={td}>所得税法第89条・国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>前年の合計所得金額2,400万円以下：43万円</td><td className={td}>地方税法第314条の2第2項</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合、算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。国税庁 No.1410によると、令和8年分の給与所得控除の金額は令和8年12月1日に施行されます。所得税の基礎控除のうち合計所得金額655万円以下の上乗せ分（67万円など）は、国税庁 No.1199の表によっています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収900万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月13日、Pythonで計算）。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            年収900万円の計算で、年収800万円の場合と異なる点は次の3つです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>給与所得は「年収×90％－110万円」ではなく、年収から給与所得控除の上限195万円を引いた705万円です。</li>
            <li>給与所得（合計所得金額）が655万円を超えるため、所得税の基礎控除は67万円ではなく62万円です。住民税の基礎控除は43万円で変わりません。</li>
            <li>賞与ありの場合も月給56万2,500円が厚生年金の上限65万円を下回るため、標準報酬月額は健康保険・厚生年金とも56万円です。賞与なし（月75万円）の場合だけ、健康保険75万円・厚生年金65万円と等級が分かれます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほかの手順（標準報酬月額×料率の半分×12か月、雇用保険料は支給額×1,000分の5、課税所得の1,000円未満切り捨て、所得税は復興特別所得税2.1％を加えて100円未満切り捨て、住民税は区民税6％・都民税4％から調整控除を引いて均等割と森林環境税5,000円を加算）は、年収800万円・1000万円の記事と同じです。
          </p>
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
                <tr><td className={td}>月75万円 40歳未満</td><td className={tdr}>36,937</td><td className={tdr}>862</td><td className={tdr}>59,475</td><td className={tdr}>3,750</td><td className={tdr}>101,024</td></tr>
                <tr><td className={td}>月75万円 40歳以上</td><td className={tdr}>43,012</td><td className={tdr}>862</td><td className={tdr}>59,475</td><td className={tdr}>3,750</td><td className={tdr}>107,099</td></tr>
                <tr><td className={td}>月給56万2,500円 40歳未満</td><td className={tdr}>27,580</td><td className={tdr}>644</td><td className={tdr}>51,240</td><td className={tdr}>2,812</td><td className={tdr}>82,276</td></tr>
                <tr><td className={td}>月給56万2,500円 40歳以上</td><td className={tdr}>32,116</td><td className={tdr}>644</td><td className={tdr}>51,240</td><td className={tdr}>2,812</td><td className={tdr}>86,812</td></tr>
                <tr><td className={td}>賞与112万5,000円 40歳未満</td><td className={tdr}>55,406</td><td className={tdr}>1,294</td><td className={tdr}>102,937</td><td className={tdr}>5,625</td><td className={tdr}>165,262</td></tr>
                <tr><td className={td}>賞与112万5,000円 40歳以上</td><td className={tdr}>64,519</td><td className={tdr}>1,294</td><td className={tdr}>102,937</td><td className={tdr}>5,625</td><td className={tdr}>174,375</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額の健康保険・子ども・子育て支援金・厚生年金は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額75万円・56万円・65万円の「折半額」の欄（端数は50銭以下切り捨て）と一致することを確認しています。賞与は標準賞与額112万5,000円に料率の半分を掛け、同じ方法で端数を処理しています。</p>
        </section>

        <section id="rules" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収900万円で上限・区分に達している3つの規定</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収900万円は、手取りの計算に関わる3つの規定がいずれも年収800万円とは別の段階に入っている水準です。2026年12月13日に、e-Gov法令検索の所得税法（令和8年12月1日施行の改正を反映した版）と公式サイトで確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規定</th>
                  <th className={th}>条文・公式の記載</th>
                  <th className={th}>年収900万円での当てはまり方</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得控除の上限</td><td className={td}>所得税法第28条第3項第4号：収入金額が850万円を超える場合は195万円</td><td className={td}>上限に達しており、給与所得は900万円－195万円＝705万円。仮に「収入金額×10％＋110万円」の式が続いた場合の200万円より5万円少ない控除額です</td></tr>
                <tr><td className={td}>所得税の基礎控除</td><td className={td}>所得税法第86条第1項第1号：合計所得金額2,350万円以下は62万円。国税庁 No.1199では、令和8年分は489万円超655万円以下が67万円、655万円超2,350万円以下が62万円</td><td className={td}>合計所得金額705万円のため62万円。年収850万円（合計所得金額655万円）の67万円より5万円少なくなります</td></tr>
                <tr><td className={td}>厚生年金の標準報酬月額の上限</td><td className={td}>日本年金機構：1等級（8万8千円）から32等級（65万円）まで</td><td className={td}>月75万円のうち65万円を超える10万円には厚生年金保険料がかからず、従業員負担は月5万9,475円で一定です。健康保険は上限（139万円）に達しておらず、75万円で計算します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトが各出典の該当箇所を整理したものです。給与収入だけの場合、合計所得金額は給与所得と同じ額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このため、年収850万円を超えた部分では、増えた給与収入がそのまま給与所得に加わり、厚生年金保険料も増えません。当サイトの計算では、年収900万円から950万円への50万円の増加に対して、社会保険料の増加は2万6,688円（健康保険・子ども・子育て支援金・雇用保険の分）にとどまり、所得税が9万6,800円、住民税が4万7,400円増えています。増えた収入には、所得税20％（復興特別所得税を含めて20.42％）と住民税10％がほぼそのままかかる形になります。
          </p>
        </section>

        <section id="bracket" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">所得税の税率区分と「課税所得900万円」の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税法第89条の税率表では、33％の税率は「九百万円を超え千八百万円以下の金額」に適用されます。この900万円は、給与収入（年収）ではなく、給与所得から社会保険料控除・基礎控除などを差し引いた課税所得の金額です。年収900万円・40歳未満・賞与なしの課税所得は521万7,000円で、税率は20％の区分です。所得税は超過累進税率のため、上の区分の税率は、課税所得のうちその区分を超えた部分にだけかかります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、本記事と同じ前提（賞与なし・各年収の月額に応じた標準報酬月額）で年収を1万円刻みで増やして計算し、課税所得が23％・33％の区分に入る年収を求めました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>課税所得の区分</th>
                  <th className={th}>税率</th>
                  <th className={th}>40歳未満</th>
                  <th className={th}>40歳以上</th>
                </tr>
              </thead>
              <tbody>
                {bracketRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={td}>{r.rate}</td>
                    <td className={td}>{r.under40}</td>
                    <td className={td}>{r.over40}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（calc.py、2026年12月13日実行）。税率区分は所得税法第89条・国税庁 No.2260。年収は1万円刻みで、課税所得がその区分の下限を初めて超える年収を示しています。扶養控除やiDeCoなどがあると、区分が上がる年収はこれより高くなります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            年収900万円の課税所得（521万7,000円）は、23％の区分が始まる695万円まで173万3,000円の余裕があります。同じ前提の<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円</Link>でも課税所得は616万4,000円で、20％の区分です。住民税の所得割は課税所得にかかわらず10％です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収850万・950万・1000万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の年収800万円から1000万円までを50万円刻みで計算しました（単位：円）。年収800万円・850万円・1000万円の値は、<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>の記事の計算結果と一致しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収800万円</th>
                  <th className={thr}>年収850万円</th>
                  <th className={thr}>年収900万円</th>
                  <th className={thr}>年収950万円</th>
                  <th className={thr}>年収1000万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。かっこ内は手取り率です。年収850万円の給与所得控除は、850万円×10％＋110万円＝195万円で、上限と同じ額になります。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">年収が50万円増えたときの手取りの増え方（40歳未満）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>800万→850万円</th>
                  <th className={thr}>850万→900万円</th>
                  <th className={thr}>900万→950万円</th>
                  <th className={thr}>950万→1000万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（比較表の各年収の値の差）。かっこ内は年収の増加額のうち手取りとして残る割合です。いずれも賞与なしの場合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            4つの区間のうち、手取りの増え方が最も小さいのは850万円から900万円への区間（31万9,212円、63.8％）です。この区間では、給与所得控除が上限に達して給与所得が50万円増えることに加え、基礎控除が5万円下がるため、所得税の増加が10万6,800円になります。900万円より上の区間では基礎控除は62万円のまま変わらず、所得税の増加は9万6,800円・9万6,600円で、手取りとして残る割合は65.8〜65.9％でほぼ一定です。基礎控除5万円の差は、所得税（20.42％）で約1万円に当たります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            転職で年収850万円前後と900万円の内定を比べる場合、額面の差50万円に対して手取りの差は約32万円（40歳未満・賞与なし）です。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与の有無で手取りが年7万円余り変わる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収900万円・40歳未満の場合、賞与なし（月75万円×12か月）の手取りは661万5,812円、賞与あり（月給56万2,500円×12か月＋賞与112万5,000円×2回）は654万2,264円で、賞与なしのほうが年7万3,548円多くなりました（40歳以上では7万3,306円）。年収800万円では差が年6,740円でしたが、年収900万円では月給が厚生年金の上限65万円を10万円上回るため、差が大きくなっています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>厚生年金保険料：賞与なし71万3,700円に対し、賞与ありは82万754円（月給分61万4,880円＋賞与分20万5,874円）で、10万7,054円多くなります</li>
            <li>健康保険料・子ども・子育て支援金・雇用保険料：賞与ありのほうが合計1,506円少なくなります</li>
            <li>社会保険料が多い分、所得税は2万1,500円、住民税は1万500円少なくなります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            一方、日本年金機構によると、標準賞与額は年金額の計算の基礎となるものです。本記事の例では、1年間の厚生年金の標準報酬月額と標準賞与額の合計は、賞与なしが780万円（65万円×12か月）、賞与ありが897万円（56万円×12か月＋112万5,000円×2回）です。賞与ありの場合は、現在の手取りが少なくなる一方で、将来の厚生年金の額の計算の基礎となる額は多くなります。将来の年金額は加入期間全体の報酬などで決まるため、本記事では金額の試算はしていません。賞与の配分は勤務先の給与制度で決まり、従業員が選べるものではない点にもご留意ください。賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>でご紹介しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。年収800万円・1000万円の記事と同じ計算式に、協会けんぽの保険料額表（東京支部）の健康保険30〜50等級を入力し、月額から標準報酬月額を判定する処理を加えました。まず年収800万円の記事の表の値（年収800万円の4通りと、年収850万円・900万円の賞与なし）を再現できることを確かめてから、年収900万円の値と税率区分の境目を計算しています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

# 協会けんぽ 令和8年度保険料額表（東京支部）の健康保険の等級（30〜50等級）
# (報酬月額の下限, 標準報酬月額)。厚生年金は報酬月額63.5万円以上が65万円（上限）
GRADES = [(485000, 500000), (515000, 530000), (545000, 560000), (575000, 590000),
          (605000, 620000), (635000, 650000), (665000, 680000), (695000, 710000),
          (730000, 750000), (770000, 790000), (810000, 830000), (855000, 880000),
          (905000, 930000), (955000, 980000), (1005000, 1030000), (1055000, 1090000),
          (1115000, 1150000), (1175000, 1210000), (1235000, 1270000), (1295000, 1330000),
          (1355000, 1390000)]

def std_health(monthly):
    s = None
    for low, std in GRADES:
        if monthly >= low:
            s = std
    return s

def std_pension(monthly):
    return 650000 if monthly >= 635000 else std_health(monthly)

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def calc(pays, bonuses, std, std_p, age40):
    gross = sum(pays) + sum(bonuses)
    hr = HEALTH + (CARE if age40 else 0)
    health = half(D(std) * hr / 2) * 12
    child = half(D(std) * CHILD / 2) * 12
    pension = half(D(std_p) * PENSION / 2) * 12
    employ = sum(half(D(p) * EMPLOY) for p in pays)
    for b in bonuses:
        sb = b // 1000 * 1000                      # 標準賞与額
        health += half(D(sb) * hr / 2)
        child += half(D(sb) * CHILD / 2)
        pension += half(D(min(sb, 1500000)) * PENSION / 2)
        employ += half(D(b) * EMPLOY)
    social = health + child + pension + employ

    # 給与所得（所得税法28条3項・別表第五）
    if gross < 6600000:
        kyuyo = int(gross // 4000 * 4000 * D("0.8")) - 440000
    elif gross <= 8500000:
        kyuyo = int(gross * D("0.9")) - 1100000
    else:
        kyuyo = gross - 1950000                     # 給与所得控除の上限195万円

    # 所得税（令和8年分）：基礎控除は合計所得金額で判定
    kiso = 1040000 if kyuyo <= 4890000 else 670000 if kyuyo <= 6550000 else 620000
    taxable = max(0, (kyuyo - social - kiso) // 1000 * 1000)
    for upper, rate, sub in [(1949000, D("0.05"), 0), (3299000, D("0.10"), 97500),
                             (6949000, D("0.20"), 427500), (8999000, D("0.23"), 636000),
                             (17999000, D("0.33"), 1536000)]:
        if taxable <= upper:
            base = int(taxable * rate) - sub
            break
    income_tax = int(base * D("1.021")) // 100 * 100   # 復興特別所得税2.1%込み

    # 住民税（東京都特別区・翌年度分）：基礎控除43万円、調整控除は最低額2,500円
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

def no_bonus(annual, age40):
    pays = even(annual)
    m = pays[0]
    return calc(pays, [], std_health(m), std_pension(m), age40)

# 1) 手本（take-home-800man）の値の再現
print("== 再現チェック（take-home-800man の表・FAQ）")
expect = {
    ("800万円 賞与なし", False): 5947640, ("800万円 賞与なし", True): 5902044,
    ("800万円 賞与あり", False): 5940900, ("800万円 賞与あり", True): 5895400,
    ("850万円 賞与なし", False): 6296600, ("850万円 賞与なし", True): 6248488,
    ("900万円 賞与なし", False): 6615812, ("900万円 賞与なし", True): 6565112,
}
check = {
    "800万円 賞与なし": (even(8000000), [], 680000, 650000),
    "800万円 賞与あり": ([500000] * 12, [1000000, 1000000], 500000, 500000),
    "850万円 賞与なし": (even(8500000), [], 710000, 650000),
    "900万円 賞与なし": (even(9000000), [], 750000, 650000),
}
for name, (pays, bonuses, std, std_p) in check.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, std_p, age40)
        ok = "一致" if r[-1] == expect[(name, age40)] else f"不一致（手本 {expect[(name, age40)]}）"
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}", ok)

# 等級の自動判定が手本の手入力と同じか
for a, s, sp in [(8000000, 680000, 650000), (8500000, 710000, 650000),
                 (9000000, 750000, 650000), (10000000, 830000, 650000)]:
    m = a // 12
    print("等級判定", a, m, std_health(m), std_pension(m), "一致" if (std_health(m), std_pension(m)) == (s, sp) else "不一致")

# 2) 年収900万円の4通り（賞与ありは月給56万2,500円×12＋賞与112万5,000円×2）
print("== 年収900万円")
cases = {
    "900万円 賞与なし": (even(9000000), [], 750000, 650000),
    "900万円 賞与あり": ([562500] * 12, [1125000, 1125000], 560000, 560000),
}
for name, (pays, bonuses, std, std_p) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, std_p, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")

# 3) 850万〜1000万円の比較（賞与なし）
print("== 比較（賞与なし）")
for a in (8000000, 8500000, 9000000, 9500000, 10000000):
    for age40 in (False, True):
        r = no_bonus(a, age40)
        print(a, "40歳以上" if age40 else "40歳未満", "標準報酬", std_health(a // 12), std_pension(a // 12),
              "社保", r[5], "給与所得", r[6], "課税所得", r[8], "所得税", r[9], "住民税", r[11],
              "手取り", r[12], f"{r[-1] / r[0]:.1%}")

# 4) 所得税の税率区分が上がる年収（賞与なし・1万円刻み・40歳未満／以上）
print("== 税率区分の境目（課税所得695万円で23％、900万円で33％）")
for age40 in (False, True):
    for border in (6950000, 9000000):
        a = 8500000
        while no_bonus(a, age40)[8] < border:
            a += 10000
        prev = no_bonus(a - 10000, age40)
        cur = no_bonus(a, age40)
        print("40歳以上" if age40 else "40歳未満", f"課税所得{border}以上になる最初の年収(1万円刻み)", a,
              "課税所得", prev[8], "->", cur[8])`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月13日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`== 再現チェック（take-home-800man の表・FAQ）
800万円 賞与なし 40歳未満 [8000000, 401880, 9384, 713700, 39996, 1164960, 6100000, 670000, 4265000, 434400, 4505000, 453000, 5947640] 74.3% 一致
800万円 賞与なし 40歳以上 [8000000, 467976, 9384, 713700, 39996, 1231056, 6100000, 670000, 4198000, 420700, 4438000, 446200, 5902044] 73.8% 一致
800万円 賞与あり 40歳未満 [8000000, 394000, 9200, 732000, 40000, 1175200, 6100000, 670000, 4254000, 432100, 4494000, 451800, 5940900] 74.3% 一致
800万円 賞与あり 40歳以上 [8000000, 458800, 9200, 732000, 40000, 1240000, 6100000, 670000, 4190000, 419100, 4430000, 445500, 5895400] 73.7% 一致
850万円 賞与なし 40歳未満 [8500000, 419604, 9792, 713700, 42504, 1185600, 6550000, 670000, 4694000, 522000, 4934000, 495800, 6296600] 74.1% 一致
850万円 賞与なし 40歳以上 [8500000, 488616, 9792, 713700, 42504, 1254612, 6550000, 670000, 4625000, 507900, 4865000, 489000, 6248488] 73.5% 一致
900万円 賞与なし 40歳未満 [9000000, 443244, 10344, 713700, 45000, 1212288, 7050000, 620000, 5217000, 628800, 5407000, 543100, 6615812] 73.5% 一致
900万円 賞与なし 40歳以上 [9000000, 516144, 10344, 713700, 45000, 1285188, 7050000, 620000, 5144000, 613900, 5334000, 535800, 6565112] 72.9% 一致
等級判定 8000000 666666 680000 650000 一致
等級判定 8500000 708333 710000 650000 一致
等級判定 9000000 750000 750000 650000 一致
等級判定 10000000 833333 830000 650000 一致
== 年収900万円
900万円 賞与なし 40歳未満 [9000000, 443244, 10344, 713700, 45000, 1212288, 7050000, 620000, 5217000, 628800, 5407000, 543100, 6615812] 73.5%
900万円 賞与なし 40歳以上 [9000000, 516144, 10344, 713700, 45000, 1285188, 7050000, 620000, 5144000, 613900, 5334000, 535800, 6565112] 72.9%
900万円 賞与あり 40歳未満 [9000000, 441772, 10316, 820754, 44994, 1317836, 7050000, 620000, 5112000, 607300, 5302000, 532600, 6542264] 72.7%
900万円 賞与あり 40歳以上 [9000000, 514430, 10316, 820754, 44994, 1390494, 7050000, 620000, 5039000, 592400, 5229000, 525300, 6491806] 72.1%
== 比較（賞与なし）
8000000 40歳未満 標準報酬 680000 650000 社保 1164960 給与所得 6100000 課税所得 4265000 所得税 434400 住民税 453000 手取り 5947640 74.3%
8000000 40歳以上 標準報酬 680000 650000 社保 1231056 給与所得 6100000 課税所得 4198000 所得税 420700 住民税 446200 手取り 5902044 73.8%
8500000 40歳未満 標準報酬 710000 650000 社保 1185600 給与所得 6550000 課税所得 4694000 所得税 522000 住民税 495800 手取り 6296600 74.1%
8500000 40歳以上 標準報酬 710000 650000 社保 1254612 給与所得 6550000 課税所得 4625000 所得税 507900 住民税 489000 手取り 6248488 73.5%
9000000 40歳未満 標準報酬 750000 650000 社保 1212288 給与所得 7050000 課税所得 5217000 所得税 628800 住民税 543100 手取り 6615812 73.5%
9000000 40歳以上 標準報酬 750000 650000 社保 1285188 給与所得 7050000 課税所得 5144000 所得税 613900 住民税 535800 手取り 6565112 72.9%
9500000 40歳未満 標準報酬 790000 650000 社保 1238976 給与所得 7550000 課税所得 5691000 所得税 725600 住民税 590500 手取り 6944924 73.1%
9500000 40歳以上 標準報酬 790000 650000 社保 1315764 給与所得 7550000 課税所得 5614000 所得税 709900 住民税 582800 手取り 6891536 72.5%
10000000 40歳未満 標準報酬 830000 650000 社保 1265676 給与所得 8050000 課税所得 6164000 所得税 822200 住民税 637800 手取り 7274324 72.7%
10000000 40歳以上 標準報酬 830000 650000 社保 1346352 給与所得 8050000 課税所得 6083000 所得税 805600 住民税 629700 手取り 7218348 72.2%
== 税率区分の境目（課税所得695万円で23％、900万円で33％）
40歳未満 課税所得6950000以上になる最初の年収(1万円刻み) 10830000 課税所得 6949000 -> 6959000
40歳未満 課税所得9000000以上になる最初の年収(1万円刻み) 13010000 課税所得 8992000 -> 9002000
40歳以上 課税所得6950000以上になる最初の年収(1万円刻み) 10950000 課税所得 6948000 -> 6958000
40歳以上 課税所得9000000以上になる最初の年収(1万円刻み) 13120000 課税所得 8995000 -> 9005000`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取りです。住民税の調整控除は、本記事の条件では最低額の2,500円（区民税1,500円・都民税1,000円）としています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合、または東京都以外の協会けんぽ支部の場合：健康保険料率が異なります</li>
            <li>23歳未満の子どもなどを扶養している場合：扶養控除に加えて所得金額調整控除（年収900万円で5万円）の対象となり、所得税・住民税が減ります（国税庁 No.1411）</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、医療費控除、ふるさと納税などがある場合：課税所得や税額が減ります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>賞与の配分が異なる場合：月給が厚生年金の上限65万円を超えるかどうかで、厚生年金保険料が変わります</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額は原則として4〜6月の報酬の平均で決まるため、健康保険の等級が上がることがあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>年収900万円に必要なスキル・役職：<Link href="/salary/900man/" className="text-blue-600 hover:underline">年収900万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>同じ方法で計算したほかの年収の手取り：<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>・<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月13日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表」：<a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08/</a></li>
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険の保険料」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>日本年金機構「従業員に賞与を支給したときの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>e-Gov法令検索「所得税法」（第28条・第86条・第89条、令和8年12月1日施行版）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov法令検索「地方税法」（第314条の2）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収900万円のエンジニアに必要なスキル・役職・職種", href: "/salary/900man/" },
              { name: "年収800万円の手取りはいくら？", href: "/knowledge/take-home-800man/" },
              { name: "年収1000万円の手取りはいくら？", href: "/knowledge/take-home-1000man/" },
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
