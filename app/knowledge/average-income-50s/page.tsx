import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "50代の平均年収はいくら？50〜54歳567.6万円・55〜59歳573.1万円、男女別・IT職の年収目安を公的統計で解説【2026年】";
const DESCRIPTION =
  "国税庁の民間給与実態統計調査（令和7年分）では、50〜54歳の平均給与は567万6千円、55〜59歳は573万1千円です。男女別の値と、賃金構造基本統計調査から当サイトが算出した企業規模別・IT職の年収目安を掲載しています。";
const URL = "/knowledge/average-income-50s/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "nta", label: "国税庁：50〜54歳・55〜59歳の平均給与（男女別・前後の年齢階層）" },
  { id: "chingin", label: "賃金構造基本統計調査：50代の月給・賞与と年収目安（当サイト算出）" },
  { id: "size", label: "企業規模別に見た50代の年収目安（当サイト算出）" },
  { id: "it", label: "ITエンジニア職種の50代（ソフトウェア作成者・システムコンサルタント・設計者）" },
  { id: "compare35", label: "35〜39歳との比較（当サイト算出）" },
  { id: "difference", label: "統計による金額の違いと当サイトの他ページとの関係" },
  { id: "points", label: "数字から分かること" },
  { id: "notes", label: "数字を読むときの注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "50代の平均年収はいくらですか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、50〜54歳の平均給与は567万6千円、55〜59歳は573万1千円です。2つの階層の給与総額の合計を給与所得者数の合計で割ると、50代（50〜59歳）全体では約570万1千円です（当サイト算出）。2025年の1年間を通じて勤務した給与所得者（正社員以外を含む）が受け取った給料・手当と賞与の合計の平均で、税金や社会保険料を差し引く前の額です。",
  },
  {
    q: "50代の平均年収は男女でどのくらい違いますか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、50〜54歳の平均給与は男性714万8千円・女性375万5千円、55〜59歳は男性734万1千円・女性357万1千円で、女性は男性の約53%（50〜54歳）、約49%（55〜59歳）でした（割合は当サイト算出）。短時間労働者を除いた賃金構造基本統計調査（令和7年）から当サイトが算出した年収目安では、50〜54歳の男性726万3,900円・女性475万2,700円で、女性は男性の約65%です。",
  },
  {
    q: "50代のエンジニアの平均年収はいくらですか？",
    a: "賃金構造基本統計調査（令和7年、企業規模10人以上・男女計）の値から「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した年収目安は、ソフトウェア作成者が50〜54歳722万4,100円・55〜59歳719万5,400円、システムコンサルタント・設計者が50〜54歳1,103万7,200円・55〜59歳1,163万8,400円です。同じ方法で算出した全産業・全職種（50〜54歳633万8,500円、55〜59歳641万3,500円）の約1.1倍と約1.7〜1.8倍にあたります。",
  },
  {
    q: "50代の平均年収は35歳ごろと比べてどのくらい高いですか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）の男女計では、35〜39歳の502万7千円に対し、50〜54歳は64万9千円、55〜59歳は70万4千円高い水準です。男性は117万1千円、136万4千円高い一方、女性は50〜54歳で13万2千円高く、55〜59歳では5万2千円低くなっています。賃金構造基本統計調査から当サイトが算出した年収目安では、産業計の50〜54歳は35〜39歳より77万1,400円高く、約1.14倍です。",
  },
  {
    q: "当サイトの50代エンジニアの転職ページにある「711万円」とはどう違いますか？",
    a: "711万円は、民間の転職サービスが自社の登録者などをもとに公表した50代以上のITエンジニア（IT通信エンジニア）の平均です。対象が転職サービスの利用者で、60代以上を含む可能性がある「50代以上」の区分であるため、公的統計の値とは対象者も年齢区分も異なります。本記事の値は、国税庁と厚生労働省の公的統計から当サイトが抜き出し・算出したものです。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 国税庁 令和7年分 民間給与実態統計調査 第10表 その1（シート10_01、事業所規模 合計、1年を通じて勤務した給与所得者）。単位：千円
// 男女計 G428・G430〜G433・G436、男 G142・G144〜G147・G150、女 G285・G287〜G290・G293
// 情報通信業は第12表 その1（シート12_01）F116・F118〜F121・F124
// 国税庁HPは2026年12月9日から停止中のため、e-Stat 掲載の同じ統計表（2026年9月29日公開）で確認
const ntaRows: { age: string; all: string; male: string; female: string; it: string }[] = [
  { age: "35〜39歳", all: "5,027", male: "5,977", female: "3,623", it: "6,602" },
  { age: "45〜49歳", all: "5,498", male: "6,826", female: "3,770", it: "7,944" },
  { age: "50〜54歳", all: "5,676", male: "7,148", female: "3,755", it: "8,354" },
  { age: "55〜59歳", all: "5,731", male: "7,341", female: "3,571", it: "8,559" },
  { age: "60〜64歳", all: "4,811", male: "6,125", female: "3,068", it: "6,819" },
  { age: "全年齢", all: "4,866", male: "5,967", female: "3,418", it: "6,819" },
];

// 賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表「産業計」（民営事業所・企業規模計10人以上）。単位：千円
// 男女計・学歴計 20〜23行、男・学歴計 125〜126行、女・学歴計 229〜230行、男女計・大学 86〜87行（H・I・J列）
// 年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイト算出）
// 参考列＝所定内給与額×12＋年間賞与その他特別給与額（25歳の平均年収の記事と同じ式）
const chinginRows: { sex: string; age: string; kimatte: string; shoteinai: string; bonus: string; annual: string; annualShotei: string }[] = [
  { sex: "男女計", age: "45〜49歳", kimatte: "409.4", shoteinai: "377.9", bonus: "1,223.4", annual: "6,136.2", annualShotei: "5,758.2" },
  { sex: "男女計", age: "50〜54歳", kimatte: "418.5", shoteinai: "388.8", bonus: "1,316.5", annual: "6,338.5", annualShotei: "5,982.1" },
  { sex: "男女計", age: "55〜59歳", kimatte: "423.6", shoteinai: "396.2", bonus: "1,330.3", annual: "6,413.5", annualShotei: "6,084.7" },
  { sex: "男女計", age: "60〜64歳", kimatte: "350.1", shoteinai: "329.3", bonus: "861.5", annual: "5,062.7", annualShotei: "4,813.1" },
  { sex: "男性", age: "50〜54歳", kimatte: "473.6", shoteinai: "437.5", bonus: "1,580.7", annual: "7,263.9", annualShotei: "6,830.7" },
  { sex: "男性", age: "55〜59歳", kimatte: "478.6", shoteinai: "445.6", bonus: "1,589.6", annual: "7,332.8", annualShotei: "6,936.8" },
  { sex: "女性", age: "50〜54歳", kimatte: "324.1", shoteinai: "305.4", bonus: "863.5", annual: "4,752.7", annualShotei: "4,528.3" },
  { sex: "女性", age: "55〜59歳", kimatte: "323.0", shoteinai: "305.7", bonus: "855.6", annual: "4,731.6", annualShotei: "4,524.0" },
  { sex: "男女計・大学卒", age: "50〜54歳", kimatte: "519.1", shoteinai: "494.9", bonus: "2,057.0", annual: "8,286.2", annualShotei: "7,995.8" },
  { sex: "男女計・大学卒", age: "55〜59歳", kimatte: "552.7", shoteinai: "529.1", bonus: "2,172.0", annual: "8,804.4", annualShotei: "8,521.2" },
];

// 50代の企業規模別 年収目安（男女計、当サイト算出）。単位：千円
// 産業計：産業大分類 第1表 21〜22行（P・R列＝1,000人以上、X・Z列＝100〜999人、AF・AH列＝10〜99人）
// 職種：職種 第5表 163〜164行（ソフトウェア作成者）・150〜151行（システムコンサルタント・設計者）
const sizeRows: { name: string; age: string; large: string; middle: string; small: string; ratio: string }[] = [
  { name: "産業計（全職種）", age: "50〜54歳", large: "7,701.9", middle: "6,072.3", small: "5,087.8", ratio: "1.51" },
  { name: "産業計（全職種）", age: "55〜59歳", large: "7,947.1", middle: "6,032.5", small: "5,012.1", ratio: "1.59" },
  { name: "ソフトウェア作成者", age: "50〜54歳", large: "8,063.2", middle: "7,129.2", small: "6,257.1", ratio: "1.29" },
  { name: "ソフトウェア作成者", age: "55〜59歳", large: "7,854.7", middle: "6,884.5", small: "6,273.4", ratio: "1.25" },
  { name: "システムコンサルタント・設計者", age: "50〜54歳", large: "11,831.2", middle: "10,634.6", small: "8,626.6", ratio: "1.37" },
  { name: "システムコンサルタント・設計者", age: "55〜59歳", large: "12,362.7", middle: "10,683.8", small: "9,445.7", ratio: "1.31" },
];

// 50代の詳細（男女計・企業規模計10人以上）。単位：歳・年・時間・千円
// 産業計・情報通信業：産業大分類 第1表 21〜22行（学歴計）、職種：職種 第5表 163〜164行・150〜151行（産業計）
const itRows: { name: string; age: string; avgAge: string; years: string; hours: string; kimatte: string; bonus: string; annual: string; ratio: string }[] = [
  { name: "産業計（全職種）", age: "50〜54歳", avgAge: "52.5", years: "18.0", hours: "162", kimatte: "418.5", bonus: "1,316.5", annual: "6,338.5", ratio: "1.00" },
  { name: "情報通信業（全職種）", age: "50〜54歳", avgAge: "52.4", years: "21.8", hours: "160", kimatte: "528.0", bonus: "1,934.6", annual: "8,270.6", ratio: "1.30" },
  { name: "ソフトウェア作成者", age: "50〜54歳", avgAge: "52.5", years: "21.5", hours: "159", kimatte: "474.4", bonus: "1,531.3", annual: "7,224.1", ratio: "1.14" },
  { name: "システムコンサルタント・設計者", age: "50〜54歳", avgAge: "52.4", years: "22.4", hours: "164", kimatte: "641.1", bonus: "3,344.0", annual: "11,037.2", ratio: "1.74" },
  { name: "産業計（全職種）", age: "55〜59歳", avgAge: "57.4", years: "20.5", hours: "162", kimatte: "423.6", bonus: "1,330.3", annual: "6,413.5", ratio: "1.00" },
  { name: "情報通信業（全職種）", age: "55〜59歳", avgAge: "57.4", years: "26.0", hours: "158", kimatte: "546.0", bonus: "2,305.5", annual: "8,857.5", ratio: "1.38" },
  { name: "ソフトウェア作成者", age: "55〜59歳", avgAge: "57.5", years: "25.8", hours: "158", kimatte: "464.4", bonus: "1,622.6", annual: "7,195.4", ratio: "1.12" },
  { name: "システムコンサルタント・設計者", age: "55〜59歳", avgAge: "57.4", years: "29.6", hours: "168", kimatte: "650.0", bonus: "3,838.4", annual: "11,638.4", ratio: "1.81" },
];

// 35〜39歳との比較（男女計・企業規模計10人以上、当サイト算出）。単位：千円
// 35〜39歳は産業大分類 第1表 18行、職種 第5表 160行・147行（35歳の平均年収の記事と同じ値）
const compareRows: { name: string; a35: string; a50: string; a55: string; diff: string; ratio: string }[] = [
  { name: "産業計（全職種）", a35: "5,567.1", a50: "6,338.5", a55: "6,413.5", diff: "+771.4", ratio: "1.14" },
  { name: "情報通信業（全職種）", a35: "6,814.0", a50: "8,270.6", a55: "8,857.5", diff: "+1,456.6", ratio: "1.21" },
  { name: "ソフトウェア作成者", a35: "6,359.9", a50: "7,224.1", a55: "7,195.4", diff: "+864.2", ratio: "1.14" },
  { name: "システムコンサルタント・設計者", a35: "9,681.4", a50: "11,037.2", a55: "11,638.4", diff: "+1,355.8", ratio: "1.14" },
];

export default function AverageIncome50sPage() {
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
          { name: "50代の平均年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          50代の平均年収はいくら？50〜54歳567.6万円・55〜59歳573.1万円、男女別・IT職の年収目安を公的統計で解説
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】50代の平均年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>国税庁の民間給与実態統計調査（令和7年分）によると、50〜54歳の平均給与は567万6千円、55〜59歳は573万1千円です。2つの階層を合わせた50代全体では約570万1千円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・男性は50〜54歳714万8千円・55〜59歳734万1千円、女性は375万5千円・357万1千円です。55〜59歳の男女の差は、全年齢階層で最も大きくなっています</li>
              <li>・短時間労働者を除いた賃金構造基本統計調査（令和7年）から当サイトが算出した年収目安は、50〜54歳633万8,500円、55〜59歳641万3,500円です。企業規模1,000人以上と10〜99人の差は、55〜59歳で約1.59倍に広がります</li>
              <li>・IT職の年収目安は、ソフトウェア作成者が722万4,100円（50〜54歳）、システムコンサルタント・設計者が1,103万7,200円（同）です。いずれも平均値であり、ご自身の年収と比べる際は目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、国税庁の民間給与実態統計調査と厚生労働省の賃金構造基本統計調査の統計表（Excel形式の原本）を当サイトで取得し、2026年12月11日時点で最新の値（国税庁は令和7年分、賃金構造基本統計調査は令和7年調査）から、50〜54歳・55〜59歳の平均と前後の年齢階層、男女別の値を抜き出しました。公的統計は5歳刻みで集計されているため、50代を前半と後半に分けて示し、両者の差、企業規模別の年収目安、ITエンジニアに関係の深い職種「ソフトウェア作成者」「システムコンサルタント・設計者」との比較、35〜39歳との比較を当サイトで算出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          なお、国税庁ホームページは2026年12月9日から閲覧できない状態が続いているため、国税庁の数値は政府統計の総合窓口（e-Stat）に掲載されている同じ統計表（2026年9月29日公開）で確認しました。30代後半の値は<Link href="/knowledge/average-income-35/" className="text-blue-600 hover:underline">35歳の平均年収</Link>、50代エンジニアの転職の進め方は<Link href="/age/50s/" className="text-blue-600 hover:underline">50代エンジニアの転職</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁：50〜54歳・55〜59歳の平均給与（男女別・前後の年齢階層）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の民間給与実態統計調査は、民間の事業所に勤める給与所得者の給与を、事業所を対象とした標本調査で集計した統計です。令和7年分（2025年1〜12月の給与）の結果は2026年9月に公表されました。次の表は、全国計表の第10表（事業所規模別及び年齢階層別）のうち事業所規模の合計欄と、第12表（業種別及び年齢階層別）の情報通信業の欄から、当サイトが50代と比較に用いる年齢階層を抜き出したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階層</th>
                  <th className={thr}>男女計</th>
                  <th className={thr}>男性</th>
                  <th className={thr}>女性</th>
                  <th className={thr}>情報通信業（男女計）</th>
                </tr>
              </thead>
              <tbody>
                {ntaRows.map((r) => (
                  <tr key={r.age} className={r.age === "50〜54歳" || r.age === "55〜59歳" ? "bg-petrol-soft font-medium" : r.age === "全年齢" ? "bg-slate-50" : ""}>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.all}</td>
                    <td className={tdr}>{r.male}</td>
                    <td className={tdr}>{r.female}</td>
                    <td className={tdr}>{r.it}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。1年を通じて勤務した給与所得者の平均給与（給与総額÷給与所得者数）です。出典：国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表 その1（事業所規模 合計）・第12表 その1。国税庁ホームページ停止中のため、e-Stat 掲載の同じ統計表で確認しました（2026年12月11日取得）。「全年齢」は各表の年齢階層「合計」の欄です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            50〜54歳の給与所得者数は742万9,200人、55〜59歳は615万9,295人で、50代は1年を通じて勤務した給与所得者全体（5,163万594人）の約26%を占めます。2つの階層の給与総額（42兆1,715億9,800万円と35兆2,993億8,600万円）を合計し、人数の合計で割った50代全体の平均給与は約570万1千円です（当サイト算出）。男女計の平均給与は55〜59歳が全年齢階層で最も高く、50〜54歳からの増加は5万5千円にとどまります。60〜64歳は481万1千円で、55〜59歳から92万円低くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男性は55〜59歳（734万1千円）まで増え続ける一方、女性は45〜49歳の377万円を境に、50〜54歳375万5千円、55〜59歳357万1千円と低くなっています。業種別では、情報通信業の50〜54歳は835万4千円、55〜59歳は855万9千円で、全業種のそれぞれ約1.47倍、約1.49倍でした（当サイト算出）。35〜39歳の同じ比率（約1.31倍）より差が広がっています。
          </p>
        </section>

        <section id="chingin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金構造基本統計調査：50代の月給・賞与と年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査は、企業規模10人以上の事業所を対象に、2025年6月分の月給と、2024年1〜12月の1年間に支給された賞与などを調べた調査です（令和7年調査、2026年3月24日公表）。年収そのものは公表されていないため、当サイトでは次の式で年収の目安を算出しています。
          </p>
          <p className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 mb-4">
            年収目安（当サイト算出）＝きまって支給する現金給与額×12＋年間賞与その他特別給与額
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「きまって支給する現金給与額」は残業代（超過労働給与額）を含む毎月の給与、「所定内給与額」はそこから残業代などを除いた額で、いずれも税金や社会保険料を差し引く前の額です。この式は<Link href="/knowledge/average-income-35/" className="text-blue-600 hover:underline">35歳の平均年収</Link>・30歳の平均年収の記事、<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link>と同じです。25歳の平均年収の記事は残業代を含まない「所定内給与額×12＋年間賞与その他特別給与額」で算出しているため、比べる際は表の右端の参考列をご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>きまって支給する現金給与額（月）</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                  <th className={thr}>参考：所定内給与額×12＋賞与</th>
                </tr>
              </thead>
              <tbody>
                {chinginRows.map((r) => (
                  <tr key={r.sex + r.age} className={r.age === "50〜54歳" || r.age === "55〜59歳" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.sex}</td>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.shoteinai}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.annual}</td>
                    <td className={tdr}>{r.annualShotei}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・企業規模計10人以上。男女計・男性・女性は学歴計、大学卒は男女計・大学の欄）（e-Stat、2026年12月11日取得）。「年収目安」と「参考」の列は当サイトが算出したもので、統計表に掲載された値ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女計の50〜54歳では、きまって支給する現金給与額が月41万8,500円、年間賞与その他特別給与額が131万6,500円で、年収目安は633万8,500円です。55〜59歳は641万3,500円で、50〜54歳との差は7万5,000円でした。平均勤続年数は50〜54歳が18.0年、55〜59歳が20.5年です。60〜64歳の年収目安は506万2,700円で、55〜59歳から135万800円低くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男性は50〜54歳726万3,900円、55〜59歳733万2,800円、女性は475万2,700円、473万1,600円で、女性は男性の約65%です。大学卒（男女計）は50〜54歳828万6,200円、55〜59歳880万4,400円で、学歴計と異なり55〜59歳で51万8,200円増えています。年間賞与その他特別給与額は所定内給与額の約3.4か月分（50〜54歳・55〜59歳とも）で、35〜39歳の約3.1か月分を上回ります（当サイト算出）。
          </p>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業規模別に見た50代の年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査の統計表には、企業規模（常用労働者数）別の値も掲載されています。次の表は、50〜54歳・55〜59歳の男女計の値から、前節と同じ式で企業規模別の年収目安を当サイトが算出したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（男女計）</th>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>1,000人以上</th>
                  <th className={thr}>100〜999人</th>
                  <th className={thr}>10〜99人</th>
                  <th className={thr}>1,000人以上÷10〜99人</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r.name + r.age} className={r.name.startsWith("産業計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.large}</td>
                    <td className={tdr}>{r.middle}</td>
                    <td className={tdr}>{r.small}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。当サイト算出（きまって支給する現金給与額×12＋年間賞与その他特別給与額）。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・男女計・学歴計）、職種 第5表（産業計・男女計）の企業規模別の欄（e-Stat、2026年12月11日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            産業計の50〜54歳では、企業規模1,000人以上（770万1,900円）と10〜99人（508万7,800円）の差は261万4,100円でした。内訳は、きまって支給する現金給与額の差（月12万6,100円、年換算で151万3,200円）が約58%、年間賞与その他特別給与額の差（110万900円）が約42%です（当サイト算出）。50〜54歳から55〜59歳にかけて、1,000人以上は24万5,200円増える一方、10〜99人は7万5,700円減っており、規模による差は約1.51倍から約1.59倍に広がります。35〜39歳の同じ比率（約1.43倍、35歳の平均年収の記事で算出）と比べても、50代は規模による差が大きい年代です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ソフトウェア作成者は規模による差が約1.25〜1.29倍と産業計より小さく、10〜99人の企業でも50〜54歳の年収目安は625万7,100円と、産業計の100〜999人（607万2,300円）を上回りました。システムコンサルタント・設計者は、10〜99人でも50〜54歳862万6,600円、55〜59歳944万5,700円で、産業計の1,000人以上を上回っています。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニア職種の50代（ソフトウェア作成者・システムコンサルタント・設計者）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査には職種別の集計があり、ITエンジニアに近い職種として「ソフトウェア作成者」（プログラマーなど）と「システムコンサルタント・設計者」（システムエンジニアなど）が設けられています。次の表は、50〜54歳・55〜59歳の値を産業計・情報通信業と並べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（男女計）</th>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>平均年齢（歳）</th>
                  <th className={thr}>勤続年数（年）</th>
                  <th className={thr}>所定内実労働時間数（月）</th>
                  <th className={thr}>きまって支給する現金給与額（月）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                  <th className={thr}>産業計との比</th>
                </tr>
              </thead>
              <tbody>
                {itRows.map((r) => (
                  <tr key={r.name + r.age} className={r.name.startsWith("産業計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.avgAge}</td>
                    <td className={tdr}>{r.years}</td>
                    <td className={tdr}>{r.hours}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.annual}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円、時間数の単位：時間。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・男女計・学歴計・企業規模計10人以上）、職種 第5表（産業計・男女計・企業規模計10人以上）（e-Stat、2026年12月11日取得）。年収目安と産業計との比は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            50〜54歳から55〜59歳にかけての年収目安の変化は、職種によって分かれました。ソフトウェア作成者は2万8,700円減っている一方、システムコンサルタント・設計者は60万1,200円、情報通信業（全職種）は58万6,900円増えています。システムコンサルタント・設計者の55〜59歳の年間賞与その他特別給与額（383万8,400円）は所定内給与額の約6.3か月分で、産業計（約3.4か月分）を大きく上回ります（当サイト算出）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ただし、50代の推計労働者数は、ソフトウェア作成者が50〜54歳6万3,250人・55〜59歳4万4,590人、システムコンサルタント・設計者が1万3,370人・1万3,340人で、35〜39歳（ソフトウェア作成者9万1,670人）より少なくなっています（推計労働者数は統計表の値（十人単位）を人に換算したもの）。人数の少ない集団の平均は、一部の高い年収の影響を受けやすい点にご注意ください。職種ごとの仕事内容や年収の違いは<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>でご説明しています。
          </p>
        </section>

        <section id="compare35" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">35〜39歳との比較（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表は、<Link href="/knowledge/average-income-35/" className="text-blue-600 hover:underline">35歳の平均年収</Link>の記事で算出した35〜39歳の年収目安と、本記事の50代の年収目安を並べたものです。いずれも同じ統計表・同じ式（きまって支給する現金給与額×12＋年間賞与その他特別給与額）によるものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（男女計）</th>
                  <th className={thr}>35〜39歳</th>
                  <th className={thr}>50〜54歳</th>
                  <th className={thr}>55〜59歳</th>
                  <th className={thr}>50〜54歳−35〜39歳</th>
                  <th className={thr}>50〜54歳÷35〜39歳</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.name} className={r.name.startsWith("産業計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.a35}</td>
                    <td className={tdr}>{r.a50}</td>
                    <td className={tdr}>{r.a55}</td>
                    <td className={tdr}>{r.diff}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。当サイト算出。出典は前節の表と同じです（35〜39歳は産業大分類 第1表 18行、職種 第5表 160行・147行）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            産業計・ソフトウェア作成者・システムコンサルタント・設計者は、いずれも35〜39歳から50〜54歳にかけて約1.14倍でした。増加額は産業計77万1,400円、ソフトウェア作成者86万4,200円、システムコンサルタント・設計者135万5,800円です。国税庁の調査（男女計）でも、35〜39歳の502万7千円に対し50〜54歳は64万9千円、55〜59歳は70万4千円高い水準でした。男性は117万1千円・136万4千円高い一方、女性は50〜54歳で13万2千円高く、55〜59歳では5万2千円低くなっています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計による金額の違いと当サイトの他ページとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ50〜54歳・男女計でも、国税庁の平均給与は567万6千円、賃金構造基本統計調査からの年収目安は633万8,500円で、66万円ほどの差があります。2つの調査は、対象者と金額の定義が次のように異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>民間給与実態統計調査（国税庁）</th>
                  <th className={th}>賃金構造基本統計調査（厚生労働省）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>対象者</td><td className={td}>民間の事業所に1年を通じて勤務した給与所得者。正社員（正職員）以外も含みます</td><td className={td}>一般労働者（短時間労働者を除く）。本記事の表は民営事業所の値です</td></tr>
                <tr><td className={td}>企業・事業所の規模</td><td className={td}>従業員1〜4人の小規模な事業所も含みます</td><td className={td}>企業規模10人以上</td></tr>
                <tr><td className={td}>金額の定義</td><td className={td}>1年間（2025年1〜12月）に支払われた給料・手当と賞与の合計（給与総額）の平均</td><td className={td}>2025年6月分のきまって支給する現金給与額と、2024年1〜12月の年間賞与その他特別給与額。年収は公表されておらず、本記事では「6月分×12＋賞与」で当サイトが算出</td></tr>
                <tr><td className={td}>年齢区分</td><td className={td}>5歳刻みの年齢階層（50〜54歳など）</td><td className={td}>5歳刻みの年齢階級（50〜54歳など）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各調査の公表資料の説明をもとに、当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男性の55〜59歳では、国税庁の値（734万1千円）と賃金構造基本統計調査からの目安（733万2,800円）がほぼ同じでした。一方、女性の50〜54歳では国税庁の値（375万5千円）が目安（475万2,700円）を99万7,700円下回っています。表だけで要因を特定することはできませんが、国税庁の調査には短時間勤務の人が含まれることが影響している可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトの<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link>に掲載している年齢階級別の推定年収（50〜54歳：全産業平均633.9万円、ソフトウェア作成者722.4万円、システムコンサルタント・設計者1,103.7万円など）は、本記事と同じ統計表・同じ式によるもので、本記事の値を万円単位で四捨五入したものと一致します。また、<Link href="/age/50s/" className="text-blue-600 hover:underline">50代エンジニアの転職</Link>のページで紹介している50代以上のITエンジニアの平均年収711万円は、民間の転職サービスが自社の集計として公表した値です。対象が転職サービスの利用者であること、「50代以上」という区分であることから、公的統計の値とは対象者・年齢区分ともに異なります。どちらが正しいというものではなく、出典と定義の違いによる差です。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">50代前半と後半の平均はほぼ同じで、差は勤務先や職種によって分かれます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            産業計・男女計では、50〜54歳と55〜59歳の差は国税庁の調査で5万5千円、賃金構造基本統計調査からの年収目安で7万5,000円と小さな差でした。ただし、企業規模1,000人以上では55〜59歳で増え、10〜99人では減っています。職種でも、システムコンサルタント・設計者は増え、ソフトウェア作成者は横ばいからやや減少でした。50代後半の年収の見込みは、全体の平均だけでなく、勤務先の規模や職種ごとの値で確認しておくことをおすすめします。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">男女の平均給与の差は、50代で最も大きくなります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の調査では、女性の平均給与は男性の約61%（35〜39歳）から約53%（50〜54歳）、約49%（55〜59歳）へと、年齢とともに差が広がっています（当サイト算出）。短時間労働者を除いた賃金構造基本統計調査でも、50代の女性の年収目安は男性の約65%で、35〜39歳（約73%）より差が大きくなっています。男女別の詳しい値は<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link>でまとめています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">60〜64歳では、どちらの統計でも平均が下がります</h3>
          <p className="text-slate-600 leading-relaxed">
            60〜64歳の平均は、国税庁の調査で481万1千円（55〜59歳から92万円減）、賃金構造基本統計調査からの年収目安で506万2,700円（同135万800円減）でした。表だけで要因を特定することはできませんが、50代後半は60歳以降の働き方や収入の見通しを立てる時期にあたります。60歳以降の選択肢は<Link href="/knowledge/second-career/" className="text-blue-600 hover:underline">エンジニアのセカンドキャリア</Link>でご説明しています。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字を読むときの注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>平均値です：一部の高い年収が平均を押し上げるため、多くの人が受け取っている額（中央値）は平均より低い可能性があります。本記事で参照した表には中央値の掲載はありません</li>
            <li>額面の金額です：いずれも税金や社会保険料を差し引く前の額です。手取り額の目安は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>などで計算しています</li>
            <li>産業と職種は別の分類です：「情報通信業」は勤務先の事業による分類で、事務職や営業職も含みます。「ソフトウェア作成者」などの職種は本人の仕事による分類で、製造業や金融業などで働く人も含みます</li>
            <li>役職の区別はありません：本記事の表は役職者と非役職者を合わせた平均です。50代は管理職の割合が高い年代のため、役職の有無で年収は大きく異なると考えられます</li>
            <li>企業規模と事業所規模は異なります：賃金構造基本統計調査の規模は企業全体の常用労働者数、国税庁の第10表の規模は事業所ごとの従事員数です</li>
            <li>時点が異なります：国税庁の値は2025年の給与、賃金構造基本統計調査は2025年6月分の月給と2024年の賞与です</li>
            <li>年収目安は当サイトの算出値です：賃金構造基本統計調査は年収を公表していないため、月給の12倍に賞与を足した目安を示しています</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>30代後半の平均年収：<Link href="/knowledge/average-income-35/" className="text-blue-600 hover:underline">35歳の平均年収</Link></li>
            <li>50代エンジニアの転職の進め方：<Link href="/age/50s/" className="text-blue-600 hover:underline">50代エンジニアの転職</Link></li>
            <li>年代ごとの年収と転職の難しさ：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link></li>
            <li>40代の年収：<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収戦略</Link></li>
            <li>60歳以降の働き方：<Link href="/knowledge/second-career/" className="text-blue-600 hover:underline">エンジニアのセカンドキャリア</Link></li>
            <li>男女別の平均年収：<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link></li>
            <li>職種による年収の違い：<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link></li>
          </ul>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月11日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁「令和7年分 民間給与実態統計調査」（2026年9月公表）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm</a>（国税庁ホームページは2026年12月9日から閲覧できない状態のため、数値は下記の e-Stat 掲載の統計表で確認しました）</li>
            <li>e-Stat「民間給与実態統計調査 令和7年分 全国計表 第10表 事業所規模別及び年齢階層別の給与所得者数・給与額」（2026年9月29日公開）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505075&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505075&amp;fileKind=0</a></li>
            <li>e-Stat「民間給与実態統計調査 令和7年分 全国計表 第12表 業種別及び年齢階層別の給与所得者数・給与額」（2026年9月29日公開）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505077&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505077&amp;fileKind=0</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査 結果の概況」（2026年3月24日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&amp;fileKind=4</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第5表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&amp;fileKind=4</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "35歳の平均年収", href: "/knowledge/average-income-35/" },
              { name: "50代エンジニアの転職", href: "/age/50s/" },
              { name: "エンジニアのセカンドキャリア", href: "/knowledge/second-career/" },
              { name: "年収700万円の手取り", href: "/knowledge/take-home-700man/" },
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
