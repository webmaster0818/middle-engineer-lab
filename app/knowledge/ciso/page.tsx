import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "CISOとは？役割とCIO・CSIRTとの違い、IPAの事例18社で見た兼任の割合【2027年】";
const DESCRIPTION =
  "CISO（最高情報セキュリティ責任者）の役割を、政府の統一基準とIPAの資料をもとに解説します。CIO・CSIRTとの違い、IPAの事例18社を集計した設置と兼任の状況、エンジニアがCISOを目指す際の経験も整理します。";
const URL = "/knowledge/ciso/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "role", label: "CISOの役割" },
  { id: "government", label: "国の機関での最高情報セキュリティ責任者" },
  { id: "difference", label: "CIO・CSO・CSIRTとの違い" },
  { id: "cases", label: "IPAの事例18社で見た設置と兼任の状況" },
  { id: "company", label: "公開情報で確認できる企業の例" },
  { id: "career", label: "エンジニアがCISOを目指すには" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "CISOの読み方は何ですか？",
    a: "「シーアイエスオー」または「シーソー」と読まれます。日本語では最高情報セキュリティ責任者と訳されます。",
  },
  {
    q: "CISOの設置は法律で義務付けられていますか？",
    a: "会社法には、CISOという役職の定めはありません。国の機関などには、統一基準で最高情報セキュリティ責任者を置くことが求められています。業種によっては監督官庁の指針などがあるため、自社に関係する規定を確認してください。",
  },
  {
    q: "CISOとCIOは兼任できますか？",
    a: "兼任する企業はあります。IPAの事例18社では、8社でCIOがCISOを兼ねていました。兼任の場合は、監査を別の人が行うなど、判断を確認できる仕組みを用意することが重要です。",
  },
  {
    q: "中小企業にもCISOは必要ですか？",
    a: "役職の名称よりも、セキュリティの責任者を決め、経営者が指示と確認を行うことが重要です。IPAの資料には、専任の部署を作れない企業が、兼任の体制や部門横断の委員会を設けた事例が紹介されています。",
  },
  {
    q: "CISOの年収はどのくらいですか？",
    a: "CISOだけを対象とした公的な賃金統計は確認できていません。役員か従業員か、企業の規模、兼任の有無によって条件が異なるため、個別の求人で確認してください。",
  },
];

export default function CisoPage() {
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
          { name: "CISO" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">CISOとは？役割とCIO・CSIRTとの違い、IPAの事例18社で見た兼任の割合</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】CISOとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>CISOとは、Chief Information Security Officerの略で、日本語では「最高情報セキュリティ責任者」と訳されます。組織全体の情報セキュリティ対策を統括し、経営者の指示を受けて、体制づくり、予算と人材の確保、事故への対応などを進める責任者です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・CIOは情報システムとITの活用、CISOは情報セキュリティを担当する役職です。1人が兼ねる企業もあります</li>
              <li>・IPAの事例に登場する18社を集計すると、16社にCISOがおり、そのうち11社はCIOなどとの兼任でした</li>
              <li>・国の機関などに適用される統一基準では、最高情報セキュリティ責任者を1人置くことが求められています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            CEOやCTOなど、ほかの役職の意味と会社法上の役員との違いは、<Link href="/knowledge/cxo/" className="text-blue-600 hover:underline">CxOとは</Link>で説明しています。本記事では、CISOの仕事の内容に絞って解説します。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "IPA「サイバーセキュリティ経営ガイドライン Ver 3.0実践のためのプラクティス集 第4版」",
            "国家サイバー統括室「政府機関等のサイバーセキュリティ対策のための統一基準（令和7年度版）」",
            "事例18社の集計は、当サイトが2027年1月1日に行いました。",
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

        <section id="role" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">CISOの役割</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPA（情報処理推進機構）の資料は、経済産業省の「サイバーセキュリティ経営ガイドライン Ver 3.0」にもとづき、<a href="https://www.ipa.go.jp/security/economics/practices_navi/practice103.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">経営者がCISO等への指示を通じて実施させる「重要10項目」</a>を掲載しています。CISOの仕事の範囲を把握する目安になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">重要10項目の内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">方針・体制</td><td className="border border-slate-200 px-3 py-2">①リスクの認識と組織全体の対応方針の策定、②管理体制の構築、③予算・人材などの確保</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リスクの把握と対策</td><td className="border border-slate-200 px-3 py-2">④リスクの把握と対応計画の策定、⑤リスクに対応する仕組みの構築、⑥PDCAサイクルによる継続的な改善</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事故への備え</td><td className="border border-slate-200 px-3 py-2">⑦緊急対応体制の整備、⑧事業継続・復旧体制の整備</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社外との関係</td><td className="border border-slate-200 px-3 py-2">⑨委託先などを含むサプライチェーン全体の状況把握と対策、⑩情報の収集・共有・開示の促進</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">項目の内容はIPAの資料にもとづきます。区分は当サイトが整理したものです（確認日：2027年1月1日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            技術的な対策だけでなく、予算、人材、委託先、情報の開示までが含まれています。CISOには、セキュリティの状況を経営の言葉で説明し、関係する部門を動かす役割が求められます。
          </p>
        </section>

        <section id="government" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国の機関での最高情報セキュリティ責任者</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国の機関などに適用される<a href="https://www.cyber.go.jp/pdf/policy/general/kijyunr7.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">政府機関等のサイバーセキュリティ対策のための統一基準（令和7年度版）</a>は、最高情報セキュリティ責任者の役割を具体的に定めています。主な内容は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>情報セキュリティに関する事務を統括する最高情報セキュリティ責任者を、機関ごとに1人置く</li>
            <li>対策の基準などを審議する情報セキュリティ委員会を置く</li>
            <li>監査を統括する情報セキュリティ監査責任者を1人置く</li>
            <li>専門的な知識と経験を持つ人をアドバイザーとして置く</li>
            <li>事故に対応するCSIRTを整備し、事故が起きた際に直ちに自らへ報告が届く体制を整える</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ基準は、監査を受ける人と監査を実施する人の兼務を禁じています。民間企業に直接適用される基準ではありませんが、CISOの権限や報告の経路を決める際の参考になります。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">CIO・CSO・CSIRTとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">主な担当</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">CISO</td><td className="border border-slate-200 px-3 py-2">最高情報セキュリティ責任者</td><td className="border border-slate-200 px-3 py-2">情報セキュリティの方針、体制、対策の統括</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CIO</td><td className="border border-slate-200 px-3 py-2">最高情報責任者</td><td className="border border-slate-200 px-3 py-2">情報システムとIT活用の統括</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CSO</td><td className="border border-slate-200 px-3 py-2">最高セキュリティ責任者など</td><td className="border border-slate-200 px-3 py-2">企業により異なる。施設や人の安全を含む場合や、最高戦略責任者を指す場合がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CRO</td><td className="border border-slate-200 px-3 py-2">最高リスク責任者など</td><td className="border border-slate-200 px-3 py-2">事業全体のリスク管理。最高収益責任者を指す場合もある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CSIRT</td><td className="border border-slate-200 px-3 py-2">事故に対応する組織</td><td className="border border-slate-200 px-3 py-2">セキュリティ事故の受付、調査、対応</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">役職の範囲は法律で決まっていないため、企業によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            CIOが利便性や開発の速さを優先し、CISOが安全性を優先すると、意見が分かれることがあります。兼任の場合は、1人の中で両方を判断することになるため、リスクを報告する先や、監査を別の人が行う仕組みを決めておくことが重要です。CSIRTの体制は<Link href="/knowledge/csirt/" className="text-blue-600 hover:underline">CSIRTとは</Link>で説明しています。
          </p>
        </section>

        <section id="cases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IPAの事例18社で見た設置と兼任の状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの<a href="https://www.ipa.go.jp/security/economics/hjuojm00000044dc-att/cms_practice_v4_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">サイバーセキュリティ経営ガイドライン Ver 3.0実践のためのプラクティス集 第4版</a>には、セキュリティ担当者の悩みと取組を紹介する企業の事例があり、CISOの有無が記載されています。基本情報が掲載された18社を、当サイトで集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">CISOの状況</th><th className="border border-slate-200 px-3 py-2 text-right">企業数</th><th className="border border-slate-200 px-3 py-2 text-right">うち専任のセキュリティ部署がある企業</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">CIOが兼任</td><td className="border border-slate-200 px-3 py-2 text-right">8社</td><td className="border border-slate-200 px-3 py-2 text-right">2社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CRO（資料の表記）が兼任</td><td className="border border-slate-200 px-3 py-2 text-right">2社</td><td className="border border-slate-200 px-3 py-2 text-right">0社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT担当取締役が兼任</td><td className="border border-slate-200 px-3 py-2 text-right">1社</td><td className="border border-slate-200 px-3 py-2 text-right">1社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">兼任の記載なし</td><td className="border border-slate-200 px-3 py-2 text-right">5社</td><td className="border border-slate-200 px-3 py-2 text-right">4社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CISOなし</td><td className="border border-slate-200 px-3 py-2 text-right">2社</td><td className="border border-slate-200 px-3 py-2 text-right">0社</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">18社</td><td className="border border-slate-200 px-3 py-2 text-right">7社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">IPAのプラクティス集 第4版の第3章に掲載された18社の基本情報を、当サイトが集計しました（2027年1月1日）。専任の部署には、工場が未検討と記載された1社を含みます。事例は匿名で、日本企業全体の割合を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            CISOがいる16社のうち、11社が兼任でした。兼任の11社で専任のセキュリティ部署があるのは3社ですが、兼任の記載がない5社では4社にありました。事例の範囲では、CISOという役職があっても、実務を担当する専任の部署がない企業が多いことが分かります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業の規模は300人から7,000人で、CISOがいない2社は、いずれも小売業（300人と3,000人）でした。従業員が300人の製造業でCIOがCISOを兼ねる例もあり、規模だけで有無が決まるわけではありません。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公開情報で確認できる企業の例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソフトバンクは、<a href="https://www.softbank.jp/corp/aboutus/governance/security/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">情報セキュリティの体制</a>を公開しています。CISOを設置し、CISOを委員長とする情報セキュリティ委員会に、各部門の管理担当者などが参加する形です。事故を見つけた従業員は、社内のCSIRTまたは部門の担当者に報告し、必要に応じてCISOと委員会へ共有されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職先の体制を調べる際は、企業サイトのセキュリティ方針、統合報告書、有価証券報告書のリスク管理の項目を確認します。面接では、次の内容を質問すると、役職の実態を把握しやすくなります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>CISOは専任か、ほかの役職との兼任か</li>
            <li>CISOは取締役会や経営会議に、どのくらいの頻度で報告しているか</li>
            <li>セキュリティの予算と人員は、IT部門の予算と分かれているか</li>
            <li>事故が起きた際に、サービスの停止を判断するのは誰か</li>
          </ul>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアがCISOを目指すには</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            CISOになるために法律で必要とされる資格はありません。先ほどの重要10項目から考えると、次の経験を積み重ねることが候補になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">段階</th><th className="border border-slate-200 px-3 py-2 text-left">積みたい経験</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">技術の担当</td><td className="border border-slate-200 px-3 py-2">システムの構築・運用、脆弱性への対応、ログの分析</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リーダー</td><td className="border border-slate-200 px-3 py-2">CSIRTの運営、対策の計画づくり、委託先の管理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">管理職</td><td className="border border-slate-200 px-3 py-2">予算と採用、社内規程の整備、監査への対応</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">経営層に近い立場</td><td className="border border-slate-200 px-3 py-2">経営会議での報告、事業の優先順位を踏まえた投資の判断</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが重要10項目をもとに整理した例です。必要な経験は企業によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            知識を示す資格としては、国家資格の<a href="https://www.ipa.go.jp/jinzai/riss/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">情報処理安全確保支援士（登録セキスペ）</a>があります。詳細は<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士試験のガイド</Link>をご覧ください。技術の説明だけでなく、「対策をしない場合に事業へどのような影響があるか」を説明した経験があると、管理職の選考で具体的に話せます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月1日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「プラクティス集 第4版」：<a href="https://www.ipa.go.jp/security/economics/hjuojm00000044dc-att/cms_practice_v4_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/economics/hjuojm00000044dc-att/cms_practice_v4_1.pdf</a></li>
            <li>IPA「経営者が認識すべき3原則と指示すべき重要10項目」：<a href="https://www.ipa.go.jp/security/economics/practices_navi/practice103.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/economics/practices_navi/practice103.html</a></li>
            <li>国家サイバー統括室「統一基準（令和7年度版）」：<a href="https://www.cyber.go.jp/pdf/policy/general/kijyunr7.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cyber.go.jp/pdf/policy/general/kijyunr7.pdf</a></li>
            <li>ソフトバンク「情報セキュリティ」：<a href="https://www.softbank.jp/corp/aboutus/governance/security/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.softbank.jp/corp/aboutus/governance/security/</a></li>
            <li>IPA「情報処理安全確保支援士（登録セキスペ）」：<a href="https://www.ipa.go.jp/jinzai/riss/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/riss/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "CxOとは", href: "/knowledge/cxo/" },
              { name: "CSIRTとは", href: "/knowledge/csirt/" },
              { name: "セキュリティコンサルタントとは", href: "/knowledge/security-consultant/" },
              { name: "クラウドセキュリティとは", href: "/knowledge/cloud-security/" },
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
