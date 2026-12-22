import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "スクラムマスターとは？役割・PMとの違い・1スプリントの会議時間と認定資格の費用【2026年】";
const DESCRIPTION =
  "スクラムマスターの役割を、スクラムガイドの原文にもとづいてご説明します。プロダクトオーナーやプロジェクトマネージャーとの違い、2週間スプリントの会議時間の試算、認定資格2種類の費用と条件も整理しました。";
const URL = "/knowledge/scrum-master/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "role", label: "スクラムマスターの役割" },
  { id: "difference", label: "プロダクトオーナー・PMとの違い" },
  { id: "time", label: "1スプリントの会議時間の試算" },
  { id: "cert", label: "認定資格の費用と条件" },
  { id: "career", label: "スクラムマスターを目指す方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "スクラムマスターは開発も担当しますか？",
    a: "兼ねることはできます。スクラムガイドは、スクラムマスターがスプリントバックログの項目に積極的に取り組んでいる場合は、開発者としてデイリースクラムに参加すると記載しています。",
  },
  {
    q: "スクラムマスターはチームの上司ですか？",
    a: "上司ではありません。スクラムチームの中には階層がなく、誰が何をいつ行うかはチーム内で決めます。",
  },
  {
    q: "デイリースクラムはスクラムマスターが進行しますか？",
    a: "スクラムガイドでは、デイリースクラムは開発者のためのイベントとされています。スクラムマスターは、開催されることと、時間の制限が守られることを支援します。",
  },
  {
    q: "未経験でもスクラムマスターになれますか？",
    a: "Scrum Allianceは、未経験でもスクラムマスターの求人に応募でき、仕事を通じて経験を積む人が多いと説明しています。ただし、経験を求める企業もあります。",
  },
];

export default function ScrumMasterPage() {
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
          { name: "スクラムマスターとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">スクラムマスターとは？役割・プロジェクトマネージャーとの違い・資格</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】スクラムマスターとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>スクラムマスターは、スクラムを確立させることと、スクラムチームの有効性に責任を持つ人です。チームに指示を出す管理者ではなく、チームが自分たちで進められるように支援します。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・スクラムチームは、スクラムマスター1人、プロダクトオーナー1人、複数人の開発者で構成され、通常は10人以下です</li>
              <li>・支援の相手は、スクラムチーム、プロダクトオーナー、組織の3つです</li>
              <li>・認定資格は必須ではありません。国内の2日間の研修には、1人22万円（税込）のものがあります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            スクラムは、アジャイル開発で広く使われる枠組みです。その定義は「スクラムガイド」という公式文書にまとめられています。本記事は、2020年版の日本語訳にもとづいてスクラムマスターの役割をご説明します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            アジャイル開発全体の考え方は<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "スクラムガイド2020年版（日本語）",
            "Scrum Alliance「Certified ScrumMaster」",
            "Scrum Inc. Japan「認定スクラムマスター研修」",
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

        <section id="role" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">スクラムマスターの役割</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">支援の相手</th><th className="border border-slate-200 px-3 py-2 text-left">スクラムガイドに書かれている主な内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">スクラムチーム</td><td className="border border-slate-200 px-3 py-2">自己管理型で機能横断型になるようコーチする／完成の定義を満たす成果の作成に集中できるよう支援する／進捗を妨げる障害物を排除するように働きかける／イベントが開催され、時間の制限が守られるようにする</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プロダクトオーナー</td><td className="border border-slate-200 px-3 py-2">プロダクトゴールの定義やバックログ管理の方法を探すことを支援する／わかりやすいバックログ項目の必要性をチームに理解してもらう／ステークホルダーとの協力を促進する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組織</td><td className="border border-slate-200 px-3 py-2">スクラムの導入を指導・トレーニング・コーチする／実施方法を計画・助言する／ステークホルダーとチームの間の障壁を取り除く</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">スクラムガイド2020年版（日本語）の記載を当サイトが要約しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「障害物を排除するように働きかける」とは、たとえば、他部署の承認待ちで作業が止まっているときに、承認の流れを見直すよう関係者に相談することです（例は当サイトによるものです）。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">プロダクトオーナー・PMとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">スクラムマスター</th><th className="border border-slate-200 px-3 py-2 text-left">プロダクトオーナー</th><th className="border border-slate-200 px-3 py-2 text-left">プロジェクトマネージャー（一般的な例）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">責任を持つもの</td><td className="border border-slate-200 px-3 py-2">スクラムの確立と、チームの有効性</td><td className="border border-slate-200 px-3 py-2">プロダクトの価値の最大化</td><td className="border border-slate-200 px-3 py-2">予算・納期・範囲・品質の管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">作業の優先順位</td><td className="border border-slate-200 px-3 py-2">決めない</td><td className="border border-slate-200 px-3 py-2">決める（バックログの並び順）</td><td className="border border-slate-200 px-3 py-2">計画にもとづいて調整する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">作業の割り当て</td><td className="border border-slate-200 px-3 py-2">しない。開発者が自分たちで決める</td><td className="border border-slate-200 px-3 py-2">しない</td><td className="border border-slate-200 px-3 py-2">行うことが多い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スクラムガイドでの定義</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">スクラムマスターとプロダクトオーナーはスクラムガイドにもとづきます。プロジェクトマネージャーの列は、一般的な職務を当サイトが整理したもので、会社によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            スクラムガイドには、プロジェクトマネージャーという役割はありません。従来その担当者が行っていた仕事は、3つの責任とチームの自己管理に分かれます。PMの仕事は<Link href="/knowledge/project-manager/" className="text-blue-600 hover:underline">プロジェクトマネージャーとは</Link>でご説明しています。
          </p>
        </section>

        <section id="time" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">1スプリントの会議時間の試算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            スクラムマスターの仕事の1つは、イベントの時間の制限が守られるようにすることです。スクラムガイドが定める上限から、イベントの合計時間を試算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">イベント</th><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-right">1か月（20営業日）の上限</th><th className="border border-slate-200 px-3 py-2 text-right">2週間（10営業日）の目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">スプリントプランニング</td><td className="border border-slate-200 px-3 py-2">スプリントの作業を計画する</td><td className="border border-slate-200 px-3 py-2 text-right">8時間</td><td className="border border-slate-200 px-3 py-2 text-right">4時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デイリースクラム</td><td className="border border-slate-200 px-3 py-2">進み具合を確認し、計画を調整する</td><td className="border border-slate-200 px-3 py-2 text-right">5時間（15分×20日）</td><td className="border border-slate-200 px-3 py-2 text-right">2時間30分（15分×10日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スプリントレビュー</td><td className="border border-slate-200 px-3 py-2">成果を検査し、今後の調整を決める</td><td className="border border-slate-200 px-3 py-2 text-right">4時間</td><td className="border border-slate-200 px-3 py-2 text-right">2時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スプリントレトロスペクティブ</td><td className="border border-slate-200 px-3 py-2">進め方の改善を計画する</td><td className="border border-slate-200 px-3 py-2 text-right">3時間</td><td className="border border-slate-200 px-3 py-2 text-right">1時間30分</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2 text-right">20時間</td><td className="border border-slate-200 px-3 py-2 text-right">10時間</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">1か月の上限はスクラムガイドの値です（デイリースクラムは1回15分）。2週間の目安は、1か月の上限を営業日数の比で半分にした当サイトの試算です。スクラムガイドは、期間が短ければ時間も短くすることが多いと述べるにとどまり、比例の計算は定めていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1日8時間とすると、どちらも労働時間の12.5％です。会議がこの目安を大きく超えている場合は、イベントの目的が混ざっていないか、別の会議が残っていないかを見直すきっかけになります。
          </p>
        </section>

        <section id="cert" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">認定資格の費用と条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            スクラムマスターになるために資格は必須ではありません。知識を示す手段として、次のような認定があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">CSM（Scrum Alliance）</th><th className="border border-slate-200 px-3 py-2 text-left">認定スクラムマスター・RSM（Scrum Inc. Japan）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">取得の流れ</td><td className="border border-slate-200 px-3 py-2">研修を受講し、試験に合格する</td><td className="border border-slate-200 px-3 py-2">2日間の研修を受講する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">研修</td><td className="border border-slate-200 px-3 py-2">16時間（多くは2〜3日間）</td><td className="border border-slate-200 px-3 py-2">2日間を4つのスプリントに分けて進める</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">試験</td><td className="border border-slate-200 px-3 py-2">50問中37問以上の正解で合格。1時間。受講後90日以内に2回まで（受講料に含む）</td><td className="border border-slate-200 px-3 py-2">公式の研修ページでご確認ください</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">費用</td><td className="border border-slate-200 px-3 py-2">250〜2,495米ドル（2023年10月時点の公式の目安。講師が設定）</td><td className="border border-slate-200 px-3 py-2">1人22万円（税込）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">更新</td><td className="border border-slate-200 px-3 py-2">2年ごと。継続学習の記録が必要</td><td className="border border-slate-200 px-3 py-2">公式サイトでご確認ください</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各団体の公式サイトの記載です（2026年12月22日確認）。費用や条件は変わることがあるため、申し込みの前に公式サイトをご確認ください。このほかの団体の認定もあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Scrum Allianceは、スクラムマスターの仕事に就くために資格は必要ないものの、募集条件に挙げる企業もある、と説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">スクラムマスターを目指す方法</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>開発者としてスクラムのチームに参加し、イベントの進行を交代で担当する</li>
            <li>レトロスペクティブで決めた改善を、次のスプリントで実行できたか記録する</li>
            <li>プロジェクトマネージャーやリーダーの経験がある方は、「指示した内容」ではなく「チームが自分たちで決められるようにした工夫」を整理する</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では、チームの人数、スプリントの期間、改善前と改善後の変化をあわせて書くと、役割が具体的に伝わります。関連する職種は<Link href="/knowledge/product-manager/" className="text-blue-600 hover:underline">プロダクトマネージャーとは</Link>と<Link href="/knowledge/pmo/" className="text-blue-600 hover:underline">PMOとは</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月22日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>スクラムガイド2020年版 日本語（PDF）：<a href="https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Japanese.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Japanese.pdf</a></li>
            <li>Scrum Alliance「Certified ScrumMaster」（英語）：<a href="https://www.scrumalliance.org/get-certified/scrum-master-track/certified-scrummaster" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.scrumalliance.org/get-certified/scrum-master-track/certified-scrummaster</a></li>
            <li>Scrum Inc. Japan「認定スクラムマスター研修」：<a href="https://scruminc.jp/training/master/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scruminc.jp/training/master/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "アジャイル開発とは", href: "/knowledge/agile/" },
              { name: "プロジェクトマネージャーとは", href: "/knowledge/project-manager/" },
              { name: "プロダクトマネージャーとは", href: "/knowledge/product-manager/" },
              { name: "PMOとは", href: "/knowledge/pmo/" },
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
