import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "30歳の平均年収はいくら？30〜34歳は461.9万円、男女別・ITエンジニア職種との比較を公的統計で解説【2026年】";
const DESCRIPTION =
  "国税庁の民間給与実態統計調査（令和7年分）では、30〜34歳の平均給与は461万9千円（男性528万7千円・女性375万6千円）でした。賃金構造基本統計調査（令和7年）から当サイトが算出したソフトウェア作成者などIT職の年収目安とも比較しています。";
const URL = "/knowledge/average-income-30/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "nta", label: "国税庁：30〜34歳の平均給与（男女別・前後の年齢階層）" },
  { id: "chingin", label: "賃金構造基本統計調査：30〜34歳の月給・賞与と年収目安（当サイト算出）" },
  { id: "it", label: "ITエンジニア職種との比較（ソフトウェア作成者・システムコンサルタント・設計者）" },
  { id: "difference", label: "国税庁と賃金構造基本統計調査で金額が違う理由" },
  { id: "points", label: "数字から分かること" },
  { id: "notes", label: "数字を読むときの注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "30歳の平均年収はいくらですか？",
    a: "30歳ちょうどの平均年収を公表している公的統計はありませんが、国税庁の民間給与実態統計調査（令和7年分）では、30歳を含む30〜34歳の階層の平均給与は461万9千円です。これは1年を通じて勤務した給与所得者（正社員以外を含む）の、2025年1〜12月の給与・手当・賞与の合計の平均です。",
  },
  {
    q: "30歳の平均年収は男女でどのくらい違いますか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、30〜34歳の平均給与は男性528万7千円、女性375万6千円で、男性が女性の約1.41倍でした。短時間労働者を除いた賃金構造基本統計調査（令和7年）から当サイトが算出した年収目安では、30〜34歳の男性551万4千円、女性436万2千円です。",
  },
  {
    q: "30歳のエンジニアの平均年収はいくらですか？",
    a: "賃金構造基本統計調査（令和7年、企業規模10人以上・男女計）の30〜34歳の値から「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した年収目安は、ソフトウェア作成者が559万5,200円、システムコンサルタント・設計者が866万900円です。同じ方法で算出した全産業・全職種の30〜34歳（507万2,800円）と比べると、それぞれ約1.10倍、約1.71倍です。",
  },
  {
    q: "国税庁と厚生労働省の統計で30代前半の平均年収が違うのはなぜですか？",
    a: "対象と算出方法が異なるためです。国税庁の民間給与実態統計調査は、パートタイムなど正社員以外を含む1年勤続の給与所得者が実際に受け取った1年間の給与総額の平均です。賃金構造基本統計調査は、短時間労働者を除く一般労働者（企業規模10人以上）の6月分の月給と前年1年間の賞与の調査で、年収は当サイトが月給を12倍して賞与を足した目安です。",
  },
  {
    q: "30〜34歳の平均年収は25〜29歳・35〜39歳と比べてどのくらい違いますか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、男女計の平均給与は25〜29歳が425万円、30〜34歳が461万9千円、35〜39歳が502万7千円で、5歳ごとに約37万〜41万円増えています。男性は459万6千円、528万7千円、597万7千円と増えていますが、女性は382万7千円、375万6千円、362万3千円で、30代では少しずつ低くなっています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 国税庁 令和7年分 民間給与実態統計調査 第10表 その1（事業所規模 合計、1年を通じて勤務した給与所得者）。単位：千円
// 情報通信業は第12表 その1（業種別・男女計）
const ntaRows: { age: string; all: string; male: string; female: string; it: string }[] = [
  { age: "25〜29歳", all: "4,250", male: "4,596", female: "3,827", it: "4,934" },
  { age: "30〜34歳", all: "4,619", male: "5,287", female: "3,756", it: "5,744" },
  { age: "35〜39歳", all: "5,027", male: "5,977", female: "3,623", it: "6,602" },
  { age: "全年齢", all: "4,866", male: "5,967", female: "3,418", it: "6,819" },
];

// 賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表「産業計」（民営事業所・学歴計・企業規模計10人以上）。単位：千円
// 年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイト算出）
const chinginRows: { sex: string; age: string; kimatte: string; shoteinai: string; bonus: string; annual: string }[] = [
  { sex: "男女計", age: "25〜29歳", kimatte: "312.9", shoteinai: "279.4", bonus: "727.2", annual: "4,482.0" },
  { sex: "男女計", age: "30〜34歳", kimatte: "348.2", shoteinai: "312.3", bonus: "894.4", annual: "5,072.8" },
  { sex: "男女計", age: "35〜39歳", kimatte: "376.7", shoteinai: "340.6", bonus: "1,046.7", annual: "5,567.1" },
  { sex: "男性", age: "25〜29歳", kimatte: "329.0", shoteinai: "288.0", bonus: "791.6", annual: "4,739.6" },
  { sex: "男性", age: "30〜34歳", kimatte: "375.1", shoteinai: "330.4", bonus: "1,012.8", annual: "5,514.0" },
  { sex: "男性", age: "35〜39歳", kimatte: "411.9", shoteinai: "366.2", bonus: "1,200.8", annual: "6,143.6" },
  { sex: "女性", age: "25〜29歳", kimatte: "293.0", shoteinai: "268.8", bonus: "647.3", annual: "4,163.3" },
  { sex: "女性", age: "30〜34歳", kimatte: "304.9", shoteinai: "283.2", bonus: "703.5", annual: "4,362.3" },
  { sex: "女性", age: "35〜39歳", kimatte: "310.7", shoteinai: "292.4", bonus: "756.9", annual: "4,485.3" },
];

// 30〜34歳の詳細（男女計・企業規模計10人以上）。単位：歳・年・千円
// 産業計・情報通信業：産業大分類 第1表（学歴計）、職種：職種 第5表（産業計）
const itRows: { name: string; age: string; years: string; kimatte: string; shoteinai: string; bonus: string; annual: string; ratio: string }[] = [
  { name: "産業計（全職種）", age: "32.5", years: "6.7", kimatte: "348.2", shoteinai: "312.3", bonus: "894.4", annual: "5,072.8", ratio: "1.00" },
  { name: "情報通信業（全職種）", age: "32.4", years: "6.2", kimatte: "401.3", shoteinai: "363.4", bonus: "1,122.3", annual: "5,937.9", ratio: "1.17" },
  { name: "ソフトウェア作成者", age: "32.4", years: "6.1", kimatte: "384.5", shoteinai: "347.7", bonus: "981.2", annual: "5,595.2", ratio: "1.10" },
  { name: "システムコンサルタント・設計者", age: "32.3", years: "6.2", kimatte: "543.9", shoteinai: "505.7", bonus: "2,134.1", annual: "8,660.9", ratio: "1.71" },
];

// 年収目安の年齢別比較（男女計・企業規模計10人以上、当サイト算出）。単位：千円
const itAgeRows: { age: string; all: string; it: string; sw: string; sc: string }[] = [
  { age: "25〜29歳", all: "4,482.0", it: "4,964.9", sw: "4,847.1", sc: "6,416.0" },
  { age: "30〜34歳", all: "5,072.8", it: "5,937.9", sw: "5,595.2", sc: "8,660.9" },
  { age: "35〜39歳", all: "5,567.1", it: "6,814.0", sw: "6,359.9", sc: "9,681.4" },
];

export default function AverageIncome30Page() {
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
          { name: "30歳の平均年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          30歳の平均年収はいくら？30〜34歳は461.9万円、男女別・ITエンジニア職種との比較を公的統計で解説
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】30歳の平均年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>国税庁の民間給与実態統計調査（令和7年分）によると、30歳を含む30〜34歳の平均給与は461万9千円です。男性は528万7千円、女性は375万6千円でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・公的統計は5歳刻みの年齢階層で集計されており、30歳ちょうどの平均は公表されていません。本記事では30〜34歳の値を30歳の目安として扱っています</li>
              <li>・短時間労働者を除いた賃金構造基本統計調査（令和7年）から当サイトが算出した30〜34歳の年収目安は507万2,800円です。IT職では、ソフトウェア作成者が559万5,200円（約1.10倍）、システムコンサルタント・設計者が866万900円（約1.71倍）でした</li>
              <li>・2つの統計は対象者と算出方法が異なるため、金額に差があります。いずれも平均値であり、ご自身の年収と比べる際は目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「30歳の平均年収」として紹介される金額は、参照する統計によって400万円台から500万円台まで異なります。本記事では、国税庁の民間給与実態統計調査と厚生労働省の賃金構造基本統計調査の統計表を当サイトで開き、2026年12月7日時点で最新の値（国税庁は令和7年分、賃金構造基本統計調査は令和7年調査）から、30〜34歳の平均と前後の年齢階層、男女別の値を抜き出しました。あわせて、ITエンジニアに関係の深い職種「ソフトウェア作成者」「システムコンサルタント・設計者」と、全産業・全職種の平均との差を当サイトで算出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、30歳時点の世の中全体の平均年収と、IT職との比較に絞っています。30代エンジニアの年収を上げる方法や評価されるスキルについては<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link>、40代・50代を含めた年代ごとの年収と転職の難しさについては<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁：30〜34歳の平均給与（男女別・前後の年齢階層）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の民間給与実態統計調査は、民間の事業所に勤める給与所得者の給与を、事業所を対象とした標本調査で集計した統計です。令和7年分（2025年1〜12月の給与）の結果は2026年9月に公表されました。次の表は、全国計表の第10表（事業所規模別及び年齢階層別）のうち事業所規模の合計欄と、第12表（業種別及び年齢階層別）の情報通信業の欄から、当サイトが30歳前後の年齢階層を抜き出したものです。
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
                  <tr key={r.age} className={r.age === "30〜34歳" ? "bg-petrol-soft font-medium" : r.age === "全年齢" ? "bg-slate-50" : ""}>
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
          <p className="text-xs text-slate-500 mt-2">単位：千円。1年を通じて勤務した給与所得者の平均給与（給与総額÷給与所得者数）です。出典：国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表 その1（事業所規模 合計）・第12表 その1（2026年12月7日取得）。「全年齢」は各表の年齢階層「合計」の欄です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            30〜34歳の平均給与461万9千円は、全年齢の平均（486万6千円）より24万7千円低い水準です。この調査の「平均給与」は、1年間に支払われた給料・手当と賞与の合計を人数で割ったもので、税金や社会保険料を差し引く前の額面です。パートタイムなど正社員（正職員）以外の人も含まれています。業種別では、情報通信業の30〜34歳は574万4千円で、全業種の30〜34歳の約1.24倍でした（当サイト算出）。
          </p>
        </section>

        <section id="chingin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金構造基本統計調査：30〜34歳の月給・賞与と年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査は、企業規模10人以上の事業所を対象に、2025年6月分の月給と、2024年1〜12月の1年間に支給された賞与などを調べた調査です（令和7年調査、2026年3月24日公表）。年収そのものは公表されていないため、当サイトでは次の式で年収の目安を算出しています。
          </p>
          <p className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 mb-4">
            年収目安（当サイト算出）＝きまって支給する現金給与額×12＋年間賞与その他特別給与額
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「きまって支給する現金給与額」は、残業代（超過労働給与額）を含む毎月の給与で、税金や社会保険料を差し引く前の額です。「所定内給与額」は、そこから残業代などを除いた額です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>性別</th>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>きまって支給する現金給与額（月）</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {chinginRows.map((r) => (
                  <tr key={r.sex + r.age} className={r.age === "30〜34歳" ? "bg-petrol-soft font-medium" : ""}>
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
          <p className="text-xs text-slate-500 mt-2">単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・学歴計・企業規模計10人以上）（e-Stat、2026年12月7日取得）。年収目安の列は当サイトが上記の式で算出したもので、統計表に掲載された値ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女計の30〜34歳では、きまって支給する現金給与額が月34万8,200円、年間賞与その他特別給与額が89万4,400円で、年収目安は507万2,800円です。この年齢階級の平均年齢は32.5歳、平均勤続年数は6.7年でした。男性は551万4,000円、女性は436万2,300円で、国税庁の調査に比べて男女の差は小さくなっています。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニア職種との比較（ソフトウェア作成者・システムコンサルタント・設計者）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査には職種別の集計があり、ITエンジニアに近い職種として「ソフトウェア作成者」（プログラマーなど）と「システムコンサルタント・設計者」（システムエンジニアなど）が設けられています。次の表は、30〜34歳の値を産業計・情報通信業と並べ、前節と同じ式で年収目安を算出したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>30〜34歳（男女計）</th>
                  <th className={thr}>平均年齢（歳）</th>
                  <th className={thr}>勤続年数（年）</th>
                  <th className={thr}>きまって支給する現金給与額（月）</th>
                  <th className={thr}>所定内給与額（月）</th>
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
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.shoteinai}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.annual}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・男女計・学歴計・企業規模計10人以上）、職種 第5表（産業計・男女計・企業規模計10人以上）（e-Stat、2026年12月7日取得）。年収目安と産業計との比は当サイト算出です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-2">25〜29歳・35〜39歳との比較（年収目安）</h3>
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
                  <tr key={r.age} className={r.age === "30〜34歳" ? "bg-petrol-soft font-medium" : ""}>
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
            30〜34歳の年収目安は、ソフトウェア作成者が産業計より52万2,400円高く、システムコンサルタント・設計者は358万8,100円高くなりました。ソフトウェア作成者の差は主に月給（きまって支給する現金給与額で月3万6,300円の差）によるもので、システムコンサルタント・設計者は月給に加えて年間賞与（213万4,100円）が産業計の約2.4倍と大きく上回っています。30〜34歳から35〜39歳にかけての増加額は、産業計の49万4,300円に対し、ソフトウェア作成者は76万4,700円、システムコンサルタント・設計者は102万500円でした。職種ごとの仕事内容や年収の違いは<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>でご説明しています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁と賃金構造基本統計調査で金額が違う理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ30〜34歳・男女計でも、国税庁の平均給与は461万9千円、賃金構造基本統計調査からの年収目安は507万2,800円で、45万円ほどの差があります。2つの調査は、対象者と金額の定義が次のように異なります。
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
                <tr><td className={td}>企業・事業所の規模</td><td className={td}>従業員1〜4人の小規模な事業所も含みます</td><td className={td}>企業規模10人以上（本記事の表）</td></tr>
                <tr><td className={td}>金額の定義</td><td className={td}>1年間（2025年1〜12月）に支払われた給料・手当と賞与の合計（給与総額）の平均</td><td className={td}>2025年6月分のきまって支給する現金給与額と、2024年1〜12月の年間賞与その他特別給与額。年収は公表されておらず、本記事では「6月分×12＋賞与」で当サイトが算出</td></tr>
                <tr><td className={td}>年齢区分</td><td className={td}>5歳刻みの年齢階層（30〜34歳など）</td><td className={td}>5歳刻みの年齢階級（30〜34歳など）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各調査の公表資料の説明をもとに、当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            国税庁の値は正社員以外を含み、規模の小さい事業所も対象にしているため、賃金構造基本統計調査からの目安より低くなる傾向があります。30〜34歳の女性では、国税庁の値（375万6千円）と賃金構造基本統計調査からの目安（436万2,300円）の差が60万6,300円と、男性の差（22万7,000円）より大きくなっています。表だけで要因を特定することはできませんが、短時間勤務の人が含まれるかどうかの違いが影響している可能性があります。一方、賃金構造基本統計調査からの目安は6月分の月給を12倍しているため、6月以外の残業の増減や昇給は反映されません。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">男性は30代に入っても平均給与が増え続け、女性はほぼ横ばいです</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の調査では、男性の平均給与は25〜29歳の459万6千円から30〜34歳の528万7千円、35〜39歳の597万7千円へと、5歳ごとに約69万円増えています。女性は382万7千円、375万6千円、362万3千円と、30代では少しずつ低くなっています。男女計で5歳ごとに約37万〜41万円増えているのは、主に男性の増加によるものです。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">IT職の30〜34歳は、どちらの統計でも全体の平均を上回ります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            業種で見た国税庁の情報通信業（574万4千円、全業種の約1.24倍）でも、職種で見た賃金構造基本統計調査のソフトウェア作成者（年収目安559万5,200円、産業計の約1.10倍）でも、30〜34歳のIT分野の平均は全体の平均より高い水準でした。ただし、システムコンサルタント・設計者の30〜34歳の推計労働者数は2万8,850人で、ソフトウェア作成者（12万8,960人）の約2割と小さな集団です。システムの設計やコンサルティングを担う職種の平均が高い結果でしたが、個々の企業や職務内容によって年収は大きく異なります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">30代前半は、年間賞与の差が年収の差として表れやすい時期です</h3>
          <p className="text-slate-600 leading-relaxed">
            賃金構造基本統計調査の産業計では、30〜34歳の年間賞与その他特別給与額（89万4,400円）は所定内給与額の約2.9か月分でした（当サイト算出）。情報通信業では112万2,300円（約3.1か月分）、システムコンサルタント・設計者では213万4,100円（約4.2か月分）です。転職先を比べる際は、月給だけでなく賞与の実績も確認しておくと、年収の見込みを立てやすくなります。賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>で詳しくまとめています。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字を読むときの注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>平均値です：一部の高い年収が平均を押し上げるため、多くの人が受け取っている額（中央値）は平均より低い可能性があります。本記事で参照した表には中央値の掲載はありません</li>
            <li>額面の金額です：いずれも税金や社会保険料を差し引く前の額です。手取り額の目安は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>で計算しています</li>
            <li>産業と職種は別の分類です：「情報通信業」は勤務先の事業による分類で、事務職や営業職も含みます。「ソフトウェア作成者」などの職種は本人の仕事による分類で、製造業や金融業などで働く人も含みます</li>
            <li>時点が異なります：国税庁の値は2025年の給与、賃金構造基本統計調査は2025年6月分の月給と2024年の賞与です</li>
            <li>年収目安は当サイトの算出値です：賃金構造基本統計調査は年収を公表していないため、月給の12倍に賞与を足した目安を示しています</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>30代エンジニアの年収を上げる方法：<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link></li>
            <li>年代ごとの年収と転職の難しさ：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link></li>
            <li>職種による年収の違い：<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link></li>
            <li>賞与の平均額：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link></li>
            <li>年収と所得の違い：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月7日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁「令和7年分 民間給与実態統計調査」（2026年9月公表）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm</a>（調査結果の概要：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025_001.pdf</a>）</li>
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
              { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/" },
              { name: "年代別 エンジニア年収・転職難易度 早見表", href: "/salary/age-salary/" },
              { name: "ボーナスの平均", href: "/knowledge/bonus-average/" },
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
