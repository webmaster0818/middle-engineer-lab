import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "データサイエンティスト検定（DS検定）の難易度｜全13回の合格率と合格ライン、出題範囲を公式情報で解説【2026年】";
const DESCRIPTION =
  "データサイエンティスト検定（DS検定）リテラシーレベルの難易度を、協会が公表した全13回の結果から確かめました。累計の合格率44.8％（当サイト集計）、合格ラインの推移、1問60秒の時間配分、出題範囲、他の試験との比較をまとめます。";
const URL = "/knowledge/ds-kentei/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "rate", label: "全13回の合格率と合格ラインの推移" },
  { id: "overview", label: "試験の概要と受験料" },
  { id: "scope", label: "難しく感じやすい理由：出題範囲の広さ" },
  { id: "compare", label: "他の試験との合格率の比較" },
  { id: "study", label: "合格ラインから考える学習の進め方" },
  { id: "career", label: "転職での位置づけ" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "DS検定は独学でも合格できますか？",
    a: "受験資格はなく、協会が対策講座と書籍を案内しているため、独学で準備することは可能です。独学者だけの合格率は公表されていません。",
  },
  {
    q: "合格に必要な勉強時間はどのくらいですか？",
    a: "協会の公式ページに、勉強時間の目安は記載されていません。統計・プログラミング・ビジネスの経験によって大きく変わるため、模擬問題で不足している領域を確かめてから計画を立てることをおすすめします。",
  },
  {
    q: "DS検定の合格点は何点ですか？",
    a: "固定の合格点は公表されていません。合格ラインの目安として各回の正答率が公表されており、第13回は約76％、第7回から第12回は約77％でした。",
  },
  {
    q: "次の試験はいつですか？",
    a: "2026年11月の第14回は終了し、第15回以降の日程は決まり次第公表されます。近年は3月・6月・11月に実施されています。",
  },
  {
    q: "リテラシーレベルより上の試験はありますか？",
    a: "協会のDS検定の公式ページで案内されている試験は、リテラシーレベルのみです（2026年12月30日確認）。",
  },
];

export default function DsKenteiPage() {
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
          { name: "データサイエンティスト検定の難易度" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">データサイエンティスト検定（DS検定）の難易度｜全13回の合格率と合格ライン</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】データサイエンティスト検定（DS検定）の難易度</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>データサイエンティスト検定（DS検定）リテラシーレベルの直近の合格率は約49％（2026年6月の第13回）です。第2回以降は38〜50％で推移しており、受験者の半数以上が不合格になる試験です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・合格ラインの目安は正答率約76〜80％です。100問のうち76〜80問の正解が必要になる計算です</li>
              <li>・100問を100分で解くため、1問に使える時間は平均60秒です</li>
              <li>・全13回の累計では、約34,550人が受験し、15,491人が合格しました。合格率は44.8％です（当サイト集計）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、データサイエンティスト協会の公表値を集計し、合格率・合格ライン・出題範囲の3つの面から難易度を整理します。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "データサイエンティスト協会「DS検定とは」「過去の実施結果」",
            "IPA「推移表（令和7年度）」",
            "合格率の小数第1位、累計と月別の集計は当サイトが行いました。受験者数は協会の公表値が概数のため、合格率にも誤差があります。",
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

        <section id="rate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">全13回の合格率と合格ラインの推移</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">回</th><th className="border border-slate-200 px-3 py-2 text-left">実施時期</th><th className="border border-slate-200 px-3 py-2 text-right">受験者数</th><th className="border border-slate-200 px-3 py-2 text-right">合格者数</th><th className="border border-slate-200 px-3 py-2 text-right">合格率</th><th className="border border-slate-200 px-3 py-2 text-left">合格ラインの目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">第13回</td><td className="border border-slate-200 px-3 py-2">2026年6月</td><td className="border border-slate-200 px-3 py-2 text-right">約2,220人</td><td className="border border-slate-200 px-3 py-2 text-right">1,083人</td><td className="border border-slate-200 px-3 py-2 text-right">48.8％</td><td className="border border-slate-200 px-3 py-2">約76％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第12回</td><td className="border border-slate-200 px-3 py-2">2026年3月</td><td className="border border-slate-200 px-3 py-2 text-right">約2,400人</td><td className="border border-slate-200 px-3 py-2 text-right">1,001人</td><td className="border border-slate-200 px-3 py-2 text-right">41.7％</td><td className="border border-slate-200 px-3 py-2">約77％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第11回</td><td className="border border-slate-200 px-3 py-2">2025年11月</td><td className="border border-slate-200 px-3 py-2 text-right">約3,560人</td><td className="border border-slate-200 px-3 py-2 text-right">1,529人</td><td className="border border-slate-200 px-3 py-2 text-right">42.9％</td><td className="border border-slate-200 px-3 py-2">約77％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第10回</td><td className="border border-slate-200 px-3 py-2">2025年6月</td><td className="border border-slate-200 px-3 py-2 text-right">約2,200人</td><td className="border border-slate-200 px-3 py-2 text-right">956人</td><td className="border border-slate-200 px-3 py-2 text-right">43.5％</td><td className="border border-slate-200 px-3 py-2">約77％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第9回</td><td className="border border-slate-200 px-3 py-2">2025年3月</td><td className="border border-slate-200 px-3 py-2 text-right">約2,720人</td><td className="border border-slate-200 px-3 py-2 text-right">1,188人</td><td className="border border-slate-200 px-3 py-2 text-right">43.7％</td><td className="border border-slate-200 px-3 py-2">約77％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第8回</td><td className="border border-slate-200 px-3 py-2">2024年11月</td><td className="border border-slate-200 px-3 py-2 text-right">約3,300人</td><td className="border border-slate-200 px-3 py-2 text-right">1,474人</td><td className="border border-slate-200 px-3 py-2 text-right">44.7％</td><td className="border border-slate-200 px-3 py-2">約77％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第7回</td><td className="border border-slate-200 px-3 py-2">2024年6月</td><td className="border border-slate-200 px-3 py-2 text-right">約1,950人</td><td className="border border-slate-200 px-3 py-2 text-right">929人</td><td className="border border-slate-200 px-3 py-2 text-right">47.6％</td><td className="border border-slate-200 px-3 py-2">約77％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第6回</td><td className="border border-slate-200 px-3 py-2">2024年3月</td><td className="border border-slate-200 px-3 py-2 text-right">約2,500人</td><td className="border border-slate-200 px-3 py-2 text-right">1,089人</td><td className="border border-slate-200 px-3 py-2 text-right">43.6％</td><td className="border border-slate-200 px-3 py-2">約79％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第5回</td><td className="border border-slate-200 px-3 py-2">2023年11月</td><td className="border border-slate-200 px-3 py-2 text-right">約3,750人</td><td className="border border-slate-200 px-3 py-2 text-right">1,427人</td><td className="border border-slate-200 px-3 py-2 text-right">38.1％</td><td className="border border-slate-200 px-3 py-2">約79％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第4回</td><td className="border border-slate-200 px-3 py-2">2023年6月</td><td className="border border-slate-200 px-3 py-2 text-right">約3,050人</td><td className="border border-slate-200 px-3 py-2 text-right">1,347人</td><td className="border border-slate-200 px-3 py-2 text-right">44.2％</td><td className="border border-slate-200 px-3 py-2">約79％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第3回</td><td className="border border-slate-200 px-3 py-2">2022年11月</td><td className="border border-slate-200 px-3 py-2 text-right">約2,600人</td><td className="border border-slate-200 px-3 py-2 text-right">1,088人</td><td className="border border-slate-200 px-3 py-2 text-right">41.8％</td><td className="border border-slate-200 px-3 py-2">約79％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第2回</td><td className="border border-slate-200 px-3 py-2">2022年6月</td><td className="border border-slate-200 px-3 py-2 text-right">約2,900人</td><td className="border border-slate-200 px-3 py-2 text-right">1,453人</td><td className="border border-slate-200 px-3 py-2 text-right">50.1％</td><td className="border border-slate-200 px-3 py-2">約80％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第1回</td><td className="border border-slate-200 px-3 py-2">2021年9月</td><td className="border border-slate-200 px-3 py-2 text-right">約1,400人</td><td className="border border-slate-200 px-3 py-2 text-right">927人</td><td className="border border-slate-200 px-3 py-2 text-right">66.2％</td><td className="border border-slate-200 px-3 py-2">約80％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.datascientist.or.jp/dscertification/results/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">データサイエンティスト協会「過去の実施結果」</a>。合格率は、公表された受験者数（概数）と合格者数から当サイトが小数第1位まで計算しました。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>初回を除くと38〜50％で推移</strong>：第1回の66.2％を除く12回の合計では、合格率は43.9％です</li>
            <li><strong>合格ラインはわずかに低下</strong>：正答率の目安は、第1・2回の約80％から、第13回は約76％になりました</li>
            <li><strong>実施月による差は小さい</strong>：第2回以降を月別に集計すると、6月は46.8％、3月は43.0％、11月は41.8％でした。受験者層の違いも影響するため、特定の月が有利とはいえません</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会は、これらの値を「過去参考値」とし、試験問題は各回で少しずつ刷新されると説明しています。合格ラインを固定の点数と考えず、模擬問題では8割以上の正答を目標にすると、過去のすべての回の目安を満たせます。
          </p>
        </section>

        <section id="overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">試験の概要と受験料</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">正式名称</td><td className="border border-slate-200 px-3 py-2">データサイエンティスト検定 リテラシーレベル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">受験資格</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出題形式</td><td className="border border-slate-200 px-3 py-2">選択式・100問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">試験時間</td><td className="border border-slate-200 px-3 py-2">100分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実施方法</td><td className="border border-slate-200 px-3 py-2">全国の試験会場でのCBT方式</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">受験料（税込）</td><td className="border border-slate-200 px-3 py-2">一般11,000円、学生5,500円、大学会員の学生4,400円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合格の有効期間</td><td className="border border-slate-200 px-3 py-2">特に設けていない（合格証に合格年を記載）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">次の結果発表</td><td className="border border-slate-200 px-3 py-2">第14回（2026年11月実施）：2027年1月中旬</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.datascientist.or.jp/dscertification/what/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DS検定とは</a>、<a href="https://www.datascientist.or.jp/faq/faq-645/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">よくあるご質問</a>。受験料は、公式の税抜表示に消費税10％を加えて当サイトが計算しました。第15回以降の日程は、2026年12月30日時点で発表されていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            検定が想定する水準は、協会のスキルレベルで最初の段階に当たる「アシスタント・データサイエンティスト（見習いレベル）」です。協会は受験対象者として、データサイエンティストの初学者、これから目指すビジネスパーソン、大学生や専門学校生などを挙げています。
          </p>
        </section>

        <section id="scope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">難しく感じやすい理由：出題範囲の広さ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            合格ラインが高いことに加えて、出題範囲が統計・プログラミング・ビジネスにまたがることも、難易度に影響します。範囲は次の4領域と、数理・データサイエンス・AI（リテラシーレベル）のモデルカリキュラムを合わせたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">領域</th><th className="border border-slate-200 px-3 py-2 text-left">主な内容</th><th className="border border-slate-200 px-3 py-2 text-left">準備に時間がかかりやすい人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">基盤</td><td className="border border-slate-200 px-3 py-2">データ・AI倫理、論理的思考、データ理解、ITセキュリティ</td><td className="border border-slate-200 px-3 py-2">データを扱う業務の経験がない人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データサイエンス</td><td className="border border-slate-200 px-3 py-2">線形代数・微分積分の基礎、統計、機械学習、深層学習</td><td className="border border-slate-200 px-3 py-2">数学から離れている人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データエンジニアリング</td><td className="border border-slate-200 px-3 py-2">データ収集・加工、SQL、クラウド、生成AI</td><td className="border border-slate-200 px-3 py-2">開発の経験がない人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">価値創造</td><td className="border border-slate-200 px-3 py-2">事業・モデル設計、AIのガバナンス、データの流通・調達、PoCの設計、効果測定</td><td className="border border-slate-200 px-3 py-2">開発や分析の作業が中心の人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">領域と内容は<a href="https://www.datascientist.or.jp/dscertification/what/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の出題範囲</a>をもとに要約しました。右端の列は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会は2025年にスキルチェックリストをver.6に更新し、これにもとづいて出題範囲の一部を変更しています。古い版に対応した教材を使う場合は、公式の試験範囲との違いを確認する必要があります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">他の試験との合格率の比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">試験</th><th className="border border-slate-200 px-3 py-2 text-right">合格率</th><th className="border border-slate-200 px-3 py-2 text-left">集計期間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">情報セキュリティマネジメント試験</td><td className="border border-slate-200 px-3 py-2 text-right">70.0％</td><td className="border border-slate-200 px-3 py-2">令和7年度</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">DS検定 リテラシーレベル</td><td className="border border-slate-200 px-3 py-2 text-right">48.8％</td><td className="border border-slate-200 px-3 py-2">第13回（2026年6月）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ITパスポート試験</td><td className="border border-slate-200 px-3 py-2 text-right">48.6％</td><td className="border border-slate-200 px-3 py-2">令和7年度</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本情報技術者試験</td><td className="border border-slate-200 px-3 py-2 text-right">38.3％</td><td className="border border-slate-200 px-3 py-2">令和7年度</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">応用情報技術者試験</td><td className="border border-slate-200 px-3 py-2 text-right">23.4％</td><td className="border border-slate-200 px-3 py-2">令和7年度</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：データサイエンティスト協会、<a href="https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IPAの推移表（令和7年度）</a>。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            合格率はITパスポート試験に近い値です。ただし、受験者層と出題分野が異なるため、合格率が近いことは同じ難しさを意味しません。DS検定には統計や機械学習の計算・用語が含まれ、必要な準備は受験者の経験によって変わります。G検定や統計検定などとの比較は、<Link href="/knowledge/ai-certifications/" className="text-blue-600 hover:underline">AI資格のおすすめ</Link>でまとめています。
          </p>
        </section>

        <section id="study" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">合格ラインから考える学習の進め方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>公式サイトの模擬問題を解き、4領域のうち正答できない領域を把握する</li>
            <li>正答率が低い領域から学習する。76問以上の正解が目安となるため、1つの領域を全く準備せずに合格することは難しいと考えられる</li>
            <li>統計と機械学習は、用語の暗記だけでなく、簡単な計算や結果の読み取りまで練習する</li>
            <li>SQLやデータ加工は、実際に手を動かして確認する</li>
            <li>1問60秒のペースで100問を解き、時間内に見直しまで終わるかを確かめる</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の模擬問題は2026年6月に更新され、新設された価値創造の領域の問題が4問、解説付きで加わりました。機械学習の用語は、当サイトの<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類</Link>、<Link href="/knowledge/svm/" className="text-blue-600 hover:underline">SVM</Link>、<Link href="/knowledge/ensemble-learning/" className="text-blue-600 hover:underline">アンサンブル学習</Link>でも、実測結果を使って説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DS検定はデータサイエンティストの職に就くための必須資格ではありません。協会の説明では、見習いレベルの実務能力や知識を証明する試験とされています。実務経験の代わりになるものではないため、分析の成果物や業務での活用例と合わせて示す方法が現実的です。仕事内容と求められるスキルは<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>で解説しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>データサイエンティスト協会「DS検定とは」：<a href="https://www.datascientist.or.jp/dscertification/what/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.datascientist.or.jp/dscertification/what/</a></li>
            <li>同「過去の実施結果」：<a href="https://www.datascientist.or.jp/dscertification/results/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.datascientist.or.jp/dscertification/results/</a></li>
            <li>同「試験の合格の有効期間はありますか？」：<a href="https://www.datascientist.or.jp/faq/faq-645/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.datascientist.or.jp/faq/faq-645/</a></li>
            <li>IPA「情報処理技術者試験 推移表（令和7年度）」：<a href="https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "AI資格のおすすめ", href: "/knowledge/ai-certifications/" },
              { name: "SVMとは", href: "/knowledge/svm/" },
              { name: "情報処理技術者試験のレベル", href: "/knowledge/ipa-exam-levels/" },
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
