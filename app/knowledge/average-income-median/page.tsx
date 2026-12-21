import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "平均年収はおかしい？中央値は約420万円の推計、約6割が平均487万円以下になる理由を公的統計で確認【2026年】";
const DESCRIPTION =
  "平均年収486.6万円が実感より高く見える理由を、国税庁の給与階級別の人数から当サイトが計算しました。中央値の推計は約420万円で、約6割の人が平均以下です。男女別とIT業界（情報通信業）の値も示します。";
const URL = "/knowledge/average-income-median/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "distribution", label: "年収の分布：約6割が平均以下" },
  { id: "median", label: "平均と中央値の比較（男女別・情報通信業）" },
  { id: "reason", label: "平均が高く見える3つの理由" },
  { id: "sources-differ", label: "調査によって平均年収が違う理由" },
  { id: "use", label: "自分の年収と比べるときの見方" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "平均年収はなぜ実感より高いのですか？",
    a: "平均は、一部の高い年収に引き上げられるためです。国税庁の令和7年分の調査では、平均486.6万円に対し、中央値の推計は約420万円で、約6割の人が平均以下です（当サイト算出）。",
  },
  {
    q: "日本の年収の中央値はいくらですか？",
    a: "国税庁の民間給与実態統計調査の給与階級別の人数から当サイトが推計すると、約420万円です。男性は約513万円、女性は約304万円です。調査そのものに中央値の掲載はないため、目安としてご覧ください。",
  },
  {
    q: "平均年収にパートやアルバイトは含まれますか？",
    a: "国税庁の民間給与実態統計調査では、1年を通じて勤務したパート・アルバイトの方も平均に含まれます。厚生労働省の賃金構造基本統計調査の一般労働者の値には、短時間労働者は含まれません。",
  },
  {
    q: "IT業界の年収の中央値はいくらですか？",
    a: "国税庁の調査の情報通信業について、給与階級別の人数から当サイトが推計すると約600万円です。平均は681.9万円です。情報通信業には、エンジニア以外の事務職や営業職も含まれます。",
  },
];

export default function AverageIncomeMedianPage() {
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
          { name: "平均年収と中央値" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">平均年収はおかしい？実感より高くなる理由を公的統計で確認</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】平均年収がおかしいと感じる理由</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>平均年収の計算が誤っているわけではありません。国税庁の令和7年分の調査では平均486.6万円ですが、真ん中の人の年収（中央値）は約420万円と推計され、約6割の人は平均以下です（当サイト算出）。一部の高い年収が平均を引き上げています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・人数が最も多い階級は「300万円超400万円以下」（15.5％）で、平均の486.6万円より低い位置にあります</li>
              <li>・年収1,500万円を超える人は1.9％ですが、給与総額の9.0％を占めます。この層を除くと平均は約451万円に下がります</li>
              <li>・情報通信業は平均681.9万円、中央値の推計は約600万円です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            ニュースなどで見る「日本の平均年収」は、国税庁の民間給与実態統計調査の値であることが多くあります。本記事では、同じ調査の「給与階級別の人数」を使い、平均と実感がずれる理由を計算で確かめました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年齢別の平均は<Link href="/knowledge/average-income-35/" className="text-blue-600 hover:underline">35歳の平均年収</Link>・<Link href="/knowledge/average-income-40s/" className="text-blue-600 hover:underline">40代の平均年収</Link>、月収の平均は<Link href="/knowledge/average-monthly-income/" className="text-blue-600 hover:underline">平均月収</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "国税庁 令和7年分 民間給与実態統計調査（e-Stat掲載の統計表）",
            "厚生労働省 令和7年賃金構造基本統計調査",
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

        <section id="distribution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収の分布：約6割が平均以下</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の令和7年分 民間給与実態統計調査では、1年を通じて勤務した給与所得者は5,163万594人、平均給与は486.6万円です。年収の階級ごとの人数は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収の階級</th><th className="border border-slate-200 px-3 py-2 text-right">人数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th><th className="border border-slate-200 px-3 py-2 text-right">低い方からの累計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">100万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">370万3,056人</td><td className="border border-slate-200 px-3 py-2 text-right">7.2％</td><td className="border border-slate-200 px-3 py-2 text-right">7.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100万円超200万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">582万4,931人</td><td className="border border-slate-200 px-3 py-2 text-right">11.3％</td><td className="border border-slate-200 px-3 py-2 text-right">18.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">200万円超300万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">674万5,640人</td><td className="border border-slate-200 px-3 py-2 text-right">13.1％</td><td className="border border-slate-200 px-3 py-2 text-right">31.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">300万円超400万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">798万6,672人</td><td className="border border-slate-200 px-3 py-2 text-right">15.5％</td><td className="border border-slate-200 px-3 py-2 text-right">47.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">400万円超500万円以下（平均と中央値が入る階級）</td><td className="border border-slate-200 px-3 py-2 text-right">791万7,759人</td><td className="border border-slate-200 px-3 py-2 text-right">15.3％</td><td className="border border-slate-200 px-3 py-2 text-right">62.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">500万円超600万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">614万4,924人</td><td className="border border-slate-200 px-3 py-2 text-right">11.9％</td><td className="border border-slate-200 px-3 py-2 text-right">74.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">600万円超700万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">403万5,252人</td><td className="border border-slate-200 px-3 py-2 text-right">7.8％</td><td className="border border-slate-200 px-3 py-2 text-right">82.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">700万円超800万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">277万6,867人</td><td className="border border-slate-200 px-3 py-2 text-right">5.4％</td><td className="border border-slate-200 px-3 py-2 text-right">87.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">800万円超900万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">183万3,950人</td><td className="border border-slate-200 px-3 py-2 text-right">3.6％</td><td className="border border-slate-200 px-3 py-2 text-right">91.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">900万円超1,000万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">126万6,070人</td><td className="border border-slate-200 px-3 py-2 text-right">2.5％</td><td className="border border-slate-200 px-3 py-2 text-right">93.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000万円超1,500万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">242万2,426人</td><td className="border border-slate-200 px-3 py-2 text-right">4.7％</td><td className="border border-slate-200 px-3 py-2 text-right">98.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,500万円超2,000万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">60万9,530人</td><td className="border border-slate-200 px-3 py-2 text-right">1.2％</td><td className="border border-slate-200 px-3 py-2 text-right">99.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2,000万円超2,500万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">16万7,273人</td><td className="border border-slate-200 px-3 py-2 text-right">0.3％</td><td className="border border-slate-200 px-3 py-2 text-right">99.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2,500万円超</td><td className="border border-slate-200 px-3 py-2 text-right">19万6,243人</td><td className="border border-slate-200 px-3 py-2 text-right">0.4％</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁「令和7年分 民間給与実態統計調査」第3表 その1（2026年12月22日取得）。割合と累計は当サイト算出です。四捨五入のため、割合の合計は累計と一致しない場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収400万円以下の人が47.0％、500万円以下の人が62.3％です。平均の486.6万円は400万円超500万円以下の階級に入るため、平均以下の人は少なくとも47.0％、多くても62.3％となります。階級の中で人が均等に並んでいると仮定すると、約60.3％です。
          </p>
        </section>

        <section id="median" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">平均と中央値の比較（男女別・情報通信業）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            中央値は、年収の低い順に並べたときに真ん中に来る人の値です。国税庁のこの表に中央値の掲載はないため、真ん中の人が入る階級の中を人数で按分して、当サイトが推計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">平均給与（国税庁）</th><th className="border border-slate-200 px-3 py-2 text-right">中央値の推計</th><th className="border border-slate-200 px-3 py-2 text-right">差</th><th className="border border-slate-200 px-3 py-2 text-right">平均以下の人の割合（推計）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">486.6万円</td><td className="border border-slate-200 px-3 py-2 text-right">約420万円</td><td className="border border-slate-200 px-3 py-2 text-right">約67万円</td><td className="border border-slate-200 px-3 py-2 text-right">約60％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性</td><td className="border border-slate-200 px-3 py-2 text-right">596.7万円</td><td className="border border-slate-200 px-3 py-2 text-right">約513万円</td><td className="border border-slate-200 px-3 py-2 text-right">約83万円</td><td className="border border-slate-200 px-3 py-2 text-right">約62％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">女性</td><td className="border border-slate-200 px-3 py-2 text-right">341.8万円</td><td className="border border-slate-200 px-3 py-2 text-right">約304万円</td><td className="border border-slate-200 px-3 py-2 text-right">約38万円</td><td className="border border-slate-200 px-3 py-2 text-right">約57％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">681.9万円</td><td className="border border-slate-200 px-3 py-2 text-right">約600万円</td><td className="border border-slate-200 px-3 py-2 text-right">約82万円</td><td className="border border-slate-200 px-3 py-2 text-right">約60％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">中央値と割合は当サイトの推計です（全体419.6万円、男性513.4万円、女性303.7万円、情報通信業599.9万円）。出典：同調査 第3表 その1、第9表 その1。推計値は階級内の人数の偏りによって実際の値とずれます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれの区分でも、中央値は平均を下回ります。情報通信業では年収600万円以下の人がちょうど50.0％でした。IT業界で働く方が自分の年収の位置を確かめる場合は、平均の681.9万円だけでなく、約600万円という真ん中の目安もあわせてご覧ください。
          </p>
        </section>

        <section id="reason" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">平均が高く見える3つの理由</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">1．年収の高い人が平均を引き上げる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            平均は給与総額を人数で割った値のため、少数の高い年収の影響を受けます。年収の高い層を除いて計算し直すと、平均は次のように変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">計算の対象</th><th className="border border-slate-200 px-3 py-2 text-right">除いた人の割合</th><th className="border border-slate-200 px-3 py-2 text-right">除いた人が占める給与総額の割合</th><th className="border border-slate-200 px-3 py-2 text-right">平均給与</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全員</td><td className="border border-slate-200 px-3 py-2 text-right">―</td><td className="border border-slate-200 px-3 py-2 text-right">―</td><td className="border border-slate-200 px-3 py-2 text-right">486.6万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2,500万円超を除く</td><td className="border border-slate-200 px-3 py-2 text-right">0.4％</td><td className="border border-slate-200 px-3 py-2 text-right">3.3％</td><td className="border border-slate-200 px-3 py-2 text-right">472.2万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,500万円超を除く</td><td className="border border-slate-200 px-3 py-2 text-right">1.9％</td><td className="border border-slate-200 px-3 py-2 text-right">9.0％</td><td className="border border-slate-200 px-3 py-2 text-right">451.5万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000万円超を除く</td><td className="border border-slate-200 px-3 py-2 text-right">6.6％</td><td className="border border-slate-200 px-3 py-2 text-right">20.4％</td><td className="border border-slate-200 px-3 py-2 text-right">414.5万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。出典：同調査 第3表 その1の人数と給与総額。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収1,000万円を超える6.6％の人が、給与総額の約2割を受け取っています。この層を除いた平均は414.5万円で、中央値の推計に近い水準になります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">2．平均に含まれる人の範囲が決まっている</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            486.6万円は「1年を通じて勤務した人」だけの平均です。年の途中で就職・退職した1年未満勤続の人（916万4,882人、平均131.2万円）は含まれていません。両方を合わせて計算すると、平均は約433万円です（当サイト算出）。一方で、1年を通じて勤務したパート・アルバイトの方は486.6万円の計算に含まれます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">3．男女・雇用形態・業種の違いが1つの数字にまとめられている</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            男性の平均は596.7万円、女性は341.8万円で、255万円ほどの差があります。全体の平均は、どちらの人にとっても実感から離れた値になりやすいといえます。雇用形態別の差は<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link>、業種別の差は<Link href="/salary/industry-salary/" className="text-blue-600 hover:underline">業界別のエンジニア年収</Link>でご確認いただけます。
          </p>
        </section>

        <section id="sources-differ" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">調査によって平均年収が違う理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「平均年収」と紹介される数字は、調査によって対象者と計算方法が異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">数字</th><th className="border border-slate-200 px-3 py-2 text-left">調査</th><th className="border border-slate-200 px-3 py-2 text-left">対象と計算方法</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">486.6万円</td><td className="border border-slate-200 px-3 py-2">国税庁 民間給与実態統計調査（令和7年分）</td><td className="border border-slate-200 px-3 py-2">民間の事業所に1年を通じて勤務した給与所得者。パート・アルバイトを含みます。2025年の給与総額÷人数</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">545.6万円</td><td className="border border-slate-200 px-3 py-2">厚生労働省 賃金構造基本統計調査（令和7年）</td><td className="border border-slate-200 px-3 py-2">企業規模10人以上の一般労働者。短時間労働者は含みません。きまって支給する現金給与額37万500円×12＋年間賞与等100万9,600円（当サイト算出）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職サービスの公表値</td><td className="border border-slate-200 px-3 py-2">各社の集計</td><td className="border border-slate-200 px-3 py-2">そのサービスの登録者などが対象です。年齢や職種の構成が公的統計と異なります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁 同調査 第3表、厚生労働省 令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つの公的統計の間でも、約59万円の差があります。対象者の範囲（短時間労働者や小規模な事業所を含むか）と計算方法が異なるためです。年収を比べるときは、同じ調査・同じ区分の数字どうしで比べる必要があります。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自分の年収と比べるときの見方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>中央値と比べる</strong>：全体の真ん中にいるかどうかは、平均の487万円ではなく約420万円を目安にします</li>
            <li><strong>年齢をそろえる</strong>：年齢が上がるほど平均は高くなります。5歳刻みの平均は<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳</Link>・<Link href="/knowledge/average-income-35/" className="text-blue-600 hover:underline">35歳</Link>・<Link href="/knowledge/average-income-40s/" className="text-blue-600 hover:underline">40代</Link>・<Link href="/knowledge/average-income-50s/" className="text-blue-600 hover:underline">50代</Link>の各記事に掲載しています</li>
            <li><strong>職種をそろえる</strong>：同じ年齢でも職種による差があります。IT職は<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>をご覧ください</li>
            <li><strong>額面どうしで比べる</strong>：統計の年収は、税金と社会保険料を引く前の額です。手取りと比べると低く感じます。<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>で換算できます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職で希望年収を決める際も、全体の平均を根拠にすると、応募先の職種や地域の水準とずれることがあります。求人票の年収幅と、同じ職種・年齢の統計を根拠にすることをおすすめします。考え方は<Link href="/knowledge/market-value/" className="text-blue-600 hover:underline">市場価値の調べ方</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            中央値の推計と、平均以下の人の割合は、次のプログラムで計算しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# 国税庁 令和7年分 第3表（1年を通じて勤務した給与所得者・男女計）
upper = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1500, 2000, 2500]
people = [3703056, 5824931, 6745640, 7986672, 7917759, 6144924, 4035252,
          2776867, 1833950, 1266070, 2422426, 609530, 167273, 196243]
average = 486.6
total = sum(people)

def median():                       # 真ん中の人が入る階級の中を直線で按分
    acc, low = 0, 0
    for u, n in zip(upper, people):
        if acc + n >= total / 2:
            return low + (total / 2 - acc) / n * (u - low)
        acc, low = acc + n, u

def share_below(x):                 # 年収x万円以下の人の割合
    acc, low = 0, 0
    for u, n in zip(upper, people):
        if x <= u:
            return (acc + n * (x - low) / (u - low)) / total * 100
        acc, low = acc + n, u

print("合計人数", total)
print("中央値の推計（万円）", round(median(), 1))
print("平均以下の割合（％）", round(share_below(average), 1))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`合計人数 51630593
中央値の推計（万円） 419.6
平均以下の割合（％） 60.3`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月22日に Python 3 で実行しました。階級別の人数の合計は、四捨五入のため統計表の計（51,630,594人）と1人異なります。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月22日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第3表 給与階級別の総括表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505068&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505068&fileKind=0</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第9表 業種別及び給与階級別（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505074&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505074&fileKind=0</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "平均月収はいくら？", href: "/knowledge/average-monthly-income/" },
              { name: "男女別の平均年収", href: "/knowledge/average-income-gender/" },
              { name: "40代の平均年収", href: "/knowledge/average-income-40s/" },
              { name: "エンジニアの給料は安いのか", href: "/knowledge/engineer-low-salary/" },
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
