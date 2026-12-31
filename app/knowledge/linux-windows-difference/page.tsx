import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "LinuxとWindowsの違いは？費用・サポート期限・ファイルの扱いを公式資料で比較【2027年】";
const DESCRIPTION =
  "LinuxとWindowsの違いを、提供のしかた、費用、サポート期限、必要な性能、ファイル名と改行の扱いに分けて公式資料で比較します。両方の環境でファイルをやり取りするときに起こる失敗の例と、WindowsでLinuxを使う方法も説明します。";
const URL = "/knowledge/linux-windows-difference/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "LinuxとWindowsの違い（比較表）" },
  { id: "support", label: "サポート期限の考え方の違い" },
  { id: "files", label: "ファイルのやり取りで起こる違い" },
  { id: "use", label: "どちらを選ぶか" },
  { id: "wsl", label: "WindowsでLinuxを使う方法（WSL）" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "LinuxはWindowsの代わりになりますか？",
    a: "Webの閲覧や文書の作成など、用途によっては代わりになります。ただし、Windows専用の業務ソフトや周辺機器が使えない場合があるため、移行する前に対応を確認する必要があります。",
  },
  {
    q: "Linuxは無料ですか？",
    a: "Ubuntuのように、無料で入手して使えるディストリビューションがあります。企業向けの有償サポートを契約する場合は、費用がかかります。",
  },
  {
    q: "LinuxのほうがWindowsより安全ですか？",
    a: "OSの名前だけでは判断できません。どちらも、サポート期限内の版を使い、更新を適用し、不要な機能や権限を減らすことが基本です。",
  },
  {
    q: "Windowsで作ったファイルはLinuxで開けますか？",
    a: "多くのファイルは開けます。ただし、ファイル名の大文字・小文字の違いや、改行の形式が原因で、プログラムが動かないことがあります。",
  },
];

export default function LinuxWindowsDifferencePage() {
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
          { name: "LinuxとWindowsの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">LinuxとWindowsの違いは？費用・サポート期限・ファイルの扱いを公式資料で比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】LinuxとWindowsの主な違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Windowsは、Microsoftが開発・販売するOSです。Linuxは、ソースコードが公開されたカーネル（OSの中核）で、さまざまな団体や企業が必要なソフトウェアを組み合わせ、「ディストリビューション」として配布しています。事務作業や一般のパソコンではWindows、サーバーや開発環境ではLinuxが候補になりやすく、両方を併用する方法もあります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Windows 11 Homeは19,360円（税込）で販売されています。Ubuntuなど、無料で入手できるLinuxもあります</li>
              <li>・ファイル名の大文字と小文字は、Linuxでは区別され、Windowsの標準の設定では区別されません</li>
              <li>・Windowsには、Linuxを動かすための機能「WSL」が用意されています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、Linuxの例として、個人でも使いやすいUbuntuを取り上げます。Linuxの構成やディストリビューションごとのサポート期限は<Link href="/knowledge/linux/" className="text-blue-600 hover:underline">Linuxとは</Link>、OSが担う役割は<Link href="/knowledge/os-functions/" className="text-blue-600 hover:underline">OSの機能</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "Microsoft公式（Windows 11の仕様・価格・ライフサイクル、ファイル名の規則、WSL）",
            "Canonical（Ubuntuのサポート期限・要件）、Linux kernel documentation、Linux man-pages",
            "ファイル名の確認と改行の実行例は、当サイトがmacOS 26で2027年1月1日に実行",
            "Stack Overflow Developer Survey 2025",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">LinuxとWindowsの違い（比較表）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Linux（Ubuntu 26.04 LTS）</th><th className="border border-slate-200 px-3 py-2 text-left">Windows 11 Home</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">提供元</td><td className="border border-slate-200 px-3 py-2">カーネルは開発者の共同体、UbuntuはCanonical社</td><td className="border border-slate-200 px-3 py-2">Microsoft社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソースコード</td><td className="border border-slate-200 px-3 py-2">公開（カーネルは<a href="https://docs.kernel.org/process/license-rules.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GPL-2.0</a>）</td><td className="border border-slate-200 px-3 py-2">製品としてライセンスを提供</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入手の費用</td><td className="border border-slate-200 px-3 py-2"><a href="https://ubuntu.com/download/desktop" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">無料でダウンロード</a>できます</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.microsoft.com/ja-jp/d/windows-11-home/dg7gmgf0krt0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">19,360円（税込）</a>。購入したパソコンに含まれる場合もあります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サポート期限</td><td className="border border-slate-200 px-3 py-2"><a href="https://ubuntu.com/about/release-cycle" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2031年5月</a>（標準のサポート）</td><td className="border border-slate-200 px-3 py-2"><a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-11-home-and-pro" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2028年10月</a>（バージョン26H2）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メモリの要件</td><td className="border border-slate-200 px-3 py-2"><a href="https://ubuntu.com/download/desktop" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">6GB</a></td><td className="border border-slate-200 px-3 py-2"><a href="https://www.microsoft.com/ja-jp/windows/windows-11-specifications" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">4GB</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保存領域の要件</td><td className="border border-slate-200 px-3 py-2">25GB</td><td className="border border-slate-200 px-3 py-2">64GB以上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ファイル名の大文字・小文字</td><td className="border border-slate-200 px-3 py-2"><a href="https://learn.microsoft.com/ja-jp/windows/wsl/case-sensitivity" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">区別します</a></td><td className="border border-slate-200 px-3 py-2">標準では区別しません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">フォルダーの区切り</td><td className="border border-slate-200 px-3 py-2"><a href="https://man7.org/linux/man-pages/man7/filename.7.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">/（スラッシュ）</a></td><td className="border border-slate-200 px-3 py-2"><a href="https://learn.microsoft.com/ja-jp/windows/win32/fileio/naming-a-file" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">\（円記号・バックスラッシュ）</a></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">価格・要件・期限は2027年1月1日に各公式ページで確認しました。価格はMicrosoft Storeの表示です。Windows 11には、このほかTPM 2.0などの要件があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            メモリの要件はUbuntuのほうが大きく、「Linuxは必ず軽い」とは限りません。古いパソコンで使う場合は、ディストリビューションごとに要件を確認する必要があります。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サポート期限の考え方の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows 11は、毎年の大きな更新（バージョン）ごとに期限が決まっています。Ubuntuは、2年ごとに出る長期サポート版（LTS）を選ぶと、同じ版を長く使えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">製品</th><th className="border border-slate-200 px-3 py-2 text-left">提供開始</th><th className="border border-slate-200 px-3 py-2 text-left">サポートの終了</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Windows 11 Home・Pro（25H2）</td><td className="border border-slate-200 px-3 py-2">2025年9月</td><td className="border border-slate-200 px-3 py-2">2027年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows 11 Home・Pro（26H2）</td><td className="border border-slate-200 px-3 py-2">2026年9月</td><td className="border border-slate-200 px-3 py-2">2028年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows Server 2025</td><td className="border border-slate-200 px-3 py-2">2024年11月</td><td className="border border-slate-200 px-3 py-2"><a href="https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2029年11月</a>（延長サポートは2034年11月）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ubuntu 26.04 LTS</td><td className="border border-slate-200 px-3 py-2">2026年4月</td><td className="border border-slate-200 px-3 py-2">2031年5月（Ubuntu Proの拡張分は2036年5月）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Microsoftのライフサイクル情報とUbuntuの公式ページをもとに、当サイトが年月で整理しました（確認日：2027年1月1日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windows 11では、新しいバージョンへ更新し続ければ、次の期限まで使えます。サーバー用途では、どちらも5年程度の標準サポートと、その後の延長の仕組みがあります。
          </p>
        </section>

        <section id="files" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ファイルのやり取りで起こる違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事で両方のOSを使うと、最初につまずきやすいのがファイルの扱いです。代表的な違いは、ファイル名と改行の2つです。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Windowsでは使えないファイル名があります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Linuxのファイル名で使えないのは、<a href="https://man7.org/linux/man-pages/man7/filename.7.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">区切りの「/」と、値が0のバイト</a>だけです。Windowsでは、<code className="bg-slate-100 px-1 rounded text-sm">&lt; &gt; : " / \ | ? *</code> の9文字と制御文字に加え、<a href="https://learn.microsoft.com/ja-jp/windows/win32/fileio/naming-a-file" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">CONやAUXなどの予約された名前</a>も避ける必要があります。次のPythonのコードは、Linuxで作ったファイル名の一覧から、Windowsで問題になる名前を探すものです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import re

BAD = re.compile(r'[<>:"/\\\\|?*\\x00-\\x1f]')
DEVICE = re.compile(r"(CON|PRN|AUX|NUL|COM[1-9¹²³]|LPT[1-9¹²³])(\\..*)?", re.I)

def problems(names):
    seen = {}
    for name in names:
        if BAD.search(name): yield name, "使えない文字"
        if DEVICE.fullmatch(name): yield name, "予約された名前"
        if name[-1] in " .": yield name, "末尾が空白かピリオド"
        if name.lower() in seen: yield name, f"{seen[name.lower()]} と区別されない"
        seen.setdefault(name.lower(), name)

files = ["README.md", "readme.md", "aux.c", "log_12:30.txt", "メモ.txt", "v1."]
for name, why in problems(files):
    print(f"{name}: {why}")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで実行した結果は、次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`readme.md: README.md と区別されない
aux.c: 予約された名前
log_12:30.txt: 使えない文字
v1.: 末尾が空白かピリオド`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            6つの名前のうち、4つが該当しました。日本語のファイル名「メモ.txt」は、この確認項目では問題ありません。時刻を含むログのファイル名は、コロンを使わない形にしておくと、どちらのOSでも扱えます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">改行の違いで、スクリプトが動かないことがあります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windowsでは改行を<a href="https://learn.microsoft.com/ja-jp/dotnet/api/system.environment.newline" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2つの制御文字（CRとLF）</a>で表し、Linuxでは1つ（LF）で表します。Windowsの形式で保存したシェルスクリプトを、LFを使うmacOSで実行したところ、次のエラーになりました。Linuxでも、表示は異なりますが同じ原因で失敗します。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`./crlf.sh: bad interpreter: /bin/bash^M: no such file or directory`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            末尾の「^M」が、余分な制御文字（CR）です。改行をLFに変換したファイルでは、最後まで正常に動きました。エディターの改行の設定を「LF」にしておくと、この失敗を防げます。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">どちらを選ぶか</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-left">候補</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">業務で指定されたWindows用のソフトを使う</td><td className="border border-slate-200 px-3 py-2">Windows</td><td className="border border-slate-200 px-3 py-2">ソフトの対応OSに合わせる必要があるためです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Webサーバーやクラウドの運用を学ぶ</td><td className="border border-slate-200 px-3 py-2">Linux</td><td className="border border-slate-200 px-3 py-2">求人や現場の環境に合わせて、コマンド操作を練習できるためです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windowsを使いながらLinuxも学ぶ</td><td className="border border-slate-200 px-3 py-2">Windows＋WSL</td><td className="border border-slate-200 px-3 py-2">パソコンを買い替えずに両方を試せるためです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">古いパソコンを活用する</td><td className="border border-slate-200 px-3 py-2">Linux（軽量な版）</td><td className="border border-slate-200 px-3 py-2">Windows 11の要件を満たさない機種でも、選択肢があるためです</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">選び方は当サイトの整理です。使いたいソフトの対応OSを、先に確認することをおすすめします。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年の開発者調査では、<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">仕事で使うOS</a>として、Windowsが49.5％、macOSが32.9％、Ubuntuが27.7％、WSLが16.8％でした。割合の合計は100％を超えており、複数のOSを使う開発者がいることがわかります。
          </p>
        </section>

        <section id="wsl" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">WindowsでLinuxを使う方法（WSL）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://learn.microsoft.com/ja-jp/windows/wsl/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">WSL（Windows Subsystem for Linux）</a>は、WindowsでLinuxの環境を動かす機能です。別のパソコンを用意したり、起動するOSを切り替えたりする必要がありません。管理者として開いたPowerShellで、次のコマンドを実行して再起動すると、<a href="https://learn.microsoft.com/ja-jp/windows/wsl/install" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">標準ではUbuntuが導入</a>されます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`wsl --install`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            Linuxのコマンドに慣れたい方は、まずWSLで試し、必要になってからLinux専用の環境を用意する順番が、費用と手間を抑えやすい方法です。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            インフラやサーバー側の開発では、Linuxのコマンド操作が前提になる仕事があります。一方、社内のパソコンや認証の管理では、Windowsの知識も必要です。応募先の求人票で、対象のOSを確認してください。関連する仕事は<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link>、Windowsの利用者管理は<Link href="/knowledge/active-directory/" className="text-blue-600 hover:underline">Active Directoryとは</Link>で説明しています。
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
            <li>Microsoft「大文字と小文字の区別」：<a href="https://learn.microsoft.com/ja-jp/windows/wsl/case-sensitivity" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/wsl/case-sensitivity</a></li>
            <li>Microsoft「ファイル、パス、名前空間の名前付け」：<a href="https://learn.microsoft.com/ja-jp/windows/win32/fileio/naming-a-file" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/win32/fileio/naming-a-file</a></li>
            <li>Microsoft「Windows 11 Home and Pro ライフサイクル」：<a href="https://learn.microsoft.com/ja-jp/lifecycle/products/windows-11-home-and-pro" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/lifecycle/products/windows-11-home-and-pro</a></li>
            <li>Microsoft「Windows Server 2025 ライフサイクル」：<a href="https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2025</a></li>
            <li>Microsoft「Windows 11の仕様」：<a href="https://www.microsoft.com/ja-jp/windows/windows-11-specifications" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.microsoft.com/ja-jp/windows/windows-11-specifications</a></li>
            <li>Microsoft Store「Windows 11 Home」：<a href="https://www.microsoft.com/ja-jp/d/windows-11-home/dg7gmgf0krt0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.microsoft.com/ja-jp/d/windows-11-home/dg7gmgf0krt0</a></li>
            <li>Microsoft「Environment.NewLine」：<a href="https://learn.microsoft.com/ja-jp/dotnet/api/system.environment.newline" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/api/system.environment.newline</a></li>
            <li>Microsoft「WSLとは」：<a href="https://learn.microsoft.com/ja-jp/windows/wsl/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/wsl/about</a></li>
            <li>Microsoft「WSLのインストール」：<a href="https://learn.microsoft.com/ja-jp/windows/wsl/install" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/wsl/install</a></li>
            <li>Ubuntu「Release cycle」：<a href="https://ubuntu.com/about/release-cycle" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ubuntu.com/about/release-cycle</a></li>
            <li>Ubuntu「Download Ubuntu Desktop」：<a href="https://ubuntu.com/download/desktop" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ubuntu.com/download/desktop</a></li>
            <li>Linux kernel「Linux kernel licensing rules」：<a href="https://docs.kernel.org/process/license-rules.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.kernel.org/process/license-rules.html</a></li>
            <li>Linux man-pages「filename(7)」：<a href="https://man7.org/linux/man-pages/man7/filename.7.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://man7.org/linux/man-pages/man7/filename.7.html</a></li>
            <li>Stack Overflow Developer Survey 2025：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Linuxとは", href: "/knowledge/linux/" },
              { name: "OSの機能", href: "/knowledge/os-functions/" },
              { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/" },
              { name: "Active Directoryとは", href: "/knowledge/active-directory/" },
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
