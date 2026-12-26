import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SaaS・PaaS・IaaSの違いとは？管理範囲の比較表・具体例・選び方を公式資料で解説【2026年】";
const DESCRIPTION =
  "SaaS・PaaS・IaaSの違いは、利用者が管理する範囲です。NISTの定義とMicrosoftの責任分担表をもとに、OS・アプリケーション・データの管理者を比較し、具体的なサービス例、選び方、総務省調査による企業のクラウド利用率を整理しました。";
const URL = "/knowledge/saas-paas-iaas/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "comparison", label: "管理範囲の比較表" },
  { id: "definition", label: "NISTによる3つの定義" },
  { id: "examples", label: "具体的なサービスの例" },
  { id: "choose", label: "選び方の目安" },
  { id: "usage", label: "企業のクラウド利用率（総務省の調査）" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SaaS・PaaS・IaaSの違いを簡単に説明するとどうなりますか？",
    a: "利用者が管理する範囲の違いです。SaaSは完成したアプリケーションを使い、PaaSは自分のアプリケーションを用意された環境に配置し、IaaSは仮想マシンなどを借りてOSから管理します。",
  },
  {
    q: "SaaSの具体例は何ですか？",
    a: "Microsoft は Microsoft 365 と Dynamics 365、Google Cloud は Google Workspace を例として挙げています。",
  },
  {
    q: "AWSはIaaSですか、PaaSですか？",
    a: "AWS はサービスの総称で、1つの分類には当てはまりません。AWS の公式ページも、自社のサービスには複数の種類にまたがるものがあるとしています。仮想サーバーの Amazon EC2 は、利用者がOSを管理するため IaaS に当たります。",
  },
  {
    q: "SaaSを使えばセキュリティ対策は不要ですか？",
    a: "不要にはなりません。Microsoft の資料では、SaaSでもデータ、構成と設定、IDとユーザーの管理は利用者の責任とされています。",
  },
  {
    q: "CaaSやFaaSとは何ですか？",
    a: "CaaSはコンテナを動かす環境、FaaSは関数単位でプログラムを実行する環境を提供するサービスです。Google Cloud の解説ページでは、Google Kubernetes Engine と Cloud Functions がそれぞれの例として挙げられています。",
  },
];

export default function SaasPaasIaasPage() {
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
          { name: "SaaS・PaaS・IaaSの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">SaaS・PaaS・IaaSの違い｜管理範囲の比較表と具体例</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SaaS・PaaS・IaaSの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SaaS・PaaS・IaaSの違いは、利用者が自分で管理する範囲です。IaaSはOSから上、PaaSは配置するアプリケーション、SaaSは主にデータと利用者の設定を管理します。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・SaaS：完成したアプリケーションを使います（例：Microsoft 365、Google Workspace）</li>
              <li>・PaaS：自分で作ったアプリケーションを、用意された実行環境に配置します（例：Azure App Service、App Engine）</li>
              <li>・IaaS：仮想マシンやストレージを借り、OSから自分で管理します（例：Azure Virtual Machines、Compute Engine）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            3つの分類は、米国国立標準技術研究所（NIST）が2011年に公表した文書「SP 800-145」で、クラウドコンピューティングのサービスモデルとして定義されています。本記事では、この定義と、クラウド事業者が公開している責任分担の資料をもとに違いを整理します。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "NIST SP 800-145「The NIST Definition of Cloud Computing」",
            "Microsoft Learn「クラウドにおける共同責任」",
            "Google Cloud・AWS の公式解説ページ",
            "総務省 令和7年通信利用動向調査報告書（企業編）",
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

        <section id="comparison" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">管理範囲の比較表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表は、Microsoft が公開している責任分担の表を、当サイトで並べ替えたものです。「共同」は、利用者と事業者の双方が一部ずつ担当する項目です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">管理する対象</th><th className="border border-slate-200 px-3 py-2 text-left">自社設備（オンプレミス）</th><th className="border border-slate-200 px-3 py-2 text-left">IaaS</th><th className="border border-slate-200 px-3 py-2 text-left">PaaS</th><th className="border border-slate-200 px-3 py-2 text-left">SaaS</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">データ</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">構成と設定</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ID・ユーザー</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用端末</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">共同</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アプリケーション</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">共同</td><td className="border border-slate-200 px-3 py-2">共同</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ネットワーク制御</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">共同</td><td className="border border-slate-200 px-3 py-2">事業者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OS</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">事業者</td><td className="border border-slate-200 px-3 py-2">事業者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">物理サーバー</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">事業者</td><td className="border border-slate-200 px-3 py-2">事業者</td><td className="border border-slate-200 px-3 py-2">事業者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">物理ネットワーク</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">事業者</td><td className="border border-slate-200 px-3 py-2">事業者</td><td className="border border-slate-200 px-3 py-2">事業者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データセンター</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">事業者</td><td className="border border-slate-200 px-3 py-2">事業者</td><td className="border border-slate-200 px-3 py-2">事業者</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">利用者だけが担う項目数</td><td className="border border-slate-200 px-3 py-2">10</td><td className="border border-slate-200 px-3 py-2">7</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">3</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Microsoft Learn「クラウドにおける共同責任」をもとに当サイトが作成。項目数は当サイトの集計です（2026年12月27日確認）。「共同」は PaaS・SaaS とも2項目あります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どのモデルを使っても、データ、構成と設定、IDの管理は利用者に残ります。SaaS を使う場合でも、アクセス権の設定や退職者のアカウント削除は利用する企業の仕事です。
          </p>
        </section>

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">NISTによる3つの定義</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">モデル</th><th className="border border-slate-200 px-3 py-2 text-left">利用者に提供されるもの</th><th className="border border-slate-200 px-3 py-2 text-left">利用者が管理・制御するもの</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">SaaS（Software as a Service）</td><td className="border border-slate-200 px-3 py-2">クラウド基盤の上で動く、事業者のアプリケーション</td><td className="border border-slate-200 px-3 py-2">利用者ごとの限られた設定を除き、基盤もアプリケーションの機能も管理しない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PaaS（Platform as a Service）</td><td className="border border-slate-200 px-3 py-2">事業者が対応する言語・ライブラリ・ツールで作ったアプリケーションを配置する環境</td><td className="border border-slate-200 px-3 py-2">配置したアプリケーションと、場合により実行環境の設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IaaS（Infrastructure as a Service）</td><td className="border border-slate-200 px-3 py-2">処理能力、ストレージ、ネットワークなどの基本的な計算資源</td><td className="border border-slate-200 px-3 py-2">OS、ストレージ、配置したアプリケーション。場合によりファイアウォールなど一部のネットワーク機器</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">NIST SP 800-145「The NIST Definition of Cloud Computing」の内容を当サイトが日本語で要約しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            NISTの文書は、クラウドの条件として、利用者が必要なときに自分で資源を確保できること、ネットワーク経由で使えること、資源を共有すること、需要に応じて増減できること、利用量を計測できることの5つを挙げています。
          </p>
        </section>

        <section id="examples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">具体的なサービスの例</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">事業者</th><th className="border border-slate-200 px-3 py-2 text-left">IaaS</th><th className="border border-slate-200 px-3 py-2 text-left">PaaS</th><th className="border border-slate-200 px-3 py-2 text-left">SaaS</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Microsoft</td><td className="border border-slate-200 px-3 py-2">Azure Virtual Machines、Azure Disk Storage、仮想ネットワーク</td><td className="border border-slate-200 px-3 py-2">Azure App Service、Azure Functions、Azure SQL Database</td><td className="border border-slate-200 px-3 py-2">Microsoft 365、Dynamics 365</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Google Cloud</td><td className="border border-slate-200 px-3 py-2">Compute Engine</td><td className="border border-slate-200 px-3 py-2">App Engine、Cloud Run</td><td className="border border-slate-200 px-3 py-2">Google Workspace</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各社が自社の公式ページで例として挙げているサービスです（2026年12月27日確認）。分類は各社の説明によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google Cloud の解説ページでは、この3つに加えて、コンテナを動かす環境を提供する CaaS（例：Google Kubernetes Engine）と、関数単位でプログラムを実行する FaaS（例：Cloud Functions）も紹介されています。コンテナの基本は<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerとは</Link>、<Link href="/knowledge/kubernetes/" className="text-blue-600 hover:underline">Kubernetesとは</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS は、サービスの種類を IaaS・PaaS・SaaS に分ける従来の用語を説明したうえで、自社のサービスには複数の種類にまたがるものがあるとしています。サービス名だけで分類を決めず、利用者が管理する範囲で判断することが実務では重要です。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選び方の目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較表の管理範囲をもとに、当サイトが整理した目安です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">候補</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">メール・会計・勤怠など、一般的な業務に使う</td><td className="border border-slate-200 px-3 py-2">SaaS</td><td className="border border-slate-200 px-3 py-2">開発とOSの更新が不要で、設定と利用者管理が中心になります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">独自のアプリケーションを作り、運用の手間を抑えたい</td><td className="border border-slate-200 px-3 py-2">PaaS</td><td className="border border-slate-200 px-3 py-2">OSの管理を事業者に任せ、コードと設定に集中できます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OSやミドルウェアの版を指定する必要がある</td><td className="border border-slate-200 px-3 py-2">IaaS</td><td className="border border-slate-200 px-3 py-2">OSから上を自社で制御できます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">既存の業務システムを、構成を大きく変えずに移す</td><td className="border border-slate-200 px-3 py-2">IaaS</td><td className="border border-slate-200 px-3 py-2">自社設備に近い構成を保ちやすくなります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            管理範囲が狭いほど作業は減りますが、変更できる範囲も狭くなります。PaaS では、使える言語やその版が事業者の対応範囲に限られます。1つのシステムの中で複数のモデルを組み合わせる構成も一般的です。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業のクラウド利用率（総務省の調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省「令和7年通信利用動向調査（企業編）」によると、クラウドサービスを全社または一部で利用している企業は83.4％でした。調査対象は常用雇用者100人以上の企業です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">産業</th><th className="border border-slate-200 px-3 py-2 text-right">利用している企業</th><th className="border border-slate-200 px-3 py-2 text-right">うち全社的に利用</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">金融・保険業</td><td className="border border-slate-200 px-3 py-2 text-right">96.2％</td><td className="border border-slate-200 px-3 py-2 text-right">82.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">94.8％</td><td className="border border-slate-200 px-3 py-2 text-right">83.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">不動産業</td><td className="border border-slate-200 px-3 py-2 text-right">90.9％</td><td className="border border-slate-200 px-3 py-2 text-right">73.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">建設業</td><td className="border border-slate-200 px-3 py-2 text-right">88.6％</td><td className="border border-slate-200 px-3 py-2 text-right">73.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">85.4％</td><td className="border border-slate-200 px-3 py-2 text-right">62.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">卸売・小売業</td><td className="border border-slate-200 px-3 py-2 text-right">83.6％</td><td className="border border-slate-200 px-3 py-2 text-right">58.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス業、その他</td><td className="border border-slate-200 px-3 py-2 text-right">79.3％</td><td className="border border-slate-200 px-3 py-2 text-right">54.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運輸業・郵便業</td><td className="border border-slate-200 px-3 py-2 text-right">78.3％</td><td className="border border-slate-200 px-3 py-2 text-right">47.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">83.4％</td><td className="border border-slate-200 px-3 py-2 text-right">59.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">総務省「令和7年通信利用動向調査報告書（企業編）」図表3-2をもとに、利用率の高い順に当サイトが並べ替えました（n=2,489）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            利用している企業が使うサービスの内容は、「ファイル保管・データ共有」（73.2％）、「社内情報共有・ポータル」（61.3％）、「電子メール」（57.2％）の順で、SaaS として提供されることの多い用途が上位を占めています。「システム開発、Webサイト構築」は17.6％でした。なお、この調査は IaaS・PaaS・SaaS の区分では集計していません。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            担当するサービスモデルによって、日々の業務の範囲が変わります。IaaS を扱う場合はOSの更新やネットワーク設計、PaaS を扱う場合はアプリケーションの配置と設定、SaaS を扱う場合は導入時の設定と他システムとの連携が中心です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>基盤の設計・運用に関わりたい場合：<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link></li>
            <li>SaaS を開発する企業を検討する場合：<Link href="/industry/saas-industry/" className="text-blue-600 hover:underline">SaaS業界への転職ガイド</Link></li>
            <li>責任範囲とセキュリティを確認したい場合：<Link href="/knowledge/cloud-security/" className="text-blue-600 hover:underline">クラウドセキュリティとは</Link></li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票に「クラウド経験」とだけ書かれている場合は、面談で、どのサービスを使い、どこまでを自社で管理しているかを確認すると、業務内容を把握しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月27日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>NIST「SP 800-145 The NIST Definition of Cloud Computing」：<a href="https://csrc.nist.gov/pubs/sp/800/145/final" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/pubs/sp/800/145/final</a></li>
            <li>Microsoft Learn「クラウドにおける共同責任」：<a href="https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility</a></li>
            <li>Google Cloud「PaaS、IaaS、SaaS、CaaS の違い」：<a href="https://cloud.google.com/learn/paas-vs-iaas-vs-saas?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/paas-vs-iaas-vs-saas?hl=ja</a></li>
            <li>AWS「クラウドコンピューティングのタイプ」：<a href="https://aws.amazon.com/jp/types-of-cloud-computing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/types-of-cloud-computing/</a></li>
            <li>総務省「令和7年通信利用動向調査報告書（企業編）」：<a href="https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_002.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_002.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
              { name: "クラウドセキュリティとは", href: "/knowledge/cloud-security/" },
              { name: "プロビジョニングとは", href: "/knowledge/provisioning/" },
              { name: "Google Cloud 認定資格の一覧", href: "/knowledge/google-cloud-certifications/" },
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
