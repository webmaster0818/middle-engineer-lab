import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AIガバナンスとは？国の定義と14の行動目標、法規制の動き（2026年12月の新制度案）まで公式資料で整理【2026年】";
const DESCRIPTION =
  "AIガバナンスの意味を、総務省・経済産業省のAI事業者ガイドライン（第1.2版）の定義で説明します。14の行動目標、点検項目、国のガイドライン21件の分類、2026年12月に公表された新しい法制度の案、EU AI法の適用時期も整理しました。";
const URL = "/knowledge/ai-governance/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "AIガバナンスの定義" },
  { id: "goals", label: "進め方：6段階と14の行動目標" },
  { id: "checklist", label: "自社の取り組みを点検する9項目" },
  { id: "roles", label: "開発者・提供者・利用者で異なる役割" },
  { id: "law", label: "法律・指針・ガイドラインの関係と、2026年12月の新制度案" },
  { id: "guidelines", label: "国のAI関連ガイドライン21件の分類" },
  { id: "overseas", label: "海外の規制と国際規格" },
  { id: "start", label: "企業が始めるときの手順" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AIガバナンスとは簡単に言うと何ですか？",
    a: "AIのリスクを受け入れられる水準に抑えながら、便益を最大にするための社内外の仕組みづくりと運用のことです。方針の策定、リスクの評価、教育、記録、見直しなどが含まれます。",
  },
  {
    q: "AIガバナンスは法律で義務付けられていますか？",
    a: "2026年12月28日時点で、一般の企業に罰則付きで義務付ける日本の法律はありません。AI法は活用事業者の責務を定めていますが、罰則はありません。高性能なAIサービスの提供者に限って義務を設ける案が、2026年12月に公表されています。",
  },
  {
    q: "AIガバナンスとAIセキュリティの違いは何ですか？",
    a: "AIセキュリティは、不正な操作や情報の漏えいなどからAIを守る取り組みです。AIガバナンスはより広く、公平性、プライバシー、透明性、説明責任、教育などを含めた管理の仕組み全体を指します。",
  },
  {
    q: "生成AIを社内で使うだけの会社にも関係がありますか？",
    a: "関係があります。AI事業者ガイドラインは、事業活動でAIサービスを使う事業者を「AI利用者」とし、適正な利用、個人情報の不適切な入力の防止、規約の遵守などを重要事項に挙げています。",
  },
  {
    q: "最初に読む資料は何がよいですか？",
    a: "AI事業者ガイドラインの本編（概要）とチェックリスト（別添7）です。いずれも総務省のページから無料で入手できます。",
  },
];

export default function AiGovernancePage() {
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
          { name: "AIガバナンスとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AIガバナンスとは？国の定義と14の行動目標、法規制の動きを公式資料で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AIガバナンスとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AIガバナンスとは、AIの利用で生じるリスクを関係者が受け入れられる水準に抑えながら、得られる便益を最大にするための、技術・組織・社会の仕組みづくりと運用のことです。総務省と経済産業省の「AI事業者ガイドライン（第1.2版）」（2026年3月31日）が、国内の統一的な指針として示しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・進め方は「環境・リスク分析、ゴール設定、システムデザイン、運用、評価、再分析」の6段階で、行動目標は14項目です</li>
              <li>・ガイドラインに法的な義務はありません。AI法の責務規定にも罰則はありません</li>
              <li>・2026年12月18日に、高性能なAIサービスの提供者に限って法的義務を設ける案が公表され、2027年1月17日まで意見が募集されています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、総務省・経済産業省・内閣府・欧州委員会の公表資料を2026年12月28日に確認して作成しました。法制度の案は今後変わる可能性があります。
          </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編・別添・チェックリスト",
            "内閣府「AI法」「適正性確保に関する指針」「ガイドライン等一覧」",
            "内閣府「制度の在り方検討ワーキンググループとりまとめ（案）」",
            "欧州委員会「AI Act」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">AIガバナンスの定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI事業者ガイドライン（第1.2版）は、AIガバナンスを次のように定義しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            AI の利活用によって生じるリスクをステークホルダーにとって受容可能な水準で管理しつつ、そこからもたらされる正のインパクト（便益）を最大化することを目的とする、ステークホルダーによる技術的、組織的、及び社会的システムの設計並びに運用。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            リスクをなくすことではなく、受け入れられる水準で管理することが目的とされている点が特徴です。ガイドラインは、AIガバナンスの構築を単なるコストではなく、中長期的な発展を志向した先行投資と捉えることが重要だとし、経営層の責任が大きいと述べています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            近い言葉に「AIセキュリティ」があります。AIセキュリティは不正な操作や情報の漏えいからAIを守る取り組みで、ガイドラインの共通の指針では10項目のうちの1つに位置付けられます。詳しくは<Link href="/knowledge/ai-security/" className="text-blue-600 hover:underline">AIセキュリティとは</Link>をご覧ください。
          </p>
        </section>

        <section id="goals" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">進め方：6段階と14の行動目標</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ガイドラインは、社会や技術の変化に合わせて見直しを続ける「アジャイル・ガバナンス」の実践を重視しています。別添資料には、経営層のもとで取り組む行動目標が14項目挙げられています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">段階</th><th className="border border-slate-200 px-3 py-2 text-left">行動目標</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1. 環境・リスク分析</td><td className="border border-slate-200 px-3 py-2">1-1 便益・リスクの理解／1-2 AIの社会的な受容の理解／1-3 自社のAI習熟度の理解</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2. ゴール設定</td><td className="border border-slate-200 px-3 py-2">2-1 AIガバナンス・ゴールの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3. システムデザイン</td><td className="border border-slate-200 px-3 py-2">3-1 ゴールとの乖離の評価と対応の必須化／3-2 人材のリテラシー向上／3-3 主体間・部門間の協力／3-4 予防・早期対応によるインシデント負担の軽減</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4. 運用</td><td className="border border-slate-200 px-3 py-2">4-1 AIマネジメントシステムの運用状況を説明できる状態の確保／4-2 個々のAIシステムの運用状況を説明できる状態の確保／4-3 実践状況の積極的な開示の検討</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5. 評価</td><td className="border border-slate-200 px-3 py-2">5-1 AIマネジメントシステムの機能の検証／5-2 社外の関係者の意見の検討</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6. 環境・リスクの再分析</td><td className="border border-slate-200 px-3 py-2">6-1 1-1〜1-3の適時の再実施</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AI事業者ガイドライン（第1.2版）別添 表6「行動目標一覧」。項目名は当サイトが一部を短くしています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2-1の「AIガバナンス・ゴール」は、「AIポリシー」などと呼ばれる自社の取組方針を指します。リスクが軽微などの理由でゴールを設定しない場合でも、行動目標3から5の取り組みを適宜行うことが期待されるとしています。
          </p>
        </section>

        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自社の取り組みを点検する9項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ガイドラインの別添7には、全ての事業者向けのチェックリストが用意されています。9つの問いを当サイトが要約しました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>人間中心の考え方にもとづき、人権を侵すことがないようにしているか</li>
            <li>生命・身体・財産、精神、環境に危害を及ぼさないよう、安全性を確保しているか</li>
            <li>バイアスをなくすよう留意し、残るバイアスが許容できるかを評価しているか</li>
            <li>プライバシーを尊重・保護し、関係法令を守っているか</li>
            <li>不正操作で意図しない変更や停止が起きないよう、セキュリティを確保しているか</li>
            <li>AIやサービスの情報を、合理的で技術的に可能な範囲で関係者に提供しているか</li>
            <li>データの出所やリスクへの対応状況などについて、合理的な範囲で説明責任を果たしているか</li>
            <li>AIガバナンスやプライバシーに関するポリシー等を策定しているか</li>
            <li>上記を実現するため、自社の状況に応じた具体的な方法を検討しているか</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ別添7には、具体的な方法を検討するためのワークシート（Excel）もあり、総務省のページから入手できます。
          </p>
        </section>

        <section id="roles" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発者・提供者・利用者で異なる役割</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ガイドラインは、AIに関わる事業者を3つに分けています。1つの会社が複数の役割を兼ねる場合もあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">該当する事業者</th><th className="border border-slate-200 px-3 py-2 text-left">役割の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">AI開発者</td><td className="border border-slate-200 px-3 py-2">AIシステムを開発する事業者（研究開発を含む）</td><td className="border border-slate-200 px-3 py-2">適切なデータの学習、バイアスへの配慮、開発情報の文書化</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AI提供者</td><td className="border border-slate-200 px-3 py-2">AIを製品や業務に組み込み、サービスとして提供する事業者</td><td className="border border-slate-200 px-3 py-2">適正利用に資する提供、脆弱性への対応、サービス規約等の文書化</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AI利用者</td><td className="border border-slate-200 px-3 py-2">事業活動でAIシステムやサービスを使う事業者</td><td className="border border-slate-200 px-3 py-2">安全を考慮した適正利用、個人情報の不適切な入力の防止、規約の遵守</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">AI事業者ガイドライン（第1.2版）本編の定義と表1をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            社外の生成AIサービスを業務で使うだけの会社も「AI利用者」に当たります。表1でAI利用者に固有の重要事項とされているのは、安全性・公平性・プライバシー・セキュリティ・透明性・アカウンタビリティの6分野、7項目です。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法律・指針・ガイドラインの関係と、2026年12月の新制度案</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国内のルールは、法律、国の指針、分野ごとのガイドラインの順に具体的になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">時期</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">罰則</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">AI法（令和7年法律第53号）</td><td className="border border-slate-200 px-3 py-2">2025年6月4日公布、9月1日全面施行</td><td className="border border-slate-200 px-3 py-2">活用事業者に、国の施策への協力などの責務を定める（第7条）</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">適正性確保に関する指針</td><td className="border border-slate-200 px-3 py-2">2025年12月19日 人工知能戦略本部決定</td><td className="border border-slate-200 px-3 py-2">AI法第13条にもとづく指針。事業者にAIガバナンスの構築・運用・継続改善を求める</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AI事業者ガイドライン（第1.2版）</td><td className="border border-slate-200 px-3 py-2">2026年3月31日</td><td className="border border-slate-200 px-3 py-2">開発者・提供者・利用者の取り組みを示す</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">制度の在り方検討WG とりまとめ（案）</td><td className="border border-slate-200 px-3 py-2">2026年12月18日 意見募集開始</td><td className="border border-slate-200 px-3 py-2">高性能なAIサービスの提供者に限り、法律上の義務を設ける案</td><td className="border border-slate-200 px-3 py-2">案の段階（命令違反などへの罰則を提案）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            とりまとめ（案）は、サイバー攻撃への悪用やAIの予期せぬ挙動など、社会全体に重大な悪影響を及ぼすリスクを対象としています。主な内容は、安全を確保する措置の義務、重大な悪影響が発生した場合の国への報告義務、国による勧告・命令、報告義務違反や命令違反への罰則です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            対象は、高性能なAIを用い、国内で一定の利用実態があるサービスの提供者に限るとされています。他社のAIを自社サービスに組み込む企業に、上流の事業者と同じ義務を一律に課すべきではないとの考え方も示されました。それ以外の企業には、改定が見込まれるガイドラインなどで対応する方針です。意見募集は2027年1月17日11時までです。
          </p>
        </section>

        <section id="guidelines" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国のAI関連ガイドライン21件の分類</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            内閣府は、各府省庁のAI関連ガイドライン等を一覧で公開しています。2026年12月28日時点で掲載されている21件を、一覧の分野区分ごとに当サイトが集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分野</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-left">主な文書</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">知的財産</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2">AIと著作権に関する考え方について（文化庁）など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ・個人情報</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">AIのセキュリティ確保のための技術的対策に係るガイドライン（総務省）など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">責任・法的整理</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">AI利活用における民事責任の解釈適用に関する手引き（経済産業省）など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">契約</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">AIの利用・開発に関する契約チェックリスト（経済産業省）など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">行政</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">生成AIの調達・利活用に係るガイドライン（デジタル庁）など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">教育</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">初等中等教育段階における生成AIの利活用に関するガイドライン（文部科学省）など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他（各1件）</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2">基本・入門・科学研究・医療・法務・農業・プラント・コンテンツ産業</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（内閣府「人工知能に関する各府省庁等のガイドライン等一覧」）。21件のうち8件は令和8年（2026年）に策定または改定されたものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            全業種に共通する基本の文書はAI事業者ガイドラインです。まず本編とチェックリストを読み、契約・個人情報・自社の業種に関わる文書を加えていくと、確認の範囲を絞りやすくなります。
          </p>
        </section>

        <section id="overseas" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">海外の規制と国際規格</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            EU向けにAIを提供する企業は、EU AI法の対象になる場合があります。欧州委員会の説明による適用時期は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">適用日</th><th className="border border-slate-200 px-3 py-2 text-left">対象</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2025年2月2日</td><td className="border border-slate-200 px-3 py-2">禁止されるAIの利用、AIリテラシーの義務</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025年8月2日</td><td className="border border-slate-200 px-3 py-2">ガバナンスの規定、汎用AIモデルの義務</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2026年8月2日</td><td className="border border-slate-200 px-3 py-2">一部を除く規定の適用開始</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2027年12月2日</td><td className="border border-slate-200 px-3 py-2">雇用・教育・重要インフラなど、特定分野の高リスクAIの規定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2028年8月2日</td><td className="border border-slate-200 px-3 py-2">製品に組み込まれる高リスクAIの規定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：欧州委員会「AI Act」（2026年12月28日確認）。高リスクAIの時期は、2026年7月27日に発効した簡素化の改正で延期された後の日付です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国際規格では、AIマネジメントシステムの規格「ISO/IEC 42001」（2023年）があります。内閣府の一覧にも、国際的な規範・規格の1つとして掲載されています。
          </p>
        </section>

        <section id="start" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業が始めるときの手順</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ガイドラインの行動目標をもとに、AIを利用する側の企業が着手する順番を当サイトが整理しました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>社内で使っているAIサービスと、入力しているデータを一覧にする（1-1）</li>
            <li>影響の大きい用途を選び、起こり得る不利益を書き出す（1-1・1-2）</li>
            <li>利用方針を決め、禁止事項・入力してよい情報・責任者を明記する（2-1）</li>
            <li>出力を人が確認する場面と、問題が起きたときの連絡先を決める（3-1・3-4）</li>
            <li>担当者と利用者への教育を行う（3-2）</li>
            <li>利用状況を記録し、方針と合っているかを定期的に見直す（4-1・5-1・6-1）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアが関わる場面としては、権限の設計、入出力の記録、評価用データの整備、脆弱性への対応などが考えられます。関連する職種は<Link href="/knowledge/ai-consultant/" className="text-blue-600 hover:underline">AIコンサルタント</Link>・<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニア</Link>、監査の考え方は<Link href="/knowledge/system-audit/" className="text-blue-600 hover:underline">システム監査とは</Link>で扱っています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省「AI事業者ガイドライン」掲載ページ：<a href="https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html</a></li>
            <li>AI事業者ガイドライン（第1.2版）本編：<a href="https://www.soumu.go.jp/main_content/001064279.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001064279.pdf</a></li>
            <li>同 別添：<a href="https://www.soumu.go.jp/main_content/001064286.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001064286.pdf</a></li>
            <li>同 チェックリスト（別添7）：<a href="https://www.soumu.go.jp/main_content/001064289.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001064289.pdf</a></li>
            <li>e-Gov法令検索「人工知能関連技術の研究開発及び活用の推進に関する法律」：<a href="https://laws.e-gov.go.jp/law/507AC0000000053" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/507AC0000000053</a></li>
            <li>内閣府「AI法」：<a href="https://www8.cao.go.jp/cstp/ai/ai_act/ai_act.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www8.cao.go.jp/cstp/ai/ai_act/ai_act.html</a></li>
            <li>内閣府「適正性確保に関する指針」・ガイドライン等一覧：<a href="https://www8.cao.go.jp/cstp/ai/ai_guideline/ai_guideline.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www8.cao.go.jp/cstp/ai/ai_guideline/ai_guideline.html</a></li>
            <li>内閣府「制度の在り方検討ワーキンググループとりまとめ（案）に関する御意見の募集について」：<a href="https://www8.cao.go.jp/cstp/stmain/20261218ai.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www8.cao.go.jp/cstp/stmain/20261218ai.html</a></li>
            <li>欧州委員会「AI Act」：<a href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AIセキュリティとは", href: "/knowledge/ai-security/" },
              { name: "AIのデメリット", href: "/knowledge/ai-disadvantages/" },
              { name: "AIコンサルタントとは", href: "/knowledge/ai-consultant/" },
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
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
