import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "nginxとApacheの違い｜同じMacで動かして比べたメモリ・処理数と、用途別の選び方【2026年】";
const DESCRIPTION =
  "nginxとApacheは、どちらもWebサーバーのソフトウェアです。接続の処理方法と設定の仕方が異なります。同じMacで200件の接続を保ったときのメモリや、.htaccessの動作を調べた結果をもとに、選び方を整理します。";
const URL = "/knowledge/nginx-apache-difference/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "nginxとApacheの比較表" },
  { id: "process", label: "接続の処理方法の違い" },
  { id: "measure", label: "実測：200件の接続を保ったときの違い" },
  { id: "htaccess", label: ".htaccessの扱いの違い" },
  { id: "config", label: "設定ファイルの書き方の比較" },
  { id: "choose", label: "用途別の選び方" },
  { id: "learn", label: "インフラ・Webエンジニアが学ぶ順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "nginxは何と読みますか？",
    a: "「エンジンエックス」と読みます。",
  },
  {
    q: "nginxとApacheはどちらが速いですか？",
    a: "当サイトの測定では、10KBのファイルを返す処理でnginxのほうが多く処理できました。ただし、PHPやデータベースの処理が中心のサイトでは、Webサーバーの違いよりも、それらの処理時間の影響が大きくなります。",
  },
  {
    q: "nginxとApacheを同時に使えますか？",
    a: "使えます。nginxを前に置いて要求を受け取り、必要なものだけをApacheに渡す構成があります。同じサーバーで動かす場合は、待ち受けるポート番号を分けます。",
  },
  {
    q: "Apacheからnginxに移すと、.htaccessはどうなりますか？",
    a: "nginxは.htaccessを読みません。リダイレクトやアクセス制限などの内容を、nginxの設定に書き直す必要があります。移行後は、残った.htaccessが外部から見えないかも確認してください。",
  },
  {
    q: "初心者はどちらから学ぶとよいですか？",
    a: "応募したい企業やこれから使う環境に合わせるのが基本です。決まっていない場合は、CMSや共用サーバーを扱うならApache、アプリの前に置く構成を学ぶならnginxから始めると、目的と結び付けやすくなります。",
  },
];

export default function NginxApacheDifferencePage() {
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
          { name: "nginxとApacheの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">nginxとApacheの違い｜同じMacで動かして比べたメモリ・処理数と、用途別の選び方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】nginxとApacheの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>大きな違いは、接続の処理方法と設定の方法です。nginxは、少数のプロセスで多くの接続を扱います。Apacheは処理方法を選べるほか、フォルダーごとに置く.htaccessで設定を変えられます。多くの接続の受付や中継にはnginx、.htaccessを使うサイトにはApacheが向いています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・200件の接続を保った状態で、nginxは2プロセス、Apacheのprefork方式は225プロセスでした（当サイト実測）</li>
              <li>・同じApacheでも、event方式では6プロセスで済みました。「Apacheは重い」とは一概にいえません</li>
              <li>・nginxは.htaccessを読みません。Apacheから移す場合は、設定の書き換えが必要です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            Webサーバーは、ブラウザーからの要求を受け取り、HTMLや画像などを返すソフトウェアです。位置付けは<Link href="/knowledge/middleware/" className="text-blue-600 hover:underline">ミドルウェアとは</Link>で説明しています。本記事では、公式ドキュメントの説明と、当サイトで両方を動かした結果をもとに違いを整理します。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "nginx公式ドキュメント、Apache HTTP Server公式ドキュメント",
            "プロセスの数、メモリ、処理数、.htaccessの動作は、当サイトが2026年12月31日に測定しました。",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">nginxとApacheの比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">nginx</th><th className="border border-slate-200 px-3 py-2 text-left">Apache HTTP Server</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">接続の処理方法</td><td className="border border-slate-200 px-3 py-2">少数のプロセスが、多数の接続を順に処理する</td><td className="border border-slate-200 px-3 py-2">prefork・worker・eventなどの方式から選ぶ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">設定の場所</td><td className="border border-slate-200 px-3 py-2">nginx.confと、そこから読み込むファイル</td><td className="border border-slate-200 px-3 py-2">httpd.confなどに加えて、.htaccessも使える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">設定変更の反映</td><td className="border border-slate-200 px-3 py-2">再読み込みの操作が必要</td><td className="border border-slate-200 px-3 py-2">.htaccessは操作なしで反映。本体の設定は再読み込みが必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な用途</td><td className="border border-slate-200 px-3 py-2">静的ファイルの配信、中継、負荷分散、キャッシュ</td><td className="border border-slate-200 px-3 py-2">静的ファイルの配信、.htaccessを使うサイト、多様なモジュールの利用</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHPの動かし方</td><td className="border border-slate-200 px-3 py-2">PHP-FPMなど、外部のプログラムに渡す</td><td className="border border-slate-200 px-3 py-2">モジュールとして組み込む方法と、PHP-FPMに渡す方法がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ライセンス</td><td className="border border-slate-200 px-3 py-2">2条項BSDライセンス</td><td className="border border-slate-200 px-3 py-2">Apache License 2.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最新の安定版</td><td className="border border-slate-200 px-3 py-2">1.30.9</td><td className="border border-slate-200 px-3 py-2">2.4.72（2026年12月9日公開）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：nginx公式（<a href="https://nginx.org/en/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">概要</a>・<a href="https://nginx.org/en/download.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ダウンロード</a>）、Apache公式（<a href="https://httpd.apache.org/docs/2.4/ja/mpm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MPM</a>・<a href="https://httpd.apache.org/docs/2.4/howto/htaccess.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">.htaccess</a>・<a href="https://httpd.apache.org/download.cgi" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ダウンロード</a>）をもとに当サイトが整理しました。2026年12月31日確認。</p>
        </section>

        <section id="process" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">接続の処理方法の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            nginxは、全体を管理するマスタープロセスと、実際に処理を行うワーカープロセスで動きます。ワーカーは、<a href="https://nginx.org/en/docs/beginners_guide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">イベント駆動の仕組み</a>で多くの接続を受け持ちます。ワーカーの数は設定で決められ、CPUのコア数に合わせることもできます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Apacheは、処理方法をMPM（マルチプロセッシングモジュール）として切り替えられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方式</th><th className="border border-slate-200 px-3 py-2 text-left">処理の仕方</th><th className="border border-slate-200 px-3 py-2 text-left">向いている場面</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">prefork</td><td className="border border-slate-200 px-3 py-2">1つのプロセスが、1つの接続を受け持つ</td><td className="border border-slate-200 px-3 py-2">スレッドに対応していないライブラリを使う場合</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">worker</td><td className="border border-slate-200 px-3 py-2">複数のプロセスが、それぞれ複数のスレッドを使う</td><td className="border border-slate-200 px-3 py-2">preforkより少ないメモリで多くの接続を扱う場合</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">event</td><td className="border border-slate-200 px-3 py-2">workerをもとに、待機中の接続を専用のスレッドが受け持つ</td><td className="border border-slate-200 px-3 py-2">待機中の接続が多い場合</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Apache公式「<a href="https://httpd.apache.org/docs/2.4/mod/prefork.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">prefork</a>」「<a href="https://httpd.apache.org/docs/2.4/mod/event.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">event</a>」をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ブラウザーは、ページを受け取った後も、次の要求に備えて接続をしばらく保つことがあります。この状態をキープアライブといいます。prefork方式では、待機中の接続もプロセスを1つ占有します。event方式は、この問題を改善するために作られました。
          </p>
        </section>

        <section id="measure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実測：200件の接続を保ったときの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じMacで両方を動かし、10KBのファイルを受け取った後、200件の接続を保ったままにして、プロセスの数とメモリを調べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">サーバー</th><th className="border border-slate-200 px-3 py-2 text-right">接続前のプロセス</th><th className="border border-slate-200 px-3 py-2 text-right">200件の接続中</th><th className="border border-slate-200 px-3 py-2 text-right">接続中のメモリの合計</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">nginx（ワーカー1つ）</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">約3.6MB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache（event方式）</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">約30MB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache（prefork方式）</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">225</td><td className="border border-slate-200 px-3 py-2 text-right">約487MB</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（2026年12月31日、Apple M4・macOS 26.5.2、nginx 1.30.9・Apache 2.4.66）。メモリは各プロセスの使用量（RSS）の合計です。複数のプロセスが共有する部分も重複して数えるため、実際の消費量より大きく出ます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            prefork方式では、接続の数に近い数のプロセスが作られました。event方式では、プロセスの数は変わっていません。Apacheが多くの接続に弱いといわれるのは、主にprefork方式で使う場合の話です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">1秒あたりの処理数</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            次に、10KBのファイルを50の同時接続で2万回要求し、1秒あたりの処理数を5回測りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">サーバー</th><th className="border border-slate-200 px-3 py-2 text-right">中央値</th><th className="border border-slate-200 px-3 py-2 text-right">5回の範囲</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">nginx（ワーカー1つ）</td><td className="border border-slate-200 px-3 py-2 text-right">約76,500件</td><td className="border border-slate-200 px-3 py-2 text-right">約70,600〜77,300件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache（event方式）</td><td className="border border-slate-200 px-3 py-2 text-right">約61,800件</td><td className="border border-slate-200 px-3 py-2 text-right">約56,500〜65,300件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apache（prefork方式）</td><td className="border border-slate-200 px-3 py-2 text-right">約59,300件</td><td className="border border-slate-200 px-3 py-2 text-right">約3,400〜61,100件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（ab -n 20000 -c 50 -k、.htaccessの確認は無効）。event方式では、2万回のうち2〜6回の失敗が記録されました。prefork方式の最小値は、起動直後の1回目で、プロセスを増やしている間の値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この条件ではnginxが約24〜29％多く処理しました。ただし、同じパソコンの中で通信した値で、nginxは当サイトが必要な機能だけでビルドし、ApacheはmacOSに付属するものを使っています。実際のサイトでは、通信回線、PHP、データベースの処理時間の影響のほうが大きくなることが多いため、この差がそのまま表示速度の差になるわけではありません。
          </p>
        </section>

        <section id="htaccess" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">.htaccessの扱いの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Apacheでは、フォルダーに.htaccessというファイルを置くと、そのフォルダー以下の設定を変えられます。応答に目印を付ける設定を.htaccessに書き、両方のサーバーで試しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認した内容</th><th className="border border-slate-200 px-3 py-2 text-left">Apache</th><th className="border border-slate-200 px-3 py-2 text-left">nginx</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">.htaccessに書いた設定</td><td className="border border-slate-200 px-3 py-2">反映された</td><td className="border border-slate-200 px-3 py-2">反映されなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">.htaccessを書き換えた後</td><td className="border border-slate-200 px-3 py-2">操作なしで、次の要求から反映</td><td className="border border-slate-200 px-3 py-2">変化なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバー本体の設定を書き換えた後</td><td className="border border-slate-200 px-3 py-2">今回は確認していません</td><td className="border border-slate-200 px-3 py-2">再読み込みの後に反映</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブラウザーから.htaccessを直接開く</td><td className="border border-slate-200 px-3 py-2">macOS付属の標準設定では拒否する記述があります</td><td className="border border-slate-200 px-3 py-2">当サイトの設定（拒否の記述なし）では中身が表示された</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実行（2026年12月31日）。Apacheは.htaccessによる変更を許可する設定（AllowOverride All）で確認しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            最後の結果には注意が必要です。Apacheからnginxへ移したときに.htaccessを残しておくと、設定によっては内容が外部から見える可能性があります。使わない.htaccessを削除し、点で始まるファイルへのアクセスを拒否する設定を加えてください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            便利な.htaccessですが、Apacheの<a href="https://httpd.apache.org/docs/2.4/howto/htaccess.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式ドキュメント</a>は、サーバー本体の設定を変更できる場合は、そちらに書くよう勧めています。要求のたびにフォルダーごとの.htaccessを探すため処理が増えることと、利用者に設定の変更を許すことになるためです。
          </p>
        </section>

        <section id="config" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">設定ファイルの書き方の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ内容の設定を並べると、次のようになります。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# nginx（nginx.conf）
server {
    listen 80;
    location / {
        root /var/www/site;
        add_header X-Test "nginx";
    }
}

# Apache（httpd.conf）
<VirtualHost *:80>
    DocumentRoot "/var/www/site"
    <Directory "/var/www/site">
        Header set X-Test "apache"
        AllowOverride None
        Require all granted
    </Directory>
</VirtualHost>`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            nginxは、波かっこで範囲を示し、行の終わりにセミコロンを付けます。Apacheは、HTMLのタグに似た書き方で範囲を示します。どちらも、反映する前に書き方の誤りを確認できます。nginxは<code className="bg-slate-100 px-1 rounded text-sm">nginx -t</code>、Apacheは<code className="bg-slate-100 px-1 rounded text-sm">apachectl configtest</code>を使います。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">用途別の選び方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">候補</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">.htaccessを使うCMSや共用サーバー</td><td className="border border-slate-200 px-3 py-2">Apache</td><td className="border border-slate-200 px-3 py-2">設定をそのまま使えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Node.jsやPythonのアプリの前に置く</td><td className="border border-slate-200 px-3 py-2">nginx</td><td className="border border-slate-200 px-3 py-2">要求の中継と静的ファイルの配信をまとめて担当できます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">画像やCSSなどの配信が多い</td><td className="border border-slate-200 px-3 py-2">nginx、Apache（event方式）</td><td className="border border-slate-200 px-3 py-2">少ないプロセスで多くの接続を扱えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Apacheで問題なく動いている</td><td className="border border-slate-200 px-3 py-2">Apacheを継続</td><td className="border border-slate-200 px-3 py-2">まずevent方式への変更を検討すると、移行の手間を抑えられます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">両方の利点を使いたい</td><td className="border border-slate-200 px-3 py-2">nginxを前、Apacheを後ろに置く</td><td className="border border-slate-200 px-3 py-2">nginxが受付と静的ファイル、Apacheが.htaccessを使う処理を担当します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの考えをもとに整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Apacheをevent方式に変える場合、PHPをモジュールとして組み込んでいる環境では、PHP-FPMへの変更もあわせて検討します。変更の前に、使っているモジュールの対応状況を確認してください。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">インフラ・Webエンジニアが学ぶ順番</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事ではどちらにも触れる可能性があります。最初に片方で、静的ファイルの公開、ログの確認、HTTPSの設定までを経験すると、もう一方も理解しやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>手元のLinuxやDockerで、HTMLを1つ公開する</li>
            <li>アクセスログとエラーログの場所を確認し、404や403の原因を調べる</li>
            <li>アプリケーションへの中継（リバースプロキシ）を設定する</li>
            <li>HTTPSを設定し、証明書の更新方法を確認する</li>
            <li>接続の数やメモリを測り、設定を変えたときの違いを記録する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            Linuxの基本は<Link href="/knowledge/linux/" className="text-blue-600 hover:underline">Linuxとは</Link>、コンテナでの動かし方は<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerとは</Link>、仕事の内容は<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月31日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>nginx公式「nginx」：<a href="https://nginx.org/en/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nginx.org/en/</a></li>
            <li>nginx公式「Beginner’s Guide」：<a href="https://nginx.org/en/docs/beginners_guide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nginx.org/en/docs/beginners_guide.html</a></li>
            <li>nginx公式「download」：<a href="https://nginx.org/en/download.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nginx.org/en/download.html</a></li>
            <li>Apache公式「マルチプロセッシングモジュール（MPM）」：<a href="https://httpd.apache.org/docs/2.4/ja/mpm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://httpd.apache.org/docs/2.4/ja/mpm.html</a></li>
            <li>Apache公式「event」：<a href="https://httpd.apache.org/docs/2.4/mod/event.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://httpd.apache.org/docs/2.4/mod/event.html</a></li>
            <li>Apache公式「prefork」：<a href="https://httpd.apache.org/docs/2.4/mod/prefork.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://httpd.apache.org/docs/2.4/mod/prefork.html</a></li>
            <li>Apache公式「.htaccess files」：<a href="https://httpd.apache.org/docs/2.4/howto/htaccess.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://httpd.apache.org/docs/2.4/howto/htaccess.html</a></li>
            <li>Apache公式「Download」：<a href="https://httpd.apache.org/download.cgi" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://httpd.apache.org/download.cgi</a></li>
            <li>Apache License 2.0：<a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apache.org/licenses/LICENSE-2.0</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ミドルウェアとは", href: "/knowledge/middleware/" },
              { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/" },
              { name: "XAMPPとは", href: "/knowledge/xampp/" },
              { name: "Linuxとは", href: "/knowledge/linux/" },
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
