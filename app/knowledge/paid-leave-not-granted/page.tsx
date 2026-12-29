import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "有給休暇が取れないのは違法？会社が拒否できる条件と相談先、業種別の取得率【2026年】";
const DESCRIPTION =
  "有給休暇は労働者が請求した時季に与えることが労働基準法で定められています。会社が日程を変更できる条件、年5日の取得義務と罰則、令和7年の監督指導での違反件数、業種別の取得率、取れないときの対応手順を整理します。";
const URL = "/knowledge/paid-leave-not-granted/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "right", label: "有給休暇が発生する条件" },
  { id: "refuse", label: "会社が有給休暇を拒否できる条件" },
  { id: "five", label: "年5日の取得義務と罰則" },
  { id: "violation", label: "有給休暇に関する違反件数の推移" },
  { id: "rate", label: "業種別・企業規模別の取得率" },
  { id: "action", label: "有給休暇が取れないときの対応手順" },
  { id: "jobchange", label: "転職先の有給休暇の取りやすさを確かめる方法" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "有給休暇の理由を聞かれたら、答える必要がありますか？",
    a: "労働基準法第39条には、有給休暇の取得に理由を必要とする定めはありません。会社が時期を調整する目的で事情を尋ねることはありますが、理由の内容を取得の条件とする規定はありません。",
  },
  {
    q: "パートやアルバイトでも有給休暇は取れますか？",
    a: "取れます。6か月間継続して勤務し、全労働日の8割以上に出勤していれば、所定労働日数に応じた日数が付与されます。",
  },
  {
    q: "人手不足を理由に断られました。違法ですか？",
    a: "会社が日を変更できるのは、事業の正常な運営を妨げる場合に限られます。人手不足がこれにあたるかどうかは、業務の内容や代わりの人員の確保など、個別の事情によって判断されます。拒否が続く場合は、記録を残して労働基準監督署に相談することをおすすめします。",
  },
  {
    q: "有給休暇は何年で消えますか？",
    a: "請求できる権利の時効は2年です。付与された年度に使わなかった日数は翌年度に繰り越されますが、その次の年度には持ち越せません。",
  },
  {
    q: "有給休暇を会社に買い取ってもらえますか？",
    a: "在職中に、取得させる代わりに金銭を支払う扱いは、休暇を与えることを定めた法律の趣旨に合いません。退職時に残った日数の扱いは、退職時の有給消化の記事で説明しています。",
  },
];

export default function PaidLeaveNotGrantedPage() {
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
          { name: "有給休暇が取れない" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">有給休暇が取れないのは違法？会社が拒否できる条件と相談先</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】有給休暇が取れない場合の結論</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>要件を満たす労働者の有給休暇を、会社が一律に拒否することはできません。会社に認められているのは、事業の正常な運営を妨げる場合に、別の日へ変更することだけです（労働基準法第39条第5項）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・年10日以上付与される方には、会社が年5日を取得させる義務があります。違反には30万円以下の罰金が定められています</li>
              <li>・労働基準監督署などの定期監督等では、令和7年に12,962件の第39条違反が確認されました（監督した145,797事業場の8.9％にあたる件数）</li>
              <li>・令和8年の調査では、取得率の平均は68.5％、情報通信業は68.7％でした</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、労働基準法の条文と厚生労働省の公表資料をもとに整理しています。個別の事情が違法にあたるかどうかは、労働基準監督署などの専門機関にご確認ください。退職時の有給消化については、<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">退職時の有給消化</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "厚生労働省「令和8年就労条件総合調査の概況」",
            "厚生労働省「労働基準監督年報」令和4年〜令和7年（令和7年は2026年12月28日公表）",
            "労働基準法（e-Gov法令検索）",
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

        <section id="right" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有給休暇が発生する条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社に有給休暇の制度がない場合や、「うちには有給はない」と説明された場合でも、次の2つを満たすと、法律にもとづいて有給休暇が発生します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>雇入れの日から6か月間、継続して勤務していること</li>
            <li>全労働日の8割以上に出勤していること</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            週5日勤務の方などの付与日数は次のとおりです。週の所定労働日数が少ない方には、日数に応じた付与（比例付与）があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">継続勤務年数</th><th className="border border-slate-200 px-3 py-2 text-right">6か月</th><th className="border border-slate-200 px-3 py-2 text-right">1年6か月</th><th className="border border-slate-200 px-3 py-2 text-right">2年6か月</th><th className="border border-slate-200 px-3 py-2 text-right">3年6か月</th><th className="border border-slate-200 px-3 py-2 text-right">4年6か月</th><th className="border border-slate-200 px-3 py-2 text-right">5年6か月</th><th className="border border-slate-200 px-3 py-2 text-right">6年6か月以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">付与日数</td><td className="border border-slate-200 px-3 py-2 text-right">10日</td><td className="border border-slate-200 px-3 py-2 text-right">11日</td><td className="border border-slate-200 px-3 py-2 text-right">12日</td><td className="border border-slate-200 px-3 py-2 text-right">14日</td><td className="border border-slate-200 px-3 py-2 text-right">16日</td><td className="border border-slate-200 px-3 py-2 text-right">18日</td><td className="border border-slate-200 px-3 py-2 text-right">20日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：労働基準法第39条第1項・第2項。各年の出勤率が8割以上の場合の日数です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            有給休暇を請求できる権利の時効は2年です（労働基準法第115条）。使い切れなかった日数は、翌年度まで繰り越されます。
          </p>
        </section>

        <section id="refuse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社が有給休暇を拒否できる条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社は、請求された日に有給休暇を与えることが「事業の正常な運営を妨げる場合」に限り、別の日に変更できます。これを時季変更権といいます。取得そのものをなくす権利ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">会社の対応</th><th className="border border-slate-200 px-3 py-2 text-left">法律上の扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">同じ日に多数の希望者が重なり、全員には与えられないため、別の日に変更する</td><td className="border border-slate-200 px-3 py-2">厚生労働省の資料が、変更できる場合の例として挙げています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">理由を示さず、いつなら取得できるかも伝えずに断る</td><td className="border border-slate-200 px-3 py-2">時季変更権は「他の時季に与える」ための規定です。別の日を示さない拒否は、規定の趣旨に合いません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">有給休暇を取ったことを理由に、賞与の査定で欠勤と同じ扱いにする</td><td className="border border-slate-200 px-3 py-2">不利益な取扱いをしないようにしなければならないと定められています（同法第136条）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の夏季休暇などの特別休暇を取らせ、年5日に数える</td><td className="border border-slate-200 px-3 py-2">法定の有給休暇とは別の特別休暇は、原則として年5日に含められません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労使協定を結び、会社があらかじめ取得日を決める（計画的付与）</td><td className="border border-slate-200 px-3 py-2">5日を超える部分について認められています（同法第39条第6項）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：労働基準法、厚生労働省「年5日の年次有給休暇の確実な取得 わかりやすい解説」。2行目は、条文をもとにした当サイトの整理です。</p>
        </section>

        <section id="five" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年5日の取得義務と罰則</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2019年4月から、有給休暇が年10日以上付与される労働者について、会社は基準日（付与日）から1年以内に5日を取得させる義務を負っています。管理監督者や有期雇用の方も対象です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の解説では、会社が日付を指定しただけでは足りず、実際に5日を取得していなければ法違反として取り扱うとされています。本人が指定日に自分の判断で出勤し、会社がその労働を受け取った場合も同じです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">違反の内容</th><th className="border border-slate-200 px-3 py-2 text-left">罰則</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">年5日の有給休暇を取得させなかった</td><td className="border border-slate-200 px-3 py-2">30万円以下の罰金</td><td className="border border-slate-200 px-3 py-2">第39条第7項・第120条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">請求された時季に有給休暇を与えなかった</td><td className="border border-slate-200 px-3 py-2">6か月以下の拘禁刑または30万円以下の罰金</td><td className="border border-slate-200 px-3 py-2">第39条（第7項を除く）・第119条</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">厚生労働省の解説によると、監督指導で違反が認められた場合は、原則として是正に向けた指導が行われます。違反があると直ちに罰則が科されるわけではありません。</p>
        </section>

        <section id="violation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有給休暇に関する違反件数の推移</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は2026年12月28日に、令和7年の労働基準監督年報を公表しました。労働基準監督署などが行った定期監督等のうち、第39条（年次有給休暇）の違反が確認された件数は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年</th><th className="border border-slate-200 px-3 py-2 text-right">定期監督等を行った事業場</th><th className="border border-slate-200 px-3 py-2 text-right">第39条の違反</th><th className="border border-slate-200 px-3 py-2 text-right">監督した事業場に対する割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和4年</td><td className="border border-slate-200 px-3 py-2 text-right">142,611</td><td className="border border-slate-200 px-3 py-2 text-right">14,264件</td><td className="border border-slate-200 px-3 py-2 text-right">10.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和5年</td><td className="border border-slate-200 px-3 py-2 text-right">139,215</td><td className="border border-slate-200 px-3 py-2 text-right">12,965件</td><td className="border border-slate-200 px-3 py-2 text-right">9.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年</td><td className="border border-slate-200 px-3 py-2 text-right">142,477</td><td className="border border-slate-200 px-3 py-2 text-right">12,648件</td><td className="border border-slate-200 px-3 py-2 text-right">8.9％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">令和7年</td><td className="border border-slate-200 px-3 py-2 text-right">145,797</td><td className="border border-slate-200 px-3 py-2 text-right">12,962件</td><td className="border border-slate-200 px-3 py-2 text-right">8.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「労働基準監督年報」（令和4年〜令和7年）の「定期監督等実施状況・法違反状況」。割合は当サイトが算出しました。監督の対象は無作為に選ばれた事業場ではないため、日本の会社全体の違反率を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年の労働基準法違反を条文別に見ると、労働時間（第32条）19,252件、割増賃金（第37条）19,181件、労働条件の明示（第15条）19,049件に次いで、年次有給休暇は4番目に多い件数でした。
          </p>
        </section>

        <section id="rate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種別・企業規模別の取得率</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の令和8年就労条件総合調査によると、2025年の1年間に付与された有給休暇は1人平均18.0日で、実際に取得されたのは12.3日でした。取得率68.5％は、昭和59年以降で最も高い値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">付与日数</th><th className="border border-slate-200 px-3 py-2 text-right">取得日数</th><th className="border border-slate-200 px-3 py-2 text-right">取得率</th><th className="border border-slate-200 px-3 py-2 text-right">取得しなかった日数</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">18.0日</td><td className="border border-slate-200 px-3 py-2 text-right">12.3日</td><td className="border border-slate-200 px-3 py-2 text-right">68.5％</td><td className="border border-slate-200 px-3 py-2 text-right">5.7日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">18.7日</td><td className="border border-slate-200 px-3 py-2 text-right">12.8日</td><td className="border border-slate-200 px-3 py-2 text-right">68.7％</td><td className="border border-slate-200 px-3 py-2 text-right">5.9日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">複合サービス事業（最も高い業種）</td><td className="border border-slate-200 px-3 py-2 text-right">19.8日</td><td className="border border-slate-200 px-3 py-2 text-right">16.0日</td><td className="border border-slate-200 px-3 py-2 text-right">80.8％</td><td className="border border-slate-200 px-3 py-2 text-right">3.8日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">金融業，保険業</td><td className="border border-slate-200 px-3 py-2 text-right">20.5日</td><td className="border border-slate-200 px-3 py-2 text-right">15.3日</td><td className="border border-slate-200 px-3 py-2 text-right">74.6％</td><td className="border border-slate-200 px-3 py-2 text-right">5.2日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">19.0日</td><td className="border border-slate-200 px-3 py-2 text-right">13.9日</td><td className="border border-slate-200 px-3 py-2 text-right">72.9％</td><td className="border border-slate-200 px-3 py-2 text-right">5.1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">卸売業，小売業</td><td className="border border-slate-200 px-3 py-2 text-right">17.7日</td><td className="border border-slate-200 px-3 py-2 text-right">11.1日</td><td className="border border-slate-200 px-3 py-2 text-right">62.4％</td><td className="border border-slate-200 px-3 py-2 text-right">6.6日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宿泊業，飲食サービス業（最も低い業種）</td><td className="border border-slate-200 px-3 py-2 text-right">15.3日</td><td className="border border-slate-200 px-3 py-2 text-right">8.9日</td><td className="border border-slate-200 px-3 py-2 text-right">58.1％</td><td className="border border-slate-200 px-3 py-2 text-right">6.4日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">18.8日</td><td className="border border-slate-200 px-3 py-2 text-right">13.1日</td><td className="border border-slate-200 px-3 py-2 text-right">69.9％</td><td className="border border-slate-200 px-3 py-2 text-right">5.7日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">300〜999人</td><td className="border border-slate-200 px-3 py-2 text-right">18.0日</td><td className="border border-slate-200 px-3 py-2 text-right">12.3日</td><td className="border border-slate-200 px-3 py-2 text-right">68.5％</td><td className="border border-slate-200 px-3 py-2 text-right">5.7日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100〜299人</td><td className="border border-slate-200 px-3 py-2 text-right">17.8日</td><td className="border border-slate-200 px-3 py-2 text-right">12.2日</td><td className="border border-slate-200 px-3 py-2 text-right">68.3％</td><td className="border border-slate-200 px-3 py-2 text-right">5.6日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜99人</td><td className="border border-slate-200 px-3 py-2 text-right">16.9日</td><td className="border border-slate-200 px-3 py-2 text-right">11.1日</td><td className="border border-slate-200 px-3 py-2 text-right">65.9％</td><td className="border border-slate-200 px-3 py-2 text-right">5.8日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和8年就労条件総合調査の概況」第5表。常用労働者30人以上の民営法人が対象です。取得しなかった日数は、付与日数から取得日数を引いて当サイトが算出しました。繰越分は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの勤務先が多い情報通信業の取得率は、全体の平均とほぼ同じです。企業規模による差は、1,000人以上と30〜99人の間で4.0ポイントでした。
          </p>
        </section>

        <section id="action" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有給休暇が取れないときの対応手順</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>付与日数と残日数を確認する</strong>：給与明細、勤怠システム、就業規則で確認します。会社には、労働者ごとの年次有給休暇管理簿を作成する義務があります。</li>
            <li><strong>日付を指定し、記録が残る方法で請求する</strong>：メールや申請システムを使い、請求日と会社の回答を保存します。</li>
            <li><strong>断られた場合は、理由と代わりの日を確認する</strong>：時季変更権の行使であれば、別の日に取得できるはずです。</li>
            <li><strong>社内の窓口に相談する</strong>：人事部門や労働組合に、記録を示して相談します。</li>
            <li><strong>労働基準監督署に相談する</strong>：法律に違反する事実がある場合、労働者は監督署などに申告できます。申告を理由とする解雇や不利益な取扱いは禁止されています（労働基準法第104条）。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            客先に常駐して働くSESのエンジニアの場合も、有給休暇を与える義務を負うのは雇用契約を結んでいる会社です。常駐先の都合で取りにくいときは、まず自社の上司や営業担当に、日程の調整を求めることになります。契約形態の見分け方は、<Link href="/knowledge/ses-identify/" className="text-blue-600 hover:underline">SESの見分け方</Link>で説明しています。
          </p>
        </section>

        <section id="jobchange" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先の有給休暇の取りやすさを確かめる方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            状況が改善しない場合は、転職も選択肢になります。応募前や面接では、次の点を確認すると判断しやすくなります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>有給休暇の平均取得日数または取得率と、その集計対象の年度</li>
            <li>配属予定の部署での取得状況と、休む際の業務の引き継ぎ方法</li>
            <li>入社時に有給休暇が付与されるか、法律どおり6か月後の付与か</li>
            <li>計画的付与の日数（自由に使える日数がその分少なくなります）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和8年の調査では、計画的付与の制度がある企業は34.8％で、そのうち74.1％が年5〜6日の設定でした。取得率が高くても、会社が日を決めている分が含まれる場合があります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「労働基準法」：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>厚生労働省「年5日の年次有給休暇の確実な取得 わかりやすい解説」：<a href="https://www.mhlw.go.jp/content/001140963.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001140963.pdf</a></li>
            <li>厚生労働省「令和8年就労条件総合調査の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/26/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/26/dl/gaikyou.pdf</a></li>
            <li>厚生労働省「労働基準監督年報」（各年の一覧）：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/kantoku01/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/kantoku01/</a></li>
            <li>厚生労働省「令和7年 労働基準監督年報」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/kantoku01/dl/r07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/kantoku01/dl/r07.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職時の有給消化", href: "/knowledge/paid-leave/" },
              { name: "転職に関わる労働法", href: "/knowledge/labor-law/" },
              { name: "ブラック企業の見分け方", href: "/knowledge/black-company/" },
              { name: "ワークライフバランス", href: "/knowledge/work-life-balance/" },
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
