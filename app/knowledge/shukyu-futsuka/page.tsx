import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "完全週休2日制と週休2日制の違い｜年間休日の目安を当サイトが計算、情報通信業の導入率95.7％【2026年】";
const DESCRIPTION =
  "完全週休2日制は毎週2日の休みがある制度、週休2日制は月1回以上週2日の休みがある制度です。ハローワークの求人票の定義と労働基準法で違いを整理し、2027年の暦で年間休日の目安を計算しました。情報通信業の採用率も比較しています。";
const URL = "/knowledge/shukyu-futsuka/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "完全週休2日制と週休2日制の定義" },
  { id: "law", label: "労働基準法の休日・労働時間との関係" },
  { id: "calc", label: "週休制の形態別の年間休日の目安（2026年・2027年の暦で計算）" },
  { id: "stats", label: "統計で見る週休制と年間休日（情報通信業と産業計の比較）" },
  { id: "check", label: "求人票で確認する項目" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "完全週休2日制と週休2日制はどちらが休みが多いですか？",
    a: "完全週休2日制のほうが多くなります。完全週休2日制は毎週2日の休みがあり、週休2日制は月に1回以上週2日の休みがあればよいため、ほかの週は休みが1日の場合があります。2027年の暦で、祝日・年末年始の扱いを同じにして計算すると、隔週で土曜出勤がある場合は年間で26日程度少なくなります（当サイト算出）。",
  },
  {
    q: "完全週休2日制なら土日祝日は休みですか？",
    a: "必ずしも休みとは限りません。完全週休2日制は毎週2日休みがあるという意味で、休む曜日や祝日の扱いは含みません。土日が毎週休みの場合、ハローワークの求人情報では「週休二日制（土日休）」のアイコンが表示されます。曜日と祝日の扱いは求人票の「休日」欄でご確認ください。",
  },
  {
    q: "週休2日制は法律で義務づけられていますか？",
    a: "義務づけられていません。労働基準法第35条が定めるのは、毎週少なくとも1回（または4週間で4日以上）の休日です。ただし、第32条で労働時間が原則1週40時間とされているため、1日8時間勤務の会社では、変形労働時間制を使わない限り週2日程度の休みが必要になります。",
  },
  {
    q: "年間休日120日はどのくらいの休みですか？",
    a: "2027年の暦では、土日（104日）と平日に当たる祝日・振替休日（16日）を合計すると120日になります（当サイト算出）。年末年始の平日3日も休む場合は123日です。厚生労働省「令和7年就労条件総合調査」では、年間休日120日以上の企業は産業計で39.3％、情報通信業で90.6％です。",
  },
  {
    q: "IT企業はほとんどが完全週休2日制ですか？",
    a: "厚生労働省「令和7年就労条件総合調査」では、情報通信業で完全週休2日制を採用している企業は95.7％、適用される労働者は96.7％です。ただし、客先常駐や運用・保守の業務では、配属先のカレンダーやシフトに合わせて休日が決まる場合があるため、配属先の休日も確認することをおすすめします。",
  },
];

export default function ShukyuFutsukaPage() {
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
          { name: "週休2日制の違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">完全週休2日制と週休2日制の違い｜年間休日の目安と情報通信業の導入率</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】完全週休2日制と週休2日制の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>完全週休2日制は「毎週」必ず2日の休みがある制度です。週休2日制は、月に1回以上は週2日の休みがあるものの、ほかの週は休みが1日の場合を含む制度です。ハローワークの求人票では、前者が「毎週」、後者が「その他」と表示されます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・2027年の暦で計算すると、土日が毎週休みで祝日と年末年始（12月29日〜1月3日）も休む場合の年間休日は123日、隔週で土曜出勤がある週休2日制では97日が目安です（当サイト算出）</li>
              <li>・厚生労働省「令和7年就労条件総合調査」では、完全週休2日制を採用している企業は産業計で65.5％、情報通信業で95.7％です</li>
              <li>・完全週休2日制でも、祝日や土日が休みとは限りません。求人票の「休日」欄と「年間休日数」もあわせて確認することをおすすめします</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            求人票では「完全週休2日制」と「週休2日制」が使い分けられていますが、1文字の違いで年間の休日数は大きく変わります。本記事では、ハローワークの求人票の定義、労働基準法の休日と労働時間の規定、厚生労働省の統計をもとに、両者の違いを整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            あわせて、内閣府が公表している2026年・2027年の国民の祝日をもとに、週休制の形態ごとの年間休日の目安を当サイトで計算し、情報通信業と産業計の週休制・年間休日を比較しています。求人票全体の読み方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "厚生労働省 令和7年就労条件総合調査（結果の概況・e-Stat 第2表〜第5表）",
            "ハローワーク 大卒等求人票の見方・求人申込書（大卒等）の書き方のポイント・求人者マイページ利用者マニュアル",
            "労働基準法 第32条・第32条の2・第32条の4・第35条・第89条（e-Gov 法令API v2、2026年12月20日時点の条文）",
            "内閣府 国民の祝日について（令和8年・令和9年）",
            "年間休日の目安・情報通信業と産業計の比較は当サイト算出・集計",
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

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">完全週休2日制と週休2日制の定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            法律には「完全週休2日制」「週休2日制」という用語の定義はありません。求人票での意味は、ハローワークの資料と厚生労働省の統計調査の区分で確認できます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">ハローワーク求人票の表示</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">完全週休2日制</td><td className="border border-slate-200 px-3 py-2">毎週、2日の休みがある制度</td><td className="border border-slate-200 px-3 py-2">「週休二日制」欄が「毎週」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休2日制</td><td className="border border-slate-200 px-3 py-2">月に1回以上は週2日の休みがあるが、毎週ではない制度（月3回・隔週・月2回・月1回など）</td><td className="border border-slate-200 px-3 py-2">「週休二日制」欄が「その他」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休2日制ではない</td><td className="border border-slate-200 px-3 py-2">週2日の休みがある週がない（週休1日制・週休1日半制など）</td><td className="border border-slate-200 px-3 py-2">「週休二日制」欄が「なし」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休二日制（土日休）</td><td className="border border-slate-200 px-3 py-2">土日が毎週休みの週休2日制</td><td className="border border-slate-200 px-3 py-2">求人情報のアイコンとして表示</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ハローワーク「大卒等求人票の見方」「求人申込書（大卒等）の書き方のポイント」「求人者マイページ 利用者マニュアル」、厚生労働省「令和7年就労条件総合調査」の週休制の区分（「完全週休2日制より休日日数が実質的に少ない制度」は、月3回、隔週、月2回、月1回の週休2日制等と定義されています）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの「求人申込書（大卒等）の書き方のポイント」では、事業主は「週休二日制」欄に、完全週休二日制を実施している場合は「毎週」、それ以外の形態で週休二日制を実施している場合は「その他」、週休二日制を実施していない場合は「なし」を選ぶとされています。求職者向けの「大卒等求人票の見方」も同じ区分で説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">「完全週休2日制」は土日祝休みという意味ではありません</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            完全週休2日制は「毎週2日休み」という意味であり、休む曜日や祝日の扱いは含みません。平日に2日休むシフト制でも完全週休2日制に当たります。また、祝日が出勤日となる会社もあります。ハローワークの求人情報では、土日が毎週休みの場合に限って「週休二日制（土日休）」のアイコンが表示される仕組みになっています。曜日と祝日の扱いは、求人票の「休日」欄や、会社が定める年間カレンダーでご確認ください。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働基準法の休日・労働時間との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法が義務づけているのは週休2日ではなく、<strong>毎週少なくとも1回の休日</strong>（第35条第1項）です。4週間を通じて4日以上の休日を与える場合は、この規定は適用されません（同条第2項）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、労働時間は原則として1週40時間・1日8時間を超えてはならないとされています（第32条）。1日の所定労働時間が8時間の会社では、1週間に5日を超えて所定労働日を設けると週40時間を超えるため、結果として週2日程度の休みが必要になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">労働基準法の規定（要旨）</th><th className="border border-slate-200 px-3 py-2 text-left">条文</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">法定休日</td><td className="border border-slate-200 px-3 py-2">毎週少なくとも1回。4週間を通じ4日以上でも可</td><td className="border border-slate-200 px-3 py-2">第35条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間の上限</td><td className="border border-slate-200 px-3 py-2">1週40時間・1日8時間（休憩時間を除く）</td><td className="border border-slate-200 px-3 py-2">第32条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1か月単位の変形労働時間制</td><td className="border border-slate-200 px-3 py-2">労使協定または就業規則により、1か月以内の期間を平均して週40時間以内とする定め</td><td className="border border-slate-200 px-3 py-2">第32条の2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1年単位の変形労働時間制</td><td className="border border-slate-200 px-3 py-2">労使協定により、1年以内の対象期間を平均して週40時間以内とする定め</td><td className="border border-slate-200 px-3 py-2">第32条の4</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            1日8時間勤務で土曜出勤の週がある週休2日制（隔週など）では、6日勤務の週が48時間となり、第32条の原則を超えます。このため、1日の所定労働時間を短くするか、変形労働時間制（第32条の2・第32条の4）を採用して期間平均で週40時間以内に収める必要があります。週休2日制の求人では、1日の所定労働時間と変形労働時間制の有無もあわせて確認すると、実際の働き方を把握しやすくなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">1日8時間勤務の場合の年間休日の下限の目安（当サイト算出）</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`1年の週数        ：365日 ÷ 7日 ＝ 約52.14週
年間の所定労働日数の上限：52.14週 × 5日（40時間 ÷ 8時間）＝ 約260.7日
年間休日の下限の目安  ：365日 － 260.7日 ＝ 約104.3日`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">変形労働時間制を採用していない場合の単純計算です。1日の所定労働時間が7時間30分の場合は同じ計算で約86.9日となり、所定労働時間が短いほど、法律上必要な休日日数の目安は少なくなります。</p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">週休制の形態別の年間休日の目安（2026年・2027年の暦で計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            内閣府が公表している令和8年（2026年）・令和9年（2027年）の国民の祝日（振替休日を含む）をもとに、週休制の形態ごとの年間休日を当サイトで計算しました。両年とも、祝日が土曜日に重なる日はありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">週休制の形態と休む日</th><th className="border border-slate-200 px-3 py-2 text-right">2026年</th><th className="border border-slate-200 px-3 py-2 text-right">2027年</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">完全週休2日制（土日）＋祝日＋年末年始</td><td className="border border-slate-200 px-3 py-2 text-right">125日</td><td className="border border-slate-200 px-3 py-2 text-right">123日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">完全週休2日制（土日）＋祝日</td><td className="border border-slate-200 px-3 py-2 text-right">121日</td><td className="border border-slate-200 px-3 py-2 text-right">120日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">完全週休2日制（土日）のみ（祝日は出勤）</td><td className="border border-slate-200 px-3 py-2 text-right">104日</td><td className="border border-slate-200 px-3 py-2 text-right">104日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休2日制・隔週（土曜は26回休み）＋祝日＋年末年始</td><td className="border border-slate-200 px-3 py-2 text-right">99日</td><td className="border border-slate-200 px-3 py-2 text-right">97日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休2日制・隔週（土曜は26回休み）＋祝日</td><td className="border border-slate-200 px-3 py-2 text-right">95日</td><td className="border border-slate-200 px-3 py-2 text-right">94日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休2日制・月1回（土曜は12回休み）＋祝日＋年末年始</td><td className="border border-slate-200 px-3 py-2 text-right">85日</td><td className="border border-slate-200 px-3 py-2 text-right">83日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休2日制・月1回（土曜は12回休み）＋祝日</td><td className="border border-slate-200 px-3 py-2 text-right">81日</td><td className="border border-slate-200 px-3 py-2 text-right">80日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。土曜日・日曜日は各年52日。平日に当たる祝日・振替休日は2026年17日、2027年16日。年末年始は12月29日〜1月3日とし、土日・祝日と重ならない平日（2026年は1月2日と12月29〜31日の4日、2027年は12月29〜31日の3日）を加えています。夏季休暇・会社記念日など会社独自の休日は含めていません。隔週・月1回の土曜休みの回数は概数で、実際の日数は会社の年間カレンダーにより異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            完全週休2日制と週休2日制の差は、同じ祝日・年末年始の扱いでも、隔週土曜出勤なら年間26日程度、月1回の土曜休みなら年間40日程度になります（当サイト算出）。求人票の「年間休日数」が120日前後であれば、土日・祝日がおおむね休みとなる水準と読み取れますが、曜日の内訳は会社によって異なるため、目安としてお考えください。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">厚生労働省の就労条件総合調査では、年間休日総数は、週休日と、国民の祝日・年末年始・夏季休暇・会社記念日などで会社の休日とされている日の合計で、年次有給休暇は含まないと定義されています。求人票の年間休日数も、一般に有給休暇を含まない数字としてご確認ください。</p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計で見る週休制と年間休日（情報通信業と産業計の比較）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年就労条件総合調査」（常用労働者30人以上を雇用する民営企業が対象、令和7年1月1日現在の状況）の産業別の表から、情報通信業と産業計を当サイトで抜き出して比較しました。企業割合は「企業で最も多くの労働者に適用される週休制」による割合、適用労働者割合は労働者数で見た割合です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業</th><th className="border border-slate-200 px-3 py-2 text-right">産業計</th><th className="border border-slate-200 px-3 py-2 text-right">差</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">完全週休2日制を採用している企業割合</td><td className="border border-slate-200 px-3 py-2 text-right">95.7％</td><td className="border border-slate-200 px-3 py-2 text-right">65.5％</td><td className="border border-slate-200 px-3 py-2 text-right">30.2ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休2日制（完全週休2日制より休日日数が少ない制度）の企業割合</td><td className="border border-slate-200 px-3 py-2 text-right">2.3％</td><td className="border border-slate-200 px-3 py-2 text-right">27.1％</td><td className="border border-slate-200 px-3 py-2 text-right">−24.8ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">週休1日制または週休1日半制の企業割合</td><td className="border border-slate-200 px-3 py-2 text-right">1.0％</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td><td className="border border-slate-200 px-3 py-2 text-right">−4.6ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">完全週休2日制が適用される労働者割合</td><td className="border border-slate-200 px-3 py-2 text-right">96.7％</td><td className="border border-slate-200 px-3 py-2 text-right">73.3％</td><td className="border border-slate-200 px-3 py-2 text-right">23.4ポイント</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1企業平均の年間休日総数</td><td className="border border-slate-200 px-3 py-2 text-right">122.2日</td><td className="border border-slate-200 px-3 py-2 text-right">112.4日</td><td className="border border-slate-200 px-3 py-2 text-right">9.8日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者1人平均の年間休日総数</td><td className="border border-slate-200 px-3 py-2 text-right">123.2日</td><td className="border border-slate-200 px-3 py-2 text-right">116.6日</td><td className="border border-slate-200 px-3 py-2 text-right">6.6日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年間休日120日以上の企業割合（120〜129日＋130日以上）</td><td className="border border-slate-200 px-3 py-2 text-right">90.6％</td><td className="border border-slate-200 px-3 py-2 text-right">39.3％</td><td className="border border-slate-200 px-3 py-2 text-right">51.3ポイント</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 令和7年就労条件総合調査 第2表・第3表・第4表・第5表をもとに当サイト集計。年間休日総数は令和6年1年間の実績です。年間休日120日以上の割合は、第4表の「120〜129日」（情報通信業88.8％、産業計37.3％）と「130日以上」（同1.8％、2.0％）の合計です。情報通信業には、ソフトウェア業・情報処理サービス業のほか、通信業・放送業・映像制作業なども含まれます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業では、完全週休2日制の企業が9割を超え、年間休日も120〜129日の企業が88.8％を占めています。上の計算で示した「土日＋祝日（＋年末年始）」の120〜125日と近い水準です。一方、産業計では週休2日制（完全ではない形態）の企業が27.1％あり、他業界から情報通信業へ転職する場合と、情報通信業の中で転職する場合とでは、休日の前提が異なる点に注意が必要です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">企業規模別の完全週休2日制の採用割合と年間休日（産業計）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">企業規模</th><th className="border border-slate-200 px-3 py-2 text-right">完全週休2日制の企業割合</th><th className="border border-slate-200 px-3 py-2 text-right">完全週休2日制の適用労働者割合</th><th className="border border-slate-200 px-3 py-2 text-right">1企業平均年間休日総数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">77.9％</td><td className="border border-slate-200 px-3 py-2 text-right">79.0％</td><td className="border border-slate-200 px-3 py-2 text-right">117.7日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">300〜999人</td><td className="border border-slate-200 px-3 py-2 text-right">73.2％</td><td className="border border-slate-200 px-3 py-2 text-right">74.8％</td><td className="border border-slate-200 px-3 py-2 text-right">116.2日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100〜299人</td><td className="border border-slate-200 px-3 py-2 text-right">70.7％</td><td className="border border-slate-200 px-3 py-2 text-right">72.3％</td><td className="border border-slate-200 px-3 py-2 text-right">114.5日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜99人</td><td className="border border-slate-200 px-3 py-2 text-right">62.6％</td><td className="border border-slate-200 px-3 py-2 text-right">63.8％</td><td className="border border-slate-200 px-3 py-2 text-right">111.2日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">産業計</td><td className="border border-slate-200 px-3 py-2 text-right">65.5％</td><td className="border border-slate-200 px-3 py-2 text-right">73.3％</td><td className="border border-slate-200 px-3 py-2 text-right">112.4日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年就労条件総合調査 結果の概況」第2表〜第4表。完全週休2日制の企業割合は令和6年調査の56.7％から8.8ポイント上昇しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            産業計では、企業規模が小さいほど完全週休2日制の割合が低く、年間休日も少ない傾向があります。大企業から中小規模のSIerや事業会社へ移る転職では、週休制の形態と年間休日数を内定前に確認しておくことをおすすめします。IT業界の労働時間や離職率は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link>で公的統計をもとに整理しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人票で確認する項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            完全週休2日制か週休2日制かに加えて、以下の項目を確認すると、実際の休日数を把握しやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>「週休二日制」欄</strong>：「毎週」なら完全週休2日制、「その他」なら毎週ではない週休2日制です。</li>
            <li><strong>「休日」欄</strong>：土日・祝日など、どの曜日が休みか。祝日が休みでない場合は年間休日が16〜17日程度少なくなります（2026年・2027年の暦の場合、当サイト算出）。</li>
            <li><strong>「年間休日数」</strong>：週休日と祝日・年末年始・夏季休暇などを合計した日数です。有給休暇は含みません。</li>
            <li><strong>1日の所定労働時間と変形労働時間制の有無</strong>：週休2日制（隔週など）の場合、週40時間に収める方法の確認に役立ちます。</li>
            <li><strong>休日出勤の有無と頻度</strong>：休日労働は年間休日の数字には表れません。時間外・休日労働の上限は<Link href="/knowledge/overtime-45-hours/" className="text-blue-600 hover:underline">残業45時間は違法か</Link>で解説しています。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の内容は、内定時に交付される労働条件通知書で最終的に確認できます。休日は労働基準法第89条で就業規則の必要記載事項とされているため、不明な点は面接やオファー面談で質問し、書面で確認することが確実です。週休3日制の求人を検討している場合は、<Link href="/purpose/four-day-week/" className="text-blue-600 hover:underline">週休3日制のエンジニア求人の見極め方</Link>もご覧ください。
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
            <li>厚生労働省「令和7年就労条件総合調査 結果の概況」労働時間制度（第2表〜第4表、6〜7ページ）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou01.pdf</a></li>
            <li>厚生労働省「令和7年就労条件総合調査」調査の概要（調査の範囲及び対象・調査の時期）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf</a></li>
            <li>厚生労働省「令和7年就労条件総合調査」主な用語の定義（年間休日総数）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/yougo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/yougo.pdf</a></li>
            <li>e-Stat 令和7年就労条件総合調査 第2表「企業規模・産業、主な週休制の形態別企業割合」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425669&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425669&fileKind=4</a></li>
            <li>e-Stat 令和7年就労条件総合調査 第3表「企業規模・産業、週休制の形態別適用労働者割合」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425670&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425670&fileKind=4</a></li>
            <li>e-Stat 令和7年就労条件総合調査 第4表「企業規模・産業、年間休日総数階級別企業割合及び１企業平均年間休日総数」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425671&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425671&fileKind=4</a></li>
            <li>e-Stat 令和7年就労条件総合調査 第5表「企業規模・産業、年間休日総数階級別適用労働者割合及び労働者１人平均年間休日総数」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425672&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040425672&fileKind=4</a></li>
            <li>ハローワーク「大卒等求人票の見方」（⑲「週休二日制」）：<a href="https://www.hellowork.mhlw.go.jp/doc/daisotsu_kyuujin_mikata.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/daisotsu_kyuujin_mikata.pdf</a></li>
            <li>ハローワーク「求人申込書（大卒等）の書き方のポイント」（【休日等】、4/6ページ）：<a href="https://www.hellowork.mhlw.go.jp/doc/daisotsu_kyujin_kakikata.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/daisotsu_kyujin_kakikata.pdf</a></li>
            <li>ハローワークインターネットサービス「求人者マイページ 利用者マニュアル」第2.0版 2026年3月（3.2 求人者マイページホーム画面の見方）：<a href="https://www.hellowork.mhlw.go.jp/doc/kyuujin_mp_manual.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/kyuujin_mp_manual.pdf</a></li>
            <li>e-Gov 法令検索「労働基準法」（第32条・第32条の2・第32条の4・第35条・第89条。e-Gov 法令API v2 で2026年12月20日時点の条文を確認）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>内閣府「国民の祝日について」（令和8年・令和9年の国民の祝日）：<a href="https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "IT業界はブラックか", href: "/knowledge/it-industry-working-conditions/" },
              { name: "残業45時間は違法か", href: "/knowledge/overtime-45-hours/" },
              { name: "時差出勤とフレックスの違い", href: "/knowledge/staggered-work-flextime/" },
              { name: "週休3日制のエンジニア求人の見極め方", href: "/purpose/four-day-week/" },
              { name: "残業少なめIT企業の見極め方", href: "/purpose/no-overtime/" },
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
