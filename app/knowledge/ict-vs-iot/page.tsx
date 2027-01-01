import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ICTとIoTの違いとは？関係を法律の条文と白書の用語集計でわかりやすく解説【2027年】";
const DESCRIPTION =
  "ICTとIoTの違いを、デジタル社会形成基本法などの条文で確認し、ICTの中にIoTが含まれる関係を図表で説明します。ITとの使い分け、身近な例での見分け方、情報通信白書5年分の用語の出現回数も掲載しています。";
const URL = "/knowledge/ict-vs-iot/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "ICT・IoT・ITの違いの比較表" },
  { id: "law", label: "法律ではICTとIoTをどう書いているか" },
  { id: "example", label: "同じ場面で見分ける：倉庫の温度管理" },
  { id: "count", label: "情報通信白書5年分でICT・IoT・AIの出現回数を数えた結果" },
  { id: "job", label: "ICTとIoTの仕事の違い" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ICTとIoTは、どちらが広い意味ですか？",
    a: "ICTです。ICTは情報通信技術の全体を指し、IoTはその中で物をインターネットにつなぐ技術や仕組みを指します。",
  },
  {
    q: "スマートフォンはIoT機器ですか？",
    a: "資料によって扱いが異なります。一般には、スマートフォンやパソコンは人が操作する端末として、IoT機器と分けて数えることがあります。台数の統計を見るときは、対象に含まれるかを注記で確認してください。",
  },
  {
    q: "IoTとAIはどう関係しますか？",
    a: "IoTは、物からデータを集め、物を動かす仕組みです。AIは、集めたデータから異常や傾向を見つける場面などで使われます。AIを使わないIoTも、IoTを使わないAIもあります。",
  },
  {
    q: "ICT教育とは何ですか？",
    a: "一般に、学校でパソコンやタブレット、ネットワークなどの情報通信技術を活用する教育を指します。IoTとは別の言葉で、物にセンサーを付けることを意味するものではありません。",
  },
];

export default function IctVsIotPage() {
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
          { name: "ICTとIoTの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ICTとIoTの違いとは？関係を法律の条文と白書の用語集計でわかりやすく解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ICTとIoTの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ICTは「情報通信技術」全体を指す言葉です。IoTは、その中で「物」をインターネットにつなぎ、データを集めて活用する技術や仕組みを指します。つまり、IoTはICTの一部です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ICT：Information and Communication Technology（情報通信技術）</li>
              <li>・IoT：Internet of Things（モノのインターネット）</li>
              <li>・デジタル社会形成基本法の第2条も、IoTの関連技術を「情報通信技術」の1つとして挙げています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            2つは、どちらかを選ぶ関係ではありません。メール、ビデオ会議、クラウドはICTですが、それだけではIoTとは呼びません。工場の機械にセンサーを付けて稼働状況を集める仕組みは、IoTであり、ICTでもあります。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "e-Gov法令検索（デジタル社会形成基本法、官民データ活用推進基本法）、総務省「情報通信白書」、ITU",
            "用語の集計は、令和3年版から令和7年版の白書の概要を対象に当サイトが2027年1月2日に実施",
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

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ICT・IoT・ITの違いの比較表</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">中心になるもの</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ICT</td><td className="border border-slate-200 px-3 py-2">情報通信技術の全体</td><td className="border border-slate-200 px-3 py-2">人や組織の間の情報のやり取りを含む技術全体</td><td className="border border-slate-200 px-3 py-2">メール、ビデオ会議、クラウド、携帯電話網</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IoT</td><td className="border border-slate-200 px-3 py-2">物をインターネットにつなぐ技術・仕組み</td><td className="border border-slate-200 px-3 py-2">物から送られるデータ</td><td className="border border-slate-200 px-3 py-2">センサー付きの機械、見守り機器、スマートメーター</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT</td><td className="border border-slate-200 px-3 py-2">情報技術</td><td className="border border-slate-200 px-3 py-2">コンピューターによる情報の処理</td><td className="border border-slate-200 px-3 py-2">業務システム、データベース、会計ソフト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITとICTは、ほぼ同じ意味で使われることがあります。ICTは「通信」を含む点を強調した言葉で、総務省の資料でよく使われます。企業の求人や部署名では「IT」も広く使われています。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法律ではICTとIoTをどう書いているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IoTの定義に当たる表現は、<a href="https://laws.e-gov.go.jp/law/428AC1000000103" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">官民データ活用推進基本法</a>の第2条第3項にあります。「インターネット・オブ・シングス活用関連技術」を、次のように説明しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            インターネットに多様かつ多数の物が接続されて、それらの物から送信され、又はそれらの物に送信される大量の情報の活用に関する技術
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、<a href="https://laws.e-gov.go.jp/law/503AC0000000035" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">デジタル社会形成基本法</a>の第2条は、AI、IoT、クラウドの関連技術などを挙げたうえで、これらを「はじめとする情報通信技術」と書いています。法律の文章の上でも、IoTは情報通信技術に含まれる技術の1つという関係です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国際電気通信連合（ITU）も、勧告Y.2060でIoTを「情報社会のための世界規模の基盤」とし、相互運用できる情報通信技術に基づいて物をつなぐものと説明しています（当サイトによる要約）。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ場面で見分ける：倉庫の温度管理</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            倉庫の温度管理を例に、どこがIoTに当たるかを整理します。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">作業</th><th className="border border-slate-200 px-3 py-2 text-left">使う仕組み</th><th className="border border-slate-200 px-3 py-2 text-left">IoTか</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">担当者が温度計を読み、表計算ソフトに入力して共有する</td><td className="border border-slate-200 px-3 py-2">パソコン、社内ネットワーク</td><td className="border border-slate-200 px-3 py-2">いいえ（ICTの利用）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">担当者がスマートフォンで温度を入力し、クラウドに保存する</td><td className="border border-slate-200 px-3 py-2">アプリ、クラウド</td><td className="border border-slate-200 px-3 py-2">いいえ（ICTの利用）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">温度センサーが1分ごとに測り、自動でクラウドに送る</td><td className="border border-slate-200 px-3 py-2">センサー、通信、クラウド</td><td className="border border-slate-200 px-3 py-2">はい</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">温度が上限を超えると、自動で空調を強める</td><td className="border border-slate-200 px-3 py-2">センサー、通信、空調の制御</td><td className="border border-slate-200 px-3 py-2">はい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            見分ける目安は、「物が自分でデータを送る、または受け取って動くか」です。人が入力している段階では、クラウドを使っていても、一般にIoTとは呼びません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            データの量も変わります。100個のセンサーが1分ごとに200バイトを送ると、1日で14万4,000件、約28.8MBになります。人の手入力では扱いにくい件数で、保存と集計を自動化する設計が必要になります。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">100個×1,440分×200バイトで計算した仮定の例です。通信のための付加情報は含みません。</p>
        </section>

        <section id="count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信白書5年分でICT・IoT・AIの出現回数を数えた結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の情報通信白書の概要（PDF）から文字を取り出し、用語の出現回数を当サイトが数えました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">白書の版</th><th className="border border-slate-200 px-2 py-2 text-right">ICT</th><th className="border border-slate-200 px-2 py-2 text-right">IoT</th><th className="border border-slate-200 px-2 py-2 text-right">AI</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">令和3年版</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">8</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">2</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">2</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和4年版</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">28</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">2</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和5年版</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">22</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">2</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和6年版</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">1</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">53</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和7年版</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">16</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">1</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">38</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2027年1月2日集計。英字の前後に別の英字が続くもの（NICTなど）は除いています。図の画像に含まれる文字は数えられていません。版ごとに特集の主題とページ数が違うため、回数は注目度そのものを表しません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            概要の中では、IoTの出現は5年とも2回以下でした。ICTは情報通信全体を指す言葉として使われ、令和6年版と令和7年版ではAIの回数がICTを上回っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年版の<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd211100.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">本文</a>は、ICTに端末、ネットワーク、クラウド、データセンター、コンテンツ、セキュリティ、AIなどが含まれると説明しています。世界のICT市場（支出額）は、2024年が約5.02兆ドルです。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ICTとIoTの仕事の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">分野</th><th className="border border-slate-200 px-2 py-2 text-left">主な仕事</th><th className="border border-slate-200 px-2 py-2 text-left">必要になる知識の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">ICT全般</td><td className="border border-slate-200 px-2 py-2">社内システム、ネットワーク、クラウドの構築と運用</td><td className="border border-slate-200 px-2 py-2">OS、ネットワーク、データベース、セキュリティ</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">IoT</td><td className="border border-slate-200 px-2 py-2">センサーや機器の開発、データの収集と分析、現場への導入</td><td className="border border-slate-200 px-2 py-2">上の知識に加え、電子回路、組み込みソフトウェア、無線通信</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            IoTの開発では、機器、通信、クラウド、画面の担当が分かれることが多く、一人ですべてを担うとは限りません。Webやクラウドの経験がある場合は、データを受け取る側から関わる方法があります。機器側の仕事は<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアとは</Link>、IoTの構成要素と機器の台数は<Link href="/knowledge/iot/" className="text-blue-600 hover:underline">IoTとは</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>官民データ活用推進基本法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/428AC1000000103" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/428AC1000000103</a></li>
            <li>デジタル社会形成基本法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/503AC0000000035" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/503AC0000000035</a></li>
            <li>総務省「令和7年版 情報通信白書 ICT市場規模」：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd211100.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd211100.html</a></li>
            <li>総務省「令和7年版 情報通信白書 概要」：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/summary/summary01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/summary/summary01.pdf</a></li>
            <li>総務省「令和6年版 情報通信白書 概要」：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/summary/summary01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/summary/summary01.pdf</a></li>
            <li>総務省「令和5年版 情報通信白書 概要」：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r05/summary/summary01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r05/summary/summary01.pdf</a></li>
            <li>総務省「令和4年版 情報通信白書 概要」：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r04/summary/summary01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r04/summary/summary01.pdf</a></li>
            <li>総務省「令和3年版 情報通信白書 概要」：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r03/summary/summary01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r03/summary/summary01.pdf</a></li>
            <li>ITU「Internet of Things Global Standards Initiative」：<a href="https://www.itu.int/en/ITU-T/gsi/iot/Pages/default.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.itu.int/en/ITU-T/gsi/iot/Pages/default.aspx</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IoTとは", href: "/knowledge/iot/" },
              { name: "エッジAIとは", href: "/knowledge/edge-ai/" },
              { name: "サイバーフィジカルシステムとは", href: "/knowledge/cyber-physical-system/" },
              { name: "組み込みエンジニアとは", href: "/knowledge/embedded-engineer/" },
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
