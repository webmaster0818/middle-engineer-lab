import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SQLインジェクションとは？仕組みを実行結果で確認｜対策とIPA・CWEの最新データ【2026年】";
const DESCRIPTION =
  "SQLインジェクションの仕組みを、手元のデータベースで実行した結果とあわせてご説明します。IPAが示す根本的解決と保険的対策、IPA届出統計とCWE Top 25（2026年版）での位置づけ、関係する法律も整理しました。";
const URL = "/knowledge/sql-injection/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "mechanism", label: "SQLインジェクションの仕組み" },
  { id: "threat", label: "起こりうる被害" },
  { id: "measures", label: "対策：根本的解決と保険的対策" },
  { id: "data", label: "統計で見るSQLインジェクションの位置づけ" },
  { id: "law", label: "検証するときの注意点（法律）" },
  { id: "career", label: "エンジニアの転職で問われる場面" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SQLインジェクションを簡単に説明すると何ですか？",
    a: "入力欄などに入れた文字がデータベースへの命令の一部として解釈され、本来見られないデータの閲覧や書き換えが行われる攻撃です。入力値をSQL文にそのままつなげる実装が原因で起こります。",
  },
  {
    q: "最も重要な対策は何ですか？",
    a: "SQL文の組み立てをすべてプレースホルダで実装することです。IPAは、データベースエンジン側で値を割り当てる静的プレースホルダのほうが、原理的にSQLインジェクションの可能性がなくなる点で優れるとしています。",
  },
  {
    q: "入力チェック（バリデーション）だけで防げますか？",
    a: "防ぎきれません。OWASPは、入力値の検証は多くのアプリケーションで特殊文字を受け付ける必要があるため、完全な防御にはならないと説明しています。プレースホルダを基本とし、入力チェックは補助として使います。",
  },
  {
    q: "クロスサイト・スクリプティングとの違いは何ですか？",
    a: "SQLインジェクションはデータベースへの命令が不正に操作される問題で、クロスサイト・スクリプティングは利用者のブラウザ上で不正なスクリプトが実行される問題です。OWASP Top 10:2025では、どちらも「A05 Injection」に含まれます。",
  },
];

export default function SqlInjectionPage() {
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
          { name: "SQLインジェクションとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">SQLインジェクションとは？仕組みを実行結果で確認し、対策と最新データを整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SQLインジェクションとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SQLインジェクションは、アプリケーションがSQL文（データベースへの命令文）を組み立てる方法の問題を悪用し、入力欄などからデータベースを不正に操作する攻撃です。根本的な対策は、SQL文の組み立てをすべてプレースホルダで実装することです（IPA）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・起こりうる被害は、非公開情報の閲覧、データの改ざん・消去、認証回避による不正ログインなどです</li>
              <li>・MITREの「CWE Top 25」2026年版では3位です（前年は2位）</li>
              <li>・IPAへのウェブサイトの脆弱性の届出では、累計の11％を占め、クロスサイト・スクリプティング（56％）に次いで多い種類です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、IPA（情報処理推進機構）の資料をもとに、仕組み・被害・対策を整理しました。脆弱な書き方と安全な書き方の違いは、当サイトが手元の環境だけで動くデータベースを使って実行した結果で示しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQLそのものの書き方は<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>、攻撃を防ぐ側の仕事は<Link href="/knowledge/white-hacker/" className="text-blue-600 hover:underline">ホワイトハッカーとは</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "IPA 安全なウェブサイトの作り方",
            "IPA 脆弱性関連情報に関する届出状況（2026年第3四半期）",
            "MITRE CWE Top 25（2026年版）・OWASP Top 10:2025",
            "不正アクセス行為の禁止等に関する法律",
            "当サイトの実行結果（Python・SQLite）",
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

        <section id="mechanism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SQLインジェクションの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データベースと連携したウェブアプリケーションの多くは、利用者の入力をもとにSQL文を組み立てています。入力された値を文字列としてそのままつなげると、値の一部がSQLの構文として解釈され、開発者が意図しない命令に変わることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            次のプログラムは、架空の利用者3件を登録したデータベースに対し、同じ入力を2通りの方法で渡した例です。Python に付属する SQLite を使い、外部と通信せずに実行しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE users (id INTEGER, login TEXT, pass TEXT);
INSERT INTO users VALUES (1,'user1','aaa111'),(2,'user2','bbb222'),(3,'user3','ccc333');
""")
def unsafe(login, pw):   # 文字列連結（脆弱な書き方）
    sql = f"SELECT id, login FROM users WHERE login = '{login}' AND pass = '{pw}'"
    return sql, con.execute(sql).fetchall()
def safe(login, pw):     # プレースホルダ（推奨される書き方）
    sql = "SELECT id, login FROM users WHERE login = ? AND pass = ?"
    return sql, con.execute(sql, (login, pw)).fetchall()
for name, f in (("連結", unsafe), ("プレースホルダ", safe)):
    for args in (("user1", "aaa111"), ("user1", "' OR '1'='1")):
        sql, rows = f(*args)
        print(name, args[1], "→", len(rows), "件", rows)
        print("   ", sql)`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`連結 aaa111 → 1 件 [(1, 'user1')]
    SELECT id, login FROM users WHERE login = 'user1' AND pass = 'aaa111'
連結 ' OR '1'='1 → 3 件 [(1, 'user1'), (2, 'user2'), (3, 'user3')]
    SELECT id, login FROM users WHERE login = 'user1' AND pass = '' OR '1'='1'
プレースホルダ aaa111 → 1 件 [(1, 'user1')]
    SELECT id, login FROM users WHERE login = ? AND pass = ?
プレースホルダ ' OR '1'='1 → 0 件 []
    SELECT id, login FROM users WHERE login = ? AND pass = ?`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが2026年12月21日に Python 3.9.6・SQLite 3.51.0 で実行しました。パスワードを暗号学的ハッシュにせず保存しているのは説明を簡単にするためで、実際のシステムでは行わないでください。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">書き方</th><th className="border border-slate-200 px-3 py-2 text-left">正しいパスワードを入力</th><th className="border border-slate-200 px-3 py-2 text-left">「' OR '1'='1」を入力</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">文字列連結（脆弱）</td><td className="border border-slate-200 px-3 py-2">1件（本人のみ）</td><td className="border border-slate-200 px-3 py-2">3件（登録した全員）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プレースホルダ（推奨）</td><td className="border border-slate-200 px-3 py-2">1件（本人のみ）</td><td className="border border-slate-200 px-3 py-2">0件（一致なし）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            文字列連結では、入力した「'」がパスワードの値を閉じる記号として働き、後ろの「OR '1'='1'」が条件式に加わりました。この条件は常に成り立つため、全員分のデータが返っています。プレースホルダでは、入力全体が1つの値として扱われるため、一致するパスワードがなく0件になりました。
          </p>
        </section>

        <section id="threat" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">起こりうる被害</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAは、SQLインジェクション攻撃で発生しうる脅威として次の内容を挙げています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">脅威</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">非公開情報の閲覧</td><td className="border border-slate-200 px-3 py-2">個人情報の漏えいなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報の改ざん・消去</td><td className="border border-slate-200 px-3 py-2">ウェブページの改ざん、パスワード変更、システム停止など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">認証回避による不正ログイン</td><td className="border border-slate-200 px-3 py-2">ログインした利用者に許可されているすべての操作を不正に行われる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OSコマンドの実行</td><td className="border border-slate-200 px-3 py-2">システムの乗っ取り、他への攻撃の踏み台としての悪用など（ストアドプロシージャ等を利用）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            運営主体やサイトの性質を問わず、データベースを利用するウェブアプリケーションがあるサイトに存在しうる問題とされています。
          </p>
        </section>

        <section id="measures" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">対策：根本的解決と保険的対策</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAは、脆弱性の原因そのものをなくす「根本的解決」と、攻撃の影響を小さくする「保険的対策」を分けて示しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">対策</th><th className="border border-slate-200 px-3 py-2 text-left">要点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">根本的解決</td><td className="border border-slate-200 px-3 py-2">SQL文の組み立てはすべてプレースホルダで実装する</td><td className="border border-slate-200 px-3 py-2">値を機械的な処理で割り当てます。データベース側で値を割り当てる静的プレースホルダのほうが、原理的に優れるとされています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">根本的解決</td><td className="border border-slate-200 px-3 py-2">文字列連結を使う場合は、データベースエンジンのAPIでリテラルを正しく構成する</td><td className="border border-slate-200 px-3 py-2">外部からの入力だけでなく、SQL文を構成するすべてのリテラルに対して行うべきとされています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">根本的解決</td><td className="border border-slate-200 px-3 py-2">パラメータにSQL文を直接指定しない</td><td className="border border-slate-200 px-3 py-2">hiddenパラメータなどにSQL文を入れる実装は避けます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保険的対策</td><td className="border border-slate-200 px-3 py-2">エラーメッセージをそのままブラウザに表示しない</td><td className="border border-slate-200 px-3 py-2">データベースの種類やSQL文が攻撃の手がかりになるためです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保険的対策</td><td className="border border-slate-200 px-3 py-2">データベースアカウントに適切な権限を与える</td><td className="border border-slate-200 px-3 py-2">必要最小限の権限にすると、被害の深刻化を抑えられます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「安全なウェブサイトの作り方」1.1。要点は当サイトが要約しました。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">プレースホルダだけでは防げない部分</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            OWASPは、テーブル名や列名などSQLの構造部分はエスケープできないため、利用者の入力をそのまま使うのは危険だと説明しています。並べ替えの列を画面から選ばせる場合などは、受け付ける列名をあらかじめ決めた一覧と照合する実装が必要です。また、ストアドプロシージャの中で文字列を連結してSQLを実行すると、パラメータを使っていてもSQLインジェクションが起こりうるとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            O/Rマッパー（プログラムのオブジェクトとデータベースを対応づける仕組み）を使う場合も、SQLを直接書く機能で文字列を連結すると同じ問題が生じます。コードレビューでは、SQLを直接書いている箇所を重点的に確認することをおすすめします。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計で見るSQLインジェクションの位置づけ</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">資料</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">CWE Top 25 2026年版（MITRE）</td><td className="border border-slate-200 px-3 py-2">3位（スコア39.93）。前年の2位から1つ下がりました。対象となったCVEは3,901件、このうち悪用が確認された脆弱性の一覧（KEV）に入ったものは7件です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OWASP Top 10:2025</td><td className="border border-slate-200 px-3 py-2">「A05 Injection」に含まれます。SQLインジェクションは、頻度は低いが影響は大きい種類とされ、CVEは1万4,000件を超えると説明されています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IPAへの届出（2004年7月〜2026年9月）</td><td className="border border-slate-200 px-3 py-2">ウェブサイトの脆弱性の種類別累計で11％。クロスサイト・スクリプティングの56％に次いで2番目です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IPAの取扱い長期化案件（2026年9月末）</td><td className="border border-slate-200 px-3 py-2">通知から90日以上、修正の報告がないウェブサイトの脆弱性1,067件のうち、約15％を占めます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">CWE Top 25は、2026年版から実際の悪用に関する指標が計算式に加わったため、前年との順位の比較には注意が必要です。IPAの統計は届出の傾向を示すもので、国内のウェブサイト全体の割合ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            古くから知られた脆弱性ですが、2026年の資料でも上位にあります。新しい技術で作る場合も、SQL文を組み立てる箇所の確認は欠かせません。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">検証するときの注意点（法律）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            不正アクセス禁止法は、アクセス制御を免れる情報や指令を入力して、制限されている機能を利用できる状態にする行為を不正アクセス行為としています（第2条第4項）。違反した場合の罰則は、3年以下の拘禁刑または100万円以下の罰金です（第11条）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQLインジェクションの動作を確かめる場合は、自分で用意した環境か、管理者の承諾を得た環境だけで行ってください。他者のサイトで脆弱性らしい動作に気づいた場合は、試行を続けず、IPAの脆弱性関連情報の届出窓口を利用する方法があります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの転職で問われる場面</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQLインジェクション対策は、ウェブ開発やデータベースに関わる職種の基礎知識です。面接で説明する場合は、次の3点を順に話すと整理しやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>原因：入力値がSQLの構文として解釈されること</li>
            <li>根本的解決：プレースホルダを使い、値と構文を分けること</li>
            <li>保険的対策：権限の最小化とエラー表示の制御で、被害を小さくすること</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では「セキュリティを意識した」と書くよりも、「SQLを直接書いていた箇所を洗い出し、プレースホルダに置き換えた」のように、対象と作業を書くと伝わりやすくなります。職種別の進め方は<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニアへの転職</Link>・<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニアとは</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月21日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「安全なウェブサイトの作り方 - 1.1 SQLインジェクション」：<a href="https://www.ipa.go.jp/security/vuln/websecurity/sql.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/vuln/websecurity/sql.html</a></li>
            <li>IPA「安全なウェブサイトの作り方」（別冊「安全なSQLの呼び出し方」を含む）：<a href="https://www.ipa.go.jp/security/vuln/websecurity/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/vuln/websecurity/about.html</a></li>
            <li>IPA「ソフトウェア等の脆弱性関連情報に関する届出状況［2026年第3四半期］」（2026年10月22日公開）：<a href="https://www.ipa.go.jp/security/reports/vuln/software/2026q3.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/reports/vuln/software/2026q3.html</a></li>
            <li>同 PDF（種類別・取扱い長期化の内訳）：<a href="https://www.ipa.go.jp/security/reports/vuln/software/rqr7mi000000aggv-att/vuln_software_report_2026q3.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/reports/vuln/software/rqr7mi000000aggv-att/vuln_software_report_2026q3.pdf</a></li>
            <li>MITRE「2026 CWE Top 25 Most Dangerous Software Weaknesses」：<a href="https://cwe.mitre.org/top25/archive/2026/2026_cwe_top25.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cwe.mitre.org/top25/archive/2026/2026_cwe_top25.html</a></li>
            <li>OWASP「Top 10:2025 A05 Injection」：<a href="https://owasp.org/Top10/2025/A05_2025-Injection/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://owasp.org/Top10/2025/A05_2025-Injection/</a></li>
            <li>Python 公式ドキュメント「sqlite3」：<a href="https://docs.python.org/ja/3/library/sqlite3.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/library/sqlite3.html</a></li>
            <li>e-Gov 法令検索「不正アクセス行為の禁止等に関する法律」：<a href="https://laws.e-gov.go.jp/law/411AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/411AC0000000128</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SQLの基礎", href: "/knowledge/sql-basics/" },
              { name: "ホワイトハッカーとは", href: "/knowledge/white-hacker/" },
              { name: "データベースエンジニアとは", href: "/knowledge/database-engineer/" },
              { name: "セキュリティエンジニア転職の進め方", href: "/skill/security/" },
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
