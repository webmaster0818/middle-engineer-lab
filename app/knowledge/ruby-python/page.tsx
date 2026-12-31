import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "RubyとPythonの比較｜文法・用途・利用率の違いを、同じ処理の実行結果で解説【2026年】";
const DESCRIPTION =
  "RubyとPythonの違いを、用途、利用率、サポート期限、文法で比較します。同じ処理を両方の言語で実行した結果から、0や空文字の判定など、書き換えるときに間違えやすい点と、目的別の選び方を解説します。";
const URL = "/knowledge/ruby-python/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "RubyとPythonの比較表" },
  { id: "same", label: "同じ処理を書いた例" },
  { id: "pitfall", label: "書き換えるときに間違えやすい違い" },
  { id: "web", label: "Web開発での違い" },
  { id: "support", label: "サポート期限の違い" },
  { id: "choose", label: "目的別の選び方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "RubyとPythonは、どちらが簡単ですか？",
    a: "どちらも短いコードで書ける言語で、難しさに大きな差があるとはいえません。Pythonは字下げで範囲を示すため書き方がそろいやすく、Rubyは同じ処理を複数の書き方で表せる特徴があります。",
  },
  {
    q: "Rubyは将来なくなりますか？",
    a: "2026年12月25日に4.1.0が公開されており、開発は続いています。一方、2025年の開発者調査での利用率は6.4％で、Pythonとは差があります。長く使う言語として選ぶ場合は、希望する企業の採用状況もあわせて確認してください。",
  },
  {
    q: "RubyからPythonへ転向できますか？",
    a: "文法の共通点が多いため、基本は短期間で学べると考えられます。条件式での0や空文字の扱い、引数の初期値の扱いなど、結果が変わる部分を先に確認すると、間違いを減らせます。",
  },
  {
    q: "RubyでAIの開発はできますか？",
    a: "AIのサービスをAPIで呼び出す機能であれば、Rubyでも作れます。モデルの学習やデータ分析が中心の場合は、ライブラリの多いPythonが選ばれています。",
  },
  {
    q: "両方を学ぶ必要はありますか？",
    a: "最初から両方を学ぶ必要はありません。1つの言語で、設計、テスト、公開までを経験してから、仕事で必要になった段階で広げる方法が効率的です。",
  },
];

export default function RubyPythonPage() {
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
          { name: "RubyとPythonの比較" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">RubyとPythonの比較：文法・用途・利用率の違いを、同じ処理の実行結果で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】RubyとPythonの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>RubyとPythonは、どちらも短いコードで書ける動的型付けの言語です。RubyはRuby on Railsを使ったWeb開発、PythonはAI・データ分析、自動化、Web開発と幅広く使われています。AIやデータ分析を目指す場合はPython、Railsを使う企業で働きたい場合はRubyが候補になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・2025年の開発者調査では、過去1年に使った人の割合は、Pythonが57.9％、Rubyが6.4％でした</li>
              <li>・文法は似ていますが、0や空文字を条件式に使うと、判定が逆になります</li>
              <li>・Webフレームワークは、RubyではRuby on Rails、PythonではDjango・FastAPI・Flaskなどが使われています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事のコードは、当サイトがRuby 4.0.10とPython 3.14.2で実行しました。各言語の転職市場は、<Link href="/skill/ruby/" className="text-blue-600 hover:underline">Rubyエンジニアの転職ガイド</Link>と<Link href="/skill/python/" className="text-blue-600 hover:underline">Pythonエンジニアの転職ガイド</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "Ruby公式・Python公式・Ruby on Rails公式",
            "Stack Overflow「2025 Developer Survey」",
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

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">RubyとPythonの比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Ruby</th><th className="border border-slate-200 px-3 py-2 text-left">Python</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">主な用途</td><td className="border border-slate-200 px-3 py-2">Web開発（Ruby on Rails）</td><td className="border border-slate-200 px-3 py-2">AI・データ分析、自動化、Web開発</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">型の扱い</td><td className="border border-slate-200 px-3 py-2">動的型付け</td><td className="border border-slate-200 px-3 py-2">動的型付け（型ヒントを書ける）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブロックの表し方</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">end</code>や波かっこ</td><td className="border border-slate-200 px-3 py-2">字下げ（インデント）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最新の安定版</td><td className="border border-slate-200 px-3 py-2">4.1.0（2026年12月25日公開）</td><td className="border border-slate-200 px-3 py-2">3.15.3（2026年12月8日公開）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用率（全回答者）</td><td className="border border-slate-200 px-3 py-2">6.4％</td><td className="border border-slate-200 px-3 py-2">57.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用率（職業として開発する人）</td><td className="border border-slate-200 px-3 py-2">6.9％</td><td className="border border-slate-200 px-3 py-2">54.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用率（学習中の人）</td><td className="border border-slate-200 px-3 py-2">3.7％</td><td className="border border-slate-200 px-3 py-2">71.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">最新版は<a href="https://www.ruby-lang.org/ja/downloads/branches/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Ruby公式</a>と<a href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Python公式</a>、利用率は<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Stack Overflowの2025年開発者調査</a>によります（確認日：2026年12月31日）。利用率は、過去1年に本格的に使った言語を複数回答で尋ねた結果です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この調査は世界の開発者を対象としたもので、日本の求人数の比率を示すものではありません。RubyもPythonも、公式サイトの資料を日本語で読めます。
          </p>
        </section>

        <section id="same" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ処理を書いた例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            商品のうち単価が1,000円以上のものを表示し、すべての合計金額を求めるプログラムを、両方の言語で書きました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Ruby</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`orders = [
  { item: "本", price: 1200, qty: 2 },
  { item: "ペン", price: 150, qty: 10 },
  { item: "机", price: 9800, qty: 1 }
]

def total(orders)
  orders.sum { |o| o[:price] * o[:qty] }
end

orders
  .select { |o| o[:price] >= 1000 }
  .each { |o| puts "#{o[:item]}: #{o[:price] * o[:qty]}円" }
puts "合計: #{total(orders)}円"`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Python</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`orders = [
    {"item": "本", "price": 1200, "qty": 2},
    {"item": "ペン", "price": 150, "qty": 10},
    {"item": "机", "price": 9800, "qty": 1},
]

def total(orders):
    return sum(o["price"] * o["qty"] for o in orders)

for o in orders:
    if o["price"] >= 1000:
        print(f"{o['item']}: {o['price'] * o['qty']}円")
print(f"合計: {total(orders)}円")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらも、次のとおり同じ結果になりました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`本: 2400円
机: 9800円
合計: 13700円`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            Rubyは、<code className="bg-slate-100 px-1 rounded text-sm">select</code>や<code className="bg-slate-100 px-1 rounded text-sm">each</code>のように、データに対する処理をつなげて書く形がよく使われます。関数の最後の値がそのまま戻り値になるため、<code className="bg-slate-100 px-1 rounded text-sm">return</code>も省略できます。Pythonは、<code className="bg-slate-100 px-1 rounded text-sm">for</code>や<code className="bg-slate-100 px-1 rounded text-sm">if</code>と字下げで処理の範囲を示し、戻り値には<code className="bg-slate-100 px-1 rounded text-sm">return</code>を書きます。
          </p>
        </section>

        <section id="pitfall" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書き換えるときに間違えやすい違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            見た目が似ているため、片方の言語の感覚で書くと、エラーが出ないまま結果が変わることがあります。同じ意味に見えるコードを両方で実行しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認した内容</th><th className="border border-slate-200 px-3 py-2 text-left">Ruby</th><th className="border border-slate-200 px-3 py-2 text-left">Python</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">条件式での0</td><td className="border border-slate-200 px-3 py-2">真</td><td className="border border-slate-200 px-3 py-2">偽</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">条件式での空文字・空の配列</td><td className="border border-slate-200 px-3 py-2">真</td><td className="border border-slate-200 px-3 py-2">偽</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3つの要素の配列で、6番目を読む</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">nil</code>を返す</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">IndexError</code>になる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7÷2（整数どうし）</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">7/2</code>は3</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">7/2</code>は3.5、<code className="bg-slate-100 px-1 rounded text-sm">7//2</code>は3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">関数で戻り値の指定を省略する</td><td className="border border-slate-200 px-3 py-2">最後の値を返す</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">None</code>を返す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">引数の初期値に空の配列を指定し、2回呼んで追加する</td><td className="border border-slate-200 px-3 py-2">要素は1つ</td><td className="border border-slate-200 px-3 py-2">要素は2つ（前回の内容が残る）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">別の変数に入れた文字列へ追記する（<code className="bg-slate-100 px-1 rounded text-sm">&lt;&lt;</code>と<code className="bg-slate-100 px-1 rounded text-sm">+=</code>）</td><td className="border border-slate-200 px-3 py-2">元の変数も変わる</td><td className="border border-slate-200 px-3 py-2">元の変数は変わらない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">整数の型にメソッドを追加する</td><td className="border border-slate-200 px-3 py-2">追加できる</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">TypeError</code>になる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実行結果（2026年12月31日、Ruby 4.0.10・Python 3.14.2。いずれもWebAssembly版をNode.js上で実行）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            特に注意が必要なのは、条件式の判定です。Rubyで偽になるのは<code className="bg-slate-100 px-1 rounded text-sm">false</code>と<code className="bg-slate-100 px-1 rounded text-sm">nil</code>だけです。Pythonでは、<a href="https://docs.python.org/ja/3/builtins/stdtypes.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">数値の0や空の文字列、空のリストなども偽</a>とみなされます。在庫数が0かどうかを<code className="bg-slate-100 px-1 rounded text-sm">if</code>で判定する処理は、Rubyへ書き換えると、0でも「在庫あり」になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、文字列の「3」と数値の4を足す処理は、どちらの言語でも<code className="bg-slate-100 px-1 rounded text-sm">TypeError</code>になりました。<a href="https://www.ruby-lang.org/en/documentation/ruby-from-other-languages/to-ruby-from-python/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Ruby公式の移行ガイド</a>も、共通点として、どちらも強い動的型付けであることを挙げています。
          </p>
        </section>

        <section id="web" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Web開発での違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">フレームワーク</th><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-right">利用率（全回答者）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">FastAPI</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2 text-right">14.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Flask</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2 text-right">14.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Django</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2 text-right">12.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby on Rails</td><td className="border border-slate-200 px-3 py-2">Ruby</td><td className="border border-slate-200 px-3 py-2 text-right">5.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Stack Overflowの2025年開発者調査</a>のWebフレームワークと技術の項目より。複数回答です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://rubyonrails.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Ruby on Railsの公式サイト</a>は、画面の表示、データベースの更新、メールの送受信、時間のかかる処理の予約などを、1つにまとめて提供すると説明しています。決まった構成に沿って、少人数で一通りの機能を作りたい場合に向いています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonでは、管理画面などを備えたDjangoと、必要な機能を選んで組み合わせるFlask、APIの開発に使われるFastAPIのように、目的に応じて選びます。AIのモデルとWebの画面を同じ言語で作れる点は、Pythonの利点です。フレームワークの詳細は<Link href="/knowledge/framework/" className="text-blue-600 hover:underline">フレームワークとは</Link>で比較しています。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サポート期限の違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">Rubyのバージョン</th><th className="border border-slate-200 px-3 py-2 text-left">終了日</th><th className="border border-slate-200 px-3 py-2 text-left">Pythonのバージョン</th><th className="border border-slate-200 px-3 py-2 text-left">終了時期</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">4.1</td><td className="border border-slate-200 px-3 py-2">未定</td><td className="border border-slate-200 px-3 py-2">3.15</td><td className="border border-slate-200 px-3 py-2">2031年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4.0</td><td className="border border-slate-200 px-3 py-2">未定</td><td className="border border-slate-200 px-3 py-2">3.14</td><td className="border border-slate-200 px-3 py-2">2030年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3.4</td><td className="border border-slate-200 px-3 py-2">未定</td><td className="border border-slate-200 px-3 py-2">3.13</td><td className="border border-slate-200 px-3 py-2">2029年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3.3</td><td className="border border-slate-200 px-3 py-2">2027年3月31日（見込み）</td><td className="border border-slate-200 px-3 py-2">3.12</td><td className="border border-slate-200 px-3 py-2">2028年10月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3.2</td><td className="border border-slate-200 px-3 py-2">2026年4月1日（終了）</td><td className="border border-slate-200 px-3 py-2">3.11</td><td className="border border-slate-200 px-3 py-2">2027年10月</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://www.ruby-lang.org/ja/downloads/branches/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Ruby公式</a>・<a href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Python公式</a>の掲載内容です（確認日：2026年12月31日）。同じ行のバージョンに対応関係はありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Rubyは、2024年から2026年まで、毎年12月25日に新しい安定版が公開されました。Pythonは、毎年10月に新しい版を公開し、約5年間サポートします。どちらの言語でも、古い版を使い続けている企業では、移行の作業が発生します。求人を確認するときは、使用しているバージョンと更新の方針を質問すると、開発環境の状態が分かります。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">目的別の選び方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-left">候補</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">AI・機械学習・データ分析に関わる</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">関連するライブラリが多い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務の自動化を行う</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">表計算やファイル処理のライブラリを使える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby on Railsを使う企業で働く</td><td className="border border-slate-200 px-3 py-2">Ruby</td><td className="border border-slate-200 px-3 py-2">既存のサービスの開発に参加しやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Webサービスを1人で一通り作る</td><td className="border border-slate-200 px-3 py-2">どちらも可</td><td className="border border-slate-200 px-3 py-2">Ruby on RailsとDjangoが、必要な機能を備えている</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">初めてプログラミングを学ぶ</td><td className="border border-slate-200 px-3 py-2">目的に合わせる</td><td className="border border-slate-200 px-3 py-2">作りたいものの情報が多い言語を選ぶ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            すでに片方の言語で実務の経験がある場合は、もう一方の基本的な文法は学びやすいといえます。ただし、実務で差が出るのは、文法よりもフレームワークやテストの知識です。転職を目的に学ぶ場合は、希望する地域と職種の求人を検索し、求められる言語と経験年数を確認してから決めることをおすすめします。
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
            <li>Ruby公式「Ruby ブランチごとのメンテナンス状況」：<a href="https://www.ruby-lang.org/ja/downloads/branches/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ruby-lang.org/ja/downloads/branches/</a></li>
            <li>Ruby公式「To Ruby From Python」：<a href="https://www.ruby-lang.org/en/documentation/ruby-from-other-languages/to-ruby-from-python/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ruby-lang.org/en/documentation/ruby-from-other-languages/to-ruby-from-python/</a></li>
            <li>Ruby公式「Rubyとは」：<a href="https://www.ruby-lang.org/ja/about/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ruby-lang.org/ja/about/</a></li>
            <li>Python公式「Download Python」：<a href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.python.org/downloads/</a></li>
            <li>Python公式ドキュメント「組み込み型」：<a href="https://docs.python.org/ja/3/builtins/stdtypes.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/builtins/stdtypes.html</a></li>
            <li>Ruby on Rails公式サイト：<a href="https://rubyonrails.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://rubyonrails.org/</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "フレームワークとは", href: "/knowledge/framework/" },
              { name: "PHPとJavaScriptの違い", href: "/knowledge/php-javascript/" },
              { name: "Webアプリの開発言語", href: "/knowledge/webapp-languages/" },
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
