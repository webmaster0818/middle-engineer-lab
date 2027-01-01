import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "PHPとJavaScriptの違いは？同じ処理の実行結果で比較、どちらを先に学ぶべきか【2026年】";
const DESCRIPTION =
  "PHPは主にサーバーで、JavaScriptは主にブラウザで動く言語です。文字の足し算、比較、配列のコピーなど同じ処理を両方で実行した結果、同じプログラムの書き方の違い、PHPのサポート期限、学ぶ順番を説明します。";
const URL = "/knowledge/php-javascript/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "PHPとJavaScriptの比較表" },
  { id: "flow", label: "Webページが表示されるまでの役割分担" },
  { id: "result", label: "同じ処理を実行した結果の違い" },
  { id: "code", label: "同じプログラムを両方で書いた例" },
  { id: "support", label: "PHPのサポート期限" },
  { id: "choose", label: "どちらを先に学ぶべきか" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "PHPとJavaScriptは両方必要ですか？",
    a: "Webサイト全体を1人で担当する場合は、両方の基礎があると対応しやすくなります。分業している職場では、担当する範囲の言語を深く学ぶことが優先されます。",
  },
  {
    q: "JavaScriptだけでWebサービスは作れますか？",
    a: "作れます。Node.jsなどを使うと、サーバーの処理もJavaScriptで書けます。データベースの操作や、サーバーの運用に関する知識は別に必要です。",
  },
  {
    q: "PHPからJavaScriptに値を渡すには、どうすればよいですか？",
    a: "PHPのjson_encodeで値をJSON形式に変換し、ページに埋め込むか、通信の応答として返す方法が一般的です。利用者が入力した値を埋め込む場合は、不正なコードとして実行されないように処理する必要があります。",
  },
  {
    q: "PHPとJavaScriptは、どちらが難しいですか？",
    a: "文法の難しさに大きな差はありません。JavaScriptは画面の状態や通信の待ち時間の扱い、PHPはサーバーとデータベースの準備が、それぞれ学習の壁になりやすい部分です。",
  },
  {
    q: "JavaとJavaScriptは同じ言語ですか？",
    a: "別の言語です。名前は似ていますが、動く仕組みも主な用途も異なります。詳しくは、JavaとJavaScriptの違いの記事で説明しています。",
  },
];

export default function PhpJavascriptPage() {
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
          { name: "PHPとJavaScriptの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">PHPとJavaScriptの違いは？同じ処理の実行結果で比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2026年12月31日（PHPのサポート期限は2027年1月1日）</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】PHPとJavaScriptの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>最も大きな違いは、動く場所です。PHPは主にサーバーで動き、表示する前のページやデータを作ります。JavaScriptは主にブラウザで動き、表示した後の画面を変化させます。Node.jsを使うと、JavaScriptもサーバーで動きます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・同じ「'5' + '3'」でも、PHPは8、JavaScriptは"53"になります（当サイトで実行）</li>
              <li>・画面を作る仕事を目指すならJavaScript、WordPressや既存のWebシステムに関わるならPHPから学ぶ方法が考えられます</li>
              <li>・Webサイトの開発では、両方を組み合わせて使うことも一般的です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実行例は、2026年12月31日に当サイトがPHP 8.5.10とNode.js 25.8.0で確認しました。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "PHP公式マニュアル、PHP公式「Supported Versions」、MDN Web Docs「JavaScript」",
            "Stack Overflow Developer Survey 2025",
            "コードの実行結果は、当サイトで確認しました。PHPは、Node.js上で動くWebAssembly版を使っています。",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PHPとJavaScriptの比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">PHP</th><th className="border border-slate-200 px-3 py-2 text-left">JavaScript</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">主に動く場所</td><td className="border border-slate-200 px-3 py-2">サーバー</td><td className="border border-slate-200 px-3 py-2">ブラウザ（Node.jsなどを使うとサーバーでも動く）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な役割</td><td className="border border-slate-200 px-3 py-2">ページの生成、データベースとの連携、フォームの処理</td><td className="border border-slate-200 px-3 py-2">画面の動き、入力の確認、通信による表示の更新</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コードの公開範囲</td><td className="border border-slate-200 px-3 py-2">サーバーで処理され、利用者には結果だけが届く</td><td className="border border-slate-200 px-3 py-2">ブラウザに届くため、利用者が内容を見られる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">変数の書き方</td><td className="border border-slate-200 px-3 py-2">$name</td><td className="border border-slate-200 px-3 py-2">const name、let name</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">文字のつなぎ方</td><td className="border border-slate-200 px-3 py-2">ピリオド（.）</td><td className="border border-slate-200 px-3 py-2">プラス（+）やテンプレート文字列</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">パッケージの管理</td><td className="border border-slate-200 px-3 py-2">Composer</td><td className="border border-slate-200 px-3 py-2">npmなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">代表的なフレームワーク</td><td className="border border-slate-200 px-3 py-2">Laravel、Symfony</td><td className="border border-slate-200 px-3 py-2">React、Vue.js、Next.js、Express</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用率（2025年の開発者調査）</td><td className="border border-slate-200 px-3 py-2">18.9％</td><td className="border border-slate-200 px-3 py-2">66％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">利用率の出典：Stack Overflow Developer Survey 2025（全回答者、複数回答）。ReactやVue.jsは公式にはライブラリと説明される場合もありますが、ここでは同じ欄にまとめました。</p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Webページが表示されるまでの役割分担</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>利用者がブラウザでページを開くと、サーバーに要求が届きます。</li>
            <li>サーバーでPHPが動き、データベースから必要な情報を取り出して、HTMLを作ります。</li>
            <li>ブラウザがHTMLを受け取り、画面に表示します。</li>
            <li>ブラウザでJavaScriptが動き、メニューの開閉や、再読み込みを伴わない検索などを行います。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            入力の確認をJavaScriptだけで行うのは十分ではありません。ブラウザの処理は利用者が変更できるため、サーバー側（PHPなど）でも必ず確認します。
          </p>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ処理を実行した結果の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            見た目が似ているコードでも、結果が異なる例があります。両方を学ぶときに間違えやすい点です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">処理</th><th className="border border-slate-200 px-3 py-2 text-left">PHP 8.5</th><th className="border border-slate-200 px-3 py-2 text-left">JavaScript</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">文字の'5' + '3'</td><td className="border border-slate-200 px-3 py-2">8</td><td className="border border-slate-200 px-3 py-2">"53"</td><td className="border border-slate-200 px-3 py-2">PHPの+は数値の足し算。JavaScriptは文字があると連結します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">'abc' + 1</td><td className="border border-slate-200 px-3 py-2">エラー</td><td className="border border-slate-200 px-3 py-2">"abc1"</td><td className="border border-slate-200 px-3 py-2">PHPは、数値として読めない文字の足し算を受け付けません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">'10' == '1e1'</td><td className="border border-slate-200 px-3 py-2">true</td><td className="border border-slate-200 px-3 py-2">false</td><td className="border border-slate-200 px-3 py-2">PHPは、数値の形の文字どうしを数値として比べます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">null == 0</td><td className="border border-slate-200 px-3 py-2">true</td><td className="border border-slate-200 px-3 py-2">false</td><td className="border border-slate-200 px-3 py-2">==で比べるときの変換の規則が異なります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">空の配列を真偽値にする</td><td className="border border-slate-200 px-3 py-2">false</td><td className="border border-slate-200 px-3 py-2">true</td><td className="border border-slate-200 px-3 py-2">JavaScriptでは、空の配列も真として扱います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">文字の'0'を真偽値にする</td><td className="border border-slate-200 px-3 py-2">false</td><td className="border border-slate-200 px-3 py-2">true</td><td className="border border-slate-200 px-3 py-2">PHPでは、文字の'0'も偽として扱います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配列を別の変数に入れ、そちらに1つ追加したときの元の件数（元は3件）</td><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">PHPの配列は値として複製され、JavaScriptは同じ配列を指します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「転職」の文字数</td><td className="border border-slate-200 px-3 py-2">6（strlen）</td><td className="border border-slate-200 px-3 py-2">2（length）</td><td className="border border-slate-200 px-3 py-2">strlenはバイト数を返します。文字数はmb_strlenで2になります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2の53乗 + 1</td><td className="border border-slate-200 px-3 py-2">9007199254740993</td><td className="border border-slate-200 px-3 py-2">9007199254740992</td><td className="border border-slate-200 px-3 py-2">JavaScriptの通常の数値は、この大きさの整数を正確に表せません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。PHPの'abc' + 1は、「Unsupported operand types: string + int」というエラーになりました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらの言語でも、==ではなく===（型も含めて比べる）を使うと、比較の行き違いを減らせます。なお、0 == 'a'は、どちらもfalseでした。PHPでは8.0から変わった動作のため、古いシステムの移行では注意が必要です。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じプログラムを両方で書いた例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人の一覧から年収500万円以上を選び、高い順に表示する処理です。どちらも「フロントエンド: 620万円」「PHPエンジニア: 550万円」と表示されました（求人は架空の例です）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">PHP</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`$jobs = [
    ['title' => 'PHPエンジニア', 'salary' => 550],
    ['title' => 'フロントエンド', 'salary' => 620],
    ['title' => 'サーバーサイド', 'salary' => 480],
];
$hit = array_filter($jobs, fn($j) => $j['salary'] >= 500);
usort($hit, fn($a, $b) => $b['salary'] <=> $a['salary']);
foreach ($hit as $j) {
    echo "{$j['title']}: {$j['salary']}万円\\n";
}`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">JavaScript</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`const jobs = [
  { title: 'PHPエンジニア', salary: 550 },
  { title: 'フロントエンド', salary: 620 },
  { title: 'サーバーサイド', salary: 480 },
];
const hit = jobs
  .filter((j) => j.salary >= 500)
  .sort((a, b) => b.salary - a.salary);
for (const j of hit) {
  console.log(\`\${j.title}: \${j.salary}万円\`);
}`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            考え方はほぼ同じです。PHPは関数に配列を渡し、JavaScriptは配列のメソッドをつなげて書く点が異なります。1つの言語で「選ぶ・並べる・繰り返す」を理解すると、もう一方にも応用できます。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PHPのサポート期限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PHPは版ごとにサポートの期限が決まっています。仕事で扱うシステムの版を確認するときの参考にしてください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">通常の修正</th><th className="border border-slate-200 px-3 py-2 text-left">セキュリティ修正</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">8.2</td><td className="border border-slate-200 px-3 py-2">終了</td><td className="border border-slate-200 px-3 py-2">終了（2026年12月31日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.3</td><td className="border border-slate-200 px-3 py-2">終了</td><td className="border border-slate-200 px-3 py-2">2027年12月31日まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.4</td><td className="border border-slate-200 px-3 py-2">終了（2026年12月31日）</td><td className="border border-slate-200 px-3 py-2">2028年12月31日まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.5</td><td className="border border-slate-200 px-3 py-2">2027年12月31日まで</td><td className="border border-slate-200 px-3 py-2">2029年12月31日まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.6（2026年11月19日公開）</td><td className="border border-slate-200 px-3 py-2">2028年12月31日まで</td><td className="border border-slate-200 px-3 py-2">2030年12月31日まで</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：PHP公式「Supported Versions」（2027年1月1日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ブラウザで動くJavaScriptは、利用者のブラウザの版によって使える機能が変わります。サーバーで動かす場合は、Node.jsのサポート期限を確認します。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">どちらを先に学ぶべきか</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-left">先に学ぶ言語</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">画面を作る仕事（フロントエンド）</td><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">ブラウザで直接動く言語で、画面の開発に欠かせません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">WordPressのテーマやプラグインの開発</td><td className="border border-slate-200 px-3 py-2">PHP</td><td className="border border-slate-200 px-3 py-2">WordPressの本体がPHPで作られています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">既存のWebシステムの保守・改修</td><td className="border border-slate-200 px-3 py-2">応募先で使っている言語</td><td className="border border-slate-200 px-3 py-2">求人票で、使用する言語と版を確認します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1人で小さなWebアプリを作る</td><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">画面とサーバーの両方を、1つの言語で書けます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">レンタルサーバーで問い合わせフォームなどを動かす</td><td className="border border-slate-200 px-3 py-2">PHP</td><td className="border border-slate-200 px-3 py-2">PHPを使えるサービスが多く、少ない準備で動かせます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの考え方による整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらを選んでも、HTMLとCSS、データベースの基礎は必要です。PHPから学ぶ手順は<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>、JavaScriptに型を加えた言語については<Link href="/knowledge/typescript-javascript/" className="text-blue-600 hover:underline">TypeScriptとJavaScriptの違い</Link>で説明しています。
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
            <li>PHP公式「Supported Versions」：<a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/supported-versions.php</a></li>
            <li>PHP公式マニュアル「比較演算子」：<a href="https://www.php.net/manual/ja/language.operators.comparison.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/manual/ja/language.operators.comparison.php</a></li>
            <li>PHP公式マニュアル「String Operators」：<a href="https://www.php.net/manual/en/language.operators.string.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/manual/en/language.operators.string.php</a></li>
            <li>MDN Web Docs「JavaScript」：<a href="https://developer.mozilla.org/ja/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/JavaScript</a></li>
            <li>Composer「Introduction」：<a href="https://getcomposer.org/doc/00-intro.md" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://getcomposer.org/doc/00-intro.md</a></li>
            <li>Stack Overflow「Developer Survey 2025 Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "JavaとJavaScriptの違い", href: "/knowledge/java-javascript/" },
              { name: "PHPの基礎", href: "/knowledge/php-basics/" },
              { name: "PHPの資格", href: "/knowledge/php-certification/" },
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
