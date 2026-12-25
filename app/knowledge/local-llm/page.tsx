import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ローカルLLMとは｜クラウドとの違い・実行ツール・主なモデルのライセンスと必要メモリの計算【2026年】";
const DESCRIPTION =
  "ローカルLLMとは、手元のPCや社内サーバーで動かす大規模言語モデルです。Ollama・llama.cpp・LM Studio・vLLMの対応OS、Gemma 4・Qwen・gpt-oss・Llamaのライセンス条件、必要メモリの計算表とHugging Faceの集計を整理しました。";
const URL = "/knowledge/local-llm/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "ローカルLLMの定義とクラウドAPIとの違い" },
  { id: "tools", label: "主な実行ツールの対応OSとライセンス" },
  { id: "models", label: "主なオープンウェイトモデル（公式モデルカードの記載）" },
  { id: "license", label: "商用利用の条件（ライセンスの原文）" },
  { id: "memory", label: "必要なメモリの目安（当サイト計算）" },
  { id: "hf", label: "Hugging Faceの公開モデルの集計（当サイト集計）" },
  { id: "business", label: "企業で利用するときの注意点（公的資料）" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2 align-top";
const tdr = "border border-slate-200 px-3 py-2 text-right align-top";

const toolRows = [
  {
    name: "Ollama",
    type: "コマンドライン・デスクトップアプリ・ローカルAPI",
    os: "macOS 14（Sonoma）以降、Windows 10 22H2以降、Linux",
    license: "MIT",
    release: "v0.40.26（2026年12月24日）",
    note: "Apple MシリーズはCPU・GPUに対応、Intel MacはCPUのみ。名前が「:cloud」で終わるクラウドモデルはOllamaのサーバーで推論されます",
  },
  {
    name: "llama.cpp",
    type: "C/C++の推論エンジン（コマンドライン・APIサーバー）",
    os: "配布バイナリはmacOS（arm64）、Windows（x64・arm64）、Ubuntu、Android",
    license: "MIT",
    release: "v1.2.0（2026年12月16日）",
    note: "モデル形式GGUFを扱います。macOSではMetal（GPU）が既定で有効です",
  },
  {
    name: "LM Studio",
    type: "デスクトップアプリ（GUI）",
    os: "macOS 14.0以降（Apple Siliconのみ）、Windows（x64・ARM）、Linux（x64・ARM64、Ubuntu 20.04以降）",
    license: "アプリは独自の利用規約（コマンドラインのlmsはMIT）",
    release: "—",
    note: "利用規約は「個人および／または社内業務の目的（personal and / or internal business purposes）」での利用を許諾。ローカル実行は無料プランに含まれます",
  },
  {
    name: "vLLM",
    type: "サーバー向けの推論・配信エンジン（Python）",
    os: "Linux（Windowsは非対応でWSLを案内）。Apple Siliconは別プロジェクトのvLLM-Metalで対応",
    license: "Apache-2.0",
    release: "v0.36.0（2026年12月25日）",
    note: "NVIDIA GPUはcompute capability 7.5以上、Python 3.11〜3.14",
  },
];

const modelRows = [
  { model: "Gemma 4（E4B／12B／26B A4B／31B）", vendor: "Google DeepMind", params: "E4B：8B（実効4.5B）／12B：11.95B／26B A4B：25.2B（有効3.8B）／31B：30.7B", context: "E4B：128K／その他：256K", license: "Apache 2.0", ja: "140以上の言語に対応と記載", dl: "31B-it：448万1,551" },
  { model: "Qwen3.8-27B", vendor: "Qwen（Alibaba）", params: "27B", context: "262,144（最大1,000,000まで拡張可と記載）", license: "Apache 2.0", ja: "今回確認したカードに対応言語の記載なし", dl: "319万6,974" },
  { model: "Qwen4-35B-A3B", vendor: "Qwen（Alibaba）", params: "35B（有効3B）＋n-gram埋め込み20B＋MTP 2B", context: "1,048,576", license: "Apache 2.0", ja: "今回確認したカードに対応言語の記載なし", dl: "53万6,454（12月3日公開）" },
  { model: "gpt-oss-20b／120b", vendor: "OpenAI", params: "20b：21B（有効3.6B）／120b：117B（有効5.1B）", context: "131,072（config.jsonの値）", license: "Apache 2.0", ja: "今回確認したカードに対応言語の記載なし", dl: "20b：481万7,723" },
  { model: "Ministral 3 14B", vendor: "Mistral AI", params: "言語13.5B＋画像0.4B", context: "256K", license: "Apache 2.0", ja: "対応言語に日本語を明記", dl: "16万397" },
  { model: "Llama 3.3 70B", vendor: "Meta", params: "70B", context: "128K", license: "Llama 3.3 Community License", ja: "対応8言語に日本語は含まれない", dl: "35万2,232" },
  { model: "Llama 4 Scout", vendor: "Meta", params: "109B（有効17B）", context: "10M", license: "Llama 4 Community License", ja: "対応12言語に日本語は含まれない", dl: "8万6,837" },
];

const memRows = [
  { model: "Gemma 4 E4B", params: "8.0", b16: "16.0", b8: "8.0", b4: "4.0" },
  { model: "Gemma 4 12B", params: "11.95", b16: "23.9", b8: "11.9", b4: "6.0" },
  { model: "Ministral 3 14B", params: "13.9", b16: "27.8", b8: "13.9", b4: "7.0" },
  { model: "gpt-oss-20b", params: "21", b16: "42.0", b8: "21.0", b4: "10.5" },
  { model: "Gemma 4 26B A4B", params: "25.2", b16: "50.4", b8: "25.2", b4: "12.6" },
  { model: "Qwen3.8-27B", params: "27", b16: "54.0", b8: "27.0", b4: "13.5" },
  { model: "Gemma 4 31B", params: "30.7", b16: "61.4", b8: "30.7", b4: "15.3" },
  { model: "Qwen4-35B-A3B", params: "57", b16: "114.0", b8: "57.0", b4: "28.5" },
  { model: "Llama 3.3 70B", params: "70", b16: "140.0", b8: "70.0", b4: "35.0" },
  { model: "Llama 4 Scout", params: "109", b16: "218.0", b8: "109.0", b4: "54.5" },
  { model: "gpt-oss-120b", params: "117", b16: "234.0", b8: "117.0", b4: "58.5" },
];

const ggufRows = [
  { model: "Gemma 4 12B", file: "gemma-4-12b-it-qat-q4_0.gguf（Google公式）", calc: "5.97", actual: "6.98", ratio: "1.17" },
  { model: "Gemma 4 26B A4B", file: "gemma-4-26B_q4_0-it.gguf（Google公式）", calc: "12.60", actual: "14.44", ratio: "1.15" },
  { model: "Gemma 4 31B", file: "gemma-4-31B_q4_0-it.gguf（Google公式）", calc: "15.35", actual: "17.65", ratio: "1.15" },
  { model: "Ministral 3 14B（言語13.5B）", file: "Q4_K_M.gguf（Mistral AI公式）", calc: "6.75", actual: "8.24", ratio: "1.22" },
  { model: "Ministral 3 14B（言語13.5B）", file: "Q8_0.gguf（Mistral AI公式）", calc: "13.50", actual: "14.36", ratio: "1.06" },
  { model: "Ministral 3 14B（言語13.5B）", file: "BF16.gguf（Mistral AI公式）", calc: "27.00", actual: "27.02", ratio: "1.00" },
  { model: "gpt-oss-20b", file: "gpt-oss-20b-MXFP4.gguf（ggml-org）", calc: "10.50", actual: "12.11", ratio: "1.15" },
  { model: "gpt-oss-120b", file: "gpt-oss-120b-MXFP4.gguf（ggml-org）", calc: "58.50", actual: "63.39", ratio: "1.08" },
];

const faqs = [
  {
    q: "ローカルLLMとは簡単に言うと何ですか？",
    a: "公開されたモデルの重み（オープンウェイト）をダウンロードし、手元のPCや社内のサーバーで推論させる大規模言語モデルの使い方です。入力した文章（プロンプト）を外部のAPIに送らずに処理できる点が、クラウドのAPIとの主な違いです。当サイトが確認した公的資料には「ローカルLLM」の定義はなく、一般的な呼び方として用いられています。",
  },
  {
    q: "ローカルLLMは無料で使えますか？",
    a: "Ollama・llama.cppはMITライセンス、vLLMはApache-2.0で公開されており、ソフトウェアの利用料はかかりません。LM Studioは独自の利用規約で、ローカル実行は無料プランに含まれます。モデルも多くは無償で公開されていますが、PCやGPUなどの機器と電気代は利用者の負担です。モデルごとのライセンス条件は別に確認が必要です。",
  },
  {
    q: "メモリは何GBあれば動きますか？",
    a: "重みだけで「パラメータ数×量子化ビット数÷8」バイトが必要です。当サイトの計算では、4ビット量子化で12Bのモデルが約6.0GB、27Bのモデルが約13.5GBです。実際のGGUFファイルは計算値の1.00〜1.22倍で、これに会話の長さに応じたKVキャッシュとOSの使用分が加わります。OpenAIはgpt-oss-20bについて「16GBのメモリ内で動作する」と記載し、LM Studioは16GB以上のメモリを推奨しています。",
  },
  {
    q: "ローカルLLMは商用利用できますか？",
    a: "モデルのライセンスによります。今回確認したGemma 4、Qwen3.8、Qwen4、gpt-oss、Ministral 3のモデルカードはApache 2.0です。Llama 4 Community Licenseは、公開日の前月の月間アクティブユーザー数が7億を超える場合はMetaへのライセンス申請が必要と定め、配布時には「Built with Llama」の表示を求めています。利用前に各モデルのライセンス原文をご確認ください。",
  },
  {
    q: "ローカルLLMなら情報漏えいの心配はありませんか？",
    a: "入力を外部に送らない構成にできますが、それだけで安全とはいえません。Ollamaでも名前が「:cloud」で終わるモデルはOllamaのサーバーで推論されます。社内の利用者向けにサーバーで提供する場合、AI事業者ガイドライン（第1.2版）が示すように、同じ事業者がAI提供者とAI利用者を兼ねることになり、アクセス管理や出力の確認などの対応が必要です。",
  },
];

export default function LocalLlmPage() {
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
          { name: "ローカルLLMとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ローカルLLMとは｜クラウドとの違い・実行ツール・主なモデルのライセンスと必要メモリ
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ローカルLLMとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ローカルLLMとは、公開されたモデルの重みを手元のPCや社内サーバーにダウンロードして動かす大規模言語モデルです。入力した文章を外部のAPIに送らずに処理できる一方、動かせるモデルの大きさは手元の機器のメモリで決まります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・主な実行ツールは、Ollama（MIT）、llama.cpp（MIT）、LM Studio（独自の利用規約）、vLLM（Apache-2.0）です。vLLMはLinux向けで、Windowsには対応していません</li>
              <li>・Gemma 4、Qwen3.8・Qwen4、gpt-oss、Ministral 3のモデルカードはApache 2.0です。Llamaは独自のライセンスで、月間アクティブユーザー数7億超の条件などがあります</li>
              <li>・重みに必要なメモリは「パラメータ数×ビット数÷8」で見積もれます。4ビットなら27Bのモデルで約13.5GBで、公式のGGUFファイルは計算値の1.00〜1.22倍でした（当サイト計算・照合）</li>
              <li>・Hugging Faceのテキスト生成モデルは46万1,511件、GGUF形式のモデルは24万1,035件が公開されています（2026年12月25日、当サイト確認）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、各実行ツールの公式ドキュメントとGitHubのリポジトリ情報、各社がHugging Faceで公開しているモデルカードとライセンス、総務省・経済産業省「AI事業者ガイドライン（第1.2版）」、個人情報保護委員会の注意喚起を当サイトで確認し、ローカルLLMの使い方と注意点を整理しました。必要メモリの表は公式のパラメータ数から当サイトで計算したもの、公開モデルの件数とダウンロード数はHugging FaceのAPIで当サイトが集計したものです。LLMそのものの定義や仕組みは<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM（大規模言語モデル）とは</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "Ollama・llama.cpp・LM Studio・vLLMの公式ドキュメントとGitHub",
            "Hugging Face 各社のモデルカード・API（当サイト集計）",
            "Meta「Llama 4 Community License Agreement」",
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」",
            "個人情報保護委員会「生成AIサービスの利用に関する注意喚起等」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ローカルLLMの定義とクラウドAPIとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ChatGPTやClaudeのようなクラウドのサービスでは、利用者が入力した文章は提供事業者のサーバーに送られ、そこで推論が行われます。これに対しローカルLLMでは、Meta・Google・Alibaba（Qwen）・OpenAI・Mistral AIなどが公開しているモデルの重み（オープンウェイト）をダウンロードし、自分の機器で推論させます。当サイトが確認した国の資料（AI事業者ガイドライン、AI法）には「ローカルLLM」という用語の定義はなく、一般的な呼び方として使われています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>ローカルLLM</th>
                  <th className={th}>クラウドのAPI・サービス</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>入力データの送信先</td>
                  <td className={td}>自分のPC・社内サーバー内で処理できます。ただし、ツールのクラウド機能を使うと外部に送られます（下記の注意を参照）</td>
                  <td className={td}>提供事業者のサーバーに送られます。学習への利用の有無などは事業者の規約で定められます</td>
                </tr>
                <tr>
                  <td className={td}>費用</td>
                  <td className={td}>主なツールとモデルは無償で公開されています。機器（メモリ・GPU）と電気代は利用者の負担です</td>
                  <td className={td}>多くはトークン数に応じた従量課金、または月額の契約です</td>
                </tr>
                <tr>
                  <td className={td}>動かせるモデルの大きさ・速度</td>
                  <td className={td}>機器のメモリと計算性能で決まります。Ollamaは「速度はハードウェアに依存し、強力なGPUのないコンピューターでは大きなモデルは遅い」と説明しています</td>
                  <td className={td}>事業者の設備で動くため、利用者の機器の性能には左右されません。パラメータ数が公表されていないモデルが多くあります（令和6年版情報通信白書はGPT-4のパラメータ数を非公表と注記）</td>
                </tr>
                <tr>
                  <td className={td}>モデルの更新</td>
                  <td className={td}>利用者がモデルを選び、入れ替えます。同じモデルを使い続けることもできます</td>
                  <td className={td}>事業者がモデルを更新・提供終了することがあります</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 当サイトによる整理です。Ollamaの説明はollama.com/downloadの記載（2026年12月25日確認）によります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            注意が必要なのは、ローカル向けのツールにもクラウドの機能が加わっていることです。Ollamaの公式ドキュメントは、クラウドモデルについて「推論はOllamaのクラウドサービスで行われる」と説明し、CLIでは名前が「:cloud」で終わるモデルがこれにあたります。同ドキュメントには、クラウド機能を無効にする方法も案内されています。LM Studioも、ローカル実行に加えて米国でホストされるクラウドのモデルを有料プランで提供しています。入力を外部に出さないことが目的であれば、どのモデルが手元で動いているかを設定で確認することが重要です。
          </p>
        </section>

        <section id="tools" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主な実行ツールの対応OSとライセンス</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ローカルLLMを動かすための代表的なツールについて、公式ドキュメントに記載された対応OSと、GitHubのリポジトリ情報（ライセンス・最新リリース）を当サイトで確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ツール</th>
                  <th className={th}>形態</th>
                  <th className={th}>対応OS（公式の記載）</th>
                  <th className={th}>ライセンス</th>
                  <th className={th}>最新リリース</th>
                  <th className={th}>補足</th>
                </tr>
              </thead>
              <tbody>
                {toolRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.os}</td>
                    <td className={td}>{r.license}</td>
                    <td className={td}>{r.release}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：docs.ollama.com（macOS・Windows・GPUの各ページ）、ollama.com/download、llama.cppのREADME・ビルド手順・リリースの配布ファイル、lmstudio.ai（System Requirements・利用規約・料金）、docs.vllm.ai（Installation・GPU）、GitHub APIのリポジトリ情報（いずれも2026年12月25日確認）。llama.cppは正式版（v1.2.0）とは別に、ビルド番号付きのリリース（2026年12月25日時点でb13710）も毎日公開されています。LM Studioのアプリはオープンソースではないため、リリース欄は「—」としています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            個人のPCで試す場合はOllamaまたはLM Studio、複数の利用者に向けてGPUサーバーで配信する場合はvLLMが、公式の記載上の対象に合っています。Ollama・llama.cpp・vLLMはいずれもOpenAI互換のAPIを提供しており、既存のアプリから接続先を切り替えて使えます。社内文書を検索して回答させる仕組みは<Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAGとは</Link>、画面上でAIアプリを組み立てる基盤は<Link href="/knowledge/dify/" className="text-blue-600 hover:underline">Difyとは</Link>でご説明しています。
          </p>
        </section>

        <section id="models" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なオープンウェイトモデル（公式モデルカードの記載）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各社がHugging Faceで公開しているモデルカードから、パラメータ数・コンテキスト長・ライセンス・対応言語を転記しました。ダウンロード数は、同じページに表示される「Downloads last month」（直近30日）の値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>モデル</th>
                  <th className={th}>提供元</th>
                  <th className={th}>パラメータ数</th>
                  <th className={th}>コンテキスト長（トークン）</th>
                  <th className={th}>ライセンス</th>
                  <th className={th}>日本語の記載</th>
                  <th className={thr}>直近30日のダウンロード数</th>
                </tr>
              </thead>
              <tbody>
                {modelRows.map((r) => (
                  <tr key={r.model}>
                    <td className={td}>{r.model}</td>
                    <td className={td}>{r.vendor}</td>
                    <td className={td}>{r.params}</td>
                    <td className={td}>{r.context}</td>
                    <td className={td}>{r.license}</td>
                    <td className={td}>{r.ja}</td>
                    <td className={tdr}>{r.dl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Hugging Faceの各モデルカード（google/gemma-4-12B-it、Qwen/Qwen3.8-27B、Qwen/Qwen4-35B-A3B、openai/gpt-oss-20b、mistralai/Ministral-3-14B-Instruct-2512）、MetaのGitHub（meta-llama/llama-models）のMODEL_CARD、ダウンロード数はHugging Face API（いずれも2026年12月25日確認）。「B」は10億パラメータです。ダウンロード数は指示調整版（-it・Instruct）のリポジトリの値で、量子化版などの派生リポジトリは含みません。MetaのLlamaは、2026年12月25日時点のllama.comとHugging Faceで確認できた最新版がLlama 4（2025年4月5日公開）です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            「有効（active）」は、MoE（Mixture of Experts）と呼ばれる構造で、1トークンの処理に実際に使われるパラメータ数です。計算量は有効パラメータ数に近くなりますが、Googleのモデルカードが「26B」の総パラメータに対して「4Bのサブセットだけを推論時に有効化する」と説明しているとおり、重みは総パラメータ分を読み込む必要があります。そのため、必要なメモリは総パラメータ数で見積もります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            日本語で使う場合は、対応言語の記載も確認が必要です。Llama 3.3のモデルカードは対応言語を英語・ドイツ語・フランス語など8言語、Llama 4は12言語と記載しており、いずれも日本語は含まれていません。Llama 4のカードは、対応言語以外での利用は想定外（Out-of-scope）としつつ、ライセンス等を守ったうえでのファインチューニングは認めています。Ministral 3は日本語を対応言語に明記し、Gemma 4は140以上の言語に対応すると記載しています。
          </p>
        </section>

        <section id="license" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">商用利用の条件（ライセンスの原文）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「オープン」と呼ばれるモデルでも、ライセンスの条件はモデルごとに異なります。主な条件を原文のまま引用します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ライセンス</th>
                  <th className={th}>対象（今回確認したもの）</th>
                  <th className={th}>主な条件（原文）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>Llama 4 Community License Agreement</td>
                  <td className={td}>Llama 4 Scout・Maverick</td>
                  <td className={td}>
                    「If, on the Llama 4 version release date, the monthly active users of the products or services made available by or for Licensee, or Licensee’s affiliates, is greater than 700 million monthly active users in the preceding calendar month, you must request a license from Meta」（公開日の前月の月間アクティブユーザー数が7億を超える場合は、Metaにライセンスを申請する必要があります）。配布する場合は「prominently display “Built with Llama”」、Llamaを使って改良したAIモデルを配布する場合は「include “Llama” at the beginning of any such AI model name」と定めています
                  </td>
                </tr>
                <tr>
                  <td className={td}>Llama 4 Acceptable Use Policy</td>
                  <td className={td}>Llama 4のマルチモーダルモデル</td>
                  <td className={td}>
                    「the rights granted under Section 1(a) of the Llama 4 Community License Agreement are not being granted to you if you are an individual domiciled in, or a company with a principal place of business in, the European Union」（EUに主たる事業所を置く企業等には権利を付与しない）。ただし、組み込んだ製品・サービスのエンドユーザーには適用しないと記載しています
                  </td>
                </tr>
                <tr>
                  <td className={td}>Llama 3.3 Community License Agreement</td>
                  <td className={td}>Llama 3.3 70B</td>
                  <td className={td}>Llama 4と同じく、月間アクティブユーザー数7億超の場合にMetaへのライセンス申請を求める条項（Additional Commercial Terms）があります</td>
                </tr>
                <tr>
                  <td className={td}>Apache License 2.0</td>
                  <td className={td}>Gemma 4、Qwen3.8-27B、Qwen4-35B-A3B、gpt-oss、Ministral 3</td>
                  <td className={td}>
                    再配布の条件として「You must give any other recipients of the Work or Derivative Works a copy of this License」「You must cause any modified files to carry prominent notices stating that You changed the files」などを定めています。利用者数による制限の条項はありません
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Meta「LLAMA 4 COMMUNITY LICENSE AGREEMENT」「Llama 3.3 Community License」（GitHub meta-llama/llama-models）、Meta「Llama 4 Acceptable Use Policy」（llama.com）、Gemma 4のライセンスページ（ai.google.devのリンク先でApache License 2.0の本文を掲載）、各モデルカードのlicense欄（いずれも2026年12月25日確認）。括弧内の日本語は当サイトによる要約です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Gemma 4のモデルカードは、ライセンス欄に「Apache 2.0」と記載し、リンク先のGoogleのページにはApache License 2.0の本文が掲載されています。OpenAIはgpt-ossのモデルカードで、Apache 2.0を「コピーレフトの制約や特許のリスクなく自由に構築できる」ライセンスと説明しています。なお、Hugging Faceで上位に表示される量子化版や追加学習版は、元のモデルとは別の作成者が公開しているものが多くあります。派生モデルを使う場合は、元のモデルのライセンスと派生版の記載の両方をご確認ください。
          </p>
        </section>

        <section id="memory" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必要なメモリの目安（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            モデルの重みは、1パラメータあたりのビット数（16ビット、8ビット、4ビットなど）で保存されます。ビット数を下げることを量子化と呼びます。重みの保存に必要なメモリは、次の式で見積もれます。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4">{`必要メモリ（GB）＝ パラメータ数 × 量子化ビット数 ÷ 8 ÷ 10億
例：Qwen3.8-27B を4ビットで動かす場合
    27,000,000,000 × 4 ÷ 8 ÷ 1,000,000,000 ＝ 13.5GB`}</pre>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>モデル</th>
                  <th className={thr}>総パラメータ数（B）</th>
                  <th className={thr}>16ビット（GB）</th>
                  <th className={thr}>8ビット（GB）</th>
                  <th className={thr}>4ビット（GB）</th>
                </tr>
              </thead>
              <tbody>
                {memRows.map((r) => (
                  <tr key={r.model}>
                    <td className={td}>{r.model}</td>
                    <td className={tdr}>{r.params}</td>
                    <td className={tdr}>{r.b16}</td>
                    <td className={tdr}>{r.b8}</td>
                    <td className={tdr}>{r.b4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 当サイト計算（2026年12月25日）。パラメータ数は各公式モデルカードの記載値で、Qwen4-35B-A3Bはn-gram埋め込み20BとMTP 2Bを含む57B、Ministral 3 14Bは画像エンコーダーを含む13.9Bで計算しています。重みのみの値で、KVキャッシュ（会話の長さに比例して増えます）、実行ツールやOSが使う分は含みません。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-3">公式のGGUFファイルとの照合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算式が実際とどの程度合うかを確かめるため、Hugging FaceのAPIで公式リポジトリのGGUFファイル（llama.cppなどで使う形式）のサイズを取得し、計算値と比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>モデル</th>
                  <th className={th}>ファイル</th>
                  <th className={thr}>計算値（GB）</th>
                  <th className={thr}>実ファイル（GB）</th>
                  <th className={thr}>実ファイル÷計算値</th>
                </tr>
              </thead>
              <tbody>
                {ggufRows.map((r) => (
                  <tr key={r.file}>
                    <td className={td}>{r.model}</td>
                    <td className={td}>{r.file}</td>
                    <td className={tdr}>{r.calc}</td>
                    <td className={tdr}>{r.actual}</td>
                    <td className={tdr}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 当サイト集計（2026年12月25日、Hugging Face APIのファイル一覧で取得したバイト数を10億で割った値）。画像入力用の別ファイル（mmproj）は含みません。Ministral 3は言語モデル部分の13.5Bで計算しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            16ビット（BF16）のファイルは計算値とほぼ一致し（1.00倍）、8ビットは1.06倍、4ビット系は1.08〜1.22倍でした。4ビットの量子化形式は、ブロックごとの倍率の情報を持つことや、一部の層を高い精度のまま残すことから、実ファイルのほうが大きくなると考えられます。おおまかな見積もりとしては、4ビットの計算値に2割程度を加え、さらにKVキャッシュとOSの分の余裕を見込むのが目安です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            公式の記載とも整合します。OpenAIはgpt-oss-20bを「16GBのメモリ内で動作する（run within 16GB of memory）」と記載しており、上の照合で実ファイルは12.11GBでした。LM StudioはmacOSで16GB以上のメモリを推奨し、8GBのMacでは小さなモデルと控えめなコンテキスト長にとどめるよう案内しています。Windowsでは16GB以上のメモリと4GB以上の専用VRAMを推奨しています。
          </p>
        </section>

        <section id="hf" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Hugging Faceの公開モデルの集計（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            オープンウェイトのモデルの多くはHugging Faceで配布されています。2026年12月25日に、同サイトのモデル一覧の件数表示と公開API（https://huggingface.co/api/models）を使い、公開状況を集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>件数</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>公開モデルの総数</td><td className={tdr}>3,360,675件</td></tr>
                <tr><td className={td}>うちテキスト生成（pipeline_tag=text-generation）</td><td className={tdr}>461,511件</td></tr>
                <tr><td className={td}>うちGGUF形式（library=gguf）</td><td className={tdr}>241,035件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 当サイト集計（2026年12月25日）。Hugging Faceのモデル一覧ページ（絞り込みなし、pipeline_tag=text-generation、library=gguf）に含まれる総件数の値です。件数は随時増減します。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            次に、テキスト生成モデルのうち直近30日のダウンロード数が多い上位100件のライセンス欄を集計しました。また、GGUF形式のテキスト生成モデルの上位100件について、元になったモデル（base_model欄）の提供元を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>集計対象</th>
                  <th className={th}>結果</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>テキスト生成 上位100件のライセンス欄</td>
                  <td className={td}>apache-2.0が60件、mitが19件、other（独自ライセンス等）が12件、記載なしが5件、llama3.1・llama3.2・gemma・bigscience-bloom-rail-1.0が各1件</td>
                </tr>
                <tr>
                  <td className={td}>テキスト生成 上位100件の公開者</td>
                  <td className={td}>Qwenが27件で最多</td>
                </tr>
                <tr>
                  <td className={td}>GGUF 上位100件のライセンス欄</td>
                  <td className={td}>apache-2.0が61件、otherが18件、mitが16件、記載なしが3件、cc-by-nc-4.0・cc-by-4.0が各1件</td>
                </tr>
                <tr>
                  <td className={td}>GGUF 上位100件の元モデル</td>
                  <td className={td}>base_model欄が「Qwen/」で始まるものが38件（上位100件のダウンロード数合計の39.2％）。公開者は、Qwen公式（9件）よりも、量子化版を作成する第三者（unslothが13件など）が多い結果でした</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 当サイト集計（2026年12月25日）。APIのdownloadsの値は、各モデルページの「Downloads last month」と一致することを確認しています。Hugging Faceの説明では、GGUFファイルはリポジトリ内のすべてのファイルがダウンロード数に数えられます。base_model欄は公開者の自己申告で、派生モデルの派生は数えていないため、元がQwenのモデルは実際にはこれより多い可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ダウンロード数の上位では、ライセンス欄がApache 2.0またはMITのモデルが約8割を占めました。一方で、GGUFの上位100件のうち22件は、名前に「Uncensored」「Abliterated」「Heretic」を含む第三者の派生版でした（当サイト集計）。当サイトが確認した1件のモデルカードは、元のモデルより回答の拒否（refusals）を減らしたと説明しており、いずれも元のモデルの提供元が公開したものではありません。業務で使う場合は、ダウンロード数だけでなく、公開者が元のモデルの提供元かどうかを確認してから選ぶことをおすすめします。
          </p>
        </section>

        <section id="business" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業で利用するときの注意点（公的資料）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人情報保護委員会「生成AIサービスの利用に関する注意喚起等」（令和5年6月2日）は、個人情報取扱事業者が本人の同意なく個人データを含むプロンプトを生成AIサービスに入力し、それが応答結果の出力以外の目的で取り扱われる場合、「個人情報保護法の規定に違反することとなる可能性がある」としています。そのうえで、提供事業者が個人データを機械学習に利用しないこと等を十分に確認するよう求めています。入力が外部の事業者に渡らない構成にできる点は、ローカルLLMが検討される理由の1つです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、自社でモデルを動かす場合は、自社が担う役割が増えます。総務省・経済産業省「AI事業者ガイドライン（第1.2版）」（令和8年3月31日）は、事業者を「AI開発者」「AI提供者」「AI利用者」に分け、「AIの活用方法によっては同一の事業者がAI開発者、AI提供者又はAI利用者の複数を兼ねる場合もある」としています。ローカルLLMを社内向けのサービスとして提供する場合、情報システム部門は提供者として、社員は利用者として、それぞれの取り組み事項を確認する必要があると当サイトでは整理しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>AI事業者ガイドラインの記載（AI利用者向け）</th>
                  <th className={th}>ローカルLLMで確認したい点（当サイト整理）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>「AIシステム・サービスへ個人情報を不適切に入力することがないよう注意を払う」（U-4）</td>
                  <td className={td}>手元で動かす場合でも、ログや会話履歴の保存先と閲覧できる人の範囲を決めておく</td>
                </tr>
                <tr>
                  <td className={td}>「AIシステム・サービスに機密情報等を不適切に入力することがないよう注意を払う」（U-5）</td>
                  <td className={td}>クラウドモデルやWeb検索など、外部に通信する機能が無効になっているかを確認する</td>
                </tr>
                <tr>
                  <td className={td}>「AIの出力について精度及びリスクの程度を理解し、様々なリスク要因を確認した上で利用する」（U-2）</td>
                  <td className={td}>小さなモデルや強い量子化では出力の質が変わりうるため、業務の用途で事前に試す</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：総務省・経済産業省「AI事業者ガイドライン（第1.2版）」第5部（AI利用者に関する事項）、個人情報保護委員会「生成AIサービスの利用に関する注意喚起等」（いずれも2026年12月25日確認）。右列は当サイトの整理で、ガイドラインの記載ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、ダウンロードしたモデルはライセンスの条件（前述）と、Llama 4のように別に定められた利用規定（Acceptable Use Policy）の対象になります。事実と異なる内容をもっともらしく出力するハルシネーションはローカルLLMでも生じるため、出力の確認は欠かせません。生成AIの全体像や国内の利用状況は<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIとは</Link>でご説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ローカルLLMの導入では、モデルの選定（ライセンス・対応言語・必要メモリ）、GPUサーバーの構築、vLLMなどによる配信、RAGによる社内文書との連携、利用ログの管理といった作業が発生します。インフラ、セキュリティ、アプリケーション開発の経験をそのまま活かせる領域です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            職種としての動向は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>、LLMを使ったアプリケーション開発での転職は<Link href="/skill/generative-ai/" className="text-blue-600 hover:underline">生成AIエンジニアの転職ガイド</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Ollama「Download」：https://ollama.com/download</li>
            <li>Ollama Docs「macOS」：https://docs.ollama.com/macos</li>
            <li>Ollama Docs「Windows」：https://docs.ollama.com/windows</li>
            <li>Ollama Docs「GPU」：https://docs.ollama.com/gpu</li>
            <li>Ollama Docs「Cloud」：https://docs.ollama.com/cloud</li>
            <li>GitHub ollama/ollama：https://github.com/ollama/ollama</li>
            <li>GitHub ggml-org/llama.cpp（README・docs/build.md・Releases）：https://github.com/ggml-org/llama.cpp</li>
            <li>LM Studio「System Requirements」：https://lmstudio.ai/docs/app/system-requirements</li>
            <li>LM Studio「Terms」：https://lmstudio.ai/app-terms</li>
            <li>LM Studio「Pricing」：https://lmstudio.ai/pricing</li>
            <li>vLLM「Installation」：https://docs.vllm.ai/en/latest/getting_started/installation/</li>
            <li>vLLM「GPU」：https://docs.vllm.ai/en/stable/getting_started/installation/gpu/</li>
            <li>GitHub vllm-project/vllm：https://github.com/vllm-project/vllm</li>
            <li>Hugging Face google/gemma-4-12B-it：https://huggingface.co/google/gemma-4-12B-it</li>
            <li>Google「Gemma 4 License」：https://ai.google.dev/gemma/docs/gemma_4_license</li>
            <li>Hugging Face Qwen/Qwen3.8-27B：https://huggingface.co/Qwen/Qwen3.8-27B</li>
            <li>Hugging Face Qwen/Qwen4-35B-A3B：https://huggingface.co/Qwen/Qwen4-35B-A3B</li>
            <li>Hugging Face openai/gpt-oss-20b：https://huggingface.co/openai/gpt-oss-20b</li>
            <li>Hugging Face openai/gpt-oss-120b：https://huggingface.co/openai/gpt-oss-120b</li>
            <li>Hugging Face mistralai/Ministral-3-14B-Instruct-2512：https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512</li>
            <li>Meta「Llama 4 MODEL_CARD」「LLAMA 4 COMMUNITY LICENSE AGREEMENT」：https://github.com/meta-llama/llama-models/tree/main/models/llama4</li>
            <li>Meta「Llama 3.3 MODEL_CARD」「Llama 3.3 Community License」：https://github.com/meta-llama/llama-models/tree/main/models/llama3_3</li>
            <li>Meta「Llama 4 Acceptable Use Policy」：https://www.llama.com/llama4/use-policy/</li>
            <li>Hugging Face「Models」：https://huggingface.co/models</li>
            <li>Hugging Face Hub API：https://huggingface.co/api/models</li>
            <li>Hugging Face「Models Download Stats」：https://huggingface.co/docs/hub/models-download-stats</li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編：https://www.soumu.go.jp/main_content/001064279.pdf</li>
            <li>個人情報保護委員会「生成AIサービスの利用に関する注意喚起等」：https://www.ppc.go.jp/news/careful_information/230602_AI_utilize_alert/</li>
            <li>総務省「令和6年版 情報通信白書」主要なLLMの概要：https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd141110.html</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "RAGとは", href: "/knowledge/rag/" },
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "Difyとは", href: "/knowledge/dify/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "生成AIエンジニアの転職ガイド", href: "/skill/generative-ai/" },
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
