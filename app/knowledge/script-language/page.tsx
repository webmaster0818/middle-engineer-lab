import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "スクリプト言語とは？コンパイル型との違いと種類を、5つの言語の実行結果で比較【2027年】";
const DESCRIPTION =
  "スクリプト言語とは何かを、JavaScriptの公式仕様の定義をもとに解説します。Python・Ruby・Perl・JavaScriptとC言語で同じ計算を実行した時間の比較、誤りが見つかる時期の違い、主な種類と使い分けも掲載しています。";
const URL = "/knowledge/script-language/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "def", label: "スクリプト言語の定義" },
  { id: "compare", label: "コンパイル型の言語との違い" },
  { id: "bench", label: "同じ計算を5つの言語で実行した結果" },
  { id: "error", label: "誤りが見つかる時期の違い" },
  { id: "types", label: "主なスクリプト言語の種類と使い分け" },
  { id: "example", label: "仕事での使用例：ファイルの種類を数える" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Pythonはスクリプト言語ですか？",
    a: "スクリプト言語の1つとして扱われています。ただし、用途は短い自動化に限られず、Webアプリやデータ分析、AIの開発にも使われる汎用のプログラミング言語です。",
  },
  {
    q: "Javaはスクリプト言語ですか？",
    a: "一般には、スクリプト言語に分類されません。通常は、ソースコードを中間の形式に変換してから実行します。名前の似たJavaScriptとは別の言語です。",
  },
  {
    q: "スクリプト言語とプログラミング言語の違いは何ですか？",
    a: "スクリプト言語は、プログラミング言語の一種です。手軽に実行でき、既存のソフトウェアの操作や自動化に使いやすい言語を指すときに使われます。",
  },
  {
    q: "HTMLはスクリプト言語ですか？",
    a: "HTMLは、文書の構造を表すマークアップ言語です。計算や条件による処理を書く言語ではないため、スクリプト言語には含めないのが一般的です。",
  },
];

export default function ScriptLanguagePage() {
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
          { name: "スクリプト言語とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">スクリプト言語とは？コンパイル型との違いと種類を、5つの言語の実行結果で比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】スクリプト言語とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>スクリプト言語とは、書いたプログラムを手軽に実行でき、作業の自動化や、既存のソフトウェアの操作に使いやすいプログラミング言語の総称です。Python、JavaScript、Ruby、PHP、Perl、シェルスクリプトなどが代表例です。厳密な分類ではなく、現在は大規模な開発に使われる言語も含まれます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・書いたファイルをそのまま実行でき、事前に実行用のファイルを作る操作が要りません</li>
              <li>・同じ計算の時間は、C言語が約0.01秒、JavaScriptが約0.05秒、Python・Ruby・Perlは0.2〜0.3秒でした</li>
              <li>・入力の誤りなどは、その行を実行するまで見つからない場合があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            計算と実行は、当サイトがApple M4のMacで行いました。個別の言語については<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>、<Link href="/knowledge/perl/" className="text-blue-600 hover:underline">Perlとは</Link>、<Link href="/knowledge/c-language/" className="text-blue-600 hover:underline">C言語とは</Link>でも説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "ECMAScriptの仕様、Pythonの公式用語集・FAQ、POSIX、Perlの公式資料",
            "実行時間と誤りの確認は、当サイトがApple M4・macOS 26で2027年1月1日に実行",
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

        <section id="def" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">スクリプト言語の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JavaScriptの標準仕様であるECMAScriptは、<a href="https://tc39.es/ecma262/multipage/overview.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">スクリプト言語</a>を「既存のシステムの機能を操作し、調整し、自動化するために使うプログラミング言語」という趣旨で説明しています。たとえば、ブラウザという既存のソフトウェアを操作するのがJavaScript、OSのコマンドを組み合わせるのがシェルスクリプトです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ仕様は、ECMAScriptについて「当初はスクリプト言語として設計されたが、汎用のプログラミング言語として広く使われるようになった」とも述べています。Pythonの公式資料にも、<a href="https://docs.python.org/ja/3/faq/general.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">OSの機能を呼び出せるスクリプト言語が必要だと考えたこと</a>が開発のきっかけとして紹介されています。スクリプト言語は、言語の能力の上限ではなく、始まりや使い方を表す言葉と考えると理解しやすくなります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">コンパイル型の言語との違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">スクリプト言語（Pythonなど）</th><th className="border border-slate-200 px-3 py-2 text-left">コンパイル型の言語（Cなど）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">実行の手順</td><td className="border border-slate-200 px-3 py-2">ファイルを指定して、そのまま実行します</td><td className="border border-slate-200 px-3 py-2">実行用のファイルに変換してから実行します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実行に必要なもの</td><td className="border border-slate-200 px-3 py-2">言語の実行環境が必要です</td><td className="border border-slate-200 px-3 py-2">変換後のファイルは、対応するOSとCPUで動きます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計算の速さ</td><td className="border border-slate-200 px-3 py-2">時間がかかる傾向があります</td><td className="border border-slate-200 px-3 py-2">速い傾向があります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">誤りが見つかる時期</td><td className="border border-slate-200 px-3 py-2">実行したときに見つかるものが多くなります</td><td className="border border-slate-200 px-3 py-2">変換するときに見つかるものがあります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">向いている用途</td><td className="border border-slate-200 px-3 py-2">自動化、データの処理、Webアプリ</td><td className="border border-slate-200 px-3 py-2">OS、組み込み機器、速さが重要な処理</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">一般的な傾向を当サイトが整理しました。同じ言語でも、実行環境によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つの境界は明確ではありません。Pythonの公式用語集は、Pythonを「インタプリタ型の言語」としたうえで、<a href="https://docs.python.org/3/glossary.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">内部で中間の形式（バイトコード）に変換するため、区別はあいまいになり得る</a>と説明しています。JavaScriptのように、実行しながら機械語に変換して速くする環境もあります。
          </p>
        </section>

        <section id="bench" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ計算を5つの言語で実行した結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2から199,999までの整数から素数を数えるプログラムを、同じ手順で5つの言語に書き、実行時間を測りました。答えは、すべて17,984個で一致しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">言語（版）</th><th className="border border-slate-200 px-2 py-2 text-right">実行時間</th><th className="border border-slate-200 px-2 py-2 text-left">Cを1とした場合</th><th className="border border-slate-200 px-2 py-2 text-left">事前の変換</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">C（Apple clang 17）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.012秒</td><td className="border border-slate-200 px-2 py-2">1</td><td className="border border-slate-200 px-2 py-2">必要（約0.04秒）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">JavaScript（Node.js 25.8.0）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.050秒</td><td className="border border-slate-200 px-2 py-2">約4倍</td><td className="border border-slate-200 px-2 py-2">不要</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Ruby（2.6.10）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.215秒</td><td className="border border-slate-200 px-2 py-2">約17倍</td><td className="border border-slate-200 px-2 py-2">不要</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Python（3.9.6）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.250秒</td><td className="border border-slate-200 px-2 py-2">約20倍</td><td className="border border-slate-200 px-2 py-2">不要</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Perl（5.34.1）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.278秒</td><td className="border border-slate-200 px-2 py-2">約22倍</td><td className="border border-slate-200 px-2 py-2">不要</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">5回の中央の値で、起動にかかる時間を含みます。2回測定し、同じ傾向でした。Ruby・Python・PerlはmacOSに付属または開発ツールに含まれる版で、最新版では結果が変わる可能性があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            スクリプト言語の中でも、JavaScriptとほかの3つでは約4〜6倍の差がありました。「スクリプト言語だから遅い」と一括りにはできません。また、0.2秒の差が問題にならない作業も多く、書きやすさと保守のしやすさを優先したほうがよい場合があります。Pythonのソースコードは次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`def main():
    count = 0
    for n in range(2, 200000):
        d = 2
        prime = 1
        while d * d <= n:
            if n % d == 0:
                prime = 0
                break
            d += 1
        count += prime
    print(count)

main()`}</code></pre>
        </section>

        <section id="error" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">誤りが見つかる時期の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            変数の名前「total」を「totl」と書き間違えたプログラムを、CとPythonで用意しました。どちらも、最初に「開始」と表示する処理があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Cの場合</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`e.c:5:20: error: use of undeclared identifier 'totl'; did you mean 'total'?`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            変換の段階で止まり、実行用のファイルは作られませんでした。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Pythonの場合</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`開始
Traceback (most recent call last):
  File "e.py", line 3, in <module>
    print(totl)
NameError: name 'totl' is not defined`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            「開始」が表示された後、間違いのある行で止まりました。途中までの処理は実行されているため、ファイルの削除やデータの更新をするプログラムでは注意が必要です。事前にテストを行い、エディターや検査ツールの警告を確認すると、実行前に見つけやすくなります。テストの考え方は<Link href="/knowledge/unit-vs-integration-test/" className="text-blue-600 hover:underline">単体テストと結合テストの違い</Link>をご覧ください。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なスクリプト言語の種類と使い分け</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">主な用途</th><th className="border border-slate-200 px-3 py-2 text-right">使った開発者の割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">Webページ、サーバー、アプリ</td><td className="border border-slate-200 px-3 py-2 text-right">66.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">データの処理、AI、自動化</td><td className="border border-slate-200 px-3 py-2 text-right">57.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">シェルスクリプト（Bashなど）</td><td className="border border-slate-200 px-3 py-2">OSの操作、サーバーの運用</td><td className="border border-slate-200 px-3 py-2 text-right">48.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PowerShell</td><td className="border border-slate-200 px-3 py-2">Windowsなどの管理</td><td className="border border-slate-200 px-3 py-2 text-right">23.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP</td><td className="border border-slate-200 px-3 py-2">Webサイト、Webアプリ</td><td className="border border-slate-200 px-3 py-2 text-right">18.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Lua</td><td className="border border-slate-200 px-3 py-2">ゲームやソフトウェアへの組み込み</td><td className="border border-slate-200 px-3 py-2 text-right">9.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby</td><td className="border border-slate-200 px-3 py-2">Webアプリ</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Perl</td><td className="border border-slate-200 px-3 py-2">文字列の処理、システムの管理</td><td className="border border-slate-200 px-3 py-2 text-right">3.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">割合は<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Stack Overflow Developer Survey 2025</a>で、過去1年に開発で使ったと答えた人の割合です（複数回答）。用途は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            シェルスクリプトの文法は、OSの標準規格である<a href="https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">POSIX</a>で定められています。Perlは、公式資料で<a href="https://perldoc.perl.org/perlintro" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">もともと文字列の操作のために開発された</a>と説明されています。最初に学ぶ場合は、Webの画面を作りたい方はJavaScript、データの処理や自動化をしたい方はPythonが候補になります。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕事での使用例：ファイルの種類を数える</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            スクリプト言語の手軽さがわかる例として、フォルダー内のファイルを拡張子ごとに数えるPythonのプログラムを用意しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import os, collections

kinds = collections.Counter()
for name in os.listdir("."):
    base, ext = os.path.splitext(name)
    kinds[ext or "拡張子なし"] += 1
for ext, n in kinds.most_common():
    print(ext, n)`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            ファイルが6個あるフォルダーで実行した結果は、次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`.txt 3
.csv 2
拡張子なし 1`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            手作業では時間がかかる確認も、10行に満たないコードで繰り返し実行できます。まず、ファイルの内容を変更しない「数える」「一覧にする」処理から始めると、失敗したときの影響を抑えられます。Officeの自動化については<Link href="/knowledge/vba-macro-difference/" className="text-blue-600 hover:underline">VBAとマクロの違い</Link>で説明しています。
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
            <li>Ecma TC39「ECMAScript Language Specification」概要：<a href="https://tc39.es/ecma262/multipage/overview.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://tc39.es/ecma262/multipage/overview.html</a></li>
            <li>Python「Glossary」：<a href="https://docs.python.org/3/glossary.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/3/glossary.html</a></li>
            <li>Python「一般的なFAQ」：<a href="https://docs.python.org/ja/3/faq/general.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/faq/general.html</a></li>
            <li>The Open Group「Shell Command Language」：<a href="https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html</a></li>
            <li>Perl「perlintro」：<a href="https://perldoc.perl.org/perlintro" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://perldoc.perl.org/perlintro</a></li>
            <li>Stack Overflow Developer Survey 2025：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "JavaScriptでできること", href: "/knowledge/javascript-uses/" },
              { name: "RubyとPythonの比較", href: "/knowledge/ruby-python/" },
              { name: "C言語とは", href: "/knowledge/c-language/" },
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
