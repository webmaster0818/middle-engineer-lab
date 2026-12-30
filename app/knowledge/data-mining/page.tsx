import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "データマイニングとは？代表的な手法と進め方を、54万行の購買データの分析例で解説【2026年】";
const DESCRIPTION =
  "データマイニングとは、大量のデータから、役に立つ規則や傾向を見つけ出す分析のことです。公開されている約54万行の購買データを使い、一緒に買われる商品と顧客の分類を実際に調べた結果をもとに解説します。";
const URL = "/knowledge/data-mining/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "統計・機械学習・BIとの違い" },
  { id: "methods", label: "代表的な3つの手法" },
  { id: "prepare", label: "分析例の準備：データの整理" },
  { id: "association", label: "分析例1：一緒に買われる商品を見つける" },
  { id: "cluster", label: "分析例2：顧客を4つのグループに分ける" },
  { id: "process", label: "データマイニングの進め方" },
  { id: "caution", label: "結果を使うときの注意点" },
  { id: "skill", label: "必要な知識と学び方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "データマイニングとデータ分析は何が違いますか？",
    a: "データ分析は、集計やグラフの作成も含む広い言葉です。データマイニングは、その中でも、大量のデータから新しい規則や傾向を見つけ出すことに重点を置いています。",
  },
  {
    q: "Excelでもデータマイニングはできますか？",
    a: "小さなデータであれば、並べ替えや集計で傾向を見つけられます。Excelの1つのシートに入る行数は1,048,576行までのため、それを超えるデータや、繰り返し行う分析には、SQLやPythonが向いています。",
  },
  {
    q: "データマイニングに資格は必要ですか？",
    a: "必須の資格はありません。知識を確認する方法としては、データサイエンティスト検定や統計検定などがあります。",
  },
  {
    q: "リフト値はいくつ以上なら意味がありますか？",
    a: "決まった基準はありません。1より大きければ、一緒に買われやすいことを示します。ただし、注文の数が少ないと値が大きくなりやすいため、支持度や件数とあわせて判断します。",
  },
  {
    q: "データマイニングは機械学習に含まれますか？",
    a: "含まれるというより、重なる関係です。機械学習はデータマイニングの手段の1つとして使われますが、単純な集計や統計の手法が使われることもあります。",
  },
];

export default function DataMiningPage() {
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
          { name: "データマイニング" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">データマイニングとは？代表的な手法と進め方を、54万行の購買データの分析例で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】データマイニングとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>データマイニングとは、大量のデータを分析し、人の目では気づきにくい規則や傾向を見つけ出すことです。マイニング（mining）は「採掘」を意味します。一緒に買われる商品を見つける、顧客を似た特徴ごとに分ける、といった使い方が代表的です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・代表的な手法は、アソシエーション分析、クラスタリング、分類・回帰の3つです</li>
              <li>・当サイトの分析例では、緑のティーカップを含む注文の75.1％に、バラ柄のティーカップも含まれていました</li>
              <li>・見つかった規則は「一緒に起きやすい」ことを示すもので、原因まで示すものではありません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、用語の意味に加えて、公開データを当サイトで分析した過程と結果を紹介します。分析の仕事の内容は<Link href="/knowledge/data-analyst/" className="text-blue-600 hover:underline">データアナリストとは</Link>、扱うデータの特徴は<Link href="/knowledge/big-data/" className="text-blue-600 hover:underline">ビッグデータとは</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "UCI Machine Learning Repository「Online Retail」（CC BY 4.0）",
            "分析結果は、当サイトが2026年12月31日に集計しました。",
            "著作権法（e-Gov法令検索）、個人情報保護委員会のガイドライン",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計・機械学習・BIとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データマイニングは、特定の計算方法の名前ではなく、データから知識を見つけ出す取り組み全体を指す言葉です。統計や機械学習は、そのための手段として使われます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">主な目的</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">データマイニング</td><td className="border border-slate-200 px-3 py-2">データから、役に立つ規則や傾向を見つける</td><td className="border border-slate-200 px-3 py-2">一緒に買われる商品の組み合わせを探す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">統計学</td><td className="border border-slate-200 px-3 py-2">データの特徴をまとめ、結論の確からしさを確かめる</td><td className="border border-slate-200 px-3 py-2">2つの店舗の売上の差が偶然かどうかを調べる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機械学習</td><td className="border border-slate-200 px-3 py-2">データから規則を学び、予測や判定を行う</td><td className="border border-slate-200 px-3 py-2">来月に解約しそうな顧客を予測する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">BI（ビジネスインテリジェンス）</td><td className="border border-slate-200 px-3 py-2">決めた指標を集計し、判断に役立てる</td><td className="border border-slate-200 px-3 py-2">店舗別の売上を毎日グラフで確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">テキストマイニング</td><td className="border border-slate-200 px-3 py-2">文章のデータから傾向を見つける</td><td className="border border-slate-200 px-3 py-2">問い合わせの文章から、多い不満を調べる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">一般的な使い分けを当サイトが整理しました。実務では重なる部分があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            文章を対象にする場合の手順は、<Link href="/knowledge/text-mining/" className="text-blue-600 hover:underline">テキストマイニングとは</Link>で説明しています。
          </p>
        </section>

        <section id="methods" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代表的な3つの手法</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手法</th><th className="border border-slate-200 px-3 py-2 text-left">分かること</th><th className="border border-slate-200 px-3 py-2 text-left">使われる場面</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">アソシエーション分析</td><td className="border border-slate-200 px-3 py-2">同時に起きやすい出来事の組み合わせ</td><td className="border border-slate-200 px-3 py-2">商品の売り場の配置、おすすめ商品の表示</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">クラスタリング</td><td className="border border-slate-200 px-3 py-2">似た特徴を持つデータのまとまり</td><td className="border border-slate-200 px-3 py-2">顧客の分類、店舗の分類</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">分類・回帰</td><td className="border border-slate-200 px-3 py-2">過去の結果をもとにした予測</td><td className="border border-slate-200 px-3 py-2">解約の予測、売上の予測</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            アソシエーション分析とクラスタリングは、正解のデータがなくても使えます。分類・回帰には、「解約した」「解約しなかった」のような過去の結果が必要です。この違いは<Link href="/knowledge/supervised-vs-unsupervised/" className="text-blue-600 hover:underline">教師あり学習と教師なし学習の違い</Link>で詳しく説明しています。
          </p>
        </section>

        <section id="prepare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">分析例の準備：データの整理</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            分析には、UCI Machine Learning Repositoryで公開されている「<a href="https://archive.ics.uci.edu/dataset/352/online+retail" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Online Retail</a>」を使いました。英国のネット通販会社の取引を、2010年12月1日から2011年12月9日まで記録したデータです。主に贈り物用の雑貨を扱い、顧客には卸売業者が多く含まれます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            最初に、そのままでは分析に使えない行を調べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認した内容</th><th className="border border-slate-200 px-3 py-2 text-right">行数</th><th className="border border-slate-200 px-3 py-2 text-left">対応</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">元のデータ</td><td className="border border-slate-200 px-3 py-2 text-right">541,909行</td><td className="border border-slate-200 px-3 py-2">－</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">顧客番号がない</td><td className="border border-slate-200 px-3 py-2 text-right">135,080行</td><td className="border border-slate-200 px-3 py-2">顧客の分類では除く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">取り消しの取引（番号がCで始まる）</td><td className="border border-slate-200 px-3 py-2 text-right">9,288行</td><td className="border border-slate-200 px-3 py-2">除く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">数量が0以下</td><td className="border border-slate-200 px-3 py-2 text-right">10,624行</td><td className="border border-slate-200 px-3 py-2">除く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">単価が0以下</td><td className="border border-slate-200 px-3 py-2 text-right">2,517行</td><td className="border border-slate-200 px-3 py-2">除く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">まったく同じ行の重複</td><td className="border border-slate-200 px-3 py-2 text-right">5,268行</td><td className="border border-slate-200 px-3 py-2">1行だけ残す</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">整理した後</td><td className="border border-slate-200 px-3 py-2 text-right">524,878行</td><td className="border border-slate-200 px-3 py-2">分析に使用</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。1つの行が複数の条件に当てはまることがあるため、差し引きの合計は一致しません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            顧客番号のない行が、全体の約25％を占めています。商品の組み合わせを調べるときは使えますが、顧客の分類には使えません。目的によって、除くべき行は変わります。
          </p>
        </section>

        <section id="association" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">分析例1：一緒に買われる商品を見つける</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            英国内の17,901件の注文から、一緒に買われた商品の組み合わせを調べました。結果は、次の3つの指標で読みます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>支持度</strong>：すべての注文のうち、両方の商品を含む割合</li>
            <li><strong>信頼度</strong>：商品Aを含む注文のうち、商品Bも含む割合</li>
            <li><strong>リフト値</strong>：商品Bが普段買われる割合に比べて、商品Aと一緒のときは何倍買われやすいか。1に近ければ、関係は弱いといえます</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">商品A → 商品B</th><th className="border border-slate-200 px-3 py-2 text-right">支持度</th><th className="border border-slate-200 px-3 py-2 text-right">信頼度</th><th className="border border-slate-200 px-3 py-2 text-right">リフト値</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">水玉の大型バッグ → 赤いレトロ柄の大型バッグ</td><td className="border border-slate-200 px-3 py-2 text-right">4.39％</td><td className="border border-slate-200 px-3 py-2 text-right">67.7％</td><td className="border border-slate-200 px-3 py-2 text-right">6.27</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">緑のティーカップ → バラ柄のティーカップ</td><td className="border border-slate-200 px-3 py-2 text-right">3.91％</td><td className="border border-slate-200 px-3 py-2 text-right">75.1％</td><td className="border border-slate-200 px-3 py-2 text-right">14.06</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ピンクのティーカップ → バラ柄のティーカップ</td><td className="border border-slate-200 px-3 py-2 text-right">3.04％</td><td className="border border-slate-200 px-3 py-2 text-right">77.6％</td><td className="border border-slate-200 px-3 py-2 text-right">14.54</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ハート形の木製クリスマス飾り → 星形の木製クリスマス飾り</td><td className="border border-slate-200 px-3 py-2 text-right">2.06％</td><td className="border border-slate-200 px-3 py-2 text-right">72.3％</td><td className="border border-slate-200 px-3 py-2 text-right">27.02</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月31日、pandas 2.3.3）。どちらの商品も、2％以上の注文に含まれる組み合わせを対象としました。商品名は当サイトで要約しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            支持度が最も高いのは大型バッグの組み合わせですが、リフト値は6.27です。赤い大型バッグは、もともと多くの注文に含まれる人気商品のためです。クリスマス飾りは、注文の数は少ないものの、リフト値が27.02と高く、2つをまとめて買う傾向が強いことが分かります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            売り場やおすすめの表示に生かす場合、支持度だけを見ると、単に売れている商品を選ぶことになりがちです。リフト値もあわせて確認すると、組み合わせに意味があるかを判断しやすくなります。
          </p>
        </section>

        <section id="cluster" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">分析例2：顧客を4つのグループに分ける</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            顧客番号のある4,338人を、「最後の購入からの日数」「購入の回数」「購入の金額」の3つで分類しました。この3つを使う方法は、RFM分析と呼ばれます。分類には、k-means法という手法を使いました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">グループ</th><th className="border border-slate-200 px-3 py-2 text-right">人数</th><th className="border border-slate-200 px-3 py-2 text-right">最後の購入から</th><th className="border border-slate-200 px-3 py-2 text-right">購入の回数</th><th className="border border-slate-200 px-3 py-2 text-right">購入の金額</th><th className="border border-slate-200 px-3 py-2 text-right">売上に占める割合</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">頻繁に買う顧客</td><td className="border border-slate-200 px-3 py-2 text-right">685人（15.8％）</td><td className="border border-slate-200 px-3 py-2 text-right">7日</td><td className="border border-slate-200 px-3 py-2 text-right">10回</td><td className="border border-slate-200 px-3 py-2 text-right">3,782ポンド</td><td className="border border-slate-200 px-3 py-2 text-right">63.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ときどき買う顧客</td><td className="border border-slate-200 px-3 py-2 text-right">1,204人（27.8％）</td><td className="border border-slate-200 px-3 py-2 text-right">51日</td><td className="border border-slate-200 px-3 py-2 text-right">4回</td><td className="border border-slate-200 px-3 py-2 text-right">1,364ポンド</td><td className="border border-slate-200 px-3 py-2 text-right">24.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最近買い始めた顧客</td><td className="border border-slate-200 px-3 py-2 text-right">809人（18.6％）</td><td className="border border-slate-200 px-3 py-2 text-right">16日</td><td className="border border-slate-200 px-3 py-2 text-right">2回</td><td className="border border-slate-200 px-3 py-2 text-right">467ポンド</td><td className="border border-slate-200 px-3 py-2 text-right">4.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">しばらく買っていない顧客</td><td className="border border-slate-200 px-3 py-2 text-right">1,640人（37.8％）</td><td className="border border-slate-200 px-3 py-2 text-right">173日</td><td className="border border-slate-200 px-3 py-2 text-right">1回</td><td className="border border-slate-200 px-3 py-2 text-right">298ポンド</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（scikit-learn 1.6.1）。日数・回数・金額は各グループの中央値です。グループの名前は当サイトが付けました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            顧客の15.8％が、売上の63.9％を占めていました。一方、人数が最も多いのは、しばらく買っていない顧客です。頻繁に買う顧客には継続してもらうための案内、最近買い始めた顧客には2回目以降の購入を促す案内、というように対応を分けられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            4つという数は、当サイトが結果を説明しやすいように決めたものです。<a href="https://scikit-learn.org/stable/modules/clustering.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">k-means法</a>は、分ける数を人が指定する手法のため、数を変えると結果も変わります。計算の開始位置を変えて再度分類したところ、人数の違いは1人だけでした。
          </p>
        </section>

        <section id="process" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データマイニングの進め方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>目的を決める</strong>：「2回目の購入を増やす」のように、結果を何に使うかを先に決めます。</li>
            <li><strong>データを集める</strong>：必要な項目、期間、利用の条件を確認します。</li>
            <li><strong>データを整理する</strong>：欠けている値、重複、取り消しなどを調べ、扱いを決めます。</li>
            <li><strong>分析する</strong>：目的に合う手法を選びます。最初は、集計やグラフで全体を確認します。</li>
            <li><strong>結果を確かめる</strong>：別の期間のデータでも同じ傾向が出るか、業務の知識と矛盾しないかを確認します。</li>
            <li><strong>業務で試す</strong>：一部の顧客や店舗で試し、効果を測ってから範囲を広げます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            今回の例でも、分析に入る前に、取り消しの取引や重複を除く作業が必要でした。整理の方法によって結果が変わるため、除いた条件と行数を記録しておくと、後から検証できます。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">結果を使うときの注意点</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">一緒に起きることと、原因であることは違う</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            緑のティーカップとバラ柄のティーカップがよく一緒に買われていても、一方を値下げすればもう一方も売れるとは限りません。施策の効果は、実際に試して確かめる必要があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">偶然の組み合わせが見つかることもある</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            多くの組み合わせを調べると、偶然に強く見える規則も出てきます。注文の数が少ない組み合わせは除き、別の期間のデータでも確認することが大切です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">個人情報と著作権のルールを確認する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            顧客のデータを使う場合は、個人情報保護法にもとづき、利用目的の範囲内で扱う必要があります。個人情報保護委員会の<a href="https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ガイドライン</a>を確認してください。また、<a href="https://laws.e-gov.go.jp/law/345AC0000000048" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">著作権法</a>第30条の4は、情報解析のための著作物の利用を一定の条件で認めていますが、著作権者の利益を不当に害する場合は対象外です。
          </p>
        </section>

        <section id="skill" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">必要な知識と学び方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データマイニングの仕事では、分析の手法だけでなく、データを取り出して整理する力が必要です。最初は次の順番で学ぶと、実際のデータを扱いながら理解を深められます。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>を学び、必要なデータを取り出せるようにする</li>
            <li>Pythonとpandasで、欠けている値や重複を調べる</li>
            <li>平均、中央値、割合を使って、データの特徴を説明する</li>
            <li>公開データで、組み合わせの分析や顧客の分類を試す</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の応募書類に作品として載せる場合は、使った手法の名前だけでなく、除いたデータの条件、結果の読み方、業務での使い道まで書くと、分析の考え方が伝わりやすくなります。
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
            <li>Chen, D. (2015). Online Retail （データセット）. UCI Machine Learning Repository（CC BY 4.0。当サイトで行の除外と集計を行いました）：<a href="https://archive.ics.uci.edu/dataset/352/online+retail" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://archive.ics.uci.edu/dataset/352/online+retail</a></li>
            <li>scikit-learn公式「Clustering」：<a href="https://scikit-learn.org/stable/modules/clustering.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scikit-learn.org/stable/modules/clustering.html</a></li>
            <li>e-Gov法令検索「著作権法」：<a href="https://laws.e-gov.go.jp/law/345AC0000000048" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/345AC0000000048</a></li>
            <li>個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」：<a href="https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "データアナリストとは", href: "/knowledge/data-analyst/" },
              { name: "テキストマイニングとは", href: "/knowledge/text-mining/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "データウェアハウスとは", href: "/knowledge/data-warehouse/" },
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
