import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収300万円の手取りはいくら？賞与の有無・40歳以上の介護保険料で当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収300万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税の規定で当サイトが計算しました。手取りは約238万〜241万円です。賞与の有無、40歳以上の場合、年収250万・350万円との比較も掲載しています。";
const URL = "/knowledge/take-home-300man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収300万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収250万円・350万円との比較" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収300万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約238万〜241万円（手取り率79.3〜80.5％）です。40歳未満で賞与なしの場合は240万72円、40歳以上で賞与なしの場合は237万8,600円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収300万円の月の手取りはいくらですか？",
    a: "賞与なし（月25万円）で40歳未満の場合、年間の手取りを12で割ると月約20.0万円です。毎月の給与から天引きされる社会保険料は3万8,144円（40歳以上は4万250円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "賞与がある場合とない場合で、手取りは変わりますか？",
    a: "当サイトの計算では、月給20万円×12か月＋賞与30万円×2回の場合のほうが、月25万円×12か月の場合より手取りが年1万4,428円多くなりました（40歳未満。40歳以上では年1万5,200円）。月給20万円は標準報酬月額20万円（実際の給与と同額）ですが、月25万円は「25万円以上27万円未満」の等級に当てはまり、実際の給与より1万円高い26万円で保険料が計算されるためです。",
  },
  {
    q: "40歳になると手取りはどのくらい減りますか？",
    a: "40歳から64歳までは介護保険料（協会けんぽ東京支部では1.62％、労使折半）が加わります。年収300万円・賞与なしの場合、当サイトの計算では社会保険料が年2万5,272円増え、所得税・住民税が少し減る分を差し引いて、手取りは年2万1,472円少なくなりました。",
  },
  {
    q: "2026年の税制改正で手取りは増えましたか？",
    a: "国税庁によると、令和8年分の所得税の基礎控除は、合計所得金額489万円以下の人で104万円に引き上げられ、給与所得控除の最低額も74万円（収入220万円まで）になりました。年収300万円の給与所得は202万円で、令和7年分の基礎控除の区分（132万円超336万円以下）では88万円でした。当サイトの計算では、令和7年分の基礎控除で計算した場合より所得税が年8,200円少なくなります（40歳未満・賞与なし）。改正は令和8年12月1日に施行されるため、会社員の場合は2026年の年末調整で反映されます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（c300.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["3,000,000", "3,000,000", "3,000,000", "3,000,000"] },
  { label: "標準報酬月額", v: ["260,000", "260,000", "200,000", "200,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["153,660", "178,932", "147,750", "172,050"] },
  { label: "子ども・子育て支援金", v: ["3,588", "3,588", "3,450", "3,450"] },
  { label: "厚生年金保険料", v: ["285,480", "285,480", "274,500", "274,500"] },
  { label: "雇用保険料", v: ["15,000", "15,000", "15,000", "15,000"] },
  { label: "社会保険料 合計", v: ["457,728", "483,000", "440,700", "465,000"], strong: true },
  { label: "給与所得（年収－給与所得控除98万円）", v: ["2,020,000", "2,020,000", "2,020,000", "2,020,000"] },
  { label: "所得税の課税所得（基礎控除104万円）", v: ["522,000", "497,000", "539,000", "515,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["26,600", "25,300", "27,500", "26,200"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["1,132,000", "1,107,000", "1,149,000", "1,125,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["115,600", "113,100", "117,300", "115,000"], strong: true },
  { label: "差し引かれる額の合計", v: ["599,928", "621,400", "585,500", "606,200"] },
  { label: "手取り（年間）", v: ["2,400,072", "2,378,600", "2,414,500", "2,393,800"], strong: true },
  { label: "手取り率", v: ["80.0％", "79.3％", "80.5％", "79.8％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約200,000", "約198,200", "約201,200", "約199,500"] },
];

const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "標準報酬月額", v: ["200,000", "260,000", "300,000"] },
  { label: "給与所得", v: ["1,670,000", "2,020,000", "2,370,000"] },
  { label: "所得税の基礎控除（令和8年分）", v: ["1,040,000", "1,040,000", "1,040,000"] },
  { label: "社会保険料 40歳未満", v: ["353,064", "457,728", "528,336"] },
  { label: "所得税 40歳未満", v: ["14,000", "26,600", "40,800"] },
  { label: "住民税 40歳未満", v: ["91,000", "115,600", "143,500"] },
  { label: "手取り 40歳未満", v: ["2,041,936（81.7％）", "2,400,072（80.0％）", "2,787,364（79.6％）"], strong: true },
  { label: "社会保険料 40歳以上", v: ["372,504", "483,000", "557,496"] },
  { label: "所得税 40歳以上", v: ["13,100", "25,300", "39,400"] },
  { label: "住民税 40歳以上", v: ["89,100", "113,100", "140,600"] },
  { label: "手取り 40歳以上", v: ["2,025,296（81.0％）", "2,378,600（79.3％）", "2,762,504（78.9％）"], strong: true },
];

export default function TakeHome300manPage() {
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
          { name: "年収300万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収300万円の手取りはいくら？賞与の有無・40歳以上の介護保険料で当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収300万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収300万円の手取りは年間約238万〜241万円（手取り率79.3〜80.5％）です（当サイト算出）。月あたりに直すと約19.8万〜20.1万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月25万円×12か月）：手取り240万72円。差し引かれる額は社会保険料45.8万円、所得税2.7万円、住民税11.6万円です</li>
              <li>・40歳以上は介護保険料が加わり、同じ条件で手取りは237万8,600円（年約2.1万円少ない）になります</li>
              <li>・協会けんぽ東京支部の令和8年度の料率、2026年4月分から始まった子ども・子育て支援金（0.23％）、令和8年分の所得税の基礎控除（104万円）を反映しています。扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれているため、転職先を比べるときや生活設計を考えるときには手取り額の確認が欠かせません。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、年収300万円の手取り額を当サイトで計算しました。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、年収300万円を得た場合に実際に受け取る金額の計算に絞っています。同じ方法で計算した<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月25万円×12か月<br />賞与あり：月給20万円×12か月＋賞与30万円×2回（賞与計60万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。そのため、2026年に実際に天引きされる住民税は2025年の所得に対するものです。本記事では、2026年の年収300万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。2026年中に実際に差し引かれた額とは少し異なります。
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
                <tr><td className={td}>標準報酬月額の等級（本記事で使うもの）</td><td className={td}>報酬月額19万5,000〜21万円未満：20万円、25万〜27万円未満：26万円、29万〜31万円未満：30万円</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入220万円超360万円以下）</td><td className={td}>収入金額×30％＋8万円（令和8年分・令和9年分。収入220万円までは74万円）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円以下：104万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得195万円未満：5％など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>最高43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円以下の場合は人的控除額の差（基礎控除のみの場合5万円）と合計課税所得金額の少ない方の5％</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除・給与所得控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199・No.1410）。令和9年分以後の基礎控除は金額が異なるため、国税庁 No.1199 の表でご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。給与等の収入金額が660万円未満の場合、給与所得は所得税法別表第五で求めることとされているため（No.1410）、当サイトでは収入金額を4,000円単位に切り捨てたうえで計算しています。年収300万円ではこの切り捨てによる差は生じません。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収300万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日、Pythonで計算）。賞与なしは月25万円×12か月、賞与ありは月給20万円×12か月＋賞与30万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月25万円は「25万円以上27万円未満」の26万円、月給20万円は「19万5,000円以上21万円未満」の20万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額に同じ料率を掛けます。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収300万円から給与所得控除98万円（300万円×30％＋8万円）を引き、給与所得202万円を出します。</li>
            <li>給与所得から社会保険料と基礎控除（所得税104万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の5％の区分（課税所得195万円未満）で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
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
                <tr><td className={td}>月25万円 40歳未満</td><td className={tdr}>12,805</td><td className={tdr}>299</td><td className={tdr}>23,790</td><td className={tdr}>1,250</td><td className={tdr}>38,144</td></tr>
                <tr><td className={td}>月25万円 40歳以上</td><td className={tdr}>14,911</td><td className={tdr}>299</td><td className={tdr}>23,790</td><td className={tdr}>1,250</td><td className={tdr}>40,250</td></tr>
                <tr><td className={td}>月給20万円 40歳未満</td><td className={tdr}>9,850</td><td className={tdr}>230</td><td className={tdr}>18,300</td><td className={tdr}>1,000</td><td className={tdr}>29,380</td></tr>
                <tr><td className={td}>月給20万円 40歳以上</td><td className={tdr}>11,470</td><td className={tdr}>230</td><td className={tdr}>18,300</td><td className={tdr}>1,000</td><td className={tdr}>31,000</td></tr>
                <tr><td className={td}>賞与30万円 40歳未満</td><td className={tdr}>14,775</td><td className={tdr}>345</td><td className={tdr}>27,450</td><td className={tdr}>1,500</td><td className={tdr}>44,070</td></tr>
                <tr><td className={td}>賞与30万円 40歳以上</td><td className={tdr}>17,205</td><td className={tdr}>345</td><td className={tdr}>27,450</td><td className={tdr}>1,500</td><td className={tdr}>46,500</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額26万円・20万円の「折半額」の欄と一致することを確認しています。賞与30万円の値は標準賞与額30万円に同じ料率を掛けたもので、保険料額表の標準報酬月額30万円の折半額と同じです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表によって決まり、年末調整で年税額との差が精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収250万円・350万円との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の年収250万円・350万円の手取りも計算しました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収250万円</th>
                  <th className={thr}>年収300万円</th>
                  <th className={thr}>年収350万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額は250万円が20万8,333円、300万円が25万円、350万円が29万1,666円（250万円・350万円は12か月目で合計を調整）です。かっこ内は手取り率です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収が300万円から400万円に100万円増えると、手取りは76万8,272円増えます（<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>の計算結果との差）。250万〜400万円の範囲では、いずれも所得税は5％の区分（課税所得195万円未満）に収まっています。エンジニアの給与水準については<Link href="/knowledge/engineer-low-salary/" className="text-blue-600 hover:underline">エンジニアの給料は安いのか</Link>で、公的統計をもとにご説明しています。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収300万円では賞与ありのほうが手取りが年1万4,428円多くなりました</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満の場合、月給20万円×12か月＋賞与30万円×2回のほうが、月25万円×12か月より手取りが年1万4,428円多くなりました（40歳以上では年1万5,200円）。月給20万円は標準報酬月額20万円で実際の給与と同額ですが、月25万円は「25万円以上27万円未満」の等級に当てはまり、実際の給与より1万円高い26万円で保険料が計算されるためです。社会保険料は賞与なしのほうが年1万7,028円多く、その分、所得税（900円）と住民税（1,700円）は少し少なくなっています。賞与の有無だけで手取りの多い少ないは決まらず、月給が等級のどこに当てはまるかで変わります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収が50万円増えたときに残る額は、71.6〜77.5％でした</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満・賞与なしの場合、年収250万円から300万円に50万円増えると手取りは35万8,136円（増えた額の71.6％）増え、300万円から350万円では38万7,292円（77.5％）増えました（当サイト算出）。差が生じる主な理由は標準報酬月額の当てはまり方で、月20万8,333円（250万円）は実際の給与より8,333円低い20万円、月25万円（300万円）は1万円高い26万円、月29万1,666円（350万円）は8,334円高い30万円で保険料が計算されます。年収に対する社会保険料の割合は、250万円が14.1％、300万円が15.3％、350万円が15.1％でした。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">差し引かれる額の約4分の3は社会保険料で、基礎控除の引き上げによる所得税の減少は年8,200円です</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満・賞与なしの場合、差し引かれる額59万9,928円のうち、社会保険料が45万7,728円（76.3％）、住民税が11万5,600円（19.3％）、所得税が2万6,600円（4.4％）でした（当サイト算出）。年収300万円の給与所得は202万円で、令和7年分の所得税の基礎控除は合計所得金額132万円超336万円以下の区分で88万円でしたが、令和8年分は104万円になりました（国税庁 No.1199）。当サイトの計算では、基礎控除が88万円の場合の所得税は3万4,800円、104万円の場合は2万6,600円で、年8,200円少なくなります（40歳未満・賞与なし）。給与所得控除は、収入220万円超360万円以下の区分では令和7年分と同じ式（収入金額×30％＋8万円）のため、年収300万円の給与所得は変わりません。住民税の基礎控除（43万円）も変わっていないため、住民税の額には影響しません。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額は、協会けんぽの保険料額表で該当する等級を確認して入力しています。給与所得は、国税庁 No.1410 の令和8年分の表と所得税法別表第五の計算方法にしたがい、収入360万円以下と360万円超で式を分けています（収入220万円未満は対象外としています）。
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
    "300万円 賞与なし": (even(3000000), [], 260000),
    "300万円 賞与あり": ([200000] * 12, [300000, 300000], 200000),
    "250万円 賞与なし": (even(2500000), [], 200000),
    "350万円 賞与なし": (even(3500000), [], 300000),
}
for name, (pays, bonuses, std) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月7日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`300万円 賞与なし 40歳未満 [3000000, 153660, 3588, 285480, 15000, 457728, 2020000, 1040000, 522000, 26600, 1132000, 115600, 2400072] 80.0%
300万円 賞与なし 40歳以上 [3000000, 178932, 3588, 285480, 15000, 483000, 2020000, 1040000, 497000, 25300, 1107000, 113100, 2378600] 79.3%
300万円 賞与あり 40歳未満 [3000000, 147750, 3450, 274500, 15000, 440700, 2020000, 1040000, 539000, 27500, 1149000, 117300, 2414500] 80.5%
300万円 賞与あり 40歳以上 [3000000, 172050, 3450, 274500, 15000, 465000, 2020000, 1040000, 515000, 26200, 1125000, 115000, 2393800] 79.8%
250万円 賞与なし 40歳未満 [2500000, 118200, 2760, 219600, 12504, 353064, 1670000, 1040000, 276000, 14000, 886000, 91000, 2041936] 81.7%
250万円 賞与なし 40歳以上 [2500000, 137640, 2760, 219600, 12504, 372504, 1670000, 1040000, 257000, 13100, 867000, 89100, 2025296] 81.0%
350万円 賞与なし 40歳未満 [3500000, 177300, 4140, 329400, 17496, 528336, 2370000, 1040000, 801000, 40800, 1411000, 143500, 2787364] 79.6%
350万円 賞与なし 40歳以上 [3500000, 206460, 4140, 329400, 17496, 557496, 2370000, 1040000, 772000, 39400, 1382000, 140600, 2762504] 78.9%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、いずれも合計課税所得金額が200万円以下のため5万円×5％＝2,500円（区民税1,500円・都民税1,000円）としています。同じプログラムで年収400万円（標準報酬月額34万円）を計算すると、<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>の表と同じ手取り316万8,344円（40歳未満・賞与なし）になることを確認しています。</p>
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
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額は原則として4〜6月の報酬の平均で決まるため、等級が上がり、社会保険料が増えることがあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。収入と所得の違いや源泉徴収票の見方は<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収400万円・500万円の手取り：<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取りはいくら？</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月7日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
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
              { name: "年収400万円の手取りはいくら？", href: "/knowledge/take-home-400man/" },
              { name: "年収500万円の手取りはいくら？", href: "/knowledge/take-home-500man/" },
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
