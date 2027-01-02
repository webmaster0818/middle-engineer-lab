import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/company/sakura-internet/" },
  title: "さくらインターネットのエンジニア年収は580万〜1,600万円【公式求人48件を集計・2026年12月】",
  description:
    "さくらインターネットの公式採用ページに掲載されているエンジニア系の募集48件の年収を、当サイトが2026年12月16日に集計しました。幅は580万〜1,600万円で、下限700万円以上が40件です。有価証券報告書の平均741万円、職種別の年収、選考、働き方も掲載しています。",
};

const salaryTrend: [string, string][] = [
  ["2024年3月期", "614万円"],
  ["2025年3月期", "700万円"],
  ["2026年3月期", "741万円"],
];

// 公式「経験者採用 募集職種一覧」82件を2026-12-16に全件確認して集計
const jobSalary: [string, string, string, string][] = [
  ["クラウド基盤のソフトウェア開発", "14件", "700万〜1,600万円", "800万〜1,600万円（11件）"],
  ["クラウド基盤のインフラ", "3件", "700万〜1,600万円", "700万〜1,600万円（3件）"],
  ["ネットワーク・サーバー・データセンター", "5件", "580万〜1,600万円", "—"],
  ["ホスティング等のインフラ", "4件", "580万〜1,600万円", "—"],
  ["ホスティング等のソフトウェア開発", "3件", "600万〜1,600万円", "—"],
  ["エンジニアリングマネージャ", "4件", "700万〜1,600万円", "700万〜1,600万円（3件）"],
  ["セキュリティ・社内IT", "10件", "580万〜1,600万円", "—"],
  ["データセンター運用", "2件", "580万〜1,400万円", "—"],
  ["データサイエンティスト", "1件", "700万〜1,600万円", "—"],
  ["オープンポジション（インフラ／ソフトウェア）", "2件", "700万〜1,600万円", "—"],
];

const basicData: [string, string][] = [
  ["企業名", "さくらインターネット株式会社（東証プライム・3778）"],
  ["事業領域", "データセンター運営・クラウドコンピューティング（さくらのクラウド等）・GPUクラウド"],
  ["平均年間給与", "741万円（2026年3月期 有価証券報告書・全社員平均）"],
  ["平均年齢", "40.3歳（2026年3月期 有価証券報告書）"],
  ["平均勤続年数", "7.04年（2026年3月期 有価証券報告書）"],
  ["従業員数", "934名（2026年3月期 有価証券報告書・単体。前期末から117名増）／連結1,135名"],
  ["本社所在地", "大阪府大阪市（東京・福岡等にも拠点）"],
  ["技術スタック（公式）", "Go / Python / Ruby / TypeScript / React / Linux / KVM / OpenStack / Kubernetes / Terraform"],
];

const toc = [
  ["conclusion", "難易度と向いているエンジニア"],
  ["basic", "基本データ（出典明記）"],
  ["features", "エンジニア採用の特徴"],
  ["stack", "技術スタック（公式情報ベース）"],
  ["salary", "年収データ（有価証券報告書ベース）"],
  ["job-salary", "職種別の募集年収（公式求人の集計）"],
  ["work", "働き方のデータ（公式）"],
  ["flow", "選考フロー"],
  ["interview", "面接で重視される点"],
  ["middle", "30代・40代エンジニアの視点"],
  ["agents", "転職におすすめのエージェント"],
  ["faq", "よくある質問"],
  ["related", "関連記事"],
];

const faqs = [
  {
    q: "さくらインターネットのエンジニアの年収はいくらですか？",
    a: "公式採用ページに掲載されているエンジニア系の募集48件では、年収は580万〜1,600万円です（2026年12月16日に当サイトが集計）。下限が700万円以上の求人が40件あります。実際の提示額は経験・能力等を考慮して決まります。全社員の平均年間給与は741万円（2026年3月期 有価証券報告書）です。",
  },
  {
    q: "さくらインターネットのエンジニア選考フローは？",
    a: "公式採用情報によると、一般的には「書類選考」「カジュアル面談（任意）」「複数回の面接」「オファー面談」の流れで、ポジションにより技術面接が加わります。最新の内容は応募求人ごとに確認することが推奨されます。",
  },
  {
    q: "さくらインターネットの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書によると、全社員平均の平均年間給与は741万円、平均年齢は40.3歳です。これは技術職に限らない全社員平均値であり、エンジニア個人の年収は職種・グレードにより異なります。",
  },
  {
    q: "さくらインターネットはどんなエンジニアが活躍していますか？",
    a: "データセンターを自社で運営し、IaaS（さくらのクラウド）やGPUクラウドを提供するインフラ企業のため、Linux・仮想化・ネットワーク・大規模クラウド基盤に強いインフラ／SREエンジニアや、クラウドのコントロールプレーンを開発するソフトウェアエンジニアが活躍しています。",
  },
  {
    q: "さくらインターネットの技術スタックは？",
    a: "公式技術ブログ・採用情報（2026年6月時点）では、バックエンドにGo・Python・Ruby、フロントエンドにTypeScript・React、基盤にLinux・KVM・OpenStack・Kubernetes・Terraformなどが挙げられています。自社クラウド基盤を開発・運用する性質上、低レイヤーからIaCまで幅広い技術が用いられます。",
  },
  {
    q: "さくらインターネットはGPUクラウドに力を入れていますか？",
    a: "さくらインターネットは生成AI向けのGPUクラウド基盤の整備・拡充を公式に発表しており、AI時代の計算基盤を提供する事業を強化しています。大規模GPUインフラの設計・運用に携われる点が、近年の特徴の一つです。",
  },
  {
    q: "さくらインターネットへの転職難易度は高いですか？",
    a: "Linux・仮想化・ネットワークなどインフラの基礎力に加え、大規模クラウド基盤やIaC（Terraform等）の実務経験が評価されます。自社クラウドを開発する企業ならではの低レイヤー理解が問われる傾向があり、インフラ志向のエンジニアには適性が活きやすい環境です。",
  },
  {
    q: "30代・40代でもさくらインターネットに転職できますか？",
    a: "平均年齢40.3歳と幅のある組織で、年齢よりもインフラ・クラウドの専門性が問われます。データセンター運用・ネットワーク・大規模クラウド基盤・SREの経験があると、30代40代のミドルエンジニアでも年齢はハンデになりにくい傾向があります。",
  },
];

export default function SakuraInternetCompanyPage() {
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
      <ArticleJsonLd title="さくらインターネットのエンジニア年収は580万〜1,600万円【公式求人48件を集計・2026年12月】" description="さくらインターネットの公式採用ページに掲載されているエンジニア系の募集48件の年収を、当サイトが2026年12月16日に集計しました。幅は580万〜1,600万円で、下限700万円以上が40件です。有価証券報告書の平均741万円、職種別の年収、選考、働き方も掲載しています。" url="/company/sakura-internet/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "ホーム", href: "/" }, { name: "企業別ガイド", href: "/company/" }, { name: "さくらインターネット" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">さくらインターネットのエンジニア年収と転職ガイド【2026年12月】</h1>
        <p className="text-slate-500 text-sm mb-4">最終更新: 2027年1月 | データセンター・クラウドを自社運営するインフラ企業のエンジニア採用</p>

        {/* 直答box (P0/company年収) */}
        <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】さくらインターネットの年収は？</h2>
          <p className="text-sm leading-7 text-slate-700 mb-3"><strong>エンジニアの募集年収は580万〜1,600万円です（公式採用ページのエンジニア系48件・2026年12月16日に当サイト集計）。全社員の平均年収は741万円です（2026年3月期 有価証券報告書・平均年齢40.3歳）。</strong></p>
          <p className="text-sm leading-7 text-slate-700 mb-3">同年代のエンジニアの公的統計と比べると、平均年齢40.3歳に近い40〜44歳の「ソフトウェア作成者」の推定年収は686.3万円で、さくらインターネットの全社員平均741万円はこれより約55万円高い水準です（当サイト計算）。会社の値は職種を問わない全社員平均、統計は企業規模10人以上の一般労働者の平均で、集計の範囲が異なる目安の比較です（出典：厚生労働省「令和7年賃金構造基本統計調査」職種別第5表・<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" target="_blank" rel="noopener noreferrer" className="underline">e-Stat</a>・2027年1月1日確認。推定年収＝きまって支給する現金給与額×12＋年間賞与。<Link href="/salary/age-salary/" className="underline">年代別の早見表</Link>）。</p>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・エンジニア系の募集48件のうち、年収の下限が700万円以上の求人は40件、上限が1,600万円の求人は28件です（<a href="#job-salary" className="text-petrol underline">職種別の表</a>）。</li><li>・平均年間給与 741万円です（2026年3月期 有価証券報告書）。技術職に限らない全社員平均です。</li><li>・推移は2024年3月期614万円→2025年3月期700万円→2026年3月期741万円と2年で120万円超上昇しています（各期 有価証券報告書）。</li><li>・平均年間給与の対前事業年度増減率は+5.8%、平均勤続年数は7.04年です。従業員は1年で117名増え、有価証券報告書では増加の理由を「エンジニア、営業・マーケティング人材の採用を強化したこと」と説明しています。</li><li>・同じインフラ系のIIJ（インターネットイニシアティブ）の全社員平均は747万円（2026年3月期）で、さくらインターネットとほぼ同水準です。</li><li>・専門性の高いインフラ・SREポジションでは全社平均と異なる水準が提示される場合があり、実額は個別求人・面談で確認が必要です。</li></ul>
        </div>

        <p className="text-slate-600 leading-relaxed mb-4">
          さくらインターネットは、データセンターを自社で運営し、IaaS「さくらのクラウド」や生成AI向けGPUクラウドを提供する東証プライム上場（証券コード3778）のインフラ企業です。レンタルサーバーから大規模クラウド基盤まで、低レイヤーを含むインフラ技術が事業の中核にある点が特徴です。本ページでは、有価証券報告書・公式採用情報・技術ブログの公開情報をもとに、エンジニア転職の実態を整理します。
        </p>

        <DataNote
          surveyedAt="2026年12月16日（募集年収・働き方）／2026年6月（その他）"
          sources={[
            "さくらインターネット 有価証券報告書（2026年3月期）",
            "さくらインターネット公式 採用ページ／技術ブログ（さくらのナレッジ等）",
            "さくらインターネット公式 企業情報・IRリリース（GPUクラウド関連）",
            "さくらインターネット公式 経験者採用 募集職種一覧・さくらのデータ（2026年12月16日確認）",
          ]}
        />

        <section id="conclusion" className="mb-10">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">難易度と向いているエンジニア</h2>
            <p className="text-sm text-blue-900 leading-relaxed mb-3">
              さくらインターネットは<strong>データセンターと自社クラウド基盤を運営し、低レイヤーから大規模クラウド・GPUインフラまで携われる国産インフラ企業</strong>です。Linux・仮想化・ネットワーク・IaCの実務経験が直接活きる、インフラ・SRE志向のエンジニアに適した環境です。
            </p>
            <ul className="text-sm text-blue-900 space-y-1.5">
              <li>● <strong>向いている人</strong>：Linux・仮想化・ネットワーク・大規模クラウド基盤に強く、低レイヤーの理解を深めたいインフラ／SREエンジニア</li>
              <li>● <strong>向いていない人</strong>：toC向けアプリのフロント開発に専念したい人、インフラに関心が薄い人</li>
              <li>● <strong>30代・40代</strong>：インフラ・クラウド・ネットワークの専門性があれば年齢はハンデになりにくい傾向</li>
            </ul>
          </div>
        </section>

        <nav aria-label="目次" className="mb-10 border border-slate-200 rounded-xl p-5 bg-slate-50">
          <p className="font-bold text-slate-700 text-sm mb-3">目次</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-sm">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-petrol hover:underline">{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="basic" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ（出典明記）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basicData.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-2/5 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">※平均年間給与・平均年齢は2026年3月期 有価証券報告書に基づく全社員平均値。技術スタックは公式採用情報・技術ブログです（2026年6月時点）。</p>
        </section>

        <section id="features" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア採用の特徴</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">データセンター・クラウド基盤を内製運営</h3>
              <p className="text-sm text-petrol-deep">物理データセンターから仮想化基盤、IaaSのコントロールプレーンまでを自社で開発・運用しています。クラウドを提供する側として、低レイヤーから大規模分散システムまで携われるのが大きな特徴です。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">生成AI向けGPUクラウドへの投資</h3>
              <p className="text-sm text-petrol-deep">生成AI需要に応えるGPUクラウド基盤の整備・拡充を公式に発表しており、大規模GPUインフラの設計・運用という近年成長中の領域に携われます。AI時代の計算基盤を支える仕事です。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">オープンな技術発信文化</h3>
              <p className="text-sm text-petrol-deep">技術ブログ（さくらのナレッジ等）やイベント登壇など、エンジニアの技術発信が活発です。OSSや低レイヤー技術への関心が高い人にとって、知見を深め発信しやすい文化があります。</p>
            </div>
          </div>
        </section>

        <section id="stack" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術スタック（公式情報ベース）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            さくらインターネットは公式技術ブログ・採用情報（2026年6月時点）で採用技術を公開しています。主な要素は以下のとおりです。自社クラウド基盤を開発・運用する性質上、低レイヤーからIaCまで幅広い技術が用いられます。
          </p>
          <div className="border border-slate-200 rounded-lg p-5">
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>バックエンド</strong>：Go、Python、Ruby</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>フロントエンド</strong>：TypeScript、React、JavaScript</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>基盤・仮想化</strong>：Linux、KVM、OpenStack、Kubernetes</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>IaC・運用</strong>：Terraform、Ansible、監視・オブザーバビリティ基盤</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>ネットワーク</strong>：データセンター／クラウドのネットワーク設計・運用</span></li>
            </ul>
          </div>
          <p className="text-xs text-slate-400 mt-2">出典: さくらインターネット公式 採用情報・技術ブログ（2026年6月時点）。配属プロダクトにより技術構成は異なります。</p>
        </section>

        <section id="salary" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収データ（有価証券報告書ベース）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            上場企業であるさくらインターネットは、有価証券報告書で全社員平均の平均年間給与を開示しています。<strong>2026年3月期は741万円（平均年齢40.3歳・全社員平均）</strong>です。2024年3月期614万円→2025年3月期700万円→2026年3月期741万円と、2年間で120万円を超える大幅な上昇が続いています。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100">
                  <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200">年度（決算期）</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200">平均年間給与（全社員平均）</th>
                </tr>
              </thead>
              <tbody>
                {salaryTrend.map(([year, val], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{year}</td>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200 font-medium">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mb-4">出典: さくらインターネット 有価証券報告書（各年3月期）。いずれも技術職に限らない<strong>全社員平均</strong>の平均年間給与です。エンジニア個人の年収は職種・グレードにより異なります。</p>
          <div className="bg-white border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-relaxed">
            <p className="font-bold text-slate-800 mb-2">エンジニアの年収として読むときのポイント（2026年3月期 有価証券報告書より）</p>
            <ul className="space-y-1.5">
              <li>・平均年間給与7,413千円は前事業年度比+5.8%です。平均年齢40.33歳・平均勤続年数7.04年で、勤続年数が短い＝中途入社の社員が多い構成です。</li>
              <li>・単体の従業員は934名で、前期末から117名増えています。増加の理由は「エンジニア、営業・マーケティング人材の採用を強化したこと」と記載されています。</li>
              <li>・同社はクラウド・インターネットインフラ事業の単一セグメントのため、職種別・部門別の平均年収は開示されていません。</li>
              <li>・比較として、同じインフラ系の<Link href="/company/iij/" className="text-petrol underline">IIJ</Link>の全社員平均は747万円（2026年3月期）です。</li>
            </ul>
            <p className="text-xs text-slate-400 mt-2">出典：さくらインターネット株式会社 有価証券報告書 第27期（EDINET S100YBG6）https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBG6.pdf （2026年12月6日確認）</p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900">
            <p className="leading-relaxed">全社員平均にはエンジニア以外の職種も含まれます。専門性の高いインフラ・SREポジションでは、全社平均と異なる水準が提示される場合があります。提示額は募集ポジション・グレードにより幅があるため、個別求人ごとに確認するのが確実です。</p>
          </div>
        </section>

        <section id="job-salary" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">さくらインターネットのエンジニア職種別の募集年収（公式求人48件）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            有価証券報告書の741万円は営業や管理部門を含む全社員の平均です。エンジニアに絞った水準を確認するため、当サイトでは公式の「経験者採用 募集職種一覧」に掲載された82件すべての年収欄を確認し、エンジニア系の48件を職種別に集計しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-100">
                  <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200">職種</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200">募集件数</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200">年収の幅</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200">最も多い提示幅</th>
                </tr>
              </thead>
              <tbody>
                {jobSalary.map((r, i) => (
                  <tr key={r[0]} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    {r.map((c, j) => (
                      <td key={j} className={`px-4 py-3 border-b border-slate-200 text-slate-600 ${j === 2 ? "font-bold text-slate-800" : ""}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="text-sm text-slate-600 leading-relaxed space-y-1.5 mb-3">
            <li>・給与改定は年2回（4月・10月）、賞与は年2回（6月・12月）で、いずれも社内の人事制度による査定で決まります。</li>
            <li>・年収は「経験・能力等を考慮し、当社規定にて決定」とされています。募集の幅は提示額を保証するものではありません。</li>
            <li>・下限が580万円の求人は6件で、社内IT、情報セキュリティ担当、サービス運用・SRE、オペレーションの募集です。</li>
          </ul>
          <p className="text-xs text-slate-400">
            出典：さくらインターネット「<a href="https://www.sakura.ad.jp/recruit/midcareer/" target="_blank" rel="noopener noreferrer" className="underline">経験者採用 募集職種一覧</a>」（2026年12月16日に82件を確認し、当サイトが集計）。職種名は公式の区分をもとに当サイトでまとめています。募集は随時変わります。
          </p>
        </section>

        <section id="work" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">働き方のデータ（公式）</h2>
          <ul className="text-sm text-slate-600 leading-relaxed space-y-1.5 border border-slate-200 rounded-lg p-5">
            <li>・残業時間：月間平均11時間25分（2025年度）</li>
            <li>・有給消化率：77.6%（2025年度）</li>
            <li>・育休取得率：女性100%・男性90%（2025年度）</li>
            <li>・中途採用比率：83.8%（2025年度。2024年度は88%）</li>
            <li>・リモートワーク実施率：89.9%（2024年3月）</li>
          </ul>
          <p className="text-xs text-slate-400 mt-2">
            出典：さくらインターネット「<a href="https://www.sakura.ad.jp/recruit/data/" target="_blank" rel="noopener noreferrer" className="underline">さくらのデータ</a>」（2026年12月16日確認）。全社の数値で、エンジニアだけの数値ではありません。
          </p>
        </section>

        <section id="flow" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考フロー（公式情報ベース）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            さくらインターネット公式採用ページで案内されている一般的な流れです。最新の内容は<a href="https://www.sakura.ad.jp/corporate/recruit/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">公式採用ページ</a>でご確認ください。
          </p>
          <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside border border-slate-200 rounded-lg p-5">
            <li>書類選考</li>
            <li>カジュアル面談（任意・ポジションにより）</li>
            <li>面接（複数回。技術力・インフラ理解・カルチャーフィットを確認）</li>
            <li>技術面接（ポジションにより）</li>
            <li>オファー面談</li>
          </ol>
          <p className="text-xs text-slate-400 mt-2">出典: さくらインターネット公式 採用ページの要約。選考は職種・時期により変動します。</p>
        </section>

        <section id="interview" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接で確認されやすい点（募集要項からの整理）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            公式の募集要項に書かれている業務内容・求める経験から、確認されやすい観点を当サイトで整理しました（断定的な「質問リスト」は出典が不確かなため掲載していません）。
          </p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>Linux・仮想化・ネットワークなどインフラの基礎力と理解の深さ</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>大規模クラウド基盤・IaC（Terraform等）の設計／運用経験</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>低レイヤーや新技術への探究心・自走力</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>チームでの協働姿勢・技術発信への前向きさ</li>
          </ul>
          <p className="text-sm text-slate-600 mt-3">技術面接の準備は<Link href="/knowledge/tech-interview/" className="text-petrol hover:underline">技術面接の対策</Link>、技術ブログでの発信は<Link href="/knowledge/tech-blog/" className="text-petrol hover:underline">技術ブログの活用</Link>も参考にしてください。</p>
        </section>

        <section id="middle" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代エンジニアの視点</h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              さくらインターネットは平均年齢40.3歳（2026年3月期・全社員平均）で、年齢層に幅のある組織です。年齢よりもインフラ・クラウドの専門性が問われるため、30代・40代のミドルエンジニアでも<strong>データセンター運用・ネットワーク・大規模クラウド基盤・SREの実務経験があれば年齢自体は大きなハンデになりにくい</strong>のが特徴です。
            </p>
            <p>
              年収面では、参考値としてレバテックが公表する正社員SEの年代別平均年収（2025年）は30代約499万円・40代約618万円です。さくらインターネットの全社員平均（741万円）は40代平均を上回る水準で、入社時の提示は職種・グレード次第です。30代・40代は「自分が当てはまるポジションの水準」を個別求人・面談で確認することが重要です。
            </p>
            <p>
              インフラ企業ならではの強みとして、<Link href="/skill/infrastructure/" className="text-petrol hover:underline">インフラ</Link>や<Link href="/skill/aws/" className="text-petrol hover:underline">クラウド</Link>の実務に、<Link href="/cert/aws-saa/" className="text-petrol hover:underline">AWS認定（SAA）</Link>や<Link href="/cert/lpic/" className="text-petrol hover:underline">LPIC</Link>などの資格を掛け合わせると、専門性を客観的に示しやすくなります。<Link href="/age/40s/" className="text-petrol hover:underline">40代の転職事情</Link>や<Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代の年収戦略</Link>も合わせて参考にしてください。
            </p>
          </div>
        </section>

        <section id="agents" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">さくらインターネット転職におすすめのエージェント</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "レバテックキャリア", href: "/review/levtech/", desc: "IT・Webに特化しています。インフラ・SRE・クラウド求人に強く、非公開求人も豊富です。" },
              { name: "Geekly", href: "/review/geekly/", desc: "IT/Web/ゲームに特化しています。インフラ実務経験者への提案数が多い傾向にあります。" },
              { name: "Green", href: "/review/green/", desc: "IT/Webベンチャー・事業会社に強い成功報酬型転職サイトです。カジュアル面談が中心です。" },
            ].map((agent, i) => (
              <Link key={i} href={agent.href} className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors">
                <h3 className="font-bold text-slate-800 text-sm mb-1">{agent.name}</h3>
                <p className="text-xs text-slate-500">{agent.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3">複数エージェントの併用については<Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">エージェント併用のコツ</Link>も参考にしてください。</p>
        </section>

        <section id="faq" className="mb-10">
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
          <h2 className="text-xl font-bold mb-3">さくらインターネットへの転職を相談する</h2>
          <p className="text-blue-100 text-sm mb-4">インフラ・SRE・クラウドの転職に強いエージェントに無料相談してみませんか？</p>
          <Link href="/review/levtech/" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントを見る</Link>
        </section>

        <section id="related">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AWSジャパンの転職ガイド", href: "/company/aws-japan/" },
              { name: "フューチャー（Future）の転職ガイド", href: "/company/future/" },
              { name: "IIJ（インターネットイニシアティブ）の転職ガイド", href: "/company/iij/" },
              { name: "トレンドマイクロの転職ガイド", href: "/company/trendmicro/" },
              { name: "クラスメソッド エンジニア転職ガイド", href: "/company/classmethod/" },
              { name: "GMOペパボ エンジニア転職ガイド", href: "/company/gmo-pepabo/" },
              { name: "インフラエンジニアのスキル", href: "/skill/infrastructure/" },
              { name: "AWSエンジニアのスキル", href: "/skill/aws/" },
              { name: "LPIC（Linux技術者認定）", href: "/cert/lpic/" },
              { name: "30代エンジニアの転職事情", href: "/age/30s/" },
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
