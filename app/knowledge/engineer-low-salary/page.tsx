import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "エンジニアの給料は安いのか｜賃金構造基本統計調査で全職種・他の技術者と比較【2026年】";
const DESCRIPTION =
  "日本のエンジニアの給料は安いのかを公的統計で確かめました。令和7年賃金構造基本統計調査から、ソフトウェア作成者の年収目安578.5万円を全職種・他の技術者と年齢階級別・企業規模別に当サイトで比較しました。40代後半以降に差が開く点や日米の企業調査もご説明します。";
const URL = "/knowledge/engineer-low-salary/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "criteria", label: "「安い」かどうかを判断する比較の基準" },
  { id: "occupations", label: "IT職種・他の技術者・全職種の賃金（当サイト算出）" },
  { id: "age", label: "年齢階級別に見たソフトウェア作成者の賃金（当サイト算出）" },
  { id: "size", label: "企業規模別の賃金（当サイト算出）" },
  { id: "breakdown", label: "賞与と残業代の比率から見た賃金の内訳（当サイト算出）" },
  { id: "us", label: "米国との比較と、日米の企業調査の結果" },
  { id: "summary", label: "統計から読み取れることと、30代・40代の方が確認したい点" },
  { id: "caution", label: "数値をお読みいただく際の注意点" },
  { id: "related", label: "年収に関する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "日本のエンジニアの給料は安いのですか？",
    a: "比較の基準によって結論が変わります。厚生労働省「令和7年賃金構造基本統計調査」で、ソフトウェア作成者の年収目安は578.5万円で、全職種（民営事業所・産業計）の545.6万円の約1.06倍でした。一方、機械技術者（659.0万円）や電気・電子・電気通信技術者（703.9万円）など他の技術者と比べると低い水準です。年収目安は、きまって支給する現金給与額×12＋年間賞与その他特別給与額で当サイトが算出した値です。",
  },
  {
    q: "ソフトウェア作成者の平均年齢が若いことは、比較にどう影響しますか？",
    a: "ソフトウェア作成者の平均年齢は37.1歳で、全職種（44.4歳）や機械技術者（42.3歳）より若く、平均値どうしの比較では低めに出やすくなります。そこで年齢階級ごとに比べると、35〜39歳でソフトウェア作成者636.0万円・全職種556.7万円・機械技術者684.9万円でした（当サイト算出）。同じ年齢でも、全職種より高く、機械技術者より低いという関係は変わりません。",
  },
  {
    q: "40代・50代になると差は広がりますか？",
    a: "公表値から算出した年収目安では、ソフトウェア作成者は45〜49歳の729.2万円が最も高く、50〜54歳722.4万円、55〜59歳719.5万円とほぼ横ばいでした。機械技術者は55〜59歳の842.1万円まで上がり続けるため、機械技術者との差は35〜39歳の48.9万円から、55〜59歳では122.6万円に広がります（当サイト算出）。ただし、同じ人の年収の推移を追った値ではなく、管理職に移った人は「管理的職業従事者」に分類される点にご注意ください。",
  },
  {
    q: "大企業のソフトウェア作成者は給料が高いのですか？",
    a: "企業規模1,000人以上のソフトウェア作成者の年収目安は640.9万円で、10〜99人の518.2万円の約1.24倍でした。一方、全職種では1,000人以上649.4万円・10〜99人456.2万円で、約1.42倍です（当サイト算出）。企業規模1,000人以上では、ソフトウェア作成者の年収目安は全職種をわずかに下回っています。ただし、平均年齢はソフトウェア作成者37.6歳・全職種43.4歳と異なります。",
  },
  {
    q: "日本と米国のエンジニアの年収はどのくらい違いますか？",
    a: "当サイトの「シリコンバレーのエンジニアの年収」では、米国労働統計局のOEWS（May 2025推計）と賃金構造基本統計調査を参考として比べています。サンノゼ都市圏のソフトウェア開発者の平均（221,710ドル、1ドル＝144.77円で約3,210万円）は、日本のソフトウェア作成者の年収目安578.5万円の約5.5倍でした。ただし、両統計は職業の区分・賃金の定義・調査時期が異なり、為替や生活費も反映していないため、参考の比較としてご覧ください。",
  },
  {
    q: "スキルが給料に反映されにくいというのは本当ですか？",
    a: "賃金の統計から個人のスキルと給料の関係を直接読み取ることはできません。参考として、IPA「DX白書2023」の日米の企業調査では、DX推進のための企業文化・風土として「高いスキルを持っていることが報酬に反映される」が「できている」と回答した企業は、日本10.9％（n=375）、米国41.2％（n=301）でした。これは企業の自己評価であり、賃金の水準を示す値ではありません。",
  },
];

const occRows = [
  { name: "ソフトウェア作成者", age: "37.1歳", hours: "159＋12", kimatte: "390.8", bonus: "1,095.1", annual: "578.5万円", ratio: "1.06", hourly: "2,285円", workers: "約81.8万人" },
  { name: "システムコンサルタント・設計者", age: "38.3歳", hours: "173＋11", kimatte: "542.1", bonus: "2,385.2", annual: "889.0万円", ratio: "1.63", hourly: "2,946円", workers: "約17.4万人" },
  { name: "その他の情報処理・通信技術者", age: "42.2歳", hours: "160＋12", kimatte: "415.8", bonus: "1,108.0", annual: "609.8万円", ratio: "1.12", hourly: "2,417円", workers: "約21.5万人" },
  { name: "機械技術者", age: "42.3歳", hours: "162＋16", kimatte: "421.4", bonus: "1,533.6", annual: "659.0万円", ratio: "1.21", hourly: "2,367円", workers: "約39.6万人" },
  { name: "電気・電子・電気通信技術者（通信ネットワーク技術者を除く）", age: "42.1歳", hours: "159＋16", kimatte: "448.6", bonus: "1,656.2", annual: "703.9万円", ratio: "1.29", hourly: "2,563円", workers: "約33.5万人" },
  { name: "建築技術者", age: "43.4歳", hours: "166＋17", kimatte: "456.2", bonus: "1,316.1", annual: "679.0万円", ratio: "1.24", hourly: "2,493円", workers: "約37.3万人" },
  { name: "研究者", age: "42.5歳", hours: "159＋8", kimatte: "517.0", bonus: "1,816.1", annual: "802.0万円", ratio: "1.47", hourly: "3,096円", workers: "約18.2万人" },
  { name: "専門的・技術的職業従事者（大分類計）", age: "41.8歳", hours: "161＋10", kimatte: "412.4", bonus: "1,178.3", annual: "612.7万円", ratio: "1.12", hourly: "2,412円", workers: "約68.9万人" },
  { name: "全職種（民営事業所・産業計）", age: "44.4歳", hours: "162＋11", kimatte: "370.5", bonus: "1,009.6", annual: "545.6万円", ratio: "1.00", hourly: "2,142円", workers: "約2,892.4万人" },
];

const ageRows = [
  { age: "20〜24歳", sw: "363.0", mech: "386.1", elec: "397.8", all: "361.4", vsAll: "1.00", vsMech: "0.94" },
  { age: "25〜29歳", sw: "484.7", mech: "505.3", elec: "540.1", all: "448.2", vsAll: "1.08", vsMech: "0.96" },
  { age: "30〜34歳", sw: "559.5", mech: "592.0", elec: "668.2", all: "507.3", vsAll: "1.10", vsMech: "0.95" },
  { age: "35〜39歳", sw: "636.0", mech: "684.9", elec: "719.3", all: "556.7", vsAll: "1.14", vsMech: "0.93" },
  { age: "40〜44歳", sw: "686.3", mech: "738.5", elec: "825.5", all: "594.7", vsAll: "1.15", vsMech: "0.93" },
  { age: "45〜49歳", sw: "729.2", mech: "774.9", elec: "830.5", all: "613.6", vsAll: "1.19", vsMech: "0.94" },
  { age: "50〜54歳", sw: "722.4", mech: "805.3", elec: "850.6", all: "633.9", vsAll: "1.14", vsMech: "0.90" },
  { age: "55〜59歳", sw: "719.5", mech: "842.1", elec: "874.8", all: "641.4", vsAll: "1.12", vsMech: "0.85" },
];

const sizeRows = [
  { size: "1,000人以上", sw: "640.9万円", swAge: "37.6歳", swShare: "39.4％", all: "649.4万円", allAge: "43.4歳", allShare: "34.5％" },
  { size: "100〜999人", sw: "555.0万円", swAge: "36.2歳", swShare: "32.6％", all: "518.4万円", allAge: "44.1歳", allShare: "36.4％" },
  { size: "10〜99人", sw: "518.2万円", swAge: "37.3歳", swShare: "28.0％", all: "456.2万円", allAge: "46.0歳", allShare: "29.1％" },
  { size: "1,000人以上÷10〜99人", sw: "1.24倍", swAge: "―", swShare: "―", all: "1.42倍", allAge: "―", allShare: "―" },
];

const breakdownRows = [
  { name: "ソフトウェア作成者", ot: "8.7％", bonusShare: "18.9％", bonusMonths: "3.07か月" },
  { name: "システムコンサルタント・設計者", ot: "6.5％", bonusShare: "26.8％", bonusMonths: "4.71か月" },
  { name: "その他の情報処理・通信技術者", ot: "8.8％", bonusShare: "18.2％", bonusMonths: "2.92か月" },
  { name: "機械技術者", ot: "10.8％", bonusShare: "23.3％", bonusMonths: "4.08か月" },
  { name: "電気・電子・電気通信技術者（通信ネットワーク技術者を除く）", ot: "11.2％", bonusShare: "23.5％", bonusMonths: "4.16か月" },
  { name: "全職種（民営事業所・産業計）", ot: "8.1％", bonusShare: "18.5％", bonusMonths: "2.96か月" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdNum = "border border-slate-200 px-3 py-2 text-right whitespace-nowrap";

export default function EngineerLowSalaryPage() {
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
          { name: "エンジニアの給料は安いのか" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          エンジニアの給料は安いのか｜賃金構造基本統計調査で全職種・他の技術者と比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式統計の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】日本のエンジニアの給料は安いのか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>「安い」かどうかは、何と比べるかによって異なります。令和7年賃金構造基本統計調査では、ソフトウェア作成者の年収目安は578.5万円で、全職種の545.6万円を上回る一方、機械技術者や電気・電子・電気通信技術者など他の技術者よりは低い水準でした（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・同じ年齢階級で比べても、ソフトウェア作成者は全職種より1.00〜1.19倍高く、機械技術者より0.85〜0.96倍の水準です（20〜59歳、当サイト算出）</li>
              <li>・ソフトウェア作成者の年収目安は45〜49歳の729.2万円が最も高く、その後は横ばいです。機械技術者は55〜59歳まで上がるため、差は50代で広がります</li>
              <li>・企業規模による差は、ソフトウェア作成者（1,000人以上÷10〜99人で1.24倍）のほうが全職種（1.42倍）より小さく、1,000人以上ではソフトウェア作成者が全職種をわずかに下回ります</li>
              <li>・米国のシリコンバレー（サンノゼ都市圏）の水準とは大きな差がありますが、統計の定義や為替・生活費の違いがあり、参考の比較にとどまります</li>
            </ul>
            <p className="text-xs text-slate-500 mt-3">年収目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した値です（一般労働者・企業規模10人以上・男女計）。</p>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「エンジニアの給料は安い」という意見は、比較の相手が全職種なのか、他の技術職なのか、海外なのかによって意味が変わります。本記事では、厚生労働省「令和7年賃金構造基本統計調査」の統計表をe-Statから取得し、IT職種・他の技術者・全職種の賃金を、年齢階級別・企業規模別に当サイトで比較しました。あわせて、賞与と残業代の比率、米国との参考比較、IPA「DX白書2023」の日米の企業調査の結果をご紹介します。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表・第2表・第5表、産業大分類 第1表（e-Stat、2026年3月24日公開）", "独立行政法人情報処理推進機構（IPA）「DX白書2023」第4部", "米国労働統計局（BLS）OEWS May 2025推計（当サイト「シリコンバレーのエンジニアの年収」で集計）"]}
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

        <section id="criteria" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「安い」かどうかを判断する比較の基準</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、次の4つの基準で比較しています。いずれも同じ調査・同じ算出方法の値を使い、基準をそろえて比べられるようにしました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>全職種との比較</strong>：民営事業所の一般労働者全体（産業計）の平均です</li>
            <li><strong>他の技術者との比較</strong>：機械技術者、電気・電子・電気通信技術者、建築技術者、研究者など、職業分類で同じ大分類「専門的・技術的職業従事者」に含まれる職種です</li>
            <li><strong>年齢をそろえた比較</strong>：ソフトウェア作成者は平均年齢が若いため、5歳刻みの年齢階級ごとに比べます</li>
            <li><strong>企業規模をそろえた比較</strong>：1,000人以上・100〜999人・10〜99人の3区分で比べます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            賃金構造基本統計調査の職種は、厚生労働省の職種の区分にもとづきます。プログラマーや多くのシステムエンジニアは「ソフトウェア作成者」、システムコンサルタントや情報処理プロジェクトマネージャーは「システムコンサルタント・設計者」、サーバー管理者や情報セキュリティ技術者は「その他の情報処理・通信技術者」に当たります。職種の区分と仕事内容の関係は<Link href="/knowledge/finance-se-salary/" className="text-blue-600 hover:underline">金融系SEの年収</Link>や<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link>でもご説明しています。
          </p>
        </section>

        <section id="occupations" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT職種・他の技術者・全職種の賃金（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職種別の公表値から、IT職種3つ、他の技術者4つ、専門的・技術的職業従事者の大分類計、全職種の値を並べました。「全職種比」は年収目安を全職種の545.6万円で割った値、「1時間あたり」はきまって支給する現金給与額を月の実労働時間（所定内＋超過）で割った値で、いずれも当サイトが算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>月の労働時間（所定内＋超過）</th>
                  <th className={`${th} text-right`}>きまって支給する現金給与額（千円）</th>
                  <th className={`${th} text-right`}>年間賞与等（千円）</th>
                  <th className={`${th} text-right`}>年収目安（当サイト算出）</th>
                  <th className={`${th} text-right`}>全職種比</th>
                  <th className={`${th} text-right`}>1時間あたり（当サイト算出）</th>
                  <th className={`${th} text-right`}>労働者数</th>
                </tr>
              </thead>
              <tbody>
                {occRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={tdNum}>{r.age}</td>
                    <td className={tdNum}>{r.hours}時間</td>
                    <td className={tdNum}>{r.kimatte}</td>
                    <td className={tdNum}>{r.bonus}</td>
                    <td className={tdNum}>{r.annual}</td>
                    <td className={tdNum}>{r.ratio}</td>
                    <td className={tdNum}>{r.hourly}</td>
                    <td className={tdNum}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表（職種小分類、産業計）・第2表（職種大分類、産業計）、産業大分類 第1表（産業計・民営事業所、男女計・学歴計）。いずれも企業規模計（10人以上）・男女計です。年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額。全職種比は小数第3位、1時間あたりは円未満を四捨五入しました。労働時間は表の値（時間単位の整数）を使っているため、1時間あたりの値は概算です。労働者数は表の値（十人単位）から換算した推計値です（2026年11月30日、当サイト実施）。第2表の大分類12区分の労働者数の合計は、全職種（産業計）の労働者数と一致することを当サイトで確認しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ソフトウェア作成者の年収目安（578.5万円）は全職種の約1.06倍で、1時間あたりでも2,285円と全職種（2,142円）を上回りました。一方、表に掲載した他の技術者はいずれも全職種の1.2倍以上で、専門的・技術的職業従事者の大分類計（612.7万円）もソフトウェア作成者を上回っています。IT職種の中では、システムコンサルタント・設計者が889.0万円と高く、職種による差が大きいことが分かります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ただし、平均年齢はソフトウェア作成者が37.1歳で、他の技術者（42〜43歳台）より5歳ほど若くなっています。平均値の差には年齢構成の違いも含まれるため、次の節で年齢階級をそろえて比べます。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年齢階級別に見たソフトウェア作成者の賃金（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職種別・年齢階級別の公表値（第5表）から、ソフトウェア作成者・機械技術者・電気・電子・電気通信技術者の年収目安を算出し、全職種と並べました。ソフトウェア作成者とシステムコンサルタント・設計者の年代別の早見表は<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別エンジニア年収 早見表</Link>に掲載しており、本記事では他の技術者との比較と比率を加えています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階級</th>
                  <th className={`${th} text-right`}>ソフトウェア作成者（万円）</th>
                  <th className={`${th} text-right`}>機械技術者（万円）</th>
                  <th className={`${th} text-right`}>電気・電子・電気通信技術者（万円）</th>
                  <th className={`${th} text-right`}>全職種（万円）</th>
                  <th className={`${th} text-right`}>ソフトウェア作成者÷全職種</th>
                  <th className={`${th} text-right`}>ソフトウェア作成者÷機械技術者</th>
                </tr>
              </thead>
              <tbody>
                {ageRows.map((r) => (
                  <tr key={r.age}>
                    <td className={td}>{r.age}</td>
                    <td className={tdNum}>{r.sw}</td>
                    <td className={tdNum}>{r.mech}</td>
                    <td className={tdNum}>{r.elec}</td>
                    <td className={tdNum}>{r.all}</td>
                    <td className={tdNum}>{r.vsAll}</td>
                    <td className={tdNum}>{r.vsMech}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第5表（職種小分類、年齢階級別、産業計）、産業大分類 第1表（産業計・民営事業所、男女計・学歴計）。企業規模計（10人以上）・男女計。年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額。比率は小数第3位を四捨五入しました（2026年11月30日、当サイト実施）。電気・電子・電気通信技術者は通信ネットワーク技術者を除く区分です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ年齢階級で比べても、ソフトウェア作成者は全職種より高く（20〜24歳でほぼ同水準、45〜49歳で約1.19倍）、機械技術者より低い（0.85〜0.96倍）という関係は変わりませんでした。30代・40代に当たる35〜44歳では、ソフトウェア作成者は全職種を79.3万〜91.6万円上回り、機械技術者を48.9万〜52.2万円下回っています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            違いが大きいのは50代です。ソフトウェア作成者の年収目安は45〜49歳の729.2万円が最も高く、50〜54歳722.4万円、55〜59歳719.5万円とほぼ横ばいでした。機械技術者は55〜59歳の842.1万円、電気・電子・電気通信技術者は874.8万円まで上がり続けるため、機械技術者との差は55〜59歳で122.6万円に広がります（当サイト算出）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            この結果は、同じ人の年収の推移を追ったものではありません。賃金構造基本統計調査は調査時点の職種で分類するため、管理職に昇進した人は「管理的職業従事者」に、上流工程を担う人は「システムコンサルタント・設計者」に移ります。50代のソフトウェア作成者の値が伸びていないことは、「エンジニアは50代で給料が上がらない」ことを直接示すものではなく、職種の移動を含めた結果としてご覧ください（当サイトの見方）。なお、システムコンサルタント・設計者の40〜44歳の年収目安は1,189.0万円です。
          </p>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業規模別の賃金（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ表の企業規模別の値から、ソフトウェア作成者と全職種の年収目安と、労働者が各規模に占める割合を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業規模</th>
                  <th className={`${th} text-right`}>ソフトウェア作成者 年収目安</th>
                  <th className={`${th} text-right`}>同 平均年齢</th>
                  <th className={`${th} text-right`}>同 労働者の割合</th>
                  <th className={`${th} text-right`}>全職種 年収目安</th>
                  <th className={`${th} text-right`}>同 平均年齢</th>
                  <th className={`${th} text-right`}>同 労働者の割合</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r.size}>
                    <td className={td}>{r.size}</td>
                    <td className={tdNum}>{r.sw}</td>
                    <td className={tdNum}>{r.swAge}</td>
                    <td className={tdNum}>{r.swShare}</td>
                    <td className={tdNum}>{r.all}</td>
                    <td className={tdNum}>{r.allAge}</td>
                    <td className={tdNum}>{r.allShare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表、産業大分類 第1表（産業計・民営事業所）の企業規模別の列。男女計。年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額。労働者の割合は各規模の労働者数÷企業規模計の労働者数で、小数第2位を四捨五入しました（2026年11月30日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            企業規模1,000人以上と10〜99人の年収目安の差は、全職種では約1.42倍ですが、ソフトウェア作成者では約1.24倍にとどまりました。中小企業ではソフトウェア作成者が全職種を62.0万円上回る一方、1,000人以上ではソフトウェア作成者（640.9万円）が全職種（649.4万円）を8.5万円下回っています。大企業の全職種の平均年齢は43.4歳で、ソフトウェア作成者（37.6歳）より約6歳高い点も影響していると考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            大企業に勤めても、職種がソフトウェア作成者のままでは、他の職種ほど大きな上積みにはなっていないことが読み取れます。システムコンサルタント・設計者では1,000人以上1,010.4万円・10〜99人585.1万円で約1.73倍と、規模による差が大きくなっています（当サイト算出）。元請・下請の構造と賃金の関係は<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link>でご説明しています。
          </p>
        </section>

        <section id="breakdown" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与と残業代の比率から見た賃金の内訳（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収目安の差が、月々の給与と賞与のどちらから生じているかを確認するため、3つの比率を算出しました。「残業代等の割合」は（きまって支給する現金給与額−所定内給与額）÷きまって支給する現金給与額、「賞与の割合」は年間賞与等÷年収目安、「賞与の月数」は年間賞与等÷所定内給与額です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種</th>
                  <th className={`${th} text-right`}>月の給与に占める残業代等の割合</th>
                  <th className={`${th} text-right`}>年収目安に占める賞与の割合</th>
                  <th className={`${th} text-right`}>賞与の月数（所定内給与額の何か月分か）</th>
                </tr>
              </thead>
              <tbody>
                {breakdownRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={tdNum}>{r.ot}</td>
                    <td className={tdNum}>{r.bonusShare}</td>
                    <td className={tdNum}>{r.bonusMonths}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表、産業大分類 第1表（産業計・民営事業所）。企業規模計（10人以上）・男女計。比率は当サイトが算出し、小数第2位（月数は小数第3位）を四捨五入しました。きまって支給する現金給与額と所定内給与額の差は、超過労働給与額（時間外・休日・深夜の労働に対する給与など）に当たります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ソフトウェア作成者の賞与の月数は3.07か月で、全職種（2.96か月）と同程度ですが、機械技術者（4.08か月）や電気・電子・電気通信技術者（4.16か月）より約1か月少なくなっています。月の所定内給与額も、ソフトウェア作成者356.8千円に対し機械技術者375.9千円・電気・電子・電気通信技術者398.2千円です。他の技術者との年収目安の差は、月々の給与と賞与の両方で生じており、特に賞与の差が大きいことが分かります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月の給与に占める残業代等の割合は、ソフトウェア作成者8.7％・全職種8.1％でした。月の超過実労働時間はソフトウェア作成者12時間・全職種11時間で、残業代が年収を大きく押し上げている構造ではありません。労働時間の詳しい比較は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link>でご説明しています。
          </p>
        </section>

        <section id="us" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">米国との比較と、日米の企業調査の結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの<Link href="/knowledge/silicon-valley-salary/" className="text-blue-600 hover:underline">シリコンバレーのエンジニアの年収</Link>では、米国労働統計局のOEWS（May 2025推計）を職種別・都市圏別に集計しています。要点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>サンノゼ都市圏のソフトウェア開発者の年収は平均221,710ドル・中央値213,110ドル、全米は平均148,100ドル・中央値135,980ドルでした</li>
            <li>サンノゼ都市圏の平均を1ドル＝144.77円（2025年5月の東京市場 月中平均）で換算した約3,210万円は、日本のソフトウェア作成者の年収目安578.5万円の約5.5倍です</li>
            <li>ただし、サンノゼ都市圏では全職業の中央値も全米の約1.65倍で、地域全体の賃金水準が高くなっています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            両国の統計は職業の区分・賃金の定義・調査時期が異なり、為替や税・社会保険料、生活費も反映していません。当サイトでは、この倍率を「日本のエンジニアの給料が何倍安いか」を示す値としては扱っていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金の水準そのものではありませんが、IPA「DX白書2023」には、DX推進のための企業文化・風土について日米の企業に尋ねた調査結果（2022年度調査）が掲載されています。報酬に関する項目の結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（現在の状況）</th>
                  <th className={th}>回答</th>
                  <th className={`${th} text-right`}>日本（n=375）</th>
                  <th className={`${th} text-right`}>米国（n=301）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>高いスキルを持っていることが報酬に反映される</td><td className={td}>できている</td><td className={tdNum}>10.9％</td><td className={tdNum}>41.2％</td></tr>
                <tr><td className={td}>高いスキルを持っていることが報酬に反映される</td><td className={td}>できていない</td><td className={tdNum}>43.2％</td><td className={tdNum}>17.9％</td></tr>
                <tr><td className={td}>世間的に見て報酬水準が高い</td><td className={td}>できている</td><td className={tdNum}>18.4％</td><td className={tdNum}>40.9％</td></tr>
                <tr><td className={td}>世間的に見て報酬水準が高い</td><td className={td}>できていない</td><td className={tdNum}>36.8％</td><td className={tdNum}>18.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：独立行政法人情報処理推進機構「DX白書2023」第4部 図表4-23「DX推進のための企業文化・風土の状況（現在）」（p.178）。回答の選択肢は「できている」「十分ではない」「できていない」「DX推進には必要ない」で、本表は一部の選択肢のみを抜き出しています。2026年11月30日確認。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            DX白書2023では、日本で「できていない」の回答率が最も高い項目が「高いスキルを持っていることが報酬に反映される」であり、今後あるべき姿としては87.8％の企業が「必要である」と回答したとされています（図表4-24、n=312）。これは企業の自己評価で、IT人材全体の賃金を測ったものではありませんが、スキルと報酬を結びつける仕組みが十分ではないと考える日本企業が多いことを示しています。
          </p>
        </section>

        <section id="summary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計から読み取れることと、30代・40代の方が確認したい点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の集計から読み取れることを、当サイトで整理すると次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>ソフトウェア作成者の賃金は、全職種の平均と比べて低いとは言えません。年齢をそろえても全職種と同等以上です</li>
            <li>他の技術者と比べると低く、その差は賞与で大きく、50代で広がります</li>
            <li>企業規模による差が全職種より小さく、大企業に移るだけでは他の職種ほど上積みされていません</li>
            <li>IT職種の中でも、システムコンサルタント・設計者は年収目安889.0万円と高く、担う工程によって水準が大きく異なります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            30代・40代の方がご自身の給料を判断する際は、平均値と比べるだけでなく、次の点を確認されることをおすすめします。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li>ご自身の年齢階級・企業規模の値と比べる（上の年齢階級別・企業規模別の表）</li>
            <li>月の給与と賞与のどちらが低いかを分けて確認する（賞与の月数は全職種で2.96か月、ソフトウェア作成者で3.07か月）</li>
            <li>担当している工程が、統計上どの職種に当たるかを確認する（要件定義・設計・プロジェクト管理が中心か、実装が中心か）</li>
            <li>勤務先が元請か下請か、自社開発か受託かを確認する（<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link>）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            転職で年収がどう変わるかは公的統計から直接は読み取れません。転職による年収の変化は<Link href="/knowledge/salary-change/" className="text-blue-600 hover:underline">エンジニア転職で年収は上がる？下がる？</Link>、ご自身の市場価値の確かめ方は<Link href="/knowledge/market-value/" className="text-blue-600 hover:underline">エンジニアの市場価値</Link>、条件の交渉は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数値をお読みいただく際の注意点</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7">
            <li><strong>年収目安は当サイトの算出値です</strong>：6月分のきまって支給する現金給与額（残業代等を含む）を12倍し、前年1年間の賞与等を加えた値です。実際の年収とは異なります。所定内給与額を使う算出方法（例：<Link href="/knowledge/finance-se-salary/" className="text-blue-600 hover:underline">金融系SEの年収</Link>のソフトウェア作成者537.7万円）とは基準が異なります</li>
            <li><strong>平均値です</strong>：公表されているのは平均で、中央値ではありません。高い層が平均を押し上げている可能性があります</li>
            <li><strong>職種は調査時点の仕事で分類されます</strong>：年齢階級別の値は同じ人の推移ではなく、管理職などへ移った人は別の職種に含まれます</li>
            <li><strong>男女・学歴の構成が職種ごとに異なります</strong>：本記事の値は男女計・学歴計です</li>
            <li><strong>対象は一般労働者です</strong>：常用労働者10人以上の企業の一般労働者（短時間労働者を除く）で、フリーランスや役員は含みません</li>
            <li><strong>統計は2025年6月時点です</strong>：令和7年調査の月額は2025年6月分、賞与は2024年1年間の値です。最新の求人の提示額とは時期が異なります</li>
          </ol>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収に関する詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、日本のエンジニアの賃金の水準を公的統計で比べることに絞ってご説明しました。目的に応じて、次の記事もご覧ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>年代ごとの年収と転職の難易度：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別エンジニア年収 早見表</Link></li>
            <li>職種ごとの年収の比較：<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">ITエンジニア職種別 年収ランキング</Link></li>
            <li>30代・40代の年収：<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link>・<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収相場</Link></li>
            <li>米国の公的統計で見た年収：<Link href="/knowledge/silicon-valley-salary/" className="text-blue-600 hover:underline">シリコンバレーのエンジニアの年収</Link></li>
            <li>受託開発の構造と職種別の賃金：<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表 職種（小分類）、性別（産業計）（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第2表 職種（大分類）、性別（産業計）（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421117</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第5表 職種（小分類）、年齢階級別（産業計）（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表 学歴、年齢階級別（産業計・産業別）（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420843</li>
            <li>独立行政法人情報処理推進機構「DX白書2023」：https://www.ipa.go.jp/publish/wp-dx/dx-2023.html</li>
            <li>独立行政法人情報処理推進機構「DX白書2023」第4部 デジタル時代の人材（PDF）：https://www.ipa.go.jp/publish/wp-dx/gmcbt8000000botk-att/000108046.pdf</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年代別エンジニア年収 早見表", href: "/salary/age-salary/" },
              { name: "シリコンバレーのエンジニアの年収", href: "/knowledge/silicon-valley-salary/" },
              { name: "SIerとは｜受託開発の規模と職種別の賃金", href: "/knowledge/sier/" },
              { name: "金融系SEの年収", href: "/knowledge/finance-se-salary/" },
              { name: "エンジニア転職で年収は上がる？下がる？", href: "/knowledge/salary-change/" },
              { name: "エンジニア転職の年収交渉ガイド", href: "/knowledge/salary-negotiation/" },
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
