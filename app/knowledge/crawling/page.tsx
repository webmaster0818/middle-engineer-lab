import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "クローリングとは｜クローラーの仕組み・robots.txt・スクレイピングとの違いと法的な注意【2026年】";
const DESCRIPTION =
  "クローリングとは何かを、Googleの公式資料、RFC 9309、著作権法の条文で整理しました。当サイトのrobots.txtとsitemapをPython標準ライブラリで実際に判定した結果と、スクレイピングとの違い、クロールのマナーと法的な注意点もご説明します。";
const URL = "/knowledge/crawling/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "クローリングとは（検索エンジンの3つのステージ）" },
  { id: "scraping", label: "クローリングとスクレイピングの違い（当サイトの整理）" },
  { id: "robots", label: "robots.txt の仕組み（RFC 9309 と Google の仕様）" },
  { id: "status", label: "robots.txt を取得できないときの扱い（3つの実装の比較）" },
  { id: "experiment", label: "当サイトの robots.txt と sitemap を Python で判定した結果" },
  { id: "budget", label: "サイトマップとクロールバジェット" },
  { id: "manners", label: "クローラーを作るときのマナー" },
  { id: "law", label: "法的な注意（著作権法の条文）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "クローリングとは何ですか？",
    a: "Webページのリンクをたどったり、サイトマップに載っているURLを読んだりしながら、自動でページを取得していく処理のことです。Google検索セントラルでは、Google検索の最初のステージを「クロール」と呼び、クローラーと呼ばれる自動プログラムがウェブ上で見つけたページからテキスト、画像、動画をダウンロードする段階と説明しています（2026年12月3日確認）。取得したページを解析してデータベースに保存する段階は「インデックス登録」と呼ばれ、クロールとは別の段階です。",
  },
  {
    q: "クローリングとスクレイピングはどう違いますか？",
    a: "公的な定義が定められた用語ではないため、当サイトでは次のように使い分けています。クローリングは「どのページがあるかを見つけて取得すること」、スクレイピングは「取得したページから必要な項目（価格や見出しなど）を抜き出すこと」です。実際のプログラムでは両方を組み合わせることが多く、どちらの場合も robots.txt、利用規約、アクセスの頻度への配慮が必要です。",
  },
  {
    q: "robots.txt で禁止すれば、検索結果に表示されなくなりますか？",
    a: "なりません。Google検索セントラルの「robots.txt の概要」では、robots.txt は主にクローラーによるリクエストの過負荷を避けるためのもので、Googleにページを表示させないための仕組みではないと説明されています。ブロックしたURLでも、他のページからリンクされていればURLが検索結果に表示されることがあります。表示させたくない場合は、noindex かパスワードによる保護を使うよう案内されています。",
  },
  {
    q: "robots.txt に従わないと違法になりますか？",
    a: "robots.txt に従うこと自体を義務づける規定は、当サイトの確認範囲の条文には見当たりませんでした。RFC 9309 も、robots.txt の規則はアクセス権限の仕組みではないと明記しています。一方で、著作権法施行規則第4条の4は、検索結果を提供する事業者が著作権法第47条の5の規定を使う条件として、robots.txt などで収集が禁止されている情報を提供しないことを定めています。利用規約による禁止や、サーバーへの負荷の問題もあるため、個別の事案は弁護士などの専門家にご確認ください。",
  },
  {
    q: "Python で robots.txt を確認するには、どうすればよいですか？",
    a: "標準ライブラリの urllib.robotparser を使います。本記事では、当サイトの robots.txt を読み込み、sitemap.xml に載っている632件のURLがすべて取得を許可されていることを確認しました。ただし、このMacの Python 3.9.6 では、read() で取得したときに配信側から403が返り、サイト全体が「取得不可」と判定されました。User-Agent を明示して取得し、parse() に渡す方法をおすすめします。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

const robotsCheckCode = `import sys, time, urllib.robotparser, urllib.request
import xml.etree.ElementTree as ET

BASE = "https://middle-engineer.com"
UA = "Mozilla/5.0 (compatible; robots-check/1.0)"
print("Python", sys.version.split()[0])

# (1) 標準の read() で読む（User-Agent は Python の既定値）
rp1 = urllib.robotparser.RobotFileParser(BASE + "/robots.txt")
rp1.read()
print("[1] read():  can_fetch('*', '/') =", rp1.can_fetch("*", BASE + "/"))
time.sleep(3)

# (2) User-Agent を付けて取得し、parse() に渡す
req = urllib.request.Request(BASE + "/robots.txt", headers={"User-Agent": UA})
with urllib.request.urlopen(req, timeout=30) as r:
    body = r.read().decode("utf-8")
    print("[2] robots.txt:", r.status, len(body.encode()), "bytes")
rp2 = urllib.robotparser.RobotFileParser()
rp2.parse(body.splitlines())
for path in ["/", "/knowledge/python/", "/_next/static/x.js"]:
    print("[2] can_fetch('*', %r) =" % path, rp2.can_fetch("*", BASE + path))
print("[2] site_maps() =", rp2.site_maps())
print("[2] crawl_delay('*') =", rp2.crawl_delay("*"))
time.sleep(3)

# (3) sitemap.xml の URL を数え、すべて取得が許可されているか判定する
req = urllib.request.Request(rp2.site_maps()[0], headers={"User-Agent": UA})
with urllib.request.urlopen(req, timeout=30) as r:
    data = r.read()
    print("[3] sitemap.xml:", r.status, len(data), "bytes")
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
locs = [e.text for e in ET.fromstring(data).findall("s:url/s:loc", ns)]
print("[3] <url> =", len(locs), "/ can_fetch True =", sum(rp2.can_fetch("*", u) for u in locs))`;

const robotsCheckOutput = `Python 3.9.6
[1] read():  can_fetch('*', '/') = False
[2] robots.txt: 200 91 bytes
[2] can_fetch('*', '/') = True
[2] can_fetch('*', '/knowledge/python/') = True
[2] can_fetch('*', '/_next/static/x.js') = True
[2] site_maps() = ['https://middle-engineer.com/sitemap.xml']
[2] crawl_delay('*') = None
[3] sitemap.xml: 200 101118 bytes
[3] <url> = 632 / can_fetch True = 632`;

const robotsTxt = `User-agent: *
Allow: /
Disallow: /_next/

Sitemap: https://middle-engineer.com/sitemap.xml`;

export default function CrawlingPage() {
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
          { name: "クローリングとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          クローリングとは｜クローラーの仕組み・robots.txt・スクレイピングとの違いと法的な注意
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】クローリングとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>クローリングとは、クローラー（ボット、スパイダーとも呼ばれる自動プログラム）がリンクやサイトマップをたどってWebページを自動で取得する処理です。Google検索では、クロール→インデックス登録→検索結果の表示という3つのステージの最初にあたります（Google検索セントラル、2026年12月3日確認）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・クローラーに取得してよい範囲を伝える仕組みが robots.txt で、2022年9月に RFC 9309 として標準化されました。ただし、RFC 9309 自身が「アクセス権限の仕組みではない」と明記しています</li>
              <li>・スクレイピングは、取得したページから必要な項目を抜き出す処理を指すのが一般的です（当サイトの整理。公的な定義はありません）</li>
              <li>・当サイトで robots.txt を Python 標準ライブラリで判定したところ、取得方法や Python のバージョンによって判定結果が変わることを確認しました（当サイト実行）</li>
              <li>・著作権法施行規則第4条の4は、検索結果の提供にあたり robots.txt で収集が禁止された情報を提供しないことを条件の一つとしています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          クローリングは、検索エンジンの仕組みを理解するうえでも、データ収集のプログラムを書くうえでも基礎となる考え方です。本記事では、Google検索セントラルの公式ドキュメント、IETF の RFC 9309（Robots Exclusion Protocol）、sitemaps.org のプロトコル、Python の公式ドキュメントとソースコード、e-Gov 法令API で取得した著作権法・同施行令・同施行規則の条文、文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」を確認し、エンジニアが押さえておくべき事実を整理しました。あわせて、当サイト（middle-engineer.com）の robots.txt と sitemap.xml を Python で実際に読み込み、判定した結果をコマンドと出力のまま掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "Google 検索セントラル「Google の検索エンジンの仕組み」「robots.txt の概要」「Google による robots.txt の指定の解釈」「Googlebot」「クロール バジェットを最適化する」",
            "IETF RFC 9309「Robots Exclusion Protocol」",
            "sitemaps.org「サイトマップのプロトコル」",
            "Python ドキュメント「urllib.robotparser」と CPython のソースコード",
            "e-Gov 法令API 著作権法・著作権法施行令・著作権法施行規則",
            "文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（令和6年3月15日）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">クローリングとは（検索エンジンの3つのステージ）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google検索セントラルの「Google の検索エンジンの仕組み」では、Google検索を次の3つのステージに分けて説明しています。すべてのページが各ステージを通るわけではないことも明記されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ステージ</th>
                  <th className={th}>Google検索セントラルの説明（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>クロール</td><td className={td}>クローラーと呼ばれる自動プログラムが、ウェブ上で見つけたページからテキスト、画像、動画をダウンロードします</td></tr>
                <tr><td className={td}>インデックス登録</td><td className={td}>ページ上のテキスト、画像、動画ファイルを解析し、Googleインデックス（大規模なデータベース）に保存します</td></tr>
                <tr><td className={td}>検索結果の表示</td><td className={td}>ユーザーの検索語句に関連する情報を返します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Google 検索セントラル「Google の検索エンジンの仕組み、検索結果と掲載順位について」（2026年12月3日確認）を当サイトで要約。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            同ページによると、すべてのWebページを含むデータベースは存在しないため、Googleは既知のページからリンクを抽出したり、サイト運営者が提出したサイトマップを読んだりして新しいURLを見つけます。これを「URL 検出」と呼んでいます。見つけたURLを取得するプログラムが Googlebot で、クロールするサイト、頻度、各サイトから取得するページ数はアルゴリズムで決められます。サーバーが過負荷にならないよう、サイトの応答（たとえば HTTP 500 エラー）に応じて速度を落とす仕組みがあることも説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            クロールの際には、最新版の Chrome を使ってページをレンダリングし、JavaScript を実行します。JavaScript で表示する内容は、レンダリングしなければ確認できないためです。
          </p>
          <p className="text-slate-600 leading-relaxed">
            「Googlebot」のページでは、Googlebot がスマートフォン用とパソコン用の2種類のクローラーの総称であること、平均して数秒に1回を超える頻度でサイトにアクセスすることはないこと、HTML などは最初の2MB、PDF は最初の64MB までを取得対象とすることが記載されています。また、Googlebot の User-Agent を名乗る別のクローラーが多いため、本物かどうかはリバース DNS ルックアップか、公開されている IP 範囲との照合で確認するよう案内されています。
          </p>
        </section>

        <section id="scraping" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クローリングとスクレイピングの違い（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「クローリング」と「スクレイピング」は、法令や標準規格で定義された用語ではありません。当サイトでは、エンジニアの実務での使われ方をもとに、次のように整理しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>クローリング</th>
                  <th className={th}>スクレイピング</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>主な目的</td><td className={td}>どのページが存在するかを見つけ、取得する</td><td className={td}>取得したページから必要な項目を抜き出す</td></tr>
                <tr><td className={td}>対象の範囲</td><td className={td}>リンクやサイトマップをたどり、多数のページに広がる</td><td className={td}>特定のページや特定の項目に絞られることが多い</td></tr>
                <tr><td className={td}>出力</td><td className={td}>ページ本体とURLの一覧</td><td className={td}>表やCSVなどに整理したデータ</td></tr>
                <tr><td className={td}>代表的な例</td><td className={td}>検索エンジンのクローラー（Googlebot など）</td><td className={td}>価格や在庫の定期取得、公開統計の表の抽出</td></tr>
                <tr><td className={td}>共通の注意点</td><td className={td} colSpan={2}>robots.txt、利用規約、アクセスの頻度、著作権法上の扱いを確認する必要があります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。実際のプログラムでは、クローリングで集めたページをそのままスクレイピングすることが多く、両者を明確に分けられない場合もあります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、公開されたデータを使う場合は、スクレイピングより先に公式の API や配布ファイルがないかを確認することをおすすめします。官公庁や標準化団体の API と配信形式は、<Link href="/knowledge/info-sources/" className="text-blue-600 hover:underline">エンジニアの情報収集サイト</Link>で一覧にしています。集めたデータを大規模に処理する考え方は<Link href="/knowledge/big-data/" className="text-blue-600 hover:underline">ビッグデータとは</Link>でご説明しています。
          </p>
        </section>

        <section id="robots" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">robots.txt の仕組み（RFC 9309 と Google の仕様）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            robots.txt は、サイトの運営者がクローラーに対して、どのURLにアクセスしてよいかを伝えるテキストファイルです。1994年に Martijn Koster 氏が定めた方式を拡張し、2022年9月に IETF の標準化過程の文書 RFC 9309「Robots Exclusion Protocol」として公開されました。RFC 9309 で定められている主な規則は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>RFC 9309 の規定</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>置き場所</td><td className={td}>サービスの最上位のパスにある「/robots.txt」（すべて小文字）</td></tr>
                <tr><td className={td}>Allow と Disallow が競合したとき</td><td className={td}>最も具体的な（一致するオクテット数が最も多い）規則を使います。同等の場合は Allow を使うべきとされています</td></tr>
                <tr><td className={td}>一致する規則がないとき</td><td className={td}>そのURLへのアクセスは許可されます。/robots.txt 自体は暗黙に許可されます</td></tr>
                <tr><td className={td}>キャッシュ</td><td className={td}>キャッシュしてよいが、取得できない場合を除き24時間を超えて使うべきではありません</td></tr>
                <tr><td className={td}>解析の上限</td><td className={td}>クローラーは解析の上限を設けるべきで、その上限は少なくとも500KiBとします</td></tr>
                <tr><td className={td}>位置づけ</td><td className={td}>規則はアクセス権限の仕組みではなく、有効なセキュリティ対策の代わりにはなりません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：RFC 9309 第2.2.2節・第2.3節・第2.4節・第2.5節・第3節（2026年12月3日確認）を当サイトで翻訳・要約。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">Google が明示している主な違い</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>Google がサポートするフィールドは user-agent、allow、disallow、sitemap で、crawl-delay などの他のフィールドはサポートしていません。</li>
            <li>規則の優先順位はパスの長さで判断し、ワイルドカードを含む規則が競合する場合は、最も制限の少ない規則を使います。</li>
            <li>ファイルサイズの上限は500KiBで、上限を超えた部分は無視されます。</li>
            <li>robots.txt は通常最大24時間キャッシュされ、Cache-Control の max-age に基づいて期間を延長・短縮する場合があります。</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2">出典：Google 検索セントラル「Google による robots.txt の指定の解釈」（2026年12月3日確認）。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">robots.txt でできないこと</h3>
          <p className="text-slate-600 leading-relaxed">
            Google検索セントラルの「robots.txt の概要」では、robots.txt は主にサイトへのリクエストの過負荷を避けるためのもので、Googleにページを表示させないための仕組みではないと説明されています。ブロックしたページでも、他のサイトからリンクされていれば、URLが説明なしで検索結果に表示されることがあります。また、robots.txt の指示に従うかどうかはクローラー次第であり、すべてのクローラーが従うとは限りません。検索結果に表示させたくないページは noindex、他人に見せたくないファイルはパスワードによる保護が案内されています。
          </p>
        </section>

        <section id="status" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">robots.txt を取得できないときの扱い（3つの実装の比較）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            robots.txt を取りに行ってエラーが返った場合の扱いは、規格と実装で異なります。RFC 9309、Google の仕様、Python 標準ライブラリ（CPython の開発版のソースコード）を、当サイトで同じ項目にそろえて比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>robots.txt の応答</th>
                  <th className={th}>RFC 9309</th>
                  <th className={th}>Google</th>
                  <th className={th}>Python urllib.robotparser（CPython main）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>401・403</td>
                  <td className={td}>「利用不可（Unavailable）」として、サーバー上のどのリソースにもアクセスしてよい（MAY）</td>
                  <td className={td}>有効な robots.txt がないものとみなし、クロールの制限はないとみなす</td>
                  <td className={td}>サイト全体を取得不可（disallow_all）とする</td>
                </tr>
                <tr>
                  <td className={td}>404 など、その他の4xx</td>
                  <td className={td}>同上</td>
                  <td className={td}>同上（429 は除く）</td>
                  <td className={td}>サイト全体を取得可（allow_all）とする</td>
                </tr>
                <tr>
                  <td className={td}>5xx</td>
                  <td className={td}>「到達不能（Unreachable）」として、全面的な禁止とみなす（MUST）。長期間（例として30日）続けば、利用不可とみなすかキャッシュを使ってよい</td>
                  <td className={td}>最初の12時間はクロールを停止し、30日間は前回取得できた版を使う。30日を過ぎても解消しない場合、サイトが一般公開されていれば robots.txt がないものとして扱う</td>
                  <td className={td}>サイト全体を取得不可（disallow_all）とする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：RFC 9309 第2.3.1.3節・第2.3.1.4節、Google 検索セントラル「Google による robots.txt の指定の解釈」の「エラーと HTTP ステータス コードの処理」、CPython リポジトリ main ブランチの Lib/urllib/robotparser.py の read()（いずれも2026年12月3日確認）を当サイトで比較・整理。Google は、401・403 をクロール頻度の制限に使わないよう求めています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            401・403 の扱いは、Google（制限なし）と Python（全面禁止）で反対の結果になります。自作のクローラーで Python の判定をそのまま使うと、Google が取得できるページを取得しない、という結果になり得ます。次の節では、この違いが当サイトの robots.txt でも実際に現れたことをご説明します。
          </p>
        </section>

        <section id="experiment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイトの robots.txt と sitemap を Python で判定した結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月3日に、当サイトの作業環境（macOS 標準の Python 3.9.6）で、Python 標準ライブラリの urllib.robotparser を使い、当サイト（middle-engineer.com）の robots.txt と sitemap.xml を読み込んで判定しました（当サイト実行）。他のサイトにはアクセスしていません。取得したのは robots.txt と sitemap.xml の2ファイルだけで、各リクエストの間は3秒あけています。当サイトの robots.txt の内容は次のとおりです。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4"><code>{robotsTxt}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-2">実行したスクリプトです。</p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4"><code>{robotsCheckCode}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-2">出力は次のとおりです（そのまま掲載しています）。</p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4"><code>{robotsCheckOutput}</code></pre>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">結果から確認できたこと</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>確認した点</th>
                  <th className={th}>結果</th>
                  <th className={th}>理由</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>[1] read() で読んだ場合</td>
                  <td className={td}>トップページも含め、すべて「取得不可」（False）</td>
                  <td className={td}>Python の既定の User-Agent（Python-urllib/3.9）で robots.txt を要求すると、当サイトの配信環境（Cloudflare）が403を返しました。robotparser は403を受け取ると、サイト全体を取得不可とします</td>
                </tr>
                <tr>
                  <td className={td}>[2] User-Agent を付けて取得した場合</td>
                  <td className={td}>robots.txt は200で91バイト。Sitemap の行も読み取れ、Crawl-delay の指定はなし（None）</td>
                  <td className={td}>robots.txt の内容どおりに判定されています</td>
                </tr>
                <tr>
                  <td className={td}>[2] /_next/ 配下のファイル</td>
                  <td className={td}>「取得可」（True）</td>
                  <td className={td}>Python 3.9.6 の robotparser は、上から順に最初に一致した規則を使います。1行目の「Allow: /」がすべてのパスに一致するためです。RFC 9309 の「最も長く一致した規則を使う」方式では、「Disallow: /_next/」（7文字）が「Allow: /」（1文字）より優先され、取得不可になります</td>
                </tr>
                <tr>
                  <td className={td}>[3] sitemap.xml の全URL</td>
                  <td className={td}>101,118バイト・632件で、632件すべてが「取得可」</td>
                  <td className={td}>サイトマップに載せたページを robots.txt で禁止していないことを確認できました</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト実行（2026年12月3日）。[1]の403は、curl で User-Agent を「Python-urllib/3.9」にして robots.txt を要求した場合にも同じく返ることを確認しています。robotparser の判定方式は、作業環境の Python 3.9.6 の Entry.allowance() のソースコードで確認しました。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            CPython のリポジトリでは、2026年5月4日に「Support RFC 9309 in robotparser」（gh-138907）が main ブランチに取り込まれ、2026年12月3日時点の main と 3.13〜3.15 の各ブランチのソースコードは、最も長く一致した規則を使う実装になっていました。どのパッチ版からこの動作になるかは確認していないため、お使いの Python で同じ判定になるかを確かめてから利用することをおすすめします。
          </p>
          <p className="text-slate-600 leading-relaxed">
            今回の結果から、当サイトでは、robots.txt の判定ライブラリを使う場合に (1) User-Agent を明示して取得する、(2) 403 などの応答をどう扱うかを自分で決める、(3) Allow と Disallow が重なる規則を数件テストしてから使う、の3点を確認することをおすすめしています。Python の基本と各バージョンのサポート期限は<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>でご説明しています。
          </p>
        </section>

        <section id="budget" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サイトマップとクロールバジェット</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サイトマップは、クロールしてほしいURLの一覧をクローラーに伝えるファイルです。sitemaps.org のプロトコルでは、1つのサイトマップに載せられるURLは50,000個まで、ファイルサイズは50MB（52,428,800バイト）以下と定められています。これを超える場合は複数のサイトマップに分け、サイトマップインデックスファイルにまとめます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            クロールバジェットは、Googleが1つのサイト（ホスト名ごと）のクロールに使う時間とリソースの割り当てのことです。Google検索セントラルの「クロール バジェットを最適化する」では、クロール バジェットはクロール能力の上限（サーバーに負担をかけない範囲）とクロールの必要性で決まると説明されています。応答が遅くなったり、5xx や 429 が返ったりすると、クロール頻度の上限が下がります。同ページが主な対象とするのは、次のようなサイトです（Google 自身が「大まかな目安」としています）。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>重複のないページが100万以上あり、週に1回程度更新されるサイト</li>
            <li>重複のないページが1万以上あり、毎日更新されるサイト</li>
            <li>Search Console でURLの大部分が「検出 - インデックス未登録」に分類されるサイト</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの実行結果を、これらの上限・目安と並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>当サイトの実測（2026年12月3日）</th>
                  <th className={th}>上限・目安</th>
                  <th className={th}>上限に対する割合（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>sitemap.xml のURL数</td><td className={td}>632件</td><td className={td}>50,000件（sitemaps.org）</td><td className={td}>約1.3％</td></tr>
                <tr><td className={td}>sitemap.xml のサイズ</td><td className={td}>101,118バイト</td><td className={td}>52,428,800バイト（sitemaps.org）</td><td className={td}>約0.19％</td></tr>
                <tr><td className={td}>robots.txt のサイズ</td><td className={td}>91バイト</td><td className={td}>500KiB（Google の上限・RFC 9309 の解析上限の下限）</td><td className={td}>0.1％未満</td></tr>
                <tr><td className={td}>ページ数とクロールバジェットの目安</td><td className={td}>632件（サイトマップ掲載分）</td><td className={td}>1万ページ以上（毎日更新の場合）</td><td className={td}>目安の対象外</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：sitemaps.org「サイトマップのプロトコル」、Google 検索セントラル「クロール バジェットを最適化する」「Google による robots.txt の指定の解釈」、RFC 9309（いずれも2026年12月3日確認）。当サイトの値は前節の実行結果で、割合は当サイトで算出しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同ガイドでは、頻繁に更新されるページが多くないサイトは、サイトマップを最新に保ち、インデックス登録のレポートを定期的に確認すれば十分と説明されています。数百ページ規模のサイトでは、クロールバジェットよりも、サイトマップの正確さとページの内容を優先するのが目安です。当サイトの robots.txt の Cache-Control は max-age=14400（4時間）で配信されていました（2026年12月3日、curl で確認）。サイトを作って公開するまでの流れは<Link href="/knowledge/website-howto/" className="text-blue-600 hover:underline">Webサイトの作り方</Link>でご説明しています。
          </p>
        </section>

        <section id="manners" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クローラーを作るときのマナー</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、ここまでに確認した一次資料をもとに、業務や学習でクローラーを作る際に次の点を確認することをおすすめしています。項目の選び方は当サイトの整理で、これを守れば法的な問題がないという意味ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>確認する点</th>
                  <th className={th}>具体的な内容</th>
                  <th className={th}>根拠とした資料</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>robots.txt を読む</td><td className={td}>取得前に robots.txt を確認し、禁止された範囲を取得しません。規則の競合は最も長く一致した規則で判断します</td><td className={td}>RFC 9309 第2.2.2節</td></tr>
                <tr><td className={td}>robots.txt を使い回しすぎない</td><td className={td}>キャッシュは原則24時間以内で更新します</td><td className={td}>RFC 9309 第2.4節</td></tr>
                <tr><td className={td}>間隔をあける</td><td className={td}>同じサイトへの連続したリクエストの間に待ち時間を入れます。参考として、Googlebot は平均して数秒に1回を超える頻度ではアクセスしないと説明されています</td><td className={td}>Google 検索セントラル「Googlebot」</td></tr>
                <tr><td className={td}>429・5xx で速度を落とす</td><td className={td}>サーバーエラーやレート制限の応答が返ったら、取得を減らすか停止します</td><td className={td}>Google 検索セントラル「クロール バジェットを最適化する」</td></tr>
                <tr><td className={td}>User-Agent を明示する</td><td className={td}>何のためのプログラムかが分かる User-Agent を付けます。既定の User-Agent は拒否される場合があります</td><td className={td}>本記事の実行結果（当サイト実行）</td></tr>
                <tr><td className={td}>利用規約と API を確認する</td><td className={td}>robots.txt で許可されていても、利用規約で自動収集を禁止しているサイトがあります。公式の API や配布ファイルがあればそちらを使います</td><td className={td}>当サイト利用規約、RFC 9309 第1節</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です（2026年12月3日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイト自身も、robots.txt ではすべてのページの取得を許可する一方で、<Link href="/terms/" className="text-blue-600 hover:underline">利用規約</Link>では当サイトのコンテンツを自動的にスクレイピング・収集する行為を禁止しています。robots.txt と利用規約は別の仕組みであり、両方を確認する必要がある例です。本記事の実行例で取得したのは、クローラー向けに公開している robots.txt と sitemap.xml の2ファイルのみです。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法的な注意（著作権法の条文）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            クローリングでは、取得したページを保存（複製）するため、著作権法との関係が問題になります。e-Gov 法令API で、著作権法（2026年6月24日施行の改正を反映した版）と同施行令・同施行規則の条文を取得し、クローリングに関係する主な規定を確認しました。以下は条文の要約で、個別の事案への当てはめは弁護士などの専門家にご確認ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>内容（要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>著作権法 第30条の4</td>
                  <td className={td}>著作物に表現された思想または感情の享受を目的としない場合は、必要と認められる限度で、方法を問わず利用できます。例として、第2号に「情報解析」（多数の著作物その他の大量の情報から要素に係る情報を抽出し、比較、分類その他の解析を行うこと）が挙げられています。ただし、著作権者の利益を不当に害することとなる場合は除かれます</td>
                </tr>
                <tr>
                  <td className={td}>著作権法 第47条の4</td>
                  <td className={td}>電子計算機での利用を円滑・効率的に行うための付随的な利用（情報処理の過程での記録など）を、必要と認められる限度で認めています</td>
                </tr>
                <tr>
                  <td className={td}>著作権法 第47条の5</td>
                  <td className={td}>検索（第1号）や情報解析（第2号）を行い、その結果を提供する者は、政令で定める基準に従う場合に限り、公衆に提供された著作物を軽微な範囲で利用できます。第2項では、その準備のための複製なども認めています</td>
                </tr>
                <tr>
                  <td className={td}>著作権法施行令 第7条の4</td>
                  <td className={td}>第47条の5の「政令で定める基準」を定めています。検索結果を提供する場合は、ID の入力などで受信を制限しているときに承諾を得ること、文部科学省令で定める措置を講ずることなどが求められます</td>
                </tr>
                <tr>
                  <td className={td}>著作権法施行規則 第4条の4</td>
                  <td className={td}>上記の措置として、収集を禁止する措置が一般の慣行に従って行われている場合には、その情報を提供しないことを定めています。措置の例として、「robots.txt」の名称のファイルに収集を禁止するプログラムや範囲を記載すること、HTML などに収集を禁止する旨を記載することが挙げられています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov 法令API（法令API Version 2）で取得した著作権法（昭和45年法律第48号）、著作権法施行令（昭和45年政令第335号）、著作権法施行規則（昭和45年文部省令第26号）の条文（2026年12月3日取得）を当サイトで要約。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            このように、robots.txt は法令の条文にも名称が登場しますが、施行規則第4条の4は「検索結果の提供」に関する第47条の5の基準として定められたものです。すべてのクローリングに robots.txt への準拠を義務づける規定ではない点に留意が必要です（当サイトの読み方）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AI の学習データの収集については、文化審議会著作権分科会法制度小委員会が2024年3月15日に「AIと著作権に関する考え方について」を取りまとめています。同文書は法的な拘束力を持つものではないと明記したうえで、次のように整理しています（26〜27頁）。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>著作権者が反対の意思を示していることだけをもって、第30条の4のただし書に該当するとは考えられない。</li>
            <li>robots.txt への記述や、ID・パスワードによる認証で AI 学習用のクローラーのアクセスを制限する措置は、権利者やウェブサイトの管理者の判断で自由に行うことができる。</li>
            <li>こうした措置と過去の実績から、情報解析用のデータベースの著作物が将来販売される予定があると推認される場合には、措置を回避してデータを収集し、AI 学習のために複製する行為は、第30条の4のただし書に該当し得る。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            著作権法のほか、利用規約（契約）や、サーバーに過大な負荷をかけた場合の問題など、別の観点からの検討が必要になる場合もあります。本記事では、それらの法令や裁判例は確認の対象としていません。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>Webの標準技術とWebエンジニアの仕事：<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニアとは</Link></li>
            <li>サイトの公開とホスティングの選び方：<Link href="/knowledge/website-howto/" className="text-blue-600 hover:underline">Webサイトの作り方</Link></li>
            <li>収集したデータの処理と分析：<Link href="/knowledge/big-data/" className="text-blue-600 hover:underline">ビッグデータとは</Link>、<Link href="/knowledge/data-engineer/" className="text-blue-600 hover:underline">データエンジニアのキャリアパス</Link></li>
            <li>Python の特徴とサポート期限：<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>、転職市場は<Link href="/skill/python/" className="text-blue-600 hover:underline">Pythonエンジニアの転職ガイド</Link></li>
            <li>スクレイピングの前に確認したい公式の API・RSS：<Link href="/knowledge/info-sources/" className="text-blue-600 hover:underline">エンジニアの情報収集サイト</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Google 検索セントラル「Google の検索エンジンの仕組み、検索結果と掲載順位について」：<a href="https://developers.google.com/search/docs/fundamentals/how-search-works?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/fundamentals/how-search-works?hl=ja</a></li>
            <li>Google 検索セントラル「robots.txt の概要」：<a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=ja</a></li>
            <li>Google 検索セントラル「Google による robots.txt の指定の解釈」：<a href="https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt?hl=ja</a></li>
            <li>Google 検索セントラル「Googlebot」：<a href="https://developers.google.com/search/docs/crawling-indexing/googlebot?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/crawling-indexing/googlebot?hl=ja</a></li>
            <li>Google 検索セントラル「クロール バジェットを最適化する」：<a href="https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget?hl=ja</a></li>
            <li>IETF RFC 9309「Robots Exclusion Protocol」：<a href="https://www.rfc-editor.org/rfc/rfc9309.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rfc-editor.org/rfc/rfc9309.html</a></li>
            <li>sitemaps.org「サイトマップのプロトコル」：<a href="https://www.sitemaps.org/ja/protocol.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sitemaps.org/ja/protocol.html</a></li>
            <li>Python ドキュメント「urllib.robotparser --- robots.txt 用のパーサー」：<a href="https://docs.python.org/ja/3/library/urllib.robotparser.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.python.org/ja/3/library/urllib.robotparser.html</a></li>
            <li>CPython Lib/urllib/robotparser.py（main ブランチ）：<a href="https://github.com/python/cpython/blob/main/Lib/urllib/robotparser.py" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/python/cpython/blob/main/Lib/urllib/robotparser.py</a></li>
            <li>CPython 変更履歴（Lib/urllib/robotparser.py）：<a href="https://github.com/python/cpython/commits/main/Lib/urllib/robotparser.py" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/python/cpython/commits/main/Lib/urllib/robotparser.py</a></li>
            <li>e-Gov 法令検索 著作権法：<a href="https://laws.e-gov.go.jp/law/345AC0000000048" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/345AC0000000048</a></li>
            <li>e-Gov 法令検索 著作権法施行令：<a href="https://laws.e-gov.go.jp/law/345CO0000000335" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/345CO0000000335</a></li>
            <li>e-Gov 法令検索 著作権法施行規則：<a href="https://laws.e-gov.go.jp/law/345M50000080026" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/345M50000080026</a></li>
            <li>文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」（令和6年3月15日）：<a href="https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Webエンジニアとは", href: "/knowledge/web-engineer/" },
              { name: "Webサイトの作り方", href: "/knowledge/website-howto/" },
              { name: "ビッグデータとは", href: "/knowledge/big-data/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "エンジニアの情報収集サイト", href: "/knowledge/info-sources/" },
              { name: "データエンジニアのキャリアパス", href: "/knowledge/data-engineer/" },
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
