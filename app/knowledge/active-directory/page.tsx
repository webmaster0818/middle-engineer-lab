import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Active Directoryとは｜ドメイン・OU・Entra IDとの違いとサポート期限【2026年】";
const DESCRIPTION =
  "Active Directory（AD DS）とは、Windowsのネットワークでユーザーやコンピューターの情報を一元管理する仕組みです。ドメイン・OU・グループポリシー・Kerberos認証、Microsoft Entra IDとの違い、Windows Serverのサポート期限の残り日数を整理しました。";
const URL = "/knowledge/active-directory/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "structure", label: "フォレスト・ドメイン・OUの構造" },
  { id: "dc", label: "ドメインコントローラーとKerberos認証" },
  { id: "gpo", label: "グループポリシーの仕組み" },
  { id: "dn", label: "識別名（DN）の読み方と分解の実行例" },
  { id: "entra", label: "Microsoft Entra ID（旧Azure AD）との違い" },
  { id: "lifecycle", label: "Windows Serverのサポート期限と残り日数" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Active DirectoryとAD DSは同じものですか？",
    a: "一般に「Active Directory」と呼ばれる場合、多くはWindows Serverの役割であるActive Directory Domain Services（AD DS）を指します。Microsoftの資料では、AD FS（フェデレーション サービス）なども含めてActive Directory関連の機能として扱っています。",
  },
  {
    q: "Azure ADとMicrosoft Entra IDは別の製品ですか？",
    a: "同じ製品です。MicrosoftはAzure Active DirectoryをMicrosoft Entra IDに名称変更しており、サービスプランの表示名は2023年10月1日に変更されました。機能、ライセンス、価格は変わらないと説明されています。",
  },
  {
    q: "Microsoft Entra IDがあればActive Directoryは不要になりますか？",
    a: "環境によって異なります。Microsoftの比較資料では、Active DirectoryはDNS、DHCP、VPNなどオンプレミスの多くの基盤の土台になると説明されています。社内のサーバーや従来型のアプリを使い続ける組織では、Microsoft Entra Connectで両方を同期して併用する構成があります。",
  },
  {
    q: "Windows Server 2016のサポートはいつ終わりますか？",
    a: "Microsoft Lifecycleでは、延長サポートの終了日は2027年1月12日（米国太平洋時間）です。2026年12月24日時点で残り19日です。同じページには、有償の拡張セキュリティ更新プログラム（ESU）の期間も掲載されています。",
  },
  {
    q: "Kerberos認証で時刻のずれが問題になるのはなぜですか？",
    a: "Kerberosの仕様であるRFC 4120では、ネットワーク上の各ホストの時計がおおむね同期していることを前提とし、許容されるずれは一般に5分程度と説明しています。許容範囲を超えると認証が失敗する場合があります。",
  },
];

export default function ActiveDirectoryPage() {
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
          { name: "Active Directoryとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Active Directoryとは｜ドメイン・OUの仕組みとEntra IDとの違い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Active Directoryとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Active Directory（AD DS：Active Directory Domain Services）とは、ユーザーアカウント、コンピューター、プリンターなどの情報をまとめて保管し、サインインの認証とアクセスの制御を一元的に行うWindows Serverの仕組みです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・フォレストの中にドメイン、ドメインの中に組織単位（OU）を置く階層構造で管理します。</li>
              <li>・認証はドメインコントローラーが担い、Kerberos（RFC 4120）とLDAP（RFC 4511）という標準の通信規約を使います。</li>
              <li>・Microsoft Entra ID（旧Azure AD）はクラウド向けの別製品で、Active Directoryの名称は変更されていません。</li>
              <li>・当サイトの集計では、Windows Server 2016の延長サポート終了まで2026年12月24日時点で残り19日です。</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          Microsoftは、ユーザーごとに1つのIDでオンプレミスの複数のシステムを管理する目的で、Windows 2000にActive Directory Domain Servicesを導入したと説明しています。社員が1つのユーザー名とパスワードで社内のファイルサーバーやプリンターを利用できるのは、この仕組みによるものです。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          このページでは、Microsoft Learnの公式資料とIETFのRFCをもとに仕組みを説明し、識別名（DN）の分解を手元のPythonで実行した結果と、Windows Server各版のサポート期限の残り日数を当サイトで計算した結果を掲載します。
        </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "Microsoft Learn（AD DS・グループポリシー・Kerberos・Entra ID の公式資料）",
            "Microsoft Lifecycle（Windows Server 各版）",
            "RFC 4120・RFC 4511・RFC 4514",
            "識別名の分解・サポート残り日数の計算（当サイト）",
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

        <section id="structure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フォレスト・ドメイン・OUの構造</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftの資料では、AD DSの最上位の単位をフォレスト、その中の単位をドメイン、ドメインの中の単位を組織単位（OU）としています。この構造は「論理モデル」と呼ばれ、ドメインコントローラーの台数など物理的な配置とは切り離して設計します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">単位</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">主な特徴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">フォレスト</td><td className="border border-slate-200 px-3 py-2">1つ以上のドメインの集まり</td><td className="border border-slate-200 px-3 py-2">スキーマ（クラスと属性の定義）、構成情報、グローバルカタログを共有します。同じフォレスト内のドメインは、双方向の推移的な信頼関係で自動的に結ばれます。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ドメイン</td><td className="border border-slate-200 px-3 py-2">フォレスト内のパーティション</td><td className="border border-slate-200 px-3 py-2">ユーザーIDの管理、認証、信頼関係、レプリケーション（複製）の範囲になります。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組織単位（OU）</td><td className="border border-slate-200 px-3 py-2">ドメイン内のコンテナー</td><td className="border border-slate-200 px-3 py-2">グループポリシーの適用や管理権限の委任のために、オブジェクトをまとめます。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Learn「Active Directory 論理モデルとは」をもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            OUとグループは混同されやすい用語です。OUは管理の単位（どこに置くか）で、グループはアクセス権を与える単位（誰に許可するか）として使い分けます。Microsoftの比較資料でも、管理者権限の委任にはドメイン、OU、グループを組み合わせると説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AD DSには、このほかにスキーマ、フォレスト内のすべてのオブジェクトの情報を持つグローバルカタログ、検索のための照会とインデックスの機能、ドメインコントローラー間でデータを複製するレプリケーションの機能が含まれます。
          </p>
        </section>

        <section id="dc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ドメインコントローラーとKerberos認証</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ドメインコントローラー（DC）は、AD DSのデータベースを持ち、認証を行うサーバーです。Microsoftの資料によると、ドメイン内のすべてのドメインコントローラーはレプリケーションに参加し、そのドメインのディレクトリ情報の完全な複製を保持します。1台が停止しても他のDCで認証を続けられるよう、複数台で運用するのが一般的です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows Serverは、IETFが標準化したKerberos バージョン5（RFC 4120）を実装しています。Kerberosのキー配布センター（KDC）はすべてのドメインコントローラーで動作し、AD DSのデータベースをアカウントの情報源として使います。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>サインイン</strong>：利用者がサインインすると、端末はKDCに本人であることを証明し、チケット付与チケット（TGT）を受け取ります。</li>
            <li><strong>サービスチケットの取得</strong>：ファイルサーバーなどを使うとき、端末はTGTをKDCに示し、そのサービス用のチケットを受け取ります。</li>
            <li><strong>サービスへの接続</strong>：端末はサービスチケットを接続先に直接示します。接続先は、接続のたびにドメインコントローラーへ問い合わせる必要がありません。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            この流れにより、最初のサインイン後はパスワードを再入力せずに社内の複数のサービスを利用できます（シングルサインオン）。Microsoftは、以前の方式であるNTLMとの違いとして、Kerberosでは接続先のサーバーが本物かどうかも確認できる「相互認証」を挙げています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">規約</th><th className="border border-slate-200 px-3 py-2 text-left">用途</th><th className="border border-slate-200 px-3 py-2 text-left">RFCに記載されたポート番号</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Kerberos V5（RFC 4120・2005年7月）</td><td className="border border-slate-200 px-3 py-2">認証（チケットの発行）</td><td className="border border-slate-200 px-3 py-2">88番（UDP・TCP）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LDAP（RFC 4511・2006年6月）</td><td className="border border-slate-200 px-3 py-2">ディレクトリの検索・更新</td><td className="border border-slate-200 px-3 py-2">389番（TCP）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：RFC 4120 7.2節、RFC 4511 5.2節。いずれもStandards Track（標準化過程）の文書です。実際の環境では、設定により別のポートを使う場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            RFC 4120は、各ホストの時計がおおむね同期していることを前提とし、許容される時刻のずれは一般に5分程度と説明しています。ドメイン環境で時刻の同期が重視されるのは、このためです。
          </p>
        </section>

        <section id="gpo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">グループポリシーの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            グループポリシーは、OS、アプリケーション、ユーザーの設定を一元的に管理するWindowsの機能です。Active Directoryで使う場合、設定はグループポリシーオブジェクト（GPO）に保存し、サイト、ドメイン、OUのいずれかにリンクして適用範囲を決めます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>保存場所</strong>：GPOのうちグループポリシーコンテナーはActive Directoryのドメインパーティションに、グループポリシーテンプレートは各ドメインコントローラーのSYSVOLフォルダーに保存されます。</li>
            <li><strong>設定の種類</strong>：コンピューターの構成（電源管理やファイアウォールの規則など）と、ユーザーの構成（フォルダーのリダイレクトなど）に分かれます。</li>
            <li><strong>適用のタイミング</strong>：コンピューターの設定は起動時、ユーザーの設定はサインイン時に適用され、その後もバックグラウンドで定期的に更新されます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftは、OUをグループポリシーを割り当てられる最下位のコンテナーとし、ほとんどのGPOはOU単位で割り当てると説明しています。パスワードのポリシーなど一部の設定は、ドメイン単位で適用します。OUの構造を部署や拠点など管理の実態に合わせて設計すると、同じGPOを複製せずに済みます。
          </p>
        </section>

        <section id="dn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">識別名（DN）の読み方と分解の実行例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Active Directoryの各オブジェクトには、場所を表す「識別名（DN：Distinguished Name）」があります。Microsoftの資料では、オブジェクトと上位のコンテナーの相対識別名（RDN）を最上位まで連結した文字列と説明され、例として「CN=Users,DC=Fabrikam,DC=com」が挙げられています。識別名はフォレスト内で一意で、オブジェクトを移動・改名すると変わります。変わらない識別子としては、作成時に割り当てられるオブジェクトGUIDがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            文字列の書き方はRFC 4514で定められています。カンマ（,）でRDNを区切り、値の中にカンマや＋、＜、＞などを含む場合はバックスラッシュ（\）でエスケープします。当サイトでは、この規則に沿って識別名を分解するPythonのプログラム（標準ライブラリのみ）を作成し、2026年12月24日に実行しました。2つ目の例は説明用に作成したもので、ドメインには例示用に予約されたexample.comを使っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">入力した識別名</th><th className="border border-slate-200 px-3 py-2 text-left">分解結果（先頭から）</th><th className="border border-slate-200 px-3 py-2 text-left">ドメイン名</th><th className="border border-slate-200 px-3 py-2 text-left">上位からの経路</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2 break-all">CN=Users,DC=Fabrikam,DC=com</td><td className="border border-slate-200 px-3 py-2">CN=Users／DC=Fabrikam／DC=com</td><td className="border border-slate-200 px-3 py-2">Fabrikam.com</td><td className="border border-slate-200 px-3 py-2 break-all">Fabrikam.com/Users</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 break-all">CN=User\, Sample,OU=Sales,OU=Tokyo,DC=example,DC=com</td><td className="border border-slate-200 px-3 py-2">CN=User, Sample／OU=Sales／OU=Tokyo／DC=example／DC=com</td><td className="border border-slate-200 px-3 py-2">example.com</td><td className="border border-slate-200 px-3 py-2 break-all">example.com/Tokyo/Sales/User, Sample</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実行結果（2026年12月24日、Python 3.9）。DCはドメインの構成要素、OUは組織単位、CNは共通名を表します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            識別名は、末尾（右側）がドメイン、先頭（左側）がオブジェクト自身という順序で並びます。2つ目の例は、example.comドメインのTokyo OUの中のSales OUに置かれたユーザーを表します。名前の間のカンマは「\,」とエスケープしているため、区切りとして扱われていません。エスケープを考慮せずに単純にカンマで分割すると、「CN=User\」と「 Sample」の2つに誤って分かれます。スクリプトでユーザー情報を処理する際に注意が必要な点です。
          </p>
        </section>

        <section id="entra" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Microsoft Entra ID（旧Azure AD）との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MicrosoftはAzure Active Directory（Azure AD）をMicrosoft Entra IDに名称変更しました。理由として、Windows Server Active Directoryと混同されにくくすることなどを挙げています。サービスプランの表示名は2023年10月1日に変更され、ライセンス、契約条件、価格は変わらないと説明されています。一方、Active Directory、AD DS、AD FSの名称は変更の対象外です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Active Directory（AD DS）</th><th className="border border-slate-200 px-3 py-2 text-left">Microsoft Entra ID</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">提供形態</td><td className="border border-slate-200 px-3 py-2">Windows Serverの役割として自社で構築・運用</td><td className="border border-slate-200 px-3 py-2">クラウドのサービス（IDaaS）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な認証方式</td><td className="border border-slate-200 px-3 py-2">Kerberos、NTLM、LDAP</td><td className="border border-slate-200 px-3 py-2">OAuth 2.0、SAML、WS-*</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SaaSとの連携</td><td className="border border-slate-200 px-3 py-2">標準では非対応。AD FSなどのフェデレーションが必要</td><td className="border border-slate-200 px-3 py-2">対応するSaaSを認証に統合可能</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows端末の管理</td><td className="border border-slate-200 px-3 py-2">ドメイン参加とグループポリシー</td><td className="border border-slate-200 px-3 py-2">Entra参加とMicrosoft Intune</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">管理権限の委任</td><td className="border border-slate-200 px-3 py-2">ドメイン・OU・グループの組み合わせ</td><td className="border border-slate-200 px-3 py-2">組み込みロール（RBAC）とPrivileged Identity Management</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">パスワード以外の認証</td><td className="border border-slate-200 px-3 py-2">証明書、スマートカード</td><td className="border border-slate-200 px-3 py-2">多要素認証、FIDO2などのパスワードレス</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Learn「Active Directory と Microsoft Entra ID との比較」をもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            両者は置き換えの関係に限りません。Microsoftの資料では、既存のActive DirectoryのIDをMicrosoft Entra Connectでクラウドに同期する構成や、オンプレミスの従来型アプリにMicrosoft Entra アプリケーション プロキシ経由でアクセスさせる方法が紹介されています。社内のファイルサーバーはActive Directory、Microsoft 365などのクラウドはEntra IDで認証する併用の形があります。クラウド側の職種については<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアの解説</Link>をご覧ください。
          </p>
        </section>

        <section id="lifecycle" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Windows Serverのサポート期限と残り日数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ドメインコントローラーはWindows Server上で動作するため、OSのサポート期限が更新計画の基準になります。当サイトでは、Microsoft Lifecycleの各製品ページに記録された終了日時（協定世界時）を、同ページが基準とする米国太平洋時間に換算し、2026年12月24日からの残り日数をPythonで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">製品</th><th className="border border-slate-200 px-3 py-2 text-left">メインストリーム サポート終了</th><th className="border border-slate-200 px-3 py-2 text-left">延長サポート終了</th><th className="border border-slate-200 px-3 py-2 text-right">延長サポート終了までの残り日数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Windows Server 2012 / 2012 R2</td><td className="border border-slate-200 px-3 py-2">2018年10月9日</td><td className="border border-slate-200 px-3 py-2">2023年10月10日</td><td className="border border-slate-200 px-3 py-2 text-right">終了済み（ESUも2026年10月13日に終了）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows Server 2016</td><td className="border border-slate-200 px-3 py-2">2022年1月11日</td><td className="border border-slate-200 px-3 py-2">2027年1月12日</td><td className="border border-slate-200 px-3 py-2 text-right">19日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows Server 2019</td><td className="border border-slate-200 px-3 py-2">2024年1月9日</td><td className="border border-slate-200 px-3 py-2">2029年1月9日</td><td className="border border-slate-200 px-3 py-2 text-right">747日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows Server 2022</td><td className="border border-slate-200 px-3 py-2">2026年10月13日</td><td className="border border-slate-200 px-3 py-2">2031年10月14日</td><td className="border border-slate-200 px-3 py-2 text-right">1,755日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows Server 2025</td><td className="border border-slate-200 px-3 py-2">2029年11月13日</td><td className="border border-slate-200 px-3 py-2">2034年11月14日</td><td className="border border-slate-200 px-3 py-2 text-right">2,882日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Lifecycle 各製品ページ（2026年12月24日確認）。ページ内の終了日時は協定世界時の「翌日6時59分59秒」などで記録されており、太平洋時間ではその前日の23時台に当たるため、太平洋時間の日付で掲載しています。日本語ページの画面表示では1日後の日付に見える場合があります。残り日数は当サイトの計算です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月24日時点で、Windows Server 2016は延長サポートの終了が目前に迫っています。Windows Server 2016のページには、2027年1月から2030年1月までの有償の拡張セキュリティ更新プログラム（ESU）の期間も掲載されています。Windows Server 2022はメインストリーム サポートを終え、延長サポートの期間に入っています。ESUの利用条件や費用は契約形態によって異なるため、ご利用前にMicrosoftの公式情報をご確認ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Active Directoryの設計・構築・運用は、主に<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニア</Link>や、社内の情報システムを担う<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SE</Link>の業務です。アカウントの作成・削除、OUとGPOの設計、ドメインコントローラーの更新、Entra IDとの同期の管理などが含まれます。上の表のとおりWindows Server 2016のサポート終了が近いため、ドメインコントローラーの移行も実務上の課題になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            関連するMicrosoftの認定資格では、AD DSを主に扱っていた試験AZ-800（Windows Server ハイブリッド コア インフラストラクチャの管理）が2026年9月30日に廃止されています。同試験の学習ガイドでは、AD DSのデプロイと管理が出題範囲の30〜35%を占めていました。クラウド側では、試験AZ-104（Azure管理者）の出題範囲のうち「Azure IDとガバナンスの管理」が20〜25%で、Microsoft Entraのユーザーとグループの管理が含まれます。AZ-104の転職での扱いは<Link href="/cert/azure-administrator/" className="text-blue-600 hover:underline">Azure Administrator（AZ-104）の解説</Link>で扱っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書には、管理したユーザー数やドメインコントローラーの台数、OS移行やEntra IDとの同期の構築など、担当した範囲を具体的に書くと、経験の内容が伝わります。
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
            <li>Microsoft Learn Active Directory Domain Services の概要：<a href="https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview</a></li>
            <li>Microsoft Learn Active Directory 論理モデルとは：<a href="https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model</a></li>
            <li>Microsoft Learn Windows Serverのグループ ポリシーの概要：<a href="https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/manage/group-policy/group-policy-overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/manage/group-policy/group-policy-overview</a></li>
            <li>Microsoft Learn Windows Server での Kerberos 認証の概要：<a href="https://learn.microsoft.com/ja-jp/windows-server/security/kerberos/kerberos-authentication-overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows-server/security/kerberos/kerberos-authentication-overview</a></li>
            <li>Microsoft Learn オブジェクト名と ID：<a href="https://learn.microsoft.com/ja-jp/windows/win32/ad/object-names-and-identities" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/win32/ad/object-names-and-identities</a></li>
            <li>Microsoft Learn Azure Active Directory の新しい名称：<a href="https://learn.microsoft.com/ja-jp/entra/fundamentals/new-name" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/entra/fundamentals/new-name</a></li>
            <li>Microsoft Learn Active Directory と Microsoft Entra ID との比較：<a href="https://learn.microsoft.com/ja-jp/entra/fundamentals/compare" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/entra/fundamentals/compare</a></li>
            <li>Microsoft Lifecycle Windows Server 2012：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2012</a></li>
            <li>Microsoft Lifecycle Windows Server 2012 R2：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2012-r2" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2012-r2</a></li>
            <li>Microsoft Lifecycle Windows Server 2016：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2016" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2016</a></li>
            <li>Microsoft Lifecycle Windows Server 2019：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2019" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2019</a></li>
            <li>Microsoft Lifecycle Windows Server 2022：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2022" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2022</a></li>
            <li>Microsoft Lifecycle Windows Server 2025：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/windows-server-2025</a></li>
            <li>Microsoft Learn 試験 AZ-800 の学習ガイド：<a href="https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-800" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-800</a></li>
            <li>Microsoft Learn 試験 AZ-104 の学習ガイド：<a href="https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-104" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-104</a></li>
            <li>RFC 4120 The Kerberos Network Authentication Service (V5)：<a href="https://www.rfc-editor.org/rfc/rfc4120" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc4120</a></li>
            <li>RFC 4511 Lightweight Directory Access Protocol (LDAP): The Protocol：<a href="https://www.rfc-editor.org/rfc/rfc4511" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc4511</a></li>
            <li>RFC 4514 LDAP: String Representation of Distinguished Names：<a href="https://www.rfc-editor.org/rfc/rfc4514" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc4514</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "インフラエンジニアとは", href: "/knowledge/infra-engineer/" },
              { name: "社内SEとは", href: "/knowledge/shanai-se/" },
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
              { name: "Azure Administrator（AZ-104）", href: "/cert/azure-administrator/" },
              { name: "Azure Fundamentals（AZ-900）", href: "/cert/azure-fundamentals/" },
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
