import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Linuxとは？カーネルとディストリビューションの違い、サポート期限の一覧と開発者の利用率【2026年】";
const DESCRIPTION =
  "Linuxは、OSの中核であるカーネルの名称です。UbuntuやDebianなどのディストリビューションとの違い、2026年12月時点の最新版とサポート期限、開発者の利用率、Windowsで試す方法を公式情報で整理します。";
const URL = "/knowledge/linux/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "カーネルとディストリビューションの違い" },
  { id: "kernel", label: "カーネルの最新版とサポート期限（2026年12月）" },
  { id: "distro", label: "主なディストリビューションとサポート期限" },
  { id: "usage", label: "開発者のLinux利用率" },
  { id: "compare", label: "WindowsやUNIXとの違い" },
  { id: "start", label: "Linuxを試す3つの方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Linuxとは簡単にいうと何ですか？",
    a: "OSの中核（カーネル）の名称です。日常的には、カーネルに必要なソフトウェアを組み合わせたUbuntuやDebianなどのOS一式も、まとめてLinuxと呼ばれます。",
  },
  {
    q: "Linuxは無料で使えますか？",
    a: "UbuntuやDebianなど、無料で使えるディストリビューションがあります。Red Hat Enterprise Linuxのように、サポートを含む契約で提供される製品もあります。",
  },
  {
    q: "LinuxとUbuntuの違いは何ですか？",
    a: "Linuxはカーネルの名称で、Ubuntuはそのカーネルを使ったディストリビューションの1つです。Ubuntuの長期サポート版（LTS）は、標準で5年間のセキュリティ保守が提供されます。",
  },
  {
    q: "WindowsのパソコンでLinuxを使えますか？",
    a: "使えます。Microsoftが提供するWindows Subsystem for Linux（WSL）を有効にすると、WindowsのままUbuntuなどを実行できます。",
  },
  {
    q: "Linuxのバージョンはどこで確認できますか？",
    a: "カーネルの番号は「uname -r」、ディストリビューションの名称と番号は、多くの場合「cat /etc/os-release」で確認できます。",
  },
];

export default function LinuxPage() {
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
          { name: "Linuxとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Linuxとは？カーネルとディストリビューションの違いとサポート期限を公式情報で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Linuxとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Linuxは、Linus Torvalds氏が一から書いたUNIX互換のOSの中核（カーネル）です。実際に使う際は、カーネルに必要なソフトウェアを組み合わせたUbuntu・Debian・Red Hat Enterprise Linuxなどの「ディストリビューション」を導入します。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・2026年12月22日時点の安定版カーネルは7.3.10、開発元が保守する長期サポート版は6.18・6.12・6.6・6.1の4系列です</li>
              <li>・長期サポート版だった5.15系と5.10系は、kernel.orgの配布情報で「サポート終了」の扱いになっています</li>
              <li>・Stack Overflowの2025年調査では、開発者の27.7％が仕事でUbuntuを使っています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            Linuxは、サーバーやクラウド、組み込み機器の開発で使われるOSです。本記事では、言葉の意味に加えて、導入時に確認が必要なサポート期限を公式サイトで調べ、一覧にまとめました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Linuxのスキルを生かした転職や資格は<Link href="/skill/linux/" className="text-blue-600 hover:underline">Linuxスキルで転職するガイド</Link>、UNIXからの歴史は<Link href="/knowledge/unix-history/" className="text-blue-600 hover:underline">UNIXの歴史</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "kernel.org（カーネルの配布情報・サポート期限）",
            "Ubuntu・Debian・Red Hat 各公式のサポート期限",
            "Microsoft Learn（WSL）",
            "Stack Overflow 2025 Developer Survey",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">カーネルとディストリビューションの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            kernel.orgは、Linuxを「Linus Torvalds氏がインターネット上の開発者の協力を得て、一から書いたUNIXのクローン」と説明しています。同じページでは、カーネルは「動作するLinuxシステムの1つの部品にすぎない」とし、初めて使う方にはディストリビューションの利用を案内しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">カーネル</td><td className="border border-slate-200 px-3 py-2">CPU・メモリ・ファイル・通信などを管理するOSの中核</td><td className="border border-slate-200 px-3 py-2">Linux 7.3.10</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ディストリビューション</td><td className="border border-slate-200 px-3 py-2">カーネルに、コマンドやパッケージ管理などのソフトウェアを組み合わせた、すぐに使えるOS一式</td><td className="border border-slate-200 px-3 py-2">Ubuntu、Debian、Red Hat Enterprise Linux</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">シェル</td><td className="border border-slate-200 px-3 py-2">入力したコマンドを解釈して実行するプログラム</td><td className="border border-slate-200 px-3 py-2">bash、zsh</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">パッケージ管理</td><td className="border border-slate-200 px-3 py-2">ソフトウェアの導入・更新・削除をまとめて行う仕組み</td><td className="border border-slate-200 px-3 py-2">apt（Ubuntu・Debian）、dnf（Red Hat系）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">カーネルとディストリビューションの説明はkernel.orgの記載をもとに当サイトが要約しました。シェルとパッケージ管理は一般的な用語の説明です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「Linuxのバージョン」には、カーネルの番号と、ディストリビューションの番号の2種類があります。障害の調査や求人票の確認では、どちらを指しているかを分けて読む必要があります。
          </p>
        </section>

        <section id="kernel" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">カーネルの最新版とサポート期限（2026年12月）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            kernel.orgが公開している配布情報を、2026年12月22日に確認した結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">系列</th><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">最新の番号</th><th className="border border-slate-200 px-3 py-2 text-left">サポート終了の予定</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">7.4</td><td className="border border-slate-200 px-3 py-2">メインライン（開発の本流）</td><td className="border border-slate-200 px-3 py-2">7.4（2026年12月20日）</td><td className="border border-slate-200 px-3 py-2">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7.3</td><td className="border border-slate-200 px-3 py-2">安定版</td><td className="border border-slate-200 px-3 py-2">7.3.10（2026年12月19日）</td><td className="border border-slate-200 px-3 py-2">記載なし</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">6.18</td><td className="border border-slate-200 px-3 py-2">長期サポート</td><td className="border border-slate-200 px-3 py-2">6.18.70</td><td className="border border-slate-200 px-3 py-2">2028年12月</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">6.12</td><td className="border border-slate-200 px-3 py-2">長期サポート</td><td className="border border-slate-200 px-3 py-2">6.12.123</td><td className="border border-slate-200 px-3 py-2">2028年12月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6.6</td><td className="border border-slate-200 px-3 py-2">長期サポート</td><td className="border border-slate-200 px-3 py-2">6.6.166</td><td className="border border-slate-200 px-3 py-2">2027年12月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6.1</td><td className="border border-slate-200 px-3 py-2">長期サポート</td><td className="border border-slate-200 px-3 py-2">6.1.196</td><td className="border border-slate-200 px-3 py-2">2027年12月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5.15</td><td className="border border-slate-200 px-3 py-2">長期サポート（終了）</td><td className="border border-slate-200 px-3 py-2">5.15.227（2026年12月1日）</td><td className="border border-slate-200 px-3 py-2">終了</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5.10</td><td className="border border-slate-200 px-3 py-2">長期サポート（終了）</td><td className="border border-slate-200 px-3 py-2">5.10.276（2026年12月1日）</td><td className="border border-slate-200 px-3 py-2">終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：kernel.org「Active kernel releases」「releases.json」。終了の予定は変更されることがあると公式に説明されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            新しいメインラインは9〜10週ごとに公開されます。番号の先頭が大きく変わっても、機能の大きな区切りを示すものではなく、小数点以下の番号が大きくなったために繰り上げていると公式に説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            5.15系・5.10系の終了は、kernel.orgでの保守の話です。ディストリビューションが独自に保守するカーネルは、下の表の期限に従います。現在使っているカーネルの番号は、端末で「uname -r」を実行すると確認できます。
          </p>
        </section>

        <section id="distro" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なディストリビューションとサポート期限</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ディストリビューション</th><th className="border border-slate-200 px-3 py-2 text-left">公開</th><th className="border border-slate-200 px-3 py-2 text-left">標準のサポート期限</th><th className="border border-slate-200 px-3 py-2 text-left">延長の選択肢</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Ubuntu 26.04 LTS</td><td className="border border-slate-200 px-3 py-2">2026年4月</td><td className="border border-slate-200 px-3 py-2">2031年5月</td><td className="border border-slate-200 px-3 py-2">Ubuntu Proで2036年5月まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ubuntu 24.04 LTS</td><td className="border border-slate-200 px-3 py-2">2024年4月</td><td className="border border-slate-200 px-3 py-2">2029年5月</td><td className="border border-slate-200 px-3 py-2">Ubuntu Proで2034年5月まで</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Ubuntu 22.04 LTS</td><td className="border border-slate-200 px-3 py-2">2022年4月</td><td className="border border-slate-200 px-3 py-2">2027年5月</td><td className="border border-slate-200 px-3 py-2">Ubuntu Proで2032年5月まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ubuntu 26.10</td><td className="border border-slate-200 px-3 py-2">2026年10月</td><td className="border border-slate-200 px-3 py-2">2027年7月</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Debian 13（trixie）</td><td className="border border-slate-200 px-3 py-2">2025年8月9日</td><td className="border border-slate-200 px-3 py-2">公開から3年</td><td className="border border-slate-200 px-3 py-2">続く2年間の長期サポート（LTS）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Red Hat Enterprise Linux 8・9・10</td><td className="border border-slate-200 px-3 py-2">版ごとに異なる</td><td className="border border-slate-200 px-3 py-2">公開から10年</td><td className="border border-slate-200 px-3 py-2">有償の延長サポート（ELCPなど）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Ubuntu・Debian・Red Hatの各公式ページ（2026年12月22日確認）。Debian 13の最新の更新版は13.8（2026年11月21日）です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Ubuntu 22.04 LTSの標準サポートは2027年5月までで、確認日から約5か月です。サーバーで利用している場合は、24.04 LTS以降への移行か、Ubuntu Proの利用を検討する時期に入っています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">用途別の選び方の目安</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>学習・個人の開発</strong>：情報が多く、標準サポートが5年あるUbuntuのLTS版が候補になります</li>
            <li><strong>サポート契約が必要な業務システム</strong>：保守の窓口があるRed Hat Enterprise Linuxなどの商用製品が候補になります</li>
            <li><strong>勤務先・応募先に合わせる</strong>：現場で使われている系統（aptを使うDebian系か、dnfを使うRed Hat系か）に合わせると、操作の違いに戸惑いにくくなります</li>
          </ul>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発者のLinux利用率</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年調査で、仕事と私用で使うOS（複数回答）の割合は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">OS</th><th className="border border-slate-200 px-3 py-2 text-right">仕事で使用</th><th className="border border-slate-200 px-3 py-2 text-right">私用で使用</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Windows</td><td className="border border-slate-200 px-3 py-2 text-right">49.5％</td><td className="border border-slate-200 px-3 py-2 text-right">56.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">macOS</td><td className="border border-slate-200 px-3 py-2 text-right">32.9％</td><td className="border border-slate-200 px-3 py-2 text-right">32.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Ubuntu</td><td className="border border-slate-200 px-3 py-2 text-right">27.7％</td><td className="border border-slate-200 px-3 py-2 text-right">27.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Windows Subsystem for Linux（WSL）</td><td className="border border-slate-200 px-3 py-2 text-right">16.8％</td><td className="border border-slate-200 px-3 py-2 text-right">15.9％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Linux（WSL以外）</td><td className="border border-slate-200 px-3 py-2 text-right">16.7％</td><td className="border border-slate-200 px-3 py-2 text-right">17.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Debian</td><td className="border border-slate-200 px-3 py-2 text-right">10.4％</td><td className="border border-slate-200 px-3 py-2 text-right">11.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Red Hat</td><td className="border border-slate-200 px-3 py-2 text-right">5.7％</td><td className="border border-slate-200 px-3 py-2 text-right">1.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Fedora</td><td className="border border-slate-200 px-3 py-2 text-right">3.7％</td><td className="border border-slate-200 px-3 py-2 text-right">5.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Stack Overflow「2025 Developer Survey」（世界の開発者が対象）。複数回答のため、Linux系の割合を合計した値は利用者の割合を示しません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Red Hatは、私用の1.8％に対して仕事では5.7％と、業務での利用に偏っています。また、開発者の16.8％が仕事でWSLを使っており、Windowsのパソコンを使う職場でもLinuxの操作が求められる場面があることが分かります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">WindowsやUNIXとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Linux</th><th className="border border-slate-200 px-3 py-2 text-left">Windows</th><th className="border border-slate-200 px-3 py-2 text-left">UNIX（認証製品）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">提供元</td><td className="border border-slate-200 px-3 py-2">kernel.orgの開発者と、各ディストリビューション</td><td className="border border-slate-200 px-3 py-2">Microsoft</td><td className="border border-slate-200 px-3 py-2">認証を受けた各社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソースコード</td><td className="border border-slate-200 px-3 py-2">カーネルは公開（オープンソース）</td><td className="border border-slate-200 px-3 py-2">原則として非公開</td><td className="border border-slate-200 px-3 py-2">製品により異なります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">費用</td><td className="border border-slate-200 px-3 py-2">無料で使えるものと、有償サポート付きの製品があります</td><td className="border border-slate-200 px-3 py-2">ライセンスが必要です</td><td className="border border-slate-200 px-3 py-2">製品により異なります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">選べる種類</td><td className="border border-slate-200 px-3 py-2">多数のディストリビューション</td><td className="border border-slate-200 px-3 py-2">エディションごと</td><td className="border border-slate-200 px-3 py-2">会社ごとの製品</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。オープンソースの定義は<Link href="/knowledge/oss/" className="text-blue-600 hover:underline">OSSとは</Link>、UNIX認証の状況は<Link href="/knowledge/unix-history/" className="text-blue-600 hover:underline">UNIXの歴史</Link>をご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Linuxは、UNIXの標準（POSIXなど）への準拠を目指していますが、UNIXのソースコードを受け継いだものではありません。
          </p>
        </section>

        <section id="start" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Linuxを試す3つの方法</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>WSL（Windows）</strong>：Windowsの機能で、別の仮想マシンやデュアルブートを用意せずにLinux環境を実行できます。UbuntuやDebianなどを選んで導入できます</li>
            <li><strong>コンテナ</strong>：Dockerを使うと、Linuxの環境を短時間で用意し、不要になれば削除できます。仕組みは<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerとは</Link>でご説明しています</li>
            <li><strong>クラウドの仮想サーバー</strong>：実務に近い環境で練習できます。停止し忘れると料金が発生するため、無料枠の条件と停止の方法を先に確認します</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            最初に覚える操作は、ファイルの移動と表示（cd・ls・cat）、権限の確認（ls -l・chmod）、動いているプログラムの確認（ps）、記録の確認（grep・tail）です。インフラの仕事で使う場面は<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link>、資格は<Link href="/cert/linuc/" className="text-blue-600 hover:underline">LinuC</Link>の記事でご確認いただけます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月22日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>kernel.org「What is Linux?」：<a href="https://www.kernel.org/linux.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kernel.org/linux.html</a></li>
            <li>kernel.org「Active kernel releases」：<a href="https://www.kernel.org/category/releases.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kernel.org/category/releases.html</a></li>
            <li>kernel.org「releases.json」：<a href="https://www.kernel.org/releases.json" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kernel.org/releases.json</a></li>
            <li>Ubuntu「Ubuntu release cycle」：<a href="https://ubuntu.com/about/release-cycle" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ubuntu.com/about/release-cycle</a></li>
            <li>Debian「Debian Releases」：<a href="https://www.debian.org/releases/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.debian.org/releases/</a></li>
            <li>Red Hat「Red Hat Enterprise Linux Life Cycle」：<a href="https://access.redhat.com/support/policy/updates/errata" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://access.redhat.com/support/policy/updates/errata</a></li>
            <li>Microsoft Learn「Windows Subsystem for Linux とは」：<a href="https://learn.microsoft.com/ja-jp/windows/wsl/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/wsl/about</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Linuxスキルで転職するガイド", href: "/skill/linux/" },
              { name: "UNIXの歴史", href: "/knowledge/unix-history/" },
              { name: "Dockerとは", href: "/knowledge/docker/" },
              { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/" },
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
