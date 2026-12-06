import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収800万円の手取りはいくら？賞与の有無・40歳以上と年収850万円の境目を当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収800万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約589.5万〜594.8万円です。賞与の有無による差と、給与所得控除・基礎控除が変わる年収850万円前後の比較も掲載しています。";
const URL = "/knowledge/take-home-800man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収800万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "border", label: "年収850万円の前後で手取りの増え方が変わる理由" },
  { id: "compare", label: "年収700万・850万・900万・1000万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収800万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約589.5万〜594.8万円（手取り率73.7〜74.3％）です。40歳未満で賞与なしの場合は594万7,640円、40歳以上で賞与なしの場合は590万2,044円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収800万円の月の手取りはいくらですか？",
    a: "賞与なし（月66万6,667円）で40歳未満の場合、年間の手取りを12で割ると月約49.6万円です。毎月の給与から天引きされる社会保険料は9万7,080円（40歳以上は10万2,588円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収800万円の所得税の税率は何％ですか？",
    a: "本記事の前提では20％の区分です。所得税の税率は年収ではなく「課税される所得金額」で決まります（国税庁 No.2260）。年収800万円・40歳未満・賞与なしの課税所得は426万5,000円で、20％の区分（330万円〜694.9万円）に当たります。これに復興特別所得税2.1％が加わり、所得税額は43万4,400円です。住民税の所得割は10％です。",
  },
  {
    q: "年収800万円の場合、賞与がある場合とない場合で手取りは変わりますか？",
    a: "当サイトの計算では、月66万6,667円×12か月（賞与なし）と、月給50万円×12か月＋賞与100万円×2回（賞与あり）の手取りの差は年6,740円（40歳未満）で、ほとんど変わりませんでした。賞与なしの場合は月給が厚生年金の標準報酬月額の上限（65万円）をわずかに超えるため厚生年金保険料が少し少なくなる一方、健康保険料はやや多くなり、両者がほぼ相殺されるためです。",
  },
  {
    q: "年収800万円と850万円・900万円では手取りはどのくらい違いますか？",
    a: "40歳未満・賞与なしの場合、当サイトの計算では年収850万円の手取りは629万6,600円、年収900万円は661万5,812円です。800万円から850万円への50万円の増加で手取りは34万8,960円（69.8％）増え、850万円から900万円への50万円の増加では31万9,212円（63.8％）の増加にとどまります。給与収入850万円を超えると給与所得控除が上限の195万円に達し、所得税の基礎控除も67万円から62万円に下がるためです。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["8,000,000", "8,000,000", "8,000,000", "8,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["680,000", "680,000", "500,000", "500,000"] },
  { label: "標準報酬月額（厚生年金）", v: ["650,000（上限）", "650,000（上限）", "500,000", "500,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["401,880", "467,976", "394,000", "458,800"] },
  { label: "子ども・子育て支援金", v: ["9,384", "9,384", "9,200", "9,200"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "732,000", "732,000"] },
  { label: "雇用保険料", v: ["39,996", "39,996", "40,000", "40,000"] },
  { label: "社会保険料 合計", v: ["1,164,960", "1,231,056", "1,175,200", "1,240,000"], strong: true },
  { label: "給与所得（年収×90％－110万円）", v: ["6,100,000", "6,100,000", "6,100,000", "6,100,000"] },
  { label: "所得税の課税所得（基礎控除67万円）", v: ["4,265,000", "4,198,000", "4,254,000", "4,190,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["434,400", "420,700", "432,100", "419,100"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["4,505,000", "4,438,000", "4,494,000", "4,430,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["453,000", "446,200", "451,800", "445,500"], strong: true },
  { label: "差し引かれる額の合計", v: ["2,052,360", "2,097,956", "2,059,100", "2,104,600"] },
  { label: "手取り（年間）", v: ["5,947,640", "5,902,044", "5,940,900", "5,895,400"], strong: true },
  { label: "手取り率", v: ["74.3％", "73.8％", "74.3％", "73.7％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約495,600", "約491,800", "約495,100", "約491,300"] },
];

// 700万円は /knowledge/take-home-700man/、1000万円は /knowledge/take-home-1000man/ の計算結果。800万・850万・900万円は calc.py の実行結果（いずれも賞与なし）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険／厚生年金）", v: ["590,000／590,000", "680,000／650,000", "710,000／650,000", "750,000／650,000", "830,000／650,000"] },
  { label: "給与所得", v: ["5,200,000", "6,100,000", "6,550,000", "7,050,000", "8,050,000"] },
  { label: "所得税の基礎控除（令和8年分）", v: ["670,000", "670,000", "670,000", "620,000", "620,000"] },
  { label: "所得税の課税所得 40歳未満", v: ["3,490,000", "4,265,000", "4,694,000", "5,217,000", "6,164,000"] },
  { label: "社会保険料 40歳未満", v: ["1,039,644", "1,164,960", "1,185,600", "1,212,288", "1,265,676"] },
  { label: "所得税 40歳未満", v: ["276,100", "434,400", "522,000", "628,800", "822,200"] },
  { label: "住民税 40歳未満", v: ["375,500", "453,000", "495,800", "543,100", "637,800"] },
  { label: "手取り 40歳未満", v: ["5,308,756（75.8％）", "5,947,640（74.3％）", "6,296,600（74.1％）", "6,615,812（73.5％）", "7,274,324（72.7％）"], strong: true },
  { label: "手取り 40歳以上", v: ["5,268,808（75.3％）", "5,902,044（73.8％）", "6,248,488（73.5％）", "6,565,112（72.9％）", "7,218,348（72.2％）"], strong: true },
];

// 上の比較表の差額（当サイト算出・40歳未満）
const stepRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収の増加額", v: ["1,000,000", "500,000", "500,000", "1,000,000"] },
  { label: "給与所得の増加", v: ["900,000", "450,000", "500,000", "1,000,000"] },
  { label: "社会保険料の増加", v: ["125,316", "20,640", "26,688", "53,388"] },
  { label: "所得税の増加", v: ["158,300", "87,600", "106,800", "193,400"] },
  { label: "住民税の増加", v: ["77,500", "42,800", "47,300", "94,700"] },
  { label: "手取りの増加", v: ["638,884（63.9％）", "348,960（69.8％）", "319,212（63.8％）", "658,512（65.9％）"], strong: true },
];

export default function TakeHome800manPage() {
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
          { name: "年収800万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収800万円の手取りはいくら？賞与の有無・40歳以上と年収850万円の境目を当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収800万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収800万円の手取りは年間約589.5万〜594.8万円（手取り率73.7〜74.3％）です（当サイト算出）。月あたりに直すと約49.1万〜49.6万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月66万6,667円×12か月）：手取り594万7,640円。差し引かれる額は社会保険料116.5万円、所得税43.4万円、住民税45.3万円です</li>
              <li>・40歳以上は介護保険料が加わり、同じ条件で手取りは590万2,044円（年約4.6万円少ない）になります</li>
              <li>・年収800万円では、賞与の有無による手取りの差は年1万円未満でした。所得税の税率は20％の区分です</li>
              <li>・給与収入850万円を超えると給与所得控除が上限に達し、基礎控除も下がるため、年収が増えたときに手取りとして残る割合が下がります</li>
              <li>・扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          年収800万円は、30〜40代のエンジニアがリーダー職や専門性の高い職種への転職で目安にすることの多い水準です。求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、生活設計には手取り額の確認が欠かせません。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、年収800万円の手取り額を当サイトで計算しました。あわせて、給与所得控除と所得税の基礎控除が切り替わる年収850万円の前後で、手取りの増え方がどう変わるかも計算しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          年収800万円に必要なスキルや役職については、<Link href="/salary/800man/" className="text-blue-600 hover:underline">年収800万円のエンジニアに必要なスキル・役職・職種</Link>でご説明しています。本記事は、その年収を得た場合に実際に受け取る金額の計算に絞っています。同じ方法で計算した<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険の保険料",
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
            手取り額は、住んでいる地域、加入している健康保険、年齢、家族構成、賞与の配分によって変わります。本記事では、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>と同じ次の条件で計算しています。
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月66万6,666円×11か月＋12か月目66万6,674円（合計800万円）<br />賞与あり：月給50万円×12か月＋賞与100万円×2回（賞与計200万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。本記事では、2026年の年収800万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料は労使折半のため、従業員が負担するのは料率の半分です。料率・税制は年収700万円・1000万円の手取りの記事と同じものを使っています。標準報酬月額の等級と国税庁の給与所得控除・基礎控除の表は、2026年12月7日に各公式サイトで改めて確認しました。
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
                <tr><td className={td}>標準報酬月額（本記事で使う等級）</td><td className={td}>報酬月額48.5万〜51.5万円：50万円、66.5万〜69.5万円：68万円、69.5万〜73万円：71万円、73万〜77万円：75万円。厚生年金は63.5万円以上が65万円（上限）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準賞与額の上限</td><td className={td}>健康保険・介護保険・子ども・子育て支援金は年度累計573万円、厚生年金は1か月150万円</td><td className={td}>同上・日本年金機構</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（令和8年分）</td><td className={td}>給与収入660万円超850万円以下：収入金額×10％＋110万円、850万円超：195万円（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円超655万円以下：67万円、655万円超2,350万円以下：62万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得330万〜694.9万円：20％（控除額42万7,500円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>最高43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。国税庁 No.1410・No.1199によると、令和8年分の給与所得控除と基礎控除の規定は令和8年12月1日に施行されます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収800万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日、Pythonで計算）。賞与なしは月66万6,667円前後×12か月、賞与ありは月給50万円×12か月＋賞与100万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月66万6,667円は健康保険が「66万5,000円以上69万5,000円未満」の68万円、厚生年金は上限の65万円です。月給50万円は「48万5,000円以上51万5,000円未満」の50万円で、健康保険・厚生年金とも50万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額に同じ料率を掛けます。</li>
            <li>雇用保険料は、実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収800万円に「収入金額×10％＋110万円」の給与所得控除（190万円）を適用し、給与所得610万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税67万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の20％の区分（控除額42万7,500円）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
            <li>住民税は、区民税6％・都民税4％からそれぞれ調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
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
                <tr><td className={td}>月66万6,667円 40歳未満</td><td className={tdr}>33,490</td><td className={tdr}>782</td><td className={tdr}>59,475</td><td className={tdr}>3,333</td><td className={tdr}>97,080</td></tr>
                <tr><td className={td}>月66万6,667円 40歳以上</td><td className={tdr}>38,998</td><td className={tdr}>782</td><td className={tdr}>59,475</td><td className={tdr}>3,333</td><td className={tdr}>102,588</td></tr>
                <tr><td className={td}>月給50万円 40歳未満</td><td className={tdr}>24,625</td><td className={tdr}>575</td><td className={tdr}>45,750</td><td className={tdr}>2,500</td><td className={tdr}>73,450</td></tr>
                <tr><td className={td}>月給50万円 40歳以上</td><td className={tdr}>28,675</td><td className={tdr}>575</td><td className={tdr}>45,750</td><td className={tdr}>2,500</td><td className={tdr}>77,500</td></tr>
                <tr><td className={td}>賞与100万円 40歳未満</td><td className={tdr}>49,250</td><td className={tdr}>1,150</td><td className={tdr}>91,500</td><td className={tdr}>5,000</td><td className={tdr}>146,900</td></tr>
                <tr><td className={td}>賞与100万円 40歳以上</td><td className={tdr}>57,350</td><td className={tdr}>1,150</td><td className={tdr}>91,500</td><td className={tdr}>5,000</td><td className={tdr}>155,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額68万円・65万円・50万円の「折半額」の欄（端数は50銭以下切り捨て）と一致することを確認しています。賞与なしの月の雇用保険料は、月66万6,666円・66万6,674円のいずれも3,333円です。</p>
        </section>

        <section id="border" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収850万円の前後で手取りの増え方が変わる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収800万円の前後では、所得税の計算に関わる2つの規定が給与収入850万円を境に切り替わります。いずれも2026年12月7日に国税庁のタックスアンサーで確認した内容です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規定</th>
                  <th className={th}>給与収入850万円以下</th>
                  <th className={th}>給与収入850万円超</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得控除（令和8年分）</td><td className={td}>660万円超850万円以下：収入金額×10％＋110万円（年収800万円で190万円）</td><td className={td}>195万円で一定（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円超655万円以下：67万円</td><td className={td}>合計所得金額655万円超2,350万円以下：62万円</td><td className={td}>国税庁 No.1199</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトが各出典の該当箇所を整理したものです。給与収入だけの場合、合計所得金額は給与所得と同じ額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            給与収入850万円の給与所得は850万円×90％－110万円＝655万円で、当サイトの確認では、給与所得控除が上限に達する点と、基礎控除が67万円から62万円に下がる点（合計所得金額655万円）が同じ給与収入850万円で重なります。給与収入850万円以下では、収入が1円増えても給与所得は0.9円しか増えませんが、850万円を超えると増えた収入がそのまま給与所得に加わります。さらに、850万円を少しでも超えると基礎控除が5万円少なくなり、所得税の課税所得が5万円増えます。このため、下の比較表のとおり、850万円から900万円への増加では、800万円から850万円への増加より手取りとして残る割合が下がります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、住民税の基礎控除は本記事の年収の範囲ではいずれも43万円で計算しています（総務省 個人住民税）。また、年収800万円以上では月給（賞与なしの場合）が厚生年金の標準報酬月額の上限65万円を超えるため、厚生年金保険料は年71万3,700円で一定です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収700万・850万・900万・1000万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の年収850万円・900万円の手取りも計算しました。年収700万円は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>、年収1000万円は<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>の計算結果です（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収700万円</th>
                  <th className={thr}>年収800万円</th>
                  <th className={thr}>年収850万円</th>
                  <th className={thr}>年収900万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額は850万円が70万8,333円前後、900万円が75万円です。かっこ内は手取り率です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">年収が増えたときの手取りの増え方（40歳未満）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>700万→800万円</th>
                  <th className={thr}>800万→850万円</th>
                  <th className={thr}>850万→900万円</th>
                  <th className={thr}>900万→1000万円</th>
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
            800万円から850万円への50万円の増加では手取りが34万8,960円（69.8％）増えますが、850万円から900万円への50万円の増加では31万9,212円（63.8％）にとどまります。給与所得の増加が45万円から50万円に増え、基礎控除も5万円下がるため、所得税の増加が8万7,600円から10万6,800円に増えているためです。700万円から800万円への増加（63.9％）は、厚生年金の標準報酬月額が59万円から上限の65万円に上がり、社会保険料の増加が大きいことが主な理由です。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収800万円では、賞与の有無による手取りの差はほとんどありません</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収800万円・40歳未満の場合、賞与なしの手取りは594万7,640円、賞与あり（月給50万円×12か月＋賞与100万円×2回）は594万900円で、差は年6,740円でした（40歳以上では6,644円）。賞与なしの場合、月給66万6,667円は厚生年金の上限65万円をわずかに超える程度のため、厚生年金保険料は賞与ありより年1万8,300円少ないだけです。一方、健康保険料（標準報酬月額68万円）は賞与ありより年7,880円多く、差が小さくなっています。<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の場合</Link>は、月給が上限を大きく超えるため、賞与なしのほうが手取りが年13万円以上多くなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収800万円の所得税は20％の区分です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の税率は、年収ではなく課税所得（給与所得から社会保険料控除・基礎控除などを引いた額）に対して段階的にかかります。年収800万円・40歳未満・賞与なしの課税所得は426万5,000円で、20％の区分（330万円〜694.9万円）です。同じ前提では年収1000万円でも課税所得は616万4,000円で、20％の区分にとどまります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">転職で年収を比べるときは、850万円の前後に注意が要ります</h3>
          <p className="text-slate-600 leading-relaxed">
            内定の年収が850万円を少し超える場合、増えた額面のうち手取りとして残る割合は、800万円台前半の増加より低くなります。本記事の計算では、850万円から900万円への50万円の増加で手取りの増加は31万9,212円でした。額面の差だけでなく手取りの差で比較すると、条件の違いを把握しやすくなります。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>の記事と同じプログラムで、計算する年収の組み合わせだけを変えています。標準報酬月額は、協会けんぽの保険料額表で該当する等級を確認して入力しています。給与所得の式は給与収入360万円超の場合のもので、本記事の年収の範囲ではこれで足ります。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def calc(pays, bonuses, std, std_pension, age40):
    gross = sum(pays) + sum(bonuses)
    hr = HEALTH + (CARE if age40 else 0)
    health = half(D(std) * hr / 2) * 12
    child = half(D(std) * CHILD / 2) * 12
    pension = half(D(std_pension) * PENSION / 2) * 12
    employ = sum(half(D(p) * EMPLOY) for p in pays)
    for b in bonuses:
        sb = b // 1000 * 1000                      # 標準賞与額
        health += half(D(sb) * hr / 2)
        child += half(D(sb) * CHILD / 2)
        pension += half(D(min(sb, 1500000)) * PENSION / 2)
        employ += half(D(b) * EMPLOY)
    social = health + child + pension + employ

    # 給与所得（360万円超660万円未満は所得税法別表第五：4,000円未満切捨て後に計算）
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
                             (6949000, D("0.20"), 427500), (8999000, D("0.23"), 636000), (17999000, D("0.33"), 1536000)]:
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

cases = {
    "800万円 賞与なし": (even(8000000), [], 680000, 650000),
    "800万円 賞与あり": ([500000] * 12, [1000000, 1000000], 500000, 500000),
    "850万円 賞与なし": (even(8500000), [], 710000, 650000),
    "900万円 賞与なし": (even(9000000), [], 750000, 650000),
}
for name, (pays, bonuses, std, std_p) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, std_p, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月7日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`800万円 賞与なし 40歳未満 [8000000, 401880, 9384, 713700, 39996, 1164960, 6100000, 670000, 4265000, 434400, 4505000, 453000, 5947640] 74.3%
800万円 賞与なし 40歳以上 [8000000, 467976, 9384, 713700, 39996, 1231056, 6100000, 670000, 4198000, 420700, 4438000, 446200, 5902044] 73.8%
800万円 賞与あり 40歳未満 [8000000, 394000, 9200, 732000, 40000, 1175200, 6100000, 670000, 4254000, 432100, 4494000, 451800, 5940900] 74.3%
800万円 賞与あり 40歳以上 [8000000, 458800, 9200, 732000, 40000, 1240000, 6100000, 670000, 4190000, 419100, 4430000, 445500, 5895400] 73.7%
850万円 賞与なし 40歳未満 [8500000, 419604, 9792, 713700, 42504, 1185600, 6550000, 670000, 4694000, 522000, 4934000, 495800, 6296600] 74.1%
850万円 賞与なし 40歳以上 [8500000, 488616, 9792, 713700, 42504, 1254612, 6550000, 670000, 4625000, 507900, 4865000, 489000, 6248488] 73.5%
900万円 賞与なし 40歳未満 [9000000, 443244, 10344, 713700, 45000, 1212288, 7050000, 620000, 5217000, 628800, 5407000, 543100, 6615812] 73.5%
900万円 賞与なし 40歳以上 [9000000, 516144, 10344, 713700, 45000, 1285188, 7050000, 620000, 5144000, 613900, 5334000, 535800, 6565112] 72.9%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、本記事の条件では最低額の2,500円（区民税1,500円・都民税1,000円）としています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>配偶者や子どもを扶養している場合：配偶者控除・扶養控除により所得税・住民税が減ります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>賞与の配分が異なる場合：月給と賞与の割合によって標準報酬月額が変わり、社会保険料が変わります。賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>でご紹介しています</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額は原則として4〜6月の報酬の平均で決まるため、健康保険の等級が上がり、社会保険料が増えることがあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>年収800万円に必要なスキル・役職：<Link href="/salary/800man/" className="text-blue-600 hover:underline">年収800万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>同じ方法で計算したほかの年収の手取り：<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月7日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表」：<a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08</a></li>
            <li>全国健康保険協会「健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険の保険料」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>日本年金機構「従業員に賞与を支給したときの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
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
              { name: "年収800万円のエンジニアに必要なスキル・役職・職種", href: "/salary/800man/" },
              { name: "年収1000万円の手取りはいくら？", href: "/knowledge/take-home-1000man/" },
              { name: "年収700万円の手取りはいくら？", href: "/knowledge/take-home-700man/" },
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
