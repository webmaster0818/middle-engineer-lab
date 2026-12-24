import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AIコンサルタントとは｜仕事内容・必要なスキル・年収を募集要項8件で整理【2026年】";
const DESCRIPTION =
  "AIコンサルタントとは、企業の課題を整理し、AIの活用方針の立案から導入までを支援する職種です。企業8社の募集要項を同じ項目で集計し、仕事内容、必須要件、歓迎される資格、想定年収、エンジニアからの目指し方を説明します。";
const URL = "/knowledge/ai-consultant/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "AIコンサルタントの定義と近い職種との違い" },
  { id: "work", label: "仕事内容（募集要項8件の集計）" },
  { id: "skills", label: "必要なスキルと経験" },
  { id: "salary", label: "募集要項に記載された想定年収" },
  { id: "demand", label: "企業側の人材不足の状況" },
  { id: "career", label: "エンジニアからAIコンサルタントを目指す方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AIコンサルタントとは簡単に言うと何をする仕事ですか？",
    a: "企業の業務や経営の課題を聞き取り、AIをどこにどう使うかを企画し、導入までを支援する仕事です。当サイトが確認した募集要項8件のうち7件が、課題の把握やAI活用の企画・提案を業務に挙げていました。",
  },
  {
    q: "AIコンサルタントの年収はどのくらいですか？",
    a: "当サイトが2026年12月25日に確認した8件では、想定年収の下限は500万〜1,000万円、上限の記載がある6件の上限は940万〜2,500万円でした。募集時の提示額の範囲であり、実際に支払われた年収の平均ではありません。",
  },
  {
    q: "AIコンサルタントに資格は必要ですか？",
    a: "確認した8件に、資格を必須とする募集はありませんでした。歓迎要件では4件が資格に触れており、G検定はそのうち3件に記載がありました。",
  },
  {
    q: "プログラミングができなくてもAIコンサルタントになれますか？",
    a: "募集によって異なります。8件のうち必須要件にPythonの記載があったのは1件で、複数ある条件の1つという扱いでした。一方で、AI関連領域の実務経験を3年以上求め、実装を中心に担当する募集もあります。",
  },
  {
    q: "未経験からAIコンサルタントになれますか？",
    a: "確認した8件はいずれも、何らかの実務経験を必須要件としていました。ただし、AIの業務経験を必須に含めず、IT企業での営業経験またはコンサルティング経験のいずれかがあれば応募できる募集も1件ありました。",
  },
];

const jobRows = [
  { company: "フューチャー", title: "AI・機械学習コンサルタント", must: "ITまたはAIコンサルティング経験3年以上、AI案件の提案からデリバリーまでの経験、顧客折衝の経験など", salary: "メンバー層620万〜1,050万円／リーダー層1,050万〜1,800万円" },
  { company: "電通", title: "AIコンサルタント", must: "3年以上のコンサルティング経験または事業会社での事業変革・事業創造の経験、AIを活用した業務改革プロジェクトの経験など", salary: "1,000万円〜" },
  { company: "三菱総研DCS", title: "AIコンサルタント", must: "IT業界での顧客折衝経験、AIを活用した業務効率化の支援経験", salary: "630万〜940万円" },
  { company: "インキュデータ", title: "AIコンサルタント", must: "ITコンサルティングやSIなどの顧客向けサービス経験5年以上、プロジェクト管理またはリーダー経験3年以上など", salary: "1,000万〜1,600万円" },
  { company: "アビームコンサルティング", title: "コンサルタント（AI変革）", must: "AI関連領域での実務経験3年以上、クラウドを使った設計・開発・構築・運用のいずれかの経験など", salary: "690万〜2,500万円" },
  { company: "AVILEN", title: "AIソリューションコンサルタント（アソシエイト）", must: "IT業界での顧客折衝・提案経験、Python等でのデータ分析経験、機械学習などの技術知識などのうち複数", salary: "500万〜1,200万円" },
  { company: "LayerX", title: "AIコンサルタント（Deployment Strategist）", must: "コンサルティング会社またはそれに類する企業での経験5年以上、大企業のプロジェクト管理経験など", salary: "900万円〜" },
  { company: "ナウキャスト（Finatextグループ）", title: "AI/DXコンサルタント", must: "IT企業での営業経験、またはSIer・コンサルティング会社等でのコンサルティング経験のいずれか", salary: "700万〜1,500万円" },
];

const workRows = [
  { item: "課題の把握、AI活用の企画・提案", count: "7件", note: "アビームコンサルティング以外" },
  { item: "プロジェクトの管理・推進", count: "6件", note: "フューチャー、電通、インキュデータ、AVILEN、LayerX、ナウキャスト" },
  { item: "AIの設計・開発・実装への参加", count: "4件", note: "フューチャー、三菱総研DCS、アビームコンサルティング、LayerX" },
];

const requirementRows = [
  { item: "コンサルティング、または顧客折衝・提案などの経験", must: "7件（うち選択肢の1つが2件）", detail: "アビームコンサルティングは、コンサルティング経験を歓迎要件に記載" },
  { item: "AI・機械学習・データ分析に関わる業務の経験", must: "7件（うち選択肢の1つが2件）", detail: "ナウキャストは、AIのプロジェクト経験を歓迎要件に記載" },
  { item: "経験年数の指定", must: "5件", detail: "3年以上が3件、5年以上が2件（主な条件の年数）" },
  { item: "プロジェクト管理・チームリーダーの経験", must: "2件", detail: "インキュデータ、LayerX。電通は、AIを活用した業務改革プロジェクトの計画・実行・評価の経験を記載" },
  { item: "Pythonの使用経験", must: "1件（選択肢の1つ）", detail: "AVILEN。歓迎要件では3件に記載" },
  { item: "資格", must: "0件", detail: "歓迎要件では4件に記載。G検定はそのうち3件" },
];

const dssRows = [
  { skill: "要求の分析とマネジメント", architect: "b", analyst: "a" },
  { skill: "データ・AI活用戦略設計", architect: "b", analyst: "b" },
  { skill: "データ・AI活用業務の設計・事業実装・運用", architect: "c", analyst: "c" },
  { skill: "AI実装・運用", architect: "d", analyst: "d" },
  { skill: "機械学習・深層学習", architect: "d", analyst: "d" },
];

const sources = [
  { name: "フューチャー 募集要項", url: "https://open.talentio.com/r/1/c/future/pages/50264" },
  { name: "電通 募集要項", url: "https://hrmos.co/pages/dentsu/jobs/5DX_00003" },
  { name: "三菱総研DCS 募集要項", url: "https://hrmos.co/pages/dcscareer/jobs/2062812216528502990" },
  { name: "インキュデータ 募集要項", url: "https://hrmos.co/pages/incudata/jobs/008003" },
  { name: "アビームコンサルティング 募集要項", url: "https://hrmos.co/pages/abeamconsulting/jobs/2054842977887649958" },
  { name: "AVILEN 募集要項", url: "https://hrmos.co/pages/avilen/jobs/1689179272041807926" },
  { name: "LayerX 募集要項", url: "https://open.talentio.com/r/1/c/layerx/pages/119999" },
  { name: "Finatextホールディングス（ナウキャスト） 募集要項", url: "https://herp.careers/v1/finatexthd/8rV60xzwGH9C" },
  { name: "IPA「デジタルスキル標準ver.2.0」", url: "https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf" },
  { name: "IPA「DX動向2026」", url: "https://www.ipa.go.jp/digital/chousa/dx-trend/rcu1hd0000017uk8-att/dx-trend-2026.pdf" },
  { name: "厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2 align-top";

export default function AiConsultantPage() {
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
          { name: "AIコンサルタントとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AIコンサルタントとは｜仕事内容・必要なスキル・年収</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AIコンサルタントとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AIコンサルタントとは、企業の業務や経営の課題を整理し、AIの活用方針の立案から導入までを支援する職種です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・仕事内容：募集要項8件のうち7件が、課題の把握やAI活用の企画・提案を業務に挙げています。</li>
              <li>・必要な経験：8件のうち7件が、コンサルティングや顧客折衝・提案などの経験を必須要件に含めています。資格を必須とする募集はありません。</li>
              <li>・年収：想定年収の下限は500万〜1,000万円で、中央値は695万円です。</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          このページでは、AIコンサルタントなどの名称で募集している企業8社の公式の募集要項を読み、業務・必須要件・歓迎要件・想定年収を同じ項目で集計しました。件数と金額は、いずれも2026年12月25日時点の記載にもとづきます。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          対象は当サイトが選んだ8件であり、AIコンサルタントの求人全体の傾向を示す統計ではありません。
        </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "企業8社の公式の募集要項（当サイト集計）",
            "IPA「デジタルスキル標準ver.2.0」「DX動向2026」",
            "厚生労働省「令和7年賃金構造基本統計調査」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">AIコンサルタントの定義と近い職種との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIコンサルタントの担当範囲は、企業によって異なります。IPA（情報処理推進機構）が人材の役割とスキルを示した「デジタルスキル標準ver.2.0」にも、「AIコンサルタント」という名称の役割はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">近い職種との違いは、主に扱う範囲にあります。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>ITコンサルタント</strong>：AIに限らず、IT全般を使った事業や業務の改革を支援します。詳しくは<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>をご覧ください。</li>
            <li><strong>AIエンジニア</strong>：AIモデルの開発や、AIを組み込んだシステムの実装・運用を担います。詳しくは<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>をご覧ください。</li>
            <li><strong>AIコンサルタント</strong>：AIを使う目的と対象業務を決め、導入の計画と推進を支援します。実装まで担当する募集もあります。</li>
          </ul>
        </section>

        <section id="work" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕事内容（募集要項8件の集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集要項の業務内容の欄を読み、次の3項目に当てはまる記載がある件数を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm border border-slate-200">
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
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項をもとに当サイトで集計（2026年12月25日確認）。記載がない業務を担当しないという意味ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ職種名でも、重点は募集ごとに異なります。確認した募集要項は、おおむね次の3つに分けられます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>企画・推進が中心</strong>：電通は、経営層や事業責任者との対話から戦略と実行計画を策定し、運用までを支援するとしています。インキュデータは、実装を担う技術チームを率いる役割です。</li>
            <li><strong>実装が中心</strong>：アビームコンサルティングは、AIエージェントの設計・実装や、社内文書などを検索して回答に使う仕組み（RAG）の構築をプロジェクト例に挙げています。</li>
            <li><strong>自社製品の導入が中心</strong>：LayerXは、自社の生成AIプラットフォームを使い、エンジニアと組んで顧客に合うAIエージェントを設計・構築します。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            AVILENのように、提案のための営業活動やウェビナーの実施を業務に含む募集もあります。応募前に、企画・実装・営業のどこに時間を使う職務かを確認することをおすすめします。
          </p>
        </section>

        <section id="skills" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必要なスキルと経験</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            必須要件では、AIの知識だけでなく、顧客と話し合いながら仕事を進めた経験が重視されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>要件</th><th className={th}>必須要件に記載</th><th className={th}>補足</th></tr>
              </thead>
              <tbody>
                {requirementRows.map((r) => (
                  <tr key={r.item}><td className={td}>{r.item}</td><td className={td}>{r.must}</td><td className={td}>{r.detail}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項をもとに当サイトで集計（2026年12月25日確認）。「選択肢の1つ」は、複数の条件のうち一部を満たせばよい募集を指します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            生成AI、大規模言語モデル（LLM）、AIエージェントなどの語は、4件の応募要件に記載がありました。フューチャーとインキュデータは歓迎要件、電通は必須要件、アビームコンサルティングは必須要件の具体例などに挙げています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-3">IPAのデジタルスキル標準との比較</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            デジタルスキル標準で仕事の内容が近い役割は、変革の計画を立てる「ビジネスアーキテクト」と、業務の分析や要求の整理を担う「ビジネスアナリスト」だと当サイトでは考えています。両者に求められるスキルの重要度を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>スキル項目</th><th className={th}>ビジネスアーキテクト</th><th className={th}>ビジネスアナリスト</th></tr>
              </thead>
              <tbody>
                {dssRows.map((r) => (
                  <tr key={r.skill}><td className={td}>{r.skill}</td><td className={td}>{r.architect}</td><td className={td}>{r.analyst}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「デジタルスキル標準ver.2.0」p.80・81から抜粋。a＝高い実践力と専門性が必要、b＝一定の実践力と専門性が必要、c＝説明可能なレベルで理解が必要、d＝位置づけや関連性の理解が必要。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つの役割では、AIの実装よりも、活用の戦略や要求の整理に高い水準が求められています。一方、募集要項には実装経験を求めるものもあるため、企業のAIコンサルタントには、この標準より広い範囲の技術力が求められる場合があります。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">募集要項に記載された想定年収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            8件の想定年収の下限は500万〜1,000万円で、中央値は695万円でした。上限の記載がある6件では、上限は940万〜2,500万円、中央値は1,550万円です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>企業</th><th className={th}>募集職種</th><th className={th}>主な必須要件（要約）</th><th className={th}>想定年収</th></tr>
              </thead>
              <tbody>
                {jobRows.map((r) => (
                  <tr key={r.company}><td className={td}>{r.company}</td><td className={td}>{r.title}</td><td className={td}>{r.must}</td><td className={td}>{r.salary}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項（2026年12月25日確認）。電通は「モデル年収」の記載です。ナウキャストは、入社時の想定年収であり上限の年収ではないと記載しています。中央値は当サイトの算出で、フューチャーは2つの層を合わせて下限620万円・上限1,800万円としました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            金額を比べる際は、残業代の扱いも確認が必要です。AVILENは月30時間分の見込み残業代、ナウキャストは月40時間分の固定残業を含むと記載しています。フューチャーは裁量労働制で、時間外労働50時間相当額の手当があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公的統計でAIコンサルタントだけの年収を確認することはできません。厚生労働省の令和7年賃金構造基本統計調査の職種別の表には「AIコンサルタント」の区分がなく、近い区分は「システムコンサルタント・設計者」です。この区分の年収目安は約889万円（当サイト算出）ですが、システムの設計者も含みます。
          </p>
        </section>

        <section id="demand" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業側の人材不足の状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「DX動向2026」では、AIの導入・運用上の課題として「専門人材が不足している」を挙げた企業が50.1％で最も多くなりました。「生成AIの効果やリスクに関する理解が不足している」が45.8％、「適切な利用を管理するためのルールや基準の作成が難しい」が39.7％で続きます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            社内のAI人材についても、種類別に不足の状況が示されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={th}>人材の種類</th><th className={th}>「不足している」の割合</th></tr>
              </thead>
              <tbody>
                <tr><td className={td}>現場の知見と基礎的AI知識を持ち、自社へのAI導入を推進できる従業員</td><td className={td}>69.6％</td></tr>
                <tr><td className={td}>AIを活用した製品・サービスを企画できるAI事業企画</td><td className={td}>58.1％</td></tr>
                <tr><td className={td}>AIを活用したソフトウェアやシステムを実装できるAI開発者</td><td className={td}>49.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「DX動向2026」図表3-16（p.37）、図表4-12（p.63、2025年度の値）から抜粋。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この3種類では、実装を担う人材より、導入を進める人材の不足を挙げる企業が多くなっています。課題の整理や推進というAIコンサルタントの業務は、この不足と重なります。ただし、この調査はコンサルタントの求人数や採用意向を調べたものではありません。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアからAIコンサルタントを目指す方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集要項の要件から逆算すると、エンジニアは次の順に経験を整理すると準備を進めやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>顧客や利用部門と調整した経験をまとめる</strong>：要件定義、仕様の調整、提案、進捗の報告などが該当します。</li>
            <li><strong>AIを業務に使った実績を作る</strong>：対象業務、使った技術、担当した役割、導入後の変化を説明できるようにします。現職の業務改善も材料になります。</li>
            <li><strong>応募先の型を選ぶ</strong>：開発経験を生かす場合は実装に関わる募集、要件定義や管理の経験が長い場合は企画・推進が中心の募集が候補になります。</li>
            <li><strong>必要に応じて資格で知識を補う</strong>：<Link href="/cert/g-kentei/" className="text-blue-600 hover:underline">G検定</Link>は、電通、アビームコンサルティング、AVILENの3件が歓迎する資格に挙げています。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            資格は歓迎要件にとどまるため、職務経歴書では実務の内容を優先して記載します。コンサルティング業界への転職の進め方は、<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからITコンサルへの転職</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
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
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "エンジニアからITコンサルへの転職", href: "/career/engineer-to-consultant/" },
              { name: "ケース面接の対策", href: "/knowledge/case-interview/" },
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
