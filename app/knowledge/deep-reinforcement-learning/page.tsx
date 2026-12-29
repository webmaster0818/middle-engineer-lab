import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "深層強化学習とは？強化学習との違いとDQNの仕組みを、Pythonでの実測結果つきで解説【2026年】";
const DESCRIPTION =
  "深層強化学習は、試行錯誤で行動を学ぶ強化学習に、ディープラーニングを組み合わせた手法です。強化学習との違い、DQNの仕組み、代表的なアルゴリズムを整理し、棒を立て続ける課題で学習の安定性を比べた実測結果を掲載します。";
const URL = "/knowledge/deep-reinforcement-learning/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "rl", label: "強化学習の基本：5つの用語" },
  { id: "qlearning", label: "表を使う強化学習（Q学習）の実行例" },
  { id: "difference", label: "強化学習と深層強化学習の違い" },
  { id: "dqn", label: "DQN（Deep Q-Network）の仕組み" },
  { id: "benchmark", label: "棒を立て続ける課題での実測結果" },
  { id: "algorithms", label: "代表的なアルゴリズム" },
  { id: "usecase", label: "活用分野と実務での注意点" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "深層強化学習とディープラーニングの違いは何ですか？",
    a: "ディープラーニングは、多層のニューラルネットワークを使う技術の総称です。深層強化学習は、その技術を、試行錯誤で行動を学ぶ強化学習に使う手法です。",
  },
  {
    q: "深層強化学習にはGPUが必要ですか？",
    a: "課題の規模によります。本記事の実測はGPUを使わず、5万歩の学習が1回10秒前後で終わりました。画像を入力とする課題や大きなモデルでは、GPUの利用が一般的です。",
  },
  {
    q: "DQNとPPOはどちらから学ぶとよいですか？",
    a: "Q学習の表をネットワークに置き換えるDQNは、基本の仕組みから順に理解しやすい手法です。連続した値の行動を扱う課題では、DQNをそのまま使えないため、PPOなどが候補になります。",
  },
  {
    q: "強化学習のデータは、事前に用意する必要がありますか？",
    a: "一般的な強化学習では、エージェントが環境の中で行動してデータを集めます。そのため、正解データの代わりに、試行錯誤ができる環境と報酬の設計が必要です。",
  },
  {
    q: "学習にはどのような知識が必要ですか？",
    a: "Pythonの基礎、確率と微分の基礎、ニューラルネットワークの仕組みが土台になります。ニューラルネットワークは、多層パーセプトロンとCNNの記事で解説しています。",
  },
];

export default function DeepReinforcementLearningPage() {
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
          { name: "深層強化学習とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">深層強化学習とは？強化学習との違いとDQNの仕組みを実測つきで解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】深層強化学習とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>深層強化学習とは、試行錯誤を通じて報酬が多くなる行動を学ぶ「強化学習」に、ディープラーニングを組み合わせた手法です。画像のような複雑な状態からも、取るべき行動を学習できます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・従来の強化学習は、状態と行動の価値を表に記録します。深層強化学習は、表の代わりにニューラルネットワークで価値や行動を計算します</li>
              <li>・代表例のDQNは、2013年の論文でAtariのゲーム7種類に適用され、6種類で従来手法を、3種類で人間の熟練者を上回りました</li>
              <li>・学習は不安定になりやすく、当サイトの実測では、安定化の工夫の1つ（ターゲットネットワーク）を外すと学習が進まなくなりました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実測は、2026年12月30日に当サイトがApple M4のMac（Python 3.9.6、PyTorch 2.8.0）で行いました。小規模な課題での結果です。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "DQN（2013年）・PPO（2017年）・DeepSeek-R1（2025年）の論文",
            "Gymnasium・Stable-Baselines3・OpenAI Spinning Upの公式ドキュメント",
            "CartPoleとQ学習の実測は、当サイトが作成したプログラムで行いました。",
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

        <section id="rl" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">強化学習の基本：5つの用語</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            強化学習には、正解のデータがありません。行動の結果として得られる報酬を手がかりに、行動の決め方を改善します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">迷路の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">エージェント</td><td className="border border-slate-200 px-3 py-2">行動を選んで学習する主体</td><td className="border border-slate-200 px-3 py-2">迷路を進むプログラム</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">環境</td><td className="border border-slate-200 px-3 py-2">エージェントが働きかける対象</td><td className="border border-slate-200 px-3 py-2">迷路</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">状態</td><td className="border border-slate-200 px-3 py-2">ある時点の状況</td><td className="border border-slate-200 px-3 py-2">現在いるマス</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">行動</td><td className="border border-slate-200 px-3 py-2">エージェントが選ぶ動作</td><td className="border border-slate-200 px-3 py-2">上下左右への移動</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">報酬</td><td className="border border-slate-200 px-3 py-2">行動の結果に与えられる数値</td><td className="border border-slate-200 px-3 py-2">ゴールで＋1、穴に落ちると−1</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            目標は、目先の報酬ではなく、将来まで含めた報酬の合計を大きくすることです。行動の決め方を「方策（ポリシー）」と呼びます。教師あり学習や教師なし学習との関係は、<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類</Link>で整理しています。
          </p>
        </section>

        <section id="qlearning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">表を使う強化学習（Q学習）の実行例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            深層強化学習を理解する前提として、Q学習を4×4のマスで動かします。Q学習では「この状態でこの行動を取ると、将来どのくらいの報酬が得られるか」をQ値として表に記録し、行動のたびに更新します。標準ライブラリだけで動きます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import random
random.seed(0)
# 4×4のマス。左上(0,0)から右下(3,3)のゴールへ。(1,1)と(2,3)は穴
N, HOLES, GOAL = 4, {(1, 1), (2, 3)}, (3, 3)
MOVES = {"↑": (-1, 0), "↓": (1, 0), "←": (0, -1), "→": (0, 1)}
Q = {((r, c), a): 0.0 for r in range(N) for c in range(N) for a in MOVES}

def step(s, a):
    r = min(max(s[0] + MOVES[a][0], 0), N - 1)
    c = min(max(s[1] + MOVES[a][1], 0), N - 1)
    if (r, c) in HOLES: return (r, c), -1.0, True
    if (r, c) == GOAL: return (r, c), 1.0, True
    return (r, c), -0.01, False

def best(s): return max(MOVES, key=lambda a: Q[s, a])

alpha, gamma, eps = 0.1, 0.9, 0.2
goals = 0
for ep in range(1, 1001):
    s, done = (0, 0), False
    while not done:
        a = random.choice(list(MOVES)) if random.random() < eps else best(s)
        s2, r, done = step(s, a)
        target = r if done else r + gamma * Q[s2, best(s2)]
        Q[s, a] += alpha * (target - Q[s, a])   # Q学習の更新式
        s = s2
    goals += s == GOAL
    if ep in (100, 500, 1000): print(f"{ep}回目まで: ゴール {goals}回")

for r in range(N):
    print(" ".join("穴" if (r, c) in HOLES else "G " if (r, c) == GOAL else best((r, c)) + " " for c in range(N)))`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`100回目まで: ゴール 72回
500回目まで: ゴール 403回
1000回目まで: ゴール 817回
→  →  ↓  ← 
↑  穴 ↓  ← 
→  →  ↓  穴
→  →  →  G`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            最初の100回でゴールに着いたのは72回、1,000回までの合計は817回でした。矢印は学習後に選ばれる行動です。左上から矢印をたどると、2つの穴を避けてゴールに着きます。学習中は20％の確率で無作為に行動するため、経路を学んだ後も穴に落ちることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この例の状態は16種類、行動は4種類なので、表は64マスで足ります。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">強化学習と深層強化学習の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            状態の種類が増えると、表では対応できなくなります。縦84×横84画素の画像で、各画素が256段階の場合、状態の組み合わせは256の7,056乗です。すべてを表に記録することはできません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">表を使う強化学習</th><th className="border border-slate-200 px-3 py-2 text-left">深層強化学習</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">価値や方策の表し方</td><td className="border border-slate-200 px-3 py-2">状態と行動の組み合わせごとに数値を記録</td><td className="border border-slate-200 px-3 py-2">ニューラルネットワークで計算</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">向く状態</td><td className="border border-slate-200 px-3 py-2">種類が少なく、区切りがはっきりしている</td><td className="border border-slate-200 px-3 py-2">画像や連続した数値</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">経験のない状態</td><td className="border border-slate-200 px-3 py-2">値がないため判断できない</td><td className="border border-slate-200 px-3 py-2">似た状態から推測できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学習の安定性</td><td className="border border-slate-200 px-3 py-2">比較的安定しやすい</td><td className="border border-slate-200 px-3 py-2">不安定になりやすく、工夫が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">必要な計算量</td><td className="border border-slate-200 px-3 py-2">少ない</td><td className="border border-slate-200 px-3 py-2">多い</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが整理しました。</p>
        </section>

        <section id="dqn" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">DQN（Deep Q-Network）の仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DQNは、Q学習の表をニューラルネットワークに置き換えた手法です。2013年の論文は、画面の画素をそのまま入力とし、強化学習で行動を直接学ぶことに成功した最初の深層学習モデルとして発表しました。学習を安定させるため、次の工夫が使われます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>経験再生（リプレイバッファ）</strong>：過去の経験をためておき、無作為に取り出して学習します。連続した似た経験だけに学習が偏ることを防ぎます</li>
            <li><strong>ターゲットネットワーク</strong>：目標の値を計算するネットワークを別に用意し、一定の間隔でだけ更新します。学習のたびに目標が動くことを防ぎます</li>
            <li><strong>勾配のクリッピング</strong>：1回の更新が大きくなりすぎないよう、上限を設けます</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">参考：<a href="https://stable-baselines3.readthedocs.io/en/master/modules/dqn.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Stable-Baselines3のDQNの説明</a>。</p>
        </section>

        <section id="benchmark" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">棒を立て続ける課題での実測結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            台車を左右に動かして棒を立て続ける「CartPole」で、手法ごとの差を確かめました。Gymnasiumが公開しているCartPole-v1と同じ終了条件（棒の傾き12度超、台車の位置2.4超、または500歩）の環境を、当サイトで実装しています。状態は4つの連続した数値、行動は左右の2種類で、最高は500歩です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-right">乱数の種1</th><th className="border border-slate-200 px-3 py-2 text-right">乱数の種2</th><th className="border border-slate-200 px-3 py-2 text-right">乱数の種3</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">無作為に行動</td><td className="border border-slate-200 px-3 py-2 text-right">22.7歩</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Q学習（状態を区切って表に記録）</td><td className="border border-slate-200 px-3 py-2 text-right">81.2歩</td><td className="border border-slate-200 px-3 py-2 text-right">134.5歩</td><td className="border border-slate-200 px-3 py-2 text-right">66.7歩</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">DQN（2つの工夫あり）</td><td className="border border-slate-200 px-3 py-2 text-right">300.3歩</td><td className="border border-slate-200 px-3 py-2 text-right">166.1歩</td><td className="border border-slate-200 px-3 py-2 text-right">186.2歩</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">DQN（経験再生なし）</td><td className="border border-slate-200 px-3 py-2 text-right">33.1歩</td><td className="border border-slate-200 px-3 py-2 text-right">187.1歩</td><td className="border border-slate-200 px-3 py-2 text-right">197.2歩</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">DQN（ターゲットネットワークなし）</td><td className="border border-slate-200 px-3 py-2 text-right">9.5歩</td><td className="border border-slate-200 px-3 py-2 text-right">9.4歩</td><td className="border border-slate-200 px-3 py-2 text-right">9.5歩</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">DQN（両方なし）</td><td className="border border-slate-200 px-3 py-2 text-right">9.5歩</td><td className="border border-slate-200 px-3 py-2 text-right">9.4歩</td><td className="border border-slate-200 px-3 py-2 text-right">9.2歩</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。5万歩の学習後、50回の試行で棒を立てていられた歩数の平均です（無作為のみ100回の平均）。DQNは隠れ層128個×2層、パラメータ17,410個で、勾配のクリッピングはすべてのDQNに使っています。「経験再生なし」は、直近の64件だけで学習する設定です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ターゲットネットワークを外すと、無作為に動く場合よりも短い歩数で終わりました。原因を確かめるために計算途中のQ値を出力したところ、3万歩の時点で約780万〜980万に達していました。この課題のQ値は、1歩ごとの報酬が1、割引率が0.99のため、理論上100を超えません。予測の値を次の目標に使うことで誤差が増幅し、適切な行動を選べなくなったと考えられます。左右どちらか一方だけを選び続けた場合の歩数も、左が9.4〜9.5歩、右が9.2〜9.3歩で、ほぼ同じ値でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            工夫をすべて使ったDQNも、安定していたわけではありません。種1の途中経過は、1万歩ごとに281→196→461→344→300歩と上下しました。最後の結果だけで手法を評価せず、複数の乱数の種と途中経過を確認し、成績のよい時点のモデルを保存しておくことが重要です。この実測は設定の調整を行っていないため、調整によって結果は変わります。
          </p>
        </section>

        <section id="algorithms" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代表的なアルゴリズム</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">考え方</th><th className="border border-slate-200 px-3 py-2 text-left">代表例</th><th className="border border-slate-200 px-3 py-2 text-left">特徴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">価値を学ぶ手法</td><td className="border border-slate-200 px-3 py-2">行動の価値を予測し、高い行動を選ぶ</td><td className="border border-slate-200 px-3 py-2">DQN</td><td className="border border-slate-200 px-3 py-2">過去の経験を再利用できる一方、学習が不安定になりやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">方策を学ぶ手法</td><td className="border border-slate-200 px-3 py-2">行動の決め方を直接改善する</td><td className="border border-slate-200 px-3 py-2">PPO、A2C</td><td className="border border-slate-200 px-3 py-2">安定しやすい一方、多くの試行が必要になりやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">両方を組み合わせる手法</td><td className="border border-slate-200 px-3 py-2">価値と方策を同時に学ぶ</td><td className="border border-slate-200 px-3 py-2">DDPG、SAC</td><td className="border border-slate-200 px-3 py-2">ロボットの制御など、連続した値の行動に対応できる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://spinningup.openai.com/en/latest/spinningup/rl_intro2.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">OpenAI Spinning Up</a>の分類をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実装には、学習環境を提供するGymnasiumと、DQNやPPOなどを利用できるStable-Baselines3といったPythonのライブラリがあります。最初は既存のライブラリで動かし、その後に仕組みを実装すると理解しやすくなります。
          </p>
        </section>

        <section id="usecase" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">活用分野と実務での注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>ゲーム</strong>：DQNはAtariのゲームで評価されました。何度でもやり直せるため、研究の題材として多く使われています</li>
            <li><strong>ロボットの制御</strong>：PPOの論文では、シミュレーション上のロボットの歩行で評価されています</li>
            <li><strong>大規模言語モデル</strong>：DeepSeek-R1の論文は、強化学習によって、数学やプログラミングなど答えを検証できる課題の推論能力を引き出せると報告しています。言語モデルの仕組みは<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLMとは</Link>で解説しています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            実務で使う際は、次の点の検討が必要です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>試行錯誤を安全に行える環境があるか。実機や顧客への対応では、失敗の影響が大きいため、シミュレーターを用意する場合があります</li>
            <li>報酬が本来の目的と一致しているか。報酬の決め方によっては、意図しない行動で点数だけが高くなるおそれがあります</li>
            <li>ほかの手法で解決できないか。正解のデータがある課題では、教師あり学習の方が扱いやすい場合があります</li>
          </ul>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Mnih et al.「Playing Atari with Deep Reinforcement Learning」（2013年）：<a href="https://arxiv.org/abs/1312.5602" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1312.5602</a></li>
            <li>Schulman et al.「Proximal Policy Optimization Algorithms」（2017年）：<a href="https://arxiv.org/abs/1707.06347" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1707.06347</a></li>
            <li>DeepSeek-AI「DeepSeek-R1」（2025年）：<a href="https://arxiv.org/abs/2501.12948" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/2501.12948</a></li>
            <li>Gymnasium「Cart Pole」：<a href="https://gymnasium.farama.org/environments/classic_control/cart_pole/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://gymnasium.farama.org/environments/classic_control/cart_pole/</a></li>
            <li>Stable-Baselines3「RL Algorithms」：<a href="https://stable-baselines3.readthedocs.io/en/master/guide/algos.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://stable-baselines3.readthedocs.io/en/master/guide/algos.html</a></li>
            <li>Stable-Baselines3「DQN」：<a href="https://stable-baselines3.readthedocs.io/en/master/modules/dqn.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://stable-baselines3.readthedocs.io/en/master/modules/dqn.html</a></li>
            <li>OpenAI Spinning Up「Kinds of RL Algorithms」：<a href="https://spinningup.openai.com/en/latest/spinningup/rl_intro2.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://spinningup.openai.com/en/latest/spinningup/rl_intro2.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AIの種類", href: "/knowledge/ai-types/" },
              { name: "多層パーセプトロンとは", href: "/knowledge/multilayer-perceptron/" },
              { name: "CNNとは", href: "/knowledge/cnn/" },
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
