import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収90万円の手取りは約65万円｜年収1080万円の税率・配偶者控除の境目を当サイトが計算【2026年】";
const DESCRIPTION =
  "額面の月収90万円（賞与なし・年収1,080万円）の手取りを、令和8年度の保険料率と令和9年分の源泉徴収税額表で当サイトが計算しました。独身・40歳未満は約65.1万円です。税率23％と配偶者控除の境目も示しています。";
const URL = "/knowledge/net-monthly-90man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "payslip", label: "給与明細のイメージ（40歳未満・扶養なし）" },
  { id: "result", label: "年齢・扶養別の手取り（月額・年額）" },
  { id: "tax23", label: "境目1：所得税の税率が20％から23％になる月収" },
  { id: "spouse", label: "境目2：配偶者控除が減り始める年収1,095万円" },
  { id: "cap", label: "厚生年金の上限引上げによる手取りの変化" },
  { id: "compare", label: "月収80万〜100万円との比較" },
  { id: "code", label: "計算に使ったプログラム（主要部分）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収90万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの40歳未満の会社員で、協会けんぽに加入し、賞与がない場合、住民税が差し引かれる月の手取りは約65.1万円（65万529円）です。住民税がかからない月は約71.0万円、40歳以上は約64.6万円になります（当サイト算出）。",
  },
  {
    q: "月収90万円は年収いくらですか？",
    a: "賞与がない場合は90万円×12か月で年収1,080万円です。年間の手取りは780万6,976円（40歳未満・扶養なし、手取り率72.3％）と計算しています。賞与がある場合は、同じ月収でも年収と手取りが変わります。",
  },
  {
    q: "月収90万円の所得税の税率は何％ですか？",
    a: "40歳未満・扶養なしの前提では、課税所得は693万円で20％の区分です。当サイトの計算では、月収90万2,000円で課税所得が695万円を超え、超えた部分に23％の税率がかかります。実際には復興特別所得税2.1％が加わります。",
  },
  {
    q: "月収90万円で配偶者控除は受けられますか？",
    a: "給与収入だけの場合、月収90万円の給与所得は885万円で、所得税の配偶者控除38万円を満額受けられる範囲（900万円以下）です。年収が1,095万円を超えると控除額が減り始めるため、賞与や残業代がある方は年収の見込みを確認してください。",
  },
];

export default function NetMonthly90manPage() {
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
          { name: "月収90万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">月収90万円の手取りは約65万円｜年収1080万円の税率・配偶者控除の境目を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収90万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの40歳未満の会社員（協会けんぽ加入・賞与なし）の場合、額面の月収90万円の手取りは、住民税が差し引かれる月の給与明細で約65.1万円（65万529円）、住民税がかからない月は約71.0万円（71万71円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料10万8,327円、所得税8万1,602円、住民税約5万9,542円で、合計約24万9,471円（月収の27.7％）です</li>
              <li>・40歳以上は介護保険料が加わり約64.6万円（64万5,632円）、収入のない配偶者がいる40歳未満の方は約66.0万円（65万9,739円）です</li>
              <li>・年収1,080万円としての年間の手取りは780万6,976円（手取り率72.3％）で、12で割ると約65.1万円です</li>
              <li>・課税所得は693万円で、所得税の税率が20％から23％に上がる境目（695万円）の手前です。当サイトの計算では、月収90万2,000円で境目を超えます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            月収90万円（賞与なしで年収1,080万円）は、所得税の税率と配偶者控除の2つの境目のすぐ手前にある水準です。少しの昇給や残業代で境目を超えることがあるため、本記事では手取り額とあわせて、境目の位置を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            料率と税額表は、協会けんぽ・日本年金機構・厚生労働省・国税庁の資料を2026年12月15日に確認しました。前提と計算方法は<Link href="/knowledge/net-monthly-80man/" className="text-blue-600 hover:underline">月収80万円の手取り</Link>・<Link href="/knowledge/net-monthly-100man/" className="text-blue-600 hover:underline">月収100万円の手取り</Link>と同じで、本記事の月収90万円の値は、両ページの比較表の値と一致しています。
          </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "日本年金機構 厚生年金保険料額表",
            "厚生労働省 厚生年金等の標準報酬月額の上限の段階的引上げ・令和8年度の雇用保険料率",
            "国税庁 源泉徴収税額表（令和9年分）月額表・タックスアンサー No.1411",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">月収90万円を毎月支給、賞与なし（年収1,080万円）。給与収入のみ</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％。標準報酬月額は88万円（報酬月額85万5,000円以上90万5,000円未満）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％。標準報酬月額は上限の65万円</td><td className="border border-slate-200 px-3 py-2">日本年金機構・協会けんぽ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉徴収</td><td className="border border-slate-200 px-3 py-2">令和9年分（2027年1月から）の月額表・甲欄。復興特別所得税を含む</td><td className="border border-slate-200 px-3 py-2">国税庁</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の年税額</td><td className="border border-slate-200 px-3 py-2">給与所得控除195万円、基礎控除62万円、社会保険料控除。該当する場合は配偶者控除38万円</td><td className="border border-slate-200 px-3 py-2">所得税法・租税特別措置法</td></tr>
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
                <tr><td className="border border-slate-200 px-3 py-2">支給</td><td className="border border-slate-200 px-3 py-2">基本給など（額面）</td><td className="border border-slate-200 px-3 py-2 text-right">900,000</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">健康保険料</td><td className="border border-slate-200 px-3 py-2 text-right">43,340</td><td className="border border-slate-200 px-3 py-2">88万円×9.85％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">1,012</td><td className="border border-slate-200 px-3 py-2">88万円×0.23％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2">65万円（上限）×18.3％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">4,500</td><td className="border border-slate-200 px-3 py-2">90万円×1,000分の5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">所得税（復興特別所得税を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">81,602</td><td className="border border-slate-200 px-3 py-2">令和9年分の月額表の算式（79万円以上）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">控除</td><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">約59,542</td><td className="border border-slate-200 px-3 py-2">年71万4,500円÷12</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">差引支給額</td><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">650,529</td><td className="border border-slate-200 px-3 py-2">月収の72.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月15日、Pythonで計算）。社会保険料等控除後の金額は79万1,673円です。月額表の算式は、79万円の場合の税額8万1,210円に、79万円を超える金額の23.483％を加えます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間の税率は20％の区分にとどまりますが、毎月の源泉徴収では79万円を超える1,673円の部分に23％（復興特別所得税を含めて23.483％）の率が使われます。毎月の所得税の12か月分は97万9,224円、年税額は97万8,600円で、差は624円です。年末調整で戻る額は、各種控除がなければごくわずかです。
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
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料（月）</td><td className="border border-slate-200 px-3 py-2 text-right">108,327</td><td className="border border-slate-200 px-3 py-2 text-right">108,327</td><td className="border border-slate-200 px-3 py-2 text-right">115,455</td><td className="border border-slate-200 px-3 py-2 text-right">115,455</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉所得税（令和9年分の表）</td><td className="border border-slate-200 px-3 py-2 text-right">81,602</td><td className="border border-slate-200 px-3 py-2 text-right">75,142</td><td className="border border-slate-200 px-3 py-2 text-right">80,096</td><td className="border border-slate-200 px-3 py-2 text-right">73,636</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約59,542</td><td className="border border-slate-200 px-3 py-2 text-right">約56,792</td><td className="border border-slate-200 px-3 py-2 text-right">約58,817</td><td className="border border-slate-200 px-3 py-2 text-right">約56,067</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">650,529</td><td className="border border-slate-200 px-3 py-2 text-right">659,739</td><td className="border border-slate-200 px-3 py-2 text-right">645,632</td><td className="border border-slate-200 px-3 py-2 text-right">654,842</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税なし</td><td className="border border-slate-200 px-3 py-2 text-right">710,071</td><td className="border border-slate-200 px-3 py-2 text-right">716,531</td><td className="border border-slate-200 px-3 py-2 text-right">704,449</td><td className="border border-slate-200 px-3 py-2 text-right">710,909</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得</td><td className="border border-slate-200 px-3 py-2 text-right">6,930,000</td><td className="border border-slate-200 px-3 py-2 text-right">6,550,000</td><td className="border border-slate-200 px-3 py-2 text-right">6,844,000</td><td className="border border-slate-200 px-3 py-2 text-right">6,464,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の年税額</td><td className="border border-slate-200 px-3 py-2 text-right">978,600</td><td className="border border-slate-200 px-3 py-2 text-right">901,000</td><td className="border border-slate-200 px-3 py-2 text-right">961,000</td><td className="border border-slate-200 px-3 py-2 text-right">883,400</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税の年額</td><td className="border border-slate-200 px-3 py-2 text-right">714,500</td><td className="border border-slate-200 px-3 py-2 text-right">681,500</td><td className="border border-slate-200 px-3 py-2 text-right">705,800</td><td className="border border-slate-200 px-3 py-2 text-right">672,800</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">7,806,976</td><td className="border border-slate-200 px-3 py-2 text-right">7,917,576</td><td className="border border-slate-200 px-3 py-2 text-right">7,747,740</td><td className="border border-slate-200 px-3 py-2 text-right">7,858,340</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率（年間）</td><td className="border border-slate-200 px-3 py-2 text-right">72.3％</td><td className="border border-slate-200 px-3 py-2 text-right">73.3％</td><td className="border border-slate-200 px-3 py-2 text-right">71.7％</td><td className="border border-slate-200 px-3 py-2 text-right">72.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。「配偶者1人」は収入のない70歳未満の配偶者です。住民税は、この1年間の所得に対して翌年度に課される額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳以上になると介護保険料が月7,128円加わりますが、その分だけ社会保険料控除が増えて税金が減るため、給与明細の手取りの差は月4,897円になります。
          </p>
        </section>

        <section id="tax23" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">境目1：所得税の税率が20％から23％になる月収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の税率は、課税所得が695万円以上になると23％の区分に入ります。月収90万円（40歳未満・扶養なし）の課税所得は693万円です。月収を1,000円ずつ上げて計算したところ、月収90万2,000円（年収1,082万4,000円）で課税所得が695万3,000円となり、境目を超えました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            境目を超えても、23％がかかるのは695万円を超えた部分だけです。税率の区分が変わったことで手取りが急に減ることはありません。配偶者控除や扶養控除、iDeCoの掛金などがある方は課税所得が下がるため、境目になる月収はこれより高くなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">月収90万5,000円では健康保険の等級も変わる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収が90万5,000円になると、健康保険の標準報酬月額が88万円から93万円に上がります。当サイトの計算では、月収90万4,000円の給与明細の手取りは65万3,191円、90万5,000円は65万2,175円で、額面が1,000円増えても手取りは月1,016円少なくなります。標準報酬月額は原則として4〜6月の報酬の平均で決まるため、1か月だけ超えても直ちに変わるとは限りません。
          </p>
        </section>

        <section id="spouse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">境目2：配偶者控除が減り始める年収1,095万円</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者控除は、本人の合計所得金額が900万円以下であれば所得税で38万円です。900万円を超えると段階的に減り、1,000万円を超えると受けられません。月収90万円の給与所得は885万円（年収1,080万円－給与所得控除195万円）で、900万円まであと15万円です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与収入だけの場合、境目は年収1,095万円、賞与がなければ月収91万2,500円に当たります。決算賞与や残業代で年収が15万円を超えて増えると、配偶者控除の額が下がります。配偶者控除を受けている方は、年末に年収の見込みを確認してください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">23歳未満の扶養親族がいる場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与収入が850万円を超え、23歳未満の扶養親族がいる方などは、所得金額調整控除の対象です（<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">国税庁 No.1411</a>）。控除額は、給与収入（1,000万円を超える場合は1,000万円）から850万円を引いた額の10％で、月収90万円の場合は上限の15万円になります。16歳以上19歳未満の子ども1人を扶養する40歳未満の方では、所得税の年税額は87万400円となり、控除がない場合より3万600円少なくなります（当サイト算出）。年末調整で受けるには、所得金額調整控除申告書の提出が必要です。
          </p>
        </section>

        <section id="cap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限引上げによる手取りの変化</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省</a>によると、厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ引き上げられます。月収90万円の方は、いずれの段階でも上限に当たります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">上限</th><th className="border border-slate-200 px-3 py-2 text-right">厚生年金保険料（月）</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">現行との差（年）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">現行 65万円</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">650,529</td><td className="border border-slate-200 px-3 py-2 text-right">7,806,976</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2027年9月から 68万円</td><td className="border border-slate-200 px-3 py-2 text-right">62,220</td><td className="border border-slate-200 px-3 py-2 text-right">648,679</td><td className="border border-slate-200 px-3 py-2 text-right">7,784,236</td><td className="border border-slate-200 px-3 py-2 text-right">−22,740</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2028年9月から 71万円</td><td className="border border-slate-200 px-3 py-2 text-right">64,965</td><td className="border border-slate-200 px-3 py-2 text-right">646,770</td><td className="border border-slate-200 px-3 py-2 text-right">7,761,296</td><td className="border border-slate-200 px-3 py-2 text-right">−45,680</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2029年9月から 75万円</td><td className="border border-slate-200 px-3 py-2 text-right">68,625</td><td className="border border-slate-200 px-3 py-2 text-right">644,215</td><td className="border border-slate-200 px-3 py-2 text-right">7,730,676</td><td className="border border-slate-200 px-3 py-2 text-right">−76,300</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（40歳未満・扶養0人、単位：円）。上限以外の料率と税制は据え置いて計算した目安です。保険料が増える一方で、将来の年金額の計算の基礎になる額も増えます。</p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収80万〜100万円との比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">月収80万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収85万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収90万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収95万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収100万円</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">年収（賞与なし）</td><td className="border border-slate-200 px-3 py-2 text-right">960万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,020万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,080万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,140万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,200万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料（月）</td><td className="border border-slate-200 px-3 py-2 text-right">103,290</td><td className="border border-slate-200 px-3 py-2 text-right">105,556</td><td className="border border-slate-200 px-3 py-2 text-right">108,327</td><td className="border border-slate-200 px-3 py-2 text-right">111,096</td><td className="border border-slate-200 px-3 py-2 text-right">113,867</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉所得税（令和9年分の表）</td><td className="border border-slate-200 px-3 py-2 text-right">62,360</td><td className="border border-slate-200 px-3 py-2 text-right">71,907</td><td className="border border-slate-200 px-3 py-2 text-right">81,602</td><td className="border border-slate-200 px-3 py-2 text-right">92,694</td><td className="border border-slate-200 px-3 py-2 text-right">103,784</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">584,308</td><td className="border border-slate-200 px-3 py-2 text-right">617,729</td><td className="border border-slate-200 px-3 py-2 text-right">650,529</td><td className="border border-slate-200 px-3 py-2 text-right">681,960</td><td className="border border-slate-200 px-3 py-2 text-right">713,374</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">7,014,220</td><td className="border border-slate-200 px-3 py-2 text-right">7,412,828</td><td className="border border-slate-200 px-3 py-2 text-right">7,806,976</td><td className="border border-slate-200 px-3 py-2 text-right">8,184,948</td><td className="border border-slate-200 px-3 py-2 text-right">8,561,896</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率（年間）</td><td className="border border-slate-200 px-3 py-2 text-right">73.1％</td><td className="border border-slate-200 px-3 py-2 text-right">72.7％</td><td className="border border-slate-200 px-3 py-2 text-right">72.3％</td><td className="border border-slate-200 px-3 py-2 text-right">71.8％</td><td className="border border-slate-200 px-3 py-2 text-right">71.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得（税率）</td><td className="border border-slate-200 px-3 py-2 text-right">579万円（20％）</td><td className="border border-slate-200 px-3 py-2 text-right">636.3万円（20％）</td><td className="border border-slate-200 px-3 py-2 text-right">693万円（20％）</td><td className="border border-slate-200 px-3 py-2 text-right">749.6万円（23％）</td><td className="border border-slate-200 px-3 py-2 text-right">806.3万円（23％）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（40歳未満・扶養0人、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収が85万円から90万円に増えると年間の手取りは39万4,148円増えますが、90万円から95万円では37万7,972円の増加にとどまります。税率が23％の区分に入るためで、額面の増加60万円のうち手元に残る割合は、65.7％から63.0％に下がります。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラム（主要部分）</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR

def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)

m, std, pstd = 900000, 880000, 650000          # 月収・標準報酬月額（健康保険・厚生年金）
soc = (half(D(std) * D("0.0985") / 2) + half(D(std) * D("0.0023") / 2)
       + half(D(pstd) * D("0.183") / 2) + half(D(m) * D("0.005")))
kyuyo = m * 12 - 1950000                       # 給与所得控除の上限195万円
taxable = (kyuyo - soc * 12 - 620000) // 1000 * 1000
itax = int((int(taxable * D("0.20")) - 427500) * D("1.021")) // 100 * 100
r = (kyuyo - soc * 12 - 430000) // 1000 * 1000  # 住民税の課税所得
res = ((int(r * D("0.06")) - 1500) // 100 * 100
       + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
gensen = int(81210 + (D(m - soc) - 790000) * D("0.23483"))  # 令和9年分 月額表
print(soc, taxable, itax, res, gensen)
print(m * 12 - soc * 12 - itax - res, round(m - soc - gensen - D(res) / 12))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`108327 6930000 978600 714500 81602
7806976 650529`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトで2026年12月15日に Python 3 で実行しました。40歳未満・扶養0人の場合です。</p>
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
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料額表」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/index.html</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>国税庁 タックスアンサー No.1411 所得金額調整控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>e-Gov 法令検索「所得税法」（第28条・第83条・第86条・第89条）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「租税特別措置法」（第41条の3の11・第41条の16の2）：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「地方税法」（第314条の2・第314条の6）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収80万円の手取り", href: "/knowledge/net-monthly-80man/" },
              { name: "月収100万円の手取り", href: "/knowledge/net-monthly-100man/" },
              { name: "年収1000万円の手取り", href: "/knowledge/take-home-1000man/" },
              { name: "年収1200万円の手取り", href: "/knowledge/take-home-1200man/" },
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
