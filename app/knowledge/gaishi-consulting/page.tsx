import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "外資系コンサルとは｜戦略系・総合系・IT系の種類と主要6社の日本法人を公式情報で比較【2026年】";
const DESCRIPTION =
  "外資系コンサルの種類（戦略系・総合系・IT系）を整理し、BCG・アクセンチュア・日本IBM・A.T. カーニーなど主要6社の日本法人の設立・人員・拠点を各社公式サイトで確認して表にしました。年収の公的統計と選考の流れも掲載しています。";
const URL = "/knowledge/gaishi-consulting/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "types", label: "外資系コンサルの種類（一般的な呼び方）" },
  { id: "firms", label: "主要6社の日本法人の公式情報（当サイト作成の比較表）" },
  { id: "salary", label: "外資系コンサルの年収（公式・公的データの有無）" },
  { id: "selection", label: "選考の特徴（公式サイトに掲載されている流れ）" },
  { id: "engineer", label: "エンジニアの仕事・転職との関係" },
  { id: "method", label: "本記事の調査方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "外資系コンサルの「戦略系」「総合系」に公式の定義はありますか？",
    a: "公的な定義はありません。戦略系・総合系・IT系は業界で使われる一般的な呼び方です。総務省の日本標準産業分類では、コンサルティング会社は「7281 経営コンサルタント業」にまとめられています。",
  },
  {
    q: "外資系コンサルの日本法人の社員数はどのくらいですか？",
    a: "2026年12月23日に当サイトが確認した範囲では、アクセンチュア株式会社が約31,000人（2026年9月1日時点）、A.T. カーニー株式会社が約330名と公式サイトに記載していました。BCG、日本IBM、アーサー・ディ・リトル、ローランド・ベルガーは、確認したページに日本の人員数の記載がありませんでした。",
  },
  {
    q: "外資系コンサルの年収は公表されていますか？",
    a: "本記事で確認した主要6社の会社概要・採用ページには、平均年収の記載はありませんでした。参考として、令和7年賃金構造基本統計調査の「その他の経営・金融・保険専門職業従事者」（男女計・企業規模計）では、月のきまって支給する現金給与額が742.6千円、年間賞与その他特別給与額が2,435.2千円です。ただし、外資系コンサルの社員だけを集計した値ではありません。",
  },
  {
    q: "外資系コンサルの選考ではケース面接がありますか？",
    a: "BCGは採用ページで、スキル面接、ケース面接、チーム面接の順に選考ステップを掲載しています。ケース面接は「クライアント対応職については」と書かれており、職種によって異なります。アクセンチュアは書類選考と2～3回の面接（応募部門により異なる）、ポジションによってWebテストと記載しています。",
  },
];

export default function GaishiConsultingPage() {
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
          { name: "外資系コンサルとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">外資系コンサルとは｜種類と主要6社の日本法人の公式情報</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】外資系コンサルとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>外資系コンサルとは、海外に本拠を置くコンサルティングファームの日本法人・日本オフィスを指す通称で、一般に「戦略系」「総合系」「IT系」などに分けて呼ばれます。ただし、この分け方に公的な定義はありません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトが2026年12月23日に各社の日本の公式サイトで確認したところ、日本の人員数を公表していたのはアクセンチュア（約31,000人）とA.T. カーニー（約330名）の2社でした。</li>
              <li>・主要6社の確認した会社概要・採用ページには、平均年収の記載はありませんでした。参考値として、賃金構造基本統計調査の職種別の値を掲載しています。</li>
              <li>・選考では、BCGが「ケース面接」を選考ステップとして公式に掲載しています。BIG4（デロイト・PwC・KPMG・EY）の詳細は<Link href="/knowledge/consulting-big4/" className="text-blue-600 hover:underline">コンサルのBIG4とは</Link>でご説明しています。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「外資系コンサル」は、海外に本社を置くコンサルティングファームの日本拠点を指して使われる言葉です。法律や統計で定められた用語ではなく、総務省の日本標準産業分類でも、コンサルティング会社は「7281 経営コンサルタント業」という1つの分類にまとめられています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、外資系コンサルの一般的な分類を整理したうえで、主要6社の日本法人について、各社の日本の公式サイトに記載されている設立年・人員数・拠点を当サイトで1つの表にまとめました。あわせて、年収の公的統計の参考値、公式に掲載されている選考の流れ、エンジニア経験との関係をご説明します。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "各社の日本の公式サイト（会社概要・採用ページ）",
            "日本IBM 会社経歴書（2026年11月1日現在）",
            "厚生労働省「令和7年賃金構造基本統計調査」",
            "総務省「日本標準産業分類（令和5年7月告示）」",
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

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">外資系コンサルの種類（一般的な呼び方）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            外資系コンサルの「戦略系」「総合系」「IT系」といった分け方は、転職市場や報道で使われる<strong>一般的な呼び方</strong>です。公的な定義はなく、総務省の日本標準産業分類（令和5年7月告示・第14回改定）でも、コンサルティング会社は小分類「728 経営コンサルタント業、純粋持株会社」の細分類「7281 経営コンサルタント業」に含まれ、戦略系・総合系などの区別はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、各社が公式サイトで自社をどう説明しているかを手がかりに、次のように整理しています。1社が複数の領域を手がけることも多いため、あくまで目安としてご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">一般的な呼び方</th><th className="border border-slate-200 px-3 py-2 text-left">主な支援内容の目安</th><th className="border border-slate-200 px-3 py-2 text-left">本記事で扱う例（公式サイトの自己紹介）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">戦略系</td><td className="border border-slate-200 px-3 py-2">経営戦略・事業戦略など、経営層の意思決定の支援が中心</td><td className="border border-slate-200 px-3 py-2">BCG（「経営戦略コンサルティングファーム」）、A.T. カーニー（「経営コンサルティング会社」）、アーサー・ディ・リトル（「経営コンサルティングファーム」）、ローランド・ベルガー（事業内容の記載なし。日本オフィスのページで経営コンサルティングの相談を案内）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">総合系</td><td className="border border-slate-200 px-3 py-2">戦略から業務改革・システム導入・運用まで幅広く支援</td><td className="border border-slate-200 px-3 py-2">アクセンチュア、BIG4の国内コンサルティング法人（<Link href="/knowledge/consulting-big4/" className="text-blue-600 hover:underline">コンサルのBIG4とは</Link>を参照）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT系</td><td className="border border-slate-200 px-3 py-2">IT戦略、システム導入、テクノロジー活用の支援が中心</td><td className="border border-slate-200 px-3 py-2">IBM Consulting（「ビジネス戦略、テクノロジー・コンサルティング、システム導入、マネージド・サービスを提供」）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「日本標準産業分類（令和5年7月告示）分類項目表」、各社公式サイト（2026年12月23日確認）。分類は当サイトによる整理で、各社がこの区分を名乗っているわけではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国内資本のコンサルティング会社やITコンサルタントの仕事内容は、<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>でご説明しています。
          </p>
        </section>

        <section id="firms" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要6社の日本法人の公式情報（当サイト作成の比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月23日に、各社の日本の公式サイト（会社概要・オフィス紹介・採用サイト）を当サイトで確認し、日本法人の名称、日本での開始年、日本の人員数、日本の拠点を1つの表にまとめました。ページに記載がない項目は「記載なし」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ファーム</th><th className="border border-slate-200 px-3 py-2 text-left">日本の法人名など</th><th className="border border-slate-200 px-3 py-2 text-left">日本での開始（公式記載）</th><th className="border border-slate-200 px-3 py-2 text-left">日本の人員（公式記載）</th><th className="border border-slate-200 px-3 py-2 text-left">日本の拠点（公式記載）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ボストン コンサルティング グループ（BCG）</td><td className="border border-slate-200 px-3 py-2">BCG Japan（確認したページに法人名の記載なし）</td><td className="border border-slate-200 px-3 py-2">「2026年に創立60周年」</td><td className="border border-slate-200 px-3 py-2">記載なし（グローバル従業員数33,500）</td><td className="border border-slate-200 px-3 py-2">東京・名古屋・大阪・京都・福岡</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アクセンチュア</td><td className="border border-slate-200 px-3 py-2">アクセンチュア株式会社</td><td className="border border-slate-200 px-3 py-2">1962年 事務所開設、1995年12月 設立</td><td className="border border-slate-200 px-3 py-2">約31,000人（2026年9月1日時点）</td><td className="border border-slate-200 px-3 py-2">主要拠点：北海道・宮城・福島・群馬・東京・愛知・京都・大阪・福岡・熊本</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IBM（IBM Consulting）</td><td className="border border-slate-200 px-3 py-2">日本アイ・ビー・エム株式会社</td><td className="border border-slate-200 px-3 py-2">1937年6月17日 設立</td><td className="border border-slate-200 px-3 py-2">記載なし（会社概要・会社経歴書に従業員数の記載なし）</td><td className="border border-slate-200 px-3 py-2">事業所31カ所（2026年11月1日現在）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">A.T. カーニー（Kearney）</td><td className="border border-slate-200 px-3 py-2">A.T. カーニー株式会社</td><td className="border border-slate-200 px-3 py-2">1972年</td><td className="border border-slate-200 px-3 py-2">約330名（基準日の明記なし）</td><td className="border border-slate-200 px-3 py-2">東京（港区赤坂）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アーサー・ディ・リトル（ADL）</td><td className="border border-slate-200 px-3 py-2">アーサー・ディ・リトル・ジャパン株式会社</td><td className="border border-slate-200 px-3 py-2">1978年 設立</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">東京（港区東新橋）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ローランド・ベルガー</td><td className="border border-slate-200 px-3 py-2">株式会社ローランド・ベルガー</td><td className="border border-slate-200 px-3 py-2">1991年（「アジアで初めての拠点として開設」）</td><td className="border border-slate-200 px-3 py-2">記載なし（グローバル社員数3,500名）</td><td className="border border-slate-200 px-3 py-2">東京（港区虎ノ門）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.bcg.com/ja-jp/offices/tokyo/default" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">BCG 東京オフィス</a>・<a href="https://www.bcg.com/ja-jp/about/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">BCGについて</a>・<a href="https://careers.bcg.com/jp/ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">BCG Japan 採用サイト</a>、<a href="https://www.accenture.com/jp-ja/about/company-index" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">アクセンチュア 会社概要</a>、<a href="https://www.ibm.com/jp-ja/about/japan" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">日本IBM 会社概要</a>・<a href="https://www.ibm.com/downloads/documents/jp-ja/115dcc7f0f363739" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">日本IBM 会社経歴書（PDF）</a>、<a href="https://www.jp.kearney.com/about-us/corporate-profile" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">A.T. カーニー 会社概要</a>、<a href="https://www.adlittle.com/jp-ja/about-us/locations/tokyo" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ADL 東京オフィス</a>、<a href="https://www.rolandberger.com/ja/locations/japan/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ローランド・ベルガー 日本オフィス</a>（いずれも2026年12月23日確認）。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">表を見るときの注意</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>事業の範囲が違います。</strong>アクセンチュアと日本IBMはコンサルティング以外の事業も行う会社で、人員数・事業所数はコンサルティング部門だけの数ではありません。日本IBMの会社概要の事業内容は「情報システムに関わる製品、サービスの提供」です。</li>
            <li><strong>基準日が違います。</strong>アクセンチュアは2026年9月1日時点、日本IBMの会社経歴書は2026年11月1日現在と明記されていますが、A.T. カーニーの日本の従業員数には基準日の明記がありませんでした。</li>
            <li><strong>グローバルの数値と日本の数値は別物です。</strong>BCGとローランド・ベルガーは、確認したページに日本の人員数の記載がなく、グローバルの人数だけが掲載されていました。</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">この表に含めていないファーム</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            マッキンゼー・アンド・カンパニーとベイン・アンド・カンパニーは、2026年12月23日に当サイトの確認環境から公式サイトを取得できなかったため（mckinsey.comは応答なし、bain.comはセキュリティ確認画面のみ表示）、公式情報を確認できた6社だけを表に掲載しています。BIG4の国内コンサルティング法人（合同会社デロイト トーマツ、PwCコンサルティング合同会社、KPMGコンサルティング株式会社、EYストラテジー・アンド・コンサルティング株式会社）の人員・設立・拠点は、<Link href="/knowledge/consulting-big4/" className="text-blue-600 hover:underline">コンサルのBIG4とは</Link>で比較しています。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">外資系コンサルの年収（公式・公的データの有無）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが確認した主要6社の会社概要・採用ページには、平均年収の記載はありませんでした。そのため、本記事では各社の年収を推測して掲載することはしていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            参考として、厚生労働省「賃金構造基本統計調査」（令和7年）の職種別の表から、コンサルタントを含みうる職種「その他の経営・金融・保険専門職業従事者」の値を掲載します。この職種は業種を問わず集計されており、外資系コンサルの社員だけの値ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分（男女計）</th><th className="border border-slate-200 px-3 py-2 text-right">平均年齢</th><th className="border border-slate-200 px-3 py-2 text-right">きまって支給する現金給与額（月）</th><th className="border border-slate-200 px-3 py-2 text-right">年間賞与その他特別給与額</th><th className="border border-slate-200 px-3 py-2 text-right">年収の目安（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">企業規模計（10人以上）</td><td className="border border-slate-200 px-3 py-2 text-right">39.4歳</td><td className="border border-slate-200 px-3 py-2 text-right">742.6千円</td><td className="border border-slate-200 px-3 py-2 text-right">2,435.2千円</td><td className="border border-slate-200 px-3 py-2 text-right">約1,135万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">35.9歳</td><td className="border border-slate-200 px-3 py-2 text-right">1,000.7千円</td><td className="border border-slate-200 px-3 py-2 text-right">3,416.7千円</td><td className="border border-slate-200 px-3 py-2 text-right">約1,543万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100～999人</td><td className="border border-slate-200 px-3 py-2 text-right">40.0歳</td><td className="border border-slate-200 px-3 py-2 text-right">489.3千円</td><td className="border border-slate-200 px-3 py-2 text-right">1,234.1千円</td><td className="border border-slate-200 px-3 py-2 text-right">約711万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10～99人</td><td className="border border-slate-200 px-3 py-2 text-right">46.0歳</td><td className="border border-slate-200 px-3 py-2 text-right">616.3千円</td><td className="border border-slate-200 px-3 py-2 text-right">2,374.0千円</td><td className="border border-slate-200 px-3 py-2 text-right">約977万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表「職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」（e-Stat statInfId=000040421116、<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">e-Stat</a>）。年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出し、1万円未満を四捨五入しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            上場しているITコンサルティング企業の有価証券報告書に記載された平均年間給与は<Link href="/salary/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントの年収</Link>で、外資系IT企業のエンジニア職の年収データは<Link href="/salary/gaishi-ranking/" className="text-blue-600 hover:underline">外資ITエンジニア年収ランキング</Link>でご説明しています。
          </p>
        </section>

        <section id="selection" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考の特徴（公式サイトに掲載されている流れ）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各社の採用ページに掲載されている中途採用の選考の流れのうち、2026年12月23日に確認できた内容は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ファーム</th><th className="border border-slate-200 px-3 py-2 text-left">公式サイトに記載された選考の内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">BCG</td><td className="border border-slate-200 px-3 py-2">Step 1 応募 → Step 2 スキル面接 → Step 3 ケース面接 → Step 4 チーム面接。ケース面接について「クライアント対応職については、ケース面接にて問題解決力と分析力を評価します」と記載</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アクセンチュア</td><td className="border border-slate-200 px-3 py-2">書類選考の後に面接。「面接は２～３回を予定していますが、応募部門によって回数は異なります」「ポジションによってはWebテストも実施しています」と記載。選考期間は「目安としては1～2か月程度」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">A.T. カーニー</td><td className="border border-slate-200 px-3 py-2">ケース・インタビューを「コンサルタントがクライアントの立場で、或る問題を提示しその解決策の提言を求めるシミュレーションを行うインタビュー」と説明</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アーサー・ディ・リトル</td><td className="border border-slate-200 px-3 py-2">採用サイトに「ケース面接」の準備のページを設け、プラクティス・ケース・ガイドを紹介</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://careers.bcg.com/jp/ja/interview-process" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">BCG 面接について</a>、<a href="https://www.accenture.com/jp-ja/careers/explore-careers/area-of-interest/journey-to-accenture" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">アクセンチュア 入社までの流れ</a>、<a href="https://www.jp.kearney.com/working-here/case-interview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">A.T. カーニー ケースインタビュー</a>、<a href="https://www.adlittle.com/jp-ja/careers/%E9%9D%A2%E6%8E%A5%E3%81%AE%E6%BA%96%E5%82%99/case-interview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ADL ケース面接</a>（2026年12月23日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ケース面接の進め方と各社の公式の対策資料は、<Link href="/knowledge/case-interview/" className="text-blue-600 hover:underline">ケース面接とは</Link>でまとめています。BCGの公式ページには「クライアント対応職については」と書かれており、すべての職種でケース面接があるとは限らない点にご注意ください。
          </p>
        </section>

        <section id="engineer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            外資系コンサルには、コンサルタント職だけでなく、技術職の募集もあります。2026年12月23日に当サイトが確認した公式の掲載は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>BCG X（BCGのテクノロジー部門）</strong>：採用ページで「3,000人以上のトップクラスのテクノロジスト、デザイナー、そして起業家精神を持つ人材を結集」と説明し、Data Scientist、Forward Deployed AI Engineer、AI Product Manager、AI Experience Designerの4職種を紹介しています。</li>
            <li><strong>IBM Consulting</strong>：「150,000人以上のコンサルタントが175以上の国々のお客様にサービスを提供する」と説明しています。日本IBMの会社経歴書の役員一覧には「コンサルティング事業本部」が記載されています。</li>
            <li><strong>アクセンチュア</strong>：日本の社員数は約31,000人（2026年9月1日時点）で、東京以外にも北海道・宮城・福島・群馬・愛知・京都・大阪・福岡・熊本を主要拠点として掲載しています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム開発の経験は、IT系・総合系のファームのシステム導入や技術職の募集と結びつきやすい一方、戦略系のコンサルタント職ではケース面接で問題解決力が評価されるなど、求められるものが異なります。どちらを目指すかで準備の内容が変わるため、応募前に各社の募集要項で職種と選考の流れをご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアからコンサルタントへの転職の進め方は<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからコンサルタントへの転職</Link>、日系企業から外資系企業へ移る際の注意点は<Link href="/career/domestic-to-foreign/" className="text-blue-600 hover:underline">日系から外資系IT企業への転職ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="method" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">本記事の調査方法</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>2026年12月23日に、各社の日本の公式サイト（会社概要、オフィス紹介、採用サイト）と日本IBMの会社経歴書（PDF）を取得し、法人名・開始年・人員数・拠点の記載を確認しました。</li>
            <li>数値はページの記載をそのまま転記し、記載がない項目は「記載なし」としました。推計による補完はしていません。</li>
            <li>年収の参考値は、e-Statで公開されている令和7年賃金構造基本統計調査の職種別の表（statInfId=000040421116）から当サイトが算出しました。</li>
            <li>公式サイトを取得できなかったファーム（マッキンゼー・アンド・カンパニー、ベイン・アンド・カンパニー）は表に含めていません。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            各社の会社概要や採用情報は更新されることがあります。最新の情報は各社の公式サイトでご確認ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>BCG 東京オフィス（BCG Japan オフィス一覧）：<a href="https://www.bcg.com/ja-jp/offices/tokyo/default" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bcg.com/ja-jp/offices/tokyo/default</a></li>
            <li>BCG「BCGについて」：<a href="https://www.bcg.com/ja-jp/about/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bcg.com/ja-jp/about/overview</a></li>
            <li>BCG Japan 採用サイト：<a href="https://careers.bcg.com/jp/ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://careers.bcg.com/jp/ja</a></li>
            <li>BCG Japan 採用サイト「BCG X」：<a href="https://careers.bcg.com/jp/ja/japan-bcgx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://careers.bcg.com/jp/ja/japan-bcgx</a></li>
            <li>BCG Japan 採用サイト「面接について」：<a href="https://careers.bcg.com/jp/ja/interview-process" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://careers.bcg.com/jp/ja/interview-process</a></li>
            <li>アクセンチュア 会社概要：<a href="https://www.accenture.com/jp-ja/about/company-index" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.accenture.com/jp-ja/about/company-index</a></li>
            <li>アクセンチュア「入社までの流れ」：<a href="https://www.accenture.com/jp-ja/careers/explore-careers/area-of-interest/journey-to-accenture" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.accenture.com/jp-ja/careers/explore-careers/area-of-interest/journey-to-accenture</a></li>
            <li>日本IBM「IBMおよび日本IBMについて」（会社概要）：<a href="https://www.ibm.com/jp-ja/about/japan" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ibm.com/jp-ja/about/japan</a></li>
            <li>日本IBM 会社経歴書（PDF）：<a href="https://www.ibm.com/downloads/documents/jp-ja/115dcc7f0f363739" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ibm.com/downloads/documents/jp-ja/115dcc7f0f363739</a></li>
            <li>IBM「ビジネス・コンサルティング・サービス」：<a href="https://www.ibm.com/jp-ja/consulting" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ibm.com/jp-ja/consulting</a></li>
            <li>A.T. カーニー 会社概要：<a href="https://www.jp.kearney.com/about-us/corporate-profile" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jp.kearney.com/about-us/corporate-profile</a></li>
            <li>A.T. カーニー「ケースインタビュー」：<a href="https://www.jp.kearney.com/working-here/case-interview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jp.kearney.com/working-here/case-interview</a></li>
            <li>アーサー・ディ・リトル 東京オフィス：<a href="https://www.adlittle.com/jp-ja/about-us/locations/tokyo" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.adlittle.com/jp-ja/about-us/locations/tokyo</a></li>
            <li>アーサー・ディ・リトル「ケース面接」：<a href="https://www.adlittle.com/jp-ja/careers/%E9%9D%A2%E6%8E%A5%E3%81%AE%E6%BA%96%E5%82%99/case-interview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.adlittle.com/jp-ja/careers/%E9%9D%A2%E6%8E%A5%E3%81%AE%E6%BA%96%E5%82%99/case-interview</a></li>
            <li>ローランド・ベルガー 日本オフィス「企業情報」：<a href="https://www.rolandberger.com/ja/locations/japan/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rolandberger.com/ja/locations/japan/about</a></li>
            <li>総務省「日本標準産業分類（令和5年7月告示）分類項目表」（PDF）：<a href="https://www.soumu.go.jp/main_content/000890407.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000890407.pdf</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」職種 第1表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "コンサルのBIG4とは｜国内コンサル法人の比較", href: "/knowledge/consulting-big4/" },
              { name: "ケース面接とは", href: "/knowledge/case-interview/" },
              { name: "ITコンサルタントとは", href: "/knowledge/it-consultant/" },
              { name: "ITコンサルタントの年収", href: "/salary/it-consultant/" },
              { name: "エンジニアからコンサルタントへの転職", href: "/career/engineer-to-consultant/" },
              { name: "日系から外資系IT企業への転職ガイド", href: "/career/domestic-to-foreign/" },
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
