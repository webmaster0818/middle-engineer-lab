import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "エッジAIとは？クラウドAIとの違いと仕組みを、モデル軽量化の実測と通信量の計算で解説【2026年】";
const DESCRIPTION =
  "エッジAIとは、カメラやスマートフォンなど、データが発生する場所の近くでAIの判定を行う仕組みです。クラウドAIとの違い、通信量の計算例、モデルを軽くする「量子化」の実測結果、関わる仕事を解説します。";
const URL = "/knowledge/edge-ai/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "クラウドAIとの違い" },
  { id: "traffic", label: "通信量と遅れはどのくらい変わるか" },
  { id: "quantize", label: "モデルを小さくする「量子化」の実測" },
  { id: "flow", label: "エッジAIが動くまでの流れ" },
  { id: "usecase", label: "使われる場面と市場の動き" },
  { id: "caution", label: "導入時の注意点" },
  { id: "career", label: "関わる仕事と必要な知識" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "エッジAIとIoTの違いは何ですか？",
    a: "IoTは、機器をネットワークにつないでデータをやり取りする仕組みです。エッジAIは、機器やその近くでAIの判定を行う仕組みを指します。IoT機器にエッジAIを組み込み、判定結果だけを送る使い方もあります。",
  },
  {
    q: "エッジAIはインターネットなしで使えますか？",
    a: "判定に必要なモデルが機器に入っていれば、通信がなくても判定できます。ただし、モデルの更新や結果の集計には、通信が必要になることが一般的です。",
  },
  {
    q: "量子化をすると正解率は必ず下がりますか？",
    a: "必ず下がるわけではありません。当サイトの実験では、大きいモデルの正解数は変わらず、小さいモデルは540枚中1枚だけ減りました。モデルやデータによって結果は変わるため、変換後に測り直してください。",
  },
  {
    q: "生成AIもエッジで動きますか？",
    a: "小型のモデルであれば動かせます。GoogleのLiteRT-LMのように、機器の上で言語モデルを動かすためのソフトウェアも公開されています。手元のパソコンで動かす方法は、ローカルLLMの記事で説明しています。",
  },
  {
    q: "エッジAIの学習は何から始めるとよいですか？",
    a: "Pythonで小さなモデルを学習し、ONNXやLiteRTの形式に変換して、変換の前後で大きさ、正解率、時間を比べる方法があります。本記事の実験も、この手順で行いました。",
  },
];

export default function EdgeAiPage() {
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
          { name: "エッジAI" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">エッジAIとは？クラウドAIとの違いと仕組みを、モデル軽量化の実測と通信量の計算で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】エッジAIとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>エッジAIとは、カメラ、スマートフォン、工場の機器など、データが発生する場所やその近くで、AIの判定（推論）を行う仕組みです。データをクラウドに送って判定するクラウドAIに比べ、応答が通信の状態に左右されにくく、送るデータの量も減らせます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・エッジ側で行うのは主に判定で、モデルの学習はクラウドや高性能なサーバーで行う構成が一般的です</li>
              <li>・毎秒4メガビットの映像を送り続けると1日43.2GBになりますが、判定結果だけなら約17MBに収まる計算です</li>
              <li>・当サイトの実験では、モデルの重みを8ビットに変換すると、ファイルの大きさが約4分の1になりました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、通信量の計算とモデルの軽量化を当サイトで行い、その結果をもとに説明します。機器とネットワークをつなぐ仕組みは<Link href="/knowledge/iot/" className="text-blue-600 hover:underline">IoTとは</Link>、画像の判定に使われるモデルは<Link href="/knowledge/cnn/" className="text-blue-600 hover:underline">CNNとは</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "総務省 令和7年版 情報通信白書",
            "Google・ONNX Runtime・NVIDIAの公式ドキュメント",
            "量子化の実験と通信量の計算は、当サイトが2026年12月31日に行いました。",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">クラウドAIとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">エッジAI</th><th className="border border-slate-200 px-3 py-2 text-left">クラウドAI</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">判定を行う場所</td><td className="border border-slate-200 px-3 py-2">機器の中、または機器の近くのサーバー</td><td className="border border-slate-200 px-3 py-2">データセンターのサーバー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">応答の速さ</td><td className="border border-slate-200 px-3 py-2">通信の遅れを受けにくい</td><td className="border border-slate-200 px-3 py-2">通信の往復にかかる時間が加わる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">通信が切れたとき</td><td className="border border-slate-200 px-3 py-2">判定を続けられる</td><td className="border border-slate-200 px-3 py-2">判定できない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">送るデータ</td><td className="border border-slate-200 px-3 py-2">判定結果など、必要なものに絞れる</td><td className="border border-slate-200 px-3 py-2">画像や音声などの元データを送る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">使えるモデルの大きさ</td><td className="border border-slate-200 px-3 py-2">機器の計算能力、メモリ、電力の制約を受ける</td><td className="border border-slate-200 px-3 py-2">大きなモデルを使いやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">モデルの更新</td><td className="border border-slate-200 px-3 py-2">多数の機器へ配布する仕組みが必要</td><td className="border border-slate-200 px-3 py-2">サーバー側の更新で済む</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">一般的な特徴を当サイトが整理しました。実際の応答時間や費用は、機器、モデル、通信環境によって変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらか一方だけを選ぶとは限りません。機器で一次判定を行い、判断が難しいデータだけをクラウドに送る構成もあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">基本情報技術者試験のシラバス</a>では、「エッジAI」と「エッジコンピューティング」が用語例に挙げられています。エッジコンピューティングは、データを発生場所の近くで処理する考え方の全体を指し、その処理がAIによる判定である場合をエッジAIと呼びます。
          </p>
        </section>

        <section id="traffic" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">通信量と遅れはどのくらい変わるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            防犯カメラ1台を例に、映像をすべて送る場合と、判定結果だけを送る場合の通信量を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">送る内容</th><th className="border border-slate-200 px-3 py-2 text-left">前提</th><th className="border border-slate-200 px-3 py-2 text-right">1日の通信量</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">映像をすべて送る</td><td className="border border-slate-200 px-3 py-2">毎秒4メガビットで24時間</td><td className="border border-slate-200 px-3 py-2 text-right">43.2GB</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">判定結果だけを送る</td><td className="border border-slate-200 px-3 py-2">1件200バイトを1秒ごと</td><td className="border border-slate-200 px-3 py-2 text-right">17.28MB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">判定結果だけを送る</td><td className="border border-slate-200 px-3 py-2">1件200バイトを10秒ごと</td><td className="border border-slate-200 px-3 py-2 text-right">約1.7MB</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの計算例です。前提の値は説明のために置いたもので、特定の製品の仕様ではありません。1GBは10億バイトとして計算しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1秒ごとに結果を送る場合でも、通信量は映像を送る場合の2,500分の1です。カメラが100台あれば、映像では合計で毎秒400メガビットの回線が常に必要になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            遅れの影響は、動くものを扱う場合に大きくなります。時速60kmの車は、0.1秒の間に約1.7m進みます。0.01秒であれば約17cmです。衝突を避ける判断のように、わずかな遅れが問題になる処理は、車の中で行う必要があります。
          </p>
        </section>

        <section id="quantize" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">モデルを小さくする「量子化」の実測</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エッジ側の機器は、メモリや電力に限りがあります。そこで使われる方法の1つが量子化です。モデルの重みなどを、32ビットの小数から8ビットの整数などに変換します。Googleの<a href="https://developers.google.com/edge/litert/conversion/tensorflow/quantization/post_training_quantization" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LiteRTのドキュメント</a>は、8ビットへの変換の効果の目安を、大きさは4分の1、CPUでの速度は2倍から3倍以上と示しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでも、手書き数字の画像1,257枚で学習した2種類のモデルを量子化し、残りの540枚で比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">モデル</th><th className="border border-slate-200 px-3 py-2 text-right">ファイルの大きさ</th><th className="border border-slate-200 px-3 py-2 text-right">正解率</th><th className="border border-slate-200 px-3 py-2 text-right">1枚の判定時間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">小さいモデル・変換前</td><td className="border border-slate-200 px-3 py-2 text-right">154KB</td><td className="border border-slate-200 px-3 py-2 text-right">97.59％</td><td className="border border-slate-200 px-3 py-2 text-right">約14マイクロ秒</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">小さいモデル・8ビット</td><td className="border border-slate-200 px-3 py-2 text-right">45KB</td><td className="border border-slate-200 px-3 py-2 text-right">97.41％</td><td className="border border-slate-200 px-3 py-2 text-right">約11マイクロ秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大きいモデル・変換前</td><td className="border border-slate-200 px-3 py-2 text-right">8,733KB</td><td className="border border-slate-200 px-3 py-2 text-right">98.70％</td><td className="border border-slate-200 px-3 py-2 text-right">約200マイクロ秒</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">大きいモデル・8ビット</td><td className="border border-slate-200 px-3 py-2 text-right">2,193KB</td><td className="border border-slate-200 px-3 py-2 text-right">98.70％</td><td className="border border-slate-200 px-3 py-2 text-right">約91マイクロ秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実測（2026年12月31日、Apple M4、ONNX Runtime 1.19.2、CPUの1スレッド）。重みの数は、小さいモデルが38,282個、大きいモデルが2,182,922個です。画像は縦横8画素の小さなもので、実際の製品の性能を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            大きいモデルは、ファイルの大きさが約4分の1、判定時間が半分以下になり、正解数は変わりませんでした。小さいモデルは、大きさの減り方が約3.4分の1、時間の短縮も2割ほどにとどまっています。重み以外の情報や、変換の処理が占める割合が大きいためと考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ONNX Runtimeのドキュメント</a>も、効果はモデルと機器によって異なり、古い機器では遅くなる場合があると説明しています。量子化の後は、実際に使う機器で正解率と時間を測り直すことが必要です。
          </p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エッジAIが動くまでの流れ</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>データを集める</strong>：実際に設置する場所の明るさや角度に近いデータを用意します。</li>
            <li><strong>学習する</strong>：クラウドや、GPUを備えたサーバーでモデルを作ります。</li>
            <li><strong>変換して軽くする</strong>：機器で動く形式に変換し、必要に応じて量子化します。</li>
            <li><strong>機器に組み込む</strong>：カメラやセンサーの入力とモデルをつなぎ、判定後の動作を作ります。</li>
            <li><strong>実機で測る</strong>：正解率、判定時間、消費電力、温度を確認します。</li>
            <li><strong>更新する</strong>：判定を誤ったデータを集めて学習し直し、機器へ配布します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            変換と実行に使うソフトウェアには、Googleの<a href="https://developers.google.com/edge/litert" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LiteRT</a>や、ONNX Runtimeなどがあります。LiteRTは、スマートフォン、Web、パソコン、IoT機器に対応し、PyTorchなどで作ったモデルを変換して使えます。機器の側では、NVIDIAの小型コンピュータ「Jetson」などが使われます。<a href="https://developer.nvidia.com/embedded/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式のFAQ</a>によると、Jetson Orin Nano Super開発者キットのAI性能は最大67TOPS（1秒間に67兆回の演算）です。
          </p>
        </section>

        <section id="usecase" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使われる場面と市場の動き</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">場面</th><th className="border border-slate-200 px-3 py-2 text-left">エッジで判定する理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">工場の外観検査</td><td className="border border-slate-200 px-3 py-2">製造ラインの速度に合わせて、その場で不良品を取り除くため</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">車の運転支援</td><td className="border border-slate-200 px-3 py-2">通信の遅れや切断があっても、判断を続けるため</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">店舗や街頭のカメラ</td><td className="border border-slate-200 px-3 py-2">映像を外部に送らず、人数などの結果だけを使うため</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スマートフォンの音声認識・翻訳</td><td className="border border-slate-200 px-3 py-2">通信できない場所でも使えるようにするため</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">農地や山間部の監視</td><td className="border border-slate-200 px-3 py-2">通信回線が細い場所でも、異常だけを知らせるため</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd218300.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">令和7年版 情報通信白書</a>は、国内のエッジコンピューティングへの支出額が2025年に1.9兆円、2028年に2.6兆円になるという予測（IDCの調査）を掲載しています。エッジAIを活用したソリューションの市場も、堅調に拡大が続いていると説明しています。1.9兆円はエッジコンピューティング全体の金額で、エッジAIだけの市場規模ではありません。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">導入時の注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>機器の管理</strong>：台数が増えるほど、更新、故障の確認、交換の手間が増えます。遠隔で更新できる仕組みを最初に設計します。</li>
            <li><strong>盗難や解析への対策</strong>：機器が手の届く場所にあるため、モデルやデータの暗号化、起動時の改ざん確認を検討します。</li>
            <li><strong>個人情報</strong>：映像を外部に送らない場合でも、人が映る映像を扱うときは、利用目的の公表や保存の範囲を確認する必要があります。</li>
            <li><strong>環境の変化</strong>：季節、照明、設置場所の違いで正解率が下がることがあります。判定結果を定期的に人が確認します。</li>
          </ul>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関わる仕事と必要な知識</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エッジAIの開発では、AIと機器の両方の知識が使われます。1人ですべてを担当するとは限らず、次のように分かれることが多くあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">担当</th><th className="border border-slate-200 px-3 py-2 text-left">主な内容</th><th className="border border-slate-200 px-3 py-2 text-left">参考</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">モデルの開発</td><td className="border border-slate-200 px-3 py-2">学習、評価、量子化</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機器への組み込み</td><td className="border border-slate-200 px-3 py-2">C・C++での実装、メモリと電力の調整</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配布と監視の仕組み</td><td className="border border-slate-200 px-3 py-2">更新の配布、ログの収集、クラウドとの連携</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            組み込みの経験がある方は、手元のモデルを量子化して、機器の上で時間を測るところから始めると、これまでの経験を生かせます。AIの経験がある方は、メモリの使用量と判定時間を記録する習慣が、機器側の担当者との会話に役立ちます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月31日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省「令和7年版 情報通信白書」エッジコンピューティング：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd218300.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd218300.html</a></li>
            <li>IPA「基本情報技術者試験 シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
            <li>Google「LiteRT」：<a href="https://developers.google.com/edge/litert" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/edge/litert</a></li>
            <li>Google「Post-training quantization」：<a href="https://developers.google.com/edge/litert/conversion/tensorflow/quantization/post_training_quantization" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/edge/litert/conversion/tensorflow/quantization/post_training_quantization</a></li>
            <li>ONNX Runtime「Quantize ONNX models」：<a href="https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html</a></li>
            <li>NVIDIA「Jetson FAQ」：<a href="https://developer.nvidia.com/embedded/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.nvidia.com/embedded/faq</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IoTとは", href: "/knowledge/iot/" },
              { name: "CNNとは", href: "/knowledge/cnn/" },
              { name: "ローカルLLMとは", href: "/knowledge/local-llm/" },
              { name: "組み込みエンジニアとは", href: "/knowledge/embedded-engineer/" },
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
