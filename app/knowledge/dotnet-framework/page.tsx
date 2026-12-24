import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = ".NET Frameworkとは｜削除の可否・.NETとの違い・サポート期限の一覧【2026年】";
const DESCRIPTION =
  ".NET Frameworkとは、Windows用のアプリを開発し、動かすためのMicrosoftのソフトウェアです。削除してよいか、.NETとの違い、各バージョンのサポート期限と残り日数、Windows 11での3.5の入れ方を公式資料で整理しました。";
const URL = "/knowledge/dotnet-framework/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "role", label: ".NET Frameworkの役割と仕組み" },
  { id: "remove", label: "削除してよいか" },
  { id: "versions", label: "バージョンとサポート期限の一覧（当サイト集計）" },
  { id: "windows", label: "Windowsの版ごとの標準搭載と期限（当サイト集計）" },
  { id: "v35", label: ".NET Framework 3.5の入れ方とWindows 11での変更" },
  { id: "check", label: "入っているバージョンの確認方法" },
  { id: "difference", label: ".NETとの違い" },
  { id: "unavailable", label: ".NETでは使えない技術と代わりの手段" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

const versionRows = [
  { v: "4.8.1", ga: "2022年8月9日", clr: "4", os: "Windows 11 22H2以降、Windows Server 2025", end: "搭載するWindowsの期限に従う", left: "—" },
  { v: "4.8", ga: "2019年4月18日", clr: "4", os: "Windows 10 1903〜22H2、Windows 11 21H2、Windows Server 2022", end: "搭載するWindowsの期限に従う", left: "—" },
  { v: "4.7.2", ga: "2018年4月30日", clr: "4", os: "Windows 10 1803・1809、Windows Server 2019", end: "搭載するWindowsの期限に従う", left: "—" },
  { v: "4.7.1", ga: "2017年10月17日", clr: "4", os: "Windows 10 1709", end: "搭載するWindowsの期限に従う", left: "—" },
  { v: "4.7", ga: "2017年4月5日", clr: "4", os: "Windows 10 1703", end: "搭載するWindowsの期限に従う", left: "—" },
  { v: "4.6.2", ga: "2016年8月2日", clr: "4", os: "Windows 10 1607、Windows Server 2016", end: "2027年1月12日", left: "18日" },
  { v: "4.6.1", ga: "2015年11月30日", clr: "4", os: "Windows 10 1511", end: "2022年4月26日", left: "終了" },
  { v: "4.6", ga: "2015年7月20日", clr: "4", os: "Windows 10（最初の版）", end: "2022年4月26日", left: "終了" },
  { v: "4.5.2", ga: "2014年5月5日", clr: "4", os: "なし（追加で導入）", end: "2022年4月26日", left: "終了" },
  { v: "4.5.1", ga: "2013年10月17日", clr: "4", os: "Windows 8.1、Windows Server 2012 R2", end: "2016年1月12日", left: "終了" },
  { v: "4.5", ga: "2012年8月15日", clr: "4", os: "Windows 8、Windows Server 2012", end: "2016年1月12日", left: "終了" },
  { v: "4", ga: "2010年4月12日", clr: "4", os: "なし（追加で導入）", end: "2016年1月12日", left: "終了" },
  { v: "3.5 SP1", ga: "2008年11月18日", clr: "2.0", os: "Windows 7。Windows 8〜10は有効化が必要（下記の節を参照）", end: "2029年1月9日", left: "746日" },
];

const windowsRows = [
  { os: "Windows 11 26H2", fw: "4.8.1", end: "2028年10月10日／2029年10月9日", left: "655日／1,019日" },
  { os: "Windows 11 25H2", fw: "4.8.1", end: "2027年10月12日／2028年10月10日", left: "291日／655日" },
  { os: "Windows 11 24H2", fw: "4.8.1", end: "2026年10月13日／2027年10月12日", left: "終了／291日" },
  { os: "Windows 10 22H2", fw: "4.8", end: "2025年10月14日", left: "終了" },
  { os: "Windows 10 Enterprise LTSC 2021", fw: "4.8", end: "2027年1月12日", left: "18日" },
  { os: "Windows Server 2025", fw: "4.8.1", end: "2034年11月14日", left: "2,881日" },
  { os: "Windows Server 2022", fw: "4.8", end: "2031年10月14日", left: "1,754日" },
  { os: "Windows Server 2019", fw: "4.7.2", end: "2029年1月9日", left: "746日" },
  { os: "Windows Server 2016", fw: "4.6.2", end: "2027年1月12日", left: "18日" },
];

const releaseRows = [
  { v: "4.8.1", n: "533320" },
  { v: "4.8", n: "528040" },
  { v: "4.7.2", n: "461808" },
  { v: "4.7.1", n: "461308" },
  { v: "4.7", n: "460798" },
  { v: "4.6.2", n: "394802" },
];

const unavailableRows = [
  { t: "ASP.NET Web Forms", u: "Webページの作成", s: ".NET Frameworkのみ。ASP.NET Coreでは使用不可", a: "ASP.NET Coreの別の方式で作り直す" },
  { t: "WCFのサーバー側", u: "システム間の通信", s: "別のパッケージが必要", a: "CoreWCFのNuGetパッケージ" },
  { t: "Windows Workflow Foundation", u: "業務の流れの制御", s: "非対応", a: "CoreWF" },
  { t: "アプリケーション ドメイン（AppDomain）", u: "1つのプロセス内でのアプリの分離", s: "新しいドメインの作成は非対応。一部のAPIのみ動作", a: "別プロセス、コンテナー、AssemblyLoadContext" },
  { t: ".NET Remoting", u: "ドメインやプロセスをまたぐ通信", s: "非対応", a: "パイプなどのプロセス間通信、StreamJsonRpc、HTTP" },
  { t: "コード アクセス セキュリティ（CAS）", u: "コードごとの権限の制限", s: "非対応", a: "仮想化、コンテナー、ユーザー アカウントなどOSの機能" },
  { t: "System.EnterpriseServices（COM+）", u: "COM+の利用", s: "非対応", a: "確認した資料に代替の記載なし" },
  { t: "XSLTのスクリプト ブロック", u: "XML変換の中でのコード実行", s: "非対応", a: "確認した資料に代替の記載なし" },
];

const REG_PATH = String.raw`HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\NET Framework Setup\NDP\v4\Full`;
const PS_COMMAND = String.raw`Get-ItemPropertyValue -LiteralPath 'HKLM:SOFTWARE\Microsoft\NET Framework Setup\NDP\v4\Full' -Name Release`;

const sources = [
  { n: "Microsoft Learn .NET Frameworkの概要（日本語）", u: "https://learn.microsoft.com/ja-jp/dotnet/framework/get-started/overview" },
  { n: "Microsoft .NET Frameworkとは（What is .NET Framework?）", u: "https://dotnet.microsoft.com/en-us/learn/dotnet/what-is-dotnet-framework" },
  { n: "Microsoft Learn .NET Frameworkのバージョンと依存関係", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/versions-and-dependencies" },
  { n: "Microsoft .NET Framework サポート ポリシー", u: "https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-framework" },
  { n: "Microsoft Lifecycle .NET Framework", u: "https://learn.microsoft.com/en-us/lifecycle/products/microsoft-net-framework" },
  { n: "Microsoft Lifecycle FAQ .NET Framework", u: "https://learn.microsoft.com/en-us/lifecycle/faq/dotnet-framework" },
  { n: "Microsoft Learn WindowsとWindows Serverへの.NET Frameworkのインストール", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/on-windows-and-server" },
  { n: "Microsoft Learn .NET Frameworkのシステム要件", u: "https://learn.microsoft.com/en-us/dotnet/framework/get-started/system-requirements" },
  { n: "Microsoft Learn インストールとアンインストールがブロックされる場合の対処", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/troubleshoot-blocked-installations-and-uninstallations" },
  { n: "Microsoft Learn .NET Frameworkの修復", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/repair" },
  { n: "Microsoft Learn Windows 10とWindows Serverへの.NET Framework 3.5のインストール", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/dotnet-35-windows" },
  { n: "Microsoft Learn Windows 11への.NET Framework 3.5のインストール", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/dotnet-35-windows-11" },
  { n: "Microsoft Learn Windows 11の.NET Framework 3.5に関するFAQ", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/dotnet-35-windows-11-faq" },
  { n: "Microsoft Q&A 26H2での.NET Framework 3.5のインストール（利用者の投稿と回答）", u: "https://learn.microsoft.com/en-us/answers/questions/6034117/net-framework-3-5-standalone-installer-for-windows" },
  { n: "Microsoft Learn インストール済みバージョンの確認方法", u: "https://learn.microsoft.com/en-us/dotnet/framework/install/how-to-determine-which-versions-are-installed" },
  { n: "Microsoft Learn サーバー アプリでの.NETと.NET Frameworkの選び方", u: "https://learn.microsoft.com/en-us/dotnet/standard/choosing-core-framework-server" },
  { n: "Microsoft Learn .NETで使用できない.NET Frameworkの技術", u: "https://learn.microsoft.com/en-us/dotnet/core/porting/net-framework-tech-unavailable" },
  { n: "Microsoft Learn .NET Frameworkから.NETへの移植の概要", u: "https://learn.microsoft.com/en-us/dotnet/core/porting/framework-overview" },
  { n: "Microsoft Learn Windows 11のリリース情報", u: "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information" },
  { n: "Microsoft Lifecycle Windows 11 Home・Pro", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-11-home-and-pro" },
  { n: "Microsoft Lifecycle Windows 11 Enterprise・Education", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-11-enterprise-and-education" },
  { n: "Microsoft Lifecycle Windows 10 Home・Pro", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro" },
  { n: "Microsoft Lifecycle Windows 10 Enterprise LTSC 2021", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-10-enterprise-ltsc-2021" },
  { n: "Microsoft Lifecycle Windows Server 2016", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016" },
  { n: "Microsoft Lifecycle Windows Server 2019", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2019" },
  { n: "Microsoft Lifecycle Windows Server 2022", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2022" },
  { n: "Microsoft Lifecycle Windows Server 2025", u: "https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2025" },
];

const faqs = [
  {
    q: ".NET Frameworkは削除しても問題ありませんか？",
    a: "削除しないことをお勧めします。Microsoftは、使用中のアプリが特定のバージョンに依存している可能性があるため、原則としてどのバージョンもアンインストールしないよう案内しています。また、Windows 8以降では.NET FrameworkがOSの一部となっており、単独ではアンインストールできません。",
  },
  {
    q: ".NET Frameworkは有料ですか？",
    a: "無料です。Microsoftは、商用利用を含めて料金やライセンス費用はかからないと説明しています。",
  },
  {
    q: "4.8.1を入れれば、3.5用のアプリも動きますか？",
    a: "原則として動きません。4.8.1で動くのは4.x向けに作られたアプリです。3.5以前のバージョン向けのアプリを動かすには、3.5を別に導入します。3.5と4.xは同じパソコンに共存できます。",
  },
  {
    q: ".NET Frameworkのサポートはいつ終わりますか？",
    a: "バージョンによって異なります。4.6.2は2027年1月12日、3.5 SP1は2029年1月9日に終了します。4.7以降には個別の終了日がなく、搭載しているWindowsのサポート期限に従います。",
  },
  {
    q: ".NET Framework 4.8.1の次のバージョンはありますか？",
    a: "2026年12月25日時点で、Microsoftは4.8.1を最新バージョンと案内しています。新しい開発には、.NET Frameworkではなく.NETの利用を推奨しています。",
  },
];

export default function DotnetFrameworkPage() {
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
          { name: ".NET Frameworkとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">.NET Frameworkとは｜削除の可否・.NETとの違い・サポート期限</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】.NET Frameworkとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>.NET Framework（ドットネット フレームワーク）とは、Windows用のアプリを開発し、動かすためのMicrosoftのソフトウェアです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>削除の可否</strong>：削除は避けてください。依存するアプリが動かなくなる可能性があり、Windows 8以降では単独でのアンインストールもできません。</li>
              <li>・<strong>.NETとの違い</strong>：.NET FrameworkはWindows専用です。後継の.NETはWindows・Linux・macOSで動き、新しい開発ではこちらが推奨されています。</li>
              <li>・<strong>サポート期限</strong>：4.6.2は2027年1月12日、3.5 SP1は2029年1月9日までです。4.7以降は、搭載するWindowsの期限に従います。</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          このページでは、Microsoftの公式資料に分かれて掲載されているリリース日・標準搭載のWindows・サポート期限を1つの表にまとめ、2026年12月25日時点の残り日数を計算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          手順と動作に関する説明は公式資料にもとづくもので、当サイトがWindowsの実機で試した結果ではありません。
        </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "Microsoft Learn（.NET Framework・.NET・Windows）",
            "Microsoft Lifecycle",
            "残り日数の計算（当サイト）",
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

        <section id="role" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">.NET Frameworkの役割と仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            .NET Framework向けに作られたアプリは、パソコンに.NET Frameworkが入っていないと動きません。Microsoftは、車を走らせるエンジンにたとえて説明しています。多くの場合はWindowsに最初から入っているため、利用者が自分で導入する必要があるのは、アプリから求められたときです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">中心となる部品は次の2つです。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>共通言語ランタイム（CLR）</strong>：アプリを実行する部分です。メモリの管理や例外の処理なども受け持ちます。</li>
            <li><strong>クラス ライブラリ</strong>：ファイルの読み書き、データベースへの接続、画面の描画など、よく使う機能をまとめた部品集です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            開発にはC#、Visual Basic、F#などを使います。書いたコードはいったん共通の中間言語（CIL）に変換され、実行時にCLRがそのパソコン向けの機械語へ変換します。Windowsの画面を持つアプリ、Webサイト、Windowsサービスなどを開発できます。
          </p>
        </section>

        <section id="remove" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">削除してよいか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>使った覚えがない場合でも、削除しないことをお勧めします。</strong>Microsoftは、使用中のアプリが特定のバージョンに依存している可能性があるとして、原則としてどのバージョンもアンインストールしないよう案内しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>4.x</strong>：Windows 8以降ではOSの一部のため、単独ではアンインストールできません。</li>
            <li><strong>古い4.xの整理</strong>：不要です。4.xは新しい版が古い版を置き換える方式で、1台に1つしか存在しません。</li>
            <li><strong>3.5</strong>：4.xとは別に導入され、共存します。古い業務ソフトなどが使っている場合があるため、同じく残しておくことが無難です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            アプリが起動直後に終了する、新しい版を導入できないといった不具合がある場合は、削除ではなく、Microsoftが配布する「.NET Framework 修復ツール」を使う方法が案内されています。修復しても改善しない場合は、アプリの提供元への問い合わせが必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、名称が似ている「.NET」は別の製品です。.NET Frameworkについての上記の説明は、.NETのランタイムやSDKには当てはまりません。
          </p>
        </section>

        <section id="versions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">バージョンとサポート期限の一覧（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サポート期間中のバージョンは、4.8.1から4.6.2までの6つと3.5 SP1の、合わせて7つです。このうち4.6.2は、2026年12月25日の時点で残り18日です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${th} min-w-[90px]`}>バージョン</th>
                  <th className={`${th} min-w-[130px]`}>リリース日</th>
                  <th className={th}>CLR</th>
                  <th className={`${th} min-w-[230px]`}>標準搭載の主なWindows</th>
                  <th className={`${th} min-w-[150px]`}>サポート期限</th>
                  <th className={`${th} min-w-[80px]`}>残り日数</th>
                </tr>
              </thead>
              <tbody>
                {versionRows.map((r) => (
                  <tr key={r.v}>
                    <td className={`${td} font-medium`}>{r.v}</td>
                    <td className={td}>{r.ga}</td>
                    <td className={td}>{r.clr}</td>
                    <td className={td}>{r.os}</td>
                    <td className={td}>{r.end}</td>
                    <td className={td}>{r.left}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            出典：Microsoftの「サポート ポリシー」「バージョンと依存関係」をもとに当サイトで統合。残り日数は2026年12月25日から期限日までの日数を当サイトで計算。期限は米国太平洋時間です。リリース日はサポート ポリシーの記載によります。Lifecycleのページでは、4.7（2017年4月11日）や3.5 SP1（2007年11月19日）など、一部の開始日が異なります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">4.6.2の期限が影響する範囲</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows 11には4.8または4.8.1が入っているため、4.6.2の期限を理由とした作業は、通常は必要ありません。確認が必要なのは、4.6.2を標準搭載するWindows Server 2016などを使い続けている環境です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows Server 2016には4.8を導入できますが、OS自体の延長サポートも同じ2027年1月12日に終わります。.NET Frameworkだけを更新しても、OSの期限は延びません。OSの更新か、拡張セキュリティ更新プログラム（ESU）の利用を含めた検討が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            4.x向けに作られたアプリは、4.8.1でも動くとMicrosoftは説明しています。ただし、互換性に影響する変更も少数あるため、業務用のアプリは本番と別の環境で確認してから更新することが推奨されています。
          </p>
        </section>

        <section id="windows" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Windowsの版ごとの標準搭載と期限（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            4.7以降には個別の終了日がないため、実際の期限はWindowsの版で決まります。同じ4.8.1でも、搭載先によって期限が変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${th} min-w-[190px]`}>Windows</th>
                  <th className={`${th} min-w-[90px]`}>標準搭載</th>
                  <th className={`${th} min-w-[230px]`}>Windowsのサポート期限</th>
                  <th className={`${th} min-w-[130px]`}>残り日数</th>
                </tr>
              </thead>
              <tbody>
                {windowsRows.map((r) => (
                  <tr key={r.os}>
                    <td className={`${td} font-medium`}>{r.os}</td>
                    <td className={td}>{r.fw}</td>
                    <td className={td}>{r.end}</td>
                    <td className={td}>{r.left}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            出典：Microsoft Lifecycleの各ページ、Windows 11のリリース情報、.NET Frameworkのシステム要件をもとに当サイトで統合・計算（2026年12月25日時点）。Windows 11は「Home・Pro／Enterprise・Education」の順。Windows Serverは延長サポートの終了日です。ESUの期間は含みません。
          </p>
        </section>

        <section id="v35" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">.NET Framework 3.5の入れ方とWindows 11での変更</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「このアプリには.NET Framework 3.5が必要です」という趣旨の画面が出るのは、2.0〜3.5など古い版向けのアプリを起動したときです。4.xでは代用できないため、3.5を導入します。入れ方は、Windowsの版によって異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${th} min-w-[200px]`}>Windowsの版</th>
                  <th className={`${th} min-w-[200px]`}>3.5の扱い</th>
                  <th className={`${th} min-w-[220px]`}>入れ方</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Windows 10、Windows 11 25H2以前</td>
                  <td className={td}>Windowsのオプション機能</td>
                  <td className={td}>「Windowsの機能の有効化または無効化」で選択</td>
                </tr>
                <tr>
                  <td className={td}>Windows 11 26H1（ビルド28000）以降</td>
                  <td className={td}>Windowsの機能から除外</td>
                  <td className={td}>Microsoftが配布する単独のインストーラーを使用</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Learn「Windows 11への.NET Framework 3.5のインストール」「同FAQ」。</p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">Windowsの機能から有効にする手順</h3>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>スタートメニューで「Windowsの機能」を検索し、「Windowsの機能の有効化または無効化」を開きます。</li>
            <li>「.NET Framework 3.5（.NET 2.0および3.0を含む）」を選び、「OK」を押します。</li>
            <li>再起動を求められた場合は、パソコンを再起動します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            下の階層にあるWCF関連の2項目は、開発者やサーバー管理者が必要とする場合を除き、選ぶ必要はありません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">Windows 11 26H2を使用している場合の注意</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式資料の「26H1（ビルド28000）以降」という表現は、26H2では読み方に注意が必要です。26H2は26H1より後に公開されましたが、ビルド番号は26300で、28000より小さいためです。当サイトが確認した上記の公式資料には、26H2を名指しした説明が見つかりませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Q&amp;Aには、26H2で単独のインストーラーがビルド番号の条件を満たさず失敗したという利用者の投稿があります（2026年10月12日）。これに対しボランティアのモデレーターが、Windowsのオプション機能から導入できることを確認したと回答しています。Microsoftの公式見解ではありませんが、26H2ではまずオプション機能を確認する方法が考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            26H1以降では、Windowsを次の版へ更新した際に3.5の入れ直しが必要になるとの案内もあります。Microsoftは導入の前に、新しい.NET Frameworkや.NETに対応した更新版のアプリがないかを確認するよう勧めています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入っているバージョンの確認方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            4.5以降のバージョンは、レジストリの「Release」という値で判別できます。PowerShellで次のコマンドを実行すると、値が表示されます。値を読むだけで、設定は変わりません。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 mb-4 whitespace-pre-wrap break-all"><code>{PS_COMMAND}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4 break-words">
            レジストリ エディターで見る場合の場所は「<span className="break-all">{REG_PATH}</span>」です。表示された値以下で最も大きい数字の行が、入っているバージョンです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${th} min-w-[120px]`}>バージョン</th>
                  <th className={`${th} min-w-[160px]`}>Releaseの最小値</th>
                </tr>
              </thead>
              <tbody>
                {releaseRows.map((r) => (
                  <tr key={r.v}>
                    <td className={`${td} font-medium`}>{r.v}</td>
                    <td className={td}>{r.n}以上</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            出典：Microsoft Learn「インストール済みバージョンの確認方法」の最小値の表から、サポート中の4.xを抜粋。例えば528372は4.8、533509は4.8.1です。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">.NETとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            .NETは、以前「.NET Core」と呼ばれていた製品です。.NET Frameworkと共通する部品が多く、コードを共有できる場合もありますが、動く環境と更新の仕組みが異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${th} min-w-[130px]`}>項目</th>
                  <th className={`${th} min-w-[230px]`}>.NET Framework</th>
                  <th className={`${th} min-w-[230px]`}>.NET</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>動く環境</td><td className={td}>Windowsのみ</td><td className={td}>Windows・Linux・macOS</td></tr>
                <tr><td className={td}>最新の版</td><td className={td}>4.8.1（2022年8月）</td><td className={td}>.NET 11（2026年11月）</td></tr>
                <tr><td className={td}>提供方法</td><td className={td}>Windowsに含まれ、Windows Updateで更新</td><td className={td}>Windowsとは別に提供</td></tr>
                <tr><td className={td}>複数の版の共存</td><td className={td}>4.xは1台に1つ（3.5とは共存可）</td><td className={td}>同じ機器に複数の版を導入可</td></tr>
                <tr><td className={td}>ソースコード</td><td className={td}>公開。外部からの直接の変更は受け付けない</td><td className={td}>オープンソース。外部からの変更も受け付ける</td></tr>
                <tr><td className={td}>Microsoftの推奨</td><td className={td}>既存のアプリは移行しなくてもよい</td><td className={td}>新しい開発ではこちらを推奨</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoftの「.NET Frameworkとは」「サーバー アプリでの選び方」「.NET Frameworkの概要」をもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            .NET Frameworkがすぐになくなるわけではありません。Microsoftの日本語の概要ページには「.NET Framework は Windows に引き続き含まれ、削除される予定はありません。」と記載されています。一方、新しい機能の開発は.NET側で行われています。.NET各版のサポート期間は<Link href="/knowledge/csharp/" className="text-blue-600 hover:underline">C#の将来性の解説</Link>にまとめています。
          </p>
        </section>

        <section id="unavailable" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">.NETでは使えない技術と代わりの手段</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            .NET Frameworkのアプリが.NETへ移しにくい主な理由は、.NETに引き継がれていない技術があることです。公式資料に記載された代表的なものを整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${th} min-w-[190px]`}>技術</th>
                  <th className={`${th} min-w-[160px]`}>主な用途</th>
                  <th className={`${th} min-w-[200px]`}>.NETでの扱い</th>
                  <th className={`${th} min-w-[220px]`}>代わりの手段</th>
                </tr>
              </thead>
              <tbody>
                {unavailableRows.map((r) => (
                  <tr key={r.t}>
                    <td className={`${td} font-medium`}>{r.t}</td>
                    <td className={td}>{r.u}</td>
                    <td className={td}>{r.s}</td>
                    <td className={td}>{r.a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Learn「.NETで使用できない.NET Frameworkの技術」「サーバー アプリでの.NETと.NET Frameworkの選び方」。用途の説明と、Web Formsの代わりの手段は当サイトによる要約です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows FormsとWPFは.NETでも使えます。ただし、.NETに移してもWindows専用である点は変わりません。Microsoftは、ライブラリ・コンソール アプリ・デスクトップ アプリは通常わずかな変更で移せる一方、ASP.NETからASP.NET Coreへの移行にはより多くの作業が必要と説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            .NET Frameworkに関わる仕事は、既存システムの保守、4.8系への更新、.NETへの移行に大きく分けられます。Microsoftは既存のアプリの移行を必須とはしていないため、保守を続けるか移行するかは、使っている技術とWindowsの期限を見て判断することになります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票に「.NET」とだけ書かれている場合は、.NET Frameworkと現行の.NETのどちらを指すかを面接などで確認すると、業務内容の行き違いを防げます。確認する項目の例は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>対象のバージョンと、動かしているWindowsまたはWindows Serverの版</li>
            <li>Web Forms、WCF、Windows Formsなど、使っている技術</li>
            <li>.NETへの移行の予定と、担当する範囲</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書でも「.NETの開発」とまとめず、バージョンと技術の名前を分けて書くと、経験の内容が伝わりやすくなります。移行を担当した場合は、置き換えた技術と確認の方法も書けます。使用言語については<Link href="/knowledge/visual-basic/" className="text-blue-600 hover:underline">Visual Basicの解説</Link>、求人の探し方は<Link href="/skill/csharp/" className="text-blue-600 hover:underline">C#/.NETエンジニアの転職ガイド</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この節の確認項目と書き方は、公式資料の内容をもとにした当サイトの整理です。.NET Frameworkを条件とする求人の件数は集計していません。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            {sources.map((s) => (
              <li key={s.u}>
                {s.n}：<a href={s.u} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{s.u}</a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "C#の将来性", href: "/knowledge/csharp/" },
              { name: "Visual Basicとは", href: "/knowledge/visual-basic/" },
              { name: "C#/.NETエンジニアの転職ガイド", href: "/skill/csharp/" },
              { name: "運用保守とは", href: "/knowledge/operation-maintenance/" },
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
