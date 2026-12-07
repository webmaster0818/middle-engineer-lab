import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収450万円の手取りはいくら？賞与の有無・40歳以上の介護保険料で当サイトが試算（東京都・独身）【2026年】";
const DESCRIPTION =
  "年収450万円（東京都・独身・協会けんぽ加入）の手取りを、令和8年度の保険料率と令和8年分の所得税で当サイトが計算しました。手取りは約352万〜356万円です。賞与の有無、40歳以上の介護保険料、年収400万・500万円との差も掲載しています。";
const URL = "/knowledge/take-home-450man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "result", label: "年収450万円の手取り（賞与の有無・年齢別）" },
  { id: "kyuyo", label: "年収450万円の給与所得・基礎控除・所得税率の区分" },
  { id: "monthly", label: "給与・賞与1回あたりの社会保険料" },
  { id: "compare", label: "年収400万円・500万円との比較（50万円ごとの手取りの増え方）" },
  { id: "points", label: "計算結果から分かること" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "手取りが変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収450万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、給与収入だけの場合、当サイトの計算では年間約352万〜356万円（手取り率78.1〜79.0％）です。40歳未満で賞与なしの場合は354万7,936円、40歳以上で賞与なしの場合は351万6,700円でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収450万円の月の手取りはいくらですか？",
    a: "賞与なし（月37万5,000円）で40歳未満の場合、年間の手取りを12で割ると月約29.6万円です。毎月の給与から天引きされる社会保険料は5万5,797円（40歳以上は5万8,875円）です。所得税は毎月の源泉徴収と年末調整で精算され、住民税は6月から翌年5月の12回に分けて天引きされるため、実際の月ごとの手取り額は月によって異なります。",
  },
  {
    q: "年収450万円では、賞与がある場合とない場合で手取りは変わりますか？",
    a: "当サイトの計算では、月給30万円×12か月＋賞与45万円×2回の場合のほうが、月37万5,000円×12か月の場合より手取りが年7,416円多くなりました（40歳未満。40歳以上では年7,702円）。年間の手取りに対して0.2％程度の差です。月37万5,000円は標準報酬月額38万円（実際の給与より5,000円高い）、月給30万円は標準報酬月額30万円（実際の給与と同額）に当てはまるため、社会保険料に差が出ています。",
  },
  {
    q: "年収400万円から450万円に上がると、手取りはいくら増えますか？",
    a: "当サイトの計算（賞与なし）では、40歳未満で年37万9,592円、40歳以上で年37万6,204円増えます。増えた50万円のうち約75％が手取りとして残る計算です。450万円から500万円に上がる場合は、40歳未満で年39万4,332円、40歳以上で年39万1,616円増えます。",
  },
  {
    q: "年収450万円の所得税率は何％ですか？",
    a: "当サイトの計算では、年収450万円の所得税の課税所得は141万3,000円〜145万8,000円で、国税庁 No.2260 の速算表の5％の区分（1,000円から194万9,000円まで）に収まります。復興特別所得税（基準所得税額の2.1％）を含めた所得税は年7万2,100円〜7万4,400円です。所得税とは別に、住民税（所得割10％）が年20万4,700円〜20万9,200円かかります。",
  },
  {
    q: "2026年の税制改正で、年収450万円の手取りは増えましたか？",
    a: "国税庁 No.1199 によると、令和8年分の所得税の基礎控除は、合計所得金額489万円以下の人で104万円です。年収450万円の給与所得は316万円で、令和7年分の区分（132万円超336万円以下）では88万円でした。当サイトの計算では、令和7年分の基礎控除88万円で計算した場合の所得税は8万2,100円、104万円の場合は7万4,000円で、年8,100円少なくなります（40歳未満・賞与なし）。改正は令和8年12月1日に施行されるため、会社員の場合は2026年の年末調整で反映されます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。列：賞与なし40歳未満／賞与なし40歳以上／賞与あり40歳未満／賞与あり40歳以上
const resultRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["4,500,000", "4,500,000", "4,500,000", "4,500,000"] },
  { label: "標準報酬月額", v: ["380,000", "380,000", "300,000", "300,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["224,580", "261,516", "221,624", "258,074"] },
  { label: "子ども・子育て支援金", v: ["5,244", "5,244", "5,174", "5,174"] },
  { label: "厚生年金保険料", v: ["417,240", "417,240", "411,750", "411,750"] },
  { label: "雇用保険料", v: ["22,500", "22,500", "22,500", "22,500"] },
  { label: "社会保険料 合計", v: ["669,564", "706,500", "661,048", "697,498"], strong: true },
  { label: "給与所得（年収－給与所得控除134万円）", v: ["3,160,000", "3,160,000", "3,160,000", "3,160,000"] },
  { label: "所得税の課税所得（基礎控除104万円）", v: ["1,450,000", "1,413,000", "1,458,000", "1,422,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["74,000", "72,100", "74,400", "72,500"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["2,060,000", "2,023,000", "2,068,000", "2,032,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["208,500", "204,700", "209,200", "205,600"], strong: true },
  { label: "差し引かれる額の合計", v: ["952,064", "983,300", "944,648", "975,598"] },
  { label: "手取り（年間）", v: ["3,547,936", "3,516,700", "3,555,352", "3,524,402"], strong: true },
  { label: "手取り率", v: ["78.8％", "78.1％", "79.0％", "78.3％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約295,700", "約293,100", "約296,300", "約293,700"] },
];

const compareRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "月額（賞与なし）", v: ["333,333", "375,000", "416,666"] },
  { label: "標準報酬月額", v: ["340,000", "380,000", "410,000"] },
  { label: "給与所得控除額", v: ["1,240,000", "1,340,000", "1,440,000"] },
  { label: "給与所得", v: ["2,760,000", "3,160,000", "3,560,000"] },
  { label: "所得税の基礎控除（令和8年分）", v: ["1,040,000", "1,040,000", "1,040,000"] },
  { label: "社会保険料 40歳未満", v: ["598,956", "669,564", "723,132"] },
  { label: "所得税の課税所得 40歳未満", v: ["1,121,000", "1,450,000", "1,796,000"] },
  { label: "所得税 40歳未満", v: ["57,200", "74,000", "91,600"] },
  { label: "住民税 40歳未満", v: ["175,500", "208,500", "243,000"] },
  { label: "手取り 40歳未満", v: ["3,168,344（79.2％）", "3,547,936（78.8％）", "3,942,268（78.8％）"], strong: true },
  { label: "1つ左の年収からの手取りの増加 40歳未満", v: ["－", "＋379,592", "＋394,332"] },
  { label: "社会保険料 40歳以上", v: ["632,004", "706,500", "762,984"] },
  { label: "所得税 40歳以上", v: ["55,400", "72,100", "89,600"] },
  { label: "住民税 40歳以上", v: ["172,100", "204,700", "239,100"] },
  { label: "手取り 40歳以上", v: ["3,140,496（78.5％）", "3,516,700（78.1％）", "3,908,316（78.2％）"], strong: true },
  { label: "1つ左の年収からの手取りの増加 40歳以上", v: ["－", "＋376,204", "＋391,616"] },
];

export default function TakeHome450manPage() {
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
          { name: "年収450万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年収450万円の手取りはいくら？賞与の有無・40歳以上の介護保険料で当サイトが試算（東京都・独身）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収450万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ）の場合、年収450万円の手取りは年間約352万〜356万円（手取り率78.1〜79.0％）です（当サイト算出）。月あたりに直すと約29.3万〜29.6万円です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なし（月37万5,000円×12か月）：手取り354万7,936円。差し引かれる額は社会保険料67.0万円、所得税7.4万円、住民税20.9万円です</li>
              <li>・40歳以上は介護保険料が加わり、同じ条件で手取りは351万6,700円（年約3.1万円少ない）になります</li>
              <li>・賞与あり（月給30万円×12か月＋賞与45万円×2回）との差は年7,416円（40歳未満）で、この年収帯では賞与の有無による差は小さくなりました</li>
              <li>・年収400万円からの手取りの増加は37万9,592円、年収500万円までの増加は39万4,332円です（40歳未満・賞与なし）。扶養・iDeCo・生命保険料控除などがあると金額は変わるため、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれています。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、年収450万円の手取り額を当サイトで計算しました。年収450万円で適用される給与所得控除・基礎控除・所得税率の区分と、年収400万円・500万円と比べた手取りの増え方もあわせて示しています。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          同じ方法で計算した<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>もあわせてご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：月37万5,000円×12か月<br />賞与あり：月給30万円×12か月＋賞与45万円×2回（賞与計90万円）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課され、6月から翌年5月までの給与から天引きされます。そのため、2026年に実際に天引きされる住民税は2025年の所得に対するものです。本記事では、2026年の年収450万円に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。また、2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収です。そのため、2026年中に実際に差し引かれた額とは少し異なります。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月8日に公式サイトで確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>標準報酬月額の等級（本記事で使うもの）</td><td className={td}>報酬月額29万〜31万円未満：30万円（健康保険22等級・厚生年金19等級）、37万〜39万5,000円未満：38万円（健康保険26等級・厚生年金23等級）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（収入360万円超660万円以下）</td><td className={td}>収入金額×20％＋44万円（令和8年分・令和9年分）。収入660万円未満は所得税法別表第五により給与所得を求める</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額132万円以下・132万円超336万円以下・336万円超489万円以下：104万円、489万円超655万円以下：67万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得1,000円〜194万9,000円：5％、195万〜329万9,000円：10％（控除額9万7,500円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>最高43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合は算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除・給与所得控除の令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1199・No.1410）。基礎控除の104万円は令和8年分・令和9年分の金額で、令和10年分以後は金額が異なります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。標準報酬月額38万円・30万円では月額の折半額に端数は生じませんが、賞与45万円の健康保険料（2万2,162.5円、40歳以上は2万5,807.5円）と子ども・子育て支援金（517.5円）は50銭の端数が生じるため、切り捨てています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収450万円の手取り（賞与の有無・年齢別）</h2>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月8日、Pythonで計算）。賞与なしは月37万5,000円×12か月、賞与ありは月給30万円×12か月＋賞与45万円×2回です。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給を標準報酬月額の等級表に当てはめます。月37万5,000円は「37万円以上39万5,000円未満」の38万円、月給30万円は「29万円以上31万円未満」の30万円です。</li>
            <li>標準報酬月額に健康保険料率・子ども・子育て支援金率・厚生年金保険料率の半分を掛けて月額の保険料を出し、12か月分を合計します。賞与は1,000円未満を切り捨てた標準賞与額（45万円）に同じ料率を掛けます。</li>
            <li>雇用保険料は、等級ではなく実際の支給額（給与・賞与）に1,000分の5を掛けます。</li>
            <li>年収450万円から給与所得控除134万円を引き、給与所得316万円を出します（次の節で詳しくご説明します）。</li>
            <li>給与所得から社会保険料と基礎控除（所得税104万円・住民税43万円）を引いて課税所得を出し、1,000円未満を切り捨てます。</li>
            <li>所得税は速算表の5％の区分で計算し、2.1％の復興特別所得税を加えて100円未満を切り捨てます。</li>
            <li>住民税は、区民税6％・都民税4％からそれぞれ調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えます。</li>
          </ol>
        </section>

        <section id="kyuyo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収450万円の給与所得・基礎控除・所得税率の区分</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収450万円の税額を決める3つの区分を、国税庁のタックスアンサーで確認した結果です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>年収450万円が当てはまる区分</th>
                  <th className={th}>本記事の計算での値</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得控除（No.1410）</td><td className={td}>収入金額360万円超660万円以下：収入金額×20％＋44万円</td><td className={td}>給与所得控除134万円、給与所得316万円</td></tr>
                <tr><td className={td}>所得税の基礎控除（No.1199）</td><td className={td}>合計所得金額132万円超336万円以下の区分（令和8年分は489万円以下の区分がいずれも104万円）</td><td className={td}>104万円（合計所得金額316万円）</td></tr>
                <tr><td className={td}>所得税の税率（No.2260）</td><td className={td}>課税所得1,000円〜194万9,000円：5％</td><td className={td}>課税所得141万3,000円〜145万8,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトが国税庁 No.1410・No.1199・No.2260 の表に年収450万円の値を当てはめたものです（2026年12月8日確認）。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">給与所得は「収入金額×80％－44万円」で316万円です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.1410 の表では、収入金額360万円超660万円以下の給与所得控除額は「収入金額×20％＋44万円」です。年収450万円では450万円×20％＋44万円＝134万円で、給与所得は450万円－134万円＝316万円になります。これは「収入金額×80％－44万円」と同じ結果です。ただし、No.1410 の注記にあるとおり、収入金額が660万円未満の場合は所得税法別表第五（年末調整等のための給与所得控除後の給与等の金額の表）により給与所得を求めます。当サイトのプログラムでは、別表第五にあわせて収入金額の4,000円未満を切り捨ててから「×80％－44万円」で計算しています。年収450万円はちょうど4,000円で割り切れる金額のため、切り捨ての影響はありません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">令和8年分の所得税の基礎控除は104万円です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.1199 の表では、令和8年分の基礎控除は合計所得金額489万円以下の場合に104万円です。年収450万円の合計所得金額（給与所得のみ）は316万円で、この範囲に入ります。令和7年分では同じ316万円が「132万円超336万円以下」の区分に当たり、基礎控除は88万円でした。住民税の基礎控除は43万円のまま変わっていないため、所得税の課税所得と住民税の課税所得の差は61万円になっています（表の「所得税の課税所得」と「住民税の課税所得」の差）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">所得税は5％の区分に収まります</h3>
          <p className="text-slate-600 leading-relaxed">
            当サイトの計算では、年収450万円の所得税の課税所得は4通りとも141万3,000円〜145万8,000円で、国税庁 No.2260 の速算表の5％の区分（194万9,000円まで）に収まりました。40歳未満・賞与なしの場合、課税所得145万円×5％＝7万2,500円に復興特別所得税2.1％を加えて100円未満を切り捨て、所得税は7万4,000円です。10％の区分の下限（195万円）までは50万円の差があります。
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
                <tr><td className={td}>月37万5,000円 40歳未満</td><td className={tdr}>18,715</td><td className={tdr}>437</td><td className={tdr}>34,770</td><td className={tdr}>1,875</td><td className={tdr}>55,797</td></tr>
                <tr><td className={td}>月37万5,000円 40歳以上</td><td className={tdr}>21,793</td><td className={tdr}>437</td><td className={tdr}>34,770</td><td className={tdr}>1,875</td><td className={tdr}>58,875</td></tr>
                <tr><td className={td}>月給30万円 40歳未満</td><td className={tdr}>14,775</td><td className={tdr}>345</td><td className={tdr}>27,450</td><td className={tdr}>1,500</td><td className={tdr}>44,070</td></tr>
                <tr><td className={td}>月給30万円 40歳以上</td><td className={tdr}>17,205</td><td className={tdr}>345</td><td className={tdr}>27,450</td><td className={tdr}>1,500</td><td className={tdr}>46,500</td></tr>
                <tr><td className={td}>賞与45万円 40歳未満</td><td className={tdr}>22,162</td><td className={tdr}>517</td><td className={tdr}>41,175</td><td className={tdr}>2,250</td><td className={tdr}>66,104</td></tr>
                <tr><td className={td}>賞与45万円 40歳以上</td><td className={tdr}>25,807</td><td className={tdr}>517</td><td className={tdr}>41,175</td><td className={tdr}>2,250</td><td className={tdr}>69,749</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。健康保険・子ども・子育て支援金・厚生年金の月額は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額38万円・30万円の「折半額」の欄（38万円：18,715円・21,793円・437円・34,770円、30万円：14,775円・17,205円・345円・27,450円）と一致することを確認しています。賞与45万円の値は標準賞与額45万円に同じ料率を掛け、50銭以下を切り捨てたものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、毎月の給与からは所得税（源泉徴収）と住民税（特別徴収）が差し引かれます。月々の源泉徴収税額は国税庁の源泉徴収税額表によって決まり、年末調整で年税額との差が精算されます。住民税は市区町村が決めた年税額を12回に分けて天引きします。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収400万円・500万円との比較（50万円ごとの手取りの増え方）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、賞与なし（年収÷12を毎月支給）の場合の年収400万円・500万円の手取りも計算しました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>年収400万円</th>
                  <th className={thr}>年収450万円</th>
                  <th className={thr}>年収500万円</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出。月額の400万円・500万円は12か月目で合計を調整しています（12か月目は33万3,337円・41万6,674円）。かっこ内は手取り率です。年収400万円・500万円の値は<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>の表と同じ計算結果です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、年収が400万円から450万円に50万円増えると手取りは37万9,592円（増えた額の75.9％）、450万円から500万円に50万円増えると39万4,332円（78.9％）増えました。3つの年収とも所得税の税率は5％、基礎控除は104万円で、税制上の区分は変わりません。同じ50万円の増加でも残る額に1万4,740円の差が出たのは、社会保険料の増え方の違いによるものです。社会保険料は400万円→450万円で7万608円、450万円→500万円で5万3,568円増えました。月37万5,000円（450万円）は実際の給与より5,000円高い標準報酬月額38万円、月41万6,666円（500万円）は実際の給与より6,666円低い41万円で保険料が計算されるためです。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算結果から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収450万円では、賞与の有無による手取りの差は年7,416円にとどまりました</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳未満の場合、月給30万円×12か月＋賞与45万円×2回のほうが、月37万5,000円×12か月より手取りが年7,416円（年間の手取りの約0.2％）多くなりました（40歳以上では年7,702円）。社会保険料は賞与なしのほうが年8,516円多く、その分、所得税（400円）と住民税（700円）は少し少なくなっています。差が生じる理由は、月37万5,000円が「37万円以上39万5,000円未満」の等級に当てはまり、実際の給与より5,000円高い38万円で保険料が計算される一方、月給30万円は標準報酬月額30万円で実際の給与と同額、賞与も標準賞与額45万円で実際の支給額と同額となるためです。賞与の有無そのものより、月給が等級のどこに当てはまるかで差が決まります。なお、年収400万円の試算では差は年9,756円（賞与ありが多い）、年収500万円の試算では年2万4,196円（賞与ありが少ない）でした。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">40歳以上では介護保険料が加わり、手取りは年約3.1万円少なくなります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳から64歳までは介護保険料（協会けんぽ東京支部では1.62％、労使折半）が加わります。賞与なしの場合、社会保険料が年3万6,936円増え、所得税（1,900円）と住民税（3,800円）が少し減る分を差し引いて、手取りは年3万1,236円少なくなりました（賞与ありでは年3万950円）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">差し引かれる額の約7割は社会保険料で、基礎控除の引き上げによる所得税の減少は年8,100円です</h3>
          <p className="text-slate-600 leading-relaxed">
            40歳未満・賞与なしの場合、差し引かれる額95万2,064円のうち、社会保険料が66万9,564円（70.3％）、住民税が20万8,500円（21.9％）、所得税が7万4,000円（7.8％）でした（当サイト算出）。年収に対する社会保険料の割合は14.9％です。令和7年分の基礎控除88万円で計算した場合の所得税は8万2,100円で、令和8年分の104万円で計算した7万4,000円より年8,100円多くなります。住民税の基礎控除（43万円）は変わっていないため、住民税の額には影響しません。手取りを左右するのは主に社会保険料であるため、転職先の健康保険組合の料率を確認しておくと、手取りの見込みを立てやすくなります。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。料率を書き換えれば、別の年度や健康保険の条件でも同じ手順で計算できます。標準報酬月額は、協会けんぽの保険料額表で該当する等級を確認して入力しています。給与所得の計算式は、本記事で扱う収入360万円超の区分を前提にしています。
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
    "450万円 賞与なし": (even(4500000), [], 380000, 380000),
    "450万円 賞与あり": ([300000] * 12, [450000, 450000], 300000, 300000),
    "400万円 賞与なし": (even(4000000), [], 340000, 340000),
    "500万円 賞与なし": (even(5000000), [], 410000, 410000),
}
for name, (pays, bonuses, std, std_p) in cases.items():
    for age40 in (False, True):
        r = calc(pays, bonuses, std, std_p, age40)
        print(name, "40歳以上" if age40 else "40歳未満", r, f"{r[-1] / r[0]:.1%}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月8日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`450万円 賞与なし 40歳未満 [4500000, 224580, 5244, 417240, 22500, 669564, 3160000, 1040000, 1450000, 74000, 2060000, 208500, 3547936] 78.8%
450万円 賞与なし 40歳以上 [4500000, 261516, 5244, 417240, 22500, 706500, 3160000, 1040000, 1413000, 72100, 2023000, 204700, 3516700] 78.1%
450万円 賞与あり 40歳未満 [4500000, 221624, 5174, 411750, 22500, 661048, 3160000, 1040000, 1458000, 74400, 2068000, 209200, 3555352] 79.0%
450万円 賞与あり 40歳以上 [4500000, 258074, 5174, 411750, 22500, 697498, 3160000, 1040000, 1422000, 72500, 2032000, 205600, 3524402] 78.3%
400万円 賞与なし 40歳未満 [4000000, 200940, 4692, 373320, 20004, 598956, 2760000, 1040000, 1121000, 57200, 1731000, 175500, 3168344] 79.2%
400万円 賞与なし 40歳以上 [4000000, 233988, 4692, 373320, 20004, 632004, 2760000, 1040000, 1087000, 55400, 1697000, 172100, 3140496] 78.5%
500万円 賞与なし 40歳未満 [5000000, 242304, 5652, 450180, 24996, 723132, 3560000, 1040000, 1796000, 91600, 2406000, 243000, 3942268] 78.8%
500万円 賞与なし 40歳以上 [5000000, 282156, 5652, 450180, 24996, 762984, 3560000, 1040000, 1757000, 89600, 2367000, 239100, 3908316] 78.2%`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取り、手取り率です。住民税の調整控除は、年収450万円の4通りとも合計課税所得金額が200万円を超え、算式による額が2,500円を下回るため最低額の2,500円となり、区民税1,500円・都民税1,000円としています。</p>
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
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で計算した年収400万円・500万円の手取り：<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取りはいくら？</Link></li>
            <li>賞与の平均額（公的統計）：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均はいくら？</Link></li>
            <li>年収500万円に届くためのスキル・役職：<Link href="/salary/500man/" className="text-blue-600 hover:underline">年収500万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>年代別の年収の目安：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link>・<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link></li>
            <li>エンジニアの給与水準の比較：<Link href="/knowledge/engineer-low-salary/" className="text-blue-600 hover:underline">エンジニアの給料は安いのか</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月8日）</h2>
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
              { name: "年収500万円のエンジニアに必要なスキル・役職", href: "/salary/500man/" },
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
