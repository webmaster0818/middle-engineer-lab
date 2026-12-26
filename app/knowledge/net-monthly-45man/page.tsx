import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収45万円の手取りは約34.9万円｜住民税なしの月は約37.1万円、扶養・賞与別に計算【2026年】";
const DESCRIPTION =
  "額面の月収45万円の手取りを、令和8年度の保険料率と令和9年分の源泉徴収税額表で当サイトが計算しました。独身・40歳未満で約34.9万円、住民税がかからない月は約37.1万円です。賞与込みの年収別の手取りと、手取り45万円に必要な月収も示します。";
const URL = "/knowledge/net-monthly-45man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "月収45万円の手取り（年齢・扶養別）" },
  { id: "first-year", label: "住民税がかからない月と、転職した場合の違い" },
  { id: "boundary", label: "月収40万〜50万円との比較と、等級の境目" },
  { id: "annual", label: "賞与込みの年収と年間の手取り" },
  { id: "reverse", label: "手取りで45万円を受け取るために必要な月収" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収45万円の手取りはいくらですか？",
    a: "東京都・独身・40歳未満・協会けんぽ加入の場合、住民税が引かれる月は約34.9万円（34万8,749円）、引かれない月は約37.1万円（37万1,224円）です。40〜64歳では、それぞれ約34.6万円、約36.8万円です（当サイト算出）。",
  },
  {
    q: "月収45万円の年収はいくらですか？",
    a: "賞与がなければ540万円です。賞与が年2か月分であれば630万円、年4か月分であれば720万円です。年間の手取りは、40歳未満・扶養なしの場合、それぞれ約424万円、約489万円、約545万円です。",
  },
  {
    q: "月収45万円から引かれる税金と社会保険料はいくらですか？",
    a: "40歳未満・扶養なしの場合、社会保険料が6万4,686円、所得税が1万4,090円、住民税が約2万2,475円で、合計約10万1,251円です。",
  },
  {
    q: "手取り45万円に必要な月収はいくらですか？",
    a: "40歳未満・扶養なし・住民税ありの場合、当サイトの計算では額面約59万9,000円です。住民税がかからない月であれば約55万5,000円です。",
  },
  {
    q: "東京都以外に住んでいると手取りは変わりますか？",
    a: "変わります。協会けんぽの健康保険料率は都道府県支部ごとに異なり、住民税の均等割の額も自治体によって異なる場合があります。勤務先が健康保険組合に加入している場合は、その組合の保険料率で計算します。",
  },
];

export default function NetMonthly45manPage() {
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
          { name: "月収45万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">月収45万円の手取りは約34.9万円｜住民税の有無・年齢・扶養別に当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収45万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なし・40歳未満の会社員（協会けんぽ加入）の場合、月収45万円の給与明細の手取りは約34.9万円（34万8,749円）です。住民税がかからない月は約37.1万円（37万1,224円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料6万4,686円、所得税1万4,090円、住民税約2万2,475円の合計約10万1,251円です</li>
              <li>・40〜64歳では介護保険料が加わり、手取りは約34.6万円（34万5,785円）です</li>
              <li>・賞与がなければ年収540万円、年4か月分の賞与があれば年収720万円です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の「月給45万円」は、税金と社会保険料が引かれる前の額面です。本記事では、給与明細の手取りと、年末調整を含めた年間の手取りを分けて計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/net-monthly-35man/" className="text-blue-600 hover:underline">月収35万円の手取り</Link>と同じです。同じプログラムで月収35万円を計算し、同ページの値（住民税ありの月27万3,839円、年間331万4,492円）と一致することを確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（No.1410・1199・2260）",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">額面の月収45万円を毎月支給。通勤手当など非課税の手当は含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額</td><td className="border border-slate-200 px-3 py-2">44万円（報酬月額42万5,000円以上45万5,000円未満）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（労使折半）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">毎月の所得税</td><td className="border border-slate-200 px-3 py-2">令和9年分（2027年1月から適用）の月額表・甲欄。社会保険料等控除後38万5,314円の行（38万3,000円以上38万6,000円未満）</td><td className="border border-slate-200 px-3 py-2">国税庁 源泉徴収税額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年税額</td><td className="border border-slate-200 px-3 py-2">給与所得控除152万円（年収540万円×20％＋44万円）、基礎控除104万円（令和8年分・令和9年分）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410・No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。所得割10％、基礎控除43万円、均等割と森林環境税で5,000円</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収45万円の手取り（年齢・扶養別）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養なし</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養1人</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 扶養なし</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 扶養1人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">21,670</td><td className="border border-slate-200 px-3 py-2 text-right">21,670</td><td className="border border-slate-200 px-3 py-2 text-right">25,234</td><td className="border border-slate-200 px-3 py-2 text-right">25,234</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">506</td><td className="border border-slate-200 px-3 py-2 text-right">506</td><td className="border border-slate-200 px-3 py-2 text-right">506</td><td className="border border-slate-200 px-3 py-2 text-right">506</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">40,260</td><td className="border border-slate-200 px-3 py-2 text-right">40,260</td><td className="border border-slate-200 px-3 py-2 text-right">40,260</td><td className="border border-slate-200 px-3 py-2 text-right">40,260</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">2,250</td><td className="border border-slate-200 px-3 py-2 text-right">2,250</td><td className="border border-slate-200 px-3 py-2 text-right">2,250</td><td className="border border-slate-200 px-3 py-2 text-right">2,250</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">64,686</td><td className="border border-slate-200 px-3 py-2 text-right">64,686</td><td className="border border-slate-200 px-3 py-2 text-right">68,250</td><td className="border border-slate-200 px-3 py-2 text-right">68,250</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（令和9年分の月額表）</td><td className="border border-slate-200 px-3 py-2 text-right">14,090</td><td className="border border-slate-200 px-3 py-2 text-right">10,850</td><td className="border border-slate-200 px-3 py-2 text-right">13,840</td><td className="border border-slate-200 px-3 py-2 text-right">10,610</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約22,475</td><td className="border border-slate-200 px-3 py-2 text-right">約19,725</td><td className="border border-slate-200 px-3 py-2 text-right">約22,125</td><td className="border border-slate-200 px-3 py-2 text-right">約19,375</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">348,749</td><td className="border border-slate-200 px-3 py-2 text-right">354,739</td><td className="border border-slate-200 px-3 py-2 text-right">345,785</td><td className="border border-slate-200 px-3 py-2 text-right">351,765</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税なし</td><td className="border border-slate-200 px-3 py-2 text-right">371,224</td><td className="border border-slate-200 px-3 py-2 text-right">374,464</td><td className="border border-slate-200 px-3 py-2 text-right">367,910</td><td className="border border-slate-200 px-3 py-2 text-right">371,140</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り（賞与なし・年収540万円）</td><td className="border border-slate-200 px-3 py-2 text-right">4,243,068</td><td className="border border-slate-200 px-3 py-2 text-right">4,301,168</td><td className="border border-slate-200 px-3 py-2 text-right">4,208,800</td><td className="border border-slate-200 px-3 py-2 text-right">4,264,800</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月27日、Pythonで計算）。扶養1人は、70歳未満の控除対象配偶者または一般の控除対象扶養親族が1人いる場合です。16歳未満の子どもは扶養控除の対象に含まれません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間の手取り424万3,068円を12で割ると約35万3,589円で、給与明細の手取りより約4,800円多くなります。毎月の所得税は概算で差し引かれ、年末調整で年税額11万1,000円との差の5万8,080円が戻る計算のためです。
          </p>
        </section>

        <section id="first-year" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">住民税がかからない月と、転職した場合の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は前年の所得に対して課され、会社員は6月から翌年5月までの給与から天引きされます（東京都主税局）。前年に所得がなかった場合は住民税が引かれず、月収45万円の手取りは37万1,224円です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職して月収45万円になった場合の住民税は、前の勤務先で得た所得をもとに計算されます。前職の年収が低ければ、最初の5月までの手取りは本記事の「住民税あり」の額より多く、高ければ少なくなります。払い方の切り替えは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収40万〜50万円との比較と、等級の境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収45万円は標準報酬月額44万円の等級（42万5,000円以上45万5,000円未満）に入ります。残業代などで月収が45万5,000円になると47万円の等級に上がり、社会保険料が月4,261円増えます（40歳未満・扶養なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り（住民税あり）</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">400,000</td><td className="border border-slate-200 px-3 py-2 text-right">410,000</td><td className="border border-slate-200 px-3 py-2 text-right">60,178</td><td className="border border-slate-200 px-3 py-2 text-right">310,487</td><td className="border border-slate-200 px-3 py-2 text-right">3,767,264</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">424,000</td><td className="border border-slate-200 px-3 py-2 text-right">410,000</td><td className="border border-slate-200 px-3 py-2 text-right">60,298</td><td className="border border-slate-200 px-3 py-2 text-right">330,499</td><td className="border border-slate-200 px-3 py-2 text-right">4,019,224</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">425,000</td><td className="border border-slate-200 px-3 py-2 text-right">440,000</td><td className="border border-slate-200 px-3 py-2 text-right">64,561</td><td className="border border-slate-200 px-3 py-2 text-right">327,809</td><td className="border border-slate-200 px-3 py-2 text-right">3,986,168</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">440,000</td><td className="border border-slate-200 px-3 py-2 text-right">440,000</td><td className="border border-slate-200 px-3 py-2 text-right">64,636</td><td className="border border-slate-200 px-3 py-2 text-right">340,331</td><td className="border border-slate-200 px-3 py-2 text-right">4,142,868</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">450,000</td><td className="border border-slate-200 px-3 py-2 text-right">440,000</td><td className="border border-slate-200 px-3 py-2 text-right">64,686</td><td className="border border-slate-200 px-3 py-2 text-right">348,749</td><td className="border border-slate-200 px-3 py-2 text-right">4,243,068</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">454,000</td><td className="border border-slate-200 px-3 py-2 text-right">440,000</td><td className="border border-slate-200 px-3 py-2 text-right">64,706</td><td className="border border-slate-200 px-3 py-2 text-right">351,922</td><td className="border border-slate-200 px-3 py-2 text-right">4,283,128</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">455,000</td><td className="border border-slate-200 px-3 py-2 text-right">470,000</td><td className="border border-slate-200 px-3 py-2 text-right">68,967</td><td className="border border-slate-200 px-3 py-2 text-right">349,245</td><td className="border border-slate-200 px-3 py-2 text-right">4,252,196</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">460,000</td><td className="border border-slate-200 px-3 py-2 text-right">470,000</td><td className="border border-slate-200 px-3 py-2 text-right">68,992</td><td className="border border-slate-200 px-3 py-2 text-right">353,578</td><td className="border border-slate-200 px-3 py-2 text-right">4,302,296</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">500,000</td><td className="border border-slate-200 px-3 py-2 text-right">500,000</td><td className="border border-slate-200 px-3 py-2 text-right">73,450</td><td className="border border-slate-200 px-3 py-2 text-right">383,430</td><td className="border border-slate-200 px-3 py-2 text-right">4,662,100</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。住民税は、同じ月収が前年も12か月続いた場合の年税額を12で割った額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収45万5,000円の年間の手取りは、月収45万4,000円の場合より3万932円少なく、上回るのは月収45万9,000円からです。標準報酬月額は原則として4〜6月の報酬の平均で決まり、残業代や通勤手当も含まれます。基本給が45万円ちょうどの場合、手当を加えた報酬で等級が決まる点にご注意ください。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与込みの年収と年間の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与がある場合の年間の手取りは次のとおりです（40歳未満・扶養なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">賞与</th><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">所得税</th><th className="border border-slate-200 px-3 py-2 text-right">住民税</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">手取り率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">540万円</td><td className="border border-slate-200 px-3 py-2 text-right">776,232</td><td className="border border-slate-200 px-3 py-2 text-right">111,000</td><td className="border border-slate-200 px-3 py-2 text-right">269,700</td><td className="border border-slate-200 px-3 py-2 text-right">4,243,068</td><td className="border border-slate-200 px-3 py-2 text-right">78.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45万円×2回（計2か月分）</td><td className="border border-slate-200 px-3 py-2">630万円</td><td className="border border-slate-200 px-3 py-2 text-right">908,440</td><td className="border border-slate-200 px-3 py-2 text-right">171,100</td><td className="border border-slate-200 px-3 py-2 text-right">328,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,891,960</td><td className="border border-slate-200 px-3 py-2 text-right">77.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">67.5万円×2回（計3か月分）</td><td className="border border-slate-200 px-3 py-2">675万円</td><td className="border border-slate-200 px-3 py-2 text-right">974,546</td><td className="border border-slate-200 px-3 py-2 text-right">243,500</td><td className="border border-slate-200 px-3 py-2 text-right">359,500</td><td className="border border-slate-200 px-3 py-2 text-right">5,172,454</td><td className="border border-slate-200 px-3 py-2 text-right">76.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">90万円×2回（計4か月分）</td><td className="border border-slate-200 px-3 py-2">720万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,040,652</td><td className="border border-slate-200 px-3 py-2 text-right">312,700</td><td className="border border-slate-200 px-3 py-2 text-right">393,300</td><td className="border border-slate-200 px-3 py-2 text-right">5,453,348</td><td className="border border-slate-200 px-3 py-2 text-right">75.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与にかかる社会保険料は、支給額を標準賞与額として計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与が2か月分から3か月分に増えると、合計所得金額が489万円を超え、所得税の基礎控除が104万円から67万円に下がります（令和8年分・令和9年分、国税庁 No.1199）。このため、額面が45万円増えても手取りの増加は28万494円でした。年収から手取りを調べる場合は、<Link href="/knowledge/take-home-550man/" className="text-blue-600 hover:underline">年収550万円の手取り</Link>・<Link href="/knowledge/take-home-650man/" className="text-blue-600 hover:underline">年収650万円の手取り</Link>・<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>をご覧ください。
          </p>
        </section>

        <section id="reverse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りで45万円を受け取るために必要な月収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「手取り45万円」は、額面の月収45万円とは異なります。当サイトの計算では、40歳未満・扶養なし・住民税ありの場合、給与明細の手取りが45万円に届くのは月収約59万9,000円（手取り45万122円、標準報酬月額59万円）です。住民税がかからない月であれば、月収約55万5,000円（手取り45万141円）で届きます。転職の希望条件を伝えるときは、額面と手取りのどちらの金額かを明示すると、行き違いを防げます。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def month(m, std, gensen):  # gensen＝令和9年分 月額表（甲欄・扶養0人）の税額
    soc = sum(half(D(std) * D(r) / 2) for r in ("0.0985", "0.0023", "0.183"))
    soc += half(D(m) * D("0.005"))
    g = m * 12
    kyuyo = int(g // 4000 * 4000 * D("0.8")) - 440000    # 年収360万円超660万円以下
    t = (kyuyo - soc * 12 - 1040000) // 1000 * 1000      # 基礎控除104万円
    base = int(t * D("0.05")) if t < 1950000 else int(t * D("0.10")) - 97500
    itax = int(base * D("1.021")) // 100 * 100
    r = (kyuyo - soc * 12 - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    slip = m - soc - gensen                              # 住民税がない月
    return soc, itax, res, slip, round(slip - res / 12), g - soc * 12 - itax - res
for m, s, g in [(424000, 410000, 12370), (425000, 440000, 12130), (440000, 440000, 13350),
                (450000, 440000, 14090), (454000, 440000, 14580), (455000, 470000, 14330),
                (460000, 470000, 14580)]:
    print(m, month(m, s, g))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`424000 (60298, 95200, 250000, 351332, 330499, 4019224)
425000 (64561, 93100, 246000, 348309, 327809, 3986168)
440000 (64636, 101300, 260200, 362014, 340331, 4142868)
450000 (64686, 111000, 269700, 371224, 348749, 4243068)
454000 (64706, 114900, 273500, 374714, 351922, 4283128)
455000 (68967, 110700, 269500, 371703, 349245, 4252196)
460000 (68992, 115600, 274200, 376428, 353578, 4302296)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、月収、社会保険料（月）、所得税（年税額）、住民税（年額）、手取り（住民税なしの月）、手取り（住民税ありの月）、年間の手取りの順です。2026年12月27日に Python 3 で実行しました。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月27日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「No.2260 所得税の税率」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収35万円の手取り", href: "/knowledge/net-monthly-35man/" },
              { name: "月収60万円の手取り", href: "/knowledge/net-monthly-60man/" },
              { name: "手取り40万円に必要な年収", href: "/knowledge/net-40man-annual-income/" },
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
