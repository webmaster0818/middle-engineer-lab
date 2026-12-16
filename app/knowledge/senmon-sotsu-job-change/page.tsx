import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "専門卒の転職データ｜IT業界の年代別年収と大卒との差、転職で賃金が上がった割合を集計【2026年】";
const DESCRIPTION =
  "専門卒（専門学校卒）の転職を、厚生労働省の令和7年の調査2種類から当サイトが集計しました。転職で賃金が増えた割合は44.4％です。IT業界の年代別年収と大卒との差、職種・企業規模・雇用形態の違いも掲載しています。";
const URL = "/knowledge/senmon-sotsu-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "wage", label: "転職で賃金が上がった割合（学歴別）" },
  { id: "income", label: "IT業界の専門卒の年収（年代別・大卒との差）" },
  { id: "job", label: "転職先の職種・産業・企業規模" },
  { id: "reason", label: "転職先を選んだ理由" },
  { id: "action", label: "データから考える転職の進め方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "専門卒は転職で不利ですか？",
    a: "応募できる求人や企業規模の面で差が生じることはありますが、一律に不利とはいえません。厚生労働省の令和7年転職者実態調査では、専門学校卒の転職者の44.4％が転職で賃金が増えたと回答し、減った人の32.2％を上回っています。",
  },
  {
    q: "IT業界の専門卒の年収はいくらですか？",
    a: "令和7年賃金構造基本統計調査から当サイトが算出した情報通信業・専門学校卒の年収の目安は、30〜34歳で約496万円、40〜44歳で約620万円、50〜54歳で約704万円です。エンジニア以外の職種も含む値です。",
  },
  {
    q: "専門卒と大卒の年収の差はどのくらいですか？",
    a: "情報通信業では、25〜29歳で約68万円、35〜39歳で約142万円、45〜49歳で約227万円です（当サイト算出）。役職や企業規模の違いも含まれるため、学歴だけによる差ではありません。",
  },
  {
    q: "専門卒で大企業に転職できますか？",
    a: "専門学校卒の転職者のうち、19.6％が1,000人以上の企業に転職しています（令和7年転職者実態調査）。大学卒は27.6％です。応募資格に「大卒以上」とある求人もあるため、募集要項の確認が必要です。",
  },
];

export default function SenmonSotsuJobChangePage() {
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
          { name: "専門卒の転職データ" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">専門卒の転職データ｜IT業界の年代別年収と大卒との差、転職で賃金が上がった割合</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】専門卒の転職の実態</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省の令和7年転職者実態調査では、専門学校卒の転職者のうち、転職で賃金が増えた人は44.4％、減った人は32.2％でした。増加の割合から減少の割合を引いた値はプラス12.2ポイントで、高校卒から大学院卒までの5区分の中で最も高くなっています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・情報通信業で働く専門学校卒の年収の目安は、30〜34歳で約496万円、40〜44歳で約620万円です（当サイト算出）</li>
              <li>・同じ情報通信業の大学卒と比べると、35〜39歳で約142万円、45〜49歳で約227万円低く、差は40代後半で大きくなります</li>
              <li>・専門学校卒の転職者は、49.0％が専門的・技術的な仕事に就いています（大学卒は33.1％）。ただし、医療・福祉への転職が44.6％を占めるため、ITに限った数値ではありません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「専門卒は転職で不利なのか」という疑問に対して、本記事では、厚生労働省の「転職者実態調査」と「賃金構造基本統計調査」の学歴別の数値を抜き出し、大学卒などと比較しました。IT業界の年収は、年代別に当サイトで算出しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここでの「専門卒」は、転職者実態調査では「専修学校（専門課程）」、賃金構造基本統計調査では「専門学校」の区分を指します。学歴不問の求人の見方は<Link href="/purpose/no-degree/" className="text-blue-600 hover:underline">学歴不問でエンジニア転職</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "厚生労働省 令和7年転職者実態調査（個人票）第7・9・11・12・13・16・30表",
            "厚生労働省 令和7年賃金構造基本統計調査 産業大分類 第1表",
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

        <section id="wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職で賃金が上がった割合（学歴別）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">最終学歴</th><th className="border border-slate-200 px-3 py-2 text-right">賃金が増加</th><th className="border border-slate-200 px-3 py-2 text-right">変わらない</th><th className="border border-slate-200 px-3 py-2 text-right">賃金が減少</th><th className="border border-slate-200 px-3 py-2 text-right">増減D.I.（増加－減少）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">高校</td><td className="border border-slate-200 px-3 py-2 text-right">39.0％</td><td className="border border-slate-200 px-3 py-2 text-right">22.4％</td><td className="border border-slate-200 px-3 py-2 text-right">37.8％</td><td className="border border-slate-200 px-3 py-2 text-right">1.2</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">専門学校（専修学校専門課程）</td><td className="border border-slate-200 px-3 py-2 text-right">44.4％</td><td className="border border-slate-200 px-3 py-2 text-right">22.3％</td><td className="border border-slate-200 px-3 py-2 text-right">32.2％</td><td className="border border-slate-200 px-3 py-2 text-right">12.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高専・短大</td><td className="border border-slate-200 px-3 py-2 text-right">38.6％</td><td className="border border-slate-200 px-3 py-2 text-right">26.3％</td><td className="border border-slate-200 px-3 py-2 text-right">34.6％</td><td className="border border-slate-200 px-3 py-2 text-right">4.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大学</td><td className="border border-slate-200 px-3 py-2 text-right">45.3％</td><td className="border border-slate-200 px-3 py-2 text-right">18.1％</td><td className="border border-slate-200 px-3 py-2 text-right">35.9％</td><td className="border border-slate-200 px-3 py-2 text-right">9.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大学院</td><td className="border border-slate-200 px-3 py-2 text-right">42.1％</td><td className="border border-slate-200 px-3 py-2 text-right">12.5％</td><td className="border border-slate-200 px-3 py-2 text-right">45.1％</td><td className="border border-slate-200 px-3 py-2 text-right">−3.0</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第16表（男女計）。無回答があるため合計は100％になりません。D.I.の単位はポイントです。中学卒の区分（増加48.0％・減少23.0％・D.I. 25.0）は表から除いています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門学校卒で賃金が増えた44.4％の内訳は、3割以上の増加が8.4％、1割以上3割未満が23.7％、1割未満が12.3％です。3割以上減った人は6.0％で、高校卒の12.7％、大学卒の10.0％より低くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この割合は、転職前の自分の賃金と比べた結果です。専門学校卒の賃金が大学卒より高いことを示すものではありません。
          </p>
        </section>

        <section id="income" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT業界の専門卒の年収（年代別・大卒との差）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年賃金構造基本統計調査の産業大分類「情報通信業」の数値から、年収の目安を「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」で算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業・専門学校卒</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業・大学卒</th><th className="border border-slate-200 px-3 py-2 text-right">差</th><th className="border border-slate-200 px-3 py-2 text-right">大学卒を100とした値</th><th className="border border-slate-200 px-3 py-2 text-right">全産業・専門学校卒</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">25〜29歳</td><td className="border border-slate-200 px-3 py-2 text-right">425万円</td><td className="border border-slate-200 px-3 py-2 text-right">494万円</td><td className="border border-slate-200 px-3 py-2 text-right">−68万円</td><td className="border border-slate-200 px-3 py-2 text-right">86</td><td className="border border-slate-200 px-3 py-2 text-right">410万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜34歳</td><td className="border border-slate-200 px-3 py-2 text-right">496万円</td><td className="border border-slate-200 px-3 py-2 text-right">573万円</td><td className="border border-slate-200 px-3 py-2 text-right">−78万円</td><td className="border border-slate-200 px-3 py-2 text-right">86</td><td className="border border-slate-200 px-3 py-2 text-right">437万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">544万円</td><td className="border border-slate-200 px-3 py-2 text-right">686万円</td><td className="border border-slate-200 px-3 py-2 text-right">−142万円</td><td className="border border-slate-200 px-3 py-2 text-right">79</td><td className="border border-slate-200 px-3 py-2 text-right">478万円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">620万円</td><td className="border border-slate-200 px-3 py-2 text-right">749万円</td><td className="border border-slate-200 px-3 py-2 text-right">−129万円</td><td className="border border-slate-200 px-3 py-2 text-right">83</td><td className="border border-slate-200 px-3 py-2 text-right">510万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">644万円</td><td className="border border-slate-200 px-3 py-2 text-right">870万円</td><td className="border border-slate-200 px-3 py-2 text-right">−227万円</td><td className="border border-slate-200 px-3 py-2 text-right">74</td><td className="border border-slate-200 px-3 py-2 text-right">530万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50〜54歳</td><td className="border border-slate-200 px-3 py-2 text-right">704万円</td><td className="border border-slate-200 px-3 py-2 text-right">891万円</td><td className="border border-slate-200 px-3 py-2 text-right">−187万円</td><td className="border border-slate-200 px-3 py-2 text-right">79</td><td className="border border-slate-200 px-3 py-2 text-right">568万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月17日）。出典：厚生労働省「令和7年賃金構造基本統計調査」産業大分類 第1表（企業規模10人以上・男女計）。差は四捨五入前の値で計算しているため、表の値の引き算と一致しない場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業で働く専門学校卒の年収の目安は、どの年代でも全産業の専門学校卒より高くなっています。差は25〜29歳で約16万円、40〜44歳では約110万円です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            大学卒との差は、25〜29歳の約68万円、30〜34歳の約78万円に対し、45〜49歳では約227万円に広がります。この統計には、営業・管理などエンジニア以外の職種も含まれます。役職や勤務先の規模の違いも反映されているため、学歴だけによる差ではない点にご注意ください。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先の職種・産業・企業規模</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">高校</th><th className="border border-slate-200 px-3 py-2 text-right">専門学校</th><th className="border border-slate-200 px-3 py-2 text-right">高専・短大</th><th className="border border-slate-200 px-3 py-2 text-right">大学</th><th className="border border-slate-200 px-3 py-2 text-right">大学院</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">専門的・技術的な仕事</td><td className="border border-slate-200 px-3 py-2 text-right">18.5％</td><td className="border border-slate-200 px-3 py-2 text-right">49.0％</td><td className="border border-slate-200 px-3 py-2 text-right">38.6％</td><td className="border border-slate-200 px-3 py-2 text-right">33.1％</td><td className="border border-slate-200 px-3 py-2 text-right">68.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事務的な仕事</td><td className="border border-slate-200 px-3 py-2 text-right">17.7％</td><td className="border border-slate-200 px-3 py-2 text-right">16.7％</td><td className="border border-slate-200 px-3 py-2 text-right">27.7％</td><td className="border border-slate-200 px-3 py-2 text-right">32.3％</td><td className="border border-slate-200 px-3 py-2 text-right">14.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">管理的な仕事</td><td className="border border-slate-200 px-3 py-2 text-right">3.6％</td><td className="border border-slate-200 px-3 py-2 text-right">3.6％</td><td className="border border-slate-200 px-3 py-2 text-right">2.0％</td><td className="border border-slate-200 px-3 py-2 text-right">7.8％</td><td className="border border-slate-200 px-3 py-2 text-right">12.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職先が情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">1.2％</td><td className="border border-slate-200 px-3 py-2 text-right">2.9％</td><td className="border border-slate-200 px-3 py-2 text-right">2.4％</td><td className="border border-slate-200 px-3 py-2 text-right">8.5％</td><td className="border border-slate-200 px-3 py-2 text-right">12.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職先が医療・福祉</td><td className="border border-slate-200 px-3 py-2 text-right">17.4％</td><td className="border border-slate-200 px-3 py-2 text-right">44.6％</td><td className="border border-slate-200 px-3 py-2 text-right">31.9％</td><td className="border border-slate-200 px-3 py-2 text-right">14.9％</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職先が1,000人以上の企業</td><td className="border border-slate-200 px-3 py-2 text-right">20.8％</td><td className="border border-slate-200 px-3 py-2 text-right">19.6％</td><td className="border border-slate-200 px-3 py-2 text-right">21.9％</td><td className="border border-slate-200 px-3 py-2 text-right">27.6％</td><td className="border border-slate-200 px-3 py-2 text-right">30.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">正社員として転職</td><td className="border border-slate-200 px-3 py-2 text-right">63.6％</td><td className="border border-slate-200 px-3 py-2 text-right">75.4％</td><td className="border border-slate-200 px-3 py-2 text-right">74.2％</td><td className="border border-slate-200 px-3 py-2 text-right">82.1％</td><td className="border border-slate-200 px-3 py-2 text-right">88.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職回数の平均</td><td className="border border-slate-200 px-3 py-2 text-right">3.6回</td><td className="border border-slate-200 px-3 py-2 text-right">3.3回</td><td className="border border-slate-200 px-3 py-2 text-right">3.3回</td><td className="border border-slate-200 px-3 py-2 text-right">2.4回</td><td className="border border-slate-200 px-3 py-2 text-right">2.1回</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第7表・第9表・第11表・第12表・第13表（男女計）から当サイトが作成。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門学校卒の転職者は、約半数が専門的・技術的な仕事に就いています。学んだ分野と職種が結び付きやすいことがうかがえます。一方、転職先が1,000人以上の企業である割合は19.6％で、大学卒の27.6％を下回ります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門学校卒の転職者は、医療・福祉への転職が44.6％を占めます。エンジニアの転職市場をそのまま表す数値ではないため、年収は前の節の情報通信業の表をご覧ください。
          </p>
        </section>

        <section id="reason" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先を選んだ理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査で「現在の勤め先を選んだ一番の理由」を学歴別に見ると、専門学校卒で最も多いのは「自分の技能・能力が活かせるから」の13.7％です。次いで「労働条件（賃金以外）がよいから」12.6％、「仕事の内容・職種に満足がいくから」12.4％と続きます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            大学卒は「仕事の内容・職種に満足がいくから」が20.5％、「自分の技能・能力が活かせるから」が19.4％です。専門学校卒は、「安全や衛生等の職場環境がよいから」が5.2％（大学卒1.0％）、「育児や介護・看護と両立できるから」が5.7％（同3.3％）と、職場環境や家庭との両立を理由に挙げる割合が高くなっています。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第30表（男女計・構成比1）。</p>
        </section>

        <section id="action" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データから考える転職の進め方</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">30代前半までに企業規模と職種を広げて検討する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業では、大学卒との年収の目安の差が、30代前半の約78万円から30代後半の約142万円に広がります。同じ業界でも勤務先の規模や役割で賃金が変わるため、早い段階で応募先の選択肢を広げると、比較できる求人が増えます。年代別の相場は<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link>をご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">応募条件の「大卒以上」を確認する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の応募資格に「大卒以上」とある場合は、専門学校卒では条件を満たしません。「専門卒以上」「学歴不問」の求人を対象にし、判断が難しいときは応募前に企業や転職エージェントへ確認すると確実です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">学歴以外で示せる材料を準備する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            経験者の場合は、担当した工程、使用した技術、改善した結果を職務経歴書に具体的に書きます。書き方は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>で、客観的な知識の証明になる資格は<Link href="/cert/" className="text-blue-600 hover:underline">IT資格の一覧</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">転職後の賃金が下がる場合もある</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門学校卒でも、32.2％の人は転職で賃金が減っています。提示された年収だけでなく、固定残業代や賞与の条件を確認してください。確認項目は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で聞くこと</Link>にまとめています。
          </p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Stat「令和7年転職者実態調査（個人票）第16表（賃金の変化）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505226</a></li>
            <li>e-Stat「同 第7表（転職回数）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505217" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505217</a></li>
            <li>e-Stat「同 第9表（職種）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505219" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505219</a></li>
            <li>e-Stat「同 第11表（就業形態）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505221" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505221</a></li>
            <li>e-Stat「同 第12表（産業）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505222" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505222</a></li>
            <li>e-Stat「同 第13表（企業規模）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505223" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505223</a></li>
            <li>e-Stat「同 第30表（勤め先を選んだ一番の理由）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505240" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505240</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 産業大分類 第1表」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420843" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420843</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "学歴不問でエンジニア転職", href: "/purpose/no-degree/" },
              { name: "30代未経験からの転職", href: "/knowledge/inexperienced-30s/" },
              { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/" },
              { name: "転職回数が多い場合の対策", href: "/knowledge/job-change-count/" },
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
