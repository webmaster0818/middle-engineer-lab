import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "OpenAI APIの料金｜モデル別の単価表と月額の試算・支払い方法【2026年】";
const DESCRIPTION =
  "OpenAI APIの料金を公式の料金ページで確認し、主要モデルの100万トークン単価を表にまとめました。日本語の文章を実測したトークン数による月額の試算、Batchとキャッシュの差、前払いクレジットの期限、消費税の扱いもご説明します。";
const URL = "/knowledge/openai-api-pricing/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "price", label: "主要モデルの単価（100万トークンあたり）" },
  { id: "estimate", label: "日本語の実測トークン数による月額の試算（当サイト計算）" },
  { id: "tier", label: "処理区分による料金の違い（Batch・Flex・Fastなど）" },
  { id: "cache", label: "プロンプトキャッシュの料金" },
  { id: "other", label: "ツール・画像・音声・埋め込みの料金" },
  { id: "old", label: "停止が予定されている旧モデル" },
  { id: "free", label: "ChatGPTの有料プランとの違いと無料で使える範囲" },
  { id: "payment", label: "支払い方法・クレジットの有効期限・消費税" },
  { id: "limit", label: "利用階層と使用量の上限" },
  { id: "saving", label: "料金を抑える方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

const prices = [
  { model: "GPT-6.3 Astra", use: "最も難しい作業向けの最上位モデル", input: "$8.00", cached: "$0.40", output: "$40.00" },
  { model: "GPT-6.2 Sol", use: "日常の業務からエージェントまでの標準モデル", input: "$2.00", cached: "$0.10", output: "$10.00" },
  { model: "GPT-6.1 Terra", use: "画像の読み取りや文章作成向けの高速モデル", input: "$1.00", cached: "$0.05", output: "$5.00" },
  { model: "GPT-6 Luna", use: "大量処理向けの最も効率のよいモデル", input: "$0.10", cached: "$0.01", output: "$0.50" },
];

const samples = [
  { name: "指示文と社内資料（毎回同じ内容を送る部分）", chars: "1,895", tokens: "1,398", ratio: "0.74" },
  { name: "利用者の質問", chars: "118", tokens: "80", ratio: "0.68" },
  { name: "チャットボットの回答", chars: "403", tokens: "287", ratio: "0.71" },
  { name: "会議の文字起こし", chars: "963", tokens: "666", ratio: "0.69" },
  { name: "議事録（要約）", chars: "361", tokens: "294", ratio: "0.81" },
];

const chat = [
  { model: "GPT-6.3 Astra", std: "$233.04（約37,729円）", cache: "$140.21（約22,700円）", reason: "$433.04（約70,109円）" },
  { model: "GPT-6.2 Sol", std: "$58.26（約9,432円）", cache: "$35.05（約5,675円）", reason: "$108.26（約17,527円）" },
  { model: "GPT-6.1 Terra", std: "$29.13（約4,716円）", cache: "$17.53（約2,838円）", reason: "$54.13（約8,764円）" },
  { model: "GPT-6 Luna", std: "$2.91（約472円）", cache: "$1.82（約294円）", reason: "$5.41（約876円）" },
];

const minutes = [
  { model: "GPT-6.3 Astra", std: "$17.58（約2,846円）", batch: "$8.79（約1,423円）" },
  { model: "GPT-6.2 Sol", std: "$4.40（約712円）", batch: "$2.20（約356円）" },
  { model: "GPT-6.1 Terra", std: "$2.20（約356円）", batch: "$1.10（約178円）" },
  { model: "GPT-6 Luna", std: "$0.22（約36円）", batch: "$0.11（約18円）" },
];

const tiers = [
  { name: "Standard", rate: "基準", note: "通常の処理です。" },
  { name: "Batch", rate: "50％引き", note: "依頼をまとめて送り、24時間以内の完了を待つ方式です。24時間以内に終わらなかった分は期限切れとなり、完了した分の結果は受け取れます。" },
  { name: "Flex", rate: "Batchと同じ単価", note: "応答が遅く、一時的に使えない場合がある方式です。終了に向けた案内が出ており、GPT-6.3 Astra・GPT-6.2 Solでは使えません。" },
  { name: "バックグラウンド処理の完了枠", rate: "2時間枠は30％引き、8時間枠は40％引き", note: "Responses APIの公開ベータ版で、上の4モデルが対象です。" },
  { name: "Fast", rate: "Standardの2倍（上の4モデル）", note: "応答を速くする方式です。2026年7月30日に「Priority processing」から名称が変わりました。" },
  { name: "Ultrafast", rate: "GPT-6.2 Solは3倍", note: "上の4モデルではGPT-6.2 Solのみ対応しています。2027年3月1日（太平洋時間）からは6倍になると案内されています。" },
];

const others = [
  { kind: "ウェブ検索（ツール）", price: "1,000回あたり$10.00", note: "検索で取り込んだ文章のトークン料金が別に加わります" },
  { kind: "ファイル検索（ツール）", price: "1,000回あたり$2.50、保存は1GBあたり1日$0.10", note: "保存は1GBまで無料です" },
  { kind: "コード実行環境（1GB）", price: "20分のセッションあたり$0.03", note: "対象のセッションは分単位で課金され、最低5分です" },
  { kind: "画像生成（gpt-image-2.6-sunburst／flare）", price: "画像：入力$8.00・出力$30.00、文章の入力$5.00（100万トークン）", note: "1枚あたりの目安は公式の計算ツールで確認できます" },
  { kind: "文字起こし（gpt-transcribe）", price: "1分あたり$0.0045", note: "60分の音声で$0.27（約44円）の計算です" },
  { kind: "音声対話（gpt-live-1.2）", price: "音声は1分あたり$0.05、待機中は1分あたり$0.02", note: "秒単位で課金されます。裏側で使うモデルやツールの料金は別です" },
  { kind: "埋め込み（text-embedding-3-small／large）", price: "$0.02／$0.13（100万トークン）", note: "文章を数値に変換し、検索などに使います" },
  { kind: "有害表現の判定（omni-moderation-latest）", price: "無料", note: "月間の使用量上限にも含まれません" },
];

const oldModels = [
  { model: "gpt-4o", input: "$2.50", output: "$10.00", stop: "2027年1月14日", next: "gpt-6-luna" },
  { model: "gpt-4o-mini", input: "$0.15", output: "$0.60", stop: "2027年1月14日", next: "gpt-6-luna" },
  { model: "gpt-4.1", input: "$2.00", output: "$8.00", stop: "2027年1月14日", next: "gpt-6-luna" },
  { model: "gpt-4.1-mini", input: "$0.40", output: "$1.60", stop: "2027年1月14日", next: "gpt-6-luna" },
  { model: "gpt-5.1", input: "$1.25", output: "$10.00", stop: "2027年4月1日", next: "gpt-6.2-sol" },
  { model: "gpt-5.4-nano", input: "$0.20", output: "$1.25", stop: "2027年4月1日", next: "gpt-6-luna" },
];

const usageTiers = [
  { tier: "Free", cond: "対応している国・地域の利用者", limit: "$100" },
  { tier: "Build", cond: "クレジットの購入額が累計$5", limit: "$500" },
  { tier: "Launch", cond: "クレジットの購入額が累計$100", limit: "$5,000" },
  { tier: "Grow", cond: "クレジットの購入額が累計$500", limit: "$200,000" },
];

const faqs = [
  {
    q: "OpenAI APIの料金はいくらですか？",
    a: "使った分だけ支払う従量課金です。2026年12月26日時点の標準的なモデルであるGPT-6.2 Solは、100万トークンあたり入力$2.00、キャッシュ入力$0.10、出力$10.00です。最も安いGPT-6 Lunaは、入力$0.10、出力$0.50です。最新の単価は、ご利用前に公式の料金ページでご確認ください。",
  },
  {
    q: "ChatGPT Plusに加入していれば、APIも使えますか？",
    a: "ChatGPTとAPIの請求は別の仕組みで、API料金はChatGPTの月額とは別に請求されます。対象となるChatGPT ProとBusinessの契約者は、特典としてAPI用のクレジットを受け取れますが、Plusは対象外と案内されています。",
  },
  {
    q: "OpenAI APIに無料枠はありますか？",
    a: "誰でも一律に使える無料クレジットの案内は、今回確認した公式ページ（料金、利用階層、前払い、クイックスタート）には見当たりませんでした。GPT-6.1 TerraとGPT-6 Lunaのモデルページでは、利用階層「Free」は「Not supported（非対応）」と記載されています。無料で使えるのは、有害表現の判定（Moderation）や入力トークン数を数えるAPIなどです。",
  },
  {
    q: "購入したクレジットに有効期限はありますか？",
    a: "あります。OpenAIのヘルプでは、購入したクレジットの期限は1年で、2026年11月13日より後に日本で購入したクレジットは180日と案内されています。期限の延長はできず、原則として返金もされません。",
  },
  {
    q: "日本からの利用に消費税はかかりますか？",
    a: "OpenAIのヘルプでは、日本でOpenAIから直接購入する場合、2025年1月1日から10％の消費税を請求すると案内されています。個別に交渉した法人契約（Enterpriseなど）は、原則としてリバースチャージ方式の対象となり、請求書に消費税は加算されません。",
  },
  {
    q: "使いすぎを防ぐ方法はありますか？",
    a: "組織、プロジェクト、APIキーのそれぞれに月間の利用上限（ハードリミット）を設定できます。上限に達すると、APIはエラーを返します。ただし、停止は即時ではなく、設定額をわずかに超える場合があると説明されています。前払いの残高が減ったときに自動でクレジットを購入する設定は、初回の設定時に有効になっているため、不要な場合は無効にします。",
  },
];

export default function OpenaiApiPricingKnowledgePage() {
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
          { name: "OpenAI APIの料金" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          OpenAI APIの料金｜モデル別の単価表と月額の試算・支払い方法
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月26日 | 公式情報の確認日: 2026年12月26日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】OpenAI APIの料金</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>OpenAI APIは、使ったトークン（文章を分割した単位）の量に応じて支払う従量課金です。標準的なモデルのGPT-6.2 Solは、100万トークンあたり入力$2.00・キャッシュ入力$0.10・出力$10.00です（2026年12月26日確認、税別）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・最上位のGPT-6.3 Astraは入力$8.00・キャッシュ入力$0.40・出力$40.00、GPT-6.1 Terraは入力$1.00・キャッシュ入力$0.05・出力$5.00、最も安いGPT-6 Lunaは入力$0.10・キャッシュ入力$0.01・出力$0.50です</li>
              <li>・計算例：社内向けチャットボットで月1万件に回答する場合、GPT-6.2 Solで$58.26（約9,432円）、GPT-6 Lunaで$2.91（約472円）です（当サイトの試算、推論トークンを含まない場合）</li>
              <li>・ChatGPTの有料プランとは別の請求です。日本で直接購入する場合は10％の消費税が加わります</li>
            </ul>
          </div>
        </section>

        <DataNote
          surveyedAt="2026年12月26日"
          sources={[
            "OpenAI「Pricing」",
            "OpenAI「Models」「Deprecations」「Rate limits」",
            "OpenAI Help Center",
            "日本銀行「外国為替市況」",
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

        <section id="price" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要モデルの単価（100万トークンあたり）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OpenAIの「Models」のページで主要モデル（Featured models）として紹介されている4つのモデルについて、「Pricing」のページに記載された標準処理（Standard）の単価をまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>モデル</th>
                  <th className={th}>位置づけ</th>
                  <th className={th}>入力</th>
                  <th className={th}>キャッシュ入力</th>
                  <th className={th}>出力</th>
                </tr>
              </thead>
              <tbody>
                {prices.map((r) => (
                  <tr key={r.model}>
                    <td className={td}>{r.model}</td>
                    <td className={td}>{r.use}</td>
                    <td className={td}>{r.input}</td>
                    <td className={td}>{r.cached}</td>
                    <td className={td}>{r.output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：OpenAI「Pricing」「Models」（2026年12月26日確認）。位置づけは当サイトによる要約です。入力が27万2,000トークン以下の依頼に適用される単価で、消費税は含みません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            <strong>単価とモデルの構成は短い間隔で変わります。お申し込みやシステムへの組み込みの前に、公式の料金ページで最新の単価をご確認ください。</strong>たとえばGPT-5.6 Solは、2026年8月21日に入力$4・出力$20の期間限定価格（少なくとも2026年11月21日まで）が案内されましたが、12月26日時点の料金表では入力$5.00・出力$30.00です。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">料金を読むときの注意点</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>入力が27万2,000トークンを超える依頼では、その依頼の全体について、入力とキャッシュの単価が2倍、出力の単価が1.5倍になります。</li>
            <li>回答の前にモデルが内部で考える「推論トークン」は、回答文としては表示されませんが、出力トークンとして課金されます。OpenAIは、問題の難しさにより数百から数万トークンになる場合があると説明しています。</li>
            <li>データの処理地域を指定する場合は、2026年3月5日以降に公開されたモデルで10％の加算があります。</li>
          </ul>
        </section>

        <section id="estimate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本語の実測トークン数による月額の試算（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OpenAIは英語の目安として「1トークンは約4文字」と説明していますが、日本語には当てはまりません。当サイトでは、業務を想定した日本語の見本文を5種類作成し、OpenAIが公開しているライブラリ「tiktoken」（バージョン0.14.0、o200k_base）でトークン数を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>見本文（当サイト作成）</th>
                  <th className={th}>文字数</th>
                  <th className={th}>トークン数</th>
                  <th className={th}>1文字あたり</th>
                </tr>
              </thead>
              <tbody>
                {samples.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.chars}</td>
                    <td className={td}>{r.tokens}</td>
                    <td className={td}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト実測（2026年12月26日）。文字数は改行を除きます。o200k_baseは、tiktokenの対応表でGPT-5系に割り当てられているエンコーディングです。同日時点の対応表にGPT-6系の記載はなく、GPT-6系の実際のトークン数は異なる場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            今回の見本文では、日本語1文字あたり約0.7〜0.8トークンでした。以下の試算では、この値がGPT-6系にも当てはまると仮定しています。単語ごとの分割の例は、<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM（大規模言語モデル）とは</Link>でご紹介しています。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">試算1：社内向けチャットボット（月1万件）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            1件ごとに、指示文と社内資料（1,398トークン）と質問（80トークン）を送り、287トークンの回答を受け取る条件です。1往復で完結し、過去の会話は送らないものとします。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>モデル</th>
                  <th className={th}>標準処理</th>
                  <th className={th}>キャッシュを使う場合</th>
                  <th className={th}>標準処理で推論トークンが1件500の場合</th>
                </tr>
              </thead>
              <tbody>
                {chat.map((r) => (
                  <tr key={r.model}>
                    <td className={td}>{r.model}</td>
                    <td className={td}>{r.std}</td>
                    <td className={td}>{r.cache}</td>
                    <td className={td}>{r.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（月額・税別）。キャッシュの列は、指示文と社内資料の部分について、90％の依頼でキャッシュを読み取り、10％の依頼で30分保存の書き込みが発生すると仮定した値です。推論トークンの500は比較のための仮定で、実測値ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            GPT-6.2 Solの標準処理は、（1,478トークン×$2.00＋287トークン×$10.00）÷100万×1万件＝$58.26という計算です。入力の量は出力の約5倍ありますが、料金に占める割合は約半分ずつです。キャッシュを使うと約4割下がり、推論トークンが1件500加わると約1.9倍になります。GPT-6.3 AstraとGPT-6.2 Solは推論を無効にする設定（none）に対応していないため、標準処理の列は下限の目安としてご覧ください。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">試算2：会議の議事録の作成（月100件）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            1件あたり2万文字の文字起こし（13,832トークンに換算）を送り、2,000文字の議事録（1,629トークンに換算）を受け取る条件です。すぐに結果が必要でない作業のため、Batchと比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>モデル</th>
                  <th className={th}>標準処理</th>
                  <th className={th}>Batch（50％引き）</th>
                </tr>
              </thead>
              <tbody>
                {minutes.map((r) => (
                  <tr key={r.model}>
                    <td className={td}>{r.model}</td>
                    <td className={td}>{r.std}</td>
                    <td className={td}>{r.batch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（月額・税別）。指示文と推論トークン、音声の文字起こしにかかる料金は含みません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            円換算は、日本銀行「外国為替市況」の2026年12月25日のドル・円の中心相場、1ドル＝161.90円を使った目安です。実際の請求額は、カード会社の換算レートなどにより異なります。日本で直接購入する場合は、10％の消費税も加わります。なお、当サイトではAPIを実際に呼び出しておらず、上記は単価と文字数からの計算値です。
          </p>
        </section>

        <section id="tier" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">処理区分による料金の違い（Batch・Flex・Fastなど）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じモデルでも、処理の速さをどの程度求めるかによって単価が変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>処理区分</th>
                  <th className={th}>Standardとの比較</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.rate}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：OpenAI「Pricing」「Batch API」「Flex processing」「Background mode」「Fast mode」（2026年12月26日確認）を当サイトで整理。
          </p>
        </section>

        <section id="cache" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">プロンプトキャッシュの料金</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            プロンプトキャッシュは、毎回同じ内容を送る先頭部分を保存し、2回目以降を割安な単価で読み取る仕組みです。GPT-5.6以降のモデルでは、次の条件で適用されます。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>対象になるのは、先頭からの共通部分が1,024トークン以上ある場合です。今回の見本文の割合では、日本語でおよそ1,400文字に当たります。</li>
            <li>読み取りの単価は、GPT-6.3 Astra・GPT-6.2 Sol・GPT-6.1 Terraが通常の入力の5％、GPT-6 Lunaが10％です。</li>
            <li>保存（書き込み）の単価は、最低30分の保存で通常の入力の1.25倍、最低12時間の保存で2.5倍です。通常の入力料金に上乗せされるのではなく、置き換わります。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            1回だけの依頼ではキャッシュを使わない方が安く、同じ内容を30分以内に再利用する場合は2回目から割安になります。共通部分の料金は、10回の依頼で1回書き込み、9回読み取る場合、読み取りが5％のモデルで通常の入力の1.7回分、10％のモデルで2.15回分です（前者は当サイト計算、後者はOpenAIの説明にも記載があります）。
          </p>
        </section>

        <section id="other" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ツール・画像・音声・埋め込みの料金</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            文章の生成とは別に料金が設定されている主な機能は、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>機能</th>
                  <th className={th}>料金</th>
                  <th className={th}>補足</th>
                </tr>
              </thead>
              <tbody>
                {others.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.price}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：OpenAI「Pricing」、OpenAI Help Center（2026年12月26日確認）。標準処理の単価です。60分の文字起こしの金額は当サイトの計算です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            社内文書を検索して回答に使う仕組みでは、埋め込みやファイル検索の料金も加わります。仕組みは<Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAG（検索拡張生成）とは</Link>でご説明しています。動画生成のSoraは、APIの提供が終了しています（<Link href="/knowledge/sora-discontinued/" className="text-blue-600 hover:underline">Soraの終了について</Link>）。
          </p>
        </section>

        <section id="old" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">停止が予定されている旧モデル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            以前から使われているGPT-4oやGPT-4.1なども料金表に載っていますが、停止日が公表されています。新しく組み込む場合は、停止日のないモデルを選ぶ必要があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>モデル</th>
                  <th className={th}>入力</th>
                  <th className={th}>出力</th>
                  <th className={th}>APIの停止日</th>
                  <th className={th}>公式の推奨移行先</th>
                </tr>
              </thead>
              <tbody>
                {oldModels.map((r) => (
                  <tr key={r.model}>
                    <td className={td}>{r.model}</td>
                    <td className={td}>{r.input}</td>
                    <td className={td}>{r.output}</td>
                    <td className={td}>{r.stop}</td>
                    <td className={td}>{r.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：OpenAI「Pricing」「Deprecations」（2026年12月26日確認）。単価は100万トークンあたりです。ほかにも停止予定のモデルがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            移行先のGPT-6 Lunaは、100万トークンあたりの単価が表のどのモデルよりも低く設定されています。ただしOpenAIは、トークンの使用量と推論の設定によって1件あたりの費用が変わるため、移行前に自社の処理で総額を比較するよう案内しています。
          </p>
        </section>

        <section id="free" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ChatGPTの有料プランとの違いと無料で使える範囲</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ChatGPTとAPIは請求の仕組みが分かれており、ChatGPTの有料プランに加入していても、API料金は別に請求されます。一方で、対象の契約者がAPI用のクレジットを受け取れる特典があります。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li><strong>ChatGPT Pro・Businessの特典：</strong>Proは契約の金額区分（$100・$200・$500）と同額のクレジットを毎月受け取れます。Businessは有料のStandard席が1席$20、Premium席が1席$100で、ワークスペースあたり月$500が上限です。契約から7日以上経過していることなどの条件があり、受け取りの手続きが必要です。使い残しは請求期間の終わりに失効します。Plusは対象外です。</li>
            <li><strong>データ共有による無料トークン：</strong>APIでやり取りした内容をOpenAIに共有する設定にした組織のうち、対象と表示された組織は、1日あたり一定量まで無料になります。残高がプラスであることが条件です。業務のデータを扱う場合は、共有の可否を社内で確認する必要があります。</li>
            <li><strong>無料の機能：</strong>有害表現の判定（Moderation）と、入力トークン数を数えるAPIは無料です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            新規登録者に一律で付与される無料クレジットの案内は、今回確認した公式ページには見当たりませんでした。ご自身のアカウントに付与されているかどうかは、APIの管理画面の請求情報（Billing）で確認できます。
          </p>
        </section>

        <section id="payment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">支払い方法・クレジットの有効期限・消費税</h2>
          <h3 className="font-bold text-slate-800 mt-4 mb-2">前払いのクレジット</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>新しいAPIアカウントは、先にクレジットを購入する前払い方式です。最低購入額は$5（約810円・税別）で、初期表示は$10です。</li>
            <li>支払いにはクレジットカードまたはデビットカードを使います。プリペイドカードでは購入できません。通貨は米ドルのみです。</li>
            <li>購入したクレジットの有効期限は1年ですが、<strong>2026年11月13日より後に日本で購入したクレジットは180日</strong>です。期限の延長はできません。</li>
            <li>法令や契約で必要な場合などを除き、返金されません。必要な分だけを購入する方が、使い残しを防げます。</li>
            <li>残高が一定額を下回ると自動で購入する設定（auto-reload）は、初回の設定時に有効になっています。不要な場合は、購入を確定する前に無効にします。</li>
          </ul>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">日本の消費税</h3>
          <p className="text-slate-600 leading-relaxed">
            OpenAIのヘルプでは、日本でOpenAIから直接サービスを購入する場合、2025年1月1日以降の利用分に10％の消費税を請求すると案内されています。OpenAI OpCo, LLCは適格請求書発行事業者として登録しており（登録番号T3700150133253）、適格請求書には消費税額が日本円で記載されます。個別に交渉した法人契約では、原則としてリバースチャージ方式が適用され、サービスを受ける日本の事業者が申告と納税を行うと説明されています。経理上の取り扱いは、税理士などの専門家にご確認ください。
          </p>
        </section>

        <section id="limit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用階層と使用量の上限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            APIには利用階層（Usage tiers）があり、クレジットの累計購入額に応じて自動で上がります。階層が上がると、1か月に使える金額の上限と、1分あたりに送れる量が増えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>階層</th>
                  <th className={th}>条件</th>
                  <th className={th}>月間の使用量上限</th>
                </tr>
              </thead>
              <tbody>
                {usageTiers.map((r) => (
                  <tr key={r.tier}>
                    <td className={td}>{r.tier}</td>
                    <td className={td}>{r.cond}</td>
                    <td className={td}>{r.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：OpenAI「Rate limits」（2026年12月26日確認）。「使用量上限」は利用できる金額の上限で、無料で使える金額ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            GPT-6.1 TerraとGPT-6 Lunaのモデルページでは、Freeの階層は「Not supported（非対応）」と記載されています。これらのモデルを使うには、$5以上のクレジットを購入してBuildの階層に上がることが目安です。Buildの階層では、GPT-6.2 Solの場合、1分あたり5,000回・100万トークンまで送れます。
          </p>
        </section>

        <section id="saving" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">料金を抑える方法</h2>
          <ol className="text-slate-600 leading-relaxed space-y-2 list-decimal pl-5">
            <li><strong>小さいモデルから試す：</strong>GPT-6 Lunaの入力と出力の単価は、GPT-6.2 Solの20分の1です。品質が足りる作業を見極めて使い分けると、差が大きくなります。</li>
            <li><strong>急がない処理をBatchに回す：</strong>議事録の作成や分類など、翌日までに終わればよい作業は半額になります。</li>
            <li><strong>共通の指示文を先頭に置く：</strong>1,024トークン以上の共通部分を先頭にまとめ、質問など変わる部分を後ろに置くと、キャッシュの対象になります。GPT-6.2以降のモデルのResponses APIでは、instructionsに書いた指示はキャッシュの対象にならないため、入力の先頭のdeveloperメッセージに置くよう案内されています。</li>
            <li><strong>出力と推論を必要な量に絞る：</strong>出力の単価は、上の4モデルとも入力の5倍です。回答の長さを指示し、推論の設定（reasoning effort）を作業の難しさに合わせます。</li>
            <li><strong>上限を設定する：</strong>組織、プロジェクト、APIキーごとに月間の上限を設定できます。通知のみの設定（Spend alert）ではAPIは止まらないため、停止が必要な場合はハードリミットを有効にします。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            指示の書き方は<Link href="/knowledge/prompt-engineering/" className="text-blue-600 hover:underline">プロンプトエンジニアリングとは</Link>、自社の機器でモデルを動かす方法は<Link href="/knowledge/local-llm/" className="text-blue-600 hover:underline">ローカルLLMとは</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月26日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>OpenAI「Pricing」：https://developers.openai.com/api/docs/pricing</li>
            <li>OpenAI「Models」：https://developers.openai.com/api/docs/models（GPT-6.3 Astra・GPT-6.2 Sol・GPT-6.1 Terra・GPT-6 Lunaの各ページを含む）</li>
            <li>OpenAI「Deprecations」：https://developers.openai.com/api/docs/deprecations</li>
            <li>OpenAI「Changelog」：https://developers.openai.com/api/docs/changelog</li>
            <li>OpenAI「Batch API」：https://developers.openai.com/api/docs/guides/batch</li>
            <li>OpenAI「Flex processing」：https://developers.openai.com/api/docs/guides/flex-processing</li>
            <li>OpenAI「Background mode」：https://developers.openai.com/api/docs/guides/background</li>
            <li>OpenAI「Fast mode」：https://developers.openai.com/api/docs/guides/fast-mode</li>
            <li>OpenAI「Prompt caching」：https://developers.openai.com/api/docs/guides/prompt-caching</li>
            <li>OpenAI「Reasoning models」：https://developers.openai.com/api/docs/guides/reasoning</li>
            <li>OpenAI「Rate limits」：https://developers.openai.com/api/docs/guides/rate-limits</li>
            <li>OpenAI「Spend limits」：https://developers.openai.com/api/docs/guides/spend-limits</li>
            <li>OpenAI「API credits for ChatGPT subscribers」：https://developers.openai.com/api/docs/guides/chatgpt-api-credits</li>
            <li>OpenAI Help Center（ChatGPT Pro・Businessの特典の対象）：https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions</li>
            <li>OpenAI Help Center（ChatGPTとAPIの請求）：https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform</li>
            <li>OpenAI Help Center（前払いのクレジット）：https://help.openai.com/en/articles/8264644-setting-up-and-managing-prepaid-api-billing</li>
            <li>OpenAI Help Center（日本の消費税）：https://help.openai.com/en/articles/10242647-the-japanese-consumption-tax-on-your-openai-invoices</li>
            <li>OpenAI Help Center（通貨）：https://help.openai.com/en/articles/10421635-multicurrency-billing</li>
            <li>OpenAI Help Center（カードの利用条件）：https://help.openai.com/en/articles/7232916-why-was-my-credit-card-declined</li>
            <li>OpenAI Help Center（トークンの説明）：https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens</li>
            <li>OpenAI Help Center（データ共有と無料トークン）：https://help.openai.com/en/articles/10306912-sharing-feedback-evaluation-and-fine-tuning-data-and-api-inputs-and-outputs-with-openai</li>
            <li>OpenAI Help Center（Moderationの料金）：https://help.openai.com/en/articles/4936833-is-the-moderation-endpoint-free-to-use</li>
            <li>OpenAI Help Center（GPT-4系からGPT-6 Lunaへの移行）：https://help.openai.com/en/articles/20001600-migrating-from-gpt-4x-to-gpt-6-luna</li>
            <li>OpenAI「tiktoken」：https://github.com/openai/tiktoken</li>
            <li>日本銀行「外国為替市況（2026年12月25日）」：https://www.boj.or.jp/statistics/market/forex/fxdaily/fxlist/fx261225.pdf</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "プロンプトエンジニアリングとは", href: "/knowledge/prompt-engineering/" },
              { name: "ローカルLLMとは", href: "/knowledge/local-llm/" },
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
