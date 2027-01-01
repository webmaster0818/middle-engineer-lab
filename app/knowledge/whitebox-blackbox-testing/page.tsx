import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ホワイトボックステストとブラックボックステストの違い｜網羅率100％でも見逃す誤りを実行例で解説【2027年】";
const DESCRIPTION =
  "2つのテストの違いを、JSTQBのシラバスの定義と、送料を計算するコードのテスト結果で説明します。網羅率100％でも誤りを見逃す例、7種類の誤りを見つけた数の比較、使い分けの手順も整理します。";
const URL = "/knowledge/whitebox-blackbox-testing/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "ホワイトボックステストとブラックボックステストの比較表" },
  { id: "techniques", label: "それぞれの代表的な技法" },
  { id: "example", label: "実行例：網羅率100％でも見逃した誤り" },
  { id: "mutation", label: "7種類の誤りを入れて、見つけた数を比べる" },
  { id: "missing", label: "コードを見るテストで見つけにくい「書き忘れ」" },
  { id: "use", label: "2つのテストの使い分け" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ホワイトボックステストとブラックボックステストは、どちらを先に行いますか？",
    a: "仕様が決まれば作れるブラックボックステストを先に用意し、コードの完成後に網羅率を測って、足りない部分を補う順番が効率的です。",
  },
  {
    q: "ホワイトボックステストは誰が行いますか？",
    a: "コードを読む必要があるため、開発者が単体テストで行うことが一般的です。ブラックボックステストは、開発者のほか、コードを見ないテスト担当者も行えます。",
  },
  {
    q: "網羅率は何％を目標にすべきですか？",
    a: "一律の正解はありません。お金や安全に関わる処理では高く設定するなど、影響の大きさで決めます。本記事の例のように、100％でも誤りは残ります。",
  },
  {
    q: "グレーボックステストとは何ですか？",
    a: "内部の構造をある程度知ったうえで、外側から動作を確かめる方法を指す言葉です。データベースの構造を知ったうえで、画面の操作をテストする場合などに使われます。",
  },
];

export default function WhiteboxBlackboxTestingPage() {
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
          { name: "ホワイトボックステストとブラックボックステスト" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ホワイトボックステストとブラックボックステストの違い｜網羅率100％でも見逃す誤りを実行例で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】2つのテストの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ブラックボックステストは、プログラムの中身を見ずに、仕様どおりに動くかを確かめる方法です。ホワイトボックステストは、中身のコードを見て、すべての処理や分岐を通るように確かめる方法です。見つけやすい誤りが異なるため、両方を組み合わせて使います。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトの実行例では、コードをすべて通す4件のテストが、境界の誤りを見逃しました</li>
              <li>・仕様から作った境界値のテストは、網羅率が低くても、同じ誤りを見つけました</li>
              <li>・書き忘れた機能は、コードを見るテストだけでは見つけにくくなります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、テストの作り方による分類を説明するものです。テストを行う段階による分類は<Link href="/knowledge/unit-vs-integration-test/" className="text-blue-600 hover:underline">単体テストと結合テストの違い</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "JSTQB「Foundation Levelシラバス Version 2023V4.0.J02」",
            "実行例は、当サイトがPython 3.9.6・coverage.py 7.10.7で2027年1月2日に実行",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ホワイトボックステストとブラックボックステストの比較表</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">観点</th><th className="border border-slate-200 px-3 py-2 text-left">ブラックボックステスト</th><th className="border border-slate-200 px-3 py-2 text-left">ホワイトボックステスト</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">別の呼び方</td><td className="border border-slate-200 px-3 py-2">仕様ベースの技法</td><td className="border border-slate-200 px-3 py-2">構造ベースの技法</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">テストを作る材料</td><td className="border border-slate-200 px-3 py-2">仕様書、要件</td><td className="border border-slate-200 px-3 py-2">ソースコード、処理の流れ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">作れる時期</td><td className="border border-slate-200 px-3 py-2">仕様が決まれば作れる</td><td className="border border-slate-200 px-3 py-2">設計や実装が終わってから</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コードを書き換えたとき</td><td className="border border-slate-200 px-3 py-2">動作が同じなら、そのまま使える</td><td className="border border-slate-200 px-3 py-2">見直しが必要になる場合がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">進み具合の測り方</td><td className="border border-slate-200 px-3 py-2">仕様の条件をどれだけ確かめたか</td><td className="border border-slate-200 px-3 py-2">コードをどれだけ実行したか（網羅率）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">見逃しやすい誤り</td><td className="border border-slate-200 px-3 py-2">仕様に書かれていない処理の誤り</td><td className="border border-slate-200 px-3 py-2">実装し忘れた機能</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            別の呼び方、作る材料、時期は、ソフトウェアテストの資格の基準である<a href="https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">JSTQB Foundation Levelシラバス</a>の説明に沿っています。シラバスでは、この2つに、担当者の経験を使う「経験ベース」を加えた3つに技法を分類しています。
          </p>
        </section>

        <section id="techniques" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">それぞれの代表的な技法</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分類</th><th className="border border-slate-200 px-3 py-2 text-left">技法</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ブラックボックス</td><td className="border border-slate-200 px-3 py-2">同値分割法</td><td className="border border-slate-200 px-3 py-2">同じ扱いになる値をまとめ、各グループから1つ選んで試す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブラックボックス</td><td className="border border-slate-200 px-3 py-2">境界値分析</td><td className="border border-slate-200 px-3 py-2">グループの境目の値を試す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブラックボックス</td><td className="border border-slate-200 px-3 py-2">デシジョンテーブルテスト</td><td className="border border-slate-200 px-3 py-2">条件の組み合わせと結果を表にして試す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ブラックボックス</td><td className="border border-slate-200 px-3 py-2">状態遷移テスト</td><td className="border border-slate-200 px-3 py-2">「未払い→支払い済み」などの状態の変化を試す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ホワイトボックス</td><td className="border border-slate-200 px-3 py-2">ステートメントテスト</td><td className="border border-slate-200 px-3 py-2">実行できる文を、すべて1回以上通す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ホワイトボックス</td><td className="border border-slate-200 px-3 py-2">ブランチテスト</td><td className="border border-slate-200 px-3 py-2">条件分岐の、真と偽の両方を通す</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            文の網羅率はC0、分岐の網羅率はC1と呼ばれることもあります。シラバスによると、分岐の網羅率が100％なら文の網羅率も100％になりますが、逆は成り立ちません。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実行例：網羅率100％でも見逃した誤り</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の関数は、購入額から送料を返します。仕様は「5,000円以上は0円、5,000円未満は500円。クーポンがあれば300円を引いた額で判定する。0円以下はエラー」です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`def fee(amount, coupon=False):
    if amount <= 0:
        raise ValueError("amount")
    if coupon:
        amount = amount - 300
    if amount > 5000:      # 誤り：正しくは >=
        return 0
    return 500`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            「5,000円以上」を<code className="bg-slate-100 px-1 rounded text-sm">&gt;</code>と書いた誤りがあります。4種類のテストを実行しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">テスト</th><th className="border border-slate-200 px-2 py-2 text-right">文</th><th className="border border-slate-200 px-2 py-2 text-right">分岐</th><th className="border border-slate-200 px-2 py-2 text-right">誤り</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">A 代表的な金額（2件）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">75％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">67％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">見逃し</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">B コードをすべて通す（4件）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">100％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">100％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">見逃し</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">C 境界値（4件）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">75％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">67％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">発見</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">D 境界値＋クーポン（6件）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">88％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">83％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">発見</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">「文」「分岐」は、それぞれの網羅率です。Python 3.9.6と、<a href="https://pypi.org/project/coverage/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">coverage.py</a> 7.10.7で測定しました。Aは8,000円と1,000円、BはAにクーポンありの9,000円と0円を追加、Cは5,000円・4,999円・1円・0円、DはCにクーポンありの5,300円と5,299円を追加しています。網羅率は、誤りを含むコードに対する値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Bは、すべての文と分岐を通しましたが、ちょうど5,000円の場合を試していないため、誤りに気づきません。Cは網羅率が低いものの、仕様の「以上・未満」の境目を試したため、5,000円で送料が500円になる誤りを見つけました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Cの網羅率が100％でないことは、クーポンの処理を試していないことも示しています。網羅率は「誤りがない証明」ではなく、「まだ試していない場所を見つける道具」として使うのが適切です。
          </p>
        </section>

        <section id="mutation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">7種類の誤りを入れて、見つけた数を比べる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            正しく直したコードに、誤りを1か所ずつ入れた7種類のコードを作り、同じ4つのテストを実行しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">入れた誤り</th><th className="border border-slate-200 px-2 py-2 text-right">A</th><th className="border border-slate-200 px-2 py-2 text-right">B</th><th className="border border-slate-200 px-2 py-2 text-right">C</th><th className="border border-slate-200 px-2 py-2 text-right">D</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">5,000円の判定を「より大きい」にする</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">送料500円を50円にする</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">0円をエラーにしない</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">クーポンの300円を30円にする</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">クーポンの有無を逆にする</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">送料0円を100円にする</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">300円を引かずに足す</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">×</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">○</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-2 py-2">見つけた数（7種類中）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">2</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">3</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">5</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">7</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">○は誤りを見つけたこと、×は見逃したことを示します。1つの関数での結果で、ほかのプログラムでも同じ割合になるとは限りません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Bはクーポンの処理を通しているのに、クーポンに関する3つの誤りをすべて見逃しました。9,000円では、300円を引いても足しても送料は0円で、結果に差が出ないためです。コードを通すことと、誤りが結果に表れる値を選ぶことは、別の作業だと分かります。
          </p>
        </section>

        <section id="missing" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">コードを見るテストで見つけにくい「書き忘れ」</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            クーポンの処理をまるごと書き忘れた関数も用意し、8,000円、1,000円、0円の3件を試しました。結果はすべて合格で、文も分岐も網羅率は100％でした。しかし、クーポンありの5,299円では、正しくは500円の送料が0円になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            存在しないコードは、網羅率の計算に入りません。<a href="https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">シラバス</a>も、実装されていない要件の欠落は、ホワイトボックステストでは検出できない可能性があると説明しています。仕様からテストを作る工程を省けない理由です。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2つのテストの使い分け</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>仕様から、グループ分けと境界値のテストを作る</li>
            <li>条件の組み合わせが多い場合は、表にして抜けを確かめる</li>
            <li>テストを実行し、網羅率を測る</li>
            <li>通っていない処理を調べ、必要なテストを追加する</li>
            <li>追加しても通らない処理は、不要なコードでないかを確認する</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">手順は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            開発者が行う単体テストでは両方を使い、システム全体の確認や受け入れの確認では、ブラックボックステストが中心になります。テストの仕事を目指す場合は、<Link href="/knowledge/qa-vs-qc/" className="text-blue-600 hover:underline">QAとQCの違い</Link>と<Link href="/skill/qa/" className="text-blue-600 hover:underline">QAエンジニアの転職ガイド</Link>も参考になります。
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
            <li>JSTQB「Foundation Levelシラバス」：<a href="https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf</a></li>
            <li>coverage.py（PyPI）：<a href="https://pypi.org/project/coverage/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://pypi.org/project/coverage/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "単体テストと結合テストの違い", href: "/knowledge/unit-vs-integration-test/" },
              { name: "QAとQCの違い", href: "/knowledge/qa-vs-qc/" },
              { name: "QAエンジニアの転職ガイド", href: "/skill/qa/" },
              { name: "アジャイル開発とは", href: "/knowledge/agile/" },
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
