import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AIの種類とは？特化型・汎用型、機械学習・深層学習、識別・予測・実行、EU AI法のリスク区分まで5つの軸で整理【2026年】";
const DESCRIPTION =
  "AIの種類を、能力（特化型・汎用型）、技術（ルールベース・機械学習・深層学習）、機能（識別・予測・実行）、AI法の定義、EU AI法の4つのリスク区分の5つの軸で整理します。企業の導入率（令和7年27.3％）も掲載します。";
const URL = "/knowledge/ai-types/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "axes", label: "AIの種類を分ける5つの軸（当サイト作成の対照表）" },
  { id: "ability", label: "①能力による分類：特化型AIと汎用AI" },
  { id: "technology", label: "②技術による分類：ルールベース・機械学習・深層学習" },
  { id: "function", label: "③機能による分類：識別・予測・実行" },
  { id: "law", label: "④⑤法律・規制での分類：日本のAI法とEU AI法" },
  { id: "stats", label: "国の統計：IoT・AIなどを導入している企業は27.3％" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AIの種類はいくつありますか？",
    a: "公的に定められた数はありません。AIは「能力（特化型・汎用型）」「技術（ルールベース・機械学習・深層学習）」「機能（識別・予測・実行）」など、分ける軸によって種類が変わります。当サイトでは、これに日本のAI法の定義とEU AI法のリスク区分を加えた5つの軸で整理しています。",
  },
  {
    q: "特化型AIと汎用AIの違いは何ですか？",
    a: "文部科学省の令和6年版科学技術・イノベーション白書によると、特化型AIは特定の機能や状況下でのみ人間に近い動作をするAI、汎用AI（AGI）は様々な状況で人間の知能のように動作する汎用性の高いシステムです。第3次ブームで広がったAI技術は基本的に特化型AIに相当するとされています。",
  },
  {
    q: "機械学習と深層学習（ディープラーニング）の違いは何ですか？",
    a: "総務省の平成28年版情報通信白書によると、深層学習はニューラルネットワークを用いた機械学習の手法の一つです。従来の機械学習では特徴量を人が定義する必要がありましたが、深層学習は予測に適した特徴量そのものをデータから自動的に学習できる点が異なります。",
  },
  {
    q: "日本のAI法ではAIの種類が分けられていますか？",
    a: "当サイトが条文を確認した範囲では、AI法（令和7年法律第53号）第2条は「人工知能関連技術」を1つの定義で規定しており、特化型・汎用型などの種類の区分は設けられていません。リスクの大きさで4段階に分ける方式はEU AI法のものです。",
  },
];

export default function AiTypesPage() {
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
          { name: "AIの種類" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AIの種類とは？5つの分類軸（能力・技術・機能・法律・リスク）で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AIの種類は「どの軸で分けるか」で変わります</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AIの種類に唯一の公式な分け方はなく、公的資料では「能力（特化型・汎用型）」「技術（ルールベース・機械学習・深層学習）」「機能（識別・予測・実行）」などの軸ごとに分類されています。当サイトでは、これに法律上の定義とEU AI法のリスク区分を加えた5つの軸で整理しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・能力の軸では、特定の状況でのみ人間に近い動作をする「特化型AI」と、様々な状況で人間の知能のように動作する「汎用AI（AGI）」に分けられます（文部科学省 令和6年版科学技術・イノベーション白書）</li>
              <li>・技術の軸では、人がルールを書くエキスパートシステム、データからルールを学ぶ機械学習、その一手法である深層学習（ディープラーニング）に分けて説明されています（総務省 平成28年版情報通信白書）</li>
              <li>・規制の軸では、EU AI法がAIシステムのリスクを4段階に分けています。日本のAI法は種類を分けず、「人工知能関連技術」を1つの定義で規定しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「AI 種類」と検索すると、さまざまな分け方の一覧が見つかります。ただし、総務省の令和8年版情報通信白書が引用するAI事業者ガイドライン（第1.2版）は、AIには「現時点で確立された定義はなく」としており、種類の分け方も資料ごとに異なります。そのため本記事では、分類そのものよりも「何を基準に分けているか（分類の軸）」に注目して整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            各分類の根拠は、総務省・文部科学省の白書、e-Gov法令検索の条文、欧州委員会の公式ページなど一次資料に限り、2026年12月23日に取得した内容を記載しています。生成AIの種類や利用率は<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIとは</Link>で扱っているため、本記事ではAI全体の分類に絞って解説します。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "文部科学省 令和6年版科学技術・イノベーション白書",
            "総務省 情報通信白書（平成28年版・令和8年版）",
            "e-Gov法令検索（AI法）",
            "欧州委員会 AI Act 公式ページ",
            "総務省 令和7年通信利用動向調査（企業編）",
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

        <section id="axes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AIの種類を分ける5つの軸（当サイト作成の対照表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、公的資料に記載のある分類を、分類の基準ごとに次の5つの軸にまとめました。同じAIでも、どの軸で見るかによって呼び方が変わります。たとえば対話型の生成AIは、技術の軸では「深層学習」、機能の軸では「生成（実行）」、EU AI法の軸では用途によって「透明性リスク」などに当たります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分類の軸</th><th className="border border-slate-200 px-3 py-2 text-left">主な区分</th><th className="border border-slate-200 px-3 py-2 text-left">分類の基準</th><th className="border border-slate-200 px-3 py-2 text-left">根拠とした一次資料</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">①能力（適用範囲）</td><td className="border border-slate-200 px-3 py-2">特化型AI／汎用AI（AGI）</td><td className="border border-slate-200 px-3 py-2">どれだけ幅広い状況に対応できるか</td><td className="border border-slate-200 px-3 py-2">文部科学省 令和6年版科学技術・イノベーション白書</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">②技術（作り方）</td><td className="border border-slate-200 px-3 py-2">エキスパートシステム（ルールベース）／機械学習／深層学習</td><td className="border border-slate-200 px-3 py-2">ルールを人が書くか、データから学ぶか</td><td className="border border-slate-200 px-3 py-2">総務省 平成28年版情報通信白書、文部科学省 同白書</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">③機能（役割）</td><td className="border border-slate-200 px-3 py-2">識別／予測／実行</td><td className="border border-slate-200 px-3 py-2">サービスの中で何を担うか</td><td className="border border-slate-200 px-3 py-2">総務省 平成28年版情報通信白書</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">④法律上の定義</td><td className="border border-slate-200 px-3 py-2">人工知能関連技術（種類の区分なし）</td><td className="border border-slate-200 px-3 py-2">法律の対象になる技術の範囲</td><td className="border border-slate-200 px-3 py-2">AI法第2条（e-Gov法令検索）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">⑤規制（リスク）</td><td className="border border-slate-200 px-3 py-2">許容できないリスク／高リスク／透明性リスク／最小・リスクなし</td><td className="border border-slate-200 px-3 py-2">人の安全・権利に与えるリスクの大きさ</td><td className="border border-slate-200 px-3 py-2">欧州委員会「AI Act」公式ページ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※当サイトが各資料の記載をもとに作成した表です。分類の軸の数や名称は当サイトの整理であり、公的に定められたものではありません。</p>
        </section>

        <section id="ability" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">①能力による分類：特化型AIと汎用AI</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            文部科学省の令和6年版科学技術・イノベーション白書は、AIは「適用範囲や能力により、大きく二つのカテゴリに分けることができます」と説明しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">白書の説明（要旨）</th><th className="border border-slate-200 px-3 py-2 text-left">位置付け</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">特化型AI</td><td className="border border-slate-200 px-3 py-2">特定の機能や特定の状況下でのみ人間に近く、時には精度で人間を上回る動作をする</td><td className="border border-slate-200 px-3 py-2">第3次ブームで様々な応用に広がったAI技術は、基本的にこちらに相当するとされています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">汎用AI（AGI）</td><td className="border border-slate-200 px-3 py-2">人間の知能の様々な側面を幅広くカバーし、様々な状況で人間の知能のように動作する汎用性の高いシステム</td><td className="border border-slate-200 px-3 py-2">基盤モデルの登場により、研究開発の中心が特化型AIから高い汎用性を持つAIへ向かいつつある、とされています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            同白書は、極めて大規模な深層学習によって作られた「基盤モデル」の登場で、研究開発の中心が特化型AIから「高いマルチモーダル性・汎用性を持つＡＩ」へ向かいつつあると記載しています。ただし、これは研究開発の方向性の説明であり、現在のAIが汎用AIに到達したという意味ではない点に注意が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、EU AI法でも「General-purpose AI（GPAI）models（汎用目的AIモデル）」という区分が使われており、欧州委員会は「幅広いタスクを実行でき、EU域内の多くのAIシステムの基盤になりつつある」モデルと説明しています。大規模言語モデルの仕組みは<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM（大規模言語モデル）とは</Link>で解説しています。
          </p>
        </section>

        <section id="technology" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">②技術による分類：ルールベース・機械学習・深層学習</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の平成28年版情報通信白書は、AIの代表的な研究テーマとして次の技術を説明しています。大きくは、人が知識やルールを書き込む方式と、データからルールを学ぶ方式に分けられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">技術</th><th className="border border-slate-200 px-3 py-2 text-left">白書の説明（要旨）</th><th className="border border-slate-200 px-3 py-2 text-left">例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">エキスパートシステム（ルールベース）</td><td className="border border-slate-200 px-3 py-2">専門分野の知識を取り込んだうえで推論し、その分野の専門家のように振る舞うプログラム</td><td className="border border-slate-200 px-3 py-2">1972年にスタンフォード大学で開発された医療診断支援システム「マイシン（MYCIN）」が世界初とされています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機械学習</td><td className="border border-slate-200 px-3 py-2">コンピューターが数値・テキスト・画像・音声などの大量のデータから、ルールや知識を自ら学習する（見つけ出す）技術</td><td className="border border-slate-200 px-3 py-2">購買データを学習し、年齢などに適したおすすめ商品を提示する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ディープラーニング（深層学習）</td><td className="border border-slate-200 px-3 py-2">ニューラルネットワークを用いた機械学習の手法の一つ。予測したいものに適した特徴量そのものをデータから自動的に学習できる点が従来の機械学習と異なる</td><td className="border border-slate-200 px-3 py-2">画像認識など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「平成28年版 情報通信白書」第4章第2節 図表4-2-1-6「人工知能（AI）の代表的な研究テーマ」の記載を当サイトで要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この3つは並列の別物ではなく、<strong>深層学習は機械学習に含まれる</strong>という包含関係にあります。また白書では、エキスパートシステムについて「暗黙知などの情報を知識として整備することの困難さが課題となった」と記載されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">機械学習の学習法：教師あり・教師なし・強化学習</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            文部科学省の令和6年版科学技術・イノベーション白書は、機械学習の学習法として主に次の3つを挙げています（同白書は令和元年版情報通信白書等を参照）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">学習法</th><th className="border border-slate-200 px-3 py-2 text-left">白書の説明</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">教師あり学習</td><td className="border border-slate-200 px-3 py-2">正解のラベルを付けた学習データで学習する手法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">教師なし学習</td><td className="border border-slate-200 px-3 py-2">正解のラベルを付けない学習データにより学習するモデル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">強化学習</td><td className="border border-slate-200 px-3 py-2">一定の環境の中で試行錯誤を行い、報酬を与えることにより学習するモデル</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            同白書は、画像生成や対話型のAIなどの生成AIでは「自己教師あり学習」（データから擬似的な正解ラベルを自動的に作って教師あり学習を行う手法）が用いられていると説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">技術の変遷（総務省の整理）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">時期</th><th className="border border-slate-200 px-3 py-2 text-left">白書での呼び方</th><th className="border border-slate-200 px-3 py-2 text-left">主な技術</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1950年代後半〜1960年代</td><td className="border border-slate-200 px-3 py-2">第一次人工知能ブーム（探索と推論）</td><td className="border border-slate-200 px-3 py-2">探索、推論、自然言語処理など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1980年代</td><td className="border border-slate-200 px-3 py-2">第二次人工知能ブーム（知識表現）</td><td className="border border-slate-200 px-3 py-2">エキスパートシステム、知識ベースなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2000年代〜</td><td className="border border-slate-200 px-3 py-2">第三次人工知能ブーム（機械学習）</td><td className="border border-slate-200 px-3 py-2">ディープラーニングなど</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「平成28年版 情報通信白書」図表4-2-1-5「人工知能（AI）の歴史」を当サイトで要約。文部科学省の令和6年版白書は、生成AI技術の進展を受けて現在は「第４次ブーム」に差し掛かっているとも言われている、と記載しています。</p>
        </section>

        <section id="function" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">③機能による分類：識別・予測・実行</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の平成28年版情報通信白書は、AIが実際のサービスで果たす機能として「識別」「予測」「実行」の大きく3種類があるとしています。白書の図表4-2-2-1に示された機能領域は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">機能</th><th className="border border-slate-200 px-3 py-2 text-left">白書に例示された機能領域</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">識別</td><td className="border border-slate-200 px-3 py-2">音声認識、画像認識、動画認識、言語解析</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">予測</td><td className="border border-slate-200 px-3 py-2">数値予測、マッチング、意図予測、ニーズ予測</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実行</td><td className="border border-slate-200 px-3 py-2">表現生成、デザイン、行動最適化、作業の自動化</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「平成28年版 情報通信白書」図表4-2-2-1「人工知能（AI）の実用化における機能領域」（元資料は総務省「ICTの進化が雇用と働き方に及ぼす影響に関する調査研究」（平成28年））。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            白書は自動運転を例に、画像認識・音声認識で状況を「識別」し、衝突の可能性などを「予測」し、最適な運転や経路を計画して「実行」すると説明しています。つまり、実際のサービスでは<strong>複数の機能が組み合わされて使われる</strong>のが一般的です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            平成28年版の時点で「実行」の中に「表現生成」が含まれており、現在の生成AIはこの領域が大きく発展したものと捉えることができます。生成AIの種類（文章・画像・音声など）と利用率は<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIとは</Link>をご覧ください。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">④⑤法律・規制での分類：日本のAI法とEU AI法</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">日本のAI法：「人工知能関連技術」を1つの定義で規定</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            人工知能関連技術の研究開発及び活用の推進に関する法律（令和7年法律第53号、略称：AI法）は、第2条で次のように定義しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            この法律において、「人工知能関連技術」とは、人工的な方法により人間の認知、推論及び判断に係る知的な能力を代替する機能を実現するために必要な技術並びに入力された情報を当該技術を利用して処理し、その結果を出力する機能を実現するための情報処理システムに関する技術をいう。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Gov法令検索（法令API v2で取得した現行条文、2026年12月23日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが条文を読んだ範囲では、この定義は①知的な能力を代替する機能を実現する技術と、②その技術で入力を処理して結果を出力する情報処理システムに関する技術の2つを含む形になっており、特化型・汎用型や技術方式による区分は設けられていません。総務省の令和8年版情報通信白書によると、AI法は令和7年5月28日に成立し、令和7年9月1日に全面施行されました。AI法と関連する計画・ガイドラインの詳細は<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLM（大規模言語モデル）とは</Link>でも整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また同白書は、OECD AI原則の定義として「AIシステムは、明示的又は暗黙的な目的のために推測するマシンベースのシステムである。受け取った入力から、物理環境又は仮想環境に影響を与える可能性のある予測、コンテンツ、推奨、意思決定等の出力を生成する。」という文言を紹介しています。出力の種類として「予測」「コンテンツ」「推奨」「意思決定」が並べられている点は、③の機能による分類とも重なります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">EU AI法：リスクの大きさで4段階に分類</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            欧州委員会の公式ページによると、EU AI法（Regulation (EU) 2024/1689）は、AIシステムのリスクを4つのレベルで定義しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">リスク区分</th><th className="border border-slate-200 px-3 py-2 text-left">欧州委員会の説明（要旨）</th><th className="border border-slate-200 px-3 py-2 text-left">例として挙げられているもの</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">許容できないリスク（Unacceptable risk）</td><td className="border border-slate-200 px-3 py-2">人の安全・生活・権利に対する明らかな脅威とみなされるAIシステムは禁止。9つの行為を禁止</td><td className="border border-slate-200 px-3 py-2">有害な操作・欺瞞、ソーシャルスコアリング、職場や教育機関での感情認識など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高リスク（High risk）</td><td className="border border-slate-200 px-3 py-2">健康・安全・基本的人権に重大なリスクをもたらしうる用途。市場に出す前に厳格な義務が課される</td><td className="border border-slate-200 px-3 py-2">採用のための履歴書選別ソフト、試験の採点、融資の与信スコアリングなど</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">透明性リスク（Transparency risk）</td><td className="border border-slate-200 px-3 py-2">AIの利用について透明性が必要なもの。開示義務が課される</td><td className="border border-slate-200 px-3 py-2">チャットボット（機械と対話していることを知らせる）、ディープフェイクの表示など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最小リスク・リスクなし（Minimal or no risk）</td><td className="border border-slate-200 px-3 py-2">AI法による規制なし。EUで現在使われているAIシステムの大半がこの区分</td><td className="border border-slate-200 px-3 py-2">AI対応のビデオゲーム、迷惑メールフィルター</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            適用時期について、同ページは禁止行為1〜8が2025年2月に発効し、9番目の禁止行為は2026年12月2日から適用、高リスクAIシステムの義務は2027年12月2日から、汎用目的AIモデル（GPAI）のルールは2025年8月に発効したと記載しています。透明性に関するルールは「2026年8月」に発効すると記載されています。適用時期は改正（AI Omnibus）で変更されることがあるため、最新の情報は欧州委員会のページでご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアにとって注目すべき点は、<strong>採用での履歴書選別ソフトが高リスクの例に挙げられている</strong>ことです。同じ技術を使っていても、用途によって規制上の扱いが変わることが分かります。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国の統計：IoT・AIなどを導入している企業は27.3％</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の令和7年通信利用動向調査（企業編、令和8年5月29日公表）では、デジタルデータの収集または解析のための「ＩｏＴやＡＩなどのシステムやサービス」を「導入している」企業の割合は27.3％でした。調査対象は常用雇用者100人以上の企業で、調査時点は令和7年8月末です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">調査年</th><th className="border border-slate-200 px-3 py-2 text-right">導入している</th><th className="border border-slate-200 px-3 py-2 text-right">導入していないが導入予定がある</th><th className="border border-slate-200 px-3 py-2 text-right">導入していない</th><th className="border border-slate-200 px-3 py-2 text-right">回答企業数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和5年</td><td className="border border-slate-200 px-3 py-2 text-right">16.9％</td><td className="border border-slate-200 px-3 py-2 text-right">11.3％</td><td className="border border-slate-200 px-3 py-2 text-right">59.7％</td><td className="border border-slate-200 px-3 py-2 text-right">2,640</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年</td><td className="border border-slate-200 px-3 py-2 text-right">18.4％</td><td className="border border-slate-200 px-3 py-2 text-right">11.3％</td><td className="border border-slate-200 px-3 py-2 text-right">59.1％</td><td className="border border-slate-200 px-3 py-2 text-right">2,330</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">令和7年</td><td className="border border-slate-200 px-3 py-2 text-right">27.3％</td><td className="border border-slate-200 px-3 py-2 text-right">10.5％</td><td className="border border-slate-200 px-3 py-2 text-right">50.4％</td><td className="border border-slate-200 px-3 py-2 text-right">2,489</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「令和7年 通信利用動向調査報告書（企業編）」図表6-1。「分からない」「無回答」は省略しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで同報告書の値を比較すると、「導入している」は令和6年から令和7年にかけて8.9ポイント、令和5年からは10.4ポイント上昇しています。従業者規模別では、100〜299人の企業が21.8％、2,000人以上の企業が62.3％で、規模による差は約2.9倍でした（図表6-2）。業種別では金融・保険業（52.3％）、不動産業（44.2％）、情報通信業（39.6％）が全体を上回っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">導入している</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">27.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">39.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">金融・保険業</td><td className="border border-slate-200 px-3 py-2 text-right">52.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">従業者100〜299人</td><td className="border border-slate-200 px-3 py-2 text-right">21.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">従業者2,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">62.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※この設問は「ＩｏＴやＡＩなど」をまとめて尋ねたもので、AIだけの導入率ではありません。比較・倍率は当サイトによる計算です。</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIの種類のうち、どの軸の知識が求められるかは職種によって異なります。当サイトでは、本記事の分類軸と職種の関係を次のように整理しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">職種</th><th className="border border-slate-200 px-3 py-2 text-left">特に関係する分類軸</th><th className="border border-slate-200 px-3 py-2 text-left">関連ページ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">AIエンジニア</td><td className="border border-slate-200 px-3 py-2">②技術（機械学習・深層学習の実装）、①能力（基盤モデルを使うか個別に学習させるか）</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データサイエンティスト</td><td className="border border-slate-200 px-3 py-2">②技術（教師あり・教師なし学習の使い分け）、③機能（予測・識別の業務設計）</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務システム・Webのエンジニア</td><td className="border border-slate-200 px-3 py-2">③機能（生成AIの組み込み）、⑤規制（用途によるリスク区分）</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAGとは</Link>、<Link href="/knowledge/prompt-engineering/" className="text-blue-600 hover:underline">プロンプトエンジニアリング</Link></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※当サイトによる整理です。実際に求められるスキルは求人ごとに異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            中堅エンジニアがAI関連の職種を目指す場合、まずは機械学習の学習法やAI関連の法規制を体系的に学ぶことが目安になります。体系的な知識の確認には<Link href="/cert/g-kentei/" className="text-blue-600 hover:underline">G検定</Link>が、必要なスキルの全体像は<Link href="/skill/ai-ml/" className="text-blue-600 hover:underline">AI・機械学習のスキル</Link>が参考になります。また、機械学習はデータの量と質に依存するため、<Link href="/knowledge/big-data/" className="text-blue-600 hover:underline">ビッグデータ</Link>の扱いに関する経験も評価されやすいと考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            前述のとおり、EU AI法では採用のための履歴書選別ソフトが高リスクの例とされています。人事・採用領域のシステムに携わるエンジニアは、技術だけでなく用途ごとの規制の扱いも確認しておくことをおすすめします。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>文部科学省「令和6年版 科学技術・イノベーション白書」第1部第1章 新時代を迎えたAI（PDF）：<a href="https://www.mext.go.jp/content/20240611-ope_dev03-000036120-2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mext.go.jp/content/20240611-ope_dev03-000036120-2.pdf</a></li>
            <li>総務省「平成28年版 情報通信白書」第4章第2節 人工知能（AI）の現状と未来（PDF）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h28/pdf/n4200000.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h28/pdf/n4200000.pdf</a></li>
            <li>総務省「令和8年版 情報通信白書」はじめに（AIの定義・AI法の概要、PDF）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n1000000.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n1000000.pdf</a></li>
            <li>e-Gov法令検索「人工知能関連技術の研究開発及び活用の推進に関する法律」：<a href="https://laws.e-gov.go.jp/law/507AC0000000053" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/507AC0000000053</a></li>
            <li>European Commission「AI Act（Regulatory framework on AI）」：<a href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai</a></li>
            <li>総務省「令和7年 通信利用動向調査報告書（企業編）」（PDF）：<a href="https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_002.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_002.pdf</a></li>
            <li>総務省 報道資料「令和7年通信利用動向調査の結果」（令和8年5月29日）：<a href="https://www.soumu.go.jp/menu_news/s-news/01tsushin02_02000183.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/menu_news/s-news/01tsushin02_02000183.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "生成AIとは？従来のAIとの違い・種類・利用率", href: "/knowledge/generative-ai/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "AI・機械学習のスキル", href: "/skill/ai-ml/" },
              { name: "G検定とは", href: "/cert/g-kentei/" },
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
