import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "XAI（説明可能なAI）とは？意味と代表的な手法を、解約予測モデルの実測結果で解説【2027年】";
const DESCRIPTION =
  "XAI（説明可能なAI）の意味と、並べ替え重要度・SHAP・LIME・決定木の違いを説明します。人工データの解約予測モデルを使い、データの混入を見つける例、1件の予測を分解する例、重要度の読み間違いの例を示します。";
const URL = "/knowledge/explainable-ai/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "XAIの意味と、求められる理由" },
  { id: "methods", label: "代表的な手法の比較" },
  { id: "leak", label: "実験1：高い正解率の理由を調べ、問題を見つける" },
  { id: "local", label: "実験2：1件の予測を、項目ごとの影響に分ける" },
  { id: "pitfall", label: "実験3：似た項目があると、重要度が低く見える" },
  { id: "simple", label: "初めから読み取れるモデルを使う選択肢" },
  { id: "work", label: "仕事で使うときの確認項目" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "XAIは何の略ですか？",
    a: "Explainable AI（説明可能なAI）の略です。AIの予測や判断の理由を、人が理解できるようにする技術や取り組みを指します。",
  },
  {
    q: "SHAPとLIMEの違いは何ですか？",
    a: "どちらも1件の予測を説明できます。LIMEは、予測した点の近くだけを簡単なモデルで近似します。SHAPは、ゲーム理論のシャープレイ値をもとに、予測を項目ごとの影響に分けます。",
  },
  {
    q: "ChatGPTのような生成AIの理由も説明できますか？",
    a: "本記事の手法は、表形式のデータを使う予測モデルを主な対象としています。生成AIに理由を尋ねると文章で答えますが、その文章が実際の内部の計算を示すとは限りません。",
  },
  {
    q: "説明があれば、そのAIは信頼できますか？",
    a: "説明は、点検するための材料の1つです。データの偏りや、予測の精度、運用後の変化も合わせて確認する必要があります。",
  },
];

export default function ExplainableAiPage() {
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
          { name: "XAI（説明可能なAI）とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">XAI（説明可能なAI）とは？意味と代表的な手法を、解約予測モデルの実測結果で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】XAI（説明可能なAI）とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>XAI（Explainable AI、説明可能なAI）は、AIがなぜその予測や判断を出したのかを、人が理解できるようにする技術や取り組みです。モデルの誤りを見つける、利用者に理由を伝える、判断の妥当性を点検する、といった目的で使われます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・方法は、初めから読み取れるモデルを使う方法と、学習したモデルを後から説明する方法に分けられます</li>
              <li>・当サイトの実験では、正解率94.5％のモデルが、予測に使えない記録に頼っていたことを見つけられました</li>
              <li>・説明の結果は、原因と結果の関係を示すものではありません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の実験には、当サイトが作成した人工の顧客データ2,000件を使っています。実在する会社や顧客のデータではありません。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "DARPA（XAIプログラム）、総務省・経済産業省「AI事業者ガイドライン（第1.2版）」",
            "scikit-learn公式資料、LIME・SHAPほかの論文（arXiv）",
            "3つの実験は、当サイトが人工データを作成し、Python 3.9.6・scikit-learn 1.6.1で2027年1月1日に実行",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">XAIの意味と、求められる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            XAIという言葉は、米国の国防高等研究計画局（DARPA）の<a href="https://www.darpa.mil/research/programs/explainable-artificial-intelligence" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">研究プログラム</a>の名前としても知られています。このプログラムは、予測の精度を高く保ちながら説明しやすいモデルを作ることと、利用者がAIを理解し、適切に信頼し、管理できるようにすることを目標に掲げました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本の<a href="https://www.soumu.go.jp/main_content/001064279.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">AI事業者ガイドライン（第1.2版）</a>は、透明性の項目の中で、関係者に対する「説明可能性・解釈可能性の向上」を挙げています。同ガイドラインの注記は、米国NISTの整理として、次の3つの違いを紹介しています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">答えられること</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">透明性</td><td className="border border-slate-200 px-3 py-2">システムで何が起きたか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">説明可能性</td><td className="border border-slate-200 px-3 py-2">システムで、どのように決定がされたか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">解釈可能性</td><td className="border border-slate-200 px-3 py-2">なぜその決定がされたか（意味や文脈）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編（令和8年3月31日）の注43をもとに作成</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業や行政が行うAIの管理体制については、<Link href="/knowledge/ai-governance/" className="text-blue-600 hover:underline">AIガバナンスとは</Link>で説明しています。
          </p>
        </section>

        <section id="methods" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代表的な手法の比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-left">わかること</th><th className="border border-slate-200 px-3 py-2 text-left">注意する点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">決定木・線形モデル</td><td className="border border-slate-200 px-3 py-2">モデルの規則や係数を、そのまま読めます</td><td className="border border-slate-200 px-3 py-2">複雑な関係では、精度が下がる場合があります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://scikit-learn.org/stable/modules/permutation_importance.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">並べ替え重要度</a></td><td className="border border-slate-200 px-3 py-2">どの項目に、モデル全体が頼っているか</td><td className="border border-slate-200 px-3 py-2">似た項目があると、重要度が低く出ます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://scikit-learn.org/stable/modules/partial_dependence.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">部分依存プロット</a></td><td className="border border-slate-200 px-3 py-2">項目の値を変えたとき、予測が平均でどう変わるか</td><td className="border border-slate-200 px-3 py-2">実際には起こらない組み合わせも計算に含みます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://arxiv.org/abs/1602.04938" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LIME</a></td><td className="border border-slate-200 px-3 py-2">1件の予測の理由（近くだけを簡単なモデルで近似）</td><td className="border border-slate-200 px-3 py-2">周辺のデータの作り方で、結果が変わります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"><a href="https://arxiv.org/abs/1705.07874" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">SHAP</a></td><td className="border border-slate-200 px-3 py-2">1件の予測を、項目ごとの影響に分けた値</td><td className="border border-slate-200 px-3 py-2">項目が多いと計算が増えるため、近似が使われます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各手法の公式資料・論文をもとに、当サイトで整理しました。</p>
        </section>

        <section id="leak" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実験1：高い正解率の理由を調べ、問題を見つける</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            解約する顧客を予測するモデルを作りました。項目は、年齢、1か月の利用時間、問い合わせ回数、無関係な数値、解約手続きの記録の5つです。「解約手続きの記録」は、解約した後に付く情報なので、予測する時点では使えません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1,400件で学習し、残りの600件で確かめた結果が次の表です。重要度は、その項目の値を無作為に入れ替えたときに、正解率が何ポイント下がるかを示します。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">項目</th><th className="border border-slate-200 px-2 py-2 text-right">記録を含むモデル</th><th className="border border-slate-200 px-2 py-2 text-right">記録を除いたモデル</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-2 py-2">正解率</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">94.5％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">79.8％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">解約手続きの記録</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">30.4</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">—</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">問い合わせ回数</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">9.6</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">利用時間</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">3.8</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">年齢</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.3</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">無関係な数値</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.0</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">重要度の単位はポイントです。30回の入れ替えの平均。600件のうち75.0％は継続した顧客のため、全員を「継続」と答えた場合の正解率は75.0％です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            正解率だけを見ると、左のモデルが優れています。しかし重要度を見ると、解約手続きの記録だけに頼っており、実際の予測には使えないことがわかります。記録を除いたモデルは正解率が79.8％に下がりますが、問い合わせ回数と利用時間から判断しています。
          </p>
        </section>

        <section id="local" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実験2：1件の予測を、項目ごとの影響に分ける</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            記録を除いたモデルで、解約の確率が最も高かった顧客を調べました。利用時間は約34時間、問い合わせは7回、予測した確率は93.5％です。SHAPのもとになる「シャープレイ値」を、4項目のすべての組み合わせから計算しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">内訳</th><th className="border border-slate-200 px-3 py-2 text-right">確率への影響</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">基準（比較用の100件の平均）</td><td className="border border-slate-200 px-3 py-2 text-right">28.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">問い合わせ回数（7回）</td><td className="border border-slate-200 px-3 py-2 text-right">＋50.4ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用時間（約34時間）</td><td className="border border-slate-200 px-3 py-2 text-right">＋13.0ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">無関係な数値</td><td className="border border-slate-200 px-3 py-2 text-right">＋1.3ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年齢（55歳）</td><td className="border border-slate-200 px-3 py-2 text-right">＋0.5ポイント</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計（モデルの予測）</td><td className="border border-slate-200 px-3 py-2 text-right">93.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">四捨五入のため、表の値の合計は93.6になります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            基準の確率に各項目の影響を足すと、予測した確率に一致します。担当者へ「問い合わせの多さが主な理由です」と伝える材料になります。ただし、無関係な数値にも1.3ポイントの影響が付いており、小さな値まで意味があると考えるのは適切ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            項目の組み合わせは、10項目で1,024通り、30項目では約10億通りになります。そのため、実際のSHAPのツールでは、計算を減らす工夫や近似が使われます。
          </p>
        </section>

        <section id="pitfall" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実験3：似た項目があると、重要度が低く見える</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            記録を除いたモデルに、問い合わせ回数とまったく同じ内容の項目をもう1つ加えて、学習し直しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">項目</th><th className="border border-slate-200 px-2 py-2 text-right">加える前</th><th className="border border-slate-200 px-2 py-2 text-right">加えた後</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">問い合わせ回数</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">9.6</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">3.8</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">問い合わせ回数（複製）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">—</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">4.3</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">利用時間</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">3.8</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">4.2</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">正解率</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">79.8％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">80.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            問い合わせ回数の重要度は、9.6から3.8に下がりました。内容の重要さは変わっていません。一方を入れ替えても、もう一方から同じ情報を得られるためです。<a href="https://scikit-learn.org/stable/modules/permutation_importance.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">scikit-learnの公式資料</a>も、関連の強い項目がある場合の読み間違いに注意を促しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            重要度は「そのモデルが、どの項目に頼っているか」を示す値です。「問い合わせを減らせば解約が減る」といった原因と結果の関係は、この値だけでは判断できません。
          </p>
        </section>

        <section id="simple" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">初めから読み取れるモデルを使う選択肢</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じデータで、質問を2段階までにした決定木を作ると、正解率は78.5％でした。300本の木を使ったモデルとの差は、1.3ポイントです。規則は、次の1文で説明できます。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            問い合わせが3回以上で、利用時間が約54時間以下の顧客を「解約」と予測し、それ以外を「継続」と予測する
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            影響の大きい判断では、複雑なモデルを後から説明するより、初めから解釈できるモデルを使うべきだという<a href="https://arxiv.org/abs/1811.10154" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">論文</a>もあります。複雑なモデルを選ぶ前に、読み取れるモデルとの精度の差を確かめることをおすすめします。
          </p>
        </section>

        <section id="work" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仕事で使うときの確認項目</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>誰に、何のために説明するかを決める（開発者の点検、担当者の判断、利用者への通知など）</li>
            <li>予測する時点で手に入らない項目が混ざっていないかを確認する</li>
            <li>読み取れる単純なモデルと、精度を比べる</li>
            <li>説明の結果を、業務に詳しい担当者と確認する</li>
            <li>個別の説明が必要な判断では、人が見直す手順を用意する</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。業種によって、法令や業界の指針で必要な対応が異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらの手法は、モデルを作る<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティスト</Link>や<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニア</Link>の仕事に関わります。学習と評価の基本は<Link href="/knowledge/machine-learning-basics/" className="text-blue-600 hover:underline">機械学習の入門</Link>で説明しています。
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
            <li>DARPA「Explainable Artificial Intelligence」：<a href="https://www.darpa.mil/research/programs/explainable-artificial-intelligence" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.darpa.mil/research/programs/explainable-artificial-intelligence</a></li>
            <li>総務省・経済産業省「AI事業者ガイドライン（第1.2版）本編」：<a href="https://www.soumu.go.jp/main_content/001064279.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001064279.pdf</a></li>
            <li>scikit-learn「Permutation feature importance」：<a href="https://scikit-learn.org/stable/modules/permutation_importance.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/permutation_importance.html</a></li>
            <li>scikit-learn「Partial Dependence and ICE plots」：<a href="https://scikit-learn.org/stable/modules/partial_dependence.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/partial_dependence.html</a></li>
            <li>Ribeiro ほか（LIME）：<a href="https://arxiv.org/abs/1602.04938" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1602.04938</a></li>
            <li>Lundberg ほか（SHAP）：<a href="https://arxiv.org/abs/1705.07874" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1705.07874</a></li>
            <li>Rudin「Stop Explaining Black Box Machine Learning Models…」：<a href="https://arxiv.org/abs/1811.10154" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://arxiv.org/abs/1811.10154</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "機械学習の入門", href: "/knowledge/machine-learning-basics/" },
              { name: "AIガバナンスとは", href: "/knowledge/ai-governance/" },
              { name: "アンサンブル学習とは", href: "/knowledge/ensemble-learning/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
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
