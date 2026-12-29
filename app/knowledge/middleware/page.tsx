import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ミドルウェアとは？OS・アプリとの違いと種類、代表的な製品のサポート期限を解説【2026年】";
const DESCRIPTION =
  "ミドルウェアとは、OSとアプリケーションの間で、データベースやWebサーバーなどの共通機能を提供するソフトウェアです。種類と代表的な製品、サポート期限の一覧、Webフレームワークの「ミドルウェア」との違いを、公式資料と実行例で解説します。";
const URL = "/knowledge/middleware/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "ミドルウェアの意味と、OS・アプリケーションとの違い" },
  { id: "types", label: "ミドルウェアの種類と代表的な製品" },
  { id: "flow", label: "Web3層構成での役割" },
  { id: "support", label: "主なミドルウェアの版とサポート期限（2026年12月29日時点）" },
  { id: "web", label: "Webフレームワークの「ミドルウェア」との違い" },
  { id: "job", label: "ミドルウェアを扱う仕事と、学ぶ順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ミドルウェアとは簡単に言うと何ですか？",
    a: "OSとアプリケーションの間にあり、共通の機能を提供するソフトウェアです。Webサーバーやデータベース管理システムが代表例です。",
  },
  {
    q: "OSとミドルウェアの違いは何ですか？",
    a: "OSはメモリーやファイルなどコンピューター全体を管理します。ミドルウェアはOSの上で動き、データベースやWeb配信など、アプリケーションが共通して使う機能を提供します。",
  },
  {
    q: "ミドルウェアとフレームワークの違いは何ですか？",
    a: "ミドルウェアは、アプリケーションとは別に動くソフトウェアを指すことが多く、フレームワークは、アプリケーションのプログラムを書くための骨組みです。",
  },
  {
    q: "Dockerはミドルウェアですか？",
    a: "分類は資料によって異なります。Dockerはコンテナを作って動かすための製品で、ミドルウェアをコンテナの中で動かす使い方もよく見られます。",
  },
  {
    q: "ミドルウェアの更新はなぜ必要ですか？",
    a: "サポート期限を過ぎた版には、脆弱性の修正が原則として提供されないためです。PostgreSQLはメジャー版ごとに5年間、修正が提供されます。",
  },
];

export default function MiddlewarePage() {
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
          { name: "ミドルウェアとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ミドルウェアとは？OS・アプリとの違い・種類・代表的な製品を解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ミドルウェアとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ミドルウェアとは、OSとアプリケーションの中間に位置し、多くのアプリケーションが共通して使う機能を提供するソフトウェアです。Webサーバー、アプリケーションサーバー、データベース管理システムが代表例です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・OSはコンピューター全体の管理、アプリケーションは利用者の業務、ミドルウェアはその間の共通機能を受け持ちます</li>
              <li>・Webシステムでは、nginx・Apache HTTP Server、Apache Tomcat、PostgreSQL・MySQLなどが使われます</li>
              <li>・ExpressなどのWebフレームワークでは、要求と応答の間に挟む処理を「ミドルウェア」と呼び、意味が異なります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            製品の版とサポート期限は、2026年12月29日に各公式サイトで確認した内容です。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "IPA「基本情報技術者試験 シラバス Ver.1.9.2」",
            "Red Hat「ミドルウェアとは」・IBM「What is middleware?」",
            "PostgreSQL・Apache Tomcat・nginx・Apache HTTP Server・Express の公式サイト",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ミドルウェアの意味と、OS・アプリケーションとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPA（情報処理推進機構）の基本情報技術者試験のシラバスは、ミドルウェアを「OSとアプリケーションソフトウェアの中間に位置する」ものとし、用語例としてDBMS（データベース管理システム）、通信管理システム、ソフトウェア開発支援ツール、運用管理ツール、TPモニターなどを挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Red Hatは、OSとアプリケーションの間で、サーバーやデータベースとのやり取りなど、OSにない機能を提供してアプリケーションを補完するものと説明しています。IBMは、異なるシステム同士を結び付ける「ソフトウェアの接着剤」と表現しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">層</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">アプリケーション</td><td className="border border-slate-200 px-3 py-2">利用者の業務や目的を実現する</td><td className="border border-slate-200 px-3 py-2">販売管理、予約サイト、社内の申請システム</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">ミドルウェア</td><td className="border border-slate-200 px-3 py-2">多くのアプリケーションに共通する機能を提供する</td><td className="border border-slate-200 px-3 py-2">nginx、Apache Tomcat、PostgreSQL、Redis</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OS</td><td className="border border-slate-200 px-3 py-2">メモリー・ファイル・通信など、コンピューター全体を管理する</td><td className="border border-slate-200 px-3 py-2">Linux、Windows Server</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ハードウェア</td><td className="border border-slate-200 px-3 py-2">計算・記憶・通信を物理的に行う</td><td className="border border-slate-200 px-3 py-2">サーバー、ストレージ、ネットワーク機器</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            ミドルウェアがあることで、アプリケーションの開発者は、データの同時更新の制御や大量の接続の処理を一から作らずに済みます。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ミドルウェアの種類と代表的な製品</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">代表的な製品</th><th className="border border-slate-200 px-3 py-2 text-left">関連ページ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Webサーバー</td><td className="border border-slate-200 px-3 py-2">ブラウザの要求を受け、ファイルを返したり後ろのサーバーへ渡したりする</td><td className="border border-slate-200 px-3 py-2">nginx、Apache HTTP Server</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/linux/" className="text-blue-600 hover:underline">Linuxとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アプリケーションサーバー</td><td className="border border-slate-200 px-3 py-2">業務のプログラムを動かし、処理結果を返す</td><td className="border border-slate-200 px-3 py-2">Apache Tomcat</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/java/" className="text-blue-600 hover:underline">Javaとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベース管理システム</td><td className="border border-slate-200 px-3 py-2">データの保存・検索・同時更新を管理する</td><td className="border border-slate-200 px-3 py-2">PostgreSQL、MySQL、SQL Server</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/sql-server/" className="text-blue-600 hover:underline">SQL Serverとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">キャッシュ</td><td className="border border-slate-200 px-3 py-2">よく使うデータをメモリー上に置き、応答を速くする</td><td className="border border-slate-200 px-3 py-2">Redis</td><td className="border border-slate-200 px-3 py-2"><Link href="/skill/redis/" className="text-blue-600 hover:underline">Redis</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メッセージング・データ連携</td><td className="border border-slate-200 px-3 py-2">システム間でデータを受け渡す</td><td className="border border-slate-200 px-3 py-2">Apache Kafka</td><td className="border border-slate-200 px-3 py-2"><Link href="/skill/kafka/" className="text-blue-600 hover:underline">Kafka</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">システム連携</td><td className="border border-slate-200 px-3 py-2">複数のサービスをつなぎ、処理を自動化する</td><td className="border border-slate-200 px-3 py-2">iPaaSの各サービス</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/ipaas/" className="text-blue-600 hover:underline">iPaaSとは</Link></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            どこまでをミドルウェアに含めるかは、資料によって異なります。IBMは、API連携、メッセージ指向、データベース、ポータル、ロボット向けなどを種類として挙げています。また、コンテナの管理や認証の製品まで含める場合もあります。
          </p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Web3層構成での役割</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Webシステムでは、Webサーバー、アプリケーションサーバー、データベースの3つの層に分ける構成がよく使われます。商品の一覧を表示する場合の流れは次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ブラウザが、商品一覧のページをWebサーバーに要求する</li>
            <li>Webサーバーが、画像などのファイルは自分で返し、プログラムの処理が必要な要求はアプリケーションサーバーへ渡す</li>
            <li>アプリケーションサーバーが業務のプログラムを動かし、データベースに商品を問い合わせる</li>
            <li>データベース管理システムが検索結果を返す</li>
            <li>アプリケーションサーバーが画面のデータを作り、Webサーバーを通じてブラウザへ返す</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            障害が起きたときは、どの層で止まっているかを順に確認します。層ごとに記録（ログ）の場所と設定ファイルが分かれているため、構成を理解しておくと原因を絞り込みやすくなります。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なミドルウェアの版とサポート期限（2026年12月29日時点）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">製品</th><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">公式サイトの記載</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">PostgreSQL</td><td className="border border-slate-200 px-3 py-2">19（19.0）</td><td className="border border-slate-200 px-3 py-2">2026年11月19日公開、2031年11月19日に最終リリース</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PostgreSQL</td><td className="border border-slate-200 px-3 py-2">18（18.7）</td><td className="border border-slate-200 px-3 py-2">2030年11月14日に最終リリース</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PostgreSQL</td><td className="border border-slate-200 px-3 py-2">15（15.20）</td><td className="border border-slate-200 px-3 py-2">2027年11月11日に最終リリース</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PostgreSQL</td><td className="border border-slate-200 px-3 py-2">14（14.25）</td><td className="border border-slate-200 px-3 py-2">2026年11月12日で終了</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache Tomcat</td><td className="border border-slate-200 px-3 py-2">11.0（11.0.30）</td><td className="border border-slate-200 px-3 py-2">サポート対象。終了日の告知なし。Java 17以降が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache Tomcat</td><td className="border border-slate-200 px-3 py-2">10.1（10.1.63）</td><td className="border border-slate-200 px-3 py-2">サポート対象。終了日の告知なし。Java 11以降が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache Tomcat</td><td className="border border-slate-200 px-3 py-2">9.0（9.0.125）</td><td className="border border-slate-200 px-3 py-2">2027年3月31日にサポート終了</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">nginx</td><td className="border border-slate-200 px-3 py-2">1.30.9</td><td className="border border-slate-200 px-3 py-2">安定版（Stable version）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">nginx</td><td className="border border-slate-200 px-3 py-2">1.31.11</td><td className="border border-slate-200 px-3 py-2">開発版（Mainline version）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache HTTP Server</td><td className="border border-slate-200 px-3 py-2">2.4.72</td><td className="border border-slate-200 px-3 py-2">2026年12月9日公開の最新の安定版</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各製品の公式サイト（確認日：2026年12月29日）。OSの配布元や有償のサポートでは、期限が異なる場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            PostgreSQLは、メジャー版の公開から5年間サポートされます。PostgreSQL 14を使っている場合は、すでに期限を過ぎています。Tomcat 9.0は、確認日から約3か月で期限を迎えます。Tomcat 10以降はパッケージ名が javax から jakarta に変わるため、版を上げるときはプログラムの修正が必要になる場合があります。
          </p>
        </section>

        <section id="web" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Webフレームワークの「ミドルウェア」との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Webフレームワークの説明に出てくるミドルウェアは、ここまでの製品とは別の意味です。Expressの公式ガイドは、ミドルウェア関数を、要求（リクエスト）と応答（レスポンス）、次のミドルウェア関数を扱える関数と説明しています。認証や記録のように、多くのページに共通する処理を、本来の処理の前後に挟むために使います。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonの標準ライブラリだけで、認証と記録のミドルウェアを作り、当サイトで実行しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from wsgiref.util import setup_testing_defaults

def app(environ, start_response):            # 業務の処理（アプリケーション）
    start_response("200 OK", [("Content-Type", "text/plain; charset=utf-8")])
    return ["注文一覧".encode()]

def auth(next_app):                          # 認証のミドルウェア
    def middleware(environ, start_response):
        if environ.get("HTTP_X_TOKEN") != "secret":
            start_response("401 Unauthorized", [("Content-Type", "text/plain")])
            return [b"login required"]
        return next_app(environ, start_response)
    return middleware

def log(next_app):                           # 記録のミドルウェア
    def middleware(environ, start_response):
        def record(status, headers):
            print("記録:", environ["PATH_INFO"], status)
            return start_response(status, headers)
        return next_app(environ, record)
    return middleware

stack = log(auth(app))                       # 記録 → 認証 → 業務の順に通る
for token in (None, "secret"):
    env = {"PATH_INFO": "/orders"}
    setup_testing_defaults(env)
    if token:
        env["HTTP_X_TOKEN"] = token
    body = b"".join(stack(env, lambda status, headers: None))
    print("応答:", body.decode())`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`記録: /orders 401 Unauthorized
応答: login required
記録: /orders 200 OK
応答: 注文一覧`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            合言葉のない1回目は、認証のミドルウェアが401を返し、注文一覧の処理まで進みません。2回目は認証を通り、注文一覧が返りました。どちらの場合も、外側にある記録のミドルウェアが結果を残しています。業務の処理（app関数）には、認証や記録のコードを書いていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            共通点は「間に入って共通の機能を受け持つ」ことです。求人票や面接で「ミドルウェアの経験」と書かれている場合は、多くの場合、Webサーバーやデータベースなどの製品の構築・運用を指します。判断できないときは、対象の製品名を確認することをおすすめします。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ミドルウェアを扱う仕事と、学ぶ順番</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ミドルウェアの設計・構築・運用は、主に<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニア</Link>や<Link href="/knowledge/database-engineer/" className="text-blue-600 hover:underline">データベースエンジニア</Link>が担当します。クラウドのデータベースサービスなどを使う場合は、OSやミドルウェアの更新を事業者が受け持つ範囲が広がります。分担は<Link href="/knowledge/saas-paas-iaas/" className="text-blue-600 hover:underline">SaaS・PaaS・IaaSの違い</Link>でご説明しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>Linuxの基本操作と、ファイル・権限・プロセスの考え方を学ぶ</li>
            <li>Webサーバーを入れ、HTMLファイルを表示する</li>
            <li>データベースを入れ、SQLで登録と検索を行う</li>
            <li>アプリケーションサーバーを加え、3層のつながりを確認する</li>
            <li>ログの確認、バックアップと復元、版の更新を練習する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            経験を職務経歴書に書くときは、製品名と版、台数、担当した工程（設計・構築・運用）、障害対応や更新の経験を分けて記載すると、担当範囲が伝わりやすくなります。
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
            <li>IPA「基本情報技術者試験（レベル2）シラバス Ver.1.9.2」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
            <li>Red Hat「ミドルウェアとは」：<a href="https://www.redhat.com/ja/topics/middleware/what-is-middleware" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.redhat.com/ja/topics/middleware/what-is-middleware</a></li>
            <li>IBM「What is middleware?」：<a href="https://www.ibm.com/think/topics/middleware" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ibm.com/think/topics/middleware</a></li>
            <li>PostgreSQL「Versioning Policy」：<a href="https://www.postgresql.org/support/versioning/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.postgresql.org/support/versioning/</a></li>
            <li>Apache Tomcat「Apache Tomcat Versions」：<a href="https://tomcat.apache.org/whichversion.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://tomcat.apache.org/whichversion.html</a></li>
            <li>Apache Tomcat「Tomcat 10 Migration Guide」：<a href="https://tomcat.apache.org/migration-10.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://tomcat.apache.org/migration-10.html</a></li>
            <li>nginx「download」：<a href="https://nginx.org/en/download.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nginx.org/en/download.html</a></li>
            <li>Apache HTTP Server「Download」：<a href="https://httpd.apache.org/download.cgi" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://httpd.apache.org/download.cgi</a></li>
            <li>Express「Using middleware」：<a href="https://expressjs.com/en/guide/using-middleware/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://expressjs.com/en/guide/using-middleware/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "フレームワークとは", href: "/knowledge/framework/" },
              { name: "インフラエンジニアとは", href: "/knowledge/infra-engineer/" },
              { name: "データベースエンジニアとは", href: "/knowledge/database-engineer/" },
              { name: "OpenStackとは", href: "/knowledge/openstack/" },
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
