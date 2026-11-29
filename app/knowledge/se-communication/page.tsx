import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SEのコミュニケーション能力｜ITスキル標準・試験・O*NETの定義を比較【2026年】";
const DESCRIPTION =
  "SEに求められるコミュニケーション能力を、公的な基準の記述で確かめました。ITスキル標準V3の全職種共通スキル、デジタルスキル標準、情報処理技術者試験13区分のシラバス（技能としての記載はPM13件・SA8件など、当サイト集計）、職業能力評価基準、米国O*NETを対照表にまとめました。";
const URL = "/knowledge/se-communication/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "公的な基準での位置づけ（概要）" },
  { id: "itss", label: "ITスキル標準V3：全職種共通の「パーソナル」スキル" },
  { id: "dss", label: "デジタルスキル標準：ヒューマンスキル（リーダーシップ・コラボレーション）" },
  { id: "exam", label: "情報処理技術者試験：13区分のシラバスの記載（当サイト集計）" },
  { id: "mhlw", label: "職業能力評価基準：情報システム職種の共通能力ユニット" },
  { id: "onet", label: "米国O*NET：Software Developersの重要度" },
  { id: "cross", label: "基準ごとの対照表（当サイト集計）" },
  { id: "hiring", label: "転職者の採用理由の統計での扱い" },
  { id: "use", label: "職務経歴書・面接で基準の記述を使う方法（当サイトの整理）" },
  { id: "related", label: "SEの仕事・書類・面接の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SEに求められるコミュニケーション能力に、公的な定義はありますか？",
    a: "「SEのコミュニケーション能力」という1つの定義はありません。ただし、IPAのITスキル標準V3 2011は、全職種共通のスキル項目として「コミュニケーション」を置き、その中身を「2Wayコミュニケーション」「情報伝達」「情報の整理、分析、検索」の3つの知識項目と12の細目で示しています。細目には、対話及びインタビューの実施、プレゼンテーション技術、公式及び非公式文書の作成、ミーティング運営技術などが含まれます。本記事では、この記述を中心に、ほかの基準の該当箇所を対照しています。",
  },
  {
    q: "情報処理技術者試験では、コミュニケーションに関する能力が問われますか？",
    a: "当サイトがIPAの13区分のシラバスを集計したところ、「要求される技能」として「コミュニケーション」を含む記載があったのは7区分・計35件でした。最も多いのはプロジェクトマネージャ試験（13件）で、システムアーキテクト試験とITサービスマネージャ試験が各8件です。システムアーキテクト試験では、要件定義や設計の各工程で「レビューに適するコミュニケーション方法を選択し，効果的にレビューを進める能力」が繰り返し挙がっています。基本情報技術者試験や応用情報技術者試験では、知識や用語例としての記載にとどまります。",
  },
  {
    q: "デジタルスキル標準では、コミュニケーションはどの項目に当たりますか？",
    a: "デジタルスキル標準ver.2.0の共通スキルリストでは、パーソナルスキルのうちヒューマンスキルの「リーダーシップ」と「コラボレーション」が該当します。コラボレーションは「意見の対立や矛盾を敢えて引き出し、論点を深めることによって、顧客・ユーザーを含めた多様な価値観を持つ人たちの間で合意をとりゴールに向けて協働するスキル」と定義されています。学習項目347件のうち「コミュニケーション」の語を含むものは9件でした（当サイト集計）。",
  },
  {
    q: "転職の採用で、コミュニケーション能力はどのくらい重視されていますか？",
    a: "厚生労働省「令和7年転職者実態調査」の事業所調査では、転職者を採用した理由の選択肢に「コミュニケーション能力」はありません。専門的・技術的な仕事で転職者を採用した事業所の採用理由（3つまでの複数回答）は、「経験を活かし即戦力になるから」64.1％、「専門知識・能力があるから」51.2％で、近い選択肢の「職場への適応力があるから」は27.6％でした。公的統計で、コミュニケーション能力を重視した事業所の割合は確認できません。",
  },
  {
    q: "海外の職業情報では、ソフトウェア開発者のコミュニケーションはどう評価されていますか？",
    a: "米国労働省のO*NETで「Software Developers（15-1252.00）」を確認すると、仕事の活動41項目のうち「上司・同僚・部下とのコミュニケーション（Communicating with Supervisors, Peers, or Subordinates）」の重要度は81で、5番目に高い値でした。スキル35項目では「傾聴（Active Listening）」60、「文章（Writing）」56、「話すこと（Speaking）」53です。米国の値であり、日本の職場にそのまま当てはまるものではありません。",
  },
  {
    q: "職務経歴書で「コミュニケーション能力があります」と書くのは避けたほうがよいですか？",
    a: "抽象的な表現だけでは、どの場面で何ができるのかが伝わりにくくなります。当サイトでは、基準に書かれた行動（例：ITスキル標準の「対話及びインタビューの実施」、システムアーキテクト試験の「レビューに適するコミュニケーション方法を選択し，効果的にレビューを進める能力」）に対応する事実を、対象・回数・結果とあわせて書く方法をおすすめしています。書き方は自己PRの書き方の記事でご説明しています。",
  },
];

const itssRows = [
  { item: "リーダーシップ", know: "リーダーシップ", detail: "リーダーシップの基本や原則の把握、実践／チームワークとコミュニケーションの実践／プロジェクト目標の設定／プロジェクトの推進／プロジェクトの実行／プロジェクト管理／チームメンバの連携／チームメンバの動機付けと達成感の提供", n: "8" },
  { item: "コミュニケーション", know: "2Wayコミュニケーション", detail: "対話及びインタビューの実施／意思疎通／コミュニケーション手法の活用と実践／効果的な話し方、聞き方の活用と実践", n: "4" },
  { item: "コミュニケーション", know: "情報伝達", detail: "プレゼンテーション技術の活用と実践／公式及び非公式文書の作成／文書表現及び表現力の活用と実践／メディア選択／説得技法の活用と実践", n: "5" },
  { item: "コミュニケーション", know: "情報の整理、分析、検索", detail: "状況対応力の育成と実践／状況理解力の活用と実践／ミーティング運営技術の活用と実践", n: "3" },
  { item: "ネゴシエーション", know: "ネゴシエーション", detail: "交渉プロセスの把握、実践／効果的な交渉技法の活用、実践／信頼関係の確立／目標の設定／共通利益／論理的思考の実践／問題解決手法の活用、実践", n: "7" },
];

const dssRows = [
  { cat: "ヒューマンスキル", item: "リーダーシップ", def: "ゴール達成のイメージの伝達やWin-Winな関係づくりを通じて、社内外の様々な関係者が参画しやすいチーム作りを行うスキル／必要なタスクを具現化し、関係者それぞれの強み・関心を踏まえて、タスク遂行を働きかけるスキル", learn: "チームビルディング、周囲を巻き込むコミュニケーション、D&I、エンパワーメント、ステークホルダーマネジメント" },
  { cat: "ヒューマンスキル", item: "コラボレーション", def: "意見の対立や矛盾を敢えて引き出し、論点を深めることによって、顧客・ユーザーを含めた多様な価値観を持つ人たちの間で合意をとりゴールに向けて協働するスキル", learn: "ファシリテーション（傾聴・質問、論点の構造化）、心理的安全性、組織・チームの類型" },
];

const examRows = [
  { exam: "プロジェクトマネージャ試験（PM）", ver: "Ver.7.1", skill: "13件", text: "「コミュニケーションのギャップを識別して対処する能力」「ステークホルダのコミュニケーションに対する要求事項及び期待を適切に理解して的確な対応を行う能力」「プロジェクトチーム間及びメンバー間のコミュニケーションを活性化する能力」など" },
  { exam: "システムアーキテクト試験（SA）", ver: "Ver.5.2", skill: "8件", text: "「プロジェクトマネージャと十分なコミュニケーションをとる能力」、システム要件定義・方式設計・ソフトウェア要件定義・詳細設計・結合テスト結果などの各レビューで「レビューに適するコミュニケーション方法を選択し，効果的にレビューを進める能力」" },
  { exam: "ITサービスマネージャ試験（SM）", ver: "Ver.5.1", skill: "8件", text: "「利害関係者のニーズ及び期待を把握するコミュニケーション能力」「重大なインシデントの対応におけるコミュニケーション能力」「回避策， 恒久的な解決策又は進捗状況を関係者に伝達するコミュニケーション能力」など" },
  { exam: "システム監査技術者試験（AU）", ver: "Ver.6.2", skill: "2件", text: "「監査対象部門とのコミュニケーション能力」「監査対象部門と適切にコミュニケーションを行う能力」。知識として「トップマネジメントとのコミュニケーションに関する知識」も記載" },
  { exam: "情報処理安全確保支援士試験（SC）", ver: "Ver.2.1", skill: "2件", text: "「経営者とコミュニケーションする能力」「様々な立場の関係者とコミュニケーションする能力」。小項目に「関係者とのコミュニケーション」あり" },
  { exam: "データベーススペシャリスト試験（DB）", ver: "Ver.4.1", skill: "1件", text: "「要件定義レビューに適したコミュニケーション方法を選択する能力」" },
  { exam: "ITストラテジスト試験（ST）", ver: "Ver.4.2", skill: "1件", text: "「プロジェクトマネージャと十分なコミュニケーションをとる能力」。知識として「コミュニケーション計画に関する知識」も記載" },
  { exam: "ITパスポート・基本情報技術者・応用情報技術者・情報セキュリティマネジメント", ver: "Ver.6.5／9.2／7.2／4.1", skill: "0件", text: "プロジェクトのコミュニケーションのマネジメントや、行動科学・ヒューマンリソースの用語例など、知識としての記載" },
  { exam: "ネットワークスペシャリスト・エンベデッドシステムスペシャリスト", ver: "Ver.4.1／5.1", skill: "0件", text: "「コミュニケーション」の語の記載なし" },
];

const mhlwRows = [
  { level: "レベル1（スタッフ）", unit: "00C006L11", n: "9件", text: "「上位者への報告・連絡・相談を速やかに行っている」「状況に応じて適切なコミュニケーション・ツール（口頭、電話、FAX、電子メール等）の判断・選択を行っている」など" },
  { level: "レベル2（シニア・スタッフ）", unit: "00C007L22", n: "7件", text: "「できるだけ早い段階でキーパーソンに働きかけて同意を得ておくなど、業務を取り進めやすい環境を構築している」「利害が相反する相手先とも本音ベースでやり取りができるような信頼関係を構築している」など" },
  { level: "レベル3〜4（マネジャー・スペシャリスト以上）", unit: "00C008L34", n: "10件", text: "「必要なタイミングや順番で、事前調整や関係者への説明を行い、社内コンセンサスの構築を推進している」「会議や打ち合わせにおいて議論をリードし、下位者に対して指示・依頼事項等を明快な形で伝えている」など" },
];

const onetRows = [
  { type: "仕事の活動（41項目）", en: "Communicating with Supervisors, Peers, or Subordinates", ja: "上司・同僚・部下とのコミュニケーション", score: "81", rank: "5位" },
  { type: "仕事の活動（41項目）", en: "Interpreting the Meaning of Information for Others", ja: "情報の意味を他者に説明する", score: "65", rank: "15位" },
  { type: "仕事の活動（41項目）", en: "Establishing and Maintaining Interpersonal Relationships", ja: "対人関係の構築と維持", score: "64", rank: "16位" },
  { type: "仕事の活動（41項目）", en: "Communicating with People Outside the Organization", ja: "組織外の人とのコミュニケーション", score: "38", rank: "23位" },
  { type: "仕事の活動（41項目）", en: "Resolving Conflicts and Negotiating with Others", ja: "対立の解決と交渉", score: "35", rank: "24位" },
  { type: "スキル（35項目）", en: "Active Listening", ja: "傾聴", score: "60", rank: "7〜10位（同点4項目）" },
  { type: "スキル（35項目）", en: "Writing", ja: "文章", score: "56", rank: "11〜12位（同点2項目）" },
  { type: "スキル（35項目）", en: "Speaking", ja: "話すこと", score: "53", rank: "13〜14位（同点2項目）" },
  { type: "スキル（35項目）", en: "Coordination", ja: "調整", score: "50", rank: "15〜16位（同点2項目）" },
  { type: "スキル（35項目）", en: "Negotiation", ja: "交渉", score: "41", rank: "24〜26位（同点3項目）" },
];

const crossRows = [
  { src: "IPA ITスキル標準V3 2011（2012年公開）", where: "スキルカテゴリ「パーソナル」（全職種共通）", count: "スキル項目3（リーダーシップ・コミュニケーション・ネゴシエーション）。コミュニケーションは知識項目3・細目12", note: "11職種35専門分野のすべてに共通して定義" },
  { src: "IPA デジタルスキル標準 ver.2.0 共通スキルリスト", where: "パーソナルスキル＞ヒューマンスキル", count: "スキル項目2（リーダーシップ・コラボレーション）／全67。学習項目で「コミュニケーション」を含むもの9／全347", note: "パーソナルスキルは全17ロールで重要度「z」（役割や状況に応じた実践力が必要）" },
  { src: "IPA 情報処理技術者試験 シラバス（13区分）", where: "各区分の「要求される技能」", count: "「コミュニケーション」を含む技能の記載は7区分・計35件", note: "PM13件・SA8件・SM8件。基本情報・応用情報は知識・用語例のみ" },
  { src: "厚生労働省 職業能力評価基準（事務系職種・情報システム職種）", where: "共通能力ユニット「関係者との連携による業務の遂行」", count: "職務遂行のための基準：レベル1が9件、レベル2が7件、レベル3〜4が10件", note: "社内の情報システムに係る職種の基準" },
  { src: "米国O*NET 15-1252.00 Software Developers", where: "Work Activities・Skills", count: "活動41項目中「上司・同僚・部下とのコミュニケーション」81（5位）。スキル35項目中「傾聴」60", note: "米国の値。重要度は0〜100" },
  { src: "厚生労働省 令和7年転職者実態調査", where: "転職者を採用した理由（事業所調査）", count: "「コミュニケーション能力」の選択肢なし", note: "近い選択肢「職場への適応力があるから」は専門的・技術的な仕事で27.6％" },
];

const useRows = [
  { basis: "ITスキル標準「2Wayコミュニケーション」：対話及びインタビューの実施", fact: "要件定義でのヒアリングの対象（部署・役職）、回数、ヒアリング結果をどの文書にまとめたか" },
  { basis: "システムアーキテクト試験：レビューに適するコミュニケーション方法を選択し，効果的にレビューを進める能力", fact: "設計レビューの形式（対面・書面・ツール上のコメント）を選んだ理由と、指摘の扱いを決めた手順" },
  { basis: "プロジェクトマネージャ試験：コミュニケーションのギャップを識別して対処する能力", fact: "仕様の認識の食い違いに気づいたきっかけ、確認の方法、その後に変えた確認の仕組み" },
  { basis: "ITサービスマネージャ試験：回避策，恒久的な解決策又は進捗状況を関係者に伝達するコミュニケーション能力", fact: "障害時の報告の宛先・頻度・形式と、回避策と恒久対策を分けて伝えた方法" },
  { basis: "職業能力評価基準 レベル2：早い段階でキーパーソンに働きかけて同意を得ておく", fact: "関係部署との合意を取った順番と時期、合意の内容を残した記録" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function SeCommunicationPage() {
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
          { name: "SEのコミュニケーション能力" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          SEのコミュニケーション能力｜ITスキル標準・試験・O*NETの定義を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式資料の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SEに求められるコミュニケーション能力とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>「SEのコミュニケーション能力」を1つにまとめた公的な定義はありません。IPAのITスキル標準V3 2011は、全職種共通のスキルとして「コミュニケーション」を置き、「2Wayコミュニケーション（対話・インタビュー、話し方・聞き方）」「情報伝達（プレゼンテーション、文書作成、説得）」「情報の整理、分析、検索（状況理解、ミーティング運営）」の3つに分けて示しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・情報処理技術者試験13区分のシラバスでは、「コミュニケーション」を含む「要求される技能」が7区分・計35件ありました。プロジェクトマネージャ試験13件、システムアーキテクト試験8件、ITサービスマネージャ試験8件です（当サイト集計）</li>
              <li>・システムアーキテクト試験では、要件定義・設計・テストの各レビューで「レビューに適するコミュニケーション方法を選択し，効果的にレビューを進める能力」が求められています</li>
              <li>・デジタルスキル標準ver.2.0では、ヒューマンスキルの「リーダーシップ」「コラボレーション」が該当し、全17ロールで重要度「z（役割や状況に応じた実践力が必要）」です</li>
              <li>・米国O*NETのSoftware Developersでは、「上司・同僚・部下とのコミュニケーション」の重要度が81で、仕事の活動41項目中5位でした（米国の値）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          SEの求人や面接では「コミュニケーション能力」という言葉がよく使われますが、指す範囲は使う人によって異なります。本記事では、IPA（独立行政法人情報処理推進機構）のITスキル標準V3 2011・デジタルスキル標準・情報処理技術者試験の試験要綱とシラバス、厚生労働省の職業能力評価基準と転職者実態調査、米国労働省のO*NETを取得し、コミュニケーションに関する項目がどこにどう書かれているかを当サイトで集計しました。あわせて、基準の記述を職務経歴書や面接で使う方法を整理しています。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["IPA「ITスキル標準V3 2011」3部スキル編（概要部・スキルディクショナリ）", "IPA「デジタルスキル標準 ver.2.0（共通スキルリストExcel版）」", "IPA「試験要綱 Ver.5.6」・13区分のシラバス", "厚生労働省「職業能力評価基準（事務系職種）」", "厚生労働省「令和7年転職者実態調査」", "O*NET OnLine「15-1252.00 Software Developers」"]}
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

        <section id="summary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的な基準での位置づけ（概要）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが確認した公的な基準では、コミュニケーションは「性格」や「人柄」としてではなく、業務を進めるための技能として書かれています。ITスキル標準V3 2011とデジタルスキル標準は、技術や業務知識とは別の「パーソナル」「パーソナルスキル」の区分にコミュニケーションの項目を置いています。情報処理技術者試験のシラバスでは、レビュー、ステークホルダ対応、障害時の報告といった特定の作業の中で、必要な技能として挙げられています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このため、SEのコミュニケーション能力を確かめるときは、「話すのが得意か」ではなく、「どの工程で、誰に対して、どの方法で情報をやり取りできるか」で見ると、基準の記述と対応させやすくなります（当サイトの整理）。SEの工程ごとの作業は<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link>でご説明しています。
          </p>
        </section>

        <section id="itss" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITスキル標準V3：全職種共通の「パーソナル」スキル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITスキル標準（ITSS）は、IPAが「情報サービスの提供に必要な実務能力を明確化、体系化した指標」と説明している標準で、11職種・35専門分野・7段階のレベルを設定しています。V3 2011は2012年3月26日に公開されました。スキルカテゴリのうち「パーソナル」は「業務を遂行する際に必要とされる人間的側面のスキル」と説明され、リーダーシップ・コミュニケーション・ネゴシエーションの3つのスキル項目が、全職種共通で定義されています。スキルディクショナリでは、35の専門分野すべてに該当の印が付いています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>スキル項目</th>
                  <th className={th}>知識項目</th>
                  <th className={th}>細目（スキルディクショナリの記載）</th>
                  <th className={`${th} text-right`}>細目数</th>
                </tr>
              </thead>
              <tbody>
                {itssRows.map((r) => (
                  <tr key={r.know}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.know}</td>
                    <td className={td}>{r.detail}</td>
                    <td className={`${td} text-right`}>{r.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「ITスキル標準V3 2011」3部スキル編 概要部（p.8「全職種共通で定義」されるスキル項目の表）、同 スキルディクショナリ（PDF版 1ページ目「全職種共通 パーソナル」の行）、同 1部概要編。細目数は当サイトが数えたものです（2026年11月30日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            コミュニケーションの細目は12件で、話す・聞く（2Wayコミュニケーション）、文書やプレゼンテーションで伝える（情報伝達）、状況を理解して会議を運営する（情報の整理、分析、検索）の3つの側面から構成されています。なお、ITスキル標準は、同じスキル項目名であっても「実務におけるスキル発揮の対象、範囲、責任等が異なるため、職種ごとに求められるスキル内容は同一とはならない」としています。レベルが上がるほど、対象となる相手や責任の範囲が広がると読むのが適切です。
          </p>
        </section>

        <section id="dss" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デジタルスキル標準：ヒューマンスキル（リーダーシップ・コラボレーション）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            デジタルスキル標準（DSS）のDX推進スキル標準・共通スキルリスト（ver.2.0）は、5カテゴリー・67のスキル項目で構成されています。このうちパーソナルスキルは6項目で、ヒューマンスキル（リーダーシップ・コラボレーション）とコンセプチュアルスキル（ゴール設定・創造的な問題解決・批判的思考・適応力）に分かれています。人とのやり取りに関わるのは、ヒューマンスキルの2項目です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>サブカテゴリー</th>
                  <th className={th}>スキル項目</th>
                  <th className={th}>定義（共通スキルリストの記載）</th>
                  <th className={th}>学習項目</th>
                </tr>
              </thead>
              <tbody>
                {dssRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.cat}</td>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.def}</td>
                    <td className={td}>{r.learn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「デジタルスキル標準 ver.2.0（共通スキルリストExcel版）」スキル項目一覧・学習項目一覧・スキルマッピング（2026年11月30日に取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            パーソナルスキルの6項目は、フロントエンドエンジニア・バックエンドエンジニア・クラウドエンジニア／SREを含む17のロールすべてで重要度が「z（役割や状況に応じた実践力が必要）」とされ、ロールによる差は付けられていません。パーソナルスキル以外では、スキル項目67件のうち「チェンジマネジメント」と「ビジネスモデリングとコラボレーション」の2件が、定義の中で「コミュニケーション」に触れています。学習項目347件のうち「コミュニケーション」の語を含むのは9件で、「エンジニアとの円滑なコミュニケーション」（プロダクトのマネジメント）、「日常及び緊急時の情報共有とコミュニケーション」（インシデント対応と事業継続）などがあります（当サイト集計）。コンセプチュアルスキルのうち「批判的思考」の扱いは<Link href="/knowledge/logical-thinking/" className="text-blue-600 hover:underline">ロジカルシンキングとは</Link>でご説明しています。
          </p>
        </section>

        <section id="exam" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報処理技術者試験：13区分のシラバスの記載（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAが公開している13区分のシラバスを取得し、「要求される技能」に当たる記載（「〜する能力」の形の項目）のうち「コミュニケーション」の語を含むものを数えました。知識（「〜に関する知識」）や用語例は件数に含めていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験区分</th>
                  <th className={th}>シラバス</th>
                  <th className={`${th} text-right`}>技能の記載数</th>
                  <th className={th}>主な記載（抜粋）</th>
                </tr>
              </thead>
              <tbody>
                {examRows.map((r) => (
                  <tr key={r.exam}>
                    <td className={td}>{r.exam}</td>
                    <td className={td}>{r.ver}</td>
                    <td className={`${td} text-right`}>{r.skill}</td>
                    <td className={td}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">集計方法：各シラバスのPDFをテキストに変換し、改行を除いたうえで「コミュニケ」を検索して、該当する箇条書きを1件ずつ確認しました。行の折り返しで語が分かれた箇所や、「コミュニケ―ション」の表記ゆれも含めています（2026年11月30日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            技能としての記載が多いのは、プロジェクトマネージャ試験（13件）、システムアーキテクト試験（8件）、ITサービスマネージャ試験（8件）でした。プロジェクトマネージャ試験は、試験要綱（Ver.5.6）の業務と役割にも「プロジェクトのステークホルダと適切にコミュニケーションを取って，ステークホルダのニーズを満たすとともに，プロジェクトの目的の実現のためにステークホルダとの共創関係を構築し維持する」と記載しています。システムアーキテクト試験では、要件定義から結合テストまでの各工程のレビューで、適切なコミュニケーション方法を選んでレビューを進める能力が繰り返し挙がっており、設計を担うSEにとっては「レビューの進め方」が具体的な評価の対象になっていると読めます（当サイトの見方）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            一方、ITパスポート・基本情報技術者・応用情報技術者の各シラバスでは、プロジェクトのコミュニケーションのマネジメントや行動科学の用語例として記載されており、技能としての記載はありませんでした。試験の概要は<Link href="/cert/project-manager/" className="text-blue-600 hover:underline">プロジェクトマネージャ試験</Link>・<Link href="/cert/system-architect/" className="text-blue-600 hover:underline">システムアーキテクト試験</Link>・<Link href="/cert/it-service-manager/" className="text-blue-600 hover:underline">ITサービスマネージャ試験</Link>の各ページでご説明しています。
          </p>
        </section>

        <section id="mhlw" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業能力評価基準：情報システム職種の共通能力ユニット</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の職業能力評価基準には、ソフトウェア業を対象とした業種別の基準はありません（2026年11月30日時点の策定業種一覧で確認）。業種横断的な事務系職種の基準に「情報システム職種」があり、「システム化の推進やシステムマネジメントなど、社内の情報システムに係る計画作成、システム構築、運用管理等を行う仕事」と定義されています。この職種の共通能力ユニットの1つが「関係者との連携による業務の遂行」（概要：組織メンバーと協力しながら効率的に仕事を進める能力）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>レベル</th>
                  <th className={th}>ユニット番号</th>
                  <th className={`${th} text-right`}>職務遂行のための基準</th>
                  <th className={th}>主な基準（抜粋）</th>
                </tr>
              </thead>
              <tbody>
                {mhlwRows.map((r) => (
                  <tr key={r.unit}>
                    <td className={td}>{r.level}</td>
                    <td className={td}>{r.unit}</td>
                    <td className={`${td} text-right`}>{r.n}</td>
                    <td className={td}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「職業能力評価基準（事務系職種）」全体構成（様式2・情報システム職種）、共通能力ユニット「関係者との連携による業務の遂行」（Excel）、「レベル区分」（PDF）。基準の件数は当サイトが数えたものです（2026年11月30日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            レベル1では報告・連絡・相談や連絡手段の選択、レベル2ではキーパーソンへの早めの働きかけや利害が対立する相手との信頼関係、レベル3〜4では社内コンセンサスの構築や会議での議論のリードと、レベルが上がるにつれて求められる行動の範囲が広がっています。この基準は社内の情報システム部門を想定したもので、受託開発のSEにそのまま当てはまるものではありませんが、社内SEへの転職を考える方にとっては参考になります。社内SEの仕事は<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SEとは</Link>でご説明しています。
          </p>
        </section>

        <section id="onet" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">米国O*NET：Software Developersの重要度</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            O*NETは米国労働省が提供する職業情報のデータベースで、職業ごとに仕事の活動（Work Activities）やスキル（Skills）の重要度を0〜100で示しています。「Software Developers（15-1252.00）」のうち、コミュニケーションに関わる項目を抜き出しました。日本語の項目名は当サイトによる訳です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>項目（原文）</th>
                  <th className={th}>当サイト訳</th>
                  <th className={`${th} text-right`}>重要度</th>
                  <th className={th}>順位</th>
                </tr>
              </thead>
              <tbody>
                {onetRows.map((r) => (
                  <tr key={r.en}>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.en}</td>
                    <td className={td}>{r.ja}</td>
                    <td className={`${td} text-right`}>{r.score}</td>
                    <td className={td}>{r.rank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：O*NET OnLine「Details Report for: 15-1252.00 - Software Developers」（Updated 2026、2026年11月30日確認）。スキルはO*NET OnLine上で「Essential Skills」10項目と「Transferable Skills」25項目に分けて表示されており、順位は両者を合わせた35項目の中で当サイトが算出しました。米国の値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            仕事の活動では、「上司・同僚・部下とのコミュニケーション」（81）が、コンピュータを使った作業（90）、情報の処理（85）、意思決定と問題解決（84）、創造的な思考（83）に次ぐ5位でした。一方、「組織外の人とのコミュニケーション」は38で、社外とのやり取りよりもチーム内のやり取りの重要度が高く評価されています。スキルで最も高いのはプログラミング（75）と批判的思考（72）で、傾聴（60）・文章（56）・話すこと（53）はその次の層に位置します。能力（Abilities）では、口頭での理解（Oral Comprehension）と口頭での表現（Oral Expression）がいずれも69で、52項目中の最高値（同点6項目）でした。O*NETは米国の職業調査にもとづく値であり、日本のSEの職務範囲とは一致しない点にご注意ください。
          </p>
        </section>

        <section id="cross" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基準ごとの対照表（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上記の基準で、コミュニケーションに関わる項目がどこに置かれ、どれだけの記載があるかを1つの表にまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>基準・資料</th>
                  <th className={th}>該当する位置</th>
                  <th className={th}>項目数・値</th>
                  <th className={th}>補足</th>
                </tr>
              </thead>
              <tbody>
                {crossRows.map((r) => (
                  <tr key={r.src}>
                    <td className={td}>{r.src}</td>
                    <td className={td}>{r.where}</td>
                    <td className={td}>{r.count}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">集計方法：各資料のPDFをテキストに変換、Excelをシートごとに読み込み、「コミュニケ」「リーダーシップ」「コラボレーション」「ネゴシエーション」「連携」などの語を検索して該当箇所を確認し、件数を数えました（2026年11月30日、当サイト実施）。O*NETはWebページの表の値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            6つの資料を比べると、コミュニケーションの中身を最も細かく分けているのはITスキル標準V3（細目12件）で、行動の水準をレベル別に書いているのは職業能力評価基準です。情報処理技術者試験のシラバスは、レビュー・ステークホルダ対応・インシデント時の伝達など、作業の場面と結び付けて書いている点が特徴です。いずれの基準も、コミュニケーションを技術や業務知識と並ぶ独立した評価の対象として扱っています。一方で、転職者の採用理由を尋ねる公的統計には該当する選択肢がなく、採用の場面でどの程度重視されているかを数値で示す公的な資料は確認できませんでした。
          </p>
        </section>

        <section id="hiring" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職者の採用理由の統計での扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年転職者実態調査」（2026年9月25日公表）の事業所調査では、職種ごとに転職者を採用した理由（3つまでの複数回答）を尋ねています。選択肢は「専門知識・能力があるから」「経験を活かし即戦力になるから」「幅広い人脈を期待できるから」「職場への適応力があるから」「新卒者の採用が困難なため」「離職者の補充のため」「親会社・関連会社からの要請のため」「その他」で、コミュニケーション能力を直接示す選択肢はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SEが含まれる「専門的・技術的な仕事」で転職者を採用した事業所の回答は、「経験を活かし即戦力になるから」64.1％、「専門知識・能力があるから」51.2％、「離職者の補充のため」44.3％、「職場への適応力があるから」27.6％でした。事業所規模1,000人以上では、「専門知識・能力があるから」86.1％、「経験を活かし即戦力になるから」86.2％と、いずれも8割を超えています。
          </p>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「令和7年転職者実態調査の概況」表4 職種、事業所規模、転職者を採用した理由別事業所割合（職種：専門的・技術的な仕事）、同 図表データ（Excel）事表4。割合は「該当する職種で転職者を採用した事業所」を100とした値です。</p>
          <p className="text-slate-600 leading-relaxed">
            この結果からは、中途採用では経験と専門知識が主な採用理由であることが読み取れます。コミュニケーション能力は、それ単独で示すよりも、経験や専門知識を説明する中で、どのように関係者とやり取りして成果につなげたかとして伝えるほうが、採用理由の構造に合うと考えられます（当サイトの見方）。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職務経歴書・面接で基準の記述を使う方法（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「コミュニケーション能力があります」という表現だけでは、どの場面で何ができるかが伝わりません。基準に書かれた行動を手がかりにすると、自分の経験の中から示すべき事実を選びやすくなります。対応づけは当サイトによる整理で、記載する事実はご自身の実際の経験に限ってください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>基準の記述</th>
                  <th className={th}>職務経歴書・面接で示しやすい事実</th>
                </tr>
              </thead>
              <tbody>
                {useRows.map((r) => (
                  <tr key={r.basis}>
                    <td className={td}>{r.basis}</td>
                    <td className={td}>{r.fact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            事実は「対象（誰と）・方法（どの手段で）・結果（何が決まった、何が防げた）」の順に書くと、基準の記述と照らし合わせやすくなります。抽象的な表現を具体的な事実に書き換える例は<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方・例文</Link>で、職務経歴の整理は<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link>でご紹介しています。結論と根拠の組み立て方は<Link href="/knowledge/logical-thinking/" className="text-blue-600 hover:underline">ロジカルシンキングとは</Link>をご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SEの仕事・書類・面接の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、SEのコミュニケーション能力が公的な基準でどう書かれているかに絞ってご説明しました。関連するテーマは次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>SEの定義と工程ごとの作業：<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link></li>
            <li>要件定義・基本設計の範囲：<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link></li>
            <li>ステークホルダ対応を含むプロジェクトの管理：<Link href="/knowledge/project-management/" className="text-blue-600 hover:underline">ITプロジェクトマネジメントとは</Link></li>
            <li>論理的な説明の組み立て：<Link href="/knowledge/logical-thinking/" className="text-blue-600 hover:underline">ロジカルシンキングとは</Link></li>
            <li>書類での伝え方：<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方・例文</Link></li>
            <li>面接での説明：<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接対策</Link></li>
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
            <li>IPA「ITスキル標準V3 2011 ダウンロード」：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/download_v3_2011.html</li>
            <li>IPA「ITスキル標準V3 2011」1部 概要編（PDF）：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024840.pdf</li>
            <li>IPA「ITスキル標準V3 2011」3部スキル編 概要部（PDF）：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024844.pdf</li>
            <li>IPA「ITスキル標準V3 2011」3部スキル編 スキルディクショナリ（PDF）：https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024846.pdf</li>
            <li>IPA「デジタルスキル標準」資料ダウンロード：https://www.ipa.go.jp/jinzai/skill-standard/dss/download.html</li>
            <li>IPA「デジタルスキル標準 ver.2.0（共通スキルリストExcel版）」：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss-p_ver2.0_skilllist.xlsx</li>
            <li>IPA「試験要綱・シラバスについて」：https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</li>
            <li>IPA「試験要綱 Ver.5.6」：https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf</li>
            <li>IPA「プロジェクトマネージャ試験」シラバス Ver.7.1：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014gb-att/syllabus_pm_ver7_1.pdf</li>
            <li>IPA「システムアーキテクト試験」シラバス Ver.5.2：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014gx-att/syllabus_sa_ver5_2.pdf</li>
            <li>IPA「ITサービスマネージャ試験」シラバス Ver.5.1：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014kl-att/syllabus_sm_ver5_1.pdf</li>
            <li>IPA「システム監査技術者試験」シラバス Ver.6.2：https://www.ipa.go.jp/shiken/syllabus/nl10bi0000007tr8-att/syllabus_au_ver6_2.pdf</li>
            <li>IPA「情報処理安全確保支援士試験」シラバス Ver.2.1：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014ir-att/syllabus_sc_ver2_1.pdf</li>
            <li>IPA「データベーススペシャリスト試験」シラバス Ver.4.1：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014bm-att/syllabus_db_ver4_1.pdf</li>
            <li>IPA「ITストラテジスト試験」シラバス Ver.4.2：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014l7-att/syllabus_st_ver4_2.pdf</li>
            <li>IPA「ITパスポート試験」シラバス Ver.6.5：https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf</li>
            <li>IPA「基本情報技術者試験」シラバス Ver.9.2：https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf</li>
            <li>IPA「応用情報技術者試験」シラバス Ver.7.2：https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf</li>
            <li>IPA「情報セキュリティマネジメント試験」シラバス Ver.4.1：https://www.ipa.go.jp/shiken/syllabus/nl10bi0000007tch-att/syllabus_sg_ver4_1.pdf</li>
            <li>IPA「ネットワークスペシャリスト試験」シラバス Ver.4.1：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014fp-att/syllabus_nw_ver4_1.pdf</li>
            <li>IPA「エンベデッドシステムスペシャリスト試験」シラバス Ver.5.1：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014cn-att/syllabus_es_ver5_1.pdf</li>
            <li>厚生労働省「職業能力評価基準の策定業種一覧」：https://www.mhlw.go.jp/stf/newpage_04653.html</li>
            <li>厚生労働省「職業能力評価基準（事務系職種）」：https://www.mhlw.go.jp/stf/newpage_10327.html</li>
            <li>厚生労働省「職業能力評価基準（事務系職種）全体構成（様式1，2）」（Excel）：https://www.mhlw.go.jp/content/11800000/001132868.xlsx</li>
            <li>厚生労働省「共通能力ユニット 関係者との連携による業務の遂行」（Excel）：https://www.mhlw.go.jp/content/11800000/001134561.xls</li>
            <li>厚生労働省「職業能力評価基準におけるレベル区分の考え方」（PDF）：https://www.mhlw.go.jp/content/11800000/001132869.pdf</li>
            <li>厚生労働省「令和7年転職者実態調査の概況」：https://www.mhlw.go.jp/toukei/list/6-18c-r07.html</li>
            <li>厚生労働省「令和7年転職者実態調査の概況」（PDF）：https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaikyo.pdf</li>
            <li>厚生労働省「令和7年転職者実態調査」図表データ（Excel）：https://www.mhlw.go.jp/toukei/list/xls/6-18c-r07-zuhyo.xlsx</li>
            <li>O*NET OnLine「Details Report for: 15-1252.00 - Software Developers」：https://www.onetonline.org/link/details/15-1252.00</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SE（システムエンジニア）の仕事内容", href: "/knowledge/se/" },
              { name: "ロジカルシンキングとは", href: "/knowledge/logical-thinking/" },
              { name: "自己PRの書き方・例文", href: "/knowledge/self-pr/" },
              { name: "上流工程とは", href: "/knowledge/upstream/" },
              { name: "ITプロジェクトマネジメントとは", href: "/knowledge/project-management/" },
              { name: "プロジェクトマネージャ試験", href: "/cert/project-manager/" },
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
