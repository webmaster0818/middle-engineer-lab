import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "産休の法律｜労働基準法65条の産前6週・産後8週、解雇制限、出産手当金の計算と社会保険料免除を条文で整理【2026年】";
const DESCRIPTION =
  "産前産後休業は労働基準法第65条で定められ、産前6週間（多胎14週間）は請求により、産後8週間は原則として就業できません。解雇制限、不利益取扱いの禁止、出産手当金・出産育児一時金、社会保険料の免除を条文で整理し、出産予定日別の早見表を掲載しました。";
const URL = "/knowledge/maternity-leave-law/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "overview", label: "産休を定める法律の全体像" },
  { id: "lsa65", label: "労働基準法第65条：産前6週間・産後8週間" },
  { id: "calendar", label: "出産予定日別の産前・産後休業の早見表（当サイト作成）" },
  { id: "protection", label: "妊娠中・産後の就業制限と育児時間（第66条・第67条）" },
  { id: "dismissal", label: "解雇制限（労働基準法第19条）と不利益取扱いの禁止（男女雇用機会均等法第9条）" },
  { id: "allowance", label: "出産手当金：支給期間と計算方法（健康保険法第102条）" },
  { id: "allowance-table", label: "標準報酬月額別の出産手当金の試算表（当サイト算出）" },
  { id: "lumpsum", label: "出産育児一時金（健康保険法第101条・施行令第36条）" },
  { id: "premium", label: "産休中の社会保険料の免除" },
  { id: "penalty", label: "違反した場合の罰則と行政の措置" },
  { id: "jobchange", label: "転職・退職を考えている場合の確認事項" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "産休は何という法律で決まっていますか？",
    a: "産前産後休業は労働基準法第65条で定められています。同条第1項は、6週間（多胎妊娠の場合は14週間）以内に出産する予定の女性が休業を請求した場合に就業させてはならないと定め、第2項は、産後8週間を経過しない女性を就業させてはならないと定めています。休業中の所得補償（出産手当金）と保険料の免除は健康保険法・厚生年金保険法、休業を理由とする不利益取扱いの禁止は男女雇用機会均等法第9条に定められています。",
  },
  {
    q: "産前休業と産後休業の違いは何ですか？",
    a: "産前休業は本人が請求した場合に取得するもので、請求せずに出産直前まで働くこともできます。産後休業は請求の有無にかかわらず、出産の翌日から8週間は原則として就業できません。ただし、産後6週間を経過した後は、本人が請求し、医師が支障がないと認めた業務に就くことができます（労働基準法第65条第2項）。厚生労働省の母性健康管理のサイトは、出産日は産前休業に含まれると説明しています。",
  },
  {
    q: "出産手当金はいくらもらえますか？",
    a: "1日あたりの額は、支給開始日以前の直近12か月の標準報酬月額の平均額を30で割った額（10円単位に端数処理）の3分の2です（健康保険法第102条第2項・第99条第2項）。当サイトの試算では、12か月とも標準報酬月額が36万円の場合、1日8,000円、出産予定日に出産して98日間休んだ場合の合計は78万4,000円です。休業中に給与が支払われる場合は、その額との差額が支給されます。",
  },
  {
    q: "産休中の社会保険料はかかりますか？",
    a: "事業主が申出をすれば、産前産後休業を開始した日の属する月から、終了する日の翌日が属する月の前月まで、健康保険料と厚生年金保険料が本人負担分・事業主負担分とも免除されます（健康保険法第159条の3、厚生年金保険法第81条の2の2）。日本年金機構は、免除期間は将来の年金額の計算で保険料を納めた期間として扱われると案内しています。",
  },
  {
    q: "産休中に解雇されることはありますか？",
    a: "労働基準法第19条は、産前産後の女性が同法第65条により休業する期間とその後30日間の解雇を禁止しています（天災事変等で事業の継続が不可能となり行政官庁の認定を受けた場合などを除きます）。また、男女雇用機会均等法第9条第4項は、妊娠中と出産後1年を経過しない女性労働者に対する解雇を、事業主が妊娠・出産等を理由とする解雇でないことを証明しない限り無効と定めています。",
  },
  {
    q: "転職したばかりでも産休は取れますか？",
    a: "労働基準法第65条には、勤続期間や雇用形態による要件の定めはありません。厚生労働省の母性健康管理のサイトも、産前・産後休業は正社員、パート、派遣社員など働き方の違いに関係なくすべての女性労働者が対象であると説明しています。出産手当金は健康保険の被保険者であることが要件のため、加入している健康保険の保険者にご確認ください。育児休業は要件が異なるため、別途ご確認が必要です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成（2026年12月15日）。出産予定日に出産し、産前・産後休業を全期間取得した場合の計算。
// 協会けんぽ「産前産後期間一覧表」と同じ数え方（出産日は産前に含む・産後は出産の翌日から）で照合済み
const calendarRows: {
  due: string;
  pre: string;
  preMulti: string;
  post6: string;
  postEnd: string;
  dismissalEnd: string;
  premium: string;
}[] = [
  { due: "2027年1月15日", pre: "2026年12月5日", preMulti: "2026年10月10日", post6: "2027年2月27日", postEnd: "2027年3月12日", dismissalEnd: "2027年4月11日", premium: "2026年12月〜2027年2月（3か月）" },
  { due: "2027年3月31日", pre: "2027年2月18日", preMulti: "2026年12月24日", post6: "2027年5月13日", postEnd: "2027年5月26日", dismissalEnd: "2027年6月25日", premium: "2027年2月〜4月（3か月）" },
  { due: "2027年5月20日", pre: "2027年4月9日", preMulti: "2027年2月12日", post6: "2027年7月2日", postEnd: "2027年7月15日", dismissalEnd: "2027年8月14日", premium: "2027年4月〜6月（3か月）" },
  { due: "2027年7月31日", pre: "2027年6月20日", preMulti: "2027年4月25日", post6: "2027年9月12日", postEnd: "2027年9月25日", dismissalEnd: "2027年10月25日", premium: "2027年6月〜8月（3か月）" },
  { due: "2027年9月10日", pre: "2027年7月31日", preMulti: "2027年6月5日", post6: "2027年10月23日", postEnd: "2027年11月5日", dismissalEnd: "2027年12月5日", premium: "2027年7月〜10月（4か月）" },
  { due: "2027年11月30日", pre: "2027年10月20日", preMulti: "2027年8月25日", post6: "2028年1月12日", postEnd: "2028年1月25日", dismissalEnd: "2028年2月24日", premium: "2027年10月〜12月（3か月）" },
];

// 当サイト算出（2026年12月15日）。12か月とも同じ標準報酬月額の場合。協会けんぽの計算例（17万円→3,780円）で検算済み
const allowanceRows: { monthly: string; base: string; daily: string; total98: string }[] = [
  { monthly: "20万円", base: "6,670円", daily: "4,447円", total98: "43万5,806円" },
  { monthly: "26万円", base: "8,670円", daily: "5,780円", total98: "56万6,440円" },
  { monthly: "30万円", base: "10,000円", daily: "6,667円", total98: "65万3,366円" },
  { monthly: "36万円", base: "12,000円", daily: "8,000円", total98: "78万4,000円" },
  { monthly: "41万円", base: "13,670円", daily: "9,113円", total98: "89万3,074円" },
  { monthly: "50万円", base: "16,670円", daily: "11,113円", total98: "108万9,074円" },
  { monthly: "59万円", base: "19,670円", daily: "13,113円", total98: "128万5,074円" },
  { monthly: "65万円", base: "21,670円", daily: "14,447円", total98: "141万5,806円" },
];

// 協会けんぽ 令和8年度保険料額表（東京支部）の折半額（被保険者負担分）から当サイト集計（2026年12月15日）
const premiumRows: { monthly: string; under40: string; over40: string; pension: string; totalUnder40: string; totalOver40: string }[] = [
  { monthly: "30万円", under40: "14,775.0円＋345.0円", over40: "17,205.0円＋345.0円", pension: "27,450円", totalUnder40: "42,570円", totalOver40: "45,000円" },
  { monthly: "36万円", under40: "17,730.0円＋414.0円", over40: "20,646.0円＋414.0円", pension: "32,940円", totalUnder40: "51,084円", totalOver40: "54,000円" },
  { monthly: "41万円", under40: "20,192.5円＋471.5円", over40: "23,513.5円＋471.5円", pension: "37,515円", totalUnder40: "58,179円", totalOver40: "61,500円" },
  { monthly: "50万円", under40: "24,625.0円＋575.0円", over40: "28,675.0円＋575.0円", pension: "45,750円", totalUnder40: "70,950円", totalOver40: "75,000円" },
  { monthly: "59万円", under40: "29,057.5円＋678.5円", over40: "33,836.5円＋678.5円", pension: "53,985円", totalUnder40: "83,721円", totalOver40: "88,500円" },
  { monthly: "65万円", under40: "32,012.5円＋747.5円", over40: "37,277.5円＋747.5円", pension: "59,475円", totalUnder40: "92,235円", totalOver40: "97,500円" },
];

export default function MaternityLeaveLawPage() {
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
          { name: "産休の法律" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          産休の法律｜労働基準法65条の産前6週・産後8週、解雇制限、出産手当金の計算と社会保険料免除を条文で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】産休を定める法律</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              産休（産前産後休業）は、労働基準法第65条で定められています。出産予定日の6週間前（多胎妊娠は14週間前）から本人が請求すれば休業でき、出産の翌日から8週間は原則として就業できません。休業中の収入と保険料は健康保険法・厚生年金保険法、休業を理由とする解雇や不利益な取扱いの禁止は労働基準法第19条と男女雇用機会均等法第9条に定められています。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・産前は請求した場合の休業、産後8週間は強制的な休業です（産後6週間経過後は、本人の請求と医師の判断で就業可）</li>
              <li>・休業期間とその後30日間は解雇が禁止されています（労働基準法第19条）。違反には6か月以下の拘禁刑または30万円以下の罰金の定めがあります（同法第119条）</li>
              <li>・出産手当金は1日あたり「標準報酬月額の平均÷30」の3分の2です。標準報酬月額36万円なら1日8,000円、98日分で78万4,000円が目安です（当サイト算出）</li>
              <li>・出産育児一時金は1児につき50万円です（産科医療補償制度の加入機関で在胎週数22週以降に出産した場合。それ以外は48万8,000円）</li>
              <li>・産休中は健康保険料・厚生年金保険料が本人分・会社分とも免除されます。出産予定日によって免除月数は3か月または4か月になります（当サイト作成の早見表）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、産前産後休業に関する法律の条文を、e-Gov法令API v2で2026年12月15日時点の現行版を取得して確認し、厚生労働省・協会けんぽ・日本年金機構の案内とあわせて整理しています。出産予定日別の休業期間・保険料免除月の早見表と、標準報酬月額別の出産手当金の試算表は、当サイトで条文と協会けんぽの計算方法にもとづいて作成したものです。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          産休のあとに取得する育児休業中の賞与と保険料は<Link href="/knowledge/bonus-during-leave/" className="text-blue-600 hover:underline">休職中・育休中のボーナスと社会保険料</Link>で、育児休業から復帰した後の転職は<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "e-Gov 法令API v2：労働基準法 第12条・第19条・第39条・第65条〜第67条・第119条、男女雇用機会均等法 第9条・第15条・第17条・第18条・第35条・第36条、健康保険法 第43条の3・第99条・第101条〜第103条・第108条・第156条・第159条の3、健康保険法施行令 第36条、厚生年金保険法 第81条の2の2、国民年金法 第88条の2、育児・介護休業法 第6条",
            "厚生労働省 妊娠・出産をサポートする女性にやさしい職場づくりナビ「産前・産後の休業について」",
            "協会けんぽ「出産手当金」「出産育児一時金」「産前産後期間一覧表」「令和8年度保険料額表（東京支部）」",
            "日本年金機構「厚生年金保険料等の免除（産前産後休業・育児休業等期間）」「国民年金保険料の産前産後期間の免除制度」ほか",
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

        <section id="overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">産休を定める法律の全体像</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「産休」は法律上の略称ではなく、労働基準法第65条の産前・産後の休業を指す呼び方です。休業そのもの、休業中の収入、保険料、雇用の保護は、それぞれ別の法律で定められています。当サイトで条文を確認した結果を整理すると、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>法律・条文</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>産前・産後の休業</td>
                  <td className={td}>労働基準法第65条第1項・第2項</td>
                  <td className={td}>産前6週間（多胎14週間）は請求により休業、産後8週間は就業禁止（6週間経過後は例外あり）</td>
                </tr>
                <tr>
                  <td className={td}>妊産婦の労働時間等</td>
                  <td className={td}>労働基準法第65条第3項・第66条・第67条</td>
                  <td className={td}>軽易な業務への転換、時間外・休日労働・深夜業の制限、育児時間</td>
                </tr>
                <tr>
                  <td className={td}>解雇制限</td>
                  <td className={td}>労働基準法第19条</td>
                  <td className={td}>産前産後休業の期間とその後30日間は解雇禁止</td>
                </tr>
                <tr>
                  <td className={td}>不利益取扱いの禁止</td>
                  <td className={td}>男女雇用機会均等法第9条</td>
                  <td className={td}>妊娠・出産・産前産後休業等を理由とする解雇その他の不利益取扱いの禁止</td>
                </tr>
                <tr>
                  <td className={td}>休業中の所得補償</td>
                  <td className={td}>健康保険法第102条（出産手当金）</td>
                  <td className={td}>出産日（予定日後の出産は予定日）以前42日（多胎98日）から出産日後56日まで</td>
                </tr>
                <tr>
                  <td className={td}>出産費用</td>
                  <td className={td}>健康保険法第101条・同法施行令第36条（出産育児一時金）</td>
                  <td className={td}>48万8,000円（一定の要件で3万円以内を加算）</td>
                </tr>
                <tr>
                  <td className={td}>社会保険料</td>
                  <td className={td}>健康保険法第159条の3・厚生年金保険法第81条の2の2</td>
                  <td className={td}>事業主の申出により休業期間中の保険料を徴収しない</td>
                </tr>
                <tr>
                  <td className={td}>罰則</td>
                  <td className={td}>労働基準法第119条</td>
                  <td className={td}>第19条・第65条〜第67条の違反は6か月以下の拘禁刑または30万円以下の罰金</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月15日）。e-Gov法令API v2で取得した各法令の現行版（労働基準法：令和8年7月17日施行版、男女雇用機会均等法：令和8年10月1日施行版、健康保険法：令和8年10月1日施行版、厚生年金保険法：令和8年12月1日施行版）にもとづきます。
          </p>
        </section>

        <section id="lsa65" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働基準法第65条：産前6週間・産後8週間</h2>
          <p className="text-slate-600 leading-relaxed mb-4">労働基準法第65条の条文は次のとおりです（e-Gov法令API v2、令和8年7月17日施行の現行版）。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>第1項：「使用者は、六週間（多胎妊娠の場合にあつては、十四週間）以内に出産する予定の女性が休業を請求した場合においては、その者を就業させてはならない。」</li>
            <li>第2項：「使用者は、産後八週間を経過しない女性を就業させてはならない。ただし、産後六週間を経過した女性が請求した場合において、その者について医師が支障がないと認めた業務に就かせることは、差し支えない。」</li>
            <li>第3項：「使用者は、妊娠中の女性が請求した場合においては、他の軽易な業務に転換させなければならない。」</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">産前は「請求した場合」、産後は「強制」</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「妊娠・出産をサポートする女性にやさしい職場づくりナビ」は、産前については女性労働者が請求した場合に就業させてはならない期間であり、産後については6週間は強制的な休業で、6週間を経過した後は本人が請求し、医師が支障ないと認めた業務に就かせることは差し支えないと説明しています。同サイトは、産後休業の「出産」は妊娠4か月以上の分娩をいい、死産や流産も含まれること、出産日は産前休業に含まれることもあわせて説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">対象となる労働者</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            第65条には、勤続期間や雇用形態による要件の定めはありません。同サイトも、産前・産後休業は正社員、パート、派遣社員など働き方の違いに関係なく、すべての女性労働者が対象であるとしています。この点は、育児・介護休業法第6条第1項により、労使協定で引き続き雇用された期間が1年に満たない労働者などを対象外にできる育児休業とは異なります（育児休業の扱いは<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link>をご覧ください）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">産休中の賃金と年次有給休暇</h3>
          <p className="text-slate-600 leading-relaxed">
            第65条は休業中の賃金の支払いを義務付けていません。賃金が支払われない場合の所得補償は、後述する健康保険の出産手当金です。また、労働基準法第39条第10項は、産前産後の女性が第65条により休業した期間を、年次有給休暇の発生要件（全労働日の8割以上の出勤）の計算では出勤したものとみなすと定めています。同法第12条第3項は、平均賃金の計算でこの期間の日数と賃金を控除すると定めています。
          </p>
        </section>

        <section id="calendar" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出産予定日別の産前・産後休業の早見表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、2027年に出産予定の場合を例に、産前休業の開始日、産後休業の終了日、解雇制限が続く期間、社会保険料が免除される月を計算しました。出産予定日に出産し、産前休業を請求して産前・産後の全期間を休業した場合の計算です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>出産予定日（＝出産日）</th>
                  <th className={th}>産前休業の開始日（単胎・42日）</th>
                  <th className={th}>産前休業の開始日（多胎・98日）</th>
                  <th className={th}>本人の請求で就業できる最初の日（産後6週間経過後）</th>
                  <th className={th}>産後休業の終了日（産後56日目）</th>
                  <th className={th}>解雇制限の最終日（休業終了後30日間）</th>
                  <th className={th}>健康保険・厚生年金の保険料が免除される月（単胎）</th>
                </tr>
              </thead>
              <tbody>
                {calendarRows.map((r) => (
                  <tr key={r.due}>
                    <td className={td}>{r.due}</td>
                    <td className={td}>{r.pre}</td>
                    <td className={td}>{r.preMulti}</td>
                    <td className={td}>{r.post6}</td>
                    <td className={td}>{r.postEnd}</td>
                    <td className={td}>{r.dismissalEnd}</td>
                    <td className={td}>{r.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月15日）。計算方法：産前休業の開始日＝出産予定日を含めて42日（多胎98日）さかのぼった日、産後休業の終了日＝出産日の翌日から数えて56日目、就業できる最初の日＝出産日の翌日から数えて43日目、解雇制限の最終日＝産後休業終了日の翌日から数えて30日目。保険料の免除月は健康保険法第159条の3・厚生年金保険法第81条の2の2の「休業を開始した日の属する月から終了する日の翌日が属する月の前月まで」にあてはめました。産前・産後の日付は協会けんぽ「産前産後期間一覧表」と照合し、一致を確認しています。産後6週間の数え方は出産翌日起算として計算した目安です。実際に予定日と異なる日に出産した場合や、産前休業を請求しなかった場合、産後6週間経過後に復帰した場合は日付が変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            保険料の免除月数は、多くの場合3か月ですが、2027年9月10日予定の例のように産前休業の開始日が月末にあたると、その月も免除の対象となり4か月になります。産後休業の終了日が月末にあたる場合も、終了日の翌日が翌月になるため、終了月まで免除されます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            出産が予定日より遅れた場合、健康保険法第102条第1項は出産手当金の産前の期間を「出産の予定日」以前42日と定めているため、予定日から実際の出産日までの期間も支給対象になります（協会けんぽも、出産が予定日より遅れた期間について出産手当金が支給されると案内しています）。産後56日は実際の出産日の翌日から数えます。
          </p>
        </section>

        <section id="protection" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">妊娠中・産後の就業制限と育児時間（第66条・第67条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第64条の3は、妊娠中の女性と産後1年を経過しない女性を「妊産婦」と定義しています。産前産後休業の前後にも、妊産婦が請求した場合には次の制限があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>第66条第1項：変形労働時間制（第32条の2第1項・第32条の4第1項・第32条の5第1項）のもとでも、1週間・1日の法定労働時間を超えて労働させてはならない</li>
            <li>第66条第2項：第33条第1項・第3項と第36条第1項の規定にかかわらず、時間外労働をさせてはならず、又は休日に労働させてはならない</li>
            <li>第66条第3項：深夜業をさせてはならない</li>
            <li>第67条：生後満1年に達しない生児を育てる女性は、休憩時間のほか、1日2回各々少なくとも30分、生児を育てるための時間（育児時間）を請求できる</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            このほか、男女雇用機会均等法第17条は、母子保健法の保健指導・健康診査を受けるために必要な時間の確保を、第18条は、その指導事項を守るための勤務時間の変更・勤務の軽減等の措置を事業主に義務付けています。なお、同法は令和8年10月1日施行の改正で条文番号が変わっており、改正前はこの2つが第12条・第13条、妊娠・出産等に関するハラスメントの防止措置（現在の第15条）が第11条の3でした（e-Gov法令API v2の改正前後の版で確認）。
          </p>
        </section>

        <section id="dismissal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">解雇制限（労働基準法第19条）と不利益取扱いの禁止（男女雇用機会均等法第9条）</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">労働基準法第19条：休業期間とその後30日間の解雇禁止</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第19条第1項は、「産前産後の女性が第六十五条の規定によつて休業する期間及びその後三十日間は、解雇してはならない」と定めています。例外は、第81条の打切補償を支払う場合（業務上の傷病の場合）と、天災事変その他やむを得ない事由のために事業の継続が不可能となった場合で、後者は行政官庁の認定を受ける必要があります（同条第2項）。解雇予告の一般的なルールは<Link href="/knowledge/dismissal-notice/" className="text-blue-600 hover:underline">解雇予告とは</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">男女雇用機会均等法第9条：不利益取扱いの禁止と解雇の無効</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>第1項：女性労働者が婚姻し、妊娠し、又は出産したことを退職理由として予定する定めをしてはならない</li>
            <li>第3項：妊娠したこと、出産したこと、労働基準法第65条第1項の休業を請求し又は同条第1項・第2項の休業をしたことその他の厚生労働省令で定める事由を理由として、解雇その他不利益な取扱いをしてはならない</li>
            <li>第4項：妊娠中の女性労働者及び出産後1年を経過しない女性労働者に対してなされた解雇は、無効とする。ただし、事業主が当該解雇が前項に規定する事由を理由とする解雇でないことを証明したときは、この限りでない</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            労働基準法第19条の解雇制限は休業期間とその後30日間に限られますが、男女雇用機会均等法第9条第4項は、妊娠中から出産後1年までの解雇について、事業主側に妊娠・出産等を理由とする解雇でないことの証明を求めています。賞与の算定で産前産後休業を欠勤扱いとすることの可否は、<Link href="/knowledge/bonus-during-leave/" className="text-blue-600 hover:underline">休職中・育休中のボーナス</Link>で判例とあわせてご説明しています。職場での妊娠・出産等に関するハラスメントの防止措置（同法第15条）は<Link href="/knowledge/harassment-types/" className="text-blue-600 hover:underline">ハラスメントの種類一覧</Link>をご覧ください。
          </p>
        </section>

        <section id="allowance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出産手当金：支給期間と計算方法（健康保険法第102条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第102条第1項は、「被保険者が出産したときは、出産の日（出産の日が出産の予定日後であるときは、出産の予定日）以前四十二日（多胎妊娠の場合においては、九十八日）から出産の日後五十六日までの間において労務に服さなかつた期間、出産手当金を支給する」と定めています（令和8年10月1日施行の現行版）。協会けんぽは、出産日は出産の日以前の期間に含まれると案内しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">1日あたりの金額</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同条第2項は、傷病手当金の額を定めた第99条第2項を準用しています。これにより、出産手当金の1日あたりの額は、支給を始める日の属する月以前の直近の継続した12か月間の各月の標準報酬月額を平均した額の30分の1（5円未満切り捨て、5円以上10円未満は10円に切り上げ）の3分の2（50銭未満切り捨て、50銭以上1円未満は1円に切り上げ）です。協会けんぽの計算例では、標準報酬月額が16万円の月が6か月、18万円の月が6か月の場合、平均17万円÷30≒5,670円、5,670円×2/3＝3,780円が1日あたりの支給額です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準報酬月額が定められている月が12か月に満たない場合は、直近の継続した各月の標準報酬月額の平均額と、前年度9月30日時点の全被保険者の標準報酬月額の平均額（協会けんぽは、支給開始日が令和7年4月1日以降の方は32万円と案内しています）のいずれか少ない額で計算します（第99条第2項ただし書）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">給与や傷病手当金との調整</h3>
          <p className="text-slate-600 leading-relaxed">
            健康保険法第108条第2項は、出産した場合に報酬の全部又は一部を受けることができる者には出産手当金を支給せず、報酬の額が出産手当金の額より少ないときは差額を支給すると定めています。また、同法第103条により、出産手当金を支給する期間は傷病手当金は支給されず、傷病手当金の額の方が多い場合はその差額が支給されます。
          </p>
        </section>

        <section id="allowance-table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">標準報酬月額別の出産手当金の試算表（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、直近12か月の標準報酬月額がすべて同じ額の場合について、健康保険法第99条第2項の端数処理どおりに1日あたりの額を計算し、出産予定日に出産して産前42日・産後56日の計98日を休業し、その間に給与の支払いがない場合の合計額を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>標準報酬月額（12か月平均）</th>
                  <th className={th}>30分の1（10円単位）</th>
                  <th className={th}>出産手当金の日額（3分の2）</th>
                  <th className={th}>98日分の合計（単胎・予定日出産）</th>
                </tr>
              </thead>
              <tbody>
                {allowanceRows.map((r) => (
                  <tr key={r.monthly}>
                    <td className={td}>{r.monthly}</td>
                    <td className={td}>{r.base}</td>
                    <td className={td}>{r.daily}</td>
                    <td className={td}>{r.total98}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト算出（2026年12月15日）。計算方法：日額＝（標準報酬月額÷30を10円単位に端数処理）×2/3を1円単位に端数処理、合計＝日額×98日。協会けんぽの計算例（平均17万円→日額3,780円）を同じ方法で再計算し一致を確認しています。標準報酬月額は令和8年度の保険料額表の等級にある額から選んでいます。12か月の間に標準報酬月額が変わった場合は平均額で計算されるため、実際の額は異なります。多胎妊娠の場合や、出産が予定日より遅れた場合は支給日数が増えます。休業中に給与が支払われる場合は差額のみの支給です。支給の可否・金額は加入している健康保険の保険者が決定します。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            健康保険組合に加入している場合、組合によっては法定の額に上乗せする付加給付を設けていることがあります。IT企業の多い健康保険組合の例は<Link href="/knowledge/its-kenpo/" className="text-blue-600 hover:underline">ITS健保（関東ITソフトウェア健康保険組合）とは</Link>でご紹介しています。
          </p>
        </section>

        <section id="lumpsum" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出産育児一時金（健康保険法第101条・施行令第36条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第101条は「被保険者が出産したときは、出産育児一時金として、政令で定める金額を支給する」と定め、健康保険法施行令第36条（令和8年10月1日施行の現行版）は、その金額を48万8,000円とし、産科医療補償制度に相当する保険契約等の要件を満たす医療機関等での出産の場合は、3万円を超えない範囲内で保険者が定める金額を加算するとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽは、2023年4月1日以降の出産について、産科医療補償制度の加入機関で在胎週数22週以降に出産した場合は1児につき50万円、加入機関で在胎週数22週に達しなかった出産と、未加入の機関での出産は1児につき48万8,000円と案内しています。多胎の場合は胎児数分が支給され、医療機関等に直接支払う「直接支払制度」を利用した場合、出産費用が一時金を下回ると差額が支給されます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、e-Gov法令APIに掲載されている健康保険法の未施行の改正（令和8年法律第31号）では、第101条が「出産時一時金」に改められ、分娩取扱保険医療機関等から健康保険の分娩の手当を受けて出産した場合に支給する内容になっています。施行日は「公布の日から起算して二年を超えない範囲内において政令で定める日」とされています（公布日：2026年6月5日）。新しい制度の金額は当サイトでは確認できていないため、出産の時期が近づいたら加入している健康保険の保険者にご確認ください。
          </p>
        </section>

        <section id="premium" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">産休中の社会保険料の免除</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">健康保険・厚生年金保険（会社員の場合）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第159条の3と厚生年金保険法第81条の2の2は、産前産後休業をしている被保険者が使用される事業所の事業主が申出をしたときは、「産前産後休業を開始した日の属する月からその産前産後休業が終了する日の翌日が属する月の前月までの期間」の保険料を徴収しないと定めています。ここでいう産前産後休業は、健康保険法第43条の3で、出産の日（予定日後の出産は予定日）以前42日（多胎98日）から出産の日後56日までの間で、妊娠又は出産に関する事由を理由として労務に服さないことと定義されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は、事業主が産前産後休業取得者申出書を提出することで被保険者・事業主の両方の負担が免除され、この免除期間は将来の年金額の計算で保険料を納めた期間として扱われると案内しています。健康保険法第156条により、健康保険の保険料には子ども・子育て支援金率分と、40歳以上65歳未満の方の介護保険料も含まれます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            免除される額の目安として、協会けんぽ東京支部の令和8年度保険料額表から、被保険者負担分（折半額）の1か月分を当サイトで集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>標準報酬月額</th>
                  <th className={th}>健康保険料＋子ども・子育て支援金（40歳未満）</th>
                  <th className={th}>同（40〜64歳・介護保険料を含む）</th>
                  <th className={th}>厚生年金保険料</th>
                  <th className={th}>1か月の本人負担の合計（40歳未満）</th>
                  <th className={th}>同（40〜64歳）</th>
                </tr>
              </thead>
              <tbody>
                {premiumRows.map((r) => (
                  <tr key={r.monthly}>
                    <td className={td}>{r.monthly}</td>
                    <td className={td}>{r.under40}</td>
                    <td className={td}>{r.over40}</td>
                    <td className={td}>{r.pension}</td>
                    <td className={td}>{r.totalUnder40}</td>
                    <td className={td}>{r.totalOver40}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月15日）。協会けんぽ「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」の折半額を合計しました（健康保険料率9.85％、介護保険料率1.62％、子ども・子育て支援金率0.23％〔令和8年4月分から〕、厚生年金保険料率18.300％）。事業主負担分もほぼ同額が免除されます。給与から控除する際の円未満の端数処理により、実際の控除額とは数円異なることがあります。健康保険組合に加入している場合や、東京以外の支部では保険料率が異なります。免除される月数は、前述の早見表のとおり3か月または4か月が目安です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2 mt-6">国民年金（フリーランス・自営業の場合・参考）</h3>
          <p className="text-slate-600 leading-relaxed">
            国民年金法第88条の2は、第1号被保険者について、出産予定日の属する月の前月（多胎妊娠は3か月前）から出産予定月の翌々月までの保険料は納付を要しないと定めています。日本年金機構は、出産予定日または出産日が属する月の前月から4か月間（多胎は3か月前から6か月間）の保険料が免除され、免除期間も保険料を納付したものとして老齢基礎年金の受給額に反映されること、出産予定日の6か月前から市区町村の国民年金担当窓口へ届出ができることを案内しています。会社員の産前産後休業とは条件や期間の数え方が異なりますのでご注意ください。
          </p>
        </section>

        <section id="penalty" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">違反した場合の罰則と行政の措置</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第119条第1号は、第19条、第64条の3から第67条までなどの規定に違反した者を「六月以下の拘禁刑又は三十万円以下の罰金」に処すると定めています。産前休業の請求を拒んで就業させること、産後8週間以内に就業させること（産後6週間経過後の例外を除く）、休業期間とその後30日間に解雇することは、いずれもこの罰則の対象となる規定です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            男女雇用機会均等法第9条には刑事罰の定めはありませんが、同法第35条により厚生労働大臣（権限の一部は都道府県労働局長に委任）が事業主に報告を求め、助言・指導・勧告をすることができ、第36条により第9条第1項から第3項に違反して勧告に従わなかった事業主はその旨を公表されることがあります。第35条の報告をしない、または虚偽の報告をした者は20万円以下の過料に処されます（第39条）。
          </p>
        </section>

        <section id="jobchange" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・退職を考えている場合の確認事項</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            妊娠中や出産前後に転職・退職を検討する場合、法律上の保護や給付が在籍・加入の状況によって変わります。協会けんぽの案内と条文から、確認が必要な点を整理しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>出産手当金の資格喪失後の継続給付：資格喪失日の前日（退職日等）までに被保険者期間（任意継続被保険者期間を除く）が継続して1年以上あり、資格喪失日の前日に出産手当金を受けているか受けられる状態であることが条件です。協会けんぽは、退職日に出勤した場合は資格喪失後の出産手当金を受けられないと案内しています</li>
            <li>出産育児一時金の資格喪失後の支給：被保険者期間が継続して1年以上あり、資格喪失後6か月以内に出産した場合は、退職前の保険者から支給を受けられます（重複しての受給は不可）</li>
            <li>任意継続被保険者は、健康保険法第99条第1項（第102条第1項で同じ扱い）により、傷病手当金・出産手当金の対象外とされています</li>
            <li>転職先で入社した直後でも、労働基準法第65条の産前産後休業は請求できます。育児休業は労使協定により入社1年未満の労働者などが対象外となる場合があるため（育児・介護休業法第6条第1項）、育児休業の取得を見込む場合は転職先の規程をご確認ください</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            子育てと両立しやすい企業の探し方は<Link href="/purpose/childcare-leave/" className="text-blue-600 hover:underline">育休取得実績が豊富な企業へ転職</Link>と<Link href="/knowledge/woman-engineer/" className="text-blue-600 hover:underline">女性エンジニアの転職</Link>で、退職後の健康保険の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国民健康保険の選び方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>育休中の賞与と社会保険料：<Link href="/knowledge/bonus-during-leave/" className="text-blue-600 hover:underline">休職中・育休中のボーナス</Link></li>
            <li>育児休業から復帰した後の転職：<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link></li>
            <li>育休を取りやすい企業の探し方：<Link href="/purpose/childcare-leave/" className="text-blue-600 hover:underline">育休取得実績が豊富な企業へ転職</Link></li>
            <li>解雇の手続き：<Link href="/knowledge/dismissal-notice/" className="text-blue-600 hover:underline">解雇予告とは</Link></li>
            <li>マタニティハラスメントを含むハラスメントの法律：<Link href="/knowledge/harassment-types/" className="text-blue-600 hover:underline">ハラスメントの種類一覧</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 労働基準法（第12条・第19条・第39条・第64条の3・第65条〜第67条・第119条、令和8年7月17日施行の現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-15</a></li>
            <li>e-Gov 法令API v2 雇用の分野における男女の均等な機会及び待遇の確保等に関する法律（第9条・第15条・第17条・第18条・第35条・第36条・第39条、令和8年10月1日施行の現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/347AC0000000113?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/347AC0000000113?asof=2026-12-15</a></li>
            <li>同法 令和7年6月11日施行版（改正前の条文番号の確認）：<a href="https://laws.e-gov.go.jp/api/2/law_data/347AC0000000113_20250611_507AC0000000063" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/347AC0000000113_20250611_507AC0000000063</a></li>
            <li>e-Gov 法令API v2 育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律（第6条、令和8年10月1日施行の現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/403AC0000000076?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/403AC0000000076?asof=2026-12-15</a></li>
            <li>e-Gov 法令API v2 健康保険法（第43条の3・第99条・第101条〜第103条・第108条・第156条・第159条の3、令和8年10月1日施行の現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070_20261001_507AC0000000087" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070_20261001_507AC0000000087</a></li>
            <li>e-Gov 法令API v2 健康保険法（令和8年法律第31号による未施行の改正を反映した版、第101条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070_20280604_508AC0000000031" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070_20280604_508AC0000000031</a></li>
            <li>e-Gov 法令API v2 健康保険法の改正履歴：<a href="https://laws.e-gov.go.jp/api/2/law_revisions/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_revisions/211AC0000000070</a></li>
            <li>e-Gov 法令API v2 健康保険法施行令（第36条、令和8年10月1日施行の現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/215IO0000000243_20261001_508CO0000000276" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/215IO0000000243_20261001_508CO0000000276</a></li>
            <li>e-Gov 法令API v2 厚生年金保険法（第81条の2の2、令和8年12月1日施行の現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/329AC0000000115?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/329AC0000000115?asof=2026-12-15</a></li>
            <li>e-Gov 法令API v2 国民年金法（第88条の2、令和8年10月1日施行の現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/334AC0000000141?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/334AC0000000141?asof=2026-12-15</a></li>
            <li>厚生労働省 妊娠・出産をサポートする女性にやさしい職場づくりナビ「産前・産後の休業について」：<a href="https://www.bosei-navi.mhlw.go.jp/gimu/kyugyo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bosei-navi.mhlw.go.jp/gimu/kyugyo.html</a></li>
            <li>協会けんぽ「出産手当金」：<a href="https://www.kyoukaikenpo.or.jp/benefit/childbirth/001/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/benefit/childbirth/001/</a></li>
            <li>協会けんぽ「出産育児一時金」：<a href="https://www.kyoukaikenpo.or.jp/benefit/childbirth/002/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/benefit/childbirth/002/</a></li>
            <li>協会けんぽ「産前産後期間一覧表」（PDF）：<a href="https://www.kyoukaikenpo.or.jp/assets/20130201-170528.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/20130201-170528.pdf</a></li>
            <li>協会けんぽ「令和8年度保険料額表」：<a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08/</a></li>
            <li>協会けんぽ 令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部、PDF）：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>日本年金機構「厚生年金保険料等の免除（産前産後休業・育児休業等期間）」（2026年10月5日更新）：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/20140122-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/20140122-01.html</a></li>
            <li>日本年金機構「従業員（健康保険・厚生年金保険の被保険者）が産前産後休業を変更・終了したときなどの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/sankyu-menjo/20140326.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/sankyu-menjo/20140326.html</a></li>
            <li>日本年金機構「国民年金保険料の産前産後期間の免除制度」（2026年10月1日更新）：<a href="https://www.nenkin.go.jp/service/kokunen/menjo/20180810.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/menjo/20180810.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "休職中のボーナスは出る？｜育休中の社会保険料・判例を整理", href: "/knowledge/bonus-during-leave/" },
              { name: "育休明けの転職｜給付金の返還・転職先での育休と時短", href: "/knowledge/job-change-after-childcare-leave/" },
              { name: "育休取得実績が豊富な企業へ転職【くるみん認定の見極め】", href: "/purpose/childcare-leave/" },
              { name: "女性エンジニアの転職【30代40代・両立と企業の見極め方】", href: "/knowledge/woman-engineer/" },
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
