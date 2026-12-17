import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/company/smarthr/" },
  title: "SmartHRのエンジニア年収｜公式求人26件の想定年収と転職難易度【2026年】",
  description:
    "SmartHRのエンジニア年収を、公式の募集要項26件（2026年12月17日確認）で集計しました。Webアプリケーションエンジニアは700万〜1,500万円、AI開発部は900万〜1,600万円です。固定残業45時間の扱い、選考フロー、残業時間も掲載しています。",
};

const toc = [
  { id: "conclusion", label: "転職難易度と向いている人" },
  { id: "basic", label: "基本データ（企業概要・出典明記）" },
  { id: "features", label: "エンジニア採用の特徴" },
  { id: "stack", label: "技術スタック（公開情報）" },
  { id: "salary", label: "エンジニアの年収（公式求人26件の集計）" },
  { id: "flow", label: "選考フロー" },
  { id: "interview", label: "面接で重視される点" },
  { id: "review", label: "口コミ・評判の掲載状況" },
  { id: "middle", label: "30代・40代から見たSmartHR" },
  { id: "agents", label: "SmartHR転職におすすめのエージェント" },
  { id: "faq", label: "よくある質問" },
  { id: "related", label: "関連記事" },
];

const basicData: [string, string][] = [
  ["企業名", "株式会社SmartHR（非上場）"],
  ["事業領域", "人事・労務クラウド「SmartHR」を中心としたHR SaaS"],
  ["平均年収", "非上場のため有価証券報告書なし。公式求人の想定年収を下記に掲載"],
  ["従業員数・平均年齢", "1,794人・34.4歳（2026年8月末時点。契約社員・アルバイトを含む）"],
  ["月間平均残業時間", "16.6時間（2026年人的資本開示資料・公式採用サイト）"],
  ["有給休暇の平均取得率", "65.8%（同上）"],
  ["中途採用比率", "2023年100%・2024年100%・2025年97.4%（正社員）"],
  ["本社所在地", "東京都港区"],
  ["技術スタック", "Ruby on Rails / React / TypeScript ほか（SmartHR Tech Blog）"],
  ["働き方", "コアタイムなしのフレックス。プロダクトサイド職種は国内居住でフルリモート可・出社日数の指定なし"],
  ["採用ページ", "recruit.smarthr.co.jp（エンジニア採用は同サイトの /engineer/）"],
];

const faqs = [
  {
    q: "SmartHRのエンジニアの年収はいくらですか？",
    a: "非上場のため全社員の平均年収は公表されていません。公式の募集要項26件（中途の技術職・2026年12月17日確認）では、Webアプリケーションエンジニアが700万〜1,500万円、AI開発部の職種が900万〜1,600万円、QAエンジニアが618万〜1,540万円です。実際の金額は等級により個別に決まります。",
  },
  {
    q: "SmartHRの想定年収に残業代は含まれますか？",
    a: "含まれます。募集要項では、月次給与に月45時間分のみなし残業手当と8時間分のみなし深夜手当が含まれ、超えた分は別途支給とされています。想定年収800万〜1,000万円の求人では、月給53万円のうち基本給は388,480円です。",
  },
  {
    q: "SmartHRのエンジニア転職の難易度は高いですか？",
    a: "公式に倍率や通過率は公表されていません。確認した26件のうち、職種名に「シニア」「マネージャー候補」「チーフ候補」「スペシャリスト」「室長候補」のいずれも付かない求人は7件で、経験を積んだ層の募集が中心です。一方、中途採用比率は2025年で97.4%と高く、入社者のほとんどが中途採用です。",
  },
  {
    q: "SmartHRの選考フローを教えてください。",
    a: "公式のよくあるご質問では、書類選考、面接（最終面接を含め2〜4回程度）、リファレンスチェック、オファー面談の順です。期間は約1か月で、リファレンスチェックは必須、面接は基本的にオンラインです。職種により実技テスト等があります。",
  },
  {
    q: "SmartHRはフルリモートで働けますか？",
    a: "プロダクトサイドの職種は、国内居住であればフルリモートが可能で、出社日数の指定はありません。確認した技術職26件では、コーポレートIT 2件を除く24件にフルリモート可の記載があります。",
  },
  {
    q: "SmartHRの技術スタックは何ですか？",
    a: "SmartHR Tech Blog等の公開情報では、バックエンドがRuby on Rails、フロントエンドがReactとTypeScriptです。Next.js、GraphQL、Python/FastAPI、Google Cloud、Terraformなども使われています。",
  },
  {
    q: "SmartHRの新卒エンジニアの年収はいくらですか？",
    a: "2028年入社の新卒プロダクトエンジニアと新卒MLエンジニアの募集要項では、想定年収例が560万〜826万円です（2026年12月17日確認）。",
  },
];

export default function SmarthrCompanyPage() {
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
      <ArticleJsonLd
        title="SmartHR エンジニア転職ガイド"
        description="SmartHRへのエンジニア転職について、公式採用ページ・技術ブログの一次情報をもとに公式求人の想定年収レンジ、技術スタック、選考フロー、口コミサイトの評点までを解説します。"
        url="/company/smarthr/"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "フロントエンドスペシャリスト路線の転職ガイド", href: "/skill/react/" }, { name: "フルスタックの転職ガイド", href: "/skill/typescript/" }, { name: "Ruby on Railsの転職ガイド", href: "/skill/rails/" }, { name: "Rubyの転職ガイド", href: "/skill/ruby/" }, { name: "ホーム", href: "/" }, { name: "企業別ガイド", href: "/company/" }, { name: "SmartHR" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">SmartHRのエンジニア年収と転職ガイド【2026年12月】</h1>
        <p className="text-slate-500 text-sm mb-4">最終更新: 2026年12月17日 ｜ 人事・労務クラウドを中心にHR SaaSを展開する企業</p>

        {/* 直答box (P0/company年収) */}
        <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">SmartHRのエンジニアの年収は？</h2>
          <p className="text-sm leading-7 text-slate-700 mb-3"><strong>公式の募集要項26件（中途の技術職・2026年12月17日確認）では、想定年収は469万〜1,800万円です。中心となるWebアプリケーションエンジニアは700万〜1,500万円、AI開発部は900万〜1,600万円です。</strong></p>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・非上場のため、全社員の平均年収は公表されていません。</li><li>・想定年収には、月45時間分のみなし残業手当と8時間分のみなし深夜手当が含まれます。</li><li>・新卒（2028年入社）のプロダクトエンジニアは560万〜826万円です。</li></ul>
        </div>

        <p className="text-slate-700 leading-relaxed mb-6">
          株式会社SmartHRは、人事・労務クラウド「SmartHR」を中心にHR領域のSaaSを展開する企業です。
          このページでは、公式採用ページ・公式技術ブログ（SmartHR Tech Blog）・公開求人といった一次情報をもとに、SmartHRへのエンジニア転職の難易度・年収・技術スタック・選考フロー・口コミサイトの評点を、
          30代・40代のミドルエンジニア視点で整理します。<strong>SmartHRは非上場のため有価証券報告書による全社員平均年収は存在せず</strong>、年収は公式の募集要項に記載された想定年収のみを掲載します。
        </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "SmartHR 採用サイト（recruit.smarthr.co.jp）",
            "SmartHR 募集要項（open.talentio.com・技術職26件ほか）",
            "SmartHR Tech Blog",
            "OpenWork・就活会議・ワンキャリア転職（評点・件数のみ・2026年11月24日確認）",
          ]}
        />

        <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-700 mb-3 text-sm">目次</p>
          <ul className="space-y-1.5 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="conclusion" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職難易度と向いている人</h2>
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <p className="font-bold text-blue-900 mb-3">Rails/Reactの実務経験があり、プロダクトに当事者意識を持って横断的に動けるエンジニアに適しています。</p>
            <ul className="space-y-2 text-sm text-blue-900">
              <li className="flex gap-2"><span className="shrink-0">1.</span>「プロダクトエンジニア」として実装からリリースまで横断的に担うため、特定領域だけでなく幅広く動ける人が活躍しやすい環境です。</li>
              <li className="flex gap-2"><span className="shrink-0">2.</span>公式の募集要項では、Webアプリケーションエンジニアの想定年収は700万〜1,500万円です（2026年12月17日確認）。</li>
              <li className="flex gap-2"><span className="shrink-0">3.</span>コアタイムなしのフレックスで、プロダクトサイドの職種は国内からのフルリモートが可能です。</li>
            </ul>
          </div>
        </section>

        <section id="basic" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ（企業概要・出典明記）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basicData.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            出典: SmartHR 採用サイト・SmartHR Tech Blog（公式）。SmartHRは非上場のため有価証券報告書による全社員平均年収は公開されていません。
          </p>
        </section>

        <section id="features" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア採用の特徴</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">OSSで公開されるデザインシステム「SmartHR UI」</h3>
              <p className="text-sm text-petrol-deep">SmartHRはデザインシステム「SmartHR UI」をOSSとして公開し、構築・運用のノウハウを社外に発信しています。デザインシステムやアクセシビリティに関心のあるエンジニアにとって、技術的チャレンジと社会への発信を両立できる環境です。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">職能に縛られない「プロダクトエンジニア」</h3>
              <p className="text-sm text-petrol-deep">SmartHRのエンジニアは、新機能開発や既存機能の改修を中心に、実装・テストコード追加・レビュー・検証・リリースまでをプロダクト視点で横断的に担います。技術的な実装だけでなく、ユーザー課題の理解やプロダクトの方向性への貢献が求められます。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">オープンで透明性の高い情報共有文化</h3>
              <p className="text-sm text-petrol-deep">エンジニア採用にあたりエージェント向け説明会の内容を技術ブログで公開するなど、選考情報の透明性が高いのが特徴です。フルフレックス・基本リモートで自律的に働けます。</p>
            </div>
          </div>
        </section>

        <section id="stack" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術スタック（公開情報）</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">
            以下はSmartHR Tech Blog・採用ページなどの公開情報に基づく技術スタックです。プロダクト・チームにより採用技術は異なります。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["バックエンド", "Ruby on Rails が中心。Python / FastAPI も利用"],
                  ["フロントエンド", "React（jQueryからの移行を完了）、Next.jsの導入、TypeScript、GraphQL"],
                  ["インフラ／基盤", "Google Cloud、Terraform、Docker、GitHub Actions、CircleCI"],
                  ["監視ほか", "Sentry、New Relic"],
                  ["デザインシステム", "「SmartHR UI」をOSSとして自社開発・公開"],
                ].map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">出典: SmartHR Tech Blog（tech.smarthr.jp）・エンジニア採用ページ等の公開記事。</p>
        </section>

        <section id="salary" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの年収（公式求人26件の集計）</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4"><strong>SmartHRは非上場のため、有価証券報告書による平均年収はありません。</strong>当サイトでは、<a href="https://recruit.smarthr.co.jp/career/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">公式の募集職種ページ</a>に掲載された95件の募集要項を2026年12月17日にすべて確認し、中途の技術職26件の想定年収を職種別に集計しました。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">職種</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">件数</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">想定年収</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Webアプリケーションエンジニア（シニア・時短勤務可を含む）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">8件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">700万〜1,500万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">プラットフォームエンジニア・CRE</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">3件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">950万〜1,500万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">AI・機械学習（AIプロダクトエンジニア、MLOps、ML）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">6件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">900万〜1,600万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">プロダクト横断アーキテクト（VPoE室長候補）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">1件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">1,100万〜1,800万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">QAエンジニア</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">4件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">618万〜1,540万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">セキュリティエンジニア</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">2件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">588万〜1,120万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">コーポレートIT</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">2件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">469万〜1,201万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">（参考）プロダクトマネージャー</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">10件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">700万〜2,030万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">（参考）新卒エンジニア・2028年入社</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">2件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">560万〜826万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">出典：SmartHR 募集要項（open.talentio.com・2026年12月17日確認）を当サイトが集計。下限は各職種の最も低い下限、上限は最も高い上限です。</p>
          <h3 className="font-bold text-slate-800 mb-2">シニア以外の求人の水準</h3>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">Webアプリケーションエンジニア8件のうち、職種名に「シニア」が付かない求人は3件です。情シスソリューション担当が800万〜1,000万円、タレントマネジメントのフロントエンド担当が700万〜1,000万円、時短勤務可のオープンポジション（バックエンド）が950万〜1,500万円です。</p>
          <h3 className="font-bold text-slate-800 mb-2">想定年収の内訳（固定残業を含む）</h3>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">募集要項では、想定年収は「月次給与×12か月＋成果給」で計算されています。月次給与には月45時間分のみなし残業手当と8時間分のみなし深夜手当が含まれ、超過分は別途支給です。他社と比べる際は、固定残業を含む金額である点を確認する必要があります。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">想定年収800万〜1,000万円の求人の例</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">下限</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">上限</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">成果給を除く年収</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">636万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">936万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">月給</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">530,000円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">780,000円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">うち基本給</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">388,480円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">571,680円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">うち固定残業代（45時間相当）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">136,664円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">201,174円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">うち固定深夜手当（8時間相当）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">4,856円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">7,146円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">出典：SmartHR「【情シスソリューション】ウェブアプリケーションエンジニア」募集要項（2026年12月17日確認）。</p>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">なお、公式採用サイトが公表している月間平均残業時間は16.6時間です。条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-petrol hover:underline">オファー比較の考え方</Link>で解説しています。</p>
        </section>

        <section id="flow" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考フロー</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">
            公式採用サイトの「よくあるご質問」（2026年12月17日確認）に基づく流れです。職種・ポジションにより回数は変わります。
          </p>
          <ol className="space-y-3">
            {[
              ["カジュアル面談（任意）", "選考前に現場メンバーと話せる機会で、働き方や活躍する人物像を確認できます。"],
              ["応募・書類選考", "公式採用ページまたはエージェント経由で応募し、職務経歴を提出します。"],
              ["面接（最終面接を含め2〜4回程度）", "現場メンバー・マネージャー等との面接が行われます。基本的にオンラインで実施され、職種により実技テスト等があります。"],
              ["リファレンスチェック（必須）", "公式のよくあるご質問で必須と案内されています。依頼先に不安がある場合は、概要資料が事前に共有されます。"],
              ["オファー面談", "最終面接とリファレンスチェックの結果を総合してオファーの可否が判断されます。書類選考からの期間は約1か月です。"],
            ].map(([title, desc], i) => (
              <li key={i} className="flex gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-petrol text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{title}</p>
                  <p className="text-sm text-slate-600">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-xs text-slate-400 mt-3">出典: SmartHR 採用サイト「よくあるご質問」。具体的な回数・内容はポジションにより異なります。</p>
        </section>

        <section id="interview" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接で重視される点</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">
            公式採用ページ・技術ブログの公開情報から読み取れる傾向です。質問文の再現や断定は避け、評価観点として整理します。
          </p>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>職能に縛られずプロダクトに向き合えるか（実装からリリース・検証まで当事者として動けるか）。</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>Rails/Reactでの開発経験の深さと、設計・技術選定の意図を説明できるか。</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>ユーザー課題（人事労務領域）を理解し、プロダクト改善に取り組めるか。</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>オープンな情報共有・ドキュメンテーション文化に馴染めるか。</li>
          </ul>
          <p className="text-sm text-slate-600 mt-4">
            面接全般の準備は<Link href="/knowledge/tech-interview/" className="text-petrol hover:underline">技術面接の対策ガイド</Link>、設計面接の練習は<Link href="/knowledge/system-design/" className="text-petrol hover:underline">システム設計面接の対策</Link>を参考にしてください。
          </p>
        </section>

        <section id="review" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SmartHRの口コミ・評判の掲載状況（2026年11月24日確認）</h2>
          <div className="border border-slate-200 rounded-lg p-5 text-sm text-slate-600 leading-relaxed space-y-3">
            <p>第三者の社員クチコミサイトで、当サイトが確認できた評点と件数は次のとおりです。口コミの本文は転載・要約していません。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-50">
                  <tr><th className="px-3 py-2 text-left">サイト</th><th className="px-3 py-2 text-left">評点</th><th className="px-3 py-2 text-left">件数・回答者</th></tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200"><td className="px-3 py-2"><a href="https://www.openwork.jp/company.php?m_id=a0C10000017Qi17" rel="nofollow noopener" target="_blank" className="text-petrol underline">OpenWork（株式会社SmartHR）</a></td><td className="px-3 py-2">社員による会社評価スコア 4.08</td><td className="px-3 py-2">回答者95人・社員クチコミ405件。同ページの集計値は月間残業時間26.9時間・有給休暇消化率74.7%</td></tr>
                  <tr className="border-t border-slate-200"><td className="px-3 py-2"><a href="https://syukatsu-kaigi.jp/companies/170994" rel="nofollow noopener" target="_blank" className="text-petrol underline">就活会議（株式会社SmartHR）</a></td><td className="px-3 py-2">総合評価 4.3</td><td className="px-3 py-2">口コミ回答数35件（転職会議からの転載と表記）</td></tr>
                  <tr className="border-t border-slate-200"><td className="px-3 py-2"><a href="https://plus.onecareer.jp/companies/89636/company_evaluations" rel="nofollow noopener" target="_blank" className="text-petrol underline">ワンキャリア転職（社員クチコミ）</a></td><td className="px-3 py-2">企業全体の評点は画面に表示されていません</td><td className="px-3 py-2">クチコミ67件</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400">出典：上記3サイト（2026年11月24日確認）。評点は投稿者個人の主観の集計で、部署・職種・時期によって実態は異なります。エンジニア職に限った値ではありません。</p>
          </div>
        </section>

        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代から見たSmartHR</h2>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              SmartHRはグロース期のSaaSとして、公式求人の想定年収（Webアプリケーションエンジニアで700万〜1,500万円）と、フルリモート可・コアタイムなしのフレックスという働き方を両立できる点が、30代・40代にとっての特徴です。育児や介護と両立しながらキャリアを伸ばしたいミドル層にとって、地方在住でもフルリモートで挑戦できるのは大きな利点です。
            </p>
            <p>
              一方で「プロダクトエンジニア」として職能横断で動くことが求められるため、特定技術のスペシャリストとして閉じこもるより、上流の課題定義からリリース・改善まで一気通貫で関われる人が評価されます。マネジメント経験やドメイン理解、チームの開発生産性を上げた実績は、ミドルの強みとして活きます。
            </p>
            <p>
              非上場のため有価証券報告書の全社員平均は参照できませんが、求人の提示レンジは高水準です。現職で年収やキャリアが頭打ちと感じる30代・40代は、<Link href="/knowledge/market-value/" className="text-petrol hover:underline">自分の市場価値の調べ方</Link>と<Link href="/knowledge/salary-negotiation/" className="text-petrol hover:underline">年収交渉の進め方</Link>もあわせて確認してください。
            </p>
            <p>
              リモート前提のキャリア設計は<Link href="/knowledge/remote-work/" className="text-petrol hover:underline">リモートワーク転職の実態</Link>、年代別の動向は<Link href="/age/30s/" className="text-petrol hover:underline">30代の転職</Link>・<Link href="/age/40s/" className="text-petrol hover:underline">40代の転職</Link>も参考にしてください。
            </p>
          </div>
        </section>

        <section id="agents" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SmartHR転職におすすめのエージェント</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "レバテックキャリア", href: "/review/levtech/", desc: "IT/Web特化で高年収求人比率が高い傾向があります。SaaS企業の求人に強く、書類添削・面接対策に定評があります。" },
              { name: "Green", href: "/review/green/", desc: "成功報酬型の転職サイトです。IT/Webベンチャーに強く、カジュアル面談で社風を把握しやすくなります。" },
              { name: "Geekly", href: "/review/geekly/", desc: "IT/Web/ゲームに特化しています。提案スピードが強みで、SaaS系企業への転職実績が豊富です。" },
            ].map((agent, i) => (
              <Link key={i} href={agent.href} className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors">
                <h3 className="font-bold text-slate-800 text-sm mb-1">{agent.name}</h3>
                <p className="text-xs text-slate-500">{agent.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3">各社の特徴は<Link href="/review/green/" className="text-petrol hover:underline">Greenの評判</Link>などの個別レビューも参考にしてください。</p>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">SmartHRへの転職を相談する</h2>
          <p className="text-blue-100 text-sm mb-4">SaaS企業への転職に強いエージェントに無料相談してみませんか？</p>
          <Link href="/review/levtech/" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントを見る</Link>
        </section>

        <section id="faq" className="mb-10 scroll-mt-20">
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

        <section id="related" className="scroll-mt-20">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "freee の転職ガイド", href: "/company/freee/" },
              { name: "マネーフォワード の転職ガイド", href: "/company/moneyforward/" },
              { name: "Sansan の転職ガイド", href: "/company/sansan/" },
              { name: "LayerX の転職ガイド", href: "/company/layerx/" },
              { name: "リモートワーク転職の実態", href: "/knowledge/remote-work/" },
              { name: "40代エンジニアの転職", href: "/age/40s/" },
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
