import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AI駆動開発とは｜意味・利用状況・主なツールと注意点【2026年】";
const DESCRIPTION =
  "AI駆動開発は、AIが設計やコードの候補を生成し、人が評価して改善を繰り返す開発の進め方です。Stack Overflow調査2025ではAIツールを使う・使う予定の開発者が84％、IPAの調査では生成AIを導入した企業が44.0％でした。主なツールの料金と注意点も整理しました。";
const URL = "/knowledge/ai-driven-development/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "AI駆動開発の意味と定義の状況" },
  { id: "process", label: "開発工程ごとのAIの使われ方（当サイト集計）" },
  { id: "developers", label: "開発者の利用状況：Stack Overflow調査とDORA" },
  { id: "companies", label: "日本企業の導入状況：IPA「DX動向2026」" },
  { id: "tools", label: "主なツールの位置づけと料金（当サイト集計）" },
  { id: "risks", label: "品質・セキュリティ・著作権・機密情報の注意点" },
  { id: "career", label: "30〜40代エンジニアにとっての意味（当サイトの整理）" },
  { id: "related", label: "関連する記事" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AI駆動開発に公式の定義はありますか？",
    a: "当サイトが2026年11月29日に確認した範囲では、法令や国の指針で統一的に定められた定義は見当たりませんでした。内閣府規制改革推進会議のデジタル・AIワーキング・グループに専門委員が提出した提言（2026年4月16日）では、AIが設計やコードなどの候補を生成し、評価とフィードバックによる改善を繰り返しながら最適化を目指す開発体系を「AI駆動開発」と呼んでいます。これは提言の中での定義であり、政府全体の公式な定義ではありません。企業や媒体によって指す範囲が異なるため、本記事では当サイトの整理として定義をご説明しています。",
  },
  {
    q: "AI駆動開発とAIコーディング支援（コード補完）は同じものですか？",
    a: "当サイトでは、コード補完やチャットでの質問のように、人が書くコードをAIが補助する使い方を「AIコーディング支援」、AIが複数のファイルを読み、編集やコマンドの実行まで進める使い方を「コーディングエージェント」と分けて扱っています。AI駆動開発は、これらを要件定義からテスト・運用までの工程に組み込み、AIの出力を人が評価する前提で開発の進め方そのものを組み立て直すことを指す、より広い言葉として使われています。",
  },
  {
    q: "どのくらいの開発者がAIツールを使っていますか？",
    a: "Stack Overflow Developer Survey 2025では、開発の過程でAIツールを使っている、または使う予定の回答者が84％でした（n=33,662）。毎日使っている回答者は47.1％で、プロの開発者に限ると50.6％です。Google CloudのDORAが公表した2025年の調査では、回答者の90％が仕事でAIを使っていると報告されています。ただし、どちらも任意参加の調査であり、開発者全体を無作為に抽出したものではない点にご注意ください。",
  },
  {
    q: "AIが書いたコードはそのまま使ってよいですか？",
    a: "そのまま使うことはおすすめしません。Stack Overflow Developer Survey 2025では、AIツールの出力の正確さを「信頼していない」回答者（45.7％）が「信頼している」回答者（32.7％）を上回り、不満として最も多かったのは「ほぼ正しいが完全ではない解決策」（66％）でした。総務省・経済産業省の「AI事業者ガイドライン（第1.2版）」もAI利用者に対して安全を考慮した適正利用やセキュリティ対策を求めています。レビューとテストを通してから取り込む運用が前提になります。",
  },
  {
    q: "AIが生成したコードに著作権の問題はありますか？",
    a: "文化審議会著作権分科会法制度小委員会の「AIと著作権に関する考え方について」（2024年3月15日）は、生成AIによる生成物についても、既存の著作物との類似性と依拠性が認められれば著作権侵害となり得ると整理しています。コードの場合も、既存のコードと酷似した出力をそのまま使うことには注意が必要です。個別の判断は契約や利用規約にも左右されるため、社内の法務部門やツールの利用規約をご確認ください。",
  },
  {
    q: "AI駆動開発の経験は転職で評価されますか？",
    a: "評価の仕方は企業によって異なるため、一律には言えません。IPA「DX動向2026」では、AIを導入・試験利用・検討している企業に用途を尋ねた設問で、情報通信業の76.3％が「プログラムコードやシステム開発支援」を選んでおり、開発の現場でAIを扱う機会は広がっています。一方で、同じ調査ではAI導入の課題として「専門人材が不足している」（50.1％）が最も多く挙がっています。ツールの操作経験だけでなく、AIの出力をどうレビューし、品質とセキュリティをどう担保したかを説明できるようにしておくことをおすすめします。",
  },
];

const processRows = [
  { task: "コードを書く（Writing code）", partial: "59.0％", none: "28.9％" },
  { task: "デバッグ・修正（Debugging or fixing code）", partial: "47.1％", none: "36.4％" },
  { task: "コードのドキュメント作成（Documenting code）", partial: "30.3％", none: "38.5％" },
  { task: "テスト（Testing code）", partial: "27.5％", none: "44.1％" },
  { task: "コミット・レビュー（Committing and reviewing code）", partial: "22.6％", none: "58.7％" },
  { task: "プロジェクト計画（Project planning）", partial: "17.1％", none: "69.2％" },
  { task: "デプロイ・監視（Deployment and monitoring）", partial: "10.5％", none: "75.8％" },
];

const usageRows = [
  { group: "全回答者", n: "33,662", daily: "47.1％", weekly: "17.7％", monthly: "13.7％", plan: "5.3％", no: "16.2％", use: "78.5％" },
  { group: "プロの開発者", n: "26,004", daily: "50.6％", weekly: "17.4％", monthly: "12.8％", plan: "4.6％", no: "14.7％", use: "80.8％" },
  { group: "経験5〜10年", n: "5,997", daily: "52.8％", weekly: "16.8％", monthly: "13.5％", plan: "3.7％", no: "13.1％", use: "83.1％" },
  { group: "経験10年以上", n: "13,001", daily: "47.3％", weekly: "17.2％", monthly: "13.0％", plan: "6.0％", no: "16.5％", use: "77.5％" },
];

const toolRows = [
  {
    name: "GitHub Copilot（GitHub）",
    position: "コードの提案、コードベースへの質問への回答、変更のレビュー、割り当てたタスクの実行を行うAIアシスタント",
    price: "個人：Free 0ドル／Pro 10ドル／Pro+ 39ドル／Max 100ドル（いずれも1ユーザー・月）。法人：Business 19ドル／Enterprise 39ドル（1ユーザー・月）",
    note: "個人プランはUSD表示。税の扱いの記載は確認できませんでした。EnterpriseはGitHub Enterprise Cloudの利用が前提です",
  },
  {
    name: "Claude Code（Anthropic）",
    position: "コードベースを読み、ファイルの編集やコマンドの実行を行うエージェント型のコーディングツール",
    price: "Freeプランでは利用不可。Pro 月20ドル（年払いの場合は月17ドル相当・200ドル一括）／Max 月100ドル／Ultra 月200ドル。Team 標準シート 月25ドル（年払いは20ドル）",
    note: "米ドル表示・税別（「Prices shown don't include applicable tax.」）。利用量には上限があります",
  },
  {
    name: "Cursor（Cursor）",
    position: "コードベースの理解、機能の計画と実装、バグ修正、変更のレビューを行うコーディングエージェント",
    price: "Free 0ドル／Plus 8ドル／Premium 30ドル／Super 100ドル／Ultra 200ドル（いずれも月）。Teams 1ユーザー・月30ドルから",
    note: "税別。Plusで使えるのはGrokのモデルのみで、他社モデルの利用料は月額に含まれず別途課金です",
  },
  {
    name: "Gemini Code Assist（Google）",
    position: "IDE拡張機能などで使うコーディング支援。個人向けは提供を終了しAntigravityへの移行が案内されています",
    price: "Standard：1時間あたり0.031232877ドル（月単位の契約）／0.026027397ドル（12か月契約）。Enterprise：0.073972603ドル／0.061643836ドル",
    note: "2026年10月9日以降、Standard・Enterpriseの新規契約は購入できません。個人向けは2026年6月18日に提供終了",
  },
  {
    name: "Google Antigravity（Google）",
    position: "アプリ・CLI・IDE拡張で、並列のバックグラウンドエージェントなどを使える開発環境",
    price: "個人：0ドル（月）。上位の利用枠はGoogle AI Pro・Ultraの契約で提供。Gemini Enterprise向けStandard・Plusは1シート・月30ドル（USD）から",
    note: "Google AI Pro・Ultraの料金は同ページには記載がなく、本表には掲載していません",
  },
];

const riskRows = [
  {
    risk: "品質（誤り・ほぼ正しいコード）",
    source: "Stack Overflow Developer Survey 2025",
    point: "不満の最多は「ほぼ正しいが完全ではない解決策」66％、次いで「AIが生成したコードのデバッグに時間がかかる」45.2％（n=31,476）",
  },
  {
    risk: "セキュリティ（プロンプトインジェクション・過剰な権限など）",
    source: "OWASP Top 10 for LLM Applications 2025",
    point: "LLM01 プロンプトインジェクション、LLM02 機微情報の漏えい、LLM05 不適切な出力の扱い、LLM06 過剰なエージェンシー（権限）など10項目",
  },
  {
    risk: "機密情報・個人情報",
    source: "AI事業者ガイドライン（第1.2版）",
    point: "AI利用者に重要な事項として「個人情報の不適切入力及びプライバシー侵害への対策」「セキュリティ対策の実施」を挙げています",
  },
  {
    risk: "著作権",
    source: "文化庁「AIと著作権に関する考え方について」",
    point: "生成物も、既存の著作物との類似性と依拠性が認められれば著作権侵害となり得るとし、人がAIを使わない場合の侵害の要件と同様に考える必要があるとしています",
  },
  {
    risk: "社内のルール・体制",
    source: "IPA「DX動向2026」",
    point: "AIのポリシーも社内ルールも「どちらも定めていない」企業が16.7％、AI・生成AI独自のリスクマネジメントを実施している企業は14.2％",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function AiDrivenDevelopmentPage() {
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
          { name: "AI駆動開発とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          AI駆動開発とは｜意味・利用状況・主なツールと注意点
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AI駆動開発とは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AI駆動開発とは、AIコーディング支援やコーディングエージェントを開発の工程に組み込み、AIが要件・設計・コード・テストなどの候補を生成し、人がそれを評価して改善を繰り返す開発の進め方です。法令や国の指針で統一された定義はなく、本記事の定義は当サイトの整理です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・開発者の利用：Stack Overflow Developer Survey 2025では、AIツールを使っている・使う予定の回答者が84％、毎日使う回答者が47.1％でした（n=33,662）</li>
              <li>・信頼度：出力の正確さを「信頼していない」は45.7％で、「信頼している」の32.7％を上回っています（n=33,244、当サイト算出）</li>
              <li>・エージェント：仕事でAIエージェントを使っている回答者は30.9％にとどまります（n=31,877、当サイト算出）</li>
              <li>・日本企業：IPA「DX動向2026」では、生成AIを「導入している」企業が2024年度の22.6％から2025年度の44.0％に増えました（1,799社）</li>
              <li>・注意点：品質、セキュリティ、著作権、機密情報の4点について、国や業界団体の資料が公開されています。AIの出力は人がレビューとテストを行う前提で扱う必要があります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、「AI駆動開発」という言葉の意味と定義の状況をご説明したうえで、Stack Overflow Developer Survey 2025、Google CloudのDORAによる2025年の調査、IPA「DX動向2026」から利用状況の数値を確認しました。主なツールの位置づけと料金は各社の公式ページで確認し、当サイトで一覧にまとめています。生成AI時代に伸ばしたいスキルやキャリアの考え方は、<Link href="/knowledge/generative-ai-era/" className="text-blue-600 hover:underline">生成AI時代に生き残るエンジニアのスキル</Link>で扱っています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={[
            "Stack Overflow「2025 Developer Survey」AIセクション",
            "Google Cloud「2025 DORA Report: State of AI-assisted Software Development」発表記事",
            "IPA「DX動向2026」",
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」、文化庁「AIと著作権に関する考え方について」、OWASP Top 10 for LLM Applications 2025",
            "GitHub・Anthropic・Cursor・Googleの各公式料金ページ",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">AI駆動開発の意味と定義の状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「AI駆動開発」は、法令や国の指針で統一的に定められた用語ではありません。当サイトでは2026年11月29日に政府機関のサイトを中心に確認しましたが、政府全体として定めた定義は見当たりませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公的な場での用例としては、内閣府規制改革推進会議のデジタル・AIワーキング・グループに専門委員3名が提出した「政府情報システム調達におけるAI駆動開発の導入に向けた提言」（2026年4月16日）があります。この提言は、従来の「人が仕様を決め、実装し、改善する」開発（提言では「決定論的開発」）から、「AIが設計やコードなどの候補を生成し、試行した評価とそのフィードバックによる改善をループしながら最適化を目指す」開発（同「非決定論的開発」）への転換を指して「AI駆動開発」と呼んでいます。なお、これは専門委員の提言の中での定義です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、これらを踏まえて次のように整理しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>AIコーディング支援</strong>：コード補完やチャットでの質問など、人が書くコードをAIが補助する使い方です</li>
            <li><strong>コーディングエージェント</strong>：AIがコードベースを読み、複数のファイルの編集やコマンドの実行まで進める使い方です。総務省・経済産業省の「AI事業者ガイドライン（第1.2版）」は、AIエージェントを「特定の目標を達成するために、環境を感知し自律的に行動するAIシステム」と定義しています</li>
            <li><strong>AI駆動開発</strong>：上の2つを要件定義・設計・実装・テスト・運用の工程に組み込み、AIの出力を人が評価する前提で開発の進め方を組み立てることです</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            ウォーターフォールやアジャイルと並ぶ開発手法の名前というより、どの手法でもAIを前提に工程を見直す考え方として使われることが多い言葉です。アジャイル開発そのものの考え方は<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>でご説明しています。
          </p>
        </section>

        <section id="process" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発工程ごとのAIの使われ方（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow Developer Survey 2025は、開発の工程ごとに、現在AIを使っているか、今後3〜5年で使う予定があるかを尋ねています。このうち開発工程に当たる7項目について、「現在、一部にAIを使っている」と「この作業にAIを使う予定はない」の値を当サイトで抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>工程（調査票の項目）</th>
                  <th className={`${th} text-right`}>現在、一部にAIを使っている（n=20,991）</th>
                  <th className={`${th} text-right`}>この作業にAIを使う予定はない（n=25,349）</th>
                </tr>
              </thead>
              <tbody>
                {processRows.map((r) => (
                  <tr key={r.task}>
                    <td className={td}>{r.task}</td>
                    <td className={`${td} text-right`}>{r.partial}</td>
                    <td className={`${td} text-right`}>{r.none}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Stack Overflow「2025 Developer Survey」3.1 Sentiment and usage「AI in the development workflow」。各列の値は、その選択肢を1つ以上の工程で選んだ回答者のうち、その工程で選んだ人の割合です。工程の抜き出しと日本語訳は当サイトによるものです（2026年11月29日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            コードを書く・デバッグするといった実装に近い工程ではAIの利用が進んでいる一方、デプロイ・監視（75.8％）やプロジェクト計画（69.2％）では「使う予定はない」が多くなっています。Stack Overflowは、責任が重くシステム全体に関わる作業ほどAIの利用に抵抗が強いと説明しています。当サイトでは、AI駆動開発が現時点で広がっているのは主に実装とその周辺の工程であり、計画や本番運用の判断は人が担う形が中心だと読み取っています。
          </p>
        </section>

        <section id="developers" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発者の利用状況：Stack Overflow調査とDORA</h2>
          <h3 className="font-bold text-slate-800 mb-2">経験年数別のAIツールの利用頻度</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow Developer Survey 2025の「開発の過程でAIツールを使っているか」の回答を、経験年数別に並べました。右端の列は、毎日・毎週・毎月以下の合計を当サイトで算出した値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>回答者</th>
                  <th className={`${th} text-right`}>n</th>
                  <th className={`${th} text-right`}>毎日</th>
                  <th className={`${th} text-right`}>毎週</th>
                  <th className={`${th} text-right`}>毎月以下</th>
                  <th className={`${th} text-right`}>使っていないが予定あり</th>
                  <th className={`${th} text-right`}>使っておらず予定なし</th>
                  <th className={`${th} text-right`}>使っている計（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {usageRows.map((r) => (
                  <tr key={r.group}>
                    <td className={td}>{r.group}</td>
                    <td className={`${td} text-right`}>{r.n}</td>
                    <td className={`${td} text-right`}>{r.daily}</td>
                    <td className={`${td} text-right`}>{r.weekly}</td>
                    <td className={`${td} text-right`}>{r.monthly}</td>
                    <td className={`${td} text-right`}>{r.plan}</td>
                    <td className={`${td} text-right`}>{r.no}</td>
                    <td className={`${td} text-right`}>{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Stack Overflow「2025 Developer Survey」3.1「AI tools in the development process」。経験年数の区分は同調査の定義（5〜10年をMid Career、10年以上をExperienced）によります（2026年11月29日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            AIツールを使っている・使う予定の回答者は全体で84％で、Stack Overflowは前年の76％から増えたとしています。経験10年以上の回答者でも77.5％が使っており、経験の長い層だけが利用に慎重というわけではありません。一方で、AIツールに好意的な回答者は2023年・2024年の70％台から2025年は60％に下がっています。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">信頼度とエージェントの利用</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>出力の正確さを「とても信頼している」は3.1％、「やや信頼している」は29.6％、「やや信頼していない」は26.1％、「まったく信頼していない」は19.6％でした（n=33,244）。経験10年以上では「とても信頼している」が2.5％、「まったく信頼していない」が20.7％です</li>
            <li>仕事でAIエージェントを毎日使う回答者は14.1％、毎週は9.0％、毎月以下は7.8％で、合計30.9％です（当サイト算出、n=31,877）。「補完（copilot/autocomplete）の使い方だけ」は13.8％、「使っておらず予定もない」は37.9％でした</li>
            <li>AIエージェントを使う回答者の83.5％は、用途にソフトウェア開発を挙げています（n=12,301）</li>
            <li>AIエージェントについて、情報の正確さに懸念があると答えた回答者は86.9％、データのセキュリティとプライバシーに懸念があると答えた回答者は81.4％でした（「強くそう思う」「ややそう思う」の合計、当サイト算出、n=28,930）</li>
            <li>LLMへのプロンプトでソフトウェアを生成する「バイブコーディング」が仕事の一部だと答えた回答者は15.1％（「はい（強く）」「はい」「ある程度はい」の合計、当サイト算出）で、「いいえ」は72.2％でした（n=26,564）</li>
          </ul>
          <p className="text-xs text-slate-500 mb-6">出典：Stack Overflow「2025 Developer Survey」3.2 Developer tools・3.1「Vibe coding」・3.3 AI Agents（2026年11月29日確認）。</p>

          <h3 className="font-bold text-slate-800 mb-2">Google Cloud DORAの2025年調査</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google CloudのDORA（DevOps Research and Assessment）は、2025年9月に「State of AI-assisted Software Development」を公表しました。発表記事によると、世界の技術職約5,000人の回答をもとにしており、主な結果は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>回答者の90％が仕事でAIを使っている</li>
            <li>80％を超える回答者が、AIで生産性が上がったと考えている</li>
            <li>59％がコードの品質にAIが良い影響を与えたと回答している</li>
            <li>AIが生成したコードを「少し」（23％）または「まったく」（7％）しか信頼していない回答者が30％いる</li>
            <li>AIを使う時間は1日あたり中央値で2時間</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：Google Cloud Blog「Announcing the 2025 DORA Report」（2025年9月24日）、Google「How are developers using AI? Inside our 2025 DORA report」（2025年9月23日）。報告書本体は登録フォームからのダウンロードのため、当サイトでは発表記事に記載された値のみを掲載しています。</p>
          <p className="text-slate-600 leading-relaxed">
            DORAは報告書の中心的な結論として、AIは組織の既存の強みと弱みを増幅する役割を持ち、投資の効果はツールそのものよりも組織のしくみに目を向けることで得られるとまとめています。2つの調査はいずれも任意参加で、回答者の構成も異なるため、数値を直接比べることはできません。
          </p>
        </section>

        <section id="companies" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本企業の導入状況：IPA「DX動向2026」</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「DX動向2026」は、2026年4月中旬から6月中旬に国内企業1,799社から回答を得た調査です（報告書では「2025年度調査」と表記）。AI駆動開発に関わる結果は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>AIを「導入している」企業は42.3％、「試験利用をしている」は15.7％で、合計58.0％でした</li>
            <li>生成AIを「導入している」企業は、2024年度の22.6％から2025年度は44.0％に増えました</li>
            <li>業種別では、情報通信業でAIを「導入している」企業が約7割に達しています。報告書は、プログラムコード生成やシステム開発支援での利活用が進んでいることの反映と考えられるとしています</li>
            <li>AIの用途として「プログラムコードやシステム開発支援」を選んだ割合は、情報通信業で76.3％と、他の業種を大きく上回りました</li>
            <li>生成AIの組織での利用は「個人で業務利用している」が63.3％で最も多く、「部署の業務プロセスに組み込まれている」は11.9％にとどまります</li>
            <li>AI導入・運用上の課題は「専門人材が不足している」50.1％、「生成AIの効果やリスクに関する理解が不足している」45.8％、「適切な利用を管理するためのルールや基準の作成が難しい」39.7％の順でした</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：IPA「DX動向2026」3.2（図表3-1・3-3・3-5・3-6・3-11）、図表3-16、6.1 調査概要。用途・利用状況の設問は、AIを導入・試験利用・検討している企業が対象です（2026年11月29日確認）。</p>
          <p className="text-slate-600 leading-relaxed">
            IT企業では開発業務へのAIの利用が他業種より先に進んでいますが、全体としては個人での利用が中心で、業務プロセスへの組み込みは一部の企業に限られています。DXの取組状況全体は<Link href="/knowledge/dx/" className="text-blue-600 hover:underline">DXとは</Link>で、IT人材の需給は<Link href="/knowledge/it-jinzai-demand/" className="text-blue-600 hover:underline">IT人材の需要</Link>でご紹介しています。
          </p>
        </section>

        <section id="tools" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なツールの位置づけと料金（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI駆動開発で使われる主なツールについて、各社の公式ドキュメントでの位置づけと、公式の料金ページに掲載された価格を当サイトで一覧にしました。Stack Overflow Developer Survey 2025では、AIエージェントを使う回答者が使ったことのある既製のツールとして、ChatGPT（81.7％）、GitHub Copilot（67.9％）、Google Gemini（47.4％）、Claude Code（40.8％）が上位に挙がっています（n=8,323）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ツール（提供元）</th>
                  <th className={th}>公式ドキュメントでの位置づけ（要約）</th>
                  <th className={th}>公式ページの価格</th>
                  <th className={th}>税・通貨・注意点</th>
                </tr>
              </thead>
              <tbody>
                {toolRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.position}</td>
                    <td className={td}>{r.price}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：各社の公式料金ページ・ドキュメント（出典一覧に掲載）。確認日は2026年11月29日です。価格は日本円に換算していません。位置づけの要約と表の構成は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            各ツールの料金体系は、月額の基本料金に加えて利用量の枠やクレジットで管理される形が増えており、同じ月額でも使えるモデルや利用量は異なります。また、Gemini Code Assistのように提供の形が変わる例もあります。料金や提供条件は頻繁に変更されるため、ご利用前に各社の公式サイトにて最新情報をご確認ください。順位付けや推奨は行っていません。
          </p>
        </section>

        <section id="risks" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">品質・セキュリティ・著作権・機密情報の注意点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI駆動開発の注意点について、国や業界団体が公開している資料と、その要点を当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>注意点</th>
                  <th className={th}>資料</th>
                  <th className={th}>資料で確認した内容</th>
                </tr>
              </thead>
              <tbody>
                {riskRows.map((r) => (
                  <tr key={r.risk}>
                    <td className={td}>{r.risk}</td>
                    <td className={td}>{r.source}</td>
                    <td className={td}>{r.point}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">整理は当サイトによるものです。各資料の確認日は2026年11月29日です。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">AI事業者ガイドライン（第1.2版）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省と経済産業省は、2026年3月31日に「AI事業者ガイドライン（第1.2版）」を公表しました。AIの開発者・提供者・利用者が取り組む「共通の指針」として、人間中心、安全性、公平性、プライバシー保護、セキュリティ確保、透明性、アカウンタビリティなどを掲げています。開発の現場でコーディングエージェントを使う企業や個人は、主に「AI利用者」に当たります。AI利用者に重要な事項としては、安全を考慮した適正利用、個人情報の不適切入力の防止、セキュリティ対策の実施、提供された文書の活用と規約の遵守などが挙げられています。
          </p>

          <h3 className="font-bold text-slate-800 mt-6 mb-2">AIと著作権に関する考え方について</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            文化審議会著作権分科会法制度小委員会は、2024年3月15日に「AIと著作権に関する考え方について」を取りまとめました。生成AIによる生成物の生成・利用の段階では、既存の著作物との類似性と依拠性が認められれば著作権侵害となり得るとし、人がAIを使わずに行う創作活動の場合と同様に考える必要があるとしています。文化庁は2024年7月31日に、立場ごとの取組みをまとめた「AIと著作権に関するチェックリスト＆ガイダンス」も公開しています。
          </p>

          <h3 className="font-bold text-slate-800 mt-6 mb-2">テキスト生成AIの導入・運用ガイドライン（IPA掲載）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAのサイトには、組織で生成AIを導入・運用する際のセキュリティリスクと対策をまとめた「テキスト生成AIの導入・運用ガイドライン」（2024年7月31日公開）が掲載されています。導入担当者・運用担当者・セキュリティ担当者のそれぞれの考慮事項と、リスクマトリクスによる管理の方法を扱っています。なお、同書はIPA産業サイバーセキュリティセンター中核人材育成プログラムの卒業プロジェクトの成果物で、IPAの意見を代表するものではないと明記されています。
          </p>

          <h3 className="font-bold text-slate-800 mt-6 mb-2">OWASP Top 10 for LLM Applications 2025</h3>
          <p className="text-slate-600 leading-relaxed">
            OWASPのGenAI Security Projectは、LLMと生成AIのアプリケーションに関わる10のリスクを公表しています。コーディングエージェントに関係が深いのは、外部の入力によってAIへの指示が書き換えられる「プロンプトインジェクション」（LLM01）、AIの出力を検証せずに後続の処理へ渡す「不適切な出力の扱い」（LLM05）、AIに必要以上の権限や自律性を与える「過剰なエージェンシー」（LLM06）などです。エージェントにリポジトリや本番環境への書き込み権限をどこまで与えるかは、AI駆動開発を導入する際に組織で決めておく必要があります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30〜40代エンジニアにとっての意味（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの調査結果から、転職やキャリアを考える方に関係する点を当サイトで整理しました。いずれも調査から読み取れる範囲の目安です。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>AIの出力を評価する役割が重くなる</strong>：信頼していない開発者が信頼している開発者を上回り、不満の最多は「ほぼ正しいが完全ではない」でした。レビュー・テスト・設計の判断といった経験が生きる工程の比重は下がっていないと考えられます</li>
            <li><strong>計画と運用は人が担う形が中心</strong>：プロジェクト計画やデプロイ・監視では、AIを使う予定がない回答が多数でした。要件の整理や本番運用の判断に関わってきた経験は、AI駆動開発の体制でも求められる領域です</li>
            <li><strong>ルールづくりの経験も評価の対象になり得る</strong>：日本企業の課題には、人材の不足に加えてルールや基準の作成の難しさが挙がっています。チームでAIツールの利用ルールやレビューの手順を整えた経験は、説明できる実績になります</li>
            <li><strong>ツールは変わる前提で学ぶ</strong>：Gemini Code Assistの提供形態の変更のように、ツールの入れ替わりは速いと考えられます。特定のツールの操作より、エージェントへの指示の出し方、権限の管理、出力の検証の方法といった考え方を身につけることをおすすめします</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            学び直しの進め方は<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリングとは</Link>や<Link href="/knowledge/continuous-learning/" className="text-blue-600 hover:underline">30代・40代エンジニアの学び続ける技術</Link>で、AIを開発する側の職種は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する記事</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事はAI駆動開発の意味・利用状況・ツール・注意点に絞ってご説明しました。近いテーマは次の記事で扱っており、それぞれ目的が異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>生成AI時代に伸ばしたいスキルとキャリアの考え方：<Link href="/knowledge/generative-ai-era/" className="text-blue-600 hover:underline">生成AI時代に生き残るエンジニアのスキル</Link></li>
            <li>AIを開発する職種の仕事内容と資格：<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link></li>
            <li>GitHubの基本操作とFreeプラン：<Link href="/knowledge/github-intro/" className="text-blue-600 hover:underline">GitHub入門</Link></li>
            <li>開発手法の基本：<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link></li>
            <li>言語の人気を3つの調査で比べた記事：<Link href="/knowledge/popular-languages/" className="text-blue-600 hover:underline">プログラミング言語の人気ランキング</Link></li>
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
            <li>内閣府規制改革推進会議 デジタル・AIワーキング・グループ 資料8「政府情報システム調達におけるAI駆動開発の導入に向けた提言」（2026年4月16日、専門委員提出）：https://www8.cao.go.jp/kisei-kaikaku/kisei/meeting/wg/2501_06ai/260416/ai08_08.pdf</li>
            <li>Stack Overflow「2025 Developer Survey」AI：https://survey.stackoverflow.co/2025/ai</li>
            <li>DORA「State of AI-assisted Software Development 2025」：https://dora.dev/research/2025/dora-report/</li>
            <li>Google Cloud Blog「Announcing the 2025 DORA Report: State of AI-Assisted Software Development」（2025年9月24日）：https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report</li>
            <li>Google「How are developers using AI? Inside our 2025 DORA report」（2025年9月23日）：https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/</li>
            <li>IPA「DX動向」：https://www.ipa.go.jp/digital/chousa/dx-trend/</li>
            <li>IPA「DX動向2026」：https://www.ipa.go.jp/digital/chousa/dx-trend/rcu1hd0000017uk8-att/dx-trend-2026.pdf</li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」（2026年3月31日）：https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/20260331_report.html</li>
            <li>同 本編：https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf</li>
            <li>文化庁「AIと著作権について」：https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html</li>
            <li>文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（2024年3月15日）：https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf</li>
            <li>IPA「テキスト生成AIの導入・運用ガイドライン」（2024年7月31日）：https://www.ipa.go.jp/jinzai/ics/core_human_resource/final_project/2024/generative-ai-guideline.html</li>
            <li>OWASP GenAI Security Project「LLM Top 10」（2025）：https://genai.owasp.org/llm-top-10/</li>
            <li>GitHub「GitHub Copilot · Plans &amp; pricing」：https://github.com/features/copilot/plans</li>
            <li>GitHub Docs「About GitHub Copilot」：https://docs.github.com/en/copilot/get-started/about-github-copilot</li>
            <li>Anthropic「Plans &amp; pricing」：https://claude.com/pricing</li>
            <li>Claude Code Docs「Overview」：https://code.claude.com/docs/en/overview</li>
            <li>Cursor「Pricing」：https://cursor.com/pricing</li>
            <li>Cursor「Documentation」：https://cursor.com/docs</li>
            <li>Google Cloud「Gemini for Google Cloud pricing」：https://cloud.google.com/products/gemini/pricing</li>
            <li>Google for Developers「Gemini Code Assist consumer accounts」（廃止の案内）：https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals</li>
            <li>Google for Developers「Feature deprecations｜Gemini Code Assist」：https://developers.google.com/gemini-code-assist/docs/deprecations</li>
            <li>Google Antigravity「Pricing」：https://antigravity.google/pricing</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "生成AI時代に生き残るエンジニアのスキル", href: "/knowledge/generative-ai-era/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "リスキリングとは", href: "/knowledge/reskilling/" },
              { name: "IT人材の需要｜公的統計で確かめる", href: "/knowledge/it-jinzai-demand/" },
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
