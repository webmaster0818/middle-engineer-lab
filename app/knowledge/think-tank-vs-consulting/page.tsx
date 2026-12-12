import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "シンクタンクとコンサルの違い｜発注者・成果物・収益源を有価証券報告書と産業分類で比較【2026年】";
const DESCRIPTION =
  "シンクタンクとコンサルの違いを、発注者・成果物・収益源で比較しました。日本標準産業分類での扱い、NIRAの調査、野村総合研究所・三菱総合研究所の有価証券報告書から当サイトが集計したセグメント別売上構成比をもとに、ITエンジニアの転職先としての位置づけも整理しています。";
const URL = "/knowledge/think-tank-vs-consulting/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "シンクタンクとコンサルティングの定義" },
  { id: "jsic", label: "日本標準産業分類での位置づけ" },
  { id: "compare", label: "発注者・成果物・収益源の比較表（当サイト作成）" },
  { id: "nira", label: "NIRAの調査に見るシンクタンクの姿" },
  { id: "segment", label: "民間シンクタンクのセグメント別売上構成比（当サイト集計）" },
  { id: "employees", label: "従業員数と平均年間給与（有価証券報告書）" },
  { id: "groups", label: "金融グループ系シンクタンクの事業内容" },
  { id: "engineer", label: "ITエンジニアの転職先としての位置づけ" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "シンクタンクとコンサルの一番の違いは何ですか？",
    a: "主な違いは、誰のために何を作るかです。シンクタンクは、官公庁などの委託や自主研究として社会・経済・政策に関する調査研究を行い、報告書や政策提言を成果物とします。コンサルティングは、主に企業の経営課題について診断・助言・実行支援を行い、顧客企業の課題解決そのものを成果とします。ただし日本の大手民間シンクタンクは両方の機能を一社で持っていることが多く、社名だけでは区別できません。",
  },
  {
    q: "シンクタンクという業種は産業分類にありますか？",
    a: "ありません。当サイトが総務省「日本標準産業分類（令和5年7月告示）の解説」を検索した範囲では、「シンクタンク」という語は0件でした。調査研究の内容により、人文・社会科学研究所（細分類7121）、経営コンサルタント業（7281）、市場調査・世論調査・社会調査業（3923）などに分かれ、複数の活動を行う事業所は主要な経済活動で分類されます。",
  },
  {
    q: "野村総合研究所や三菱総合研究所の売上はシンクタンク事業が中心ですか？",
    a: "有価証券報告書のセグメント情報を当サイトで集計すると、野村総合研究所（2026年3月期）は外部顧客への売上収益のうちコンサルティングセグメントが7.8％で、金融ITソリューション・産業ITソリューション・IT基盤サービスの3セグメントが合計91.8％でした。三菱総合研究所（2026年9月期）は、シンクタンク・コンサルティングサービスが42.3％、ITサービスが57.7％でした。両社とも、売上の過半はIT関連のセグメントです。",
  },
  {
    q: "ITエンジニアがシンクタンクに転職するとどのような仕事になりますか？",
    a: "多くの場合、調査研究部門ではなく、システム開発・運用を担う部門やグループ会社での仕事になります。野村総合研究所では連結従業員16,894人のうち14,056人（83.2％）が3つのIT系セグメントに所属しています。三菱総合研究所では、ITサービスセグメントは連結子会社の三菱総研DCSが中核で、提出会社（三菱総合研究所本体）の従業員は全員がシンクタンク・コンサルティングサービスセグメントに所属しています。応募先の会社と配属部門を求人票で確認することをおすすめします。",
  },
  {
    q: "シンクタンクの研究成果は公開されますか？",
    a: "NIRA（総合研究開発機構、現NIRA総合研究開発機構）の「シンクタンク情報2014」の概要では、2012年度に終了した自主研究1,067件のうち、無償の報告書等で公開されたものが61％、有償の報告書等で公開されたものが31％でした。一方、受託研究1,610件では「非公開・不明」が42％で最も多い結果でした。委託者がいる研究は、成果が委託者のものとして扱われ公開されない場合があると考えられます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：産業分類の解説・NIRA調査・各社の有価証券報告書から整理（2026年12月12日確認）
const compareRows: { item: string; tt: string; cs: string; basis: string }[] = [
  {
    item: "主な目的",
    tt: "社会・経済・政策に関する調査研究と、その成果にもとづく提言",
    cs: "顧客企業の経営課題についての診断・助言・実行支援",
    basis: "NIRA「シンクタンク情報2014」概要、日本標準産業分類 細分類7281の説明",
  },
  {
    item: "主な発注者",
    tt: "中央省庁・地方公共団体などの委託者。自主研究では発注者がいない（自社の費用で実施）",
    cs: "主に民間企業。官公庁向けの案件もある",
    basis: "NIRA調査（研究成果の59％が受託研究、39％が自主研究）、三菱総合研究所 有価証券報告書（官公庁向け売上高が連結売上高の33.0％）",
  },
  {
    item: "主な成果物",
    tt: "調査報告書、政策提言、経済見通しなどのレポート。自主研究は公開されることが多い",
    cs: "経営・業務改革・IT導入などについての診断結果・助言と、その実行支援。成果は顧客企業の社内で使われる",
    basis: "NIRA調査（自主研究は無償公開61％・有償公開31％、受託研究は「非公開・不明」が42％）、日本標準産業分類 細分類7281の説明",
  },
  {
    item: "主な収益源",
    tt: "官公庁などからの調査研究の受託料。自主研究は直接の収益になりにくい",
    cs: "顧客企業から受け取るコンサルティングの対価",
    basis: "各社の有価証券報告書の事業の内容・セグメント情報",
  },
  {
    item: "日本の大手民間企業での実態",
    tt: "調査研究とコンサルティングを同じ部門・セグメントで扱い、売上の過半はシステム開発・運用などIT関連の事業",
    cs: "コンサルティング事業の単一セグメントの会社がある（例：ベイカレント）",
    basis: "野村総合研究所・三菱総合研究所・ベイカレントの有価証券報告書のセグメント情報",
  },
];

// 当サイト集計：各社の有価証券報告書のセグメント情報（外部顧客への売上）から算出（2026年12月12日確認）
const segmentRows: { company: string; period: string; segment: string; sales: string; share: string }[] = [
  { company: "野村総合研究所", period: "2026年3月期", segment: "コンサルティング", sales: "63,556", share: "7.8%" },
  { company: "野村総合研究所", period: "2026年3月期", segment: "金融ITソリューション", sales: "399,792", share: "49.1%" },
  { company: "野村総合研究所", period: "2026年3月期", segment: "産業ITソリューション", sales: "271,241", share: "33.3%" },
  { company: "野村総合研究所", period: "2026年3月期", segment: "IT基盤サービス", sales: "77,039", share: "9.5%" },
  { company: "野村総合研究所", period: "2026年3月期", segment: "調整額", sales: "3,077", share: "0.4%" },
  { company: "野村総合研究所", period: "2026年3月期", segment: "連結 計", sales: "814,708", share: "100.0%" },
  { company: "三菱総合研究所", period: "2026年9月期", segment: "シンクタンク・コンサルティングサービス", sales: "53,379", share: "42.3%" },
  { company: "三菱総合研究所", period: "2026年9月期", segment: "ITサービス", sales: "72,679", share: "57.7%" },
  { company: "三菱総合研究所", period: "2026年9月期", segment: "連結 計", sales: "126,059", share: "100.0%" },
  { company: "（参考）ベイカレント", period: "2026年2月期", segment: "コンサルティング事業（単一セグメント）", sales: "148,332", share: "100.0%" },
];

// 野村総合研究所 有価証券報告書（2026年3月期）「サービスごとの情報」（2026年12月12日確認）
const nriServiceRows: { service: string; sales: string; share: string }[] = [
  { service: "コンサルティングサービス", sales: "176,701", share: "21.7%" },
  { service: "開発・製品販売", sales: "263,133", share: "32.3%" },
  { service: "運用サービス", sales: "337,847", share: "41.5%" },
  { service: "商品販売", sales: "37,025", share: "4.5%" },
];

// 各社の有価証券報告書「従業員の状況」（2026年12月12日確認）
const employeeRows: {
  company: string;
  asof: string;
  consolidated: string;
  ttSegment: string;
  itSegment: string;
  parent: string;
  salary: string;
}[] = [
  {
    company: "野村総合研究所",
    asof: "2026年3月31日",
    consolidated: "16,894人",
    ttSegment: "コンサルティング 1,752人（10.4%）",
    itSegment: "金融IT 5,209人・産業IT 5,984人・IT基盤 2,863人（計14,056人、83.2%）",
    parent: "7,982人（平均39.7歳・勤続13.7年）",
    salary: "1,332.6万円",
  },
  {
    company: "三菱総合研究所",
    asof: "2026年9月30日",
    consolidated: "4,815人",
    ttSegment: "シンクタンク・コンサルティングサービス 1,597人（33.2%）",
    itSegment: "ITサービス 3,218人（66.8%）",
    parent: "1,264人（平均40.1歳・勤続11年6か月）。全員がシンクタンク・コンサルティングサービスに所属",
    salary: "1,217.0万円",
  },
];

export default function ThinkTankVsConsultingPage() {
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
          { name: "シンクタンクとコンサルの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          シンクタンクとコンサルの違い｜発注者・成果物・収益源を有価証券報告書と産業分類で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】シンクタンクとコンサルの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              シンクタンクは、官公庁などの委託や自主研究として社会・経済・政策の調査研究を行い、報告書や政策提言を成果物とする組織です。コンサルティングは、主に企業から依頼を受け、経営課題の診断・助言・実行支援を行う事業です。ただし日本の大手民間シンクタンクの多くは、調査研究・コンサルティング・システム開発を一社（グループ）で手がけており、当サイトが有価証券報告書を確認した上場2社では、売上の過半をIT関連の事業が占めています。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・日本標準産業分類に「シンクタンク」という分類はなく、経営コンサルタント業（細分類7281）は「マネジメントに関する診断、指導、教育訓練、調査研究などを行う事業所」と定義されています</li>
              <li>・NIRAの調査（2012年度終了分）では、政策研究機関の研究成果の59％が受託研究、39％が自主研究でした</li>
              <li>・当サイト集計では、野村総合研究所のコンサルティングセグメントの売上構成比は7.8％、三菱総合研究所のシンクタンク・コンサルティングサービスは42.3％でした</li>
              <li>・三菱総合研究所は官公庁向け売上高が連結売上高の33.0％を占めると有価証券報告書に記載しています</li>
              <li>・ITエンジニアの採用の受け皿は、多くの場合IT系のセグメントやグループ会社です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「シンクタンク」と「コンサル」は、どちらも調査・分析を仕事にするため混同されやすい言葉です。本記事では、総務省の日本標準産業分類、NIRA総合研究開発機構の調査、上場している民間シンクタンクとコンサルティング会社の有価証券報告書、各社の公式サイトの会社概要をもとに、両者の違いを整理しています。セグメント別の売上構成比は、当サイトが有価証券報告書の数値から計算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          ITコンサルタントの職種そのものは<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>で、監査法人系のコンサルティング会社は<Link href="/knowledge/consulting-big4/" className="text-blue-600 hover:underline">コンサルのBIG4</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "総務省「日本標準産業分類（令和5年7月告示）の解説」",
            "公益財団法人NIRA総合研究開発機構 財団概要、「シンクタンク情報2014」の調査結果の概要",
            "野村総合研究所 有価証券報告書（第61期・2026年3月期）",
            "三菱総合研究所 有価証券報告書（第57期・2026年9月期）",
            "ベイカレント 有価証券報告書（第12期・2026年2月期）",
            "日本総合研究所・大和総研 公式サイトの会社概要",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">シンクタンクとコンサルティングの定義</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">シンクタンク</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            シンクタンクについて、法令や統計基準で定められた定義はありません。日本で長くシンクタンクの調査を行ってきたNIRA総合研究開発機構（1974年に総合研究開発機構として設立、2011年に公益財団法人へ移行）は、「シンクタンク情報」調査の対象を「国内の政策研究機関」とし、調査対象とする研究成果を「政策科学、社会・人文諸科学などの分野における政策研究」としています。同機構の沿革には、1960年代に経済社会問題の複雑化などを背景として「官民各界でシンクタンク設立への機運が高まった」と記されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、この調査の範囲にならい、シンクタンクを「政策や社会・経済に関する調査研究を行い、その成果を報告書や提言として示す機関」として扱います。組織の形は、株式会社のほか、財団法人・社団法人・大学の研究所などさまざまです。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">コンサルティング（経営コンサルタント業）</h3>
          <p className="text-slate-600 leading-relaxed">
            日本標準産業分類は、細分類7281「経営コンサルタント業」を「マネジメントに関する診断、指導、教育訓練、調査研究などを行う事業所」と定義し、例として経営管理事務所、経営管理診断事務所などを挙げています。定義の中に「調査研究」が含まれているとおり、コンサルティングでも調査は行いますが、その対象は顧客企業のマネジメントであり、成果は顧客の課題解決に向けた助言や実行支援として納められます。
          </p>
        </section>

        <section id="jsic" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本標準産業分類での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで総務省「日本標準産業分類（令和5年7月告示）の解説」（PDF）の全文を検索したところ、「シンクタンク」という語は0件でした。シンクタンクやコンサルティング会社が行う活動は、内容に応じて次の分類に分かれます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>分類番号・名称</th>
                  <th className={th}>解説での説明（要旨）</th>
                  <th className={th}>関係する活動</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>7121 人文・社会科学研究所（中分類71 学術・開発研究機関）</td>
                  <td className={td}>文化、芸術などの人文科学又は政治、経済などの社会科学に関する研究を行う事業所。例示は国立社会保障・人口問題研究所、国土交通政策研究所など</td>
                  <td className={td}>政策・経済に関する研究</td>
                </tr>
                <tr>
                  <td className={td}>7281 経営コンサルタント業（中分類72 専門サービス業）</td>
                  <td className={td}>マネジメントに関する診断、指導、教育訓練、調査研究などを行う事業所</td>
                  <td className={td}>経営・業務改革のコンサルティング</td>
                </tr>
                <tr>
                  <td className={td}>3923 市場調査・世論調査・社会調査業（中分類39 情報サービス業）</td>
                  <td className={td}>市場・世論・社会に関する情報の調査・分析を行う事業所</td>
                  <td className={td}>アンケート調査・市場調査の受託</td>
                </tr>
                <tr>
                  <td className={td}>3911 受託開発ソフトウェア業（中分類39 情報サービス業）</td>
                  <td className={td}>顧客の委託により、電子計算機のプログラムの作成及びその作成に関して、調査、分析、助言など並びにこれらを一括して行う事業所。例示に「システム開発コンサルタント業」「システムインテグレーションサービス業」を含む</td>
                  <td className={td}>システム開発、システム開発に関するコンサルティング</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            総務省「日本標準産業分類（令和5年7月告示）の解説」の各分類項目の説明をもとに当サイトで整理しました（2026年12月12日確認）。「シンクタンク」の検索件数は、同PDFをテキストに変換して当サイトが検索した結果です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            システム開発に関するコンサルティングは、経営コンサルタント業（7281）ではなく受託開発ソフトウェア業（3911）の例示に含まれています。同じ解説の一般原則は、一つの事業所で複数の分類項目に当たる経済活動が行われている場合は、「主要な経済活動によって決定する」としています。調査研究・コンサルティング・システム開発を一つの会社で行う民間シンクタンクは、事業所ごとの主な活動によって分類が分かれることになります。統計上の業種名だけでは、シンクタンクかコンサルティング会社かを区別できない点に注意が必要です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">発注者・成果物・収益源の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            機能としてのシンクタンクとコンサルティングを、発注者・成果物・収益源の3点で比べると次のとおりです。右端の列に、各項目の根拠とした資料を記載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>シンクタンク（調査研究・政策提言）</th>
                  <th className={th}>コンサルティング（企業の課題解決支援）</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.tt}</td>
                    <td className={td}>{r.cs}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月12日）。機能の違いを目安として整理したもので、個々の会社の業務範囲や契約の内容は会社・案件ごとに異なります。
          </p>
        </section>

        <section id="nira" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">NIRAの調査に見るシンクタンクの姿</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NIRAの「シンクタンク情報2014」の調査結果の概要（2014年3月公表）では、約300の政策研究機関に調査を依頼し、214機関から回答を得ています。このうち2012年度に終了した研究成果を提出した181機関の集計は次のとおりです。対象年度が古い資料のため、現在の状況とは異なる可能性がある点にご留意ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>組織形態：営利法人82機関、財団法人65機関（一般32・公益33）、社団法人16機関、その他（NPO法人・学校法人など）18機関</li>
            <li>事業内容：「研究事業が主」88機関、「研究事業とその他事業が半々」58機関、「研究事業が従」19機関、「研究事業のみ」15機関</li>
            <li>研究の形態：研究成果2,726件のうち、受託研究1,610件（59％）、自主研究1,067件（39％）、助成研究49件（2％）</li>
            <li>自主研究の割合：営利法人が実施した研究では23％、非営利法人では57％</li>
            <li>成果の公開：自主研究は無償の報告書等での公開が61％、有償の報告書等での公開が31％。受託研究は「非公開・不明」が42％で最多</li>
            <li>調査対象機関数：2000年度の332機関から2013年度の181機関へ減少（表1-1の推移）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            営利法人のシンクタンクでは研究の多くが受託研究であり、委託者（中央省庁・地方公共団体・企業など）から費用を受け取って調査を行う形が中心であることがわかります。一方、企業の経営課題を扱うコンサルティングでは、成果は顧客企業の内部で使われるのが通常です。受託研究の成果の4割強が「非公開・不明」である点は、委託者のための仕事という点でコンサルティングに近い面もあることがうかがえます。
          </p>
        </section>

        <section id="segment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">民間シンクタンクのセグメント別売上構成比（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社名に「総合研究所」を含む上場企業2社と、コンサルティング専業の上場企業1社について、最新の有価証券報告書のセグメント情報から外部顧客への売上を抜き出し、構成比を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>会社</th>
                  <th className={th}>決算期</th>
                  <th className={th}>セグメント</th>
                  <th className={th}>外部顧客への売上（百万円）</th>
                  <th className={th}>構成比</th>
                </tr>
              </thead>
              <tbody>
                {segmentRows.map((r) => (
                  <tr key={r.company + r.segment}>
                    <td className={td}>{r.company}</td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.segment}</td>
                    <td className={td}>{r.sales}</td>
                    <td className={td}>{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月12日）。構成比＝各セグメントの外部顧客への売上÷連結の売上（野村総合研究所は売上収益、三菱総合研究所は売上高、ベイカレントは売上収益）で、小数第2位を四捨五入しています。野村総合研究所は国際会計基準（IFRS）、三菱総合研究所は日本基準で、会計基準と決算期が異なるため、金額の大小ではなく構成比の比較としてご覧ください。野村総合研究所は2026年12月4日に同期の訂正報告書を提出していますが、訂正箇所は監査報酬の記載で、セグメント情報は訂正されていません。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">野村総合研究所：政策提言はコンサルティングセグメントに含まれる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            野村総合研究所の有価証券報告書は、コンサルティングセグメントの内容を「政策提言や戦略コンサルティング、業務改革をサポートする業務コンサルティング、ＩＴマネジメント全般にわたるシステムコンサルティング」としています。シンクタンク機能にあたる政策提言は、コンサルティングと同じセグメントで扱われ、売上収益に占める割合は7.8％です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同社は、サービスの種類別の売上も開示しています。こちらでは、IT系セグメントで行うシステムコンサルティングも「コンサルティングサービス」に含まれるため、構成比は21.7％になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>サービスの種類</th>
                  <th className={th}>外部顧客への売上収益（百万円）</th>
                  <th className={th}>構成比（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {nriServiceRows.map((r) => (
                  <tr key={r.service}>
                    <td className={td}>{r.service}</td>
                    <td className={td}>{r.sales}</td>
                    <td className={td}>{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            野村総合研究所 有価証券報告書（第61期）連結財務諸表注記「6. セグメント情報 (3) サービスごとの情報」の当連結会計年度（2025年4月1日〜2026年3月31日）の値。構成比は合計814,708百万円に対する割合を当サイトで計算しました。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">三菱総合研究所：官公庁向けが連結売上高の33.0％</h3>
          <p className="text-slate-600 leading-relaxed">
            三菱総合研究所の有価証券報告書は、事業を「政策や一般事業に関する調査研究及びコンサルティングを実施する『シンクタンク・コンサルティングサービス』」と「ソフトウェア開発・運用・保守、情報処理・アウトソーシングサービスを実施する『ITサービス』」の2つのセグメントに分けています。事業等のリスクの項では、当連結会計年度の官公庁向け売上高が連結売上高の33.0％を占めると記載しています。また、主要な取引先である官公庁の会計年度の関係で、第3四半期に受注して翌第2四半期に納期を迎えるプロジェクトが多く、第2四半期の営業利益が最も大きくなる傾向があると説明しています。発注者が官公庁であることが、事業の季節性にも表れています。
          </p>
        </section>

        <section id="employees" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">従業員数と平均年間給与（有価証券報告書）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>会社（基準日）</th>
                  <th className={th}>連結従業員数</th>
                  <th className={th}>シンクタンク・コンサル系セグメント</th>
                  <th className={th}>IT系セグメント</th>
                  <th className={th}>提出会社の従業員数</th>
                  <th className={th}>提出会社の平均年間給与</th>
                </tr>
              </thead>
              <tbody>
                {employeeRows.map((r) => (
                  <tr key={r.company}>
                    <td className={td}>{r.company}（{r.asof}）</td>
                    <td className={td}>{r.consolidated}</td>
                    <td className={td}>{r.ttSegment}</td>
                    <td className={td}>{r.itSegment}</td>
                    <td className={td}>{r.parent}</td>
                    <td className={td}>{r.salary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            各社の有価証券報告書「従業員の状況」より（2026年12月12日確認）。従業員数は就業人員数で、臨時雇用者は含みません。括弧内の割合は連結従業員数に対する割合を当サイトで計算しました。野村総合研究所の連結従業員数には全社（共通）1,086人を含みます。平均年間給与は賞与及び基準外給与（賃金）を含み、有価証券報告書の記載額（野村総合研究所13,326千円、三菱総合研究所12,169,711円）を当サイトで万円単位に換算し、小数第2位を四捨五入しています。両社の平均年間給与は提出会社（本体）の従業員の値で、グループ会社の従業員は含みません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            野村総合研究所では、連結従業員の83.2％がIT系の3セグメントに所属し、コンサルティングセグメントは10.4％です。三菱総合研究所では、連結従業員の66.8％がITサービスセグメントに所属していますが、提出会社（三菱総合研究所本体）の従業員1,264人は全員がシンクタンク・コンサルティングサービスセグメントに所属しています。ITサービスは連結子会社の三菱総研DCSが中核と記載されており、同じグループでも、システム開発の仕事は主に子会社で行われていることがわかります。コンサルティング会社各社の平均年収の比較は<Link href="/salary/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントの年収</Link>でご紹介しています。
          </p>
        </section>

        <section id="groups" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">金融グループ系シンクタンクの事業内容</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            金融グループの子会社であるシンクタンクは有価証券報告書を提出していないため、各社の公式サイトの会社概要で確認しました。いずれもシステム関連の事業を担っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>会社</th>
                  <th className={th}>設立・株主</th>
                  <th className={th}>従業員数</th>
                  <th className={th}>公式サイトでの事業の説明</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>日本総合研究所</td>
                  <td className={td}>1969年2月20日創立。株主は三井住友フィナンシャルグループ。資本金101億円</td>
                  <td className={td}>6,324名（2026年4月末現在）</td>
                  <td className={td}>事業活動は「シンクタンク、コンサルティング、ITソリューションの3つの機能」で行われるとしています。ITソリューションでは三井住友フィナンシャルグループ各社の基幹業務システムを開発・運用していると説明しています</td>
                </tr>
                <tr>
                  <td className={td}>大和総研</td>
                  <td className={td}>1989年8月1日設立。大和証券グループ本社が100％保有。資本金3,898百万円</td>
                  <td className={td}>会社概要に記載なし</td>
                  <td className={td}>事業内容として、システムコンサルティング、システムインテグレーション、データセンターサービス、アウトソーシングサービス、AI・データサイエンス、経済・社会に関する調査研究・提言およびコンサルティングを挙げています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            各社公式サイトの会社概要・事業内容のページより（2026年12月12日確認）。みずほリサーチ＆テクノロジーズの会社概要は、確認日に当サイトからアクセスできなかったため掲載していません。
          </p>
        </section>

        <section id="engineer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニアの転職先としての位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの数値から、ITエンジニアが「シンクタンク」に転職する場合の位置づけは次のように整理できます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>当サイトが確認した上場2社では、売上と連結従業員の過半がIT関連の事業にあり、エンジニアの主な受け皿はシステム開発・運用・IT基盤の部門です</li>
            <li>三菱総合研究所のように、IT事業を主に子会社が担う会社では、応募先が本体か子会社かで仕事の内容が異なります</li>
            <li>調査研究・政策提言の部門は、経済・政策・科学技術などの分野の専門性が求められる研究員の職場であり、システム開発の経験だけで応募する部門とは性格が異なると考えられます</li>
            <li>システムコンサルティングは、野村総合研究所ではコンサルティングセグメントとIT系セグメントの両方で提供されており、エンジニアがコンサルティング寄りの仕事に移る入口になり得ます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            求人票では、社名だけでなく、所属する事業部門・セグメント、雇用主が本体かグループ会社かを確認することをおすすめします。エンジニアからコンサルタント職に移る場合の準備は<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからコンサルタントへの転職</Link>で、野村総合研究所の選考情報は<Link href="/company/nri/" className="text-blue-600 hover:underline">野村総合研究所（NRI）エンジニア転職ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>ITコンサルタントの人材像と役割：<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link></li>
            <li>監査法人系コンサルティング会社：<Link href="/knowledge/consulting-big4/" className="text-blue-600 hover:underline">コンサルのBIG4</Link></li>
            <li>有価証券報告書の平均年収：<Link href="/salary/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントの年収</Link></li>
            <li>職種転換の進め方：<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからコンサルタントへの転職</Link></li>
            <li>企業別の情報：<Link href="/company/nri/" className="text-blue-600 hover:underline">野村総合研究所（NRI）エンジニア転職ガイド</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月12日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省「日本標準産業分類（令和5年7月告示）」：<a href="https://www.soumu.go.jp/toukei_toukatsu/index/seido/sangyo/R05index.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/toukei_toukatsu/index/seido/sangyo/R05index.htm</a></li>
            <li>総務省「日本標準産業分類（令和5年7月告示）の解説」（PDF）：<a href="https://www.soumu.go.jp/main_content/000941216.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000941216.pdf</a></li>
            <li>公益財団法人NIRA総合研究開発機構「財団概要」：<a href="https://www.nira.or.jp/about/overview/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nira.or.jp/about/overview/</a></li>
            <li>総合研究開発機構「『シンクタンク情報2014』の調査結果の概要」（2014年3月、PDF）：<a href="https://www.nira.or.jp/pdf/tt2014_gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nira.or.jp/pdf/tt2014_gaiyo.pdf</a></li>
            <li>株式会社野村総合研究所 有価証券報告書（第61期、2026年6月15日提出、PDF）：<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBM8.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBM8.pdf</a></li>
            <li>株式会社野村総合研究所 有価証券報告書の訂正報告書（第61期、2026年12月4日提出、PDF）：<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZM3M.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZM3M.pdf</a></li>
            <li>株式会社三菱総合研究所 有価証券報告書（第57期、2026年12月11日提出、PDF）：<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZNAP.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZNAP.pdf</a></li>
            <li>株式会社ベイカレント 有価証券報告書（第12期、2026年5月26日提出、PDF）：<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Y69G.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Y69G.pdf</a></li>
            <li>株式会社日本総合研究所「会社概要」：<a href="https://www.jri.co.jp/company/profile/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jri.co.jp/company/profile/</a></li>
            <li>株式会社日本総合研究所「事業内容」：<a href="https://www.jri.co.jp/company/business/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jri.co.jp/company/business/</a></li>
            <li>株式会社日本総合研究所「ITソリューション」：<a href="https://www.jri.co.jp/company/business/system/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jri.co.jp/company/business/system/</a></li>
            <li>株式会社大和総研「会社概要・役員一覧」：<a href="https://www.dir.co.jp/corporate/souken/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.dir.co.jp/corporate/souken/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ITコンサルタントとは｜IPAの人材像・役割と職種別の賃金", href: "/knowledge/it-consultant/" },
              { name: "コンサルのBIG4｜国内コンサル法人の人員・設立・拠点を比較", href: "/knowledge/consulting-big4/" },
              { name: "ITコンサルタントの年収｜上場6社の有価証券報告書の実額", href: "/salary/it-consultant/" },
              { name: "エンジニアからコンサルタントへの転職", href: "/career/engineer-to-consultant/" },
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
