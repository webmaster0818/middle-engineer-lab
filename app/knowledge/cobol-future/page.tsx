import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "COBOLの将来性｜IPAの開発データとレガシー刷新の調査で見る需要と、経験者のキャリア【2026年】";
const DESCRIPTION =
  "COBOLの将来性を、IPAの開発データ1,472件に占める割合、老朽化したシステムが残る企業の割合、開発者の利用率から整理します。COBOLが金額計算に使われる理由は、当サイトの実行例で示します。";
const URL = "/knowledge/cobol-future/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "share", label: "開発プロジェクトに占めるCOBOLの割合" },
  { id: "legacy", label: "老朽化したシステムはどのくらい残っているか" },
  { id: "users", label: "COBOLを使う開発者の割合" },
  { id: "why", label: "COBOLが使われ続ける理由（実行例）" },
  { id: "modern", label: "COBOLは今も更新されているか" },
  { id: "career", label: "COBOL経験者のキャリアの選択肢" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "COBOLはいつなくなりますか？",
    a: "時期を示す公的な資料は、当サイトが調べた範囲では見つかりませんでした。老朽化したシステムが残る日本企業は2024年度で62.7％あり、減少も頭打ちになっています。短い期間ですべてが置き換わるとは考えにくい状況です。",
  },
  {
    q: "COBOLしか経験がなくても転職できますか？",
    a: "同じ業種の保守や、移行の案件であれば、経験を生かせる可能性があります。希望する求人に応募する前に、JavaやSQLなど、移行先で使われる技術の基礎を学び、簡単なプログラムを作っておくと、説明の材料になります。",
  },
  {
    q: "生成AIがCOBOLを書き換えれば、技術者は不要になりますか？",
    a: "書き換えの作業は減る可能性があります。ただし、桁あふれや端数処理まで含めて元の動作と一致するかを確かめる作業と、業務の仕様を判断する作業は残ると当サイトは考えています。",
  },
  {
    q: "COBOLは無料で学べますか？",
    a: "学べます。GnuCOBOLは無料で使えるコンパイラーで、Linux、macOS、Windowsなどで動作します。基本的な文法と計算の動作は、手元のパソコンで確認できます。",
  },
  {
    q: "COBOLの年収は高いですか？",
    a: "COBOLに限った賃金の公的な統計は、当サイトでは確認できていません。年収は、言語だけでなく、業種、担当する工程、企業の規模によって変わります。",
  },
];

export default function CobolFuturePage() {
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
          { name: "COBOLの将来性" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">COBOLの将来性｜IPAの開発データとレガシー刷新の調査で見る需要と、経験者のキャリア</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】COBOLの将来性についての結論</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>COBOLの仕事は、既存システムの保守と、別の環境への移行を中心に当面は残ると考えられます。一方で、新しく学ぶ人は少なく、新規開発で選ばれる場面も限られます。COBOLだけに頼らず、移行先の技術や業務知識と組み合わせることが、将来の選択肢を広げます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・IPAが集めた開発プロジェクトでは、主な開発言語の13.3％がCOBOLで、Javaに次ぐ2番目でした（2018-2019年版）</li>
              <li>・老朽化したシステムが残る日本企業は、2024年度の調査で62.7％です</li>
              <li>・世界の開発者調査では、COBOLを使った人は1.0％にとどまります（2025年）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「COBOLはなくなる」という意見と「なくならない」という意見は、見ている対象が異なります。本記事では、既存システムの量、刷新の進み具合、使う人の数の3つに分けて、公的な調査と公開データをもとに整理します。COBOLだけを対象にした将来の需要予測は、当サイトが確認した資料にはありませんでした。見通しにあたる部分は、当サイトの考えとして記載しています。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "IPA「ソフトウェア開発データ白書2018-2019」「DX動向2025」「DX動向2024」",
            "Stack Overflow「2025 Developer Survey」",
            "COBOLとPythonの計算結果は、当サイトが2026年12月31日に実行しました。",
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

        <section id="share" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発プロジェクトに占めるCOBOLの割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPA（情報処理推進機構）は、国内企業から集めた開発プロジェクトのデータを「<a href="https://www.ipa.go.jp/archive/publish/wp-sd/sd2018.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ソフトウェア開発データ白書</a>」として公表していました。2018-2019年版で、主に使われた言語は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">主な開発言語</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Java</td><td className="border border-slate-200 px-3 py-2 text-right">629件</td><td className="border border-slate-200 px-3 py-2 text-right">42.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">COBOL</td><td className="border border-slate-200 px-3 py-2 text-right">196件</td><td className="border border-slate-200 px-3 py-2 text-right">13.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C#</td><td className="border border-slate-200 px-3 py-2 text-right">119件</td><td className="border border-slate-200 px-3 py-2 text-right">8.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C言語</td><td className="border border-slate-200 px-3 py-2 text-right">108件</td><td className="border border-slate-200 px-3 py-2 text-right">7.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Visual Basic .NET</td><td className="border border-slate-200 px-3 py-2 text-right">100件</td><td className="border border-slate-200 px-3 py-2 text-right">6.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C++</td><td className="border border-slate-200 px-3 py-2 text-right">81件</td><td className="border border-slate-200 px-3 py-2 text-right">5.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Python</td><td className="border border-slate-200 px-3 py-2 text-right">4件</td><td className="border border-slate-200 px-3 py-2 text-right">0.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「ソフトウェア開発データ白書2018-2019」図表4-4-12（回答1,472件）から主な言語を抜粋しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ白書の年別の件数を当サイトで集計すると、COBOLの割合は一方的に下がっているわけではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">プロジェクトの終了年</th><th className="border border-slate-200 px-3 py-2 text-right">COBOLの件数</th><th className="border border-slate-200 px-3 py-2 text-right">全体に占める割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2004〜2008年</td><td className="border border-slate-200 px-3 py-2 text-right">215件</td><td className="border border-slate-200 px-3 py-2 text-right">14.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2009〜2013年</td><td className="border border-slate-200 px-3 py-2 text-right">151件</td><td className="border border-slate-200 px-3 py-2 text-right">12.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2014〜2017年</td><td className="border border-slate-200 px-3 py-2 text-right">114件</td><td className="border border-slate-200 px-3 py-2 text-right">14.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同白書 図表4-4-14（3,541件）をもとに当サイトが集計しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この数値を読むときは、2つの点に注意が必要です。データは白書に協力した企業のプロジェクトで、日本全体の縮図ではありません。また、2017年までに終了したプロジェクトが対象のため、現在の割合を示すものでもありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            白書は、COBOLの利用が金融・保険業に偏っていることも指摘しています。COBOLの開発は生産性が低く見えますが、高い信頼性が求められ、品質保証に多くの工数をかける業種で使われるためと説明されています。
          </p>
        </section>

        <section id="legacy" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">老朽化したシステムはどのくらい残っているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「DX動向2025」は、老朽化した既存のITシステムをレガシーシステムと呼び、残っている状況を企業に尋ねています。COBOLに限った調査ではありませんが、保守と移行の仕事がどの程度残っているかを知る手がかりになります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">日本企業の回答</th><th className="border border-slate-200 px-3 py-2 text-right">2022年度</th><th className="border border-slate-200 px-3 py-2 text-right">2023年度</th><th className="border border-slate-200 px-3 py-2 text-right">2024年度</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">レガシーシステムはない</td><td className="border border-slate-200 px-3 py-2 text-right">12.2％</td><td className="border border-slate-200 px-3 py-2 text-right">24.0％</td><td className="border border-slate-200 px-3 py-2 text-right">20.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一部の領域に残っている</td><td className="border border-slate-200 px-3 py-2 text-right">28.2％</td><td className="border border-slate-200 px-3 py-2 text-right">34.0％</td><td className="border border-slate-200 px-3 py-2 text-right">34.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">半分程度がレガシーシステム</td><td className="border border-slate-200 px-3 py-2 text-right">19.2％</td><td className="border border-slate-200 px-3 py-2 text-right">13.8％</td><td className="border border-slate-200 px-3 py-2 text-right">13.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ほとんどがレガシーシステム</td><td className="border border-slate-200 px-3 py-2 text-right">22.0％</td><td className="border border-slate-200 px-3 py-2 text-right">15.0％</td><td className="border border-slate-200 px-3 py-2 text-right">15.5％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">残っている企業の合計（当サイト算出）</td><td className="border border-slate-200 px-3 py-2 text-right">69.4％</td><td className="border border-slate-200 px-3 py-2 text-right">62.8％</td><td className="border border-slate-200 px-3 py-2 text-right">62.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">わからない</td><td className="border border-slate-200 px-3 py-2 text-right">18.5％</td><td className="border border-slate-200 px-3 py-2 text-right">12.3％</td><td className="border border-slate-200 px-3 py-2 text-right">16.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「<a href="https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2025.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DX動向2025</a>」図表2-17。「その他」は省略しました。合計は「一部」「半分程度」「ほとんど」を足した値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2022年度から2023年度にかけては減りましたが、2024年度はほぼ横ばいです。IPAも「刷新が頭打ちになっている様子がうかがえる」と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            業種による差もあります。2023年度の調査で「ほとんどがレガシーシステムである」と答えた割合は、金融業・保険業が21.5％、情報通信業が2.6％でした。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「<a href="https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DX動向2024</a>」図表2-16（金融業・保険業107社、情報通信業78社）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            刷新の課題として最も多かったのは「他の案件に手一杯で十分な要員を割けない」の39.9％です。「レガシーシステム刷新に長けたプロジェクトリーダーがいない」も24.9％ありました。古いシステムを読み解き、移行を進められる人材が不足していることがうかがえます。
          </p>
        </section>

        <section id="users" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">COBOLを使う開発者の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">2025年の開発者調査</a>では、COBOLを使った人は回答者（31,771人）の1.0％、職業として開発している人に限ると0.8％でした。同じ調査のJavaは29.4％です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            世界の開発者を対象としたインターネット調査のため、メインフレーム（大型の業務用コンピューター）の技術者は回答に含まれにくい可能性があります。それでも、使う人が限られた言語であることは確かです。使う人が少ないことは、経験者の希少性につながる一方で、転職先の選択肢が業種や地域で限られる要因にもなります。
          </p>
        </section>

        <section id="why" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">COBOLが使われ続ける理由（実行例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            COBOLは、金額のような10進数を、桁数を決めて扱う仕組みを言語の基本機能として備えています。0.10を100万回足す処理を、COBOLとPythonで実行しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`01 PRICE  PIC 9(7)V99 VALUE 0.10.
01 TOTAL  PIC 9(9)V99 VALUE 0.

PERFORM 1000000 TIMES
    ADD PRICE TO TOTAL
END-PERFORM
DISPLAY TOTAL`}</code></pre>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方法</th><th className="border border-slate-200 px-3 py-2 text-right">結果</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">COBOL（PIC 9(9)V99）</td><td className="border border-slate-200 px-3 py-2 text-right">100000.00</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Python（通常の小数＝float）</td><td className="border border-slate-200 px-3 py-2 text-right">100000.00000133288</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Python（Decimal型）</td><td className="border border-slate-200 px-3 py-2 text-right">100000.00</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実行（2026年12月31日、GnuCOBOL 3.2.0・Python 3.9、macOS）。COBOLの表示は先頭の0を省いています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            通常の小数は2進数で近似するため、足し算を重ねると誤差が出ます。COBOLでは、変数を宣言するだけで10進数のまま計算できました。ただし、PythonでもDecimal型を使えば同じ結果になります。COBOLでなければ正しく計算できないわけではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            消費税の端数処理も短く書けます。1,234,569円の8％は98,765.52円です。<code className="bg-slate-100 px-1 rounded text-sm">COMPUTE TAX = TAX-BASE * 0.08</code>と書くと98,765円に切り捨てられ、<code className="bg-slate-100 px-1 rounded text-sm">ROUNDED</code>を付けると98,766円に四捨五入されました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">移行するときに注意が必要な動作</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            桁あふれの扱いは、他の言語と異なります。2桁の変数に99を入れて1を足すと、結果は00になり、エラーは表示されませんでした。3桁の変数に1234を代入すると、上の桁が切り捨てられて234になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            既存のプログラムが、こうした動作を前提に作られている場合もあります。別の言語へ書き換えるときは、文法だけでなく、桁数、端数処理、桁あふれの動作まで確認する必要があります。移行の仕事にCOBOLを読める人が求められるのは、このためです。
          </p>
        </section>

        <section id="modern" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">COBOLは今も更新されているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            オープンソースのCOBOLコンパイラー「<a href="https://gnucobol.sourceforge.io/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GnuCOBOL</a>」は、Linux、macOS、Windowsなどで動作し、COBOLのソースコードから実行ファイルを作ります。最新版の3.2は2023年7月28日に公開されました。19種類の方言（製品ごとの書き方の違い）に対応し、COBOL 2014の機能の一部も備えています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習のために大型コンピューターを用意する必要はありません。当サイトも、本記事の実行例を通常のMacで動かしました。ただし、実務では、メインフレームのジョブ制御やデータベース、画面制御の知識もあわせて求められます。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">COBOL経験者のキャリアの選択肢</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでのデータを踏まえ、COBOLの経験を生かす方向を4つに整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方向</th><th className="border border-slate-200 px-3 py-2 text-left">生かせる経験</th><th className="border border-slate-200 px-3 py-2 text-left">追加で身につけたいこと</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">既存システムの保守を続ける</td><td className="border border-slate-200 px-3 py-2">業務の流れ、障害対応、変更の影響調査</td><td className="border border-slate-200 px-3 py-2">資料の整備、後任への引き継ぎ、契約先の刷新計画の把握</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">移行・刷新の案件に進む</td><td className="border border-slate-200 px-3 py-2">既存プログラムの読解、桁数や端数処理の仕様の理解</td><td className="border border-slate-200 px-3 py-2">Java、SQL、クラウド、移行前後の結果を比べるテストの設計</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務に詳しい上流の担当になる</td><td className="border border-slate-200 px-3 py-2">金融、保険、公共などの業務知識</td><td className="border border-slate-200 px-3 py-2">要件定義、提案、プロジェクト管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">オープン系の開発に移る</td><td className="border border-slate-200 px-3 py-2">設計書の読み書き、テスト、品質管理</td><td className="border border-slate-200 px-3 py-2">Javaなどの実務に近い開発経験、Git、自動テスト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが整理しました。求人の条件は企業によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では「COBOLの経験10年」と書くだけでなく、扱った業務、プログラムの規模、障害や法改正への対応、移行の経験を具体的に示すことをおすすめします。上流の仕事の内容は<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link>、金融業界からの転職は<Link href="/industry/finance/" className="text-blue-600 hover:underline">金融業界の転職ガイド</Link>で説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">これからCOBOLを学ぶべきか</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            配属先でCOBOLを使う場合は、早めに学ぶ価値があります。既存の処理を読めるようになると、業務の理解も深まります。一方、配属の予定がなく、最初の言語を選ぶ段階であれば、当サイトは、使う人が多く、業務システムでも広く使われている<Link href="/knowledge/java/" className="text-blue-600 hover:underline">Java</Link>などから始めることをおすすめします。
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
            <li>IPA「ソフトウェア開発データ白書2018-2019」：<a href="https://www.ipa.go.jp/archive/publish/wp-sd/sd2018.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/archive/publish/wp-sd/sd2018.html</a></li>
            <li>IPA「ソフトウェア開発データ白書のダウンロード」：<a href="https://www.ipa.go.jp/archive/publish/wp-sd/download.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/archive/publish/wp-sd/download.html</a></li>
            <li>IPA「DX動向2025」：<a href="https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2025.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2025.html</a></li>
            <li>IPA「DX動向2024」：<a href="https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2024.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2024.html</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
            <li>GnuCOBOL公式サイト：<a href="https://gnucobol.sourceforge.io/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://gnucobol.sourceforge.io/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Javaとは", href: "/knowledge/java/" },
              { name: "SIerとは", href: "/knowledge/sier/" },
              { name: "技術的負債とは", href: "/knowledge/technical-debt/" },
              { name: "金融業界の転職ガイド", href: "/industry/finance/" },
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
