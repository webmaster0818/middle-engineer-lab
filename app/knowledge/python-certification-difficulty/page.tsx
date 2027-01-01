import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Python資格の難易度は？6試験を合格率・出題範囲・受験料で比較【2027年】";
const DESCRIPTION =
  "Python資格の難易度を、Pythonエンジニア育成推進協会の6試験で比較します。公表された合格率（基礎76.0％、データ分析81.5％、実践48.6％）、1問あたりの時間、得点源になる章の集計、目的別の受験順を整理しました。";
const URL = "/knowledge/python-certification-difficulty/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "6試験の難易度・合格率・受験料の比較" },
  { id: "time", label: "試験時間と、1問に使える時間" },
  { id: "scope", label: "得点源になる章を出題数から集計" },
  { id: "sample", label: "公式の例題で見る実践試験の難しさ" },
  { id: "choose", label: "目的別の受験順" },
  { id: "career", label: "転職で資格をどう使うか" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Python資格は、未経験でも合格できますか？",
    a: "協会の2024年3月の公表では、基礎試験の合格率は76.0％、Pythonの業務未経験の割合は36.8％でした。業務未経験の人だけの合格率は公表されていません。協会は、未経験者にはまず入門書を読むことを勧めています。",
  },
  {
    q: "基礎試験とデータ分析試験は、どちらを先に受けるべきですか？",
    a: "Pythonの文法をこれから学ぶ場合は基礎試験、NumPyやpandasを使った分析が目的の場合はデータ分析試験が候補です。協会の例では、機械学習エンジニアとデータアナリストにはデータ分析試験からの順番が示されています。",
  },
  {
    q: "実践試験の出題範囲は変わりましたか？",
    a: "2026年12月1日に、主教材が改訂新版「Python実践レシピ」に変わり、出題範囲も新しい教材に合わせて変更されました。古い教材で学習している場合は、公式ページで除外範囲を確認してください。",
  },
  {
    q: "勉強時間はどのくらい必要ですか？",
    a: "今回確認した協会のページには、学習時間の目安がありません。経験による差も大きいため、無料の模擬試験を先に受け、正答率70％との差から計画を立てる方法が確実です。",
  },
];

export default function PythonCertificationDifficultyPage() {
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
          { name: "Python資格の難易度" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Python資格の難易度は？6試験を合格率・出題範囲・受験料で比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Python資格の難易度</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Pythonエンジニア育成推進協会の試験では、公表された合格率が最も低いのは実践試験（48.6％）です。基礎試験は76.0％、データ分析試験は81.5％で、初めて受ける場合はこの2つのどちらかが目安になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・合格率は、協会が2024年3月14日に公表した値です。その後の値は、確認した公式ページには見当たりませんでした</li>
              <li>・有料の5試験は、いずれも40問の選択式で、正答率70％（28問）が合格ラインです</li>
              <li>・基礎試験では、5つの章だけで40問中30問が出題されます（当サイト集計）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonの民間資格には複数の種類があります。本記事では、一般社団法人Pythonエンジニア育成推進協会が案内する試験のうち、同協会の6試験を比べます。言語そのものの説明は<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "一般社団法人Pythonエンジニア育成推進協会の試験案内と2024年3月14日の公表資料",
            "出題数の集計と例題の実行は当サイト（2027年1月2日）",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">6試験の難易度・合格率・受験料の比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">試験</th><th className="border border-slate-200 px-2 py-2 text-left">協会の位置づけ</th><th className="border border-slate-200 px-2 py-2 text-right">合格率</th><th className="border border-slate-200 px-2 py-2 text-right">受験料（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">PythonZen & PEP 8 検定試験</td><td className="border border-slate-200 px-2 py-2">参考知識</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">公表なし</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">無料</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">認定入門試験</td><td className="border border-slate-200 px-2 py-2">基礎レベル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">公表なし</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">6,600円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">認定基礎試験</td><td className="border border-slate-200 px-2 py-2">基礎レベル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">76.0％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,000円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">認定データ分析試験</td><td className="border border-slate-200 px-2 py-2">基礎レベル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">81.5％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,000円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">認定実践試験</td><td className="border border-slate-200 px-2 py-2">実践レベル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">48.6％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13,200円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">認定データ分析実践試験</td><td className="border border-slate-200 px-2 py-2">実践レベル</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">公表なし</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13,200円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：協会の<a href="https://www.pythonic-exam.com/exam" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">試験一覧</a>、<a href="https://www.pythonic-exam.com/skillmap" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">スキルマップ</a>、<a href="https://www.pythonic-exam.com/archives/7533" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2024年3月14日の公表</a>。入門試験以外の税込額は、税別の受験料に消費税10％を加えた当サイトの計算です。合格率の対象期間は、公表資料に書かれていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学割の受験料は、有料の5試験とも一般の半額です。有料の試験は全国の試験会場のコンピューターで受け、通年で受験できます。ただし、入門試験は年に数回の実施です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">合格率だけでは難易度を比べられない理由</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            データ分析試験の合格率は、基礎試験より5.5ポイント高くなっています。協会は、データ分析試験では企業や部門での一括受験の比率が多いことを特徴に挙げています。受験する人の準備の程度が違うため、合格率が高い試験ほど内容がやさしいとは言い切れません。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">試験</th><th className="border border-slate-200 px-2 py-2 text-right">合格率</th><th className="border border-slate-200 px-2 py-2 text-right">業務未経験の割合</th><th className="border border-slate-200 px-2 py-2 text-right">資格手当ありの割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">基礎</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">76.0％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">36.8％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">27.6％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">データ分析</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">81.5％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">62.2％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">62.2％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">実践</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">48.6％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">38.6％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">45.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">協会の2024年3月14日の公表値です。「業務未経験」はPythonの業務経験がないことを指します。調査の対象人数と方法は、公表資料に書かれていません。</p>
        </section>

        <section id="time" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">試験時間と、1問に使える時間</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">試験</th><th className="border border-slate-200 px-2 py-2 text-right">時間</th><th className="border border-slate-200 px-2 py-2 text-right">問題数</th><th className="border border-slate-200 px-2 py-2 text-right">1問あたり</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">入門</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">60分</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">40問</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">90秒</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">基礎</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">60分</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">40問</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">90秒</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">実践</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">75分</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">40問</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">112.5秒</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">データ分析実践</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">75分</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">40問</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">112.5秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">1問あたりの時間は、試験時間を問題数で割った当サイトの計算です。データ分析試験の時間は、今回確認したページに記載がないため、表に含めていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実践レベルの試験は、1問あたりの時間が基礎試験より22.5秒長くなります。どちらも、合格ラインは40問中28問で変わりません。
          </p>
        </section>

        <section id="scope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">得点源になる章を出題数から集計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会は、章ごとの出題数を公開しています。当サイトが、出題数の多い章を集計した結果は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">試験</th><th className="border border-slate-200 px-2 py-2 text-left">出題数の多い範囲</th><th className="border border-slate-200 px-2 py-2 text-right">合計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">基礎</td><td className="border border-slate-200 px-2 py-2">制御構造9、データ構造7、入門編6、例外4、標準ライブラリ4</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">30問</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">データ分析</td><td className="border border-slate-200 px-2 py-2">scikit-learn 8、pandas 7、NumPy 6、Matplotlib 6</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">27問</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">実践</td><td className="border border-slate-200 px-2 py-2">言語仕様7、データ型とアルゴリズム5、テキスト処理4、クラス3、テスト3</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">22問</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">データ分析実践</td><td className="border border-slate-200 px-2 py-2">データの評価8、データの種類と読み込み7、表形式データの加工6</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">21問</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">実践試験は、2026年12月1日に変更された後の出題範囲です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            合格に必要なのは28問です。基礎試験は、5つの章を確実に解ければ28問に届く計算です。データ分析試験は、4つのライブラリで27問を占めますが、全問正解でも1問足りません。数学の基礎（6問）やPythonの環境（5問）も学習する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実践試験は、出題が15の章に分かれています。上位5章を合わせても22問で、残りを1問から2問ずつの章で補うことになります。範囲の広さが、難しさの一因と考えられます。
          </p>
        </section>

        <section id="sample" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式の例題で見る実践試験の難しさ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会は<a href="https://www.pythonic-exam.com/exam/jissen" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">実践試験のページ</a>で例題を公開しています。例題1は、リスト<code className="bg-slate-100 px-1 rounded text-sm">li = [5, 1, 2, 3]</code>を大きい順に表示するコードを選ぶ問題です。当サイトが4つの選択肢を実行した結果は、次のとおりでした。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">選択肢のコード</th><th className="border border-slate-200 px-2 py-2 text-left">表示された内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">print(reversed(li))</code></td><td className="border border-slate-200 px-2 py-2">並べ替え用のオブジェクトの情報（リストではない）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">print(sorted(li, reverse=True))</code></td><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">[5, 3, 2, 1]</code>（正解）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">print(li.sort(reverse=True))</code></td><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">None</code></td></tr>
                <tr><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">print(li.reverse())</code></td><td className="border border-slate-200 px-2 py-2"><code className="bg-slate-100 px-1 rounded text-sm">None</code></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">Python 3.9.6で2027年1月2日に実行しました。選択肢ごとにリストを作り直しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <code className="bg-slate-100 px-1 rounded text-sm">sort</code>はリスト自体を並べ替え、結果を返しません。一方、<code className="bg-slate-100 px-1 rounded text-sm">sorted</code>は並べ替えた新しいリストを返します。普段は実行して確かめれば済む違いを、実行せずに判断できるかが問われます。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">目的別の受験順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">目指す仕事</th><th className="border border-slate-200 px-2 py-2 text-left">協会が示す受験順の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">Webエンジニア</td><td className="border border-slate-200 px-2 py-2">入門 → 基礎 → 実践</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">IoTエンジニア</td><td className="border border-slate-200 px-2 py-2">基礎 → 実践</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">AIエンジニア</td><td className="border border-slate-200 px-2 py-2">入門 → 基礎 → データ分析 → データ分析実践</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">機械学習エンジニア、データアナリスト</td><td className="border border-slate-200 px-2 py-2">データ分析 → データ分析実践</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：協会の<a href="https://www.pythonic-exam.com/skillmap" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">スキルマップ</a>。協会も「あくまで例」としています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ほかの言語でプログラミングの経験がある場合は、入門試験を省き、基礎試験から始める方法があります。入門試験は、高校の「情報Ⅰ」に対応した教材から出題され、情報社会やネットワークの問題も含むためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            基礎試験とデータ分析試験は、ITスキル標準（ITSS）のキャリアフレームワークと認定試験・資格とのマップで、レベル1に掲載されています。協会は、実践レベルの試験をレベル2で申請中と説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職で資格をどう使うか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            資格は、基本的な文法を学んだことを示す材料になります。一方、業務でPythonを使えるかどうかは、資格だけでは伝わりません。応募書類では、作ったプログラムや、仕事で自動化した内容と組み合わせて書くことを当サイトでは勧めます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>Pythonの経験が浅い場合：基礎試験と、小さな自作プログラムを組み合わせる</li>
            <li>データ分析の仕事を目指す場合：データ分析試験と、公開データを使った分析例を組み合わせる</li>
            <li>すでに業務で使っている場合：実践試験より、担当した範囲や改善の結果を先に書く</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonを使う仕事と年収の考え方は<Link href="/skill/python/" className="text-blue-600 hover:underline">Pythonエンジニアの転職ガイド</Link>、AI分野の資格は<Link href="/knowledge/ai-certifications/" className="text-blue-600 hover:underline">AI資格の比較</Link>で説明しています。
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
            <li>Pythonエンジニア育成推進協会「試験一覧」：<a href="https://www.pythonic-exam.com/exam" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/exam</a></li>
            <li>同「スキルマップ/受験ステップ」：<a href="https://www.pythonic-exam.com/skillmap" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/skillmap</a></li>
            <li>同「認定入門試験」：<a href="https://www.pythonic-exam.com/exam/entry" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/exam/entry</a></li>
            <li>同「認定基礎試験」：<a href="https://www.pythonic-exam.com/exam/basic" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/exam/basic</a></li>
            <li>同「認定データ分析試験」：<a href="https://www.pythonic-exam.com/exam/analyist" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/exam/analyist</a></li>
            <li>同「認定実践試験」：<a href="https://www.pythonic-exam.com/exam/jissen" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/exam/jissen</a></li>
            <li>同「認定データ分析実践試験」：<a href="https://www.pythonic-exam.com/exam/cpda" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/exam/cpda</a></li>
            <li>同「累計受験者数と合格率の公表」（2024年3月14日）：<a href="https://www.pythonic-exam.com/archives/7533" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pythonic-exam.com/archives/7533</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Pythonエンジニアの転職ガイド", href: "/skill/python/" },
              { name: "AI資格の比較", href: "/knowledge/ai-certifications/" },
              { name: "プログラミングに数学は必要か", href: "/knowledge/programming-math/" },
              { name: "スクリプト言語とは", href: "/knowledge/script-language/" },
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
