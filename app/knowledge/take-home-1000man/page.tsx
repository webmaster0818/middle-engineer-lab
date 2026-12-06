import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1000万円の手取りはいくら？給与所得控除・厚生年金の上限と賞与の有無で当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収1000万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約708万〜727万円です。給与所得控除と厚生年金の上限、賞与の有無による差、年収800万・1200万円との比較も掲載しています。";
const URL = "/knowledge/take-home-1000man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "limits", label: "年収1000万円で新たに効く3つの規定" },
  { id: "result", label: "年収1000万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収700万・800万・1200万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1000万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約708万〜727万円（手取り率70.8〜72.7％）です。40歳未満で賞与なしの場合は727万4,324円、40歳以上で賞与なしの場合は721万8,348円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収1000万円の月の手取りはいくらですか？",
    a: "賞与なし（月83万3,333円）で40歳未満の場合、年間の手取りを12で割ると月約60.6万円です。毎月の給与から天引きされる社会保険料は10万5,473円（40歳以上は11万2,196円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収1000万円になると所得税の税率は33％になりますか？",
    a: "本記事の前提では33％にはなりません。所得税の税率は年収ではなく「課税される所得金額」で決まり、33％が適用されるのは課税所得900万円超1,800万円以下の部分です（国税庁 No.2260）。年収1000万円・40歳未満・賞与なしの課税所得は616万4,000円で、20％の区分（330万円〜694.9万円）に当たります。同じ前提の年収1200万円でも課税所得は806万3,000円で、23％の区分です。",
  },
  {
    q: "年収1000万円の場合、賞与がある場合とない場合で手取りは変わりますか？",
    a: "当サイトの計算では、月83万3,333円×12か月（賞与なし）のほうが、月給62万5,000円×12か月＋賞与125万円×2回（賞与あり）より手取りが年13万5,408円多くなりました（40歳未満）。厚生年金の標準報酬月額は65万円が上限のため、月給が高い賞与なしの場合は毎月の厚生年金保険料が頭打ちになる一方、賞与には1回150万円まで保険料がかかるためです。ただし、厚生年金保険料が多い分、将来の厚生年金の額の計算の基礎となる額も多くなります。",
  },
  {
    q: "2026年の税制改正で、年収1000万円の手取りは変わりましたか？",
    a: "国税庁によると、合計所得金額655万円超2,350万円以下の人の所得税の基礎控除は、令和7年分の58万円から令和8年分は62万円になりました。年収1000万円の給与所得は805万円でこの区分に当たります。一方、給与所得控除の上限195万円（給与収入850万円超）は令和7年分と同じです。改正は令和8年12月1日に施行されるため、会社員の場合は2026年の年末調整で反映されます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["10,000,000", "10,000,000", "10,000,000", "10,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["830,000", "830,000", "620,000", "620,000"] },
  { label: "標準報酬月額（厚生年金）", v: ["650,000（上限）", "650,000（上限）", "620,000", "620,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["490,524", "571,200", "489,544", "570,058"] },
  { label: "子ども・子育て支援金", v: ["11,448", "11,448", "11,430", "11,430"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "909,510", "909,510"] },
  { label: "雇用保険料", v: ["50,004", "50,004", "50,000", "50,000"] },
  { label: "社会保険料 合計", v: ["1,265,676", "1,346,352", "1,460,484", "1,540,998"], strong: true },
  { label: "給与所得（年収－給与所得控除の上限195万円）", v: ["8,050,000", "8,050,000", "8,050,000", "8,050,000"] },
  { label: "所得税の課税所得（基礎控除62万円）", v: ["6,164,000", "6,083,000", "5,969,000", "5,889,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["822,200", "805,600", "782,300", "766,000"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["6,354,000", "6,273,000", "6,159,000", "6,079,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["637,800", "629,700", "618,300", "610,300"], strong: true },
  { label: "差し引かれる額の合計", v: ["2,725,676", "2,781,652", "2,861,084", "2,917,298"] },
  { label: "手取り（年間）", v: ["7,274,324", "7,218,348", "7,138,916", "7,082,702"], strong: true },
  { label: "手取り率", v: ["72.7％", "72.2％", "71.4％", "70.8％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約606,200", "約601,500", "約594,900", "約590,200"] },
];

// 700万円は /knowledge/take-home-700man/ の計算結果、800万・1000万・1200万円は calc.py の実行結果（いずれも賞与なし）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険／厚生年金）", v: ["590,000／590,000", "680,000／650,000", "830,000／650,000", "980,000／650,000"] },
  { label: "給与所得", v: ["5,200,000", "6,100,000", "8,050,000", "10,050,000"] },
  { label: "所得税の基礎控除（令和8年分）", v: ["670,000", "670,000", "620,000", "620,000"] },
  { label: "所得税の課税所得 40歳未満", v: ["3,490,000", "4,265,000", "6,164,000", "8,063,000"] },
  { label: "社会保険料 40歳未満", v: ["1,039,644", "1,164,960", "1,265,676", "1,366,404"] },
  { label: "所得税 40歳未満", v: ["276,100", "434,400", "822,200", "1,244,000"] },
  { label: "住民税 40歳未満", v: ["375,500", "453,000", "637,800", "827,700"] },
  { label: "手取り 40歳未満", v: ["5,308,756（75.8％）", "5,947,640（74.3％）", "7,274,324（72.7％）", "8,561,896（71.3％）"], strong: true },
  { label: "社会保険料 40歳以上", v: ["1,096,992", "1,231,056", "1,346,352", "1,461,660"] },
  { label: "所得税 40歳以上", v: ["264,500", "420,700", "805,600", "1,221,700"] },
  { label: "住民税 40歳以上", v: ["369,700", "446,200", "629,700", "818,200"] },
  { label: "手取り 40歳以上", v: ["5,268,808（75.3％）", "5,902,044（73.8％）", "7,218,348（72.2％）", "8,498,440（70.8％）"], strong: true },
];

// 上の比較表の差額（当サイト算出）
const stepRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収の増加額", v: ["1,000,000", "2,000,000", "2,000,000"] },
  { label: "社会保険料の増加 40歳未満", v: ["125,316", "100,716", "100,728"] },
  { label: "所得税の増加 40歳未満", v: ["158,300", "387,800", "421,800"] },
  { label: "住民税の増加 40歳未満", v: ["77,500", "184,800", "189,900"] },
  { label: "手取りの増加 40歳未満", v: ["638,884（63.9％）", "1,326,684（66.3％）", "1,287,572（64.4％）"], strong: true },
  { label: "手取りの増加 40歳以上", v: ["633,236（63.3％）", "1,316,304（65.8％）", "1,280,092（64.0％）"], strong: true },
];

export default function TakeHome1000manPage() {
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
          { name: "年収1000万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収1000万円の手取りはいくら？給与所得控除・厚生年金の上限と賞与の有無で当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1000万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収1000万円の手取りは年間約708万〜727万円（手取り率70.8〜72.7％）です（当サイト算出）。月あたりに直すと約59.0万〜60.6万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月83万3,333円×12か月）：手取り727万4,324円。差し引かれる額は社会保険料126.6万円、所得税82.2万円、住民税63.8万円です</li>
              <li>・40歳以上は介護保険料が加わり、同じ条件で手取りは721万8,348円（年約5.6万円少ない）になります</li>
              <li>・年収1000万円では、給与所得控除が上限の195万円、厚生年金の標準報酬月額が上限の65万円、所得税の基礎控除が62万円になります。所得税の税率は、本記事の前提では33％ではなく20％の区分です</li>
              <li>・扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          年収1000万円は、エンジニアがマネージャー職や高度な専門職への転職で目標にすることの多い水準です。求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、生活設計には手取り額の確認が欠かせません。年収1000万円の前後では、給与所得控除や厚生年金保険料に上限があるなど、年収700万円前後とは計算の仕組みが一部変わります。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、手取り額を当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          年収1000万円に届くエンジニアの割合や到達ルートについては、<Link href="/salary/1000man/" className="text-blue-600 hover:underline">年収1000万円エンジニアの割合と3つの到達ルート</Link>でご説明しています。本記事は、その年収を得た場合に実際に受け取る金額の計算に絞っています。同じ方法で計算した<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険の保険料・報酬比例部分",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1411・No.1199・No.2260",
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
            手取り額は、住んでいる地域、加入している健康保険、年齢、家族構成、賞与の配分によって変わります。本記事では、<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>と同じ次の条件で計算しています。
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月83万3,333円×12か月（12か月目は83万3,337円として合計1000万円に調整）<br />賞与あり：月給62万5,000円×12か月＋賞与125万円×2回（賞与計250万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。そのため、2026年に実際に天引きされる住民税は2025年の所得に対するものです。本記事では、2026年の年収1000万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。2026年中に実際に差し引かれた額とは少し異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            給与収入が850万円を超える人には「所得金額調整控除」という制度があります。国税庁 No.1411によると、年末調整で適用できる「子ども・特別障害者等を有する者等の所得金額調整控除」の対象は、給与収入850万円超で、本人が特別障害者に該当する、23歳未満の扶養親族がいる、特別障害者である同一生計配偶者または扶養親族がいる、のいずれかに当たる人です。本記事の前提（独身・扶養なし・本人は障害者に該当しない）ではいずれにも当たらないため、この控除は計算に含めていません。23歳未満の子どもを扶養している場合などは、国税庁の算式（給与収入（1,000万円超の場合は1,000万円）－850万円）×10％の額が給与所得から差し引かれ、本記事の金額より手取りが多くなります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料は労使折半のため、従業員が負担するのは料率の半分です。料率・税制は年収700万円の手取りの記事と同じものを使い、2026年12月6日に各公式サイトで改めて確認しています。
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
                <tr><td className={td}>標準報酬月額の上限</td><td className={td}>健康保険139万円（50等級）、厚生年金65万円（32等級）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）・日本年金機構</td></tr>
                <tr><td className={td}>標準賞与額の上限</td><td className={td}>健康保険・介護保険・子ども・子育て支援金は年度累計573万円、厚生年金は1か月150万円</td><td className={td}>同上</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限・令和8年分）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円以下：104万円、489万円超655万円以下：67万円、655万円超2,350万円以下：62万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得330万〜694.9万円：20％（控除額42万7,500円）、695万〜899.9万円：23％（同63万6,000円）、900万〜1,799.9万円：33％（同153万6,000円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の給与所得控除（収入850万円超）</td><td className={td}>195万円</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>最高43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合、算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。給与所得控除と基礎控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1410・No.1199）。国税庁 No.2260によると、令和8年度税制改正により令和9年以後は防衛特別所得税の創設と復興特別所得税の税率の引下げが行われますが、両者の合計税率に変更はないとされています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="limits" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1000万円で新たに効く3つの規定</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収700万円の計算と比べて、年収1000万円では次の3つの規定が手取りに影響します。いずれも2026年12月6日に公式サイトで確認した内容です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規定</th>
                  <th className={th}>内容</th>
                  <th className={th}>年収1000万円での当てはまり方</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得控除の上限</td><td className={td}>給与収入850万円超（8,500,001円以上）は195万円で一定</td><td className={td}>給与所得は1000万円－195万円＝805万円</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>厚生年金の標準報酬月額の上限</td><td className={td}>1等級（8万8千円）から32等級（65万円）まで。報酬月額63万5,000円以上は65万円</td><td className={td}>賞与なし（月83万3,333円）は健康保険が83万円、厚生年金は65万円で計算</td><td className={td}>日本年金機構・協会けんぽ 保険料額表（東京支部）</td></tr>
                <tr><td className={td}>所得税の基礎控除の区分</td><td className={td}>合計所得金額655万円超2,350万円以下は62万円（令和8年分）</td><td className={td}>給与所得805万円のため62万円（年収800万円の67万円より5万円少ない）</td><td className={td}>国税庁 No.1199</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトが各出典の該当箇所を整理したものです。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">(1) 給与所得控除は給与収入850万円超で195万円が上限です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与所得は、給与収入から給与所得控除額を差し引いて計算します。国税庁 No.1410によると、令和8年分の給与所得控除額は、給与収入660万円超850万円以下で「収入金額×10％＋110万円」、850万円超で195万円（上限）です。国税庁の速算表でも、給与収入850万円以上の給与所得は「収入金額－195万円」とされています。このため、給与収入が850万円を超えると、増えた収入はすべて給与所得に加わります。年収1000万円の給与所得は805万円です。東京都主税局によると、住民税の計算でも給与収入850万円超の給与所得控除額は195万円です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">(2) 厚生年金の標準報酬月額は65万円が上限です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構によると、厚生年金保険の標準報酬月額は1等級（8万8千円）から32等級（65万円）までの32等級です。協会けんぽの令和8年度保険料額表（東京支部）でも、健康保険の35等級・厚生年金の32等級が標準報酬月額65万円（報酬月額63万5,000円以上66万5,000円未満）とされ、それより上の等級（健康保険は50等級・139万円まで）には厚生年金の欄がありません。月83万3,333円は、健康保険では40等級の83万円（報酬月額81万円以上85万5,000円未満）に当たりますが、厚生年金は65万円で計算され、従業員負担の厚生年金保険料は月5万9,475円で一定です。一方、賞与にかかる厚生年金保険料は、標準賞与額（1,000円未満切り捨て）1回150万円までが対象です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">(3) 所得税の基礎控除は合計所得金額655万円超で62万円です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.1199によると、令和8年分の所得税の基礎控除は、合計所得金額489万円超655万円以下で67万円、655万円超2,350万円以下で62万円です。給与収入だけの場合、合計所得金額は給与所得と同じ額になります。給与収入850万円の給与所得は850万円×90％－110万円＝655万円のため、当サイトの確認では、給与収入が850万円を超えると給与所得控除が上限に達するのと同時に、基礎控除も67万円から62万円に下がります。また、課税所得が900万円を超える部分には33％の税率が適用されますが（国税庁 No.2260）、本記事の前提では年収1000万円の課税所得は616万4,000円（40歳未満・賞与なし）で、20％の区分に当たります。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1000万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月6日、Pythonで計算）。賞与なしは月83万3,333円×12か月、賞与ありは月給62万5,000円×12か月＋賞与125万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月83万3,333円は健康保険が「81万円以上85万5,000円未満」の83万円、厚生年金は上限の65万円です。月給62万5,000円は「60万5,000円以上63万5,000円未満」の62万円で、健康保険・厚生年金とも62万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額に同じ料率を掛けます（厚生年金は1回150万円まで）。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収1000万円から給与所得控除の上限195万円を引き、給与所得805万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税62万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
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
                <tr><td className={td}>月83万3,333円 40歳未満</td><td className={tdr}>40,877</td><td className={tdr}>954</td><td className={tdr}>59,475</td><td className={tdr}>4,167</td><td className={tdr}>105,473</td></tr>
                <tr><td className={td}>月83万3,333円 40歳以上</td><td className={tdr}>47,600</td><td className={tdr}>954</td><td className={tdr}>59,475</td><td className={tdr}>4,167</td><td className={tdr}>112,196</td></tr>
                <tr><td className={td}>月給62万5,000円 40歳未満</td><td className={tdr}>30,535</td><td className={tdr}>713</td><td className={tdr}>56,730</td><td className={tdr}>3,125</td><td className={tdr}>91,103</td></tr>
                <tr><td className={td}>月給62万5,000円 40歳以上</td><td className={tdr}>35,557</td><td className={tdr}>713</td><td className={tdr}>56,730</td><td className={tdr}>3,125</td><td className={tdr}>96,125</td></tr>
                <tr><td className={td}>賞与125万円 40歳未満</td><td className={tdr}>61,562</td><td className={tdr}>1,437</td><td className={tdr}>114,375</td><td className={tdr}>6,250</td><td className={tdr}>183,624</td></tr>
                <tr><td className={td}>賞与125万円 40歳以上</td><td className={tdr}>71,687</td><td className={tdr}>1,437</td><td className={tdr}>114,375</td><td className={tdr}>6,250</td><td className={tdr}>193,749</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（calc.py と同じ式をPythonで実行）。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額83万円・65万円・62万円の「折半額」の欄（端数は50銭以下切り捨て）と一致することを確認しています。12か月目（83万3,337円）の雇用保険料も4,167円です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表によって決まり、年末調整で年税額との差が精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収700万・800万・1200万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の年収800万円・1200万円の手取りも計算しました。年収700万円は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>の計算結果です（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収700万円</th>
                  <th className={thr}>年収800万円</th>
                  <th className={thr}>年収1000万円</th>
                  <th className={thr}>年収1200万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額は700万円が58万3,333円、800万円が66万6,667円、1000万円が83万3,333円、1200万円が100万円です（700万・800万・1000万円は12か月目で合計を調整）。かっこ内は手取り率です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">年収が増えたときの手取りの増え方</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の表から、年収が増えたときの社会保険料・税金・手取りの増加額を当サイトで計算しました（単位：円、かっこ内は年収の増加額のうち手取りとして残る割合）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>700万→800万円</th>
                  <th className={thr}>800万→1000万円</th>
                  <th className={thr}>1000万→1200万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（比較表の各年収の値の差）。いずれも賞与なしの場合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収が800万円から1000万円に200万円増えると、手取りは132万6,684円増えます。1000万円から1200万円では128万7,572円の増加です。年収800万円以上では厚生年金保険料が上限で一定のため、社会保険料の増加は健康保険・子ども・子育て支援金・雇用保険の分だけになり、200万円あたり約10万円にとどまります。一方、所得税は800万→1000万円で38万7,800円、1000万→1200万円で42万1,800円増えています。年収1200万円では課税所得が695万円を超え、超えた部分に23％の税率がかかるためです。各年収帯で求められる役割は、<Link href="/salary/800man/" className="text-blue-600 hover:underline">年収800万円</Link>・<Link href="/salary/1000man/" className="text-blue-600 hover:underline">年収1000万円</Link>・<Link href="/salary/1200man/" className="text-blue-600 hover:underline">年収1200万円</Link>のページでご説明しています。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賞与なしのほうが手取りは年13万5,408円多くなります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1000万円・40歳未満の場合、賞与なし（月83万3,333円×12か月）の手取りは727万4,324円、賞与あり（月給62万5,000円×12か月＋賞与125万円×2回）は713万8,916円で、賞与なしのほうが年13万5,408円多くなりました（40歳以上では13万5,646円）。差の大部分は厚生年金保険料です。賞与なしの場合、標準報酬月額が上限の65万円で頭打ちになり、厚生年金保険料は年71万3,700円です。賞与ありの場合は、月給分（標準報酬月額62万円）に加えて賞与125万円にも保険料がかかり、年90万9,510円になります。その差19万5,810円から、社会保険料控除が増える分の所得税（3万9,900円）・住民税（1万9,500円）の減少を差し引いた額が手取りの差です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">ただし、厚生年金保険料が多い分、将来の年金額の計算の基礎も多くなります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構によると、老齢厚生年金の報酬比例部分は、平成15年4月以降の加入期間について、各月の標準報酬月額と標準賞与額の総額をもとにした「平均標準報酬額」を使って計算されます。また、賞与支払届で決まる標準賞与額は「被保険者が受給する年金額の計算の基礎となるもの」とされています。本記事の例では、1年間の標準報酬月額と標準賞与額の合計は、賞与なしが780万円（65万円×12か月）、賞与ありが994万円（62万円×12か月＋125万円×2回）です。賞与ありの場合は、現在の手取りは少なくなる一方で、将来の厚生年金の額の計算の基礎となる額は多くなります。将来の年金額は加入期間全体の報酬や再評価率によって決まるため、本記事では金額の試算はしていません。賞与の配分は勤務先の給与制度で決まるもので、従業員が選べるものではない点にもご留意ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収850万円を境に、給与所得控除と基礎控除が同時に変わります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与収入850万円を超えると給与所得控除が195万円で一定になり、同時に合計所得金額が655万円を超えて所得税の基礎控除が67万円から62万円に下がります。年収800万円（給与所得610万円）と年収1000万円（給与所得805万円）で基礎控除が異なるのはこのためです。年収800万円から1000万円への200万円の増加に対して所得税は38万7,800円（100万円あたり約19.4万円）増えており、700万→800万円（100万円の増加で15万8,300円）より増え方が大きくなっています。給与所得控除が上限に達して給与所得が年収と同じだけ増えること、厚生年金保険料が上限に達して社会保険料控除の増加が小さくなること、基礎控除が下がることが重なっているためです。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">「年収1000万円で税率33％」は本記事の前提では当てはまりません</h3>
          <p className="text-slate-600 leading-relaxed">
            所得税の税率は、年収ではなく課税所得（給与所得から社会保険料控除・基礎控除などを引いた額）に対して段階的にかかります。年収1000万円・40歳未満・賞与なしの課税所得は616万4,000円で、20％の区分（330万円〜694.9万円）です。同じ前提の年収1200万円でも課税所得は806万3,000円で23％の区分にとどまり、33％の区分（課税所得900万円超）には届きません。なお、住民税の所得割は課税所得にかかわらず10％です。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。年収700万円の記事で使ったプログラムに、給与所得控除の上限（給与収入850万円超で195万円）と所得税の33％の区分を加えたものです。標準報酬月額は、協会けんぽの保険料額表で該当する等級を確認して入力しています（厚生年金は上限65万円）。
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

    # 給与所得（660万円未満は所得税法別表第五：4,000円未満切捨て後に計算）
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
    "1000万円 賞与なし": (even(10000000), [], 830000, 650000),
    "1000万円 賞与あり": ([625000] * 12, [1250000, 1250000], 620000, 620000),
    "800万円 賞与なし": (even(8000000), [], 680000, 650000),
    "1200万円 賞与なし": (even(12000000), [], 980000, 650000),
}
for name, (pays, bonuses, std, std_p) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, std_p, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月6日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`1000万円 賞与なし 40歳未満 [10000000, 490524, 11448, 713700, 50004, 1265676, 8050000, 620000, 6164000, 822200, 6354000, 637800, 7274324] 72.7%
1000万円 賞与なし 40歳以上 [10000000, 571200, 11448, 713700, 50004, 1346352, 8050000, 620000, 6083000, 805600, 6273000, 629700, 7218348] 72.2%
1000万円 賞与あり 40歳未満 [10000000, 489544, 11430, 909510, 50000, 1460484, 8050000, 620000, 5969000, 782300, 6159000, 618300, 7138916] 71.4%
1000万円 賞与あり 40歳以上 [10000000, 570058, 11430, 909510, 50000, 1540998, 8050000, 620000, 5889000, 766000, 6079000, 610300, 7082702] 70.8%
800万円 賞与なし 40歳未満 [8000000, 401880, 9384, 713700, 39996, 1164960, 6100000, 670000, 4265000, 434400, 4505000, 453000, 5947640] 74.3%
800万円 賞与なし 40歳以上 [8000000, 467976, 9384, 713700, 39996, 1231056, 6100000, 670000, 4198000, 420700, 4438000, 446200, 5902044] 73.8%
1200万円 賞与なし 40歳未満 [12000000, 579180, 13524, 713700, 60000, 1366404, 10050000, 620000, 8063000, 1244000, 8253000, 827700, 8561896] 71.3%
1200万円 賞与なし 40歳以上 [12000000, 674436, 13524, 713700, 60000, 1461660, 10050000, 620000, 7968000, 1221700, 8158000, 818200, 8498440] 70.8%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、本記事の条件では最低額の2,500円（区民税1,500円・都民税1,000円）としています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>配偶者や子どもを扶養している場合：配偶者控除・扶養控除により所得税・住民税が減ります。23歳未満の扶養親族がいる場合は、所得金額調整控除の対象にもなります（国税庁 No.1411）</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、地震保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で所得税・住民税が軽減されます</li>
            <li>賞与の配分が異なる場合：月給が標準報酬月額の上限（厚生年金65万円）を超える部分には厚生年金保険料がかからないため、同じ年収でも月給と賞与の割合によって社会保険料が変わります。賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>でご紹介しています</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>退職して次の入社まで期間が空く場合：国民健康保険や任意継続に切り替わり、保険料が変わります。<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保の選び方</Link>をご覧ください</li>
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額は原則として4〜6月の報酬の平均で決まるため、健康保険の等級が上がり、社会保険料が増えることがあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。転職の際は、内定先の年収を額面で比べるだけでなく、賞与の配分や健康保険の種類も確認しておくと、手取りの見込みを立てやすくなります。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>年収1000万円に届くエンジニアの割合と到達ルート：<Link href="/salary/1000man/" className="text-blue-600 hover:underline">年収1000万円エンジニアの割合と3つの到達ルート</Link></li>
            <li>同じ方法で計算したほかの年収の手取り：<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link></li>
            <li>賞与の平均額：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均はいくら？</Link></li>
            <li>年収交渉の進め方：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">エンジニア転職の年収交渉ガイド</Link></li>
            <li>転職の年の住民税の徴収方法：<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link></li>
            <li>年代別の年収の目安：<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link>・<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収相場</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月6日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表」：<a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08</a></li>
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険の保険料」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>日本年金機構「従業員に賞与を支給したときの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html</a></li>
            <li>日本年金機構 年金用語集「報酬比例部分」：<a href="https://www.nenkin.go.jp/service/yougo/hagyo/hoshuhirei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/yougo/hagyo/hoshuhirei.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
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
              { name: "年収1000万円エンジニアの割合と3つの到達ルート", href: "/salary/1000man/" },
              { name: "年収700万円の手取りはいくら？", href: "/knowledge/take-home-700man/" },
              { name: "年収500万円の手取りはいくら？", href: "/knowledge/take-home-500man/" },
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
