import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "パターン認識とは？仕組みと手法を、手書き数字1,797枚の実験でわかりやすく解説【2027年】";
const DESCRIPTION =
  "パターン認識の意味と仕組み、機械学習・画像認識との違いを説明します。手書き数字の実験では、正解率99.4％のモデルが、画像を1画素ずらすだけで52.2％に下がりました。原因と対策、実務での使い方も整理します。";
const URL = "/knowledge/pattern-recognition/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "flow", label: "パターン認識の仕組み" },
  { id: "difference", label: "機械学習・画像認識・AIとの違い" },
  { id: "experiment", label: "実験：3つの方法で手書き数字を判定" },
  { id: "shift", label: "正解率99％でも安心できない例：1画素のずれ" },
  { id: "reject", label: "「分からない」と答えさせる設計" },
  { id: "data", label: "必要なデータの量" },
  { id: "use", label: "活用例と、関わる仕事" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "パターン認識と機械学習の違いは何ですか？",
    a: "パターン認識は、データが何に当たるかを判定する技術で、目的を表します。機械学習は、データから規則を作る方法です。現在は、機械学習を使って実現するパターン認識が多くなっています。",
  },
  {
    q: "パターン認識は、心理学でも使われる言葉ですか？",
    a: "はい。人が形や音を見分ける働きを指す言葉としても使われます。本記事では、コンピューターで行う技術を扱っています。",
  },
  {
    q: "パターン認識を学ぶには、何から始めればよいですか？",
    a: "Pythonの基本を学んだ後、scikit-learnの手書き数字の例を動かす方法があります。分類と正解率の意味を理解してから、画像向けの深層学習に進むと、違いを比べやすくなります。",
  },
  {
    q: "正解率が高ければ実用になりますか？",
    a: "正解率だけでは判断できません。本記事の実験では、試験用データで99.4％のモデルが、画像を1画素ずらすと52.2％になりました。実際に使う条件のデータで確かめる必要があります。",
  },
];

export default function PatternRecognitionPage() {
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
          { name: "パターン認識とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">パターン認識とは？仕組みと手法を、手書き数字1,797枚の実験でわかりやすく解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】パターン認識とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>パターン認識とは、画像、音声、文字、数値などのデータから特徴を取り出し、それが何に当たるかを判定する技術です。手書き文字の読み取り、顔の照合、音声の文字起こし、異常の検知などに使われます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・処理は「データの取得、前処理、特徴の抽出、判定」の順に進みます</li>
              <li>・機械学習は、判定の規則をデータから作る方法で、パターン認識の実現手段の1つです</li>
              <li>・当サイトの実験では、画像を1画素ずらすと、正解率が99.4％から52.2％に下がりました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            人は、形の崩れた文字や、雑音のある音声でも内容を判断できます。同じような判定をコンピューターで行う研究と技術が、パターン認識です。国際パターン認識連盟（IAPR）は、対象分野として、パターン認識、コンピュータービジョン、画像処理を挙げています。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "scikit-learnの公式文書、国際パターン認識連盟（IAPR）",
            "実験は、当サイトがscikit-learn 1.6.1で2027年1月2日に実行",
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

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">パターン認識の仕組み</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">段階</th><th className="border border-slate-200 px-2 py-2 text-left">内容</th><th className="border border-slate-200 px-2 py-2 text-left">手書き数字の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">1. 取得</td><td className="border border-slate-200 px-2 py-2">カメラやマイクなどでデータにする</td><td className="border border-slate-200 px-2 py-2">紙の数字を撮影する</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">2. 前処理</td><td className="border border-slate-200 px-2 py-2">大きさ、明るさ、位置をそろえ、雑音を減らす</td><td className="border border-slate-200 px-2 py-2">8×8の画素に縮小する</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">3. 特徴の抽出</td><td className="border border-slate-200 px-2 py-2">判定に役立つ情報を取り出す</td><td className="border border-slate-200 px-2 py-2">画素ごとの濃さを64個の数値にする</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">4. 判定</td><td className="border border-slate-200 px-2 py-2">特徴から、どの種類に当たるかを決める</td><td className="border border-slate-200 px-2 py-2">0〜9のどれかを答える</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            深層学習では、3の特徴の抽出と4の判定を、まとめてデータから学習します。画像での代表的な方法は<Link href="/knowledge/cnn/" className="text-blue-600 hover:underline">CNNとは</Link>で説明しています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">機械学習・画像認識・AIとの違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">用語</th><th className="border border-slate-200 px-2 py-2 text-left">指すもの</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">パターン認識</td><td className="border border-slate-200 px-2 py-2">データが何に当たるかを判定する技術（目的）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">機械学習</td><td className="border border-slate-200 px-2 py-2">データから規則を作る方法（手段）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">画像認識・音声認識・文字認識</td><td className="border border-slate-200 px-2 py-2">パターン認識を、画像・音声・文字に使ったもの</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">AI</td><td className="border border-slate-200 px-2 py-2">これらを含む、より広い言葉</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            機械学習を使わないパターン認識もあります。たとえば、見本の画像と重ねて、最も近いものを選ぶ方法です。反対に、売上の数値を予測する機械学習は、一般にパターン認識とは呼ばれません。機械学習の全体は<Link href="/knowledge/machine-learning-basics/" className="text-blue-600 hover:underline">機械学習の入門</Link>で説明しています。
          </p>
        </section>

        <section id="experiment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実験：3つの方法で手書き数字を判定</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            scikit-learnに付属する手書き数字のデータ（8×8画素、1,797枚）を使い、1,257枚で学習し、残りの540枚で正解率を測りました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">方法</th><th className="border border-slate-200 px-2 py-2 text-left">判定のしかた</th><th className="border border-slate-200 px-2 py-2 text-right">正解率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">平均との比較</td><td className="border border-slate-200 px-2 py-2">数字ごとの平均の画像に最も近いものを選ぶ</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">90.4％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">k近傍法（k＝3）</td><td className="border border-slate-200 px-2 py-2">似ている3枚の多数決で決める</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">98.5％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">サポートベクターマシン</td><td className="border border-slate-200 px-2 py-2">数字の種類を分ける境界を学習する</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">99.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">scikit-learn 1.6.1で、2027年1月2日に当サイトが2回実行し、同じ結果でした。データの分け方は1通りだけです。分け方を変えると、正解率は少し変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            平均との比較だけでも9割を超えました。ただし、8を1と答える誤りが7件あり、書き方の違いが平均の画像ではうまく表せません。3つ目の方法は<Link href="/knowledge/svm/" className="text-blue-600 hover:underline">サポートベクターマシンとは</Link>で詳しく説明しています。
          </p>
        </section>

        <section id="shift" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">正解率99％でも安心できない例：1画素のずれ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次に、判定する540枚の画像だけを、右に1画素ずらしました。人の目には、同じ数字に見える変化です。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">方法</th><th className="border border-slate-200 px-2 py-2 text-right">元の画像</th><th className="border border-slate-200 px-2 py-2 text-right">1画素ずらした画像</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">平均との比較</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">90.4％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">28.7％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">k近傍法（k＝3）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">98.5％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">60.6％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">サポートベクターマシン</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">99.4％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">52.2％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-2 py-2">同上（ずらした画像も学習に追加）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">99.6％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">99.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">ずらしたときに右端からはみ出した画素は捨て、左端は空白にしています。8×8画素の1画素は画像の幅の8分の1に当たるため、高い解像度の画像より影響が大きく出ます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            3つの方法は、画素の位置ごとに濃さを比べています。位置がずれると、別の特徴として扱われます。ずらした画像を学習データに加えると、正解率は99.8％になりました。このように、学習データに変化を加えて増やす方法を、データ拡張と呼びます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この結果は、試験用データの正解率だけでは、現場での性能が分からないことを示しています。カメラの位置、照明、書く人が変わる条件でも確かめる必要があります。
          </p>
        </section>

        <section id="reject" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「分からない」と答えさせる設計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            すべてに答えさせず、自信のない画像を人に回す方法もあります。似ている5枚の多数決で判定し、票が割れた画像を除いた結果は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">自動で答える条件</th><th className="border border-slate-200 px-2 py-2 text-right">自動で答えた枚数</th><th className="border border-slate-200 px-2 py-2 text-right">誤り</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">すべて答える</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">540枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11枚</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">5枚中4枚以上が一致</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">523枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">4枚</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">5枚すべてが一致</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">499枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">1枚</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            5枚すべてが一致した場合だけ自動で答えると、誤りは11枚から1枚に減りました。代わりに、41枚（7.6％）を人が確認します。誤りの損失と、確認の手間を比べて基準を決めます。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必要なデータの量</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習に使う枚数を変え、最も似ている1枚で判定する方法の正解率を調べました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-right">学習に使った枚数</th><th className="border border-slate-200 px-2 py-2 text-right">正解率の平均</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">46.0％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">30枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">73.4％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">100枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">90.5％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">300枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">95.9％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">1,257枚</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">98.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">10枚から300枚までは、選び方を変えて20回測った平均です。1,257枚は学習用の全データのため、1通りです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            100枚から300枚に増やすと5.4ポイント上がりましたが、300枚から1,257枚では2.4ポイントでした。枚数を増やす効果は、次第に小さくなります。必要な枚数は、対象の複雑さと求める正解率によって変わります。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">活用例と、関わる仕事</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">対象</th><th className="border border-slate-200 px-2 py-2 text-left">活用例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">画像</td><td className="border border-slate-200 px-2 py-2">外観検査、顔の照合、医用画像の読影の支援</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">文字</td><td className="border border-slate-200 px-2 py-2">帳票の読み取り、郵便番号の読み取り</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">音声</td><td className="border border-slate-200 px-2 py-2">会議の文字起こし、音声での操作</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">時系列の数値</td><td className="border border-slate-200 px-2 py-2">機械の故障の予兆、不正な取引の検知</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            文字の読み取りは<Link href="/knowledge/ai-ocr/" className="text-blue-600 hover:underline">AI-OCRとは</Link>、異常の検知は<Link href="/knowledge/anomaly-detection/" className="text-blue-600 hover:underline">異常検知とは</Link>で説明しています。仕事では、モデルを作る作業に加え、撮影の条件を決める、正解のラベルを付ける、誤りの影響を見積もる作業も必要です。職種の違いは<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link>をご覧ください。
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
            <li>IAPR「About Us」：<a href="https://iapr.org/about" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://iapr.org/about</a></li>
            <li>scikit-learn「Toy datasets」（手書き数字のデータ）：<a href="https://scikit-learn.org/stable/datasets/toy_dataset.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/datasets/toy_dataset.html</a></li>
            <li>scikit-learn「Recognizing hand-written digits」：<a href="https://scikit-learn.org/stable/auto_examples/classification/plot_digits_classification.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/auto_examples/classification/plot_digits_classification.html</a></li>
            <li>scikit-learn「Nearest Neighbors」：<a href="https://scikit-learn.org/stable/modules/neighbors.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/neighbors.html</a></li>
            <li>scikit-learn「Support Vector Machines」：<a href="https://scikit-learn.org/stable/modules/svm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/svm.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "機械学習の入門", href: "/knowledge/machine-learning-basics/" },
              { name: "CNNとは", href: "/knowledge/cnn/" },
              { name: "教師あり学習と教師なし学習の違い", href: "/knowledge/supervised-vs-unsupervised/" },
              { name: "サポートベクターマシンとは", href: "/knowledge/svm/" },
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
