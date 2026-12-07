import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "平均月収はいくら？所定内給与額は34万600円、年齢別・男女別・IT職種別の月収を公的統計で比較【2026年】";
const DESCRIPTION =
  "厚生労働省の賃金構造基本統計調査（令和7年）では、一般労働者の月給にあたる所定内給与額の平均は34万600円（男性37万3,400円・女性28万5,900円）でした。毎月勤労統計調査との定義の違い、年齢別・IT職種別の月収、当サイト算出の年収目安も掲載しています。";
const URL = "/knowledge/average-monthly-income/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「月収」の定義は統計ごとに異なります（比較表）" },
  { id: "overall", label: "賃金構造基本統計調査：男女計・男性・女性の平均月収" },
  { id: "age", label: "年齢階級別の平均月収（所定内給与額）" },
  { id: "it", label: "ITエンジニアの平均月収（情報通信業・ソフトウェア作成者・システムコンサルタント・設計者）" },
  { id: "maikin", label: "毎月勤労統計調査：令和7年平均の月間現金給与額" },
  { id: "annual", label: "月収から年収を見積もる計算式（当サイト算出）" },
  { id: "points", label: "数字から分かること" },
  { id: "notes", label: "数字を読むときの注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "日本の平均月収はいくらですか？",
    a: "厚生労働省の賃金構造基本統計調査（令和7年）では、短時間労働者を除く一般労働者（民営事業所・企業規模10人以上）の所定内給与額の平均は34万600円です。所定内給与額は残業代などを含まない毎月の給与で、一般に「月給」と呼ばれる金額に近いものです。残業代などを含むきまって支給する現金給与額は37万500円でした。いずれも税金や社会保険料を差し引く前の額です。",
  },
  {
    q: "男女別の平均月収はいくらですか？",
    a: "同じ調査の所定内給与額は、男性37万3,400円、女性28万5,900円です。厚生労働省は女性の賃金を男性の76.6（男性＝100）と公表しています。年齢階級別に見ると、20〜24歳では女性が男性の97.5％ですが、55〜59歳では68.6％まで差が広がります（当サイト算出）。",
  },
  {
    q: "「所定内給与額」と「きまって支給する現金給与額」の違いは何ですか？",
    a: "きまって支給する現金給与額は、就業規則などで定められた条件で毎月支払われる給与で、残業代（超過労働給与額）を含みます。所定内給与額は、そこから時間外勤務手当・深夜勤務手当・休日出勤手当などを差し引いた額です。賃金構造基本統計調査の概況で「賃金」と呼ばれているのは所定内給与額の平均です。賞与はどちらにも含まれません。",
  },
  {
    q: "毎月勤労統計調査の平均月収が賃金構造基本統計調査と違うのはなぜですか？",
    a: "毎月勤労統計調査の「現金給与総額」は、毎月の給与に賞与などの特別に支払われた給与を含めた1か月平均です。令和7年平均の現金給与総額は、パートタイム労働者を含む就業形態計で35万5,941円、一般労働者で46万5,923円でした。対象となる事業所の規模（5人以上）や、年平均であること（賃金構造基本統計調査は6月分）も異なります。",
  },
  {
    q: "ITエンジニアの平均月収はいくらですか？",
    a: "賃金構造基本統計調査（令和7年、企業規模10人以上・男女計）の所定内給与額は、ソフトウェア作成者が35万6,800円、システムコンサルタント・設計者が50万6,800円です。勤務先の産業で見た情報通信業（全職種）は40万6,000円でした。全産業・全職種の34万600円と比べると、それぞれ約1.05倍、約1.49倍、約1.19倍です（当サイト算出）。",
  },
  {
    q: "平均月収から年収はどのように計算できますか？",
    a: "当サイトでは、賃金構造基本統計調査の値を用いて「所定内給与額×12＋年間賞与その他特別給与額」で残業代を除いた年収目安を算出しています。一般労働者の男女計では34万600円×12＋100万9,600円＝509万6,800円です。残業代を含めた「きまって支給する現金給与額×12＋年間賞与」では545万5,600円になります。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表「産業計」（民営事業所・学歴計・企業規模計10人以上）。単位：歳・年・千円
// 超過労働給与額相当＝きまって支給する現金給与額−所定内給与額、賞与の月数＝年間賞与÷所定内給与額（いずれも当サイト算出）
const overallRows: { sex: string; age: string; years: string; shotei: string; kimatte: string; over: string; bonus: string; months: string }[] = [
  { sex: "男女計", age: "44.4", years: "12.7", shotei: "340.6", kimatte: "370.5", over: "29.9", bonus: "1,009.6", months: "2.96" },
  { sex: "男性", age: "45.2", years: "14.2", shotei: "373.4", kimatte: "410.0", over: "36.6", bonus: "1,187.0", months: "3.18" },
  { sex: "女性", age: "43.2", years: "10.4", shotei: "285.9", kimatte: "304.7", over: "18.8", bonus: "714.3", months: "2.50" },
];

// 同 第1表「産業計」の年齢階級別 所定内給与額（千円）。女性÷男性は当サイト算出
const ageRows: { age: string; all: string; male: string; female: string; ratio: string }[] = [
  { age: "20〜24歳", all: "242.8", male: "245.7", female: "239.6", ratio: "97.5％" },
  { age: "25〜29歳", all: "279.4", male: "288.0", female: "268.8", ratio: "93.3％" },
  { age: "30〜34歳", all: "312.3", male: "330.4", female: "283.2", ratio: "85.7％" },
  { age: "35〜39歳", all: "340.6", male: "366.2", female: "292.4", ratio: "79.8％" },
  { age: "40〜44歳", all: "364.3", male: "398.2", female: "303.6", ratio: "76.2％" },
  { age: "45〜49歳", all: "377.9", male: "420.7", female: "305.7", ratio: "72.7％" },
  { age: "50〜54歳", all: "388.8", male: "437.5", female: "305.4", ratio: "69.8％" },
  { age: "55〜59歳", all: "396.2", male: "445.6", female: "305.7", ratio: "68.6％" },
  { age: "60〜64歳", all: "329.3", male: "358.5", female: "270.8", ratio: "75.5％" },
  { age: "年齢計", all: "340.6", male: "373.4", female: "285.9", ratio: "76.6％" },
];

// 年齢計・男女計・企業規模計10人以上。産業計・情報通信業：産業大分類 第1表（民営事業所・学歴計）、職種：職種 第1表（産業計）。単位：歳・年・千円
const itRows: { name: string; age: string; years: string; shotei: string; kimatte: string; over: string; bonus: string; ratio: string }[] = [
  { name: "産業計（全職種）", age: "44.4", years: "12.7", shotei: "340.6", kimatte: "370.5", over: "29.9", bonus: "1,009.6", ratio: "1.00" },
  { name: "情報通信業（全職種）", age: "40.2", years: "12.3", shotei: "406.0", kimatte: "438.8", over: "32.8", bonus: "1,418.5", ratio: "1.19" },
  { name: "ソフトウェア作成者", age: "37.1", years: "9.9", shotei: "356.8", kimatte: "390.8", over: "34.0", bonus: "1,095.1", ratio: "1.05" },
  { name: "システムコンサルタント・設計者", age: "38.3", years: "11.9", shotei: "506.8", kimatte: "542.1", over: "35.3", bonus: "2,385.2", ratio: "1.49" },
];

// 年齢階級別 所定内給与額（男女計・企業規模計10人以上）。産業計・情報通信業：産業大分類 第1表、職種：職種 第5表（産業計）。単位：千円
const itAgeRows: { age: string; all: string; it: string; sw: string; sc: string }[] = [
  { age: "20〜24歳", all: "242.8", it: "262.2", sw: "257.7", sc: "337.4" },
  { age: "25〜29歳", all: "279.4", it: "308.7", sw: "299.6", sc: "388.3" },
  { age: "30〜34歳", all: "312.3", it: "363.4", sw: "347.7", sc: "505.7" },
  { age: "35〜39歳", all: "340.6", it: "410.1", sw: "391.2", sc: "547.0" },
  { age: "40〜44歳", all: "364.3", it: "456.8", sw: "407.1", sc: "635.3" },
  { age: "45〜49歳", all: "377.9", it: "491.7", sw: "433.0", sc: "664.6" },
  { age: "50〜54歳", all: "388.8", it: "491.3", sw: "436.9", sc: "605.3" },
  { age: "55〜59歳", all: "396.2", it: "516.3", sw: "426.8", sc: "613.2" },
  { age: "60〜64歳", all: "329.3", it: "451.5", sw: "399.8", sc: "387.4" },
];

// 毎月勤労統計調査 2025（令和7）年分結果確報 第1表 月間現金給与額（事業所規模5人以上）。単位：円
const maikinRows: { name: string; total: string; kimatte: string; shotei: string; overtime: string; special: string }[] = [
  { name: "就業形態計（パートタイム労働者を含む）・調査産業計", total: "355,941", kimatte: "287,427", shotei: "267,532", overtime: "19,895", special: "68,514" },
  { name: "一般労働者・調査産業計", total: "465,923", kimatte: "368,111", shotei: "340,634", overtime: "27,477", special: "97,812" },
  { name: "パートタイム労働者・調査産業計", total: "114,527", kimatte: "110,322", shotei: "107,071", overtime: "3,251", special: "4,205" },
  { name: "一般労働者・情報通信業", total: "570,056", kimatte: "437,496", shotei: "401,574", overtime: "35,922", special: "132,560" },
];

// 年収目安（当サイト算出）。A＝所定内給与額×12＋年間賞与その他特別給与額、B＝きまって支給する現金給与額×12＋年間賞与その他特別給与額。単位：千円
const annualRows: { name: string; a: string; b: string }[] = [
  { name: "産業計 男女計", a: "5,096.8", b: "5,455.6" },
  { name: "産業計 男性", a: "5,667.8", b: "6,107.0" },
  { name: "産業計 女性", a: "4,145.1", b: "4,370.7" },
  { name: "情報通信業（全職種）", a: "6,290.5", b: "6,684.1" },
  { name: "ソフトウェア作成者", a: "5,376.7", b: "5,784.7" },
  { name: "システムコンサルタント・設計者", a: "8,466.8", b: "8,890.4" },
];

export default function AverageMonthlyIncomePage() {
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
          { name: "平均月収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          平均月収はいくら？所定内給与額は34万600円、年齢別・男女別・IT職種別の月収を公的統計で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】平均月収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省の賃金構造基本統計調査（令和7年）によると、短時間労働者を除く一般労働者の所定内給与額（残業代を含まない月給）の平均は34万600円です。男性は37万3,400円、女性は28万5,900円でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・残業代などを含む「きまって支給する現金給与額」では37万500円です。いずれも税金や社会保険料を差し引く前の額で、賞与は含みません</li>
              <li>・毎月勤労統計調査（令和7年平均）の「現金給与総額」は、賞与などを含めた1か月平均で、パートタイム労働者を含む全体が35万5,941円、一般労働者が46万5,923円です</li>
              <li>・IT職の所定内給与額は、ソフトウェア作成者が35万6,800円、システムコンサルタント・設計者が50万6,800円でした。統計によって「月収」の定義が異なるため、比べる際はどの金額かを確認してください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「平均月収」として紹介される金額は、残業代や賞与を含めるかどうか、パートタイムで働く方を含めるかどうかによって、20万円台後半から40万円台まで大きく異なります。本記事では、厚生労働省の賃金構造基本統計調査（令和7年）と毎月勤労統計調査（2025年分結果確報）の統計表を当サイトで開き、2026年12月8日時点の最新の値を抜き出しました。そのうえで、統計ごとの「月収」の定義の違いを1つの表に整理し、年齢別・男女別・IT職種別の月収と、月収から年収を見積もる計算式を当サイトで算出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は「月収」に絞っています。年収で見た平均は<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳の平均年収</Link>や<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link>、賞与の水準は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
          sources={[
            "厚生労働省 令和7年賃金構造基本統計調査",
            "厚生労働省 毎月勤労統計調査 2025（令和7）年分結果確報",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「月収」の定義は統計ごとに異なります（比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公的統計には「月収」という名前の項目はなく、どの給与項目を月収とみなすかによって金額が変わります。当サイトでは、各調査の用語の説明をもとに、月収として扱われることの多い4つの項目を次のように整理しました。金額はいずれも男女計です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（調査）</th>
                  <th className={th}>含まれるもの</th>
                  <th className={th}>対象者・時点</th>
                  <th className={thr}>令和7年の値</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium">
                  <td className={td}>所定内給与額（賃金構造基本統計調査）</td>
                  <td className={td}>基本給・諸手当など。残業代（超過労働給与額）と賞与は含みません。概況で「賃金」と呼ばれる金額です</td>
                  <td className={td}>一般労働者（短時間労働者を除く）、民営事業所・企業規模10人以上、2025年6月分</td>
                  <td className={tdr}>340,600円</td>
                </tr>
                <tr>
                  <td className={td}>きまって支給する現金給与額（賃金構造基本統計調査）</td>
                  <td className={td}>所定内給与額＋残業代などの超過労働給与額。賞与は含みません</td>
                  <td className={td}>同上</td>
                  <td className={tdr}>370,500円</td>
                </tr>
                <tr>
                  <td className={td}>きまって支給する給与（毎月勤労統計調査）</td>
                  <td className={td}>所定内給与＋所定外給与（時間外手当など）。賞与は含みません</td>
                  <td className={td}>常用労働者（パートタイム労働者を含む）、事業所規模5人以上、2025年の月平均</td>
                  <td className={tdr}>287,427円</td>
                </tr>
                <tr>
                  <td className={td}>現金給与総額（毎月勤労統計調査）</td>
                  <td className={td}>きまって支給する給与＋特別に支払われた給与（賞与など）。賞与を含めた1か月平均です</td>
                  <td className={td}>同上</td>
                  <td className={tdr}>355,941円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各調査の公表資料（賃金構造基本統計調査「結果の概況」の用語の説明、毎月勤労統計調査「2025（令和7）年分結果確報」の用語の説明）をもとに当サイトが整理しました。金額はいずれも所得税や社会保険料を差し引く前の額です。賃金構造基本統計調査の値は千円単位で公表されており、円単位に換算して表示しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            求人票や雇用契約書に書かれる「月給」に最も近いのは、残業代を含まない所定内給与額です。毎月勤労統計調査の就業形態計の値が低いのは、パートタイム労働者（令和7年平均の現金給与総額は11万4,527円）が含まれるためです。正社員として働く方がご自身の月給と比べる場合は、短時間労働者を除いた賃金構造基本統計調査の所定内給与額か、毎月勤労統計調査の一般労働者の値を用いるのが適当です。
          </p>
        </section>

        <section id="overall" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金構造基本統計調査：男女計・男性・女性の平均月収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査は、企業規模10人以上の事業所を対象に、2025年6月分の給与と2024年1〜12月の賞与などを調べた調査です（令和7年調査、2026年3月24日に概況公表）。次の表は、一般労働者の産業計（民営事業所・学歴計・企業規模計10人以上）の値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>性別</th>
                  <th className={thr}>平均年齢（歳）</th>
                  <th className={thr}>勤続年数（年）</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>きまって支給する現金給与額（月）</th>
                  <th className={thr}>差（超過労働給与額に相当）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>賞与の月数（所定内給与額の何か月分）</th>
                </tr>
              </thead>
              <tbody>
                {overallRows.map((r) => (
                  <tr key={r.sex} className={r.sex === "男女計" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.sex}</td>
                    <td className={tdr}>{r.age}</td>
                    <td className={tdr}>{r.years}</td>
                    <td className={tdr}>{r.shotei}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.over}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.months}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・学歴計・企業規模計10人以上）（e-Stat、2026年12月8日取得）。「差」と「賞与の月数」の列は当サイトが算出した値で、統計表に掲載された値ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女計では、所定内給与額34万600円に対し、きまって支給する現金給与額は37万500円で、差の2万9,900円（きまって支給する現金給与額の約8.1％）が残業代などにあたります。男性の差は3万6,600円、女性は1万8,800円でした。年間賞与その他特別給与額は所定内給与額の約2.96か月分です。厚生労働省は、所定内給与額で比べた男女間賃金格差（男性＝100）を76.6と公表しており、前年から0.8ポイント縮小しました。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年齢階級別の平均月収（所定内給与額）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ第1表から、20〜24歳から60〜64歳までの年齢階級別に所定内給与額を抜き出しました。女性÷男性の列は当サイトが算出した値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>男女計</th>
                  <th className={thr}>男性</th>
                  <th className={thr}>女性</th>
                  <th className={thr}>女性÷男性</th>
                </tr>
              </thead>
              <tbody>
                {ageRows.map((r) => (
                  <tr key={r.age} className={r.age === "年齢計" ? "bg-slate-50 font-medium" : ""}>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.all}</td>
                    <td className={tdr}>{r.male}</td>
                    <td className={tdr}>{r.female}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円（所定内給与額・月額）。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・学歴計・企業規模計10人以上）（e-Stat、2026年12月8日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女計の所定内給与額は、20〜24歳の24万2,800円から55〜59歳の39万6,200円まで上がり、約1.63倍になります（当サイト算出）。男性は24万5,700円から44万5,600円へ約1.81倍になるのに対し、女性は23万9,600円から最も高い45〜49歳・55〜59歳の30万5,700円まで約1.28倍にとどまります。60〜64歳では、男女とも55〜59歳より低くなっています。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニアの平均月収（情報通信業・ソフトウェア作成者・システムコンサルタント・設計者）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査には、勤務先の事業で分けた産業別の集計と、本人の仕事で分けた職種別の集計があります。次の表は、産業の「情報通信業」と、ITエンジニアに近い職種「ソフトウェア作成者」「システムコンサルタント・設計者」の年齢計の値を、産業計と並べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢計（男女計）</th>
                  <th className={thr}>平均年齢（歳）</th>
                  <th className={thr}>勤続年数（年）</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>きまって支給する現金給与額（月）</th>
                  <th className={thr}>差（超過労働給与額に相当）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>所定内給与額の産業計との比</th>
                </tr>
              </thead>
              <tbody>
                {itRows.map((r) => (
                  <tr key={r.name} className={r.name.startsWith("産業計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.age}</td>
                    <td className={tdr}>{r.years}</td>
                    <td className={tdr}>{r.shotei}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.over}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・男女計・学歴計・企業規模計10人以上）、職種 第1表（産業計・男女計・企業規模計10人以上）（e-Stat、2026年12月8日取得）。「差」と「産業計との比」は当サイト算出です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-2">年齢階級別の所定内給与額（IT職と産業計）</h3>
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
                  <tr key={r.age}>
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
          <p className="text-xs text-slate-500 mt-2">単位：千円（所定内給与額・月額、男女計・企業規模計10人以上）。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・学歴計）、職種 第5表（産業計）（e-Stat、2026年12月8日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ソフトウェア作成者の所定内給与額は、20〜24歳では25万7,700円で産業計（24万2,800円）との差は1万4,900円ですが、45〜49歳では43万3,000円と、産業計（37万7,900円）を5万5,100円上回ります。システムコンサルタント・設計者は45〜49歳の66万4,600円が最も高く、20〜24歳の約1.97倍でした（当サイト算出）。一方、残業代などにあたる差の金額は、ソフトウェア作成者（3万4,000円）、システムコンサルタント・設計者（3万5,300円）とも、産業計（2万9,900円）と大きくは変わりません。IT職の月収が高いのは、主に所定内給与額の水準によるものです。職種ごとの仕事内容と年収は<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>、IT・テック企業ごとの平均年収は<Link href="/salary/industry-salary/" className="text-blue-600 hover:underline">業界別 IT・テック企業の年収ランキング</Link>でご説明しています。
          </p>
        </section>

        <section id="maikin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月勤労統計調査：令和7年平均の月間現金給与額</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月勤労統計調査は、常用労働者5人以上の事業所を対象に、毎月の給与を調べている調査です。2026年2月25日に公表された「2025（令和7）年分結果確報」の第1表から、1か月あたりの平均額を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={thr}>現金給与総額</th>
                  <th className={thr}>きまって支給する給与</th>
                  <th className={thr}>うち所定内給与</th>
                  <th className={thr}>うち所定外給与</th>
                  <th className={thr}>特別に支払われた給与</th>
                </tr>
              </thead>
              <tbody>
                {maikinRows.map((r) => (
                  <tr key={r.name} className={r.name.startsWith("一般労働者・調査") ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.total}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.shotei}</td>
                    <td className={tdr}>{r.overtime}</td>
                    <td className={tdr}>{r.special}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：円（1か月平均）。出典：厚生労働省「毎月勤労統計調査 2025（令和7）年分結果確報」第1表 月間現金給与額（事業所規模5人以上）（2026年12月8日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            一般労働者の現金給与総額46万5,923円のうち、特別に支払われた給与（賞与など）は9万7,812円で、12か月分に換算すると117万3,744円です（当サイト算出）。一般労働者の所定内給与34万634円は、賃金構造基本統計調査の所定内給与額（34万600円）と近い水準ですが、事業所の規模（5人以上と10人以上）、時点（年平均と6月分）などが異なるため、同じ金額を示しているわけではありません。毎月勤労統計調査は職種別の集計を公表していないため、IT職の月収は賃金構造基本統計調査の値をご覧ください。
          </p>
        </section>

        <section id="annual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収から年収を見積もる計算式（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査は年収を公表していません。当サイトでは、月収の定義の違いが年収にどのように影響するかを示すため、次の2つの式で年収の目安を算出しました。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 mb-4 space-y-1">
            <p>年収目安A（残業代を除く）＝所定内給与額×12＋年間賞与その他特別給与額</p>
            <p>年収目安B（残業代を含む）＝きまって支給する現金給与額×12＋年間賞与その他特別給与額</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（年齢計）</th>
                  <th className={thr}>年収目安A（残業代を除く）</th>
                  <th className={thr}>年収目安B（残業代を含む）</th>
                </tr>
              </thead>
              <tbody>
                {annualRows.map((r) => (
                  <tr key={r.name} className={r.name === "産業計 男女計" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.a}</td>
                    <td className={tdr}>{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。当サイトが上記の式で算出した値で、統計表に掲載された値ではありません。もとの値の出典は「男女計・男性・女性の平均月収」「ITエンジニアの平均月収」の表と同じです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            産業計の男女計では、年収目安Aが509万6,800円、Bが545万5,600円で、残業代を含めるかどうかで35万8,800円の差が生じます。毎月勤労統計調査の一般労働者の現金給与総額（46万5,923円）を12倍した559万1,076円は、賞与を含めた1年分の目安として参考になります（当サイト算出）。転職先の提示額を比べる際は、提示された「月給」に残業代（固定残業代を含むかどうか）や賞与が含まれているかを確認すると、年収の見込みを立てやすくなります。手取り額は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>などで計算しています。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字から分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">同じ「平均月収」でも、定義によって8万円以上の差があります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年の男女計で比べると、毎月勤労統計調査のきまって支給する給与（28万7,427円）と、賃金構造基本統計調査のきまって支給する現金給与額（37万500円）では8万3,073円の差があります（当サイト算出）。主な理由は、前者がパートタイム労働者を含む平均である点です。「平均月収」として示された金額を見る際は、調査名と項目名を確認することが大切です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">男性は50代後半まで月収が上がり、女性は40代以降ほぼ横ばいです</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所定内給与額は、男性では55〜59歳まで年齢とともに上がりますが、女性は40〜44歳（30万3,600円）以降、30万円台前半でほぼ横ばいです。女性÷男性の比率は、20〜24歳の97.5％から55〜59歳の68.6％まで下がります。統計表だけで要因を特定することはできませんが、役職や勤続年数の違いが含まれている可能性があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">IT職では、システムコンサルタント・設計者の月収と賞与が特に高い水準です</h3>
          <p className="text-slate-600 leading-relaxed">
            システムコンサルタント・設計者の年間賞与その他特別給与額（238万5,200円）は所定内給与額の約4.71か月分で、産業計（約2.96か月分）やソフトウェア作成者（約3.07か月分）を上回ります（当サイト算出）。月収だけでなく賞与を含めた年収で比べると、職種間の差はさらに大きくなります。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字を読むときの注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>平均値です：一部の高い給与が平均を押し上げるため、多くの方が受け取っている額（中央値）は平均より低い可能性があります。本記事で参照した表には中央値の掲載はありません</li>
            <li>額面の金額です：いずれも所得税や社会保険料などを差し引く前の額です</li>
            <li>賃金構造基本統計調査は6月分の値です：6月以外の残業の増減や、7月以降の昇給は反映されていません</li>
            <li>産業と職種は別の分類です：「情報通信業」は勤務先の事業による分類で、事務職や営業職も含みます。「ソフトウェア作成者」などの職種は本人の仕事による分類で、製造業や金融業などで働く方も含みます</li>
            <li>年収目安は当サイトの算出値です：月収を12倍して賞与を足した目安で、実際の年収とは異なる場合があります</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>30歳前後の平均年収：<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳の平均年収</Link></li>
            <li>男女別の平均年収：<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">女性・男性の平均年収</Link></li>
            <li>賞与の平均額：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link></li>
            <li>年代ごとの年収と転職の難しさ：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link></li>
            <li>職種による年収の違い：<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link></li>
            <li>IT・テック企業ごとの年収：<Link href="/salary/industry-salary/" className="text-blue-600 hover:underline">業界別 IT・テック企業の年収ランキング</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月8日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年賃金構造基本統計調査 結果の概況」（2026年3月24日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a>（賃金の推移：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">01.pdf</a>、概況全体と用語の説明：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/14.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">14.pdf</a>）</li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&amp;fileKind=4</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&amp;fileKind=4</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第5表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&amp;fileKind=4</a></li>
            <li>厚生労働省「毎月勤労統計調査 2025（令和7）年分結果確報」（2026年2月25日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/25cr.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/25cr.html</a>（第1表 月間現金給与額：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/xls/25cc01r.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">25cc01r.xlsx</a>、概況と用語の説明：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/dl/pdf25cr.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">pdf25cr.pdf</a>）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "30歳の平均年収", href: "/knowledge/average-income-30/" },
              { name: "女性・男性の平均年収", href: "/knowledge/average-income-gender/" },
              { name: "ボーナスの平均", href: "/knowledge/bonus-average/" },
              { name: "年代別 エンジニア年収・転職難易度 早見表", href: "/salary/age-salary/" },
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
