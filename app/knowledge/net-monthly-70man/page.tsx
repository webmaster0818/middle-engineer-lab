import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収70万円の手取りは約51.6万円｜住民税なしの月は約55.7万円、扶養・賞与別に計算【2026年】";
const DESCRIPTION =
  "額面の月収70万円の手取りを、令和8年度の保険料率と令和9年分の源泉徴収税額表で当サイトが計算しました。独身・40歳未満で約51.6万円、住民税がかからない月は約55.7万円です。賞与込みの年収別の手取りと、手取り70万円に必要な月収も示します。";
const URL = "/knowledge/net-monthly-70man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "月収70万円の手取り（年齢・扶養別）" },
  { id: "first-year", label: "住民税がかからない月と、転職した場合の違い" },
  { id: "boundary", label: "月収60万〜80万円との比較と、等級の境目" },
  { id: "annual", label: "賞与込みの年収と年間の手取り" },
  { id: "pension", label: "厚生年金の上限引上げ後の手取り" },
  { id: "reverse", label: "手取りで70万円を受け取るために必要な月収" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収70万円の手取りはいくらですか？",
    a: "東京都・独身・40歳未満・協会けんぽ加入の場合、住民税が引かれる月は約51.6万円（51万5,955円）、引かれない月は約55.7万円（55万6,522円）です。40〜64歳では、それぞれ約51.2万円、約55.2万円です（当サイト算出）。",
  },
  {
    q: "月収70万円の年収はいくらですか？",
    a: "賞与がなければ840万円です。賞与が年2か月分であれば980万円、年4か月分であれば1,120万円です。年間の手取りは、40歳未満・扶養なしの場合、それぞれ約622万円、約705万円、約788万円です。",
  },
  {
    q: "月収70万円から引かれる税金と社会保険料はいくらですか？",
    a: "40歳未満・扶養なしの場合、社会保険料が9万8,758円、所得税が4万4,720円、住民税が約4万567円で、合計約18万4,045円です。",
  },
  {
    q: "手取り70万円に必要な月収はいくらですか？",
    a: "40歳未満・扶養なし・住民税ありの場合、当サイトの計算では額面約98万円です。住民税がかからない月であれば約88万8,000円です。",
  },
  {
    q: "東京都以外に住んでいると手取りは変わりますか？",
    a: "変わります。協会けんぽの健康保険料率は都道府県支部ごとに異なり、住民税の均等割の額も自治体によって異なる場合があります。勤務先が健康保険組合に加入している場合は、その組合の保険料率で計算します。",
  },
];

export default function NetMonthly70manPage() {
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
          { name: "月収70万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">月収70万円の手取りは約51.6万円｜住民税の有無・年齢・扶養別に当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収70万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なし・40歳未満の会社員（協会けんぽ加入）の場合、月収70万円の給与明細の手取りは約51.6万円（51万5,955円）です。住民税がかからない月は約55.7万円（55万6,522円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料9万8,758円、所得税4万4,720円、住民税約4万567円の合計約18万4,045円です</li>
              <li>・40〜64歳では介護保険料が加わり、手取りは約51.2万円（51万1,871円）です</li>
              <li>・賞与がなければ年収840万円、年4か月分の賞与があれば年収1,120万円です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の「月給70万円」は、税金と社会保険料が引かれる前の額面です。本記事では、給与明細の手取りと、年末調整を含めた年間の手取りを分けて計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/net-monthly-45man/" className="text-blue-600 hover:underline">月収45万円の手取り</Link>と同じです。同じ計算で求めた月収45万円・100万円の額が、それぞれのページの値（34万8,749円・71万3,374円）と一致することを確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率・標準報酬月額の上限の引上げ",
            "国税庁 タックスアンサー（No.1410・1199・2260・1191）",
            "国税庁 源泉徴収税額表（令和9年分）月額表",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">額面の月収70万円を毎月支給。通勤手当など非課税の手当は含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の標準報酬月額</td><td className="border border-slate-200 px-3 py-2">71万円（報酬月額69万5,000円以上73万円未満）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（労使折半）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）。標準報酬月額は上限の65万円で計算します</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">毎月の所得税</td><td className="border border-slate-200 px-3 py-2">令和9年分（2027年1月から適用）の月額表・甲欄。社会保険料等控除後60万1,242円の行</td><td className="border border-slate-200 px-3 py-2">国税庁 源泉徴収税額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年税額</td><td className="border border-slate-200 px-3 py-2">年収840万円の給与所得は646万円（収入×90％−110万円）、基礎控除67万円（令和8年分・令和9年分）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410・No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">所得割10％、基礎控除43万円、均等割と森林環境税で5,000円（東京都特別区）</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収70万円の手取り（年齢・扶養別）</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養なし</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養1人</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 扶養なし</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 扶養1人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">34,967</td><td className="border border-slate-200 px-3 py-2 text-right">34,967</td><td className="border border-slate-200 px-3 py-2 text-right">40,718</td><td className="border border-slate-200 px-3 py-2 text-right">40,718</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">816</td><td className="border border-slate-200 px-3 py-2 text-right">816</td><td className="border border-slate-200 px-3 py-2 text-right">816</td><td className="border border-slate-200 px-3 py-2 text-right">816</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">3,500</td><td className="border border-slate-200 px-3 py-2 text-right">3,500</td><td className="border border-slate-200 px-3 py-2 text-right">3,500</td><td className="border border-slate-200 px-3 py-2 text-right">3,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">98,758</td><td className="border border-slate-200 px-3 py-2 text-right">98,758</td><td className="border border-slate-200 px-3 py-2 text-right">104,509</td><td className="border border-slate-200 px-3 py-2 text-right">104,509</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（令和9年分の月額表）</td><td className="border border-slate-200 px-3 py-2 text-right">44,720</td><td className="border border-slate-200 px-3 py-2 text-right">38,250</td><td className="border border-slate-200 px-3 py-2 text-right">43,620</td><td className="border border-slate-200 px-3 py-2 text-right">37,140</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約40,567</td><td className="border border-slate-200 px-3 py-2 text-right">約37,817</td><td className="border border-slate-200 px-3 py-2 text-right">約40,000</td><td className="border border-slate-200 px-3 py-2 text-right">約37,250</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">515,955</td><td className="border border-slate-200 px-3 py-2 text-right">525,175</td><td className="border border-slate-200 px-3 py-2 text-right">511,871</td><td className="border border-slate-200 px-3 py-2 text-right">521,101</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税なし</td><td className="border border-slate-200 px-3 py-2 text-right">556,522</td><td className="border border-slate-200 px-3 py-2 text-right">562,992</td><td className="border border-slate-200 px-3 py-2 text-right">551,871</td><td className="border border-slate-200 px-3 py-2 text-right">558,351</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り（賞与なし・年収840万円）</td><td className="border border-slate-200 px-3 py-2 text-right">6,224,504</td><td className="border border-slate-200 px-3 py-2 text-right">6,335,104</td><td className="border border-slate-200 px-3 py-2 text-right">6,176,392</td><td className="border border-slate-200 px-3 py-2 text-right">6,286,992</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月29日、Pythonで計算）。扶養1人は、70歳未満の控除対象配偶者または一般の控除対象扶養親族が1人いる場合です。16歳未満の子どもは扶養控除の対象に含まれません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間の手取り622万4,504円を12で割ると約51万8,709円で、給与明細の手取りより約2,800円多くなります。毎月の所得税は概算で差し引かれ、年末調整で年税額50万3,600円との差の3万3,040円が戻る計算のためです。
          </p>
        </section>

        <section id="first-year" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">住民税がかからない月と、転職した場合の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は前年の所得に対して課され、会社員は6月から翌年5月までの給与から天引きされます。前年に所得がなかった場合は住民税が引かれず、月収70万円の手取りは55万6,522円です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職して月収70万円になった場合の住民税は、前の勤務先で得た所得をもとに計算されます。前職の年収が低ければ、最初の5月までの手取りは本記事の「住民税あり」の額より多く、高ければ少なくなります。払い方の切り替えは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収60万〜80万円との比較と、等級の境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収69万5,000円と73万円で、健康保険の標準報酬月額の等級が上がります。厚生年金は月収63万5,000円以上で上限の65万円に達しているため、等級が上がっても増えるのは健康保険料と子ども・子育て支援金です（40歳未満・扶養なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り（住民税あり）</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">600,000</td><td className="border border-slate-200 px-3 py-2 text-right">590,000</td><td className="border border-slate-200 px-3 py-2 text-right">86,720</td><td className="border border-slate-200 px-3 py-2 text-right">451,025</td><td className="border border-slate-200 px-3 py-2 text-right">5,453,360</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">650,000</td><td className="border border-slate-200 px-3 py-2 text-right">650,000</td><td className="border border-slate-200 px-3 py-2 text-right">95,484</td><td className="border border-slate-200 px-3 py-2 text-right">481,666</td><td className="border border-slate-200 px-3 py-2 text-right">5,815,892</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">694,000</td><td className="border border-slate-200 px-3 py-2 text-right">680,000</td><td className="border border-slate-200 px-3 py-2 text-right">97,217</td><td className="border border-slate-200 px-3 py-2 text-right">512,430</td><td className="border border-slate-200 px-3 py-2 text-right">6,184,996</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">695,000</td><td className="border border-slate-200 px-3 py-2 text-right">710,000</td><td className="border border-slate-200 px-3 py-2 text-right">98,733</td><td className="border border-slate-200 px-3 py-2 text-right">511,972</td><td className="border border-slate-200 px-3 py-2 text-right">6,180,904</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">700,000</td><td className="border border-slate-200 px-3 py-2 text-right">710,000</td><td className="border border-slate-200 px-3 py-2 text-right">98,758</td><td className="border border-slate-200 px-3 py-2 text-right">515,955</td><td className="border border-slate-200 px-3 py-2 text-right">6,224,504</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">729,000</td><td className="border border-slate-200 px-3 py-2 text-right">710,000</td><td className="border border-slate-200 px-3 py-2 text-right">98,903</td><td className="border border-slate-200 px-3 py-2 text-right">536,492</td><td className="border border-slate-200 px-3 py-2 text-right">6,458,064</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">730,000</td><td className="border border-slate-200 px-3 py-2 text-right">750,000</td><td className="border border-slate-200 px-3 py-2 text-right">100,924</td><td className="border border-slate-200 px-3 py-2 text-right">535,579</td><td className="border border-slate-200 px-3 py-2 text-right">6,449,712</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">750,000</td><td className="border border-slate-200 px-3 py-2 text-right">750,000</td><td className="border border-slate-200 px-3 py-2 text-right">101,024</td><td className="border border-slate-200 px-3 py-2 text-right">550,178</td><td className="border border-slate-200 px-3 py-2 text-right">6,615,812</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">800,000</td><td className="border border-slate-200 px-3 py-2 text-right">790,000</td><td className="border border-slate-200 px-3 py-2 text-right">103,290</td><td className="border border-slate-200 px-3 py-2 text-right">584,308</td><td className="border border-slate-200 px-3 py-2 text-right">7,014,220</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。住民税は、同じ月収が前年も12か月続いた場合の年税額を12で割った額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収60万円から70万円に10万円上がった場合、給与明細の手取りの増加は6万4,930円です。標準報酬月額は原則として4〜6月の報酬の平均で決まり、残業代や通勤手当も含まれます。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与込みの年収と年間の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与がある場合の年間の手取りは次のとおりです（40歳未満・扶養なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">賞与</th><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">所得税</th><th className="border border-slate-200 px-3 py-2 text-right">住民税</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">手取り率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">840万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,185,096</td><td className="border border-slate-200 px-3 py-2 text-right">503,600</td><td className="border border-slate-200 px-3 py-2 text-right">486,800</td><td className="border border-slate-200 px-3 py-2 text-right">6,224,504</td><td className="border border-slate-200 px-3 py-2 text-right">74.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">70万円×2回（計2か月分）</td><td className="border border-slate-200 px-3 py-2">980万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,390,756</td><td className="border border-slate-200 px-3 py-2 text-right">755,800</td><td className="border border-slate-200 px-3 py-2 text-right">605,300</td><td className="border border-slate-200 px-3 py-2 text-right">7,048,144</td><td className="border border-slate-200 px-3 py-2 text-right">71.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">105万円×2回（計3か月分）</td><td className="border border-slate-200 px-3 py-2">1,050万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,493,584</td><td className="border border-slate-200 px-3 py-2 text-right">877,700</td><td className="border border-slate-200 px-3 py-2 text-right">665,000</td><td className="border border-slate-200 px-3 py-2 text-right">7,463,716</td><td className="border border-slate-200 px-3 py-2 text-right">71.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">140万円×2回（計4か月分）</td><td className="border border-slate-200 px-3 py-2">1,120万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,596,416</td><td className="border border-slate-200 px-3 py-2 text-right">1,002,200</td><td className="border border-slate-200 px-3 py-2 text-right">724,700</td><td className="border border-slate-200 px-3 py-2 text-right">7,876,684</td><td className="border border-slate-200 px-3 py-2 text-right">70.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。40〜64歳の年間の手取りは、上から617万6,392円、699万2,392円、740万3,794円、781万5,592円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与が年4か月分の場合、給与所得は925万円となり、配偶者控除の額が38万円から26万円に下がる区分（合計所得金額900万円超950万円以下）に入ります（国税庁 No.1191、一般の控除対象配偶者の場合）。年収から手取りを調べる場合は、<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>・<Link href="/knowledge/take-home-1100man/" className="text-blue-600 hover:underline">年収1100万円の手取り</Link>をご覧ください。
          </p>
        </section>

        <section id="pension" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生年金の上限引上げ後の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生年金の標準報酬月額の上限は、2027年9月に68万円、2028年9月に71万円、2029年9月に75万円へ段階的に引き上げられます（厚生労働省）。月収70万円の方の標準報酬月額は71万円のため、2027年9月と2028年9月の引上げの影響を受けます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">厚生年金の上限</th><th className="border border-slate-200 px-3 py-2 text-right">本人負担の厚生年金保険料（月額）</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り 40〜64歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">65万円（現在）</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">515,955</td><td className="border border-slate-200 px-3 py-2 text-right">511,871</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">68万円（2027年9月〜）</td><td className="border border-slate-200 px-3 py-2 text-right">62,220</td><td className="border border-slate-200 px-3 py-2 text-right">514,035</td><td className="border border-slate-200 px-3 py-2 text-right">509,959</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">71万円（2028年9月〜）</td><td className="border border-slate-200 px-3 py-2 text-right">64,965</td><td className="border border-slate-200 px-3 py-2 text-right">512,107</td><td className="border border-slate-200 px-3 py-2 text-right">507,473</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円、扶養なし・住民税あり）。上限以外の料率と税制は現在のまま、改定後の保険料が1年を通して続いた場合の試算です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            保険料が増える分は、将来受け取る厚生年金の額の計算に反映されます。
          </p>
        </section>

        <section id="reverse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りで70万円を受け取るために必要な月収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「手取り70万円」は、額面の月収70万円とは異なります。当サイトの計算では、扶養なし・住民税ありの場合、給与明細の手取りが70万円に届くのは、40歳未満で月収約98万円、40〜64歳で約98万8,000円です。住民税がかからない月であれば、それぞれ約88万8,000円、約89万5,000円で届きます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の希望条件を伝えるときは、額面と手取りのどちらの金額かを明示すると、行き違いを防げます。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def month(m, std, gensen):  # gensen＝令和9年分 月額表（甲欄・扶養0人）の税額
    soc = half(D(std) * D("0.0985") / 2) + half(D(std) * D("0.0023") / 2)
    soc += half(D(min(std, 650000)) * D("0.183") / 2)    # 厚生年金は上限65万円
    soc += half(D(m) * D("0.005"))
    g = m * 12
    if g < 6600000:  kyuyo = int(g // 4000 * 4000 * D("0.8")) - 440000   # 給与所得
    elif g <= 8500000: kyuyo = int(g * D("0.9")) - 1100000
    else: kyuyo = g - 1950000
    kiso = 1040000 if kyuyo <= 4890000 else 670000 if kyuyo <= 6550000 else 620000
    t = (kyuyo - soc * 12 - kiso) // 1000 * 1000
    for top, rate, ded in ((1949000, "0.05", 0), (3299000, "0.10", 97500), (6949000, "0.20", 427500)):
        if t <= top: break
    itax = int((int(t * D(rate)) - ded) * D("1.021")) // 100 * 100
    r = (kyuyo - soc * 12 - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    slip = m - soc - gensen                              # 住民税がない月
    return soc, itax, res, slip, round(slip - res / 12), g - soc * 12 - itax - res
for m, s, g in [(600000, 590000, 29480), (650000, 650000, 36450), (694000, 680000, 44170),
                (695000, 710000, 44170), (700000, 710000, 44720), (729000, 710000, 50230),
                (730000, 750000, 50230), (750000, 750000, 53540), (800000, 790000, 62360)]:
    print(m, month(m, s, g))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`600000 (86720, 312700, 393300, 483800, 451025, 5453360)
650000 (95484, 401500, 436800, 518066, 481666, 5815892)
694000 (97217, 494200, 482200, 552613, 512430, 6184996)
695000 (98733, 492800, 481500, 552097, 511972, 6180904)
700000 (98758, 503600, 486800, 556522, 515955, 6224504)
729000 (98903, 582600, 520500, 579867, 536492, 6458064)
730000 (100924, 580000, 519200, 578846, 535579, 6449712)
750000 (101024, 628800, 543100, 595436, 550178, 6615812)
800000 (103290, 745800, 600500, 634350, 584308, 7014220)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、月収、社会保険料（月）、所得税（年税額）、住民税（年額）、手取り（住民税なしの月）、手取り（住民税ありの月）、年間の手取りの順です。2026年12月29日に Python 3 で実行しました。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「No.2260 所得税の税率」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁「No.1191 配偶者控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>厚生労働省「厚生年金等の標準報酬月額の上限の段階的引上げについて」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収65万円の手取り", href: "/knowledge/net-monthly-65man/" },
              { name: "月収75万円の手取り", href: "/knowledge/net-monthly-75man/" },
              { name: "手取り55万円に必要な年収", href: "/knowledge/net-55man-annual-income/" },
              { name: "平均月収", href: "/knowledge/average-monthly-income/" },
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
