import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "同じ企業に複数応募・再応募はできるか｜IT企業など15社・機関の公式FAQを比較、再応募の期間は90日〜1年【2026年】";
const DESCRIPTION =
  "同じ企業の複数ポジションへの同時応募と、不採用後の再応募の可否を、Google・メルカリ・LINEヤフー・ソフトバンクなど15社・機関の公式採用FAQで確認し、当サイトで比較表と件数にまとめました。";
const URL = "/knowledge/same-company-reapply/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "15社・機関の公式FAQの比較表（当サイト集計）" },
  { id: "simultaneous", label: "同じ企業の複数ポジションへの同時応募：4つの型" },
  { id: "reapply", label: "不採用後の再応募：期間と条件" },
  { id: "route", label: "エージェント経由と直接応募が重なる場合" },
  { id: "steps", label: "同じ企業に応募する前の確認手順" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "同じ会社の2つの求人に同時に応募しても大丈夫ですか。",
    a: "企業によって異なります。当サイトが確認した15社・機関では、記載があった11社・機関のうち9社・機関が同時応募を認めていましたが、ソフトバンクと任天堂は認めていませんでした。認めている社でも、1つの求人から応募して備考欄に併願希望を書く方式や、件数の上限を定めている場合があります。",
  },
  {
    q: "不採用になった会社に、どのくらい空ければ再応募できますか。",
    a: "期間を明示していた5社では、Google（同じ求人）が90日、LINEヤフー（一部ポジション）が半年、メルカリ（同じポジション）・ソフトバンク（不合格の職種）・任天堂が1年でした。SmartHR のように期間指定が無いと明記している社もあるため、応募先のFAQで確認するのが目安です。",
  },
  {
    q: "前回と違うポジションなら、すぐに再応募できますか。",
    a: "メルカリは他のポジションには期限なくエントリーできると記載しており、ソフトバンクも期間の条件を不合格になった職種に限っています。ただし、任天堂のように職種を区別せず1年以内の応募を遠慮するよう求める社もあります。",
  },
  {
    q: "エージェント経由で落ちた会社に、自分で直接応募し直してもよいですか。",
    a: "今回確認した15社・機関の公式FAQには、経路が異なる場合の扱いについての記載がありませんでした。応募経路が変わっても同じ企業への再応募に当たると考え、再応募の条件（期間・同じポジションかどうか）を確認したうえで判断するのが目安です。",
  },
];

export default function SameCompanyReapplyPage() {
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
          { name: "同じ企業への複数応募・再応募" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">同じ企業に複数応募・再応募はできるか｜IT企業など15社・機関の公式FAQを比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】同じ企業の複数ポジションに応募できるか、不採用後に再応募できるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>同じ企業の複数ポジションへの同時応募は、公式FAQに記載があった11社・機関のうち9社・機関が認めていますが、ソフトバンクと任天堂は認めていません。不採用後の再応募を一律に禁止している社はありませんでしたが、同じポジションには期間を空けるよう定める社が多く、期間を明示していた5社は90日〜1年でした（当サイト集計、2026年12月19日確認）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・同時応募を認める社でも、応募件数の上限（Amazonは同時に最大10件）や、「1つの求人から応募し備考欄に併願希望を書く」といった手順を定めている場合があります</li>
              <li>・メルカリ・SmartHR・NTTデータグループは、複数ポジションに応募できても選考は原則1ポジションずつ進めると記載しています</li>
              <li>・再応募の期間は、Google が同じ求人で90日、LINEヤフーが一部ポジションで半年、メルカリ（同じポジション）・ソフトバンク（不合格の職種）・任天堂が1年です</li>
              <li>・転職エージェント経由と直接応募が重なった場合の扱いは、今回確認した15社・機関の公式FAQには記載がありませんでした</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            志望する企業に興味のある求人が2つ以上ある場合や、以前不採用になった企業が再び募集を出している場合、応募してよいか迷う方は少なくありません。当サイトでは、IT企業・大手企業など15社・機関の公式採用ページとFAQを2026年12月19日に確認し、「複数ポジションへの同時応募」と「再応募までの期間」の記載を比較表にまとめました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            別々の会社に並行して応募する件数の目安は<Link href="/knowledge/multiple-applications/" className="text-blue-600 hover:underline">転職の複数応募は何社まで</Link>、直接応募とエージェント経由の使い分けは<Link href="/knowledge/direct-apply/" className="text-blue-600 hover:underline">直接応募とエージェント経由の違い</Link>でご説明しています。本記事は「同じ1社への複数応募と再応募」に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "Google・Amazon・メルカリ・LINEヤフー・楽天グループ・マネーフォワード・freee・SmartHR・NTTデータグループ・富士通・日立製作所・日立ソリューションズ・ソフトバンク・任天堂・デジタル庁の公式採用ページ／FAQ（2026年12月19日確認）",
            "比較表・件数は当サイトが上記の記載を要約・集計したものです",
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

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">15社・機関の公式FAQの比較表（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各社の中途（キャリア）採用のFAQ・応募案内に書かれている内容を、当サイトで要約しました。FAQに該当する質問が無い場合は「記載なし」、ページを取得できなかった場合は「取得できず」としています。推測による補記は行っていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">会社・機関</th><th className="border border-slate-200 px-3 py-2 text-left">複数ポジションへの同時応募</th><th className="border border-slate-200 px-3 py-2 text-left">不採用後の再応募の条件</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Google</td><td className="border border-slate-200 px-3 py-2">英語版：30日間で最大3件／日本語版：24時間で最大10件（記載が異なる）</td><td className="border border-slate-200 px-3 py-2">同じ求人は90日空ける。技術職は12〜18か月経験を積んでからの方が成功しやすいと記載</td><td className="border border-slate-200 px-3 py-2"><a href="https://support.google.com/googlecareers/answer/6095391?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Careers ヘルプ</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Amazon</td><td className="border border-slate-200 px-3 py-2">同時に最大10件まで応募・面接可。職種ごとに別の面接プロセスになる場合あり</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://atoz.amazon/en-us/faq/application" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">FAQ: Application</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メルカリ</td><td className="border border-slate-200 px-3 py-2">同時エントリー可。選考は原則1ポジション</td><td className="border border-slate-200 px-3 py-2">同じポジションは前回エントリーから1年以上。他のポジションは期限なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://careers.mercari.com/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">採用FAQ</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LINEヤフー</td><td className="border border-slate-200 px-3 py-2">併願可（最も希望するポジションから応募し、備考欄に併願希望を記載）。複数職種への同時の選考参加は不可</td><td className="border border-slate-200 px-3 py-2">再エントリー可。一部ポジションは直近のエントリーから半年の経過が必須</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.lycorp.co.jp/ja/recruit/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">よくある質問</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">楽天グループ</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">可能。ただし同じポジションへの再応募は原則遠慮。一定期間が経過し新たな経験・スキルがある場合は受け付ける場合あり</td><td className="border border-slate-200 px-3 py-2"><a href="https://corp.rakuten.co.jp/careers/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">FAQ（中途採用）</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">マネーフォワード</td><td className="border border-slate-200 px-3 py-2">求人を1つ選び、備考欄に複数ポジション希望と記載。応募可能か確認して案内</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://recruit.moneyforward.com/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">採用FAQ</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">freee</td><td className="border border-slate-200 px-3 py-2">可能（応募時に「複数ポジション希望」と記載）</td><td className="border border-slate-200 px-3 py-2">受け付ける。前回からさほど期間が経っていない場合は時期を改めるよう依頼する場合あり</td><td className="border border-slate-200 px-3 py-2"><a href="https://jobs.freee.co.jp/entry/career/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">よくある質問</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SmartHR</td><td className="border border-slate-200 px-3 py-2">可能（補足欄に併願ポジションを記載）。面接は原則1ポジション</td><td className="border border-slate-200 px-3 py-2">受け付ける。再応募までの期間指定なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://recruit.smarthr.co.jp/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">よくあるご質問</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">NTTデータグループ</td><td className="border border-slate-200 px-3 py-2">複数ポジションへの応募可。選考は1ポジションずつ</td><td className="border border-slate-200 px-3 py-2">可能。最新の応募書類の提出が必要</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.nttdata.com/global/ja/recruit/careers/recruiting-information/faqs/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">よくあるご質問</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">富士通</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">応募済みの求人にはシステム上再応募できない。希望する場合は採用担当へ連絡</td><td className="border border-slate-200 px-3 py-2"><a href="https://fujitsu.recruiting.jp.fujitsu.com/wp-content/themes/fujitsu_recruit2022/pdf/career/entry/entry_career.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">応募者マニュアル p.10</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">日立製作所</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.hitachi.com/ja-jp/recruit/opportunities/career/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">キャリア採用</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">日立ソリューションズ</td><td className="border border-slate-200 px-3 py-2">記載なし（日立グループ他社との併願は可）</td><td className="border border-slate-200 px-3 py-2">可能。同一案件への再応募は不可。最新の応募書類が必要</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.hitachi-solutions.co.jp/recruit/career/employment_info/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">FAQ</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソフトバンク</td><td className="border border-slate-200 px-3 py-2">不可。応募済みの選考結果が出るまで他職種への応募は遠慮（グループ他社との併願は可）</td><td className="border border-slate-200 px-3 py-2">基本的に可能。不合格の職種は選考から1年以上経過が条件</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.softbank.jp/recruit/career/recruit/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">キャリア採用 FAQ</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">任天堂</td><td className="border border-slate-200 px-3 py-2">不可（同時に選考しないため、別の職種・事業所への重複応募は遠慮）</td><td className="border border-slate-200 px-3 py-2">1年以内の応募は遠慮</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.nintendo.co.jp/jobs/career/q_and_a/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">キャリア採用 Q&A</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デジタル庁（行政機関）</td><td className="border border-slate-200 px-3 py-2">複数の職種への応募が可能</td><td className="border border-slate-200 px-3 py-2">過去に応募した人も再応募可能</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.digital.go.jp/recruitment/career/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">よくある質問</a></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが各社の公式ページを2026年12月19日に確認し、要約したものです。原文の表現は出典でご確認ください。Microsoft（公式採用サイトのFAQページが見つからず）とサイバーエージェント（中途採用向けFAQが見つからず）は「取得できず」として表から除いています。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">記載内容の集計（当サイト集計）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-left">内訳</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">同時応募について記載あり</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2">可（条件つきを含む）9：Google・Amazon・メルカリ・LINEヤフー・マネーフォワード・freee・SmartHR・NTTデータグループ・デジタル庁／不可2：ソフトバンク・任天堂</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同時応募について記載なし</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2">楽天グループ・富士通・日立製作所・日立ソリューションズ</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">再応募について記載あり</td><td className="border border-slate-200 px-3 py-2 text-right">12</td><td className="border border-slate-200 px-3 py-2">一律に禁止している社・機関は0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">うち再応募までの期間を明示</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2">Google（90日）・LINEヤフー（一部ポジションで半年）・メルカリ・ソフトバンク・任天堂（1年）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">うち同じポジション・案件への再応募を別扱い</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2">Google・メルカリ・楽天グループ・富士通・日立ソリューションズ・ソフトバンク</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">再応募について記載なし</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2">Amazon・マネーフォワード・日立製作所</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">エージェント経由と直接応募の重複について記載あり</td><td className="border border-slate-200 px-3 py-2 text-right">0</td><td className="border border-slate-200 px-3 py-2">15社・機関のいずれのFAQにも該当する記載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">集計の対象は表の15社・機関です。LINEヤフーは「併願可」と「複数職種への同時の選考参加は不可」の両方の記載があるため、手順つきの「可」に数えています。15社・機関は当サイトが候補として選んだものであり、企業全体の傾向を代表するものではありません。</p>
        </section>

        <section id="simultaneous" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ企業の複数ポジションへの同時応募：4つの型</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同時応募を認めている社でも、応募の手順には違いがあります。当サイトでは、比較表の記載を次の4つの型に分けました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">型</th><th className="border border-slate-200 px-3 py-2 text-left">該当する社・機関</th><th className="border border-slate-200 px-3 py-2 text-left">応募する側の注意点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">件数の上限内で別々に応募できる</td><td className="border border-slate-200 px-3 py-2">Google、Amazon</td><td className="border border-slate-200 px-3 py-2">上限を超えて応募することはできません。Google は適性に合う求人に絞って応募するよう案内しています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1つの求人から応募し、備考欄に併願希望を書く</td><td className="border border-slate-200 px-3 py-2">LINEヤフー、マネーフォワード、freee、SmartHR</td><td className="border border-slate-200 px-3 py-2">別々にエントリーせず、第一希望の求人から応募します。LINEヤフーは、複数エントリーをした場合はいずれかの職種に絞ってもらうことになると記載しています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">応募は複数できるが、選考は原則1ポジションずつ</td><td className="border border-slate-200 px-3 py-2">メルカリ、SmartHR、NTTデータグループ</td><td className="border border-slate-200 px-3 py-2">複数の書類選考を通過した場合、どのポジションで進むかの相談があります。優先順位を応募前に決めておくことが目安です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同時応募は不可</td><td className="border border-slate-200 px-3 py-2">ソフトバンク、任天堂</td><td className="border border-slate-200 px-3 py-2">1つの職種の結果が出るまで、ほかの職種には応募しません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが比較表の記載をもとに分類しました。SmartHR は2つの型に該当します。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Google は日本語版と英語版で件数の記載が異なる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google Careers ヘルプの「求人への応募」は、英語版では「30日間（ローリング）で最大3件」、日本語版では「24時間以内に最大で10件」と記載されており、2026年12月19日時点で両者の内容が一致していません。どちらが現在の運用かは公式ページからは判断できないため、当サイトでは、少ない方の件数（30日間で3件）を前提に応募する求人を選ぶことをおすすめします。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">記載が無い社への応募</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            楽天グループ・富士通・日立製作所・日立ソリューションズのFAQには、同じ社内の複数ポジションへの同時応募についての記載がありませんでした。記載が無いことは「可」を意味しないため、応募フォームの備考欄で併願の可否を尋ねるか、<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談</Link>で確認する方法があります。LINEヤフーのように、1つのポジションへの応募でも募集中の全職種での可能性を検討すると明記している社もあります。
          </p>
        </section>

        <section id="reapply" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">不採用後の再応募：期間と条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            不採用になった企業への再応募を、一律に禁止している社は今回の15社・機関にはありませんでした。条件として多いのは、「同じポジションかどうか」と「前回からの期間」です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">条件の種類</th><th className="border border-slate-200 px-3 py-2 text-left">該当する社・機関（記載の要旨）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">期間を明示</td><td className="border border-slate-200 px-3 py-2">Google：同じ求人は90日／LINEヤフー：一部ポジションで半年／メルカリ：同じポジションは1年以上／ソフトバンク：不合格の職種は1年以上／任天堂：1年以内は遠慮</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">期間は明示せず、間隔を求める</td><td className="border border-slate-200 px-3 py-2">楽天グループ：一定期間の経過と新たな経験・スキル／freee：前回からさほど期間が経っていない場合は時期を改めるよう依頼する場合あり</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">期間指定なし</td><td className="border border-slate-200 px-3 py-2">SmartHR：期間指定なし（同じポジションでも求めるスキル要件が変わることがあると記載）／NTTデータグループ・日立ソリューションズ・デジタル庁：期間の記載なしで再応募可</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同じ求人・案件には再応募できない</td><td className="border border-slate-200 px-3 py-2">日立ソリューションズ：同一案件は不可／富士通：応募済みの求人はシステム上再応募できず、希望する場合は採用担当へ連絡</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最新の応募書類を求める</td><td className="border border-slate-200 px-3 py-2">NTTデータグループ、日立ソリューションズ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが比較表の記載を条件の種類ごとに整理しました。1社が複数の行に該当する場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            メルカリは、同じポジションは1年以上の間隔を求める一方で、他のポジションには期限なくエントリーできると記載しています。ソフトバンクも、期間の条件を「不合格になった職種」に限っています。前回と異なるポジションであれば、期間を待たずに応募できる社があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            freee は、再応募の際に過去の接点時の内容を踏まえて判断する可能性があると記載しています。Google と富士通は応募者ごとの応募履歴を管理する仕組みを案内しており、前回の応募内容は企業側に残っていることを前提にするのが目安です。Google が技術職について「12〜18か月経験を積んでから」の再応募を成功しやすいとしているように、前回の応募からの経験・スキルの変化を職務経歴書で示すことが判断材料になります。書類の見直し方は<Link href="/knowledge/document-screening-fail/" className="text-blue-600 hover:underline">書類選考が通らないときの見直し方</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、選考結果の理由は開示されないのが一般的です。LINEヤフーは、選考内容や基準、結果の理由についての問い合わせには合否にかかわらず回答しないと記載しています。結果の連絡が来ない場合の対応は<Link href="/knowledge/interview-result-waiting/" className="text-blue-600 hover:underline">面接結果が来ないときの対処法</Link>をご覧ください。
          </p>
        </section>

        <section id="route" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エージェント経由と直接応募が重なる場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ企業に、転職エージェント経由と自分での直接応募の両方で応募した場合の扱いは、今回確認した15社・機関の公式FAQには記載がありませんでした。当サイトでは、この点について法令や各社の公式の定めを確認できなかったため、扱いを断定することは控えます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google・Amazon・富士通は応募者ごとの応募履歴を確認できる仕組みを案内しており、同じ人からの応募が複数の経路で届けば企業側で重なりが分かると考えられます。経路の重なりを防ぐ管理方法は<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link>、直接応募している企業をエージェントに伝える方法と例文は<Link href="/knowledge/direct-apply/" className="text-blue-600 hover:underline">直接応募とエージェント経由の違い</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            エージェントから紹介された求人が、以前に自分で応募して不採用になった企業のものである場合は、紹介を受ける前に担当者へその事実を伝え、前掲の再応募の条件（期間・同じポジションかどうか）に当たるかを確認してもらうことが目安です。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ企業に応募する前の確認手順</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの比較をもとに、同じ企業に2回目以降の応募をする前の確認手順を整理しました。最終的な扱いは企業ごとに異なるため、目安としてご覧ください。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>応募先企業の採用FAQを確認します。</strong>「複数」「併願」「再応募」「再エントリー」で検索すると、該当する質問を見つけやすくなります。</li>
            <li><strong>同時応募の場合は、手順の型を確認します。</strong>別々に応募するのか、1つの求人の備考欄に併願希望を書くのかで、応募の方法が変わります。件数の上限がある社では、上限内に収めます。</li>
            <li><strong>再応募の場合は、前回の応募日と応募したポジションを確認します。</strong>同じポジションか、期間の条件を満たしているかを照合します。応募日の記録が無い場合は、応募確認メールで確認できます。</li>
            <li><strong>前回からの変化を書類に反映します。</strong>最新の応募書類を求める社があるため、前回と同じ書類をそのまま使うことは避けます。</li>
            <li><strong>FAQに記載が無い場合は、応募前に問い合わせます。</strong>応募フォームの備考欄、カジュアル面談、採用窓口のいずれかで確認します。</li>
          </ol>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月19日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Google Careers ヘルプ「求人への応募」（日本語版）：<a href="https://support.google.com/googlecareers/answer/6095391?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.google.com/googlecareers/answer/6095391?hl=ja</a></li>
            <li>Google Careers Help "Apply for a job"（英語版）：<a href="https://support.google.com/googlecareers/answer/6095391?hl=en" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.google.com/googlecareers/answer/6095391?hl=en</a></li>
            <li>Amazon「FAQ: Application」（amazon.jobs の FAQ。Amazon A to Z に移行）：<a href="https://atoz.amazon/en-us/faq/application" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://atoz.amazon/en-us/faq/application</a></li>
            <li>株式会社メルカリ 採用サイト「FAQ」：<a href="https://careers.mercari.com/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://careers.mercari.com/faq/</a></li>
            <li>LINEヤフー株式会社「採用に関するよくある質問」：<a href="https://www.lycorp.co.jp/ja/recruit/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.lycorp.co.jp/ja/recruit/faq/</a></li>
            <li>楽天グループ株式会社「FAQ（中途採用）」：<a href="https://corp.rakuten.co.jp/careers/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://corp.rakuten.co.jp/careers/faq/</a></li>
            <li>株式会社マネーフォワード「採用に関するFAQ」：<a href="https://recruit.moneyforward.com/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://recruit.moneyforward.com/faq</a></li>
            <li>freee株式会社「よくある質問 キャリア採用」：<a href="https://jobs.freee.co.jp/entry/career/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jobs.freee.co.jp/entry/career/faq/</a></li>
            <li>株式会社SmartHR 採用サイト「よくあるご質問」：<a href="https://recruit.smarthr.co.jp/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://recruit.smarthr.co.jp/faq/</a></li>
            <li>NTTデータグループ「よくあるご質問｜経験採用情報」：<a href="https://www.nttdata.com/global/ja/recruit/careers/recruiting-information/faqs/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nttdata.com/global/ja/recruit/careers/recruiting-information/faqs/</a></li>
            <li>富士通株式会社「応募者マニュアル【キャリア採用応募者向け】」（2026年7月）：<a href="https://fujitsu.recruiting.jp.fujitsu.com/wp-content/themes/fujitsu_recruit2022/pdf/career/entry/entry_career.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://fujitsu.recruiting.jp.fujitsu.com/wp-content/themes/fujitsu_recruit2022/pdf/career/entry/entry_career.pdf</a></li>
            <li>株式会社日立製作所「キャリア採用」：<a href="https://www.hitachi.com/ja-jp/recruit/opportunities/career/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hitachi.com/ja-jp/recruit/opportunities/career/</a></li>
            <li>株式会社日立ソリューションズ「FAQ｜キャリア（経験者）採用」：<a href="https://www.hitachi-solutions.co.jp/recruit/career/employment_info/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hitachi-solutions.co.jp/recruit/career/employment_info/faq/</a></li>
            <li>ソフトバンク株式会社「キャリア採用 FAQ」：<a href="https://www.softbank.jp/recruit/career/recruit/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.softbank.jp/recruit/career/recruit/faq/</a></li>
            <li>任天堂株式会社「キャリア採用：Q&A」：<a href="https://www.nintendo.co.jp/jobs/career/q_and_a/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nintendo.co.jp/jobs/career/q_and_a/index.html</a></li>
            <li>デジタル庁「よくある質問【中途採用（専門人材）】」：<a href="https://www.digital.go.jp/recruitment/career/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.digital.go.jp/recruitment/career/faq</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "転職の複数応募は何社まで", href: "/knowledge/multiple-applications/" },
              { name: "直接応募とエージェント経由の違い", href: "/knowledge/direct-apply/" },
              { name: "転職エージェントの複数併用", href: "/knowledge/multiple-agents/" },
              { name: "面接結果が来ないときの対処法", href: "/knowledge/interview-result-waiting/" },
              { name: "書類選考が通らないときの見直し方", href: "/knowledge/document-screening-fail/" },
              { name: "カジュアル面談の進め方", href: "/knowledge/casual-interview/" },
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
