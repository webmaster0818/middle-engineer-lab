import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収200万円の手取りはいくら？所得税が0円になる理由と180万〜220万円の早見表を当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収200万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。手取りは約163万〜165万円で、所得税は0円です。180万〜220万円の早見表と扶養の基準も掲載しています。";
const URL = "/knowledge/take-home-200man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収200万円の手取り（賞与の有無・年齢別）" },
  { id: "notax", label: "年収200万円で所得税が0円になる理由" },
  { id: "hayami", label: "年収180万〜220万円の手取り早見表" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "fuyou", label: "年収200万円と扶養の基準（税・社会保険）" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収200万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約163万〜165万円（手取り率81.5〜82.5％）です。40歳未満で賞与なしの場合は164万5,040円、40歳以上で賞与なしの場合は163万216円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収200万円の月の手取りはいくらですか？",
    a: "賞与なし（月16万6,666円）で40歳未満の場合、年間の手取りを12で割ると月約13.7万円です（40歳以上は月約13.6万円）。毎月の給与から天引きされる社会保険料は2万4,955円（40歳以上は2万6,332円）です。住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収200万円だと所得税はかかりませんか？",
    a: "本記事の前提では、所得税は0円です。令和8年分は給与所得控除が74万円、所得税の基礎控除が104万円となり、給与所得126万円から社会保険料（約30万円）と基礎控除を差し引くと課税所得が残らないためです。毎月の給与から源泉徴収税額表にもとづいて所得税が天引きされていた場合は、年末調整で精算されます。当サイトの計算では、賞与なしの場合に所得税がかかり始めるのは年収209万円（40歳以上は212万円）からでした。",
  },
  {
    q: "年収200万円でも住民税はかかりますか？",
    a: "かかります。東京都主税局によると、23区で扶養する家族がいない場合、住民税が非課税となるのは前年の合計所得金額（所得割は総所得金額等）が45万円以下の方です。年収200万円の給与所得は126万円のため非課税の基準を超え、当サイトの計算では年5万5,500円（40歳未満・賞与なし。均等割・森林環境税の計5,000円を含む）でした。",
  },
  {
    q: "年収200万円で家族の扶養に入れますか？",
    a: "健康保険の扶養には入れません。協会けんぽの基準では、被扶養者の年間収入は原則130万円未満（60歳以上などは180万円未満、配偶者以外の19歳以上23歳未満は150万円未満）とされています。所得税では、配偶者の年収が200万円（給与所得126万円）の場合、配偶者控除の対象外ですが、配偶者特別控除（合計所得金額62万円超133万円以下）の対象となり、納税者本人の合計所得金額が900万円以下であれば控除額は6万円です（国税庁 No.1195）。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["2,000,000", "2,000,000", "2,000,000", "2,000,000"] },
  { label: "標準報酬月額", v: ["170,000", "170,000", "150,000", "150,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["100,464", "116,988", "98,494", "114,694"] },
  { label: "子ども・子育て支援金", v: ["2,340", "2,340", "2,294", "2,294"] },
  { label: "厚生年金保険料", v: ["186,660", "186,660", "183,000", "183,000"] },
  { label: "雇用保険料", v: ["9,996", "9,996", "10,000", "10,000"] },
  { label: "社会保険料 合計", v: ["299,460", "315,984", "293,788", "309,988"], strong: true },
  { label: "給与所得（年収－給与所得控除74万円）", v: ["1,260,000", "1,260,000", "1,260,000", "1,260,000"] },
  { label: "所得税の課税所得（基礎控除104万円）", v: ["0", "0", "0", "0"] },
  { label: "所得税（復興特別所得税を含む）", v: ["0", "0", "0", "0"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["530,000", "514,000", "536,000", "520,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["55,500", "53,800", "56,000", "54,500"], strong: true },
  { label: "差し引かれる額の合計", v: ["354,960", "369,784", "349,788", "364,488"] },
  { label: "手取り（年間）", v: ["1,645,040", "1,630,216", "1,650,212", "1,635,512"], strong: true },
  { label: "手取り率", v: ["82.3％", "81.5％", "82.5％", "81.8％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約137,100", "約135,900", "約137,500", "約136,300"] },
];

// 当サイト算出（calc.py の実行結果）。賞与なし（年収÷12を毎月支給）
const hayamiRows: { nenshu: string; month: string; std: string; kyuyo: string; u40: string[]; o40: string[]; strong?: boolean }[] = [
  { nenshu: "180万円", month: "150,000", std: "150,000", kyuyo: "1,060,000", u40: ["264,408", "0", "39,000", "1,496,592（83.1％）"], o40: ["278,988", "0", "37,500", "1,483,512（82.4％）"] },
  { nenshu: "190万円", month: "158,333", std: "160,000", kyuyo: "1,160,000", u40: ["281,952", "0", "47,200", "1,570,848（82.7％）"], o40: ["297,504", "0", "45,600", "1,556,896（81.9％）"] },
  { nenshu: "200万円", month: "166,666", std: "170,000", kyuyo: "1,260,000", u40: ["299,460", "0", "55,500", "1,645,040（82.3％）"], o40: ["315,984", "0", "53,800", "1,630,216（81.5％）"], strong: true },
  { nenshu: "210万円", month: "175,000", std: "180,000", kyuyo: "1,360,000", u40: ["317,004", "100", "63,600", "1,719,296（81.9％）"], o40: ["334,500", "0", "62,000", "1,703,500（81.1％）"] },
  { nenshu: "220万円", month: "183,333", std: "180,000", kyuyo: "1,460,000", u40: ["317,508", "5,200", "73,600", "1,803,692（82.0％）"], o40: ["335,004", "4,200", "71,800", "1,788,996（81.3％）"] },
];

export default function TakeHome200manPage() {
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
          { name: "年収200万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収200万円の手取りはいくら？所得税が0円になる理由と180万〜220万円の早見表を当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収200万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収200万円の手取りは年間約163万〜165万円（手取り率81.5〜82.5％）です（当サイト算出）。月あたりに直すと約13.6万〜13.8万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月16万6,666円×12か月）：手取り164万5,040円。差し引かれる額は社会保険料29.9万円、住民税5.6万円で、所得税は0円です</li>
              <li>・所得税が0円になるのは、令和8年分の給与所得控除の最低額（74万円）と所得税の基礎控除（104万円）を差し引くと、課税所得が残らないためです</li>
              <li>・住民税（基礎控除43万円）はかかります。40歳以上は介護保険料が加わり、同じ条件で手取りは163万216円（年約1.5万円少ない）です</li>
              <li>・協会けんぽ東京支部の令和8年度の料率、子ども・子育て支援金（0.23％）を反映しています。扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          年収200万円前後は、2026年の税制改正（給与所得控除の最低額と所得税の基礎控除の引上げ）の影響が大きい年収帯です。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・東京都主税局が公表している2026年12月時点の料率と税制、および租税特別措置法・地方税法の条文（e-Gov法令検索）を使い、年収200万円の手取り額を当サイトで計算しました。あわせて、年収180万〜220万円の手取り早見表、所得税がかかり始める年収、扶養の基準も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>・<Link href="/knowledge/take-home-350man/" className="text-blue-600 hover:underline">年収350万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー No.1410・No.1199・No.2260・No.1191・No.1195・No.1180・No.1177",
            "租税特別措置法 第29条の4・第41条の16の2、地方税法 第313条・第314条の2（e-Gov法令検索）",
            "総務省 個人住民税",
            "東京都主税局 個人住民税",
            "協会けんぽ 被扶養者資格の再確認・厚生労働省「年収の壁」への対応",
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
            手取り額は、住んでいる地域、加入している健康保険、年齢、家族構成、賞与の配分によって変わります。本記事では、年収300万円・350万円のページと同じ次の条件で計算しています。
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
                <tr><td className={td}>家族構成</td><td className={td}>独身・扶養する家族なし（本人もほかの人の扶養に入っていない）</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月16万6,666円×12か月（12か月目は16万6,674円として合計を200万円に調整）<br />賞与あり：月給15万円×12か月＋賞与10万円×2回（賞与計20万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。賞与ありの例は、標準報酬月額が実際の給与と同額になる月給15万円を当サイトが選んだものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。本記事では、2026年の年収200万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収のため、2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月15日に公式サイト・e-Gov法令検索で確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>標準報酬月額の等級（本記事で使うもの）</td><td className={td}>報酬月額14万6,000〜15万5,000円未満：15万円、15万5,000〜16万5,000円未満：16万円、16万5,000〜17万5,000円未満：17万円、17万5,000〜18万5,000円未満：18万円</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（所得税・令和8年分）</td><td className={td}>収入220万円まで74万円。収入74万1,000円以上219万1,000円未満の給与所得は「収入金額－74万円」</td><td className={td}>国税庁 No.1410、租税特別措置法 第29条の4</td></tr>
                <tr><td className={td}>給与所得控除（住民税・令和9年度分）</td><td className={td}>最低保障額74万円（令和9年度分から引上げ）</td><td className={td}>東京都主税局 個人住民税、地方税法 第313条第2項</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円以下：104万円（所得税法の62万円＋租税特別措置法の加算42万円）</td><td className={td}>国税庁 No.1199、所得税法 第86条、租税特別措置法 第41条の16の2</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得1,000円〜194万9,000円：5％など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>前年の合計所得金額2,400万円以下：43万円</td><td className={td}>地方税法 第314条の2第2項</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の非課税（23区・扶養なし）</td><td className={td}>均等割・所得割とも：前年の合計所得金額45万円以下<br />所得割のみ：前年の総所得金額等45万円以下</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円以下の場合は人的控除額の差（基礎控除のみの場合5万円）と合計課税所得金額の少ない方の5％（都民税2％、区市町村民税3％）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。租税特別措置法の条文は、e-Gov法令API（v2）で2026年12月15日時点の条文（令和8年法律第12号による改正、2026年12月1日施行）を取得して確認し、国税庁 No.1199・No.1410 の表と一致することを確かめています。給与所得控除・基礎控除の令和8年分の金額は令和8年12月1日に施行され、令和8年分・令和9年分に適用されます（国税庁 No.1199・No.1410）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税の給与所得の計算について、地方税法第313条第2項は、所得割の総所得金額を所得税に関する法令の規定の例により算定すると定めています。東京都主税局は、令和9年度分の個人住民税から給与所得控除額の最低保障額が74万円に引き上げられると案内しているため、本記事では住民税の給与所得も所得税と同じ126万円として計算しています。被保険者負担分の社会保険料に1円未満の端数がある場合、50銭以下を切り捨て、50銭を超える場合は切り上げています（協会けんぽ 保険料額表の注記）。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収200万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月15日、Pythonで計算）。賞与なしは月16万6,666円×12か月（12か月目のみ16万6,674円）、賞与ありは月給15万円×12か月＋賞与10万円×2回です。所得税は年税額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月16万6,666円は「16万5,000円以上17万5,000円未満」の17万円、月給15万円は「14万6,000円以上15万5,000円未満」の15万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は標準賞与額（10万円）に同じ料率を掛けます。</li>
            <li>雇用保険料は、実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収200万円は給与収入74万1,000円以上219万1,000円未満の区分に当たるため、給与所得は200万円－74万円＝126万円です。</li>
            <li>所得税は、給与所得126万円から社会保険料と基礎控除104万円を引きます。結果がマイナスになるため、課税所得・所得税とも0円です。</li>
            <li>住民税は、給与所得から社会保険料と基礎控除43万円を引いて課税所得を出し（1,000円未満切捨て）、区民税6％・都民税4％からそれぞれ調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
          </ol>
        </section>

        <section id="notax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収200万円で所得税が0円になる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の課税所得は「給与所得－社会保険料－基礎控除」で求めます。40歳未満・賞与なしの場合の内訳は次のとおりです（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>令和8年分（本記事）</th>
                  <th className={thr}>参考：令和7年分の規定で計算した場合</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得控除</td><td className={tdr}>740,000</td><td className={tdr}>680,000</td></tr>
                <tr><td className={td}>給与所得</td><td className={tdr}>1,260,000</td><td className={tdr}>1,320,000</td></tr>
                <tr><td className={td}>社会保険料（同額で計算）</td><td className={tdr}>299,460</td><td className={tdr}>299,460</td></tr>
                <tr><td className={td}>所得税の基礎控除</td><td className={tdr}>1,040,000</td><td className={tdr}>950,000</td></tr>
                <tr><td className={td}>所得税の課税所得</td><td className={tdr}>0</td><td className={tdr}>70,000</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>所得税（復興特別所得税を含む）</td><td className={tdr}>0</td><td className={tdr}>3,500</td></tr>
                <tr><td className={td}>住民税（給与所得控除の最低額のみ変更）</td><td className={tdr}>55,500</td><td className={tdr}>61,500</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>手取り</td><td className={tdr}>1,645,040</td><td className={tdr}>1,635,540</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。右列は、社会保険料を本記事と同額とし、給与所得控除・基礎控除だけを国税庁 No.1410・No.1199 に掲載された令和7年分の規定（収入190万円超360万円以下は収入金額×30％＋8万円、合計所得金額132万円以下の基礎控除95万円）に置き換えた参考値です。住民税は、給与所得控除の最低保障額が65万円のままだった場合の値です。実際に2025年の所得に課された税額ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            令和8年分は、給与所得控除の最低額が74万円（収入220万円まで）に、所得税の基礎控除が合計所得金額489万円以下の人で104万円になりました（国税庁 No.1410・No.1199）。年収200万円では、給与所得控除が令和7年分の規定より6万円、基礎控除が9万円増えるため、課税所得が7万円から0円になります。当サイトの計算では、所得税3,500円と住民税6,000円の計9,500円が減り、手取りはその分多くなりました。所得税の改正は令和8年12月1日の施行のため、会社員の場合は2026年の年末調整で精算されます。
          </p>
        </section>

        <section id="hayami" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収180万〜220万円の手取り早見表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の年収180万〜220万円の手取りを10万円刻みで計算しました（単位：円、当サイト算出）。かっこ内は手取り率です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年収</th>
                  <th className={thr}>月額</th>
                  <th className={thr}>標準報酬月額</th>
                  <th className={thr}>給与所得</th>
                  <th className={thr}>社会保険料</th>
                  <th className={thr}>所得税</th>
                  <th className={thr}>住民税</th>
                  <th className={thr}>手取り</th>
                </tr>
              </thead>
              <tbody>
                {hayamiRows.map((r) => (
                  <tr key={r.nenshu} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.nenshu} 40歳未満</td>
                    <td className={tdr}>{r.month}</td>
                    <td className={tdr}>{r.std}</td>
                    <td className={tdr}>{r.kyuyo}</td>
                    {r.u40.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
                {hayamiRows.map((r) => (
                  <tr key={`${r.nenshu}-o40`} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.nenshu} 40歳以上</td>
                    <td className={tdr}>{r.month}</td>
                    <td className={tdr}>{r.std}</td>
                    <td className={tdr}>{r.kyuyo}</td>
                    {r.o40.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月15日）。月額は年収÷12の1円未満を切り捨てた額で、12か月目で合計を調整しています。標準報酬月額は協会けんぽ 令和8年度保険料額表（東京支部）の等級です。住民税は令和9年度分（均等割・森林環境税5,000円を含む）です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収が10万円増えたときの手取りの増加は、180万→190万円で7万4,256円、190万→200万円で7万4,192円、200万→210万円で7万4,256円、210万→220万円で8万4,396円でした。210万→220万円で増加が大きいのは、月17万5,000円と月18万3,333円がどちらも標準報酬月額18万円の等級に入り、社会保険料が504円（雇用保険料の差）しか増えないためです。一方、所得税は5,100円、住民税は1万円増えています。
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
                <tr><td className={td}>月16万6,666円 40歳未満</td><td className={tdr}>8,372</td><td className={tdr}>195</td><td className={tdr}>15,555</td><td className={tdr}>833</td><td className={tdr}>24,955</td></tr>
                <tr><td className={td}>月16万6,666円 40歳以上</td><td className={tdr}>9,749</td><td className={tdr}>195</td><td className={tdr}>15,555</td><td className={tdr}>833</td><td className={tdr}>26,332</td></tr>
                <tr><td className={td}>月給15万円 40歳未満</td><td className={tdr}>7,387</td><td className={tdr}>172</td><td className={tdr}>13,725</td><td className={tdr}>750</td><td className={tdr}>22,034</td></tr>
                <tr><td className={td}>月給15万円 40歳以上</td><td className={tdr}>8,602</td><td className={tdr}>172</td><td className={tdr}>13,725</td><td className={tdr}>750</td><td className={tdr}>23,249</td></tr>
                <tr><td className={td}>賞与10万円 40歳未満</td><td className={tdr}>4,925</td><td className={tdr}>115</td><td className={tdr}>9,150</td><td className={tdr}>500</td><td className={tdr}>14,690</td></tr>
                <tr><td className={td}>賞与10万円 40歳以上</td><td className={tdr}>5,735</td><td className={tdr}>115</td><td className={tdr}>9,150</td><td className={tdr}>500</td><td className={tdr}>15,500</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額17万円・15万円の「折半額」の欄（例：17万円の健康保険料は8,372.5円）を、50銭以下切捨てで円単位にした値と一致します。賞与10万円の値は標準賞与額10万円に同じ料率を掛けたものです。雇用保険料は12か月目（16万6,674円）も833円です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            毎月の源泉徴収税額は国税庁の源泉徴収税額表によって決まります。本記事の年税額は0円のため、年の途中で所得税が天引きされていた場合は、年末調整で精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="fuyou" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収200万円と扶養の基準（税・社会保険）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収200万円前後では、家族の扶養に入れるかどうかを確認したい方もいらっしゃいます。いわゆる「年収の壁」のうち、国税庁・協会けんぽ・厚生労働省・東京都主税局が公表している基準を整理しました。年収200万円（給与のみ）の場合の当てはまり方は、当サイトが各基準と給与所得126万円を照らし合わせたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>基準</th>
                  <th className={th}>公表されている要件</th>
                  <th className={th}>年収200万円の場合</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>所得税の配偶者控除</td><td className={td}>配偶者の合計所得金額62万円以下（給与のみの場合は給与収入136万円以下。令和8年分）</td><td className={td}>対象外</td><td className={td}>国税庁 No.1191</td></tr>
                <tr><td className={td}>所得税の配偶者特別控除</td><td className={td}>配偶者の合計所得金額62万円超133万円以下（令和8年分）。控除額は最高38万円</td><td className={td}>対象（給与所得126万円は「125万円超130万円以下」の区分で、納税者本人の合計所得金額が900万円以下なら控除額6万円）</td><td className={td}>国税庁 No.1195</td></tr>
                <tr><td className={td}>所得税の扶養控除</td><td className={td}>扶養親族の合計所得金額62万円以下（令和8年分）</td><td className={td}>対象外</td><td className={td}>国税庁 No.1180</td></tr>
                <tr><td className={td}>所得税の特定親族特別控除（19歳以上23歳未満）</td><td className={td}>合計所得金額123万円以下（給与のみの場合は給与収入197万円以下）</td><td className={td}>対象外</td><td className={td}>国税庁 No.1177</td></tr>
                <tr><td className={td}>健康保険の被扶養者</td><td className={td}>年間収入130万円未満（60歳以上または障害厚生年金を受けられる程度の障害がある方は180万円未満、配偶者以外の19歳以上23歳未満は150万円未満）で、同居の場合は被保険者の年収の半分未満など</td><td className={td}>対象外（本人が勤務先の健康保険・厚生年金に加入）</td><td className={td}>協会けんぽ、厚生労働省</td></tr>
                <tr><td className={td}>住民税の非課税（23区・扶養なし）</td><td className={td}>前年の合計所得金額45万円以下</td><td className={td}>課税（給与所得126万円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">配偶者控除・配偶者特別控除・扶養控除・特定親族特別控除の金額は所得税のもので、令和8年12月1日に施行され令和8年分から適用されます（国税庁 No.1191・No.1195・No.1180・No.1177）。住民税の控除額・所得要件は所得税と異なる場合があります。健康保険の扶養の判定は加入している健康保険（協会けんぽ・健康保険組合）が行うため、最終的には勤務先や保険者にご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省は、被扶養者認定の年間収入要件について、配偶者以外の19歳以上23歳未満の方は150万円未満に引き上げたこと、人手不足による労働時間の延長などで一時的に130万円以上となった場合は事業主の証明により原則として連続2回まで扶養に入り続けられることを案内しています。また、パートなどの短時間労働者が勤務先の社会保険に加入する要件のうち、所定内賃金が月額8.8万円以上（年収約106万円）とする賃金要件は、令和8年10月に撤廃されると案内しています。年収200万円の場合はいずれの扶養の基準も超えるため、本記事では本人が勤務先の健康保険・厚生年金に加入するものとして計算しています。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">所得税がかかり始めるのは年収209万円（40歳以上は212万円）からでした</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで賞与なしの年収を1万円刻みで計算したところ、所得税（年税額）が1円以上となる最初の年収は、40歳未満で209万円（所得税500円）、40歳以上で212万円（同200円）でした。給与所得から社会保険料を引いた額が基礎控除104万円を1,000円以上上回ると課税所得が生じます。40歳以上は介護保険料の分だけ社会保険料が多いため、かかり始める年収が高くなります。この境目は標準報酬月額の等級や賞与の配分によって前後するため、目安としてご覧ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">差し引かれる額の84.4％は社会保険料です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの場合、差し引かれる額35万4,960円のうち、社会保険料が29万9,460円（84.4％）、住民税が5万5,500円（15.6％）で、所得税は0円でした（当サイト算出）。年収に対する社会保険料の割合は15.0％です。年収300万円（社会保険料の割合76.3％）・350万円（同74.1％）と比べると、所得税がかからない分、社会保険料の占める割合が高くなっています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賞与ありのほうが手取りは年5,172円多くなりました</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満の場合、月給15万円×12か月＋賞与10万円×2回のほうが、月16万6,666円×12か月より手取りが年5,172円多くなりました（40歳以上では年5,296円）。月16万6,666円は「16万5,000円以上17万5,000円未満」の等級に当てはまり、実際の給与より3,334円高い標準報酬月額17万円で保険料が計算される一方、月給15万円は標準報酬月額と実際の給与が同額のためです。社会保険料は賞与なしのほうが年5,672円多く、その分、住民税は500円少なくなっています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">40歳以上の手取りは年1万4,824円少なくなります</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳から64歳までは介護保険料（協会けんぽ東京支部では1.62％、労使折半）が加わります。年収200万円・賞与なしの場合、当サイトの計算では社会保険料が年1万6,524円増え、住民税が1,700円減る分を差し引いて、手取りは年1万4,824円少なくなりました。所得税はどちらも0円のため、所得税による差はありません。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。料率・端数処理・住民税の計算は年収300万円・350万円のページと同じで、給与所得の計算に収入220万円未満の区分（国税庁 No.1410 の注2、租税特別措置法第29条の4第2項）を加えています。同じ計算方法で年収300万円・350万円の各ページの表の値を再計算し、すべて一致することを確認しています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def kyuyo_shotoku(gross):  # 令和8年分（国税庁 No.1410・租税特別措置法29条の4）
    if gross < 741000:
        return 0
    if gross < 2191000:
        return gross - 740000              # 給与所得控除の最低額74万円
    if gross < 2200000:                    # 219万1,000円以上220万円未満は定額
        return 1451000 if gross < 2193000 else 1453000 if gross < 2196000 else 1456000
    a = gross // 4000 * 4000               # 220万円以上660万円未満は別表第五（本記事は360万円以下のみ）
    return int(a * D("0.7")) - 80000

def calc(pays, bonuses, std, age40):
    gross = sum(pays) + sum(bonuses)
    hr = HEALTH + (CARE if age40 else 0)
    health = half(D(std) * hr / 2) * 12
    child = half(D(std) * CHILD / 2) * 12
    pension = half(D(std) * PENSION / 2) * 12
    employ = sum(half(D(p) * EMPLOY) for p in pays)
    for b in bonuses:
        sb = b // 1000 * 1000              # 標準賞与額
        health += half(D(sb) * hr / 2)
        child += half(D(sb) * CHILD / 2)
        pension += half(D(sb) * PENSION / 2)
        employ += half(D(b) * EMPLOY)
    social = health + child + pension + employ
    kyuyo = kyuyo_shotoku(gross)           # 住民税（令和9年度分）も最低74万円（東京都主税局）
    kiso = 1040000                         # 合計所得金額489万円以下（国税庁 No.1199）
    taxable = max(0, (kyuyo - social - kiso) // 1000 * 1000)
    income_tax = int(int(taxable * D("0.05")) * D("1.021")) // 100 * 100  # 課税所得194万9,000円まで5％
    r_taxable = max(0, (kyuyo - social - 430000) // 1000 * 1000)
    ku = (int(r_taxable * D("0.06")) - 1500) // 100 * 100
    to = (int(r_taxable * D("0.04")) - 1000) // 100 * 100
    resident = ku + to + 3000 + 1000 + 1000
    take = gross - social - income_tax - resident
    return [gross, health, child, pension, employ, social, kyuyo,
            taxable, income_tax, r_taxable, resident, take]

def even(annual):
    m = annual // 12
    return [m] * 11 + [annual - m * 11]

# 標準報酬月額は協会けんぽ 令和8年度保険料額表（東京支部）で確認した値
cases = {
    "200万円 賞与なし": (even(2000000), [], 170000),
    "200万円 賞与あり": ([150000] * 12, [100000, 100000], 150000),
    "180万円 賞与なし": (even(1800000), [], 150000),
    "190万円 賞与なし": (even(1900000), [], 160000),
    "210万円 賞与なし": (even(2100000), [], 180000),
    "220万円 賞与なし": (even(2200000), [], 180000),
}
for name, (pays, bonuses, std) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月15日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`200万円 賞与なし 40歳未満 [2000000, 100464, 2340, 186660, 9996, 299460, 1260000, 0, 0, 530000, 55500, 1645040] 82.3%
200万円 賞与なし 40歳以上 [2000000, 116988, 2340, 186660, 9996, 315984, 1260000, 0, 0, 514000, 53800, 1630216] 81.5%
200万円 賞与あり 40歳未満 [2000000, 98494, 2294, 183000, 10000, 293788, 1260000, 0, 0, 536000, 56000, 1650212] 82.5%
200万円 賞与あり 40歳以上 [2000000, 114694, 2294, 183000, 10000, 309988, 1260000, 0, 0, 520000, 54500, 1635512] 81.8%
180万円 賞与なし 40歳未満 [1800000, 88644, 2064, 164700, 9000, 264408, 1060000, 0, 0, 365000, 39000, 1496592] 83.1%
180万円 賞与なし 40歳以上 [1800000, 103224, 2064, 164700, 9000, 278988, 1060000, 0, 0, 351000, 37500, 1483512] 82.4%
190万円 賞与なし 40歳未満 [1900000, 94560, 2208, 175680, 9504, 281952, 1160000, 0, 0, 448000, 47200, 1570848] 82.7%
190万円 賞与なし 40歳以上 [1900000, 110112, 2208, 175680, 9504, 297504, 1160000, 0, 0, 432000, 45600, 1556896] 81.9%
210万円 賞与なし 40歳未満 [2100000, 106380, 2484, 197640, 10500, 317004, 1360000, 2000, 100, 612000, 63600, 1719296] 81.9%
210万円 賞与なし 40歳以上 [2100000, 123876, 2484, 197640, 10500, 334500, 1360000, 0, 0, 595000, 62000, 1703500] 81.1%
220万円 賞与なし 40歳未満 [2200000, 106380, 2484, 197640, 11004, 317508, 1460000, 102000, 5200, 712000, 73600, 1803692] 82.0%
220万円 賞与なし 40歳以上 [2200000, 123876, 2484, 197640, 11004, 335004, 1460000, 84000, 4200, 694000, 71800, 1788996] 81.3%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、いずれも合計課税所得金額が5万円以上200万円以下のため5万円×5％＝2,500円（区民税1,500円・都民税1,000円）としています。いずれの年収も住民税の非課税の基準（23区・扶養なしで合計所得金額45万円以下）を超えています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りが変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は手取り額が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります。住民税の非課税の基準も市区町村によって異なる場合があります</li>
            <li>勤務先の社会保険に加入していない場合：国民健康保険・国民年金の保険料は計算方法が異なるため、本記事の金額は当てはまりません。<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保の選び方</Link>もご覧ください</li>
            <li>配偶者や子どもを扶養している場合：住民税の非課税の基準や所得控除が変わります</li>
            <li>iDeCo・生命保険料控除などがある場合：所得税は本記事の前提ですでに0円のため、主に住民税が減ります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後は前職の年収で計算された住民税が天引きされます。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額は原則として4〜6月の報酬の平均で決まるため、等級が上がり、社会保険料が増えることがあります。月16万6,666円は等級の上限（17万5,000円未満）まで8,334円の幅があります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。収入と所得の違いや源泉徴収票の見方は<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収300万円・350万円の手取り：<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-350man/" className="text-blue-600 hover:underline">年収350万円の手取りはいくら？</Link></li>
            <li>失業保険の受給中の扶養：<Link href="/knowledge/unemployment-insurance-fuyou/" className="text-blue-600 hover:underline">失業保険の受給中に扶養に入れるか</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>厚生労働省「令和8年度 雇用保険料率のご案内」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁 タックスアンサー No.1191 配偶者控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁 タックスアンサー No.1195 配偶者特別控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1195.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1195.htm</a></li>
            <li>国税庁 タックスアンサー No.1180 扶養控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm</a></li>
            <li>国税庁 タックスアンサー No.1177 特定親族特別控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1177.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1177.htm</a></li>
            <li>e-Gov法令検索「租税特別措置法」第29条の4・第41条の16の2：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov法令検索「所得税法」第86条：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov法令検索「地方税法」第313条・第314条の2：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>総務省「個人住民税」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
            <li>全国健康保険協会「令和8年度被扶養者資格の再確認について」：<a href="https://www.kyoukaikenpo.or.jp/about/business/dependent_status/001/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/dependent_status/001/index.html</a></li>
            <li>厚生労働省「『年収の壁』への対応」：<a href="https://www.mhlw.go.jp/stf/taiou_001_00002.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/taiou_001_00002.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収300万円の手取りはいくら？", href: "/knowledge/take-home-300man/" },
              { name: "年収350万円の手取りはいくら？", href: "/knowledge/take-home-350man/" },
              { name: "失業保険の受給中に扶養に入れるか", href: "/knowledge/unemployment-insurance-fuyou/" },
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
