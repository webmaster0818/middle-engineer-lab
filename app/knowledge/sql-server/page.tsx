import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SQL Serverとは？無料版と有料版の違い、サポート期限、SQLとの違いを公式資料で解説【2026年】";
const DESCRIPTION =
  "SQL Serverは、マイクロソフトのリレーショナルデータベース管理システムです。SQLやMySQLとの違い、無料のExpress・Developerと有料版の上限、2016〜2025の5バージョンのサポート終了日、動作環境を公式資料で整理しました。";
const URL = "/knowledge/sql-server/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "SQL Serverとは：SQL・MySQLとの違い" },
  { id: "editions", label: "エディションの違いと無料で使える範囲" },
  { id: "support", label: "バージョンごとのサポート終了日" },
  { id: "components", label: "主な構成要素とツール" },
  { id: "requirements", label: "動作環境" },
  { id: "new", label: "SQL Server 2025の主な変更点" },
  { id: "career", label: "学習の始め方と、転職での見方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SQL Serverとは簡単に言うと何ですか？",
    a: "マイクロソフトが提供する、データを表の形で保存・検索・更新するためのデータベース管理システムです。業務システムやWebサービスのデータの保管場所として使われます。",
  },
  {
    q: "SQLとSQL Serverの違いは何ですか？",
    a: "SQLはデータベースを操作するための言語で、SQL Serverはその言語を使って操作する製品です。MySQLやPostgreSQLも、同じくSQLで操作する別の製品です。",
  },
  {
    q: "SQL Serverは無料で使えますか？",
    a: "Expressは無料で、本番環境でも使えます。CPUは4コア、メモリは1,410MB、データベース容量は50GBが上限です（2025の場合）。Developerエディションも無料ですが、開発とテスト専用です。",
  },
  {
    q: "SQL Server 2016はまだ使えますか？",
    a: "動作はしますが、延長サポートは2026年7月14日に終了しました。有償の拡張セキュリティ更新プログラムを契約しない限り、セキュリティ更新は提供されません。",
  },
  {
    q: "SQL ServerはMacやLinuxで動きますか？",
    a: "Linuxには2017から対応しています。Macには直接インストールできません。x64のCPUが必要なため、Appleシリコン搭載のMacでは、クラウド上の環境などを利用する方法があります。",
  },
];

export default function SqlServerPage() {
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
          { name: "SQL Serverとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">SQL Serverとは？エディションの違いとサポート期限を公式資料で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SQL Serverとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SQL Server（Microsoft SQL Server）とは、マイクロソフトが提供するリレーショナルデータベース管理システム（RDBMS）です。データの保存・検索・更新を担い、業務システムやWebサービスの裏側で使われます。最新版はSQL Server 2025です（2026年12月28日時点）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・「SQL」はデータベースを操作する言語、「SQL Server」はその言語で操作する製品の名前です</li>
              <li>・無料で使えるのは、本番でも使えるExpressと、開発・テスト専用のDeveloper（2種類）です</li>
              <li>・SQL Server 2016の延長サポートは2026年7月14日に終了しました。次は2017で、2027年10月12日に終了します</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、Microsoft Learnの公式資料を2026年12月28日に確認して作成しました。価格は、公式の価格ページを確認できなかったため掲載していません。
          </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "Microsoft Learn「What is SQL Server?」「Editions and supported features of SQL Server 2025」ほか",
            "Microsoft ライフサイクル（SQL Server 2016〜2025）",
            "Stack Overflow Developer Survey 2025（当サイト「SQLの基礎」の掲載値）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">SQL Serverとは：SQL・MySQLとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Learnは、SQL Serverをリレーショナルデータベース管理システムと説明しています。アプリケーションや管理ツールはSQL Serverに接続し、「Transact-SQL（T-SQL）」という言語で命令を送ります。T-SQLはマイクロソフトのSQL製品で使われるSQLの方言で、細かな書き方は他の製品と異なる場合があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">説明</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">SQL</td><td className="border border-slate-200 px-3 py-2">言語</td><td className="border border-slate-200 px-3 py-2">データベースを操作するための言語。国際規格があります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SQL Server</td><td className="border border-slate-200 px-3 py-2">製品</td><td className="border border-slate-200 px-3 py-2">マイクロソフトのデータベース管理システム。T-SQLで操作します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MySQL</td><td className="border border-slate-200 px-3 py-2">製品</td><td className="border border-slate-200 px-3 py-2">オラクルが提供するデータベース管理システム。無償のコミュニティ版があります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Azure SQL Database</td><td className="border border-slate-200 px-3 py-2">クラウドサービス</td><td className="border border-slate-200 px-3 py-2">SQL Serverと同じデータベースエンジンを使う、Azureのマネージドサービス</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQLの基本の命令は<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>、製品と言語の違いは<Link href="/knowledge/mysql-vs-sql/" className="text-blue-600 hover:underline">MySQLとSQLの違い</Link>で詳しく説明しています。
          </p>
        </section>

        <section id="editions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エディションの違いと無料で使える範囲</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQL Server 2025には6種類のエディションがあります。以前提供されていたWebエディションは、2025で廃止されました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">エディション</th><th className="border border-slate-200 px-3 py-2 text-left">費用</th><th className="border border-slate-200 px-3 py-2 text-left">本番での利用</th><th className="border border-slate-200 px-3 py-2 text-left">特徴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Enterprise</td><td className="border border-slate-200 px-3 py-2">有料</td><td className="border border-slate-200 px-3 py-2">可</td><td className="border border-slate-200 px-3 py-2">全ての機能を利用できる最上位版</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Standard</td><td className="border border-slate-200 px-3 py-2">有料</td><td className="border border-slate-200 px-3 py-2">可</td><td className="border border-slate-200 px-3 py-2">基本的な機能を備えた中規模向け</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Express</td><td className="border border-slate-200 px-3 py-2">無料</td><td className="border border-slate-200 px-3 py-2">可</td><td className="border border-slate-200 px-3 py-2">学習や小規模なアプリ向け。容量などに上限あり</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Enterprise Developer</td><td className="border border-slate-200 px-3 py-2">無料</td><td className="border border-slate-200 px-3 py-2">不可</td><td className="border border-slate-200 px-3 py-2">Enterpriseと同じ機能。開発・テスト専用</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Standard Developer</td><td className="border border-slate-200 px-3 py-2">無料</td><td className="border border-slate-200 px-3 py-2">不可</td><td className="border border-slate-200 px-3 py-2">Standardと同じ機能。開発・テスト専用。2025で新設</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Evaluation</td><td className="border border-slate-200 px-3 py-2">無料（180日間）</td><td className="border border-slate-200 px-3 py-2">評価用</td><td className="border border-slate-200 px-3 py-2">Enterpriseと同じ機能を期間限定で試せる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            本番で使える3つのエディションの主な上限は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Enterprise</th><th className="border border-slate-200 px-3 py-2 text-left">Standard</th><th className="border border-slate-200 px-3 py-2 text-left">Express</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">CPU</td><td className="border border-slate-200 px-3 py-2">OSの上限まで</td><td className="border border-slate-200 px-3 py-2">4ソケットまたは32コアの少ない方</td><td className="border border-slate-200 px-3 py-2">1ソケットまたは4コアの少ない方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メモリ（バッファープール）</td><td className="border border-slate-200 px-3 py-2">OSの上限まで</td><td className="border border-slate-200 px-3 py-2">256GB</td><td className="border border-slate-200 px-3 py-2">1,410MB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベースの最大容量</td><td className="border border-slate-200 px-3 py-2">524PB</td><td className="border border-slate-200 px-3 py-2">524PB</td><td className="border border-slate-200 px-3 py-2">50GB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Always On 可用性グループ</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">基本機能のみ</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">バックアップの圧縮</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">バックアップの暗号化</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Learn「Editions and supported features of SQL Server 2025」。上限はインスタンスごと、容量はデータベースごとの値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Expressは費用がかかりませんが、メモリの上限が約1.4GBのため、データ量や同時利用者が増える用途では先に処理速度が課題になりやすいと考えられます。移行を見込む場合は、Standard Developerで事前に動作を確認できます。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">バージョンごとのサポート終了日</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQL Serverは、発売から少なくとも10年間サポートされます。前半5年のメインストリームサポートでは機能の改善とセキュリティ更新が、後半5年の延長サポートではセキュリティ更新だけが提供されます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">バージョン</th><th className="border border-slate-200 px-3 py-2 text-left">提供開始</th><th className="border border-slate-200 px-3 py-2 text-left">メインストリーム終了</th><th className="border border-slate-200 px-3 py-2 text-left">延長サポート終了</th><th className="border border-slate-200 px-3 py-2 text-right">2026年12月28日からの残り日数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">SQL Server 2025</td><td className="border border-slate-200 px-3 py-2">2025年11月18日</td><td className="border border-slate-200 px-3 py-2">2031年1月6日</td><td className="border border-slate-200 px-3 py-2">2036年1月6日</td><td className="border border-slate-200 px-3 py-2 text-right">3,296日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SQL Server 2022</td><td className="border border-slate-200 px-3 py-2">2022年11月16日</td><td className="border border-slate-200 px-3 py-2">2028年1月11日</td><td className="border border-slate-200 px-3 py-2">2033年1月11日</td><td className="border border-slate-200 px-3 py-2 text-right">2,206日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SQL Server 2019</td><td className="border border-slate-200 px-3 py-2">2019年11月4日</td><td className="border border-slate-200 px-3 py-2">2025年2月28日</td><td className="border border-slate-200 px-3 py-2">2030年1月8日</td><td className="border border-slate-200 px-3 py-2 text-right">1,107日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">SQL Server 2017</td><td className="border border-slate-200 px-3 py-2">2017年9月29日</td><td className="border border-slate-200 px-3 py-2">2022年10月11日</td><td className="border border-slate-200 px-3 py-2">2027年10月12日</td><td className="border border-slate-200 px-3 py-2 text-right">288日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SQL Server 2016</td><td className="border border-slate-200 px-3 py-2">2016年6月1日</td><td className="border border-slate-200 px-3 py-2">2021年7月13日</td><td className="border border-slate-200 px-3 py-2">2026年7月14日</td><td className="border border-slate-200 px-3 py-2 text-right">終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft ライフサイクルの各製品ページ（米国太平洋時間）。残り日数は当サイトの計算です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQL Server 2016は、有償の拡張セキュリティ更新プログラム（ESU）を契約すると、最長で2029年7月まで更新を受けられます。マイクロソフトは、終了後の選択肢として、新しいバージョンへの更新、Azureへの移行、ESUの契約を挙げています。2017を使っているシステムは、残り1年を切っているため、移行計画の確認が必要な時期です。
          </p>
        </section>

        <section id="components" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主な構成要素とツール</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">データベースエンジン</td><td className="border border-slate-200 px-3 py-2">データの保存・処理・保護を行う中核のサービス</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Integration Services（SSIS）</td><td className="border border-slate-200 px-3 py-2">データの抽出・変換・取り込み（ETL）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Analysis Services（SSAS）</td><td className="border border-slate-200 px-3 py-2">分析用のデータモデルの作成と集計</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Machine Learning Services</td><td className="border border-slate-200 px-3 py-2">RやPythonの処理をデータベース内で実行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SQL Server Management Studio（SSMS）</td><td className="border border-slate-200 px-3 py-2">接続・設定・管理・開発を行う画面付きのツール。最新はSSMS 22</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            帳票を作るReporting Services（SSRS）は、SQL Server 2025からPower BI Report Serverに統合されました。Data Quality ServicesとMaster Data Servicesは、2025で削除されています。以前のバージョンの解説を参考にする場合はご注意ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SSISが担うデータの取り込みや分析基盤の考え方は、<Link href="/knowledge/data-warehouse/" className="text-blue-600 hover:underline">データウェアハウスとは</Link>・<Link href="/knowledge/data-engineer/" className="text-blue-600 hover:underline">データエンジニアとは</Link>で扱っています。
          </p>
        </section>

        <section id="requirements" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">動作環境</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">SQL Server 2025の要件（Windows）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">OS</td><td className="border border-slate-200 px-3 py-2">Windows 10以降、Windows Server 2019以降</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CPU</td><td className="border border-slate-200 px-3 py-2">x64プロセッサ、1.4GHz以上（推奨2.0GHz以上）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メモリ</td><td className="border border-slate-200 px-3 py-2">Express 512MB以上（推奨1GB）、その他 1GB以上（推奨4GB以上）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ディスク</td><td className="border border-slate-200 px-3 py-2">6GB以上の空き容量</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">.NET Framework</td><td className="border border-slate-200 px-3 py-2">4.7.2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">EnterpriseエディションはWindows 10・11などのクライアントOSに対応していません。StandardとExpressは対応しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQL Server 2017からはLinuxにも対応しており、2025はRed Hat Enterprise LinuxとUbuntuで利用できます。SUSE Linux Enterprise Serverは2025で対象外になりました。Dockerなどのコンテナでも動かせるため、手元の開発環境を用意しやすくなっています（<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerとは</Link>）。インストールに対応するのはx64のCPUだけで、Appleシリコン搭載のMacは公式の要件に含まれません。
          </p>
        </section>

        <section id="new" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SQL Server 2025の主な変更点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ベクトルのデータ型と関数を追加（生成AIの検索などに使用。ベクトルインデックスはプレビュー）</li>
            <li>JSONのネイティブなデータ形式、正規表現の関数、あいまい検索を追加</li>
            <li>Standardの上限を32コア・メモリ256GBに、Expressのデータベース容量を50GBに拡大</li>
            <li>無料のStandard Developerエディションを新設</li>
            <li>WebエディションとExpress with Advanced Servicesを廃止（後者の機能はExpressに統合）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ベクトルは、文書の意味の近さを計算して検索する仕組みに使われます。用途は<Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAGとは</Link>をご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習の始め方と、転職での見方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習だけであれば、無料のEnterprise DeveloperまたはExpressとSSMSの組み合わせで始められます。まずSELECT・JOIN・集計を書き、次にインデックスと実行計画、バックアップと復元の順に進めると、開発と運用の両方に必要な範囲を押さえやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年の調査では、Microsoft SQL Serverを使っていると答えた人は30.1％で、PostgreSQL（55.6％）・MySQL（40.5％）・SQLite（37.5％）に次ぐ4番目でした（<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>で出典を示しています）。<Link href="/knowledge/csharp/" className="text-blue-600 hover:underline">C#</Link>や<Link href="/knowledge/dotnet-framework/" className="text-blue-600 hover:underline">.NET Framework</Link>で作られた業務システムでは、同じマイクロソフト製品として組み合わせて使われることがあります。職種としての役割は<Link href="/knowledge/database-engineer/" className="text-blue-600 hover:underline">データベースエンジニアとは</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Microsoft Learn「What is SQL Server?」：<a href="https://learn.microsoft.com/en-us/sql/sql-server/what-is-sql-server?view=sql-server-ver17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/sql/sql-server/what-is-sql-server?view=sql-server-ver17</a></li>
            <li>Microsoft Learn「Editions and supported features of SQL Server 2025」：<a href="https://learn.microsoft.com/en-us/sql/sql-server/editions-and-components-of-sql-server-2025?view=sql-server-ver17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/sql/sql-server/editions-and-components-of-sql-server-2025?view=sql-server-ver17</a></li>
            <li>Microsoft Learn「What's new in SQL Server 2025」：<a href="https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025?view=sql-server-ver17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025?view=sql-server-ver17</a></li>
            <li>Microsoft Learn「SQL Server end of support options」：<a href="https://learn.microsoft.com/en-us/sql/sql-server/end-of-support/sql-server-end-of-support-overview?view=sql-server-ver17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/sql/sql-server/end-of-support/sql-server-end-of-support-overview?view=sql-server-ver17</a></li>
            <li>Microsoft Learn「Hardware and software requirements（SQL Server 2025）」：<a href="https://learn.microsoft.com/en-us/sql/sql-server/install/hardware-and-software-requirements-for-installing-sql-server-2025?view=sql-server-ver17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/sql/sql-server/install/hardware-and-software-requirements-for-installing-sql-server-2025?view=sql-server-ver17</a></li>
            <li>Microsoft Learn「What is SQL Server on Linux?」：<a href="https://learn.microsoft.com/en-us/sql/linux/sql-server-linux-overview?view=sql-server-ver17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/sql/linux/sql-server-linux-overview?view=sql-server-ver17</a></li>
            <li>Microsoft Learn「Install SQL Server Management Studio」：<a href="https://learn.microsoft.com/en-us/ssms/install/install" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/ssms/install/install</a></li>
            <li>Microsoft ライフサイクル「SQL Server 2025」：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2025</a></li>
            <li>Microsoft ライフサイクル「SQL Server 2022」：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2022" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2022</a></li>
            <li>Microsoft ライフサイクル「SQL Server 2019」：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2019" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2019</a></li>
            <li>Microsoft ライフサイクル「SQL Server 2017」：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2017" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2017</a></li>
            <li>Microsoft ライフサイクル「SQL Server 2016」：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2016" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/sql-server-2016</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SQLの基礎", href: "/knowledge/sql-basics/" },
              { name: "MySQLとSQLの違い", href: "/knowledge/mysql-vs-sql/" },
              { name: "データベースエンジニアとは", href: "/knowledge/database-engineer/" },
              { name: "データウェアハウスとは", href: "/knowledge/data-warehouse/" },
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
