import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Unreal Engineとは｜公式の定義・使用言語・ライセンス料金とバージョン一覧【2026年】";
const DESCRIPTION =
  "Unreal Engineとは、Epic Gamesが開発するリアルタイム3D制作ツールです。使用言語のC++とBlueprint、5.0〜5.9のリリース日、ロイヤリティ5％とシート料金の条件、Unityとの違いを公式情報で整理し、ロイヤリティを売上別に試算します。";
const URL = "/knowledge/unreal-engine/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "Unreal Engineの定義（公式の説明）" },
  { id: "language", label: "使用言語：C++とBlueprint、UE6で予定されている変更" },
  { id: "versions", label: "Unreal Engine 5のバージョン別リリース日（当サイト集計）" },
  { id: "license", label: "ライセンスと料金：ロイヤリティとシート料金" },
  { id: "royalty", label: "売上別のロイヤリティ試算（当サイト算出）" },
  { id: "requirements", label: "動作要件（Windows）" },
  { id: "unity", label: "Unityとの違い：使用言語と料金体系" },
  { id: "usage", label: "利用状況：開発者調査の数値" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Unreal Engineとは簡単に言うと何ですか？",
    a: "Unreal Engineは、Epic Gamesが開発・提供するリアルタイム3D制作ツール（ゲームエンジン）です。公式サイトでは「世界で最も先進的なリアルタイム3D制作ツール」と説明されており、ゲームのほか、映像制作、建築・製品の可視化、放送などにも使われています。",
  },
  {
    q: "2026年12月時点の最新バージョンは何ですか？",
    a: "Epic Gamesの公式フォーラムの告知によると、最新版は2026年12月10日（UTC）に公開されたUnreal Engine 5.9です。公式ドキュメントも2026年12月15日時点で5.9版が表示されています。",
  },
  {
    q: "Unreal Engineは無料で使えますか？",
    a: "ダウンロードと利用自体は無料です。ただし、エンジンのコードを実行時に使うゲームやアプリケーションを第三者に提供する場合、その製品の累計総収益が100万米ドルを超えた部分に5％のロイヤリティがかかります。また、ゲーム・アプリケーションの提供以外の商用目的で使う会社のうち、直近12か月の総収益が1,000万米ドル以上の会社は、1人1年あたりのシート料金が必要です。",
  },
  {
    q: "Unreal Engineで使うプログラミング言語は何ですか？",
    a: "公式ドキュメントでは、C++によるプログラミングと、ノードをつないで処理を組み立てるBlueprint（ビジュアルスクリプティング）の2つが案内されています。また、5.9ではエディターを操作するPythonのAPIが拡充されました。なお、Epic Gamesは2026年11月20日に、次期メジャー版のUE6ではBlueprintを含めず、ゲームプレイをVerseという言語で構築する方針を公表しています。",
  },
  {
    q: "UnityとUnreal Engineの料金はどう違いますか？",
    a: "Unreal Engineはゲームなどの製品の売上に応じたロイヤリティ（100万米ドル超の部分に5％）が中心です。Unityはロイヤリティではなく、利用者の会社の年間収益・資金調達額に応じたサブスクリプション（年間収益・資金調達額20万米ドル超でUnity Pro、年間収益2,500万米ドル超でUnity Enterprise）が必要になる仕組みです。Unityはゲーム向けのRuntime Feeを2024年9月12日に撤回しています。",
  },
  {
    q: "Unreal Engineエンジニアの年収や求人の探し方は？",
    a: "ゲーム業界のエンジニアの年収や職種は「ゲーム業界のエンジニア転職」、C++エンジニアの求人の傾向は「C++エンジニアの転職ガイド」でご説明しています。本記事ではUnreal Engineそのものの定義と公式情報を扱います。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト集計：Epic Games公式フォーラム（forums.unrealengine.com）Announcements カテゴリの
// 「Unreal Engine 5.x Released」告知の投稿日時（UTC）。Discourse の topic JSON（created_at）で確認（2026年12月15日）
const releases = [
  { v: "5.0", date: "2022年4月5日", gap: "—" },
  { v: "5.1", date: "2022年11月15日", gap: "224日" },
  { v: "5.2", date: "2023年5月11日", gap: "177日" },
  { v: "5.3", date: "2023年9月6日", gap: "118日" },
  { v: "5.4", date: "2024年4月23日", gap: "230日" },
  { v: "5.5", date: "2024年11月12日", gap: "203日" },
  { v: "5.6", date: "2025年6月3日", gap: "203日" },
  { v: "5.7", date: "2025年11月12日", gap: "162日" },
  { v: "5.8", date: "2026年6月17日", gap: "217日" },
  { v: "5.9", date: "2026年12月10日", gap: "176日" },
];

// 当サイト算出：Unreal Engine 公式ライセンスページ・FAQ（2026年12月15日確認）の条件にもとづく試算
// 前提：1製品の累計総収益（米ドル）。Epic Games Store経由の売上は含まない。割引・個別契約は考慮しない
const royaltyRows = [
  { revenue: "50万米ドル", r5: "0米ドル", r35: "0米ドル" },
  { revenue: "100万米ドル", r5: "0米ドル", r35: "0米ドル" },
  { revenue: "200万米ドル", r5: "5万米ドル", r35: "3.5万米ドル" },
  { revenue: "500万米ドル", r5: "20万米ドル", r35: "14万米ドル" },
  { revenue: "1,000万米ドル", r5: "45万米ドル", r35: "31.5万米ドル" },
];

export default function UnrealEngineKnowledgePage() {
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
          { name: "Unreal Engineとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Unreal Engineとは｜公式の定義・使用言語・ライセンス料金とバージョン一覧
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式情報の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Unreal Engineとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Unreal Engine（アンリアルエンジン、略称UE）とは、Epic Gamesが開発・提供するリアルタイム3D制作ツール（ゲームエンジン）です。ゲーム開発のほか、映像制作、建築・製品の可視化、放送などにも使われ、プログラミングにはC++とBlueprint（ビジュアルスクリプティング）を使います。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・最新版はUnreal Engine 5.9（2026年12月10日公開）です。5.0以降、5.9まで平均190日（約6か月）ごとに新しいバージョンが公開されています（当サイト集計）</li>
              <li>・利用は無料です。ゲームなどの製品は、累計総収益が100万米ドルを超えた部分に5％のロイヤリティがかかります</li>
              <li>・5.9とともに2026年12月10日に新しい利用許諾契約（EULA）が発効し、シート料金が必要になる会社の収益基準が1,000万米ドルに引き上げられました</li>
              <li>・Epic Gamesは、次期メジャー版のUE6ではBlueprintを含めず、Verseという言語でゲームプレイを構築する方針を2026年11月20日に公表しています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、Epic Gamesの公式サイト・公式ドキュメント・公式フォーラムにもとづいて、Unreal Engineの定義、使用言語、ライセンスと料金、動作要件を整理します。あわせて、公式フォーラムのリリース告知からUnreal Engine 5のバージョン別リリース日を当サイトで集計し、ライセンス条件にもとづくロイヤリティの金額を売上別に試算しました。Unityとの違いは、Unityの公式の料金ページとドキュメントで確認しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          Unityエンジニアの求人や年収は<Link href="/skill/unity/" className="text-blue-600 hover:underline">Unityエンジニアの転職ガイド</Link>で、ゲーム業界全体の職種と年収は<Link href="/industry/gaming/" className="text-blue-600 hover:underline">ゲーム業界のエンジニア転職</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "Unreal Engine公式サイト（トップページ・ライセンスページ・ニュース）",
            "Epic Developer Community「Unreal Engine 5.9 Documentation」",
            "Epic Games公式フォーラム「Announcements」のリリース告知（5.0〜5.9）",
            "Unity公式サイト「Plans & Pricing」・Unity 6.3 User Manual・Unity公式ブログ",
            "Stack Overflow「2024 Developer Survey」「2025 Developer Survey」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">Unreal Engineの定義（公式の説明）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Unreal Engineの公式サイトでは、Unreal Engineを「世界で最も先進的なリアルタイム3D制作ツール」と説明しています。同じページには、ゲーム開発、映画の制作やアニメーション、空間や製品の可視化、次世代のインターフェースの制作など、用途を問わず必要なものが標準で備わっているとの記載があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>内容（公式の記載）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>開発・提供元</td><td className={td}>Epic Games</td></tr>
                <tr><td className={td}>種類</td><td className={td}>リアルタイム3D制作ツール（ゲームエンジン）</td></tr>
                <tr><td className={td}>主な用途</td><td className={td}>ゲーム、映画・アニメーション、空間・製品の可視化、放送・ライブイベント、シミュレーションなど</td></tr>
                <tr><td className={td}>最新版（2026年12月15日時点）</td><td className={td}>Unreal Engine 5.9（2026年12月10日公開）</td></tr>
                <tr><td className={td}>入手方法</td><td className={td}>Epic Games Launcher、GitHub、Linux向けページからダウンロード</td></tr>
                <tr><td className={td}>プログラミング</td><td className={td}>C++、Blueprint（ビジュアルスクリプティング）。5.9ではエディター操作用のPython APIを拡充</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Unreal Engine公式サイト トップページ、Epic Games公式フォーラム「Unreal Engine 5.9 Released」、Epic Developer Community「Unreal Engine 5.9 Documentation」を当サイトで要約・翻訳（2026年12月15日確認）。用途の分類は、公式ニュースに付けられた分野（Architecture、Broadcast &amp; Live Events、Film &amp; Television、Games、Simulationなど）にもとづきます。
          </p>
        </section>

        <section id="language" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使用言語：C++とBlueprint、UE6で予定されている変更</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Unreal Engine 5.9の公式ドキュメントでは、プログラミングの手段として「Programming with C++」と「Blueprints Visual Scripting」の2つの章が設けられています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>
              <span className="font-medium text-slate-800">C++</span>：公式ドキュメントは、C++の経験があることを前提に、ゲームプレイ用のクラスをC++で作成し、Visual StudioまたはXcodeでコンパイルするとエディターに反映されると説明しています。クラスや関数、変数は標準的なC++の構文で定義し、エディターと連携させるためにリフレクションシステムのマクロを使います。
            </li>
            <li>
              <span className="font-medium text-slate-800">Blueprint</span>：エディター上でノードをつないでゲームプレイの要素を作る、ノードベースのスクリプティングの仕組みです。公式ドキュメントは、一般にプログラマーしか使えない概念やツールのほぼすべてをデザイナーが使えるようになること、プログラマーがC++で作った基盤をデザイナーがBlueprintで拡張できることを特長として挙げています。
            </li>
            <li>
              <span className="font-medium text-slate-800">Python</span>：5.9では、オーディオ、モデリング、物理、マテリアル、アニメーションなどを対象にPythonのAPIが拡充され、エディターでの作業の自動化や既存ツールとの連携に使えるようになったと告知されています。
            </li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            次期メジャー版のUE6について、Epic Gamesは2026年11月20日の公式ニュース「An update on Blueprints and the path to UE6」で、UE6（UE6 Early Accessを含む）にはBlueprintとActorベースのゲームプレイフレームワークを含めず、ゲームプレイはVerseという言語と新しいScene Graphフレームワークで構築すると公表しました。同じ記事では、UE5のプロジェクトをUE5のまま使い続けるかどうかは利用者が選べること、UE6の開発中もUE5の機能・修正・サポートを続けることが説明されています。UE6の公開時期は、この記事では示されていません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このため、2026年12月時点でUnreal Engineを学ぶ場合、現行のUE5ではC++とBlueprintが中心である一方、将来のUE6ではVerseが中心になる予定という点を前提にしておくことをおすすめします。C++そのものの求人の傾向は<Link href="/skill/cpp/" className="text-blue-600 hover:underline">C++エンジニアの転職ガイド</Link>でご説明しています。
          </p>
          <p className="text-xs text-slate-500 mt-2">
            出典：Epic Developer Community「Programming with C++ in Unreal Engine」「Blueprints Visual Scripting in Unreal Engine」（5.9）、Epic Games公式フォーラム「Unreal Engine 5.9 Released」、Unreal Engine公式ニュース「An update on Blueprints and the path to UE6」（2026年11月20日）を当サイトで要約・翻訳（2026年12月15日確認）。
          </p>
        </section>

        <section id="versions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Unreal Engine 5のバージョン別リリース日（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、Epic Gamesの公式フォーラムの「Announcements」カテゴリに掲載された「Unreal Engine 5.x Released」の告知10件の投稿日時から、Unreal Engine 5の各バージョンのリリース日を一覧にしました。前のバージョンからの日数は当サイトで計算しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>バージョン</th>
                  <th className={th}>リリース日（公式フォーラムの告知日・UTC）</th>
                  <th className={th}>前のバージョンからの日数（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {releases.map((r) => (
                  <tr key={r.v}>
                    <td className={td}>Unreal Engine {r.v}</td>
                    <td className={td}>{r.date}</td>
                    <td className={td}>{r.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月15日）。出典：Epic Games公式フォーラム（forums.unrealengine.com）Announcementsカテゴリの各リリース告知の投稿日時（UTC）。日本時間では日付が1日後になる場合があります。プレビュー版・ホットフィックス（5.x.1など）は含めていません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            5.0（2022年4月5日）から5.9（2026年12月10日）までの1,710日間に9回のマイナーバージョンアップがあり、間隔は最短118日（5.2→5.3）、最長230日（5.3→5.4）、平均190日、中央値203日でした（当サイト計算）。5.4以降は、おおむね4〜6月と11〜12月の年2回のペースです。ただし、これは過去の実績であり、Epic Gamesが今後の公開時期を約束しているものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            業務でUnreal Engineを使う場合、プロジェクトの途中でエンジンのバージョンを上げるかどうかは、開発チームごとの判断になります。求人に応募する際は、使用しているバージョンと更新の方針を確認しておくと、入社後の業務内容を把握しやすくなります。
          </p>
        </section>

        <section id="license" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ライセンスと料金：ロイヤリティとシート料金</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Unreal Engineの公式ライセンスページでは、使い方に応じて「無料」「ロイヤリティベース」「シートベース」の3つの区分が示されています。2026年12月15日に確認した内容は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>対象</th>
                  <th className={th}>料金</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>無料</td>
                  <td className={td}>ゲーム開発者（製品の総収益が100万米ドルを超えるまで）、映像・画像などのリニア製品の制作、教育者・教育機関、学生、趣味の利用</td>
                  <td className={td}>無料（ソースコードへのアクセス、全プラットフォーム・全機能を含む）</td>
                </tr>
                <tr>
                  <td className={td}>ロイヤリティベース</td>
                  <td className={td}>エンジンのコードを実行時に使うゲームやアプリケーションを作り、第三者のエンドユーザーに提供する場合</td>
                  <td className={td}>製品に直接起因する累計総収益のうち100万米ドルを超える部分に5％。Epic Games Storeでの販売による収益は対象外。シートの購入は不要</td>
                </tr>
                <tr>
                  <td className={td}>シートベース</td>
                  <td className={td}>上記以外の商用目的で使い、会社（企業グループを含む）の直近12か月の総収益が1,000万米ドル以上の場合</td>
                  <td className={td}>1シート（1人）あたり年間1,850米ドル。日本からの閲覧時のライセンスページの表示は1シートあたり年間308,499円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Unreal Engine公式「Licensing options」ページおよび同ページのFAQ、公式ニュース「What&apos;s changing in the Unreal Engine EULA with 5.9」を当サイトで要約・翻訳（2026年12月15日確認）。米ドルの金額はFAQの記載、円の金額は日本から閲覧した際のライセンスページの表示です。FAQには、米ドル以外の通貨では地域により価格を調整しており、最終価格は購入手続きの中で表示されるとの記載があります。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">ロイヤリティの細かな条件</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>ロイヤリティは会社全体ではなく、製品（タイトル）ごとの累計総収益で判定されます。誰が収益を受け取るかは問いません。</li>
            <li>2025年1月1日以降、Epic Games Storeで他のストアより先に、または同時にゲームを発売した場合、100万米ドルを超える部分のロイヤリティ率が5％から3.5％に下がる場合があります（公式ニュースでは「Launch Everywhere with Epic」の対象リリースと表記）。</li>
            <li>製品を配布する前に、デベロッパーポータルからリリースの届け出（Release Form）を提出します。ロイヤリティは各四半期の終了から45日以内に、製品ごとの報告書とともに支払います。</li>
          </ul>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">2026年12月10日発効の新しいEULA</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Unreal Engine 5.9とともに、新しいエンドユーザー使用許諾契約（EULA）が2026年12月10日に発効しました。公式ニュースによる主な変更点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>シートが必要になる会社の収益基準が1,000万米ドルに引き上げられました。この金額には前受金や調達資金も含まれます。なお、ライセンスページのFAQには、2026年12月15日時点でも「直近12か月または会計年度の収益が100万米ドル以上の会社はシートが必要」とする回答が残っており、本文の1,000万米ドルと異なっています。当サイトでは、2026年12月10日の公式ニュースとライセンスページ本文の記載にもとづいて1,000万米ドルと掲載しています。</li>
            <li>映像・画像ファイルの制作（リニア製品）だけに使う利用者は、会社の規模にかかわらずシートが不要になりました。ライブ放送、デジタルツイン、インタラクティブな体験など、エンジンを動かし続ける用途では、基準以上の会社は引き続きシートが必要です。</li>
            <li>改変したものを含め、エンジンのソースコードを誰にでも公開できるようになりました。EULAを同梱すること、独自に改変したものであることを明示することなどが条件です。</li>
            <li>シートは人数単位で数え、利用者の代わりに動くAIエージェントには個別のシートは不要です。</li>
            <li>ロイヤリティの標準条件（100万米ドル超の部分に5％）は変わっていません。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            既存の利用者は、新しいEULAに同意しなくても手元の旧バージョンを使い続けられますが、その場合は以前に同意した条件が適用されます。契約条件の正式な原本は英語版のEULAです。実際の利用にあたっては、公式のEULAと最新のライセンスページをご確認ください。
          </p>
        </section>

        <section id="royalty" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">売上別のロイヤリティ試算（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式のライセンス条件（100万米ドルを超える部分に5％、条件を満たす場合は3.5％）をもとに、1つのゲームの累計総収益ごとのロイヤリティ額を当サイトで試算しました。Epic Games Storeでの売上は含まない前提です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>製品の累計総収益</th>
                  <th className={th}>ロイヤリティ（5％の場合）</th>
                  <th className={th}>ロイヤリティ（3.5％の場合）</th>
                </tr>
              </thead>
              <tbody>
                {royaltyRows.map((r) => (
                  <tr key={r.revenue}>
                    <td className={td}>{r.revenue}</td>
                    <td className={td}>{r.r5}</td>
                    <td className={td}>{r.r35}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト算出（2026年12月15日）。計算式：（累計総収益 − 100万米ドル）× 料率。100万米ドル以下は0。出典の条件：Unreal Engine公式「Licensing options」ページおよびFAQ。割引や個別契約、為替、税金は考慮していません。実際の支払額は公式の条件と契約内容によります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            累計総収益が1,000万米ドルの場合、5％ではロイヤリティは45万米ドルで、総収益に対する割合は4.5％です。3.5％の条件を満たす場合は31.5万米ドル（総収益の3.15％）となり、差額は13.5万米ドルです（当サイト計算）。最初の100万米ドルにはロイヤリティがかからないため、総収益が小さいほど実質的な負担率は低くなります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            シートベースの場合の試算例として、収益基準以上の会社が5人分のシートを1年間購入すると、FAQの金額で9,250米ドル（1,850米ドル×5）、日本から閲覧した際の表示価格で1,542,495円（308,499円×5）です（当サイト計算）。
          </p>
        </section>

        <section id="requirements" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">動作要件（Windows）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメント「Hardware and Software Specifications」（5.9）に記載されたWindowsの要件は次のとおりです。macOSとLinuxの要件は、同ドキュメントの別ページで案内されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>内容（公式ドキュメントの記載）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>推奨OS</td><td className={td}>Windows 11</td></tr>
                <tr><td className={td}>推奨プロセッサー</td><td className={td}>クアッドコアのIntelまたはAMD、2.5GHz以上</td></tr>
                <tr><td className={td}>推奨メモリー</td><td className={td}>32GB</td></tr>
                <tr><td className={td}>推奨グラフィックスメモリー</td><td className={td}>8GB以上</td></tr>
                <tr><td className={td}>推奨グラフィックスカード</td><td className={td}>DirectX 12対応（最新ドライバー）。一部の機能はDirectX 11が最低要件だが、多くのゲームにはDirectX 12を推奨</td></tr>
                <tr><td className={td}>エンジン実行の最低OS</td><td className={td}>Windows 10 Version 22H2（64ビット）またはWindows 10 Enterprise Version 21H2（64ビット）</td></tr>
                <tr><td className={td}>開発環境</td><td className={td}>一般的な開発にはVisual Studio 2026。VS CodeとRiderにも対応</td></tr>
                <tr><td className={td}>32ビット環境</td><td className={td}>Unreal Engine 5で対応を終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Epic Developer Community「Hardware and Software Specifications for Unreal Engine」（5.9）を当サイトで要約・翻訳（2026年12月15日確認）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同ページには、Epic Gamesで使われている標準的な開発機として、メモリー256GB、AMD Ryzen Threadripper PRO 7985WX、NVIDIA RTX 4080（16GB）を搭載したワークステーションの構成が掲載されています。また、分散コンパイルを使わない場合は、12〜16コア以上のマシンが現実的な目安とされています。上の推奨要件はエディターを動かすための目安であり、大規模なプロジェクトのビルドにはより高い性能が求められる点にご注意ください。
          </p>
        </section>

        <section id="unity" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Unityとの違い：使用言語と料金体系</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Unreal Engineとよく比較されるゲームエンジンにUnityがあります。両者の公式情報を、使用言語と料金体系の項目でそろえて比較しました。性能や表現力の優劣は、プロジェクトの内容によって異なるため掲載していません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>Unreal Engine</th>
                  <th className={th}>Unity</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>開発元</td><td className={td}>Epic Games</td><td className={td}>Unity</td></tr>
                <tr><td className={td}>主な使用言語</td><td className={td}>C++、Blueprint（UE6ではVerseに移行予定と公表）</td><td className={td}>C#</td></tr>
                <tr><td className={td}>無料で使える範囲</td><td className={td}>製品ごとの累計総収益100万米ドルまでのゲーム、リニア製品の制作、教育、趣味など</td><td className={td}>Unity Personal：年間収益・資金調達額20万米ドル以下。ゲーム・エンターテインメント用途に限る</td></tr>
                <tr><td className={td}>有料になる条件</td><td className={td}>ゲームなど：製品の累計総収益100万米ドル超の部分にロイヤリティ5％。それ以外の商用利用：会社の収益1,000万米ドル以上でシート料金</td><td className={td}>年間収益・資金調達額20万米ドル超でUnity Pro、年間収益2,500万米ドル超でUnity Enterpriseが必要</td></tr>
                <tr><td className={td}>有料の料金</td><td className={td}>シート：1人あたり年間1,850米ドル</td><td className={td}>Unity Pro：月額210.00米ドル（月払い）、年額2,310.00米ドルから。Unity Enterprise：個別見積もり</td></tr>
                <tr><td className={td}>売上に連動する料金</td><td className={td}>あり（ロイヤリティ）</td><td className={td}>ゲーム向けのRuntime Feeは2024年9月12日に撤回</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Unreal Engine公式「Licensing options」ページ・FAQ、Unity公式「Plans &amp; Pricing」、Unity 6.3 User Manual「Gameplay programming」、Unity公式ブログ「Unity is Canceling the Runtime Fee」（2024年9月12日）を当サイトで要約・翻訳（2026年12月15日確認）。Unityの料金は料金ページの米ドル表示です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            料金体系の違いを整理すると、Unreal Engineは「作った製品の売上」に応じて支払う仕組みが中心で、Unityは「利用する会社の規模（年間収益・資金調達額）」に応じてサブスクリプションを支払う仕組みです。売上が大きいタイトルを少人数で開発する場合と、売上は小さくても規模の大きい会社が開発する場合とで、どちらの負担が大きくなるかは変わります。実際の比較には、両社の最新の公式条件にもとづく個別の試算が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Unityを使う職種の求人や年収は<Link href="/skill/unity/" className="text-blue-600 hover:underline">Unityエンジニアの転職ガイド</Link>、C#そのものの将来性は<Link href="/knowledge/csharp/" className="text-blue-600 hover:underline">C#の将来性</Link>でご説明しています。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用状況：開発者調査の数値</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Unreal Engineの利用者数を示す公的な統計は、当サイトでは確認できていません。Stack Overflowの開発者調査は、2025年版ではUnreal Engineが選択肢に含まれていなかったため、選択肢に含まれていた2024年版の数値を掲載します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>回答者の区分（設問の回答者数）</th>
                  <th className={th}>Unreal Engine</th>
                  <th className={th}>参考：Unity 3D</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>全回答者（54,175人）</td><td className={td}>3.0％</td><td className={td}>5.9％</td></tr>
                <tr><td className={td}>プロの開発者（42,105人）</td><td className={td}>2.5％</td><td className={td}>4.6％</td></tr>
                <tr><td className={td}>プログラミング学習中（5,629人）</td><td className={td}>5.9％</td><td className={td}>13.4％</td></tr>
                <tr><td className={td}>その他のコーダー（6,441人）</td><td className={td}>4.1％</td><td className={td}>7.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Stack Overflow「2024 Developer Survey」Technology の「Other tools」（設問：過去1年に広範な開発作業を行った、コンパイル・ビルド・テスト用の開発者ツール）。回答者数は同設問の回答者数です。2025年版（Stack Overflow「2025 Developer Survey」Technology）にUnreal Engineの項目がないことは、2026年12月15日に当サイトで確認しました。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2024年の調査では、どの区分でもUnreal EngineはUnity 3Dより低い割合でした。プログラミング学習中の回答者では、プロの開発者より割合が高くなっています。ただし、この調査は英語圏の回答者が中心で、ゲーム開発者に限った調査でもないため、日本国内のゲーム業界での利用状況をそのまま表すものではありません。目安としてご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Unreal Engineを使う職種の賃金を直接示す公的な統計は、当サイトでは確認できていません。そのため本記事では年収の数値は掲載していません。ゲーム会社の有価証券報告書にもとづく年収の比較は<Link href="/industry/gaming/" className="text-blue-600 hover:underline">ゲーム業界のエンジニア転職</Link>で、ゲーム業界に対応した転職エージェントの比較は<Link href="/compare/game-agents/" className="text-blue-600 hover:underline">ゲーム業界に強い転職エージェントの比較</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            求人票で「Unreal Engineの実務経験」を求められた場合は、C++での実装とBlueprintのどちらを主に担当するのか、使用しているバージョン、UE6への移行の予定を面接で確認しておくと、入社後の業務内容との認識の違いを減らせます。上記のとおり、Epic GamesはUE6でVerseを中心にする方針を公表しているため、今後の求人で求められる言語が変わる可能性もあります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Unreal Engine公式サイト トップページ：<a href="https://www.unrealengine.com/en-US" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.unrealengine.com/en-US</a></li>
            <li>Unreal Engine公式「Licensing options」（FAQを含む）：<a href="https://www.unrealengine.com/en-US/license" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.unrealengine.com/en-US/license</a></li>
            <li>Unreal Engine公式ニュース「What&apos;s changing in the Unreal Engine EULA with 5.9」（2026年12月10日）：<a href="https://www.unrealengine.com/en-US/news/whats-changing-in-the-unreal-engine-eula-with-5-9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.unrealengine.com/en-US/news/whats-changing-in-the-unreal-engine-eula-with-5-9</a></li>
            <li>Unreal Engine公式ニュース「An update on Blueprints and the path to UE6」（2026年11月20日）：<a href="https://www.unrealengine.com/en-US/news/an-update-on-blueprints-and-the-path-to-ue6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.unrealengine.com/en-US/news/an-update-on-blueprints-and-the-path-to-ue6</a></li>
            <li>Epic Developer Community「Unreal Engine 5.9 Documentation」：<a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-documentation" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-9-documentation</a></li>
            <li>Epic Developer Community「What&apos;s New」：<a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/whats-new" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.epicgames.com/documentation/en-us/unreal-engine/whats-new</a></li>
            <li>Epic Developer Community「Programming with C++ in Unreal Engine」：<a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine</a></li>
            <li>Epic Developer Community「Blueprints Visual Scripting in Unreal Engine」：<a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/blueprints-visual-scripting-in-unreal-engine" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.epicgames.com/documentation/en-us/unreal-engine/blueprints-visual-scripting-in-unreal-engine</a></li>
            <li>Epic Developer Community「Hardware and Software Specifications for Unreal Engine」：<a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/hardware-and-software-specifications-for-unreal-engine" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.epicgames.com/documentation/en-us/unreal-engine/hardware-and-software-specifications-for-unreal-engine</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.0 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-0-released/512996" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-0-released/512996</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.1 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-1-released/691237" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-1-released/691237</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.2 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-2-released/1161700" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-2-released/1161700</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.3 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-3-released/1284817" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-3-released/1284817</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.4 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-4-released/1817064" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-4-released/1817064</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.5 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-5-released/2117936" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-5-released/2117936</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.6 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-6-released/2538952" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-6-released/2538952</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.7 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-7-released/2673913" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-7-released/2673913</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.8 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-8-released/2729274" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-8-released/2729274</a></li>
            <li>Epic Games公式フォーラム「Unreal Engine 5.9 Released」：<a href="https://forums.unrealengine.com/t/unreal-engine-5-9-released/2880274" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://forums.unrealengine.com/t/unreal-engine-5-9-released/2880274</a></li>
            <li>Unity公式「Plans &amp; Pricing」：<a href="https://unity.com/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://unity.com/pricing</a></li>
            <li>Unity 6.3 User Manual「Gameplay programming」：<a href="https://docs.unity.com/en-us/engine/6000.3/manual/scripting" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.unity.com/en-us/engine/6000.3/manual/scripting</a></li>
            <li>Unity公式ブログ「Unity is Canceling the Runtime Fee」（2024年9月12日）：<a href="https://unity.com/blog/unity-is-canceling-the-runtime-fee" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://unity.com/blog/unity-is-canceling-the-runtime-fee</a></li>
            <li>Stack Overflow「2024 Developer Survey」Technology：<a href="https://survey.stackoverflow.co/2024/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2024/technology</a></li>
            <li>Stack Overflow「2025 Developer Survey」Technology：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Unityエンジニアの転職ガイド", href: "/skill/unity/" },
              { name: "ゲーム業界のエンジニア転職", href: "/industry/gaming/" },
              { name: "C++エンジニアの転職ガイド", href: "/skill/cpp/" },
              { name: "ゲーム業界に強い転職エージェントの比較", href: "/compare/game-agents/" },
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
