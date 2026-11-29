import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SIerの分類｜メーカー系・ユーザー系・独立系を有報の親会社で整理【2026年】";
const DESCRIPTION =
  "SIerの「メーカー系・ユーザー系・独立系」は法令で定められた区分ではありません。当サイトでは有価証券報告書の親会社・大株主の記載を基準に、主要16社を分類しました。2023年以降に5社が上場廃止となり、電通総研は公開買付けの期間中です（2026年11月30日確認）。";
const URL = "/knowledge/sier-types/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "convention", label: "SIerの分類は業界の慣用的な呼び方です" },
  { id: "method", label: "当サイトの分類基準（親会社・主要株主）" },
  { id: "table", label: "主要16社の親会社・主要株主と分類（当サイト調べ）" },
  { id: "relation", label: "親会社との取引関係（有価証券報告書の記載）" },
  { id: "maker-subs", label: "メーカー本体とIT子会社の関係" },
  { id: "changes", label: "2023年以降の上場廃止・社名変更（当サイト集計）" },
  { id: "use", label: "転職先選びで分類を使うときの確認点" },
  { id: "related", label: "SIerへの転職に関する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "メーカー系・ユーザー系・独立系SIerの違いは何ですか？",
    a: "一般に、コンピュータや通信機器のメーカーを親会社とするSIerをメーカー系、商社・鉄鋼・金融・広告などIT以外の事業会社を親会社とするSIerをユーザー系、議決権の過半数を持つ親会社がないSIerを独立系と呼びます。これは業界の慣用的な呼び方で、当サイトが確認した範囲では、法令や公的統計で定められた区分ではありません。当サイトでは、有価証券報告書の「関係会社の状況」に記載された親会社と、「大株主の状況」に記載された筆頭株主を基準に分類しています。",
  },
  {
    q: "NTTデータはどの分類に当たりますか？",
    a: "NTTデータグループの最新の有価証券報告書（2025年3月期）では、日本電信電話株式会社（2025年7月1日にNTT株式会社へ商号変更）が議決権の57.7％を持つ親会社と記載されています。その後、2025年9月26日に東京証券取引所の上場が廃止され、NTT株式会社の2026年3月期の有価証券報告書では、NTTデータグループに対する議決権の所有割合は100.00％です。当サイトでは、通信事業者を親会社とする「通信系」に分類しています。ユーザー系に含めて説明される場合もあります。",
  },
  {
    q: "SCSKや伊藤忠テクノソリューションズ（CTC）は上場していますか？",
    a: "いずれも上場を廃止しています。SCSKは住友商事の子会社による公開買付けと株式併合を経て2026年3月12日に、CTCは株式併合を経て2023年12月1日に、それぞれ上場廃止となりました。SCSKの2026年3月期の有価証券報告書では、住友商事の議決権の被所有割合は100.0％（うち間接所有37.5％）です。CTCの公式の会社概要では、株主は伊藤忠商事66.67％、デジタルバリューチェーンパートナーズ合同会社33.28％、ベルシステム24ホールディングス0.05％と記載されています（2026年11月30日確認）。",
  },
  {
    q: "独立系SIerにはどのような会社がありますか？",
    a: "当サイトの基準（議決権の過半数を持つ親会社がない）で独立系に当たる会社として、TISI（2026年7月1日にTISから商号変更）、BIPROGY、大塚商会、野村総合研究所、富士ソフト（2024年12月期の有価証券報告書の時点）があります。ただし、野村総合研究所には野村ホールディングス（議決権23.1％）、BIPROGYには大日本印刷（議決権21.45％）という「その他の関係会社」があり、大株主の影響がまったくないわけではありません。",
  },
  {
    q: "メーカー系とユーザー系で、年収や働き方は決まりますか？",
    a: "分類だけで年収や働き方が決まるわけではありません。有価証券報告書の平均年間給与は提出会社の全社員の平均で、職種構成や平均年齢が会社ごとに異なります。当サイトでは分類と年収を結び付けた比較は行っていません。各社の平均年間給与は、当サイトの各社の転職ガイドで有価証券報告書の値を確認できます。",
  },
  {
    q: "応募先の会社がどの分類に当たるかは、どうすれば確かめられますか？",
    a: "上場企業や有価証券報告書を提出している会社であれば、金融庁のEDINETで最新の有価証券報告書を開き、「関係会社の状況」の親会社・その他の関係会社の欄と、「大株主の状況」を確認する方法が確実です。非上場の会社は、公式サイトの会社概要に株主が記載されていることがあります（例：日本IBMの会社概要には「IBM Japan Holdings合同会社(100%)」と記載されています）。公開買付けや合併で親会社が変わることがあるため、会社のニュースリリースもあわせてご確認ください。",
  },
  {
    q: "外資系やコンサル系のSIerはどのように分類していますか？",
    a: "外資系は、外国のIT企業が親会社である日本法人を指します。日本オラクルの2026年5月期の有価証券報告書では、米国のオラクル・コーポレーションが議決権の74.1％（すべて間接所有）を持つ親会社と記載されています。コンサル系は親会社ではなく事業内容による呼び方のため、当サイトでは親会社の基準とは別に扱っています。例えば、アビームコンサルティングはNECの2026年3月期の有価証券報告書で議決権の所有割合100.0％の連結子会社と記載されており、事業内容はコンサル系、資本関係はメーカー系に当たります。",
  },
];

const methodRows = [
  { rule: "会社自身がコンピュータ・通信機器のメーカー", label: "メーカー（本体）", example: "日本電気（NEC）・富士通・日立製作所" },
  { rule: "親会社がコンピュータ・通信機器のメーカー", label: "メーカー系", example: "NECネッツエスアイ・日立システムズ・富士通Japan" },
  { rule: "親会社が通信事業者", label: "通信系（ユーザー系に含める場合もある）", example: "NTTデータグループ" },
  { rule: "親会社がIT以外の事業会社（商社・鉄鋼・広告など）", label: "ユーザー系（商社が親会社の場合は「商社系」とも）", example: "日鉄ソリューションズ・SCSK・CTC・電通総研" },
  { rule: "親会社が外国のIT企業", label: "外資系", example: "日本IBM・日本オラクル" },
  { rule: "議決権の過半数を持つ親会社がない", label: "独立系（20％以上の大株主がいる場合は併記）", example: "TISI・BIPROGY・大塚商会・野村総合研究所" },
];

const companyRows = [
  {
    name: "NTTデータグループ",
    period: "2025年3月期（第37期）",
    owner: "親会社：日本電信電話（現NTT）議決権の被所有57.7％",
    change: "2025年9月26日 上場廃止。NTTの2026年3月期の有価証券報告書では所有割合100.00％",
    label: "通信系",
    href: "/company/ntt-data/",
  },
  {
    name: "NECネッツエスアイ",
    period: "2024年3月期（第92期）",
    owner: "親会社：日本電気 議決権の被所有51.40％（直接）",
    change: "2025年3月21日 上場廃止。2025年7月1日からNESICホールディングス（NECの所有割合100.0％）の傘下",
    label: "メーカー系（NEC）",
    href: "",
  },
  {
    name: "日鉄ソリューションズ",
    period: "2026年3月期（第46期）",
    owner: "親会社：日本製鉄 議決権の被所有63.44％",
    change: "上場（2026年11月30日時点の東証の上場廃止銘柄一覧に記載なし）",
    label: "ユーザー系（鉄鋼）",
    href: "",
  },
  {
    name: "SCSK",
    period: "2026年3月期（第58期）",
    owner: "親会社：住友商事 議決権の被所有100.0％（うち間接所有37.5％）",
    change: "2026年3月12日 上場廃止",
    label: "ユーザー系（商社系）",
    href: "/company/scsk/",
  },
  {
    name: "伊藤忠テクノソリューションズ（CTC）",
    period: "2023年3月期（第44期）",
    owner: "親会社：伊藤忠商事 議決権の被所有61.3％",
    change: "2023年12月1日 上場廃止。現在の会社概要の株主：伊藤忠商事66.67％・デジタルバリューチェーンパートナーズ合同会社33.28％ほか",
    label: "ユーザー系（商社系）",
    href: "/company/ctc/",
  },
  {
    name: "電通総研",
    period: "2025年12月期（第51期）",
    owner: "親会社：電通グループ 議決権の被所有61.8％",
    change: "伊藤忠商事の子会社である合同会社VICが公開買付けを実施中（2026年11月2日〜12月2日）",
    label: "ユーザー系（広告）",
    href: "",
  },
  {
    name: "日本電気（NEC）",
    period: "2026年3月期（第188期）",
    owner: "親会社なし。筆頭株主：日本マスタートラスト信託銀行（信託口）15.37％",
    change: "―",
    label: "メーカー（本体）",
    href: "/company/nec/",
  },
  {
    name: "富士通",
    period: "2026年3月期（第126期）",
    owner: "親会社なし。筆頭株主：日本マスタートラスト信託銀行（信託口）16.23％",
    change: "―",
    label: "メーカー（本体）",
    href: "/company/fujitsu/",
  },
  {
    name: "日立製作所",
    period: "2026年3月期（第157期）",
    owner: "親会社なし。筆頭株主：日本マスタートラスト信託銀行（信託口）16.50％",
    change: "―",
    label: "メーカー（本体）",
    href: "/company/hitachi/",
  },
  {
    name: "野村総合研究所",
    period: "2026年3月期（第61期）",
    owner: "親会社なし。その他の関係会社：野村ホールディングス 議決権の被所有23.1％（うち間接2.9％）",
    change: "―",
    label: "独立系（20％以上の大株主あり）",
    href: "/company/nri/",
  },
  {
    name: "TISI（旧TIS）",
    period: "2026年3月期（第18期、TIS株式会社として提出）",
    owner: "親会社なし。筆頭株主：いちごトラスト・ピーティーイー・リミテッド 12.64％",
    change: "2026年7月1日 インテックと合併し、TISI株式会社に商号変更",
    label: "独立系",
    href: "/company/tis/",
  },
  {
    name: "BIPROGY",
    period: "2026年3月期（第82期）",
    owner: "親会社なし。その他の関係会社：大日本印刷 議決権の被所有21.45％",
    change: "―",
    label: "独立系（20％以上の大株主あり）",
    href: "/company/biprogy/",
  },
  {
    name: "大塚商会",
    period: "2025年12月期（第65期）",
    owner: "親会社なし。筆頭株主：大塚装備 33.54％（発行済株式に対する割合）",
    change: "―",
    label: "独立系（20％以上の大株主あり）",
    href: "",
  },
  {
    name: "富士ソフト",
    period: "2024年12月期（第55期）",
    owner: "親会社なし。筆頭株主：FK株式会社 33.98％（2024年11月12日にその他の関係会社・筆頭株主）",
    change: "FK株式会社の第2回公開買付け（2024年11月20日〜2025年2月19日）を経て、2025年5月16日 上場廃止",
    label: "独立系（有価証券報告書の時点）",
    href: "/company/fujisoft/",
  },
  {
    name: "日本アイ・ビー・エム",
    period: "公式の会社概要（2026年11月30日確認）",
    owner: "株主：IBM Japan Holdings合同会社（100％）",
    change: "非上場",
    label: "外資系",
    href: "/company/ibm/",
  },
  {
    name: "日本オラクル",
    period: "2026年5月期（第41期）",
    owner: "親会社：オラクル・コーポレーション（米国）議決権の被所有74.1％（すべて間接所有）",
    change: "―",
    label: "外資系",
    href: "/company/oracle-japan/",
  },
];

const relationRows = [
  { child: "NTTデータグループ", parent: "日本電信電話（現NTT）", note: "「当社は同社と基盤的研究開発及びグループ経営運営の役務に係る取引があります」" },
  { child: "NECネッツエスアイ", parent: "日本電気", note: "ネットワーク事業領域を中心にしたシステム構築サービスや、保守、ネットワーク運用・監視、アウトソーシング等のサポート・サービスの受託、情報通信システムの仕入れ" },
  { child: "日鉄ソリューションズ", parent: "日本製鉄", note: "「当社は当該親会社から情報システムの開発・維持・運用等を受託しております」" },
  { child: "SCSK", parent: "住友商事", note: "「当社が行うソフトウェア開発並びに情報処理の大口得意先であります」" },
  { child: "伊藤忠テクノソリューションズ", parent: "伊藤忠商事", note: "「同社商品の購入及び当社商品の販売」" },
  { child: "電通総研", parent: "電通グループ", note: "「当社に情報サービスを委託」" },
  { child: "日本オラクル", parent: "オラクル・コーポレーション", note: "「当社は当該親会社の開発したソフトウェアおよびハードウェア製品、クラウドサービスとこれらに付随する関連サービスを日本において販売、提供しております」" },
];

const makerSubRows = [
  { parent: "日立製作所", sub: "日立ソリューションズ", ratio: "100.0％", note: "当社が情報システム及びソフトウェアの開発等を委託" },
  { parent: "日立製作所", sub: "日立システムズ", ratio: "100.0％", note: "当社が計算事務、ソフトウェア開発並びに通信機器及びコンピュータの据付・保守を委託" },
  { parent: "富士通", sub: "富士通Japan", ratio: "100％", note: "自治体、医療・教育機関、及び民需分野のソリューション・SI、パッケージの開発から運用までの一貫したサービス提供" },
  { parent: "日本電気（NEC）", sub: "NECソリューションイノベータ", ratio: "100.0％", note: "システム・インテグレーション等の提供およびソフトウェアの開発" },
  { parent: "日本電気（NEC）", sub: "NESICホールディングス", ratio: "100.0％", note: "純粋持株会社（NECネッツエスアイ、NECネクサソリューションズなどを傘下に置く）" },
  { parent: "日本電気（NEC）", sub: "アビームコンサルティング", ratio: "100.0％", note: "ビジネスコンサルティング" },
];

const changeRows = [
  { date: "2023年12月1日", name: "伊藤忠テクノソリューションズ", event: "上場廃止（株式併合）", by: "上場廃止前の親会社は伊藤忠商事（議決権61.3％）。現在の株主は伊藤忠商事66.67％・デジタルバリューチェーンパートナーズ合同会社33.28％ほか" },
  { date: "2025年3月21日", name: "NECネッツエスアイ", event: "上場廃止（公開買付け後の株式併合）。NECは2025年3月に完全子会社化", by: "親会社（日本電気）" },
  { date: "2025年5月16日", name: "富士ソフト", event: "上場廃止（公開買付け後の株式併合）", by: "FK株式会社（有価証券報告書の時点では親会社ではない筆頭株主）" },
  { date: "2025年7月1日", name: "日本電信電話", event: "NTT株式会社へ商号変更", by: "―" },
  { date: "2025年9月26日", name: "NTTデータグループ", event: "上場廃止（公開買付け後の株式併合）。NTTが2025年9月に完全子会社化", by: "親会社（日本電信電話、現NTT）" },
  { date: "2026年3月12日", name: "SCSK", event: "上場廃止（公開買付け後の株式併合）", by: "親会社の住友商事が100％出資するSCインベストメンツ・マネジメント" },
  { date: "2026年7月1日", name: "TIS", event: "インテックを吸収合併し、TISI株式会社へ商号変更", by: "―" },
  { date: "2026年11月2日〜12月2日", name: "電通総研", event: "公開買付けの期間（2026年11月30日時点で期間中）", by: "合同会社VIC（伊藤忠商事の子会社）。親会社の電通グループは応募しない契約" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function SierTypesPage() {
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
          { name: "SIerの分類" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          SIerの分類｜メーカー系・ユーザー系・独立系を有価証券報告書の親会社で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式資料の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SIerの分類と主な会社の当てはまり</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>メーカー系・ユーザー系・独立系は業界の慣用的な呼び方で、当サイトが確認した範囲では、法令や公的統計で定められた区分ではありません。当サイトでは、有価証券報告書の「関係会社の状況」に記載された親会社と「大株主の状況」を基準に、主要16社を分類しました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・メーカー本体：日本電気・富士通・日立製作所（いずれも親会社なし）。メーカー系の例：NECネッツエスアイ（NECの完全子会社）、日立システムズ・富士通Japan（親会社の所有割合100％）</li>
              <li>・ユーザー系の例：日鉄ソリューションズ（日本製鉄63.44％）、SCSK（住友商事100.0％）、CTC（伊藤忠商事）、電通総研（電通グループ61.8％）。通信系：NTTデータグループ（NTTの完全子会社）</li>
              <li>・独立系の例：TISI（旧TIS）、BIPROGY、大塚商会、野村総合研究所。ただし野村総合研究所とBIPROGYには議決権20％以上の「その他の関係会社」があります</li>
              <li>・2023年以降、16社のうち5社が上場を廃止し、電通総研は公開買付けの期間中です（2026年11月30日時点、当サイト集計）。分類は資本関係の変化で変わるため、応募前に最新の資料をご確認ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票や転職サイトでは「メーカー系SIer」「ユーザー系SIer」「独立系SIer」という言葉がよく使われますが、どの会社がどれに当たるかは、説明する人によって異なることがあります。本記事では、各社の最新の有価証券報告書（EDINET）と、上場廃止・商号変更に関する公式資料をもとに、親会社と主要株主を当サイトで確認し、分類の基準とあわせて一覧にしました。年収の順位付けは行っていません。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["各社の有価証券報告書（EDINET）", "株式会社東京証券取引所「上場廃止等の決定」・上場廃止銘柄一覧", "株式会社電通総研 意見表明報告書（2026年11月2日提出）", "各社公式サイトの会社概要・沿革"]}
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

        <section id="convention" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SIerの分類は業界の慣用的な呼び方です</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SIerを「メーカー系」「ユーザー系」「独立系」などに分ける呼び方は、主に親会社の業種や資本関係に着目した業界の慣用的な分け方です。当サイトが確認した範囲では、法令や公的統計にこの区分の定義はありません。公的統計の産業分類は、事業所が主に行っている経済活動によって産業を決めるため、親会社がメーカーか商社かによって区分が分かれることはありません（産業分類の考え方は<Link href="/knowledge/finance-se-salary/" className="text-blue-600 hover:underline">金融系SEの年収</Link>でご説明しています）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            定義がないため、同じ会社でも、親会社の業種をどう呼ぶかによって分類が異なることがあります。例えば、通信事業者を親会社とするNTTデータグループは、ユーザー系に含めることも、通信系として分けることもできます。野村総合研究所のように、親会社がなく、事業内容からコンサル系と呼ばれることがある会社もあります。また、「コンサル系」は親会社ではなく事業内容による呼び方で、メーカー系・ユーザー系・独立系とは基準が異なります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            SIerという言葉の定義や、受託開発の規模、元請・下請の構造については<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link>でご説明しています。本記事では、分類の基準と、個別の会社がどれに当たるかに絞ってご説明します。
          </p>
        </section>

        <section id="method" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイトの分類基準（親会社・主要株主）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、説明する人によって分類が変わることを避けるため、次の資料と基準で分類しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li>最新の有価証券報告書の「関係会社の状況」で、親会社の記載と議決権の被所有割合を確認します</li>
            <li>親会社がない場合は、「関係会社の状況」の「その他の関係会社」と、「大株主の状況」の筆頭株主・所有割合を確認します</li>
            <li>上場廃止などで最新の有価証券報告書がない会社は、最後に提出された有価証券報告書に加え、東京証券取引所の上場廃止の公表、親会社の有価証券報告書、公式サイトの会社概要で現在の状況を確認します</li>
            <li>非上場で有価証券報告書を提出していない会社は、公式サイトの会社概要に記載された株主で確認します</li>
          </ol>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料で確認できる資本関係</th>
                  <th className={th}>当サイトの分類</th>
                  <th className={th}>本記事で取り上げた例</th>
                </tr>
              </thead>
              <tbody>
                {methodRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.rule}</td>
                    <td className={td}>{r.label}</td>
                    <td className={td}>{r.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">分類の基準は当サイトによるものです。有価証券報告書では、親会社と「その他の関係会社」が区別して記載されます。本記事では、親会社の記載がある会社を親会社の業種で分類し、親会社の記載がない会社を独立系としたうえで、20％以上の大株主がいる場合はその旨を併記しています。</p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要16社の親会社・主要株主と分類（当サイト調べ）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国内の主要なSIerと、外資系の日本法人2社について、上記の基準で確認した結果です。表は分類ごとに並べており、規模や年収の順位ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>会社</th>
                  <th className={th}>確認した資料の時点</th>
                  <th className={th}>親会社・主要株主（議決権・所有割合）</th>
                  <th className={th}>2023年以降の主な変化</th>
                  <th className={th}>当サイトの分類</th>
                </tr>
              </thead>
              <tbody>
                {companyRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>
                      {r.href ? (
                        <Link href={r.href} className="text-blue-600 hover:underline">{r.name}</Link>
                      ) : (
                        r.name
                      )}
                    </td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.owner}</td>
                    <td className={td}>{r.change}</td>
                    <td className={td}>{r.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：各社の有価証券報告書「関係会社の状況」「大株主の状況」（EDINET）、東京証券取引所「上場廃止等の決定」、NTT株式会社・日本電気株式会社の有価証券報告書（2026年3月期）、伊藤忠テクノソリューションズ・日本アイ・ビー・エムの公式の会社概要、TISI株式会社の公式の沿革、株式会社電通総研の意見表明報告書。議決権の割合は「関係会社の状況」の値、筆頭株主の割合は「大株主の状況」の発行済株式（自己株式を除く）に対する所有株式数の割合です。分類は当サイトによるものです（2026年11月30日、当サイト確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            16社を当サイトの基準で集計すると、次のとおりです（2026年11月30日時点で確認できた最新の資料による、当サイト集計）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>親会社がある会社：8社（NTTデータグループ、NECネッツエスアイ、日鉄ソリューションズ、SCSK、CTC、電通総研、日本IBM、日本オラクル）</li>
            <li>親会社はないが、20％以上を持つ株主（その他の関係会社または筆頭株主）がいる会社：4社（野村総合研究所、BIPROGY、大塚商会、富士ソフト）</li>
            <li>親会社がなく、20％以上を持つ株主もいない会社：4社（日本電気、富士通、日立製作所、TISI）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            SCSKの議決権は、住友商事が直接62.5％、子会社を通じて間接的に37.5％を持つ構成です（有価証券報告書の100.0％と、うち間接所有37.5％から当サイト算出）。また、富士ソフトは最新の有価証券報告書が2024年12月期で、その後の公開買付けと上場廃止を経た現在の株主構成は、公式の会社概要では確認できませんでした。
          </p>
        </section>

        <section id="relation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">親会社との取引関係（有価証券報告書の記載）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有価証券報告書の「関係会社の状況」には、親会社との取引の内容（関係内容）も記載されています。ユーザー系・メーカー系と呼ばれる会社が、親会社とどのような取引をしているかを抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>会社</th>
                  <th className={th}>親会社</th>
                  <th className={th}>関係内容の記載</th>
                </tr>
              </thead>
              <tbody>
                {relationRows.map((r) => (
                  <tr key={r.child}>
                    <td className={td}>{r.child}</td>
                    <td className={td}>{r.parent}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：各社の有価証券報告書「関係会社の状況」（時点は前節の表のとおり）。かぎ括弧は原文の引用、NECネッツエスアイの行は原文の箇条書きを当サイトでつなげたものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            日鉄ソリューションズは親会社から情報システムの開発・運用を受託し、SCSKにとって住友商事は大口得意先と記載されています。このように、ユーザー系では親会社やそのグループ会社のシステムを担う関係が有価証券報告書から確認できます。一方で、親会社向けの売上高が全体に占める割合は、「関係会社の状況」からは分かりません。担当する案件のうち親会社向けがどの程度かは、面接やカジュアル面談で確認することをおすすめします。
          </p>
        </section>

        <section id="maker-subs" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">メーカー本体とIT子会社の関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「メーカー系」と呼ばれる会社には、メーカー本体のIT部門と、メーカーが所有するIT子会社の両方が含まれることがあります。日立製作所・富士通・日本電気の2026年3月期の有価証券報告書で、SIや開発を担う主な子会社の所有割合を確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>親会社</th>
                  <th className={th}>子会社</th>
                  <th className={`${th} text-right`}>議決権の所有割合</th>
                  <th className={th}>有価証券報告書の記載（事業・関係内容）</th>
                </tr>
              </thead>
              <tbody>
                {makerSubRows.map((r) => (
                  <tr key={r.sub}>
                    <td className={td}>{r.parent}</td>
                    <td className={td}>{r.sub}</td>
                    <td className={`${td} text-right`}>{r.ratio}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：株式会社日立製作所 有価証券報告書（第157期）「関係会社の状況」、富士通株式会社 有価証券報告書（第126期）「関係会社の状況」、日本電気株式会社 有価証券報告書（第188期）連結財務諸表注記「主な連結子会社」・「関係会社の状況」の注記。NESICホールディングスの傘下の会社は同報告書の記載によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            アビームコンサルティングは、事業内容ではコンサル系、資本関係ではNECの完全子会社です。このように、「コンサル系」と「メーカー系」は両立することがあります。日本電気の有価証券報告書によると、NECネッツエスアイとNECネクサソリューションズは2025年7月1日付でNESICホールディングスの傘下に入り、2026年4月1日付でNECフィールディングも同社の傘下に入りました。グループ内の再編で会社名や所属が変わることもあるため、メーカー系の子会社に応募する際は、親会社の最新の有価証券報告書もあわせてご確認ください。
          </p>
        </section>

        <section id="changes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2023年以降の上場廃止・社名変更（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事で取り上げた16社とその親会社について、2023年以降の上場廃止・商号変更・公開買付けを公式資料で確認し、日付順に並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>日付</th>
                  <th className={th}>会社</th>
                  <th className={th}>内容</th>
                  <th className={th}>主体</th>
                </tr>
              </thead>
              <tbody>
                {changeRows.map((r) => (
                  <tr key={`${r.date}-${r.name}`}>
                    <td className={td}>{r.date}</td>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.event}</td>
                    <td className={td}>{r.by}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：東京証券取引所「上場廃止等の決定」（伊藤忠テクノソリューションズ 2023年11月14日、NECネッツエスアイ 2025年3月4日、富士ソフト 2025年4月25日、NTTデータグループ 2025年8月29日）、東京証券取引所 上場廃止銘柄一覧（SCSK）、SCSK株式会社・日本電気株式会社・NTT株式会社・富士ソフト株式会社・TIS株式会社の有価証券報告書、TISI株式会社 公式サイト「沿革」、株式会社電通総研 意見表明報告書（2026年11月2日提出）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            16社のうち、2023年以降に上場を廃止したのは5社で、このうち4社（CTC、NECネッツエスアイ、NTTデータグループ、SCSK）は、上場廃止の前から議決権の過半数を持つ親会社がある会社でした。このうちNECネッツエスアイ、NTTデータグループ、SCSKは、親会社（SCSKは親会社が100％出資する会社）による公開買付けを経て完全子会社となっています（当サイト集計）。富士ソフトは、親会社ではない筆頭株主のFK株式会社による公開買付けを経て上場を廃止しました。電通総研は、親会社の電通グループが株式を持ち続けたまま、伊藤忠商事の子会社が残りの株式を取得する形の公開買付けで、意見表明報告書では、電通グループ約61.78％・公開買付者約38.22％の出資比率を想定していると記載されています。同報告書によると、公開買付けが成立した場合、電通総研の株主は電通グループと公開買付者のみとなる予定で、分類の説明も変わる可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            上場廃止となった会社は、有価証券報告書の提出が続く場合と、提出されなくなる場合があります。SCSKは上場廃止後も2026年3月期の有価証券報告書を提出していますが、NTTデータグループの公式サイトの有価証券報告書の一覧では、最新は2025年3月期でした（2026年11月30日確認）。上場廃止後の会社では、平均年間給与などの公表値が更新されなくなることがある点にご留意ください。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先選びで分類を使うときの確認点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            分類は、応募先の資本関係や案件の入り方を推測する手がかりになりますが、それだけで働き方や処遇が決まるわけではありません。30代・40代で応募先を比べる際は、次の点を個別にご確認いただくことをおすすめします。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7">
            <li><strong>親会社と、その議決権の割合</strong>：過半数か、20％前後の大株主か、親会社がないかによって、経営への関わり方が異なります。最新の有価証券報告書の「関係会社の状況」で確認できます</li>
            <li><strong>親会社グループ向けの案件の比重</strong>：関係内容の記載で取引の有無は分かりますが、比重は分かりません。配属予定の部署の主な顧客を面接で確認してください</li>
            <li><strong>直近の資本関係の変化</strong>：公開買付け・完全子会社化・合併の後は、人事制度や社名が変わることがあります。会社のニュースリリースを確認してください</li>
            <li><strong>公表されている数値の時点</strong>：上場廃止後の会社は、平均年間給与などの公表値が古い期のままになることがあります。年収は求人票とオファー面談で確認してください</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            SIerと事業会社のどちらに進むかの比較は<Link href="/knowledge/ukeoi-vs-jisha/" className="text-blue-600 hover:underline">受託開発と自社開発の違い</Link>、求人がSESに当たるかの見分け方は<Link href="/knowledge/ses-identify/" className="text-blue-600 hover:underline">SESの見分け方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SIerへの転職に関する詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、SIerの分類と個別の会社の当てはまりに絞ってご説明しました。目的に応じて、次の記事もご覧ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>SIerの定義・受託開発の規模・職種別の賃金：<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link></li>
            <li>SIerへの転職・SIerからの転職で使う転職エージェント：<Link href="/compare/sier-agents/" className="text-blue-600 hover:underline">SIer転職エージェントの選び方</Link></li>
            <li>SIerからWeb系企業へ移る方法：<Link href="/industry/sier-to-web/" className="text-blue-600 hover:underline">SIerからWeb系に転職するには</Link></li>
            <li>各社の平均年間給与・選考の特徴：<Link href="/company/" className="text-blue-600 hover:underline">企業別の転職ガイド一覧</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>株式会社NTTデータグループ 有価証券報告書（第37期、2025年6月20日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VWR9.pdf</li>
            <li>株式会社NTTデータグループ「有価証券報告書等（金融庁への提出書類）」：https://www.nttdata.com/global/ja/investors/library/asr/</li>
            <li>NTT株式会社 有価証券報告書（第41期、2026年6月16日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YCP3.pdf</li>
            <li>ＮＥＣネッツエスアイ株式会社 有価証券報告書（第92期、2024年6月24日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TOKC.pdf</li>
            <li>日本電気株式会社 有価証券報告書（第188期、2026年6月18日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBFV.pdf</li>
            <li>富士通株式会社 有価証券報告書（第126期、2026年6月26日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YM3K.pdf</li>
            <li>株式会社日立製作所 有価証券報告書（第157期、2026年6月22日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YGBO.pdf</li>
            <li>日鉄ソリューションズ株式会社 有価証券報告書（第46期、2026年6月15日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YAEV.pdf</li>
            <li>ＳＣＳＫ株式会社 有価証券報告書（第58期、2026年6月23日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHDD.pdf</li>
            <li>伊藤忠テクノソリューションズ株式会社 有価証券報告書（第44期、2023年6月16日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100QX7W.pdf</li>
            <li>伊藤忠テクノソリューションズ株式会社「会社概要」：https://www.ctc-g.co.jp/company/profile.html</li>
            <li>伊藤忠テクノソリューションズ株式会社「有価証券報告書・四半期報告書」：https://www.ctc-g.co.jp/company/ir/library/securities-report.html</li>
            <li>株式会社電通総研 有価証券報告書（第51期、2026年3月18日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XRJK.pdf</li>
            <li>株式会社電通総研 意見表明報告書（2026年11月2日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZB7K.pdf</li>
            <li>株式会社野村総合研究所 有価証券報告書（第61期、2026年6月15日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBM8.pdf</li>
            <li>ＴＩＳ株式会社 有価証券報告書（第18期、2026年6月22日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YH5C.pdf</li>
            <li>TISI株式会社「沿革」：https://www.tisi.jp/company/history/</li>
            <li>BIPROGY株式会社 有価証券報告書（第82期、2026年6月22日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YFCP.pdf</li>
            <li>株式会社大塚商会 有価証券報告書（第65期、2026年3月26日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XU0X.pdf</li>
            <li>富士ソフト株式会社 有価証券報告書（第55期、2025年3月17日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VCF7.pdf</li>
            <li>富士ソフト株式会社「会社概要」：https://www.fsi.co.jp/company/about.html</li>
            <li>日本オラクル株式会社 有価証券報告書（第41期、2026年8月21日提出）（EDINET）：https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YY0V.pdf</li>
            <li>日本アイ・ビー・エム株式会社「会社概要」：https://www.ibm.com/jp-ja/about/japan</li>
            <li>東京証券取引所「上場廃止等の決定：伊藤忠テクノソリューションズ（株）」（2023年11月14日）：https://www.jpx.co.jp/news/1023/20231114-11.html</li>
            <li>東京証券取引所「上場廃止等の決定：ＮＥＣネッツエスアイ（株）」（2025年3月4日）：https://www.jpx.co.jp/news/1023/20250304-11.html</li>
            <li>東京証券取引所「上場廃止等の決定：富士ソフト（株）」（2025年4月25日）：https://www.jpx.co.jp/news/1023/20250425-11.html</li>
            <li>東京証券取引所「上場廃止等の決定：（株）ＮＴＴデータグループ」（2025年8月29日）：https://www.jpx.co.jp/news/1023/20250829-12.html</li>
            <li>日本取引所グループ「上場廃止銘柄一覧」：https://www.jpx.co.jp/listing/stocks/delisted/index.html</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SIerとは｜受託開発の規模と職種別の賃金", href: "/knowledge/sier/" },
              { name: "SIer転職エージェントの選び方", href: "/compare/sier-agents/" },
              { name: "SIerからWeb系に転職するには", href: "/industry/sier-to-web/" },
              { name: "NTTデータ エンジニア転職ガイド", href: "/company/ntt-data/" },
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
