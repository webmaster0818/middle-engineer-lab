import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "RAGとは｜検索拡張生成の仕組み・ファインチューニングとの違い・主要クラウドの説明【2026年】";
const DESCRIPTION =
  "RAG（検索拡張生成）とは、外部の文書を検索して生成AIの回答に使う手法です。原論文の定義、チャンク分割・埋め込み・ベクトル検索・リランクの仕組み、ファインチューニングとの違い、主要クラウドの説明、AI事業者ガイドラインの注意点と、当サイトで実行したサンプルを掲載します。";
const URL = "/knowledge/rag/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "RAGの定義（原論文 Lewis et al. 2020）" },
  { id: "mechanism", label: "RAGの仕組み（チャンク分割・埋め込み・ベクトル検索・リランク）" },
  { id: "finetuning", label: "ファインチューニングとの違い" },
  { id: "cloud", label: "主要クラウドの公式ドキュメントでの説明（当サイト集計）" },
  { id: "sample", label: "Python標準ライブラリだけで書いた検索→プロンプト組み立てのサンプル" },
  { id: "caution", label: "RAGを導入する際の注意点（AI事業者ガイドライン・OWASP）" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2 align-top";

const paperRows = [
  { item: "論文名", value: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" },
  { item: "著者・発表", value: "Patrick Lewis ほか11名（計12名）。arXiv初版は2020年5月22日、NeurIPS 2020採択" },
  { item: "生成側（パラメトリックメモリ）", value: "事前学習済みのseq2seqモデル BART-large（パラメータ数4億）" },
  { item: "検索側（非パラメトリックメモリ）", value: "Wikipedia（2018年12月のダンプ）の密ベクトルインデックス。検索器はDPR（Dense Passage Retriever）" },
  { item: "チャンク分割", value: "各記事を重ならない100語ごとに分割し、合計2,100万件の文書としてインデックス化" },
  { item: "検索方式", value: "最大内積探索（MIPS）。FAISSのHNSW近似を使用。学習時は上位k件（k＝5または10）を取得" },
  { item: "2つの方式", value: "RAG-Sequence（出力全体で同じ文書を使う）とRAG-Token（トークンごとに別の文書を使える）" },
  { item: "主な結果", value: "オープンドメインQAの3タスク（Natural Questions・WebQuestions・CuratedTrec）で当時の最高性能" },
];

const compareRows = [
  {
    item: "知識の持たせ方",
    rag: "質問のたびに外部のデータベースから関連データを検索し、質問に付け加えてモデルに渡す",
    ft: "学習済みモデルに新しいデータを追加で学習させ、モデルのパラメータを調整する",
  },
  {
    item: "知識の更新",
    rag: "参照するデータソースを追加・差し替えればよく、モデルの再トレーニングは不要",
    ft: "知識を変えるには追加の学習が必要",
  },
  {
    item: "コスト面の説明",
    rag: "再トレーニングを行わずにデータソースを追加できるため、コストの低減が期待される（AI事業者ガイドライン）",
    ft: "膨大なリソースと時間を使って追加学習する（IPA中核人材育成プログラム修了生の文書）",
  },
  {
    item: "根拠の示し方",
    rag: "参照元を出力に明示でき、出力過程・根拠の透明性向上が期待される",
    ft: "モデル内部に知識が取り込まれるため、回答ごとの参照元は示しにくい（当サイトの整理）",
  },
  {
    item: "主な注意点",
    rag: "回答精度が上がるのは格納したデータについてのみ。検索の分だけ回答までに時間がかかる",
    ft: "学習内容を特化させた分、汎用性が低下する可能性がある",
  },
];

const cloudRows = [
  {
    vendor: "AWS",
    service: "Amazon Bedrock Knowledge Bases",
    def: "RAGを「データソースの情報を使って、生成される応答の関連性と正確性を高める手法」と説明",
    chunk: "既定はおよそ300トークン（文の区切りを保つ）。固定長・階層・セマンティック・分割なしを選択可",
    search: "埋め込みをベクトルインデックスに格納し、質問のベクトルと比較。リランキングモデルを利用可。ベクトルストアにOpenSearch Serverless・Aurora・Neptuneなど",
  },
  {
    vendor: "Microsoft",
    service: "Foundry IQ（Azure AI Search）",
    def: "RAGを「独自のコンテンツに応答をグラウンディングすることでLLMの能力を拡張するパターン」と説明",
    chunk: "組み込みまたはスキルによる自動チャンク分割。50以上の言語アナライザー",
    search: "キーワード検索とベクトル検索を組み合わせるハイブリッドクエリ、セマンティックランキング（キーワードではなく意味にもとづいて結果を再スコアリングし、関連度の高い上位50件を特定）",
  },
  {
    vendor: "Google Cloud",
    service: "RAG Engine（Gemini Enterprise Agent Platform）",
    def: "LLMが組織の非公開データを理解しないという課題に対し、コンテキストを補ってハルシネーションを減らすと説明",
    chunk: "データ変換の工程でチャンクに分割。取り込み→変換→埋め込み→インデックス（コーパス）→検索→生成の順で説明",
    search: "ベクトルデータベースにRagManagedDb・Vector Search・Weaviate・Pineconeなどを選択可。リランキングの説明ページあり。東京（asia-northeast1）はプレビュー",
  },
];

const sampleCode = String.raw`"""検索→プロンプト組み立ての最小サンプル（Python標準ライブラリのみ・外部APIは呼ばない）"""
import math
import re
from collections import Counter

DOCS = {
    "aws-kb": "Amazon Bedrock Knowledge Basesは、文書をチャンクに分割して埋め込みに変換し、ベクトルインデックスに書き込みます。既定のチャンク分割はおよそ300トークンです。",
    "ipa-ft": "ファインチューニングは、学習済みモデルに新たなデータを追加で学習させる技術です。学習内容を特化させた分、汎用性が低下する可能性があります。",
    "ipa-rag": "RAGは、質問に関連するデータを外部のデータベースから検索し、元の質問に追加情報として付与したうえでLLMに回答を生成させる技術です。",
    "ai-gl": "AI事業者ガイドラインは、RAGではモデルの再トレーニングを行わずに参照するデータソースを追加できるため、コストの低減が期待されると説明しています。",
    "azure": "Azure AI Searchでは、キーワード検索とベクトル検索を組み合わせたハイブリッド検索と、意味にもとづいて結果を並べ替えるセマンティックランキングを使えます。",
}


def chunk(text, size=40, overlap=10):
    """文字数で固定長に分割（重なりあり）"""
    step = size - overlap
    return [text[i:i + size] for i in range(0, max(len(text) - overlap, 1), step)]


def bigrams(text):
    """日本語向けに文字2-gramで特徴量を作る（形態素解析器を使わないための簡略化）"""
    t = re.sub(r"\s+", "", text)
    return [t[i:i + 2] for i in range(len(t) - 1)]


# 1. インデックス作成（チャンク分割→ベクトル化）
chunks = [(doc_id, c) for doc_id, text in DOCS.items() for c in chunk(text)]
df = Counter(g for _, c in chunks for g in set(bigrams(c)))
N = len(chunks)


def vectorize(text):
    tf = Counter(bigrams(text))
    return {g: n * math.log((N + 1) / (df.get(g, 0) + 1)) for g, n in tf.items()}


def cosine(a, b):
    dot = sum(v * b.get(k, 0.0) for k, v in a.items())
    na = math.sqrt(sum(v * v for v in a.values()))
    nb = math.sqrt(sum(v * v for v in b.values()))
    return dot / (na * nb) if na and nb else 0.0


index = [(doc_id, c, vectorize(c)) for doc_id, c in chunks]

# 2. 検索（質問をベクトル化→類似度で上位k件）
query = "RAGとファインチューニングの違いは何ですか"
qv = vectorize(query)
ranked = sorted(((cosine(qv, v), d, c) for d, c, v in index), reverse=True)
top_k = ranked[:3]

print(f"文書数: {len(DOCS)} / チャンク数: {N} / 語彙(2-gram)数: {len(df)}")
print(f"質問: {query}")
for rank, (score, d, c) in enumerate(top_k, 1):
    print(f"{rank}. score={score:.3f} [{d}] {c}")

# 3. プロンプト組み立て（ここで生成モデルに渡す想定。サンプルでは表示のみ）
context = "\n".join(f"[{d}] {c}" for _, d, c in top_k)
prompt = (
    "次の参考情報だけを根拠に、日本語で回答してください。"
    "参考情報に答えがない場合は「分かりません」と答えてください。\n"
    f"### 参考情報\n{context}\n### 質問\n{query}"
)
print("----- 組み立てたプロンプト -----")
print(prompt)`;

const sampleOutput = `文書数: 5 / チャンク数: 13 / 語彙(2-gram)数: 304
質問: RAGとファインチューニングの違いは何ですか
1. score=0.278 [ipa-ft] ファインチューニングは、学習済みモデルに新たなデータを追加で学習させる技術です。
2. score=0.123 [ai-gl] AI事業者ガイドラインは、RAGではモデルの再トレーニングを行わずに参照するデー
3. score=0.045 [ipa-rag] RAGは、質問に関連するデータを外部のデータベースから検索し、元の質問に追加情報
----- 組み立てたプロンプト -----
次の参考情報だけを根拠に、日本語で回答してください。参考情報に答えがない場合は「分かりません」と答えてください。
### 参考情報
[ipa-ft] ファインチューニングは、学習済みモデルに新たなデータを追加で学習させる技術です。
[ai-gl] AI事業者ガイドラインは、RAGではモデルの再トレーニングを行わずに参照するデー
[ipa-rag] RAGは、質問に関連するデータを外部のデータベースから検索し、元の質問に追加情報
### 質問
RAGとファインチューニングの違いは何ですか`;

const faqs = [
  {
    q: "RAGとは簡単に言うと何ですか？",
    a: "生成AI（大規模言語モデル）が回答を作る前に、社内文書やデータベースなど外部の情報源から質問に関連する文章を検索し、その内容を質問に付け加えてから回答を生成させる手法です。日本語では「検索拡張生成」と訳されます。原論文（Lewis et al. 2020）では、事前学習済みのモデル（パラメトリックメモリ）と検索で参照する文書インデックス（非パラメトリックメモリ）を組み合わせた生成モデルとして提案されました。",
  },
  {
    q: "RAGを使えばハルシネーション（誤った回答）はなくなりますか？",
    a: "なくなるとは言えません。AI事業者ガイドラインはRAGによるハルシネーションの「抑制」が期待されると表現しています。IPA中核人材育成プログラム修了生による文書も、RAGを使っても回答を生成する仕組みは変わらないため誤った回答を出力する可能性があること、精度が上がるのはデータベースに格納した情報についてのみであることを指摘しています。",
  },
  {
    q: "RAGとファインチューニングはどちらを選べばよいですか？",
    a: "目的によって異なります。AI事業者ガイドラインやAmazon Bedrockのドキュメントでは、モデルを再トレーニングせずに参照データを追加できる点がRAGの利点として説明されています。社内規程や製品マニュアルのように更新される知識を回答に反映したい場合は、この点が判断材料になります。一方、AWSのドキュメントは、ファインチューニングを特定のタスクでの性能を高めるためにモデルのパラメータを調整する方法として説明しています。両者は併用することもできるため、本記事の比較表を参考に、要件ごとにご判断ください。",
  },
  {
    q: "RAGを作るにはベクトルデータベースが必須ですか？",
    a: "必須ではありません。本記事のサンプルはPython標準ライブラリだけで文字2-gramの類似度検索を行っており、ベクトルデータベースは使っていません。Azure AI Searchのドキュメントでもキーワード検索とベクトル検索を組み合わせるハイブリッドクエリが推奨されています。ただし、文書量が多い本番環境では、各クラウドのマネージドサービスやベクトルデータベースを使うのが一般的です。",
  },
  {
    q: "チャンクの大きさはどのくらいにすればよいですか？",
    a: "決まった正解はありません。原論文はWikipediaを100語ごとに分割し、Amazon Bedrock Knowledge Basesの既定のチャンク分割はおよそ300トークンです（いずれも2026年12月6日確認）。文書の種類や質問の傾向によって適切な大きさは変わるため、実際の質問で検索結果を確かめながら調整することをおすすめします。",
  },
];

export default function RagPage() {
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
          { name: "RAGとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          RAGとは｜検索拡張生成の仕組み・ファインチューニングとの違い・主要クラウドの説明
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】RAGとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>RAG（Retrieval-Augmented Generation：検索拡張生成）とは、生成AIが回答を作る前に外部の文書やデータベースを検索し、見つかった情報を質問に付け加えてから回答を生成させる手法です。2020年にLewisらの論文で提案されました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・基本の流れは「文書をチャンクに分割→埋め込み（ベクトル）に変換して索引化→質問に近いチャンクを検索→質問と一緒にモデルへ渡す」です</li>
              <li>・ファインチューニングと異なり、モデルを再トレーニングせずに参照データを追加・更新できる点が特徴とされています（AI事業者ガイドライン第1.2版）</li>
              <li>・ハルシネーションを「なくす」技術ではなく「抑制」が期待される技術です。回答の質は検索対象のデータの質に左右されます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、RAGの原論文、総務省・経済産業省の「AI事業者ガイドライン（第1.2版）」、AWS・Microsoft・Google Cloudの公式ドキュメントをもとに、RAGの定義と仕組み、ファインチューニングとの違いをご説明します。あわせて、Python標準ライブラリだけで書いた「検索→プロンプト組み立て」のサンプルを当サイトで実行し、コードと出力を掲載します。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "Lewis et al. (2020) arXiv:2005.11401",
            "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」",
            "AWS・Microsoft・Google Cloud公式ドキュメント",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">RAGの定義（原論文 Lewis et al. 2020）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            RAGという名称は、Patrick Lewisらの論文「Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks」（arXiv:2005.11401、NeurIPS 2020採択）で提案されました。論文は、大規模な事前学習済み言語モデルはパラメータの中に事実知識を蓄えているものの、知識を正確に取り出して扱う能力には限界があり、判断の根拠を示すことや知識の更新も未解決の課題だと指摘しています。そのうえでRAGを「事前学習済みのパラメトリックメモリと非パラメトリックメモリを組み合わせて言語生成を行うモデル」と位置づけました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI事業者ガイドライン（第1.2版）別添も、この論文を引用してRAGを「事前学習されたパラメトリックメモリと非パラメトリックメモリ（すなわち検索ベースのメモリ）を組み合わせた言語生成モデル」と紹介し、企業では社内文書やデータベースを検索して生成AIの回答の精度を高める用途に使われていると説明しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>原論文の記載（当サイト要約）</th>
                </tr>
              </thead>
              <tbody>
                {paperRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Lewis et al. (2020) arXiv:2005.11401v4。要約は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            論文では、知識を差し替えられることも検証されています。2016年12月と2018年12月のWikipediaでそれぞれインデックスを作り、在任者が交代した82人の各国首脳について質問したところ、2016年のインデックスでは2016年の首脳を70％、2018年のインデックスでは2018年の首脳を68％正答しました。インデックスと年が食い違う組み合わせでは、2018年のインデックスで2016年の首脳を問うと12％、2016年のインデックスで2018年の首脳を問うと4％にとどまっています。論文はこれを、モデルを再学習せずにインデックスの交換（index hot-swapping）だけで知識を更新できる例として示しています。
          </p>
        </section>

        <section id="mechanism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">RAGの仕組み（チャンク分割・埋め込み・ベクトル検索・リランク）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            原論文のRAGは検索器と生成モデルを一緒にファインチューニングする方式でしたが、クラウド各社のドキュメントが説明する構成は、検索で得たチャンクを質問に付け加えて生成モデルに渡す形です。AWSとGoogle Cloudのドキュメントが説明する工程を、当サイトで次のように整理しました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-relaxed space-y-2 mb-4">
            <li><strong>取り込みとチャンク分割</strong>：文書をテキストに変換し、扱いやすい大きさの断片（チャンク）に分割します。元の文書との対応関係は保持します。</li>
            <li><strong>埋め込み（エンベディング）</strong>：埋め込みモデルが各チャンクを数値の並び（ベクトル）に変換します。Google Cloudのドキュメントは、意味が近いテキストほど高次元のベクトル空間で近くに位置すると説明しています。</li>
            <li><strong>インデックス化</strong>：ベクトルをベクトルインデックス（ベクトルデータベース）に書き込み、検索しやすい形にします。</li>
            <li><strong>検索</strong>：実行時に質問も同じ埋め込みモデルでベクトルに変換し、意味の近いチャンクを探します。Azure AI Searchのドキュメントは、キーワード検索とベクトル検索を組み合わせるハイブリッドクエリを推奨しています。</li>
            <li><strong>リランク（再順位付け）</strong>：検索で得た候補を、別のモデルで質問との関連度を評価し直して並べ替えます。AWSはリランキングモデル、Azureはセマンティックランキングとして提供しています。</li>
            <li><strong>生成</strong>：上位のチャンクを参考情報として質問に付け加え、生成モデルに渡して回答を作らせます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            AWSのドキュメントによると、ベクトルには浮動小数点（float32、1次元あたり32ビット）とバイナリ（1次元あたり1ビット）があり、バイナリは保存コストが低い一方で表現の精度は劣るとされています。チャンクの大きさやベクトルの形式は、精度とコストの釣り合いで選ぶ設計項目です。
          </p>
        </section>

        <section id="finetuning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ファインチューニングとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWSのドキュメントは、モデルのカスタマイズを「特定の用途での性能を高めるためにモデルに学習データを与えること」とし、教師ありファインチューニングではラベル付きの例を使ってモデルのパラメータを調整すると説明しています。RAGはモデルのパラメータを変えず、回答のたびに外部のデータを参照する点が異なります。公的資料とベンダー資料の記載を、当サイトで次の表に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>観点</th>
                  <th className={th}>RAG</th>
                  <th className={th}>ファインチューニング</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.rag}</td>
                    <td className={td}>{r.ft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：AI事業者ガイドライン（第1.2版）別添、IPA産業サイバーセキュリティセンター 中核人材育成プログラム7期生「テキスト生成AIの導入・運用ガイドライン」（2024年7月）、Amazon Bedrock User Guide、Lewis et al. (2020)。表の整理は当サイトによるものです。IPAの文書は、IPAおよび産業サイバーセキュリティセンターの意見を代表するものではなく、修了プロジェクトメンバーの見解にもとづくと明記されています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、両者は排他的なものではありません。原論文のRAG自体も、文書側のエンコーダーとインデックスは固定したまま、質問側のエンコーダーと生成モデル（BART）をファインチューニングする方式です。実務では、知識の追加・更新はRAGで行い、出力形式などの振る舞いの調整にファインチューニングを使うといった組み合わせも考えられます。
          </p>
        </section>

        <section id="cloud" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要クラウドの公式ドキュメントでの説明（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS・Microsoft・Google Cloudは、いずれもRAGを構築するマネージドサービスを提供しています。各社の公式ドキュメントを2026年12月6日に確認し、定義・チャンク分割・検索の説明を当サイトで並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>提供元・サービス</th>
                  <th className={th}>RAGの説明</th>
                  <th className={th}>チャンク分割</th>
                  <th className={th}>検索・リランク</th>
                </tr>
              </thead>
              <tbody>
                {cloudRows.map((r) => (
                  <tr key={r.vendor}>
                    <td className={td}><strong>{r.vendor}</strong><br />{r.service}</td>
                    <td className={td}>{r.def}</td>
                    <td className={td}>{r.chunk}</td>
                    <td className={td}>{r.search}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ※ 当サイト集計（2026年12月6日確認）。説明文は英語の原文を当サイトで要約・翻訳したものです。クラウドサービスは名称・機能・提供リージョンの変更が多いため、ご利用前に各社の公式ドキュメントにて最新情報をご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            3社とも「チャンク分割→埋め込み→ベクトル検索→生成」という基本の流れは共通しています。違いが出やすいのは、チャンク分割の選択肢、キーワード検索との併用、リランクの方式、対応するベクトルストアの種類です。
          </p>
        </section>

        <section id="sample" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Python標準ライブラリだけで書いた検索→プロンプト組み立てのサンプル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            RAGの「検索」と「プロンプト組み立て」の部分を確かめるため、当サイトで外部ライブラリと外部APIを使わない最小のサンプルを作成し、2026年12月6日にPython 3.9.6で実行しました。埋め込みモデルの代わりに文字2-gramのTF-IDFベクトルとコサイン類似度を使う簡略版で、生成モデルは呼び出さず、組み立てたプロンプトを表示するところまでを扱います。
          </p>
          <p className="text-sm font-bold text-slate-700 mb-2">コード（mini_rag.py）</p>
          <pre className="bg-slate-900 text-slate-100 text-xs leading-5 rounded-lg p-4 overflow-x-auto mb-4"><code>{sampleCode}</code></pre>
          <p className="text-sm font-bold text-slate-700 mb-2">実行結果（python3 mini_rag.py）</p>
          <pre className="bg-slate-50 border border-slate-200 text-slate-700 text-xs leading-5 rounded-lg p-4 overflow-x-auto mb-4"><code>{sampleOutput}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-3">実行結果から、次の点が読み取れます（当サイトの観察）。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
            <li>5件の文書が40文字・重なり10文字の固定長で13チャンクに分割され、質問に近い3チャンクが選ばれました。</li>
            <li>2位と3位のチャンクは文の途中で切れており、「データソースを追加できる」「LLMに回答を生成させる」といった肝心の部分がプロンプトに入っていません。Amazon Bedrock Knowledge Basesの既定のチャンク分割が文の区切りを保つ設計になっているのは、こうした欠落を避けるためと考えられます。</li>
            <li>文字2-gramは表記が一致する語に強い一方、言い換えには弱い方式です。実際のRAGでは、意味の近さを測れる埋め込みモデルやハイブリッド検索、リランクで補います。</li>
          </ul>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">RAGを導入する際の注意点（AI事業者ガイドライン・OWASP）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省・経済産業省の「AI事業者ガイドライン（第1.2版）」（令和8年3月31日公表）は、RAGについて期待される効果とあわせて、次の留意点を挙げています（当サイト要約）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2 mb-4">
            <li><strong>データの品質</strong>：RAGの精度は利用する情報に依存するため、信頼性・正確性の高いデータソースを使い、定期的に情報の品質を管理・監視する必要がある（別添4）</li>
            <li><strong>情報漏えい</strong>：RAGなどで外部のサービス・データと連携する場合、意図しない範囲に個人情報・機密情報が漏えいする危険性が高まるため、匿名化やアクセス制限によるプライバシー保護とセキュリティの確保が特に重要（別添3ほか）</li>
            <li><strong>データの改ざん</strong>：検索・参照するデータの不正な変更や操作を早期に検出するため、定期的なデータの管理・監査も検討する（別添4）</li>
            <li><strong>悪用のリスク</strong>：間接プロンプトインジェクションなどによりRAGが悪用されるリスクがある（別添1）</li>
            <li><strong>多様性の低下</strong>：RAGを使うと回答の収束が加速する可能性が高く、多様性・独創性が必要な業務には適切でない場合もある（本編・別添5）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            セキュリティの観点では、OWASPの「Top 10 for LLM Applications 2025」がRAGに関わるリスクを「LLM08:2025 Vector and Embedding Weaknesses」としてまとめています。権限のない利用者が埋め込みに含まれる機密情報を取得してしまう問題や、知識ベースへの不正なデータの混入（データポイズニング）が例として挙げられ、対策として、権限を考慮したベクトルストアのアクセス制御、知識ベースのデータ検証と出所の確認、検索操作のログ記録が示されています。同ページには、白地に白文字で指示を埋め込んだ履歴書をRAGによる書類選考システムに読み込ませる攻撃シナリオも掲載されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            IPA中核人材育成プログラム修了生の文書も、RAGで回答精度が向上するのはベクトルデータベースに格納した情報についてのみであり、利用者には回答できる情報の範囲を周知しておく必要があると指摘しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed">
            RAGの構築には、文書の前処理、検索（全文検索・ベクトル検索）、権限管理、評価といった、従来のWeb開発・検索基盤・データ基盤の経験と重なる要素が多く含まれます。本記事は技術の解説を目的としており、RAGに関わる職種の仕事内容や必要スキル、転職の進め方は<Link href="/skill/generative-ai/" className="text-blue-600 hover:underline">生成AIエンジニアの転職ガイド</Link>でご説明しています。検索基盤の経験を生かす場合は<Link href="/skill/elasticsearch/" className="text-blue-600 hover:underline">Elasticsearchエンジニアの転職ガイド</Link>、職種全体の整理は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>もあわせてご覧ください。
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
            <li>Lewis et al. "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"（arXiv:2005.11401v4）：https://arxiv.org/abs/2005.11401</li>
            <li>総務省「AI事業者ガイドライン」掲載ページ：https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html</li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編：https://www.soumu.go.jp/main_content/001064279.pdf</li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）」別添：https://www.soumu.go.jp/main_content/001064286.pdf</li>
            <li>AWS「Retrieve data and generate AI responses with Amazon Bedrock Knowledge Bases」：https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html</li>
            <li>AWS「How Amazon Bedrock knowledge bases work」：https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html</li>
            <li>AWS「How content chunking works for knowledge bases」：https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html</li>
            <li>AWS「Customize your model to improve its performance for your use case」：https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html</li>
            <li>Microsoft Learn「Retrieval-augmented generation (RAG) in Foundry IQ (Azure AI Search)」：https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview</li>
            <li>Google Cloud「RAG Engine on Gemini Enterprise Agent Platform overview」：https://cloud.google.com/vertex-ai/generative-ai/docs/rag-engine/rag-overview</li>
            <li>OWASP「LLM08:2025 Vector and Embedding Weaknesses」：https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/</li>
            <li>IPA 産業サイバーセキュリティセンター 中核人材育成プログラム7期生「テキスト生成AIの導入・運用ガイドライン」（2024年7月）：https://www.ipa.go.jp/jinzai/ics/core_human_resource/final_project/2024/generative-ai-guideline.html</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "生成AIエンジニアの転職ガイド", href: "/skill/generative-ai/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "AI駆動開発とは", href: "/knowledge/ai-driven-development/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "Elasticsearchエンジニアの転職ガイド", href: "/skill/elasticsearch/" },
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
