import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "iPaaSとは？意味とETL・RPA・ESBとの違い、主要10製品の料金を公式情報で比較【2026年】";
const DESCRIPTION =
  "iPaaS（Integration Platform as a Service）は、アプリやデータの連携をクラウド上で作り、動かし、管理するサービスです。ETL・RPA・ESB・API連携との違い、主要10製品の無料範囲と最安プラン、連携処理を自作した結果を掲載します。";
const URL = "/knowledge/ipaas/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "iPaaSとは" },
  { id: "compare", label: "ETL・RPA・ESB・API連携との違い" },
  { id: "products", label: "主要10製品の無料範囲と最安プラン" },
  { id: "demo", label: "連携処理を自作して分かった、iPaaSが担う部分" },
  { id: "usage", label: "企業のクラウド利用の状況" },
  { id: "career", label: "エンジニアの業務との関わり" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "iPaaSとは簡単に言うと何ですか？",
    a: "複数のアプリケーションやデータをつなぐ連携処理を、クラウド上で作成・実行・管理できるサービスです。接続先ごとの部品（コネクタ）が用意されており、連携のための基盤を自社で用意する必要がありません。",
  },
  {
    q: "iPaaSはSaaS・PaaS・IaaSのどれに当たりますか？",
    a: "NISTのクラウドの定義（SP 800-145）が定めるサービスモデルはSaaS・PaaS・IaaSの3つで、iPaaSはこの定義に含まれていません。iPaaSは、連携という用途に特化したクラウドサービスを指す呼び方です。",
  },
  {
    q: "iPaaSとRPAの違いは何ですか？",
    a: "RPAは、人が画面上で行っていたパソコン操作をソフトウェアのロボットが再現する仕組みです。iPaaSは、主にAPIを通じてシステムどうしを直接つなぎます。APIがないシステムの操作にはRPAが使われ、両方を提供する製品もあります。",
  },
  {
    q: "iPaaSとETLの違いは何ですか？",
    a: "ETLは、複数のデータソースからデータを抽出・変換し、データウェアハウスなどに読み込む処理です。iPaaSはデータの集約に限らず、アプリケーション間の連携や業務の自動化も対象にします。ETLの機能を含むiPaaS製品もあります。",
  },
  {
    q: "無料で使えるiPaaSはありますか？",
    a: "2026年12月28日時点で、Zapier・Make・Yoomは無料プランを公開しています。Power Automate・Boomi・MuleSoftは30日間の無料試用です。無料プランには、実行回数や接続できるアプリの範囲に上限があります。",
  },
];

export default function IpaasPage() {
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
          { name: "iPaaSとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">iPaaSとは？ETL・RPA・ESBとの違いと、主要10製品の料金比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 公式資料の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】iPaaSとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>iPaaS（Integration Platform as a Service）とは、社内外のアプリケーション・サービス・データをつなぐ連携処理を、クラウド上で作成・実行・管理できるサービスです。Gartnerは「クラウドベースで、ベンダーが管理するサービス」と説明しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・接続先ごとの部品（コネクタ）、データの変換、定期実行、実行履歴の記録などを、サービス側が提供します</li>
              <li>・RPAは画面操作の自動化、ETLはデータの集約、ESBは社内に置く連携の中継基盤で、対象とする範囲が異なります</li>
              <li>・当サイトが確認した10製品のうち、無料プランを公開しているのは3製品、30日間の無料試用は3製品でした（2026年12月28日時点）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、NIST・Gartner・IBM・AWS・総務省の資料と、各製品の公式の料金ページを2026年12月28日に確認して作成しました。料金は各社の表記（通貨・税の扱い・支払い方法）のまま掲載しています。料金や仕様は変更されることがあるため、ご利用前に各社の公式サイトにて最新情報をご確認ください。
        </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "NIST SP 800-145",
            "Gartner「Market Overview for Integration Platform as a Service」",
            "IBM「What is iPaaS?」「What is an enterprise service bus (ESB)?」",
            "総務省 令和7年通信利用動向調査報告書（企業編）",
            "Zapier・Make・Yoom・Microsoft・Boomi・MuleSoft・Workato・アステリア・Anyflow 各公式サイト",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">iPaaSとは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            iPaaSは「Integration Platform as a Service」の略です。Gartnerは2026年9月30日公開の市場概況で、iPaaSを「組織の内外の環境にまたがって、アプリケーション・サービス・データを連携させる、クラウドベースでベンダーが管理するサービス」と説明しています。IBMも、さまざまなIT環境のアプリケーション・システム・データソースを連携させるための、セルフサービス型のクラウドのツール群と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウドの定義として広く参照されるNISTの文書「SP 800-145」（2011年9月）は、サービスモデルをSaaS・PaaS・IaaSの3つと定めています。当サイトで同文書の本文を確認したところ、iPaaSや「integration」の語は含まれていませんでした。iPaaSはNISTの分類の1つではなく、連携という用途に特化したクラウドサービスの呼び方です。3つのサービスモデルの違いは<Link href="/knowledge/saas-paas-iaas/" className="text-blue-600 hover:underline">SaaS・PaaS・IaaSの違い</Link>で説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IBMは、iPaaSの主な構成要素として、接続先ごとに用意された既製のコネクタ、データの項目の対応づけ（マッピング）、変換の部品を挙げています。ノーコード・ローコードの画面を備え、IT部門以外の社員でも連携を作れるようにしている点も特徴です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            自社の業務システムどうしをつなぐために使う一般的なiPaaSのほかに、SaaSを提供する企業が自社製品に連携機能を組み込むための製品もあります。IBMはこれを「embedded iPaaS」と呼んで区別しています。国内ではAnyflowが、SaaS事業者向けの「Headless iPaaS」としてAnyflow Automationを提供しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ETL・RPA・ESB・API連携との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            iPaaSと混同されやすい仕組みを、各出典の定義にもとづいて当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">仕組み</th><th className="border border-slate-200 px-3 py-2 text-left">何をつなぐか・何をするか</th><th className="border border-slate-200 px-3 py-2 text-left">動く場所</th><th className="border border-slate-200 px-3 py-2 text-left">定義の出典</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">iPaaS</td><td className="border border-slate-200 px-3 py-2">社内外のアプリケーション・サービス・データの連携を作成・実行・管理する</td><td className="border border-slate-200 px-3 py-2">ベンダーが管理するクラウド</td><td className="border border-slate-200 px-3 py-2">Gartner・IBM</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ETL</td><td className="border border-slate-200 px-3 py-2">複数のデータソースからデータを抽出・変換し、データウェアハウスなどに読み込む</td><td className="border border-slate-200 px-3 py-2">製品による</td><td className="border border-slate-200 px-3 py-2">AWS</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">RPA</td><td className="border border-slate-200 px-3 py-2">人が行ってきた定型的なパソコン操作を、ソフトウェアのロボットが画面上で再現する</td><td className="border border-slate-200 px-3 py-2">パソコン上の画面（ユーザー・インターフェース）</td><td className="border border-slate-200 px-3 py-2">総務省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ESB</td><td className="border border-slate-200 px-3 py-2">中央に置いたソフトウェアが、アプリケーション間の通信の変換と振り分けを担う設計の型</td><td className="border border-slate-200 px-3 py-2">主に社内（オンプレミス）</td><td className="border border-slate-200 px-3 py-2">IBM</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">API連携（自作）</td><td className="border border-slate-200 px-3 py-2">各サービスのAPIを呼び出すプログラムを自社で書いて、データを受け渡す</td><td className="border border-slate-200 px-3 py-2">自社で用意したサーバーなど</td><td className="border border-slate-200 px-3 py-2">―</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各出典の説明を当サイトが日本語で要約しました。製品によっては、1つのサービスでiPaaSとETL・RPAの機能をあわせて提供しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>RPAとの違い：</strong>総務省は、RPAをユーザー・インターフェース上の操作を認識する技術とワークフロー実行を組み合わせたものと説明しています。iPaaSは主にAPIでシステムどうしを直接つなぎます。WorkatoはRPAを追加機能として提供しており、公式の料金ページでは「APIを持たないシステムへの受注入力」などの用途を挙げています。RPAの詳細は<Link href="/knowledge/rpa/" className="text-blue-600 hover:underline">RPAとは</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>ETLとの違い：</strong>ETLは分析のためにデータを1か所に集める処理で、行き先は主に<Link href="/knowledge/data-warehouse/" className="text-blue-600 hover:underline">データウェアハウス</Link>です。iPaaSは、受注が入ったら会計システムに登録するといった、業務システム間のやり取りも対象にします。Workatoの料金ページは、Businessプランの機能としてETL・ELTを挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>ESBとの違い：</strong>IBMは、ESBが社内のオンプレミスのアプリケーションの連携に向くのに対し、iPaaSはクラウドネイティブなシステムに向くと説明しています。また、中央集約型のESBは保守や拡張の負担が大きく、期待された開発の速さを妨げることがあったとも指摘しています。両者を併用し、社内の連携をESB、クラウドの連携をiPaaSが担う構成もあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>API連携との違い：</strong>iPaaSの内部でも、多くの場合は各サービスの<Link href="/knowledge/api/" className="text-blue-600 hover:underline">API</Link>が呼び出されています。違いは、認証、エラー時の再実行、定期実行、実行履歴の保存などを自社で作るか、サービスに任せるかです。この点を当サイトで確かめた結果は、「連携処理を自作して分かった、iPaaSが担う部分」の節に掲載しています。
          </p>
        </section>

        <section id="products" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要10製品の無料範囲と最安プラン</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            海外・国内の主なiPaaS製品10種類について、無料で使える範囲、最も安い有料プラン、接続先の数を、各社の公式ページで当サイトが確認しました。価格は公式の表記（通貨・税の扱い・支払い方法）のままです。公式に記載がない項目は「記載なし」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">製品</th><th className="border border-slate-200 px-3 py-2 text-left">無料で使える範囲</th><th className="border border-slate-200 px-3 py-2 text-left">最安の有料プラン（公式表記）</th><th className="border border-slate-200 px-3 py-2 text-left">接続先の数（公式記載）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Zapier</td><td className="border border-slate-200 px-3 py-2">Freeプラン（月100タスク）</td><td className="border border-slate-200 px-3 py-2">Professional：月19.99米ドルから（年払い、月750タスク）</td><td className="border border-slate-200 px-3 py-2">10,000以上のアプリ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Make</td><td className="border border-slate-200 px-3 py-2">Freeプラン（月1,000クレジット）</td><td className="border border-slate-200 px-3 py-2">Core：月10,000クレジットで月10.59米ドル（月払い）、年払いは月9米ドル</td><td className="border border-slate-200 px-3 py-2">3,500以上のアプリ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Yoom</td><td className="border border-slate-200 px-3 py-2">フリープラン（月100タスク、初回登録時に500タスク追加）</td><td className="border border-slate-200 px-3 py-2">パーソナル：月3,000円（月間契約）、月2,400円（年間契約）、月1,000タスク</td><td className="border border-slate-200 px-3 py-2">750種類以上のサービス</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Microsoft Power Automate</td><td className="border border-slate-200 px-3 py-2">30日間の無料試用版</td><td className="border border-slate-200 px-3 py-2">Premium：1ユーザー月2,248円相当（年払い、税抜）</td><td className="border border-slate-200 px-3 py-2">料金ページに記載なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Azure Logic Apps</td><td className="border border-slate-200 px-3 py-2">従量課金プランで、組み込みアクションの最初の4,000回が無料</td><td className="border border-slate-200 px-3 py-2">従量課金：組み込みアクション1回0.0045円、標準コネクタ1回0.0207円（東日本リージョン）</td><td className="border border-slate-200 px-3 py-2">1,400種類以上のMicrosoft管理コネクタ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Boomi</td><td className="border border-slate-200 px-3 py-2">30日間の無料試用</td><td className="border border-slate-200 px-3 py-2">Pay-As-You-Go：月99米ドル＋使用量（月払い）</td><td className="border border-slate-200 px-3 py-2">料金ページに数の記載なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">MuleSoft Anypoint Platform</td><td className="border border-slate-200 px-3 py-2">30日間の無料試用</td><td className="border border-slate-200 px-3 py-2">パッケージ：月2,000米ドルから（年払い）</td><td className="border border-slate-200 px-3 py-2">料金ページに数の記載なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Workato</td><td className="border border-slate-200 px-3 py-2">料金ページに無料プランの記載なし</td><td className="border border-slate-200 px-3 py-2">価格の公開なし（個別見積もり）</td><td className="border border-slate-200 px-3 py-2">料金ページに数の記載なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ASTERIA Warp Cloud</td><td className="border border-slate-200 px-3 py-2">ASTERIA Warpの無料体験版あり</td><td className="border border-slate-200 px-3 py-2">Cloud Core +：月160,000円から（初期費用0円）</td><td className="border border-slate-200 px-3 py-2">100種類以上の接続先（ASTERIA Warp）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Anyflow Automation</td><td className="border border-slate-200 px-3 py-2">公式サイトに記載なし</td><td className="border border-slate-200 px-3 py-2">価格の公開なし</td><td className="border border-slate-200 px-3 py-2">記載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月28日、当サイトが各社の公式の料金ページ・製品ページで確認しました。Power Automate以外は、ページ上に税の扱いの記載がありません。Zapierは年払いの価格のみ掲載されていました。Azure Logic Appsの単価は、Microsoftの公開価格API（日本円・東日本リージョン）の値です。ASTERIA Warp Cloudは2027年2月1日に価格を改定する予定で、年間契約の新規申し込みは2026年11月20日から2027年1月31日まで停止しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較してわかることは次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>無料プランを公開しているのは、Zapier・Make・Yoomの3製品でした。いずれも月ごとの実行回数（タスク・クレジット）に上限があります</li>
            <li>課金の単位は製品ごとに異なります。Zapier・Yoomは「タスク」、Makeは「クレジット」、Logic Appsはアクションやコネクタの呼び出し回数、Power Automateはユーザー数で数えます。同じ処理でも、製品によって消費量の数え方が違う点に注意が必要です</li>
            <li>MuleSoft（月2,000米ドルから）とASTERIA Warp Cloud（月160,000円から）は最安プランでも月額が高く、Workatoは価格を個別見積もりとしています</li>
          </ul>
        </section>

        <section id="demo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">連携処理を自作して分かった、iPaaSが担う部分</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            iPaaSが何を代わりに担うのかを確かめるため、「受注管理のAPIから受注を取り出し、会計のAPIに請求データとして登録する」連携を、Pythonの標準ライブラリだけで書いて実行しました。2つのAPIは、当サイトが手元のパソコンで動かした模擬のサーバーで、外部のサービスには接続していません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            模擬APIの条件は、受注23件を1ページ10件で返すこと、会計側が7回に1回「429（リクエストが多すぎる）」を返すこと、同じ受注番号の登録には「409（重複）」を返すことです。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`import json, time, urllib.request, urllib.error

SRC = "http://127.0.0.1:18301/orders"
DST = "http://127.0.0.1:18302/invoices"

def call(req):                                   # 1) 認証済みのリクエストを送り、利用制限なら待って再送
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req) as r:
                return r.status, json.loads(r.read() or b"null")
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(int(e.headers.get("Retry-After", "1"))); continue
            return e.code, None
    return 429, None

def fetch_orders():                              # 2) ページ送りで全件を取得
    page, items = 1, []
    while page:
        req = urllib.request.Request(f"{SRC}?page={page}", headers={"X-Api-Key": "orders-key"})
        _, body = call(req)
        items += body["items"]; page = body["next_page"]
    return items

def to_invoice(o):                               # 3) 項目の対応づけと変換（税抜→税込）
    return {"external_id": o["id"], "name": o["customer"], "total_incl_tax": o["amount_ex_tax"] * 110 // 100}

def sync():
    log = {"created": 0, "skipped": 0, "failed": 0}
    for o in fetch_orders():
        data = json.dumps(to_invoice(o), ensure_ascii=False).encode()
        req = urllib.request.Request(DST, data=data, method="POST",
              headers={"Authorization": "Bearer acct-token", "Content-Type": "application/json"})
        code, _ = call(req)
        key = {201: "created", 409: "skipped"}.get(code, "failed")   # 4) 二重登録は409で検知して飛ばす
        log[key] += 1
    return log                                   # 5) 実行結果を記録`}</code></pre>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">実行</th><th className="border border-slate-200 px-3 py-2 text-left">登録</th><th className="border border-slate-200 px-3 py-2 text-left">重複で飛ばした件数</th><th className="border border-slate-200 px-3 py-2 text-left">失敗</th><th className="border border-slate-200 px-3 py-2 text-left">429による再送</th><th className="border border-slate-200 px-3 py-2 text-left">所要時間</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1回目</td><td className="border border-slate-200 px-3 py-2 text-right">23件</td><td className="border border-slate-200 px-3 py-2 text-right">0件</td><td className="border border-slate-200 px-3 py-2 text-right">0件</td><td className="border border-slate-200 px-3 py-2 text-right">3回</td><td className="border border-slate-200 px-3 py-2 text-right">3.28秒</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2回目（同じ処理をもう一度）</td><td className="border border-slate-200 px-3 py-2 text-right">0件</td><td className="border border-slate-200 px-3 py-2 text-right">23件</td><td className="border border-slate-200 px-3 py-2 text-right">0件</td><td className="border border-slate-200 px-3 py-2 text-right">4回</td><td className="border border-slate-200 px-3 py-2 text-right">4.50秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月28日、当サイトで実行（Python 3.9.6、macOS）。所要時間の大半は、429のあとに1秒待つ処理によるものです。変換の例：受注A023の税抜23,000円は、税込25,300円として登録されました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つのAPIをつなぐだけでも、認証、ページ送り、項目の変換、利用制限への対応、二重登録の防止を書く必要がありました。さらに、実際の業務で使うには、このスクリプトに含めていない次の機能も必要です。iPaaSでは、これらをサービス側の機能として提供しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">自作のスクリプトにない機能</th><th className="border border-slate-200 px-3 py-2 text-left">iPaaSの公式ページでの記載の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">定期実行・イベントでの起動</td><td className="border border-slate-200 px-3 py-2">Make：1分単位で設定できる定期実行。ASTERIA Warp Cloud：スケジュール起動、URLトリガー（Webhook連携）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">失敗時の扱い・途中からの再開</td><td className="border border-slate-200 px-3 py-2">Make：エラー処理用のモジュール（Rollback・Resumeなど）。ASTERIA Warp：エラー時に処理途中から復帰させるチェックポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実行履歴の保存と検索</td><td className="border border-slate-200 px-3 py-2">Make：実行ログの全文検索。Workato：ログサービスと依存関係の図</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">認証情報と利用者の権限の管理</td><td className="border border-slate-200 px-3 py-2">Workato：SSO・多要素認証・ロールに応じたアクセス制御。ASTERIA Warp：ユーザー権限管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社内ネットワークの中のシステムへの接続</td><td className="border border-slate-200 px-3 py-2">Workato：オンプレミス接続用のエージェント。Make：社内ネットワークに接続するエージェント（Enterpriseプラン）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各社の公式の料金ページ・製品ページの記載を当サイトが要約しました。機能はプランによって使える範囲が異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、連携の件数が少なく、処理が単純で、保守できる担当者がいる場合は、自作の方が費用を抑えられることもあります。どちらが適しているかは、連携の数、実行回数、障害時に求められる対応の速さによって変わります。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業のクラウド利用の状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省「令和7年通信利用動向調査（企業編）」によると、クラウドサービスを全社または一部で利用している企業は83.4％でした（常用雇用者100人以上の企業、n=2,489）。利用している企業のうち、「非常に効果があった」は35.7％、「ある程度効果があった」は53.1％で、合わせて88.8％が効果があったと回答しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この調査は、iPaaSの利用率や、企業が使っているクラウドサービスの数は集計していません。IBMは、企業がSaaSを急速に増やすなかで、社内のシステムとの連携が難しくなっていることを、iPaaSが使われる背景として挙げています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの業務との関わり</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            iPaaSはノーコードで使える製品が多いものの、本記事の検証で示したとおり、連携の品質は認証方式、利用制限、再実行時の二重登録、エラー時の扱いといった設計で決まります。エンジニアが関わる作業には、APIの仕様の確認、データの項目の対応づけ、利用者と権限の管理、ESBやバッチ処理からの移行の判断などがあります。IBMが指摘するように、IT部門以外の社員も連携を作れるため、誰がどの連携を作ったかを把握する管理の仕組みづくりも業務に含まれます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            最近は、AIとの接続を扱う製品も増えています。Zapierは無料プランの機能にMCPサーバーを含め、Workatoは管理型のMCPサーバーを提供しています。MCPの仕組みは<Link href="/knowledge/mcp/" className="text-blue-600 hover:underline">MCPとは</Link>で説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム間の連携の知識は、データ基盤を担う<Link href="/knowledge/data-engineer/" className="text-blue-600 hover:underline">データエンジニア</Link>や、サービスを分けて設計する<Link href="/knowledge/microservices/" className="text-blue-600 hover:underline">マイクロサービス</Link>の開発にも共通します。iPaaS関連の求人数や年収については、当サイトで出典を確認できていないため掲載していません。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>NIST「SP 800-145 The NIST Definition of Cloud Computing」：<a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf</a></li>
            <li>Gartner「Market Overview for Integration Platform as a Service」（2026年9月30日）：<a href="https://www.gartner.com/en/documents/8450413" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.gartner.com/en/documents/8450413</a></li>
            <li>IBM「What is iPaaS (integration platform as a service)?」：<a href="https://www.ibm.com/think/topics/ipaas" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ibm.com/think/topics/ipaas</a></li>
            <li>IBM「What is an enterprise service bus (ESB)?」：<a href="https://www.ibm.com/think/topics/esb" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ibm.com/think/topics/esb</a></li>
            <li>AWS「ETL とは?」：<a href="https://aws.amazon.com/jp/what-is/etl/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/what-is/etl/</a></li>
            <li>総務省「RPA（働き方改革：業務自動化による生産性向上）」：<a href="https://www.soumu.go.jp/menu_news/s-news/02tsushin02_04000043.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/menu_news/s-news/02tsushin02_04000043.html</a></li>
            <li>総務省「令和7年通信利用動向調査報告書（企業編）」：<a href="https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_002.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_002.pdf</a></li>
            <li>Zapier「Plans &amp; Pricing」：<a href="https://zapier.com/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://zapier.com/pricing</a></li>
            <li>Make「Pricing」：<a href="https://www.make.com/en/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.make.com/en/pricing</a></li>
            <li>Yoom「料金プラン」：<a href="https://lp.yoom.fun/plan" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://lp.yoom.fun/plan</a>、トップページ：<a href="https://lp.yoom.fun/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://lp.yoom.fun/</a></li>
            <li>Microsoft「Power Automate の価格」：<a href="https://www.microsoft.com/ja-jp/power-platform/products/power-automate/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.microsoft.com/ja-jp/power-platform/products/power-automate/pricing</a></li>
            <li>Microsoft「Logic Apps の価格」：<a href="https://azure.microsoft.com/ja-jp/pricing/details/logic-apps/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://azure.microsoft.com/ja-jp/pricing/details/logic-apps/</a></li>
            <li>Microsoft「Azure Retail Prices API」（Logic Apps・東日本・日本円）：<a href="https://prices.azure.com/api/retail/prices?currencyCode='JPY'&amp;$filter=serviceName%20eq%20'Logic%20Apps'%20and%20armRegionName%20eq%20'japaneast'" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://prices.azure.com/api/retail/prices?currencyCode=&apos;JPY&apos;&amp;$filter=serviceName eq &apos;Logic Apps&apos; and armRegionName eq &apos;japaneast&apos;</a></li>
            <li>Microsoft Learn「Azure Logic Apps とは」：<a href="https://learn.microsoft.com/ja-jp/azure/logic-apps/logic-apps-overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/logic-apps/logic-apps-overview</a></li>
            <li>Boomi「Pricing」：<a href="https://boomi.com/pricing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://boomi.com/pricing/</a></li>
            <li>MuleSoft「Pricing」：<a href="https://www.mulesoft.com/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mulesoft.com/pricing</a></li>
            <li>Workato「Plans and pricing」：<a href="https://www.workato.com/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.workato.com/pricing</a></li>
            <li>アステリア「ASTERIA Warpの価格・製品ラインナップ」：<a href="https://www.asteria.com/jp/warp/lineup/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.asteria.com/jp/warp/lineup/</a>、製品ページ：<a href="https://www.asteria.com/jp/warp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.asteria.com/jp/warp/</a></li>
            <li>Anyflow 公式サイト：<a href="https://anyflow.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://anyflow.jp/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "RPAとは", href: "/knowledge/rpa/" },
              { name: "SaaS・PaaS・IaaSの違い", href: "/knowledge/saas-paas-iaas/" },
              { name: "DWHとは", href: "/knowledge/data-warehouse/" },
              { name: "MCPとは", href: "/knowledge/mcp/" },
              { name: "AI駆動開発とは", href: "/knowledge/ai-driven-development/" },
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
