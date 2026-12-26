import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Google Cloud 認定資格の一覧｜全15種類の受験料・試験時間・有効期間と選び方【2026年12月】";
const DESCRIPTION =
  "Google Cloud 認定資格は、基礎2・アソシエイト3・プロフェッショナル10の全15種類です。公式の試験ページ15件を確認し、受験料・試験時間・有効期間・推奨経験を一覧にしました。更新方法、有効期間1年あたりの受験料、経験別の選び方も掲載しています。";
const URL = "/knowledge/google-cloud-certifications/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "Google Cloud 認定資格の一覧（全15種類）" },
  { id: "level", label: "3つのレベルの違い" },
  { id: "choose", label: "経験と目的別の選び方" },
  { id: "renewal", label: "有効期間と更新の方法" },
  { id: "cost", label: "受験料の比較（当サイトの計算）" },
  { id: "prepare", label: "受験前に確認する項目" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Google Cloud 認定資格は何種類ありますか？",
    a: "2026年12月27日時点で15種類です。内訳は、基礎が2種類、アソシエイトが3種類、プロフェッショナルが10種類です。",
  },
  {
    q: "Google Cloud 認定資格の受験料はいくらですか？",
    a: "基礎が99ドル、アソシエイトが125ドル、プロフェッショナルが200ドルです。いずれも税別で、公式ページの米ドル表記です。",
  },
  {
    q: "日本語で受験できますか？",
    a: "15種類すべての試験ページで、対応言語に日本語が記載されています（2026年12月27日確認）。",
  },
  {
    q: "最初に受けるならどの資格がよいですか？",
    a: "エンジニアの場合は、Google Cloud の実務6か月以上を推奨する Associate Cloud Engineer が候補になります。技術職以外の場合は、前提知識を求めない Cloud Digital Leader や Generative AI Leader が候補です。",
  },
  {
    q: "資格に有効期限はありますか？",
    a: "あります。基礎とアソシエイトは3年、プロフェッショナルは2年、Professional Agentic Architect は1年です。期限の前に、試験または Google Skills の講座などで更新します。",
  },
];

export default function GoogleCloudCertificationsPage() {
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
          { name: "Google Cloud 認定資格の一覧" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Google Cloud 認定資格の一覧と選び方｜全15種類の受験料・試験時間・有効期間</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Google Cloud 認定資格の種類と受験料</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Google Cloud 認定資格は、2026年12月27日時点で全15種類です。受験料は基礎が99ドル、アソシエイトが125ドル、プロフェッショナルが200ドル（いずれも税別）で、15種類すべてを日本語で受験できます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・エンジニアの最初の資格としては、実務6か月以上を推奨するアソシエイトの Associate Cloud Engineer が候補になります</li>
              <li>・どの試験にも受験の前提資格はなく、18歳以上であれば受験できます</li>
              <li>・有効期間は、基礎とアソシエイトが3年、プロフェッショナルが2年です。Professional Agentic Architect のみ1年です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、Google Cloud の認定資格一覧ページと、15種類の試験ページ、公式ヘルプの「よくある質問」を確認して作成しました。受験料は公式ページの米ドル表記です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google Cloud を使うエンジニアの年収や求人については<Link href="/skill/gcp/" className="text-blue-600 hover:underline">GCPエンジニアの転職ガイド</Link>、AWS の資格との比較には<Link href="/knowledge/aws-certifications/" className="text-blue-600 hover:underline">AWS資格一覧</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "Google Cloud 認定資格の一覧ページと15種類の試験ページ",
            "Google Cloud 認定資格ヘルプ「Google Cloud Certification FAQs」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">Google Cloud 認定資格の一覧（全15種類）</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">資格</th><th className="border border-slate-200 px-3 py-2 text-left">主な対象</th><th className="border border-slate-200 px-3 py-2 text-right">受験料</th><th className="border border-slate-200 px-3 py-2 text-left">試験時間</th><th className="border border-slate-200 px-3 py-2 text-left">有効期間</th><th className="border border-slate-200 px-3 py-2 text-left">公式が推奨する経験</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-digital-leader" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cloud Digital Leader</a></td><td className="border border-slate-200 px-3 py-2">クラウドの基礎知識</td><td className="border border-slate-200 px-3 py-2 text-right">99ドル</td><td className="border border-slate-200 px-3 py-2">90分</td><td className="border border-slate-200 px-3 py-2">3年</td><td className="border border-slate-200 px-3 py-2">技術担当者と協働した経験</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/generative-ai-leader" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Generative AI Leader</a></td><td className="border border-slate-200 px-3 py-2">生成AIの基礎知識</td><td className="border border-slate-200 px-3 py-2 text-right">99ドル</td><td className="border border-slate-200 px-3 py-2">90分</td><td className="border border-slate-200 px-3 py-2">3年</td><td className="border border-slate-200 px-3 py-2">記載なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Associate Cloud Engineer</a></td><td className="border border-slate-200 px-3 py-2">クラウド環境の構築・運用</td><td className="border border-slate-200 px-3 py-2 text-right">125ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">3年</td><td className="border border-slate-200 px-3 py-2">Google Cloud の実務6か月以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/associate-google-workspace-administrator" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Associate Google Workspace Administrator</a></td><td className="border border-slate-200 px-3 py-2">Google Workspace の管理</td><td className="border border-slate-200 px-3 py-2 text-right">125ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">3年</td><td className="border border-slate-200 px-3 py-2">特権管理者の経験6か月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/data-practitioner" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Associate Data Practitioner</a></td><td className="border border-slate-200 px-3 py-2">データの取り込み・分析</td><td className="border border-slate-200 px-3 py-2 text-right">125ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">3年</td><td className="border border-slate-200 px-3 py-2">Google Cloud でのデータ業務6か月以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/agentic-architect" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Agentic Architect</a></td><td className="border border-slate-200 px-3 py-2">AIエージェントの設計・運用</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">1年</td><td className="border border-slate-200 px-3 py-2">クラウド3年以上、うちエージェント開発1年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-architect" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Cloud Architect</a></td><td className="border border-slate-200 px-3 py-2">クラウド全体の設計</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">業界経験3年以上、うち Google Cloud 1年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-database-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Cloud Database Engineer</a></td><td className="border border-slate-200 px-3 py-2">データベースの設計・移行</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">DB・IT 5年以上、うち Google Cloud のDB 2年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-developer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Cloud Developer</a></td><td className="border border-slate-200 px-3 py-2">アプリケーションの設計・開発</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">業界経験3年以上、うち Google Cloud 1年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/data-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Data Engineer</a></td><td className="border border-slate-200 px-3 py-2">データ処理基盤の設計・運用</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">業界経験3年以上、うち Google Cloud 1年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-devops-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Cloud DevOps Engineer</a></td><td className="border border-slate-200 px-3 py-2">CI/CD・SRE・監視</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">業界経験3年以上、うち Google Cloud 1年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-security-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Cloud Security Engineer</a></td><td className="border border-slate-200 px-3 py-2">アクセス制御・データ保護</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">業界経験3年以上、うち Google Cloud 1年超</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/cloud-network-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Cloud Network Engineer</a></td><td className="border border-slate-200 px-3 py-2">VPC・ハイブリッド接続</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">業界経験3年以上、うち Google Cloud 1年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/machine-learning-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Machine Learning Engineer</a></td><td className="border border-slate-200 px-3 py-2">機械学習モデルの構築・運用</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">業界経験3年以上、うち Google Cloud 1年以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://cloud.google.com/learn/certification/security-operations-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Professional Security Operations Engineer</a></td><td className="border border-slate-200 px-3 py-2">脅威の検知・対応</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2">2時間</td><td className="border border-slate-200 px-3 py-2">2年</td><td className="border border-slate-200 px-3 py-2">セキュリティ3年以上、うち Google Cloud のツール1年以上</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Google Cloud の各試験ページをもとに当サイトが作成（2026年12月27日確認）。受験料には別途税がかかる場合があります。推奨する経験は受験の条件ではありません。問題数は Professional Data Engineer が40〜50問、ほかの14種類は50〜60問です。</p>
        </section>

        <section id="level" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">3つのレベルの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">レベル</th><th className="border border-slate-200 px-3 py-2 text-right">種類</th><th className="border border-slate-200 px-3 py-2 text-left">公式の説明（当サイト要約）</th><th className="border border-slate-200 px-3 py-2 text-left">受験料</th><th className="border border-slate-200 px-3 py-2 text-left">有効期間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">基礎（Foundational）</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">クラウドの概念と Google Cloud の製品・用途に関する幅広い知識。技術的な前提条件なし</td><td className="border border-slate-200 px-3 py-2">99ドル</td><td className="border border-slate-200 px-3 py-2">3年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アソシエイト（Associate）</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2">クラウドのプロジェクトを配置し、維持するための基礎的なスキル</td><td className="border border-slate-200 px-3 py-2">125ドル</td><td className="border border-slate-200 px-3 py-2">3年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プロフェッショナル（Professional）</td><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2">設計・実装・管理に関する高度なスキル。専門分野の資格を含む</td><td className="border border-slate-200 px-3 py-2">200ドル</td><td className="border border-slate-200 px-3 py-2">2年（Agentic Architect は1年）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            下位の資格を取得していなくても、上位の試験を受験できます。公式ヘルプでは、認定試験に前提条件はないと案内されています。試験は、自宅などから受けるオンライン監督方式と、試験会場で受ける方式から選べます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Professional Agentic Architect は、選択式の試験に合格した後、Google Skills で実技の課題を受ける2段階の構成です。ほかの14種類とは認定までの手順が異なります。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">経験と目的別の選び方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式が示す対象者と推奨経験をもとに、当サイトが整理した目安です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">候補となる資格</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">営業・企画など、技術職以外の方</td><td className="border border-slate-200 px-3 py-2">Cloud Digital Leader、Generative AI Leader</td><td className="border border-slate-200 px-3 py-2">技術的な前提条件がなく、製品と用途の理解が中心です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Google Cloud の実務が半年程度の方</td><td className="border border-slate-200 px-3 py-2">Associate Cloud Engineer</td><td className="border border-slate-200 px-3 py-2">環境の構築、運用、アクセス権の設定が範囲に含まれます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社内の Google Workspace を管理している方</td><td className="border border-slate-200 px-3 py-2">Associate Google Workspace Administrator</td><td className="border border-slate-200 px-3 py-2">ユーザー管理、データ保護、端末管理が範囲に含まれます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データ分析・基盤を担当している方</td><td className="border border-slate-200 px-3 py-2">Associate Data Practitioner、Professional Data Engineer</td><td className="border border-slate-200 px-3 py-2">前者は6か月以上、後者は3年以上の経験が推奨されています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">設計・技術選定を担当している方</td><td className="border border-slate-200 px-3 py-2">Professional Cloud Architect</td><td className="border border-slate-200 px-3 py-2">事例をもとにした問題が全体の20〜30％を占めます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運用・SRE を担当している方</td><td className="border border-slate-200 px-3 py-2">Professional Cloud DevOps Engineer</td><td className="border border-slate-200 px-3 py-2">CI/CD、監視、SRE の実践が範囲に含まれます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職で資格を活かす場合は、応募先が使うクラウドを先に確認することをおすすめします。個別の資格の位置づけは、<Link href="/cert/gcp-ace/" className="text-blue-600 hover:underline">Associate Cloud Engineer</Link>と<Link href="/cert/gcp-pca/" className="text-blue-600 hover:underline">Professional Cloud Architect</Link>の記事で詳しくご説明しています。
          </p>
        </section>

        <section id="renewal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有効期間と更新の方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            資格を維持するには、有効期限の前に更新が必要です。更新の手続きができる期間は、基礎とアソシエイトが期限の180日前から、プロフェッショナルが60日前からです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">更新の方法</th><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準の試験を受け直す</td><td className="border border-slate-200 px-3 py-2">各資格</td><td className="border border-slate-200 px-3 py-2">初回と同じ試験です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">更新用の短い試験を受ける</td><td className="border border-slate-200 px-3 py-2">試験ページに記載があるのは4資格</td><td className="border border-slate-200 px-3 py-2">Cloud Digital Leader は60ドル・45分・20問、Associate Cloud Engineer は75ドル・1時間・20問、Professional Data Engineer は100ドル・1時間・20問、Professional Cloud Architect は100ドル・1時間・25問です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Google Skills の講座・スキルバッジを修了する</td><td className="border border-slate-200 px-3 py-2">試験ページに記載があるのは14資格（Agentic Architect を除く）</td><td className="border border-slate-200 px-3 py-2">更新用の学習コースを修了します。この方法で更新した場合の有効期間は1年と記載されています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Google Cloud の各試験ページと公式ヘルプをもとに当サイトが作成（2026年12月27日確認）。</p>
        </section>

        <section id="cost" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受験料の比較（当サイトの計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有効期間が資格によって異なるため、標準の試験の受験料を有効期間の年数で割り、1年あたりの額を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">受験料</th><th className="border border-slate-200 px-3 py-2 text-right">有効期間</th><th className="border border-slate-200 px-3 py-2 text-right">1年あたり</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">基礎</td><td className="border border-slate-200 px-3 py-2 text-right">99ドル</td><td className="border border-slate-200 px-3 py-2 text-right">3年</td><td className="border border-slate-200 px-3 py-2 text-right">33.0ドル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アソシエイト</td><td className="border border-slate-200 px-3 py-2 text-right">125ドル</td><td className="border border-slate-200 px-3 py-2 text-right">3年</td><td className="border border-slate-200 px-3 py-2 text-right">約41.7ドル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プロフェッショナル（9種類）</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2 text-right">2年</td><td className="border border-slate-200 px-3 py-2 text-right">100.0ドル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Professional Agentic Architect</td><td className="border border-slate-200 px-3 py-2 text-right">200ドル</td><td className="border border-slate-200 px-3 py-2 text-right">1年</td><td className="border border-slate-200 px-3 py-2 text-right">200.0ドル</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。税、再受験の費用、学習教材の費用は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            15種類すべてを標準の試験で1回ずつ受験した場合の合計は2,573ドルです（99ドル×2＋125ドル×3＋200ドル×10）。勤務先に受験料の補助制度がある場合は、対象となる資格と更新時の扱いを確認すると、費用を見積もりやすくなります。
          </p>
        </section>

        <section id="prepare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受験前に確認する項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>試験ガイド：出題範囲は公式の試験ガイドで確認できます。Google Cloud は、2026年の年次イベントで発表した製品の更新に合わせて試験内容を順次更新していると案内しています</li>
            <li>サンプル問題：各試験ページから確認できます</li>
            <li>結果の通知：試験の直後に仮の合否が表示され、正式な結果の確定には7〜10日かかります。点数は公開されません</li>
            <li>年齢：受験できるのは18歳以上です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウドの基礎用語から確認したい場合は<Link href="/knowledge/saas-paas-iaas/" className="text-blue-600 hover:underline">SaaS・PaaS・IaaSの違い</Link>、仕事内容を知りたい場合は<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月27日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Google Cloud「認定資格」：<a href="https://cloud.google.com/learn/certification?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification?hl=ja</a></li>
            <li>Google Cloud Certification Help「Google Cloud Certification FAQs」：<a href="https://support.google.com/cloud-certification/answer/9438208?hl=en" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.google.com/cloud-certification/answer/9438208?hl=en</a></li>
            <li>Google Cloud「Cloud Digital Leader」：<a href="https://cloud.google.com/learn/certification/cloud-digital-leader" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-digital-leader</a></li>
            <li>Google Cloud「Generative AI Leader」：<a href="https://cloud.google.com/learn/certification/generative-ai-leader" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/generative-ai-leader</a></li>
            <li>Google Cloud「Associate Cloud Engineer」：<a href="https://cloud.google.com/learn/certification/cloud-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-engineer</a></li>
            <li>Google Cloud「Associate Google Workspace Administrator」：<a href="https://cloud.google.com/learn/certification/associate-google-workspace-administrator" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/associate-google-workspace-administrator</a></li>
            <li>Google Cloud「Associate Data Practitioner」：<a href="https://cloud.google.com/learn/certification/data-practitioner" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/data-practitioner</a></li>
            <li>Google Cloud「Professional Agentic Architect」：<a href="https://cloud.google.com/learn/certification/agentic-architect" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/agentic-architect</a></li>
            <li>Google Cloud「Professional Cloud Architect」：<a href="https://cloud.google.com/learn/certification/cloud-architect" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-architect</a></li>
            <li>Google Cloud「Professional Cloud Database Engineer」：<a href="https://cloud.google.com/learn/certification/cloud-database-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-database-engineer</a></li>
            <li>Google Cloud「Professional Cloud Developer」：<a href="https://cloud.google.com/learn/certification/cloud-developer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-developer</a></li>
            <li>Google Cloud「Professional Data Engineer」：<a href="https://cloud.google.com/learn/certification/data-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/data-engineer</a></li>
            <li>Google Cloud「Professional Cloud DevOps Engineer」：<a href="https://cloud.google.com/learn/certification/cloud-devops-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-devops-engineer</a></li>
            <li>Google Cloud「Professional Cloud Security Engineer」：<a href="https://cloud.google.com/learn/certification/cloud-security-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-security-engineer</a></li>
            <li>Google Cloud「Professional Cloud Network Engineer」：<a href="https://cloud.google.com/learn/certification/cloud-network-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/cloud-network-engineer</a></li>
            <li>Google Cloud「Professional Machine Learning Engineer」：<a href="https://cloud.google.com/learn/certification/machine-learning-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/machine-learning-engineer</a></li>
            <li>Google Cloud「Professional Security Operations Engineer」：<a href="https://cloud.google.com/learn/certification/security-operations-engineer" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/certification/security-operations-engineer</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "GCPエンジニアの転職ガイド", href: "/skill/gcp/" },
              { name: "AWS資格一覧", href: "/knowledge/aws-certifications/" },
              { name: "AI資格のおすすめ", href: "/knowledge/ai-certifications/" },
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
