import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収75万円の手取りは約55万円｜厚生年金の上限引上げで2029年までに減る額を当サイトが計算【2026年】";
const DESCRIPTION =
  "額面の月収75万円（賞与なし・年収900万円）の手取りを、令和8年度の保険料率と令和9年分の源泉徴収税額表で当サイトが計算しました。独身・40歳未満は約55.0万円です。2027年9月からの厚生年金の上限引上げの影響も示しています。";
const URL = "/knowledge/net-monthly-75man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "payslip", label: "給与明細のイメージ（40歳未満・扶養なし）" },
  { id: "result", label: "年齢・扶養別の手取り（月額・年額）" },
  { id: "cap", label: "厚生年金の上限引上げで手取りはいくら減るか" },
  { id: "compare", label: "月収70万・80万円との比較" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収75万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの40歳未満の会社員で、協会けんぽに加入し、賞与がない場合、住民税が差し引かれる月の手取りは約55.0万円（55万178円）です。住民税がかからない月は約59.5万円、40〜64歳は約54.6万円になります（当サイト算出）。",
  },
  {
    q: "月収75万円は年収いくらですか？",
    a: "賞与がない場合は75万円×12か月で年収900万円です。年間の手取りは661万5,812円（40歳未満・扶養なし、手取り率73.5％）と計算しています。賞与がある場合は年収と手取りが変わります。",
  },
  {
    q: "月収75万円の社会保険料はいくらですか？",
    a: "協会けんぽ東京支部・40歳未満の場合、月10万1,024円です。40〜64歳は介護保険料が加わり、月10万7,099円になります。厚生年金の上限が75万円になる2029年9月以降は、40歳未満で月11万174円となる計算です。",
  },
  {
    q: "手取り75万円にするには月収いくら必要ですか？",
    a: "「手取り75万円」は、額面の月収75万円とは別の金額です。賞与なし・40歳未満・扶養なしの場合、年間の手取りを12で割った額が75万円に達するのは、当サイトの計算では月収約106万円です。",
  },
];

export default function NetMonthly75manPage() {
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
          { name: "月収75万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">月収75万円の手取りは約55万円｜厚生年金の上限引上げで2029年までに減る額を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収75万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの40歳未満の会社員（協会けんぽ加入・賞与なし）の場合、額面の月収75万円の手取りは、住民税が差し引かれる月の給与明細で約55.0万円（55万178円）、住民税がかからない月は約59.5万円（59万5,436円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料10万1,024円、所得税5万3,540円、住民税約4万5,258円で、合計約19万9,822円（月収の26.6％）です</li>
              <li>・40〜64歳は介護保険料が加わり約54.6万円（54万5,811円）、収入のない配偶者がいる40歳未満の方は約55.9万円（55万9,398円）です</li>
              <li>・厚生年金の標準報酬月額の上限は2027年9月から2029年9月にかけて75万円まで上がります。月収75万円の方は3回の引上げすべての対象となり、保険料は現在より月9,150円増えます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            月収75万円は、厚生年金の標準報酬月額の上限が75万円まで引き上げられたときに、ちょうど新しい上限に達する月収です。現在は65万円を上限として保険料が計算されていますが、2029年9月以降は実際の月収に近い額で計算されます。本記事では、現在の手取りと、引上げ後の手取りの両方を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            料率と税額表は、協会けんぽ・厚生労働省・国税庁の資料を2026年12月16日に確認しました。計算方法は<Link href="/knowledge/net-monthly-65man/" className="text-blue-600 hover:underline">月収65万円の手取り</Link>・<Link href="/knowledge/net-monthly-80man/" className="text-blue-600 hover:underline">月収80万円の手取り</Link>と同じで、月収65万円・80万円の計算結果は両ページの値と一致しています。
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">月収75万円を毎月支給、賞与なし（年収900万円）。給与収入のみ</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％。標準報酬月額は75万円（報酬月額73万円以上77万円未満）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％。標準報酬月額は65万円（現在の上限）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉徴収</td><td className="border border-slate-200 px-3 py-2">令和9年分（2027年1月から）の月額表・甲欄</td><td className="border border-slate-200 px-3 py-2">国税庁</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の年税額</td><td className="border border-slate-200 px-3 py-2">給与所得控除195万円（上限）、基礎控除62万円、社会保険料控除</td><td className="border border-slate-200 px-3 py-2">所得税法・租税特別措置法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。前年も同じ月収だった場合の年税額の12分の1</td><td className="border border-slate-200 px-3 py-2">地方税法・東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">通勤手当は含めていません。健康保険組合の保険料率、住んでいる自治体、各種控除によって実際の金額は変わります。</p>
        </section>

        <section id="payslip" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与明細のイメージ（40歳未満・扶養なし）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">金額（円）</th><th className="border border-slate-200 px-3 py-2 text-left">計算方法</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">額面</td><td className="border border-slate-200 px-3 py-2 text-right">750,000</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料</td><td className="border border-slate-200 px-3 py-2 text-right">36,937</td><td className="border border-slate-200 px-3 py-2">75万円×9.85％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">862</td><td className="border border-slate-200 px-3 py-2">75万円×0.23％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2">65万円×18.3％÷2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">3,750</td><td className="border border-slate-200 px-3 py-2">75万円×1,000分の5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（復興特別所得税を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">53,540</td><td className="border border-slate-200 px-3 py-2">令和9年分の月額表（64万7,000円以上65万円未満）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">約45,258</td><td className="border border-slate-200 px-3 py-2">年54万3,100円÷12</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">550,178</td><td className="border border-slate-200 px-3 py-2">月収の73.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月16日、Pythonで計算）。社会保険料等控除後の金額は64万8,976円です。</p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年齢・扶養別の手取り（月額・年額）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養0人</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 配偶者1人</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 扶養0人</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 配偶者1人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料（月）</td><td className="border border-slate-200 px-3 py-2 text-right">101,024</td><td className="border border-slate-200 px-3 py-2 text-right">101,024</td><td className="border border-slate-200 px-3 py-2 text-right">107,099</td><td className="border border-slate-200 px-3 py-2 text-right">107,099</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉所得税（月）</td><td className="border border-slate-200 px-3 py-2 text-right">53,540</td><td className="border border-slate-200 px-3 py-2 text-right">47,070</td><td className="border border-slate-200 px-3 py-2 text-right">52,440</td><td className="border border-slate-200 px-3 py-2 text-right">45,970</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年額）</td><td className="border border-slate-200 px-3 py-2 text-right">543,100</td><td className="border border-slate-200 px-3 py-2 text-right">510,100</td><td className="border border-slate-200 px-3 py-2 text-right">535,800</td><td className="border border-slate-200 px-3 py-2 text-right">502,800</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">550,178</td><td className="border border-slate-200 px-3 py-2 text-right">559,398</td><td className="border border-slate-200 px-3 py-2 text-right">545,811</td><td className="border border-slate-200 px-3 py-2 text-right">555,031</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税なし</td><td className="border border-slate-200 px-3 py-2 text-right">595,436</td><td className="border border-slate-200 px-3 py-2 text-right">601,906</td><td className="border border-slate-200 px-3 py-2 text-right">590,461</td><td className="border border-slate-200 px-3 py-2 text-right">596,931</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の年税額</td><td className="border border-slate-200 px-3 py-2 text-right">628,800</td><td className="border border-slate-200 px-3 py-2 text-right">551,200</td><td className="border border-slate-200 px-3 py-2 text-right">613,900</td><td className="border border-slate-200 px-3 py-2 text-right">536,300</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">6,615,812</td><td className="border border-slate-200 px-3 py-2 text-right">6,726,412</td><td className="border border-slate-200 px-3 py-2 text-right">6,565,112</td><td className="border border-slate-200 px-3 py-2 text-right">6,675,712</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率（年間）</td><td className="border border-slate-200 px-3 py-2 text-right">73.5％</td><td className="border border-slate-200 px-3 py-2 text-right">74.7％</td><td className="border border-slate-200 px-3 py-2 text-right">72.9％</td><td className="border border-slate-200 px-3 py-2 text-right">74.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。「配偶者1人」は収入のない70歳未満の配偶者です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収75万円（年収900万円）は年収850万円を超えるため、23歳未満の扶養親族がいる方などは所得金額調整控除（この条件では5万円）の対象になります。16歳未満の子どもが1人いる場合、当サイトの計算では所得税と住民税が年1万5,200円少なくなります。この控除は、上の表には含めていません。
          </p>
        </section>

        <section id="cap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限引上げで手取りはいくら減るか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省</a>によると、厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます。月収75万円（40歳未満・扶養なし）の場合、上限が上がるたびに保険料が増えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">時期</th><th className="border border-slate-200 px-3 py-2 text-left">上限</th><th className="border border-slate-200 px-3 py-2 text-right">厚生年金保険料（月）</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">現在との差（年間）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">現在</td><td className="border border-slate-200 px-3 py-2">65万円</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">550,178</td><td className="border border-slate-200 px-3 py-2 text-right">6,615,812</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2027年9月から</td><td className="border border-slate-200 px-3 py-2">68万円</td><td className="border border-slate-200 px-3 py-2 text-right">62,220</td><td className="border border-slate-200 px-3 py-2 text-right">548,258</td><td className="border border-slate-200 px-3 py-2 text-right">6,592,972</td><td className="border border-slate-200 px-3 py-2 text-right">−22,840</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2028年9月から</td><td className="border border-slate-200 px-3 py-2">71万円</td><td className="border border-slate-200 px-3 py-2 text-right">64,965</td><td className="border border-slate-200 px-3 py-2 text-right">546,338</td><td className="border border-slate-200 px-3 py-2 text-right">6,570,032</td><td className="border border-slate-200 px-3 py-2 text-right">−45,780</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2029年9月から</td><td className="border border-slate-200 px-3 py-2">75万円</td><td className="border border-slate-200 px-3 py-2 text-right">68,625</td><td className="border border-slate-200 px-3 py-2 text-right">543,594</td><td className="border border-slate-200 px-3 py-2 text-right">6,539,512</td><td className="border border-slate-200 px-3 py-2 text-right">−76,300</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。他の料率と税制を据え置き、各上限が12か月続き、住民税にも反映された場合の比較です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2029年9月以降、保険料は現在より月9,150円、年10万9,800円増えますが、社会保険料控除によって所得税と住民税が減るため、手取りの減少は年7万6,300円です。厚生労働省も、月75万円以上の方の負担増を月9,100円（社会保険料控除を考慮すると月約6,100円）と示しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、将来受け取る年金は増えます。同省の試算では、この状態が10年続いた場合の年金の増加は月約5,100円（年金課税を考慮すると月約4,300円）で、一生涯受け取れるとされています。一定の前提を置いた試算のため、実際の額は加入期間などによって変わります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収70万・80万円との比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">月収70万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収75万円</th><th className="border border-slate-200 px-3 py-2 text-right">月収80万円</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">年収（賞与なし）</td><td className="border border-slate-200 px-3 py-2 text-right">840万円</td><td className="border border-slate-200 px-3 py-2 text-right">900万円</td><td className="border border-slate-200 px-3 py-2 text-right">960万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料（月）</td><td className="border border-slate-200 px-3 py-2 text-right">98,758</td><td className="border border-slate-200 px-3 py-2 text-right">101,024</td><td className="border border-slate-200 px-3 py-2 text-right">103,290</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉所得税（月）</td><td className="border border-slate-200 px-3 py-2 text-right">44,720</td><td className="border border-slate-200 px-3 py-2 text-right">53,540</td><td className="border border-slate-200 px-3 py-2 text-right">62,360</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">515,955</td><td className="border border-slate-200 px-3 py-2 text-right">550,178</td><td className="border border-slate-200 px-3 py-2 text-right">584,308</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">6,224,504</td><td className="border border-slate-200 px-3 py-2 text-right">6,615,812</td><td className="border border-slate-200 px-3 py-2 text-right">7,014,220</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率（年間）</td><td className="border border-slate-200 px-3 py-2 text-right">74.1％</td><td className="border border-slate-200 px-3 py-2 text-right">73.5％</td><td className="border border-slate-200 px-3 py-2 text-right">73.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2029年9月以降の年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">6,178,424</td><td className="border border-slate-200 px-3 py-2 text-right">6,539,512</td><td className="border border-slate-200 px-3 py-2 text-right">6,937,920</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（40歳未満・扶養0人、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収70万円は2028年9月の引上げ（71万円）で標準報酬月額に達するため、2029年9月の引上げの影響は受けません。月収80万円は75万円の上限で計算されるため、保険料の増加額は月収75万円の方と同じです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準報酬月額の境目にも注意が必要です。月収が72万9,000円から73万円に上がると、健康保険の標準報酬月額が71万円から75万円に上がり、給与明細の手取りは53万6,492円から53万5,579円へ913円減ります。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
m, std, gensen = 750000, 750000, 53540   # 月収・健康保険の標準報酬月額・月額表の税額
for cap in (650000, 680000, 710000, 750000):   # 厚生年金の標準報酬月額の上限
    pension = half(D(min(std, cap)) * D("0.183") / 2)
    soc = (half(D(std) * D("0.0985") / 2) + half(D(std) * D("0.0023") / 2)
           + pension + half(D(m) * D("0.005")))
    kyuyo = m * 12 - 1950000                   # 給与所得控除の上限
    t = (kyuyo - soc * 12 - 620000) // 1000 * 1000
    itax = int((int(t * D("0.20")) - 427500) * D("1.021")) // 100 * 100
    r = (kyuyo - soc * 12 - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    print(cap, pension, soc, itax, res, m * 12 - soc * 12 - itax - res)`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`650000 59475 101024 628800 543100 6615812
680000 62220 103769 622000 539800 6592972
710000 64965 106514 615300 536500 6570032
750000 68625 110174 606300 532100 6539512`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、厚生年金の上限、厚生年金保険料（月）、社会保険料（月）、所得税（年）、住民税（年）、年間の手取りの順です。2026年12月16日に Python 3 で実行しました。</p>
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
            <li>e-Gov 法令検索「所得税法」：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「租税特別措置法」：<a href="https://laws.e-gov.go.jp/law/332AC0000000026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/332AC0000000026</a></li>
            <li>e-Gov 法令検索「地方税法」：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収65万円の手取り", href: "/knowledge/net-monthly-65man/" },
              { name: "月収80万円の手取り", href: "/knowledge/net-monthly-80man/" },
              { name: "月収90万円の手取り", href: "/knowledge/net-monthly-90man/" },
              { name: "年収900万円の手取り", href: "/knowledge/take-home-900man/" },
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
