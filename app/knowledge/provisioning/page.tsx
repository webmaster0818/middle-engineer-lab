import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "プロビジョニングとは｜サーバー・クラウド・アカウント別の意味とIaC・構成管理との違いを公式定義で整理【2026年】";
const DESCRIPTION =
  "プロビジョニングとは、サーバー・ネットワーク・ユーザーアカウントなどを使える状態に用意することです。NIST・RFC 7644（SCIM）・AWS・Microsoft・Red Hatの公式の定義を対象別に比べ、デプロイや構成管理との違いとIPAシラバスでの扱い（当サイト集計）をご説明します。";
const URL = "/knowledge/provisioning/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definitions", label: "対象別に見たプロビジョニングの定義（当サイト作成の比較表）" },
  { id: "infra", label: "サーバー・クラウドのプロビジョニングとIaC" },
  { id: "account", label: "ユーザーアカウントのプロビジョニングとSCIM" },
  { id: "network", label: "ネットワーク・IoT機器のプロビジョニング" },
  { id: "difference", label: "デプロイ・構成管理との違い" },
  { id: "ipa", label: "IPAの試験シラバスでの扱い（当サイト集計）" },
  { id: "career", label: "転職・実務での見られ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

const definitionRows = [
  {
    target: "IT全般",
    source: "Red Hat「プロビジョニングとは」",
    text: "ITインフラストラクチャの作成とセットアップのプロセスであり、さまざまなリソースへのユーザーとシステムのアクセスを管理するために必要なステップが含まれる。サーバー、アプリケーション、ネットワーク・コンポーネント、ストレージ、エッジデバイスなどのデプロイメントにおける初期段階",
  },
  {
    target: "クラウド",
    source: "NIST SP 800-145（CSRC Glossary「on-demand self-service」）",
    text: "利用者は、サーバー時間やネットワークストレージなどの計算能力を、サービス提供者ごとの人手を介さずに、必要に応じて自動的にプロビジョニングできる（当サイト訳）",
  },
  {
    target: "インフラ（IaC）",
    source: "AWS「Infrastructure as Code (IaC) とは何ですか?」",
    text: "Infrastructure as Code (IaC) とは、手動のプロセスや設定の代わりにコードを使用してコンピューティングインフラストラクチャをプロビジョニングおよびサポートできること",
  },
  {
    target: "インフラ（IaC）",
    source: "Google Cloud「Infrastructure as Code on Google Cloud」",
    text: "IaCは、GUIやコマンドラインのスクリプトではなくコードを使って、アプリケーションのインフラをプロビジョニングし管理するプロセス。インフラのプロビジョニングには通常、仮想マシン、データベース接続、ストレージなどの設定と管理が含まれる（当サイト訳）",
  },
  {
    target: "ユーザーアカウント",
    source: "Microsoft Learn「Microsoft Entra IDでのアプリ プロビジョニングとは」",
    text: "ユーザーがアクセスする必要があるアプリケーションでユーザー ID とロールを自動的に作成すること。ユーザー ID の作成に加えて、状態または役割が変化したときのユーザー ID のメンテナンスおよび削除が含まれる",
  },
  {
    target: "ユーザーアカウント",
    source: "IETF RFC 7642（SCIMの要件）",
    text: "SCIMのトリガーは従来のプロビジョニングのCRUD（作成・読み取り・更新・削除）操作を用いる。作成は新規採用や新規契約などによるサービスへの受け入れ、削除は利用終了にあたる（当サイト要約・訳）",
  },
  {
    target: "ネットワーク",
    source: "Red Hat「プロビジョニングとは」",
    text: "ルーター、スイッチ、ファイアウォールなどのコンポーネントをセットアップし、IP アドレスを割り当て、運用上のヘルスチェックとファクト収集を実行するプロセス。通信事業者の場合は、電話番号の割り当てや機器の設置および配線など、通信サービスをユーザーに提供すること",
  },
  {
    target: "IoT機器",
    source: "NIST IR 8350（CSRC Glossary「provisioning」）",
    text: "（ネットワーク層のオンボーディングの文脈で）ネットワークのオンボーディングを担う構成要素が、IoTデバイスにオンボーディング用の認証情報を提供するプロセス（当サイト訳）",
  },
  {
    target: "性能・容量",
    source: "IPA 基本情報技術者試験シラバス Ver.9.2／応用情報技術者試験シラバス Ver.7.2",
    text: "「キャパシティプランニング」の項目の用語例として、負荷、サイジング、スケールアウト、スケールアップ、容量・能力管理とともに「プロビジョニング」が挙げられている（定義文はなし）",
  },
];

const differenceRows = [
  {
    term: "プロビジョニング",
    what: "サーバー・ネットワーク・ストレージ・アカウントなどの土台を作成し、使える状態にする",
    example: "仮想マシンやVPCの作成、SaaSへのユーザーアカウントの作成",
    tools: "Terraform、AWS CloudFormation、Microsoft Entra のプロビジョニング（SCIM）",
  },
  {
    term: "構成管理",
    what: "作成したシステムの設定を望ましい状態にそろえ、その状態を長期にわたり維持する",
    example: "OSのパッケージや設定ファイルを全サーバーで同じ状態に保つ",
    tools: "Ansible など",
  },
  {
    term: "デプロイ",
    what: "アプリケーションやサービスを稼働環境に配置して使える状態にする",
    example: "新しい版のアプリの公開、ブルーグリーンデプロイメント",
    tools: "CI/CDのパイプライン など",
  },
];

const faqs = [
  {
    q: "プロビジョニングとは、簡単にいうと何ですか？",
    a: "サーバー、ネットワーク、ストレージ、ユーザーアカウントなどを作成し、使える状態に用意することです。Red Hatは「ITインフラストラクチャの作成とセットアップのプロセス」であり「デプロイメントにおける初期段階」と説明しています。対象によって意味が少しずつ異なるため、当サイトでは本文の比較表で、NIST・IETF・AWS・Google Cloud・Microsoft・Red Hat・IPAの記載を対象別に並べています（2026年12月3日確認）。",
  },
  {
    q: "プロビジョニングとデプロイの違いは何ですか？",
    a: "Red Hatは、プロビジョニングをサーバーやネットワークなどのデプロイメントの初期段階と位置付けています。当サイトでは、プロビジョニングを「アプリケーションが動く土台やアカウントを用意すること」、デプロイを「アプリケーションを稼働環境に配置すること」と整理しています。ただし、業界で統一された境界はなく、ツールや組織によって呼び方が重なる場合があります。",
  },
  {
    q: "プロビジョニングと構成管理は同じですか？",
    a: "同じではありません。Red Hatは、両者はどちらもデプロイメントのプロセスのステップであるものの同じものではなく、プロビジョニングが完了した次のステップが、システムを構成し長期にわたり一貫して維持することだと説明しています。Ansibleの公式ドキュメントでは、用途の例として「システム構成の管理と維持」が挙げられています。",
  },
  {
    q: "ユーザープロビジョニング（アカウントのプロビジョニング）とは何ですか？",
    a: "アプリケーションやサービスにユーザーのアカウントと権限を作成し、異動や退職に合わせて更新・削除することです。Microsoft Learnは、Microsoft Entra IDのアプリ プロビジョニングを「ユーザー ID とロールを自動的に作成すること」とし、変化時のメンテナンスと削除も含むと説明しています。システム間でこれを行う標準の方式として、IETFのSCIM（RFC 7643・RFC 7644）があります。アクセス権を取り消すことは、デプロビジョニングと呼ばれます（Red Hatの説明による）。",
  },
  {
    q: "プロビジョニングは情報処理技術者試験に出ますか？",
    a: "当サイトでIPAのシラバスなど17のPDFを集計したところ、「プロビジョニング」という語は基本情報技術者試験シラバス Ver.9.2と応用情報技術者試験シラバス Ver.7.2に各1回、いずれも「キャパシティプランニング」の用語例として記載されていました。ITパスポート試験や高度試験のシラバスには記載がありませんでした（2026年12月3日取得）。用語例に載っている語であり、実際の出題の有無や頻度を示すものではありません。",
  },
];

export default function ProvisioningPage() {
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
          { name: "プロビジョニングとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          プロビジョニングとは｜サーバー・クラウド・アカウント別の意味とIaC・構成管理との違い
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】プロビジョニングの意味</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>プロビジョニングとは、サーバー・ネットワーク・ストレージ・ユーザーアカウントなどを作成し、使える状態に用意することです。Red Hatは「ITインフラストラクチャの作成とセットアップのプロセス」であり、デプロイメントの初期段階と説明しています。何を用意するかによって、意味の重心が変わります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・サーバー・クラウド：仮想マシンやストレージなどを作成すること。AWSとGoogle Cloudは、これをコードで行う方法をIaC（Infrastructure as Code）と説明しています</li>
              <li>・ユーザーアカウント：アプリケーションにアカウントと権限を自動で作成・更新・削除すること。標準の方式にIETFのSCIM（RFC 7643・7644）があります</li>
              <li>・ネットワーク：ルーターやスイッチの設定、IPアドレスの割り当てなど。通信事業者では回線や番号を利用者に提供することを指します</li>
              <li>・構成管理は、プロビジョニングの次の段階として、設定を望ましい状態に保つ作業です（Red Hatの説明による）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「プロビジョニング」は、英語の provision（用意する・供給する）に由来するIT用語で、インフラ・クラウド・ID管理・通信など、分野ごとに少しずつ異なる意味で使われています。本記事では、NIST（米国国立標準技術研究所）の用語集、IETFのRFC、AWS・Google Cloud・Microsoft・HashiCorp・Ansible・Red Hatの公式ドキュメント、IPA（情報処理推進機構）の試験シラバスを当サイトで確認し、定義文を対象別に並べて比較しました。あわせて、IPAが公開しているシラバスなど17のPDFで、この語がどこに記載されているかを当サイトで集計しています。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "NIST CSRC Glossary「provisioning」「on-demand self-service」「rapid elasticity」",
            "IETF RFC 7642・RFC 7643・RFC 7644（SCIM）",
            "AWS「Infrastructure as Code (IaC) とは何ですか?」、AWS CloudFormation ユーザーガイド",
            "Google Cloud「Infrastructure as Code on Google Cloud」",
            "Microsoft Learn「Microsoft Entra IDでのアプリ プロビジョニングとは」",
            "HashiCorp「What is Terraform?」、Ansible「Introduction to Ansible」",
            "Red Hat「プロビジョニングとは」",
            "IPA 情報処理技術者試験 シラバス・試験要綱ほか（17ファイル）",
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

        <section id="definitions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">対象別に見たプロビジョニングの定義（当サイト作成の比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準化団体・ベンダーの公式資料から、プロビジョニングを説明している文を取り出し、対象ごとに並べました。日本語版があるものは日本語版の文をそのまま、英語のみの資料は当サイトで訳しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>対象</th>
                  <th className={th}>資料</th>
                  <th className={th}>記載内容</th>
                </tr>
              </thead>
              <tbody>
                {definitionRows.map((r, i) => (
                  <tr key={i}>
                    <td className={td}>{r.target}</td>
                    <td className={td}>{r.source}</td>
                    <td className={td}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：各資料（いずれも2026年12月3日確認）。資料の選定と対象の分類は当サイトによるものです。URLは出典一覧に記載しています。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">比較表から確認できること</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>どの資料にも共通するのは「利用者やシステムが使えるように、資源や権限を用意する」という意味です。何を用意するか（計算資源・アカウント・ネットワーク・認証情報）によって、具体的な作業が異なります。</li>
            <li>NISTの用語集で「provisioning」の見出しに載っている定義は、IoT機器のネットワーク接続（NIST IR 8350）の文脈のものだけでした。クラウドの文脈では、NIST SP 800-145のクラウドの5つの特徴のうち「オンデマンド・セルフサービス」と「スピーディな拡張性（rapid elasticity）」の説明の中で、動詞の provision として使われています。</li>
            <li>IPAのシラバスでは定義文はなく、性能・容量の見積もりを扱う「キャパシティプランニング」の用語例として載っています。サーバーなどの資源を必要な量だけ割り当てるという観点での扱いです（当サイトの読み取り）。</li>
          </ul>
        </section>

        <section id="infra" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サーバー・クラウドのプロビジョニングとIaC</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Red Hatは、サーバープロビジョニングを「物理ハードウェアまたは仮想ハードウェアをセットアップし、オペレーティングシステムやアプリケーションなどのソフトウェアをインストールして構成し、ミドルウェア、ネットワーク、およびストレージ・コンポーネントに接続するプロセス」と説明しています。クラウドプロビジョニングについては、クラウド環境の基盤となるインフラストラクチャを作成し、その上でリソース、サービス、アプリケーションのセットアップを行うものとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウドでは、NIST SP 800-145の「オンデマンド・セルフサービス」の定義のとおり、利用者が人手を介さずに必要な資源をプロビジョニングできます。また「スピーディな拡張性」の定義では、資源は需要に応じて伸縮自在にプロビジョニング・解放でき、利用者からはプロビジョニングできる資源がしばしば無制限に見える、と説明されています。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">IaCとプロビジョニングの関係</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWSは、IaCを「手動のプロセスや設定の代わりにコードを使用してコンピューティングインフラストラクチャをプロビジョニングおよびサポートできること」と定義しています。同じページでは、IaCに「宣言型」（目的のシステムの最終状態を記述する）と「命令型」の2つのアプローチがあると説明されています。Google Cloudも、IaCを「GUIやコマンドラインのスクリプトではなくコードでインフラをプロビジョニングし管理するプロセス」とし、プロビジョニングの設定をソース管理に置き、CI/CDのパイプラインに組み込めると述べています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            代表的なツールの公式の説明は次のとおりです。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>HashiCorp Terraform：クラウドとオンプレミスの資源を、人が読める設定ファイルで定義し、一貫したワークフローでライフサイクル全体にわたってプロビジョニング・管理できるIaCツールと説明されています。基本のワークフローは Write（定義）・Plan（作成・更新・削除する内容の実行計画）・Apply（実行）の3段階です。</li>
            <li>AWS CloudFormation：使用するAWSリソース（Amazon EC2 インスタンスや Amazon RDS DB インスタンスなど）を記述するテンプレートを作成すれば、CloudFormationがそれらのリソースのプロビジョニングと設定を行う、と説明されています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            クラウドエンジニアの業務の中でのIaCの位置付けは<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link>、Terraformの認定資格は<Link href="/cert/terraform-associate/" className="text-blue-600 hover:underline">Terraform Associateは転職に効くか</Link>でご説明しています。本記事では用語の意味の整理に絞っています。
          </p>
        </section>

        <section id="account" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ユーザーアカウントのプロビジョニングとSCIM</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社内のID管理やSaaSの運用では、プロビジョニングはユーザーアカウントの作成を指すことが一般的です。Microsoft Learnは、Microsoft Entra IDのアプリ プロビジョニングで自動化できることとして、新しいユーザーが加わったときのアカウントの自動作成、離れたときのアカウントの自動非アクティブ化（プロビジョニング解除）、人事システムなどの変更に基づくシステム間の同期を挙げています。Red Hatは、ユーザーのアクセス権を取り消す行為を「デプロビジョニング」と呼ぶと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム間でアカウント情報をやり取りする標準として、IETFがSCIM（System for Cross-domain Identity Management）を定めています。RFC 7643がユーザーなどのスキーマ、RFC 7644がHTTPを使うプロトコルです（いずれも2015年9月）。Microsoft Learnは、SCIMを「プロビジョニングに対する事実上の標準になりつつあり」と説明しています。RFC 7642では、SCIMは認証とは別の文脈でプロビジョニングとデプロビジョニングを行うと説明されており、ログインの時点でアカウントを作る方式（ジャストインタイム・プロビジョニング）と区別されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            RFC 7644の表1では、HTTPのメソッドとSCIMでの用途が次のように定められています（当サイト訳）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>HTTPメソッド</th>
                  <th className={th}>SCIMでの用途（RFC 7644 表1）</th>
                  <th className={th}>アカウント管理での場面（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>POST</td><td className={td}>エンドポイントに応じて、新しいリソースの作成、検索要求の作成、または一括変更</td><td className={td}>入社時のアカウント作成</td></tr>
                <tr><td className={td}>GET</td><td className={td}>1つ以上のリソースの全体または一部の取得</td><td className={td}>アカウントの有無や属性の確認</td></tr>
                <tr><td className={td}>PUT</td><td className={td}>指定した属性で既存の属性を置き換える変更。新しいリソースの作成に使ってはならない</td><td className={td}>属性の全面的な更新</td></tr>
                <tr><td className={td}>PATCH</td><td className={td}>クライアントが指定した差分による部分的な変更</td><td className={td}>異動による部署・役職の変更、無効化</td></tr>
                <tr><td className={td}>DELETE</td><td className={td}>リソースの削除</td><td className={td}>退職時のアカウント削除</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IETF RFC 7644 Section 3.2 Table 1（2026年12月3日確認）。右の列は当サイトによる対応付けで、RFCに記載された内容ではありません。ユーザーのエンドポイントは /Users、グループは /Groups です（同 Table 2）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">
            RFC 7644 Section 3.3に掲載されている、ユーザーを作成する要求の例は次のとおりです（原文から抜粋。トークンなどは原文の例示値です）。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto"><code>{`POST /Users  HTTP/1.1
Host: example.com
Accept: application/scim+json
Content-Type: application/scim+json
Authorization: Bearer h480djs93hd8

{
  "schemas":["urn:ietf:params:scim:schemas:core:2.0:User"],
  "userName":"bjensen",
  "externalId":"bjensen",
  "name":{
    "formatted":"Ms. Barbara J Jensen III",
    "familyName":"Jensen",
    "givenName":"Barbara"
  }
}`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出典：IETF RFC 7644 Section 3.3「Creating Resources」。当サイトでこの要求を実際のサービスに送信して確認したものではありません。</p>
        </section>

        <section id="network" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ネットワーク・IoT機器のプロビジョニング</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Red Hatは、ネットワーク・プロビジョニングを、ルーター、スイッチ、ファイアウォールなどをセットアップし、IPアドレスを割り当て、運用上のヘルスチェックとファクト収集を実行するプロセスと説明しています。通信事業者の場合は、電話番号の割り当てや機器の設置・配線など、通信サービスを利用者に提供することを指すとしています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            IoTの分野では、NISTの用語集に、機器をネットワークに参加させる際に接続用の認証情報を機器に渡すプロセスという定義があります（NIST IR 8350）。ネットワークの階層の考え方は<Link href="/knowledge/osi-model/" className="text-blue-600 hover:underline">OSI参照モデルの7層とTCP/IPの対応</Link>でご説明しています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デプロイ・構成管理との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Red Hatは「プロビジョニングと構成管理はどちらもデプロイメントプロセスのステップですが、同じものではありません」とし、プロビジョニングが完了した次のステップが、システムを構成し長期にわたり一貫して維持することだと説明しています。Ansibleの公式ドキュメントは、Ansibleの用途の例として「システム構成の管理と維持」「複雑なソフトウェアの継続的なデプロイ」などを挙げ、プレイブックに望ましい状態を宣言すると、その状態が保たれるように動作し、すでにその状態であれば何回実行しても変更しない（冪等性）と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらの説明をもとに、3つの語の違いを当サイトで整理すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用語</th>
                  <th className={th}>何をするか</th>
                  <th className={th}>例</th>
                  <th className={th}>公式資料で関連付けられているツール・仕組み</th>
                </tr>
              </thead>
              <tbody>
                {differenceRows.map((r) => (
                  <tr key={r.term}>
                    <td className={td}>{r.term}</td>
                    <td className={td}>{r.what}</td>
                    <td className={td}>{r.example}</td>
                    <td className={td}>{r.tools}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトの整理。Red Hat「プロビジョニングとは」、Ansible「Introduction to Ansible」、HashiCorp「What is Terraform?」、AWS CloudFormation ユーザーガイド、Microsoft Learn、IPA 応用情報技術者試験シラバス Ver.7.2（「導入」の用語例のブルーグリーンデプロイメント）の記載によります。実際のツールは複数の役割を持つことが多く、境界は目安です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            実務では、1つのパイプラインの中でプロビジョニング・構成管理・デプロイが続けて実行されることも多く、求人票では「構築の自動化」とまとめて書かれる場合があります。CI/CDやDevOpsの考え方は<Link href="/knowledge/devops/" className="text-blue-600 hover:underline">DevOpsとは</Link>、運用の信頼性の指標は<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SREとは</Link>でご説明しています。
          </p>
        </section>

        <section id="ipa" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IPAの試験シラバスでの扱い（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本の国家試験でこの語がどう扱われているかを確かめるため、IPAの「試験要綱・シラバス」のページに掲載されている17のPDF（13試験区分のシラバス、情報処理安全確保支援士試験の追補版とその変更箇所、試験要綱、「試験で使用する情報技術に関する用語・プログラム言語など」）を2026年12月3日に取得し、当サイトのMac上で語の出現回数を数えました。PDFから取り出した文字は全角・半角の表記ゆれがあったため、Unicodeの正規化（NFKC）と空白・改行の除去を行ってから数えています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-2">実行したスクリプトは次のとおりです。</p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto"><code>{`# IPAのシラバス等PDFをpdftotextで文字化し、NFKC正規化・空白改行除去のうえ語の出現回数を数える
import sys, glob, os, subprocess, unicodedata
terms = ["プロビジョニング", "IaC", "構成管理", "デプロイ"]
print("file", *terms, sep="\\t")
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.pdf"))):
    raw = subprocess.run(["pdftotext", "-enc", "UTF-8", f, "-"], capture_output=True, text=True).stdout
    t = "".join(unicodedata.normalize("NFKC", raw).split())
    print(os.path.basename(f), *[t.count(k) for k in terms], sep="\\t")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行したコマンドと出力（pdftotext 26.07.0、Python 3.9.6）：</p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto"><code>{`$ python3 -I scripts/count_terms.py prov-src/ipa
file	プロビジョニング	IaC	構成管理	デプロイ
shiken_yougo_ver5_1.pdf	0	0	0	0
syllabus_ap_ver7_2.pdf	1	1	14	4
syllabus_au_ver6_2.pdf	0	0	0	0
syllabus_db_ver4_1.pdf	0	0	0	0
syllabus_es_ver5_1.pdf	0	0	20	0
syllabus_fe_ver9_2.pdf	1	1	11	1
syllabus_ip_ver6_5.pdf	0	0	1	0
syllabus_nw_ver4_1.pdf	0	0	2	0
syllabus_pm_ver7_1.pdf	0	0	12	1
syllabus_sa_ver5_2.pdf	0	0	4	0
syllabus_sc_am2_tsuiho4_0.pdf	0	0	12	4
syllabus_sc_am2_tsuiho4_0_henkou.pdf	0	0	12	4
syllabus_sc_ver2_1.pdf	0	0	2	0
syllabus_sg_ver4_1.pdf	0	0	3	0
syllabus_sm_ver5_1.pdf	0	0	4	1
syllabus_st_ver4_2.pdf	0	0	0	0
youkou_ver5_6.pdf	0	0	8	0`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">当サイト実行（2026年12月3日）。ファイル名はIPAの公開ファイル名のままです。fe＝基本情報技術者試験、ap＝応用情報技術者試験、ip＝ITパスポート試験、sg＝情報セキュリティマネジメント試験、sc＝情報処理安全確保支援士試験、youkou＝試験要綱、shiken_yougo＝試験で使用する用語など。「デプロイ」の数には「デプロイメント」「継続的デプロイ」を含みます。単純な文字列の一致を数えたもので、語の意味の違いは区別していません。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">集計から確認できること</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>「プロビジョニング」は17ファイル中2ファイルに各1回だけ記載されていました。基本情報技術者試験シラバス Ver.9.2と応用情報技術者試験シラバス Ver.7.2で、いずれも「大分類2：コンピュータシステム／中分類4：システム構成要素」の「キャパシティプランニング」の用語例です（負荷、サイジング、スケールアウト、スケールアップ、容量・能力管理と並んで記載）。</li>
            <li>「IaC」も同じ2ファイルに各1回で、クラウドコンピューティング、SaaS、PaaS、IaaSなどと並ぶ用語例として「IaC（Infrastructure as Code）」と記載されていました。</li>
            <li>「構成管理」は多くのシラバスに登場しますが、基本情報技術者試験シラバスで該当箇所を読んだところ、ネットワークの構成情報の維持、ソフトウェアの構成品目の管理、サービスの構成情報の管理という文脈で使われていました。本記事で扱う「サーバーの設定を望ましい状態に保つ」意味の構成管理とは重なる部分もありますが、同じ意味ではありません（ほかのシラバスの箇所は個別に読んでいません）。</li>
            <li>ITパスポート試験と高度試験のシラバス、試験要綱には「プロビジョニング」の記載はありませんでした。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            シラバスの用語例は出題範囲の目安を示すもので、出題の有無や頻度を示すものではありません。プロビジョニングを体系的に問う公的な試験の区分は、当サイトの確認範囲では見当たりませんでした。クラウドの認定資格では、AWSの試験ガイド（SOA-C03。試験の現在の名称は AWS Certified CloudOps Engineer - Associate）で、第3分野「Deployment, Provisioning, and Automation」が採点対象の22％を占めると記載されています（2026年12月3日確認）。資格の詳細は<Link href="/cert/aws-soa/" className="text-blue-600 hover:underline">AWS認定SysOpsアドミニストレーター アソシエイトは転職に効くか</Link>でご説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・実務での見られ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票で「プロビジョニング」と書かれている場合、インフラ系の職種ではサーバーやクラウド資源の構築の自動化を、情報システム部門やID管理の職種ではアカウントの発行・権限付与・削除の運用を指す場合があります。どちらの意味かは、同じ求人票に挙げられているツール（Terraform、CloudFormation、Ansible、Microsoft Entra ID、SCIMなど）が手がかりになります（当サイトの整理）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            30〜40代で経験を説明する際は、「何を（サーバー・アカウント・ネットワーク機器）」「どの規模で」「手作業からどの手段に置き換えたか」を具体的に伝えると、面接官が担当範囲を判断しやすくなります。インフラの工程ごとの仕事内容は<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link>、ほかの業務用語は<Link href="/knowledge/se-glossary/" className="text-blue-600 hover:underline">SE用語集</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>NIST CSRC Glossary「provisioning」（出典：NIST IR 8350）：<a href="https://csrc.nist.gov/glossary/term/provisioning" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/glossary/term/provisioning</a></li>
            <li>NIST CSRC Glossary「on-demand self-service」（出典：NIST SP 800-145）：<a href="https://csrc.nist.gov/glossary/term/on_demand_self_service" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/glossary/term/on_demand_self_service</a></li>
            <li>NIST CSRC Glossary「rapid elasticity」（出典：NIST SP 800-145）：<a href="https://csrc.nist.gov/glossary/term/rapid_elasticity" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/glossary/term/rapid_elasticity</a></li>
            <li>IETF RFC 7642「SCIM: Definitions, Overview, Concepts, and Requirements」：<a href="https://www.rfc-editor.org/rfc/rfc7642" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc7642</a></li>
            <li>IETF RFC 7643「SCIM: Core Schema」：<a href="https://www.rfc-editor.org/rfc/rfc7643" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc7643</a></li>
            <li>IETF RFC 7644「SCIM: Protocol」：<a href="https://www.rfc-editor.org/rfc/rfc7644" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc7644</a></li>
            <li>AWS「Infrastructure as Code (IaC) とは何ですか?」：<a href="https://aws.amazon.com/jp/what-is/iac/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/what-is/iac/</a></li>
            <li>AWS CloudFormation ユーザーガイド「CloudFormation とは?」：<a href="https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/Welcome.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/Welcome.html</a></li>
            <li>Google Cloud「Infrastructure as Code on Google Cloud」：<a href="https://cloud.google.com/docs/terraform/iac-overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/docs/terraform/iac-overview</a></li>
            <li>Microsoft Learn「Microsoft Entra IDでのアプリ プロビジョニングとは」：<a href="https://learn.microsoft.com/ja-jp/entra/identity/app-provisioning/user-provisioning" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/entra/identity/app-provisioning/user-provisioning</a></li>
            <li>HashiCorp「What is Terraform?」：<a href="https://developer.hashicorp.com/terraform/intro" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.hashicorp.com/terraform/intro</a></li>
            <li>Ansible Community Documentation「Introduction to Ansible」：<a href="https://docs.ansible.com/ansible/latest/getting_started/introduction.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.ansible.com/ansible/latest/getting_started/introduction.html</a></li>
            <li>Red Hat「プロビジョニングとは」：<a href="https://www.redhat.com/ja/topics/automation/what-is-provisioning" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.redhat.com/ja/topics/automation/what-is-provisioning</a></li>
            <li>AWS Certification Exam Guide（SOA-C03）：<a href="https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html</a></li>
            <li>IPA「試験要綱・シラバス」（集計対象の17ファイルの掲載ページ）：<a href="https://www.ipa.go.jp/shiken/syllabus/gaiyou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</a></li>
            <li>IPA 基本情報技術者試験（レベル2）シラバス Ver.9.2：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf</a></li>
            <li>IPA 応用情報技術者試験（レベル3）シラバス Ver.7.2：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
              { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/" },
              { name: "DevOpsとは", href: "/knowledge/devops/" },
              { name: "SREとは", href: "/knowledge/sre/" },
              { name: "Terraform Associateは転職に効くか", href: "/cert/terraform-associate/" },
              { name: "AWS認定SysOpsアドミニストレーター アソシエイト", href: "/cert/aws-soa/" },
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
