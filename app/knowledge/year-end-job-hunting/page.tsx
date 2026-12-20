import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年末年始の転職活動｜12月・1月の求人数を月別統計で比較、休み中に進めることと休業期間【2026年】";
const DESCRIPTION =
  "年末年始の転職活動は止める必要はありません。厚生労働省の統計で12月・1月の新規求人数を月別に指数化し、ITエンジニアの求人・求職の動き、冬の賞与、行政機関の休業期間を当サイトで整理しました。";
const URL = "/knowledge/year-end-job-hunting/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "index", label: "12月・1月の求人は少ないのか（月別指数・当サイト算出）" },
  { id: "actual", label: "直近の12月・1月の実数" },
  { id: "holiday", label: "年末年始の休業期間（行政機関と企業）" },
  { id: "bonus", label: "冬の賞与と退職時期の考え方" },
  { id: "todo", label: "年末年始の休み中に進めることと年明けの動き方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年末年始に応募しても大丈夫ですか？",
    a: "応募自体は問題ありません。ただし企業の年末年始休業中は書類選考や連絡が止まることが多く、返信は休業明けになるのが一般的です。休業期間は企業ごとに異なるため、各社の告知で確認してください。",
  },
  {
    q: "12月は求人が少ないのですか？",
    a: "厚生労働省の一般職業紹介状況から当サイトで算出すると、12月の新規求人数は年平均を100として職業計95.2、情報処理・通信技術者97.8で、やや少ない水準です。一方で求職者も減り、情報処理・通信技術者の新規求職申込は82.4と12か月で最も低くなっています。",
  },
  {
    q: "ハローワークは年末年始いつ休みですか？",
    a: "行政機関の休日に関する法律により、12月29日から1月3日までは行政機関の休日です。2026年度は12月29日（火）から1月3日（日）までが休みで、1月4日（月）から再開する見込みです。個別の窓口の開庁日は、各ハローワークの案内で確認してください。",
  },
  {
    q: "冬のボーナスをもらってから退職したほうがよいですか？",
    a: "賞与の支給条件は会社ごとに就業規則などで決まっているため、まず支給日と在籍要件を確認してください。毎月勤労統計（2025年）では情報通信業の12月の特別給与は1人平均650,107円で、年間で最も多い月です。受け取りを優先するかは、入社時期や選考状況とあわせて判断するのが目安です。",
  },
  {
    q: "年明けはいつから動けばよいですか？",
    a: "職業計の新規求人数は1月に年平均を上回る傾向があり、情報処理・通信技術者の求人も直近3年は12月から1月にかけて増えています。休み中に書類を整え、休業明けの最初の平日から応募や日程調整を始められるようにしておくと動きやすくなります。",
  },
];

export default function YearEndJobHuntingPage() {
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
          { name: "年末年始の転職活動" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年末年始の転職活動｜12月・1月の求人数と休み中に進めること</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年末年始に転職活動を進めるべきか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>年末年始も転職活動は進められます。厚生労働省の統計を当サイトで指数化すると、12月の新規求人数は年平均を100として職業計95.2・情報処理・通信技術者97.8とやや少ないものの、同じ12月は新規の求職申込も少なくなります。休み中は書類の準備と応募先の比較を進め、年明けの選考再開に合わせて応募・面接を入れる進め方が目安です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・一般職業紹介状況（2023〜2025年、パートタイムを除く常用）から当サイトで算出した12月の新規求人数指数は、職業計95.2、情報処理・通信技術者97.8です。1月は職業計105.7、情報処理・通信技術者99.4です</li>
              <li>・情報処理・通信技術者の新規求職申込件数の指数は12月が82.4で、12か月の中で最も低くなっています。求人の減り方より求職者の減り方が大きい月です</li>
              <li>・毎月勤労統計（2025年）では、情報通信業の一般労働者の12月の特別給与（主に賞与）は650,107円で、年間で最も多い月です。退職日を決める前に支給日と支給条件を確認することをおすすめします</li>
              <li>・行政機関の休日に関する法律により、12月29日〜1月3日は行政機関の休日です。2026年度はハローワークなどの窓口が12月29日（火）〜1月3日（日）に休みとなり、1月4日（月）から再開する目安です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            年末年始は企業の休業や繁忙期が重なり、転職活動を一時的に止めるべきか迷う方も多い時期です。本記事では、30〜40代のITエンジニアの転職を想定し、12月・1月の求人と求職の動きを公的統計で確かめたうえで、休み中に進めておくことと、年明けの動き方を整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月別の動きは、厚生労働省「一般職業紹介状況」の長期時系列表と「毎月勤労統計調査」の実数データをもとに当サイトで算出しました。休業期間は、e-Gov 法令API v2 で2026年12月21日時点の条文を確認しています。何月に転職するのがよいかの全体像は<Link href="/knowledge/best-timing/" className="text-blue-600 hover:underline">エンジニア転職のベストな時期</Link>で解説しているため、本記事では年末年始に絞って説明します。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "厚生労働省「一般職業紹介状況」長期時系列表 第21表（2023年〜2025年、パートタイムを除く常用）",
            "厚生労働省「毎月勤労統計調査」実数・指数累積データ（2023年〜2025年）",
            "e-Gov 法令API v2「行政機関の休日に関する法律」（2026年12月21日時点）",
            "月別指数・離職率は当サイトによる算出",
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

        <section id="index" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">12月・1月の求人は少ないのか（月別指数・当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「一般職業紹介状況」第21表から、2023年〜2025年の新規求人数（パートタイムを除く常用）を月別に取り出し、各年の12か月平均を100とした指数に換算したうえで3年分を平均しました。年による求人の増減の影響を除き、季節ごとの動きだけを比べるための当サイト独自の算出です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月</th><th className="border border-slate-200 px-3 py-2 text-right">新規求人数 職業計</th><th className="border border-slate-200 px-3 py-2 text-right">新規求人数 情報処理・通信技術者</th><th className="border border-slate-200 px-3 py-2 text-right">新規求職申込 情報処理・通信技術者</th><th className="border border-slate-200 px-3 py-2 text-right">参考：情報通信業の月間離職率</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1月</td><td className="border border-slate-200 px-3 py-2 text-right">105.7</td><td className="border border-slate-200 px-3 py-2 text-right">99.4</td><td className="border border-slate-200 px-3 py-2 text-right">102.7</td><td className="border border-slate-200 px-3 py-2 text-right">1.43％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2月</td><td className="border border-slate-200 px-3 py-2 text-right">102.1</td><td className="border border-slate-200 px-3 py-2 text-right">99.6</td><td className="border border-slate-200 px-3 py-2 text-right">93.7</td><td className="border border-slate-200 px-3 py-2 text-right">1.17％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3月</td><td className="border border-slate-200 px-3 py-2 text-right">99.9</td><td className="border border-slate-200 px-3 py-2 text-right">102.5</td><td className="border border-slate-200 px-3 py-2 text-right">102.0</td><td className="border border-slate-200 px-3 py-2 text-right">1.43％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4月</td><td className="border border-slate-200 px-3 py-2 text-right">100.6</td><td className="border border-slate-200 px-3 py-2 text-right">101.7</td><td className="border border-slate-200 px-3 py-2 text-right">126.0</td><td className="border border-slate-200 px-3 py-2 text-right">2.98％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5月</td><td className="border border-slate-200 px-3 py-2 text-right">98.9</td><td className="border border-slate-200 px-3 py-2 text-right">98.1</td><td className="border border-slate-200 px-3 py-2 text-right">102.3</td><td className="border border-slate-200 px-3 py-2 text-right">1.33％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6月</td><td className="border border-slate-200 px-3 py-2 text-right">98.8</td><td className="border border-slate-200 px-3 py-2 text-right">100.5</td><td className="border border-slate-200 px-3 py-2 text-right">95.3</td><td className="border border-slate-200 px-3 py-2 text-right">1.20％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7月</td><td className="border border-slate-200 px-3 py-2 text-right">101.8</td><td className="border border-slate-200 px-3 py-2 text-right">104.0</td><td className="border border-slate-200 px-3 py-2 text-right">105.1</td><td className="border border-slate-200 px-3 py-2 text-right">2.05％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8月</td><td className="border border-slate-200 px-3 py-2 text-right">97.0</td><td className="border border-slate-200 px-3 py-2 text-right">96.9</td><td className="border border-slate-200 px-3 py-2 text-right">95.6</td><td className="border border-slate-200 px-3 py-2 text-right">1.19％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">9月</td><td className="border border-slate-200 px-3 py-2 text-right">98.9</td><td className="border border-slate-200 px-3 py-2 text-right">95.9</td><td className="border border-slate-200 px-3 py-2 text-right">95.1</td><td className="border border-slate-200 px-3 py-2 text-right">1.07％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10月</td><td className="border border-slate-200 px-3 py-2 text-right">106.7</td><td className="border border-slate-200 px-3 py-2 text-right">106.8</td><td className="border border-slate-200 px-3 py-2 text-right">111.1</td><td className="border border-slate-200 px-3 py-2 text-right">1.55％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">11月</td><td className="border border-slate-200 px-3 py-2 text-right">94.4</td><td className="border border-slate-200 px-3 py-2 text-right">96.8</td><td className="border border-slate-200 px-3 py-2 text-right">88.7</td><td className="border border-slate-200 px-3 py-2 text-right">0.98％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">12月</td><td className="border border-slate-200 px-3 py-2 text-right">95.2</td><td className="border border-slate-200 px-3 py-2 text-right">97.8</td><td className="border border-slate-200 px-3 py-2 text-right">82.4</td><td className="border border-slate-200 px-3 py-2 text-right">0.92％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「一般職業紹介状況」長期時系列表 第21表（表21-8 新規求人、表21-10 新規求職、パートタイムを除く常用、2023年1月〜2025年12月）。指数は各年の月平均=100として当サイトが算出し、3年分を単純平均した値です。月間離職率は毎月勤労統計調査（情報通信業・一般労働者・事業所規模5人以上）の減少労働者数を前月末労働者数で割った3年平均で、当サイト算出です。色付きの行は12月と1月です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業計では、12月の新規求人数は95.2で、11月（94.4）に次いで低い水準です。1月は105.7まで戻り、10月（106.7）に次ぐ高さになります。年末にいったん減り、年明けに増える動きは、3年とも共通して見られました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報処理・通信技術者の求人は季節による振れが小さく、12月は97.8、1月は99.4と、いずれも年平均との差は3％以内です。最も多いのは10月（106.8）、少ないのは9月（95.9）でした。ITエンジニア向けの求人に関しては、「年末だから求人が大きく減る」とまではいえない目安です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">求職者も12月に減ります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ統計で情報処理・通信技術者の新規求職申込件数を指数化すると、12月は82.4で12か月の中で最も低く、4月（126.0）の約3分の2の水準です。求人の減り方（97.8）より求職者の減り方が大きいため、12月は応募者が比較的少ない時期と読むこともできます。ただし、選考の進み具合は企業の休業日程によって変わる点に注意が必要です。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">この統計はハローワークで受け付けた求人・求職のみを集計したもので、民間の転職サイトや転職エージェント経由の求人は含みません。IT職種の求人全体の動きと一致するとは限らないため、傾向をつかむための目安としてご覧ください。</p>
        </section>

        <section id="actual" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">直近の12月・1月の実数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            指数の元になった実数を、12月と翌年1月で並べました。直近では、2025年12月の情報処理・通信技術者の新規求人数は16,060人で、2026年1月は17,854人と約11.2％増えています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年月</th><th className="border border-slate-200 px-3 py-2 text-right">新規求人数 職業計</th><th className="border border-slate-200 px-3 py-2 text-right">新規求人数 情報処理・通信技術者</th><th className="border border-slate-200 px-3 py-2 text-right">新規求職申込 情報処理・通信技術者</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2023年12月</td><td className="border border-slate-200 px-3 py-2 text-right">472,240人</td><td className="border border-slate-200 px-3 py-2 text-right">16,844人</td><td className="border border-slate-200 px-3 py-2 text-right">3,846件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024年1月</td><td className="border border-slate-200 px-3 py-2 text-right">502,475人</td><td className="border border-slate-200 px-3 py-2 text-right">17,176人</td><td className="border border-slate-200 px-3 py-2 text-right">5,005件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024年12月</td><td className="border border-slate-200 px-3 py-2 text-right">451,315人</td><td className="border border-slate-200 px-3 py-2 text-right">17,705人</td><td className="border border-slate-200 px-3 py-2 text-right">3,915件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025年1月</td><td className="border border-slate-200 px-3 py-2 text-right">502,337人</td><td className="border border-slate-200 px-3 py-2 text-right">18,462人</td><td className="border border-slate-200 px-3 py-2 text-right">4,845件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025年12月</td><td className="border border-slate-200 px-3 py-2 text-right">443,318人</td><td className="border border-slate-200 px-3 py-2 text-right">16,060人</td><td className="border border-slate-200 px-3 py-2 text-right">4,095件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2026年1月</td><td className="border border-slate-200 px-3 py-2 text-right">482,177人</td><td className="border border-slate-200 px-3 py-2 text-right">17,854人</td><td className="border border-slate-200 px-3 py-2 text-right">5,317件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「一般職業紹介状況」長期時系列表 第21表（表21-8・表21-10、パートタイムを除く常用）。2026年分は2026年12月1日公表の時点の値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報処理・通信技術者の求人は、2023年12月→2024年1月が16,844人→17,176人、2024年12月→2025年1月が17,705人→18,462人と、3回とも年明けに増えています。年明けに出る求人を見逃さないよう、12月のうちに応募書類を整えておくと動きやすくなります。
          </p>
        </section>

        <section id="holiday" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年末年始の休業期間（行政機関と企業）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            行政機関の休日に関する法律第1条第1項は、日曜日・土曜日、国民の祝日に関する法律に規定する休日に加えて、第3号で「十二月二十九日から翌年の一月三日までの日」を行政機関の休日と定めています（e-Gov 法令API v2、2026年12月21日時点の条文）。ハローワークなどの国の窓口はこの日程で休みになるのが原則です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">日付（2026年度）</th><th className="border border-slate-200 px-3 py-2 text-left">曜日</th><th className="border border-slate-200 px-3 py-2 text-left">行政機関の扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">12月26日・27日</td><td className="border border-slate-200 px-3 py-2">土・日</td><td className="border border-slate-200 px-3 py-2">休日（土曜日・日曜日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12月28日</td><td className="border border-slate-200 px-3 py-2">月</td><td className="border border-slate-200 px-3 py-2">執務日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">12月29日〜1月3日</td><td className="border border-slate-200 px-3 py-2">火〜日</td><td className="border border-slate-200 px-3 py-2">休日（第1条第1項第3号ほか）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1月4日</td><td className="border border-slate-200 px-3 py-2">月</td><td className="border border-slate-200 px-3 py-2">執務日（年明けの再開日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1月11日</td><td className="border border-slate-200 px-3 py-2">月</td><td className="border border-slate-200 px-3 py-2">休日（成人の日）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">曜日は当サイトで暦から確認しました。成人の日は国民の祝日に関する法律で1月の第2月曜日と定められています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            民間企業や転職エージェントの年末年始休業は法律で決まっておらず、会社ごとに異なります。応募先や利用中のエージェントの休業日程は、各社の告知や担当者に直接確認してください。休業前後は面接の日程調整や結果連絡が止まりやすいため、12月中旬までに日程が決まっていない選考は、年明けの第1週以降に進むものと考えておくと予定を立てやすくなります。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">冬の賞与と退職時期の考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年末年始の転職では、12月に支給される冬の賞与との兼ね合いを考える方も多いはずです。毎月勤労統計調査（2025年、一般労働者・事業所規模5人以上）で特別に支払われた給与（主に賞与）を月別に見ると、12月が年間で最も多くなっています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">6月</th><th className="border border-slate-200 px-3 py-2 text-right">7月</th><th className="border border-slate-200 px-3 py-2 text-right">12月</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">572,092円</td><td className="border border-slate-200 px-3 py-2 text-right">127,385円</td><td className="border border-slate-200 px-3 py-2 text-right">650,107円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">調査産業計</td><td className="border border-slate-200 px-3 py-2 text-right">320,611円</td><td className="border border-slate-200 px-3 py-2 text-right">181,448円</td><td className="border border-slate-200 px-3 py-2 text-right">488,268円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「毎月勤労統計調査 全国調査」実数・指数累積データ（2025年、一般労働者、事業所規模5人以上の特別給与）。1人あたりの平均額で、賞与のない人も含む平均です。個々の会社の賞与額を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月別の離職率（前掲の表の右列）を見ると、情報通信業の12月は0.92％で、11月（0.98％）とともに低く、4月（2.98％）・7月（2.05％）が高くなっています。7月の高さは夏の賞与支給後の退職、4月は年度替わりの退職が重なっているものと考えられますが、統計からは理由までは分かりません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の支給条件（支給日に在籍していること、算定期間など）は会社の就業規則や賃金規程で決まります。退職日を決める前に、支給日と支給条件を必ず確認してください。賞与と退職時期の詳しい考え方は<Link href="/knowledge/bonus-timing/" className="text-blue-600 hover:underline">ボーナスと転職のタイミング</Link>、退職予定を伝えた後の減額の扱いは<Link href="/knowledge/bonus-reduction-resignation/" className="text-blue-600 hover:underline">退職予定者の賞与減額</Link>で解説しています。
          </p>
        </section>

        <section id="todo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年末年始の休み中に進めることと年明けの動き方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年末年始は企業側の選考が止まりやすい一方で、応募する側にとってはまとまった時間を確保しやすい時期です。当サイトでは、休み中に次のような準備を進めておくことをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>職務経歴書の更新：今年担当した案件、使った技術、規模（人数・期間）、自分の役割を書き足します</li>
            <li>応募先の比較：求人票の業務内容・就業場所の変更の範囲・賃金・労働時間を並べて比較します（<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>）</li>
            <li>年明けの日程の確保：1月4日以降の平日に、面接やカジュアル面談に使える時間帯を決めておきます</li>
            <li>退職時期の見通し：冬の賞与の支給条件と、退職を伝えてから引き継ぎにかかる期間を確認します（<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の進め方</Link>）</li>
            <li>年内に退職する場合の書類：年末調整の扱いや源泉徴収票の受け取りを確認します（<Link href="/knowledge/withholding-slip-after-resignation/" className="text-blue-600 hover:underline">退職後の源泉徴収票</Link>）</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">年明けの動き方の目安</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            前掲の統計では、職業計の新規求人数は1月に年平均を上回り、情報処理・通信技術者の求人も直近3年は12月から1月にかけて増えています。休み中に書類を整え、年明けの再開直後から応募・面接を入れられる状態にしておくと、増えた求人に早く応募できます。在職中の方は、年度末の繁忙期と選考が重なる場合があるため、面接日程に余裕を持たせておくことをおすすめします。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">上記は統計の傾向と一般的な手順にもとづく目安です。選考の進み方は企業ごとに異なります。</p>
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
            <li>e-Stat 厚生労働省「一般職業紹介状況」長期時系列表 第21表 職業別労働市場関係指標（実数）（表21-8 新規求人・表21-10 新規求職、パートタイムを除く常用）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040533678&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040533678&fileKind=0</a></li>
            <li>e-Stat 厚生労働省「一般職業紹介状況（職業安定業務統計）」長期時系列表（掲載ページ）：<a href="https://www.e-stat.go.jp/stat-search/files?page=1&layout=datalist&toukei=00450222&tstat=000001020327&cycle=1&tclass1=000001251121&tclass2val=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?page=1&layout=datalist&toukei=00450222&tstat=000001020327&cycle=1&tclass1=000001251121&tclass2val=0</a></li>
            <li>e-Stat 厚生労働省「毎月勤労統計調査 全国調査」実数・指数累積データ 実数（CSV、2026年9月分まで）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032189776&fileKind=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032189776&fileKind=1</a></li>
            <li>e-Stat 厚生労働省「毎月勤労統計調査 全国調査」実数・指数累積データ（掲載ページ）：<a href="https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00450071&tstat=000001011791&cycle=0&tclass1=000001035519&tclass2=000001144508&layout=datalist&tclass3val=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00450071&tstat=000001011791&cycle=0&tclass1=000001035519&tclass2=000001144508&layout=datalist&tclass3val=0</a></li>
            <li>e-Gov 法令API v2「行政機関の休日に関する法律」（第1条、2026年12月21日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/363AC0000000091?asof=2026-12-21" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/363AC0000000091?asof=2026-12-21</a></li>
            <li>e-Gov 法令検索「行政機関の休日に関する法律」：<a href="https://laws.e-gov.go.jp/law/363AC0000000091" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/363AC0000000091</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニア転職は何月がベスト？", href: "/knowledge/best-timing/" },
              { name: "ボーナスと転職のタイミング", href: "/knowledge/bonus-timing/" },
              { name: "退職予定者の賞与減額", href: "/knowledge/bonus-reduction-resignation/" },
              { name: "円満退職の進め方", href: "/knowledge/smooth-resignation/" },
              { name: "退職後の源泉徴収票", href: "/knowledge/withholding-slip-after-resignation/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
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
