import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "C#の将来性｜.NETのサポート期限と公開調査の推移で確かめる【2026年】";
const DESCRIPTION =
  "C#の将来性を、Microsoftが公開する.NET各版のリリース日とサポート終了日を当サイトで集計した表、C#のバージョンと標準規格の推移、Stack Overflow調査3年分とTIOBE指数で確かめます。断定はせず、公表データから読み取れる目安を整理します。";
const URL = "/knowledge/csharp/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "viewpoint", label: "将来性を確かめる4つの観点（当サイトの整理）" },
  { id: "support", label: ".NET各版のリリース日とサポート期間（当サイト集計）" },
  { id: "version", label: "C#のバージョンと対応する.NET" },
  { id: "standard", label: "標準規格（ECMA-334・ISO/IEC）の版" },
  { id: "survey", label: "公開調査の推移（Stack Overflow・TIOBE）" },
  { id: "reading", label: "データから読み取れること・読み取れないこと" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

const dotnetReleases = [
  { v: ".NET 11", type: "STS", ga: "2026-11-10", eol: "2028-11-14", days: 735, months: "24.1", phase: "サポート中" },
  { v: ".NET 10", type: "LTS", ga: "2025-11-11", eol: "2028-11-14", days: 1099, months: "36.1", phase: "サポート中" },
  { v: ".NET 9", type: "STS", ga: "2024-11-12", eol: "2026-11-10", days: 728, months: "23.9", phase: "終了" },
  { v: ".NET 8", type: "LTS", ga: "2023-11-14", eol: "2026-11-10", days: 1092, months: "35.9", phase: "終了" },
  { v: ".NET 7", type: "STS", ga: "2022-11-08", eol: "2024-05-14", days: 553, months: "18.2", phase: "終了" },
  { v: ".NET 6", type: "LTS", ga: "2021-11-08", eol: "2024-11-12", days: 1100, months: "36.1", phase: "終了" },
  { v: ".NET 5", type: "STS", ga: "2020-11-10", eol: "2022-05-10", days: 546, months: "17.9", phase: "終了" },
  { v: ".NET Core 3.1", type: "LTS", ga: "2019-12-03", eol: "2022-12-13", days: 1106, months: "36.3", phase: "終了" },
  { v: ".NET Core 3.0", type: "STS", ga: "2019-09-23", eol: "2020-03-03", days: 162, months: "5.3", phase: "終了" },
  { v: ".NET Core 2.2", type: "STS", ga: "2018-12-04", eol: "2019-12-23", days: 384, months: "12.6", phase: "終了" },
  { v: ".NET Core 2.1", type: "LTS", ga: "2018-05-30", eol: "2021-08-21", days: 1179, months: "38.7", phase: "終了" },
  { v: ".NET Core 2.0", type: "STS", ga: "2017-08-14", eol: "2018-10-01", days: 413, months: "13.6", phase: "終了" },
  { v: ".NET Core 1.1", type: "LTS", ga: "2016-11-16", eol: "2019-06-27", days: 953, months: "31.3", phase: "終了" },
  { v: ".NET Core 1.0", type: "LTS", ga: "2016-06-27", eol: "2019-06-27", days: 1095, months: "36.0", phase: "終了" },
];

const csharpVersions = [
  { cs: "C# 15", released: "2026年11月", dotnet: ".NET 11" },
  { cs: "C# 14", released: "2025年11月", dotnet: ".NET 10" },
  { cs: "C# 13", released: "2024年11月", dotnet: ".NET 9" },
  { cs: "C# 12", released: "2023年11月", dotnet: ".NET 8" },
  { cs: "C# 11", released: "2022年11月", dotnet: ".NET 7" },
  { cs: "C# 10", released: "2021年11月", dotnet: ".NET 6" },
  { cs: "C# 9", released: "2020年11月", dotnet: ".NET 5" },
  { cs: "C# 8.0", released: "2019年9月", dotnet: ".NET Core 3.0／3.1" },
  { cs: "C# 7.3", released: "2018年5月", dotnet: ".NET Core 2.1" },
];

const earlyVersions = [
  { cs: "C# 1.0", released: "2002年1月" },
  { cs: "C# 1.2", released: "2003年4月" },
  { cs: "C# 2.0", released: "2005年11月" },
  { cs: "C# 3.0", released: "2007年11月" },
  { cs: "C# 4.0", released: "2010年4月" },
  { cs: "C# 5.0", released: "2012年8月" },
  { cs: "C# 6.0", released: "2015年7月" },
  { cs: "C# 7.0", released: "2017年3月" },
  { cs: "C# 7.1", released: "2017年8月" },
  { cs: "C# 7.2", released: "2017年11月" },
];

const standards = [
  { cs: "バージョン1", ecma: "ECMA-334:2003", iso: "ISO/IEC 23270:2003" },
  { cs: "バージョン2", ecma: "ECMA-334:2006", iso: "ISO/IEC 23270:2006" },
  { cs: "バージョン3", ecma: "なし", iso: "なし" },
  { cs: "バージョン4", ecma: "なし", iso: "なし" },
  { cs: "バージョン5", ecma: "ECMA-334:2017", iso: "ISO/IEC 23270:2018" },
  { cs: "バージョン6", ecma: "ECMA-334:2022", iso: "なし" },
  { cs: "バージョン7", ecma: "ECMA-334:2023（第7版）", iso: "ISO/IEC 20619:2023（ECMA-334の最新版を参照で取り込む）" },
];

const soTrend = [
  { year: "2023年", all: "27.62％", allRank: "8位", allN: "87,585", pro: "29.16％", proRank: "8位", desired: "21.3％", admired: "62.9％" },
  { year: "2024年", all: "27.1％", allRank: "8位", allN: "60,171", pro: "28.8％", proRank: "8位", desired: "21.6％", admired: "64.1％" },
  { year: "2025年", all: "27.8％", allRank: "8位", allN: "31,771", pro: "29.9％", proRank: "7位", desired: "19.4％", admired: "55.8％" },
];

const tiobeLong = [
  { year: "2001年", rank: "12位" },
  { year: "2006年", rank: "7位" },
  { year: "2011年", rank: "4位" },
  { year: "2016年", rank: "4位" },
  { year: "2021年", rank: "5位" },
  { year: "2026年", rank: "5位" },
];

const faqs = [
  {
    q: "C#に将来性はありますか？",
    a: "将来のことは断定できませんが、公表データからは次の点が確認できます（2026年11月29日確認）。Microsoftは.NETの新しいメジャーバージョンを2020年の.NET 5から7年続けて毎年11月に公開しており、2026年11月10日には.NET 11とC# 15が公開されました。最新のLTS版である.NET 10のサポート終了日は2028年11月14日と公表されています。Stack Overflow Developer Surveyでは、C#の利用率は2023〜2025年の3年間、全回答者の27〜28％台で推移しています。当サイトでは、これらを「当面は開発と保守が続く見込みを示す目安」と整理しています。",
  },
  {
    q: "LTSとSTSの違いは何ですか？",
    a: ".NETのサポートポリシーでは、LTS（長期サポート）リリースは最初のリリースから3年間、STS（標準期間サポート）リリースは2年間、無料のサポートと修正プログラムが提供されると説明されています。偶数番号のリリースがLTS、奇数番号のリリースがSTSです。品質は同じで、違いはサポートの長さだけとされています。なお、当サイトの集計では、.NET 5と.NET 7（STS）の実際のサポート期間は約18か月、.NET 9（STS）は約24か月でした。",
  },
  {
    q: "2026年11月時点でサポートされている.NETはどれですか？",
    a: ".NETのサポートポリシーのページ（2026年11月29日確認）では、サポート対象は.NET 11（STS）と.NET 10（LTS）の2つで、いずれもサポート終了日は2028年11月14日です。.NET 8と.NET 9は、2026年11月10日にサポートが終了しています。古い版で動いているシステムでは、移行の作業が発生します。",
  },
  {
    q: "C#の最新バージョンは何ですか？",
    a: "Microsoft Learn（英語版）の「The history of C#」では、C# 15が2026年11月にリリースされたと記載されています（2026年11月29日確認）。.NETのリリース情報（releases.json）では、.NET 11.0.0（2026年11月10日）のSDKのC#バージョンが15.0とされています。なお、同日時点の日本語版のページにはC# 14までが掲載されていました。",
  },
  {
    q: "C#は国際標準になっていますか？",
    a: "なっています。Ecma Internationalのページによると、C#の言語仕様はECMA-334として標準化されており、最新は2023年12月の第7版です。ISO/IECでは、ISO/IEC 23270（2003年版・2006年版・2018年版）と、ECMA-334の最新版を参照で取り込むISO/IEC 20619:2023が対応しています。ただし、同ページの対応表に載っているのはバージョン7までで、C# 8以降に対応する規格は2026年11月29日時点で掲載されていません。",
  },
  {
    q: "C#エンジニアの年収や求人の探し方を知りたいです。",
    a: "年収データ、Azure認定資格、求人の探し方は、当サイトの「C#/.NETエンジニア転職ガイド」で出典を明記して整理しています。本記事では、言語そのものの開発状況と公開調査の推移を扱います。",
  },
];

export default function CsharpKnowledgePage() {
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
          { name: "C#の将来性" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          C#の将来性｜.NETのサポート期限と公開調査の推移で確かめる
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式情報の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】C#の将来性</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>公表データからは、C#と.NETは毎年11月に新しいバージョンが公開され、最新版のサポートは2028年11月まで予定されていることが確認できます。利用率も3年間ほぼ横ばいで推移しており、当サイトでは「当面は開発と保守が続く見込みを示す目安」と整理しています。将来の需要を保証するものではありません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・.NETのメジャーバージョンは、2020年の.NET 5から7年続けて毎年11月に公開されています（2026年11月10日に.NET 11・C# 15）</li>
              <li>・LTS版のサポート期間は、.NET Core 3.1以降の4つの版すべてで約36か月でした（当サイト集計）</li>
              <li>・Stack Overflow調査のC#の利用率は、全回答者の27.6％（2023年）→27.1％（2024年）→27.8％（2025年）でした</li>
              <li>・TIOBE指数（2026年11月）では5位で、2025年の「Programming Language of the Year」に選ばれています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「C#に将来性はあるか」という問いには、言語を提供する側の開発がどのくらいの間隔で続いているか、サポートがいつまで約束されているか、開発者の利用がどう推移しているか、という複数の面から答える必要があります。本記事では、Microsoftが公開している.NETのリリース情報（releases-index.json と各版の releases.json）とサポートポリシー、Microsoft Learn のC#の歴史、Ecma Internationalの標準規格、Stack Overflow Developer Survey（2023〜2025年）、TIOBE指数を当サイトで取得し、確認できる事実を整理しました。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={[
            "Microsoft「.NET および .NET Core のサポート ポリシー」",
            ".NET releases-index.json",
            "Microsoft Learn「C# の歴史」",
            "Ecma International「ECMA-334」",
            "Stack Overflow Developer Survey 2023〜2025",
            "TIOBE Index",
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

        <section id="viewpoint" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">将来性を確かめる4つの観点（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、プログラミング言語の将来性を、公開されている一次情報で確かめられる次の4つの観点に分けて確認しています。観点の選び方は当サイトによるもので、これだけで将来性が決まるわけではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>観点</th>
                  <th className={th}>確かめる資料</th>
                  <th className={th}>本記事の該当箇所</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>提供元の開発が続いているか</td><td className={td}>.NETのリリース情報、Microsoft Learn「C# の歴史」</td><td className={td}>リリース日とサポート期間、C#のバージョン</td></tr>
                <tr><td className={td}>サポートがいつまで約束されているか</td><td className={td}>.NETのサポートポリシー</td><td className={td}>リリース日とサポート期間</td></tr>
                <tr><td className={td}>特定の企業に依存しない仕様があるか</td><td className={td}>Ecma International「ECMA-334」</td><td className={td}>標準規格の版</td></tr>
                <tr><td className={td}>開発者の利用がどう推移しているか</td><td className={td}>Stack Overflow Developer Survey、TIOBE指数</td><td className={td}>公開調査の推移</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            求人数や年収の動向は、この4つとは別に確認が必要です。C#の求人と年収のデータは<Link href="/skill/csharp/" className="text-blue-600 hover:underline">C#/.NETエンジニア転職ガイド</Link>、ほかの言語と並べた順位は<Link href="/knowledge/popular-languages/" className="text-blue-600 hover:underline">プログラミング言語の人気ランキング</Link>でご説明しています。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">.NET各版のリリース日とサポート期間（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            C#のプログラムは、主に.NETの上で動きます。.NETの版ごとのサポート期間は、C#で作られたシステムをいつまで同じ版で動かせるかの目安になります。当サイトでは、Microsoftが公開している releases-index.json（2026年11月29日取得）とサポートポリシーのページから、.NET Core 1.0〜.NET 11の14の版について、最初のリリース日とサポート終了日を取り出し、サポート期間を日数と月数で算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>版</th>
                  <th className={th}>種類</th>
                  <th className={th}>最初のリリース日</th>
                  <th className={th}>サポート終了日</th>
                  <th className={th}>サポート期間</th>
                  <th className={th}>2026年11月29日時点</th>
                </tr>
              </thead>
              <tbody>
                {dotnetReleases.map((r) => (
                  <tr key={r.v}>
                    <td className={td}>{r.v}</td>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.ga}</td>
                    <td className={td}>{r.eol}</td>
                    <td className={td}>{r.days.toLocaleString()}日（約{r.months}か月）</td>
                    <td className={td}>{r.phase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：.NET releases-index.json と Microsoft「.NET および .NET Core のサポート ポリシー」（いずれも2026年11月29日取得）を当サイトで集計。種類（LTS／STS）とサポート終了日は releases-index.json の release-type と eol-date、最初のリリース日はサポートポリシーのページの「元のリリース日」によります。サポート期間はリリース日からサポート終了日までの日数で、月数は日数を30.4375で割って小数第1位に丸めた目安です。.NET 9の最初のリリース日は、.NET 9の releases.json では9.0.0が2024年12月3日と記録されていましたが、サポートポリシーのページの2024年11月12日を採用しました。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">集計から確認できること</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>.NET 5（2020年11月10日）以降、メジャーバージョンは毎年11月に公開されており、.NET 11（2026年11月10日）まで7年続いています。</li>
            <li>LTS版のサポート期間は、.NET Core 3.1・.NET 6・.NET 8・.NET 10の4つの版すべてで約36か月（1,092〜1,106日）でした。サポートポリシーの「LTSリリースは最初のリリースから3年間サポート」という説明と一致しています。</li>
            <li>STS版のサポート期間は、.NET 5と.NET 7が約18か月、.NET 9と.NET 11が約24か月です。現在のサポートポリシーでは、STSリリースは「2年間」サポートされると説明されています。</li>
            <li>.NET 8と.NET 9は同じ2026年11月10日に、.NET 10と.NET 11は同じ2028年11月14日にサポートが終了します（予定を含む）。2026年11月29日時点のサポート対象は、.NET 10と.NET 11の2つです。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            サポートポリシーでは、サポート終了日はMicrosoftの月例パッチ（毎月第2火曜日）に合わせて調整されると説明されています。サポートを受けるには最新のパッチを適用している必要があることも明記されています。業務システムでC#を扱う場合、3年ごとのLTS版への移行が定期的に発生することを前提に計画するのが目安です。
          </p>
          <p className="text-xs text-slate-500 mt-2">
            本記事の作成にあたり、当サイトの作業環境には .NET SDK（dotnet コマンド）が入っていなかったため、コンパイラでの動作確認は行っていません。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">C#のバージョンと対応する.NET</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Learn の「C# の歴史」に記載されたリリース時期と、.NETの各版の releases.json に記録されている最初のリリース（x.0.0）のSDKのC#バージョンを、当サイトで突き合わせました。C# 9以降は、.NETのメジャーバージョンと同じ毎年11月に新しいC#が出ています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>C#のバージョン</th>
                  <th className={th}>リリース時期（Microsoft Learn）</th>
                  <th className={th}>SDKに含まれる.NETの版（releases.json）</th>
                </tr>
              </thead>
              <tbody>
                {csharpVersions.map((r) => (
                  <tr key={r.cs}>
                    <td className={td}>{r.cs}</td>
                    <td className={td}>{r.released}</td>
                    <td className={td}>{r.dotnet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Microsoft Learn「C# の歴史」（日本語版・英語版）と、.NET各版の releases.json（いずれも2026年11月29日取得・当サイト集計）。C# 15の記載は英語版で確認しました。日本語版は同日時点でC# 14までの掲載でした。
          </p>

          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            それ以前のバージョンのリリース時期は次のとおりです（Microsoft Learn「C# の歴史」より）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>C#のバージョン</th>
                  <th className={th}>リリース時期</th>
                </tr>
              </thead>
              <tbody>
                {earlyVersions.map((r) => (
                  <tr key={r.cs}>
                    <td className={td}>{r.cs}</td>
                    <td className={td}>{r.released}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            2002年1月のC# 1.0から2026年11月のC# 15まで、約25年にわたって新しいバージョンが出ています。Microsoft Learn では、C# 15の新機能として、コレクション式の引数、共用体型（Union types）、拡張インデクサーなどが挙げられています。C# 14では、拡張メンバーや field キーワードによるプロパティなどが追加されました。
          </p>
        </section>

        <section id="standard" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">標準規格（ECMA-334・ISO/IEC）の版</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            C#の言語仕様は、Ecma Internationalの技術委員会TC49でECMA-334として標準化されています。Ecma Internationalのページでは、Microsoft Visual C#のバージョンと標準規格の対応が次のように示されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>Microsoft Visual C#のバージョン</th>
                  <th className={th}>Ecmaの規格</th>
                  <th className={th}>ISO/IECの規格</th>
                </tr>
              </thead>
              <tbody>
                {standards.map((r) => (
                  <tr key={r.cs}>
                    <td className={td}>{r.cs}</td>
                    <td className={td}>{r.ecma}</td>
                    <td className={td}>{r.iso}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Ecma International「ECMA-334」（2026年11月29日確認）を当サイトで翻訳・整理。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            対応表に載っているのは最新の第7版（2023年12月）に対応するバージョン7までで、C# 8以降に対応する規格は2026年11月29日時点で掲載されていません。言語仕様が特定の企業の外で標準化されている点は、長く使われる業務システムで言語を選ぶ際の判断材料の一つになりますが、最新の機能を使う場合はMicrosoftの実装と文書が事実上の基準になる点に留意が必要です。
          </p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公開調査の推移（Stack Overflow・TIOBE）</h2>
          <h3 className="font-bold text-slate-800 mt-4 mb-2">Stack Overflow Developer Survey（2023〜2025年）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow Developer Surveyの「Programming, scripting, and markup languages」の結果から、C#の値を3年分取り出して並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>調査年</th>
                  <th className={th}>利用率（全回答者）</th>
                  <th className={th}>回答者数</th>
                  <th className={th}>利用率（プロの開発者）</th>
                  <th className={th}>Desired</th>
                  <th className={th}>Admired</th>
                </tr>
              </thead>
              <tbody>
                {soTrend.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={td}>{r.all}（{r.allRank}）</td>
                    <td className={td}>{r.allN}人</td>
                    <td className={td}>{r.pro}（{r.proRank}）</td>
                    <td className={td}>{r.desired}</td>
                    <td className={td}>{r.admired}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Stack Overflow Developer Survey 2023・2024・2025の「Technology」の結果（2026年11月29日取得・当サイト集計）。順位はHTML/CSSなどのマークアップ言語を含む順位です。Desiredは「その言語を使いたい」と答えた回答者の割合、Admiredは「過去1年に使い、今後も使い続けたい」と答えた利用者の割合です（Stack Overflowの説明による）。2023年のAdmiredは公表値0.6287を当サイトで小数第1位に丸めています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            全回答者の利用率は27〜28％台、順位は3年とも8位で、大きな増減は見られません。一方、Admiredは2024年の64.1％から2025年は55.8％に、Desiredは21.6％から19.4％に下がっています。ただし、回答者数は2023年の87,585人から2025年の31,771人まで変わっており、回答者の構成も年ごとに異なるため、年ごとの差は目安としてご覧ください。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">TIOBE指数（2026年11月）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            TIOBE指数の2026年11月版では、C#は5位（前年同月も5位）、レーティングは3.39％（前年同月比−4.26ポイント）でした。TIOBEが毎年レーティングの上昇幅が最も大きい言語に贈る「Programming Language of the Year」には、2023年と2025年にC#が選ばれています。TIOBEが掲載している長期の順位（各年12か月の平均順位）は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  {tiobeLong.map((r) => (
                    <th key={r.year} className={th}>{r.year}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {tiobeLong.map((r) => (
                    <td key={r.year} className={td}>{r.rank}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：TIOBE Index（2026年11月版・2026年11月29日確認）の「Very Long Term History」と「Programming Language Hall of Fame」。TIOBE指数は、熟練したエンジニアの数・講座・関連企業の数をもとに、検索エンジンなどの検索結果から算出される指標で、TIOBE自身が「最良の言語や、最も多くのコードが書かれた言語を示すものではない」と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、GitHubのOctoverse 2026では、AIが関わったマージ済みプルリクエストの割合について、Java・C#・C++は約21〜34％で、TypeScript・Python・Rust（約40〜44％）より低いと報告されています。C#単独の利用者数の推移は本文には示されていなかったため、本記事では扱っていません。
          </p>
        </section>

        <section id="reading" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データから読み取れること・読み取れないこと</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>読み取れること（目安）</th>
                  <th className={th}>読み取れないこと</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>提供元のMicrosoftが、毎年11月の新版公開と3年（LTS）・2年（STS）のサポートを公表し、その周期どおりに公開を続けていること</td>
                  <td className={td}>2029年以降もこの周期が続くかどうか（公表されているのは各版のサポート終了日まで）</td>
                </tr>
                <tr>
                  <td className={td}>世界の開発者調査で、C#の利用率が3年間ほぼ横ばいであること</td>
                  <td className={td}>日本国内の求人数や年収の推移（調査は世界の回答者が対象）</td>
                </tr>
                <tr>
                  <td className={td}>.NETの版ごとに移行の期限があり、保守・移行の作業が定期的に発生すること</td>
                  <td className={td}>個々の企業が.NET Framework（Windows向けの旧来の実装）から移行するかどうか</td>
                </tr>
                <tr>
                  <td className={td}>Unityの公式マニュアル（Unity 6.6）のプログラミングの章が、C#スクリプトの作成方法を扱っていること</td>
                  <td className={td}>ゲーム業界でのC#の求人がどの程度あるか</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトの整理。Unityについては Unity Manual「Programming in Unity」（Unity 6.6・2026年11月29日確認）の「Resources and workflows for creating C# scripts in Unity」の記載によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            「将来性がある」「将来性がない」のどちらかに断定する根拠は、公表データの中にはありません。当サイトでは、C#を学ぶ・使い続けるかを判断する際には、上記の言語側の状況に加えて、応募を考えている業界の求人の状況と、自分が扱う.NETの版のサポート期限をあわせて確認することをおすすめしています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜40代でC#の経験を活かして転職する場合、面接では「どの版の.NETで開発していたか」「サポート終了に伴う移行を担当したか」が経験の説明材料になります。たとえば.NET 8で動くシステムは2026年11月10日にサポートが終了したため、.NET 10への移行の経験は、直近の実務として説明しやすい内容です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            C#エンジニアの年収データ・資格・求人の探し方は<Link href="/skill/csharp/" className="text-blue-600 hover:underline">C#/.NETエンジニア転職ガイド</Link>、Unityを使うゲーム開発の転職は<Link href="/skill/unity/" className="text-blue-600 hover:underline">Unityエンジニアの転職市場ガイド</Link>、Azureと組み合わせたキャリアは<Link href="/skill/azure/" className="text-blue-600 hover:underline">Azureエンジニアの転職ガイド</Link>、言語別の年収比較は<Link href="/salary/skill-ranking/" className="text-blue-600 hover:underline">プログラマーの年収ランキング</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Microsoft「.NET および .NET Core のサポート ポリシー」：https://dotnet.microsoft.com/ja-jp/platform/support/policy/dotnet-core</li>
            <li>.NET releases-index.json：https://dotnetcli.blob.core.windows.net/dotnet/release-metadata/releases-index.json（各版の releases.json は同ファイルに記載のURL）</li>
            <li>Microsoft Learn「C# の歴史」：https://learn.microsoft.com/ja-jp/dotnet/csharp/whats-new/csharp-version-history</li>
            <li>Microsoft Learn「The history of C#」：https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history</li>
            <li>Ecma International「ECMA-334」：https://ecma-international.org/publications-and-standards/standards/ecma-334/</li>
            <li>Stack Overflow Developer Survey 2025「Technology」：https://survey.stackoverflow.co/2025/technology</li>
            <li>Stack Overflow Developer Survey 2024「Technology」：https://survey.stackoverflow.co/2024/technology</li>
            <li>Stack Overflow Developer Survey 2023：https://survey.stackoverflow.co/2023/</li>
            <li>TIOBE Index：https://www.tiobe.com/tiobe-index/</li>
            <li>GitHub「Octoverse 2026」：https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/</li>
            <li>Unity Manual「Programming in Unity」：https://docs.unity3d.com/Manual/scripting.html</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "C#/.NETエンジニア転職ガイド", href: "/skill/csharp/" },
              { name: "プログラミング言語の人気ランキング", href: "/knowledge/popular-languages/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "Swiftとは", href: "/knowledge/swift/" },
              { name: "Unityエンジニアの転職市場ガイド", href: "/skill/unity/" },
              { name: "プログラマーの年収ランキング", href: "/salary/skill-ranking/" },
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
