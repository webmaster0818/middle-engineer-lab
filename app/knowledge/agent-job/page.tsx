import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職エージェントの仕事内容｜キャリアアドバイザーの業務と法令上の決まり、職種別の就職1件あたり手数料を当サイト算出【2026年】";
const DESCRIPTION =
  "転職エージェントの仕事は、求職者と求人企業の間に立って雇用関係の成立をあっせんすることです。業務の流れを職業安定法の義務と対応させ、厚生労働省の事業報告からIT職の就職1件あたり手数料を当サイトで算出しました。";
const URL = "/knowledge/agent-job/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "work", label: "転職エージェントの仕事内容（求職者側・企業側）" },
  { id: "law", label: "業務ごとの法令上の決まり（当サイト整理）" },
  { id: "scale", label: "職業紹介事業の規模とIT職の手数料（当サイト算出）" },
  { id: "classification", label: "職業分類での位置づけ" },
  { id: "user", label: "求職者から見た転職エージェントの使い方の注意" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職エージェントはどんな仕事をしていますか？",
    a: "求職者の面談と求人の紹介、応募書類や面接の支援、企業への推薦と選考の日程調整、内定後の条件調整などを行っています。法律上は職業安定法の有料の職業紹介にあたり、求職の受理、能力に適合する紹介、労働条件の明示、個人情報の管理などの義務が定められています。",
  },
  {
    q: "キャリアアドバイザーとリクルーティングアドバイザーの違いは何ですか？",
    a: "一般に、求職者を担当する人をキャリアアドバイザー、求人企業を担当する人をリクルーティングアドバイザーと呼ぶことがあります。いずれも法令上の名称ではなく、1人が両方を担当する事業者もあります。",
  },
  {
    q: "転職エージェントの仕事に資格は必要ですか？",
    a: "職業安定法と同法施行規則に、職業紹介の従事者全員に資格を求める規定は見当たりません。ただし、事業所ごとに置く職業紹介責任者は、過去5年以内に厚生労働大臣が定める講習を修了していることが要件です（施行規則第24条の6第2項）。キャリアコンサルタントは名称独占の国家資格で、職業紹介の業務に必須とはされていません。",
  },
  {
    q: "IT職の転職で、エージェントは1件あたりいくらの手数料を受け取っていますか？",
    a: "個々の契約は公表されていませんが、厚生労働省の令和6年度職業紹介事業報告から当サイトで算出すると、ソフトウェア開発の情報処理・通信技術者の常用就職1件あたり手数料は約151万円、ソフトウェア開発を除く情報処理・通信技術者は約164万円が目安です。手数料は企業が負担し、求職者からは原則として徴収できません。",
  },
  {
    q: "入社後にエージェントから別の求人を紹介されることはありますか？",
    a: "厚生労働省の業務運営要領は、紹介により無期雇用で就職した人に対し、就職日から2年間は転職の勧奨を行ってはならないとしています。この期間に紹介元から転職を勧められた場合は、事業者の苦情窓口に申し出ることができます。",
  },
];

export default function AgentJobPage() {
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
          { name: "転職エージェントの仕事内容" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">転職エージェントの仕事内容｜キャリアアドバイザーの業務と法令上の決まり</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職エージェントは何をする仕事か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>転職エージェントの仕事は、求職者の相談を受けて求人を紹介し、企業には条件に合う人材を推薦して、応募から内定・入社までの調整を行うことです。法律上は職業安定法の「有料の職業紹介」にあたり、求職の受理、能力に適合する紹介、労働条件の明示、個人情報の管理、秘密の保持などが義務として定められています。報酬は主に採用した企業から受け取る手数料で、求職者からは原則として受け取ることができません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・業務は求職者側（面談・求人紹介・応募書類や面接の支援・条件調整）と企業側（求人の受理・人材の推薦・選考の調整）に分かれます。両方を1人が担当する形も、分担する形もあります</li>
              <li>・有料職業紹介の事業所ごとに「職業紹介責任者」を置く必要があり、従事者50人ごとに1人が目安です（職業安定法施行規則第24条の6）。キャリアコンサルタント資格は職業紹介の業務に必須とはされていません</li>
              <li>・令和6年度の事業報告から当サイトで算出すると、ソフトウェア開発の情報処理・通信技術者の常用就職1件あたり手数料は約151万円で、全職業の約111万円より高い目安です</li>
              <li>・紹介で無期雇用に就いた人に、エージェントは就職日から2年間は転職を勧めてはならないとされています（業務運営要領 第9）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェントを利用する方や、キャリアアドバイザーの仕事に関心がある方に向けて、転職エージェントが日々どのような業務を行い、その業務に法令上どのような決まりがあるかを整理しました。30〜40代のITエンジニアの転職を想定し、IT職の紹介に関する公的統計もあわせて掲載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            法令は e-Gov 法令API v2 で2026年12月21日時点の現行条文を取得し、厚生労働省「職業紹介事業の業務運営要領」と「令和6年度職業紹介事業報告書の集計結果（速報）」を確認しました。職種別の就職1件あたり手数料は、報告書の表から当サイトで算出した目安です。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "職業安定法・同法施行規則・職業能力開発促進法（e-Gov 法令API v2、2026年12月21日時点の条文）",
            "厚生労働省 職業紹介事業の業務運営要領 第9",
            "厚生労働省 令和6年度職業紹介事業報告書の集計結果（速報）",
            "総務省 日本標準職業分類（平成21年設定）説明及び内容例示",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職エージェントの仕事内容（求職者側・企業側）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「転職エージェント」「キャリアアドバイザー」は法令上の用語ではありません。職業安定法は、求人と求職の申込みを受けて雇用関係の成立をあっせんすることを「職業紹介」と定め、手数料を受けて行うものを有料の職業紹介としています。転職エージェントの仕事は、この職業紹介の業務を担うことです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            事業者の中では、求職者を担当する人を「キャリアアドバイザー（CA）」、求人企業を担当する人を「リクルーティングアドバイザー（RA）」などと呼ぶことがあります。呼び方や分担は事業者ごとに異なり、1人が求職者と企業の両方を担当する形もあります。当サイトでは、業務の流れを次のように整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">段階</th><th className="border border-slate-200 px-3 py-2 text-left">求職者側の業務（キャリアアドバイザー）</th><th className="border border-slate-200 px-3 py-2 text-left">企業側の業務（リクルーティングアドバイザー）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">受付</td><td className="border border-slate-200 px-3 py-2">登録内容の確認、手数料・個人情報の取扱い・返戻金制度などの明示</td><td className="border border-slate-200 px-3 py-2">求人の申込みの受理、業務内容・賃金・労働時間などの労働条件の確認</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">面談・ヒアリング</td><td className="border border-slate-200 px-3 py-2">経歴・スキル・希望条件・転職理由の聞き取り</td><td className="border border-slate-200 px-3 py-2">求める経験・スキル、募集の背景、選考の進め方の聞き取り</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">紹介・推薦</td><td className="border border-slate-200 px-3 py-2">能力と希望に合う求人の選定と紹介、労働条件の説明</td><td className="border border-slate-200 px-3 py-2">条件に合う求職者の選定と推薦</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">選考</td><td className="border border-slate-200 px-3 py-2">応募書類の添削、面接対策、日程調整、結果の連絡</td><td className="border border-slate-200 px-3 py-2">書類選考・面接の日程調整、評価の聞き取りと求職者への伝達</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">内定・入社</td><td className="border border-slate-200 px-3 py-2">年収・入社日などの条件調整、退職手続きの相談</td><td className="border border-slate-200 px-3 py-2">条件交渉の仲介、入社後の状況確認、手数料の請求</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが職業安定法・同法施行規則と業務運営要領の規定をもとに整理したものです。実際の業務範囲は事業者や担当者によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務運営要領は、求職者・求人の情報を自分の判断で選別して提供すること、相手に応じて加工して提供すること、求職者と企業の間の意思疎通を加工して中継することを、職業紹介事業にあたる行為として挙げています（第9の(5)ロ、117ページ）。求人の選定や推薦文の作成、選考結果の伝達といった日常の業務は、法令上の職業紹介の中心部分にあたるといえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求職者として面談に臨む準備は<Link href="/knowledge/agent-first-meeting/" className="text-blue-600 hover:underline">転職エージェントの初回面談</Link>、事業者そのものの法令上の位置づけと許可の確かめ方は<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link>で解説しています。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業務ごとの法令上の決まり（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェントの業務には、職業安定法と同法施行規則で多くの義務が定められています。業務の流れに沿って、対応する主な規定を当サイトで整理しました（e-Gov 法令API v2、2026年12月21日時点の条文）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">業務</th><th className="border border-slate-200 px-3 py-2 text-left">法令上の決まり</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">求職の受付</td><td className="border border-slate-200 px-3 py-2">求職の申込みは全て受理しなければならない（内容が法令に違反する場合を除く）</td><td className="border border-slate-200 px-3 py-2">職業安定法 第5条の7第1項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">受付後の明示</td><td className="border border-slate-200 px-3 py-2">取扱職種の範囲等、手数料、苦情の処理、個人情報の取扱い、返戻金制度に関する事項を、申込みの受理後速やかに明示する</td><td className="border border-slate-200 px-3 py-2">第32条の13、施行規則 第24条の5第1項・第2項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">求人の紹介</td><td className="border border-slate-200 px-3 py-2">求職者にはその能力に適合する職業を、求人者にはその雇用条件に適合する求職者を紹介するよう努める</td><td className="border border-slate-200 px-3 py-2">第5条の8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働条件の説明</td><td className="border border-slate-200 px-3 py-2">求職者に業務の内容、賃金、労働時間その他の労働条件を明示する</td><td className="border border-slate-200 px-3 py-2">第5条の3第1項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報の管理</td><td className="border border-slate-200 px-3 py-2">求職者の個人情報は業務の目的の達成に必要な範囲で収集・保管・使用する（本人の同意等がある場合を除く）</td><td className="border border-slate-200 px-3 py-2">第5条の5第1項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">守秘</td><td className="border border-slate-200 px-3 py-2">業務上知り得た人の秘密を正当な理由なく漏らしてはならない（従業者でなくなった後も同じ）</td><td className="border border-slate-200 px-3 py-2">第51条第1項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">報酬</td><td className="border border-slate-200 px-3 py-2">求職者からは手数料を徴収してはならない（芸能家・モデルと、一定額を超える賃金の科学技術者・経営管理者・熟練技能者の例外を除く）</td><td className="border border-slate-200 px-3 py-2">第32条の3第2項、施行規則 第20条第2項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">記録</td><td className="border border-slate-200 px-3 py-2">求人求職管理簿と手数料管理簿を作成し、事業所に備え置く</td><td className="border border-slate-200 px-3 py-2">第32条の15、施行規則 第24条の7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入社後</td><td className="border border-slate-200 px-3 py-2">紹介により無期雇用で就職した人に、就職日から2年間は転職の勧奨を行ってはならない</td><td className="border border-slate-200 px-3 py-2">業務運営要領 第9の(4)イ</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">職業紹介責任者の人数（当サイト算出）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            有料職業紹介事業者は、苦情の処理、個人情報の管理、求人・求職の受理や助言・指導などを統括し、従業者に教育を行う「職業紹介責任者」を選任しなければなりません（第32条の14）。施行規則第24条の6は、事業所ごとに専属の責任者を置き、人数を職業紹介に従事する人の数に応じて定めています。条文の計算式から、従事者数ごとの最低人数を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">事業所で職業紹介に従事する人の数</th><th className="border border-slate-200 px-3 py-2 text-right">職業紹介責任者の最低人数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">50人以下</td><td className="border border-slate-200 px-3 py-2 text-right">1人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">51〜100人</td><td className="border border-slate-200 px-3 py-2 text-right">2人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">101〜150人</td><td className="border border-slate-200 px-3 py-2 text-right">3人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">151〜200人</td><td className="border border-slate-200 px-3 py-2 text-right">4人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">300人</td><td className="border border-slate-200 px-3 py-2 text-right">6人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">施行規則第24条の6第1項第2号（50人以下は1人以上、50人超100人以下は2人以上、100人超は50人を超える50人ごとに1人を2人に加えた数以上）から当サイトが算出しました。新設事業所の兼任の特例（同項第3号）は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業紹介責任者は、過去5年以内に厚生労働大臣が定める講習を修了していることが要件です（施行規則第24条の6第2項）。一方、キャリアコンサルタントは職業能力開発促進法に基づく名称独占の資格で、資格がない人はその名称を名乗れません（第30条の28）が、職業安定法と同法施行規則に、職業紹介の従事者にこの資格を求める規定は見当たりませんでした（2026年12月21日、当サイト調べ）。
          </p>
        </section>

        <section id="scale" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業紹介事業の規模とIT職の手数料（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有料職業紹介事業者は事業所ごとに毎年4月30日までに事業報告書を提出し（施行規則第24条の8第1項）、厚生労働省がその集計結果を公表しています。2026年12月21日時点で最新の令和6年度報告（2026年3月31日公表の速報）では、事業報告を提出した有料職業紹介事業所は30,561事業所、有料職業紹介による常用就職件数は888,993件、民営職業紹介事業の手数料収入は約9,835億円で、常用就職1件あたりの手数料は約103万円でした（1ページ 概要）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">職種別の常用就職1件あたり手数料（目安）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            報告書には職業別の常用就職件数（10ページ）と手数料の額（16ページ）が掲載されています。当サイトでは、職業ごとに「手数料合計÷常用就職件数」を算出し、IT職と主な職業を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">職業</th><th className="border border-slate-200 px-3 py-2 text-right">手数料合計（令和6年度）</th><th className="border border-slate-200 px-3 py-2 text-right">常用就職件数（有料）</th><th className="border border-slate-200 px-3 py-2 text-right">就職1件あたり（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">法人・団体管理職員</td><td className="border border-slate-200 px-3 py-2 text-right">46,153,285千円</td><td className="border border-slate-200 px-3 py-2 text-right">16,007件</td><td className="border border-slate-200 px-3 py-2 text-right">約288万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">総務・人事・企画事務の職業</td><td className="border border-slate-200 px-3 py-2 text-right">47,006,275千円</td><td className="border border-slate-200 px-3 py-2 text-right">25,716件</td><td className="border border-slate-200 px-3 py-2 text-right">約183万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発技術者</td><td className="border border-slate-200 px-3 py-2 text-right">31,905,124千円</td><td className="border border-slate-200 px-3 py-2 text-right">19,339件</td><td className="border border-slate-200 px-3 py-2 text-right">約165万円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報処理・通信技術者（ソフトウェア開発を除く）</td><td className="border border-slate-200 px-3 py-2 text-right">44,105,211千円</td><td className="border border-slate-200 px-3 py-2 text-right">26,882件</td><td className="border border-slate-200 px-3 py-2 text-right">約164万円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報処理・通信技術者（ソフトウェア開発）</td><td className="border border-slate-200 px-3 py-2 text-right">59,879,286千円</td><td className="border border-slate-200 px-3 py-2 text-right">39,780件</td><td className="border border-slate-200 px-3 py-2 text-right">約151万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">営業の職業</td><td className="border border-slate-200 px-3 py-2 text-right">127,122,718千円</td><td className="border border-slate-200 px-3 py-2 text-right">89,563件</td><td className="border border-slate-200 px-3 py-2 text-right">約142万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">看護師、准看護師</td><td className="border border-slate-200 px-3 py-2 text-right">59,824,318千円</td><td className="border border-slate-200 px-3 py-2 text-right">79,412件</td><td className="border border-slate-200 px-3 py-2 text-right">約75万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全職業（合計）</td><td className="border border-slate-200 px-3 py-2 text-right">983,454,157千円</td><td className="border border-slate-200 px-3 py-2 text-right">888,993件</td><td className="border border-slate-200 px-3 py-2 text-right">約111万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」10ページ 3(1) 常用就職件数（有料）、16ページ 4(1) 手数料徴収状況。就職1件あたりは当サイトが算出しました。手数料合計には臨時日雇の就職に係る手数料なども含まれるため、同じ方法で全職業を計算した値（約111万円）は、厚生労働省が公表する常用就職1件あたりの手数料（約103万円）より高くなります。職種間の比較の目安としてご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソフトウェア開発の情報処理・通信技術者は約151万円、ソフトウェア開発を除く情報処理・通信技術者は約164万円で、全職業の約111万円を上回っています。2つのIT職をあわせると、常用就職件数は全体の7.5％（66,662件）ですが、手数料では全体の10.6％（約1,039億円）を占めています（当サイト算出）。施行規則第24条の8第3項は、公開すべき平均手数料率を「手数料÷就職した人に1年間に支払われる見込みの賃金額」と定めており、手数料を賃金に対する割合で定める仕組みが想定されています。このため、賃金水準の高い職種ほど1件あたりの手数料が高くなりやすいと考えられます（目安）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェントの仕事は、この手数料を企業から受け取って成り立っています。求職者の側から見ると、エージェントは採用を決めた企業から報酬を受ける立場にあることを理解したうえで、紹介された求人を自分の基準で判断することが大切です。売上の構成を有価証券報告書で確かめた例は<Link href="/knowledge/bizreach-business-model/" className="text-blue-600 hover:underline">ビズリーチのビジネスモデル</Link>にまとめています。
          </p>
        </section>

        <section id="classification" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業分類での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の日本標準職業分類（平成21年12月設定）には「転職エージェント」「キャリアアドバイザー」という項目はありません。「職業相談員」と「キャリア・コンサルタント」は、小分類243「カウンセラー（医療・福祉施設を除く）」の内容例示に挙げられています（説明及び内容例示 124ページ）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同分類は、この小分類を「カウンセリングに関する専門的知識を有し、学校・事業所等において、個人の抱える問題を把握して、専門的な援助を行う仕事」と説明しています。転職エージェントのうち求職者の相談を中心に担う業務はこれに近い一方、企業への推薦や条件交渉は営業に近い性格もあり、1つの分類にそのまま当てはまるとは限りません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業能力開発促進法は、キャリアコンサルティングを「労働者の職業の選択、職業生活設計又は職業能力の開発及び向上に関する相談に応じ、助言及び指導を行うこと」と定めています（第2条第5項）。転職エージェントの面談の一部はこの内容と重なりますが、職業紹介は雇用関係の成立のあっせんまでを含む点で異なります。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">賃金構造基本統計調査の職種区分に、転職エージェント・キャリアアドバイザーに直接あたる区分は見当たらなかったため、本記事では賃金の統計は掲載していません。</p>
        </section>

        <section id="user" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求職者から見た転職エージェントの使い方の注意</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務と法令上の決まりを踏まえると、求職者が転職エージェントを利用する際は次の点を確かめておくと安心です。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>手数料</strong>：IT職の紹介で求職者が手数料を求められることは、法令上原則としてありません（職業安定法第32条の3第2項）。費用を求められた場合は、根拠を確認してください</li>
            <li><strong>明示された書面</strong>：登録後に届く書面やメールに、取扱職種の範囲、個人情報の取扱い、苦情の申出先、返戻金制度が書かれています（施行規則第24条の5）</li>
            <li><strong>実績の公開情報</strong>：有料職業紹介事業者は、就職者数、無期雇用で就職した人のうち6か月以内に離職した人の数、職種ごとの平均手数料率の実績などをインターネットで公開しなければなりません（第32条の16第3項、施行規則第24条の8第3項）</li>
            <li><strong>入社後の勧誘</strong>：紹介で無期雇用に就いた後2年間は、その事業者から転職を勧められることはないとされています（業務運営要領 第9の(4)イ）</li>
            <li><strong>個人情報</strong>：応募先への推薦や経歴の提供は、業務の目的の範囲内で行われるものです。応募先を自分で把握しておくため、推薦の前に企業名の確認を求めることをおすすめします</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            複数の事業者を使い分ける方法は<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link>、相談だけの利用は<Link href="/knowledge/agent-consult-only/" className="text-blue-600 hover:underline">転職エージェントに相談だけはできるか</Link>、エージェントを使わない進め方は<Link href="/knowledge/no-agent/" className="text-blue-600 hover:underline">エージェントを使わない転職</Link>で解説しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月21日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2「職業安定法」（第5条の3・第5条の5・第5条の7・第5条の8・第32条の3・第32条の13・第32条の14・第32条の16・第51条、2026年12月21日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-21" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-21</a></li>
            <li>e-Gov 法令API v2「職業安定法施行規則」（第20条・第24条の5・第24条の6・第24条の7・第24条の8、2026年12月21日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-21" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-21</a></li>
            <li>e-Gov 法令API v2「職業能力開発促進法」（第2条第5項・第30条の3・第30条の28、2026年12月21日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/344AC0000000064?asof=2026-12-21" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/344AC0000000064?asof=2026-12-21</a></li>
            <li>厚生労働省「職業紹介事業の業務運営要領」第9 職業紹介事業の運営（117ページ (4) 早期離職等・(5) 適正な許可の取得）：<a href="https://www.mhlw.go.jp/content/11600000/001681217.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001681217.pdf</a></li>
            <li>厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」（2026年3月31日公表。1ページ 概要、10ページ 常用就職件数（有料）、16ページ 手数料徴収状況）：<a href="https://www.mhlw.go.jp/content/11600000/001683019.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001683019.pdf</a></li>
            <li>厚生労働省「職業紹介事業報告の集計結果」（掲載ページ）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/shoukaishukei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/shoukaishukei.html</a></li>
            <li>総務省「日本標準職業分類（平成21年12月統計基準設定）説明及び内容例示」（124ページ 小分類243 カウンセラー（医療・福祉施設を除く））：<a href="https://www.soumu.go.jp/main_content/000661290.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000661290.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "人材紹介会社とは", href: "/knowledge/recruitment-agency/" },
              { name: "ビズリーチのビジネスモデル", href: "/knowledge/bizreach-business-model/" },
              { name: "転職エージェントの初回面談", href: "/knowledge/agent-first-meeting/" },
              { name: "転職エージェントの複数併用", href: "/knowledge/multiple-agents/" },
              { name: "転職サイトとエージェントの違い", href: "/knowledge/site-vs-agent/" },
              { name: "転職エージェントに相談だけはできる？", href: "/knowledge/agent-consult-only/" },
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
