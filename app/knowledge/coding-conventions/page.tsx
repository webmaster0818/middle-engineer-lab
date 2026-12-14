import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "コーディング規約とは｜PEP 8・Google・PSR-12など9規約のインデント・行長・命名を原文で比較【2026年】";
const DESCRIPTION =
  "コーディング規約とは、ソースコードの書き方をそろえるための取り決めです。PEP 8・Google・Oracle・Go・Rust・PSR-12の9規約のインデント幅・1行の上限・命名規則を原文から比較し、BlackとRuffの実行結果と、IPAのESCRに沿った導入手順も掲載しています。";
const URL = "/knowledge/coding-conventions/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "コーディング規約の定義と必要とされる理由" },
  { id: "items", label: "コーディング規約に含まれる主な項目" },
  { id: "compare", label: "主要9規約の比較表（当サイト作成）" },
  { id: "tools", label: "フォーマッターとリンターの実行例（当サイトで実行）" },
  { id: "safety", label: "安全性・セキュリティ向けの規約（ESCR・MISRA C・CERT C）" },
  { id: "introduce", label: "チームにコーディング規約を導入する手順" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "コーディング規約とコーディングスタイルは違うものですか？",
    a: "厳密に使い分ける公的な定義は、当サイトでは確認できませんでした。一般には、インデントや命名など見た目の書き方を「スタイル」、それに加えて使ってはいけない書き方や安全上の制約まで含むものを「規約」や「コーディング標準」と呼ぶことが多いです。たとえばGoogleの文書は「Style Guide」、PHP-FIGのPSR-12は「Coding Style」、CERT Cは「Coding Standard」という名称を用いており、IPAのESCRは「コーディング作法」として、見やすさに加えて信頼性・移植性・効率性に関わるルールも扱っています。",
  },
  {
    q: "インデントはスペース2つと4つのどちらが正しいですか？",
    a: "言語や規約によって異なり、どちらが正しいとは言えません。当サイトが原文で確認した9規約では、Googleの Java・C++・JavaScript の規約が2スペース、PEP 8・GoogleのPython規約・Oracleの旧Java規約・Rust Style Guide・PSR-12が4スペース、Go（gofmt）がタブでした。同じJavaでも、Google（2スペース・100文字）とOracleの旧規約（4スペース・80文字）で異なります。参加するプロジェクトで採用している規約に合わせることが基本です。",
  },
  {
    q: "1行の文字数の上限は何文字にすればよいですか？",
    a: "PEP 8は79文字（コメントと docstring は72文字）、GoogleのPython・C++・JavaScript規約は80文字、GoogleのJava規約とRust Style Guideは100文字、PSR-12は120文字をソフトリミットとし80文字以内を推奨しています。Goの Effective Go は「Go has no line length limit」として上限を設けていません。PEP 8も、チームで合意できる場合は99文字まで延ばしてよいとしています。",
  },
  {
    q: "フォーマッターを使えばコーディング規約は不要になりますか？",
    a: "不要にはなりません。当サイトでBlack 25.11.0を実行したところ、空白・引用符・空行は整形されましたが、PEP 8に合わない関数名（CalcTotal）や引数名（taxRate）、使われていない import はそのまま残りました。これらはRuff 0.17.7などのリンターで検出できます。命名の考え方や使ってはいけない書き方は、規約として文書で決めておく必要があります。",
  },
  {
    q: "自社独自のコーディング規約を一から作る必要はありますか？",
    a: "一から作る必要はなく、公開されている規約を土台にするのが一般的です。IPAのESCRは、作成方針を決め、作法表からルールを選び、プロジェクト依存部分を定義し、適用除外の手順を決めるという4ステップを示しています。Googleのスタイルガイドのように、元はGoogle社内向けの規約として公開されているものもあります。",
  },
  {
    q: "コーディング規約の知識は転職で評価されますか？",
    a: "コーディング規約の知識だけを評価項目とする公的な統計は、当サイトでは確認できませんでした。ただし、OSSへの貢献やチーム開発では、プロジェクトの規約とリンターに従うことが前提になるため、GitHubで公開しているコードが規約に沿って整形されているかは、コードを見る側が確認しやすい点です。公開リポジトリの整え方はGitHub入門のページでご説明しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：各規約の原文（2026年12月14日確認）から転記
const ruleRows: {
  name: string;
  lang: string;
  indent: string;
  line: string;
  typeName: string;
  funcName: string;
  constName: string;
  tool: string;
}[] = [
  {
    name: "PEP 8",
    lang: "Python",
    indent: "4スペース",
    line: "79文字（コメント・docstringは72文字。チームの合意があれば99文字まで可）",
    typeName: "CapWords",
    funcName: "lowercase_with_underscores",
    constName: "UPPER_CASE（例：MAX_OVERFLOW）",
    tool: "原文に指定なし",
  },
  {
    name: "Google Python Style Guide",
    lang: "Python",
    indent: "4スペース",
    line: "80文字",
    typeName: "ClassName",
    funcName: "function_name / local_var_name",
    constName: "GLOBAL_CONSTANT_NAME",
    tool: "Black または Pyink を多くのチームが使用と記載",
  },
  {
    name: "Google Java Style Guide",
    lang: "Java",
    indent: "+2スペース",
    line: "100文字",
    typeName: "UpperCamelCase",
    funcName: "lowerCamelCase",
    constName: "UPPER_SNAKE_CASE",
    tool: "google-java-format（Googleのスタイルガイド一覧ページに掲載）",
  },
  {
    name: "Code Conventions for the Java Programming Language（Oracle／旧Sun）",
    lang: "Java",
    indent: "4スペース（スペースかタブかは規定なし）",
    line: "80文字を超える行を避ける",
    typeName: "先頭大文字のmixed case",
    funcName: "先頭小文字のmixed case",
    constName: "大文字とアンダースコア（例：MIN_WIDTH）",
    tool: "原文に指定なし（1999年4月20日以降更新なし）",
  },
  {
    name: "Google C++ Style Guide",
    lang: "C++",
    indent: "2スペース（スペースのみ）",
    line: "80文字",
    typeName: "大文字始まり・単語ごとに大文字（例：MyExcitingClass）",
    funcName: "関数は PascalCase、変数は snake_case",
    constName: "先頭に k ＋ mixed case",
    tool: "cpplint（コミュニティのフォーク版を案内）",
  },
  {
    name: "Google JavaScript Style Guide",
    lang: "JavaScript",
    indent: "+2スペース",
    line: "80文字",
    typeName: "UpperCamelCase",
    funcName: "lowerCamelCase",
    constName: "CONSTANT_CASE",
    tool: "当サイトが確認した範囲では記載なし",
  },
  {
    name: "Effective Go（gofmt）",
    lang: "Go",
    indent: "タブ（gofmt が既定で出力）",
    line: "上限なし（長い行は折り返してタブで字下げ）",
    typeName: "MixedCaps（先頭大文字はパッケージ外に公開）",
    funcName: "mixedCaps（先頭小文字は非公開）",
    constName: "アンダースコアではなく MixedCaps / mixedCaps",
    tool: "gofmt（標準パッケージはすべて gofmt で整形）",
  },
  {
    name: "Rust Style Guide",
    lang: "Rust",
    indent: "4スペース（タブは使わない）",
    line: "100文字",
    typeName: "UpperCamelCase",
    funcName: "snake_case",
    constName: "SCREAMING_SNAKE_CASE",
    tool: "rustfmt（スタイルガイドを既定スタイルの基準とする）",
  },
  {
    name: "PSR-12（PSR-1を含む）",
    lang: "PHP",
    indent: "4スペース（タブは使わない）",
    line: "ソフトリミット120文字。80文字を超えないことを推奨",
    typeName: "StudlyCaps（PascalCaseと解釈）",
    funcName: "メソッドは camelCase",
    constName: "クラス定数は大文字とアンダースコア",
    tool: "原文に指定なし",
  },
];

const beforeCode = `import os, sys
def CalcTotal( items,taxRate = 0.1 ):
    total=0
    for i in items :
        total+=i['price']*( 1+taxRate )
    return total`;

const afterCode = `import os, sys


def CalcTotal(items, taxRate=0.1):
    total = 0
    for i in items:
        total += i["price"] * (1 + taxRate)
    return total`;

export default function CodingConventionsPage() {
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
          { name: "コーディング規約とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          コーディング規約とは｜PEP 8・Google・PSR-12など9規約のインデント・行長・命名を原文で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】コーディング規約とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              コーディング規約とは、インデントの幅、1行の文字数、変数や関数の名前の付け方、使ってはいけない書き方などを、プロジェクトや組織の中で統一するための取り決めです。書き方がそろうことで、ほかの人が書いたコードを読みやすくなり、レビューや保守の負担を減らせます。Pythonの PEP 8、Googleのスタイルガイド、PHPの PSR-12、組込み向けのIPA「ESCR」やMISRA Cなど、公開されている規約を土台に採用するのが一般的です。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・PEP 8は「code is read much more often than it is written」（コードは書かれるよりも読まれることのほうがはるかに多い）という考え方を、規約の前提に挙げています</li>
              <li>・当サイトが原文で確認した9規約では、インデントは2スペース・4スペース・タブの3通り、1行の上限は79文字から120文字（Goは上限なし）まで分かれていました</li>
              <li>・同じJavaでも、Google（2スペース・100文字）とOracleの旧規約（4スペース・80文字）で異なるため、参加するプロジェクトの規約に合わせることが基本です</li>
              <li>・当サイトでBlack 25.11.0を実行したところ、空白や引用符は整形されましたが、命名の誤りと未使用の import は残りました。命名などはリンター（Ruff 0.17.7）で検出できました</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、コーディング規約の意味と必要とされる理由を、各言語の公式・事実上の標準とされる規約の原文にもとづいてご説明します。主要9規約のインデント幅・1行の上限・命名規則は当サイトで原文を確認して比較表にまとめ、フォーマッターとリンターで規約のどこまでを自動化できるかは、当サイトでBlackとRuffを実際に実行して確認しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          言語そのものの概要は<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>・<Link href="/knowledge/c-language/" className="text-blue-600 hover:underline">C言語とは</Link>・<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>で、チームでのコードの共有方法は<Link href="/knowledge/github-intro/" className="text-blue-600 hover:underline">GitHub入門</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "PEP 8 – Style Guide for Python Code（Python Software Foundation）",
            "Google Style Guides（Python・Java・C++・JavaScript）",
            "Effective Go（The Go Authors）、The Rust Style Guide（The Rust Project）",
            "PHP-FIG「PSR-12: Extended Coding Style」「PSR-1: Basic Coding Standard」",
            "Oracle「Code Conventions for the Java Programming Language」（1999年4月20日改訂のアーカイブ）",
            "IPA「【改訂版】組込みソフトウェア開発向けコーディング作法ガイド［C言語版］ESCR Ver.3.0」（2018年6月29日発行）",
            "MISRA公式サイト、SEI CERT C Coding Standard（カーネギーメロン大学ソフトウェアエンジニアリング研究所）",
            "当サイトによる Black 25.11.0・Ruff 0.17.7 の実行結果（Python 3.9.6、macOS）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">コーディング規約の定義と必要とされる理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            コーディング規約は、ソースコードの書き方について、プロジェクトや組織が定めるルールの集まりです。IPAのESCRは、コーディング規約を「コーディング時に参照するルールの集まり」と説明したうえで、関数名の命名規約などプログラム設計に関わるルールも含まれるため、プログラム設計に入る前までに作成するよう求めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            規約が必要とされる理由について、各規約は次のように記載しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>
              <span className="font-medium text-slate-800">読みやすさ</span>：PEP 8は、コードは書かれるよりも読まれることのほうが多いとして、可読性の向上と一貫性を目的に挙げています。また、規約との一貫性よりも「Consistency within a project is more important」（プロジェクト内での一貫性のほうが重要）としています。
            </li>
            <li>
              <span className="font-medium text-slate-800">大規模なコードの理解</span>：Googleのスタイルガイド一覧ページは、すべてのコードが一貫したスタイルで書かれていれば、大規模なコードベースを理解しやすくなると説明しています。
            </li>
            <li>
              <span className="font-medium text-slate-800">議論の時間の削減</span>：Rust Style Guideは、確立されたスタイルガイドに従えば、場当たり的なルールを作ったり、どのルールを使うかをほかの開発者と議論したりする必要がなくなり、時間とコミュニケーションの負担を減らせるとしています。
            </li>
            <li>
              <span className="font-medium text-slate-800">保守</span>：Oracle（旧Sun）のJava規約は、ソフトウェアの生涯コストの80％が保守に費やされ、最初の作成者が生涯にわたって保守するソフトウェアはほとんどないことを理由に挙げています。この文書は1999年4月20日以降更新されていないアーカイブであり、80％という数値の算出根拠は文書内に記載されていません。
            </li>
            <li>
              <span className="font-medium text-slate-800">安全性・セキュリティ</span>：IPAのESCR Ver.3.0は、ソースコードの標準化や品質の均一化に加えて、ソフトウェアの脆弱性の作り込みを回避することを目的にしています。
            </li>
          </ul>
        </section>

        <section id="items" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">コーディング規約に含まれる主な項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが確認した規約に共通して含まれる項目は、次のとおりです。規約によって扱う範囲は異なり、Googleのスタイルガイドは「camelCaseを使う」といった書式から「グローバル変数を使わない」「例外を使わない」といった言語機能の使い方までを「スタイル」に含めると説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>書式：インデントの幅、スペースかタブか、1行の文字数の上限、空行、括弧や演算子の前後の空白</li>
            <li>命名：クラス・関数・変数・定数・ファイルやパッケージの名前の付け方</li>
            <li>コメント：ドキュメントコメントの書き方、コメントの言語や位置</li>
            <li>構成：import の順序、ファイル内の記述の順序、1ファイルに置くクラスの数</li>
            <li>言語機能の使い方：使用を禁止・制限する機能、エラー処理の方法</li>
            <li>安全性・セキュリティ：未定義動作やバッファオーバーフローを避ける書き方（ESCR・MISRA C・CERT Cなど）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            IPAのESCRは、JIS X 25010:2013が定める8つの品質特性のうち、ソースコードの段階では「信頼性」「保守性」「移植性」「効率性」の4特性が深く関係するとして、作法をこの4特性に分類しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要9規約の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各言語で広く参照されている9つの規約について、インデント・1行の上限・命名規則を当サイトで原文から転記し、1つの表にまとめました。命名の表記は、原文の用語をそのまま記載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse border border-slate-200 min-w-[900px]">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規約</th>
                  <th className={th}>言語</th>
                  <th className={th}>インデント</th>
                  <th className={th}>1行の上限</th>
                  <th className={th}>クラス・型</th>
                  <th className={th}>関数・変数</th>
                  <th className={th}>定数</th>
                  <th className={th}>原文が挙げるツール</th>
                </tr>
              </thead>
              <tbody>
                {ruleRows.map((r) => (
                  <tr key={r.name}>
                    <td className={`${td} font-medium text-slate-800`}>{r.name}</td>
                    <td className={td}>{r.lang}</td>
                    <td className={td}>{r.indent}</td>
                    <td className={td}>{r.line}</td>
                    <td className={td}>{r.typeName}</td>
                    <td className={td}>{r.funcName}</td>
                    <td className={td}>{r.constName}</td>
                    <td className={td}>{r.tool}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：各規約の原文（出典一覧を参照、2026年12月14日確認）。Google C++ Style Guide の変数名は snake_case で、クラスのデータメンバーは末尾にアンダースコアを付けます。PSR-12 は PSR-1 への準拠を求めており、命名規則は PSR-1 の記載です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            比較表から、次の点が分かります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>インデントは、2スペースが3規約（GoogleのJava・C++・JavaScript）、4スペースが5規約（PEP 8・GoogleのPython・Oracleの旧Java・Rust・PSR-12）、タブが1規約（Go）でした</li>
            <li>1行の上限は、79文字（PEP 8）、80文字（GoogleのPython・C++・JavaScript、Oracleの旧Java）、100文字（GoogleのJava・Rust）、120文字のソフトリミット（PSR-12）、上限なし（Go）に分かれていました</li>
            <li>同じ言語でも規約によって異なります。JavaではGoogleとOracleの旧規約でインデントと行長がいずれも異なり、PythonではPEP 8が79文字、GoogleのPython規約が80文字です</li>
            <li>Go と Rust は、言語の公式文書が整形ツール（gofmt・rustfmt）の既定の出力を標準のスタイルとして位置づけています</li>
          </ul>
        </section>

        <section id="tools" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フォーマッターとリンターの実行例（当サイトで実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            規約のうち書式の部分は、フォーマッター（自動整形ツール）で自動的にそろえられます。一方、命名や不要なコードの検出は、リンター（静的解析ツール）の役割です。当サイトでは、PEP 8に合わない書き方を意図的に含めた6行のPythonコードを用意し、2026年12月14日に macOS 上の Python 3.9.6 で Black 25.11.0 と Ruff 0.17.7 を実行しました（いずれも設定ファイルなしの既定設定）。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm font-bold text-slate-800 mb-1">整形前（当サイトが用意したコード）</p>
              <pre className="bg-slate-900 text-slate-100 text-xs leading-6 rounded-lg p-4 overflow-x-auto"><code>{beforeCode}</code></pre>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 mb-1">Black 25.11.0 で整形した後</p>
              <pre className="bg-slate-900 text-slate-100 text-xs leading-6 rounded-lg p-4 overflow-x-auto"><code>{afterCode}</code></pre>
            </div>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>問題点（PEP 8との違い）</th>
                  <th className={th}>Black 25.11.0</th>
                  <th className={th}>Ruff 0.17.7（既定）</th>
                  <th className={th}>Ruff 0.17.7（--select N）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>括弧・演算子・代入まわりの空白</td><td className={td}>整形された</td><td className={td}>指摘なし</td><td className={td}>指摘なし</td></tr>
                <tr><td className={td}>関数定義の前の空行</td><td className={td}>2行の空行が挿入された</td><td className={td}>指摘なし</td><td className={td}>指摘なし</td></tr>
                <tr><td className={td}>文字列の引用符（&#39; と &quot; の混在）</td><td className={td}>&quot; にそろえられた</td><td className={td}>指摘なし</td><td className={td}>指摘なし</td></tr>
                <tr><td className={td}>1行で複数の import（import os, sys）</td><td className={td}>変更なし</td><td className={td}>I001（import の並び・形式）</td><td className={td}>指摘なし</td></tr>
                <tr><td className={td}>使われていない import（os・sys）</td><td className={td}>変更なし</td><td className={td}>F401 を2件</td><td className={td}>指摘なし</td></tr>
                <tr><td className={td}>関数名 CalcTotal（PEP 8では小文字とアンダースコア）</td><td className={td}>変更なし</td><td className={td}>指摘なし</td><td className={td}>N802</td></tr>
                <tr><td className={td}>引数名 taxRate（同上）</td><td className={td}>変更なし</td><td className={td}>指摘なし</td><td className={td}>N803</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            Blackは書式を整えますが、名前や不要な import は変更しませんでした。Ruffは既定の設定で import の問題を3件検出し、命名規則のルール（N）を有効にすると関数名と引数名の2件を検出しました。フォーマッターだけでは規約の一部しか満たせないため、リンターでどのルールを有効にするかも、規約の一部として決めておく必要があります。なお、Blackの1行の既定の上限は、ヘルプの表示で88文字でした（PEP 8の79文字とは異なります）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この結果は、上記のバージョンと既定設定での1回の実行結果です。ツールのバージョンや設定ファイルによって、整形の内容や検出されるルールは変わります。
          </p>
        </section>

        <section id="safety" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">安全性・セキュリティ向けの規約（ESCR・MISRA C・CERT C）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            組込みソフトウェアや、安全性・セキュリティが重視されるC/C++の開発では、書式よりも危険な書き方を避けることに重点を置いた規約が使われています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規約</th>
                  <th className={th}>策定・発行元</th>
                  <th className={th}>公式の記載（当サイトの要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={`${td} font-medium text-slate-800`}>ESCR Ver.3.0（C言語版）</td>
                  <td className={td}>IPA 技術本部 ソフトウェア高信頼化センター（SEC）</td>
                  <td className={td}>2018年6月29日発行、202ページ。CERT Cコーディングスタンダードのルールと、IPAセキュリティセンターが脆弱性対策として提案するルールを取り込んでいます。PDFは無償で公開されており、紙の書籍は2024年4月1日に販売を終了しています。C++言語版（ESCR C++ Ver.2.0）もあります</td>
                </tr>
                <tr>
                  <td className={`${td} font-medium text-slate-800`}>MISRA C</td>
                  <td className={td}>The MISRA Consortium Limited（英国）</td>
                  <td className={td}>自動車の組込みソフトウェアでC言語を使う際の「制限されたサブセット」として始まりました。最新版のMISRA C:2025は2025年3月に発行され、C11・C18以前の版に対応しています。公式サイトは、安全性・セキュリティ・コード品質が重要なC言語開発の事実上の標準と説明しています</td>
                </tr>
                <tr>
                  <td className={`${td} font-medium text-slate-800`}>SEI CERT C Coding Standard</td>
                  <td className={td}>カーネギーメロン大学 ソフトウェアエンジニアリング研究所（SEI）</td>
                  <td className={td}>規範的な要件である「ルール」と、従うことで安全性・信頼性・セキュリティの向上が期待できる「レコメンデーション」で構成されています。2016年版は C11 と C99 などに対応し、PDFで公開されています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA「SEC BOOKS：ESCR Ver. 3.0」書籍ページ、MISRA「MISRA C」ページ、SEI「SEI CERT C Coding Standard」（いずれも2026年12月14日確認）。MISRA Cの本文は有償の文書のため、当サイトでは公式サイトに掲載されている概要のみを記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            IPAはESCRの書籍ページで、ESCR・MISRA C・CERT C・CWEのルールの対応表（PDF）も公開しています。C言語の規格の版（C89〜C23）については<Link href="/knowledge/c-language/" className="text-blue-600 hover:underline">C言語とは</Link>でご説明しています。
          </p>
        </section>

        <section id="introduce" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">チームにコーディング規約を導入する手順</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAのESCRは、コーディング規約が存在しないプロジェクトで新しく規約を作成する場合の手順として、次の4ステップを示しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>
              <span className="font-medium text-slate-800">作成方針を決める</span>：重視する品質特性や、危険な機能を使わないのか注意して使うのかといった方針を決めます。ESCRは、ルールを守るために使う静的解析ツールもこの時点で検討するよう勧めています。
            </li>
            <li>
              <span className="font-medium text-slate-800">ルールを選ぶ</span>：方針に沿って、公開されている規約（ESCRでは作法表）からルールを選びます。
            </li>
            <li>
              <span className="font-medium text-slate-800">プロジェクト依存部分を定義する</span>：インデント幅や命名など、プロジェクトごとに選ぶ必要のあるルールの内容を決めて文書にします。
            </li>
            <li>
              <span className="font-medium text-slate-800">適用除外の手順を決める</span>：ルールどおりに書くと不具合につながる場合に備え、理由書の作成、有識者のレビュー、責任者の承認と記録という手順を決めておきます。ESCRは、安易な適用除外によるルールの形骸化を防ぐよう求めています。
            </li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            ESCRの4ステップに加え、書式の部分はツールで自動化すると、レビューで書式を指摘する手間を減らせます。当サイトでは、次の進め方をおすすめしています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>言語の標準的な規約と、その規約に対応する整形ツールを選ぶ（Goは gofmt、Rustは rustfmt、Pythonは PEP 8 に Black や Ruff を組み合わせるなど）</li>
            <li>ツールの設定ファイル（行の上限や有効にするルール）をリポジトリに含め、全員が同じ設定で実行できるようにする</li>
            <li>プルリクエストの段階でフォーマッターとリンターを自動実行し、ツールで判定できない命名の意図や設計はレビューで確認する</li>
            <li>既存のコードに後から導入する場合は、整形だけの変更を機能の変更と別のコミットに分け、差分を確認しやすくする</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            GoogleのPython規約は、多くのチームが書式についての議論を避けるためにBlackやPyinkを使っていると記載しています。プルリクエストの作り方は<Link href="/knowledge/github-intro/" className="text-blue-600 hover:underline">GitHub入門</Link>で、OSSのプロジェクトの規約に沿って貢献する方法は<Link href="/knowledge/oss-contribution/" className="text-blue-600 hover:underline">OSS貢献の始め方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>GitとGitHubの基本とプルリクエスト：<Link href="/knowledge/github-intro/" className="text-blue-600 hover:underline">GitHub入門</Link></li>
            <li>Pythonの特徴とサポート期限：<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link></li>
            <li>C言語の規格の版とコンパイラ：<Link href="/knowledge/c-language/" className="text-blue-600 hover:underline">C言語とは</Link></li>
            <li>PHPの基本の書き方：<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link></li>
            <li>OSSプロジェクトへの参加：<Link href="/knowledge/oss-contribution/" className="text-blue-600 hover:underline">OSS貢献の始め方</Link></li>
          </ul>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>PEP 8 – Style Guide for Python Code：<a href="https://peps.python.org/pep-0008/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://peps.python.org/pep-0008/</a></li>
            <li>Google Style Guides（一覧）：<a href="https://google.github.io/styleguide/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://google.github.io/styleguide/</a></li>
            <li>Google Python Style Guide：<a href="https://google.github.io/styleguide/pyguide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://google.github.io/styleguide/pyguide.html</a></li>
            <li>Google Java Style Guide：<a href="https://google.github.io/styleguide/javaguide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://google.github.io/styleguide/javaguide.html</a></li>
            <li>Google C++ Style Guide：<a href="https://google.github.io/styleguide/cppguide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://google.github.io/styleguide/cppguide.html</a></li>
            <li>Google JavaScript Style Guide：<a href="https://google.github.io/styleguide/jsguide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://google.github.io/styleguide/jsguide.html</a></li>
            <li>Oracle「Code Conventions for the Java Programming Language」目次（1999年4月20日改訂、アーカイブ）：<a href="https://www.oracle.com/java/technologies/javase/codeconventions-contents.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/java/technologies/javase/codeconventions-contents.html</a></li>
            <li>同 1 - Introduction：<a href="https://www.oracle.com/java/technologies/javase/codeconventions-introduction.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/java/technologies/javase/codeconventions-introduction.html</a></li>
            <li>同 4 - Indentation：<a href="https://www.oracle.com/java/technologies/javase/codeconventions-indentation.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/java/technologies/javase/codeconventions-indentation.html</a></li>
            <li>同 9 - Naming Conventions：<a href="https://www.oracle.com/java/technologies/javase/codeconventions-namingconventions.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/java/technologies/javase/codeconventions-namingconventions.html</a></li>
            <li>Effective Go：<a href="https://go.dev/doc/effective_go" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://go.dev/doc/effective_go</a></li>
            <li>The Rust Style Guide：<a href="https://doc.rust-lang.org/nightly/style-guide/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doc.rust-lang.org/nightly/style-guide/</a></li>
            <li>The Rust Style Guide「Other style advice」（命名）：<a href="https://doc.rust-lang.org/nightly/style-guide/advice.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doc.rust-lang.org/nightly/style-guide/advice.html</a></li>
            <li>PHP-FIG「PSR-12: Extended Coding Style」：<a href="https://www.php-fig.org/psr/psr-12/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php-fig.org/psr/psr-12/</a></li>
            <li>PHP-FIG「PSR-1: Basic Coding Standard」：<a href="https://www.php-fig.org/psr/psr-1/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php-fig.org/psr/psr-1/</a></li>
            <li>IPA「SEC BOOKS：ESCR Ver. 3.0：【改訂版】組込みソフトウェア開発向け コーディング作法ガイド［C言語版］」：<a href="https://www.ipa.go.jp/archive/publish/secbooks20180629.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/archive/publish/secbooks20180629.html</a></li>
            <li>IPA ESCR Ver.3.0 本文（PDF、Part1 3.2「新規コーディング規約の作成」ほか）：<a href="https://www.ipa.go.jp/archive/publish/qv6pgp00000011mh-att/000064005.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/archive/publish/qv6pgp00000011mh-att/000064005.pdf</a></li>
            <li>IPA「高品質な組込みソフトウェア開発（ESxR Series）」：<a href="https://www.ipa.go.jp/archive/digital/iot-en-ci/emb.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/archive/digital/iot-en-ci/emb.html</a></li>
            <li>MISRA（トップページ）：<a href="https://misra.org.uk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://misra.org.uk/</a></li>
            <li>MISRA「MISRA C」：<a href="https://misra.org.uk/misra-c/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://misra.org.uk/misra-c/</a></li>
            <li>SEI「SEI CERT C Coding Standard」：<a href="https://wiki.sei.cmu.edu/confluence/display/c/SEI+CERT+C+Coding+Standard" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://wiki.sei.cmu.edu/confluence/display/c/SEI+CERT+C+Coding+Standard</a></li>
            <li>当サイトによる実行結果：Black 25.11.0（compiled: yes）・Ruff 0.17.7、Python 3.9.6、macOS、2026年12月14日。Ruffは設定ファイルを読まない --isolated オプションで実行</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "GitHub入門｜GitとGitHubの違い・最初のコミットからプルリクエストまで", href: "/knowledge/github-intro/" },
              { name: "Pythonとは｜公式の定義・特徴・バージョンごとのサポート期限一覧", href: "/knowledge/python/" },
              { name: "C言語とは｜成り立ち・規格の版（C89〜C23）・コンパイラの既定", href: "/knowledge/c-language/" },
              { name: "PHPの基礎｜変数・配列・if・foreach・関数の書き方", href: "/knowledge/php-basics/" },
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
