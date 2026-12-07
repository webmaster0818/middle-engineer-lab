import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "女性・男性の平均年収はいくら？男性597万円・女性342万円、年齢別・正社員別・IT職の男女差を公的統計で比較【2026年】";
const DESCRIPTION =
  "国税庁の民間給与実態統計調査（令和7年分）では、平均給与は男性597万円、女性342万円でした。正社員別・年齢別・情報通信業の男女差に加え、賃金構造基本統計調査の男女間賃金格差（76.6）とソフトウェア作成者の男女別年収も当サイトで表にしました。";
const URL = "/knowledge/average-income-gender/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "nta", label: "国税庁：男女別の平均給与（正社員・正社員以外別）" },
  { id: "nta-age", label: "年齢階層別の平均給与（男女別）" },
  { id: "wage", label: "賃金構造基本統計調査：男女別の賃金と男女間賃金格差" },
  { id: "wage-age", label: "30代・40代の男女別 年収目安（当サイト算出）" },
  { id: "it", label: "IT職（情報通信業・ソフトウェア作成者）の男女別" },
  { id: "factors", label: "厚生労働省が示している男女差の要因" },
  { id: "law", label: "企業の男女間賃金差異の公表義務（女性活躍推進法）" },
  { id: "notes", label: "2つの統計の定義の違いと読むときの注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "女性の平均年収はいくらですか？",
    a: "国税庁「民間給与実態統計調査（令和7年分）」によると、1年を通じて勤務した女性の給与所得者の平均給与は342万円（前年比2.6％増）です。このうち正社員（正職員）は444万円、正社員（正職員）以外は179万円でした。パート・アルバイトを含む全員の平均であるため、正社員として働く方は正社員の値と比べるのが適当です。",
  },
  {
    q: "男性の平均年収はいくらですか？",
    a: "同じ調査で、1年を通じて勤務した男性の給与所得者の平均給与は597万円（前年比1.7％増）です。正社員（正職員）は623万円、正社員（正職員）以外は270万円でした。年齢階層別では55〜59歳の734万円が最も高くなっています。",
  },
  {
    q: "男女の平均年収の差はどのくらいですか？",
    a: "国税庁の調査（令和7年分）では、男性597万円に対して女性342万円で、女性は男性の57.3％です（当サイト算出）。正社員同士では71.2％です。厚生労働省「賃金構造基本統計調査（令和7年）」では、短時間労働者を除く一般労働者の所定内給与で比べた男女間賃金格差（男性＝100）は76.6で、前年から0.8ポイント縮小しました。",
  },
  {
    q: "女性エンジニアの平均年収はいくらですか？",
    a: "賃金構造基本統計調査（令和7年、企業規模10人以上）の職種「ソフトウェア作成者」の女性は、きまって支給する現金給与額が34万7,000円、年間賞与その他特別給与額が91万2,100円です。当サイトで「きまって支給する現金給与額×12＋年間賞与」として計算すると、年収の目安は約507.6万円で、男性（約598.0万円）の84.9％です。女性の平均年齢は33.6歳、男性は38.0歳と差がある点にご注意ください。",
  },
  {
    q: "男女の賃金差はなぜ生じるのですか？",
    a: "厚生労働省は、賃金構造基本統計調査を用いた要因分析（令和6年）で、男女間賃金差異の要因で最も大きいのは役職の違い（管理職比率）、次いで勤続年数の違いであると示しています。女性の役職の構成を男性と同じと仮定すると格差は8.8ポイント、勤続年数を同じと仮定すると3.6ポイント縮小するという結果です。個々の企業や職種の差の理由は、この分析だけでは判断できません。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 国税庁 令和7年分 第10表（事業所規模計＝合計・1年を通じて勤務した給与所得者）の平均給与（千円）を万円に換算。女性÷男性は当サイト算出
const ntaAgeRows: { age: string; m: string; f: string; diff: string; ratio: string; strong?: boolean }[] = [
  { age: "20〜24歳", m: "293.8", f: "265.4", diff: "28.4", ratio: "90.3％" },
  { age: "25〜29歳", m: "459.6", f: "382.7", diff: "76.9", ratio: "83.3％" },
  { age: "30〜34歳", m: "528.7", f: "375.6", diff: "153.1", ratio: "71.0％", strong: true },
  { age: "35〜39歳", m: "597.7", f: "362.3", diff: "235.4", ratio: "60.6％", strong: true },
  { age: "40〜44歳", m: "647.8", f: "370.1", diff: "277.7", ratio: "57.1％", strong: true },
  { age: "45〜49歳", m: "682.6", f: "377.0", diff: "305.6", ratio: "55.2％", strong: true },
  { age: "50〜54歳", m: "714.8", f: "375.5", diff: "339.3", ratio: "52.5％" },
  { age: "55〜59歳", m: "734.1", f: "357.1", diff: "377.0", ratio: "48.6％" },
  { age: "60〜64歳", m: "612.5", f: "306.8", diff: "305.7", ratio: "50.1％" },
  { age: "年齢計", m: "596.7", f: "341.8", diff: "254.9", ratio: "57.3％" },
];

// 賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表（企業規模計10人以上・学歴計）。年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイト算出）
const wageAgeRows: { label: string; mMonthly: string; mBonus: string; mYear: string; fMonthly: string; fBonus: string; fYear: string; ratio: string }[] = [
  { label: "産業計 30〜34歳", mMonthly: "375.1", mBonus: "1,012.8", mYear: "約551.4万円", fMonthly: "304.9", fBonus: "703.5", fYear: "約436.2万円", ratio: "79.1％" },
  { label: "産業計 35〜39歳", mMonthly: "411.9", mBonus: "1,200.8", mYear: "約614.4万円", fMonthly: "310.7", fBonus: "756.9", fYear: "約448.5万円", ratio: "73.0％" },
  { label: "産業計 40〜44歳", mMonthly: "440.3", mBonus: "1,359.4", mYear: "約664.3万円", fMonthly: "322.8", fBonus: "822.2", fYear: "約469.6万円", ratio: "70.7％" },
  { label: "産業計 45〜49歳", mMonthly: "459.4", mBonus: "1,456.8", mYear: "約697.0万円", fMonthly: "324.9", fBonus: "829.7", fYear: "約472.9万円", ratio: "67.8％" },
  { label: "産業計 年齢計", mMonthly: "410.0", mBonus: "1,187.0", mYear: "約610.7万円", fMonthly: "304.7", fBonus: "714.3", fYear: "約437.1万円", ratio: "71.6％" },
  { label: "情報通信業 30〜34歳", mMonthly: "412.7", mBonus: "1,197.4", mYear: "約615.0万円", fMonthly: "380.0", fBonus: "980.8", fYear: "約554.1万円", ratio: "90.1％" },
  { label: "情報通信業 35〜39歳", mMonthly: "465.8", mBonus: "1,478.0", mYear: "約706.8万円", fMonthly: "411.4", fBonus: "1,299.3", fYear: "約623.6万円", ratio: "88.2％" },
  { label: "情報通信業 40〜44歳", mMonthly: "510.6", mBonus: "1,900.7", mYear: "約802.8万円", fMonthly: "439.3", fBonus: "1,248.0", fYear: "約652.0万円", ratio: "81.2％" },
  { label: "情報通信業 45〜49歳", mMonthly: "554.5", mBonus: "2,154.3", mYear: "約880.8万円", fMonthly: "436.3", fBonus: "1,526.4", fYear: "約676.2万円", ratio: "76.8％" },
  { label: "情報通信業 年齢計", mMonthly: "462.1", mBonus: "1,546.8", mYear: "約709.2万円", fMonthly: "380.3", fBonus: "1,096.1", fYear: "約566.0万円", ratio: "79.8％" },
];

export default function AverageIncomeGenderPage() {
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
          { name: "男女別の平均年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          女性・男性の平均年収はいくら？年齢別・正社員別・IT職の男女差を公的統計で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】男女別の平均年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>国税庁「民間給与実態統計調査（令和7年分）」によると、1年を通じて勤務した給与所得者の平均給与は男性597万円、女性342万円です。女性は男性の57.3％（当サイト算出）で、正社員（正職員）同士では男性623万円・女性444万円（71.2％）です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・年齢階層別では、男性は55〜59歳（734万円）まで上がり続けるのに対し、女性は25〜29歳以降おおむね360万〜380万円で推移しています（国税庁）</li>
              <li>・短時間労働者を除く一般労働者の所定内給与で比べた男女間賃金格差（男性＝100）は76.6で、前年から0.8ポイント縮小しました（厚生労働省 賃金構造基本統計調査 令和7年）</li>
              <li>・情報通信業では平均給与が男性752万円・女性520万円（国税庁）、職種「ソフトウェア作成者」の年収目安は男性約598.0万円・女性約507.6万円（女性は男性の84.9％、賃金構造基本統計調査から当サイト算出）です</li>
              <li>・厚生労働省は、男女間賃金差異の要因で最も大きいのは役職の違い（管理職比率）、次いで勤続年数の違いと示しています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、国税庁と厚生労働省が公表している2つの公的統計から、男女別の平均年収を整理しています。国税庁の調査はパート・アルバイトや役員を含む給与所得者全体の年間給与、厚生労働省の調査はフルタイムに近い一般労働者の月々の賃金と年間賞与を集計したもので、定義が異なります。数値はすべて2026年12月7日に各公式資料で確認したもので、年収目安の計算や比率は当サイトが原表の数値から算出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は統計上の男女差の把握に絞っています。女性エンジニアが30代・40代で転職する際の企業の見極め方や両立の進め方は、<Link href="/knowledge/woman-engineer/" className="text-blue-600 hover:underline">女性エンジニアの転職</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "国税庁 民間給与実態統計調査（令和7年分）",
            "厚生労働省 令和7年賃金構造基本統計調査 結果の概況",
            "e-Stat 令和7年賃金構造基本統計調査（一般労働者 産業大分類 第1表・職種 第1表）",
            "厚生労働省 女性活躍推進法に基づく男女間賃金差異の情報公表について",
            "厚生労働省 女性活躍推進法が改正されました！（令和8年2月18日改定版）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁：男女別の平均給与（正社員・正社員以外別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の民間給与実態統計調査は、民間の事業所で働く給与所得者（パート・アルバイト、役員を含む）の1年間の給与（給料・手当と賞与の合計）を集計した調査です。令和7年1月から12月まで引き続き勤務した「1年を通じて勤務した給与所得者」の男女別の値は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={thr}>男性</th>
                  <th className={thr}>女性</th>
                  <th className={thr}>女性÷男性</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>平均給与（全体）</td><td className={tdr}>597万円（前年比1.7％増）</td><td className={tdr}>342万円（同2.6％増）</td><td className={tdr}>57.3％</td></tr>
                <tr><td className={td}>うち平均給料・手当</td><td className={tdr}>501万円</td><td className={tdr}>295万円</td><td className={tdr}>－</td></tr>
                <tr><td className={td}>うち平均賞与</td><td className={tdr}>96万円</td><td className={tdr}>47万円</td><td className={tdr}>－</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>正社員（正職員）の平均給与</td><td className={tdr}>623万円（同2.4％増）</td><td className={tdr}>444万円（同3.2％増）</td><td className={tdr}>71.2％</td></tr>
                <tr><td className={td}>正社員（正職員）以外の平均給与</td><td className={tdr}>270万円（同0.5％減）</td><td className={tdr}>179万円（同2.8％増）</td><td className={tdr}>66.3％</td></tr>
                <tr><td className={td}>給与所得者数（1年を通じて勤務）</td><td className={tdr}>2,934万人</td><td className={tdr}>2,229万人</td><td className={tdr}>－</td></tr>
                <tr><td className={td}>うち正社員（正職員）</td><td className={tdr}>2,202万人</td><td className={tdr}>1,221万人</td><td className={tdr}>－</td></tr>
                <tr><td className={td}>うち正社員（正職員）以外</td><td className={tdr}>438万人</td><td className={tdr}>867万人</td><td className={tdr}>－</td></tr>
                <tr><td className={td}>平均年齢</td><td className={tdr}>47.5歳</td><td className={tdr}>47.1歳</td><td className={tdr}>－</td></tr>
                <tr><td className={td}>平均勤続年数</td><td className={tdr}>14.1年</td><td className={tdr}>10.4年</td><td className={tdr}>－</td></tr>
                <tr><td className={td}>最も人数が多い給与階級</td><td className={tdr}>400万円超500万円以下（16.6％）</td><td className={tdr}>200万円超300万円以下（18.7％）</td><td className={tdr}>－</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：国税庁「令和7年分 民間給与実態統計調査」（調査結果報告 第8表・第10表、概要）。女性÷男性は当サイトが第8表の千円単位の値（男性5,967千円・女性3,418千円、正社員6,234千円・4,437千円、正社員以外2,698千円・1,790千円）から算出しました。男女計の平均給与は487万円です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            女性の給与所得者のうち正社員（正職員）以外は867万人で、正社員（正職員）の1,221万人の約7割にあたります。男性は正社員（正職員）以外が438万人です。全体の平均給与の男女差には、こうした雇用形態の構成の違いも含まれています。正社員として転職先の年収を比べる場合は、正社員の値（男性623万円・女性444万円）を参考にするのが適当です。
          </p>
        </section>

        <section id="nta-age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年齢階層別の平均給与（男女別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の同じ調査の全国計表（第10表）から、年齢階層別の男女の平均給与を整理しました（単位：万円）。正社員とそれ以外を合わせた値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階層</th>
                  <th className={thr}>男性</th>
                  <th className={thr}>女性</th>
                  <th className={thr}>差（男性－女性）</th>
                  <th className={thr}>女性÷男性</th>
                </tr>
              </thead>
              <tbody>
                {ntaAgeRows.map((r) => (
                  <tr key={r.age} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.age}</td>
                    <td className={tdr}>{r.m}</td>
                    <td className={tdr}>{r.f}</td>
                    <td className={tdr}>{r.diff}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表（事業所規模の合計・1年を通じて勤務した給与所得者）。千円単位の平均給与を当サイトが万円に換算し、差と比率を算出しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            国税庁は、男性では60歳未満までは年齢が高くなるにしたがい平均給与も高くなり、55〜59歳の階層（734万円）が最も高い一方、女性では年齢による較差はあまり顕著ではないとしています。表で見ると、女性の平均給与が男性の何割にあたるかは20〜24歳で90.3％、30〜34歳で71.0％、40〜44歳で57.1％と、年齢が上がるにつれて下がっています。女性の値には正社員以外の方が多く含まれるため、この比率をそのまま同じ働き方の男女の差と読むことはできません。
          </p>
        </section>

        <section id="wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金構造基本統計調査：男女別の賃金と男女間賃金格差</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査は、短時間労働者を除く一般労働者の6月分の賃金を集計した調査です。結果の概況でいう「賃金」は所定内給与額（残業代などを除いた月額）を指します。令和7年の男女別の値は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（令和7年）</th>
                  <th className={thr}>男女計</th>
                  <th className={thr}>男性</th>
                  <th className={thr}>女性</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>賃金（所定内給与額・月額）</td><td className={tdr}>34万600円</td><td className={tdr}>37万3,400円</td><td className={tdr}>28万5,900円</td></tr>
                <tr><td className={td}>対前年増減率</td><td className={tdr}>3.1％</td><td className={tdr}>2.8％</td><td className={tdr}>3.9％</td></tr>
                <tr><td className={td}>正社員・正職員の賃金</td><td className={tdr}>35万8,800円</td><td className={tdr}>38万7,400円</td><td className={tdr}>30万4,900円</td></tr>
                <tr><td className={td}>正社員・正職員以外の賃金</td><td className={tdr}>24万1,700円</td><td className={tdr}>26万8,100円</td><td className={tdr}>21万8,400円</td></tr>
                <tr><td className={td}>平均年齢</td><td className={tdr}>44.4歳</td><td className={tdr}>45.2歳</td><td className={tdr}>43.2歳</td></tr>
                <tr><td className={td}>平均勤続年数</td><td className={tdr}>12.7年</td><td className={tdr}>14.2年</td><td className={tdr}>10.4年</td></tr>
                <tr><td className={td}>賃金のピーク</td><td className={tdr}>－</td><td className={tdr}>55〜59歳 44万5,600円</td><td className={tdr}>45〜49歳・55〜59歳 30万5,700円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査 結果の概況」第1表・第2表・第6－1表。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">男女間賃金格差（男性＝100）の推移</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年</th>
                  <th className={thr}>男性の賃金</th>
                  <th className={thr}>女性の賃金</th>
                  <th className={thr}>男女間賃金格差</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>平成13（2001）年</td><td className={tdr}>34万700円</td><td className={tdr}>22万2,400円</td><td className={tdr}>65.3</td></tr>
                <tr><td className={td}>平成23（2011）年</td><td className={tdr}>32万8,300円</td><td className={tdr}>23万1,900円</td><td className={tdr}>70.6</td></tr>
                <tr><td className={td}>令和3（2021）年</td><td className={tdr}>33万7,200円</td><td className={tdr}>25万3,600円</td><td className={tdr}>75.2</td></tr>
                <tr><td className={td}>令和5（2023）年</td><td className={tdr}>35万900円</td><td className={tdr}>26万2,600円</td><td className={tdr}>74.8</td></tr>
                <tr><td className={td}>令和6（2024）年</td><td className={tdr}>36万3,100円</td><td className={tdr}>27万5,300円</td><td className={tdr}>75.8</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>令和7（2025）年</td><td className={tdr}>37万3,400円</td><td className={tdr}>28万5,900円</td><td className={tdr}>76.6</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査 結果の概況」第1表。令和2年から推計方法が変更されています。平成30年以前は「バー，キャバレー，ナイトクラブ」を調査対象から除外しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女間賃金格差は、平成13年の65.3から令和7年の76.6まで、年によって上下しながら縮小してきました。雇用形態別では、女性の正社員・正職員の賃金は男性の正社員・正職員の78.7％です（30万4,900円÷38万7,400円、当サイト算出）。国税庁の調査の女性÷男性（57.3％）より差が小さいのは、こちらは短時間労働者を含まず、月々の所定内給与で比べているためです。
          </p>
        </section>

        <section id="wage-age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代の男女別 年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査には年収の項目がないため、当サイトでは e-Stat の原表（一般労働者 産業大分類 第1表、企業規模10人以上・学歴計）から次の式で年収の目安を計算しました。
          </p>
          <p className="text-slate-700 font-medium bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 mb-4 text-sm">
            年収目安＝きまって支給する現金給与額（月額・残業代などを含む）×12＋年間賞与その他特別給与額
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>産業・年齢</th>
                  <th className={thr}>男性 月額（千円）</th>
                  <th className={thr}>男性 賞与（千円）</th>
                  <th className={thr}>男性 年収目安</th>
                  <th className={thr}>女性 月額（千円）</th>
                  <th className={thr}>女性 賞与（千円）</th>
                  <th className={thr}>女性 年収目安</th>
                  <th className={thr}>女性÷男性</th>
                </tr>
              </thead>
              <tbody>
                {wageAgeRows.map((r) => (
                  <tr key={r.label} className={r.label.includes("年齢計") ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.label}</td>
                    <td className={tdr}>{r.mMonthly}</td>
                    <td className={tdr}>{r.mBonus}</td>
                    <td className={tdr}>{r.mYear}</td>
                    <td className={tdr}>{r.fMonthly}</td>
                    <td className={tdr}>{r.fBonus}</td>
                    <td className={tdr}>{r.fYear}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Stat「令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表」（産業計・G情報通信業のシート、民営事業所・企業規模計10人以上）。月額は「きまって支給する現金給与額」、賞与は「年間賞与その他特別給与額」です。年収目安と比率は当サイト算出（2026年12月7日）。年間賞与は調査前年の1年間に支給された額で、6月分の月額と対象期間が異なるため、実際の年収とは一致しません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            産業計では、女性の年収目安が男性の何割にあたるかは30〜34歳で79.1％、45〜49歳で67.8％と、年齢が上がるにつれて下がります。情報通信業では30〜34歳で90.1％、35〜39歳で88.2％と産業計より差が小さく、40代では76.8〜81.2％でした。男女とも年齢階級の中で勤続年数や役職の構成が異なるため、同じ仕事をした場合の差を示すものではありません。年代全体の年収の目安は<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link>でもご覧いただけます。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT職（情報通信業・ソフトウェア作成者）の男女別</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">国税庁：情報通信業の平均給与</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>情報通信業（令和7年分）</th>
                  <th className={thr}>男性</th>
                  <th className={thr}>女性</th>
                  <th className={thr}>男女計</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>平均給与</td><td className={tdr}>752.2万円</td><td className={tdr}>520.0万円</td><td className={tdr}>681.9万円</td></tr>
                <tr><td className={td}>給与所得者数（1年を通じて勤務）</td><td className={tdr}>157.3万人</td><td className={tdr}>68.4万人</td><td className={tdr}>225.7万人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：国税庁「令和7年分 民間給与実態統計調査」全国計表 第8表（その1〜その3、業種「情報通信業」の計）。千円・人単位の値を当サイトが万円・万人に換算しました。女性の平均給与は男性の69.1％、女性の割合は30.3％です（当サイト算出）。正社員・正社員以外の区分は業種別には公表されていません。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">賃金構造基本統計調査：エンジニア職種の男女別</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            e-Stat の職種別の原表（職種 第1表、産業計・企業規模10人以上）から、IT系の2職種の男女別の値を整理しました。年収目安の式は前の章と同じです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種・性別</th>
                  <th className={thr}>平均年齢</th>
                  <th className={thr}>勤続年数</th>
                  <th className={thr}>きまって支給する現金給与額</th>
                  <th className={thr}>所定内給与額</th>
                  <th className={thr}>年間賞与等</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                  <th className={thr}>労働者数</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>ソフトウェア作成者 男性</td><td className={tdr}>38.0歳</td><td className={tdr}>10.5年</td><td className={tdr}>40万2,900円</td><td className={tdr}>36万6,700円</td><td className={tdr}>114万5,400円</td><td className={tdr}>約598.0万円</td><td className={tdr}>641,420人</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>ソフトウェア作成者 女性</td><td className={tdr}>33.6歳</td><td className={tdr}>7.9年</td><td className={tdr}>34万7,000円</td><td className={tdr}>32万1,000円</td><td className={tdr}>91万2,100円</td><td className={tdr}>約507.6万円</td><td className={tdr}>176,440人</td></tr>
                <tr><td className={td}>システムコンサルタント・設計者 男性</td><td className={tdr}>39.9歳</td><td className={tdr}>13.2年</td><td className={tdr}>55万9,800円</td><td className={tdr}>52万5,600円</td><td className={tdr}>260万7,900円</td><td className={tdr}>約932.6万円</td><td className={tdr}>127,510人</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>システムコンサルタント・設計者 女性</td><td className={tdr}>34.1歳</td><td className={tdr}>8.4年</td><td className={tdr}>49万3,500円</td><td className={tdr}>45万5,500円</td><td className={tdr}>177万6,100円</td><td className={tdr}>約769.8万円</td><td className={tdr}>46,630人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」企業規模計（10人以上）。労働者数は原表の「十人」単位を人に換算した推計値です。年収目安は当サイト算出（2026年12月7日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ソフトウェア作成者の女性の年収目安は男性の84.9％、システムコンサルタント・設計者では82.5％で、産業計（71.6％）より差が小さくなっています（当サイト算出）。所定内給与額だけで比べると、ソフトウェア作成者は87.5％、システムコンサルタント・設計者は86.7％です。ただし、いずれの職種でも女性の平均年齢は男性より4〜6歳若く、勤続年数も短いため、同じ年齢・経験の男女の差を示す値ではありません。ソフトウェア作成者に占める女性の割合は21.6％です（労働者数から当サイト算出）。
          </p>
        </section>

        <section id="factors" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省が示している男女差の要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、賃金構造基本統計調査を用いて、女性の労働者の構成（役職・勤続年数など）を男性と同じと仮定した場合に男女間の差がどの程度縮むかを分析しています（単純分析）。最新の資料に掲載されている令和6年の結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>調整した事項</th>
                  <th className={thr}>男女間差異（原数値）</th>
                  <th className={thr}>男女間差異（調整済み）</th>
                  <th className={thr}>縮小の程度（ポイント）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>役職</td><td className={tdr}>75.8</td><td className={tdr}>84.6</td><td className={tdr}>8.8</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>勤続年数</td><td className={tdr}>75.8</td><td className={tdr}>79.4</td><td className={tdr}>3.6</td></tr>
                <tr><td className={td}>学歴</td><td className={tdr}>75.8</td><td className={tdr}>78.0</td><td className={tdr}>2.2</td></tr>
                <tr><td className={td}>労働時間</td><td className={tdr}>75.8</td><td className={tdr}>77.7</td><td className={tdr}>1.9</td></tr>
                <tr><td className={td}>年齢</td><td className={tdr}>75.8</td><td className={tdr}>76.4</td><td className={tdr}>0.6</td></tr>
                <tr><td className={td}>企業規模</td><td className={tdr}>75.8</td><td className={tdr}>75.9</td><td className={tdr}>0.1</td></tr>
                <tr><td className={td}>産業</td><td className={tdr}>75.8</td><td className={tdr}>74.5</td><td className={tdr}>－1.3</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「女性活躍推進法に基づく男女間賃金差異の情報公表について」（2026年2月18日更新）参考2「男女間賃金差異の要因（単純分析）（令和6年）」。原数値は男性を100とした女性の賃金水準、調整済みは女性の各要因の労働者構成が男性と同じと仮定した場合の賃金水準です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            厚生労働省はこの結果について、男女間賃金差異の要因で最も大きいのは役職の違い（管理職比率）であり、次いで勤続年数の違いであると説明しています。また、同省の「男女間の賃金格差解消のためのガイドライン」では、要因として、女性は男性に比べて年齢とともに賃金が上昇しないこと、男女の平均勤続年数や管理職比率の差異が挙げられています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            令和7年の賃金構造基本統計調査でも、平均勤続年数は男性14.2年・女性10.4年です。雇用期間の定めのない労働者の役職別の賃金は、男性が部長級64万2,400円・課長級54万1,400円・係長級41万900円、女性が部長級57万8,300円・課長級47万300円・係長級36万5,700円でした（第8表）。これらは統計全体での傾向であり、個々の企業や職種で差が生じている理由を示すものではありません。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業の男女間賃金差異の公表義務（女性活躍推進法）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            女性活躍推進法にもとづき、常用労働者数301人以上の企業には令和4年7月8日から男女間賃金差異の公表が義務付けられています。令和7年の法改正（令和7年6月11日公布）と省令改正により、2026年（令和8年）4月1日からは対象が101人以上の企業に広がり、女性管理職比率も101人以上の企業で公表が義務になりました。従業員数100人以下の企業は努力義務です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業規模</th>
                  <th className={th}>2026年4月1日以降に公表が必要な項目</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>301人以上</td><td className={td}>男女間賃金差異、女性管理職比率に加えて2項目以上（計4項目以上）</td></tr>
                <tr><td className={td}>101〜300人</td><td className={td}>男女間賃金差異、女性管理職比率に加えて1項目以上（計3項目以上）</td></tr>
                <tr><td className={td}>100人以下</td><td className={td}>努力義務</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「女性活躍推進法が改正されました！ 男女間賃金差異と女性管理職比率の公表義務が拡大」（令和8年2月18日改定版）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男女間賃金差異は、男性の賃金の平均に対する女性の賃金の平均の割合で、正規雇用労働者、パート・有期社員（非正規雇用労働者）、全ての労働者の区分ごとに公表されます。初回は、改正法の施行後に最初に終了する事業年度の実績を、次の事業年度の開始後おおむね3か月以内に公表する必要があり、例えば令和9年3月末に事業年度が終わる企業では、おおむね令和9年6月末までが目安です。公表の場は、厚生労働省が運営する「女性の活躍推進企業データベース」が最も適切とされています。転職先の候補企業を比べる際は、このデータベースや企業の公式サイトで公表値と説明欄を確認すると、本記事の統計全体の値と比べることができます。企業研究の進め方は<Link href="/knowledge/company-research/" className="text-blue-600 hover:underline">企業研究のやり方</Link>でご説明しています。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2つの統計の定義の違いと読むときの注意点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>国税庁 民間給与実態統計調査</th>
                  <th className={th}>厚生労働省 賃金構造基本統計調査</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>対象者</td><td className={td}>民間の事業所の給与所得者（パート・アルバイト、役員を含む）。本記事の値は1年を通じて勤務した者</td><td className={td}>本記事の値は一般労働者（短時間労働者を除く）、民営事業所・企業規模10人以上</td></tr>
                <tr><td className={td}>金額の内容</td><td className={td}>1年間の給与の支給総額（給料・手当と賞与の合計）</td><td className={td}>6月分の月額（所定内給与額、きまって支給する現金給与額）と前年1年間の賞与等</td></tr>
                <tr><td className={td}>対象年</td><td className={td}>令和7年（2025年1〜12月）の支給額</td><td className={td}>令和7年6月分の賃金と、調査前年の賞与等</td></tr>
                <tr><td className={td}>男女差の表し方</td><td className={td}>男女別の平均給与（比率は公表されていないため本記事で算出）</td><td className={td}>男女間賃金格差（男性＝100、所定内給与額で算出）を公表</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各調査の用語の説明・主な用語の定義をもとに当サイトが整理しました。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mt-4">
            <li>いずれも平均値です。一部の高い給与の方に引き上げられるため、多くの方の実感より高めに出ることがあります。国税庁の給与階級別の分布では、男性は400万円超500万円以下、女性は200万円超300万円以下が最も多い階級でした</li>
            <li>男女の平均の差には、雇用形態・年齢・勤続年数・役職・職種の構成の違いが含まれます。同じ条件で働く男女の差を直接示すものではありません</li>
            <li>本記事の年収目安は当サイトが式にもとづいて計算した値で、統計が公表している年収ではありません</li>
            <li>国税庁の情報通信業には、エンジニア以外の職種（営業・事務など）も含まれます</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>女性エンジニアの転職の進め方・企業の見極め方：<Link href="/knowledge/woman-engineer/" className="text-blue-600 hover:underline">女性エンジニアの転職【30代40代・両立と企業の見極め方】</Link></li>
            <li>年代別の年収の目安：<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別 エンジニア年収・転職難易度 早見表</Link>・<Link href="/knowledge/salary-30s/" className="text-blue-600 hover:underline">30代エンジニアの年収相場</Link>・<Link href="/knowledge/salary-40s/" className="text-blue-600 hover:underline">40代エンジニアの年収相場</Link></li>
            <li>賞与の平均額（公的統計）：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均はいくら？</Link></li>
            <li>平均年収から手取りを知る：<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>・<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link></li>
            <li>エンジニアの給与水準の比較：<Link href="/knowledge/engineer-low-salary/" className="text-blue-600 hover:underline">エンジニアの給料は安いのか</Link></li>
            <li>年収交渉の進め方：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉のコツ</Link></li>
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
            <li>国税庁「令和7年分 民間給与実態統計調査」概要：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan/gaiyou/2025.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan/gaiyou/2025.htm</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」調査結果報告（PDF）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第8表（業種別及び給与階級別の総括表）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_08.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_08.xlsx</a></li>
            <li>国税庁「令和7年分 民間給与実態統計調査」全国計表 第10表（事業所規模別及び年齢階層別の給与所得者数・給与額）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査 結果の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a>（賃金の推移：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">01.pdf</a>、性別：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">02.pdf</a>、雇用形態別：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/06.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">06.pdf</a>、役職別：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/08.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">08.pdf</a>）</li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&amp;fileKind=4</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&amp;fileKind=4</a></li>
            <li>厚生労働省「女性活躍推進法に基づく男女間賃金差異の情報公表について」（2026年2月18日更新）：<a href="https://www.mhlw.go.jp/content/11900000/001658436.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001658436.pdf</a></li>
            <li>厚生労働省「女性活躍推進法が改正されました！」（令和8年2月18日改定版）：<a href="https://www.mhlw.go.jp/content/001668255.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001668255.pdf</a></li>
            <li>厚生労働省「男女間の賃金格差解消のためのガイドライン」：<a href="https://www.mhlw.go.jp/content/11900000/001429995.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001429995.pdf</a></li>
            <li>厚生労働省「女性の活躍推進企業データベース」：<a href="https://positive-ryouritsu.mhlw.go.jp/positivedb/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://positive-ryouritsu.mhlw.go.jp/positivedb/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "女性エンジニアの転職【30代40代】", href: "/knowledge/woman-engineer/" },
              { name: "年代別 エンジニア年収・転職難易度 早見表", href: "/salary/age-salary/" },
              { name: "ボーナスの平均はいくら？", href: "/knowledge/bonus-average/" },
              { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/" },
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
