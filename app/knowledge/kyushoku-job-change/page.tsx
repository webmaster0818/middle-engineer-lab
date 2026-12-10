import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "休職中の転職活動｜傷病手当金の継続給付・退職日の注意点・転職先への伝え方を条文で整理【2026年】";
const DESCRIPTION =
  "休職中の転職活動を禁止する法律はありませんが、就業規則と傷病手当金の要件の確認が必要です。退職後も傷病手当金を受ける条件、失業保険の受給期間延長、標準報酬月額別の支給額の試算を、協会けんぽの案内と条文をもとに整理しました。";
const URL = "/knowledge/kyushoku-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "休職中の転職活動は法律で禁止されているか（就業規則との関係）" },
  { id: "matrix", label: "休職中の状態×転職活動の段階ごとに確認する制度と条文（当サイト作成）" },
  { id: "allowance", label: "傷病手当金の支給要件と、休職中に転職活動をする場合の注意点" },
  { id: "simulation", label: "標準報酬月額別の傷病手当金の試算表（当サイト作成）" },
  { id: "continue", label: "退職後も傷病手当金を受ける条件（資格喪失後の継続給付）" },
  { id: "unemployment", label: "退職のタイミングと失業保険（受給期間の延長）" },
  { id: "disclose", label: "転職先に休職を伝える義務と、源泉徴収票の記載事項" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "休職中に転職活動をするのは違法ですか？",
    a: "休職中の転職活動を禁止する法律の規定は確認できませんでした。日本国憲法第22条第1項は職業選択の自由を定めており、民法第627条第1項は、期間の定めのない雇用であれば労働者はいつでも解約の申入れができると定めています。ただし、勤務先の就業規則に休職中の遵守事項が定められている場合があるため、事前に確認してください。",
  },
  {
    q: "傷病手当金を受給しながら転職活動をしてもよいですか？",
    a: "協会けんぽは、仕事に就くことができない状態（労務不能）かどうかは、療養担当者の意見等をもとに被保険者の仕事の内容を考慮して判断するとしています。転職活動と労務不能の判断の関係について、協会けんぽの案内に明示した記載は確認できませんでした。活動を始める前に主治医・産業医に相談し、申請の扱いは加入している保険者にご確認ください。",
  },
  {
    q: "退職後も傷病手当金を受け取ることはできますか？",
    a: "資格喪失日の前日（退職日）まで継続して1年以上の被保険者期間（任意継続被保険者、共済組合の組合員である被保険者、国民健康保険に加入していた期間を除く）があり、資格喪失時に傷病手当金を受けているか受ける条件を満たしていれば、退職後も残りの期間について受けられます（健康保険法第104条、協会けんぽ）。協会けんぽは、退職日に出勤した場合は継続給付の条件を満たさないと案内しています。",
  },
  {
    q: "傷病手当金はいくらもらえますか？",
    a: "1日あたりの額は、支給開始日以前の継続した12か月間の各月の標準報酬月額を平均した額÷30日×2/3です（健康保険法第99条第2項、協会けんぽ）。たとえば12か月間の標準報酬月額がすべて36万円の場合、1日あたり8,000円、30日分で24万円が目安です。給与の支払いがある場合は差額のみ支給されます。",
  },
  {
    q: "傷病手当金を受けている間に失業保険も受け取れますか？",
    a: "雇用保険法第4条第3項は、失業を「労働の意思及び能力を有するにもかかわらず、職業に就くことができない状態」と定めており、ハローワークは病気やけがのためすぐには就職できないときは基本手当を受けられないと案内しています。病気やけがで引き続き30日以上働けない場合は、受給期間の延長を申請できます（延長は最長3年）。",
  },
  {
    q: "転職先に休職していたことを伝える義務はありますか？",
    a: "応募者が休職の事実を自ら申告する義務を定めた法律の規定は確認できませんでした。一方、病歴は個人情報保護法上の要配慮個人情報で、企業が取得するには原則として本人の同意が必要です（同法第20条第2項）。応募書類や面接で質問された場合に事実と異なる回答をすると、入社後に就業規則の「重要な経歴の詐称」に関する規定が問題になる可能性があるため、伝え方を事前に準備しておくことをおすすめします。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：休職中の状態×転職活動の段階ごとの確認事項（2026年12月11日確認）
const matrixRows: { stage: string; check: string; basis: string }[] = [
  {
    stage: "在籍・休職中 × 情報収集・応募・面接",
    check: "就業規則の休職規定と休職中の遵守事項。傷病手当金を受けている場合は、活動の可否を主治医・産業医に相談",
    basis: "厚生労働省モデル就業規則 第9条、健康保険法第99条第1項、協会けんぽ「傷病手当金」",
  },
  {
    stage: "在籍・休職中 × 応募書類・面接での説明",
    check: "休職の事実を自ら申告する法律上の義務の規定はない。質問への回答は事実に沿って行う。病歴の取得には本人の同意が原則必要",
    basis: "職業安定法第5条の5、個人情報保護法第20条第2項、モデル就業規則 第68条第2項第1号",
  },
  {
    stage: "在籍・休職中 × 内定・退職日の決定",
    check: "退職の申入れ時期、退職日に出勤しないこと、被保険者期間が継続して1年以上あるか",
    basis: "民法第627条第1項、モデル就業規則 第52条、健康保険法第104条、協会けんぽ よくあるご質問",
  },
  {
    stage: "休職期間の満了が近い",
    check: "休職期間満了で退職となる規定があるか、満了日（退職日）と入社日の関係",
    basis: "モデル就業規則 第9条第3項・第52条第1項第3号",
  },
  {
    stage: "退職後・療養継続 × 転職先が未定",
    check: "傷病手当金の継続給付、健康保険の切り替え（任意継続・国民健康保険）、雇用保険の受給期間延長の申請",
    basis: "健康保険法第36条・第104条、雇用保険法第20条第1項、雇用保険法施行規則第30条・第31条",
  },
  {
    stage: "退職後・働ける状態に回復 × 求職活動",
    check: "基本手当の受給要件（労働の意思と能力）、算定対象期間の延長（30日以上賃金を受けられなかった日数の加算）",
    basis: "雇用保険法第4条第3項・第13条第1項",
  },
  {
    stage: "転職先に入社後",
    check: "年末調整で前職の源泉徴収票を提出する場合がある。源泉徴収票の記載事項に休職の欄はない",
    basis: "所得税法第226条第1項、所得税法施行規則第93条、所得税法施行令第311条、健康保険法第62条",
  },
];

// 当サイト作成：傷病手当金の試算（健康保険法第99条第2項の端数処理による。2026年12月11日確認）
const simRows: { std: string; per30: string; daily: string; month: string }[] = [
  { std: "26万円（第20級）", per30: "8,670円", daily: "5,780円", month: "173,400円" },
  { std: "30万円（第22級）", per30: "10,000円", daily: "6,667円", month: "200,010円" },
  { std: "36万円（第25級）", per30: "12,000円", daily: "8,000円", month: "240,000円" },
  { std: "41万円（第27級）", per30: "13,670円", daily: "9,113円", month: "273,390円" },
  { std: "47万円（第29級）", per30: "15,670円", daily: "10,447円", month: "313,410円" },
  { std: "53万円（第31級）", per30: "17,670円", daily: "11,780円", month: "353,400円" },
  { std: "59万円（第33級）", per30: "19,670円", daily: "13,113円", month: "393,390円" },
  { std: "65万円（第35級）", per30: "21,670円", daily: "14,447円", month: "433,410円" },
];

export default function KyushokuJobChangePage() {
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
          { name: "休職中の転職活動" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          休職中の転職活動｜傷病手当金の継続給付・退職日の注意点・転職先への伝え方を条文で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】休職中に転職活動をしてもよいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              休職中の転職活動を禁止する法律の規定は確認できませんでした。ただし、勤務先の就業規則と、傷病手当金を受けている場合はその支給要件（療養のため仕事に就くことができないこと）との関係を確認する必要があります。療養中の活動の可否は、主治医・産業医にご相談ください。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・退職後も傷病手当金を受けるには、退職日まで継続して1年以上の被保険者期間があり、退職時に受給中または受給の条件を満たしていることが必要です（健康保険法第104条）</li>
              <li>・協会けんぽは、退職日に出勤した場合は継続給付の条件を満たさないと案内しています</li>
              <li>・傷病手当金の1日あたりの額は、支給開始日以前12か月間の標準報酬月額の平均÷30日×2/3です。標準報酬月額36万円の場合、1日8,000円が目安です</li>
              <li>・病気やけがで引き続き30日以上働けない間は失業保険（基本手当）を受けられませんが、受給期間を最長3年延長できます</li>
              <li>・転職先に休職の事実を自ら申告する法律上の義務の規定は確認できませんでしたが、質問には事実に沿って回答することをおすすめします</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          休職中に転職を考える場合、在籍している会社のルール、健康保険の傷病手当金、雇用保険の基本手当、転職先への説明という複数の制度が関わります。本記事では、全国健康保険協会（協会けんぽ）の傷病手当金の案内、ハローワークインターネットサービス、厚生労働省のモデル就業規則（令和7年12月版）を確認し、健康保険法・雇用保険法などの条文は e-Gov 法令API（v2）で原文を取得して整理しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は制度の一般的な説明です。療養や就労の可否といった健康・医療に関する判断は、必ず主治医・産業医にご相談ください。休職するか転職するかの判断のしかたは<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">エンジニアの燃え尽き症候群と転職判断</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "全国健康保険協会（協会けんぽ）「傷病手当金」「よくあるご質問（傷病手当金）」",
            "健康保険法 第36条・第40条・第62条・第99条・第104条・第108条（e-Gov 法令API v2）",
            "雇用保険法 第4条・第13条・第20条、雇用保険法施行規則 第30条・第31条（e-Gov 法令API v2）、ハローワークインターネットサービス「基本手当について」",
            "厚生労働省「モデル就業規則（令和7年12月）」、民法第627条、職業安定法第5条の5、個人情報保護法第20条、所得税法第226条ほか（e-Gov 法令API v2）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">休職中の転職活動は法律で禁止されているか（就業規則との関係）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで確認した範囲では、在籍中や休職中の転職活動を禁止する法律の規定はありませんでした。日本国憲法第22条第1項は「何人も、公共の福祉に反しない限り、居住、移転及び職業選択の自由を有する」と定めています。また、民法第627条第1項は、期間の定めのない雇用であれば、各当事者はいつでも解約の申入れをすることができ、申入れの日から2週間を経過すると雇用が終了すると定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            休職の制度そのものは法律ではなく、各社の就業規則で定められます。厚生労働省のモデル就業規則（令和7年12月版）の解説は、休職を「業務外での疾病等主に労働者側の個人的事情により相当長期間にわたり就労を期待し得ない場合に、労働者としての身分を保有したまま一定期間就労義務を免除する特別な扱い」と説明し、休職の定義、期間の制限、復職等については「労基法に定めはありません」としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-2">モデル就業規則の規程例のうち、休職中の転職に関わる主な条項は次のとおりです。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>第9条第1項第1号：業務外の傷病による欠勤が一定期間を超え、なお療養を継続する必要があるため勤務できないときは、所定の期間休職とする（期間は各社が定める空欄）</li>
            <li>第9条第3項：休職期間が満了してもなお傷病が治癒せず就業が困難な場合は、休職期間の満了をもって退職とする</li>
            <li>第43条第3項：休職期間中は、原則として賃金を支給しない（有給とするか無給とするかは各事業場で決めるとされています）</li>
            <li>第52条第1項第1号：退職を願い出て会社が承認したとき、または退職願を提出して一定日数を経過したときは退職とする</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            モデル就業規則はあくまで規程例であり、実際の休職期間、休職中の報告義務、復職の手続きは会社ごとに異なります。休職中に転職活動を始める前に、在籍している会社の就業規則で休職期間の満了日と休職中の遵守事項をご確認ください。
          </p>
        </section>

        <section id="matrix" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">休職中の状態×転職活動の段階ごとに確認する制度と条文（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            休職中の転職活動では、在籍中か退職後か、療養を続けているか働ける状態かによって、確認すべき制度が変わります。当サイトでは、本記事で確認した条文と公的機関の案内を、状態と活動の段階ごとに対応させて一覧にしました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>状態 × 段階</th>
                  <th className={th}>確認すること</th>
                  <th className={th}>根拠となる条文・案内</th>
                </tr>
              </thead>
              <tbody>
                {matrixRows.map((r) => (
                  <tr key={r.stage}>
                    <td className={td}>{r.stage}</td>
                    <td className={td}>{r.check}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日確認）。条文は e-Gov 法令API v2 で取得した現行の原文、モデル就業規則は厚生労働省の令和7年12月版によります。モデル就業規則の条項は規程例であり、実際の取扱いは勤務先の就業規則によります。</p>
        </section>

        <section id="allowance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">傷病手当金の支給要件と、休職中に転職活動をする場合の注意点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第99条第1項は、被保険者（任意継続被保険者を除く）が療養のため労務に服することができないときは、労務に服することができなくなった日から起算して3日を経過した日から、労務に服することができない期間、傷病手当金を支給すると定めています。協会けんぽは、支給の要件を次の4つとして案内しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>業務外の事由による病気やケガの療養のための休業であること（業務上・通勤災害によるものは労災保険の給付対象）</li>
            <li>仕事に就くことができないこと（療養担当者の意見等をもとに、被保険者の仕事の内容を考慮して判断）</li>
            <li>連続する3日間（待期）を含み4日以上仕事に就けなかったこと。待期には有給休暇や土日・祝日等の公休日も含まれます</li>
            <li>休業した期間について給与の支払いがないこと。給与が傷病手当金の額より少ない場合は差額が支給されます（健康保険法第108条第1項）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            支給期間は、同一の疾病または負傷に関して、支給を始めた日から通算して1年6か月です（健康保険法第99条第4項）。協会けんぽは、途中で出勤した期間がある場合も、支給開始日から通算して1年6か月まで支給されると図示しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">転職活動と「仕事に就くことができない」状態の関係</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽの「よくあるご質問」では、労務不能とは被保険者が今まで従事している業務ができない状態のことで、医師の意見及び被保険者の業務内容やその他の諸条件を考慮して判断するとされています。応募や面接などの転職活動がこの判断にどう影響するかについて、協会けんぽの案内に明示した記載は確認できませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このため当サイトでは、傷病手当金を受けている方が転職活動を始める場合は、まず主治医・産業医に活動の可否と程度を相談し、申請の扱いに不明な点があれば加入している協会けんぽの支部または健康保険組合に確認することをおすすめしています。申請書には主治医が記入する欄があり（協会けんぽ よくあるご質問 Q7）、療養の状況と活動の実態が食い違わないようにしておくことが大切です。
          </p>
        </section>

        <section id="simulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">標準報酬月額別の傷病手当金の試算表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽは、1日あたりの金額を「支給開始日以前の継続した12か月間の各月の標準報酬月額を平均した額÷30日×2/3」と案内しています。健康保険法第99条第2項は、30分の1の額は10円未満を四捨五入（5円未満切り捨て・5円以上切り上げ）し、その3分の2の額は1円未満を四捨五入（50銭未満切り捨て・50銭以上切り上げ）すると定めています。この計算式どおりに、当サイトで標準報酬月額ごとに試算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>12か月間の標準報酬月額の平均</th>
                  <th className={th}>÷30日（10円未満四捨五入）</th>
                  <th className={th}>1日あたりの支給額（×2/3）</th>
                  <th className={th}>30日分の目安</th>
                </tr>
              </thead>
              <tbody>
                {simRows.map((r) => (
                  <tr key={r.std}>
                    <td className={td}>{r.std}</td>
                    <td className={td}>{r.per30}</td>
                    <td className={td}>{r.daily}</td>
                    <td className={td}>{r.month}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日確認）。仮定：支給開始日以前の12か月間の標準報酬月額がすべて同じ額で、休業期間中に給与の支払いがない場合。等級は健康保険法第40条第1項の標準報酬月額等級区分によります。「30日分の目安」は1日あたりの額×30日で、実際の支給額は申請期間の日数（待期3日間を除く）によって変わります。協会けんぽの計算例（標準報酬月額の平均17万円で1日あたり3,780円）と同じ方法で計算しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            支給開始日以前の期間が12か月に満たない場合は、①支給開始日の属する月以前の直近の継続した各月の標準報酬月額の平均額と、②標準報酬月額の平均額（前年度9月30日における全被保険者の標準報酬月額の平均）のいずれか低い額で計算します。協会けんぽは②を、支給開始日が令和7年4月1日以降の方は32万円と案内しています（2026年12月11日確認）。②は年度ごとに見直されるため、支給開始日の時点の額を協会けんぽの案内でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            健康保険組合に加入している方は、組合の規約により付加給付が行われる場合があります（健康保険法第53条）。また、協会けんぽは、申請期間の初日の属する月までの12か月間に勤務先が変わった場合などは添付書類が必要になると案内しています。
          </p>
        </section>

        <section id="continue" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職後も傷病手当金を受ける条件（資格喪失後の継続給付）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            休職中に退職し、療養を続けながら次の仕事を探す場合に重要になるのが「資格喪失後の継続給付」です。健康保険法第104条は、資格を喪失した日の前日まで引き続き1年以上被保険者（任意継続被保険者または共済組合の組合員である被保険者を除く）であった方で、資格を喪失した際に傷病手当金の支給を受けているものは、被保険者として受けることができるはずであった期間、継続して同一の保険者から給付を受けることができると定めています。被保険者の資格は、事業所に使用されなくなった日の翌日（通常は退職日の翌日）に喪失します（同法第36条）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-2">協会けんぽの案内による条件は、次の2点です。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>資格喪失日の前日（退職日）までに、継続して1年以上の被保険者期間があること（任意継続被保険者、共済組合の組合員である被保険者、国民健康保険に加入していた期間を除く）</li>
            <li>資格喪失日の前日に、現に傷病手当金を受けているか、受けられる状態（業務外の療養のための休業・仕事に就くことができない・待期3日間の完成の3条件を満たしている）であること</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽの「よくあるご質問」は、退職日に出勤したときは継続給付を受ける条件を満たさないため、資格喪失後（退職日の翌日）以降の傷病手当金は支払えないと案内しています。退職日に挨拶や引き継ぎのために出勤すると継続給付を受けられなくなるため、退職日の過ごし方は会社と事前に調整してください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、協会けんぽは、一旦仕事に就くことができる状態になった場合は、その後さらに仕事に就くことができない状態になっても、傷病手当金は支給されないと案内しています。任意継続被保険者である期間中に発生した病気・ケガについては、傷病手当金は支給されません。資格喪失後に老齢厚生年金等を受けられるようになった場合は、原則として傷病手当金は支給されず、年金額の360分の1が傷病手当金の日額より低いときは差額が支給されます（健康保険法第108条第5項、協会けんぽ）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            退職後の健康保険を任意継続にするか国民健康保険にするかは<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続 vs 国保</Link>で、退職後に必要な手続きの期限は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>でご説明しています。
          </p>
        </section>

        <section id="unemployment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職のタイミングと失業保険（受給期間の延長）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第4条第3項は、失業を「被保険者が離職し、労働の意思及び能力を有するにもかかわらず、職業に就くことができない状態にあること」と定めています。ハローワークインターネットサービスも、病気やけがのためすぐには就職できないときは基本手当を受けることができないと案内しています。このため、退職後に療養を続けて傷病手当金の継続給付を受けている期間は、通常、基本手当は受けられません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">受給期間の延長</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本手当の受給期間は、原則として離職した日の翌日から1年間です（所定給付日数330日の方は1年と30日、360日の方は1年と60日）。ハローワークインターネットサービスによると、その間に病気、けが、妊娠、出産、育児等の理由により引き続き30日以上働くことができなくなったときは、働くことのできなくなった日数だけ受給期間を延長でき、延長できる期間は最長で3年間です（雇用保険法第20条第1項では、加算後の期間は最長4年）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>申請時期：引き続き30日以上職業に就くことができなくなった日の翌日以降、早期に申請するのが原則ですが、延長後の受給期間の最後の日までの間であれば申請できます（ハローワークインターネットサービス、雇用保険法施行規則第31条第3項）</li>
            <li>申請先・方法：住所または居所を管轄するハローワーク。代理人または郵送でも申請できます</li>
            <li>添付書類：医師の証明書その他の理由を証明できる書類と、受給資格者証（交付前は離職票）を添えて、受給期間延長等申請書を提出します（同規則第31条第1項）</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">長期の休職と受給資格（算定対象期間の加算）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本手当を受けるには、原則として離職の日以前2年間に被保険者期間が通算して12か月以上必要です。雇用保険法第13条第1項は、この2年間に疾病・負傷などの理由で引き続き30日以上賃金の支払を受けることができなかった場合は、その日数を2年に加算する（最長4年）と定めています。無給の休職が長く続いたまま退職する場合は、この加算の対象になるかを、離職票を持ってハローワークでご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            給付制限や所定給付日数など基本手当の全体像は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。退職の伝え方や引き継ぎの進め方は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link>をご覧ください。
          </p>
        </section>

        <section id="disclose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先に休職を伝える義務と、源泉徴収票の記載事項</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">法律上の一般的な整理</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            応募者が休職の事実や病歴を応募先に自ら申告しなければならないと定めた法律の規定は、当サイトで確認した範囲ではありませんでした。一方、採用する側には次の規制があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>職業安定法第5条の5第1項：求人者等は、求職者の個人情報を収集する際は、業務の目的の達成に必要な範囲内で、目的を明らかにして収集しなければならない（本人の同意がある場合その他正当な事由がある場合を除く）</li>
            <li>個人情報保護法第20条第2項：病歴を含む要配慮個人情報は、法令に基づく場合などを除き、あらかじめ本人の同意を得ないで取得してはならない</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、応募書類や面接で経歴について質問された場合に事実と異なる回答をすると、入社後に問題となる可能性があります。厚生労働省のモデル就業規則は、懲戒解雇の事由の例として「重要な経歴を詐称して雇用されたとき」（第68条第2項第1号）を挙げています。何が「重要な経歴」に当たるかは個別の事情によるため、当サイトでは一概に判断できません。休職期間の説明のしかたは、<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間（ブランク）の説明方法</Link>を参考にしてください。体調面で配慮を求めたい事項がある場合は、内定後の条件確認の段階で伝える方法もあります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">源泉徴収票に記載される事項</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与の支払者は、年の途中で退職した方には退職の日以後1か月以内に源泉徴収票を交付しなければなりません（所得税法第226条第1項）。所得税法施行令第311条により、年の途中で就職した方の年末調整では前職の給与等も対象となるため、転職先から前職の源泉徴収票の提出を求められることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税法施行規則第93条が定める源泉徴収票の記載事項は、給与等の種類と合計額、給与所得控除後の金額、徴収された所得税の額、社会保険料の金額、控除対象配偶者・扶養親族に関する事項などで、休職の有無を記載する項目はありません。ただし、無給の休職期間がある場合は、その分だけ前職の支払金額は少なくなります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            傷病手当金は保険者（協会けんぽ・健康保険組合）が支給する保険給付で、健康保険法第62条により、保険給付として支給を受けた金品を標準として租税を課すことはできません。会社が支払う給与等ではないため、源泉徴収票の支払金額には含まれないと当サイトでは整理しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>休職と転職のどちらを選ぶかの判断：<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">エンジニアの燃え尽き症候群と転職判断</Link></li>
            <li>情報通信業のメンタルヘルス不調の統計：<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link></li>
            <li>基本手当の受給要件・給付制限・手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>退職後の健康保険の選び方：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続 vs 国保</Link></li>
            <li>休職期間の説明のしかた：<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間（ブランク）の説明方法</Link></li>
            <li>退職の申し出と引き継ぎ：<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link></li>
            <li>退職後の健康保険・年金・失業給付の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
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
            <li>全国健康保険協会（協会けんぽ）「傷病手当金」：<a href="https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/</a></li>
            <li>全国健康保険協会（協会けんぽ）「よくあるご質問 病気やケガで会社を休んだとき（傷病手当金）」：<a href="https://www.kyoukaikenpo.or.jp/faq/benefit/002/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/faq/benefit/002/</a></li>
            <li>ハローワークインターネットサービス「基本手当について」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html</a></li>
            <li>厚生労働省「モデル就業規則について」（令和7年12月版）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html</a>（全体版PDF：<a href="https://www.mhlw.go.jp/content/001620507.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001620507.pdf</a>）</li>
            <li>e-Gov 法令API v2 健康保険法（第36条・第40条・第53条・第62条・第99条・第104条・第108条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070</a></li>
            <li>e-Gov 法令API v2 雇用保険法（第4条・第13条・第20条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則（第30条・第31条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003</a></li>
            <li>e-Gov 法令API v2 日本国憲法（第22条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/321CONSTITUTION" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/321CONSTITUTION</a></li>
            <li>e-Gov 法令API v2 民法（第627条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089</a></li>
            <li>e-Gov 法令API v2 職業安定法（第5条の5）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141</a></li>
            <li>e-Gov 法令API v2 個人情報の保護に関する法律（第2条・第20条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/415AC0000000057" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/415AC0000000057</a></li>
            <li>e-Gov 法令API v2 所得税法（第226条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033</a></li>
            <li>e-Gov 法令API v2 所得税法施行令（第311条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/340CO0000000096" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/340CO0000000096</a></li>
            <li>e-Gov 法令API v2 所得税法施行規則（第93条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/340M50000040011" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/340M50000040011</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの燃え尽き症候群と転職判断｜休職と転職の見極め方", href: "/knowledge/burnout/" },
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "健康保険の任意継続 vs 国保【退職後の選び方】", href: "/knowledge/health-insurance/" },
              { name: "経歴の空白期間（ブランク）の説明方法【エンジニア転職】", href: "/knowledge/career-gap/" },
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
