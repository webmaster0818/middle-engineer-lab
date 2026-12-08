import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収350万円の手取りはいくら？賞与の有無・40歳以上の介護保険料で当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収350万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税で当サイトが計算しました。手取りは約276万〜280万円、月約23万円です。賞与の有無、40歳以上の介護保険料、年収300万・400万円との差も掲載しています。";
const URL = "/knowledge/take-home-350man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収350万円の手取り（賞与の有無・年齢別）" },
  { id: "kyuyo", label: "年収350万円の給与所得控除（360万円以下の区分）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収300万円・400万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収350万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約276万〜280万円（手取り率78.9〜80.0％）です。40歳未満で賞与なしの場合は278万7,364円、40歳以上で賞与なしの場合は276万2,504円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収350万円の月の手取りはいくらですか？",
    a: "賞与なし（月29万1,666円）で40歳未満の場合、年間の手取りを12で割ると月約23.2万円です（40歳以上は月約23.0万円）。毎月の給与から天引きされる社会保険料は4万4,028円（40歳以上は4万6,458円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収350万円では、賞与がある場合とない場合で手取りは変わりますか？",
    a: "当サイトの計算では、月給24万円×12か月＋賞与31万円×2回の場合のほうが、月29万1,666円×12か月の場合より手取りが年1万1,888円多くなりました（40歳未満。40歳以上では年1万2,798円）。月29万1,666円は「29万円以上31万円未満」の等級に当てはまり、実際の給与より8,334円高い標準報酬月額30万円で保険料が計算されます。月給24万円は標準報酬月額24万円で、実際の給与と同額です。",
  },
  {
    q: "40歳になると、年収350万円の手取りはどのくらい減りますか？",
    a: "40歳から64歳までは介護保険料（協会けんぽ東京支部では1.62％、労使折半）が加わります。年収350万円・賞与なしの場合、当サイトの計算では社会保険料が年2万9,160円増え、所得税（1,400円）と住民税（2,900円）が少し減る分を差し引いて、手取りは年2万4,860円少なくなりました。",
  },
  {
    q: "年収350万円の給与所得控除はいくらですか？",
    a: "国税庁 No.1410 によると、令和8年分の給与所得控除額は、給与等の収入金額が220万円超360万円以下の場合「収入金額×30％＋8万円」です。年収350万円では113万円となり、給与所得は237万円（350万円×70％－8万円）です。年収400万円は360万円超660万円以下の区分（収入金額×20％＋44万円）に当たり、給与所得控除額は124万円です。",
  },
  {
    q: "2026年の税制改正で、年収350万円の手取りは増えましたか？",
    a: "国税庁 No.1199 によると、令和8年分の所得税の基礎控除は、合計所得金額489万円以下の人で104万円です。年収350万円の給与所得は237万円で、令和7年分の区分（132万円超336万円以下）では88万円でした。当サイトの計算では、基礎控除88万円で計算した場合の所得税は4万9,000円、104万円の場合は4万800円で、年8,200円少なくなります（40歳未満・賞与なし）。改正は令和8年12月1日に施行されるため、会社員の場合は2026年の年末調整で反映されます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（c350.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["3,500,000", "3,500,000", "3,500,000", "3,500,000"] },
  { label: "標準報酬月額", v: ["300,000", "300,000", "240,000", "240,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["177,300", "206,460", "172,374", "200,724"] },
  { label: "子ども・子育て支援金", v: ["4,140", "4,140", "4,024", "4,024"] },
  { label: "厚生年金保険料", v: ["329,400", "329,400", "320,250", "320,250"] },
  { label: "雇用保険料", v: ["17,496", "17,496", "17,500", "17,500"] },
  { label: "社会保険料 合計", v: ["528,336", "557,496", "514,148", "542,498"], strong: true },
  { label: "給与所得（年収－給与所得控除113万円）", v: ["2,370,000", "2,370,000", "2,370,000", "2,370,000"] },
  { label: "所得税の課税所得（基礎控除104万円）", v: ["801,000", "772,000", "815,000", "787,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["40,800", "39,400", "41,600", "40,100"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["1,411,000", "1,382,000", "1,425,000", "1,397,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["143,500", "140,600", "145,000", "142,100"], strong: true },
  { label: "差し引かれる額の合計", v: ["712,636", "737,496", "700,748", "724,698"] },
  { label: "手取り（年間）", v: ["2,787,364", "2,762,504", "2,799,252", "2,775,302"], strong: true },
  { label: "手取り率", v: ["79.6％", "78.9％", "80.0％", "79.3％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約232,300", "約230,200", "約233,300", "約231,300"] },
];

// 年収300万円・400万円の値は既存ページ（take-home-300man・take-home-400man）の表と同じで、同じプログラムで再計算して一致を確認済み
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月額（賞与なし）", v: ["250,000", "291,666", "333,333"] },
  { label: "標準報酬月額", v: ["260,000", "300,000", "340,000"] },
  { label: "給与所得控除額", v: ["980,000", "1,130,000", "1,240,000"] },
  { label: "給与所得", v: ["2,020,000", "2,370,000", "2,760,000"] },
  { label: "所得税の基礎控除（令和8年分）", v: ["1,040,000", "1,040,000", "1,040,000"] },
  { label: "社会保険料 40歳未満", v: ["457,728", "528,336", "598,956"] },
  { label: "所得税の課税所得 40歳未満", v: ["522,000", "801,000", "1,121,000"] },
  { label: "所得税 40歳未満", v: ["26,600", "40,800", "57,200"] },
  { label: "住民税 40歳未満", v: ["115,600", "143,500", "175,500"] },
  { label: "手取り 40歳未満", v: ["2,400,072（80.0％）", "2,787,364（79.6％）", "3,168,344（79.2％）"], strong: true },
  { label: "1つ左の年収からの手取りの増加 40歳未満", v: ["－", "＋387,292", "＋380,980"] },
  { label: "社会保険料 40歳以上", v: ["483,000", "557,496", "632,004"] },
  { label: "所得税 40歳以上", v: ["25,300", "39,400", "55,400"] },
  { label: "住民税 40歳以上", v: ["113,100", "140,600", "172,100"] },
  { label: "手取り 40歳以上", v: ["2,378,600（79.3％）", "2,762,504（78.9％）", "3,140,496（78.5％）"], strong: true },
  { label: "1つ左の年収からの手取りの増加 40歳以上", v: ["－", "＋383,904", "＋377,992"] },
];

export default function TakeHome350manPage() {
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
          { name: "年収350万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収350万円の手取りはいくら？賞与の有無・40歳以上の介護保険料で当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月9日 | 公式資料の確認日: 2026年12月9日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収350万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収350万円の手取りは年間約276万〜280万円（手取り率78.9〜80.0％）です（当サイト算出）。月あたりに直すと約23.0万〜23.3万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月29万1,666円×12か月）：手取り278万7,364円。差し引かれる額は社会保険料52.8万円、所得税4.1万円、住民税14.4万円です</li>
              <li>・40歳以上は介護保険料が加わり、同じ条件で手取りは276万2,504円（年約2.5万円少ない）になります</li>
              <li>・年収350万円は、給与所得控除が「収入金額×30％＋8万円」で計算される区分（220万円超360万円以下）に入ります。協会けんぽ東京支部の令和8年度の料率、2026年4月分から始まった子ども・子育て支援金（0.23％）、令和8年分の所得税の基礎控除（104万円）を反映しています。扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、転職先を比べるときや生活設計を考えるときには手取り額の確認が欠かせません。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制、および地方税法の規定を使い、年収350万円の手取り額を当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>・<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月9日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260",
            "地方税法 第314条の2（e-Gov法令検索）",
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月29万1,666円×12か月（12か月目は29万1,674円として合計を350万円に調整）<br />賞与あり：月給24万円×12か月＋賞与31万円×2回（賞与計62万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。賞与ありの例は、標準報酬月額が実際の給与と同額になる月給24万円を当サイトが選んだものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。そのため、2026年に実際に天引きされる住民税は2025年の所得に対するものです。本記事では、2026年の年収350万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月9日に公式サイトで確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>標準報酬月額の等級（本記事で使うもの）</td><td className={td}>報酬月額23万〜25万円未満：24万円、29万〜31万円未満：30万円</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入220万円超360万円以下）</td><td className={td}>収入金額×30％＋8万円（令和8年分・令和9年分。収入220万円までは74万円）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円以下：104万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得1,000円〜194万9,000円：5％など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>前年の合計所得金額2,400万円以下：43万円</td><td className={td}>地方税法 第314条の2第2項</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円以下の場合は人的控除額の差（基礎控除のみの場合5万円）と合計課税所得金額の少ない方の5％（都民税2％、区市町村民税3％）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除・給与所得控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199・No.1410）。令和9年分以後の基礎控除は金額が異なるため、国税庁 No.1199 の表でご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。給与等の収入金額が660万円未満の場合、給与所得は所得税法別表第五で求めることとされているため（No.1410）、当サイトでは収入金額を4,000円単位に切り捨てたうえで計算しています。350万円は4,000円で割り切れるため、この切り捨てによる差は生じません。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収350万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月9日、Pythonで計算）。賞与なしは月29万1,666円×12か月（12か月目のみ29万1,674円）、賞与ありは月給24万円×12か月＋賞与31万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月29万1,666円は「29万円以上31万円未満」の30万円、月給24万円は「23万円以上25万円未満」の24万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額（31万円）に同じ料率を掛けます。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収350万円から給与所得控除113万円（350万円×30％＋8万円）を引き、給与所得237万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税104万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の5％の区分（課税所得194万9,000円まで）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
            <li>住民税は、区民税6％・都民税4％からそれぞれ調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
          </ol>
        </section>

        <section id="kyuyo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収350万円の給与所得控除（360万円以下の区分）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.1410 の令和8年分の表では、給与所得控除額は収入金額によって5つの区分に分かれています。年収350万円は「220万円超360万円以下」の区分に入り、控除額は収入金額×30％＋8万円です。給与所得は収入金額から控除額を引いた額のため、この区分では「収入金額×70％－8万円」で求められます。当サイトで区分の前後の年収について計算した結果は次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年収</th>
                  <th className={th}>適用される区分（令和8年分）</th>
                  <th className={thr}>給与所得控除額</th>
                  <th className={thr}>給与所得</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>300万円</td><td className={td}>220万円超360万円以下：収入金額×30％＋8万円</td><td className={tdr}>980,000</td><td className={tdr}>2,020,000</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>350万円</td><td className={td}>220万円超360万円以下：収入金額×30％＋8万円</td><td className={tdr}>1,130,000</td><td className={tdr}>2,370,000</td></tr>
                <tr><td className={td}>360万円</td><td className={td}>220万円超360万円以下：収入金額×30％＋8万円</td><td className={tdr}>1,160,000</td><td className={tdr}>2,440,000</td></tr>
                <tr><td className={td}>400万円</td><td className={td}>360万円超660万円以下：収入金額×20％＋44万円</td><td className={tdr}>1,240,000</td><td className={tdr}>2,760,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトが国税庁 No.1410 の式で計算した値です。収入660万円未満は所得税法別表第五によりますが、いずれの年収も4,000円で割り切れるため、式による値と同じです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            年収が300万円から350万円に50万円増えると、給与所得控除額は15万円（増えた額の30％）増え、給与所得の増加は35万円にとどまります。一方、350万円から400万円では360万円を境に控除の率が20％に下がるため、給与所得控除額の増加は11万円、給与所得の増加は39万円です。給与所得は所得税・住民税の計算のもとになるため、350万円から400万円への増加では、300万円から350万円への増加より税額の増え方が大きくなります（所得税は1万4,200円増から1万6,400円増、住民税は2万7,900円増から3万2,000円増。40歳未満・賞与なし）。なお、給与所得237万円は、所得税の基礎控除が104万円となる「合計所得金額489万円以下」の区分に入ります（国税庁 No.1199）。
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
                <tr><td className={td}>月29万1,666円 40歳未満</td><td className={tdr}>14,775</td><td className={tdr}>345</td><td className={tdr}>27,450</td><td className={tdr}>1,458</td><td className={tdr}>44,028</td></tr>
                <tr><td className={td}>月29万1,666円 40歳以上</td><td className={tdr}>17,205</td><td className={tdr}>345</td><td className={tdr}>27,450</td><td className={tdr}>1,458</td><td className={tdr}>46,458</td></tr>
                <tr><td className={td}>月給24万円 40歳未満</td><td className={tdr}>11,820</td><td className={tdr}>276</td><td className={tdr}>21,960</td><td className={tdr}>1,200</td><td className={tdr}>35,256</td></tr>
                <tr><td className={td}>月給24万円 40歳以上</td><td className={tdr}>13,764</td><td className={tdr}>276</td><td className={tdr}>21,960</td><td className={tdr}>1,200</td><td className={tdr}>37,200</td></tr>
                <tr><td className={td}>賞与31万円 40歳未満</td><td className={tdr}>15,267</td><td className={tdr}>356</td><td className={tdr}>28,365</td><td className={tdr}>1,550</td><td className={tdr}>45,538</td></tr>
                <tr><td className={td}>賞与31万円 40歳以上</td><td className={tdr}>17,778</td><td className={tdr}>356</td><td className={tdr}>28,365</td><td className={tdr}>1,550</td><td className={tdr}>48,049</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額30万円・24万円の「折半額」の欄と一致することを確認しています。賞与31万円の値は標準賞与額31万円に同じ料率を掛け、50銭以下を切り捨てたものです（例：健康保険料は31万円×9.85％÷2＝1万5,267.5円→1万5,267円）。雇用保険料は12か月目（29万1,674円）も1,458円です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表によって決まり、年末調整で年税額との差が精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収300万円・400万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで計算した、賞与なし（年収÷12を毎月支給）の場合の比較です（単位：円）。年収300万円・400万円の値は、<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>・<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>の表と同じです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収300万円</th>
                  <th className={thr}>年収350万円</th>
                  <th className={thr}>年収400万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。かっこ内は手取り率です。月額は350万円が29万1,666円、400万円が33万3,333円で、12か月目で合計を調整しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            300万〜400万円の範囲では、いずれも所得税は5％の区分（課税所得194万9,000円まで）に収まっています。エンジニアの給与水準については<Link href="/knowledge/engineer-low-salary/" className="text-blue-600 hover:underline">エンジニアの給料は安いのか</Link>で、公的統計をもとにご説明しています。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収が50万円増えたときに残る額は、300万→350万円で77.5％、350万→400万円で76.2％でした</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの場合、年収300万円から350万円に増えると手取りは38万7,292円（増えた額の77.5％）、350万円から400万円では38万980円（76.2％）増えました（当サイト算出）。350万円から400万円のほうが残る割合が低いのは、前の節のとおり給与所得控除の率が30％から20％に下がり、所得税・住民税の増え方が大きくなるためです。社会保険料の増加は、300万→350万円が7万608円、350万→400万円が7万620円で、ほぼ同じでした。40歳以上の場合は、それぞれ38万3,904円（76.8％）、37万7,992円（75.6％）です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収350万円では賞与ありのほうが手取りが年1万1,888円多くなりました</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満の場合、月給24万円×12か月＋賞与31万円×2回のほうが、月29万1,666円×12か月より手取りが年1万1,888円多くなりました（40歳以上では年1万2,798円）。社会保険料は賞与なしのほうが年1万4,188円多く、その分、所得税（800円）と住民税（1,500円）は少し少なくなっています。月29万1,666円は実際の給与より8,334円高い標準報酬月額30万円で保険料が計算される一方、月給24万円は標準報酬月額と実際の給与が同額のためです。賞与の有無そのものではなく、月給が等級のどこに当てはまるかによって差が生じています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">差し引かれる額の74.1％は社会保険料で、基礎控除の引き上げによる所得税の減少は年8,200円です</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満・賞与なしの場合、差し引かれる額71万2,636円のうち、社会保険料が52万8,336円（74.1％）、住民税が14万3,500円（20.1％）、所得税が4万800円（5.7％）でした（当サイト算出）。年収に対する社会保険料の割合は15.1％です。年収350万円の給与所得は237万円で、令和7年分の所得税の基礎控除は合計所得金額132万円超336万円以下の区分で88万円でしたが、令和8年分は104万円になりました（国税庁 No.1199）。当サイトの計算では、基礎控除が88万円の場合の所得税は4万9,000円、104万円の場合は4万800円で、年8,200円少なくなります（40歳未満・賞与なし）。給与所得控除は、収入220万円超360万円以下の区分では令和7年分と同じ式（収入金額×30％＋8万円）のため、年収350万円の給与所得は変わりません。住民税の基礎控除（43万円）も変わっていないため、住民税の額には影響しません。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額は、協会けんぽの保険料額表で該当する等級を確認して入力しています。給与所得は、国税庁 No.1410 の令和8年分の表と所得税法別表第五の計算方法にしたがい、収入360万円以下と360万円超で式を分けています（収入220万円未満は対象外としています）。年収350万円は、プログラムの「gross &lt;= 3600000」の分岐（収入×70％－8万円）で計算されます。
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
        sb = b // 1000 * 1000              # 標準賞与額（本記事の例は健保の年度上限573万円未満）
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

cases = {
    "350万円 賞与なし": (even(3500000), [], 300000),
    "350万円 賞与あり": ([240000] * 12, [310000, 310000], 240000),
    "300万円 賞与なし": (even(3000000), [], 260000),
    "400万円 賞与なし": (even(4000000), [], 340000),
}
for name, (pays, bonuses, std) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月9日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`350万円 賞与なし 40歳未満 [3500000, 177300, 4140, 329400, 17496, 528336, 2370000, 1040000, 801000, 40800, 1411000, 143500, 2787364] 79.6%
350万円 賞与なし 40歳以上 [3500000, 206460, 4140, 329400, 17496, 557496, 2370000, 1040000, 772000, 39400, 1382000, 140600, 2762504] 78.9%
350万円 賞与あり 40歳未満 [3500000, 172374, 4024, 320250, 17500, 514148, 2370000, 1040000, 815000, 41600, 1425000, 145000, 2799252] 80.0%
350万円 賞与あり 40歳以上 [3500000, 200724, 4024, 320250, 17500, 542498, 2370000, 1040000, 787000, 40100, 1397000, 142100, 2775302] 79.3%
300万円 賞与なし 40歳未満 [3000000, 153660, 3588, 285480, 15000, 457728, 2020000, 1040000, 522000, 26600, 1132000, 115600, 2400072] 80.0%
300万円 賞与なし 40歳以上 [3000000, 178932, 3588, 285480, 15000, 483000, 2020000, 1040000, 497000, 25300, 1107000, 113100, 2378600] 79.3%
400万円 賞与なし 40歳未満 [4000000, 200940, 4692, 373320, 20004, 598956, 2760000, 1040000, 1121000, 57200, 1731000, 175500, 3168344] 79.2%
400万円 賞与なし 40歳以上 [4000000, 233988, 4692, 373320, 20004, 632004, 2760000, 1040000, 1087000, 55400, 1697000, 172100, 3140496] 78.5%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、いずれも合計課税所得金額が200万円以下のため5万円×5％＝2,500円（区民税1,500円・都民税1,000円）としています。年収300万円・400万円の実行結果は、<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>・<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>の表の値と一致することを確認しています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>配偶者や子どもを扶養している場合：配偶者控除・扶養控除により所得税・住民税が減ります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、地震保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で所得税・住民税が軽減されます</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>退職して次の入社まで期間が空く場合：国民健康保険や任意継続に切り替わり、保険料が変わります。<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保の選び方</Link>をご覧ください</li>
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額は原則として4〜6月の報酬の平均で決まるため、等級が上がり、社会保険料が増えることがあります。月29万1,666円は等級の上限（31万円未満）まで1万8,334円の幅があります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。収入と所得の違いや源泉徴収票の見方は<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した前後の年収の手取り：<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-450man/" className="text-blue-600 hover:underline">年収450万円の手取りはいくら？</Link></li>
            <li>賞与の平均額（公的統計）：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均はいくら？</Link></li>
            <li>エンジニアの給与水準の比較：<Link href="/knowledge/engineer-low-salary/" className="text-blue-600 hover:underline">エンジニアの給料は安いのか</Link></li>
            <li>年収を上げる交渉の進め方：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉のコツ</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月9日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>厚生労働省「令和8年度 雇用保険料率のご案内」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>e-Gov法令検索「地方税法」第314条の2第2項（住民税の基礎控除）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>総務省「個人住民税」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収300万円の手取りはいくら？", href: "/knowledge/take-home-300man/" },
              { name: "年収400万円の手取りはいくら？", href: "/knowledge/take-home-400man/" },
              { name: "ボーナスの平均はいくら？", href: "/knowledge/bonus-average/" },
              { name: "エンジニアの給料は安いのか", href: "/knowledge/engineer-low-salary/" },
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
