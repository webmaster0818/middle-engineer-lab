import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "セキュリティ会社の一覧はIPAの公的リストで確認｜掲載249社を区分別に当サイトが集計【2026年】";
const DESCRIPTION =
  "セキュリティ会社を公的な一覧で確認する方法を説明します。IPAの情報セキュリティサービス基準適合サービスリスト（2026年12月18日掲載）を当サイトで集計し、5区分の事業者数と重複、転職先としての分類と求められる資格を整理しました。";
const URL = "/knowledge/security-companies/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "公的な一覧「情報セキュリティサービス基準適合サービスリスト」とは" },
  { id: "count", label: "区分別の掲載数（当サイト集計）" },
  { id: "overlap", label: "複数の区分に掲載されている事業者と所在地（当サイト集計）" },
  { id: "trend", label: "台帳の登録件数の推移" },
  { id: "career", label: "転職先としての分類と、基準が例示する資格" },
  { id: "howto", label: "リストを転職活動で使う手順" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "セキュリティ会社の一覧はどこで見られますか？",
    a: "公的な一覧としては、IPAが公開している「情報セキュリティサービス基準適合サービスリスト」があります。経済産業省の基準に適合すると審査登録機関が認めたサービスを、区分ごとのPDFで掲載しています。2026年12月18日掲載分では、重複を除いて249社が掲載されていました（当サイト集計）。",
  },
  {
    q: "このリストに載っている会社は、国が推薦している会社ですか？",
    a: "推薦ではありません。IPAは、掲載事業者とサービスについていかなる保証も意味しないと明記しており、審査・判定は審査登録機関（現在はJASA）が行っています。登録は任意のため、掲載されていないセキュリティ会社も多くあります。",
  },
  {
    q: "脆弱性診断とペネトレーションテストの違いは何ですか？",
    a: "経済産業省の基準では、脆弱性診断はWebアプリケーションやプラットフォームなどの脆弱性を診断するサービスです。ペネトレーションテストはその一部で、攻撃者と同様の手法でセキュリティ機能を回避し、攻撃の目的を達成できるかを試験するサービスとされています。リストでは75社に印が付いています。",
  },
  {
    q: "セキュリティ会社に転職するには資格が必要ですか？",
    a: "基準が求める資格は、事業者が技術責任者として置く要員の要件で、応募者全員に求められるものではありません。ただし、情報処理安全確保支援士やCISSP、OSCPなどは基準の例示に挙げられており、会社にとって技術責任者の要件を満たす人材になるため、評価の目安になります。",
  },
];

export default function SecurityCompaniesPage() {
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
          { name: "セキュリティ会社の一覧" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">セキュリティ会社の一覧はIPAの公的リストで確認｜掲載249社を区分別に当サイトが集計</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】セキュリティ会社の一覧を公的に確認する方法</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>セキュリティ会社（情報セキュリティサービスを提供する会社）を公的な一覧で確認するには、IPA（情報処理推進機構）が公開している「情報セキュリティサービス基準適合サービスリスト」が使えます。2026年12月18日掲載の最新版を当サイトで集計したところ、5つのサービス区分に、重複を除いて249社（サービス名624件）が掲載されていました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・区分別の事業者数は、脆弱性診断186社、情報セキュリティ監査87社、セキュリティ監視・運用57社、デジタルフォレンジック46社、機器検証34社です。脆弱性診断のうちペネトレーションテスト（侵入試験）の印が付いた事業者は75社です（当サイト集計）</li>
              <li>・249社のうち149社（59.8％）は1区分だけに掲載され、5区分すべてに掲載されている事業者は7社です。事業者所在地は東京都が189社（75.9％）を占めます</li>
              <li>・このリストは、審査登録を申請して基準に適合すると認められた事業者だけを載せたものです。セキュリティ会社のすべてを網羅した一覧ではなく、IPAによる保証や推薦、順位付けでもありません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「セキュリティ会社」には、脆弱性診断を行う専門会社、監視センター（SOC）を運営する会社、監査やコンサルティングを行う会社、SIerのセキュリティ部門など、性質の異なる会社が含まれます。本記事では、経済産業省の「情報セキュリティサービス基準」に基づく公的なリストを当サイトで集計し、どの区分に何社が掲載されているか、転職先としてどう分類できるかを整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            セキュリティ業界全体の採用動向や企業タイプは<Link href="/industry/security-industry/" className="text-blue-600 hover:underline">セキュリティ業界への転職ガイド</Link>、職種としての年収・キャリアパスは<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニア転職の進め方</Link>、情報処理安全確保支援士試験の合格率は<Link href="/knowledge/white-hacker/" className="text-blue-600 hover:underline">ホワイトハッカーとは</Link>でご説明しています。本記事では、これらと重ならない「公的な一覧から会社を把握する方法」に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "IPA 情報セキュリティサービス基準適合サービスリスト（2026年12月18日掲載・6区分のPDF）",
            "経済産業省 情報セキュリティサービス基準 第4.1版・技術及び品質の確保に資する取組の例示（令和7年3月版）",
            "日本セキュリティ監査協会（JASA） 情報セキュリティサービス台帳の登録件数",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的な一覧「情報セキュリティサービス基準適合サービスリスト」とは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.ipa.go.jp/security/service_list.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">情報セキュリティサービス基準適合サービスリスト</a>は、経済産業省が策定した「情報セキュリティサービス基準」に適合すると審査登録機関が認め、登録台帳に登録した事業者のサービスを、IPAが掲載している一覧です。2018年6月5日に公開され、最終更新日は2026年12月18日です（2026年12月18日確認）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">内容（IPA・経済産業省の公表資料による）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">目的</td><td className="border border-slate-200 px-3 py-2">専門知識を持たない利用者が、一定の品質が確保されたサービスを選べるようにすること</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">審査・判定</td><td className="border border-slate-200 px-3 py-2">審査登録機関が行います。現在のリストはすべて日本セキュリティ監査協会（JASA）の審査によるものです。IPAは審査・判定に関与していません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">審査の内容</td><td className="border border-slate-200 px-3 py-2">技術要件（専門性を有する者の在籍、サービス仕様の明示など）と品質管理要件（品質管理者の割当、マニュアルの整備、レビュー、教育など）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">掲載期間</td><td className="border border-slate-200 px-3 py-2">審査登録機関の定める登録有効期間または2年間のうち短い方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス区分</td><td className="border border-slate-200 px-3 py-2">情報セキュリティ監査、脆弱性診断（ペネトレーションテストはオプション）、デジタルフォレンジック、セキュリティ監視・運用、機器検証の5区分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">形式</td><td className="border border-slate-200 px-3 py-2">区分ごとのPDF（サービス名称、URL、事業者名称、所在地、概要、主な顧客の業種、対象地域、登録年月日、有効期限、審査登録機関名）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「情報セキュリティサービス基準適合サービスリスト」、経済産業省「情報セキュリティサービス基準 第4.1版」。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            登録は事業者が自ら申請するもので、審査料と登録料がかかります。そのため、セキュリティ事業を営んでいても登録していない会社は掲載されません。IPAも「一部のサービスが、掲載されていない場合があります」と注記しています。転職先を探す際は、このリストを網羅的な名簿ではなく、「第三者の審査を受けたサービスを持つ会社を把握する入口」として使うことをおすすめします。
          </p>
        </section>

        <section id="count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">区分別の掲載数（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月18日掲載の6つのPDFから表を読み取り、区分ごとに「登録件数（申請単位）」「サービス名の数」「事業者数」を数えました。1件の登録に複数のサービス名が含まれることや、同じ会社が複数の登録を持つことがあるため、3つの数を分けています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">主なサービス内容（基準の定義の要約）</th><th className="border border-slate-200 px-3 py-2 text-right">登録件数</th><th className="border border-slate-200 px-3 py-2 text-right">サービス名</th><th className="border border-slate-200 px-3 py-2 text-right">事業者数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">情報セキュリティ監査</td><td className="border border-slate-200 px-3 py-2">管理策の整備・運用状況を独立した立場で検証・評価し、保証または助言を行う</td><td className="border border-slate-200 px-3 py-2 text-right">88</td><td className="border border-slate-200 px-3 py-2 text-right">100</td><td className="border border-slate-200 px-3 py-2 text-right">87</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">脆弱性診断</td><td className="border border-slate-200 px-3 py-2">Webアプリケーション、プラットフォーム、スマートフォンアプリの脆弱性診断</td><td className="border border-slate-200 px-3 py-2 text-right">196</td><td className="border border-slate-200 px-3 py-2 text-right">349</td><td className="border border-slate-200 px-3 py-2 text-right">186</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うちペネトレーションテスト</td><td className="border border-slate-200 px-3 py-2">攻撃者と同様の手法で、セキュリティ機能を回避して目的を達成できるかを試験する（脆弱性診断のオプション）</td><td className="border border-slate-200 px-3 py-2 text-right">75</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">75</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デジタルフォレンジック</td><td className="border border-slate-200 px-3 py-2">インシデントや訴訟に際し、電磁的記録の証拠保全・調査・分析を行う</td><td className="border border-slate-200 px-3 py-2 text-right">46</td><td className="border border-slate-200 px-3 py-2 text-right">49</td><td className="border border-slate-200 px-3 py-2 text-right">46</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ監視・運用</td><td className="border border-slate-200 px-3 py-2">マネージドセキュリティサービス、ログ分析・通知を継続提供する監視サービスなど</td><td className="border border-slate-200 px-3 py-2 text-right">57</td><td className="border border-slate-200 px-3 py-2 text-right">91</td><td className="border border-slate-200 px-3 py-2 text-right">57</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機器検証</td><td className="border border-slate-200 px-3 py-2">IoT機器と、それを操作・管理するアプリケーションからなるシステムの検証</td><td className="border border-slate-200 px-3 py-2 text-right">34</td><td className="border border-slate-200 px-3 py-2 text-right">35</td><td className="border border-slate-200 px-3 py-2 text-right">34</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計（重複を除く事業者数）</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2 text-right">421</td><td className="border border-slate-200 px-3 py-2 text-right">624</td><td className="border border-slate-200 px-3 py-2 text-right">249</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月18日）。登録件数は「審査登録機関名」が記載された行の数、サービス名はサービス名称の行の数、事業者数は事業者名称の全角・半角と空白をそろえたうえで重複を除いた数です。ペネトレーションテストは、脆弱性診断のPDFの「ペネトレ」欄に★印がある登録の数で、ペネトレーションテストのPDFにはこの75社の173サービス名が掲載されています。合計の登録件数とサービス名にペネトレーションテストは含めていません。グループ会社は別の事業者として数えています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            JASAが公表している台帳の登録件数（2026年10月時点）は、監査86件、脆弱性診断189件（うちペネトレーションテストのオプションあり69件）、デジタルフォレンジック45件、監視・運用56件、機器検証33件、合計409件です。当サイトが数えた登録件数（合計421件）とおおむね一致しており、差は10月以降の新規登録・更新によるものと考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            脆弱性診断は、事業者数でも登録件数でも最も多い区分です。1社で複数の診断サービス（Web・ネットワーク・クラウドなど）を別々のサービス名で登録している例が多く、サービス名の数（349件）が事業者数（186社）の約1.9倍になっています。
          </p>
        </section>

        <section id="overlap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">複数の区分に掲載されている事業者と所在地（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            249社が5区分のうちいくつに掲載されているかを数えました。ペネトレーションテストは脆弱性診断の一部のため、区分数には含めていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">掲載区分数</th><th className="border border-slate-200 px-3 py-2 text-right">事業者数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1区分</td><td className="border border-slate-200 px-3 py-2 text-right">149</td><td className="border border-slate-200 px-3 py-2 text-right">59.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2区分</td><td className="border border-slate-200 px-3 py-2 text-right">63</td><td className="border border-slate-200 px-3 py-2 text-right">25.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3区分</td><td className="border border-slate-200 px-3 py-2 text-right">20</td><td className="border border-slate-200 px-3 py-2 text-right">8.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4区分</td><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2 text-right">4.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5区分すべて</td><td className="border border-slate-200 px-3 py-2 text-right">7</td><td className="border border-slate-200 px-3 py-2 text-right">2.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">249</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月18日掲載のリストによる）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1区分だけの149社の内訳は、脆弱性診断のみ91社、監査のみ30社、監視・運用のみ14社、機器検証のみ9社、デジタルフォレンジックのみ5社です。診断や監査に特化した会社が多い一方、複数の区分を登録している会社は、診断・監視・インシデント対応などを一体で提供していることがうかがえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            5区分すべてに掲載されている7社は、GMOサイバーセキュリティbyイエラエ株式会社、NRIセキュアテクノロジーズ株式会社、デロイトトーマツサイバー合同会社、株式会社NTTデータ先端技術、株式会社シーイーシー、株式会社セキュアイノベーション、株式会社ブロードバンドセキュリティです（順不同）。掲載区分の多さは提供サービスの幅を示すもので、会社の規模や品質、働きやすさの順位ではありません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">事業者所在地の分布</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">都道府県</th><th className="border border-slate-200 px-3 py-2 text-right">事業者数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">東京都</td><td className="border border-slate-200 px-3 py-2 text-right">189</td><td className="border border-slate-200 px-3 py-2 text-right">75.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">神奈川県</td><td className="border border-slate-200 px-3 py-2 text-right">16</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大阪府</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2 text-right">4.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">兵庫県</td><td className="border border-slate-200 px-3 py-2 text-right">7</td><td className="border border-slate-200 px-3 py-2 text-right">2.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他18道府県</td><td className="border border-slate-200 px-3 py-2 text-right">26</td><td className="border border-slate-200 px-3 py-2 text-right">10.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。リストの「事業者所在地」の都道府県で数えています。本社ではなく登録した事業所の所在地の場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            掲載事業者は22都道府県にありますが、4分の3が東京都です。地方で働きたい方は、リストで地元の事業者を確認したうえで、各社の採用ページで勤務地を確かめる方法が効率的です。勤務地とリモート勤務の扱いは会社ごとに異なります。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">台帳の登録件数の推移</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">時点</th><th className="border border-slate-200 px-3 py-2 text-right">監査</th><th className="border border-slate-200 px-3 py-2 text-right">脆弱性診断（うちペネトレ）</th><th className="border border-slate-200 px-3 py-2 text-right">フォレンジック</th><th className="border border-slate-200 px-3 py-2 text-right">監視・運用</th><th className="border border-slate-200 px-3 py-2 text-right">機器検証</th><th className="border border-slate-200 px-3 py-2 text-right">合計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2022年12月</td><td className="border border-slate-200 px-3 py-2 text-right">68</td><td className="border border-slate-200 px-3 py-2 text-right">122（—）</td><td className="border border-slate-200 px-3 py-2 text-right">31</td><td className="border border-slate-200 px-3 py-2 text-right">46</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">267</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2023年12月</td><td className="border border-slate-200 px-3 py-2 text-right">68</td><td className="border border-slate-200 px-3 py-2 text-right">135（—）</td><td className="border border-slate-200 px-3 py-2 text-right">38</td><td className="border border-slate-200 px-3 py-2 text-right">51</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2 text-right">300</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024年12月</td><td className="border border-slate-200 px-3 py-2 text-right">72</td><td className="border border-slate-200 px-3 py-2 text-right">159（12）</td><td className="border border-slate-200 px-3 py-2 text-right">39</td><td className="border border-slate-200 px-3 py-2 text-right">52</td><td className="border border-slate-200 px-3 py-2 text-right">17</td><td className="border border-slate-200 px-3 py-2 text-right">339</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025年12月</td><td className="border border-slate-200 px-3 py-2 text-right">82</td><td className="border border-slate-200 px-3 py-2 text-right">186（44）</td><td className="border border-slate-200 px-3 py-2 text-right">44</td><td className="border border-slate-200 px-3 py-2 text-right">52</td><td className="border border-slate-200 px-3 py-2 text-right">31</td><td className="border border-slate-200 px-3 py-2 text-right">395</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2026年10月</td><td className="border border-slate-200 px-3 py-2 text-right">86</td><td className="border border-slate-200 px-3 py-2 text-right">189（69）</td><td className="border border-slate-200 px-3 py-2 text-right">45</td><td className="border border-slate-200 px-3 py-2 text-right">56</td><td className="border border-slate-200 px-3 py-2 text-right">33</td><td className="border border-slate-200 px-3 py-2 text-right">409</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2026年12月18日掲載分（当サイト集計）</td><td className="border border-slate-200 px-3 py-2 text-right">88</td><td className="border border-slate-200 px-3 py-2 text-right">196（75）</td><td className="border border-slate-200 px-3 py-2 text-right">46</td><td className="border border-slate-200 px-3 py-2 text-right">57</td><td className="border border-slate-200 px-3 py-2 text-right">34</td><td className="border border-slate-200 px-3 py-2 text-right">421</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JASA「情報セキュリティサービス台帳の登録件数について」各時点。最終行は、IPAのリストから当サイトが数えた登録件数です。合計にペネトレーションテストは含みません。機器検証は2023年12月の公表から、ペネトレーションテストの件数は2024年12月の公表から記載されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            登録件数は2022年12月から2026年10月までに267件から409件へ増えています。特にペネトレーションテストのオプションありの登録は、2024年12月の12件から2026年10月の69件へ増えました。ただし、登録件数は制度の認知度や申請の状況にも左右されるため、市場規模や求人数を直接示すものではない点にご注意ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先としての分類と、基準が例示する資格</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報セキュリティサービス基準は、区分ごとに「専門性を有する者」を技術責任者として置くことを求めており、経済産業省の「取組の例示（令和7年3月版）」が、その専門性を満たすとみなせる資格を挙げています。転職先の区分を選ぶ際に、どの資格・経験が評価されやすいかの目安になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">主な仕事（当サイトの整理）</th><th className="border border-slate-200 px-3 py-2 text-left">例示されている資格（汎用資格／専門資格）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">情報セキュリティ監査</td><td className="border border-slate-200 px-3 py-2">監査人、セキュリティコンサルタント</td><td className="border border-slate-200 px-3 py-2">公認情報セキュリティ監査人、公認システム監査人、CISA、システム監査技術者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">脆弱性診断</td><td className="border border-slate-200 px-3 py-2">Web・ネットワークなどの診断員</td><td className="border border-slate-200 px-3 py-2">汎用：情報処理安全確保支援士、CISSP、CISA、CISM、GIAC／専門：CEH、OSCP、OSEP、OSWA、OSWE</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ペネトレーションテスト</td><td className="border border-slate-200 px-3 py-2">ペネトレーションテスター、レッドチーム</td><td className="border border-slate-200 px-3 py-2">OSCP、OSEP、CRTO、CRTP、CRTE、CRTM、GPEN、GWAPT、GCPN、GXPN</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デジタルフォレンジック</td><td className="border border-slate-200 px-3 py-2">インシデント調査、証拠保全・解析</td><td className="border border-slate-200 px-3 py-2">汎用：情報処理安全確保支援士、CISSP／専門：デジタル・フォレンジック資格（CDFP-B、CDFP-P、CDFP-M）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ監視・運用</td><td className="border border-slate-200 px-3 py-2">SOCアナリスト、マネージドサービスの運用</td><td className="border border-slate-200 px-3 py-2">汎用：情報処理安全確保支援士、CISA、CISM、CISSP、GIAC／専門：CND</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機器検証</td><td className="border border-slate-200 px-3 py-2">IoT機器・組込みシステムの検証</td><td className="border border-slate-200 px-3 py-2">汎用：情報処理安全確保支援士、CISM、CISSP、GIAC／専門：エンベデッドシステムスペシャリスト、CEH、CHFI、OSCP、GICSP、CDFP</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：経済産業省「情報セキュリティサービス基準 第4.1版」第3章、「技術及び品質の確保に資する取組の例示（令和7年3月版）」1. 資格要件の例示。「主な仕事」は基準の定義をもとに当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この資格要件は、事業者が技術責任者として置く要員に関するもので、個人の応募条件ではありません。また、脆弱性診断では、資格のほかに、JNSA・ISOG-J・OWASPなどの専門家コミュニティでの講師・リーダー経験や、過去3年間に合計5件以上の診断実績を持つ者も技術責任者の要件を満たすとされています。資格がなくても、診断の実務経験が評価の対象になることがわかります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            インフラ運用の経験がある方は監視・運用、Webアプリケーション開発の経験がある方は脆弱性診断、組込み開発の経験がある方は機器検証、内部監査やシステム監査の経験がある方は監査の区分と、これまでの経験に近い区分から会社を探すと、経験を説明しやすくなります。システム監査の仕事は<Link href="/knowledge/system-audit/" className="text-blue-600 hover:underline">システム監査とは</Link>でご説明しています。
          </p>
        </section>

        <section id="howto" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">リストを転職活動で使う手順</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><a href="https://www.ipa.go.jp/security/service_list.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IPAのページ</a>から、希望する区分のPDFを開きます（区分ごとに別のPDFです）。</li>
            <li>「サービスの概要」と「主たる顧客対象の分野・業種」を見て、自分の経験と近い会社を選びます。たとえば金融や公務の顧客が多い会社では、その業界のシステム経験を説明しやすくなります。</li>
            <li>「サービス名毎のURL」から各社のサービスページを開き、同じ会社の採用ページで募集職種・勤務地を確認します。リストには求人の有無は載っていません。</li>
            <li>「有効期限」を確認します。掲載期間は最長2年間で、期限が近い登録は更新されない場合があります。</li>
            <li>企業研究の進め方は<Link href="/knowledge/company-research/" className="text-blue-600 hover:underline">企業分析のやり方</Link>と同じです。上場企業であれば、有価証券報告書で従業員数や平均年間給与を確認できます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            リストに載っていない会社が劣るわけではありません。製品ベンダーやクラウド事業者、事業会社のセキュリティ部門（CSIRT）など、登録の対象外の働き方もあります。これらの選択肢は<Link href="/industry/security-industry/" className="text-blue-600 hover:underline">セキュリティ業界への転職ガイド</Link>で整理しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月18日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「情報セキュリティサービス基準適合サービスリスト」（最終更新日 2026年12月18日）：<a href="https://www.ipa.go.jp/security/service_list.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/service_list.html</a></li>
            <li>IPA 情報セキュリティ監査サービス（PDF・2026年12月18日掲載）：<a href="https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_1.pdf</a></li>
            <li>IPA 脆弱性診断サービス（PDF・2026年12月18日掲載）：<a href="https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_2.pdf</a></li>
            <li>IPA ペネトレーションテスト（侵入試験）サービス（PDF・2026年12月18日掲載）：<a href="https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_6.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_6.pdf</a></li>
            <li>IPA デジタルフォレンジックサービス（PDF・2026年12月18日掲載）：<a href="https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_3.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_3.pdf</a></li>
            <li>IPA セキュリティ監視・運用サービス（PDF・2026年12月18日掲載）：<a href="https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_4.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_4.pdf</a></li>
            <li>IPA 機器検証サービス（PDF・2026年12月18日掲載）：<a href="https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_5.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/ug65p90000019fc0-att/20261218_5.pdf</a></li>
            <li>経済産業省「情報セキュリティサービス審査登録制度」：<a href="https://www.meti.go.jp/policy/netsecurity/shinsatouroku/touroku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/shinsatouroku/touroku.html</a></li>
            <li>経済産業省「情報セキュリティサービス基準 第4.1版」（令和7年3月31日公表）：<a href="https://www.meti.go.jp/policy/netsecurity/shinsatouroku/zyouhoukizyun4_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/shinsatouroku/zyouhoukizyun4_1.pdf</a></li>
            <li>経済産業省「情報セキュリティサービスにおける技術及び品質の確保に資する取組の例示（令和7年3月版）」：<a href="https://www.meti.go.jp/policy/netsecurity/shinsatouroku/reiji_7.3.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/shinsatouroku/reiji_7.3.pdf</a></li>
            <li>日本セキュリティ監査協会（JASA）「情報セキュリティサービス基準審査登録制度」：<a href="https://sss-erc.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sss-erc.org/</a></li>
            <li>JASA「情報セキュリティサービス台帳の登録件数について（2022年12月時点）」：<a href="https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02022%e5%b9%b412%e6%9c%88/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02022%e5%b9%b412%e6%9c%88/</a></li>
            <li>JASA「情報セキュリティサービス台帳の登録件数について（2023年12月時点）」：<a href="https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02023%e5%b9%b412%e6%9c%88/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02023%e5%b9%b412%e6%9c%88/</a></li>
            <li>JASA「情報セキュリティサービス台帳の登録件数について（2024年12月時点）」：<a href="https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02024%e5%b9%b412%e6%9c%88/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02024%e5%b9%b412%e6%9c%88/</a></li>
            <li>JASA「情報セキュリティサービス台帳の登録件数について（2025年12月時点）」：<a href="https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02025%e5%b9%b412%e6%9c%88/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02025%e5%b9%b412%e6%9c%88/</a></li>
            <li>JASA「情報セキュリティサービス台帳の登録件数について（2026年10月時点）」：<a href="https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02026%e5%b9%b410%e6%9c%88/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sss-erc.org/update/%e5%8f%b0%e5%b8%b3%e3%81%ae%e7%99%bb%e9%8c%b2%e4%bb%b6%e6%95%b02026%e5%b9%b410%e6%9c%88/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "セキュリティ業界への転職ガイド", href: "/industry/security-industry/" },
              { name: "セキュリティエンジニア転職の進め方", href: "/skill/security/" },
              { name: "ホワイトハッカーとは", href: "/knowledge/white-hacker/" },
              { name: "CompTIA Security+", href: "/knowledge/comptia-security-plus/" },
              { name: "システム監査とは", href: "/knowledge/system-audit/" },
              { name: "企業分析のやり方", href: "/knowledge/company-research/" },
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
