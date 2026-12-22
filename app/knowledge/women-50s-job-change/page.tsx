import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "50代女性の転職の実態は？転職した約41万人の職種・辞めた理由・賃金の変化を公的統計で解説【2026年】";
const DESCRIPTION =
  "50代女性の転職を、厚生労働省「令和7年雇用動向調査」から整理しました。転職した約41万人が就いた職種、前職と同じ職種の割合、辞めた理由、賃金が増えた人の割合、求人の年齢制限のルールをご説明します。";
const URL = "/knowledge/women-50s-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "rate", label: "50代女性はどのくらい転職しているか" },
  { id: "job", label: "転職した50代女性が就いた職種" },
  { id: "same", label: "前職と同じ職種に就いた割合" },
  { id: "reason", label: "前職を辞めた理由" },
  { id: "wage", label: "転職後の賃金はどう変わったか" },
  { id: "rule", label: "求人の年齢制限のルール" },
  { id: "steps", label: "転職活動の進め方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "50代女性の転職は難しいですか？",
    a: "2025年に約40万9千人が転職しており、転職自体は珍しくありません。一方で、50代では賃金が下がる方のほうが多く、条件を保ったまま移ることは若い年代より難しい傾向があります。",
  },
  {
    q: "50代女性はどの職種に転職していますか？",
    a: "事務が29.5％、介護・調理・接客などのサービス職業が28.5％、看護・教育・ITなどの専門的・技術的職業が16.6％です（令和7年雇用動向調査から当サイト算出）。",
  },
  {
    q: "50代から未経験の職種に転職できますか？",
    a: "職業大分類が前職と異なる仕事に就いた方は約3割います。前職が販売職の方では6割以上です。",
  },
  {
    q: "50代で正社員になれますか？",
    a: "本記事で使った調査の「一般労働者」は約45％ですが、契約社員なども含むため、正社員の割合ではありません。求人票で雇用形態と契約期間をご確認ください。",
  },
];

export default function Women50sJobChangePage() {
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
          { name: "50代女性の転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">50代女性の転職の実態｜職種・辞めた理由・賃金の変化</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】50代女性の転職の実態</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>2025年に転職した50代女性は約40万9千人で、約7割が前職と同じ職種に就いています。就いた職種は、事務とサービス職で約6割を占めます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・1年間に転職した割合（転職入職率）は、50〜54歳の女性が7.9％、55〜59歳の女性が7.6％で、いずれも同年代の男性を上回ります</li>
              <li>・50代の転職では、賃金が減った人のほうが増えた人より多くなっています（男女計。50〜54歳は増加29.4％・減少42.0％）</li>
              <li>・求人の年齢制限は法律で原則禁止されており、認められるのは例外にあたる場合だけです</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            50代女性の転職については、「厳しい」という声も「需要がある」という声もあります。本記事では印象ではなく、厚生労働省の調査から、実際に転職した方の人数・職種・理由を確認します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収の水準は<Link href="/knowledge/average-income-50s/" className="text-blue-600 hover:underline">50代の平均年収</Link>、ITエンジニアの方は<Link href="/age/50s/" className="text-blue-600 hover:underline">50代エンジニアの転職</Link>もあわせてご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "厚生労働省「令和7年雇用動向調査結果の概況」（図4-1・図4-3・表5・表6）",
            "厚生労働省「令和7年雇用動向調査」第19-1表（e-Stat）",
            "e-Gov法令検索（労働施策総合推進法・同施行規則）",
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

        <section id="rate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">50代女性はどのくらい転職しているか</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢</th><th className="border border-slate-200 px-3 py-2 text-right">女性</th><th className="border border-slate-200 px-3 py-2 text-right">男性</th><th className="border border-slate-200 px-3 py-2 text-right">女性・一般労働者</th><th className="border border-slate-200 px-3 py-2 text-right">女性・パートタイム</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">10.5％</td><td className="border border-slate-200 px-3 py-2 text-right">7.3％</td><td className="border border-slate-200 px-3 py-2 text-right">9.8％</td><td className="border border-slate-200 px-3 py-2 text-right">11.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">10.0％</td><td className="border border-slate-200 px-3 py-2 text-right">6.0％</td><td className="border border-slate-200 px-3 py-2 text-right">7.1％</td><td className="border border-slate-200 px-3 py-2 text-right">14.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">50〜54歳</td><td className="border border-slate-200 px-3 py-2 text-right">7.9％</td><td className="border border-slate-200 px-3 py-2 text-right">4.7％</td><td className="border border-slate-200 px-3 py-2 text-right">6.5％</td><td className="border border-slate-200 px-3 py-2 text-right">10.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">55〜59歳</td><td className="border border-slate-200 px-3 py-2 text-right">7.6％</td><td className="border border-slate-200 px-3 py-2 text-right">5.8％</td><td className="border border-slate-200 px-3 py-2 text-right">5.1％</td><td className="border border-slate-200 px-3 py-2 text-right">10.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">60〜64歳</td><td className="border border-slate-200 px-3 py-2 text-right">8.9％</td><td className="border border-slate-200 px-3 py-2 text-right">11.3％</td><td className="border border-slate-200 px-3 py-2 text-right">6.5％</td><td className="border border-slate-200 px-3 py-2 text-right">10.6％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査結果の概況」図4-1・図4-3。転職入職率は、6月末日現在の常用労働者数に対する転職入職者数の割合です。色付きの行が50代です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代より低くなるものの、50代でも1年間に働く女性の約13人に1人が転職しています。一般労働者（フルタイムなど）に限ると5〜6％台で、パートタイムの約10％との差があります。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職した50代女性が就いた職種</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同調査の第19-1表から、50〜54歳と55〜59歳の女性を合計しました。人数は、入職前1年以内に雇用されて働いていた方です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">現在の職種</th><th className="border border-slate-200 px-3 py-2 text-right">人数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th><th className="border border-slate-200 px-3 py-2 text-right">うち一般労働者</th><th className="border border-slate-200 px-3 py-2 text-right">一般労働者での割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">事務</td><td className="border border-slate-200 px-3 py-2 text-right">12万600人</td><td className="border border-slate-200 px-3 py-2 text-right">29.5％</td><td className="border border-slate-200 px-3 py-2 text-right">6万4,900人</td><td className="border border-slate-200 px-3 py-2 text-right">35.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス職業（介護・調理・接客など）</td><td className="border border-slate-200 px-3 py-2 text-right">11万6,400人</td><td className="border border-slate-200 px-3 py-2 text-right">28.5％</td><td className="border border-slate-200 px-3 py-2 text-right">3万2,500人</td><td className="border border-slate-200 px-3 py-2 text-right">17.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">専門的・技術的職業（看護・教育・ITなど）</td><td className="border border-slate-200 px-3 py-2 text-right">6万7,900人</td><td className="border border-slate-200 px-3 py-2 text-right">16.6％</td><td className="border border-slate-200 px-3 py-2 text-right">4万7,600人</td><td className="border border-slate-200 px-3 py-2 text-right">25.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運搬・清掃・包装等</td><td className="border border-slate-200 px-3 py-2 text-right">3万7,500人</td><td className="border border-slate-200 px-3 py-2 text-right">9.2％</td><td className="border border-slate-200 px-3 py-2 text-right">7,200人</td><td className="border border-slate-200 px-3 py-2 text-right">3.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">販売</td><td className="border border-slate-200 px-3 py-2 text-right">3万3,000人</td><td className="border border-slate-200 px-3 py-2 text-right">8.1％</td><td className="border border-slate-200 px-3 py-2 text-right">1万100人</td><td className="border border-slate-200 px-3 py-2 text-right">5.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">生産工程</td><td className="border border-slate-200 px-3 py-2 text-right">2万1,200人</td><td className="border border-slate-200 px-3 py-2 text-right">5.2％</td><td className="border border-slate-200 px-3 py-2 text-right">1万1,400人</td><td className="border border-slate-200 px-3 py-2 text-right">6.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">管理的職業</td><td className="border border-slate-200 px-3 py-2 text-right">1万人</td><td className="border border-slate-200 px-3 py-2 text-right">2.4％</td><td className="border border-slate-200 px-3 py-2 text-right">9,600人</td><td className="border border-slate-200 px-3 py-2 text-right">5.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合計（その他を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">40万8,800人</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td><td className="border border-slate-200 px-3 py-2 text-right">18万5,100人</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査」第19-1表（e-Stat）。合計と割合は当サイトが算出しました。標本調査のため、人数の少ない職種の値は誤差が大きくなります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一般労働者として転職した方は約45％です。一般労働者に限ると、サービス職業の割合が下がり、事務と専門的・技術的職業の割合が高くなります。
          </p>
        </section>

        <section id="same" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">前職と同じ職種に就いた割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前職と現職が同じ職業大分類だった方は28万4,600人で、全体の69.6％でした。前職の職種別に見ると、次の差があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">前職の職種</th><th className="border border-slate-200 px-3 py-2 text-right">転職した人</th><th className="border border-slate-200 px-3 py-2 text-right">同じ職種に就いた割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">事務</td><td className="border border-slate-200 px-3 py-2 text-right">12万1,300人</td><td className="border border-slate-200 px-3 py-2 text-right">84.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">専門的・技術的職業</td><td className="border border-slate-200 px-3 py-2 text-right">7万4,800人</td><td className="border border-slate-200 px-3 py-2 text-right">79.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス職業</td><td className="border border-slate-200 px-3 py-2 text-right">10万400人</td><td className="border border-slate-200 px-3 py-2 text-right">71.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">生産工程</td><td className="border border-slate-200 px-3 py-2 text-right">2万4,800人</td><td className="border border-slate-200 px-3 py-2 text-right">57.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運搬・清掃・包装等</td><td className="border border-slate-200 px-3 py-2 text-right">3万3,700人</td><td className="border border-slate-200 px-3 py-2 text-right">48.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">管理的職業</td><td className="border border-slate-200 px-3 py-2 text-right">1万6,200人</td><td className="border border-slate-200 px-3 py-2 text-right">46.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">販売</td><td className="border border-slate-200 px-3 py-2 text-right">3万4,800人</td><td className="border border-slate-200 px-3 py-2 text-right">38.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同上。前職の職種別の人数を分母として、当サイトが算出しました。前職が1万人未満の職種は省略しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            事務と専門職では、経験のある職種に移る方が約8割です。販売職では6割以上が別の職種に移っています。<strong>経験のある職種で求人を探しながら、近い職種にも範囲を広げる</strong>進め方が、統計に近い動き方です。職種を変える場合の考え方は<Link href="/knowledge/career-change/" className="text-blue-600 hover:underline">キャリアチェンジは難しいか</Link>でご説明しています。
          </p>
        </section>

        <section id="reason" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">前職を辞めた理由</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">理由</th><th className="border border-slate-200 px-3 py-2 text-right">50〜54歳の女性</th><th className="border border-slate-200 px-3 py-2 text-right">55〜59歳の女性</th><th className="border border-slate-200 px-3 py-2 text-right">女性全体</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間、休日等の労働条件が悪かった</td><td className="border border-slate-200 px-3 py-2 text-right">13.2％</td><td className="border border-slate-200 px-3 py-2 text-right">13.5％</td><td className="border border-slate-200 px-3 py-2 text-right">12.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職場の人間関係が好ましくなかった</td><td className="border border-slate-200 px-3 py-2 text-right">8.9％</td><td className="border border-slate-200 px-3 py-2 text-right">16.5％</td><td className="border border-slate-200 px-3 py-2 text-right">11.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社都合</td><td className="border border-slate-200 px-3 py-2 text-right">9.0％</td><td className="border border-slate-200 px-3 py-2 text-right">10.9％</td><td className="border border-slate-200 px-3 py-2 text-right">6.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">定年・契約期間の満了</td><td className="border border-slate-200 px-3 py-2 text-right">8.8％</td><td className="border border-slate-200 px-3 py-2 text-right">9.0％</td><td className="border border-slate-200 px-3 py-2 text-right">9.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給料等収入が少なかった</td><td className="border border-slate-200 px-3 py-2 text-right">6.6％</td><td className="border border-slate-200 px-3 py-2 text-right">3.2％</td><td className="border border-slate-200 px-3 py-2 text-right">8.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事の内容に興味を持てなかった</td><td className="border border-slate-200 px-3 py-2 text-right">5.1％</td><td className="border border-slate-200 px-3 py-2 text-right">3.7％</td><td className="border border-slate-200 px-3 py-2 text-right">4.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">介護・看護</td><td className="border border-slate-200 px-3 py-2 text-right">2.8％</td><td className="border border-slate-200 px-3 py-2 text-right">4.0％</td><td className="border border-slate-200 px-3 py-2 text-right">1.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査結果の概況」表5から主な項目を抜粋。このほか「その他の個人的理由」が50〜54歳で25.2％、55〜59歳で22.5％あります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            女性全体と比べると、会社都合と介護・看護の割合が高く、収入への不満の割合は低くなっています。会社都合で離職した場合は、失業給付の扱いが自己都合の場合と異なります。詳しくは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の手続き</Link>をご確認ください。
          </p>
        </section>

        <section id="wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職後の賃金はどう変わったか</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢（男女計）</th><th className="border border-slate-200 px-3 py-2 text-right">増加</th><th className="border border-slate-200 px-3 py-2 text-right">変わらない</th><th className="border border-slate-200 px-3 py-2 text-right">減少</th><th className="border border-slate-200 px-3 py-2 text-right">うち1割以上の減少</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">41.1％</td><td className="border border-slate-200 px-3 py-2 text-right">28.0％</td><td className="border border-slate-200 px-3 py-2 text-right">30.1％</td><td className="border border-slate-200 px-3 py-2 text-right">16.1％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">50〜54歳</td><td className="border border-slate-200 px-3 py-2 text-right">29.4％</td><td className="border border-slate-200 px-3 py-2 text-right">26.7％</td><td className="border border-slate-200 px-3 py-2 text-right">42.0％</td><td className="border border-slate-200 px-3 py-2 text-right">28.3％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">55〜59歳</td><td className="border border-slate-200 px-3 py-2 text-right">25.5％</td><td className="border border-slate-200 px-3 py-2 text-right">33.0％</td><td className="border border-slate-200 px-3 py-2 text-right">38.9％</td><td className="border border-slate-200 px-3 py-2 text-right">30.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">60〜64歳</td><td className="border border-slate-200 px-3 py-2 text-right">21.1％</td><td className="border border-slate-200 px-3 py-2 text-right">24.2％</td><td className="border border-slate-200 px-3 py-2 text-right">54.3％</td><td className="border border-slate-200 px-3 py-2 text-right">47.6％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査結果の概況」表6。男女別の値は同表に掲載されていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            50代前半から、減少した人が増加した人を上回ります。50〜54歳では、前年の調査で増加39.0％・減少28.2％と増加のほうが多かったため、年による変動も大きい点にご注意ください。応募の前に、月給だけでなく、賞与・退職金・契約期間を含めて比べることをおすすめします。
          </p>
        </section>

        <section id="rule" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人の年齢制限のルール</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働施策総合推進法第9条は、募集と採用について、年齢にかかわりなく均等な機会を与えることを事業主に義務付けています。例外は施行規則第1条の3に定められており、主なものは次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>定年の年齢を下回ることを条件に、期間の定めのない契約で募集する場合</li>
            <li>長期間の勤続によるキャリア形成のため、職務経験を条件とせずに、若年者等を期間の定めのない契約で募集する場合</li>
            <li>60歳以上の高年齢者、または国の施策を活用して特定の年齢層の雇用を促進する場合</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            年齢を理由に応募を断られたと感じた場合の考え方は、<Link href="/knowledge/age-discrimination/" className="text-blue-600 hover:underline">転職の年齢制限</Link>でご説明しています。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職活動の進め方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>譲れない条件を3つまでに絞る（収入、勤務時間、通勤、契約期間など）</li>
            <li>経験のある職種を軸に、近い職種を1〜2つ加える</li>
            <li>在職中に求人を確認し、離職する場合は失業給付の条件を先に調べる</li>
            <li>ハローワークと民間のサービスを併用し、同じ条件で求人を比べる</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの使い方は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークとは</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月22日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年雇用動向調査結果の概況」（PDF）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf</a></li>
            <li>e-Stat「令和7年雇用動向調査」第19-1表（Excel）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040490135&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040490135&fileKind=4</a></li>
            <li>e-Gov法令検索（労働施策総合推進法）：<a href="https://laws.e-gov.go.jp/law/341AC0000000132" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/341AC0000000132</a></li>
            <li>e-Gov法令検索（同施行規則）：<a href="https://laws.e-gov.go.jp/law/341M50002000023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/341M50002000023</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "50代の平均年収", href: "/knowledge/average-income-50s/" },
              { name: "50代エンジニアの転職", href: "/age/50s/" },
              { name: "女性エンジニアの転職", href: "/knowledge/woman-engineer/" },
              { name: "キャリアチェンジは難しいか", href: "/knowledge/career-change/" },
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
