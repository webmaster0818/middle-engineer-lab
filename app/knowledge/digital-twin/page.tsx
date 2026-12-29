import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "デジタルツインとは？シミュレーション・メタバースとの違いと仕組みを、動くコードの実測つきで解説【2026年】";
const DESCRIPTION =
  "デジタルツインは、現実世界から集めたデータをもとに、仮想空間に現実の「双子」を作り、シミュレーションを行う技術です。総務省やNISTの定義、似た用語との違い、国内の活用例、同期の効果を確かめたPythonの実行結果をまとめます。";
const URL = "/knowledge/digital-twin/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "デジタルツインの定義" },
  { id: "difference", label: "シミュレーション・メタバース・IoT・CPSとの違い" },
  { id: "mechanism", label: "デジタルツインの仕組みと同期の効果" },
  { id: "case", label: "デジタルツインの活用例" },
  { id: "merit", label: "メリットと課題" },
  { id: "market", label: "市場規模の予測" },
  { id: "career", label: "デジタルツインに関わる仕事と必要な知識" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "デジタルツインとシミュレーションの違いは何ですか？",
    a: "現実のデータで更新し続けるかどうかが主な違いです。シミュレーションは仮定した条件だけでも実行できますが、デジタルツインは現実の対象の状態を取り込み、それを出発点にシミュレーションを行います。",
  },
  {
    q: "デジタルツインには3D表示が必要ですか？",
    a: "本記事で挙げた総務省とNISTの説明では、3D表示は条件として示されていません。本記事の例のように、温度と係数だけの数値モデルでも、現実の状態を再現して予測に使えます。",
  },
  {
    q: "デジタルツインとメタバースは同じですか？",
    a: "異なります。デジタルツインは実在する対象を再現してシミュレーションに使うもので、メタバースは実在しない空間も含み、交流などに使われることが多いものです。",
  },
  {
    q: "個人でデジタルツインを学べますか？",
    a: "学べます。PLATEAUの3D都市モデルはオープンデータとして公開されています。また、温度センサーと小型のコンピューターで部屋の状態を記録し、本記事のようなモデルと比べる方法もあります。",
  },
];

export default function DigitalTwinPage() {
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
          { name: "デジタルツインとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">デジタルツインとは？シミュレーション・メタバースとの違いと仕組み</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】デジタルツインとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>デジタルツイン（Digital Twin）とは、現実世界から集めたデータをもとに、仮想空間上に現実の物や状況を双子のように再現し、さまざまなシミュレーションを行う技術です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・通常のシミュレーションとの違いは、現実のデータを取り込み続け、仮想側を現実に合わせて更新する点にあります</li>
              <li>・当サイトの実験では、5分ごとの同期により、仮想側と現実側の温度のずれが平均4.45℃から0.10℃に縮まりました</li>
              <li>・国内では、国土交通省のPLATEAUが都市のデジタルツインの整備を進めています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実験は、部屋の温度を題材にした小さな例です。実際の製品や都市のデジタルツインの性能を示すものではありません。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "総務省「情報通信白書」令和5年版・令和6年版",
            "国土交通省 PLATEAU公式サイト",
            "NIST IR 8356 の公開ページの概要",
            "温度の同期の実験は、当サイトが作成したプログラムで行いました。",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">デジタルツインの定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公的機関は、デジタルツインを次のように説明しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">機関・資料</th><th className="border border-slate-200 px-3 py-2 text-left">説明の要点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">総務省 令和6年版情報通信白書</td><td className="border border-slate-200 px-3 py-2">現実世界から集めたデータをもとに、デジタルな仮想空間上に双子を構築し、さまざまなシミュレーションを行う技術</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">NIST IR 8356（米国国立標準技術研究所）</td><td className="border border-slate-200 px-3 py-2">現実世界の対象を電子的に表現し、その状態と、状態の移り変わりを見られるようにする技術</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国土交通省 PLATEAU</td><td className="border border-slate-200 px-3 py-2">様々な関係者と連携して推進する、日本全国の都市デジタルツイン実現プロジェクト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">NISTの説明は、公開ページの概要を当サイトが日本語に訳して要約しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            共通しているのは、現実の対象があり、その状態を仮想側で表すという点です。総務省の説明では、その上でシミュレーションを行うことが目的に含まれています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">シミュレーション・メタバース・IoT・CPSとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">デジタルツインとの違い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">シミュレーション</td><td className="border border-slate-200 px-3 py-2">仮定した条件で結果を計算する手法です。現実の対象とデータでつながっている必要はありません。デジタルツインは、現実のデータで更新した状態からシミュレーションを行います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3Dモデル</td><td className="border border-slate-200 px-3 py-2">形を表すデータです。状態の更新や予測の仕組みがなければ、形の再現にとどまります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メタバース</td><td className="border border-slate-200 px-3 py-2">総務省の白書は、メタバースは再現するものが実在するかどうかを問わず、交流などの用途が多いのに対し、デジタルツインは実在する現実世界を再現し、シミュレーションに使われることが多いと説明しています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IoT</td><td className="border border-slate-200 px-3 py-2">現実の物からデータを集め、通信でつなぐ仕組みです。デジタルツインに現実の状態を送る役割を担います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CPS（サイバーフィジカルシステム）</td><td className="border border-slate-200 px-3 py-2">仮想空間での分析結果を現実の制御に戻すところまでを含む考え方です。デジタルツインは、その中で現実を再現する部分にあたると整理できます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">メタバースの行は総務省「令和5年版・令和6年版情報通信白書」によります。そのほかは当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            関連する用語は、<Link href="/knowledge/cyber-physical-system/" className="text-blue-600 hover:underline">サイバーフィジカルシステムとは</Link>、<Link href="/knowledge/iot/" className="text-blue-600 hover:underline">IoTとは</Link>、<Link href="/knowledge/metaverse/" className="text-blue-600 hover:underline">メタバースとは</Link>でそれぞれ説明しています。
          </p>
        </section>

        <section id="mechanism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デジタルツインの仕組みと同期の効果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            デジタルツインは、おおむね次の流れで動きます。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>センサーなどで、現実の対象の状態を測る</li>
            <li>測ったデータを仮想側に送り、状態とモデルを更新する</li>
            <li>仮想側で、将来の状態や条件を変えた場合の結果を計算する</li>
            <li>結果をもとに、人が判断するか、現実側の設定を変える</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            2番目の「更新」がどの程度重要かを、暖房のある部屋の温度を例に確かめました。現実側では31分の時点で窓が開き、熱が逃げやすくなります。仮想側のモデルは、窓が開いたことを知りません。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import random
random.seed(0)
OUT, HEAT = 10.0, 3.0            # 外気温、暖房が1分で上げる温度の係数
def step(t, k, on): return t - k * (t - OUT) + (HEAT * 0.2 if on else 0)

def run(update):
    real, twin = 20.0, 20.0
    k_real, k_twin = 0.020, 0.020 # 熱の逃げやすさ（窓が開くと大きくなる）
    err = []
    for m in range(1, 121):
        if m == 31: k_real = 0.035          # 31分に窓が開く（モデルは知らない）
        on = real < 21
        before = twin
        real = step(real, k_real, on)
        twin = step(twin, k_twin, on)
        sensor = real + random.gauss(0, 0.05) # センサーの誤差
        if update and m % 5 == 0:            # 5分ごとに現実の値を取り込む
            gap = twin - sensor
            k_twin += 0.05 * gap / max(before - OUT, 1)
            twin = sensor
        err.append(abs(real - twin))
    return real, twin, k_twin, sum(err[30:]) / 90, max(err)
for u in (False, True):
    r, t, k, e, mx = run(u)
    print("同期あり" if u else "同期なし", f"現実{r:.2f}℃ 仮想{t:.2f}℃ 係数{k:.4f} 平均誤差{e:.2f}℃ 最大{mx:.2f}℃")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は次のとおりです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`同期なし 現実21.01℃ 仮想27.87℃ 係数0.0200 平均誤差4.45℃ 最大6.86℃
同期あり 現実21.01℃ 仮想21.07℃ 係数0.0346 平均誤差0.10℃ 最大0.62℃`}</code></pre>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">条件</th><th className="border border-slate-200 px-3 py-2 text-right">120分時点の現実側</th><th className="border border-slate-200 px-3 py-2 text-right">120分時点の仮想側</th><th className="border border-slate-200 px-3 py-2 text-right">31分以降の平均のずれ</th><th className="border border-slate-200 px-3 py-2 text-right">最大のずれ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">同期なし（通常のシミュレーション）</td><td className="border border-slate-200 px-3 py-2 text-right">21.01℃</td><td className="border border-slate-200 px-3 py-2 text-right">27.87℃</td><td className="border border-slate-200 px-3 py-2 text-right">4.45℃</td><td className="border border-slate-200 px-3 py-2 text-right">6.86℃</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">5分ごとに同期</td><td className="border border-slate-200 px-3 py-2 text-right">21.01℃</td><td className="border border-slate-200 px-3 py-2 text-right">21.07℃</td><td className="border border-slate-200 px-3 py-2 text-right">0.10℃</td><td className="border border-slate-200 px-3 py-2 text-right">0.62℃</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実測（Python 3.9.6、乱数の種は0に固定）。現実側もプログラムで作った模擬の部屋です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同期をしない場合、最初に決めた条件のまま計算を続けるため、窓が開いたあとの変化を反映できません。同期をする場合は、測った温度とのずれから、熱の逃げやすさの係数を0.0200から0.0346に直しています。実際に設定した値は0.035です。測定値を取り込むだけでなく、モデル自体を直すことで、窓が開いたという変化を数値から推定できています。
          </p>
        </section>

        <section id="case" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デジタルツインの活用例</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>都市計画</strong>：国土交通省のPLATEAUは、3D都市モデルの整備、活用、オープンデータ化を進めています。2021年度の全国56都市から始まり、公式サイトでは2025年度末に約300都市まで拡大する予定と案内されています</li>
            <li><strong>防災</strong>：静岡県のVIRTUAL SHIZUOKAは、県内の地形や建物を点群データとして取得し、公開しています。2021年7月の熱海市の土砂災害では、被害状況の早期把握と2次災害の防止に活用されました</li>
            <li><strong>農業</strong>：栽培環境を仮想空間に再現し、環境の設計や遠隔での栽培指導に使う取り組みがあります</li>
            <li><strong>製造業</strong>：航空産業や製造ラインから活用が始まりました。設備の監視、人員や機器の配置の検討、試作品を作る前の検証などに使われます</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国土交通省PLATEAU公式サイト、総務省「令和5年版情報通信白書」。</p>
        </section>

        <section id="merit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">メリットと課題</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の白書は、機器や人員の配置の最適化、物理的な検証にかかる時間の削減、大地震などめったに起きない現象の再現といった利点を挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、導入する際は次の点が課題になります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>データの取得と維持</strong>：センサーの設置、通信、故障時の対応に費用と手間がかかります</li>
            <li><strong>モデルの正確さ</strong>：前の実験のように、現実の変化を取り込めなければ、予測は現実から離れていきます</li>
            <li><strong>セキュリティ</strong>：現実の設備とつながるため、攻撃を受けた場合の影響が現実側に及ぶおそれがあります。NIST IR 8356も、デジタルツインのセキュリティと信頼性を主題にした文書です</li>
            <li><strong>目的の設定</strong>：何を判断するために使うのかが決まっていないと、必要な精度や更新の間隔を決められません</li>
          </ul>
        </section>

        <section id="market" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">市場規模の予測</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の情報通信白書には、世界の市場規模について複数の民間調査が引用されています。調査会社と対象の範囲が違うため、互いに比べることはできません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">掲載された白書</th><th className="border border-slate-200 px-3 py-2 text-left">調査の出典</th><th className="border border-slate-200 px-3 py-2 text-left">予測</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和5年版</td><td className="border border-slate-200 px-3 py-2">Statista（BIS Research）</td><td className="border border-slate-200 px-3 py-2">2020年 2,830億円 → 2025年 3兆9,142億円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年版</td><td className="border border-slate-200 px-3 py-2">SDKI</td><td className="border border-slate-200 px-3 py-2">2022年 99億ドル → 2035年 6,255億ドル（約63倍）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">いずれも予測値です。実績として扱わないようご注意ください。</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デジタルツインに関わる仕事と必要な知識</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            デジタルツインは複数の技術を組み合わせるため、担当する部分によって必要な知識が変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">担当する部分</th><th className="border border-slate-200 px-3 py-2 text-left">必要な知識の例</th><th className="border border-slate-200 px-3 py-2 text-left">関連記事</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">データの収集</td><td className="border border-slate-200 px-3 py-2">センサー、組み込み、通信</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニア</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データの基盤</td><td className="border border-slate-200 px-3 py-2">クラウド、データベース、時系列データの処理</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/data-engineer/" className="text-blue-600 hover:underline">データエンジニア</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">モデルと予測</td><td className="border border-slate-200 px-3 py-2">統計、機械学習、対象分野の物理や業務の知識</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティスト</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">画面と3D表示</td><td className="border border-slate-200 px-3 py-2">3Dエンジン、GIS、Web開発</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/unreal-engine/" className="text-blue-600 hover:underline">Unreal Engineとは</Link></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票に「デジタルツイン」とある場合は、3D表示の開発なのか、データの収集やモデルの開発まで含むのかを確認すると、業務の内容を把握しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省「令和6年版 情報通信白書」デジタルツイン：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd217530.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd217530.html</a></li>
            <li>総務省「令和6年版 情報通信白書」仮想空間（メタバース・デジタルツイン）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd132100.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd132100.html</a></li>
            <li>総務省「令和5年版 情報通信白書」デジタルツイン（活用例）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r05/html/nd131220.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r05/html/nd131220.html</a></li>
            <li>総務省「令和5年版 情報通信白書」デジタルツイン（市場規模）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r05/html/nd247530.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r05/html/nd247530.html</a></li>
            <li>国土交通省 PLATEAU「PLATEAUとは」：<a href="https://www.mlit.go.jp/plateau/about/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/plateau/about/</a></li>
            <li>国土交通省 PLATEAU「Open Data」：<a href="https://www.mlit.go.jp/plateau/open-data/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/plateau/open-data/</a></li>
            <li>NIST IR 8356「Security and Trust Considerations for Digital Twin Technology」：<a href="https://csrc.nist.gov/pubs/ir/8356/final" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://csrc.nist.gov/pubs/ir/8356/final</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "サイバーフィジカルシステムとは", href: "/knowledge/cyber-physical-system/" },
              { name: "IoTとは", href: "/knowledge/iot/" },
              { name: "メタバースとは", href: "/knowledge/metaverse/" },
              { name: "Society 5.0とは", href: "/knowledge/society5/" },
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
