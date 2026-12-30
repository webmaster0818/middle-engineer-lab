import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Androidアプリの開発言語はどれを選ぶ？Kotlin・Java・Dartなど6つの選択肢を公式情報で比較【2026年】";
const DESCRIPTION =
  "Androidアプリの開発言語は、新しく作るならKotlinが第一候補です。Kotlin・Java・C++・Dart・JavaScript・C#の違いを、Googleの公式の対応表と開発者調査で比較し、目的別の選び方を整理します。";
const URL = "/knowledge/android-app-languages/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "Androidアプリを作れる主な言語の一覧" },
  { id: "kotlin-java", label: "KotlinとJavaの違い（公式の対応表）" },
  { id: "native", label: "C・C++を使う場面" },
  { id: "cross", label: "iPhone版も作る場合の選択肢" },
  { id: "usage", label: "開発者調査で見る各言語の利用率" },
  { id: "choose", label: "目的別の選び方" },
  { id: "start", label: "開発を始める前に確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Androidアプリの開発言語は、KotlinとJavaのどちらがよいですか？",
    a: "新しく作る場合はKotlinをおすすめします。Googleが、Androidアプリを作るならKotlinから始めるよう案内しており、推奨される画面作成の仕組みもKotlinを前提としています。",
  },
  {
    q: "PythonでAndroidアプリは作れますか？",
    a: "Pythonに対応した外部のツールを使う方法はありますが、Androidの公式ドキュメントが挙げる言語には含まれていません。Pythonをサーバー側で使い、アプリの画面はKotlinやFlutterで作る方法もあります。",
  },
  {
    q: "JavaのAndroidアプリは、すぐにKotlinへ書き直す必要がありますか？",
    a: "必要ありません。KotlinとJavaは同じアプリの中で相互に呼び出せます。新しく作る画面や、改修する部分から順に移す方法があります。",
  },
  {
    q: "Dartだけを学べばAndroid開発の仕事に就けますか？",
    a: "Flutterを使う企業であれば対象になります。ただし、OSに固有の機能を扱う場面ではKotlinやSwiftの知識が必要になることがあるため、求人の条件を確認してください。",
  },
  {
    q: "開発に必要な費用はどのくらいですか？",
    a: "言語とAndroid Studioは無料で使えます。Google Playで公開する場合は、1回限り25米ドルの登録料がかかります。パソコンや確認用の端末の費用は別に必要です。",
  },
];

export default function AndroidAppLanguagesPage() {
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
          { name: "Androidアプリの開発言語" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Androidアプリの開発言語はどれを選ぶ？Kotlin・Java・Dartなど6つの選択肢を比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Androidアプリの開発言語</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Android専用のアプリを新しく作る場合は、Kotlinが第一候補です。Googleは、Androidアプリを作るなら「Kotlinから始める」よう公式に案内しています。iPhone版も同時に作りたい場合は、DartとFlutter、JavaScriptとReact Nativeなども選択肢になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Googleの対応表12項目のうち、KotlinはすべてYes、JavaでYesなのは6項目です</li>
              <li>・推奨されている画面作成の仕組み「Jetpack Compose」は、Javaに対応していません</li>
              <li>・Javaで作られた既存のアプリは、全体を書き直さず、少しずつKotlinに移せます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、これからAndroidアプリを作る方と、Android開発への転職を考えている方に向けて、言語の選び方を整理したものです。Kotlinの文法やJavaとの違いは<Link href="/knowledge/kotlin/" className="text-blue-600 hover:underline">Kotlinとは</Link>、アプリの方式の違いは<Link href="/knowledge/native-app/" className="text-blue-600 hover:underline">ネイティブアプリとは</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "Android Developers、Kotlin、Flutter、Dart、React Native、Microsoft Learn、Unityの公式ドキュメント",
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Androidアプリを作れる主な言語の一覧</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">使う仕組み</th><th className="border border-slate-200 px-3 py-2 text-left">iPhone版との共通化</th><th className="border border-slate-200 px-3 py-2 text-left">向いている用途</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Kotlin</td><td className="border border-slate-200 px-3 py-2">Android SDK、Jetpack Compose</td><td className="border border-slate-200 px-3 py-2">Kotlin Multiplatformで可能</td><td className="border border-slate-200 px-3 py-2">Androidアプリの新規開発全般</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java</td><td className="border border-slate-200 px-3 py-2">Android SDK</td><td className="border border-slate-200 px-3 py-2">この仕組みだけでは不可</td><td className="border border-slate-200 px-3 py-2">既存のJavaアプリの保守</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C・C++</td><td className="border border-slate-200 px-3 py-2">Android NDK</td><td className="border border-slate-200 px-3 py-2">処理部分は共通化できる場合があります</td><td className="border border-slate-200 px-3 py-2">ゲームや物理計算など、処理の重い部分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Dart</td><td className="border border-slate-200 px-3 py-2">Flutter</td><td className="border border-slate-200 px-3 py-2">可能</td><td className="border border-slate-200 px-3 py-2">AndroidとiPhoneの画面をまとめて作る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JavaScript・TypeScript</td><td className="border border-slate-200 px-3 py-2">React Native</td><td className="border border-slate-200 px-3 py-2">可能</td><td className="border border-slate-200 px-3 py-2">Reactの経験を生かしてアプリを作る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C#</td><td className="border border-slate-200 px-3 py-2">.NET MAUI、Unity</td><td className="border border-slate-200 px-3 py-2">可能</td><td className="border border-slate-200 px-3 py-2">.NETの経験を生かす、ゲームを作る</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各公式サイトの説明をもとに当サイトが整理しました（2026年12月31日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Androidの公式ドキュメントは、Androidアプリを書ける言語として<a href="https://developer.android.com/guide/components/fundamentals" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Kotlin・Java・C++</a>を挙げています。Dart、JavaScript、C#は、FlutterやReact Nativeなど、別の開発の仕組みを通して使います。
          </p>
        </section>

        <section id="kotlin-java" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">KotlinとJavaの違い（公式の対応表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleは、2019年からAndroid開発を「Kotlinファースト」で進めています。開発ツールの<a href="https://developer.android.com/kotlin/first" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Android Studioは、新しいプロジェクトを標準でKotlinで作成</a>します。Javaも引き続き使えますが、対応の範囲に差があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">Java</th><th className="border border-slate-200 px-3 py-2 text-left">Kotlin</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Android SDKへの対応</td><td className="border border-slate-200 px-3 py-2">Yes</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Android Studioへの対応</td><td className="border border-slate-200 px-3 py-2">Yes</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Lint（コードの検査）</td><td className="border border-slate-200 px-3 py-2">Yes</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ガイド文書</td><td className="border border-slate-200 px-3 py-2">Yes</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">APIの説明文書</td><td className="border border-slate-200 px-3 py-2">Yes</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AndroidX（追加ライブラリ）</td><td className="border border-slate-200 px-3 py-2">Yes</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Kotlin専用のAPI</td><td className="border border-slate-200 px-3 py-2">対象外</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オンラインの学習教材</td><td className="border border-slate-200 px-3 py-2">可能な範囲で対応</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サンプルコード</td><td className="border border-slate-200 px-3 py-2">可能な範囲で対応</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">複数のOSに向けた開発</td><td className="border border-slate-200 px-3 py-2">No</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Jetpack Compose</td><td className="border border-slate-200 px-3 py-2">No</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コンパイラーのプラグイン</td><td className="border border-slate-200 px-3 py-2">No</td><td className="border border-slate-200 px-3 py-2">Yes</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Android Developers「<a href="https://developer.android.com/kotlin/first" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Android’s Kotlin-first approach</a>」の表を当サイトで翻訳しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            差が最も大きいのは画面の作り方です。<a href="https://developer.android.com/compose" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Jetpack Compose</a>は、Googleが推奨する画面作成の仕組みで、Kotlinで書くことを前提としています。Javaだけで開発する場合は、XMLなどを使う従来の方法で画面を作ることになります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            GoogleのGoogle Homeの開発チームでは、新機能の開発をKotlinに移した結果、コードの量が33％、値がないこと（null）による異常終了が30％減ったと紹介されています。1つのチームの事例であり、どのアプリでも同じ効果が出るわけではありません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">Javaを学ぶ必要はあるか</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            新しいアプリを作るだけであれば、Kotlinから始めて問題ありません。ただし、Kotlinは既存のJavaのコードと100％相互に呼び出せるため、1つのアプリに両方の言語が混在することがあります。仕事で長く使われているアプリを担当する場合は、Javaを読めると役立ちます。
          </p>
        </section>

        <section id="native" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">C・C++を使う場面</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Android NDKを使うと、CやC++のコードをアプリに組み込めます。ただし<a href="https://developer.android.com/ndk/guides" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の説明</a>では、多くの初心者には適さないとされています。適した場面として挙げられているのは、次の2つです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ゲームや物理シミュレーションのように、遅延を抑えたい処理や計算量の多い処理がある場合</li>
            <li>自分やほかの開発者が作った、CまたはC++のライブラリを再利用したい場合</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            アプリ全体をC++で作るのではなく、画面はKotlin、重い処理だけをC++とする分け方が一般的な考え方です。
          </p>
        </section>

        <section id="cross" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">iPhone版も作る場合の選択肢</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">仕組み</th><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-left">公式の説明（要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Flutter</td><td className="border border-slate-200 px-3 py-2">Dart</td><td className="border border-slate-200 px-3 py-2">Android、iOS、Web、Windows、macOS、Linuxに配布できます（<a href="https://docs.flutter.dev/reference/supported-platforms" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">対応OSの一覧</a>）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">React Native</td><td className="border border-slate-200 px-3 py-2">JavaScript・TypeScript</td><td className="border border-slate-200 px-3 py-2">Reactを知っている開発者がネイティブアプリを作れます。新規の場合はExpoなどのフレームワークの利用を推奨しています（<a href="https://reactnative.dev/docs/environment-setup" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式ガイド</a>）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Kotlin Multiplatform</td><td className="border border-slate-200 px-3 py-2">Kotlin</td><td className="border border-slate-200 px-3 py-2">処理だけを共通化し、画面はOSごとに作る方法と、画面も共通化する方法を選べます（<a href="https://kotlinlang.org/docs/multiplatform/kmp-overview.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の概要</a>）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">.NET MAUI</td><td className="border border-slate-200 px-3 py-2">C#・XAML</td><td className="border border-slate-200 px-3 py-2">1つのコードからAndroid、iOS、macOS、Windowsのアプリを作れます（<a href="https://learn.microsoft.com/ja-jp/dotnet/maui/what-is-maui" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の概要</a>）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            コードを共通化しても、iPhone版の作業がなくなるわけではありません。OSごとの動作確認、ストアの審査、通知やカメラなどの権限の設定は、それぞれ必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ゲームを作る場合は、C#を使う<a href="https://docs.unity3d.com/6000.0/Documentation/Manual/android.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Unity</a>もAndroidに対応しています。画面の部品が中心の業務アプリよりも、2D・3Dの表現が中心のアプリに向いています。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発者調査で見る各言語の利用率</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">言語</th><th className="border border-slate-200 px-3 py-2 text-right">全回答者</th><th className="border border-slate-200 px-3 py-2 text-right">職業として開発している人</th><th className="border border-slate-200 px-3 py-2 text-right">学習中の人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">JavaScript</td><td className="border border-slate-200 px-3 py-2 text-right">66.0％</td><td className="border border-slate-200 px-3 py-2 text-right">68.8％</td><td className="border border-slate-200 px-3 py-2 text-right">62.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">TypeScript</td><td className="border border-slate-200 px-3 py-2 text-right">43.6％</td><td className="border border-slate-200 px-3 py-2 text-right">48.8％</td><td className="border border-slate-200 px-3 py-2 text-right">31.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Java</td><td className="border border-slate-200 px-3 py-2 text-right">29.4％</td><td className="border border-slate-200 px-3 py-2 text-right">29.6％</td><td className="border border-slate-200 px-3 py-2 text-right">40.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C#</td><td className="border border-slate-200 px-3 py-2 text-right">27.8％</td><td className="border border-slate-200 px-3 py-2 text-right">29.9％</td><td className="border border-slate-200 px-3 py-2 text-right">23.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C++</td><td className="border border-slate-200 px-3 py-2 text-right">23.5％</td><td className="border border-slate-200 px-3 py-2 text-right">21.8％</td><td className="border border-slate-200 px-3 py-2 text-right">44.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Kotlin</td><td className="border border-slate-200 px-3 py-2 text-right">10.8％</td><td className="border border-slate-200 px-3 py-2 text-right">11.5％</td><td className="border border-slate-200 px-3 py-2 text-right">10.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Dart</td><td className="border border-slate-200 px-3 py-2 text-right">5.9％</td><td className="border border-slate-200 px-3 py-2 text-right">6.1％</td><td className="border border-slate-200 px-3 py-2 text-right">7.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Stack Overflow「2025 Developer Survey」。Androidアプリ以外の用途を含む利用率です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この表から「KotlinよりJavaScriptのほうがAndroidに向いている」とは判断できません。JavaScriptやJavaは、Webサイトや業務システムにも広く使われているためです。Kotlinの利用率は低く見えますが、用途がAndroidやサーバーの開発に比較的集中しています。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">目的別の選び方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">候補</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">初めてAndroidアプリを作る</td><td className="border border-slate-200 px-3 py-2">Kotlin</td><td className="border border-slate-200 px-3 py-2">公式の教材、サンプル、開発ツールがKotlinを前提としています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Android開発の仕事に就きたい</td><td className="border border-slate-200 px-3 py-2">Kotlin（Javaも読めるようにする）</td><td className="border border-slate-200 px-3 py-2">新しい機能はKotlin、既存の部分はJavaという構成に対応できます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">少人数でiPhone版も作りたい</td><td className="border border-slate-200 px-3 py-2">Flutter、React Native</td><td className="border border-slate-200 px-3 py-2">画面と処理をまとめて作れます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Webの開発でReactを使っている</td><td className="border border-slate-200 px-3 py-2">React Native</td><td className="border border-slate-200 px-3 py-2">Reactの考え方を生かせます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">既存のJavaアプリを改修する</td><td className="border border-slate-200 px-3 py-2">JavaとKotlinの併用</td><td className="border border-slate-200 px-3 py-2">全体を書き直さずに、少しずつ移せます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3Dゲームを作る</td><td className="border border-slate-200 px-3 py-2">C#とUnity</td><td className="border border-slate-200 px-3 py-2">ゲーム向けの機能がそろっています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの考えをもとに整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職のために学ぶ場合は、先に希望する企業の求人票を確認してください。必要な言語が「Kotlin」なのか「Flutter」なのかによって、作るべき作品も変わります。
          </p>
        </section>

        <section id="start" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発を始める前に確認したいこと</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>開発ツールを用意する</strong>：KotlinやJavaで作る場合は、Android Studioを使います。Windows、macOS、Linuxで利用でき、利用料はかかりません。</li>
            <li><strong>対象とするAndroidのバージョンを決める</strong>：古い端末まで対応するほど、確認の手間が増えます。</li>
            <li><strong>公開の費用を確認する</strong>：Google Playの開発者登録には、1回限り25米ドルの登録料がかかります。</li>
            <li><strong>Google Playの条件を確認する</strong>：2026年8月31日以降、新しいアプリと更新は、原則としてAndroid 16（APIレベル36）以上を対象にする必要があります（<a href="https://developer.android.com/google/play/requirements/target-sdk" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の要件</a>）。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            最後の条件は毎年のように引き上げられます。どの言語を選んでも、公開した後に更新を続ける必要があります。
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
            <li>Android Developers「Android’s Kotlin-first approach」：<a href="https://developer.android.com/kotlin/first" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/kotlin/first</a></li>
            <li>Android Developers「Application fundamentals」：<a href="https://developer.android.com/guide/components/fundamentals" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/guide/components/fundamentals</a></li>
            <li>Android Developers「Get started with the NDK」：<a href="https://developer.android.com/ndk/guides" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/ndk/guides</a></li>
            <li>Android Developers「Jetpack Compose」：<a href="https://developer.android.com/compose" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/compose</a></li>
            <li>Android Developers「Target API level requirement」：<a href="https://developer.android.com/google/play/requirements/target-sdk" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/google/play/requirements/target-sdk</a></li>
            <li>Android Developers「Android Studio」：<a href="https://developer.android.com/studio" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/studio</a></li>
            <li>Kotlin公式「What is Kotlin Multiplatform」：<a href="https://kotlinlang.org/docs/multiplatform/kmp-overview.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kotlinlang.org/docs/multiplatform/kmp-overview.html</a></li>
            <li>Flutter公式「Supported deployment platforms」：<a href="https://docs.flutter.dev/reference/supported-platforms" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.flutter.dev/reference/supported-platforms</a></li>
            <li>Dart公式「Dart overview」：<a href="https://dart.dev/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dart.dev/overview</a></li>
            <li>React Native公式「Get Started with React Native」：<a href="https://reactnative.dev/docs/environment-setup" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://reactnative.dev/docs/environment-setup</a></li>
            <li>Microsoft Learn「.NET MAUI とは」：<a href="https://learn.microsoft.com/ja-jp/dotnet/maui/what-is-maui" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/dotnet/maui/what-is-maui</a></li>
            <li>Unity公式「Android」：<a href="https://docs.unity3d.com/6000.0/Documentation/Manual/android.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.unity3d.com/6000.0/Documentation/Manual/android.html</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Kotlinとは", href: "/knowledge/kotlin/" },
              { name: "ネイティブアプリとは", href: "/knowledge/native-app/" },
              { name: "iPhoneアプリの作り方", href: "/knowledge/iphone-app/" },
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
