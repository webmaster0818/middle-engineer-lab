import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "研修の種類一覧｜OJT・OFF-JT・自己啓発の違いと内容18項目の実施率、IT業界の受講状況【2026年】";
const DESCRIPTION =
  "研修の種類を、厚生労働省の令和7年度能力開発基本調査で整理しました。OJT・OFF-JT・自己啓発の違い、階層別・テーマ別の18項目の実施率、情報通信業の実施状況、年代別の受講時間、転職先の研修の確認方法を掲載しています。";
const URL = "/knowledge/training-types/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "three", label: "OJT・OFF-JT・自己啓発の違い" },
  { id: "list", label: "研修の内容の種類と実施率（18項目）" },
  { id: "place", label: "研修を実施する機関の種類" },
  { id: "it", label: "情報通信業の研修の実施状況" },
  { id: "age", label: "年代別の受講率と受講時間" },
  { id: "check", label: "転職先の研修を確認する質問" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "研修の種類にはどのようなものがありますか？",
    a: "大きくはOJT、OFF-JT、自己啓発に分かれます。OFF-JTは、新入社員・中堅社員・管理職などの階層別研修と、マネジメント、コンプライアンス、技能習得、ITなどのテーマ別研修に分けられます。",
  },
  {
    q: "OJTとOFF-JTの違いは何ですか？",
    a: "OJTは日常の業務に就きながら行う教育訓練で、OFF-JTは業務命令にもとづいて通常の仕事を一時的に離れて行う教育訓練です。集合研修や外部講座への派遣はOFF-JTに当たります。",
  },
  {
    q: "最も多く行われている研修は何ですか？",
    a: "厚生労働省の令和7年度調査では、新規採用者など初任層を対象とする研修が75.7％で最も多く、中堅社員向けの49.3％、マネジメントの46.9％が続きます。",
  },
  {
    q: "研修の時間に給料は出ますか？",
    a: "参加が業務上義務づけられている研修の時間は、厚生労働省のガイドラインで労働時間として扱う例に挙げられています。自由参加かどうかは実態で判断されるため、会社の案内を確認してください。",
  },
];

export default function TrainingTypesPage() {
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
          { name: "研修の種類" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">研修の種類一覧｜OJT・OFF-JT・自己啓発の違いと実施率</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】研修はOJT・OFF-JT・自己啓発の3つに分かれる</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>企業の人材育成は、仕事をしながら学ぶOJT、仕事を離れて受けるOFF-JT、自分で学ぶ自己啓発に大きく分かれます。OFF-JTで最も多い内容は新入社員などの初任層研修で、実施率は75.7％です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・情報通信業でOFF-JTを正社員に実施した事業所は87.6％で、計画的なOJTは71.9％です。</li>
              <li>・情報通信業の正社員のうち、実際にOFF-JTを受けた人は48.2％です。</li>
              <li>・今後の実施意向が現在の実施率を大きく上回るのは、デジタル技術の活用・語学・プログラム開発です。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            数値は、厚生労働省「令和7年度能力開発基本調査」（令和8年7月31日公表）によります。事業所の実施状況と、個人が令和6年度に受講した状況は別の調査のため、このページでも分けて掲載しています。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "厚生労働省「令和7年度能力開発基本調査」（令和8年7月31日公表）",
            "厚生労働省「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」",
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

        <section id="three" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OJT・OFF-JT・自己啓発の違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">調査での定義の要点</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">計画的なOJT</td><td className="border border-slate-200 px-3 py-2">日常の業務に就きながら行う教育訓練のうち、計画書を作成するなどして担当者・対象者・期間・内容を具体的に定め、段階的・継続的に行うもの</td><td className="border border-slate-200 px-3 py-2">先輩社員が計画にもとづいて開発業務を指導する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OFF-JT</td><td className="border border-slate-200 px-3 py-2">業務命令にもとづき、通常の仕事を一時的に離れて行う教育訓練（研修）</td><td className="border border-slate-200 px-3 py-2">社内の集合研修、外部の教育訓練機関への派遣</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自己啓発</td><td className="border border-slate-200 px-3 py-2">労働者が職業に関する能力を自発的に開発し、向上させるための活動</td><td className="border border-slate-200 px-3 py-2">資格の勉強、業務に関する講座の受講</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年度能力開発基本調査」用語の説明。例は当サイトで要約・補足しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一般に「研修」と呼ばれるのはOFF-JTです。求人票に「研修あり」とある場合も、OJTだけを指していることがあるため、仕事を離れて学ぶ時間があるかを確認してください。
          </p>
        </section>

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">研修の内容の種類と実施率（18項目）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OFF-JTを、対象者の階層で分けるものとテーマで分けるものに整理しました。実施率は、OFF-JTの内容として挙げた事業所の割合です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">階層別の研修</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">研修の種類</th><th className="border border-slate-200 px-3 py-2 text-right">実施した</th><th className="border border-slate-200 px-3 py-2 text-right">今後実施したい</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">新規採用者など初任層を対象とする研修</td><td className="border border-slate-200 px-3 py-2 text-right">75.7％</td><td className="border border-slate-200 px-3 py-2 text-right">30.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新たに中堅社員となった者を対象とする研修</td><td className="border border-slate-200 px-3 py-2 text-right">49.3％</td><td className="border border-slate-200 px-3 py-2 text-right">35.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新たに管理職となった者を対象とする研修</td><td className="border border-slate-200 px-3 py-2 text-right">44.3％</td><td className="border border-slate-200 px-3 py-2 text-right">35.1％</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">テーマ別の研修</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">研修の種類</th><th className="border border-slate-200 px-3 py-2 text-right">実施した</th><th className="border border-slate-200 px-3 py-2 text-right">今後実施したい</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">マネジメント（管理・監督能力を高める内容など）</td><td className="border border-slate-200 px-3 py-2 text-right">46.9％</td><td className="border border-slate-200 px-3 py-2 text-right">35.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ビジネスマナー等のビジネスの基礎知識</td><td className="border border-slate-200 px-3 py-2 text-right">46.6％</td><td className="border border-slate-200 px-3 py-2 text-right">24.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">法務・コンプライアンス</td><td className="border border-slate-200 px-3 py-2 text-right">39.9％</td><td className="border border-slate-200 px-3 py-2 text-right">24.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コミュニケーション能力</td><td className="border border-slate-200 px-3 py-2 text-right">38.5％</td><td className="border border-slate-200 px-3 py-2 text-right">28.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">技能の習得</td><td className="border border-slate-200 px-3 py-2 text-right">31.6％</td><td className="border border-slate-200 px-3 py-2 text-right">23.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">キャリア形成に関する研修</td><td className="border border-slate-200 px-3 py-2 text-right">29.6％</td><td className="border border-slate-200 px-3 py-2 text-right">26.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">品質管理</td><td className="border border-slate-200 px-3 py-2 text-right">24.9％</td><td className="border border-slate-200 px-3 py-2 text-right">17.9％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">業務に有益なITリテラシー</td><td className="border border-slate-200 px-3 py-2 text-right">15.7％</td><td className="border border-slate-200 px-3 py-2 text-right">20.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">財務会計</td><td className="border border-slate-200 px-3 py-2 text-right">12.4％</td><td className="border border-slate-200 px-3 py-2 text-right">17.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OA・事務機器操作</td><td className="border border-slate-200 px-3 py-2 text-right">11.2％</td><td className="border border-slate-200 px-3 py-2 text-right">14.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">デジタル技術を利活用した技術革新・生産性向上の提案</td><td className="border border-slate-200 px-3 py-2 text-right">10.3％</td><td className="border border-slate-200 px-3 py-2 text-right">21.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プレゼンテーション・ディベート</td><td className="border border-slate-200 px-3 py-2 text-right">9.9％</td><td className="border border-slate-200 px-3 py-2 text-right">14.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">工作機械・輸送用機器等の操作</td><td className="border border-slate-200 px-3 py-2 text-right">9.3％</td><td className="border border-slate-200 px-3 py-2 text-right">12.1％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">プログラム・システムの開発または運用のスキル</td><td className="border border-slate-200 px-3 py-2 text-right">6.7％</td><td className="border border-slate-200 px-3 py-2 text-right">13.5％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">語学・国際化対応能力</td><td className="border border-slate-200 px-3 py-2 text-right">5.1％</td><td className="border border-slate-200 px-3 py-2 text-right">12.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2 text-right">9.9％</td><td className="border border-slate-200 px-3 py-2 text-right">16.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年度能力開発基本調査」図29（複数回答）。「その他」を除く18項目です。階層別・テーマ別の分類は当サイトによります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            今後の実施意向から実施率を引いた差は、デジタル技術の活用が10.7ポイント、語学が7.8ポイント、プログラム・システム開発が6.8ポイントです。いずれも現在の実施率は約10％以下で、これから増やしたいと考える事業所が多い分野です。
          </p>
        </section>

        <section id="place" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">研修を実施する機関の種類</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">実施機関</th><th className="border border-slate-200 px-3 py-2 text-right">正社員向け</th><th className="border border-slate-200 px-3 py-2 text-right">正社員以外向け</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">自社</td><td className="border border-slate-200 px-3 py-2 text-right">76.4％</td><td className="border border-slate-200 px-3 py-2 text-right">83.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">民間教育訓練機関（研修会社、セミナーなど）</td><td className="border border-slate-200 px-3 py-2 text-right">41.4％</td><td className="border border-slate-200 px-3 py-2 text-right">18.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">親会社、グループ会社</td><td className="border border-slate-200 px-3 py-2 text-right">25.7％</td><td className="border border-slate-200 px-3 py-2 text-right">20.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職業能力開発協会、労働基準協会、業界団体など</td><td className="border border-slate-200 px-3 py-2 text-right">18.6％</td><td className="border border-slate-200 px-3 py-2 text-right">10.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">商工会議所などの経営者団体</td><td className="border border-slate-200 px-3 py-2 text-right">10.7％</td><td className="border border-slate-200 px-3 py-2 text-right">3.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">購入した機器・ソフトウエアのメーカー</td><td className="border border-slate-200 px-3 py-2 text-right">8.5％</td><td className="border border-slate-200 px-3 py-2 text-right">5.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公共職業訓練機関（ポリテクセンターなど）</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td><td className="border border-slate-200 px-3 py-2 text-right">1.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高等専門学校、大学、大学院</td><td className="border border-slate-200 px-3 py-2 text-right">1.4％</td><td className="border border-slate-200 px-3 py-2 text-right">0.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 図28（複数回答）。主な機関を抜粋しました。</p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業の研修の実施状況</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（正社員）</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業</th><th className="border border-slate-200 px-3 py-2 text-right">正社員以外（情報通信業）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">OFF-JTを実施した事業所</td><td className="border border-slate-200 px-3 py-2 text-right">87.6％</td><td className="border border-slate-200 px-3 py-2 text-right">27.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計画的なOJTを実施した事業所</td><td className="border border-slate-200 px-3 py-2 text-right">71.9％</td><td className="border border-slate-200 px-3 py-2 text-right">15.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年度にOFF-JTを受けた人</td><td className="border border-slate-200 px-3 py-2 text-right">48.2％</td><td className="border border-slate-200 px-3 py-2 text-right">27.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年度に自己啓発を行った人</td><td className="border border-slate-200 px-3 py-2 text-right">66.6％</td><td className="border border-slate-200 px-3 py-2 text-right">48.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 図27・図34・図70・図78。上の2行は事業所調査、下の2行は個人調査です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業では9割近い事業所が正社員にOFF-JTを実施していますが、受けた人は約半数です。研修制度がある会社でも、全員が毎年受けるとは限りません。契約社員などの正社員以外では、実施した事業所が27.1％に下がります。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年代別の受講率と受講時間</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年代</th><th className="border border-slate-200 px-3 py-2 text-right">OFF-JTを受けた人</th><th className="border border-slate-200 px-3 py-2 text-right">受けた人の年間の平均時間（推計）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">20〜29歳</td><td className="border border-slate-200 px-3 py-2 text-right">47.5％</td><td className="border border-slate-200 px-3 py-2 text-right">31.3時間</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">30〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">38.5％</td><td className="border border-slate-200 px-3 py-2 text-right">20.2時間</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">40〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">38.5％</td><td className="border border-slate-200 px-3 py-2 text-right">18.5時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50〜59歳</td><td className="border border-slate-200 px-3 py-2 text-right">34.6％</td><td className="border border-slate-200 px-3 py-2 text-right">15.1時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">60歳以上</td><td className="border border-slate-200 px-3 py-2 text-right">24.1％</td><td className="border border-slate-200 px-3 py-2 text-right">13.9時間</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 図69・図72。全産業の労働者（正社員以外を含む）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代の平均受講時間は20代の約6割です。30代・40代で転職する場合、会社の研修だけで新しい技術を補うのは時間の面で限りがあります。自己啓発への費用補助や、業務時間内に学べる制度の有無も確認してください。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先の研修を確認する質問</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>中途入社者を対象にした研修はありますか。期間と内容を教えてください。</li>
            <li>研修は業務時間内に行われますか。</li>
            <li>直近1年で、配属予定の部署の方はどのような研修を受けましたか。</li>
            <li>外部講座・資格の費用補助の対象と上限はどのようになっていますか。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            参加が業務上義務づけられている研修の時間は、労働時間に当たります。厚生労働省のガイドラインは「参加することが業務上義務づけられている研修・教育訓練の受講」を労働時間として扱う例に挙げています。休日や終業後の必須研修に賃金が支払われるかも確認の対象です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            研修が充実した企業の見分け方は<Link href="/purpose/training/" className="text-blue-600 hover:underline">研修・学習支援が充実した企業へ転職</Link>、自分で学ぶ時間の作り方は<Link href="/knowledge/study-time/" className="text-blue-600 hover:underline">学習時間の確保</Link>で扱っています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年度能力開発基本調査」の結果公表：<a href="https://www.mhlw.go.jp/stf/houdou/newpage_00233.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/houdou/newpage_00233.html</a></li>
            <li>同 調査結果の概要：<a href="https://www.mhlw.go.jp/content/11801500/001728125.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11801500/001728125.pdf</a></li>
            <li>同 用語の説明：<a href="https://www.mhlw.go.jp/content/11801500/001727676.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11801500/001727676.pdf</a></li>
            <li>厚生労働省「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」：<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "研修・学習支援が充実した企業へ転職", href: "/purpose/training/" },
              { name: "リスキリング", href: "/knowledge/reskilling/" },
              { name: "学習時間の確保", href: "/knowledge/study-time/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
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
