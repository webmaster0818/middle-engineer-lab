import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "フレームワークとは？ライブラリとの違い・種類一覧とサポート期限を公式情報で解説【2026年】";
const DESCRIPTION =
  "フレームワークとは、アプリケーションの共通の骨組みをまとめた開発用のソフトウェアです。ライブラリとの違いをPythonの実行例で示し、Laravel・Django・Rails・Spring Boot・Angular・Next.jsのサポート期限と利用率を公式情報で一覧にしました。";
const URL = "/knowledge/framework/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "フレームワークの意味" },
  { id: "library", label: "ライブラリとの違い（実行例つき）" },
  { id: "types", label: "フレームワークの種類と言語別の一覧" },
  { id: "support", label: "主要6種のサポート期限（2026年12月29日時点）" },
  { id: "usage", label: "フレームワーク・Web技術の利用率" },
  { id: "merit", label: "使うメリットと注意点" },
  { id: "choose", label: "選び方と学ぶ順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "フレームワークとは簡単に言うと何ですか？",
    a: "アプリケーションの骨組みです。共通の機能と処理の流れがあらかじめ用意されており、開発者は決められた場所に固有の処理を書き加えます。",
  },
  {
    q: "フレームワークとライブラリの違いは何ですか？",
    a: "処理の流れを決める側が違います。ライブラリは自分のコードから呼び出して使い、フレームワークは登録した自分のコードを呼び出します。",
  },
  {
    q: "Reactはフレームワークですか？",
    a: "公式サイトはReactをライブラリと説明しています。Reactを使ってアプリケーション全体を作るフレームワークにはNext.jsなどがあります。",
  },
  {
    q: "フレームワークとプログラミング言語はどちらを先に学ぶべきですか？",
    a: "言語の基本文法を先に学ぶ方法をおすすめします。フレームワークは言語の機能を使って書かれているため、基礎が分かっていると、エラーの原因を調べやすくなります。",
  },
  {
    q: "フレームワークのサポートが切れるとどうなりますか？",
    a: "動作がすぐに止まるわけではありませんが、新しく見つかった脆弱性の修正が原則として提供されなくなります。期限前に後継の版へ更新する計画が必要です。",
  },
];

export default function FrameworkPage() {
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
          { name: "フレームワークとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">フレームワークとは？ライブラリとの違い・種類・サポート期限を解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】フレームワークとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>フレームワークとは、アプリケーションに共通する構造と機能をまとめた、開発の骨組みとなるソフトウェアです。開発者は、決められた場所に自社サービス固有の処理を書き加えて完成させます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ライブラリとの違いは、処理の流れを決める側です。ライブラリは自分のコードから呼び出し、フレームワークは自分のコードを呼び出します</li>
              <li>・Web開発では、PHPのLaravel、PythonのDjango、RubyのRuby on Rails、JavaのSpring Boot、JavaScriptのNext.jsなどがあります</li>
              <li>・版ごとにサポート期限があり、本記事で確認した6つでは、最新版の公開から無償の修正が終わるまでの期間は約1〜2年です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、ソフトウェア開発で使うフレームワークをご説明します。ビジネスの「3C分析」「PDCA」のように、考え方の枠組みを指してフレームワークと呼ぶ場合もあります。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "IPA「基本情報技術者試験 シラバス Ver.1.9.2」",
            "Laravel・Django・Ruby on Rails・Spring・Angular・Next.js の公式サイト",
            "Martin Fowler「Inversion Of Control」",
            "Stack Overflow「2025 Developer Survey」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">フレームワークの意味</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPA（情報処理推進機構）の基本情報技術者試験のシラバスは、開発フレームワークを「アプリケーションソフトウェアの標準構造の実装に使われるクラスやライブラリの集まり」と説明しています。多くのアプリケーションに共通する部品と、その組み立て方をまとめたものといえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式サイトの説明も、骨組みを提供する点で共通しています。Laravelの公式ドキュメントは、Webフレームワークを「アプリケーションを作るための構造と出発点を提供するもの」としています。Ruby on Railsの公式ガイドは、開発者が始めるときに必要なものをあらかじめ想定して作ることで、少ないコードで開発できると述べています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Webアプリケーションの場合、フレームワークが用意する主な機能は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ルーティング：URLごとに、実行する処理を割り当てる</li>
            <li>テンプレート：データを埋め込んで画面のHTMLを作る</li>
            <li>データベースの操作：プログラムの書き方でデータを読み書きする</li>
            <li>認証・セキュリティ：ログインの管理や、代表的な攻撃への対策</li>
            <li>テスト・開発用のコマンド：雛形の作成や動作確認を行う</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">用意されている範囲は製品ごとに異なります。</p>
        </section>

        <section id="library" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ライブラリとの違い（実行例つき）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソフトウェア技術者のマーティン・ファウラー氏は、フレームワークとライブラリを分ける重要な点として「制御の反転（Inversion of Control）」を挙げています。ライブラリは自分のコードから呼び出す関数の集まりで、処理が終わると自分のコードに戻ります。フレームワークでは、決められた場所に自分のコードを差し込み、フレームワーク側がそれを呼び出します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">比較する点</th><th className="border border-slate-200 px-3 py-2 text-left">ライブラリ</th><th className="border border-slate-200 px-3 py-2 text-left">フレームワーク</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">処理の流れを決める側</td><td className="border border-slate-200 px-3 py-2">自分のコード</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">使い方</td><td className="border border-slate-200 px-3 py-2">必要なときに呼び出す</td><td className="border border-slate-200 px-3 py-2">決められた場所に処理を書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ファイルの置き方・命名</td><td className="border border-slate-200 px-3 py-2">自由に決められる</td><td className="border border-slate-200 px-3 py-2">規約が用意されていることが多い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">後からの入れ替え</td><td className="border border-slate-200 px-3 py-2">呼び出し箇所を直せば替えやすい</td><td className="border border-slate-200 px-3 py-2">全体の構造に関わるため、影響が大きい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">例</td><td className="border border-slate-200 px-3 py-2">React、NumPy、jQuery</td><td className="border border-slate-200 px-3 py-2">Next.js、Django、Laravel、Ruby on Rails</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            違いを確かめるために、数行の小さなフレームワークを作り、当サイトで実行しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# ライブラリ：自分のコードが主役。必要なときに関数を呼び出す
import json
def main():
    data = json.loads('{"name": "佐藤"}')   # 呼ぶ順番は自分で決める
    print("ライブラリ:", data["name"])

# フレームワーク：枠組みが主役。登録した関数が呼び出される
class MiniFramework:
    def __init__(self):
        self.routes = {}
    def route(self, path):                   # 差し込み口
        def register(func):
            self.routes[path] = func
            return func
        return register
    def run(self, requests):                 # 全体の流れは枠組みが持つ
        for path in requests:
            func = self.routes.get(path)
            print("フレームワーク:", path, "→", func() if func else "404 Not Found")

app = MiniFramework()

@app.route("/")
def index():
    return "トップページ"

@app.route("/users")
def users():
    return "ユーザー一覧"

main()
app.run(["/", "/users", "/admin"])`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`ライブラリ: 佐藤
フレームワーク: / → トップページ
フレームワーク: /users → ユーザー一覧
フレームワーク: /admin → 404 Not Found`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            ライブラリの例では、main関数の中で json.loads を呼ぶ順番を自分で決めています。フレームワークの例では、index と users の関数を登録しただけで、呼び出しているのは MiniFramework の run です。登録のないURLに「404 Not Found」を返す処理も、骨組みの側が受け持っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Reactは「画面を作るライブラリ」と公式が説明しており、Reactを使ってアプリケーション全体を作るフレームワークがNext.jsです。詳しくは<Link href="/knowledge/react/" className="text-blue-600 hover:underline">Reactとは</Link>をご覧ください。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フレームワークの種類と言語別の一覧</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">フレームワーク</th><th className="border border-slate-200 px-3 py-2 text-left">公式サイトでの位置付け</th><th className="border border-slate-200 px-3 py-2 text-left">関連ページ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">PHP</td><td className="border border-slate-200 px-3 py-2">Laravel</td><td className="border border-slate-200 px-3 py-2">Webアプリケーションのフレームワーク</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/laravel/" className="text-blue-600 hover:underline">Laravelとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2">Django</td><td className="border border-slate-200 px-3 py-2">Webフレームワーク</td><td className="border border-slate-200 px-3 py-2"><Link href="/skill/django/" className="text-blue-600 hover:underline">Django</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby</td><td className="border border-slate-200 px-3 py-2">Ruby on Rails</td><td className="border border-slate-200 px-3 py-2">Rubyで書かれたWebアプリケーション開発のフレームワーク</td><td className="border border-slate-200 px-3 py-2"><Link href="/skill/rails/" className="text-blue-600 hover:underline">Ruby on Rails</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java</td><td className="border border-slate-200 px-3 py-2">Spring Framework／Spring Boot</td><td className="border border-slate-200 px-3 py-2">Javaの業務アプリケーション向けのプログラミングと設定の仕組み</td><td className="border border-slate-200 px-3 py-2"><Link href="/skill/spring/" className="text-blue-600 hover:underline">Spring</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">TypeScript・JavaScript</td><td className="border border-slate-200 px-3 py-2">Angular</td><td className="border border-slate-200 px-3 py-2">Webフレームワーク</td><td className="border border-slate-200 px-3 py-2"><Link href="/skill/angular/" className="text-blue-600 hover:underline">Angular</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">TypeScript・JavaScript</td><td className="border border-slate-200 px-3 py-2">Next.js</td><td className="border border-slate-200 px-3 py-2">フルスタックのWebアプリケーションを作るReactのフレームワーク</td><td className="border border-slate-200 px-3 py-2"><Link href="/skill/nextjs/" className="text-blue-600 hover:underline">Next.js</Link></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            このほかに、画面の見た目を整えるCSSフレームワーク、スマートフォンアプリ向け、機械学習向けのフレームワークもあります。Windows向けの開発基盤については<Link href="/knowledge/dotnet-framework/" className="text-blue-600 hover:underline">.NET Frameworkとは</Link>でご説明しています。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要6種のサポート期限（2026年12月29日時点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            フレームワークは、版ごとに修正の提供期限が決まっています。期限を過ぎた版には、原則としてセキュリティ上の修正が提供されません。各公式サイトの情報を当サイトで一覧にしました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">フレームワーク</th><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">通常の修正の期限</th><th className="border border-slate-200 px-3 py-2 text-left">セキュリティ修正などの期限</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Laravel</td><td className="border border-slate-200 px-3 py-2">13</td><td className="border border-slate-200 px-3 py-2">2027年7〜9月</td><td className="border border-slate-200 px-3 py-2">2028年3月17日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Laravel</td><td className="border border-slate-200 px-3 py-2">12</td><td className="border border-slate-200 px-3 py-2">2026年8月13日（終了）</td><td className="border border-slate-200 px-3 py-2">2027年2月24日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Django</td><td className="border border-slate-200 px-3 py-2">6.1</td><td className="border border-slate-200 px-3 py-2">2027年4月</td><td className="border border-slate-200 px-3 py-2">2027年12月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Django</td><td className="border border-slate-200 px-3 py-2">5.2（長期サポート版）</td><td className="border border-slate-200 px-3 py-2">2025年12月3日（終了）</td><td className="border border-slate-200 px-3 py-2">2028年4月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby on Rails</td><td className="border border-slate-200 px-3 py-2">8.1</td><td className="border border-slate-200 px-3 py-2">2027年7月1日</td><td className="border border-slate-200 px-3 py-2">2027年10月10日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby on Rails</td><td className="border border-slate-200 px-3 py-2">8.0</td><td className="border border-slate-200 px-3 py-2">2027年1月31日</td><td className="border border-slate-200 px-3 py-2">2027年1月31日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Spring Boot</td><td className="border border-slate-200 px-3 py-2">4.2</td><td className="border border-slate-200 px-3 py-2">2027年12月31日</td><td className="border border-slate-200 px-3 py-2">2028年12月31日（有償サポート）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Spring Boot</td><td className="border border-slate-200 px-3 py-2">4.0</td><td className="border border-slate-200 px-3 py-2">2026年12月31日</td><td className="border border-slate-200 px-3 py-2">2027年12月31日（有償サポート）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Angular</td><td className="border border-slate-200 px-3 py-2">22</td><td className="border border-slate-200 px-3 py-2">2027年6月</td><td className="border border-slate-200 px-3 py-2">2028年6月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Angular</td><td className="border border-slate-200 px-3 py-2">21</td><td className="border border-slate-200 px-3 py-2">2026年6月3日（終了）</td><td className="border border-slate-200 px-3 py-2">2027年6月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Next.js</td><td className="border border-slate-200 px-3 py-2">16</td><td className="border border-slate-200 px-3 py-2">次のメジャー版の公開まで</td><td className="border border-slate-200 px-3 py-2">公開（2025年10月21日）から2年</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Next.js</td><td className="border border-slate-200 px-3 py-2">15</td><td className="border border-slate-200 px-3 py-2">終了（保守期間中）</td><td className="border border-slate-200 px-3 py-2">2027年1月31日（延長後の期限）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各フレームワークの公式サイト（確認日：2026年12月29日）。Spring Bootの「通常の修正の期限」は、無償のオープンソース版のサポート終了日です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Rails 8.0、Next.js 15、Laravel 12、無償版のSpring Boot 4.0は、確認日から約2か月以内に期限を迎えます。使っている版が該当する場合は、更新の計画を確認する必要があります。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フレームワーク・Web技術の利用率</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年の開発者調査では、過去1年間に使って開発したWebフレームワーク・技術を複数回答で尋ねています。回答者は23,678人です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">分類（当サイトの整理）</th><th className="border border-slate-200 px-3 py-2 text-right">利用率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Node.js</td><td className="border border-slate-200 px-3 py-2">実行環境</td><td className="border border-slate-200 px-3 py-2 text-right">48.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">React</td><td className="border border-slate-200 px-3 py-2">ライブラリ</td><td className="border border-slate-200 px-3 py-2 text-right">44.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">jQuery</td><td className="border border-slate-200 px-3 py-2">ライブラリ</td><td className="border border-slate-200 px-3 py-2 text-right">23.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Next.js</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">20.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Express</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">19.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ASP.NET Core</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">19.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Angular</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">18.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Vue.js</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">17.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">FastAPI</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">14.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Spring Boot</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">14.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Flask</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">14.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Django</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">12.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Laravel</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">8.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Ruby on Rails</td><td className="border border-slate-200 px-3 py-2">フレームワーク</td><td className="border border-slate-200 px-3 py-2 text-right">5.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Stack Overflow「2025 Developer Survey」（全回答者）。主な項目を抜粋しています。世界の開発者を対象とした調査で、日本の求人数の順位を示すものではありません。</p>
        </section>

        <section id="merit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使うメリットと注意点</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">メリット</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>共通の機能を一から作らずに済み、開発の期間を短くしやすい</li>
            <li>ファイルの置き方や書き方がそろい、複数人で分担・引き継ぎがしやすい</li>
            <li>広く知られた攻撃への対策が標準で用意されている場合がある</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">注意点</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>規約と独自の用語を覚える必要がある</li>
            <li>想定された使い方から外れる処理は、かえって手間がかかる場合がある</li>
            <li>版の更新に合わせた改修が続くため、サポート期限を前提に計画する必要がある</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ページ数の少ないサイトや、一度だけ使う小さなプログラムでは、フレームワークを使わないほうが簡単な場合もあります。古い版を使い続ける影響は<Link href="/knowledge/technical-debt/" className="text-blue-600 hover:underline">技術的負債とは</Link>でご説明しています。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選び方と学ぶ順番</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>作るものと、応募したい求人で使われている言語を決める</li>
            <li>その言語の基本文法と、HTTP・データベースの基礎を学ぶ</li>
            <li>公式のチュートリアルで、一覧・登録・編集・削除のある小さなアプリを作る</li>
            <li>サポート期限を確認し、期限の残っている版で作り直しや更新を経験する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の応募書類では、フレームワークの名前だけでなく、使った版、担当した機能、更新の経験まで書くと、経験の範囲が伝わりやすくなります。書き方は<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「基本情報技術者試験（レベル2）シラバス Ver.1.9.2」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
            <li>Martin Fowler「Inversion Of Control」：<a href="https://martinfowler.com/bliki/InversionOfControl.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://martinfowler.com/bliki/InversionOfControl.html</a></li>
            <li>Laravel「Installation」：<a href="https://laravel.com/docs/13.x" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x</a></li>
            <li>Laravel「Release Notes（Support Policy）」：<a href="https://laravel.com/docs/13.x/releases" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laravel.com/docs/13.x/releases</a></li>
            <li>Django「Download（Supported Versions）」：<a href="https://www.djangoproject.com/download/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.djangoproject.com/download/</a></li>
            <li>Ruby on Rails「Getting Started with Rails」：<a href="https://guides.rubyonrails.org/getting_started.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://guides.rubyonrails.org/getting_started.html</a></li>
            <li>Ruby on Rails「Maintenance policy」：<a href="https://rubyonrails.org/maintenance" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://rubyonrails.org/maintenance</a></li>
            <li>Spring「Spring Framework」：<a href="https://spring.io/projects/spring-framework" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://spring.io/projects/spring-framework</a></li>
            <li>Spring「Spring Boot（サポート期間）」：<a href="https://spring.io/projects/spring-boot" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://spring.io/projects/spring-boot</a></li>
            <li>Angular「Versioning and releases」：<a href="https://angular.dev/reference/releases" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://angular.dev/reference/releases</a></li>
            <li>Next.js「Support Policy」：<a href="https://nextjs.org/support-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nextjs.org/support-policy</a></li>
            <li>React 公式サイト：<a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://react.dev/</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Reactとは", href: "/knowledge/react/" },
              { name: "Laravelとは", href: "/knowledge/laravel/" },
              { name: "ミドルウェアとは", href: "/knowledge/middleware/" },
              { name: "人気プログラミング言語", href: "/knowledge/popular-languages/" },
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
