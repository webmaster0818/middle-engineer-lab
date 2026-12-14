import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Laravelとは｜公式の定義・仕組み・バージョン別サポート期限【2026年】";
const DESCRIPTION =
  "Laravelとは、PHPで開発するWebアプリケーションフレームワークです。公式ドキュメントの定義と処理の流れ、10〜13のサポート期限と対応PHP、当サイトがGitHub・Packagistで集計したリリース数と脆弱性の修正状況を整理します。";
const URL = "/knowledge/laravel/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "Laravelの定義（公式の説明）" },
  { id: "lifecycle", label: "Laravelの仕組み：リクエストが処理される流れ" },
  { id: "version", label: "バージョンごとのサポート期限と対応PHP" },
  { id: "releases", label: "メジャーバージョン別のリリース数（当サイト集計）" },
  { id: "security", label: "2026年に公表された脆弱性と修正版（当サイト集計）" },
  { id: "usage", label: "利用状況：Packagistのダウンロード数と開発者調査" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Laravelとは簡単に言うと何ですか？",
    a: "LaravelはPHPでWebアプリケーションを開発するためのフレームワークです。公式ドキュメントでは「表現力豊かで洗練された構文を持つWebアプリケーションフレームワーク」と説明され、依存性注入、データベースの抽象化レイヤー、キュー、定期実行ジョブ、ユニットテスト・統合テストなどの機能を備えるとされています。",
  },
  {
    q: "2026年12月時点の最新バージョンは何ですか？",
    a: "最新のメジャーバージョンは2026年3月17日にリリースされたLaravel 13です。Packagistの記録では、2026年12月14日時点の13系の最新版は2026年12月8日公開のv13.46.0でした。Laravel 13はPHP 8.3以上が必要です。",
  },
  {
    q: "Laravelのサポート期間はどのくらいですか？",
    a: "公式のリリースノートでは、すべてのLaravelのリリースについて、バグ修正は18か月、セキュリティ修正は2年間提供するとされています。Laravel 13のセキュリティ修正の期限は2028年3月17日、Laravel 12は2027年2月24日です。Laravel 11は2026年3月12日にセキュリティ修正の期限を過ぎています。",
  },
  {
    q: "Laravel 12を使い続けても問題ありませんか？",
    a: "Laravel 12はバグ修正の期限（2026年8月13日）を過ぎ、2027年2月24日まではセキュリティ修正のみの段階です。2026年12月14日時点で残りは72日です。また、Laravel 12が対応するPHP 8.2は、php.netの掲載では2026年12月31日にセキュリティサポートが終了します。継続して利用する場合は、Laravel 13への移行計画と、PHP 8.3以上への更新をあわせて検討することが一般的です。",
  },
  {
    q: "LaravelとPHPはどう違いますか？",
    a: "PHPはプログラミング言語で、LaravelはPHPで書かれたフレームワークです。PHPだけでもWebアプリケーションは作れますが、Laravelはルーティング、ミドルウェア、データベース操作、テストなどの仕組みをあらかじめ用意しています。PHPの文法そのものは、当サイトの「PHPの基礎」でご説明しています。",
  },
  {
    q: "Laravelエンジニアの年収や求人の探し方は？",
    a: "年収データや求人の探し方は、当サイトの「Laravelエンジニアの転職ガイド」で出典を明記して整理しています。本記事ではフレームワークそのものの定義と公式情報を扱います。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// Laravel公式リリースノート「Support Policy」の表（2026年12月14日確認）
// status は 2026年12月14日時点で当サイトが判定
const versions = [
  { v: "13", php: "8.3〜8.6", release: "2026年3月17日", bugfix: "2027年第3四半期（Q3 2027）", security: "2028年3月17日", status: "バグ修正・セキュリティ修正" },
  { v: "12", php: "8.2〜8.5", release: "2025年2月24日", bugfix: "2026年8月13日", security: "2027年2月24日", status: "セキュリティ修正のみ（残り72日）" },
  { v: "11", php: "8.2〜8.4", release: "2024年3月12日", bugfix: "2025年9月3日", security: "2026年3月12日", status: "サポート終了" },
  { v: "10", php: "8.1〜8.3", release: "2023年2月14日", bugfix: "2024年8月6日", security: "2025年2月4日", status: "サポート終了" },
];

// 当サイト集計：Packagist（repo.packagist.org/p2/laravel/framework.json）の x.y.z 形式の版を
// メジャーバージョン別に数えたもの。GitHub（git ls-remote --tags）のタグ数と一致することを確認（2026年12月14日）
const releaseRows = [
  { v: "13", count: 56, first: "2026年3月17日（v13.0.0）", last: "2026年12月8日（v13.46.0）", php: "^8.3" },
  { v: "12", count: 128, first: "2025年2月24日（v12.0.0）", last: "2026年12月10日（v12.77.0）", php: "^8.2" },
  { v: "11", count: 113, first: "2024年3月12日（v11.0.0）", last: "2026年11月24日（v11.57.2）", php: "^8.2" },
  { v: "10", count: 125, first: "2023年2月14日（v10.0.0）", last: "2026年11月24日（v10.50.5）", php: "^8.1" },
  { v: "9", count: 108, first: "2022年2月8日（v9.0.0）", last: "2026年11月24日（v9.52.24）", php: "^8.0.2" },
  { v: "8", count: 154, first: "2020年9月8日（v8.0.0）", last: "2024年11月20日（v8.83.29）", php: "^7.3|^8.0" },
];

export default function LaravelKnowledgePage() {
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
          { name: "Laravelとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Laravelとは｜公式の定義・仕組み・バージョン別サポート期限
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式情報の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Laravelとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Laravelとは、PHPでWebアプリケーションを開発するためのフレームワークです。ルーティング、データベース操作、キュー、テストなどの仕組みをあらかじめ備えており、アプリケーションの土台を一から作らずに開発を始められます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・最新のメジャーバージョンはLaravel 13（2026年3月17日リリース、PHP 8.3以上が必要）です</li>
              <li>・公式のサポート方針は、バグ修正18か月・セキュリティ修正2年間です。Laravel 13のセキュリティ修正は2028年3月17日まで提供されます</li>
              <li>・Laravel 12は2026年8月13日にバグ修正を終え、2027年2月24日までセキュリティ修正のみの段階です</li>
              <li>・当サイトがGitHubで集計したところ、2026年に公表されたLaravel本体の脆弱性39件のうち、Laravel 11以前の修正版が示されたのは1件でした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、Laravelの公式ドキュメントにもとづいて定義と処理の流れを整理し、リリースノートに掲載されているバージョンごとのサポート期限と対応PHPを一覧にまとめます。あわせて、PackagistとGitHubの公開データから、メジャーバージョン別のリリース数と、2026年に公表された脆弱性の修正版がどのバージョンに提供されたかを当サイトで集計しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          Laravelエンジニアの年収や求人の傾向は<Link href="/skill/laravel/" className="text-blue-600 hover:underline">Laravelエンジニアの転職ガイド</Link>で、PHPの文法とバージョンごとのサポート期限は<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "Laravel公式ドキュメント「Release Notes」「Installation」「Request Lifecycle」「Directory Structure」「Deployment」（13.x）",
            "Packagist「laravel/framework」のバージョン情報・ダウンロード統計",
            "GitHub「laravel/framework」のタグ・Security Advisories",
            "php.net「Supported Versions」",
            "Stack Overflow「2025 Developer Survey」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">Laravelの定義（公式の説明）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Laravelの公式ドキュメント「Installation」の冒頭では、Laravelを「表現力豊かで洗練された構文を持つWebアプリケーションフレームワーク」と説明しています。Webフレームワークは、アプリケーションを作るための構造と出発点を提供するものであり、Laravelは依存性注入、表現力のあるデータベース抽象化レイヤー、キューと定期実行ジョブ、ユニットテスト・統合テストなどの機能を備えるとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じページでは、Laravelを「プログレッシブなフレームワーク」と位置付けています。Web開発を始めたばかりの人はドキュメントやガイドで学びながら使え、経験のある開発者は依存性注入、テスト、キュー、リアルタイムイベントなどの機能を使える、という趣旨です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>内容（公式ドキュメントの記載）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>種類</td><td className={td}>Webアプリケーションフレームワーク（PHP）</td></tr>
                <tr><td className={td}>主な機能</td><td className={td}>依存性注入、データベース抽象化レイヤー、キュー、定期実行ジョブ、ユニットテスト・統合テスト</td></tr>
                <tr><td className={td}>バージョンの付け方</td><td className={td}>セマンティックバージョニング。メジャーリリースは毎年（第1四半期ごろ）、マイナー・パッチリリースは毎週のこともある</td></tr>
                <tr><td className={td}>互換性</td><td className={td}>マイナー・パッチリリースには破壊的変更を含めない。メジャーリリースには破壊的変更が含まれるため、^13.0 のようなバージョン制約を指定する</td></tr>
                <tr><td className={td}>Laravel 13の動作要件</td><td className={td}>PHP 8.3以上と、Ctype・cURL・DOM・Fileinfo・Filter・Hash・Mbstring・OpenSSL・PCRE・PDO・Session・Tokenizer・XMLの13のPHP拡張</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Laravel公式ドキュメント（13.x）「Installation」「Release Notes」「Deployment」を当サイトで要約・翻訳（2026年12月14日確認）。PHP拡張の数は「Deployment」の Server Requirements に列挙された項目を当サイトで数えたものです。
          </p>
        </section>

        <section id="lifecycle" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Laravelの仕組み：リクエストが処理される流れ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメント「Request Lifecycle」では、ブラウザからのリクエストがLaravelの中でどのように処理されるかを説明しています。当サイトで要点を順に整理すると、次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>
              <span className="font-medium text-slate-800">入口（public/index.php）</span>：Webサーバー（Apache・Nginx）の設定により、すべてのリクエストがこのファイルに送られます。Composerのオートローダーを読み込み、bootstrap/app.php からアプリケーションのインスタンスを取得します。
            </li>
            <li>
              <span className="font-medium text-slate-800">サービスコンテナの作成</span>：Laravelが最初に行う処理は、アプリケーション（サービスコンテナ）のインスタンスの作成です。
            </li>
            <li>
              <span className="font-medium text-slate-800">HTTPカーネル／コンソールカーネル</span>：リクエストの種類に応じてどちらかのカーネルに渡されます。HTTPカーネルは、エラー処理・ログ・実行環境の判定などの準備を行い、セッションの読み書き、メンテナンスモードの判定、CSRFトークンの検証などを担うミドルウェアにリクエストを通します。
            </li>
            <li>
              <span className="font-medium text-slate-800">サービスプロバイダー</span>：データベース、キュー、バリデーション、ルーティングなど各機能の初期設定を担います。すべてのプロバイダーの register メソッドを呼んだ後に boot メソッドを呼ぶ順序になっており、公式ドキュメントは起動処理の中で最も重要な要素と位置付けています。
            </li>
            <li>
              <span className="font-medium text-slate-800">ルーティング</span>：ルーターがリクエストをルートまたはコントローラーに振り分け、ルートごとのミドルウェア（ログインしているかの確認など）を実行します。
            </li>
            <li>
              <span className="font-medium text-slate-800">レスポンスの返却</span>：HTTPカーネルの handle メソッドは Request を受け取り Response を返します。公式ドキュメントは、カーネルを「HTTPリクエストを渡すとHTTPレスポンスを返す大きなブラックボックス」と表現しています。
            </li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            公式ドキュメント「Directory Structure」によると、新規作成したアプリケーションには app（アプリケーションの中心となるコード）、bootstrap、config、database、public、resources、routes、storage、tests、vendor の各ディレクトリが用意されます。app の下には Http・Models・Providers などのディレクトリがあり、ルート定義は routes、画面のテンプレートなどは resources に置く構成です。ただし同ページでは、Composerでオートロードできる限り、クラスをどこに置くかにはほとんど制約がないと説明されています。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">バージョンごとのサポート期限と対応PHP</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Laravelのリリースノートでは、すべてのリリースについてバグ修正を18か月、セキュリティ修正を2年間提供すると定めています。公式の表を、当サイトで2026年12月14日時点の状態を付けてまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>バージョン</th>
                  <th className={th}>対応PHP</th>
                  <th className={th}>リリース日</th>
                  <th className={th}>バグ修正の期限</th>
                  <th className={th}>セキュリティ修正の期限</th>
                  <th className={th}>2026年12月14日時点の状態（当サイト判定）</th>
                </tr>
              </thead>
              <tbody>
                {versions.map((r) => (
                  <tr key={r.v}>
                    <td className={td}>Laravel {r.v}</td>
                    <td className={td}>{r.php}</td>
                    <td className={td}>{r.release}</td>
                    <td className={td}>{r.bugfix}</td>
                    <td className={td}>{r.security}</td>
                    <td className={td}>{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Laravel公式ドキュメント（13.x）「Release Notes」の Support Policy（2026年12月14日確認）。Laravel 13のバグ修正の期限は公式の表で「Q3 2027」と四半期単位の記載です。状態の列と「残り72日」は、確認日と公式の期限から当サイトが算出しました。期限は変更される場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表のとおり、直近4回のメジャーリリースは2月〜3月に行われており、間隔は349日〜392日でした（当サイト計算）。リリースノートの「メジャーリリースは毎年（第1四半期ごろ）」という説明と一致しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            対応PHPについても注意が必要です。php.netの「Supported Versions」では、PHP 8.2のセキュリティサポートは2026年12月31日、PHP 8.3は2027年12月31日、PHP 8.4は2028年12月31日に終了します。Laravel 12はPHP 8.2から使えますが、PHP 8.2はLaravel 12より先にサポートが終わります。Laravel 13はPHP 8.3以上が必要で、2026年11月19日にリリースされたPHP 8.6にも対応しています。
          </p>
        </section>

        <section id="releases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">メジャーバージョン別のリリース数（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、PHPのパッケージ配布サイトPackagistに登録されたlaravel/frameworkのバージョン情報から、正式版（v12.77.0 のような「メジャー.マイナー.パッチ」形式）をメジャーバージョン別に数えました。GitHubのリポジトリのタグを数えた結果とも一致しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>バージョン</th>
                  <th className={th}>リリース数</th>
                  <th className={th}>最初のリリース</th>
                  <th className={th}>最新のリリース（2026年12月14日時点）</th>
                  <th className={th}>composer.json の PHP 要件（最新版）</th>
                </tr>
              </thead>
              <tbody>
                {releaseRows.map((r) => (
                  <tr key={r.v}>
                    <td className={td}>Laravel {r.v}</td>
                    <td className={td}>{r.count}件</td>
                    <td className={td}>{r.first}</td>
                    <td className={td}>{r.last}</td>
                    <td className={td}>{r.php}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月14日）。出典：Packagist（repo.packagist.org/p2/laravel/framework.json）の version・time・require.php の各項目、GitHub laravel/framework のタグ一覧。日付はUTCの公開日時を日付単位にしたものです。開発版（13.x-dev など）は含めていません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Laravel 12は2025年2月24日から2026年12月10日までの654日間に128件、Laravel 13は2026年3月17日から2026年12月8日までの266日間に56件のリリースがありました。平均すると、いずれもおよそ5日に1回のペースです（当サイト計算）。リリースノートに「マイナー・パッチリリースは毎週のこともある」とあるとおり、同じメジャーバージョンの中でも頻繁に更新されています。業務でLaravelを使う場合は、メジャーバージョンだけでなく、マイナー・パッチの更新をどの頻度で取り込むかも運用上の論点になります。
          </p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2026年に公表された脆弱性と修正版（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            GitHubのlaravel/frameworkリポジトリでは、脆弱性情報（Security Advisories）が公開されています。当サイトでは、2026年12月14日時点で公開されていた45件のうち、2026年に公表された39件について、どのメジャーバージョンに修正版が示されているかを数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>件数</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>2026年に公表された脆弱性情報</td><td className={td}>39件（critical 1件・high 3件・medium 30件・low 5件）</td></tr>
                <tr><td className={td}>うち2026年10月1日以降の公表</td><td className={td}>36件</td></tr>
                <tr><td className={td}>Laravel 13の修正版が示されたもの</td><td className={td}>37件</td></tr>
                <tr><td className={td}>Laravel 12の修正版が示されたもの</td><td className={td}>37件</td></tr>
                <tr><td className={td}>Laravel 11の修正版が示されたもの</td><td className={td}>1件</td></tr>
                <tr><td className={td}>Laravel 10の修正版が示されたもの</td><td className={td}>1件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月14日）。出典：GitHub REST API「repos/laravel/framework/security-advisories」の published_at・severity・patched_versions の各項目。1件の脆弱性情報に複数のバージョンの修正版が示されている場合は、それぞれのバージョンで1件と数えています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Laravel 11・10の修正版が示された1件は、2026年10月19日に公表された深刻度criticalの「Token-based API guard Auth Bypass」（GHSA-f9x3-7vq9-cph6）で、11.56.1と10.50.4が修正版とされています。それ以外の脆弱性の多くは、影響範囲が「12.xx.0未満」と記載され、修正版はLaravel 12と13にのみ示されています。サポート期限を過ぎたバージョンでは、公表された脆弱性の修正版が提供されない場合があることを示す結果です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、Packagistの記録では、サポート期限を過ぎたLaravel 9・10・11にも2026年11月24日付けのリリースがあります。当サイトでは、このリリースの内容を説明する公式のリリースノートを確認できていないため、理由は掲載していません。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用状況：Packagistのダウンロード数と開発者調査</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Laravelの利用者数を示す公的な統計は、当サイトでは確認できていません。ここでは、利用状況の目安として公開されている2つのデータを掲載します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>データ</th>
                  <th className={th}>値</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>laravel/framework の累計ダウンロード数</td><td className={td}>654,351,774回</td><td className={td}>Packagist（2026年12月14日確認）</td></tr>
                <tr><td className={td}>同 直近1か月のダウンロード数</td><td className={td}>32,163,110回</td><td className={td}>Packagist（2026年12月14日確認）</td></tr>
                <tr><td className={td}>過去1年に Laravel で開発した回答者の割合（全回答者）</td><td className={td}>8.9％（23,678人中2,106人）</td><td className={td}>Stack Overflow 2025 Developer Survey</td></tr>
                <tr><td className={td}>同（プロの開発者）</td><td className={td}>9.3％（19,460人中1,803人）</td><td className={td}>Stack Overflow 2025 Developer Survey</td></tr>
                <tr><td className={td}>参考：Symfony（PHPの別のフレームワーク）の同割合（全回答者）</td><td className={td}>4.0％（949人）</td><td className={td}>Stack Overflow 2025 Developer Survey</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Packagist「laravel/framework」の stats.json、Stack Overflow「2025 Developer Survey」Technology の「Web frameworks and technologies」（設問：過去1年に広範な開発作業を行ったWebフレームワーク・Web技術）。割合は同調査の値を小数第2位で四捨五入しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Stack Overflowの調査では、Laravelは全回答者の集計で掲載されたWebフレームワーク・Web技術の15番目に位置し、PHPのフレームワークとしてはSymfonyの約2.2倍の回答がありました（当サイト計算）。ただし、この調査は英語圏の回答者が中心で、日本国内の利用状況をそのまま表すものではありません。Packagistのダウンロード数も、CI（自動テスト）などによる機械的な取得を含むため、利用者数とは一致しません。いずれも目安としてご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票で「Laravelの実務経験」を求められた場合、どのバージョンで開発・保守しているかによって、入社後の業務内容が変わります。上の表のとおり、Laravel 11以前はセキュリティ修正の期限を過ぎており、Laravel 12も2027年2月24日に期限を迎えます。古いバージョンで動いているシステムでは、バージョンアップやPHPの更新そのものが主な業務になることもあります。応募先で使っているLaravelとPHPのバージョン、移行の予定は、面接で確認しておくと入社後の認識の違いを減らせます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            Laravelエンジニアの年収データや求人の探し方は<Link href="/skill/laravel/" className="text-blue-600 hover:underline">Laravelエンジニアの転職ガイド</Link>、PHPそのものの求人の傾向は<Link href="/skill/php/" className="text-blue-600 hover:underline">PHPエンジニアの転職ガイド</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Laravel公式ドキュメント「Release Notes」（13.x）：<a href="https://laravel.com/docs/13.x/releases" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x/releases</a></li>
            <li>Laravel公式ドキュメント「Installation」（13.x）：<a href="https://laravel.com/docs/13.x/installation" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x/installation</a></li>
            <li>Laravel公式ドキュメント「Request Lifecycle」（13.x）：<a href="https://laravel.com/docs/13.x/lifecycle" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x/lifecycle</a></li>
            <li>Laravel公式ドキュメント「Directory Structure」（13.x）：<a href="https://laravel.com/docs/13.x/structure" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x/structure</a></li>
            <li>Laravel公式ドキュメント「Deployment」（13.x）：<a href="https://laravel.com/docs/13.x/deployment" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x/deployment</a></li>
            <li>Packagist「laravel/framework」：<a href="https://packagist.org/packages/laravel/framework" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://packagist.org/packages/laravel/framework</a></li>
            <li>Packagist ダウンロード統計（JSON）：<a href="https://packagist.org/packages/laravel/framework/stats.json" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://packagist.org/packages/laravel/framework/stats.json</a></li>
            <li>Packagist バージョン情報（JSON）：<a href="https://repo.packagist.org/p2/laravel/framework.json" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://repo.packagist.org/p2/laravel/framework.json</a></li>
            <li>GitHub「laravel/framework」タグ一覧：<a href="https://github.com/laravel/framework/tags" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/laravel/framework/tags</a></li>
            <li>GitHub「laravel/framework」Security Advisories：<a href="https://github.com/laravel/framework/security/advisories" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/laravel/framework/security/advisories</a></li>
            <li>GitHub Security Advisory GHSA-f9x3-7vq9-cph6：<a href="https://github.com/laravel/framework/security/advisories/GHSA-f9x3-7vq9-cph6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/laravel/framework/security/advisories/GHSA-f9x3-7vq9-cph6</a></li>
            <li>php.net「Supported Versions」：<a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/supported-versions.php</a></li>
            <li>Stack Overflow「2025 Developer Survey」Technology：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Laravelエンジニアの転職ガイド", href: "/skill/laravel/" },
              { name: "PHPの基礎｜書き方とバージョンごとのサポート期限", href: "/knowledge/php-basics/" },
              { name: "PHPエンジニアの転職ガイド", href: "/skill/php/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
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
