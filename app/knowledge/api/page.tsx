import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "APIとは｜意味と種類、REST・GraphQL・gRPCの違い、HTTPメソッドとステータスコード【2026年】";
const DESCRIPTION =
  "APIとは、ソフトウェア同士が機能やデータをやり取りするための取り決めです。デジタル庁の資料、RESTの原典（Fielding 2000）、RFC 9110のメソッドとステータスコード、OpenAPI 3.2.1を一次資料で整理し、e-Gov法令API v2を当サイトで実行した結果を掲載します。";
const URL = "/knowledge/api/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "APIの意味（公的資料での説明）" },
  { id: "types", label: "APIの種類（OS・ライブラリのAPIとWeb API）" },
  { id: "rest", label: "RESTの原典（Fielding 2000年の博士論文）" },
  { id: "http", label: "HTTPメソッドとステータスコード（RFC 9110・当サイト集計）" },
  { id: "openapi", label: "OpenAPI仕様（API仕様書の標準形式）" },
  { id: "public", label: "公的機関が提供するWeb APIの例" },
  { id: "try", label: "e-Gov法令API v2を実行した結果（当サイト実行）" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2 align-top";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const methods = [
  { m: "GET", desc: "対象リソースの現在の表現を転送する", safe: "○", idem: "○" },
  { m: "HEAD", desc: "GETと同じだが、レスポンスの本文を転送しない", safe: "○", idem: "○" },
  { m: "POST", desc: "リクエストの内容について、リソース固有の処理を行う", safe: "－", idem: "－" },
  { m: "PUT", desc: "対象リソースの現在の表現を、リクエストの内容で置き換える", safe: "－", idem: "○" },
  { m: "DELETE", desc: "対象リソースの現在の表現をすべて削除する", safe: "－", idem: "○" },
  { m: "CONNECT", desc: "対象リソースが示すサーバーへのトンネルを確立する", safe: "－", idem: "－" },
  { m: "OPTIONS", desc: "対象リソースで利用できる通信オプションを示す", safe: "○", idem: "○" },
  { m: "TRACE", desc: "対象リソースまでの経路でメッセージのループバック試験を行う", safe: "○", idem: "○" },
];

const statusClasses = [
  { c: "1xx", name: "Informational（情報）", n: 2, ex: "100 Continue、101 Switching Protocols" },
  { c: "2xx", name: "Successful（成功）", n: 7, ex: "200 OK、201 Created、204 No Content" },
  { c: "3xx", name: "Redirection（リダイレクト）", n: 9, ex: "301 Moved Permanently、304 Not Modified" },
  { c: "4xx", name: "Client Error（クライアントエラー）", n: 22, ex: "400 Bad Request、401 Unauthorized、404 Not Found" },
  { c: "5xx", name: "Server Error（サーバーエラー）", n: 6, ex: "500 Internal Server Error、503 Service Unavailable" },
];

const lawTypes = [
  { t: "Constitution", ja: "憲法", n: 1 },
  { t: "Act", ja: "法律", n: 2166 },
  { t: "CabinetOrder", ja: "政令", n: 2450 },
  { t: "ImperialOrder", ja: "勅令", n: 74 },
  { t: "MinisterialOrdinance", ja: "府省令", n: 4457 },
  { t: "Rule", ja: "規則", n: 455 },
  { t: "Misc", ja: "その他", n: 0 },
];

const faqs = [
  {
    q: "APIとは何ですか？",
    a: "API（Application Programming Interface）は、あるソフトウェアの機能やデータを、別のソフトウェアから呼び出して使うための取り決め（呼び出し方と返ってくる結果の形式）です。デジタル庁「APIテクニカルガイドブック」は、APIを「アプリケーション間のデータ共有を可能にする重要な技術」と説明し、異なるシステムやアプリケーションが効率的にデータを交換し、機能を共有できるようになるとしています。",
  },
  {
    q: "Web APIとREST APIは同じものですか？",
    a: "同じではありません。Web APIはHTTPなどのWebの技術を使って呼び出すAPIの総称で、REST APIはそのうちRESTという設計様式に沿ったものを指すのが一般的です。RESTは、Roy Fieldingが2000年の博士論文で示したアーキテクチャスタイルです。デジタル庁のガイドブックはWeb APIをRESTに基づいて設計することを推奨していますが、「厳密な適用を必須とするものではありません」とも記載しています。",
  },
  {
    q: "RESTとGraphQLとgRPCは何が違いますか？",
    a: "RESTは、URIでリソースを指定し、HTTPメソッドで操作する設計様式です。GraphQLは、クライアントが必要なデータの形をクエリとして記述する問い合わせ言語で、仕様では操作をquery（読み取り）、mutation（書き込みとその後の取得）、subscription（イベントに応じた継続的な取得）の3種類に分けています。gRPCは、サーバー上のメソッドをローカルのオブジェクトのように呼び出すRPCの仕組みで、既定ではProtocol Buffersでデータを直列化します。どれが適しているかは用途によって異なります。",
  },
  {
    q: "PATCHメソッドはRFC 9110に含まれていますか？",
    a: "含まれていません。RFC 9110の表に挙げられている標準メソッドは、GET、HEAD、POST、PUT、DELETE、CONNECT、OPTIONS、TRACEの8つです。PATCHはRFC 5789（2010年3月）で、リソースを部分的に変更するメソッドとして追加されました。デジタル庁のガイドブックは、更新にPUT（置換）またはPATCH（一部分のみ更新）を使うことを推奨しています。",
  },
  {
    q: "APIキーなしで試せる公的なAPIはありますか？",
    a: "当サイトが2026年12月6日に確認した範囲では、デジタル庁が運営するe-Gov法令検索の「法令API Version 2」は、APIキーを付けずに呼び出して法令データを取得できました。一方、政府統計の総合窓口（e-Stat）のAPIはe-Statでのユーザ登録が、経済産業省のgBizINFO（Gビズインフォ）の情報提供REST APIは利用申請とAPIトークンが必要です。利用条件は変わる可能性があるため、ご利用前に各サイトの利用規約をご確認ください。",
  },
];

export default function ApiPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const statusTotal = statusClasses.reduce((s, r) => s + r.n, 0);
  const lawTypeSum = lawTypes.reduce((s, r) => s + r.n, 0);

  return (
    <>
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url={URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "APIとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          APIとは｜意味と種類、REST・GraphQL・gRPCの違い、HTTPメソッドとステータスコード
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】APIとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>API（Application Programming Interface）とは、あるソフトウェアの機能やデータを、別のソフトウェアから決められた方法で呼び出して使うための取り決めです。デジタル庁は、APIを「アプリケーション間のデータ共有を可能にする重要な技術」と説明しています（「APIテクニカルガイドブック」2024年9月30日）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・OSやライブラリが提供する関数（例：POSIXのopen()）もAPIです。インターネット越しにHTTPで呼び出すものはWeb APIと呼ばれ、REST・GraphQL・gRPCなどの方式があります</li>
              <li>・RESTの原典は、Roy Fieldingの2000年の博士論文です。HTTPの標準メソッドはRFC 9110で8つ定められ、ステータスコードは46件が定義されています（2件は未使用。当サイト集計）</li>
              <li>・当サイトでe-Gov法令API v2をAPIキーなしで実行したところ、2026年12月6日時点で9,582件の法令データを検索できました（当サイト実行）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「API」は求人票やシステム開発の打ち合わせで頻繁に使われる言葉ですが、指す範囲は文脈によって異なります。本記事では、デジタル庁の「APIテクニカルガイドブック」、RESTを提唱したRoy Fieldingの博士論文、IETFのRFC 9110・RFC 5789、OpenAPI Initiative・GraphQL・gRPCの公式仕様、POSIX（IEEE Std 1003.1-2024）を当サイトで取得し、APIの意味と種類を整理しました。あわせて、e-Gov法令API v2を当サイトの環境から実際に呼び出し、コマンドと応答を掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "デジタル庁「APIテクニカルガイドブック」（DS-464-2、2024年9月30日、第21回技術検討会議 資料3-1）",
            "Roy T. Fielding「Architectural Styles and the Design of Network-based Software Architectures」（2000年）",
            "IETF RFC 9110「HTTP Semantics」（2022年6月）、RFC 5789「PATCH Method for HTTP」（2010年3月）",
            "OpenAPI Initiative「OpenAPI Specification v3.2.1」",
            "GraphQL Specification（September 2026 Edition）、gRPC「Introduction to gRPC」",
            "The Open Group / IEEE「POSIX.1-2024（IEEE Std 1003.1-2024）」",
            "e-Gov法令検索「法令API Version 2」仕様書（lawapi-v2.yaml）と当サイトでの実行結果",
            "e-Stat「API機能」、gBizINFO「APIの利用」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">APIの意味（公的資料での説明）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            APIは「Application Programming Interface」の略です。デジタル庁の「APIテクニカルガイドブック」（デジタル社会推進実践ガイドブック DS-464-2）は、「はじめに」で次のように説明しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            API は、アプリケーション間のデータ共有を可能にする重要な技術です。これにより、異なるシステムやアプリケーションが効率的にデータを交換し、機能を共有できるようになります。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            同ガイドブックは、データの提供は公開することよりも活用されることに意義があり、活用を促進するために「活用しやすい方式でデータを提供することが必要」であるとして、APIを利用したデータ提供が増えていると述べています。改定履歴によると、初版は2019年3月28日に決定され、2022年8月10日に政府相互運用性フレームワーク（GIF）に統合、2024年9月30日に同期・非同期APIの設計やAPIゲートウェイ、SLA・SLOの設定などが追記されました。なお、当サイトが参照したPDFは、デジタル庁の第21回技術検討会議で「APIテクニカルガイドブック（案）」として掲載された資料です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            当サイトでは、APIを「呼び出す側と呼び出される側が守る約束ごと」と捉えると理解しやすいと考えています。約束ごとには、呼び出し方（関数名やURL、引数やパラメータ）、受け取る結果の形式（戻り値やJSON・XML）、失敗したときの知らせ方（エラーコードやHTTPステータスコード）が含まれます。呼び出す側は、相手の内部の実装を知らなくても、この約束ごとに従えば機能やデータを利用できます。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">APIの種類（OS・ライブラリのAPIとWeb API）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「API」という言葉は、同じコンピュータの中で使うものと、ネットワーク越しに使うものの両方に使われます。当サイトでは、各方式の公式仕様の記載にもとづき、代表的な種類を同じ項目で整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>種類</th>
                  <th className={th}>公式資料での説明（要約）</th>
                  <th className={th}>呼び出し方の例</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>OSのAPI（システムインタフェース）</td>
                  <td className={td}>POSIX.1-2024は、ソースコードの水準でアプリケーションの移植性を支えるため、標準的なOSのインタフェースと環境を定めています</td>
                  <td className={td}>C言語から <code>open()</code> を呼び出してファイルを開き、ファイル記述子を受け取る</td>
                  <td className={td}>The Open Group / IEEE「POSIX.1-2024」</td>
                </tr>
                <tr>
                  <td className={td}>ライブラリ・フレームワークのAPI</td>
                  <td className={td}>プログラミング言語の標準ライブラリや外部ライブラリが公開する関数・クラスの呼び出し方。言語やライブラリごとのリファレンスで定められます</td>
                  <td className={td}>ライブラリの関数を引数付きで呼び出し、戻り値を受け取る</td>
                  <td className={td}>各言語・ライブラリの公式リファレンス</td>
                </tr>
                <tr>
                  <td className={td}>Web API（REST）</td>
                  <td className={td}>デジタル庁のガイドブックは、RESTを「HTTP プロトコルに基づいて、URI を指定しリソースを取得する設計様式」と定義しています（同書内の定義）</td>
                  <td className={td}><code>GET /api/2/laws?law_title=…</code> のように、URIとHTTPメソッドで操作する</td>
                  <td className={td}>デジタル庁「APIテクニカルガイドブック」、Fielding（2000）</td>
                </tr>
                <tr>
                  <td className={td}>Web API（GraphQL）</td>
                  <td className={td}>クライアントが必要とするデータを記述するための問い合わせ言語。特定のプログラミング言語や保存方式を求めない。操作はquery・mutation・subscriptionの3種類</td>
                  <td className={td}>取得したい項目をクエリに書いて送り、その形のJSONを受け取る</td>
                  <td className={td}>GraphQL Specification（September 2026）</td>
                </tr>
                <tr>
                  <td className={td}>Web API（gRPC）</td>
                  <td className={td}>別のマシン上のサーバーのメソッドを、ローカルのオブジェクトのように直接呼び出せるRPCの仕組み。既定ではProtocol Buffersでデータを直列化する</td>
                  <td className={td}>.protoファイルでサービスとメソッドを定義し、生成したコードから呼び出す</td>
                  <td className={td}>gRPC「Introduction to gRPC」</td>
                </tr>
                <tr>
                  <td className={td}>Web API（SOAP）</td>
                  <td className={td}>デジタル庁のガイドブックは、SOAPを「HTTPプロトコル等に基づいて、XMLデータのやり取りを通じ連携を行う方式」と説明しています</td>
                  <td className={td}>XMLのメッセージを送受信する</td>
                  <td className={td}>デジタル庁「APIテクニカルガイドブック」用語説明</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各行の説明は、出典欄の資料（2026年12月6日取得）の記載を当サイトで要約したものです。種類の分け方は当サイトによる整理で、公式の分類ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            GraphQLを使う求人や年収については<Link href="/skill/graphql/" className="text-blue-600 hover:underline">GraphQLエンジニアの転職ガイド</Link>でご説明しています。本記事は「APIとは何か」という用語の理解を目的としており、技術ごとの求人動向は扱っていません。
          </p>
        </section>

        <section id="rest" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">RESTの原典（Fielding 2000年の博士論文）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            REST（Representational State Transfer）は、Roy Thomas Fieldingが2000年にカリフォルニア大学アーバイン校へ提出した博士論文「Architectural Styles and the Design of Network-based Software Architectures」の第5章で示したアーキテクチャスタイルです。同章は、RESTを「分散ハイパーメディアシステムのためのアーキテクチャスタイル」と位置づけ、複数の制約を順に加えて組み立てています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>節</th>
                  <th className={th}>制約</th>
                  <th className={th}>論文の説明（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>5.1.2</td><td className={td}>Client-Server</td><td className={td}>関心の分離。ユーザーインタフェースとデータ保存を分ける</td></tr>
                <tr><td className={td}>5.1.3</td><td className={td}>Stateless</td><td className={td}>各リクエストは、理解に必要な情報をすべて含まなければならない</td></tr>
                <tr><td className={td}>5.1.4</td><td className={td}>Cache</td><td className={td}>レスポンスのデータに、キャッシュ可能かどうかを明示的または暗黙的に示す</td></tr>
                <tr><td className={td}>5.1.5</td><td className={td}>Uniform Interface</td><td className={td}>RESTを他のスタイルと区別する中心的な特徴。リソースの識別、表現によるリソースの操作、自己記述的メッセージ、アプリケーション状態のエンジンとしてのハイパーメディアの4つのインタフェース制約で定義される</td></tr>
                <tr><td className={td}>5.1.6</td><td className={td}>Layered System</td><td className={td}>各構成要素が直接やり取りする層より先を見られないよう、階層構造に制約する</td></tr>
                <tr><td className={td}>5.1.7</td><td className={td}>Code-On-Demand</td><td className={td}>アプレットやスクリプトをダウンロードしてクライアントの機能を拡張できる。論文では任意（optional）の制約とされている</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Roy T. Fielding（2000）第5章「Representational State Transfer (REST)」5.1節（2026年12月6日取得）。各制約の説明は当サイトによる要約です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            実務で「REST API」と呼ばれるものの多くは、論文の制約をすべて満たしているとは限りません。デジタル庁のガイドブックも、同書で扱うRESTは「Pragmatic REST」であるとし、厳密な適用は必須ではないとしています。RFC 9110も、HTTPの標準メソッドがリソースごとに異ならない理由として、統一インタフェースが可視性と再利用性を高めることを挙げ、参考文献として同論文を引いています。
          </p>
        </section>

        <section id="http" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">HTTPメソッドとステータスコード（RFC 9110・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Web APIの多くはHTTPの上で動きます。HTTPの意味論を定める現行の仕様は、IETFが2022年6月に公開したRFC 9110「HTTP Semantics」で、RFC 7231など9本の旧RFCを置き換えています。RFC 9110の表4に挙げられた標準メソッドは次の8つです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>メソッド</th>
                  <th className={th}>RFC 9110の説明（当サイト訳）</th>
                  <th className={th}>安全（safe）</th>
                  <th className={th}>冪等（idempotent）</th>
                </tr>
              </thead>
              <tbody>
                {methods.map((r) => (
                  <tr key={r.m}>
                    <td className={td}><code>{r.m}</code></td>
                    <td className={td}>{r.desc}</td>
                    <td className={td}>{r.safe}</td>
                    <td className={td}>{r.idem}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IETF RFC 9110 9.1節 表4、9.2.1節（Safe Methods）、9.2.2節（Idempotent Methods）（2026年12月6日取得）。RFC 9110は、汎用のサーバーはGETとHEADに対応しなければならず（MUST）、それ以外のメソッドは任意（OPTIONAL）としています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            「安全」とは、リクエストがサーバー上の状態を変えることを意図しない性質、「冪等」とは、同じリクエストを複数回送っても1回送った場合と同じ効果になることを意図する性質です。POSTはどちらにも当たりません。部分更新に使われるPATCHはRFC 9110には含まれず、RFC 5789（2010年3月）で追加されたメソッドです。デジタル庁のガイドブックは、CRUD操作に対応させる形として、Create：POST、Read：GET、Update：PUT（置換）もしくはPATCH（一部分のみ更新）、Delete：DELETEを推奨しています。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">ステータスコードの分類と件数（当サイト集計）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            RFC 9110は、ステータスコードを100〜599の3桁の整数とし、先頭の1桁で応答の分類を表すと定めています。当サイトでは、RFC 9110の15章で個別に定義されているステータスコードの節を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>分類</th>
                  <th className={th}>RFC 9110での名称</th>
                  <th className={thr}>定義数</th>
                  <th className={th}>Web APIでよく見る例</th>
                </tr>
              </thead>
              <tbody>
                {statusClasses.map((r) => (
                  <tr key={r.c}>
                    <td className={td}>{r.c}</td>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.n}</td>
                    <td className={td}>{r.ex}</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-medium">
                  <td className={td} colSpan={2}>合計</td>
                  <td className={tdr}>{statusTotal}</td>
                  <td className={td}>うち306・418の2件は「(Unused)」（未使用）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IETF RFC 9110 15章「Status Codes」（2026年12月6日取得）の15.x.x節の見出しを当サイトで数えました。429 Too Many Requests（RFC 6585）など、他のRFCで定義されたコードは含みません。「よく見る例」の選び方は当サイトによります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            定義数が最も多いのは4xx（クライアントエラー）の22件でした。API利用者の側から見ると、4xxはリクエストの内容を見直す必要があること、5xxはサーバー側の問題であることを示します。デジタル庁のガイドブックも、非同期処理の受付に202 Accepted、処理完了後の結果の案内に303 See Otherを返す設計例を示しています。
          </p>
        </section>

        <section id="openapi" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OpenAPI仕様（API仕様書の標準形式）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OpenAPI Specification（OAS）は、OpenAPI Initiativeが策定する、HTTP APIのインタフェースを記述するための標準形式です。公式仕様は、OASを「HTTP APIのための、プログラミング言語に依存しない標準的なインタフェース記述」と説明し、ソースコードや追加の文書を見なくても、人とコンピュータの両方がサービスの機能を把握できるようにするものとしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>版</th>
                  <th className={th}>公開日</th>
                  <th className={th}>改訂履歴の記載</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>3.2.1</td><td className={td}>2026年9月10日</td><td className={td}>パッチリリース（2026年12月6日時点の latest）</td></tr>
                <tr><td className={td}>3.2.0</td><td className={td}>2025年9月19日</td><td className={td}>3.2.0のリリース</td></tr>
                <tr><td className={td}>3.1.0</td><td className={td}>2021年2月15日</td><td className={td}>3.1.0のリリース</td></tr>
                <tr><td className={td}>3.0.3</td><td className={td}>2020年2月20日</td><td className={td}>パッチリリース</td></tr>
                <tr><td className={td}>3.0.0</td><td className={td}>2017年7月26日</td><td className={td}>3.0.0のリリース</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：OpenAPI Initiative「OpenAPI Specification v3.2.1」Appendix A: Revision History（https://spec.openapis.org/oas/latest.html、2026年12月6日取得）から主な版を抜粋。3.1.2・3.1.1・3.0.4などのパッチ版は省略しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            デジタル庁のガイドブックも、API仕様書をOpenAPI Specificationで記述することに触れています。後述するe-Gov法令API v2の仕様書は、ファイル冒頭に <code>openapi: 3.0.3</code> と記載されており、最新版ではない3.0系で書かれていました（当サイト確認）。公開中のAPIが必ずしも最新版のOASを使っているわけではないため、仕様書を読む際は冒頭の版を確認することをおすすめします。
          </p>
        </section>

        <section id="public" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的機関が提供するWeb APIの例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国や公的機関も、データをWeb APIで提供しています。当サイトで各公式ページを確認した結果は次のとおりです。利用の手続きは、APIによって異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>API</th>
                  <th className={th}>提供データ（公式ページの記載）</th>
                  <th className={th}>利用に必要な手続き</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>e-Gov法令検索「法令API Version 2」</td>
                  <td className={td}>法令一覧、法令履歴一覧、法令本文、添付ファイル、キーワード検索、法令本文ファイルの6つの取得API（仕様書の summary より）</td>
                  <td className={td}>当サイトの確認ではAPIキーなしで取得できました。仕様書に認証方式（securitySchemes）の定義はありません</td>
                </tr>
                <tr>
                  <td className={td}>政府統計の総合窓口（e-Stat）「API機能」</td>
                  <td className={td}>e-Statで提供している統計データを機械判読可能な形式で取得できる</td>
                  <td className={td}>「API機能をご利用いただくには、e-Statでのユーザ登録が必要です」と記載</td>
                </tr>
                <tr>
                  <td className={td}>gBizINFO（Gビズインフォ）「情報提供REST API」</td>
                  <td className={td}>法人番号の検索と、法人基本情報、届出・認定情報、表彰情報、財務情報、特許情報、調達情報、補助金情報、職場情報</td>
                  <td className={td}>事前の利用申請が必要。申請後に表示されるAPIトークンを使用</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令検索「法令API Version 2」仕様書、e-Stat「API機能」、gBizINFO「APIの利用」（いずれも2026年12月6日確認）。当サイトでは、ユーザ登録やトークンが必要なAPIは呼び出していません。</p>
        </section>

        <section id="try" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">e-Gov法令API v2を実行した結果（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            APIの「呼び出し方」と「返ってくる結果」を具体的に確認するため、当サイトでは2026年12月6日に、macOSのターミナルからcurlコマンドでe-Gov法令API v2を呼び出しました。APIキーは付けていません。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">1. 成功する呼び出し（200 OK）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            法令一覧取得API（<code>GET /laws</code>）に、法令名「個人情報の保護に関する法律」（URLエンコード済み）と取得件数2件を指定しました。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4 leading-6"><code>{`$ curl -s -w '\\nHTTP %{http_code}\\n' \\
  "https://laws.e-gov.go.jp/api/2/laws?law_title=%E5%80%8B%E4%BA%BA%E6%83%85%E5%A0%B1%E3%81%AE%E4%BF%9D%E8%AD%B7%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E6%B3%95%E5%BE%8B&limit=2"`}</code></pre>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto mb-4 leading-6"><code>{`{"total_count":17,"count":2,"next_offset":2,"laws":[{"law_info":{"law_type":"Act",
"law_id":"415AC0000000057","law_num":"平成十五年法律第五十七号", ... "promulgation_date":"2003-05-30"},
"revision_info":{ ... "law_title":"個人情報の保護に関する法律", ... "abbrev":"個人情報保護法", ...
"amendment_enforcement_date":"2026-11-02", ... }, ... }, ... ]}
HTTP 200`}</code></pre>
          <p className="text-xs text-slate-500 mb-4">当サイト実行（2026年12月6日）。応答はJSON（Content-Type: application/json）で、表示のため一部を「...」で省略しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            法令名は部分一致で検索されるため、「行政機関の保有する個人情報の保護に関する法律」なども含めて17件が該当し、そのうち指定した2件が返りました。<code>next_offset</code> は次の2件を取得する際の開始位置で、デジタル庁のガイドブックが推奨する「offset」と「limit」によるページネーションの形になっています。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">2. 失敗する呼び出し（400・404）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            続いて、取得件数に数字以外を渡した場合と、存在しない法令IDを指定した場合を試しました。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4 leading-6"><code>{`$ curl -s -w '\\nHTTP %{http_code}\\n' "https://laws.e-gov.go.jp/api/2/laws?limit=abc"
{"code":"400007","message":"取得件数（limit）が数字ではありません。"}
HTTP 400

$ curl -s -w '\\nHTTP %{http_code}\\n' "https://laws.e-gov.go.jp/api/2/law_data/000XX0000000000"
{"code":"404004","message":"指定のパラメータで取得できる法令本文ファイルは存在しません。"}
HTTP 404`}</code></pre>
          <p className="text-xs text-slate-500 mb-4">当サイト実行（2026年12月6日）。2つ目の法令IDは、当サイトが存在しない値として作成したものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらもRFC 9110の4xx（クライアントエラー）が返り、本文にはAPI独自の6桁のエラーコードと日本語のメッセージが入っていました。HTTPのステータスコードで大まかな分類を伝え、詳しい理由を本文で伝える設計です。デジタル庁のガイドブックも、エラーメッセージに含めるコードは既存のHTTPステータスコードだけでなく、より詳細なコードを定めることができるとしています。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">3. 法令種別ごとの件数（当サイト集計）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            法令一覧取得APIに <code>limit=1</code> と法令種別（<code>law_type</code>）を指定し、応答の <code>total_count</code> を種別ごとに取得しました。種別の名称は仕様書の定義によります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>law_type</th>
                  <th className={th}>仕様書の名称</th>
                  <th className={thr}>total_count</th>
                </tr>
              </thead>
              <tbody>
                {lawTypes.map((r) => (
                  <tr key={r.t}>
                    <td className={td}><code>{r.t}</code></td>
                    <td className={td}>{r.ja}</td>
                    <td className={tdr}>{r.n.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-medium">
                  <td className={td} colSpan={2}>種別を指定しない場合（全件）</td>
                  <td className={tdr}>9,582</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト実行（2026年12月6日6時台）。e-Gov法令検索のデータは随時更新されるため、件数は取得した時点の値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            種別ごとの件数を足すと{lawTypeSum.toLocaleString()}件となり、全件の9,582件と21件の差がありました。7つの種別をまとめて指定した場合は9,582件だったため、複数の種別で数えられる法令がある可能性がありますが、仕様書に説明はなく、理由は確認できていません。件数を利用する場合は、集計の条件を明記することをおすすめします。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">4. 仕様書から確認できること（当サイト確認）</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>仕様書（lawapi-v2.yaml）はOpenAPI 3.0.3形式で、info.version は 2.1.139、接続先（servers）は <code>https://laws.e-gov.go.jp/api/2</code> です。</li>
            <li>エンドポイントは6つで、すべてGETメソッドです。各操作のレスポンスとして200・400・500が定義されています。404は、当サイトの実行では返りましたが、操作ごとのレスポンス定義には含まれていませんでした（エラーの例示に404で始まるコードは記載されています）。</li>
            <li>仕様書の注意事項には、法令本文取得APIなどが返すJSON形式のデータは試行版で、仕様変更が発生する場合があると記載されています。</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令検索「法令API Version 2」仕様書（https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml、2026年12月6日取得）を当サイトで確認。</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            APIの設計・実装は、Webエンジニアやバックエンドエンジニアの業務で扱うことが多い分野です。デジタル庁のガイドブックが挙げるURI設計、HTTPメソッドの使い分け、ステータスコードとエラー設計、OpenAPIによる仕様書の整備、APIキーなどのセキュリティ対策は、職務経歴書で経験を説明する際の観点としても使えます。担当したAPIの方式（REST・GraphQL・gRPCなど）と、設計・実装・運用のどの工程を担当したかを分けて記載すると、伝わりやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            職種ごとの違いは<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニアとは</Link>と<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link>、GraphQLの求人については<Link href="/skill/graphql/" className="text-blue-600 hover:underline">GraphQLエンジニアの転職ガイド</Link>、サーバーサイドの言語については<Link href="/skill/nodejs/" className="text-blue-600 hover:underline">Node.jsエンジニアの転職ガイド</Link>でご説明しています。通信の階層の考え方は<Link href="/knowledge/osi-model/" className="text-blue-600 hover:underline">OSI参照モデル</Link>、関連する用語は<Link href="/knowledge/se-glossary/" className="text-blue-600 hover:underline">SE用語集</Link>で確認できます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月6日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>デジタル庁「第21回技術検討会議」（資料3-1 APIテクニカルガイドブック（案）の掲載ページ）：<a href="https://www.digital.go.jp/policies/development_management/fe5f0631-c978-42db-8416-6759cfa7e53a" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.digital.go.jp/policies/development_management/fe5f0631-c978-42db-8416-6759cfa7e53a</a></li>
            <li>デジタル庁「APIテクニカルガイドブック」（DS-464-2、2024年9月30日）PDF：<a href="https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/fe5f0631-c978-42db-8416-6759cfa7e53a/f6ca1b7b/20241001_policies_development_management_outline_04.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/fe5f0631-c978-42db-8416-6759cfa7e53a/f6ca1b7b/20241001_policies_development_management_outline_04.pdf</a></li>
            <li>Roy T. Fielding「Architectural Styles and the Design of Network-based Software Architectures」（2000年）：<a href="https://ics.uci.edu/~fielding/pubs/dissertation/top.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ics.uci.edu/~fielding/pubs/dissertation/top.htm</a></li>
            <li>同 第5章「Representational State Transfer (REST)」：<a href="https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm</a></li>
            <li>IETF RFC 9110「HTTP Semantics」（2022年6月）：<a href="https://www.rfc-editor.org/rfc/rfc9110.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc9110.html</a></li>
            <li>IETF RFC 5789「PATCH Method for HTTP」（2010年3月）：<a href="https://www.rfc-editor.org/rfc/rfc5789.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc5789.html</a></li>
            <li>OpenAPI Initiative「OpenAPI Specification v3.2.1」：<a href="https://spec.openapis.org/oas/latest.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://spec.openapis.org/oas/latest.html</a></li>
            <li>GraphQL Specification Versions：<a href="https://spec.graphql.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://spec.graphql.org/</a></li>
            <li>GraphQL Specification（September 2026 Edition）：<a href="https://spec.graphql.org/September2026/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://spec.graphql.org/September2026/</a></li>
            <li>gRPC「Introduction to gRPC」：<a href="https://grpc.io/docs/what-is-grpc/introduction/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://grpc.io/docs/what-is-grpc/introduction/</a></li>
            <li>The Open Group / IEEE「POSIX.1-2024（The Open Group Base Specifications Issue 8）」：<a href="https://pubs.opengroup.org/onlinepubs/9799919799/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pubs.opengroup.org/onlinepubs/9799919799/</a></li>
            <li>同 open, openat：<a href="https://pubs.opengroup.org/onlinepubs/9799919799/functions/open.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pubs.opengroup.org/onlinepubs/9799919799/functions/open.html</a></li>
            <li>e-Gov法令検索「法令API Version 2」（Swagger UI）：<a href="https://laws.e-gov.go.jp/api/2/swagger-ui" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/swagger-ui</a></li>
            <li>e-Gov法令検索「法令API Version 2」仕様書（lawapi-v2.yaml）：<a href="https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml</a></li>
            <li>政府統計の総合窓口（e-Stat）「API機能」：<a href="https://www.e-stat.go.jp/api/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/api/</a></li>
            <li>gBizINFO（Gビズインフォ）「APIの利用」：<a href="https://content.info.gbiz.go.jp/api/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://content.info.gbiz.go.jp/api/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "GraphQLエンジニアの転職ガイド", href: "/skill/graphql/" },
              { name: "Webエンジニアとは", href: "/knowledge/web-engineer/" },
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
              { name: "OSI参照モデル", href: "/knowledge/osi-model/" },
              { name: "システム設計", href: "/knowledge/system-design/" },
              { name: "SE用語集", href: "/knowledge/se-glossary/" },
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
