import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "副業のメリット・デメリット｜会社員と企業の双方を厚労省指針と統計で整理【2026年】";
const DESCRIPTION =
  "会社員が副業をするメリット・デメリットを、厚生労働省の副業・兼業ガイドライン、労働基準法第38条、モデル就業規則で整理しました。職業別の副業者比率を就業構造基本調査から当サイトで集計しています。";
const URL = "/knowledge/side-job-pros-cons/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "merits", label: "厚生労働省ガイドラインが示すメリットと留意点" },
  { id: "data", label: "職業別に見た副業者の割合（当サイト集計）" },
  { id: "hours", label: "デメリット①：雇用型の副業は労働時間が通算される" },
  { id: "rules", label: "デメリット②：就業規則による禁止・制限と各種義務" },
  { id: "insurance", label: "デメリット③：雇用保険・社会保険・労災の扱い" },
  { id: "decide", label: "メリットとデメリットの比較と始める前の確認事項" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "会社員が副業をするメリットは何ですか？",
    a: "厚生労働省のガイドラインでは、離職せずにスキルや経験を得て主体的にキャリアを形成できること、自己実現を追求できること、所得が増加すること、本業を続けながらリスクの小さい形で起業・転職の準備ができることの4点を挙げています。",
  },
  {
    q: "副業のデメリットは何ですか？",
    a: "ガイドラインでは、就業時間が長くなり自身での健康管理が必要になること、職務専念義務・秘密保持義務・競業避止義務を意識する必要があること、短時間の仕事を複数行う場合に雇用保険等が適用されない場合があることを留意点としています。雇用型の副業では、労働基準法第38条により本業と労働時間が通算されます。",
  },
  {
    q: "企業側にとっての副業のメリット・デメリットは何ですか？",
    a: "ガイドラインでは、企業のメリットとして社外での知識・スキル獲得、自律性・自主性の促進、人材の獲得・流出防止、事業機会の拡大を挙げています。一方、就業時間の把握・管理や健康管理、秘密保持・競業避止の確保への対応が必要とされています。",
  },
  {
    q: "副業をしている会社員はどのくらいいますか？",
    a: "令和4年就業構造基本調査では、非農林業従事者の副業者比率は4.8％、正規の職員・従業員は2.5％です。当サイトの集計では、正規の職員・従業員のうち本業が専門的・技術的職業の方の副業者の割合は3.36％でした。",
  },
  {
    q: "業務委託の副業でも労働時間は通算されますか？",
    a: "ガイドラインでは、フリーランス・独立・起業・顧問など労働基準法が適用されない形態は、労働時間の通算の対象外としています。ただし、過労により本業に支障が出ないよう、就業時間が長時間にならない配慮が望ましいとされています。",
  },
];

export default function SideJobProsConsPage() {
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
          { name: "副業のメリット・デメリット" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">副業のメリット・デメリット｜会社員と企業の双方を厚労省指針と統計で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】副業のメリット・デメリット</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省のガイドラインでは、会社員（労働者）側のメリットを「スキル・経験の獲得による主体的なキャリア形成」「自己実現」「所得の増加」「起業・転職の準備・試行」の4点、留意点を「就業時間の長時間化と健康管理」「職務専念・秘密保持・競業避止の義務」「雇用保険等が適用されない場合がある」の3点に整理しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・企業側のメリットは、社外での知識・スキル獲得、自律性の促進、人材の獲得・流出防止、事業機会の拡大の4点です。一方で、就業時間の把握や健康管理、秘密保持などへの対応が企業側の課題とされています</li>
              <li>・当サイトが令和4年就業構造基本調査から集計したところ、正規の職員・従業員で副業がある方の割合は2.61％、本業が専門的・技術的職業の方は3.36％でした</li>
              <li>・副業が雇用契約（アルバイト等）の場合は、労働基準法第38条により本業と労働時間が通算されます。業務委託・自営の副業は通算の対象外です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、「副業 メリット デメリット」を、会社員本人と勤務先企業の両方の立場から整理しています。根拠は、厚生労働省「副業・兼業の促進に関するガイドライン」とそのQ&A・パンフレット、モデル就業規則、労働基準法の条文、総務省の就業構造基本調査です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            副業収入の確定申告は<Link href="/knowledge/side-job-tax/" className="text-blue-600 hover:underline">副業の確定申告</Link>、副業と転職活動の両立は<Link href="/knowledge/side-project/" className="text-blue-600 hover:underline">副業しながら転職活動</Link>、副業OKの求人の見極め方は<Link href="/purpose/side-job-ok/" className="text-blue-600 hover:underline">副業OKの求人</Link>でご説明しています。本記事ではこれらの内容は繰り返さず、副業そのものの利点と注意点に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "厚生労働省「副業・兼業の促進に関するガイドライン」（令和4年7月改定版）",
            "厚生労働省「副業・兼業の促進に関するガイドライン」Q&A（令和4年7月13日改定版）",
            "厚生労働省「副業・兼業の促進に関するガイドライン」パンフレット（令和7年3月31日改定版）",
            "厚生労働省「モデル就業規則」（令和7年12月版）",
            "e-Gov 法令検索「労働基準法」第38条",
            "総務省統計局「令和4年就業構造基本調査 結果の概要」",
            "総務省「令和4年就業構造基本調査」第21表・第76表・第83表・第84表（当サイト集計）",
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

        <section id="merits" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省ガイドラインが示すメリットと留意点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ガイドラインは「副業・兼業は、労働者と企業それぞれにメリットと留意すべき点がある」としたうえで、次のように整理しています。表の文言はガイドラインの記載を要約したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">立場</th><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">ガイドラインの記載（要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">メリット①</td><td className="border border-slate-200 px-3 py-2">離職せずに別の仕事に就き、スキルや経験を得て主体的にキャリアを形成できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">メリット②</td><td className="border border-slate-200 px-3 py-2">本業の所得を生かして、やりたいことに挑戦し自己実現を追求できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">メリット③</td><td className="border border-slate-200 px-3 py-2">所得が増加する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">メリット④</td><td className="border border-slate-200 px-3 py-2">本業を続けながら、よりリスクの小さい形で将来の起業・転職に向けた準備・試行ができる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">留意点①</td><td className="border border-slate-200 px-3 py-2">就業時間が長くなる可能性があり、自身による就業時間や健康の管理が一定程度必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">留意点②</td><td className="border border-slate-200 px-3 py-2">職務専念義務、秘密保持義務、競業避止義務を意識する必要がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">留意点③</td><td className="border border-slate-200 px-3 py-2">1週間の所定労働時間が短い業務を複数行う場合、雇用保険等の適用がない場合がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業</td><td className="border border-slate-200 px-3 py-2">メリット①</td><td className="border border-slate-200 px-3 py-2">労働者が社内では得られない知識・スキルを獲得できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業</td><td className="border border-slate-200 px-3 py-2">メリット②</td><td className="border border-slate-200 px-3 py-2">労働者の自律性・自主性を促せる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業</td><td className="border border-slate-200 px-3 py-2">メリット③</td><td className="border border-slate-200 px-3 py-2">優秀な人材の獲得・流出の防止ができ、競争力が向上する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業</td><td className="border border-slate-200 px-3 py-2">メリット④</td><td className="border border-slate-200 px-3 py-2">労働者が社外から新たな知識・情報や人脈を入れることで、事業機会の拡大につながる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業</td><td className="border border-slate-200 px-3 py-2">留意点①</td><td className="border border-slate-200 px-3 py-2">必要な就業時間の把握・管理や健康管理への対応、職務専念義務・秘密保持義務・競業避止義務をどう確保するかという懸念への対応が必要</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「副業・兼業の促進に関するガイドライン」（令和4年7月改定版）3ページ「2 副業・兼業の促進の方向性」。確認日：2026年12月19日。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社員側のメリットは「収入」だけでなく、キャリア形成と転職・起業の試行が含まれている点が特徴です。ITエンジニアの場合、本業と異なる技術領域や業界の案件に触れられることは、①と④に当てはまります。ただし、副業の経験が転職市場でどの程度評価されるかは、業務内容や成果の示し方によって異なるため、一概には言えません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            留意点のうち、①の就業時間は次の章で示す労働時間の通算、②の各義務は就業規則の副業規定、③は雇用保険の適用要件に関わります。以下、それぞれを一次資料で確認します。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業別に見た副業者の割合（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の令和4年就業構造基本調査によると、非農林業従事者のうち副業がある方は305万人、副業者比率は4.8％で、5年前より0.9ポイント上昇しています。雇用形態別では、正規の職員・従業員が2.5％、非正規の職員・従業員が7.2％です（同調査 結果の概要 15ページ）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、同調査の第76表（副業がある方の数）と第21表（有業者数）を使い、正規の職員・従業員について、本業の職業別に副業者の割合を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">本業の職業（大分類）</th><th className="border border-slate-200 px-3 py-2 text-right">副業がある正規の職員・従業員</th><th className="border border-slate-200 px-3 py-2 text-right">正規の職員・従業員の総数</th><th className="border border-slate-200 px-3 py-2 text-right">副業者の割合</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全職業</td><td className="border border-slate-200 px-3 py-2 text-right">94万1,000人</td><td className="border border-slate-200 px-3 py-2 text-right">3,611万4,600人</td><td className="border border-slate-200 px-3 py-2 text-right">2.61％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">管理的職業従事者</td><td className="border border-slate-200 px-3 py-2 text-right">1万1,200人</td><td className="border border-slate-200 px-3 py-2 text-right">24万8,900人</td><td className="border border-slate-200 px-3 py-2 text-right">4.50％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">専門的・技術的職業従事者</td><td className="border border-slate-200 px-3 py-2 text-right">29万3,300人</td><td className="border border-slate-200 px-3 py-2 text-right">871万6,300人</td><td className="border border-slate-200 px-3 py-2 text-right">3.36％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">輸送・機械運転従事者</td><td className="border border-slate-200 px-3 py-2 text-right">5万800人</td><td className="border border-slate-200 px-3 py-2 text-right">156万4,500人</td><td className="border border-slate-200 px-3 py-2 text-right">3.25％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス職業従事者</td><td className="border border-slate-200 px-3 py-2 text-right">8万900人</td><td className="border border-slate-200 px-3 py-2 text-right">255万3,000人</td><td className="border border-slate-200 px-3 py-2 text-right">3.17％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運搬・清掃・包装等従事者</td><td className="border border-slate-200 px-3 py-2 text-right">3万6,100人</td><td className="border border-slate-200 px-3 py-2 text-right">129万5,100人</td><td className="border border-slate-200 px-3 py-2 text-right">2.79％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">販売従事者</td><td className="border border-slate-200 px-3 py-2 text-right">9万1,500人</td><td className="border border-slate-200 px-3 py-2 text-right">388万人</td><td className="border border-slate-200 px-3 py-2 text-right">2.36％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">建設・採掘従事者</td><td className="border border-slate-200 px-3 py-2 text-right">3万1,500人</td><td className="border border-slate-200 px-3 py-2 text-right">144万9,800人</td><td className="border border-slate-200 px-3 py-2 text-right">2.17％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事務従事者</td><td className="border border-slate-200 px-3 py-2 text-right">19万5,000人</td><td className="border border-slate-200 px-3 py-2 text-right">939万1,900人</td><td className="border border-slate-200 px-3 py-2 text-right">2.08％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">生産工程従事者</td><td className="border border-slate-200 px-3 py-2 text-right">8万4,100人</td><td className="border border-slate-200 px-3 py-2 text-right">503万1,700人</td><td className="border border-slate-200 px-3 py-2 text-right">1.67％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保安職業従事者</td><td className="border border-slate-200 px-3 py-2 text-right">9,600人</td><td className="border border-slate-200 px-3 py-2 text-right">90万3,100人</td><td className="border border-slate-200 px-3 py-2 text-right">1.06％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月19日）。副業がある方の数は第76表「副業あり・うち正規の職員・従業員」、総数は第21表「正規の職員・従業員」の各職業の値で、副業がある方の数÷総数で算出しています。農林漁業従事者（4.58％）と分類不能の職業は表から省略しています。いずれも農林業を含む有業者全体の値のため、結果の概要の2.5％（非農林業従事者）とは一致しません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門的・技術的職業従事者の副業者の割合は3.36％で、正規の職員・従業員全体の2.61％を上回っています。ただし、この分類には医師・教員・士業なども含まれます。システムコンサルタント・設計者、ソフトウェア作成者などの情報処理・通信技術者は、この分類の正規の職員・従業員のうち約19.4％（169万2,500人）であり、ITエンジニアだけの副業者の割合は、公表されている表からは算出できません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">副業の中身と時間（本業が専門的・技術的職業の正規の職員・従業員）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            第84表・第83表から、本業が専門的・技術的職業の正規の職員・従業員で副業がある29万3,300人について、副業の形態と就業時間を集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">人数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th><th className="border border-slate-200 px-3 py-2 text-right">（参考）正規の職員・従業員全体</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">副業も専門的・技術的職業</td><td className="border border-slate-200 px-3 py-2 text-right">19万7,300人</td><td className="border border-slate-200 px-3 py-2 text-right">67.3％</td><td className="border border-slate-200 px-3 py-2 text-right">30.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">副業が雇用者（会社などの役員を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">17万1,700人</td><td className="border border-slate-200 px-3 py-2 text-right">58.5％</td><td className="border border-slate-200 px-3 py-2 text-right">54.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">副業が自営業主</td><td className="border border-slate-200 px-3 py-2 text-right">9万8,900人</td><td className="border border-slate-200 px-3 py-2 text-right">33.7％</td><td className="border border-slate-200 px-3 py-2 text-right">30.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">（別掲）副業がフリーランス</td><td className="border border-slate-200 px-3 py-2 text-right">7万7,900人</td><td className="border border-slate-200 px-3 py-2 text-right">26.6％</td><td className="border border-slate-200 px-3 py-2 text-right">20.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">副業の就業が不規則的</td><td className="border border-slate-200 px-3 py-2 text-right">17万2,300人</td><td className="border border-slate-200 px-3 py-2 text-right">58.7％</td><td className="border border-slate-200 px-3 py-2 text-right">56.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">副業が規則的で週10時間未満</td><td className="border border-slate-200 px-3 py-2 text-right">7万7,300人</td><td className="border border-slate-200 px-3 py-2 text-right">26.4％</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">副業が規則的で週20時間以上</td><td className="border border-slate-200 px-3 py-2 text-right">1万8,500人</td><td className="border border-slate-200 px-3 py-2 text-right">6.3％</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。分母は29万3,300人（参考列は94万1,000人）。フリーランスは他の区分と重複して集計される別掲項目のため、合計は100％になりません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本業と同じ専門的・技術的職業を副業にしている方が約3分の2を占めます。また、副業の4割前後は自営業主（フリーランスを含む）として行われており、この場合は次の章の労働時間の通算の対象になりません。副業が規則的な方では、週10時間未満が約3分の2（11万7,000人中7万7,300人、66.1％）でした。
          </p>
        </section>

        <section id="hours" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デメリット①：雇用型の副業は労働時間が通算される</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第38条第1項は「労働時間は、事業場を異にする場合においても、労働時間に関する規定の適用については通算する」と定めています（2026年12月19日時点の条文をe-Gov法令APIで確認）。ガイドラインでは、事業主が異なる場合もこの規定により労働時間を通算するとしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">副業の形態</th><th className="border border-slate-200 px-3 py-2 text-left">労働時間の通算</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">他社に雇用される（アルバイト・パート・契約社員など）</td><td className="border border-slate-200 px-3 py-2">通算される。法定労働時間（1日8時間・週40時間）と、時間外・休日労働の合計の上限（単月100時間未満・複数月平均80時間以内）に通算が適用される</td><td className="border border-slate-200 px-3 py-2">ガイドライン 9ページ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務委託・請負・自営・フリーランス・顧問など</td><td className="border border-slate-200 px-3 py-2">通算されない（労働基準法が適用されないため）。ただし長時間にならないよう配慮することが望ましいとされる</td><td className="border border-slate-200 px-3 py-2">ガイドライン 9ページ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">本業が管理監督者・高度プロフェッショナル制度の場合</td><td className="border border-slate-200 px-3 py-2">労働時間規制が適用されないため通算されない</td><td className="border border-slate-200 px-3 py-2">ガイドライン 9ページ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            通算する順序は、まず労働契約を結んだ順に所定労働時間を通算し、次に所定外労働が行われた順に所定外労働時間を通算します。法定労働時間を超える部分は、時間的に後から契約した使用者の時間外労働となります（ガイドライン 11〜12ページ）。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`当サイトの試算例（ガイドラインの通算方法をあてはめたもの）
本業：1日8時間 × 週5日 = 週40時間（先に契約）
副業：土曜日にアルバイト4時間（後から契約）
→ 通算すると週44時間。法定労働時間40時間を超える4時間は、
   後から契約した副業先の時間外労働となり、副業先の36協定と割増賃金の対象になります。`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            このように、雇用型の副業では、副業先の会社にも時間外労働の管理と割増賃金の負担が生じます。ガイドラインでは、あらかじめ各社の労働時間の上限を設定しておく簡便な方法（管理モデル）も示されています。Q&Aでは、企業が管理モデルによる副業を原則とすることは差し支えないとしつつ、必要以上の制限は望ましくないとしています（Q&A 問1-21）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            通算の有無にかかわらず、本業と副業を合わせた就業時間が長くなる点は共通のデメリットです。ガイドラインは、労働者が自ら業務量や就業時間、健康状態を管理し、勤務時間や健康診断の結果を記録するツールを活用することを勧めています（ガイドライン 18ページ）。長時間労働による不調の兆候は<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">エンジニアのバーンアウト</Link>でご説明しています。
          </p>
        </section>

        <section id="rules" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デメリット②：就業規則による禁止・制限と各種義務</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のモデル就業規則（令和7年12月版）第70条は、副業・兼業を次のように規定しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            第70条　労働者は、勤務時間外において、他の会社等の業務に従事することができる。<br />2　会社は、労働者からの前項の業務に従事する旨の届出に基づき、当該労働者が当該業務に従事することにより次の各号のいずれかに該当する場合には、これを禁止又は制限することができる。<br />①　労務提供上の支障がある場合<br />②　企業秘密が漏洩する場合<br />③　会社の名誉や信用を損なう行為や、信頼関係を破壊する行為がある場合<br />④　競業により、企業の利益を害する場合
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「モデル就業規則」（令和7年12月版）91ページ。モデル就業規則はあくまで例であり、実際の規定は勤務先の就業規則で確認する必要があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            モデル就業規則の解説では、副業・兼業には他社に雇用される形だけでなく、事業主として行うものや、請負・委託・準委任契約によるものも含まれるとしています。また、副業・兼業に係る相談や自己申告等を行ったことにより不利益な取扱いをすることはできないとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの副業で特に注意が必要なのは、③の秘密保持と④の競業です。ガイドラインは、企業が禁止又は制限できる場合をこの4類型で例示したうえで、妥当性は個々のケースに応じて慎重に判断されるとしています（Q&A 問1-20）。本業と同じ顧客層・同じ製品領域の開発を請け負う場合は、事前に勤務先へ確認することをおすすめします。競業避止の考え方は<Link href="/knowledge/non-compete/" className="text-blue-600 hover:underline">競業避止義務とは</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="insurance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デメリット③：雇用保険・社会保険・労災の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ガイドライン（19〜20ページ）とパンフレットによる、複数の会社で働く場合の保険の扱いは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">制度</th><th className="border border-slate-200 px-3 py-2 text-left">複数就業時の扱い</th><th className="border border-slate-200 px-3 py-2 text-left">30〜40代の会社員への影響</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">同一の事業主の下で週所定労働時間20時間未満の方は被保険者になりません。複数の会社の時間を合算できる「マルチジョブホルダー制度」は、65歳以上の方が対象です</td><td className="border border-slate-200 px-3 py-2">本業で加入していれば影響は通常ありません。副業先の雇用だけでは、週20時間未満の場合は加入対象外です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険・厚生年金</td><td className="border border-slate-200 px-3 py-2">適用要件は事業所ごとに判断し、時間を合算して要件を満たしても適用されません。両方で要件を満たす場合は、報酬月額を合算して標準報酬月額を決めます</td><td className="border border-slate-200 px-3 py-2">副業先でも要件を満たすと、2社分の報酬を合算した保険料になります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労災保険</td><td className="border border-slate-200 px-3 py-2">令和2年の法改正により、全就業先の賃金を合算して給付額を算定し、複数の就業先の業務上の負荷を総合的に評価して労災認定を行います</td><td className="border border-slate-200 px-3 py-2">本業20万円・副業15万円の場合、35万円を基に給付が算定されます（パンフレットの例）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            本業の会社から副業先へ移動する途中の災害は、通勤災害として労災保険給付の対象となります（ガイドライン 19ページ、Q&A 問3-3）。上表は雇用契約に基づく副業を前提としています。業務委託・自営として行う副業は雇用契約ではないため、扱いが異なる点にご留意ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            副業収入が年20万円を超える場合は、年末調整ではなく確定申告が必要とされています（ガイドライン 18ページ）。住民税の申告や所得区分を含む税金の扱いは<Link href="/knowledge/side-job-tax/" className="text-blue-600 hover:underline">副業の確定申告</Link>をご覧ください。
          </p>
        </section>

        <section id="decide" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">メリットとデメリットの比較と始める前の確認事項</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの内容を、副業の形態別に整理すると次のとおりです。どちらが有利かは、本業の労働時間や就業規則、副業の目的によって異なるため、目安としてご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">比較項目</th><th className="border border-slate-200 px-3 py-2 text-left">雇用型の副業（アルバイト等）</th><th className="border border-slate-200 px-3 py-2 text-left">非雇用型の副業（業務委託・自営）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間の通算</td><td className="border border-slate-200 px-3 py-2">あり（副業先にも管理の負担）</td><td className="border border-slate-200 px-3 py-2">なし（自己管理が前提）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労災保険</td><td className="border border-slate-200 px-3 py-2">あり（賃金を合算して給付）</td><td className="border border-slate-200 px-3 py-2">労働者としての労災保険の対象外</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">収入の安定性</td><td className="border border-slate-200 px-3 py-2">時給等で決まりやすい</td><td className="border border-slate-200 px-3 py-2">案件・成果により変動</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">本業の勤務先による制限</td><td className="border border-slate-200 px-3 py-2">モデル就業規則の4類型が対象</td><td className="border border-slate-200 px-3 py-2">同じく4類型が対象。競業・秘密保持の確認がより重要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">正規の専門的・技術的職業従事者の利用状況（当サイト集計）</td><td className="border border-slate-200 px-3 py-2">雇用者として副業 58.5％</td><td className="border border-slate-200 px-3 py-2">自営業主として副業 33.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            ガイドラインが労働者に求める対応をもとに、始める前の確認事項をまとめると次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>勤務先の就業規則（届出制・許可制、禁止・制限の条件）を確認する</li>
            <li>副業の形態（雇用か業務委託か）と、1週間あたりの就業時間の見込みを決める</li>
            <li>本業の顧客・製品と競合しないか、本業の情報を使わないかを確認する</li>
            <li>就業時間と健康状態を記録し、必要に応じて勤務先に報告する</li>
            <li>年20万円を超える見込みであれば、確定申告の準備をする</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            副業を認める会社への転職を検討している方は、求人票の読み方を<Link href="/purpose/side-job-ok/" className="text-blue-600 hover:underline">副業OKの求人</Link>で、正社員と独立の違いを<Link href="/knowledge/freelance-vs-fulltime/" className="text-blue-600 hover:underline">フリーランスと正社員の比較</Link>でご確認いただけます。
          </p>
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
            <li>厚生労働省「副業・兼業」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000192188.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000192188.html</a></li>
            <li>厚生労働省「副業・兼業の促進に関するガイドライン」（令和4年7月改定版）：<a href="https://www.mhlw.go.jp/content/11200000/000962665.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/000962665.pdf</a></li>
            <li>厚生労働省「副業・兼業の促進に関するガイドライン」Q&A（令和4年7月13日改定版）：<a href="https://www.mhlw.go.jp/content/11200000/000964082.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/000964082.pdf</a></li>
            <li>厚生労働省「副業・兼業の促進に関するガイドライン」パンフレット（令和7年3月31日改定版）：<a href="https://www.mhlw.go.jp/content/11200000/000996750.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/000996750.pdf</a></li>
            <li>厚生労働省「モデル就業規則」（令和7年12月版）：<a href="https://www.mhlw.go.jp/content/001620507.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001620507.pdf</a></li>
            <li>e-Gov 法令検索「労働基準法」第38条：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>厚生労働省「雇用保険マルチジョブホルダー制度について」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000136389_00001.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000136389_00001.html</a></li>
            <li>総務省統計局「令和4年就業構造基本調査 結果の概要」：<a href="https://www.stat.go.jp/data/shugyou/2022/pdf/kgaiyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/shugyou/2022/pdf/kgaiyou.pdf</a></li>
            <li>e-Stat 令和4年就業構造基本調査 第21表（職業、従業上の地位・雇用形態別有業者数）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077279" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077279</a></li>
            <li>e-Stat 令和4年就業構造基本調査 第76表（副業の有無、本業の雇用形態・職業別有業者数）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077342" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077342</a></li>
            <li>e-Stat 令和4年就業構造基本調査 第83表（副業の就業の規則性・週間就業時間別 副業がある者）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077350" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077350</a></li>
            <li>e-Stat 令和4年就業構造基本調査 第84表（本業の職業、副業の従業上の地位・職業別 副業がある者）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077351" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077351</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "副業の確定申告", href: "/knowledge/side-job-tax/" },
              { name: "副業しながら転職活動", href: "/knowledge/side-project/" },
              { name: "副業OKの求人の見極め方", href: "/purpose/side-job-ok/" },
              { name: "競業避止義務とは", href: "/knowledge/non-compete/" },
              { name: "フリーランスと正社員の比較", href: "/knowledge/freelance-vs-fulltime/" },
              { name: "エンジニアのバーンアウト", href: "/knowledge/burnout/" },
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
