import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "残業45時間は違法か｜36協定の上限・1日あたりの時間・残業代の試算を労働基準法と統計で確認【2026年】";
const DESCRIPTION =
  "月45時間の残業は36協定の原則の上限で、それ自体は違法ではありません。超えられるのは特別条項がある場合の年6か月までです。条文、1日あたりの換算表、月給別の残業代の試算、情報通信業の平均残業時間との比較を掲載しています。";
const URL = "/knowledge/overtime-45-hours/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "月45時間の根拠となる条文（労働基準法第32条・第36条）" },
  { id: "special", label: "特別条項で45時間を超える場合の上限" },
  { id: "per-day", label: "月45時間は1日あたり何時間か（営業日数別の換算表）" },
  { id: "pay", label: "月の残業時間別の残業代の試算（当サイト作成）" },
  { id: "stats", label: "情報通信業の平均残業時間との比較（毎月勤労統計調査）" },
  { id: "health", label: "健康面の目安（脳・心臓疾患の労災認定基準）" },
  { id: "penalty", label: "上限を超えた場合の罰則と、上限規制の対象外となる業務" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "月45時間の残業は違法ですか？",
    a: "36協定（時間外・休日労働に関する協定）を締結して労働基準監督署に届け出ており、その協定の範囲内であれば、月45時間の時間外労働は違法ではありません。労働基準法第36条第4項は、36協定で定める時間外労働の限度時間を1か月45時間・1年360時間としています。36協定がない場合は、1日8時間・週40時間（同法第32条）を超える労働そのものが違法となります。",
  },
  {
    q: "毎月45時間の残業を続けても問題ありませんか？",
    a: "毎月45時間を12か月続けると年540時間となり、原則の上限である年360時間を超えます。年360時間を12か月で均等に割ると月30時間です。年360時間を超えるには、臨時的な特別の事情がある場合に限って締結できる特別条項付きの36協定が必要です。",
  },
  {
    q: "月45時間の残業は1日あたり何時間ですか？",
    a: "当サイトの計算では、月の出勤日が20日の場合は1日2時間15分、21日の場合は約2時間9分、22日の場合は約2時間3分です（45時間÷出勤日数）。始業9時・休憩1時間・所定労働時間8時間の職場であれば、終業はおおむね20時台前半になります。",
  },
  {
    q: "休日出勤の時間は45時間に含まれますか？",
    a: "月45時間・年360時間の限度時間は時間外労働の上限で、法定休日の労働は含みません。ただし、時間外労働と休日労働の合計は、特別条項の有無にかかわらず、月100時間未満、2〜6か月平均80時間以内にする必要があります（労働基準法第36条第6項）。",
  },
  {
    q: "月45時間の残業代はいくらになりますか？",
    a: "1時間当たりの賃金×1.25×45時間で計算します。当サイトの試算では、割増賃金の基礎となる月給40万円・月平均所定労働時間160時間と仮定した場合、1時間当たり2,500円となり、月45時間の残業代は140,625円です。月60時間を超えた部分は割増率が50％以上になります（労働基準法第37条第1項）。",
  },
  {
    q: "IT業界の平均的な残業時間はどのくらいですか？",
    a: "毎月勤労統計調査（2025年分確報、事業所規模5人以上）では、情報通信業の一般労働者の所定外労働時間は月16.5時間でした。月45時間はこの平均の約2.7倍です。統計上の平均値であり、個々の企業や職種の残業時間を示すものではありません。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：月45時間を出勤日数別に1日あたりへ換算（45時間÷出勤日数、分は四捨五入）
const perDayRows: { days: string; perDay: string; end: string }[] = [
  { days: "20日", perDay: "2.25時間（2時間15分）", end: "20時15分ごろ" },
  { days: "21日", perDay: "約2.14時間（約2時間9分）", end: "20時9分ごろ" },
  { days: "22日", perDay: "約2.05時間（約2時間3分）", end: "20時3分ごろ" },
  { days: "18.8日（情報通信業の一般労働者の平均出勤日数）", perDay: "約2.39時間（約2時間24分）", end: "20時24分ごろ" },
];

// 当サイト作成：月の時間外労働の時間別の残業代の試算
// 1時間当たりの賃金 = 月給 ÷ 月平均所定労働時間（160時間と仮定）
// 残業代 = 1時間当たりの賃金 × 1.25 × 60時間までの時間 ＋ 1時間当たりの賃金 × 1.5 × 60時間を超えた時間（1円未満四捨五入）
const payRows: { hours: string; m30: string; m40: string; m50: string; note: string }[] = [
  { hours: "20時間", m30: "46,875円", m40: "62,500円", m50: "78,125円", note: "すべて25％割増" },
  { hours: "30時間", m30: "70,313円", m40: "93,750円", m50: "117,188円", note: "年360時間を12か月で割った月平均" },
  { hours: "45時間", m30: "105,469円", m40: "140,625円", m50: "175,781円", note: "限度時間（原則の上限）" },
  { hours: "60時間", m30: "140,625円", m40: "187,500円", m50: "234,375円", note: "ここまで25％割増" },
  { hours: "80時間", m30: "196,875円", m40: "262,500円", m50: "328,125円", note: "60時間を超えた20時間は50％割増。特別条項が必要" },
];

// 毎月勤労統計調査 2025（令和7）年分結果確報 第2表（事業所規模5人以上、一般労働者）、2026年12月11日確認
const statsRows: { item: string; it: string; all: string }[] = [
  { item: "所定外労働時間（月）", it: "16.5時間", all: "13.2時間" },
  { item: "総実労働時間（月）", it: "160.5時間", all: "160.5時間" },
  { item: "出勤日数（月）", it: "18.8日", all: "19.2日" },
  { item: "所定外労働時間を12倍した年間の目安（当サイト計算）", it: "198時間", all: "158.4時間" },
  { item: "月45時間との比（45÷所定外労働時間、当サイト計算）", it: "約2.7倍", all: "約3.4倍" },
];

export default function Overtime45HoursPage() {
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
          { name: "残業45時間は違法か" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          残業45時間は違法か｜36協定の上限・1日あたりの時間・残業代の試算を労働基準法と統計で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】月45時間の残業は違法か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              月45時間は、労働基準法第36条第4項が定める時間外労働の「限度時間」（原則の上限）です。36協定を締結・届出したうえで、その協定の範囲内であれば、月45時間の時間外労働は違法ではありません。45時間を超えられるのは、臨時的な特別の事情があり特別条項付きの36協定を結んでいる場合に限られ、年6か月までです。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・原則の上限は月45時間・年360時間です。毎月45時間を12か月続けると年540時間となり、年360時間を超えます</li>
              <li>・特別条項の場合も、時間外労働は年720時間以内、時間外労働と休日労働の合計は月100時間未満・2〜6か月平均80時間以内です</li>
              <li>・月45時間は、出勤日20日なら1日2時間15分、22日なら約2時間3分です（当サイト計算）</li>
              <li>・月給40万円・月平均所定労働時間160時間と仮定すると、月45時間の残業代は140,625円です（当サイト試算）</li>
              <li>・情報通信業の一般労働者の所定外労働時間は月16.5時間で、45時間はその約2.7倍です（毎月勤労統計調査 2025年分確報）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、月45時間という数字の法的な位置づけを、e-Gov 法令API（v2）で取得した労働基準法の現行条文と、厚生労働省のリーフレット「時間外労働の上限規制 わかりやすい解説」、労働条件ポータルサイト「確かめよう労働条件」で確認して整理しました。あわせて、1日あたりの残業時間への換算、月給別の残業代の試算、毎月勤労統計調査の情報通信業の実数との比較を当サイトで作成しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          IT業界全体の労働時間や離職率の統計は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界の労働時間・残業の公的統計</Link>で、残業代が支払われない場合の対応は<Link href="/knowledge/service-zangyo/" className="text-blue-600 hover:underline">サービス残業の違法性と未払い残業代の請求</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "労働基準法 第32条・第36条・第37条・第41条・第106条・第119条・第139条〜第141条（e-Gov 法令API v2、2026年7月17日施行の改正を反映した現行条文）",
            "労働基準法第37条第1項の時間外及び休日の割増賃金に係る率の最低限度を定める政令、労働基準法施行規則 第19条・第21条（e-Gov 法令API v2）",
            "厚生労働省「時間外労働の上限規制 わかりやすい解説」（2023年2月版）、確かめよう労働条件「時間外・休日労働と割増賃金」",
            "厚生労働省 脳・心臓疾患の労災認定基準（令和3年9月14日付け基発0914第1号）、毎月勤労統計調査 2025（令和7）年分結果確報",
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

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月45時間の根拠となる条文（労働基準法第32条・第36条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第32条は、使用者は労働者に、休憩時間を除き1週間について40時間、1日について8時間を超えて労働させてはならないと定めています（法定労働時間）。これを超えて働かせるには、同法第36条第1項に基づき、労働者の過半数で組織する労働組合（ない場合は労働者の過半数を代表する者）と書面による協定を結び、行政官庁（労働基準監督署）に届け出る必要があります。この協定が、一般に36（サブロク）協定と呼ばれるものです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-2">36協定で定める時間外労働の時間について、第36条第3項・第4項は次のように定めています（原文）。</p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            前項の限度時間は、一箇月について四十五時間及び一年について三百六十時間（第三十二条の四第一項第二号の対象期間として三箇月を超える期間を定めて同条の規定により労働させる場合にあつては、一箇月について四十二時間及び一年について三百二十時間）とする。（労働基準法第36条第4項）
          </blockquote>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>第36条第3項により、36協定で定める時間外労働の時間は「限度時間を超えない時間に限る」とされています</li>
            <li>対象期間が3か月を超える1年単位の変形労働時間制で働く方の限度時間は、月42時間・年320時間です</li>
            <li>厚生労働省のリーフレットは、法違反の有無は「所定外労働時間」ではなく「法定外労働時間」（1日8時間・週40時間を超えた時間）の超過時間で判断されると説明しています。所定労働時間が7時間30分の会社で1日8時間まで働いた30分（法定内残業）は、45時間の計算に含まれません</li>
            <li>限度時間は時間外労働の上限で、法定休日の労働は含みません（同リーフレット）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            会社の36協定で45時間より短い時間（例：月30時間）を定めている場合は、その協定の時間を超えて働かせることはできません。第36条第1項は「その協定で定めるところによつて」労働時間を延長できると定めているためです。勤務先の上限は、事業場に周知されている36協定（労働基準法第106条により周知が必要）でご確認ください。
          </p>
        </section>

        <section id="special" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">特別条項で45時間を超える場合の上限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            第36条第5項は、通常予見することのできない業務量の大幅な増加等に伴い臨時的に限度時間を超えて労働させる必要がある場合に、36協定で限度時間を超える時間を定めることを認めています（特別条項）。その場合でも、次の上限があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>上限</th>
                  <th className={th}>対象となる時間</th>
                  <th className={th}>条文</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>原則（特別条項なし）</td>
                  <td className={td}>月45時間・年360時間</td>
                  <td className={td}>時間外労働</td>
                  <td className={td}>第36条第3項・第4項</td>
                </tr>
                <tr>
                  <td className={td}>特別条項の年間上限</td>
                  <td className={td}>年720時間以内</td>
                  <td className={td}>時間外労働</td>
                  <td className={td}>第36条第5項</td>
                </tr>
                <tr>
                  <td className={td}>月45時間を超えられる月数</td>
                  <td className={td}>年6か月以内</td>
                  <td className={td}>時間外労働</td>
                  <td className={td}>第36条第5項</td>
                </tr>
                <tr>
                  <td className={td}>単月の上限</td>
                  <td className={td}>月100時間未満</td>
                  <td className={td}>時間外労働＋休日労働</td>
                  <td className={td}>第36条第5項・第6項第2号</td>
                </tr>
                <tr>
                  <td className={td}>複数月平均の上限</td>
                  <td className={td}>2〜6か月の各平均が月80時間以内</td>
                  <td className={td}>時間外労働＋休日労働</td>
                  <td className={td}>第36条第6項第3号</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：労働基準法第36条（e-Gov 法令API v2）、厚生労働省「時間外労働の上限規制 わかりやすい解説」4ページ（いずれも2026年12月11日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            第36条第6項第2号・第3号（月100時間未満、2〜6か月平均80時間以内）は、特別条項の有無にかかわらず常に守る必要があります。厚生労働省のリーフレットは、時間外労働が44時間で45時間以内に収まっていても、休日労働が56時間あれば合計100時間となり法律違反になる例を示しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            また、同リーフレットが紹介している厚生労働大臣の指針（第5条）では、限度時間を超えて労働させることができる場合はできる限り具体的に定める必要があり、「業務の都合上必要な場合」「業務上やむを得ない場合」など恒常的な長時間労働を招くおそれがあるものは認められないとされています。特別条項は、毎月の残業を前提に使うものではありません。
          </p>
        </section>

        <section id="per-day" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月45時間は1日あたり何時間か（営業日数別の換算表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月45時間を、その月の出勤日数で割って1日あたりの残業時間に換算しました。計算式は「1日あたりの残業時間＝45時間÷出勤日数」です。終業時刻の目安は、始業9時・休憩1時間・所定労働時間8時間（定時18時）の職場を仮定し、18時に1日あたりの残業時間を足して求めています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>月の出勤日数</th>
                  <th className={th}>1日あたりの残業時間</th>
                  <th className={th}>終業時刻の目安（定時18時の場合）</th>
                </tr>
              </thead>
              <tbody>
                {perDayRows.map((r) => (
                  <tr key={r.days}>
                    <td className={td}>{r.days}</td>
                    <td className={td}>{r.perDay}</td>
                    <td className={td}>{r.end}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日）。分は1分未満を四捨五入しています。18.8日は毎月勤労統計調査 2025年分確報の情報通信業・一般労働者の月間出勤日数です。休日出勤がある場合や、残業後に休憩を取る場合は、実際の終業時刻は異なります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ式で計算すると、年360時間を12か月で均等に割った月30時間は、出勤日20日で1日1時間30分、22日で約1時間22分です。毎日の残業がおおむね1時間半を超える状態が1年続くと、原則の年間上限に近づくことになります（当サイト計算）。
          </p>
        </section>

        <section id="pay" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月の残業時間別の残業代の試算（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第37条第1項と政令により、時間外労働の割増率は2割5分（25％）以上、1か月60時間を超えた時間外労働は5割（50％）以上です。法定休日の労働は3割5分（35％）以上、午後10時から午前5時までの深夜労働は2割5分以上の割増が別に必要です。確かめよう労働条件によると、中小企業に適用されていた60時間超の割増率の猶予措置は、2023年4月1日に廃止されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-2">試算には次の式を使いました。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>1時間当たりの賃金＝割増賃金の基礎となる月給÷月平均所定労働時間（労働基準法施行規則第19条第1項第4号。月によって所定労働時間数が異なる場合は1年間における1月平均所定労働時間数で割ります）</li>
            <li>残業代＝1時間当たりの賃金×1.25×（60時間までの時間外労働）＋1時間当たりの賃金×1.5×（60時間を超えた時間外労働）</li>
            <li>仮定：月平均所定労働時間は160時間、割増率は法定の最低限度、休日労働・深夜労働はなし、1円未満は四捨五入</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>月の時間外労働</th>
                  <th className={th}>月給30万円（1時間1,875円）</th>
                  <th className={th}>月給40万円（1時間2,500円）</th>
                  <th className={th}>月給50万円（1時間3,125円）</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {payRows.map((r) => (
                  <tr key={r.hours}>
                    <td className={td}>{r.hours}</td>
                    <td className={td}>{r.m30}</td>
                    <td className={td}>{r.m40}</td>
                    <td className={td}>{r.m50}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成の試算（2026年12月11日）。月給は割増賃金の基礎となる賃金の額として仮定した値です。家族手当、通勤手当、別居手当、子女教育手当、住宅手当、臨時に支払われた賃金、1か月を超える期間ごとに支払われる賃金は基礎に算入しません（労働基準法第37条第5項、同法施行規則第21条）。実際の金額は、勤務先の所定労働時間・手当の内訳・割増率によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            月45時間は60時間に満たないため、全時間が25％割増の対象です。なお、厚生労働省のリーフレットによると、指針では限度時間を超える時間外労働について25％を超える割増率とするよう努めることとされています。固定残業代（みなし残業代）で45時間分を含む契約の場合も、実際の時間外労働で計算した額が固定額を上回れば差額の支払いが必要です（確かめよう労働条件）。年俸制での扱いは<Link href="/knowledge/nenpousei/" className="text-blue-600 hover:underline">年俸制の残業代</Link>でご説明しています。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業の平均残業時間との比較（毎月勤労統計調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の毎月勤労統計調査 2025（令和7）年分結果確報（2026年2月25日公表）の第2表から、事業所規模5人以上・一般労働者（パートタイム労働者を除く）の値を抜き出し、月45時間と比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>情報通信業</th>
                  <th className={th}>調査産業計</th>
                </tr>
              </thead>
              <tbody>
                {statsRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.it}</td>
                    <td className={td}>{r.all}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「毎月勤労統計調査 2025（令和7）年分結果確報」第2表 月間実労働時間及び出勤日数（2026年12月11日確認）。年間の目安と比は当サイトの計算です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            毎月勤労統計調査の所定外労働時間は「早出、残業、臨時の呼出、休日出勤等の実労働時間数」と定義されており、休日出勤を含み、法定内残業も含みます。労働基準法上の時間外労働（法定外労働時間）とは範囲が異なるため、45時間と単純に同じ物差しで比べられるものではありません。また、平均値であるため、職種やプロジェクトの時期による差は表れません。当サイトでは、月45時間は情報通信業の平均（月16.5時間）の約2.7倍にあたり、平均から見ると残業の多い水準と考えています。残業の少ない企業の探し方は<Link href="/purpose/no-overtime/" className="text-blue-600 hover:underline">残業少なめIT企業の見極め方</Link>でご説明しています。
          </p>
        </section>

        <section id="health" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">健康面の目安（脳・心臓疾患の労災認定基準）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「血管病変等を著しく増悪させる業務による脳血管疾患及び虚血性心疾患等の認定基準について」（令和3年9月14日付け基発0914第1号）は、長期間の過重業務の評価について次のように定めています（要旨）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>発症前1か月間ないし6か月間にわたって、1か月当たりおおむね45時間を超える時間外労働が認められない場合は、業務と発症との関連性が弱い。おおむね45時間を超えて時間外労働時間が長くなるほど、業務と発症との関連性が徐々に強まると評価できる</li>
            <li>発症前1か月間におおむね100時間、または発症前2か月間ないし6か月間にわたって1か月当たりおおむね80時間を超える時間外労働が認められる場合は、業務と発症との関連性が強いと評価できる</li>
            <li>ここでいう時間外労働時間数は、1週間当たり40時間を超えて労働した時間数</li>
            <li>上記の水準に至らなくても、これに近い時間外労働があり、労働時間以外の負荷要因が認められる場合は総合的に評価する</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            一般に「過労死ライン」と呼ばれるのは、この月100時間・2〜6か月平均80時間の水準です。月45時間は、業務と脳・心臓疾患の発症との関連性が強まり始める目安として認定基準に示されている数字です。厚生労働省のリーフレットも、36協定の範囲内で働かせる場合でも使用者は労働契約法第5条の安全配慮義務を負うことに留意するよう求めています。残業が続いて体調に不安がある場合は、勤務先の産業医や医療機関にご相談ください。仕事と生活の両立については<Link href="/knowledge/work-life-balance/" className="text-blue-600 hover:underline">ワークライフバランスとIT転職</Link>でご説明しています。
          </p>
        </section>

        <section id="penalty" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">上限を超えた場合の罰則と、上限規制の対象外となる業務</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第119条第1号は、第32条（法定労働時間）、第36条第6項（月100時間未満・2〜6か月平均80時間以内）、第37条（割増賃金）などに違反した者を「六月以下の拘禁刑又は三十万円以下の罰金」に処すると定めています。36協定がないまま、または協定の時間を超えて時間外労働をさせることは、第32条違反として処罰の対象になります。なお、厚生労働省のリーフレット（2023年2月版）は罰則を「懲役」と記載していますが、e-Gov 法令API v2で確認した現行条文は「拘禁刑」です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-2">上限規制の適用には、次の例外があります。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>新たな技術、商品又は役務の研究開発に係る業務：第36条第3項から第5項まで、第6項第2号・第3号は適用されません（第36条第11項）。厚生労働省のリーフレットによると、この業務については、労働安全衛生法により、週40時間を超えて労働した時間が月100時間を超えた方への医師の面接指導が罰則付きで義務付けられています</li>
            <li>工作物の建設の事業（災害時の復旧・復興の事業）、自動車の運転の業務、医業に従事する医師：第139条〜第141条で特例が定められています</li>
            <li>監督若しくは管理の地位にある者（管理監督者）：労働基準法第41条第2号により、労働時間・休憩・休日に関する規定が適用されません。管理監督者に当たるかどうかの判断基準は<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理監督者の判断基準</Link>でご説明しています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            エンジニアの業務が研究開発業務の例外に当たるかどうかは、職種名だけでは判断できません。勤務先の36協定で対象業務がどう定められているかをご確認ください。裁量労働制が適用されている場合の労働時間の扱いは<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>IT業界の労働時間・残業・離職率の統計：<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link></li>
            <li>残業代が支払われない場合：<Link href="/knowledge/service-zangyo/" className="text-blue-600 hover:underline">サービス残業の違法性と未払い残業代の請求</Link></li>
            <li>残業の少ない企業の探し方：<Link href="/purpose/no-overtime/" className="text-blue-600 hover:underline">残業少なめIT企業の見極め方</Link></li>
            <li>みなし労働時間制：<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link></li>
            <li>労働時間の規定が適用されない管理監督者：<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職はどこからか</Link></li>
            <li>年俸制の残業代：<Link href="/knowledge/nenpousei/" className="text-blue-600 hover:underline">年俸制とは</Link></li>
            <li>仕事と生活の両立：<Link href="/knowledge/work-life-balance/" className="text-blue-600 hover:underline">ワークライフバランスとIT転職</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月11日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 労働基準法（第32条・第36条・第37条・第41条・第106条・第119条・第139条〜第141条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049</a></li>
            <li>e-Gov 法令API v2 労働基準法第三十七条第一項の時間外及び休日の割増賃金に係る率の最低限度を定める政令：<a href="https://laws.e-gov.go.jp/api/2/law_data/406CO0000000005" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/406CO0000000005</a></li>
            <li>e-Gov 法令API v2 労働基準法施行規則（第19条・第21条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322M40000100023</a></li>
            <li>厚生労働省・都道府県労働局・労働基準監督署「時間外労働の上限規制 わかりやすい解説」（PDF、2023年2月版）：<a href="https://www.mhlw.go.jp/content/001140962.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001140962.pdf</a></li>
            <li>厚生労働省 確かめよう労働条件「時間外・休日労働と割増賃金」：<a href="https://www.check-roudou.mhlw.go.jp/study/roudousya_jikangai.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/study/roudousya_jikangai.html</a></li>
            <li>厚生労働省「血管病変等を著しく増悪させる業務による脳血管疾患及び虚血性心疾患等の認定基準について」（令和3年9月14日付け基発0914第1号）：<a href="https://www.mhlw.go.jp/web/t_doc?dataId=00tc6319&dataType=1&pageNo=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/web/t_doc?dataId=00tc6319&amp;dataType=1&amp;pageNo=1</a></li>
            <li>厚生労働省「毎月勤労統計調査 2025（令和7）年分結果確報」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/25cr.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/25cr.html</a></li>
            <li>同 第2表 月間実労働時間及び出勤日数（Excel）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/xls/25cc02r.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/xls/25cc02r.xlsx</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT業界はブラックか｜労働時間・残業・離職率を公的統計で比較", href: "/knowledge/it-industry-working-conditions/" },
              { name: "サービス残業は違法｜未払い残業代の計算と請求期限", href: "/knowledge/service-zangyo/" },
              { name: "残業少なめIT企業の見極め方", href: "/purpose/no-overtime/" },
              { name: "裁量労働制とは｜専門業務型・企画業務型の違い", href: "/knowledge/discretionary-work/" },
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
