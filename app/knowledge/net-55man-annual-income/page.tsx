import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "手取り55万円に必要な年収は898万円｜40歳以上は906万円・賞与ありの例も当サイトが逆算【2026年】";
const DESCRIPTION =
  "月の手取り55万円（年間手取り660万円）に必要な年収を、東京都・独身・協会けんぽ加入の条件で当サイトが逆算しました。40歳未満は898万円、40歳以上は906万円です。手取り45万〜65万円の早見表、898万円の内訳、賞与ありの例、厚生年金の上限引上げ後の必要年収も掲載しています。";
const URL = "/knowledge/net-55man-annual-income/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「月の手取り55万円」の定義" },
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "table", label: "手取り月45万〜65万円に必要な年収（早見表）" },
  { id: "breakdown", label: "年収898万円の内訳" },
  { id: "rules", label: "年収898万円に当てはまる上限と税率の区分" },
  { id: "grade", label: "年収898万円以上で手取り660万円を下回る年収はありません" },
  { id: "age40", label: "40歳以上で必要な年収が8万円高くなる理由" },
  { id: "bonus", label: "賞与がある場合の例" },
  { id: "cap", label: "厚生年金の上限引上げ後に必要な年収" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "必要な年収が変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "手取り55万円に必要な年収はいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、賞与がなく給与収入だけの場合、当サイトの計算では、年間の手取りが660万円（55万円×12か月）以上になる最小の年収は、40歳未満で898万円（手取り660万2,008円）、40歳以上で906万円（手取り660万6,612円）でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収898万円なら、毎月の給与明細の手取りが55万円になりますか？",
    a: "必ずしもそうはなりません。本記事の「手取り55万円」は、年間の手取りを12で割った金額です。毎月の給与からは、社会保険料のほか、源泉徴収税額表にもとづく所得税と、6月から翌年5月の12回に分けた住民税が差し引かれ、所得税は年末調整で精算されます。そのため、給与明細の手取り額は月によって異なり、年間手取り÷12とは一致しない月があります。",
  },
  {
    q: "額面の月収75万円の手取りが約55万円と書かれた記事との違いは何ですか？",
    a: "当サイトの「月収75万円の手取り」の記事は、額面の月収75万円（年収900万円・賞与なし）から毎月の給与明細の手取りを計算したもので、住民税が差し引かれる月で約55.0万円です。本記事は逆向きに、年間の手取りが660万円以上になる最小の年収を求めたもので、40歳未満では898万円（月74万8,333円）です。年収900万円の年間手取りは661万5,812円で、12で割ると約55.1万円となり、2つの記事の結果は整合しています。",
  },
  {
    q: "40歳以上だと必要な年収はどのくらい上がりますか？",
    a: "当サイトの計算では、40歳未満の898万円に対し、40歳以上は906万円で、8万円高くなりました。40歳から64歳までは介護保険料（協会けんぽ東京支部で1.62％、労使折半）が加わり、標準報酬月額75万円では年7万2,900円の負担増となります。社会保険料控除によって所得税と住民税が計2万2,200円減りますが、年収898万円の手取りは655万1,308円で、660万円に4万8,692円届きません。年収906万円まで標準報酬月額は75万円のままで、等級は上がりません。",
  },
  {
    q: "賞与がある場合、必要な年収は変わりますか？",
    a: "年間の手取り÷12で考える場合、賞与の有無にかかわらず年間手取り660万円が目安になります。一方、毎月の給与を賞与なしで898万円の場合と同じ月74万8,333円とし、賞与74万8,000円を年2回受け取る例では、年収は1,047万5,996円（約1,048万円）、年間手取りは748万9,742円（40歳未満）となりました。月給の部分で手取り55万円の水準を保ったまま賞与を受け取る場合、年収は約150万円多く必要になります（当サイト算出）。",
  },
  {
    q: "厚生年金の上限が引き上げられると、必要な年収は変わりますか？",
    a: "変わります。厚生労働省によると、厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます。他の料率と税制を令和8年度のまま据え置いて当サイトが計算したところ、手取り55万円に必要な年収（40歳未満）は、上限68万円で902万円、71万円で905万円、75万円で909万円となり、現在の898万円より最大11万円高くなりました。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。賞与なし・年収÷12を毎月支給
const ladderRows: { take: string; u40: string; u40take: string; o40: string; o40take: string; strong?: boolean }[] = [
  { take: "45万円（年540万円）", u40: "713万円", u40take: "5,402,908", o40: "719万円", o40take: "5,406,160" },
  { take: "50万円（年600万円）", u40: "808万円", u40take: "6,005,732", o40: "814万円", o40take: "6,003,036" },
  { take: "55万円（年660万円）", u40: "898万円", u40take: "6,602,008", o40: "906万円", o40take: "6,606,612", strong: true },
  { take: "60万円（年720万円）", u40: "990万円", u40take: "7,205,328", o40: "998万円", o40take: "7,204,556" },
  { take: "65万円（年780万円）", u40: "1,079万円", u40take: "7,800,124", o40: "1,092万円", o40take: "7,806,452" },
];

// 列：898万円 40歳未満／898万円 40歳以上／906万円 40歳以上
const breakdownRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["8,980,000", "8,980,000", "9,060,000"] },
  { label: "月の給与（年収÷12）", v: ["748,333", "748,333", "755,000"] },
  { label: "標準報酬月額（健康保険）", v: ["750,000", "750,000", "750,000"] },
  { label: "標準報酬月額（厚生年金・上限）", v: ["650,000", "650,000", "650,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["443,244", "516,144", "516,144"] },
  { label: "子ども・子育て支援金", v: ["10,344", "10,344", "10,344"] },
  { label: "厚生年金保険料", v: ["713,700", "713,700", "713,700"] },
  { label: "雇用保険料", v: ["44,904", "44,904", "45,300"] },
  { label: "社会保険料 合計", v: ["1,212,192", "1,285,092", "1,285,488"], strong: true },
  { label: "給与所得（年収－給与所得控除の上限195万円）", v: ["7,030,000", "7,030,000", "7,110,000"] },
  { label: "所得税の課税所得（基礎控除62万円）", v: ["5,197,000", "5,124,000", "5,204,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["624,700", "609,800", "626,100"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["5,387,000", "5,314,000", "5,394,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["541,100", "533,800", "541,800"], strong: true },
  { label: "差し引かれる額の合計", v: ["2,377,992", "2,428,692", "2,453,388"] },
  { label: "手取り（年間）", v: ["6,602,008", "6,551,308", "6,606,612"], strong: true },
  { label: "手取り率", v: ["73.5％", "73.0％", "72.9％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約550,200", "約545,900", "約550,600"] },
];

// 当サイト算出。40歳未満・賞与なし。1万円増えると年間手取りが減る年収（898万〜1,100万円の範囲）
const dropRows: { gross: string; monthly: string; std: string; diff: string; take: string }[] = [
  { gross: "924万円", monthly: "770,000", std: "750,000→790,000", diff: "−10,040", take: "6,765,020" },
  { gross: "972万円", monthly: "810,000", std: "790,000→830,000", diff: "−10,140", take: "7,080,528" },
  { gross: "1,026万円", monthly: "855,000", std: "830,000→880,000", diff: "−13,900", take: "7,433,476" },
  { gross: "1,086万円", monthly: "905,000", std: "880,000→930,000", diff: "−13,576", take: "7,827,448" },
];

// 当サイト算出。厚生年金の上限以外の料率・税制は令和8年度のまま据え置き
const capRows: { when: string; cap: string; u40: string; o40: string; take898: string; diff: string; strong?: boolean }[] = [
  { when: "現在（2026年12月）", cap: "65万円", u40: "898万円", o40: "906万円", take898: "6,602,008", diff: "−" },
  { when: "2027年9月から", cap: "68万円", u40: "902万円", o40: "909万円", take898: "6,579,068", diff: "−22,940" },
  { when: "2028年9月から", cap: "71万円", u40: "905万円", o40: "912万円", take898: "6,556,228", diff: "−45,780" },
  { when: "2029年9月から", cap: "75万円", u40: "909万円", o40: "917万円", take898: "6,525,408", diff: "−76,600", strong: true },
];

export default function Net55manAnnualIncomePage() {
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
          { name: "手取り55万円に必要な年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          手取り55万円に必要な年収は898万円｜40歳以上は906万円・賞与ありの例も当サイトが逆算
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月の手取り55万円に必要な年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ・賞与なし）の場合、年間の手取りが660万円（55万円×12か月）以上になる最小の年収は、40歳未満で898万円、40歳以上で906万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>本記事の「手取り55万円」は、年間の手取りを12で割った金額です。</strong>毎月の給与明細の手取り額とは一致しません。住民税は6月から翌年5月の12回に分けて天引きされ、所得税は毎月の源泉徴収と年末調整で精算されるため、給与明細の手取りは月によって異なります</li>
              <li>・年収898万円（40歳未満）の手取りは660万2,008円です。差し引かれる額は社会保険料121.2万円、所得税62.5万円、住民税54.1万円です</li>
              <li>・年収898万円では、給与所得控除が上限の195万円、厚生年金の標準報酬月額が上限の65万円に達し、所得税の基礎控除は62万円、所得税の税率は20％の区分です</li>
              <li>・賞与がある場合、月給の部分で手取り55万円の水準を保つと年収はさらに高くなります。月給74万8,333円＋賞与74万8,000円×2回の例では年収約1,048万円です</li>
              <li>・厚生年金の上限が2029年9月に75万円まで引き上げられると、必要な年収（40歳未満）は909万円に上がります（他の料率・税制を据え置いた場合の当サイト算出）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職で希望年収を伝える際、生活に必要な金額は「月の手取り」で考える方が多い一方、求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれています。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、月の手取り55万円から必要な年収を当サイトで逆算しました。逆算には、年収を1万円ずつ上げて手取りを計算し、目標に届いた最小の年収を求める方法を使っています。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          計算の方法と前提条件は、<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link>の記事と同じです。年収900万円前後では、給与所得控除と厚生年金保険料が上限に達するなど、手取り40万円の水準とは計算の仕組みが一部異なるため、その扱いは<Link href="/knowledge/take-home-900man/" className="text-blue-600 hover:underline">年収900万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>の記事にそろえています。
        </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険の保険料",
            "厚生労働省 厚生年金等の標準報酬月額の上限の段階的引上げ・令和8年度の雇用保険料率",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「月の手取り55万円」の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「月の手取り55万円」には、次の2つの考え方があります。本記事の計算は①によっています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>考え方</th>
                  <th className={th}>内容</th>
                  <th className={th}>本記事での扱い</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>① 年間手取り÷12＝55万円</td><td className={td}>1年間の額面から社会保険料・所得税・住民税の年額を差し引いた手取りが660万円</td><td className={td}>本記事の計算はこの定義です</td></tr>
                <tr><td className={td}>② 毎月の給与明細の手取り＝55万円</td><td className={td}>毎月の支給額から、社会保険料、源泉徴収された所得税、特別徴収の住民税を差し引いた振込額</td><td className={td}>月ごとに金額が変わるため、計算していません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            ②が月ごとに変わる理由は2つあります。1つ目は、住民税が前年の所得をもとに決まり、6月から翌年5月までの12回に分けて天引きされることです。転職や昇給の直後は、前年の所得で計算された住民税が引かれます。2つ目は、毎月の所得税が国税庁の源泉徴収税額表による概算で、年末調整で年税額との差が精算されることです。12月（または年明け）の給与で還付や追加徴収があると、その月の手取りは大きく変わります。同じ年収が続く場合、①は②の1年間の平均に近い金額になります。額面の月収から②を計算した例は、<Link href="/knowledge/net-monthly-75man/" className="text-blue-600 hover:underline">月収75万円の手取り</Link>でご紹介しています。
          </p>
        </section>

        <section id="conditions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算の前提条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            必要な年収は、住んでいる地域、加入している健康保険、年齢、家族構成、賞与の配分によって変わります。本記事では次の条件で計算しています。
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
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：年収÷12を毎月支給（12か月目で端数を調整し、合計を年収に一致させています）<br />賞与ありの例（別節）：月給74万8,333円×12か月＋賞与74万8,000円×2回</td></tr>
                <tr><td className={td}>逆算の方法</td><td className={td}>年収を1万円刻みで上げ、年間手取りが「月の手取り×12」以上になる最小の年収を求めました（手取り55万円は千円刻みの値も計算しています）</td></tr>
                <tr><td className={td}>適用する料率・税制</td><td className={td}>社会保険料：令和8年度（2026年4月〜2027年3月）の料率が12か月続くものとして計算<br />所得税：令和8年分（2026年1〜12月の所得）<br />住民税：2026年の所得に対して課される令和9年度分</td></tr>
                <tr><td className={td}>控除</td><td className={td}>社会保険料控除と基礎控除のみ（iDeCo・生命保険料控除・ふるさと納税・医療費控除などはなし）</td></tr>
                <tr><td className={td}>勤務先の業種</td><td className={td}>雇用保険の「一般の事業」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前提条件は当サイトが設定したものです。通勤手当など非課税の手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            住民税は前年の所得に対して課されます。本記事では、2026年の年収に対応する住民税（令和9年度分）を計算し、同じ年収が続いた場合の1年分の手取りとして示しています。2026年1〜3月分の社会保険料には令和7年度の料率（雇用保険は1,000分の5.5）が適用され、子ども・子育て支援金は4月分からの徴収のため、2026年中に実際に差し引かれる額とは少し異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            給与収入が850万円を超えるため、23歳未満の扶養親族がいる場合などは「所得金額調整控除」の対象になります（国税庁 No.1411）。控除額は（給与収入－850万円）×10％で、年収898万円では4万8,000円です。本記事の前提（独身・扶養なし・本人は障害者に該当しない）では対象外のため、計算に含めていません。
          </p>
        </section>

        <section id="rates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使った料率と税制（2026年12月時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも2026年12月28日に公式サイトで確認した値です。社会保険料は労使折半のため、従業員が負担するのは料率の半分です。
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
                <tr><td className={td}>標準報酬月額（本記事で使う等級）</td><td className={td}>健康保険：報酬月額73万円以上77万円未満が75万円（38等級）<br />厚生年金：報酬月額63万5,000円以上が65万円（32等級・上限）</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）・日本年金機構</td></tr>
                <tr><td className={td}>標準賞与額</td><td className={td}>賞与額の1,000円未満を切り捨てた額。厚生年金は支給1回につき150万円、健康保険は年度の累計573万円が上限</td><td className={td}>日本年金機構</td></tr>
                <tr><td className={td}>厚生年金の標準報酬月額の上限の引上げ</td><td className={td}>65万円から、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円</td><td className={td}>厚生労働省</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除（令和8年分）</td><td className={td}>給与収入660万円超850万円以下：収入金額×10％＋110万円、850万円超：195万円（上限）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円超655万円以下：67万円、655万円超2,350万円以下：62万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得330万円から694万9,000円まで：20％（控除額42万7,500円）、695万円から899万9,000円まで：23％（控除額63万6,000円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>最高43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合、算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。給与所得控除と基礎控除の令和8年分の金額は令和8年12月1日に施行され、令和8年分と令和9年分に適用されます（国税庁 No.1410・No.1199）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取り月45万〜65万円に必要な年収（早見表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、月の手取り（年間手取り÷12）45万円から65万円まで5万円刻みで、必要な年収を逆算しました。年収は1万円単位の最小額、手取りはその年収での年間手取り（単位：円）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>月の手取り（年間手取り）</th>
                  <th className={thr}>必要な年収 40歳未満</th>
                  <th className={thr}>年間手取り 40歳未満</th>
                  <th className={thr}>必要な年収 40歳以上</th>
                  <th className={thr}>年間手取り 40歳以上</th>
                </tr>
              </thead>
              <tbody>
                {ladderRows.map((r) => (
                  <tr key={r.take} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.take}</td>
                    <td className={tdr}>{r.u40}</td>
                    <td className={tdr}>{r.u40take}</td>
                    <td className={tdr}>{r.o40}</td>
                    <td className={tdr}>{r.o40take}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月28日、Pythonで計算）。賞与なし・東京都・独身・協会けんぽ加入の場合です。手取り45万円・50万円の値は、<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link>の記事の早見表と一致しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、月の手取りを5万円（年60万円）増やすために必要な年収の増加は、45万円→50万円で95万円、50万円→55万円で90万円、55万円→60万円で92万円、60万円→65万円で89万円でした。この範囲では、所得税の課税所得がいずれも20％の区分（330万円から694万9,000円まで）にあり、年収約762万円（月63万5,000円）以上では厚生年金保険料も上限で一定となるため、増加幅は89万〜95万円に収まっています。50万円→55万円の区間には、給与所得控除が上限の195万円に達し、所得税の基礎控除が67万円から62万円に下がる年収850万円が含まれます。年収から手取りを求めた結果は、<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円</Link>・<Link href="/knowledge/take-home-900man/" className="text-blue-600 hover:underline">年収900万円</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円</Link>のページもあわせてご覧ください。
          </p>
        </section>

        <section id="breakdown" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収898万円の内訳</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収898万円（40歳未満・40歳以上）と、40歳以上で手取り660万円に届く最小の年収906万円について、社会保険料、所得税、住民税を順に計算した結果です（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>898万円 40歳未満</th>
                  <th className={thr}>898万円 40歳以上</th>
                  <th className={thr}>906万円 40歳以上</th>
                </tr>
              </thead>
              <tbody>
                {breakdownRows.map((r) => (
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月28日、Pythonで計算）。月の給与は年収÷12で、12か月目で端数を調整しています。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            年収898万円・40歳未満の計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月74万8,333円を標準報酬月額の等級表に当てはめると、健康保険は「73万円以上77万円未満」の75万円です。厚生年金は63万5,000円以上のため、上限の65万円です。</li>
            <li>健康保険の75万円に健康保険料率9.85％と子ども・子育て支援金率0.23％の半分を掛けて月3万6,937円・862円、厚生年金の65万円に18.3％の半分を掛けて月5万9,475円となります。12か月分で年116万7,288円です。</li>
            <li>雇用保険料は実際の支給額に1,000分の5を掛け、年4万4,904円です。社会保険料の合計は121万2,192円です。</li>
            <li>年収898万円は850万円を超えるため、給与所得控除は上限の195万円で、給与所得は703万円です。</li>
            <li>給与所得（合計所得金額）が655万円を超えるため、所得税の基礎控除は62万円です。給与所得から社会保険料と基礎控除を引いた課税所得は519万7,000円です。</li>
            <li>所得税は20％の区分（控除額42万7,500円）で61万1,900円となり、復興特別所得税2.1％を加えて100円未満を切り捨て、62万4,700円です。</li>
            <li>住民税の課税所得は、基礎控除43万円を引いて538万7,000円です。区民税6％・都民税4％からそれぞれ調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えて54万1,100円です。</li>
            <li>898万円から社会保険料・所得税・住民税の合計237万7,992円を引いた手取りは660万2,008円で、660万円を2,008円上回ります。897万円では659万5,068円で、660万円に届きません。千円刻みで計算すると、660万円に届く最小の年収は897万8,000円（手取り660万520円）です。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            毎月の給与から天引きされる社会保険料は、40歳未満で月10万1,016円（健康保険3万6,937円、子ども・子育て支援金862円、厚生年金5万9,475円、雇用保険3,742円）です。住民税54万1,100円を12回に分けると月あたり約4万5,100円です。所得税は源泉徴収税額表による毎月の額と年末調整で精算されるため、本記事では月ごとの額を計算していません。
          </p>
        </section>

        <section id="rules" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収898万円に当てはまる上限と税率の区分</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取り55万円に必要な年収898万〜906万円は、手取り40万円の水準（年収617万〜627万円）とは、次の点で計算の仕組みが異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規定</th>
                  <th className={th}>公式の記載</th>
                  <th className={th}>年収898万円での当てはまり方</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得控除の上限</td><td className={td}>国税庁 No.1410：給与等の収入金額8,500,001円以上は1,950,000円（上限）</td><td className={td}>上限に達しており、給与所得は898万円－195万円＝703万円です。年収が増えた分は、そのまま給与所得に加わります</td></tr>
                <tr><td className={td}>所得税の基礎控除</td><td className={td}>国税庁 No.1199：令和8年分は合計所得金額655万円超2,350万円以下で62万円</td><td className={td}>合計所得金額703万円のため62万円です。手取り40万円の水準（給与所得489万円以下）の104万円より42万円少なくなります</td></tr>
                <tr><td className={td}>厚生年金の標準報酬月額の上限</td><td className={td}>日本年金機構：1等級（8万8千円）から32等級（65万円）まで</td><td className={td}>月74万8,333円のうち65万円を超える部分には厚生年金保険料がかからず、従業員負担は月5万9,475円で一定です。健康保険は75万円で計算します</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>国税庁 No.2260：課税所得330万円から694万9,000円までは20％、695万円から899万9,000円までは23％</td><td className={td}>課税所得519万7,000円で20％の区分です。早見表の手取り65万円（年収1,079万円、課税所得692万円）まで20％の区分にとどまります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトが各出典の該当箇所を整理したものです。給与収入だけの場合、合計所得金額は給与所得と同じ額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ前提で課税所得が23％の区分に入るのは年収約1,083万円（40歳以上は約1,095万円）からで、その計算は<Link href="/knowledge/take-home-900man/" className="text-blue-600 hover:underline">年収900万円の手取り</Link>の記事でご説明しています。年収898万円の前後では、年収が1万円増えるごとに、所得税（復興特別所得税を含めて20.42％）と住民税10％が、社会保険料を差し引いた後の増加分にほぼそのままかかります。当サイトの計算では、年収898万円から906万円までの区間（40歳以上）で、年収1万円の増加に対する手取りの増加は平均約6,900円でした。
          </p>
        </section>

        <section id="grade" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収898万円以上で手取り660万円を下回る年収はありません</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円</Link>の場合は、必要な年収のすぐ上に標準報酬月額の等級の境目があり、年収を1万円上げると手取りが目標を下回る区間がありました。手取り55万円の場合、年収898万円（月74万8,333円）が入る健康保険の75万円の等級は、年収876万円から923万円まで（月73万円以上77万円未満）続きます。厚生年金はすでに上限のため、等級の変化はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが年収898万円から1,100万円までを1万円刻みで計算したところ、年間手取りが660万円を下回る年収はありませんでした（40歳以上は906万円から1,100万円までで同じ結果です）。一方、次の年収では健康保険の等級が上がり、1万円少ない年収より手取りが減りました（40歳未満、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年収</th>
                  <th className={thr}>月の給与</th>
                  <th className={thr}>標準報酬月額（健康保険）</th>
                  <th className={thr}>1万円少ない年収との手取りの差</th>
                  <th className={thr}>手取り（年間）</th>
                </tr>
              </thead>
              <tbody>
                {dropRows.map((r) => (
                  <tr key={r.gross}>
                    <td className={td}>{r.gross}</td>
                    <td className={tdr}>{r.monthly}</td>
                    <td className={tdr}>{r.std}</td>
                    <td className={tdr}>{r.diff}</td>
                    <td className={tdr}>{r.take}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。40歳未満・賞与なし。40歳以上でも同じ4つの年収で手取りが減り、その差は1万2,828円〜1万7,560円でした。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            いずれの年収でも手取りは660万円を上回っていますが、たとえば年収923万円と924万円では、924万円のほうが手取りが年1万40円少なくなります。なお、標準報酬月額は原則として4〜6月の報酬の平均で決まるため、残業代などで4〜6月の給与が多いと、年収が同じでも等級が上がることがあります。
          </p>
        </section>

        <section id="age40" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">40歳以上で必要な年収が8万円高くなる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳から64歳までの人は、健康保険料に介護保険料が加わります。協会けんぽ東京支部の介護保険料率は1.62％で、従業員の負担はその半分の0.81％です。当サイトの計算では、40歳以上の必要年収は40歳未満より8万円高い906万円になりました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2">
            <li><strong>介護保険料の負担：</strong>年収898万円（健康保険の標準報酬月額75万円）では、介護保険料が月6,075円、年7万2,900円加わります。社会保険料控除によって所得税が1万4,900円、住民税が7,300円減りますが、手取りは655万1,308円となり、660万円に4万8,692円届きません。</li>
            <li><strong>不足分を補う年収：</strong>年収を1万円上げるごとに手取りは約6,900円増え、905万円では659万9,660円（660万円まで340円）、906万円で660万6,612円となります。906万円（月75万5,000円）でも健康保険の標準報酬月額は75万円のままで、等級は上がりません。千円刻みで計算すると、最小の年収は905万1,000円（手取り660万260円）です。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            早見表のとおり、40歳以上の必要年収は40歳未満より、手取り45万・50万円で6万円、55万・60万円で8万円、65万円で13万円高くなりました。手取り65万円で差が広がるのは、40歳以上の必要年収（1,092万円）が健康保険の標準報酬月額93万円の等級（年収1,086万円から）に入るためです。年齢による差の大きさは、目標とする手取り額によって変わります。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与がある場合の例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間手取り÷12で考える場合、賞与の有無にかかわらず年間手取り660万円が目安になります。一方、「毎月の給与で手取り55万円程度を受け取り、それとは別に賞与も受け取る」と考える場合は、必要な年収がさらに高くなります。例として、月給を賞与なしで年収898万円の場合と同じ74万8,333円とし、賞与を年2回、各74万8,000円（月給のおよそ1か月分）受け取る場合を計算しました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>賞与なし（898万円）40歳未満</th>
                  <th className={thr}>賞与あり 40歳未満</th>
                  <th className={thr}>賞与あり 40歳以上</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>月給×12か月</td><td className={tdr}>8,980,000</td><td className={tdr}>8,979,996</td><td className={tdr}>8,979,996</td></tr>
                <tr><td className={td}>賞与</td><td className={tdr}>0</td><td className={tdr}>1,496,000</td><td className={tdr}>1,496,000</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>年収（額面）</td><td className={tdr}>8,980,000</td><td className={tdr}>10,475,996</td><td className={tdr}>10,475,996</td></tr>
                <tr><td className={td}>厚生年金保険料</td><td className={tdr}>713,700</td><td className={tdr}>850,584</td><td className={tdr}>850,584</td></tr>
                <tr><td className={td}>社会保険料 合計</td><td className={tdr}>1,212,192</td><td className={tdr}>1,431,954</td><td className={tdr}>1,516,972</td></tr>
                <tr><td className={td}>所得税の課税所得</td><td className={tdr}>5,197,000</td><td className={tdr}>6,474,000</td><td className={tdr}>6,389,000</td></tr>
                <tr><td className={td}>所得税</td><td className={tdr}>624,700</td><td className={tdr}>885,500</td><td className={tdr}>868,100</td></tr>
                <tr><td className={td}>住民税</td><td className={tdr}>541,100</td><td className={tdr}>668,800</td><td className={tdr}>660,300</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>手取り（年間）</td><td className={tdr}>6,602,008</td><td className={tdr}>7,489,742</td><td className={tdr}>7,430,624</td></tr>
                <tr><td className={td}>手取りの月平均（年間÷12）</td><td className={tdr}>約550,200</td><td className={tdr}>約624,100</td><td className={tdr}>約619,200</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。賞与の金額は計算例として当サイトが設定したもので、平均的な支給額を示すものではありません。標準報酬月額は健康保険75万円・厚生年金65万円、賞与の社会保険料は1,000円未満を切り捨てた標準賞与額で計算しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            この例の年収は1,047万5,996円で、賞与なしの898万円より約150万円多くなります。月給の社会保険料は賞与なしの場合と同じですが、賞与にも社会保険料がかかり、年21万9,762円増えます。月給は厚生年金の上限65万円を超えていますが、賞与の上限は支給1回につき150万円のため、賞与74万8,000円の全額に厚生年金保険料がかかります（年13万6,884円）。所得税は年26万800円、住民税は年12万7,700円増え、課税所得は647万4,000円で20％の区分のままです。住民税は全額が毎月の給与から天引きされるため、12回に分けた月あたりの住民税は約4万5,100円から約5万5,700円に増えます。このため、月給が同じでも、賞与がある場合の毎月の給与の手取りは賞与なしの場合より少なくなります。求人票の年収に賞与が含まれる場合は、月給と賞与の内訳を確認したうえで手取りを見積もることをおすすめします。賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>でご紹介しています。
          </p>
        </section>

        <section id="cap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限引上げ後に必要な年収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省</a>によると、厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます。年収898万円（月74万8,333円）は3回の引上げすべての対象となるため、同じ手取りを得るのに必要な年収は上がります。上限以外の料率と税制を令和8年度のまま据え置き、各上限が12か月続いて住民税にも反映された場合を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時期</th>
                  <th className={th}>上限</th>
                  <th className={thr}>必要な年収 40歳未満</th>
                  <th className={thr}>必要な年収 40歳以上</th>
                  <th className={thr}>年収898万円の手取り（40歳未満）</th>
                  <th className={thr}>現在との差（年間）</th>
                </tr>
              </thead>
              <tbody>
                {capRows.map((r) => (
                  <tr key={r.cap} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.when}</td>
                    <td className={td}>{r.cap}</td>
                    <td className={tdr}>{r.u40}</td>
                    <td className={tdr}>{r.o40}</td>
                    <td className={tdr}>{r.take898}</td>
                    <td className={tdr}>{r.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（単位：円）。実際の保険料率・税制は今後変わる可能性があり、将来の手取りを示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            上限が75万円になると、年収898万円の厚生年金保険料は月5万9,475円から6万8,625円へ月9,150円増え、社会保険料控除による税の減少を差し引いても手取りは年7万6,600円減ります。厚生労働省も、月75万円以上の方の負担増を月9,100円（社会保険料控除を考慮すると月約6,100円）と示しています。手取り55万円に必要な年収は、40歳未満で909万円、40歳以上で917万円となり、現在よりそれぞれ11万円高くなります。一方、厚生年金の標準報酬月額が上がるため、将来の厚生年金の額の計算の基礎となる額も多くなります。月収ごとの影響は<Link href="/knowledge/net-monthly-75man/" className="text-blue-600 hover:underline">月収75万円の手取り</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額の等級は、協会けんぽ東京支部の令和8年度保険料額表のうち、本記事の計算に必要な範囲（報酬月額39万5,000円以上）を入力しています。まず、手取り40万円に必要な年収・年収900万円の手取り・月収75万円の手取りの各記事の値を再現できることを確かめてから、手取り55万円に必要な年収を計算しています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

# 協会けんぽ 令和8年度保険料額表（東京支部）の健康保険の等級（27〜50等級）
# (報酬月額の下限, 標準報酬月額)。厚生年金は報酬月額63.5万円以上が65万円（上限）
GRADES = [(395000, 410000), (425000, 440000), (455000, 470000),
          (485000, 500000), (515000, 530000), (545000, 560000), (575000, 590000),
          (605000, 620000), (635000, 650000), (665000, 680000), (695000, 710000),
          (730000, 750000), (770000, 790000), (810000, 830000), (855000, 880000),
          (905000, 930000), (955000, 980000), (1005000, 1030000), (1055000, 1090000),
          (1115000, 1150000), (1175000, 1210000), (1235000, 1270000), (1295000, 1330000),
          (1355000, 1390000)]

def std_health(monthly):
    return [s for lo, s in GRADES if monthly >= lo][-1]

def std_pension(monthly, cap=650000):
    return min(std_health(monthly), cap)

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def calc(pays, bonuses, age40, cap=650000):
    std = std_health(pays[0])
    std_p = std_pension(pays[0], cap)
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

    # 給与所得（令和8年分・所得税法28条3項・別表第五）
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

def label(age40):
    return "40歳以上" if age40 else "40歳未満"

def find(target, age40, step=10000, start=6000000, cap=650000):
    g = start
    while calc(even(g), [], age40, cap)[-1] < target * 12:
        g += step
    return g

# 1) 既存ページの値の再現（net-40man-annual-income・take-home-900man）
print("== 再現チェック")
expect = {(6170000, False): 4804148, (6270000, True): 4805668, (6160000, False): 4795496,
          (7130000, False): 5402908, (7190000, True): 5406160,
          (8080000, False): 6005732, (8140000, True): 6003036,
          (9000000, False): 6615812, (9000000, True): 6565112}
for (g, a), v in expect.items():
    r = calc(even(g), [], a)[-1]
    print(g, label(a), r, "一致" if r == v else f"不一致（既存ページ {v}）")
r = calc([562500] * 12, [1125000, 1125000], False)[-1]
print("900万円 賞与あり 40歳未満", r, "一致" if r == 6542264 else "不一致（既存ページ 6542264）")
# net-monthly-75man の厚生年金の上限引上げ後の年間手取り（年収900万円・40歳未満）
for cap, v in [(680000, 6592972), (710000, 6570032), (750000, 6539512)]:
    r = calc(even(9000000), [], False, cap)[-1]
    print("900万円 上限", cap, r, "一致" if r == v else f"不一致（既存ページ {v}）")

# 2) 年間手取りが「月の手取り×12」以上になる最小の年収を1万円刻みで探す
print("== 早見表（1万円刻み）")
for target in (450000, 500000, 550000, 600000, 650000):
    for age40 in (False, True):
        g = find(target, age40)
        r = calc(even(g), [], age40)
        print(target, label(age40), g, r[-1], "標準報酬", std_health(g // 12), std_pension(g // 12),
              "課税所得", r[8])

# 3) 手取り55万円：千円刻み
print("== 手取り55万円（千円刻み）")
for age40 in (False, True):
    g = find(550000, age40, step=1000, start=8900000)
    print(label(age40), g, calc(even(g), [], age40)[-1], "1,000円少ない年収", g - 1000,
          calc(even(g - 1000), [], age40)[-1])

# 4) 内訳
print("== 内訳")
for g, a in [(8970000, False), (8980000, False), (8980000, True), (9050000, True), (9060000, True)]:
    print(g, label(a), "月", g // 12, "標準報酬", std_health(g // 12), std_pension(g // 12), calc(even(g), [], a))

# 5) 逆転区間の確認：最小の年収から1,100万円まで1万円刻みで、目標を下回る年収があるか
print("== 逆転区間の確認（最小年収〜1,100万円）")
for age40 in (False, True):
    g0 = find(550000, age40)
    below = [g for g in range(g0, 11000001, 10000) if calc(even(g), [], age40)[-1] < 6600000]
    print(label(age40), "目標を下回る年収", below if below else "なし")
    drops = []
    for g in range(g0, 11000001, 10000):
        a, b = calc(even(g - 10000), [], age40)[-1], calc(even(g), [], age40)[-1]
        if b < a:
            drops.append((g, std_health(g // 12), b - a, b))
    print(label(age40), "1万円増で手取りが減る年収", drops)

# 6) 賞与ありの例：月給は898万円÷12と同じ74万8,333円、賞与74万8,000円×2回
print("== 賞与あり")
for age40 in (False, True):
    print("賞与あり", label(age40), calc([748333] * 12, [748000, 748000], age40))

# 7) 厚生年金の標準報酬月額の上限が68万・71万・75万円になった場合の必要年収（他は据え置き）
print("== 厚生年金の上限引上げ後（他の料率・税制は令和8年度のまま）")
for cap in (650000, 680000, 710000, 750000):
    for age40 in (False, True):
        g = find(550000, age40, cap=cap)
        r = calc(even(g), [], age40, cap)
        r898 = calc(even(8980000), [], age40, cap)
        print("上限", cap, label(age40), "必要年収", g, "手取り", r[-1], "厚生年金", r[3],
              "| 898万円の手取り", r898[-1])`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月28日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`== 再現チェック
6170000 40歳未満 4804148 一致
6270000 40歳以上 4805668 一致
6160000 40歳未満 4795496 一致
7130000 40歳未満 5402908 一致
7190000 40歳以上 5406160 一致
8080000 40歳未満 6005732 一致
8140000 40歳以上 6003036 一致
9000000 40歳未満 6615812 一致
9000000 40歳以上 6565112 一致
900万円 賞与あり 40歳未満 6542264 一致
900万円 上限 680000 6592972 一致
900万円 上限 710000 6570032 一致
900万円 上限 750000 6539512 一致
== 早見表（1万円刻み）
450000 40歳未満 7130000 5402908 標準報酬 590000 590000 課税所得 3606000
450000 40歳以上 7190000 5406160 標準報酬 590000 590000 課税所得 3603000
500000 40歳未満 8080000 6005732 標準報酬 680000 650000 課税所得 4336000
500000 40歳以上 8140000 6003036 標準報酬 680000 650000 課税所得 4324000
550000 40歳未満 8980000 6602008 標準報酬 750000 650000 課税所得 5197000
550000 40歳以上 9060000 6606612 標準報酬 750000 650000 課税所得 5204000
600000 40歳未満 9900000 7205328 標準報酬 830000 650000 課税所得 6064000
600000 40歳以上 9980000 7204556 標準報酬 830000 650000 課税所得 6063000
650000 40歳未満 10790000 7800124 標準報酬 880000 650000 課税所得 6920000
650000 40歳以上 10920000 7806452 標準報酬 930000 650000 課税所得 6928000
== 手取り55万円（千円刻み）
40歳未満 8978000 6600520 1,000円少ない年収 8977000 6599932
40歳以上 9051000 6600260 1,000円少ない年収 9050000 6599660
== 内訳
8970000 40歳未満 月 747500 標準報酬 750000 650000 [8970000, 443244, 10344, 713700, 44844, 1212132, 7020000, 620000, 5187000, 622700, 5377000, 540100, 6595068]
8980000 40歳未満 月 748333 標準報酬 750000 650000 [8980000, 443244, 10344, 713700, 44904, 1212192, 7030000, 620000, 5197000, 624700, 5387000, 541100, 6602008]
8980000 40歳以上 月 748333 標準報酬 750000 650000 [8980000, 516144, 10344, 713700, 44904, 1285092, 7030000, 620000, 5124000, 609800, 5314000, 533800, 6551308]
9050000 40歳以上 月 754166 標準報酬 750000 650000 [9050000, 516144, 10344, 713700, 45252, 1285440, 7100000, 620000, 5194000, 624100, 5384000, 540800, 6599660]
9060000 40歳以上 月 755000 標準報酬 750000 650000 [9060000, 516144, 10344, 713700, 45300, 1285488, 7110000, 620000, 5204000, 626100, 5394000, 541800, 6606612]
== 逆転区間の確認（最小年収〜1,100万円）
40歳未満 目標を下回る年収 なし
40歳未満 1万円増で手取りが減る年収 [(9240000, 790000, -10040, 6765020), (9720000, 830000, -10140, 7080528), (10260000, 880000, -13900, 7433476), (10860000, 930000, -13576, 7827448)]
40歳以上 目標を下回る年収 なし
40歳以上 1万円増で手取りが減る年収 [(9240000, 790000, -12828, 6711532), (9720000, 830000, -12828, 7024152), (10260000, 880000, -17560, 7373740), (10860000, 930000, -17536, 7764752)]
== 賞与あり
賞与あり 40歳未満 [10475996, 516922, 12064, 850584, 52384, 1431954, 8525996, 620000, 6474000, 885500, 6664000, 668800, 7489742]
賞与あり 40歳以上 [10475996, 601940, 12064, 850584, 52384, 1516972, 8525996, 620000, 6389000, 868100, 6579000, 660300, 7430624]
== 厚生年金の上限引上げ後（他の料率・税制は令和8年度のまま）
上限 650000 40歳未満 必要年収 8980000 手取り 6602008 厚生年金 713700 | 898万円の手取り 6602008
上限 650000 40歳以上 必要年収 9060000 手取り 6606612 厚生年金 713700 | 898万円の手取り 6551308
上限 680000 40歳未満 必要年収 9020000 手取り 6606776 厚生年金 746640 | 898万円の手取り 6579068
上限 680000 40歳以上 必要年収 9090000 手取り 6604428 厚生年金 746640 | 898万円の手取り 6528368
上限 710000 40歳未満 必要年収 9050000 手取り 6604580 厚生年金 779580 | 898万円の手取り 6556228
上限 710000 40歳以上 必要年収 9120000 手取り 6602232 厚生年金 779580 | 898万円の手取り 6505228
上限 750000 40歳未満 必要年収 9090000 手取り 6601668 厚生年金 823500 | 898万円の手取り 6525408
上限 750000 40歳以上 必要年収 9170000 手取り 6606260 厚生年金 823500 | 898万円の手取り 6474608`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">内訳の行の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取りです。逆転区間の確認の行は、年収、標準報酬月額（健康保険）、1万円少ない年収との手取りの差、手取りの順です。住民税の調整控除は、本記事の条件では最低額の2,500円（区民税1,500円・都民税1,000円）としています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必要な年収が変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は、手取り55万円に必要な年収が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>配偶者や子どもを扶養している場合：配偶者控除・扶養控除により所得税・住民税が減り、必要な年収は下がります。23歳未満の扶養親族がいる場合などは、所得金額調整控除（年収898万円で4万8,000円）の対象にもなります（国税庁 No.1411）</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。ただし、iDeCoの掛金は給与から差し引かれた後の手取りから拠出するため、使えるお金は掛金の分だけ減ります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>賞与の配分が異なる場合：月給が厚生年金の上限65万円を超えるかどうか、賞与にかかる厚生年金保険料の額によって、社会保険料が変わります</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後の給与明細の手取りは前職の年収で計算された住民税によって変わります。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>2027年9月以降：厚生年金の標準報酬月額の上限が段階的に引き上げられ、必要な年収が上がります（前の節をご覧ください）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>同じ方法で逆算した手取り：<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link></li>
            <li>年収別の手取り額：<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円</Link>・<Link href="/knowledge/take-home-900man/" className="text-blue-600 hover:underline">年収900万円</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円</Link>・<Link href="/knowledge/take-home-1100man/" className="text-blue-600 hover:underline">年収1100万円</Link>の手取り</li>
            <li>月収別の給与明細の手取り：<Link href="/knowledge/net-monthly-65man/" className="text-blue-600 hover:underline">月収65万円</Link>・<Link href="/knowledge/net-monthly-75man/" className="text-blue-600 hover:underline">月収75万円</Link>・<Link href="/knowledge/net-monthly-80man/" className="text-blue-600 hover:underline">月収80万円</Link>の手取り</li>
            <li>年収900万円台に届くためのスキル・役職：<Link href="/salary/900man/" className="text-blue-600 hover:underline">年収900万円のエンジニアに必要なスキル・役職・職種</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表」：<a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08/</a></li>
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険の保険料」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>日本年金機構「従業員に賞与を支給したときの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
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
              { name: "手取り40万円に必要な年収", href: "/knowledge/net-40man-annual-income/" },
              { name: "年収900万円の手取り", href: "/knowledge/take-home-900man/" },
              { name: "年収1000万円の手取り", href: "/knowledge/take-home-1000man/" },
              { name: "月収75万円の手取り", href: "/knowledge/net-monthly-75man/" },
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
