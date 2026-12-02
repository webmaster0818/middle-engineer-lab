import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ネイティブアプリとは｜Webアプリ・PWA・クロスプラットフォームとの違いを公式情報で比較【2026年】";
const DESCRIPTION =
  "ネイティブアプリとは、iOSやAndroidなど特定のOS向けに、そのOSの言語と開発キットで作るアプリです。Webアプリ・PWA・Flutter／React Nativeとの違いを、公式資料から当サイトが作成した配布・費用・使える機能の比較表と開発者調査の集計でご説明します。";
const URL = "/knowledge/native-app/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "ネイティブアプリの意味" },
  { id: "compare", label: "4つの方式の比較表（当サイト作成）" },
  { id: "language", label: "OS別の開発言語と公式の開発キット" },
  { id: "distribution", label: "配布方法と開発者登録の費用" },
  { id: "survey", label: "開発者調査で見る利用状況（当サイト集計）" },
  { id: "choose", label: "方式を選ぶときの目安" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const compareRows = [
  {
    item: "作り方",
    native: "OSごとに、そのOSの言語と開発キットで作ります（iOSはSwift／SwiftUI、AndroidはKotlin／Jetpack Compose など）",
    web: "HTML・CSS・JavaScriptで作り、ブラウザで動かします",
    pwa: "Webアプリと同じ技術で作り、Webアプリマニフェストなどを加えてインストールできるようにします",
    cross: "1つのコードからiOS・Android向けのアプリを作ります（FlutterはDart、React NativeはJavaScript／TypeScript）",
  },
  {
    item: "利用者の入手方法",
    native: "App Store・Google Playなどのアプリストアからインストールします",
    web: "URLを開くだけで使えます（インストール不要）",
    pwa: "URLから使え、端末へのインストールもできます",
    cross: "ネイティブアプリと同じく、アプリストアなどから配布します",
  },
  {
    item: "コードの数",
    native: "OSの数だけ必要です",
    web: "1つ",
    pwa: "1つ",
    cross: "原則1つ（OS固有の機能はOSごとのコードで補います）",
  },
  {
    item: "端末の機能（API）",
    native: "OSが提供する開発キットのAPIを直接使えます",
    web: "ブラウザが実装しているWeb APIの範囲で使えます。主要ブラウザの一部で動かないAPIもあります",
    pwa: "Webアプリと同じくWeb APIの範囲です。オフライン動作やバックグラウンド処理に対応できます",
    cross: "フレームワークの部品とプラグインを通じて使います。足りない部分はOSのネイティブコードを呼び出します",
  },
  {
    item: "画面の描画",
    native: "OS標準のUI部品で描画します",
    web: "ブラウザが描画します",
    pwa: "ブラウザが描画します",
    cross: "Flutterは独自の描画エンジン（Impeller）、React NativeはOS標準のUI部品で描画します",
  },
  {
    item: "公開にかかる登録料",
    native: "App Store：年間99米ドル／Google Play：1回限り25米ドル",
    web: "アプリストアの登録料は不要です（サーバー費用などは別途）",
    pwa: "アプリストアの登録料は不要です（サーバー費用などは別途）",
    cross: "ネイティブアプリと同じです（ストアで配布する場合）",
  },
  {
    item: "審査",
    native: "App Storeは審査（App Review）を通過する必要があります",
    web: "アプリストアの審査はありません",
    pwa: "アプリストアの審査はありません",
    cross: "ネイティブアプリと同じです",
  },
];

const soLangRows = [
  { lang: "JavaScript", all: "66.0", pro: "68.8", rank: "1位", note: "React Native、Webアプリ・PWA" },
  { lang: "TypeScript", all: "43.6", pro: "48.8", rank: "6位", note: "React Native、Webアプリ・PWA" },
  { lang: "Java", all: "29.4", pro: "29.6", rank: "7位", note: "Android（Kotlin以前からの言語）" },
  { lang: "Kotlin", all: "10.8", pro: "11.5", rank: "15位", note: "Android（公式が推奨）" },
  { lang: "Dart", all: "5.9", pro: "6.1", rank: "19位", note: "Flutter" },
  { lang: "Swift", all: "5.4", pro: "5.7", rank: "20位", note: "iOS・macOS など" },
];

const soFwRows = [
  { fw: "Flutter", all: "9.4", allRank: "11位", pro: "9.4", proRank: "8位", type: "クロスプラットフォーム" },
  { fw: "React Native", all: "8.4", allRank: "13位", pro: "9.0", proRank: "10位", type: "クロスプラットフォーム" },
  { fw: "SwiftUI", all: "4.3", allRank: "20位", pro: "4.3", proRank: "19位", type: "ネイティブ（Apple）" },
  { fw: ".NET MAUI", all: "3.1", allRank: "22位", pro: "3.4", proRank: "22位", type: "クロスプラットフォーム" },
  { fw: "Xamarin", all: "2.9", allRank: "24位", pro: "3.2", proRank: "23位", type: "クロスプラットフォーム" },
  { fw: "Ionic", all: "2.5", allRank: "26位", pro: "2.8", proRank: "25位", type: "ハイブリッド（Web技術）" },
  { fw: "Cordova", all: "2.2", allRank: "29位", pro: "2.5", proRank: "26位", type: "ハイブリッド（Web技術）" },
  { fw: "Capacitor", all: "1.8", allRank: "31位", pro: "2.0", proRank: "30位", type: "ハイブリッド（Web技術）" },
];

const faqs = [
  {
    q: "ネイティブアプリとは何ですか？",
    a: "iOSやAndroidなど特定のOS向けに、そのOSの開発言語と開発キット（SDK）で作り、端末にインストールして使うアプリを指します。法律や標準規格で定められた用語ではありませんが、MDN Web Docsは、PWAの説明の中で、これを「プラットフォーム専用のアプリ」と呼んで区別しています。Appleの公式ページはSwiftとSwiftUIによるアプリ開発を案内しており、Androidの公式は2019年からKotlinファーストと説明しています（2026年12月3日確認）。",
  },
  {
    q: "ネイティブアプリとWebアプリの違いは何ですか？",
    a: "主な違いは、入手方法と使える端末の機能です。ネイティブアプリはアプリストアなどからインストールし、OSが提供するAPIを直接使えます。Webアプリはブラウザで動き、URLを開くだけで使えますが、使える機能はブラウザが実装するWeb APIの範囲です。MDNでは、Web Bluetooth APIのように主要ブラウザの一部で動かないAPIもあると示されています。",
  },
  {
    q: "PWAはネイティブアプリの代わりになりますか？",
    a: "用途によります。MDNによると、PWAは単一のコードベースで複数の端末で動き、端末へのインストール、オフラインやバックグラウンドでの処理、端末や他のアプリとの統合ができます。一方で、使える機能はブラウザが実装するWeb APIに限られます。当サイトでは、必要な端末の機能が対象のブラウザで使えるかを、MDNの互換性の表で先に確認することをおすすめしています。",
  },
  {
    q: "FlutterやReact Nativeで作ったアプリはネイティブアプリですか？",
    a: "公式の説明では、FlutterのDartのコードは本番用にネイティブのマシンコードへ事前（AOT）コンパイルされ、React NativeはJavaScriptで書いたものをネイティブのコードで描画するとされています。いずれもアプリストアで配布できるため、ネイティブアプリと同じように扱われます。ただし、1つのコードから複数のOS向けに作る点で、OSごとに作る狭い意味のネイティブ開発とは区別して「クロスプラットフォーム開発」と呼ばれます。",
  },
  {
    q: "ネイティブアプリを公開するには費用がかかりますか？",
    a: "アプリストアで公開する場合、Apple Developer Programは年間99米ドル、Google Playのデベロッパー登録は1回限りの25米ドルです（いずれも各社の公式ページ、2026年12月3日確認）。日本の個人向けの価格は登録手続きの画面でご確認ください。開発ツール自体は無料で使えますが、人件費やサーバー費用は別途かかります。",
  },
];

export default function NativeAppPage() {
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
          { name: "ネイティブアプリとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ネイティブアプリとは｜Webアプリ・PWA・クロスプラットフォームとの違いを公式情報で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ネイティブアプリとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ネイティブアプリとは、iOSやAndroidなど特定のOS向けに、そのOSの開発言語と開発キットで作り、端末にインストールして使うアプリです。OSの機能を直接使える一方、OSごとに開発が必要で、公開にはアプリストアの登録料（Appleは年間99米ドル、Google Playは1回限り25米ドル）がかかります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・開発言語は、iOSがSwift（画面はSwiftUI）、AndroidがKotlinです。Androidの公式は「2019年からKotlinファースト」と説明しています</li>
              <li>・Webアプリ・PWAはブラウザの技術で1つのコードから作れますが、使える機能はブラウザが実装するWeb APIの範囲です</li>
              <li>・Flutter・React Nativeは1つのコードからiOS・Android向けのアプリを作る方式で、Stack Overflow調査（2024年）の利用率はFlutter 9.4％、React Native 8.4％でした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「ネイティブアプリ」は、Webアプリやクロスプラットフォーム開発と比べる文脈でよく使われる言葉です。本記事では、Apple Developer、Android Developers、MDN Web Docs、Flutter・React Nativeの公式ドキュメントを2026年12月3日に確認し、方式ごとの作り方・配布方法・費用・使える機能の違いを当サイトで1つの表にまとめました。あわせて、Stack Overflow Developer Surveyの公開結果から、各方式に関わる言語とフレームワークの利用率を当サイトで集計しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          なお、総務省「令和7年通信利用動向調査」（2026年5月29日公表、2025年8月末時点）では、スマートフォンを保有する世帯の割合は91.8％、個人でスマートフォンを保有する割合は78.9％でした。スマートフォン向けにアプリを提供する際、どの方式で作るかは開発の費用と体制に直接関わる判断です。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "Apple Developer「Apple Developer Program」「SwiftUI」「日本におけるiOSの変更」",
            "Android Developers「Android の Kotlin ファースト アプローチ」「Android デベロッパーの確認」",
            "Google Play Console ヘルプ「Google Play Console に登録する」",
            "MDN Web Docs「プログレッシブウェブアプリ (PWA)」ほか",
            "Flutter「Supported deployment platforms」「FAQ」／React Native 公式サイト",
            "Stack Overflow Developer Survey 2024・2025「Technology」",
            "総務省「令和7年通信利用動向調査の結果」",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ネイティブアプリの意味</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ネイティブアプリは、法律や標準規格で定義された用語ではありません。当サイトでは、「特定のOS向けに、そのOSの提供元が用意する開発言語と開発キット（SDK）で作り、端末にインストールして使うアプリ」という意味で用いています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Webの技術の側から見た説明として、MDN Web Docsは、プログレッシブウェブアプリ（PWA）を「ウェブプラットフォーム技術を使用して構築されたアプリですが、プラットフォーム専用のアプリのような使い勝手を提供します」と説明しています。この「プラットフォーム専用のアプリ」が、一般にネイティブアプリと呼ばれるものです。MDNは同じページで、プラットフォーム専用のアプリの特徴として、端末へのインストール、オフラインやバックグラウンドでの処理、端末や他のアプリとの統合を挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            ネイティブアプリはスマートフォンに限りません。macOSやWindows向けにOSの開発キットで作るデスクトップアプリも含まれます。Mac向けの開発については<Link href="/knowledge/mac-app-dev/" className="text-blue-600 hover:underline">Macアプリ開発の始め方</Link>でご説明しています。本記事では、主にスマートフォン（iOS・Android）向けのアプリを扱います。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">4つの方式の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            スマートフォン向けのアプリを作る方式を、ネイティブ・Webアプリ・PWA・クロスプラットフォームの4つに分け、各公式資料の記載をもとに同じ項目でそろえました。分類と項目の選び方は当サイトによるものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>ネイティブアプリ</th>
                  <th className={th}>Webアプリ</th>
                  <th className={th}>PWA</th>
                  <th className={th}>クロスプラットフォーム（Flutter・React Native など）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={`${td} font-medium whitespace-nowrap`}>{r.item}</td>
                    <td className={td}>{r.native}</td>
                    <td className={td}>{r.web}</td>
                    <td className={td}>{r.pwa}</td>
                    <td className={td}>{r.cross}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Apple Developer（Apple Developer Program、SwiftUI、日本におけるiOSの変更）、Android Developers（Kotlinファースト）、Google Play Console ヘルプ（登録料）、MDN Web Docs（PWA、PWAをインストール可能にする、Web Bluetooth API）、Flutter（FAQ、Supported deployment platforms）、React Native公式サイトの記載を当サイトで整理（いずれも2026年12月3日確認）。費用は登録料のみで、開発の人件費やサーバー費用は含みません。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">比較表の根拠となる公式の記載</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>PWAのインストール：MDNは「PWAであるためにはインストール可能でなければならず、インストール可能にするにはマニフェストを含める必要がある」と説明しています。マニフェストは、PWAが端末上でどのように表示・動作するかをブラウザに伝えるJSONファイルです。</li>
            <li>Web APIの制約：MDNのWeb Bluetooth APIのページでは、この機能は「最も広く使われているブラウザの一部で動作しない」ため Baseline ではなく、実験的な技術と表示されています。</li>
            <li>Flutterの描画：Flutterの公式FAQは、Flutterは多くのクロスプラットフォームの方式と異なり、Webブラウザのビューやシステムが提供するUI部品に頼らず、独自の描画エンジン（Impeller）で画面を描くと説明しています。DartのコードはAndroid向けにネイティブのマシンコードへ事前（AOT）コンパイルされます。</li>
            <li>React Nativeの描画：React Nativeの公式サイトは「JavaScriptで書き、ネイティブのコードで描画する」と説明し、ReactのUI部品はOSのネイティブのUIとして描画されるとしています。React Nativeは2015年にMetaが公開しました。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            「ハイブリッドアプリ」という言葉は、Ionic・Cordova・Capacitorのように、Webの技術で作った画面をアプリの中のWebビューで表示する方式を指して使われることがあります。本記事の比較表では、こうした方式はWebアプリとクロスプラットフォームの中間にあたるものとして扱い、個別の列は設けていません。
          </p>
        </section>

        <section id="language" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OS別の開発言語と公式の開発キット</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>OS・方式</th>
                  <th className={th}>主な言語</th>
                  <th className={th}>画面を作る仕組み</th>
                  <th className={th}>公式の説明（要旨）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>iOS（Apple製品）</td>
                  <td className={td}>Swift</td>
                  <td className={td}>SwiftUI</td>
                  <td className={td}>SwiftUIでは、Swiftを使い、すべてのAppleプラットフォーム向けのアプリを少ないコードで作れると説明されています</td>
                </tr>
                <tr>
                  <td className={td}>Android</td>
                  <td className={td}>Kotlin</td>
                  <td className={td}>Jetpack Compose</td>
                  <td className={td}>Android開発は2019年からKotlinファーストで、Jetpackライブラリ・Jetpack Compose・サンプル・ドキュメントはKotlin向けに設計され、Android Studioは新しいプロジェクトを既定でKotlinで作成すると説明されています</td>
                </tr>
                <tr>
                  <td className={td}>Flutter</td>
                  <td className={td}>Dart</td>
                  <td className={td}>Flutterのウィジェット</td>
                  <td className={td}>Flutter 3.50時点で、Android（24〜37）、iOS（15〜27）、Windows、macOS、Linux（Debian・Ubuntu）、Webへの配布に対応すると示されています</td>
                </tr>
                <tr>
                  <td className={td}>React Native</td>
                  <td className={td}>JavaScript・TypeScript</td>
                  <td className={td}>React（OSのネイティブのUIに対応する部品）</td>
                  <td className={td}>Reactを使ってAndroid・iOSなど向けのネイティブアプリを作れると説明されています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Apple Developer「SwiftUI」、Android Developers「Android の Kotlin ファースト アプローチ」、Flutter「Supported deployment platforms」、React Native公式サイト（いずれも2026年12月3日確認・当サイトで翻訳・要約）。FlutterのAndroidとiOSの数字は、同ページの「Supported」欄の表記をそのまま記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Swiftの言語としての特徴とリリース履歴は<Link href="/knowledge/swift/" className="text-blue-600 hover:underline">Swiftとは</Link>、iPhoneアプリを実際に作って公開するまでの手順は<Link href="/knowledge/iphone-app/" className="text-blue-600 hover:underline">iPhoneアプリの作り方</Link>、Webアプリ側の言語の選び方は<Link href="/knowledge/webapp-languages/" className="text-blue-600 hover:underline">Webアプリの開発言語</Link>でご説明しています。
          </p>
        </section>

        <section id="distribution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">配布方法と開発者登録の費用</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>配布先</th>
                  <th className={th}>開発者登録の費用</th>
                  <th className={th}>2026年12月3日時点の主な注意点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>App Store（iOS）</td>
                  <td className={td}>Apple Developer Program：年間99米ドル（社内配布向けのEnterprise Programは年間299米ドル）</td>
                  <td className={td}>App Reviewの審査を通過する必要があります。Apple Developerアカウント自体は無料で作成できます</td>
                </tr>
                <tr>
                  <td className={td}>日本の代替アプリマーケットプレイス（iOS）</td>
                  <td className={td}>Apple Developer Programへの登録が前提です</td>
                  <td className={td}>iOS 26.2以降、スマホソフトウェア競争促進法（MSCA）への対応として、日本では代替アプリマーケットプレイスでの配信が可能になりました。配信チャネルにかかわらず、すべてのアプリにAppleの「公証」が適用されます</td>
                </tr>
                <tr>
                  <td className={td}>Google Play（Android）</td>
                  <td className={td}>1回限りの登録料25米ドル</td>
                  <td className={td}>Google Play Consoleで公開・管理します</td>
                </tr>
                <tr>
                  <td className={td}>Google Play以外（Android）</td>
                  <td className={td}>Android Developer Consoleでの確認手続きが必要になる場合があります</td>
                  <td className={td}>2026年9月30日から、ブラジル・インドネシア・シンガポール・タイの認定デバイスで、デベロッパーの確認に関する保護機能が有効になりました。2027年には全世界に拡大される見込みとされています</td>
                </tr>
                <tr>
                  <td className={td}>Web（Webアプリ・PWA）</td>
                  <td className={td}>アプリストアの登録料は不要です</td>
                  <td className={td}>URLで公開します。PWAとしてインストールできるようにするには、マニフェストが必要です</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Apple Developer「Apple Developer Program」「日本におけるiOSの変更」、Google Play Console ヘルプ「Google Play Console に登録する」、Android Developers「Android デベロッパーの確認」、MDN Web Docs「Making PWAs installable」（いずれも2026年12月3日確認）。Appleの価格は地域によって異なり、日本円の金額は登録手続きの画面に表示されます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            費用の面では、iOSとAndroidの両方で公開する場合、初年度はAppleの年間99米ドルとGoogle Playの25米ドルの合計124米ドル、2年目以降はAppleの99米ドルが毎年かかる計算になります（当サイト算出、登録料のみ）。クロスプラットフォームの方式でも、アプリストアで配布する限り、この登録料は同じです。配布方法の制度は2025年から2026年にかけて変わっているため、公開前に各社の最新の案内をご確認ください。
          </p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発者調査で見る利用状況（当サイト集計）</h2>
          <h3 className="font-bold text-slate-800 mt-4 mb-2">各方式に関わる言語の利用率（2025年）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow Developer Survey 2025の「Programming, scripting, and markup languages」から、モバイルアプリの各方式で使われる言語の値を取り出しました。言語と方式の対応は当サイトによる整理で、たとえばJavaScriptの利用者の多くはWeb開発で使っていると考えられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>言語</th>
                  <th className={thr}>全回答者</th>
                  <th className={thr}>プロの開発者</th>
                  <th className={th}>全回答者での順位</th>
                  <th className={th}>主に関わる方式（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                {soLangRows.map((r) => (
                  <tr key={r.lang}>
                    <td className={td}>{r.lang}</td>
                    <td className={tdr}>{r.all}％</td>
                    <td className={tdr}>{r.pro}％</td>
                    <td className={td}>{r.rank}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Stack Overflow Developer Survey 2025「Technology」の「Programming, scripting, and markup languages」（過去1年に広範な開発作業をした言語、複数回答。全回答者31,771人、プロの開発者24,759人。2026年12月3日取得・当サイト集計）。順位はHTML/CSS、SQL、Bash/Shellなどを含む42の言語の中での順位です。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">モバイル開発のフレームワークの利用率（2024年）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            2025年の調査結果のページには、FlutterやReact Nativeを含む「Other frameworks and libraries」の項目が掲載されていなかったため（2026年12月3日確認）、2024年の調査から、モバイルアプリの開発に使われるフレームワークの値を取り出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>フレームワーク</th>
                  <th className={thr}>全回答者</th>
                  <th className={th}>全回答者での順位</th>
                  <th className={thr}>プロの開発者</th>
                  <th className={th}>プロでの順位</th>
                  <th className={th}>方式（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                {soFwRows.map((r) => (
                  <tr key={r.fw}>
                    <td className={td}>{r.fw}</td>
                    <td className={tdr}>{r.all}％</td>
                    <td className={td}>{r.allRank}</td>
                    <td className={tdr}>{r.pro}％</td>
                    <td className={td}>{r.proRank}</td>
                    <td className={td}>{r.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Stack Overflow Developer Survey 2024「Technology」の「Other frameworks and libraries」（複数回答。全回答者45,841人、プロの開発者35,100人。2026年12月3日取得・当サイト集計）。順位は.NET、NumPy、PyTorchなどモバイル以外のものを含む39項目の中での順位です。Android向けのJetpack Composeは同項目の選択肢に含まれていませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2024年の調査では、FlutterとReact Nativeの利用率はいずれも8〜9％台で、ネイティブのSwiftUI（4.3％）の約2倍でした。ただし、ネイティブのAndroid開発の画面の仕組みであるJetpack Composeは選択肢になく、ネイティブ開発全体の規模はこの表からは分かりません。また、回答者は世界の開発者で、日本の求人の状況を表すものではありません。年ごとの差は回答者の構成の違いも含むため、目安としてご覧ください。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">方式を選ぶときの目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式資料の記載から、当サイトでは方式の選び方を次のように整理しています。実際の選定では、開発体制や既存のシステムとの関係もあわせて検討が必要です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>重視すること</th>
                  <th className={th}>向いている方式の目安</th>
                  <th className={th}>理由</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>OSの最新機能や端末の機能を制約なく使いたい</td><td className={td}>ネイティブアプリ</td><td className={td}>OSの開発キットのAPIを直接使えるためです</td></tr>
                <tr><td className={td}>iOSとAndroidの両方を少ない人数で作りたい</td><td className={td}>クロスプラットフォーム</td><td className={td}>1つのコードから両方のOS向けのアプリを作れるためです</td></tr>
                <tr><td className={td}>インストールの手間なく、URLで多くの人に届けたい</td><td className={td}>Webアプリ・PWA</td><td className={td}>アプリストアの登録や審査なしで公開できるためです</td></tr>
                <tr><td className={td}>Webの技術のまま、オフライン動作やホーム画面への追加をしたい</td><td className={td}>PWA</td><td className={td}>マニフェストなどを加えることで、インストールやオフラインでの処理に対応できるためです</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。使いたいWeb APIが対象のブラウザで動くかは、MDNの各APIのページにある互換性の表でご確認ください。</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の「ネイティブアプリエンジニア」が求める経験は、iOS（Swift）かAndroid（Kotlin）か、両方かが求人によって異なります。「Flutter」「React Native」と書かれている求人は、1つのコードから両方のOS向けに作る方式を使うもので、React NativeはJavaScript・TypeScriptで書くため、Webのフロントエンドの経験が活かせる場合があります。応募の際には、担当するOSと方式、OS固有の機能をネイティブのコードで書く場面があるかを確認することをおすすめします。
          </p>
          <p className="text-slate-600 leading-relaxed">
            職種別の年収と求人の探し方は、<Link href="/skill/swift/" className="text-blue-600 hover:underline">Swift/iOSエンジニアの転職ガイド</Link>、<Link href="/skill/kotlin/" className="text-blue-600 hover:underline">Kotlinエンジニア転職ガイド</Link>、<Link href="/skill/flutter/" className="text-blue-600 hover:underline">Flutterエンジニアの転職ガイド</Link>、<Link href="/skill/dart/" className="text-blue-600 hover:underline">Dartエンジニアの転職ガイド</Link>、<Link href="/skill/react/" className="text-blue-600 hover:underline">Reactエンジニアの転職ガイド</Link>でご説明しています。Webアプリの画面とサーバーの役割分担は<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Apple Developer「Apple Developer Program」：<a href="https://developer.apple.com/jp/programs/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.apple.com/jp/programs/</a></li>
            <li>Apple Developer「SwiftUI」：<a href="https://developer.apple.com/jp/swiftui/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.apple.com/jp/swiftui/</a></li>
            <li>Apple Developer「日本におけるiOSの変更」：<a href="https://developer.apple.com/jp/support/app-distribution-in-japan/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.apple.com/jp/support/app-distribution-in-japan/</a></li>
            <li>Android Developers「Android の Kotlin ファースト アプローチ」：<a href="https://developer.android.com/kotlin/first?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/kotlin/first?hl=ja</a></li>
            <li>Android Developers「Android デベロッパーの確認」：<a href="https://developer.android.com/developer-verification?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.android.com/developer-verification?hl=ja</a></li>
            <li>Google Play Console ヘルプ「Google Play Console に登録する」：<a href="https://support.google.com/googleplay/android-developer/answer/6112435?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.google.com/googleplay/android-developer/answer/6112435?hl=ja</a></li>
            <li>MDN Web Docs「プログレッシブウェブアプリ (PWA)」：<a href="https://developer.mozilla.org/ja/docs/Web/Progressive_web_apps" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/ja/docs/Web/Progressive_web_apps</a></li>
            <li>MDN Web Docs「Making PWAs installable」：<a href="https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable</a></li>
            <li>MDN Web Docs「Web Bluetooth API」：<a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API</a></li>
            <li>Flutter「Supported deployment platforms」：<a href="https://docs.flutter.dev/reference/supported-platforms" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.flutter.dev/reference/supported-platforms</a></li>
            <li>Flutter「FAQ」：<a href="https://docs.flutter.dev/resources/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.flutter.dev/resources/faq</a></li>
            <li>React Native 公式サイト：<a href="https://reactnative.dev/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://reactnative.dev/</a></li>
            <li>Stack Overflow Developer Survey 2025「Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
            <li>Stack Overflow Developer Survey 2024「Technology」：<a href="https://survey.stackoverflow.co/2024/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2024/technology</a></li>
            <li>総務省「令和7年通信利用動向調査の結果」（2026年5月29日公表）：<a href="https://www.soumu.go.jp/johotsusintokei/statistics/data/260529_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/statistics/data/260529_1.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "iPhoneアプリの作り方", href: "/knowledge/iphone-app/" },
              { name: "Macアプリ開発の始め方", href: "/knowledge/mac-app-dev/" },
              { name: "Swiftとは", href: "/knowledge/swift/" },
              { name: "Webアプリの開発言語", href: "/knowledge/webapp-languages/" },
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
              { name: "Flutterエンジニアの転職ガイド", href: "/skill/flutter/" },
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
