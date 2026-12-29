import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "情報処理技術者試験のレベル一覧｜全13区分のレベル1〜4と合格率、2027年度の新制度での変更点【2026年】";
const DESCRIPTION =
  "情報処理技術者試験のレベル1〜4を、全13区分の一覧表で整理します。各レベルの定義、令和7年度の合格率（IPA統計）、ITスキル標準の7段階との関係、2027年度に始まる新しい試験制度での変更点をIPAの資料で確認しました。";
const URL = "/knowledge/ipa-exam-levels/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "全13区分のレベルと合格率の一覧" },
  { id: "definition", label: "レベル1〜4の定義" },
  { id: "itss", label: "ITスキル標準（ITSS）の7段階との関係" },
  { id: "new", label: "2027年度からの新制度での変更点" },
  { id: "choose", label: "レベルをもとにした受験の順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "基本情報技術者試験はITSSのレベルいくつですか？",
    a: "レベル2です。基本的な知識とスキルを持ち、要求された作業の一部を独力で遂行できる水準とされています。情報セキュリティマネジメント試験も同じレベル2です。",
  },
  {
    q: "応用情報技術者試験に合格するとレベル3と認められますか？",
    a: "ITスキル標準の概要編は、応用情報技術者試験の合格によって、レベル3で期待される必要最低限の能力に到達していると見なせるとしています。企業での処遇や等級は、各社の制度によって異なります。",
  },
  {
    q: "レベル5以上の試験はありますか？",
    a: "ありません。情報処理技術者試験での対応はレベル4までで、レベル5以上は業務経験や面談などをもとに各企業が判断するとされています。",
  },
  {
    q: "2027年度以降、合格した現行の資格は無効になりますか？",
    a: "IPAの案内に、現行制度の合格が無効になるという記載はありません。現行制度などの合格情報を登録し、活用できる仕組みの構築が進められています。",
  },
  {
    q: "レベルが高い試験ほど合格率は低くなりますか？",
    a: "全体としてはその傾向がありますが、例外があります。令和7年度は、レベル2の情報セキュリティマネジメント試験の合格率（70.0％）が、レベル1のITパスポート試験（48.6％）を上回りました。",
  },
];

export default function IpaExamLevelsPage() {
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
          { name: "情報処理技術者試験のレベル" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">情報処理技術者試験のレベル一覧｜全13区分のレベル1〜4と合格率、新制度での変更点</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】情報処理技術者試験のレベル</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>情報処理技術者試験は4段階に分かれます。ITパスポート試験がレベル1、情報セキュリティマネジメント試験と基本情報技術者試験がレベル2、応用情報技術者試験がレベル3、高度試験と情報処理安全確保支援士試験がレベル4に当たります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・レベルは、ITスキル標準（ITSS）などに共通する7段階のうち、下から4段階を指します。レベル5以上に対応する試験はありません</li>
              <li>・レベルの数字は合格率の低さの順番ではありません。令和7年度の合格率は、レベル1のITパスポート試験が48.6％、レベル2の情報セキュリティマネジメント試験が70.0％でした</li>
              <li>・応用情報技術者試験と高度試験は2026年度で終了し、2027年度からは8区分の新しい制度に移行します</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、IPAの試験要綱と統計資料をもとに、現行の全13区分のレベルを1つの表にまとめ、2027年度からの新制度との関係を整理します。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "IPA「試験要綱 Ver.1.5.7」「新試験制度の試験要綱 Ver.2.1.0」「推移表（令和7年度）」",
            "経済産業省・IPA「ITスキル標準V3 2011 概要編」",
            "全13区分のレベルと合格率の一覧、新旧制度の対応表は当サイトが作成しました。",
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">全13区分のレベルと合格率の一覧</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            現行制度の全区分を、レベル順に並べました。合格率は、IPAが公表している令和7年度の受験者数と合格者数にもとづく値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">試験区分</th><th className="border border-slate-200 px-3 py-2 text-left">レベル</th><th className="border border-slate-200 px-3 py-2 text-right">令和7年度の受験者数</th><th className="border border-slate-200 px-3 py-2 text-right">合格者数</th><th className="border border-slate-200 px-3 py-2 text-right">合格率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ITパスポート試験（IP）</td><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2 text-right">271,352人</td><td className="border border-slate-200 px-3 py-2 text-right">132,012人</td><td className="border border-slate-200 px-3 py-2 text-right">48.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報セキュリティマネジメント試験（SG）</td><td className="border border-slate-200 px-3 py-2">2</td><td className="border border-slate-200 px-3 py-2 text-right">45,924人</td><td className="border border-slate-200 px-3 py-2 text-right">32,141人</td><td className="border border-slate-200 px-3 py-2 text-right">70.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本情報技術者試験（FE）</td><td className="border border-slate-200 px-3 py-2">2</td><td className="border border-slate-200 px-3 py-2 text-right">147,186人</td><td className="border border-slate-200 px-3 py-2 text-right">56,370人</td><td className="border border-slate-200 px-3 py-2 text-right">38.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">応用情報技術者試験（AP）</td><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2 text-right">82,668人</td><td className="border border-slate-200 px-3 py-2 text-right">19,319人</td><td className="border border-slate-200 px-3 py-2 text-right">23.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ITストラテジスト試験（ST）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">5,586人</td><td className="border border-slate-200 px-3 py-2 text-right">836人</td><td className="border border-slate-200 px-3 py-2 text-right">15.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">システムアーキテクト試験（SA）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">3,963人</td><td className="border border-slate-200 px-3 py-2 text-right">616人</td><td className="border border-slate-200 px-3 py-2 text-right">15.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プロジェクトマネージャ試験（PM）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">8,511人</td><td className="border border-slate-200 px-3 py-2 text-right">1,219人</td><td className="border border-slate-200 px-3 py-2 text-right">14.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ネットワークスペシャリスト試験（NW）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">11,948人</td><td className="border border-slate-200 px-3 py-2 text-right">2,126人</td><td className="border border-slate-200 px-3 py-2 text-right">17.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベーススペシャリスト試験（DB）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">9,769人</td><td className="border border-slate-200 px-3 py-2 text-right">1,796人</td><td className="border border-slate-200 px-3 py-2 text-right">18.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">エンベデッドシステムスペシャリスト試験（ES）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">1,156人</td><td className="border border-slate-200 px-3 py-2 text-right">177人</td><td className="border border-slate-200 px-3 py-2 text-right">15.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ITサービスマネージャ試験（SM）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">2,002人</td><td className="border border-slate-200 px-3 py-2 text-right">295人</td><td className="border border-slate-200 px-3 py-2 text-right">14.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">システム監査技術者試験（AU）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">2,245人</td><td className="border border-slate-200 px-3 py-2 text-right">362人</td><td className="border border-slate-200 px-3 py-2 text-right">16.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報処理安全確保支援士試験（SC）</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2 text-right">35,342人</td><td className="border border-slate-200 px-3 py-2 text-right">7,333人</td><td className="border border-slate-200 px-3 py-2 text-right">20.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IPAの推移表（令和7年度）</a>、<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005u03-att/youkou_ver1_5_7.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">試験要綱Ver.1.5.7</a>。応用情報技術者試験と情報処理安全確保支援士試験は春期と秋期の合計です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            レベル4の9区分の合格率は14.3〜20.7％に収まっています。一方、レベル2の2区分には31.7ポイントの差があります。同じレベルでも、対象者や出題範囲が異なるため、難しさが同じとは限りません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITパスポート試験については、現行の試験要綱にレベルの記載がありません。ITスキル標準の概要編では、レベル1に「エントリ試験」が対応する図が示されており、本記事ではこれをもとにレベル1としています。
          </p>
        </section>

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">レベル1〜4の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            試験要綱は、レベルを「人材に必要とされる能力及び果たすべき役割（貢献）の程度によって定義する」としています。各レベルの定義は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">レベル</th><th className="border border-slate-200 px-3 py-2 text-left">試験要綱の定義の要点</th><th className="border border-slate-200 px-3 py-2 text-left">仕事での目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2">情報技術に携わる者に必要な最低限の基礎的知識がある</td><td className="border border-slate-200 px-3 py-2">指導を受けて作業を遂行できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2</td><td className="border border-slate-200 px-3 py-2">基本的知識・スキルがある</td><td className="border border-slate-200 px-3 py-2">要求された作業の一部を独力で遂行できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2">応用的知識・スキルがある</td><td className="border border-slate-200 px-3 py-2">要求された作業をすべて独力で遂行できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">高度な知識・スキルがある</td><td className="border border-slate-200 px-3 py-2">経験や実績にもとづいて作業を指示でき、後進の育成に応用できる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005u03-att/youkou_ver1_5_7.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">試験要綱Ver.1.5.7</a>のレベルの定義。表は当サイトが要約しました。</p>
        </section>

        <section id="itss" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITスキル標準（ITSS）の7段階との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITスキル標準は、IT人材の能力を7段階で示す国の指標です。試験で判定できる範囲は、レベルによって次のように異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ITSSのレベル</th><th className="border border-slate-200 px-3 py-2 text-left">位置づけ</th><th className="border border-slate-200 px-3 py-2 text-left">判定の方法</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1〜3</td><td className="border border-slate-200 px-3 py-2">指導を受ける段階から、独力で作業を遂行できる段階まで</td><td className="border border-slate-200 px-3 py-2">基本的に試験の合格で判定する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">独力で課題の発見と解決をリードする</td><td className="border border-slate-200 px-3 py-2">試験の合格と業務経験などで判定する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5</td><td className="border border-slate-200 px-3 py-2">企業内のハイエンドプレーヤ</td><td className="border border-slate-200 px-3 py-2">業務経験や面談などで企業が判断する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6</td><td className="border border-slate-200 px-3 py-2">国内のハイエンドプレーヤ</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7</td><td className="border border-slate-200 px-3 py-2">世界で通用するプレーヤ</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024840.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ITスキル標準V3 2011 概要編</a>。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            レベル4に関しては注意が必要です。試験要綱は、高度試験の合格を「レベル4の前提要件」と位置づけています。概要編も、合格によって「当該レベルの入り口に立った」と見なすとしており、実務の成果を示す「達成度指標」と合わせた評価を求めています。高度試験の合格だけで、レベル4の人材と認められるわけではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職種ごとの達成度指標の例は、<Link href="/knowledge/it-architect/" className="text-blue-600 hover:underline">ITアーキテクトのキャリアパス</Link>で紹介しています。
          </p>
        </section>

        <section id="new" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2027年度からの新制度での変更点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月22日に関係する省令の改正などが公布され、2027年4月以降は新しい試験制度に移行します。区分は13から8に再編されます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">IPAの分類</th><th className="border border-slate-200 px-3 py-2 text-left">新制度の試験区分</th><th className="border border-slate-200 px-3 py-2 text-left">開始時期の見込み</th><th className="border border-slate-200 px-3 py-2 text-left">現行制度との関係</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">リテラシー</td><td className="border border-slate-200 px-3 py-2">ITパスポート試験</td><td className="border border-slate-200 px-3 py-2">2027年4月</td><td className="border border-slate-200 px-3 py-2">出題分野を3分野に再整理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本的スキル</td><td className="border border-slate-200 px-3 py-2">情報セキュリティマネジメント試験</td><td className="border border-slate-200 px-3 py-2">2027年4月</td><td className="border border-slate-200 px-3 py-2">一部変更</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本的スキル</td><td className="border border-slate-200 px-3 py-2">基本情報技術者試験</td><td className="border border-slate-200 px-3 py-2">2027年4月</td><td className="border border-slate-200 px-3 py-2">一部変更</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本的スキル</td><td className="border border-slate-200 px-3 py-2">データマネジメント試験</td><td className="border border-slate-200 px-3 py-2">2027年秋以降</td><td className="border border-slate-200 px-3 py-2">新設</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的スキル</td><td className="border border-slate-200 px-3 py-2">高度情報技術マネジメント試験</td><td className="border border-slate-200 px-3 py-2">2027年秋以降</td><td className="border border-slate-200 px-3 py-2">応用情報と高度試験を再編して新設</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的スキル</td><td className="border border-slate-200 px-3 py-2">高度情報技術データ・AI試験</td><td className="border border-slate-200 px-3 py-2">2027年秋以降</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的スキル</td><td className="border border-slate-200 px-3 py-2">高度情報技術システム試験</td><td className="border border-slate-200 px-3 py-2">2027年秋以降</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的スキル</td><td className="border border-slate-200 px-3 py-2">情報処理安全確保支援士試験</td><td className="border border-slate-200 px-3 py-2">2027年秋以降</td><td className="border border-slate-200 px-3 py-2">出題形式などを変更</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IPAの新制度の案内</a>（2026年12月22日公開）。開始時期は現時点の見込みとされています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで新制度の試験要綱Ver.2.1.0の本文を検索したところ、現行の要綱にある「レベル対応」の欄は見当たりませんでした（2026年12月30日時点）。新制度の説明では「リテラシー」「基本的スキル」「専門的スキル」という3つの分類が使われています。応用情報技術者試験が担っていたレベル3に相当する独立した区分も設けられていません。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">レベルをもとにした受験の順番</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>IT業務が初めての場合</strong>：ITパスポート試験（レベル1）で用語と全体像を学び、開発職を目指すなら基本情報技術者試験（レベル2）に進みます</li>
            <li><strong>利用部門で情報管理を担当する場合</strong>：情報セキュリティマネジメント試験（レベル2）が、利用部門の情報セキュリティリーダーを対象としています</li>
            <li><strong>開発や運用の実務経験がある場合</strong>：下位の試験に合格していなくても上位の試験を受けられます。経験のある分野の高度試験から検討する方法もあります</li>
            <li><strong>現行の応用情報・高度試験を受けたい場合</strong>：2026年度後期試験が最後の機会です</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">2026年度後期試験</th><th className="border border-slate-200 px-3 py-2 text-left">申込受付期間</th><th className="border border-slate-200 px-3 py-2 text-left">試験の実施期間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">応用情報技術者試験</td><td className="border border-slate-200 px-3 py-2">2027年1月27日〜2月16日</td><td className="border border-slate-200 px-3 py-2">科目A：2月6日〜19日／科目B：3月3日〜15日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高度試験（PM・DB・ES・AU）</td><td className="border border-slate-200 px-3 py-2">2027年2月3日〜27日</td><td className="border border-slate-200 px-3 py-2">科目A：2月20日〜3月2日／科目B：3月16日〜28日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報処理安全確保支援士試験</td><td className="border border-slate-200 px-3 py-2">2027年2月3日〜27日</td><td className="border border-slate-200 px-3 py-2">科目A：2月20日〜3月2日／科目B：3月16日〜28日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IPAの2026年度の実施期間</a>。受験手数料は7,500円です。日程は変更される場合があるため、申込前に公式ページをご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITストラテジスト・システムアーキテクト・ネットワークスペシャリスト・ITサービスマネージャの4区分は前期に実施され、2026年度の試験期間は終了しています。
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
            <li>IPA「試験要綱 Ver.1.5.7」（現行制度・2026年12月22日）：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005u03-att/youkou_ver1_5_7.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005u03-att/youkou_ver1_5_7.pdf</a></li>
            <li>IPA「新試験制度の試験要綱 Ver.2.1.0」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f00000061ay-att/shiken_youkou_ver2_1_0.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f00000061ay-att/shiken_youkou_ver2_1_0.pdf</a></li>
            <li>IPA「情報処理技術者試験及び情報処理安全確保支援士試験 2027年度以降の試験制度について」（2026年12月22日公開）：<a href="https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html</a></li>
            <li>IPA「情報処理技術者試験 推移表（令和7年度）」：<a href="https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx</a></li>
            <li>経済産業省・IPA「ITスキル標準V3 2011 1部：概要編」（2018年8月27日改訂）：<a href="https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024840.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024840.pdf</a></li>
            <li>IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間」：<a href="https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT資格の比較", href: "/cert/compare/" },
              { name: "基本情報技術者試験", href: "/cert/basic-info/" },
              { name: "応用情報技術者試験", href: "/cert/applied-info/" },
              { name: "AI資格のおすすめ", href: "/knowledge/ai-certifications/" },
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
