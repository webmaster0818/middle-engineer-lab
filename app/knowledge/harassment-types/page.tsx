import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ハラスメントの種類一覧｜法律で防止措置が義務づけられた6種類と相談件数【2026年】";
const DESCRIPTION =
  "職場のハラスメントの種類を、法律で事業主に防止措置が義務づけられた6種類（パワハラ・セクハラ・妊娠出産等・育児介護休業等・カスハラ・求職者等へのセクハラ）に分けて、根拠条文、パワハラの6類型、令和7年度の労働局への相談件数、相談先とともに整理しました。";
const URL = "/knowledge/harassment-types/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "法律で防止措置が義務づけられたハラスメント6種類（根拠条文の新旧対照）" },
  { id: "power", label: "パワハラの3要素と6類型" },
  { id: "kaisei", label: "2026年10月1日から義務化されたカスハラ・求職者等へのセクハラ" },
  { id: "stats", label: "種類別の相談件数（令和5〜7年度・当サイト集計）" },
  { id: "survey", label: "過去3年間にハラスメントを受けた人の割合" },
  { id: "zokusho", label: "「〇〇ハラ」と呼ばれる俗称の扱い" },
  { id: "engineer", label: "エンジニアの働き方で確認しておきたい点" },
  { id: "soudan", label: "ハラスメントを受けたときの相談先" },
  { id: "tenshoku", label: "ハラスメントを理由に転職・退職する場合" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "法律で定められているハラスメントの種類はいくつありますか？",
    a: "事業主に防止のための雇用管理上の措置（相談体制の整備など）が義務づけられているハラスメントは、2026年10月1日時点で6種類です。パワーハラスメント（労働施策総合推進法第31条）、セクシュアルハラスメント（男女雇用機会均等法第11条）、求職者等に対するセクシュアルハラスメント（同法第13条）、妊娠・出産等に関するハラスメント（同法第15条）、育児休業・介護休業等に関するハラスメント（育児・介護休業法第25条）、顧客等の言動に起因するハラスメント（いわゆるカスタマーハラスメント、労働施策総合推進法第33条）です。条文番号はe-Gov法令検索の現行条文（2026年10月1日施行分）で確認したものです。",
  },
  {
    q: "パワハラの6類型とは何ですか？",
    a: "厚生労働省のパワハラ防止指針（令和2年厚生労働省告示第5号）が代表的な言動の類型として挙げている、身体的な攻撃、精神的な攻撃、人間関係からの切り離し、過大な要求、過小な要求、個の侵害の6つです。指針は、これらは限定列挙ではなく、個別の事案の状況によって判断が異なる場合があるとしています。パワハラに当たるかどうかは、優越的な関係を背景とした言動であること、業務上必要かつ相当な範囲を超えていること、就業環境が害されることの3つの要素をすべて満たすかで判断されます。",
  },
  {
    q: "カスタマーハラスメント対策はいつから義務になりましたか？",
    a: "令和7年法律第63号による改正で、2026年（令和8年）10月1日から、カスタマーハラスメント対策と求職者等に対するセクシュアルハラスメント対策がすべての事業主の義務になりました（厚生労働省「職場におけるハラスメントの防止のために」）。顧客等には、条文上、顧客のほか取引の相手方や施設の利用者なども含まれます。",
  },
  {
    q: "「モラハラ」や「テクハラ」も法律上のハラスメントですか？",
    a: "モラハラ、テクハラなどの呼び方は、本記事で確認した法律（労働施策総合推進法・男女雇用機会均等法・育児・介護休業法）には定義がありません。ただし、呼び方にかかわらず、職場で行われた言動がパワハラの3要素を満たせばパワハラに当たり、性的な言動であればセクハラの対象になります。名称ではなく、言動の内容がどの条文の定義に当たるかで判断されます。",
  },
  {
    q: "ハラスメントを受けたら、どこに相談すればよいですか？",
    a: "厚生労働省は、まず勤務先の相談窓口（人事労務の相談担当者や信頼できる上司）や労働組合への相談を案内しています。会社で対応してもらえない場合や社外で相談したい場合は、都道府県労働局の雇用環境・均等部（室）または総合労働相談コーナー（全国378か所、予約不要・無料）に相談できます。総合労働相談コーナーは学生・就活生からの相談も受け付けています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// e-Gov 法令API（現行：2026-10-01施行分／旧：2026-04-01施行分・2025-06-11施行分）で当サイトが確認
const lawRows: { name: string; law: string; now: string; old: string; start: string }[] = [
  {
    name: "パワーハラスメント",
    law: "労働施策総合推進法",
    now: "第31条",
    old: "第30条の2",
    start: "2020年6月1日（中小企業は2022年4月1日）",
  },
  {
    name: "セクシュアルハラスメント",
    law: "男女雇用機会均等法",
    now: "第11条",
    old: "第11条",
    start: "（従前から措置義務）",
  },
  {
    name: "妊娠・出産等に関するハラスメント",
    law: "男女雇用機会均等法",
    now: "第15条",
    old: "第11条の3",
    start: "（従前から措置義務）",
  },
  {
    name: "育児休業・介護休業等に関するハラスメント",
    law: "育児・介護休業法",
    now: "第25条",
    old: "第25条",
    start: "（従前から措置義務）",
  },
  {
    name: "顧客等の言動に起因するハラスメント（カスタマーハラスメント）",
    law: "労働施策総合推進法",
    now: "第33条",
    old: "（規定なし）",
    start: "2026年10月1日",
  },
  {
    name: "求職者等に対するセクシュアルハラスメント",
    law: "男女雇用機会均等法",
    now: "第13条",
    old: "（規定なし）",
    start: "2026年10月1日",
  },
];

// 厚生労働省「令和7年度 雇用環境・均等部（室）における雇用均等関係法令の施行状況」表2-1・表3-1・表5-1、
// 「令和7年度個別労働紛争解決制度の施行状況」第1表 から当サイトが抜き出し、増減率を計算
const statRows: { label: string; v: string[]; strong?: boolean }[] = [
  { label: "パワーハラスメント（労働施策総合推進法）", v: ["60,053", "70,429", "77,514", "+10.1％", "+29.1％"], strong: true },
  { label: "セクシュアルハラスメント（均等法）", v: ["7,414", "7,727", "8,723", "+12.9％", "+17.7％"] },
  { label: "妊娠・出産等に関するハラスメント（均等法）", v: ["1,756", "1,580", "1,663", "+5.3％", "-5.3％"] },
  { label: "育児休業等に関するハラスメントの防止措置（育介法）", v: ["1,475", "1,381", "1,540", "+11.5％", "+4.4％"] },
  { label: "介護休業等に関するハラスメントの防止措置（育介法）", v: ["623", "492", "548", "+11.4％", "-12.0％"] },
  { label: "（参考）民事上の個別労働紛争「いじめ・嫌がらせ」", v: ["60,125", "54,987", "55,614", "+1.1％", "-7.5％"] },
];

const otherRows: { label: string; v: string[] }[] = [
  { label: "総合労働相談件数", v: ["1,210,412", "1,201,881", "1,198,010"] },
  { label: "うち民事上の個別労働紛争の相談件数", v: ["266,162", "267,755", "277,053"] },
  { label: "民事上の個別労働紛争「いじめ・嫌がらせ」", v: ["60,125", "54,987", "55,614"] },
  { label: "民事上の個別労働紛争「自己都合退職」", v: ["42,472", "41,502", "38,386"] },
  { label: "民事上の個別労働紛争「労働条件の引き下げ」", v: ["30,234", "30,833", "33,368"] },
];

export default function HarassmentTypesPage() {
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
          { name: "ハラスメントの種類" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ハラスメントの種類一覧｜法律で防止措置が義務づけられた6種類と相談件数
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】職場のハラスメントの種類</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>2026年10月1日時点で、法律により事業主に防止措置（相談体制の整備など）が義務づけられている職場のハラスメントは、パワハラ、セクハラ、妊娠・出産等に関するハラスメント、育児休業・介護休業等に関するハラスメント、カスタマーハラスメント、求職者等に対するセクハラの6種類です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・カスタマーハラスメントと求職者等へのセクハラは、令和7年法律第63号による改正で2026年10月1日から義務化されました。この改正で条文番号も変わり、パワハラは労働施策総合推進法第31条（旧第30条の2）、妊娠・出産等に関するハラスメントは男女雇用機会均等法第15条（旧第11条の3）になっています</li>
              <li>・パワハラは「優越的な関係を背景とした言動」「業務上必要かつ相当な範囲を超えたもの」「就業環境が害される」の3要素をすべて満たすものをいい、代表的な類型は身体的な攻撃・精神的な攻撃・人間関係からの切り離し・過大な要求・過小な要求・個の侵害の6つです</li>
              <li>・令和7年度に都道府県労働局の雇用環境・均等部（室）に寄せられたパワハラの相談は7万7,514件で、令和5年度から約29％増えています（当サイトが厚生労働省の公表資料から計算）</li>
              <li>・モラハラ・テクハラなどの呼び方には法律上の定義がなく、言動の内容が上記の定義に当たるかで判断されます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          職場の人間関係や上司の言動は、転職を考えるきっかけとして多く挙げられるテーマです。ただし「ハラスメント」という言葉は広く使われるため、法律上の定義に当たるものと、一般的な呼び方にすぎないものを分けて理解しておくと、社内外に相談するときや転職の判断をするときに役立ちます。本記事では、e-Gov法令検索で取得した現行の条文、厚生労働省の指針、厚生労働省が公表している相談件数の統計をもとに、職場のハラスメントの種類を整理しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は法律上の判断を代行するものではありません。個別の言動がハラスメントに当たるかどうかは、事実関係によって判断が異なるため、相談先（後述）でご確認ください。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "e-Gov法令検索（法令API）労働施策総合推進法・男女雇用機会均等法・育児・介護休業法",
            "厚生労働省 パワハラ防止指針（令和2年厚生労働省告示第5号）",
            "厚生労働省 職場におけるハラスメントの防止のために",
            "厚生労働省 令和7年度 雇用均等関係法令の施行状況",
            "厚生労働省 令和7年度個別労働紛争解決制度の施行状況",
            "厚生労働省 令和5年度 職場のハラスメントに関する実態調査",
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法律で防止措置が義務づけられたハラスメント6種類（根拠条文の新旧対照）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表は、当サイトがe-Gov法令APIで現行の条文（2026年10月1日施行分）と改正前の条文を取得し、ハラスメントの種類ごとに根拠条文を対照したものです。いずれの条文も、事業主に対して「当該労働者からの相談に応じ、適切に対応するために必要な体制の整備その他の雇用管理上必要な措置を講じなければならない」と定めています。また、相談したことや事業主の調査に協力して事実を述べたことを理由とする解雇その他の不利益な取扱いを禁止しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ハラスメントの種類</th>
                  <th className={th}>法律</th>
                  <th className={th}>現行の条文（2026年10月1日〜）</th>
                  <th className={th}>改正前の条文</th>
                  <th className={th}>事業主の措置義務の開始</th>
                </tr>
              </thead>
              <tbody>
                {lawRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.law}</td>
                    <td className={td}>{r.now}</td>
                    <td className={td}>{r.old}</td>
                    <td className={td}>{r.start}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各条文を整理したものです。法律名は略称で、正式名称は出典一覧に記載しています。パワハラの措置義務の開始時期は厚生労働省「職場におけるハラスメントの防止のために」の記載によります。セクハラ・妊娠出産等・育児介護休業等の措置義務の開始時期は本記事では確認していないため、「従前から措置義務」としています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            各条文の定義の要点は次のとおりです（条文の文言を当サイトが要約）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mt-2">
            <li>パワハラ：職場において行われる優越的な関係を背景とした言動であって、業務上必要かつ相当な範囲を超えたものにより、雇用する労働者の就業環境が害されること</li>
            <li>セクハラ：職場において行われる性的な言動に対する労働者の対応により労働条件について不利益を受けること、または性的な言動により就業環境が害されること</li>
            <li>妊娠・出産等に関するハラスメント：女性労働者が妊娠したこと、出産したこと、産前産後休業を請求・取得したことなどに関する言動により就業環境が害されること</li>
            <li>育児休業・介護休業等に関するハラスメント：育児休業、介護休業その他の子の養育または家族の介護に関する制度・措置の利用に関する言動により就業環境が害されること</li>
            <li>カスタマーハラスメント：顧客、取引の相手方、施設の利用者その他の事業に関係を有する者の言動であって、業務の性質その他の事情に照らして社会通念上許容される範囲を超えたものにより、就業環境が害されること</li>
            <li>求職者等に対するセクハラ：求職者等の求職活動等において、事業主が雇用する労働者が行う性的な言動により、求職活動等が阻害されること</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、厚生労働省は、フリーランス・事業者間取引適正化等法（2024年11月1日施行）により、フリーランスに業務委託を行う発注事業者にも、業務委託に関するハラスメントについて相談体制の整備等の措置が義務づけられていると案内しています。業務委託で働くエンジニアの場合は、この法律が関係します。
          </p>
        </section>

        <section id="power" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">パワハラの3要素と6類型</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のパワハラ防止指針（令和2年厚生労働省告示第5号、令和8年10月1日適用版）は、職場におけるパワハラを、次の3つの要素をすべて満たすものと定めています。客観的にみて、業務上必要かつ相当な範囲で行われる適正な業務指示や指導はパワハラに該当しないとしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li>優越的な関係を背景とした言動であること</li>
            <li>業務上必要かつ相当な範囲を超えたものであること</li>
            <li>労働者の就業環境が害されるものであること</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            「優越的な関係」には、職務上の地位が上位の者による言動のほか、同僚または部下による言動で、その者が業務上必要な知識や豊富な経験を有しており、その者の協力を得なければ業務の円滑な遂行が困難であるものや、同僚または部下からの集団による行為で抵抗・拒絶が困難なものも含まれるとされています。役職上は上司でなくても、特定の技術や仕様を一人だけが把握しているような状況では、この考え方が関係します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            指針は代表的な言動の類型として次の6つを挙げ、類型ごとに該当すると考えられる例・該当しないと考えられる例を示しています。表の例は指針から抜粋したもので、指針はこれらが限定列挙ではないことに留意するよう求めています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>類型（指針の表記）</th>
                  <th className={th}>該当すると考えられる例（抜粋）</th>
                  <th className={th}>該当しないと考えられる例（抜粋）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>身体的な攻撃（暴行・傷害）</td><td className={td}>殴打、足蹴りを行うこと。相手に物を投げつけること</td><td className={td}>誤ってぶつかること</td></tr>
                <tr><td className={td}>精神的な攻撃（脅迫・名誉棄損・侮辱・ひどい暴言）</td><td className={td}>人格を否定するような言動。必要以上に長時間にわたる厳しい叱責を繰り返し行うこと。相手の能力を否定し罵倒するような内容の電子メール等を、相手を含む複数の労働者宛てに送信すること</td><td className={td}>遅刻など社会的ルールを欠いた言動が再三注意しても改善されない労働者に対して、一定程度強く注意をすること</td></tr>
                <tr><td className={td}>人間関係からの切り離し（隔離・仲間外し・無視）</td><td className={td}>意に沿わない労働者を仕事から外し、長期間にわたり別室に隔離したり自宅研修させたりすること。同僚が集団で無視をし、職場で孤立させること</td><td className={td}>新規に採用した労働者を育成するために短期間集中的に別室で研修等を実施すること</td></tr>
                <tr><td className={td}>過大な要求（業務上明らかに不要なことや遂行不可能なことの強制・仕事の妨害）</td><td className={td}>新卒採用者に必要な教育を行わないまま到底対応できないレベルの業績目標を課し、達成できなかったことに対し厳しく叱責すること。業務とは関係のない私的な雑用の処理を強制すること</td><td className={td}>業務の繁忙期に、業務上の必要性から、担当者に通常時よりも一定程度多い業務の処理を任せること</td></tr>
                <tr><td className={td}>過小な要求（業務上の合理性なく能力や経験とかけ離れた程度の低い仕事を命じることや仕事を与えないこと）</td><td className={td}>管理職である労働者を退職させるため、誰でも遂行可能な業務を行わせること。嫌がらせのために仕事を与えないこと</td><td className={td}>労働者の能力に応じて、一定程度業務内容や業務量を軽減すること</td></tr>
                <tr><td className={td}>個の侵害（私的なことに過度に立ち入ること）</td><td className={td}>職場外でも継続的に監視したり、私物の写真撮影をしたりすること。性的指向・ジェンダーアイデンティティや病歴などの機微な個人情報を、本人の了解を得ずに他の労働者に暴露すること</td><td className={td}>労働者への配慮を目的として、家族の状況等についてヒアリングを行うこと</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「事業主が職場における優越的な関係を背景とした言動に起因する問題に関して雇用管理上講ずべき措置等についての指針（令和２年厚生労働省告示第５号）【令和８年10月１日適用】」。例は当サイトが抜粋したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            指針は、「就業環境が害される」かどうかは「平均的な労働者の感じ方」、すなわち同様の状況で当該言動を受けた場合に、社会一般の労働者が就業する上で看過できない程度の支障が生じたと感じるかどうかを基準とすることが適当としています。また、商品の買い取り強要等に関連する言動も、3要素をすべて満たす場合にはパワハラに該当すると明記しています。
          </p>
        </section>

        <section id="kaisei" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2026年10月1日から義務化されたカスハラ・求職者等へのセクハラ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律等の一部を改正する法律」（令和7年法律第63号）により、労働施策総合推進法と男女雇用機会均等法が改正されました。厚生労働省は、2026年（令和8年）10月1日から、カスタマーハラスメント対策と求職者等に対するセクシュアルハラスメント対策がすべての事業主の義務になったと案内しています。施行期日は政令（令和8年政令第17号）で定められています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>カスタマーハラスメント</th>
                  <th className={th}>求職者等に対するセクハラ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>根拠条文</td><td className={td}>労働施策総合推進法 第33条・第34条</td><td className={td}>男女雇用機会均等法 第13条・第14条</td></tr>
                <tr><td className={td}>行為者</td><td className={td}>顧客、取引の相手方、施設の利用者その他の事業に関係を有する者（顧客等）</td><td className={td}>事業主が雇用する労働者</td></tr>
                <tr><td className={td}>守られる人</td><td className={td}>事業主が雇用する労働者</td><td className={td}>求職者その他これに類する者として厚生労働省令で定めるもの（求職者等）</td></tr>
                <tr><td className={td}>指針</td><td className={td}>令和8年厚生労働省告示第51号</td><td className={td}>令和8年厚生労働省告示第52号</td></tr>
                <tr><td className={td}>施行日</td><td className={td}>2026年10月1日</td><td className={td}>2026年10月1日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトがe-Gov法令APIの条文と厚生労働省のページを整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            カスタマーハラスメントの条文では、「顧客等」に取引の相手方が含まれています。受託開発や客先での作業がある働き方では、発注元や常駐先の担当者の言動も、文言上は「顧客等の言動」に含まれ得ます。ただし、個別の言動が「社会通念上許容される範囲を超えた」かどうかは状況によって判断されるため、該当性は指針や相談先でご確認ください。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">種類別の相談件数（令和5〜7年度・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            都道府県労働局の雇用環境・均等部（室）に寄せられた相談のうち、ハラスメントに関するものを種類別に抜き出し、3年分を並べて増減率を当サイトで計算しました。数値は厚生労働省「令和7年度 雇用環境・均等部（室）における雇用均等関係法令の施行状況」の表2-1・表3-1・表5-1に掲載された令和5〜7年度の値です。参考として、総合労働相談コーナーに寄せられた民事上の個別労働紛争のうち「いじめ・嫌がらせ」の件数（「令和7年度個別労働紛争解決制度の施行状況」第1表）も載せています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>相談の種類</th>
                  <th className={thr}>令和5年度</th>
                  <th className={thr}>令和6年度</th>
                  <th className={thr}>令和7年度</th>
                  <th className={thr}>前年度比</th>
                  <th className={thr}>令和5年度比</th>
                </tr>
              </thead>
              <tbody>
                {statRows.map((r) => (
                  <tr key={r.label} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：件。増減率は当サイトが小数第2位を四捨五入して計算しました。パワハラの件数は、労働施策総合推進法の相談件数のうちパワーハラスメント（資料では改正前の条文番号「第30条の2関係」）に関するもので、令和7年度の内訳は法令・制度の内容等に係る問合せ3万3,583件、同法違反の疑いのある相談4万3,931件です。カスハラと求職者等へのセクハラは2026年10月1日施行のため、令和7年度の統計には項目がありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">表から読み取れることは次のとおりです。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mt-2">
            <li>令和7年度に労働局の雇用環境・均等部（室）に寄せられたハラスメント関係の相談（表の上5行）の合計は8万9,988件で、そのうちパワハラが86.1％を占めています（当サイト計算）</li>
            <li>パワハラの相談は令和5年度の6万53件から令和7年度の7万7,514件へ、2年で約29％増えています。セクハラも同じ期間に約18％増えています</li>
            <li>総合労働相談コーナーの「いじめ・嫌がらせ」の相談は5万5,614件で、民事上の個別労働紛争の相談内容別では14年連続で最多です（厚生労働省の報道発表）</li>
            <li>相談件数は相談が寄せられた数であり、ハラスメントの発生件数やハラスメントと認定された件数ではありません。制度の周知が進むと相談が増えることもあるため、増減は目安としてご覧ください</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、令和4年4月の改正労働施策総合推進法の全面施行に伴い、同法上のパワハラに関する相談は「いじめ・嫌がらせ」には計上されず、別途集計されています。このため、「いじめ・嫌がらせ」の件数とパワハラの件数は重複しない別の集計です。ただし、相談の窓口・集計の方法が異なるため、合計してハラスメント全体の件数とみなすことは避けています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-3">（参考）総合労働相談の全体像</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>令和5年度</th>
                  <th className={thr}>令和6年度</th>
                  <th className={thr}>令和7年度</th>
                </tr>
              </thead>
              <tbody>
                {otherRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：件。出典：厚生労働省「令和7年度個別労働紛争解決制度の施行状況」（令和8年7月7日公表）。相談内容別の件数は、1回の相談で複数の内容にまたがる場合にそれぞれ計上した延べ件数です。</p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">過去3年間にハラスメントを受けた人の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の委託事業「令和5年度 職場のハラスメントに関する実態調査」（労働者等調査・一般サンプル調査）では、全国の企業・団体に勤務する20〜64歳の男女労働者8,000名を対象にインターネット調査（2024年1月11日〜29日）を行っています。過去3年間に勤務先でハラスメントを受けた割合は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ハラスメントの種類</th>
                  <th className={thr}>過去3年間に受けた割合</th>
                  <th className={th}>補足（報告書の記載）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>パワハラ</td><td className={tdr}>19.3％</td><td className={td}>男女で大きな違いはない（男性19.4％、女性19.2％）</td></tr>
                <tr><td className={td}>顧客等からの著しい迷惑行為</td><td className={tdr}>10.8％</td><td className={td}>接客頻度が高いほど経験した割合が高い</td></tr>
                <tr><td className={td}>セクハラ</td><td className={tdr}>6.3％</td><td className={td}>女性8.9％、男性3.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和５年度 職場のハラスメントに関する実態調査 報告書（概要）」図表17ほか（n=8,000）。調査会社のパネルを使ったインターネット調査で、回答者の自己申告にもとづく割合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ調査では、受けたパワハラの内容は「脅迫・名誉毀損・侮辱・ひどい暴言（精神的な攻撃）」が48.5％と最も多く、次いで「業務上明らかに不要なこと、遂行不可能なことの強制、仕事の妨害（過大な要求）」が38.8％でした。パワハラ、セクハラを受けた後の行動としては「何もしなかった」がそれぞれ36.9％、51.7％で最も多かったと報告されています。
          </p>
        </section>

        <section id="zokusho" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「〇〇ハラ」と呼ばれる俗称の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            モラハラ（モラルハラスメント）、テクハラ（テクノロジーハラスメント）など、「〇〇ハラ」という呼び方は多数ありますが、本記事で確認した3つの法律には、これらの名称の定義はありません。法律上の扱いは、名称ではなく言動の内容で決まります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>職場での言動が、優越的な関係を背景とし、業務上必要かつ相当な範囲を超え、就業環境を害するものであれば、呼び方にかかわらずパワハラの定義に当たります</li>
            <li>性的な言動であれば、セクハラの定義に照らして判断されます</li>
            <li>どの定義にも当たらない場合でも、厚生労働省の総合労働相談コーナーは「いじめ・嫌がらせ」を含むあらゆる分野の労働問題を相談の対象としています</li>
          </ul>
        </section>

        <section id="engineer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの働き方で確認しておきたい点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアは、派遣・客先での作業・業務委託など、雇用主と実際に働く場所が異なる働き方をすることがあります。公式資料で確認できた範囲では、次の点が関係します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>働き方</th>
                  <th className={th}>公式資料に記載されていること</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>派遣で働く場合</td><td className={td}>派遣先（労働者派遣の役務の提供を受ける者）も、指揮命令の下に労働させる派遣労働者を雇用する事業主とみなされ、パワハラについての措置を講じる必要がある</td><td className={td}>パワハラ防止指針 2(3)</td></tr>
                <tr><td className={td}>出張先・打ち合わせ先など</td><td className={td}>「職場」には、通常就業している場所以外でも、労働者が業務を遂行する場所が含まれる</td><td className={td}>パワハラ防止指針 2(2)</td></tr>
                <tr><td className={td}>取引先・顧客からの言動</td><td className={td}>2026年10月1日から、取引の相手方を含む「顧客等」の言動について、雇用主に相談体制の整備等の措置が義務づけられた。取引先などからセクハラを受けた場合も、自分の勤める会社に相談するよう案内されている</td><td className={td}>労働施策総合推進法 第33条、厚生労働省 職場におけるハラスメントの防止のために</td></tr>
                <tr><td className={td}>フリーランス（業務委託）</td><td className={td}>発注事業者に、業務委託に関するハラスメントについて相談体制の整備等の措置が義務づけられている（2024年11月1日施行）</td><td className={td}>厚生労働省 職場におけるハラスメントの防止のために</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。個別の契約形態でどの規定が適用されるかは、相談先でご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            IT業界の労働時間や残業の状況は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界の労働時間・残業・離職率の公的統計</Link>で、情報通信業のメンタルヘルス不調の統計は<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link>でご説明しています。
          </p>
        </section>

        <section id="soudan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハラスメントを受けたときの相談先</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、ハラスメントを受けたときの対応として、意思を伝えること、会社の相談窓口に相談すること、会社で対応してもらえない場合や社外で相談したい場合は都道府県労働局に相談することを案内しています。公式に記載されている相談先は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>相談先</th>
                  <th className={th}>内容（公式の記載）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>勤務先の相談窓口・労働組合</td><td className={td}>人事労務などの相談担当者や信頼できる上司に相談する。労働組合に相談する方法もある。事業主には相談体制の整備が義務づけられており、相談したことを理由とする不利益な取扱いは禁止されている</td></tr>
                <tr><td className={td}>都道府県労働局 雇用環境・均等部（室）</td><td className={td}>パワハラ・セクハラ・妊娠出産等・育児介護休業等のハラスメントの相談を受け付ける。匿名でも相談でき、プライバシーは厳守、相談は無料。受付時間は8時30分〜17時15分（土日祝日・年末年始を除く。多言語リーフレットの記載）</td></tr>
                <tr><td className={td}>総合労働相談コーナー</td><td className={td}>各都道府県労働局、全国の労働基準監督署内などの378か所に設置。解雇、配置転換、いじめ・嫌がらせ、パワハラなどあらゆる分野の労働問題が対象。予約不要・無料、学生・就活生の相談も受け付ける。土日祝日・年末年始は閉庁</td></tr>
                <tr><td className={td}>紛争解決の援助・調停</td><td className={td}>労働施策総合推進法などに、都道府県労働局長による紛争解決の援助と、調停の規定がある。令和7年度の同法（パワハラ関係）の援助申立受理は1,675件、調停申請受理は692件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「職場におけるハラスメントの防止のために」「総合労働相談コーナーのご案内」、多言語リーフレット「職場におけるハラスメントは許されない行為です」、「令和7年度 雇用均等関係法令の施行状況」。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            相談の際は、言動があった日時・場所・内容、その場にいた人、メールやチャットの記録などを手元に整理しておくと、事実関係を説明しやすくなります。心身の不調が出ている場合は、医療機関の受診も検討してください。不調と働き方の見直しについては<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">エンジニアの燃え尽き症候群と転職判断</Link>でご説明しています。
          </p>
        </section>

        <section id="tenshoku" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハラスメントを理由に転職・退職する場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハラスメントを理由に退職する場合、雇用保険の手続きで離職理由が関係することがあります。ハローワークインターネットサービスの「特定受給資格者及び特定理由離職者の範囲の概要」では、「解雇」等により離職した者のひとつとして、次の場合が挙げられています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>上司、同僚等からの故意の排斥または著しい冷遇もしくは嫌がらせを受けたことによって離職した者</li>
            <li>事業主が職場におけるセクシュアルハラスメントの事実を把握していながら、雇用管理上の必要な措置を講じなかったことにより離職した者</li>
            <li>事業主が職場における妊娠、出産、育児休業、介護休業等に関する言動により労働者の就業環境が害されている事実を把握していながら、雇用管理上の必要な措置を講じなかったことにより離職した者</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            特定受給資格者に当たるかどうかはハローワークが個別に判断します。退職前に記録を残し、離職票の離職理由に異議がある場合はハローワークで申し立てることになります。失業保険の受給の流れは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            転職活動の面接で退職理由を伝える際は、事実を簡潔に述べたうえで、次の職場で実現したい働き方に話をつなげると、前職の批判に終始する印象を避けやすくなります。伝え方の例は<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>でご説明しています。なお、2026年10月1日からは、応募先企業の社員による求職者等へのセクハラについても、企業に防止措置が義務づけられています（男女雇用機会均等法第13条）。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>IT業界の労働時間・残業の公的統計：<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link></li>
            <li>情報通信業のメンタルヘルス不調の統計：<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link></li>
            <li>休職と転職の見極め方：<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">エンジニアの燃え尽き症候群と転職判断</Link></li>
            <li>面接での退職理由の伝え方：<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link></li>
            <li>退職後の失業保険：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>退職の切り出し方と引き止めへの対応：<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月6日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律」（昭和41年法律第132号、令和8年10月1日施行分。第31条・第33条・第34条）：<a href="https://laws.e-gov.go.jp/law/341AC0000000132" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/341AC0000000132</a>（法令API：https://laws.e-gov.go.jp/api/2/law_data/341AC0000000132 で取得。改正前の第30条の2は令和8年4月1日施行分で確認）</li>
            <li>e-Gov法令検索「雇用の分野における男女の均等な機会及び待遇の確保等に関する法律」（昭和47年法律第113号、令和8年10月1日施行分。第11条・第13条・第15条）：<a href="https://laws.e-gov.go.jp/law/347AC0000000113" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/347AC0000000113</a>（法令API：https://laws.e-gov.go.jp/api/2/law_data/347AC0000000113 で取得。改正前の第11条の3は令和7年6月11日施行分で確認）</li>
            <li>e-Gov法令検索「育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律」（平成3年法律第76号。第25条）：<a href="https://laws.e-gov.go.jp/law/403AC0000000076" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/403AC0000000076</a></li>
            <li>厚生労働省「職場におけるハラスメントの防止のために（セクシュアルハラスメント／妊娠・出産・育児休業等に関するハラスメント／パワーハラスメント）」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyoukintou/seisaku06/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyoukintou/seisaku06/index.html</a></li>
            <li>厚生労働省「令和７年の労働施策総合推進法等の一部改正について」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyoukintou/zaitaku/index_00003.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyoukintou/zaitaku/index_00003.html</a></li>
            <li>厚生労働省「事業主が職場における優越的な関係を背景とした言動に起因する問題に関して雇用管理上講ずべき措置等についての指針（令和２年厚生労働省告示第５号）【令和８年10月１日適用】」：<a href="https://www.mhlw.go.jp/content/11900000/000584512.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/000584512.pdf</a></li>
            <li>厚生労働省「令和７年度雇用環境・均等部（室）における雇用均等関係法令の施行状況について」：<a href="https://www.mhlw.go.jp/content/11900000/001730947.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001730947.pdf</a></li>
            <li>厚生労働省「「令和７年度個別労働紛争解決制度の施行状況」を公表します」（令和8年7月7日）：<a href="https://www.mhlw.go.jp/stf/houdou/newpage_00235.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/houdou/newpage_00235.html</a>（資料PDF：https://www.mhlw.go.jp/content/11909000/001719720.pdf）</li>
            <li>厚生労働省「令和５年度 職場のハラスメントに関する実態調査 報告書（概要）」：<a href="https://www.mhlw.go.jp/content/11200000/001541298.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/001541298.pdf</a></li>
            <li>厚生労働省「総合労働相談コーナーのご案内」：<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</a></li>
            <li>厚生労働省 多言語リーフレット「職場におけるハラスメントは許されない行為です」（日本語版）：<a href="https://www.mhlw.go.jp/content/11900000/001225659.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001225659.pdf</a></li>
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT業界はブラックか｜公的統計で比較", href: "/knowledge/it-industry-working-conditions/" },
              { name: "SEのメンタルヘルス不調の実態", href: "/knowledge/se-mental-health/" },
              { name: "エンジニアの燃え尽き症候群と転職判断", href: "/knowledge/burnout/" },
              { name: "退職理由の伝え方", href: "/knowledge/resignation-reason/" },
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
