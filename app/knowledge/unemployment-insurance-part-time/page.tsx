import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "失業保険受給中のアルバイトは何時間まで？1日4時間・週20時間の基準と減額の計算例【2026年】";
const DESCRIPTION =
  "失業保険（基本手当）の受給中にアルバイトをした場合の扱いを、雇用保険法と厚生労働省・労働局の案内で整理しました。1日4時間以上は就労、4時間未満は収入に応じた減額、週20時間以上は就職となる基準と、減額の試算表を掲載しています。";
const URL = "/knowledge/unemployment-insurance-part-time/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "three-types", label: "アルバイトの3つの区分（就職・就労・内職/手伝い）" },
  { id: "period", label: "待期・給付制限期間・支給期間中の扱いの違い" },
  { id: "formula", label: "4時間未満の収入による減額の計算式（雇用保険法第19条）" },
  { id: "simulation", label: "減額の試算表（当サイト作成）" },
  { id: "compare", label: "労働局・ハローワークの定義の比較表（当サイト作成）" },
  { id: "report", label: "失業認定申告書への記入のしかた" },
  { id: "fraud", label: "申告しなかった場合の不正受給（いわゆる3倍返し）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "失業保険を受給しながらアルバイトをしてもよいですか？",
    a: "雇用保険に加入しない条件（1週間の所定労働時間が20時間未満）であれば、基本手当と併せて受け取れます（ハローワーク新宿Q15）。ただし、働いた日は必ず失業認定申告書で申告します。1日4時間以上働いた日はその日の基本手当が支給されず、4時間未満の日は収入額に応じて減額される場合があります（厚生労働省Q&A Q36）。",
  },
  {
    q: "4時間ちょうど働いた日はどちらの扱いになりますか？",
    a: "ハローワーク神戸は「1日4時間以上（4時間ちょうどを含む）」を就労、「1日4時間未満（4時間ちょうどは含まない）」を内職等として案内しています。4時間ちょうどの日は就労として扱われ、その日の基本手当は支給されず後ろに繰り越されます。",
  },
  {
    q: "週20時間ちょうどの契約は就職になりますか？",
    a: "ハローワーク新宿・渋谷・池袋・神戸は、雇用保険に加入しない条件を「週20時間未満」とし、20時間未満には20時間を含まないと案内しています。週の所定労働時間が20時間ちょうどで31日以上の雇用見込みがあれば、就職として扱われます。",
  },
  {
    q: "給付制限期間中のアルバイトは基本手当に影響しますか？",
    a: "神奈川労働局のハローワークの案内では、給付制限期間中の就労等は基本手当の支給に影響しないとしています。ただし、週20時間以上の就労等を行った場合は就職となります。働いた日は、収入の有無にかかわらず、初回認定日と給付制限明けの最初の認定日に提出する失業認定申告書で申告します（厚生労働省Q&A Q35）。",
  },
  {
    q: "減額の計算に使う収入額は手取りですか？",
    a: "ハローワーク新宿の案内（令和8年8月版）では、収入額は通勤手当・超過勤務手当・深夜手当等の各種手当を含み、税金が引かれる前の額面の金額（総支給額）を指すとしています。",
  },
  {
    q: "申告しなかった場合はどうなりますか？",
    a: "不正受給として、不正の行為があった日以降の基本手当は支給されず、不正に受給した額の返還に加えて、その2倍に相当する額以下の納付を命じられる場合があります（雇用保険法第10条の4・第34条）。厚生労働省は、返還と合わせて「いわゆる3倍返し」と説明しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// アルバイトの3つの区分（厚生労働省Q&A Q24・Q36、ハローワーク新宿Q15〜Q17、神奈川労働局ハローワーク リーフレット（R7.10）、2026年12月11日確認）
const typeRows: { kind: string; rule: string; effect: string }[] = [
  {
    kind: "就職",
    rule: "週の所定労働時間が20時間以上で31日以上の雇用見込みがある（雇用保険の被保険者となる）場合。契約期間7日以上・週20時間以上・週4日以上の契約で就労が継続している期間も就職とされます",
    effect: "就職している期間は基本手当を受給できません（実際に仕事をしていない日も含む）。条件を満たせば再就職手当の対象になります",
  },
  {
    kind: "就労",
    rule: "1日の労働時間が4時間以上（4時間ちょうどを含む）の日。自営の準備、家業の手伝い、請負、在宅の内職、ボランティアも原則として4時間以上なら就労です",
    effect: "その日の基本手当は支給されません。支給されなかった日数分は残日数として残り、受給期間内であれば後で受け取れます",
  },
  {
    kind: "内職・手伝い（短時間就労）",
    rule: "1日の労働時間が4時間未満の日（雇用保険の被保険者となる場合を除く）",
    effect: "その日の基本手当は支給されますが、収入額に応じて減額または不支給になる場合があります。減額されても所定給付日数からは差し引かれます",
  },
];

// 減額の試算（当サイト作成、2026年12月11日）
// 前提：60歳未満、令和8年8月1日以降の控除額1,429円。賃金日額と基本手当日額の組合せは厚生労働省「雇用保険の基本手当日額の変更」別添1の例（6,000円→4,683円、9,000円→6,013円）とハローワーク新宿の計算例（10,000円→6,307円）を使用
const simCases: { label: string; wage: number; daily: number; threshold: number; cap: number }[] = [
  { label: "ケースA", wage: 6000, daily: 4683, threshold: 1546, cap: 6229 },
  { label: "ケースB", wage: 9000, daily: 6013, threshold: 2616, cap: 8629 },
  { label: "ケースC", wage: 10000, daily: 6307, threshold: 3122, cap: 9429 },
];

const simRows: { income: number; a: string; b: string; c: string }[] = [
  { income: 1500, a: "4,683円（減額なし）", b: "6,013円（減額なし）", c: "6,307円（減額なし）" },
  { income: 3000, a: "3,229円（1,454円減額）", b: "5,629円（384円減額）", c: "6,307円（減額なし）" },
  { income: 4500, a: "1,729円（2,954円減額）", b: "4,129円（1,884円減額）", c: "4,929円（1,378円減額）" },
  { income: 6000, a: "229円（4,454円減額）", b: "2,629円（3,384円減額）", c: "3,429円（2,878円減額）" },
];

// 当サイト作成：労働局・ハローワークの案内の比較（2026年12月11日確認）
const compareRows: { src: string; work: string; naishoku: string; job: string; other: string }[] = [
  {
    src: "厚生労働省「Q&A～労働者の皆様へ（基本手当、再就職手当）～」Q24・Q35・Q36",
    work: "時間の基準の記載なし（仕事をした日は支給対象とならない場合があると記載）",
    naishoku: "収入額により減額される場合があると記載",
    job: "被保険者となる期間（原則週20時間以上・31日以上の雇用見込み）、または7日以上の契約で週20時間以上かつ週4日以上の就労が継続している期間",
    other: "給付制限期間中のアルバイトも、収入の有無にかかわらず申告が必要",
  },
  {
    src: "神奈川労働局 ハローワーク リーフレット「雇用保険受給者のみなさまへ」（R7.10）",
    work: "雇用されて1日4時間以上。自営の準備・家業・請負・在宅の内職・ボランティアも原則4時間以上",
    naishoku: "原則1日4時間未満。自営・内職等で4時間以上でも、1日当たりの収入額が賃金日額の最低額未満の場合を含む",
    job: "原則、週20時間以上の就労等。自営業を営むこと（事前準備を含む）、役員就任も就職となることがある",
    other: "給付制限期間中の就労等は支給に影響しない（週20時間以上は就職）。報酬をまだ受け取っていない手伝いも申告が必要",
  },
  {
    src: "東京：ハローワーク新宿「失業給付の受給に関するQ＆A」Q15〜Q17、記載例・減額計算式（R8.8）",
    work: "1日4時間以上。カレンダーに○を付け、収入の申告は不要",
    naishoku: "1日4時間未満。カレンダーに×を付け、収入があった直後の認定日に収入日・収入額・何日分かを記入",
    job: "雇用契約上、週の所定労働時間が20時間以上かつ31日以上の雇用見込み（実働が週20時間未満でも契約で判断）",
    other: "20時間未満には20時間を含まない。手続き当日に4時間以上の仕事の予定があると受給資格決定を行えない",
  },
  {
    src: "東京：ハローワーク渋谷・池袋「よくあるご質問」",
    work: "1日4時間以上は就労として、その日の支給はなし（残日数として残る）",
    naishoku: "1日4時間未満は収入額により「減額」「不支給」「影響なく支給」のいずれか",
    job: "契約上、週の所定労働時間が20時間以上かつ31日以上の雇用見込み",
    other: "待期期間を「申請を行った日から就労をしていない日が通算7日間に達しない期間」と説明",
  },
  {
    src: "兵庫：ハローワーク神戸「失業保険受給中の方」",
    work: "1日4時間以上（4時間ちょうどを含む）",
    naishoku: "1日4時間未満（4時間ちょうどは含まない）。給料が入り次第、減額または繰り越し",
    job: "アルバイト等の名目を問わず週20時間以上の勤務（週20時間未満には20時間ちょうどを含まない）",
    other: "認定期間28日のうち3日就労した場合は25日分を支給し、3日分は後に繰り越す例を掲載",
  },
  {
    src: "愛知労働局 リーフレット「失業等給付は正しく受給しましょう」",
    work: "時間の基準の記載なし。パート・アルバイト・日雇・試用・見習・研修も就労に含むと記載",
    naishoku: "内職・手伝いは収入がない場合も申告が必要と記載",
    job: "記載なし（就職年月日を正確に記入するよう案内）",
    other: "「臨時だった」「試用期間中だった」などの理由で申告しないと不正受給になる例を掲載",
  },
];

export default function UnemploymentInsurancePartTimePage() {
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
          { name: "失業保険受給中のアルバイト" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          失業保険受給中のアルバイトは何時間まで？1日4時間・週20時間の基準と減額の計算例
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】失業保険の受給中にアルバイトをしてよいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              雇用保険に加入しない条件（1週間の所定労働時間が20時間未満）のアルバイトであれば、基本手当を受給しながら働くことができます。ただし、働いた日は収入の有無にかかわらず失業認定申告書で申告する必要があり、1日の労働時間によって扱いが変わります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・1日4時間以上働いた日は「就労」として、その日の基本手当は支給されず、受給期間内で後ろに繰り越されます</li>
              <li>・1日4時間未満の日は「内職・手伝い」として、1日の収入が「賃金日額×80%−基本手当日額＋1,429円」を超えた分だけ減額されます（控除額1,429円は令和8年8月1日以降の額）</li>
              <li>・週20時間以上かつ31日以上の雇用見込みがある契約は「就職」となり、基本手当の受給は終わります</li>
              <li>・当サイトの試算では、賃金日額6,000円の方は1日の収入が1,546円を超えると減額が始まり、賃金日額10,000円の方は3,122円までは減額されません</li>
              <li>・申告しないと不正受給となり、返還に加えて最大で受給額の2倍の納付を命じられる場合があります（雇用保険法第10条の4）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職活動中の生活費を補うために、失業保険（雇用保険の基本手当）を受け取りながら短時間のアルバイトを考える方は少なくありません。本記事では、雇用保険法の条文を e-Gov 法令API（v2）で確認したうえで、厚生労働省のQ&Aと、東京・神奈川・兵庫・愛知の労働局・ハローワークが公開している案内を当サイトで読み比べ、アルバイトをした日の扱いと減額の計算に絞って整理しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          受給要件、給付制限、所定給付日数などの基本は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>で、週20時間以上の仕事に就いた場合の手当は<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "雇用保険法 第10条の4・第19条・第21条・第33条・第34条、雇用保険法施行規則 第29条（e-Gov 法令API v2）",
            "厚生労働省「雇用保険の基本手当日額の変更」（令和8年7月31日公表・別添資料）、厚生労働省「Q&A～労働者の皆様へ（基本手当、再就職手当）～」",
            "ハローワークインターネットサービス「雇用保険の具体的な手続き」「不正受給の典型例」",
            "ハローワーク新宿・渋谷・池袋（東京）、神奈川労働局ハローワーク、ハローワーク神戸（兵庫）、愛知労働局の案内",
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

        <section id="three-types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">アルバイトの3つの区分（就職・就労・内職/手伝い）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            受給中の仕事は、契約の内容と1日の労働時間によって「就職」「就労」「内職・手伝い」の3つに分けて扱われます。パート・アルバイト・日雇・試用期間・研修といった名称は区分に関係せず、契約上の所定労働時間と実際に働いた時間で判断されます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>判断の基準</th>
                  <th className={th}>基本手当への影響</th>
                </tr>
              </thead>
              <tbody>
                {typeRows.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.rule}</td>
                    <td className={td}>{r.effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「Q&A～労働者の皆様へ（基本手当、再就職手当）～」Q24・Q36、ハローワーク新宿「失業給付の受給に関するQ＆A」Q15〜Q17、神奈川労働局ハローワーク リーフレット「雇用保険受給者のみなさまへ」（R7.10）、ハローワーク神戸「失業保険受給中の方」（いずれも2026年12月11日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            「1日4時間」「週20時間」という基準は雇用保険法の条文に書かれた数字ではなく、ハローワークが失業の認定で用いている運用上の基準です。ハローワーク新宿は、実際に働いた時間が週20時間未満であっても、雇用契約上の所定労働時間が週20時間以上で31日以上の雇用見込みがあれば就職扱いになるとし、パートやアルバイトという名称だけで判断せず、労働条件通知書や雇用契約書を確認するよう求めています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            就労した日の基本手当は「なくなる」のではなく、残日数として後ろに回ります。ただし、受給期間（原則として離職日の翌日から1年間）を過ぎると残日数があっても受け取れません。ハローワーク池袋は、受給期間満了日が近い方は所定給付日数分を受給できない場合があると案内しています。就労日が多くなる働き方を予定している方は、受給期間満了日を受給資格者証で確認しておくと安心です。
          </p>
        </section>

        <section id="period" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">待期・給付制限期間・支給期間中の扱いの違い</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">待期（受給資格決定日から通算7日間）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第21条は、離職後最初に求職の申込みをした日以後、失業している日が通算して7日に満たない間は基本手当を支給しないと定めています。ハローワーク渋谷・池袋は、待期期間を「失業給付の申請を行った日から就労をしていない日が通算7日間に達しない期間」と説明しています。このため、待期中に働いた日は7日に数えられず、その分だけ待期の満了が遅れると当サイトでは読み取っています。また、ハローワーク新宿は、手続き当日に4時間以上の仕事の予定がある場合は受給資格決定の手続きを行えないため、日を改めて来所するよう案内しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">給付制限期間（自己都合退職の場合）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第33条は、正当な理由がない自己都合退職などの場合、待期の満了後「一箇月以上三箇月以内の間で公共職業安定所長の定める期間」は基本手当を支給しないと定めています。厚生労働省のQ&A（Q20）によると、給付制限は退職日が令和7年4月1日以降であれば原則1か月、同年3月31日以前であれば原則2か月です。退職日から遡って5年間に2回以上正当な理由なく自己都合退職して受給資格決定を受けた場合と、重責解雇の場合は3か月です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、ハローワークインターネットサービス「雇用保険の具体的な手続き」には、2026年12月11日時点で「待期期間満了後2か月間」という記載が残っています。令和7年4月1日以降に退職した方は、厚生労働省Q&Aの「原則1か月」と、受給資格者証に記載された給付制限期間をご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給付制限期間中のアルバイトについて、神奈川労働局のハローワークは、就労等は基本手当の支給に影響しないものの、週20時間以上の就労等を行った場合は就職となると案内しています。厚生労働省のQ&A（Q35）は、給付制限期間中に働いた日を、収入の有無にかかわらず、初回認定日と給付制限明けの最初の認定日に提出する失業認定申告書で正確に申告するよう求めています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">支給期間中（給付制限の明けた後）</h3>
          <p className="text-slate-600 leading-relaxed">
            支給の対象となる期間に働いた場合は、前の節の3つの区分に従って、就労日は繰り越し、内職・手伝いの日は収入に応じて減額されます。減額の計算方法は次の節でご説明します。
          </p>
        </section>

        <section id="formula" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">4時間未満の収入による減額の計算式（雇用保険法第19条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第19条第1項は、失業の認定に係る期間中に自己の労働によって収入を得た場合、その収入の基礎となった日数（基礎日数）分の基本手当を、次のように扱うと定めています。「収入の1日分」は、収入の総額を基礎日数で割った額です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>（収入の1日分 − 控除額）＋ 基本手当日額 が 賃金日額の80% 以下：基本手当日額を全額支給（第1号）</li>
            <li>上記の合計額が賃金日額の80%を超える：超えた額（超過額）を基本手当日額から差し引いて支給（第2号）</li>
            <li>超過額が基本手当日額以上：その日の基本手当は支給しない（第3号）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            控除額は、条文上は1,282円と書かれていますが、同条第2項により毎年度の平均給与額の変動に応じて8月1日に改定されます。厚生労働省の「雇用保険の基本手当日額の変更」（令和8年7月31日公表）によると、令和8年8月1日以降の控除額は1,429円（改定前は1,391円）です。ハローワーク新宿は、この式を次の形で案内しています。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-4 text-sm text-slate-700 leading-7">
            <p>減額が始まる1日の収入額 ＝ 賃金日額 × 0.8 − 基本手当日額 ＋ 1,429円</p>
            <p>減額される額 ＝ 1日の収入額 − 上の額（基本手当日額以上になる場合は不支給）</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の資料には、賃金日額7,000円・基本手当日額5,201円（60歳未満）の方が、28日間の認定期間中に2日間内職して6,000円を得た場合の例が載っています。1日当たりの減額分は〔（6,000円÷2−1,429円）＋5,201円〕−7,000円×80%＝1,172円で、認定期間の支給額は5,201円×26日＋（5,201円−1,172円）×2日＝143,284円です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            ここでいう収入額について、ハローワーク新宿は、通勤手当・超過勤務手当・深夜手当等の各種手当を含む、税金が引かれる前の額面の金額（総支給額）を指すと案内しています。また、実際に減額されるのは収入額を申告した認定日の入金時で、認定日の時点で収入額や勤務日が分からない場合は認定のみ行い、入金は保留になるとしています。賃金日額と基本手当日額は、受給資格者証に記載されています。
          </p>
        </section>

        <section id="simulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">減額の試算表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金日額によって、どの程度の収入から減額が始まるかは大きく異なります。当サイトでは、雇用保険法第19条の式と令和8年8月1日以降の控除額1,429円を使い、3つのケースで4時間未満の内職・手伝いをした日1日当たりの支給額を試算しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>前提</th>
                  <th className={th}>賃金日額</th>
                  <th className={th}>基本手当日額</th>
                  <th className={th}>減額が始まる1日の収入</th>
                  <th className={th}>減額後の「支給額＋収入」の上限</th>
                </tr>
              </thead>
              <tbody>
                {simCases.map((c) => (
                  <tr key={c.label}>
                    <td className={td}>{c.label}</td>
                    <td className={td}>{c.wage.toLocaleString()}円</td>
                    <td className={td}>{c.daily.toLocaleString()}円</td>
                    <td className={td}>{c.threshold.toLocaleString()}円</td>
                    <td className={td}>{c.cap.toLocaleString()}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>1日の収入（額面）</th>
                  <th className={th}>ケースA（賃金日額6,000円）</th>
                  <th className={th}>ケースB（賃金日額9,000円）</th>
                  <th className={th}>ケースC（賃金日額10,000円）</th>
                </tr>
              </thead>
              <tbody>
                {simRows.map((r) => (
                  <tr key={r.income}>
                    <td className={td}>{r.income.toLocaleString()}円</td>
                    <td className={td}>{r.a}</td>
                    <td className={td}>{r.b}</td>
                    <td className={td}>{r.c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日）。前提：60歳未満、令和8年8月1日以降の控除額1,429円。賃金日額と基本手当日額の組合せは、厚生労働省「雇用保険の基本手当日額の変更」別添1の例（賃金日額6,000円→4,683円、9,000円→6,013円）と、ハローワーク新宿の計算例（10,000円→6,307円）を用いています。表の金額は内職・手伝いをした日1日分の基本手当で、1日4時間以上働いた日（就労）には当てはまりません。実際の支給額は管轄のハローワークの認定によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">試算から、次の2点が読み取れます。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>賃金日額が低い方ほど、少ない収入で減額が始まります。厚生労働省の資料（別添2）では、60歳未満の方は賃金日額5,480円以下で給付率が80%となるため、この範囲の方は「賃金日額×0.8−基本手当日額」がほぼ0円となり、1日の収入が控除額1,429円前後を超えると減額が始まる計算になります</li>
            <li>減額が始まった後は、1日の「基本手当＋収入」の合計が「賃金日額×80%＋1,429円」で頭打ちになります。たとえばケースBでは、1日の収入が3,000円でも6,000円でも、合計は8,629円で変わりません。収入を増やしても手元の合計額が増えない範囲がある点にご注意ください</li>
          </ul>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働局・ハローワークの定義の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「就労」と「内職・手伝い」の区別は全国で共通していますが、案内の書き方には違いがあります。当サイトでは、厚生労働省のQ&Aと、東京・神奈川・兵庫・愛知の労働局・ハローワークの案内を2026年12月11日に確認し、記載を一覧にしました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>案内元</th>
                  <th className={th}>就労の定義</th>
                  <th className={th}>内職・手伝いの定義</th>
                  <th className={th}>就職の基準</th>
                  <th className={th}>その他の記載</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.src}>
                    <td className={td}>{r.src}</td>
                    <td className={td}>{r.work}</td>
                    <td className={td}>{r.naishoku}</td>
                    <td className={td}>{r.job}</td>
                    <td className={td}>{r.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日確認）。各案内の記載を要約しており、記載がないことは「その取扱いをしない」ことを意味しません。各ページのURLは出典一覧に記載しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">比較の結果、当サイトでは次の3点を、管轄のハローワークで確認しておく価値がある項目と考えています。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>4時間ちょうど・週20時間ちょうどの扱い：境界の扱いを明記していたのはハローワーク神戸（4時間ちょうどは就労、20時間ちょうどは就職側）と、ハローワーク新宿・渋谷・池袋（20時間未満に20時間を含まない）でした</li>
            <li>自営・内職で4時間以上働いたが収入が少ない日：神奈川労働局のハローワークのリーフレットのみ、1日当たりの収入額が賃金日額の最低額未満であれば「短時間就労または手伝い」として扱うと記載していました。賃金日額の最低額は、厚生労働省の資料（別添2）では令和8年8月1日以降3,203円です</li>
            <li>収入のない手伝い・ボランティア：神奈川（報酬の有無にかかわらず申告）、愛知（収入がない場合も申告）、神戸（ボランティアも収入の有無にかかわらず申告）が明記しています。無償であっても申告の対象です</li>
          </ul>
        </section>

        <section id="report" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">失業認定申告書への記入のしかた</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第19条第3項と同法施行規則第29条第1項により、受給資格者は自己の労働によって収入を得たときは、収入を得るに至った日の後の最初の失業の認定日に、失業認定申告書で届け出なければなりません。ハローワーク新宿の記載例では、次のように記入します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>失業認定申告書の余白（右上）に、働いた会社名、働いた日付、1日の勤務時間数を記入します</li>
            <li>カレンダーの働いた日に、4時間以上なら「○」、4時間未満なら「×」を記入します</li>
            <li>×を付けた日は、実際に収入があった直後の認定日に、収入があった日、収入額、何日分の収入かを記入します。○の日は収入の申告は不要です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            ハローワーク神戸は、窓口での申告に備えて、働いた日、日ごとの労働時間、会社名、給与の締め日・支給日、4時間未満で働いた日の収入額をメモで持参するよう案内しています。給与の支給が認定日より後になる場合でも、働いた日の申告は省略できません。ハローワーク新宿は、申告内容に疑義がある場合は支払いを一旦保留し、採用証明書・雇用契約書・労働条件通知書等の提出を求めることがあるとしています。
          </p>
        </section>

        <section id="fraud" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">申告しなかった場合の不正受給（いわゆる3倍返し）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークインターネットサービス「不正受給の典型例」は、就職や就労（パートタイマー、アルバイト、派遣就業、試用期間、研修期間、日雇などを含む）をしたのに失業認定申告書に記さなかった場合や、内職・手伝いをした事実と収入を記さなかった場合を不正受給の例に挙げています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>支給停止：偽りその他不正の行為により支給を受け、または受けようとした日以後、基本手当は支給されません（雇用保険法第34条第1項）</li>
            <li>返還命令：支給した失業等給付の全部または一部の返還を命じられます（同法第10条の4第1項）</li>
            <li>納付命令：不正の行為により支給を受けた額の2倍に相当する額以下の金額の納付を命じられる場合があります（同項）。返還分と合わせて「いわゆる3倍返し」と呼ばれています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            愛知労働局のリーフレットは、このほか延滞金が課されることや、詐欺罪として刑罰に処せられる場合があることも案内しています。短時間であっても、収入がなくても、試用期間中であっても申告が必要です。判断に迷う働き方をした場合は、認定日に窓口で相談してください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>基本手当の受給要件・給付制限・受給期間：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>受給手続きで持参する書類：<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link></li>
            <li>週20時間以上の仕事に就いた場合：<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link></li>
            <li>受給中に配偶者の扶養に入れるか：<Link href="/knowledge/unemployment-insurance-fuyou/" className="text-blue-600 hover:underline">失業保険の受給中の扶養</Link></li>
            <li>基本手当と確定申告（基本手当には雇用保険法第12条により課税されません）：<Link href="/knowledge/unemployment-insurance-tax-return/" className="text-blue-600 hover:underline">失業保険をもらった年の確定申告</Link></li>
            <li>副業収入の税金：<Link href="/knowledge/side-job-tax/" className="text-blue-600 hover:underline">副業の確定申告</Link></li>
            <li>ハローワークでの求職申込み：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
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
            <li>e-Gov 法令API v2 雇用保険法（第10条の4・第12条・第19条・第21条・第33条・第34条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則（第29条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003</a></li>
            <li>厚生労働省「雇用保険の基本手当日額の変更」（令和8年7月31日）：<a href="https://www.mhlw.go.jp/stf/newpage_74837.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_74837.html</a></li>
            <li>同 別添資料（PDF）：<a href="https://www.mhlw.go.jp/content/11607000/001729233.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11607000/001729233.pdf</a></li>
            <li>厚生労働省「Q&A～労働者の皆様へ（基本手当、再就職手当）～」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000139508.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000139508.html</a></li>
            <li>ハローワークインターネットサービス「雇用保険の具体的な手続き」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html</a></li>
            <li>ハローワークインターネットサービス「不正受給の典型例」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_dishonesty.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_dishonesty.html</a></li>
            <li>東京労働局 ハローワーク新宿「失業給付の受給に関するQ＆A」：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/list/shinjuku/goriyoujikan_access/_121011_00002.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/list/shinjuku/goriyoujikan_access/_121011_00002.html</a></li>
            <li>ハローワーク新宿「就労、内職・手伝い等を行った場合の記載例」（PDF）：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/content/contents/002861404.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/content/contents/002861404.pdf</a></li>
            <li>ハローワーク新宿「内職・手伝いを行った場合の減額について」（PDF、R8.8）：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/content/contents/002877135.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/content/contents/002877135.pdf</a></li>
            <li>東京労働局 ハローワーク渋谷「よくあるご質問（受給手続きがお済みの方向け）」：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/list/shibuya/info/kyufukettei_00002.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/list/shibuya/info/kyufukettei_00002.html</a></li>
            <li>東京労働局 ハローワーク池袋「雇用保険受給資格者の皆様へ」：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/list/ikebukuro/ikebukuro_kyuufu_shitumon.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/list/ikebukuro/ikebukuro_kyuufu_shitumon.html</a></li>
            <li>神奈川労働局 ハローワーク リーフレット「雇用保険受給者のみなさまへ」（PDF、R7.10）：<a href="https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002713589.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002713589.pdf</a></li>
            <li>兵庫労働局 ハローワーク神戸「失業保険受給中の方」：<a href="https://jsite.mhlw.go.jp/hyogo-roudoukyoku/roudoukyoku/info_hellowork/kobe-hoken.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/hyogo-roudoukyoku/roudoukyoku/info_hellowork/kobe-hoken.html</a></li>
            <li>愛知労働局 リーフレット「失業等給付は正しく受給しましょう」（PDF）：<a href="https://jsite.mhlw.go.jp/aichi-roudoukyoku/content/contents/002780918.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aichi-roudoukyoku/content/contents/002780918.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "再就職手当の条件と支給額の計算例", href: "/knowledge/reemployment-allowance/" },
              { name: "失業保険の必要書類", href: "/knowledge/unemployment-insurance-documents/" },
              { name: "失業保険の受給中の扶養", href: "/knowledge/unemployment-insurance-fuyou/" },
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
