import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ITアーキテクトのキャリアパス｜ITスキル標準のレベルと試験を公的資料で整理【2026年】";
const DESCRIPTION =
  "ITアーキテクトのキャリアパスを公的資料で整理しました。IPAのITスキル標準が定めるレベル4〜7の達成度指標、システムアーキテクト試験の合格率の推移（令和3〜7年度の平均15.6％、当サイト集計）、2027年度からの試験制度の見直し、賃金統計をご説明します。";
const URL = "/knowledge/it-architect/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "ITアーキテクトの公的な定義" },
  { id: "levels", label: "ITスキル標準のレベル別の到達目安と対応する試験（当サイト整理）" },
  { id: "before", label: "ITアーキテクトに至るまでの道筋" },
  { id: "after", label: "ITアーキテクトから先のキャリア" },
  { id: "exam", label: "システムアーキテクト試験の受験者数・合格率の推移（当サイト集計）" },
  { id: "wage", label: "設計を担う職種の賃金（賃金構造基本統計調査）" },
  { id: "caution", label: "資料をお読みいただく際の注意点" },
  { id: "related", label: "関連する記事" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ITアーキテクトとはどのような職種ですか？",
    a: "経済産業省とIPAが策定した「ITスキル標準V3 2011」では、ITアーキテクトを、ビジネス及びITの課題を分析して情報システム化要件として再構成し、顧客のビジネス戦略を実現するために情報システム全体の品質（整合性、一貫性等）を保ったITアーキテクチャを設計する職種と定義しています。専門分野は、アプリケーションアーキテクチャ・インテグレーションアーキテクチャ・インフラストラクチャアーキテクチャの3つです。厚生労働省編職業分類では、小分類「010-02 ITシステム設計技術者」の例示職業名に「ITアーキテクト」が挙げられています。",
  },
  {
    q: "ITアーキテクトになるまでに何年かかりますか？",
    a: "当サイトで確認した公的資料には、ITアーキテクトになるまでの年数の目安は示されていません。ITスキル標準は、年数ではなく経験と実績で到達度を測る考え方を採っており、例えばレベル4の達成度指標は「ピーク時の要員数10人未満のプロジェクト」で専門分野の領域のITアーキテクチャ設計を技術責任者として2回以上成功裡に遂行した経験と実績としています。年数より、設計の責任者を務めた案件の数と規模で準備状況を確かめることをおすすめします。",
  },
  {
    q: "システムアーキテクト試験に合格すればITアーキテクトと名乗れますか？",
    a: "ITスキル標準の概要編では、高度試験の合格をもって当該レベルの「入り口に立った」と見なすとしています。そのうえで、レベル4は高度試験の結果と「達成度指標」で測定する業績の双方から評価する必要があると明記しています。試験の合格だけでレベル4と認められるわけではなく、設計の実績もあわせて問われます。なお、ITアーキテクトのレベル4の評価には、システムアーキテクト試験のほかITストラテジスト試験を参考にすることも可能とされています。",
  },
  {
    q: "システムアーキテクト試験の合格率はどのくらいですか？",
    a: "IPAの推移表によると、令和7年度春期は受験者3,963人・合格者616人で、合格率は15.5％でした。令和3〜7年度の5回の合計では受験者18,215人・合格者2,833人で、合格率は15.6％です（当サイト集計）。平成21年度以降の16回の合格率は12.5〜16.5％の範囲でした。",
  },
  {
    q: "システムアーキテクト試験はなくなるのですか？",
    a: "IPAは、現行の試験制度を2026年度の試験実施をもって終了し、2027年度から新試験制度に移行する予定と公表しています。新制度では応用情報技術者試験と高度試験を大括り化し、「プロフェッショナルデジタルスキル（システム）試験（仮称）」などを設ける案が示されています。同試験は、デジタル技術を適用するシステムの要件定義・アーキテクチャ設計・開発・運用を主導する知識及び技能を評価するものとされています。内容は検討段階のため、最新の情報はIPAの公式サイトでご確認ください。",
  },
  {
    q: "ITアーキテクトの次のキャリアにはどのようなものがありますか？",
    a: "ITスキル標準の中では、レベル5（企業内のハイエンドプレーヤ）、レベル6（国内のハイエンドプレーヤ）、レベル7（世界で通用するプレーヤ）へ進む道筋が示されています。レベル6以上では、専門分野の領域ではなく情報システム全体のITアーキテクチャ設計が求められます。また、IPAのデジタルスキル標準（DSS-P ver.2.0）には「ビジネスアーキテクト」「データアーキテクト」というロールがあり、経営戦略を事業構造に落とし込む役割や、全社のデータアーキテクチャを設計する役割が定義されています。いずれも公的資料上の役割の定義であり、企業の職位や処遇とは一致しない場合があります。",
  },
];

const defRows = [
  { src: "ITスキル標準V3 2011（経済産業省・IPA）", name: "ITアーキテクト（職種）", body: "ビジネス及びITの課題を分析し、情報システム化要件として再構成する。顧客のビジネス戦略を実現するために、情報システム全体の品質（整合性、一貫性等）を保ったITアーキテクチャを設計する" },
  { src: "厚生労働省編職業分類（第5回改定）", name: "010-02 ITシステム設計技術者", body: "ハードウェア・ソフトウェア・ネットワークなどで構成されるシステムについて、全体の基本構造を企画・設計する。例示職業名にシステムアーキテクト、ソフトウェアアーキテクト、ITアーキテクトなど" },
  { src: "IPA システムアーキテクト試験", name: "対象者像", body: "ITストラテジストによる提案を受けて、情報システムの開発に必要となる要件を定義し、それを実現するためのアーキテクチャを設計し、開発を主導する者" },
  { src: "O*NET（米国労働省、参考）", name: "15-1299.08 Computer Systems Engineers/Architects", body: "複雑なアプリケーション・システム管理・ネットワークの課題に対する解決策を設計・開発し、システム管理と統合の機能を担う。報告された職名の例にIT Architect、Solutions Architect、Systems Architect" },
];

const specRows = [
  { name: "アプリケーションアーキテクチャ", body: "課題を機能要件として再構成し、アプリケーションアーキテクチャ（アプリケーションコンポネント構造、論理データ構造等）を設計する" },
  { name: "インテグレーションアーキテクチャ", body: "全体最適の観点から、異種あるいは複数の情報システム間の統合及び連携要求を分析し、インテグレーションアーキテクチャ（フレームワーク構造及びインタオペラビリティ）を設計する" },
  { name: "インフラストラクチャアーキテクチャ", body: "課題をシステム基盤要件として再構成し、インフラストラクチャアーキテクチャ（システムマネジメント、セキュリティ、ネットワーク、プラットフォーム等）を設計する" },
];

const levelRows = [
  { lv: "レベル7", common: "世界で通用するプレーヤ", resp: "技術責任者として他のITアーキテクトをリードし、情報システム全体のITアーキテクチャ設計を3回以上", size: "ピーク時の要員数500人以上（または50人以上500人未満で複雑性の条件5項目以上）", pro: "業界をリード／技術継承の実績5項目以上", exam: "対応する試験なし（業務経験等で判断）" },
  { lv: "レベル6", common: "国内のハイエンドプレーヤ", resp: "技術責任者として他のITアーキテクトをリードし、情報システム全体のITアーキテクチャ設計を3回以上", size: "50人以上500人未満（または10人以上50人未満で複雑性の条件4項目以上）", pro: "業界に貢献／同4項目以上", exam: "対応する試験なし（業務経験等で判断）" },
  { lv: "レベル5", common: "企業内のハイエンドプレーヤ", resp: "技術責任者としてアーキテクチャ設計チームをリードし、専門分野の領域のITアーキテクチャ設計を3回以上", size: "10人以上50人未満（または10人未満で複雑性の条件4項目以上）", pro: "社内に貢献／同3項目以上", exam: "対応する試験なし（業務経験等で判断）" },
  { lv: "レベル4", common: "独力で業務上の課題の発見と解決をリードする", resp: "技術責任者として、専門分野の領域のITアーキテクチャ設計を2回以上", size: "10人未満", pro: "後進を指導／同1項目以上", exam: "システムアーキテクト試験（ITストラテジスト試験も参考にできる）＋達成度指標" },
  { lv: "レベル3", common: "要求された作業をすべて独力で遂行する", resp: "ITアーキテクトとしての達成度指標は定められていない", size: "－", pro: "－", exam: "応用情報技術者試験" },
  { lv: "レベル2", common: "上位者の指導の下に、要求された作業を担当する", resp: "職種共通（レベル1・2は職種を共通化）", size: "－", pro: "－", exam: "基本情報技術者試験" },
  { lv: "レベル1", common: "情報技術に携わる者に最低限必要な基礎知識を有する", resp: "職種共通", size: "－", pro: "－", exam: "表2には記載なし" },
];

const examRows = [
  { year: "平成21年度秋期", apply: "13,056", take: "8,395", pass: "1,112", rate: "13.2％" },
  { year: "平成24年度秋期", apply: "9,901", take: "6,683", pass: "965", rate: "14.4％" },
  { year: "平成27年度秋期", apply: "8,181", take: "5,274", pass: "697", rate: "13.2％" },
  { year: "平成30年度秋期", apply: "9,105", take: "5,832", pass: "736", rate: "12.6％" },
  { year: "令和元年度秋期", apply: "8,340", take: "5,217", pass: "798", rate: "15.3％" },
  { year: "令和3年度春期", apply: "5,447", take: "3,433", pass: "567", rate: "16.5％" },
  { year: "令和4年度春期", apply: "5,369", take: "3,474", pass: "520", rate: "15.0％" },
  { year: "令和5年度春期", apply: "5,684", take: "3,679", pass: "581", rate: "15.8％" },
  { year: "令和6年度春期", apply: "5,696", take: "3,666", pass: "549", rate: "15.0％" },
  { year: "令和7年度春期", apply: "6,021", take: "3,963", pass: "616", rate: "15.5％" },
];

const sumRows = [
  { term: "平成21〜令和元年度（11回）", take: "68,827", pass: "9,471", rate: "13.8％" },
  { term: "令和3〜7年度（5回）", take: "18,215", pass: "2,833", rate: "15.6％" },
  { term: "参考：ITストラテジスト試験 令和3〜7年度（5回）", take: "24,118", pass: "3,686", rate: "15.3％" },
];

const dssRows = [
  { role: "フロントエンドエンジニア", type: "ソフトウェアエンジニア", level: "特に有用" },
  { role: "バックエンドエンジニア", type: "ソフトウェアエンジニア", level: "特に有用" },
  { role: "クラウドエンジニア/SRE", type: "ソフトウェアエンジニア", level: "有用" },
  { role: "ビジネスアーキテクト（新規事業開発／既存事業の高度化／社内業務の高度化・効率化）", type: "ビジネスアーキテクト", level: "有用（3ロールとも）" },
  { role: "UX/UIデザイナー", type: "デザイナー", level: "有用" },
  { role: "データエンジニア", type: "データサイエンティスト", level: "有用" },
];

const wageRows = [
  { scale: "企業規模計（10人以上）", age: "38.3歳", tenure: "11.9年", monthly: "542.1", bonus: "2,385.2", annual: "889.0万円", workers: "約17.4万人" },
  { scale: "1,000人以上", age: "38.8歳", tenure: "13.1年", monthly: "589.2", bonus: "3,034.0", annual: "1,010.4万円", workers: "約9.7万人" },
  { scale: "100〜999人", age: "39.5歳", tenure: "10.4年", monthly: "560.5", bonus: "1,817.1", annual: "854.3万円", workers: "約4.3万人" },
  { scale: "10〜99人", age: "35.4歳", tenure: "10.2年", monthly: "384.3", bonus: "1,239.8", annual: "585.1万円", workers: "約3.4万人" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function ItArchitectPage() {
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
          { name: "ITアーキテクトのキャリアパス" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ITアーキテクトのキャリアパス｜ITスキル標準のレベルと試験を公的資料で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式資料の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ITアーキテクトのキャリアパスは公的資料でどう示されているか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>経済産業省とIPAの「ITスキル標準V3 2011」は、ITアーキテクトの到達度をレベル4〜7の達成度指標で定めています。レベル1・2は職種共通の段階、レベル3は職種ごとの専門性が形成され始める段階とされ、基本情報技術者試験（レベル2）・応用情報技術者試験（レベル3）が評価の目安になります。レベル4はシステムアーキテクト試験の合格と設計の実績の双方で評価し、レベル5以上は試験ではなく業務の実績で判断する仕組みです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・到達の目安は年数ではなく、技術責任者として担ったITアーキテクチャ設計の回数とプロジェクトの規模です。レベル4は「ピーク時の要員数10人未満」の案件で2回以上、レベル7は「500人以上」などの案件を含めて3回以上とされています</li>
              <li>・レベル4・5は専門分野（アプリケーション／インテグレーション／インフラストラクチャ）の領域の設計、レベル6・7は情報システム全体の設計が求められます</li>
              <li>・システムアーキテクト試験の合格率は、令和3〜7年度の5回の合計で15.6％でした（受験者18,215人・合格者2,833人、IPAの推移表から当サイト集計）</li>
              <li>・IPAは、現行の試験制度を2026年度で終了し、2027年度から新試験制度に移行する予定です。設計を主導する知識・技能は「プロフェッショナルデジタルスキル（システム）試験（仮称）」で評価する案が示されています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          ITアーキテクトという職種名は企業ごとに使われ方が異なり、求人票の記載だけでは求められる水準を判断しにくい面があります。本記事では、ITアーキテクトを公的に定義している資料を読み、そこに至る道筋とその先のキャリアを整理しました。中心にした資料は、IPAが公開している「ITスキル標準V3 2011」の「職種の概要と達成度指標（ITアーキテクト）」と「1部：概要編」です。あわせて、IPAの情報処理技術者試験の推移表とデジタルスキル標準、厚生労働省編職業分類、令和7年賃金構造基本統計調査を確認しています。キャリアの年数の目安は、当サイトで確認した公的資料に記載がないため掲載していません。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["経済産業省・IPA「ITスキル標準V3 2011」職種の概要と達成度指標（ITアーキテクト）・1部 概要編・2部 キャリア編", "IPA「情報処理技術者試験 推移表」（令和7年度）・システムアーキテクト試験の試験区分ページ・試験制度の見直しの検討状況", "IPA「デジタルスキル標準 ver.2.0」・「DSS-Pの各ロールに有用な情報処理技術者試験」", "JILPT「第5回改定 厚生労働省編職業分類」", "厚生労働省「令和7年賃金構造基本統計調査」", "O*NET OnLine（米国労働省）"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITアーキテクトの公的な定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「ITアーキテクト」という語を職種名や例示として使っている公的資料を、当サイトで4つ確認しました。いずれも、課題を分析して要件に置き換え、システム全体の構造を設計するという点で共通しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料</th>
                  <th className={th}>区分</th>
                  <th className={th}>定義の要点</th>
                </tr>
              </thead>
              <tbody>
                {defRows.map((r) => (
                  <tr key={r.src}>
                    <td className={td}>{r.src}</td>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省・IPA「ITスキル標準V3 2011 職種の概要と達成度指標（4）ITアーキテクト」ITA-3、JILPT「第5回改定 厚生労働省編職業分類 職業分類表」010-02、IPA「システムアーキテクト試験」1．対象者像、O*NET OnLine「15-1299.08」（2026年11月30日確認）。要点は当サイトが原文から抜き出したもので、O*NETは米国の職業分類です。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">ITスキル標準が定める3つの専門分野</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITスキル標準では、ITアーキテクトの職種を次の3つの専門分野に区分しています。どの分野も、設計したアーキテクチャが課題に対するソリューションを構成すること、後続の開発・導入が可能であることを確認するところまでが役割に含まれます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>専門分野</th>
                  <th className={th}>設計する対象</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省・IPA「ITスキル標準V3 2011 職種の概要と達成度指標（4）ITアーキテクト」ITA-3（ITアーキテクトの概要）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ資料の「2部：キャリア編」では、ITスキル標準の職種は11、専門分野は全部で35とされています。IT投資の局面「戦略的情報化企画」の中で、ビジネス課題の整理とソリューションの提案を行うのがセールス、ソリューション策定のための助言を行うのがコンサルタント、ソリューションの枠組みを策定するのがITアーキテクトと整理されています。前後の工程を担う職種との分担がわかるため、隣接する職種からの移り方を考える際の手がかりになります。
          </p>
        </section>

        <section id="levels" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITスキル標準のレベル別の到達目安と対応する試験（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITスキル標準は7段階のレベルを設けています。概要編のレベルの定義、ITアーキテクトの達成度指標、情報処理技術者試験との対応関係（表2）は別々のページに記載されているため、当サイトで1つの表にまとめました。ITアーキテクトの達成度指標はレベル4〜7について定められており、3つの専門分野でプロジェクト規模の条件は同じです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>レベル</th>
                  <th className={th}>全職種共通の定義（要約）</th>
                  <th className={th}>ITアーキテクトの責任性</th>
                  <th className={th}>プロジェクト規模の条件</th>
                  <th className={th}>プロフェッショナル貢献</th>
                  <th className={th}>対応する試験</th>
                </tr>
              </thead>
              <tbody>
                {levelRows.map((r) => (
                  <tr key={r.lv}>
                    <td className={`${td} whitespace-nowrap`}>{r.lv}</td>
                    <td className={td}>{r.common}</td>
                    <td className={td}>{r.resp}</td>
                    <td className={td}>{r.size}</td>
                    <td className={td}>{r.pro}</td>
                    <td className={td}>{r.exam}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省・IPA「ITスキル標準V3 2011 1部：概要編」（2018年8月27日改訂）p.32〜36（レベルの定義、表2 情報処理技術者試験との対応関係）、同「職種の概要と達成度指標（4）ITアーキテクト」ITA-4以降（各専門分野のレベル4〜7）。表の整理と要約は当サイトによるものです。「技術継承の実績」は、学会・委員会等プロフェッショナルコミュニティ活動、著書、社外論文掲載、社内論文掲載、社外講師、社内講師、特許出願のうち該当する項目の数です。規模の条件は「いずれかに相当するプロジェクト」で遂行した経験として示されています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            表から読み取れる点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>概要編は、レベル3までとレベル4以上の間には求められる能力に大きな格差があるとしています。レベル1〜3は「チームメンバとして」の経験、レベル4以上は「チームリーダとして成功裡に達成した経験」が求められます</li>
            <li>レベル4・5の設計対象は「アプリケーション領域」などの専門分野の領域ですが、レベル6・7では「情報システム全体」に広がります。専門分野を深めた後、分野をまたいだ全体設計を担う段階に進む構成です（当サイトの読み方）</li>
            <li>レベル4以上のすべてで「後進の育成（メンタリング、コーチング等）」が挙げられており、設計の実績に加えて、技術の継承が評価の対象になっています</li>
            <li>試験で判定できるのはレベル4までで、レベル5以上は業務経験や面談等で各企業が判断するものとされています（概要編 図1-2）</li>
          </ul>
        </section>

        <section id="before" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITアーキテクトに至るまでの道筋</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITスキル標準は、レベル1・2の職種を共通化しており、この段階では専門職種を意識せずに幅広い知識を身につけることが期待されています。概要編は、レベル3から将来担うべき職種ごとの専門性が徐々に形成され始め、得意分野にもとづいてキャリア形成を意識する必要があるとしています。職種や専門分野は、ジョブアサイメントの状況やそれまでの経験を参考に決めるものとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このため、ITアーキテクトに至る道筋は、レベル3までに開発や基盤構築の実務を独力でこなせるようになり、そのうえで設計の技術責任者を務める経験を重ねていく流れとして読むことができます。どの職種から移るかについて、公的資料は特定の経路を定めていません。参考として、表2では、システムアーキテクト試験がITアーキテクトのほか、アプリケーションスペシャリストとソフトウェアデベロップメント（専門分野：応用ソフト）のレベル4にも対応づけられています。業務アプリケーションの開発経験を持つ方にとって、同じ試験で評価される隣接職種があることになります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            担当する工程の観点では、ITアーキテクトの「ソリューションの枠組み策定」「ソリューションアーキテクチャの設計」は、いわゆる上流工程に当たります。共通フレーム2013にもとづく上流工程の範囲と、要件定義の責任の考え方は<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link>でご説明しています。SEとして担う工程ごとの作業は<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link>をご覧ください。
          </p>
        </section>

        <section id="after" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITアーキテクトから先のキャリア</h2>
          <h3 className="font-bold text-slate-800 mb-2">ITスキル標準の中での上位レベル</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITスキル標準の中では、レベル5（社内でテクノロジやメソドロジ、ビジネスを創造し、リードする）、レベル6（社内外で同様の役割を果たし、国内のハイエンドプレーヤとして認められる）、レベル7（市場全体から見ても先進的なサービスの開拓や市場化をリードした経験と実績を有する）へ進む道筋が示されています。レベル5ではアーキテクチャ設計チームを、レベル6・7では他のITアーキテクトをリードする立場が求められます。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">デジタルスキル標準（DSS-P）のロール</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAは、DXを推進する人材の役割を定めた「デジタルスキル標準」を公開しており、2026年4月にver.2.0へ改訂しました。DX推進スキル標準（DSS-P）は6つの類型と17のロールで構成され（当サイト集計）、「ITアーキテクト」という名称のロールはありません。名称にアーキテクトを含むロールは次の2つです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>ビジネスアーキテクト</strong>（類型：ビジネスアーキテクト）：組織や事業を俯瞰する立場から、経営戦略を全体最適の事業構造に落とし込み、これを実現する変革のロードマップを立案し、経営者の投資判断・意思決定を支援する</li>
            <li><strong>データアーキテクト</strong>（類型：データマネジメント）：組織・事業全体のデータ構造や流れ、利活用のあり方を俯瞰し、事業戦略に沿ってデータアーキテクチャを設計・継続的に見直す</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、IPAが整理した「DSS-Pの各ロールに有用な情報処理技術者試験」（DSS ver.1.2にもとづく資料）では、システムアーキテクト試験が次のロールに挙げられています。15ロールのうち8ロールで、ITストラテジスト試験（5ロール）より多く挙げられていました（当サイト集計）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ロール</th>
                  <th className={th}>類型</th>
                  <th className={th}>システムアーキテクト試験の位置づけ</th>
                </tr>
              </thead>
              <tbody>
                {dssRows.map((r) => (
                  <tr key={r.role}>
                    <td className={td}>{r.role}</td>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「DSS-Pの各ロールに有用な情報処理技術者試験_DSSver1.2」（2024年3月29日にIPAサイトに掲載した情報を整理した資料）。ロール数の集計は当サイトによるものです。ver.2.0ではロールの構成が変わっており（データエンジニアはデータマネジメント類型に移動など）、ver.2.0にもとづく同種の資料は2026年11月30日時点でダウンロードページに見当たりませんでした。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ITスキル標準のITアーキテクトが「顧客のビジネス戦略を実現するITアーキテクチャ」を設計するのに対し、DSS-Pのビジネスアーキテクトは事業構造や変革のロードマップそのものを扱います。設計の対象をシステムから事業へ広げる方向と、データアーキテクトのようにデータ領域で全社を見渡す方向が、公的資料から読み取れる発展の例です（当サイトの読み方）。プロジェクト全体を率いる方向は<Link href="/knowledge/project-manager/" className="text-blue-600 hover:underline">プロジェクトマネージャーとは</Link>、経営課題への助言に寄る方向は<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>で扱っています。
          </p>
        </section>

        <section id="exam" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">システムアーキテクト試験の受験者数・合格率の推移（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITスキル標準でレベル4の評価手段とされるシステムアーキテクト試験について、IPAの推移表から現行制度の初年度（平成21年度）以降の値を抜き出しました。紙面の都合で平成年度は3年おきと令和元年度を掲載し、合計の行は全回で算出しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>実施回</th>
                  <th className={`${th} text-right`}>応募者数</th>
                  <th className={`${th} text-right`}>受験者数</th>
                  <th className={`${th} text-right`}>合格者数</th>
                  <th className={`${th} text-right`}>合格率</th>
                </tr>
              </thead>
              <tbody>
                {examRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={`${td} text-right`}>{r.apply}</td>
                    <td className={`${td} text-right`}>{r.take}</td>
                    <td className={`${td} text-right`}>{r.pass}</td>
                    <td className={`${td} text-right`}>{r.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「情報処理技術者試験 推移表」（令和7年度、春期 全国）システムアーキテクト欄。合格率は推移表の値（合格者数÷受験者数）です。システムアーキテクト試験は令和元年度までは秋期、令和3年度からは春期に実施されており、推移表に令和2年度の行はありません。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">期間ごとの合計と合格率（当サイト算出）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>期間</th>
                  <th className={`${th} text-right`}>受験者数の合計</th>
                  <th className={`${th} text-right`}>合格者数の合計</th>
                  <th className={`${th} text-right`}>合格率</th>
                </tr>
              </thead>
              <tbody>
                {sumRows.map((r) => (
                  <tr key={r.term}>
                    <td className={td}>{r.term}</td>
                    <td className={`${td} text-right`}>{r.take}</td>
                    <td className={`${td} text-right`}>{r.pass}</td>
                    <td className={`${td} text-right`}>{r.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上。合格率は期間内の合格者数の合計÷受験者数の合計で当サイトが算出し、小数第2位を四捨五入しています（2026年11月30日、当サイト実施）。ITストラテジスト試験は、ITスキル標準でITアーキテクトのレベル4の評価に参考にできるとされている試験です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            集計から読み取れる点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>平成21年度以降の16回の合格率は12.5〜16.5％の範囲で、16回合計では受験者87,042人・合格者12,304人、合格率14.1％でした（当サイト算出）</li>
            <li>令和7年度の受験者数（3,963人）は、平成21年度（8,395人）より約52.8％少ない一方、令和4年度（3,474人）からは約14.1％増えています（当サイト算出）</li>
            <li>令和3〜7年度の合格率は、システムアーキテクト試験15.6％、ITストラテジスト試験15.3％で、ほぼ同じ水準でした。受験者数はITストラテジスト試験のほうが多く、令和7年度は5,586人です</li>
          </ul>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">2027年度からの試験制度の見直し</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAは、現行の試験制度を2026年度の試験実施をもって終了し、2027年度から新試験制度に移行する予定と公表しています。2026年度のシステムアーキテクト試験はCBT方式により前期に実施され、科目B-1・B-2試験の実施期間は2026年11月11日〜23日、合格発表は2027年2月頃の予定です。新制度の案では、応用情報技術者試験と高度試験を大括り化して「プロフェッショナルデジタルスキル試験（仮称）」とし、「マネジメント領域」「データ・AI領域」「システム領域」の3つの試験区分を設けるとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このうち「プロフェッショナルデジタルスキル（システム）試験（仮称）」は、デジタル技術を適用するシステムの要件定義・アーキテクチャ設計・開発・運用を主導する専門的な知識及び技能を評価する試験とされています。目標とするスキルの分野には、要件定義とシステム全体のアーキテクチャ設計のほか、ネットワーク基盤、フィジカルコンピューティング、アジャイル開発やCI/CDなどの開発・運用プロセスが並んでいます。現行の高度試験と同等の免除制度や、現行試験の合格者向けの経過措置も検討されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            いずれも2026年11月30日時点の検討段階の情報で、変更される可能性があるとIPAは注記しています。受験を予定している方は、IPAの公式サイトで最新の情報をご確認ください。現行のシステムアーキテクト試験が転職でどのように評価されるかは<Link href="/cert/system-architect/" className="text-blue-600 hover:underline">システムアーキテクトは転職に効くか</Link>でご説明しています。
          </p>
        </section>

        <section id="wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">設計を担う職種の賃金（賃金構造基本統計調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査には「ITアーキテクト」という職種区分はありません。厚生労働省の「業種別主な職種早見表」も、ITアーキテクトを特定の職種に当てはめる例を示していません。当サイトでは、システムの設計を担う人が含まれる職種として「システムコンサルタント・設計者」の値を参考に掲載します。同じ職種にはシステムアナリストや情報処理プロジェクトマネージャーなども含まれる点にご注意ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>システムコンサルタント・設計者（企業規模）</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>勤続年数</th>
                  <th className={`${th} text-right`}>きまって支給する現金給与額（千円）</th>
                  <th className={`${th} text-right`}>年間賞与等（千円）</th>
                  <th className={`${th} text-right`}>年収目安（当サイト算出）</th>
                  <th className={`${th} text-right`}>労働者数</th>
                </tr>
              </thead>
              <tbody>
                {wageRows.map((r) => (
                  <tr key={r.scale}>
                    <td className={td}>{r.scale}</td>
                    <td className={`${td} text-right`}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.tenure}</td>
                    <td className={`${td} text-right`}>{r.monthly}</td>
                    <td className={`${td} text-right`}>{r.bonus}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                    <td className={`${td} text-right`}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表「職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」男女計。年収目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出し、千円の位で四捨五入しています。<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SEの仕事内容</Link>と同じ算出方法です。労働者数は表の値（十人単位）から換算した推計値です（2026年11月30日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            企業規模1,000人以上の年収目安は1,010.4万円で、10〜99人（585.1万円）の約1.7倍でした（当サイト算出）。年間賞与等の差が大きく、1,000人以上は3,034.0千円、10〜99人は1,239.8千円です。ITスキル標準のレベル別の賃金を示す公的統計はないため、レベルと年収の対応は掲載していません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            参考として、米国のO*NET OnLineでは、Computer Systems Engineers/Architects（15-1299.08）の賃金欄に、同職種を含む「Computer Occupations, All Other」の2025年の年間賃金の中央値116,580ドルが掲載されています。ITアーキテクトだけの値ではなく、米国の値のため、日本の賃金とは直接比較できません。職種ごとの年収の比較は<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別の年収</Link>をご覧ください。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">資料をお読みいただく際の注意点</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7">
            <li><strong>ITスキル標準は2012年公開の版です</strong>：本記事で参照したITスキル標準V3 2011の職種別資料は2012年3月の版で、概要編は2018年8月に改訂されています。ITアーキテクトの「職種の概要と達成度指標」には、クラウドやアジャイル開発などの用語は含まれていません。IPAは近年、デジタルスキル標準を公開しています</li>
            <li><strong>レベルは人事制度の役職とは異なります</strong>：キャリア編は、ITスキル標準のレベルは人事制度における役職のレベルを表現しているものではないと注記しています。企業ごとの等級や肩書きとは一致しない場合があります</li>
            <li><strong>キャリアの年数は示されていません</strong>：本記事で確認した公的資料には、各レベルに到達するまでの年数の目安はありません。当サイトでも年数の目安は掲載していません</li>
            <li><strong>試験制度は検討段階です</strong>：2027年度からの新試験制度の名称・内容は、2026年11月30日時点の案です</li>
            <li><strong>賃金は職種全体の値です</strong>：システムコンサルタント・設計者には、ITアーキテクト以外の職種も含まれます。値は2025年6月分の賃金と2024年1年間の賞与にもとづきます</li>
          </ol>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する記事</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、ITアーキテクトの定義と到達の道筋を公的資料で確かめることに絞ってご説明しました。目的に応じて、次の記事もご覧ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>システムアーキテクト試験の転職での評価、活きるポジション：<Link href="/cert/system-architect/" className="text-blue-600 hover:underline">システムアーキテクトは転職に効くか</Link></li>
            <li>上流工程の範囲と工数・工期の比率：<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link></li>
            <li>職業分類の11職種と対応するIPA試験：<Link href="/knowledge/it-engineer-types/" className="text-blue-600 hover:underline">ITエンジニアの種類一覧</Link></li>
            <li>SEの定義と工程ごとの作業：<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link></li>
            <li>ITスキル標準でITアーキテクトのレベル4の参考とされる試験：<Link href="/cert/it-strategist/" className="text-blue-600 hover:underline">ITストラテジスト試験</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>経済産業省・IPA「ITスキル標準V3 2011」ダウンロードページ：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/download_v3_2011.html</li>
            <li>経済産業省・IPA「ITスキル標準V3 2011 職種の概要と達成度指標（4）ITアーキテクト」：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024927.pdf</li>
            <li>経済産業省・IPA「ITスキル標準V3 2011 1部：概要編」（2018年8月27日改訂）：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024840.pdf</li>
            <li>経済産業省・IPA「ITスキル標準V3 2011 2部：キャリア編」：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024842.pdf</li>
            <li>IPA「システムアーキテクト試験」：https://www.ipa.go.jp/shiken/kubun/sa.html</li>
            <li>IPA「統計情報（応用情報技術者試験、高度試験、情報処理安全確保支援士試験）」推移表（令和7年度）：https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx</li>
            <li>IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」：https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html</li>
            <li>IPA「情報処理技術者試験及び情報処理安全確保支援士試験の見直しの検討状況について」（2026年4月28日更新）：https://www.ipa.go.jp/shiken/syllabus/henkou/2025/20260331.html</li>
            <li>IPA「情報処理技術者試験・情報処理安全確保支援士試験 出題範囲等の改定案（Ver.1.0）」：https://www.ipa.go.jp/shiken/syllabus/henkou/2025/rcu1hd0000008574-att/shinshiken-hani-kaiteian.pdf</li>
            <li>IPA「デジタルスキル標準 資料ダウンロード」：https://www.ipa.go.jp/jinzai/skill-standard/dss/download.html</li>
            <li>IPA「デジタルスキル標準ver.2.0（分冊版：DX推進スキル標準）」（2026年4月）：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/sep_dss-p.pdf</li>
            <li>IPA「DSS-Pの各ロールに有用な情報処理技術者試験_DSSver1.2」：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/examinations_to_roles.pdf</li>
            <li>JILPT「第5回改定 厚生労働省編職業分類 職業分類表 改定の経緯とその内容」：https://www.jil.go.jp/institute/seika/shokugyo/bunrui/documents/shokugyo05.pdf</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表 職種（小分類）別（産業計）（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</li>
            <li>厚生労働省「業種別主な職種早見表」：https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf</li>
            <li>O*NET OnLine「15-1299.08 Computer Systems Engineers/Architects」（米国労働省）：https://www.onetonline.org/link/summary/15-1299.08</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "システムアーキテクトは転職に効くか", href: "/cert/system-architect/" },
              { name: "上流工程とは｜共通フレームの範囲と工数の比率", href: "/knowledge/upstream/" },
              { name: "ITエンジニアの種類一覧", href: "/knowledge/it-engineer-types/" },
              { name: "SE（システムエンジニア）の仕事内容", href: "/knowledge/se/" },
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
