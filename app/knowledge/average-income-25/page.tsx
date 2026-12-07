import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "25歳の平均年収はいくら？25〜29歳は425万円、20代前半からの伸びと大学卒・IT職の年収目安を公的統計で解説【2026年】";
const DESCRIPTION =
  "国税庁の民間給与実態統計調査（令和7年分）では、25歳を含む25〜29歳の平均給与は425万円（男性459万6千円・女性382万7千円）です。20〜24歳からの伸びと、賃金構造基本統計調査から当サイトが算出した大学卒・IT職の年収目安も掲載しています。";
const URL = "/knowledge/average-income-25/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "nta", label: "国税庁：25〜29歳の平均給与と20〜24歳・30〜34歳との比較" },
  { id: "chingin", label: "賃金構造基本統計調査：25〜29歳の所定内給与・賞与と年収目安（当サイト算出）" },
  { id: "growth", label: "20〜24歳→25〜29歳→30〜34歳の伸び（当サイト算出）" },
  { id: "education", label: "学歴別に見た25〜29歳の年収目安（大学卒など）" },
  { id: "it", label: "ITエンジニア職種の25〜29歳（ソフトウェア作成者・システムコンサルタント・設計者）" },
  { id: "difference", label: "2つの統計の対象と金額の定義" },
  { id: "notes", label: "数字を読むときの注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "25歳の平均年収はいくらですか？",
    a: "25歳ちょうどの平均年収を公表している公的統計はありません。国税庁の民間給与実態統計調査（令和7年分）では、25歳を含む25〜29歳の階層の平均給与は425万円です。2025年1月から12月まで続けて勤務した給与所得者（正社員以外を含む）が、1年間に受け取った給料・手当と賞与の合計の平均で、税金や社会保険料を差し引く前の額です。",
  },
  {
    q: "25歳の平均年収は男女でどのくらい違いますか？",
    a: "国税庁の民間給与実態統計調査（令和7年分）では、25〜29歳の平均給与は男性459万6千円、女性382万7千円で、女性は男性の約83%でした。20〜24歳では約90%、30〜34歳では約71%で、年齢が上がるにつれて差が広がっています（割合は当サイト算出）。",
  },
  {
    q: "20代前半から20代後半で年収はどのくらい増えますか？",
    a: "国税庁の調査では、男女計の平均給与は20〜24歳の280万2千円から25〜29歳の425万円へ、144万8千円増えています。25〜29歳から30〜34歳（461万9千円）への増加は36万9千円で、20代前半から後半にかけての伸びが大きくなっています。賃金構造基本統計調査から当サイトが算出した年収目安でも、20〜24歳から25〜29歳は75万4,300円、25〜29歳から30〜34歳は56万2,000円の増加でした。",
  },
  {
    q: "大学卒の25歳の平均年収はいくらですか？",
    a: "賃金構造基本統計調査（令和7年）の大学卒・25〜29歳（男女計、企業規模10人以上）では、所定内給与額が月29万6,400円、年間賞与その他特別給与額が85万3,000円です。「所定内給与額×12＋年間賞与その他特別給与額」で当サイトが算出した年収目安は440万9,800円で、学歴計の408万円を上回っています。",
  },
  {
    q: "25歳のITエンジニアの平均年収はいくらですか？",
    a: "賃金構造基本統計調査（令和7年、男女計・企業規模10人以上）の25〜29歳の値から当サイトが算出した年収目安（所定内給与額×12＋年間賞与その他特別給与額）は、ソフトウェア作成者が445万7,100円、システムコンサルタント・設計者が588万5,600円です。同じ方法で算出した全産業・全職種の25〜29歳（408万円）と比べると、それぞれ約1.09倍、約1.44倍です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 国税庁 令和7年分 民間給与実態統計調査 第10表 その1（事業所規模 合計、1年を通じて勤務した給与所得者）。単位：千円
// 情報通信業は第12表 その1（業種別・男女計）
const ntaRows: { age: string; all: string; male: string; female: string; ratio: string; it: string }[] = [
  { age: "20〜24歳", all: "2,802", male: "2,938", female: "2,654", ratio: "90.3%", it: "4,126" },
  { age: "25〜29歳", all: "4,250", male: "4,596", female: "3,827", ratio: "83.3%", it: "4,934" },
  { age: "30〜34歳", all: "4,619", male: "5,287", female: "3,756", ratio: "71.0%", it: "5,744" },
  { age: "全年齢", all: "4,866", male: "5,967", female: "3,418", ratio: "57.3%", it: "6,819" },
];

// 賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表「産業計」（民営事業所・学歴計・企業規模計10人以上）。単位：千円
// 年収目安＝所定内給与額×12＋年間賞与その他特別給与額（当サイト算出）
// 参考値＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイト算出。30歳の平均年収の記事と同じ式）
const chinginRows: { sex: string; age: string; shoteinai: string; bonus: string; months: string; annual: string; ref: string }[] = [
  { sex: "男女計", age: "20〜24歳", shoteinai: "242.8", bonus: "412.1", months: "1.70", annual: "3,325.7", ref: "3,613.7" },
  { sex: "男女計", age: "25〜29歳", shoteinai: "279.4", bonus: "727.2", months: "2.60", annual: "4,080.0", ref: "4,482.0" },
  { sex: "男女計", age: "30〜34歳", shoteinai: "312.3", bonus: "894.4", months: "2.86", annual: "4,642.0", ref: "5,072.8" },
  { sex: "男性", age: "20〜24歳", shoteinai: "245.7", bonus: "449.9", months: "1.83", annual: "3,398.3", ref: "3,746.3" },
  { sex: "男性", age: "25〜29歳", shoteinai: "288.0", bonus: "791.6", months: "2.75", annual: "4,247.6", ref: "4,739.6" },
  { sex: "男性", age: "30〜34歳", shoteinai: "330.4", bonus: "1,012.8", months: "3.07", annual: "4,977.6", ref: "5,514.0" },
  { sex: "女性", age: "20〜24歳", shoteinai: "239.6", bonus: "370.8", months: "1.55", annual: "3,246.0", ref: "3,470.4" },
  { sex: "女性", age: "25〜29歳", shoteinai: "268.8", bonus: "647.3", months: "2.41", annual: "3,872.9", ref: "4,163.3" },
  { sex: "女性", age: "30〜34歳", shoteinai: "283.2", bonus: "703.5", months: "2.48", annual: "4,101.9", ref: "4,362.3" },
];

// 年収目安の年齢別推移（企業規模計10人以上、当サイト算出：所定内給与額×12＋年間賞与その他特別給与額）。単位：千円
const growthRows: { name: string; a20: string; a25: string; a30: string; d1: string; d2: string }[] = [
  { name: "産業計・男女計", a20: "3,325.7", a25: "4,080.0", a30: "4,642.0", d1: "+754.3", d2: "+562.0" },
  { name: "産業計・男性", a20: "3,398.3", a25: "4,247.6", a30: "4,977.6", d1: "+849.3", d2: "+730.0" },
  { name: "産業計・女性", a20: "3,246.0", a25: "3,872.9", a30: "4,101.9", d1: "+626.9", d2: "+229.0" },
  { name: "産業計・大学卒（男女計）", a20: "3,556.9", a25: "4,409.8", a30: "5,175.6", d1: "+852.9", d2: "+765.8" },
  { name: "情報通信業（男女計）", a20: "3,500.0", a25: "4,573.7", a30: "5,483.1", d1: "+1,073.7", d2: "+909.4" },
  { name: "ソフトウェア作成者（男女計）", a20: "3,451.2", a25: "4,457.1", a30: "5,153.6", d1: "+1,005.9", d2: "+696.5" },
  { name: "システムコンサルタント・設計者（男女計）", a20: "4,406.1", a25: "5,885.6", a30: "8,202.5", d1: "+1,479.5", d2: "+2,316.9" },
];

// 25〜29歳の学歴別（産業計・男女計・企業規模計10人以上）。産業大分類 第1表「産業計」。単位：歳・年・千円
const eduRows: { edu: string; age: string; years: string; shoteinai: string; bonus: string; annual: string }[] = [
  { edu: "学歴計", age: "27.5", years: "4.1", shoteinai: "279.4", bonus: "727.2", annual: "4,080.0" },
  { edu: "高校", age: "27.5", years: "5.5", shoteinai: "251.7", bonus: "610.7", annual: "3,631.1" },
  { edu: "専門学校", age: "27.5", years: "4.2", shoteinai: "266.8", bonus: "589.6", annual: "3,791.2" },
  { edu: "高専・短大", age: "27.4", years: "4.6", shoteinai: "277.2", bonus: "797.7", annual: "4,124.1" },
  { edu: "大学", age: "27.4", years: "3.6", shoteinai: "296.4", bonus: "853.0", annual: "4,409.8" },
  { edu: "大学院", age: "27.6", years: "2.6", shoteinai: "335.0", bonus: "1,085.5", annual: "5,105.5" },
];

// 25〜29歳の詳細（男女計・企業規模計10人以上）。産業計・情報通信業：産業大分類 第1表（学歴計）、職種：職種 第5表（産業計）
const itRows: { name: string; years: string; overtime: string; shoteinai: string; bonus: string; annual: string; ratio: string; workers: string }[] = [
  { name: "産業計（全職種）", years: "4.1", overtime: "14", shoteinai: "279.4", bonus: "727.2", annual: "4,080.0", ratio: "1.00", workers: "3,095,190" },
  { name: "情報通信業（全職種）", years: "3.6", overtime: "13", shoteinai: "308.7", bonus: "869.3", annual: "4,573.7", ratio: "1.12", workers: "302,220" },
  { name: "ソフトウェア作成者", years: "3.7", overtime: "14", shoteinai: "299.6", bonus: "861.9", annual: "4,457.1", ratio: "1.09", workers: "188,070" },
  { name: "システムコンサルタント・設計者", years: "3.3", overtime: "16", shoteinai: "388.3", bonus: "1,226.0", annual: "5,885.6", ratio: "1.44", workers: "45,980" },
];

export default function AverageIncome25Page() {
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
          { name: "25歳の平均年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          25歳の平均年収はいくら？25〜29歳は425万円、20代前半からの伸びと大学卒・IT職の年収目安を公的統計で解説
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】25歳の平均年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>国税庁の民間給与実態統計調査（令和7年分）によると、25歳を含む25〜29歳の平均給与は425万円です。男性は459万6千円、女性は382万7千円でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・国税庁の調査は「25〜29歳」という5歳刻みの年齢階層で集計されており、25歳ちょうどの平均給与は公表されていません。本記事では25〜29歳の値を25歳の目安として扱っています（厚生労働省の賃金構造基本統計調査も同様に5歳刻みです）</li>
              <li>・20〜24歳の平均給与は280万2千円で、25〜29歳までに144万8千円増えています。30〜34歳までの次の5年間の増加（36万9千円）より大きく、20代は年収が大きく変わる時期です</li>
              <li>・賃金構造基本統計調査（令和7年）から当サイトが「所定内給与額×12＋年間賞与」で算出した25〜29歳の年収目安は408万円、大学卒に限ると440万9,800円、ソフトウェア作成者は445万7,100円でした。いずれも平均値であり、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          25歳前後は、新卒で入社してから数年が経ち、初めての転職を検討する方が増える年齢です。本記事では、国税庁の民間給与実態統計調査と厚生労働省の賃金構造基本統計調査の統計表を当サイトで開き、2026年12月8日時点で最新の値（国税庁は令和7年分、賃金構造基本統計調査は令和7年調査）から、25〜29歳の平均と、その前後の20〜24歳・30〜34歳の値を抜き出しました。そのうえで、年齢階級ごとの年収の伸び、学歴別（大学卒など）の差、ITエンジニアに近い職種との差を当サイトで算出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          30歳時点の平均年収とIT職との比較は<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳の平均年収</Link>、年齢による男女差の推移は<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁：25〜29歳の平均給与と20〜24歳・30〜34歳との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            民間給与実態統計調査は、民間の事業所に勤める給与所得者の1年間の給与を、標本事業所からの報告をもとに集計した国税庁の統計です。令和7年分は2026年9月に公表されました。次の表は、全国計表の第10表（事業所規模別及び年齢階層別）の事業所規模「合計」欄と、第12表（業種別及び年齢階層別）の情報通信業の欄から、20代と30代前半の階層を当サイトが抜き出したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階層</th>
                  <th className={thr}>男女計</th>
                  <th className={thr}>男性</th>
                  <th className={thr}>女性</th>
                  <th className={thr}>女性÷男性（当サイト算出）</th>
                  <th className={thr}>情報通信業（男女計）</th>
                </tr>
              </thead>
              <tbody>
                {ntaRows.map((r) => (
                  <tr key={r.age} className={r.age === "25〜29歳" ? "bg-petrol-soft font-medium" : r.age === "全年齢" ? "bg-slate-50" : ""}>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.all}</td>
                    <td className={tdr}>{r.male}</td>
                    <td className={tdr}>{r.female}</td>
                    <td className={tdr}>{r.ratio}</td>
                    <td className={tdr}>{r.it}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。1年を通じて勤務した給与所得者の平均給与（給与総額÷給与所得者数）です。出典：国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表 その1（事業所規模 合計）・第12表 その1（2026年12月8日取得）。「全年齢」は各表の年齢階層「合計」の欄です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            25〜29歳の平均給与425万円は、20〜24歳（280万2千円）の約1.52倍です。この調査の対象は「1年を通じて勤務した給与所得者」で、国税庁の用語の説明では、令和7年の1月から12月まで引き続き勤務し、給与の支給を受けた月数が12か月の人とされています。そのため、2025年4月に入社した新卒の方は20〜24歳の値に含まれていません。年齢は2025年12月31日時点で数えています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女別では、女性の平均給与は男性の90.3%（20〜24歳）、83.3%（25〜29歳）、71.0%（30〜34歳）と、年齢が上がるにつれて差が広がっています。女性は25〜29歳の382万7千円が、表の3つの階層の中で最も高い値でした。業種別では、情報通信業の25〜29歳は493万4千円で、全業種の25〜29歳の約1.16倍です（当サイト算出）。なお、情報通信業の20〜24歳は対象者が7万6,978人と25〜29歳（34万6,136人）の約2割にとどまるため、他の業種との比較には注意が必要です。
          </p>
        </section>

        <section id="chingin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金構造基本統計調査：25〜29歳の所定内給与・賞与と年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査（令和7年調査、2026年3月24日公表）は、企業規模10人以上の事業所を対象に、2025年6月分の月給と、2024年1〜12月の1年間に支給された賞与などを調べた調査です。年収そのものは公表されていないため、本記事では残業代の多い少ないに左右されにくいよう、次の式で年収の目安を算出しています。
          </p>
          <p className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 mb-4">
            年収目安（当サイト算出）＝所定内給与額×12＋年間賞与その他特別給与額
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「所定内給与額」は、毎月決まって支給される給与から残業代（超過労働給与額）を除いた額で、税金や社会保険料を差し引く前の額です。表の右端には、残業代を含む「きまって支給する現金給与額」を12倍して賞与を足した参考値も載せています。<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳の平均年収</Link>の記事はこの参考値と同じ式で算出しているため、比べる際は参考値の列をご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>性別</th>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>賞与は所定内給与の何か月分か</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                  <th className={thr}>参考：残業代を含む年収目安</th>
                </tr>
              </thead>
              <tbody>
                {chinginRows.map((r) => (
                  <tr key={r.sex + r.age} className={r.age === "25〜29歳" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.sex}</td>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.shoteinai}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.months}</td>
                    <td className={tdr}>{r.annual}</td>
                    <td className={tdr}>{r.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・学歴計・企業規模計10人以上）（e-Stat、2026年12月8日取得）。「賞与は所定内給与の何か月分か」「年収目安」「参考：残業代を含む年収目安」の列は当サイトが算出したもので、統計表に掲載された値ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女計の25〜29歳では、所定内給与額が月27万9,400円、年間賞与その他特別給与額が72万7,200円で、年収目安は408万円です。この年齢階級の平均年齢は27.5歳、平均勤続年数は4.1年でした。男性は424万7,600円、女性は387万2,900円で、短時間労働者を含む国税庁の調査に比べて男女の差は小さくなっています。
          </p>
        </section>

        <section id="growth" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">20〜24歳→25〜29歳→30〜34歳の伸び（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表は、前節と同じ式（所定内給与額×12＋年間賞与その他特別給与額）で、20〜24歳・25〜29歳・30〜34歳の年収目安を算出し、5歳ごとの増加額を並べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={thr}>20〜24歳</th>
                  <th className={thr}>25〜29歳</th>
                  <th className={thr}>30〜34歳</th>
                  <th className={thr}>増加額（20〜24歳→25〜29歳）</th>
                  <th className={thr}>増加額（25〜29歳→30〜34歳）</th>
                </tr>
              </thead>
              <tbody>
                {growthRows.map((r) => (
                  <tr key={r.name} className={r.name === "産業計・男女計" ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.a20}</td>
                    <td className={`${tdr} font-medium`}>{r.a25}</td>
                    <td className={tdr}>{r.a30}</td>
                    <td className={tdr}>{r.d1}</td>
                    <td className={tdr}>{r.d2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。当サイト算出。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・企業規模計10人以上。大学卒は「産業計」の男女計・大学の欄）、職種 第5表（産業計・男女計・企業規模計10人以上）（e-Stat、2026年12月8日取得）。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-2">20代前半から後半にかけて、賞与の増加が年収の伸びの約4割を占めます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            産業計・男女計では、20〜24歳から25〜29歳にかけて年収目安が75万4,300円増えています。このうち所定内給与額の増加分（月3万6,600円×12＝43万9,200円）が約58%、年間賞与の増加分（31万5,100円）が約42%です（当サイト算出）。賞与を所定内給与額で割った月数も、20〜24歳の1.70か月分から25〜29歳の2.60か月分に増えています。賃金構造基本統計調査の年間賞与は前年1年間（2024年1〜12月）の支給額を調べているため、前年に在籍していなかった人や在籍期間の短かった人が多い20〜24歳では、賞与が少なく計上されていると考えられます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">女性は30代前半で伸びが小さくなり、IT職は30代前半も大きく伸びています</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            25〜29歳から30〜34歳にかけての増加額は、男性の73万円に対して女性は22万9,000円でした。一方、情報通信業（90万9,400円）、大学卒（76万5,800円）、ソフトウェア作成者（69万6,500円）は、産業計・男女計（56万2,000円）を上回っています。システムコンサルタント・設計者は、20〜24歳から25〜29歳（147万9,500円）よりも、25〜29歳から30〜34歳（231万6,900円）の増加額のほうが大きい結果でした。
          </p>
        </section>

        <section id="education" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学歴別に見た25〜29歳の年収目安（大学卒など）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            25〜29歳は、最終学歴によって入社してからの年数が異なる年齢です。賃金構造基本統計調査の産業大分類 第1表には学歴別の集計があるため、25〜29歳の値を学歴ごとに並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>25〜29歳（男女計）</th>
                  <th className={thr}>平均年齢（歳）</th>
                  <th className={thr}>勤続年数（年）</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {eduRows.map((r) => (
                  <tr key={r.edu} className={r.edu === "大学" ? "bg-petrol-soft font-medium" : r.edu === "学歴計" ? "bg-slate-50" : ""}>
                    <td className={td}>{r.edu}</td>
                    <td className={tdr}>{r.age}</td>
                    <td className={tdr}>{r.years}</td>
                    <td className={tdr}>{r.shoteinai}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」（民営事業所・男女計・企業規模計10人以上）の学歴別の欄（e-Stat、2026年12月8日取得）。年収目安は当サイト算出（所定内給与額×12＋年間賞与その他特別給与額）。学歴「不明」の欄は省略しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            大学卒の25〜29歳は、平均勤続年数が3.6年と高校卒（5.5年）より短い一方で、所定内給与額は月29万6,400円と高校卒を4万4,700円上回り、年収目安は440万9,800円でした。大学院卒は勤続2.6年で年収目安510万5,500円です。大学卒の男性は456万6,600円、女性は423万8,400円で（当サイト算出）、女性の年収目安を男性で割った割合は、大学卒が92.8%、学歴計（男性424万7,600円、女性387万2,900円）が91.2%でした。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            本記事で参照した表には大学卒の初任給は含まれていないため、初任給との比較は掲載していません。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニア職種の25〜29歳（ソフトウェア作成者・システムコンサルタント・設計者）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査の職種別集計から、ITエンジニアに近い「ソフトウェア作成者」（プログラマーなど）と「システムコンサルタント・設計者」（システムエンジニアなど）の25〜29歳の値を、産業計・情報通信業と並べました。年収目安の式は前節までと同じです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>25〜29歳（男女計）</th>
                  <th className={thr}>勤続年数（年）</th>
                  <th className={thr}>超過実労働時間数（月・時間）</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                  <th className={thr}>産業計との比</th>
                  <th className={thr}>推計労働者数（人）</th>
                </tr>
              </thead>
              <tbody>
                {itRows.map((r) => (
                  <tr key={r.name} className={r.name.startsWith("産業計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.years}</td>
                    <td className={tdr}>{r.overtime}</td>
                    <td className={tdr}>{r.shoteinai}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.annual}</td>
                    <td className={tdr}>{r.ratio}</td>
                    <td className={tdr}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「産業計」「Ｇ情報通信業」（民営事業所・男女計・学歴計・企業規模計10人以上）、職種 第5表（産業計・男女計・企業規模計10人以上）（e-Stat、2026年12月8日取得）。推計労働者数は統計表の値（十人単位）を人に換算したものです。年収目安と産業計との比は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            25〜29歳の年収目安は、ソフトウェア作成者が産業計より37万7,100円高く、システムコンサルタント・設計者は180万5,600円高い結果でした。ソフトウェア作成者は所定内給与額（月29万9,600円）、年間賞与（86万1,900円）とも産業計を上回っていますが、差は約1.09倍にとどまります。システムコンサルタント・設計者は所定内給与額が月38万8,300円、年間賞与が122万6,000円で、平均勤続年数は3.3年と産業計（4.1年）より短くなっています。ただし、システムコンサルタント・設計者の25〜29歳の推計労働者数は4万5,980人で、ソフトウェア作成者（18万8,070人）の約4分の1です。職種ごとの仕事内容や年収の違いは<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>でご説明しています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2つの統計の対象と金額の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            25〜29歳・男女計の金額は、国税庁の平均給与が425万円、賃金構造基本統計調査からの年収目安が408万円（残業代を含む参考値では448万2,000円）です。2つの調査は次の点が異なるため、同じ年齢階級でも金額が一致しません。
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
                <tr><td className={td}>対象者</td><td className={td}>2025年1〜12月を通じて勤務した民間の給与所得者。正社員（正職員）以外も含みます</td><td className={td}>一般労働者（短時間労働者を除く）。本記事の表は民営事業所の値です</td></tr>
                <tr><td className={td}>規模</td><td className={td}>従業員1〜4人の事業所も含みます</td><td className={td}>企業規模10人以上（本記事の表）</td></tr>
                <tr><td className={td}>金額</td><td className={td}>2025年の1年間に支払われた給料・手当と賞与の合計の平均（残業代を含みます）</td><td className={td}>2025年6月分の月給と2024年1〜12月の賞与。年収は公表されておらず、本記事の年収目安は当サイト算出</td></tr>
                <tr><td className={td}>2025年4月入社の新卒</td><td className={td}>12か月勤務していないため含まれません</td><td className={td}>6月分の月給の対象には含まれます。前年の賞与はありません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各調査の公表資料の用語の説明・調査の概要をもとに、当サイトが整理したものです。</p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字を読むときの注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>25歳ちょうどの値ではありません：いずれの統計も5歳刻みで、25〜29歳の平均年齢は賃金構造基本統計調査で27.5歳です。25歳の方の実際の水準は、表の値より低めである可能性があります</li>
            <li>平均値です：本記事で参照した表には中央値が掲載されていないため、多くの人が受け取っている額は示していません</li>
            <li>額面の金額です：税金や社会保険料を差し引く前の額です。手取りの目安は<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>で計算しています</li>
            <li>年収目安は当サイトの算出値です：6月分の月給を12倍しているため、6月以外の昇給や残業の増減は反映されません。本記事の主な目安は残業代を含まない所定内給与額をもとにしています</li>
            <li>産業と職種は別の分類です：「情報通信業」は勤務先の事業による分類で、事務職や営業職も含みます。「ソフトウェア作成者」などは本人の仕事による分類です</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>30歳時点の平均年収とIT職との比較：<Link href="/knowledge/average-income-30/" className="text-blue-600 hover:underline">30歳の平均年収</Link></li>
            <li>年齢ごとの男女差：<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link></li>
            <li>年代ごとのエンジニア年収：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link></li>
            <li>職種による年収の違い：<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link></li>
            <li>賞与の平均額：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link></li>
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
            <li>国税庁「令和7年分 民間給与実態統計調査」（2026年9月公表）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm</a>（調査結果の概要・用語の説明：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025_001.pdf</a>）</li>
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
              { name: "男女別の平均年収", href: "/knowledge/average-income-gender/" },
              { name: "年代別 エンジニア年収・転職難易度 早見表", href: "/salary/age-salary/" },
              { name: "年収400万円の手取り", href: "/knowledge/take-home-400man/" },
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
