import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "マイグレーションとは？IT用語としての意味と5つの方式、データ移行で起こる失敗を実行例で解説【2027年】";
const DESCRIPTION =
  "マイグレーションの意味を、システム移行とデータベースの変更管理の2つに分けて説明します。クラウド移行の5つの方式の選び方と、件数が一致しても誤りが残る例、文字コードの変換で失敗する文字を実行結果で示します。";
const URL = "/knowledge/system-migration/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "types", label: "マイグレーションの2つの意味" },
  { id: "methods", label: "クラウドへ移行する5つの方式" },
  { id: "data", label: "データ移行の失敗例：件数が一致しても、正しいとは限らない" },
  { id: "encoding", label: "文字コードの変換で失敗する文字" },
  { id: "db", label: "Web開発で使う、データベースのマイグレーション" },
  { id: "steps", label: "システム移行の進め方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "マイグレーションとコンバージョンの違いは何ですか？",
    a: "マイグレーションは、別の環境へ移す作業の全体を指します。コンバージョンは「変換」の意味で、データの形式やプログラムの言語を変換する作業を指す場合に使われます。",
  },
  {
    q: "データ移行とマイグレーションは同じですか？",
    a: "データ移行は、マイグレーションの一部です。システムの移行には、データに加えて、サーバー、アプリケーション、利用者の手順の移行も含まれます。",
  },
  {
    q: "リホストはどのような場合に選びますか？",
    a: "安定しているシステムを、少ない変更で期限までに移したい場合です。もとからある性能や設計の問題は残るため、移行後の改善も計画する必要があります。",
  },
  {
    q: "マイグレーションのファイルは、適用後に書き換えてもよいですか？",
    a: "共有した後の書き換えは避けるのが一般的です。適用済みの環境には反映されず、環境ごとに構造がずれるおそれがあるためです。修正は、新しいマイグレーションとして追加します。",
  },
];

export default function SystemMigrationPage() {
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
          { name: "マイグレーションとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">マイグレーションとは？IT用語としての意味と5つの方式、データ移行で起こる失敗を実行例で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】マイグレーションとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>マイグレーション（migration）は「移行」を意味する言葉で、ITでは、システムやデータを別の環境へ移すことを指します。Web開発では、データベースの構造の変更を順番に記録し、適用する仕組みも「マイグレーション」と呼びます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・クラウドへ移す方式は、変更の少ない順に、リホスト・リプラットフォーム・リファクター・再設計・リビルドの5つに整理できます</li>
              <li>・当サイトの実行例では、移行の前後で件数が一致していても、4件中すべてのデータに確認が必要な点が残りました</li>
              <li>・文字コードの変換では、「①」「㈱」「髙」などが失敗の原因になります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            会話や求人票で「マイグレーション」と出てきた場合は、システム全体の移行と、データベースの変更管理のどちらを指すかを、前後の文から確認する必要があります。本記事では、両方を順に説明します。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "Microsoft Learn（クラウド導入、Entity Framework Core）、Google Cloudの公式資料",
            "Ruby on Rails Guides、SQLite、Unicodeの文字コード表",
            "データの取り込みと文字コードの変換は、当サイトがPython 3.9.6・SQLite 3.51.0で2027年1月1日に実行（商品データは架空）",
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

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">マイグレーションの2つの意味</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-left">使われる場面</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">システムの移行</td><td className="border border-slate-200 px-3 py-2">サーバー、アプリケーション、データ</td><td className="border border-slate-200 px-3 py-2">老朽化した機器の入れ替え、クラウドへの移行、別の言語への書き換え</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データベースの変更管理</td><td className="border border-slate-200 px-3 py-2">テーブルや列などの構造</td><td className="border border-slate-200 px-3 py-2">Webアプリの機能を追加するときの、構造の変更</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            移行に近い言葉に「リプレイス」と「モダナイゼーション」があります。一般に、リプレイスは古い機器やシステムを新しいものに置き換えること、モダナイゼーションは古くなったシステムを現在の技術や業務に合わせて作り変えることを指します。会社によって使い方が異なるため、対象の範囲を確認することが大切です。
          </p>
        </section>

        <section id="methods" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クラウドへ移行する5つの方式</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftの<a href="https://learn.microsoft.com/ja-jp/azure/cloud-adoption-framework/plan/select-cloud-migration-strategy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">クラウド導入の資料</a>は、移行の方式を5つに分けています。変更が多いほどクラウドの利点を得やすい一方、時間と技術が必要になります。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">方式</th><th className="border border-slate-200 px-3 py-2 text-left">変えるもの</th><th className="border border-slate-200 px-3 py-2 text-left">向いている場合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">リホスト</td><td className="border border-slate-200 px-3 py-2">動かす場所だけ</td><td className="border border-slate-200 px-3 py-2">安定しているシステムを、期限までに移したい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リプラットフォーム</td><td className="border border-slate-200 px-3 py-2">動かす基盤と、少量のコード</td><td className="border border-slate-200 px-3 py-2">更新作業やサーバー管理の手間を減らしたい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リファクター</td><td className="border border-slate-200 px-3 py-2">コードの内部</td><td className="border border-slate-200 px-3 py-2">技術的負債があり、保守の費用が高い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">再設計（リアーキテクト）</td><td className="border border-slate-200 px-3 py-2">構成とコード</td><td className="border border-slate-200 px-3 py-2">今の設計では、規模の拡大や機能の追加が難しい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リビルド</td><td className="border border-slate-200 px-3 py-2">全体を新しく作る</td><td className="border border-slate-200 px-3 py-2">古すぎて、部分的な改善が現実的でない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ資料は、移行の前に、システムごとに「廃止する」「そのまま残す」「既製のサービスに置き換える」「移行する」を決めることも説明しています。使われていないシステムを先に廃止すると、移行の対象と費用を減らせます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            用語は提供元によって異なります。Google Cloudの資料にも、<a href="https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">リホスト・リプラットフォーム・リファクター</a>などの区分があります。なお、リホストでは、もとからある性能や信頼性の問題は解決しません。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データ移行の失敗例：件数が一致しても、正しいとは限らない</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データの移行では「移行元と移行先の件数が同じか」を確認します。件数だけでは見つからない誤りを示すため、架空の商品データ4件をCSVで用意し、データベース（SQLite）へ取り込みました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`code,name,price,stock,updated
00123,ねじ M4,120,500,2026/12/01
00124,ねじ M5,,300,2026/12/01
00125,"ワッシャー, 小",15.5,1000,2026/02/30
123,ねじ M4(旧),110,0,1999/99/99`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            商品コードと価格の列を整数型にして取り込むと、エラーは0件、件数も4件で一致しました。しかし、中身には次の問題がありました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">元のデータ</th><th className="border border-slate-200 px-3 py-2 text-left">取り込んだ後</th><th className="border border-slate-200 px-3 py-2 text-left">問題</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">商品コード 00123 と 123</td><td className="border border-slate-200 px-3 py-2">どちらも 123</td><td className="border border-slate-200 px-3 py-2">先頭の0が消え、別の商品が同じコードになりました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">価格が空欄</td><td className="border border-slate-200 px-3 py-2">空の文字列</td><td className="border border-slate-200 px-3 py-2">整数の列に、数値ではない値が残りました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">価格 15.5</td><td className="border border-slate-200 px-3 py-2">15.5</td><td className="border border-slate-200 px-3 py-2">整数の列に、小数が残りました</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">更新日 2026/02/30、1999/99/99</td><td className="border border-slate-200 px-3 py-2">そのまま</td><td className="border border-slate-200 px-3 py-2">存在しない日付が残りました</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            次に、商品コードを文字列型の主キーにし、型を厳密に確認する<a href="https://www.sqlite.org/stricttables.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">STRICT</a>の設定で取り込みました。価格が空欄の行と、小数の行は、エラーとして止まりました。一方、存在しない日付と、桁数の足りない商品コードは、この設定でも取り込まれました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            桁数・価格・日付の3項目を、取り込む前にプログラムで確認すると、4件のうち3件に問題が見つかりました。残る1件（00123）も、列の型を誤ると先頭の0が失われます。移行の計画には、件数の確認に加え、項目ごとの規則の確認と、合計金額などの照合を入れる必要があります。
          </p>
        </section>

        <section id="encoding" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">文字コードの変換で失敗する文字</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            古いシステムのデータは、Shift_JIS系やEUC-JPの文字コードで保存されている場合があります。Pythonの<a href="https://docs.python.org/ja/3/library/codecs.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">標準の文字コード変換</a>を使い、7つの文字列を変換できるか調べました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">文字列</th><th className="border border-slate-200 px-3 py-2 text-left">shift_jis</th><th className="border border-slate-200 px-3 py-2 text-left">cp932</th><th className="border border-slate-200 px-3 py-2 text-left">euc_jp</th><th className="border border-slate-200 px-3 py-2 text-left">utf-8</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">山田商店</td><td className="border border-slate-200 px-3 py-2">8バイト</td><td className="border border-slate-200 px-3 py-2">8バイト</td><td className="border border-slate-200 px-3 py-2">8バイト</td><td className="border border-slate-200 px-3 py-2">12バイト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">①番倉庫</td><td className="border border-slate-200 px-3 py-2">不可（①）</td><td className="border border-slate-200 px-3 py-2">8バイト</td><td className="border border-slate-200 px-3 py-2">不可（①）</td><td className="border border-slate-200 px-3 py-2">12バイト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">㈱サンプル</td><td className="border border-slate-200 px-3 py-2">不可（㈱）</td><td className="border border-slate-200 px-3 py-2">10バイト</td><td className="border border-slate-200 px-3 py-2">不可（㈱）</td><td className="border border-slate-200 px-3 py-2">15バイト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">東京～大阪</td><td className="border border-slate-200 px-3 py-2">不可（～）</td><td className="border border-slate-200 px-3 py-2">10バイト</td><td className="border border-slate-200 px-3 py-2">不可（～）</td><td className="border border-slate-200 px-3 py-2">15バイト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">髙橋</td><td className="border border-slate-200 px-3 py-2">不可（髙）</td><td className="border border-slate-200 px-3 py-2">4バイト</td><td className="border border-slate-200 px-3 py-2">不可（髙）</td><td className="border border-slate-200 px-3 py-2">6バイト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">𠮷野家</td><td className="border border-slate-200 px-3 py-2">不可（𠮷）</td><td className="border border-slate-200 px-3 py-2">不可（𠮷）</td><td className="border border-slate-200 px-3 py-2">不可（𠮷）</td><td className="border border-slate-200 px-3 py-2">10バイト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">😀</td><td className="border border-slate-200 px-3 py-2">不可</td><td className="border border-slate-200 px-3 py-2">不可</td><td className="border border-slate-200 px-3 py-2">不可</td><td className="border border-slate-200 px-3 py-2">4バイト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトがPython 3.9.6で2027年1月1日に実行した結果です。列名は、Pythonでの文字コードの名前です。cp932は、Windowsで使われるShift_JIS系の文字コードです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この結果から、移行のときに注意する点が3つわかります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>Windowsで作ったデータを「shift_jis」として扱うと、「①」「㈱」「髙」などで失敗します。cp932を指定すると変換できました</li>
            <li>波形の記号は、見た目が似た2つの文字があります。同じバイト列（0x8160）が、<a href="https://www.unicode.org/Public/MAPPINGS/VENDORS/MICSFT/WINDOWS/CP932.TXT" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">cp932では「～」（U+FF5E）</a>、Pythonのshift_jisでは「〜」（U+301C）になり、検索や照合で一致しなくなります</li>
            <li>UTF-8では、多くの漢字が1文字3バイトになります。「8バイトまで」のように、バイト数で長さを決めている項目では、「山田商店」が入らなくなります</li>
          </ul>
        </section>

        <section id="db" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Web開発で使う、データベースのマイグレーション</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Web開発のマイグレーションは、テーブルの作成や列の追加を、1つずつファイルやコードとして記録し、順番に適用する仕組みです。<a href="https://guides.rubyonrails.org/active_record_migrations.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Ruby on Rails</a>や<a href="https://learn.microsoft.com/ja-jp/ef/core/managing-schemas/migrations/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">.NETのEntity Framework Core</a>などが、この機能を備えています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕組みを確かめるため、適用済みの番号を<a href="https://www.sqlite.org/pragma.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">データベース内の値（user_version）</a>に記録する、小さなプログラムを作りました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import sqlite3

MIGRATIONS = [
    "CREATE TABLE item(code TEXT PRIMARY KEY, name TEXT NOT NULL)",
    "ALTER TABLE item ADD COLUMN stock INTEGER NOT NULL DEFAULT 0",
    "CREATE INDEX idx_item_name ON item(name)",
]

def migrate(db):
    done = db.execute("PRAGMA user_version").fetchone()[0]
    for no, sql in enumerate(MIGRATIONS[done:], done + 1):
        db.execute(sql)
        db.execute(f"PRAGMA user_version = {no}")
        print("適用:", no)
    print("現在の番号:", db.execute("PRAGMA user_version").fetchone()[0])

db = sqlite3.connect(":memory:")
migrate(db)   # 1回目
migrate(db)   # 2回目`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            実行結果は次のとおりです。2回目の実行では、適用済みの変更が繰り返されません。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`適用: 1
適用: 2
適用: 3
現在の番号: 3
現在の番号: 3`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            この仕組みにより、開発者のパソコン、テスト環境、本番環境の構造をそろえられます。ただし、列の削除のように元のデータが失われる変更は、番号を戻しても復元できません。適用する前に、バックアップと復元の手順を確認する必要があります。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">システム移行の進め方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>対象のシステム、データ、連携先を一覧にする</li>
            <li>廃止・継続・置き換え・移行のどれにするかを決める</li>
            <li>方式を選び、止められる時間と、元に戻す条件を決める</li>
            <li>本番に近いデータで移行を試し、件数・項目・合計を照合する</li>
            <li>切り替えを行い、決めた期間は元の環境を残す</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">一般的な流れを当サイトで整理したものです。個人情報を含むデータで試す場合は、社内の規則に沿った取り扱いが必要です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            移行の仕事では、新しい技術に加え、古いシステムの仕様を読み解く力も求められます。古い言語からの移行は<Link href="/knowledge/cobol-future/" className="text-blue-600 hover:underline">COBOLの将来性</Link>、移行のきっかけになる問題は<Link href="/knowledge/technical-debt/" className="text-blue-600 hover:underline">技術的負債とは</Link>で説明しています。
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
            <li>Microsoft「クラウド移行戦略の選択」：<a href="https://learn.microsoft.com/ja-jp/azure/cloud-adoption-framework/plan/select-cloud-migration-strategy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/cloud-adoption-framework/plan/select-cloud-migration-strategy</a></li>
            <li>Google Cloud「Migrate to Google Cloud: Get started」：<a href="https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started</a></li>
            <li>Microsoft「EF Core 移行の概要」：<a href="https://learn.microsoft.com/ja-jp/ef/core/managing-schemas/migrations/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/ef/core/managing-schemas/migrations/</a></li>
            <li>Ruby on Rails Guides「Active Record Migrations」：<a href="https://guides.rubyonrails.org/active_record_migrations.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://guides.rubyonrails.org/active_record_migrations.html</a></li>
            <li>SQLite「STRICT Tables」：<a href="https://www.sqlite.org/stricttables.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sqlite.org/stricttables.html</a></li>
            <li>SQLite「PRAGMA Statements」：<a href="https://www.sqlite.org/pragma.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sqlite.org/pragma.html</a></li>
            <li>Python「codecs」：<a href="https://docs.python.org/ja/3/library/codecs.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/library/codecs.html</a></li>
            <li>Unicode「cp932 to Unicode table」：<a href="https://www.unicode.org/Public/MAPPINGS/VENDORS/MICSFT/WINDOWS/CP932.TXT" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.unicode.org/Public/MAPPINGS/VENDORS/MICSFT/WINDOWS/CP932.TXT</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "技術的負債とは", href: "/knowledge/technical-debt/" },
              { name: "COBOLの将来性", href: "/knowledge/cobol-future/" },
              { name: "SQLの基礎", href: "/knowledge/sql-basics/" },
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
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
