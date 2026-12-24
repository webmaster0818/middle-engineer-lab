import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "セキュリティコンサルタントとは｜仕事内容・資格・年収を7社の募集要項で比較【2026年】";
const DESCRIPTION =
  "セキュリティコンサルタントとは、企業の情報セキュリティの課題を評価し、対策の立案と実行を支援する職種です。7社の公式の募集要項を当サイトが集計し、仕事内容、必須の経験、評価される資格、想定年収、なり方を整理しました。";
const URL = "/knowledge/security-consultant/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "work", label: "セキュリティコンサルタントの仕事内容" },
  { id: "position", label: "公的資料での位置づけ" },
  { id: "requirements", label: "応募に必要な経験" },
  { id: "cert", label: "評価される資格（募集要項の集計）" },
  { id: "salary", label: "年収の目安（募集要項の記載額）" },
  { id: "career", label: "エンジニアからの転職となり方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "セキュリティコンサルタントになるために必須の資格はありますか？",
    a: "当サイトが確認した7社の募集要項では、特定の資格の保有を必須条件とした会社はありませんでした。歓迎条件では、情報処理安全確保支援士とCISSPがそれぞれ6社で最も多く挙げられています。",
  },
  {
    q: "未経験からセキュリティコンサルタントになれますか？",
    a: "コンサルティングの経験を問わない求人や、若手はセキュリティ領域が未経験でも応募できる求人があります。ただし、確認した7社はいずれも、ITやセキュリティに関する何らかの業務経験を条件に挙げています。",
  },
  {
    q: "セキュリティエンジニアとの違いは何ですか？",
    a: "一般に、コンサルタントはリスクの評価や方針・体制づくりの支援、エンジニアは対策製品の導入や運用などの技術的な対応を主に担います。両方を担当する求人もあるため、募集要項の業務欄で確認する必要があります。",
  },
  {
    q: "セキュリティコンサルタントの年収はどのくらいですか？",
    a: "想定年収を掲載していた5社では、最も低い下限が400万円、最も高い上限が1,700万円でした。募集時の提示額であり、職種全体の平均年収ではありません。",
  },
];

export default function SecurityConsultantPage() {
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
          { name: "セキュリティコンサルタントとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">セキュリティコンサルタントとは｜仕事内容・必要な資格・年収・なり方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 募集要項・公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】セキュリティコンサルタントとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>セキュリティコンサルタントとは、企業の情報セキュリティの課題を評価し、対策の立案と実行を支援する職種です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・仕事内容：リスクの評価、ポリシーの策定、CSIRTなどの体制づくり、認証・基準への準拠支援が中心です。</li>
              <li>・資格：確認した7社に、資格の保有を必須とする会社はありませんでした。歓迎条件では情報処理安全確保支援士とCISSPが各6社で最多です。</li>
              <li>・年収：金額を掲載した5社の想定年収は、400万〜1,700万円の範囲です。</li>
              <li>・なり方：システムの構築・運用や、社内のセキュリティ担当の経験から応募できる求人があります。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは、セキュリティ専門会社とIT企業など7社の公式の募集要項を同じ項目で比較し、公的資料とあわせて職種の内容を説明します。募集要項は、各社の公式サイトから案内されている採用ページで確認しました。
          </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "7社の公式の募集要項（当サイト集計）",
            "IPA「ITSS+」「デジタルスキル標準」",
            "厚生労働省「賃金構造基本統計調査」",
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

        <section id="work" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">セキュリティコンサルタントの仕事内容</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事の内容は会社によって異なります。当サイトでは、7社の募集要項の業務欄を読み、共通する業務を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[9rem]">業務</th><th className="border border-slate-200 px-3 py-2 text-left">記載した会社</th><th className="border border-slate-200 px-3 py-2 text-left">募集要項の記載例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">リスク評価・アセスメント</td><td className="border border-slate-200 px-3 py-2">6社</td><td className="border border-slate-200 px-3 py-2">組織・システムに対するセキュリティ面でのアセスメント（NTTデータ先端技術）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ポリシー・規程の策定</td><td className="border border-slate-200 px-3 py-2">4社</td><td className="border border-slate-200 px-3 py-2">セキュリティ関連規程の策定・改定（三井物産セキュアディレクション）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CSIRTなどの組織の構築</td><td className="border border-slate-200 px-3 py-2">4社</td><td className="border border-slate-200 px-3 py-2">セキュリティ統括組織（CSIRT）の構築（SCSKセキュリティ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">認証・基準への準拠支援</td><td className="border border-slate-200 px-3 py-2">3社</td><td className="border border-slate-200 px-3 py-2">PCI DSS・ISMSなどの準拠支援（NTTデータ先端技術、ユービーセキュア）、PCI DSSの評価と取得支援（ブロードバンドセキュリティ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">教育・研修</td><td className="border border-slate-200 px-3 py-2">2社</td><td className="border border-slate-200 px-3 py-2">セキュリティ研修の実施（SCSKセキュリティ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月25日確認、7社。1社が複数の業務に該当します）。教育・研修は業務欄に記載がある会社だけを数えました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            リスクの評価から始め、方針やルール、体制づくりにつなげる業務が中心です。一方、ブロードバンドセキュリティの募集は、クレジットカード業界の基準であるPCI DSSの訪問評価（監査）が主な業務です。職種名が同じでも、戦略づくりが中心の求人と、基準への適合を評価する求人があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            MSOL Digitalは「手を動かす作業よりも、方針策定や運用支援、全体ルール作りに重きを置いたポジション」と説明しています。JSOLは、マルウェア対策やネットワークセキュリティ対策の提案・構築も業務例に挙げています。技術的な作業をどこまで担当するかは、応募前に確認が必要です。CSIRTの役割は<Link href="/knowledge/csirt/" className="text-blue-600 hover:underline">CSIRTの解説</Link>をご覧ください。
          </p>
        </section>

        <section id="position" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的資料での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            セキュリティコンサルタントという名称の国家資格や、公的に統一された職種の定義は、当サイトが確認した以下の資料では見つかりませんでした。ただし、IPA（情報処理推進機構）の資料から、近い役割を確認できます。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">ITSS+（セキュリティ領域）の17分野</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「ITSS+（プラス）セキュリティ領域」は、企業に必要なセキュリティ関連業務を17分野に整理しています。2022改訂版の表では、「デジタルシステムストラテジー」の分野の担当の例に「IT/セキュリティコンサルタント」が挙げられています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[9rem]">分野（戦略マネジメント層）</th><th className="border border-slate-200 px-3 py-2 text-left">タスクの例</th><th className="border border-slate-200 px-3 py-2 text-left">担当の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">デジタルシステムストラテジー</td><td className="border border-slate-200 px-3 py-2">デジタル事業戦略立案、システム企画、要件定義・仕様書作成、プロジェクトマネジメント</td><td className="border border-slate-200 px-3 py-2">IT企画部門、IT/セキュリティコンサルタントなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ統括</td><td className="border border-slate-200 px-3 py-2">セキュリティリスクアセスメント、ポリシー・ガイドラインの策定・管理・周知、インシデントハンドリング</td><td className="border border-slate-200 px-3 py-2">セキュリティ専門部門、CSIRTなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ監査</td><td className="border border-slate-200 px-3 py-2">セキュリティ監査、報告・助言</td><td className="border border-slate-200 px-3 py-2">監査部門、セキュリティベンダー・監査法人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「ITSS+『セキュリティ領域』2022改訂版」（Excel）の「分野×関連タスク」から、関連の深い3分野を当サイトが抜粋。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集要項にあるリスク評価やポリシー策定は、ITSS+では「セキュリティ統括」のタスクの例にあたります。コンサルタントは、本来は顧客企業の専門部門が担う業務を、社外から支援する役割と整理できます（当サイトの整理）。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">デジタルスキル標準の2つのロール</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「デジタルスキル標準 ver.2.0」（2026年4月）は、サイバーセキュリティの役割を、マネジメント系とテクノロジー系の2つに分けています。DXを推進する企業の人材を対象とした分類ですが、求められるスキルの違いを知る参考になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[12rem]">スキル項目</th><th className="border border-slate-200 px-3 py-2 text-left">サイバーセキュリティマネージャー</th><th className="border border-slate-200 px-3 py-2 text-left">サイバーセキュリティエンジニア</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ体制構築・運営</td><td className="border border-slate-200 px-3 py-2">a</td><td className="border border-slate-200 px-3 py-2">c</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティマネジメント</td><td className="border border-slate-200 px-3 py-2">a</td><td className="border border-slate-200 px-3 py-2">b</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">インシデント対応と事業継続</td><td className="border border-slate-200 px-3 py-2">a</td><td className="border border-slate-200 px-3 py-2">b</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プライバシー保護</td><td className="border border-slate-200 px-3 py-2">a</td><td className="border border-slate-200 px-3 py-2">b</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュア設計・開発・構築</td><td className="border border-slate-200 px-3 py-2">b</td><td className="border border-slate-200 px-3 py-2">a</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ運用・保守・監視</td><td className="border border-slate-200 px-3 py-2">b</td><td className="border border-slate-200 px-3 py-2">a</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「デジタルスキル標準 ver.2.0」130・131ページ。a＝高い実践力と専門性が必要、b＝一定の実践力と専門性が必要、c＝説明可能なレベルで理解が必要。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            リスクの評価や対策の実施体制の検討を担うマネージャーのほうが、上の募集要項の業務に近い役割です。マネージャーでも、設計・開発・運用などの技術の項目は「一定の実践力と専門性が必要」とされています。
          </p>
        </section>

        <section id="requirements" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募に必要な経験</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            7社の募集要項の必須条件を、同じ項目で比較します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[11rem]">会社</th><th className="border border-slate-200 px-3 py-2 text-left">必須とされる経験（要約）</th><th className="border border-slate-200 px-3 py-2 text-left">未経験に関する記載</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">NTTデータ先端技術</td><td className="border border-slate-200 px-3 py-2">システムの構築・運用の実務、またはISMS・PCI DSSなどの認証規格・監査の実務</td><td className="border border-slate-200 px-3 py-2">コンサルタントとしての業務経験の有無は問わない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">三井物産セキュアディレクション</td><td className="border border-slate-200 px-3 py-2">セキュリティの実装・運用・コンサルティングのいずれか、資料作成のスキルなど</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ユービーセキュア</td><td className="border border-slate-200 px-3 py-2">ITコンサルタント、ITエンジニア、自社の担当者としてPCI DSSやISMSなどに関わった経験</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SCSKセキュリティ</td><td className="border border-slate-200 px-3 py-2">要件定義、コンサルティング、セキュリティ領域のいずれか</td><td className="border border-slate-200 px-3 py-2">若手はセキュリティ領域が未経験でも可</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブロードバンドセキュリティ（アシスタント）</td><td className="border border-slate-200 px-3 py-2">IT関連業務1年以上、セキュリティ資格の取得への意欲など</td><td className="border border-slate-200 px-3 py-2">求人名に「未経験からのキャリアチェンジも歓迎」と記載。評価人の資格を取得する前はアシスタントとして従事</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JSOL</td><td className="border border-slate-200 px-3 py-2">セキュリティ領域のコンサルティング・導入、またはサイバー攻撃への対策の実施</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MSOL Digital</td><td className="border border-slate-200 px-3 py-2">事業会社での社内セキュリティの導入・運用と、IDaaS・EDRなどの導入（各半年以上）</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項（2026年12月25日確認）。必須条件の全文ではなく、当サイトによる要約です。「—」は該当する記載を確認できなかったことを示します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンサルティングの経験だけを必須とする会社はありませんでした。システムの構築・運用や、社内のセキュリティ担当としての経験から応募できる求人が含まれています。三井物産セキュアディレクションとMSOL Digitalは、提案書やポリシーなどの文書を作成する能力も必須条件に挙げています。
          </p>
        </section>

        <section id="cert" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">評価される資格（募集要項の集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            7社のうち、特定の資格の保有を必須条件とした会社はありませんでした。6社は歓迎条件に資格名を挙げています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[12rem]">資格</th><th className="border border-slate-200 px-3 py-2 text-left">歓迎条件に挙げた会社</th><th className="border border-slate-200 px-3 py-2 text-left">性質</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">情報処理安全確保支援士</td><td className="border border-slate-200 px-3 py-2">6社</td><td className="border border-slate-200 px-3 py-2">国家資格</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CISSP</td><td className="border border-slate-200 px-3 py-2">6社</td><td className="border border-slate-200 px-3 py-2">ISC2の認定資格</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CISM</td><td className="border border-slate-200 px-3 py-2">5社</td><td className="border border-slate-200 px-3 py-2">ISACAの認定資格</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CISA</td><td className="border border-slate-200 px-3 py-2">4社</td><td className="border border-slate-200 px-3 py-2">ISACAの認定資格</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">システム監査技術者</td><td className="border border-slate-200 px-3 py-2">2社</td><td className="border border-slate-200 px-3 py-2">国家試験</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AWSなどのベンダー資格</td><td className="border border-slate-200 px-3 py-2">2社</td><td className="border border-slate-200 px-3 py-2">各社の認定資格</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月25日確認、7社）。1社だけが挙げた資格は、GIAC、SSCP、CCSP、PMP、PCI DSSの評価人（QSA）、ISO関連の審査員、公認情報セキュリティ監査人、プロジェクトマネージャ試験、ネットワークスペシャリスト試験などです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            JSOLは歓迎条件に資格名を挙げていませんが、情報処理安全確保支援士やCISSPなどの取得を支援すると記載しています。この2資格は、7社すべての募集要項に登場します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集要項では、技術と管理の両方を扱う資格に加え、CISAやシステム監査技術者など監査に関する資格も挙げられています。試験の内容や費用は<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士</Link>と<Link href="/cert/cissp/" className="text-blue-600 hover:underline">CISSP</Link>の解説をご覧ください。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収の目安（募集要項の記載額）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            想定年収を掲載していた5社の金額は次のとおりです。残りの2社（三井物産セキュアディレクション、ユービーセキュア）は「非公開」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[11rem]">会社</th><th className="border border-slate-200 px-3 py-2 text-left">想定年収</th><th className="border border-slate-200 px-3 py-2 text-left">残業代の扱いなど</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">JSOL</td><td className="border border-slate-200 px-3 py-2">780万〜1,700万円</td><td className="border border-slate-200 px-3 py-2">時間外勤務手当30時間相当を含む。上限は課長職等級を想定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SCSKセキュリティ</td><td className="border border-slate-200 px-3 py-2">500万〜1,300万円</td><td className="border border-slate-200 px-3 py-2">基本給とは別に固定残業手当（月34時間分）の記載あり</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">NTTデータ先端技術</td><td className="border border-slate-200 px-3 py-2">450万〜1,200万円</td><td className="border border-slate-200 px-3 py-2">残業30時間分を含む職能給。リーダークラスは600万円から</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MSOL Digital</td><td className="border border-slate-200 px-3 py-2">500万〜1,000万円</td><td className="border border-slate-200 px-3 py-2">固定時間外割増手当（30時間分）を含む</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブロードバンドセキュリティ（アシスタント）</td><td className="border border-slate-200 px-3 py-2">400万〜750万円</td><td className="border border-slate-200 px-3 py-2">固定残業代（月20時間分）を含む</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の募集要項（2026年12月25日確認）。SCSKセキュリティは「予定年収」の表記です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            5社の中央値は、下限が500万円、上限が1,200万円です。件数が少なく、募集時の提示額であるため、職種全体の平均年収を示すものではありません。含まれる残業時間も20〜34時間と異なるため、金額だけでなく条件もあわせて比較する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査（令和7年・職種第1表）には、「セキュリティ」を名称に含む職種がありません。IT関連の技術者の区分は「システムコンサルタント・設計者」「ソフトウェア作成者」「その他の情報処理・通信技術者」であり、この表からセキュリティコンサルタントだけの賃金を確認することはできません。近い職種の統計は<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントの解説</Link>に掲載しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアからの転職となり方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            7社の必須条件をもとに、現在の経験と結びつけやすい応募先を整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left min-w-[9rem]">現在の経験</th><th className="border border-slate-200 px-3 py-2 text-left">合致する条件の例</th><th className="border border-slate-200 px-3 py-2 text-left">応募前に補いたい内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">インフラの構築・運用</td><td className="border border-slate-200 px-3 py-2">システムの構築・運用の実務（NTTデータ先端技術）</td><td className="border border-slate-200 px-3 py-2">リスク評価の進め方、報告書の作成</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発・要件定義</td><td className="border border-slate-200 px-3 py-2">システム開発・インフラ構築の要件定義（SCSKセキュリティ）</td><td className="border border-slate-200 px-3 py-2">セキュリティの基準、ポリシーの知識</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社内のセキュリティ担当</td><td className="border border-slate-200 px-3 py-2">社内セキュリティの導入・運用（MSOL Digital）</td><td className="border border-slate-200 px-3 py-2">複数の企業への提案、顧客への説明</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ISMS・PCI DSSの担当</td><td className="border border-slate-200 px-3 py-2">ISMS・PCI DSSなどに関わった経験（ユービーセキュア）</td><td className="border border-slate-200 px-3 py-2">クラウドなど技術面の知識</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">「合致する条件の例」は各社の募集要項、ほかの列は当サイトの整理です。応募の可否を保証するものではありません。</p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>担当したい領域を決める</strong>：戦略・体制づくり、基準への準拠支援、技術対策の導入のうち、経験に近いものを選びます。</li>
            <li><strong>経験を業務の言葉で整理する</strong>：障害対応、権限管理、監査対応、規程の作成などを、課題・対応・結果の順に職務経歴書へ書きます。</li>
            <li><strong>資格で知識を示す</strong>：募集要項で多く挙げられた資格から、経験と受験・認定の条件に合うものを選びます。</li>
            <li><strong>募集要項の業務欄を確認する</strong>：職種名だけで判断せず、監査・提案・導入の割合、客先常駐の有無、残業代の扱いを確認します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            応募先を探す際は、IPAの公的リストをもとにした<Link href="/knowledge/security-companies/" className="text-blue-600 hover:underline">セキュリティ会社の一覧の見方</Link>も参考になります。監査の業務に関心がある方は、<Link href="/knowledge/system-audit/" className="text-blue-600 hover:underline">システム監査の解説</Link>をご覧ください。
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
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>NTTデータ先端技術 募集要項：<a href="https://hrmos.co/pages/intellilink/jobs/03_01_01" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/intellilink/jobs/03_01_01</a></li>
            <li>NTTデータ先端技術 公式サイト（求人一覧への案内）：<a href="https://www.intellilink.co.jp/recruit.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.intellilink.co.jp/recruit.aspx</a></li>
            <li>三井物産セキュアディレクション 募集要項：<a href="https://hrmos.co/pages/mbsd-recruit/jobs/V0000002" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/mbsd-recruit/jobs/V0000002</a></li>
            <li>三井物産セキュアディレクション 公式サイト（求人一覧への案内）：<a href="https://www.mbsd.jp/recruit/career/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mbsd.jp/recruit/career/</a></li>
            <li>ユービーセキュア 募集要項：<a href="https://hrmos.co/pages/ubsecure/jobs/20000-01aa" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/ubsecure/jobs/20000-01aa</a></li>
            <li>ユービーセキュア 公式サイト（求人一覧への案内）：<a href="https://www.ubsecure.jp/recruit/career" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ubsecure.jp/recruit/career</a></li>
            <li>SCSKセキュリティ 募集要項：<a href="https://hrmos.co/pages/scsksec-recruit/jobs/0000005" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/scsksec-recruit/jobs/0000005</a></li>
            <li>SCSKセキュリティ 公式サイト（求人一覧への案内）：<a href="https://www.scsksecurity.co.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.scsksecurity.co.jp/</a></li>
            <li>ブロードバンドセキュリティ 募集要項：<a href="https://hrmos.co/pages/bbsec/jobs/SC02" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/bbsec/jobs/SC02</a></li>
            <li>ブロードバンドセキュリティ 公式サイト（求人一覧への案内）：<a href="https://www.bbsec.co.jp/recruit/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bbsec.co.jp/recruit/index.html</a></li>
            <li>JSOL 募集要項：<a href="https://hrmos.co/pages/jsol/jobs/25-005000101" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/jsol/jobs/25-005000101</a></li>
            <li>JSOL 公式サイト（求人一覧への案内）：<a href="https://career-jsol-recruit.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-jsol-recruit.com/</a></li>
            <li>MSOL Digital 募集要項：<a href="https://hrmos.co/pages/msoldigi/jobs/2129136725085995024" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/msoldigi/jobs/2129136725085995024</a></li>
            <li>MSOL Digital 公式サイト（求人一覧への案内）：<a href="https://www.msoldigi.com/recruit" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.msoldigi.com/recruit</a></li>
            <li>IPA ITSS+（プラス）セキュリティ領域：<a href="https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itssplus/security.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itssplus/security.html</a></li>
            <li>IPA ITSS+「セキュリティ領域」2022改訂版（Excel）：<a href="https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itssplus/ps6vr70000001hs8-att/000058688.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itssplus/ps6vr70000001hs8-att/000058688.xlsx</a></li>
            <li>IPA デジタルスキル標準 ver.2.0（PDF）：<a href="https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf</a></li>
            <li>厚生労働省 令和7年賃金構造基本統計調査（職種）第1表：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</a></li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">募集要項は、募集の終了や条件の変更により、掲載内容が変わることがあります。応募前に最新の内容をご確認ください。NTTデータ先端技術の募集は、2027年4月以降の入社を対象としています。</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "セキュリティ会社の一覧の見方", href: "/knowledge/security-companies/" },
              { name: "ITコンサルタントとは", href: "/knowledge/it-consultant/" },
              { name: "ホワイトハッカーとは", href: "/knowledge/white-hacker/" },
              { name: "情報処理安全確保支援士", href: "/cert/security-specialist/" },
              { name: "CISSP", href: "/cert/cissp/" },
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
