import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "時差出勤とフレックスの違い｜残業代・届出・始業時刻の決め方を比較、育児中の社員向け導入率はIT業78.0％と62.1％【2026年】";
const DESCRIPTION =
  "時差出勤とフレックスタイム制の違いを、労働基準法と厚生労働省の資料で整理しました。始業時刻を誰が決めるか、残業代の計算、労使協定の要否を表で比較し、同じ働き方での残業時間の計算例と、育児中の社員向けの導入率を掲載しています。";
const URL = "/knowledge/staggered-work-flextime/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "時差出勤とフレックスタイム制の比較" },
  { id: "overtime", label: "同じ働き方で残業代はどう変わるか" },
  { id: "rate", label: "導入している会社の割合" },
  { id: "childcare", label: "育児中の社員は時差出勤を選べる場合がある" },
  { id: "check", label: "求人票と面接で確認する点" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "時差出勤とフレックスはどちらが自由ですか？",
    a: "日によって働く長さを変えられるため、フレックスの方が自由度は高くなります。ただしコアタイムが長い会社では、時差出勤との差が小さくなります。",
  },
  {
    q: "時差出勤で9時から18時を10時から19時に変えると残業になりますか？",
    a: "労働時間の長さが変わらなければ、残業にはなりません。終業時刻を過ぎて働いた分は、1日8時間を超えると割増賃金の対象になります。",
  },
  {
    q: "フレックスなら遅刻はありませんか？",
    a: "コアタイムがある場合、その開始に遅れると遅刻の扱いになることがあります。扱いは就業規則で確認してください。コアタイムがない場合は、会議などの約束の時刻を守ることが求められます。",
  },
  {
    q: "時差出勤は会社に申請すれば必ず認められますか？",
    a: "必ず認められるとは限りません。就業規則に制度があるかと、対象者の条件によります。3歳から小学校入学前の子を育てる人は、会社が用意した措置に時差出勤が含まれていれば選べます。",
  },
];

export default function StaggeredWorkFlextimePage() {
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
          { name: "時差出勤とフレックスの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">時差出勤とフレックスの違い｜始業時刻の決め方と残業代の比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】違いは「1日の労働時間が固定かどうか」</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>時差出勤は、1日の労働時間を変えずに始業と終業を前後にずらす働き方です。フレックスタイム制は、一定期間の総労働時間の中で、始業・終業の時刻と毎日の長さを働く人が決めます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・時差出勤の残業は1日ごと、フレックスの残業は清算期間（最長3か月）の合計で計算します。</li>
              <li>・フレックスには、就業規則の定めと労使協定が必要です。</li>
              <li>・情報通信業では、3歳までの子を育てる社員向けに、時差出勤型の制度がある事業所が78.0％、フレックスが62.1％です。</li>
              <li>・日によって働く長さを変えたい人にはフレックス、毎日同じ長さで通勤時間だけをずらしたい人には時差出勤が合います。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            このページは、労働基準法、育児・介護休業法と厚生労働省の手引きを2026年12月18日に確認して作成しました。実際の扱いは、勤務先の就業規則で決まります。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "労働基準法（e-Gov法令検索）",
            "厚生労働省「フレックスタイム制のわかりやすい解説＆導入の手引き」",
            "厚生労働省「令和7年度雇用均等基本調査」「令和7年就労条件総合調査」",
            "残業時間の比較は当サイトの計算例",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">時差出勤とフレックスタイム制の比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">時差出勤</th><th className="border border-slate-200 px-3 py-2 text-left">フレックスタイム制</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1日の労働時間</td><td className="border border-slate-200 px-3 py-2">固定（例：8時間）</td><td className="border border-slate-200 px-3 py-2">日によって変えられる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">始業・終業時刻</td><td className="border border-slate-200 px-3 py-2">会社が決めた範囲や区分から選ぶ、または会社が指定する</td><td className="border border-slate-200 px-3 py-2">働く人が決める</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">必ず働く時間帯</td><td className="border border-slate-200 px-3 py-2">始業から終業まで</td><td className="border border-slate-200 px-3 py-2">コアタイム（設けない会社もある）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">残業の数え方</td><td className="border border-slate-200 px-3 py-2">1日8時間・週40時間を超えた分</td><td className="border border-slate-200 px-3 py-2">清算期間の法定労働時間の総枠を超えた分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">必要な手続き</td><td className="border border-slate-200 px-3 py-2">就業規則で始業・終業の時刻を定める</td><td className="border border-slate-200 px-3 py-2">就業規則の定めと労使協定。清算期間が1か月を超える場合は届出も必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">早く帰った日の扱い</td><td className="border border-slate-200 px-3 py-2">早退になる</td><td className="border border-slate-200 px-3 py-2">総労働時間を満たせば問題ない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：労働基準法32条・32条の3・37条・89条、厚生労働省「フレックスタイム制のわかりやすい解説＆導入の手引き」をもとに当サイトが整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法には、フレックスタイム制の条文（32条の3）があります。時差出勤には同じような独立した条文がなく、始業・終業の時刻の変更として就業規則で定めます。
          </p>
        </section>

        <section id="overtime" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ働き方で残業代はどう変わるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所定労働時間が1日8時間の人が、月曜に10時間、火曜に6時間働いた場合で比べます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">日</th><th className="border border-slate-200 px-3 py-2 text-left">実際の労働時間</th><th className="border border-slate-200 px-3 py-2 text-left">時差出勤</th><th className="border border-slate-200 px-3 py-2 text-left">フレックス</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">月曜</td><td className="border border-slate-200 px-3 py-2">10時間</td><td className="border border-slate-200 px-3 py-2">残業2時間</td><td className="border border-slate-200 px-3 py-2">日ごとには判定しない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">火曜</td><td className="border border-slate-200 px-3 py-2">6時間</td><td className="border border-slate-200 px-3 py-2">2時間の早退</td><td className="border border-slate-200 px-3 py-2">日ごとには判定しない</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2日間の合計</td><td className="border border-slate-200 px-3 py-2">16時間</td><td className="border border-slate-200 px-3 py-2">残業2時間＋早退2時間</td><td className="border border-slate-200 px-3 py-2">増減なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの計算例です。フレックスは、残りの日が所定どおりで、清算期間の合計が総労働時間と同じになる場合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            フレックスタイム制で1か月を清算期間とする場合、法定労働時間の総枠は次のとおりです。これを超えた分が時間外労働になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月の日数</th><th className="border border-slate-200 px-3 py-2 text-right">法定労働時間の総枠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">31日</td><td className="border border-slate-200 px-3 py-2 text-right">177.1時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30日</td><td className="border border-slate-200 px-3 py-2 text-right">171.4時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">29日</td><td className="border border-slate-200 px-3 py-2 text-right">165.7時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">28日</td><td className="border border-slate-200 px-3 py-2 text-right">160.0時間</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省の手引き。40時間÷7日×暦日数で計算します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらの制度でも、午後10時から午前5時までの労働には深夜の割増賃金が必要です。始業を遅らせて夜遅くまで働く場合は、この時間帯にかかるかを確認してください。
          </p>
        </section>

        <section id="rate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">導入している会社の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の令和7年度雇用均等基本調査から、3歳までの子を育てる社員が使える制度の導入率をまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">産業</th><th className="border border-slate-200 px-3 py-2 text-right">始業・終業時刻の繰上げ・繰下げ</th><th className="border border-slate-200 px-3 py-2 text-right">フレックスタイム制度</th><th className="border border-slate-200 px-3 py-2 text-right">テレワーク等</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全産業</td><td className="border border-slate-200 px-3 py-2 text-right">56.3％</td><td className="border border-slate-200 px-3 py-2 text-right">25.0％</td><td className="border border-slate-200 px-3 py-2 text-right">16.1％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">78.0％</td><td className="border border-slate-200 px-3 py-2 text-right">62.1％</td><td className="border border-slate-200 px-3 py-2 text-right">69.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学術研究、専門・技術サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">62.5％</td><td className="border border-slate-200 px-3 py-2 text-right">31.6％</td><td className="border border-slate-200 px-3 py-2 text-right">38.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">48.8％</td><td className="border border-slate-200 px-3 py-2 text-right">23.1％</td><td className="border border-slate-200 px-3 py-2 text-right">14.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">金融業、保険業</td><td className="border border-slate-200 px-3 py-2 text-right">53.4％</td><td className="border border-slate-200 px-3 py-2 text-right">32.1％</td><td className="border border-slate-200 px-3 py-2 text-right">31.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年度雇用均等基本調査」付属統計表 第19表。常用労働者5人以上の事業所の割合で、育児中の社員に限った制度を含みます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児中の社員に限らず会社全体の制度として見ると、フレックスタイム制の導入は少なくなります。令和7年就労条件総合調査では、30人以上の企業の8.3％でした。1,000人以上では34.5％、30〜99人では4.9％です。フレックスを希望する場合は、規模の大きい会社を含めて探すと選択肢が増えます。
          </p>
        </section>

        <section id="childcare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育児中の社員は時差出勤を選べる場合がある</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2025年10月から、会社は3歳から小学校入学前の子を育てる社員のために、5つの措置から2つ以上を用意する義務があります。時差出勤とフレックスは、どちらも「始業時刻等の変更」に含まれます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>始業時刻等の変更（フレックスタイム制、または時差出勤の制度）</li>
            <li>テレワーク等（月10日以上）</li>
            <li>保育施設の設置運営等</li>
            <li>養育両立支援休暇（年10日以上）</li>
            <li>短時間勤務制度</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            社員は、会社が用意した措置の中から1つを選んで利用できます。会社が「始業時刻等の変更」を選んでいなければ、時差出勤を使えないことがあります。子どもの年齢ごとの制度は人事の窓口で確認してください。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人票と面接で確認する点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「時差出勤可」「フレックス」と書かれていても、使える範囲は会社によって異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">制度</th><th className="border border-slate-200 px-3 py-2 text-left">確認すること</th><th className="border border-slate-200 px-3 py-2 text-left">聞き方の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">時差出勤</td><td className="border border-slate-200 px-3 py-2">選べる時刻、申請の期限、対象者</td><td className="border border-slate-200 px-3 py-2">始業時刻は何時から何時まで選べますか。日ごとに変えられますか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">フレックス</td><td className="border border-slate-200 px-3 py-2">コアタイム、清算期間、朝会などの固定の予定</td><td className="border border-slate-200 px-3 py-2">コアタイムの前後に、参加が必要な定例会議はありますか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">共通</td><td className="border border-slate-200 px-3 py-2">客先で働く場合の扱い</td><td className="border border-slate-200 px-3 py-2">客先に常駐する場合も、同じ制度を使えますか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">共通</td><td className="border border-slate-200 px-3 py-2">固定残業代の有無</td><td className="border border-slate-200 px-3 py-2">固定残業代は何時間分で、超えた分はどう支払われますか</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人の探し方は<Link href="/purpose/flextime/" className="text-blue-600 hover:underline">フレックスタイム制の求人の見極め方</Link>、実際に働いた時間ではなく決めた時間で計算する制度は<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月18日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>労働基準法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>厚生労働省「フレックスタイム制のわかりやすい解説＆導入の手引き」：<a href="https://www.mhlw.go.jp/content/001140964.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001140964.pdf</a></li>
            <li>厚生労働省「育児・介護休業法 改正ポイントのご案内」：<a href="https://www.mhlw.go.jp/content/11900000/001259367.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001259367.pdf</a></li>
            <li>厚生労働省「令和7年度雇用均等基本調査」：<a href="https://www.mhlw.go.jp/toukei/list/dl/71-r07/06.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/71-r07/06.pdf</a></li>
            <li>厚生労働省「令和7年就労条件総合調査の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "フレックスタイム制の求人の見極め方", href: "/purpose/flextime/" },
              { name: "裁量労働制とは", href: "/knowledge/discretionary-work/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "36協定の月45時間", href: "/knowledge/overtime-45-hours/" },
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
