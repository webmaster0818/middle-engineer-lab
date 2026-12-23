import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Kubernetesとは｜Dockerとの違い・仕組み・サポート期限【2026年】";
const DESCRIPTION =
  "Kubernetes（K8s）とは、多数のコンテナの配置・起動・復旧・増減を自動で管理する仕組みです。Dockerとの違い、構成要素、できないこと、版ごとのサポート期限、AWSとAzureでの期限と費用を公式資料で整理しました。";
const URL = "/knowledge/kubernetes/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "docker", label: "Dockerとの違い" },
  { id: "features", label: "Kubernetesでできること" },
  { id: "components", label: "仕組みと構成要素" },
  { id: "support", label: "版ごとのサポート期限" },
  { id: "cost", label: "更新を先延ばしにした場合の費用" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Kubernetesの読み方は何ですか？",
    a: "「クバネティス」「クーベネティス」などと読まれ、日本語の表記は統一されていません。略称はK8sです。",
  },
  {
    q: "Dockerがあれば、Kubernetesは不要ですか？",
    a: "1台のサーバーで少数のコンテナを動かす場合は、DockerやDocker Composeで足りることがあります。複数のサーバーで多数のコンテナを止めずに運用する場合に、Kubernetesの利点が大きくなります。",
  },
  {
    q: "Kubernetesは無料ですか？",
    a: "ソフトウェアはオープンソースのため無料です。サーバーの費用と、クラウドの管理サービスを使う場合は管理料金がかかります。",
  },
  {
    q: "Kubernetesの更新は、どのくらいの頻度で必要ですか？",
    a: "新しい版は約4か月ごとに公開され、1つの版のサポートは約14か月です。少なくとも年に1回程度の更新を計画しておく必要があります。",
  },
];

export default function KubernetesPage() {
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
          { name: "Kubernetesとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Kubernetesとは｜できること・Dockerとの違い・仕組み</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Kubernetesとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Kubernetes（クバネティスなどと読みます）とは、多数のコンテナを複数のサーバーに配置し、起動・復旧・増減を自動で管理するオープンソースの仕組みです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Dockerは主にコンテナを作って動かす道具、Kubernetesは動いている多数のコンテナを管理する仕組みです。</li>
              <li>・略称の「K8s」は、Kとsの間に8文字あることに由来します。</li>
              <li>・1つの版のサポートは約14か月です。導入後も、年に1回程度は版の更新が必要になります。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            Kubernetesは、Googleが2014年にオープンソースとして公開しました。名称は、操舵手やパイロットを意味するギリシャ語に由来します。Googleが社内で使っていたコンテナ管理システム「Borg」の経験が生かされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは仕組みと運用上の期限を中心に説明します。年収や求人は<Link href="/skill/kubernetes/" className="text-blue-600 hover:underline">Kubernetesエンジニアの転職ガイド</Link>、資格は<Link href="/cert/cka/" className="text-blue-600 hover:underline">CKAの解説</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "Kubernetes公式ドキュメント・リリース情報",
            "Amazon EKS ユーザーガイド・料金ページ",
            "Microsoft Learn（AKS）",
            "Stack Overflow Developer Survey 2025",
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

        <section id="docker" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Dockerとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            両者は競合する製品ではなく、担当する範囲が異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Docker</th><th className="border border-slate-200 px-3 py-2 text-left">Kubernetes</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">主な役割</td><td className="border border-slate-200 px-3 py-2">コンテナの作成と実行</td><td className="border border-slate-200 px-3 py-2">多数のコンテナの配置と管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対象の規模</td><td className="border border-slate-200 px-3 py-2">1台のパソコンやサーバーから</td><td className="border border-slate-200 px-3 py-2">複数のサーバー（クラスター）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">停止したコンテナ</td><td className="border border-slate-200 px-3 py-2">再起動の設定が可能</td><td className="border border-slate-200 px-3 py-2">再起動に加え、入れ替えや別のサーバーへの配置も行う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アクセスの振り分け</td><td className="border border-slate-200 px-3 py-2">別の仕組みと組み合わせる</td><td className="border border-slate-200 px-3 py-2">標準の機能に含まれる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学習の順番</td><td className="border border-slate-200 px-3 py-2">先に学ぶ</td><td className="border border-slate-200 px-3 py-2">コンテナを理解した後に学ぶ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Kubernetes公式ドキュメントなどをもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンテナそのものの説明は<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerの解説</Link>にまとめています。
          </p>
        </section>

        <section id="features" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Kubernetesでできること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメントに挙げられている機能のうち、主なものは次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>負荷分散</strong>：コンテナへのアクセスが多い場合に、通信を振り分けます。</li>
            <li><strong>ロールアウトとロールバック</strong>：あるべき状態を記述すると、制御された速さで実際の状態を近づけます。</li>
            <li><strong>自己修復</strong>：処理に失敗したコンテナを再起動し、応答しないコンテナを入れ替えます。</li>
            <li><strong>水平スケーリング</strong>：CPUの使用率などに応じて、数を増減します。</li>
            <li><strong>配置の最適化</strong>：必要なCPUとメモリの宣言をもとに、サーバーへ割り当てます。</li>
            <li><strong>機密情報と構成の管理</strong>：パスワードや鍵を、コンテナイメージを作り直さずに更新できます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            特徴は、手順ではなく「あるべき状態」を記述する点です。例えば「このコンテナを3つ動かす」と宣言すると、1つ停止した場合にKubernetesが不足分を補います。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Kubernetesに含まれないもの</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメントは、ソースコードのビルド、データベースなどのミドルウェア、ログ収集や監視の標準ツールは提供しないと説明しています。導入するだけで運用に必要なものがすべてそろうわけではありません。
          </p>
        </section>

        <section id="components" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕組みと構成要素</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Kubernetesの一式は「クラスター」と呼ばれ、全体を管理するコントロールプレーンと、コンテナを動かすノードで構成されます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">場所</th><th className="border border-slate-200 px-3 py-2 text-left">構成要素</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">コントロールプレーン</td><td className="border border-slate-200 px-3 py-2">kube-apiserver</td><td className="border border-slate-200 px-3 py-2">操作の受付口となるAPIを提供する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コントロールプレーン</td><td className="border border-slate-200 px-3 py-2">etcd</td><td className="border border-slate-200 px-3 py-2">クラスターの全データを保存する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コントロールプレーン</td><td className="border border-slate-200 px-3 py-2">kube-scheduler</td><td className="border border-slate-200 px-3 py-2">Podを動かすノードを決める</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コントロールプレーン</td><td className="border border-slate-200 px-3 py-2">kube-controller-manager</td><td className="border border-slate-200 px-3 py-2">状態を監視し、あるべき状態に近づける</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ノード</td><td className="border border-slate-200 px-3 py-2">kubelet</td><td className="border border-slate-200 px-3 py-2">Podとその中のコンテナが動いていることを確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ノード</td><td className="border border-slate-200 px-3 py-2">kube-proxy（任意）</td><td className="border border-slate-200 px-3 py-2">通信の規則を管理する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ノード</td><td className="border border-slate-200 px-3 py-2">コンテナランタイム</td><td className="border border-slate-200 px-3 py-2">コンテナを実行する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Kubernetes公式「Kubernetes Components」。Podは、1つ以上のコンテナをまとめた配置の単位です。</p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">版ごとのサポート期限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月16日に公開された1.38を含め、現在サポートされている版は4つです。公開日から終了日までの日数は当サイトで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">公開日</th><th className="border border-slate-200 px-3 py-2 text-left">サポート終了日</th><th className="border border-slate-200 px-3 py-2 text-right">公開から終了まで</th><th className="border border-slate-200 px-3 py-2 text-right">12月24日時点の残り</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1.38</td><td className="border border-slate-200 px-3 py-2">2026年12月16日</td><td className="border border-slate-200 px-3 py-2">2028年2月28日</td><td className="border border-slate-200 px-3 py-2 text-right">439日</td><td className="border border-slate-200 px-3 py-2 text-right">431日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.37</td><td className="border border-slate-200 px-3 py-2">2026年8月26日</td><td className="border border-slate-200 px-3 py-2">2027年10月28日</td><td className="border border-slate-200 px-3 py-2 text-right">428日</td><td className="border border-slate-200 px-3 py-2 text-right">308日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.36</td><td className="border border-slate-200 px-3 py-2">2026年4月22日</td><td className="border border-slate-200 px-3 py-2">2027年6月28日</td><td className="border border-slate-200 px-3 py-2 text-right">432日</td><td className="border border-slate-200 px-3 py-2 text-right">186日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.35</td><td className="border border-slate-200 px-3 py-2">2025年12月17日</td><td className="border border-slate-200 px-3 py-2">2027年2月28日</td><td className="border border-slate-200 px-3 py-2 text-right">438日</td><td className="border border-slate-200 px-3 py-2 text-right">66日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Kubernetes公式のリリース情報（2026年12月24日取得）をもとに当サイトで計算。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この4つの版の公開間隔は126日・126日・112日で、約4か月ごとに新しい版が出ています。サポートは約14か月のため、更新を見送れるのは2〜3回分です。1.35を使っている場合は、2027年2月28日までに更新する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウドの管理サービスを使う場合は、期限が別に定められています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Amazon EKS</th><th className="border border-slate-200 px-3 py-2 text-left">Azure Kubernetes Service（AKS）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1.37の提供開始</td><td className="border border-slate-200 px-3 py-2">2026年10月1日</td><td className="border border-slate-200 px-3 py-2">2026年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.37の標準サポート終了</td><td className="border border-slate-200 px-3 py-2">2027年12月1日</td><td className="border border-slate-200 px-3 py-2">2027年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">延長した場合の終了</td><td className="border border-slate-200 px-3 py-2">2028年12月1日（延長サポート）</td><td className="border border-slate-200 px-3 py-2">2028年10月（LTS）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Amazon EKS ユーザーガイド、Microsoft Learn（いずれも2026年12月24日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            EKSの提供開始は、1.32から1.37までの6つの版で、本家の公開から36〜43日後でした。最新版の機能をすぐに使えるとは限りません。
          </p>
        </section>

        <section id="cost" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">更新を先延ばしにした場合の費用</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Amazon EKSの管理料金は、標準サポート中が1クラスター1時間あたり0.10ドル、延長サポート中が0.60ドルです。1か月を730時間として計算すると、次のようになります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">期間</th><th className="border border-slate-200 px-3 py-2 text-right">1時間あたり</th><th className="border border-slate-200 px-3 py-2 text-right">1か月あたり</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">標準サポート（14か月）</td><td className="border border-slate-200 px-3 py-2 text-right">0.10ドル</td><td className="border border-slate-200 px-3 py-2 text-right">73ドル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">延長サポート（12か月）</td><td className="border border-slate-200 px-3 py-2 text-right">0.60ドル</td><td className="border border-slate-200 px-3 py-2 text-right">438ドル</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Amazon EKS の料金ページをもとに当サイトで計算。サーバー（EC2など）の料金は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ版を26か月使い続けた場合、管理料金の合計は6,278ドルです。標準サポートの料金のまま26か月使った場合の1,898ドルと比べて、4,380ドル多くなります。延長サポートの期限までに更新しない場合、EKSではその時点でサポートされている最も古い版へ自動で更新されます。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年の開発者調査では、Kubernetesを使用したと答えた人は回答者全体の28.5%、職業として開発を行う人では30.1%でした。前提となるDockerと比べると利用者は少なく、運用の経験は業務を通じて得ることが多い技術です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、コンテナの数が少ないサービスでは、Kubernetesの運用の手間が利点を上回る場合があります。面接では、使用した経験に加えて、導入した理由、版の更新方法、障害時の対応を説明できると、実務の範囲が伝わります。関連する職種は<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SRE</Link>と<Link href="/knowledge/devops/" className="text-blue-600 hover:underline">DevOps</Link>で紹介しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月24日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Kubernetes公式 概要：<a href="https://kubernetes.io/ja/docs/concepts/overview/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kubernetes.io/ja/docs/concepts/overview/</a></li>
            <li>Kubernetes公式 Kubernetes Components（英語）：<a href="https://kubernetes.io/docs/concepts/overview/components/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kubernetes.io/docs/concepts/overview/components/</a></li>
            <li>Kubernetes公式 リリース（英語）：<a href="https://kubernetes.io/releases/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kubernetes.io/releases/</a></li>
            <li>Kubernetes公式 Patch Releases（英語）：<a href="https://kubernetes.io/releases/patch-releases/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kubernetes.io/releases/patch-releases/</a></li>
            <li>Kubernetes公式ブログ Borg（英語）：<a href="https://kubernetes.io/blog/2015/04/borg-predecessor-to-kubernetes/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kubernetes.io/blog/2015/04/borg-predecessor-to-kubernetes/</a></li>
            <li>Amazon EKS バージョンのライフサイクル（英語）：<a href="https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html</a></li>
            <li>Amazon EKS の料金：<a href="https://aws.amazon.com/jp/eks/pricing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/eks/pricing/</a></li>
            <li>Microsoft Learn AKS のサポート対象バージョン（英語）：<a href="https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions</a></li>
            <li>Stack Overflow Developer Survey 2025（英語）：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Dockerとは", href: "/knowledge/docker/" },
              { name: "Kubernetesエンジニアの転職ガイド", href: "/skill/kubernetes/" },
              { name: "CKAは転職に効くか", href: "/cert/cka/" },
              { name: "マイクロサービスとは", href: "/knowledge/microservices/" },
              { name: "SREとは", href: "/knowledge/sre/" },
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
