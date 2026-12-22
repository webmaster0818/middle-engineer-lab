import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AWS資格一覧｜全13種類の受験料・試験時間・問題数と、2026年末に廃止される試験【2026年12月】";
const DESCRIPTION =
  "AWS認定の全13種類を、公式サイトの受験料・試験時間・問題数で一覧にしました。2026年12月31日に廃止されるAdvanced Networking、更新中の試験、職種別の選び方、割引を使った費用の試算もご説明します。";
const URL = "/knowledge/aws-certifications/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "AWS資格の一覧表" },
  { id: "change", label: "2026年末に注意が必要な試験" },
  { id: "choose", label: "職種・経験別の選び方" },
  { id: "cost", label: "受験費用の試算" },
  { id: "renew", label: "有効期間と更新の方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AWS資格は全部で何種類ありますか？",
    a: "2026年12月23日時点で、ベータ試験を含めて13種類です。Advanced Networking - Specialtyが2026年12月31日で廃止されると、12種類になります。",
  },
  {
    q: "AWS資格はどれから取るとよいですか？",
    a: "IT業務の経験がない方は、公式サイトがCloud Practitionerから始めることをすすめています。IT経験が1〜3年ある方は、Solutions Architect - Associateを出発点にできます。",
  },
  {
    q: "SysOps Administratorはなくなりましたか？",
    a: "名称がCloudOps Engineer - Associateに変わりました。旧名称で取得した認定は、取得日から3年間有効です。",
  },
  {
    q: "日本語で受験できますか？",
    a: "一覧の13種類は、いずれも日本語で受験できます。ただし、Machine Learning Engineerの新しい版のベータ試験は英語だけです。",
  },
];

export default function AwsCertificationsPage() {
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
          { name: "AWS資格一覧" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AWS資格一覧｜全13種類の受験料・試験時間と選び方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AWS資格の種類</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AWS認定は、2026年12月23日時点で13種類あります。5つの区分に分かれ、受験料は15,000円から40,000円です（ベータ試験を除く。税が加わる場合があります）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Advanced Networking - Specialtyは2026年12月31日で廃止されるため、2027年からは12種類になります</li>
              <li>・初めての方はCloud Practitioner、IT業務の経験がある方はSolutions Architect - Associateから始める方法が、公式サイトの説明に合います</li>
              <li>・有効期間はどの認定も3年間です。試験に合格すると、次の試験に使える50％割引の特典があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            AWS認定は、試験の追加・改称・廃止が続いています。古い一覧には、名称が変わった試験や終了した試験が残っていることがあります。本記事は、公式サイトの各試験のページを2026年12月23日に確認して作成しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            資格が転職で評価される場面は、<Link href="/cert/aws/" className="text-blue-600 hover:underline">AWS認定資格は転職に有利か</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "AWS認定 公式サイト（一覧・各試験のページ・日本語版と英語版）",
            "AWS認定「試験の料金」「受験後のポリシー」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">AWS資格の一覧表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">認定の名称</th><th className="border border-slate-200 px-3 py-2 text-right">受験料</th><th className="border border-slate-200 px-3 py-2 text-right">時間</th><th className="border border-slate-200 px-3 py-2 text-right">問題数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Business</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-ai-business-strategist/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">AI Business Strategist（ベータ試験）</a></td><td className="border border-slate-200 px-3 py-2 text-right">50 USD（標準の試験は15,000円）</td><td className="border border-slate-200 px-3 py-2 text-right">170分</td><td className="border border-slate-200 px-3 py-2 text-right">85問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Foundational</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-cloud-practitioner/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cloud Practitioner</a></td><td className="border border-slate-200 px-3 py-2 text-right">15,000円</td><td className="border border-slate-200 px-3 py-2 text-right">90分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Foundational</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-ai-practitioner/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">AI Practitioner</a></td><td className="border border-slate-200 px-3 py-2 text-right">15,000円</td><td className="border border-slate-200 px-3 py-2 text-right">90分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Associate</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-solutions-architect-associate/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Solutions Architect</a></td><td className="border border-slate-200 px-3 py-2 text-right">20,000円</td><td className="border border-slate-200 px-3 py-2 text-right">130分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Associate</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-developer-associate/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Developer</a></td><td className="border border-slate-200 px-3 py-2 text-right">20,000円</td><td className="border border-slate-200 px-3 py-2 text-right">130分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Associate</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-cloudops-engineer-associate/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">CloudOps Engineer（旧 SysOps Administrator）</a></td><td className="border border-slate-200 px-3 py-2 text-right">20,000円</td><td className="border border-slate-200 px-3 py-2 text-right">130分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Associate</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-data-engineer-associate/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Data Engineer</a></td><td className="border border-slate-200 px-3 py-2 text-right">20,000円</td><td className="border border-slate-200 px-3 py-2 text-right">130分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Associate</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-machine-learning-engineer-associate/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Machine Learning Engineer（更新中）</a></td><td className="border border-slate-200 px-3 py-2 text-right">20,000円</td><td className="border border-slate-200 px-3 py-2 text-right">130分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Professional</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-solutions-architect-professional/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Solutions Architect</a></td><td className="border border-slate-200 px-3 py-2 text-right">40,000円</td><td className="border border-slate-200 px-3 py-2 text-right">180分</td><td className="border border-slate-200 px-3 py-2 text-right">75問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Professional</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-devops-engineer-professional/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DevOps Engineer</a></td><td className="border border-slate-200 px-3 py-2 text-right">40,000円</td><td className="border border-slate-200 px-3 py-2 text-right">180分</td><td className="border border-slate-200 px-3 py-2 text-right">75問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Professional</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-generative-ai-developer-professional/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Generative AI Developer</a></td><td className="border border-slate-200 px-3 py-2 text-right">40,000円</td><td className="border border-slate-200 px-3 py-2 text-right">180分</td><td className="border border-slate-200 px-3 py-2 text-right">75問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Specialty</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-security-specialty/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Security</a></td><td className="border border-slate-200 px-3 py-2 text-right">40,000円</td><td className="border border-slate-200 px-3 py-2 text-right">170分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Specialty</td><td className="border border-slate-200 px-3 py-2"><a href="https://aws.amazon.com/jp/certification/certified-advanced-networking-specialty/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Advanced Networking（2026年12月31日で廃止）</a></td><td className="border border-slate-200 px-3 py-2 text-right">40,000円</td><td className="border border-slate-200 px-3 py-2 text-right">170分</td><td className="border border-slate-200 px-3 py-2 text-right">65問</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AWS認定の各試験のページと「試験の料金」の日本円の表（2026年12月23日確認）。Machine Learning Engineerは現行の試験（MLA-C01）の値です。料金は少なくとも毎年1回、5月に更新され、税が適用される場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            合格基準は、Foundationalが700点、Associateが720点、ProfessionalとSpecialtyが750点です。点数は正解数そのものではなく、換算したスコアです。Businessの基準は、確認したページに記載がありませんでした。
          </p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2026年末に注意が必要な試験</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">試験</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">受験を考えている方</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Advanced Networking - Specialty</td><td className="border border-slate-200 px-3 py-2">英語版の公式ページで、受験できる最終日が2026年12月31日と案内されています</td><td className="border border-slate-200 px-3 py-2">廃止前に取得した認定は、標準の3年間有効です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Machine Learning Engineer - Associate</td><td className="border border-slate-200 px-3 py-2">新しい版のベータ試験を英語だけで実施中です。日本語では現行の試験を引き続き受験できます</td><td className="border border-slate-200 px-3 py-2">英語版ページには、現行の試験の最終日を2027年1月13日とする記載もあります。申込画面で日程をご確認ください</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Solutions Architect - Professional／Developer - Associate</td><td className="border border-slate-200 px-3 py-2">公式サイトで、試験を更新中と案内されています</td><td className="border border-slate-200 px-3 py-2">更新後は出題範囲が変わる可能性があるため、学習を始める前に試験ガイドの版を確認します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AI Business Strategist</td><td className="border border-slate-200 px-3 py-2">新しい区分「Business」のベータ試験です。日本語でも受験できます</td><td className="border border-slate-200 px-3 py-2">ベータ試験は1人1回だけ受験できます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Advanced Networkingの最終日は、日本語の個別ページでは「2026年8月25日」、日本語の一覧ページと英語版の2ページでは「2026年12月31日」と記載が分かれています。本記事は、記載の一致する後者を採用しました（2026年12月23日確認）。</p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種・経験別の選び方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式サイトが示す受験者の目安を、経験の少ない順に整理しました。前提となる資格はなく、どの試験からでも受験できます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">現在の状況</th><th className="border border-slate-200 px-3 py-2 text-left">候補</th><th className="border border-slate-200 px-3 py-2 text-left">公式サイトが示す目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">IT業務の経験がない</td><td className="border border-slate-200 px-3 py-2">Cloud Practitioner</td><td className="border border-slate-200 px-3 py-2">IT関連の経歴を持たない受験者向けに設計</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AIの活用を企画する立場</td><td className="border border-slate-200 px-3 py-2">AI Practitioner、AI Business Strategist</td><td className="border border-slate-200 px-3 py-2">後者は、コーディングやAWSの実装経験は不要</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">インフラ・設計の経験がある</td><td className="border border-slate-200 px-3 py-2">Solutions Architect - Associate</td><td className="border border-slate-200 px-3 py-2">AWSで設計する実務経験1年以上が望ましい。IT経験1〜3年があれば出発点にできる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発の経験がある</td><td className="border border-slate-200 px-3 py-2">Developer - Associate</td><td className="border border-slate-200 px-3 py-2">AWSでの開発・保守の実務経験1年以上が望ましい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運用・監視の経験がある</td><td className="border border-slate-200 px-3 py-2">CloudOps Engineer - Associate</td><td className="border border-slate-200 px-3 py-2">AWSでの運用経験が1年程度</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データ基盤の経験がある</td><td className="border border-slate-200 px-3 py-2">Data Engineer - Associate</td><td className="border border-slate-200 px-3 py-2">データ分野の経験2〜3年、AWSの実践経験1〜2年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AWSの経験が2年以上ある</td><td className="border border-slate-200 px-3 py-2">Solutions Architect／DevOps Engineer - Professional</td><td className="border border-slate-200 px-3 py-2">設計・実装、または構築・運用の2年以上の経験</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティの専門職</td><td className="border border-slate-200 px-3 py-2">Security - Specialty</td><td className="border border-slate-200 px-3 py-2">ITセキュリティ5年、AWSの保護の実務2年以上</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AWS認定の各試験のページ。「現在の状況」の分け方は当サイトによるものです。</p>
        </section>

        <section id="cost" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受験費用の試算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS認定に合格すると、今後の試験に使える50％割引のバウチャーが特典として受けられます。これを次の試験に1回ずつ使った場合の費用を、当サイトが試算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">受験の順番</th><th className="border border-slate-200 px-3 py-2 text-right">通常の合計</th><th className="border border-slate-200 px-3 py-2 text-right">割引を使った合計</th><th className="border border-slate-200 px-3 py-2 text-right">差額</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Cloud Practitioner → Solutions Architect - Associate</td><td className="border border-slate-200 px-3 py-2 text-right">35,000円</td><td className="border border-slate-200 px-3 py-2 text-right">25,000円</td><td className="border border-slate-200 px-3 py-2 text-right">10,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Solutions Architect - Associate → 同 Professional</td><td className="border border-slate-200 px-3 py-2 text-right">60,000円</td><td className="border border-slate-200 px-3 py-2 text-right">40,000円</td><td className="border border-slate-200 px-3 py-2 text-right">20,000円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Cloud Practitioner → Associate → Professional</td><td className="border border-slate-200 px-3 py-2 text-right">75,000円</td><td className="border border-slate-200 px-3 py-2 text-right">45,000円</td><td className="border border-slate-200 px-3 py-2 text-right">30,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">すべて1回で合格した場合の、税を含まない試算です。特典の条件と期限は、AWS認定アカウントでご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            不合格の場合は、14日間経過すると再び受験できます。回数の制限はありませんが、受験料は毎回全額かかります。Associateを2回受けると、割引なしでは40,000円です。模擬試験で準備の状況を確かめてから申し込むことをおすすめします。
          </p>
        </section>

        <section id="renew" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有効期間と更新の方法</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>どの認定も有効期間は3年間です</li>
            <li>同じ試験の最新版に合格すると、更新できます</li>
            <li>上位の試験に合格すると、下位の認定も更新される組み合わせがあります（例：Solutions Architect - Professionalの取得で、同Associateを更新）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            複数の認定を持つ場合は、上位の試験で更新できるかを先に確かめると、受験の回数を減らせます。一度合格した試験は、2年間は同じ試験を受けられません。ただし、試験が新しい版に変わった場合は受験できます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>AWS認定（一覧）：<a href="https://aws.amazon.com/jp/certification/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/certification/</a></li>
            <li>AWS Certification（英語）：<a href="https://aws.amazon.com/certification/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/certification/</a></li>
            <li>AWS認定 受験前のポリシー（試験の料金）：<a href="https://aws.amazon.com/jp/certification/policies/before-testing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/certification/policies/before-testing/</a></li>
            <li>AWS認定 受験後のポリシー（スコア・再受験）：<a href="https://aws.amazon.com/jp/certification/policies/after-testing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/certification/policies/after-testing/</a></li>
            <li>Advanced Networking - Specialty（英語）：<a href="https://aws.amazon.com/certification/certified-advanced-networking-specialty/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/certification/certified-advanced-networking-specialty/</a></li>
            <li>Machine Learning Engineer - Associate（英語）：<a href="https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AWS認定資格は転職に有利か", href: "/cert/aws/" },
              { name: "AWS認定ソリューションアーキテクト アソシエイト", href: "/cert/aws-saa/" },
              { name: "AWSエンジニアの転職ガイド", href: "/skill/aws/" },
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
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
