import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "DWHとは｜データベース・データレイクとの違いと列指向の仕組み【2026年】";
const DESCRIPTION =
  "DWH（データウェアハウス）とは、複数のシステムのデータを集め、分析しやすい形で保管する仕組みです。データベース・データレイク・データマートとの違い、列指向で読み取り量が減る理由の実測、料金の考え方を整理しました。";
const URL = "/knowledge/data-warehouse/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "データベース・データレイク・データマートとの違い" },
  { id: "flow", label: "DWHにデータが入るまでの流れ" },
  { id: "column", label: "列指向の仕組みと実測結果" },
  { id: "price", label: "主なサービスと料金の考え方" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "DWHとデータベースの違いは何ですか？",
    a: "データベースは日々の取引を正確に記録・更新するための仕組みで、DWHは複数のシステムから集めた大量のデータを分析するための仕組みです。",
  },
  {
    q: "ExcelをDWHの代わりに使えますか？",
    a: "データの量が少なく、利用者が限られる場合は、Excelで足りることもあります。複数のシステムのデータを継続して集める場合や、多人数で同じ数値を使う場合は、DWHが候補になります。",
  },
  {
    q: "DWHとBIツールの違いは何ですか？",
    a: "DWHはデータを保管し、集計する場所です。BIツールは、その結果をグラフや表で表示する道具です。両方を組み合わせて使います。",
  },
  {
    q: "DWHの導入にはどのくらいの費用がかかりますか？",
    a: "データ量、利用回数、地域によって異なります。使った分だけ支払うクラウドサービスでは、小規模に試すこともできます。運用する人件費も含めて見積もる必要があります。",
  },
];

export default function DataWarehousePage() {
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
          { name: "DWHとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">DWH（データウェアハウス）とは｜データベースとの違いと仕組み</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】DWHとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>DWH（データウェアハウス）とは、販売・顧客・会計など複数のシステムからデータを集め、分析や意思決定に使いやすい形で保管する仕組みです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・通常のデータベースは日々の取引の記録、DWHは大量のデータの分析を目的とします。</li>
              <li>・多くのDWHは、データを列ごとに保存する「列指向」を採用し、必要な列だけを読み取ります。</li>
              <li>・当サイトの実測では、100万行の合計を求めるための読み取り量が、行ごとの保存の約13%で済みました。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            DWHは「Data Warehouse」の略で、直訳すると「データの倉庫」です。代表的なクラウドサービスに、Google CloudのBigQuery、AWSのAmazon Redshift、Snowflakeがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは、各社の公式資料をもとに違いと仕組みを説明し、列指向の効果を手元のプログラムで確かめた結果を掲載します。
          </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "AWS・Google Cloud の公式解説",
            "BigQuery・Amazon Redshift の料金ページ",
            "列指向の実測（当サイト）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">データベース・データレイク・データマートとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">目的</th><th className="border border-slate-200 px-3 py-2 text-left">保存するデータ</th><th className="border border-slate-200 px-3 py-2 text-left">主な利用者</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">データベース</td><td className="border border-slate-200 px-3 py-2">日々の取引の記録と更新</td><td className="border border-slate-200 px-3 py-2">現在の業務データ</td><td className="border border-slate-200 px-3 py-2">業務システム</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">DWH</td><td className="border border-slate-200 px-3 py-2">複数のデータをまとめた分析</td><td className="border border-slate-200 px-3 py-2">整理された現在と過去のデータ</td><td className="border border-slate-200 px-3 py-2">分析担当者・経営層</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データマート</td><td className="border border-slate-200 px-3 py-2">特定の部署の分析</td><td className="border border-slate-200 px-3 py-2">DWHなどから切り出した範囲</td><td className="border border-slate-200 px-3 py-2">財務・営業などの部署</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データレイク</td><td className="border border-slate-200 px-3 py-2">あらゆるデータの保管</td><td className="border border-slate-200 px-3 py-2">表形式・画像・文章などを含む元のデータ</td><td className="border border-slate-200 px-3 py-2">データサイエンティストなど</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AWS「データウェアハウスとは」、Google Cloud「データ ウェアハウスとは」をもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWSは、データマートを「特定のチームや部署のニーズに対応したデータウェアハウス」と説明しています。また、DWHでは表形式での整理が必要なのに対し、データレイクは形式が決まっていないデータも保管できます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実際の企業では、どれか1つを選ぶのではなく、組み合わせて使います。例えば、データレイクに元のデータを置き、必要な部分を整えてDWHに移し、部署ごとのデータマートを作る流れです。
          </p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">DWHにデータが入るまでの流れ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DWHのデータは、業務システムから次の手順で取り込まれます。この手順は、抽出（Extract）・変換（Transform）・読み込み（Load）の頭文字から「ETL」と呼ばれます。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>抽出</strong>：販売管理や顧客管理などのシステムからデータを取り出します。</li>
            <li><strong>変換</strong>：日付の形式や商品コードをそろえ、重複や誤りを取り除きます。</li>
            <li><strong>読み込み</strong>：整えたデータをDWHに保存します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            先に読み込み、DWHの中で変換する「ELT」という方式もあります。利用者は、BIツールやSQLを使って結果を確認します。SQLの基本は<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの解説</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            分析を業務用のデータベースから切り離すことには、集計の負荷で業務システムが遅くなることを防ぐ効果もあります。
          </p>
        </section>

        <section id="column" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">列指向の仕組みと実測結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            一般的なデータベースは、1件のデータの全項目を続けて保存します（行指向）。多くのDWHは、項目ごとにまとめて保存します（列指向）。売上の合計だけが必要な場合、列指向なら金額の列だけを読めば済みます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、乱数で作った100万行・8列の売上データを2通りの形式でファイルに保存し、読み取りに必要な量を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">処理</th><th className="border border-slate-200 px-3 py-2 text-right">行指向</th><th className="border border-slate-200 px-3 py-2 text-right">列指向</th><th className="border border-slate-200 px-3 py-2 text-right">行指向に対する割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">金額の合計を求める</td><td className="border border-slate-200 px-3 py-2 text-right">31.0MB</td><td className="border border-slate-200 px-3 py-2 text-right">4.0MB</td><td className="border border-slate-200 px-3 py-2 text-right">12.9%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">都道府県別に金額を集計する</td><td className="border border-slate-200 px-3 py-2 text-right">31.0MB</td><td className="border border-slate-200 px-3 py-2 text-right">7.0MB</td><td className="border border-slate-200 px-3 py-2 text-right">22.6%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1件の全項目を取り出す</td><td className="border border-slate-200 px-3 py-2 text-right">31バイト（1か所）</td><td className="border border-slate-200 px-3 py-2 text-right">31バイト（8か所に分散）</td><td className="border border-slate-200 px-3 py-2 text-right">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">圧縮後の全体の大きさ</td><td className="border border-slate-200 px-3 py-2 text-right">9.96MB</td><td className="border border-slate-200 px-3 py-2 text-right">8.33MB</td><td className="border border-slate-200 px-3 py-2 text-right">83.7%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実測・計算（2026年12月24日）。整数7列と文字3バイトの1列からなる固定長のデータをPythonで作成。圧縮はzlib（レベル6）。1MB＝100万バイト。実際のDWHの性能を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            列数が多い表ほど、列指向で読み取り量を減らせる余地は大きくなります。反対に、1件の全項目を取り出す処理では、データが8か所に分かれるため不利です。注文の登録や更新に通常のデータベースが使われるのは、このためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            圧縮後の大きさも列指向のほうが小さくなりました。同じ種類の値が並ぶため、圧縮しやすくなります。
          </p>
        </section>

        <section id="price" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なサービスと料金の考え方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">サービス</th><th className="border border-slate-200 px-3 py-2 text-left">提供会社</th><th className="border border-slate-200 px-3 py-2 text-left">料金の決まり方</th><th className="border border-slate-200 px-3 py-2 text-left">公式の表示価格</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">BigQuery</td><td className="border border-slate-200 px-3 py-2">Google Cloud</td><td className="border border-slate-200 px-3 py-2">処理したデータ量、または確保した計算能力</td><td className="border border-slate-200 px-3 py-2">1TiBあたり6.25ドル（毎月1TiBまで無料）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Amazon Redshift</td><td className="border border-slate-200 px-3 py-2">AWS</td><td className="border border-slate-200 px-3 py-2">起動しているサーバー、または使った計算能力</td><td className="border border-slate-200 px-3 py-2">1時間あたり0.543ドルから（サーバーレスは1.50ドルから）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Snowflake</td><td className="border border-slate-200 px-3 py-2">Snowflake</td><td className="border border-slate-200 px-3 py-2">計算とデータ保存を分けた構造</td><td className="border border-slate-200 px-3 py-2">当サイトでは価格を確認できていません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の公式ページ（2026年12月24日確認）。BigQueryは料金ページの初期表示（アイオワ）の単価で、地域によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            処理量で課金されるサービスでは、読む列を絞ることが費用の削減に直結します。上の実測と同じ構成の表が10TiBあるとして、1か月に1回だけ集計した場合を試算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">書き方</th><th className="border border-slate-200 px-3 py-2 text-right">処理量</th><th className="border border-slate-200 px-3 py-2 text-right">料金の試算</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全列を読む（SELECT *）</td><td className="border border-slate-200 px-3 py-2 text-right">10TiB</td><td className="border border-slate-200 px-3 py-2 text-right">56.25ドル</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">金額の列だけを読む</td><td className="border border-slate-200 px-3 py-2 text-right">約1.29TiB</td><td className="border border-slate-200 px-3 py-2 text-right">約1.81ドル</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの試算。無料枠1TiBを差し引き、1TiBあたり6.25ドルで計算。データ保存の料金は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            BigQueryの公式ページには、結果の件数をLIMITで絞っても、選択した列のデータ量に応じて課金されるとの注意書きがあります。件数ではなく、列や期間を絞ることが重要です。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DWHの構築と運用は、主に<Link href="/knowledge/data-engineer/" className="text-blue-600 hover:underline">データエンジニア</Link>が担当します。データの取り込み、変換処理の作成、費用の監視、権限の管理などが業務です。集めたデータの分析は<Link href="/knowledge/data-analyst/" className="text-blue-600 hover:underline">データアナリスト</Link>が担うことが多く、両者を兼ねる職場もあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務システムの開発やSQLの経験があるエンジニアは、その知識を生かせます。職務経歴書には、扱ったデータの量、更新の頻度、処理時間や費用をどの程度改善したかを書くと、経験の内容が伝わります。BigQueryの求人動向は<Link href="/skill/bigquery/" className="text-blue-600 hover:underline">BigQueryの転職ガイド</Link>で扱っています。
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
            <li>AWS データウェアハウスとは：<a href="https://aws.amazon.com/jp/what-is/data-warehouse/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/what-is/data-warehouse/</a></li>
            <li>Google Cloud データ ウェアハウスとは：<a href="https://cloud.google.com/learn/what-is-a-data-warehouse?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/what-is-a-data-warehouse?hl=ja</a></li>
            <li>Amazon Redshift 列指向ストレージ：<a href="https://docs.aws.amazon.com/ja_jp/redshift/latest/dg/c_columnar_storage_disk_mem_mgmnt.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/ja_jp/redshift/latest/dg/c_columnar_storage_disk_mem_mgmnt.html</a></li>
            <li>BigQuery ストレージの概要：<a href="https://docs.cloud.google.com/bigquery/docs/storage_overview?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.cloud.google.com/bigquery/docs/storage_overview?hl=ja</a></li>
            <li>BigQuery の料金：<a href="https://cloud.google.com/bigquery/pricing?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/bigquery/pricing?hl=ja</a></li>
            <li>Amazon Redshift の料金：<a href="https://aws.amazon.com/jp/redshift/pricing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/redshift/pricing/</a></li>
            <li>Snowflake 主な概念とアーキテクチャ：<a href="https://docs.snowflake.com/ja/user-guide/intro-key-concepts" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.snowflake.com/ja/user-guide/intro-key-concepts</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "データエンジニアとは", href: "/knowledge/data-engineer/" },
              { name: "ビッグデータとは", href: "/knowledge/big-data/" },
              { name: "SQLの基本", href: "/knowledge/sql-basics/" },
              { name: "BigQueryの転職ガイド", href: "/skill/bigquery/" },
              { name: "データベースエンジニアとは", href: "/knowledge/database-engineer/" },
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
