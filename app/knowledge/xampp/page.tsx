import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "XAMPPとは？同梱のApache・MariaDB・PHPの版とサポート期限、本番で使えない理由、代替ツールとの比較【2026年】";
const DESCRIPTION =
  "XAMPPは、Apache・MariaDB・PHP・Perlをまとめて導入できる無料の開発環境です。最新版8.6.1の同梱物と各ソフトのサポート期限を当サイトが照合した表、公式FAQが示す本番利用の注意点、MAMP・Docker・Laravel Sail・Localとの違いを公式情報で整理しました。";
const URL = "/knowledge/xampp/";

const TEST_PHP = "<?php\necho 'Hello world';\n?>";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "XAMPPとは" },
  { id: "components", label: "最新版8.6.1の同梱物（OS別）" },
  { id: "support", label: "同梱ソフトのサポート期限の照合" },
  { id: "security", label: "本番環境で使えない理由と初期設定の注意" },
  { id: "requirements", label: "対応OSと配布形式" },
  { id: "usage", label: "基本的な使い方" },
  { id: "alternatives", label: "MAMP・Docker・Laravel Sail・Localとの比較" },
  { id: "career", label: "学習での位置づけ" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "XAMPPとは簡単に言うと何ですか？",
    a: "WebサーバーのApache、データベースのMariaDB、プログラミング言語のPHPとPerlなどを、1つのインストーラーでまとめて導入できる無料の開発環境です。自分のパソコンの中でPHPのWebアプリを動かして確認するために使います。",
  },
  {
    q: "XAMPPは無料ですか？商用利用はできますか？",
    a: "無料です。運営するApache Friendsは、XAMPPとしては商用利用も無料としています。ただし、同梱される各ソフトのライセンスを確認するよう案内しています。",
  },
  {
    q: "XAMPPで作った環境をそのまま公開サーバーに使えますか？",
    a: "公式FAQは、XAMPPは本番利用を想定しておらず、開発環境専用と説明しています。初期状態ではデータベースの管理者（root）にパスワードが設定されていないなど、開発者が自由に使えるよう緩い設定になっているためです。",
  },
  {
    q: "XAMPPのMySQLとMariaDBの違いは何ですか？",
    a: "XAMPPは5.5.30・5.6.14以降、MySQLの代わりにMariaDBを同梱しています。公式FAQは、コマンドやツールはどちらも同じと説明しています。コントロールパネルなどの表示には「MySQL」の名前が残っています。",
  },
  {
    q: "XAMPPのPHPはどの版を選べばよいですか？",
    a: "2026年12月28日時点では8.2・8.3・8.4・8.5・8.6の5系統が配布されています。PHP 8.2は2026年12月31日でセキュリティサポートが終了したため、新しく始める場合は、使うフレームワークが対応している範囲で、サポート期間の長い系統を選ぶのが目安です。",
  },
  {
    q: "Appleシリコン（M1以降）のMacで使えますか？",
    a: "macOS版の公式ダウンロードはarm64向けのインストーラーで、公式はAppleシリコン（arm64）に対応していると説明しています。当サイトでは実機へのインストールは行っていません。",
  },
];

export default function XamppPage() {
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
          { name: "XAMPPとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">XAMPPとは？同梱ソフトの版とサポート期限、本番で使えない理由を公式情報で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式情報の確認日: 2026年12月28日（PHPのサポート状況は2027年1月1日）</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】XAMPPとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>XAMPP（ザンプ）とは、WebサーバーのApacheに、データベースのMariaDB、PHP、Perlなどを組み合わせ、1つのインストーラーで導入できるようにした無料の開発環境です。Windows・Linux・macOSに対応しています。最新版は2026年12月18日公開の8.6.1です（2026年12月28日時点）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・公式FAQは「本番利用ではなく開発環境専用」と説明しています。初期状態ではデータベースの管理者にパスワードがありません</li>
              <li>・当サイトが同梱物のサポート期限を照合したところ、Apache・MariaDB・phpMyAdminはサポート中でした。一方、OpenSSL 3.6は2026年11月1日に、Windows版のTomcat 8.5は2024年3月31日にサポートが終了していました</li>
              <li>・PHP 8.2系のXAMPPは、PHP本体のセキュリティサポートが2026年12月31日に終了しました</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、XAMPPを配布するApache Friendsの公式サイトと、同梱される各ソフトの公式サイトを2026年12月28日に確認して作成しました。当サイトでは、この機体へのXAMPPのインストールは行っていません。手順や画面の説明は公式FAQの記載にもとづいています。
        </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "Apache Friends「XAMPP」トップ・ダウンロード・FAQ（Windows／macOS）・About・リリース告知（2026年12月18日）",
            "SourceForge「XAMPP」配布ファイルの公開日時（RSS）",
            "php.net「Supported Versions」、Apache HTTP Server、MariaDB、OpenSSL、Apache Tomcat、phpMyAdmin、Perl の各公式ページ",
            "MAMP、Docker、Laravel、Local の各公式ページ",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">XAMPPとは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Apache Friendsは、XAMPPを「完全に無償で MariaDB、PHP、および Perl を含んだ、簡単にインストールできる Apache ディストリビューション」と説明しています。Webサーバー・データベース・プログラミング言語を個別に入れて設定する手間を省き、自分のパソコンの中でPHPのWebアプリを動かせるようにするためのものです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Apache Friendsは2002年に始まった非営利のプロジェクトで、公式サイトの「About」では、開発者がApacheを使い始めやすくすることを目的に掲げ、そのために全ての機能を有効にした状態で設定していると説明しています。現在のメンテナーとして、Bitnamiの関係者2名が掲載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">構成要素</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Apache（Apache HTTP Server）</td><td className="border border-slate-200 px-3 py-2">ブラウザからの要求を受けてページを返すWebサーバー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MariaDB</td><td className="border border-slate-200 px-3 py-2">データを保存するデータベース。XAMPP 5.5.30・5.6.14以降、MySQLに代わって同梱</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP</td><td className="border border-slate-200 px-3 py-2">サーバー側で動くプログラミング言語</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Perl</td><td className="border border-slate-200 px-3 py-2">サーバー側でも使われるプログラミング言語</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">phpMyAdmin</td><td className="border border-slate-200 px-3 py-2">ブラウザからデータベースを操作する管理画面</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            PHPの書き方は<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>、データベースを操作する言語は<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>、Perlは<Link href="/knowledge/perl/" className="text-blue-600 hover:underline">Perlとは</Link>でご説明しています。
          </p>
        </section>

        <section id="components" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">最新版8.6.1の同梱物（OS別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            XAMPPの版の番号は、同梱するPHPの版と同じです。2026年12月28日時点では、PHP 8.2.37・8.3.38・8.4.29・8.5.14・8.6.1をそれぞれ同梱した5種類が配布されています。PHP以外の同梱物は5種類とも共通です。2026年12月18日の公式の告知では、PHPのセキュリティ修正を取り込んだ版であり、全ての利用者に更新を強く勧めると案内しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Windows版</th><th className="border border-slate-200 px-3 py-2 text-left">Linux版・macOS版</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Apache</td><td className="border border-slate-200 px-3 py-2">2.4.72</td><td className="border border-slate-200 px-3 py-2">2.4.72</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MariaDB</td><td className="border border-slate-200 px-3 py-2">10.11.20</td><td className="border border-slate-200 px-3 py-2">10.11.20</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP</td><td className="border border-slate-200 px-3 py-2">8.6.1（ほか4系統）</td><td className="border border-slate-200 px-3 py-2">8.6.1（ほか4系統）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Perl</td><td className="border border-slate-200 px-3 py-2">Strawberry Perl 5.42.3.1 Portable</td><td className="border border-slate-200 px-3 py-2">Perl 5.44.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">phpMyAdmin</td><td className="border border-slate-200 px-3 py-2">5.2.3</td><td className="border border-slate-200 px-3 py-2">5.2.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OpenSSL</td><td className="border border-slate-200 px-3 py-2">3.6.5</td><td className="border border-slate-200 px-3 py-2">3.6.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">FTPサーバー</td><td className="border border-slate-200 px-3 py-2">FileZilla FTP Server 1.12.6</td><td className="border border-slate-200 px-3 py-2">ProFTPD 1.3.9e</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2">XAMPP Control Panel 3.2.4、Mercury Mail Transport System 4.63、Tomcat 8.5.99、Webalizer 2.23-04</td><td className="border border-slate-200 px-3 py-2">SQLite 3.54.01、PEAR、cURL 8.23.0、Webalizer 2.23-05 など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ファイルサイズ（8.6.1）</td><td className="border border-slate-200 px-3 py-2">199MB</td><td className="border border-slate-200 px-3 py-2">Linux 175MB、macOS 171MB</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Apache Friends「Download」の「Includes」欄（2026年12月28日確認）。公開日時は、SourceForgeの配布ファイルの記録で、Windows版8.6.1のインストーラーが2026年12月18日10時19分（協定世界時）です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このほか、ブラウザ上で動く「XAMPP for Browsers」（PHP 8.3.12を同梱）も公式のダウンロードページに掲載されています。動作確認はデスクトップ版のChromeとその派生ブラウザで行われていると記載されています。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同梱ソフトのサポート期限の照合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            XAMPPは複数のソフトの詰め合わせのため、安全に使えるかどうかは、同梱された各ソフトの開発元がまだ修正を出しているかで変わります。当サイトでは、最新版8.6.1の同梱物それぞれについて、開発元の公式ページでサポート期限を確認し、照合しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">同梱物</th><th className="border border-slate-200 px-3 py-2 text-left">XAMPPの版</th><th className="border border-slate-200 px-3 py-2 text-left">開発元の状況</th><th className="border border-slate-200 px-3 py-2 text-left">サポート期限</th><th className="border border-slate-200 px-3 py-2 text-right">2026年12月28日からの残り日数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Apache</td><td className="border border-slate-200 px-3 py-2">2.4.72</td><td className="border border-slate-200 px-3 py-2">2.4系の最新版（2026年12月9日公開）</td><td className="border border-slate-200 px-3 py-2">2.4系は継続中（期限の公表なし）</td><td className="border border-slate-200 px-3 py-2 text-right">－</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MariaDB</td><td className="border border-slate-200 px-3 py-2">10.11.20</td><td className="border border-slate-200 px-3 py-2">長期サポート版（LTS）</td><td className="border border-slate-200 px-3 py-2">2028年2月16日</td><td className="border border-slate-200 px-3 py-2 text-right">415日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">PHP 8.2系</td><td className="border border-slate-200 px-3 py-2">8.2.37</td><td className="border border-slate-200 px-3 py-2">サポート終了（2026年12月31日）</td><td className="border border-slate-200 px-3 py-2">2026年12月31日</td><td className="border border-slate-200 px-3 py-2 text-right">3日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP 8.3系</td><td className="border border-slate-200 px-3 py-2">8.3.38</td><td className="border border-slate-200 px-3 py-2">セキュリティ修正のみ</td><td className="border border-slate-200 px-3 py-2">2027年12月31日</td><td className="border border-slate-200 px-3 py-2 text-right">368日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP 8.4系</td><td className="border border-slate-200 px-3 py-2">8.4.29</td><td className="border border-slate-200 px-3 py-2">セキュリティ修正のみ（2027年1月1日から）</td><td className="border border-slate-200 px-3 py-2">2028年12月31日</td><td className="border border-slate-200 px-3 py-2 text-right">734日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP 8.5系</td><td className="border border-slate-200 px-3 py-2">8.5.14</td><td className="border border-slate-200 px-3 py-2">通常のサポート中（2027年12月31日まで）</td><td className="border border-slate-200 px-3 py-2">2029年12月31日</td><td className="border border-slate-200 px-3 py-2 text-right">1,099日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP 8.6系</td><td className="border border-slate-200 px-3 py-2">8.6.1</td><td className="border border-slate-200 px-3 py-2">通常のサポート中（2028年12月31日まで）</td><td className="border border-slate-200 px-3 py-2">2030年12月31日</td><td className="border border-slate-200 px-3 py-2 text-right">1,464日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">phpMyAdmin</td><td className="border border-slate-200 px-3 py-2">5.2.3</td><td className="border border-slate-200 px-3 py-2">公式の現行版（2025年10月8日公開）</td><td className="border border-slate-200 px-3 py-2">期限の公表なし</td><td className="border border-slate-200 px-3 py-2 text-right">－</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Perl（Linux・macOS版）</td><td className="border border-slate-200 px-3 py-2">5.44.0</td><td className="border border-slate-200 px-3 py-2">最新の安定版</td><td className="border border-slate-200 px-3 py-2">日付の公表なし（直近2系列を修正対象とする方針）</td><td className="border border-slate-200 px-3 py-2 text-right">－</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">OpenSSL</td><td className="border border-slate-200 px-3 py-2">3.6.5</td><td className="border border-slate-200 px-3 py-2">サポート終了</td><td className="border border-slate-200 px-3 py-2">2026年11月1日</td><td className="border border-slate-200 px-3 py-2 text-right">終了</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Tomcat（Windows版のみ）</td><td className="border border-slate-200 px-3 py-2">8.5.99</td><td className="border border-slate-200 px-3 py-2">サポート終了</td><td className="border border-slate-200 px-3 py-2">2024年3月31日</td><td className="border border-slate-200 px-3 py-2 text-right">終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：php.net「Supported Versions」、Apache HTTP Server公式トップ、MariaDB Foundation「About」の長期サポート版の表（Community欄）、OpenSSL Corporation「Release lifecycle」、Apache Tomcat「End of life for Apache Tomcat 8.5.x」、phpMyAdmin「Downloads」、perl.org「Get Perl」・perlpolicy（いずれも2026年12月28日確認）。照合と残り日数の計算は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            照合の結果、次の3点を確認しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>PHP 8.2系のXAMPPは、2027年1月以降はPHP本体のセキュリティ修正が出なくなります。php.netは、サポートが終了した版について、修正されていない脆弱性にさらされる可能性があるため、速やかに更新するよう案内しています。</li>
            <li>OpenSSLの公式ダウンロードページには4.1・4.0・3.5（LTS）の3系列だけが掲載され、「掲載されていない版はサポート外で、本番では使うべきではない」と注記されています。XAMPP 8.6.1が同梱する3.6系は、これに当たります。</li>
            <li>Windows版のTomcat 8.5について、Apache Tomcatは、2024年3月31日以降は脆弱性の報告を8.5系に対して確認せず、8.5系の新しいリリースが出る可能性も非常に低いと告知しています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            XAMPPは開発用の環境であり、外部に公開しない前提で使う限り、これらの影響は限定的と考えられます。ただし、次の節のとおり初期設定は外部からの接続に弱いため、組み合わせて注意が必要です。PHPの版ごとの変更点と利用状況は、<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">本番環境で使えない理由と初期設定の注意</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows版とmacOS版の公式FAQは、「XAMPP is not meant for production use but only for development environments.」（XAMPPは本番利用を想定しておらず、開発環境専用です）と記載しています。開発者が何でもできるよう、できるだけ開いた設定にしているため、開発には便利でも、本番環境では致命的になりうるという説明です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式FAQが挙げている、初期状態で不足しているセキュリティは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">初期状態</th><th className="border border-slate-200 px-3 py-2 text-left">公式が示す対処</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">データベースの管理者（root）にパスワードがない</td><td className="border border-slate-200 px-3 py-2">セキュリティ設定の画面（http://localhost/security/）でパスワードを設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベースにネットワーク経由で接続できる</td><td className="border border-slate-200 px-3 py-2">ファイアウォールやルーターで外部からの接続を防ぐ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ProFTPDの利用者「daemon」のパスワードが既定の「lampp」</td><td className="border border-slate-200 px-3 py-2">利用者自身でパスワードを変更</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MercuryとFileZillaの既定の利用者が知られている</td><td className="border border-slate-200 px-3 py-2">利用者自身で設定（セキュリティ設定の画面では対処されない）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Apache Friends「Windows Frequently Asked Questions」「Is XAMPP production ready?」。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式FAQは、何かをインターネットに公開する前にXAMPPを保護するよう求めています。また、phpMyAdminは初期設定では同じパソコンからしか開けず、外部から開けるようにすることは重大なセキュリティ上のリスクだとしています。社内のネットワークや公衆無線LANにつないだ状態で使う場合も、上の表の設定を見直しておく必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Webアプリの脆弱性の代表例は<Link href="/knowledge/sql-injection/" className="text-blue-600 hover:underline">SQLインジェクションとは</Link>で扱っています。
          </p>
        </section>

        <section id="requirements" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">対応OSと配布形式</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">OS</th><th className="border border-slate-200 px-3 py-2 text-left">公式の記載</th><th className="border border-slate-200 px-3 py-2 text-left">配布形式</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Windows</td><td className="border border-slate-200 px-3 py-2">Windows 2008、2012、Vista、7、8、10、11（XP・2003は非対応）</td><td className="border border-slate-200 px-3 py-2">64ビット版。インストーラー・ZIP・7zipの3種類</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Linux</td><td className="border border-slate-200 px-3 py-2">Debian、Red Hat、CentOS、Ubuntu、Fedora、Gentoo、Arch、SUSEなど、ほぼ全てのディストリビューション</td><td className="border border-slate-200 px-3 py-2">x64版のインストーラー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">macOS</td><td className="border border-slate-200 px-3 py-2">Mac OS X 10.6以降。Appleシリコン（arm64）に対応</td><td className="border border-slate-200 px-3 py-2">arm64版のインストーラー（dmg）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Apache Friends「Download」「Windows Frequently Asked Questions」。公式の対応OSの欄には、すでにメーカーのサポートが終了したWindowsも含まれています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows版の公式FAQは、ZIP・7zip版を展開した際に、ウイルス対策ソフトが誤って警告を出す場合があると記載しています。また、Apacheは80番と443番、データベースは3306番のポートを使うため、他のソフトが同じポートを使っていると起動できないことがあります。サーバーの仕組みは<Link href="/knowledge/linux/" className="text-blue-600 hover:underline">Linuxとは</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本的な使い方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式FAQ（Windows版）に記載されている、最初の動作確認までの流れは次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>公式のダウンロードページからインストーラーを入手して実行します</li>
            <li>XAMPP Control Panel（\xampp\xampp-control.exe）でApacheとMySQL（MariaDB）を起動します</li>
            <li>ブラウザでhttp://localhost/を開き、XAMPPの開始画面が表示されることを確認します</li>
            <li>公開用のファイルを置くフォルダー（\xampp\htdocs）に、PHPのファイルを保存します</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式FAQでは、確認用のPHPファイルとして次の例を挙げています。htdocsにtest.phpとして保存し、http://localhost/test.phpを開くと「Hello world」と表示されます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{TEST_PHP}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            htdocsの中にフォルダーを作ると、http://localhost/フォルダー名/で開けます。公式FAQは、フォルダー名に空白を使わず、半角英数字にすることを勧めています。Webサイトを公開するまでの全体の流れは<Link href="/knowledge/website-howto/" className="text-blue-600 hover:underline">Webサイトの作り方</Link>でご説明しています。
          </p>
        </section>

        <section id="alternatives" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">MAMP・Docker・Laravel Sail・Localとの比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            自分のパソコンにPHPの開発環境を用意する方法は、XAMPPのほかにもあります。各社の公式ページの記載を同じ項目でそろえると、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">方式</th><th className="border border-slate-200 px-3 py-2 text-left">対応OS</th><th className="border border-slate-200 px-3 py-2 text-left">主な中身</th><th className="border border-slate-200 px-3 py-2 text-left">料金（公式の記載）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">XAMPP</td><td className="border border-slate-200 px-3 py-2">パソコンに直接インストール</td><td className="border border-slate-200 px-3 py-2">Windows・Linux・macOS</td><td className="border border-slate-200 px-3 py-2">Apache、MariaDB、PHP、Perl</td><td className="border border-slate-200 px-3 py-2">無料</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MAMP</td><td className="border border-slate-200 px-3 py-2">パソコンに直接インストール</td><td className="border border-slate-200 px-3 py-2">macOS・Windows</td><td className="border border-slate-200 px-3 py-2">Apache、Nginx、PHP、MySQL（5.7と8）</td><td className="border border-slate-200 px-3 py-2">MAMPは無料。有料版のMAMP PROは買い切り（1年間の更新込み、以降は更新の年額）。14日間の試用あり</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Docker Desktop</td><td className="border border-slate-200 px-3 py-2">コンテナで構成を再現</td><td className="border border-slate-200 px-3 py-2">macOS・Windows・Linux</td><td className="border border-slate-200 px-3 py-2">任意（イメージで指定）</td><td className="border border-slate-200 px-3 py-2">従業員250人未満かつ年間売上1,000万ドル未満の企業、個人、教育などは無料。それ以外の業務利用は有料プラン（Teamsは1人月15ドルから）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Laravel Sail</td><td className="border border-slate-200 px-3 py-2">Dockerを操作するコマンド</td><td className="border border-slate-200 px-3 py-2">macOS・Linux・Windows（WSL2経由）</td><td className="border border-slate-200 px-3 py-2">PHP（既定は8.5）、MySQL、Redisなど</td><td className="border border-slate-200 px-3 py-2">料金の記載なし（Docker Desktopの条件は別途）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Local</td><td className="border border-slate-200 px-3 py-2">デスクトップアプリ</td><td className="border border-slate-200 px-3 py-2">macOS（Intel・Appleシリコン）・Windows・Linux</td><td className="border border-slate-200 px-3 py-2">WordPressの環境を自動で作成</td><td className="border border-slate-200 px-3 py-2">無料</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：MAMP「MAMP（macOS）」「Store」、Docker「Docker Desktop」「Docker Desktop license agreement」「Pricing」、Laravel「Laravel Sail（13.x）」、Local公式トップ（いずれも2026年12月28日確認）。MAMP PROの金額は、公式ストアのページで確認できなかったため掲載していません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            使い分けの目安は次のとおりです。PHPを初めて動かす、教材の手順がXAMPPを前提にしている場合はXAMPPかMAMP、チームで同じ環境をそろえたい場合や本番と近い構成で確認したい場合はDocker、Laravelで開発する場合はLaravel Sail、WordPressのサイトを作る場合はLocalが候補になります。Dockerの仕組みと会社で使う際の料金条件は<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerとは</Link>、Laravelは<Link href="/knowledge/laravel/" className="text-blue-600 hover:underline">Laravelとは</Link>でご説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            XAMPPは、PHPとデータベースを使ったWebアプリの仕組みを、自分のパソコンの中だけで確かめられる点に価値があります。当サイト「<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>」で出典を示しているとおり、W3Techsの集計（2026年11月26日確認）では、サーバー側の言語がわかるWebサイトの67.9％がPHPを使っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、XAMPPの公式FAQ自体が本番利用を想定していないと明記しているため、実務の開発ではDockerなどで本番に近い構成を用意する場面もあります。ほかの言語との比較は<Link href="/knowledge/webapp-languages/" className="text-blue-600 hover:underline">Webアプリの開発言語</Link>、PHPの求人や必要な経験は<Link href="/skill/php/" className="text-blue-600 hover:underline">PHPスキルで転職</Link>でご説明しています。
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
            <li>Apache Friends「XAMPP」：<a href="https://www.apachefriends.org/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apachefriends.org/index.html</a></li>
            <li>Apache Friends「XAMPP とは？」（日本語）：<a href="https://www.apachefriends.org/jp/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apachefriends.org/jp/index.html</a></li>
            <li>Apache Friends「Download」：<a href="https://www.apachefriends.org/download.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apachefriends.org/download.html</a></li>
            <li>Apache Friends「Windows Frequently Asked Questions」：<a href="https://www.apachefriends.org/faq_windows.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apachefriends.org/faq_windows.html</a></li>
            <li>Apache Friends「OS X Frequently Asked Questions」：<a href="https://www.apachefriends.org/faq_osx.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apachefriends.org/faq_osx.html</a></li>
            <li>Apache Friends「About」：<a href="https://www.apachefriends.org/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apachefriends.org/about.html</a></li>
            <li>Apache Friends「New XAMPP release 8.2.37, 8.3.38, 8.4.29, 8.5.14, and 8.6.1 with PHP security update」：<a href="https://www.apachefriends.org/blog/new_xampp_20261218.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apachefriends.org/blog/new_xampp_20261218.html</a></li>
            <li>SourceForge「XAMPP」（XAMPP Windows 8.6.1）：<a href="https://sourceforge.net/projects/xampp/files/XAMPP%20Windows/8.6.1/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sourceforge.net/projects/xampp/files/XAMPP%20Windows/8.6.1/</a></li>
            <li>php.net「Supported Versions」：<a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/supported-versions.php</a></li>
            <li>Apache HTTP Server Project：<a href="https://httpd.apache.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://httpd.apache.org/</a></li>
            <li>MariaDB Foundation「About MariaDB Server」：<a href="https://mariadb.org/about/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://mariadb.org/about/</a></li>
            <li>OpenSSL Library「Downloads」：<a href="https://openssl-library.org/source/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://openssl-library.org/source/</a></li>
            <li>OpenSSL Corporation「Release lifecycle」：<a href="https://openssl-corporation.org/lifecycle.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://openssl-corporation.org/lifecycle.html</a></li>
            <li>Apache Tomcat「End of life for Apache Tomcat 8.5.x」：<a href="https://tomcat.apache.org/tomcat-85-eol.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://tomcat.apache.org/tomcat-85-eol.html</a></li>
            <li>phpMyAdmin「Downloads」：<a href="https://www.phpmyadmin.net/downloads/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpmyadmin.net/downloads/</a></li>
            <li>perl.org「Get Perl」：<a href="https://www.perl.org/get.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.perl.org/get.html</a></li>
            <li>perldoc「perlpolicy」：<a href="https://perldoc.perl.org/perlpolicy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://perldoc.perl.org/perlpolicy</a></li>
            <li>MAMP「MAMP（macOS）」：<a href="https://www.mamp.info/en/mamp/mac/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mamp.info/en/mamp/mac/</a></li>
            <li>MAMP「Shop - MAMP PRO（macOS）」：<a href="https://www.mamp.info/en/store/macos/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mamp.info/en/store/macos/</a></li>
            <li>Docker「Docker Desktop license agreement」：<a href="https://docs.docker.com/subscription/desktop-license/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/subscription/desktop-license/</a></li>
            <li>Docker「Docker Desktop」：<a href="https://docs.docker.com/desktop/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/desktop/</a></li>
            <li>Docker「Pricing」：<a href="https://www.docker.com/pricing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.docker.com/pricing/</a></li>
            <li>Laravel「Laravel Sail（13.x）」：<a href="https://laravel.com/docs/13.x/sail" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x/sail</a></li>
            <li>Local（WP Engine）：<a href="https://localwp.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://localwp.com/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "PHPの基礎", href: "/knowledge/php-basics/" },
              { name: "Webアプリの開発言語", href: "/knowledge/webapp-languages/" },
              { name: "Webサイトの作り方", href: "/knowledge/website-howto/" },
              { name: "SQLの基礎", href: "/knowledge/sql-basics/" },
              { name: "Dockerとは", href: "/knowledge/docker/" },
              { name: "Laravelとは", href: "/knowledge/laravel/" },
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
