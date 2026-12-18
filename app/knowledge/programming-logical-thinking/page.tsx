import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "プログラミングで論理的思考は身につく？｜文部科学省の定義と基本情報 科目Bの出題を当サイトが集計【2026年】";
const DESCRIPTION =
  "プログラミングに必要な論理的思考を、文部科学省の「プログラミング的思考」の定義、高校「情報Ⅰ」、IPA基本情報技術者試験の科目Bで確認しました。公開問題4年分20問の構成は当サイトで集計しています。";
const URL = "/knowledge/programming-logical-thinking/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "文部科学省による「プログラミング的思考」の定義" },
  { id: "standards", label: "高校「情報Ⅰ」・IPAの試験での書かれ方" },
  { id: "kamoku-b", label: "基本情報 科目Bの公開問題で問われる論理（当サイト集計）" },
  { id: "run", label: "公開問題を実際に実行して確かめた結果" },
  { id: "difference", label: "ロジカルシンキングとの違いと、転職での示し方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "プログラミングをすると論理的思考は身につきますか？",
    a: "プログラミングは、命令の組合せを考えて結果を確かめる経験を繰り返せるため、論理的に考える力を使う機会になります。ただし、文部科学省の「小学校プログラミング教育の手引（第三版）」は、プログラミング的思考は「プログラミングの取組のみで育まれたり、働いたりするものではありません」とし、短時間で急激に伸ばせるものではないとも述べています。プログラミングをすれば必ず身につくと示した公的資料は、当サイトの確認では見当たりませんでした。",
  },
  {
    q: "プログラミング的思考とロジカルシンキングは同じですか？",
    a: "同じではありません。プログラミング的思考は、意図した動作を実現するための命令の組合せとその改善を論理的に考える力として文部科学省が説明しているものです。ロジカルシンキングは主に人に結論と根拠を説明する場面で使われる言葉で、公的資料での扱いは別のページで整理しています。",
  },
  {
    q: "プログラミングに必要な論理的思考の基本は何ですか？",
    a: "文部科学省の手引は、命令を順序立てる、条件を設定して分岐させる、繰り返させるの3つを、プログラミングを支える基本的な要素として挙げています。IPAの基本情報技術者試験のシラバスも、流れ図の項目で順次・判定・繰返しを挙げています。",
  },
  {
    q: "論理的思考を資格で示すなら、どの試験が近いですか？",
    a: "プログラミングで使う論理を示すなら、擬似言語のプログラムを読む基本情報技術者試験の科目Bが近い試験です。科目Bは20問中16問がアルゴリズムとプログラミング分野で、公開問題4年分の20問を当サイトで集計したところ、繰返しを含む問題が15問、条件分岐を含む問題が12問でした。ITパスポート試験の試験要綱にも「論理的な思考力（プログラミング的思考力など）」の記載があります。",
  },
  {
    q: "30代・40代から論理的思考を鍛えるには、何から始めればよいですか？",
    a: "当サイトでは、小さなプログラムを書いて実行し、結果が期待と違ったときに原因を考えて直す練習をおすすめしています。基本情報技術者試験の公開問題はIPAが無料で公開しているため、プログラムを実際に動かして選択肢ごとの結果を確かめる教材としても使えます。",
  },
];

export default function ProgrammingLogicalThinkingPage() {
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
          { name: "プログラミングと論理的思考" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">プログラミングで論理的思考は身につく？文部科学省の定義と基本情報 科目Bの出題を当サイトが集計</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】プログラミングで使う論理的思考とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>プログラミングで使う論理的思考は、文部科学省の手引で「プログラミング的思考」として説明されている、意図した動きを実現するために命令の組合せを考え、結果を確かめながら改善していく力です。プログラミングはこの力を使う機会になりますが、手引自身が「プログラミングの取組のみで育まれたり、働いたりするものではありません」と述べており、プログラミングを学べば身につくと断定できる公的な資料は、当サイトの確認では見当たりませんでした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・命令の組合せの基本は、順序立てる・条件で分岐させる・繰り返させるの3つです（文部科学省の手引の注記）。IPAの基本情報技術者試験のシラバスも、流れ図の項目で順次・判定・繰返しを挙げています</li>
              <li>・基本情報技術者試験の科目Bは20問中16問がアルゴリズムとプログラミング分野です。公開問題4年分のアルゴリズム20問を当サイトで集計したところ、繰返しを含む問題が15問、条件分岐を含む問題が12問、実行結果を問う形式が6問でした</li>
              <li>・説明や資料作成で使う論理（ロジカルシンキング）とは、公的資料での扱いが異なります。違いは本記事の後半と<Link href="/knowledge/logical-thinking/" className="text-blue-600 hover:underline">ロジカルシンキングとは</Link>で整理しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「プログラミングをすると論理的思考が身につく」という言い方は広く使われていますが、ここでいう論理的思考の中身は、説明や資料作成で求められるロジカルシンキングとは同じではありません。本記事では、文部科学省の「小学校プログラミング教育の手引（第三版）」と高等学校学習指導要領「情報Ⅰ」、IPA（独立行政法人情報処理推進機構）の基本情報技術者試験の試験要綱・シラバス・公開問題を当サイトで取得し、プログラミングで求められる論理的思考が公的資料でどう書かれているかを整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            あわせて、基本情報技術者試験の科目B公開問題（令和5〜8年度）を当サイトで集計し、1問を実際にPythonで実行して、選択肢ごとの結果を確かめています。30〜40代のエンジニアが、論理的に考える力を転職の場でどう示せるかの参考にしてください。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "文部科学省「小学校プログラミング教育の手引（第三版）」",
            "文部科学省「高等学校学習指導要領（平成30年告示）」情報Ⅰ",
            "IPA 試験要綱Ver.5.6・基本情報技術者試験シラバスVer.9.2",
            "IPA 基本情報技術者試験 公開問題（令和5〜8年度 科目B）",
            "当サイト集計・当サイト実行（Python 3.9.6）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">文部科学省による「プログラミング的思考」の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            プログラミングと論理的思考の関係を最もはっきり書いている公的資料は、文部科学省の「小学校プログラミング教育の手引（第三版）」です。手引は、有識者会議の「議論の取りまとめ」を引用し、「プログラミング的思考」を次のように説明しています（p.13）。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            自分が意図する一連の活動を実現するために、どのような動きの組合せが必要であり、一つ一つの動きに対応した記号を、どのように組み合わせたらいいのか、記号の組合せをどのように改善していけば、より意図した活動に近づくのか、といったことを論理的に考えていく力
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            手引は、コンピュータに意図した処理を行わせるために必要な論理的思考力を「プログラミング的思考」と呼び、その働きを次の5つの手順で示しています（p.14）。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>コンピュータにどのような動きをさせたいのかという自らの意図を明確にする</li>
            <li>コンピュータにどのような動きをどのような順序でさせればよいのかを考える</li>
            <li>一つ一つの動きを対応する命令（記号）に置き換える</li>
            <li>これらの命令（記号）をどのように組み合わせれば自分が考える動作を実現できるかを考える</li>
            <li>その命令（記号）の組合せをどのように改善すれば自分が考える動作により近づいていくのかを試行錯誤しながら考える</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            命令の組合せ方について、手引は注記で「命令（記号）を順序立てたり、条件を設定して命令（記号）を分岐させたり、命令（記号）を繰り返させたりすること」を挙げ、これらは一般的にプログラミングを支える基本的な要素とされているとしています（p.13）。例として、「長さ100進む」「左に120度曲がる」を3回書く方法と「3回繰り返す」と書く方法を比べ、結果は同じでも正六角形や正八角形をかく場合には後者が効率的だと説明しています（p.14〜15）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">手引が「身につく」と言い切っていない点</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            手引は、思考力・判断力・表現力等は「短時間の授業で身に付けさせたり急激に伸ばしたりできるものではない」とし、「プログラミング的思考」は「プログラミングの取組のみで育まれたり、働いたりするものではありません」と書いています（p.16）。また、うまくいかなかったときに思い付きで命令を変えるのではなく、どこが間違っていたのかを考えて修正し、結果を確かめることが大切だとしています（p.15）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            あわせて手引は、プログラミング言語を覚えることやプログラミングの技能を習得すること自体は小学校のプログラミング教育のねらいではないと明記しています（p.11）。当サイトでは、この資料から「プログラミングは論理的に考える力を使う場になるが、経験すれば自動的に身につくものではなく、試行錯誤の仕方が大切」と読み取るのが妥当と考えています。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：文部科学省「小学校プログラミング教育の手引（第三版）」第2章（ページ番号は資料の印刷ページ）。手引の対象は小学校ですが、定義そのものは年齢を限定していません。</p>
        </section>

        <section id="standards" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">高校「情報Ⅰ」・IPAの試験での書かれ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            小学校の手引の後も、プログラミングと論理的な考え方は高校の学習指導要領やIPAの試験で扱われています。各資料で、プログラミングに関わる思考がどの言葉で書かれているかを当サイトで並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">資料</th><th className="border border-slate-200 px-3 py-2 text-left">該当箇所</th><th className="border border-slate-200 px-3 py-2 text-left">プログラミングと思考に関わる記載（抜粋）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">小学校プログラミング教育の手引（第三版）</td><td className="border border-slate-200 px-3 py-2">第2章（p.13〜16）</td><td className="border border-slate-200 px-3 py-2">「プログラミング的思考」＝動きの組合せや記号の組合せの改善を「論理的に考えていく力」。基本要素は順序・分岐・繰返し</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高等学校学習指導要領「情報Ⅰ」</td><td className="border border-slate-200 px-3 py-2">内容（3）コンピュータとプログラミング（p.191）</td><td className="border border-slate-200 px-3 py-2">「目的に応じたアルゴリズムを考え適切な方法で表現し、プログラミングによりコンピュータや情報通信ネットワークを活用するとともに、その過程を評価し改善すること」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ITパスポート試験（試験要綱Ver.5.6）</td><td className="border border-slate-200 px-3 py-2">期待する技術水準（p.2）</td><td className="border border-slate-200 px-3 py-2">「システム的な考え方や論理的な思考力（プログラミング的思考力など）をもち」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本情報技術者試験シラバスVer.9.2</td><td className="border border-slate-200 px-3 py-2">アルゴリズム（1）流れ図（p.7）</td><td className="border border-slate-200 px-3 py-2">「順次，判定，繰返しなど処理手順の表現方法を理解する」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本情報技術者試験 科目Bの出題範囲（試験要綱Ver.5.6）</td><td className="border border-slate-200 px-3 py-2">p.36〜37</td><td className="border border-slate-200 px-3 py-2">「処理の流れや変数の変化の想定，プログラムのテスト，処理の誤りの特定（デバッグ）及び修正方法の検討」、基本要素として「選択処理，繰返し処理，手続・関数の呼出し」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが各資料のPDFを取得し、該当箇所を抜粋しました（2026年12月19日）。表の並びと抜粋の選び方は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            並べてみると、小学校の手引が示す「順序・分岐・繰返し」は、基本情報技術者試験のシラバスの「順次・判定・繰返し」とほぼ同じ内容です。一方で、高校の「情報Ⅰ」と基本情報技術者試験の科目Bでは、組み立てることに加えて、過程を評価し改善すること、処理の流れや変数の変化を想定すること、誤りを特定して直すことまでが求められています。業務でいえば、コードを書く力よりも、書かれたコードが何をするかを正確に追い、誤りの原因を突き止める力に近いといえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本情報技術者試験の科目Bは、試験時間100分・20問の多肢選択式で、出題数の内訳はアルゴリズムとプログラミング分野16問、情報セキュリティ分野4問です（試験要綱Ver.5.6 p.12、IPA試験区分ページ）。試験の概要は<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者試験</Link>、入門の位置づけは<Link href="/cert/it-passport/" className="text-blue-600 hover:underline">ITパスポート試験</Link>のページで紹介しています。
          </p>
        </section>

        <section id="kamoku-b" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本情報 科目Bの公開問題で問われる論理（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAは科目Bの問題のうち毎年6問（問1〜問6）を公開問題として公表しています。各年度とも、問1〜問5が擬似言語のプログラムを使う問題、問6が情報セキュリティの問題でした。当サイトでは令和5〜8年度の4年分を取得し、擬似言語の問題20問について、プログラムに条件分岐（if）と繰返し（for・while）が含まれるか、問題の形式は何かを数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年度</th><th className="border border-slate-200 px-3 py-2 text-right">アルゴリズム問題</th><th className="border border-slate-200 px-3 py-2 text-right">条件分岐を含む</th><th className="border border-slate-200 px-3 py-2 text-right">繰返しを含む</th><th className="border border-slate-200 px-3 py-2 text-right">両方を含む</th><th className="border border-slate-200 px-3 py-2 text-right">空欄を埋める形式</th><th className="border border-slate-200 px-3 py-2 text-right">実行結果を問う形式</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和5年度</td><td className="border border-slate-200 px-3 py-2 text-right">5問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td><td className="border border-slate-200 px-3 py-2 text-right">2問</td><td className="border border-slate-200 px-3 py-2 text-right">2問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年度</td><td className="border border-slate-200 px-3 py-2 text-right">5問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td><td className="border border-slate-200 px-3 py-2 text-right">4問</td><td className="border border-slate-200 px-3 py-2 text-right">2問</td><td className="border border-slate-200 px-3 py-2 text-right">4問</td><td className="border border-slate-200 px-3 py-2 text-right">1問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和7年度</td><td className="border border-slate-200 px-3 py-2 text-right">5問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td><td className="border border-slate-200 px-3 py-2 text-right">4問</td><td className="border border-slate-200 px-3 py-2 text-right">2問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td><td className="border border-slate-200 px-3 py-2 text-right">2問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和8年度</td><td className="border border-slate-200 px-3 py-2 text-right">5問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td><td className="border border-slate-200 px-3 py-2 text-right">4問</td><td className="border border-slate-200 px-3 py-2 text-right">3問</td><td className="border border-slate-200 px-3 py-2 text-right">5問</td><td className="border border-slate-200 px-3 py-2 text-right">0問</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">20問</td><td className="border border-slate-200 px-3 py-2 text-right">12問</td><td className="border border-slate-200 px-3 py-2 text-right">15問</td><td className="border border-slate-200 px-3 py-2 text-right">9問</td><td className="border border-slate-200 px-3 py-2 text-right">14問</td><td className="border border-slate-200 px-3 py-2 text-right">6問</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月19日）。IPA公開の科目B問題冊子PDFをテキストに変換し、各問の〔プログラム〕に if・for・while の文があるかを数え、目視で確認しました。「空欄を埋める形式」は問題文が「次のプログラム中の」で始まる問題、「実行結果を問う形式」は「次の記述中の」で始まり、出力・配列の内容・条件が真になる回数・計算結果などを問う問題です。公開されているのは実際の試験20問のうち6問で、出題全体の傾向を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            20問のうち、条件分岐も繰返しも含まないのは2問（令和5年度問2の手続の呼出し順、令和8年度問2のビット演算）だけでした。18問は、手引のいう「分岐」か「繰返し」の少なくとも一方を使っており、その組合せを正しく追えるかどうかが問われています。また、令和5年度問3（クイックソート）と令和8年度問3は、関数が自分自身を呼び出す再帰を含んでいます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            題材は、素数の列挙、ハッシュ表、併合（マージ）、スタック、文字列照合、連結リスト、コサイン類似度、理論度数の計算、ワンホットエンコーディングなどです。試験要綱の出題範囲にある「数理・データサイエンス・AIなどの分野を題材としたプログラム」に当たる問題も、各年度1問ずつ含まれていました（当サイトの分類）。
          </p>
        </section>

        <section id="run" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公開問題を実際に実行して確かめた結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            手引が重視する「結果を確かめて改善する」過程を具体的に示すため、令和8年度の科目B公開問題 問1を当サイトでPythonに置き換え、4つの選択肢をすべて実行しました。問題は、要素が1〜9の配列について、末尾の値を先頭に移し、ほかの値を一つずつ後ろにずらすプログラムの繰返しの範囲を選ぶものです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# 令和8年度 基本情報技術者試験 科目B 公開問題 問1 を Python に置き換えたもの
# 擬似言語の要素番号は1から始まるため、data[0] は使いません
def run(order):
    data = [None, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    n = 9
    top = data[n]
    for i in order(n):
        data[i] = data[i - 1]
    data[1] = top
    return data[1:]

choices = {
    "ア 2 から len-1 まで増やす": lambda n: range(2, n),
    "イ 2 から len まで増やす":   lambda n: range(2, n + 1),
    "ウ len-1 から 2 まで減らす": lambda n: range(n - 1, 1, -1),
    "エ len から 2 まで減らす":   lambda n: range(n, 1, -1),
}
for name, order in choices.items():
    print(name, run(order))`}</code></pre>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">選択肢（繰返しの範囲）</th><th className="border border-slate-200 px-3 py-2 text-left">実行後の配列</th><th className="border border-slate-200 px-3 py-2 text-left">判定</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ア 2からlen－1まで1ずつ増やす</td><td className="border border-slate-200 px-3 py-2">9, 1, 1, 1, 1, 1, 1, 1, 9</td><td className="border border-slate-200 px-3 py-2">誤り</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">イ 2からlenまで1ずつ増やす</td><td className="border border-slate-200 px-3 py-2">9, 1, 1, 1, 1, 1, 1, 1, 1</td><td className="border border-slate-200 px-3 py-2">誤り</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ウ len－1から2まで1ずつ減らす</td><td className="border border-slate-200 px-3 py-2">9, 1, 2, 3, 4, 5, 6, 7, 9</td><td className="border border-slate-200 px-3 py-2">誤り</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">エ lenから2まで1ずつ減らす</td><td className="border border-slate-200 px-3 py-2">9, 1, 2, 3, 4, 5, 6, 7, 8</td><td className="border border-slate-200 px-3 py-2">正しい（IPA解答例もエ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実行（2026年12月19日、Python 3.9.6）。期待する結果は 9, 1, 2, 3, 4, 5, 6, 7, 8 です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            前から順に値をずらす選択肢ア・イでは、最初にコピーした「1」が次の要素へ次々に上書きされ、元の値が失われます。後ろから処理するウ・エでは値が正しくずれますが、ウは繰返しの開始が1つ手前のため、末尾の要素が更新されずに残ります。繰返しを「どの向きに」「どこから」回すかという判断が結果を左右しており、手引のいう「命令の組合せをどう改善すれば意図した動作に近づくか」を考える典型的な例です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果を問う形式の例として、令和5年度問2（手続proc2を呼び出したときの出力順）もPythonで実行したところ、出力は「C、B、A、C」となり、IPAの解答例（ク）と一致しました。プログラムの各行を順に追う作業は、業務のコードレビューや障害調査でも日常的に行う作業です。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ロジカルシンキングとの違いと、転職での示し方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            プログラミングで使う論理と、説明や資料作成で使うロジカルシンキングは、どちらも「論理的思考」と呼ばれますが、本記事で確認した公的資料では扱われ方が異なります。違いを当サイトで整理すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">観点</th><th className="border border-slate-200 px-3 py-2 text-left">プログラミングで使う論理</th><th className="border border-slate-200 px-3 py-2 text-left">ロジカルシンキング（説明の論理）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">相手</td><td className="border border-slate-200 px-3 py-2">コンピュータ（命令の組合せで動作させる）</td><td className="border border-slate-200 px-3 py-2">人（結論と根拠を伝える）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公的資料での書かれ方</td><td className="border border-slate-200 px-3 py-2">手引の「プログラミング的思考」、試験シラバスの順次・判定・繰返し、科目Bの処理の流れや変数の変化の想定</td><td className="border border-slate-200 px-3 py-2">試験シラバスの用語例、上位区分の「論理的に説明する能力」など（<Link href="/knowledge/logical-thinking/" className="text-blue-600 hover:underline">ロジカルシンキングとは</Link>で整理）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">正しさの確かめ方</td><td className="border border-slate-200 px-3 py-2">実行すれば結果が期待どおりかを確かめられる</td><td className="border border-slate-200 px-3 py-2">相手に伝わったか、反論に耐えるかで確かめる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">試験での位置づけ</td><td className="border border-slate-200 px-3 py-2">基本情報技術者試験の科目B（擬似言語）</td><td className="border border-slate-200 px-3 py-2">応用情報技術者試験の科目Bの出題範囲（戦略立案・コンサルティングの技法）など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。右の列の詳細と出典は「ロジカルシンキングとは」のページに掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            両者は別物ではなく、障害の原因を切り分けてから関係者に説明するように、実務では続けて使う場面が多くあります。ただし、プログラミングの経験だけで説明の論理まで身につくとは限らないため、転職の場ではそれぞれ別の材料で示すことをおすすめします。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>プログラミングの論理：基本情報技術者試験の科目Bの合格、<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト</Link>の結果、<Link href="/knowledge/github-showcase/" className="text-blue-600 hover:underline">GitHubで公開したコード</Link></li>
            <li>説明の論理：職務経歴書での課題・原因・対応・結果の書き分け、面接での説明</li>
            <li>選考で論理的な能力を測る検査：<Link href="/knowledge/aptitude-test/" className="text-blue-600 hover:underline">適性検査</Link>のページで、ITエンジニア向けのCABなどの検査を紹介しています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            学び直しの方法としては、<Link href="/knowledge/free-learning-sites/" className="text-blue-600 hover:underline">無料のプログラミング学習サイト</Link>で小さなプログラムを書いて実行するほか、基本情報技術者試験の公開問題を本記事のように実際に動かし、選択肢ごとの結果を確かめる方法もあります。いずれも、結果が違ったときに原因を考えて直す過程を意識することが、手引の趣旨に沿った取り組み方です。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月19日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>文部科学省「小学校プログラミング教育の手引（第三版）」（令和2年2月）：<a href="https://www.mext.go.jp/content/20200218-mxt_jogai02-100003171_002.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mext.go.jp/content/20200218-mxt_jogai02-100003171_002.pdf</a></li>
            <li>文部科学省「高等学校学習指導要領（平成30年告示）」：<a href="https://www.mext.go.jp/content/20230120-mxt_kyoiku02-100002604_03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mext.go.jp/content/20230120-mxt_kyoiku02-100002604_03.pdf</a></li>
            <li>IPA「情報処理技術者試験・情報処理安全確保支援士試験 試験要綱 Ver.5.6」：<a href="https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf</a></li>
            <li>IPA「基本情報技術者試験（レベル2）シラバス Ver.9.2」：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf</a></li>
            <li>IPA「基本情報技術者試験（FE）」：<a href="https://www.ipa.go.jp/shiken/kubun/fe.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/fe.html</a></li>
            <li>IPA「令和8年度 基本情報技術者試験 公開問題」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2026r08.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2026r08.html</a></li>
            <li>IPA「令和8年度 基本情報技術者試験 科目B 公開問題（問題冊子）」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_b_qs.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_b_qs.pdf</a></li>
            <li>IPA「令和8年度 基本情報技術者試験 科目B 公開問題（解答例）」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_b_ans.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_b_ans.pdf</a></li>
            <li>IPA「令和7年度 基本情報技術者試験 公開問題」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2025r07.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2025r07.html</a></li>
            <li>IPA「令和6年度 基本情報技術者試験 公開問題」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2024r06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2024r06.html</a></li>
            <li>IPA「令和5年度 基本情報技術者試験 公開問題」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2023r05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2023r05.html</a></li>
            <li>IPA「令和5年度 基本情報技術者試験 科目B 公開問題（問題冊子）」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf</a></li>
            <li>IPA「令和5年度 基本情報技術者試験 科目B 公開問題（解答例）」：<a href="https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ロジカルシンキングとは｜公的なスキル定義での位置づけ", href: "/knowledge/logical-thinking/" },
              { name: "基本情報技術者試験", href: "/cert/basic-info/" },
              { name: "ITパスポート試験", href: "/cert/it-passport/" },
              { name: "コーディングテスト対策", href: "/knowledge/coding-test/" },
              { name: "プログラミングの無料学習サイト", href: "/knowledge/free-learning-sites/" },
              { name: "プログラマーとは", href: "/knowledge/programmer/" },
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
