import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "オブジェクト指向とは？手続き型との違いと3つの要素を、同じ処理を2通りに書いて解説【2026年】";
const DESCRIPTION =
  "オブジェクト指向とは、データとその操作をまとめた「オブジェクト」を組み合わせてプログラムを作る考え方です。給与計算を手続き型とオブジェクト指向の2通りで書いた実行結果をもとに、3つの要素、言語ごとの違い、注意点を解説します。";
const URL = "/knowledge/object-oriented/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "terms", label: "クラス・オブジェクト・メソッドの意味" },
  { id: "compare", label: "手続き型との違い：同じ給与計算を2通りに書く" },
  { id: "three", label: "3つの要素" },
  { id: "lang", label: "言語によって異なる対応" },
  { id: "caution", label: "継承で起きやすい失敗" },
  { id: "learn", label: "学習の進め方と転職での見られ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "オブジェクト指向と手続き型は、どちらが優れていますか？",
    a: "用途によって異なります。種類が増えやすい処理ではオブジェクト指向、短い処理や、データを順に変換するだけの処理では手続き型のほうが簡潔に書けることがあります。多くの言語では、両方を組み合わせて使えます。",
  },
  {
    q: "オブジェクト指向の言語には何がありますか？",
    a: "Java、C++、C#、Python、Rubyなどが挙げられます。IPAの基本情報技術者試験のシラバスは、オブジェクト指向言語の用語例としてJava、C++、Julia、Goを挙げています。",
  },
  {
    q: "クラスとオブジェクトの違いは何ですか？",
    a: "クラスは設計図、オブジェクトは設計図から作った実体です。「口座」というクラスから、Aさんの口座、Bさんの口座というオブジェクトを作る関係にあります。",
  },
  {
    q: "オブジェクト指向は古い考え方ですか？",
    a: "現在も、JavaやPython、Rubyなど多くの言語がクラスの機能を備えています。1つのプログラムの中で、関数を中心とした書き方と組み合わせることもできます。",
  },
  {
    q: "初心者は最初から学ぶ必要がありますか？",
    a: "変数、条件分岐、繰り返し、関数を先に学ぶと理解しやすくなります。その後、同じ条件分岐が何度も出てくる処理を題材にすると、クラスに分ける利点を確かめられます。",
  },
];

export default function ObjectOrientedPage() {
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
          { name: "オブジェクト指向" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">オブジェクト指向とは？手続き型との違いと3つの要素を、同じ処理を2通りに書いて解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】オブジェクト指向とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>オブジェクト指向とは、データと、そのデータを扱う処理を「オブジェクト」という1つの単位にまとめ、それらを組み合わせてプログラムを作る考え方です。種類が増えたり仕様が変わったりしたときに、修正する場所を限定しやすくなります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・カプセル化、継承、ポリモーフィズム（多相性）の3つが、代表的な要素として説明されます</li>
              <li>・当サイトの実行例では、種類を追加したときの処理の漏れを、実行前の検査で見つけられました</li>
              <li>・継承の機能がないRustのように、言語によって対応する範囲は異なります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、特定の言語の文法ではなく、考え方と使いどころを説明します。Pythonでの書き方は<Link href="/knowledge/python-oop/" className="text-blue-600 hover:underline">Pythonのオブジェクト指向</Link>で詳しく紹介しています。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "Oracle・Python・Ruby・Go・Rust・MDNの公式資料",
            "コードの実行結果は、当サイトが2026年12月31日に確認しました。",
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

        <section id="terms" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クラス・オブジェクト・メソッドの意味</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Oracleの<a href="https://docs.oracle.com/javase/tutorial/java/concepts/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Javaチュートリアル</a>は、オブジェクトを「関連する状態と振る舞いをまとめたもの」、クラスを「オブジェクトを作るための設計図、またはひな型」と説明しています（当サイト訳）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">銀行口座の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">クラス</td><td className="border border-slate-200 px-3 py-2">オブジェクトの設計図</td><td className="border border-slate-200 px-3 py-2">「口座」という型の定義</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オブジェクト（インスタンス）</td><td className="border border-slate-200 px-3 py-2">クラスから作った実体</td><td className="border border-slate-200 px-3 py-2">Aさんの口座、Bさんの口座</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">属性（フィールド）</td><td className="border border-slate-200 px-3 py-2">オブジェクトが持つデータ</td><td className="border border-slate-200 px-3 py-2">残高、口座番号</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メソッド</td><td className="border border-slate-200 px-3 py-2">オブジェクトが行う処理</td><td className="border border-slate-200 px-3 py-2">入金する、出金する</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手続き型との違い：同じ給与計算を2通りに書く</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            手続き型は、データと処理を分け、処理の順番に沿って書く方法です。最初に月給と時給の2種類で給与計算を作り、後から日給を追加する場合を考えます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">手続き型で書いた場合</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`type Staff = { kind: string; base: number; hours: number };

function pay(s: Staff): number {
  if (s.kind === "月給") return s.base;
  if (s.kind === "時給") return s.base * s.hours;
  return 0;
}
function label(s: Staff): string {
  if (s.kind === "月給") return "月給制";
  if (s.kind === "時給") return "時給制";
  return "不明";
}

const staff: Staff[] = [
  { kind: "月給", base: 300000, hours: 160 },
  { kind: "時給", base: 1500, hours: 80 },
  { kind: "日給", base: 12000, hours: 80 }, // 後から追加した種類
];
for (const s of staff) console.log(label(s), pay(s));`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`月給制 300000
時給制 120000
不明 0`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            日給のデータを追加しましたが、<code className="bg-slate-100 px-1 rounded text-sm">pay</code>と<code className="bg-slate-100 px-1 rounded text-sm">label</code>の両方に条件を足す必要があることに気づかないまま実行した例です。エラーは出ず、支給額が0円になりました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">オブジェクト指向で書いた場合</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`interface Staff {
  label(): string;
  pay(): number;
}
class Monthly implements Staff {
  private salary: number;
  constructor(salary: number) { this.salary = salary; }
  label() { return "月給制"; }
  pay() { return this.salary; }
}
class Hourly implements Staff {
  private wage: number;
  private hours: number;
  constructor(wage: number, hours: number) { this.wage = wage; this.hours = hours; }
  label() { return "時給制"; }
  pay() { return this.wage * this.hours; }
}
class Daily implements Staff { // 後から追加した種類
  private wage: number;
  private days: number;
  constructor(wage: number, days: number) { this.wage = wage; this.days = days; }
  label() { return "日給制"; }
  pay() { return this.wage * this.days; }
}

const staff: Staff[] = [new Monthly(300000), new Hourly(1500, 80), new Daily(12000, 10)];
for (const s of staff) console.log(s.label(), s.pay());`}</code></pre>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`月給制 300000
時給制 120000
日給制 120000`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            日給の追加に必要なのは、<code className="bg-slate-100 px-1 rounded text-sm">Daily</code>というクラスを1つ足すことだけです。月給と時給のコードには触れていません。<code className="bg-slate-100 px-1 rounded text-sm">pay</code>を書き忘れた場合は、実行する前の検査で次のエラーが出ます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`error TS2420: Class 'Daily' incorrectly implements interface 'Staff'.
  Property 'pay' is missing in type 'Daily' but required in type 'Staff'.`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実行結果（2026年12月31日、Node.js 25.8.0、TypeScript 7.1.2）。金額は説明用です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、「控除額を計算する」のように処理の種類を増やす場合は、すべてのクラスにメソッドを足すことになります。手続き型であれば、関数を1つ追加するだけで済みます。種類が増えやすいか、処理が増えやすいかによって、向いている書き方は変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、手続き型でも、種類を表す値を型で限定すれば、条件の漏れを検査で見つけられる言語があります。オブジェクト指向だけが安全な方法というわけではありません。
          </p>
        </section>

        <section id="three" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">3つの要素</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">カプセル化：データを直接変更させない</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            カプセル化は、内部のデータを隠し、決められたメソッドだけで操作させることです。次の例では、残高を直接書き換えられないようにしています。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`class Account {
  #balance = 0;
  deposit(amount: number) {
    if (amount <= 0) throw new Error("入金額は1円以上にしてください");
    this.#balance += amount;
  }
  withdraw(amount: number) {
    if (amount > this.#balance) throw new Error("残高が不足しています");
    this.#balance -= amount;
  }
  get balance() { return this.#balance; }
}
const a = new Account();
a.deposit(1000);
try { a.withdraw(3000); } catch (e) { console.log((e as Error).message); }
console.log(a.balance);`}</code></pre>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`残高が不足しています
1000`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            残高を超える出金は拒否され、残高は1,000円のまま変わりません。確認の処理が1か所にまとまるため、呼び出す側で書き忘れる心配がなくなります。外から残高に値を代入しようとすると、実行前の検査でエラーになりました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">継承：共通部分を引き継ぐ</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            継承は、あるクラスのデータと処理を引き継いで、別のクラスを作ることです。共通部分を1か所に書ける反面、元のクラスを変えると、引き継いだすべてのクラスに影響します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ポリモーフィズム：同じ呼び出しで動作を変える</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ポリモーフィズムは、同じ名前のメソッドを呼び出しても、オブジェクトの種類に応じて異なる処理が行われることです。先ほどの給与計算では、呼び出す側は<code className="bg-slate-100 px-1 rounded text-sm">s.pay()</code>と書くだけで、月給か日給かを区別していません。<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MDN</a>も、メソッドが同じ名前で、クラスごとに異なる実装を持つことをポリモーフィズムと説明しています。
          </p>
        </section>

        <section id="lang" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">言語によって異なる対応</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Rustの<a href="https://doc.rust-lang.org/book/ch18-01-what-is-oo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式ガイド</a>は、オブジェクト指向の言語が備えるべき機能について、プログラミングの分野で統一された見解はないと述べています。主な言語の扱いを、公式の資料で確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">クラスの継承</th><th className="border border-slate-200 px-3 py-2 text-left">公式の資料での説明</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Java</td><td className="border border-slate-200 px-3 py-2">親は1つまで</td><td className="border border-slate-200 px-3 py-2"><a href="https://docs.oracle.com/javase/tutorial/java/concepts/inheritance.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">各クラスが持てる直接の親クラスは1つ</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">複数の親を持てる</td><td className="border border-slate-200 px-3 py-2"><a href="https://docs.python.org/ja/3/tutorial/classes.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">多重継承の形式もサポートしている</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby</td><td className="border border-slate-200 px-3 py-2">親は1つまで</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.ruby-lang.org/en/documentation/ruby-from-other-languages/to-ruby-from-python/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">多重継承の代わりにミックスインを使う</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2">クラスとプロトタイプ</td><td className="border border-slate-200 px-3 py-2"><a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">プロトタイプの仕組みで継承に近い動作を実現する</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Go</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://go.dev/doc/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">オブジェクト指向かという問いに「はい、かつ、いいえ」と回答。型の階層はない</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Rust</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://doc.rust-lang.org/book/ch18-01-what-is-oo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">構造体に親のデータと処理を継承させる方法はない</a></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">公式の資料の内容を当サイトが要約しました（確認日：2026年12月31日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            GoやRustのように継承を持たない言語も、広く使われています。オブジェクト指向を学ぶ際は、継承の書き方だけでなく、データを隠すことと、共通の呼び出し方を決めることも重視すると、ほかの言語にも応用できます。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">継承で起きやすい失敗</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「正方形は長方形の一種だから、長方形を継承する」という設計は、自然に見えて問題を起こす例として知られています。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`class Rectangle {
  protected w = 0; protected h = 0;
  setWidth(w: number) { this.w = w; }
  setHeight(h: number) { this.h = h; }
  area() { return this.w * this.h; }
}
class Square extends Rectangle {
  setWidth(w: number) { this.w = this.h = w; }
  setHeight(h: number) { this.w = this.h = h; }
}
function resize(r: Rectangle) { r.setWidth(5); r.setHeight(4); return r.area(); }
console.log(resize(new Rectangle()), resize(new Square()));`}</code></pre>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`20 16`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            幅を5、高さを4にする処理なので、面積は20になるはずです。しかし正方形では、高さを変えると幅も変わるため、16になりました。実行前の検査でもエラーは出ません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            継承を使う前に、「親のクラスが使われる場所で、子のクラスに置き換えても正しく動くか」を確認する必要があります。成り立たない場合は、継承ではなく、別のオブジェクトを部品として持たせる方法（コンポジション）を検討します。
          </p>
        </section>

        <section id="learn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習の進め方と転職での見られ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">基本情報技術者試験のシラバス</a>では、オブジェクト指向プログラミングのほか、オブジェクト指向設計の用語例として、カプセル化、継承、多相性、設計原則（SOLID）などが挙げられています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>1つの言語で、クラスの定義とオブジェクトの作成を練習する</li>
            <li>条件分岐が増えたコードを、クラスに分けて書き直す</li>
            <li>変更前と変更後で、修正した場所の数を比べる</li>
            <li>よく使われる設計の型（デザインパターン）を、必要になったものから学ぶ</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接では、用語の定義だけでなく、「なぜクラスに分けたのか」「分けない方がよいのはどのような場合か」を説明できると、設計の経験が伝わります。書き直したコードを<Link href="/knowledge/portfolio/" className="text-blue-600 hover:underline">ポートフォリオ</Link>に載せる場合は、変更の理由も添えることをおすすめします。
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
            <li>Oracle「Object-Oriented Programming Concepts」：<a href="https://docs.oracle.com/javase/tutorial/java/concepts/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.oracle.com/javase/tutorial/java/concepts/index.html</a></li>
            <li>Oracle「What Is Inheritance?」：<a href="https://docs.oracle.com/javase/tutorial/java/concepts/inheritance.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.oracle.com/javase/tutorial/java/concepts/inheritance.html</a></li>
            <li>Python公式チュートリアル「クラス」：<a href="https://docs.python.org/ja/3/tutorial/classes.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/tutorial/classes.html</a></li>
            <li>Ruby公式「To Ruby From Python」：<a href="https://www.ruby-lang.org/en/documentation/ruby-from-other-languages/to-ruby-from-python/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ruby-lang.org/en/documentation/ruby-from-other-languages/to-ruby-from-python/</a></li>
            <li>MDN「オブジェクト指向プログラミング」：<a href="https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming</a></li>
            <li>Go公式FAQ：<a href="https://go.dev/doc/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://go.dev/doc/faq</a></li>
            <li>The Rust Programming Language「Characteristics of Object-Oriented Languages」：<a href="https://doc.rust-lang.org/book/ch18-01-what-is-oo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doc.rust-lang.org/book/ch18-01-what-is-oo.html</a></li>
            <li>IPA「基本情報技術者試験 シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Pythonのオブジェクト指向", href: "/knowledge/python-oop/" },
              { name: "Javaとは", href: "/knowledge/java/" },
              { name: "技術的負債とは", href: "/knowledge/technical-debt/" },
              { name: "コーディング規約とは", href: "/knowledge/coding-conventions/" },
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
