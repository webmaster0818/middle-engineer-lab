import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "マイクロサービスとは？モノリスとの違い・メリットと課題を、通信時間の実測つきで解説【2026年】";
const DESCRIPTION =
  "マイクロサービスの意味とモノリスとの違いを、提唱者の記事とMicrosoftの公式資料にもとづいてご説明します。関数呼び出しとHTTP通信の時間の実測、サービス数と稼働率の計算から、導入の判断材料を整理しました。";
const URL = "/knowledge/microservices/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "モノリスとの違い" },
  { id: "merit", label: "メリットと課題" },
  { id: "measure", label: "通信時間の実測" },
  { id: "availability", label: "サービスの数と稼働率" },
  { id: "decision", label: "導入が向く場合・向かない場合" },
  { id: "tech", label: "関連する技術と転職での伝え方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "マイクロサービスとAPIの違いは何ですか？",
    a: "マイクロサービスはアプリケーションの分け方、APIは外部から機能を呼び出すための窓口です。マイクロサービス同士は、多くの場合APIを通じて通信します。",
  },
  {
    q: "マイクロサービスの「マイクロ」はどのくらいの大きさですか？",
    a: "行数などの決まった基準はありません。Microsoftは、1つのチームが構築・テスト・デプロイできる十分に小さいものにすると説明しています。細かく分けすぎると、複雑さが増し、性能が下がる場合があります。",
  },
  {
    q: "マイクロサービスにはKubernetesが必要ですか？",
    a: "必須ではありません。ただし、サービスの数が増えると、配置や復旧を自動化する仕組みとして使われることが多くなります。",
  },
  {
    q: "モノリスから移行するべきですか？",
    a: "困りごとによります。公開の待ち時間や負荷の偏りなど、分割で解決する課題がある場合に、境界のはっきりした機能から1つずつ切り出す進め方が検討しやすくなります。",
  },
];

export default function MicroservicesPage() {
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
          { name: "マイクロサービスとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">マイクロサービスとは？モノリスとの違い・メリットと課題</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】マイクロサービスとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>マイクロサービスは、1つのアプリケーションを、業務の機能ごとに分けた小さなサービスの集まりとして作る設計方法です。各サービスは、ほかのサービスと別々にデプロイ（公開）できます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・全体を1つの単位として作る方法は「モノリス」と呼ばれます</li>
              <li>・利点は、サービスごとに変更・公開・拡張ができることです。一方で、通信・データの整合性・運用の難しさが加わります</li>
              <li>・当サイトの実測では、同じ処理でも、関数の呼び出しは約0.08マイクロ秒、HTTP経由では約81マイクロ秒でした</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            マイクロサービスという言葉は、ジェームス・ルイス氏とマーティン・ファウラー氏が2014年3月に公開した記事で広く知られるようになりました。同記事は、厳密な定義はないとしたうえで、共通する特徴を挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、特徴と課題を整理し、通信の影響を簡単なプログラムで確かめます。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "James Lewis・Martin Fowler「Microservices」（2014年）",
            "Martin Fowler「Monolith First」（2015年）",
            "Microsoft Learn「マイクロサービス アーキテクチャ スタイル」",
            "当サイトによる計測（2026年12月22日）",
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

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">モノリスとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">比較項目</th><th className="border border-slate-200 px-3 py-2 text-left">モノリス</th><th className="border border-slate-200 px-3 py-2 text-left">マイクロサービス</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">構成</td><td className="border border-slate-200 px-3 py-2">1つのアプリケーション</td><td className="border border-slate-200 px-3 py-2">業務の機能ごとに分けた複数のサービス</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公開（デプロイ）</td><td className="border border-slate-200 px-3 py-2">全体をまとめて公開</td><td className="border border-slate-200 px-3 py-2">サービスごとに公開</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機能間の呼び出し</td><td className="border border-slate-200 px-3 py-2">同じプロセスの中の関数呼び出し</td><td className="border border-slate-200 px-3 py-2">ネットワーク経由（HTTPやメッセージ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベース</td><td className="border border-slate-200 px-3 py-2">共有することが多い</td><td className="border border-slate-200 px-3 py-2">サービスごとに持つ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">使用する技術</td><td className="border border-slate-200 px-3 py-2">全体でそろえることが多い</td><td className="border border-slate-200 px-3 py-2">サービスごとに選べる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">拡張</td><td className="border border-slate-200 px-3 py-2">アプリケーション全体を増やす</td><td className="border border-slate-200 px-3 py-2">負荷の高いサービスだけを増やす</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">障害の影響</td><td className="border border-slate-200 px-3 py-2">全体が止まる場合がある</td><td className="border border-slate-200 px-3 py-2">適切に設計すれば、一部の停止にとどめられる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Microsoft Learnとファウラー氏の記事をもとに、当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            モノリスは「古い設計」という意味ではありません。モノリスの中でも、機能ごとの境界をはっきり分けて作ることはできます。
          </p>
        </section>

        <section id="merit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">メリットと課題</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">メリット</th><th className="border border-slate-200 px-3 py-2 text-left">課題</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">サービス単位で公開でき、問題が起きたときも戻しやすい</td><td className="border border-slate-200 px-3 py-2">動く部品が増え、システム全体としては複雑になる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">小さなチームが1つのサービスを担当できる</td><td className="border border-slate-200 px-3 py-2">言語や枠組みが増えすぎると、維持が難しくなる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">負荷の高い部分だけを拡張できる</td><td className="border border-slate-200 px-3 py-2">サービス間の通信が増え、待ち時間が問題になることがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">変更の影響範囲を小さくできる</td><td className="border border-slate-200 px-3 py-2">データが分かれるため、整合性を保つ設計が必要になる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Microsoft Learn「マイクロサービス アーキテクチャ スタイル」の利点と課題から主なものを要約しました。左右の項目は、対になるものではありません。</p>
        </section>

        <section id="measure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">通信時間の実測</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            商品番号を受け取って価格を返す同じ処理を、関数として直接呼び出す場合と、HTTPのサービスとして呼び出す場合で比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">呼び出し方</th><th className="border border-slate-200 px-3 py-2 text-right">1回あたりの時間（中央値）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">同じプロセスの関数呼び出し</td><td className="border border-slate-200 px-3 py-2 text-right">約0.083マイクロ秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HTTP（接続を使い回す）</td><td className="border border-slate-200 px-3 py-2 text-right">約81マイクロ秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HTTP（毎回接続する）</td><td className="border border-slate-200 px-3 py-2 text-right">約177マイクロ秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実行（2026年12月22日、Python 3.9.6、macOS・Apple Silicon）。標準ライブラリのhttp.serverとhttp.clientを使い、同じパソコンの中で通信しました。関数は2万回、HTTPは各3,000回の計測を3度行い、中央値はほぼ同じでした。値は環境によって変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1回の81マイクロ秒は、利用者が気付く長さではありません。ただし、同じパソコンの中の通信でも関数呼び出しの約1,000倍です。実際のネットワークではさらに時間がかかるため、<strong>1つの画面を表示するために何十回もサービスを呼び出す設計は避ける</strong>必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            続けて、サービスを停止してから呼び出すと、HTTPでは接続拒否のエラー（ConnectionRefusedError）になり、関数の呼び出しは正常に結果を返しました。通信相手が止まっている場合の処理を書く必要があることも、関数呼び出しとの違いです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# サービスとして呼び出す側（要点のみ）
c = http.client.HTTPConnection("127.0.0.1", port)
c.request("GET", "/price/1")
result = json.loads(c.getresponse().read())

# 関数として呼び出す側
result = price(1)`}</code></pre>
        </section>

        <section id="availability" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サービスの数と稼働率</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ルイス氏とファウラー氏の記事は、同期的な呼び出しが重なると、停止時間が掛け合わさって増えると指摘しています。各サービスの稼働率を99.9％とし、1つの処理がすべてのサービスを順に呼び出す場合を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">呼び出すサービスの数</th><th className="border border-slate-200 px-3 py-2 text-right">全体の稼働率</th><th className="border border-slate-200 px-3 py-2 text-right">30日あたりの停止時間の目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2 text-right">99.90％</td><td className="border border-slate-200 px-3 py-2 text-right">約43分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2 text-right">99.70％</td><td className="border border-slate-200 px-3 py-2 text-right">約2.2時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5</td><td className="border border-slate-200 px-3 py-2 text-right">99.50％</td><td className="border border-slate-200 px-3 py-2 text-right">約3.6時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10</td><td className="border border-slate-200 px-3 py-2 text-right">99.00％</td><td className="border border-slate-200 px-3 py-2 text-right">約7.2時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30</td><td className="border border-slate-200 px-3 py-2 text-right">97.04％</td><td className="border border-slate-200 px-3 py-2 text-right">約21.3時間</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの計算（0.999のサービス数乗）。各サービスの障害が互いに無関係に起こり、1つでも止まると処理全体が失敗する場合の値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この影響を小さくするには、メッセージを使った非同期の通信にする、相手が止まっていても一部の機能を返せるようにする、といった設計が必要です。
          </p>
        </section>

        <section id="decision" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">導入が向く場合・向かない場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ファウラー氏は2015年の記事で、成功した事例のほとんどは大きくなりすぎたモノリスを分割したもので、最初からマイクロサービスで作ったシステムは深刻な問題に陥ったと聞くことが多い、と述べています。そのうえで、新しいアプリケーションはまずモノリスで作る「モノリスファースト」という考え方を紹介しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">向く場合</th><th className="border border-slate-200 px-3 py-2 text-left">向かない場合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">複数のチームが、互いの公開を待たずに開発を進めたい</td><td className="border border-slate-200 px-3 py-2">少人数の1チームで開発している</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機能によって負荷が大きく異なる</td><td className="border border-slate-200 px-3 py-2">業務の境界がまだ固まっていない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自動テスト・自動公開・監視の仕組みがある</td><td className="border border-slate-200 px-3 py-2">公開や監視を手作業で行っている</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">両資料の内容をもとに、当サイトが整理した目安です。</p>
        </section>

        <section id="tech" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する技術と転職での伝え方</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>コンテナ：サービスを環境ごとまとめて動かします（<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerとは</Link>）</li>
            <li>コンテナの管理：多数のコンテナの配置・復旧・拡張を自動化します（<Link href="/skill/kubernetes/" className="text-blue-600 hover:underline">Kubernetesスキルで転職</Link>）</li>
            <li>API：サービス同士の窓口です（<Link href="/knowledge/api/" className="text-blue-600 hover:underline">APIとは</Link>）</li>
            <li>公開の自動化と監視：<Link href="/knowledge/devops/" className="text-blue-600 hover:underline">DevOpsとは</Link>、<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SREとは</Link></li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接では、「マイクロサービスの経験があります」に加えて、サービスをどの境界で分けたか、データの整合性をどう保ったか、障害の原因をどう追ったかを説明できると、経験の深さが伝わります。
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
            <li>James Lewis・Martin Fowler「Microservices」（英語）：<a href="https://martinfowler.com/articles/microservices.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://martinfowler.com/articles/microservices.html</a></li>
            <li>Martin Fowler「Monolith First」（英語）：<a href="https://martinfowler.com/bliki/MonolithFirst.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://martinfowler.com/bliki/MonolithFirst.html</a></li>
            <li>Microsoft Learn「マイクロサービス アーキテクチャ スタイル」：<a href="https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/microservices" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/microservices</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Dockerとは", href: "/knowledge/docker/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "システム設計", href: "/knowledge/system-design/" },
              { name: "DevOpsとは", href: "/knowledge/devops/" },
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
