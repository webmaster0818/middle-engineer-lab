import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収65万円の手取りは約48万円｜年収780万円・標準報酬月額の境目を当サイトが計算【2026年】";
const DESCRIPTION =
  "額面の月収65万円（賞与なし・年収780万円）の手取りを、令和8年度の保険料率と令和9年分の源泉徴収税額表で当サイトが計算しました。独身・40歳未満は約48.2万円です。昇給しても手取りが減る月収の境目も示しています。";
const URL = "/knowledge/net-monthly-65man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "payslip", label: "給与明細のイメージ（40歳未満・扶養なし）" },
  { id: "result", label: "年齢・扶養別の手取り（月額・年額）" },
  { id: "grade", label: "昇給しても手取りが減る境目：月収63万5,000円と66万5,000円" },
  { id: "cap", label: "厚生年金の上限引上げは月収65万円に影響するか" },
  { id: "compare", label: "月収60万〜80万円との比較" },
  { id: "code", label: "計算に使ったプログラム（主要部分）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収65万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの40歳未満の会社員で、協会けんぽに加入し、賞与がない場合、住民税が差し引かれる月の手取りは約48.2万円（48万1,666円）です。住民税がかからない月は約51.8万円、40歳以上は約47.8万円になります（当サイト算出）。",
  },
  {
    q: "月収65万円は年収いくらですか？",
    a: "賞与がない場合は65万円×12か月で年収780万円です。年間の手取りは581万5,892円（40歳未満・扶養なし、手取り率74.6％）と計算しています。賞与がある場合は、同じ月収でも年収と手取りが変わります。",
  },
  {
    q: "月収65万円の社会保険料はいくらですか？",
    a: "協会けんぽ東京支部・40歳未満の場合、月9万5,484円です（健康保険料3万2,012円、子ども・子育て支援金747円、厚生年金保険料5万9,475円、雇用保険料3,250円）。40歳から64歳までの方は、介護保険料が加わり月10万749円です。",
  },
  {
    q: "手取り65万円にするには月収いくら必要ですか？",
    a: "「手取り65万円」は、額面の月収65万円とは別の金額です。当サイトの計算では、賞与なし・40歳未満・扶養なしの場合、月収90万円の手取りが65万529円で、手取り65万円には額面で約90万円の月収が必要です。",
  },
];

export default function NetMonthly65manPage() {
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
          { name: "月収65万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">月収65万円の手取りは約48万円｜年収780万円・標準報酬月額の境目を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収65万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの40歳未満の会社員（協会けんぽ加入・賞与なし）の場合、額面の月収65万円の手取りは、住民税が差し引かれる月の給与明細で約48.2万円（48万1,666円）、住民税がかからない月は約51.8万円（51万8,066円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料9万5,484円、所得税3万6,450円、住民税約3万6,400円で、合計約16万8,334円（月収の25.9％）です</li>
              <li>・40歳以上は介護保険料が加わり約47.8万円（47万8,016円）、収入のない配偶者がいる40歳未満の方は約49.1万円（49万886円）です</li>
              <li>・年収780万円としての年間の手取りは581万5,892円（手取り率74.6％）で、年末調整による還付の目安約3万5,900円を含みます</li>
              <li>・標準報酬月額は65万円で、現在の厚生年金の上限と同じ額です。2027年9月からの上限引上げの影響は、月収が66万5,000円以上になるまで受けません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            月収65万円は、厚生年金の標準報酬月額が上限の65万円に初めて達する等級（報酬月額63万5,000円以上66万5,000円未満）に入ります。そのため、月収63万円台から上がるときと、66万円台から上がるときで、保険料の増え方が異なります。本記事では、手取り額とあわせて、この等級の境目を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            料率と税額表は、協会けんぽ・厚生労働省・国税庁の資料を2026年12月16日に確認しました。計算方法は<Link href="/knowledge/net-monthly-60man/" className="text-blue-600 hover:underline">月収60万円の手取り</Link>・<Link href="/knowledge/net-monthly-80man/" className="text-blue-600 hover:underline">月収80万円の手取り</Link>と同じで、同じプログラムで計算した月収60万円・80万円の値は、両ページの値と一致しています。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 厚生年金等の標準報酬月額の上限の段階的引上げ・令和8年度の雇用保険料率",
            "国税庁 源泉徴収税額表（令和9年分）月額表",
            "所得税法・租税特別措置法・地方税法",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算の前提条件と料率</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">本記事の前提</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">月収65万円を毎月支給、賞与なし（年収780万円）。給与収入のみ</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％。標準報酬月額は65万円</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％。標準報酬月額は65万円（現在の上限）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉徴収</td><td className="border border-slate-200 px-3 py-2">令和9年分（2027年1月から）の月額表・甲欄。復興特別所得税を含む</td><td className="border border-slate-200 px-3 py-2">国税庁</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の年税額</td><td className="border border-slate-200 px-3 py-2">給与所得控除188万円、基礎控除67万円、社会保険料控除。該当する場合は配偶者控除38万円</td><td className="border border-slate-200 px-3 py-2">所得税法・租税特別措置法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。前年も同じ月収だった場合の年税額の12分の1</td><td className="border border-slate-200 px-3 py-2">地方税法・東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">健康保険組合の保険料率、住んでいる自治体、iDeCo・生命保険料控除・医療費控除などによって実際の金額は変わります。通勤手当は含めていません。</p>
        </section>

        <section id="payslip" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与明細のイメージ（40歳未満・扶養なし）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">金額（円）</th><th className="border border-slate-200 px-3 py-2 text-left">計算方法</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">支給</td><td className="border border-slate-200 px-3 py-2">基本給など（額面）</td><td className="border border-slate-200 px-3 py-2 text-right">650,000</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">健康保険料</td><td className="border border-slate-200 px-3 py-2 text-right">32,012</td><td className="border border-slate-200 px-3 py-2">65万円×9.85％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">747</td><td className="border border-slate-200 px-3 py-2">65万円×0.23％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2">65万円×18.3％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">3,250</td><td className="border border-slate-200 px-3 py-2">65万円×1,000分の5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">所得税（復興特別所得税を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">36,450</td><td className="border border-slate-200 px-3 py-2">令和9年分の月額表（55万4,000円以上55万7,000円未満）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">約36,400</td><td className="border border-slate-200 px-3 py-2">年43万6,800円÷12</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">差引支給額</td><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">481,666</td><td className="border border-slate-200 px-3 py-2">月収の74.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月16日、Pythonで計算）。社会保険料等控除後の金額は55万4,516円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月の所得税の12か月分は43万7,400円で、年税額の40万1,500円を3万5,900円上回ります。この差額が、年末調整で還付される額の目安です。生命保険料控除などがある方は、還付額がさらに増えます。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年齢・扶養別の手取り（月額・年額）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養0人</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 配偶者1人</th><th className="border border-slate-200 px-3 py-2 text-right">40歳以上 扶養0人</th><th className="border border-slate-200 px-3 py-2 text-right">40歳以上 配偶者1人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料（月）</td><td className="border border-slate-200 px-3 py-2 text-right">95,484</td><td className="border border-slate-200 px-3 py-2 text-right">95,484</td><td className="border border-slate-200 px-3 py-2 text-right">100,749</td><td className="border border-slate-200 px-3 py-2 text-right">100,749</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉所得税（令和9年分の表）</td><td className="border border-slate-200 px-3 py-2 text-right">36,450</td><td className="border border-slate-200 px-3 py-2 text-right">29,980</td><td className="border border-slate-200 px-3 py-2 text-right">35,360</td><td className="border border-slate-200 px-3 py-2 text-right">28,880</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約36,400</td><td className="border border-slate-200 px-3 py-2 text-right">約33,650</td><td className="border border-slate-200 px-3 py-2 text-right">約35,875</td><td className="border border-slate-200 px-3 py-2 text-right">約33,125</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">481,666</td><td className="border border-slate-200 px-3 py-2 text-right">490,886</td><td className="border border-slate-200 px-3 py-2 text-right">478,016</td><td className="border border-slate-200 px-3 py-2 text-right">487,246</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税なし</td><td className="border border-slate-200 px-3 py-2 text-right">518,066</td><td className="border border-slate-200 px-3 py-2 text-right">524,536</td><td className="border border-slate-200 px-3 py-2 text-right">513,891</td><td className="border border-slate-200 px-3 py-2 text-right">520,371</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得</td><td className="border border-slate-200 px-3 py-2 text-right">4,104,000</td><td className="border border-slate-200 px-3 py-2 text-right">3,724,000</td><td className="border border-slate-200 px-3 py-2 text-right">4,041,000</td><td className="border border-slate-200 px-3 py-2 text-right">3,661,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の年税額</td><td className="border border-slate-200 px-3 py-2 text-right">401,500</td><td className="border border-slate-200 px-3 py-2 text-right">323,900</td><td className="border border-slate-200 px-3 py-2 text-right">388,600</td><td className="border border-slate-200 px-3 py-2 text-right">311,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税の年額</td><td className="border border-slate-200 px-3 py-2 text-right">436,800</td><td className="border border-slate-200 px-3 py-2 text-right">403,800</td><td className="border border-slate-200 px-3 py-2 text-right">430,500</td><td className="border border-slate-200 px-3 py-2 text-right">397,500</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">5,815,892</td><td className="border border-slate-200 px-3 py-2 text-right">5,926,492</td><td className="border border-slate-200 px-3 py-2 text-right">5,771,912</td><td className="border border-slate-200 px-3 py-2 text-right">5,882,512</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率（年間）</td><td className="border border-slate-200 px-3 py-2 text-right">74.6％</td><td className="border border-slate-200 px-3 py-2 text-right">76.0％</td><td className="border border-slate-200 px-3 py-2 text-right">74.0％</td><td className="border border-slate-200 px-3 py-2 text-right">75.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。「配偶者1人」は収入のない70歳未満の配偶者です。住民税は、この1年間の所得に対して翌年度に課される額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳以上になると介護保険料が月5,265円加わりますが、社会保険料控除が増えて税金が減るため、給与明細の手取りの差は月3,650円になります。
          </p>
        </section>

        <section id="grade" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">昇給しても手取りが減る境目：月収63万5,000円と66万5,000円</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険と厚生年金の保険料は、月収そのものではなく、一定の幅で区切った標準報酬月額に料率をかけて計算します。等級が1つ上がる境目では、額面が1,000円増えても手取りが減ります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月収（額面）</th><th className="border border-slate-200 px-3 py-2 text-left">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料（月）</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">直前との差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">634,000</td><td className="border border-slate-200 px-3 py-2">62万円</td><td className="border border-slate-200 px-3 py-2 text-right">91,148</td><td className="border border-slate-200 px-3 py-2 text-right">473,080</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">635,000</td><td className="border border-slate-200 px-3 py-2">65万円</td><td className="border border-slate-200 px-3 py-2 text-right">95,409</td><td className="border border-slate-200 px-3 py-2 text-right">470,643</td><td className="border border-slate-200 px-3 py-2 text-right">−2,437</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">664,000</td><td className="border border-slate-200 px-3 py-2">65万円</td><td className="border border-slate-200 px-3 py-2 text-right">95,554</td><td className="border border-slate-200 px-3 py-2 text-right">492,136</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">665,000</td><td className="border border-slate-200 px-3 py-2">68万円（厚生年金は65万円）</td><td className="border border-slate-200 px-3 py-2 text-right">97,072</td><td className="border border-slate-200 px-3 py-2 text-right">491,676</td><td className="border border-slate-200 px-3 py-2 text-right">−460</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（40歳未満・扶養0人・住民税あり、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            63万5,000円の境目では、健康保険と厚生年金の両方の保険料が上がるため、手取りの減少が2,437円になります。66万5,000円の境目で上がるのは健康保険だけです。厚生年金は65万円が上限のため、減少は460円にとどまります。標準報酬月額は原則として4〜6月の報酬の平均で決まるため、1か月だけ境目を超えても直ちに変わるとは限りません。
          </p>
        </section>

        <section id="cap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限引上げは月収65万円に影響するか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省</a>によると、厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ引き上げられます。月収65万円の標準報酬月額は65万円のままのため、上限が上がっても厚生年金保険料は変わりません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            影響を受けるのは、月収66万5,000円以上の方です。たとえば月収70万円（40歳未満・扶養なし）の手取りは、現在の51万5,955円から、上限が68万円になると51万4,035円に、71万円になると51万2,107円になります（他の料率と税制を据え置いた当サイトの計算）。月収65万円から66万5,000円以上への昇給を予定している方は、2027年9月以降の保険料も確認してください。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収60万〜80万円との比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">月収60万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収65万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収70万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収75万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収80万円</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">年収（賞与なし）</td><td className="border border-slate-200 px-3 py-2 text-right">720万円</td><td className="border border-slate-200 px-3 py-2 text-right">780万円</td><td className="border border-slate-200 px-3 py-2 text-right">840万円</td><td className="border border-slate-200 px-3 py-2 text-right">900万円</td><td className="border border-slate-200 px-3 py-2 text-right">960万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料（月）</td><td className="border border-slate-200 px-3 py-2 text-right">86,720</td><td className="border border-slate-200 px-3 py-2 text-right">95,484</td><td className="border border-slate-200 px-3 py-2 text-right">98,758</td><td className="border border-slate-200 px-3 py-2 text-right">101,024</td><td className="border border-slate-200 px-3 py-2 text-right">103,290</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉所得税（令和9年分の表）</td><td className="border border-slate-200 px-3 py-2 text-right">29,480</td><td className="border border-slate-200 px-3 py-2 text-right">36,450</td><td className="border border-slate-200 px-3 py-2 text-right">44,720</td><td className="border border-slate-200 px-3 py-2 text-right">53,540</td><td className="border border-slate-200 px-3 py-2 text-right">62,360</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">451,025</td><td className="border border-slate-200 px-3 py-2 text-right">481,666</td><td className="border border-slate-200 px-3 py-2 text-right">515,955</td><td className="border border-slate-200 px-3 py-2 text-right">550,178</td><td className="border border-slate-200 px-3 py-2 text-right">584,308</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">5,453,360</td><td className="border border-slate-200 px-3 py-2 text-right">5,815,892</td><td className="border border-slate-200 px-3 py-2 text-right">6,224,504</td><td className="border border-slate-200 px-3 py-2 text-right">6,615,812</td><td className="border border-slate-200 px-3 py-2 text-right">7,014,220</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率（年間）</td><td className="border border-slate-200 px-3 py-2 text-right">75.7％</td><td className="border border-slate-200 px-3 py-2 text-right">74.6％</td><td className="border border-slate-200 px-3 py-2 text-right">74.1％</td><td className="border border-slate-200 px-3 py-2 text-right">73.5％</td><td className="border border-slate-200 px-3 py-2 text-right">73.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得（税率）</td><td className="border border-slate-200 px-3 py-2 text-right">366.9万円（20％）</td><td className="border border-slate-200 px-3 py-2 text-right">410.4万円（20％）</td><td className="border border-slate-200 px-3 py-2 text-right">460.4万円（20％）</td><td className="border border-slate-200 px-3 py-2 text-right">521.7万円（20％）</td><td className="border border-slate-200 px-3 py-2 text-right">579万円（20％）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（40歳未満・扶養0人、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収が60万円から65万円に増えると年間の手取りは36万2,532円増え、65万円から70万円では40万8,612円増えます。額面の増加はどちらも年60万円ですが、60万円から65万円の間には標準報酬月額が59万円から65万円まで上がる区間があり、社会保険料の増加が大きくなります。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラム（主要部分）</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR

def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

m, std = 650000, 650000                        # 月収・標準報酬月額（健康保険・厚生年金とも65万円）
soc = (half(D(std) * D("0.0985") / 2) + half(D(std) * D("0.0023") / 2)
       + half(D(std) * D("0.183") / 2) + half(D(m) * D("0.005")))
kyuyo = m * 12 - (1760000 + int((m * 12 - 6600000) * D("0.1")))  # 660万円超850万円以下
taxable = (kyuyo - soc * 12 - 670000) // 1000 * 1000
itax = int((int(taxable * D("0.20")) - 427500) * D("1.021")) // 100 * 100
r = (kyuyo - soc * 12 - 430000) // 1000 * 1000  # 住民税の課税所得
res = ((int(r * D("0.06")) - 1500) // 100 * 100
       + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
gensen = 36450                                  # 令和9年分 月額表（55万4,000円以上55万7,000円未満・扶養0人）
print(soc, m - soc, taxable, itax, res)
print(m * 12 - soc * 12 - itax - res, round(m - soc - gensen - D(res) / 12))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`95484 554516 4104000 401500 436800
5815892 481666`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトで2026年12月16日に Python 3 で実行しました。40歳未満・扶養0人の場合です。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>e-Gov 法令検索「所得税法」（第28条・第83条・第86条・第89条）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「租税特別措置法」（第41条の16の2）：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「地方税法」（第314条の2・第314条の6）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収60万円の手取り", href: "/knowledge/net-monthly-60man/" },
              { name: "月収80万円の手取り", href: "/knowledge/net-monthly-80man/" },
              { name: "月収90万円の手取り", href: "/knowledge/net-monthly-90man/" },
              { name: "年収750万円の手取り", href: "/knowledge/take-home-750man/" },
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
