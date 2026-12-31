import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Webアプリの仕組みとは？ログインから保存まで、36行のアプリの通信を実際に見て解説【2027年】";
const DESCRIPTION =
  "Webアプリの仕組みを、ブラウザ・サーバー・データベースの役割に分けて解説します。当サイトで36行のメモアプリを作り、ログイン、データの保存、サーバーの再起動で通信がどう変わるかを確認した結果も掲載しています。";
const URL = "/knowledge/web-app-mechanism/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "parts", label: "Webアプリを構成する3つの部分" },
  { id: "flow", label: "画面が表示されるまでの流れ" },
  { id: "app", label: "36行のメモアプリで確認する" },
  { id: "session", label: "ログイン状態が続く仕組み" },
  { id: "security", label: "安全のために必要な処理" },
  { id: "career", label: "仕組みを理解すると役立つ場面" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "WebアプリとWebサイトの違いは何ですか？",
    a: "明確な境界はありません。一般に、文章や画像の閲覧が中心のものをWebサイト、ログインや登録、計算など利用者の操作に応じた処理をするものをWebアプリと呼びます。",
  },
  {
    q: "Webアプリはインターネットなしでも動きますか？",
    a: "サーバーとの通信が必要なため、多くのWebアプリは接続がないと使えません。データを端末に保存し、一部の機能を通信なしで使えるように作られたものもあります。",
  },
  {
    q: "Webアプリにデータベースは必ず必要ですか？",
    a: "必須ではありません。計算だけを行うアプリなど、データを保存しない場合は不要です。利用者ごとのデータを残す場合は、データベースを使う方法が一般的です。",
  },
  {
    q: "Cookieを削除するとログアウトするのはなぜですか？",
    a: "ログイン中であることを示す番号がブラウザから消え、サーバーが利用者を見分けられなくなるためです。",
  },
];

export default function WebAppMechanismPage() {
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
          { name: "Webアプリの仕組み" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Webアプリの仕組みとは？ログインから保存まで、36行のアプリの通信を実際に見て解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Webアプリの仕組み</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Webアプリは、ブラウザがサーバーに要求（リクエスト）を送り、サーバーがプログラムを動かして結果（レスポンス）を返す仕組みで動きます。利用者のデータはデータベースに保存し、ログイン中かどうかは、ブラウザが毎回送る「Cookie」の番号で見分ける方法が広く使われています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・画面を表示するブラウザ、処理をするサーバー、データを保存するデータベースの3つが基本の構成です</li>
              <li>・通信の決まりであるHTTPは、前のやり取りを覚えません。そのため、ログインの状態を伝える仕組みが必要です</li>
              <li>・サーバーのプログラムを再起動しても、データベースに保存したデータは残ります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、小さなメモアプリを当サイトのパソコンで動かし、通信の内容を確認しながら説明します。使う言語の選び方は<Link href="/knowledge/webapp-languages/" className="text-blue-600 hover:underline">Webアプリの開発言語</Link>、スマートフォンのアプリとの違いは<Link href="/knowledge/native-app/" className="text-blue-600 hover:underline">ネイティブアプリとは</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "MDN Web Docs（HTTP・Cookie・サーバーの基本）、RFC 6265",
            "IPA「安全なウェブサイトの作り方」セッション管理の不備",
            "メモアプリは当サイトが作成し、2027年1月1日にNode.js 25.8.0とcurlで通信を確認",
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

        <section id="parts" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Webアプリを構成する3つの部分</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">部分</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">使う技術の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ブラウザ（フロントエンド）</td><td className="border border-slate-200 px-3 py-2">画面の表示、入力の受け付け</td><td className="border border-slate-200 px-3 py-2">HTML、CSS、JavaScript</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバー（バックエンド）</td><td className="border border-slate-200 px-3 py-2">ログインの確認、計算、データの出し入れ</td><td className="border border-slate-200 px-3 py-2">JavaScript（Node.js）、Python、PHP、Java、Ruby</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベース</td><td className="border border-slate-200 px-3 py-2">データの保存と検索</td><td className="border border-slate-200 px-3 py-2">PostgreSQL、MySQL、SQLite</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎回同じ内容を返すWebページを「静的サイト」、要求やデータに応じて内容を作って返すものを<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">「動的サイト」</a>と呼びます。Webアプリの多くは、動的な処理を含みます。役割の分担については、<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link>でも説明しています。
          </p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">画面が表示されるまでの流れ</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ブラウザが、アドレスのドメイン名をもとに、<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DNSでサーバーの場所を調べます</a></li>
            <li>ブラウザが、サーバーにHTTPのリクエストを送ります</li>
            <li>サーバーのプログラムが、ログインの状態や入力の内容を確認します</li>
            <li>必要なデータを、データベースから取り出すか、新しく保存します</li>
            <li>サーバーが、HTMLやデータをレスポンスとして返します</li>
            <li>ブラウザが、受け取った内容を画面に表示します</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            ボタンを押したときや、入力欄の内容を送ったときも、2〜6と同じ流れを繰り返します。
          </p>
        </section>

        <section id="app" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">36行のメモアプリで確認する</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ログインとメモの保存だけを行うアプリです。Node.js 25.8.0に含まれる機能だけを使い、データの保存には<a href="https://nodejs.org/api/sqlite.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">SQLite</a>を利用しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import http from "node:http";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("memo.db");
db.exec("CREATE TABLE IF NOT EXISTS memo (id INTEGER PRIMARY KEY, user TEXT, body TEXT)");
const sessions = new Map(); // セッションID → 利用者名
const esc = (s) => s.replace(/[&<>"']/g, (c) => \`&#\${c.charCodeAt(0)};\`);

http.createServer(async (req, res) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const form = new URLSearchParams(raw);
  const sid = /(?:^|; )sid=([^;]+)/.exec(req.headers.cookie ?? "")?.[1];
  const user = sessions.get(sid);
  const send = (code, body, headers = {}) => {
    console.log(req.method, req.url, "cookie:", sid ? "あり" : "なし", "→", code);
    res.writeHead(code, { "Content-Type": "text/html; charset=utf-8", ...headers }).end(body);
  };

  if (req.method === "POST" && req.url === "/login") {
    const id = crypto.randomBytes(32).toString("hex");
    sessions.set(id, form.get("user"));
    return send(303, "", { Location: "/memo", "Set-Cookie": \`sid=\${id}; HttpOnly; SameSite=Lax; Path=/\` });
  }
  if (!user) return send(401, "ログインしてください");
  if (req.method === "POST" && req.url === "/memo") {
    db.prepare("INSERT INTO memo (user, body) VALUES (?, ?)").run(user, form.get("body"));
    return send(303, "", { Location: "/memo" });
  }
  if (req.url === "/memo") {
    const rows = db.prepare("SELECT body FROM memo WHERE user = ? ORDER BY id").all(user);
    return send(200, \`<h1>\${esc(user)}さんのメモ</h1><ul>\${rows.map((r) => \`<li>\${esc(r.body)}</li>\`).join("")}</ul>\`);
  }
  send(404, "ページがありません");
}).listen(8977, "127.0.0.1");`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">仕組みを確認するための例です。パスワードの確認、通信の暗号化、入力の長さの制限などを省いているため、このまま公開しないでください。SQLiteの機能は公開候補（Release candidate）の段階で、新しい版の公式資料ではDatabaseSyncの名前がDatabaseに変わっています。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ログインする前に開いた場合</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`GET /memo
→ 401 Unauthorized
  ログインしてください`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ログインした場合</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`POST /login（user=佐藤）
→ 303 See Other
  Location: /memo
  Set-Cookie: sid=69e0af33…（64文字）; HttpOnly; SameSite=Lax; Path=/`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            サーバーは、推測しにくい番号（セッションID）を作り、<code className="bg-slate-100 px-1 rounded text-sm">Set-Cookie</code>でブラウザに渡します。ブラウザは、次のリクエストからこの番号を自動で送ります。サーバーは番号を見て、利用者が佐藤さんだと判断します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">メモを保存して表示した場合</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`POST /memo（body=牛乳を買う）
→ 303 See Other
  Location: /memo

GET /memo
→ 200 OK
  <h1>佐藤さんのメモ</h1><ul><li>牛乳を買う</li></ul>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            保存した後に「303」で一覧の画面へ移すのは、画面を再読み込みしたときに、同じ内容が二重に送られるのを防ぐためです。別の利用者「鈴木」でログインすると、佐藤さんのメモは表示されませんでした。サーバーが、利用者の名前で絞り込んでデータを取り出しているためです。
          </p>
        </section>

        <section id="session" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ログイン状態が続く仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            HTTPは<a href="https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ステートレス</a>、つまり、前のリクエストとの関係を持たない決まりです。<a href="https://www.rfc-editor.org/rfc/rfc6265.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cookie</a>を使うと、別々のリクエストを同じ利用者のものとして扱えます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕組みの違いを確かめるため、メモを保存した後に、サーバーのプログラムを再起動しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">保存していたもの</th><th className="border border-slate-200 px-3 py-2 text-left">保存先</th><th className="border border-slate-200 px-3 py-2 text-left">再起動の後</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ログインの状態</td><td className="border border-slate-200 px-3 py-2">サーバーのメモリ</td><td className="border border-slate-200 px-3 py-2">消えました（401に戻る）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メモの内容</td><td className="border border-slate-200 px-3 py-2">データベースのファイル</td><td className="border border-slate-200 px-3 py-2">残っていました</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ番号を送っても、サーバー側に記録がなければログイン中とは認められません。実際のサービスでは、サーバーを再起動したり台数を増やしたりしてもログインが続くように、セッションの情報をデータベースなどに保存する方法が使われます。
          </p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">安全のために必要な処理</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Webアプリには、誰でもリクエストを送れます。画面の入力欄だけで制限しても、直接送られた内容は防げないため、サーバー側での確認が欠かせません。メモアプリに、攻撃でよく使われる形の文字列を送りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">送った内容</th><th className="border border-slate-200 px-3 py-2 text-left">結果</th><th className="border border-slate-200 px-3 py-2 text-left">防いだ処理</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">&lt;script&gt;alert(1)&lt;/script&gt;</code></td><td className="border border-slate-200 px-3 py-2">文字としてそのまま表示されました</td><td className="border border-slate-200 px-3 py-2">表示するときに、記号を別の表記に変えています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">'); DROP TABLE memo;--</code></td><td className="border border-slate-200 px-3 py-2">メモとして保存され、データは消えませんでした</td><td className="border border-slate-200 px-3 py-2">SQLの文と入力値を分けて渡しています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            セッションIDについて、IPAは<a href="https://www.ipa.go.jp/security/vuln/websecurity/session-management.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">推測が困難なものにすること、URLに含めないこと、ログインの後に新しく発行すること</a>などを求めています。Cookieには、暗号化された通信だけで送る<a href="https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Cookies" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Secure、JavaScriptから読めなくするHttpOnly</a>などの設定があります。SQLへの攻撃は<Link href="/knowledge/sql-injection/" className="text-blue-600 hover:underline">SQLインジェクションとは</Link>で詳しく説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕組みを理解すると役立つ場面</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>エラーが出たときに、ブラウザ・サーバー・データベースのどこに原因があるかを切り分けられます</li>
            <li>「401」「404」「500」などの番号から、最初に調べる場所を判断できます</li>
            <li>面接で自分の作品を説明するときに、データの流れとして話せます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習では、最初から大きなフレームワークを使うだけでなく、小さなアプリの通信をブラウザの開発者ツールで確認すると、各部分の役割を理解しやすくなります。操作方法は<Link href="/knowledge/chrome-devtools/" className="text-blue-600 hover:underline">Chromeデベロッパーツールの使い方</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月1日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>MDN「HTTPの概要」：<a href="https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Overview</a></li>
            <li>MDN「HTTP Cookieの使用」：<a href="https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Cookies" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Cookies</a></li>
            <li>MDN「クライアントサーバーの概要」：<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview</a></li>
            <li>MDN「ウェブのしくみ」：<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works</a></li>
            <li>IETF「RFC 6265」：<a href="https://www.rfc-editor.org/rfc/rfc6265.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc6265.html</a></li>
            <li>IPA「安全なウェブサイトの作り方 1.4 セッション管理の不備」：<a href="https://www.ipa.go.jp/security/vuln/websecurity/session-management.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/vuln/websecurity/session-management.html</a></li>
            <li>Node.js「SQLite」：<a href="https://nodejs.org/api/sqlite.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nodejs.org/api/sqlite.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Webアプリの開発言語", href: "/knowledge/webapp-languages/" },
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "SQLインジェクションとは", href: "/knowledge/sql-injection/" },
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
