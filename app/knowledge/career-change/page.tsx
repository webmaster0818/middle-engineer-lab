import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "キャリアチェンジとは｜難しいと言われる理由を公的統計で確認、職種を変えた転職者の割合を年齢別に集計【2026年】";
const DESCRIPTION =
  "キャリアチェンジとは、これまでと異なる職種に移ることです。厚生労働省の雇用動向調査と転職者実態調査から、職種を変えた転職者の割合を年齢別に当サイトで集計し、難しいと言われる理由を公的統計で確認しました。";
const URL = "/knowledge/career-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "キャリアチェンジとは（意味と「職種」の範囲）" },
  { id: "data", label: "職種を変えた転職者の割合（当サイト集計）" },
  { id: "professional", label: "ITエンジニアを含む専門的・技術的職業の出入り（30〜40代）" },
  { id: "difficult", label: "キャリアチェンジが難しいと言われる理由（公的統計で確認）" },
  { id: "howto", label: "30〜40代でキャリアチェンジを進めるときの考え方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "キャリアチェンジとはどういう意味ですか？",
    a: "転職や異動によって、これまでと異なる職種・仕事内容に移ることを指す言葉です。法令上の定義はなく、同じ職種のまま会社を変える転職と区別して使われることが多い言葉です。どこからを異なる職種とみなすかには幅があり、公的統計では総務省の日本標準職業分類（大分類12・中分類74・小分類329）が区分の目安になります。",
  },
  {
    q: "キャリアチェンジは本当に難しいのですか？",
    a: "公的統計では、職種を変える転職は少数派です。厚生労働省「令和7年雇用動向調査」から当サイトで集計すると、30〜49歳の転職入職者のうち職業大分類が変わった人は31.5％でした。また、専門的・技術的な仕事で転職者を採用した事業所の64.1％が「経験を活かし即戦力になるから」を採用理由に挙げています（令和7年転職者実態調査）。ただし、毎年一定数の人が職種を変えており、経験の重なりを示せるかどうかで難しさは変わります。",
  },
  {
    q: "SEからPMやITコンサルタントへの転職もキャリアチェンジですか？",
    a: "一般にはキャリアチェンジと呼ばれることが多い移動です。ただし、日本標準職業分類ではシステムコンサルタント、情報処理プロジェクトマネージャ、ソフトウェア作成者はいずれも中分類「情報処理・通信技術者」に含まれ、公的統計の大分類の集計では同じ職種の中の移動として扱われます。これまでの経験を活かしやすい、比較的距離の近い移動といえます。",
  },
  {
    q: "40代でもキャリアチェンジはできますか？",
    a: "可能です。当サイトの集計では、40〜44歳の転職入職者のうち職業大分類が変わった人は37.6％で、30〜40代の年齢階級の中で最も高い割合でした（令和7年雇用動向調査）。一方で、令和7年転職者実態調査では40〜44歳の転職者の賃金増減D.I.が+2.8と30代より小さく、条件面の調整が必要になる場合があります。社内での職種変更を先に経験するなど、移る先の職種での実績を作ってから転職する方法も検討してください。",
  },
  {
    q: "キャリアチェンジした人の年収はどう変わりますか？",
    a: "公的統計では、職種を変えたかどうか別の賃金の増減は公表されていません（2026年12月21日、転職者実態調査・雇用動向調査の公表表を当サイトで確認）。参考として、令和7年転職者実態調査で現在の職種が専門的・技術的な仕事の転職者は、賃金が増加した人が40.5％、減少した人が33.8％でした。個別の求人の条件は、応募先に確認することをおすすめします。",
  },
];

export default function CareerChangePage() {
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
          { name: "キャリアチェンジ" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">キャリアチェンジとは｜難しいと言われる理由と職種を変えた転職者の割合</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】キャリアチェンジとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>キャリアチェンジとは、転職や異動によってこれまでと異なる職種に移ることです。公的統計で見ると、転職者の多くは前職と同じ職種に就いており、職業の大きな区分（大分類）が変わった人は30〜40代の転職入職者で約32％でした。企業は専門職の中途採用で即戦力となる経験を重視する傾向があり、これが「難しい」と言われる主な理由と考えられます。ただし、職種を変える人も毎年一定数おり、不可能というわけではありません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省「令和7年雇用動向調査」から当サイトで集計すると、30〜49歳の転職入職者のうち、前職と現職で職業大分類が異なる人は31.5％（全年齢では34.4％）です</li>
              <li>・同調査で30〜49歳の現職が専門的・技術的職業の転職入職者のうち、前職が別の職業大分類だった人は16.7％で、ITエンジニアを含む専門職への移動は同じ分類の中からが中心です</li>
              <li>・「令和7年転職者実態調査」では、専門的・技術的な仕事で転職者を採用した事業所の64.1％が「経験を活かし即戦力になるから」を採用理由に挙げています</li>
              <li>・同調査で40〜44歳の転職者の賃金増減D.I.（増加した割合−減少した割合）は+2.8で、30代（+12.3〜+15.7）や45〜49歳（+11.4）より小さく、職種を変える場合は条件面の確認が欠かせません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            キャリアチェンジは、30〜40代のITエンジニアにとって、開発からPM・コンサルタント・社内SEへの移行、あるいはIT以外の職種への転身など、幅広い場面で使われる言葉です。本記事では、言葉の意味を整理したうえで、職種を変える転職が実際にどのくらいあるのかを公的統計で確認しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職種の移動は、厚生労働省「令和7年雇用動向調査」第19-1表（前職と現職の職業大分類の組み合わせ別の入職者数）と「令和7年転職者実態調査」第35表から当サイトで集計しました。職種の区分は総務省「日本標準職業分類」に基づきます。いずれも2026年12月21日に公式サイトで確認した値です。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "厚生労働省 令和7年雇用動向調査 第19-1表（e-Stat）",
            "厚生労働省 令和7年転職者実態調査（個人票 第16表・第24表・第35表、事業所調査 表4）",
            "総務省 日本標準職業分類（平成21年12月告示）",
            "職業大分類の移動割合・30〜49歳の合計は当サイト集計（2026年12月21日確認）",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">キャリアチェンジとは（意味と「職種」の範囲）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            キャリアチェンジは法令上の用語ではなく、一般に「これまでと異なる職種・仕事内容に移ること」を指します。同じ職種のまま会社だけを変える転職（キャリアアップ型の転職）と区別して使われることが多い言葉です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どこからを「異なる職種」とみなすかは、人によって幅があります。公的統計では、総務省の日本標準職業分類が職業を大分類（12）・中分類（74）・小分類（329）の三段階に分けており、本記事ではこの区分を目安にします。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">移動の範囲</th><th className="border border-slate-200 px-3 py-2 text-left">ITエンジニアの例（日本標準職業分類での位置）</th><th className="border border-slate-200 px-3 py-2 text-left">公的統計での扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">小分類の中での移動</td><td className="border border-slate-200 px-3 py-2">同じ「ソフトウェア作成者」のまま、言語や業界を変える</td><td className="border border-slate-200 px-3 py-2">職種の変更として集計されない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">中分類の中での移動</td><td className="border border-slate-200 px-3 py-2">ソフトウェア作成者 → 情報処理プロジェクトマネージャ／システムコンサルタント（いずれも中分類10 情報処理・通信技術者）</td><td className="border border-slate-200 px-3 py-2">大分類の集計では「同じ職種」に含まれる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大分類の中での移動</td><td className="border border-slate-200 px-3 py-2">情報処理・通信技術者 → 研究者、デザイナーなど（いずれも大分類B 専門的・技術的職業従事者）</td><td className="border border-slate-200 px-3 py-2">大分類の集計では「同じ職種」に含まれる</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">大分類をまたぐ移動</td><td className="border border-slate-200 px-3 py-2">専門的・技術的職業 → 事務、販売、管理的職業など</td><td className="border border-slate-200 px-3 py-2">本記事で「職種を変えた転職」として集計</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「日本標準職業分類（平成21年12月告示）」一般原則 第3項、分類項目名。例の割り当ては同分類の項目名をもとに当サイトが整理したもので、実際の職業の格付けは仕事の内容によって変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SEからPMやITコンサルタントへの移行は、多くの人がキャリアチェンジと呼びますが、統計上は同じ大分類の中の移動です。この記事の数値は大分類をまたぐ移動に限っているため、広い意味でのキャリアチェンジの割合はこれより大きくなります。SEからPMへの具体的な進め方は<Link href="/career/se-to-pm/" className="text-blue-600 hover:underline">SE→PM転職ガイド</Link>、コンサルタントへの移行は<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからITコンサルへの転職</Link>で解説しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種を変えた転職者の割合（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年雇用動向調査」第19-1表は、2025年の1年間の入職者のうち、入職前1年以内に雇用者として働いていた人（調査時在籍者）について、現職と前職の職業大分類の組み合わせ別の人数を公表しています。当サイトでは、11の職業大分類ごとに「現職と前職が同じ」人数を合計し、それ以外を「職業大分類が変わった人」として年齢別に割合を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢階級</th><th className="border border-slate-200 px-3 py-2 text-right">転職入職者</th><th className="border border-slate-200 px-3 py-2 text-right">前職と同じ職業大分類</th><th className="border border-slate-200 px-3 py-2 text-right">同じ割合</th><th className="border border-slate-200 px-3 py-2 text-right">職業大分類が変わった割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">20～24歳</td><td className="border border-slate-200 px-3 py-2 text-right">552.1千人</td><td className="border border-slate-200 px-3 py-2 text-right">308.0千人</td><td className="border border-slate-200 px-3 py-2 text-right">55.8％</td><td className="border border-slate-200 px-3 py-2 text-right">44.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">25～29歳</td><td className="border border-slate-200 px-3 py-2 text-right">648.6千人</td><td className="border border-slate-200 px-3 py-2 text-right">424.7千人</td><td className="border border-slate-200 px-3 py-2 text-right">65.5％</td><td className="border border-slate-200 px-3 py-2 text-right">34.5％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">30～34歳</td><td className="border border-slate-200 px-3 py-2 text-right">503.7千人</td><td className="border border-slate-200 px-3 py-2 text-right">351.3千人</td><td className="border border-slate-200 px-3 py-2 text-right">69.7％</td><td className="border border-slate-200 px-3 py-2 text-right">30.3％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">35～39歳</td><td className="border border-slate-200 px-3 py-2 text-right">362.3千人</td><td className="border border-slate-200 px-3 py-2 text-right">242.4千人</td><td className="border border-slate-200 px-3 py-2 text-right">66.9％</td><td className="border border-slate-200 px-3 py-2 text-right">33.1％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">40～44歳</td><td className="border border-slate-200 px-3 py-2 text-right">424.7千人</td><td className="border border-slate-200 px-3 py-2 text-right">265.1千人</td><td className="border border-slate-200 px-3 py-2 text-right">62.4％</td><td className="border border-slate-200 px-3 py-2 text-right">37.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">45～49歳</td><td className="border border-slate-200 px-3 py-2 text-right">418.0千人</td><td className="border border-slate-200 px-3 py-2 text-right">311.7千人</td><td className="border border-slate-200 px-3 py-2 text-right">74.6％</td><td className="border border-slate-200 px-3 py-2 text-right">25.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50～54歳</td><td className="border border-slate-200 px-3 py-2 text-right">382.9千人</td><td className="border border-slate-200 px-3 py-2 text-right">254.8千人</td><td className="border border-slate-200 px-3 py-2 text-right">66.5％</td><td className="border border-slate-200 px-3 py-2 text-right">33.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">55～59歳</td><td className="border border-slate-200 px-3 py-2 text-right">331.6千人</td><td className="border border-slate-200 px-3 py-2 text-right">228.4千人</td><td className="border border-slate-200 px-3 py-2 text-right">68.9％</td><td className="border border-slate-200 px-3 py-2 text-right">31.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">60～64歳</td><td className="border border-slate-200 px-3 py-2 text-right">400.9千人</td><td className="border border-slate-200 px-3 py-2 text-right">276.1千人</td><td className="border border-slate-200 px-3 py-2 text-right">68.9％</td><td className="border border-slate-200 px-3 py-2 text-right">31.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">65歳以上</td><td className="border border-slate-200 px-3 py-2 text-right">320.6千人</td><td className="border border-slate-200 px-3 py-2 text-right">196.7千人</td><td className="border border-slate-200 px-3 py-2 text-right">61.4％</td><td className="border border-slate-200 px-3 py-2 text-right">38.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全年齢</td><td className="border border-slate-200 px-3 py-2 text-right">4,475.9千人</td><td className="border border-slate-200 px-3 py-2 text-right">2,938.1千人</td><td className="border border-slate-200 px-3 py-2 text-right">65.6％</td><td className="border border-slate-200 px-3 py-2 text-right">34.4％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">30〜49歳（4区分の合計）</td><td className="border border-slate-200 px-3 py-2 text-right">1,708.7千人</td><td className="border border-slate-200 px-3 py-2 text-right">1,170.5千人</td><td className="border border-slate-200 px-3 py-2 text-right">68.5％</td><td className="border border-slate-200 px-3 py-2 text-right">31.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査」第19-1表（就業経験1年以内、男女計）。「前職と同じ職業大分類」は11の大分類ごとの該当セルの合計、割合と30〜49歳の合計は当サイトが算出しました。色付きの行が30〜40代です。標本調査のため、年齢階級別の値には誤差があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜49歳の転職入職者約171万人のうち、職業大分類が変わった人は31.5％で、約3人に1人の割合です。年齢階級別では40〜44歳が37.6％と30〜40代で最も高く、45〜49歳は25.4％と最も低くなっています。20〜24歳（44.2％）と比べると、30代以降は同じ職種での転職が中心になる傾向が見られます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">転職者実態調査でも同じ傾向です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            「令和7年転職者実態調査」第35表（全転職者を100とした構成比）で、前職と現職の職種が同じ人の割合を当サイトで合計すると53.3％でした。前職の職種が不明の7.5％を除いて計算し直すと57.6％で、職種が変わった人は約42％です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用動向調査（約34％）より高めですが、転職者実態調査は5人以上の事業所で、期間の定めのない又は1年以上の雇用期間で雇われた一般労働者（短時間労働者を除く）を対象としているなど、調査の範囲が異なります。どちらの調査でも「転職者の過半数は職業大分類が同じ」という結果は共通しています。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第35表 構成比2。同調査の転職者は、令和6年10月1日〜令和7年9月30日に雇用された一般労働者のうち、雇用される前の1年間に他企業での雇用経験がある方です（同調査の概要）。対角セルの合計と前職不明を除いた割合は当サイトが算出しました（元の値が小数第1位で丸められているため、目安です）。</p>
        </section>

        <section id="professional" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニアを含む専門的・技術的職業の出入り（30〜40代）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニア（情報処理・通信技術者）は、職業大分類では「専門的・技術的職業従事者」に含まれます。雇用動向調査の公表区分ではITエンジニアだけを取り出せないため、当サイトでは専門的・技術的職業全体について、30〜49歳の4つの年齢階級を合計して出入りを集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">前職・現職の職業大分類</th><th className="border border-slate-200 px-3 py-2 text-right">現職が専門的・技術的職業の人の前職（入ってきた人）</th><th className="border border-slate-200 px-3 py-2 text-right">前職が専門的・技術的職業の人の現職（出ていった人）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">管理的職業</td><td className="border border-slate-200 px-3 py-2 text-right">11.8千人（2.9％）</td><td className="border border-slate-200 px-3 py-2 text-right">10.9千人（2.7％）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">専門的・技術的職業</td><td className="border border-slate-200 px-3 py-2 text-right">340.1千人（83.3％）</td><td className="border border-slate-200 px-3 py-2 text-right">340.1千人（83.2％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事務</td><td className="border border-slate-200 px-3 py-2 text-right">13.7千人（3.4％）</td><td className="border border-slate-200 px-3 py-2 text-right">21.5千人（5.3％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">販売</td><td className="border border-slate-200 px-3 py-2 text-right">7.8千人（1.9％）</td><td className="border border-slate-200 px-3 py-2 text-right">2.0千人（0.5％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス職業</td><td className="border border-slate-200 px-3 py-2 text-right">22.6千人（5.5％）</td><td className="border border-slate-200 px-3 py-2 text-right">12.6千人（3.1％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保安職業</td><td className="border border-slate-200 px-3 py-2 text-right">0.3千人（0.1％）</td><td className="border border-slate-200 px-3 py-2 text-right">1.4千人（0.3％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">生産工程</td><td className="border border-slate-200 px-3 py-2 text-right">7.3千人（1.8％）</td><td className="border border-slate-200 px-3 py-2 text-right">8.1千人（2.0％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">輸送・機械運転</td><td className="border border-slate-200 px-3 py-2 text-right">1.3千人（0.3％）</td><td className="border border-slate-200 px-3 py-2 text-right">4.6千人（1.1％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">建設・採掘</td><td className="border border-slate-200 px-3 py-2 text-right">1.5千人（0.4％）</td><td className="border border-slate-200 px-3 py-2 text-right">2.3千人（0.6％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運搬・清掃・包装等</td><td className="border border-slate-200 px-3 py-2 text-right">1.2千人（0.3％）</td><td className="border border-slate-200 px-3 py-2 text-right">5.0千人（1.2％）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査」第19-1表（就業経験1年以内、男女計、30〜34歳・35〜39歳・40〜44歳・45〜49歳）。4区分の合計と構成比は当サイトが算出しました。両列とも1.0千人未満の職業は省略しています。合計は入ってきた人408.5千人、出ていった人408.7千人です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜40代で専門的・技術的職業に就いた転職入職者のうち、前職も専門的・技術的職業だった人は83.3％で、別の分類から移ってきた人は16.7％でした。別の分類からの移動では、サービス職業（22.6千人）、事務（13.7千人）、管理的職業（11.8千人）が多くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            反対に、専門的・技術的職業から別の分類に移った人は16.8％で、移り先は事務（21.5千人）、サービス職業（12.6千人）、管理的職業（10.9千人）の順でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢階級</th><th className="border border-slate-200 px-3 py-2 text-right">現職が専門的・技術的職業のうち前職が別分類</th><th className="border border-slate-200 px-3 py-2 text-right">前職が専門的・技術的職業のうち現職が別分類</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">30～34歳</td><td className="border border-slate-200 px-3 py-2 text-right">12.2％</td><td className="border border-slate-200 px-3 py-2 text-right">12.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35～39歳</td><td className="border border-slate-200 px-3 py-2 text-right">21.3％</td><td className="border border-slate-200 px-3 py-2 text-right">19.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40～44歳</td><td className="border border-slate-200 px-3 py-2 text-right">19.9％</td><td className="border border-slate-200 px-3 py-2 text-right">23.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45～49歳</td><td className="border border-slate-200 px-3 py-2 text-right">16.6％</td><td className="border border-slate-200 px-3 py-2 text-right">15.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同上。割合は当サイトが算出しました。年齢階級別の人数は数万〜十数万人規模の推計値で、標本誤差が大きいため目安としてご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門的・技術的職業は、外から入ってくる人も外へ出ていく人も2割前後以下で、同じ分類の中での転職が中心です。未経験からITエンジニアを目指す場合の入り口と学習の進め方は<Link href="/knowledge/inexperienced-30s/" className="text-blue-600 hover:underline">30代未経験からITエンジニアへの転職</Link>で詳しく扱っています。
          </p>
        </section>

        <section id="difficult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">キャリアチェンジが難しいと言われる理由（公的統計で確認）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前節のとおり、職種を変える転職は少数派です。その背景として、公的統計から次の2点が確認できます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">理由1：専門職の中途採用は「経験」と「専門知識」が重視されます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            「令和7年転職者実態調査」事業所調査で、専門的・技術的な仕事で転職者を採用した事業所に採用理由（3つまでの複数回答）を尋ねると、「経験を活かし即戦力になるから」が64.1％、「専門知識・能力があるから」が51.2％で上位2つでした。事業所規模1,000人以上では、それぞれ86.2％・86.1％と8割を超えています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、事務的な仕事、販売の仕事、サービスの仕事などでは「離職者の補充のため」が最も多い理由です。専門的・技術的な仕事の中途採用は、前職での経験をそのまま活かせる人を求める傾向が強く、未経験の職種に応募する場合は、これまでの経験のうち何が移る先で役立つかを具体的に示す必要があります。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査の概況」事業所調査 表4（該当する職種で転職者を採用した事業所＝100）。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">理由2：40代前半は転職後に賃金が増える人の割合が小さくなっています</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">賃金が増加</th><th className="border border-slate-200 px-3 py-2 text-right">変わらない</th><th className="border border-slate-200 px-3 py-2 text-right">賃金が減少</th><th className="border border-slate-200 px-3 py-2 text-right">増減D.I.（ポイント）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全転職者</td><td className="border border-slate-200 px-3 py-2 text-right">42.2％</td><td className="border border-slate-200 px-3 py-2 text-right">20.9％</td><td className="border border-slate-200 px-3 py-2 text-right">36.0％</td><td className="border border-slate-200 px-3 py-2 text-right">+6.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30～34歳</td><td className="border border-slate-200 px-3 py-2 text-right">43.9％</td><td className="border border-slate-200 px-3 py-2 text-right">23.6％</td><td className="border border-slate-200 px-3 py-2 text-right">31.6％</td><td className="border border-slate-200 px-3 py-2 text-right">+12.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35～39歳</td><td className="border border-slate-200 px-3 py-2 text-right">49.5％</td><td className="border border-slate-200 px-3 py-2 text-right">15.0％</td><td className="border border-slate-200 px-3 py-2 text-right">33.8％</td><td className="border border-slate-200 px-3 py-2 text-right">+15.7</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">40～44歳</td><td className="border border-slate-200 px-3 py-2 text-right">40.7％</td><td className="border border-slate-200 px-3 py-2 text-right">20.8％</td><td className="border border-slate-200 px-3 py-2 text-right">37.9％</td><td className="border border-slate-200 px-3 py-2 text-right">+2.8</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">45～49歳</td><td className="border border-slate-200 px-3 py-2 text-right">45.4％</td><td className="border border-slate-200 px-3 py-2 text-right">20.4％</td><td className="border border-slate-200 px-3 py-2 text-right">34.0％</td><td className="border border-slate-200 px-3 py-2 text-right">+11.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">現在の職種：専門的・技術的な仕事</td><td className="border border-slate-200 px-3 py-2 text-right">40.5％</td><td className="border border-slate-200 px-3 py-2 text-right">24.5％</td><td className="border border-slate-200 px-3 py-2 text-right">33.8％</td><td className="border border-slate-200 px-3 py-2 text-right">+6.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">現在の勤め先の産業：情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">55.4％</td><td className="border border-slate-200 px-3 py-2 text-right">15.1％</td><td className="border border-slate-200 px-3 py-2 text-right">29.5％</td><td className="border border-slate-200 px-3 py-2 text-right">+25.9</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第16表 構成比1。直前の勤め先と比べた現在の勤め先の1か月当たりの賃金総額の変化です。増減D.I.は「増加」の割合から「減少」の割合を引いた値で、同表に掲載されています。色付きの行は40〜44歳です。不明があるため、合計は100％になりません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職後に賃金が増えた人の割合から減った人の割合を引いた増減D.I.は、30〜34歳で+12.3、35〜39歳で+15.7でしたが、40〜44歳では+2.8に下がり、45〜49歳は+11.4でした。現職が専門的・技術的な仕事の人は+6.7、現在の勤め先が情報通信業の人は+25.9でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、転職者実態調査・雇用動向調査とも、賃金の増減を「職種を変えたか・変えなかったか」別に分けた表は公表されていません（2026年12月21日、当サイトで公表表を確認）。このため、キャリアチェンジをした人の賃金がどう変わったかを公的統計で直接示すことはできません。職種を変える場合は、経験の浅い職種として評価される可能性を考慮し、条件面を事前に確かめておくことをおすすめします。年収の変化全般は<Link href="/knowledge/salary-change/" className="text-blue-600 hover:underline">転職で年収は上がるか</Link>で解説しています。
          </p>
        </section>

        <section id="howto" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30〜40代でキャリアチェンジを進めるときの考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの統計を踏まえ、当サイトでは、30〜40代のITエンジニアがキャリアチェンジを検討する際に次の順序で考えることをおすすめしています。以下は統計から当サイトが整理した目安であり、すべての方に当てはまるものではありません。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>移動の距離を確かめる</strong>：目指す職種が、日本標準職業分類で同じ中分類（例：ソフトウェア作成者→情報処理プロジェクトマネージャ）か、大分類をまたぐ移動（例：エンジニア→事務・営業）かを確認します。距離が近いほど、これまでの経験を評価されやすくなります</li>
            <li><strong>経験の重なりを言葉にする</strong>：専門職の中途採用では即戦力となる経験が重視されるため、現職で担ってきた業務のうち、移る先の職種と重なる部分（要件定義、顧客折衝、チームの取りまとめなど）を職務経歴書で具体的に示します</li>
            <li><strong>社内での移動も選択肢に入れる</strong>：現在の勤め先で職種を変えてから転職すると、新しい職種での経験を持った状態で応募できます</li>
            <li><strong>条件の変化を見込んでおく</strong>：40代前半は転職後に賃金が増える人の割合が30代より小さい傾向があるため、収入の下限と、新しい職種で評価が上がるまでの期間を事前に考えておきます</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">転職者の約6割は特別な準備をせずに転職しています</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">転職準備活動を行った</th><th className="border border-slate-200 px-3 py-2 text-right">何らかの教育・研修を受けた</th><th className="border border-slate-200 px-3 py-2 text-right">産業・職業に関する情報等の収集</th><th className="border border-slate-200 px-3 py-2 text-right">特に何もしていない</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全転職者</td><td className="border border-slate-200 px-3 py-2 text-right">33.6％</td><td className="border border-slate-200 px-3 py-2 text-right">15.1％</td><td className="border border-slate-200 px-3 py-2 text-right">11.3％</td><td className="border border-slate-200 px-3 py-2 text-right">62.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30～34歳</td><td className="border border-slate-200 px-3 py-2 text-right">38.2％</td><td className="border border-slate-200 px-3 py-2 text-right">16.2％</td><td className="border border-slate-200 px-3 py-2 text-right">12.6％</td><td className="border border-slate-200 px-3 py-2 text-right">58.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35～39歳</td><td className="border border-slate-200 px-3 py-2 text-right">36.6％</td><td className="border border-slate-200 px-3 py-2 text-right">17.1％</td><td className="border border-slate-200 px-3 py-2 text-right">14.7％</td><td className="border border-slate-200 px-3 py-2 text-right">60.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40～44歳</td><td className="border border-slate-200 px-3 py-2 text-right">40.9％</td><td className="border border-slate-200 px-3 py-2 text-right">19.7％</td><td className="border border-slate-200 px-3 py-2 text-right">16.0％</td><td className="border border-slate-200 px-3 py-2 text-right">57.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45～49歳</td><td className="border border-slate-200 px-3 py-2 text-right">25.5％</td><td className="border border-slate-200 px-3 py-2 text-right">12.6％</td><td className="border border-slate-200 px-3 py-2 text-right">8.6％</td><td className="border border-slate-200 px-3 py-2 text-right">72.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直前の職種：専門的・技術的な仕事</td><td className="border border-slate-200 px-3 py-2 text-right">36.5％</td><td className="border border-slate-200 px-3 py-2 text-right">13.4％</td><td className="border border-slate-200 px-3 py-2 text-right">15.4％</td><td className="border border-slate-200 px-3 py-2 text-right">60.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第24表 構成比1（転職準備活動の内容は複数回答）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職者実態調査では、転職に当たって何らかの準備活動を行った人は全体で33.6％、40〜44歳では40.9％でした。前職が専門的・技術的な仕事だった人では36.5％で、内容は「産業・職業に関する情報等の収集」15.4％、「何らかの教育・研修を受けた」13.4％などです。この調査は職種を変えた人に限った集計ではありませんが、職種を変える場合は、同じ職種での転職以上に、移る先の仕事の情報収集や学び直しが必要になると考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学び直しの費用を抑える公的な支援（教育訓練給付や経済産業省のリスキリング支援事業）は<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリングで職種転換するには</Link>、長期的な方向性の決め方は<Link href="/knowledge/career-plan/" className="text-blue-600 hover:underline">エンジニアのキャリアプラン</Link>、40代以降の選択肢は<Link href="/knowledge/second-career/" className="text-blue-600 hover:underline">エンジニアのセカンドキャリア</Link>、職種別の移行ガイドは<Link href="/career/" className="text-blue-600 hover:underline">キャリアパス別エンジニア転職ガイド一覧</Link>にまとめています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月21日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Stat 厚生労働省「令和7年 雇用動向調査」第19-1表（職業（大分類）、性、年齢階級、前職職業（大分類）別 入職者数。就業経験1年以内で調査時在籍者・前職雇用者）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040490135&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040490135&fileKind=4</a></li>
            <li>厚生労働省「令和7年 雇用動向調査結果の概要」（掲載ページ）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/index.html</a></li>
            <li>e-Stat 厚生労働省「令和7年 転職者実態調査（個人票）」第35表（直前の勤め先と現在の勤め先の職種間の移動状況）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505245&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505245&fileKind=4</a></li>
            <li>e-Stat 厚生労働省「令和7年 転職者実態調査（個人票）」第16表（直前の勤め先と比較した1か月当たりの賃金総額の変化別転職者割合及び増減D.I.）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505226&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505226&fileKind=4</a></li>
            <li>e-Stat 厚生労働省「令和7年 転職者実態調査（個人票）」第24表（転職準備活動の有無・内容別転職者割合）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505234&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505234&fileKind=4</a></li>
            <li>厚生労働省「令和7年 転職者実態調査の概況」事業所調査 表4（職種、事業所規模、転職者を採用した理由別事業所割合）：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-1-02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-1-02.pdf</a></li>
            <li>厚生労働省「令和7年 転職者実態調査の概況」調査の概要：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf</a></li>
            <li>厚生労働省「令和7年 転職者実態調査の概況」（掲載ページ）：<a href="https://www.mhlw.go.jp/toukei/list/6-18c-r07.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/6-18c-r07.html</a></li>
            <li>総務省「日本標準職業分類（平成21年12月告示）一般原則」（第3項 分類表の構成）：<a href="https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/gen_h21.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/gen_h21.htm</a></li>
            <li>総務省「日本標準職業分類（平成21年12月告示）分類項目名」（中分類10 情報処理・通信技術者）：<a href="https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/kou_h21.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/kou_h21.htm</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "リスキリングで職種転換するには", href: "/knowledge/reskilling/" },
              { name: "エンジニアのセカンドキャリア", href: "/knowledge/second-career/" },
              { name: "30代未経験からITエンジニアへの転職", href: "/knowledge/inexperienced-30s/" },
              { name: "エンジニアのキャリアプラン", href: "/knowledge/career-plan/" },
              { name: "SE→PM転職ガイド", href: "/career/se-to-pm/" },
              { name: "エンジニアからITコンサルへの転職", href: "/career/engineer-to-consultant/" },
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
