import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "月収35万円の手取りは約27.4万円｜住民税なしの月は約29.0万円、扶養・年齢別に計算【2026年】";
const DESCRIPTION =
  "額面の月収35万円の手取りを、令和8年度の保険料率と令和9年分の源泉徴収税額表で当サイトが計算しました。独身・40歳未満で約27.4万円、住民税がかからない月は約29.0万円です。月収34.9万円より手取りが減る理由と、賞与込みの年収別の手取りも示します。";
const URL = "/knowledge/net-monthly-35man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "月収35万円の手取り（年齢・扶養別）" },
  { id: "first-year", label: "住民税がかからない月と、かかる月の違い" },
  { id: "boundary", label: "月収34万円・36万円との比較と、等級の境目" },
  { id: "annual", label: "賞与込みの年収と年間の手取り" },
  { id: "reverse", label: "手取りで35万円を受け取るために必要な月収" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月収35万円の手取りはいくらですか？",
    a: "東京都・独身・40歳未満・協会けんぽ加入の場合、住民税が引かれる月は約27.4万円（27万3,839円）、引かれない月は約29.0万円（28万9,506円）です。40〜64歳では、それぞれ約27.1万円、約28.7万円です（当サイト算出）。",
  },
  {
    q: "月収35万円の年収はいくらですか？",
    a: "賞与がなければ420万円です。賞与が年2か月分であれば490万円、年4か月分であれば560万円です。年間の手取りは、40歳未満・扶養なしの場合、それぞれ約331万円、約384万円、約436万円です（当サイト算出）。",
  },
  {
    q: "月収35万円から引かれる税金と社会保険料はいくらですか？",
    a: "40歳未満・扶養なしの場合、社会保険料が5万2,834円、所得税が7,660円（令和9年分の月額表）、住民税が約1万5,667円で、合計約7万6,161円です。",
  },
  {
    q: "月収34万9,000円から35万円に上がると、手取りは増えますか？",
    a: "当サイトの計算では減ります。月収35万円から標準報酬月額が34万円から36万円の等級に上がるため、住民税が引かれる月の手取りは約1,500円、年間の手取りは1万8,316円少なくなります。月収35万2,000円で、月収34万9,000円の年間の手取りを上回ります。",
  },
  {
    q: "東京都以外に住んでいると手取りは変わりますか？",
    a: "変わります。協会けんぽの健康保険料率は都道府県支部ごとに異なり、住民税の均等割の額も自治体によって異なる場合があります。勤務先が健康保険組合に加入している場合は、その組合の保険料率で計算します。",
  },
];

export default function NetMonthly35manPage() {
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
          { name: "月収35万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">月収35万円の手取りは約27.4万円｜住民税の有無・年齢・扶養別に当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月収35万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なし・40歳未満の会社員（協会けんぽ加入）の場合、月収35万円の給与明細の手取りは約27.4万円（27万3,839円）です。住民税がかからない入社1年目などの月は約29.0万円（28万9,506円）です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月差し引かれる額は、社会保険料5万2,834円、所得税7,660円、住民税約1万5,667円です</li>
              <li>・40〜64歳では介護保険料が加わり、手取りは約27.1万円（27万1,325円）です</li>
              <li>・月収35万円は標準報酬月額36万円の等級の下限にあたり、月収34万9,000円より毎月の手取りが約1,500円少なくなります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の「月給35万円」は、税金と社会保険料が引かれる前の額面です。本記事では、給与明細の手取りと、年末調整を含めた年間の手取りを分けて計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算方法は<Link href="/knowledge/net-monthly-30man/" className="text-blue-600 hover:underline">月収30万円の手取り</Link>・<Link href="/knowledge/net-monthly-25man/" className="text-blue-600 hover:underline">月収25万円の手取り</Link>と同じです。同じプログラムで月収30万円を計算し、月収30万円のページの値（住民税ありの月23万7,228円、なしの月24万9,770円）と一致することを確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（給与所得控除・基礎控除・所得税の税率）",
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
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">額面の月収35万円を毎月支給。通勤手当など非課税の手当は含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">標準報酬月額</td><td className="border border-slate-200 px-3 py-2">36万円（報酬月額35万円以上37万円未満）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、支援金 0.23％（労使折半）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">毎月の所得税</td><td className="border border-slate-200 px-3 py-2">令和9年分（2027年1月から適用）の月額表・甲欄。社会保険料等控除後29万7,166円の行（29万6,000円以上29万9,000円未満）</td><td className="border border-slate-200 px-3 py-2">国税庁 源泉徴収税額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年税額</td><td className="border border-slate-200 px-3 py-2">給与所得控除128万円（年収420万円×20％＋44万円）、基礎控除104万円（令和8年分・令和9年分）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410・No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">東京都特別区。所得割10％、基礎控除43万円、均等割と森林環境税で5,000円</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収35万円の手取り（年齢・扶養別）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額）</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養なし</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満 扶養1人</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 扶養なし</th><th className="border border-slate-200 px-3 py-2 text-right">40〜64歳 扶養1人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">17,730</td><td className="border border-slate-200 px-3 py-2 text-right">17,730</td><td className="border border-slate-200 px-3 py-2 text-right">20,646</td><td className="border border-slate-200 px-3 py-2 text-right">20,646</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">414</td><td className="border border-slate-200 px-3 py-2 text-right">414</td><td className="border border-slate-200 px-3 py-2 text-right">414</td><td className="border border-slate-200 px-3 py-2 text-right">414</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">32,940</td><td className="border border-slate-200 px-3 py-2 text-right">32,940</td><td className="border border-slate-200 px-3 py-2 text-right">32,940</td><td className="border border-slate-200 px-3 py-2 text-right">32,940</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">1,750</td><td className="border border-slate-200 px-3 py-2 text-right">1,750</td><td className="border border-slate-200 px-3 py-2 text-right">1,750</td><td className="border border-slate-200 px-3 py-2 text-right">1,750</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">52,834</td><td className="border border-slate-200 px-3 py-2 text-right">52,834</td><td className="border border-slate-200 px-3 py-2 text-right">55,750</td><td className="border border-slate-200 px-3 py-2 text-right">55,750</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（令和9年分の月額表）</td><td className="border border-slate-200 px-3 py-2 text-right">7,660</td><td className="border border-slate-200 px-3 py-2 text-right">6,030</td><td className="border border-slate-200 px-3 py-2 text-right">7,550</td><td className="border border-slate-200 px-3 py-2 text-right">5,930</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税（年税額÷12）</td><td className="border border-slate-200 px-3 py-2 text-right">約15,667</td><td className="border border-slate-200 px-3 py-2 text-right">約12,708</td><td className="border border-slate-200 px-3 py-2 text-right">約15,375</td><td className="border border-slate-200 px-3 py-2 text-right">約12,417</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税あり</td><td className="border border-slate-200 px-3 py-2 text-right">273,839</td><td className="border border-slate-200 px-3 py-2 text-right">278,428</td><td className="border border-slate-200 px-3 py-2 text-right">271,325</td><td className="border border-slate-200 px-3 py-2 text-right">275,903</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与明細の手取り：住民税なし</td><td className="border border-slate-200 px-3 py-2 text-right">289,506</td><td className="border border-slate-200 px-3 py-2 text-right">291,136</td><td className="border border-slate-200 px-3 py-2 text-right">286,700</td><td className="border border-slate-200 px-3 py-2 text-right">288,320</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間の手取り（賞与なし・年収420万円）</td><td className="border border-slate-200 px-3 py-2 text-right">3,314,492</td><td className="border border-slate-200 px-3 py-2 text-right">3,369,392</td><td className="border border-slate-200 px-3 py-2 text-right">3,284,700</td><td className="border border-slate-200 px-3 py-2 text-right">3,339,600</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月25日、Pythonで計算、単位：円）。扶養1人は、70歳未満の控除対象配偶者または一般の控除対象扶養親族が1人いる場合です。16歳未満の子どもは扶養控除の対象に含まれません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間の手取り331万4,492円を12で割ると約27万6,208円で、給与明細の手取りより約2,400円多くなります。毎月の所得税は概算で差し引かれ、年末調整で年税額6万3,500円との差の約2万8,420円が戻る計算のためです。
          </p>
        </section>

        <section id="first-year" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">住民税がかからない月と、かかる月の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は前年の所得に対して課され、会社員は6月から翌年5月までの給与から天引きされます（東京都主税局）。前年に所得がなかった新卒1年目などは住民税が引かれず、月収35万円の手取りは28万9,506円です。前年も月収35万円だった場合は、月約1万5,667円が引かれ、27万3,839円となります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職した場合は、前の勤務先で得た所得に対する住民税が続きます。前職の年収が高かった方は、月収35万円でも本記事の計算より手取りが少なくなります。転職した年の住民税の払い方は<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収34万円・36万円との比較と、等級の境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽの保険料額表では、標準報酬月額34万円の等級が報酬月額33万円以上35万円未満、36万円の等級が35万円以上37万円未満です。月収35万円は36万円の等級のちょうど下限にあたるため、月収34万9,000円よりも社会保険料が月2,843円多くなります（40歳未満・扶養なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">給与明細の手取り（住民税あり）</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">340,000</td><td className="border border-slate-200 px-3 py-2 text-right">340,000</td><td className="border border-slate-200 px-3 py-2 text-right">49,946</td><td className="border border-slate-200 px-3 py-2 text-right">267,464</td><td className="border border-slate-200 px-3 py-2 text-right">3,238,448</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">349,000</td><td className="border border-slate-200 px-3 py-2 text-right">340,000</td><td className="border border-slate-200 px-3 py-2 text-right">49,991</td><td className="border border-slate-200 px-3 py-2 text-right">275,374</td><td className="border border-slate-200 px-3 py-2 text-right">3,332,808</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">350,000</td><td className="border border-slate-200 px-3 py-2 text-right">360,000</td><td className="border border-slate-200 px-3 py-2 text-right">52,834</td><td className="border border-slate-200 px-3 py-2 text-right">273,839</td><td className="border border-slate-200 px-3 py-2 text-right">3,314,492</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">352,000</td><td className="border border-slate-200 px-3 py-2 text-right">360,000</td><td className="border border-slate-200 px-3 py-2 text-right">52,844</td><td className="border border-slate-200 px-3 py-2 text-right">275,563</td><td className="border border-slate-200 px-3 py-2 text-right">3,335,372</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">360,000</td><td className="border border-slate-200 px-3 py-2 text-right">360,000</td><td className="border border-slate-200 px-3 py-2 text-right">52,884</td><td className="border border-slate-200 px-3 py-2 text-right">282,658</td><td className="border border-slate-200 px-3 py-2 text-right">3,419,492</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">369,000</td><td className="border border-slate-200 px-3 py-2 text-right">360,000</td><td className="border border-slate-200 px-3 py-2 text-right">52,929</td><td className="border border-slate-200 px-3 py-2 text-right">290,446</td><td className="border border-slate-200 px-3 py-2 text-right">3,513,952</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">370,000</td><td className="border border-slate-200 px-3 py-2 text-right">380,000</td><td className="border border-slate-200 px-3 py-2 text-right">55,772</td><td className="border border-slate-200 px-3 py-2 text-right">288,811</td><td className="border border-slate-200 px-3 py-2 text-right">3,495,636</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。住民税は、同じ月収が前年も12か月続いた場合の年税額を12で割った額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収35万円の年間の手取りは、月収34万9,000円の場合より1万8,316円少なく、上回るのは月収35万2,000円からです。月収34万円と比べると、額面は月1万円多いものの、給与明細の手取りの差は6,375円にとどまります。同じ等級内の月収36万円では、月収35万円より手取りが8,819円多くなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準報酬月額は原則として4〜6月の報酬の平均で決まり、残業代や通勤手当も含まれます。基本給が34万円台でも、手当を含めた報酬が35万円以上であれば36万円の等級になる点にご注意ください。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与込みの年収と年間の手取り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月収35万円の年収は、賞与なしで420万円です。賞与がある場合の年間の手取りは次のとおりです（40歳未満・扶養なし、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">賞与</th><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">所得税</th><th className="border border-slate-200 px-3 py-2 text-right">住民税</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り</th><th className="border border-slate-200 px-3 py-2 text-right">手取り率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">420万円</td><td className="border border-slate-200 px-3 py-2 text-right">634,008</td><td className="border border-slate-200 px-3 py-2 text-right">63,500</td><td className="border border-slate-200 px-3 py-2 text-right">188,000</td><td className="border border-slate-200 px-3 py-2 text-right">3,314,492</td><td className="border border-slate-200 px-3 py-2 text-right">78.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35万円×2回（計2か月分）</td><td className="border border-slate-200 px-3 py-2">490万円</td><td className="border border-slate-200 px-3 py-2 text-right">736,836</td><td className="border border-slate-200 px-3 py-2 text-right">86,900</td><td className="border border-slate-200 px-3 py-2 text-right">233,700</td><td className="border border-slate-200 px-3 py-2 text-right">3,842,564</td><td className="border border-slate-200 px-3 py-2 text-right">78.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">52.5万円×2回（計3か月分）</td><td className="border border-slate-200 px-3 py-2">525万円</td><td className="border border-slate-200 px-3 py-2 text-right">788,252</td><td className="border border-slate-200 px-3 py-2 text-right">98,500</td><td className="border border-slate-200 px-3 py-2 text-right">256,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,106,748</td><td className="border border-slate-200 px-3 py-2 text-right">78.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">70万円×2回（計4か月分）</td><td className="border border-slate-200 px-3 py-2">560万円</td><td className="border border-slate-200 px-3 py-2 text-right">839,668</td><td className="border border-slate-200 px-3 py-2 text-right">120,900</td><td className="border border-slate-200 px-3 py-2 text-right">279,500</td><td className="border border-slate-200 px-3 py-2 text-right">4,359,932</td><td className="border border-slate-200 px-3 py-2 text-right">77.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与にかかる社会保険料は、支給額を標準賞与額として計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の「賞与年2回」は、支給額を約束する記載とは限りません。前年度の支給実績と、入社1年目の支給対象期間を確認すると、年収を見積もりやすくなります。年収から手取りを調べる場合は、<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>・<Link href="/knowledge/take-home-450man/" className="text-blue-600 hover:underline">年収450万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>をご覧ください。
          </p>
        </section>

        <section id="reverse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りで35万円を受け取るために必要な月収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「手取り35万円」は、額面の月収35万円とは異なります。当サイトの計算では、40歳未満・扶養なし・住民税ありの場合、給与明細の手取りが35万円に届くのは月収約45万2,000円（手取り35万341円、標準報酬月額44万円）です。住民税がかからない月であれば、月収約42万3,000円（手取り35万337円）で届きます。転職の希望条件を伝えるときは、額面と手取りのどちらの金額かを明示すると、行き違いを防げます。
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
    kyuyo = (int(g // 4000 * 4000 * D("0.7")) - 80000 if g <= 3600000
             else int(g // 4000 * 4000 * D("0.8")) - 440000)
    t = (kyuyo - soc * 12 - 1040000) // 1000 * 1000    # 基礎控除104万円
    itax = int(int(t * D("0.05")) * D("1.021")) // 100 * 100
    r = (kyuyo - soc * 12 - 430000) // 1000 * 1000
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    slip = m - soc - gensen                            # 住民税がない月
    return soc, itax, res, slip, round(slip - res / 12), g - soc * 12 - itax - res
for m, s, g in [(340000, 340000, 7440), (349000, 340000, 7760), (350000, 360000, 7660),
                (352000, 360000, 7760), (360000, 360000, 8000)]:
    print(m, month(m, s, g))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`340000 (49946, 60400, 181800, 282614, 267464, 3238448)
349000 (49991, 64800, 190500, 291249, 275374, 3332808)
350000 (52834, 63500, 188000, 289506, 273839, 3314492)
352000 (52844, 64500, 190000, 291396, 275563, 3335372)
360000 (52884, 68400, 197500, 299116, 282658, 3419492)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、月収、社会保険料（月）、所得税（年税額）、住民税（年額）、手取り（住民税なしの月）、手取り（住民税ありの月）、年間の手取りの順です。2026年12月25日に Python 3 で実行しました。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収30万円の手取り", href: "/knowledge/net-monthly-30man/" },
              { name: "月収25万円の手取り", href: "/knowledge/net-monthly-25man/" },
              { name: "年収400万円の手取り", href: "/knowledge/take-home-400man/" },
              { name: "手取り40万円に必要な年収", href: "/knowledge/net-40man-annual-income/" },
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
