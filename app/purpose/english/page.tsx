import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/purpose/english/" },
  title: "エンジニアの英語転職｜必要な英語力と英語レベル別の年収（IT職 約758万〜1,129万円）【2026年】",
  description:
    "英語を使うエンジニアの転職を、公表データをもとに解説します。JACの転職実績ではIT職の平均想定年収は英語不可で約758万円、会議に不自由しない上級で約942万円です。TOEICを応募要件にするIT求人は4.3%で、求められるのはスコアより実務で使える英語力です。",
};

const incomeRows: { level: string; it: string; tech: string; diff: string }[] = [
  { level: "第一言語レベル", it: "1,129.1万円", tech: "1,016.5万円", diff: "＋371.0万円" },
  { level: "上級（社内外の国際会議・折衝に不自由しない）", it: "941.6万円", tech: "877.8万円", diff: "＋183.5万円" },
  { level: "中級（面接・会議への参加が可能）", it: "923.9万円", tech: "873.9万円", diff: "＋165.8万円" },
  { level: "初級（読み書きでの使用）", it: "822.5万円", tech: "736.2万円", diff: "＋64.4万円" },
  { level: "英語不可", it: "758.1万円", tech: "674.2万円", diff: "—" },
];

const sources = [
  "JACリクルートメント「エンジニアに英語力は必要？」（2024年1月〜2025年12月の転職実績）",
  "JACリクルートメント「TOEICは何点から転職で有利になる？」（2026年3月17日時点の求人データ）",
];

const faqs = [
  {
    q: "エンジニアに必要な英語力のレベルはどのくらいですか？",
    a: "担当する仕事によって異なります。技術文書の読解が中心なら読み書きができる初級、英語の面接や会議に参加するなら中級、海外の開発チームとの折衝を担うなら上級が目安です。JACリクルートメントの解説では、中級（CEFR B1）はTOEIC 550〜780点程度、上級（B2）は780〜945点に相当するとされています。",
  },
  {
    q: "英語ができるとどれくらい年収が上がりますか？",
    a: "JACリクルートメントの転職実績（2024年1月〜2025年12月）では、IT職の平均想定年収は英語不可で758.1万円、初級で822.5万円、中級で923.9万円、上級で941.6万円です。英語不可と中級の差は約166万円です。ただし、英語力の高い人は担当する役割や経験も異なるため、英語だけで年収が上がることを示す数字ではありません。",
  },
  {
    q: "TOEIC何点から応募できますか？",
    a: "TOEICのスコアを応募要件にしている求人は多くありません。JACリクルートメントの求人データ（2026年3月17日時点）では、スコアを要件に掲げる求人はIT職で4.3%、Web・アプリ・ゲーム職で2.6%です。全職種でスコア要件のある求人を見ると、700点以上が32.7%、600点以上が31.1%、800点以上が19.6%です。600〜700点台を1つの目安とし、実務で英語を使った経験を示すことが有効です。",
  },
  {
    q: "外資系に転職するには英語が必須ですか？",
    a: "求人によります。同じJACのデータでTOEICのスコアを要件にする求人は、外資系企業で8.4%、日系企業で5.8%です。スコアの記載がなくても英語の面接がある場合があるため、面接で使う言語、上司や同僚と話す言語、会議の頻度の3点を応募前に確認することをおすすめします。",
  },
  {
    q: "英語面接の対策方法を教えてください。",
    a: "STAR法（状況・課題・行動・結果）で過去の経験を英語で話す練習、担当したシステムを英語で説明する練習、模擬面接が基本です。想定質問への回答を暗記するだけでは追加の質問に対応しにくいため、短い文で言い直す練習もしておくことをおすすめします。",
  },
  {
    q: "海外企業にリモートで勤務することはできますか？",
    a: "日本居住者を対象にした求人であれば可能です。雇用契約か業務委託かによって、社会保険・税金・労働時間の扱いが変わります。日本法人のない企業と業務委託で契約する場合は、確定申告や国民健康保険の手続きを自分で行う必要があるため、契約の形態を先に確認してください。",
  },
];

export default function EnglishPage() {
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
      <ArticleJsonLd title="エンジニアの英語転職｜必要な英語力と英語レベル別の年収（IT職 約758万〜1,129万円）【2026年】" description="英語を使うエンジニアの転職を、公表データをもとに解説します。JACの転職実績ではIT職の平均想定年収は英語不可で約758万円、会議に不自由しない上級で約942万円です。TOEICを応募要件にするIT求人は4.3%で、求められるのはスコアより実務で使える英語力です。" url="/purpose/english/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "ホーム", href: "/" }, { name: "目的別ガイド", href: "/purpose/" }, { name: "英語を活かすエンジニア転職" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">エンジニアの英語転職｜必要な英語力と英語レベル別の年収</h1>
        <p className="text-slate-500 text-sm mb-8">最終更新: 2026年12月15日 | 転職エージェントの公表データで、英語力と年収の関係を確認しました</p>

        <section className="mb-10">
          <div className="bg-petrol-soft border border-slate-200 rounded-lg p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-3">エンジニアの転職で英語はどのくらい有利か</h2>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <li>・<strong>IT職の平均想定年収は、英語不可で758.1万円、会議に参加できる中級で923.9万円、上級で941.6万円</strong>です（JACリクルートメントの転職実績）。</li>
              <li>・<strong>TOEICのスコアを応募要件にしているIT職の求人は4.3%</strong>です（同社・2026年3月時点）。スコアよりも、面接や会議で使える英語力と実務経験が見られます。</li>
              <li>・目標にしやすいのは、英語の面接と会議に参加できる中級（TOEIC 550〜780点程度に相当）です。</li>
            </ul>
          </div>
        </section>

        <DataNote surveyedAt="2026年12月" sources={sources} />

        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">英語力レベル別の年収比較</h2>
          <div className="overflow-x-auto mb-2">
            <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden min-w-[560px]">
              <thead>
                <tr className="bg-petrol-soft">
                  {["英語力", "IT職の平均想定年収", "英語不可との差（IT職）", "技術系の平均想定年収"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 font-medium text-slate-700">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {incomeRows.map((row) => (
                  <tr key={row.level} className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium text-slate-800">{row.level}</td>
                    <td className="px-4 py-3 font-bold text-petrol">{row.it}</td>
                    <td className="px-4 py-3 text-slate-600">{row.diff}</td>
                    <td className="px-4 py-3 text-slate-600">{row.tech}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            出典: <a href="https://www.jac-recruitment.jp/market/it/engineer-english/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">JACリクルートメント「エンジニアに英語力は必要？」</a>（2024年1月〜2025年12月の転職実績・2026年12月15日確認）。差は当サイトが計算しました。ハイクラス転職を中心に扱う会社の実績のため、エンジニア全体の平均より高めに出ている可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            IT職で差が最も開くのは、<strong>初級から中級に上がるところ（約101万円）</strong>です。中級から上級の差は約18万円にとどまります。まず「英語の面接と会議に参加できる」水準を目指すことが、選べる求人を広げるうえで効率的と考えられます。なお、英語力の高い人ほど担当する役割の範囲も広い傾向があり、差のすべてが英語によるものではありません。
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの転職にTOEICは何点必要か</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            TOEICのスコアを応募要件にしている求人は、<strong>IT職で4.3%、Web・アプリ・ゲーム職で2.6%</strong>です。法務・知財（13.9%）や購買・物流・生産管理（10.1%）と比べて低く、エンジニアの転職ではスコアがないことを理由に応募をあきらめる必要はほとんどありません。スコア要件のある求人に限ると、求められる点数の分布は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-2">
            <table className="w-full text-sm border border-slate-200 min-w-[420px]">
              <thead><tr className="bg-petrol-soft">{["600点未満", "600点以上", "700点以上", "800点以上", "900点以上"].map((h) => (<th key={h} className="text-left px-4 py-3 font-medium text-slate-700">{h}</th>))}</tr></thead>
              <tbody><tr>{["16.5%", "31.1%", "32.7%", "19.6%", "0.1%"].map((v) => (<td key={v} className="px-4 py-3 text-slate-700">{v}</td>))}</tr></tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            出典: <a href="https://www.jac-recruitment.jp/market/multi-national-company/toeic/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">JACリクルートメント「TOEICは何点から転職で有利になる？」</a>（2026年3月17日時点の同社求人データ・全職種・2026年12月15日確認）。
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">英語×エンジニアの転職戦略</h2>
          <div className="space-y-4">
            {[
              { num: "1", title: "LinkedInプロフィールを英語で充実させる", desc: "外資系のリクルーターはLinkedInで人材を探します。英語のプロフィール、スキル、経歴を充実させてください。" },
              { num: "2", title: "英語でのアウトプットを増やす", desc: "英語の技術ブログ、英語でのOSSコントリビューション、海外カンファレンスでの登壇が有効なアピール材料になります。" },
              { num: "3", title: "外資系求人を扱うエージェントを活用する", desc: "ロバート・ウォルターズ、エンワールド、ヘイズなど外資系の求人を多く扱うエージェントに登録してください。" },
              { num: "4", title: "コーディング面接を英語で練習する", desc: "LeetCodeの問題を英語で解く、mock interviewを英語で受けるなど、英語での技術面接に慣れてください。" },
              { num: "5", title: "英語力の証明を用意する", desc: "TOEICスコア、英語での業務経験、英語のプレゼン資料など、英語力を客観的に証明する材料を準備してください。" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start border border-slate-200 rounded-lg p-5">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-petrol text-white font-bold text-sm shrink-0">{item.num}</span>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エージェント活用法</h2>
          <div className="space-y-3">
            {[
              { name: "ロバート・ウォルターズ", point: "外資系・グローバル企業の求人を扱う人材紹介会社です。面談では、面接で使う言語と入社後に英語を使う頻度を確認してください。" },
              { name: "エンワールド・ジャパン", point: "外資系・グローバル企業の求人を扱う人材紹介会社です。IT職の取扱求人と、担当者が得意とする領域を確認してください。" },
              { name: "ビズリーチ", point: "企業やヘッドハンターからスカウトが届く転職サイトです。職務経歴書に英語を使った業務の場面と頻度を書いておくと、経験が伝わりやすくなります。" },
            ].map((agent, i) => (
              <div key={i} className="border border-slate-200 rounded-lg p-5">
                <h3 className="font-bold text-slate-800 mb-1">{agent.name}</h3>
                <p className="text-sm text-slate-600">{agent.point}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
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

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">英語力を活かす転職を無料で相談</h2>
          <p className="text-blue-100 text-sm mb-4">外資系・グローバル企業への転職を、専門のエージェントがサポートします。</p>
          <Link href="/#ranking" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントランキングを見る</Link>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "日系→外資系IT転職ガイド", href: "/career/domestic-to-foreign/" },
              { name: "年収アップしたいエンジニアの戦略", href: "/purpose/salary-up/" },
              { name: "フルリモート勤務ガイド", href: "/purpose/remote-full/" },
              { name: "CareeHUB for Mid Engineer トップ", href: "/" },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">{item.name} →</Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
