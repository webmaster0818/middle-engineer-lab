import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "DXコンサルタントとは｜仕事内容・必要な経験・年収を公式の募集要項10件とIPAの役割定義で整理【2026年】";
const DESCRIPTION =
  "DXコンサルタントとは、企業の事業や業務の変革を、構想策定から導入・定着まで支援する職種です。公式の募集要項10件の業務・必須要件・想定年収を当サイトで集計し、IPAデジタルスキル標準の役割定義、DX推進人材の不足状況、エンジニアからの目指し方を説明します。";
const URL = "/knowledge/dx-consultant/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "DXコンサルタントの定義と職業分類" },
  { id: "dss", label: "IPAデジタルスキル標準の3つのロール" },
  { id: "work", label: "仕事内容（募集要項10件の集計）" },
  { id: "skills", label: "必須要件に書かれている経験" },
  { id: "salary", label: "募集要項に記載された想定年収" },
  { id: "demand", label: "企業側のDX推進人材の状況" },
  { id: "career", label: "エンジニアからDXコンサルタントを目指す方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "DXコンサルタントとは簡単に言うと何をする仕事ですか？",
    a: "企業がデジタル技術を使って事業や業務を変える取組みを、外部の立場から支援する仕事です。当サイトが確認した募集要項10件では、7件がPM・PMOまたはプロジェクトの推進を、6件がシステムやツールの導入・要件定義・実装を業務に挙げていました。",
  },
  {
    q: "DXコンサルタントとITコンサルタントの違いは何ですか？",
    a: "公的な区分上の明確な境界はありません。厚生労働省編職業分類には「DXコンサルタント」という職業名がなく、近い区分は「ITコンサルタント」です。当サイトが確認した募集要項10件では、システム導入に加えて、構想・戦略・ロードマップの策定を業務に挙げた募集が5件ありました。",
  },
  {
    q: "DXコンサルタントの年収はどのくらいですか？",
    a: "当サイトが2026年12月27日に確認した10件では、想定年収の下限は400万〜1,000万円で中央値は500万円、上限の記載がある9件の上限は700万〜3,000万円で中央値は1,500万円でした。募集時の提示額の範囲であり、実際に支払われた年収の平均ではありません。",
  },
  {
    q: "DXコンサルタントに資格は必要ですか？",
    a: "確認した10件に、資格を必須要件とする募集はありませんでした。必須要件の中心は、コンサルティング、プロジェクト管理、システム導入、顧客折衝などの実務経験です。",
  },
  {
    q: "コンサルティング未経験でもDXコンサルタントになれますか？",
    a: "募集によって異なります。FPTコンサルティングジャパンは、コンサルティング未経験者を社会人経験2年以上を条件に育成前提で検討すると記載しています。10pct.は、SIerでのシステム導入やSaaS企業での導入支援など、いずれかの実務経験があれば応募できる募集でした。",
  },
];

const roleRows = [
  {
    role: "ビジネスアーキテクト",
    duty: "組織や事業を俯瞰する立場から、経営戦略を全体最適の事業構造に落とし込み、変革のロードマップを立案する。経営者の投資判断・意思決定を支援する",
    authority: "施策の最終決定権は経営にあることが多く、助言的な役割",
    body: "BIZBOK、TOGAF Business Architecture",
  },
  {
    role: "ビジネスアナリスト",
    duty: "業務・組織・システムを分析し、要求を整理して実装担当者（エンジニア）に伝える。関係者のコミュニケーションの中心となり、利害を調整する",
    authority: "最終決定権は部門長やプロダクトマネージャーにあり、意思決定の支援と実行責任が中心",
    body: "BABOK、The PMI Guide to Business Analysis、ISO/IEC/IEEE 29148",
  },
  {
    role: "プロダクトマネージャー",
    duty: "特定のプロダクト（製品・サービス）の責任者として、企画から構築、継続的な改善までチームを運営し、成果責任を持つ",
    authority: "担当するプロダクトについて、優先順位や開発の方向性の決定権を持つ",
    body: "標準とされる知識体系はなく、アジャイル開発の手法などを活用",
  },
];

const workRows = [
  { item: "PM・PMO、またはプロジェクトの推進・進行管理", count: "7件", note: "JDSC、FPTコンサルティングジャパン、電通総研、電通デジタル、プテロン・コンサルティング、playground、10pct." },
  { item: "システム・ツールの導入、要件定義、実装", count: "6件", note: "JDSC、FPTコンサルティングジャパン、JSOL、10pct.、電通デジタル、playground" },
  { item: "構想・戦略・ロードマップの策定", count: "5件", note: "FPTコンサルティングジャパン、電通総研、電通デジタル、playground、プテロン・コンサルティング" },
  { item: "提案・営業活動", count: "4件", note: "JDSC、FPTコンサルティングジャパン、BETA、プテロン・コンサルティング" },
  { item: "特定の製品（自社製品・ServiceNow）の導入", count: "3件", note: "JSOL、playground、10pct." },
];

const requirementRows = [
  { item: "コンサルティングの経験", count: "6件", detail: "必須2件（playground、電通総研）、選択肢の1つ4件" },
  { item: "PM・PMO・プロジェクト推進の経験", count: "5件", detail: "必須2件（JDSC、playground）、選択肢の1つ・条件付き3件" },
  { item: "IT・システムの導入、ITプロジェクトの経験", count: "5件", detail: "必須4件（JDSC、FPTコンサルティングジャパン、JSOL、10pct.）、選択肢の1つ1件" },
  { item: "経験年数の指定", count: "5件", detail: "2年以上〜5年以上。電通デジタルは選択肢の1つに3年以上を記載" },
  { item: "顧客折衝・提案・法人営業の経験", count: "4件", detail: "JDSC、JSOL、リヴァンプ、BETA" },
  { item: "チームマネジメント・リーダーの経験", count: "2件", detail: "リヴァンプ（目安5名以上）、BETA（規模不問）" },
  { item: "SQL・スクリプトなどで仕組みを自作した経験", count: "1件", detail: "10pct." },
  { item: "特定業界の実務経験", count: "1件", detail: "電通総研（製造業での製品開発5年以上）" },
  { item: "資格", count: "0件", detail: "必須要件に資格を挙げた募集はありません" },
];

const jobRows = [
  { company: "JDSC", title: "【TC】AX/DXコンサルタント", must: "B2B領域での顧客折衝経験、ITプロジェクトの企画から実行までの全工程に関わった経験、2年以上のプロジェクトマネジメント経験", salary: "500万〜2,000万円" },
  { company: "FPTコンサルティングジャパン", title: "DXコンサルタント／プロジェクトマネージャー", must: "コンサルティングファーム、SIer、事業会社などでのDX・IT・業務改革プロジェクトへの参画経験。未経験者は社会人経験2年以上で育成前提、経験者はPM経験3年以上", salary: "400万〜2,500万円" },
  { company: "JSOL", title: "【SNB】DXコンサルタント/メンバー", must: "SaaSソリューションの導入経験（ServiceNowの経験は不問）、顧客との交渉・折衝、プレゼンテーションの経験など", salary: "775万〜1,225万円" },
  { company: "playground", title: "DXコンサルタント", must: "戦略・業務設計・ITコンサルティングのプロジェクト推進経験、プロジェクトマネジメントスキル、ドキュメンテーション能力など", salary: "450万〜1,300万円" },
  { company: "10pct.", title: "ホテルDXコンサルタント", must: "SIer・ITコンサルティング会社でのシステム導入、SaaS企業での導入支援、事業会社での業務改善などのいずれか。SQL・スクリプト等で仕組みを自作した経験など", salary: "400万〜700万円" },
  { company: "電通総研", title: "製品開発DXコンサルタント", must: "コンサルティングファームでの製造業向け業務改革・DX推進の経験3年以上、製造業での製品開発の経験5年以上", salary: "940万〜1,360万円" },
  { company: "リヴァンプ", title: "DX/AXコンサルタント", must: "コンサルティング経験またはPM業務経験（目安5年以上）、チームマネジメント経験（目安5名以上）、責任者としてのクライアント対応経験など", salary: "1,000万〜2,000万円" },
  { company: "BETA", title: "DXコンサルタント（経験者・マネージャー候補）", must: "法人営業の経験、後輩育成・チームリーダー・マネジメントの経験", salary: "800万円〜" },
  { company: "プテロン・コンサルティング", title: "IT/DXコンサルタント（全職位）", must: "必須要件の記載なし", salary: "400万〜3,000万円" },
  { company: "電通デジタル", title: "DX戦略コンサルタント", must: "戦略・企画、デジタル技術の活用、PM・PMO、ビジネスとITをつなぐ構想の4項目のうち2つ以上", salary: "500万〜1,500万円" },
];

const sources = [
  { name: "JDSC 募集要項", url: "https://herp.careers/careers/companies/jdsc/jobs/-ii10kR5mEpW" },
  { name: "FPTコンサルティングジャパン 募集要項", url: "https://hrmos.co/pages/fpt-japan/jobs/FCJ-DCGr-C" },
  { name: "JSOL 募集要項", url: "https://hrmos.co/pages/jsol/jobs/25-002000300" },
  { name: "playground 募集要項", url: "https://herp.careers/careers/companies/playground/jobs/RnEWUrKpMhSt" },
  { name: "10pct. 募集要項", url: "https://herp.careers/careers/companies/tenpct/jobs/6i038lPVuSCL" },
  { name: "電通総研 募集要項", url: "https://hrmos.co/pages/dentsusokengroup/jobs/01_02_27" },
  { name: "リヴァンプ 募集要項", url: "https://hrmos.co/pages/revamp/jobs/0000093" },
  { name: "BETA 募集要項", url: "https://hrmos.co/pages/b-inc/jobs/con-01" },
  { name: "プテロン・コンサルティング 募集要項", url: "https://hrmos.co/pages/pteron/jobs/0000011" },
  { name: "電通デジタル 募集要項", url: "https://herp.careers/careers/companies/dentsudigital/jobs/h4-cmrjbgaku00222k0hhx8brf68" },
  { name: "IPA「デジタルスキル標準 ver.2.0」（2026年4月）", url: "https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf" },
  { name: "IPA「DX動向2026」", url: "https://www.ipa.go.jp/digital/chousa/dx-trend/rcu1hd0000017uk8-att/dx-trend-2026.pdf" },
  { name: "厚生労働省「厚生労働省編職業分類の改定について」（令和4年4月14日 職発0414第5号）", url: "https://www.mhlw.go.jp/web/t_doc?dataId=00tc6704&dataType=1&pageNo=3" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2 align-top";

export default function DxConsultantPage() {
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
          { name: "DXコンサルタントとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">DXコンサルタントとは｜仕事内容・必要な経験・年収</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】DXコンサルタントとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>DXコンサルタントとは、企業がデジタル技術を使って事業や業務を変革する取組みを、構想策定から導入・定着まで外部の立場で支援する職種です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・仕事内容：募集要項10件のうち7件がPM・PMOまたはプロジェクトの推進を、6件がシステムやツールの導入・要件定義・実装を業務に挙げています。</li>
              <li>・必要な経験：コンサルティング経験を必須または選択肢の1つとする募集が6件ありました。資格を必須とする募集はありません。</li>
              <li>・年収：想定年収の下限は400万〜1,000万円で、中央値は500万円です。上限の中央値は1,500万円です。</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          このページでは、「DX」と「コンサルタント」を職種名に含む企業10社の公式の募集要項を読み、業務内容・必須要件・想定年収を同じ項目で集計しました。あわせて、IPA（情報処理推進機構）の「デジタルスキル標準 ver.2.0」に示された役割の定義と比較しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          対象は2026年12月27日時点で公開されていた募集から当サイトが選んだ10件であり、DXコンサルタントの求人全体の傾向を示す統計ではありません。1社につき1件を対象としています。
        </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "企業10社の公式の募集要項（当サイト集計）",
            "IPA「デジタルスキル標準 ver.2.0」「DX動向2026」",
            "厚生労働省編職業分類（令和4年改定）",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">DXコンサルタントの定義と職業分類</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「DXコンサルタント」には公的な定義がなく、担当範囲は企業によって異なります。DX（デジタルトランスフォーメーション）そのものの定義は、<Link href="/knowledge/dx/" className="text-blue-600 hover:underline">DXとは</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省編職業分類（令和4年改定）では、「DXコンサルタント」という職業名は例示されていません。近い区分は小分類「010-01 ITコンサルタント」で、経営・業務上の課題を整理し、情報処理・通信技術を活用したシステムの提案などを行う仕事と定義されています。この区分の例示には、システムコンサルタントなどとともに「デジタルビジネスイノベーター」が含まれています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、企業経営の分析や改善方法の提案を主とする「経営コンサルタント」は、別の区分（013-99 その他の経営・金融・保険の専門的職業）に分類されています。DXコンサルタントの募集には、システム導入が中心のものと、業務改革や事業構想が中心のものがあり、募集によっては両方の区分にまたがる仕事を担当します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>ITコンサルタント</strong>：IT戦略の策定やシステム化計画など、ITを使った課題解決を支援します。詳しくは<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>をご覧ください。</li>
            <li><strong>AIコンサルタント</strong>：AIの活用方針の立案から導入までを支援します。詳しくは<Link href="/knowledge/ai-consultant/" className="text-blue-600 hover:underline">AIコンサルタントとは</Link>をご覧ください。</li>
            <li><strong>DXコンサルタント</strong>：技術の種類を限定せず、業務プロセスや事業モデルの変革とシステム導入を組み合わせて支援します。</li>
          </ul>
        </section>

        <section id="dss" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IPAデジタルスキル標準の3つのロール</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「デジタルスキル標準 ver.2.0」（2026年4月）では、DXを推進する人材類型の1つとして「ビジネスアーキテクト」が定義されています。DXの取組みで実現したい目的を定義し、ビジネスモデルとビジネスプロセスを設計して、関係者を調整しながら変革の工程全体をけん引する人材とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この類型は、関与する変革の階層と決定権の違いによって、次の3つのロールに区分されています（ver.2.0でロールが見直されました）。DXコンサルタントの業務は、主にこの類型に重なると当サイトでは考えています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>ロール</th><th className={th}>担うべき責務（要約）</th><th className={th}>決定権・責任の持ち方</th><th className={th}>代表的な知識体系</th></tr>
              </thead>
              <tbody>
                {roleRows.map((r) => (
                  <tr key={r.role}><td className={`${td} whitespace-nowrap`}>{r.role}</td><td className={td}>{r.duty}</td><td className={td}>{r.authority}</td><td className={td}>{r.body}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「デジタルスキル標準 ver.2.0」p.76、78、80〜82、87をもとに当サイトが要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同標準は、ビジネスアナリストについて、取組みの単位や責任の範囲が決まる前の段階から問題の発見や業務分析を担う「社内コンサルタント」的な振る舞いをすると説明しています。また、経営と連携して変革施策の全体構成を立案する階層については、ビジネスアーキテクトのほかに戦略コンサルタントなどが支援する領域であると注記しています（p.84）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集要項と照らし合わせると、構想やロードマップの策定を挙げる募集はビジネスアーキテクトに、要件の整理や導入・受入テストの支援を挙げる募集はビジネスアナリストに近い内容です。たとえばJSOLの募集は、顧客との打ち合わせ、概要設計、協業者への仕様の伝達、受入テストを入社直後の担当業務に挙げています。この対応づけは当サイトの整理であり、IPAが示したものではありません。
          </p>
        </section>

        <section id="work" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕事内容（募集要項10件の集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集要項の業務内容の欄を読み、次の5項目に当てはまる記載がある件数を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>業務</th><th className={`${th} whitespace-nowrap`}>記載件数</th><th className={th}>該当する企業</th></tr>
              </thead>
              <tbody>
                {workRows.map((r) => (
                  <tr key={r.item}><td className={td}>{r.item}</td><td className={`${td} whitespace-nowrap`}>{r.count}</td><td className={td}>{r.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項をもとに当サイトで集計（2026年12月27日確認）。プテロン・コンサルティングの「構想・戦略」は、プロジェクト事例にIT戦略策定が挙げられていることによります。記載がない業務を担当しないという意味ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ「DXコンサルタント」でも、確認した募集要項はおおむね次の4つに分けられます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>構想策定からPMOまで担う型</strong>：FPTコンサルティングジャパンは、DX・IT戦略とロードマップの策定、業務改革、システム化構想、PM・PMO支援を担当業務に挙げています。電通総研は製造業の製品開発プロセスを対象に、グランドデザインの策定と統合プロジェクトマネジメントを担当します。</li>
            <li><strong>製品の導入を通じて変革を進める型</strong>：JSOLはServiceNowを用いたコンサルテーションから導入まで、playgroundは自社サービスの導入・運用支援を担当します。</li>
            <li><strong>現場に入り込んで実装まで担う型</strong>：10pct.は、ホテルの現場調査、データ分析、ツールの設定や小規模な実装、効果検証までを担当業務としています。</li>
            <li><strong>営業・組織運営が中心の型</strong>：BETAは、大手企業へのDXソリューションの提案とチームマネジメントが中心です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            リヴァンプのように、新規開拓などの営業活動はないと明記している募集もあります。応募前に、構想・導入・営業のどこに時間を使う職務かを確認することをおすすめします。
          </p>
        </section>

        <section id="skills" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必須要件に書かれている経験</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            必須要件の記載があった9件を、要件の種類ごとに集計しました。プテロン・コンサルティングの募集には必須要件の欄がありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>要件</th><th className={`${th} whitespace-nowrap`}>記載件数</th><th className={th}>内訳</th></tr>
              </thead>
              <tbody>
                {requirementRows.map((r) => (
                  <tr key={r.item}><td className={td}>{r.item}</td><td className={`${td} whitespace-nowrap`}>{r.count}</td><td className={td}>{r.detail}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項をもとに当サイトで集計（2026年12月27日確認）。「選択肢の1つ」は、複数の条件のうち一部を満たせばよい募集、「条件付き」は経験者のみに課される条件を指します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンサルティング経験を必須とする募集は2件にとどまり、4件はSIerや事業会社での経験と並ぶ選択肢の1つとして扱っています。一方、IT・システムの導入やITプロジェクトの経験は4件が必須としており、システム開発の現場で得た経験を直接求める募集が一定数あります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            確認した10件に、AIの実務経験を必須要件に挙げた募集はありませんでした。歓迎要件では、JDSC、FPTコンサルティングジャパン、10pct.、電通総研、リヴァンプの5件がAIに関わる経験や知見を挙げています。必須要件には、電通総研の製造業での製品開発経験、10pct.のSQLやスクリプトによる業務改善の経験のように、対象業務に合わせた条件が加わる募集があります。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">募集要項に記載された想定年収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            10件すべてに想定年収の記載がありました。下限は400万〜1,000万円で中央値は500万円、上限の記載がある9件では、上限は700万〜3,000万円で中央値は1,500万円です。下限が500万円以下の募集は6件です。上限は、全職位をまとめて募集するプテロン・コンサルティング（3,000万円）や、コンサルティング未経験者からシニアマネージャーまでを対象とするFPTコンサルティングジャパン（2,500万円）で高くなっています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>企業</th><th className={th}>募集職種</th><th className={th}>主な必須要件（要約）</th><th className={`${th} whitespace-nowrap`}>想定年収</th></tr>
              </thead>
              <tbody>
                {jobRows.map((r) => (
                  <tr key={r.company}><td className={td}>{r.company}</td><td className={td}>{r.title}</td><td className={td}>{r.must}</td><td className={`${td} whitespace-nowrap`}>{r.salary}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項（2026年12月27日確認）。中央値は当サイトの算出です。電通デジタルは、求人の概要欄に420万〜1,500万円、詳細欄に500万〜1,500万円と記載されており、本表は詳細欄の金額によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            金額を比べる際は、残業代の扱いも確認が必要です。JSOLは想定時間外勤務手当（30時間相当）を、電通デジタルは月30時間相当の固定残業代を、BETAは月45時間相当の固定残業代を含むと記載しています。FPTコンサルティングジャパンはシニアコンサルタント以下で固定残業手当を含み、プテロン・コンサルティングは下限年収の内訳に固定残業代を記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            DXの支援を行う大手コンサルティングファームの人員規模や拠点は、<Link href="/knowledge/consulting-big4/" className="text-blue-600 hover:underline">コンサルのBIG4とは</Link>で比較しています。
          </p>
        </section>

        <section id="demand" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業側のDX推進人材の状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「DX動向2026」（日本企業1,799社の有効回答）によると、DXに取り組む企業のうち、DXを推進する人材の「量」が「やや不足している」「大幅に不足している」と答えた企業は2025年度に85.5％、「質」が不足していると答えた企業は88.8％でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>調査項目（2025年度）</th><th className={`${th} whitespace-nowrap`}>回答の割合</th></tr>
              </thead>
              <tbody>
                <tr><td className={td}>DX推進人材の「量」が不足している（やや不足＋大幅に不足）</td><td className={td}>85.5％</td></tr>
                <tr><td className={td}>DX推進人材の「質」が不足している（やや不足＋大幅に不足）</td><td className={td}>88.8％</td></tr>
                <tr><td className={td}>DX推進に必要なスキルを把握できていない</td><td className={td}>52.8％</td></tr>
                <tr><td className={td}>DX人材の評価基準がない</td><td className={td}>76.1％</td></tr>
                <tr><td className={td}>DXを推進する人材像を設定し、社内に周知している</td><td className={td}>16.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「DX動向2026」図表4-1（p.54）、図表4-3（p.56）、図表4-5・4-6（p.58）、図表4-8（p.60）。対象はDXに取り組んでいると回答した企業です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同調査は、「量」の不足のうち「大幅に不足している」の割合が2023年度の62.1％から2025年度は50.1％に下がり、不足感はやや解消傾向にあるとしています。ただし、人材像や必要なスキルを定められていない企業が多い状況は続いています。当サイトでは、DXの目的と必要な人材を整理する段階からの支援も、DXコンサルタントの業務に重なると考えています。なお、この調査はコンサルタントの求人数や外部への委託の状況を調べたものではありません。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアからDXコンサルタントを目指す方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            確認した募集要項では、IT・システムの導入経験を必須とする募集が4件あり、SIerでの経験を応募資格に明記した募集もありました。エンジニアは次の順に経験を整理すると、応募の準備を進めやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>上流工程と顧客対応の経験をまとめる</strong>：要件定義、仕様の調整、受入テスト、利用部門への説明などが該当します。必須要件に顧客折衝・提案の経験を挙げた募集は4件ありました。</li>
            <li><strong>業務の変化まで説明できるようにする</strong>：導入したシステムだけでなく、対象業務、関係者、導入後に業務がどう変わったかを示します。デジタルスキル標準のビジネスアナリストの責務（要求の整理、受入基準の設定、利用部門への展開と定着の支援）が、整理の観点として参考になります。</li>
            <li><strong>プロジェクト管理の経験を数字で示す</strong>：PM・PMOの経験は5件が要件に含めており、JDSCは2年以上、FPTコンサルティングジャパンは経験者に3年以上を求めています。担当した規模や人数、期間を記載します。</li>
            <li><strong>応募先の型を選ぶ</strong>：開発経験を生かす場合は製品導入型や現場実装型、要件定義や管理の経験が長い場合は構想策定からPMOまで担う型が候補になります。コンサルティング未経験者を育成前提で検討する募集もあります。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンサルティング業界への転職の進め方は<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからITコンサルへの転職</Link>で、転職エージェントの選び方は<Link href="/compare/consulting-agents/" className="text-blue-600 hover:underline">ITコンサル転職に強いエージェントの選び方</Link>でご説明しています。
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
          <p className="text-xs text-slate-500 mb-2">募集要項は、募集の終了や変更により内容が変わる場合があります。応募前に最新の記載をご確認ください。</p>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            {sources.map((s) => (
              <li key={s.url}>{s.name}：<a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{s.url}</a></li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ITコンサルタントとは", href: "/knowledge/it-consultant/" },
              { name: "AIコンサルタントとは", href: "/knowledge/ai-consultant/" },
              { name: "DXとは", href: "/knowledge/dx/" },
              { name: "エンジニアからITコンサルへの転職", href: "/career/engineer-to-consultant/" },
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
