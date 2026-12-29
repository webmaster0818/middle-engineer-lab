import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "CNN（畳み込みニューラルネットワーク）とは？機械学習での仕組みを実測つきで解説【2026年】";
const DESCRIPTION =
  "CNNは、画像の近くの画素をまとめて見る畳み込み層を使った、機械学習のモデルです。畳み込み・プーリングの計算例、パラメータ数の求め方、手書き数字1,797枚で多層パーセプトロンと正解率を比べた実測結果、ViTとの違いを解説します。";
const URL = "/knowledge/cnn/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "position", label: "機械学習の中でのCNNの位置付け" },
  { id: "convolution", label: "畳み込み層の仕組みと計算例" },
  { id: "pooling", label: "プーリング層と全体の流れ" },
  { id: "parameters", label: "パラメータ数の求め方" },
  { id: "benchmark", label: "手書き数字1,797枚での実測比較" },
  { id: "history", label: "代表的なモデルと、ViTとの違い" },
  { id: "job", label: "CNNが使われる分野と、学ぶ順番" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "CNNとは簡単に言うと何ですか？",
    a: "画像の近くの画素をまとめて見る「畳み込み層」を使ったニューラルネットワークです。画像の分類や物体の検出などに使われます。",
  },
  {
    q: "CNNとディープラーニングの違いは何ですか？",
    a: "ディープラーニングは、層を重ねたニューラルネットワークで学習する方法全体を指します。CNNはその中の1つの構造です。",
  },
  {
    q: "CNNとRNNの違いは何ですか？",
    a: "CNNは画像のような縦横の位置関係を持つデータに適しています。RNN（再帰型ニューラルネットワーク）は、前の計算結果を次に引き継ぐ構造で、文章や時系列のような順番のあるデータを扱います。",
  },
  {
    q: "CNNは教師あり学習ですか？",
    a: "画像と正解の組で学習する分類では、教師あり学習として使います。ただし、CNNはモデルの構造の名前であり、正解のないデータを使う学習方法と組み合わせることもできます。",
  },
  {
    q: "CNNの学習にGPUは必要ですか？",
    a: "小さなデータであればCPUでも学習できます。本記事の8×8画素・1,347枚の例は、CPUで1回あたり約3秒でした。画像の枚数や大きさ、層の数が増えると、GPUの必要性が高まります。",
  },
];

export default function CnnPage() {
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
          { name: "CNNとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">CNN（畳み込みニューラルネットワーク）とは？機械学習での仕組みを実測つきで解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】CNNとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>CNN（Convolutional Neural Network、畳み込みニューラルネットワーク）とは、小さなフィルターを画像の上で動かして特徴を取り出す「畳み込み層」を持つ、機械学習のモデルです。画像の分類や物体の検出などに使われます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・同じフィルターを画像全体で使い回すため、全結合だけのモデルよりパラメータを抑えられます</li>
              <li>・手書き数字の分類では、CNNの正解率が98.7％、多層パーセプトロンが97.9％でした（当サイト実測、5回の平均）</li>
              <li>・画像を右に1画素ずらすと差が広がり、CNNは82.8％、多層パーセプトロンは46.7％でした</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実測は、2026年12月29日に当サイトがApple M4のMacで行いました。小さな画像での結果であり、別のデータでも同じ差になるとは限りません。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "Dive into Deep Learning「Convolutional Neural Networks」",
            "Stanford CS231n「Convolutional Neural Networks」",
            "PyTorch 公式ドキュメント「Conv2d」",
            "An Image is Worth 16x16 Words（arXiv:2010.11929）",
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

        <section id="position" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">機械学習の中でのCNNの位置付け</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            機械学習のうち、層を重ねたニューラルネットワークで学習する方法をディープラーニングと呼びます。CNNは、その中で画像のように「位置に意味があるデータ」に適した構造です。全体の分類は<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <Link href="/knowledge/multilayer-perceptron/" className="text-blue-600 hover:underline">多層パーセプトロン</Link>は、画像を1列の数値に並べ替えて入力します。このため、どの画素が隣り合っているかという情報を構造の中で利用できません。CNNは縦横の並びを保ったまま、近くの画素をまとめて計算します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            大きな画像では、パラメータ数の差も問題になります。Dive into Deep Learningは、1,000×1,000画素の白黒画像を1,000個のユニットに全結合すると、それだけで10億個の重みが必要になると説明しています。
          </p>
        </section>

        <section id="convolution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">畳み込み層の仕組みと計算例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            畳み込み層は、3×3などの小さなフィルター（カーネル）を画像の上で少しずつ動かし、重なった部分の値を掛けて足し合わせます。左が暗く右が明るい5×5の画像に、縦の境目に反応するフィルターを当てると次のようになります。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`image = [[0, 0, 9, 9, 9]] * 5                # 左が暗く、右が明るい5×5の画像
kernel = [[-1, 0, 1]] * 3                    # 縦の境目に反応する3×3のフィルター
size = len(image) - len(kernel) + 1          # 出力は 5 − 3 + 1 ＝ 3
for i in range(size):
    print([sum(image[i + y][j + x] * kernel[y][x] for y in range(3) for x in range(3))
           for j in range(size)])`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`[27, 27, 0]
[27, 27, 0]
[27, 27, 0]`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            明るさが切り替わる場所を含む左と中央の列は27、明るさが一定の右の列は0になりました。この出力を「特徴マップ」と呼びます。実際のCNNでは、フィルターの数値を人が決めるのではなく、学習によって調整します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">フィルター（カーネル）</td><td className="border border-slate-200 px-3 py-2">画像の上で動かす小さな重みの表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">チャネル</td><td className="border border-slate-200 px-3 py-2">入力や出力の枚数。カラー画像の入力は赤・緑・青の3チャネル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ストライド</td><td className="border border-slate-200 px-3 py-2">フィルターを1回に動かす画素数</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">パディング</td><td className="border border-slate-200 px-3 py-2">画像の周りに0などを足し、出力の大きさを調整すること</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">特徴マップ</td><td className="border border-slate-200 px-3 py-2">フィルターを当てた結果の出力</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            出力の一辺の長さは「（入力の長さ＋2×パディング－フィルターの長さ）÷ストライド＋1」で求めます（端数は切り捨て）。上の例は（5＋0－3）÷1＋1＝3です。
          </p>
        </section>

        <section id="pooling" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">プーリング層と全体の流れ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            プーリング層は、2×2などの範囲ごとに最大値や平均値を1つ取り出し、特徴マップを小さくします。学習するパラメータはありません。範囲の中で特徴の位置が少し動いても最大値は変わらないため、小さなずれの影響を受けにくくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>画像を入力する</li>
            <li>畳み込み層で、線や角などの特徴を取り出す</li>
            <li>活性化関数（ReLUなど）を通す</li>
            <li>プーリング層で縮小する</li>
            <li>2〜4を繰り返し、より広い範囲の特徴を取り出す</li>
            <li>最後の層で、種類ごとの点数を出力する</li>
          </ol>
        </section>

        <section id="parameters" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">パラメータ数の求め方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            畳み込み層のパラメータ数は「（フィルターの縦×横×入力チャネル数＋1）×出力チャネル数」です。1を足すのはバイアスの分です。画像の大きさは式に含まれません。次の節で使ったCNNの場合は、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">層</th><th className="border border-slate-200 px-3 py-2 text-left">計算式</th><th className="border border-slate-200 px-3 py-2 text-right">パラメータ数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">畳み込み層1（1→16チャネル、3×3）</td><td className="border border-slate-200 px-3 py-2">（3×3×1＋1）×16</td><td className="border border-slate-200 px-3 py-2 text-right">160</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">畳み込み層2（16→32チャネル、3×3）</td><td className="border border-slate-200 px-3 py-2">（3×3×16＋1）×32</td><td className="border border-slate-200 px-3 py-2 text-right">4,640</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出力層（32→10）</td><td className="border border-slate-200 px-3 py-2">（32＋1）×10</td><td className="border border-slate-200 px-3 py-2 text-right">330</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2 text-right">5,130</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            この5,130個は、画像が大きくなっても変わりません。最後に特徴マップ全体の最大値を取り、画像の大きさに関係なく32個の値にまとめているためです。
          </p>
        </section>

        <section id="benchmark" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手書き数字1,797枚での実測比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learnに付属する手書き数字のデータ（8×8画素、1,797枚）を、学習用1,347枚とテスト用450枚に分け、3つのモデルを比べました。乱数の種を変えて5回学習し、正解率を平均しています。テスト画像を右に1画素・2画素ずらした場合の正解率も測りました。学習にはずらした画像を使っていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">モデル</th><th className="border border-slate-200 px-3 py-2 text-right">パラメータ数</th><th className="border border-slate-200 px-3 py-2 text-right">元の位置</th><th className="border border-slate-200 px-3 py-2 text-right">右に1画素</th><th className="border border-slate-200 px-3 py-2 text-right">右に2画素</th><th className="border border-slate-200 px-3 py-2 text-right">学習時間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">多層パーセプトロン（隠れ層64）</td><td className="border border-slate-200 px-3 py-2 text-right">4,810</td><td className="border border-slate-200 px-3 py-2 text-right">97.9％</td><td className="border border-slate-200 px-3 py-2 text-right">46.7％</td><td className="border border-slate-200 px-3 py-2 text-right">14.7％</td><td className="border border-slate-200 px-3 py-2 text-right">0.2秒</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">CNN（全体の最大値で集約）</td><td className="border border-slate-200 px-3 py-2 text-right">5,130</td><td className="border border-slate-200 px-3 py-2 text-right">98.7％</td><td className="border border-slate-200 px-3 py-2 text-right">82.8％</td><td className="border border-slate-200 px-3 py-2 text-right">77.8％</td><td className="border border-slate-200 px-3 py-2 text-right">2.9秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CNN（位置を残して全結合）</td><td className="border border-slate-200 px-3 py-2 text-right">6,090</td><td className="border border-slate-200 px-3 py-2 text-right">98.4％</td><td className="border border-slate-200 px-3 py-2 text-right">68.6％</td><td className="border border-slate-200 px-3 py-2 text-right">34.8％</td><td className="border border-slate-200 px-3 py-2 text-right">2.9秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（2026年12月29日、PyTorch 2.8.0・scikit-learn 1.6.1、CPUの4スレッド）。元の位置での5回の幅は、多層パーセプトロンが97.6〜98.2％、CNNが順に98.2〜99.1％、98.0〜98.9％です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            元の位置での差は1ポイント未満でした。一方、画像をずらすと、多層パーセプトロンの正解率は大きく下がりました。画素の位置ごとに別の重みを学習しているためと考えられます。CNNの2種類の差からは、畳み込みを使っていても、最後に位置を残したまま全結合すると、ずれに弱くなることが分かります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            CNNも、ずらした画像では正解率が下がっています。右にずらしたときに画像の端の列が切れることや、余白の影響が原因として考えられます。実務では、位置や明るさを変えた画像を学習に加える「データ拡張」を組み合わせる方法が使われます。学習時間はCNNのほうが10倍以上長くなりました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">計算に使ったプログラム</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`"""手書き数字1,797枚で MLP と CNN を比べる（学習1,347枚・テスト450枚、乱数の種5通り）"""
import numpy as np, torch, torch.nn as nn, time
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
torch.set_num_threads(4)
X, y = load_digits(return_X_y=True)
X = (X / 16).astype("float32").reshape(-1, 1, 8, 8)
Xa, Xb, ya, yb = train_test_split(X, y, test_size=450, random_state=0, stratify=y)
def shift(X, dx):                      # 右へ dx 画素ずらす（空いた列は0）
    Z = np.zeros_like(X); Z[..., dx:] = X[..., :8 - dx]; return Z
nets = {
 "MLP（隠れ層64）": lambda: nn.Sequential(nn.Flatten(), nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 10)),
 "CNN（全体の最大値で集約）": lambda: nn.Sequential(
    nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.AdaptiveMaxPool2d(1),
    nn.Flatten(), nn.Linear(32, 10)),
 "CNN（位置を残して全結合）": lambda: nn.Sequential(
    nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Flatten(), nn.Linear(128, 10)),
}
for name, make in nets.items():
    rows = []
    for seed in range(5):
        torch.manual_seed(seed); net = make()
        opt = torch.optim.Adam(net.parameters(), lr=0.003)
        A, T = torch.tensor(Xa), torch.tensor(ya); t0 = time.time()
        for epoch in range(60):
            for idx in torch.randperm(len(A)).split(64):
                opt.zero_grad(); nn.functional.cross_entropy(net(A[idx]), T[idx]).backward(); opt.step()
        sec = time.time() - t0; net.eval()
        with torch.no_grad():
            acc = [float((net(torch.tensor(shift(Xb, d) if d else Xb)).argmax(1).numpy() == yb).mean()) for d in (0, 1, 2)]
        rows.append(acc + [sec])
    r = np.array(rows); n = sum(p.numel() for p in make().parameters())
    print(f"{name} パラメータ{n:,}個 元の位置{r[:,0].mean():.1%}（{r[:,0].min():.1%}〜{r[:,0].max():.1%}）"
          f" 右1画素{r[:,1].mean():.1%} 右2画素{r[:,2].mean():.1%} 学習{r[:,3].mean():.1f}秒")`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`MLP（隠れ層64） パラメータ4,810個 元の位置97.9%（97.6%〜98.2%） 右1画素46.7% 右2画素14.7% 学習0.2秒
CNN（全体の最大値で集約） パラメータ5,130個 元の位置98.7%（98.2%〜99.1%） 右1画素82.8% 右2画素77.8% 学習2.9秒
CNN（位置を残して全結合） パラメータ6,090個 元の位置98.4%（98.0%〜98.9%） 右1画素68.6% 右2画素34.8% 学習2.9秒`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">同じ環境で2回実行し、正解率が一致することを確認しています。学習時間は機種によって変わります。</p>
        </section>

        <section id="history" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代表的なモデルと、ViTとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">モデル</th><th className="border border-slate-200 px-3 py-2 text-left">年</th><th className="border border-slate-200 px-3 py-2 text-left">特徴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">LeNet-5</td><td className="border border-slate-200 px-3 py-2">1998年</td><td className="border border-slate-200 px-3 py-2">手書き数字の認識に使われ、誤り率1％未満を達成した。小切手の金額の読み取りにも利用された</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AlexNet</td><td className="border border-slate-200 px-3 py-2">2012年</td><td className="border border-slate-200 px-3 py-2">8層のCNN。画像認識の競技会 ImageNet で、上位5候補の誤り率を26.2％から15.3％に下げた（7つのモデルの組み合わせ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Vision Transformer（ViT）</td><td className="border border-slate-200 px-3 py-2">2020年</td><td className="border border-slate-200 px-3 py-2">畳み込みを使わず、画像を小さな区画に分けてTransformerで処理する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Dive into Deep Learning、ViTの論文（arXiv:2010.11929）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ViTの論文は、大量のデータで事前学習した場合に、学習に必要な計算資源を抑えながら、最先端のCNNと比較して優れた結果が得られたと報告しています。CNNが不要になったという意味ではなく、データの量、計算資源、動かす機器に合わせて選びます。文章を扱うモデルについては<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLMとは</Link>でご説明しています。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">CNNが使われる分野と、学ぶ順番</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>画像の分類：製品の外観検査、書類の仕分け</li>
            <li>物体の検出：カメラ映像からの人や車両の検出（関連：<Link href="/knowledge/adas/" className="text-blue-600 hover:underline">ADASとは</Link>）</li>
            <li>領域の分割：医用画像などで、画素ごとに対象の範囲を分ける</li>
            <li>文字の認識：手書き文字や帳票の読み取り（関連：<Link href="/knowledge/ai-ocr/" className="text-blue-600 hover:underline">AI-OCRとは</Link>）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            学ぶ順番は、Pythonの基本、行列の計算、多層パーセプトロン、CNNの順が取り組みやすいと考えられます。本記事のプログラムは一般的なPCでも数十秒で終わるため、フィルターの数や層の数を変えて、正解率の変化を確かめる練習に使えます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事で必要になる知識と役割の違いは、<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link>・<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>をご覧ください。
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
            <li>Dive into Deep Learning「From Fully Connected Layers to Convolutions」：<a href="https://d2l.ai/chapter_convolutional-neural-networks/why-conv.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://d2l.ai/chapter_convolutional-neural-networks/why-conv.html</a></li>
            <li>Dive into Deep Learning「Pooling」：<a href="https://d2l.ai/chapter_convolutional-neural-networks/pooling.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://d2l.ai/chapter_convolutional-neural-networks/pooling.html</a></li>
            <li>Dive into Deep Learning「LeNet」：<a href="https://d2l.ai/chapter_convolutional-neural-networks/lenet.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://d2l.ai/chapter_convolutional-neural-networks/lenet.html</a></li>
            <li>Dive into Deep Learning「AlexNet」：<a href="https://d2l.ai/chapter_convolutional-modern/alexnet.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://d2l.ai/chapter_convolutional-modern/alexnet.html</a></li>
            <li>Stanford CS231n「Convolutional Neural Networks」：<a href="https://cs231n.github.io/convolutional-networks/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cs231n.github.io/convolutional-networks/</a></li>
            <li>PyTorch「Conv2d」：<a href="https://docs.pytorch.org/docs/2.12/generated/torch.nn.Conv2d.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.pytorch.org/docs/2.12/generated/torch.nn.Conv2d.html</a></li>
            <li>scikit-learn「load_digits」：<a href="https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html</a></li>
            <li>Dosovitskiy ほか「An Image is Worth 16x16 Words」：<a href="https://arxiv.org/abs/2010.11929" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/2010.11929</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "多層パーセプトロンとは", href: "/knowledge/multilayer-perceptron/" },
              { name: "アンサンブル学習とは", href: "/knowledge/ensemble-learning/" },
              { name: "AIの種類", href: "/knowledge/ai-types/" },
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
