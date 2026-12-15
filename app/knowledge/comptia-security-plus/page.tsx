import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "CompTIA Security+の難易度｜V7（SY0-701）とV8（SY0-801）の出題比率・国家資格との比較【2026年】";
const DESCRIPTION =
  "CompTIA Security+の難易度を、試験時間・設問数・合格ライン・推奨経験から整理しました。2026年11月に英語で始まったV8と日本語で受けられるV7の出題比率、終了日、再受験の条件、IPAの国家試験やCISSPとの違いを公式資料で比べています。";
const URL = "/knowledge/comptia-security-plus/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "spec", label: "試験の仕様：V7とV8の違い" },
  { id: "domains", label: "出題比率の比較：V8で増えた分野・減った分野" },
  { id: "compare", label: "国家資格・CISSPとの難易度の違い" },
  { id: "which", label: "V7とV8のどちらを受けるか" },
  { id: "retake", label: "不合格だった場合の再受験の条件" },
  { id: "study", label: "難易度から考える学習の進め方" },
  { id: "career", label: "転職での位置づけ" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "CompTIA Security+の合格率は何％ですか？",
    a: "確認したCompTIAの日本語・米国の試験ページには、合格率の記載がありませんでした。合格ラインは、100〜900のスコア形式で750以上です。合格率を示す情報を見かけた場合は、出典を確認してください。",
  },
  {
    q: "CompTIA Security+は未経験でも合格できますか？",
    a: "受験に実務経験の条件はなく、未経験でも受けられます。ただし、V7はCompTIA Network+と2年の経験を推奨しています。経験がない方は、ネットワークとOSの基礎を先に学ぶことをおすすめします。",
  },
  {
    q: "CompTIA Security+は日本語で受験できますか？",
    a: "V7（SY0-701）は日本語に対応しています。日本語版の終了日は2027年8月13日と公表されています。V8（SY0-801）は、2026年12月16日時点の米国サイトでは英語のみの記載です。",
  },
  {
    q: "情報処理安全確保支援士とどちらが難しいですか？",
    a: "試験の形式と対象者から見ると、支援士試験のほうが難しいと当サイトでは整理しています。150分の記述式があり、指導や助言の力も求められるためです。運営団体が異なるため、両者を直接比べた公式の指標はありません。",
  },
];

export default function ComptiaSecurityPlusPage() {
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
          { name: "CompTIA Security+の難易度" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">CompTIA Security+の難易度｜V7（SY0-701）とV8（SY0-801）の出題比率・国家資格との比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】CompTIA Security+の難易度</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>CompTIA Security+は、セキュリティやシステム管理の実務経験2年程度を推奨する、入門より一段上の水準の資格です。90分で最大90問に答え、100〜900のスコアで750以上が合格です。CompTIAの試験ページに合格率の記載は確認できないため、難易度は試験の形式・推奨経験・出題範囲から判断する必要があります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・日本語で受けられるのはV7（SY0-701）です。新しいV8（SY0-801）は2026年11月17日に英語で始まりました</li>
              <li>・V7の終了日は、英語が2027年6月11日、日本語などが2027年8月13日と公表されています（CompTIA 米国サイト）</li>
              <li>・選択問題に加えて、操作や設定を問うパフォーマンスベーステストが出題されます</li>
              <li>・「入門より一段上」は、推奨経験と出題範囲をもとにした当サイトの評価です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            CompTIA Security+は、米国のCompTIAが認定する、特定の製品に依存しないセキュリティの資格です。いまは新旧2つの版が並行して提供されているため、難易度を調べるときは、どちらの版の情報かを確認する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、CompTIAの日本語サイトと米国サイト、IPA（情報処理推進機構）、ISC2の公式ページを2026年12月16日に確認してまとめました。受験者の体験談や、出典を確認できない合格率は掲載していません。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "CompTIA Security+ V7・V8 の試験ページ（日本語・米国）",
            "CompTIA Certification Retake Policy",
            "IPA 情報セキュリティマネジメント試験・情報処理安全確保支援士試験",
            "ISC2 CISSP Experience Requirements",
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

        <section id="spec" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">試験の仕様：V7とV8の違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">V7（SY0-701）</th><th className="border border-slate-200 px-3 py-2 text-left">V8（SY0-801）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">配信開始</td><td className="border border-slate-200 px-3 py-2">2023年11月（英語）／2024年4月23日（日本語）</td><td className="border border-slate-200 px-3 py-2">2026年11月17日（英語）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対応言語</td><td className="border border-slate-200 px-3 py-2">英語、日本語、ポルトガル語、スペイン語、タイ語</td><td className="border border-slate-200 px-3 py-2">英語（2026年12月16日時点の米国サイトの記載）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">設問数</td><td className="border border-slate-200 px-3 py-2">最大90問（単一・複数選択、パフォーマンスベース）</td><td className="border border-slate-200 px-3 py-2">最大90問（多肢選択、パフォーマンスベース）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">制限時間</td><td className="border border-slate-200 px-3 py-2">90分</td><td className="border border-slate-200 px-3 py-2">90分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合格ライン</td><td className="border border-slate-200 px-3 py-2">750以上（100〜900のスコア形式）</td><td className="border border-slate-200 px-3 py-2">750以上（100〜900のスコア形式）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">推奨経験</td><td className="border border-slate-200 px-3 py-2">CompTIA Network+と、セキュリティ・システム管理者の職務で2年の経験</td><td className="border border-slate-200 px-3 py-2">セキュリティ管理者としての2年の実務経験相当</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">終了時期</td><td className="border border-slate-200 px-3 py-2">英語 2027年6月11日、日本語など 2027年8月13日</td><td className="border border-slate-200 px-3 py-2">通常、配信開始から3年</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：CompTIA <a href="https://www.comptia.org/ja-jp/certifications/security/v7/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Security+ V7</a>・<a href="https://www.comptia.org/ja-jp/certifications/security/v8/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Security+ V8</a>、終了日は<a href="https://www.comptia.org/en-us/certifications/security/v7/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">米国サイトのV7のページ</a>。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            推奨経験は、受験の条件ではなく目安です。90分で90問が出題された場合、1問に使える時間は平均1分です。パフォーマンスベーステストには選択問題より時間がかかるため、時間配分も難しさの一部になります。
          </p>
        </section>

        <section id="domains" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出題比率の比較：V8で増えた分野・減った分野</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分野</th><th className="border border-slate-200 px-3 py-2 text-right">V7</th><th className="border border-slate-200 px-3 py-2 text-right">V8</th><th className="border border-slate-200 px-3 py-2 text-right">差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">一般的なセキュリティの概念</td><td className="border border-slate-200 px-3 py-2 text-right">12％</td><td className="border border-slate-200 px-3 py-2 text-right">16％</td><td className="border border-slate-200 px-3 py-2 text-right">+4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">脅威・脆弱性（V7は緩和策、V8は攻撃）</td><td className="border border-slate-200 px-3 py-2 text-right">22％</td><td className="border border-slate-200 px-3 py-2 text-right">24％</td><td className="border border-slate-200 px-3 py-2 text-right">+2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティアーキテクチャ</td><td className="border border-slate-200 px-3 py-2 text-right">18％</td><td className="border border-slate-200 px-3 py-2 text-right">19％</td><td className="border border-slate-200 px-3 py-2 text-right">+1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ運用</td><td className="border border-slate-200 px-3 py-2 text-right">28％</td><td className="border border-slate-200 px-3 py-2 text-right">27％</td><td className="border border-slate-200 px-3 py-2 text-right">−1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティプログラムの管理</td><td className="border border-slate-200 px-3 py-2 text-right">20％</td><td className="border border-slate-200 px-3 py-2 text-right">14％</td><td className="border border-slate-200 px-3 py-2 text-right">−6</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：CompTIA Security+ V7・V8の出題範囲の概要。差（ポイント）は当サイトの計算です。分野名は当サイトで短くまとめています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            両方の版で最も比率が高いのは、監視、インシデント対応、ID管理などを扱う「セキュリティ運用」です。V8では管理・監督の比率が6ポイント下がり、概念と脅威の比率が上がりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            V8の概要には、「人工知能（AI）に関連するセキュリティリスク」の説明が加わっています。AIのシステム、モデル、プロンプト、データ露出に関連するリスクを特定する内容です。「セキュリティ運用」でも、AIを使った作業の流れに触れています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国家資格・CISSPとの難易度の違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">資格</th><th className="border border-slate-200 px-3 py-2 text-left">出題形式と時間</th><th className="border border-slate-200 px-3 py-2 text-left">想定する人・条件</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">CompTIA Security+</td><td className="border border-slate-200 px-3 py-2">最大90問・90分（選択式とパフォーマンスベース）</td><td className="border border-slate-200 px-3 py-2">実務経験2年程度を推奨（条件ではない）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報セキュリティマネジメント試験（SG）</td><td className="border border-slate-200 px-3 py-2">60問・120分（多肢選択式）</td><td className="border border-slate-200 px-3 py-2">情報システムの利用部門のセキュリティリーダー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報処理安全確保支援士試験（SC）</td><td className="border border-slate-200 px-3 py-2">科目A-1 30問・50分、科目A-2 25問・40分、科目B 4問から2問を選ぶ記述式・150分</td><td className="border border-slate-200 px-3 py-2">企業や組織のセキュリティを専門知識で支援し、指導・助言を行う人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CISSP</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">8分野のうち2分野以上で通算5年以上の実務経験が認定の条件（学位などで最大1年分を充当可）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：CompTIA、IPA「<a href="https://www.ipa.go.jp/shiken/kubun/sg.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">情報セキュリティマネジメント試験</a>」「<a href="https://www.ipa.go.jp/shiken/kubun/sc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">情報処理安全確保支援士試験</a>」、<a href="https://www.isc2.org/certifications/cissp/cissp-experience-requirements" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ISC2</a>。支援士試験は2026年度の形式で、IPAは2027年度から新しい試験制度に移行する予定としています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            試験の形式と対象者から見ると、難しさの目安は、SG、Security+、情報処理安全確保支援士試験の順に上がると当サイトでは整理しています。SGは利用部門の立場の試験で、Security+は管理者が使う技術の実装まで範囲に含みます。支援士試験には150分の記述式があり、指導や助言の力も問われます。ただし、運営団体と採点方法が異なるため、合格の難しさを直接比べられる公式の指標はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            各資格の詳しい内容は、<Link href="/cert/info-sec-management/" className="text-blue-600 hover:underline">情報セキュリティマネジメント試験</Link>、<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士</Link>、<Link href="/cert/cissp/" className="text-blue-600 hover:underline">CISSP</Link>の各ページでご説明しています。
          </p>
        </section>

        <section id="which" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">V7とV8のどちらを受けるか</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>日本語で受けたい方</strong>：2026年12月16日時点では、V7が選択肢です。日本語版の終了日（2027年8月13日）までに、再受験の期間も含めて合格できる計画を立てます</li>
            <li><strong>英語で受けられる方</strong>：これから学習を始める場合は、V8も選べます。CompTIAの米国サイトは、最新の内容を求める方にV8を推奨しています</li>
            <li><strong>V7の教材で学習が進んでいる方</strong>：分野の構成は大きく変わらないものの、比率とAI関連の内容が異なります。V7のまま受験するほうが、教材と出題範囲のずれを避けられます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本語サイトのSecurity+のページには、V8が「2026年11月17日頃の提供開始を予定」という表現で残っている箇所があります。V8の日本語試験の開始日は、確認した範囲では見つかりませんでした。受験の前に公式サイトで最新の情報を確認してください。
          </p>
        </section>

        <section id="retake" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">不合格だった場合の再受験の条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            CompTIAの<a href="https://www.comptia.org/en-us/resources/test-policies/comptia-certification-retake-policy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">再受験の規定</a>では、1回目に不合格だった場合、2回目の受験までの待機期間はありません。3回目以降は、直前の受験日から14日以上あける必要があります。受験料は受験のたびにかかり、規定には、無料の再受験や再受験の割引は行わないと書かれています。再受験の保証が付いたバウチャーのセットは、別の商品として販売されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            V7の日本語版を受ける方は、3回目の受験に14日の待機期間がかかることを考えて、終了日の直前を避けて1回目の受験日を決めてください。
          </p>
        </section>

        <section id="study" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">難易度から考える学習の進め方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>出題範囲の確認</strong>：公式サイトで、受ける版（SY0-701 または SY0-801）の出題範囲を入手します</li>
            <li><strong>ネットワークの基礎を補う</strong>：V7の推奨経験にはCompTIA Network+が挙げられています。TCP/IP、ファイアウォール、VPNの説明が難しい方は、ここから始めます</li>
            <li><strong>比率の高い分野から学ぶ</strong>：「セキュリティ運用」と「脅威・脆弱性」で、V7は50％、V8は51％を占めます</li>
            <li><strong>操作を伴う練習をする</strong>：ログの読み取り、アクセス制御の設定などを、演習環境で確かめます</li>
            <li><strong>90分の模擬試験で時間配分を確かめる</strong>：時間のかかる問題を後に回す手順も決めておきます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            必要な勉強時間は、ネットワークやサーバーの実務経験によって変わります。公式に示された標準の学習時間は確認できなかったため、本記事では時間数を示していません。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            V7のページには、米国国防総省の基準（DoD 8140）で対応する職務として、サイバー防御アナリスト、インシデント対応者、システム管理者などが挙げられています。国内の求人で評価されるかどうかは企業によって異なるため、応募先の求人票で「歓迎資格」の欄を確認してください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            セキュリティ分野への転職では、資格に加えて、ログの監視、脆弱性への対応、アクセス権の管理などの実務を、職務経歴書で具体的に示すことが大切です。職種の内容は<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニアの転職ガイド</Link>をご覧ください。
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
            <li>CompTIA「Security+ V7」：<a href="https://www.comptia.org/ja-jp/certifications/security/v7/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.comptia.org/ja-jp/certifications/security/v7/</a></li>
            <li>CompTIA「Security+ V8」：<a href="https://www.comptia.org/ja-jp/certifications/security/v8/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.comptia.org/ja-jp/certifications/security/v8/</a></li>
            <li>CompTIA「Security+ V7」（米国サイト・終了日）：<a href="https://www.comptia.org/en-us/certifications/security/v7/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.comptia.org/en-us/certifications/security/v7/</a></li>
            <li>CompTIA「Security+」（米国サイト）：<a href="https://www.comptia.org/en-us/certifications/security/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.comptia.org/en-us/certifications/security/</a></li>
            <li>CompTIA「Certification Retake Policy」：<a href="https://www.comptia.org/en-us/resources/test-policies/comptia-certification-retake-policy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.comptia.org/en-us/resources/test-policies/comptia-certification-retake-policy/</a></li>
            <li>IPA「情報セキュリティマネジメント試験」：<a href="https://www.ipa.go.jp/shiken/kubun/sg.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/sg.html</a></li>
            <li>IPA「情報処理安全確保支援士試験」：<a href="https://www.ipa.go.jp/shiken/kubun/sc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/sc.html</a></li>
            <li>ISC2「CISSP Experience Requirements」：<a href="https://www.isc2.org/certifications/cissp/cissp-experience-requirements" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.isc2.org/certifications/cissp/cissp-experience-requirements</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "情報処理安全確保支援士は転職に有利か", href: "/cert/security-specialist/" },
              { name: "情報セキュリティマネジメント試験", href: "/cert/info-sec-management/" },
              { name: "CISSPの転職での評価", href: "/cert/cissp/" },
              { name: "セキュリティエンジニアの転職ガイド", href: "/skill/security/" },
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
