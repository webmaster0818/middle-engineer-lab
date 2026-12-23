import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Difyとは｜できること・料金プラン・無料版の条件を公式資料で整理【2026年】";
const DESCRIPTION =
  "Difyとは、生成AIを使ったアプリやワークフローを画面上で組み立てる開発基盤です。できること、クラウド版3プランの上限、セルフホスト版の必要環境とライセンスの追加条件、更新頻度の集計を公式資料で整理しました。";
const URL = "/knowledge/dify/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "features", label: "Difyでできること" },
  { id: "price", label: "クラウド版の料金プランと上限" },
  { id: "selfhost", label: "セルフホスト版の必要環境" },
  { id: "license", label: "商用利用とライセンスの条件" },
  { id: "release", label: "更新頻度の集計" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Difyは無料で使えますか？",
    a: "使えます。クラウド版のSandboxプランは無料で、アプリ5個・月500回の実行までです。セルフホストのCommunity版も無料ですが、サーバーの費用と、接続するモデルの利用料は別にかかります。",
  },
  {
    q: "Difyはプログラミングなしで使えますか？",
    a: "基本的なアプリやワークフローは画面上の操作で作成できます。外部システムとのAPI接続やセルフホスト版の運用では、プログラミングやサーバーの知識が必要になる場合があります。",
  },
  {
    q: "Difyは商用利用できますか？",
    a: "ライセンスに商用利用を認める記載があります。ただし、許可なくマルチテナント環境を運営することと、画面のロゴ・著作権表示を変更することは制限されています。",
  },
  {
    q: "DifyとChatGPTの違いは何ですか？",
    a: "ChatGPTは利用者がそのまま使う対話サービスです。Difyは、複数のモデルや社内文書、外部ツールを組み合わせて、自社用のアプリを作るための基盤です。",
  },
];

export default function DifyPage() {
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
          { name: "Difyとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Difyとは｜できること・料金・無料で使える範囲</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Difyとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Dify（ディファイ）とは、大規模言語モデル、外部ツール、社内文書などを画面上でつなぎ、AIアプリやAIエージェントを作るための開発基盤です。クラウド版と、自社のサーバーに置くセルフホスト版があります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・クラウド版には無料のSandboxプランがあり、アプリは5個まで、実行は月500回までです。</li>
              <li>・有料プランは年払いで、Professionalが590ドル、Teamが1,590ドルです（1ワークスペースあたり・税別）。</li>
              <li>・セルフホスト版（Community）は無料ですが、ライセンスにはApache License 2.0への追加条件があります。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            Difyは、LangGenius, Inc.が開発し、GitHubでソースコードを公開しています。公式のREADMEは「モデル、ツール、データをつなぎ、WebアプリまたはAPIとして公開する」ための視覚的なエディターと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは、公式の料金ページ、GitHubのREADMEとライセンス、リリース記録を確認し、機能・費用・利用条件を整理します。料金と上限は改定されることがあるため、契約前に<a href="https://dify.ai/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の料金ページ</a>をご確認ください。
          </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "Dify公式 料金ページ",
            "GitHub langgenius/dify（README・LICENSE）",
            "GitHub リリース記録（当サイト集計）",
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

        <section id="features" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Difyでできること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式のREADMEに挙げられている用途を、機能ごとにまとめると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">機能</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">公式の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ワークフロー</td><td className="border border-slate-200 px-3 py-2">処理の手順を画面上でつなぎ、自動で実行します。スケジュールやWebhookでの起動にも対応します。</td><td className="border border-slate-200 px-3 py-2">問い合わせを話題ごとに振り分け、返信案を作り、担当者の確認で一時停止する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">エージェント</td><td className="border border-slate-200 px-3 py-2">AIに道具（ツール）を渡し、作業を任せます。MCPサーバーや自社のAPIも接続できます。</td><td className="border border-slate-200 px-3 py-2">旅行の選択肢を比べ、レポートを保存する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ナレッジ（RAG）</td><td className="border border-slate-200 px-3 py-2">ファイルやWebページを取り込み、その内容をもとに回答させます。</td><td className="border border-slate-200 px-3 py-2">マニュアルを使って質問に答えるサポート窓口</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">チャットフロー</td><td className="border border-slate-200 px-3 py-2">会話の内容を保持しながら応答します。</td><td className="border border-slate-200 px-3 py-2">注文を調べた後の「いつ届きますか」に、注文番号の再入力なしで答える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">モデルの比較</td><td className="border border-slate-200 px-3 py-2">同じ指示文を複数のモデルで試します。自社で動かすモデルも対象です。</td><td className="border border-slate-200 px-3 py-2">翻訳の指示文をモデルごとに比べる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公開と監視</td><td className="border border-slate-200 px-3 py-2">Webアプリ、サイトへの埋め込み、APIで公開し、実行記録を確認します。</td><td className="border border-slate-200 px-3 py-2">遅い処理やトークンの使用量を調べる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：GitHub langgenius/dify の README（2026年12月24日確認）をもとに当サイトで要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            文書をもとに回答させる仕組みは<Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAGの解説</Link>、会話型の画面は<Link href="/knowledge/chatbot/" className="text-blue-600 hover:underline">チャットボットの解説</Link>で扱っています。
          </p>
        </section>

        <section id="price" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クラウド版の料金プランと上限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウド版（Dify Cloud）の3プランを、公式の料金ページの記載で並べました。金額は年払いを選んだときの表示で、月額換算は当サイトの計算です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">Sandbox</th><th className="border border-slate-200 px-3 py-2 text-right">Professional</th><th className="border border-slate-200 px-3 py-2 text-right">Team</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">料金（年払い）</td><td className="border border-slate-200 px-3 py-2 text-right">無料</td><td className="border border-slate-200 px-3 py-2 text-right">590ドル</td><td className="border border-slate-200 px-3 py-2 text-right">1,590ドル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">月額換算</td><td className="border border-slate-200 px-3 py-2 text-right">0ドル</td><td className="border border-slate-200 px-3 py-2 text-right">約49.2ドル</td><td className="border border-slate-200 px-3 py-2 text-right">132.5ドル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メンバー数</td><td className="border border-slate-200 px-3 py-2 text-right">1人</td><td className="border border-slate-200 px-3 py-2 text-right">3人</td><td className="border border-slate-200 px-3 py-2 text-right">50人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アプリ数</td><td className="border border-slate-200 px-3 py-2 text-right">5個まで</td><td className="border border-slate-200 px-3 py-2 text-right">50個まで</td><td className="border border-slate-200 px-3 py-2 text-right">200個まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アプリの実行回数</td><td className="border border-slate-200 px-3 py-2 text-right">月500回</td><td className="border border-slate-200 px-3 py-2 text-right">月間の上限なし</td><td className="border border-slate-200 px-3 py-2 text-right">月間の上限なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AIクレジット</td><td className="border border-slate-200 px-3 py-2 text-right">合計200（1回限り）</td><td className="border border-slate-200 px-3 py-2 text-right">月5,000</td><td className="border border-slate-200 px-3 py-2 text-right">月10,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ナレッジの文書数</td><td className="border border-slate-200 px-3 py-2 text-right">50件</td><td className="border border-slate-200 px-3 py-2 text-right">500件</td><td className="border border-slate-200 px-3 py-2 text-right">5,000件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ベクトルの保存容量</td><td className="border border-slate-200 px-3 py-2 text-right">50MB</td><td className="border border-slate-200 px-3 py-2 text-right">5GB</td><td className="border border-slate-200 px-3 py-2 text-right">20GB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">トリガーの実行</td><td className="border border-slate-200 px-3 py-2 text-right">合計1,000回</td><td className="border border-slate-200 px-3 py-2 text-right">月20,000回</td><td className="border border-slate-200 px-3 py-2 text-right">上限なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Dify公式の料金ページ（2026年12月24日確認）。1ワークスペースあたりの料金で、税は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年払いの金額を上限の人数で割ると、Professionalは1人あたり年約197ドル、Teamは年31.8ドルです。ただし、Teamは50人で使い切った場合の値です。4人以上で使う場合は、人数の上限からTeamが候補になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIクレジットを使い切った後も、自分で契約したモデル提供会社のAPIキーを登録すれば利用できると案内されています。その場合の費用は、モデル提供会社の料金に従います。
          </p>
        </section>

        <section id="selfhost" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">セルフホスト版の必要環境</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            セルフホスト版は、自社のサーバーや手元のパソコンでDifyを動かす方式です。公式のREADMEでは、Docker Composeを使った手順が案内されています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>CPU：2コア以上</li>
            <li>メモリ：4GiB以上</li>
            <li>Docker と Docker Compose v2.35.0 以降</li>
            <li>OpenSSL（設定ファイルに書く認証用の値を作るため）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            これは起動に必要な最低限の条件です。利用者数や取り込む文書の量が増えれば、必要な性能も上がります。Dockerの基本は<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerの解説</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の料金ページでは、無料のCommunity版は、個人の開発者や非商用のプロジェクト向けで、単一のワークスペースで使うものとされています。SSO（シングルサインオン）や複数ワークスペースの管理はEnterprise版の機能に分類されています。
          </p>
        </section>

        <section id="license" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">商用利用とライセンスの条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DifyのライセンスはApache License 2.0をもとにした独自のものです。商用利用は認められていますが、次の2点に当たる場合は制限があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">条件</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">複数の顧客への提供</td><td className="border border-slate-200 px-3 py-2">書面による許可なしに、Difyのソースコードでマルチテナント環境を運営することはできません。1テナントは1ワークスペースと定義されています。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ロゴと著作権表示</td><td className="border border-slate-200 px-3 py-2">Difyの画面（フロントエンド）を使う場合、管理画面やアプリのロゴ・著作権表示を削除・変更できません。画面を使わない利用には適用されません。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：GitHub langgenius/dify の LICENSE（2026年12月24日確認）を当サイトで要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            自社内で1つのワークスペースを使う場合と、顧客ごとにワークスペースを分けてサービスとして提供する場合では、扱いが異なります。後者を検討する場合は、開発元に確認する必要があります。一般的なオープンソースの考え方は<Link href="/knowledge/oss/" className="text-blue-600 hover:underline">OSSの解説</Link>で説明しています。
          </p>
        </section>

        <section id="release" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">更新頻度の集計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで、GitHubのリリース記録から正式版（試験版を除く）を数えました。2026年は1月から12月24日までに20回で、おおむね月に1〜2回の頻度です。直近の5回は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">版</th><th className="border border-slate-200 px-3 py-2 text-left">公開日</th><th className="border border-slate-200 px-3 py-2 text-right">前の版からの日数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1.21.0</td><td className="border border-slate-200 px-3 py-2">2026年12月11日</td><td className="border border-slate-200 px-3 py-2 text-right">23日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.20.0</td><td className="border border-slate-200 px-3 py-2">2026年11月18日</td><td className="border border-slate-200 px-3 py-2 text-right">14日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.19.0</td><td className="border border-slate-200 px-3 py-2">2026年11月4日</td><td className="border border-slate-200 px-3 py-2 text-right">12日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.18.0</td><td className="border border-slate-200 px-3 py-2">2026年10月23日</td><td className="border border-slate-200 px-3 py-2 text-right">43日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1.17.1</td><td className="border border-slate-200 px-3 py-2">2026年9月10日</td><td className="border border-slate-200 px-3 py-2 text-right">16日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：GitHubのリリース記録（2026年12月24日取得・日付は協定世界時）をもとに当サイトで集計。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            セルフホスト版では、この更新を自社で適用します。公式も、更新時は既存の設定ファイルを残して手順書に従うよう案内しています。担当者と検証の時間を確保できるかどうかが、クラウド版と選び分ける際の判断材料になります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Difyは画面上の操作が中心ですが、業務で使う場合は、APIの接続、文書の分割と検索精度の調整、権限の管理、費用の監視といった作業が発生します。これらは従来のシステム開発や運用の経験を生かせる領域です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書に書く場合は、「Difyを使用」だけでなく、対象業務、接続したデータ、回答の確認方法、導入前後の変化を記載すると、担当した範囲が伝わりやすくなります。関連する職種は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアの解説</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月24日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Dify 料金ページ（英語）：<a href="https://dify.ai/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dify.ai/pricing</a></li>
            <li>GitHub langgenius/dify README：<a href="https://github.com/langgenius/dify" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/langgenius/dify</a></li>
            <li>Dify Open Source License：<a href="https://github.com/langgenius/dify/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/langgenius/dify/blob/main/LICENSE</a></li>
            <li>GitHub リリース記録：<a href="https://github.com/langgenius/dify/releases" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/langgenius/dify/releases</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "RAGとは", href: "/knowledge/rag/" },
              { name: "LLMとは", href: "/knowledge/llm/" },
              { name: "Dockerとは", href: "/knowledge/docker/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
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
