import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "プロンプトエンジニアリングとは？書き方の基本と、OpenAI・Anthropic・Googleの公式ガイド比較【2026年】";
const DESCRIPTION =
  "プロンプトエンジニアリングの意味と書き方を、OpenAI・Anthropic・Googleの公式ガイドを同じ項目で比較してご説明します。3社に共通する型、例の数や資料の置き場所の違い、現行モデルで不要になった手法も整理しました。";
const URL = "/knowledge/prompt-engineering/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "OpenAI・Anthropic・Googleの公式ガイド比較" },
  { id: "template", label: "基本の型と記入例" },
  { id: "outdated", label: "現行モデルで見直しが必要な手法" },
  { id: "improve", label: "結果を改善する手順" },
  { id: "career", label: "仕事としてのプロンプトエンジニアリング" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "プロンプトとは何ですか？",
    a: "生成AIに渡す指示や質問の文章です。指示だけでなく、背景の説明、例、参照してほしい資料も含みます。",
  },
  {
    q: "プロンプトは英語で書くほうがよいですか？",
    a: "本記事で確認した3社の公式ガイドのページでは、日本語と英語の優劣についての記載は確認していません。実際に使う入力で、両方の結果を比べることをおすすめします。",
  },
  {
    q: "例はいくつ入れるとよいですか？",
    a: "Anthropicは3〜5個を推奨しています。Googleは、少数の例で傾向をつかめることが多い一方、多すぎると例に合わせすぎるおそれがあるため、数を試すよう案内しています。",
  },
  {
    q: "モデルが変わっても同じプロンプトを使えますか？",
    a: "使えますが、結果は変わることがあります。OpenAIは、同じ系列でも版が違えば結果が異なる場合があると説明しています。変更時は同じ入力で確認してください。",
  },
];

export default function PromptEngineeringPage() {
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
          { name: "プロンプトエンジニアリングとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">プロンプトエンジニアリングとは？書き方の基本と公式ガイド3社の比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 | 公式資料の確認日: 2026年12月22日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】プロンプトエンジニアリングとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>プロンプトエンジニアリングは、生成AIが求める内容を安定して出力するように、効果的な指示（プロンプト）を書く技術です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・3社の公式ガイドに共通するのは、「明確に指示する」「背景を伝える」「例を示す」「区切りを付けて構造化する」の4点です</li>
              <li>・例の数や資料を置く位置は、会社やモデルによって推奨が異なります</li>
              <li>・推論型のモデルでは、手順を細かく指示するよりも、目的と確認方法を伝える書き方が推奨される場面が増えています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            OpenAIの公式ガイドは、プロンプトエンジニアリングを「要件を満たす内容をモデルが一貫して生成するように、効果的な指示を書く過程」と説明しています。同じ指示でも出力は毎回同じとは限らないため、書いて終わりではなく、試して直す作業まで含みます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、3社の公式ガイドを2026年12月22日に確認し、同じ項目で比較しました。前提となる仕組みは<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIとは</Link>と<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLMとは</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "OpenAI「Prompt engineering」",
            "Anthropic「Prompting best practices」",
            "Google「Prompt design strategies」",
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OpenAI・Anthropic・Googleの公式ガイド比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">OpenAI</th><th className="border border-slate-200 px-3 py-2 text-left">Anthropic（Claude）</th><th className="border border-slate-200 px-3 py-2 text-left">Google（Gemini）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">明確な指示</td><td className="border border-slate-200 px-3 py-2">GPTモデルは、明示的で正確な指示で最もよく働く</td><td className="border border-slate-200 px-3 py-2">明確で具体的な指示によく応える。事情を知らない同僚に見せて、迷うなら書き直す</td><td className="border border-slate-200 px-3 py-2">明確で具体的な指示が、動作を調整する効果的な方法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">例を示す（few-shot）</td><td className="border border-slate-200 px-3 py-2">少数の入出力例を入れる。例には多様性を持たせる</td><td className="border border-slate-200 px-3 py-2">3〜5個を推奨</td><td className="border border-slate-200 px-3 py-2">常に例を入れることを推奨。多すぎると例に過剰に合わせるおそれ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">区切り・構造化</td><td className="border border-slate-200 px-3 py-2">MarkdownとXMLタグ</td><td className="border border-slate-200 px-3 py-2">XMLタグ</td><td className="border border-slate-200 px-3 py-2">XML形式のタグまたはMarkdownの見出し。1つの指示の中ではどちらかに統一</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">資料の位置</td><td className="border border-slate-200 px-3 py-2">背景情報は、通常は末尾の近くが最適</td><td className="border border-slate-200 px-3 py-2">長い資料は上のほうに置き、質問を最後に書く</td><td className="border border-slate-200 px-3 py-2">長い資料を先にすべて置き、指示や質問は最後に書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">役割の指定</td><td className="border border-slate-200 px-3 py-2">目的・話し方などを冒頭の「Identity」に書く</td><td className="border border-slate-200 px-3 py-2">システムプロンプトで役割を設定する。1文でも効果がある</td><td className="border border-slate-200 px-3 py-2">役割の定義は、システム指示か冒頭に置く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">作業の分割</td><td className="border border-slate-200 px-3 py-2">（同ページでは比較できる記述を確認していません）</td><td className="border border-slate-200 px-3 py-2">途中の結果を確認したい場合などに有効</td><td className="border border-slate-200 px-3 py-2">指示を分ける、順につなぐ、結果をまとめるの3通り</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各社の公式ガイドの記載を当サイトが要約しました（2026年12月22日確認）。推奨はモデルの更新で変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「資料の位置」の説明は、一見すると食い違っています。ただし、OpenAIの記載は開発者が書く指示文の中での並び順、AnthropicとGoogleの記載は長い資料を渡すときの並び順で、想定する場面が異なります。Anthropicは、質問を最後に置くと、複数の資料を使う複雑な入力で回答の質が最大30％向上した試験結果があると記載しています。
          </p>
        </section>

        <section id="template" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本の型と記入例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            3社に共通する要素をまとめると、次の5つになります。すべてを毎回書く必要はなく、結果が期待と違ったときに足りない要素を加えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要素</th><th className="border border-slate-200 px-3 py-2 text-left">書く内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">役割</td><td className="border border-slate-200 px-3 py-2">どの立場で答えるか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">目的と背景</td><td className="border border-slate-200 px-3 py-2">何のために使うか、読み手は誰か</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">指示と制約</td><td className="border border-slate-200 px-3 py-2">してほしいこと、してはいけないこと、分量</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">例</td><td className="border border-slate-200 px-3 py-2">望ましい入力と出力の組</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">資料</td><td className="border border-slate-200 px-3 py-2">参照してほしい文章やデータ</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">改善前</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`障害報告を書いて`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">改善後</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`あなたは、社内システムの運用担当者です。

<目的>
経営層に送る障害報告の下書きを作成します。
読み手は技術の専門家ではありません。
</目的>

<指示>
- 「発生日時」「影響」「原因」「対応」「再発防止」の順に書く
- 全体で400字以内
- 専門用語には短い説明を付ける
- メモにない事実は書かず、「確認中」とする
</指示>

<メモ>
（ここに時系列のメモを貼り付ける）
</メモ>

上のメモをもとに、障害報告の下書きを書いてください。`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが作成した記入例です。特定のモデルで効果を測定したものではありません。実際に使う際は、機密情報を入力してよいか、会社の規程をご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「メモにない事実は書かない」のように、わからない場合の扱いを決めておくと、事実と異なる内容が混ざったときに気付きやすくなります。
          </p>
        </section>

        <section id="outdated" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">現行モデルで見直しが必要な手法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            以前からの定番の手法には、モデルの更新によって不要になったものや、効かなくなったものがあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">よく紹介される手法</th><th className="border border-slate-200 px-3 py-2 text-left">公式ガイドの現在の記載</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">「順を追って考えて」と書く</td><td className="border border-slate-200 px-3 py-2">Googleは、Gemini 3・4シリーズは内部で思考の文章を自動的に生成するため、回答の中で計画や推論の手順を書かせる必要は通常ないと説明しています。Anthropicは、思考機能を使わない場合の代わりの方法として挙げています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">temperature を下げて出力を安定させる</td><td className="border border-slate-200 px-3 py-2">Googleは、Gemini 3.5 Flash以降の対象モデルで temperature・top_p・top_k を非推奨としています。範囲内の値を指定しても、警告なしに無視されます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「最後に答えを検算して」と書く</td><td className="border border-slate-200 px-3 py-2">Anthropicは、特にコーディングと数学で誤りを確実に見つけられるとする一方、Claude Opus 5ではこの指示を外すよう案内しています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手順を細かく書く</td><td className="border border-slate-200 px-3 py-2">OpenAIは、推論モデルは大まかな方針だけの指示で、GPTモデルは正確な指示で、よりよい結果が出ると説明しています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各社の公式ガイドの記載を当サイトが要約しました（2026年12月22日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            過去の記事や書籍の手法を使う場合は、対象のモデルと時期を確認してください。
          </p>
        </section>

        <section id="improve" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">結果を改善する手順</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>合格の基準を先に決める（例：5項目がそろっている、400字以内、事実の追加がない）</li>
            <li>実際の入力を数件用意し、同じ指示で結果を比べる</li>
            <li>外れた基準に合わせて、指示・例・資料のどれか1つを変える</li>
            <li>モデルを変更したときは、同じ入力でもう一度確認する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            OpenAIの公式ガイドも、指示を改善するときやモデルを変えるときに結果を確認できるよう、テストの仕組みを作ることを強く推奨しています。システムに組み込む場合は、プロンプトもソースコードと同じように変更の記録を残すと、原因を追いやすくなります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕事としてのプロンプトエンジニアリング</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「AI事業者ガイドライン（第1.2版）」によると、経済産業省は2023年8月に「生成AI時代のDX推進に必要な人材・スキルの考え方」を取りまとめ、指示（プロンプト）の習熟、「問いを立てる」「仮説検証する」等の必要性をスキル標準に反映しました。専門職だけの技術ではなく、生成AIを使って仕事をする人に広く必要な能力として扱われています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職活動では、プロンプトの書き方そのものよりも、「どの業務の、どの基準を、どのように確かめながら改善したか」を説明できるほうが伝わります。社内文書を参照させる仕組みは<Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAGとは</Link>、開発での活用は<Link href="/knowledge/ai-driven-development/" className="text-blue-600 hover:underline">AI駆動開発とは</Link>をご覧ください。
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
            <li>OpenAI「Prompt engineering」（英語）：<a href="https://platform.openai.com/docs/guides/prompt-engineering" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://platform.openai.com/docs/guides/prompt-engineering</a></li>
            <li>Anthropic「Prompting best practices」（英語）：<a href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices</a></li>
            <li>Google「Prompt design strategies」（英語）：<a href="https://ai.google.dev/gemini-api/docs/prompting-strategies" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ai.google.dev/gemini-api/docs/prompting-strategies</a></li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編（PDF）：<a href="https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "RAGとは", href: "/knowledge/rag/" },
              { name: "AI駆動開発とは", href: "/knowledge/ai-driven-development/" },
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
