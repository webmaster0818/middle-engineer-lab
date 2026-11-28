import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "エンジニアの情報収集サイト｜公的機関・公式の一次情報源のRSS・APIと更新件数を比較【2026年】";
const DESCRIPTION =
  "エンジニアが技術・セキュリティ・業界動向を集める一次情報源（IPA、JPCERT/CC、NVD、CISA、RFC Editor、各言語とクラウドの公式発表）について、RSS・APIの有無と直近30日の更新件数を当サイトで実際に取得して集計しました。";
const URL = "/knowledge/info-sources/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "method", label: "一次情報源の選び方と集計方法" },
  { id: "security", label: "セキュリティ情報源の取得結果（当サイト集計）" },
  { id: "standards", label: "標準化団体・行政の取得結果（当サイト集計）" },
  { id: "platform", label: "言語・開発基盤・クラウドの取得結果（当サイト集計）" },
  { id: "volume", label: "更新件数から見た使い分け" },
  { id: "commands", label: "APIで件数を確かめる方法（当サイトで実行）" },
  { id: "related", label: "学習・発信・キャリアの関連情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "エンジニアの情報収集は、まずどのサイトを見ればよいですか？",
    a: "目的によって異なります。脆弱性への対応が業務に含まれる場合は、IPAの「重要なセキュリティ情報」とJPCERT/CCの注意喚起が日本語で読め、件数も少ないため最初の入口に向いています（2026年10月30日〜11月29日の30日間で、IPAは7件、JPCERT/CCの注意喚起は2件でした。当サイト集計）。使っている言語やクラウドの変更を追う場合は、各公式のリリースフィードを登録する方法が確実です。",
  },
  {
    q: "RSSリーダーに登録できる公式のフィードはありますか？",
    a: "本記事の表に掲載したフィードURLは、いずれも当サイトが2026年11月29日に取得し、HTTPステータス200で応答したものです。IPA・JPCERT/CC・JVN・総務省・e-GovパブリックコメントはRSS 1.0、デジタル庁・RFC Editor・W3C・GitHub Changelog・AWSなどはRSS 2.0、Go Blog・Google Cloudのリリースノート・GitHub StatusはAtom形式でした。国家サイバー統括室（旧NISC）のトップページにはRSSの案内が見当たらず、新着情報はCSVファイルから表示されていました。",
  },
  {
    q: "NVDのCVEをすべて読むのは現実的ですか？",
    a: "当サイトがNVDのCVE API 2.0で数えたところ、2026年10月30日〜11月29日（日本時間）に公開されたCVEは16,939件で、1日あたり約565件でした。すべてを読むのは現実的ではないため、CISAのKEVカタログ（同じ期間の追加は44件）やIPA・JPCERT/CCの注意喚起で優先度を絞り、自社で使う製品名でNVDやJVNを検索する使い方が目安になります。",
  },
  {
    q: "JVN iPediaやMyJVN APIは使えますか？",
    a: "JVNのトップページには、2026年10月22日付で「システムメンテナンスのため、JVN iPediaおよびMyJVNサービスは一時停止しています。再開時期は未定です」とのお知らせが掲載されていました。当サイトが2026年11月29日に確認した時点では、JVN iPediaのトップページ・個別ページ・MyJVN APIはHTTP 404でした。JVN（jvn.jp）のRSSは通常どおり取得できました。再開の状況はJVNのお知らせでご確認ください。",
  },
  {
    q: "情報収集の習慣は転職でアピールになりますか？",
    a: "情報収集そのものが評価項目として公表されているわけではありません。ただし、脆弱性情報をもとにアップデートの判断をした経験や、クラウドの仕様変更に先回りして対応した経験は、職務経歴書や面接で具体的な業務実績として説明できます。説明の組み立ては技術面接対策の記事でご説明しています。",
  },
];

type Row = {
  name: string;
  org: string;
  format: string;
  url: string;
  result: string;
  count: string;
};

const securityRows: Row[] = [
  {
    name: "重要なセキュリティ情報",
    org: "IPA（情報処理推進機構）",
    format: "RSS 1.0",
    url: "https://www.ipa.go.jp/security/alert-rss.rdf",
    result: "200／最新 2026-11-24（30件・2026-05-01まで収録）",
    count: "7件（うち「更新」1件・「事前準備のお願い」1件）",
  },
  {
    name: "注意喚起・Weekly Report",
    org: "JPCERT/CC",
    format: "RSS 1.0（メーリングリストもあり）",
    url: "https://www.jpcert.or.jp/rss/jpcert.rdf",
    result: "200／注意喚起の最新 2026-11-20、Weekly Report 2026-11-26号",
    count: "注意喚起2件（フィードは最新6件を収録し2026-10-14まで遡れるため30日分を集計）。Weekly Reportは最新号の22項目のみ収録",
  },
  {
    name: "JVN（脆弱性対策情報ポータル）",
    org: "JPCERT/CC・IPA",
    format: "RSS 1.0",
    url: "https://jvn.jp/rss/jvn.rdf",
    result: "200／最新 2026-11-27",
    count: "収録範囲外（20件・2026-11-17〜11-27のみ収録）",
  },
  {
    name: "NVD CVE API 2.0",
    org: "NIST（米国国立標準技術研究所）",
    format: "API（JSON）",
    url: "https://services.nvd.nist.gov/rest/json/cves/2.0",
    result: "200（APIキーなしで応答）",
    count: "16,939件（公開日で絞り込み、totalResultsを取得）",
  },
  {
    name: "Known Exploited Vulnerabilities（KEV）カタログ",
    org: "CISA（米国サイバーセキュリティ・インフラストラクチャセキュリティ庁）",
    format: "JSON（ファイル）",
    url: "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json",
    result: "200／catalogVersion 2026.11.27・累計1,808件",
    count: "44件（dateAddedで集計）",
  },
  {
    name: "新着情報",
    org: "国家サイバー統括室（旧NISC）",
    format: "RSSの案内なし（新着一覧はCSVから表示）",
    url: "https://www.cyber.go.jp/csv/2026.csv",
    result: "200／最新 2026-11-26（www.nisc.go.jp は www.cyber.go.jp へ転送）",
    count: "5件（うち「注意喚起」の分類2件）",
  },
];

const standardsRows: Row[] = [
  {
    name: "Recent RFCs",
    org: "RFC Editor",
    format: "RSS 2.0",
    url: "https://www.rfc-editor.org/rfcrss.xml",
    result: "200／最新 2026-11-23（RFC 10090）",
    count: "収録範囲外（15件・2026-11-06〜11-23のみ収録）",
  },
  {
    name: "W3C News",
    org: "W3C",
    format: "RSS 2.0",
    url: "https://www.w3.org/news/feed/",
    result: "200／最新 2026-11-24（25件・2026-07-30まで収録）",
    count: "3件",
  },
  {
    name: "The WHATWG Blog",
    org: "WHATWG",
    format: "RSS 2.0",
    url: "https://blog.whatwg.org/feed",
    result: "200／最新 2025-04-28",
    count: "0件",
  },
  {
    name: "デジタル庁 新着・更新",
    org: "デジタル庁",
    format: "RSS 2.0",
    url: "https://www.digital.go.jp/rss/news.xml",
    result: "200／最新 2026-11-27",
    count: "収録範囲外（38件・2026-11-24〜11-27のみ収録）",
  },
  {
    name: "総務省 ホームページ新着情報",
    org: "総務省",
    format: "RSS 1.0（文字コードはShift_JIS）",
    url: "https://www.soumu.go.jp/news.rdf",
    result: "200／最新 2026-11-27",
    count: "収録範囲外（20件・2026-11-26〜11-27のみ収録）",
  },
  {
    name: "パブリックコメント・意見募集案件一覧",
    org: "e-Gov",
    format: "RSS 1.0",
    url: "https://public-comment.e-gov.go.jp/rss/pcm_list.xml",
    result: "200／最新 2026-11-28",
    count: "収録範囲外（6件・2026-11-26〜11-28のみ収録）",
  },
];

const platformRows: Row[] = [
  {
    name: "Python Insider（公式ブログ）",
    org: "Python（python.org）",
    format: "RSS 2.0",
    url: "https://blog.python.org/feeds/posts/default",
    result: "200／最新 2026-11-16",
    count: "2件（Python 3.16.0 alpha 2 の公開など）",
  },
  {
    name: "Python ダウンロード情報API",
    org: "python.org",
    format: "API（JSON）",
    url: "https://www.python.org/api/v2/downloads/release/?is_published=true",
    result: "200／506件のリリース情報",
    count: "2件（3.16.0a2、install manager 26.5 beta 1）",
  },
  {
    name: "Node.js Blog: Releases",
    org: "Node.js（nodejs.org）",
    format: "RSS 2.0（リリース一覧のJSON https://nodejs.org/dist/index.json もあり）",
    url: "https://nodejs.org/en/feed/releases.xml",
    result: "200／最新 2026-11-26（Node.js 27.0.0-alpha.0.2.0）",
    count: "7件（うちLTS版3件）",
  },
  {
    name: "The Go Blog",
    org: "Go（go.dev）",
    format: "Atom（ダウンロード情報のJSON https://go.dev/dl/?mode=json もあり）",
    url: "https://go.dev/blog/feed.atom",
    result: "200／最新 2026-11-10",
    count: "2件（JSONの安定版は go1.27.4・go1.26.11）",
  },
  {
    name: "GitHub Changelog",
    org: "GitHub",
    format: "RSS 2.0（?paged=2 以降で過去分を取得）",
    url: "https://github.blog/changelog/feed/",
    result: "200／最新 2026-11-26",
    count: "77件（1〜8ページ目を取得して集計）",
  },
  {
    name: "GitHub Status（Incident History）",
    org: "GitHub",
    format: "Atom",
    url: "https://www.githubstatus.com/history.atom",
    result: "200／最新 2026-11-26",
    count: "収録範囲外（25件・2026-11-05〜11-26のみ収録）",
  },
  {
    name: "What's New（Recent Announcements）",
    org: "AWS",
    format: "RSS 2.0",
    url: "https://aws.amazon.com/about-aws/whats-new/recent/feed/",
    result: "200／最新 2026-11-28",
    count: "収録範囲外（100件・2026-11-21〜11-28のみ収録）",
  },
  {
    name: "Service Status（全サービス）",
    org: "AWS",
    format: "RSS 2.0",
    url: "https://status.aws.amazon.com/rss/all.rss",
    result: "200／最新 2026-09-15（38件）",
    count: "0件",
  },
  {
    name: "Azure service updates",
    org: "Microsoft",
    format: "RSS 2.0",
    url: "https://www.microsoft.com/releasecommunications/api/v2/azure/rss",
    result: "200／最新 2026-11-26（200件・2026-06-03まで収録）",
    count: "195件",
  },
  {
    name: "Azure Status",
    org: "Microsoft",
    format: "RSS 2.0",
    url: "https://rssfeed.azure.status.microsoft/en-us/status/feed/",
    result: "200／取得時点の項目0件",
    count: "0件（取得時点）",
  },
  {
    name: "Google Cloud リリースノート",
    org: "Google Cloud",
    format: "Atom（1日分を1項目にまとめた形式）",
    url: "https://cloud.google.com/feeds/gcp-release-notes.xml",
    result: "200／最新 2026-11-27（docs.cloud.google.com へ転送）",
    count: "28日分の項目",
  },
  {
    name: "Google Cloud Service Health",
    org: "Google Cloud",
    format: "Atom",
    url: "https://status.cloud.google.com/en/feed.atom",
    result: "200／最新 2026-11-05（1件）",
    count: "1件",
  },
];

const volumeRows = [
  { level: "日次で全件を読める量（30日で10件未満）", items: "IPA 重要なセキュリティ情報（7件）、JPCERT/CC 注意喚起（2件）、国家サイバー統括室 新着（5件）、W3C News（3件）、Python・Go・Node.jsの公式リリース情報（各2〜7件）" },
  { level: "見出しを読んで選ぶ量（30日で数十件）", items: "CISA KEV（44件）、GitHub Changelog（77件）、Google Cloud リリースノート（1日1項目で28日分。1項目に複数サービスの更新を掲載）" },
  { level: "検索・絞り込みが前提の量（30日で数百件以上）", items: "Azure service updates（195件）、AWS What's New（8日間で100件）、NVD（16,939件）" },
];

const nvdCommand = `# NVD CVE API 2.0：日本時間 2026-10-30 0時〜11-29 0時に公開されたCVEの件数
curl -s "https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-10-29T15:00:00.000Z&pubEndDate=2026-11-28T15:00:00.000Z&resultsPerPage=1" | jq .totalResults
# 結果：16939

# CISA KEV：2026-10-30以降に追加された件数
curl -s "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json" | jq '[.vulnerabilities[] | select(.dateAdded >= "2026-10-30")] | length'
# 結果：44`;

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

function SourceTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border border-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className={th}>情報源（運営）</th>
            <th className={th}>公開形式</th>
            <th className={th}>取得したURL</th>
            <th className={th}>取得結果</th>
            <th className={th}>直近30日の件数</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.url}>
              <td className={td}>
                {r.name}
                <br />
                <span className="text-xs text-slate-500">{r.org}</span>
              </td>
              <td className={td}>{r.format}</td>
              <td className={`${td} text-xs break-all`}>{r.url}</td>
              <td className={td}>{r.result}</td>
              <td className={td}>{r.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function InfoSourcesKnowledgePage() {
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
          { name: "エンジニアの情報収集サイト" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          エンジニアの情報収集サイト｜公的機関・公式の一次情報源のRSS・APIと更新件数を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | フィード・APIの取得日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】エンジニアの情報収集に使える一次情報源</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>技術・セキュリティ・業界動向の一次情報は、公的機関（IPA・JPCERT/CC・NIST・CISA・デジタル庁など）、標準化団体（RFC Editor・W3C）、言語やクラウドの公式発表から直接受け取れます。当サイトが2026年11月29日に確認した範囲では、多くがRSS・Atom・APIで公開されており、RSSリーダーや簡単なスクリプトで自動的に集められます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・直近30日（2026年10月30日〜11月29日）の件数は、IPAの重要なセキュリティ情報が7件、JPCERT/CCの注意喚起が2件、CISAのKEV追加が44件、NVDのCVE公開が16,939件でした（当サイト集計）</li>
              <li>・件数の差が大きいため、少ない情報源は全件を読み、多い情報源は製品名などで絞り込む使い分けが目安になります</li>
              <li>・JVN iPediaとMyJVN APIは、2026年10月22日から一時停止中（再開時期未定）とJVNで告知されていました</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          エンジニアの情報収集というと、技術ブログやSNS、ニュースのまとめサイトが話題になりがちですが、記事の多くは公式の発表を引用したものです。本記事では、引用元である一次情報源に絞り、どの機関が・どの形式で・どのくらいの頻度で情報を出しているかを、当サイトが実際にフィードとAPIを取得して確認した結果で整理しました。セキュリティ、標準化・行政、言語・開発基盤・クラウドの3つの分野に分けて掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["IPA・JPCERT/CC・JVN・国家サイバー統括室・デジタル庁・総務省・e-Govの公式フィード", "NIST NVD CVE API 2.0", "CISA KEVカタログ（JSON）", "RFC Editor・W3C・WHATWGの公式フィード", "Python・Node.js・Go・GitHub・AWS・Microsoft Azure・Google Cloudの公式フィードとAPI"]}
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

        <section id="method" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">一次情報源の選び方と集計方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事でいう一次情報源は、情報の発信元である公的機関・標準化団体・製品の提供元が、自ら公開している発表やデータを指します。報道やまとめ記事は、元の発表を確かめる手間がかかり、配信が遅れることもあるため、対象から外しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            集計方法は次のとおりです。いずれも当サイトが2026年11月29日（日本時間）に取得した結果で、各機関の公表値ではありません。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>各フィード・APIのURLを取得し、HTTPステータスと、収録されている項目の最新日付・最古日付を確認しました</li>
            <li>直近30日は「2026年10月30日0時〜11月29日0時（日本時間）」とし、項目の日付（RSSのdc:dateやpubDate、Atomのpublishedやupdated）が範囲内のものを数えました</li>
            <li>フィードに30日分が収録されていない場合（最古の項目が10月30日より新しい場合）は、件数を出さずに「収録範囲外」とし、収録件数と期間を示しています</li>
            <li>NVDはAPIの公開日（pubStartDate・pubEndDate）の指定でtotalResultsを、CISA KEVはJSONのdateAddedで件数を数えました</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            フィードの形式や収録件数は、各機関の運用で変わることがあります。登録する前に、各公式ページで最新の案内をご確認ください。
          </p>
        </section>

        <section id="security" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">セキュリティ情報源の取得結果（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            脆弱性や攻撃の情報は、国内ではIPAとJPCERT/CC、海外では米国のNIST（NVD）とCISAが代表的な発信元です。日本語で優先度の高いものから読むならIPA・JPCERT/CC、製品ごとに網羅的に調べるならNVD、実際に悪用が確認されたものに絞るならKEVという役割の違いがあります（当サイトの整理）。
          </p>
          <SourceTable rows={securityRows} />
          <p className="text-xs text-slate-500 mt-2">取得日：2026年11月29日。件数は2026年10月30日0時〜11月29日0時（日本時間）の当サイト集計です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            JPCERT/CCのRSSページによると、「JPCERT/CC RSS」は注意喚起＆緊急報告の最新6件とWeekly Report最新号の脆弱性情報を配信する形式です。そのため、Weekly Reportの過去号をフィードで遡ることはできません。このほか、イベントや資料公開を配信する「お知らせRSS」（whatsnew.rdf）と、両方にJVNの新着を加えた「統合版」（jpcert-all.rdf）が案内されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            旧NISC（内閣サイバーセキュリティセンター）のサイト www.nisc.go.jp にアクセスすると、国家サイバー統括室のサイト www.cyber.go.jp へ転送されました。トップページにRSSの案内は見当たらず、新着情報は年ごとのCSVファイル（2026年分は83件）から表示されていました。CSVは公式にフィードとして案内されているものではないため、定期的に確認する場合は新着情報一覧のページをご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            JVNのトップページには、2026年10月22日付で「JVN iPedia、MyJVNサービスの一時停止のお知らせ」が掲載されており、「再開時期は未定です」と記載されていました。当サイトの確認時点では、JVN iPediaの新着RSS（jvndb_new.rdf）自体は応答したものの、そこから案内される個別ページとMyJVN APIはHTTP 404でした。そのため、JVN iPediaは表に含めていません。情報処理安全確保支援士試験などでセキュリティの知識を体系的に学ぶ場合は、<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士試験</Link>のページもご覧ください。
          </p>
        </section>

        <section id="standards" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">標準化団体・行政の取得結果（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            プロトコルやWeb技術の仕様は、RFC EditorやW3C・WHATWGが一次情報です。国内の制度変更（デジタル行政、電波、個人情報など）は、デジタル庁・総務省の新着情報と、e-Govのパブリックコメントで、施行前の案の段階から確認できます。
          </p>
          <SourceTable rows={standardsRows} />
          <p className="text-xs text-slate-500 mt-2">取得日：2026年11月29日。件数は2026年10月30日0時〜11月29日0時（日本時間）の当サイト集計です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            RFC Editor、デジタル庁、総務省、e-Govのフィードは直近の数日〜数週間分だけを収録していたため、30日分の件数は出していません。これらは「新着を通知として受け取る」用途に向いており、過去分の調査には各サイトの一覧・検索ページを使う必要があります。総務省のフィードは文字コードがShift_JISで、RSSリーダーによっては文字化けする場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            WHATWGのブログは最新の投稿が2025年4月28日で、更新頻度の高い情報源ではありませんでした。業界全体の動向を数値でつかむ資料としては、総務省の情報通信白書（2026年11月29日時点の最新は令和8年版で、HTML版・PDF版・データ集を公開）があります。白書は年版ごとに公開される刊行物のため、フィードではなく公式ページで確認する資料です。
          </p>
        </section>

        <section id="platform" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">言語・開発基盤・クラウドの取得結果（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務で使っている言語やサービスの変更は、公式のリリース情報から直接受け取るのが確実です。セキュリティ修正を含むリリースや、サポート終了・仕様変更の告知が掲載されることもあります（例：Azure service updatesの「Retirement」の項目）。クラウドは「新機能・変更のお知らせ」と「障害情報（ステータス）」が別のフィードになっている点にご注意ください。
          </p>
          <SourceTable rows={platformRows} />
          <p className="text-xs text-slate-500 mt-2">取得日：2026年11月29日。件数は2026年10月30日0時〜11月29日0時（日本時間）の当サイト集計です。ステータスのフィードは障害が起きた時だけ項目が増えるため、件数は障害の多さを比べる指標ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            Node.jsのリリースフィードは2011年3月からの828件を1つのフィードに収録しており、30日間のリリース7件のうち3件はLTS版（26.13.1・24.22.3・22.23.5）、4件は27.0.0のアルファ版でした。Python・Goはブログのフィードとは別に、リリース情報をJSONで返すURLがあり、バージョンの更新確認をスクリプトで自動化する用途に使えます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            クラウドの更新件数は、Azure service updatesが30日間で195件、AWS What&apos;s Newが8日間で100件と多く、すべてに目を通すのは現実的ではありません。利用しているサービス名で絞り込んで読む使い方が目安になります。クラウドの資格や職種の詳細は、<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link>・<Link href="/cert/aws/" className="text-blue-600 hover:underline">AWS認定資格</Link>でご説明しています。GitHubの基本的な使い方は<Link href="/knowledge/github-intro/" className="text-blue-600 hover:underline">GitHub入門</Link>をご覧ください。
          </p>
        </section>

        <section id="volume" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">更新件数から見た使い分け</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の3つの表の件数をもとに、読み方の目安を3段階に分けました。分け方は当サイトの整理で、各機関が推奨しているものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>読み方の目安</th>
                  <th className={th}>該当する情報源（2026年10月30日〜11月29日の件数）</th>
                </tr>
              </thead>
              <tbody>
                {volumeRows.map((r) => (
                  <tr key={r.level}>
                    <td className={td}>{r.level}</td>
                    <td className={td}>{r.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            NVDの16,939件は1日あたり約565件で、CISA KEVの44件は件数でみるとNVDの約0.3％の規模です（当サイト算出）。NVDはすべてを読む情報源ではなく、KEVやIPA・JPCERT/CCの注意喚起で優先度を確認したうえで、自社で使う製品名・バージョンを検索して影響を調べる情報源と考えるのが目安です。
          </p>
        </section>

        <section id="commands" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">APIで件数を確かめる方法（当サイトで実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NVDとCISA KEVは、curlとjq（JSONを処理するコマンド）だけで件数を確かめられます。次のコマンドは、当サイトが本記事の集計に使ったものです。日付を変えれば、任意の期間で同じ集計ができます。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{nvdCommand}</pre>
          <p className="text-xs text-slate-500 mt-2">2026年11月29日に当サイトで実行した結果です。NVD APIはAPIキーなしでも応答しました。継続して利用する場合は、NVDの公式サイトで利用条件をご確認ください。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習・発信・キャリアの関連情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、公式の一次情報源の公開形式と更新件数に絞ってご説明しました。学習計画や発信、無料の学習サービスは次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>30代・40代の学習の進め方と時間の作り方：<Link href="/knowledge/continuous-learning/" className="text-blue-600 hover:underline">エンジニアの継続学習</Link></li>
            <li>無料で学べるサービスの範囲と価格：<Link href="/knowledge/free-learning-sites/" className="text-blue-600 hover:underline">プログラミングの無料学習サイト</Link></li>
            <li>集めた情報をもとにした技術発信：<Link href="/knowledge/tech-blog/" className="text-blue-600 hover:underline">技術ブログと転職</Link></li>
            <li>OSSの定義とライセンス：<Link href="/knowledge/oss/" className="text-blue-600 hover:underline">OSSとは</Link></li>
            <li>GitHubの使い方：<Link href="/knowledge/github-intro/" className="text-blue-600 hover:underline">GitHub入門</Link></li>
            <li>運用・信頼性の職種：<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SREとは</Link>・<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアとは</Link></li>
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
          <p className="text-slate-600 leading-relaxed mt-4 text-sm">
            面接での実績の説明の仕方は<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接対策</Link>でご説明しています。
          </p>
        </section>

        <section id="sources" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「重要なセキュリティ情報」：https://www.ipa.go.jp/security/security-alert/index.html</li>
            <li>JPCERT/CC「RSS による情報配信」：https://www.jpcert.or.jp/rss/</li>
            <li>JVN「JVN iPedia、MyJVNサービスの一時停止のお知らせ (2026-10-22)」：https://jvn.jp/nav/info2026102281.html</li>
            <li>NIST「NVD CVE API 2.0」：https://services.nvd.nist.gov/rest/json/cves/2.0</li>
            <li>CISA「Known Exploited Vulnerabilities Catalog」（JSON）：https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json</li>
            <li>国家サイバー統括室：https://www.cyber.go.jp/</li>
            <li>総務省「情報通信白書」：https://www.soumu.go.jp/johotsusintokei/whitepaper/</li>
            <li>e-Gov「パブリックコメント」RSS：https://public-comment.e-gov.go.jp/rss/pcm_list.xml</li>
            <li>RFC Editor「Recent RFCs」：https://www.rfc-editor.org/rfcrss.xml</li>
            <li>W3C「News」：https://www.w3.org/news/feed/</li>
            <li>python.org「Downloads API」：https://www.python.org/api/v2/downloads/release/</li>
            <li>Node.js「Releases」：https://nodejs.org/en/feed/releases.xml</li>
            <li>Go「Downloads（JSON）」：https://go.dev/dl/?mode=json</li>
            <li>GitHub「Changelog」：https://github.blog/changelog/</li>
            <li>AWS「What&apos;s New」：https://aws.amazon.com/about-aws/whats-new/</li>
            <li>Microsoft「Azure updates」RSS：https://www.microsoft.com/releasecommunications/api/v2/azure/rss</li>
            <li>Google Cloud「Release notes」：https://cloud.google.com/feeds/gcp-release-notes.xml</li>
            <li>各表に掲載したフィード・APIのURL（いずれも2026年11月29日に取得）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの継続学習", href: "/knowledge/continuous-learning/" },
              { name: "プログラミングの無料学習サイト", href: "/knowledge/free-learning-sites/" },
              { name: "技術ブログと転職", href: "/knowledge/tech-blog/" },
              { name: "OSSとは", href: "/knowledge/oss/" },
              { name: "GitHub入門", href: "/knowledge/github-intro/" },
              { name: "情報処理安全確保支援士試験", href: "/cert/security-specialist/" },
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
