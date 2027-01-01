import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "C言語とC#の違いとは？メモリ管理・配列・型の動作を比較し、学ぶ順番も解説【2027年】";
const DESCRIPTION =
  "C言語とC#の違いを、メモリ管理、配列の範囲外アクセス、型の大きさ、文字列の長さで比較します。C言語は当サイトの実行結果、C#はMicrosoftの公式資料で確認しました。用途の違い、C++との関係、学ぶ順番も説明します。";
const URL = "/knowledge/c-vs-csharp/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "C言語とC#の違いの比較表" },
  { id: "memory", label: "違い1：メモリの管理" },
  { id: "array", label: "違い2：配列の範囲外を使ったときの動作" },
  { id: "type", label: "違い3：型の大きさと文字列の長さ" },
  { id: "choose", label: "どちらを学ぶか" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "C#はC言語の上位版ですか？",
    a: "いいえ。C#は、C系の構文を持つ別の言語です。C言語のコードを、そのままC#のコードとして使うことはできません。",
  },
  {
    q: "C#とC++は同じですか？",
    a: "異なります。C++はC言語を基に、クラスなどを加えた言語で、メモリを細かく制御できます。C#は.NETの実行環境を前提に設計された言語です。",
  },
  {
    q: "C言語とC#は、どちらが速いですか？",
    a: "処理の内容、コンパイラ、書き方によって変わるため、一律には言えません。C言語は、実行環境の介在が少なく、メモリの使い方を細かく決められます。本記事では、両方の速度を測っていません。",
  },
  {
    q: "C#からC言語の機能を呼び出せますか？",
    a: "呼び出せます。.NETには、C言語などで作られたライブラリの関数を呼び出す仕組みがあります。既存の機器制御用ライブラリを、C#の画面から使う場合などに利用されます。",
  },
];

export default function CVsCsharpPage() {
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
          { name: "C言語とC#の違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">C言語とC#の違いとは？メモリ管理・配列・型の動作を比較し、学ぶ順番も解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】C言語とC#の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>C言語とC#は、名前と記号の使い方が似ていますが、別の言語です。C言語はメモリを自分で管理し、OSや機器の制御に使われます。C#は.NETという実行環境がメモリを管理し、業務アプリ、Web、ゲームなどに使われます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・C言語のプログラムは、そのままではC#として動きません</li>
              <li>・C言語では、配列の範囲外を読むコードもコンパイルできました（当サイトの実行結果）</li>
              <li>・C#では、範囲外の要素を使おうとすると例外が発生し、誤りに気づけます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            C#は、C言語の新しい版ではありません。Microsoftの説明では、C#はC系の言語の1つで、C、C++、Java、JavaScriptなどを使った人になじみのある構文を持ちます。C++との関係は<Link href="/knowledge/cpp-difficulty/" className="text-blue-600 hover:underline">C++の難易度</Link>でも説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "Microsoft Learn、Ecma International、ISO/IEC JTC1/SC22/WG14",
            "C言語の実行例は、当サイトがApple clang 17.0.0で2027年1月2日に実行。C#は公式資料で確認し、実行していません",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">C言語とC#の違いの比較表</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">C言語</th><th className="border border-slate-200 px-3 py-2 text-left">C#</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">メモリの管理</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">malloc</code>と<code className="bg-slate-100 px-1 rounded text-sm">free</code>で自分で管理</td><td className="border border-slate-200 px-3 py-2">ガベージコレクターが自動で解放</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実行のしかた</td><td className="border border-slate-200 px-3 py-2">機械語に変換して直接実行</td><td className="border border-slate-200 px-3 py-2">主に.NETの実行環境の上で実行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オブジェクト指向</td><td className="border border-slate-200 px-3 py-2">言語の機能としてのクラスはない</td><td className="border border-slate-200 px-3 py-2">クラス、継承、インターフェースがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ポインター</td><td className="border border-slate-200 px-3 py-2">日常的に使う</td><td className="border border-slate-200 px-3 py-2">使えるが、<code className="bg-slate-100 px-1 rounded text-sm">unsafe</code>の指定が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配列の範囲外</td><td className="border border-slate-200 px-3 py-2">検査されない</td><td className="border border-slate-200 px-3 py-2">例外が発生する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な用途</td><td className="border border-slate-200 px-3 py-2">OS、組み込み機器、ドライバー</td><td className="border border-slate-200 px-3 py-2">業務アプリ、Web、ゲーム、スマホアプリ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">標準規格</td><td className="border border-slate-200 px-3 py-2">ISO/IEC 9899（2024年発行のC23）</td><td className="border border-slate-200 px-3 py-2">ECMA-334（第7版は2023年12月）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">C#の列は<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/tour-of-csharp/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">C#の概要</a>などMicrosoftの資料に基づきます。用途は代表的な例です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            C#にも、実行前に機械語へ変換する<a href="https://learn.microsoft.com/ja-jp/dotnet/core/deploying/native-aot/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ネイティブAOT</a>という方法があります。この方法で作ったアプリは、.NETの実行環境が入っていないコンピューターでも動きます。「C#は必ず実行環境が必要」とは限りません。
          </p>
        </section>

        <section id="memory" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">違い1：メモリの管理</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            C言語では、必要な大きさのメモリを確保し、使い終わったら解放するコードを自分で書きます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`char *p = malloc(6);      // 6バイトを確保（文字5つと終わりの印）
if (!p) return 1;
strcpy(p, "hello");
printf("%s\\n", p);        // hello
free(p);                  // 解放を忘れるとメモリが減り続ける`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            C#では、同じ処理を<code className="bg-slate-100 px-1 rounded text-sm">string p = "hello";</code>と書けます。使われなくなったメモリは、ガベージコレクターが解放します。<a href="https://learn.microsoft.com/ja-jp/dotnet/standard/garbage-collection/fundamentals" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Microsoftの資料</a>は、解放し忘れや、解放済みのメモリを使う誤りを避けられる点を利点に挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、C#でもファイルやデータベースの接続は、使い終わったら閉じる必要があります。メモリ以外の資源まで、すぐに片付けてくれる仕組みではありません。
          </p>
        </section>

        <section id="array" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">違い2：配列の範囲外を使ったときの動作</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            要素が3つの配列で、4番目を読むコードをC言語で書き、コンパイラの主な警告を有効にする指定（<code className="bg-slate-100 px-1 rounded text-sm">-Wall</code>）で確かめました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">書き方</th><th className="border border-slate-200 px-2 py-2 text-left">コンパイルの結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">a[3]</code>と数字で直接書く</td><td className="border border-slate-200 px-2 py-2">警告が出るが、実行ファイルは作られる</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">int i = 3;</code>としてから<code className="bg-slate-100 px-1 rounded text-sm">a[i]</code>と書く</td><td className="border border-slate-200 px-2 py-2">警告も出ず、実行ファイルが作られる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Apple clang 17.0.0（C17を指定）で2027年1月2日に確認しました。<code className="bg-slate-100 px-1 rounded text-sm">-Wall</code>は、名前に反してすべての警告を有効にするものではありません。別のコンパイラや設定では結果が変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            C言語では、このようなコードを実行したときの結果は決まっていません。たまたま正常に見えることもあり、原因の発見が難しくなります。C#では、範囲外の要素を使おうとすると<a href="https://learn.microsoft.com/ja-jp/dotnet/api/system.indexoutofrangeexception?view=net-10.0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IndexOutOfRangeException</a>という例外が発生します。
          </p>
        </section>

        <section id="type" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">違い3：型の大きさと文字列の長さ</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">項目</th><th className="border border-slate-200 px-2 py-2 text-left">C言語</th><th className="border border-slate-200 px-2 py-2 text-left">C#</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">int</code></td><td className="border border-slate-200 px-2 py-2">4バイト（実行した環境）</td><td className="border border-slate-200 px-2 py-2">4バイト（固定）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">long</code></td><td className="border border-slate-200 px-2 py-2">macOSでは8バイト、Microsoftのコンパイラでは4バイト</td><td className="border border-slate-200 px-2 py-2">8バイト（固定）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">「日本」の長さ</td><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">strlen</code>で6</td><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">Length</code>で2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">C言語は当サイトの実行結果（64ビットのmacOS、文字コードはUTF-8）と<a href="https://learn.microsoft.com/ja-jp/cpp/c-language/storage-of-basic-types?view=msvc-170" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Microsoft C/C++の資料</a>。C#は<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/builtin-types/integral-numeric-types" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">整数型</a>と<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/programming-guide/strings/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">文字列</a>の資料の説明に基づき、当サイトでは実行していません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            C言語の<code className="bg-slate-100 px-1 rounded text-sm">strlen</code>は、文字数ではなくバイト数を返します。UTF-8の「日本」は1文字3バイトのため、6になります。C#の<code className="bg-slate-100 px-1 rounded text-sm">Length</code>は、内部の文字の単位（Char）の数です。絵文字などでは、見た目の文字数と一致しないことがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            整数の上限を超えたときの扱いも確認が必要です。C言語の符号なし整数では、4,294,967,295に1を足すと0になりました。C#も、初期設定では上限を超えた分を切り捨てます。<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/statements/checked-and-unchecked" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">checked</a>を指定すると、例外として検出できます。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">どちらを学ぶか</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">目的</th><th className="border border-slate-200 px-2 py-2 text-left">向いている言語</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">家電、自動車などの組み込み機器</td><td className="border border-slate-200 px-2 py-2">C言語</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">OSやドライバーの仕組みを理解する</td><td className="border border-slate-200 px-2 py-2">C言語</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Windowsの業務アプリ、ASP.NET CoreのWebアプリ</td><td className="border border-slate-200 px-2 py-2">C#</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Unityを使ったゲーム</td><td className="border border-slate-200 px-2 py-2">C#</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">プログラミングを初めて学び、画面のあるアプリを作りたい</td><td className="border border-slate-200 px-2 py-2">C#</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            C#を使うために、先にC言語を学ぶ必要はありません。一方、C言語でメモリとポインターを学ぶと、C#で値がコピーされる場合と、参照が渡される場合の違いを理解しやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            C言語の経験者がC#に移る場合は、クラスの設計、標準ライブラリ、例外の扱いが新しい学習範囲になります。C#の経験者がC言語に移る場合は、メモリの確保と解放、文字列の終わりの扱い、ビルドの設定から始めると効率的です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人での使われ方と年収は<Link href="/skill/csharp/" className="text-blue-600 hover:underline">C#エンジニアの転職ガイド</Link>、言語の今後は<Link href="/knowledge/csharp/" className="text-blue-600 hover:underline">C#の将来性</Link>、C言語の特徴は<Link href="/knowledge/c-language/" className="text-blue-600 hover:underline">C言語とは</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Microsoft「C#言語の概要」：<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/tour-of-csharp/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/csharp/tour-of-csharp/overview</a></li>
            <li>Microsoft「ガベージコレクションの基礎」：<a href="https://learn.microsoft.com/ja-jp/dotnet/standard/garbage-collection/fundamentals" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/standard/garbage-collection/fundamentals</a></li>
            <li>Microsoft「共通言語ランタイム（CLR）の概要」：<a href="https://learn.microsoft.com/ja-jp/dotnet/standard/clr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/standard/clr</a></li>
            <li>Microsoft「ネイティブAOTデプロイ」：<a href="https://learn.microsoft.com/ja-jp/dotnet/core/deploying/native-aot/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/core/deploying/native-aot/</a></li>
            <li>Microsoft「アンセーフコード、ポインター型」：<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/unsafe-code" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/unsafe-code</a></li>
            <li>Microsoft「IndexOutOfRangeExceptionクラス」：<a href="https://learn.microsoft.com/ja-jp/dotnet/api/system.indexoutofrangeexception?view=net-10.0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/api/system.indexoutofrangeexception?view=net-10.0</a></li>
            <li>Microsoft「文字列」：<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/programming-guide/strings/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/csharp/programming-guide/strings/</a></li>
            <li>Microsoft「整数数値型」：<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/builtin-types/integral-numeric-types" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/builtin-types/integral-numeric-types</a></li>
            <li>Microsoft「checkedとunchecked」：<a href="https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/statements/checked-and-unchecked" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/statements/checked-and-unchecked</a></li>
            <li>Microsoft C/C++「基本型のストレージ」：<a href="https://learn.microsoft.com/ja-jp/cpp/c-language/storage-of-basic-types?view=msvc-170" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/cpp/c-language/storage-of-basic-types?view=msvc-170</a></li>
            <li>ISO/IEC JTC1/SC22/WG14（C言語の標準化）：<a href="https://www.open-std.org/jtc1/sc22/wg14/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.open-std.org/jtc1/sc22/wg14/</a></li>
            <li>Ecma International「ECMA-334」：<a href="https://ecma-international.org/publications-and-standards/standards/ecma-334/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ecma-international.org/publications-and-standards/standards/ecma-334/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "C#の将来性", href: "/knowledge/csharp/" },
              { name: "C言語とは", href: "/knowledge/c-language/" },
              { name: "C++の難易度", href: "/knowledge/cpp-difficulty/" },
              { name: "オブジェクト指向とは", href: "/knowledge/object-oriented/" },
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
