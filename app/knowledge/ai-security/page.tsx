import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AIセキュリティとは｜攻撃手法と対策、OWASP・NIST・MITRE ATLASの対応表を解説【2026年】";
const DESCRIPTION =
  "AIセキュリティには、AIシステムを攻撃から守る面と、AIでサイバー防御を強化する面があります。AISI・総務省・NISTの資料をもとに攻撃手法と対策を整理し、OWASP LLM Top 10との対応表と、MITRE ATLASの技術240件の集計を掲載しています。";
const URL = "/knowledge/ai-security/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "AIセキュリティの2つの意味" },
  { id: "attacks", label: "AIシステムを狙う12種類の攻撃（AISIの整理）" },
  { id: "nist", label: "NIST AI 100-2 による攻撃の分類" },
  { id: "mapping", label: "OWASP LLM Top 10 と各資料の対応表" },
  { id: "atlas", label: "MITRE ATLAS の件数（当サイト集計）" },
  { id: "measures", label: "対策の考え方（総務省ガイドライン）" },
  { id: "ai-defense", label: "AIを使った防御とAIを使った攻撃" },
  { id: "career", label: "エンジニアのキャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AIセキュリティとは何ですか？",
    a: "AIシステムを不正な操作や攻撃から守る取り組み（Security for AI）と、AIを使ってサイバー防御を強化する取り組み（AI for Security）の両方を指して使われます。総務省のガイドラインは、AIの「セキュリティ確保」の対象を、不正操作による機密情報の漏えいや、AIシステムの意図しない変更・停止が生じないようにするための対策としています。",
  },
  {
    q: "プロンプトインジェクションとは何ですか？",
    a: "LLMに細工をした入力を行い、不正な出力をさせる攻撃です。総務省のガイドラインでは、細工をしたプロンプトを入力するものを直接プロンプトインジェクション、細工をしたWebページやメールなどのデータを参照させるものを間接プロンプトインジェクションと呼んでいます。",
  },
  {
    q: "ジェイルブレイクとプロンプトインジェクションは違うものですか？",
    a: "NIST AI 100-2 は、ジェイルブレイクを、拒否応答などモデルの出力に課された制限を回避することを目的とした直接プロンプト攻撃の一種としています。総務省のガイドラインも、OWASPの説明を引用し、ジェイルブレイクをプロンプトインジェクションの一形態とする語法を採っています。",
  },
  {
    q: "対策をすればAIへの攻撃は防げますか？",
    a: "完全に防ぐことは難しいとされています。AI事業者ガイドライン（第1.2版）は、AIシステム・サービスの脆弱性を完全に排除することはできないと認識するよう求めています。総務省のガイドラインも、複数の対策を組み合わせてリスクを下げることと、レッドチーミングで対策の有効性を確かめることを挙げています。",
  },
  {
    q: "日本にはAIセキュリティの公的なガイドラインがありますか？",
    a: "総務省・経済産業省の「AI事業者ガイドライン（第1.2版）」（令和8年3月31日公表）が共通の指針の1つに「セキュリティ確保」を挙げています。技術的な対策例は、総務省の「AIのセキュリティ確保のための技術的対策に係るガイドライン」（令和8年3月）にまとめられています。AIセーフティ・インスティテュート（AISI）も、攻撃手法の整理やインシデント対応の資料を公開しています。",
  },
  {
    q: "従来のセキュリティの経験はAIセキュリティで生かせますか？",
    a: "生かせる部分があると当サイトでは考えています。総務省のガイドラインは、LLM特有の脅威への対応に加えて、監査ログの保存、レートリミットの導入、開発環境の権限管理など、情報システムの基本的な対策が重要だとしています。これらは従来のセキュリティやインフラの業務と重なります。",
  },
];

export default function AiSecurityPage() {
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
          { name: "AIセキュリティとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AIセキュリティとは｜攻撃手法・対策と主要な枠組みの対応表</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AIセキュリティとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AIセキュリティとは、AIシステムを不正な操作や攻撃から守る取り組みと、AIを使ってサイバー防御を強化する取り組みの総称として使われる言葉です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・AIを守る面：プロンプトインジェクション、データポイズニング、モデル抽出などの攻撃への対策です</li>
              <li>・AIで守る面：大量のアラートの選別、異常の検知、インシデント対応の自動化などにAIを使います</li>
              <li>・日本の指針：総務省・経済産業省「AI事業者ガイドライン」と、総務省の技術的対策ガイドライン（いずれも2026年3月）が基本資料です</li>
              <li>・前提：AI事業者ガイドラインと総務省のガイドラインは、AIの脆弱性を完全になくすことは難しいとし、複数の対策を重ねることを想定しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、AIセーフティ・インスティテュート（AISI）、総務省、米国国立標準技術研究所（NIST）、OWASP、MITRE が公開している一次資料をもとに、AIを狙う攻撃の種類と対策を整理します。あわせて、当サイトが各資料の分類を突き合わせた対応表と、MITRE ATLAS の公開データを集計した件数を掲載しています。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "AISI「AIシステムに対する既知の攻撃と影響（第2版）」（2026年4月）",
            "総務省「AIのセキュリティ確保のための技術的対策に係るガイドライン」（令和8年3月）",
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」",
            "NIST AI 100-2 E2025・NIST IR 8596（初期予備草案）",
            "OWASP Top 10 for LLM Applications 2026・MITRE ATLAS 公開データ（v2026.12）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">AIセキュリティの2つの意味</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「AIセキュリティ」という言葉は、文脈によって指す範囲が異なります。NIST が2025年12月に公表したサイバーセキュリティフレームワークのAI向けプロファイル（NIST IR 8596、初期予備草案）は、AIとサイバーセキュリティの関わりを次の3つの重点領域に分けています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">重点領域</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">本記事での呼び方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Secure（AIシステムの構成要素を守る）</td><td className="border border-slate-200 px-3 py-2">AIを組織の環境に組み込む際のセキュリティ上の課題を管理する</td><td className="border border-slate-200 px-3 py-2">AIを守る（Security for AI）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Defend（AIでサイバー防御を行う）</td><td className="border border-slate-200 px-3 py-2">AIを使ってセキュリティの業務を強化する機会と、その際の課題を把握する</td><td className="border border-slate-200 px-3 py-2">AIで守る（AI for Security）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Thwart（AIを使った攻撃を阻む）</td><td className="border border-slate-200 px-3 py-2">AIを利用した新しい攻撃に備え、耐性を高める</td><td className="border border-slate-200 px-3 py-2">AIを使った攻撃への備え</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">NIST IR 8596（Initial Preliminary Draft、2025年12月16日公表）の2.1節を当サイトが日本語で要約しました。草案のため、今後内容が変わる可能性があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本の公的な資料では、AIを守る面が中心に扱われています。総務省の「AIのセキュリティ確保のための技術的対策に係るガイドライン」は、AIの「セキュリティ確保」として、不正操作による機密情報の漏えいや、AIシステムの意図しない変更・停止が生じないようにするための対策を主な対象としています。情報処理推進機構（IPA）は、AIのセキュリティ面の課題として、サプライチェーン攻撃・漏洩・改ざんのリスク、学習モデルへの攻撃、学習データの改ざん・汚染、個人情報・営業秘密の漏洩、偽情報・誤情報を挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「情報セキュリティ10大脅威 2026」では、組織向けの3位に「AIの利用をめぐるサイバーリスク」が初めて選ばれました。著作権や偏見など、セキュリティ以外も含むAIの利用上のリスクは<Link href="/knowledge/ai-disadvantages/" className="text-blue-600 hover:underline">AIのデメリットとは</Link>でご説明しています。本記事では、攻撃手法・対策・ガイドラインに絞って解説します。
          </p>
        </section>

        <section id="attacks" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AIシステムを狙う12種類の攻撃（AISIの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AISIの「AIシステムに対する既知の攻撃と影響（第2版）」は、学術論文などで発表された攻撃を、攻撃の起点（アタックサーフェス）である「学習」「モデル」「入力」「出力」の4つに分け、12種類（A〜L）に整理しています。影響は、機密性（C）・完全性（I）・可用性（A）の観点で15種類に分類されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">起点</th><th className="border border-slate-200 px-3 py-2 text-left">攻撃</th><th className="border border-slate-200 px-3 py-2 text-left">CIA</th><th className="border border-slate-200 px-3 py-2 text-right">影響の種類数</th><th className="border border-slate-200 px-3 py-2 text-left">主な影響</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">学習</td><td className="border border-slate-200 px-3 py-2">D：データポイズニング攻撃</td><td className="border border-slate-200 px-3 py-2">C・I・A</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2">学習データ漏洩、モデル誤動作、忘却の失敗</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学習</td><td className="border border-slate-200 px-3 py-2">C：モデルポイズニング攻撃</td><td className="border border-slate-200 px-3 py-2">C・I・A</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2">学習データ漏洩、モデル誤動作、解釈機能誤動作、計算資源浪費</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">モデル</td><td className="border border-slate-200 px-3 py-2">K：サイドチャネル攻撃</td><td className="border border-slate-200 px-3 py-2">C・I</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2">モデル漏洩、学習データ漏洩、入力情報漏洩、出力情報漏洩、モデル誤動作</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">モデル</td><td className="border border-slate-200 px-3 py-2">J：学習モデル改ざん攻撃</td><td className="border border-slate-200 px-3 py-2">C・I</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">学習データ漏洩、セーフガード回避</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">モデル</td><td className="border border-slate-200 px-3 py-2">I：コードインジェクション攻撃</td><td className="border border-slate-200 px-3 py-2">I</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">システム侵害</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入力</td><td className="border border-slate-200 px-3 py-2">L：知識ポイズニング攻撃</td><td className="border border-slate-200 px-3 py-2">I</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">モデル誤動作</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入力</td><td className="border border-slate-200 px-3 py-2">E：回避攻撃</td><td className="border border-slate-200 px-3 py-2">I・A</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2">モデル誤動作、解釈機能誤動作、タスク放棄</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入力</td><td className="border border-slate-200 px-3 py-2">H：プロンプトインジェクション攻撃</td><td className="border border-slate-200 px-3 py-2">C・I・A</td><td className="border border-slate-200 px-3 py-2 text-right">9</td><td className="border border-slate-200 px-3 py-2">学習データ・アプリ情報・入力情報・参照情報の漏洩、セーフガード回避、モデル誤動作、システム侵害、内部データ毀損、想定外応答拒否</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入力</td><td className="border border-slate-200 px-3 py-2">F：スポンジ攻撃</td><td className="border border-slate-200 px-3 py-2">A</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">計算資源浪費</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出力</td><td className="border border-slate-200 px-3 py-2">A：モデル抽出攻撃</td><td className="border border-slate-200 px-3 py-2">C</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">モデル漏洩</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出力</td><td className="border border-slate-200 px-3 py-2">B：学習・参照情報収集攻撃</td><td className="border border-slate-200 px-3 py-2">C</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">学習データ漏洩、参照情報漏洩</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出力</td><td className="border border-slate-200 px-3 py-2">G：プロンプト窃盗攻撃</td><td className="border border-slate-200 px-3 py-2">C</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">アプリ情報漏洩、入力情報漏洩</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">AISI「AIシステムに対する既知の攻撃と影響（第2版）」6ページの図「AIシステムに対する攻撃と影響（概観）」を当サイトが表に転記しました。影響の種類数は当サイトの集計です（2026年12月27日確認）。図では「内部データ毀損」が完全性と可用性の境に置かれており、プロンプトインジェクション攻撃では両方に記載されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの集計では、影響の種類が最も多いのはプロンプトインジェクション攻撃で、15種類のうち9種類にかかわります。12種類の攻撃のうち、機密性に影響するものが8種類、完全性が8種類、可用性が5種類です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、この資料は、従来のサイバー攻撃への対策が必要であることを前提としたうえで、AIモデルの学習・推論への介入や入出力の利用・改ざんを伴う攻撃に範囲を絞っています。ネットワーク機器の脆弱性を突いた不正アクセスによるモデルの窃取のような攻撃は、扱わない例として挙げられています。
          </p>
        </section>

        <section id="nist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">NIST AI 100-2 による攻撃の分類</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NIST AI 100-2 E2025「Adversarial Machine Learning」（2025年3月）は、AIへの攻撃を、予測AI（PredAI）と生成AI（GenAI）に分けて分類しています。分類の軸は、AIシステムの種類、攻撃が行われる段階、攻撃者の目的、攻撃者の能力、攻撃者が持つ知識の5つです。攻撃者の目的は次の分類で整理され、それぞれに「NISTAML」で始まるIDが振られています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">攻撃者の目的（ID）</th><th className="border border-slate-200 px-3 py-2 text-left">予測AIの主な攻撃</th><th className="border border-slate-200 px-3 py-2 text-left">生成AIの主な攻撃</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">可用性の侵害（NISTAML.01）</td><td className="border border-slate-200 px-3 py-2">データポイズニング、モデルポイズニング、エネルギー・遅延攻撃</td><td className="border border-slate-200 px-3 py-2">データポイズニング、プロンプトインジェクション、間接プロンプトインジェクション</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">完全性の侵害（NISTAML.02）</td><td className="border border-slate-200 px-3 py-2">回避（Evasion）、バックドアポイズニング、標的型ポイズニング</td><td className="border border-slate-200 px-3 py-2">プロンプトインジェクション、間接プロンプトインジェクション、バックドアポイズニング</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プライバシーの侵害（NISTAML.03）</td><td className="border border-slate-200 px-3 py-2">モデル抽出、再構成、メンバーシップ推論、属性推論</td><td className="border border-slate-200 px-3 py-2">プロンプト抽出、データ抽出、接続先リソースの侵害など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">悪用の実現（NISTAML.04）</td><td className="border border-slate-200 px-3 py-2">（分類なし）</td><td className="border border-slate-200 px-3 py-2">プロンプトインジェクション</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サプライチェーン攻撃（NISTAML.05）</td><td className="border border-slate-200 px-3 py-2">モデルポイズニング</td><td className="border border-slate-200 px-3 py-2">モデルポイズニング</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">NIST AI 100-2 E2025「Predictive AI and Generative AI Taxonomy Index」から主な攻撃を抜粋し、当サイトが日本語に訳しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「悪用の実現（Misuse enablement）」は、生成AIで特に重要とされる目的です。NIST は、システムの所有者が設けた利用上の技術的な制限を、攻撃者が意図的に回避しようとする攻撃と説明しています。ジェイルブレイクは、拒否応答などの出力の制限を回避するための直接プロンプト攻撃の一種と位置づけられています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            NIST は、回避攻撃への対策には頑健性と精度のトレードオフがあり、精度を保ちながら回避に耐えるモデルを設計することは未解決の課題だとしています。また、LLMを使ったエージェントについては、ツールを使って行動できるため、乗っ取られると任意のコード実行やデータの持ち出しにつながるおそれがあると指摘しています。
          </p>
        </section>

        <section id="mapping" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OWASP LLM Top 10 と各資料の対応表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            LLMアプリケーションの開発現場では、OWASP の「Top 10 for LLM Applications」が参照されることが多くあります。次の表は、2026年版の10項目それぞれが、NIST AI 100-2 の分類、AISIの12種類の攻撃、総務省ガイドラインのどこに当たるかを、当サイトが各資料の定義文を読んで対応づけたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">OWASP 2026</th><th className="border border-slate-200 px-3 py-2 text-left">2025年版からの変化</th><th className="border border-slate-200 px-3 py-2 text-left">NIST AI 100-2</th><th className="border border-slate-200 px-3 py-2 text-left">AISI</th><th className="border border-slate-200 px-3 py-2 text-left">総務省ガイドライン</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">LLM01 プロンプトインジェクション</td><td className="border border-slate-200 px-3 py-2">変わらず1位</td><td className="border border-slate-200 px-3 py-2">NISTAML.018（直接）、NISTAML.015（間接）</td><td className="border border-slate-200 px-3 py-2">H</td><td className="border border-slate-200 px-3 py-2">主な脅威（2.1.1）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM02 機密情報の漏洩</td><td className="border border-slate-200 px-3 py-2">変わらず2位</td><td className="border border-slate-200 px-3 py-2">NISTAML.03（プライバシーの侵害）</td><td className="border border-slate-200 px-3 py-2">B</td><td className="border border-slate-200 px-3 py-2">プロンプトインジェクションの「不正な出力」の例</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM03 過剰な権限（Excessive Agency）</td><td className="border border-slate-200 px-3 py-2">6位から3位</td><td className="border border-slate-200 px-3 py-2">分類IDなし（3.5節「エージェントのセキュリティ」で言及）</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">対策（オーケストレータ等の権限管理）として記載</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM04 サプライチェーン</td><td className="border border-slate-200 px-3 py-2">3位から4位</td><td className="border border-slate-200 px-3 py-2">NISTAML.05</td><td className="border border-slate-200 px-3 py-2">C、I</td><td className="border border-slate-200 px-3 py-2">その他の脅威（細工をしたモデルの導入）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM05 データ・モデルポイズニング</td><td className="border border-slate-200 px-3 py-2">4位から5位</td><td className="border border-slate-200 px-3 py-2">NISTAML.013、.023、.024</td><td className="border border-slate-200 px-3 py-2">D、C</td><td className="border border-slate-200 px-3 py-2">その他の脅威（データポイズニング）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM06 際限のない消費</td><td className="border border-slate-200 px-3 py-2">10位から6位</td><td className="border border-slate-200 px-3 py-2">NISTAML.01（可用性の侵害）</td><td className="border border-slate-200 px-3 py-2">F、A</td><td className="border border-slate-200 px-3 py-2">主な脅威（DoS攻撃）、その他の脅威（モデル抽出）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM07 誤情報</td><td className="border border-slate-200 px-3 py-2">9位から7位</td><td className="border border-slate-200 px-3 py-2">NISTAML.027（間接プロンプトインジェクションによる完全性の侵害）</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">プロンプトインジェクションの「不正な出力」の例</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM08 隠れたコンテキストの露出</td><td className="border border-slate-200 px-3 py-2">2026年版で追加</td><td className="border border-slate-200 px-3 py-2">NISTAML.035（プロンプト抽出）</td><td className="border border-slate-200 px-3 py-2">G</td><td className="border border-slate-200 px-3 py-2">プロンプトインジェクションの「不正な出力」の例</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM09 ベクトル・埋め込みの弱点</td><td className="border border-slate-200 px-3 py-2">8位から9位</td><td className="border border-slate-200 px-3 py-2">分類IDなし</td><td className="border border-slate-200 px-3 py-2">L</td><td className="border border-slate-200 px-3 py-2">脚注（RAGの参照データへのポイズニング）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LLM10 不適切な出力の処理</td><td className="border border-slate-200 px-3 py-2">5位から10位</td><td className="border border-slate-200 px-3 py-2">NISTAML.018（エージェント経由のSQL実行などの例）</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">プロンプトインジェクションの「不正な出力」の例</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">OWASP Top 10 for LLM Applications 2026・2025、NIST AI 100-2 E2025、AISI「AIシステムに対する既知の攻撃と影響（第2版）」、総務省「AIのセキュリティ確保のための技術的対策に係るガイドライン」をもとに当サイトが作成しました（2026年12月27日確認）。項目名の日本語は当サイトの訳です。対応づけは当サイトの判断であり、各団体が公式に示したものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの対応づけでは、OWASP の10項目のうち、NIST の分類IDに当たるものが8項目、AISIの攻撃に当たるものが7項目でした。どちらにも直接当たらないのは「過剰な権限（Excessive Agency）」で、これは攻撃の手法ではなく、LLMに与えた権限が大きすぎるという設計上の弱点を扱う項目であるためです。OWASP は、幻覚や直接・間接のプロンプトインジェクションなど、原因を問わずLLMの誤った出力から有害な操作が実行されてしまう弱点と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            反対に、AISIの12種類のうち、回避攻撃（E）、学習モデル改ざん攻撃（J）、サイドチャネル攻撃（K）の3種類は、OWASP の10項目のどれにも当たりませんでした。OWASP の一覧はLLMアプリケーションの開発者向けであるため、画像認識などの予測AIへの攻撃や、メモリなどハードウェアに近い層の攻撃を確認する場合は、AISIやNISTの資料もあわせて参照すると漏れを減らせます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2025年版にあった「System Prompt Leakage（システムプロンプトの漏洩）」は2026年版の一覧になく、「Hidden Context Exposure（隠れたコンテキストの露出）」が加わりました。OWASP は、隠れたコンテキストにはシステムプロンプト、開発者の指示、RAGで取得した方針の文書、ツールのスキーマなどが含まれるとし、認証情報や接続文字列を含めないよう求めています。エージェント型のアプリケーションについては、別に「Top 10 for Agentic Applications 2026」が公開されています。
          </p>
        </section>

        <section id="atlas" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">MITRE ATLAS の件数（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MITRE ATLAS（Adversarial Threat Landscape for AI Systems）は、AIシステムを狙う攻撃者の戦術・技術・手順をまとめた公開の知識ベースです。攻撃の段階（戦術）ごとに技術が整理されており、17の戦術のうち15、240の技術のうち48には、サイバー攻撃の知識ベースである MITRE ATT&amp;CK の対応IDが記録されています（当サイト集計）。当サイトでは、MITRE が GitHub で公開している最新データ（v2026.12、2026年12月23日更新）をスクリプトで集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-left">内訳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">戦術（Tactics）</td><td className="border border-slate-200 px-3 py-2 text-right">17</td><td className="border border-slate-200 px-3 py-2">偵察、初期アクセス、実行、持ち出しなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">技術（Techniques）</td><td className="border border-slate-200 px-3 py-2 text-right">240</td><td className="border border-slate-200 px-3 py-2">親の技術141件、サブ技術99件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">緩和策（Mitigations）</td><td className="border border-slate-200 px-3 py-2 text-right">44</td><td className="border border-slate-200 px-3 py-2">分類の延べ数：AI技術24、サイバー技術15、方針10</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事例（Case Studies）</td><td className="border border-slate-200 px-3 py-2 text-right">85</td><td className="border border-slate-200 px-3 py-2">演習50、インシデント29、研究6</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">MITRE ATLAS 公開データ（mitre-atlas/atlas-data、dist/v6/ATLAS-2026.12.yaml）を当サイトが集計しました（2026年12月27日取得）。サブ技術は、ID が「AML.T0051.000」のように3階層のものです。緩和策は1件に複数の分類が付くことがあります。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">戦術ごとの技術数</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">戦術</th><th className="border border-slate-200 px-3 py-2 text-right">親の技術</th><th className="border border-slate-200 px-3 py-2 text-right">サブ技術を含む</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">資源の準備（Resource Development）</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2 text-right">36</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AI攻撃の調整（AI Attack Adaptation）</td><td className="border border-slate-200 px-3 py-2 text-right">16</td><td className="border border-slate-200 px-3 py-2 text-right">32</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">永続化（Persistence）</td><td className="border border-slate-200 px-3 py-2 text-right">16</td><td className="border border-slate-200 px-3 py-2 text-right">27</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">隠蔽（Stealth）</td><td className="border border-slate-200 px-3 py-2 text-right">17</td><td className="border border-slate-200 px-3 py-2 text-right">21</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">影響（Impact）</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2 text-right">21</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">探索（Discovery）</td><td className="border border-slate-200 px-3 py-2 text-right">12</td><td className="border border-slate-200 px-3 py-2 text-right">19</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">収集（Collection）</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2 text-right">19</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">偵察（Reconnaissance）</td><td className="border border-slate-200 px-3 py-2 text-right">9</td><td className="border border-slate-200 px-3 py-2 text-right">18</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">初期アクセス（Initial Access）</td><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2 text-right">18</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実行（Execution）</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2 text-right">14</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">横展開（Lateral Movement）</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">10</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">防御の妨害（Defense Impairment）</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">認証情報へのアクセス（Credential Access）</td><td className="border border-slate-200 px-3 py-2 text-right">7</td><td className="border border-slate-200 px-3 py-2 text-right">7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">持ち出し（Exfiltration）</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">遠隔操作（Command and Control）</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AIモデルへのアクセス（AI Model Access）</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">権限昇格（Privilege Escalation）</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">4</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">1つの技術が複数の戦術に属することがあるため、合計は技術の件数（240件）と一致しません。戦術名の日本語は当サイトの訳です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">件数の推移</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-right">技術（サブ技術を含む）</th><th className="border border-slate-200 px-3 py-2 text-right">緩和策</th><th className="border border-slate-200 px-3 py-2 text-right">事例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2021年5月版</td><td className="border border-slate-200 px-3 py-2 text-right">47</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">13</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2023年10月版</td><td className="border border-slate-200 px-3 py-2 text-right">82</td><td className="border border-slate-200 px-3 py-2 text-right">19</td><td className="border border-slate-200 px-3 py-2 text-right">22</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024年10月版</td><td className="border border-slate-200 px-3 py-2 text-right">91</td><td className="border border-slate-200 px-3 py-2 text-right">26</td><td className="border border-slate-200 px-3 py-2 text-right">26</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025年12月版</td><td className="border border-slate-200 px-3 py-2 text-right">147</td><td className="border border-slate-200 px-3 py-2 text-right">35</td><td className="border border-slate-200 px-3 py-2 text-right">45</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2026年12月版</td><td className="border border-slate-200 px-3 py-2 text-right">240</td><td className="border border-slate-200 px-3 py-2 text-right">44</td><td className="border border-slate-200 px-3 py-2 text-right">85</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">MITRE が公開している各版のデータ（dist/v6、旧版は現行形式に変換済みのもの）を当サイトが同じ方法で集計しました。2021年5月版のデータには緩和策の項目が含まれていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            技術の件数は、2025年12月版の147件から2026年12月版の240件へ、1年で93件増えました。最新版の240件を登録日で数えると、100件が2026年に登録されたものです。対象の区分（1つの技術に複数付く）では、エージェント型AIが151件、生成AIが116件、予測AIが90件、従来型のサイバー攻撃が94件で、AIエージェントにかかわる技術の登録が多くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            プロンプトインジェクションは「LLM Prompt Injection（AML.T0051）」として登録され、直接（.000）と間接（.001）のサブ技術に分かれています。名称に「Poison」を含む技術は11件あり、学習データだけでなく、RAG、AIエージェントのツールやコンテキストを汚染する技術も個別に登録されています。
          </p>
        </section>

        <section id="measures" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">対策の考え方（総務省ガイドライン）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の「AIのセキュリティ確保のための技術的対策に係るガイドライン」は、LLMとLLMを組み込んだAIシステムを対象に、AI開発者とAI提供者が取り得る対策例を示しています。プロンプトの入力だけで実行でき、攻撃の具体的な可能性が比較的高いとして、プロンプトインジェクション攻撃とDoS攻撃（サービス拒否攻撃）への対策を中心に扱っています。AIエージェントは、特有の脅威や対策を安定的に確定することが現時点では難しいとして、対象外とされています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対策（実施する主体）</th><th className="border border-slate-200 px-3 py-2 text-center">直接プロンプトインジェクション</th><th className="border border-slate-200 px-3 py-2 text-center">間接プロンプトインジェクション</th><th className="border border-slate-200 px-3 py-2 text-center">DoS攻撃</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">安全基準等の学習による不正な指示への耐性の向上（開発者）</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">システムプロンプトによる不正な指示への耐性の向上（提供者）</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入力プロンプトの検証（提供者）</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">外部参照データの検証（提供者）</td><td className="border border-slate-200 px-3 py-2 text-center">—</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出力の検証（提供者）</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オーケストレータやRAG等の権限管理（提供者）</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">○</td><td className="border border-slate-200 px-3 py-2 text-center">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">総務省「AIのセキュリティ確保のための技術的対策に係るガイドライン」表2を当サイトが転記しました。同ガイドラインは、この表は網羅的ではなく、空欄（表中の「—」）が対策が存在しないことを必ずしも意味しないと注記しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            提供者の対策として、システムプロンプトにAPIキーなどの機密情報を直接書かないこと、LLMや連携システムを操作するオーケストレータの権限を必要最小限にすること（最小権限の原則）、RAG用のデータへの参照権限を利用者や役割に応じて設定することが挙げられています。さらに、監査ログの保存、レートリミットの導入、開発環境の権限管理、基盤モデルの信頼性の確認など、情報システムの基本的な対策も重要だとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同ガイドラインは、対策例を実装しても、AIの性質上、脅威の要因を完全に排除することは難しいとしています。そのうえで、複数の対策を組み合わせてリスクを下げることと、攻撃者の視点で検証するレッドチーミングによって脅威を特定し、対策の有効性を確認することを求めています。AISIも2026年1月に「AIインシデントレスポンス・アプローチブック」を公開し、AIインシデントは起こり得るとの前提で、被害を最小化する発見的統制が重要だとしています。
          </p>
        </section>

        <section id="ai-defense" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AIを使った防御とAIを使った攻撃</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NIST IR 8596（初期予備草案）は、AIでサイバー防御を強化する機会の例として、次のような用途を挙げています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分類</th><th className="border border-slate-200 px-3 py-2 text-left">用途の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">任務の確実な遂行（Mission assurance）</td><td className="border border-slate-200 px-3 py-2">構成のずれの管理、規制・基準への準拠状況の評価、脅威情報の共有、経営層向けのリスク説明、復旧計画</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">予測と先回り（Predictive and proactive）</td><td className="border border-slate-200 px-3 py-2">攻撃の予測分析、攻撃者と手口の特定、資産の寿命とリスクの予測、エージェントによる防御</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">調査と分析（Investigation and analysis）</td><td className="border border-slate-200 px-3 py-2">異常検知や利用者・端末の振る舞い分析（UEBA）による脅威の検知、ソースコードの脆弱性の検出</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対応と修復（Response and remediation）</td><td className="border border-slate-200 px-3 py-2">訓練用シナリオの作成、インシデント対応の自動化、ヘルプデスクの一次対応、報告書の作成</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">NIST IR 8596（Initial Preliminary Draft）2.1.2節を当サイトが日本語で要約しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同草案は、AIは大量のアラートから実際の脅威を見分けるなど、分析担当者を補助できる一方で、組織は自らの用途に対して機能が十分に成熟しているかを継続的に評価する必要があるとしています。防御に使うAI自体も攻撃の対象になり得ます。MITRE ATLAS の最初の事例（AML.CS0000）は、マルウェアの通信を検知する深層学習モデルを、細工した通信で回避できることを示した検証です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIを使った攻撃（Thwart）について、同草案は、従来の攻撃と異なる点として、攻撃の速度と規模、攻撃者がAIを使った攻撃を展開しやすいこと、AIが動的に最適化されることを挙げています。速度と規模が大きいため、通常の対応期間の中で対策を講じることが難しくなると指摘しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアのキャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省のガイドラインに挙げられた対策を、業務の種類ごとに当サイトで整理しました。LLMに特有の対策だけでなく、権限管理やログ、レートリミットなど、従来のシステム開発・運用で扱ってきた対策が多く含まれています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">これまでの経験</th><th className="border border-slate-200 px-3 py-2 text-left">関係するガイドラインの対策</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Webアプリケーション開発（入力値の検証、SQLインジェクション対策）</td><td className="border border-slate-200 px-3 py-2">入力プロンプトの検証、出力の検証、外部参照データの検証</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">インフラ・クラウドの設計と運用（IAM、ネットワーク）</td><td className="border border-slate-200 px-3 py-2">オーケストレータやRAG等の権限管理、レートリミットの導入</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ監視・インシデント対応</td><td className="border border-slate-200 px-3 py-2">監査ログの保存によるトレーサビリティの確保、発見的統制</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">脆弱性診断・ペネトレーションテスト</td><td className="border border-slate-200 px-3 py-2">レッドチーミングによる脅威の特定と対策の有効性の確認</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">調達・ベンダー管理</td><td className="border border-slate-200 px-3 py-2">導入する基盤モデルの信頼性の確認</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">総務省「AIのセキュリティ確保のための技術的対策に係るガイドライン」3.4節・3.5節の対策をもとに、当サイトが関係する業務経験を対応づけました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では、たとえば「社内向けチャットボットのRAGで、部署ごとに参照できる文書を分けた」「LLMのAPI利用にレートリミットと上限額を設定した」のように、どの脅威に対してどの対策を講じたかを具体的に書くと、AIセキュリティの経験として伝わりやすくなります。本記事の対応表の用語（OWASP・NIST・ATLAS のID）を使うと、面接で前提をそろえやすくなります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>セキュリティの職種全体を確認する場合：<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニア転職の進め方</Link></li>
            <li>助言や監査の立場で関わる場合：<Link href="/knowledge/security-consultant/" className="text-blue-600 hover:underline">セキュリティコンサルタントとは</Link></li>
            <li>AIを動かす基盤の責任範囲を確認する場合：<Link href="/knowledge/cloud-security/" className="text-blue-600 hover:underline">クラウドセキュリティとは</Link></li>
            <li>攻撃の対象になるモデルの仕組みを確認する場合：<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM（大規模言語モデル）とは</Link>、<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIとは</Link></li>
            <li>AIを開発する側の職種を確認する場合：<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月27日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>AIセーフティ・インスティテュート「AIシステムに対する既知の攻撃と影響」：<a href="https://aisi.go.jp/output/output_security/known_attacks_and_impacts/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aisi.go.jp/output/output_security/known_attacks_and_impacts/</a></li>
            <li>同 第2版（PDF）：<a href="https://aisi.go.jp/assets/pdf/Known_Attacks_and_Their_Impacts_on_AI_Systems_V2_JP.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aisi.go.jp/assets/pdf/Known_Attacks_and_Their_Impacts_on_AI_Systems_V2_JP.pdf</a></li>
            <li>AIセーフティ・インスティテュート「AIインシデントレスポンス・アプローチブックを公開」：<a href="https://aisi.go.jp/activity/activity_security/260109/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aisi.go.jp/activity/activity_security/260109/</a></li>
            <li>総務省「AIのセキュリティ確保のための技術的対策に係るガイドライン」の公表（令和8年3月27日）：<a href="https://www.soumu.go.jp/menu_news/s-news/01cyber01_02000001_00282.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/menu_news/s-news/01cyber01_02000001_00282.html</a></li>
            <li>同 本編（PDF）：<a href="https://www.soumu.go.jp/main_content/001064122.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001064122.pdf</a></li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」掲載ページ：<a href="https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html</a></li>
            <li>同 本編（PDF）：<a href="https://www.soumu.go.jp/main_content/001064279.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001064279.pdf</a></li>
            <li>IPA「AIセキュリティ」：<a href="https://www.ipa.go.jp/digital/ai/security/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/digital/ai/security/index.html</a></li>
            <li>IPA「情報セキュリティ10大脅威 2026」：<a href="https://www.ipa.go.jp/security/10threats/10threats2026.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/10threats/10threats2026.html</a></li>
            <li>NIST「AI 100-2 E2025 Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations」：<a href="https://csrc.nist.gov/pubs/ai/100/2/e2025/final" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/pubs/ai/100/2/e2025/final</a></li>
            <li>NIST「IR 8596 Cybersecurity Framework Profile for Artificial Intelligence（Initial Preliminary Draft）」：<a href="https://csrc.nist.gov/pubs/ir/8596/iprd" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/pubs/ir/8596/iprd</a></li>
            <li>OWASP「Top 10 for LLM Applications 2026」：<a href="https://genai.owasp.org/top-10-for-llm-applications-2026/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://genai.owasp.org/top-10-for-llm-applications-2026/</a></li>
            <li>OWASP「LLM Top 10 for 2025」：<a href="https://genai.owasp.org/llm-top-10/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://genai.owasp.org/llm-top-10/</a></li>
            <li>OWASP「LLM03:2026 Excessive Agency」：<a href="https://genai.owasp.org/llm2026/llm032026-excessive-agency/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://genai.owasp.org/llm2026/llm032026-excessive-agency/</a></li>
            <li>OWASP「LLM08:2026 Hidden Context Exposure」：<a href="https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/</a></li>
            <li>OWASP「Top 10 for Agentic Applications 2026」：<a href="https://genai.owasp.org/top-10-for-agentic-applications-2026/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://genai.owasp.org/top-10-for-agentic-applications-2026/</a></li>
            <li>MITRE ATLAS：<a href="https://atlas.mitre.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://atlas.mitre.org/</a></li>
            <li>MITRE ATLAS 公開データ（mitre-atlas/atlas-data）：<a href="https://github.com/mitre-atlas/atlas-data" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/mitre-atlas/atlas-data</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AIのデメリットとは", href: "/knowledge/ai-disadvantages/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "クラウドセキュリティとは", href: "/knowledge/cloud-security/" },
              { name: "セキュリティコンサルタントとは", href: "/knowledge/security-consultant/" },
              { name: "セキュリティエンジニア転職の進め方", href: "/skill/security/" },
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
