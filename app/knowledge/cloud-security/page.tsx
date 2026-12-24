import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "クラウドセキュリティとは｜責任共有モデル・設定ミス対策・ISMAPの基礎【2026年】";
const DESCRIPTION =
  "クラウドセキュリティとは、クラウド上のデータやシステムを守る取り組みです。AWS・Azure・Google Cloudの責任共有モデル、設定ミスの典型例、ISMAPや総務省ガイドラインなどの公的な基準、企業の利用状況の当サイト集計を整理しました。";
const URL = "/knowledge/cloud-security/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "shared", label: "責任共有モデル（AWS・Azure・Google Cloud）" },
  { id: "threat", label: "主な脅威と設定ミスの典型例" },
  { id: "standard", label: "公的な基準とガイドライン" },
  { id: "data", label: "企業のクラウド利用とセキュリティの不安（当サイト集計）" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "クラウドを使えば、セキュリティはクラウド事業者に任せられますか？",
    a: "任せられるのは一部です。AWS・Microsoft・Googleはいずれも、データセンターや物理的な設備は事業者が守り、データとアクセスの管理は利用者が担うと説明しています。どのサービスを使っても、データ・アカウント・権限の管理は利用者の責任として残ります。",
  },
  {
    q: "クラウドの情報漏えいで多い原因は何ですか？",
    a: "総務省のガイドラインは、設定不備（設定ミス）による情報流出のおそれがある事案が増えていると指摘しています。同ガイドラインが引用するIPAの2021年の届出状況では、不正アクセスの原因のうち設定不備が約17.7%で第3位でした。",
  },
  {
    q: "ISMAPとは何ですか？",
    a: "政府が求めるセキュリティ要求を満たすクラウドサービスを事前に評価・登録する制度で、令和2年6月に運用が始まりました。政府機関等は、原則として登録されたサービスから調達します。",
  },
  {
    q: "クラウドセキュリティに関係する資格はありますか？",
    a: "AWSのAWS Certified Security - Specialty、Cloud Security AllianceのCCSK（Certificate of Cloud Security Knowledge）などがあります。試験の内容や料金は変わることがあるため、受験前に各団体の公式ページをご確認ください。",
  },
];

export default function CloudSecurityPage() {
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
          { name: "クラウドセキュリティとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">クラウドセキュリティとは｜責任共有モデルと設定ミス対策の基礎</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】クラウドセキュリティとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>クラウドセキュリティとは、クラウドサービス上のデータ・システム・アカウントを、不正アクセスや情報漏えい、設定ミスなどから守るための対策の総称です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・守る範囲は、クラウド事業者と利用者で分担します（責任共有モデル）。データ・アカウント・権限の管理は、どのサービスでも利用者の責任です。</li>
              <li>・総務省は、利用者の設定不備による情報流出のおそれがある事案の増加を受け、2022年10月に設定ミス対策のガイドラインを策定しました。</li>
              <li>・政府機関のクラウド調達では、ISMAPに登録されたサービスから選ぶことが原則です。</li>
              <li>・当サイトが総務省の統計を集計したところ、クラウドを使う予定がない企業の26.6%が理由に「セキュリティに不安がある」を挙げていました。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            クラウドでは、サーバーやネットワークの設備をクラウド事業者が管理します。そのため、社内にサーバーを置く場合（オンプレミス）とは、利用者が守るべき範囲が変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは、主要3社の公式資料と国の資料をもとに、責任の分担、主な脅威、公的な基準を整理します。あわせて、総務省「令和7年通信利用動向調査」の公開データを当サイトで集計した結果を掲載します。
          </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "AWS・Microsoft Azure・Google Cloud の責任共有モデルの公式解説",
            "総務省「クラウドサービス利用・提供における適切な設定のためのガイドライン」",
            "国家サイバー統括室 ISMAPの解説、NIST・CSAの公開資料",
            "総務省「令和7年通信利用動向調査」企業編（e-Stat）の当サイト集計",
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

        <section id="shared" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">責任共有モデル（AWS・Azure・Google Cloud）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            責任共有モデルとは、クラウドのセキュリティについて、クラウド事業者が担う範囲と利用者が担う範囲を分ける考え方です。AWSは、事業者の責任を「クラウドのセキュリティ」、利用者の責任を「クラウドにおけるセキュリティ」と表現しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftは、Azureの解説で、スタックの領域ごとの分担を表にしています。以下はその表を当サイトで日本語に整えたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">領域</th><th className="border border-slate-200 px-3 py-2 text-left">オンプレミス</th><th className="border border-slate-200 px-3 py-2 text-left">IaaS</th><th className="border border-slate-200 px-3 py-2 text-left">PaaS</th><th className="border border-slate-200 px-3 py-2 text-left">SaaS</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">顧客データ</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">構成と設定</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IDとユーザー</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">クライアントデバイス</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">共有</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アプリケーション</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">共有</td><td className="border border-slate-200 px-3 py-2">共有</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ネットワーク制御</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">共有</td><td className="border border-slate-200 px-3 py-2">Microsoft</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オペレーティングシステム</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">Microsoft</td><td className="border border-slate-200 px-3 py-2">Microsoft</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">物理ホスト・物理ネットワーク・物理データセンター</td><td className="border border-slate-200 px-3 py-2">利用者</td><td className="border border-slate-200 px-3 py-2">Microsoft</td><td className="border border-slate-200 px-3 py-2">Microsoft</td><td className="border border-slate-200 px-3 py-2">Microsoft</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Learn「クラウドにおける共同責任」の責任マトリックスを当サイトで整理（2026年12月24日確認）。物理の3領域は同じ分担のため1行にまとめています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            3社の説明を同じ項目で並べると、表現は異なりますが、分担の考え方はほぼ共通しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">AWS</th><th className="border border-slate-200 px-3 py-2 text-left">Microsoft Azure</th><th className="border border-slate-200 px-3 py-2 text-left">Google Cloud</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">モデルの呼び方</td><td className="border border-slate-200 px-3 py-2">責任共有モデル</td><td className="border border-slate-200 px-3 py-2">共有責任モデル（共同責任）</td><td className="border border-slate-200 px-3 py-2">責任の共有と運命の共有</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事業者が常に担う範囲</td><td className="border border-slate-200 px-3 py-2">サービスを実行するインフラストラクチャ（ハードウェア、ソフトウェア、ネットワーク、施設）</td><td className="border border-slate-200 px-3 py-2">データセンターの物理的なセキュリティ、物理ネットワーク、物理ホスト</td><td className="border border-slate-200 px-3 py-2">基盤となるネットワークとインフラストラクチャ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用者が常に担う範囲</td><td className="border border-slate-200 px-3 py-2">データの管理（暗号化の選択を含む）、IAMでの適切な権限の付与</td><td className="border border-slate-200 px-3 py-2">データ、エンドポイント、アカウント、アクセス管理</td><td className="border border-slate-200 px-3 py-2">アクセスポリシーとデータ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IaaSでの利用者の範囲の例</td><td className="border border-slate-200 px-3 py-2">EC2のゲストOSの更新とパッチ、アプリケーション、セキュリティグループの設定</td><td className="border border-slate-200 px-3 py-2">アプリケーションとすべてのネットワークセキュリティの構成</td><td className="border border-slate-200 px-3 py-2">セキュリティ責任の大部分</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の公式解説をもとに当サイトで比較（2026年12月24日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleは、責任の共有だけではインシデント対応などの課題に対処しきれないとして、事業者と利用者が継続的に協力する「運命の共有」という考え方を加えています。同社の解説では、設定ミスや認証情報の盗難によって起きるインシデントもあると説明されています。
          </p>
        </section>

        <section id="threat" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主な脅威と設定ミスの典型例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省のガイドラインは、クラウドサービスを利用する事業者で、設定不備による顧客の個人情報の流失のおそれに至る事案が増えていると指摘しています。同ガイドラインが引用するIPA「コンピュータウイルス・不正アクセスの届出状況 2021年」では、不正アクセスの原因のうち設定不備が約17.7%を占め、第3位でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同ガイドラインは、セキュリティ設定項目を類型に分け、設定不備があった場合のリスクを示しています。主なものは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">設定項目の類型</th><th className="border border-slate-200 px-3 py-2 text-left">設定不備があった場合のリスク（要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">IDとアクセス管理（IAM）</td><td className="border border-slate-200 px-3 py-2">管理者権限の設定が甘いと外部から侵入されやすくなります。退職者のIDの放置や、APIのアクセスキーの管理不足は、システム全体の乗っ取りにつながるおそれがあります。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ロギングとモニタリング</td><td className="border border-slate-200 px-3 py-2">ログの設定は初期状態でオフのことが多く、解除を忘れると異常に気付けません。保存期間が短いと、事後の解析ができません。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オブジェクトストレージ</td><td className="border border-slate-200 px-3 py-2">アクセス権の設定を厳密に行わず、情報漏えいを起こした事例があります。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仮想マシン・ネットワーク</td><td className="border border-slate-200 px-3 py-2">セキュリティパッチの未適用や基本的なネットワーク設定の漏れは、不正アクセスやマルウェア感染のリスクを高めます。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">鍵管理・データベース・コンテナ</td><td className="border border-slate-200 px-3 py-2">秘密鍵の保管方法や、初期設定値の確認が不十分な場合、情報漏えいや不正操作につながります。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「クラウドサービス利用・提供における適切な設定のためのガイドライン」（2022年10月）の図表Ⅱ．１．１－１・１－２を当サイトで要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同ガイドラインは、公表された事例として、SaaSの機能変更で初期設定のセキュリティ水準が下がったことに利用企業が気付かなかった例、従業員が個人で使ったクラウドに業務の機密情報を公開設定で置いていた例、業務委託先がデータ移行の際にストレージを公開設定にしていた例を挙げています。要因として、設定値への理解不足、委託先管理やシャドーITへの対応の不備、体系的な対策の不備を指摘しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、クラウドの障害は、攻撃とは別に可用性の面で業務に影響します。大規模な障害の例は<Link href="/knowledge/aws-outage/" className="text-blue-600 hover:underline">AWSの障害の解説</Link>で扱っています。
          </p>
        </section>

        <section id="standard" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的な基準とガイドライン</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">発行元・時期</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ISMAP（政府情報システムのためのセキュリティ評価制度）</td><td className="border border-slate-200 px-3 py-2">NISC・デジタル庁・総務省・経済産業省が所管（国家サイバー統括室の解説による）、令和2年6月運用開始</td><td className="border border-slate-200 px-3 py-2">政府の要求を満たすクラウドサービスを事前に評価・登録する制度</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">クラウドサービス利用・提供における適切な設定のためのガイドライン</td><td className="border border-slate-200 px-3 py-2">総務省、2022年10月（2024年4月に解説版の「クラウドの設定ミス対策ガイドブック」）</td><td className="border border-slate-200 px-3 py-2">利用者・事業者の双方が設定ミスを防ぐための対策とベストプラクティス</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">NIST SP 800-144</td><td className="border border-slate-200 px-3 py-2">米国国立標準技術研究所（NIST）、2011年12月</td><td className="border border-slate-200 px-3 py-2">パブリッククラウドのセキュリティとプライバシーの課題と、外部委託時の考慮事項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">NIST SP 800-210</td><td className="border border-slate-200 px-3 py-2">NIST、2020年7月</td><td className="border border-slate-200 px-3 py-2">IaaS・PaaS・SaaSごとのアクセス制御の指針</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CSA Security Guidance v5 ／ Cloud Controls Matrix（CCM）</td><td className="border border-slate-200 px-3 py-2">Cloud Security Alliance（CSA）</td><td className="border border-slate-200 px-3 py-2">Guidance v5は12の領域で構成。CCMは17領域・207の管理目標からなる管理策の枠組み</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各発行元の公式ページ（2026年12月24日確認）。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">ISMAP</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ISMAPは、国際標準等を踏まえた管理基準（ISMAP管理基準）にもとづき、第三者の監査機関が監査したクラウドサービスを「ISMAP等クラウドサービスリスト」に登録する制度です。政府機関等は、原則としてこのリストに掲載されたサービスから調達します。国家サイバー統括室は、民間でもリストを参照することで、安全性を評価されたサービスの活用が進むことを期待するとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            リスクの小さな業務・情報に用いるSaaSを対象とする「ISMAP-LIU」は、令和4年11月1日に運用が始まりました。登録サービスのリストは、IPAが運用するISMAPポータルサイトで公開されています。ただし、同サイトはrobots.txtで自動取得を拒否しているため、当サイトでは登録数の集計を行っていません。最新の登録状況は同サイトでご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">総務省のガイドライン</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省のガイドラインは、設定ミスを防ぐ基本的な考え方として、利用者・事業者の双方がクラウドの特性とリスクを認識すること、自身の責任範囲を理解して共通認識にすること、双方のコミュニケーションを密にして対策を実施することの3点を挙げています。利用側の対策は、組織体制・人材育成、作業規則・マニュアル、設定管理などに分けて、【基本】と【推奨】の区分で整理されています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業のクラウド利用とセキュリティの不安（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、総務省「令和7年通信利用動向調査」企業編（調査時点：令和7年8月末、e-Statで2026年5月29日公開）のうち、表11「クラウドサービスの利用状況」と表15「クラウドサービスを利用しない理由」のCSVを2026年12月24日に取得し、Pythonで並べ替えと計算を行いました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">利用している</th><th className="border border-slate-200 px-3 py-2 text-right">うち全社的に利用</th><th className="border border-slate-200 px-3 py-2 text-right">利用予定もない</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体（2,489社）</td><td className="border border-slate-200 px-3 py-2 text-right">83.4%</td><td className="border border-slate-200 px-3 py-2 text-right">59.9%</td><td className="border border-slate-200 px-3 py-2 text-right">6.8%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">金融・保険業</td><td className="border border-slate-200 px-3 py-2 text-right">96.2%</td><td className="border border-slate-200 px-3 py-2 text-right">82.3%</td><td className="border border-slate-200 px-3 py-2 text-right">2.2%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">94.8%</td><td className="border border-slate-200 px-3 py-2 text-right">83.3%</td><td className="border border-slate-200 px-3 py-2 text-right">2.2%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運輸業・郵便業</td><td className="border border-slate-200 px-3 py-2 text-right">78.3%</td><td className="border border-slate-200 px-3 py-2 text-right">47.8%</td><td className="border border-slate-200 px-3 py-2 text-right">10.6%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">資本金1,000万〜3,000万円未満</td><td className="border border-slate-200 px-3 py-2 text-right">74.8%</td><td className="border border-slate-200 px-3 py-2 text-right">47.1%</td><td className="border border-slate-200 px-3 py-2 text-right">10.8%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">資本金50億円以上</td><td className="border border-slate-200 px-3 py-2 text-right">99.8%</td><td className="border border-slate-200 px-3 py-2 text-right">82.7%</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「令和7年通信利用動向調査」企業編 表11（e-Stat）。産業は利用率の上位2・最下位、資本金は利用率の最低・最高の区分を当サイトで抽出。「—」は表で該当なし。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            資本金の区分で見ると、利用率が最も低い区分（1,000万〜3,000万円未満、74.8%）と最も高い区分（50億円以上、99.8%）の差は25.0ポイントでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            次に、「利用しておらず、今後も利用する予定がない」と回答した企業が挙げた理由を、割合の高い順に並べました（複数回答）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">順位</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2">必要がない</td><td className="border border-slate-200 px-3 py-2 text-right">46.5%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2</td><td className="border border-slate-200 px-3 py-2">クラウドの導入に伴う既存システムの改修コストが大きい</td><td className="border border-slate-200 px-3 py-2 text-right">28.7%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2">情報漏えいなどセキュリティに不安がある</td><td className="border border-slate-200 px-3 py-2 text-right">26.6%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">ネットワークの安定性に対する不安がある</td><td className="border border-slate-200 px-3 py-2 text-right">13.1%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5</td><td className="border border-slate-200 px-3 py-2">通信費用がかさむ</td><td className="border border-slate-200 px-3 py-2 text-right">11.5%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 表15（対象：利用しておらず今後も利用予定がない企業、集計150社）。「その他」（12.1%）を除いて当サイトで順位付け。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            セキュリティへの不安は、「必要がない」「改修コスト」に次ぐ第3位でした。全体に占める「利用予定もない」企業の割合（6.8%）にこの26.6%を掛けると、セキュリティへの不安を理由にクラウドを使う予定がない企業は、全体の約1.8%と概算できます。表15の集計対象は150社と少ないため、この値は目安としてご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            責任共有モデルで利用者側に残るIAM・ネットワーク・ログ・暗号鍵などの設定は、クラウド環境を構築・運用する<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニア</Link>の業務と重なります。総務省のガイドラインも、利用側の対策としてクラウドに関する人材の組織的な育成と、設定に関する技術力の向上を挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            インシデントが起きた際の対応体制は、<Link href="/knowledge/csirt/" className="text-blue-600 hover:underline">CSIRT</Link>が担うことが多い分野です。セキュリティ職全般の求人動向は<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティの転職ガイド</Link>で扱っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            関連する資格として、AWSの「AWS Certified Security - Specialty」があります。公式ページによると、試験時間は170分、問題数は65問、受験料は300米ドルです。また、Cloud Security AllianceはCCSK（Certificate of Cloud Security Knowledge）を実施しています。職務経歴書には、担当したクラウドの種類、権限設計やログ監視の範囲、設定診断の実施経験などを具体的に書くと、経験の内容が伝わります。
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
            <li>AWS 責任共有モデル：<a href="https://aws.amazon.com/jp/compliance/shared-responsibility-model/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/compliance/shared-responsibility-model/</a></li>
            <li>Microsoft Learn クラウドにおける共同責任：<a href="https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility</a></li>
            <li>Google Cloud における責任と運命の共有：<a href="https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate?hl=ja</a></li>
            <li>総務省 クラウドサービス利用・提供における適切な設定のためのガイドライン（PDF）：<a href="https://www.soumu.go.jp/main_content/000843318.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000843318.pdf</a></li>
            <li>総務省 報道資料「クラウドの設定ミス対策ガイドブック」の公表：<a href="https://www.soumu.go.jp/menu_news/s-news/01cyber01_02000001_00209.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/menu_news/s-news/01cyber01_02000001_00209.html</a></li>
            <li>国家サイバー統括室 政府情報システムのためのセキュリティ評価制度（ISMAP）：<a href="https://www.cyber.go.jp/policy/group/general/ismap.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cyber.go.jp/policy/group/general/ismap.html</a></li>
            <li>NIST SP 800-144：<a href="https://csrc.nist.gov/pubs/sp/800/144/final" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/pubs/sp/800/144/final</a></li>
            <li>NIST SP 800-210：<a href="https://csrc.nist.gov/pubs/sp/800/210/final" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/pubs/sp/800/210/final</a></li>
            <li>CSA Security Guidance：<a href="https://cloudsecurityalliance.org/research/guidance" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloudsecurityalliance.org/research/guidance</a></li>
            <li>CSA Cloud Controls Matrix：<a href="https://cloudsecurityalliance.org/research/cloud-controls-matrix" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloudsecurityalliance.org/research/cloud-controls-matrix</a></li>
            <li>CSA CCSK：<a href="https://cloudsecurityalliance.org/education/ccsk" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloudsecurityalliance.org/education/ccsk</a></li>
            <li>AWS Certified Security - Specialty：<a href="https://aws.amazon.com/jp/certification/certified-security-specialty/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/certification/certified-security-specialty/</a></li>
            <li>総務省 令和7年通信利用動向調査 企業編（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200356&tstat=000001243701&cycle=0&tclass1=000001243758&layout=datalist" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200356&tstat=000001243701&cycle=0&tclass1=000001243758&layout=datalist</a>（表11：statInfId=000040458754、表15：statInfId=000040458758）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
              { name: "CSIRTとは", href: "/knowledge/csirt/" },
              { name: "AWSの障害の解説", href: "/knowledge/aws-outage/" },
              { name: "AWS認定資格の一覧", href: "/knowledge/aws-certifications/" },
              { name: "セキュリティの転職ガイド", href: "/skill/security/" },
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
