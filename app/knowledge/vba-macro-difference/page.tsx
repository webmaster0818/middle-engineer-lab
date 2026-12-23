import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "VBAとマクロの違い｜関係・使い分け・Officeスクリプトとの比較【2026年】";
const DESCRIPTION =
  "マクロは操作を自動で実行する機能、VBAはその手順を書くためのプログラミング言語です。両者の関係、記録とコード作成の使い分け、ファイル形式、Web版やOfficeスクリプトとの違いをMicrosoftの公式資料で整理しました。";
const URL = "/knowledge/vba-macro-difference/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "VBAとマクロの違い一覧" },
  { id: "record", label: "マクロの記録とVBAの使い分け" },
  { id: "code", label: "記録したマクロを直す例" },
  { id: "file", label: "ファイル形式とセキュリティの注意点" },
  { id: "scripts", label: "Officeスクリプトとの違い" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "マクロとVBAはどちらを先に学ぶとよいですか？",
    a: "まず「マクロの記録」で操作を記録し、作成されたコードを確認する順番が取り組みやすい方法です。記録で足りない部分が出てきた段階で、VBAの文法を学びます。",
  },
  {
    q: "VBAを使わずにマクロを作れますか？",
    a: "作れます。「マクロの記録」を使えば、コードを書かずに作成できます。ただし、内部ではVBAのコードとして保存されています。",
  },
  {
    q: "Web版のExcelでマクロは使えますか？",
    a: "VBAマクロの作成・実行・編集はできません。マクロを含むブックを開いて編集することは可能で、マクロはブックに残ります。",
  },
  {
    q: "マクロを保存する拡張子は何ですか？",
    a: "Excelの場合は「.xlsm」です。通常の「.xlsx」では、VBAのコードを保存できません。",
  },
];

export default function VbaMacroDifferencePage() {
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
          { name: "VBAとマクロの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">VBAとマクロの違い｜関係と使い分け</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】VBAとマクロの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>マクロは、Excelなどで一連の操作を自動で実行する機能（または保存した手順）です。VBAは、そのマクロを記述するためのプログラミング言語です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・「マクロの記録」で操作を記録すると、その手順はVBAのコードとして保存されます。</li>
              <li>・記録だけで済む作業はVBAを書かずに自動化できますが、条件分岐や繰り返しにはコードの編集が必要です。</li>
              <li>・VBAのマクロは、Web版のExcelでは作成・実行・編集ができません。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「マクロが使える」と「VBAが書ける」は、同じ意味で使われることもありますが、必要な技能は異なります。前者は記録した操作の実行まで、後者はコードの作成と修正までを含みます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは、Microsoftの公式資料をもとに違いを整理します。VB6やVB.NETなど、名前の似た言語との違いは<Link href="/knowledge/visual-basic/" className="text-blue-600 hover:underline">Visual Basicの解説</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "Microsoft Support（マクロの記録・ファイル形式・Excel for the web）",
            "Microsoft Learn（Office VBA・Office スクリプト）",
            "GitHub MicrosoftDocs/VBA-Docs（当サイト集計）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">VBAとマクロの違い一覧</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">マクロ</th><th className="border border-slate-200 px-3 py-2 text-left">VBA</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">意味</td><td className="border border-slate-200 px-3 py-2">1つ以上の操作をまとめ、必要な回数だけ実行できるようにしたもの</td><td className="border border-slate-200 px-3 py-2">Officeを拡張するためのプログラミング言語</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">位置づけ</td><td className="border border-slate-200 px-3 py-2">実行される手順・機能</td><td className="border border-slate-200 px-3 py-2">手順を書くための手段</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">作り方</td><td className="border border-slate-200 px-3 py-2">「マクロの記録」で操作を記録する、またはコードを書く</td><td className="border border-slate-200 px-3 py-2">Visual Basic Editorでコードを書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">必要な知識</td><td className="border border-slate-200 px-3 py-2">Officeの操作</td><td className="border border-slate-200 px-3 py-2">文法、オブジェクト、エラーへの対処</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">得意なこと</td><td className="border border-slate-200 px-3 py-2">決まった操作の再現</td><td className="border border-slate-200 px-3 py-2">条件分岐、繰り返し、複数アプリの連携</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Support・Microsoft Learn の記載をもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            料理に例えると、マクロは「実行できるレシピ」、VBAは「レシピを書く言葉」に当たります。Microsoftのサポートページも、マクロを記録すると手順がVBAのコードとして記録されると説明しています。
          </p>
        </section>

        <section id="record" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">マクロの記録とVBAの使い分け</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftの説明によると、記録には次の特徴があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>操作のほとんどがそのまま記録されるため、押し間違いも記録されます。</li>
            <li>セルの範囲を指定して記録した場合、後から行を追加しても、追加した行は処理されません。</li>
            <li>長い作業は、1つの長いマクロにせず、関連する複数のマクロに分けることが勧められています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表を目安に、記録で足りるかどうかを判断できます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">作業の内容</th><th className="border border-slate-200 px-3 py-2 text-left">向いている方法</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">毎回同じ位置・同じ行数の表に書式を付ける</td><td className="border border-slate-200 px-3 py-2">マクロの記録</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">行数が毎回変わる表を最終行まで処理する</td><td className="border border-slate-200 px-3 py-2">記録したコードをVBAで修正</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">条件によって処理を変える</td><td className="border border-slate-200 px-3 py-2">VBAでコードを作成</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ExcelのデータをWordやOutlookに渡す</td><td className="border border-slate-200 px-3 py-2">VBAでコードを作成</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">並べ替えや集計だけ</td><td className="border border-slate-200 px-3 py-2">Excelの標準機能</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトによる整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftも、VBAを始める前に標準機能で実現できないかを確認するよう案内しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">記録したマクロを直す例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            1行目から最終行まで同じ計算をする場合のコード例です。記録したままの状態では処理範囲が固定されますが、最終行を調べる1行を加えると、行数の変化に対応できます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`Sub 税込計算()
    Dim lastRow As Long, i As Long
    lastRow = Cells(Rows.Count, "A").End(xlUp).Row
    For i = 2 To lastRow
        Cells(i, "C").Value = Cells(i, "B").Value * 1.1
    Next i
End Sub`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが作成した説明用の例で、Excel上での実行確認は行っていません。A列に商品名、B列に税抜金額がある表を想定しています。端数処理は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            VBAを学ぶときに量が多いのは、文法よりも操作対象（オブジェクト）の種類です。当サイトで、Microsoftが公開しているVBAリファレンスのファイルをアプリ別に数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">アプリ</th><th className="border border-slate-200 px-3 py-2 text-right">リファレンスのページ数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Word</td><td className="border border-slate-200 px-3 py-2 text-right">6,226</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Excel</td><td className="border border-slate-200 px-3 py-2 text-right">5,996</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Outlook</td><td className="border border-slate-200 px-3 py-2 text-right">4,521</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Access</td><td className="border border-slate-200 px-3 py-2 text-right">3,703</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PowerPoint</td><td className="border border-slate-200 px-3 py-2 text-right">2,812</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：GitHub MicrosoftDocs/VBA-Docs の api フォルダーにあるファイルを、ファイル名の先頭のアプリ名で当サイトが集計（2026年12月24日）。主なアプリのみ掲載。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Excelだけで約6,000ページあるため、すべてを覚えることは現実的ではありません。記録したコードを読み、使われている項目をリファレンスで調べる方法が取り組みやすいと考えられます。
          </p>
        </section>

        <section id="file" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ファイル形式とセキュリティの注意点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">拡張子</th><th className="border border-slate-200 px-3 py-2 text-left">VBAマクロの保存</th><th className="border border-slate-200 px-3 py-2 text-left">説明</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">.xlsx</td><td className="border border-slate-200 px-3 py-2">できない</td><td className="border border-slate-200 px-3 py-2">Excelの既定の形式</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">.xlsm</td><td className="border border-slate-200 px-3 py-2">できる</td><td className="border border-slate-200 px-3 py-2">マクロが有効なブック</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">.xlam</td><td className="border border-slate-200 px-3 py-2">できる</td><td className="border border-slate-200 px-3 py-2">マクロが有効なアドイン</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Support「Excel でサポートされるファイル形式」。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            マクロを含むブックを「.xlsx」で保存すると、VBAのコードは保存されません。保存時に「.xlsm」を選ぶ必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、インターネットから入手したファイルのVBAマクロは、Officeの既定の動作でブロックされます。マルウェアの配布に使われることが多いためです。入手元を確認できないファイルのブロックは解除しないでください。社内のファイルでも、保存場所によっては同じ表示が出ることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、マクロにはVBAが登場する前の「Excel 4.0（XLM）マクロ」もあります。Microsoftは引き続き対応しているものの、VBAへの移行を勧めています。「マクロ＝VBA」と言い切れないのは、このためです。
          </p>
        </section>

        <section id="scripts" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Officeスクリプトとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Excelには、VBAとは別に「Officeスクリプト」という自動化の仕組みがあります。VBAがデスクトップ向けなのに対し、Officeスクリプトはクラウドでの利用を前提に設計されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">VBAマクロ</th><th className="border border-slate-200 px-3 py-2 text-left">Officeスクリプト</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Web版Excel</td><td className="border border-slate-200 px-3 py-2">使えない</td><td className="border border-slate-200 px-3 py-2">使える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Windows版・Mac版Excel</td><td className="border border-slate-200 px-3 py-2">使える</td><td className="border border-slate-200 px-3 py-2">使える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Excel以外のOffice製品</td><td className="border border-slate-200 px-3 py-2">使える</td><td className="border border-slate-200 px-3 py-2">使えない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Power Automateからの実行</td><td className="border border-slate-200 px-3 py-2">できない</td><td className="border border-slate-200 px-3 py-2">できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アクセスできる範囲</td><td className="border border-slate-200 px-3 py-2">パソコン全体（Excelと同じ権限）</td><td className="border border-slate-200 px-3 py-2">ブックのみ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">必要なライセンス</td><td className="border border-slate-200 px-3 py-2">特別なライセンスは不要</td><td className="border border-slate-200 px-3 py-2">企業向けまたは教育機関向け</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Microsoft Learn「Office スクリプトと VBA マクロの違い」（2026年12月24日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Web版での利用や定時の自動実行が必要な場合はOfficeスクリプト、WordやOutlookとの連携や既存のマクロの保守が中心の場合はVBAが候補になります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            VBAは、社内の業務改善や、既存のExcelツールの保守で使われます。<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SE</Link>の業務では、担当者が退職したマクロの解読や、ほかの仕組みへの置き換えを依頼されることもあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では「VBA使用可」だけでなく、対象業務、利用者数、削減した時間、引き継ぎ資料の有無を書くと、作業の規模が伝わります。画面操作の自動化を含む場合は、<Link href="/knowledge/rpa/" className="text-blue-600 hover:underline">RPA</Link>との使い分けも説明できるようにしておくと役立ちます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月24日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Microsoft Learn Office VBA の基礎知識：<a href="https://learn.microsoft.com/ja-jp/office/vba/library-reference/concepts/getting-started-with-vba-in-office" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/office/vba/library-reference/concepts/getting-started-with-vba-in-office</a></li>
            <li>Microsoft Support マクロ記録で作業を自動化する：<a href="https://support.microsoft.com/ja-jp/excel/automate-tasks-with-the-macro-recorder" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.microsoft.com/ja-jp/excel/automate-tasks-with-the-macro-recorder</a></li>
            <li>Microsoft Support クイック スタート：マクロを作成する：<a href="https://support.microsoft.com/ja-jp/excel/get-started-with-excel/quick-start-create-a-macro" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.microsoft.com/ja-jp/excel/get-started-with-excel/quick-start-create-a-macro</a></li>
            <li>Microsoft Support Excel for the web で VBA マクロを操作する：<a href="https://support.microsoft.com/ja-jp/excel/work-with-vba-macros-in-excel-for-the-web" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.microsoft.com/ja-jp/excel/work-with-vba-macros-in-excel-for-the-web</a></li>
            <li>Microsoft Support Excel でサポートされるファイル形式：<a href="https://support.microsoft.com/ja-jp/excel/file-formats-that-are-supported-in-excel" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.microsoft.com/ja-jp/excel/file-formats-that-are-supported-in-excel</a></li>
            <li>Microsoft Support Excel 4.0 マクロを操作する：<a href="https://support.microsoft.com/ja-jp/excel/working-with-excel-4-0-macros" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://support.microsoft.com/ja-jp/excel/working-with-excel-4-0-macros</a></li>
            <li>Microsoft Learn インターネットからのマクロは、Office で既定でブロックされます：<a href="https://learn.microsoft.com/ja-jp/microsoft-365-apps/security/internet-macros-blocked" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/microsoft-365-apps/security/internet-macros-blocked</a></li>
            <li>Microsoft Learn Office スクリプトと VBA マクロの違い：<a href="https://learn.microsoft.com/ja-jp/office/dev/scripts/resources/vba-differences" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/office/dev/scripts/resources/vba-differences</a></li>
            <li>GitHub MicrosoftDocs/VBA-Docs：<a href="https://github.com/MicrosoftDocs/VBA-Docs" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/MicrosoftDocs/VBA-Docs</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Visual Basicとは", href: "/knowledge/visual-basic/" },
              { name: "RPAとは", href: "/knowledge/rpa/" },
              { name: "社内SEとは", href: "/knowledge/shanai-se/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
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
