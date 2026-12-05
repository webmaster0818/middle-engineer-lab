import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ボーナスの平均はいくら？2026年夏は44.9万円、情報通信業・年齢別の年間賞与を公的統計で比較【2026年】";
const DESCRIPTION =
  "厚生労働省の毎月勤労統計調査では、2026年夏季賞与の1人平均は44万8,765円（前年比5.3％増）、情報通信業は79万3,224円でした。経団連の大手企業集計、国家公務員の支給月数、賃金構造基本統計調査の年齢別・職種別の年間賞与も当サイトで表にしました。";
const URL = "/knowledge/bonus-average/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "ボーナス平均の比較表（調査別・当サイト集計）" },
  { id: "maikin", label: "毎月勤労統計調査：夏季・年末賞与の1人平均" },
  { id: "industry", label: "産業別の2026年夏季賞与（情報通信業は16産業中2位）" },
  { id: "keidanren", label: "経団連の大手企業集計" },
  { id: "koumuin", label: "国家公務員の期末・勤勉手当（人事院勧告）" },
  { id: "age", label: "年齢別の年間賞与（賃金構造基本統計調査・当サイト集計）" },
  { id: "size", label: "企業規模別の年間賞与（情報通信業）" },
  { id: "notes", label: "数字を読むときの注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ボーナスの平均はいくらですか？",
    a: "厚生労働省の毎月勤労統計調査（事業所規模5人以上）によると、2026年夏季賞与の1人平均は44万8,765円（前年比5.3％増）、2025年年末賞与は42万4,889円（同2.8％増）です。いずれも賞与を支給した事業所の常用労働者（パートタイム労働者を含む）1人あたりの平均で、賞与を支給しなかった事業所を含めた全労働者の平均では、2026年夏季は38万1,899円です。",
  },
  {
    q: "エンジニアのボーナスの平均はいくらですか？",
    a: "職種「エンジニア」だけを対象にした夏・冬別の公的統計はありませんが、毎月勤労統計調査の産業「情報通信業」では、2026年夏季賞与の1人平均が79万3,224円、2025年年末賞与が74万6,758円でした。賃金構造基本統計調査（令和7年）では、職種「ソフトウェア作成者」の年間賞与その他特別給与額は109万5,100円、「システムコンサルタント・設計者」は238万5,200円です（いずれも企業規模10人以上・男女計・年齢計）。",
  },
  {
    q: "30代・40代のボーナスの平均はいくらですか？",
    a: "賃金構造基本統計調査（令和7年、一般労働者・男女計・企業規模10人以上）の年間賞与その他特別給与額は、産業計で30〜34歳89万4,400円、35〜39歳104万6,700円、40〜44歳116万7,200円、45〜49歳122万3,400円です。情報通信業では同じ年齢階級でそれぞれ112万2,300円、142万3,600円、174万2,900円、200万8,000円でした。この額は2024年1〜12月の1年間に支給された賞与等の合計で、夏と冬の2回分を含みます。",
  },
  {
    q: "ボーナスは月給の何か月分が平均ですか？",
    a: "毎月勤労統計調査の支給月数（きまって支給する給与に対する支給割合）は、調査産業計で2026年夏季1.04か月分、2025年年末1.08か月分、情報通信業でそれぞれ1.28か月分、1.35か月分です。国家公務員（一般の職員）は、令和8年人事院勧告で年間4.70月分とされています。調査ごとに月数の定義が異なるため、単純な比較はできません。",
  },
  {
    q: "転職するとボーナスはどうなりますか？",
    a: "賞与の算定対象期間や、支給日に在籍していることを支給の条件とするかどうかは、勤務先の就業規則や賃金規程で定められています。退職時期によっては前職の賞与を受け取れないことや、転職先の初回の賞与が算定期間に満たず少なくなることがあります。退職時期の考え方は「ボーナス後に転職するタイミング」のページでご説明しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 調査別の比較（当サイト集計）。毎勤・経団連・人事院の原資料の値を並べたもの
const compareRows: { survey: string; target: string; amount: string; change: string; note: string; strong?: boolean }[] = [
  { survey: "毎月勤労統計調査 2026年夏季", target: "調査産業計（規模5人以上）", amount: "448,765円", change: "+5.3％", note: "支給月数1.04か月分", strong: true },
  { survey: "毎月勤労統計調査 2026年夏季", target: "情報通信業（規模5人以上）", amount: "793,224円", change: "+0.7％", note: "支給月数1.28か月分", strong: true },
  { survey: "毎月勤労統計調査 2025年年末", target: "調査産業計（規模5人以上）", amount: "424,889円", change: "+2.8％", note: "支給月数1.08か月分" },
  { survey: "毎月勤労統計調査 2025年年末", target: "情報通信業（規模5人以上）", amount: "746,758円", change: "+5.6％", note: "支給月数1.35か月分" },
  { survey: "経団連 2026年夏季（最終集計）", target: "大手企業 総平均（163社）", amount: "1,042,537円", change: "+7.04％", note: "加重平均の妥結額" },
  { survey: "経団連 2026年夏季（最終集計）", target: "情報通信（4社）", amount: "882,669円", change: "△0.18％", note: "加重平均の妥結額" },
  { survey: "経団連 2025年年末", target: "大手企業 総平均（164社）", amount: "1,004,841円", change: "+8.57％", note: "加重平均の妥結額" },
  { survey: "令和8年人事院勧告", target: "国家公務員（一般の職員）", amount: "年間4.70月分", change: "+0.05月分", note: "6月期2.325月・12月期2.375月" },
];

// 毎月勤労統計調査 2026年夏季賞与 表2（事業所規模5人以上）を、当サイトで(A)の多い順に並べ替え
const industryRows: { name: string; a: string; yoy: string; c: string; d: string; it?: boolean }[] = [
  { name: "電気・ガス業", a: "973,325", yoy: "5.4", c: "89.7", d: "1.82" },
  { name: "情報通信業", a: "793,224", yoy: "0.7", c: "89.4", d: "1.28", it: true },
  { name: "学術研究等", a: "764,161", yoy: "12.9", c: "88.0", d: "1.31" },
  { name: "金融業，保険業", a: "763,612", yoy: "5.9", c: "91.9", d: "1.62" },
  { name: "建設業", a: "680,218", yoy: "14.4", c: "80.5", d: "1.20" },
  { name: "鉱業，採石業等", a: "670,401", yoy: "3.4", c: "100.0", d: "1.00" },
  { name: "製造業", a: "622,575", yoy: "5.8", c: "91.3", d: "1.10" },
  { name: "不動産・物品賃貸業", a: "606,955", yoy: "3.1", c: "89.0", d: "1.53" },
  { name: "教育，学習支援業", a: "598,923", yoy: "7.4", c: "90.7", d: "1.54" },
  { name: "複合サービス事業", a: "450,286", yoy: "-2.1", c: "99.2", d: "1.54" },
  { name: "卸売業，小売業", a: "390,438", yoy: "2.8", c: "81.3", d: "0.97" },
  { name: "運輸業，郵便業", a: "387,712", yoy: "0.4", c: "89.7", d: "0.90" },
  { name: "医療，福祉", a: "298,773", yoy: "5.9", c: "90.2", d: "0.88" },
  { name: "その他のサービス業", a: "259,534", yoy: "3.1", c: "86.7", d: "1.12" },
  { name: "生活関連サービス等", a: "218,172", yoy: "25.7", c: "75.0", d: "0.76" },
  { name: "飲食サービス業等", a: "81,647", yoy: "4.5", c: "63.7", d: "0.39" },
];

// 賃金構造基本統計調査 令和7年（一般労働者・男女計・企業規模10人以上）。単位：千円
// 産業計・情報通信業：産業大分類 第1表（学歴計）、職種：職種 第5表（産業計）
// 「何か月分」は年間賞与その他特別給与額÷所定内給与額（当サイト算出、小数第3位を四捨五入）
const ageRows: { age: string; all: string; it: string; itMonths: string; sw: string; sc: string }[] = [
  { age: "25〜29歳", all: "727.2", it: "869.3", itMonths: "2.82", sw: "861.9", sc: "1,226.0" },
  { age: "30〜34歳", all: "894.4", it: "1,122.3", itMonths: "3.09", sw: "981.2", sc: "2,134.1" },
  { age: "35〜39歳", all: "1,046.7", it: "1,423.6", itMonths: "3.47", sw: "1,217.9", sc: "2,783.8" },
  { age: "40〜44歳", all: "1,167.2", it: "1,742.9", itMonths: "3.82", sw: "1,459.3", sc: "3,989.6" },
  { age: "45〜49歳", all: "1,223.4", it: "2,008.0", itMonths: "4.08", sw: "1,608.9", sc: "3,830.4" },
  { age: "50〜54歳", all: "1,316.5", it: "1,934.6", itMonths: "3.94", sw: "1,531.3", sc: "3,344.0" },
  { age: "55〜59歳", all: "1,330.3", it: "2,305.5", itMonths: "4.47", sw: "1,622.6", sc: "3,838.4" },
  { age: "年齢計", all: "1,009.6", it: "1,418.5", itMonths: "3.49", sw: "1,095.1", sc: "2,385.2" },
];

// 情報通信業 産業大分類 第1表（学歴計・男女計）企業規模別の年間賞与その他特別給与額。単位：千円
const sizeRows: { age: string; big: string; mid: string; small: string }[] = [
  { age: "30〜34歳", big: "1,724.8", mid: "819.7", small: "747.6" },
  { age: "35〜39歳", big: "2,064.8", mid: "1,111.8", small: "983.4" },
  { age: "40〜44歳", big: "2,611.2", mid: "1,223.8", small: "1,127.5" },
  { age: "45〜49歳", big: "2,907.0", mid: "1,418.3", small: "1,280.6" },
  { age: "年齢計", big: "2,070.6", mid: "1,051.8", small: "952.7" },
];

export default function BonusAveragePage() {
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
          { name: "ボーナスの平均" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ボーナスの平均はいくら？2026年夏は44.9万円、情報通信業・年齢別の年間賞与を公的統計で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ボーナスの平均額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省の毎月勤労統計調査（事業所規模5人以上）によると、2026年夏季賞与の1人平均は44万8,765円（前年比5.3％増）、2025年年末賞与は42万4,889円（同2.8％増）です。情報通信業は夏季79万3,224円・年末74万6,758円で、調査産業計の約1.8倍でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・大手企業に限った経団連の集計（加重平均）では、2026年夏季が104万2,537円、2025年年末が100万4,841円です</li>
              <li>・賃金構造基本統計調査（令和7年）の年間賞与その他特別給与額は、情報通信業の30〜34歳で112万2,300円、40〜44歳で174万2,900円です（夏・冬の合計、2024年1〜12月の支給分）</li>
              <li>・調査ごとに対象（企業規模・パートタイム労働者を含むか）と集計方法が異なるため、金額に差があります。ご自身の水準と比べる際は、条件の近い調査の値を目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「ボーナスの平均」として紹介される金額は、どの調査を見るかによって40万円台から100万円台まで大きく異なります。本記事では、厚生労働省・経団連・人事院が公表している原資料を当サイトで開き、2026年12月6日時点で最新の値を同じ表に並べました。あわせて、賃金構造基本統計調査の統計表から、30代・40代のエンジニアに関係の深い産業「情報通信業」と職種「ソフトウェア作成者」「システムコンサルタント・設計者」の年齢別の年間賞与を抜き出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          賞与を受け取ってから退職する時期の考え方については、<Link href="/knowledge/bonus-timing/" className="text-blue-600 hover:underline">ボーナス後に転職するタイミング</Link>でご説明しています。本記事は、平均額の水準の確認に絞っています。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "厚生労働省 毎月勤労統計調査（2026年9月分結果速報・2026年2月分結果速報の特別集計）",
            "日本経済団体連合会 賞与・一時金 大手企業業種別妥結結果",
            "人事院 令和8年人事院勧告",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ボーナス平均の比較表（調査別・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            3つの調査の最新の公表値を、当サイトで1つの表にまとめました。前年比は各資料に記載された値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>調査・時期</th>
                  <th className={th}>対象</th>
                  <th className={thr}>平均額</th>
                  <th className={thr}>前年比</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r, i) => (
                  <tr key={i} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.survey}</td>
                    <td className={td}>{r.target}</td>
                    <td className={tdr}>{r.amount}</td>
                    <td className={tdr}>{r.change}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト集計（2026年12月6日確認）。毎月勤労統計調査は「支給事業所における労働者一人平均賞与額」、経団連は「妥結額」（加重平均）、人事院勧告は一般の職員の期末手当と勤勉手当の合計月数です。経団連の前年比は、各資料の注記のとおり前年の公表値との比較です。△はマイナスを示します。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            毎月勤労統計調査の2026年夏季（79万3,224円）と2025年年末（74万6,758円）を足すと、情報通信業の直近の夏・冬2回分は153万9,982円、調査産業計は87万3,654円です（当サイト算出）。異なる年の夏と冬を足した参考値であり、同じ人が受け取った額ではない点にご注意ください。
          </p>
        </section>

        <section id="maikin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月勤労統計調査：夏季・年末賞与の1人平均</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月勤労統計調査の賞与の結果は、6〜8月（夏季）と11〜翌年1月（年末）に「特別に支払われた給与」のうち賞与として支給されたものを特別集計した値です。夏季賞与は9月分結果速報（2026年11月6日公表）、年末賞与は2月分結果速報（2026年4月8日公表）にあわせて掲載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>2026年夏季 調査産業計</th>
                  <th className={thr}>2026年夏季 情報通信業</th>
                  <th className={thr}>2025年年末 調査産業計</th>
                  <th className={thr}>2025年年末 情報通信業</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>(A) 支給事業所における労働者一人平均賞与額</td><td className={tdr}>448,765円</td><td className={tdr}>793,224円</td><td className={tdr}>424,889円</td><td className={tdr}>746,758円</td></tr>
                <tr><td className={td}>(A) の前年比</td><td className={tdr}>+5.3％</td><td className={tdr}>+0.7％</td><td className={tdr}>+2.8％</td><td className={tdr}>+5.6％</td></tr>
                <tr><td className={td}>(A) の前年の値</td><td className={tdr}>426,337円</td><td className={tdr}>788,065円</td><td className={tdr}>413,277円</td><td className={tdr}>707,303円</td></tr>
                <tr><td className={td}>(B) 支給事業所数割合</td><td className={tdr}>74.0％</td><td className={tdr}>80.6％</td><td className={tdr}>76.5％</td><td className={tdr}>80.4％</td></tr>
                <tr><td className={td}>(C) 支給事業所に雇用される労働者の割合</td><td className={tdr}>85.1％</td><td className={tdr}>89.4％</td><td className={tdr}>86.5％</td><td className={tdr}>88.4％</td></tr>
                <tr><td className={td}>(D) きまって支給する給与に対する支給割合</td><td className={tdr}>1.04か月分</td><td className={tdr}>1.28か月分</td><td className={tdr}>1.08か月分</td><td className={tdr}>1.35か月分</td></tr>
                <tr><td className={td}>（参考）全事業所における労働者一人平均賞与額</td><td className={tdr}>381,899円</td><td className={tdr}>709,142円</td><td className={tdr}>367,529円</td><td className={tdr}>660,134円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「毎月勤労統計調査 2026（令和8）年9月分結果速報及び2026（令和8）年夏季賞与の結果」表2、「同 2026（令和8）年2月分結果速報及び2025（令和7）年年末賞与の結果」表2（いずれも事業所規模5人以上、2026年12月6日取得）。速報値は確報で改訂される場合があります。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            (A) は、賞与を支給した事業所に雇用されているすべての常用労働者（その事業所で賞与を受け取らなかった人、パートタイム労働者を含む）についての1人平均です。賞与を支給しなかった事業所の労働者も含めた平均が「（参考）全事業所における労働者一人平均賞与額」で、2026年夏季の調査産業計は38万1,899円（前年比5.9％増）でした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            事業所規模30人以上に限ると、2026年夏季の (A) は52万2,724円（前年比5.2％増）、2025年年末は49万695円（同2.6％増）です。規模が大きい事業所ほど平均額が高くなる傾向は、後述の賃金構造基本統計調査でも同様に見られます。
          </p>
        </section>

        <section id="industry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">産業別の2026年夏季賞与（情報通信業は16産業中2位）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月勤労統計調査の2026年夏季賞与の表2に掲載された16産業を、当サイトで (A) の多い順に並べ替えました。情報通信業は電気・ガス業に次いで2番目に高い一方、前年比は0.7％増と調査産業計（5.3％増）を下回りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>順位</th>
                  <th className={th}>産業</th>
                  <th className={thr}>(A) 1人平均賞与額（円）</th>
                  <th className={thr}>前年比（％）</th>
                  <th className={thr}>(C) 支給事業所に雇用される労働者の割合（％）</th>
                  <th className={thr}>(D) 支給月数（か月分）</th>
                </tr>
              </thead>
              <tbody>
                {industryRows.map((r, i) => (
                  <tr key={r.name} className={r.it ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{i + 1}</td>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.a}</td>
                    <td className={tdr}>{r.yoy}</td>
                    <td className={tdr}>{r.c}</td>
                    <td className={tdr}>{r.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「毎月勤労統計調査 2026（令和8）年夏季賞与の結果」表2（事業所規模5人以上、2026年12月6日取得）。順位は当サイトが (A) の値で並べ替えたものです。産業名は表の表記のとおりです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            毎月勤労統計調査の「情報通信業」には、ソフトウェア業や情報処理サービス業のほか、通信業・放送業・映像制作業なども含まれます。エンジニアに限った値ではないため、職種別の水準は次の賃金構造基本統計調査の値もあわせてご確認ください。業種ごとの年収全体の違いは<Link href="/salary/industry-salary/" className="text-blue-600 hover:underline">業界別のエンジニア年収</Link>でご説明しています。
          </p>
        </section>

        <section id="keidanren" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">経団連の大手企業集計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本経済団体連合会（経団連）は、原則として従業員500人以上の主要業種大手企業の賞与・一時金の妥結結果を公表しています。2026年夏季の最終集計（2026年8月6日公表）の総平均は104万2,537円（前年比7.04％増）、2025年年末（2025年12月24日公表）の総平均は100万4,841円（同8.57％増）でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={thr}>2026年夏季 社数</th>
                  <th className={thr}>2026年夏季 妥結額</th>
                  <th className={thr}>増減率</th>
                  <th className={thr}>2025年年末 社数</th>
                  <th className={thr}>2025年年末 妥結額</th>
                  <th className={thr}>増減率</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>総平均</td><td className={tdr}>163</td><td className={tdr}>1,042,537円</td><td className={tdr}>7.04％</td><td className={tdr}>164</td><td className={tdr}>1,004,841円</td><td className={tdr}>8.57％</td></tr>
                <tr><td className={td}>製造業平均</td><td className={tdr}>126</td><td className={tdr}>1,093,629円</td><td className={tdr}>6.23％</td><td className={tdr}>125</td><td className={tdr}>1,056,966円</td><td className={tdr}>10.09％</td></tr>
                <tr><td className={td}>非製造業平均</td><td className={tdr}>37</td><td className={tdr}>941,145円</td><td className={tdr}>8.96％</td><td className={tdr}>39</td><td className={tdr}>896,495円</td><td className={tdr}>5.78％</td></tr>
                <tr><td className={td}>情報通信</td><td className={tdr}>4</td><td className={tdr}>882,669円</td><td className={tdr}>△0.18％</td><td className={tdr}>—</td><td className={tdr}>—</td><td className={tdr}>—</td></tr>
                <tr><td className={td}>電機</td><td className={tdr}>11</td><td className={tdr}>1,142,071円</td><td className={tdr}>6.94％</td><td className={tdr}>11</td><td className={tdr}>1,039,725円</td><td className={tdr}>6.03％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：日本経済団体連合会「2026年夏季賞与・一時金 大手企業業種別妥結結果（加重平均）［最終集計］」（2026年8月6日）、「2025年年末賞与・一時金 大手企業業種別妥結結果（加重平均）」（2025年12月24日）（いずれも2026年12月6日取得）。電機の妥結額は従業員平均の数値を含みます（資料の「(従)」表記）。2025年年末の情報通信は、資料の表から値を特定できなかったため掲載していません。△はマイナスを示します。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            経団連の集計は大手企業に限られ、情報通信は4社の集計です。毎月勤労統計調査（事業所規模5人以上の全体）より金額が高くなるのは、対象企業の規模が大きく異なるためと考えられます。なお、2026年12月6日時点で、経団連の政策提言・調査報告の一覧に2026年年末賞与の集計は掲載されていませんでした。
          </p>
        </section>

        <section id="koumuin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国家公務員の期末・勤勉手当（人事院勧告）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国家公務員のボーナスにあたる期末手当・勤勉手当の支給月数は、人事院が民間の直近1年間（前年8月〜当年7月）の特別給の支給割合を調査し、これに合わせることを基本として勧告しています。令和8年8月7日の勧告では、民間の支給割合4.72月に対して公務の平均支給月数が4.65月だったため、年間4.70月分（0.05月分の引上げ）とすることが示されました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>一般の職員</th>
                  <th className={thr}>6月期</th>
                  <th className={thr}>12月期</th>
                  <th className={thr}>年間（当サイト合計）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>令和8年度 期末手当</td><td className={tdr}>1.2625月（支給済み）</td><td className={tdr}>1.2875月（現行1.2625月）</td><td className={tdr}>2.55月</td></tr>
                <tr><td className={td}>令和8年度 勤勉手当</td><td className={tdr}>1.0625月（支給済み）</td><td className={tdr}>1.0875月（現行1.0625月）</td><td className={tdr}>2.15月</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>令和8年度 合計</td><td className={tdr}>2.325月</td><td className={tdr}>2.375月</td><td className={tdr}>4.70月</td></tr>
                <tr><td className={td}>令和9年度以降 期末手当／勤勉手当</td><td className={tdr}>1.275月／1.075月</td><td className={tdr}>1.275月／1.075月</td><td className={tdr}>4.70月</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：人事院「本年の給与勧告のポイントと給与勧告の仕組み」（令和8年8月7日勧告、2026年12月6日取得）。年間の列は当サイトが6月期と12月期を足したものです。勧告の内容であり、実際の支給は給与法の改正によって決まります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            人事院勧告の月数は、俸給などを基礎とした国家公務員の制度上の月数です。毎月勤労統計調査の支給月数（事業所ごとに算出した支給割合の平均）とは算出方法が異なるため、横に並べて比べる際はご注意ください。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年齢別の年間賞与（賃金構造基本統計調査・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月勤労統計調査には年齢別の賞与の集計がないため、年齢による違いは賃金構造基本統計調査（令和7年、2026年3月24日公表）の「年間賞与その他特別給与額」で確認しました。この項目は2024年1月から12月までの1年間に支給された賞与・期末手当などの合計で、夏と冬の2回分を含みます。表は、産業計・情報通信業（産業大分類 第1表）と、職種別（職種 第5表）の値を当サイトで1つにまとめたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>産業計</th>
                  <th className={thr}>情報通信業</th>
                  <th className={thr}>情報通信業 所定内給与の何か月分</th>
                  <th className={thr}>ソフトウェア作成者</th>
                  <th className={thr}>システムコンサルタント・設計者</th>
                </tr>
              </thead>
              <tbody>
                {ageRows.map((r) => (
                  <tr key={r.age} className={r.age === "年齢計" ? "bg-slate-50 font-medium" : ["30〜34歳", "35〜39歳", "40〜44歳", "45〜49歳"].includes(r.age) ? "bg-petrol-soft" : ""}>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.all}</td>
                    <td className={tdr}>{r.it}</td>
                    <td className={tdr}>{r.itMonths}</td>
                    <td className={tdr}>{r.sw}</td>
                    <td className={tdr}>{r.sc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円（「何か月分」の列を除く）。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表（民営事業所・男女計・学歴計・企業規模計10人以上）、職種 第5表（産業計・男女計・企業規模計10人以上）（e-Stat、2026年12月6日取得）。「何か月分」は、年間賞与その他特別給与額を2025年6月分の所定内給与額で割った当サイト算出の目安です（支給年と給与の月が異なります）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            30代・40代に絞ると、情報通信業の年間賞与は30〜34歳の112万2,300円から45〜49歳の200万8,000円まで、年齢とともに増えています。所定内給与（月給から残業代などを除いた額）に対する比率も、30〜34歳の3.09か月分から45〜49歳の4.08か月分へ上がっており、年齢が上がるほど年収に占める賞与の割合が大きくなる傾向が見られます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            職種別では、ソフトウェア作成者（年齢計109万5,100円）が情報通信業全体（141万8,500円）より低く、システムコンサルタント・設計者（238万5,200円）は大きく上回りました。職種の定義や、年齢別の年収全体の水準は<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>・<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年齢別のエンジニア年収</Link>でご説明しています。
          </p>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業規模別の年間賞与（情報通信業）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ情報通信業でも、企業規模によって年間賞与には2倍前後の差があります。賃金構造基本統計調査の同じ表から、30代・40代の値を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階級</th>
                  <th className={thr}>1,000人以上</th>
                  <th className={thr}>100〜999人</th>
                  <th className={thr}>10〜99人</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r.age} className={r.age === "年齢計" ? "bg-slate-50 font-medium" : ""}>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.big}</td>
                    <td className={tdr}>{r.mid}</td>
                    <td className={tdr}>{r.small}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表「Ｇ情報通信業」（民営事業所・男女計・学歴計、2026年12月6日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            40〜44歳では、1,000人以上の企業が261万1,200円、100〜999人が122万3,800円、10〜99人が112万7,500円でした。転職で企業規模が変わる場合は、月給だけでなく賞与の水準も変わる可能性があります。内定先の賞与の実績（前年度の支給月数など）は、面談やオファー面談で確認しておくと、年収の比較がしやすくなります。確認の進め方は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で確認すること</Link>・<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>をご覧ください。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字を読むときの注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>対象者が異なります：毎月勤労統計調査はパートタイム労働者を含む常用労働者の平均、賃金構造基本統計調査の表は一般労働者（短時間労働者を除く）の平均、経団連は大手企業の妥結額です</li>
            <li>平均値です：一部の高額の支給が平均を押し上げるため、多くの人が受け取っている額（中央値）は平均より低い可能性があります。今回参照した表には中央値の掲載はありません</li>
            <li>勤続年数の影響があります：賃金構造基本統計調査の年間賞与は前年1年間の支給額のため、前年の途中に入社した人は少なく計上されます。若い年齢階級の値が低い一因と考えられます</li>
            <li>産業と職種は別の分類です：「情報通信業」は勤務先の事業による分類で、事務職や営業職も含みます。「ソフトウェア作成者」は本人の仕事による分類で、製造業や金融業などで働く人も含みます</li>
            <li>時点が異なります：毎月勤労統計調査の夏季賞与は2026年、賃金構造基本統計調査は2024年の支給分です。年によって増減があるため、目安としてご覧ください</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            毎月勤労統計調査の2026年年末賞与の結果は、例年どおりであれば2027年2月分結果速報（2027年4月ごろ）にあわせて公表される見込みです。賞与を含めた手取り額の目安は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>で計算しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>賞与を受け取ってから退職する時期：<Link href="/knowledge/bonus-timing/" className="text-blue-600 hover:underline">ボーナス後に転職するタイミング</Link></li>
            <li>年代別の年収の目安：<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link>・<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収相場</Link></li>
            <li>転職時の年収交渉：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉の進め方</Link></li>
            <li>業界別の年収：<Link href="/salary/industry-salary/" className="text-blue-600 hover:underline">業界別のエンジニア年収</Link></li>
            <li>賞与を含めた手取り額：<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月6日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「毎月勤労統計調査－2026（令和8）年9月分結果速報及び2026（令和8）年夏季賞与の結果」（2026年11月6日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2609p/2609p.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2609p/2609p.html</a>（特別集計 表1・表2：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2609p/xls/2026kakishoyo.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2026kakishoyo.xlsx</a>）</li>
            <li>厚生労働省「毎月勤労統計調査－2026（令和8）年2月分結果速報及び2025（令和7）年年末賞与の結果」（2026年4月8日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2602p/2602p.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2602p/2602p.html</a>（特別集計 表2：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2602p/xls/2025nenmatsushoyo.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025nenmatsushoyo.xlsx</a>）</li>
            <li>日本経済団体連合会「2026年夏季賞与・一時金 大手企業業種別妥結結果［最終集計］」（2026年8月6日）：<a href="https://www.keidanren.or.jp/policy/2026/044.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keidanren.or.jp/policy/2026/044.pdf</a></li>
            <li>日本経済団体連合会「2025年年末賞与・一時金 大手企業業種別妥結結果」（2025年12月24日）：<a href="https://www.keidanren.or.jp/policy/2025/089.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keidanren.or.jp/policy/2025/089.pdf</a></li>
            <li>人事院「令和8年人事院勧告」（2026年8月7日）：<a href="https://www.jinji.go.jp/seisaku/kankoku/archive/r8/r8_top.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jinji.go.jp/seisaku/kankoku/archive/r8/r8_top.html</a>（本年の給与勧告のポイントと給与勧告の仕組み：<a href="https://www.jinji.go.jp/content/000017812.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jinji.go.jp/content/000017812.pdf</a>）</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査 結果の概況」（2026年3月24日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&amp;fileKind=4</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第5表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&amp;fileKind=4</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ボーナス後に転職するタイミング", href: "/knowledge/bonus-timing/" },
              { name: "年収700万円の手取り", href: "/knowledge/take-home-700man/" },
              { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/" },
              { name: "40代エンジニアの年収相場", href: "/knowledge/salary-40s/" },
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
