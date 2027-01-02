import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AGIとは？6つの定義の違いとAI・ASIとの関係、到達度の測り方を解説【2027年】";
const DESCRIPTION =
  "AGI（汎用人工知能）とは、幅広い知的作業を人間と同等以上にこなすAIを指す言葉です。研究者や企業による6つの定義を「何と比べるか」「何を測るか」でそろえ、5段階のレベル、ASIとの違い、測定方法を整理しました。";
const URL = "/knowledge/agi/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "AGIの6つの定義を比較" },
  { id: "levels", label: "Google DeepMindの研究者による5段階のレベル" },
  { id: "measure", label: "AGIへの到達度を測る2つの方法" },
  { id: "law", label: "日本の法律での扱い" },
  { id: "work", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ChatGPTはAGIですか？",
    a: "定義によって答えが変わります。Google DeepMindの研究者の2023年の分類では、汎用AIの最初の段階である「Emerging AGI」の例に挙げられましたが、次の段階の「Competent AGI」には達していないとされました。",
  },
  {
    q: "AGIとASIの違いは何ですか？",
    a: "AGIは人間と同等以上に幅広い知的作業をこなす段階、ASI（人工超知能）はすべての人間を上回る段階を指します。Google DeepMindの研究者の分類では、ASIは最も高いレベル5に当たります。",
  },
  {
    q: "AGIと生成AIの違いは何ですか？",
    a: "生成AIは、文章や画像などを作るAIの種類を指します。AGIは、対応できる範囲の広さと能力の水準を表す言葉です。分類の観点が異なるため、対になる言葉ではありません。",
  },
  {
    q: "AGIはいつ実現しますか？",
    a: "確定した時期はありません。Google DeepMindは公式ブログで、今後数年のうちに実現する可能性があると述べていますが、定義によって判断が変わるため、時期だけを比べることには注意が必要です。",
  },
];

export default function AgiPage() {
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
          { name: "AGIとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AGIとは？6つの定義の違いとAI・ASIとの関係、到達度の測り方を解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AGIとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AGI（Artificial General Intelligence、汎用人工知能）とは、特定の用途に限らず、幅広い知的作業を人間と同等以上にこなすAIを指す言葉です。ただし、統一された定義はなく、到達したかどうかの答えは、どの定義を使うかで変わります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>現在のAIとの違い</strong>：翻訳や画像認識などの用途ごとではなく、未知の課題にも広く対応できるかどうかが問われます</li>
              <li>・<strong>ASIとの違い</strong>：ASI（人工超知能）は、すべての人間を上回る段階を指します。AGIはその手前の段階です</li>
              <li>・<strong>到達の目安</strong>：Google DeepMindの研究者は5段階のレベル、別の研究グループは0〜100％の点数で測る方法を提案しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、論文と開発元の公式ページに書かれた定義を読み、比較の対象、測る内容、身体を使う作業を含むかの3点で整理しました。AGIの実現時期は、発言者によって前提となる定義が異なるため、予測の比較は行っていません。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "Google DeepMindの研究者・François Chollet氏・Dan Hendrycks氏らの論文",
            "ARC Prize公式サイト",
            "Google DeepMind公式ブログ",
            "e-Gov法令検索",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">AGIの6つの定義を比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            主な定義を、古い順に並べました。「人間と同等」という表現は共通していても、比べる相手と測る内容が異なります。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">提唱者（発表年）</th><th className="border border-slate-200 px-2 py-2 text-left">比べる相手</th><th className="border border-slate-200 px-2 py-2 text-left">測る内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">Mark Gubrud（1997年）</td><td className="border border-slate-200 px-2 py-2">人間の脳</td><td className="border border-slate-200 px-2 py-2">知識の獲得・操作・推論。産業や軍事の場面で使えること</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">OpenAI 憲章（2018年）</td><td className="border border-slate-200 px-2 py-2">人間</td><td className="border border-slate-200 px-2 py-2">経済的に価値のある仕事の大半で人間を上回ること、高い自律性</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">François Chollet（2019年）／ARC Prize</td><td className="border border-slate-200 px-2 py-2">人間の学習効率</td><td className="border border-slate-200 px-2 py-2">新しい技能を身に付ける効率</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Google DeepMindの研究者（2023年）</td><td className="border border-slate-200 px-2 py-2">技能を持つ成人</td><td className="border border-slate-200 px-2 py-2">知的作業の性能の高さと、対応範囲の広さ</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Google DeepMind 公式ブログ（2025年）</td><td className="border border-slate-200 px-2 py-2">人間</td><td className="border border-slate-200 px-2 py-2">ほとんどの知的作業で人間と同等以上であること</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Dan Hendrycksほか（2025年）</td><td className="border border-slate-200 px-2 py-2">十分な教育を受けた成人</td><td className="border border-slate-200 px-2 py-2">認知能力の幅広さと習熟度（10領域）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ Gubrud氏とOpenAIの定義は、<a href="https://arxiv.org/html/2311.02462v4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google DeepMindの研究者による論文</a>での引用をもとに要約しました。OpenAIの憲章のページは、当サイトでは直接確認できていません。ほかは、それぞれの論文・公式ページで確認しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            6つのうち、OpenAIの定義は<strong>仕事の成果</strong>、Chollet氏の定義は<strong>学び方の効率</strong>、残りは主に<strong>能力の水準</strong>を見ています。たとえば、大量の学習データで多くの業務をこなせるAIは、OpenAIの定義には近づきます。一方、Chollet氏は、学習データを増やせば技能はいくらでも「買える」ため、技能の高さだけでは知能を測れないと述べています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「AGIは実現したのか」という議論がかみ合わない理由の一つは、この違いにあります。記事や発言を読むときは、先にどの定義を使っているかを確認することをおすすめします。
          </p>
        </section>

        <section id="levels" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Google DeepMindの研究者による5段階のレベル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google DeepMindの研究者は、AGIを「到達したか否か」の二択ではなく、段階で表す方法を提案しました。性能の高さと、対応範囲の広さ（特化型か汎用か）の2つの軸で分類します。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">レベル</th><th className="border border-slate-200 px-2 py-2 text-left">性能の目安</th><th className="border border-slate-200 px-2 py-2 text-left">汎用AIでの例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">1 Emerging</td><td className="border border-slate-200 px-2 py-2">技能のない人と同等か、やや上</td><td className="border border-slate-200 px-2 py-2">ChatGPT、Gemini、Llama 2など</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">2 Competent</td><td className="border border-slate-200 px-2 py-2">技能を持つ成人の上位50％以内</td><td className="border border-slate-200 px-2 py-2">未達成</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">3 Expert</td><td className="border border-slate-200 px-2 py-2">技能を持つ成人の上位10％以内</td><td className="border border-slate-200 px-2 py-2">未達成</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">4 Virtuoso</td><td className="border border-slate-200 px-2 py-2">技能を持つ成人の上位1％以内</td><td className="border border-slate-200 px-2 py-2">未達成</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">5 Superhuman</td><td className="border border-slate-200 px-2 py-2">すべての人間を上回る（ASI）</td><td className="border border-slate-200 px-2 py-2">未達成</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 例と達成状況は、論文が2023年9月時点として示したものです。現在のモデルの評価ではありません。上位の割合は、論文の50・90・99パーセンタイルを言い換えています。レベル4の名称は、論文の第5版で「Exceptional」に変更されました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ論文は、特化型のAIについては、囲碁のAlphaGoをレベル4、タンパク質の構造を予測するAlphaFoldをレベル5に分類しています。<strong>特定の分野で人間を超えたAIは既に存在し、残っている課題は対応範囲の広さ</strong>だと読み取れます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、論文は、多くの人が従来AGIと呼んできたものに最も近いのは、レベル2の「Competent AGI」だとしています。
          </p>
        </section>

        <section id="measure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AGIへの到達度を測る2つの方法</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">人間の知能検査の枠組みで点数を付ける</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Hendrycks氏らの論文は、人間の認知能力の理論（CHC理論）をもとに、推論、記憶、知覚など10の領域でAIを評価しました。論文が示した点数は、<strong>GPT-4が27％、GPT-5が57％</strong>です。知識を多く使う領域は得意な一方、長期記憶の保存などに大きな弱点があり、能力の凸凹が目立つと報告しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">初めて見る課題で学習の効率を測る</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ARC Prizeの「ARC-AGI」は、特別な知識がなくても人間なら解ける課題を使います。最新のARC-AGI-3は、説明のないゲームのような環境で、AIが自分で目標を見つけ、操作を学べるかを調べます。100％は、すべてのゲームを人間と同じ効率で攻略できることを意味します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            運営元は「AIと人間の学習に差がある限り、AGIではない」という立場です。2つの方法は測る対象が違うため、点数を並べて比べることはできません。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本の法律での扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本の「人工知能関連技術の研究開発及び活用の推進に関する法律」（令和7年法律第53号）は、第2条で「人工知能関連技術」を定義しています。人間の認知、推論、判断に係る知的な能力を、人工的な方法で代替する機能を実現するための技術などを指します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが条文の全文を検索したところ、<strong>「汎用人工知能」という語は使われていませんでした</strong>（2027年1月2日時点）。特化型か汎用かを分けずに、技術全体を対象とする書き方です。AIの分類全体は<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類</Link>で説明しています。
          </p>
        </section>

        <section id="work" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AGIの時期を予測して学ぶ内容を決めるのは困難です。現時点の仕事で確認しやすいのは、論文が示す弱点と、自分の業務の重なりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>任せやすい部分</strong>：知識を使う調査、定型的なコードの作成、文章の要約</li>
            <li><strong>人の確認が必要な部分</strong>：長期間の経緯を踏まえた判断、初めて起きた障害の切り分け、要件の調整</li>
            <li><strong>学ぶ順番</strong>：まず<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM</Link>の仕組みと限界を理解し、次に<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIの活用</Link>と出力の検証方法を身に付ける</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            この分け方は、論文の「長期記憶が弱い」「未知の環境への適応が課題」という記述から当サイトが整理したものです。モデルの更新によって変わるため、固定的な区分ではありません。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Levels of AGI for Operationalizing Progress on the Path to AGI（arXiv）：<a href="https://arxiv.org/abs/2311.02462" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/2311.02462</a></li>
            <li>同論文の第4版（本文）：<a href="https://arxiv.org/html/2311.02462v4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/html/2311.02462v4</a></li>
            <li>A Definition of AGI（arXiv）：<a href="https://arxiv.org/abs/2510.18212" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/2510.18212</a></li>
            <li>On the Measure of Intelligence（arXiv）：<a href="https://arxiv.org/abs/1911.01547" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1911.01547</a></li>
            <li>ARC Prize「What is ARC-AGI?」：<a href="https://arcprize.org/arc-agi" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arcprize.org/arc-agi</a></li>
            <li>ARC Prize「ARC-AGI-3」：<a href="https://arcprize.org/arc-agi/3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arcprize.org/arc-agi/3</a></li>
            <li>Google DeepMind「Taking a responsible path to AGI」：<a href="https://deepmind.google/blog/taking-a-responsible-path-to-agi/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://deepmind.google/blog/taking-a-responsible-path-to-agi/</a></li>
            <li>人工知能関連技術の研究開発及び活用の推進に関する法律（e-Gov法令API）：<a href="https://laws.e-gov.go.jp/api/1/lawdata/507AC0000000053" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/lawdata/507AC0000000053</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AIの種類", href: "/knowledge/ai-types/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "マルチエージェント強化学習とは", href: "/knowledge/multi-agent-reinforcement-learning/" },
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
