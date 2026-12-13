import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "履歴書の職歴欄の派遣の書き方｜派遣元・派遣先の書き分けと登録型・無期雇用・紹介予定派遣の記入例【2026年】";
const DESCRIPTION =
  "履歴書の職歴欄に派遣の経歴を書く場合は、雇用主である派遣元（派遣会社）を会社名として書き、派遣先は就業先として添える方法が基本です。登録型・無期雇用派遣・紹介予定派遣・派遣先が複数ある場合の記入例と比較表を、労働者派遣法と厚生労働省の資料で整理しました。";
const URL = "/knowledge/rirekisho-haken/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "派遣元と派遣先：職歴欄で書き分ける理由（労働者派遣法）" },
  { id: "compare", label: "派遣の種類ごとの書き方の比較表（当サイト作成）" },
  { id: "data", label: "IT職の派遣は無期雇用が8割超（当サイト計算）" },
  { id: "samples", label: "記入例（当サイト作成の書式見本）" },
  { id: "many", label: "派遣先が多く、行数が足りない場合" },
  { id: "check", label: "書く前に確認する書類と記録" },
  { id: "notes", label: "履歴書の提出と派遣の決まり" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "履歴書の職歴欄には、派遣元と派遣先のどちらを書けばよいですか？",
    a: "労働者派遣法第2条第1号は、労働者派遣を「自己の雇用する労働者を、当該雇用関係の下に、かつ、他人の指揮命令を受けて、当該他人のために労働に従事させること」と定めています。雇用主は派遣元（派遣会社）であるため、当サイトでは、入社・退職に当たる行には派遣元を書き、派遣先は「〇〇株式会社に派遣（〇〇業務）」のように就業先として添える書き方をおすすめしています。厚生労働省履歴書様式例には派遣の書き方の定めはないため、応募先の指定があればそちらを優先してください。",
  },
  {
    q: "派遣会社に登録しただけの期間も職歴に書きますか？",
    a: "厚生労働省のパンフレット「派遣で働くときに特に知っておきたいこと」は、登録型派遣について、派遣登録の後、派遣契約の締結を経て労働契約を締結し、派遣就業を開始する流れを示しています。登録しただけで派遣就業をしていない期間は労働契約がないため、当サイトでは職歴欄には書かない扱いを目安としています。",
  },
  {
    q: "登録型派遣で派遣先が変わるたびに「入社」「退職」と書く必要がありますか？",
    a: "登録型派遣（有期雇用派遣）では、派遣先ごとに派遣元と期間を定めた労働契約を結ぶのが一般的なため、厳密には派遣先ごとに雇用期間が区切られます。ただし、同じ派遣元から続けて派遣された期間は、派遣元を1行目に書き、派遣先を期間つきで並べ、最後に「契約期間満了により退職」とまとめる書き方でも、雇用主と就業先は読み取れます。当サイトの記入例はこの形で作成しています。",
  },
  {
    q: "無期雇用派遣の場合、派遣先が変わったことは退職になりますか？",
    a: "無期雇用派遣労働者は、労働者派遣法第30条の2で「期間を定めないで雇用される派遣労働者」とされています。派遣先が変わっても派遣元との雇用契約は続くため、職歴欄では退職とせず、派遣元の入社の行の下に派遣先を順に書くのが目安です。厚生労働省のQ&Aも、無期雇用派遣労働者について、派遣の終了のみを理由として解雇してはならないとする指針を紹介しています。",
  },
  {
    q: "紹介予定派遣から派遣先の社員になった場合はどう書きますか？",
    a: "紹介予定派遣は、派遣期間の終了前に派遣先に雇用されることを予定して行う労働者派遣です（労働者派遣法第2条第4号）。派遣期間中の雇用主は派遣元で、派遣先に雇用された日からは派遣先が雇用主になります。当サイトでは、派遣元の行に「紹介予定派遣として〇〇株式会社に派遣」と書き、次の行に派遣先への入社を書く方法をおすすめしています。派遣元・派遣先の指針により、同じ派遣労働者の紹介予定派遣の期間は6か月を超えないこととされています。",
  },
  {
    q: "SES（客先常駐）の経歴も派遣と同じように書きますか？",
    a: "SES は一般に準委任契約などの業務委託として行われ、労働者派遣とは契約の形が異なります。ただし、雇用主が所属会社で、作業場所が顧客先という点は共通するため、職歴欄には雇用契約を結んだ会社を書き、常駐先は職務経歴書で説明する方法が目安です。契約の見分け方は当サイトの「SESの見分け方」で扱っています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：労働者派遣法（e-Gov 法令API v2、2026年12月14日確認）・厚生労働省資料から整理
const compareRows: {
  kind: string;
  employer: string;
  enter: string;
  leave: string;
  limit: string;
  howto: string;
}[] = [
  {
    kind: "登録型派遣（有期雇用派遣）",
    employer: "派遣元。派遣就業のたびに期間を定めた労働契約を結ぶ",
    enter: "派遣先が決まり、派遣元と労働契約を結んだとき（登録だけでは入社に当たらない）",
    leave: "労働契約の期間が満了したとき",
    limit: "同じ組織単位への派遣は3年まで（第35条の3・第40条の3）",
    howto: "1行目に派遣元と「派遣社員として就業」、2行目以降に派遣先と業務、最後に「契約期間満了により退職」",
  },
  {
    kind: "無期雇用派遣（常用型）",
    employer: "派遣元。期間の定めのない労働契約",
    enter: "派遣元に入社したとき",
    leave: "派遣元を退職したとき（派遣先が変わっても退職ではない）",
    limit: "期間制限の対象外（第40条の2第1項第1号）",
    howto: "1行目に派遣元への入社（無期雇用派遣社員として）、その下に派遣先を期間つきで並べる。退職理由は通常の会社と同じ書き方",
  },
  {
    kind: "紹介予定派遣",
    employer: "派遣期間中は派遣元、直接雇用後は派遣先",
    enter: "派遣期間の開始時は派遣元、直接雇用の日に派遣先",
    leave: "派遣元：派遣期間の終了時。派遣先に雇用されなかった場合も同様",
    limit: "指針により同じ派遣労働者は6か月まで",
    howto: "派遣元の行に「紹介予定派遣として〇〇株式会社に派遣」、続けて派遣先への入社。直接雇用に至らなかった場合は契約期間満了により退職",
  },
  {
    kind: "（参考）SES・客先常駐（準委任など）",
    employer: "所属会社（業務委託の受託者）",
    enter: "所属会社に入社したとき",
    leave: "所属会社を退職したとき",
    limit: "労働者派遣ではないため派遣法の期間制限は適用されない",
    howto: "所属会社を書き、常駐先は職務経歴書で説明。常駐先の名称を出してよいかは守秘義務を確認",
  },
];

// 厚生労働省「労働者派遣事業の令和７年６月１日現在の状況（速報）」表2-1・表2-4（2026年12月14日確認）
const dataRows: { label: string; muki: string; yuki: string; total: string; rate: string }[] = [
  { label: "派遣労働者全体", muki: "874,747人", yuki: "1,134,347人", total: "2,009,094人", rate: "43.5％" },
  { label: "うち 情報処理・通信技術者", muki: "169,018人", yuki: "28,407人", total: "197,425人", rate: "85.6％" },
];

const sampleToroku = `【記入例A：登録型派遣（有期雇用派遣）】
※当サイト作成の書式見本です。年月・会社名は記入例で、実在の人物・経歴ではありません。

年    月  学歴・職歴
                 職歴
20XX  4   株式会社（派遣元A） 派遣社員として就業
          　（株式会社（派遣先B）に派遣　ITヘルプデスク業務）
20XX  4   　（株式会社（派遣先C）に派遣　社内システムの運用・保守業務）
20XX  3   株式会社（派遣元A） 契約期間満了により退職`;

const sampleMuki = `【記入例B：無期雇用派遣】
※当サイト作成の書式見本です。年月・会社名は記入例で、実在の人物・経歴ではありません。

年    月  学歴・職歴
                 職歴
20XX  4   株式会社（派遣元D） 入社（無期雇用派遣社員）
          　（株式会社（派遣先E）に派遣　業務系Webアプリケーションの開発）
20XX 10   　（株式会社（派遣先F）に派遣　クラウド基盤の設計・構築）
          現在に至る`;

const sampleShokai = `【記入例C：紹介予定派遣から直接雇用】
※当サイト作成の書式見本です。年月・会社名は記入例で、実在の人物・経歴ではありません。

年    月  学歴・職歴
                 職歴
20XX  4   株式会社（派遣元G） 紹介予定派遣として就業
          　（株式会社（派遣先H）に派遣　インフラ運用業務）
20XX  9   株式会社（派遣元G） 契約期間満了により退職
20XX 10   株式会社（派遣先H） 入社（紹介予定派遣を経て正社員として採用）
          現在に至る`;

const sampleMany = `【記入例D：派遣先が多く、行数が足りない場合】
※当サイト作成の書式見本です。年月・会社名は記入例で、実在の人物・経歴ではありません。

年    月  学歴・職歴
                 職歴
20XX  4   株式会社（派遣元J） 派遣社員として就業
          　（通信・製造業の計5社に派遣　テスト・運用業務。詳細は職務経歴書に記載）
20XX  3   株式会社（派遣元J） 契約期間満了により退職`;

export default function RirekishoHakenPage() {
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
          { name: "履歴書の職歴欄の派遣の書き方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          履歴書の職歴欄の派遣の書き方｜派遣元・派遣先の書き分けと登録型・無期雇用・紹介予定派遣の記入例
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】派遣の職歴の書き方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              履歴書の職歴欄に派遣の経歴を書く場合は、雇用主である派遣元（派遣会社）を会社名として書き、実際に働いた派遣先は「株式会社〇〇に派遣（〇〇業務）」のように就業先として添える方法が基本です。労働者派遣法では、派遣労働者を雇用するのは派遣元で、派遣先は指揮命令をする立場と定められているためです。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・登録型派遣は、派遣就業の期間ごとに派遣元と労働契約を結びます。登録しただけの期間は職歴に書かないのが目安です</li>
              <li>・無期雇用派遣は、派遣先が変わっても派遣元との雇用は続くため、派遣先の変更を「退職」とは書きません</li>
              <li>・紹介予定派遣で派遣先の社員になった場合は、派遣元の就業と派遣先への入社を別の行に書きます</li>
              <li>・厚生労働省の集計（令和7年6月1日現在）から当サイトで計算すると、情報処理・通信技術者の派遣労働者の85.6％は無期雇用派遣で、派遣労働者全体（43.5％）より高い割合です</li>
              <li>・厚生労働省履歴書様式例には派遣の書き方の定めがありません。応募先の指定がある場合はそちらを優先してください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、履歴書の学歴・職歴欄のうち、派遣で働いた経歴の書き方に絞ってご説明します。雇用主・期間制限・紹介予定派遣の仕組みは、e-Gov 法令API（v2）で確認した労働者派遣法の現行条文と、厚生労働省の指針・パンフレット・Q&amp;Aをもとに整理しています。記入例は当サイトが作成した書式見本で、実在の人物の経歴ではありません。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          履歴書全体の欄の構成や、厚生労働省履歴書様式例と旧JIS様式例の違いは<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "e-Gov 法令API v2：労働者派遣事業の適正な運営の確保及び派遣労働者の保護等に関する法律 第2条・第30条・第30条の2・第32条・第34条・第35条の3・第37条・第40条の2・第40条の3",
            "厚生労働省「派遣元事業主が講ずべき措置に関する指針」「派遣先が講ずべき措置に関する指針」",
            "厚生労働省「労働者派遣事業の令和７年６月１日現在の状況（速報）」「令和６年度 労働者派遣事業報告書の集計結果（速報）」",
            "厚生労働省 パンフレット「派遣で働くときに特に知っておきたいこと」、Q&A「派遣で働く皆様へ」、厚生労働省履歴書様式例",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">派遣元と派遣先：職歴欄で書き分ける理由（労働者派遣法）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働者派遣法第2条第1号は、労働者派遣を「自己の雇用する労働者を、当該雇用関係の下に、かつ、他人の指揮命令を受けて、当該他人のために労働に従事させること」と定めています。雇用関係があるのは派遣元（派遣会社）と派遣労働者の間で、派遣先は指揮命令をする立場です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のパンフレット「派遣で働くときに特に知っておきたいこと」も、派遣の場合、労働契約を結ぶのも、賃金を支払うのも、社会保険・労働保険の手続を行うのも派遣元事業主で、勤務先と仕事上の指揮命令を行うのは派遣先であると整理しています。履歴書の職歴欄は雇用の経歴を時系列で示す欄であるため、当サイトでは次のように書き分けることをおすすめしています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>入社・退職に当たる行：派遣元（雇用主）の会社名</li>
            <li>その下の行：派遣先の会社名と担当業務（「株式会社〇〇に派遣　〇〇業務」）</li>
            <li>担当したシステム・技術・規模：職務経歴書に記載</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            厚生労働省履歴書様式例の学歴・職歴欄には「各別にまとめて書く」という指示があるだけで、派遣の経歴の書き方は定められていません（当サイトで様式例のPDFを確認）。そのため、上記は法令上の雇用関係に沿った当サイトの考え方であり、応募先から書き方の指定がある場合はそちらを優先してください。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">派遣の種類ごとの書き方の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣の働き方は、雇用契約の期間の定めの有無と、直接雇用を予定しているかどうかで分かれます。労働者派遣法第30条は、期間を定めて雇用される派遣労働者を「有期雇用派遣労働者」、第30条の2は期間を定めないで雇用される派遣労働者を「無期雇用派遣労働者」と定めています。比較のため、派遣ではない SES（客先常駐）も参考として並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>雇用主</th>
                  <th className={th}>「入社」に当たる時点</th>
                  <th className={th}>「退職」に当たる時点</th>
                  <th className={th}>派遣の期間制限</th>
                  <th className={th}>職歴欄の書き方（当サイトの考え方）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.employer}</td>
                    <td className={td}>{r.enter}</td>
                    <td className={td}>{r.leave}</td>
                    <td className={td}>{r.limit}</td>
                    <td className={td}>{r.howto}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月14日）。労働者派遣法第2条・第30条・第30条の2・第35条の3・第40条の2・第40条の3（e-Gov 法令API v2、2026年12月14日時点の現行条文）、厚生労働省「派遣元事業主が講ずべき措置に関する指針」第2の15・「派遣先が講ずべき措置に関する指針」第2の18、パンフレット「派遣で働くときに特に知っておきたいこと」をもとに整理しました。「入社」「退職」に当たる時点は、労働契約の始期・終期を履歴書の表記に当てはめた当サイトの考え方です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">期間制限（いわゆる3年ルール）と職歴の書き方</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働者派遣法第35条の3と第40条の3は、派遣先の同じ組織単位（課など）で同じ派遣労働者を3年を超えて受け入れることを禁じています（個人単位の期間制限）。また、第40条の2は、派遣先の事業所ごとの派遣可能期間を3年とし、過半数労働組合等の意見を聴いたうえで延長できると定めています（事業所単位の期間制限）。無期雇用派遣労働者に係る派遣は、第40条の2第1項第1号により期間制限の対象外です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このため、登録型派遣で同じ派遣先に長く勤めた方は、3年を区切りに課や派遣先が変わっている場合があります。同じ派遣先の中で課が変わった場合は、派遣先の行に「（〇〇部〇〇課に異動）」と添えると、職務経歴書と照らし合わせやすくなります。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT職の派遣は無期雇用が8割超（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職歴欄の書き方は、登録型（有期）か無期雇用かで大きく変わります。厚生労働省が公表した「労働者派遣事業の令和７年６月１日現在の状況（速報）」の表2-1（派遣労働者の実人数）と表2-4（業務別派遣労働者数）から、無期雇用派遣労働者の割合を当サイトで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（令和7年6月1日現在）</th>
                  <th className={th}>無期雇用派遣労働者</th>
                  <th className={th}>有期雇用派遣労働者</th>
                  <th className={th}>合計</th>
                  <th className={th}>無期雇用の割合（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {dataRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={td}>{r.muki}</td>
                    <td className={td}>{r.yuki}</td>
                    <td className={td}>{r.total}</td>
                    <td className={td}>{r.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「労働者派遣事業の令和７年６月１日現在の状況（速報）」（令和8年3月31日公表）表2-1・表2-4（2026年12月14日確認）。無期雇用の割合は、無期雇用派遣労働者数÷（無期雇用派遣労働者数＋有期雇用派遣労働者数）で当サイトが計算し、小数第2位を四捨五入しました。速報値のため、確報で数値が変わる場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            派遣労働者全体では有期雇用（登録型）が多数ですが、情報処理・通信技術者に限ると85.6％が無期雇用派遣です。エンジニアとして派遣で働いた方は、派遣元に「入社」し、その社員として複数の派遣先で働いた経歴になっている場合が多いと考えられます。ご自身の契約がどちらに当たるかは、次の「書く前に確認する書類と記録」でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            また、同じ省の「令和６年度 労働者派遣事業報告書の集計結果（速報）」表10によると、派遣契約の期間は「２月超３月以下」が28.4％、「１日以下」が25.7％、「１月超２月以下」が20.9％で、当サイトで合計すると3か月以下の契約が85.7％を占めます。これは派遣元と派遣先の間の契約期間の割合で、一人の派遣労働者が働いた期間とは一致しませんが、派遣先の契約が細かく区切られる傾向がうかがえます。派遣先が多く行数が足りない場合の書き方は後の節でご説明します。
          </p>
        </section>

        <section id="samples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">記入例（当サイト作成の書式見本）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省履歴書様式例の学歴・職歴欄（年・月・内容の3列）に合わせて、派遣の種類ごとの書式見本を作成しました。学歴の行は省略しています。会社名は（派遣元A）のように伏せ字にし、年は「20XX」としています。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">登録型派遣（有期雇用派遣）</h3>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{sampleToroku}</pre>
          <p className="text-slate-600 leading-relaxed mt-3 mb-6">
            派遣元の行に「派遣社員として就業」と書き、派遣先を一段下げて並べます。同じ派遣元から続けて派遣された期間はまとめ、最後に派遣元を「契約期間満了により退職」とします。派遣元が変わった場合は、派遣元ごとに同じ形で書きます。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">無期雇用派遣</h3>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{sampleMuki}</pre>
          <p className="text-slate-600 leading-relaxed mt-3 mb-6">
            派遣元への入社を通常の会社と同じように書き、派遣先は期間つきで並べます。派遣先の変更は退職ではないため、「退職」とは書きません。派遣元を退職する場合は「一身上の都合により退職」など、通常の転職と同じ表記になります。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">紹介予定派遣から直接雇用</h3>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{sampleShokai}</pre>
          <p className="text-slate-600 leading-relaxed mt-3 mb-6">
            派遣期間中の雇用主は派遣元、直接雇用の後は派遣先です。派遣元の退職と派遣先への入社を別の行に書くと、雇用主が切り替わった時点が分かります。派遣先に雇用されなかった場合は、派遣元の行で「契約期間満了により退職」として終えます。
          </p>

          <p className="text-xs text-slate-500">
            上記はいずれも当サイトが作成した書式見本で、実在の人物・会社・経歴とは関係ありません。「派遣社員として就業」「契約期間満了により退職」などの表記は法令で定められたものではなく、当サイトの考え方です。
          </p>
        </section>

        <section id="many" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">派遣先が多く、行数が足りない場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省履歴書様式例（A4版）の学歴・職歴欄は、1ページ目15行・2ページ目7行の計22行です（<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>での当サイト集計）。短期の派遣先が多い場合は、派遣元ごとに派遣先をまとめ、詳細を職務経歴書に任せる方法が目安です。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{sampleMany}</pre>
          <p className="text-slate-600 leading-relaxed mt-3">
            まとめた場合も、派遣元（雇用主）の就業・退職の年月は省略しないことをおすすめします。厚生労働省のパンフレットでは、派遣の場合に社会保険・労働保険の手続を行うのは派遣元事業主とされており、雇用保険などの加入記録と照らし合わせたときに雇用主が分かる書き方にしておくためです。派遣先ごとの業務・技術・期間は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書</Link>に、案件単位の詳細は<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシート</Link>にまとめます。派遣元を何社も替えている場合の説明の仕方は<Link href="/knowledge/job-change-count/" className="text-blue-600 hover:underline">転職回数が多い場合の対策</Link>をご覧ください。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書く前に確認する書類と記録</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣の経歴は派遣先の正式名称や期間を記憶だけで書くと誤りが生じやすいため、次の書類で確かめてから書くことをおすすめします。いずれも労働者派遣法で派遣元に作成や明示が義務付けられているものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>書類・記録</th>
                  <th className={th}>根拠</th>
                  <th className={th}>職歴欄の記入で確認できること</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>派遣労働者として雇い入れる旨の明示</td>
                  <td className={td}>第32条</td>
                  <td className={td}>派遣労働者として雇われたこと、紹介予定派遣であったかどうか</td>
                </tr>
                <tr>
                  <td className={td}>就業条件の明示（就業条件明示書など）</td>
                  <td className={td}>第34条</td>
                  <td className={td}>派遣先の名称、業務の内容、派遣の期間、期間制限に抵触する最初の日</td>
                </tr>
                <tr>
                  <td className={td}>労働条件通知書・労働契約書</td>
                  <td className={td}>労働基準法第15条（労働条件の明示）</td>
                  <td className={td}>雇用主（派遣元）の名称、契約期間の有無（有期か無期か）</td>
                </tr>
                <tr>
                  <td className={td}>派遣元管理台帳（派遣元が作成・保存）</td>
                  <td className={td}>第37条（3年間保存）</td>
                  <td className={td}>無期・有期の別、派遣先の名称、派遣の期間、従事した業務の種類、紹介予定派遣に関する事項</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            労働者派遣法第32条・第34条・第37条（e-Gov 法令API v2、2026年12月14日確認）をもとに当サイトが整理しました。派遣元管理台帳は派遣元が作成・保存する帳簿で、労働者に交付する書類ではありません。手元に書類がない場合は、派遣元に就業期間と派遣先の確認を依頼する方法が考えられます。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">履歴書の提出と派遣の決まり</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣の仕事では、履歴書の提出先にも決まりがあります。「派遣先が講ずべき措置に関する指針」第2の3は、紹介予定派遣の場合を除き、派遣先が派遣就業の前に面接をすることや、派遣先に対して履歴書を送付させることなど、派遣労働者を特定することを目的とする行為を行わないこととしています。ただし、派遣労働者が自らの判断で事業所訪問や履歴書の送付を行うことは、これに該当しないとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            紹介予定派遣は、派遣先に雇用されることを前提とするため、この例外に当たります。派遣元・派遣先の指針は、紹介予定派遣で同じ派遣労働者を受け入れる期間を6か月以内としています。厚生労働省の「令和６年度 労働者派遣事業報告書の集計結果（速報）」表9では、紹介予定派遣で派遣された労働者は25,535人、職業紹介を経て直接雇用に結びついた労働者は13,881人でした。当サイトで割ると54.4％ですが、両者は同じ人を追跡した数ではないため、直接雇用に至る割合の目安として参考にとどめてください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            派遣から正社員を目指す場合の進め方は<Link href="/employment/dispatch/" className="text-blue-600 hover:underline">派遣エンジニアから正社員になる道</Link>で、派遣と職業紹介（人材紹介）の違いは<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>履歴書の各欄と様式例：<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link></li>
            <li>派遣先ごとの業務の書き方：<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link></li>
            <li>案件単位の経歴：<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link></li>
            <li>派遣の終了後に空白期間がある場合：<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間の説明方法</Link></li>
            <li>客先常駐の契約の見分け方：<Link href="/knowledge/ses-identify/" className="text-blue-600 hover:underline">SESの見分け方</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 労働者派遣事業の適正な運営の確保及び派遣労働者の保護等に関する法律（昭和60年法律第88号、令和7年法律第63号による改正後・2026年10月1日施行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/360AC0000000088?asof=2026-12-14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/360AC0000000088?asof=2026-12-14</a></li>
            <li>e-Gov 法令API v2 労働基準法（第15条 労働条件の明示）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-14</a></li>
            <li>e-Gov 法令検索 労働者派遣法：<a href="https://laws.e-gov.go.jp/law/360AC0000000088" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/360AC0000000088</a></li>
            <li>厚生労働省「派遣元事業主が講ずべき措置に関する指針」（PDF）：<a href="https://www.mhlw.go.jp/content/000920084.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/000920084.pdf</a></li>
            <li>厚生労働省「派遣先が講ずべき措置に関する指針」（PDF）：<a href="https://www.mhlw.go.jp/content/000717005.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/000717005.pdf</a></li>
            <li>厚生労働省「労働者派遣事業に係る法令・指針・疑義応答集・関連情報等」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/hakenhourei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/hakenhourei.html</a></li>
            <li>厚生労働省「労働者派遣事業の事業報告の集計結果」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000079194.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000079194.html</a></li>
            <li>厚生労働省「労働者派遣事業の令和７年６月１日現在の状況（速報）」（PDF）：<a href="https://www.mhlw.go.jp/content/001683042.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001683042.pdf</a></li>
            <li>厚生労働省「令和６年度 労働者派遣事業報告書の集計結果（速報）」（PDF）：<a href="https://www.mhlw.go.jp/content/001684019.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001684019.pdf</a></li>
            <li>厚生労働省 パンフレット「派遣で働くときに特に知っておきたいこと」（PDF）：<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11600000-Shokugyouanteikyoku/0000102917.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/file/06-Seisakujouhou-11600000-Shokugyouanteikyoku/0000102917.pdf</a></li>
            <li>厚生労働省 Q&amp;A「派遣で働く皆様へ」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000111089_00001.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000111089_00001.html</a></li>
            <li>厚生労働省「厚生労働省履歴書様式例」PDF（A4版）：<a href="https://www.mhlw.go.jp/content/11600000/05.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/05.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの履歴書テンプレート｜厚生労働省様式例の欄と書き方", href: "/knowledge/rirekisho-template/" },
              { name: "職務経歴書の書き方", href: "/knowledge/resume/" },
              { name: "派遣エンジニアから正社員になる道", href: "/employment/dispatch/" },
              { name: "SESの見分け方｜求人票で見る欄と37号告示", href: "/knowledge/ses-identify/" },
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
