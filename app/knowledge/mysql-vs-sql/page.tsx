import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "MySQLとSQLの違い｜SQLは言語、MySQLは製品。MySQL独自の書き方を比較表と実行結果で解説【2026年】";
const DESCRIPTION =
  "SQLはデータベースを操作する言語（国際規格ISO/IEC 9075）、MySQLはそのSQLで操作する製品（RDBMS）です。MySQL 9.7公式マニュアルをもとに、標準SQLと書き方が違う9項目を比較表にし、SQLiteでの実行結果も掲載します。";
const URL = "/knowledge/mysql-vs-sql/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "SQLとMySQLの違い（言語と製品）" },
  { id: "compare", label: "標準SQLとMySQLの書き方の比較表（9項目）" },
  { id: "run", label: "同じSQLを実行した結果（当サイトでSQLiteを実行）" },
  { id: "sqlmode", label: "MySQLを標準SQLに近づける設定（SQLモード）" },
  { id: "release", label: "MySQLのバージョンとサポート、利用の動向" },
  { id: "career", label: "転職での書き分け方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "MySQLとSQLの違いを簡単に言うと何ですか？",
    a: "SQLはデータベースを操作するための言語（国際規格ISO/IEC 9075）で、MySQLはそのSQLを使って操作するデータベース管理システム（製品）です。比べる対象の種類が異なり、PostgreSQLやSQLiteなども同じSQLで操作する別の製品です。",
  },
  {
    q: "MySQLを覚えればSQLも覚えたことになりますか？",
    a: "MySQLで書くSQLの大部分は標準SQLと共通のため、基本はほかの製品でも通用します。ただし、文字列の連結（|| とCONCAT）、識別子の引用符（バッククォート）、行数の制限（LIMIT）、UPSERT（ON DUPLICATE KEY UPDATE）など、MySQL独自の書き方もあります。ほかの製品を使う際は、本記事の比較表の項目を確認すると移行しやすくなります。",
  },
  {
    q: "MySQLで || を使って文字列を連結できますか？",
    a: "MySQL 9.7の既定の設定では、|| は論理和（OR）として扱われ、文字列の連結にはなりません。CONCAT() を使うか、SQLモードのPIPES_AS_CONCATを有効にする必要があります。公式マニュアルは、論理和としての || を非推奨としています。",
  },
  {
    q: "MySQLの最新版はどれですか？",
    a: "2026年12月18日時点の公式リリースノートでは、LTS（長期サポート）の9.7系の最新は9.7.4.1（2026年11月24日公開）、8.4系の最新は8.4.13.1（同日公開）です。LTSは5年間のPremier Supportと3年間のExtended Supportの対象です。",
  },
  {
    q: "MySQLとPostgreSQLではどちらのSQLが標準に近いですか？",
    a: "製品全体の準拠度を比べた公式の資料はありません。本記事で比較した9項目では、PostgreSQLは || による連結、二重引用符の識別子、FETCH FIRST、MERGEに対応しており、MySQLは独自の書き方が既定になっている項目が多く見られました。用途や既存システムとの相性もあるため、標準への近さだけで製品を選ぶことはおすすめしません。",
  },
];

export default function MysqlVsSqlPage() {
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
          { name: "MySQLとSQLの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">MySQLとSQLの違い｜SQLは言語、MySQLは製品。MySQL独自の書き方を比較表と実行結果で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】MySQLとSQLの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SQLはリレーショナルデータベースを操作するための言語で、国際規格ISO/IEC 9075として定められています。MySQLは、そのSQLを使って操作するデータベース管理システム（製品）で、Oracleが開発・提供しています。MySQLのSQLは標準SQLとおおむね共通ですが、独自の拡張と標準との違いがあります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・比べる対象の種類が異なります。SQLは「言語（規格）」、MySQLは「ソフトウェア製品」です。PostgreSQL・SQLite・Oracle Databaseなども同じSQLで操作する別の製品です</li>
              <li>・MySQL 9.7の公式マニュアルは、標準SQLの文字列連結演算子 || を既定では使えず、CONCAT() を使うよう案内しています。識別子の引用符はバッククォート（`）が既定です</li>
              <li>・本記事の比較表（9項目）は当サイトが公式ドキュメントをもとに作成しました。この機体にMySQLは入っていないため、MySQLの挙動は公式マニュアルの記述で示し、SQLiteの挙動は当サイトで実行して確認しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「MySQLとSQLの違い」は、言語と製品という種類の違いと、MySQLで書くSQLが標準SQLとどう違うかという方言の違いの2つに分けて考えると整理しやすくなります。本記事では、MySQLの最新のLTS（長期サポート）版である9.7の公式リファレンスマニュアルを主な出典としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQLの基本の命令（SELECT・INSERT・UPDATE・DELETE）の書き方と、SQL規格の改訂の歴史は<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>でご説明しています。本記事では重複を避け、MySQL固有の書き方に絞って解説します。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "MySQL 9.7 Reference Manual（Standards Compliance、SQL Modes、SELECT ほか）",
            "PostgreSQL Documentation 19、SQLite公式ドキュメント",
            "MySQL 9.7 / 8.4 Release Notes、DB-Engines Ranking（2026年12月）",
            "SQLite 3.51.0 での実行結果（当サイト）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">SQLとMySQLの違い（言語と製品）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">SQL</th><th className="border border-slate-200 px-3 py-2 text-left">MySQL</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">種類</td><td className="border border-slate-200 px-3 py-2">データベースを操作する言語</td><td className="border border-slate-200 px-3 py-2">SQLで操作するデータベース管理システム（RDBMS）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">定めている者・提供者</td><td className="border border-slate-200 px-3 py-2">ISO/IEC（国際規格ISO/IEC 9075）</td><td className="border border-slate-200 px-3 py-2">Oracle</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最新版</td><td className="border border-slate-200 px-3 py-2">SQL:2023（ISO/IEC 9075:2023）</td><td className="border border-slate-200 px-3 py-2">9.7（LTS、9.7.0は2026年4月21日公開）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">使える場所</td><td className="border border-slate-200 px-3 py-2">MySQL・PostgreSQL・SQLite・Oracle Database・SQL Serverなど多くの製品</td><td className="border border-slate-200 px-3 py-2">MySQL Server</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ライセンス</td><td className="border border-slate-200 px-3 py-2">規格文書（製品ではありません）</td><td className="border border-slate-200 px-3 py-2">Community EditionはGPL。GPLで配布しない製品に組み込む場合は商用ライセンス（デュアルライセンス）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職での書き方の例</td><td className="border border-slate-200 px-3 py-2">「SQL（集計・結合・サブクエリ）」など言語の技能</td><td className="border border-slate-200 px-3 py-2">「MySQL 8.4の運用、レプリケーション構成」など製品の経験</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：PostgreSQL Documentation 19「SQL Conformance」（SQLの最新版）、MySQL 9.7 Release Notes（公開日）、MySQL「MySQL Community Edition」「Commercial License for OEMs, ISVs and VARs」（ライセンス）。「転職での書き方の例」は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            PostgreSQLの公式ドキュメントは、SQL規格の正式名称をISO/IEC 9075「Database Language SQL」とし、最新版を2023年版（SQL:2023）と説明しています。一方、MySQL 9.7の公式マニュアル「MySQL Standards Compliance」の節は、SQL:2011を「最も新しい版」と記載したままです（2026年12月18日確認）。MySQLの準拠状況を読む際は、この節がSQL:2011までを前提に書かれている点に注意が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ節で、MySQLは「速度と信頼性を犠牲にしない範囲で標準SQLへの準拠を目指し、利用者の多くにとって便利になるならSQLの拡張も加える」という方針を示しています。つまり、MySQLで書いたSQLの一部は、ほかの製品ではそのまま動かない可能性があります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">標準SQLとMySQLの書き方の比較表（9項目）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MySQL 9.7の公式マニュアル「MySQL Extensions to Standard SQL」「MySQL Differences from Standard SQL」「Server SQL Modes」などの記述をもとに、標準SQLと書き方や結果が異なる主な項目を当サイトでまとめました。比較のため、PostgreSQL 19とSQLite 3.51.0の扱いも並べています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">標準SQL</th><th className="border border-slate-200 px-3 py-2 text-left">MySQL 9.7（既定の設定）</th><th className="border border-slate-200 px-3 py-2 text-left">PostgreSQL 19</th><th className="border border-slate-200 px-3 py-2 text-left">SQLite 3.51.0</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">文字列の連結</td><td className="border border-slate-200 px-3 py-2">'a' || 'b'</td><td className="border border-slate-200 px-3 py-2">|| は論理和（OR）。CONCAT('a','b') を使う</td><td className="border border-slate-200 px-3 py-2">'a' || 'b'</td><td className="border border-slate-200 px-3 py-2">'a' || 'b'</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CONCATにNULLを含む場合</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">結果がNULLになる</td><td className="border border-slate-200 px-3 py-2">NULLを無視して連結</td><td className="border border-slate-200 px-3 py-2">NULLを無視して連結</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">識別子（表名・列名）の引用符</td><td className="border border-slate-200 px-3 py-2">"select"（二重引用符）</td><td className="border border-slate-200 px-3 py-2">`select`（バッククォート）。ANSI_QUOTESモードで "select" も可</td><td className="border border-slate-200 px-3 py-2">"select"</td><td className="border border-slate-200 px-3 py-2">"select"。互換のため `select` と [select] も可</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">二重引用符で囲んだ値</td><td className="border border-slate-200 px-3 py-2">識別子</td><td className="border border-slate-200 px-3 py-2">文字列（ANSI_QUOTESモードでは識別子）</td><td className="border border-slate-200 px-3 py-2">識別子</td><td className="border border-slate-200 px-3 py-2">識別子。該当する列がないと文字列として扱う場合あり</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">取得する行数の制限</td><td className="border border-slate-200 px-3 py-2">OFFSET … FETCH FIRST n ROWS ONLY</td><td className="border border-slate-200 px-3 py-2">LIMIT n / LIMIT m, n / LIMIT n OFFSET m</td><td className="border border-slate-200 px-3 py-2">LIMIT と FETCH FIRST の両方</td><td className="border border-slate-200 px-3 py-2">LIMIT n OFFSET m（FETCH FIRSTは構文エラー）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">あれば更新・なければ追加</td><td className="border border-slate-200 px-3 py-2">MERGE</td><td className="border border-slate-200 px-3 py-2">INSERT … ON DUPLICATE KEY UPDATE、REPLACE（MERGE文はデータ操作文の一覧になし）</td><td className="border border-slate-200 px-3 py-2">MERGE、INSERT … ON CONFLICT</td><td className="border border-slate-200 px-3 py-2">INSERT … ON CONFLICT（ON DUPLICATE KEYは構文エラー）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">文字列の大文字・小文字の比較</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">既定では区別しない（照合順序による）</td><td className="border border-slate-200 px-3 py-2">（本記事では未確認）</td><td className="border border-slate-200 px-3 py-2">'abc' = 'ABC' は 0（区別する）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コメントの --</td><td className="border border-slate-200 px-3 py-2">-- から行末までが注釈</td><td className="border border-slate-200 px-3 py-2">-- の後に空白が必要。5--1 は注釈にならない</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">5--1 の --1 は注釈として扱われ、結果は 5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">GROUP BYにない非集計列</td><td className="border border-slate-200 px-3 py-2">SQL:1999以降は関数従属の場合のみ可</td><td className="border border-slate-200 px-3 py-2">既定（ONLY_FULL_GROUP_BY）では関数従属でなければエラー</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">エラーにならず、いずれかの行の値を返す</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（2026年12月18日）。MySQL列は公式マニュアルの記述、PostgreSQL列は公式ドキュメントの記述、SQLite列は当サイトで実行した結果と公式ドキュメントの記述です。「—」は、本記事で参照した資料に該当する記述がない、または比較の対象外の項目です。標準SQL列は、MySQL・PostgreSQL・SQLiteの各公式ドキュメントが「標準SQL」として説明している内容をもとにしています。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">移行で特に注意したい3項目</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>|| の意味</strong>：MySQLの既定では || は論理和です。PostgreSQLやSQLiteから移したSQLに 'a' || 'b' が含まれていても、文字列の連結にはなりません。公式マニュアルは、論理和としての || を非推奨（将来削除予定）としています</li>
            <li><strong>CONCATとNULL</strong>：同じCONCAT関数でも、MySQLは引数に1つでもNULLがあると結果がNULLになり、PostgreSQLとSQLiteはNULLを無視して連結します。氏名の連結などで結果が空になる不具合の原因になり得ます</li>
            <li><strong>UPSERTの書き方</strong>：MySQLの INSERT … ON DUPLICATE KEY UPDATE は、PostgreSQL・SQLiteの INSERT … ON CONFLICT と構文が異なります。SQLiteの公式ドキュメントは、自身のUPSERT（ON CONFLICT）を標準SQLではないと明記しています</li>
          </ul>
        </section>

        <section id="run" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じSQLを実行した結果（当サイトでSQLiteを実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較表のSQLite列は、当サイトのPC（macOS標準のsqlite3、SQLite 3.51.0）で次のSQLを実行して確かめました。表名に予約語（select）をあえて使い、引用符の違いを確認しています。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`SELECT 'My' || 'SQL' AS pipes;
SELECT 'My' || NULL AS pipes_null;
SELECT concat('My', NULL, 'SQL') AS concat_null;
SELECT 'abc' = 'ABC' AS eq_case;
SELECT 5--1
;
CREATE TABLE "select" (id INTEGER PRIMARY KEY, name TEXT, cnt INTEGER);
INSERT INTO "select" VALUES (1,'a',1),(2,'b',1),(3,'c',1);
SELECT \`select\`.name FROM \`select\` WHERE id = 2;
SELECT name FROM "select" ORDER BY id LIMIT 2 OFFSET 1;
SELECT name FROM "select" ORDER BY id OFFSET 1 ROWS FETCH FIRST 2 ROWS ONLY;
INSERT INTO "select" (id,name,cnt) VALUES (1,'a',1)
  ON CONFLICT(id) DO UPDATE SET cnt = cnt + 1;
INSERT INTO "select" (id,name,cnt) VALUES (1,'a',1)
  ON DUPLICATE KEY UPDATE cnt = cnt + 1;`}</code></pre>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">SQL</th><th className="border border-slate-200 px-3 py-2 text-left">SQLiteの実行結果（当サイト）</th><th className="border border-slate-200 px-3 py-2 text-left">MySQL 9.7の場合（公式マニュアルの記述）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">'My' || 'SQL'</td><td className="border border-slate-200 px-3 py-2">MySQL</td><td className="border border-slate-200 px-3 py-2">|| は論理和として扱われ、連結にはなりません。PIPES_AS_CONCATモードでは連結</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">'My' || NULL</td><td className="border border-slate-200 px-3 py-2">NULL（空の表示）</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">concat('My', NULL, 'SQL')</td><td className="border border-slate-200 px-3 py-2">MySQL</td><td className="border border-slate-200 px-3 py-2">CONCAT() は引数にNULLがあるとNULLを返します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">'abc' = 'ABC'</td><td className="border border-slate-200 px-3 py-2">0</td><td className="border border-slate-200 px-3 py-2">既定の照合順序では大文字・小文字を区別しません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5--1</td><td className="border border-slate-200 px-3 py-2">5（--1 が注釈）</td><td className="border border-slate-200 px-3 py-2">-- の後に空白がないため注釈にならないと説明されています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">`select`.name</td><td className="border border-slate-200 px-3 py-2">b</td><td className="border border-slate-200 px-3 py-2">バッククォートはMySQLの既定の識別子の引用符です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LIMIT 2 OFFSET 1</td><td className="border border-slate-200 px-3 py-2">b、c</td><td className="border border-slate-200 px-3 py-2">PostgreSQLとの互換のため LIMIT n OFFSET m に対応しています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">OFFSET 1 ROWS FETCH FIRST 2 ROWS ONLY</td><td className="border border-slate-200 px-3 py-2">構文エラー（near "OFFSET"）</td><td className="border border-slate-200 px-3 py-2">SELECT文の構文説明にFETCH FIRST句の記載はありません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ON CONFLICT(id) DO UPDATE</td><td className="border border-slate-200 px-3 py-2">id=1 の cnt が 1 → 2 に更新</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ON DUPLICATE KEY UPDATE</td><td className="border border-slate-200 px-3 py-2">構文エラー（near "DUPLICATE"）</td><td className="border border-slate-200 px-3 py-2">MySQLの構文です。重複する主キー・一意キーがあると既存行を更新します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトで2026年12月18日に実行。この機体にMySQLは入っていないため、MySQLでは未実行です。MySQL列は公式マニュアル9.7の該当節の記述で、実行結果ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SQLiteの公式ドキュメント「Quirks, Caveats, and Gotchas In SQLite」は、二重引用符の文字列を受け付ける仕様を、かつてMySQL 3.xとの互換のために入れたものと説明しています。製品どうしが互換のために互いの書き方を取り込んでいるため、ある製品で動いたSQLが標準SQLであるとは限りません。
          </p>
        </section>

        <section id="sqlmode" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">MySQLを標準SQLに近づける設定（SQLモード）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MySQLでは、sql_mode というシステム変数で、受け付ける構文やデータの検査の厳しさを切り替えられます。MySQL 9.7の既定のSQLモードは、ONLY_FULL_GROUP_BY、STRICT_TRANS_TABLES、NO_ZERO_IN_DATE、NO_ZERO_DATE、ERROR_FOR_DIVISION_BY_ZERO、NO_ENGINE_SUBSTITUTION の6つです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">SQLモード</th><th className="border border-slate-200 px-3 py-2 text-left">変わる挙動</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">PIPES_AS_CONCAT</td><td className="border border-slate-200 px-3 py-2">|| を論理和ではなく文字列の連結（CONCAT() と同じ）として扱う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ANSI_QUOTES</td><td className="border border-slate-200 px-3 py-2">" を識別子の引用符として扱う。二重引用符で文字列を囲めなくなる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ANSI</td><td className="border border-slate-200 px-3 py-2">REAL_AS_FLOAT、PIPES_AS_CONCAT、ANSI_QUOTES、IGNORE_SPACE をまとめて有効にする</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ONLY_FULL_GROUP_BY</td><td className="border border-slate-200 px-3 py-2">GROUP BYにない非集計列を、関数従属でない限りエラーにする（既定で有効）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：MySQL 9.7 Reference Manual「Server SQL Modes」「MySQL Standards Compliance」。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式マニュアルは、サーバーを --ansi オプションで起動するとSQLモード「ANSI」に加えてトランザクション分離レベルもSERIALIZABLEになり、SQLモードだけを 'ANSI' に設定した場合と同じではないと説明しています。既存のアプリケーションは既定のSQLモードを前提に書かれていることが多いため、本番環境で設定を変える場合は影響の確認が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、MySQL 9.7では、論理演算子の || ・ && ・ ! はいずれも標準ではない拡張として非推奨とされ、標準SQLの OR・AND・NOT を使うよう案内されています（|| はPIPES_AS_CONCATが有効な場合を除く）。新しく書くSQLでは、標準の書き方を選んでおくと将来の移行が楽になります。
          </p>
        </section>

        <section id="release" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">MySQLのバージョンとサポート、利用の動向</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MySQLは、長期サポートのLTSと、新機能を先に取り込むInnovationの2系統で公開されています。公式マニュアルによると、LTSはOracle Lifetime Support Policyに従い、5年間のPremier Supportと3年間のExtended Supportの対象です。Innovationは次のInnovationが出るまでのサポートです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">系統</th><th className="border border-slate-200 px-3 py-2 text-left">主な版</th><th className="border border-slate-200 px-3 py-2 text-left">公開日</th><th className="border border-slate-200 px-3 py-2 text-left">特徴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">LTS</td><td className="border border-slate-200 px-3 py-2">9.7</td><td className="border border-slate-200 px-3 py-2">9.7.0：2026年4月21日／最新 9.7.4.1：2026年11月24日</td><td className="border border-slate-200 px-3 py-2">機能の追加・削除は最初の版（9.7.0）のみ。LTS内で挙動を変えない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">LTS</td><td className="border border-slate-200 px-3 py-2">8.4</td><td className="border border-slate-200 px-3 py-2">8.4.0：2024年4月30日／最新 8.4.13.1：2026年11月24日</td><td className="border border-slate-200 px-3 py-2">8.4 から 9.7 への更新に対応。LTSを飛ばした更新は非対応</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Innovation</td><td className="border border-slate-200 px-3 py-2">9.0〜9.6</td><td className="border border-slate-200 px-3 py-2">9.0.0：2024年7月1日〜9.6.0：2026年1月20日</td><td className="border border-slate-200 px-3 py-2">標準SQLに合わせるための挙動の変更も含む</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：MySQL 9.7 Reference Manual「MySQL Releases: Innovation and LTS」、MySQL 9.7 Release Notes、MySQL 8.4 Release Notes（2026年12月18日確認）。サポートの終了日はOracleのLifetime Support Policyでご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式マニュアルは、Innovation版では「MySQLをSQL標準に沿った挙動に変えること」による挙動の変更があり得ると説明しています。標準SQLとの違いは固定されたものではなく、版によって変わる点に留意が必要です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">DB-Engines Rankingでの位置（2026年12月）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">順位</th><th className="border border-slate-200 px-3 py-2 text-left">データベース</th><th className="border border-slate-200 px-3 py-2 text-right">スコア</th><th className="border border-slate-200 px-3 py-2 text-right">前年同月比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1位</td><td className="border border-slate-200 px-3 py-2">Oracle</td><td className="border border-slate-200 px-3 py-2 text-right">1,068.77</td><td className="border border-slate-200 px-3 py-2 text-right">−165.63</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2位</td><td className="border border-slate-200 px-3 py-2">MySQL</td><td className="border border-slate-200 px-3 py-2 text-right">812.88</td><td className="border border-slate-200 px-3 py-2 text-right">−55.62</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3位</td><td className="border border-slate-200 px-3 py-2">Microsoft SQL Server</td><td className="border border-slate-200 px-3 py-2 text-right">689.65</td><td className="border border-slate-200 px-3 py-2 text-right">−32.87</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4位</td><td className="border border-slate-200 px-3 py-2">PostgreSQL</td><td className="border border-slate-200 px-3 py-2 text-right">689.23</td><td className="border border-slate-200 px-3 py-2 text-right">+29.81</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">11位</td><td className="border border-slate-200 px-3 py-2">SQLite</td><td className="border border-slate-200 px-3 py-2 text-right">95.06</td><td className="border border-slate-200 px-3 py-2 text-right">−7.55</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：DB-Engines「DB-Engines Ranking」2026年12月（2026年12月18日確認）。スコアは検索エンジンでの言及数、Google Trendsの検索頻度、Stack Overflowなどの質問数、求人での言及数などから算出した人気の指標で、DB-Enginesは導入数や実際の利用量を測るものではないと説明しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            MySQLは2位を維持していますが、前年同月からスコアが下がり、PostgreSQLは上がっています。開発者が実際に使ったデータベースの割合（Stack Overflow Developer Survey 2025）は<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>に掲載しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職での書き分け方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書やスキルシートでは、言語としてのSQLと、製品としてのMySQLを分けて書くと、経験の中身が伝わりやすくなります（当サイトの整理）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>SQL（言語）</strong>：結合・集計・ウィンドウ関数・サブクエリなど、どの製品でも通じる技能。分析やバッチ処理の経験はこちらに書きます</li>
            <li><strong>MySQL（製品）</strong>：使った版（8.4、9.7など）、SQLモードや照合順序の設定、レプリケーション、バックアップ、性能改善など。製品の運用経験はこちらに書きます</li>
            <li><strong>移行の経験</strong>：MySQLとPostgreSQLの間の移行では、本記事の比較表にある || ・CONCAT・UPSERT・識別子の引用符が書き換えの対象になります。移行を担当した経験は、両方の製品の違いを理解している根拠として示せます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            MySQLのスキルを軸にした求人の傾向は<Link href="/skill/mysql/" className="text-blue-600 hover:underline">MySQLスキルで転職</Link>、データベースを専門にする職種の仕事内容は<Link href="/knowledge/database-engineer/" className="text-blue-600 hover:underline">データベースエンジニアとは</Link>でご説明しています。Oracle Databaseの資格は<Link href="/knowledge/oracle-master/" className="text-blue-600 hover:underline">ORACLE MASTERの難易度</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月18日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>MySQL 9.7 Reference Manual「1.7 MySQL Standards Compliance」：<a href="https://dev.mysql.com/doc/refman/9.7/en/compatibility.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/compatibility.html</a></li>
            <li>MySQL 9.7 Reference Manual「1.7.1 MySQL Extensions to Standard SQL」：<a href="https://dev.mysql.com/doc/refman/9.7/en/extensions-to-ansi.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/extensions-to-ansi.html</a></li>
            <li>MySQL 9.7 Reference Manual「1.7.2 MySQL Differences from Standard SQL」：<a href="https://dev.mysql.com/doc/refman/9.7/en/differences-from-ansi.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/differences-from-ansi.html</a></li>
            <li>MySQL 9.7 Reference Manual「1.7.2.4 '--' as the Start of a Comment」：<a href="https://dev.mysql.com/doc/refman/9.7/en/ansi-diff-comments.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/ansi-diff-comments.html</a></li>
            <li>MySQL 9.7 Reference Manual「7.1.11 Server SQL Modes」：<a href="https://dev.mysql.com/doc/refman/9.7/en/sql-mode.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/sql-mode.html</a></li>
            <li>MySQL 9.7 Reference Manual「14.4.3 Logical Operators」：<a href="https://dev.mysql.com/doc/refman/9.7/en/logical-operators.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/logical-operators.html</a></li>
            <li>MySQL 9.7 Reference Manual「14.8 String Functions and Operators」：<a href="https://dev.mysql.com/doc/refman/9.7/en/string-functions.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/string-functions.html</a></li>
            <li>MySQL 9.7 Reference Manual「11.2 Schema Object Names」：<a href="https://dev.mysql.com/doc/refman/9.7/en/identifiers.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/identifiers.html</a></li>
            <li>MySQL 9.7 Reference Manual「15.2.13 SELECT Statement」：<a href="https://dev.mysql.com/doc/refman/9.7/en/select.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/select.html</a></li>
            <li>MySQL 9.7 Reference Manual「15.2 Data Manipulation Statements」：<a href="https://dev.mysql.com/doc/refman/9.7/en/sql-data-manipulation-statements.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/sql-data-manipulation-statements.html</a></li>
            <li>MySQL 9.7 Reference Manual「15.2.7.2 INSERT ... ON DUPLICATE KEY UPDATE Statement」：<a href="https://dev.mysql.com/doc/refman/9.7/en/insert-on-duplicate.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/insert-on-duplicate.html</a></li>
            <li>MySQL 9.7 Reference Manual「14.19.3 MySQL Handling of GROUP BY」：<a href="https://dev.mysql.com/doc/refman/9.7/en/group-by-handling.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/group-by-handling.html</a></li>
            <li>MySQL 9.7 Reference Manual「1.3 MySQL Releases: Innovation and LTS」：<a href="https://dev.mysql.com/doc/refman/9.7/en/mysql-releases.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/refman/9.7/en/mysql-releases.html</a></li>
            <li>MySQL 9.7 Release Notes：<a href="https://dev.mysql.com/doc/relnotes/mysql/9.7/en/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/relnotes/mysql/9.7/en/</a></li>
            <li>MySQL 8.4 Release Notes：<a href="https://dev.mysql.com/doc/relnotes/mysql/8.4/en/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dev.mysql.com/doc/relnotes/mysql/8.4/en/</a></li>
            <li>MySQL「MySQL Community Edition」：<a href="https://www.mysql.com/products/community/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mysql.com/products/community/</a></li>
            <li>MySQL「Commercial License for OEMs, ISVs and VARs」：<a href="https://www.mysql.com/about/legal/licensing/oem/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mysql.com/about/legal/licensing/oem/</a></li>
            <li>PostgreSQL Documentation 19「Appendix D. SQL Conformance」：<a href="https://www.postgresql.org/docs/current/features.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.postgresql.org/docs/current/features.html</a></li>
            <li>PostgreSQL Documentation 19「SELECT」：<a href="https://www.postgresql.org/docs/current/sql-select.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.postgresql.org/docs/current/sql-select.html</a></li>
            <li>PostgreSQL Documentation 19「MERGE」：<a href="https://www.postgresql.org/docs/current/sql-merge.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.postgresql.org/docs/current/sql-merge.html</a></li>
            <li>PostgreSQL Documentation 19「INSERT」：<a href="https://www.postgresql.org/docs/current/sql-insert.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.postgresql.org/docs/current/sql-insert.html</a></li>
            <li>PostgreSQL Documentation 19「String Functions and Operators」：<a href="https://www.postgresql.org/docs/current/functions-string.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.postgresql.org/docs/current/functions-string.html</a></li>
            <li>PostgreSQL Documentation 19「Lexical Structure」：<a href="https://www.postgresql.org/docs/current/sql-syntax-lexical.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.postgresql.org/docs/current/sql-syntax-lexical.html</a></li>
            <li>SQLite「The UPSERT clause」：<a href="https://www.sqlite.org/lang_upsert.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sqlite.org/lang_upsert.html</a></li>
            <li>SQLite「SQLite Keywords」：<a href="https://www.sqlite.org/lang_keywords.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sqlite.org/lang_keywords.html</a></li>
            <li>SQLite「Quirks, Caveats, and Gotchas In SQLite」：<a href="https://www.sqlite.org/quirks.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sqlite.org/quirks.html</a></li>
            <li>SQLite「Built-In Scalar SQL Functions」：<a href="https://www.sqlite.org/lang_corefunc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sqlite.org/lang_corefunc.html</a></li>
            <li>DB-Engines「DB-Engines Ranking」（2026年12月）：<a href="https://db-engines.com/en/ranking" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://db-engines.com/en/ranking</a></li>
            <li>DB-Engines「Method of calculating the scores of the DB-Engines Ranking」：<a href="https://db-engines.com/en/ranking_definition" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://db-engines.com/en/ranking_definition</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SQLの基礎", href: "/knowledge/sql-basics/" },
              { name: "MySQLスキルで転職", href: "/skill/mysql/" },
              { name: "データベースエンジニアとは", href: "/knowledge/database-engineer/" },
              { name: "PostgreSQLスキルで転職", href: "/skill/postgresql/" },
              { name: "データベースエンジニア転職の進め方", href: "/skill/sql/" },
              { name: "ORACLE MASTERの難易度", href: "/knowledge/oracle-master/" },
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
