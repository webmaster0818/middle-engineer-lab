import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "終身雇用制度とは｜法律上の義務か・勤続年数の国際比較・IT業界の定年の実態【2026年】";
const DESCRIPTION =
  "終身雇用制度とは、1つの企業に定年まで勤める日本の雇用慣行で、法律で定められた制度ではありません。解雇と定年の法律、勤続10年以上の割合の15か国比較、情報通信業の定年の割合を公的資料で整理し、転職の判断材料を示しました。";
const URL = "/knowledge/lifetime-employment/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "終身雇用は法律で決まっているか" },
  { id: "data", label: "勤続10年以上の割合：日本は46.6％で15か国中1位" },
  { id: "support", label: "終身雇用を支持する人の割合の推移" },
  { id: "it", label: "情報通信業の定年と定年後の雇用" },
  { id: "merit", label: "終身雇用のメリットとデメリット" },
  { id: "check", label: "転職先を選ぶときの確認項目" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "終身雇用制度は崩壊したのですか？",
    a: "「崩壊した」と一言で示せる公的な指標はありません。2024年の統計では勤続10年以上の人が46.6％おり、長期の雇用は今も広く見られます。一方で、勤続5年未満の人も33.4％います。会社や年代によって差があるため、応募先ごとに確認する必要があります。",
  },
  {
    q: "終身雇用はいつまで雇ってもらえますか？",
    a: "多くの会社では定年までです。法律では、定年を定める場合は原則60歳以上とされ、65歳未満の定年を定める会社には、65歳までの雇用を確保する措置が義務づけられています。70歳までの就業機会の確保は努力義務です。",
  },
  {
    q: "正社員なら終身雇用ですか？",
    a: "正社員の多くは、期間の定めのない雇用契約で働いています。ただし、定年までの雇用を保証する契約とは限りません。合理的な理由があり、社会通念上相当と認められる解雇は有効になります。",
  },
  {
    q: "終身雇用の会社から転職するのは不利ですか？",
    a: "一律に不利とは言えません。退職金の計算や企業年金の扱いで受け取る額が変わることがあるため、就業規則と退職金規程を確認してから時期を決めてください。転職先の給与だけでなく、定年までの制度も比べることをおすすめします。",
  },
];

export default function LifetimeEmploymentPage() {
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
          { name: "終身雇用制度とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">終身雇用制度とは｜法律上の義務か・勤続年数の国際比較・IT業界の定年の実態</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】終身雇用制度の意味</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>終身雇用制度とは、企業が正社員を定年まで雇い続けることを前提とする、日本の雇用慣行です。「終身雇用」を会社に義務づける法律はなく、雇用契約書に書かれる制度の名前でもありません。解雇を制限する労働契約法と、定年・65歳までの雇用を定める高年齢者雇用安定法が、長期の雇用を支えています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・日本の平均勤続年数は12.4年です。勤続10年以上の人の割合は46.6％で、比較した15か国で最も高くなっています（2024年・当サイト集計）</li>
              <li>・「1つの企業に定年まで勤める日本的な終身雇用」を支持する人は、2015年の調査で87.9％でした（労働政策研究・研修機構）</li>
              <li>・情報通信業で一律の定年を定める企業では、定年を60歳とする企業が83.2％を占めます（厚生労働省・令和4年）</li>
              <li>・「終身」といっても一生の雇用を約束するものではなく、定年や継続雇用の上限で区切られます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            終身雇用は、年功賃金とあわせて、日本型の雇用慣行の特徴とされてきました。「もう崩壊した」といわれることもありますが、制度が法律で廃止されたわけではなく、実態は統計で確かめる必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、法律の条文と、労働政策研究・研修機構（JILPT）・厚生労働省の統計を2026年12月16日に確認し、終身雇用のいまの姿を整理しました。国ごとに調査の対象や定義が異なるため、国際比較は目安としてご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "労働政策研究・研修機構 データブック国際労働比較2026（第3-13-1表・第3-13-2表）",
            "労働政策研究・研修機構 第7回勤労生活に関する調査",
            "厚生労働省 令和4年就労条件総合調査",
            "厚生労働省 令和7年高年齢者雇用状況等報告",
            "労働契約法・高年齢者雇用安定法",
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

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">終身雇用は法律で決まっているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            終身雇用を定めた法律はありません。ただし、期間の定めのない雇用契約で働く正社員については、会社が自由に雇用を終わらせることはできず、定年にも下限があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">法律</th><th className="border border-slate-200 px-3 py-2 text-left">定めている内容</th><th className="border border-slate-200 px-3 py-2 text-left">終身雇用との関係</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働契約法 第16条</td><td className="border border-slate-200 px-3 py-2">客観的に合理的な理由を欠き、社会通念上相当と認められない解雇は、権利の濫用として無効</td><td className="border border-slate-200 px-3 py-2">定年前に雇用を終わらせることを制限している</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高年齢者雇用安定法 第8条</td><td className="border border-slate-200 px-3 py-2">定年を定める場合は、原則として60歳を下回ることができない</td><td className="border border-slate-200 px-3 py-2">定年の年齢の下限を決めている</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高年齢者雇用安定法 第9条</td><td className="border border-slate-200 px-3 py-2">65歳未満の定年を定める会社は、定年の引上げ、継続雇用制度の導入、定年の廃止のいずれかを行う</td><td className="border border-slate-200 px-3 py-2">65歳までの雇用の機会を確保させている</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高年齢者雇用安定法 第10条の2</td><td className="border border-slate-200 px-3 py-2">65歳から70歳までの安定した雇用などを確保するよう努める</td><td className="border border-slate-200 px-3 py-2">70歳までは努力義務</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Gov 法令検索（2026年12月16日時点で施行されている条文）。内容は当サイトの要約です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「終身雇用の会社だから解雇されない」とは言えません。合理的な理由があり、社会通念上相当と認められる解雇は有効です。会社が退職の条件を示して応募者を募る<Link href="/knowledge/early-retirement-reason/" className="text-blue-600 hover:underline">早期退職</Link>の制度が使われることもあります。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">勤続10年以上の割合：日本は46.6％で15か国中1位</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JILPTの「<a href="https://www.jil.go.jp/kokunai/statistics/databook/2026/03/d2026_3T-13-1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">データブック国際労働比較2026</a>」から、勤続10年以上の雇用者の割合を比べました。日本は「10〜14年」12.5％、「15〜19年」11.4％、「20年以上」22.7％を当サイトで合計しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">国</th><th className="border border-slate-200 px-3 py-2 text-right">勤続10年以上の割合</th><th className="border border-slate-200 px-3 py-2 text-right">平均勤続年数</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">日本</td><td className="border border-slate-200 px-3 py-2 text-right">46.6％</td><td className="border border-slate-200 px-3 py-2 text-right">12.4年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">イタリア</td><td className="border border-slate-200 px-3 py-2 text-right">44.3％</td><td className="border border-slate-200 px-3 py-2 text-right">11.7年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ベルギー</td><td className="border border-slate-200 px-3 py-2 text-right">41.1％</td><td className="border border-slate-200 px-3 py-2 text-right">10.5年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">フランス</td><td className="border border-slate-200 px-3 py-2 text-right">39.3％</td><td className="border border-slate-200 px-3 py-2 text-right">10.2年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ドイツ</td><td className="border border-slate-200 px-3 py-2 text-right">36.8％</td><td className="border border-slate-200 px-3 py-2 text-right">10.0年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スペイン</td><td className="border border-slate-200 px-3 py-2 text-right">36.2％</td><td className="border border-slate-200 px-3 py-2 text-right">9.6年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">フィンランド</td><td className="border border-slate-200 px-3 py-2 text-right">29.4％</td><td className="border border-slate-200 px-3 py-2 text-right">8.1年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">イギリス</td><td className="border border-slate-200 px-3 py-2 text-right">29.0％</td><td className="border border-slate-200 px-3 py-2 text-right">9.3年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アメリカ</td><td className="border border-slate-200 px-3 py-2 text-right">26.3％</td><td className="border border-slate-200 px-3 py-2 text-right">3.9年（中央値）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">韓国</td><td className="border border-slate-200 px-3 py-2 text-right">22.8％</td><td className="border border-slate-200 px-3 py-2 text-right">6.4年</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JILPT「データブック国際労働比較2026」<a href="https://www.jil.go.jp/kokunai/statistics/databook/2026/03/d2026_3T-13-1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">第3-13-1表</a>・<a href="https://www.jil.go.jp/kokunai/statistics/databook/2026/03/d2026_3T-13-2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">第3-13-2表</a>（2024年）。15か国のうち主な10か国を当サイトが抜粋しました。日本は民営事業所の常用労働者（短時間労働者を除く）で、対象や定義は国によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本は長く勤める人の割合が高いものの、イタリアとの差は2.3ポイントです。ベルギーやフランスも4割前後で、「長く勤めるのは日本だけ」とは言えません。差が目立つのは、アメリカや韓国との比較です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、日本の雇用者の33.4％は勤続5年未満です（1年未満8.6％、1〜2年14.4％、3〜4年10.4％の合計）。同じ会社に長く勤める人と、数年以内に入社した人の両方がいることがわかります。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">終身雇用を支持する人の割合の推移</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JILPTの「<a href="https://www.jil.go.jp/press/documents/20160923.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">第7回勤労生活に関する調査</a>」は、「1つの企業に定年まで勤める日本的な終身雇用」について「良いことだと思う」「どちらかといえば良いことだと思う」と答えた人の割合を調べています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢</th><th className="border border-slate-200 px-3 py-2 text-right">1999年</th><th className="border border-slate-200 px-3 py-2 text-right">2004年</th><th className="border border-slate-200 px-3 py-2 text-right">2007年</th><th className="border border-slate-200 px-3 py-2 text-right">2011年</th><th className="border border-slate-200 px-3 py-2 text-right">2015年</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">72.3％</td><td className="border border-slate-200 px-3 py-2 text-right">78.0％</td><td className="border border-slate-200 px-3 py-2 text-right">86.1％</td><td className="border border-slate-200 px-3 py-2 text-right">87.5％</td><td className="border border-slate-200 px-3 py-2 text-right">87.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">20〜29歳</td><td className="border border-slate-200 px-3 py-2 text-right">67.0％</td><td className="border border-slate-200 px-3 py-2 text-right">65.3％</td><td className="border border-slate-200 px-3 py-2 text-right">81.1％</td><td className="border border-slate-200 px-3 py-2 text-right">84.6％</td><td className="border border-slate-200 px-3 py-2 text-right">87.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">69.1％</td><td className="border border-slate-200 px-3 py-2 text-right">72.1％</td><td className="border border-slate-200 px-3 py-2 text-right">85.9％</td><td className="border border-slate-200 px-3 py-2 text-right">86.4％</td><td className="border border-slate-200 px-3 py-2 text-right">88.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">70.8％</td><td className="border border-slate-200 px-3 py-2 text-right">76.9％</td><td className="border border-slate-200 px-3 py-2 text-right">86.5％</td><td className="border border-slate-200 px-3 py-2 text-right">87.8％</td><td className="border border-slate-200 px-3 py-2 text-right">88.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50〜59歳</td><td className="border border-slate-200 px-3 py-2 text-right">71.0％</td><td className="border border-slate-200 px-3 py-2 text-right">80.0％</td><td className="border border-slate-200 px-3 py-2 text-right">86.0％</td><td className="border border-slate-200 px-3 py-2 text-right">85.2％</td><td className="border border-slate-200 px-3 py-2 text-right">88.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JILPT「第7回勤労生活に関する調査」図表1-2から当サイトが抜粋。2000年・2001年と60歳以上は省略しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2015年は、20代から50代までのどの年代でも支持が87〜88％台でした。ただし、同じ調査で、1つの企業に長く勤めるキャリアを望む人は50.9％です。<strong>制度としては良いと考えても、自分のキャリアとして選ぶ人は約半数</strong>という違いがあります。この調査は2015年のもので、その後の意識の変化は反映していません。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業の定年と定年後の雇用</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/22/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">令和4年就労条件総合調査</a>から、ITエンジニアが多く働く情報通信業と全体を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">調査計</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">定年制を定めている企業</td><td className="border border-slate-200 px-3 py-2 text-right">94.4％</td><td className="border border-slate-200 px-3 py-2 text-right">97.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一律定年制の企業のうち、定年が60歳</td><td className="border border-slate-200 px-3 py-2 text-right">72.3％</td><td className="border border-slate-200 px-3 py-2 text-right">83.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一律定年制の企業のうち、定年が65歳以上</td><td className="border border-slate-200 px-3 py-2 text-right">24.5％</td><td className="border border-slate-200 px-3 py-2 text-right">15.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">定年後の勤務延長・再雇用の制度がある</td><td className="border border-slate-200 px-3 py-2 text-right">94.2％</td><td className="border border-slate-200 px-3 py-2 text-right">88.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和4年就労条件総合調査の概況」第14表〜第16表。常用労働者30人以上の民営の企業などが対象です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業は定年を60歳とする企業の割合が高く、65歳以上とする企業は全体より8.8ポイント低い水準です。定年後の勤務延長や再雇用の制度がある企業の割合は、調査した産業の中で最も低くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            より新しい<a href="https://www.mhlw.go.jp/content/11700000/001609988.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">令和7年「高年齢者雇用状況等報告」</a>では、従業員21人以上の企業237,739社のうち、65歳までの雇用確保措置を実施済みの企業は99.9％でした。内訳は、継続雇用制度の導入が65.1％、定年の引上げが31.0％です。定年を60歳とする企業は62.2％で、前の年から2.2ポイント減っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            継続雇用では、定年前と給与や職務が変わる場合があります。40代・50代で転職先を選ぶ方は、定年の年齢だけでなく、再雇用後の条件も確認してください。
          </p>
        </section>

        <section id="merit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">終身雇用のメリットとデメリット</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">立場</th><th className="border border-slate-200 px-3 py-2 text-left">メリット</th><th className="border border-slate-200 px-3 py-2 text-left">デメリット</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">働く人</td><td className="border border-slate-200 px-3 py-2">収入と生活の見通しを立てやすい。長期の育成や、勤続年数に応じた<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">退職金</Link>を受けやすい</td><td className="border border-slate-200 px-3 py-2">配置や職務を会社が決めることが多く、専門分野を選びにくい場合がある。途中で辞めると退職金が少なくなることがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社</td><td className="border border-slate-200 px-3 py-2">人材を長期で育てやすく、知識が社内に残る</td><td className="border border-slate-200 px-3 py-2">事業の変化に合わせた人員の調整が難しい。年功賃金と組み合わせると人件費が増えやすい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。実際の扱いは会社の就業規則や賃金制度によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            終身雇用と年功賃金は、別の仕組みです。長期の雇用を前提にしながら、職務や役割で給与を決める会社もあります。給与の決まり方は<Link href="/knowledge/shokunoukyu/" className="text-blue-600 hover:underline">職能給と職務給の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先を選ぶときの確認項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>平均勤続年数</strong>：有価証券報告書に、提出会社の従業員の平均勤続年数が載っています。設立が新しい会社や採用を増やしている会社では短くなるため、設立年と従業員数もあわせて見ます</li>
            <li><strong>定年と再雇用</strong>：定年の年齢、再雇用の上限年齢、再雇用後の雇用形態と給与の決め方を確認します</li>
            <li><strong>退職金</strong>：制度の有無、中途入社の場合の計算方法、企業型確定拠出年金の有無を確認します</li>
            <li><strong>雇用契約の期間</strong>：求人票と労働条件通知書で、期間の定めの有無を確かめます</li>
            <li><strong>配置転換の範囲</strong>：就業場所と業務の「変更の範囲」を見て、職種が変わる可能性を確認します</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            長く勤められる会社を選ぶことと、どの会社でも通用する経験を積むことは、両立できます。1つの会社に勤め続けるかどうかにかかわらず、担当した業務と成果を定期的に書き出しておくと、会社の状況が変わったときにも選択肢を持てます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>JILPT「データブック国際労働比較2026」第3-13-1表 勤続年数別雇用者割合：<a href="https://www.jil.go.jp/kokunai/statistics/databook/2026/03/d2026_3T-13-1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jil.go.jp/kokunai/statistics/databook/2026/03/d2026_3T-13-1.pdf</a></li>
            <li>JILPT「データブック国際労働比較2026」第3-13-2表 性別・年齢階級別勤続年数：<a href="https://www.jil.go.jp/kokunai/statistics/databook/2026/03/d2026_3T-13-2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jil.go.jp/kokunai/statistics/databook/2026/03/d2026_3T-13-2.pdf</a></li>
            <li>JILPT「第7回勤労生活に関する調査」結果：<a href="https://www.jil.go.jp/press/documents/20160923.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jil.go.jp/press/documents/20160923.pdf</a></li>
            <li>厚生労働省「令和4年就労条件総合調査の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/22/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/22/dl/gaikyou.pdf</a></li>
            <li>厚生労働省「令和7年高年齢者雇用状況等報告の集計結果」：<a href="https://www.mhlw.go.jp/content/11700000/001609988.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11700000/001609988.pdf</a></li>
            <li>e-Gov 法令検索「労働契約法」：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov 法令検索「高年齢者等の雇用の安定等に関する法律」：<a href="https://laws.e-gov.go.jp/law/346AC0000000068" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/346AC0000000068</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "早期退職の理由", href: "/knowledge/early-retirement-reason/" },
              { name: "転職すると退職金はどうなる？", href: "/knowledge/retirement-allowance/" },
              { name: "職能給とは（職務給との違い）", href: "/knowledge/shokunoukyu/" },
              { name: "スタートアップと大企業の比較", href: "/knowledge/startup-vs-enterprise/" },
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
