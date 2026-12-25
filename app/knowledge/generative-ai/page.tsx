import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "生成AIとは？従来のAIとの違い・種類・できることと、日本の利用率58.8％の内訳【2026年】";
const DESCRIPTION =
  "生成AIの意味を国のガイドラインの定義で確認し、従来のAIとの違い、文章・画像・コードなどの種類、使う際の注意点をご説明します。令和8年版情報通信白書から、年齢別・目的別の利用率も整理しました。";
const URL = "/knowledge/generative-ai/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "従来のAIとの違い" },
  { id: "types", label: "生成AIの種類と利用率" },
  { id: "age", label: "年齢別の利用率と米国との差" },
  { id: "usage", label: "生成AIでできること" },
  { id: "caution", label: "使うときの注意点" },
  { id: "career", label: "転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "生成AIとAIの違いは何ですか？",
    a: "AIは広い呼び名で、生成AIはその一部です。生成AIは、文章、画像、プログラム等を生成できるAIモデルにもとづくAIを指します。",
  },
  {
    q: "ChatGPTは生成AIですか？",
    a: "生成AIです。情報通信白書では、Geminiとともにテキスト生成AIサービスの例として挙げられています。",
  },
  {
    q: "生成AIとLLMは同じですか？",
    a: "同じではありません。LLM（大規模言語モデル）は主に文章を扱うモデルで、生成AIを支える技術の1つです。画像や音声を作る生成AIもあります。",
  },
  {
    q: "日本で生成AIを使っている人はどのくらいですか？",
    a: "総務省の2025年度の調査では、使ったことがある人は58.8％でした。20歳以上に限ると52.2％です。",
  },
];

export default function GenerativeAiPage() {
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
          { name: "生成AIとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">生成AIとは？従来のAIとの違い・種類と、日本の利用率</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】生成AIとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>生成AIは、文章、画像、プログラム等を生成できるAIモデルにもとづくAIの総称です（総務省・経済産業省「AI事業者ガイドライン（第1.2版）」の用語定義）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・判定や予測の結果を返す従来型のAIに対し、生成AIは新しい文章や画像そのものを出力します</li>
              <li>・日本で生成AIを使ったことがある人は58.8％で、前年度調査の26.7％から大きく増えました（令和8年版 情報通信白書）</li>
              <li>・40代の利用経験は49.0％、50代は44.2％です。10代の91.7％とは大きな差があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            ChatGPTやGeminiなどの対話型サービスの普及により、生成AIという言葉を目にする機会が増えました。本記事では、国の資料にある定義と調査結果を使って、意味と使われ方を整理します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            文章を扱う生成AIの中心にある技術は<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM（大規模言語モデル）とは</Link>、エンジニアの働き方への影響は<Link href="/knowledge/generative-ai-era/" className="text-blue-600 hover:underline">生成AI時代に生き残るスキル</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "総務省「令和8年版 情報通信白書」第Ⅰ部第1章・第2章",
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」",
            "文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」",
            "内閣府・e-Gov法令検索（AI法）",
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

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">従来のAIとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">比較項目</th><th className="border border-slate-200 px-3 py-2 text-left">従来型のAI（識別・予測）</th><th className="border border-slate-200 px-3 py-2 text-left">生成AI</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">出力するもの</td><td className="border border-slate-200 px-3 py-2">分類、数値、判定結果</td><td className="border border-slate-200 px-3 py-2">文章、画像、音声、動画、プログラムなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">例</td><td className="border border-slate-200 px-3 py-2">迷惑メールの判定、需要の予測、画像の検品</td><td className="border border-slate-200 px-3 py-2">メール文の下書き、画像の作成、コードの提案</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">答えの形</td><td className="border border-slate-200 px-3 py-2">あらかじめ決めた選択肢や数値</td><td className="border border-slate-200 px-3 py-2">決まった形がなく、同じ指示でも結果が変わることがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">結果の確かめ方</td><td className="border border-slate-200 px-3 py-2">正解データと比べて正答率を測る</td><td className="border border-slate-200 px-3 py-2">事実確認や読みやすさの確認など、人による確認が必要になりやすい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">区分は、AI事業者ガイドラインの記述をもとに当サイトが整理しました。実際の製品では、両方を組み合わせたものもあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI事業者ガイドラインは、AIの出力が「予測」「提案」「決定」にとどまらず、画像や文章等を生成する「生成AI」も普及しつつある、と説明しています。つまり生成AIはAIの一部であり、AIと別の技術ではありません。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">生成AIの種類と利用率</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信白書は、生成AIサービスを6つに分けて利用経験を調べています。最も使われているのは文章を作るサービスです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類（白書が挙げるサービス例）</th><th className="border border-slate-200 px-3 py-2 text-right">2025年度調査</th><th className="border border-slate-200 px-3 py-2 text-right">2024年度調査</th><th className="border border-slate-200 px-3 py-2 text-right">増加幅</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">テキスト生成（ChatGPT、Geminiなど）</td><td className="border border-slate-200 px-3 py-2 text-right">55.0％</td><td className="border border-slate-200 px-3 py-2 text-right">24.0％</td><td className="border border-slate-200 px-3 py-2 text-right">＋31.0ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">画像・動画生成（Stable Diffusion、Soraなど）</td><td className="border border-slate-200 px-3 py-2 text-right">16.3％</td><td className="border border-slate-200 px-3 py-2 text-right">7.5％</td><td className="border border-slate-200 px-3 py-2 text-right">＋8.8ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プログラムコード生成（GitHub Copilotなど）</td><td className="border border-slate-200 px-3 py-2 text-right">7.0％</td><td className="border border-slate-200 px-3 py-2 text-right">5.3％</td><td className="border border-slate-200 px-3 py-2 text-right">＋1.7ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">音声生成（VALL-E、VOICEVOXなど）</td><td className="border border-slate-200 px-3 py-2 text-right">6.5％</td><td className="border border-slate-200 px-3 py-2 text-right">4.2％</td><td className="border border-slate-200 px-3 py-2 text-right">＋2.3ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">音楽生成（Soundraw、Suno AIなど）</td><td className="border border-slate-200 px-3 py-2 text-right">5.8％</td><td className="border border-slate-200 px-3 py-2 text-right">3.1％</td><td className="border border-slate-200 px-3 py-2 text-right">＋2.7ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2 text-right">8.4％</td><td className="border border-slate-200 px-3 py-2 text-right">3.9％</td><td className="border border-slate-200 px-3 py-2 text-right">＋4.5ポイント</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「令和8年版 情報通信白書」図表Ⅰ-1-1-2。「使っている（過去に使ったことがある）」と回答した割合です。増加幅は当サイトが算出しました。2025年度調査から15〜19歳が対象に加わったため、単純な比較には注意が必要です。</p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年齢別の利用率と米国との差</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢</th><th className="border border-slate-200 px-3 py-2 text-right">日本</th><th className="border border-slate-200 px-3 py-2 text-right">米国</th><th className="border border-slate-200 px-3 py-2 text-right">差（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">15〜19歳</td><td className="border border-slate-200 px-3 py-2 text-right">91.7％</td><td className="border border-slate-200 px-3 py-2 text-right">81.7％</td><td className="border border-slate-200 px-3 py-2 text-right">日本が10.0高い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">20代</td><td className="border border-slate-200 px-3 py-2 text-right">78.2％</td><td className="border border-slate-200 px-3 py-2 text-right">91.3％</td><td className="border border-slate-200 px-3 py-2 text-right">13.1ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30代</td><td className="border border-slate-200 px-3 py-2 text-right">56.3％</td><td className="border border-slate-200 px-3 py-2 text-right">87.5％</td><td className="border border-slate-200 px-3 py-2 text-right">31.2ポイント</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">40代</td><td className="border border-slate-200 px-3 py-2 text-right">49.0％</td><td className="border border-slate-200 px-3 py-2 text-right">79.8％</td><td className="border border-slate-200 px-3 py-2 text-right">30.8ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50代</td><td className="border border-slate-200 px-3 py-2 text-right">44.2％</td><td className="border border-slate-200 px-3 py-2 text-right">62.5％</td><td className="border border-slate-200 px-3 py-2 text-right">18.3ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">60代</td><td className="border border-slate-200 px-3 py-2 text-right">33.5％</td><td className="border border-slate-200 px-3 py-2 text-right">51.0％</td><td className="border border-slate-200 px-3 py-2 text-right">17.5ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">58.8％</td><td className="border border-slate-200 px-3 py-2 text-right">75.6％</td><td className="border border-slate-200 px-3 py-2 text-right">16.8ポイント</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「令和8年版 情報通信白書」図表Ⅰ-1-1-7。色付きの行は40代です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日米の差が最も大きいのは30代の31.2ポイント、次が40代の30.8ポイントです。15〜19歳では日本（91.7％）が米国（81.7％）を10.0ポイント上回っています。<strong>日本では、働き盛りの30〜40代で利用の広がりが遅れている</strong>ことがわかります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            使った経験がある40代のうち、ほぼ毎日使う人は29.7％（1日合計1時間以上8.9％、1時間未満20.8％）でした。20代の37.9％より低く、50代の18.7％より高い水準です（図表Ⅰ-1-1-9の値を当サイトが合計）。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">生成AIでできること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本で実際に使われている目的を、利用経験の多い順に並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-right">定期的に利用</th><th className="border border-slate-200 px-3 py-2 text-right">過去に何度か利用</th><th className="border border-slate-200 px-3 py-2 text-right">合計（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">情報の理解</td><td className="border border-slate-200 px-3 py-2 text-right">33.7％</td><td className="border border-slate-200 px-3 py-2 text-right">19.7％</td><td className="border border-slate-200 px-3 py-2 text-right">53.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">文書作成や校正</td><td className="border border-slate-200 px-3 py-2 text-right">20.1％</td><td className="border border-slate-200 px-3 py-2 text-right">18.0％</td><td className="border border-slate-200 px-3 py-2 text-right">38.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">翻訳</td><td className="border border-slate-200 px-3 py-2 text-right">13.7％</td><td className="border border-slate-200 px-3 py-2 text-right">17.7％</td><td className="border border-slate-200 px-3 py-2 text-right">31.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アイデアの発想や企画の構想</td><td className="border border-slate-200 px-3 py-2 text-right">14.4％</td><td className="border border-slate-200 px-3 py-2 text-right">15.3％</td><td className="border border-slate-200 px-3 py-2 text-right">29.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">日常の行動・判断にかかわる相談</td><td className="border border-slate-200 px-3 py-2 text-right">14.6％</td><td className="border border-slate-200 px-3 py-2 text-right">13.0％</td><td className="border border-slate-200 px-3 py-2 text-right">27.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コンテンツの制作、創作</td><td className="border border-slate-200 px-3 py-2 text-right">11.5％</td><td className="border border-slate-200 px-3 py-2 text-right">13.3％</td><td className="border border-slate-200 px-3 py-2 text-right">24.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">プログラミングやデータ処理</td><td className="border border-slate-200 px-3 py-2 text-right">4.9％</td><td className="border border-slate-200 px-3 py-2 text-right">9.1％</td><td className="border border-slate-200 px-3 py-2 text-right">14.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「令和8年版 情報通信白書」図表Ⅰ-1-1-10から主な項目を抜粋。色付きの行は、エンジニアの業務に近い項目です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業では、自社の何らかの業務で生成AIを利用していると回答した割合が86.4％でした（活用方針を「わからない」とした回答者を除く）。用途は「議事録・メール作成補助」が約7割で最も多く、「営業・販売」が約6割、「社内ヘルプデスク」が約5割で続きます。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使うときの注意点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">注意点</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">対応の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">事実と異なる出力</td><td className="border border-slate-200 px-3 py-2">もっともらしい誤りを出力することがあります</td><td className="border border-slate-200 px-3 py-2">数字・固有名詞・法令は公式資料で確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報の漏えい</td><td className="border border-slate-200 px-3 py-2">入力した内容がサービス側に渡ります</td><td className="border border-slate-200 px-3 py-2">会社の規程を確認し、個人情報や機密情報を入力しない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">著作権</td><td className="border border-slate-200 px-3 py-2">生成物が既存の著作物に似ていて、それに依拠したと認められる場合は、権利侵害となるおそれがあります</td><td className="border border-slate-200 px-3 py-2">公開や納品の前に、似た著作物がないか確認する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            著作権については、文化審議会の小委員会が令和6年3月15日に「AIと著作権に関する考え方について」をまとめています。生成物の利用が侵害にあたるかは、既存の著作物との類似性と依拠性にもとづいて判断する、という整理です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国内の法律では、「人工知能関連技術の研究開発及び活用の推進に関する法律（AI法）」が令和7年9月1日に全面施行されました。この法律が定義しているのは「人工知能関連技術」で、生成AIだけを対象とするものではありません。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書や面接では、「生成AIを使えます」だけでは伝わりません。次の3点を1組で説明することをおすすめします。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>どの業務で使ったか（例：テストコードの下書き、議事録の要約）</li>
            <li>出力をどのように確認したか（例：自動テスト、レビュー、原典との照合）</li>
            <li>会社の規程や情報の扱いをどのように守ったか</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            指示の書き方は<Link href="/knowledge/prompt-engineering/" className="text-blue-600 hover:underline">プロンプトエンジニアリングとは</Link>、開発での使い方は<Link href="/knowledge/ai-driven-development/" className="text-blue-600 hover:underline">AI駆動開発とは</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月22日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省「令和8年版 情報通信白書」個人におけるAI利用の現状（PDF）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n1110000.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n1110000.pdf</a></li>
            <li>同 生成AIの業務利用状況：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121130.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121130.html</a></li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編（PDF）：<a href="https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf</a></li>
            <li>文化審議会「AIと著作権に関する考え方について」（PDF）：<a href="https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf</a></li>
            <li>内閣府「AI法」：<a href="https://www8.cao.go.jp/cstp/ai/ai_act/ai_act.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www8.cao.go.jp/cstp/ai/ai_act/ai_act.html</a></li>
            <li>e-Gov法令検索（AI法）：<a href="https://laws.e-gov.go.jp/law/507AC0000000053" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/507AC0000000053</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "プロンプトエンジニアリングとは", href: "/knowledge/prompt-engineering/" },
              { name: "RAGとは", href: "/knowledge/rag/" },
              { name: "生成AI時代に生き残るスキル", href: "/knowledge/generative-ai-era/" },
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
