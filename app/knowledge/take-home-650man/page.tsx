import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収650万円の手取りは約500万〜504万円｜665.6万円で手取りが減る境目を当サイトが計算【2026年】";
const DESCRIPTION =
  "年収650万円（東京都・独身・協会けんぽ）の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約500万〜504万円です。年収が増えても手取りが減る2つの境目も示しています。";
const URL = "/knowledge/take-home-650man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収650万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "毎月の給与明細のイメージ（賞与なし）" },
  { id: "boundary", label: "年収が増えても手取りが減る2つの境目" },
  { id: "compare", label: "年収600万〜700万円の手取り早見表" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収650万円の手取りはいくらですか？",
    a: "東京都に住む独身・扶養なしの会社員で、協会けんぽに加入し、賞与がない場合、当サイトの計算では40歳未満で年間503万8,232円、40〜64歳で499万7,416円です。勤務先の健康保険組合や各種控除によって金額は変わります。",
  },
  {
    q: "年収650万円の月の手取りはいくらですか？",
    a: "賞与なし・40歳未満の場合、給与明細の手取りは約41.4万円、年間の手取りを12で割ると約42.0万円です。月給40万円・賞与85万円×2回のような配分では、毎月の手取りはこれより少なくなります。",
  },
  {
    q: "年収650万円から670万円に上がると、手取りはいくら増えますか？",
    a: "賞与なし・40歳未満・扶養なしの場合、額面の増加20万円に対して、手取りの増加は8万6,596円です。標準報酬月額の等級が上がることと、所得税の基礎控除が104万円から67万円に下がることが理由です。",
  },
  {
    q: "iDeCoに加入すると基礎控除の境目を避けられますか？",
    a: "避けられません。基礎控除の額は合計所得金額で判定します。合計所得金額は、iDeCoの掛金などの所得控除を差し引く前の金額です。ただし、掛金は課税所得を減らすため、所得税と住民税は少なくなります。",
  },
];

export default function TakeHome650manPage() {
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
          { name: "年収650万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収650万円の手取りは約500万〜504万円｜665.6万円で手取りが減る境目を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収650万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入・賞与なし）の場合、年収650万円の手取りは、40歳未満で年間約503.8万円（503万8,232円）、40〜64歳で約499.7万円（499万7,416円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・差し引かれる額は、40歳未満で社会保険料93万4,968円、所得税18万4,800円、住民税34万2,000円の合計146万1,768円です</li>
              <li>・月給40万円・賞与85万円×2回の配分では、40歳未満の手取りは500万8,936円となり、賞与なしより年2万9,296円少なくなります</li>
              <li>・年収約665.6万円を超えると所得税の基礎控除が104万円から67万円に下がり、手取りが約3万7,000円減ります。年収650万円からの昇給・転職では、この境目の確認をおすすめします</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            年収650万円は、所得税の基礎控除が104万円適用される範囲の上限に近い年収です。少し上の年収帯には、標準報酬月額の等級が上がる境目と、基礎控除が下がる境目が続けてあり、額面の増加がそのまま手取りの増加になりません。本記事では、手取り額とあわせて、この2つの境目を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>と同じです。同じプログラムで計算した年収600万円・700万円・800万円の値は、年収700万円のページに掲載している値と一致しています。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみ。賞与なしは月54万1,666円×12か月（12か月目で合計を調整）、賞与ありは月給40万円×12か月＋賞与85万円×2回</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％。いずれも労使折半</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得</td><td className="border border-slate-200 px-3 py-2">476万円（年収650万円×80％－44万円）</td><td className="border border-slate-200 px-3 py-2">所得税法・租税特別措置法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">104万円（令和8年分、合計所得金額489万円以下の場合）</td><td className="border border-slate-200 px-3 py-2">租税特別措置法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。所得割10％、基礎控除43万円、均等割と森林環境税で5,000円</td><td className="border border-slate-200 px-3 py-2">地方税法・東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">社会保険料は令和8年度の料率が12か月続くものとし、住民税は同じ年収に対して翌年度に課される額で計算しています。iDeCo・生命保険料控除・ふるさと納税などは含めていません。</p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収650万円の手取り（賞与の有無・年齢別）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40〜64歳</th><th className="border border-slate-200 px-3 py-2 text-right">賞与あり 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与あり 40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">41万円</td><td className="border border-slate-200 px-3 py-2 text-right">41万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">313,224</td><td className="border border-slate-200 px-3 py-2 text-right">364,740</td><td className="border border-slate-200 px-3 py-2 text-right">326,028</td><td className="border border-slate-200 px-3 py-2 text-right">379,650</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">7,308</td><td className="border border-slate-200 px-3 py-2 text-right">7,308</td><td className="border border-slate-200 px-3 py-2 text-right">7,606</td><td className="border border-slate-200 px-3 py-2 text-right">7,606</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">581,940</td><td className="border border-slate-200 px-3 py-2 text-right">581,940</td><td className="border border-slate-200 px-3 py-2 text-right">605,730</td><td className="border border-slate-200 px-3 py-2 text-right">605,730</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">32,496</td><td className="border border-slate-200 px-3 py-2 text-right">32,496</td><td className="border border-slate-200 px-3 py-2 text-right">32,500</td><td className="border border-slate-200 px-3 py-2 text-right">32,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">934,968</td><td className="border border-slate-200 px-3 py-2 text-right">986,484</td><td className="border border-slate-200 px-3 py-2 text-right">971,864</td><td className="border border-slate-200 px-3 py-2 text-right">1,025,486</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の課税所得</td><td className="border border-slate-200 px-3 py-2 text-right">2,785,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,733,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,748,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,694,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（復興特別所得税を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">184,800</td><td className="border border-slate-200 px-3 py-2 text-right">179,400</td><td className="border border-slate-200 px-3 py-2 text-right">181,000</td><td className="border border-slate-200 px-3 py-2 text-right">175,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">342,000</td><td className="border border-slate-200 px-3 py-2 text-right">336,700</td><td className="border border-slate-200 px-3 py-2 text-right">338,200</td><td className="border border-slate-200 px-3 py-2 text-right">332,800</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年間の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">5,038,232</td><td className="border border-slate-200 px-3 py-2 text-right">4,997,416</td><td className="border border-slate-200 px-3 py-2 text-right">5,008,936</td><td className="border border-slate-200 px-3 py-2 text-right">4,966,214</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">77.5％</td><td className="border border-slate-200 px-3 py-2 text-right">76.9％</td><td className="border border-slate-200 px-3 py-2 text-right">77.1％</td><td className="border border-slate-200 px-3 py-2 text-right">76.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月16日、Pythonで計算、単位：円）。所得税は年税額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の有無で手取りが変わるのは、月給が標準報酬月額の等級のどこに当てはまるかが異なるためです。月54万1,666円は標準報酬月額53万円（実際の給与より低い）、月40万円は41万円（実際の給与より高い）に当てはまります。賞与があると手取りが必ず減るという意味ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            収入のない70歳未満の配偶者を扶養している場合（賞与なし・40歳未満）は、所得税と住民税の配偶者控除により、年間の手取りは511万32円となります。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の給与明細のイメージ（賞与なし）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">額面</td><td className="border border-slate-200 px-3 py-2 text-right">541,666</td><td className="border border-slate-200 px-3 py-2 text-right">541,666</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">77,914</td><td className="border border-slate-200 px-3 py-2 text-right">82,207</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（令和9年分の月額表・扶養0人）</td><td className="border border-slate-200 px-3 py-2 text-right">21,140</td><td className="border border-slate-200 px-3 py-2 text-right">20,650</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約28,500</td><td className="border border-slate-200 px-3 py-2 text-right">約28,058</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り</td><td className="border border-slate-200 px-3 py-2 text-right">414,112</td><td className="border border-slate-200 px-3 py-2 text-right">410,751</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り÷12</td><td className="border border-slate-200 px-3 py-2 text-right">419,852</td><td className="border border-slate-200 px-3 py-2 text-right">416,451</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。所得税は国税庁の令和9年分（2027年1月から適用）の源泉徴収税額表（甲欄）で求めています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月の所得税は概算で差し引かれ、年末調整で年税額との差が精算されます。そのため、給与明細の手取りは、年間の手取りを12で割った額より少なくなります。住民税がかからない入社1年目の扱いは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収が増えても手取りが減る2つの境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収650万円から700万円の間には、額面が増えても手取りが減る境目が2つあります。賞与なし・40歳未満・扶養なしの条件で計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">境目</th><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">手取り</th><th className="border border-slate-200 px-3 py-2 text-right">直前との差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額が53万円から56万円に上がる</td><td className="border border-slate-200 px-3 py-2">653万9,988円 → 654万円</td><td className="border border-slate-200 px-3 py-2 text-right">5,072,516 → 5,031,032</td><td className="border border-slate-200 px-3 py-2 text-right">−41,484</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基礎控除が104万円から67万円に下がる</td><td className="border border-slate-200 px-3 py-2">665万5,000円 → 665万6,000円</td><td className="border border-slate-200 px-3 py-2 text-right">5,125,956 → 5,088,956</td><td className="border border-slate-200 px-3 py-2 text-right">−37,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。1つ目は月給54万5,000円、2つ目は給与所得489万円（年収約665万5,600円）が境目です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">1つ目：月給54万5,000円</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準報酬月額は、報酬月額が54万5,000円になると53万円から56万円に上がります（協会けんぽ 令和8年度保険料額表）。手取りが境目の直前の水準に戻るのは、当サイトの計算では年収約659万円です。標準報酬月額は原則として4〜6月の報酬の平均で決まるため、1か月だけ超えても直ちに変わるとは限りません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">2つ目：年収約665万5,600円</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和8年分・令和9年分の所得税の基礎控除は、合計所得金額489万円以下で104万円、489万円超655万円以下で67万円です。給与収入だけの方は、年収約665万5,600円を超えると控除額が37万円少なくなります。手取りが境目の直前の水準に戻るのは、年収約670万円です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            iDeCoの掛金や社会保険料は所得控除のため、合計所得金額の判定には影響しません。控除を増やしても、この境目は動かない点にご注意ください。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収600万〜700万円の手取り早見表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">所得税</th><th className="border border-slate-200 px-3 py-2 text-right">住民税</th><th className="border border-slate-200 px-3 py-2 text-right">手取り</th><th className="border border-slate-200 px-3 py-2 text-right">手取り率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">600万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">881,400</td><td className="border border-slate-200 px-3 py-2 text-right">149,300</td><td className="border border-slate-200 px-3 py-2 text-right">307,200</td><td className="border border-slate-200 px-3 py-2 text-right">4,662,100</td><td className="border border-slate-200 px-3 py-2 text-right">77.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">610万円</td><td className="border border-slate-200 px-3 py-2 text-right">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">881,904</td><td className="border border-slate-200 px-3 py-2 text-right">157,500</td><td className="border border-slate-200 px-3 py-2 text-right">315,200</td><td className="border border-slate-200 px-3 py-2 text-right">4,745,396</td><td className="border border-slate-200 px-3 py-2 text-right">77.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">620万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">933,468</td><td className="border border-slate-200 px-3 py-2 text-right">160,300</td><td className="border border-slate-200 px-3 py-2 text-right">318,000</td><td className="border border-slate-200 px-3 py-2 text-right">4,788,232</td><td className="border border-slate-200 px-3 py-2 text-right">77.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">630万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">933,972</td><td className="border border-slate-200 px-3 py-2 text-right">168,500</td><td className="border border-slate-200 px-3 py-2 text-right">326,000</td><td className="border border-slate-200 px-3 py-2 text-right">4,871,528</td><td className="border border-slate-200 px-3 py-2 text-right">77.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">640万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">934,476</td><td className="border border-slate-200 px-3 py-2 text-right">176,600</td><td className="border border-slate-200 px-3 py-2 text-right">334,000</td><td className="border border-slate-200 px-3 py-2 text-right">4,954,924</td><td className="border border-slate-200 px-3 py-2 text-right">77.4％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">650万円</td><td className="border border-slate-200 px-3 py-2 text-right">53万円</td><td className="border border-slate-200 px-3 py-2 text-right">934,968</td><td className="border border-slate-200 px-3 py-2 text-right">184,800</td><td className="border border-slate-200 px-3 py-2 text-right">342,000</td><td className="border border-slate-200 px-3 py-2 text-right">5,038,232</td><td className="border border-slate-200 px-3 py-2 text-right">77.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">660万円</td><td className="border border-slate-200 px-3 py-2 text-right">56万円</td><td className="border border-slate-200 px-3 py-2 text-right">986,568</td><td className="border border-slate-200 px-3 py-2 text-right">187,600</td><td className="border border-slate-200 px-3 py-2 text-right">344,700</td><td className="border border-slate-200 px-3 py-2 text-right">5,081,132</td><td className="border border-slate-200 px-3 py-2 text-right">77.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">670万円</td><td className="border border-slate-200 px-3 py-2 text-right">56万円</td><td className="border border-slate-200 px-3 py-2 text-right">987,072</td><td className="border border-slate-200 px-3 py-2 text-right">234,500</td><td className="border border-slate-200 px-3 py-2 text-right">353,600</td><td className="border border-slate-200 px-3 py-2 text-right">5,124,828</td><td className="border border-slate-200 px-3 py-2 text-right">76.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">680万円</td><td className="border border-slate-200 px-3 py-2 text-right">56万円</td><td className="border border-slate-200 px-3 py-2 text-right">987,564</td><td className="border border-slate-200 px-3 py-2 text-right">250,000</td><td className="border border-slate-200 px-3 py-2 text-right">362,600</td><td className="border border-slate-200 px-3 py-2 text-right">5,199,836</td><td className="border border-slate-200 px-3 py-2 text-right">76.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">690万円</td><td className="border border-slate-200 px-3 py-2 text-right">59万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,039,140</td><td className="border border-slate-200 px-3 py-2 text-right">257,800</td><td className="border border-slate-200 px-3 py-2 text-right">366,500</td><td className="border border-slate-200 px-3 py-2 text-right">5,236,560</td><td className="border border-slate-200 px-3 py-2 text-right">75.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">700万円</td><td className="border border-slate-200 px-3 py-2 text-right">59万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,039,644</td><td className="border border-slate-200 px-3 py-2 text-right">276,100</td><td className="border border-slate-200 px-3 py-2 text-right">375,500</td><td className="border border-slate-200 px-3 py-2 text-right">5,308,756</td><td className="border border-slate-200 px-3 py-2 text-right">75.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし・40歳未満・扶養なし、単位：円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収が600万円から650万円に増えると手取りは37万6,132円増えますが、650万円から700万円では27万524円の増加にとどまります。額面の増加はどちらも50万円で、差は上記の2つの境目によるものです。転職先の提示額が660万円台の場合は、額面の差だけでなく手取りの差も確認すると判断しやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収600万円・700万円で求められる役割は、<Link href="/salary/600man/" className="text-blue-600 hover:underline">年収600万円のエンジニア</Link>・<Link href="/salary/700man/" className="text-blue-600 hover:underline">年収700万円のエンジニア</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def take(gross, std):  # std＝標準報酬月額（65万円以下）・40歳未満・賞与なし
    m = gross // 12
    pays = [m] * 11 + [gross - m * 11]
    soc = 12 * sum(half(D(std) * D(r) / 2) for r in ("0.0985", "0.0023", "0.183"))
    soc += sum(half(D(p) * D("0.005")) for p in pays)
    kyuyo = (int(gross // 4000 * 4000 * D("0.8")) - 440000 if gross < 6600000
             else int(gross * D("0.9")) - 1100000)
    kiso = 1040000 if kyuyo <= 4890000 else 670000
    t = (kyuyo - soc - kiso) // 1000 * 1000
    base = int(t * D("0.10")) - 97500          # 課税所得195万〜329.9万円
    itax = int(base * D("1.021")) // 100 * 100
    r = (kyuyo - soc - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return soc, kiso, t, itax, res, gross - soc - itax - res
for g, s in [(6500000, 530000), (6539988, 530000), (6540000, 560000),
             (6655000, 560000), (6656000, 560000)]:
    print(g, take(g, s))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`6500000 (934968, 1040000, 2785000, 184800, 342000, 5038232)
6539988 (935172, 1040000, 2813000, 187600, 344700, 5072516)
6540000 (986268, 1040000, 2765000, 182700, 340000, 5031032)
6655000 (986844, 1040000, 2862000, 192600, 349600, 5125956)
6656000 (986844, 670000, 3233000, 230500, 349700, 5088956)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、社会保険料、所得税の基礎控除、課税所得、所得税、住民税、手取りの順です。2026年12月16日に Python 3 で実行しました。</p>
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
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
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
              { name: "年収700万円の手取り", href: "/knowledge/take-home-700man/" },
              { name: "年収500万円の手取り", href: "/knowledge/take-home-500man/" },
              { name: "年収750万円の手取り", href: "/knowledge/take-home-750man/" },
              { name: "iDeCo・企業型DCと転職", href: "/knowledge/ideco/" },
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
