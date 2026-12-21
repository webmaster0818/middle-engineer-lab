import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "40代の平均年収はいくら？40〜44歳531.2万円・45〜49歳549.8万円、男女別・学歴別・IT職の目安【2026年】";
const DESCRIPTION =
  "国税庁の令和7年分の調査では、40〜44歳の平均給与は531.2万円、45〜49歳は549.8万円です。男女別・学歴別・企業規模別の差と、ソフトウェア作成者などIT職の40代の年収目安を公的統計から当サイトが算出しました。";
const URL = "/knowledge/average-income-40s/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "nta", label: "国税庁：40〜44歳・45〜49歳の平均給与" },
  { id: "income-goal", label: "平均だけで判断しないための注意" },
  { id: "chingin", label: "フルタイムで働く40代の年収目安（男女別・学歴別）" },
  { id: "size", label: "企業規模別に見た40代の年収目安" },
  { id: "it", label: "40代のIT職の年収目安" },
  { id: "change", label: "35〜39歳からの伸びと、40代で確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "40代の平均年収はいくらですか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、40〜44歳が531.2万円、45〜49歳が549.8万円です。40代全体では約541.2万円です（当サイト算出）。税金と社会保険料を引く前の額です。",
  },
  {
    q: "40代男性の平均年収はいくらですか？",
    a: "国税庁の同調査では、40〜44歳が647.8万円、45〜49歳が682.6万円で、40代全体では約666.2万円です（当サイト算出）。",
  },
  {
    q: "40代女性の平均年収はいくらですか？",
    a: "国税庁の同調査では、40〜44歳が370.1万円、45〜49歳が377.0万円です。短時間労働者を除いた賃金構造基本統計調査から算出した年収目安は、40〜44歳469.6万円、45〜49歳472.9万円です。",
  },
  {
    q: "40代のエンジニアの平均年収はいくらですか？",
    a: "賃金構造基本統計調査から当サイトが算出したソフトウェア作成者の年収目安は、40〜44歳686.3万円、45〜49歳729.2万円です。システムコンサルタント・設計者は1,189.0万円、1,226.3万円ですが、大企業に勤める人の割合が高い職種です。",
  },
];

export default function AverageIncome40sPage() {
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
          { name: "40代の平均年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">40代の平均年収はいくら？男女別・学歴別・企業規模別・IT職の年収目安を公的統計で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】40代の平均年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>国税庁の民間給与実態統計調査（令和7年分）によると、40〜44歳の平均給与は531.2万円、45〜49歳は549.8万円です。40代全体では約541.2万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40代全体の男女別では、男性が約666.2万円、女性が約373.8万円です（当サイト算出）</li>
              <li>・賃金構造基本統計調査から算出したソフトウェア作成者の年収目安は、40〜44歳686.3万円、45〜49歳729.2万円です</li>
              <li>・企業規模1,000人以上と10〜99人の差は約1.49倍、大学卒と高校卒の差は約1.41〜1.44倍です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            40代の平均年収を調べる方の多くは、自分の年収が同年代と比べて高いか低いかを確かめたいと考えています。本記事では、国税庁と厚生労働省の統計表から40〜44歳・45〜49歳の値を抜き出し、差が大きい項目（性別・学歴・企業規模・職種）ごとに整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代エンジニアが年収を維持・向上させる方法は<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収相場</Link>、転職の進め方は<Link href="/age/40s/" className="text-blue-600 hover:underline">40代エンジニア転職</Link>でご説明しています。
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

        <section id="nta" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁：40〜44歳・45〜49歳の平均給与</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢階層</th><th className="border border-slate-200 px-3 py-2 text-right">男女計</th><th className="border border-slate-200 px-3 py-2 text-right">男性</th><th className="border border-slate-200 px-3 py-2 text-right">女性</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業（男女計）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">35〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">502.7</td><td className="border border-slate-200 px-3 py-2 text-right">597.7</td><td className="border border-slate-200 px-3 py-2 text-right">362.3</td><td className="border border-slate-200 px-3 py-2 text-right">660.2</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">531.2</td><td className="border border-slate-200 px-3 py-2 text-right">647.8</td><td className="border border-slate-200 px-3 py-2 text-right">370.1</td><td className="border border-slate-200 px-3 py-2 text-right">734.8</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">549.8</td><td className="border border-slate-200 px-3 py-2 text-right">682.6</td><td className="border border-slate-200 px-3 py-2 text-right">377.0</td><td className="border border-slate-200 px-3 py-2 text-right">794.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50〜54歳</td><td className="border border-slate-200 px-3 py-2 text-right">567.6</td><td className="border border-slate-200 px-3 py-2 text-right">714.8</td><td className="border border-slate-200 px-3 py-2 text-right">375.5</td><td className="border border-slate-200 px-3 py-2 text-right">835.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全年齢</td><td className="border border-slate-200 px-3 py-2 text-right">486.6</td><td className="border border-slate-200 px-3 py-2 text-right">596.7</td><td className="border border-slate-200 px-3 py-2 text-right">341.8</td><td className="border border-slate-200 px-3 py-2 text-right">681.9</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">単位：万円。1年を通じて勤務した給与所得者（パート・アルバイトを含む）の平均給与です。出典：国税庁「令和7年分 民間給与実態統計調査」第10表 その1（事業所規模 合計）、第12表 その1（2026年12月22日取得）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40〜44歳は546万4,195人、45〜49歳は630万6,109人で、40代は1年を通じて勤務した給与所得者の約23％を占めます。2つの階層の給与総額を人数で割った40代全体の平均は、男女計で約541.2万円です（当サイト算出）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            女性の平均は40〜44歳で男性の約57％、45〜49歳で約55％です。この調査には短時間で働く方も含まれるため、勤務時間の違いも差に表れています。女性の平均は45〜49歳の377.0万円が30代後半以降で最も高く、50代に入ると下がります。
          </p>
        </section>

        <section id="income-goal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">平均だけで判断しないための注意</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            平均は一部の高い年収に引き上げられるため、40代の多くの人が平均を超えているわけではありません。全年齢では、平均486.6万円に対し中央値の推計は約420万円で、約6割の人が平均以下です。年齢別の中央値はこの調査では公表されていません。計算の方法は<Link href="/knowledge/average-income-median/" className="text-blue-600 hover:underline">平均年収と中央値</Link>でご説明しています。
          </p>
        </section>

        <section id="chingin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フルタイムで働く40代の年収目安（男女別・学歴別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            短時間労働者を除いた値は、厚生労働省の賃金構造基本統計調査（令和7年、企業規模10人以上）から確認できます。年収は公表されていないため、「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">40〜44歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳の月額（残業代を含む）</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳の年間賞与等</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">男女計・学歴計</td><td className="border border-slate-200 px-3 py-2 text-right">594.7</td><td className="border border-slate-200 px-3 py-2 text-right">613.6</td><td className="border border-slate-200 px-3 py-2 text-right">40.9</td><td className="border border-slate-200 px-3 py-2 text-right">122.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性</td><td className="border border-slate-200 px-3 py-2 text-right">664.3</td><td className="border border-slate-200 px-3 py-2 text-right">697.0</td><td className="border border-slate-200 px-3 py-2 text-right">45.9</td><td className="border border-slate-200 px-3 py-2 text-right">145.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">女性</td><td className="border border-slate-200 px-3 py-2 text-right">469.6</td><td className="border border-slate-200 px-3 py-2 text-right">472.9</td><td className="border border-slate-200 px-3 py-2 text-right">32.5</td><td className="border border-slate-200 px-3 py-2 text-right">83.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高校卒（男女計）</td><td className="border border-slate-200 px-3 py-2 text-right">501.2</td><td className="border border-slate-200 px-3 py-2 text-right">524.8</td><td className="border border-slate-200 px-3 py-2 text-right">36.1</td><td className="border border-slate-200 px-3 py-2 text-right">92.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門学校卒（男女計）</td><td className="border border-slate-200 px-3 py-2 text-right">509.6</td><td className="border border-slate-200 px-3 py-2 text-right">529.7</td><td className="border border-slate-200 px-3 py-2 text-right">36.4</td><td className="border border-slate-200 px-3 py-2 text-right">93.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高専・短大卒（男女計）</td><td className="border border-slate-200 px-3 py-2 text-right">542.1</td><td className="border border-slate-200 px-3 py-2 text-right">552.0</td><td className="border border-slate-200 px-3 py-2 text-right">36.5</td><td className="border border-slate-200 px-3 py-2 text-right">113.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大学卒（男女計）</td><td className="border border-slate-200 px-3 py-2 text-right">707.4</td><td className="border border-slate-200 px-3 py-2 text-right">755.0</td><td className="border border-slate-200 px-3 py-2 text-right">48.7</td><td className="border border-slate-200 px-3 py-2 text-right">171.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大学院卒（男女計）</td><td className="border border-slate-200 px-3 py-2 text-right">962.6</td><td className="border border-slate-200 px-3 py-2 text-right">1,051.1</td><td className="border border-slate-200 px-3 py-2 text-right">64.6</td><td className="border border-slate-200 px-3 py-2 text-right">275.9</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">単位：万円。当サイト算出（小数第2位を四捨五入）。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表 産業計（民営事業所・企業規模計）。月額は2025年6月分、賞与は2024年の1年間の額です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            大学卒と高校卒の差は、40〜44歳で約206万円、45〜49歳で約230万円です。フルタイムの女性の年収目安は男性の約68〜71％で、国税庁の調査より差が小さくなります。
          </p>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業規模別に見た40代の年収目安</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分（男女計）</th><th className="border border-slate-200 px-3 py-2 text-left">年齢</th><th className="border border-slate-200 px-3 py-2 text-right">1,000人以上</th><th className="border border-slate-200 px-3 py-2 text-right">100〜999人</th><th className="border border-slate-200 px-3 py-2 text-right">10〜99人</th><th className="border border-slate-200 px-3 py-2 text-right">1,000人以上÷10〜99人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">産業計</td><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">723.4</td><td className="border border-slate-200 px-3 py-2 text-right">559.8</td><td className="border border-slate-200 px-3 py-2 text-right">485.9</td><td className="border border-slate-200 px-3 py-2 text-right">1.49倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">産業計</td><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">747.5</td><td className="border border-slate-200 px-3 py-2 text-right">585.0</td><td className="border border-slate-200 px-3 py-2 text-right">501.8</td><td className="border border-slate-200 px-3 py-2 text-right">1.49倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソフトウェア作成者</td><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">746.0</td><td className="border border-slate-200 px-3 py-2 text-right">701.2</td><td className="border border-slate-200 px-3 py-2 text-right">580.6</td><td className="border border-slate-200 px-3 py-2 text-right">1.28倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソフトウェア作成者</td><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">806.5</td><td className="border border-slate-200 px-3 py-2 text-right">705.3</td><td className="border border-slate-200 px-3 py-2 text-right">622.0</td><td className="border border-slate-200 px-3 py-2 text-right">1.30倍</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">単位：万円。当サイト算出。出典：同調査 産業大分類 第1表 産業計、職種 第5表。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            全職種では、企業規模による差が約1.49倍（年約238万〜246万円）に達します。ソフトウェア作成者は約1.3倍にとどまり、10〜99人の企業でも45〜49歳の年収目安は622.0万円で、全職種の100〜999人（585.0万円）を上回ります。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">40代のIT職の年収目安</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分（男女計）</th><th className="border border-slate-200 px-3 py-2 text-right">35〜39歳</th><th className="border border-slate-200 px-3 py-2 text-right">40〜44歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳</th><th className="border border-slate-200 px-3 py-2 text-right">50〜54歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳の産業計との比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">産業計（全職種）</td><td className="border border-slate-200 px-3 py-2 text-right">556.7</td><td className="border border-slate-200 px-3 py-2 text-right">594.7</td><td className="border border-slate-200 px-3 py-2 text-right">613.6</td><td className="border border-slate-200 px-3 py-2 text-right">633.9</td><td className="border border-slate-200 px-3 py-2 text-right">1.00</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報通信業（全職種）</td><td className="border border-slate-200 px-3 py-2 text-right">681.4</td><td className="border border-slate-200 px-3 py-2 text-right">766.3</td><td className="border border-slate-200 px-3 py-2 text-right">833.1</td><td className="border border-slate-200 px-3 py-2 text-right">827.1</td><td className="border border-slate-200 px-3 py-2 text-right">1.36</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">ソフトウェア作成者</td><td className="border border-slate-200 px-3 py-2 text-right">636.0</td><td className="border border-slate-200 px-3 py-2 text-right">686.3</td><td className="border border-slate-200 px-3 py-2 text-right">729.2</td><td className="border border-slate-200 px-3 py-2 text-right">722.4</td><td className="border border-slate-200 px-3 py-2 text-right">1.19</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">システムコンサルタント・設計者</td><td className="border border-slate-200 px-3 py-2 text-right">968.1</td><td className="border border-slate-200 px-3 py-2 text-right">1,189.0</td><td className="border border-slate-200 px-3 py-2 text-right">1,226.3</td><td className="border border-slate-200 px-3 py-2 text-right">1,103.7</td><td className="border border-slate-200 px-3 py-2 text-right">2.00</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">単位：万円。当サイト算出（きまって支給する現金給与額×12＋年間賞与その他特別給与額）。出典：同調査 産業大分類 第1表、職種 第5表。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソフトウェア作成者の年収目安は、45〜49歳が前後の年齢階級の中で最も高い水準です。40代は、プログラマーなどの開発職にとって年収の山に当たる時期といえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            システムコンサルタント・設計者は1,200万円前後ですが、40〜44歳の推計労働者数は1万8,700人で、ソフトウェア作成者（8万6,420人）の約5分の1です。このうち1万3,520人が1,000人以上の企業に勤めており、10〜99人の企業では746.5万円にとどまります。職種名だけでなく、勤務先の規模の影響も大きい点にご注意ください。
          </p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">35〜39歳からの伸びと、40代で確認したいこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            産業計の年収目安は、35〜39歳の556.7万円から45〜49歳の613.6万円へ、約57万円（約1.10倍）増えます。ソフトウェア作成者は約93万円、情報通信業は約152万円の増加です。10年間の伸びが小さい場合は、次の順で確認すると原因を絞り込めます。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>同じ職種・同じ規模の値と比べる</strong>：上の表で、勤務先と近い区分の値を確認します</li>
            <li><strong>賞与の割合を見る</strong>：産業計の45〜49歳では、年間賞与等が122.3万円で年収目安の約2割です。月給が同じでも賞与で差がつきます</li>
            <li><strong>残業代を除いて比べる</strong>：表の月額は残業代を含みます。産業計の45〜49歳の所定内給与額は37万7,900円です</li>
            <li><strong>役職と職種の変更を検討する</strong>：社内で役職が上がる見込みと、上流工程や管理職への転職を並べて比べます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職で年収が上がった人・下がった人の割合は<Link href="/knowledge/salary-change/" className="text-blue-600 hover:underline">転職と年収の変化</Link>、年齢ごとの求人の傾向は<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別エンジニア年収・転職難易度 早見表</Link>に掲載しています。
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
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表 事業所規模別及び年齢階層別（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505075&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505075&fileKind=0</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第12表 業種別及び年齢階層別（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505077&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505077&fileKind=0</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第3表 給与階級別の総括表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505068&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505068&fileKind=0</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第5表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "35歳の平均年収", href: "/knowledge/average-income-35/" },
              { name: "50代の平均年収", href: "/knowledge/average-income-50s/" },
              { name: "40代エンジニアの年収相場", href: "/knowledge/salary-40s/" },
              { name: "年代別 年収・転職難易度 早見表", href: "/salary/age-salary/" },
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
