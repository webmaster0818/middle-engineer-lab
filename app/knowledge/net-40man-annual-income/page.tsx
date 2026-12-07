import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "手取り40万円に必要な年収は617万円｜40歳以上は627万円・賞与ありの例も当サイトが逆算【2026年】";
const DESCRIPTION =
  "月の手取り40万円（年間手取り480万円）に必要な年収を、東京都・独身・協会けんぽ加入の条件で当サイトが逆算しました。40歳未満は617万円、40歳以上は627万円です。手取り30万〜50万円の早見表、617万円の内訳、賞与がある場合の例も掲載しています。";
const URL = "/knowledge/net-40man-annual-income/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「月の手取り40万円」の定義" },
  { id: "conditions", label: "計算の前提条件" },
  { id: "rates", label: "計算に使った料率と税制（2026年12月時点）" },
  { id: "table", label: "手取り月30万〜50万円に必要な年収（早見表）" },
  { id: "breakdown", label: "年収617万円の内訳" },
  { id: "grade", label: "年収618万〜621万円では手取り480万円に届きません" },
  { id: "age40", label: "40歳以上で必要な年収が約10万円高くなる理由" },
  { id: "bonus", label: "賞与がある場合の例" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "change", label: "必要な年収が変わる主な要因" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "手取り40万円に必要な年収はいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、賞与がなく給与収入だけの場合、当サイトの計算では、年間の手取りが480万円（40万円×12か月）以上になる最小の年収は、40歳未満で617万円（手取り480万4,148円）、40歳以上で627万円（手取り480万5,668円）でした。令和8年度の保険料率と令和8年分の所得税の規定を使った目安で、勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収617万円なら、毎月の給与明細の手取りが40万円になりますか？",
    a: "必ずしもそうはなりません。本記事の「手取り40万円」は、年間の手取りを12で割った金額です。毎月の給与からは、社会保険料のほか、源泉徴収税額表にもとづく所得税と、6月から翌年5月の12回に分けた住民税が差し引かれ、所得税は年末調整で精算されます。そのため、給与明細の手取り額は月によって異なり、年間手取り÷12とは一致しない月があります。",
  },
  {
    q: "年収が617万円より多ければ、手取り40万円に届きますか？",
    a: "40歳未満の場合、当サイトの計算では年収618万〜621万円の4つの金額（1万円刻み）で年間手取りが480万円を下回りました。月の給与が51万5,000円以上になると標準報酬月額が50万円から53万円に上がり、社会保険料が年5万1,120円増えるためです。年収622万円以上では、本記事で計算した範囲で480万円を上回っています。",
  },
  {
    q: "40歳以上だと必要な年収はどのくらい上がりますか？",
    a: "当サイトの計算では、40歳未満の617万円に対し、40歳以上は627万円で、10万円高くなりました。40歳から64歳までは介護保険料（協会けんぽ東京支部で1.62％、労使折半）が加わり、年収617万円では年4万8,600円の負担増となります。さらに、手取りの不足分を補うために年収を上げると、月の給与が標準報酬月額53万円の等級に入り、社会保険料が年5万4,036円増えるため、627万円まで必要になります。",
  },
  {
    q: "賞与がある場合、必要な年収は変わりますか？",
    a: "年間の手取り÷12で考える場合、賞与の有無にかかわらず年間手取り480万円が目安になります。一方、毎月の給与を賞与なしで617万円の場合と同じ月51万4,166円とし、賞与51万4,000円を年2回受け取る例では、年収は719万7,992円（約720万円）、年間手取りは545万7,228円（40歳未満）となりました。月給の部分で手取り40万円の水準を保ったまま賞与を受け取る場合、年収は約103万円多く必要になります（当サイト算出）。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（net40.py の実行結果）。賞与なし・年収÷12を毎月支給
const ladderRows: { take: string; u40: string; u40take: string; o40: string; o40take: string; strong?: boolean }[] = [
  { take: "30万円（年360万円）", u40: "456万円", u40take: "3,600,536", o40: "460万円", o40take: "3,604,296" },
  { take: "35万円（年420万円）", u40: "535万円", u40take: "4,201,620", o40: "539万円", o40take: "4,200,848" },
  { take: "40万円（年480万円）", u40: "617万円", u40take: "4,804,148", o40: "627万円", o40take: "4,805,668", strong: true },
  { take: "45万円（年540万円）", u40: "713万円", u40take: "5,402,908", o40: "719万円", o40take: "5,406,160" },
  { take: "50万円（年600万円）", u40: "808万円", u40take: "6,005,732", o40: "814万円", o40take: "6,003,036" },
];

// 列：617万円 40歳未満／617万円 40歳以上／627万円 40歳以上
const breakdownRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "年収（額面）", v: ["6,170,000", "6,170,000", "6,270,000"] },
  { label: "月の給与（年収÷12）", v: ["514,166", "514,166", "522,500"] },
  { label: "標準報酬月額", v: ["500,000", "500,000", "530,000"] },
  { label: "健康保険料（40歳以上は介護保険料を含む）", v: ["295,500", "344,100", "364,740"] },
  { label: "子ども・子育て支援金", v: ["6,900", "6,900", "7,308"] },
  { label: "厚生年金保険料", v: ["549,000", "549,000", "581,940"] },
  { label: "雇用保険料", v: ["30,852", "30,852", "31,344"] },
  { label: "社会保険料 合計", v: ["882,252", "930,852", "985,332"], strong: true },
  { label: "給与所得", v: ["4,494,400", "4,494,400", "4,574,400"] },
  { label: "所得税の課税所得（基礎控除104万円）", v: ["2,572,000", "2,523,000", "2,549,000"] },
  { label: "所得税（復興特別所得税を含む）", v: ["163,000", "158,000", "160,700"], strong: true },
  { label: "住民税の課税所得（基礎控除43万円）", v: ["3,182,000", "3,133,000", "3,159,000"] },
  { label: "住民税（均等割・森林環境税を含む）", v: ["320,600", "315,700", "318,300"], strong: true },
  { label: "差し引かれる額の合計", v: ["1,365,852", "1,404,552", "1,464,332"] },
  { label: "手取り（年間）", v: ["4,804,148", "4,765,448", "4,805,668"], strong: true },
  { label: "手取り率", v: ["77.9％", "77.2％", "76.6％"] },
  { label: "手取りの月平均（年間÷12）", v: ["約400,300", "約397,100", "約400,500"] },
];

export default function Net40manAnnualIncomePage() {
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
          { name: "手取り40万円に必要な年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          手取り40万円に必要な年収は617万円｜40歳以上は627万円・賞与ありの例も当サイトが逆算
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月の手取り40万円に必要な年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・給与収入のみ・賞与なし）の場合、年間の手取りが480万円（40万円×12か月）以上になる最小の年収は、40歳未満で617万円、40歳以上で627万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>本記事の「手取り40万円」は、年間の手取りを12で割った金額です。</strong>毎月の給与明細の手取り額とは一致しません。住民税は6月から翌年5月の12回に分けて天引きされ、所得税は毎月の源泉徴収と年末調整で精算されるため、給与明細の手取りは月によって異なります</li>
              <li>・年収617万円（40歳未満）の手取りは480万4,148円です。差し引かれる額は社会保険料88.2万円、所得税16.3万円、住民税32.1万円です</li>
              <li>・40歳未満では、年収618万〜621万円で手取りが480万円を下回ります。月の給与が51万5,000円以上になると標準報酬月額の等級が上がるためです</li>
              <li>・賞与がある場合、月給の部分で手取り40万円の水準を保つと年収はさらに高くなります。月給51万4,166円＋賞与51万4,000円×2回の例では年収約720万円です</li>
              <li>・協会けんぽ東京支部の令和8年度の料率、子ども・子育て支援金（0.23％）、令和8年分の所得税の基礎控除を反映した目安です。扶養・iDeCo・生命保険料控除などがあると金額は変わります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職で希望年収を伝える際、生活に必要な金額は「月の手取り」で考える方が多い一方、求人票の年収は額面（税金や社会保険料を差し引く前の金額）で書かれています。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁・総務省・東京都主税局が公表している2026年12月時点の料率と税制を使い、月の手取りから必要な年収を当サイトで逆算しました。逆算には、年収を1万円ずつ上げて手取りを計算し、目標に届いた最小の年収を求める方法を使っています。計算に使ったPythonのプログラムと実行結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          年収から手取りを求める計算は、<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>・<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>などの各ページで同じ前提条件によりご説明しています。本記事はその逆向きの計算に絞っています。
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「月の手取り40万円」の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「月の手取り40万円」には、次の2つの考え方があります。本記事の計算は①によっています。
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
                <tr><td className={td}>① 年間手取り÷12＝40万円</td><td className={td}>1年間の額面から社会保険料・所得税・住民税の年額を差し引いた手取りが480万円</td><td className={td}>本記事の計算はこの定義です</td></tr>
                <tr><td className={td}>② 毎月の給与明細の手取り＝40万円</td><td className={td}>毎月の支給額から、社会保険料、源泉徴収された所得税、特別徴収の住民税を差し引いた振込額</td><td className={td}>月ごとに金額が変わるため、計算していません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            ②が月ごとに変わる理由は2つあります。1つ目は、住民税が前年の所得をもとに決まり、6月から翌年5月までの12回に分けて天引きされることです。転職や昇給の直後は、前年の所得で計算された住民税が引かれます。2つ目は、毎月の所得税が国税庁の源泉徴収税額表による概算で、年末調整で年税額との差が精算されることです。12月（または年明け）の給与で還付や追加徴収があると、その月の手取りは大きく変わります。同じ年収が続く場合、①は②の1年間の平均に近い金額になります。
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
                <tr><td className={td}>家族構成</td><td className={td}>独身・扶養する家族なし</td></tr>
                <tr><td className={td}>年齢</td><td className={td}>40歳未満（介護保険料なし）と40〜64歳（介護保険料あり）の2通り</td></tr>
                <tr><td className={td}>賞与の配分</td><td className={td}>賞与なし：年収÷12を毎月支給（12か月目で端数を調整し、合計を年収に一致させています）<br />賞与ありの例（別節）：月給51万4,166円×12か月＋賞与51万4,000円×2回</td></tr>
                <tr><td className={td}>逆算の方法</td><td className={td}>年収を1万円刻みで上げ、年間手取りが「月の手取り×12」以上になる最小の年収を求めました</td></tr>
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
                <tr><td className={td}>標準報酬月額50万円・53万円の範囲</td><td className={td}>50万円：報酬月額48万5,000円以上51万5,000円未満<br />53万円：51万5,000円以上54万5,000円未満</td><td className={td}>協会けんぽ 令和8年度保険料額表（東京支部）</td></tr>
                <tr><td className={td}>雇用保険料率（一般の事業・労働者負担）</td><td className={td}>1,000分の5（令和7年度は1,000分の5.5）</td><td className={td}>厚生労働省 令和8年度の雇用保険料率</td></tr>
                <tr><td className={td}>給与所得控除</td><td className={td}>収入360万円超660万円以下：収入金額×20％＋44万円（660万円未満は所得税法別表第五により計算）<br />660万円超850万円以下：収入金額×10％＋110万円（令和8年分）</td><td className={td}>国税庁 No.1410</td></tr>
                <tr><td className={td}>所得税の基礎控除（令和8年分）</td><td className={td}>合計所得金額489万円以下：104万円、489万円超655万円以下：67万円、655万円超2,350万円以下：62万円</td><td className={td}>国税庁 No.1199</td></tr>
                <tr><td className={td}>所得税の税率</td><td className={td}>課税所得195万〜329.9万円：10％（控除額9万7,500円）、330万〜694.9万円：20％（控除額42万7,500円）など7段階</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>復興特別所得税</td><td className={td}>基準所得税額の2.1％</td><td className={td}>国税庁 No.2260</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>10％（都民税4％、区市町村民税6％）</td><td className={td}>東京都主税局・総務省</td></tr>
                <tr><td className={td}>住民税の基礎控除</td><td className={td}>最高43万円</td><td className={td}>総務省 個人住民税</td></tr>
                <tr><td className={td}>住民税の均等割と森林環境税</td><td className={td}>都民税1,000円＋区市町村民税3,000円、森林環境税（国税）1,000円をあわせて徴収</td><td className={td}>東京都主税局</td></tr>
                <tr><td className={td}>住民税の調整控除</td><td className={td}>合計課税所得金額200万円超の場合、算式による額（2,500円未満のときは2,500円）</td><td className={td}>東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。基礎控除の令和8年分の金額は令和8年12月1日に施行され、令和8年分と令和9年分に適用されます（国税庁 No.1199）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            被保険者負担分に1円未満の端数がある場合、給与から控除するときは50銭以下を切り捨て、50銭を超える場合は切り上げます（協会けんぽ 保険料額表の注記）。本記事の計算もこの方法によっています。子ども・子育て支援金は健康保険料とあわせて徴収されるため、当サイトでは社会保険料控除の対象として計算しています。
          </p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取り月30万〜50万円に必要な年収（早見表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ前提条件・同じプログラムで、月の手取り（年間手取り÷12）30万円から50万円まで5万円刻みで、必要な年収を逆算しました。年収は1万円単位の最小額、手取りはその年収での年間手取り（単位：円）です。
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月8日、Pythonで計算）。賞与なし・東京都・独身・協会けんぽ加入の場合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40歳未満の場合、月の手取りを5万円（年60万円）増やすために必要な年収の増加は、30万円→35万円で79万円、35万円→40万円で82万円、40万円→45万円で96万円、45万円→50万円で95万円でした。40万円から45万円の間で増加幅が大きくなるのは、給与所得が489万円を超えると所得税の基礎控除が104万円から67万円に下がり（年収では約665万6,000円が境目です）、所得税の税率も課税所得330万円以上で20％に上がるためです。手取り45万円・50万円に必要な年収の手取り額は、<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円</Link>・<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円</Link>のページの計算結果と合わせてご覧ください。
          </p>
        </section>

        <section id="breakdown" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収617万円の内訳</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収617万円（40歳未満・40歳以上）と、40歳以上で手取り480万円に届く最小の年収627万円について、社会保険料、所得税、住民税を順に計算した結果です（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>617万円 40歳未満</th>
                  <th className={thr}>617万円 40歳以上</th>
                  <th className={thr}>627万円 40歳以上</th>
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
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月8日、Pythonで計算）。月の給与は年収÷12で、12か月目で端数を調整しています。所得税は年税額で、毎月の源泉徴収額の合計とは一致しない場合があります（年末調整で精算されます）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            年収617万円・40歳未満の計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月51万4,166円を標準報酬月額の等級表に当てはめると、「48万5,000円以上51万5,000円未満」の50万円です。</li>
            <li>50万円に健康保険料率9.85％・子ども・子育て支援金率0.23％・厚生年金保険料率18.3％のそれぞれ半分を掛け、月2万4,625円・575円・4万5,750円となります。12か月分で年85万1,400円です。</li>
            <li>雇用保険料は実際の支給額に1,000分の5を掛け、年3万852円です。社会保険料の合計は88万2,252円です。</li>
            <li>年収617万円は660万円未満のため、4,000円未満を切り捨てた616万8,000円に80％を掛けて44万円を引き、給与所得449万4,400円を出します。</li>
            <li>給与所得は489万円以下のため、所得税の基礎控除は104万円です。給与所得から社会保険料と基礎控除を引いた課税所得は257万2,000円です。</li>
            <li>所得税は10％の区分（控除額9万7,500円）で15万9,700円となり、復興特別所得税2.1％を加えて100円未満を切り捨て、16万3,000円です。</li>
            <li>住民税の課税所得は、基礎控除43万円を引いて318万2,000円です。区民税6％・都民税4％からそれぞれ調整控除（1,500円・1,000円）を引いて100円未満を切り捨て、均等割と森林環境税の計5,000円を加えて32万600円です。</li>
            <li>617万円から社会保険料・所得税・住民税の合計136万5,852円を引いた手取りは480万4,148円で、480万円を4,148円上回ります。616万円では479万5,496円で、480万円に届きません。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            毎月の給与から天引きされる社会保険料は、40歳未満で月7万3,521円（健康保険2万4,625円、子ども・子育て支援金575円、厚生年金4万5,750円、雇用保険2,571円）です。住民税32万600円を12回に分けると月あたり約2万6,700円です。所得税は源泉徴収税額表による毎月の額と年末調整で精算されるため、本記事では月ごとの額を計算していません。
          </p>
        </section>

        <section id="grade" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収618万〜621万円では手取り480万円に届きません</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収617万円（月51万4,166円）は、標準報酬月額50万円の等級の上限（51万5,000円未満）の近くにあります。年収618万円では月の給与がちょうど51万5,000円となり、標準報酬月額が53万円に上がります。当サイトの計算では、40歳未満の年間手取りは次のように変わりました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年収</th>
                  <th className={thr}>標準報酬月額</th>
                  <th className={thr}>社会保険料</th>
                  <th className={thr}>手取り（年間）</th>
                  <th className={thr}>480万円との差</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>617万円</td><td className={tdr}>500,000</td><td className={tdr}>882,252</td><td className={tdr}>4,804,148</td><td className={tdr}>+4,148</td></tr>
                <tr><td className={td}>618万円</td><td className={tdr}>530,000</td><td className={tdr}>933,372</td><td className={tdr}>4,771,428</td><td className={tdr}>−28,572</td></tr>
                <tr><td className={td}>619万円</td><td className={tdr}>530,000</td><td className={tdr}>933,420</td><td className={tdr}>4,780,280</td><td className={tdr}>−19,720</td></tr>
                <tr><td className={td}>620万円</td><td className={tdr}>530,000</td><td className={tdr}>933,468</td><td className={tdr}>4,788,232</td><td className={tdr}>−11,768</td></tr>
                <tr><td className={td}>621万円</td><td className={tdr}>530,000</td><td className={tdr}>933,516</td><td className={tdr}>4,796,884</td><td className={tdr}>−3,116</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>622万円</td><td className={tdr}>530,000</td><td className={tdr}>933,576</td><td className={tdr}>4,804,824</td><td className={tdr}>+4,824</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。40歳未満・賞与なし。年収622万円以上は、本記事で計算した範囲（1万円刻み）ですべて480万円を上回っています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            年収617万円から618万円に1万円増えると、健康保険料・子ども・子育て支援金・厚生年金保険料が年5万1,072円増え、手取りは3万2,720円減ります。手取り40万円を目安に希望年収を考える場合、40歳未満でも617万円ちょうどではなく、等級が上がった後も480万円を確保できる622万円以上を目安にすると、昇給や手当で月の給与が少し増えても手取りが下回りにくくなります。なお、標準報酬月額は原則として4〜6月の報酬の平均で決まるため、残業代などで4〜6月の給与が多いと、年収が同じでも等級が上がることがあります。
          </p>
        </section>

        <section id="age40" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">40歳以上で必要な年収が約10万円高くなる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳から64歳までの人は、健康保険料に介護保険料が加わります。協会けんぽ東京支部の介護保険料率は1.62％で、従業員の負担はその半分の0.81％です。当サイトの計算では、次の2つの理由で、40歳以上の必要年収は40歳未満より10万円高い627万円になりました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2">
            <li><strong>介護保険料の負担：</strong>年収617万円（標準報酬月額50万円）では、介護保険料が月4,050円、年4万8,600円加わります。社会保険料控除によって所得税が5,000円、住民税が4,900円減りますが、手取りは476万5,448円となり、480万円に3万4,552円届きません。</li>
            <li><strong>等級の上昇：</strong>不足分を補うために年収を上げると、618万円で標準報酬月額が53万円に上がり、社会保険料（介護保険料を含む）が年5万4,036円増えます。等級が上がった後、年間手取りが再び480万円に届くのは627万円です。627万円での介護保険料は年5万1,516円です。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            早見表のとおり、手取り30万・35万・45万・50万円では40歳以上の必要年収は40歳未満より4万〜6万円高い水準でした。手取り40万円で差が10万円に広がったのは、上記の等級の境目が必要年収のすぐ上にあるためです。年齢による差の大きさは、目標とする手取り額によって変わります。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与がある場合の例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間手取り÷12で考える場合、賞与の有無にかかわらず年間手取り480万円が目安になります。一方、「毎月の給与で手取り40万円程度を受け取り、それとは別に賞与も受け取る」と考える場合は、必要な年収がさらに高くなります。例として、月給を賞与なしで年収617万円の場合と同じ51万4,166円とし、賞与を年2回、各51万4,000円（月給のおよそ1か月分）受け取る場合を計算しました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>賞与なし（617万円）40歳未満</th>
                  <th className={thr}>賞与あり 40歳未満</th>
                  <th className={thr}>賞与あり 40歳以上</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>月給×12か月</td><td className={tdr}>6,170,000</td><td className={tdr}>6,169,992</td><td className={tdr}>6,169,992</td></tr>
                <tr><td className={td}>賞与</td><td className={tdr}>0</td><td className={tdr}>1,028,000</td><td className={tdr}>1,028,000</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>年収（額面）</td><td className={tdr}>6,170,000</td><td className={tdr}>7,197,992</td><td className={tdr}>7,197,992</td></tr>
                <tr><td className={td}>社会保険料 合計</td><td className={tdr}>882,252</td><td className={tdr}>1,033,264</td><td className={tdr}>1,090,192</td></tr>
                <tr><td className={td}>所得税の基礎控除</td><td className={tdr}>1,040,000</td><td className={tdr}>670,000</td><td className={tdr}>670,000</td></tr>
                <tr><td className={td}>所得税</td><td className={tdr}>163,000</td><td className={tdr}>313,700</td><td className={tdr}>302,300</td></tr>
                <tr><td className={td}>住民税</td><td className={tdr}>320,600</td><td className={tdr}>393,800</td><td className={tdr}>388,200</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>手取り（年間）</td><td className={tdr}>4,804,148</td><td className={tdr}>5,457,228</td><td className={tdr}>5,417,300</td></tr>
                <tr><td className={td}>手取りの月平均（年間÷12）</td><td className={tdr}>約400,300</td><td className={tdr}>約454,800</td><td className={tdr}>約451,400</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出。賞与の金額は計算例として当サイトが設定したもので、平均的な支給額を示すものではありません。標準報酬月額はいずれも50万円、賞与の社会保険料は1,000円未満を切り捨てた標準賞与額で計算しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            この例の年収は719万7,992円で、賞与なしの617万円より約103万円多くなります。月給の社会保険料は賞与なしの場合と同じですが、年収が増えて給与所得が489万円を超えるため所得税の基礎控除が67万円に下がり、所得税は年15万700円、住民税は年7万3,200円増えます。住民税は全額が毎月の給与から天引きされるため、12回に分けた月あたりの住民税は約2万6,700円から約3万2,800円に増えます。このため、月給が同じでも、賞与がある場合の毎月の給与の手取りは賞与なしの場合より少なくなります。求人票の年収に賞与が含まれる場合は、月給と賞与の内訳を確認したうえで手取りを見積もることをおすすめします。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の表を次のPythonプログラム（Python 3、標準ライブラリのみ）で計算しています。標準報酬月額の等級は、協会けんぽ東京支部の令和8年度保険料額表のうち、本記事の計算に必要な範囲（報酬月額29万円以上）を入力しています。給与所得の計算は年収360万円超850万円以下の範囲に限っています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`from decimal import Decimal as D, ROUND_FLOOR

# 令和8年度 協会けんぽ東京支部・厚生年金・雇用保険（一般の事業）の料率
HEALTH, CARE, CHILD = D("0.0985"), D("0.0162"), D("0.0023")
PENSION, EMPLOY = D("0.183"), D("0.005")

# 標準報酬月額の等級（報酬月額の下限, 標準報酬月額）。協会けんぽ東京支部 令和8年度保険料額表の該当部分
GRADES = [(290000, 300000), (310000, 320000), (330000, 340000), (350000, 360000),
          (370000, 380000), (395000, 410000), (425000, 440000), (455000, 470000),
          (485000, 500000), (515000, 530000), (545000, 560000), (575000, 590000),
          (605000, 620000), (635000, 650000), (665000, 680000), (695000, 710000),
          (730000, 750000), (770000, 790000), (810000, 830000)]

def std_of(monthly):
    return [s for lo, s in GRADES if monthly >= lo][-1]

def half(x):  # 被保険者負担分の端数：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

def kyuyo_shotoku(gross):  # 令和8年分 給与所得（360万円超850万円以下の部分）
    if gross < 6600000:
        return int(gross // 4000 * 4000 * D("0.8")) - 440000
    return int(gross * D("0.9")) - 1100000

def calc(pays, bonuses, age40):
    std = std_of(pays[0])
    std_pension = min(std, 650000)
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
    kyuyo = kyuyo_shotoku(gross)
    kiso = 1040000 if kyuyo <= 4890000 else 670000 if kyuyo <= 6550000 else 620000
    taxable = max(0, (kyuyo - social - kiso) // 1000 * 1000)
    for upper, rate, sub in [(1949000, D("0.05"), 0), (3299000, D("0.10"), 97500),
                             (6949000, D("0.20"), 427500), (8999000, D("0.23"), 636000)]:
        if taxable <= upper:
            base = int(taxable * rate) - sub
            break
    income_tax = int(base * D("1.021")) // 100 * 100   # 復興特別所得税2.1%込み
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

# 年間手取りが「月の手取り×12」以上になる最小の年収を1万円刻みで探す
for target in (300000, 350000, 400000, 450000, 500000):
    for age40 in (False, True):
        for gross in range(4000000, 9000000, 10000):
            r = calc(even(gross), [], age40)
            if r[-1] >= target * 12:
                print(target, "40歳以上" if age40 else "40歳未満", gross, r[-1])
                break

# 年収617万円・618万円・627万円の内訳
for gross in (6170000, 6180000, 6270000):
    for age40 in (False, True):
        print(gross, "40歳以上" if age40 else "40歳未満", calc(even(gross), [], age40))

# 賞与ありの例：月給は617万円÷12と同じ51万4,166円、賞与51万4,000円×2回
for age40 in (False, True):
    print("賞与あり", "40歳以上" if age40 else "40歳未満", calc([514166] * 12, [514000, 514000], age40))`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月8日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`300000 40歳未満 4560000 3600536
300000 40歳以上 4600000 3604296
350000 40歳未満 5350000 4201620
350000 40歳以上 5390000 4200848
400000 40歳未満 6170000 4804148
400000 40歳以上 6270000 4805668
450000 40歳未満 7130000 5402908
450000 40歳以上 7190000 5406160
500000 40歳未満 8080000 6005732
500000 40歳以上 8140000 6003036
6170000 40歳未満 [6170000, 295500, 6900, 549000, 30852, 882252, 4494400, 1040000, 2572000, 163000, 3182000, 320600, 4804148]
6170000 40歳以上 [6170000, 344100, 6900, 549000, 30852, 930852, 4494400, 1040000, 2523000, 158000, 3133000, 315700, 4765448]
6180000 40歳未満 [6180000, 313224, 7308, 581940, 30900, 933372, 4504000, 1040000, 2530000, 158700, 3140000, 316500, 4771428]
6180000 40歳以上 [6180000, 364740, 7308, 581940, 30900, 984888, 4504000, 1040000, 2479000, 153500, 3089000, 311300, 4730312]
6270000 40歳未満 [6270000, 313224, 7308, 581940, 31344, 933816, 4574400, 1040000, 2600000, 165900, 3210000, 323500, 4846784]
6270000 40歳以上 [6270000, 364740, 7308, 581940, 31344, 985332, 4574400, 1040000, 2549000, 160700, 3159000, 318300, 4805668]
賞与あり 40歳未満 [7197992, 346128, 8082, 643062, 35992, 1033264, 5378192, 670000, 3674000, 313700, 3914000, 393800, 5457228]
賞与あり 40歳以上 [7197992, 403056, 8082, 643062, 35992, 1090192, 5378192, 670000, 3618000, 302300, 3858000, 388200, 5417300]`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">逆算の行は、月の手取り、年齢区分、必要な年収、そのときの年間手取りの順です。内訳の行の並びは、年収、健康保険料（介護含む）、子ども・子育て支援金、厚生年金保険料、雇用保険料、社会保険料合計、給与所得、所得税の基礎控除、所得税の課税所得、所得税、住民税の課税所得、住民税、手取りです。住民税の調整控除は、本記事の条件では合計課税所得金額から200万円を引いた額が人的控除額の差を上回るため、最低額の2,500円（区民税1,500円・都民税1,000円）としています。</p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必要な年収が変わる主な要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、前提条件にもとづく目安です。次のような場合は、手取り40万円に必要な年収が変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>勤務先が健康保険組合に加入している場合：保険料率は組合ごとに定められており、協会けんぽと異なります。給与明細や組合の公式サイトでご確認ください</li>
            <li>東京都以外の協会けんぽ支部の場合：健康保険料率は都道府県ごとに異なります</li>
            <li>配偶者や子どもを扶養している場合：配偶者控除・扶養控除により所得税・住民税が減り、必要な年収は下がります</li>
            <li>iDeCo・企業型DCの掛金、生命保険料控除、医療費控除がある場合：課税所得が減り、税額が下がります。ただし、iDeCoの掛金は給与から差し引かれた後の手取りから拠出するため、使えるお金は掛金の分だけ減ります。iDeCoの扱いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>をご覧ください</li>
            <li>転職した年：住民税は前年の所得にもとづくため、転職直後の給与明細の手取りは前職の年収で計算された住民税によって変わります。詳しくは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています</li>
            <li>残業代などで4〜6月の給与が多い場合：標準報酬月額の等級が上がり、社会保険料が増えることがあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            正確な手取り額は、勤務先の給与明細、源泉徴収票、住民税の決定通知書でご確認ください。内定先の条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>年収別の手取り額：<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円</Link>・<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円</Link>・<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円</Link>・<Link href="/knowledge/take-home-800man/" className="text-blue-600 hover:underline">年収800万円</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1,000万円</Link>の手取り</li>
            <li>年収600万円台に届くためのスキル・役職：<Link href="/salary/600man/" className="text-blue-600 hover:underline">年収600万円のエンジニアに必要なスキル・役職・職種</Link></li>
            <li>転職の年の住民税の徴収方法：<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link></li>
            <li>退職後の健康保険の選び方：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月8日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表」：<a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08</a></li>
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
              { name: "年収500万円の手取り", href: "/knowledge/take-home-500man/" },
              { name: "年収700万円の手取り", href: "/knowledge/take-home-700man/" },
              { name: "年収800万円の手取り", href: "/knowledge/take-home-800man/" },
              { name: "住民税と転職", href: "/knowledge/residence-tax/" },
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
