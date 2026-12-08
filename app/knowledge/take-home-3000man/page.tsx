import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収3000万円の手取りはいくら？所得税40％・基礎控除ゼロ・社会保険料の上限で当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収3000万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約1,739万〜1,775万円です。基礎控除がなくなる年収2,695万円前後で手取りが減る範囲も掲載しています。";
const URL = "/knowledge/take-home-3000man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収3000万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収2000万円・2500万円・3500万円との比較" },
  { id: "cliff", label: "年収2,695万円を超えると手取りが減る範囲" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収3000万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約1,739万〜1,775万円（手取り率58.0〜59.2％）です。40歳未満で賞与なしの場合は1,775万1,640円、40歳以上で賞与なしの場合は1,768万5,132円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収3000万円の月の手取りはいくらですか？",
    a: "賞与なし（月250万円）で40歳未満の場合、年間の手取りを12で割ると月約147.9万円です。毎月の給与から天引きされる社会保険料は14万2,030円（40歳以上は15万3,289円）です。所得税は毎月の源泉徴収と年末調整（給与収入が2,000万円を超える場合は確定申告）で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収3000万円の所得税の税率は何％ですか？",
    a: "本記事の前提（40歳未満・賞与なし）では、課税所得は2,634万5,000円で、所得税の速算表の40％の区分（1,800万円以上4,000万円未満）に当たります（国税庁 No.2260）。40％がかかるのは課税所得のうち1,800万円を超えた834万5,000円の部分です。当サイトの計算では、同じ前提で年収約2,224万円（40歳以上は約2,238万円）から40％の区分に入りました。",
  },
  {
    q: "年収3000万円だと基礎控除は受けられますか？",
    a: "受けられません。所得税の基礎控除は合計所得金額が2,350万円を超えると段階的に減り、2,500万円を超えると0円になります（国税庁 No.1199）。年収3000万円の給与所得は2,805万円（年収－給与所得控除の上限195万円）のため、所得税・住民税とも基礎控除は0円で、住民税の調整控除も適用されません。給与収入だけの場合、年収2,695万円（給与所得2,500万円）を超えると基礎控除がなくなります。",
  },
  {
    q: "年収が2,695万円を少し超えると手取りが減るのは本当ですか？",
    a: "当サイトの計算では、40歳未満・賞与なしの場合、年収2,695万円の手取りは1,634万2,692円、年収2,696万円の手取りは1,626万4,744円で、年収が1万円増えると手取りが7万7,948円減りました。給与所得が2,500万円を超えて所得税の基礎控除16万円・住民税の基礎控除15万円と住民税の調整控除がなくなるためです。1万円刻みで計算すると、年収2,696万円〜2,712万円（40歳以上は2,711万円まで）の手取りは2,695万円の手取りを下回りました。",
  },
  {
    q: "賞与がある場合とない場合で、手取りは変わりますか？",
    a: "当サイトの計算では、月250万円×12か月の場合のほうが、月給170万円×12か月＋賞与480万円×2回の場合より手取りが年27万6,991円多くなりました（40歳未満。40歳以上では年29万9,604円）。賞与ありでは、厚生年金保険料が賞与1回につき標準賞与額150万円まで、健康保険料が賞与の年度累計573万円までかかり、毎月の上限（健康保険139万円・厚生年金65万円）で頭打ちになっていた保険料が増えるためです。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（page_code.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["30,000,000", "30,000,000", "30,000,000", "30,000,000"] },
  { label: "標準報酬月額（健康保険・上限139万円）", v: ["1,390,000", "1,390,000", "1,390,000", "1,390,000"] },
  { label: "標準報酬月額（厚生年金・上限65万円）", v: ["650,000", "650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["821,484", "956,592", "1,103,686", "1,285,207"] },
  { label: "子ども・子育て支援金", v: ["19,176", "19,176", "25,765", "25,765"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "988,200", "988,200"] },
  { label: "雇用保険料", v: ["150,000", "150,000", "150,000", "150,000"] },
  { label: "社会保険料 合計", v: ["1,704,360", "1,839,468", "2,267,651", "2,449,172"], strong: true },
  { label: "給与所得（年収－給与所得控除195万円）", v: ["28,050,000", "28,050,000", "28,050,000", "28,050,000"] },
  { label: "所得税の課税所得（基礎控除0円）", v: ["26,345,000", "26,210,000", "25,782,000", "25,600,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["7,904,500", "7,849,400", "7,674,600", "7,600,300"], strong: true },
  { label: "住民税の課税所得（基礎控除0円）", v: ["26,345,000", "26,210,000", "25,782,000", "25,600,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["2,639,500", "2,626,000", "2,583,100", "2,565,000"], strong: true },
  { label: "差し引かれる額の合計", v: ["12,248,360", "12,314,868", "12,525,351", "12,614,472"] },
  { label: "手取り（年間）", v: ["17,751,640", "17,685,132", "17,474,649", "17,385,528"], strong: true },
  { label: "手取り率", v: ["59.2％", "59.0％", "58.2％", "58.0％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約1,479,300", "約1,473,800", "約1,456,200", "約1,448,800"] },
];

// 列：2000万／2500万／3000万／3500万（いずれも賞与なし）
const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "給与所得", v: ["18,050,000", "23,050,000", "28,050,000", "33,050,000"] },
  { label: "所得税の基礎控除", v: ["620,000", "620,000", "0", "0"] },
  { label: "社会保険料 40歳未満", v: ["1,654,356", "1,679,364", "1,704,360", "1,729,356"] },
  { label: "所得税の課税所得 40歳未満", v: ["15,775,000", "20,750,000", "26,345,000", "31,320,000"] },
  { label: "所得税の税率の区分 40歳未満", v: ["33％", "40％", "40％", "40％"] },
  { label: "所得税 40歳未満", v: ["3,746,800", "5,619,500", "7,904,500", "9,936,300"] },
  { label: "住民税 40歳未満", v: ["1,599,000", "2,096,500", "2,639,500", "3,137,000"] },
  { label: "手取り 40歳未満", v: ["12,999,844（65.0％）", "15,604,636（62.4％）", "17,751,640（59.2％）", "20,197,344（57.7％）"], strong: true },
  { label: "社会保険料 40歳以上", v: ["1,789,464", "1,814,472", "1,839,468", "1,864,464"] },
  { label: "所得税 40歳以上", v: ["3,701,300", "5,564,400", "7,849,400", "9,881,200"] },
  { label: "住民税 40歳以上", v: ["1,585,500", "2,083,000", "2,626,000", "3,123,500"] },
  { label: "手取り 40歳以上", v: ["12,923,736（64.6％）", "15,538,128（62.2％）", "17,685,132（59.0％）", "20,130,836（57.5％）"], strong: true },
];

// 差し引かれる額の内訳（40歳未満・賞与なし、年収に対する割合）
const breakdownRows: { label: string; v: string[] }[] = [
  { label: "社会保険料", v: ["1,654,356（8.3％）", "1,679,364（6.7％）", "1,704,360（5.7％）"] },
  { label: "所得税", v: ["3,746,800（18.7％）", "5,619,500（22.5％）", "7,904,500（26.3％）"] },
  { label: "住民税", v: ["1,599,000（8.0％）", "2,096,500（8.4％）", "2,639,500（8.8％）"] },
  { label: "合計", v: ["7,000,156（35.0％）", "9,395,364（37.6％）", "12,248,360（40.8％）"] },
  { label: "手取り率", v: ["65.0％", "62.4％", "59.2％"] },
];

export default function TakeHome3000manPage() {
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
          { name: "年収3000万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収3000万円の手取りはいくら？所得税40％・基礎控除ゼロ・社会保険料の上限で当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収3000万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収3000万円の手取りは年間約1,739万〜1,775万円（手取り率58.0〜59.2％）です（当サイト算出）。月あたりに直すと約144.9万〜147.9万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月250万円×12か月）：手取り1,775万1,640円。差し引かれる額は所得税790.5万円、住民税264.0万円、社会保険料170.4万円で、所得税が差し引かれる額の約3分の2を占めます</li>
              <li>・所得税は40％の区分（課税所得1,800万円以上4,000万円未満）で、所得税・住民税の基礎控除はいずれも0円です（給与所得が2,500万円を超えるため）</li>
              <li>・健康保険・厚生年金の標準報酬月額はどちらも上限のため、社会保険料は年収2000万円と比べて年5万円ほどしか増えません。協会けんぽ東京支部の令和8年度の料率、子ども・子育て支援金（0.23％）、令和8年分の所得税の規定を反映した目安です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票やオファーレターの年収は額面（税金や社会保険料を差し引く前の金額）で書かれています。年収3000万円の水準では、健康保険・厚生年金の保険料と給与所得控除がすべて上限に達する一方、所得税は40％の区分に入り、所得税・住民税の基礎控除もなくなります。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・東京都主税局・東京都の特別区が公表している2026年12月時点の料率と税制を使い、年収3000万円の手取り額と、年収2,695万円前後で基礎控除がなくなることによる手取りの変化を当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>・<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取り</Link>もあわせてご覧ください。年収2000万円以上に届く職種・役職については<Link href="/salary/2000man/" className="text-blue-600 hover:underline">年収2000万円のエンジニアに必要なスキル・役職・職種</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表・標準報酬月額と標準賞与額",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260・No.1900",
            "東京都主税局 個人住民税",
            "港区・世田谷区 住民税の基礎控除・調整控除の改正（令和3年度）",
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
                <tr><td className={td}>収入</td><td className={td}>給与収入のみ（副業・不動産・株式・ストックオプションなどの所得なし）</td></tr>
                <tr><td className={td}>住所・健康保険</td><td className={td}>東京都特別区（23区）に住み、全国健康保険協会（協会けんぽ）東京支部に加入</td></tr>
                <tr><td className={td}>家族構成</td><td className={td}>独身・扶養する家族なし</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月250万円×12か月<br />賞与あり：月給170万円×12か月＋賞与480万円×2回（賞与計960万円・2回とも同じ年度に支給）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除のみ（基礎控除は所得の要件により0円。iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。本記事では、2026年の年収3000万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収のため、2026年中に実際に差し引かれた額とは少し異なります。なお、給与の年間収入金額が2,000万円を超える人は年末調整の対象とならず、確定申告が必要です（国税庁 No.1900）。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月8日に公式サイトで確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。年収3000万円の計算では、表のうち上限に関する項目（健康保険の50等級、厚生年金の65万円、標準賞与額の上限、給与所得控除の195万円）と、基礎控除・調整控除の所得要件、所得税の40％の区分が結果に大きく関係します。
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
                <tr><td className={td}>標準報酬月額（健康保険）</td><td className={td}>報酬月額135万5,000円以上はすべて139万円（50等級・上限）。月250万円・月170万円はいずれもこの等級です</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>標準報酬月額（厚生年金）</td><td className={td}>報酬月額63万5,000円以上はすべて65万円（上限）</td><td className={td}>同上</td></tr>
                <tr><td className={td}>標準賞与額の上限</td><td className={td}>賞与の1,000円未満を切り捨てた額。健康保険・介護保険・子ども・子育て支援金は年度（4月1日〜翌年3月31日）の累計で573万円、厚生年金は支給1回につき150万円が上限</td><td className={td}>協会けんぽ 保険料額表の注記／日本年金機構 標準報酬月額・標準賞与額とは？</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）。上限はなく支給額に比例します</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入850万円超）</td><td className={td}>195万円（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額655万円超2,350万円以下：62万円、2,350万円超2,400万円以下：48万円、2,400万円超2,450万円以下：32万円、2,450万円超2,500万円以下：16万円、2,500万円超：0円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得900万円以上1,800万円未満：33％（控除額153万6,000円）、1,800万円以上4,000万円未満：40％（控除額279万6,000円）、4,000万円以上：45％（控除額479万6,000円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>合計所得金額2,400万円以下：43万円、2,400万円超2,450万円以下：29万円、2,450万円超2,500万円以下：15万円、2,500万円超：適用なし</td><td className={td}>港区「基礎控除の改正（令和3年度改正）」</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>令和3年度以後、合計所得金額が2,500万円を超える人には適用されません</td><td className={td}>東京都主税局／世田谷区</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。所得税の基礎控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199）。合計所得金額2,350万円超の区分の金額は令和7年分から変わっていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収3000万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月8日、Pythonで計算）。賞与なしは月250万円×12か月、賞与ありは月給170万円×12か月＋賞与480万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（確定申告で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月250万円・月170万円はいずれも健康保険の上限139万円（50等級）、厚生年金の上限65万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額に同じ料率を掛けます。賞与ありの例では、健康保険の標準賞与額は1回目が480万円、2回目が年度の上限573万円の残り93万円です。厚生年金はどちらも上限の150万円です。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収3000万円から給与所得控除の上限195万円を引き、給与所得2,805万円を出します。</li>
            <li>給与所得が2,500万円を超えるため、所得税・住民税とも基礎控除は0円です。給与所得から社会保険料を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の40％の区分（課税所得1,800万円以上4,000万円未満、控除額279万6,000円）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
            <li>住民税は、区民税6％・都民税4％でそれぞれ計算して100円未満を切り捨て（調整控除は適用なし）、均等割と森林環境税の計5,000円を加えます。</li>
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
                <tr><td className={td}>月250万円 40歳未満</td><td className={tdr}>68,457</td><td className={tdr}>1,598</td><td className={tdr}>59,475</td><td className={tdr}>12,500</td><td className={tdr}>142,030</td></tr>
                <tr><td className={td}>月250万円 40歳以上</td><td className={tdr}>79,716</td><td className={tdr}>1,598</td><td className={tdr}>59,475</td><td className={tdr}>12,500</td><td className={tdr}>153,289</td></tr>
                <tr><td className={td}>月給170万円 40歳未満</td><td className={tdr}>68,457</td><td className={tdr}>1,598</td><td className={tdr}>59,475</td><td className={tdr}>8,500</td><td className={tdr}>138,030</td></tr>
                <tr><td className={td}>月給170万円 40歳以上</td><td className={tdr}>79,716</td><td className={tdr}>1,598</td><td className={tdr}>59,475</td><td className={tdr}>8,500</td><td className={tdr}>149,289</td></tr>
                <tr><td className={td}>1回目の賞与480万円 40歳未満</td><td className={tdr}>236,400</td><td className={tdr}>5,520</td><td className={tdr}>137,250</td><td className={tdr}>24,000</td><td className={tdr}>403,170</td></tr>
                <tr><td className={td}>1回目の賞与480万円 40歳以上</td><td className={tdr}>275,280</td><td className={tdr}>5,520</td><td className={tdr}>137,250</td><td className={tdr}>24,000</td><td className={tdr}>442,050</td></tr>
                <tr><td className={td}>2回目の賞与480万円 40歳未満</td><td className={tdr}>45,802</td><td className={tdr}>1,069</td><td className={tdr}>137,250</td><td className={tdr}>24,000</td><td className={tdr}>208,121</td></tr>
                <tr><td className={td}>2回目の賞与480万円 40歳以上</td><td className={tdr}>53,335</td><td className={tdr}>1,069</td><td className={tdr}>137,250</td><td className={tdr}>24,000</td><td className={tdr}>215,654</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金の月額は、標準報酬月額139万円に料率の半分を掛けた額（9.85％：68,457.5円、11.47％：79,716.5円、0.23％：1,598.5円）から、給与から控除するときの端数処理（50銭以下切り捨て）を行った額です。2回目の賞与の健康保険料・子ども・子育て支援金は、年度の累計上限573万円の残り93万円に対する額です。</p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収2000万円・2500万円・3500万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の手取りを年収別に計算しました（単位：円）。いずれの年収も、健康保険・厚生年金の標準報酬月額と給与所得控除は上限です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収2000万円</th>
                  <th className={thr}>年収2500万円</th>
                  <th className={thr}>年収3000万円</th>
                  <th className={thr}>年収3500万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。かっこ内は手取り率です。年収2000万円の値は<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>の比較表と同じです。年収2500万円は給与所得2,305万円のため、所得税の基礎控除62万円・住民税の基礎控除43万円・住民税の調整控除が適用されます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収が500万円増えたときの手取りの増加は、2000万円から2500万円で260万4,792円（増えた額の52.1％）、2500万円から3000万円で214万7,004円（42.9％）、3000万円から3500万円で244万5,704円（48.9％）でした。2500万円から3000万円の増え方が最も小さいのは、40％の区分に入ったことに加えて、この間で基礎控除（所得税62万円・住民税43万円）と住民税の調整控除がなくなり、課税所得がその分だけ増えるためです。
          </p>
        </section>

        <section id="cliff" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収2,695万円を超えると手取りが減る範囲</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の基礎控除は合計所得金額2,450万円超2,500万円以下で16万円、2,500万円超で0円です（国税庁 No.1199）。住民税も2,450万円超2,500万円以下で15万円、2,500万円超で適用なしとなり（港区）、あわせて調整控除も適用されなくなります（東京都主税局）。給与収入だけの場合、給与所得2,500万円は年収2,695万円に当たります。当サイトでこの前後を1万円刻みで計算した結果は次のとおりです（賞与なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（40歳未満）</th>
                  <th className={thr}>年収2,695万円</th>
                  <th className={thr}>年収2,696万円</th>
                  <th className={thr}>差</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得</td><td className={tdr}>25,000,000</td><td className={tdr}>25,010,000</td><td className={tdr}>+10,000</td></tr>
                <tr><td className={td}>所得税の基礎控除</td><td className={tdr}>160,000</td><td className={tdr}>0</td><td className={tdr}>−160,000</td></tr>
                <tr><td className={td}>所得税の課税所得</td><td className={tdr}>23,150,000</td><td className={tdr}>23,320,000</td><td className={tdr}>+170,000</td></tr>
                <tr><td className={td}>所得税</td><td className={tdr}>6,599,700</td><td className={tdr}>6,669,100</td><td className={tdr}>+69,400</td></tr>
                <tr><td className={td}>住民税の課税所得</td><td className={tdr}>23,160,000</td><td className={tdr}>23,320,000</td><td className={tdr}>+160,000</td></tr>
                <tr><td className={td}>住民税</td><td className={tdr}>2,318,500</td><td className={tdr}>2,337,000</td><td className={tdr}>+18,500</td></tr>
                <tr><td className={td}>社会保険料</td><td className={tdr}>1,689,108</td><td className={tdr}>1,689,156</td><td className={tdr}>+48</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>手取り</td><td className={tdr}>16,342,692</td><td className={tdr}>16,264,744</td><td className={tdr}>−77,948</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。40歳以上でも手取りの差は同じく−77,948円（2,695万円：16,276,184円、2,696万円：16,198,236円）でした。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            年収が1万円増えると、所得税の基礎控除16万円・住民税の基礎控除15万円・住民税の調整控除（区民税1,500円・都民税1,000円）が同時になくなるため、手取りは7万7,948円減りました。1万円刻みで計算すると、40歳未満では年収2,696万円〜2,712万円、40歳以上では2,696万円〜2,711万円の手取りが、年収2,695万円の手取りを下回りました。年収がこの範囲にある場合は、iDeCoの掛金などの所得控除は課税所得を減らすものの、基礎控除の判定に使う合計所得金額は変わらない点にご留意ください。給与所得以外に副業などの所得がある場合は、合計所得金額で判定されます。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">所得税は40％の区分に入り、差し引かれる額の約3分の2を占めます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の税率は課税所得で決まります（国税庁 No.2260）。40歳未満・賞与なしの課税所得は、年収2000万円で1,577万5,000円（33％）、3000万円で2,634万5,000円（40％）でした。当サイトが同じプログラムで年収を1万円刻みに変えて計算したところ、賞与なしの場合は40歳未満で年収約2,224万円、40歳以上で約2,238万円から課税所得が1,800万円以上となり、40％の区分に入りました。40％がかかるのは課税所得のうち1,800万円を超えた部分だけで、年収3000万円（40歳未満）では834万5,000円がこれに当たります。45％の区分（課税所得4,000万円以上）には、同じ前提では年収3500万円でも達しませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            その結果、40歳未満・賞与なしの差し引かれる額1,224万8,360円のうち、所得税が790万4,500円（64.5％）、住民税が263万9,500円（21.5％）、社会保険料が170万4,360円（13.9％）となりました（当サイト算出）。差し引かれる額を年収に対する割合で見ると次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（40歳未満・賞与なし）</th>
                  <th className={thr}>年収2000万円</th>
                  <th className={thr}>年収2500万円</th>
                  <th className={thr}>年収3000万円</th>
                </tr>
              </thead>
              <tbody>
                {breakdownRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。かっこ内は年収に対する割合です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">社会保険料は上限に達し、増えるのは雇用保険料だけです</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険の標準報酬月額は報酬月額135万5,000円以上で139万円、厚生年金は63万5,000円以上で65万円が上限です（協会けんぽ 令和8年度保険料額表）。賞与なしの場合、年収約1,626万円以上で健康保険料も頭打ちになるため、年収2000万円から3500万円まで健康保険料（40歳未満 年82万1,484円）と厚生年金保険料（年71万3,700円）は変わりません。上限のない雇用保険料（支給額の1,000分の5）だけが年収に比例して増え、年収3000万円の社会保険料は2000万円より5万4円多いだけでした。年収に対する社会保険料の割合は5.7％で、年収1200万円（11.4％）の半分ほどです。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">増えた年収の約半分が税金になります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収3000万円の前後では、年収が増えた部分に所得税40％（復興特別所得税を含めて40.84％）、住民税10％、雇用保険料0.5％がかかります。社会保険料控除による軽減はわずかなため、増えた年収のうち手元に残るのは約48.7％です。当サイトの計算でも、年収3000万円から3500万円への500万円の増加で手取りは244万5,704円（48.9％）増えました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賞与なしのほうが手取りは年27万6,991円多くなりました</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満の場合、賞与なし（月250万円×12か月）の手取りは1,775万1,640円、賞与あり（月給170万円×12か月＋賞与480万円×2回）は1,747万4,649円で、賞与なしのほうが年27万6,991円多くなりました（40歳以上では29万9,604円）。どちらも毎月の標準報酬月額は上限のため、毎月の保険料は同じです。賞与ありでは、これに加えて賞与にも保険料がかかります。厚生年金は賞与1回につき標準賞与額150万円まで（年27万4,500円）、健康保険・子ども・子育て支援金は年度の累計573万円まで（40歳未満で年28万8,791円）です。社会保険料全体の差56万3,291円から、社会保険料控除が増える分の所得税（22万9,900円）・住民税（5万6,400円）の減少を差し引いた額が手取りの差です。賞与ありの場合は厚生年金の年金額の計算の基礎となる額も多くなる点は、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>でご説明しています。賞与の配分は勤務先の給与制度で決まるもので、従業員が選べるものではない点にもご留意ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。本記事で扱う年収はいずれも健康保険の標準報酬月額が上限の139万円になるため、等級は固定しています。所得税の速算表は、本記事で使う23％以上の区分だけを記載しています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")
STD = 1390000          # 報酬月額135万5,000円以上は健康保険の上限 139万円（50等級）

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def kiso_shotoku(k):   # 所得税の基礎控除（令和8年分・国税庁 No.1199）
    for upper, amount in [(23500000, 620000), (24000000, 480000),
                          (24500000, 320000), (25000000, 160000)]:
        if k <= upper:
            return amount
    return 0

def kiso_jumin(k):     # 住民税の基礎控除
    for upper, amount in [(24000000, 430000), (24500000, 290000), (25000000, 150000)]:
        if k <= upper:
            return amount
    return 0

def shotokuzei(t):     # 所得税の速算表（国税庁 No.2260）
    for upper, rate, sub in [(8999000, "0.23", 636000), (17999000, "0.33", 1536000),
                             (39999000, "0.40", 2796000), (10**12, "0.45", 4796000)]:
        if t <= upper:
            return int(t * D(rate)) - sub

def calc(pays, bonuses, age40):
    gross = sum(pays) + sum(bonuses)
    hr = HEALTH + (CARE if age40 else 0)
    health = half(D(STD) * hr / 2) * 12
    child = half(D(STD) * CHILD / 2) * 12
    pension = half(D(650000) * PENSION / 2) * 12   # 厚生年金の上限65万円
    employ = sum(half(D(p) * EMPLOY) for p in pays)
    used = 0
    for b in bonuses:
        sb = b // 1000 * 1000
        hs = max(0, min(sb, 5730000 - used))       # 健康保険は年度累計573万円まで
        used += hs
        health += half(D(hs) * hr / 2)
        child += half(D(hs) * CHILD / 2)
        pension += half(D(min(sb, 1500000)) * PENSION / 2)  # 厚生年金は1回150万円まで
        employ += half(D(b) * EMPLOY)
    social = health + child + pension + employ
    kyuyo = gross - 1950000                        # 給与所得控除の上限195万円
    taxable = (kyuyo - social - kiso_shotoku(kyuyo)) // 1000 * 1000
    income_tax = int(shotokuzei(taxable) * D("1.021")) // 100 * 100
    r_taxable = (kyuyo - social - kiso_jumin(kyuyo)) // 1000 * 1000
    adj = kyuyo <= 25000000                        # 調整控除は合計所得2,500万円超で適用なし
    ku = (int(r_taxable * D("0.06")) - (1500 if adj else 0)) // 100 * 100
    to = (int(r_taxable * D("0.04")) - (1000 if adj else 0)) // 100 * 100
    resident = ku + to + 3000 + 1000 + 1000
    take = gross - social - income_tax - resident
    return [gross, health, child, pension, employ, social, kyuyo,
            taxable, income_tax, r_taxable, resident, take]

def even(annual):
    m = annual // 12
    return [m] * 11 + [annual - m * 11]

cases = {
    "3000万円 賞与なし": (even(30000000), []),
    "3000万円 賞与あり": ([1700000] * 12, [4800000, 4800000]),
    "2000万円 賞与なし": (even(20000000), []),
    "2500万円 賞与なし": (even(25000000), []),
    "3500万円 賞与なし": (even(35000000), []),
    "2695万円 賞与なし": (even(26950000), []),
    "2696万円 賞与なし": (even(26960000), []),
}
for name, (pays, bonuses) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月8日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`3000万円 賞与なし 40歳未満 [30000000, 821484, 19176, 713700, 150000, 1704360, 28050000, 26345000, 7904500, 26345000, 2639500, 17751640] 59.2%
3000万円 賞与なし 40歳以上 [30000000, 956592, 19176, 713700, 150000, 1839468, 28050000, 26210000, 7849400, 26210000, 2626000, 17685132] 59.0%
3000万円 賞与あり 40歳未満 [30000000, 1103686, 25765, 988200, 150000, 2267651, 28050000, 25782000, 7674600, 25782000, 2583100, 17474649] 58.2%
3000万円 賞与あり 40歳以上 [30000000, 1285207, 25765, 988200, 150000, 2449172, 28050000, 25600000, 7600300, 25600000, 2565000, 17385528] 58.0%
2000万円 賞与なし 40歳未満 [20000000, 821484, 19176, 713700, 99996, 1654356, 18050000, 15775000, 3746800, 15965000, 1599000, 12999844] 65.0%
2000万円 賞与なし 40歳以上 [20000000, 956592, 19176, 713700, 99996, 1789464, 18050000, 15640000, 3701300, 15830000, 1585500, 12923736] 64.6%
2500万円 賞与なし 40歳未満 [25000000, 821484, 19176, 713700, 125004, 1679364, 23050000, 20750000, 5619500, 20940000, 2096500, 15604636] 62.4%
2500万円 賞与なし 40歳以上 [25000000, 956592, 19176, 713700, 125004, 1814472, 23050000, 20615000, 5564400, 20805000, 2083000, 15538128] 62.2%
3500万円 賞与なし 40歳未満 [35000000, 821484, 19176, 713700, 174996, 1729356, 33050000, 31320000, 9936300, 31320000, 3137000, 20197344] 57.7%
3500万円 賞与なし 40歳以上 [35000000, 956592, 19176, 713700, 174996, 1864464, 33050000, 31185000, 9881200, 31185000, 3123500, 20130836] 57.5%
2695万円 賞与なし 40歳未満 [26950000, 821484, 19176, 713700, 134748, 1689108, 25000000, 23150000, 6599700, 23160000, 2318500, 16342692] 60.6%
2695万円 賞与なし 40歳以上 [26950000, 956592, 19176, 713700, 134748, 1824216, 25000000, 23015000, 6544600, 23025000, 2305000, 16276184] 60.4%
2696万円 賞与なし 40歳未満 [26960000, 821484, 19176, 713700, 134796, 1689156, 25010000, 23320000, 6669100, 23320000, 2337000, 16264744] 60.3%
2696万円 賞与なし 40歳以上 [26960000, 956592, 19176, 713700, 134796, 1824264, 25010000, 23185000, 6614000, 23185000, 2323500, 16198236] 60.1%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。年収2000万円の結果は<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取り</Link>の比較表の値と一致することを確認しています。40％の区分に入る年収（約2,224万円・約2,238万円）と、手取りが2,695万円を下回る範囲は、同じ calc 関数に年収を1万円刻みで与えて求めました。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率と、組合によっては付加給付などが協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>給与以外の所得がある場合：基礎控除は合計所得金額で判定されるため、副業・不動産・株式（申告分）などの所得を加えて2,500万円を超えるかで基礎控除の額が変わります。給与収入が2,000万円を超える場合は確定申告が必要です（国税庁 No.1900）</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。本記事の前提では課税所得が40％の区分にあるため、控除額に対する所得税の軽減額は33％の区分より大きくなります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>ふるさと納税などの寄附をした場合：一定の範囲で所得税・住民税が軽減されます</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>賞与の支給月が年度をまたぐ場合：健康保険の標準賞与額の上限573万円は年度（4月〜翌年3月）ごとの累計のため、本記事の賞与ありの例と保険料が変わります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、確定申告書、住民税の決定通知書でご確認ください。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収1500万円・1200万円の手取り：<Link href="/knowledge/take-home-1500man/" className="text-blue-600 hover:underline">年収1500万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-1200man/" className="text-blue-600 hover:underline">年収1200万円の手取りはいくら？</Link></li>
            <li>年収2000万円に届くためのスキル・役職：<Link href="/salary/2000man/" className="text-blue-600 hover:underline">年収2000万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>外資系企業の年収：<Link href="/salary/gaishi-ranking/" className="text-blue-600 hover:underline">外資ITエンジニア年収ランキング</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月8日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>日本年金機構「厚生年金保険の保険料（標準報酬月額・標準賞与額）」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁 タックスアンサー No.1900 給与所得者で確定申告が必要な人：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm</a></li>
            <li>東京都主税局「個人住民税」（調整控除・税率・均等割）：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
            <li>港区「基礎控除の改正（令和3年度改正）」：<a href="https://www.city.minato.tokyo.jp/kazei/2021_zeiseikaisei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.minato.tokyo.jp/kazei/2021_zeiseikaisei.html</a></li>
            <li>世田谷区「令和3年度から適用される特別区民税・都民税（住民税）の主な改正点」：<a href="https://www.city.setagaya.lg.jp/02051/267.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.setagaya.lg.jp/02051/267.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収1500万円の手取りはいくら？", href: "/knowledge/take-home-1500man/" },
              { name: "年収1200万円の手取りはいくら？", href: "/knowledge/take-home-1200man/" },
              { name: "年収2000万円のエンジニアに必要なスキル・役職", href: "/salary/2000man/" },
              { name: "収入と所得の違い", href: "/knowledge/income-vs-shotoku/" },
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
