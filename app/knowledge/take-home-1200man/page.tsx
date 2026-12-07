import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収1200万円の手取りはいくら？厚生年金の上限・賞与の有無・40歳以上で当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収1200万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約831万〜856万円です。賞与の有無による差、年収1100万・1300万円との比較も掲載しています。";
const URL = "/knowledge/take-home-1200man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収1200万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収1100万円・1300万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収1200万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約831万〜856万円（手取り率69.2〜71.3％）です。40歳未満で賞与なしの場合は856万1,896円、40歳以上で賞与なしの場合は849万8,440円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収1200万円の月の手取りはいくらですか？",
    a: "賞与なし（月100万円）で40歳未満の場合、年間の手取りを12で割ると月約71.3万円です。毎月の給与から天引きされる社会保険料は11万3,867円（40歳以上は12万1,805円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "賞与がある場合とない場合で、手取りは変わりますか？",
    a: "当サイトの計算では、月100万円×12か月の場合のほうが、月給75万円×12か月＋賞与150万円×2回の場合より手取りが年19万884円多くなりました（40歳未満。40歳以上では年19万1,828円）。厚生年金の標準報酬月額は65万円が上限のため、賞与なしでは厚生年金保険料が年71万3,700円で頭打ちになる一方、賞与ありでは賞与150万円にも保険料がかかり年98万8,200円になるためです。",
  },
  {
    q: "年収1200万円の所得税の税率は何％ですか？",
    a: "本記事の前提（40歳未満・賞与なし）では、課税所得は806万3,000円で、所得税の速算表の23％の区分（695万円以上900万円未満）に当たります（国税庁 No.2260）。年収1300万円（同じ前提）でも課税所得は899万2,000円で23％の区分に収まりました。税率は年収ではなく課税所得で決まり、扶養控除やiDeCoなどの控除があると課税所得は下がります。",
  },
  {
    q: "2026年の税制改正で手取りは増えましたか？",
    a: "国税庁によると、合計所得金額655万円超2,350万円以下の人の所得税の基礎控除は、令和7年分の58万円から令和8年分は62万円になりました。年収1200万円の給与所得は1,005万円でこの区分に当たり、当サイトの計算では令和7年分の基礎控除で計算した場合より所得税が年9,400円少なくなります（40歳未満・賞与なし）。改正は令和8年12月1日に施行されるため、会社員の場合は2026年の年末調整で反映されます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（c1200.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["12,000,000", "12,000,000", "12,000,000", "12,000,000"] },
  { label: "標準報酬月額（健康保険）", v: ["980,000", "980,000", "750,000", "750,000"] },
  { label: "標準報酬月額（厚生年金・上限65万円）", v: ["650,000", "650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["579,180", "674,436", "590,994", "688,194"] },
  { label: "子ども・子育て支援金", v: ["13,524", "13,524", "13,794", "13,794"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "988,200", "988,200"] },
  { label: "雇用保険料", v: ["60,000", "60,000", "60,000", "60,000"] },
  { label: "社会保険料 合計", v: ["1,366,404", "1,461,660", "1,652,988", "1,750,188"], strong: true },
  { label: "給与所得（年収－給与所得控除195万円）", v: ["10,050,000", "10,050,000", "10,050,000", "10,050,000"] },
  { label: "所得税の課税所得（基礎控除62万円）", v: ["8,063,000", "7,968,000", "7,777,000", "7,679,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["1,244,000", "1,221,700", "1,176,900", "1,153,900"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["8,253,000", "8,158,000", "7,967,000", "7,869,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["827,700", "818,200", "799,100", "789,300"], strong: true },
  { label: "差し引かれる額の合計", v: ["3,438,104", "3,501,560", "3,628,988", "3,693,388"] },
  { label: "手取り（年間）", v: ["8,561,896", "8,498,440", "8,371,012", "8,306,612"], strong: true },
  { label: "手取り率", v: ["71.3％", "70.8％", "69.8％", "69.2％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約713,500", "約708,200", "約697,600", "約692,200"] },
];

const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額（健康保険）", v: ["930,000", "980,000", "1,090,000"] },
  { label: "給与所得", v: ["9,050,000", "10,050,000", "11,050,000"] },
  { label: "所得税の基礎控除（令和8年分）", v: ["620,000", "620,000", "620,000"] },
  { label: "社会保険料 40歳未満", v: ["1,331,148", "1,366,404", "1,437,924"] },
  { label: "所得税の課税所得 40歳未満", v: ["7,098,000", "8,063,000", "8,992,000"] },
  { label: "所得税 40歳未満", v: ["1,017,400", "1,244,000", "1,462,200"] },
  { label: "住民税 40歳未満", v: ["731,200", "827,700", "920,600"] },
  { label: "手取り 40歳未満", v: ["7,920,252（72.0％）", "8,561,896（71.3％）", "9,179,276（70.6％）"], strong: true },
  { label: "社会保険料 40歳以上", v: ["1,421,544", "1,461,660", "1,543,872"] },
  { label: "所得税 40歳以上", v: ["996,300", "1,221,700", "1,437,300"] },
  { label: "住民税 40歳以上", v: ["722,200", "818,200", "910,000"] },
  { label: "手取り 40歳以上", v: ["7,859,956（71.5％）", "8,498,440（70.8％）", "9,108,828（70.1％）"], strong: true },
];

export default function TakeHome1200manPage() {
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
          { name: "年収1200万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収1200万円の手取りはいくら？厚生年金の上限・賞与の有無・40歳以上で当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収1200万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収1200万円の手取りは年間約831万〜856万円（手取り率69.2〜71.3％）です（当サイト算出）。月あたりに直すと約69.2万〜71.3万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月100万円×12か月）：手取り856万1,896円。差し引かれる額は社会保険料136.6万円、所得税124.4万円、住民税82.8万円です</li>
              <li>・賞与あり（月給75万円×12か月＋賞与150万円×2回）では、厚生年金保険料が増えるため手取りは837万1,012円（年約19.1万円少ない）になります</li>
              <li>・所得税は23％の区分（課税所得695万円以上900万円未満）です。協会けんぽ東京支部の令和8年度の料率、子ども・子育て支援金（0.23％）、令和8年分の所得税の基礎控除（62万円）を反映した目安です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、転職先を比べるときや生活設計を考えるときには手取り額の確認が欠かせません。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、年収1200万円の手取り額を当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、年収1200万円を得た場合に実際に受け取る金額の計算に絞っています。同じ方法で計算した<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>もあわせてご覧ください。年収1200万円に届くための職種・役職については<Link href="/salary/1200man/" className="text-blue-600 hover:underline">年収1200万円のエンジニアに必要なスキル・役職・職種</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表・標準報酬月額と標準賞与額",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260・No.1411",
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月100万円×12か月<br />賞与あり：月給75万円×12か月＋賞与150万円×2回（賞与計300万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。本記事では、2026年の年収1200万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月7日に公式サイトで確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>標準報酬月額の等級（本記事で使うもの）</td><td className={td}>健康保険：報酬月額73万〜77万円未満：75万円、90万5,000〜95万5,000円未満：93万円、95万5,000〜100万5,000円未満：98万円、105万5,000〜111万5,000円未満：109万円<br />厚生年金：63万5,000円以上はすべて65万円（上限）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準賞与額</td><td className={td}>賞与の1,000円未満を切り捨てた額。厚生年金は支給1回につき150万円が上限</td><td className={td}>日本年金機構 標準報酬月額・標準賞与額とは？</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額655万円超2,350万円以下：62万円（令和7年分は58万円）</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得695万円以上900万円未満：23％（控除額63万6,000円）、900万円以上1,800万円未満：33％（控除額153万6,000円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>合計所得金額2,400万円以下：43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合は算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除・給与所得控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199・No.1410）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。健康保険の標準賞与額には年度の累計で573万円の上限がありますが、本記事の例（年300万円）は上限に達しません。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1200万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日、Pythonで計算）。賞与なしは月100万円×12か月、賞与ありは月給75万円×12か月＋賞与150万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月100万円は健康保険では「95万5,000円以上100万5,000円未満」の98万円、月給75万円は「73万円以上77万円未満」の75万円です。厚生年金はどちらも上限の65万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額（厚生年金は1回150万円まで）に同じ料率を掛けます。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収1200万円から給与所得控除の上限195万円を引き、給与所得1,005万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税62万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の23％の区分（課税所得695万円以上900万円未満、控除額63万6,000円）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
            <li>住民税は、区民税6％・都民税4％からそれぞれ調整控除（最低額2,500円の内訳として1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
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
                <tr><td className={td}>月100万円 40歳未満</td><td className={tdr}>48,265</td><td className={tdr}>1,127</td><td className={tdr}>59,475</td><td className={tdr}>5,000</td><td className={tdr}>113,867</td></tr>
                <tr><td className={td}>月100万円 40歳以上</td><td className={tdr}>56,203</td><td className={tdr}>1,127</td><td className={tdr}>59,475</td><td className={tdr}>5,000</td><td className={tdr}>121,805</td></tr>
                <tr><td className={td}>月給75万円 40歳未満</td><td className={tdr}>36,937</td><td className={tdr}>862</td><td className={tdr}>59,475</td><td className={tdr}>3,750</td><td className={tdr}>101,024</td></tr>
                <tr><td className={td}>月給75万円 40歳以上</td><td className={tdr}>43,012</td><td className={tdr}>862</td><td className={tdr}>59,475</td><td className={tdr}>3,750</td><td className={tdr}>107,099</td></tr>
                <tr><td className={td}>賞与150万円 40歳未満</td><td className={tdr}>73,875</td><td className={tdr}>1,725</td><td className={tdr}>137,250</td><td className={tdr}>7,500</td><td className={tdr}>220,350</td></tr>
                <tr><td className={td}>賞与150万円 40歳以上</td><td className={tdr}>86,025</td><td className={tdr}>1,725</td><td className={tdr}>137,250</td><td className={tdr}>7,500</td><td className={tdr}>232,500</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額98万円・75万円・65万円の「折半額」の欄と一致することを確認しています（月給75万円の健康保険料の折半額は36,937.5円、介護保険料を含む場合は43,012.5円で、給与から控除するときは50銭以下切り捨てのため36,937円・43,012円としています）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表によって決まり、年末調整で年税額との差が精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収1100万円・1300万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の年収1100万円・1300万円の手取りも計算しました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収1100万円</th>
                  <th className={thr}>年収1200万円</th>
                  <th className={thr}>年収1300万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額は1100万円が91万6,666円、1200万円が100万円、1300万円が108万3,333円（1100万円・1300万円は12か月目で合計を調整）です。厚生年金の標準報酬月額は3つとも上限の65万円です。かっこ内は手取り率です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収1100万円から1200万円に100万円増えると手取りは64万1,644円（増えた額の64.2％）増え、1200万円から1300万円では61万7,380円（61.7％）増えました。<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>（727万4,324円）からの比較では、200万円の増加に対して手取りは128万7,572円増えています。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賞与なしのほうが手取りは年19万884円多くなりました</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満の場合、賞与なし（月100万円×12か月）の手取りは856万1,896円、賞与あり（月給75万円×12か月＋賞与150万円×2回）は837万1,012円で、賞与なしのほうが年19万884円多くなりました（40歳以上では19万1,828円）。差の大部分は厚生年金保険料です。厚生年金の標準報酬月額は65万円が上限のため、月100万円でも月75万円でも毎月の厚生年金保険料は5万9,475円で同じです。賞与ありの場合はこれに加えて賞与150万円×2回にも保険料（1回13万7,250円）がかかるため、年間の厚生年金保険料は賞与なしより27万4,500円多くなります。社会保険料全体の差28万6,584円から、社会保険料控除が増える分の所得税（6万7,100円）・住民税（2万8,600円）の減少を差し引いた額が手取りの差です。賞与ありの場合は厚生年金の年金額の計算の基礎となる額も多くなる点は、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>でご説明しています。賞与の配分は勤務先の給与制度で決まるもので、従業員が選べるものではない点にもご留意ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収1300万円までは所得税23％の区分に収まりました</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の税率は、年収ではなく課税所得（給与所得から社会保険料控除・基礎控除などを引いた額）で決まります。40歳未満・賞与なしの課税所得は、年収1100万円で709万8,000円、1200万円で806万3,000円、1300万円で899万2,000円で、いずれも23％の区分（695万円以上900万円未満）でした。年収1300万円では33％の区分（900万円以上）まであと8,000円で、これより年収が増えると、増えた部分の課税所得には33％の税率がかかります。33％は課税所得全体ではなく900万円を超えた部分だけにかかる点（超過累進税率）にご留意ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">差し引かれる額のうち、社会保険料と所得税がほぼ同じ規模になります</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満・賞与なしの場合、差し引かれる額343万8,104円のうち、社会保険料が136万6,404円（39.7％）、所得税が124万4,000円（36.2％）、住民税が82万7,700円（24.1％）でした（当サイト算出）。同じ方法で計算した<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円</Link>では差し引かれる額の約7割が社会保険料でしたが、年収1200万円では厚生年金保険料が上限で一定になる一方、給与所得控除も上限の195万円に達して所得税の負担が大きくなります。令和8年分の基礎控除の引き上げ（58万円→62万円）による所得税の減少は、当サイトの計算で年9,400円でした（40歳未満・賞与なし）。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額は、協会けんぽの保険料額表で該当する等級を確認して入力しています。厚生年金の標準報酬月額は上限の65万円で頭打ちにしています。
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
    "1200万円 賞与なし": (even(12000000), [], 980000),
    "1200万円 賞与あり": ([750000] * 12, [1500000, 1500000], 750000),
    "1100万円 賞与なし": (even(11000000), [], 930000),
    "1300万円 賞与なし": (even(13000000), [], 1090000),
}
for name, (pays, bonuses, std) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月7日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`1200万円 賞与なし 40歳未満 [12000000, 579180, 13524, 713700, 60000, 1366404, 10050000, 620000, 8063000, 1244000, 8253000, 827700, 8561896] 71.3%
1200万円 賞与なし 40歳以上 [12000000, 674436, 13524, 713700, 60000, 1461660, 10050000, 620000, 7968000, 1221700, 8158000, 818200, 8498440] 70.8%
1200万円 賞与あり 40歳未満 [12000000, 590994, 13794, 988200, 60000, 1652988, 10050000, 620000, 7777000, 1176900, 7967000, 799100, 8371012] 69.8%
1200万円 賞与あり 40歳以上 [12000000, 688194, 13794, 988200, 60000, 1750188, 10050000, 620000, 7679000, 1153900, 7869000, 789300, 8306612] 69.2%
1100万円 賞与なし 40歳未満 [11000000, 549624, 12828, 713700, 54996, 1331148, 9050000, 620000, 7098000, 1017400, 7288000, 731200, 7920252] 72.0%
1100万円 賞与なし 40歳以上 [11000000, 640020, 12828, 713700, 54996, 1421544, 9050000, 620000, 7008000, 996300, 7198000, 722200, 7859956] 71.5%
1300万円 賞与なし 40歳未満 [13000000, 644184, 15036, 713700, 65004, 1437924, 11050000, 620000, 8992000, 1462200, 9182000, 920600, 9179276] 70.6%
1300万円 賞与なし 40歳以上 [13000000, 750132, 15036, 713700, 65004, 1543872, 11050000, 620000, 8886000, 1437300, 9076000, 910000, 9108828] 70.1%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、いずれも合計課税所得金額が200万円を超え算式による額が2,500円を下回るため、最低額の2,500円（区民税1,500円・都民税1,000円）としています。同じプログラムで年収1000万円（標準報酬月額83万円）を計算すると、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>の表と同じ手取り727万4,324円（40歳未満・賞与なし）になることを確認しています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>23歳未満の扶養親族がいる場合など：給与収入850万円超の人には所得金額調整控除（{"{給与等の収入金額（1,000万円超の場合は1,000万円）－850万円}"}×10％、最大15万円）があり、年末調整で適用できます（国税庁 No.1411）。配偶者控除・扶養控除の適用には本人の所得の要件があるため、国税庁の案内でご確認ください</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、地震保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で所得税・住民税が軽減されます</li>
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
            <li>同じ方法で計算した年収1000万円・800万円の手取り：<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円の手取りはいくら？</Link></li>
            <li>年収1200万円に届くためのスキル・役職：<Link href="/salary/1200man/" className="text-blue-600 hover:underline">年収1200万円のエンジニアに必要なスキル・役職・職種</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月7日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>日本年金機構「厚生年金保険の保険料（標準報酬月額・標準賞与額）」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>総務省「個人住民税」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1000万円の手取りはいくら？", href: "/knowledge/take-home-1000man/" },
              { name: "年収800万円の手取りはいくら？", href: "/knowledge/take-home-800man/" },
              { name: "年収1200万円のエンジニアに必要なスキル・役職", href: "/salary/1200man/" },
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
