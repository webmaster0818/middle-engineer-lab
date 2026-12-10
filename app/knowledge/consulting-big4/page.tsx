import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "コンサルのBIG4とは｜デロイト・PwC・KPMG・EYの国内コンサル法人の人員・設立・拠点を公式情報で比較【2026年】";
const DESCRIPTION =
  "コンサルのBIG4（デロイト トーマツ・PwC・KPMG・EY）の国内コンサルティング法人を、各社の公式サイトと採用ページで確認した法人名・設立・人員数・拠点・サービス領域で比較します。監査法人との関係と、エンジニア経験者向けの募集職種も整理しています。";
const URL = "/knowledge/consulting-big4/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "BIG4の国内コンサルティング法人（4法人の一覧）" },
  { id: "compare", label: "4法人の公式数値の比較表（当サイト作成）" },
  { id: "scope", label: "人員数を比べるときの注意（法人の範囲と基準日の違い）" },
  { id: "group", label: "監査法人との関係（グループの構成）" },
  { id: "services", label: "各法人の主なサービス領域" },
  { id: "jobs", label: "エンジニア経験者向けの募集職種（2026年12月10日時点の掲載例）" },
  { id: "salary", label: "年収の公表状況" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "コンサルのBIG4とは、どの会社を指しますか？",
    a: "BIG4は、デロイト、PwC、KPMG、EYの4つの国際的なプロフェッショナルファームのネットワークを指す通称です。日本でコンサルティングを担う主な法人は、合同会社デロイト トーマツ（デロイト トーマツ グループ）、PwCコンサルティング合同会社（PwC Japanグループ）、KPMGコンサルティング株式会社（KPMGジャパン）、EYストラテジー・アンド・コンサルティング株式会社（EY Japan）です（2026年12月10日に各社公式サイトで確認）。",
  },
  {
    q: "デロイト トーマツ コンサルティングはなくなったのですか？",
    a: "デロイト トーマツ グループの公式沿革によると、2025年12月にデロイト トーマツ コンサルティング合同会社、デロイト トーマツ ファイナンシャルアドバイザリー合同会社、デロイト トーマツ リスクアドバイザリー合同会社が合併し、新たに合同会社デロイト トーマツが発足しました。コンサルティングの採用ページは「合同会社デロイト トーマツ／コンサルティング」として掲載されています。",
  },
  {
    q: "BIG4のコンサルティング会社と監査法人は同じ会社ですか？",
    a: "別の法人です。各グループの公式サイトでは、監査法人（有限責任監査法人トーマツ、PwC Japan有限責任監査法人、有限責任 あずさ監査法人、EY新日本有限責任監査法人）とコンサルティング法人が、同じグループを構成する別の法人として掲載されています。",
  },
  {
    q: "4社の人員数はそのまま比較できますか？",
    a: "そのままの比較はおすすめしません。合同会社デロイト トーマツはコンサルティング・リスクアドバイザリー・ファイナンシャルアドバイザリーを合わせた法人で、人員数は子会社を含む約12,000名と公表されています（基準日の記載なし）。EYストラテジー・アンド・コンサルティングはコンサルティングとストラテジー・アンド・トランザクションの2つのサービスラインを持つ法人です。各社で法人の範囲と基準日が異なります。",
  },
  {
    q: "エンジニア経験者はどのような職種に応募できますか？",
    a: "2026年12月10日に各社の採用ページを確認したところ、クラウド、SAP・Salesforce・ServiceNowなどのパッケージ導入、データ・AI、サイバーセキュリティの領域で、コンサルタント職に加えて「エンジニア」「アーキテクト」の名称を含む職種が掲載されていました。例として、デロイトのFDE（Forward Deployed Engineer）、PwCのフルスタックエンジニア、KPMGのData/AI データアーキテクト、EYのAIアーキテクト・AIエンジニア（エンジニア職）があります。募集は随時変わるため、応募前に各社の採用ページでご確認ください。",
  },
  {
    q: "BIG4コンサルの平均年収は公表されていますか？",
    a: "当サイトが確認した4法人の会社概要・採用ページには、平均年収の記載はありませんでした。そのため本記事では年収を扱っていません。上場しているITコンサルティング企業の有価証券報告書に記載された平均年間給与は、ITコンサルタントの年収のページでご説明しています。",
  },
  {
    q: "東京以外の拠点はありますか？",
    a: "4法人とも東京以外に拠点を公表しています。PwCコンサルティングは名古屋・大阪・福岡、KPMGコンサルティングは大阪・名古屋・京都・福岡、EYストラテジー・アンド・コンサルティングは大阪・京都・福岡、合同会社デロイト トーマツは札幌・福島・郡山・前橋・名古屋・京都・大阪・広島・福岡・熊本（半導体ビジネス室）・那覇に拠点を掲載しています（2026年12月10日確認）。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 各社公式サイト・採用ページ（2026年12月10日確認）。掲載順は順位を示すものではありません
const listRows: { group: string; firm: string; form: string }[] = [
  { group: "デロイト トーマツ グループ", firm: "合同会社デロイト トーマツ（Deloitte Tohmatsu LLC）", form: "合同会社" },
  { group: "PwC Japanグループ", firm: "PwCコンサルティング合同会社（PwC Consulting LLC）", form: "合同会社" },
  { group: "KPMGジャパン", firm: "KPMGコンサルティング株式会社（KPMG Consulting Co., Ltd.）", form: "株式会社" },
  { group: "EY Japan", firm: "EYストラテジー・アンド・コンサルティング株式会社（EY Strategy and Consulting Co., Ltd.）", form: "株式会社" },
];

// 当サイト作成：4法人の公式数値の比較（2026年12月10日確認）
const compareRows: { item: string; dt: string; pwc: string; kpmg: string; ey: string }[] = [
  {
    item: "設立・発足",
    dt: "2025年12月発足（3法人の合併による。前身のトーマツ コンサルティング（株）は1993年4月設立）［法人概要・沿革］",
    pwc: "1983年1月31日設立（2016年2月29日に組織変更を行いPwCコンサルティング合同会社を設立）［採用パンフレット］",
    kpmg: "2014年7月設立（2014年7月1日に3組織の合併により設立）［採用サイト 会社概要］",
    ey: "2020年10月発足・業務開始［会社概要・採用サイト］",
  },
  {
    item: "人員数（基準日）",
    dt: "約12,000名（子会社含む。基準日の記載なし）［法人概要］",
    pwc: "約5,650名（2025年6月30日現在）［採用パンフレット］",
    kpmg: "2,447名（2026年7月1日現在）［採用サイト 会社概要］",
    ey: "4,398名（2026年7月1日時点）［採用サイト］。ey.comの会社概要では4,429名（2026年5月1日現在）",
  },
  {
    item: "国内の拠点",
    dt: "東京6か所（丸の内3か所・京橋・神田・半蔵門）と、札幌・福島・郡山・前橋・名古屋・京都・大阪・広島・福岡・熊本（半導体ビジネス室）・那覇の計12都市［法人概要］",
    pwc: "東京・名古屋・大阪・福岡の4都市［法人概要］",
    kpmg: "東京・大阪・名古屋・京都・福岡の5都市［会社概要］",
    ey: "東京・大阪・京都・福岡の4都市［会社概要］",
  },
  {
    item: "資本金",
    dt: "法人概要に記載なし",
    pwc: "法人概要・採用パンフレットに記載なし",
    kpmg: "1億円［採用サイト 会社概要］",
    ey: "4億5千万円［会社概要］",
  },
  {
    item: "法人の範囲",
    dt: "コンサルティング・リスクアドバイザリー・ファイナンシャルアドバイザリー",
    pwc: "コンサルティング（ディールアドバイザリーは別法人のPwCアドバイザリー合同会社）",
    kpmg: "コンサルティング（KPMGジャパンにはKPMG FASなど別法人あり）",
    ey: "コンサルティングとストラテジー・アンド・トランザクションの2サービスライン",
  },
];

// 各グループの公式サイト（2026年12月10日確認）
const groupRows: { group: string; audit: string; consulting: string; total: string }[] = [
  {
    group: "デロイト トーマツ グループ",
    audit: "有限責任監査法人トーマツ（6,231人、2026年8月末日現在）",
    consulting: "合同会社デロイト トーマツ",
    total: "約22,000名（2025年5月末）。総業務収入390,791百万円（2025年度：2024年6月〜2025年5月）",
  },
  {
    group: "PwC Japanグループ",
    audit: "PwC Japan有限責任監査法人",
    consulting: "PwCコンサルティング合同会社",
    total: "約14,400人（2026年6月末時点在籍者）。業務収益3,579億円（2026年度）",
  },
  {
    group: "KPMGジャパン",
    audit: "有限責任 あずさ監査法人",
    consulting: "KPMGコンサルティング株式会社",
    total: "約12,450名（KPMGコンサルティング採用サイトの掲載値。基準日の記載なし）",
  },
  {
    group: "EY Japan",
    audit: "EY新日本有限責任監査法人",
    consulting: "EYストラテジー・アンド・コンサルティング株式会社",
    total: "当サイトが確認した公式ページでは記載を確認できませんでした",
  },
];

// 各法人の公式サイト（2026年12月10日確認）
const serviceRows: { firm: string; areas: string }[] = [
  { firm: "合同会社デロイト トーマツ", areas: "グループ法人一覧では「コンサルテイティブ（ストラテジー・リスク・トランザクション／テクノロジー・トランスフォーメーション）」に区分。採用ページはリスクアドバイザリー・コンサルティング・ファイナンシャルアドバイザリーの3つに分かれています" },
  { firm: "PwCコンサルティング合同会社", areas: "ストラテジーコンサルティング、エンタープライズトランスフォーメーションコンサルティング、ビジネストランスフォーメーション コンサルティング、テクノロジー＆デジタル コンサルティング、トラストコンサルティング" },
  { firm: "KPMGコンサルティング株式会社", areas: "Strategy & Innovation（戦略＆イノベーション）、Business Consulting（ビジネス変革）、Technology Consulting（テクノロジーコンサルティング）、Enterprise Solution（エンタープライズソリューション）、Risk Consulting（リスクコンサルティング）" },
  { firm: "EYストラテジー・アンド・コンサルティング株式会社", areas: "ストラテジー（EYパルテノン）、ビジネスコンサルティング、M&A、テクノロジー、ピープル、リスク" },
];

// 各社の採用ページ・求人一覧に掲載されていた職種名の例（2026年12月10日確認）
const jobRows: { firm: string; page: string; examples: string }[] = [
  {
    firm: "合同会社デロイト トーマツ（コンサルティング）",
    page: "コンサルティング採用情報（部門紹介・応募職種一覧）",
    examples: "FDE/Forward Deployed Engineer（Cloud領域・SAP領域・Salesforce領域・ServiceNow領域など）、Engineering（Cloud & Engineering）、Engineering（Systems Delivery & Modernization）、Digital Transformation with SAP（SAPコンサルタント／SAPエンジニア）、Customer Technology（Salesforceコンサルタント）",
  },
  {
    firm: "PwCコンサルティング合同会社",
    page: "キャリア採用 求人一覧",
    examples: "フルスタックエンジニア【TDC-TechLab】、AIネイティブエンジニア【TDC-DAX】、テクノロジーアーキテクチャコンサルタント【TDC-DAX】、SAPコンサルタント【ETC-ES】、セキュリティエンジニア【TRC-CRS】、Salesforceエンジニア【FOX】（福岡）",
  },
  {
    firm: "KPMGコンサルティング株式会社",
    page: "キャリア採用 求人情報",
    examples: "[DXA] Data/AI データアーキテクト、[DXA] Data/AI ソリューションアーキテクト、[DXA] DXコンサルタント、[TRS] 防衛・政府サイバーセキュリティコンサルタント、[TC-Common] テクノロジー／DXコンサルタント：第二新卒枠",
  },
  {
    firm: "EYストラテジー・アンド・コンサルティング株式会社",
    page: "キャリア採用 職種一覧",
    examples: "【TC-Digital Engineering】DXアーキテクト、【TC-Digital Engineering】カスタマーテクノロジー エンジニア、【TC-Digital Engineering_Microsoft】AIアーキテクト・AIエンジニア（エンジニア職）、【TC-Digital Platforms-SAP】SAPを中心としたパッケージソリューションを用いた企業変革コンサルタント、【TC-Cybersecurity】Cybersecurity Consultant(Technical Security)",
  },
];

export default function ConsultingBig4Page() {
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
          { name: "コンサルのBIG4" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          コンサルのBIG4とは｜デロイト・PwC・KPMG・EYの国内コンサル法人の人員・設立・拠点を公式情報で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月10日 | 公式資料の確認日: 2026年12月10日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】コンサルのBIG4の国内コンサルティング法人</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              BIG4は、デロイト、PwC、KPMG、EYの4つの国際的なプロフェッショナルファームのネットワークの通称です。日本でコンサルティングを担う主な法人は、合同会社デロイト トーマツ、PwCコンサルティング合同会社、KPMGコンサルティング株式会社、EYストラテジー・アンド・コンサルティング株式会社の4法人です。いずれも、同じグループの監査法人とは別の法人です。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・デロイトは2025年12月に、コンサルティング・ファイナンシャルアドバイザリー・リスクアドバイザリーの3法人が合併し、合同会社デロイト トーマツが発足しています</li>
              <li>・公表されている人員数は、約12,000名（デロイト、子会社含む・基準日の記載なし）、約5,650名（PwC、2025年6月30日現在）、2,447名（KPMG、2026年7月1日現在）、4,398名（EY、2026年7月1日時点）です</li>
              <li>・法人の範囲と基準日が異なるため、人員数は単純には比較できません</li>
              <li>・4法人とも、クラウド・SAP等のパッケージ・データ/AI・サイバーセキュリティの領域で、エンジニアやアーキテクトの名称を含む職種を募集していました（2026年12月10日確認）</li>
              <li>・4法人の公式ページでは平均年収の記載を確認できなかったため、本記事では年収を扱いません</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「BIG4のコンサル」と呼ばれる会社が日本ではどの法人に当たるのか、規模や拠点にどのような違いがあるのかを、各グループの公式サイト（法人概要・沿革）、採用サイト、年次報告書だけをもとに整理しました。転職サイトや口コミサイトの情報は使っていません。本記事の掲載順は順位や評価を示すものではありません。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          ITコンサルタントという職種の定義や業務は<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>で、エンジニアからコンサルタントへの移り方は<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからITコンサルへの転職</Link>でご説明しています。本記事は、BIG4各社の公式情報の比較に絞っています。
        </p>

        <DataNote
          surveyedAt="2026年12月10日"
          sources={[
            "デロイト トーマツ グループ 合同会社デロイト トーマツ 法人概要・グループの歩み・グループの構成・グループ法人一覧・有限責任監査法人トーマツ 法人概要・採用情報",
            "PwC Japanグループ PwCコンサルティング合同会社 法人概要・キャリア採用パンフレット（PDF）・Annual Review 2026（PDF）・キャリア採用 求人一覧",
            "KPMGジャパン KPMGコンサルティング 会社概要・歩み・提供サービス、KPMGジャパンの概要、KPMGコンサルティング採用サイト（会社概要・求人情報）",
            "EY Japan EYストラテジー・アンド・コンサルティング 会社概要、EYSC採用サイト（企業情報・テクノロジー・キャリア採用 職種一覧）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">BIG4の国内コンサルティング法人（4法人の一覧）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「BIG4」は正式な名称ではなく、デロイト、PwC、KPMG、EYの4つの国際的なネットワークを指す通称です。日本では、それぞれのネットワークに属するグループの中に、監査法人や税理士法人と並んでコンサルティングを担う法人があります。2026年12月10日に各社の公式サイトで確認した法人名は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>日本のグループ</th>
                  <th className={th}>コンサルティングを担う主な法人</th>
                  <th className={th}>法人形態</th>
                </tr>
              </thead>
              <tbody>
                {listRows.map((r) => (
                  <tr key={r.group}>
                    <td className={td}>{r.group}</td>
                    <td className={td}>{r.firm}</td>
                    <td className={td}>{r.form}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：各社公式サイトの法人概要・会社概要（2026年12月10日確認）。掲載順は順位を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            デロイト トーマツ グループでは、2025年12月にデロイト トーマツ コンサルティング合同会社、デロイト トーマツ ファイナンシャルアドバイザリー合同会社、デロイト トーマツ リスクアドバイザリー合同会社が合併し、合同会社デロイト トーマツが発足しました（同グループの公式沿革による）。以前の「デロイト トーマツ コンサルティング」の名称で情報を探している場合は、現在の法人名でご確認ください。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">4法人の公式数値の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各法人の公式ページに掲載されている数値を、当サイトで同じ項目にそろえました。各セルの［　］内は出典の種類で、URLは出典一覧に掲載しています。公式ページで確認できなかった項目は「記載なし」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>合同会社デロイト トーマツ</th>
                  <th className={th}>PwCコンサルティング合同会社</th>
                  <th className={th}>KPMGコンサルティング株式会社</th>
                  <th className={th}>EYストラテジー・アンド・コンサルティング株式会社</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.dt}</td>
                    <td className={td}>{r.pwc}</td>
                    <td className={td}>{r.kpmg}</td>
                    <td className={td}>{r.ey}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月10日確認）。デロイト：合同会社デロイト トーマツ 法人概要、デロイト トーマツ グループの歩み。PwC：PwCコンサルティング合同会社 法人概要、キャリア採用パンフレット（PDF）の法人概要。KPMG：KPMGコンサルティング 会社概要、KPMGコンサルティング採用サイト 会社概要。EY：EYストラテジー・アンド・コンサルティング 会社概要（ey.com）、EYSC採用サイト 企業情報。拠点数は各法人概要に所在地が掲載されている都市を当サイトで数えたものです。
          </p>
        </section>

        <section id="scope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">人員数を比べるときの注意（法人の範囲と基準日の違い）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較表の人員数は、次の2つの理由から、そのまま大小を比べることはおすすめしません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">1. 法人に含まれる事業の範囲が異なります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            合同会社デロイト トーマツは、コンサルティングに加えてリスクアドバイザリーとファイナンシャルアドバイザリーを合わせた法人で、人員数は子会社を含む値（約12,000名）として公表されています。EYストラテジー・アンド・コンサルティングは、経営コンサルティングを担うコンサルティングと、戦略的トランザクションを支援するストラテジー・アンド・トランザクションの2つのサービスラインを持つ法人です。一方、PwC Japanグループではディールアドバイザリーを別法人のPwCアドバイザリー合同会社が担っており、KPMGジャパンにもKPMG FASなどコンサルティング法人とは別の法人があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">2. 基準日が異なります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            KPMGとEYの人員数は2026年7月1日時点ですが、PwCの採用パンフレットの人員数は2025年6月30日現在で、1年以上前の値です。デロイトの法人概要には基準日の記載がありません。EYについては、ey.comの会社概要に4,429名（2026年5月1日現在）、採用サイトに4,398名（2026年7月1日時点）と、基準日の異なる2つの値が掲載されていました。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-7 mb-4">
            <p className="font-bold mb-1">KPMGコンサルティングの人員の内訳（当サイト計算）</p>
            <p>KPMGコンサルティングの採用サイトは、従業員2,447名の内訳を新卒537名・キャリア1,910名と公表しています（2026年7月1日現在）。</p>
            <p>1,910名 ÷ 2,447名 ＝ 約78.1%（キャリア採用で入社した従業員の割合）</p>
            <p>同サイトでは平均年齢37.0歳と掲載されています。ほかの3法人については、当サイトが確認した公式ページで同様の内訳は確認できませんでした。</p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            人員数は会社選びの参考の一つにすぎません。志望する領域（たとえばSAPやクラウド、サイバーセキュリティ）のチームがどの拠点にあり、どのような職種名で募集しているかを、各社の採用ページで確かめることが大切です。
          </p>
        </section>

        <section id="group" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">監査法人との関係（グループの構成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            BIG4の各グループは、監査法人、税理士法人、コンサルティング法人などの複数の法人で構成されています。コンサルティング法人と監査法人は同じグループに属しますが、別の法人です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>グループ</th>
                  <th className={th}>監査法人</th>
                  <th className={th}>コンサルティング法人</th>
                  <th className={th}>グループ全体の人員・業務収入（公表値）</th>
                </tr>
              </thead>
              <tbody>
                {groupRows.map((r) => (
                  <tr key={r.group}>
                    <td className={td}>{r.group}</td>
                    <td className={td}>{r.audit}</td>
                    <td className={td}>{r.consulting}</td>
                    <td className={td}>{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：デロイト トーマツ グループ「デロイト トーマツ グループの構成」「有限責任監査法人トーマツ 法人概要」、PwC Japanグループ「PwC Japanグループの主な法人」「Annual Review 2026」、KPMGジャパン「KPMGジャパンの概要」、KPMGコンサルティング採用サイト「会社概要」、EY Japan「EYストラテジー・アンド・コンサルティング 会社概要」（いずれも2026年12月10日確認）。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mt-4">
            <li>デロイト トーマツ グループは、統括機能を担う合同会社デロイト トーマツ グループ、3つの事業、およびコーポレート機能から構成されると説明しています</li>
            <li>PwC Japanグループは、日本におけるPwCグローバルネットワークのメンバーファームおよびそれらの関連会社の総称です</li>
            <li>KPMGジャパンは、KPMGインターナショナルの日本におけるメンバーファームの総称で、監査、税務、アドバイザリーの3つの分野にわたる11のプロフェッショナルファームで構成されています</li>
            <li>EY Japanでは、2017年に日本の各メンバーファームを出資者として設立したEYジャパン合同会社の下で、EY新日本有限責任監査法人、EY税理士法人、EYストラテジー・アンド・コンサルティング株式会社などが案件ごとにチームを編成すると説明しています</li>
          </ul>
        </section>

        <section id="services" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">各法人の主なサービス領域</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各法人の公式サイトに掲載されているサービスの区分は次のとおりです。区分の名称や数は法人ごとに異なり、同じ「テクノロジー」でも組織の切り方が違います。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>法人</th>
                  <th className={th}>公式サイトに掲載されているサービスの区分</th>
                </tr>
              </thead>
              <tbody>
                {serviceRows.map((r) => (
                  <tr key={r.firm}>
                    <td className={td}>{r.firm}</td>
                    <td className={td}>{r.areas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：デロイト トーマツ グループ「グループ法人一覧」「合同会社デロイト トーマツ 採用情報」、PwCコンサルティング合同会社 法人概要「主なサービス」、KPMGコンサルティング「提供サービス」、EYストラテジー・アンド・コンサルティング 会社概要（いずれも2026年12月10日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            エンジニア経験と関係の深いテクノロジー領域について、EYストラテジー・アンド・コンサルティングの採用サイトは、テクノロジーのユニットとしてDigital Platforms、AI & Data、Technology Strategy & Transformation、Digital Engineering、Cybersecurity、FS Technologyを掲載しています。KPMGコンサルティングのTechnology Consultingには、生成AIを活用したトランスフォーメーション支援、IT戦略／IT導入支援、CIOアドバイザリーなどが含まれ、Enterprise SolutionにはSAP、Oracle、Salesforce、ServiceNowなどの製品名が並んでいます。
          </p>
        </section>

        <section id="jobs" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア経験者向けの募集職種（2026年12月10日時点の掲載例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月10日に各社のキャリア採用ページを確認し、職種名に「エンジニア」「アーキテクト」を含むもの、またはクラウド・パッケージ導入・データ/AI・サイバーセキュリティの領域の職種を抜き出しました。職種名は各社の表記のままです。募集は随時変わるため、掲載の継続を保証するものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>法人</th>
                  <th className={th}>確認したページ</th>
                  <th className={th}>掲載されていた職種名の例</th>
                </tr>
              </thead>
              <tbody>
                {jobRows.map((r) => (
                  <tr key={r.firm}>
                    <td className={td}>{r.firm}</td>
                    <td className={td}>{r.page}</td>
                    <td className={td}>{r.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：合同会社デロイト トーマツ「コンサルティング 採用情報」、PwCコンサルティング合同会社「キャリア採用 求人一覧」、KPMGコンサルティング採用サイト「求人情報」、EYストラテジー・アンド・コンサルティング「現在募集中の職種一覧」（いずれも2026年12月10日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトで確認した範囲では、4法人ともコンサルタント職とは別に、名称に「エンジニア」を含む職種を掲載していました。EYの職種一覧では、同じ「AIアーキテクト・AIエンジニア」に「コンサル職」と「エンジニア職」の2つの募集が分かれて掲載されています。デロイトは「FDE（Forward Deployed Engineer）」という職種を、Cloud・SAP・Salesforce・ServiceNowなどの領域ごとに掲載していました。応募の際は、職種名だけでなく、募集要項に書かれた業務内容がコンサルティング中心か、設計・実装中心かを確認することをおすすめします。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            職務経歴書での経験の見せ方や在職中の準備は<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからITコンサルへの転職</Link>で、コンサルティング業界に強い転職支援サービスは<Link href="/compare/consulting-agents/" className="text-blue-600 hover:underline">ITコンサル転職に強いエージェント</Link>でご説明しています。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収の公表状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが確認した4法人の会社概要・採用サイト・採用パンフレットには、平均年収の記載はありませんでした。本記事では、公式に確認できない年収の数値は掲載していません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            上場しているITコンサルティング企業については、有価証券報告書に提出会社の平均年間給与が記載されています。その実額は<Link href="/salary/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントの年収</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>ITコンサルタントの定義・業務・統計：<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link></li>
            <li>上場ITコンサル企業の有価証券報告書の年収：<Link href="/salary/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントの年収</Link></li>
            <li>エンジニアからの転職の進め方：<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからITコンサルへの転職</Link></li>
            <li>転職支援サービスの選び方：<Link href="/compare/consulting-agents/" className="text-blue-600 hover:underline">ITコンサル転職に強いエージェント</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月10日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>デロイト トーマツ グループ「合同会社デロイト トーマツ」法人概要：<a href="https://www.deloitte.com/jp/ja/about/group/deloitte-tohmatsu-llc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/about/group/deloitte-tohmatsu-llc.html</a></li>
            <li>デロイト トーマツ グループ「デロイト トーマツ グループの歩み」：<a href="https://www.deloitte.com/jp/ja/about/story/purpose-values/about-deloitte-japan-history.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/about/story/purpose-values/about-deloitte-japan-history.html</a></li>
            <li>デロイト トーマツ グループ「デロイト トーマツ グループの構成」：<a href="https://www.deloitte.com/jp/ja/about/governance/network-brand-alliances/organizational-structure.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/about/governance/network-brand-alliances/organizational-structure.html</a></li>
            <li>デロイト トーマツ グループ「グループ法人一覧」：<a href="https://www.deloitte.com/jp/ja/about/group.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/about/group.html</a></li>
            <li>デロイト トーマツ グループ「有限責任監査法人トーマツ」法人概要：<a href="https://www.deloitte.com/jp/ja/about/group/deloitte-touche-tohmatsu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/about/group/deloitte-touche-tohmatsu.html</a></li>
            <li>デロイト トーマツ グループ「合同会社デロイト トーマツ 採用情報」：<a href="https://www.deloitte.com/jp/ja/careers/deloitte-tohmatsu-llc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/careers/deloitte-tohmatsu-llc.html</a></li>
            <li>デロイト トーマツ グループ「合同会社デロイト トーマツ コンサルティング 採用情報」：<a href="https://www.deloitte.com/jp/ja/careers/deloitte-tohmatsu-consulting.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/careers/deloitte-tohmatsu-consulting.html</a></li>
            <li>PwC Japanグループ「PwCコンサルティング合同会社」法人概要：<a href="https://www.pwc.com/jp/ja/about-us/member/consulting.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pwc.com/jp/ja/about-us/member/consulting.html</a></li>
            <li>PwCコンサルティング合同会社 キャリア採用パンフレット（PDF、法人概要のページ）：<a href="https://www.pwc.com/jp/ja/careers/consulting/mid-career/assets/pdf/consulting-career.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pwc.com/jp/ja/careers/consulting/mid-career/assets/pdf/consulting-career.pdf</a></li>
            <li>PwC Japanグループ「Annual Review 2026」（PDF）：<a href="https://www.pwc.com/jp/ja/about-us/annual-review/pdf/annual-review-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pwc.com/jp/ja/about-us/annual-review/pdf/annual-review-2026.pdf</a></li>
            <li>PwC Japanグループ「PwC Japanグループの主な法人」：<a href="https://www.pwc.com/jp/ja/about-us/member/pwc-japan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pwc.com/jp/ja/about-us/member/pwc-japan.html</a></li>
            <li>PwC Japanグループ「PwCアドバイザリー合同会社」法人概要：<a href="https://www.pwc.com/jp/ja/about-us/member/deal-advisory.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pwc.com/jp/ja/about-us/member/deal-advisory.html</a></li>
            <li>PwCコンサルティング合同会社「キャリア採用 求人一覧」：<a href="https://jp-pwc.my.salesforce-sites.com/recruit/consulting/job/index" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jp-pwc.my.salesforce-sites.com/recruit/consulting/job/index</a></li>
            <li>KPMGジャパン「KPMGコンサルティング株式会社 会社概要」：<a href="https://kpmg.com/jp/ja/about/kc/corporate-profile.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kpmg.com/jp/ja/about/kc/corporate-profile.html</a></li>
            <li>KPMGジャパン「Our History：KPMGコンサルティングの歩み」：<a href="https://kpmg.com/jp/ja/about/kc/kc-our-history.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kpmg.com/jp/ja/about/kc/kc-our-history.html</a></li>
            <li>KPMGジャパン「KPMGコンサルティング 提供サービス」：<a href="https://kpmg.com/jp/ja/about/kc/kc-service.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kpmg.com/jp/ja/about/kc/kc-service.html</a></li>
            <li>KPMGジャパン「KPMGジャパンの概要」：<a href="https://kpmg.com/jp/ja/about/kpmg-japan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kpmg.com/jp/ja/about/kpmg-japan.html</a></li>
            <li>KPMGジャパン「有限責任 あずさ監査法人」：<a href="https://kpmg.com/jp/ja/about/azsa.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kpmg.com/jp/ja/about/azsa.html</a></li>
            <li>KPMGコンサルティング採用サイト「会社概要」（数字で見るKPMGコンサルティング）：<a href="https://recruit.kpmg-consulting.jp/company" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://recruit.kpmg-consulting.jp/company</a></li>
            <li>KPMGコンサルティング採用サイト「求人情報」：<a href="https://recruit.kpmg-consulting.jp/job-description/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://recruit.kpmg-consulting.jp/job-description/</a></li>
            <li>EY Japan「EYストラテジー・アンド・コンサルティング株式会社」会社概要：<a href="https://www.ey.com/ja_jp/about-us/ey-strategy-and-consulting" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ey.com/ja_jp/about-us/ey-strategy-and-consulting</a></li>
            <li>EYSC採用サイト「企業情報」：<a href="https://www.eysc.jp/recruit/about_eysc/company/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.eysc.jp/recruit/about_eysc/company/</a></li>
            <li>EYSC採用サイト「テクノロジー」：<a href="https://www.eysc.jp/recruit/capabilities/tc/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.eysc.jp/recruit/capabilities/tc/</a></li>
            <li>EYストラテジー・アンド・コンサルティング「現在募集中の職種一覧」（EYSC採用サイトのキャリア採用からリンク）：<a href="https://js01.jposting.net/eyacc/u/hiring/job.phtml" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://js01.jposting.net/eyacc/u/hiring/job.phtml</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ITコンサルタントとは｜IPAの人材像・試験の統計・賃金", href: "/knowledge/it-consultant/" },
              { name: "ITコンサルタントの年収【上場6社の有価証券報告書】", href: "/salary/it-consultant/" },
              { name: "エンジニアからITコンサルへの転職｜進め方とスキルギャップ", href: "/career/engineer-to-consultant/" },
              { name: "ITコンサル転職に強いエージェントの選び方", href: "/compare/consulting-agents/" },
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
