import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "単体テストと結合テストの違いとは？目的・担当者・見つかる不具合を実行例で比較【2026年】";
const DESCRIPTION =
  "単体テストは部品を1つずつ、結合テストは部品どうしをつないで確かめるテストです。JSTQBのシラバスにもとづく5つのテストレベルの違いと、単体テストがすべて合格しても結合テストで不具合が見つかる例を、Pythonの実行結果で説明します。";
const URL = "/knowledge/unit-vs-integration-test/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "単体テストと結合テストの比較表" },
  { id: "levels", label: "テスト工程の全体像：5つのテストレベル" },
  { id: "example", label: "単体テストが合格しても結合テストで失敗する例" },
  { id: "stub", label: "スタブとドライバの違い" },
  { id: "balance", label: "単体テストと結合テストの配分" },
  { id: "career", label: "転職や実務で確認される点" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "単体テストと結合テストはどちらを先に行いますか？",
    a: "通常は単体テストを先に行います。部品の誤りを先に取り除いておくと、結合テストで失敗したときに、つなぎ方に原因を絞りやすくなるためです。",
  },
  {
    q: "結合テストとシステムテストの違いは何ですか？",
    a: "結合テストは部品や他のシステムとの受け渡しに、システムテストはシステム全体の動きや性能に焦点を当てます。",
  },
  {
    q: "単体テストは誰が行いますか？",
    a: "JSTQBのシラバスは、通常は開発担当者が開発環境で行うと説明しています。プロジェクトによっては、別の担当者が行う場合もあります。",
  },
  {
    q: "単体テストを省略して、結合テストだけでもよいですか？",
    a: "小さなプログラムでは結合テストで多くを確かめられる場合もあります。ただし、条件の組み合わせが増えると、結合テストだけですべてを確かめることは難しくなります。",
  },
  {
    q: "UTとITは何の略ですか？",
    a: "UTはUnit Test（単体テスト）、ITはIntegration Test（結合テスト）の略です。ITは情報技術の略と紛らわしいため、文書では正式な名称を併記すると誤解を防げます。",
  },
];

export default function UnitVsIntegrationTestPage() {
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
          { name: "単体テストと結合テストの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">単体テストと結合テストの違いとは？目的・担当者・見つかる不具合を実行例で比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】単体テストと結合テストの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>単体テストは関数やクラスなどの部品を1つずつ確かめるテストで、結合テストは部品どうしをつないだときの受け渡しが正しいかを確かめるテストです。通常は、単体テスト、結合テストの順に進めます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・JSTQBのシラバスでは、単体テストは「コンポーネントテスト」、結合テストは「統合テスト」と呼ばれます</li>
              <li>・単体テストは部品の中の計算や条件の誤りを、結合テストは部品をつなぐ順序や値の受け渡しの誤りを見つけます</li>
              <li>・本記事の例では、単体テストの3件がすべて合格したあとも、結合テストで送料の計算の誤りが見つかりました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            用語や担当の分け方は、会社やプロジェクトによって異なります。実際の開発では、プロジェクトのテスト計画書の定義を確認してください。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "JSTQB「テスト技術者資格制度 Foundation Level シラバス Version 2023V4.0.J02」",
            "テストの実行結果は、当サイトが作成したプログラムで確認しました。",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">単体テストと結合テストの比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">単体テスト</th><th className="border border-slate-200 px-3 py-2 text-left">結合テスト</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">JSTQBでの名称</td><td className="border border-slate-200 px-3 py-2">コンポーネントテスト（ユニットテスト）</td><td className="border border-slate-200 px-3 py-2">コンポーネント統合テスト、システム統合テスト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">確かめる対象</td><td className="border border-slate-200 px-3 py-2">関数、クラス、モジュールなどの部品</td><td className="border border-slate-200 px-3 py-2">部品どうし、または他のシステムとのインターフェースと相互の処理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">見つけやすい不具合</td><td className="border border-slate-200 px-3 py-2">条件式の誤り、境界の値の扱い、計算の誤り</td><td className="border border-slate-200 px-3 py-2">呼び出す順序、値の単位や形式の食い違い、連携先の扱いの誤り</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な担当</td><td className="border border-slate-200 px-3 py-2">通常は開発担当者が、開発環境で行います</td><td className="border border-slate-200 px-3 py-2">部品間は開発担当者、他のシステムとの連携はテストチームなど、範囲によって分かれます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">必要な準備</td><td className="border border-slate-200 px-3 py-2">テスト用のフレームワーク、呼び出し先の代わりになるスタブ</td><td className="border border-slate-200 px-3 py-2">つなぐ部品、連携先またはその代わり、データベースなどの環境</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">不具合の原因の特定</td><td className="border border-slate-200 px-3 py-2">対象が小さいため、特定しやすい</td><td className="border border-slate-200 px-3 py-2">関係する部品が多く、調べる範囲が広くなります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">名称、対象、担当はJSTQB「Foundation Level シラバス Version 2023V4.0.J02」をもとに、見つけやすい不具合などは当サイトが整理しました。</p>
        </section>

        <section id="levels" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">テスト工程の全体像：5つのテストレベル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JSTQBのシラバスは、テストの段階を5つのテストレベルに分けています。現場で使われる呼び方との対応は、おおむね次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">JSTQBのテストレベル</th><th className="border border-slate-200 px-3 py-2 text-left">焦点</th><th className="border border-slate-200 px-3 py-2 text-left">現場での呼び方の例</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">コンポーネントテスト</td><td className="border border-slate-200 px-3 py-2">部品を単独で確かめる</td><td className="border border-slate-200 px-3 py-2">単体テスト、UT</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">コンポーネント統合テスト</td><td className="border border-slate-200 px-3 py-2">部品の間のインターフェースと相互の処理</td><td className="border border-slate-200 px-3 py-2">結合テスト、内部結合テスト、IT</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">システムテスト</td><td className="border border-slate-200 px-3 py-2">システム全体の動きと能力</td><td className="border border-slate-200 px-3 py-2">システムテスト、総合テスト、ST</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">システム統合テスト</td><td className="border border-slate-200 px-3 py-2">他のシステムや外部サービスとのインターフェース</td><td className="border border-slate-200 px-3 py-2">外部結合テスト、連携テスト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">受け入れテスト</td><td className="border border-slate-200 px-3 py-2">利用者の業務の要求を満たし、導入の準備ができているか</td><td className="border border-slate-200 px-3 py-2">受け入れテスト、UAT</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JSTQB「Foundation Level シラバス」2.2.1。右端の列は当サイトの整理で、会社によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「結合テスト」という言葉は、部品どうしの結合だけを指す場合と、外部のシステムとの連携まで含む場合があります。引き継ぎや見積もりの際は、範囲を最初に確認しておくと認識の違いを防げます。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">単体テストが合格しても結合テストで失敗する例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            買い物の合計金額を計算するプログラムを例にします。仕様は次の2つです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>商品の合計が5,000円以上のとき、10％を割り引く</li>
            <li>送料は500円。商品の合計が5,000円以上のときは無料とする</li>
          </ul>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`def discount(total):
    """5,000円以上で10%引き"""
    if total > 5000:
        return total * 90 // 100
    return total

def shipping(total):
    """5,000円未満は送料500円"""
    return 0 if total >= 5000 else 500

def checkout(prices):
    total = discount(sum(prices))
    return total + shipping(total)`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">単体テストで見つかる誤り</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            割引と送料の関数を、1つずつ確かめます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from price import discount, shipping

def test_discount_large():
    assert discount(6000) == 5400

def test_discount_boundary():
    assert discount(5000) == 4500

def test_shipping():
    assert shipping(4999) == 500
    assert shipping(5000) == 0`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行すると、3件のうち1件が失敗しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`    def test_discount_boundary():
>       assert discount(5000) == 4500
E       assert 5000 == 4500

FAILED test_unit.py::test_discount_boundary - assert 5000 == 4500
1 failed, 2 passed in 0.01s`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            原因は、「5,000円以上」とすべき条件が「5,000円より大きい」になっていたことです。total &gt; 5000をtotal &gt;= 5000に直すと、3件とも合格します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">結合テストで見つかる誤り</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            次に、割引と送料をつないだ会計の処理を確かめます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from price import checkout

def test_checkout_no_discount():
    assert checkout([1000, 2000]) == 3500

def test_checkout_free_shipping():
    # 商品の合計5,200円は送料無料の対象
    assert checkout([3000, 2200]) == 4680`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            割引の条件を直したあとに実行しても、次の1件が失敗しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`    def test_checkout_free_shipping():
        # 商品の合計5,200円は送料無料の対象
>       assert checkout([3000, 2200]) == 4680
E       assert 5180 == 4680

FAILED test_integration.py::test_checkout_free_shipping - assert 5180 == 4680
1 failed, 4 passed in 0.01s`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            商品の合計は5,200円なので、仕様では送料が無料です。しかし、会計の処理は割引後の4,680円を送料の関数に渡していたため、500円が加算されました。割引と送料の関数はどちらも正しく、つなぎ方だけが誤っています。このような不具合は、部品を1つずつ確かめる単体テストでは見つかりません。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトで実行した結果です（Python 3.9.6、pytest 8.4.2）。出力は、該当する行を抜粋しました。</p>
        </section>

        <section id="stub" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">スタブとドライバの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            つなぐ相手がまだ完成していない場合は、代わりになる部品を用意します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">使う場面</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">スタブ</td><td className="border border-slate-200 px-3 py-2">テスト対象から呼び出される部品の代わり</td><td className="border border-slate-200 px-3 py-2">上位の部品から順につなぐトップダウンの統合</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ドライバ</td><td className="border border-slate-200 px-3 py-2">テスト対象を呼び出す部品の代わり</td><td className="border border-slate-200 px-3 py-2">下位の部品から順につなぐボトムアップの統合</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            すべての部品を一度につなぐ方法は、ビッグバンと呼ばれます。準備は少なくて済みますが、不具合が起きたときに原因の範囲を絞りにくくなります。
          </p>
        </section>

        <section id="balance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">単体テストと結合テストの配分</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらか一方だけでは足りません。次の考え方で分担すると、重複を減らせます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>条件の組み合わせや境界の値は、実行が速く原因を特定しやすい単体テストで細かく確かめます</li>
            <li>結合テストでは、部品の間で値が正しく渡るか、代表的な流れが仕様どおりかに絞ります</li>
            <li>どちらも自動化し、変更のたびに実行します。JSTQBのシラバスも、コンポーネントテストとコンポーネント統合テストは自動化してCIに含めるべきとしています</li>
            <li>不具合が見つかったら、同じ誤りを防ぐテストを、見つけられる最も小さい範囲に追加します</li>
          </ul>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職や実務で確認される点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接や職務経歴書でテストの経験を伝える際は、「テストを担当した」だけでなく、範囲と工夫を具体的に示すと伝わりやすくなります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>担当した段階（単体、結合、システムなど）と、テスト対象の規模</li>
            <li>テストの設計から行ったのか、手順書に沿った実行が中心だったのか</li>
            <li>使ったツール、自動化した範囲、見つけた不具合の例</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            テストの担当から開発に移る方法は<Link href="/career/tester-to-developer/" className="text-blue-600 hover:underline">テスター/QAから開発者への転職</Link>、工程全体は<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>JSTQB「シラバス（学習事項）・用語集」：<a href="https://www.jstqb.jp/syllabus/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jstqb.jp/syllabus/</a></li>
            <li>JSTQB「Foundation Level シラバス Version 2023V4.0.J02」：<a href="https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "システムエンジニアとは", href: "/knowledge/se/" },
              { name: "SE用語集", href: "/knowledge/se-glossary/" },
              { name: "コーディングテスト対策", href: "/knowledge/coding-test/" },
              { name: "テスター/QAから開発者への転職", href: "/career/tester-to-developer/" },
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
