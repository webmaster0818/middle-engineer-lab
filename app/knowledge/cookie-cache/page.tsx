import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Cookieとキャッシュの違い｜保存される内容・消すとどうなるか・HTTPヘッダーの実例で比較【2026年】";
const DESCRIPTION =
  "Cookieとキャッシュの違いを、RFC 6265・RFC 9111にもとづいて比較しました。Cookieは利用者の状態、キャッシュは表示用データの保存です。消した場合の影響、no-cacheとno-storeの違い、当サイトの応答ヘッダーの実測も掲載しています。";
const URL = "/knowledge/cookie-cache/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "Cookieとキャッシュの比較表" },
  { id: "cookie", label: "Cookieの仕組み" },
  { id: "cache", label: "キャッシュの仕組み" },
  { id: "delete", label: "消すとどうなるか・どちらを消すか" },
  { id: "storage", label: "localStorageとの違い" },
  { id: "security", label: "開発で注意する点" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Cookieとキャッシュの違いを簡単に言うと何ですか？",
    a: "Cookieはログイン状態などを識別するための小さなデータ、キャッシュは表示を速くするために保存したHTMLや画像などのデータです。",
  },
  {
    q: "キャッシュを消すとログアウトしますか？",
    a: "キャッシュだけを消した場合、ログイン状態は基本的に変わりません。ログイン状態はCookieなどで管理されることが多いためです。ブラウザーの削除画面でCookieも選択されていないかを確認してください。",
  },
  {
    q: "Cookieを消すとどうなりますか？",
    a: "ログイン状態、言語などの設定、カートの中身が失われることがあります。IDとパスワードを確認してから削除してください。",
  },
  {
    q: "no-cacheとno-storeの違いは何ですか？",
    a: "no-cacheは保存できますが、再利用の前にサーバーへの確認が必要です。no-storeは保存自体を禁止します（RFC 9111）。",
  },
];

export default function CookieCachePage() {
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
          { name: "Cookieとキャッシュの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Cookieとキャッシュの違い｜保存内容・消した場合の影響・HTTPヘッダー</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Cookieは「状態」、キャッシュは「表示用データ」の保存</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Cookieはログイン状態などを識別する小さなデータで、アクセスのたびにサーバーへ送られます。キャッシュは画像やHTMLなどの応答を保存し、再利用して表示を速くする仕組みです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Cookieを消すと、ログイン状態やサイトの設定が失われることがあります。</li>
              <li>・キャッシュを消してもログイン状態は基本的に変わらず、次の表示で再取得が発生します。</li>
              <li>・表示が古い場合はキャッシュ、ログインの不具合はCookieから確認します。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            Cookieの仕様はRFC 6265、HTTPのキャッシュの仕様はRFC 9111で定められています。このページでは仕様の記載と、当サイトの応答ヘッダーを2026年12月17日に確認した結果をもとに整理します。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "RFC 6265（Cookie）・RFC 9111（HTTPキャッシュ）・rfc6265bis 草案第22版",
            "当サイトの応答ヘッダーは2026年12月17日にcurlで確認",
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

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Cookieとキャッシュの比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Cookie</th><th className="border border-slate-200 px-3 py-2 text-left">キャッシュ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">目的</td><td className="border border-slate-200 px-3 py-2">サーバーが利用者の状態を保持する</td><td className="border border-slate-200 px-3 py-2">応答を再利用し、時間と通信量を減らす</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保存されるもの</td><td className="border border-slate-200 px-3 py-2">名前と値の組、有効期限などの属性</td><td className="border border-slate-200 px-3 py-2">HTML・CSS・JavaScript・画像などの応答</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保存を指示するヘッダー</td><td className="border border-slate-200 px-3 py-2">Set-Cookie</td><td className="border border-slate-200 px-3 py-2">Cache-Control、ETag など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバーへの送信</td><td className="border border-slate-200 px-3 py-2">条件に合うリクエストのたびに送られる</td><td className="border border-slate-200 px-3 py-2">保存した中身は送らない。更新の確認時にETagなどを送る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保存場所</td><td className="border border-slate-200 px-3 py-2">ブラウザー</td><td className="border border-slate-200 px-3 py-2">ブラウザーのほか、CDNやプロキシなどの共有キャッシュ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">期限</td><td className="border border-slate-200 px-3 py-2">Expires・Max-Age。どちらもなければセッション終了まで</td><td className="border border-slate-200 px-3 py-2">max-age など。期限後は再確認して使う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">消したときの影響</td><td className="border border-slate-200 px-3 py-2">ログアウト、設定の消失</td><td className="border border-slate-200 px-3 py-2">次の表示で再取得する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：RFC 6265、RFC 9111。表への整理は当サイトによります。</p>
        </section>

        <section id="cookie" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Cookieの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サーバーが応答にSet-Cookieヘッダーを付けると、ブラウザーが保存し、次回以降のリクエストにCookieヘッダーとして付けて送ります。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# サーバー → ブラウザー
Set-Cookie: SID=31d4d96e407aad42; Path=/; Secure; HttpOnly

# ブラウザー → サーバー（次のリクエスト）
Cookie: SID=31d4d96e407aad42`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：RFC 6265 3.1節の例。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">属性</th><th className="border border-slate-200 px-3 py-2 text-left">働き</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Expires / Max-Age</td><td className="border border-slate-200 px-3 py-2">有効期限を指定する。両方ある場合はMax-Ageが優先</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Secure</td><td className="border border-slate-200 px-3 py-2">HTTPSなどの安全な通信でだけ送る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HttpOnly</td><td className="border border-slate-200 px-3 py-2">JavaScriptなどHTTP以外の手段から読めないようにする</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SameSite</td><td className="border border-slate-200 px-3 py-2">別のサイトからのリクエストに付けるかを制御する（Strict・Lax・None）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            SameSiteは2011年のRFC 6265にはなく、後継の草案（rfc6265bis）で定義されています。RFC 6265は、ブラウザーが1件あたり4,096バイト以上、1ドメインあたり50件以上を扱えることを求めています。Cookieは毎回送信されるため、数と大きさを抑えることも求めています。
          </p>
        </section>

        <section id="cache" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">キャッシュの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サーバーはCache-Controlヘッダーで、保存してよいか、いつまで再利用してよいかを示します。名前が似ているno-cacheとno-storeは意味が異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">指定</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">no-store</td><td className="border border-slate-200 px-3 py-2">保存しない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">no-cache</td><td className="border border-slate-200 px-3 py-2">保存はできるが、再利用する前にサーバーへの確認が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">private</td><td className="border border-slate-200 px-3 py-2">ブラウザーなど個人用のキャッシュだけが保存できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">max-age=秒数</td><td className="border border-slate-200 px-3 py-2">指定した秒数の間は新しいものとして扱う</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：RFC 9111 5.2.2節。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">当サイトの応答ヘッダーの実例</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイト（middle-engineer.com）のトップページとCSSファイルの応答を、2026年12月17日にcurlで確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-left">Cache-Control</th><th className="border border-slate-200 px-3 py-2 text-left">読み取れること</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">HTML（トップページ）</td><td className="border border-slate-200 px-3 py-2">public, max-age=0, must-revalidate</td><td className="border border-slate-200 px-3 py-2">表示のたびに更新の有無を確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CSSファイル</td><td className="border border-slate-200 px-3 py-2">public, max-age=14400, must-revalidate</td><td className="border border-slate-200 px-3 py-2">4時間は保存した内容を使い、その後に確認する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ確認で、2つの応答にSet-Cookieヘッダーはありませんでした。JavaScriptで設定されるCookieは、この確認の対象に含みません。記事を更新したらすぐ反映したいHTMLは短く、変更の少ないCSSは長くという使い分けの例です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`curl -sI https://example.com/ | grep -i -E "cache-control|set-cookie|etag"`}</code></pre>
        </section>

        <section id="delete" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">消すとどうなるか・どちらを消すか</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">症状</th><th className="border border-slate-200 px-3 py-2 text-left">先に確認するもの</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">更新したはずのページが古いまま</td><td className="border border-slate-200 px-3 py-2">キャッシュ</td><td className="border border-slate-200 px-3 py-2">保存された応答が再利用されている可能性がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">画像やレイアウトが崩れる</td><td className="border border-slate-200 px-3 py-2">キャッシュ</td><td className="border border-slate-200 px-3 py-2">古いCSSと新しいHTMLが混在している可能性がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ログインできない・すぐログアウトする</td><td className="border border-slate-200 px-3 py-2">Cookie</td><td className="border border-slate-200 px-3 py-2">状態を示すCookieが壊れているか、拒否されている可能性がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">共用のパソコンを使い終えた</td><td className="border border-slate-200 px-3 py-2">両方</td><td className="border border-slate-200 px-3 py-2">ログイン状態と閲覧したデータの両方が残るおそれがある</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            開発者の場合は、すべて消す前に開発者ツールで対象のサイトだけを確認すると、原因を切り分けやすくなります。操作は<Link href="/knowledge/chrome-devtools/" className="text-blue-600 hover:underline">Chrome DevToolsの使い方</Link>で扱っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            サーバー側から削除を指示する方法もあります。Clear-Site-Dataヘッダーに "cache" や "cookies" を指定すると、そのサイトのデータの削除をブラウザーに求められます。MDNはログアウト後のページでの利用を例に挙げています。
          </p>
        </section>

        <section id="storage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">localStorageとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ブラウザーに保存する仕組みには、localStorageとsessionStorageもあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">仕組み</th><th className="border border-slate-200 px-3 py-2 text-left">期限</th><th className="border border-slate-200 px-3 py-2 text-left">サーバーへの自動送信</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Cookie</td><td className="border border-slate-200 px-3 py-2">属性で指定</td><td className="border border-slate-200 px-3 py-2">あり</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">localStorage</td><td className="border border-slate-200 px-3 py-2">期限なし</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">sessionStorage</td><td className="border border-slate-200 px-3 py-2">ページのセッションが終わるまで（タブを閉じるまで）</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">キャッシュ</td><td className="border border-slate-200 px-3 py-2">Cache-Controlなどで指定</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">期限の出典：MDN Web Docs「Window: localStorage property」、RFC 6265、RFC 9111。</p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発で注意する点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>ログイン後の画面</strong>：利用者ごとの情報を含む応答には、共有キャッシュに保存されないようprivateまたはno-storeを指定します。</li>
            <li><strong>no-storeだけに頼らない</strong>：RFC 9111は、no-storeをプライバシー確保の十分な手段ではないと注意しています。</li>
            <li><strong>セッションID</strong>：SecureとHttpOnlyを付け、通信経路とスクリプトからの読み取りを制限します。</li>
            <li><strong>外部送信規律</strong>：日本の電気通信事業法では、対象のサービスが利用者の端末から第三者へ情報を送らせる場合、内容・送信先・利用目的の通知や公表などが必要です。自社商品の販売サイトや企業の会社案内、個人ブログは対象外とされています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            HTTPのメソッドやステータスコードは<Link href="/knowledge/api/" className="text-blue-600 hover:underline">APIとは</Link>、通信の階層は<Link href="/knowledge/osi-model/" className="text-blue-600 hover:underline">OSI参照モデル</Link>で整理しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>RFC 6265 HTTP State Management Mechanism：<a href="https://www.rfc-editor.org/rfc/rfc6265.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc6265.html</a></li>
            <li>RFC 9111 HTTP Caching：<a href="https://www.rfc-editor.org/rfc/rfc9111.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc9111.html</a></li>
            <li>IETF草案 draft-ietf-httpbis-rfc6265bis-22：<a href="https://www.ietf.org/archive/id/draft-ietf-httpbis-rfc6265bis-22.txt" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ietf.org/archive/id/draft-ietf-httpbis-rfc6265bis-22.txt</a></li>
            <li>MDN Web Docs「Clear-Site-Data header」：<a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Clear-Site-Data" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Clear-Site-Data</a></li>
            <li>MDN Web Docs「Window: localStorage property」：<a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage</a></li>
            <li>総務省「外部送信規律」：<a href="https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/gaibusoushin_kiritsu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/gaibusoushin_kiritsu.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "Chrome DevToolsの使い方", href: "/knowledge/chrome-devtools/" },
              { name: "URLとURIの違い", href: "/knowledge/url-uri-difference/" },
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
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
