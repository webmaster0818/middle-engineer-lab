import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "データエンジニアのキャリアパス｜IPAのロール定義と前後の職種【2026年】";
const DESCRIPTION =
  "データエンジニアのキャリアパスを公式資料で整理しました。IPAのデジタルスキル標準ver.2.0ではデータマネジメント類型のロールで、データアーキテクトなどと連携します。協会のスキル180項目、職業分類での位置、関連資格の受験料と試験時間もまとめています。";
const URL = "/knowledge/data-engineer/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "データエンジニアの定義（デジタルスキル標準ver.2.0）" },
  { id: "dm-roles", label: "データマネジメント類型の3つのロール" },
  { id: "skills", label: "データエンジニアリングのスキル180項目（協会ver.6）" },
  { id: "career-path", label: "キャリアパスの整理：どこから来て、どこへ進むか" },
  { id: "classification", label: "職業分類での位置づけ" },
  { id: "survey", label: "開発者調査に見るデータエンジニア" },
  { id: "certs", label: "関連する資格の公式情報" },
  { id: "related", label: "データ職種の関連記事" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "データエンジニアとは、どのような仕事ですか？",
    a: "IPAと経済産業省の「デジタルスキル標準」ver.2.0では、データエンジニアを「データの現状を把握し、収集・統合・加工・提供などの各プロセスにおけるデータ整備、前処理の実施、データパイプラインの設計・実装を通じて、組織全体の継続的なデータ利活用を支える役割」と定義しています。分析そのものよりも、分析やAIに使えるデータを、適切な品質とタイミングで届ける仕組みを作る仕事です。",
  },
  {
    q: "データエンジニアは、データサイエンティストの一種ですか？",
    a: "デジタルスキル標準ver.1.2（2024年）では、データエンジニアは「データサイエンティスト」類型の中のロールでした。2026年4月16日公開のver.2.0では、新設された「データマネジメント」類型に移り、データスチュワード・データアーキテクトと同じ類型に整理されています。データサイエンティスト協会のスキル定義でも、データエンジニアリングはデータサイエンス・価値創造と並ぶ専門のスキルセットの1つです。現在の公的な整理では、分析を担う職種とは別の役割として扱われています。",
  },
  {
    q: "どの職種からデータエンジニアを目指しやすいですか？",
    a: "デジタルスキル標準ver.2.0は、データエンジニアには特にITスキルが求められるとしています。また、ソフトウェアエンジニア類型とは「データ収集・統合・提供・監視の仕組みと既存システムの連携・接続の設計」で、データサイエンティスト類型とは「分析・AI活用に必要なデータ品質、メタデータ、アクセス権限、提供方式の設計」で連携するとしています。当サイトでは、この記述から、バックエンドエンジニア、クラウドエンジニア・SRE、データベースエンジニア、データアナリストなどが、業務の重なりが大きい職種と整理しています。ただし、これは標準の記述から当サイトが整理したもので、標準がキャリアの順序を定めているわけではありません。",
  },
  {
    q: "データエンジニアの次のキャリアには、どのようなものがありますか？",
    a: "同じデータマネジメント類型のデータアーキテクトは、データエンジニアと同じく「データエンジニアリング（設計・収集・統合・提供）」のスキルが他のロールより強く求められ、加えて「データマネジメントの仕組みの設計と改善」が求められるロールです。当サイトでは、データ基盤の実装から全社のデータ構造の設計へ範囲を広げる方向の1つと整理しています。事業部門の業務知識を深める場合はデータスチュワード、分析や機械学習の実装に寄る場合はデータサイエンティスト類型のロールも選択肢です。",
  },
  {
    q: "データエンジニアに役立つ資格はありますか？",
    a: "IPAの「各ロールに有用な情報処理技術者試験」（2024年3月の掲載情報を整理した資料、ver.1.2の区分）では、データエンジニアに有用な試験としてシステムアーキテクト試験、データベーススペシャリスト試験、応用情報技術者試験が挙げられています。クラウドの資格では、Google Cloud Professional Data Engineer（200米ドル・2時間）、AWS Certified Data Engineer – Associate（150米ドルまたは20,000円・130分）、Databricks Certified Data Engineer Associate（200米ドル・90分）などがあります。いずれも2026年11月29日に公式サイトで確認した値で、税は別途かかる場合があります。",
  },
  {
    q: "データエンジニアの年収は、公的統計で分かりますか？",
    a: "厚生労働省編職業分類（第5回改定）では、データエンジニアは小分類「010-99 その他の情報処理・通信技術者（ソフトウェア開発を除く）」の例示職業名の1つで、データエンジニアだけの分類項目はありません。このため、データエンジニアに限った年収を公的統計から示すことはできず、本記事では年収を掲載していません。民間の調査や求人票の年収は、対象や集計方法が異なる点にご注意ください。",
  },
];

const definitionRows = [
  {
    ver: "ver.1.2（2024年）",
    type: "データサイエンティスト",
    def: "効果的なデータ分析環境の設計・実装・運用を通じて、顧客価値を拡大する業務変革やビジネス創出を実現する",
  },
  {
    ver: "ver.2.0（2026年4月16日公開）",
    type: "データマネジメント（新設）",
    def: "データの現状を把握し、収集・統合・加工・提供などの各プロセスにおけるデータ整備、前処理の実施、データパイプラインの設計・実装を通じて、組織全体の継続的なデータ利活用を支える役割を担う",
  },
];

const dmRoleRows = [
  {
    role: "データスチュワード",
    duty: "事業ドメイン知識に基づき、データの品質・信頼性・安全性の確保に向けた運用を担い、事業部門・現場組織でのデータマネジメントの浸透・定着とデータ利活用の促進を担う",
    skills: "データ関連法令などの理解やルール整備と遵守の推進／データマネジメントの定着とデータ活用の推進／データの品質・安全性向上",
    base: "事業ドメインスキル",
  },
  {
    role: "データエンジニア",
    duty: "データ整備、前処理、データパイプラインの設計・実装を通じて、組織全体の継続的なデータ利活用を支える",
    skills: "データ関連法令などの理解やルール整備と遵守の推進／データの品質・安全性向上／データエンジニアリング（設計・収集・統合・提供）",
    base: "ITスキル",
  },
  {
    role: "データアーキテクト",
    duty: "組織・事業全体のデータ構造や流れを俯瞰し、データライフサイクル全般を見据えたデータアーキテクチャを設計・見直しし、全社横断的なデータ利活用とガバナンスの両立を実現する",
    skills: "データ関連法令などの理解やルール整備と遵守の推進／データエンジニアリング（設計・収集・統合・提供）／データマネジメントの仕組みの設計と改善",
    base: "事業ドメインスキルとITスキルの両方の理解",
  },
];

const deSkillRows = [
  { group: "AIエンジニアリング", sub: "生成AI", v5: "13", v6: "10" },
  { group: "AIエンジニアリング", sub: "AIシステム運用", v5: "11", v6: "12" },
  { group: "データエンジニアリング", sub: "データ収集", v5: "19", v6: "19" },
  { group: "データエンジニアリング", sub: "データ構造", v5: "11", v6: "11" },
  { group: "データエンジニアリング", sub: "データ蓄積", v5: "16", v6: "19" },
  { group: "データエンジニアリング", sub: "データ加工", v5: "15", v6: "9" },
  { group: "データエンジニアリング", sub: "データ共有", v5: "15", v6: "16" },
  { group: "データエンジニアリング", sub: "環境構築", v5: "33", v6: "35" },
  { group: "ITエンジニアリング", sub: "プログラミング", v5: "29", v6: "29" },
  { group: "ITエンジニアリング", sub: "ITセキュリティ", v5: "20", v6: "20" },
];

const careerRows = [
  {
    dir: "入口",
    from: "バックエンドエンジニア／クラウドエンジニア・SRE（ソフトウェアエンジニア類型）",
    basis: "類型間の連携の例として「データ収集・統合・提供・監視の仕組みと既存システムの連携・接続の設計」が示されています（p.20）。データエンジニアには特にITスキルが求められるとされています（p.41）",
  },
  {
    dir: "入口",
    from: "データベースエンジニア",
    basis: "データエンジニアに求めるスキルに「データ基盤の設計・実装・運用」があります（p.39）。IPAの試験とロールの対応表では、データエンジニアに有用な試験にデータベーススペシャリスト試験が含まれています（ver.1.2の区分）",
  },
  {
    dir: "入口",
    from: "データアナリスト／データサイエンスプロフェッショナル（データサイエンティスト類型）",
    basis: "類型間の連携の例として「分析・AI活用に必要なデータ品質、メタデータ、アクセス権限、提供方式の設計」が示されています（p.20）",
  },
  {
    dir: "出口",
    from: "データアーキテクト（同じデータマネジメント類型）",
    basis: "データエンジニアリングのスキルが他のロールより強く求められる点はデータエンジニアと共通で、加えて「データマネジメントの仕組みの設計と改善」が求められます（p.37）。データエンジニアはデータアーキテクトが定める設計に基づいて実装する、とされています（p.39）",
  },
  {
    dir: "出口",
    from: "データスチュワード（同じデータマネジメント類型）",
    basis: "データエンジニアはデータスチュワードと連携してパイプラインやメタデータを整備するとされています（p.39）。データスチュワードには事業ドメインスキルが特に求められます（p.41）",
  },
  {
    dir: "出口",
    from: "データサイエンティスト類型のロール・AIの実装",
    basis: "ver.1.2は、得意領域を中核として徐々に複数のロールを担えるようになることを望ましいとしていました（ver.1.2 p.123）。データサイエンティスト協会のver.6は、データサイエンスとデータエンジニアリングの境界をまたぐAI実装スキルを「融合スキル」として独立させています",
  },
];

const surveyRows = [
  { type: "Data engineer（データエンジニア）", share: "747人（1.7％）", exp: "12.1年（n=447）" },
  { type: "Data scientist（データサイエンティスト）", share: "532人（1.2％）", exp: "11.5年（n=309）" },
  { type: "Data or business analyst（データ・ビジネスアナリスト）", share: "388人（0.9％）", exp: "13.2年（n=199）" },
  { type: "Database administrator or engineer（データベース管理者・エンジニア）", share: "177人（0.4％）", exp: "18.3年（n=103）" },
  { type: "Developer, back-end（バックエンド開発者）", share: "6,266人（14.2％）", exp: "12.7年（n=3,545）" },
  { type: "Cloud infrastructure engineer（クラウドインフラエンジニア）", share: "443人（1.0％）", exp: "13.1年（n=254）" },
  { type: "AI/ML engineer（AI/MLエンジニア）", share: "615人（1.4％）", exp: "11.2年（n=320）" },
];

const certRows = [
  {
    name: "データベーススペシャリスト試験（IPA・国家試験）",
    fee: "7,500円（消費税込み）",
    time: "科目A-1 50分・A-2 40分・B-1 90分・B-2 120分",
    note: "2026年度は後期にCBT方式で実施（申込受付 2027年2月3日〜2月27日。IPAが2026年12月14日に受付開始日を1月27日から変更）。現行の試験制度は2026年度で終了し、2027年度から新試験制度に移行する予定",
  },
  {
    name: "Google Cloud Professional Data Engineer",
    fee: "200米ドル（該当する場合は税別途）",
    time: "2時間（40〜50問）",
    note: "英語・日本語で受験可能。推奨経験は業界経験3年以上（うちGoogle Cloudでの設計・管理1年以上）。有効期間2年",
  },
  {
    name: "AWS Certified Data Engineer – Associate（DEA-C01）",
    fee: "150米ドル（日本円では20,000円。税が別途かかる場合あり）",
    time: "130分（65問）",
    note: "円の価格はAWSの試験価格表（1回の受験あたり）による",
  },
  {
    name: "Databricks Certified Data Engineer Associate",
    fee: "200米ドル",
    time: "90分（採点対象45問）",
    note: "日本語で受験可能。前提資格なし。有効期間2年で、再認定には最新版の再受験が必要",
  },
  {
    name: "SnowPro Advanced: Data Engineer（DEA-C02）",
    fee: "375米ドル（1回の受験あたり）",
    time: "公式ページで確認できず",
    note: "公式ページでは、本番環境でのデータエンジニアとしての実務経験2年以上の人を対象としています",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function DataEngineerPage() {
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
          { name: "データエンジニアのキャリアパス" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          データエンジニアのキャリアパス｜IPAのロール定義と前後の職種
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】データエンジニアのキャリアパス</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>データエンジニアは、分析やAIに使えるデータを整え、届ける仕組みを作る職種です。IPAのデジタルスキル標準ver.2.0では「データマネジメント」類型のロールとされ、ソフトウェアエンジニアやデータサイエンティストと連携し、同じ類型のデータアーキテクト・データスチュワードと役割を分担します。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・定義：「データ整備、前処理の実施、データパイプラインの設計・実装を通じて、組織全体の継続的なデータ利活用を支える役割」（デジタルスキル標準ver.2.0）</li>
              <li>・位置づけの変化：ver.1.2では「データサイエンティスト」類型のロールでしたが、2026年4月のver.2.0で新設の「データマネジメント」類型に移りました</li>
              <li>・入口として業務が重なる職種：バックエンドエンジニア、クラウドエンジニア・SRE、データベースエンジニア、データアナリスト（標準の連携の記述から当サイトが整理）</li>
              <li>・進む先の例：データアーキテクト（全社のデータ構造の設計）、データスチュワード（事業部門のデータ運用）、AIの実装に関わるロール（同上）</li>
              <li>・スキルの量：データサイエンティスト協会のスキルチェックリストver.6では、データエンジニアリングは845項目中180項目です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「データエンジニア」は求人でよく見かける職種名ですが、仕事の範囲は企業によって異なります。本記事では、IPA（独立行政法人情報処理推進機構）と経済産業省の「デジタルスキル標準」、一般社団法人データサイエンティスト協会のスキル定義、労働政策研究・研修機構（JILPT）の厚生労働省編職業分類を当サイトで確認し、データエンジニアの定義と、前後につながる職種を整理しました。開発者調査の数値と、関連資格の受験料・試験時間もあわせてご紹介します。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["IPA「デジタルスキル標準ver.2.0（分冊版：データマネジメント編）」「デジタルスキル標準ver.1.2」「各ロールに有用な情報処理技術者試験」", "データサイエンティスト協会 スキル定義委員会資料（2025年11月25日）", "JILPT「第5回改定 厚生労働省編職業分類」", "Stack Overflow Developer Survey 2025", "各試験の公式サイト"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">データエンジニアの定義（デジタルスキル標準ver.2.0）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            デジタルスキル標準（DSS）は、すべてのビジネスパーソン向けの「DXリテラシー標準」と、DXを推進する人材向けの「DX推進スキル標準（DSS-P）」で構成されています。DSS-Pは2026年4月16日公開のver.2.0で類型が5つから6つになり、データエンジニアの所属する類型と定義が変わりました。IPAのダウンロードページには、2026年10月30日に「データエンジニアの説明文」を含む誤記修正を行った旨が記載されており、本記事は修正後の版で確認しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>版</th>
                  <th className={th}>所属する類型</th>
                  <th className={th}>データエンジニアの責務（標準の記載）</th>
                </tr>
              </thead>
              <tbody>
                {definitionRows.map((r) => (
                  <tr key={r.ver}>
                    <td className={td}>{r.ver}</td>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.def}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「デジタルスキル標準ver.1.2」ロール一覧、「デジタルスキル標準ver.2.0（分冊版：DX推進スキル標準 d データマネジメント編）」p.21（ロール一覧）。表は当サイトが2つの版を並べたものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            ver.2.0の改訂趣旨には、AI活用が進むなかで「更なるAI・データ活用を推進するデータ整備やその仕組み化、企業内の推進を担うデータマネジメントのロール及びスキルを追加する」と記載されています（p.4）。ver.1.2のデータエンジニアは「データ分析環境」を作る役割とされていましたが、ver.2.0では、組織全体のデータ利活用を継続的に支える役割として、範囲が広く書かれています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ver.2.0で示されているデータエンジニアの主な業務は、次のとおりです（p.39）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>多様な入手元（業務プロセス、システム等）や種類（構造化・非構造化等）のデータの現状を把握し、利活用できる状態にするための統合・加工や前処理を行う</li>
            <li>適切な品質やタイミングでデータを提供・活用するためのパイプラインの設計・実装を行う</li>
            <li>データスチュワードと連携し、データのパイプラインやメタデータを整備・改善し、事業・業務プロセスとデータ活用の仕組みを接続する</li>
            <li>データアーキテクトが定める設計に基づき、事業部門の要件を満たすデータプロダクトの提供の仕組みを実装する</li>
          </ul>
          <p className="text-xs text-slate-500">出典：同 分冊版 p.39「データマネジメントのロール｜担うべき責務・主な業務・スキル（2/3）」。4点目は原文の趣旨を当サイトで要約しています。</p>
        </section>

        <section id="dm-roles" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データマネジメント類型の3つのロール</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ver.2.0の「データマネジメント」類型は、「データの安全性・信頼性の確保と継続的な流通の仕組みの設計・実装・運用を行い、組織全体の人材を巻き込んだデータの利活用、データによる価値創出を促進する役割」と定義されています（p.34）。この類型は3つのロールに分けられており、データエンジニアは「データを様々な目的・業務に活用できるようにするための整備を担うロール」とされています（p.36）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ロール</th>
                  <th className={th}>担う役割（要約）</th>
                  <th className={th}>他のロールより強く求められるスキル</th>
                  <th className={th}>特に求められる素地</th>
                </tr>
              </thead>
              <tbody>
                {dmRoleRows.map((r) => (
                  <tr key={r.role}>
                    <td className={`${td} font-bold`}>{r.role}</td>
                    <td className={td}>{r.duty}</td>
                    <td className={td}>{r.skills}</td>
                    <td className={td}>{r.base}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同 分冊版 p.37「データマネジメントのロール｜スキルマッピングの考え方」、p.41「補足資料｜各ロールに求められるスキル」。役割の欄は当サイトが要約し、表の構成は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            3つのロールに共通して強く求められるのは「データ関連法令などの理解やルール整備と遵守の推進」です。データエンジニアのスキル表では、この項目と「データの品質・安全性向上」「データエンジニアリング（設計・収集・統合・提供）」の3項目が、最も高い重要度「a（高い実践力と専門性が必要）」とされています（p.39）。パイプラインを作る技術だけでなく、個人情報などの法令やデータ品質への配慮も、データエンジニアの中心的な仕事として位置づけられている点が特徴です。
          </p>
        </section>

        <section id="skills" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データエンジニアリングのスキル180項目（協会ver.6）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データサイエンティスト協会は、データエンジニアリングを「データサイエンスを意味のある形に使えるようにし、実装、運用できるようにする力」と説明しています。2025年12月4日に公開したスキルチェックリストver.6では、全845項目のうちデータエンジニアリングが180項目（レベル別に★58・★★81・★★★41、うち必須スキル32）を占めます。サブカテゴリ別の項目数を、協会資料の2023年版（ver.5）の図と並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（ver.6）</th>
                  <th className={th}>サブカテゴリ</th>
                  <th className={`${th} text-right`}>2023年版</th>
                  <th className={`${th} text-right`}>2025年版（ver.6）</th>
                </tr>
              </thead>
              <tbody>
                {deSkillRows.map((r) => (
                  <tr key={r.sub}>
                    <td className={td}>{r.group}</td>
                    <td className={td}>{r.sub}</td>
                    <td className={`${td} text-right`}>{r.v5}</td>
                    <td className={`${td} text-right`}>{r.v6}</td>
                  </tr>
                ))}
                <tr>
                  <td className={`${td} font-bold`} colSpan={2}>合計（当サイト算出）</td>
                  <td className={`${td} text-right font-bold`}>182</td>
                  <td className={`${td} text-right font-bold`}>180</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：データサイエンティスト協会 第12回シンポジウム スキル定義委員会資料（2025年11月25日）スライド5（スキルセット群の定義）・35〜36（スキル領域の広がり：エンジニアリング 2023年版・2025年版）・31枚目（スキル数）。2023年版の区分は「防御・実装・運用・基礎」で、表では2025年版の区分にそろえて並べています。合計は当サイトが各値を足したもので、2025年版の合計は資料の180項目と一致します。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            項目数が最も多いのは「環境構築」（35項目）で、データ基盤の構築がデータエンジニアリングの中心であることがわかります。協会は、ver.6でのデータエンジニアリングの更新点として、データ基盤の「集中型から分散・メタデータ管理・AI基盤へ」の変化、設定や処理の「手作業からコード化・自動化へ」の変化、セキュアなデータ活用とガバナンス、生成AIを「使う」から「組み込む・運用する」への変化の4つを挙げています（スライド37）。データカタログやデータリネージ管理、IaC、RAG基盤の設計などが例として示されています。
          </p>
        </section>

        <section id="career-path" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">キャリアパスの整理：どこから来て、どこへ進むか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            デジタルスキル標準は、類型どうしが「どちらかがどちらかに指示をする、または依頼する、といった形ではなく」協働することを想定し、類型間の連携の例を示しています（p.20）。また、1人が複数のロールを兼ねることも、複数の人が1つのロールを担うことも想定しています（p.13）。下の表は、こうした連携・スキルの記述から、データエンジニアと業務が重なる職種を当サイトで整理したものです。標準がキャリアの順序や昇進の経路を定めているわけではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>方向</th>
                  <th className={th}>職種・ロール</th>
                  <th className={th}>デジタルスキル標準での根拠</th>
                </tr>
              </thead>
              <tbody>
                {careerRows.map((r) => (
                  <tr key={r.from}>
                    <td className={td}>{r.dir}</td>
                    <td className={`${td} font-bold`}>{r.from}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">整理は当サイトによるものです（DSS-Pのロール間の関係・スキルの記述から作成）。ページ番号は、特記のないものはデジタルスキル標準ver.2.0 分冊版（データマネジメント編）のものです。試験とロールの対応は、IPA「各ロールに有用な情報処理技術者試験」（2024年3月29日掲載情報の整理）によります。</p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">入口：業務の重なりが大きい職種</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準は、データエンジニアには特にITスキルが求められるとしています（p.41）。サーバーサイドの開発やクラウド基盤の運用の経験は、データの収集・連携の仕組みを作る仕事と重なります。データベースの設計・運用の経験は、データ基盤の設計・実装・運用のスキルに近いと考えられます。データアナリストからの場合は、分析に必要なデータの品質やメタデータを理解している点が、データを整える側に移るときの土台になります。いずれも当サイトの整理であり、実際に必要な経験は求人の職務内容でご確認ください。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">出口：範囲を広げる方向</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ類型のデータアーキテクトは、データエンジニアが実装するときの設計を定める立場で、データエンジニアリングのスキルに加えて、データマネジメントの仕組み全体を設計・改善する力が求められます。標準の補足資料は、データアーキテクトには「全体の仕組を設計するための両者（事業ドメインスキルとITスキル）の理解が求められる」としています（p.41）。実装の経験を積んだ後に、設計と事業側の理解を広げていく方向として読むことができます（当サイトの見方）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            分析やAIの側に広げる方向もあります。ver.1.2は、データサイエンティストを目指す人材は3つのロールのいずれか得意な領域から専門性を高め、徐々に複数のロールを担えるようになることが望まれるとしていました。ver.2.0でデータエンジニアは別の類型に移りましたが、データサイエンティスト協会のver.6はAI実装やMLOpsにかかわるスキルを、データサイエンスとデータエンジニアリングを融合した領域として整理しています。データの整備とAIの実装の両方にかかわる仕事は、今後も境界が重なる領域と考えられます。
          </p>
        </section>

        <section id="classification" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業分類での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの求人・求職で使われる厚生労働省編職業分類（2022年の第5回改定）は、大分類・中分類・小分類の3段階で構成されています。データエンジニアは、次の小分類の例示職業名として掲載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>分類項目</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>大分類</td><td className={td}>02 研究・技術の職業</td></tr>
                <tr><td className={td}>中分類</td><td className={td}>010 情報処理・通信技術者（ソフトウェア開発を除く）</td></tr>
                <tr><td className={td}>小分類</td><td className={td}>010-99 その他の情報処理・通信技術者（ソフトウェア開発を除く）：「010-01～010-06に含まれない、情報処理・通信技術に関する技術的な仕事に従事するもの」。例示職業名はAIエンジニア、情報システム監査技術者、セキュリティエキスパート（脆弱性診断）、セキュリティエンジニア（脆弱性診断）、データエンジニア、ビッグデータエンジニア</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JILPT「第5回改定 厚生労働省編職業分類 職業分類表 改定の経緯とその内容」p.95（010-99）、中分類010の説明。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            中分類010には、ITコンサルタント（010-01）、ITシステム設計技術者（010-02）、ITプロジェクトマネージャ（010-03）、ITシステム運用管理者（010-04）などの小分類がありますが、データエンジニアに当たる独立した小分類はなく、「その他」に含まれています。このため、職業別の公的統計からデータエンジニアだけの人数や年収を取り出すことはできません。本記事で年収を掲載していないのはこのためです。データベースエンジニアやデータアナリストの分類上の位置は、<Link href="/knowledge/database-engineer/" className="text-blue-600 hover:underline">データベースエンジニアとは</Link>と<Link href="/knowledge/data-analyst/" className="text-blue-600 hover:underline">データアナリストとは</Link>でご説明しています。
          </p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発者調査に見るデータエンジニア</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow Developer Survey 2025（全世界の開発者などが対象、回答者43,560人）で、現在の職種を「Data engineer」と答えた人は747人（1.7％）でした。データにかかわる職種と、入口として業務が重なる職種を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種（調査の選択肢）</th>
                  <th className={`${th} text-right`}>回答者数（割合）</th>
                  <th className={`${th} text-right`}>プロとしての経験年数の平均</th>
                </tr>
              </thead>
              <tbody>
                {surveyRows.map((r) => (
                  <tr key={r.type}>
                    <td className={td}>{r.type}</td>
                    <td className={`${td} text-right`}>{r.share}</td>
                    <td className={`${td} text-right`}>{r.exp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Stack Overflow「2025 Developer Survey」Developers「Developer roles」（全回答者43,560人）、Work「Salary and Experience by Developer Type」（報酬を回答した21,629人）。経験年数のnは、報酬の設問に回答した人の数です。抜き出しと割合の四捨五入は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            データエンジニアの経験年数の平均は12.1年で、バックエンド開発者（12.7年）やクラウドインフラエンジニア（13.1年）と近く、データベース管理者・エンジニア（18.3年）より短い結果でした。回答者の多くが一定の実務経験を持っていることから、ソフトウェア開発などの経験を積んだうえでデータエンジニアを名乗る人が多いと考えられます（当サイトの見方）。ただし、この調査は日本の回答者に限ったものではなく、職種は回答者の自己申告です。
          </p>
        </section>

        <section id="certs" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する資格の公式情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「各ロールに有用な情報処理技術者試験」では、データエンジニアに有用な試験として、システムアーキテクト試験、データベーススペシャリスト試験、応用情報技術者試験が挙げられています（ver.1.2のロール区分による整理）。データ基盤の構築に使われる主なクラウドやデータ基盤サービスにも、データエンジニア向けの認定があります。受験料と試験時間を各公式サイトで確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資格</th>
                  <th className={th}>受験料</th>
                  <th className={th}>試験時間</th>
                  <th className={th}>補足</th>
                </tr>
              </thead>
              <tbody>
                {certRows.map((r) => (
                  <tr key={r.name}>
                    <td className={`${td} font-bold`}>{r.name}</td>
                    <td className={td}>{r.fee}</td>
                    <td className={td}>{r.time}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「データベーススペシャリスト試験」「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」、Google Cloud・AWS・Databricks・Snowflakeの各公式認定ページ（いずれも2026年11月29日確認）。表の作成は当サイトによるものです。受験料は改定されることがあるため、お申し込みの前に公式サイトにて最新情報をご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            データベーススペシャリスト試験の対象者像は、「データベースに関係する固有技術を活用し、最適な情報システム基盤の企画・要件定義・開発・運用・保守において中心的な役割を果たす」者とされています。IPAは、この試験を「顧客のビジネスに活用できるデータ分析基盤を提供するデータベース管理者やインフラ系エンジニアを目指す方に最適」と紹介しています。試験の詳しい内容は<Link href="/cert/database-specialist/" className="text-blue-600 hover:underline">データベーススペシャリスト試験の解説</Link>をご覧ください。クラウドの認定は、使っているサービスや応募先の技術スタックに合わせて選ぶことをおすすめします。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データ職種の関連記事</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事はデータエンジニアの定義とキャリアパスに絞ってご説明しました。近い職種や技術は、次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>分析で価値を出す職種の定義とスキル845項目：<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link></li>
            <li>データの分析を担う職種と職業分類：<Link href="/knowledge/data-analyst/" className="text-blue-600 hover:underline">データアナリストとは</Link></li>
            <li>データベースの設計・運用の仕事：<Link href="/knowledge/database-engineer/" className="text-blue-600 hover:underline">データベースエンジニアとは</Link></li>
            <li>大量データの定義と処理：<Link href="/knowledge/big-data/" className="text-blue-600 hover:underline">ビッグデータとは</Link></li>
            <li>データサイエンティストへの転職の進め方：<Link href="/skill/data-scientist/" className="text-blue-600 hover:underline">データサイエンティスト転職の進め方</Link></li>
            <li>データ基盤でよく使われる技術：<Link href="/skill/bigquery/" className="text-blue-600 hover:underline">BigQuery</Link>・<Link href="/skill/spark/" className="text-blue-600 hover:underline">Spark</Link>・<Link href="/skill/kafka/" className="text-blue-600 hover:underline">Kafka</Link>・<Link href="/skill/sql/" className="text-blue-600 hover:underline">SQL</Link></li>
            <li>入口となる職種：<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「デジタルスキル標準」ダウンロード（更新履歴を含む）：https://www.ipa.go.jp/jinzai/skill-standard/dss/download.html</li>
            <li>IPA「デジタルスキル標準ver.2.0（分冊版：DX推進スキル標準 d データマネジメント編）」：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/sep_dss-p_dm.pdf</li>
            <li>IPA「デジタルスキル標準ver.1.2」：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver1.2.pdf</li>
            <li>IPA「各ロールに有用な情報処理技術者試験」：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/examinations_to_roles.pdf</li>
            <li>データサイエンティスト協会 プレスリリース（スキルチェックリストver.6、2025年12月4日）：https://www.datascientist.or.jp/news/n-pressrelease/post-4959/</li>
            <li>データサイエンティスト協会 第12回シンポジウム スキル定義委員会資料：https://www.datascientist.or.jp/common/docs/12thsymp_skill.pdf</li>
            <li>JILPT「第5回改定 厚生労働省編職業分類 職業分類表 改定の経緯とその内容」：https://www.jil.go.jp/institute/seika/shokugyo/bunrui/documents/shokugyo05.pdf</li>
            <li>Stack Overflow「2025 Developer Survey」Developers：https://survey.stackoverflow.co/2025/developers</li>
            <li>Stack Overflow「2025 Developer Survey」Work：https://survey.stackoverflow.co/2025/work</li>
            <li>IPA「データベーススペシャリスト試験」：https://www.ipa.go.jp/shiken/kubun/db.html</li>
            <li>IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」：https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html</li>
            <li>Google Cloud「Professional Data Engineer」：https://cloud.google.com/learn/certification/data-engineer</li>
            <li>AWS「AWS Certified Data Engineer - Associate」：https://aws.amazon.com/certification/certified-data-engineer-associate/</li>
            <li>AWS「Before Testing（Exam pricing）」：https://aws.amazon.com/certification/policies/before-testing/</li>
            <li>Databricks「Databricks Certified Data Engineer Associate」：https://www.databricks.com/learn/certification/data-engineer-associate</li>
            <li>Snowflake「SnowPro Advanced: Data Engineer」：https://learn.snowflake.com/en/certifications/snowpro-advanced-dataengineer-C02/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "データアナリストとは", href: "/knowledge/data-analyst/" },
              { name: "データベースエンジニアとは", href: "/knowledge/database-engineer/" },
              { name: "ビッグデータとは", href: "/knowledge/big-data/" },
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
