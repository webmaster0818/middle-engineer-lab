import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "多層パーセプトロンとは？仕組みと単純パーセプトロンとの違いを、Pythonの実測結果つきで解説【2026年】";
const DESCRIPTION =
  "多層パーセプトロン（MLP）は、入力層と出力層の間に隠れ層を持つニューラルネットワークです。隠れ層と活性化関数の役割、学習の流れ、手書き数字1,797枚で8種類の構成を比べた実測結果、XOR問題を解くPythonコードを掲載します。";
const URL = "/knowledge/multilayer-perceptron/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "structure", label: "多層パーセプトロンの構造" },
  { id: "difference", label: "単純パーセプトロン・ディープラーニングとの違い" },
  { id: "activation", label: "活性化関数が必要な理由" },
  { id: "learning", label: "学習の流れ（誤差逆伝播法）" },
  { id: "xor", label: "XOR問題で確かめる隠れ層の効果" },
  { id: "benchmark", label: "手書き数字1,797枚での実測比較" },
  { id: "procon", label: "長所・短所と、使うときの注意点" },
  { id: "today", label: "生成AIでの使われ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "多層パーセプトロンとは簡単に言うと何ですか？",
    a: "入力と出力の間に隠れ層を挟んだニューラルネットワークです。隠れ層で値を非線形に変換するため、直線では分けられないデータも分類できます。",
  },
  {
    q: "パーセプトロンと多層パーセプトロンの違いは何ですか？",
    a: "隠れ層の有無です。隠れ層のない単純パーセプトロンは直線で分けられる問題しか解けず、XORを正しく分類できません。",
  },
  {
    q: "多層パーセプトロンとディープラーニングは同じですか？",
    a: "同じではありません。多層パーセプトロンは全結合の層だけで作るネットワークで、ディープラーニングは畳み込みなども含む、層の深いネットワークの学習全般を指します。隠れ層の多いMLPは、ディープラーニングの一種と考えられます。",
  },
  {
    q: "隠れ層の数やユニット数はどう決めますか？",
    a: "決まった正解はなく、検証用データの精度を比べて選びます。scikit-learnの公式ドキュメントは、少ない層・少ないユニット数から始めることを勧めています。",
  },
  {
    q: "CNNとの違いは何ですか？",
    a: "MLPは隣り合う層のユニットをすべてつなぎます。CNNは画像の近くの画素だけをまとめて見る畳み込み層を使うため、画像の位置関係を扱いやすく、同じ重みを使い回すことでパラメータも抑えられます。",
  },
];

export default function MultilayerPerceptronPage() {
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
          { name: "多層パーセプトロンとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">多層パーセプトロンとは？仕組みと単純パーセプトロンとの違いを実測つきで解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】多層パーセプトロンとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>多層パーセプトロン（MLP：Multi-layer Perceptron）とは、入力層と出力層の間に1つ以上の隠れ層を持つニューラルネットワークです。隠れ層で非線形の活性化関数を使うため、1本の直線では分けられないデータも分類できます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・隠れ層がない単純パーセプトロンは、XORのような問題を解けません。当サイトの実行でも、20回すべてで不正解が残りました</li>
              <li>・手書き数字の分類では、隠れ層64個のMLPの正解率が97.2％、隠れ層のないロジスティック回帰が96.9％でした（当サイト実測）</li>
              <li>・層を深くしても精度が上がるとは限らず、64個を3層重ねた場合も97.2％でした</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実測は、2026年12月29日に当サイトがApple M4のMacで行いました。小規模なデータでの結果であり、別のデータでも同じ順位になるとは限りません。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "scikit-learn 1.10.0 公式ドキュメント「1.17 Neural network models (supervised)」",
            "Dive into Deep Learning「Multilayer Perceptrons」",
            "Attention Is All You Need（arXiv:1706.03762）",
            "当サイトの実測（2026年12月29日）",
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

        <section id="structure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">多層パーセプトロンの構造</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learnの公式ドキュメントは、MLPを「データで学習することにより、入力から出力への関数を獲得する教師あり学習のアルゴリズム」と説明しています。構成要素は次の3つです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">層</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">手書き数字の例（8×8画素）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">入力層</td><td className="border border-slate-200 px-3 py-2">特徴量を受け取る</td><td className="border border-slate-200 px-3 py-2">画素の濃さ 64個</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">隠れ層</td><td className="border border-slate-200 px-3 py-2">前の層の値に重みを掛けて足し合わせ、活性化関数を通す</td><td className="border border-slate-200 px-3 py-2">64個のユニット（数は設計者が決める）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出力層</td><td className="border border-slate-200 px-3 py-2">最後の隠れ層の値を、予測結果に変換する</td><td className="border border-slate-200 px-3 py-2">0〜9の10個</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            隣り合う層のユニットはすべてつながっており、この構造を「全結合」と呼びます。上の例のパラメータ数は、重みが64×64＋64×10＝4,736個、バイアスが64＋10＝74個で、合計4,810個です。学習とは、この4,810個の値を調整する作業を指します。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">単純パーセプトロン・ディープラーニングとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">単純パーセプトロン</th><th className="border border-slate-200 px-3 py-2 text-left">多層パーセプトロン</th><th className="border border-slate-200 px-3 py-2 text-left">ディープラーニング</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">隠れ層</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">1層以上</td><td className="border border-slate-200 px-3 py-2">一般に多数</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">分けられる境界</td><td className="border border-slate-200 px-3 py-2">直線（平面）</td><td className="border border-slate-200 px-3 py-2">曲線を含む境界</td><td className="border border-slate-200 px-3 py-2">曲線を含む境界</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">層の種類</td><td className="border border-slate-200 px-3 py-2">全結合のみ</td><td className="border border-slate-200 px-3 py-2">全結合のみ</td><td className="border border-slate-200 px-3 py-2">畳み込みや注意機構なども使う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">向くデータ</td><td className="border border-slate-200 px-3 py-2">特徴が単純な表形式</td><td className="border border-slate-200 px-3 py-2">中小規模の表形式</td><td className="border border-slate-200 px-3 py-2">画像・音声・文章など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">公式ドキュメントと教科書をもとに当サイトが整理しました。隠れ層が何層からディープラーニングと呼ぶかについて、統一された基準はありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIの用語全体の関係は<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類</Link>で整理しています。
          </p>
        </section>

        <section id="activation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">活性化関数が必要な理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            活性化関数は、足し合わせた値を非線形に変換する関数です。これがないと、層をいくつ重ねても1つの線形変換と同じになることが、教科書「Dive into Deep Learning」で式を使って示されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの実測でも、活性化関数を使わない設定（identity）では、パラメータが同じ4,810個でも正解率は96.2％にとどまり、隠れ層のないロジスティック回帰の96.9％を下回りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">関数</th><th className="border border-slate-200 px-3 py-2 text-left">計算の内容</th><th className="border border-slate-200 px-3 py-2 text-left">主な使い方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ReLU</td><td className="border border-slate-200 px-3 py-2">0以下は0、正の値はそのまま</td><td className="border border-slate-200 px-3 py-2">隠れ層。scikit-learnのMLPClassifierの初期設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">tanh</td><td className="border border-slate-200 px-3 py-2">−1〜1の範囲に変換</td><td className="border border-slate-200 px-3 py-2">隠れ層</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">シグモイド（logistic）</td><td className="border border-slate-200 px-3 py-2">0〜1の範囲に変換</td><td className="border border-slate-200 px-3 py-2">2値分類の出力層</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソフトマックス</td><td className="border border-slate-200 px-3 py-2">合計が1になる確率に変換</td><td className="border border-slate-200 px-3 py-2">多クラス分類の出力層</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="learning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習の流れ（誤差逆伝播法）</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>重みを小さな乱数で初期化する</li>
            <li>入力を順に計算し、予測値を出す（順伝播）</li>
            <li>予測と正解のずれを損失関数で数値にする。分類では交差エントロピー、回帰では二乗誤差を使う</li>
            <li>ずれを出力層から入力側へ伝え、各重みの修正量を求める（誤差逆伝播）</li>
            <li>修正量に学習率を掛けて重みを更新し、損失が下がらなくなるまで繰り返す</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            重みの更新方法には、SGD・Adam・L-BFGSなどがあります。scikit-learnの公式ドキュメントは、小さなデータではL-BFGSの収束が速く、比較的大きなデータではAdamが安定するとしています。
          </p>
        </section>

        <section id="xor" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">XOR問題で確かめる隠れ層の効果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            XORは、2つの入力のうち片方だけが1のときに1を返す計算です。4つの点を1本の直線で正しく分けることはできないため、隠れ層の必要性を示す例として使われます。ライブラリを使わないコードで、隠れ層のユニット数を変えて学習させました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">隠れ層のユニット数</th><th className="border border-slate-200 px-3 py-2 text-right">4問すべて正解した回数（20回中）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">0個（単純なモデル）</td><td className="border border-slate-200 px-3 py-2 text-right">0回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1個</td><td className="border border-slate-200 px-3 py-2 text-right">0回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2個</td><td className="border border-slate-200 px-3 py-2 text-right">8回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3個</td><td className="border border-slate-200 px-3 py-2 text-right">15回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4個</td><td className="border border-slate-200 px-3 py-2 text-right">15回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8個</td><td className="border border-slate-200 px-3 py-2 text-right">19回</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測。重みの初期値を変えて20回ずつ学習しました（5,000周、学習率0.5、tanh）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            理論上は隠れ層2個でXORを解けますが、実際に正解したのは20回中8回でした。重みの初期値によっては、誤差が下がらない状態で学習が止まるためです。「表現できること」と「学習で到達できること」は別である点が、この結果から分かります。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import math, random
# 入力2 → 隠れ層（tanh）→ 出力1（シグモイド）の多層パーセプトロンを、標準ライブラリだけで学習
X, Y = [(0, 0), (0, 1), (1, 0), (1, 1)], [0, 1, 1, 0]      # XOR
sig = lambda z: 1 / (1 + math.exp(-z))
def train(hidden, seed, epochs=5000, lr=0.5):
    r = random.Random(seed)
    W = [[r.uniform(-1, 1) for _ in range(3)] for _ in range(hidden)]  # 重み2個＋バイアス
    V = [r.uniform(-1, 1) for _ in range(hidden + 1)]
    n = hidden or 2
    if not hidden:                                         # 隠れ層なし＝単純な線形モデル
        V = [r.uniform(-1, 1) for _ in range(3)]
    def forward(x):
        h = [math.tanh(w[0]*x[0] + w[1]*x[1] + w[2]) for w in W] if hidden else list(x)
        return h, sig(sum(v*a for v, a in zip(V, h)) + V[-1])
    for _ in range(epochs):
        for x, y in zip(X, Y):
            h, p = forward(x)
            d = p - y                                      # 出力層の誤差
            for j in range(n):
                if hidden:                                 # 誤差逆伝播：隠れ層の重みを更新
                    g = d * V[j] * (1 - h[j]**2)
                    W[j] = [w - lr*g*a for w, a in zip(W[j], (*x, 1))]
                V[j] -= lr * d * h[j]
            V[-1] -= lr * d
    return [forward(x)[1] for x in X]
for hidden in (0, 1, 2, 3, 4, 8):
    res = [train(hidden, s) for s in range(20)]
    ok = sum(all((p >= 0.5) == bool(y) for p, y in zip(o, Y)) for o in res)
    print(f"隠れ層のユニット {hidden}個: 20回中{ok}回で4問すべて正解  例 {[round(p, 2) for p in res[0]]}")`}</code></pre>
        </section>

        <section id="benchmark" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手書き数字1,797枚での実測比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learnに含まれる手書き数字のデータ（8×8画素・10クラス・1,797枚）を5つに分け、交代で検証用に使う方法（5分割交差検証）で正解率を測りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">モデル</th><th className="border border-slate-200 px-3 py-2 text-right">正解率（平均）</th><th className="border border-slate-200 px-3 py-2 text-right">最小〜最大</th><th className="border border-slate-200 px-3 py-2 text-right">パラメータ数</th><th className="border border-slate-200 px-3 py-2 text-right">学習時間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ロジスティック回帰（隠れ層なし）</td><td className="border border-slate-200 px-3 py-2 text-right">96.9％</td><td className="border border-slate-200 px-3 py-2 text-right">95.6〜98.3％</td><td className="border border-slate-200 px-3 py-2 text-right">650</td><td className="border border-slate-200 px-3 py-2 text-right">0.01秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MLP 4個</td><td className="border border-slate-200 px-3 py-2 text-right">88.2％</td><td className="border border-slate-200 px-3 py-2 text-right">86.4〜91.7％</td><td className="border border-slate-200 px-3 py-2 text-right">310</td><td className="border border-slate-200 px-3 py-2 text-right">0.43秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MLP 16個</td><td className="border border-slate-200 px-3 py-2 text-right">96.3％</td><td className="border border-slate-200 px-3 py-2 text-right">93.9〜98.1％</td><td className="border border-slate-200 px-3 py-2 text-right">1,210</td><td className="border border-slate-200 px-3 py-2 text-right">0.29秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MLP 64個</td><td className="border border-slate-200 px-3 py-2 text-right">97.2％</td><td className="border border-slate-200 px-3 py-2 text-right">95.0〜98.1％</td><td className="border border-slate-200 px-3 py-2 text-right">4,810</td><td className="border border-slate-200 px-3 py-2 text-right">0.23秒</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">MLP 256個</td><td className="border border-slate-200 px-3 py-2 text-right">97.8％</td><td className="border border-slate-200 px-3 py-2 text-right">96.4〜98.6％</td><td className="border border-slate-200 px-3 py-2 text-right">19,210</td><td className="border border-slate-200 px-3 py-2 text-right">0.30秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MLP 64個×2層</td><td className="border border-slate-200 px-3 py-2 text-right">97.4％</td><td className="border border-slate-200 px-3 py-2 text-right">96.4〜98.1％</td><td className="border border-slate-200 px-3 py-2 text-right">8,970</td><td className="border border-slate-200 px-3 py-2 text-right">0.20秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MLP 64個×3層</td><td className="border border-slate-200 px-3 py-2 text-right">97.2％</td><td className="border border-slate-200 px-3 py-2 text-right">95.6〜98.1％</td><td className="border border-slate-200 px-3 py-2 text-right">13,130</td><td className="border border-slate-200 px-3 py-2 text-right">0.21秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MLP 64個（活性化関数なし）</td><td className="border border-slate-200 px-3 py-2 text-right">96.2％</td><td className="border border-slate-200 px-3 py-2 text-right">94.2〜97.5％</td><td className="border border-slate-200 px-3 py-2 text-right">4,810</td><td className="border border-slate-200 px-3 py-2 text-right">0.26秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MLP 64個（tanh）</td><td className="border border-slate-200 px-3 py-2 text-right">97.0％</td><td className="border border-slate-200 px-3 py-2 text-right">95.6〜98.6％</td><td className="border border-slate-200 px-3 py-2 text-right">4,810</td><td className="border border-slate-200 px-3 py-2 text-right">0.28秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（Python 3.9.6、scikit-learn 1.6.1、NumPy 2.0.2、Apple M4）。乱数の種は0に固定し、値は標準化しています。学習時間は1分割あたりの平均で、実行のたびに少し変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            最も高かったのは隠れ層256個の97.8％ですが、ロジスティック回帰との差は0.9ポイントで、分割ごとの最小と最大の差より小さい結果です。隠れ層が4個では情報が足りず、88.2％まで下がりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この規模のデータでは、まず単純なモデルで基準の精度を測り、改善する幅がある場合にMLPを試す順番が効率的です。複数のモデルを組み合わせる方法は<Link href="/knowledge/ensemble-learning/" className="text-blue-600 hover:underline">アンサンブル学習とは</Link>で実測しています。
          </p>
        </section>

        <section id="procon" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">長所・短所と、使うときの注意点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">長所</th><th className="border border-slate-200 px-3 py-2 text-left">短所</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">非線形の関係を学習できる</td><td className="border border-slate-200 px-3 py-2">重みの初期値によって結果が変わる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データを追加しながら学習できる（オンライン学習）</td><td className="border border-slate-200 px-3 py-2">隠れ層の数・ユニット数・反復回数などの調整が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">分類にも回帰にも使える</td><td className="border border-slate-200 px-3 py-2">入力の値の大きさ（スケール）に影響を受けやすい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">scikit-learn公式ドキュメントの長所・短所をもとに、当サイトが一部を補足しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメントは、入力を0〜1や−1〜1にそろえるか、平均0・分散1に標準化することを強く勧めています。その際、変換の基準は学習用データだけで決め、同じ変換を検証用データに使います。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learnのMLPはGPUに対応していません。大規模な学習には、PyTorchなどの専用のフレームワークが使われます。
          </p>
        </section>

        <section id="today" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">生成AIでの使われ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            多層パーセプトロンは、現在の生成AIの部品としても使われています。2017年の論文「Attention Is All You Need」が示したTransformerは、各層に、ReLUを挟んだ2つの線形変換からなる全結合のネットワークを含みます。隠れ層が1つのMLPと同じ形で、論文の設定では入出力が512次元、中間が2,048次元です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            大規模言語モデルの仕組みは<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLMとは</Link>、機械学習を使う職種の仕事は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>・<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>scikit-learn「1.17. Neural network models (supervised)」：<a href="https://scikit-learn.org/stable/modules/neural_networks_supervised.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/neural_networks_supervised.html</a></li>
            <li>scikit-learn「MLPClassifier」：<a href="https://scikit-learn.org/stable/modules/generated/sklearn.neural_network.MLPClassifier.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/generated/sklearn.neural_network.MLPClassifier.html</a></li>
            <li>scikit-learn「load_digits」：<a href="https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html</a></li>
            <li>Dive into Deep Learning「Multilayer Perceptrons」：<a href="https://d2l.ai/chapter_multilayer-perceptrons/mlp.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://d2l.ai/chapter_multilayer-perceptrons/mlp.html</a></li>
            <li>Vaswani ほか「Attention Is All You Need」：<a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1706.03762</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "アンサンブル学習とは", href: "/knowledge/ensemble-learning/" },
              { name: "AIの種類", href: "/knowledge/ai-types/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "G検定", href: "/cert/g-kentei/" },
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
