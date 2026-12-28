import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収2000万円の割合は0.7％（約142人に1人）｜男女別・業種別・役員の比率と10年の推移を国税庁の統計で集計【2026年】";
const DESCRIPTION =
  "国税庁の令和7年分 民間給与実態統計調査では、年収2,000万円を超える給与所得者は36万3,517人で、1年を通じて勤務した人の0.70％（約142人に1人）です。男女別・業種別・役員と正社員の内訳、10年間の推移を当サイトで集計しました。";
const URL = "/knowledge/annual-income-2000man-ratio/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "ratio", label: "年収2,000万円を超える人の人数と割合" },
  { id: "definition", label: "統計の対象と定義" },
  { id: "gender", label: "男女別の割合と平均年齢" },
  { id: "employment", label: "役員・正社員別と企業規模別の内訳" },
  { id: "industry", label: "業種別の割合（情報通信業は1.14％）" },
  { id: "trend", label: "2016年から2025年までの推移" },
  { id: "shinkoku", label: "給与以外の所得を含めた場合（申告所得税標本調査）" },
  { id: "tax", label: "年収2,000万円を超えると年末調整の対象外になります" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収2000万円以上の人は何％いますか？",
    a: "国税庁の令和7年分 民間給与実態統計調査では、年間の給与が2,000万円を超える人は36万3,517人で、1年を通じて勤務した給与所得者5,163万594人の0.70％です（当サイト算出）。約142人に1人の割合です。統計の階級は「2,000万円超」のため、ちょうど2,000万円の人は含まれません。",
  },
  {
    q: "年収2000万円は上位何％ですか？",
    a: "給与所得者のうち上位約0.7％です。参考として、年収1,500万円超は上位1.88％、1,000万円超は上位6.58％、2,500万円超は上位0.38％です（国税庁 令和7年分 第3表から当サイト算出）。",
  },
  {
    q: "年収2000万円の女性は何人いますか？",
    a: "令和7年分の調査では、給与が2,000万円を超える女性は3万8,592人で、1年を通じて勤務した女性の0.17％（約578人に1人）です。2,000万円を超える人のうち、女性は10.6％です（当サイト算出）。",
  },
  {
    q: "年収2000万円の人は会社員ですか、役員ですか？",
    a: "国税庁の第6表から当サイトが集計すると、給与が2,000万円を超える人の63.8％が役員、34.5％が正社員（正職員）、1.7％が正社員（正職員）以外です。正社員に限ると、2,000万円を超える人は0.37％（約273人に1人）です。",
  },
  {
    q: "IT業界で年収2000万円を超える人の割合はどれくらいですか？",
    a: "国税庁の業種区分「情報通信業」では、2,000万円を超える人は2万5,718人で、同業種の1.14％（約88人に1人）です。全業種の0.70％より高く、14業種中3番目です。情報通信業にはエンジニア以外の職種や役員も含まれるため、目安としてご覧ください。",
  },
];

export default function AnnualIncome2000manRatioPage() {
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
          { name: "年収2000万円の割合" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収2000万円を超える人の割合は0.7％｜男女別・業種別・役員の比率を国税庁の統計で集計</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収2000万円を超える人の割合</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>国税庁の令和7年分 民間給与実態統計調査では、年間の給与が2,000万円を超える人は36万3,517人です。1年を通じて勤務した給与所得者5,163万594人に占める割合は0.70％で、約142人に1人です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・男性は1.11％（約90人に1人）、女性は0.17％（約578人に1人）です</li>
              <li>・2,000万円を超える人の63.8％は役員です。正社員（正職員）に限ると0.37％（約273人に1人）です</li>
              <li>・情報通信業は1.14％（約88人に1人）で、金融業・保険業（2.01％）、不動産業・物品賃貸業（1.62％）に次いで3番目に高い業種です</li>
              <li>・2016年の0.44％から2025年の0.70％へ、10年間で上昇しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、国税庁が公表している給与階級別の人数を使い、年収2,000万円を超える人の割合を、男女・雇用形態・企業規模・業種・年次の別に当サイトで集計しました。統計表のファイル名とセルの位置は、出典一覧と計算のプログラムに記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収2,000万円に届く職種や働き方は<Link href="/salary/2000man/" className="text-blue-600 hover:underline">年収2000万円のエンジニア</Link>、手取り額は<Link href="/knowledge/take-home-2000man/" className="text-blue-600 hover:underline">年収2000万円の手取り</Link>、年収1,000万円の割合とエンジニアの到達ルートは<Link href="/salary/1000man/" className="text-blue-600 hover:underline">年収1000万円エンジニアの割合</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "国税庁 令和7年分 民間給与実態統計調査",
            "国税庁 令和6年分 申告所得税標本調査",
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

        <section id="ratio" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収2,000万円を超える人の人数と割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の調査では、年収（給与）の階級が「1,500万円超2,000万円以下」「2,000万円超2,500万円以下」「2,500万円超」のように区切られています。高い階級から順に人数を足し上げた結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収（給与）</th><th className="border border-slate-200 px-3 py-2 text-right">人数</th><th className="border border-slate-200 px-3 py-2 text-right">割合（上位何％か）</th><th className="border border-slate-200 px-3 py-2 text-right">何人に1人か</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,000万円超</td><td className="border border-slate-200 px-3 py-2 text-right">339万5,472人</td><td className="border border-slate-200 px-3 py-2 text-right">6.58％</td><td className="border border-slate-200 px-3 py-2 text-right">約15人に1人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,500万円超</td><td className="border border-slate-200 px-3 py-2 text-right">97万3,046人</td><td className="border border-slate-200 px-3 py-2 text-right">1.88％</td><td className="border border-slate-200 px-3 py-2 text-right">約53人に1人</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2,000万円超</td><td className="border border-slate-200 px-3 py-2 text-right">36万3,517人</td><td className="border border-slate-200 px-3 py-2 text-right">0.70％</td><td className="border border-slate-200 px-3 py-2 text-right">約142人に1人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち2,000万円超2,500万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">16万7,273人</td><td className="border border-slate-200 px-3 py-2 text-right">0.32％</td><td className="border border-slate-200 px-3 py-2 text-right">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち2,500万円超</td><td className="border border-slate-200 px-3 py-2 text-right">19万6,243人</td><td className="border border-slate-200 px-3 py-2 text-right">0.38％</td><td className="border border-slate-200 px-3 py-2 text-right">約263人に1人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁「令和7年分 民間給与実態統計調査」第3表 その1、第19表 その3（2026年12月28日取得）。母数は1年を通じて勤務した給与所得者5,163万594人です。割合と「何人に1人か」は当サイト算出です。2,000万円超の人数は第19表の合計（36万3,517人）で、第3表の2つの階級を足すと四捨五入のため1人少ない36万3,516人になります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2,000万円を超える人の給与総額は12兆753億円で、全員の給与総額の4.81％を占めます。1人当たりの平均は約3,322万円です。2,000万円超2,500万円以下の階級の平均は2,221.9万円、2,500万円超の階級の平均は4,259.4万円で、2,500万円を超える層の中にも大きな幅があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収の真ん中の人（中央値）は約420万円と推計され、2,000万円はその約4.8倍にあたります。中央値の推計方法は<Link href="/knowledge/average-income-median/" className="text-blue-600 hover:underline">平均年収と中央値</Link>でご説明しています。
          </p>
        </section>

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計の対象と定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            0.70％という割合は、次の定義にもとづく値です。ほかの記事や調査の数字と比べる際は、対象者の範囲をご確認ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">国税庁の定義・注意書き</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">対象者</td><td className="border border-slate-200 px-3 py-2">令和7年12月31日現在、民間の事業所（源泉徴収義務者）に勤務している給与所得者です。所得税の納税の有無は問いません。国家公務員・地方公務員などは含まれません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1年を通じて勤務した給与所得者</td><td className="border border-slate-200 px-3 py-2">令和7年の1月から12月まで引き続き勤務し、給与の支給を受けた月数が12か月の人です。パート・アルバイトや役員も含まれます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与（年収）</td><td className="border border-slate-200 px-3 py-2">令和7年の1年間の支給総額（給料・手当と賞与の合計額、給与所得控除前の収入金額）です。通勤手当などの非課税分は含みません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">集計の単位</td><td className="border border-slate-200 px-3 py-2">事業所が支払った給与ごとに集計しています。複数の事業所から給与を受け取る人は、複数の給与所得者として数えられます。個人の所得全体を示したものではありません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2,000万円を超える人の抽出</td><td className="border border-slate-200 px-3 py-2">標本事業所の中で年間の給与額が2,000万円を超える人は、全数を抽出しています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁「令和7年分 民間給与実態統計調査 調査結果の概要」（調査の対象、調査の方法、用語の説明、統計表利用上の注意）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年の途中で就職・退職した「1年未満勤続者」916万4,882人を加えると、2,000万円を超える人は36万7,488人、割合は0.60％です（当サイト算出）。また、株式の売却益や事業の所得は「給与」に含まれないため、給与以外の収入で年収2,000万円を超える人はこの統計に表れません。給与以外の所得を含めた統計は、後半の<a href="#shinkoku" className="text-blue-600 hover:underline">申告所得税標本調査</a>でご紹介します。
          </p>
        </section>

        <section id="gender" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">男女別の割合と平均年齢</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の人数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th><th className="border border-slate-200 px-3 py-2 text-right">何人に1人か</th><th className="border border-slate-200 px-3 py-2 text-right">参考：1,000万円超の割合</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">男女計</td><td className="border border-slate-200 px-3 py-2 text-right">36万3,517人</td><td className="border border-slate-200 px-3 py-2 text-right">0.70％</td><td className="border border-slate-200 px-3 py-2 text-right">約142人に1人</td><td className="border border-slate-200 px-3 py-2 text-right">6.58％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性</td><td className="border border-slate-200 px-3 py-2 text-right">32万4,925人</td><td className="border border-slate-200 px-3 py-2 text-right">1.11％</td><td className="border border-slate-200 px-3 py-2 text-right">約90人に1人</td><td className="border border-slate-200 px-3 py-2 text-right">10.22％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">女性</td><td className="border border-slate-200 px-3 py-2 text-right">3万8,592人</td><td className="border border-slate-200 px-3 py-2 text-right">0.17％</td><td className="border border-slate-200 px-3 py-2 text-right">約578人に1人</td><td className="border border-slate-200 px-3 py-2 text-right">1.78％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。出典：国税庁 同調査 第3表 その1（男性の母数2,933万6,943人、女性の母数2,229万3,651人）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2,000万円を超える人のうち、女性は10.6％です。女性の1年を通じて勤務した給与所得者は全体の43.2％を占めますが、高い年収の階級ほど女性の比率は低くなっています。男女別の平均年収の差は<Link href="/knowledge/average-income-gender/" className="text-blue-600 hover:underline">男女別の平均年収</Link>でご確認いただけます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">年齢の目安：平均年齢は55〜56歳</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の全国計表には、年齢階層別と給与階級別を組み合わせた人数の表がないため、年代ごとの「2,000万円を超える人の割合」は算出できません。代わりに、各階級の平均年齢と平均勤続年数を示します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収（給与）の階級</th><th className="border border-slate-200 px-3 py-2 text-right">平均年齢</th><th className="border border-slate-200 px-3 py-2 text-right">平均勤続年数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">47.3歳</td><td className="border border-slate-200 px-3 py-2 text-right">12.5年</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2,000万円超2,500万円以下</td><td className="border border-slate-200 px-3 py-2 text-right">54.9歳</td><td className="border border-slate-200 px-3 py-2 text-right">20.2年</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2,500万円超</td><td className="border border-slate-200 px-3 py-2 text-right">56.2歳</td><td className="border border-slate-200 px-3 py-2 text-right">20.9年</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁 同調査 第3表 その1（男女計）。平均年齢は令和7年12月31日現在の年齢の平均です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2,000万円を超える層の平均年齢は全体より7〜9歳高く、平均勤続年数は約20年で全体の12.5年を大きく上回ります。年代別の平均年収は<Link href="/knowledge/average-income-40s/" className="text-blue-600 hover:underline">40代の平均年収</Link>・<Link href="/knowledge/average-income-50s/" className="text-blue-600 hover:underline">50代の平均年収</Link>に掲載しています。
          </p>
        </section>

        <section id="employment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">役員・正社員別と企業規模別の内訳</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の第6表では、給与所得者を「役員」「正社員（正職員）」「正社員（正職員）以外」に分けて、給与階級別の人数を公表しています。役員は法人の取締役・監査役・理事・監事などです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の人数</th><th className="border border-slate-200 px-3 py-2 text-right">その区分の中での割合</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の人に占める割合</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">役員</td><td className="border border-slate-200 px-3 py-2 text-right">23万1,758人</td><td className="border border-slate-200 px-3 py-2 text-right">5.84％（約17人に1人）</td><td className="border border-slate-200 px-3 py-2 text-right">63.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">正社員（正職員）</td><td className="border border-slate-200 px-3 py-2 text-right">12万5,336人</td><td className="border border-slate-200 px-3 py-2 text-right">0.37％（約273人に1人）</td><td className="border border-slate-200 px-3 py-2 text-right">34.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">正社員（正職員）以外</td><td className="border border-slate-200 px-3 py-2 text-right">6,153人</td><td className="border border-slate-200 px-3 py-2 text-right">0.05％</td><td className="border border-slate-200 px-3 py-2 text-right">1.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。出典：国税庁 同調査 第6表（役員・正社員（正職員）・正社員（正職員）以外の各シート、企業規模の合計）。各区分の母数は、役員397万1,439人、正社員（正職員）3,422万4,958人、正社員（正職員）以外1,304万7,003人です。3区分の2,000万円超の合計（36万3,247人）は全体の36万3,516人と一致しないため、全体に占める割合の合計は100％になりません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収2,000万円を超える人の約3分の2は役員です。会社員（正社員）として2,000万円を超える人は、正社員の約273人に1人にあたります。エンジニアの場合の職種や報酬の構成は<Link href="/salary/2000man/" className="text-blue-600 hover:underline">年収2000万円のエンジニア</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">企業規模別</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">企業規模</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の人数</th><th className="border border-slate-200 px-3 py-2 text-right">その規模の中での割合</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の人に占める割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">個人</td><td className="border border-slate-200 px-3 py-2 text-right">2,203人</td><td className="border border-slate-200 px-3 py-2 text-right">0.13％</td><td className="border border-slate-200 px-3 py-2 text-right">0.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">株式会社 資本金2,000万円未満</td><td className="border border-slate-200 px-3 py-2 text-right">6万5,728人</td><td className="border border-slate-200 px-3 py-2 text-right">0.60％</td><td className="border border-slate-200 px-3 py-2 text-right">18.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">株式会社 資本金2,000万円以上5,000万円未満</td><td className="border border-slate-200 px-3 py-2 text-right">3万8,327人</td><td className="border border-slate-200 px-3 py-2 text-right">0.66％</td><td className="border border-slate-200 px-3 py-2 text-right">10.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">株式会社 資本金5,000万円以上1億円未満</td><td className="border border-slate-200 px-3 py-2 text-right">2万8,638人</td><td className="border border-slate-200 px-3 py-2 text-right">0.52％</td><td className="border border-slate-200 px-3 py-2 text-right">7.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">株式会社 資本金1億円以上10億円未満</td><td className="border border-slate-200 px-3 py-2 text-right">3万2,878人</td><td className="border border-slate-200 px-3 py-2 text-right">0.49％</td><td className="border border-slate-200 px-3 py-2 text-right">9.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">株式会社 資本金10億円以上</td><td className="border border-slate-200 px-3 py-2 text-right">9万2,054人</td><td className="border border-slate-200 px-3 py-2 text-right">1.09％</td><td className="border border-slate-200 px-3 py-2 text-right">25.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他の法人</td><td className="border border-slate-200 px-3 py-2 text-right">10万3,688人</td><td className="border border-slate-200 px-3 py-2 text-right">0.83％</td><td className="border border-slate-200 px-3 py-2 text-right">28.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。出典：国税庁 同調査 第6表（合計）。「その他の法人」は、株式会社以外の有限会社・合同会社・医療法人・公益法人・協同組合・外国法人などです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            資本金10億円以上の株式会社では、2,000万円を超える人の割合が1.09％と最も高くなっています。一方、資本金2,000万円未満の株式会社にも2,000万円を超える人が6万5,728人おり、2,000万円超の人全体の18.1％を占めます。このうち6万2,547人（95.2％）は役員です（第6表 役員から当サイト算出）。
          </p>
        </section>

        <section id="industry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種別の割合（情報通信業は1.14％）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">業種</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の人数</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の割合</th><th className="border border-slate-200 px-3 py-2 text-right">参考：1,500万円超の割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">金融業，保険業</td><td className="border border-slate-200 px-3 py-2 text-right">2万6,024人</td><td className="border border-slate-200 px-3 py-2 text-right">2.01％</td><td className="border border-slate-200 px-3 py-2 text-right">6.26％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">不動産業，物品賃貸業</td><td className="border border-slate-200 px-3 py-2 text-right">2万678人</td><td className="border border-slate-200 px-3 py-2 text-right">1.62％</td><td className="border border-slate-200 px-3 py-2 text-right">3.32％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">2万5,718人</td><td className="border border-slate-200 px-3 py-2 text-right">1.14％</td><td className="border border-slate-200 px-3 py-2 text-right">3.33％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">建設業</td><td className="border border-slate-200 px-3 py-2 text-right">3万9,406人</td><td className="border border-slate-200 px-3 py-2 text-right">0.96％</td><td className="border border-slate-200 px-3 py-2 text-right">2.84％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">医療，福祉</td><td className="border border-slate-200 px-3 py-2 text-right">6万9,195人</td><td className="border border-slate-200 px-3 py-2 text-right">0.92％</td><td className="border border-slate-200 px-3 py-2 text-right">1.92％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">電気・ガス・熱供給・水道業</td><td className="border border-slate-200 px-3 py-2 text-right">1,671人</td><td className="border border-slate-200 px-3 py-2 text-right">0.92％</td><td className="border border-slate-200 px-3 py-2 text-right">5.90％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学術研究，専門・技術サービス業，教育，学習支援業</td><td className="border border-slate-200 px-3 py-2 text-right">2万3,130人</td><td className="border border-slate-200 px-3 py-2 text-right">0.88％</td><td className="border border-slate-200 px-3 py-2 text-right">2.63％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">5万6,978人</td><td className="border border-slate-200 px-3 py-2 text-right">0.62％</td><td className="border border-slate-200 px-3 py-2 text-right">2.08％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">卸売業，小売業</td><td className="border border-slate-200 px-3 py-2 text-right">4万9,435人</td><td className="border border-slate-200 px-3 py-2 text-right">0.60％</td><td className="border border-slate-200 px-3 py-2 text-right">1.33％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運輸業，郵便業</td><td className="border border-slate-200 px-3 py-2 text-right">1万2,981人</td><td className="border border-slate-200 px-3 py-2 text-right">0.42％</td><td className="border border-slate-200 px-3 py-2 text-right">1.06％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">3万1,774人</td><td className="border border-slate-200 px-3 py-2 text-right">0.41％</td><td className="border border-slate-200 px-3 py-2 text-right">1.03％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">農林水産・鉱業</td><td className="border border-slate-200 px-3 py-2 text-right">1,988人</td><td className="border border-slate-200 px-3 py-2 text-right">0.40％</td><td className="border border-slate-200 px-3 py-2 text-right">1.16％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">複合サービス事業</td><td className="border border-slate-200 px-3 py-2 text-right">1,866人</td><td className="border border-slate-200 px-3 py-2 text-right">0.17％</td><td className="border border-slate-200 px-3 py-2 text-right">0.32％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宿泊業，飲食サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">2,673人</td><td className="border border-slate-200 px-3 py-2 text-right">0.11％</td><td className="border border-slate-200 px-3 py-2 text-right">0.41％</td></tr>
                <tr className="font-medium"><td className="border border-slate-200 px-3 py-2">全業種</td><td className="border border-slate-200 px-3 py-2 text-right">36万3,516人</td><td className="border border-slate-200 px-3 py-2 text-right">0.70％</td><td className="border border-slate-200 px-3 py-2 text-right">1.88％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。2,000万円超の割合が高い順に並べています。出典：国税庁 同調査 第8表 その1（業種別及び給与階級別の給与所得者数）。全業種の人数は階級の合算のため、第19表の合計と1人異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業では、1年を通じて勤務した225万6,682人のうち2万5,718人（約88人に1人）が2,000万円を超えています。男性は1.50％、女性は0.32％です。この層の平均年齢は、2,000万円超2,500万円以下の階級で51.5歳、2,500万円超の階級で53.7歳です（業種全体は42.1歳）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の業種区分は勤務先の事業所の業種で、職種の区分ではありません。情報通信業にはエンジニアのほか、営業職・事務職・役員なども含まれます。エンジニアの職種別の年収は<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>、業界別の年収は<Link href="/salary/industry-salary/" className="text-blue-600 hover:underline">業界別のエンジニア年収</Link>でご確認いただけます。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2016年から2025年までの推移</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年分</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超2,500万円以下</th><th className="border border-slate-200 px-3 py-2 text-right">2,500万円超</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の計</th><th className="border border-slate-200 px-3 py-2 text-right">1年を通じて勤務した給与所得者</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超の割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2016年（平成28年）</td><td className="border border-slate-200 px-3 py-2 text-right">9.7万人</td><td className="border border-slate-200 px-3 py-2 text-right">10.7万人</td><td className="border border-slate-200 px-3 py-2 text-right">20.4万人</td><td className="border border-slate-200 px-3 py-2 text-right">4,585.0万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.44％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2017年（平成29年）</td><td className="border border-slate-200 px-3 py-2 text-right">10.6万人</td><td className="border border-slate-200 px-3 py-2 text-right">12.3万人</td><td className="border border-slate-200 px-3 py-2 text-right">22.9万人</td><td className="border border-slate-200 px-3 py-2 text-right">4,742.6万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.48％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2018年（平成30年）</td><td className="border border-slate-200 px-3 py-2 text-right">11.0万人</td><td className="border border-slate-200 px-3 py-2 text-right">12.9万人</td><td className="border border-slate-200 px-3 py-2 text-right">23.9万人</td><td className="border border-slate-200 px-3 py-2 text-right">4,764.9万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.50％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2019年（令和元年）</td><td className="border border-slate-200 px-3 py-2 text-right">11.5万人</td><td className="border border-slate-200 px-3 py-2 text-right">13.4万人</td><td className="border border-slate-200 px-3 py-2 text-right">24.9万人</td><td className="border border-slate-200 px-3 py-2 text-right">4,999.4万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.50％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2020年（令和2年）</td><td className="border border-slate-200 px-3 py-2 text-right">11.2万人</td><td className="border border-slate-200 px-3 py-2 text-right">12.8万人</td><td className="border border-slate-200 px-3 py-2 text-right">24.0万人</td><td className="border border-slate-200 px-3 py-2 text-right">5,040.1万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.48％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2021年（令和3年）</td><td className="border border-slate-200 px-3 py-2 text-right">12.7万人</td><td className="border border-slate-200 px-3 py-2 text-right">14.8万人</td><td className="border border-slate-200 px-3 py-2 text-right">27.5万人</td><td className="border border-slate-200 px-3 py-2 text-right">5,137.5万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.54％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2022年（令和4年）</td><td className="border border-slate-200 px-3 py-2 text-right">13.1万人</td><td className="border border-slate-200 px-3 py-2 text-right">17.0万人</td><td className="border border-slate-200 px-3 py-2 text-right">30.1万人</td><td className="border border-slate-200 px-3 py-2 text-right">5,077.6万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.59％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2023年（令和5年）</td><td className="border border-slate-200 px-3 py-2 text-right">14.3万人</td><td className="border border-slate-200 px-3 py-2 text-right">16.2万人</td><td className="border border-slate-200 px-3 py-2 text-right">30.5万人</td><td className="border border-slate-200 px-3 py-2 text-right">5,076.1万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.60％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024年（令和6年）</td><td className="border border-slate-200 px-3 py-2 text-right">14.7万人</td><td className="border border-slate-200 px-3 py-2 text-right">17.4万人</td><td className="border border-slate-200 px-3 py-2 text-right">32.1万人</td><td className="border border-slate-200 px-3 py-2 text-right">5,136.6万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.62％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2025年（令和7年）</td><td className="border border-slate-200 px-3 py-2 text-right">16.7万人</td><td className="border border-slate-200 px-3 py-2 text-right">19.6万人</td><td className="border border-slate-200 px-3 py-2 text-right">36.3万人</td><td className="border border-slate-200 px-3 py-2 text-right">5,163.1万人</td><td className="border border-slate-200 px-3 py-2 text-right">0.70％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁「令和7年分 民間給与実態統計調査」第3表 その3（累年比較・給与所得者数、千人単位）。割合は千人単位の値から当サイトが算出した目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2,000万円を超える人は、10年間で20.4万人から36.3万人へ約1.8倍に増えました。この間、1年を通じて勤務した給与所得者全体の増加は約1.13倍のため、割合も0.44％から0.70％に上がっています。2025年は前年から4.2万人増え、10年間で最も大きい増加でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、この調査は令和元年分に標本の抽出率と推計の方法を、令和4年分に推計方法の一部を見直しています。年ごとの差は、こうした手法の変更の影響を含む目安としてご覧ください。
          </p>
        </section>

        <section id="shinkoku" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与以外の所得を含めた場合（申告所得税標本調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与以外の事業所得・不動産所得・株式等の譲渡所得などを含めた「合計所得金額」の分布は、国税庁の申告所得税標本調査に掲載されています。最新の令和6年分（2026年2月27日公表）から当サイトが集計した結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">申告納税者</th><th className="border border-slate-200 px-3 py-2 text-right">うち合計所得2,000万円超</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全体（所得者区分の合計）</td><td className="border border-slate-200 px-3 py-2 text-right">515万8,260人</td><td className="border border-slate-200 px-3 py-2 text-right">40万6,830人</td><td className="border border-slate-200 px-3 py-2 text-right">7.89％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">うち給与所得者（給与所得が最も大きい人）</td><td className="border border-slate-200 px-3 py-2 text-right">238万5,726人</td><td className="border border-slate-200 px-3 py-2 text-right">20万4,404人</td><td className="border border-slate-200 px-3 py-2 text-right">8.57％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。出典：国税庁「令和6年分 申告所得税標本調査」第1表 総括（合計所得階級「2,000万円超3,000万円以下」から「100億円超」までの合計）。合計所得金額が1億円を超える人は3万2,244人です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この統計の対象は、令和7年3月31日までに確定申告などを行い、申告納税額がある人（申告納税者）だけです。年末調整で手続きが終わる会社員の多くや、還付申告の人は含まれません。そのため、7.89％は「確定申告で納税した人の中での割合」であり、働く人全体の割合ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、「合計所得金額」は給与収入から給与所得控除を差し引いた後の金額などの合計で、額面の年収とは異なります。年も令和6年分で、民間給与実態統計調査（令和7年分）とは1年ずれています。給与以外の収入を含めて年間2,000万円を超える所得がある人は、少なくとも約41万人いることを示す参考値としてご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、厚生労働省の賃金構造基本統計調査は、賞与を含む年収の階級別人数を公表していないため、本記事では使用していません。
          </p>
        </section>

        <section id="tax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収2,000万円を超えると年末調整の対象外になります</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与の年間収入が2,000万円を超える人は勤務先の年末調整の対象とならず、確定申告が必要です。国税庁の第19表 その3は、この「給与額が2,000万円を超える給与所得者」を別に集計しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">2,000万円超2,500万円以下</th><th className="border border-slate-200 px-3 py-2 text-right">2,500万円超</th><th className="border border-slate-200 px-3 py-2 text-right">合計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">人数</td><td className="border border-slate-200 px-3 py-2 text-right">16万7,273人</td><td className="border border-slate-200 px-3 py-2 text-right">19万6,243人</td><td className="border border-slate-200 px-3 py-2 text-right">36万3,517人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与総額</td><td className="border border-slate-200 px-3 py-2 text-right">3兆7,166億円</td><td className="border border-slate-200 px-3 py-2 text-right">8兆3,587億円</td><td className="border border-slate-200 px-3 py-2 text-right">12兆753億円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">源泉徴収された所得税額</td><td className="border border-slate-200 px-3 py-2 text-right">7,750億円</td><td className="border border-slate-200 px-3 py-2 text-right">2兆6,302億円</td><td className="border border-slate-200 px-3 py-2 text-right">3兆4,052億円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">給与総額に対する税額の割合</td><td className="border border-slate-200 px-3 py-2 text-right">20.9％</td><td className="border border-slate-200 px-3 py-2 text-right">31.5％</td><td className="border border-slate-200 px-3 py-2 text-right">28.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁 同調査 第19表 その3（1年を通じて勤務した給与所得者）。税額は源泉徴収された所得税額（復興特別所得税を含む）で、確定申告後の最終的な税額や住民税は含みません。億円未満は四捨五入、割合は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収2,000万円ちょうどの会社員の手取りは、当サイトの試算で年間約1,266万〜1,300万円です（東京都・協会けんぽ加入・扶養なしの場合）。税金と社会保険料の内訳、賞与の配分による差は<Link href="/knowledge/take-home-2000man/" className="text-blue-600 hover:underline">年収2000万円の手取り</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上位の割合と「何人に1人か」は、国税庁 第3表 その1の人数を使い、次のプログラムで計算しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# 国税庁 令和7年分 民間給与実態統計調査 第3表 その1（1年を通じて勤務した給与所得者）
# 高い階級から順に：2,500万円超, 2,000万円超2,500万円以下, 1,500万円超2,000万円以下, 1,000万円超1,500万円以下
people = {
    "計": ([196243, 167273, 609530, 2422426], 51630594),
    "男": ([178409, 146516, 538899, 2134629], 29336943),
    "女": ([17835, 20757, 70631, 287798], 22293651),
}
labels = ["2,500万円超", "2,000万円超", "1,500万円超", "1,000万円超"]

for sex, (top, total) in people.items():
    acc = 0
    for label, n in zip(labels, top):
        acc += n
        print(f"{sex} {label}: {acc:,}人 {acc / total * 100:.2f}％ 約{total / acc:.0f}人に1人")`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`計 2,500万円超: 196,243人 0.38％ 約263人に1人
計 2,000万円超: 363,516人 0.70％ 約142人に1人
計 1,500万円超: 973,046人 1.88％ 約53人に1人
計 1,000万円超: 3,395,472人 6.58％ 約15人に1人
男 2,500万円超: 178,409人 0.61％ 約164人に1人
男 2,000万円超: 324,925人 1.11％ 約90人に1人
男 1,500万円超: 863,824人 2.94％ 約34人に1人
男 1,000万円超: 2,998,453人 10.22％ 約10人に1人
女 2,500万円超: 17,835人 0.08％ 約1250人に1人
女 2,000万円超: 38,592人 0.17％ 約578人に1人
女 1,500万円超: 109,223人 0.49％ 約204人に1人
女 1,000万円超: 397,021人 1.78％ 約56人に1人`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月28日に Python 3 で実行しました。業種別・雇用形態別・企業規模別の割合も、同じ方法で第6表・第8表の人数から計算しています。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁「令和7年分 民間給与実態統計調査」（2026年9月公表）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm</a>（調査結果の概要：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025_001.pdf</a>）</li>
            <li>同 全国計表 第3表 給与階級別の総括表（その1 1年を通じて勤務した給与所得者、その3 累年比較）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_03.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_03.xlsx</a></li>
            <li>同 全国計表 第6表 企業規模別及び給与階級別の総括表（合計・役員・正社員（正職員）・正社員（正職員）以外）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_06.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_06.xlsx</a></li>
            <li>同 全国計表 第8表 業種別及び給与階級別の総括表：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_08.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_08.xlsx</a></li>
            <li>同 全国計表 第9表 業種別及び給与階級別の給与所得者数・給与額：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_09.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_09.xlsx</a></li>
            <li>同 全国計表 第19表 その3 給与額が2,000万円を超える給与所得者数・給与額等：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_19.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_19.xlsx</a></li>
            <li>国税庁「令和6年分 申告所得税標本調査」（2026年2月27日公表）：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/shinkokuhyohon2024/hyouhon.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/statistics/kokuzeicho/shinkokuhyohon2024/hyouhon.htm</a>（第1表 総括：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/shinkokuhyohon2024/xls/R06_01.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">R06_01.xlsx</a>、申告所得税標本調査について：<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/shinkokuhyohon2024/pdf/R06_chosa.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">R06_chosa.pdf</a>）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収2000万円のエンジニア", href: "/salary/2000man/" },
              { name: "年収2000万円の手取り", href: "/knowledge/take-home-2000man/" },
              { name: "年収1000万円エンジニアの割合", href: "/salary/1000man/" },
              { name: "平均年収と中央値", href: "/knowledge/average-income-median/" },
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
