import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "企業選びで重視することは？｜転職者が勤め先を選んだ理由を30代・40代の年齢別と令和2年比較で集計【2026年】";
const DESCRIPTION =
  "転職者が企業選びで重視した理由は「仕事の内容・職種」40.2％、「技能・能力が活かせる」38.4％が上位です。厚生労働省の令和7年転職者実態調査から、30代・40代の年齢別と令和2年調査との比較を当サイトが集計しました。";
const URL = "/knowledge/company-selection-criteria/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "overall", label: "転職者が企業選びで重視した理由（令和7年・全体）" },
  { id: "age", label: "30代・40代の年齢別に見た重視点（当サイト集計）" },
  { id: "change", label: "令和2年調査からの変化（30〜49歳・当サイト集計）" },
  { id: "attribute", label: "職種・役職・企業規模別の違い（当サイト抜粋）" },
  { id: "pair", label: "前職を辞めた理由と、次の勤め先を選んだ理由を並べると" },
  { id: "decide", label: "自分の企業選びの軸を決める手順と、確かめる資料" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職者は企業選びで何を一番重視していますか？",
    a: "厚生労働省の令和7年転職者実態調査では、現在の勤め先を選んだ一番の理由は「自分の技能・能力が活かせるから」が17.7％で最も多く、「仕事の内容・職種に満足がいくから」が16.5％、「賃金が高いから」が11.5％で続きます。3つまでの複数回答では「仕事の内容・職種に満足がいくから」が40.2％で最も多くなっています。",
  },
  {
    q: "30代・40代は企業選びで何を重視していますか？",
    a: "令和7年調査の30〜49歳では、3つまでの複数回答で「自分の技能・能力が活かせるから」と「仕事の内容・職種に満足がいくから」がいずれも約41％で上位です（年齢階級の構成比による加重平均、当サイト算出）。年齢が上がるほど「技能・能力が活かせる」の割合が高くなり、45〜49歳では43.6％です。",
  },
  {
    q: "企業選びで賃金を重視するのはよくないことですか？",
    a: "よくないということはありません。令和7年調査では、一番の理由に「賃金が高いから」を挙げた転職者は11.5％で、令和2年調査の7.0％から増えています。35〜49歳では、3つまでの複数回答でも令和2年より3.3〜5.6ポイント増えました。賃金を重視する場合は、労働条件通知書で賃金の決定・計算方法や昇給に関する事項を確認しておくことをおすすめします。",
  },
  {
    q: "会社の将来性はどう確かめればよいですか？",
    a: "上場企業であれば、有価証券報告書の事業の状況、業績の推移、従業員の状況が手がかりになります。令和7年調査では、35〜44歳の自己都合離職者の32.2〜33.9％が「会社の将来に不安を感じた」ことを辞めた理由に挙げています。入社前に資料で確かめておくと、同じ理由での再度の転職を避けやすくなります（目安）。",
  },
  {
    q: "IT業界の転職者は他の業界と比べて何を重視していますか？",
    a: "令和7年調査で情報通信業に転職した人は、「仕事の内容・職種に満足がいくから」50.4％、「自分の技能・能力が活かせるから」45.0％、「キャリアアップできるから」34.6％がいずれも全体（40.2％・38.4％・16.6％）を上回り、「転勤が少ない、通勤が便利だから」は5.2％と全体（17.1％）より低くなっています。",
  },
];

export default function CompanySelectionCriteriaPage() {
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
          { name: "企業選びで重視すること" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">企業選びで重視することは？｜転職者が勤め先を選んだ理由を30代・40代の年齢別と令和2年比較で集計</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職者は企業選びで何を重視しているか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省の令和7年転職者実態調査では、転職者が現在の勤め先を選んだ理由（3つまでの複数回答）は「仕事の内容・職種に満足がいくから」40.2％、「自分の技能・能力が活かせるから」38.4％、「労働条件（賃金以外）がよいから」23.1％の順でした。30〜49歳に限っても上位2つは同じで、いずれも約41％です（年齢階級の構成比による加重平均、当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・一番の理由に絞ると、30〜49歳では「自分の技能・能力が活かせるから」17.5％、「仕事の内容・職種に満足がいくから」15.5％、「賃金が高いから」11.5％の順です（当サイト算出）</li>
              <li>・令和2年調査と比べると、一番の理由に「賃金が高いから」を挙げた転職者は7.0％から11.5％に増え、「労働条件（賃金以外）がよいから」は13.5％から10.7％に減りました</li>
              <li>・35〜44歳の自己都合離職者の約3人に1人（32.2〜33.9％）が「会社の将来に不安を感じた」ことを離職理由に挙げた一方、「会社に将来性がある」ことを勤め先を選んだ理由に挙げた転職者は同じ年齢で9％台にとどまります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            企業選びの軸は人によって異なりますが、実際に転職した人がどの点を重視したかは、厚生労働省の「転職者実態調査」で確かめることができます。この調査の個人調査は、転職者本人7,310人（有効回答）が、現在の勤め先を選んだ理由を13の選択肢から3つまで選んで回答したものです（調査の概要）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、e-Statに掲載されている統計表（Excel）を取得し、30代・40代の4つの年齢階級別の値、令和2年調査との差、職種・役職・企業規模別の値を集計しました。情報通信業の転職者が勤め先を選んだ理由の詳しい比較は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>、前職を辞めた理由の順位は<Link href="/knowledge/job-change-reason-ranking/" className="text-blue-600 hover:underline">転職理由ランキング</Link>でご説明しています。本記事では、それらと重ならないよう、年齢別・時点比較・属性別の集計を中心に整理しています。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "厚生労働省 令和7年転職者実態調査の概況（表8・表13-1・表13-2）",
            "e-Stat 令和7年転職者実態調査（個人票）第20表・第29表・第30表",
            "e-Stat 令和2年転職者実態調査（個人調査）第27表",
            "労働基準法施行規則・育児・介護休業法（e-Gov 法令API、2026年12月20日時点の条文）",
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

        <section id="overall" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職者が企業選びで重視した理由（令和7年・全体）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年調査の全体の結果です。「3つまで」は選んだ理由の複数回答、「一番」は選んだ理由のうち最も重視した1つの割合です。比較のため、概況に掲載されている令和2年調査の値を並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">勤め先を選んだ理由</th><th className="border border-slate-200 px-3 py-2 text-right">令和7年 3つまで</th><th className="border border-slate-200 px-3 py-2 text-right">令和7年 一番</th><th className="border border-slate-200 px-3 py-2 text-right">令和2年 3つまで</th><th className="border border-slate-200 px-3 py-2 text-right">令和2年 一番</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">仕事の内容・職種に満足がいくから</td><td className="border border-slate-200 px-3 py-2 text-right">40.2％</td><td className="border border-slate-200 px-3 py-2 text-right">16.5％</td><td className="border border-slate-200 px-3 py-2 text-right">41.0％</td><td className="border border-slate-200 px-3 py-2 text-right">18.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">自分の技能・能力が活かせるから</td><td className="border border-slate-200 px-3 py-2 text-right">38.4％</td><td className="border border-slate-200 px-3 py-2 text-right">17.7％</td><td className="border border-slate-200 px-3 py-2 text-right">36.0％</td><td className="border border-slate-200 px-3 py-2 text-right">18.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働条件（賃金以外）がよいから</td><td className="border border-slate-200 px-3 py-2 text-right">23.1％</td><td className="border border-slate-200 px-3 py-2 text-right">10.7％</td><td className="border border-slate-200 px-3 py-2 text-right">26.0％</td><td className="border border-slate-200 px-3 py-2 text-right">13.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金が高いから</td><td className="border border-slate-200 px-3 py-2 text-right">18.8％</td><td className="border border-slate-200 px-3 py-2 text-right">11.5％</td><td className="border border-slate-200 px-3 py-2 text-right">15.1％</td><td className="border border-slate-200 px-3 py-2 text-right">7.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転勤が少ない、通勤が便利だから</td><td className="border border-slate-200 px-3 py-2 text-right">17.1％</td><td className="border border-slate-200 px-3 py-2 text-right">6.5％</td><td className="border border-slate-200 px-3 py-2 text-right">20.8％</td><td className="border border-slate-200 px-3 py-2 text-right">9.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">キャリアアップできるから</td><td className="border border-slate-200 px-3 py-2 text-right">16.6％</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td><td className="border border-slate-200 px-3 py-2 text-right">（調査なし）</td><td className="border border-slate-200 px-3 py-2 text-right">（調査なし）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">地元だから（Uターンを含む）</td><td className="border border-slate-200 px-3 py-2 text-right">11.7％</td><td className="border border-slate-200 px-3 py-2 text-right">6.6％</td><td className="border border-slate-200 px-3 py-2 text-right">13.9％</td><td className="border border-slate-200 px-3 py-2 text-right">6.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社に将来性があるから</td><td className="border border-slate-200 px-3 py-2 text-right">8.4％</td><td className="border border-slate-200 px-3 py-2 text-right">2.8％</td><td className="border border-slate-200 px-3 py-2 text-right">12.2％</td><td className="border border-slate-200 px-3 py-2 text-right">4.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の規模・知名度のため</td><td className="border border-slate-200 px-3 py-2 text-right">7.1％</td><td className="border border-slate-200 px-3 py-2 text-right">2.4％</td><td className="border border-slate-200 px-3 py-2 text-right">7.9％</td><td className="border border-slate-200 px-3 py-2 text-right">2.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">育児や介護・看護と両立できるから</td><td className="border border-slate-200 px-3 py-2 text-right">7.0％</td><td className="border border-slate-200 px-3 py-2 text-right">4.0％</td><td className="border border-slate-200 px-3 py-2 text-right">（調査なし）</td><td className="border border-slate-200 px-3 py-2 text-right">（調査なし）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">安全や衛生等の職場環境がよいから</td><td className="border border-slate-200 px-3 py-2 text-right">5.9％</td><td className="border border-slate-200 px-3 py-2 text-right">1.8％</td><td className="border border-slate-200 px-3 py-2 text-right">7.4％</td><td className="border border-slate-200 px-3 py-2 text-right">1.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">前の会社の紹介</td><td className="border border-slate-200 px-3 py-2 text-right">3.0％</td><td className="border border-slate-200 px-3 py-2 text-right">2.1％</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td><td className="border border-slate-200 px-3 py-2 text-right">4.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2 text-right">13.6％</td><td className="border border-slate-200 px-3 py-2 text-right">9.5％</td><td className="border border-slate-200 px-3 py-2 text-right">21.7％</td><td className="border border-slate-200 px-3 py-2 text-right">13.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査の概況」表13-1・表13-2の「総数」と「令和２(2020)年調査」の行。令和7年の「3つまで」の高い順に当サイトが並べ替えました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事の内容と、自分の技能・能力が活かせるかの2つが、令和2年・令和7年とも上位2つを占めています。条件面では「労働条件（賃金以外）」が「賃金」を上回っていますが、一番の理由では「賃金が高いから」（11.5％）が「労働条件（賃金以外）がよいから」（10.7％）をわずかに上回りました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、令和7年調査では「キャリアアップできるから」「育児や介護・看護と両立できるから」の2つの選択肢が加わっています（概況の注）。3つまでしか選べないため、新しい選択肢に回答が移った分だけ、ほかの項目の割合が下がりやすくなります。令和2年との差は目安としてご覧ください。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代の年齢別に見た重視点（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            e-Statの第29表から、30〜34歳・35〜39歳・40〜44歳・45〜49歳の値を取り出しました。「30〜49歳」の列は、概況の表8に掲載されている年齢階級別の構成比（30〜34歳13.7％、35〜39歳10.7％、40〜44歳12.0％、45〜49歳10.9％）で4つの値を加重平均した当サイトの算出値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">勤め先を選んだ理由（3つまで）</th><th className="border border-slate-200 px-3 py-2 text-right">30〜34歳</th><th className="border border-slate-200 px-3 py-2 text-right">35〜39歳</th><th className="border border-slate-200 px-3 py-2 text-right">40〜44歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳</th><th className="border border-slate-200 px-3 py-2 text-right">30〜49歳（当サイト算出）</th><th className="border border-slate-200 px-3 py-2 text-right">全年齢</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">仕事の内容・職種に満足がいくから</td><td className="border border-slate-200 px-3 py-2 text-right">40.8</td><td className="border border-slate-200 px-3 py-2 text-right">36.6</td><td className="border border-slate-200 px-3 py-2 text-right">48.3</td><td className="border border-slate-200 px-3 py-2 text-right">35.7</td><td className="border border-slate-200 px-3 py-2 text-right">40.6</td><td className="border border-slate-200 px-3 py-2 text-right">40.2</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">自分の技能・能力が活かせるから</td><td className="border border-slate-200 px-3 py-2 text-right">35.7</td><td className="border border-slate-200 px-3 py-2 text-right">41.6</td><td className="border border-slate-200 px-3 py-2 text-right">42.8</td><td className="border border-slate-200 px-3 py-2 text-right">43.6</td><td className="border border-slate-200 px-3 py-2 text-right">40.7</td><td className="border border-slate-200 px-3 py-2 text-right">38.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働条件（賃金以外）がよいから</td><td className="border border-slate-200 px-3 py-2 text-right">27.3</td><td className="border border-slate-200 px-3 py-2 text-right">26.5</td><td className="border border-slate-200 px-3 py-2 text-right">19.7</td><td className="border border-slate-200 px-3 py-2 text-right">21.2</td><td className="border border-slate-200 px-3 py-2 text-right">23.8</td><td className="border border-slate-200 px-3 py-2 text-right">23.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金が高いから</td><td className="border border-slate-200 px-3 py-2 text-right">20.5</td><td className="border border-slate-200 px-3 py-2 text-right">18.5</td><td className="border border-slate-200 px-3 py-2 text-right">21.4</td><td className="border border-slate-200 px-3 py-2 text-right">20.5</td><td className="border border-slate-200 px-3 py-2 text-right">20.3</td><td className="border border-slate-200 px-3 py-2 text-right">18.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">キャリアアップできるから</td><td className="border border-slate-200 px-3 py-2 text-right">20.7</td><td className="border border-slate-200 px-3 py-2 text-right">17.4</td><td className="border border-slate-200 px-3 py-2 text-right">16.9</td><td className="border border-slate-200 px-3 py-2 text-right">11.7</td><td className="border border-slate-200 px-3 py-2 text-right">16.9</td><td className="border border-slate-200 px-3 py-2 text-right">16.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転勤が少ない、通勤が便利だから</td><td className="border border-slate-200 px-3 py-2 text-right">17.4</td><td className="border border-slate-200 px-3 py-2 text-right">14.1</td><td className="border border-slate-200 px-3 py-2 text-right">17.4</td><td className="border border-slate-200 px-3 py-2 text-right">16.4</td><td className="border border-slate-200 px-3 py-2 text-right">16.4</td><td className="border border-slate-200 px-3 py-2 text-right">17.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">地元だから（Uターンを含む）</td><td className="border border-slate-200 px-3 py-2 text-right">5.8</td><td className="border border-slate-200 px-3 py-2 text-right">12.0</td><td className="border border-slate-200 px-3 py-2 text-right">17.3</td><td className="border border-slate-200 px-3 py-2 text-right">11.6</td><td className="border border-slate-200 px-3 py-2 text-right">11.5</td><td className="border border-slate-200 px-3 py-2 text-right">11.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">育児や介護・看護と両立できるから</td><td className="border border-slate-200 px-3 py-2 text-right">9.2</td><td className="border border-slate-200 px-3 py-2 text-right">15.2</td><td className="border border-slate-200 px-3 py-2 text-right">8.7</td><td className="border border-slate-200 px-3 py-2 text-right">10.1</td><td className="border border-slate-200 px-3 py-2 text-right">10.6</td><td className="border border-slate-200 px-3 py-2 text-right">7.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社に将来性があるから</td><td className="border border-slate-200 px-3 py-2 text-right">9.5</td><td className="border border-slate-200 px-3 py-2 text-right">9.3</td><td className="border border-slate-200 px-3 py-2 text-right">9.6</td><td className="border border-slate-200 px-3 py-2 text-right">6.8</td><td className="border border-slate-200 px-3 py-2 text-right">8.9</td><td className="border border-slate-200 px-3 py-2 text-right">8.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の規模・知名度のため</td><td className="border border-slate-200 px-3 py-2 text-right">7.7</td><td className="border border-slate-200 px-3 py-2 text-right">6.3</td><td className="border border-slate-200 px-3 py-2 text-right">3.0</td><td className="border border-slate-200 px-3 py-2 text-right">6.4</td><td className="border border-slate-200 px-3 py-2 text-right">5.9</td><td className="border border-slate-200 px-3 py-2 text-right">7.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">安全や衛生等の職場環境がよいから</td><td className="border border-slate-200 px-3 py-2 text-right">7.4</td><td className="border border-slate-200 px-3 py-2 text-right">7.9</td><td className="border border-slate-200 px-3 py-2 text-right">5.0</td><td className="border border-slate-200 px-3 py-2 text-right">4.5</td><td className="border border-slate-200 px-3 py-2 text-right">6.2</td><td className="border border-slate-200 px-3 py-2 text-right">5.9</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 令和7年転職者実態調査（個人票）第29表 構成比1（全転職者＝100、性別計、単位：％）。「前の会社の紹介」「その他」は省略しています。30〜49歳の列は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年齢が上がるにつれて「自分の技能・能力が活かせるから」の割合が高くなり、45〜49歳では43.6％と、「仕事の内容・職種に満足がいくから」（35.7％）を上回ります。反対に「キャリアアップできるから」は30〜34歳の20.7％から45〜49歳の11.7％へ下がっています。35〜39歳では「育児や介護・看護と両立できるから」が15.2％と、他の年齢階級より高くなっています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">一番の理由に絞った場合</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">一番の理由</th><th className="border border-slate-200 px-3 py-2 text-right">30〜34歳</th><th className="border border-slate-200 px-3 py-2 text-right">35〜39歳</th><th className="border border-slate-200 px-3 py-2 text-right">40〜44歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳</th><th className="border border-slate-200 px-3 py-2 text-right">30〜49歳（当サイト算出）</th><th className="border border-slate-200 px-3 py-2 text-right">全年齢</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">自分の技能・能力が活かせるから</td><td className="border border-slate-200 px-3 py-2 text-right">14.0</td><td className="border border-slate-200 px-3 py-2 text-right">18.6</td><td className="border border-slate-200 px-3 py-2 text-right">13.4</td><td className="border border-slate-200 px-3 py-2 text-right">25.4</td><td className="border border-slate-200 px-3 py-2 text-right">17.5</td><td className="border border-slate-200 px-3 py-2 text-right">17.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事の内容・職種に満足がいくから</td><td className="border border-slate-200 px-3 py-2 text-right">19.7</td><td className="border border-slate-200 px-3 py-2 text-right">14.9</td><td className="border border-slate-200 px-3 py-2 text-right">16.5</td><td className="border border-slate-200 px-3 py-2 text-right">9.8</td><td className="border border-slate-200 px-3 py-2 text-right">15.5</td><td className="border border-slate-200 px-3 py-2 text-right">16.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金が高いから</td><td className="border border-slate-200 px-3 py-2 text-right">11.6</td><td className="border border-slate-200 px-3 py-2 text-right">12.0</td><td className="border border-slate-200 px-3 py-2 text-right">10.4</td><td className="border border-slate-200 px-3 py-2 text-right">12.0</td><td className="border border-slate-200 px-3 py-2 text-right">11.5</td><td className="border border-slate-200 px-3 py-2 text-right">11.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働条件（賃金以外）がよいから</td><td className="border border-slate-200 px-3 py-2 text-right">13.1</td><td className="border border-slate-200 px-3 py-2 text-right">11.9</td><td className="border border-slate-200 px-3 py-2 text-right">10.2</td><td className="border border-slate-200 px-3 py-2 text-right">8.4</td><td className="border border-slate-200 px-3 py-2 text-right">11.0</td><td className="border border-slate-200 px-3 py-2 text-right">10.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">キャリアアップできるから</td><td className="border border-slate-200 px-3 py-2 text-right">8.5</td><td className="border border-slate-200 px-3 py-2 text-right">7.1</td><td className="border border-slate-200 px-3 py-2 text-right">10.6</td><td className="border border-slate-200 px-3 py-2 text-right">4.2</td><td className="border border-slate-200 px-3 py-2 text-right">7.7</td><td className="border border-slate-200 px-3 py-2 text-right">6.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">地元だから（Uターンを含む）</td><td className="border border-slate-200 px-3 py-2 text-right">2.9</td><td className="border border-slate-200 px-3 py-2 text-right">8.5</td><td className="border border-slate-200 px-3 py-2 text-right">13.6</td><td className="border border-slate-200 px-3 py-2 text-right">6.8</td><td className="border border-slate-200 px-3 py-2 text-right">7.8</td><td className="border border-slate-200 px-3 py-2 text-right">6.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">育児や介護・看護と両立できるから</td><td className="border border-slate-200 px-3 py-2 text-right">6.1</td><td className="border border-slate-200 px-3 py-2 text-right">7.9</td><td className="border border-slate-200 px-3 py-2 text-right">5.7</td><td className="border border-slate-200 px-3 py-2 text-right">6.0</td><td className="border border-slate-200 px-3 py-2 text-right">6.4</td><td className="border border-slate-200 px-3 py-2 text-right">4.0</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 令和7年転職者実態調査（個人票）第30表 構成比1（性別計、単位：％）。30〜49歳の列は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一番の理由でも、45〜49歳では「自分の技能・能力が活かせるから」が25.4％と突出しています。年齢階級ごとの値は回答者の数が限られるため、隣り合う年齢階級で数ポイントの差がある場合も、傾向の目安としてご覧ください。
          </p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">令和2年調査からの変化（30〜49歳・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和2年調査の同じ表（e-Stat 第27表）から30〜49歳の値を取り出し、令和7年との差を当サイトで計算しました。両方の調査にある9つの選択肢を比べています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">勤め先を選んだ理由（3つまで）</th><th className="border border-slate-200 px-3 py-2 text-right">30〜34歳</th><th className="border border-slate-200 px-3 py-2 text-right">35〜39歳</th><th className="border border-slate-200 px-3 py-2 text-right">40〜44歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">自分の技能・能力が活かせるから</td><td className="border border-slate-200 px-3 py-2 text-right">32.2→35.7（+3.5）</td><td className="border border-slate-200 px-3 py-2 text-right">40.8→41.6（+0.8）</td><td className="border border-slate-200 px-3 py-2 text-right">35.7→42.8（+7.1）</td><td className="border border-slate-200 px-3 py-2 text-right">39.9→43.6（+3.7）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金が高いから</td><td className="border border-slate-200 px-3 py-2 text-right">21.1→20.5（−0.6）</td><td className="border border-slate-200 px-3 py-2 text-right">14.8→18.5（+3.7）</td><td className="border border-slate-200 px-3 py-2 text-right">15.8→21.4（+5.6）</td><td className="border border-slate-200 px-3 py-2 text-right">17.2→20.5（+3.3）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事の内容・職種に満足がいくから</td><td className="border border-slate-200 px-3 py-2 text-right">48.4→40.8（−7.6）</td><td className="border border-slate-200 px-3 py-2 text-right">34.1→36.6（+2.5）</td><td className="border border-slate-200 px-3 py-2 text-right">29.7→48.3（+18.6）</td><td className="border border-slate-200 px-3 py-2 text-right">41.1→35.7（−5.4）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働条件（賃金以外）がよいから</td><td className="border border-slate-200 px-3 py-2 text-right">38.0→27.3（−10.7）</td><td className="border border-slate-200 px-3 py-2 text-right">32.8→26.5（−6.3）</td><td className="border border-slate-200 px-3 py-2 text-right">22.0→19.7（−2.3）</td><td className="border border-slate-200 px-3 py-2 text-right">22.0→21.2（−0.8）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転勤が少ない、通勤が便利だから</td><td className="border border-slate-200 px-3 py-2 text-right">24.1→17.4（−6.7）</td><td className="border border-slate-200 px-3 py-2 text-right">17.7→14.1（−3.6）</td><td className="border border-slate-200 px-3 py-2 text-right">19.6→17.4（−2.2）</td><td className="border border-slate-200 px-3 py-2 text-right">22.1→16.4（−5.7）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社に将来性があるから</td><td className="border border-slate-200 px-3 py-2 text-right">12.6→9.5（−3.1）</td><td className="border border-slate-200 px-3 py-2 text-right">15.9→9.3（−6.6）</td><td className="border border-slate-200 px-3 py-2 text-right">16.4→9.6（−6.8）</td><td className="border border-slate-200 px-3 py-2 text-right">7.5→6.8（−0.7）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">安全や衛生等の職場環境がよいから</td><td className="border border-slate-200 px-3 py-2 text-right">8.5→7.4（−1.1）</td><td className="border border-slate-200 px-3 py-2 text-right">11.1→7.9（−3.2）</td><td className="border border-slate-200 px-3 py-2 text-right">6.8→5.0（−1.8）</td><td className="border border-slate-200 px-3 py-2 text-right">6.3→4.5（−1.8）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の規模・知名度のため</td><td className="border border-slate-200 px-3 py-2 text-right">8.2→7.7（−0.5）</td><td className="border border-slate-200 px-3 py-2 text-right">7.8→6.3（−1.5）</td><td className="border border-slate-200 px-3 py-2 text-right">9.6→3.0（−6.6）</td><td className="border border-slate-200 px-3 py-2 text-right">6.0→6.4（+0.4）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">地元だから（Uターンを含む）</td><td className="border border-slate-200 px-3 py-2 text-right">13.8→5.8（−8.0）</td><td className="border border-slate-200 px-3 py-2 text-right">13.1→12.0（−1.1）</td><td className="border border-slate-200 px-3 py-2 text-right">8.9→17.3（+8.4）</td><td className="border border-slate-200 px-3 py-2 text-right">11.9→11.6（−0.3）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 令和2年転職者実態調査（個人調査）第27表（男女計）、令和7年転職者実態調査（個人票）第29表（性別計）。単位：％、括弧内は令和7年−令和2年（ポイント、当サイト算出）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            4つの年齢階級すべてで同じ向きに動いた項目は、増えた「自分の技能・能力が活かせるから」と、減った「労働条件（賃金以外）がよいから」「転勤が少ない、通勤が便利だから」「会社に将来性があるから」「安全や衛生等の職場環境がよいから」です。「賃金が高いから」は35〜49歳の3つの年齢階級で3.3〜5.6ポイント増えました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            前述のとおり、令和7年調査では選択肢が2つ増えているため、減った項目の一部は新しい選択肢に回答が移った影響を含むと考えられます。それでも増えている「自分の技能・能力が活かせるから」と「賃金が高いから」（35〜49歳）は、この5年間で重視する人が増えた項目と読むことができます（目安）。「仕事の内容・職種」や「地元」のように年齢階級によって増減の向きが異なる項目は、回答者数の少なさによる振れも考えられるため、本記事では傾向として扱っていません。
          </p>
        </section>

        <section id="attribute" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種・役職・企業規模別の違い（当サイト抜粋）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ第29表には、現在の勤め先での職種・役職・企業規模別の値もあります。ITエンジニアの転職に関係する区分を当サイトで抜き出しました（年齢は全年齢）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">仕事の内容・職種</th><th className="border border-slate-200 px-3 py-2 text-right">技能・能力が活かせる</th><th className="border border-slate-200 px-3 py-2 text-right">キャリアアップ</th><th className="border border-slate-200 px-3 py-2 text-right">賃金が高い</th><th className="border border-slate-200 px-3 py-2 text-right">労働条件（賃金以外）</th><th className="border border-slate-200 px-3 py-2 text-right">会社の将来性</th><th className="border border-slate-200 px-3 py-2 text-right">規模・知名度</th><th className="border border-slate-200 px-3 py-2 text-right">転勤・通勤</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">40.2</td><td className="border border-slate-200 px-3 py-2 text-right">38.4</td><td className="border border-slate-200 px-3 py-2 text-right">16.6</td><td className="border border-slate-200 px-3 py-2 text-right">18.8</td><td className="border border-slate-200 px-3 py-2 text-right">23.1</td><td className="border border-slate-200 px-3 py-2 text-right">8.4</td><td className="border border-slate-200 px-3 py-2 text-right">7.1</td><td className="border border-slate-200 px-3 py-2 text-right">17.1</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業（現在の勤め先の産業）</td><td className="border border-slate-200 px-3 py-2 text-right">50.4</td><td className="border border-slate-200 px-3 py-2 text-right">45.0</td><td className="border border-slate-200 px-3 py-2 text-right">34.6</td><td className="border border-slate-200 px-3 py-2 text-right">23.7</td><td className="border border-slate-200 px-3 py-2 text-right">24.9</td><td className="border border-slate-200 px-3 py-2 text-right">16.9</td><td className="border border-slate-200 px-3 py-2 text-right">10.5</td><td className="border border-slate-200 px-3 py-2 text-right">5.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的・技術的な仕事（現在の職種）</td><td className="border border-slate-200 px-3 py-2 text-right">41.2</td><td className="border border-slate-200 px-3 py-2 text-right">43.4</td><td className="border border-slate-200 px-3 py-2 text-right">20.8</td><td className="border border-slate-200 px-3 py-2 text-right">20.6</td><td className="border border-slate-200 px-3 py-2 text-right">23.9</td><td className="border border-slate-200 px-3 py-2 text-right">6.8</td><td className="border border-slate-200 px-3 py-2 text-right">3.9</td><td className="border border-slate-200 px-3 py-2 text-right">11.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">正社員</td><td className="border border-slate-200 px-3 py-2 text-right">40.7</td><td className="border border-slate-200 px-3 py-2 text-right">41.1</td><td className="border border-slate-200 px-3 py-2 text-right">19.5</td><td className="border border-slate-200 px-3 py-2 text-right">20.4</td><td className="border border-slate-200 px-3 py-2 text-right">24.6</td><td className="border border-slate-200 px-3 py-2 text-right">9.7</td><td className="border border-slate-200 px-3 py-2 text-right">6.8</td><td className="border border-slate-200 px-3 py-2 text-right">15.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">係長相当職</td><td className="border border-slate-200 px-3 py-2 text-right">39.5</td><td className="border border-slate-200 px-3 py-2 text-right">58.0</td><td className="border border-slate-200 px-3 py-2 text-right">19.1</td><td className="border border-slate-200 px-3 py-2 text-right">21.5</td><td className="border border-slate-200 px-3 py-2 text-right">23.7</td><td className="border border-slate-200 px-3 py-2 text-right">12.9</td><td className="border border-slate-200 px-3 py-2 text-right">6.7</td><td className="border border-slate-200 px-3 py-2 text-right">9.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">課長相当職</td><td className="border border-slate-200 px-3 py-2 text-right">35.8</td><td className="border border-slate-200 px-3 py-2 text-right">55.7</td><td className="border border-slate-200 px-3 py-2 text-right">12.6</td><td className="border border-slate-200 px-3 py-2 text-right">10.5</td><td className="border border-slate-200 px-3 py-2 text-right">10.1</td><td className="border border-slate-200 px-3 py-2 text-right">11.4</td><td className="border border-slate-200 px-3 py-2 text-right">10.3</td><td className="border border-slate-200 px-3 py-2 text-right">7.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業規模1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">37.5</td><td className="border border-slate-200 px-3 py-2 text-right">32.3</td><td className="border border-slate-200 px-3 py-2 text-right">21.8</td><td className="border border-slate-200 px-3 py-2 text-right">27.1</td><td className="border border-slate-200 px-3 py-2 text-right">22.2</td><td className="border border-slate-200 px-3 py-2 text-right">12.1</td><td className="border border-slate-200 px-3 py-2 text-right">13.0</td><td className="border border-slate-200 px-3 py-2 text-right">14.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業規模5〜29人</td><td className="border border-slate-200 px-3 py-2 text-right">35.8</td><td className="border border-slate-200 px-3 py-2 text-right">38.1</td><td className="border border-slate-200 px-3 py-2 text-right">14.9</td><td className="border border-slate-200 px-3 py-2 text-right">16.5</td><td className="border border-slate-200 px-3 py-2 text-right">22.0</td><td className="border border-slate-200 px-3 py-2 text-right">4.9</td><td className="border border-slate-200 px-3 py-2 text-right">4.9</td><td className="border border-slate-200 px-3 py-2 text-right">21.1</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 令和7年転職者実態調査（個人票）第29表 構成比1（性別計、3つまでの複数回答、単位：％）。13の選択肢のうち8つを当サイトが抜粋しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            係長・課長相当職として転職した人は、「自分の技能・能力が活かせるから」が55.7〜58.0％と全体（38.4％）より17〜20ポイント高くなっています。課長相当職では「賃金が高いから」（10.5％）と「労働条件（賃金以外）がよいから」（10.1％）が全体の半分程度にとどまります。役職者として採用される場合は、条件よりも、これまでの経験を発揮できる場かどうかで選ぶ人が多いことがうかがえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業規模1,000人以上の企業に転職した人は「賃金が高いから」が27.1％と、5〜29人の企業（16.5％）より10.6ポイント高く、5〜29人の企業では「転勤が少ない、通勤が便利だから」（21.1％）が相対的に高くなっています。情報通信業の転職者は「転勤・通勤」が5.2％と低く、仕事の内容・技能・キャリアアップの3項目がいずれも全体を大きく上回っています。リモートワークの普及などが影響している可能性はありますが、この調査からは理由までは分かりません。大企業とスタートアップの比べ方は<Link href="/knowledge/startup-vs-enterprise/" className="text-blue-600 hover:underline">スタートアップと大企業の比較</Link>でご説明しています。
          </p>
        </section>

        <section id="pair" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">前職を辞めた理由と、次の勤め先を選んだ理由を並べると</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査の第20表（自己都合で離職した具体的な理由、3つまでの複数回答）から、勤め先を選んだ理由と対応する5つの項目を取り出し、年齢階級別に並べました。左が「辞めた理由」、右が「選んだ理由」の割合です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対応する項目（辞めた理由 ／ 選んだ理由）</th><th className="border border-slate-200 px-3 py-2 text-right">30〜34歳</th><th className="border border-slate-200 px-3 py-2 text-right">35〜39歳</th><th className="border border-slate-200 px-3 py-2 text-right">40〜44歳</th><th className="border border-slate-200 px-3 py-2 text-right">45〜49歳</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">満足のいく仕事内容でなかった ／ 仕事の内容・職種に満足がいく</td><td className="border border-slate-200 px-3 py-2 text-right">24.6 ／ 40.8</td><td className="border border-slate-200 px-3 py-2 text-right">21.7 ／ 36.6</td><td className="border border-slate-200 px-3 py-2 text-right">15.3 ／ 48.3</td><td className="border border-slate-200 px-3 py-2 text-right">23.5 ／ 35.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金が低かった ／ 賃金が高い</td><td className="border border-slate-200 px-3 py-2 text-right">26.2 ／ 20.5</td><td className="border border-slate-200 px-3 py-2 text-right">30.6 ／ 18.5</td><td className="border border-slate-200 px-3 py-2 text-right">27.0 ／ 21.4</td><td className="border border-slate-200 px-3 py-2 text-right">28.7 ／ 20.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働条件（賃金以外）がよくなかった ／ 労働条件（賃金以外）がよい</td><td className="border border-slate-200 px-3 py-2 text-right">25.4 ／ 27.3</td><td className="border border-slate-200 px-3 py-2 text-right">21.8 ／ 26.5</td><td className="border border-slate-200 px-3 py-2 text-right">27.7 ／ 19.7</td><td className="border border-slate-200 px-3 py-2 text-right">20.3 ／ 21.2</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">会社の将来に不安を感じた ／ 会社に将来性がある</td><td className="border border-slate-200 px-3 py-2 text-right">23.3 ／ 9.5</td><td className="border border-slate-200 px-3 py-2 text-right">32.2 ／ 9.3</td><td className="border border-slate-200 px-3 py-2 text-right">33.9 ／ 9.6</td><td className="border border-slate-200 px-3 py-2 text-right">24.5 ／ 6.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">安全や衛生等の職場環境がよくなかった ／ 職場環境がよい</td><td className="border border-slate-200 px-3 py-2 text-right">9.8 ／ 7.4</td><td className="border border-slate-200 px-3 py-2 text-right">12.2 ／ 7.9</td><td className="border border-slate-200 px-3 py-2 text-right">5.0 ／ 5.0</td><td className="border border-slate-200 px-3 py-2 text-right">7.9 ／ 4.5</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 令和7年転職者実態調査（個人票）第20表 構成比1（自己都合による離職者＝100）と第29表 構成比1（全転職者＝100）。いずれも性別計・3つまでの複数回答、単位：％。分母が異なる（辞めた理由は自己都合で離職した転職者、選んだ理由は全転職者）ため、左右の差は目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            差が最も大きいのは会社の将来性です。35〜44歳では自己都合離職者の32.2〜33.9％が「会社の将来に不安を感じた」ことを辞めた理由に挙げていますが、「会社に将来性がある」ことを次の勤め先を選んだ理由に挙げた転職者は9％台です。賃金も、辞めた理由（26.2〜30.6％）に比べて選んだ理由（18.5〜21.4％）が低くなっています。一方、仕事の内容は、辞めた理由より選んだ理由の割合が高くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            前職の不満をそのまま次の会社の選択基準にすると、将来性や賃金のように、転職後に同じ不満が出ていないかを確かめにくくなります。将来性を軸にする場合は、上場企業であれば有価証券報告書の事業の状況や従業員数の推移など、確かめられる資料で判断することをおすすめします。読む場所は<Link href="/knowledge/company-research/" className="text-blue-600 hover:underline">企業分析のやり方</Link>にまとめています。辞めた理由そのものの順位は<Link href="/knowledge/job-change-reason-ranking/" className="text-blue-600 hover:underline">転職理由ランキング</Link>、面接での伝え方は<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>をご覧ください。
          </p>
        </section>

        <section id="decide" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自分の企業選びの軸を決める手順と、確かめる資料</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            調査の回答方法をそのまま使うと、企業選びの軸を短時間で整理できます。当サイトでは、次の3段階をおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>上の表の13の選択肢から、自分が重視するものを3つまで選びます。調査の回答者と同じ条件で選ぶため、同年代の転職者の分布と比べることができます</li>
            <li>3つのうち「一番」を1つに絞ります。内定が複数ある場合の最終判断は、この1つで決めることになります</li>
            <li>選んだ軸ごとに、求人票・面接だけでなく、書面や公表資料で確かめる方法を決めておきます（下表）</li>
          </ol>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">重視する軸</th><th className="border border-slate-200 px-3 py-2 text-left">確かめる資料・方法</th><th className="border border-slate-200 px-3 py-2 text-left">根拠・補足</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">仕事の内容・職種、技能・能力が活かせるか</td><td className="border border-slate-200 px-3 py-2">労働条件通知書の「従事すべき業務」と「業務の変更の範囲」、面接での配属チーム・担当範囲の確認</td><td className="border border-slate-200 px-3 py-2">労働基準法施行規則第5条第1項第1号の3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金</td><td className="border border-slate-200 px-3 py-2">労働条件通知書の賃金の決定・計算方法、昇給に関する事項</td><td className="border border-slate-200 px-3 py-2">同条第1項第3号。昇給に関する事項以外は書面（本人が希望すればメール等）での明示が必要です（同条第3項・第4項）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働条件（賃金以外）</td><td className="border border-slate-200 px-3 py-2">始業・終業時刻、所定労働時間を超える労働の有無、休日、休暇</td><td className="border border-slate-200 px-3 py-2">同条第1項第2号</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転勤・通勤</td><td className="border border-slate-200 px-3 py-2">就業の場所と「就業の場所の変更の範囲」。リモートワークの可否は面接や就業規則で確認</td><td className="border border-slate-200 px-3 py-2">同条第1項第1号の3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">育児や介護との両立</td><td className="border border-slate-200 px-3 py-2">企業が公表している育児休業の取得状況</td><td className="border border-slate-200 px-3 py-2">常時雇用する労働者が300人を超える事業主には、育児休業の取得状況を年1回以上公表する義務があります（育児・介護休業法第22条の2）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の将来性、規模・知名度</td><td className="border border-slate-200 px-3 py-2">有価証券報告書（上場企業等）の事業の状況、業績の推移、従業員の状況</td><td className="border border-slate-200 px-3 py-2"><Link href="/knowledge/company-research/" className="text-blue-600 hover:underline">企業分析のやり方</Link>を参照</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。条文はe-Gov 法令APIで2026年12月20日時点の現行条文を確認しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            軸を決めたら、複数の内定を比べる段階では<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>の比較表を使うと、重視する軸に沿って点数をつけやすくなります。転職後にどの点で満足・不満を感じやすいかは、同じ調査の満足度を集計した<Link href="/knowledge/se-yarigai/" className="text-blue-600 hover:underline">SEのやりがい</Link>でご説明しています。そもそも何を重視したいか決まらない場合は、<Link href="/knowledge/self-analysis/" className="text-blue-600 hover:underline">エンジニアの自己分析</Link>で経験を棚卸ししてから選ぶと、「技能・能力が活かせるか」を具体的に判断しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月20日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年転職者実態調査の概況」：<a href="https://www.mhlw.go.jp/toukei/list/6-18c-r07.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/6-18c-r07.html</a></li>
            <li>厚生労働省「令和7年転職者実態調査の概況」調査の概要：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf</a></li>
            <li>厚生労働省「令和7年転職者実態調査の概況」個人調査 1 直前の勤め先及び現在の勤め先の状況（表8）：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-01.pdf</a></li>
            <li>厚生労働省「令和7年転職者実態調査の概況」個人調査 3 転職について（表13-1・表13-2）：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-03.pdf</a></li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第29表 現在の勤め先を選んだ理由別転職者割合：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505239" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505239</a></li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第30表 現在の勤め先を選んだ一番の理由別転職者割合：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505240" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505240</a></li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第20表 直前の勤め先を自己都合により離職した具体的理由別転職者割合：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505230" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505230</a></li>
            <li>e-Stat 令和2年転職者実態調査（個人調査）第27表 現在の勤め先を選んだ理由別転職者割合：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000032186747" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000032186747</a></li>
            <li>e-Gov 法令検索「労働基準法施行規則」（第5条）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov 法令検索「育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律」（第22条の2）：<a href="https://laws.e-gov.go.jp/law/403AC0000000076" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/403AC0000000076</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "志望動機の作り方", href: "/knowledge/motivation-letter/" },
              { name: "転職理由ランキング", href: "/knowledge/job-change-reason-ranking/" },
              { name: "SEのやりがい", href: "/knowledge/se-yarigai/" },
              { name: "企業分析のやり方", href: "/knowledge/company-research/" },
              { name: "複数内定オファーの比較方法", href: "/knowledge/offer-compare/" },
              { name: "エンジニアの自己分析", href: "/knowledge/self-analysis/" },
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
