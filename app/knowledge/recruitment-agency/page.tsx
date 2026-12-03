import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "人材紹介会社とは｜職業安定法の定義・手数料の決まり・許可の確かめ方を一次情報で整理【2026年】";
const DESCRIPTION =
  "人材紹介会社とは、職業安定法上の有料職業紹介事業者を指します。職業紹介の定義、許可の要件と有効期間、手数料の決まり、許可番号の確かめ方を条文と厚生労働省資料で整理し、令和6年度の事業報告から事業所数と手数料の内訳を当サイトで集計しました。";
const URL = "/knowledge/recruitment-agency/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "職業安定法における人材紹介会社の定義" },
  { id: "scope", label: "人材紹介に当たる行為・当たらない行為" },
  { id: "license", label: "許可の要件と有効期間" },
  { id: "fee", label: "手数料の決まり（上限制・届出制）" },
  { id: "duties", label: "人材紹介会社に課されている主な義務" },
  { id: "data", label: "令和6年度の事業報告から見る人材紹介会社（当サイト集計）" },
  { id: "check", label: "許可番号と事業者情報の確かめ方" },
  { id: "related", label: "転職エージェントの使い方の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "人材紹介会社と転職エージェントは同じものですか？",
    a: "職業安定法には「転職エージェント」や「人材紹介会社」という用語はなく、法令上の名称は「有料職業紹介事業者」です（第32条の3第1項）。一般に転職エージェントと呼ばれるサービスの多くは、厚生労働大臣の許可を受けた有料職業紹介事業者として運営されています。サービスの呼び方にかかわらず、許可番号（「ユ」を含む番号）が示されているかで、有料職業紹介事業の許可を受けているかを確かめられます。",
  },
  {
    q: "人材紹介会社と人材派遣会社は何が違いますか？",
    a: "雇用関係を結ぶ相手が異なります。職業紹介は、求人者と求職者の間の雇用関係の成立をあっせんするもので、紹介により就職した人は求人企業に直接雇用されます（職業安定法第4条第1項）。一方、労働者派遣は、派遣元が自ら雇用する労働者を派遣先の指揮命令のもとで働かせるもので、雇用関係は派遣元との間にあります（労働者派遣法第2条第1号、業務運営要領 第1の4(1)）。労働者派遣事業は労働者派遣法にもとづく別の許可制です。",
  },
  {
    q: "人材紹介会社を利用すると、求職者に費用はかかりますか？",
    a: "職業安定法第32条の3第2項は、有料職業紹介事業者が求職者から手数料を徴収することを原則として禁止しています。例外は職業安定法施行規則第20条第2項に定める芸能家・モデルと、年収700万円を超える職業に就職した経営管理者・科学技術者・熟練技能者に限られます。例外の内容と令和6年度の実際の徴収額は「転職エージェントに相談だけはできる？」の記事で詳しくご説明しています。",
  },
  {
    q: "人材紹介会社の許可番号はどのように読めばよいですか？",
    a: "厚生労働省「職業紹介事業の業務運営要領」によると、許可番号は都道府県を示す番号（2桁）、事業の種類を示す記号、事業主の一連番号（6桁）で構成されています。有料職業紹介事業の記号は「ユ」、無料職業紹介事業は「ム」です。たとえば「01－ユ－300005」の場合、「01」が北海道、「ユ」が有料職業紹介事業を示します。番号は厚生労働省の「人材サービス総合サイト」で検索できます。",
  },
  {
    q: "紹介で入社した会社をすぐに辞めた場合、求職者がお金を返す必要はありますか？",
    a: "職業安定法施行規則第24条の5が定める「返戻金制度」は、紹介により就職した人が早期に離職した場合などに、人材紹介会社が「当該者を紹介した雇用主から徴収すべき手数料の全部又は一部を返戻する制度」です。人材紹介会社と求人企業の間の手数料の取扱いであり、求職者が返金する制度ではありません。指針（第6の5）は、有料職業紹介事業者が返戻金制度を設けることを「望ましい」としており、設けるかどうかや内容は事業者ごとに異なります。",
  },
  {
    q: "企業や人材紹介会社から届くスカウトも、職業紹介に当たりますか？",
    a: "業務運営要領は、求人者に紹介するため求職者を探索したうえで就職を勧奨し、応じて求職の申込みをした人をあっせんする「いわゆるスカウト行為」を事業として行う場合は、職業紹介事業の許可等が必要であるとしています。ただし、求人企業が自社の採用のために直接連絡する場合は、職業安定法上は「労働者の募集」として扱われます（第4条第5項）。スカウトの送り主が人材紹介会社か求人企業かを確認すると、その後の手続きの違いを把握しやすくなります。",
  },
];

const definitionRows = [
  {
    term: "職業紹介（第4条第1項）",
    text: "「求人及び求職の申込みを受け、求人者と求職者との間における雇用関係の成立をあつせんすることをいう。」",
  },
  {
    term: "無料の職業紹介（第4条第2項）",
    text: "「職業紹介に関し、いかなる名義でも、その手数料又は報酬を受けないで行う職業紹介をいう。」",
  },
  {
    term: "有料の職業紹介（第4条第3項）",
    text: "「無料の職業紹介以外の職業紹介をいう。」",
  },
  {
    term: "有料職業紹介事業の許可（第30条第1項）",
    text: "「有料の職業紹介事業を行おうとする者は、厚生労働大臣の許可を受けなければならない。」",
  },
  {
    term: "有料職業紹介事業者（第32条の3第1項）",
    text: "「第三十条第一項の許可を受けた者（以下「有料職業紹介事業者」という。）」",
  },
];

const licenseRows = [
  { item: "許可を出す者", value: "厚生労働大臣（許可にあたり、あらかじめ労働政策審議会の意見を聴く）", src: "法第30条第1項・第5項" },
  { item: "申請書の主な記載事項", value: "名称・住所、役員、事業所の名称・所在地、職業紹介責任者の氏名・住所など。事業所ごとの事業計画書を添付", src: "法第30条第2項・第3項" },
  { item: "財産的基礎", value: "基準資産額が「500万円に…事業所の数を乗じて得た額以上」。自己名義の現金・預貯金が「150万円に…事業所の数から１を減じた数に60万円を乗じた額を加えて得た額以上」", src: "業務運営要領 第3 2(有料職業紹介事業許可基準)1" },
  { item: "許可の有効期間", value: "新規許可は3年、更新後は5年", src: "法第32条の6第1項・第5項" },
  { item: "許可証", value: "事業所ごとに備え付け、関係者から請求があったときは提示する", src: "法第32条の4第2項" },
  { item: "紹介できない職業", value: "港湾運送業務、建設業務など、厚生労働省令で定める職業", src: "法第32条の11第1項" },
  { item: "無許可で事業を行った場合", value: "「一年以下の拘禁刑又は百万円以下の罰金」", src: "法第64条第1号" },
];

const feeTypeRows = [
  {
    type: "上限制手数料（紹介手数料）",
    rule: "厚生労働省令（施行規則別表）で最高額が決まっている。支払われた賃金額の11％（免税事業者は10.3％）。期間の定めのない雇用で6か月を超えて雇用された場合は、6か月間の賃金の11％と、臨時・3か月超ごとの賃金を除いた額の14.8％（免税事業者は13.9％）のいずれか大きい額",
    who: "求人者または関係雇用主",
  },
  {
    type: "求人受付手数料",
    rule: "求人の申込み1件につき710円（免税事業者は660円）が上限。上限制手数料と組み合わせて徴収するもので、届出制手数料との組み合わせは想定されていない",
    who: "求人者",
  },
  {
    type: "届出制手数料",
    rule: "あらかじめ厚生労働大臣に届け出た手数料表にもとづいて徴収する。手数料表は「役務の種類ごとに、当該役務に対する手数料の額及び当該手数料を負担すべき者が明らかとなる方法」で作成する。不当な差別的取扱いや、内容が不明確で著しく不当な場合は変更命令の対象",
    who: "手数料表に定める者",
  },
  {
    type: "求職者手数料（例外）",
    rule: "芸能家・モデル、年収700万円を超える職業に紹介した経営管理者・科学技術者・熟練技能者に限り、就職後6か月以内に支払われた賃金の11％（免税事業者は10.3％）以下",
    who: "求職者",
  },
];

const dutyRows = [
  {
    art: "第32条の13・施行規則第24条の5（明示）",
    gist: "取扱職種の範囲等、手数料に関する事項、苦情の処理に関する事項、個人情報の取扱い、返戻金制度に関する事項を、求職の申込みの受理後速やかに明示する",
  },
  {
    art: "施行規則第24条の5第4項（情報の提供）",
    gist: "手数料表、返戻金制度に関する事項を記載した書面、業務の運営に関する規程を、事業所内の掲示やインターネットなどで公開する",
  },
  {
    art: "第32条の15（帳簿の備付け）",
    gist: "厚生労働省令で定める帳簿書類を作成し、事業所に備えて置く",
  },
  {
    art: "第32条の16第1項・第2項（事業報告）",
    gist: "事業所ごとの事業報告書（求職者の数、手数料の額など）を作成し、厚生労働大臣に提出する。施行規則第24条の8第1項で毎年4月30日までと定められている",
  },
  {
    art: "第32条の16第3項・施行規則第24条の8第3項（実績の情報提供）",
    gist: "就職者の数、無期雇用就職者のうち6か月以内に離職した人の数、手数料に関する事項（取扱職種ごとの平均手数料率の実績を含む）、返戻金制度に関する事項を、インターネットで提供する",
  },
  {
    art: "指針 第6の5（早期離職等）",
    gist: "紹介により無期雇用で就職した人に対し、就職した日から2年間は転職の勧奨を行ってはならない。返戻金制度を設けることが望ましい",
  },
];

const summaryRows = [
  { item: "事業報告を提出した有料職業紹介事業所", value: "30,561事業所", note: "厚生労働省の公表値" },
  { item: "うち就職実績のあった事業所", value: "13,946事業所（45.6％）", note: "割合は当サイト算出" },
  { item: "就職実績のなかった事業所", value: "16,615事業所（54.4％）", note: "30,561−13,946で当サイト算出" },
  { item: "新規求職申込件数（有料）", value: "55,250,115件", note: "複数の事業者の利用による重複計上を含む" },
  { item: "求人数（常用求人・有料）", value: "16,810,164人", note: "重複計上を含む" },
  { item: "常用就職件数（有料）", value: "888,993件", note: "厚生労働省の公表値" },
  { item: "民営職業紹介の常用就職に占める有料職業紹介の割合", value: "96.6％", note: "888,993÷（888,993＋無料31,242）で当サイト算出" },
  { item: "就職実績のあった事業所1か所あたりの常用就職件数", value: "約63.7件", note: "888,993÷13,946で当サイト算出（平均値）" },
];

const feeSplitRows = [
  { item: "届出制手数料", value: "約9,808億円（980,821,781千円）", share: "99.7％" },
  { item: "上限制手数料・受付手数料・求職者紹介手数料の小計", value: "約26億円（2,632,376千円）", share: "0.3％" },
  { item: "うち上限制手数料", value: "約18億円（1,804,568千円）", share: "0.2％" },
  { item: "手数料合計", value: "約9,835億円（983,454,157千円）", share: "100％" },
];

const feeTrendRows = [
  { year: "令和2年度", value: "約5,240億円（523,976,662千円）" },
  { year: "令和3年度", value: "約6,315億円（631,501,820千円）" },
  { year: "令和4年度", value: "約7,703億円（770,288,262千円）" },
  { year: "令和5年度", value: "約8,362億円（836,218,148千円）" },
  { year: "令和6年度", value: "約9,835億円（983,454,157千円）" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function RecruitmentAgencyPage() {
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
          { name: "人材紹介会社とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          人材紹介会社とは｜職業安定法の定義・手数料の決まり・許可の確かめ方を一次情報で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月4日 | 公式資料の確認日: 2026年12月4日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】人材紹介会社とは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>人材紹介会社とは、職業安定法で「有料職業紹介事業者」と定められている事業者のことです。求人企業と求職者の間に立って雇用関係の成立をあっせんし、厚生労働大臣の許可を受けて、主に採用した企業から手数料を受け取って事業を行っています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・定義：「職業紹介」は「求人及び求職の申込みを受け、求人者と求職者との間における雇用関係の成立をあつせんすること」です（職業安定法第4条第1項）。手数料や報酬を受けて行うものが「有料の職業紹介」です</li>
              <li>・許可：有料の職業紹介事業には厚生労働大臣の許可が必要で（第30条第1項）、有効期間は新規3年・更新後5年です（第32条の6）。無許可で行うと罰則があります（第64条）</li>
              <li>・手数料：省令で上限が決まった「上限制手数料」と、届け出た手数料表による「届出制手数料」の2種類があります。令和6年度の手数料合計約9,835億円のうち、99.7％が届出制手数料でした（厚生労働省の集計から当サイト算出）</li>
              <li>・確かめ方：許可番号は「01－ユ－300005」（業務運営要領の例）のような形式で、「ユ」が有料職業紹介事業を示します。厚生労働省の「人材サービス総合サイト」で検索できます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職エージェントや人材紹介会社を利用する前に、「人材紹介会社とは法律上どのような事業者なのか」「なぜ求職者は無料で利用できるのか」「信頼できる事業者かをどう確かめるのか」を知っておきたい方に向けて、本記事では法令と公的資料にもとづいてご説明します。職業安定法と同法施行規則の現行の条文をe-Gov法令APIで取得し、厚生労働省の「職業紹介事業の業務運営要領」と「令和6年度職業紹介事業報告書の集計結果（速報）」をあわせて確認しました。事業所数と手数料の内訳は、報告書の表から当サイトで集計しています。
        </p>

        <DataNote
          surveyedAt="2026年12月4日"
          sources={["職業安定法・職業安定法施行規則（e-Gov法令API）", "厚生労働省「職業紹介事業の業務運営要領」（令和8年10月1日適用）", "厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」", "厚生労働省職業安定局「人材サービス総合サイト」"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業安定法における人材紹介会社の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「人材紹介会社」は法令上の用語ではありません。職業安定法では、人材紹介にあたる行為を「職業紹介」、手数料や報酬を受けて行う職業紹介を「有料の職業紹介」、その事業の許可を受けた者を「有料職業紹介事業者」と定めています。関係する条文は次のとおりです（e-Gov法令API、2026年12月4日取得）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用語（条文）</th>
                  <th className={th}>条文の文言</th>
                </tr>
              </thead>
              <tbody>
                {definitionRows.map((r) => (
                  <tr key={r.term}>
                    <td className={`${td} font-medium whitespace-nowrap`}>{r.term}</td>
                    <td className={td}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：職業安定法（昭和22年法律第141号）第4条第1項〜第3項、第30条第1項、第32条の3第1項（e-Gov法令API、令和8年4月1日施行の現行版、2026年12月4日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            厚生労働省の「職業紹介事業の業務運営要領」は、条文の「あっせん」を「求人者と求職者との間をとりもって雇用関係の成立が円滑に行われるように第三者として世話すること」と説明しています。また、有料職業紹介事業を「営利を目的とするか否かにかかわらず、職業紹介に関し、対価を徴収して行う職業紹介事業」としています。
          </p>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「職業紹介事業の業務運営要領」第1 職業紹介事業の概要 1(1)・2(1)（p.1〜2）。</p>
          <p className="text-slate-600 leading-relaxed">
            このように、人材紹介会社は「求人を紹介する会社」というだけでなく、国の許可を受け、雇用関係の成立のあっせんを対価を受けて行う事業者として法律上の位置づけが定められています。転職サイトやハローワークとの使い分けは<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトとエージェントの違い</Link>と<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>でご説明しています。
          </p>
        </section>

        <section id="scope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">人材紹介に当たる行為・当たらない行為</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法は、職業紹介のほかに「労働者の募集」「募集情報等提供」「労働者供給」をそれぞれ別に定義しています。業務運営要領の第1にある説明を、求職者から見た違いに絞って当サイトで整理しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>スカウト</strong>：求職者を探索して就職を勧奨し、応じて求職の申込みをした人をあっせんする「いわゆるスカウト行為」を事業として行う場合は、職業紹介事業に含まれ、許可等が必要とされています（第1の1(2)ロ）</li>
            <li><strong>求人サイト（募集情報等提供）</strong>：求人情報や求職者情報を提供する事業は「募集情報等提供」です（法第4条第6項）。ただし、事業者の判断で選別した相手にだけ情報を提供する、相手に応じて情報を加工する、やり取りを加工して中継する、のいずれかを事業として行う場合は、判断が「人工知能関連技術（AI）を活用したものを含む」電子情報処理組織で自動的に行われているかどうかにかかわらず、職業紹介事業の許可等が必要とされています（第1の4(4)ロ）</li>
            <li><strong>労働者派遣</strong>：派遣元が自ら雇用する労働者を派遣先の指揮命令のもとで働かせるもので、雇用関係は派遣元との間にあります。職業紹介とは異なり、労働者派遣法にもとづく別の許可制です（第1の4(1)）</li>
            <li><strong>求人企業による直接の募集</strong>：企業が自ら、または他人に委託して労働者となろうとする者に被用者となることを勧誘することは「労働者の募集」で、文書募集と直接募集は原則として自由に行うことができるとされています（法第4条第5項、第1の4(3)）</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：職業安定法第4条第5項・第6項、厚生労働省「職業紹介事業の業務運営要領」第1 職業紹介事業の概要 1(2)・4（p.1〜4）。</p>
          <p className="text-slate-600 leading-relaxed">
            つまり、「人材紹介会社」と名乗っているかどうかではなく、実際にあっせんを行っているかどうかで、職業紹介事業の許可が必要かが判断されます。スカウト型のサービスを利用する際は、送り主が人材紹介会社か求人企業かを確かめておくと、手数料の明示などの扱いの違いを把握しやすくなります。
          </p>
        </section>

        <section id="license" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">許可の要件と有効期間</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有料職業紹介事業の許可に関する主な定めを、条文と業務運営要領の許可基準から当サイトで抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>定められている内容</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                {licenseRows.map((r) => (
                  <tr key={r.item}>
                    <td className={`${td} font-medium`}>{r.item}</td>
                    <td className={td}>{r.value}</td>
                    <td className={td}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：職業安定法第30条・第32条・第32条の4・第32条の6・第32条の11・第64条（e-Gov法令API、2026年12月4日取得）、厚生労働省「職業紹介事業の業務運営要領」第3 許可基準 2 有料職業紹介事業の許可基準。表の整理は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            許可基準には、財産的基礎のほか、個人情報を適正に管理する体制や、プライバシーを保護して求職者に対応できる事業所の構造なども含まれています。また、法第32条は、一定の刑に処せられてから5年を経過しない者や、許可を取り消されてから5年を経過しない者などには許可をしてはならないと定めています。許可は一度受ければ終わりではなく、新規許可から3年、その後は5年ごとに更新を受ける必要があります。
          </p>
        </section>

        <section id="fee" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手数料の決まり（上限制・届出制）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法第32条の3第1項は、有料職業紹介事業者が受け取れる手数料を、「厚生労働省令で定める種類及び額の手数料」（第1号）と、「あらかじめ厚生労働大臣に届け出た手数料表」にもとづく手数料（第2号）に限っています。前者が上限制手数料、後者が届出制手数料と呼ばれています。業務運営要領は、1つの事業者が取扱分野に応じて両者を併用することは差し支えないが、「同一の者に対して併用して徴収することはできない」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>手数料の種類</th>
                  <th className={th}>決まり</th>
                  <th className={th}>支払う者</th>
                </tr>
              </thead>
              <tbody>
                {feeTypeRows.map((r) => (
                  <tr key={r.type}>
                    <td className={`${td} font-medium`}>{r.type}</td>
                    <td className={td}>{r.rule}</td>
                    <td className={td}>{r.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：職業安定法第32条の3、職業安定法施行規則第20条・別表（第20条関係）（e-Gov法令API、令和8年10月1日施行の現行版、2026年12月4日取得）、厚生労働省「職業紹介事業の業務運営要領」第6 手数料 1（p.75〜77）。表の整理は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            届出制手数料には法令上の上限額がなく、手数料表の額は事業者ごとに異なります。その代わり、手数料表は負担する者と額が明らかになる方法で作成することが求められ、内容が不明確で著しく不当な場合などには、厚生労働大臣（都道府県労働局長に権限委任）が変更を命じることができます（法第32条の3第4項、業務運営要領 第6 1(4)ハ・ニ）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            求職者からの手数料は第32条の3第2項で原則として禁止されており、例外は上の表の最下行に限られます。例外の詳しい要件と、令和6年度に求職者から実際に徴収された額は<Link href="/knowledge/agent-consult-only/" className="text-blue-600 hover:underline">転職エージェントに相談だけはできる？</Link>でご紹介しています。
          </p>
        </section>

        <section id="duties" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">人材紹介会社に課されている主な義務</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            許可を受けた後も、人材紹介会社には情報の明示や報告などの義務があります。求職者が確認できる情報に関係するものを中心に、当サイトで抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>定められている内容（要旨）</th>
                </tr>
              </thead>
              <tbody>
                {dutyRows.map((r) => (
                  <tr key={r.art}>
                    <td className={`${td} font-medium`}>{r.art}</td>
                    <td className={td}>{r.gist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：職業安定法第32条の13・第32条の15・第32条の16、職業安定法施行規則第24条の5・第24条の8（e-Gov法令API、2026年12月4日取得）、厚生労働省「職業紹介事業の業務運営要領」第9 職業紹介事業の運営（p.117・p.122・p.135）。要旨は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            このうち返戻金制度について、施行規則第24条の5第1項第2号は「その紹介により就職した者が早期に離職したことその他これに準ずる事由があつた場合に、当該者を紹介した雇用主から徴収すべき手数料の全部又は一部を返戻する制度その他これに準ずる制度」と定めています。人材紹介会社と求人企業の間の制度であり、求職者が費用を返す制度ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            業務運営要領は、職業紹介事業者が「他の職業紹介機関を利用しないことを条件として職業紹介サービスを行ってはならない」ともしています（第9の8）。複数の人材紹介会社を併用する際の進め方は<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link>でご説明しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">令和6年度の事業報告から見る人材紹介会社（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            法第32条の16にもとづいて提出された事業報告は、厚生労働省が毎年集計して公表しています。「令和6年度職業紹介事業報告書の集計結果（速報）」（2026年3月31日公表）から、有料職業紹介事業の全体像を示す値を当サイトで抜き出し、割合を算出しました。
          </p>
          <h3 className="font-bold text-slate-800 mb-2">事業所数と就職件数</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（令和6年度・有料職業紹介事業）</th>
                  <th className={`${th} text-right`}>値</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right whitespace-nowrap`}>{r.value}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」概要（p.1〜2）。「常用」は4か月以上の期間を定めた雇用または期間の定めのない雇用です。集計方法：概要に記載された有料・無料の各値と事業所数を転記し、割合と平均を算出しました（2026年12月4日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-6">
            事業報告を提出した有料職業紹介事業所のうち、令和6年度に就職実績があったのは45.6％で、半数を超える事業所は就職実績がありませんでした。許可を受けている事業所の数と、実際に紹介で就職者を出している事業所の数には大きな差があります。報告書の値からは事業所ごとの規模の分布は分からないため、1か所あたり約63.7件という値は大規模な事業所を含む平均であり、一般的な事業所の規模を示すものではない点にご留意ください。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">手数料の種類別の内訳</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>手数料の種類（令和6年度・民営職業紹介事業）</th>
                  <th className={`${th} text-right`}>金額</th>
                  <th className={`${th} text-right`}>構成比（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {feeSplitRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right`}>{r.value}</td>
                    <td className={`${td} text-right`}>{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同報告書 4．手数料徴収状況（1）手数料徴収状況（令和6年度）合計行（p.16）。構成比は各列の合計÷手数料合計で当サイト算出。億円表記は千円単位の値を当サイトで換算・四捨五入しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-6">
            手数料の99.7％は届出制手数料で、省令で上限が定められた上限制手数料は0.2％にとどまりました。情報処理・通信技術者（ソフトウェア開発・ソフトウェア開発を除くの合計）に限っても、手数料約1,040億円（103,984,497千円）のうち届出制手数料が99.7％（103,684,852千円）で、全体と同じ傾向です（同表から当サイト算出）。エンジニアの転職で利用される人材紹介会社の手数料は、ほとんどが各社の届け出た手数料表にもとづくものと考えられます。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">手数料合計の推移</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年度</th>
                  <th className={`${th} text-right`}>手数料合計（民営職業紹介事業）</th>
                </tr>
              </thead>
              <tbody>
                {feeTrendRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={`${td} text-right`}>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同報告書 4．（2）手数料徴収状況の年度別推移（p.17）。億円表記は当サイトで換算・四捨五入しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            手数料合計は令和2年度から令和6年度の4年間で約1.88倍になりました（当サイト算出）。同じ報告書の概要では、令和6年度の常用就職1件あたりの手数料は約103万円で、対前年度比10.9％増とされています。ただし、これらは全職業の合計であり、個別の人材紹介会社の手数料率を示すものではありません。各社の取扱職種ごとの平均手数料率は、次の節でご説明する人材サービス総合サイトで確認できる仕組みになっています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">許可番号と事業者情報の確かめ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務運営要領によると、許可番号は「都道府県を示す番号（２桁）、事業の種類を示す記号、事業主の一連番号（６桁）」で構成されています。有料職業紹介事業の記号は「ユ」、無料職業紹介事業は「ム」、特別の法人が届出により行う無料職業紹介事業は「特」です。業務運営要領は、許可番号等の付与の有無を「都道府県労働局や「人材サービス総合サイト」において確認することができる」としています（第1の2(3)、p.2）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは2026年12月4日に、厚生労働省職業安定局の「人材サービス総合サイト」の職業紹介事業の検索画面を開き、次の検索項目があることを確認しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>都道府県（必須入力）</li>
            <li>許可・届出受理番号（2桁−記号−6桁。記号は「ユ」「ム」「特」「地」から選択）</li>
            <li>事業主名称（本社など）・事業所名称（支店など）の部分一致検索</li>
            <li>区分（有料職業紹介事業・無料職業紹介事業）</li>
            <li>優良事業者（職業紹介優良事業者、医療・介護・保育分野における適正な有料職業紹介事業者）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            検索画面では、登録されている文字と異なる文字（全角・半角、大文字・小文字など）では検索できない旨が案内されていました。会社名で見つからない場合は、名称の一部や許可番号で検索すると確かめやすくなります。なお、当サイトでは個別の事業者の検索結果までは確認していません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            人材サービス総合サイトには、法第32条の16第3項にもとづき、各社の就職者数、無期雇用就職者のうち6か月以内に離職した人の数、手数料に関する事項、返戻金制度に関する事項が掲載されることになっています（業務運営要領 第9の6、p.122）。また、厚生労働省は「優良な職業紹介事業主を育成していくため、基準に沿った取組を行う事業者を職業紹介優良事業者として認定します」として職業紹介優良事業者認定制度を設けており、認定事業者は同サイトの検索条件でも絞り込めます。ただし、認定を受けていないことは許可がないことを意味しません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            人材紹介会社を選ぶ際の比較の観点は<Link href="/knowledge/how-to-choose/" className="text-blue-600 hover:underline">IT転職エージェントの選び方</Link>でご紹介しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職エージェントの使い方の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、人材紹介会社の法律上の定義と制度に絞ってご説明しました。実際の利用方法については、次の記事で目的別に扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>転職サイトとの違いと使い分け：<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトとエージェントの違い</Link></li>
            <li>サービスの選び方：<Link href="/knowledge/how-to-choose/" className="text-blue-600 hover:underline">IT転職エージェントの選び方</Link></li>
            <li>転職を決めていない段階での相談と費用：<Link href="/knowledge/agent-consult-only/" className="text-blue-600 hover:underline">転職エージェントに相談だけはできる？</Link></li>
            <li>複数社の使い分けと管理：<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link></li>
            <li>公的な職業紹介：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月4日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>職業安定法（昭和22年法律第141号）（e-Gov法令検索）：https://laws.e-gov.go.jp/law/322AC0000000141</li>
            <li>同（e-Gov法令API）：https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141</li>
            <li>職業安定法施行規則（昭和22年労働省令第12号）（e-Gov法令検索）：https://laws.e-gov.go.jp/law/322M40002000012</li>
            <li>同（e-Gov法令API）：https://laws.e-gov.go.jp/api/2/law_data/322M40002000012</li>
            <li>厚生労働省「令和８年１０月１日から適用される職業紹介事業の業務運営要領」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000172486.html</li>
            <li>同 第１ 職業紹介事業の概要：https://www.mhlw.go.jp/content/11600000/001749103.pdf</li>
            <li>同 第３ 許可基準：https://www.mhlw.go.jp/content/11600000/001681211.pdf</li>
            <li>同 第６ 手数料：https://www.mhlw.go.jp/content/11650000/001497513.pdf</li>
            <li>同 第９ 職業紹介事業の運営：https://www.mhlw.go.jp/content/11600000/001681217.pdf</li>
            <li>厚生労働省「令和６年度職業紹介事業報告書の集計結果（速報）」（2026年3月31日）：https://www.mhlw.go.jp/content/11600000/001683019.pdf</li>
            <li>厚生労働省「民間人材サービス事業者の育成等」（職業紹介優良事業者認定制度）：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000045159.html</li>
            <li>厚生労働省職業安定局「人材サービス総合サイト」：https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&amp;screenId=GICB101010</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "転職サイトとエージェントの違い", href: "/knowledge/site-vs-agent/" },
              { name: "IT転職エージェントの選び方", href: "/knowledge/how-to-choose/" },
              { name: "転職エージェントに相談だけはできる？", href: "/knowledge/agent-consult-only/" },
              { name: "転職エージェントの複数併用", href: "/knowledge/multiple-agents/" },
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
