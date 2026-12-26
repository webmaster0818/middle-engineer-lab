import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AI資格のおすすめを目的別に整理｜17試験の受験料・合格率・有効期限を比較【2026年12月】";
const DESCRIPTION =
  "AI資格のおすすめを、生成AIの業務利用・企画・データ分析・実装などの目的別に整理しました。G検定、生成AIパスポート、AWS・Microsoft・Google Cloudの認定など17試験の受験料、合格率、有効期限と、廃止・新設の状況を公式情報で比較します。";
const URL = "/knowledge/ai-certifications/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "purpose", label: "目的別の選び方と選定の基準" },
  { id: "domestic", label: "国内団体のAI・データ系試験の比較表" },
  { id: "cloud", label: "AWS・Microsoft・Google CloudのAI認定の比較表" },
  { id: "change", label: "廃止・新設・休止の状況（2026年12月26日時点）" },
  { id: "cost", label: "有効期限と5年間の費用（当サイト試算）" },
  { id: "pass", label: "公表されている合格率の推移" },
  { id: "time", label: "1問あたりの解答時間と生成AIの出題割合" },
  { id: "career", label: "30代・40代のエンジニアが選ぶ際の確認事項" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2 align-top";
const link = "text-blue-600 hover:underline";

const purposes = [
  {
    goal: "生成AIを業務で安全に使う基礎を身につけたい",
    pick: "生成AIパスポート",
    reason: "公式がAI初心者向けのリスク予防の試験と説明。受験資格の制限がなく、自宅で受験でき、資格は無期限",
    other: "2027年2月24日に始まる予定のAX Passport（演習を含む実践編あり）",
  },
  {
    goal: "AI全体を体系的に学び、企画や推進に関わりたい",
    pick: "G検定",
    reason: "公式がAI・ディープラーニングの活用リテラシーの検定と説明。受験資格の制限なし",
    other: "ITの基礎から学ぶ場合はITパスポート試験",
  },
  {
    goal: "データ分析の知識を確かめたい",
    pick: "DS検定（リテラシーレベル）",
    reason: "データサイエンス、データエンジニアリング、価値創造を横断する出題範囲",
    other: "Excelでの分析なら統計検定DS基礎、PythonならPython 3 エンジニア認定データ分析試験",
  },
  {
    goal: "ディープラーニングを実装する力を示したい",
    pick: "E資格",
    reason: "理論の理解と実装の能力を認定する試験。ただし認定プログラムの修了が受験の条件",
    other: "数理・統計を深める場合は統計検定DSエキスパート",
  },
  {
    goal: "クラウドのAIサービスの基礎を確かめたい",
    pick: "勤務先で使うクラウドの基礎レベルの認定",
    reason: "AWSはAI Practitioner、Google CloudはGenerative AI Leader、AzureはAI-901",
    other: "AI-901はPythonの構文の知識が必要と明記",
  },
  {
    goal: "クラウド上でAIを開発・運用する力を示したい",
    pick: "AI-103、Professional Machine Learning Engineer",
    reason: "いずれも日本語で受験でき、生成AIの開発や運用を出題範囲に含む",
    other: "AWSのMachine Learning Engineer - Associateは改定の途中のため、受験時期の確認が必要",
  },
];

const domestic = [
  {
    name: "G検定",
    org: "日本ディープラーニング協会（JDLA）",
    fee: "13,200円",
    student: "5,500円",
    format: "オンライン100分／会場120分、145問程度",
    req: "制限なし",
    next: "オンライン 2027年1月16日（個人の申込は1月8日まで）／会場 1月15〜17日",
  },
  {
    name: "E資格",
    org: "JDLA",
    fee: "33,000円",
    student: "22,000円",
    format: "会場120分、100問程度",
    req: "JDLA認定プログラムを試験日の過去2年以内に修了",
    next: "2027年2月19〜21日",
  },
  {
    name: "AX Passport",
    org: "JDLA",
    fee: "8,800円（2027年4月30日までの申込は7,700円）",
    student: "記載なし",
    format: "リテラシー編はオンライン60分・70問。ほかに動画と演習の実践編",
    req: "職種を問わず対象",
    next: "2027年2月24日から先行開催の予定",
  },
  {
    name: "生成AIパスポート",
    org: "生成AI活用普及協会（GUGA）",
    fee: "11,000円",
    student: "5,500円",
    format: "オンライン60分、60問",
    req: "制限なし",
    next: "2027年2月1日〜28日（申込は1月31日まで）",
  },
  {
    name: "DS検定（リテラシーレベル）",
    org: "データサイエンティスト協会",
    fee: "11,000円（税抜10,000円）",
    student: "5,500円（税抜5,000円）",
    format: "会場100分、100問",
    req: "制限なし",
    next: "第15回の日程は未公表",
  },
  {
    name: "統計検定 データサイエンス基礎",
    org: "統計検定",
    fee: "7,000円",
    student: "5,000円",
    format: "会場90分、小問45問程度（Excelを使用）",
    req: "制限なし",
    next: "会場ごとの日程から選択",
  },
  {
    name: "統計検定 データサイエンス発展",
    org: "統計検定",
    fee: "6,000円",
    student: "4,000円",
    format: "会場60分、30問程度",
    req: "制限なし",
    next: "会場ごとの日程から選択",
  },
  {
    name: "統計検定 データサイエンスエキスパート",
    org: "統計検定",
    fee: "8,000円",
    student: "6,000円",
    format: "会場90分、40問程度",
    req: "制限なし",
    next: "会場ごとの日程から選択",
  },
  {
    name: "Python 3 エンジニア認定データ分析試験",
    org: "Pythonエンジニア育成推進協会",
    fee: "11,000円",
    student: "5,500円",
    format: "会場60分、40問",
    req: "制限の記載なし",
    next: "通年",
  },
  {
    name: "ITパスポート試験",
    org: "情報処理推進機構（IPA）",
    fee: "7,500円",
    student: "記載なし",
    format: "会場120分、100問",
    req: "制限の記載なし",
    next: "2027年1月19日に再開の予定（申込は1月12日から）",
  },
  {
    name: "データマネジメント試験",
    org: "IPA",
    fee: "未確認",
    student: "未確認",
    format: "100分、50問",
    req: "未確認",
    next: "2027年秋以降に開始の予定",
  },
];

const cloud = [
  {
    name: "AWS Certified AI Practitioner",
    fee: "15,000円",
    format: "90分、65問",
    target: "AWSのAI・機械学習に触れた経験が6か月以内の方。開発やコーディングは対象外",
    valid: "3年",
  },
  {
    name: "AWS Certified Machine Learning Engineer - Associate（MLA-C01）",
    fee: "20,000円",
    format: "130分、65問",
    target: "SageMakerなどの使用経験が1年以上ある方",
    valid: "3年",
  },
  {
    name: "Microsoft Azure AI Fundamentals（AI-901）",
    fee: "12,180円",
    format: "45分",
    target: "AIソリューション開発を始める方。Pythonの構文の知識が必要",
    valid: "期限なし",
  },
  {
    name: "Microsoft Azure AI Apps and Agents Developer Associate（AI-103）",
    fee: "20,300円",
    format: "100分",
    target: "Pythonでのアプリ開発の経験がある方",
    valid: "1年（オンラインの評価に合格すると無料で更新）",
  },
  {
    name: "Google Cloud Generative AI Leader",
    fee: "99米ドル",
    format: "90分、50〜60問",
    target: "技術経験の有無や職務を問わない",
    valid: "3年",
  },
  {
    name: "Google Cloud Professional Machine Learning Engineer",
    fee: "200米ドル",
    format: "120分、50〜60問",
    target: "業界経験3年以上（Google Cloudでの設計・管理1年以上を含む）を推奨",
    valid: "2年",
  },
];

const costs = [
  { name: "G検定", first: "13,200円", renew: "更新制度の記載を確認できず", total: "13,200円" },
  { name: "E資格", first: "33,000円", renew: "更新制度の記載を確認できず", total: "33,000円（認定プログラムの受講料は別）" },
  { name: "生成AIパスポート", first: "11,000円", renew: "無期限。任意の資格更新テストは1回6,600円", total: "11,000円（更新テストを毎年1回、計4回受けた場合は37,400円）" },
  { name: "DS検定", first: "11,000円", renew: "有効期間を設けていない", total: "11,000円" },
  { name: "統計検定（DS基礎・発展・エキスパート）", first: "6,000〜8,000円", renew: "期限も更新料もなし", total: "6,000〜8,000円" },
  { name: "ITパスポート試験", first: "7,500円", renew: "合格の有効期限なし", total: "7,500円" },
  { name: "AWS AI Practitioner", first: "15,000円（税別）", renew: "3年後に再受験。50％割引を利用できる", total: "22,500円（税別）" },
  { name: "AWS Machine Learning Engineer - Associate", first: "20,000円（税別）", renew: "3年後に再受験。50％割引を利用できる", total: "30,000円（税別）" },
  { name: "Microsoft AI-901", first: "12,180円（税別）", renew: "期限なし", total: "12,180円（税別）" },
  { name: "Microsoft AI-103", first: "20,300円（税別）", renew: "毎年、無料のオンライン評価", total: "20,300円（税別）" },
  { name: "Google Cloud Generative AI Leader", first: "99米ドル（税別）", renew: "3年後に受験で更新。50％割引コードあり", total: "148.5米ドル（税別）" },
  { name: "Google Cloud Professional ML Engineer", first: "200米ドル（税別）", renew: "2年ごとに受験で更新。50％割引コードあり", total: "500米ドル（税別・割引は最初の更新のみで計算）" },
];

const gTrend = [
  { year: "2024年", online: "27,769名", onlineRate: "72.7％", venue: "実施の記載なし", venueRate: "－" },
  { year: "2025年", online: "41,032名", onlineRate: "77.0％", venue: "553名", venueRate: "65.1％" },
  { year: "2026年", online: "65,162名", onlineRate: "80.0％", venue: "5,565名", venueRate: "65.2％" },
];

const passRates = [
  { name: "G検定", latest: "77.92％（2026年第6回・オンライン）", past: "2024年 72.7％ → 2025年 76.8％ → 2026年 78.9％（年間・会場を含む）" },
  { name: "E資格", latest: "67.04％（2026年第2回）", past: "2024年 69.9％ → 2025年 69.3％ → 2026年 68.2％（年間）" },
  { name: "生成AIパスポート", latest: "81.74％（2026年10月）", past: "2026年2月 78.84％ → 4月 79.35％ → 6月 79.90％ → 8月 81.21％ → 10月 81.74％" },
  { name: "DS検定", latest: "約49％（第13回・2026年6月）", past: "第11回 約43％ → 第12回 約42％ → 第13回 約49％" },
  { name: "統計検定 DS基礎", latest: "66.2％（2025年）", past: "2023年 62.3％ → 2024年 65.9％ → 2025年 66.2％" },
  { name: "統計検定 DS発展", latest: "61.5％（2025年）", past: "2023年 64.6％ → 2024年 65.5％ → 2025年 61.5％" },
  { name: "統計検定 DSエキスパート", latest: "23.4％（2025年）", past: "2023年 30.0％ → 2024年 20.7％ → 2025年 23.4％" },
  { name: "ITパスポート試験", latest: "48.4％（2026年4〜11月）", past: "2023年度 50.3％ → 2024年度 49.1％ → 2025年度 48.6％" },
];

const pace = [
  { name: "G検定（オンライン）", cond: "100分・145問程度", sec: "約41秒" },
  { name: "G検定（会場）", cond: "120分・145問程度", sec: "約50秒" },
  { name: "AX Passport リテラシー編", cond: "60分・70問", sec: "約51秒" },
  { name: "生成AIパスポート", cond: "60分・60問", sec: "60秒" },
  { name: "DS検定", cond: "100分・100問", sec: "60秒" },
  { name: "E資格", cond: "120分・100問程度", sec: "約72秒" },
  { name: "ITパスポート試験", cond: "120分・100問", sec: "72秒" },
  { name: "AWS AI Practitioner", cond: "90分・65問", sec: "約83秒" },
  { name: "Python 3 データ分析試験", cond: "60分・40問", sec: "90秒" },
  { name: "Google Cloud Generative AI Leader", cond: "90分・50〜60問", sec: "90〜108秒" },
  { name: "統計検定 DS基礎", cond: "90分・45問程度", sec: "約120秒" },
  { name: "統計検定 DS発展", cond: "60分・30問程度", sec: "約120秒" },
  { name: "AWS Machine Learning Engineer - Associate", cond: "130分・65問", sec: "120秒" },
  { name: "Google Cloud Professional ML Engineer", cond: "120分・50〜60問", sec: "120〜144秒" },
  { name: "統計検定 DSエキスパート", cond: "90分・40問程度", sec: "約135秒" },
];

const faqs = [
  {
    q: "AIの資格を初めて受ける場合、どれを選ぶとよいですか？",
    a: "生成AIを業務で使う際の基礎とリスクを学ぶ目的であれば生成AIパスポート、AI全体を体系的に学ぶ目的であればG検定が候補です。どちらも受験資格の制限がなく、自宅で受験できます。ITの基礎から学ぶ場合は、ITパスポート試験も候補になります。",
  },
  {
    q: "MicrosoftのAI-900とAI-102は今も受験できますか？",
    a: "受験できません。Microsoftの公式ページでは、AI-900とAI-102はいずれも2026年6月30日に廃止されたと記載されています。Azure AI Fundamentalsの認定は、現在はAI-901の合格で取得します。開発者向けには、Azure AI Apps and Agents Developer Associate（AI-103）があります。",
  },
  {
    q: "AI資格に有効期限はありますか？",
    a: "試験によって異なります。生成AIパスポート、統計検定、ITパスポート試験、MicrosoftのAI-901には期限がありません。DS検定は、有効期間を特に設けていないと案内されています。AWSの認定は3年、Google CloudのGenerative AI Leaderは3年、Professional Machine Learning Engineerは2年です。MicrosoftのAI-103は1年ごとに更新が必要ですが、更新は無料です。",
  },
  {
    q: "国家試験にAIの資格はありますか？",
    a: "AIだけを対象にした国家試験は、2026年12月26日時点のIPAの試験区分にはありません。2027年秋以降に、データマネジメント試験と高度情報技術データ・AI試験が始まる予定です。ITパスポート試験も、2027年4月以降の新制度のシラバス案に、生成AIの利活用やAIエージェントの項目があります。",
  },
  {
    q: "Generative AI Testは受験できますか？",
    a: "日本ディープラーニング協会は、Generative AI Testの再開予定はないと案内しています。最後に結果が発表されたのは2025年6月7日の試験です。同協会は、今後の受験先として、2027年2月24日に先行開催が始まる予定のAX Passportを案内しています。",
  },
  {
    q: "AI資格を取ると転職で有利になりますか？",
    a: "本記事で確認した公式情報には、資格の取得と採用結果や年収の関係を示すデータはありませんでした。このため、当サイトでは有利になるとは断定していません。応募先の求人票に資格名の記載があるかを確認し、業務での実績とあわせて説明することをおすすめします。",
  },
];

export default function AiCertificationsKnowledgePage() {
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
          { name: "AI資格のおすすめ" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          AI資格のおすすめを目的別に整理｜17試験の受験料・合格率・有効期限を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月26日 | 公式情報の確認日: 2026年12月26日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AI資格のおすすめ</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AI資格は目的によって適した試験が異なります。生成AIの業務利用は生成AIパスポート、企画や推進はG検定、データ分析はDS検定、ディープラーニングの実装はE資格が候補です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・クラウドでAIを扱う方は、勤務先で使うAWS・Azure・Google Cloudの認定が候補です</li>
              <li>・E資格の受験には、JDLA認定プログラムの修了が必要です。受験料とは別に受講の費用がかかります</li>
              <li>・MicrosoftのAI-900とAI-102は2026年6月30日に廃止されました。現在の試験はAI-901とAI-103です</li>
              <li>・ITパスポート試験は2026年12月28日から休止し、2027年1月19日に再開する予定です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、AI・データ分析に関する17の試験を、主催団体の公式ページで1件ずつ確認しました。内訳は、募集や実施が続いている15試験と、2027年に始まる予定の2試験（AX Passport、データマネジメント試験）です。当サイトが実際に受験した評価ではなく、公表されている条件の比較です。
        </p>

        <DataNote
          surveyedAt="2026年12月26日"
          sources={[
            "日本ディープラーニング協会（G検定・E資格・AX Passport）",
            "生成AI活用普及協会（生成AIパスポート）",
            "データサイエンティスト協会・統計検定・Pythonエンジニア育成推進協会",
            "情報処理推進機構（IPA）「2027年度以降の試験制度について」",
            "AWS・Microsoft・Google Cloudの認定資格の公式ページ",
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

        <section id="purpose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">目的別の選び方と選定の基準</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、次の4つの基準で候補を選びました。いずれも公式ページで確認できる項目です。難易度の印象や、年収への影響は基準に含めていません。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>公式の説明にある対象者と出題範囲が、目的に合っていること</li>
            <li>受験資格の制限と、必要な前提知識</li>
            <li>受験料と、資格を維持するための更新の要否</li>
            <li>2026年12月26日時点で受験できること、または開始予定が公表されていること</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>目的</th>
                  <th className={th}>候補</th>
                  <th className={th}>選んだ理由</th>
                  <th className={th}>ほかの選択肢・注意点</th>
                </tr>
              </thead>
              <tbody>
                {purposes.map((r) => (
                  <tr key={r.goal}>
                    <td className={td}>{r.goal}</td>
                    <td className={`${td} font-medium`}>{r.pick}</td>
                    <td className={td}>{r.reason}</td>
                    <td className={td}>{r.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各試験の公式ページの記載をもとに、当サイトが整理しました。目的の分け方と候補の選び方は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            JDLAは、自らの3つの検定・資格の違いも説明しています。AX Passportは「AIを業務や日常生活で使いこなす力」、G検定は「AIを理解する（知る）力」、E資格は「AIを実装する（作る）力」を証明するという区分です。G検定の内容は<Link href="/cert/g-kentei/" className={link}>G検定の解説ページ</Link>でもご説明しています。
          </p>
        </section>

        <section id="domestic" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国内団体のAI・データ系試験の比較表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国内の団体が実施する11試験の条件です。受験料は税込の金額にそろえました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験</th>
                  <th className={th}>受験料（一般・税込）</th>
                  <th className={th}>学生（税込）</th>
                  <th className={th}>形式・時間・問題数</th>
                  <th className={th}>受験資格</th>
                  <th className={th}>次回の日程</th>
                </tr>
              </thead>
              <tbody>
                {domestic.map((r) => (
                  <tr key={r.name}>
                    <td className={td}><span className="font-medium">{r.name}</span><br /><span className="text-xs text-slate-500">{r.org}</span></td>
                    <td className={td}>{r.fee}</td>
                    <td className={td}>{r.student}</td>
                    <td className={td}>{r.format}</td>
                    <td className={td}>{r.req}</td>
                    <td className={td}>{r.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：各主催団体と試験運営会社の公式ページ（2026年12月26日確認）。DS検定の公式の表示は税抜で、税込は消費税10％で当サイトが計算しました。データマネジメント試験の出題数と時間は、IPAの試験要綱Ver.2.1.0によります。受験料は、確認したIPAのページに記載がありませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            G検定には、再受験の割引があります。前回の受験日から2年以内であれば、オンライン試験の受験チケットを半額（一般6,600円）で購入できます。会場試験は割引の対象外です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            生成AIパスポートは、2027年2月の試験から新しいシラバスが適用されます。AIエージェントが独立した章になり、リスク予防・AI倫理・ガバナンスの内容も広がりました。2026年10月までの試験に対応した教材を使う場合は、出題範囲の違いをご確認ください。
          </p>
        </section>

        <section id="cloud" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AWS・Microsoft・Google CloudのAI認定の比較表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウド事業者の6つの認定は、いずれも日本語で受験できます。受験料は税別で、為替などにより変わる場合があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>認定</th>
                  <th className={th}>受験料（税別）</th>
                  <th className={th}>時間・問題数</th>
                  <th className={th}>公式が示す対象者・経験</th>
                  <th className={th}>有効期間</th>
                </tr>
              </thead>
              <tbody>
                {cloud.map((r) => (
                  <tr key={r.name}>
                    <td className={`${td} font-medium`}>{r.name}</td>
                    <td className={td}>{r.fee}</td>
                    <td className={td}>{r.format}</td>
                    <td className={td}>{r.target}</td>
                    <td className={td}>{r.valid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：AWS・Microsoft Learn・Google Cloudの公式ページ（2026年12月26日確認）。Microsoftの受験料は、試験ページで国を日本にした場合の表示です。AI-901の45分は、Microsoftが示す基礎レベルの試験の共通の時間です。試験ごとの問題数は記載がなく、多くの試験で40〜60問と説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            基礎レベルの3つの認定は、想定する受験者が異なります。AWSのAI PractitionerとGoogle CloudのGenerative AI Leaderは、コードを書かない職種も対象です。一方、MicrosoftのAI-901は、Pythonの構文とプログラミング手法の知識が必要と説明されています。出題の55〜60％も、Microsoft Foundryを使ったAIソリューションの実装です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            AWSのほかの認定を含めた比較は、<Link href="/knowledge/aws-certifications/" className={link}>AWS資格の一覧</Link>をご覧ください。
          </p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">廃止・新設・休止の状況（2026年12月26日時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI分野の試験は入れ替わりが多く、古い一覧には受験できない試験が残っている場合があります。公式ページで確認できた変更は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験</th>
                  <th className={th}>状況</th>
                  <th className={th}>受験を考えている方へ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>Microsoft AI-900、AI-102</td><td className={td}>2026年6月30日に廃止</td><td className={td}>基礎はAI-901、開発者向けはAI-103を確認します</td></tr>
                <tr><td className={td}>Microsoft DP-100（Azure Data Scientist Associate）</td><td className={td}>2026年6月1日に廃止</td><td className={td}>新たに取得することはできません</td></tr>
                <tr><td className={td}>JDLA Generative AI Test</td><td className={td}>再開の予定なし</td><td className={td}>JDLAは今後の受験先としてAX Passportを案内しています</td></tr>
                <tr><td className={td}>AX Passport</td><td className={td}>2027年2月24日に先行開催を開始する予定</td><td className={td}>申込は受付中です。日程は変更される場合があります</td></tr>
                <tr><td className={td}>AWS Machine Learning Engineer - Associate</td><td className={td}>新しい版（MLA-C02）のベータ試験を英語で実施中</td><td className={td}>日本語では現行のMLA-C01を受験できます。英語版ページには、受験できる最終日を2027年1月13日とする記載があります</td></tr>
                <tr><td className={td}>ITパスポート試験</td><td className={td}>2026年12月28日から休止。2027年1月19日に再開の予定</td><td className={td}>2027年4月以降は新制度の出題です。現行制度で受験する場合は、2027年3月までに受験します</td></tr>
                <tr><td className={td}>データマネジメント試験（国家試験）</td><td className={td}>2027年秋以降に開始の予定</td><td className={td}>ITパスポート試験の次の段階と位置づけられています</td></tr>
                <tr><td className={td}>高度情報技術データ・AI試験（国家試験）</td><td className={td}>2027年秋以降に開始の予定</td><td className={td}>現行の応用情報技術者試験と高度試験は、2026年度で終了します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Microsoft Learn、JDLA、AWS、IPAの公式ページ（2026年12月26日確認）。IPAの新試験は2026年12月22日の公表内容によるもので、実施日や申込方法は今後公表されます。高度情報技術データ・AI試験は、比較表の17試験には含めていません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ITパスポート試験は、2027年4月からの新制度で出題の分野が変わります。100問の内訳は、ビジネス系45問、テクノロジ系25問、セキュリティ・倫理系30問です。シラバス案には、生成AIの利活用、AIエージェント、大規模言語モデルの項目があります。
          </p>
        </section>

        <section id="cost" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有効期限と5年間の費用（当サイト試算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有効期限のある資格は、受験料だけでなく更新の費用も必要です。当サイトでは、1回で合格し、取得から5年間、資格を有効に保つ場合の費用を試算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験</th>
                  <th className={th}>最初の受験料</th>
                  <th className={th}>期限・更新</th>
                  <th className={th}>5年間の費用</th>
                </tr>
              </thead>
              <tbody>
                {costs.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.first}</td>
                    <td className={td}>{r.renew}</td>
                    <td className={`${td} font-medium`}>{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            各公式ページの受験料と更新方法（2026年12月26日確認）から当サイトが計算しました。受験料が5年間変わらない前提の目安で、教材や講座の費用は含みません。AWSとGoogle Cloudの更新は、50％割引で同じ試験を受ける方法で計算しています。Google Cloudには指定の学習で1年延長する方法もあります。AX Passport、データマネジメント試験、Python 3 エンジニア認定データ分析試験は、有効期限の記載を確認できなかったため表から除きました。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            受験による更新の回数が最も多いのは、Google CloudのProfessional Machine Learning Engineerです。有効期間が2年のため、5年間で2回の更新が必要です。2回とも50％割引を使える場合は、400米ドルになります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            G検定とE資格は、公式ページに更新制度の説明を確認できませんでした。JDLAは、合格した年が分かるように、資格証明に年号を付けていると案内しています。期限がない資格でも、取得から年数がたつと、試験範囲が現在の技術と合わなくなる可能性があります。
          </p>
        </section>

        <section id="pass" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公表されている合格率の推移</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            主催団体が合格率を定期的に公表している8試験の値です。受験者の経験や準備の状況が試験ごとに異なるため、合格率の高さだけで難易度は比較できません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験</th>
                  <th className={th}>直近の合格率</th>
                  <th className={th}>推移</th>
                </tr>
              </thead>
              <tbody>
                {passRates.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} font-medium`}>{r.latest}</td>
                    <td className={td}>{r.past}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：各主催団体の公表値（2026年12月26日確認）。G検定とE資格の年間の合格率は、各回の合格者数の合計を受験者数の合計で割った当サイトの計算です。クラウド3社の認定は、確認した試験ページに合格率の記載がありませんでした。Python 3 エンジニア認定データ分析試験は、協会が2024年3月に81.5％と公表しています。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">G検定はオンラインと会場で合格率に差があります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            JDLAが公表した2024〜2026年の全回の結果を、当サイトで実施方法別に集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年</th>
                  <th className={th}>オンラインの受験者</th>
                  <th className={th}>オンラインの合格率</th>
                  <th className={th}>会場の受験者</th>
                  <th className={th}>会場の合格率</th>
                </tr>
              </thead>
              <tbody>
                {gTrend.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={td}>{r.online}</td>
                    <td className={td}>{r.onlineRate}</td>
                    <td className={td}>{r.venue}</td>
                    <td className={td}>{r.venueRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JDLA「2026年 第6回 G検定」開催結果の表を当サイトで集計。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2026年の合格率は、オンラインが80.0％、会場が65.2％でした。会場試験は、試験時間が20分長いにもかかわらず、合格率は約15ポイント低くなっています。差の理由は公表されていません。受験者数の推移は<Link href="/knowledge/ai-engineer/" className={link}>AIエンジニアの解説ページ</Link>に掲載しています。
          </p>
        </section>

        <section id="time" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">1問あたりの解答時間と生成AIの出題割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公表されている試験時間を問題数で割り、1問に使える時間の目安を計算しました。時間の短い順に並べています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験</th>
                  <th className={th}>試験時間・問題数</th>
                  <th className={th}>1問あたりの時間</th>
                </tr>
              </thead>
              <tbody>
                {pace.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.cond}</td>
                    <td className={`${td} font-medium`}>{r.sec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">公式ページの試験時間と問題数から当サイトが計算しました。問題数が「程度」の試験は概算です。問題数が公表されていないMicrosoftの2試験と、開始前のデータマネジメント試験は除いています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            最も短いのはG検定のオンライン試験で、1問あたり約41秒です。知識を問う問題を短時間で解く練習が必要です。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">生成AIの出題割合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の試験ガイドに分野別の配分があり、生成AIの分野を区別できる3つの認定を比較しました。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>Google Cloud Generative AI Leader：4分野すべてが生成AIに関する内容です（30％・35％・20％・15％）。</li>
            <li>AWS AI Practitioner：採点対象の52％です。「生成AIの基礎」24％と「基盤モデルの応用」28％を合計しました。</li>
            <li>Microsoft AI-103：「生成AIとエージェントのソリューションの実装」が30〜35％です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            生成AIのスキルを仕事に生かす方法は、<Link href="/skill/generative-ai/" className={link}>生成AIスキルの転職ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代のエンジニアが選ぶ際の確認事項</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式情報から確認できるのは、試験の範囲と条件です。採用や年収への影響を示すデータは確認できませんでした。申し込む前に、次の点をご確認ください。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>応募先の求人票に、資格名や使用するクラウドの記載があるか</li>
            <li>資格が示すのは「使う・理解する力」と「実装する力」のどちらか</li>
            <li>試験の改定や廃止が予定されていないか</li>
            <li>勤務先に、受験料の補助や団体受験の制度があるか</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            AI以外の資格も含めて検討する場合は、<Link href="/cert/" className={link}>転職で活かせる資格の比較</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月26日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>JDLA「G検定とは」：https://www.jdla.org/certificate/general/</li>
            <li>JDLA「E資格とは」：https://www.jdla.org/certificate/engineer/</li>
            <li>JDLA「AX Passport」：https://www.jdla.org/certificate/axpassport/</li>
            <li>JDLA「よくある質問」：https://www.jdla.org/qa/ ／「G検定のよくある質問」：https://www.jdla.org/g-qa/</li>
            <li>JDLA「2026年 第6回 G検定」開催結果：https://www.jdla.org/news/20261124001/</li>
            <li>JDLA「2026年 第2回 E資格」結果発表：https://www.jdla.org/news/20260918001/</li>
            <li>JDLA「Generative AI Test」新着情報：https://www.jdla.org/news/generative-ai-test/</li>
            <li>GUGA「生成AIパスポート」：https://guga.or.jp/outline/ ／シラバス：https://guga.or.jp/assets/syllabus.pdf</li>
            <li>GUGA 2026年の試験結果：https://guga.or.jp/2026-03-16（2月）、https://guga.or.jp/2026-05-19-1100（4月）、https://guga.or.jp/2026-07-17-1100（6月）、https://guga.or.jp/2026-09-18-1100（8月）、https://guga.or.jp/2026-11-20-1100（10月）</li>
            <li>データサイエンティスト協会「DS検定とは」：https://www.datascientist.or.jp/dscertification/what/ ／過去の実施結果：https://www.datascientist.or.jp/dscertification/results/ ／合格の有効期間：https://www.datascientist.or.jp/faq/faq-645/</li>
            <li>統計検定「準1級〜4級・調査士系・DS系 試験要項」：https://www.toukei-kentei.jp/info/other_grades_apply/ ／過去の受験データ：https://www.toukei-kentei.jp/info/past_data ／よくあるご質問：https://www.toukei-kentei.jp/faq</li>
            <li>統計検定 DS基礎：https://www.toukei-kentei.jp/grade/ds_basic_analytics/ ／DS発展：https://www.toukei-kentei.jp/grade/ds_advanced/ ／DSエキスパート：https://www.toukei-kentei.jp/grade/ds_expert/</li>
            <li>Pythonエンジニア育成推進協会「データ分析試験」：https://pythonic-exam.com/exam/analyist ／合格率の公表（2024年3月14日）：https://pythonic-exam.com/archives/7533</li>
            <li>オデッセイ コミュニケーションズ「Python 3 エンジニア認定データ分析試験」：https://cbt.odyssey-com.co.jp/pythonic-exam/python3cda.html</li>
            <li>IPA「2027年度以降の試験制度について」：https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html</li>
            <li>IPA「試験要綱 Ver.2.1.0」：https://www.ipa.go.jp/shiken/syllabus/dbu78f00000061ay-att/shiken_youkou_ver2_1_0.pdf</li>
            <li>IPA「ITパスポート試験 シラバス案 Ver.2.0.2」：https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005zu1-att/syllabus_ip_ver2_0_2.pdf</li>
            <li>IPA「2027年1月以降の実施予定について」：https://www.ipa.go.jp/shiken/2026/cbt-202701-yotei.html</li>
            <li>IPA「統計情報（ITパスポート試験）」：https://www.ipa.go.jp/shiken/reports/toukei_ip.html ／よくある質問：https://www.ipa.go.jp/shiken/faq.html</li>
            <li>ITパスポート試験「受験申込手順」：https://www3.jitec.ipa.go.jp/JitesCbt/html/examination/apply.html</li>
            <li>AWS「AI Practitioner」：https://aws.amazon.com/jp/certification/certified-ai-practitioner/ ／試験ガイド：https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html</li>
            <li>AWS「Machine Learning Engineer - Associate」：https://aws.amazon.com/jp/certification/certified-machine-learning-engineer-associate/（英語版：https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/）</li>
            <li>AWS「試験の料金」：https://aws.amazon.com/jp/certification/policies/before-testing/ ／再認定：https://aws.amazon.com/jp/certification/recertification/</li>
            <li>Microsoft Learn「AI-901」：https://learn.microsoft.com/ja-jp/credentials/certifications/exams/ai-901/ ／「AI-103」：https://learn.microsoft.com/ja-jp/credentials/certifications/azure-ai-apps-and-agents-developer-associate/ ／AI-103の学習ガイド：https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103</li>
            <li>Microsoft Learn「廃止された試験」：https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams ／試験時間：https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience ／更新：https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification</li>
            <li>Google Cloud「Generative AI Leader」：https://cloud.google.com/learn/certification/generative-ai-leader?hl=ja ／試験ガイド：https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_japanese.pdf</li>
            <li>Google Cloud「Professional Machine Learning Engineer」：https://cloud.google.com/learn/certification/machine-learning-engineer?hl=ja ／更新オプション：https://support.google.com/cloud-certification/answer/9907853?hl=ja</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "G検定の試験概要と活かし方", href: "/cert/g-kentei/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "AWS資格の一覧", href: "/knowledge/aws-certifications/" },
              { name: "ITパスポートの解説", href: "/cert/it-passport/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "生成AIスキルの転職ガイド", href: "/skill/generative-ai/" },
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
