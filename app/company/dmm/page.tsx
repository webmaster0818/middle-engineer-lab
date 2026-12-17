import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/company/dmm/" },
  title: "DMMの転職と年収｜エンジニア公式求人65件の想定年収・選考【2026年】",
  description:
    "DMM.comのエンジニア転職を、公式求人65件（2026年12月17日確認）の集計で解説します。想定年収は下限の中央値700万円・上限の中央値1,000万円です。職種別の年収、固定残業、出社方針、使われる技術、選考期間、残業時間をまとめました。",
};

const basicData: [string, string][] = [
  ["企業名", "合同会社DMM.com（非上場。持株会社は合同会社DMM.com Group）"],
  ["事業領域", "動画配信・電子書籍・ゲーム・オンライン英会話・FX/金融・太陽光発電など60以上の事業"],
  ["平均年間給与", "公式非開示（非上場の合同会社のため）。公式求人の想定年収を下記に集計"],
  ["売上・事業数", "4,287億円・60事業以上・グループ会社26社（公式「数字で見るDMM」）"],
  ["従業員数", "DMMグループ 5,184名（2025年2月時点）"],
  ["平均残業時間・有給取得率", "月8.34時間・74.0%（主にDMM.comとEXNOA、2024年3月〜2025年2月）"],
  ["平均勤続年数", "5.5年（公式「数字で見るDMM」）"],
  ["本社所在地", "東京都港区（六本木）"],
  ["技術スタック（公式情報ベース）", "AWS / Google Cloud / Go / PHP / Kubernetes / Terraform / Python / MySQL ほか（公式求人65件の記載順位。下記に件数）"],
];

const toc = [
  ["conclusion", "転職難易度と向いている人"],
  ["basic", "基本データ（出典明記）"],
  ["salary-note", "職種別の想定年収（公式求人65件の集計）"],
  ["features", "エンジニア採用の特徴"],
  ["stack", "技術スタック（公式情報ベース）"],
  ["flow", "選考フロー"],
  ["interview", "面接に向けて準備したいこと"],
  ["middle", "30代・40代エンジニアの視点"],
  ["agents", "転職におすすめのエージェント"],
  ["faq", "よくある質問"],
  ["related", "関連記事"],
];

const faqs = [
  {
    q: "DMM.comのエンジニアの年収はいくらですか？",
    a: "非上場のため平均年収は公表されていません。公式の求人65件（エンジニア職種・2026年12月17日確認）の想定年収は、下限の中央値が700万円、上限の中央値が1,000万円です。サーバーサイド・バックエンドは500万〜1,200万円、インフラ・SREは500万〜1,500万円の範囲です。",
  },
  {
    q: "DMMの転職難易度は高いですか？",
    a: "倍率や通過率は公表されていません。公式求人では、想定年収の下限が700万円以上の求人が64件中38件あり、実務経験のある人を対象とした募集が中心です。年齢制限は設けていないと公式に案内されています。",
  },
  {
    q: "DMM.comの選考にはどのくらいかかりますか？",
    a: "公式のよくある質問では、エントリーから内定までおおよそ1か月程度です。筆記・実技テストは基本的になく、職種により実施される場合は求人票に記載されます。オンライン面接も可能です。",
  },
  {
    q: "DMMはリモートワークできますか？",
    a: "求人により異なります。公式求人65件のうち、リモートと出社のハイブリッド勤務と記載があるのは29件です。DMM GAMESを運営する合同会社EXNOAの15件は、原則として出社勤務と記載されています。",
  },
  {
    q: "DMMの給与に固定残業代は含まれますか？",
    a: "確認した65件のうち64件の求人票には、固定残業が月45時間分あり、超えた時間外労働分は全額支給と記載されています。公式が公表している平均残業時間は月8.34時間です。",
  },
  {
    q: "DMM.comではどのような技術が使われていますか？",
    a: "公式求人65件の本文では、AWSが30件、Google Cloudが26件、Goが16件、PHP・Kubernetes・Terraformが各14件、Python・MySQLが各12件に記載されています（当サイト集計）。事業やチームにより異なります。",
  },
  {
    q: "30代・40代でもDMM.comに転職できますか？",
    a: "公式のよくある質問では、採用に年齢制限は定めていないとされています。エンジニアリングマネージャー5件の想定年収は800万〜1,500万円、システムアーキテクトは1,000万〜1,500万円で、経験を積んだ人向けの募集もあります。",
  },
];

export default function DmmCompanyPage() {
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
      <ArticleJsonLd title="DMM.com エンジニア転職ガイド" description="DMM.com（合同会社DMM.com）へのエンジニア転職を実データで解説します。非上場のため平均年収は公式非開示である点を明記し、Go/PHP/TypeScript等の技術スタック、60以上の事業領域、選考フロー、30代40代の現実までまとめました。" url="/company/dmm/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "AWSの転職ガイド", href: "/skill/aws/" }, { name: "GCPの転職ガイド", href: "/skill/gcp/" }, { name: "フロントエンドスペシャリスト路線の転職ガイド", href: "/skill/react/" }, { name: "Vue.jsの転職ガイド", href: "/skill/vue/" }, { name: "フルスタックの転職ガイド", href: "/skill/typescript/" }, { name: "ホーム", href: "/" }, { name: "企業別ガイド", href: "/company/" }, { name: "DMM.com" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">DMMへの転職ガイド【2026年12月】エンジニアの年収・選考・働き方</h1>
        <p className="text-slate-500 text-sm mb-4">最終更新: 2026年12月17日 | 60以上の事業を展開する非上場メガベンチャーのエンジニア採用</p>

        {/* 直答box (P0/company年収) */}
        <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">DMMのエンジニアの年収は？</h2>
          <p className="text-sm leading-7 text-slate-700 mb-3"><strong>DMM.comは非上場のため平均年収を公表していません。公式求人65件（エンジニア職種・2026年12月17日確認）の想定年収は、下限の中央値が700万円、上限の中央値が1,000万円です。</strong></p>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・サーバーサイド・バックエンドは500万〜1,200万円、インフラ・SREは500万〜1,500万円です。</li><li>・想定年収の上限が1,000万円以上の求人は、上限の記載がある55件のうち38件です。</li><li>・選考期間はおおよそ1か月程度、年齢制限はないと公式に案内されています。</li></ul>
        </div>

        <p className="text-slate-600 leading-relaxed mb-4">
          DMM.com（合同会社DMM.com）は、動画配信・電子書籍・オンラインゲーム・オンライン英会話・FX/金融・太陽光発電など60以上の事業を展開する企業グループです。<strong>非上場の合同会社であり、上場企業のような有価証券報告書による平均年収の開示はありません。</strong>本ページでは、公式の求人票と採用ページの記載を集計し、年収・選考・働き方を整理します。
        </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "DMM Group 公式 エンジニア求人65件",
            "DMM Group 公式 採用情報「よくある質問」",
            "DMM Group 公式「数字で見るDMM」",
          ]}
        />

        <section id="conclusion" className="mb-10">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">転職難易度と向いている人</h2>
            <p className="text-sm text-blue-900 leading-relaxed mb-3">
              DMM.comは<strong>60以上の事業を抱え、Goへの統一などモダンな技術投資も進める非上場メガベンチャー</strong>です。事業領域が非常に広く、Web・ゲームプラットフォーム・インフラなど多様なポジションがあります。平均年収は非公表ですが、公式求人のほとんどに想定年収が記載されています。
            </p>
            <ul className="text-sm text-blue-900 space-y-1.5">
              <li>● <strong>向いている人</strong>：特定領域での実務経験（即戦力）があり、幅広い事業の中で挑戦したいエンジニア</li>
              <li>● <strong>確認が必要な人</strong>：フルリモートを希望する人（求人により、ハイブリッド勤務または原則出社と記載されています）</li>
              <li>● <strong>30代・40代</strong>：採用に年齢制限はなく、マネージャーやアーキテクトの募集もあります</li>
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
          <p className="text-xs text-slate-400 mt-2">※DMM.comは非上場の合同会社のため、有価証券報告書による平均年収・平均年齢の公式開示はありません。売上・従業員数・働き方の数値は公式「数字で見るDMM」、技術は公式求人の集計です（2026年12月17日確認）。</p>
        </section>

        <section id="salary-note" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種別の想定年収（公式求人65件の集計）</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">DMM.comは非上場の合同会社で、有価証券報告書による平均年収はありません。当サイトでは、<a href="https://dmm-corp.com/recruit/engineer/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">公式採用サイトのエンジニア求人</a>65件を2026年12月17日にすべて確認し、想定年収を職種別に集計しました。募集元は合同会社DMM.comが49件、合同会社EXNOA（DMM GAMES）が15件、株式会社DMM.com（石川県加賀市）が1件です。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">職種</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">件数</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">下限の範囲</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">上限の範囲</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">サーバーサイド・バックエンド</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">13件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">500万〜800万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">700万〜1,200万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">インフラ・SRE・ネットワーク・基盤</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">13件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">500万〜1,000万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">850万〜1,500万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">フロントエンド・モバイル・クライアント</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">7件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">600万〜800万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">1,200万円（上限の記載は3件）</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">エンジニアリングマネージャー</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">5件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">800万〜900万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">1,200万〜1,500万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">プロダクトマネージャー</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">5件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">500万〜900万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">900万〜1,500万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">プロジェクト・プログラムマネージャー</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">5件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">600万〜700万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">900万〜1,200万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">データ・AI</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">3件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">650万〜700万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">1,000万〜1,500万円</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">セキュリティ</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">3件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">600万〜850万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">850万〜1,200万円</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">社内システム・コーポレートエンジニア</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">3件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">375万〜700万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">600万〜1,000万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">出典：DMM Group 公式求人（2026年12月17日確認）を当サイトが集計。残り8件はディレクター、システムアーキテクト（1,000万〜1,500万円）などです。375万円は石川県加賀市勤務の社内システムエンジニアです。</p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5 mb-4">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>下限の中央値は700万円</strong>です（下限の記載がある64件）。700万円以上から始まる求人は38件です。</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>上限の中央値は1,000万円</strong>です（上限の記載がある55件）。1,000万円以上の求人は38件です。</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>65件中64件に、月45時間分の固定残業</strong>の記載があり、超えた分は全額支給とされています。提示額を比べる際は、固定残業を含む金額かどうかを確認してください。</span></li>
          </ul>
        </section>

        <section id="features" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア採用の特徴</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">60以上の事業を横断する開発機会</h3>
              <p className="text-sm text-petrol-deep">DMMグループは動画・電子書籍・ゲーム・英会話・FX/金融・太陽光発電など極めて幅広い事業を展開しています。Web、ゲームプラットフォーム、インフラ、データなど多様な領域のポジションがあり、関心に合わせたキャリア選択がしやすい点が特徴です。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">Goの採用が多いバックエンド</h3>
              <p className="text-sm text-petrol-deep">公式求人65件の本文では、プログラミング言語のうちGoの記載が16件で最も多く、PHP 14件、Python 12件、Java 8件と続きます（当サイト集計・2026年12月17日）。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">即戦力中心の中途採用</h3>
              <p className="text-sm text-petrol-deep">公式求人65件では、応募する職種の実務経験を条件とする募集が中心です。想定年収の下限が700万円以上の求人が38件あり、経験者向けの水準です。</p>
            </div>
          </div>
        </section>

        <section id="stack" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使われている技術（公式求人65件の記載件数）</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">公式求人65件の仕事内容と応募資格に記載された技術を数えました。福利厚生欄の記載は除いています。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">分類</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">記載件数</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">クラウド</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">AWS 30件／Google Cloud（GCP）26件</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">基盤</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Kubernetes 14件／Terraform 14件／Docker 10件</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">サーバーサイド言語</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Go 16件／PHP 14件／Python 12件／Java 8件／C# 4件／Ruby 3件／Kotlin 3件</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">フロントエンド</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">React 8件／TypeScript 7件</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">データベース</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">MySQL 12件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">出典：DMM Group 公式求人（2026年12月17日確認）を当サイトが集計。1件の求人に複数の技術が記載されている場合は、それぞれに数えています。</p>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">言語別の転職市場は<Link href="/skill/go/" className="text-petrol hover:underline">Goエンジニアの転職</Link>、<Link href="/skill/aws/" className="text-petrol hover:underline">AWSエンジニアの転職</Link>で解説しています。</p>
        </section>

        <section id="flow" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考の流れと期間</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4"><a href="https://dmm-corp.com/recruit/faq/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">公式のよくある質問</a>（2026年12月17日確認）で案内されている内容です。面接の回数は公表されていません。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">項目</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">公式の案内</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">エントリーから内定までの期間</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">おおよそ1か月程度（ポジションにより変動）</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">筆記・実技テスト</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">基本的にはなし。職種により実施する場合があり、求人票に記載</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">オンライン面接</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">可能。応募時に希望を記載</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">複数職種への応募</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">可能。エントリー数の制限は基本的になし</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">年齢制限</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">なし</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">副業</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">可能。所属により規定が異なるため、選考時に確認</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="font-bold text-slate-800 mb-2">勤務形態の記載</h3>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">求人65件のうち、リモートと出社のハイブリッド勤務と記載があるのは29件です。合同会社EXNOAの15件は、原則として出社勤務を基本とすると記載されています。残りの求人は、出社日数を面談で確認する必要があります。</p>
        </section>

        <section id="interview" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接に向けて準備したいこと</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            公式求人の応募資格に沿って、準備しておきたい点をまとめます。面接の質問内容は公表されていません。
          </p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>即戦力としての実務経験・技術力（応募領域の言語/技術）</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>設計の意図や技術選定の理由を説明できること</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>応募事業・プロダクトへの理解と志望動機</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>チームでの協働姿勢・主体性</li>
          </ul>
          <p className="text-sm text-slate-600 mt-3">技術面接の準備は<Link href="/knowledge/tech-interview/" className="text-petrol hover:underline">技術面接の対策</Link>、コーディングテスト対策は<Link href="/knowledge/coding-test/" className="text-petrol hover:underline">コーディングテスト対策</Link>も参考にしてください。</p>
        </section>

        <section id="middle" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代エンジニアの視点</h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              DMMは多数の事業を抱え、即戦力を求めるポジションが多いため、<strong>特定領域での専門性・実績を持つ30代・40代のミドルエンジニアが検討しやすい</strong>環境です。Goへの統一など技術改善も進んでおり、レガシー刷新やアーキテクチャ設計といったミドル層の強みが活きる場面もあります。
            </p>
            <p>
              年収面では、公式求人の想定年収は下限の中央値が700万円です。参考値としてレバテックが公表する正社員SEの年代別平均年収（2025年）は30代約499万円・40代約618万円ですが、これは業界全体の目安です。30代・40代は<strong>提示額・等級・評価制度を面談で必ず確認する</strong>ことが重要です。
            </p>
            <p>
              事業領域が広いため、これまでの専門性に合うポジションを選べる点はミドル層にとって利点です。<Link href="/age/40s/" className="text-petrol hover:underline">40代の転職事情</Link>や<Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代の年収戦略</Link>も合わせて参考にしてください。
            </p>
          </div>
        </section>

        <section id="agents" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">DMM転職におすすめのエージェント</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "レバテックキャリア", href: "/review/levtech/", desc: "IT・Webに特化しています。メガベンチャー求人に強く、非公開求人も豊富です。" },
              { name: "Geekly", href: "/review/geekly/", desc: "IT/Web/ゲームに特化しています。実務経験者への提案数が多く提案スピードが速い点が特徴です。" },
              { name: "Green", href: "/review/green/", desc: "IT/Webベンチャーに強い成功報酬型転職サイトです。カジュアル面談が中心です。" },
            ].map((agent, i) => (
              <Link key={i} href={agent.href} className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors">
                <h3 className="font-bold text-slate-800 text-sm mb-1">{agent.name}</h3>
                <p className="text-xs text-slate-500">{agent.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3">非開示企業は提示年収の見極めが重要です。<Link href="/knowledge/salary-negotiation/" className="text-petrol hover:underline">年収交渉のコツ</Link>や<Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">エージェント併用のコツ</Link>も参考にしてください。</p>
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
          <h2 className="text-xl font-bold mb-3">DMMへの転職を相談する</h2>
          <p className="text-blue-100 text-sm mb-4">年収非開示の企業の提示年収は、エージェント経由で把握しやすくなります。無料相談してみませんか？</p>
          <Link href="/review/levtech/" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントを見る</Link>
        </section>

        <section id="related">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "GMOインターネットグループ エンジニア転職ガイド", href: "/company/gmo-internet/" },
              { name: "サイバーエージェント エンジニア転職ガイド", href: "/company/cyberagent/" },
              { name: "DeNA エンジニア転職ガイド", href: "/company/dena/" },
              { name: "KADOKAWA エンジニア転職ガイド", href: "/company/kadokawa/" },
              { name: "年収交渉のコツ", href: "/knowledge/salary-negotiation/" },
              { name: "40代エンジニアの転職事情", href: "/age/40s/" },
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
