import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "金融系SEの年収｜金融業・情報通信業の賃金とIT職種の統計を比較【2026年】";
const DESCRIPTION =
  "金融系SEの年収を公的統計で確かめました。令和7年賃金構造基本統計調査から、ソフトウェア作成者（年収目安537.7万円）などIT職種の賃金と、銀行業・保険業・情報サービス業の賃金を当サイトで集計しました。職種と産業を掛け合わせた表が公表されていない点もご説明します。";
const URL = "/knowledge/finance-se-salary/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「金融系SE」と公的統計の区分の関係" },
  { id: "it-occupations", label: "IT職種の賃金（産業計・当サイト集計）" },
  { id: "industry-cross", label: "金融業と情報通信業の専門的・技術的職業従事者（当サイト集計）" },
  { id: "industry-mid", label: "銀行業・保険業・情報サービス業の賃金（全職種・当サイト集計）" },
  { id: "nri", label: "参考：金融IT事業が売上の約半分を占める上場企業の有価証券報告書" },
  { id: "fsa", label: "金融機関のIT人材について金融庁が示している論点" },
  { id: "caution", label: "数値をお読みいただく際の注意点" },
  { id: "related", label: "金融×ITの転職に関する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "金融系SEの平均年収はいくらですか？",
    a: "「金融系SE」だけを集計した公的統計はありません。当サイトで確認した範囲では、厚生労働省「令和7年賃金構造基本統計調査」の公表表に、IT職種（ソフトウェア作成者など）と産業（金融業，保険業）を掛け合わせた表は含まれていませんでした。参考となる値として、産業をまたいだIT職種の年収目安は、システムコンサルタント・設計者が846.7万円、ソフトウェア作成者が537.7万円です（所定内給与額×12＋年間賞与その他特別給与額、当サイト算出）。勤務先の業種や規模、担当する工程によって大きく異なるため、目安としてご覧ください。",
  },
  {
    q: "金融業のIT人材は情報通信業より年収が高いのですか？",
    a: "職業の大分類「専門的・技術的職業従事者」で比べると、金融業，保険業の年収目安は977.5万円、情報通信業は579.8万円でした（当サイト算出）。ただし、この区分にはIT技術者のほか、経営・金融・保険の専門職なども含まれ、金融業ではそうした専門職の比率が高い可能性があります。IT技術者だけの差を示す値ではないため、「金融業のSEは情報通信業のSEより約400万円高い」とは言えません。",
  },
  {
    q: "銀行で働く人と情報サービス業で働く人の年収はどのくらい違いますか？",
    a: "全職種の平均で、銀行業の年収目安は654.9万円、情報サービス業は631.5万円でした。35〜39歳では銀行業728.6万円・情報サービス業634.4万円、40〜44歳では銀行業774.5万円・情報サービス業724.4万円です（いずれも当サイト算出）。銀行業の値には窓口・営業・事務などの職種が含まれ、平均勤続年数も銀行業15.4年・情報サービス業12.3年と異なります。",
  },
  {
    q: "金融機関のIT子会社は、統計上どの産業に入りますか？",
    a: "日本標準産業分類では、事業所が主に行っている経済活動によって産業を決めます。このため、金融機関のグループ会社であっても、主な事業がシステムの開発・運用であれば、情報サービス業に分類されると考えられます（当サイトの整理）。銀行業や保険業の賃金の値は、金融機関そのものに雇用されている人の値であり、IT子会社や金融系の案件を受託するSIerの社員は主に情報通信業の側に含まれる点にご注意ください。",
  },
  {
    q: "金融系SIerの年収は有価証券報告書で確認できますか？",
    a: "上場企業であれば、有価証券報告書の「従業員の状況」で提出会社の平均年間給与を確認できます。例えば野村総合研究所の2026年3月期の有価証券報告書では、提出会社の平均年間給与は13,326千円（平均年齢39.7歳）で、金融ITソリューションセグメントの外部顧客への売上収益は連結売上収益の約49.1％でした（当サイト算出）。ただし、平均年間給与は全社員の平均で、金融部門のエンジニアだけの値ではありません。企業ごとに職種構成や平均年齢が異なるため、1社の値を「金融系SIerの相場」として扱うことは控えています。",
  },
  {
    q: "30代・40代で金融系SEに転職すると年収は上がりますか？",
    a: "公的統計から、転職後の年収の変化を直接読み取ることはできません。金融庁は、金融業務とITスキルを兼ね備えた人材の獲得競争が激化し、中途採用で充足できなくなっているという認識を示しています。一方で、提示される年収は応募先の業種（金融機関・IT子会社・SIer・フィンテック企業）、等級、担当工程によって異なります。応募先ごとに求人票とオファー面談で条件をご確認ください。",
  },
];

const itRows = [
  { name: "システムコンサルタント・設計者", age: "38.3歳", tenure: "11.9年", base: "506.8", bonus: "2,385.2", annual: "846.7万円", ref: "889.0万円", workers: "約17.4万人" },
  { name: "ソフトウェア作成者", age: "37.1歳", tenure: "9.9年", base: "356.8", bonus: "1,095.1", annual: "537.7万円", ref: "578.5万円", workers: "約81.8万人" },
  { name: "その他の情報処理・通信技術者", age: "42.2歳", tenure: "12.1年", base: "379.1", bonus: "1,108.0", annual: "565.7万円", ref: "609.8万円", workers: "約21.5万人" },
];

const itLargeRows = [
  { name: "システムコンサルタント・設計者", age: "38.8歳", tenure: "13.1年", base: "548.0", bonus: "3,034.0", annual: "961.0万円", workers: "約9.7万人" },
  { name: "ソフトウェア作成者", age: "37.6歳", tenure: "10.6年", base: "370.4", bonus: "1,385.9", annual: "583.1万円", workers: "約32.2万人" },
  { name: "その他の情報処理・通信技術者", age: "41.9歳", tenure: "12.8年", base: "369.5", bonus: "1,420.3", annual: "585.4万円", workers: "約7.6万人" },
];

const crossRows = [
  { ind: "産業計", age: "41.8歳", tenure: "11.4年", base: "379.8", bonus: "1,178.3", annual: "573.6万円", large: "669.3万円", workers: "約689.4万人" },
  { ind: "G 情報通信業", age: "37.9歳", tenure: "10.8年", base: "377.5", bonus: "1,267.8", annual: "579.8万円", large: "682.0万円", workers: "約110.5万人" },
  { ind: "J 金融業，保険業", age: "43.4歳", tenure: "10.1年", base: "628.5", bonus: "2,233.2", annual: "977.5万円", large: "851.6万円", workers: "約2.2万人" },
];

const midRows = [
  { ind: "G39 情報サービス業", age: "39.7歳", tenure: "12.3年", base: "400.6", bonus: "1,507.8", annual: "631.5万円", workers: "約121.3万人" },
  { ind: "G40 インターネット附随サービス業", age: "37.7歳", tenure: "5.8年", base: "484.9", bonus: "998.6", annual: "681.7万円", workers: "約13.0万人" },
  { ind: "J62 銀行業", age: "41.4歳", tenure: "15.4年", base: "406.0", bonus: "1,676.9", annual: "654.9万円", workers: "約20.7万人" },
  { ind: "J63 協同組織金融業", age: "40.7歳", tenure: "16.7年", base: "356.9", bonus: "1,442.7", annual: "572.6万円", workers: "約11.1万人" },
  { ind: "J64 貸金業，クレジットカード業等非預金信用機関", age: "43.1歳", tenure: "14.9年", base: "427.6", bonus: "1,726.2", annual: "685.7万円", workers: "約6.6万人" },
  { ind: "J65 金融商品取引業，商品先物取引業", age: "43.3歳", tenure: "13.4年", base: "644.6", bonus: "3,440.0", annual: "1,117.5万円", workers: "約7.5万人" },
  { ind: "J67 保険業", age: "46.0歳", tenure: "14.1年", base: "437.4", bonus: "1,502.9", annual: "675.2万円", workers: "約57.6万人" },
];

const ageRows = [
  { ind: "G39 情報サービス業", a35: "634.4万円", a40: "724.4万円" },
  { ind: "G40 インターネット附随サービス業", a35: "704.0万円", a40: "840.8万円" },
  { ind: "J62 銀行業", a35: "728.6万円", a40: "774.5万円" },
  { ind: "J65 金融商品取引業，商品先物取引業", a35: "1,310.0万円", a40: "1,467.6万円" },
  { ind: "J67 保険業", a35: "673.9万円", a40: "780.6万円" },
];

const definitionRows = [
  { type: "金融機関のシステム部門", stat: "J 金融業，保険業（銀行業・保険業など）", note: "IT職種だけの賃金は公表されていない" },
  { type: "金融機関のIT子会社", stat: "主にG39 情報サービス業と考えられる", note: "産業分類は事業所の主な経済活動で決まる" },
  { type: "金融系の案件を受託するSIer", stat: "主にG39 情報サービス業", note: "金融以外の案件を担当する社員と区別されない" },
  { type: "フィンテック企業", stat: "事業内容により情報通信業・金融業などに分かれる", note: "統計上はフィンテック企業という区分はない" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function FinanceSeSalaryPage() {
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
          { name: "金融系SEの年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          金融系SEの年収｜金融業・情報通信業の賃金とIT職種の統計を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】金融系SEの年収はどのくらいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>「金融系SE」の年収を直接示す公的統計はありません。令和7年賃金構造基本統計調査の公表表には、IT職種と金融業を掛け合わせた表が含まれていないためです。当サイトでは、IT職種の賃金と、金融業・情報通信業の賃金を別々に集計し、目安として並べました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・IT職種（全産業）の年収目安：システムコンサルタント・設計者846.7万円、ソフトウェア作成者537.7万円、その他の情報処理・通信技術者565.7万円です（所定内給与額×12＋年間賞与その他特別給与額、当サイト算出）</li>
              <li>・職業の大分類「専門的・技術的職業従事者」では、金融業，保険業977.5万円、情報通信業579.8万円でした。ただし、金融業の値には金融・保険の専門職なども含まれ、IT技術者だけの値ではありません</li>
              <li>・全職種の平均では、銀行業654.9万円、保険業675.2万円、情報サービス業631.5万円です。40〜44歳では銀行業774.5万円、情報サービス業724.4万円でした（当サイト算出）</li>
              <li>・参考として、金融ITソリューションが連結売上収益の約49.1％を占める野村総合研究所の提出会社の平均年間給与は13,326千円（2026年3月期 有価証券報告書、全社員平均）です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          金融系SEの年収として紹介される数字の多くは、求人の提示額や個別企業の平均年収です。本記事では、厚生労働省「令和7年賃金構造基本統計調査」の統計表をe-Statから取得し、IT職種の賃金、金融業と情報通信業の専門的・技術的職業従事者の賃金、銀行業・保険業・情報サービス業の賃金を当サイトで集計しました。あわせて、上場企業の有価証券報告書の値と、金融庁が金融機関のIT人材について示している論点をご紹介します。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表・第20表、産業中分類 第1表（e-Stat、2026年3月24日公開）", "厚生労働省「業種別主な職種早見表」", "株式会社野村総合研究所 有価証券報告書（第61期、2026年6月15日提出、EDINET）", "金融庁「金融機関のITガバナンスに関する対話のための論点・プラクティスの整理」第2版（2023年6月）"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">「金融系SE」と公的統計の区分の関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「金融系SE」は、銀行・証券・保険などの金融機関のシステムに携わるエンジニアを指す通称で、統計上の定義はありません。賃金構造基本統計調査は、労働者を「職種」と、勤務先の事業所の「産業」の2つの軸で区分しています。働き方ごとに、どの区分に当たるかを当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>働き方</th>
                  <th className={th}>主に当たる産業の区分</th>
                  <th className={th}>読むときの注意</th>
                </tr>
              </thead>
              <tbody>
                {definitionRows.map((r) => (
                  <tr key={r.type}>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.stat}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">整理は当サイトによるものです。産業の区分は日本標準産業分類にもとづき、事業所が主に行っている経済活動で決まります。個別の企業がどの産業に分類されているかは、統計からは確認できません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            職種については、厚生労働省の「業種別主な職種早見表」で、プログラマーや社内システムエンジニアは「ソフトウェア作成者」、システムアナリスト・システムコンサルタント・情報処理プロジェクトマネージャーは「システムコンサルタント・設計者」、サーバー管理者や情報セキュリティ技術者は「その他の情報処理・通信技術者」に当てはめるよう示されています。SEと呼ばれる仕事は、担当する工程によってこの3つのいずれかに入ります。SEの仕事内容と職業分類の関係は、<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link>でご説明しています。
          </p>
        </section>

        <section id="it-occupations" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT職種の賃金（産業計・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査の職種（小分類）別の表は、産業計の値だけが公表されています。金融業で働く人と情報通信業で働く人を合わせた、IT職種全体の値です。年収目安は「所定内給与額×12＋年間賞与その他特別給与額」で当サイトが算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>勤続年数</th>
                  <th className={`${th} text-right`}>所定内給与額（千円）</th>
                  <th className={`${th} text-right`}>年間賞与等（千円）</th>
                  <th className={`${th} text-right`}>年収目安（当サイト算出）</th>
                  <th className={`${th} text-right`}>参考：残業代等を含む年収目安</th>
                  <th className={`${th} text-right`}>労働者数</th>
                </tr>
              </thead>
              <tbody>
                {itRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} text-right`}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.tenure}</td>
                    <td className={`${td} text-right`}>{r.base}</td>
                    <td className={`${td} text-right`}>{r.bonus}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                    <td className={`${td} text-right`}>{r.ref}</td>
                    <td className={`${td} text-right`}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表「職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」男女計・企業規模計（10人以上）。「参考」の列は、所定内給与額に超過労働給与額（残業代など）を加えた「きまって支給する現金給与額」×12＋年間賞与その他特別給与額で算出しています。労働者数は表の値（十人単位）から換算した推計値です。年収の算出は当サイトによるもので、千円の位で四捨五入しています（2026年11月29日、当サイト実施）。</p>

          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            大手の金融機関やSIerを想定する方のために、企業規模1,000人以上の値も抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種（企業規模1,000人以上）</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>勤続年数</th>
                  <th className={`${th} text-right`}>所定内給与額（千円）</th>
                  <th className={`${th} text-right`}>年間賞与等（千円）</th>
                  <th className={`${th} text-right`}>年収目安（当サイト算出）</th>
                  <th className={`${th} text-right`}>労働者数</th>
                </tr>
              </thead>
              <tbody>
                {itLargeRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} text-right`}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.tenure}</td>
                    <td className={`${td} text-right`}>{r.base}</td>
                    <td className={`${td} text-right`}>{r.bonus}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                    <td className={`${td} text-right`}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上（第1表の企業規模1,000人以上の列）。年収目安は所定内給与額×12＋年間賞与その他特別給与額で当サイトが算出しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            システムコンサルタント・設計者とソフトウェア作成者では、年収目安に約309万円の差があります。内訳は、所定内給与額の差（年換算で約180万円）と年間賞与等の差（約129万円）です（当サイト算出）。企業規模1,000人以上では、システムコンサルタント・設計者の年収目安は961.0万円になります。金融系のシステム開発でも、要件定義や設計などの上流工程を担うか、プログラミングを主に担うかによって、当てはまる職種と賃金の水準が異なります。工程と賃金の関係は<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link>や<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>でもご説明しています。
          </p>
        </section>

        <section id="industry-cross" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">金融業と情報通信業の専門的・技術的職業従事者（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職種と産業を掛け合わせた表は、職業の大分類でのみ公表されています（第20表）。IT技術者が含まれる大分類「専門的・技術的職業従事者」について、産業計・情報通信業・金融業，保険業の値を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>産業（専門的・技術的職業従事者）</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>勤続年数</th>
                  <th className={`${th} text-right`}>所定内給与額（千円）</th>
                  <th className={`${th} text-right`}>年間賞与等（千円）</th>
                  <th className={`${th} text-right`}>年収目安（当サイト算出）</th>
                  <th className={`${th} text-right`}>同 1,000人以上</th>
                  <th className={`${th} text-right`}>労働者数</th>
                </tr>
              </thead>
              <tbody>
                {crossRows.map((r) => (
                  <tr key={r.ind}>
                    <td className={td}>{r.ind}</td>
                    <td className={`${td} text-right`}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.tenure}</td>
                    <td className={`${td} text-right`}>{r.base}</td>
                    <td className={`${td} text-right`}>{r.bonus}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                    <td className={`${td} text-right`}>{r.large}</td>
                    <td className={`${td} text-right`}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第20表「職種（大分類）、産業、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額」男女計。年齢から労働者数までは企業規模計（10人以上）の値です。年収目安は所定内給与額×12＋年間賞与その他特別給与額で当サイトが算出しました（2026年11月29日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            金融業，保険業の専門的・技術的職業従事者の年収目安は977.5万円で、情報通信業（579.8万円）を約398万円上回りました。ただし、この差をそのまま「金融業のSEと情報通信業のSEの差」と読むことはできません。理由は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>専門的・技術的職業従事者には、IT技術者のほか、研究者や「その他の経営・金融・保険専門職業従事者」なども含まれます。後者は産業計で所定内給与額714.3千円・年間賞与2,435.2千円と高く、金融業ではこうした専門職の比率が高い可能性があります（第1表から当サイト確認）</li>
            <li>金融業，保険業の推計労働者数は約2.2万人で、情報通信業（約110.5万人）の約50分の1です。情報通信業の値はIT技術者が中心と考えられますが、金融業の値の内訳は公表されていません</li>
            <li>金融業，保険業では、企業規模1,000人以上の年収目安（851.6万円）が企業規模計（977.5万円）を下回っています。規模の小さい企業に賃金の高い専門職が多いなど、職種の構成の違いが影響していると考えられます（当サイトの見方）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            一方で、情報通信業の専門的・技術的職業従事者は平均年齢37.9歳・年収目安579.8万円と、産業計（41.8歳・573.6万円）より若く、年収目安は同程度でした。なお、女性の割合は情報通信業で約24.4％、金融業，保険業で約28.7％です（第20表の男・女の労働者数から当サイト算出）。
          </p>
        </section>

        <section id="industry-mid" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">銀行業・保険業・情報サービス業の賃金（全職種・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            金融機関に直接雇用される場合と、IT企業に勤める場合の処遇の違いを見るため、産業中分類の第1表から全職種の平均を抜き出しました。窓口・営業・事務などの職種も含む値で、IT職だけの値ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>産業（中分類・全職種）</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>勤続年数</th>
                  <th className={`${th} text-right`}>所定内給与額（千円）</th>
                  <th className={`${th} text-right`}>年間賞与等（千円）</th>
                  <th className={`${th} text-right`}>年収目安（当サイト算出）</th>
                  <th className={`${th} text-right`}>労働者数</th>
                </tr>
              </thead>
              <tbody>
                {midRows.map((r) => (
                  <tr key={r.ind}>
                    <td className={td}>{r.ind}</td>
                    <td className={`${td} text-right`}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.tenure}</td>
                    <td className={`${td} text-right`}>{r.base}</td>
                    <td className={`${td} text-right`}>{r.bonus}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                    <td className={`${td} text-right`}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業中分類 第1表「学歴、年齢階級別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額」G 情報通信業（G37～G41）・J 金融業，保険業（J62～J67）、民営事業所、男女計・学歴計、企業規模計（10人以上）。J67 保険業は保険媒介代理業・保険サービス業を含みます。年収目安は当サイト算出です。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">30代後半・40代前半の年収目安</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>産業（中分類・全職種）</th>
                  <th className={`${th} text-right`}>35〜39歳</th>
                  <th className={`${th} text-right`}>40〜44歳</th>
                </tr>
              </thead>
              <tbody>
                {ageRows.map((r) => (
                  <tr key={r.ind}>
                    <td className={td}>{r.ind}</td>
                    <td className={`${td} text-right`}>{r.a35}</td>
                    <td className={`${td} text-right`}>{r.a40}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上（各産業の男女計・学歴計の年齢階級別の行）。年収目安は所定内給与額×12＋年間賞与その他特別給与額で当サイトが算出しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            全職種の平均では、銀行業（654.9万円）と情報サービス業（631.5万円）の差は約23万円でした。年齢階級別に見ると、35〜39歳では銀行業が約94万円、40〜44歳では約50万円上回っています。銀行業は年間賞与等が大きく、平均勤続年数も15.4年と情報サービス業（12.3年）より長いことが特徴です。金融商品取引業（証券会社など）は全職種で1,117.5万円と高い一方、労働者数は約7.5万人と限られます。金融機関の正社員として働くか、IT企業の社員として金融の案件に携わるかで、賃金の決まり方そのものが異なる点にご留意ください。
          </p>
        </section>

        <section id="nri" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">参考：金融IT事業が売上の約半分を占める上場企業の有価証券報告書</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            個別企業の値として、金融業顧客向けの事業の比率を有価証券報告書で確認できる例をご紹介します。野村総合研究所の第61期（2026年3月期）有価証券報告書で確認した内容は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>金融ITソリューションセグメントは「主に証券業や保険業、銀行業等の金融業顧客向けに、システムコンサルティング、システム開発及び運用サービス、共同利用型システム等のＩＴソリューションやＢＰОサービスを提供」する事業と説明されています</li>
            <li>同セグメントの外部顧客への売上収益は399,792百万円で、連結売上収益814,708百万円の約49.1％でした（当サイト算出）</li>
            <li>提出会社の従業員数は7,982人で、うち金融ITソリューションは2,759人（約34.6％、当サイト算出）です</li>
            <li>提出会社の平均年間給与は13,326千円、平均年齢39.7歳、平均勤続年数13.7年です（賞与及び基準外給与を含む）</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：株式会社野村総合研究所 有価証券報告書（第61期、2026年6月15日提出）p.6（事業の内容）、p.31（販売実績）、p.77（従業員の状況）。</p>
          <p className="text-slate-600 leading-relaxed">
            この平均年間給与は、コンサルティングや管理部門を含む提出会社の全社員の平均で、金融部門のエンジニアの値ではありません。また、1社の値は、その企業の職種構成や等級制度を反映したものです。当サイトでは、特定の企業の値を「金融系SIerの年収相場」として扱うことは控えています。同社の採用の特徴は<Link href="/company/nri/" className="text-blue-600 hover:underline">野村総合研究所（NRI）エンジニア転職ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="fsa" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">金融機関のIT人材について金融庁が示している論点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            金融庁は、金融機関との対話に用いる考え方として「金融機関のITガバナンスに関する対話のための論点・プラクティスの整理」を2019年6月に公表し、2023年6月にDXの観点を加えた第2版に改訂しています。第2版では、IT人材について次の認識が示されています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>システム共同化などでシステム部門の体制が縮小した一方で、専門性が高まっており、スキルを継承して次世代を担うIT人材が不足していること</li>
            <li>DX推進の中核となるデジタル人材、特に金融業務とITスキルを兼ね備えた人材は獲得競争が激化しており、中途採用で充足できなくなっていること</li>
            <li>DX推進には、金融業務とIT・デジタルの知識を習得した専門人材が必要であり、スキル定義とキャリアパスの明確化、専門人材の報酬体系や教育研修など人事制度上の工夫が求められていること</li>
            <li>プロジェクト管理や開発・テスト工程を金融機関が主体的に行うなど、内製化の動きが広がっていること</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：金融庁「金融機関のITガバナンスに関する対話のための論点・プラクティスの整理」第2版（2023年6月）p.11〜12。</p>
          <p className="text-slate-600 leading-relaxed">
            また、金融機関のシステムの安全対策については、公益財団法人金融情報システムセンター（FISC）が「金融機関等コンピュータシステムの安全対策基準・解説書」を刊行しており、2026年11月29日時点の同センターの刊行物一覧には第14版が掲載されています。金融系のシステム開発では、こうした基準や監督当局の考え方を踏まえた設計・運用が求められるため、業務知識とあわせて評価の対象になると考えられます（当サイトの見方）。金融庁の論点は報酬の水準を示すものではなく、年収が上がることを保証するものではありません。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数値をお読みいただく際の注意点</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7">
            <li><strong>職種と「金融系SE」は一致しません</strong>：IT職種の表は産業計の値で、金融業以外で働く人も含みます。産業別の表は、職業の大分類または全職種の値です</li>
            <li><strong>年収目安は当サイトの算出値です</strong>：6月分の所定内給与額を12倍し、前年1年間の賞与等を加えた値です。残業代・通勤手当などは含まず、実際の年収とは異なります。当サイトの他の記事で「きまって支給する現金給与額」を使って算出している値（例：ソフトウェア作成者578.5万円）とは算出の基準が異なります</li>
            <li><strong>男女・年齢・規模が混在しています</strong>：表の値は男女計で、平均年齢や勤続年数、企業規模の構成が産業ごとに異なります</li>
            <li><strong>対象は一般労働者です</strong>：本記事の値は、常用労働者10人以上の企業の一般労働者（短時間労働者を除く）の値です</li>
            <li><strong>統計は2025年6月時点です</strong>：令和7年調査の賃金は2025年6月分、賞与は2024年1年間の値です。最新の求人の提示額とは時期が異なります</li>
          </ol>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">金融×ITの転職に関する詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、金融系SEの年収を公的統計で確かめることに絞ってご説明しました。目的に応じて、次の記事もご覧ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>金融機関のシステム開発経験を生かしてフィンテック企業へ移る方法：<Link href="/industry/finance/" className="text-blue-600 hover:underline">金融業界からフィンテック転職ガイド</Link></li>
            <li>フィンテックの意味・分野・金融庁の登録業者数：<Link href="/knowledge/fintech/" className="text-blue-600 hover:underline">フィンテックとは</Link></li>
            <li>フィンテック企業への転職の進め方：<Link href="/industry/fintech/" className="text-blue-600 hover:underline">フィンテック業界へのエンジニア転職ガイド</Link></li>
            <li>保険業界のシステム経験を生かす転職：<Link href="/industry/insurance/" className="text-blue-600 hover:underline">保険業界からインシュアテック転職ガイド</Link></li>
            <li>業界ごとの年収の比較：<Link href="/salary/industry-salary/" className="text-blue-600 hover:underline">業界別の年収</Link></li>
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
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表 職種（小分類）別（産業計）（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第20表 職種（大分類）、産業、性別（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421137</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業中分類 第1表 G 情報通信業（G37～G41）（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420849</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 産業中分類 第1表 J 金融業，保険業（J62～J67）（e-Stat、2026年3月24日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420852</li>
            <li>厚生労働省「業種別主な職種早見表」（令和8年賃金構造基本統計調査）：https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf</li>
            <li>株式会社野村総合研究所 有価証券報告書（第61期、2026年6月15日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBM8.pdf</li>
            <li>金融庁「金融機関のITガバナンスに関する対話のための論点・プラクティスの整理」改訂（案）に対するパブリック・コメントの結果等の公表について（2023年6月30日）：https://www.fsa.go.jp/news/r4/sonota/20230630/20230630.html</li>
            <li>金融庁「金融機関のITガバナンスに関する対話のための論点・プラクティスの整理」第2版：https://www.fsa.go.jp/news/r4/sonota/20230630/02.pdf</li>
            <li>公益財団法人金融情報システムセンター（FISC）刊行物一覧：https://www.fisc.or.jp/publication/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "金融業界からフィンテック転職ガイド", href: "/industry/finance/" },
              { name: "フィンテックとは", href: "/knowledge/fintech/" },
              { name: "SIerとは｜受託開発の規模と職種別の賃金", href: "/knowledge/sier/" },
              { name: "野村総合研究所（NRI）エンジニア転職ガイド", href: "/company/nri/" },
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
