import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "マルチエージェント強化学習とは？1体の強化学習との違いと難しさを、Pythonの実測結果で解説【2027年】";
const DESCRIPTION =
  "マルチエージェント強化学習の意味と、協調・競争・混合の3つの種類、代表的な手法を整理します。2体の協調ゲームとじゃんけんをPythonで学習させ、別々に学ぶと最善の結果に届かない様子を実測結果で示します。";
const URL = "/knowledge/multi-agent-reinforcement-learning/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "1体の強化学習との違い" },
  { id: "types", label: "3つの種類と、使われる場面" },
  { id: "coop", label: "実験1：別々に学ぶと、最善の協力にたどり着けない" },
  { id: "compete", label: "実験2：相手も学習すると、正解が変わり続ける" },
  { id: "methods", label: "代表的な手法" },
  { id: "start", label: "学び方と、仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "マルチエージェント強化学習とマルチエージェントシステムの違いは何ですか？",
    a: "マルチエージェントシステムは、複数の主体が関わるシステム全般を指します。規則をあらかじめ決めて動かすものも含みます。マルチエージェント強化学習は、その行動を報酬から学習する方法です。",
  },
  {
    q: "エージェントごとに別々に学習させてはいけませんか？",
    a: "使えないわけではありません。仕組みが単純で、比較の基準としても使われます。ただし、当サイトの実験1のように、協力が必要な課題で最善の結果に届かない場合があります。",
  },
  {
    q: "自己対戦（セルフプレイ）とは何ですか？",
    a: "自分自身や、過去の自分を相手にして学習する方法です。対戦相手を人が用意しなくても、相手の強さを少しずつ上げながら学習できます。",
  },
  {
    q: "学ぶために必要な数学は何ですか？",
    a: "確率と期待値が基本です。複数の主体の利害を扱うため、ゲーム理論の初歩も役立ちます。深層学習を組み合わせる手法では、線形代数と微分も使います。",
  },
];

export default function MultiAgentReinforcementLearningPage() {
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
          { name: "マルチエージェント強化学習とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">マルチエージェント強化学習とは？1体の強化学習との違いと難しさを、Pythonの実測結果で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】マルチエージェント強化学習とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>マルチエージェント強化学習（MARL）は、複数のエージェント（行動を決める主体）が、同じ環境の中で試行錯誤しながら、よりよい行動を学ぶ方法です。ほかのエージェントも学習して行動を変えるため、1体だけの強化学習より難しくなります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・関係によって、協調・競争・混合の3つに分けられます</li>
              <li>・当サイトの実験では、2体が別々に学習すると200回とも最善の組み合わせに届かず、組み合わせで学習すると200回とも届きました</li>
              <li>・エージェントが増えると、行動の組み合わせは掛け算で増えます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            強化学習の基本と、1体の場合の学習の例は<Link href="/knowledge/deep-reinforcement-learning/" className="text-blue-600 hover:underline">深層強化学習とは</Link>で説明しています。本記事では、エージェントが2体以上になると何が変わるかを説明します。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "MADDPG・QMIX・VDN・OpenAI Fiveの論文（arXiv）",
            "教科書「Multi-Agent Reinforcement Learning」公式サイト、PettingZoo公式資料",
            "2つの実験は、当サイトがPython 3.9.6・NumPy 2.0.2で2027年1月1日に実行",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">1体の強化学習との違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">1体の強化学習</th><th className="border border-slate-200 px-3 py-2 text-left">マルチエージェント強化学習</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">環境の変化</td><td className="border border-slate-200 px-3 py-2">同じ状態で同じ行動をしたときの規則は、通常は変わりません</td><td className="border border-slate-200 px-3 py-2">ほかのエージェントの学習によって、結果の出方が変わります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">得点（報酬）</td><td className="border border-slate-200 px-3 py-2">1体の得点を最大にします</td><td className="border border-slate-200 px-3 py-2">全体で共有する場合と、別々の場合があります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">行動の数</td><td className="border border-slate-200 px-3 py-2">1体分の選択肢だけです</td><td className="border border-slate-200 px-3 py-2">全員の選択肢の組み合わせを考える必要があります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">見える情報</td><td className="border border-slate-200 px-3 py-2">全体が見える設定も多くあります</td><td className="border border-slate-200 px-3 py-2">自分の周囲だけが見える設定が多くなります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">論文と教科書をもとに、当サイトで整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1体あたり5種類の行動がある場合、組み合わせは2体で25通り、3体で125通り、10体では約977万通り（5の10乗）になります。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">3つの種類と、使われる場面</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">関係</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">協調</td><td className="border border-slate-200 px-3 py-2">全員で同じ目標を目指します</td><td className="border border-slate-200 px-3 py-2">倉庫の複数のロボット、信号の連携</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">競争</td><td className="border border-slate-200 px-3 py-2">一方の得点が、もう一方の損失になります</td><td className="border border-slate-200 px-3 py-2">囲碁、じゃんけん、対戦ゲーム</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">混合</td><td className="border border-slate-200 px-3 py-2">協力と競争の両方があります</td><td className="border border-slate-200 px-3 py-2">チーム対抗のゲーム、自動運転車どうしの譲り合い</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            この3つの区分は、<a href="https://arxiv.org/abs/1911.10635" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">理論をまとめた解説論文</a>でも使われています。例は理解のために当サイトが挙げたもので、実用化の状況を示すものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            代表的な成果に、5対5の対戦ゲーム「Dota 2」を学習したOpenAI Fiveがあります。<a href="https://arxiv.org/abs/1912.06680" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">論文</a>によると、自分自身との対戦を含む学習を10か月続け、2019年4月13日に世界王者のチームに勝利しました。
          </p>
        </section>

        <section id="coop" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実験1：別々に学ぶと、最善の協力にたどり着けない</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2体のエージェントが、それぞれ3つの行動から同時に1つを選び、次の得点を共有するゲームを用意しました。「climbing game」として知られる、協調学習の例題と同じ配点です。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left"></th><th className="border border-slate-200 px-2 py-2 text-right">相手がA</th><th className="border border-slate-200 px-2 py-2 text-right">相手がB</th><th className="border border-slate-200 px-2 py-2 text-right">相手がC</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">自分がA</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap"><strong>11</strong></td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">−30</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">自分がB</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">−30</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">7</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">6</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">自分がC</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">5</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            最善は、2体ともAを選ぶ11点です。ただし、片方だけがAを選ぶと、0点か−30点になります。5,000回の試行を1回の学習とし、乱数を変えて200回学習させました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">学習の方法</th><th className="border border-slate-200 px-3 py-2 text-left">最後に選んだ組み合わせ</th><th className="border border-slate-200 px-3 py-2 text-left">平均得点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">別々に学習（相手の行動を見ない）</td><td className="border border-slate-200 px-3 py-2">CとC（5点）が184回、BとC（6点）が16回</td><td className="border border-slate-200 px-3 py-2">5.08</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組み合わせで学習</td><td className="border border-slate-200 px-3 py-2">AとA（11点）が200回</td><td className="border border-slate-200 px-3 py-2">11.00</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            別々に学習した場合、最善の11点には一度も届きませんでした。学習の初めは相手がほぼ無作為に行動するため、Aを選んだときの平均は約−6点になります。そこで2体ともAを避け、失敗の少ない行動に落ち着いたと考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            中心になるコードは次のとおりです。違いは、表を「自分の行動」で作るか、「2体の行動の組み合わせ」で作るかだけです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# 別々に学習：相手の行動を見ずに更新
q1[x] += a * (r - q1[x])
q2[y] += a * (r - q2[y])

# 組み合わせで学習：2体の行動の組で更新
q[x, y] += a * (r - q[x, y])`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">学習率0.1。無作為に行動する割合は、前半の約2,500回で100％から5％まで下げ、その後は5％に固定しました。この設定での結果であり、別の設定では割合が変わります。</p>
        </section>

        <section id="compete" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実験2：相手も学習すると、正解が変わり続ける</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次に、じゃんけんを学習させました。勝ちを1点、負けを−1点とし、2万回の対戦を、乱数を変えて20回繰り返しています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">相手</th><th className="border border-slate-200 px-3 py-2 text-left">最善と判断した手が変わった回数</th><th className="border border-slate-200 px-3 py-2 text-left">平均得点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">いつもグーを出す</td><td className="border border-slate-200 px-3 py-2">0回</td><td className="border border-slate-200 px-3 py-2">0.90</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同じ方法で学習する</td><td className="border border-slate-200 px-3 py-2">平均360回（317〜420回）</td><td className="border border-slate-200 px-3 py-2">0.00</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">後半の1万回の対戦を集計しました。どちらのエージェントも、10％の割合で無作為に手を選びます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            相手が変わらなければ、「パーを出す」という答えに落ち着きます。相手も学習すると、パーを覚えた後に相手がチョキを覚え、さらにグーへ変えるという動きが続きました。このように、環境の性質が学習中に変わることを「非定常性」と呼びます。<a href="https://arxiv.org/abs/1706.02275" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MADDPGの論文</a>も、従来のQ学習をそのまま使うことが難しい理由として挙げています。
          </p>
        </section>

        <section id="methods" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代表的な手法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            実験1の「組み合わせで学習」は、エージェントが増えると表が大きくなりすぎます。そのため、学習中は全体の情報を使い、実行するときは各自が見える情報だけで行動する「集中学習・分散実行」という考え方がよく使われます。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-left">考え方</th><th className="border border-slate-200 px-3 py-2 text-left">主な対象</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">独立学習</td><td className="border border-slate-200 px-3 py-2">各エージェントが、ほかを環境の一部とみなして学びます</td><td className="border border-slate-200 px-3 py-2">比較の基準、単純な課題</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://arxiv.org/abs/1706.05296" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">VDN</a>（2017年）</td><td className="border border-slate-200 px-3 py-2">全体の価値を、各エージェントの価値の合計として学びます</td><td className="border border-slate-200 px-3 py-2">協調</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://arxiv.org/abs/1803.11485" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">QMIX</a>（2018年）</td><td className="border border-slate-200 px-3 py-2">合計より複雑な組み合わせ方を使い、各自の判断と全体の最善をそろえます</td><td className="border border-slate-200 px-3 py-2">協調</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://arxiv.org/abs/1706.02275" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MADDPG</a>（2017年）</td><td className="border border-slate-200 px-3 py-2">行動を評価する側だけが、ほかのエージェントの行動も参照します</td><td className="border border-slate-200 px-3 py-2">協調・競争・混合</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">年は、arXivに最初に公開された年です。</p>
        </section>

        <section id="start" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学び方と、仕事との関係</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>1体の強化学習で、行動・報酬・Q学習の意味を理解する</li>
            <li>本記事のような小さな表のゲームで、複数になったときの変化を確かめる</li>
            <li>公開されている環境で、既存の手法を動かして比較する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            複数のエージェントに対応した環境には、Pythonの<a href="https://pettingzoo.farama.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">PettingZoo</a>があります。MIT Pressから2024年に出版された<a href="https://www.marl-book.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">教科書</a>は、著者の公式サイトでPDFが無料公開されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、近年は、大規模言語モデルを使った複数のAIに作業を分担させる仕組みも「マルチエージェント」と呼ばれます。多くは、指示文やプログラムで役割を決めるもので、報酬から学ぶマルチエージェント強化学習とは別の技術です。求人票や資料では、どちらを指すかを確認してください。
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
            <li>Lowe ほか「Multi-Agent Actor-Critic for Mixed Cooperative-Competitive Environments」：<a href="https://arxiv.org/abs/1706.02275" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1706.02275</a></li>
            <li>Rashid ほか「QMIX」：<a href="https://arxiv.org/abs/1803.11485" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1803.11485</a></li>
            <li>Sunehag ほか「Value-Decomposition Networks」：<a href="https://arxiv.org/abs/1706.05296" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1706.05296</a></li>
            <li>OpenAI「Dota 2 with Large Scale Deep Reinforcement Learning」：<a href="https://arxiv.org/abs/1912.06680" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1912.06680</a></li>
            <li>Zhang ほか「Multi-Agent Reinforcement Learning: A Selective Overview」：<a href="https://arxiv.org/abs/1911.10635" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1911.10635</a></li>
            <li>Multi-Agent Reinforcement Learning（教科書の公式サイト）：<a href="https://www.marl-book.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.marl-book.com/</a></li>
            <li>PettingZoo：<a href="https://pettingzoo.farama.org/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pettingzoo.farama.org/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "深層強化学習とは", href: "/knowledge/deep-reinforcement-learning/" },
              { name: "機械学習の入門", href: "/knowledge/machine-learning-basics/" },
              { name: "プログラミングで使う線形代数", href: "/knowledge/linear-algebra-programming/" },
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
