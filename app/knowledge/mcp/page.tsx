import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "MCPとは？AIと外部ツールをつなぐ規格の仕組みを、最小サーバーの実行結果と最新仕様で解説【2026年】";
const DESCRIPTION =
  "MCP（Model Context Protocol）は、AIアプリと外部のデータやツールをつなぐ共通規格です。ホスト・クライアント・サーバーの役割、API・RAGとの違い、2026-07-28版の変更点、当サイトで動かした最小サーバーの結果、安全に使うための注意点を公式資料で説明します。";
const URL = "/knowledge/mcp/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "MCPとは" },
  { id: "architecture", label: "仕組み：ホスト・クライアント・サーバー" },
  { id: "demo", label: "最小のMCPサーバーを動かした結果" },
  { id: "versions", label: "仕様の版と、2026-07-28版の主な変更" },
  { id: "security", label: "使う前に確認するセキュリティの注意点" },
  { id: "career", label: "エンジニアの業務との関わり" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "MCPとは簡単に言うと何ですか？",
    a: "AIアプリと、ファイル・データベース・外部サービスなどをつなぐ共通の接続規格です。接続方法が共通になるため、1つのMCPサーバーを複数のAIアプリから使えます。",
  },
  {
    q: "MCPとAPIの違いは何ですか？",
    a: "APIはサービスごとに仕様が異なる窓口です。MCPは、AIアプリが外部の機能を見つけて呼び出す方法を共通にした規格で、サーバーの内部で既存のAPIを呼び出すこともできます。",
  },
  {
    q: "MCPサーバーとは何ですか？",
    a: "データや機能をAIアプリに提供するプログラムです。手元のパソコンで動かすものと、ネットワーク越しに使うものがあります。",
  },
  {
    q: "MCPは無料で使えますか？",
    a: "規格とSDKは公開されており、利用料はありません。接続するAIアプリや外部サービスの料金は別にかかる場合があります。",
  },
  {
    q: "MCPサーバーは安全ですか？",
    a: "サーバーによります。手元で動かすサーバーは利用者と同じ権限でファイルや環境変数を読み取れるため、提供元の確認、版の固定、権限の制限が必要です。",
  },
];

export default function McpPage() {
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
          { name: "MCPとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">MCP（Model Context Protocol）とは？仕組みと最新仕様、最小サーバーの実行結果</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】MCPとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>MCP（Model Context Protocol）とは、AIアプリを外部のデータやツールに接続するための、公開された共通規格です。Anthropicが2024年11月に公開し、現在はAgentic AI Foundationのもとで運営されています。最新の仕様は2026年7月28日版です（2026年12月28日時点）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・AIアプリ（ホスト）が、接続用の部品（クライアント）を通じて、機能を提供するプログラム（サーバー）とやり取りします</li>
              <li>・サーバーが提供できる機能は、ツール・リソース・プロンプトの3種類です</li>
              <li>・手元で動かすMCPサーバーは利用者と同じ権限で動くため、提供元の確認と権限の制限が必要です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、MCPの公式仕様・公式ドキュメント・公式ブログを2026年12月28日に確認して作成しました。IT分野では、マイクロソフト認定資格（旧称 Microsoft Certified Professional）もMCPと略されることがありますが、本記事ではAIの接続規格を扱います。
          </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "Model Context Protocol 公式仕様（2026-07-28版）",
            "Model Context Protocol 公式ドキュメント・公式ブログ",
            "Anthropic「Introducing the Model Context Protocol」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">MCPとは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MCPは「Model Context Protocol」の略です。公式サイトは「AIアプリケーションを外部のシステムに接続するためのオープンソースの標準」と説明し、機器どうしの接続方法をそろえたUSB-Cにたとえています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            MCPがない場合、AIアプリごと、接続先のサービスごとに個別の連携を作る必要があります。接続の手順が共通になると、1つのMCPサーバーを複数のAIアプリから利用できます。MCPが決めているのは情報のやり取りの方法だけで、AIモデルの使い方は対象に含まれません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Anthropicが2024年11月25日に公開し、現在はLinux Foundation傘下のAgentic AI Foundationのもとで運営されています。
          </p>
        </section>

        <section id="architecture" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕組み：ホスト・クライアント・サーバー</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">説明</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ホスト</td><td className="border border-slate-200 px-3 py-2">利用者が操作するAIアプリ。1つ以上のクライアントを管理します</td><td className="border border-slate-200 px-3 py-2">Claude Desktop、Visual Studio Code</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">クライアント</td><td className="border border-slate-200 px-3 py-2">ホストの中で動き、サーバーと1対1で接続する部品</td><td className="border border-slate-200 px-3 py-2">ホストがサーバーごとに作成</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サーバー</td><td className="border border-slate-200 px-3 py-2">データや機能を提供するプログラム</td><td className="border border-slate-200 px-3 py-2">ファイルシステム、データベース、Sentryなどの接続用サーバー</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            サーバーが提供できる機能は3種類です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">機能</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ツール（Tools）</td><td className="border border-slate-200 px-3 py-2">AIモデルが実行する機能。検索、計算、データベースへの問い合わせなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リソース（Resources）</td><td className="border border-slate-200 px-3 py-2">利用者やAIモデルが参照するデータ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プロンプト（Prompts）</td><td className="border border-slate-200 px-3 py-2">利用者向けの定型の指示文や作業手順</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            通信にはJSON-RPC 2.0という形式を使います。標準の接続方法は、同じパソコンの中で動かす「stdio」と、ネットワーク越しに使う「Streamable HTTP」の2つです。以前使われていたHTTP+SSEは非推奨になっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <Link href="/knowledge/api/" className="text-blue-600 hover:underline">API</Link>との違いは、APIがサービスごとに異なる窓口であるのに対し、MCPはAIアプリから見た接続方法を共通にする規格である点です。MCPサーバーの内部で既存のAPIを呼び出す構成もとれます。外部の文書を検索して回答に使う<Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAG</Link>は回答の作り方の手法で、MCPはその検索先につなぐ手段として併用できます。
          </p>
        </section>

        <section id="demo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">最小のMCPサーバーを動かした結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕組みを確かめるため、税抜価格から税込価格を計算するツールを1つだけ持つサーバーを、最新仕様（2026-07-28版）のstdioの決まりに沿ってPythonの標準ライブラリだけで作り、実行しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import json, sys
VERSION, P = "2026-07-28", "io.modelcontextprotocol/"
TOOL = {"name": "tax_included", "description": "税抜価格から税込価格（10%）を計算する",
        "inputSchema": {"type": "object",
                        "properties": {"price": {"type": "integer"}}, "required": ["price"]}}
def handle(req):
    meta = req.get("params", {}).get("_meta", {})
    if P + "protocolVersion" not in meta or P + "clientCapabilities" not in meta:
        return {"error": {"code": -32602, "message": "Missing required _meta"}}
    if meta[P + "protocolVersion"] != VERSION:
        return {"error": {"code": -32022, "message": "Unsupported protocol version",
                          "data": {"supported": [VERSION],
                                   "requested": meta[P + "protocolVersion"]}}}
    ok = {"resultType": "complete", "_meta": {P + "serverInfo": {"name": "tax-demo", "version": "0.1.0"}}}
    cache = {"ttlMs": 3600000, "cacheScope": "public"}
    if req["method"] == "server/discover":
        return {"result": {**ok, **cache, "supportedVersions": [VERSION], "capabilities": {"tools": {}}}}
    if req["method"] == "tools/list":
        return {"result": {**ok, **cache, "tools": [TOOL]}}
    if req["method"] == "tools/call" and req["params"].get("name") == "tax_included":
        price = req["params"]["arguments"]["price"]
        return {"result": {**ok, "content": [{"type": "text", "text": f"{price * 110 // 100}円"}], "isError": False}}
    return {"error": {"code": -32601, "message": "Method not found"}}
for line in sys.stdin:                      # 1行＝1メッセージ（stdio の決まり）
    req = json.loads(line)
    if "id" in req:                         # 通知（id なし）には応答しない
        print(json.dumps({"jsonrpc": "2.0", "id": req["id"], **handle(req)}, ensure_ascii=False), flush=True)`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            クライアント側から1行ずつリクエストを送った結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">送ったリクエスト</th><th className="border border-slate-200 px-3 py-2 text-left">返ってきた内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">server/discover</td><td className="border border-slate-200 px-3 py-2">対応版「2026-07-28」と、ツール機能があること</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">tools/list</td><td className="border border-slate-200 px-3 py-2">ツール「tax_included」の名前・説明・引数の型</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">tools/call（price：1980）</td><td className="border border-slate-200 px-3 py-2">「2178円」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">tools/list（版を2025-11-25と指定）</td><td className="border border-slate-200 px-3 py-2">エラー -32022（対応していない版）と、対応版の一覧</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">tools/list（必須の_metaなし）</td><td className="border border-slate-200 px-3 py-2">エラー -32602（パラメーターの不正）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">initialize（旧版の接続開始手順）</td><td className="border border-slate-200 px-3 py-2">エラー -32601（メソッドが見つからない）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月28日、当サイトで実行（Python 3.9、macOS）。学習用の最小構成で、入力値の検証やキャンセル処理などは省いています。実際の開発では公式SDKの利用をお勧めします。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIモデルは、tools/listで受け取った名前と説明を読んで、どのツールを使うかを判断します。説明文が不正確だと誤った使い方につながるため、ツールの説明は仕様の一部として丁寧に書く必要があります。
          </p>
        </section>

        <section id="versions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕様の版と、2026-07-28版の主な変更</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MCPの仕様は日付で版を表します。公開されている版は次の5つです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">主な内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2024-11-05</td><td className="border border-slate-200 px-3 py-2">最初の版</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025-03-26</td><td className="border border-slate-200 px-3 py-2">HTTP+SSEをStreamable HTTPに置き換え、認可の枠組みを追加</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025-06-18</td><td className="border border-slate-200 px-3 py-2">構造化された出力と、利用者に追加情報を求める機能（Elicitation）を追加</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025-11-25</td><td className="border border-slate-200 px-3 py-2">時間のかかる処理を扱うTasksを試験的に導入</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2026-07-28</td><td className="border border-slate-200 px-3 py-2">最新版。接続の開始手順をなくし、リクエストごとに完結する方式に変更</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026-07-28版では、最初に行っていたinitializeのやり取りとセッションIDが廃止され、版とクライアントの機能を毎回のリクエストに含める方式になりました。Roots・Sampling・Loggingの3機能は非推奨です。それ以前の版を前提にした解説や見本のコードは、そのままでは最新版のサーバーと通信できない場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            今後は3月と9月の最終火曜日に仕様を公開する方針で、次の版は2027年3月30日が目標とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式SDKは10言語で提供されています。対応の充実度が最も高いTier 1は、TypeScript・Python・C#・Go・Rust・Ruby・Swiftの7言語です。JavaはTier 2、PHPとKotlinはTier 3です（2026年12月28日時点）。
          </p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使う前に確認するセキュリティの注意点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の資料は、手元のパソコンで動かすMCPサーバーについて、利用者と同じ権限で動く通常のプログラムであり、環境変数やファイルを読み取り、外部と通信できると注意しています。プロトコル自体に、サーバーの動作を制限する仕組みはありません。主な確認事項は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>提供元とパッケージ名を確かめ、似た名前の偽物でないかを見る</li>
            <li>「latest」ではなく、特定の版を指定して導入する</li>
            <li>使わなくなったサーバーは設定から外す</li>
            <li>サーバーごとに、必要最小限の権限だけを持つ認証情報を渡す</li>
            <li>読み書きできるフォルダを絞り、可能なら読み取り専用にする</li>
            <li>第三者のサーバーは、コンテナなどの隔離した環境で動かす</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕様は、ツールの実行前に利用者の同意を得ることや、人が実行を拒否できる状態を保つことも求めています。ツールの説明文に悪意のある指示を紛れ込ませる手口もあるため、信頼できないサーバーの説明文は安全とみなさない扱いが必要です。AIへの攻撃手法の全体像は<Link href="/knowledge/ai-security/" className="text-blue-600 hover:underline">AIセキュリティとは</Link>で整理しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの業務との関わり</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MCPに関わる作業には、社内システムをツールとして公開するサーバーの開発、権限と認証の設計、利用するサーバーの審査などがあります。公式の資料は組織向けに、承認済みサーバーの一覧の整備や、利用状況の把握を挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習の順番としては、JSONとHTTP、APIの基本を押さえたうえで、公式SDKのチュートリアルで小さなサーバーを作る方法があります。周辺の知識は<Link href="/knowledge/ai-driven-development/" className="text-blue-600 hover:underline">AI駆動開発とは</Link>・<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLMとは</Link>もご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>MCP公式「What is the Model Context Protocol?」：<a href="https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro</a></li>
            <li>MCP公式「Architecture overview」：<a href="https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture</a></li>
            <li>MCP仕様 2026-07-28版：<a href="https://modelcontextprotocol.io/specification/2026-07-28" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://modelcontextprotocol.io/specification/2026-07-28</a></li>
            <li>MCP仕様「Key Changes」：<a href="https://modelcontextprotocol.io/specification/2026-07-28/changelog" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://modelcontextprotocol.io/specification/2026-07-28/changelog</a></li>
            <li>MCP仕様「Deprecated Features」：<a href="https://modelcontextprotocol.io/specification/2026-07-28/deprecated" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://modelcontextprotocol.io/specification/2026-07-28/deprecated</a></li>
            <li>MCP公式「SDKs」：<a href="https://modelcontextprotocol.io/docs/2026-07-28/sdk" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://modelcontextprotocol.io/docs/2026-07-28/sdk</a></li>
            <li>MCP公式「Local Server Security」：<a href="https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security</a></li>
            <li>MCP公式ブログ「Two Years of MCP Builders」：<a href="https://blog.modelcontextprotocol.io/posts/mcp-turns-two/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://blog.modelcontextprotocol.io/posts/mcp-turns-two/</a></li>
            <li>MCP公式ブログ「A More Predictable Release Cycle for MCP」：<a href="https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/</a></li>
            <li>Anthropic「Introducing the Model Context Protocol」：<a href="https://www.anthropic.com/news/model-context-protocol" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.anthropic.com/news/model-context-protocol</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "RAGとは", href: "/knowledge/rag/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "AIセキュリティとは", href: "/knowledge/ai-security/" },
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
