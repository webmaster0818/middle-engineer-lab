import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ITIL ファンデーションの受験料と難易度｜会場・オンラインの料金比較と2027年1月の価格改定【2026年12月】";
const DESCRIPTION =
  "ITIL ファンデーションの受験料は、会場受験が79,500円（Version 5は83,400円）、オンラインの自習用バンドルが78,677円です（税込）。国内代理店のバウチャー価格、2027年1月の価格改定、難易度と合格に必要な正答数も比較しています。";
const URL = "/knowledge/itil-foundation/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "spec", label: "ITIL Foundation の試験仕様（公式）" },
  { id: "version", label: "ITIL Version 5 と ITIL 4 Foundation の扱い" },
  { id: "fee", label: "日本での受験料の比較（会場・オンライン・代理店）" },
  { id: "compare", label: "ITサービスマネージャ試験・応用情報との比較（当サイト作成）" },
  { id: "pass-line", label: "合格に必要な正答数（当サイト算出）" },
  { id: "passrate", label: "合格率について" },
  { id: "prepare", label: "準備の進め方" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const specRows = [
  { item: "出題数", v5: "40問", v4: "40問", bridge: "20問" },
  { item: "出題形式", v5: "多肢選択式", v4: "多肢選択式", bridge: "多肢選択式" },
  { item: "試験時間", v5: "60分", v4: "60分", bridge: "30分" },
  { item: "持ち込み", v5: "不可（クローズドブック）", v4: "不可（クローズドブック）", bridge: "不可（クローズドブック）" },
  { item: "合格基準", v5: "65％以上", v4: "65％以上", bridge: "65％以上" },
  { item: "受験の前提条件", v5: "製品ページに記載なし", v4: "製品ページに記載なし", bridge: "ITIL 4 の認定（Cloud・Sustainability の2科目を除く）" },
  { item: "試験の言語数", v5: "9言語（日本語を含む）", v4: "12言語（日本語を含む）", bridge: "9言語（日本語を含む）" },
  { item: "日本向けの価格（自習用バンドル・税込）", v5: "78,677円", v4: "78,677円", bridge: "27,990円" },
];

const feeRows = [
  { from: "プロメトリック（直接申込）", how: "試験会場", v4: "79,500円", v5: "83,400円", kit: "なし（代理店の販売ページの記載による）" },
  { from: "PeopleCert（直接申込）", how: "オンライン（自宅など）", v4: "78,677円", v5: "78,677円", kit: "公式eBook、Learning Resource Kit" },
  { from: "IT&ストラテジーコンサルティング", how: "試験会場", v4: "55,660円", v5: "58,410円", kit: "公式書籍の電子版" },
  { from: "IT&ストラテジーコンサルティング", how: "オンライン（自宅など）", v4: "64,240円", v5: "64,240円", kit: "公式書籍の電子版、公式トレーニング教材" },
  { from: "田町テストセンター", how: "試験会場", v4: "54,230円", v5: "56,430円", kit: "公式電子書籍" },
  { from: "田町テストセンター", how: "オンライン（自宅など）", v4: "56,430円", v5: "56,430円", kit: "公式電子書籍" },
];

const compareRows = [
  {
    item: "実施団体",
    itil: "PeopleCert（民間・国際資格）",
    sm: "IPA（国家試験）",
    ap: "IPA（国家試験）",
  },
  {
    item: "試験時間の合計",
    itil: "60分",
    sm: "300分（科目A-1 50分・A-2 40分・B-1 90分・B-2 120分）",
    ap: "300分（科目A 150分・科目B 150分）",
  },
  {
    item: "出題形式",
    itil: "多肢選択式 40問",
    sm: "四肢択一 30問＋25問、記述式（3問中2問）、論述式（2問中1問）",
    ap: "四肢択一 80問、記述式（11問中5問）",
  },
  {
    item: "合格基準",
    itil: "65％以上",
    sm: "科目A-1・A-2・B-1 が各60点以上（100点満点）、科目B-2 が評価ランクA",
    ap: "科目A・科目B が各60点以上（100点満点）",
  },
  {
    item: "記述・論述",
    itil: "なし",
    sm: "あり（記述式・論述式）",
    ap: "あり（記述式）",
  },
  {
    item: "受験料（税込）",
    itil: "オンライン 78,677円（公式eBook等のバンドル）／会場 83,400円",
    sm: "7,500円",
    ap: "7,500円",
  },
  {
    item: "受験方法",
    itil: "Web Based Exam（自宅等でウェブカメラ監視のもと受験）、プロメトリックの試験会場、または認定研修機関経由",
    sm: "CBT方式（全国の試験会場）。2026年度は前期のみ",
    ap: "CBT方式（全国の試験会場）。2026年度は前期・後期",
  },
  {
    item: "資格の更新",
    itil: "3年ごとに更新（CPD 60ポイント、または同じ製品群の別の試験に合格）",
    sm: "試験区分ページ・試験要綱に更新の記載なし",
    ap: "試験区分ページ・試験要綱に更新の記載なし",
  },
  {
    item: "合格率",
    itil: "公表されていない（当サイトの確認範囲）",
    sm: "14.7％（令和7年度春期、当サイト算出）",
    ap: "23.4％（令和7年度の春期・秋期合計、当サイト算出）",
  },
];

const smTrend = [
  { year: "令和3年度春期", applied: "3,060", examinees: "2,018", passed: "303", rate: "15.0" },
  { year: "令和4年度春期", applied: "2,851", examinees: "1,954", passed: "289", rate: "14.8" },
  { year: "令和5年度春期", applied: "2,886", examinees: "1,936", passed: "294", rate: "15.2" },
  { year: "令和6年度春期", applied: "2,879", examinees: "2,000", passed: "300", rate: "15.0" },
  { year: "令和7年度春期", applied: "2,898", examinees: "2,002", passed: "295", rate: "14.7" },
];

const faqs = [
  {
    q: "ITIL ファンデーションの受験料はいくらですか？",
    a: "プロメトリックの試験会場で受験する場合は、ITIL 4 が79,500円、Version 5 が83,400円です。PeopleCertから直接申し込むオンライン受験は、公式eBookなどを含む自習用バンドルで78,677円です（いずれも税込、2026年12月16日確認）。国内の代理店では、公式書籍の電子版が付いた受験バウチャーが5万円台から6万円台で販売されています。",
  },
  {
    q: "ITIL の受験料は値上げされますか？",
    a: "PeopleCertの認定パートナーであるIT&ストラテジーコンサルティングは、PeopleCertの認定試験の価格が2027年1月から5％前後引き上げられると告知しています。同社の販売分は、2026年12月30日までの入金に現行価格、12月31日以降の入金に新価格が適用されます。プロメトリックの受験料の改定は、2026年12月16日時点で同社の試験ページに記載がありませんでした。",
  },
  {
    q: "ITIL ファンデーションの難易度はどのくらいですか？",
    a: "PeopleCertの公式ページ（2026年12月3日確認）では、ITIL 4 Foundation と ITIL Foundation (Version 5) はいずれも40問・多肢選択式・60分・持ち込み不可で、65％以上の得点で合格です。当サイトの算出では、40問中26問の正答が合格ラインです。記述式や論述式はなく、試験時間の合計はIPAのITサービスマネージャ試験（300分）の5分の1です。試験の形式から見ると、国家試験の高度試験より負担の小さい試験といえますが、合格率は公表されていないため、合格のしやすさを数値で比べることはできません。",
  },
  {
    q: "ITIL Foundation の合格率は何％ですか？",
    a: "当サイトが確認したPeopleCertの公式ページ（ITIL 4 Foundation と ITIL Foundation (Version 5) の試験ページ、ITIL FAQ）には、合格率の記載はありませんでした（2026年12月3日確認）。当サイトでは、公式の数値がない合格率は推測で掲載しません。比較の参考として、IPAのITサービスマネージャ試験の合格率は令和7年度春期で14.7％でした（IPA「推移表」から当サイト算出）。",
  },
  {
    q: "日本語で受験できますか？",
    a: "できます。PeopleCertの製品ページでは、ITIL 4 Foundation の試験は日本語を含む12言語、ITIL Foundation (Version 5) の試験は日本語を含む9言語で提供されています。公式eBook と Learning Resource Kit も日本語版を選択できます（2026年12月3日確認）。なお、ITIL 4 Foundation のeLearning は英語のみの選択肢でした。",
  },
  {
    q: "今から受けるなら ITIL 4 と Version 5 のどちらがよいですか？",
    a: "PeopleCertの ITIL FAQ では、ITIL 4 の全モジュールを2027年12月31日に終了する計画が示されています（ITIL 4 の受験バウチャーの有効期限は今後発表とされています）。一方、ITIL 4 Foundation の資格は Version 5 の上位資格の前提条件として引き続き認められるとされています。当サイトでは、これから新たに受験する場合は終了予定のない ITIL Foundation (Version 5) を基本とし、勤務先や研修で ITIL 4 を指定されている場合はそれに合わせることをおすすめしています。",
  },
  {
    q: "ITIL Foundation とITサービスマネージャ試験は、どちらを先に受けるべきですか？",
    a: "目的によって異なります。ITIL Foundation はITサービスマネジメントの用語と考え方を確認する入門の試験で、60分の選択式です。ITサービスマネージャ試験は、運用の実務経験をもとに記述・論述で答える高度試験で、合格率は15％前後で推移しています（令和3〜7年度春期、当サイト算出）。当サイトでは、用語の整理を先に済ませたい方は ITIL Foundation から、運用の管理職として国家資格で経験を示したい方は応用情報技術者試験を経てITサービスマネージャ試験に進む順序を目安としてご案内しています。",
  },
];

export default function ItilFoundationPage() {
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
          { name: "ITIL ファンデーションの受験料と難易度" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ITIL ファンデーションの受験料と難易度｜会場・オンラインの料金比較と合格に必要な正答数
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月3日（受験料は12月16日）</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ITIL ファンデーションの受験料と難易度</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>受験料（税込）は、試験会場で受ける場合が ITIL 4 で79,500円、Version 5 で83,400円、PeopleCertに直接申し込むオンライン受験が78,677円（公式eBook等を含む）です。国内代理店のバウチャーでは54,230円からの販売例があります。2027年1月から5％前後の価格改定が代理店により告知されています。</strong>（2026年12月16日確認）
            </p>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ITIL Foundation は、40問の多肢選択式を60分で解き、65％以上（40問中26問以上、当サイト算出）の得点で合格となる試験です。記述式・論述式はなく、日本語で受験できます。試験時間の合計はIPAのITサービスマネージャ試験（300分）の5分の1で、形式の面では高度試験より負担の小さい入門の試験です。ただし、公式は合格率を公表していません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・試験仕様は ITIL 4 Foundation と ITIL Foundation (Version 5) で同じです（PeopleCert公式、2026年12月3日確認）</li>
              <li>・PeopleCertは ITIL 4 の全モジュールを2027年12月31日に終了する計画を示しています。ITIL 4 Foundation の資格は Version 5 の上位資格の前提条件として引き続き認められます</li>
              <li>・オンラインの自習用バンドル（78,677円）は、IPAの試験の受験料（7,500円）の約10.5倍です（当サイト算出）</li>
              <li>・比較対象のITサービスマネージャ試験の合格率は、令和3〜7年度春期の5回で14.7〜15.2％でした（IPA「推移表」から当サイト算出）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          ITIL（アイティル）は、ITサービスマネジメントのベストプラクティスをまとめたフレームワークで、ITIL Foundation はその入門資格です。本記事では、認定団体であるPeopleCertの公式ページに掲載された試験仕様と日本向けの価格、ITIL FAQ に示された旧版試験の扱いを確認し、IPAのITサービスマネージャ試験・応用情報技術者試験と同じ項目で比較しました。合格に必要な正答数と、IPAの試験の合格率は、公式資料の値から当サイトで算出したものです。
        </p>

        <DataNote
          surveyedAt="2026年12月3日（受験料は12月16日）"
          sources={[
            "PeopleCert「ITIL 4 Foundation」「ITIL Foundation (Version 5)」「ITIL Foundation Bridge (Version 5)」製品ページ",
            "プロメトリック「PeopleCert／ITIL(R) ファンデーション試験」",
            "IT&ストラテジーコンサルティング・田町テストセンターのバウチャー販売ページ（代理店の価格）",
            "PeopleCert「ITIL FAQ」「New ITIL Explained for Certified Professionals」",
            "IPA「ITサービスマネージャ試験」「応用情報技術者試験」「試験要綱 Ver.5.6」",
            "IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」",
            "IPA 統計情報「推移表」（令和7年度）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITIL Foundation の試験仕様（公式）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月3日時点で、PeopleCertは Foundation レベルの試験として、ITIL 4 Foundation、ITIL Foundation (Version 5)、ITIL 4 の資格保有者向けの ITIL Foundation Bridge (Version 5) の3つを販売しています。各製品ページの「Exam」欄に記載された仕様を、当サイトで同じ項目に並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>ITIL Foundation (Version 5)</th>
                  <th className={th}>ITIL 4 Foundation</th>
                  <th className={th}>ITIL Foundation Bridge (Version 5)</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.v5}</td>
                    <td className={td}>{r.v4}</td>
                    <td className={td}>{r.bridge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：PeopleCert の各製品ページ（2026年12月3日確認、所在地「日本」で表示）。合格基準の原文は「Minimum required score to pass: 65%」です。価格は「Exam bundle（Self-study option）」の税込表示で、受験バウチャー・公式eBook・Learning Resource Kit を含みます。受験の前提条件は、Bridge のページにのみ「Certification Requirements」の記載がありました。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ITIL 4 Foundation と ITIL Foundation (Version 5) は、出題数・時間・合格基準が同じです。違いは出題される内容（ITIL 4 か Version 5 か）と、試験を受けられる言語の数です。PeopleCertの ITIL FAQ では、ITIL Foundation (Version 5) は研修の受講が必須ではなく、自習で受験できると説明されています。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITIL Version 5 と ITIL 4 Foundation の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PeopleCertは、ITIL の新版として ITIL (Version 5) を公開しています。ITIL FAQ では、Version 5 の主な特徴として、組織全体にわたる統合的な指針、AIを前提とした複雑な環境への対応、製品とサービスの統合的な管理、デジタル体験の重視、ITIL 4 以前の考え方（バリューシステムや従うべき原則）の継承が挙げられています。34の管理プラクティスは「製品・サービス管理のプラクティス」と「一般的管理のプラクティス」の2つに整理されたとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            旧版の試験と資格の扱いについて、ITIL FAQ（2026年12月3日確認）には次のように記載されています。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>ITIL 4 の全モジュールは、2027年12月31日に終了する計画です（原文は「The current plan」）。ITIL 4 の受験バウチャーの有効期限は今後発表するとされています。</li>
            <li>ITIL 4 Foundation の資格を持つ人は、Version 5 の上位モジュールに進むために新しい Foundation を受け直す必要はありません。ITIL 4 の資格は、Version 5 のすべての上位資格の前提条件として認められます。</li>
            <li>ITIL Foundation Bridge (Version 5) は、上位資格に進まずに Foundation の資格を新版に更新したい人向けの任意の経路で、合格すると ITIL Foundation (Version 5) の資格が得られます。Bridge も2027年12月31日に終了する予定です。</li>
            <li>Version 5 の資格は3年ごとの更新制です。ITIL 4 の資格も、Version 5 のいずれかの試験に合格すると更新されます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            PeopleCertの「New ITIL Explained for Certified Professionals」では、Version 5 は段階的に公開されており、その間は ITIL 4 も引き続き受験できると説明されています。終了の時期は「計画」として示されているため、受験の前にPeopleCertの最新の案内をご確認ください。
          </p>
        </section>

        <section id="fee" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本での受験料の比較（会場・オンライン・代理店）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ試験でも、申込先によって受験料と付属する教材が異なります。公式の申込先2つと、国内でバウチャー（受験チケット）を販売する代理店2社の価格を、2026年12月16日に確認して並べました（すべて税込）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>申込先</th>
                  <th className={th}>受験方法</th>
                  <th className={th}>ITIL 4</th>
                  <th className={th}>Version 5</th>
                  <th className={th}>付属する教材</th>
                </tr>
              </thead>
              <tbody>
                {feeRows.map((r) => (
                  <tr key={r.from + r.how}>
                    <td className={td}>{r.from}</td>
                    <td className={td}>{r.how}</td>
                    <td className={tdr}>{r.v4}</td>
                    <td className={tdr}>{r.v5}</td>
                    <td className={td}>{r.kit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            出典：<a href="https://www.prometric-jp.com/examinee/test_list/archives/9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">プロメトリック</a>、PeopleCert 製品ページ、<a href="https://itstrategy.jp/p-voucher" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IT&amp;ストラテジーコンサルティング（会場用）</a>・<a href="https://itstrategy.jp/onlineexam/fee" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">同（オンライン用）</a>、<a href="https://mkc.ne.jp/buying-tickets/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">田町テストセンター</a>。代理店は当サイトが価格を確認できた2社で、国内のすべての販売元を網羅したものではありません。PeopleCertの ITIL 4 の価格は12月3日の確認です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会場受験をプロメトリックに直接申し込む場合と、代理店で最も安かったバウチャーとの差額は、ITIL 4 で25,270円、Version 5 で26,970円でした（当サイト算出）。代理店2社とも、バウチャーの発行・納品後は返金やキャンセルができないと案内しており、有効期限もあります（IT&amp;ストラテジーコンサルティングは発行日から1年間、田町テストセンターは納品後6か月以上を保証と記載）。受験日の見通しが立ってから購入することをおすすめします。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">2027年1月の価格改定</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            PeopleCertの認定パートナーであるIT&amp;ストラテジーコンサルティングは、PeopleCertの認定試験の価格が世界的な物価上昇を反映して2027年1月から5％前後引き上げられると<a href="https://itstrategy.jp/archives/41596" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">告知しています</a>（2026年12月13日更新）。同社のバウチャーは、2026年12月30日までの入金が現行価格、12月31日以降の入金が新価格です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>同社のバウチャー（税込）</th>
                  <th className={th}>12月30日までの入金</th>
                  <th className={th}>12月31日以降の入金</th>
                  <th className={th}>差額</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>会場用 ITIL 4</td><td className={tdr}>55,660円</td><td className={tdr}>58,520円</td><td className={tdr}>2,860円</td></tr>
                <tr><td className={td}>会場用 Version 5</td><td className={tdr}>58,410円</td><td className={tdr}>61,380円</td><td className={tdr}>2,970円</td></tr>
                <tr><td className={td}>オンライン用（ITIL 4・Version 5 共通）</td><td className={tdr}>64,240円</td><td className={tdr}>67,540円</td><td className={tdr}>3,300円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            出典：IT&amp;ストラテジーコンサルティングの告知・販売ページ（2026年12月16日確認）。差額は当サイトの計算です。PeopleCertとプロメトリックの改定後の価格は、当サイトが確認したページには記載がありませんでした。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">試験会場（プロメトリック）で受験する場合</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>日本語の Version 5 の試験も会場で予約できます（試験番号は ITIL 4 が PC0-003J、Version 5 が PC0-005J）。</li>
            <li>試験時間は、秘密保持契約の確認・操作説明・アンケートの15分を含めて75分です。</li>
            <li>予約は試験日の60日前から3営業日前まで（土日の試験は4営業日前まで）です。祝日・年末年始休業を除いて通年で実施されています。</li>
            <li>試験日の29日前からの変更・キャンセルには1,188円（税込）の手数料がかかります。</li>
            <li>支払方法は、クレジットカード、コンビニエンスストア、Pay-easy、受験チケット（バウチャー）です。</li>
          </ul>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">PeopleCertに直接申し込む場合（オンライン受験）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            PeopleCertの製品ページを所在地「日本」で表示したところ、ITIL Foundation (Version 5) と ITIL 4 Foundation の購入の選択肢は次の3つでした（いずれも税込、2026年12月3日確認。Version 5 は12月16日に再確認し、変更はありませんでした）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>購入の選択肢</th>
                  <th className={th}>含まれるもの</th>
                  <th className={th}>価格（税込）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>Exam bundle（自習用）</td><td className={td}>受験バウチャー、公式eBook、Learning Resource Kit</td><td className={tdr}>78,677円</td></tr>
                <tr><td className={td}>eLearning</td><td className={td}>上記＋インタラクティブeLearning、自動採点のサンプル問題</td><td className={tdr}>157,766円</td></tr>
                <tr><td className={td}>eLearning +</td><td className={td}>上記＋再受験1回無料、公式模擬試験</td><td className={tdr}>189,366円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：PeopleCert「ITIL Foundation (Version 5)」「ITIL 4 Foundation」製品ページ（2026年12月3日確認）。両ページとも同じ価格でした。同ページには「最終的な価格はアカウント登録時の国によって決まる」との注記があります。受験バウチャー単体の価格は、同ページには表示されていませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            自習用バンドルの78,677円は、IPAの情報処理技術者試験の受験料7,500円（消費税込み）の約10.5倍です（当サイト算出）。ITIL の価格には公式教材が含まれる点に留意が必要です。教室での研修を希望する場合は、PeopleCertの認定研修機関（ATO）を通じて受講・受験する方法もあります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            PeopleCertの試験は「Web Based Exam」として、自宅などから受験できます。PeopleCertの受験ガイドラインでは、ウェブカメラ（360度回転させて部屋を映せるもの）、4Mbps以上の回線、Edge・Chrome・Opera のいずれかのブラウザが必要で、部屋には一人でいること、出入口が1か所でカメラに映ることなどが条件とされています。日程の変更は試験開始の48時間前までは無料で、48時間前から4時間前までは6,815円、それ以降は13,635円の手数料がかかると記載されています（国・通貨によって異なり、税が別途かかる場合があります）。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITサービスマネージャ試験・応用情報との比較（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITサービスマネジメントの知識を示す資格として、国内ではIPAのITサービスマネージャ試験（SM）がよく比較されます。また、SMの科目A-1試験は、応用情報技術者試験（AP）の合格などで免除を申請できます。3つの試験を同じ項目で並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>ITIL Foundation (Version 5)</th>
                  <th className={th}>ITサービスマネージャ試験</th>
                  <th className={th}>応用情報技術者試験</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.itil}</td>
                    <td className={td}>{r.sm}</td>
                    <td className={td}>{r.ap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：PeopleCert 製品ページ・ITIL FAQ・Web Based Exam Driver Guidelines、IPA「ITサービスマネージャ試験」「応用情報技術者試験」の試験区分ページ、IPA「試験要綱 Ver.5.6」（2026年10月の試験から適用）、IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」、IPA「推移表」（いずれも2026年12月3日確認）。表は当サイトが作成しました。IPAの試験は、試験結果に問題の難易差が認められた場合に基準点を変更することがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            比較すると、ITIL Foundation は試験時間・出題形式の両面で、IPAの2つの試験より範囲の絞られた試験です。SMとAPは記述式（SMは論述式も）を含み、試験時間の合計はいずれも300分です。SMの科目B-2（論述式）は、評価ランクAが合格の条件で、点数ではなく内容の充足度・具体性・論理の一貫性などで評価されます（試験要綱）。IPAは、現行の試験制度を2026年度の実施で終了し、2027年度から新しい試験制度に移行する予定を公表しています。
          </p>
        </section>

        <section id="pass-line" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">合格に必要な正答数（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の合格基準と配点から、選択式の科目で何問正解すれば基準に届くかを当サイトで算出しました。1問あたりの時間は、試験時間を出題数で割った目安です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験・科目</th>
                  <th className={th}>公式の合格基準・配点</th>
                  <th className={th}>合格に必要な正答数</th>
                  <th className={th}>1問あたりの時間</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>ITIL Foundation（40問・60分）</td><td className={td}>65％以上</td><td className={td}>26問（40問×0.65＝26）</td><td className={td}>1.5分</td></tr>
                <tr><td className={td}>SM 科目A-1（30問・50分）</td><td className={td}>60点以上、1問3.4点（上限100点）</td><td className={td}>18問（17問では57.8点、18問で61.2点）</td><td className={td}>約1.7分</td></tr>
                <tr><td className={td}>SM 科目A-2（25問・40分）</td><td className={td}>60点以上、1問4点</td><td className={td}>15問</td><td className={td}>1.6分</td></tr>
                <tr><td className={td}>AP 科目A（80問・150分）</td><td className={td}>60点以上、1問1.25点</td><td className={td}>48問</td><td className={td}>約1.9分</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：PeopleCert 製品ページ（ITIL）、IPA「試験要綱 Ver.5.6」の「各試験区分の配点及び基準点」「各試験区分の問題別配点割合」をもとに当サイトが算出（2026年12月3日）。ITIL の配点が1問ずつ均等であることは製品ページに明記されていないため、全問同じ配点と仮定した値です。SMの科目B-1（記述式）・B-2（論述式）とAPの科目B（記述式）は部分点があるため、正答数では算出していません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ITIL Foundation は、14問まで誤答しても合格基準に届く計算です。IPAの試験は、科目A（科目A-1・A-2）が基準点に達しないと科目Bは採点されない「多段階選抜方式」で、SMはさらに科目B-1が基準点に達しないと科目B-2が採点されません（試験要綱）。選択式だけで合否が決まる ITIL Foundation と、選択式・記述式・論述式のすべてで基準を満たす必要があるSMとでは、合格までに求められる準備の幅が大きく異なります。
          </p>
        </section>

        <section id="passrate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">合格率について</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが確認したPeopleCertの公式ページ（ITIL 4 Foundation と ITIL Foundation (Version 5) の製品ページ、ITIL FAQ）には、ITIL Foundation の合格率は掲載されていませんでした（2026年12月3日確認）。公式の数値がないため、当サイトでは ITIL Foundation の合格率を掲載しません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較の参考として、IPAが公表している「推移表」から、ITサービスマネージャ試験（春期に実施）の直近5回の合格率を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>実施回</th>
                  <th className={tdr}>応募者数</th>
                  <th className={tdr}>受験者数</th>
                  <th className={tdr}>合格者数</th>
                  <th className={tdr}>合格率</th>
                </tr>
              </thead>
              <tbody>
                {smTrend.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={tdr}>{r.applied}人</td>
                    <td className={tdr}>{r.examinees}人</td>
                    <td className={tdr}>{r.passed}人</td>
                    <td className={tdr}>{r.rate}％</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-medium">
                  <td className={td}>5回の合計</td>
                  <td className={tdr}>14,574人</td>
                  <td className={tdr}>9,910人</td>
                  <td className={tdr}>1,481人</td>
                  <td className={tdr}>14.9％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA 統計情報「推移表」（01_suiihyo_r07.xlsx、春期 全国、2026年12月3日取得）。合格率は合格者数÷受験者数で当サイトが算出し、小数第2位を四捨五入しました（各回の値は推移表の掲載値と一致しています）。5回の合計は当サイトの集計です。推移表には令和2年度春期の受験者数・合格者数の掲載がないため、令和3年度春期以降の5回としました。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            SMの合格率は、5回とも14.7〜15.2％の範囲でした。令和7年度春期は、応募者2,898人のうち受験したのは2,002人（受験率69.1％）で、合格者は295人です。同じ推移表で、応用情報技術者試験の令和7年度（春期・秋期合計）は受験者82,668人・合格者19,319人で、合格率は23.4％でした（春期22.1％・秋期24.5％、当サイト算出）。
          </p>
        </section>

        <section id="prepare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">準備の進め方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式資料で確認できた試験の仕組みをもとに、当サイトでは次の順序で準備を進めることをおすすめしています。必要な学習時間は経験によって異なり、公式の目安は公表されていないため、本記事では時間数は示しません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>内容</th>
                  <th className={th}>根拠となる公式情報</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>1. 受験する版を決める</td><td className={td}>新たに受験する場合は Version 5、勤務先の指定があれば ITIL 4。ITIL 4 保有者で新版に更新したい場合は Bridge</td><td className={td}>ITIL FAQ（ITIL 4 は2027年12月31日終了の計画）</td></tr>
                <tr><td className={td}>2. 公式教材で範囲を確認する</td><td className={td}>公式eBook と Learning Resource Kit（日本語版あり）で、用語と概念を確認します</td><td className={td}>製品ページ（自習用バンドルに含まれる）</td></tr>
                <tr><td className={td}>3. 時間配分を練習する</td><td className={td}>1問あたり1.5分の配分で40問を解く練習をします</td><td className={td}>40問・60分・持ち込み不可</td></tr>
                <tr><td className={td}>4. 受験環境を確認する</td><td className={td}>自宅で受験する場合は、ウェブカメラ・回線・部屋の条件を試験の72時間前までに確認します</td><td className={td}>Web Based Exam Driver Guidelines</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。各段階の根拠は出典一覧のPeopleCert公式ページによります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Version 5 の製品ページでは、出題内容として、デジタル製品・サービス管理の概念、価値の共創、4つの側面（組織と人材、バリューストリームとプロセス、情報と技術、パートナーとサプライヤ）、ITIL バリューシステム、従うべき原則、製品・サービスのライフサイクル、管理プラクティス、継続的改善、バリューストリームのマッピングと管理が挙げられています。運用・保守の実務経験がある方は、日頃の業務で使っている用語と ITIL の定義の違いを意識して確認すると、選択肢の判断がしやすくなります。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>国家試験で運用マネジメントの力を示す：<Link href="/cert/it-service-manager/" className="text-blue-600 hover:underline">ITサービスマネージャ試験の解説</Link></li>
            <li>SMの科目A-1免除にもつながる試験：<Link href="/cert/applied-info/" className="text-blue-600 hover:underline">応用情報技術者試験の解説</Link></li>
            <li>運用・基盤の仕事と転職市場：<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事と転職</Link></li>
            <li>ITILそのものの定義と版の変遷：<Link href="/knowledge/itil/" className="text-blue-600 hover:underline">ITILとは（v3〜ITIL 4〜Version 5・ISO/IEC 20000との違い）</Link></li>
            <li>ほかの資格との比較：<Link href="/cert/" className="text-blue-600 hover:underline">IT資格一覧</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日、受験料は12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>プロメトリック「PeopleCert／ITIL(R) ファンデーション試験」：<a href="https://www.prometric-jp.com/examinee/test_list/archives/9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.prometric-jp.com/examinee/test_list/archives/9</a></li>
            <li>IT&amp;ストラテジーコンサルティング「ITIL,PRINCE2試験価格改定について」：<a href="https://itstrategy.jp/archives/41596" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://itstrategy.jp/archives/41596</a></li>
            <li>PeopleCert「ITIL Foundation (Version 5)」：<a href="https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154</a></li>
            <li>PeopleCert「ITIL 4 Foundation」：<a href="https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565</a></li>
            <li>PeopleCert「ITIL Foundation Bridge (Version 5)」：<a href="https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-foundation-bridge-version-5-4158" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-foundation-bridge-version-5-4158</a></li>
            <li>PeopleCert「ITIL FAQ」：<a href="https://www.peoplecert.org/help-and-support/faq-itil" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/help-and-support/faq-itil</a></li>
            <li>PeopleCert「New ITIL Explained for Certified Professionals」：<a href="https://www.peoplecert.org/news-and-announcements/itil-version-5-explained" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/news-and-announcements/itil-version-5-explained</a></li>
            <li>PeopleCert「Web Based Exam Driver Guidelines」：<a href="https://www.peoplecert.org/ways-to-get-certified/web-based-exam-driver-guidelines" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/ways-to-get-certified/web-based-exam-driver-guidelines</a></li>
            <li>IPA「ITサービスマネージャ試験」：<a href="https://www.ipa.go.jp/shiken/kubun/sm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/sm.html</a></li>
            <li>IPA「応用情報技術者試験」：<a href="https://www.ipa.go.jp/shiken/kubun/ap.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/ap.html</a></li>
            <li>IPA「試験要綱 Ver.5.6」：<a href="https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf</a></li>
            <li>IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」：<a href="https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html</a></li>
            <li>IPA「試験制度の見直しについて」：<a href="https://www.ipa.go.jp/shiken/minaoshi/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/minaoshi/index.html</a></li>
            <li>IPA 統計情報（推移表）：<a href="https://www.ipa.go.jp/shiken/reports/toukei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/toukei.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ITサービスマネージャ試験の解説", href: "/cert/it-service-manager/" },
              { name: "応用情報技術者試験の解説", href: "/cert/applied-info/" },
              { name: "インフラエンジニアの仕事と転職", href: "/knowledge/infra-engineer/" },
              { name: "IT資格一覧", href: "/cert/" },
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
