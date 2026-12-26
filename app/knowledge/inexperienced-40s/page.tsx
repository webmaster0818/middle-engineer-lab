import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "40代未経験の転職はできる？職種別「経験0年」の賃金とIT職の入口を公的統計で確認【2026年】";
const DESCRIPTION =
  "40代から未経験の職種へ転職できるのかを、厚生労働省の統計で確認しました。職種を変えた人の割合と移り先、40代・経験0年の賃金の職種別比較、正社員にあたる働き方の割合、IT職の入口、45歳で変わる支援制度をまとめています。";
const URL = "/knowledge/inexperienced-40s/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "move", label: "40代の転職者数と、職種を変えた人の移り先" },
  { id: "change", label: "転職後の賃金と雇用形態（40代前半・後半）" },
  { id: "wage", label: "40代・経験0年の賃金を職種別に比較（当サイト集計）" },
  { id: "entry", label: "経験0年の人が多い職種と求人の状況" },
  { id: "it", label: "40代未経験からIT職へ移る場合" },
  { id: "support", label: "使える制度と年齢の要件" },
  { id: "law", label: "求人の年齢制限に関する法律の決まり" },
  { id: "limit", label: "統計で言えること・言えないこと" },
  { id: "steps", label: "検討の進め方（当サイトの整理）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thR = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdR = "border border-slate-200 px-3 py-2 text-right";
const link = "text-blue-600 hover:underline";

// 令和7年雇用動向調査 第19-1表（40〜44歳＋45〜49歳、男女計、単位：万人）
const moves = [
  { to: "事務", all: "24.2", other: "7.1", rate: "29.4％", from: "サービス、販売" },
  { to: "サービス職業", all: "16.2", other: "5.3", rate: "32.7％", from: "販売、事務" },
  { to: "専門的・技術的職業（IT職を含む）", all: "17.6", other: "3.2", rate: "18.3％", from: "サービス、管理的職業" },
  { to: "生産工程", all: "7.0", other: "2.6", rate: "37.4％", from: "サービス、専門的・技術的職業" },
  { to: "運搬・清掃・包装等", all: "3.2", other: "2.1", rate: "65.2％", from: "事務、サービス" },
  { to: "販売", all: "5.6", other: "2.1", rate: "37.2％", from: "サービス、輸送・機械運転" },
  { to: "管理的職業", all: "5.3", other: "1.9", rate: "35.2％", from: "専門的・技術的職業、サービス" },
  { to: "輸送・機械運転", all: "2.9", other: "1.4", rate: "49.3％", from: "サービス、生産工程" },
];

// 令和7年賃金構造基本統計調査（職種）第10表（40〜44歳と45〜49歳を労働者数で加重平均）
const wages = [
  { job: "庶務・人事事務員", n: "14,830", zero: "31.0", all: "33.8", ratio: "91.6％" },
  { job: "総合事務員", n: "13,790", zero: "31.5", all: "35.4", ratio: "89.1％" },
  { job: "営業・販売事務従事者", n: "13,220", zero: "31.3", all: "34.9", ratio: "89.9％" },
  { job: "介護職員（医療・福祉施設等）", n: "10,290", zero: "23.6", all: "27.7", ratio: "85.4％" },
  { job: "販売店員", n: "8,970", zero: "24.4", all: "28.7", ratio: "85.1％" },
  { job: "会計事務従事者", n: "7,590", zero: "34.3", all: "34.4", ratio: "99.7％" },
  { job: "企画事務員", n: "7,130", zero: "44.4", all: "45.9", ratio: "96.7％" },
  { job: "自動車組立従事者", n: "6,890", zero: "32.2", all: "35.2", ratio: "91.5％" },
  { job: "保険営業職業従事者", n: "6,300", zero: "25.5", all: "41.4", ratio: "61.8％" },
  { job: "食料品・飲料・たばこ製造従事者", n: "6,230", zero: "23.8", all: "28.3", ratio: "84.2％" },
  { job: "営業用貨物自動車運転者（大型車を除く）", n: "6,180", zero: "27.8", all: "30.0", ratio: "92.7％" },
  { job: "看護師", n: "5,730", zero: "28.2", all: "34.9", ratio: "80.7％" },
];

const itWages = [
  { job: "ソフトウェア作成者", n: "1,620", zero: "38.5", all: "41.9", ratio: "91.8％" },
  { job: "その他の情報処理・通信技術者", n: "3,430", zero: "42.7", all: "42.3", ratio: "101.1％" },
  { job: "システムコンサルタント・設計者", n: "620", zero: "64.3", all: "64.9", ratio: "99.1％" },
];

const itAges = [
  { age: "20〜24歳", it: "39.5％", itN: "53,480", all: "32.5％" },
  { age: "25〜29歳", it: "12.7％", itN: "33,320", all: "12.1％" },
  { age: "30〜34歳", it: "9.4％", itN: "17,530", all: "8.1％" },
  { age: "35〜39歳", it: "5.6％", itN: "7,400", all: "6.1％" },
  { age: "40〜44歳", it: "2.0％", itN: "2,630", all: "5.0％" },
  { age: "45〜49歳", it: "2.5％", itN: "3,040", all: "4.2％" },
];

const jobs = [
  { job: "建設・採掘従事者", ratio: "6.26倍", rate: "42.6％" },
  { job: "介護サービス職業従事者", ratio: "3.62倍", rate: "43.0％" },
  { job: "自動車運転従事者", ratio: "2.85倍", rate: "41.4％" },
  { job: "営業職業従事者", ratio: "2.21倍", rate: "12.2％" },
  { job: "生産工程従事者", ratio: "1.89倍", rate: "32.3％" },
  { job: "情報処理・通信技術者", ratio: "1.51倍", rate: "5.2％" },
  { job: "一般事務従事者", ratio: "0.30倍", rate: "13.6％" },
  { job: "職業計", ratio: "1.24倍", rate: "23.4％" },
];

const training = [
  { field: "全分野の合計", a: "80.5％", b: "77.2％", all: "76.7％" },
  { field: "IT分野", a: "69.7％", b: "68.5％", all: "70.9％" },
  { field: "営業・販売・事務分野", a: "76.3％", b: "72.7％", all: "71.2％" },
  { field: "介護・医療・福祉分野", a: "90.0％", b: "84.3％", all: "84.4％" },
  { field: "電気関連分野", a: "85.3％", b: "83.7％", all: "85.1％" },
  { field: "建設関連分野", a: "88.2％", b: "88.1％", all: "84.9％" },
];

const faqs = [
  {
    q: "40代・未経験から正社員になることはできますか？",
    a: "公的統計では「未経験で正社員になった40代」の人数は区分されていません。参考になる数値として、令和7年雇用動向調査では、40代の転職入職者95.1万人のうち48.9万人（51.5％）が、期間の定めのない一般労働者（フルタイム）として入職しています（当サイト集計）。この人数には同じ職種への転職者も含まれます。求人票では、雇用形態と契約期間の定めの有無を必ず確認してください。",
  },
  {
    q: "40代で未経験の職種に移ると、賃金は下がりますか？",
    a: "職種を変えたかどうか別に賃金の変化を示した表は、今回確認した公的統計にはありません。職種ごとの水準で見ると、40代で経験年数0年の人の所定内給与額は、同じ職種で働く40代全体の約9割でした（令和7年賃金構造基本統計調査から当サイト算出、管理的職業を除く）。前職の賃金が移る先の職種の水準より高い場合は、下がる幅が大きくなる可能性があります。",
  },
  {
    q: "40代未経験からIT職に転職できますか？",
    a: "可能性はありますが、統計上の人数は限られます。令和7年賃金構造基本統計調査では、IT3職種で働く40代約25.2万人のうち経験年数0年の人は約5,700人（2.3％）で、全職種の4.5％を下回りました（当サイト集計）。この中には、近い職種から移った人も含まれると考えられます。前職の業務知識を活かせる職種や、公的職業訓練のIT分野を経由する方法をあわせて検討することをおすすめします。",
  },
  {
    q: "40代前半と後半で違いはありますか？",
    a: "あります。令和7年雇用動向調査では、転職で賃金が増えた人の割合から減った人の割合を引いた差は、40〜44歳が17.5ポイント、45〜49歳が11.0ポイントでした。制度面では、専門実践教育訓練を受講する失業中の方への教育訓練支援給付金に「受講開始時に45歳未満」という要件があります。",
  },
  {
    q: "求人票に年齢制限がなければ、40代でも同じように選考されますか？",
    a: "募集・採用で年齢にかかわりなく均等な機会を与えることは、労働施策総合推進法第9条で事業主に義務づけられています。ただし、実際の選考で年齢がどの程度影響しているかを示す公的統計は、本記事で使用した資料にはありません。応募先の採用実績は、面接や紹介担当者を通じて確認することをおすすめします。",
  },
  {
    q: "40代で資格を取れば、未経験でも採用されますか？",
    a: "資格の取得だけで採用が決まるとは限りません。資格の有無別の採用率は、本記事で使用した資料にはありません。参考として、公共職業訓練の就職率は分野によって差があり、40〜44歳ではIT分野が69.7％、介護・医療・福祉分野が90.0％でした（令和7年度・離職者訓練）。就職率には、訓練と関係のない職種への就職も含まれます。",
  },
];

export default function Inexperienced40sKnowledgePage() {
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
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url={URL} datePublished="2026-12-26" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "40代未経験の転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          40代未経験の転職はできる？職種別「経験0年」の賃金とIT職の入口
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月26日 | 公式資料の確認日: 2026年12月26日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】40代未経験の転職</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>40代で別の職種へ移る人は、統計上も一定数います。2025年に転職した40代のうち、約3人に1人は職業の大きな区分が変わりました。ただし、経験0年の人の賃金は同じ職種の40代全体の約9割にとどまり、IT職は40代で新しく入る人が少ない職種です。職種によって入口の広さと賃金に差があるため、両方を確認したうえで移る先を選ぶ必要があります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・職業の大分類が変わった40代は約26.6万人で、移り先は事務、サービス職業、専門的・技術的職業の順に多くなっています</li>
              <li>・40代・経験0年の所定内給与額（月額）は、介護職員が23.6万円、総合事務員が31.5万円、ソフトウェア作成者が38.5万円でした</li>
              <li>・IT3職種で働く40代のうち経験0年の人は2.3％で、全職種の4.5％を下回ります</li>
              <li>・転職した40代の51.5％は、期間の定めのないフルタイムの雇用で入職しています（同じ職種への転職を含む）</li>
            </ul>
            <p className="text-xs text-slate-500 mt-3">厚生労働省「令和7年雇用動向調査」「令和7年賃金構造基本統計調査」から当サイト集計。</p>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、IT職に限らず40代で未経験の職種へ移る場合の一般的な状況を先に示し、そのうえで当サイトが扱うIT職への転職を取り上げます。「未経験の転職者」だけを取り出した公的統計は、今回確認した資料にはありません。そこで、前職と現職の職業分類が異なる人と、現在の職種での経験年数が0年の人という、2つの近い区分を使って集計しました。
        </p>

        <DataNote
          surveyedAt="2026年12月26日"
          sources={[
            "厚生労働省「令和7年雇用動向調査」",
            "厚生労働省「令和7年賃金構造基本統計調査」",
            "厚生労働省「一般職業紹介状況（令和8年11月分）」",
            "厚生労働省「令和7年度公共職業訓練等実績」",
            "e-Gov法令検索",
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

        <section id="move" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">40代の転職者数と、職種を変えた人の移り先</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年雇用動向調査によると、2025年の1年間に転職して入職した人は、40〜44歳が47.0万人、45〜49歳が48.1万人で、合わせて約95.1万人でした。働いている人に対する割合（転職入職率）は、40〜44歳が8.8％、45〜49歳が7.9％です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このうち前職も雇用者で、調査の時点で在籍していた84.3万人について、前職と現職の職業大分類を比べると、26.6万人（31.6％）が別の分類に移っていました。移り先の内訳は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>現在の職業（大分類）</th>
                  <th className={thR}>40代の転職入職者</th>
                  <th className={thR}>うち前職が別の分類</th>
                  <th className={thR}>別の分類からの割合</th>
                  <th className={th}>主な前職</th>
                </tr>
              </thead>
              <tbody>
                {moves.map((m) => (
                  <tr key={m.to}>
                    <td className={td}>{m.to}</td>
                    <td className={tdR}>{m.all}万人</td>
                    <td className={tdR}>{m.other}万人</td>
                    <td className={tdR}>{m.rate}</td>
                    <td className={td}>{m.from}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査」第19-1表（就業経験1年以内、男女計）。40〜44歳と45〜49歳の合計と割合は当サイトが算出しました。「前職が別の分類」が1万人未満の保安職業、建設・採掘、その他は省略しています。標本調査のため、数値は目安としてご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            人数では事務への移動が最も多い一方、入職者に占める割合では「運搬・清掃・包装等」（65.2％）と「輸送・機械運転」（49.3％）が高く、別の職種から来た人が多い分野といえます。IT職を含む「専門的・技術的職業」は18.3％で、上の表の中で最も低い割合でした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            年齢別に見た職種変更の割合や、専門職からの出入りは<Link href="/knowledge/career-change/" className={link}>キャリアチェンジの公的統計</Link>で詳しく整理しています。
          </p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職後の賃金と雇用形態（40代前半・後半）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表は、転職した人の賃金が前職と比べてどう変わったかを示したものです。同じ職種への転職も含む全体の値であり、未経験の職種に移った人だけの結果ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={thR}>増加</th>
                  <th className={thR}>変わらない</th>
                  <th className={thR}>減少</th>
                  <th className={thR}>うち1割以上の減少</th>
                  <th className={thR}>増加−減少</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>40〜44歳</td><td className={tdR}>44.9％</td><td className={tdR}>24.6％</td><td className={tdR}>27.4％</td><td className={tdR}>17.6％</td><td className={tdR}>17.5</td></tr>
                <tr><td className={td}>45〜49歳</td><td className={tdR}>41.1％</td><td className={tdR}>28.0％</td><td className={tdR}>30.1％</td><td className={tdR}>16.1％</td><td className={tdR}>11.0</td></tr>
                <tr><td className={td}>参考：50〜54歳</td><td className={tdR}>29.4％</td><td className={tdR}>26.7％</td><td className={tdR}>42.0％</td><td className={tdR}>28.3％</td><td className={tdR}>−12.6</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査結果の概況」表6。前職が雇用者で調査時に在籍していた転職入職者が対象です。賃金変動の不詳があるため、合計は100％になりません。「増加−減少」はポイントです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代では前半・後半とも、賃金が増えた人の割合が減った人の割合を上回りました。50〜54歳では逆転しています。年齢による差は調査年によって動くため、1年分の結果だけで「何歳まで」と線を引くことはできません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">正社員にあたる働き方の割合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用動向調査に「正社員」という区分はありません。近い区分である「期間の定めのない一般労働者（パートタイム以外）」として入職した人は、40代の転職入職者95.1万人のうち48.9万人で、51.5％でした。期間の定めがある一般労働者は14.3万人（15.0％）、パートタイム労働者は31.9万人（33.5％）です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            前職・現職とも期間の定めのない一般労働者だった40代36.6万人に限ると、賃金が増加した人は42.9％、減少した人は29.3％でした。フルタイムの無期雇用どうしの転職でも、約3割は賃金が下がっています。
          </p>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年雇用動向調査」第9-1表・第13-2表。40〜44歳と45〜49歳の合計と割合は当サイトが算出しました。</p>
        </section>

        <section id="wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">40代・経験0年の賃金を職種別に比較（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査には、職種・年齢・経験年数を組み合わせた表があります。ここでの経験年数は勤続年数とは異なり、「調査対象期日現在の職種の仕事に従事した年数」で、過去に別の会社で同じ職種に就いていた期間も通算されます。当サイトでは、40〜44歳と45〜49歳で経験年数0年の人を合計し、同じ職種で働く40代全体と比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種</th>
                  <th className={thR}>経験0年の40代（推計）</th>
                  <th className={thR}>経験0年の所定内給与額</th>
                  <th className={thR}>40代全体の所定内給与額</th>
                  <th className={thR}>経験0年÷40代全体</th>
                </tr>
              </thead>
              <tbody>
                {wages.map((w) => (
                  <tr key={w.job}>
                    <td className={td}>{w.job}</td>
                    <td className={tdR}>{w.n}人</td>
                    <td className={tdR}>{w.zero}万円</td>
                    <td className={tdR}>{w.all}万円</td>
                    <td className={tdR}>{w.ratio}</td>
                  </tr>
                ))}
                {itWages.map((w) => (
                  <tr key={w.job} className="bg-petrol-soft">
                    <td className={td}>{w.job}</td>
                    <td className={tdR}>{w.n}人</td>
                    <td className={tdR}>{w.zero}万円</td>
                    <td className={tdR}>{w.all}万円</td>
                    <td className={tdR}>{w.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            出典：厚生労働省「令和7年賃金構造基本統計調査」（職種）第10表（企業規模10人以上、一般労働者、男女計、2025年6月分）から当サイト算出。2つの年齢階級を労働者数で加重平均し、千円単位の値を万円に直しました。上の12職種は、管理的職業と名称が「その他の」で始まる区分を除き、経験0年の40代が多い順です。色付きの行はIT3職種です。所定内給与額は、時間外手当などを含まない税・社会保険料の控除前の月額で、賞与も含みません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">経験0年の賃金は、同じ職種の40代の約9割です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            管理的職業を除く全職種では、40代・経験0年の人は約28.4万人で、所定内給与額の平均は30.5万円でした。この人たちの職種の構成に合わせて40代全体の賃金を平均すると34.2万円となり、経験0年の水準は約89％にあたります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            差の大きさは職種によって異なります。保険営業（61.8％）は経験による差が大きく、会計事務（99.7％）や企画事務（96.7％）は小さい結果でした。ただし、差が小さいことは「未経験でも同じ賃金で採用される」ことを意味しません。経理や企画の仕事に就く40代には、近い業務の経験や役職経験を評価された人が含まれている可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            移る先を比べる際は、前職の賃金ではなく、この表のような「移る先の職種の経験0年の水準」と求人票の提示額を並べて確認することをおすすめします。40代全体の年収は<Link href="/knowledge/average-income-40s/" className={link}>40代の平均年収</Link>で確認できます。
          </p>
        </section>

        <section id="entry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">経験0年の人が多い職種と求人の状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代で働く人のうち経験0年の人の割合は、全職種で4.5％です。割合が高い職種ほど、40代になってから就く人が相対的に多いと考えられます。経験0年の40代が推計2,000人以上いる職種では、受付・案内事務員（16.8％）、タクシー運転者（16.2％）、保険営業（11.2％）、電話応接事務員（9.5％）、自動車組立（9.5％）の順に高くなりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人の状況は、ハローワークの統計で確認できます。次の表の「紹介に対する就職」は、同じ月の就職件数を紹介件数で割った当サイトの算出値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職業</th>
                  <th className={thR}>有効求人倍率</th>
                  <th className={thR}>紹介に対する就職</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.job}>
                    <td className={td}>{j.job}</td>
                    <td className={tdR}>{j.ratio}</td>
                    <td className={tdR}>{j.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「一般職業紹介状況（令和8年11月分）」参考統計表7-2（常用・パートタイムを除く、実数）。全年齢の値で、40代や未経験者に限った値ではありません。紹介と就職の月がずれる場合があるため、割合は目安です。</p>
          <p className="text-slate-600 leading-relaxed">
            一般事務は、40代が別の職種から移った先として最も多い分野に含まれますが、有効求人倍率は0.30倍で、求職者の数が求人を大きく上回っています。IT職にあたる情報処理・通信技術者は倍率が1.51倍と職業計を上回る一方、紹介に対する就職は5.2％と表の中で最も低い値です。求人の多さだけでは、採用されやすさを判断できないことが分かります。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">40代未経験からIT職へ移る場合</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-3">IT職に新しく入る人は、40代で少なくなります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT3職種（ソフトウェア作成者、システムコンサルタント・設計者、その他の情報処理・通信技術者）で働く人のうち、経験0年の人の割合を年齢別に集計し、全職種と比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢</th>
                  <th className={thR}>IT3職種の経験0年の割合</th>
                  <th className={thR}>IT3職種の経験0年（推計）</th>
                  <th className={thR}>全職種の経験0年の割合</th>
                </tr>
              </thead>
              <tbody>
                {itAges.map((a) => (
                  <tr key={a.age} className={a.age.startsWith("4") ? "bg-petrol-soft" : undefined}>
                    <td className={td}>{a.age}</td>
                    <td className={tdR}>{a.it}</td>
                    <td className={tdR}>{a.itN}人</td>
                    <td className={tdR}>{a.all}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：前節の賃金構造基本統計調査 第10表から当サイト集計。割合は、各年齢階級の労働者数に占める経験年数0年の人の割合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            20代後半から30代後半まではIT職と全職種の割合に大きな差はありませんが、40代ではIT職が2％台となり、全職種の半分前後に下がります。40代からIT職に入る人は一定数いるものの、他の職種と比べて入口が狭いことを示す結果です。なお、この割合だけでは、応募者が少ないのか、採用が少ないのかは区別できません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">IT職の「経験0年」の賃金を見るときの注意</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代・経験0年のシステムコンサルタント・設計者は月64.3万円と高い水準ですが、推計620人の平均です。開発や業務コンサルティングなど近い仕事の経験者が職種を変えた例が多く含まれると考えられ、社会人経験だけで就ける賃金とは限りません。「その他の情報処理・通信技術者」も、40〜44歳が32.3万円、45〜49歳が48.7万円と差が大きく、人数が少ないため値が安定していません。ITの実務経験がない方は、これらを自分の初任給の目安にしないことをおすすめします。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">公的職業訓練のIT分野と40代の就職率</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークを通じて受講する離職者向けの公共職業訓練では、2025年度にIT分野へ入校した4,884人のうち、40代は1,047人（21.4％）でした。訓練終了3か月後の就職率は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>訓練分野</th>
                  <th className={thR}>40〜44歳</th>
                  <th className={thR}>45〜49歳</th>
                  <th className={thR}>全年齢</th>
                </tr>
              </thead>
              <tbody>
                {training.map((t) => (
                  <tr key={t.field}>
                    <td className={td}>{t.field}</td>
                    <td className={tdR}>{t.a}</td>
                    <td className={tdR}>{t.b}</td>
                    <td className={tdR}>{t.all}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年度公共職業訓練等実績」12〜14ページ。主な分野を抜粋し、40代の入校者の合計と割合は当サイトが算出しました。1か月未満の訓練コースなどは就職率から除かれています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT分野の40代の就職率は約7割で、全分野の合計を下回ります。また、この就職率にはIT職以外への就職も含まれます。IT分野の受講者の大半を占める委託訓練では、就職した人のうち訓練に関連する職に就いた人は69.7％でした（全年齢）。受講を検討する際は、就職率に加えて、修了者がどのような職種に就いたかを訓練施設に確認することをおすすめします。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">前職の経験とつなげて職種を選ぶ</h3>
          <p className="text-slate-600 leading-relaxed">
            40代の場合は、これまでの業務知識が役立つ職種のほうが、応募書類や面接で経験を説明しやすいと考えられます。たとえば、経理や製造の実務経験がある方は、その業務のシステムを扱う<Link href="/knowledge/shanai-se/" className={link}>社内SE</Link>や導入支援の求人を確認する方法があります。学習の順序やポートフォリオの準備は<Link href="/knowledge/inexperienced-30s/" className={link}>30代未経験からのIT転職</Link>、すでに開発経験がある方の転職は<Link href="/age/40s/" className={link}>40代エンジニアの転職</Link>をご覧ください。
          </p>
        </section>

        <section id="support" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">使える制度と年齢の要件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代が利用を検討できる主な制度について、年齢に関する要件を公式ページで確認しました。45歳が境目になる給付がある一方、35歳以上を対象とする事業主向けの助成金もあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>制度</th>
                  <th className={th}>内容</th>
                  <th className={th}>年齢・主な要件</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>教育訓練給付金</td>
                  <td className={td}>指定講座の費用の一部を支給。専門実践は最大80％（年間上限64万円）、特定一般は最大50％（上限25万円）、一般は20％（上限10万円）</td>
                  <td className={td}>雇用保険の加入期間が要件。初めて利用する場合は1年以上、専門実践は2年以上。公式の案内に年齢の上限の記載はありません</td>
                </tr>
                <tr>
                  <td className={td}>教育訓練支援給付金</td>
                  <td className={td}>専門実践教育訓練（通信制・夜間制を除く）の受講中に失業状態にある方へ、基本手当の日額の60％相当額を支給</td>
                  <td className={td}><strong>受講開始時に45歳未満</strong>など。令和8年度末（2027年3月31日）までの暫定措置</td>
                </tr>
                <tr>
                  <td className={td}>求職者支援制度</td>
                  <td className={td}>無料の職業訓練と、要件を満たす場合の月10万円の給付金</td>
                  <td className={td}>雇用保険の被保険者・受給資格者でないことなど。給付金は本人収入が月8万円以下などの要件あり</td>
                </tr>
                <tr>
                  <td className={td}>特定求職者雇用開発助成金（中高年層安定雇用支援コース）</td>
                  <td className={td}>対象者を正規雇用で雇い入れた事業主に支給。総額は中小企業60万円、大企業50万円</td>
                  <td className={td}><strong>雇入れ日に35歳以上60歳未満</strong>。過去5年間の正規雇用の期間が通算1年以下で、過去1年間に正規雇用の期間がないことなど</td>
                </tr>
                <tr>
                  <td className={td}>トライアル雇用助成金（一般トライアルコース）</td>
                  <td className={td}>原則3か月の試行雇用を行う事業主に、対象者1人あたり月額4万円を支給</td>
                  <td className={td}>安定した職業に就いていない方が対象。離職期間が1年を超えている、<strong>1968年4月2日以降の生まれ</strong>でハローワークなどの担当者制の個別支援を受けているなど、いずれかに該当すること</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省・ハローワークインターネットサービスの各制度のページ（2026年12月26日確認）。要件の一部を抜粋しています。利用の可否はハローワークで確認してください。</p>
          <p className="text-slate-600 leading-relaxed">
            下の2つは働く本人ではなく事業主に支給される助成金で、ハローワークなどの紹介が条件です。正社員として働いている方の転職は、原則として対象になりません。窓口の使い方は<Link href="/knowledge/hello-work/" className={link}>ハローワークのIT転職での使い方</Link>、在職中の学び直しは<Link href="/knowledge/reskilling/" className={link}>リスキリングの進め方</Link>で説明しています。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人の年齢制限に関する法律の決まり</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働施策総合推進法第9条は、事業主に対し、募集・採用で「その年齢にかかわりなく均等な機会を与えなければならない」と定めています。ただし、同法施行規則第1条の3で例外が認められており、40代の未経験者に関係するのは主に次の2つです。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 mb-4">
            <li>・<strong>長期勤続によるキャリア形成を目的とする若年者の募集</strong>：期間の定めのない労働契約で、職業経験を求人の条件とせず、新卒者として、または新卒者と同等の処遇で採用する場合に限り、一定の年齢を下回る人に限定できます。未経験者を対象とする求人に年齢の上限が書かれている場合は、この例外にあたることがあります。</li>
            <li>・<strong>国の施策を活用する募集</strong>：特定の年齢層の雇用を促進する国の施策を活用しようとする場合は、その年齢層に限定した募集ができます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            1968年4月2日から1988年4月1日までに生まれた人に限定した募集を認める暫定措置は、施行規則附則第10条で令和7年3月31日までとされており、現在は適用期間を過ぎています。「年齢不問」と書かれた求人の見方は<Link href="/purpose/no-age-limit/" className={link}>年齢不問のエンジニア求人の狙い方</Link>をご覧ください。
          </p>
        </section>

        <section id="limit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計で言えること・言えないこと</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>本記事で使った値</th>
                  <th className={th}>言えること</th>
                  <th className={th}>言えないこと</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>職業大分類が変わった人の割合（31.6％）</td>
                  <td className={td}>40代でも別の分野の職業に移る人がいること</td>
                  <td className={td}>その人たちが完全な未経験だったかどうか。以前に同じ職種を経験した人も含まれます</td>
                </tr>
                <tr>
                  <td className={td}>経験年数0年の人の賃金</td>
                  <td className={td}>その職種に就いて間もない40代の賃金の平均的な水準</td>
                  <td className={td}>転職者だけの賃金。社内の異動で職種が変わった人も含まれます。経験年数の回答がない人は勤続年数と同じとして集計されるため、経験者が0年に入っている場合もあります</td>
                </tr>
                <tr>
                  <td className={td}>賃金が増えた人・減った人の割合</td>
                  <td className={td}>40代の転職者全体の傾向</td>
                  <td className={td}>未経験の職種に移った人の結果。職種変更の有無別の値は、今回確認した公表表にはありません</td>
                </tr>
                <tr>
                  <td className={td}>求人倍率・就職率</td>
                  <td className={td}>職種・分野ごとの違い</td>
                  <td className={td}>40代未経験者が採用される確率。応募者数と不採用者数の統計ではありません</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理。経験年数の扱いは、厚生労働省「賃金構造基本統計調査 用語の解説」によります。</p>
          <p className="text-slate-600 leading-relaxed">
            「40代未経験は無理」「40代でも問題なく転職できる」のどちらも、これらの統計から断定することはできません。本記事の値は、職種ごとの入口の広さと賃金の水準を比べるための目安としてご利用ください。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">検討の進め方（当サイトの整理）</h2>
          <ol className="text-slate-600 leading-relaxed space-y-3">
            <li><strong>1. 譲れない賃金の下限を決める</strong><br />住宅ローンや教育費などの固定費から、必要な月額を計算します。経験0年の賃金の表と比べ、下回る職種は、賞与や手当を含めた条件を確認します。</li>
            <li><strong>2. 前職と重なる業務がある職種を挙げる</strong><br />職種名が変わっても、顧客対応、数値管理、現場の安全管理など、共通する業務があれば未経験の範囲は狭くなります。</li>
            <li><strong>3. 在職中に求人と制度を確認する</strong><br />教育訓練給付金は在職中でも利用できます。離職を前提とする制度は、離職の時期や年齢で要件が変わるため、退職を決める前にハローワークで確認します。</li>
            <li><strong>4. 雇用形態と契約期間を書面で確認する</strong><br />40代の転職入職者の約半数は、有期雇用またはパートタイムです。正社員を希望する場合は、試用期間中の条件と、契約期間の定めの有無を労働条件通知書で確認します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            IT職への応募で未経験者向けの求人を扱うサービスを探す場合は、<Link href="/compare/inexperienced/" className={link}>未経験向け転職エージェントの比較</Link>も参考になります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月26日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年雇用動向調査結果の概況」転職入職者の状況：https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-03.pdf</li>
            <li>e-Stat「令和7年雇用動向調査」第4-2表（性、年齢階級別転職入職率）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040490259</li>
            <li>e-Stat「令和7年雇用動向調査」第9-1表（就業形態、雇用形態別入職者数）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040489928</li>
            <li>e-Stat「令和7年雇用動向調査」第13-2表（賃金変動区分別入職者数）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040489954</li>
            <li>e-Stat「令和7年雇用動向調査」第19-1表（前職職業別入職者数）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040490135</li>
            <li>e-Stat「令和7年賃金構造基本統計調査」（職種）第10表 職種（小分類）、年齢階級、経験年数階級別所定内給与額及び年間賞与その他特別給与額：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421125</li>
            <li>厚生労働省「賃金構造基本統計調査 用語の解説」：https://www.mhlw.go.jp/toukei/list/dl/chingin_yougo.pdf</li>
            <li>厚生労働省「一般職業紹介状況（令和8年11月分）」参考統計表：https://www.mhlw.go.jp/content/11602000/001784997.pdf</li>
            <li>厚生労働省「令和7年度公共職業訓練等実績」：https://www.mhlw.go.jp/content/11800000/001786396.pdf</li>
            <li>厚生労働省「教育訓練給付金」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/kyouiku.html</li>
            <li>厚生労働省「教育訓練給付金のご案内」：https://www.mhlw.go.jp/content/001155029.pdf</li>
            <li>ハローワークインターネットサービス「教育訓練給付金」：https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html</li>
            <li>厚生労働省「求職者支援制度のご案内」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyushokusha_shien/index.html</li>
            <li>厚生労働省「特定求職者雇用開発助成金（中高年層安定雇用支援コース）」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyufukin/chuukou.html</li>
            <li>厚生労働省「トライアル雇用助成金（一般トライアルコース）」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyufukin/trial_koyou.html</li>
            <li>e-Gov法令検索「労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律」第9条：https://laws.e-gov.go.jp/law/341AC0000000132</li>
            <li>e-Gov法令検索 同法施行規則 第1条の3・附則第10条：https://laws.e-gov.go.jp/law/341M50002000023</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "キャリアチェンジの公的統計", href: "/knowledge/career-change/" },
              { name: "30代未経験からのIT転職", href: "/knowledge/inexperienced-30s/" },
              { name: "40代エンジニア転職のリアル", href: "/knowledge/40s-reality/" },
              { name: "40代の平均年収", href: "/knowledge/average-income-40s/" },
              { name: "リスキリングの進め方", href: "/knowledge/reskilling/" },
              { name: "未経験向け転職エージェントの比較", href: "/compare/inexperienced/" },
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
