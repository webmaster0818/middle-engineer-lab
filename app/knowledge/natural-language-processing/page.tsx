import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "自然言語処理（NLP）とは？仕組みとできることを、日本語の文章をPythonで処理した結果で解説【2027年】";
const DESCRIPTION =
  "自然言語処理（NLP）とは何かを、できること、処理の流れ、日本語の難しさに分けて解説します。Pythonで文を単語に分けた結果、文の近さの計算、当サイトの記事タイトル638件を自動で分類した結果も掲載しています。";
const URL = "/knowledge/natural-language-processing/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "can", label: "自然言語処理でできること" },
  { id: "flow", label: "自然言語処理の仕組み：3つの段階" },
  { id: "split", label: "段階1：日本語を単語に分けた結果" },
  { id: "vector", label: "段階2：文の近さを数値にした結果" },
  { id: "classify", label: "段階3：記事タイトル638件を分類した結果" },
  { id: "genai", label: "生成AI・テキストマイニングとの違い" },
  { id: "career", label: "学び方とエンジニアの仕事" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "自然言語とは何ですか？",
    a: "日本語や英語のように、人が日常の意思疎通で使っている言葉です。Pythonなどのプログラミング言語と区別するときに使われます。",
  },
  {
    q: "自然言語処理とChatGPTの関係は何ですか？",
    a: "ChatGPTは、自然言語処理の技術の1つである大規模言語モデルを使ったサービスです。自然言語処理には、このほか翻訳、検索、分類なども含まれます。",
  },
  {
    q: "日本語の自然言語処理は難しいですか？",
    a: "英語と違って単語の間に空白がないため、文を区切る処理が必要です。当サイトの実行でも、「外国人参政権」が「外国・人参・政権」と区切られる例がありました。",
  },
  {
    q: "自然言語処理にはどのプログラミング言語が使われますか？",
    a: "ライブラリが豊富なPythonがよく使われます。形態素解析、機械学習、LLMの利用まで、同じ言語で試せます。",
  },
];

export default function NaturalLanguageProcessingPage() {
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
          { name: "自然言語処理とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">自然言語処理（NLP）とは？仕組みとできることを、日本語の文章をPythonで処理した結果で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】自然言語処理とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>自然言語処理（NLP）とは、日本語や英語など、人が日常で使う言葉をコンピューターで扱う技術です。翻訳、検索、文章の分類、要約、対話などに使われています。ChatGPTのような生成AIも、自然言語処理の技術の1つである大規模言語モデルを利用しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・基本の流れは「文を細かく分ける」「数値に変える」「目的の処理をする」の3段階です</li>
              <li>・日本語は単語の間に空白がないため、どこで区切るかが結果に影響します</li>
              <li>・すべてに生成AIが必要なわけではなく、文章の分類などは小さなモデルでも実用になる場合があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の結果は、当サイトがPython 3.9とscikit-learn 1.6.1で実行したものです。頻出語の集計や無料ツールは<Link href="/knowledge/text-mining/" className="text-blue-600 hover:underline">テキストマイニング</Link>、生成AIの中心となるモデルは<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM（大規模言語モデル）</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "Janome・SudachiPy・scikit-learnの公式資料",
            "arXivの原論文（Word2Vec・BERT・Transformer）の要旨",
            "総務省「令和7年版 情報通信白書」",
            "単語の分割・文の近さ・タイトルの分類は、当サイトが2027年1月1日に実行",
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

        <section id="can" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自然言語処理でできること</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">処理</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">使われる場面の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">分類</td><td className="border border-slate-200 px-3 py-2">文章を決められた種類に分ける</td><td className="border border-slate-200 px-3 py-2">問い合わせの振り分け、迷惑メールの判定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">検索</td><td className="border border-slate-200 px-3 py-2">質問や語句に近い文書を探す</td><td className="border border-slate-200 px-3 py-2">社内文書の検索、よくある質問の案内</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報の抽出</td><td className="border border-slate-200 px-3 py-2">人名・日付・金額などを取り出す</td><td className="border border-slate-200 px-3 py-2">契約書や請求書の確認</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">翻訳</td><td className="border border-slate-200 px-3 py-2">別の言語の文章に変える</td><td className="border border-slate-200 px-3 py-2">マニュアルや字幕の翻訳</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">要約</td><td className="border border-slate-200 px-3 py-2">長い文章を短くまとめる</td><td className="border border-slate-200 px-3 py-2">会議の記録の整理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対話・文章の生成</td><td className="border border-slate-200 px-3 py-2">指示や質問に合わせて文章を作る</td><td className="border border-slate-200 px-3 py-2">チャットボット、文章の下書き</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">代表的な処理を当サイトが整理しました。実際のサービスでは、複数の処理を組み合わせることがあります。</p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自然言語処理の仕組み：3つの段階</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>分ける</strong>：文を単語や、さらに短い単位に区切ります</li>
            <li><strong>数値に変える</strong>：単語の出現回数や、意味の近さを表す数値の並び（ベクトル）に置き換えます</li>
            <li><strong>目的の処理をする</strong>：数値をもとに、分類や検索、次に続く語の予測などを行います</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンピューターは、文章の意味を人と同じように受け取っているわけではありません。文章を数値に変え、その数値の関係を計算しています。以下では、各段階を実際の結果で確認します。
          </p>
        </section>

        <section id="split" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">段階1：日本語を単語に分けた結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本語の文を単語に分け、品詞などを調べる処理を「形態素解析」といいます。同じ文を、2つの無料のライブラリ（<a href="https://pypi.org/project/Janome/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Janome</a>と<a href="https://github.com/WorksApplications/SudachiPy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">SudachiPy</a>）で処理しました。SudachiPyは、短く区切る方式と長く区切る方式を選べます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">元の文</th><th className="border border-slate-200 px-3 py-2 text-left">Janome</th><th className="border border-slate-200 px-3 py-2 text-left">SudachiPy（短い単位）</th><th className="border border-slate-200 px-3 py-2 text-left">SudachiPy（長い単位）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">外国人参政権について議論する</td><td className="border border-slate-200 px-3 py-2">外国／人参／政権／について／議論／する</td><td className="border border-slate-200 px-3 py-2">外国／人／参政／権／に／つい／て／議論／する</td><td className="border border-slate-200 px-3 py-2">外国人参政権／に／つい／て／議論／する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">東京都に住む</td><td className="border border-slate-200 px-3 py-2">東京／都／に／住む</td><td className="border border-slate-200 px-3 py-2">東京／都／に／住む</td><td className="border border-slate-200 px-3 py-2">東京都／に／住む</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">エンジニアの転職活動を支援する</td><td className="border border-slate-200 px-3 py-2">エンジニア／の／転職／活動／を／支援／する</td><td className="border border-slate-200 px-3 py-2">エンジニア／の／転職／活動／を／支援／する</td><td className="border border-slate-200 px-3 py-2">エンジニア／の／転職活動／を／支援／する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Janome 0.5.0、SudachiPy 0.6.11（辞書はSudachiDict-core 20260723）の結果です。いずれも標準の設定で実行しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1つ目の文では、Janomeが「外国人・参政権」を「外国・人参・政権」と区切り、野菜の「人参」が現れました。このまま集計すると、文章にない話題が含まれているように見えます。専門用語が多い文章では、辞書への登録や、区切る単位の選択が必要です。
          </p>
        </section>

        <section id="vector" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">段階2：文の近さを数値にした結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            文を数値に変える基本的な方法に、<a href="https://scikit-learn.org/stable/modules/feature_extraction.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">TF-IDF</a>があります。その文書に多く現れ、ほかの文書には少ない単語を重く扱う方法です。4つの短い文をこの方法で数値に変え、「新しい仕事を探す」との近さ（0〜1）を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">比べた文</th><th className="border border-slate-200 px-3 py-2 text-right">近さ</th><th className="border border-slate-200 px-3 py-2 text-left">人が読んだ場合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">仕事を新しく探す</td><td className="border border-slate-200 px-3 py-2 text-right">1.00</td><td className="border border-slate-200 px-3 py-2">ほぼ同じ意味</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新しい靴を探す</td><td className="border border-slate-200 px-3 py-2 text-right">0.50</td><td className="border border-slate-200 px-3 py-2">話題が異なる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">求人を見つける</td><td className="border border-slate-200 px-3 py-2 text-right">0.00</td><td className="border border-slate-200 px-3 py-2">意味が近い</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            「求人を見つける」は意味が近いのに、共通する単語がないため0になりました。反対に、「新しい靴を探す」は話題が違っても、単語が重なるため0.5になっています。単語の一致だけに頼る方法の限界です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この弱点を補うため、大量の文章から<a href="https://arxiv.org/abs/1301.3781" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">単語の意味の近さを数値の並びとして学習する方法</a>（2013年）や、<a href="https://arxiv.org/abs/1810.04805" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">前後の文脈も使うBERT</a>（2018年）などが提案されました。現在の大規模言語モデルの多くは、2017年に発表された<a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Transformer</a>という構造をもとにしています。
          </p>
        </section>

        <section id="classify" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">段階3：記事タイトル638件を分類した結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの記事タイトルを、掲載している場所（企業・資格・スキル・転職ナレッジ）の4種類に自動で分類しました。データの5分の4で学習し、残りで正解率を確かめる作業を5回繰り返しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方法</th><th className="border border-slate-200 px-3 py-2 text-right">正解率</th><th className="border border-slate-200 px-3 py-2 text-right">4種類の正解率の平均</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">すべて「転職ナレッジ」と答える（比較の基準）</td><td className="border border-slate-200 px-3 py-2 text-right">69.7％</td><td className="border border-slate-200 px-3 py-2 text-right">25.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">空白と記号だけで区切る</td><td className="border border-slate-200 px-3 py-2 text-right">77.9％</td><td className="border border-slate-200 px-3 py-2 text-right">76.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Janomeで単語に分ける</td><td className="border border-slate-200 px-3 py-2 text-right">98.1％</td><td className="border border-slate-200 px-3 py-2 text-right">94.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1〜2文字ずつに区切る</td><td className="border border-slate-200 px-3 py-2 text-right">97.8％</td><td className="border border-slate-200 px-3 py-2 text-right">93.6％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2027年1月1日時点の企業96件・資格36件・スキル61件・転職ナレッジ445件が対象です。TF-IDFとロジスティック回帰を使い、乱数の種は0に固定しました。当サイトのタイトルは種類ごとに書き方が似ているため、一般の文章では正解率が下がる可能性があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            空白で区切る方法は、日本語ではうまく働きませんでした。一方、形態素解析を使わずに1〜2文字ずつ区切る方法でも、ほぼ同じ正解率です。計算は、Janomeを使う方法でも約2秒で終わりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            間違えたのは12件で、すべて「転職ナレッジ」と判定されました。件数の多い種類に判定が偏るため、全体の正解率だけでなく、種類ごとの正解率も確認する必要があります。
          </p>
        </section>

        <section id="genai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">生成AI・テキストマイニングとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">言葉</th><th className="border border-slate-200 px-3 py-2 text-left">指す範囲</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">自然言語処理</td><td className="border border-slate-200 px-3 py-2">人の言葉をコンピューターで扱う技術の全体</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">テキストマイニング</td><td className="border border-slate-200 px-3 py-2">大量の文章から、傾向や特徴を見つけること。自然言語処理を手段として使います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大規模言語モデル（LLM）</td><td className="border border-slate-200 px-3 py-2">大量の文章で学習し、文章の生成などを行うモデル。自然言語処理の技術の1つです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">生成AI</td><td className="border border-slate-200 px-3 py-2">文章・画像・音声などを作るAI。文章を作る部分に自然言語処理の技術が使われています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年版の情報通信白書は、<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd112110.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">大規模言語モデル</a>を、深層学習を応用した生成AIの技術の1つと説明しています。種類の決まった分類や、個人情報を外部に送れない業務では、手元で動く小さなモデルが適する場合もあります。正解率、費用、データの扱いを比べて選んでください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学び方とエンジニアの仕事</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>Pythonの基本と、文字列の扱いを学びます</li>
            <li>形態素解析のライブラリで、身近な文章を単語に分けてみます</li>
            <li>TF-IDFと簡単な分類を試し、間違えた例を確認します</li>
            <li>文脈を扱うモデルや、LLMのAPIの使い方に進みます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            実務では、モデルの開発だけでなく、データの整備、正解率の評価、誤りが起きたときの対応も仕事に含まれます。基礎から学ぶ場合は<Link href="/knowledge/machine-learning-basics/" className="text-blue-600 hover:underline">機械学習の入門</Link>、職種については<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニア</Link>の記事をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月1日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Janome（PyPI）：<a href="https://pypi.org/project/Janome/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pypi.org/project/Janome/</a></li>
            <li>SudachiPy（GitHub）：<a href="https://github.com/WorksApplications/SudachiPy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/WorksApplications/SudachiPy</a></li>
            <li>scikit-learn「Feature extraction」：<a href="https://scikit-learn.org/stable/modules/feature_extraction.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/feature_extraction.html</a></li>
            <li>Mikolovほか「Efficient Estimation of Word Representations in Vector Space」：<a href="https://arxiv.org/abs/1301.3781" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1301.3781</a></li>
            <li>Devlinほか「BERT」：<a href="https://arxiv.org/abs/1810.04805" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1810.04805</a></li>
            <li>Vaswaniほか「Attention Is All You Need」：<a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1706.03762</a></li>
            <li>総務省「令和7年版 情報通信白書」：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd112110.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd112110.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "テキストマイニングとは", href: "/knowledge/text-mining/" },
              { name: "LLMとは", href: "/knowledge/llm/" },
              { name: "機械学習の入門", href: "/knowledge/machine-learning-basics/" },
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
