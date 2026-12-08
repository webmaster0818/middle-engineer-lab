import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "35歳の平均年収はいくら？35〜39歳は502.7万円、男女別・企業規模別・IT職の年収目安を公的統計で解説【2026年】";
const DESCRIPTION =
  "国税庁の民間給与実態統計調査（令和7年分）では、35〜39歳の平均給与は502万7千円（男性597万7千円・女性362万3千円）です。賃金構造基本統計調査から当サイトが算出した企業規模別・IT職の年収目安も掲載しています。";
const URL = "/knowledge/average-income-35/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "nta", label: "国税庁：35〜39歳の平均給与と30〜34歳・40〜44歳との比較" },
  { id: "chingin", label: "賃金構造基本統計調査：35〜39歳の月給・賞与と年収目安（当サイト算出）" },
  { id: "size", label: "企業規模別に見た35〜39歳の年収目安（当サイト算出）" },
  { id: "it", label: "ITエンジニア職種の35〜39歳（ソフトウェア作成者・システムコンサルタント・設計者）" },
  { id: "difference", label: "2つの統計の対象と金額の定義" },
  { id: "points", label: "数字から分かること" },
  { id: "notes", label: "数字を読むときの注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "35歳の平均年収はいくらですか？",
    a: "35歳ちょうどの平均年収を公表している公的統計はありません。国税庁の民間給与実態統計調査（令和7年分）では、35歳を含む35〜39歳の階層の平均給与は502万7千円です。2025年の1年間を通じて勤務した給与所得者（正社員以外を含む）が受け取った給料・手当と賞与の合計の平均で、税金や社会保険料を差し引く前の額です。",
  },
  {
    q: "35歳の平均年収は男女でどのくらい違いますか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、35〜39歳の平均給与は男性597万7千円、女性362万3千円で、女性は男性の約61%でした。30〜34歳では約71%、40〜44歳では約57%です（割合は当サイト算出）。短時間労働者を除いた賃金構造基本統計調査（令和7年）から当サイトが算出した年収目安では、35〜39歳の男性614万3,600円、女性448万5,300円で、女性は男性の約73%です。",
  },
  {
    q: "35歳のエンジニアの平均年収はいくらですか？",
    a: "賃金構造基本統計調査（令和7年、企業規模10人以上・男女計）の35〜39歳の値から「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した年収目安は、ソフトウェア作成者が635万9,900円、システムコンサルタント・設計者が968万1,400円です。同じ方法で算出した全産業・全職種の35〜39歳（556万7,100円）と比べると、それぞれ約1.14倍、約1.74倍です。",
  },
  {
    q: "35〜39歳の年収は会社の規模でどのくらい違いますか？",
    a: "賃金構造基本統計調査（令和7年、産業計・男女計）の35〜39歳から当サイトが算出した年収目安は、企業規模1,000人以上が662万2,800円、100〜999人が522万8,400円、10〜99人が463万8,200円で、1,000人以上は10〜99人の約1.43倍でした。ソフトウェア作成者では、1,000人以上が709万8,900円、10〜99人が580万3,700円で、約1.22倍です。",
  },
  {
    q: "35〜39歳の平均年収は30〜34歳・40〜44歳と比べてどのくらい違いますか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、男女計の平均給与は30〜34歳が461万9千円、35〜39歳が502万7千円、40〜44歳が531万2千円で、30代前半から後半にかけて40万8千円、30代後半から40代前半にかけて28万5千円増えています。男性は528万7千円、597万7千円、647万8千円と増えていますが、女性は375万6千円、362万3千円、370万1千円で、35〜39歳が最も低くなっています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 国税庁 令和7年分 民間給与実態統計調査 第10表 その1（シート10_01、事業所規模 合計、1年を通じて勤務した給与所得者）。単位：千円
// 男女計 G427〜G429・G436、男 G141〜G143・G150、女 G284〜G286・G293
// 情報通信業は第12表 その1（シート12_01）F115〜F117・F124
const ntaRows: { age: string; all: string; male: string; female: string; it: string }[] = [
  { age: "30〜34歳", all: "4,619", male: "5,287", female: "3,756", it: "5,744" },
  { age: "35〜39歳", all: "5,027", male: "5,977", female: "3,623", it: "6,602" },
  { age: "40〜44歳", all: "5,312", male: "6,478", female: "3,701", it: "7,348" },
  { age: "全年齢", all: "4,866", male: "5,967", female: "3,418", it: "6,819" },
];

// 賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表「産業計」（民営事業所・企業規模計10人以上）。単位：千円
// 男女計・学歴計 17〜19行、男・学歴計 121〜123行、女・学歴計 225〜227行、男女計・大学 82〜84行（H・I・J列）
// 年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイト算出）
const chinginRows: { sex: string; age: string; kimatte: string; shoteinai: string; bonus: string; annual: string }[] = [
  { sex: "男女計", age: "30〜34歳", kimatte: "348.2", shoteinai: "312.3", bonus: "894.4", annual: "5,072.8" },
  { sex: "男女計", age: "35〜39歳", kimatte: "376.7", shoteinai: "340.6", bonus: "1,046.7", annual: "5,567.1" },
  { sex: "男女計", age: "40〜44歳", kimatte: "398.3", shoteinai: "364.3", bonus: "1,167.2", annual: "5,946.8" },
  { sex: "男性", age: "30〜34歳", kimatte: "375.1", shoteinai: "330.4", bonus: "1,012.8", annual: "5,514.0" },
  { sex: "男性", age: "35〜39歳", kimatte: "411.9", shoteinai: "366.2", bonus: "1,200.8", annual: "6,143.6" },
  { sex: "男性", age: "40〜44歳", kimatte: "440.3", shoteinai: "398.2", bonus: "1,359.4", annual: "6,643.0" },
  { sex: "女性", age: "30〜34歳", kimatte: "304.9", shoteinai: "283.2", bonus: "703.5", annual: "4,362.3" },
  { sex: "女性", age: "35〜39歳", kimatte: "310.7", shoteinai: "292.4", bonus: "756.9", annual: "4,485.3" },
  { sex: "女性", age: "40〜44歳", kimatte: "322.8", shoteinai: "303.6", bonus: "822.2", annual: "4,695.8" },
  { sex: "男女計・大学卒", age: "30〜34歳", kimatte: "378.8", shoteinai: "340.3", bonus: "1,092.0", annual: "5,637.6" },
  { sex: "男女計・大学卒", age: "35〜39歳", kimatte: "419.4", shoteinai: "382.2", bonus: "1,309.6", annual: "6,342.4" },
  { sex: "男女計・大学卒", age: "40〜44歳", kimatte: "459.7", shoteinai: "425.3", bonus: "1,557.1", annual: "7,073.5" },
];

// 35〜39歳の企業規模別 年収目安（男女計、当サイト算出）。単位：千円
// 産業計・情報通信業：産業大分類 第1表 18行（P・R列＝1,000人以上、X・Z列＝100〜999人、AF・AH列＝10〜99人）
// 職種：職種 第5表 160行（ソフトウェア作成者）・147行（システムコンサルタント・設計者）
const sizeRows: { name: string; large: string; middle: string; small: string; ratio: string }[] = [
  { name: "産業計（全職種）", large: "6,622.8", middle: "5,228.4", small: "4,638.2", ratio: "1.43" },
  { name: "情報通信業（全職種）", large: "8,210.0", middle: "6,231.0", small: "5,709.0", ratio: "1.44" },
  { name: "ソフトウェア作成者", large: "7,098.9", middle: "6,148.1", small: "5,803.7", ratio: "1.22" },
  { name: "システムコンサルタント・設計者", large: "11,184.6", middle: "9,551.2", small: "6,584.6", ratio: "1.70" },
];

// 35〜39歳の詳細（男女計・企業規模計10人以上）。単位：歳・年・時間・千円
// 産業計・情報通信業：産業大分類 第1表 18行（学歴計）、職種：職種 第5表 160行・147行（産業計）
const itRows: { name: string; age: string; years: string; hours: string; kimatte: string; bonus: string; annual: string; ratio: string }[] = [
  { name: "産業計（全職種）", age: "37.5", years: "9.6", hours: "161", kimatte: "376.7", bonus: "1,046.7", annual: "5,567.1", ratio: "1.00" },
  { name: "情報通信業（全職種）", age: "37.5", years: "9.6", hours: "161", kimatte: "449.2", bonus: "1,423.6", annual: "6,814.0", ratio: "1.22" },
  { name: "ソフトウェア作成者", age: "37.4", years: "9.2", hours: "161", kimatte: "428.5", bonus: "1,217.9", annual: "6,359.9", ratio: "1.14" },
  { name: "システムコンサルタント・設計者", age: "37.1", years: "11.3", hours: "181", kimatte: "574.8", bonus: "2,783.8", annual: "9,681.4", ratio: "1.74" },
];

// 年収目安の年齢別比較（男女計・企業規模計10人以上、当サイト算出）。単位：千円
const itAgeRows: { age: string; all: string; it: string; sw: string; sc: string }[] = [
  { age: "30〜34歳", all: "5,072.8", it: "5,937.9", sw: "5,595.2", sc: "8,660.9" },
  { age: "35〜39歳", all: "5,567.1", it: "6,814.0", sw: "6,359.9", sc: "9,681.4" },
  { age: "40〜44歳", all: "5,946.8", it: "7,662.5", sw: "6,862.9", sc: "11,890.4" },
];

export default function AverageIncome35Page() {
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
          { name: "35歳の平均年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          35歳の平均年収はいくら？35〜39歳は502.7万円、男女別・企業規模別・IT職の年収目安を公的統計で解説
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月9日 | 公式資料の確認日: 2026年12月9日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】35歳の平均年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>国税庁の民間給与実態統計調査（令和7年分）によると、35歳を含む35〜39歳の平均給与は502万7千円です。男性は597万7千円、女性は362万3千円でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・公的統計は5歳刻みの年齢階層で集計されており、35歳ちょうどの平均は公表されていません。本記事では35〜39歳の値を35歳の目安として扱っています</li>
              <li>・短時間労働者を除いた賃金構造基本統計調査（令和7年）から当サイトが算出した35〜39歳の年収目安は556万7,100円です。企業規模1,000人以上では662万2,800円、10〜99人では463万8,200円でした</li>
              <li>・IT職では、ソフトウェア作成者が635万9,900円（産業計の約1.14倍）、システムコンサルタント・設計者が968万1,400円（約1.74倍）です。いずれも平均値であり、ご自身の年収と比べる際は目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、国税庁の民間給与実態統計調査と厚生労働省の賃金構造基本統計調査の統計表（Excel形式の原本）を当サイトで取得し、2026年12月9日時点で最新の値（国税庁は令和7年分、賃金構造基本統計調査は令和7年調査）から、35〜39歳の平均と前後の年齢階層、男女別の値を抜き出しました。30代後半は勤務先の規模による差が大きくなる年代であるため、企業規模別の年収目安と、ITエンジニアに関係の深い職種「ソフトウェア作成者」「システムコンサルタント・設計者」の値もあわせて当サイトで算出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          30代前半の値は<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳の平均年収</Link>、30代エンジニアの年収を上げる方法は<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月9日"
          sources={[
            "国税庁 令和7年分 民間給与実態統計調査",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁：35〜39歳の平均給与と30〜34歳・40〜44歳との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の民間給与実態統計調査は、民間の事業所に勤める給与所得者の給与を、事業所を対象とした標本調査で集計した統計です。令和7年分（2025年1〜12月の給与）の結果は2026年9月に公表されました。次の表は、全国計表の第10表（事業所規模別及び年齢階層別）のうち事業所規模の合計欄と、第12表（業種別及び年齢階層別）の情報通信業の欄から、当サイトが35〜39歳と前後の年齢階層を抜き出したものです。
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
                  <tr key={r.age} className={r.age === "35〜39歳" ? "bg-petrol-soft font-medium" : r.age === "全年齢" ? "bg-slate-50" : ""}>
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
          <p className="text-xs text-slate-500 mt-2">単位：千円。1年を通じて勤務した給与所得者の平均給与（給与総額÷給与所得者数）です。出典：国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表 その1（事業所規模 合計）・第12表 その1（2026年12月9日取得）。「全年齢」は各表の年齢階層「合計」の欄です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            35〜39歳の平均給与502万7千円は、全年齢の平均（486万6千円）を16万1千円上回ります。この階層の給与所得者数は465万8,383人でした。30〜34歳からの増加額は40万8千円、40〜44歳までの増加額は28万5千円で、30代後半から40代前半にかけては増え方が小さくなっています。男性の35〜39歳（597万7千円）は、男性の全年齢の平均（596万7千円）とほぼ同じ水準です。業種別では、情報通信業の35〜39歳は660万2千円で、全業種の35〜39歳の約1.31倍でした（当サイト算出）。
          </p>
        </section>

        <section id="chingin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金構造基本統計調査：35〜39歳の月給・賞与と年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査は、企業規模10人以上の事業所を対象に、2025年6月分の月給と、2024年1〜12月の1年間に支給された賞与などを調べた調査です（令和7年調査、2026年3月24日公表）。年収そのものは公表されていないため、当サイトでは次の式で年収の目安を算出しています。
          </p>
          <p className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 mb-4">
            年収目安（当サイト算出）＝きまって支給する現金給与額×12＋年間賞与その他特別給与額
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「きまって支給する現金給与額」は残業代（超過労働給与額）を含む毎月の給与、「所定内給与額」はそこから残業代などを除いた額で、いずれも税金や社会保険料を差し引く前の額です。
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
                </tr>
              </thead>
              <tbody>
                {chinginRows.map((r) => (
                  <tr key={r.sex + r.age} className={r.age === "35〜39歳" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.sex}</td>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.shoteinai}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・企業規模計10人以上。男女計・男性・女性は学歴計、大学卒は男女計・大学の欄）（e-Stat、2026年12月9日取得）。年収目安の列は当サイトが上記の式で算出したもので、統計表に掲載された値ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女計の35〜39歳では、きまって支給する現金給与額が月37万6,700円、年間賞与その他特別給与額が104万6,700円で、年収目安は556万7,100円です。この年齢階級の平均年齢は37.5歳、平均勤続年数は9.6年でした。30〜34歳からの増加額49万4,300円のうち、賞与の増加（15万2,300円）が約3割を占めています。大学卒（男女計）の35〜39歳は634万2,400円で、学歴計より77万5,300円高い水準です。男性は614万3,600円、女性は448万5,300円で、女性の30〜34歳からの増加額は12万3,000円にとどまりました。
          </p>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業規模別に見た35〜39歳の年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査の統計表には、企業規模（常用労働者数）別の値も掲載されています。次の表は、35〜39歳・男女計の値から、前節と同じ式で企業規模別の年収目安を当サイトが算出したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>35〜39歳（男女計）</th>
                  <th className={thr}>1,000人以上</th>
                  <th className={thr}>100〜999人</th>
                  <th className={thr}>10〜99人</th>
                  <th className={thr}>1,000人以上÷10〜99人</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r.name} className={r.name.startsWith("産業計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.large}</td>
                    <td className={tdr}>{r.middle}</td>
                    <td className={tdr}>{r.small}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。当サイト算出（きまって支給する現金給与額×12＋年間賞与その他特別給与額）。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・男女計・学歴計）、職種 第5表（産業計・男女計）の企業規模別の欄（e-Stat、2026年12月9日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            産業計の35〜39歳では、企業規模1,000人以上（662万2,800円）と10〜99人（463万8,200円）の差は198万4,600円でした。内訳は、きまって支給する現金給与額が月43万4,900円と32万7,700円（年換算で128万6,400円の差）、年間賞与その他特別給与額が140万4,000円と70万5,800円（69万8,200円の差）です。ソフトウェア作成者では規模による差が約1.22倍と産業計より小さく、10〜99人の企業でも年収目安は580万3,700円で、産業計の1,000人以上を除くどの規模よりも高い水準でした。一方、システムコンサルタント・設計者は1,000人以上が1,118万4,600円、10〜99人が658万4,600円で、規模による差が最も大きくなっています。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニア職種の35〜39歳（ソフトウェア作成者・システムコンサルタント・設計者）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査には職種別の集計があり、ITエンジニアに近い職種として「ソフトウェア作成者」（プログラマーなど）と「システムコンサルタント・設計者」（システムエンジニアなど）が設けられています。次の表は、35〜39歳の値を産業計・情報通信業と並べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>35〜39歳（男女計）</th>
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
                  <tr key={r.name} className={r.name.startsWith("産業計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.age}</td>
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
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円、時間数の単位：時間。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・男女計・学歴計・企業規模計10人以上）、職種 第5表（産業計・男女計・企業規模計10人以上）（e-Stat、2026年12月9日取得）。年収目安と産業計との比は当サイト算出です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-2">30〜34歳・40〜44歳との比較（年収目安）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>産業計</th>
                  <th className={thr}>情報通信業</th>
                  <th className={thr}>ソフトウェア作成者</th>
                  <th className={thr}>システムコンサルタント・設計者</th>
                </tr>
              </thead>
              <tbody>
                {itAgeRows.map((r) => (
                  <tr key={r.age} className={r.age === "35〜39歳" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.all}</td>
                    <td className={tdr}>{r.it}</td>
                    <td className={tdr}>{r.sw}</td>
                    <td className={tdr}>{r.sc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。当サイト算出（きまって支給する現金給与額×12＋年間賞与その他特別給与額）。出典は上の表と同じです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            35〜39歳の年収目安は、ソフトウェア作成者が産業計より79万2,800円高く、システムコンサルタント・設計者は411万4,300円高くなりました。システムコンサルタント・設計者の年間賞与その他特別給与額（278万3,800円）は所定内給与額の約5.1か月分（当サイト算出）で、産業計（約3.1か月分）を大きく上回ります。また、システムコンサルタント・設計者の35〜39歳は所定内実労働時間数が月181時間で、産業計（161時間）より20時間長い点も表から読み取れます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            30〜34歳から35〜39歳にかけての増加額は、産業計の49万4,300円に対し、ソフトウェア作成者は76万4,700円でした。35〜39歳から40〜44歳にかけては、ソフトウェア作成者が50万3,000円、システムコンサルタント・設計者が220万9,000円で、システムコンサルタント・設計者では40代前半に賞与（398万9,600円）が大きく増えています。職種ごとの仕事内容や年収の違いは<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>でご説明しています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2つの統計の対象と金額の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ35〜39歳・男女計でも、国税庁の平均給与は502万7千円、賃金構造基本統計調査からの年収目安は556万7,100円で、54万円ほどの差があります。2つの調査は、対象者と金額の定義が次のように異なります。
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
                <tr><td className={td}>年齢区分</td><td className={td}>5歳刻みの年齢階層（35〜39歳など）</td><td className={td}>5歳刻みの年齢階級（35〜39歳など）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各調査の公表資料の説明をもとに、当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            35〜39歳の女性では、国税庁の値（362万3千円）と賃金構造基本統計調査からの目安（448万5,300円）の差が86万2,300円と、男性の差（16万6,600円）より大きくなっています。表だけで要因を特定することはできませんが、国税庁の調査には短時間勤務の人が含まれることが影響している可能性があります。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">30代後半は、男女の平均給与の差がさらに広がる年代です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の調査では、女性の平均給与は男性の約71%（30〜34歳）から約61%（35〜39歳）、約57%（40〜44歳）へと、年齢とともに差が広がっています。女性の平均給与は35〜39歳が362万3千円で、30〜44歳の3つの階層のうち最も低い値でした。短時間労働者を除いた賃金構造基本統計調査では、35〜39歳の女性の年収目安は男性の約73%で、差は国税庁の値より小さくなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">勤務先の規模による差は、全体では約1.4倍です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            産業計の35〜39歳では、企業規模1,000人以上の年収目安は10〜99人の約1.43倍でした。差の約65%は毎月の給与、約35%は賞与によるものです（当サイト算出）。ソフトウェア作成者では規模による差が約1.22倍と小さく、規模の小さい企業でも産業計の平均を上回っています。転職先を比べる際は、企業規模だけでなく、職種ごとの給与水準と賞与の実績を確認しておくと、年収の見込みを立てやすくなります。賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>で詳しくまとめています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">IT職の35〜39歳は、どちらの統計でも全体の平均を上回ります</h3>
          <p className="text-slate-600 leading-relaxed">
            業種で見た国税庁の情報通信業（660万2千円、全業種の約1.31倍）でも、職種で見た賃金構造基本統計調査のソフトウェア作成者（年収目安635万9,900円、産業計の約1.14倍）でも、35〜39歳のIT分野の平均は全体の平均より高い水準でした。ただし、システムコンサルタント・設計者の35〜39歳の推計労働者数は1万8,430人で、ソフトウェア作成者（9万1,670人）の約2割と小さな集団です（推計労働者数は統計表の値（十人単位）を人に換算したもの）。個々の企業や職務内容によって年収は大きく異なります。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字を読むときの注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>平均値です：一部の高い年収が平均を押し上げるため、多くの人が受け取っている額（中央値）は平均より低い可能性があります。本記事で参照した表には中央値の掲載はありません</li>
            <li>額面の金額です：いずれも税金や社会保険料を差し引く前の額です。手取り額の目安は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>で計算しています</li>
            <li>産業と職種は別の分類です：「情報通信業」は勤務先の事業による分類で、事務職や営業職も含みます。「ソフトウェア作成者」などの職種は本人の仕事による分類で、製造業や金融業などで働く人も含みます</li>
            <li>企業規模と事業所規模は異なります：賃金構造基本統計調査の規模は企業全体の常用労働者数、国税庁の第10表の規模は事業所ごとの従事員数です</li>
            <li>時点が異なります：国税庁の値は2025年の給与、賃金構造基本統計調査は2025年6月分の月給と2024年の賞与です</li>
            <li>年収目安は当サイトの算出値です：賃金構造基本統計調査は年収を公表していないため、月給の12倍に賞与を足した目安を示しています</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>30代前半の平均年収：<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳の平均年収</Link></li>
            <li>30代エンジニアの年収を上げる方法：<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link></li>
            <li>40代の年収：<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収相場</Link></li>
            <li>年代ごとの年収と転職の難しさ：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link></li>
            <li>男女別の平均年収：<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link></li>
            <li>職種による年収の違い：<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link></li>
            <li>転職時の年収交渉：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉の進め方</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月9日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁「令和7年分 民間給与実態統計調査」（2026年9月公表）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表 事業所規模別及び年齢階層別の給与所得者数・給与額：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第12表 業種別及び年齢階層別の給与所得者数・給与額：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_12.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_12.xlsx</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査 結果の概況」（2026年3月24日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&amp;fileKind=4</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第5表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&amp;fileKind=4</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "30歳の平均年収", href: "/knowledge/average-income-30/" },
              { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/" },
              { name: "40代エンジニアの年収相場", href: "/knowledge/salary-40s/" },
              { name: "年収500万円の手取り", href: "/knowledge/take-home-500man/" },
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
