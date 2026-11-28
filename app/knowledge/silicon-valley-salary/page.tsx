import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "シリコンバレーのエンジニアの年収｜米国労働統計局の都市圏別データで比較【2026年】";
const DESCRIPTION =
  "シリコンバレー（サンノゼ都市圏）のエンジニアの年収を、米国労働統計局OEWSのMay 2025推計で職種別に整理しました。サンフランシスコ・全米との比較と全米比の倍率は当サイト算出です。株式報酬が含まれない点もご説明します。";
const URL = "/knowledge/silicon-valley-salary/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "oews", label: "使用した統計（OEWS）と対象地域" },
  { id: "table", label: "職種別の年収：サンノゼ・サンフランシスコ・全米（当サイト集計）" },
  { id: "ratio", label: "全米比・地域内の全職業比・雇用の集中度（当サイト算出）" },
  { id: "scope", label: "OEWSの年収に含まれないもの（株式報酬など）" },
  { id: "japan", label: "日本のソフトウェア作成者との比較（参考）" },
  { id: "related", label: "海外勤務・外資系の年収の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "シリコンバレーのソフトウェアエンジニアの年収はいくらですか？",
    a: "米国労働統計局（BLS）のOEWS（May 2025推計）では、シリコンバレーの中心であるサンノゼ・サニーベール・サンタクララ都市圏の「Software Developers（ソフトウェア開発者）」の年収の中央値は213,110ドル、平均は221,710ドルでした。2025年5月の東京市場の月中平均レート（1ドル＝144.77円）で換算すると、中央値は約3,085万円です（換算は当サイトによる参考値です）。",
  },
  {
    q: "全米と比べてどのくらい高いですか？",
    a: "同じ職種の全米の中央値は135,980ドルで、サンノゼ都市圏は全米の約1.57倍、サンフランシスコ都市圏（186,640ドル）は約1.37倍です（当サイト算出）。ただし、サンノゼ都市圏は全職業の中央値も全米の約1.65倍で、地域全体の賃金水準が高い点に注意が必要です。",
  },
  {
    q: "この年収にRSU（株式報酬）は含まれていますか？",
    a: "含まれていないものとしてご覧ください。BLSの技術解説（Technical Notes for May 2025 OEWS Estimates）では、OEWSの賃金は割増分を除いた通常の総支給額で、残業代、退職金、シフト手当、業績連動ではない賞与、福利厚生の雇用主負担などは除外されると説明されています。株式報酬についての明示的な記載は確認できず、当サイトではOEWSの値を「株式報酬を含まない、通常の給与の水準」として扱っています。",
  },
  {
    q: "OEWSの年収はどのように計算されていますか？",
    a: "BLSの技術解説によると、年収は時間あたりの賃金に、標準的な年間労働時間である2,080時間を掛けて算出されています。May 2025推計は、2022年11月から2025年5月までの6回分の調査結果をもとにしており、2025年5月時点の1年分の給与を直接調べたものではありません。",
  },
  {
    q: "日本のエンジニアの年収と比べるとどのくらい違いますか？",
    a: "令和7年賃金構造基本統計調査の「ソフトウェア作成者」の年収は、当サイトの算出で約578.5万円（平均）です。サンノゼ都市圏のソフトウェア開発者の平均221,710ドルを1ドル＝144.77円で換算した約3,210万円は、その約5.5倍に当たります。ただし、両統計は対象者・賃金の定義・調査時期が異なり、為替や税・社会保険料・生活費も反映していないため、あくまで参考の比較です。",
  },
];

type OccRow = {
  code: string;
  name: string;
  ja: string;
  area: string;
  emp: string;
  mean: string;
  p10: string;
  median: string;
  p90: string;
};

const occRows: OccRow[] = [
  { code: "15-1252", name: "Software Developers", ja: "ソフトウェア開発者", area: "サンノゼ", emp: "87,350", mean: "221,710", p10: "138,420", median: "213,110", p90: "289,150" },
  { code: "15-1252", name: "Software Developers", ja: "ソフトウェア開発者", area: "サンフランシスコ", emp: "69,030", mean: "193,430", p10: "128,090", median: "186,640", p90: "273,400" },
  { code: "15-1252", name: "Software Developers", ja: "ソフトウェア開発者", area: "全米", emp: "1,687,890", mean: "148,100", p10: "82,460", median: "135,980", p90: "214,670" },
  { code: "15-1253", name: "Software Quality Assurance Analysts and Testers", ja: "ソフトウェア品質保証・テスト担当", area: "サンノゼ", emp: "6,480", mean: "160,040", p10: "84,240", median: "166,530", p90: "215,130" },
  { code: "15-1253", name: "Software Quality Assurance Analysts and Testers", ja: "ソフトウェア品質保証・テスト担当", area: "サンフランシスコ", emp: "5,880", mean: "136,630", p10: "75,100", median: "134,630", p90: "205,990" },
  { code: "15-1253", name: "Software Quality Assurance Analysts and Testers", ja: "ソフトウェア品質保証・テスト担当", area: "全米", emp: "186,740", mean: "111,490", p10: "61,440", median: "104,300", p90: "167,010" },
  { code: "15-2051", name: "Data Scientists", ja: "データサイエンティスト", area: "サンノゼ", emp: "6,060", mean: "212,760", p10: "109,740", median: "185,080", p90: "282,840" },
  { code: "15-2051", name: "Data Scientists", ja: "データサイエンティスト", area: "サンフランシスコ", emp: "10,460", mean: "174,830", p10: "99,170", median: "170,110", p90: "272,430" },
  { code: "15-2051", name: "Data Scientists", ja: "データサイエンティスト", area: "全米", emp: "262,440", mean: "126,800", p10: "67,240", median: "120,230", p90: "199,130" },
  { code: "15-1211", name: "Computer Systems Analysts", ja: "コンピュータシステムアナリスト", area: "サンノゼ", emp: "7,260", mean: "157,170", p10: "92,190", median: "157,140", p90: "214,420" },
  { code: "15-1211", name: "Computer Systems Analysts", ja: "コンピュータシステムアナリスト", area: "サンフランシスコ", emp: "11,180", mean: "145,400", p10: "91,480", median: "134,460", p90: "209,150" },
  { code: "15-1211", name: "Computer Systems Analysts", ja: "コンピュータシステムアナリスト", area: "全米", emp: "519,530", mean: "114,610", p10: "67,340", median: "105,850", p90: "167,710" },
  { code: "15-1244", name: "Network and Computer Systems Administrators", ja: "ネットワーク・システム管理者", area: "サンノゼ", emp: "2,460", mean: "136,400", p10: "78,530", median: "133,360", p90: "198,860" },
  { code: "15-1244", name: "Network and Computer Systems Administrators", ja: "ネットワーク・システム管理者", area: "サンフランシスコ", emp: "3,910", mean: "134,080", p10: "82,760", median: "129,680", p90: "193,250" },
  { code: "15-1244", name: "Network and Computer Systems Administrators", ja: "ネットワーク・システム管理者", area: "全米", emp: "314,340", mean: "103,680", p10: "62,640", median: "99,130", p90: "155,050" },
  { code: "15-0000", name: "Computer and Mathematical Occupations", ja: "コンピュータ・数理系の職業（大分類計）", area: "サンノゼ", emp: "149,970", mean: "202,060", p10: "105,660", median: "186,320", p90: "285,420" },
  { code: "15-0000", name: "Computer and Mathematical Occupations", ja: "コンピュータ・数理系の職業（大分類計）", area: "サンフランシスコ", emp: "156,010", mean: "167,450", p10: "82,740", median: "167,770", p90: "255,760" },
  { code: "15-0000", name: "Computer and Mathematical Occupations", ja: "コンピュータ・数理系の職業（大分類計）", area: "全米", emp: "5,260,110", mean: "120,080", p10: "58,200", median: "109,280", p90: "191,450" },
  { code: "00-0000", name: "All Occupations", ja: "全職業", area: "サンノゼ", emp: "1,134,970", mean: "119,230", p10: "41,590", median: "84,050", p90: "224,240" },
  { code: "00-0000", name: "All Occupations", ja: "全職業", area: "サンフランシスコ", emp: "2,373,920", mean: "100,220", p10: "39,260", median: "74,260", p90: "203,570" },
  { code: "00-0000", name: "All Occupations", ja: "全職業", area: "全米", emp: "155,495,730", mean: "69,770", p10: "31,200", median: "50,980", p90: "128,560" },
];

const ratioRows = [
  { ja: "ソフトウェア開発者", sjUs: "1.57倍", sfUs: "1.37倍", sjAll: "2.54倍", usAll: "2.67倍", sjShare: "7.70%", usShare: "1.09%" },
  { ja: "ソフトウェア品質保証・テスト担当", sjUs: "1.60倍", sfUs: "1.29倍", sjAll: "1.98倍", usAll: "2.05倍", sjShare: "0.57%", usShare: "0.12%" },
  { ja: "データサイエンティスト", sjUs: "1.54倍", sfUs: "1.41倍", sjAll: "2.20倍", usAll: "2.36倍", sjShare: "0.53%", usShare: "0.17%" },
  { ja: "コンピュータシステムアナリスト", sjUs: "1.48倍", sfUs: "1.27倍", sjAll: "1.87倍", usAll: "2.08倍", sjShare: "0.64%", usShare: "0.33%" },
  { ja: "ネットワーク・システム管理者", sjUs: "1.35倍", sfUs: "1.31倍", sjAll: "1.59倍", usAll: "1.94倍", sjShare: "0.22%", usShare: "0.20%" },
  { ja: "コンピュータ・数理系の職業（大分類計）", sjUs: "1.70倍", sfUs: "1.54倍", sjAll: "2.22倍", usAll: "2.14倍", sjShare: "13.21%", usShare: "3.38%" },
  { ja: "全職業", sjUs: "1.65倍", sfUs: "1.46倍", sjAll: "1.00倍", usAll: "1.00倍", sjShare: "100%", usShare: "100%" },
];

const scopeRows = [
  { item: "基本給（Base rate）・生計費手当・保証給・危険手当", oews: "含まれる" },
  { item: "業績連動の報酬（コミッション・生産性に応じた賞与）・チップ", oews: "含まれる" },
  { item: "残業代・退職金・シフト手当", oews: "含まれない" },
  { item: "業績連動ではない賞与（nonproduction bonuses）", oews: "含まれない" },
  { item: "福利厚生の雇用主負担・授業料補助", oews: "含まれない" },
  { item: "株式報酬（RSU・ストックオプション）", oews: "技術解説に記載なし（当サイトでは含まれないものとして扱っています）" },
  { item: "自営業者・個人事業の経営者（フリーランス等）", oews: "調査対象外" },
];

const japanRows = [
  { item: "サンノゼ都市圏 ソフトウェア開発者（OEWS 平均）", usd: "221,710ドル", jpy: "約3,210万円" },
  { item: "サンノゼ都市圏 ソフトウェア開発者（OEWS 中央値）", usd: "213,110ドル", jpy: "約3,085万円" },
  { item: "全米 ソフトウェア開発者（OEWS 平均）", usd: "148,100ドル", jpy: "約2,144万円" },
  { item: "日本 ソフトウェア作成者（賃金構造基本統計調査・年収）", usd: "―", jpy: "約578.5万円" },
  { item: "日本 ソフトウェア作成者（所定内給与額×12・残業代と賞与を除く）", usd: "―", jpy: "約428.2万円" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdNum = "border border-slate-200 px-3 py-2 text-right whitespace-nowrap";

export default function SiliconValleySalaryPage() {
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
          { name: "シリコンバレーのエンジニアの年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          シリコンバレーのエンジニアの年収｜米国労働統計局の都市圏別データで比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式統計の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】シリコンバレーのエンジニアの年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>米国労働統計局（BLS）のOEWS（May 2025推計）では、シリコンバレーの中心であるサンノゼ・サニーベール・サンタクララ都市圏のソフトウェア開発者の年収は、中央値213,110ドル・平均221,710ドルでした。全米の中央値135,980ドルの約1.57倍です（倍率は当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・1ドル＝144.77円（2025年5月の東京市場 月中平均）で換算すると、中央値は約3,085万円です（当サイトによる参考換算）</li>
              <li>・同じ都市圏では全職業の中央値も全米の約1.65倍で、地域全体の賃金水準が高くなっています</li>
              <li>・OEWSの年収には株式報酬（RSU等）や業績連動ではない賞与は含まれないため、企業が提示する総報酬とは異なります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          シリコンバレーのエンジニアの年収は、個人の投稿や企業の求人で語られることが多く、どの範囲の報酬を指しているかが分かりにくいテーマです。本記事では、米国労働統計局が雇用主への調査をもとに公表しているOEWS（Occupational Employment and Wage Statistics）の都市圏別データを当サイトで取得し、サンノゼ都市圏・サンフランシスコ都市圏・全米の職種別の年収と雇用者数を並べて比較しました。あわせて、統計に含まれない報酬の範囲と、日本の賃金構造基本統計調査との参考比較を掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["米国労働統計局（BLS）「Occupational Employment and Wage Statistics（OEWS）」May 2025推計（BLS Public Data API）", "BLS「Technical Notes for May 2025 OEWS Estimates」「May 2025 OEWS Metropolitan and Nonmetropolitan Area Definitions」", "厚生労働省「令和7年賃金構造基本統計調査」", "日本銀行「時系列統計データ 外国為替市況」"]}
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

        <section id="oews" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使用した統計（OEWS）と対象地域</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OEWSは、米国労働統計局が事業所を対象に行う調査で、職業別・地域別の雇用者数と賃金を推計しています。当サイトが2026年11月29日に確認した時点で、公表されている最新の推計はMay 2025（2025年5月時点）でした。BLSの技術解説によると、May 2025推計は2022年11月から2025年5月までの6回の半期調査（3年分）の回答をもとにしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「シリコンバレー」は統計上の地域名ではないため、本記事では次の2つの都市圏（Metropolitan Statistical Area）を使いました。範囲はBLSの「May 2025 OEWS Metropolitan and Nonmetropolitan Area Definitions」で確認しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>サンノゼ・サニーベール・サンタクララ都市圏（コード41940）</strong>：サンタクララ郡・サンベニト郡</li>
            <li><strong>サンフランシスコ・オークランド・フリーモント都市圏（コード41860）</strong>：サンフランシスコ郡・サンマテオ郡・アラメダ郡・コントラコスタ郡・マリン郡</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            一般にシリコンバレーと呼ばれる地域の中心はサンタクララ郡で、本記事ではサンノゼ都市圏を「シリコンバレー」の目安として扱っています。サンマテオ郡はサンフランシスコ都市圏に含まれるため、両方の都市圏を並べて掲載しました。職業の区分は、米国の標準職業分類（SOC）の6桁コードです。
          </p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種別の年収：サンノゼ・サンフランシスコ・全米（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアに関係する5つの職業と、コンピュータ・数理系の職業の大分類計、全職業について、雇用者数・年収の平均・10パーセンタイル・中央値・90パーセンタイルを並べました。金額は米ドルです。10パーセンタイルは「その職業の労働者の10%がこの額以下」、90パーセンタイルは「90%がこの額以下」の水準を示します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職業（SOCコード）</th>
                  <th className={th}>地域</th>
                  <th className={th}>雇用者数（人）</th>
                  <th className={th}>平均（ドル）</th>
                  <th className={th}>10パーセンタイル（ドル）</th>
                  <th className={th}>中央値（ドル）</th>
                  <th className={th}>90パーセンタイル（ドル）</th>
                </tr>
              </thead>
              <tbody>
                {occRows.map((r) => (
                  <tr key={`${r.code}-${r.area}`}>
                    <td className={td}>
                      {r.ja}
                      <br />
                      <span className="text-xs text-slate-500">{r.name}（{r.code}）</span>
                    </td>
                    <td className={td}>{r.area}</td>
                    <td className={tdNum}>{r.emp}</td>
                    <td className={tdNum}>{r.mean}</td>
                    <td className={tdNum}>{r.p10}</td>
                    <td className={tdNum}>{r.median}</td>
                    <td className={tdNum}>{r.p90}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：米国労働統計局「Occupational Employment and Wage Statistics」May 2025推計。2026年11月29日にBLS Public Data API（v1）から系列ID（例：サンノゼ都市圏のソフトウェア開発者の中央値はOEUM004194000000015125213）を指定して取得し、当サイトで表にまとめました。地域の「サンノゼ」はサンノゼ・サニーベール・サンタクララ都市圏、「サンフランシスコ」はサンフランシスコ・オークランド・フリーモント都市圏です。職業名の日本語訳は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            サンノゼ都市圏のソフトウェア開発者は、10パーセンタイルでも138,420ドルで、全米の中央値（135,980ドル）を上回っています。データサイエンティストは平均（212,760ドル）が中央値（185,080ドル）を大きく上回っており、高額の層が平均を押し上げていると考えられます。一方、ネットワーク・システム管理者はサンノゼとサンフランシスコの差が小さく、職種によって地域差の出方が異なります。
          </p>
        </section>

        <section id="ratio" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">全米比・地域内の全職業比・雇用の集中度（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の表の値から、当サイトで3つの指標を算出しました。「全米比」は都市圏の中央値÷全米の中央値、「全職業比」はその職業の中央値÷同じ地域の全職業の中央値、「雇用に占める割合」はその職業の雇用者数÷同じ地域の全職業の雇用者数です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職業</th>
                  <th className={th}>全米比（サンノゼ）</th>
                  <th className={th}>全米比（サンフランシスコ）</th>
                  <th className={th}>全職業比（サンノゼ）</th>
                  <th className={th}>全職業比（全米）</th>
                  <th className={th}>雇用に占める割合（サンノゼ）</th>
                  <th className={th}>雇用に占める割合（全米）</th>
                </tr>
              </thead>
              <tbody>
                {ratioRows.map((r) => (
                  <tr key={r.ja}>
                    <td className={td}>{r.ja}</td>
                    <td className={tdNum}>{r.sjUs}</td>
                    <td className={tdNum}>{r.sfUs}</td>
                    <td className={tdNum}>{r.sjAll}</td>
                    <td className={tdNum}>{r.usAll}</td>
                    <td className={tdNum}>{r.sjShare}</td>
                    <td className={tdNum}>{r.usShare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">算出方法：BLS OEWS May 2025推計の中央値（年収）と雇用者数から当サイトで計算し、倍率は小数第3位、割合は小数第3位を四捨五入しました（2026年11月29日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            サンノゼ都市圏のソフトウェア開発者の中央値は全米の約1.57倍ですが、同じ都市圏の全職業の中央値も全米の約1.65倍です。地域内で見ると、ソフトウェア開発者の中央値は全職業の約2.54倍で、全米での比率（約2.67倍）と大きくは変わりません。つまり、シリコンバレーのエンジニアの年収が高いのは、エンジニアだけが特別に高いというよりも、地域全体の賃金水準が高いことによる部分が大きいと読み取れます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            雇用の集中度には大きな差があります。サンノゼ都市圏では、ソフトウェア開発者が雇用者全体の7.70%を占め、全米（1.09%）の約7倍です。コンピュータ・数理系の職業の大分類計では13.21%に達します。エンジニアの雇用が集中している点はシリコンバレーの特徴ですが、本記事の統計には住居費などの生活費は反映されていないため、年収の額面だけで比較しないことをおすすめします。
          </p>
        </section>

        <section id="scope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OEWSの年収に含まれないもの（株式報酬など）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            BLSの「Technical Notes for May 2025 OEWS Estimates」では、OEWSの賃金は「割増分を除いた通常の総支給額（straight-time, gross pay, exclusive of premium pay）」と定義されています。年収は、時間あたりの賃金に標準的な年間労働時間2,080時間を掛けて算出されています。技術解説の記載を当サイトで整理すると、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>報酬・対象者の種類</th>
                  <th className={th}>OEWSでの扱い</th>
                </tr>
              </thead>
              <tbody>
                {scopeRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.oews}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：BLS「Technical Notes for May 2025 OEWS Estimates」、BLS「OEWS Overview」（自営業者等が対象外である旨）。2026年11月29日確認。株式報酬の行は、技術解説に記載がないことを当サイトで確認したうえでの扱いです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            シリコンバレーの大手IT企業では、基本給に加えてRSU（譲渡制限付き株式）やサインオンボーナスを含めた「総報酬」で条件が提示されることがあります。OEWSの値はこれらを含まない、雇用主が支払う通常の給与の水準を示すものと理解してください。企業別・レベル別の総報酬は、利用者の投稿をもとにしたデータで確認することになります。当サイトでは、外資系IT企業の日本拠点の総報酬を<Link href="/salary/gaishi-ranking/" className="text-blue-600 hover:underline">外資ITエンジニア年収ランキング</Link>でまとめています。性質の異なるデータのため、本記事の値と直接は比較できません。
          </p>
        </section>

        <section id="japan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本のソフトウェア作成者との比較（参考）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            参考として、厚生労働省「令和7年賃金構造基本統計調査」の「ソフトウェア作成者」（一般労働者・企業規模10人以上・男女計・産業計）と並べました。日本の年収は「きまって支給する現金給与額（390.8千円）×12＋年間賞与その他特別給与額（1,095.1千円）」で当サイトが算出しています。OEWSが残業代と業績連動ではない賞与を除いているため、日本側は「所定内給与額（356.8千円）×12」の値もあわせて掲載しました。ドルの円換算には、日本銀行の東京市場ドル・円スポット17時時点の2025年5月の月中平均（1ドル＝144.77円）を使っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>年収（ドル）</th>
                  <th className={th}>年収（円・参考換算）</th>
                </tr>
              </thead>
              <tbody>
                {japanRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={tdNum}>{r.usd}</td>
                    <td className={tdNum}>{r.jpy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：BLS OEWS May 2025推計、厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種（小分類）第1表（産業計、e-Stat）、日本銀行「外国為替市況（東京市場 ドル・円 スポット 17時時点／月中平均）」。年収の算出と円換算は当サイトによるもので、万円未満は四捨五入しています。2026年11月29日確認。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            日本のソフトウェア作成者の平均年齢は37.1歳、推計の労働者数は約81.8万人でした。サンノゼ都市圏のソフトウェア開発者の平均（約3,210万円）は、日本のソフトウェア作成者の年収（約578.5万円）の約5.5倍に当たります。ただし、この比較には次の制約があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>OEWSと賃金構造基本統計調査では、職業の区分・賃金の定義・調査の時期が異なります</li>
            <li>為替レートによって円換算の値は大きく変わります。2026年10月の月中平均（1ドル＝157.89円）で換算すると、サンノゼ都市圏の中央値は約3,365万円になります</li>
            <li>所得税・社会保険料、住居費・医療費などの生活費は反映していません</li>
            <li>日本の値は平均で、OEWSの中央値とは性質が異なります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            日本国内の年代別・職種別の年収は<Link href="/salary/age-salary/" className="text-blue-600 hover:underline">年代別エンジニア年収 早見表</Link>と<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">ITエンジニア職種別 年収ランキング</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">海外勤務・外資系の年収の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、米国の公的統計で見たシリコンバレーのエンジニアの賃金に絞ってご説明しました。海外で働くまでの進め方や、外資系企業の報酬は次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>現地採用・駐在・リモートの選び方と英語・ビザの基礎：<Link href="/knowledge/overseas/" className="text-blue-600 hover:underline">海外で働くエンジニアの転職</Link></li>
            <li>外資系IT企業の日本拠点の総報酬：<Link href="/salary/gaishi-ranking/" className="text-blue-600 hover:underline">外資ITエンジニア年収ランキング</Link></li>
            <li>英語での面接の準備：<Link href="/knowledge/english-interview/" className="text-blue-600 hover:underline">英語面接の準備</Link>・<Link href="/knowledge/foreign-interview/" className="text-blue-600 hover:underline">外資系IT企業の面接対策</Link></li>
            <li>選考の技術試験：<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト対策</Link>・<Link href="/knowledge/system-design/" className="text-blue-600 hover:underline">システム設計面接の対策</Link></li>
            <li>データサイエンティストの仕事とスキル：<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティストとは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>米国労働統計局「OEWS Tables」（最新はMay 2025）：https://www.bls.gov/oes/tables.htm</li>
            <li>米国労働統計局「BLS Public Data API」（OEWSの系列を取得）：https://api.bls.gov/publicAPI/v1/timeseries/data/</li>
            <li>米国労働統計局「May 2025 OEWS Metropolitan and Nonmetropolitan Area Definitions」：https://www.bls.gov/oes/current/msa_def.htm</li>
            <li>米国労働統計局「Technical Notes for May 2025 OEWS Estimates」：https://www.bls.gov/oes/current/oes_tec.htm</li>
            <li>米国労働統計局「OEWS Overview」：https://www.bls.gov/oes/oes_emp.htm</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種（小分類）第1表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</li>
            <li>日本銀行「時系列統計データ検索サイト」外国為替市況（FM08・FXERM07）：https://www.stat-search.boj.or.jp/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "海外で働くエンジニアの転職", href: "/knowledge/overseas/" },
              { name: "外資ITエンジニア年収ランキング", href: "/salary/gaishi-ranking/" },
              { name: "英語面接の準備", href: "/knowledge/english-interview/" },
              { name: "帰国転職ガイド", href: "/knowledge/return-japan/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "ITエンジニア職種別 年収ランキング", href: "/salary/job-type-salary/" },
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
