import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "解雇予告とは｜30日前の予告と解雇予告手当の計算、月給30万・40万・50万円の試算表と適用除外を労働基準法で確認【2026年】";
const DESCRIPTION =
  "解雇予告は、会社が労働者を解雇する際に少なくとも30日前に行う予告です（労働基準法第20条）。予告が30日に満たない場合は不足日数分の平均賃金を支払います。予告日数と手当日数の早見表、月給別の当サイト試算、適用除外と除外認定を整理しました。";
const URL = "/knowledge/dismissal-notice/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "rule", label: "労働基準法第20条の解雇予告のルール" },
  { id: "hayami", label: "予告日から解雇日までの日数と、必要な解雇予告手当の日数（当サイト作成の早見表）" },
  { id: "heikin", label: "平均賃金の計算方法（労働基準法第12条）" },
  { id: "shisan", label: "月給30万・40万・50万円の平均賃金と解雇予告手当（当サイト計算）" },
  { id: "jogai", label: "解雇予告が不要になる場合：適用除外（第21条）と除外認定" },
  { id: "seigen", label: "解雇できない期間（第19条）と、解雇そのものの有効性（労働契約法第16条）" },
  { id: "shomei", label: "解雇理由の証明書（第22条）と、予告手当が支払われない場合" },
  { id: "koyou", label: "自己都合退職との違いと、雇用保険（失業保険）での扱い" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "解雇予告は何日前までに行う必要がありますか？",
    a: "労働基準法第20条第1項により、少なくとも30日前に予告する必要があります。厚生労働省のリーフレットは、解雇予告をした日は予告日数に算入しないとし、3月31日付けで解雇する場合は遅くとも3月1日に予告する必要があるという例を示しています。",
  },
  {
    q: "解雇予告手当はいくらになりますか？",
    a: "平均賃金に、30日から予告日数を差し引いた日数を掛けた額以上です。予告をせずに即日解雇する場合は平均賃金の30日分以上となります。当サイトの計算では、毎月同額の月給30万円で直前3か月の総日数が92日の場合、平均賃金は9,782円60銭、30日分の解雇予告手当は293,478円です。",
  },
  {
    q: "解雇予告手当はいつ支払われますか？",
    a: "東京労働局のリーフレットは、予告をせずに即時に解雇する場合は解雇と同時に支払うこと、解雇予告と解雇予告手当を併用する場合は遅くとも解雇の日までに支払うことが必要であると説明しています。",
  },
  {
    q: "懲戒解雇であれば解雇予告手当は支払われないのですか？",
    a: "懲戒解雇であっても、それだけで予告や予告手当が不要になるわけではありません。労働者の責に帰すべき事由による解雇で予告を省くには、解雇の前に所轄の労働基準監督署長の認定（解雇予告除外認定）を受ける必要があります（労働基準法第20条第3項・第19条第2項、同法施行規則第7条）。東京労働局は、社内で懲戒解雇とされても除外認定を受けられない場合があり、その場合は解雇予告手当を支払う必要があると説明しています。",
  },
  {
    q: "試用期間中でも解雇予告は必要ですか？",
    a: "試用期間中の者は解雇予告の適用除外とされていますが、14日を超えて引き続き使用されるに至った場合は、解雇予告の対象になります（労働基準法第21条）。試用期間が3か月や6か月と定められていても、入社から14日を超えていれば予告または予告手当が必要です。",
  },
  {
    q: "解雇予告を受けた場合、失業保険は会社都合の扱いになりますか？",
    a: "ハローワークの基準では、解雇（自己の責めに帰すべき重大な理由による解雇を除く）により離職した方は特定受給資格者に当たり、自己都合退職に適用される給付制限はかかりません。一方、自己の責めに帰すべき重大な理由による解雇（重責解雇）の場合は、厚生労働省の案内では給付制限が3か月となります。離職理由の最終的な判断はハローワークが行います。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：労働基準法第20条と厚生労働省リーフレットの数え方（予告日は不算入）による（2026年12月12日確認）
const hayamiRows: { yokoku: string; exampleDate: string; teate: string }[] = [
  { yokoku: "30日以上", exampleDate: "1月1日まで", teate: "0日分（予告のみで足ります）" },
  { yokoku: "25日", exampleDate: "1月6日", teate: "5日分" },
  { yokoku: "20日", exampleDate: "1月11日", teate: "10日分" },
  { yokoku: "14日", exampleDate: "1月17日", teate: "16日分" },
  { yokoku: "10日", exampleDate: "1月21日", teate: "20日分" },
  { yokoku: "7日", exampleDate: "1月24日", teate: "23日分" },
  { yokoku: "1日", exampleDate: "1月30日", teate: "29日分" },
  { yokoku: "0日（予告なしの即日解雇）", exampleDate: "1月31日", teate: "30日分" },
];

// 当サイト計算：月給（毎月同額）×3か月 ÷ 総日数（銭未満切り捨て）× 日数（円未満四捨五入）
const shisanRows: {
  monthly: string;
  days: string;
  heikin: string;
  teate30: string;
  teate20: string;
}[] = [
  { monthly: "30万円", days: "92日", heikin: "9,782円60銭", teate30: "293,478円", teate20: "195,652円" },
  { monthly: "30万円", days: "89日", heikin: "10,112円35銭", teate30: "303,371円", teate20: "202,247円" },
  { monthly: "40万円", days: "92日", heikin: "13,043円47銭", teate30: "391,304円", teate20: "260,869円" },
  { monthly: "40万円", days: "89日", heikin: "13,483円14銭", teate30: "404,494円", teate20: "269,663円" },
  { monthly: "50万円", days: "92日", heikin: "16,304円34銭", teate30: "489,130円", teate20: "326,087円" },
  { monthly: "50万円", days: "89日", heikin: "16,853円93銭", teate30: "505,618円", teate20: "337,079円" },
];

// 当サイト計算：賃金締切日が毎月末日の場合の、予告をした月ごとの直前3か月の総日数（2027年・平年）
const daysByMonthRows: { month: string; period: string; days: string }[] = [
  { month: "1月・2月", period: "10月〜12月／11月〜1月", days: "92日" },
  { month: "3月・4月", period: "12月〜2月／1月〜3月", days: "90日" },
  { month: "5月", period: "2月〜4月", days: "89日" },
  { month: "6月", period: "3月〜5月", days: "92日" },
  { month: "7月", period: "4月〜6月", days: "91日" },
  { month: "8月〜11月", period: "5月〜7月 ほか", days: "92日" },
  { month: "12月", period: "9月〜11月", days: "91日" },
];

// 労働基準法第21条（2026年12月12日確認）
const jogaiRows: { who: string; back: string }[] = [
  { who: "日日雇い入れられる者", back: "1か月を超えて引き続き使用されるに至った場合" },
  { who: "2か月以内の期間を定めて使用される者", back: "所定の期間を超えて引き続き使用されるに至った場合" },
  { who: "季節的業務に4か月以内の期間を定めて使用される者", back: "所定の期間を超えて引き続き使用されるに至った場合" },
  { who: "試の使用期間中の者", back: "14日を超えて引き続き使用されるに至った場合" },
];

export default function DismissalNoticePage() {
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
          { name: "解雇予告とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          解雇予告とは｜30日前の予告と解雇予告手当の計算、月給30万・40万・50万円の試算表と適用除外を労働基準法で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】解雇予告とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              解雇予告とは、会社（使用者）が労働者を解雇しようとする場合に、少なくとも30日前に行わなければならない予告です（労働基準法第20条第1項）。30日前に予告しない場合は、30日分以上の平均賃金（解雇予告手当）を支払う必要があり、予告の日数が30日に満たない場合は、不足する日数分の平均賃金を支払います。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・予告をした日は予告日数に算入しません。3月31日付けの解雇であれば、遅くとも3月1日に予告する必要があります（厚生労働省リーフレット）</li>
              <li>・解雇日の10日前に予告された場合は、20日分の平均賃金が支払われる計算です</li>
              <li>・当サイトの計算では、月給40万円（毎月同額）・直前3か月の総日数92日の場合、平均賃金は13,043円47銭、30日分の解雇予告手当は391,304円です</li>
              <li>・試用期間中の者などは適用除外ですが、試用期間でも14日を超えて使用されていれば予告が必要です（第21条）</li>
              <li>・懲戒解雇などで予告を省くには、労働基準監督署長の認定（解雇予告除外認定）が必要です</li>
              <li>・予告や手当の手続きが守られていても、解雇が有効かどうかは別の問題として判断されます（労働契約法第16条）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、解雇予告を受けた労働者の立場から、予告期間の数え方、解雇予告手当の計算、予告が不要とされる場合、解雇理由の証明書、雇用保険での扱いを整理しています。条文は e-Gov 法令API（v2）で2026年12月12日時点の現行法令を確認し、運用上の説明は厚生労働省と都道府県労働局の公表資料によっています。予告日数と手当日数の早見表、月給別の平均賃金と解雇予告手当の試算は、当サイトが条文と労働局の計算例に沿って計算したものです。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          労働基準法・労働契約法など関係法令の全体像は<Link href="/knowledge/labor-law/" className="text-blue-600 hover:underline">労働法とは</Link>で、本人の申し出による退職との違いは<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "e-Gov 法令API v2：労働基準法 第12条・第19条・第20条・第21条・第22条・第114条・第119条、労働基準法施行規則 第7条、労働契約法 第16条・第17条、民法 第627条",
            "厚生労働省「リーフレットシリーズ労基法20条」、労働契約の終了に関するルール、確かめよう労働条件、スタートアップ労働条件 Q&A、給付制限に関するページ",
            "東京労働局「労働基準法 解雇編」、宮城労働局「平均賃金の計算方法」、栃木労働局「解雇の予告（第20条）」",
            "ハローワークインターネットサービス 特定受給資格者及び特定理由離職者の範囲の概要",
            "当サイト計算（早見表・月給別試算）",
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

        <section id="rule" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働基準法第20条の解雇予告のルール</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第20条は、解雇の手続きについて次のように定めています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>第1項：使用者は、労働者を解雇しようとする場合においては、少くとも三十日前にその予告をしなければならない。三十日前に予告をしない使用者は、三十日分以上の平均賃金を支払わなければならない（ただし書で、天災事変などで事業の継続が不可能となった場合と、労働者の責に帰すべき事由に基づいて解雇する場合を除いています）</li>
            <li>第2項：前項の予告の日数は、一日について平均賃金を支払つた場合においては、その日数を短縮することができる</li>
            <li>第3項：第19条第2項（行政官庁の認定）の規定を、第1項ただし書の場合に準用する</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            つまり、会社が取り得る方法は「30日以上前に予告する」「予告せずに30日分以上の平均賃金を支払う」「予告と手当を組み合わせ、予告日数と手当の日数の合計を30日以上にする」の3通りです。厚生労働省の「労働契約の終了に関するルール」は、解雇日の10日前に予告した場合は20日×平均賃金を支払う必要があると例示しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            予告の方法について、厚生労働省のリーフレットは、口頭での通知であっても予告は有効であるものの、後々のトラブルを避ける意味から書面で通知することが望ましいとしています。また、予告期間中に働いた日や年次有給休暇を取得した日については、通常どおり賃金が支払われます（同リーフレットのQ&amp;A）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            厚生労働省の「確かめよう労働条件」は、予告も予告手当の支払いもない解雇は労働基準法違反となり、使用者が即時解雇に固執しない場合には、解雇通知後30日間が経過するか、通知後に必要な期間分の解雇予告手当を支払った時点で解雇の効力が生ずるとされていると説明しています（細谷服装事件 最高裁昭和35年3月11日判決）。なお、第20条に違反した使用者には、6か月以下の拘禁刑または30万円以下の罰金の罰則があります（第119条第1号）。
          </p>
        </section>

        <section id="hayami" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">予告日から解雇日までの日数と、必要な解雇予告手当の日数（当サイト作成の早見表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            予告日数は、予告をした日の翌日から解雇日までの日数で数えます。厚生労働省のリーフレットの「3月31日付けの解雇は遅くとも3月1日に予告」という例、宮城労働局の「6月20日に通知して6月30日付けで解雇すると予告は10日分」という例は、いずれもこの数え方です。下の表は、解雇日を1月31日とした場合の予告日と、不足分として必要になる解雇予告手当の日数を当サイトで計算したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>予告日から解雇日までの日数</th>
                  <th className={th}>解雇日が1月31日の場合の予告日</th>
                  <th className={th}>必要な解雇予告手当（平均賃金の日数）</th>
                </tr>
              </thead>
              <tbody>
                {hayamiRows.map((r) => (
                  <tr key={r.yokoku}>
                    <td className={td}>{r.yokoku}</td>
                    <td className={td}>{r.exampleDate}</td>
                    <td className={td}>{r.teate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月12日）。計算式は「必要な手当の日数 ＝ 30 −（解雇日 − 予告日）」で、0日を下回る場合は0日としています。労働基準法第20条第1項・第2項と、厚生労働省「リーフレットシリーズ労基法20条」の「解雇予告日は予告日数に不算入」という記載にもとづきます。手当は「以上」の支払いが義務であり、会社がこれを上回る額を支払うことは差し支えありません。
          </p>
        </section>

        <section id="heikin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">平均賃金の計算方法（労働基準法第12条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            解雇予告手当の1日分は「平均賃金」です。労働基準法第12条第1項は、平均賃金を「これを算定すべき事由の発生した日以前三箇月間にその労働者に対し支払われた賃金の総額を、その期間の総日数で除した金額」と定めています。計算の要点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>算定事由の発生した日：解雇予告手当の場合は、労働者に解雇を通告した日です（宮城労働局「平均賃金の計算方法」）。過去3か月は、その日を含まず、前日からさかのぼります</li>
            <li>賃金締切日がある場合は、直前の賃金締切日から起算します（第12条第2項）</li>
            <li>分母は就労日数ではなく、暦日数（総日数）です</li>
            <li>賃金の総額には、通勤手当・皆勤手当・時間外手当などの諸手当を含み、税金や社会保険料を控除する前の額で計算します（宮城労働局）</li>
            <li>臨時に支払われた賃金と、3か月を超える期間ごとに支払われる賃金（賞与など）は算入しません（第12条第4項）</li>
            <li>業務上の傷病による休業期間、産前産後休業期間、使用者の責めに帰すべき事由による休業期間、育児・介護休業期間、試みの使用期間は、日数と賃金の両方から控除します（第12条第3項）</li>
            <li>雇入れ後3か月に満たない場合は、雇入れ後の期間で計算します（第12条第6項）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金が日給・時間給・出来高払制などで定められている場合は、最低保障額があります。賃金の総額をその期間中に労働した日数で除した金額の100分の60（第12条第1項第1号）、賃金の一部が月給などの場合はその部分の総額を総日数で除した金額との合算額（同項第2号）を下回ってはならないとされ、原則の計算と比べて高い方が平均賃金となります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            端数の扱いは、宮城労働局の計算例では、平均賃金は銭未満を切り捨て、解雇予告手当の支払額は円未満の端数を四捨五入しています。同労働局の事例では、3月〜5月（92日）の賃金総額724,900円から平均賃金7,879円34銭を求め、予告が10日しかないため20日分の157,587円以上を支払うとしています。
          </p>
        </section>

        <section id="shisan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月給30万・40万・50万円の平均賃金と解雇予告手当（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、前の章の計算方法に沿って、月給別の平均賃金と解雇予告手当を試算しました。前提は次のとおりです。実際の額は、残業代や手当の変動、控除される期間の有無によって変わるため、目安としてご覧ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>月給は、残業代・通勤手当などを含めた税金・社会保険料の控除前の総額で、直前3か月とも同額とします</li>
            <li>賞与は算入しません（3か月を超える期間ごとに支払われる賃金のため）</li>
            <li>賃金締切日は毎月末日、直前3か月の総日数は92日（例：1月中に予告した場合の10月1日〜12月31日）と、最も短い89日（平年に5月中に予告した場合の2月1日〜4月30日）の2通りとします</li>
            <li>休業・試用期間など控除する期間はないものとし、月給制のため最低保障額は原則の計算額を上回りません</li>
            <li>計算式：平均賃金 ＝ 月給 × 3 ÷ 総日数（銭未満切り捨て）、解雇予告手当 ＝ 平均賃金 × 日数（円未満四捨五入）</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>月給（毎月同額）</th>
                  <th className={th}>直前3か月の総日数</th>
                  <th className={th}>平均賃金（1日分）</th>
                  <th className={th}>即日解雇の場合（30日分）</th>
                  <th className={th}>10日前に予告された場合（20日分）</th>
                </tr>
              </thead>
              <tbody>
                {shisanRows.map((r) => (
                  <tr key={r.monthly + r.days}>
                    <td className={td}>{r.monthly}</td>
                    <td className={td}>{r.days}</td>
                    <td className={td}>{r.heikin}</td>
                    <td className={td}>{r.teate30}</td>
                    <td className={td}>{r.teate20}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月12日）。労働基準法第12条と宮城労働局「平均賃金の計算方法」の端数処理にもとづき、Python の Decimal 型で計算しました。法律上は表の額「以上」の支払いが必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算式を整理すると、毎月同額の月給制では、30日分の解雇予告手当はおおむね「月給 × 90 ÷ 直前3か月の総日数」になります。総日数が90日なら月給とほぼ同額、92日なら月給の約97.8%、89日なら約101.1%です。同じ月給でも、予告を受けた月によって手当の額がわずかに変わります。賃金締切日が毎月末日の場合の総日数は、当サイトの計算で次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>解雇を通告された月</th>
                  <th className={th}>平均賃金の算定期間</th>
                  <th className={th}>総日数</th>
                </tr>
              </thead>
              <tbody>
                {daysByMonthRows.map((r) => (
                  <tr key={r.month}>
                    <td className={td}>{r.month}</td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.days}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月12日）。2027年（平年）のカレンダーで計算しています。2月が29日となるうるう年は、2月を含む期間（3月・4月・5月に通告された場合）の総日数が1日増えます。賃金締切日が月末以外の会社では、締切日に応じて期間と日数が変わります。
          </p>
        </section>

        <section id="jogai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">解雇予告が不要になる場合：適用除外（第21条）と除外認定</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">適用除外となる労働者（第21条）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第21条は、次の労働者には第20条（解雇予告）を適用しないと定めています。ただし、右欄の場合には解雇予告の対象に戻ります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>適用除外となる労働者</th>
                  <th className={th}>解雇予告が必要になる場合</th>
                </tr>
              </thead>
              <tbody>
                {jogaiRows.map((r) => (
                  <tr key={r.who}>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.back}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            労働基準法第21条（e-Gov 法令API v2、2026年12月12日確認）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            正社員として採用されたITエンジニアに関係するのは、主に「試の使用期間中の者」です。就業規則で試用期間を3か月や6か月と定めていても、第21条の適用除外は入社から14日以内に限られ、14日を超えて引き続き使用されていれば、本採用前であっても予告または予告手当が必要です。試用期間の制度全般は<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link>をご覧ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">解雇予告除外認定（第20条第1項ただし書・第3項）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            第20条第1項ただし書は、①天災事変その他やむを得ない事由のために事業の継続が不可能となった場合、②労働者の責に帰すべき事由に基づいて解雇する場合には、予告や予告手当を要しないとしています。ただし、同条第3項で第19条第2項を準用しており、その事由について行政官庁の認定を受けなければなりません。労働基準法施行規則第7条は、①の認定は様式第2号、②の認定は様式第3号により、所轄労働基準監督署長から受けなければならないと定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「スタートアップ労働条件」のQ&amp;Aは、「労働者の責に帰すべき事由」を、解雇予告制度により労働者を保護するに値しないほどの重大または悪質な義務違反ないし背信行為がある場合とし、単に職務を懈怠したというだけでは当たらないと説明しています。そのうえで、通達（昭和23年11月11日基発1637号、昭和31年3月1日基発111号）にもとづく例として、次のものを挙げています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>会社内における窃盗、横領、傷害等刑法犯に該当する行為があった場合</li>
            <li>賭博、風紀紊乱等により職場規律を乱し、他の従業員に悪影響を及ぼす場合</li>
            <li>採用条件の要素となるような経歴を詐称した場合</li>
            <li>他の事業場へ転職した場合</li>
            <li>2週間以上正当な理由なく無断欠勤し、出勤の督促にも応じない場合</li>
            <li>出勤不良又は出欠常ならず、数回にわたって注意を受けても改まらない場合</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            東京労働局のリーフレットは、労働基準監督署は除外認定の申請があったときに、勤務年数、勤務状況、地位や職責を考慮し、使用者と労働者の双方から直接事情等を聞いて認定するかどうかを判断すると説明しています。また、解雇を行う前に認定を受けなければならないこと、社内で懲戒解雇と処分されても除外認定を受けられない場合があり、その場合は解雇予告手当を支払う必要があることも明記しています。「確かめよう労働条件」は、除外認定がされずに即時解雇された場合、労働者は解雇の効力が発生するまでの間の賃金、または平均賃金の30日分の解雇予告手当を請求できると説明しています。
          </p>
        </section>

        <section id="seigen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">解雇できない期間（第19条）と、解雇そのものの有効性（労働契約法第16条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            解雇予告は解雇の「手続き」に関するルールで、予告や手当の支払いがあれば解雇できるという意味ではありません。労働基準法第19条第1項は、業務上の負傷・疾病による療養のための休業期間とその後30日間、産前産後休業期間とその後30日間は、解雇してはならないと定めています（打切補償を支払う場合と、天災事変等で事業の継続が不可能となり労働基準監督署長の認定を受けた場合を除きます）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、労働契約法第16条は「解雇は、客観的に合理的な理由を欠き、社会通念上相当であると認められない場合は、その権利を濫用したものとして、無効とする」と定めています。期間の定めのある労働契約では、やむを得ない事由がある場合でなければ、契約期間の途中で解雇することはできません（同法第17条第1項）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            厚生労働省の「確かめよう労働条件」は、解雇が正当と認められるかどうかは最終的に裁判所が種々の事情を総合的に勘案して判断するとしたうえで、解雇に納得できない場合は、まず就業規則に定められている解雇事由を確認し、どの解雇事由に該当するとして解雇されたのかを検討することが大切だとしています。会社の経営上の理由による整理解雇については、人員削減の必要性、解雇回避の努力、人選の合理性、解雇手続の妥当性に照らして有効性が厳しく判断されると説明されています（厚生労働省「労働契約の終了に関するルール」）。
          </p>
        </section>

        <section id="shomei" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">解雇理由の証明書（第22条）と、予告手当が支払われない場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第22条第2項は、労働者が解雇の予告がされた日から退職の日までの間に、解雇の理由について証明書を請求した場合、使用者は遅滞なく交付しなければならないと定めています（予告後に解雇以外の事由で退職した場合は、その退職の日以後は交付を要しません）。退職後は、同条第1項の退職証明書として、解雇の理由を含む退職の事由の証明を請求できます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「スタートアップ労働条件」のQ&amp;Aは、解雇理由の証明書には就業規則の該当条項を記載するだけでは足りず、具体的な解雇理由を記載する必要があると説明しています。「確かめよう労働条件」も、解雇理由を証明書で確認しておけば、解雇の有効性を争う場合や将来の就職活動などの際に活用できる場合があるとしています。証明書の記載事項と請求期限は<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            解雇予告手当が支払われない場合、労働基準法第114条により、裁判所は労働者の請求により、未払金のほかこれと同一額の付加金の支払を命ずることができます（請求は違反のあった時から行う必要があり、期間は条文上5年ですが、附則第143条により当分の間は3年とされています）。厚生労働省と労働局のリーフレットは、不明な点を最寄りの都道府県労働局・労働基準監督署に問い合わせるよう案内しています。
          </p>
        </section>

        <section id="koyou" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自己都合退職との違いと、雇用保険（失業保険）での扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            解雇は使用者からの一方的な労働契約の終了で、労働者が退職を申し出る自己都合退職とは異なります。期間の定めのない雇用で労働者から退職する場合は、民法第627条第1項により申入れから2週間で雇用が終了するのに対し、会社から解雇する場合は30日前の予告または予告手当が必要です。また、厚生労働省は、会社が「辞めてほしい」などと退職を勧める退職勧奨は、労働者の意思と関係なく一方的に契約の解除を通告する解雇予告とは異なると説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険では、ハローワークの「特定受給資格者及び特定理由離職者の範囲の概要」が「解雇（自己の責めに帰すべき重大な理由による解雇を除く。）により離職した者」を特定受給資格者としています。特定受給資格者には、正当な理由のない自己都合退職に適用される給付制限（退職日が令和7年4月1日以降の場合は原則1か月）がかかりません。一方、厚生労働省は、自己の責めに帰すべき重大な理由によって解雇（重責解雇）された場合の給付制限は3か月と案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            特定受給資格者は、年齢と算定基礎期間によっては所定給付日数が自己都合退職より長くなります。日数の比較は<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>の表で、受給の手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。離職理由はハローワークが個別の事情をもとに判断するため、解雇予告通知書や解雇理由の証明書を保管しておくことをおすすめします。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>関係する法令の全体像：<Link href="/knowledge/labor-law/" className="text-blue-600 hover:underline">労働法とは</Link></li>
            <li>本人の申し出による退職との違い：<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link></li>
            <li>試用期間中の解雇・退職：<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link></li>
            <li>解雇理由を含む退職の事由の証明：<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link></li>
            <li>基本手当の受給要件・手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月12日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 労働基準法（第12条・第19条・第20条・第21条・第22条・第114条・第119条・附則第143条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 労働基準法施行規則（第7条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322M40000100023?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322M40000100023?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 労働契約法（第16条・第17条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/419AC0000000128?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/419AC0000000128?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 民法（第627条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-12</a></li>
            <li>厚生労働省・都道府県労働局・労働基準監督署「リーフレットシリーズ労基法20条」（H27.3、PDF）：<a href="https://www.mhlw.go.jp/new-info/kobetu/roudou/gyousei/dl/140811-1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/new-info/kobetu/roudou/gyousei/dl/140811-1.pdf</a></li>
            <li>厚生労働省「労働契約の終了に関するルール」：<a href="https://www.mhlw.go.jp/seisakunitsuite/bunya/koyou_roudou/roudouseisaku/chushoukigyou/keiyakushuryo_rule.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/seisakunitsuite/bunya/koyou_roudou/roudouseisaku/chushoukigyou/keiyakushuryo_rule.html</a></li>
            <li>厚生労働省 確かめよう労働条件「退職、解雇、雇止めなど」：<a href="https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html</a></li>
            <li>厚生労働省 スタートアップ労働条件 Q&amp;A「解雇の手続について労働基準法の規定はありますか。」：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q1.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q1.html</a></li>
            <li>厚生労働省 スタートアップ労働条件 Q&amp;A「解雇ができない時期はありますか。」：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q2.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q2.html</a></li>
            <li>東京労働局「労働基準法 解雇編」（PDF）：<a href="https://jsite.mhlw.go.jp/tokyo-roudoukyoku/library/tokyo-roudoukyoku/seido/kijunhou/shikkari-master/pdf/kaiko.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-roudoukyoku/library/tokyo-roudoukyoku/seido/kijunhou/shikkari-master/pdf/kaiko.pdf</a></li>
            <li>宮城労働局「平均賃金の計算方法」（PDF）：<a href="https://jsite.mhlw.go.jp/miyagi-roudoukyoku/content/contents/000668596.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/miyagi-roudoukyoku/content/contents/000668596.pdf</a></li>
            <li>栃木労働局「解雇の予告（第20条）」：<a href="https://jsite.mhlw.go.jp/tochigi-roudoukyoku/hourei_seido_tetsuzuki/roudoukijun_keiyaku/roukijou/roukihou_point/kijunhou_kaisetsu/article20.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tochigi-roudoukyoku/hourei_seido_tetsuzuki/roudoukijun_keiyaku/roukijou/roukihou_point/kijunhou_kaisetsu/article20.html</a></li>
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
            <li>厚生労働省「令和７年４月以降に教育訓練等を受ける場合、給付制限が解除され、基本手当を受給できます」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "労働法とは｜労働三法と主要18法令の一覧", href: "/knowledge/labor-law/" },
              { name: "依願退職とは｜辞職・合意退職・解雇との違い", href: "/knowledge/igan-taishoku/" },
              { name: "退職証明書とは｜記載事項・請求期限・離職票との違い", href: "/knowledge/taishoku-shomeisho/" },
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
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
