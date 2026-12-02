import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "管理職はどこから？課長級の統計上の定義と労働基準法の管理監督者の判断基準、役職別の年収目安を公的資料で確認【2026年】";
const DESCRIPTION =
  "管理職はどこからかを、賃金構造基本統計調査の役職定義（課長級は2係以上または10人以上の組織の長）、労働基準法41条の管理監督者、労働組合法2条の3つの基準で整理しました。令和7年の役職別賃金から部長級・課長級・係長級の年収目安も当サイトで算出しています。";
const URL = "/knowledge/kanrishoku/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "three", label: "「管理職」を決める3つの基準の比較" },
  { id: "statistics", label: "統計上の定義（賃金構造基本統計調査・日本標準職業分類）" },
  { id: "kanrikantoku", label: "労働基準法の「管理監督者」の判断基準" },
  { id: "nabakari", label: "いわゆる「名ばかり管理職」に関する通達" },
  { id: "union", label: "労働組合法の「使用者の利益を代表する者」" },
  { id: "salary", label: "役職別の平均年齢・賃金と年収目安（当サイト算出）" },
  { id: "check", label: "ご自身の役職がどの基準に当たるかを確かめる方法" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "管理職は課長からですか、係長からですか？",
    a: "統計上は課長級からです。厚生労働省の賃金構造基本統計調査では、課長級を「その組織が2係以上からなり、又は、その構成員が10人以上（課長を含む。）のものの長」と定義しています。総務省の日本標準職業分類でも、管理的職業従事者は「課（課相当を含む）以上の内部組織の経営・管理に従事するもの」とされ、係長は含まれません。ただし、社内で「管理職」と呼ぶ範囲は会社ごとに異なり、労働基準法上の管理監督者に当たるかは肩書ではなく実態で判断されます。",
  },
  {
    q: "課長になれば残業代は出なくなりますか？",
    a: "課長という肩書だけでは決まりません。労働基準法41条2号の「監督若しくは管理の地位にある者」（管理監督者）に当たる場合に限り、労働時間・休憩・休日の規定が適用されなくなります。厚生労働省のパンフレットは、管理監督者に当たるかを「役職名ではなく、その職務内容、責任と権限、勤務態様等の実態によって判断します」としており、該当しない場合は時間外・休日の割増賃金の支払が必要です。",
  },
  {
    q: "管理監督者には深夜手当や有給休暇はありますか？",
    a: "あります。厚生労働省のパンフレットは「管理監督者であっても、深夜業（22時から翌日5時まで）の割増賃金は支払う必要があります。また、年次有給休暇も一般労働者と同様に与える必要があります。」と明記しています。労働基準法41条が適用を除外しているのは「労働時間、休憩及び休日に関する規定」です。",
  },
  {
    q: "課長級の年収はどのくらいですか？",
    a: "令和7年賃金構造基本統計調査の役職別の表（産業計・企業規模10人以上・男女計、雇用期間の定めのない一般労働者）から当サイトで算出すると、課長級の年収目安は約872万円（きまって支給する現金給与額544.1千円×12か月＋年間賞与等2,191.9千円）、平均年齢は49.5歳です。情報通信業に限ると約959万円、平均年齢48.4歳でした。平均値であり、企業規模や地域で大きく異なります。",
  },
  {
    q: "管理職になると労働組合を抜けなければなりませんか？",
    a: "労働組合法2条1号は、「雇入解雇昇進又は異動に関して直接の権限を持つ監督的地位にある労働者」などの「使用者の利益を代表する者」の参加を許す団体を、同法の労働組合に当たらないとしています。具体的にどの役職が非組合員となるかは、会社の労働協約などでご確認ください。厚生労働省のパンフレットは、労働基準法の管理監督者と労働組合法の「監督的地位にある労働者」は異なると説明しています。",
  },
];

const threeRows = [
  {
    basis: "統計（賃金構造基本統計調査）",
    who: "部長級・課長級（係長級は役職者だが管理職の区分ではない）",
    line: "課長級＝2係以上または構成員10人以上（課長を含む）の組織の長",
    effect: "賃金統計の集計区分。権利義務には影響しない",
  },
  {
    basis: "統計（日本標準職業分類）",
    who: "大分類A 管理的職業従事者（031 会社管理職員など）",
    line: "課（課相当を含む）以上の内部組織の経営・管理に従事するもの",
    effect: "国勢調査などの職業区分。権利義務には影響しない",
  },
  {
    basis: "労働基準法41条2号",
    who: "監督若しくは管理の地位にある者（管理監督者）",
    line: "肩書ではなく、職務内容・責任と権限・勤務態様・賃金等の待遇の実態で判断",
    effect: "労働時間・休憩・休日の規定が適用されない。深夜割増と年次有給休暇は適用される",
  },
  {
    basis: "労働組合法2条1号",
    who: "使用者の利益を代表する者（監督的地位にある労働者など）",
    line: "雇入・解雇・昇進・異動に直接の権限を持つ者、労働関係の機密事項に接する者など",
    effect: "参加を許す団体は同法の労働組合に当たらない（非組合員の範囲に関係）",
  },
];

const salaryAll = [
  { pos: "部長級", age: "53.1", tenure: "22.6", over: "2", kimatte: "646.2", shoteinai: "635.8", bonus: "2,446.6", annual: "1,020.1", ratio: "2.05" },
  { pos: "課長級", age: "49.5", tenure: "20.9", over: "4", kimatte: "544.1", shoteinai: "529.2", bonus: "2,191.9", annual: "872.1", ratio: "1.75" },
  { pos: "係長級", age: "45.4", tenure: "17.5", over: "15", kimatte: "445.4", shoteinai: "399.2", bonus: "1,512.1", annual: "685.7", ratio: "1.38" },
  { pos: "非役職者", age: "41.8", tenure: "10.8", over: "12", kimatte: "342.7", shoteinai: "310.5", bonus: "866.4", annual: "497.9", ratio: "1.00" },
];

const salaryIct = [
  { pos: "部長級", age: "51.1", tenure: "22.4", over: "1", kimatte: "729.3", shoteinai: "721.2", bonus: "3,374.7", annual: "1,212.6", ratio: "2.10" },
  { pos: "課長級", age: "48.4", tenure: "19.8", over: "4", kimatte: "592.0", shoteinai: "573.4", bonus: "2,488.2", annual: "959.2", ratio: "1.66" },
  { pos: "係長級", age: "43.0", tenure: "16.0", over: "16", kimatte: "475.5", shoteinai: "421.0", bonus: "1,772.2", annual: "747.8", ratio: "1.29" },
  { pos: "非役職者", age: "35.7", tenure: "8.7", over: "12", kimatte: "391.5", shoteinai: "357.1", bonus: "1,083.3", annual: "578.1", ratio: "1.00" },
];

const shareRows = [
  { pos: "部長級", all: "3.7", ict: "4.9" },
  { pos: "課長級", all: "7.2", ict: "9.1" },
  { pos: "係長級", all: "6.5", ict: "12.6" },
  { pos: "役職計（その他の役職・職長級を含む）", all: "25.7", ict: "32.5" },
  { pos: "非役職者", all: "74.3", ict: "67.5" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";
const ext = "text-blue-600 hover:underline";

export default function KanrishokuPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const salaryTable = (rows: typeof salaryAll) => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border border-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className={th}>役職</th>
            <th className={thr}>平均年齢</th>
            <th className={thr}>勤続年数</th>
            <th className={thr}>超過実労働時間（月）</th>
            <th className={thr}>きまって支給する現金給与額</th>
            <th className={thr}>うち所定内給与額</th>
            <th className={thr}>年間賞与その他特別給与額</th>
            <th className={thr}>年収目安（当サイト算出）</th>
            <th className={thr}>非役職者との倍率</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.pos} className={r.pos === "課長級" ? "bg-petrol-soft font-medium" : ""}>
              <td className={td}>{r.pos}</td>
              <td className={tdr}>{r.age}歳</td>
              <td className={tdr}>{r.tenure}年</td>
              <td className={tdr}>{r.over}時間</td>
              <td className={tdr}>{r.kimatte}千円</td>
              <td className={tdr}>{r.shoteinai}千円</td>
              <td className={tdr}>{r.bonus}千円</td>
              <td className={tdr}>約{r.annual}万円</td>
              <td className={tdr}>{r.ratio}倍</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url={URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "管理職はどこからか" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          管理職はどこから？課長級の統計上の定義と労働基準法の管理監督者の判断基準、役職別の年収目安
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月2日 | 公式資料の確認日: 2026年12月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】管理職はどの役職からか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>公的統計では「課長級」から管理職として扱われます。厚生労働省の賃金構造基本統計調査は、課長級を「その組織が2係以上からなり、又は、その構成員が10人以上（課長を含む。）のものの長」と定義し、総務省の日本標準職業分類も「課（課相当を含む）以上の内部組織の経営・管理に従事するもの」を管理的職業従事者としています。一方、労働基準法上の「管理監督者」に当たるかは、肩書ではなく実態で判断されます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・労働基準法の条文に「管理職」という語はなく、41条2号の「監督若しくは管理の地位にある者」が労働時間・休憩・休日の規定の適用除外となります（e-Govの条文で確認）</li>
              <li>・管理監督者であっても、深夜業（22時から翌日5時まで）の割増賃金と年次有給休暇は一般の労働者と同様に適用されます（厚生労働省パンフレット）</li>
              <li>・令和7年の役職別賃金から当サイトで算出した年収目安は、課長級が約872万円（平均49.5歳）、係長級が約686万円（同45.4歳）、非役職者が約498万円（同41.8歳）です（産業計・男女計）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「管理職はどこからか」という問いには、使う場面によって複数の答えがあります。本記事では、統計の集計区分、労働基準法、労働組合法の3つの基準について、それぞれの原文（法令はe-Gov法令検索、統計は厚生労働省・総務省の公表資料）を確認し、どの役職がどの基準に当たり得るかを整理しました。あわせて、厚生労働省「令和7年賃金構造基本統計調査」の役職別の統計表から、部長級・課長級・係長級・非役職者の平均年齢と賃金を取り出し、年収目安を当サイトで算出しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          エンジニアリングマネージャー（EM）やプロジェクトマネージャーへのキャリアの進め方は、<Link href="/knowledge/management/" className={ext}>EM・PMへのマネジメント転身ガイド</Link>で取り上げています。本記事は、役職の定義と、管理職になった場合の労働時間規制の扱いを確かめるためのページです。
        </p>

        <DataNote
          surveyedAt="2026年12月2日"
          sources={[
            "厚生労働省「令和7年賃金構造基本統計調査」役職第1表（e-Stat）",
            "厚生労働省「労働基準法における管理監督者の範囲の適正化のために」",
            "総務省「日本標準職業分類（平成21年12月設定）」",
            "e-Gov法令検索（労働基準法・労働組合法）",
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

        <section id="three" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「管理職」を決める3つの基準の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「管理職」は法令上の定義語ではありません。当サイトで労働基準法と労働組合法の全文（e-Gov法令API、2026年12月2日取得）を検索したところ、どちらにも「管理職」という語はありませんでした。実務では、次の基準が場面ごとに使い分けられています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>基準</th>
                  <th className={th}>対象となる人</th>
                  <th className={th}>線引きの考え方</th>
                  <th className={th}>当てはまった場合の効果</th>
                </tr>
              </thead>
              <tbody>
                {threeRows.map((r) => (
                  <tr key={r.basis}>
                    <td className={td}>{r.basis}</td>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.line}</td>
                    <td className={td}>{r.effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は各出典の原文をもとに当サイトが整理したものです。出典は本文の各節と出典一覧に記載しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            重要な点は、3つの基準が互いに一致しないことです。統計上の課長級に当たる人が労働基準法上の管理監督者に当たるとは限らず、社内で「管理職」と呼ばれていても、どちらの基準にも当たらない場合があります。厚生労働省のパンフレットも、「会社内で管理職としての地位にある労働者でも、労働基準法上の「管理監督者」に当てはまらない場合があります」と説明しています。
          </p>
        </section>

        <section id="statistics" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計上の定義（賃金構造基本統計調査・日本標準職業分類）</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-3">賃金構造基本統計調査の役職区分</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査は、雇用期間の定めのない一般労働者について、役職者を「部長級」「課長級」「係長級」などに区分し、役職者以外を「非役職者」としています（令和7年概況の用語の説明）。各区分の定義は、令和7年調査の「役職及び職種解説」に次のとおり記載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>定義（原文の要旨。かぎ括弧内は原文）</th>
                  <th className={th}>含まれない役職の例（原文）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>部長級</td>
                  <td className={td}>「事業所で通常｢部長｣又は「局長」と呼ばれている者であって、その組織が2課以上からなり、又は、その構成員が20人以上（部（局）長を含む。）のものの長」。呼称にかかわらず職務の内容と責任の程度が部長級に相当する者も含む</td>
                  <td className={td}>部（局）長を兼ねない取締役、部（局）長代理、同補佐、部（局）次長</td>
                </tr>
                <tr className="bg-petrol-soft font-medium">
                  <td className={td}>課長級</td>
                  <td className={td}>「事業所で通常「課長」と呼ばれている者であって、その組織が2係以上からなり、又は、その構成員が10人以上（課長を含む。）のものの長」。呼称にかかわらず職務の内容と責任の程度が課長級に相当する者も含む</td>
                  <td className={td}>課長代理、同補佐、課次長</td>
                </tr>
                <tr>
                  <td className={td}>係長級</td>
                  <td className={td}>「構成員の人数にかかわらず通常「係長」と呼ばれている者」。係員を指揮、監督する仕事に従事する者</td>
                  <td className={td}>課長代理、組長、伍長</td>
                </tr>
                <tr>
                  <td className={td}>職長級</td>
                  <td className={td}>鉱業，採石業，砂利採取業、建設業、製造業のみ。「生産労働者の集団(集団の大きさは問わない。)の長として集団内の指揮、監督に当たる者」</td>
                  <td className={td}>（含まれる役職：職長、組長、班長、伍長、組頭）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査 調査の説明 6 役職及び職種解説」（e-Stat、statInfId=000040465352、2026年12月2日取得）。集計区分には上記のほか「その他の役職」（部長代理、課長代理、支店長、工場長、調査役等のスタッフなど）があり、「役職計」はその他の役職を含み、「非役職」は含みません（同「5 役職及び職種一覧表」）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            この定義から、統計上の課長級は「課長」という呼称だけでなく、2係以上の組織か10人以上の組織の長であることが要件になっています。また、課長代理や課長補佐は課長級に含まれません。エンジニアの職場でよく使われる「チームリーダー」「テックリード」などの呼称は定義に直接出てこないため、職務の内容と責任の程度でどの区分に相当するかを事業所が判断することになります。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">日本標準職業分類の「管理的職業従事者」</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の日本標準職業分類（平成21年12月設定）は、大分類A「管理的職業従事者」を「事業経営方針の決定・経営方針に基づく執行計画の樹立・作業の監督・統制など、経営体の全般又は課（課相当を含む）以上の内部組織の経営・管理に従事するものをいう」と定義しています。会社員が該当する小分類「031 会社管理職員」は「会社において、課（課相当を含む）以上の内部組織の業務を管理・監督する仕事に従事するもの」で、例示は会社執行役員・会社部長・部次長・課長、営業所長、支社長、支店長、工場長などです。
          </p>
          <p className="text-slate-600 leading-relaxed">
            同分類の大分類C「事務従事者」の説明には、「課長（課長相当職を含む）以上の職務にあるものは大分類Ａ〔管理的職業従事者〕に分類される」と明記されています。職業分類でも、管理職の線は課長（課長相当職）に引かれています。なお、研究所長・病院長・校長などは、経営・管理に従事していても大分類B（専門的・技術的職業従事者）に分類されます。
          </p>
        </section>

        <section id="kanrikantoku" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働基準法の「管理監督者」の判断基準</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法41条は、次のとおり定めています（e-Gov法令検索、2026年7月17日施行の改正を反映した版で確認）。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            第四十一条　この章、第六章及び第六章の二で定める労働時間、休憩及び休日に関する規定は、次の各号の一に該当する労働者については適用しない。<br />
            二　事業の種類にかかわらず監督若しくは管理の地位にある者又は機密の事務を取り扱う者
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            この「監督若しくは管理の地位にある者」が、一般に「管理監督者」と呼ばれます。厚生労働省のパンフレット「労働基準法における管理監督者の範囲の適正化のために」は、管理監督者を「労働条件の決定その他労務管理について経営者と一体的な立場にある者」とし、「役職名ではなく、その職務内容、責任と権限、勤務態様等の実態によって判断します」と説明しています。判断基準として挙げられているのは次の4点です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>判断基準（パンフレットの見出し）</th>
                  <th className={th}>パンフレットの説明（原文の抜粋）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>職務内容</td><td className={td}>労働時間、休憩、休日等に関する規制の枠を超えて活動せざるを得ない重要な職務内容を有していること</td></tr>
                <tr><td className={td}>責任と権限</td><td className={td}>「課長」「リーダー」といった肩書があっても、自らの裁量で行使できる権限が少なく、多くの事項について上司に決裁を仰ぐ必要があったり、上司の命令を部下に伝達するに過ぎないような者は、管理監督者とは言えません</td></tr>
                <tr><td className={td}>勤務態様</td><td className={td}>労働時間について厳格な管理をされているような場合は、管理監督者とは言えません</td></tr>
                <tr><td className={td}>賃金等の待遇</td><td className={td}>定期給与、賞与、その他の待遇において、一般労働者と比較して相応の待遇がなされていなければなりません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省・都道府県労働局・労働基準監督署「労働基準法における管理監督者の範囲の適正化のために」（平成20年9月作成、2026年12月2日取得）。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">管理監督者にも適用される規定</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            41条が適用を除外するのは「労働時間、休憩及び休日に関する規定」です。パンフレットは、適用されるものを次のように明記しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            管理監督者であっても深夜割増賃金・年次有給休暇の特例はありません<br />
            管理監督者であっても、深夜業（22時から翌日5時まで）の割増賃金は支払う必要があります。また、年次有給休暇も一般労働者と同様に与える必要があります。
          </blockquote>
          <p className="text-slate-600 leading-relaxed">
            深夜の割増賃金は労働基準法37条4項（午後10時から午前5時までの労働に2割5分以上）、年次有給休暇は同法39条に定められています。またパンフレットは、管理監督者についても「健康を害するような長時間労働をさせてはなりません」とし、長時間労働となった場合には労働安全衛生法に基づく医師の面接指導等が必要となる場合があると説明しています。課長に昇進して残業代の対象外となった場合でも、深夜の勤務時間や有給休暇の付与日数は、給与明細や勤怠システムで確認しておくことをおすすめします。
          </p>
        </section>

        <section id="nabakari" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">いわゆる「名ばかり管理職」に関する通達</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は2008年（平成20年）9月9日、「多店舗展開する小売業、飲食業等の店舗における管理監督者の範囲の適正化について」（基発第0909001号）を都道府県労働局長あてに通達しました。同省のQ＆Aは、この通達を出した理由を「「名ばかり管理職」として、多店舗展開企業における小規模な店舗の店長等について、十分な権限、相応の待遇が与えられていないにもかかわらず、労働基準法上の管理監督者であるとして、長時間労働を行わせるなど不適切な事案がみられることから」と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            通達は店舗の店長等を対象としていますが、示された否定要素は、管理監督者性を考えるうえで他の業種でも参考になります。パンフレットに掲載された主な要素は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>判断要素の区分</th>
                  <th className={th}>管理監督者性を否定する要素（要旨）</th>
                  <th className={th}>重み</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>職務内容、責任と権限</td><td className={td}>部下の採用・解雇・人事考課に実質的に関与しない、勤務割表の作成や時間外労働の命令を行う権限が実質的にない</td><td className={td}>重要な要素</td></tr>
                <tr><td className={td}>勤務態様</td><td className={td}>遅刻・早退等で減給や人事考課での負の評価など不利益な取扱いを受ける</td><td className={td}>重要な要素</td></tr>
                <tr><td className={td}>勤務態様</td><td className={td}>労働時間に関する裁量がほとんどない、部下と同様の勤務態様が労働時間の大半を占める</td><td className={td}>補強要素</td></tr>
                <tr><td className={td}>賃金等の待遇</td><td className={td}>時間単価に換算した賃金額が店舗のアルバイト・パート等の賃金額に満たない（最低賃金額に満たない場合は「極めて重要な要素」）</td><td className={td}>重要な要素</td></tr>
                <tr><td className={td}>賃金等の待遇</td><td className={td}>役職手当等の優遇措置が十分でない、年間の賃金総額が一般労働者と同程度以下</td><td className={td}>補強要素</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「労働基準法における管理監督者の範囲の適正化のために」の「多店舗展開する小売業、飲食業等の店舗における管理監督者について（平成20年9月9日基発第0909001号）」の欄を当サイトで要約しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            注意すべき点として、パンフレットは「これらの否定要素に当たらないものがあるからといって、直ちに管理監督者として認められるというわけではありません」としています。また、遅刻・早退の扱いについては、過重労働による健康障害の防止や深夜業の割増賃金の支払のために労働時間の把握や管理を受けていることは、管理監督者性を否定する要素とはならないと記載されています。2008年10月3日付けの基監発第1003001号は、この通達が「基本的な判断基準を変更したり、緩めたりしたものではない」ことを留意事項として示しています。
          </p>
        </section>

        <section id="union" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働組合法の「使用者の利益を代表する者」</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            管理職になると労働組合から外れる職場があるのは、労働組合法2条ただし書1号に基づくものです。条文は次のとおりです（e-Gov法令検索で確認）。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            一　役員、雇入解雇昇進又は異動に関して直接の権限を持つ監督的地位にある労働者、使用者の労働関係についての計画と方針とに関する機密の事項に接し、そのためにその職務上の義務と責任とが当該労働組合の組合員としての誠意と責任とに直接にてい触する監督的地位にある労働者その他使用者の利益を代表する者の参加を許すもの
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            このような者の参加を許す団体は、同法の「労働組合」に当たらないとされています。どの役職を非組合員とするかは、この規定を踏まえて各社の労働協約などで定められている場合があるため、ご自身の会社の労働協約や就業規則で確認する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            厚生労働省のパンフレットは、「労働基準法の「管理監督者」と労働組合法の「監督的地位にある労働者」とは、異なります」とし、人事・労務部門の上級職員などで機密情報に接する者は労働組合法では非組合員になり得る一方、労務管理の責任と権限がない、勤務時間に厳格な制限を受けている、ふさわしい待遇がないといった場合には、労働基準法の管理監督者には該当しないと説明しています。「組合を抜けた＝残業代の対象外」とはならない点にご注意ください。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">役職別の平均年齢・賃金と年収目安（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年賃金構造基本統計調査」の役職第1表「役職、年齢階級別きまって支給する現金給与額､所定内給与額及び年間賞与その他特別給与額」から、企業規模計（10人以上）・男女計・学歴計の値を取り出しました。対象は雇用期間の定めのない一般労働者です。年収目安は、当サイトで「きまって支給する現金給与額×12＋年間賞与その他特別給与額」として算出しました。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">産業計</h3>
          {salaryTable(salaryAll)}
          <p className="text-xs text-slate-500 mt-2">出典：e-Stat 令和7年賃金構造基本統計調査 役職第1表 産業計（statInfId=000040420884、Excel、2026年12月2日取得）。年収目安と非役職者との倍率は当サイトの算出です。賃金は2025年6月分、年間賞与その他特別給与額は2024年1月から12月までの1年間の額です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">情報通信業</h3>
          {salaryTable(salaryIct)}
          <p className="text-xs text-slate-500 mt-2">出典：e-Stat 令和7年賃金構造基本統計調査 役職第1表（G 情報通信業）（H 運輸業，郵便業）のうち「Ｇ情報通信業(学歴計)」（statInfId=000040421107、Excel、2026年12月2日取得）。年収目安と倍率は当サイトの算出です。</p>

          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            産業計では、課長級の年収目安は約872万円で、非役職者（約498万円）の1.75倍でした。所定内給与額で見た非役職者との格差（非役職者＝100）は、厚生労働省の概況でも部長級204.8、課長級170.4、係長級128.6と公表されており、当サイトの算出と同じ水準です。情報通信業では、課長級が約959万円、部長級が約1,213万円で、いずれも産業計を上回りました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            月間の超過実労働時間は、産業計で係長級が15時間、課長級が4時間、部長級が2時間でした。情報通信業でも係長級16時間に対し、課長級は4時間です。課長級以上で超過実労働時間が少ない理由について調査は説明していませんが、労働時間の管理の方法が役職によって異なることが影響している可能性があります（当サイトの推測です）。係長級から課長級に上がる際は、超過労働給与額（残業代）の扱いが変わるかどうかで、手取りの変化が大きく異なる点にご注意ください。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">役職者の割合（当サイト集計）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ表の労働者数（推計値、単位は十人）から、雇用期間の定めのない一般労働者に占める各役職の割合を当サイトで集計しました。分母は「役職計」と「非役職」の合計です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>役職</th>
                  <th className={thr}>産業計</th>
                  <th className={thr}>情報通信業</th>
                </tr>
              </thead>
              <tbody>
                {shareRows.map((r) => (
                  <tr key={r.pos}>
                    <td className={td}>{r.pos}</td>
                    <td className={tdr}>{r.all}％</td>
                    <td className={tdr}>{r.ict}％</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：上記2表の労働者数から当サイトで集計（産業計：部長級93,133・課長級179,695・係長級161,718・役職計639,248・非役職1,851,314、情報通信業：部長級7,575・課長級14,034・係長級19,410・役職計50,110・非役職104,293、いずれも十人）。役職計には「その他の役職」と職長級が含まれるため、部長級・課長級・係長級の合計とは一致しません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            統計上の管理職（部長級と課長級）は、産業計で約11.0％、情報通信業で約14.0％でした。情報通信業は係長級の割合が12.6％と産業計（6.5％）の約2倍で、非役職者の平均年齢も35.7歳と若い構成です。なお、この表は平均値で、企業規模によって差があります。年代別の賃金は<Link href="/knowledge/salary-40s/" className={ext}>40代エンジニアの年収相場</Link>と<Link href="/knowledge/salary-30s/" className={ext}>30代エンジニアの年収相場</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ご自身の役職がどの基準に当たるかを確かめる方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            昇進の打診や、管理職ポジションでの転職のオファーを受けた際は、肩書だけで判断せず、次の点を書面で確認することをおすすめします。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>確認する点</th>
                  <th className={th}>確認する資料・質問の例</th>
                  <th className={th}>関係する基準</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>組織の規模</td><td className={td}>組織図で、配下の係（チーム）の数と人数を確認します</td><td className={td}>統計上の課長級（2係以上または10人以上）</td></tr>
                <tr><td className={td}>採用・評価・勤務割の権限</td><td className={td}>「部下の採用の可否と人事評価を最終的に決めるのはどなたですか」と確認します</td><td className={td}>管理監督者（責任と権限）</td></tr>
                <tr><td className={td}>労働時間の扱い</td><td className={td}>就業規則で、時間外・休日の割増賃金の対象外となるか、遅刻・早退で減給されるかを確認します</td><td className={td}>管理監督者（勤務態様）</td></tr>
                <tr><td className={td}>待遇</td><td className={td}>役職手当の額と、残業代がなくなった場合の年収の増減を、昇進前の実績と比べます</td><td className={td}>管理監督者（賃金等の待遇）</td></tr>
                <tr><td className={td}>深夜割増と有給休暇</td><td className={td}>深夜の勤務に割増賃金が支払われるか、年次有給休暇の付与日数が変わらないかを確認します</td><td className={td}>労働基準法37条・39条</td></tr>
                <tr><td className={td}>組合員資格</td><td className={td}>労働協約で非組合員となる役職の範囲を確認します</td><td className={td}>労働組合法2条1号</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。個別の事案が管理監督者に当たるかどうかの判断は、労働基準監督署などの相談窓口にご確認ください。求人票の読み方は<Link href="/knowledge/job-posting/" className={ext}>求人票の見方</Link>、内定後の条件確認は<Link href="/knowledge/offer-meeting/" className={ext}>オファー面談で聞くこと</Link>をご覧ください。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>EM・PMなどマネジメント職への進み方：<Link href="/knowledge/management/" className={ext}>EM・PMへのマネジメント転身ガイド</Link></li>
            <li>エンジニアリングマネージャーへの転職：<Link href="/career/engineer-to-em/" className={ext}>エンジニアからEMへの転職ガイド</Link></li>
            <li>管理職から現場のエンジニアに戻る選択：<Link href="/career/manager-to-ic/" className={ext}>管理職から現場エンジニアへの転職ガイド</Link></li>
            <li>プロジェクトマネージャーの役割：<Link href="/knowledge/project-manager/" className={ext}>プロジェクトマネージャーとは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「労働基準法（昭和二十二年法律第四十九号）」41条・37条・39条：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className={ext}>https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov法令検索「労働組合法（昭和二十四年法律第百七十四号）」2条：<a href="https://laws.e-gov.go.jp/law/324AC0000000174" target="_blank" rel="noopener noreferrer" className={ext}>https://laws.e-gov.go.jp/law/324AC0000000174</a></li>
            <li>厚生労働省「労働基準法における管理監督者の範囲の適正化のために」（パンフレット）：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/dl/kanri.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/bunya/roudoukijun/dl/kanri.pdf</a></li>
            <li>厚生労働省「管理監督者の範囲の適正化」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudouzikan/kanri.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudouzikan/kanri.html</a></li>
            <li>厚生労働省 報道発表「多店舗展開する小売業、飲食業等の店舗における管理監督者の範囲の適正化について」（平成20年9月9日）：<a href="https://www.mhlw.go.jp/houdou/2008/09/h0909-2.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/houdou/2008/09/h0909-2.html</a></li>
            <li>厚生労働省「基発第0909001号」に関するQ＆A（基監発第1003001号を含む）：<a href="https://www.mhlw.go.jp/topics/2008/10/tp1003-1.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/topics/2008/10/tp1003-1.html</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査の概況」（令和8年3月24日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a></li>
            <li>e-Stat 令和7年賃金構造基本統計調査 役職第1表 産業計：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420884" target="_blank" rel="noopener noreferrer" className={ext}>https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420884</a></li>
            <li>e-Stat 令和7年賃金構造基本統計調査 役職第1表（G 情報通信業）（H 運輸業，郵便業）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421107" target="_blank" rel="noopener noreferrer" className={ext}>https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421107</a></li>
            <li>e-Stat 令和7年賃金構造基本統計調査 調査の説明「6 役職及び職種解説」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040465352" target="_blank" rel="noopener noreferrer" className={ext}>https://www.e-stat.go.jp/stat-search/files?stat_infid=000040465352</a></li>
            <li>e-Stat 令和7年賃金構造基本統計調査 調査の説明「5 役職及び職種一覧表」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040465351" target="_blank" rel="noopener noreferrer" className={ext}>https://www.e-stat.go.jp/stat-search/files?stat_infid=000040465351</a></li>
            <li>総務省「日本標準職業分類（平成21年12月設定）」説明及び内容例示：<a href="https://www.soumu.go.jp/main_content/000661290.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.soumu.go.jp/main_content/000661290.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "EM・PMへのマネジメント転身ガイド", href: "/knowledge/management/" },
              { name: "管理職から現場エンジニアへの転職ガイド", href: "/career/manager-to-ic/" },
              { name: "40代エンジニアの年収相場", href: "/knowledge/salary-40s/" },
              { name: "エンジニアからEMへの転職ガイド", href: "/career/engineer-to-em/" },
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
