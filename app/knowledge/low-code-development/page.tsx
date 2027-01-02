import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ローコード開発とは？ノーコードとの違いと、データ件数で結果が変わる注意点を解説【2027年】";
const DESCRIPTION =
  "ローコード開発とは、画面の部品と短い数式やコードを組み合わせてアプリを作る方法です。ノーコードや通常の開発との違い、Power AppsとApps Scriptの公式の上限値、500件を超えると集計がずれる例を解説します。";
const URL = "/knowledge/low-code-development/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "ノーコード・通常の開発との違い" },
  { id: "limit", label: "公式資料で確認した上限" },
  { id: "error", label: "500件を超えると集計がずれる例" },
  { id: "fit", label: "ローコード開発に向く業務・向かない業務" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ローコードとノーコードの違いは何ですか？",
    a: "ノーコードは設定と部品の配置だけで作る方法、ローコードは足りない部分を短い数式やコードで補う方法です。一つの製品が両方に対応していることも多く、明確な境界はありません。",
  },
  {
    q: "ローコード開発にプログラミングの知識は必要ですか？",
    a: "簡単な画面や申請の仕組みは、知識がなくても作れます。ただし、件数の上限、権限、ほかのシステムとの連携が関係する場合は、データベースやAPIの基本的な知識が役立ちます。",
  },
  {
    q: "Google Apps Scriptはローコードに含まれますか？",
    a: "明確な決まりはありません。Apps Script自体はJavaScriptをもとにした言語でコードを書きますが、Googleの各サービスを短いコードでつなげるため、ローコードの選択肢として扱われることがあります。",
  },
  {
    q: "ローコードで作ったアプリは、別の製品に移せますか？",
    a: "画面や数式は製品ごとに形式が異なるため、そのまま移すことは難しいのが一般的です。データを標準的な形式で取り出せるかを、導入前に確認することをおすすめします。",
  },
];

export default function LowCodeDevelopmentPage() {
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
          { name: "ローコード開発とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ローコード開発とは？ノーコードとの違いと、データ件数で結果が変わる注意点を解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ローコード開発とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ローコード開発とは、あらかじめ用意された画面の部品や接続機能を組み合わせ、足りない部分だけを短い数式やコードで補って、アプリを作る方法です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>ノーコードとの違い</strong>：ノーコードは、コードを書かずに設定だけで作る方法です。両方に対応する製品も多く、明確な境界はありません</li>
              <li>・<strong>向いている用途</strong>：申請、在庫の記録、一覧の検索など、利用者とデータ量が見通せる社内業務</li>
              <li>・<strong>注意点</strong>：製品ごとに処理できる件数や時間の上限があります。上限を超えても、エラーにならず誤った結果が表示される場合があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、MicrosoftとGoogleの公式資料で上限と仕組みを確認し、件数の上限が集計結果に与える影響を、人工のデータで計算しました。製品の順位付けは行っていません。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "Microsoft Learn（Power Apps・Power Platform）",
            "Google Apps Script公式資料",
            "Node-RED公式サイト",
            "当サイトの計算",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ノーコード・通常の開発との違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">項目</th><th className="border border-slate-200 px-2 py-2 text-left">ノーコード</th><th className="border border-slate-200 px-2 py-2 text-left">ローコード</th><th className="border border-slate-200 px-2 py-2 text-left">通常の開発</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">作り方</td><td className="border border-slate-200 px-2 py-2">設定と部品の配置</td><td className="border border-slate-200 px-2 py-2">部品＋短い数式・コード</td><td className="border border-slate-200 px-2 py-2">プログラミング言語で記述</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">主な作り手</td><td className="border border-slate-200 px-2 py-2">業務の担当者</td><td className="border border-slate-200 px-2 py-2">業務の担当者、エンジニア</td><td className="border border-slate-200 px-2 py-2">エンジニア</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">独自の処理</td><td className="border border-slate-200 px-2 py-2">用意された範囲</td><td className="border border-slate-200 px-2 py-2">数式や拡張機能で追加</td><td className="border border-slate-200 px-2 py-2">制約が少ない</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">動かす環境</td><td className="border border-slate-200 px-2 py-2">製品の環境</td><td className="border border-slate-200 px-2 py-2">製品の環境が中心</td><td className="border border-slate-200 px-2 py-2">自分で選ぶ</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">ほかの環境への移行</td><td className="border border-slate-200 px-2 py-2">製品に依存</td><td className="border border-slate-200 px-2 py-2">製品に依存</td><td className="border border-slate-200 px-2 py-2">設計しだい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 一般的な傾向を当サイトが整理したものです。製品によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftは、Power Platformで使う「Power Fx」をローコード言語と位置付け、Excelのような数式で書けると説明しています。プログラミングの経験がない人から専門の開発者までが、同じ製品の上で作業を引き継げる点を利点に挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            代表的な例は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>Microsoft Power Apps</strong>：画面を組み立て、Power Fxで動作を指定する。開発者はJavaScriptなどで機能を拡張できる</li>
            <li><strong>Google Apps Script</strong>：スプレッドシートやGmailの操作を、JavaScriptをもとにした言語で自動化する</li>
            <li><strong>Node-RED</strong>：ブラウザ上で処理の部品（ノード）を線でつなぎ、機器やAPIを連携させる</li>
          </ul>
        </section>

        <section id="limit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式資料で確認した上限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ローコード製品は、多くの利用者が同じ環境を共有するため、処理量に上限があります。2つの製品の公式資料から、設計に影響しやすい項目を抜き出しました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">製品</th><th className="border border-slate-200 px-2 py-2 text-left">項目</th><th className="border border-slate-200 px-2 py-2 text-left">上限</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">Power Apps</td><td className="border border-slate-200 px-2 py-2">データ元に処理を任せられない数式が扱う件数</td><td className="border border-slate-200 px-2 py-2">初期設定500件、最大2,000件</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Apps Script</td><td className="border border-slate-200 px-2 py-2">1回の実行時間</td><td className="border border-slate-200 px-2 py-2">6分</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Apps Script</td><td className="border border-slate-200 px-2 py-2">自動実行の合計時間</td><td className="border border-slate-200 px-2 py-2">無料アカウント90分／日、Google Workspace 6時間／日</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Apps Script</td><td className="border border-slate-200 px-2 py-2">外部URLの取得</td><td className="border border-slate-200 px-2 py-2">無料20,000回／日、Workspace 100,000回／日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 2027年1月2日時点。Googleは、上限が予告なく変更される場合があるとしています。</p>
        </section>

        <section id="error" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">500件を超えると集計がずれる例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Power Appsでは、数式の処理をデータベースなどのデータ元に任せることを「委任」と呼びます。委任できない数式を使うと、先頭の500件（設定により最大2,000件）だけを取り出して処理します。作成画面には警告が表示されますが、<strong>アプリ自体は動き、利用者には部分的な結果だと分かりません</strong>。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            影響の大きさを確かめるため、2024〜2026年の受注3,000件（各年1,000件・古い順）を人工的に作り、先頭の件数だけで集計した場合と比べました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">対象</th><th className="border border-slate-200 px-2 py-2 text-right">平均金額</th><th className="border border-slate-200 px-2 py-2 text-right">全件との差</th><th className="border border-slate-200 px-2 py-2 text-right">2026年の件数</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-2 py-2">全件（3,000件）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">15,614円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">—</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">1,000件</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">先頭500件</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,939円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">−23.5％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0件</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">先頭2,000件</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13,547円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">−13.2％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 当サイトがPythonの標準ライブラリで作成した人工データです（乱数の種は0）。Power Appsの画面で測定した結果ではなく、公式資料にある「先頭の件数だけを処理する」動作を再現した計算です。差の大きさはデータによって変わります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この例では、金額の平均が2割以上低くなり、2026年の受注は1件も見つかりません。<strong>試験用の100件では正しく動くため、件数が増えてから初めて気付く</strong>点が問題です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoftは対策として、件数の上限をあえて「1」に設定して試す方法を紹介しています。委任できない数式は1件しか返さなくなるため、公開前に見つけられます。
          </p>
        </section>

        <section id="fit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ローコード開発に向く業務・向かない業務</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">確認する項目</th><th className="border border-slate-200 px-2 py-2 text-left">ローコードを検討しやすい</th><th className="border border-slate-200 px-2 py-2 text-left">通常の開発も比較する</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">利用者</td><td className="border border-slate-200 px-2 py-2">社内の限られた人数</td><td className="border border-slate-200 px-2 py-2">一般公開・人数が読めない</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">データ量</td><td className="border border-slate-200 px-2 py-2">上限内で増え方が分かる</td><td className="border border-slate-200 px-2 py-2">増え続ける・全件の集計が必要</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">処理時間</td><td className="border border-slate-200 px-2 py-2">数秒〜数分</td><td className="border border-slate-200 px-2 py-2">長時間の一括処理</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">変更の頻度</td><td className="border border-slate-200 px-2 py-2">業務に合わせて頻繁に変わる</td><td className="border border-slate-200 px-2 py-2">仕様が固まっている</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">停止の影響</td><td className="border border-slate-200 px-2 py-2">手作業で代替できる</td><td className="border border-slate-200 px-2 py-2">停止すると事業が止まる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 前の節で確認した上限をもとに、当サイトが整理した目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            運用面では、誰がどのデータに接続できるかの管理も必要です。Power Platformには、組織のデータが意図せず外部に渡ることを防ぐため、使用できる接続機能（コネクタ）を管理者が制限するデータポリシーがあります。画面操作の自動化が目的の場合は<Link href="/knowledge/rpa/" className="text-blue-600 hover:underline">RPA</Link>、システム同士の連携が目的の場合は<Link href="/knowledge/ipaas/" className="text-blue-600 hover:underline">iPaaS</Link>も選択肢になります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ローコード開発でも、データの設計、権限の管理、テスト、障害時の対応は残ります。前の節の例のように、<strong>動いているのに結果が誤っている状態を見抜く力</strong>は、通常の開発の知識に支えられています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>データベースの基本（表の設計、<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQL</Link>による検索と集計）</li>
            <li><Link href="/knowledge/api/" className="text-blue-600 hover:underline">API</Link>の仕組みと認証</li>
            <li>利用者の権限とデータの持ち出しの管理</li>
            <li>作成者が異動した後も保守できる文書の整備</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            社内SEや情報システム部門では、業務部門が作ったアプリの相談を受ける機会もあります。職種としての役割は<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SE</Link>の記事をご確認ください。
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
            <li>Microsoft Learn「Power Apps とは」：<a href="https://learn.microsoft.com/ja-jp/power-apps/powerapps-overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/power-apps/powerapps-overview</a></li>
            <li>Microsoft Learn「キャンバス アプリでの委任」：<a href="https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/delegation-overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/power-apps/maker/canvas-apps/delegation-overview</a></li>
            <li>Microsoft Learn「Power Fx の概要」：<a href="https://learn.microsoft.com/ja-jp/power-platform/power-fx/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/power-platform/power-fx/overview</a></li>
            <li>Microsoft Learn「データ ポリシー」：<a href="https://learn.microsoft.com/ja-jp/power-platform/admin/wp-data-loss-prevention" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/power-platform/admin/wp-data-loss-prevention</a></li>
            <li>Google「Google サービスの割り当て」：<a href="https://developers.google.com/apps-script/guides/services/quotas?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/apps-script/guides/services/quotas?hl=ja</a></li>
            <li>Node-RED「About」：<a href="https://nodered.org/about/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nodered.org/about/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "RPAとは", href: "/knowledge/rpa/" },
              { name: "iPaaSとは", href: "/knowledge/ipaas/" },
              { name: "SQLの基本", href: "/knowledge/sql-basics/" },
              { name: "ウォーターフォール開発とは", href: "/knowledge/waterfall-model/" },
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
