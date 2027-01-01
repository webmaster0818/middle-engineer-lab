import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "MVCモデルとは？3つの役割と処理の流れを、動く小さなWebアプリのコードで解説【2027年】";
const DESCRIPTION =
  "MVCモデルの意味と、モデル・ビュー・コントローラーの役割を説明します。同じデータをHTMLとJSONで返す小さなWebアプリの実行結果、RailsやDjangoでの呼び方の違い、よくある設計の失敗も整理します。";
const URL = "/knowledge/mvc-model/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "roles", label: "モデル・ビュー・コントローラーの役割" },
  { id: "flow", label: "処理の流れ" },
  { id: "example", label: "動く例：同じデータを2種類の形で返す" },
  { id: "benefit", label: "MVCに分ける利点と注意点" },
  { id: "framework", label: "フレームワークによる呼び方の違い" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "MVCモデルの「モデル」と、データモデルは同じ意味ですか？",
    a: "異なります。「MVCモデル」は設計の考え方全体の呼び方です。その中の「Model」はデータと業務の規則を受け持つ部分で、データモデルはデータの構造を表したものを指します。",
  },
  {
    q: "MVCとフレームワークの違いは何ですか？",
    a: "MVCは分け方の考え方で、フレームワークは開発の土台となるソフトウェアです。Ruby on Railsのように、MVCの考え方を採用したフレームワークがあります。",
  },
  {
    q: "ReactはMVCですか？",
    a: "Reactは、画面の部品を作るためのライブラリです。MVCでいえば主に表示に当たる範囲を扱い、データの保存や業務の規則は、ほかの仕組みと組み合わせます。",
  },
  {
    q: "データベースの処理はどこに書きますか？",
    a: "MVCではモデルの側に書きます。規模が大きい場合は、モデルの中をさらに、業務の規則とデータベースの操作に分けることがあります。",
  },
];

export default function MvcModelPage() {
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
          { name: "MVCモデルとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">MVCモデルとは？3つの役割と処理の流れを、動く小さなWebアプリのコードで解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】MVCモデルとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>MVCモデルとは、アプリケーションのコードを、モデル（Model：データと業務の規則）、ビュー（View：表示）、コントローラー（Controller：操作の受け付けと橋渡し）の3つに分ける設計の考え方です。画面の変更と業務の規則の変更を、別々に行いやすくなります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・3つのうち、モデルはビューにもコントローラーにも依存しない作りにします</li>
              <li>・当サイトの実行例では、モデルを変えずに、HTMLとJSONの2種類の表示を返せました</li>
              <li>・Djangoでは、一般にコントローラーと呼ばれる部分を「ビュー」と呼びます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            MVCは、特定の製品や言語の名前ではありません。Ruby on Rails、ASP.NET Core MVC、Spring Web MVCなど、複数の言語の<Link href="/knowledge/framework/" className="text-blue-600 hover:underline">フレームワーク</Link>で採用されています。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "Microsoft Learn、Ruby on Rails Guides、Django公式文書、Spring Framework公式文書",
            "実行例は、当サイトがNode.js 25.8.0で2027年1月2日に実行",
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

        <section id="roles" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">モデル・ビュー・コントローラーの役割</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">部分</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">会員登録の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">モデル</td><td className="border border-slate-200 px-3 py-2">データの管理と、業務の規則</td><td className="border border-slate-200 px-3 py-2">メールアドレスの重複を調べ、会員を保存する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ビュー</td><td className="border border-slate-200 px-3 py-2">データの見せ方</td><td className="border border-slate-200 px-3 py-2">登録画面、完了画面、エラーの表示</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コントローラー</td><td className="border border-slate-200 px-3 py-2">操作を受け付け、モデルを呼び出し、ビューを選ぶ</td><td className="border border-slate-200 px-3 py-2">送信された内容をモデルに渡し、結果に合う画面を選ぶ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            役割の分け方は、Microsoftの<a href="https://learn.microsoft.com/ja-jp/aspnet/core/mvc/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ASP.NET Core MVCの概要</a>とRuby on Railsの<a href="https://guides.rubyonrails.org/getting_started.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式ガイド</a>の説明に沿っています。Microsoftの資料は、ビューとコントローラーはモデルに依存するが、モデルはどちらにも依存しない点を、分ける利点の1つに挙げています。
          </p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">処理の流れ</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>利用者が、ブラウザでボタンを押す</li>
            <li>コントローラーが、送られた内容を受け取る</li>
            <li>コントローラーが、モデルに処理を依頼する</li>
            <li>モデルが、規則を確かめ、データを保存または取得する</li>
            <li>コントローラーが、結果に合うビューを選ぶ</li>
            <li>ビューが、データを画面の形にして返す</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            ブラウザとサーバーの間の通信を含む全体の流れは、<Link href="/knowledge/web-app-mechanism/" className="text-blue-600 hover:underline">Webアプリの仕組み</Link>で説明しています。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">動く例：同じデータを2種類の形で返す</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            やることの一覧を表示・追加するWebアプリを、Node.jsで作りました。フレームワークは使わず、3つの役割に分けています。主要な部分は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`// モデル：データと規則
const Model = {
  all: () => tasks,
  add(title) {
    const t = (title ?? '').trim();
    if (!t) throw new Error('件名を入力してください');
    if (t.length > 20) throw new Error('件名は20文字以内です');
    tasks.push({ id: tasks.length + 1, title: t, done: false });
  },
};
// ビュー：見せ方（HTML用とJSON用）
const HtmlView = { list: ts => \`<ul>\${ts.map(t => \`<li>\${e(t.title)}</li>\`).join('')}</ul>\` };
const JsonView = { list: ts => JSON.stringify(ts) };
// コントローラー：受け付けと橋渡し
function controller(req, body) {
  const v = req.headers.accept === 'application/json' ? JsonView : HtmlView;
  try {
    if (req.method === 'POST') Model.add(new URLSearchParams(body).get('title'));
    return [200, v.list(Model.all())];
  } catch (err) { return [400, v.error(err.message)]; }
}`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">説明のため、エラーの表示、完了の印、サーバーを起動する部分を省いています。<code className="bg-slate-100 px-1 rounded text-sm">e</code>は、記号を安全な形に変える関数です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            サーバーを起動し、4種類の要求を送った結果は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要求</th><th className="border border-slate-200 px-3 py-2 text-left">返ってきた内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">一覧（ブラウザ向け）</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">&lt;ul&gt;&lt;li&gt;済 設計書を読む&lt;/li&gt;&lt;/ul&gt;</code></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一覧（JSONを希望）</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">[&#123;"id":1,"title":"設計書を読む","done":true&#125;]</code></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">空の件名を追加（ブラウザ向け）</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">&lt;p&gt;件名を入力してください&lt;/p&gt;</code>（状態コード400）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">空の件名を追加（JSONを希望）</td><td className="border border-slate-200 px-3 py-2"><code className="bg-slate-100 px-1 rounded text-sm">&#123;"error":"件名を入力してください"&#125;</code>（状態コード400）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            件名の規則は、モデルの1か所だけに書いています。表示の形が2種類あっても、同じ規則が働きました。また、サーバーや画面を通さずに<code className="bg-slate-100 px-1 rounded text-sm">Model.add</code>だけを呼び出し、21文字の件名で「件名は20文字以内です」というエラーになることも確認できました。規則のテストを、画面と切り離して行えます。
          </p>
        </section>

        <section id="benefit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">MVCに分ける利点と注意点</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">変更の内容</th><th className="border border-slate-200 px-3 py-2 text-left">主に直す場所</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">一覧の色や並べ方を変える</td><td className="border border-slate-200 px-3 py-2">ビュー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">件名を30文字まで認める</td><td className="border border-slate-200 px-3 py-2">モデル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スマホアプリ向けにJSONで返す</td><td className="border border-slate-200 px-3 py-2">ビューの追加と、コントローラー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新しいURLを追加する</td><td className="border border-slate-200 px-3 py-2">コントローラー</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、3つに分けるとファイルの数が増えます。数十行の小さなプログラムでは、分けないほうが読みやすい場合もあります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">よくある失敗：コントローラーに処理を集めすぎる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            入力の確認、料金の計算、保存をすべてコントローラーに書くと、同じ処理を別の画面で使えず、テストも難しくなります。<a href="https://learn.microsoft.com/ja-jp/aspnet/core/mvc/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Microsoftの資料</a>も、コントローラーを複雑にしすぎないよう、業務の規則をコントローラーから出してモデルに含めることを勧めています。
          </p>
        </section>

        <section id="framework" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フレームワークによる呼び方の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">フレームワーク</th><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">データと規則</th><th className="border border-slate-200 px-3 py-2 text-left">表示</th><th className="border border-slate-200 px-3 py-2 text-left">操作の受け付け</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby on Rails</td><td className="border border-slate-200 px-3 py-2">Ruby</td><td className="border border-slate-200 px-3 py-2">Model</td><td className="border border-slate-200 px-3 py-2">View</td><td className="border border-slate-200 px-3 py-2">Controller</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ASP.NET Core MVC</td><td className="border border-slate-200 px-3 py-2">C#</td><td className="border border-slate-200 px-3 py-2">Model</td><td className="border border-slate-200 px-3 py-2">View</td><td className="border border-slate-200 px-3 py-2">Controller</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Spring Web MVC</td><td className="border border-slate-200 px-3 py-2">Java</td><td className="border border-slate-200 px-3 py-2">Model</td><td className="border border-slate-200 px-3 py-2">View</td><td className="border border-slate-200 px-3 py-2">Controller</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Django</td><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">Model</td><td className="border border-slate-200 px-3 py-2">Template</td><td className="border border-slate-200 px-3 py-2">View</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            Djangoの<a href="https://docs.djangoproject.com/ja/5.2/faq/general/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の説明</a>によると、Djangoのビューは「どのデータを見せるか」を書く部分で、「どのように見せるか」はテンプレートが受け持ちます。そのため、MTV（Model・Template・View）と呼んでもよいとしています。コントローラーに当たるのは、URLの設定に従って処理を振り分けるフレームワーク自体だと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職や異動で使うフレームワークが変わるときは、用語ではなく「データと規則」「表示」「受け付け」のどれに当たるかで対応させると、理解しやすくなります。Ruby on Railsを使う仕事は<Link href="/skill/rails/" className="text-blue-600 hover:underline">Railsエンジニアの転職ガイド</Link>で説明しています。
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
            <li>Microsoft「ASP.NET Core MVCの概要」：<a href="https://learn.microsoft.com/ja-jp/aspnet/core/mvc/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/aspnet/core/mvc/overview</a></li>
            <li>Ruby on Rails Guides「Getting Started with Rails」：<a href="https://guides.rubyonrails.org/getting_started.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://guides.rubyonrails.org/getting_started.html</a></li>
            <li>Django「FAQ: 一般的な質問」：<a href="https://docs.djangoproject.com/ja/5.2/faq/general/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.djangoproject.com/ja/5.2/faq/general/</a></li>
            <li>Spring Framework「Spring Web MVC」：<a href="https://docs.spring.io/spring-framework/reference/web/webmvc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.spring.io/spring-framework/reference/web/webmvc.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Webアプリの仕組み", href: "/knowledge/web-app-mechanism/" },
              { name: "フレームワークとは", href: "/knowledge/framework/" },
              { name: "オブジェクト指向とは", href: "/knowledge/object-oriented/" },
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
