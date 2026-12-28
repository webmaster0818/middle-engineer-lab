import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "OpenStackとは？構成要素・AWSやKubernetesとの違い・バージョンの保守状況を公式資料で解説【2026年】";
const DESCRIPTION =
  "OpenStackは、自社のサーバーでAWSのようなクラウド環境を作るためのオープンソースソフトウェアです。主要コンポーネントの役割、AWS・Kubernetesとの違い、2026.2までの34リリースの保守状況、試すための最小構成を公式資料で整理しました。";
const URL = "/knowledge/openstack/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "OpenStackの定義とできること" },
  { id: "components", label: "主なコンポーネント" },
  { id: "aws", label: "AWS・Kubernetes・VMwareとの違い" },
  { id: "release", label: "バージョンと保守状況" },
  { id: "try", label: "試すための最小構成" },
  { id: "merit", label: "導入に向く場合・向かない場合" },
  { id: "career", label: "必要なスキルと資格" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "OpenStackとは簡単に言うと何ですか？",
    a: "自社のサーバーをまとめて管理し、AWSのように仮想マシンやストレージを必要なときに払い出せるようにするオープンソースのソフトウェアです。",
  },
  {
    q: "OpenStackは無料で使えますか？",
    a: "ソフトウェアはApache 2.0ライセンスで公開されており、利用料はかかりません。サーバーなどの機器、運用の人件費、有償サポートを使う場合の費用は必要です。",
  },
  {
    q: "OpenStackとAWSの違いは何ですか？",
    a: "OpenStackはクラウド環境を自分で作るためのソフトウェア、AWSは事業者が運用するクラウドサービスです。OpenStackでは、機器の用意と更新を利用者側で行います。",
  },
  {
    q: "OpenStackとKubernetesの違いは何ですか？",
    a: "OpenStackは主に仮想マシンなどの基盤を提供し、Kubernetesはその上で動くコンテナの配置や復旧を自動化します。両方を組み合わせて使うこともできます。",
  },
  {
    q: "OpenStackの最新バージョンは何ですか？",
    a: "2026年12月29日時点の最新版は、2026年9月30日に公開された2026.2 Hibiscusです。次の版は2027年3月24日に公開される予定です。",
  },
];

export default function OpenstackPage() {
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
          { name: "OpenStackとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">OpenStackとは？構成要素とAWS・Kubernetesとの違いを公式資料で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】OpenStackとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>OpenStackとは、サーバー・ストレージ・ネットワークをまとめて管理し、仮想マシンなどを必要なときに払い出せるクラウド環境を作るための、オープンソースのソフトウェア群です。自社のデータセンターなどに構築して使います。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ライセンスはApache 2.0で、ソフトウェアの利用料はかかりません。機器・運用・有償サポートの費用は別に必要です</li>
              <li>・最新版は2026年9月30日公開の「2026.2 Hibiscus」で、34番目のリリースです</li>
              <li>・保守対象は直近の3つの版だけです。約半年ごとに新しい版が出るため、更新の計画が欠かせません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、OpenStackの公式サイトと公式ドキュメントを2026年12月29日に確認して作成しました。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "OpenStack公式サイト（概要・コンポーネント・COA）",
            "OpenStack Releases（リリースと保守状況）",
            "OpenStack Installation Guide・DevStack・Kolla Ansible公式ドキュメント",
            "OpenStack Technical Committee（SLURPの決議）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">OpenStackの定義とできること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式サイトはOpenStackを、データセンター全体の計算・ストレージ・ネットワークの資源を制御する「クラウドオペレーティングシステム」と説明しています。資源はすべてAPIを通じて管理し、管理画面・コマンド・各言語のSDKからも操作できます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウドの分類では、仮想サーバーやネットワークを提供するIaaS（Infrastructure as a Service）に当たります。分類の違いは<Link href="/knowledge/saas-paas-iaas/" className="text-blue-600 hover:underline">SaaS・PaaS・IaaSの違い</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式サイトによると、世界で4,500万を超えるCPUコアと、300を超えるパブリッククラウドのデータセンターで使われています。
          </p>
        </section>

        <section id="components" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なコンポーネント</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OpenStackは、機能ごとに分かれた部品を組み合わせて使います。公式のインストールガイドは、最小構成として次の5つを順に導入するよう案内しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">順番</th><th className="border border-slate-200 px-3 py-2 text-left">名前</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2">Keystone</td><td className="border border-slate-200 px-3 py-2">利用者とサービスの認証・認可</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2</td><td className="border border-slate-200 px-3 py-2">Glance</td><td className="border border-slate-200 px-3 py-2">仮想マシンの起動に使うイメージの管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2">Placement</td><td className="border border-slate-200 px-3 py-2">利用できる資源の在庫の管理と、割り当て先の選択の補助</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">Nova</td><td className="border border-slate-200 px-3 py-2">仮想マシンの作成と管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5</td><td className="border border-slate-200 px-3 py-2">Neutron</td><td className="border border-slate-200 px-3 py-2">仮想ネットワークの提供</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            続けて導入することが勧められているのは、管理画面のHorizonと、ブロックストレージのCinderです。ほかに、オブジェクトストレージのSwift、共有ファイルシステムのManila、物理サーバーを管理するIronic、構成を自動化するHeat、Kubernetesなどのクラスターを作るMagnumなどがあります。公式サイトの一覧には26のコンポーネントが掲載されています。
          </p>
        </section>

        <section id="aws" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AWS・Kubernetes・VMwareとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">OpenStack</th><th className="border border-slate-200 px-3 py-2 text-left">AWS</th><th className="border border-slate-200 px-3 py-2 text-left">Kubernetes</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">種類</td><td className="border border-slate-200 px-3 py-2">クラウド環境を作るソフトウェア</td><td className="border border-slate-200 px-3 py-2">事業者が提供するクラウドサービス</td><td className="border border-slate-200 px-3 py-2">コンテナの運用を自動化するソフトウェア</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機器の用意</td><td className="border border-slate-200 px-3 py-2">自社または委託先</td><td className="border border-slate-200 px-3 py-2">不要</td><td className="border border-slate-200 px-3 py-2">動かす環境が別に必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主に扱う単位</td><td className="border border-slate-200 px-3 py-2">仮想マシン・物理サーバー</td><td className="border border-slate-200 px-3 py-2">仮想マシンのほか多数のサービス</td><td className="border border-slate-200 px-3 py-2">コンテナ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">費用の中心</td><td className="border border-slate-200 px-3 py-2">機器・設置場所・運用の人件費</td><td className="border border-slate-200 px-3 py-2">使った量に応じた料金</td><td className="border border-slate-200 px-3 py-2">動かす環境と運用の費用</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">更新作業</td><td className="border border-slate-200 px-3 py-2">利用者側</td><td className="border border-slate-200 px-3 py-2">基盤部分は事業者</td><td className="border border-slate-200 px-3 py-2">利用者側（マネージド型は事業者が分担）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">公式資料をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Kubernetesとは競合するものではなく、OpenStackで用意した仮想マシンの上でKubernetesを動かす組み合わせも使われます。コンテナの管理は<Link href="/knowledge/kubernetes/" className="text-blue-600 hover:underline">Kubernetesとは</Link>で説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            VMwareは、企業のサーバー仮想化で使われる商用製品です。OpenStackの公式サイトには、VMwareからの移行を検討する企業向けのページと移行ガイドがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWSの代表的なサービスに置き換えると、役割の近いものは次のとおりです。機能や設定方法が同じという意味ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">OpenStack</th><th className="border border-slate-200 px-3 py-2 text-left">AWS</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">仮想サーバー</td><td className="border border-slate-200 px-3 py-2">Nova</td><td className="border border-slate-200 px-3 py-2">Amazon EC2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブロックストレージ</td><td className="border border-slate-200 px-3 py-2">Cinder</td><td className="border border-slate-200 px-3 py-2">Amazon EBS</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オブジェクトストレージ</td><td className="border border-slate-200 px-3 py-2">Swift</td><td className="border border-slate-200 px-3 py-2">Amazon S3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仮想ネットワーク</td><td className="border border-slate-200 px-3 py-2">Neutron</td><td className="border border-slate-200 px-3 py-2">Amazon VPC</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">認証・認可</td><td className="border border-slate-200 px-3 py-2">Keystone</td><td className="border border-slate-200 px-3 py-2">AWS IAM</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">構成の自動化</td><td className="border border-slate-200 px-3 py-2">Heat</td><td className="border border-slate-200 px-3 py-2">AWS CloudFormation</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理による対応です。</p>
        </section>

        <section id="release" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">バージョンと保守状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OpenStackは約6か月ごとに新しい版を公開します。2026年12月29日時点で公開済みの34リリースを当サイトが集計したところ、保守中（Maintained）が3、保守終了に近い段階（Unmaintained）が5、サポート終了（End Of Life）が26でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">公開日</th><th className="border border-slate-200 px-3 py-2 text-left">状態</th><th className="border border-slate-200 px-3 py-2 text-left">次の段階（予定）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2026.2 Hibiscus</td><td className="border border-slate-200 px-3 py-2">2026年9月30日</td><td className="border border-slate-200 px-3 py-2">保守中</td><td className="border border-slate-200 px-3 py-2">2028年4月26日 サポート終了</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2026.1 Gazpacho（SLURP）</td><td className="border border-slate-200 px-3 py-2">2026年4月1日</td><td className="border border-slate-200 px-3 py-2">保守中</td><td className="border border-slate-200 px-3 py-2">2027年10月27日 Unmaintainedへ移行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025.2 Flamingo</td><td className="border border-slate-200 px-3 py-2">2025年10月1日</td><td className="border border-slate-200 px-3 py-2">保守中</td><td className="border border-slate-200 px-3 py-2">2027年4月28日 サポート終了</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025.1 Epoxy（SLURP）</td><td className="border border-slate-200 px-3 py-2">2025年4月2日</td><td className="border border-slate-200 px-3 py-2">Unmaintained</td><td className="border border-slate-200 px-3 py-2">未定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024.2 Dalmatian</td><td className="border border-slate-200 px-3 py-2">2024年10月2日</td><td className="border border-slate-200 px-3 py-2">サポート終了</td><td className="border border-slate-200 px-3 py-2">2026年4月29日に終了</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024.1 Caracal（SLURP）</td><td className="border border-slate-200 px-3 py-2">2024年4月3日</td><td className="border border-slate-200 px-3 py-2">Unmaintained</td><td className="border border-slate-200 px-3 py-2">未定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：OpenStack Releases。次の版「2027.1 Indri」は2027年3月24日の公開が予定されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            保守中の期間は、直近3つの版ではいずれも公開から約1年7か月です。更新の負担を減らすため、1つおきの版が「SLURP」に指定されています。SLURPの版どうしは、間の版を飛ばして直接更新できるため、年1回の更新で保守を続けられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            長く使う環境では、2026.1 Gazpachoのようなサポート済みのSLURP版を選ぶと、次は2027.1 Indriへ直接更新できます。
          </p>
        </section>

        <section id="try" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">試すための最小構成</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方法</th><th className="border border-slate-200 px-3 py-2 text-left">必要な環境</th><th className="border border-slate-200 px-3 py-2 text-left">向いている用途</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">手動インストール</td><td className="border border-slate-200 px-3 py-2">管理用：1プロセッサ・メモリ4GB・ストレージ5GB／仮想マシン用：1プロセッサ・メモリ2GB・ストレージ10GB</td><td className="border border-slate-200 px-3 py-2">各コンポーネントの役割を学ぶ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">DevStack</td><td className="border border-slate-200 px-3 py-2">専用のLinux環境（Ubuntuの最新2つのLTSなど）</td><td className="border border-slate-200 px-3 py-2">開発・動作確認</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Kolla Ansible</td><td className="border border-slate-200 px-3 py-2">ネットワークインターフェース2つ・メモリ8GB・ディスク40GB</td><td className="border border-slate-200 px-3 py-2">コンテナを使った構築と、本番に近い手順の確認</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：OpenStack Installation Guide、DevStack、Kolla Ansibleの公式ドキュメント。いずれも学習・検証用の最小値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            DevStackはインストール先のシステムを大きく変更するため、公式ドキュメントは、専用のサーバーか仮想マシンだけで実行するよう警告しています。普段使っているパソコンに直接入れないようご注意ください。
          </p>
        </section>

        <section id="merit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">導入に向く場合・向かない場合</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">向く場合</th><th className="border border-slate-200 px-3 py-2 text-left">向かない場合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">データを自社や国内の設備に置く必要がある</td><td className="border border-slate-200 px-3 py-2">サーバーの台数が少なく、利用量の変動が大きい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">多数の仮想マシンを長期間、安定して使う</td><td className="border border-slate-200 px-3 py-2">運用を担当できる技術者を確保しにくい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">特定の製品や事業者への依存を避けたい</td><td className="border border-slate-200 px-3 py-2">短期間で始め、使った分だけ支払いたい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">OpenStackの性質をもとにした当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソフトウェアは無料でも、機器の調達、障害対応、約半年ごとに出る版への追従が必要です。自社での運用が難しい場合は、事業者が構築・運用を代行するサービスや、有償サポート付きの製品も選択肢になります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必要なスキルと資格</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OpenStackを扱う業務では、Linux、ネットワーク、仮想化（標準ではKVMを使用）、Ansibleなどの構成管理ツールの知識が土台になります。コンポーネントの多くはPythonで書かれているため、Pythonを読めると障害の調査に役立ちます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            資格には、運営団体のOpenInfra Foundationが認定する「Certified OpenStack Administrator（COA）」があります。コマンドと管理画面を実際に操作するオンライン試験で、受験料は400ドルです。6か月以上の運用経験がある人を想定しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            基礎から始める場合は<Link href="/knowledge/linux/" className="text-blue-600 hover:underline">Linuxとは</Link>、職種の仕事内容は<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link>・<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>OpenStack「What is OpenStack?」：<a href="https://www.openstack.org/software/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.openstack.org/software/</a></li>
            <li>OpenStack「OpenStack Components」：<a href="https://www.openstack.org/software/project-navigator/openstack-components" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.openstack.org/software/project-navigator/openstack-components</a></li>
            <li>OpenStack「OpenStack 2026.2 Hibiscus」：<a href="https://www.openstack.org/software/openstack-hibiscus/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.openstack.org/software/openstack-hibiscus/</a></li>
            <li>OpenStack「Use Cases」：<a href="https://www.openstack.org/use-cases/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.openstack.org/use-cases/</a></li>
            <li>OpenStack Releases：<a href="https://releases.openstack.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://releases.openstack.org/</a></li>
            <li>OpenStack Installation Guide「Overview」：<a href="https://docs.openstack.org/install-guide/overview.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.openstack.org/install-guide/overview.html</a></li>
            <li>OpenStack Installation Guide「Environment」：<a href="https://docs.openstack.org/install-guide/environment.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.openstack.org/install-guide/environment.html</a></li>
            <li>OpenStack Installation Guide「Install OpenStack services」：<a href="https://docs.openstack.org/install-guide/openstack-services.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.openstack.org/install-guide/openstack-services.html</a></li>
            <li>OpenStack「Nova」：<a href="https://docs.openstack.org/nova/latest/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.openstack.org/nova/latest/</a></li>
            <li>DevStack：<a href="https://docs.openstack.org/devstack/latest/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.openstack.org/devstack/latest/</a></li>
            <li>Kolla Ansible「Quick Start」：<a href="https://docs.openstack.org/kolla-ansible/latest/user/quickstart.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.openstack.org/kolla-ansible/latest/user/quickstart.html</a></li>
            <li>Technical Committee「Release Cadence Adjustment」：<a href="https://governance.openstack.org/tc/resolutions/20220210-release-cadence-adjustment.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://governance.openstack.org/tc/resolutions/20220210-release-cadence-adjustment.html</a></li>
            <li>OpenStack「VMware Migration to OpenStack」：<a href="https://www.openstack.org/vmware-migration-to-openstack/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.openstack.org/vmware-migration-to-openstack/</a></li>
            <li>OpenStack「Certified OpenStack Administrator」：<a href="https://www.openstack.org/coa/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.openstack.org/coa/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Kubernetesとは", href: "/knowledge/kubernetes/" },
              { name: "SaaS・PaaS・IaaSの違い", href: "/knowledge/saas-paas-iaas/" },
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
              { name: "OSSとは", href: "/knowledge/oss/" },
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
