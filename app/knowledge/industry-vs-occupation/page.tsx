import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "業種と職種の違いとは？IT業界の業種一覧・IT職種の一覧と、業種別の年収目安を公的分類で整理【2026年】";
const DESCRIPTION =
  "業種は勤務先の事業の種類、職種は本人の仕事の種類です。国の産業分類と職業分類をもとに違いを整理し、IT業界の業種、IT職種11種類の一覧、16業種の年収目安、応募書類での書き方をご説明します。";
const URL = "/knowledge/industry-vs-occupation/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "業種と職種の定義の違い" },
  { id: "combination", label: "業種と職種の組み合わせで見るITエンジニアの例" },
  { id: "it-list", label: "IT業界の業種とIT職種の一覧" },
  { id: "salary", label: "業種別の年収目安（16業種の比較）" },
  { id: "job-change", label: "転職活動での使い分け" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "業種と職種の違いを簡単に教えてください。",
    a: "業種は勤務先の事業の種類、職種は自分の仕事の種類です。病院で経理を担当する人は、業種が医療・福祉、職種が経理事務です。",
  },
  {
    q: "システムエンジニアは業種ですか、職種ですか？",
    a: "職種です。業種は勤務先によって変わり、SIerに勤めていれば情報通信業、メーカーに勤めていれば製造業となります。",
  },
  {
    q: "IT業界は業種ではどれに当たりますか？",
    a: "日本標準産業分類では、主に大分類「情報通信業」の中の情報サービス業、インターネット附随サービス業、通信業に当たります。",
  },
  {
    q: "業種と業界の違いは何ですか？",
    a: "業種は統計や求人検索で使われる事業の分類、業界は関連する会社のまとまりを指す慣用的な言葉です。業界に公的な区分はありません。",
  },
  {
    q: "職種と職業の違いは何ですか？",
    a: "公的な分類では「職業」が使われ、求人では同じ意味で「職種」が使われることが多くあります。厚生労働省編職業分類では、IT関連の職業は11の小分類に分かれています。",
  },
];

export default function IndustryVsOccupationPage() {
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
          { name: "業種と職種の違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">業種と職種の違いとは？公的な分類と業種別の年収目安で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】業種と職種の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>業種は「勤務先がどのような事業をしているか」、職種は「自分がどのような仕事をしているか」を表します。たとえば、銀行で社内システムを担当する人は、業種が金融業、職種がシステムエンジニアです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・国の分類では、業種（産業）は20の大分類、職種（職業）は12の大分類に分かれています</li>
              <li>・ソフトウェア作成者の25.1％は、情報通信業以外の業種で働いています（2020年国勢調査・当サイト集計）</li>
              <li>・業種別の年収目安は、電気・ガス業の755.4万円から宿泊・飲食業の402.6万円まで、約1.9倍の差があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            転職サイトの検索条件や会員登録では、「業種」と「職種」を別々に選びます。取り違えると、希望と異なる求人が表示される原因になります。本記事では、総務省と厚生労働省の公的な分類を使って2つの違いを整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職種を変える転職の難しさは<Link href="/knowledge/career-change/" className="text-blue-600 hover:underline">キャリアチェンジとは</Link>、IT職種ごとの仕事内容は<Link href="/knowledge/it-engineer-types/" className="text-blue-600 hover:underline">ITエンジニアの種類一覧</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "総務省 日本標準産業分類（令和5年7月告示）・日本標準職業分類（平成21年12月告示）",
            "厚生労働省編職業分類（令和4年改定）",
            "厚生労働省 令和7年賃金構造基本統計調査",
            "総務省統計局 令和2年国勢調査",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種と職種の定義の違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">業種（産業）</th><th className="border border-slate-200 px-3 py-2 text-left">職種（職業）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">何を表すか</td><td className="border border-slate-200 px-3 py-2">勤務先の事業の種類</td><td className="border border-slate-200 px-3 py-2">本人が行う仕事の種類</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">分類する単位</td><td className="border border-slate-200 px-3 py-2">事業所（会社の拠点ごと）</td><td className="border border-slate-200 px-3 py-2">個人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公的な分類</td><td className="border border-slate-200 px-3 py-2">総務省「日本標準産業分類」（2023年7月告示）</td><td className="border border-slate-200 px-3 py-2">総務省「日本標準職業分類」（2009年12月告示）、厚生労働省編職業分類（2022年改定）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">分類の数</td><td className="border border-slate-200 px-3 py-2">大分類20・中分類99・小分類536・細分類1,473</td><td className="border border-slate-200 px-3 py-2">大分類12・中分類74・小分類329（日本標準職業分類）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">例</td><td className="border border-slate-200 px-3 py-2">情報通信業、製造業、金融業・保険業</td><td className="border border-slate-200 px-3 py-2">プログラマー、営業職、経理事務</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「日本標準産業分類」「日本標準職業分類」、ハローワークインターネットサービス。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本標準産業分類は、産業を「財又はサービスの生産と供給において類似した経済活動を統合したもの」と定義し、事業所の主要な経済活動で分類します。日本標準職業分類は、個人が行う仕事を分類するもので、勤務先の産業とは独立に設けられています。そのため、同じ職種の人がさまざまな業種で働いています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「業界」は公的な分類ではなく、関連する会社のまとまりを指す慣用的な言葉です。「IT業界」は、多くの場合、情報通信業のうち情報サービス業やインターネット附随サービス業に当たる会社を指して使われます。
          </p>
        </section>

        <section id="combination" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種と職種の組み合わせで見るITエンジニアの例</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">仕事の例</th><th className="border border-slate-200 px-3 py-2 text-left">業種</th><th className="border border-slate-200 px-3 py-2 text-left">職種</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">SIerで顧客のシステムを開発する</td><td className="border border-slate-200 px-3 py-2">情報通信業（情報サービス業）</td><td className="border border-slate-200 px-3 py-2">システムエンジニア</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自動車メーカーで車載ソフトを開発する</td><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2">組み込みエンジニア</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">銀行で社内システムを企画・運用する</td><td className="border border-slate-200 px-3 py-2">金融業・保険業</td><td className="border border-slate-200 px-3 py-2">社内SE</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT企業で自社サービスを販売する</td><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2">営業職</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT企業で給与計算を担当する</td><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2">人事・労務の事務職</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成の例です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省統計局の2020年国勢調査を当サイトが集計したところ、ソフトウェア作成者38万9,760人のうち、情報通信業で働く人は74.9％でした。残る25.1％は、製造業（11.9％）、学術研究・専門・技術サービス業（4.0％）、卸売業・小売業（3.4％）などに勤めています。求人を探す際に業種を「IT・通信」だけに絞ると、約4分の1の勤務先が候補から外れる可能性があります。業種別の詳しい人数は<Link href="/knowledge/programmer-employers/" className="text-blue-600 hover:underline">プログラマーの就職先</Link>に掲載しています。
          </p>
        </section>

        <section id="it-list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT業界の業種とIT職種の一覧</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">IT業界に当たる主な業種（日本標準産業分類）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">中分類</th><th className="border border-slate-200 px-3 py-2 text-left">小分類・細分類の例</th><th className="border border-slate-200 px-3 py-2 text-left">当てはまる会社の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">37 通信業</td><td className="border border-slate-200 px-3 py-2">固定電気通信業、移動電気通信業</td><td className="border border-slate-200 px-3 py-2">通信会社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">39 情報サービス業</td><td className="border border-slate-200 px-3 py-2">ソフトウェア業（受託開発、組込み、パッケージ、ゲーム）、情報処理・提供サービス業</td><td className="border border-slate-200 px-3 py-2">SIer、ソフトウェア会社、ゲーム会社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40 インターネット附随サービス業</td><td className="border border-slate-200 px-3 py-2">インターネット附随サービス業</td><td className="border border-slate-200 px-3 py-2">検索・ポータルサイト、クラウドサービスの会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">分類名は総務省「日本標準産業分類（令和5年7月告示）分類項目表」、会社の例は当サイト整理です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">IT職種（厚生労働省編職業分類の11区分）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">職種名</th><th className="border border-slate-200 px-3 py-2 text-left">例として挙げられている職業</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">開発</td><td className="border border-slate-200 px-3 py-2">ソフトウェア開発技術者（WEB・オープン系）</td><td className="border border-slate-200 px-3 py-2">システムエンジニア（WEBサイト開発・業務用システム）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発</td><td className="border border-slate-200 px-3 py-2">ソフトウェア開発技術者（組込・制御系）</td><td className="border border-slate-200 px-3 py-2">システムエンジニア（組込、IoT）、ファームウェア開発技術者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発</td><td className="border border-slate-200 px-3 py-2">プログラマー</td><td className="border border-slate-200 px-3 py-2">ソフトウェアプログラマー、HTMLコーダー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発</td><td className="border border-slate-200 px-3 py-2">その他（ソフトウェア開発）</td><td className="border border-slate-200 px-3 py-2">テストエンジニアなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発以外</td><td className="border border-slate-200 px-3 py-2">ITコンサルタント</td><td className="border border-slate-200 px-3 py-2">システムコンサルタント、情報セキュリティコンサルタント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発以外</td><td className="border border-slate-200 px-3 py-2">ITシステム設計技術者</td><td className="border border-slate-200 px-3 py-2">システムアーキテクト、システムエンジニア（基盤システム）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発以外</td><td className="border border-slate-200 px-3 py-2">ITプロジェクトマネージャ</td><td className="border border-slate-200 px-3 py-2">プロジェクトマネージャ（システム開発）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発以外</td><td className="border border-slate-200 px-3 py-2">ITシステム運用管理者</td><td className="border border-slate-200 px-3 py-2">サーバー管理者、システム運用管理者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発以外</td><td className="border border-slate-200 px-3 py-2">ITヘルプデスク</td><td className="border border-slate-200 px-3 py-2">社内ヘルプデスク、社内サポートデスク</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発以外</td><td className="border border-slate-200 px-3 py-2">通信ネットワーク技術者</td><td className="border border-slate-200 px-3 py-2">ネットワークエンジニア、サーバーエンジニア（構築・設定）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発以外</td><td className="border border-slate-200 px-3 py-2">その他（ソフトウェア開発を除く）</td><td className="border border-slate-200 px-3 py-2">AIエンジニア、データエンジニア、セキュリティエンジニア（脆弱性診断）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ハローワークインターネットサービス「02 研究・技術の職業」（2026年12月22日確認）。ハローワークの求人は、この分類で検索できます。</p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種別の年収目安（16業種の比較）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            業種による年収の違いを、厚生労働省の賃金構造基本統計調査（令和7年）から当サイトが算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-right">順位</th><th className="border border-slate-200 px-3 py-2 text-left">業種</th><th className="border border-slate-200 px-3 py-2 text-right">年収目安</th><th className="border border-slate-200 px-3 py-2 text-right">平均勤続年数</th><th className="border border-slate-200 px-3 py-2 text-right">産業計との比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">電気・ガス・熱供給・水道業</td><td className="border border-slate-200 px-3 py-2 text-right">755.4万円</td><td className="border border-slate-200 px-3 py-2 text-right">17.6年</td><td className="border border-slate-200 px-3 py-2 text-right">1.38</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">金融業・保険業</td><td className="border border-slate-200 px-3 py-2 text-right">723.9万円</td><td className="border border-slate-200 px-3 py-2 text-right">14.6年</td><td className="border border-slate-200 px-3 py-2 text-right">1.33</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2">学術研究、専門・技術サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">714.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">12.1年</td><td className="border border-slate-200 px-3 py-2 text-right">1.31</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">668.4万円</td><td className="border border-slate-200 px-3 py-2 text-right">12.3年</td><td className="border border-slate-200 px-3 py-2 text-right">1.23</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2">鉱業、採石業、砂利採取業</td><td className="border border-slate-200 px-3 py-2 text-right">648.4万円</td><td className="border border-slate-200 px-3 py-2 text-right">13.9年</td><td className="border border-slate-200 px-3 py-2 text-right">1.19</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2">教育、学習支援業</td><td className="border border-slate-200 px-3 py-2 text-right">598.0万円</td><td className="border border-slate-200 px-3 py-2 text-right">11.7年</td><td className="border border-slate-200 px-3 py-2 text-right">1.10</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">7</td><td className="border border-slate-200 px-3 py-2">建設業</td><td className="border border-slate-200 px-3 py-2 text-right">592.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">13.7年</td><td className="border border-slate-200 px-3 py-2 text-right">1.09</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2">不動産業、物品賃貸業</td><td className="border border-slate-200 px-3 py-2 text-right">592.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">10.7年</td><td className="border border-slate-200 px-3 py-2 text-right">1.09</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">9</td><td className="border border-slate-200 px-3 py-2">卸売業、小売業</td><td className="border border-slate-200 px-3 py-2 text-right">562.0万円</td><td className="border border-slate-200 px-3 py-2 text-right">14.5年</td><td className="border border-slate-200 px-3 py-2 text-right">1.03</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">553.6万円</td><td className="border border-slate-200 px-3 py-2 text-right">15.3年</td><td className="border border-slate-200 px-3 py-2 text-right">1.01</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2">複合サービス事業</td><td className="border border-slate-200 px-3 py-2 text-right">516.5万円</td><td className="border border-slate-200 px-3 py-2 text-right">16.8年</td><td className="border border-slate-200 px-3 py-2 text-right">0.95</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">12</td><td className="border border-slate-200 px-3 py-2">運輸業、郵便業</td><td className="border border-slate-200 px-3 py-2 text-right">506.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">12.9年</td><td className="border border-slate-200 px-3 py-2 text-right">0.93</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">13</td><td className="border border-slate-200 px-3 py-2">医療、福祉</td><td className="border border-slate-200 px-3 py-2 text-right">478.8万円</td><td className="border border-slate-200 px-3 py-2 text-right">9.9年</td><td className="border border-slate-200 px-3 py-2 text-right">0.88</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">14</td><td className="border border-slate-200 px-3 py-2">生活関連サービス業、娯楽業</td><td className="border border-slate-200 px-3 py-2 text-right">431.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">10.6年</td><td className="border border-slate-200 px-3 py-2 text-right">0.79</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">15</td><td className="border border-slate-200 px-3 py-2">サービス業（他に分類されないもの）</td><td className="border border-slate-200 px-3 py-2 text-right">426.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">9.3年</td><td className="border border-slate-200 px-3 py-2 text-right">0.78</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">16</td><td className="border border-slate-200 px-3 py-2">宿泊業、飲食サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">402.6万円</td><td className="border border-slate-200 px-3 py-2 text-right">9.6年</td><td className="border border-slate-200 px-3 py-2 text-right">0.74</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">年収目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイト算出）。産業計は545.6万円です。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表（企業規模10人以上・男女計・学歴計・全年齢）。年齢や職種の構成は業種ごとに異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査で職種別に見ると、ITエンジニアの中でも差があります。年収を上げる転職では、「職種は変えずに業種を変える」「業種は変えずに職種を変える」の両方を比べると選択肢が広がります。職種別の順位は<Link href="/knowledge/high-paying-jobs-ranking/" className="text-blue-600 hover:underline">給料が高い仕事ランキング</Link>に掲載しています。
          </p>
        </section>

        <section id="job-change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職活動での使い分け</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">場面</th><th className="border border-slate-200 px-3 py-2 text-left">書くこと・選ぶこと</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">転職サイトの検索</td><td className="border border-slate-200 px-3 py-2">職種を先に決め、業種は広めに選びます。社内SEを希望する場合は、製造・金融・小売なども含めます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職務経歴書</td><td className="border border-slate-200 px-3 py-2">会社概要の欄に業種（事業内容）、職務内容の欄に職種と担当範囲を分けて書きます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">志望動機</td><td className="border border-slate-200 px-3 py-2">業種を選ぶ理由（事業への関心）と、職種を選ぶ理由（生かせる経験）を分けて伝えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">エージェントとの面談</td><td className="border border-slate-200 px-3 py-2">「職種は変えたくないが、業種は問わない」のように、優先順位を伝えます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の組み合わせは、業種・職種を変えるかどうかで4通りあります。どちらも変えない転職は経験をそのまま生かせ、両方を変える転職は、生かせる経験の説明がより重要になります。職務経歴書の書き方は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">エンジニアの職務経歴書</Link>、共通して生かせる力の整理は<Link href="/knowledge/portable-skills/" className="text-blue-600 hover:underline">転職に役立つスキル</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月22日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省「日本標準産業分類（令和5年7月告示）」：<a href="https://www.soumu.go.jp/toukei_toukatsu/index/seido/sangyo/R05index.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/toukei_toukatsu/index/seido/sangyo/R05index.htm</a></li>
            <li>総務省「日本標準産業分類 各分類項目別の数」：<a href="https://www.soumu.go.jp/main_content/000890285.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000890285.pdf</a></li>
            <li>総務省「日本標準産業分類 一般原則」：<a href="https://www.soumu.go.jp/main_content/000889542.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000889542.pdf</a></li>
            <li>総務省「日本標準職業分類 一般原則」：<a href="https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/gen_h21.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/gen_h21.htm</a></li>
            <li>ハローワークインターネットサービス「厚生労働省編職業分類」：<a href="https://www.hellowork.mhlw.go.jp/info/mhlw_job_dictionary.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/info/mhlw_job_dictionary.html</a></li>
            <li>ハローワークインターネットサービス「02 研究・技術の職業」：<a href="https://www.hellowork.mhlw.go.jp/info/mhlw_job_dictionary_02.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/info/mhlw_job_dictionary_02.html</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業大分類 第1表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4</a></li>
            <li>総務省統計局「令和2年国勢調査 抽出詳細集計 第11-1表」（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266808" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266808</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ITエンジニアの種類一覧", href: "/knowledge/it-engineer-types/" },
              { name: "プログラマーの就職先", href: "/knowledge/programmer-employers/" },
              { name: "キャリアチェンジとは", href: "/knowledge/career-change/" },
              { name: "業界別のエンジニア年収", href: "/salary/industry-salary/" },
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
