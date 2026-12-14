import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "職能給とは｜職務給との違い、基本給の決定要素の企業割合とジョブ型人事指針の事例を公的資料で解説【2026年】";
const DESCRIPTION =
  "職能給は職務遂行能力、職務給は職務の内容や大きさに応じて基本給を決める仕組みです。両者の違いを比較表で示し、令和4年就労条件総合調査の原表から基本給の決定要素別の企業割合を企業規模別・情報通信業別に抽出したうえで、ジョブ型人事指針の事例と転職時の確認点を整理しています。";
const URL = "/knowledge/shokunoukyu/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "職能給と職務給の意味と違い" },
  { id: "stats", label: "基本給の決定要素別の企業割合（令和4年就労条件総合調査）" },
  { id: "it", label: "情報通信業と産業計の比較（当サイト抽出）" },
  { id: "trend", label: "平成29年から令和4年への変化" },
  { id: "revision", label: "賃金制度を改定した企業の改定内容" },
  { id: "jobgata", label: "ジョブ型人事との関係（ジョブ型人事指針の事例）" },
  { id: "check", label: "転職時に求人票・面接で確認すること" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "職能給とは何ですか？",
    a: "従業員の職務遂行能力に応じて基本給を決める仕組みです。多くの場合、職能資格制度と組み合わせて運用されます。厚生労働省の就労条件総合調査では、職能資格制度を「労働者の職務遂行能力の発展段階に応じて、適切な資格等級を設定し、それをベースにして昇進や賃金の決定などを行う制度」と定義しています。なお、「職能給」「職務給」はいずれも法令で定義された用語ではなく、具体的な設計は企業ごとに異なります。",
  },
  {
    q: "職務給とは何ですか？職能給との違いは何ですか？",
    a: "職務給は、担当する職務の内容や大きさ（責任・権限など）に応じて基本給を決める仕組みです。職能給が「人の能力」を基準にするのに対し、職務給は「仕事」を基準にする点が異なります。内閣官房・経済産業省・厚生労働省の「ジョブ型人事指針」（令和6年8月28日）では、日立製作所が管理職の報酬を職務給に一本化し、職務の大きさに応じた処遇を進めている事例などが紹介されています。",
  },
  {
    q: "日本の企業では職能給と職務給のどちらが多いのですか？",
    a: "就労条件総合調査は「職能給」「職務給」という制度名ではなく、基本給の決定要素（複数回答）を調べています。令和4年調査では、管理職以外の基本給について「職務・職種など仕事の内容」を要素とする企業が76.4％、「職務遂行能力」が66.3％でした。複数回答のため、多くの企業が両方の要素を組み合わせていると考えられます。情報通信業では「職務遂行能力」が81.2％で、産業計より14.9ポイント高い値でした。",
  },
  {
    q: "ジョブ型人事に移行すると職能給はなくなるのですか？",
    a: "企業によって異なります。ジョブ型人事指針の事例では、日立製作所は2024年6月から本体の非管理職でも職能給から職務給に移行しています。一方、オムロンは主査未満の社員を「能力形成段階にある」として職能給で処遇し、三井化学は一般社員を職能資格制度で処遇しています。管理職は職務給、一般社員は職能給というように、職層で使い分ける例があります。",
  },
  {
    q: "職能給は年功序列と同じですか？",
    a: "同じではありません。就労条件総合調査でも「職務遂行能力」と「学歴、年齢・勤続年数など」は別の選択肢として集計されています。ジョブ型人事指針では、三井化学が「職能資格制度であっても年功的に運用されているわけではない」とし、オムロンは年齢に応じて支給していた部分を撤廃して職能給に一元化したと記載されています。ただし、能力の評価が実際には勤続年数に連動している企業もあり得るため、昇格の基準を個別に確認することをおすすめします。",
  },
  {
    q: "転職先の基本給がどの仕組みで決まるかは、どうすれば分かりますか？",
    a: "労働基準法施行規則第5条第1項第3号により、使用者は労働契約の締結時に「賃金の決定、計算及び支払の方法」や「昇給に関する事項」を明示しなければなりません。内定時の労働条件通知書と就業規則（賃金規程）で、基本給が等級・グレードとどう対応しているか、昇給・昇格の基準は何かを確認できます。賃金項目の名称だけでは中身が分からない場合があるため、面接やオファー面談で決め方を質問することも有効です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const compareRows: { label: string; v: [string, string] }[] = [
  { label: "賃金を決める基準", v: ["従業員の職務遂行能力（人を基準にする）", "担当する職務の内容・大きさ（仕事を基準にする）"] },
  { label: "組み合わせる等級制度の例", v: ["職能資格制度（能力の発展段階に応じた資格等級）", "職務等級制度（職務記述書・職務評価にもとづく等級）"] },
  { label: "就労条件総合調査で近い選択肢", v: ["「職務遂行能力」", "「職務・職種など仕事の内容」"] },
  { label: "職務が変わったときの基本給", v: ["能力にもとづくため、職務が変わっても金額が変わらない設計がある（ジョブ型人事指針の三井化学の事例）", "新しい職務の等級に応じて増減する設計がある（同指針の三菱マテリアルの事例）"] },
  { label: "昇給・昇格のきっかけ", v: ["能力の評価にもとづく資格等級の昇格", "より大きな職務・ポジションへの就任"] },
];

// 令和4年就労条件総合調査 第29-1表（管理職）・第29-2表（管理職以外）から当サイト抽出。単位：％（全企業＝100、複数回答）
const factorRows: { label: string; kanri: number[]; ippan: number[]; strong?: boolean }[] = [
  { label: "調査産業計", kanri: [79.3, 66.6, 43.4, 57.4], ippan: [76.4, 66.3, 42.0, 65.8], strong: true },
  { label: "1,000人以上", kanri: [78.6, 70.0, 57.9, 40.6], ippan: [74.3, 72.6, 56.3, 58.8] },
  { label: "300〜999人", kanri: [77.6, 73.6, 51.8, 55.7], ippan: [74.1, 72.2, 50.3, 69.9] },
  { label: "100〜299人", kanri: [78.1, 69.5, 50.4, 60.1], ippan: [76.5, 67.0, 49.5, 70.2] },
  { label: "30〜99人", kanri: [79.9, 65.0, 40.0, 57.3], ippan: [76.7, 65.4, 38.4, 64.3] },
  { label: "製造業", kanri: [76.0, 72.1, 51.6, 57.2], ippan: [73.9, 70.9, 48.4, 68.4] },
  { label: "情報通信業", kanri: [79.9, 80.0, 60.7, 43.9], ippan: [75.9, 81.2, 57.6, 57.9], strong: true },
];

// 情報通信業と調査産業計の差（管理職以外、令和4年）。当サイト算出
const itGapRows: { label: string; it: string; all: string; gap: string }[] = [
  { label: "職務・職種など仕事の内容", it: "75.9％", all: "76.4％", gap: "−0.5ポイント" },
  { label: "職務遂行能力", it: "81.2％", all: "66.3％", gap: "+14.9ポイント" },
  { label: "業績・成果", it: "57.6％", all: "42.0％", gap: "+15.6ポイント" },
  { label: "学歴、年齢・勤続年数など", it: "57.9％", all: "65.8％", gap: "−7.9ポイント" },
];

// 平成29年（第20表）→令和4年（第29-1表・第29-2表／第18表）。差は当サイト算出
const trendRows: { label: string; h29: number[]; r4: number[] }[] = [
  { label: "情報通信業・管理職", h29: [73.5, 85.9, 61.2, 54.5], r4: [79.9, 80.0, 60.7, 43.9] },
  { label: "情報通信業・管理職以外", h29: [67.8, 82.6, 58.8, 66.2], r4: [75.9, 81.2, 57.6, 57.9] },
  { label: "調査産業計・管理職", h29: [77.4, 64.9, 40.0, 61.5], r4: [79.3, 66.6, 43.4, 57.4] },
  { label: "調査産業計・管理職以外", h29: [74.1, 62.8, 39.0, 69.0], r4: [76.4, 66.3, 42.0, 65.8] },
];

const factorLabels = ["職務・職種など仕事の内容", "職務遂行能力", "業績・成果", "学歴、年齢・勤続年数など"];

const fmt = (n: number) => n.toFixed(1);
const diff = (a: number, b: number) => {
  const d = Math.round((b - a) * 10) / 10;
  return `${d > 0 ? "+" : d < 0 ? "−" : "±"}${Math.abs(d).toFixed(1)}`;
};

export default function ShokunoukyuPage() {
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
          { name: "職能給とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          職能給とは｜職務給との違いと、基本給の決定要素の企業割合（企業規模別・情報通信業）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】職能給と職務給の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>職能給は従業員の「職務遂行能力」に応じて基本給を決める仕組み、職務給は担当する「職務の内容や大きさ」に応じて基本給を決める仕組みです。職能給は人を基準に、職務給は仕事を基準にする点が異なります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・どちらも法令で定義された用語ではありません（e-Gov法令APIのキーワード検索で、現行法令に「職能給」「職務給」を含む条文は0件でした。2026年12月14日確認）</li>
              <li>・厚生労働省の令和4年就労条件総合調査では、管理職以外の基本給の決定要素（複数回答）は「職務・職種など仕事の内容」76.4％、「職務遂行能力」66.3％でした。両方を組み合わせる企業が多いと考えられます</li>
              <li>・情報通信業では「職務遂行能力」が81.2％と、産業計より14.9ポイント高い値でした（当サイトが同調査の原表から抽出）</li>
              <li>・ジョブ型人事指針（令和6年8月28日）では、管理職から職務給に移行し、一般社員は職能給を残す企業の事例も紹介されています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          30〜40代のエンジニアの転職では、応募先の基本給が「等級」「グレード」「職務等級」などで説明されることがあります。同じ年収でも、基本給が能力で決まるのか職務で決まるのかによって、入社後の昇給の道筋や、異動したときの賃金の扱いが変わります。本記事では、厚生労働省「就労条件総合調査」の概況と原表（e-Stat）、内閣官房・経済産業省・厚生労働省「ジョブ型人事指針」、労働基準法施行規則（e-Gov法令API）をもとに、職能給と職務給の違いを整理しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          当サイトでは独自の整理として、令和4年就労条件総合調査の原表（第29-1表・第29-2表）から基本給の決定要素別の企業割合を企業規模別・情報通信業別に抽出し、平成29年調査との差を算出しています。調査は企業単位の割合であり、個々の企業の制度を示すものではありません。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "厚生労働省 就労条件総合調査（平成29年・令和4年）概況および e-Stat 原表",
            "内閣官房・経済産業省・厚生労働省 ジョブ型人事指針（令和6年8月28日）",
            "労働基準法施行規則（e-Gov法令API）",
            "厚生労働省 パートタイム・有期雇用労働法 対応のための取組 職務評価",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職能給と職務給の意味と違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職能給と職務給は、いずれも基本給の決め方を表す言葉です。就労条件総合調査では、基本給を「毎月の賃金の中で最も根本的な部分を占め、年齢、学歴、勤続年数、経験、能力、資格、地位、職務、業績など労働者本人の属性又は労働者の従事する職務に伴う要素によって算定され支給される賃金」と定義しています。このうち「能力」を軸にするのが職能給、「職務」を軸にするのが職務給です。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">「職能資格制度」の定義（厚生労働省「平成29年就労条件総合調査の概況」主な用語の定義）</p>
            <p className="mb-3">「労働者の職務遂行能力の発展段階に応じて、適切な資格等級を設定し、それをベースにして昇進や賃金の決定などを行う制度をいう。」</p>
            <p className="font-bold mb-1">「職務評価」の説明（厚生労働省 パートタイム・有期雇用労働法 総合サイト）</p>
            <p>「職務評価とは、社内の職務内容を比較し、その大きさを相対的に測定する手法です。」</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            後述のジョブ型人事指針の事例では、職務記述書や職務評価によって職務の大きさを測り、その結果で等級と賃金を決める設計が紹介されています。これらの資料をもとに、両者の違いを当サイトで比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>職能給</th>
                  <th className={th}>職務給</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label}>
                    <td className={`${td} font-medium`}>{r.label}</td>
                    <td className={td}>{r.v[0]}</td>
                    <td className={td}>{r.v[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月14日）。一般的な設計の整理であり、実際の運用は企業ごとに異なります。賃金項目の名称と中身が一致しない例もあります（後述の三井化学の事例）。</p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本給の決定要素別の企業割合（令和4年就労条件総合調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            就労条件総合調査は、常用労働者30人以上を雇用する民営企業から抽出した約6,400社を対象とする調査です（令和4年調査の有効回答数3,757社、有効回答率58.8％）。賃金制度の項目は毎年ではなく数年おきに調査されており、当サイトが確認した範囲では、基本給の決定要素を集計した最新の調査は令和4年調査（令和4年1月1日現在）です（令和5年〜令和7年の概況には掲載がありません）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            概況（第18表）は産業別の内訳を掲載していないため、e-Statで公開されている原表から、企業規模別と主な産業の値を当サイトで抽出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職層・区分（令和4年）</th>
                  {factorLabels.map((l) => (
                    <th key={l} className={thr}>{l}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr><td className={`${td} font-bold bg-slate-50`} colSpan={5}>管理職</td></tr>
                {factorRows.map((r) => (
                  <tr key={`k-${r.label}`} className={r.strong ? "bg-petrol-soft font-medium" : undefined}>
                    <td className={td}>{r.label}</td>
                    {r.kanri.map((v, i) => (
                      <td key={i} className={tdr}>{fmt(v)}％</td>
                    ))}
                  </tr>
                ))}
                <tr><td className={`${td} font-bold bg-slate-50`} colSpan={5}>管理職以外</td></tr>
                {factorRows.map((r) => (
                  <tr key={`i-${r.label}`} className={r.strong ? "bg-petrol-soft font-medium" : undefined}>
                    <td className={td}>{r.label}</td>
                    {r.ippan.map((v, i) => (
                      <td key={i} className={tdr}>{fmt(v)}％</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和4年就労条件総合調査」第29-1表（管理職）・第29-2表（管理職以外）「職層、産業・企業規模、基本給の決定要素別企業割合」（e-Stat）から当サイト抽出（2026年12月14日）。全企業＝100とした複数回答の割合で、「不明」の企業を分母に含みます。「学歴、年齢・勤続年数など」は「学歴」「年齢・勤続年数など」のいずれかを選んだ企業の割合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            産業計では、管理職・管理職以外ともに「職務・職種など仕事の内容」が最も高く、「職務遂行能力」が続きます。企業規模別に見ると、1,000人以上の企業は「業績・成果」の割合が高く（管理職57.9％、管理職以外56.3％）、「学歴、年齢・勤続年数など」の割合は管理職で40.6％と、30〜99人の企業（57.3％）より低い値でした。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業と産業計の比較（当サイト抽出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアが多く働く情報通信業について、管理職以外の値を産業計と比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>基本給の決定要素（管理職以外・令和4年）</th>
                  <th className={thr}>情報通信業</th>
                  <th className={thr}>調査産業計</th>
                  <th className={thr}>差</th>
                </tr>
              </thead>
              <tbody>
                {itGapRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={tdr}>{r.it}</td>
                    <td className={tdr}>{r.all}</td>
                    <td className={tdr}>{r.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和4年就労条件総合調査」第29-2表（e-Stat）。差は当サイト算出（2026年12月14日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報通信業では、管理職以外で「職務遂行能力」（81.2％）が「職務・職種など仕事の内容」（75.9％）を上回り、産業計とは順位が逆になっています。「業績・成果」も産業計より15.6ポイント高く、反対に「学歴、年齢・勤続年数など」は7.9ポイント低い値でした。管理職でも「職務遂行能力」80.0％、「職務・職種など仕事の内容」79.9％とほぼ同じ水準です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この結果からは、情報通信業では能力の評価を基本給に反映させる企業が多い傾向が読み取れます。ただし、産業別の値は標本の企業数が産業計より少なく、誤差が大きくなる可能性があります。また、調査は複数回答のため、能力と職務の両方を要素とする企業が多く含まれます。「職能給の企業」「職務給の企業」の割合を示すものではない点にご注意ください。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">平成29年から令和4年への変化</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ項目は平成29年調査でも集計されています。平成29年調査の第20表（概況）と令和4年調査の原表の値を並べ、差を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  {factorLabels.map((l) => (
                    <th key={l} className={thr}>{l}<br /><span className="font-normal text-xs">平成29年→令和4年（差）</span></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trendRows.map((r) => (
                  <tr key={r.label} className={r.label.startsWith("情報通信業") ? "bg-petrol-soft" : undefined}>
                    <td className={`${td} font-medium`}>{r.label}</td>
                    {r.h29.map((v, i) => (
                      <td key={i} className={tdr}>
                        {fmt(v)}→{fmt(r.r4[i])}％<br />
                        <span className="text-xs">（{diff(v, r.r4[i])}ポイント）</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「平成29年就労条件総合調査の概況」第20表、「令和4年就労条件総合調査の概況」第18表、同調査 第29-1表・第29-2表（e-Stat）。差は当サイト算出（2026年12月14日）。令和4年の概況は平成29年調査計と並べて掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報通信業では、5年間で「職務・職種など仕事の内容」が管理職で6.4ポイント、管理職以外で8.1ポイント上がり、「学歴、年齢・勤続年数など」は管理職で10.6ポイント、管理職以外で8.3ポイント下がりました。「職務遂行能力」は管理職で5.9ポイント下がったものの、管理職以外では81.2％と高い水準のままです。標本調査のため、数ポイントの差は誤差の範囲である可能性もあり、傾向の目安としてご覧ください。
          </p>
        </section>

        <section id="revision" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金制度を改定した企業の改定内容</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和4年調査の第20表によると、平成31年から令和3年までの過去3年間に賃金制度を改定した企業は40.4％でした（平成29年調査では35.5％）。改定した企業を100とした改定内容（複数回答）は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>改定内容（改定を行った企業＝100）</th>
                  <th className={thr}>平成29年調査</th>
                  <th className={thr}>令和4年調査</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>職務・職種などの仕事の内容に対応する賃金部分の拡大</td><td className={tdr}>59.8％</td><td className={tdr}>65.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>職務遂行能力に対応する賃金部分の拡大</td><td className={tdr}>52.1％</td><td className={tdr}>51.7％</td></tr>
                <tr><td className={td}>業績・成果に対応する賃金部分の拡大</td><td className={tdr}>45.3％</td><td className={tdr}>42.8％</td></tr>
                <tr><td className={td}>学歴、年齢・勤続年数に対応する賃金部分の縮小</td><td className={tdr}>9.6％</td><td className={tdr}>12.7％</td></tr>
                <tr><td className={td}>職能資格制度の導入</td><td className={tdr}>15.0％</td><td className={tdr}>14.6％</td></tr>
                <tr><td className={td}>職能資格制度の廃止</td><td className={tdr}>1.2％</td><td className={tdr}>1.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和4年就労条件総合調査の概況」第20表（過去3年間の賃金制度の改定内容別企業割合）。平成29年調査の値は同表に併記された平成29年調査計です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            改定した企業の中では、仕事の内容に対応する部分を拡大した企業の割合が5.9ポイント上がっています。一方で、職能資格制度を導入した企業（14.6％）は廃止した企業（1.1％）を大きく上回っており、職能型の仕組みがなくなる方向に一律に進んでいるとは言えません。
          </p>
        </section>

        <section id="jobgata" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ジョブ型人事との関係（ジョブ型人事指針の事例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            内閣官房・経済産業省・厚生労働省は、令和6年8月28日に「ジョブ型人事指針」を公表しました。既にジョブ型人事を導入している20社の制度の目的、等級制度、報酬制度、評価制度などをまとめたもので、指針が引用する「新しい資本主義のグランドデザイン及び実行計画 2024年改訂版」は、「個々の職務に応じて必要となるスキルを設定し」「自ら職務やリ・スキリングの内容を選択していくジョブ型人事に移行する必要がある」としつつ、「自社のスタイルに合った導入方法を各社が検討できることが大切である」と述べています。職能給・職務給に関係する記載を抜粋します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業（指針の掲載ページ）</th>
                  <th className={th}>職能給・職務給に関する記載の要旨</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>富士通（6ページ）</td><td className={td}>従来の等級は「コンピテンシー」（いわゆる「職能」に近い考え）で区分していたが、新しい等級はジョブ（ポジション）の職責の大きさに即したものとし、年功要素は含まれない</td></tr>
                <tr><td className={td}>日立製作所（25ページ）</td><td className={td}>職位給と職能給からなる管理職の報酬を職務給に一本化（2014年に本体の管理職へ導入）。非管理職も2024年6月から本体で職能給から職務給に移行</td></tr>
                <tr><td className={td}>オムロン（88〜89ページ）</td><td className={td}>主査は職務給100％。主査未満の社員は「能力形成段階にある」として職能給で処遇し、年齢に応じて支給していた部分は撤廃</td></tr>
                <tr><td className={td}>三菱マテリアル（129ページ）</td><td className={td}>従前は同じ職務でも職能資格等級が異なるのが通常だった。新制度では等級の変更に連動して職務給が増減し、大きく下がる場合は激変緩和措置を設けている</td></tr>
                <tr><td className={td}>三井化学（199〜200ページ）</td><td className={td}>管理社員は職務等級制度、一般社員は職能資格制度。一般社員の賃金費目「職務給」は、一定の職務に従事する能力を備えているかで決まり、職務が変わっても金額は変わらない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：内閣官房・経済産業省・厚生労働省「ジョブ型人事指針」（令和6年8月28日）から当サイトが要約。ページは指針の本文に印字されたページ番号です。各社の制度は指針の公表時点の記載であり、現在の制度は各社の公式発表でご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            これらの事例からは、ジョブ型人事＝職務給という単純な対応ではなく、管理職から職務給に移り、一般社員や若手には職能給を残すといった使い分けがあることが分かります。また、三井化学の例のように「職務給」という名称でも中身は能力にもとづく場合があります。賃金項目の名称だけで判断せず、等級と基本給がどう決まるかを確認することが重要です。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職時に求人票・面接で確認すること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第15条第1項と同法施行規則第5条により、使用者は労働契約の締結時に労働条件を明示しなければなりません。賃金の決め方は明示事項に含まれています（e-Gov法令APIで2026年12月14日に確認した現行の条文から抜粋）。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">労働基準法施行規則 第5条第1項（抜粋）</p>
            <p className="mb-2">「一の三　就業の場所及び従事すべき業務に関する事項（就業の場所及び従事すべき業務の変更の範囲を含む。）」</p>
            <p>「三　賃金（退職手当及び第五号に規定する賃金を除く。以下この号において同じ。）の決定、計算及び支払の方法、賃金の締切り及び支払の時期並びに昇給に関する事項」</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらの条文と前節までの資料を踏まえ、当サイトでは次の点の確認をおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>基本給が何で決まるか（能力の資格等級か、職務・ポジションの等級か、その組み合わせか）</li>
            <li>入社時の等級（グレード）と、その等級の基本給の範囲（レンジ）</li>
            <li>昇給・昇格の基準と時期（能力評価か、より大きな職務への就任か）</li>
            <li>職務やポジションが変わった場合に基本給が増減するか、降格・減額の仕組みがあるか</li>
            <li>従事すべき業務の「変更の範囲」（労働条件通知書の記載）</li>
            <li>職層によって制度が異なるか（例：管理職は職務給、それ以外は職能給）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            求人票に記載がない場合は、面接の逆質問やオファー面談で確認する方法があります。提示額の交渉の進め方は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">エンジニア転職の年収交渉ガイド</Link>で、賃金を1年単位で決める年俸制の仕組みと残業代の扱いは<Link href="/knowledge/nenpousei/" className="text-blue-600 hover:underline">年俸制とは</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>年俸制の支払いのルールと残業代：<Link href="/knowledge/nenpousei/" className="text-blue-600 hover:underline">年俸制とは</Link></li>
            <li>提示された年収の交渉のタイミングと伝え方：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">エンジニア転職の年収交渉ガイド</Link></li>
            <li>求人票の明示事項の読み方：<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link></li>
            <li>複数の内定の条件を比べる方法：<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和4年就労条件総合調査の概況」（調査の概要、第18表・第20表、主な用語の定義）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/22/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/22/dl/gaikyou.pdf</a></li>
            <li>厚生労働省「令和4年就労条件総合調査」第29-1表 職層、産業・企業規模、基本給の決定要素別企業割合（管理職）（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040013115&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040013115&amp;fileKind=4</a></li>
            <li>厚生労働省「令和4年就労条件総合調査」第29-2表 職層、産業・企業規模、基本給の決定要素別企業割合（管理職以外）（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040013116&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040013116&amp;fileKind=4</a></li>
            <li>厚生労働省「平成29年就労条件総合調査の概況」（第20表、主な用語の定義「職能資格制度」）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/17/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/17/dl/gaikyou.pdf</a></li>
            <li>内閣官房・経済産業省・厚生労働省「ジョブ型人事指針」（令和6年8月28日）：<a href="https://www.cas.go.jp/jp/seisaku/atarashii_sihonsyugi/pdf/jobgatajinji.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cas.go.jp/jp/seisaku/atarashii_sihonsyugi/pdf/jobgatajinji.pdf</a></li>
            <li>厚生労働省 パートタイム・有期雇用労働法 対応のための取組「職務評価」：<a href="https://part-tanjikan.mhlw.go.jp/estimation/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://part-tanjikan.mhlw.go.jp/estimation/</a></li>
            <li>e-Gov法令検索「労働基準法施行規則」（第5条）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov法令検索「労働基準法」（第15条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年俸制とは", href: "/knowledge/nenpousei/" },
              { name: "エンジニア転職の年収交渉ガイド", href: "/knowledge/salary-negotiation/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "複数内定オファーの比較方法", href: "/knowledge/offer-compare/" },
              { name: "管理職はどこから？", href: "/knowledge/kanrishoku/" },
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
