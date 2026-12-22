import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Javaとは？特徴・できることと、JDK 25〜27の変更点・サポート期限を公式資料で解説【2026年】";
const DESCRIPTION =
  "Javaの意味と特徴を言語仕様の原文で確認し、JVMで動く仕組み、できること、LTSのサポート期限をご説明します。JDK 25〜27の新機能を正式版と試験段階に分けて集計し、バージョンの選び方も整理しました。";
const URL = "/knowledge/java/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "feature", label: "Javaの特徴" },
  { id: "jvm", label: "Javaが動く仕組み（JVM）" },
  { id: "hello", label: "最初のプログラム" },
  { id: "version", label: "JDK 25〜27の変更点" },
  { id: "support", label: "サポート期限とバージョンの選び方" },
  { id: "usage", label: "Javaの利用率と転職での見られ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "JavaとJavaScriptは同じですか？",
    a: "別の言語です。名前は似ていますが、仕様を決める団体も、動く仕組みも異なります。",
  },
  {
    q: "Javaは無料で使えますか？",
    a: "OpenJDKとして、GPLというライセンスの無料の版が公開されています。OracleのJDKは版によって利用条件が異なるため、業務で使う場合はライセンスを確認してください。",
  },
  {
    q: "Javaの最新バージョンはいくつですか？",
    a: "2026年12月23日時点の最新版はJDK 27（2026年9月15日公開）です。長期サポート版の最新はJava 25です。",
  },
  {
    q: "Javaはもう古い言語ですか？",
    a: "6か月ごとに新しい版が出ており、2026年9月のJDK 27では耐量子暗号に関する対応も加わりました。一方で、古い版のまま使われているシステムもあるため、求人ではバージョンの確認が大切です。",
  },
];

export default function JavaPage() {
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
          { name: "Javaとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Javaとは？特徴・できることと、バージョンの選び方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Javaとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Javaは、汎用的で、並行処理に対応した、クラスベースのオブジェクト指向プログラミング言語です（Java言語仕様 Java SE 25版の説明の要旨）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・書いたプログラムは「バイトコード」に変換され、Java仮想マシン（JVM）の上で動きます。同じプログラムを、異なるOSで動かしやすい設計です</li>
              <li>・最新版はJDK 27（2026年9月15日公開）、長期サポート版（LTS）の最新はJava 25です</li>
              <li>・Java 17の通常サポート（Premier Support）は2026年9月が期限とされており、既存システムでは延長サポートか移行の検討時期に入っています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            Javaは、企業の業務システムやWebサービスのサーバー側で長く使われてきた言語です。本記事では、言語仕様と開発元の公開資料をもとに、特徴と現在のバージョンを整理します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            名前の似たJavaScriptは別の言語です。違いは<Link href="/knowledge/java-javascript/" className="text-blue-600 hover:underline">JavaとJavaScriptの違い</Link>、転職市場での評価は<Link href="/skill/java/" className="text-blue-600 hover:underline">Javaエンジニアの転職ガイド</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "Oracle「The Java Language Specification」「The Java Virtual Machine Specification」（Java SE 25）",
            "OpenJDK（JDK 25・26・27、JEP 512）",
            "Oracle「Java SE Support Roadmap」",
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

        <section id="feature" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Javaの特徴</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">特徴</th><th className="border border-slate-200 px-3 py-2 text-left">言語仕様の説明（要旨）</th><th className="border border-slate-200 px-3 py-2 text-left">開発での意味</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">強い静的型付け</td><td className="border border-slate-200 px-3 py-2">コンパイル時に検出できる誤りと、実行時に起きる誤りを明確に区別する</td><td className="border border-slate-200 px-3 py-2">型の間違いに、動かす前に気付きやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自動メモリ管理</td><td className="border border-slate-200 px-3 py-2">ガベージコレクションなどにより、メモリの解放を自動で行う</td><td className="border border-slate-200 px-3 py-2">CやC++のような解放の誤りを避けられる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">安全性</td><td className="border border-slate-200 px-3 py-2">配列の範囲を確認しないアクセスなど、安全でない構文を含まない</td><td className="border border-slate-200 px-3 py-2">想定外の動作を起こしにくい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CやC++との関係</td><td className="border border-slate-200 px-3 py-2">関連はあるが構成は大きく異なり、多くの要素を省いている</td><td className="border border-slate-200 px-3 py-2">CやC++の経験者は、書き方に共通点を見つけやすい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Oracle「The Java Language Specification, Java SE 25 Edition」第1章。右の列は当サイトの説明です。</p>
        </section>

        <section id="jvm" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Javaが動く仕組み（JVM）</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ソースコード（.java）を書く</li>
            <li>コンパイラ（javac）が、機械に依存しないバイトコード（.class）に変換する</li>
            <li>各OS用のJVMが、バイトコードを読み込んで実行する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            Java仮想マシン仕様は「JVMはJava言語については何も知らず、classファイルという形式だけを知っている」と説明しています。そのため、classファイルの形に変換できる言語であれば、Java以外の言語もJVMで動かせます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この仕組みは、バージョンの食い違いを調べるときにも役立ちます。classファイルには番号が付いていて、古いJVMは新しい番号のファイルを実行できません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">Javaのバージョン</th><th className="border border-slate-200 px-3 py-2 text-right">classファイルの番号（major version）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Java 8</td><td className="border border-slate-200 px-3 py-2 text-right">52</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java 11</td><td className="border border-slate-200 px-3 py-2 text-right">55</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java 17</td><td className="border border-slate-200 px-3 py-2 text-right">61</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java 21</td><td className="border border-slate-200 px-3 py-2 text-right">65</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Java 25</td><td className="border border-slate-200 px-3 py-2 text-right">69</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Oracle「The Java Virtual Machine Specification, Java SE 25 Edition」表1.2-A。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            たとえば「class file version 65.0」と書かれたエラーは、Java 21向けに作られたプログラムを、より古いJavaで動かそうとしたことを示す手がかりになります。
          </p>
        </section>

        <section id="hello" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">最初のプログラム</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Java 25から、短いプログラムをより簡単に書けるようになりました（JEP 512）。次の2つは、どちらも画面に「Hello, World!」と表示します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">従来の書き方</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Java 25からの書き方</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`void main() {
    IO.println("Hello, World!");
}`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：OpenJDK「JEP 512: Compact Source Files and Instance Main Methods」の例をもとに記載しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、業務のシステムでは従来の書き方が多く残っています。新しい書き方で入門し、クラスを使う従来の書き方も読めるようにしておくことをおすすめします。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">JDK 25〜27の変更点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Javaは6か月ごとに新しい版が出ます。OpenJDKの公開ページに掲載された変更項目（JEP）を、当サイトが正式版と試験段階に分けて数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">公開日</th><th className="border border-slate-200 px-3 py-2 text-right">変更項目</th><th className="border border-slate-200 px-3 py-2 text-right">うち正式</th><th className="border border-slate-200 px-3 py-2 text-right">うち試験段階</th><th className="border border-slate-200 px-3 py-2 text-left">主な正式の変更</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">JDK 25（LTS）</td><td className="border border-slate-200 px-3 py-2">2025年9月16日</td><td className="border border-slate-200 px-3 py-2 text-right">18件</td><td className="border border-slate-200 px-3 py-2 text-right">12件</td><td className="border border-slate-200 px-3 py-2 text-right">6件</td><td className="border border-slate-200 px-3 py-2">短いソースファイル、Scoped Values、32ビットx86版の削除</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JDK 26</td><td className="border border-slate-200 px-3 py-2">2026年3月17日</td><td className="border border-slate-200 px-3 py-2 text-right">10件</td><td className="border border-slate-200 px-3 py-2 text-right">5件</td><td className="border border-slate-200 px-3 py-2 text-right">5件</td><td className="border border-slate-200 px-3 py-2">HTTPクライアントのHTTP/3対応、Applet APIの削除</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JDK 27</td><td className="border border-slate-200 px-3 py-2">2026年9月15日</td><td className="border border-slate-200 px-3 py-2 text-right">9件</td><td className="border border-slate-200 px-3 py-2 text-right">4件</td><td className="border border-slate-200 px-3 py-2 text-right">5件</td><td className="border border-slate-200 px-3 py-2">TLS 1.3の耐量子ハイブリッド鍵交換、G1を全環境で既定のガベージコレクターに</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：OpenJDK「JDK 25」「JDK 26」「JDK 27」（2026年12月23日確認）。Preview・Incubator・Experimentalと書かれた項目を「試験段階」としました。件数は当サイトの集計です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>変更項目の3〜6割は試験段階です。</strong>試験段階の機能は後の版で変わることがあるため、新機能の記事を読むときは、正式版かどうかを確認してください。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サポート期限とバージョンの選び方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">LTS版</th><th className="border border-slate-200 px-3 py-2 text-left">公開</th><th className="border border-slate-200 px-3 py-2 text-left">通常サポート（Premier）</th><th className="border border-slate-200 px-3 py-2 text-left">延長サポート（Extended）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Java 8</td><td className="border border-slate-200 px-3 py-2">2014年3月</td><td className="border border-slate-200 px-3 py-2">2022年3月</td><td className="border border-slate-200 px-3 py-2">2030年12月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java 11</td><td className="border border-slate-200 px-3 py-2">2018年9月</td><td className="border border-slate-200 px-3 py-2">2023年9月</td><td className="border border-slate-200 px-3 py-2">2032年1月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java 17</td><td className="border border-slate-200 px-3 py-2">2021年9月</td><td className="border border-slate-200 px-3 py-2">2026年9月以降</td><td className="border border-slate-200 px-3 py-2">2029年9月以降</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java 21</td><td className="border border-slate-200 px-3 py-2">2023年9月</td><td className="border border-slate-200 px-3 py-2">2028年9月以降</td><td className="border border-slate-200 px-3 py-2">2031年9月以降</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Java 25</td><td className="border border-slate-200 px-3 py-2">2025年9月</td><td className="border border-slate-200 px-3 py-2">2030年9月以降</td><td className="border border-slate-200 px-3 py-2">2033年9月以降</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java 29（予定）</td><td className="border border-slate-200 px-3 py-2">2027年9月</td><td className="border border-slate-200 px-3 py-2">2032年9月以降</td><td className="border border-slate-200 px-3 py-2">2035年9月以降</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Oracle「Oracle Java SE Support Roadmap」（2026年12月23日確認）。Oracleの有償サポートの期限です。「以降」は、同ページに「Or later」の注記があるものです。ほかの会社が配布するJDKの期限は、それぞれ異なります。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>新しく学ぶ方・新規の開発</strong>：LTSの最新版であるJava 25が基本の選択肢です</li>
            <li><strong>既存のシステム</strong>：使っているフレームワークの対応版を確認してから選びます</li>
            <li><strong>JDK 26・27</strong>：LTSではなく、次の版が出るまでの約6か月で通常サポートが終わります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            利用条件にも注意が必要です。OracleのJDK 21は、2026年10月20日以降の更新版のライセンスが、Java 8や11と同じ「Java SE OTN License」に変わりました。Oracleは、これまでと同じ緩やかな条件で使い続けたい場合は、JDK 25以降に移るよう案内しています。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Javaの利用率と転職での見られ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年調査では、Javaを使う人の割合は次のとおりでした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">回答者</th><th className="border border-slate-200 px-3 py-2 text-right">Javaの利用率</th><th className="border border-slate-200 px-3 py-2 text-right">参考：Python</th><th className="border border-slate-200 px-3 py-2 text-right">参考：C#</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全回答者（31,771人）</td><td className="border border-slate-200 px-3 py-2 text-right">29.4％</td><td className="border border-slate-200 px-3 py-2 text-right">57.9％</td><td className="border border-slate-200 px-3 py-2 text-right">27.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職業として開発する人</td><td className="border border-slate-200 px-3 py-2 text-right">29.6％</td><td className="border border-slate-200 px-3 py-2 text-right">54.8％</td><td className="border border-slate-200 px-3 py-2 text-right">29.9％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">学習中の人</td><td className="border border-slate-200 px-3 py-2 text-right">40.8％</td><td className="border border-slate-200 px-3 py-2 text-right">71.8％</td><td className="border border-slate-200 px-3 py-2 text-right">23.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Stack Overflow「2025 Developer Survey」（複数回答・世界の開発者が対象）。日本の求人の割合を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人では、言語の名前だけでなく「Javaのバージョン」と「フレームワーク」を確認することをおすすめします。Java 8のまま保守するのか、21や25に移行するのかで、身に付く経験が変わるためです。資格で基礎を示したい場合は、<Link href="/cert/oracle-java-silver/" className="text-blue-600 hover:underline">Oracle認定Javaプログラマ Silver</Link>があります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Java言語仕様 Java SE 25 第1章（英語）：<a href="https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.oracle.com/javase/specs/jls/se25/html/jls-1.html</a></li>
            <li>Java仮想マシン仕様 Java SE 25 第1章（英語）：<a href="https://docs.oracle.com/javase/specs/jvms/se25/html/jvms-1.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.oracle.com/javase/specs/jvms/se25/html/jvms-1.html</a></li>
            <li>OpenJDK「JDK Project」（英語）：<a href="https://openjdk.org/projects/jdk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://openjdk.org/projects/jdk/</a></li>
            <li>OpenJDK「JDK 25」（英語）：<a href="https://openjdk.org/projects/jdk/25/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://openjdk.org/projects/jdk/25/</a></li>
            <li>OpenJDK「JDK 26」（英語）：<a href="https://openjdk.org/projects/jdk/26/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://openjdk.org/projects/jdk/26/</a></li>
            <li>OpenJDK「JDK 27」（英語）：<a href="https://openjdk.org/projects/jdk/27/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://openjdk.org/projects/jdk/27/</a></li>
            <li>OpenJDK「JEP 512」（英語）：<a href="https://openjdk.org/jeps/512" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://openjdk.org/jeps/512</a></li>
            <li>Oracle「Java SE Support Roadmap」（英語）：<a href="https://www.oracle.com/java/technologies/java-se-support-roadmap.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/java/technologies/java-se-support-roadmap.html</a></li>
            <li>Stack Overflow「2025 Developer Survey」（英語）：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "JavaとJavaScriptの違い", href: "/knowledge/java-javascript/" },
              { name: "Javaエンジニアの転職ガイド", href: "/skill/java/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "Oracle認定Javaプログラマ Silver", href: "/cert/oracle-java-silver/" },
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
