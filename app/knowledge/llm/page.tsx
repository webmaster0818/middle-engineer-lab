import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "LLM（大規模言語モデル）とは｜定義・仕組み・主なモデル・日本語のトークン数の実測【2026年】";
const DESCRIPTION =
  "LLM（大規模言語モデル）とは何かを、Transformer・GPT-3の原典論文とAI事業者ガイドライン（第1.2版）から説明します。事前学習・RLHFの仕組み、主要モデルのコンテキスト長、パラメータ数の推移と日本語のトークン数（当サイト実測）、AI法との関係を整理します。";
const URL = "/knowledge/llm/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "LLMの定義（論文と国のガイドライン）" },
  { id: "history", label: "原典論文でたどるパラメータ数の推移（当サイト集計）" },
  { id: "mechanism", label: "LLMの仕組み：トークン・事前学習・ファインチューニング・RLHF" },
  { id: "tokens", label: "日本語と英語のトークン数の実測（当サイト実行）" },
  { id: "models", label: "主なモデルと提供元（公式ドキュメントの記載）" },
  { id: "genai", label: "生成AI・基盤モデルとの違い" },
  { id: "limits", label: "LLMの限界：ハルシネーション" },
  { id: "law", label: "国内の法律・ガイドライン（AI法・AI事業者ガイドライン）" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2 align-top";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const paperRows = [
  { year: "2017年", model: "Transformer（base / big）", params: "6,500万 / 2億1,300万", context: "—", note: "再帰・畳み込みを使わず、注意機構（Attention）だけで構成した翻訳モデル" },
  { year: "2018年", model: "BERT（BASE / LARGE）", params: "1億1,000万 / 3億4,000万", context: "—", note: "ラベルなしの文章で事前学習し、出力層を1つ追加するファインチューニングで多様なタスクに適用" },
  { year: "2019年", model: "GPT-2（最大モデル）", params: "15億4,200万", context: "1,024トークン", note: "語彙数50,257。文脈長を512から1,024トークンに拡張" },
  { year: "2020年", model: "GPT-3", params: "1,750億", context: "2,048トークン", note: "3,000億トークンで学習。勾配更新なしで、文中の例示だけでタスクを実行（few-shot）" },
  { year: "2022年", model: "InstructGPT", params: "13億（比較対象のGPT-3は1,750億）", context: "—", note: "人間のフィードバックによる強化学習（RLHF）で調整。13億パラメータのモデルの出力が1,750億のGPT-3より好まれたと報告" },
];

const tokenRows = [
  { text: "大規模言語モデルとは何ですか", chars: 14, gpt2: 21, cl100k: 16, o200k: 10 },
  { text: "転職活動では職務経歴書を準備します", chars: 17, gpt2: 34, cl100k: 25, o200k: 13 },
  { text: "エンジニア", chars: 5, gpt2: 4, cl100k: 5, o200k: 5 },
  { text: "What is a large language model?", chars: 31, gpt2: 7, cl100k: 7, o200k: 7 },
];

const modelRows = [
  { vendor: "Anthropic", models: "Claude Fable 5.2、Claude Opus 5.5、Claude Sonnet 5.5、Claude Haiku 5.5 など", context: "100万トークン（1M tokens）", output: "12万8,000トークン（128K tokens）", src: "Claude Platform Docs「Models overview」" },
  { vendor: "OpenAI", models: "GPT-6.2 Astra（同社がフラッグシップと記載）、GPT-6.2 Sol、GPT-6.1 Terra など", context: "105万トークン（1.05M）", output: "12万8,000トークン（128K tokens）", src: "OpenAI API Docs「Models」" },
  { vendor: "Google", models: "Gemini 4 Carbon（同社が最も強力な推論モデルと記載）、Gemini 4 Neon、Gemini 4 Hydrogen など", context: "100万トークン（1M tokens）", output: "—（本記事では掲載を控えています）", src: "Google AI Studio「Models - Gemini API」" },
];

const faqs = [
  {
    q: "LLMとは簡単に言うと何ですか？",
    a: "LLM（Large Language Model：大規模言語モデル）は、膨大な文章データで学習した、パラメータ数の多い言語モデルです。入力された文章（トークンの並び）に続く内容を予測して文章を生成します。総務省・経済産業省「AI事業者ガイドライン（第1.2版）」では、大規模言語モデルを「様々なサービスを支える個別モデルを生み出すコアの技術基盤」である基盤モデルの代表として位置付けています。",
  },
  {
    q: "何パラメータ以上なら「大規模」と呼ぶのですか？",
    a: "当サイトが確認した論文・国のガイドラインの範囲では、「大規模」と呼ぶためのパラメータ数の公的な基準は見当たりませんでした。原典論文では、2020年のGPT-3が1,750億パラメータで「それまでの非スパースな言語モデルの10倍」と説明されています。何をLLMと呼ぶかは文脈によって異なるため、目安としてお考えください。",
  },
  {
    q: "LLMと生成AIは同じものですか？",
    a: "同じではありません。AI事業者ガイドライン（第1.2版）は、生成AIを「文章、画像、プログラム等を生成できるAIモデルにもとづくAIの総称」と定義しています。LLMは、このうち文章（言語）を扱う中核のモデルで、画像生成モデルや音声生成モデルも生成AIに含まれます。ChatGPTのような対話サービスは、LLMを組み込んだ生成AIのサービスです。",
  },
  {
    q: "ハルシネーションはなくせますか？",
    a: "令和6年版情報通信白書は、ハルシネーションについて「技術的な対策が検討されているものの完全に抑制できるものではない」と説明し、検索を併用するなどして出力が正しいかを確認することが望ましいとしています。AI事業者ガイドライン（第1.2版）は、RAG（検索拡張生成）の活用等により、ハルシネーションの抑制が期待されていると記載しています。",
  },
  {
    q: "コンテキスト長（コンテキストウィンドウ）とは何ですか？",
    a: "モデルが一度に扱える入力と出力のトークン数の上限です。原典論文ではGPT-2が1,024トークン、GPT-3が2,048トークンでしたが、2026年12月6日に当サイトが確認した各社の公式ドキュメントでは、主なモデルが100万トークン前後と記載されています。トークン数と文字数の関係は言語やトークナイザーによって異なり、当サイトの実測では同じ日本語の文でもトークナイザーによって約2倍の差がありました。",
  },
];

export default function LlmPage() {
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
          { name: "LLMとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          LLM（大規模言語モデル）とは｜定義・仕組み・主なモデル・日本語のトークン数の実測
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】LLMとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>LLM（Large Language Model：大規模言語モデル）とは、膨大な文章データで事前学習した、パラメータ数の多い言語モデルです。GPT-2・GPT-3などの代表的なモデルはTransformer（2017年の論文「Attention Is All You Need」）を基礎とし、入力に続くトークンを予測することで文章を生成します。生成AIの基盤となる技術です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・AI事業者ガイドライン（第1.2版、令和8年3月31日）は、大規模言語モデルを基盤モデルの代表と位置付けています。「大規模」の数値基準は、当サイトの確認範囲では定められていません</li>
              <li>・原典論文のパラメータ数は、Transformer（base）の6,500万からGPT-3の1,750億まで、約2,700倍に増えています（当サイト集計）</li>
              <li>・同じ日本語の文でも、トークナイザーによってトークン数が約2倍異なりました（当サイトでtiktokenを実行して計測）</li>
              <li>・事実と異なる内容をもっともらしく生成する「ハルシネーション」は、完全には抑制できないとされています（令和6年版情報通信白書）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、LLMの原典にあたる論文（arXivおよびOpenAIが公開する論文PDF）、総務省・経済産業省「AI事業者ガイドライン（第1.2版）」、総務省「令和6年版 情報通信白書」、e-Gov法令検索の「人工知能関連技術の研究開発及び活用の推進に関する法律」、各社の公式ドキュメントを当サイトで取得し、LLMの定義と仕組みを整理しました。パラメータ数の推移表は論文の記載値を当サイトで集計したもの、トークン数の表は当サイトでコマンドを実行して得た値です。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "Vaswani et al.「Attention Is All You Need」（arXiv:1706.03762）",
            "Brown et al.「Language Models are Few-Shot Learners」（arXiv:2005.14165）",
            "Ouyang et al.「Training language models to follow instructions with human feedback」（arXiv:2203.02155）",
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」",
            "総務省「令和6年版 情報通信白書」",
            "e-Gov法令検索「人工知能関連技術の研究開発及び活用の推進に関する法律」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">LLMの定義（論文と国のガイドライン）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「言語モデル」は、文章の並びがどの程度起こりやすいかを扱い、次に来る語を予測するモデルです。LLMはこれを大規模化したもので、2020年のGPT-3の論文は、GPT-3を「1,750億パラメータの自己回帰型言語モデル（an autoregressive language model with 175 billion parameters）」と説明し、「それまでの非スパースな言語モデルの10倍」の規模だと記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国内の公的文書では、総務省・経済産業省「AI事業者ガイドライン（第1.2版）」（令和8年3月31日）が、脚注で「大規模言語モデルに代表される基盤モデルは、様々なサービスを支える個別モデルを生み出すコアの技術基盤である」と説明しています。総務省「令和6年版 情報通信白書」は、基盤モデルや大規模言語モデル（LLM）を「膨大な量のデータを用いてトレーニングされ、様々なタスクに適用可能な知識を獲得した」ものとし、その登場によって新しいタスクのたびにモデルを再トレーニングする必要がなくなったと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、当サイトが確認した論文・ガイドライン・法律の範囲では、何パラメータ以上を「大規模」と呼ぶかという数値基準は示されていません。LLMという言葉は、文脈によって指す範囲が異なる点にご注意ください。
          </p>
        </section>

        <section id="history" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">原典論文でたどるパラメータ数の推移（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            LLMの発展を、各論文に記載されたパラメータ数と文脈長（一度に扱えるトークン数）で並べました。いずれも論文本文・表の記載値を当サイトで転記したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>発表</th>
                  <th className={th}>モデル</th>
                  <th className={thr}>パラメータ数</th>
                  <th className={thr}>文脈長</th>
                  <th className={th}>論文の要点（当サイト要約）</th>
                </tr>
              </thead>
              <tbody>
                {paperRows.map((r) => (
                  <tr key={r.model}>
                    <td className={td}>{r.year}</td>
                    <td className={td}>{r.model}</td>
                    <td className={tdr}>{r.params}</td>
                    <td className={tdr}>{r.context}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：arXiv:1706.03762（Table 3）、arXiv:1810.04805、OpenAI「Language Models are Unsupervised Multitask Learners」（Table 2・本文）、arXiv:2005.14165（Table 2.1・本文）、arXiv:2203.02155（要旨）。発表年はarXivの初版投稿日、GPT-2はOpenAIの公開記事（2019年2月14日）によります。「—」は本記事で文脈長を転記していない項目です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Transformer（base）の6,500万パラメータとGPT-3の1,750億パラメータを比べると、約2,700倍（当サイト算出：1,750億÷6,500万≒2,692）です。一方で、InstructGPTの論文は、13億パラメータのモデルの出力が1,750億パラメータのGPT-3より人間の評価で好まれたと報告しており、規模だけで性能が決まるわけではないことも示されています。2023年以降の主要モデルについては、令和6年版情報通信白書が「OpenAI『GPT4』のパラメータ数は非公表」と注記しているように、パラメータ数が公表されていないものが多くあります。
          </p>
        </section>

        <section id="mechanism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">LLMの仕組み：トークン・事前学習・ファインチューニング・RLHF</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階・用語</th>
                  <th className={th}>内容（当サイト要約）</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>トークン</td>
                  <td className={td}>文章を、モデルが扱う単位（語・語の一部・文字・バイト列など）に分割したものです。GPT-3はバイトペア符号化（BPE）によるトークンを使い、GPT-2の語彙数は50,257です</td>
                  <td className={td}>arXiv:2005.14165、GPT-2論文</td>
                </tr>
                <tr>
                  <td className={td}>Transformer</td>
                  <td className={td}>再帰（RNN）や畳み込みを使わず、注意機構（Attention）だけで入力全体の関係を計算する構造です。並列計算がしやすく、学習時間を大きく短縮できたと報告されています</td>
                  <td className={td}>arXiv:1706.03762</td>
                </tr>
                <tr>
                  <td className={td}>事前学習</td>
                  <td className={td}>大量の文章で、次のトークンの予測などを繰り返してパラメータを決めます。GPT-3は3,000億トークンで学習しました。AI事業者ガイドラインは、学習を「モデルの汎化性能を形成し、パラメータを最適化する事前学習」と、用途に適応させる「事後学習」の2つのプロセスで説明しています</td>
                  <td className={td}>arXiv:2005.14165、AI事業者ガイドライン（第1.2版）</td>
                </tr>
                <tr>
                  <td className={td}>ファインチューニング</td>
                  <td className={td}>事前学習済みのモデルを、特定のタスクのデータで追加学習させることです。BERTは出力層を1つ追加するだけで多くのタスクに適用できると報告されました</td>
                  <td className={td}>arXiv:1810.04805</td>
                </tr>
                <tr>
                  <td className={td}>コンテキスト内学習（few-shot）</td>
                  <td className={td}>パラメータを更新せず、プロンプトの中に例や指示を書くことでタスクを実行させる方法です。GPT-3の論文が、規模の拡大でこの能力が大きく向上することを示しました</td>
                  <td className={td}>arXiv:2005.14165、AI事業者ガイドライン（第1.2版）脚注36</td>
                </tr>
                <tr>
                  <td className={td}>RLHF（人間のフィードバックによる強化学習）</td>
                  <td className={td}>人が書いた望ましい回答で教師あり学習を行ったあと、モデルの複数の出力を人が順位付けしたデータを使い、強化学習でさらに調整します。利用者の意図に沿った、事実に忠実で有害性の低い出力を目指す手法です</td>
                  <td className={td}>arXiv:2203.02155</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            InstructGPTの論文は、要旨で「言語モデルを大きくしても、利用者の意図に沿うようになるとは限らない」と述べ、事実と異なる出力や有害な出力が生じうることを指摘しています。現在の対話型のLLMサービスでは、事前学習に加えてこうした事後学習（調整）が行われるのが一般的とされますが、各社の具体的な手法は公開範囲が限られています。
          </p>
        </section>

        <section id="tokens" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本語と英語のトークン数の実測（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            LLMの利用料金やコンテキスト長はトークン数で決まります。そこで、OpenAIが公開しているトークナイザーのライブラリ「tiktoken」（バージョン0.14.0）を当サイトの環境にインストールし、同じ文を3種類のエンコーディングでトークンに分割しました。tiktokenの対応表では、gpt2はGPT-2、cl100k_baseはGPT-4・GPT-3.5-turbo、o200k_baseはGPT-4o・GPT-4.1などに対応しています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4">{`$ pip install tiktoken
$ python -c 'import tiktoken; enc = tiktoken.get_encoding("o200k_base"); \\
  ids = enc.encode("大規模言語モデルとは何ですか"); print(len(ids), [enc.decode([i]) for i in ids])'
10 ['大', '規', '模', '言', '語', 'モデル', 'とは', '何', 'です', 'か']`}</pre>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>文</th>
                  <th className={thr}>文字数</th>
                  <th className={thr}>gpt2</th>
                  <th className={thr}>cl100k_base</th>
                  <th className={thr}>o200k_base</th>
                </tr>
              </thead>
              <tbody>
                {tokenRows.map((r) => (
                  <tr key={r.text}>
                    <td className={td}>{r.text}</td>
                    <td className={tdr}>{r.chars}</td>
                    <td className={tdr}>{r.gpt2}</td>
                    <td className={tdr}>{r.cl100k}</td>
                    <td className={tdr}>{r.o200k}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 当サイト実行（2026年12月6日、tiktoken 0.14.0）。語彙数は gpt2 が50,257、cl100k_base が100,277、o200k_base が200,019です（同ライブラリの n_vocab の値）。gpt2の語彙数はGPT-2論文の記載（50,257）と一致しました。AnthropicやGoogleのモデルは別のトークナイザーを使うため、この表の値は当てはまりません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            英語の文はどのエンコーディングでも7トークンでしたが、「転職活動では職務経歴書を準備します」（17文字）は、gpt2で34トークン、o200k_baseで13トークンと、約2.6倍の差がありました。語彙の大きいトークナイザーほど日本語を少ないトークンで表せる傾向が、この4文の範囲では見られます。サンプルが少ないため一般化はできませんが、日本語の文書をLLMで処理する際の料金や上限の見積もりは、利用するモデルのトークナイザーで実際に数えて確認することをおすすめします。
          </p>
        </section>

        <section id="models" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なモデルと提供元（公式ドキュメントの記載）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            主要な提供元が公式ドキュメントで公開しているモデル一覧から、コンテキスト長（コンテキストウィンドウ）と最大出力トークン数を転記しました。モデルの改廃は頻繁に行われるため、2026年12月6日時点の記載です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>提供元</th>
                  <th className={th}>モデル（一覧ページの記載）</th>
                  <th className={thr}>コンテキスト長</th>
                  <th className={thr}>最大出力</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                {modelRows.map((r) => (
                  <tr key={r.vendor}>
                    <td className={td}>{r.vendor}</td>
                    <td className={td}>{r.models}</td>
                    <td className={tdr}>{r.context}</td>
                    <td className={tdr}>{r.output}</td>
                    <td className={td}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 各社の公式ドキュメント（2026年12月6日確認）。リリース日は、今回確認したモデル一覧ページに記載がないため掲載していません。Googleの最大出力は記載の形式（「64K / 1M tokens」）の解釈が定まらないため掲載を控えています。料金・提供状況は変更されることがありますので、ご利用前に各社の公式サイトにて最新情報をご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            原典論文のGPT-3の文脈長は2,048トークンでした。今回確認した主なモデルは100万トークン前後と記載されており、長い文書やソースコード一式をまとめて入力できる規模になっています。国内では、令和6年版情報通信白書が、ビッグテック企業のLLMと比べて「日本では、中規模モデルのLLMが開発されている傾向が見られる」と記載しています。
          </p>
        </section>

        <section id="genai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">生成AI・基盤モデルとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用語</th>
                  <th className={th}>公的文書での説明</th>
                  <th className={th}>LLMとの関係（当サイト整理）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>生成AI</td>
                  <td className={td}>「文章、画像、プログラム等を生成できるAIモデルにもとづくAIの総称」（AI事業者ガイドライン第1.2版）</td>
                  <td className={td}>LLMを使った文章生成は生成AIの一種です。画像・音声の生成モデルも生成AIに含まれます</td>
                </tr>
                <tr>
                  <td className={td}>基盤モデル</td>
                  <td className={td}>「大規模言語モデルに代表される基盤モデルは、様々なサービスを支える個別モデルを生み出すコアの技術基盤」（同ガイドライン脚注16）</td>
                  <td className={td}>LLMは基盤モデルの代表例です。画像や音声も扱うモデルも基盤モデルと呼ばれます</td>
                </tr>
                <tr>
                  <td className={td}>対話型AIサービス</td>
                  <td className={td}>令和6年版情報通信白書は、2022年のOpenAIによる対話型AI「ChatGPT」の発表を契機に生成AIが注目されたと説明</td>
                  <td className={td}>LLMを中核に、画面やAPIなどを組み合わせて提供されるサービスです。モデルそのものとは区別されます</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            生成AIを業務や開発で使う側の観点は、<Link href="/knowledge/ai-driven-development/" className="text-blue-600 hover:underline">AI駆動開発とは</Link>と<Link href="/knowledge/generative-ai-era/" className="text-blue-600 hover:underline">生成AI時代に生き残るエンジニアのスキル</Link>でご説明しています。本記事は、その土台となるLLMという技術の定義を扱っています。
          </p>
        </section>

        <section id="limits" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">LLMの限界：ハルシネーション</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省「令和6年版 情報通信白書」は、「生成AIは事実に基づかない誤った情報をもっともらしく生成することがあり、これをハルシネーション（幻覚）と呼ぶ」と説明しています。そのうえで、技術的な対策が検討されているものの完全に抑制できるものではないため、検索を併用するなどして、出力された答えが正しいかどうかを利用者が確認することが望ましいとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同白書が引用するAI事業者ガイドラインでは、生成AIによって顕在化したリスクとしてハルシネーションのほか、プロンプトに入力した個人情報・機密情報の流出、ディープフェイクなどの偽・誤情報、バイアスの再生成が挙げられています。対策としては、同ガイドライン（第1.2版）が、RAG（検索拡張生成）の活用等によりハルシネーションの抑制や根拠の透明性向上が期待されていると記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このほか、学習データには収集時点（いわゆる知識のカットオフ）があり、AnthropicやOpenAIの公式ドキュメントにもモデルごとの時点が記載されています。それ以降の出来事について、モデル単体では正確に答えられない場合がある点にご注意ください。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国内の法律・ガイドライン（AI法・AI事業者ガイドライン）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>名称</th>
                  <th className={th}>時期</th>
                  <th className={th}>内容（当サイト要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>人工知能関連技術の研究開発及び活用の推進に関する法律（AI法、令和7年法律第53号）</td>
                  <td className={td}>令和7年6月4日公布・一部施行、9月1日全面施行</td>
                  <td className={td}>第2条で「人工知能関連技術」を、人間の認知・推論・判断に係る知的な能力を代替する機能を実現するために必要な技術等と定義しています。本則は4章28条で、基本理念、国・事業者等の責務、人工知能基本計画、人工知能戦略本部を定めています</td>
                </tr>
                <tr>
                  <td className={td}>人工知能基本計画</td>
                  <td className={td}>令和7年12月23日閣議決定、令和8年7月14日に改定版を閣議決定</td>
                  <td className={td}>AI法第18条にもとづく計画です。内閣府のページでは、令和8年7月14日の閣議決定分を「人工知能基本計画（第Ⅱ期）」と案内しています</td>
                </tr>
                <tr>
                  <td className={td}>人工知能関連技術の研究開発及び活用の適正性確保に関する指針</td>
                  <td className={td}>令和7年12月19日 人工知能戦略本部決定</td>
                  <td className={td}>内閣府のページに、各府省庁のAI関連ガイドラインの一覧とともに掲載されています</td>
                </tr>
                <tr>
                  <td className={td}>AI事業者ガイドライン（第1.2版）</td>
                  <td className={td}>令和8年3月31日（総務省・経済産業省）</td>
                  <td className={td}>AIの開発者・提供者・利用者が取り組む事項を示す指針です。AI・AIシステム・生成AI・学習などの用語を定義しています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            AI法第7条は、AIを事業活動で活用しようとする者（活用事業者）に対し、AIの積極的な活用による事業活動の効率化・高度化に努めるとともに、国や地方公共団体の施策に協力することを求めています。当サイトが確認した条文の範囲では、LLMの開発や利用を個別に許可制とするような規定は見当たりませんでした。著作権・個人情報など個別の法律との関係は本記事の対象外のため、所管官庁の資料をご確認ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI事業者ガイドライン（第1.2版）の脚注によると、経済産業省・IPAの「デジタルスキル標準」には、2024年7月に「データ活用」「テクノロジー」の学習項目例として「大規模言語モデル・画像生成モデル・オーディオ生成モデル」等の生成AI関連技術が追加されています。LLMの基本的な仕組みは、AIを専門とする職種に限らず、DXに関わる人材に求められる知識として位置付けられつつあるといえます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            職種としての動向は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>、LLMを使ったアプリケーション開発での転職は<Link href="/skill/generative-ai/" className="text-blue-600 hover:underline">生成AIエンジニアの転職ガイド</Link>、機械学習全般は<Link href="/skill/ai-ml/" className="text-blue-600 hover:underline">AI・機械学習エンジニア転職の進め方</Link>でご説明しています。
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
            <li>Vaswani et al.「Attention Is All You Need」（arXiv:1706.03762）：https://arxiv.org/abs/1706.03762</li>
            <li>Devlin et al.「BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding」（arXiv:1810.04805）：https://arxiv.org/abs/1810.04805</li>
            <li>Radford et al.「Language Models are Unsupervised Multitask Learners」（OpenAI）：https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf</li>
            <li>OpenAI「Better language models and their implications」（2019年2月14日）：https://openai.com/index/better-language-models/</li>
            <li>Brown et al.「Language Models are Few-Shot Learners」（arXiv:2005.14165）：https://arxiv.org/abs/2005.14165</li>
            <li>Ouyang et al.「Training language models to follow instructions with human feedback」（arXiv:2203.02155）：https://arxiv.org/abs/2203.02155</li>
            <li>OpenAI「tiktoken」：https://github.com/openai/tiktoken</li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編：https://www.soumu.go.jp/main_content/001064279.pdf（掲載ページ：https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html）</li>
            <li>総務省「令和6年版 情報通信白書」生成AIの急速な進化と普及：https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd131210.html</li>
            <li>総務省「令和6年版 情報通信白書」生成AIが抱える課題：https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd141100.html</li>
            <li>総務省「令和6年版 情報通信白書」主要なLLMの概要：https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd141110.html</li>
            <li>e-Gov法令検索「人工知能関連技術の研究開発及び活用の推進に関する法律」：https://laws.e-gov.go.jp/law/507AC0000000053</li>
            <li>内閣府「人工知能関連技術の研究開発及び活用の推進に関する法律（AI法）」：https://www8.cao.go.jp/cstp/ai/ai_act/ai_act.html</li>
            <li>内閣府「人工知能基本計画」：https://www8.cao.go.jp/cstp/ai/ai_plan/ai_plan.html</li>
            <li>内閣府「人工知能関連技術の研究開発及び活用の適正性確保に関する指針」：https://www8.cao.go.jp/cstp/ai/ai_guideline/ai_guideline.html</li>
            <li>Anthropic「Models overview」（Claude Platform Docs）：https://platform.claude.com/docs/en/models/overview</li>
            <li>OpenAI「Models」（OpenAI API Docs）：https://developers.openai.com/api/docs/models</li>
            <li>Google「Models - Gemini API」（Google AI Studio）：https://aistudio.google.com/docs/models</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "生成AIエンジニアの転職ガイド", href: "/skill/generative-ai/" },
              { name: "生成AI時代に生き残るエンジニアのスキル", href: "/knowledge/generative-ai-era/" },
              { name: "AI駆動開発とは", href: "/knowledge/ai-driven-development/" },
              { name: "AI・機械学習エンジニア転職の進め方", href: "/skill/ai-ml/" },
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
