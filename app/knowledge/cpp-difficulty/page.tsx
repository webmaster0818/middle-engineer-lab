import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "C++の難易度は高い？難しいと言われる4つの理由を、実際のコードの実行結果で解説【2027年】";
const DESCRIPTION =
  "C++の難易度を、警告なしで誤った値が出るコード、188行のエラーメッセージ、メモリの解放漏れ、整数の計算の4つの実行例で説明します。難しさを減らす書き方、学ぶ順番、C言語やPythonとの違いも整理します。";
const URL = "/knowledge/cpp-difficulty/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "reasons", label: "C++が難しいと言われる4つの理由" },
  { id: "dangling", label: "理由1：誤ったコードが、警告なしで動く" },
  { id: "errors", label: "理由2：エラーメッセージが長い" },
  { id: "memory", label: "理由3：メモリなどの資源を管理する必要がある" },
  { id: "numbers", label: "理由4：型によって計算結果が変わる" },
  { id: "reduce", label: "難しさを減らす方法" },
  { id: "compare", label: "ほかの言語との比較と、利用されている割合" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "C++は初心者には難しいですか？",
    a: "最初の言語としても学べますが、誤ったコードが警告なしで動く場合があるため、PythonやJavaScriptよりつまずきやすい言語です。ゲームや組み込みなど、C++を使う目的が決まっている場合に向いています。",
  },
  {
    q: "C言語とC++はどちらが難しいですか？",
    a: "文法の量はC++のほうが多くあります。一方、C言語は文字列やメモリを自分で管理する場面が多く、C++では標準ライブラリに任せられます。難しさの種類が異なります。",
  },
  {
    q: "C++を学ぶ前にC言語を学ぶ必要はありますか？",
    a: "必須ではありません。C++の標準ライブラリから始める方法があります。既存のC言語のコードを扱う仕事では、C言語の知識も必要です。",
  },
  {
    q: "C++とC#は似ていますか？",
    a: "名前は似ていますが、別の言語です。C#では、使わなくなったメモリの回収を実行環境が行います。C#については「C#の将来性」の記事で説明しています。",
  },
];

export default function CppDifficultyPage() {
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
          { name: "C++の難易度" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">C++の難易度は高い？難しいと言われる4つの理由を、実際のコードの実行結果で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】C++の難易度</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>C++は、プログラミング言語の中では難易度が高い部類です。文法の量に加え、誤ったコードがエラーや警告なしで動き、間違った結果を出す場合があるためです。ただし、標準ライブラリを使った現在の書き方から学べば、初心者がつまずきやすい箇所の多くを避けられます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトの実行例では、10と表示されるべきプログラムが、警告なしで4や5を表示しました</li>
              <li>・同じ誤りでも、書き方によっては188行のエラーが22行に減りました</li>
              <li>・メモリの解放は、標準の機能（スマートポインター）に任せる書き方が推奨されています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、C++の言語としての難しさを説明するものです。C++を使う仕事の年収や求人は<Link href="/skill/cpp/" className="text-blue-600 hover:underline">C++エンジニアの転職ガイド</Link>、元になった言語は<Link href="/knowledge/c-language/" className="text-blue-600 hover:underline">C言語とは</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "C++ Core Guidelines、Microsoft Learn（C++）、LLVMの公式資料",
            "実行例は、当サイトがmacOS 26・Apple clang 17.0.0で2027年1月1日に実行",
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

        <section id="reasons" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">C++が難しいと言われる4つの理由</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">理由</th><th className="border border-slate-200 px-3 py-2 text-left">起こること</th><th className="border border-slate-200 px-3 py-2 text-left">対策</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">誤りに気づきにくい</td><td className="border border-slate-200 px-3 py-2">エラーも警告も出ず、間違った値を表示します</td><td className="border border-slate-200 px-3 py-2">検査の機能を有効にして実行します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">エラーメッセージが長い</td><td className="border border-slate-200 px-3 py-2">1か所の誤りで、100行を超える表示になる場合があります</td><td className="border border-slate-200 px-3 py-2">自分のファイル名が出る行から読みます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メモリなどの管理が必要</td><td className="border border-slate-200 px-3 py-2">解放を忘れると、使わない領域が残ります</td><td className="border border-slate-200 px-3 py-2">スマートポインターや標準のコンテナを使います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">型による計算の違い</td><td className="border border-slate-200 px-3 py-2">割り算や引き算が、想定と異なる値になります</td><td className="border border-slate-200 px-3 py-2">型の変換に関する警告を有効にします</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。各項目の実行例を、次の章から示します。実行環境は、macOS 26のApple clang 17（C++20を指定）です。</p>
        </section>

        <section id="dangling" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">理由1：誤ったコードが、警告なしで動く</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次のコードは、先頭の要素への参照を作ったあと、同じ配列に100個の値を追加しています。表示したいのは、先頭の値である「10」です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`std::vector<int> v = {10, 20, 30};
int& first = v[0];      // 先頭の要素への参照
for (int i = 0; i < 100; ++i) v.push_back(i);
std::cout << first << "\\n";`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            警告を多く出す設定（<code className="bg-slate-100 px-1 rounded text-sm">-Wall -Wextra</code>）でも、警告は0件でした。実行結果は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">コンパイルの設定</th><th className="border border-slate-200 px-2 py-2 text-right">表示された値（20回実行）</th><th className="border border-slate-200 px-2 py-2 text-right">正しい値</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">最適化なし（-O0）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20回とも4</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">最適化あり（-O2）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20回とも5</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            <code className="bg-slate-100 px-1 rounded text-sm">std::vector</code>は、要素が増えて容量が足りなくなると、別の場所へデータを移します。このとき、<a href="https://learn.microsoft.com/en-us/cpp/standard-library/vector-class?view=msvc-170" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">以前に作った参照は無効</a>になります。無効な参照を使った結果は決まっておらず、設定を変えただけで値が変わりました。参照を作る行を、追加が終わった後に移すと、正しく10と表示されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「動いたから正しい」と判断できないことが、C++の難しさの中心です。多くの値を試しても気づけない誤りがあるため、仕組みの理解と検査の道具の両方が必要になります。
          </p>
        </section>

        <section id="errors" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">理由2：エラーメッセージが長い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次のコードは、<code className="bg-slate-100 px-1 rounded text-sm">std::list</code>を<code className="bg-slate-100 px-1 rounded text-sm">std::sort</code>で並べ替えようとしています。<code className="bg-slate-100 px-1 rounded text-sm">std::sort</code>は、離れた位置の要素へ直接移動できる入れ物が対象のため、コンパイルできません。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`std::list<int> v = {3, 1, 2};
std::sort(v.begin(), v.end());`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            誤りは1か所ですが、表示されたメッセージは188行、エラーは5件でした。エラーの位置として示されたのは、いずれも標準ライブラリの中のファイルです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            C++20で追加された<code className="bg-slate-100 px-1 rounded text-sm">std::ranges::sort(v)</code>に書き換えると、同じ誤りのメッセージは22行、エラーは1件になり、位置も自分のファイルの6行目と示されました。新しい機能には、誤りの原因を見つけやすくする効果もあります。
          </p>
        </section>

        <section id="memory" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">理由3：メモリなどの資源を管理する必要がある</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            C++では、<code className="bg-slate-100 px-1 rounded text-sm">new</code>で確保した領域を<code className="bg-slate-100 px-1 rounded text-sm">delete</code>で解放します。次の2つの関数は、途中でエラーが起きて戻る場合の動作が異なります。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`void raw(bool error)   { File* f = new File; if (error) return; delete f; }
void smart(bool error) { auto f = std::make_unique<File>(); if (error) return; }`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            <code className="bg-slate-100 px-1 rounded text-sm">File</code>は、片付けるときに「閉じました」と表示する型です。エラーが起きた場合として実行した結果は、次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`raw:
smart:
閉じました`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            <code className="bg-slate-100 px-1 rounded text-sm">raw</code>では、<code className="bg-slate-100 px-1 rounded text-sm">delete</code>より前に関数を抜けたため、片付けが行われませんでした。<code className="bg-slate-100 px-1 rounded text-sm">smart</code>では、関数を抜けるときに自動で片付けられています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            C++の設計者らがまとめた<a href="https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">C++ Core Guidelines</a>は、<code className="bg-slate-100 px-1 rounded text-sm">new</code>と<code className="bg-slate-100 px-1 rounded text-sm">delete</code>を直接呼ばないこと（R.11）と、所有権をスマートポインターで表すこと（R.20）を挙げています。Microsoftの解説も、<a href="https://learn.microsoft.com/en-us/cpp/cpp/welcome-back-to-cpp-modern-cpp?view=msvc-170" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">できる限りスマートポインターを使う</a>よう勧めています。
          </p>
        </section>

        <section id="numbers" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">理由4：型によって計算結果が変わる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            1と2の平均を求めるつもりのコードと、空の配列の要素数から1を引くコードを実行しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">コード</th><th className="border border-slate-200 px-3 py-2 text-left">想定しやすい結果</th><th className="border border-slate-200 px-3 py-2 text-left">実際の結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">sum / v.size()</code>（合計3、要素数2）</td><td className="border border-slate-200 px-3 py-2">1.5</td><td className="border border-slate-200 px-3 py-2">1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">e.size() - 1 &gt; 0</code>（要素数0）</td><td className="border border-slate-200 px-3 py-2">偽（0）</td><td className="border border-slate-200 px-3 py-2">真（1）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            整数どうしの割り算では、小数点以下が切り捨てられます。また、要素数は負の値を表せない型のため、0から1を引くと非常に大きな正の値になります。この例では<code className="bg-slate-100 px-1 rounded text-sm">-Wall -Wextra</code>の警告は出ず、<code className="bg-slate-100 px-1 rounded text-sm">-Wconversion</code>を加えると、割り算の行だけに型の変換の警告が出ました。
          </p>
        </section>

        <section id="reduce" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">難しさを減らす方法</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">範囲外の参照は、検査を有効にして止められます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            3個の要素しかない配列で、4番目（<code className="bg-slate-100 px-1 rounded text-sm">v[3]</code>）を表示するプログラムを、3つの方法で実行しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方法</th><th className="border border-slate-200 px-3 py-2 text-left">結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">v[3]</code>（標準の設定）</td><td className="border border-slate-200 px-3 py-2">「0」と表示し、正常に終了しました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">v[3]</code>（ライブラリの検査を有効にする）</td><td className="border border-slate-200 px-3 py-2">表示せずに異常終了しました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">v.at(3)</code></td><td className="border border-slate-200 px-3 py-2">範囲外であることを示す例外で終了しました</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つ目は、標準ライブラリ「libc++」の<a href="https://libcxx.llvm.org/Hardening.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">検査機能（fast mode）</a>を有効にした結果です。公式資料は、多くのプロジェクトでこの設定の採用を勧めています。無効なメモリの使用を調べる<a href="https://clang.llvm.org/docs/AddressSanitizer.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">AddressSanitizer</a>という道具もあり、実行時間は通常2倍程度になると説明されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">学ぶ順番</h3>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>変数、条件分岐、関数と、<code className="bg-slate-100 px-1 rounded text-sm">std::string</code>・<code className="bg-slate-100 px-1 rounded text-sm">std::vector</code>の使い方</li>
            <li>クラスと、参照・コピーの動作</li>
            <li>スマートポインターと、資源を自動で片付ける仕組み</li>
            <li>テンプレート、並行処理などの、必要になった機能</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">順番は当サイトの整理です。最初から<code className="bg-slate-100 px-1 rounded text-sm">new</code>と<code className="bg-slate-100 px-1 rounded text-sm">delete</code>を多用する教材より、標準ライブラリを先に扱う教材のほうが、現在の推奨に沿って学べます。</p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ほかの言語との比較と、利用されている割合</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">メモリの管理</th><th className="border border-slate-200 px-3 py-2 text-left">主な実行前の検査</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">C++</td><td className="border border-slate-200 px-3 py-2">スマートポインターなどで、書き手が設計します</td><td className="border border-slate-200 px-3 py-2">コンパイラが型を検査します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C言語</td><td className="border border-slate-200 px-3 py-2">書き手が確保と解放を行います</td><td className="border border-slate-200 px-3 py-2">コンパイラが型を検査します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">実行環境が自動で行います</td><td className="border border-slate-200 px-3 py-2">標準では型の誤りも実行時に見つかります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Rust</td><td className="border border-slate-200 px-3 py-2">所有権の規則に沿って書き、コンパイラが検査します</td><td className="border border-slate-200 px-3 py-2">型に加え、無効な参照も検査します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025年の開発者調査</a>では、C++を使ったと答えた割合は全体で23.5％、職業として開発する人では21.8％、学習中の人では44.6％でした。学習で触れる人の割合が、仕事で使う人の割合の約2倍です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ゲーム開発を目指す場合は<Link href="/knowledge/unreal-engine/" className="text-blue-600 hover:underline">Unreal Engine</Link>、機器の制御を目指す場合は<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link>を確認し、C++が必要な分野かどうかを先に見極めることをおすすめします。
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
            <li>C++ Core Guidelines：<a href="https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines</a></li>
            <li>Microsoft「Welcome back to C++」：<a href="https://learn.microsoft.com/en-us/cpp/cpp/welcome-back-to-cpp-modern-cpp?view=msvc-170" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/cpp/cpp/welcome-back-to-cpp-modern-cpp?view=msvc-170</a></li>
            <li>Microsoft「vector class」：<a href="https://learn.microsoft.com/en-us/cpp/standard-library/vector-class?view=msvc-170" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/cpp/standard-library/vector-class?view=msvc-170</a></li>
            <li>libc++「Hardening Modes」：<a href="https://libcxx.llvm.org/Hardening.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://libcxx.llvm.org/Hardening.html</a></li>
            <li>Clang「AddressSanitizer」：<a href="https://clang.llvm.org/docs/AddressSanitizer.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://clang.llvm.org/docs/AddressSanitizer.html</a></li>
            <li>Stack Overflow Developer Survey 2025：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "C++エンジニアの転職ガイド", href: "/skill/cpp/" },
              { name: "C言語とは", href: "/knowledge/c-language/" },
              { name: "C#の将来性", href: "/knowledge/csharp/" },
              { name: "組み込みエンジニアの仕事内容", href: "/knowledge/embedded-engineer/" },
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
