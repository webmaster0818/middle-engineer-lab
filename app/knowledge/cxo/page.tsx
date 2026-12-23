import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "CxOとは｜CEO・CTO・CHROなどの意味と会社法上の役員との違い【2026年】";
const DESCRIPTION =
  "CxOとは、CEO・CFO・CTOなど、担当分野の最高責任者を表す役職の総称です。会社法上の役員との違い、IT関連4社の公式な役員一覧で確認した19種類の役職名、同じ略称でも意味が異なる例を整理しました。";
const URL = "/knowledge/cxo/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "主なCxOの種類" },
  { id: "law", label: "会社法上の役員との違い" },
  { id: "companies", label: "IT関連4社のCxOを比較" },
  { id: "same", label: "同じ略称でも意味が異なる例" },
  { id: "it", label: "ITに関わるCxOの設置状況" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "CxOの読み方は何ですか？",
    a: "「シーエックスオー」と読みます。CEOやCTOなど、個別の役職をまとめて指す言葉です。",
  },
  {
    q: "CEOと社長、代表取締役の違いは何ですか？",
    a: "代表取締役は会社法に規定がある地位で、会社を代表する権限を持ちます。社長とCEOは会社が付ける役職名です。1人が兼ねることが多いものの、同じ意味ではありません。",
  },
  {
    q: "CxOは役員ですか？",
    a: "名称だけでは決まりません。会社法上の役員は取締役・会計参与・監査役で、CxOが取締役を兼ねていれば役員に当たります。執行役員や従業員がCxOを務める場合もあります。",
  },
  {
    q: "CTOとCIOの違いは何ですか？",
    a: "一般に、CTOは製品やサービスの技術、CIOは社内の情報システムを担当します。ただし、分担は会社によって異なり、1人が兼ねる例もあります。",
  },
];

export default function CxoPage() {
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
          { name: "CxOとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">CxOとは｜役職の種類と会社法上の役員との違い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】CxOとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>CxOとは、CEO（最高経営責任者）やCTO（最高技術責任者）のように、Chief（最高）とOfficer（責任者）の間に担当分野を入れた役職の総称です。「x」の部分に分野を表す文字が入ります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・CxOは会社が任意に付ける役職名で、会社法の条文に「最高経営責任者」という語はありません。</li>
              <li>・当サイトがIT関連4社の役員一覧を確認したところ、使われていたCxOは19種類でした。</li>
              <li>・略称は会社ごとに決めるため、CSOやCCOのように、同じ略称でも意味が異なる場合があります。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            求人票や企業の発表で見るCxOは、担当分野を示す呼び名です。代表権の有無や取締役かどうかは、CxOの名称だけでは分かりません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは、会社法の条文、経済産業省の指針、IPAの調査、各社の公式な役員一覧をもとに、CxOの種類と読み方を整理します。
          </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "会社法（e-Gov法令検索）",
            "NEC・ソフトバンク・楽天グループ・DeNAの公式な役員一覧（当サイト集計）",
            "IPA「DX動向2026」",
            "経済産業省 サイバーセキュリティ経営ガイドライン Ver3.0",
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なCxOの種類</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            代表的なCxOと担当分野は次のとおりです。担当の範囲は会社によって異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">略称</th><th className="border border-slate-200 px-3 py-2 text-left">正式名称</th><th className="border border-slate-200 px-3 py-2 text-left">日本語での呼び方</th><th className="border border-slate-200 px-3 py-2 text-left">主な担当</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">CEO</td><td className="border border-slate-200 px-3 py-2">Chief Executive Officer</td><td className="border border-slate-200 px-3 py-2">最高経営責任者</td><td className="border border-slate-200 px-3 py-2">経営全体</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">COO</td><td className="border border-slate-200 px-3 py-2">Chief Operating Officer</td><td className="border border-slate-200 px-3 py-2">最高執行責任者</td><td className="border border-slate-200 px-3 py-2">事業の執行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CFO</td><td className="border border-slate-200 px-3 py-2">Chief Financial Officer</td><td className="border border-slate-200 px-3 py-2">最高財務責任者</td><td className="border border-slate-200 px-3 py-2">財務・資金</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CTO</td><td className="border border-slate-200 px-3 py-2">Chief Technology Officer</td><td className="border border-slate-200 px-3 py-2">最高技術責任者</td><td className="border border-slate-200 px-3 py-2">技術の方針・開発</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CIO</td><td className="border border-slate-200 px-3 py-2">Chief Information Officer</td><td className="border border-slate-200 px-3 py-2">最高情報責任者</td><td className="border border-slate-200 px-3 py-2">社内の情報システム</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CISO</td><td className="border border-slate-200 px-3 py-2">Chief Information Security Officer</td><td className="border border-slate-200 px-3 py-2">最高情報セキュリティ責任者</td><td className="border border-slate-200 px-3 py-2">情報セキュリティ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CHRO</td><td className="border border-slate-200 px-3 py-2">Chief Human Resources Officer</td><td className="border border-slate-200 px-3 py-2">最高人事責任者</td><td className="border border-slate-200 px-3 py-2">人事・組織</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CMO</td><td className="border border-slate-200 px-3 py-2">Chief Marketing Officer</td><td className="border border-slate-200 px-3 py-2">最高マーケティング責任者</td><td className="border border-slate-200 px-3 py-2">マーケティング</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CAIO</td><td className="border border-slate-200 px-3 py-2">Chief AI Officer</td><td className="border border-slate-200 px-3 py-2">最高AI責任者</td><td className="border border-slate-200 px-3 py-2">AIの導入・活用</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            CTOとCIOは混同されやすい役職です。一般に、CTOは製品やサービスに使う技術、CIOは社内の業務を支える情報システムを担当すると説明されますが、楽天グループのように1人が両方を兼ねる例もあります。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社法上の役員との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社法が定めているのは、取締役、代表取締役、執行役、代表執行役などです。当サイトでe-Gov法令検索の会社法の条文データを検索したところ、「最高経営責任者」「CEO」「執行役員」はいずれも0件でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">呼び名</th><th className="border border-slate-200 px-3 py-2 text-left">会社法の規定</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">代表取締役</td><td className="border border-slate-200 px-3 py-2">あり（349条・362条）</td><td className="border border-slate-200 px-3 py-2">会社の業務に関する一切の行為をする権限を持つ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">取締役</td><td className="border border-slate-200 px-3 py-2">あり（329条・362条）</td><td className="border border-slate-200 px-3 py-2">株主総会の決議で選任される。取締役会を構成する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">執行役</td><td className="border border-slate-200 px-3 py-2">あり（402条・418条）</td><td className="border border-slate-200 px-3 py-2">指名委員会等設置会社に置かれ、業務を執行する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">代表執行役</td><td className="border border-slate-200 px-3 py-2">あり（420条）</td><td className="border border-slate-200 px-3 py-2">執行役の中から取締役会が選定する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">執行役員</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">会社が任意に置く役職</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CxO</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">会社が任意に付ける役職名</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：会社法（e-Gov法令検索・2026年12月24日確認）をもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            そのため、実際の肩書では「代表取締役社長 兼 CEO」「執行役 兼 CHRO」のように、会社法上の地位や社内の役職とCxOが並べて書かれます。「執行役」と「執行役員」は1文字違いですが、会社法に規定があるのは「執行役」だけです。
          </p>
        </section>

        <section id="companies" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT関連4社のCxOを比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NEC、ソフトバンク、楽天グループ、ディー・エヌ・エー（DeNA）の公式な役員一覧から、本体の役職として記載されたCxOを当サイトで集計しました。子会社の役職は除いています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">会社</th><th className="border border-slate-200 px-3 py-2 text-right">種類の数</th><th className="border border-slate-200 px-3 py-2 text-left">記載されていたCxO</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">NEC</td><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2">CEO・CFO・COO・CGAO・CAIO・CHRO・CAXO・CSO・CRCO・CAO</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソフトバンク</td><td className="border border-slate-200 px-3 py-2 text-right">9</td><td className="border border-slate-200 px-3 py-2">CEO・CFO・COO・CIO・CNO・CTO・CISO・CRO・CHRO</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">楽天グループ</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2">COO・CCO・CMO・CFO・CIO・CTO・CAIDO・CCuO</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">DeNA</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">CEO・CFO</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の公式な役員一覧（NECは2026年10月1日現在、ソフトバンクは8月1日現在、楽天グループは4月1日現在、DeNAは基準日の記載がなく12月24日に確認）。楽天グループのCFOは「Vice Group CFO」の記載です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            重複を除くと19種類で、4社すべてにあったのはCFOだけでした。CEOとCOOは3社、CTO・CIO・CHROは2社です。残る13種類は1社だけで使われていました。楽天グループの三木谷浩史氏の肩書は「代表取締役会長兼社長 最高執行役員」で、一覧にCEOの表記はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            4社だけの比較のため、日本企業全体の傾向を示すものではありません。
          </p>
        </section>

        <section id="same" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ略称でも意味が異なる例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            4社の一覧には、一般的な用語集とは異なる意味で使われている略称がありました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">略称</th><th className="border border-slate-200 px-3 py-2 text-left">この会社での意味</th><th className="border border-slate-200 px-3 py-2 text-left">別の意味で使われる例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">CSO（NEC）</td><td className="border border-slate-200 px-3 py-2">チーフセキュリティオフィサー</td><td className="border border-slate-200 px-3 py-2">Chief Strategy Officer（戦略）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CCO（楽天グループ）</td><td className="border border-slate-200 px-3 py-2">Chief Compliance Officer</td><td className="border border-slate-200 px-3 py-2">Chief Customer Officer（顧客）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CAO（NEC）</td><td className="border border-slate-200 px-3 py-2">チーフオーディットオフィサー（監査）</td><td className="border border-slate-200 px-3 py-2">Chief Administrative Officer（管理）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CRO（ソフトバンク）</td><td className="border border-slate-200 px-3 py-2">チーフリスクオフィサー</td><td className="border border-slate-200 px-3 py-2">Chief Revenue Officer（収益）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、AIの担当でも、NECはCAIO（AI）とCAXO（AIトランスフォーメーション）の2つを置き、楽天グループはCAIDO（AIとデータ）としています。略称だけで判断せず、その会社の正式名称を確認することをお勧めします。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITに関わるCxOの設置状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省のサイバーセキュリティ経営ガイドライン Ver3.0は、経営者が、対策の責任者となる担当幹部（CISO等）に指示すべき「重要10項目」をまとめています。CISOという名称の設置そのものではなく、責任者を定めて指示することが求められています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIの責任者については、IPA「DX動向2026」に調査結果があります。AIを導入、試験利用または検討している企業に、導入・利活用を主導する体制を尋ねた結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">主導する人</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">IT部門の長</td><td className="border border-slate-200 px-3 py-2 text-right">46.0%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">経営層</td><td className="border border-slate-200 px-3 py-2 text-right">32.1%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">導入や利活用する現場の長</td><td className="border border-slate-200 px-3 py-2 text-right">27.5%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CAIO以外の専任者</td><td className="border border-slate-200 px-3 py-2 text-right">9.8%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CAIO（最高AI責任者）</td><td className="border border-slate-200 px-3 py-2 text-right">2.9%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「DX動向2026」図表3-23。各割合の合計は100%を超えます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            CAIOという役職名は広まりつつありますが、この調査では2.9%にとどまり、IT部門の長が担う企業が最も多い状況です。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアがCxOを目指す場合、CTO、CIO、CISOが主な候補になります。必要な経験は、技術の知識に加えて、予算、採用、経営層への説明などです。技術職からの移行は<Link href="/career/pm-to-cto/" className="text-blue-600 hover:underline">PMからCTO・VPoEへのキャリアパス</Link>で扱っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            CxO候補の求人に応募するときは、次の点を面接や条件通知の段階で確認すると、入社後の認識の違いを減らせます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>取締役や執行役員を兼ねるか、従業員としての雇用か</li>
            <li>決裁できる予算と採用の範囲</li>
            <li>報告先と、部下になる人数</li>
            <li>報酬の内訳（基本報酬・賞与・株式報酬）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            従業員として雇用されるのか、会社と委任の関係になるのかによって、労働基準法や雇用保険の扱いが変わる場合があります。契約書で確認してください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月24日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>会社法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/417AC0000000086" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/417AC0000000086</a></li>
            <li>NEC 役員一覧：<a href="https://group.nec/global/ja/about/corporate/executives/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://group.nec/global/ja/about/corporate/executives/</a></li>
            <li>ソフトバンク 役員一覧：<a href="https://www.softbank.jp/corp/aboutus/profile/officer/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.softbank.jp/corp/aboutus/profile/officer/</a></li>
            <li>楽天グループ 役員紹介：<a href="https://corp.rakuten.co.jp/about/management.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://corp.rakuten.co.jp/about/management.html</a></li>
            <li>DeNA 役員・グループエグゼクティブ：<a href="https://dena.com/jp/company/officer.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://dena.com/jp/company/officer.html</a></li>
            <li>IPA DX動向2026：<a href="https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2026.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2026.html</a></li>
            <li>経済産業省 サイバーセキュリティ経営ガイドラインと支援ツール：<a href="https://www.meti.go.jp/policy/netsecurity/mng_guide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/mng_guide.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "PMからCTO・VPoEへのキャリアパス", href: "/career/pm-to-cto/" },
              { name: "管理職とは", href: "/knowledge/kanrishoku/" },
              { name: "CSIRTとは", href: "/knowledge/csirt/" },
              { name: "DXとは", href: "/knowledge/dx/" },
              { name: "50代エンジニアの転職", href: "/age/50s/" },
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
