import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/review/type-agent/" },
  title: "type転職エージェントIT 評判｜首都圏特化の実力を検証",
  description:
    "type転職エージェントITの評判を首都圏特化の強みと実績データ(2021-2022年計測)を軸に検証します。良い評判・悪い評判の傾向、デメリット対処法、30代・40代の使い方戦略を2026年12月時点でレビューします。",
};

const TITLE = "type転職エージェントIT 評判｜首都圏特化の実力を検証";
const DESCRIPTION =
  "type転職エージェントITの評判を首都圏特化の強みと実績データ(2021-2022年計測)を軸に検証します。良い評判・悪い評判の傾向、デメリット対処法、30代・40代の使い方戦略を2026年12月時点でレビューします。";

// H2見出しの目次（アンカー）
const toc = [
  { id: "summary", label: "どんな人に向いているか" },
  { id: "basic", label: "基本データ（2026年12月29日確認）" },
  { id: "strength", label: "type転職エージェントITの特徴・強み" },
  { id: "results", label: "実績データの読み方（計測期間2021-2022）" },
  { id: "good", label: "良い評判の傾向" },
  { id: "bad", label: "悪い評判の傾向と対処法" },
  { id: "middle", label: "30代・40代エンジニアの使い方戦略" },
  { id: "checklist", label: "向いている人／向いていない人" },
  { id: "flow", label: "登録から内定までの5ステップ" },
  { id: "compare", label: "他サービスとの比較・併用" },
  { id: "faq", label: "よくある質問" },
  { id: "related", label: "関連記事" },
];

// 基本データ表（公式サイト 2026年12月29日確認）
const basicData: [string, string][] = [
  ["運営会社", "株式会社キャリアデザインセンター（1993年7月8日設立・公式の会社概要）"],
  ["求人数（type転職エージェント全体）", "求人総数39,020件・うち非公開求人27,766件（公式トップ 2026年12月29日更新の表示）"],
  ["対応エリア", "首都圏（一都三県：東京・神奈川・千葉・埼玉）中心"],
  ["得意領域", "首都圏のIT/Web業界。年収交渉・面接対策に注力"],
  ["年収アップ実績", "IT/Webエンジニアの年収アップ率78%（転職して年収アップした人の割合・計測期間2021年10月1日〜2022年9月30日・自社調べ）"],
  ["定着率", "IT/Webエンジニアの転職後の定着率98.1%（入社後3〜6か月在籍した方の割合・集計期間2023年4月1日〜12月31日）。type転職エージェント全体では97.4%（6か月以内の離職者の割合から算出・2023年4月1日〜2024年3月31日）"],
  ["面談方法", "主に電話かオンライン（公式トップ）"],
  ["料金", "求職者完全無料"],
];

// 良い評判（株式会社R&Gの利用者アンケート：type転職エージェントを利用した39人・調査期間2021年8月3日〜8月21日）
const goodReviews = [
  {
    head: "コンサルタントの対応やサポートが良い（39人中14人）",
    body: "R&Gが利用者39人に行ったアンケートで最も多かった良い点です。応募書類の作成や面接のサポート、条件面のアドバイスなど、担当アドバイザーの丁寧なサポートを挙げる回答が集まっています。",
  },
  {
    head: "希望に合う求人が見つかる（39人中9人）",
    body: "同じアンケートで2番目に多かった良い点です。公式も、IT/Webエンジニアの転職後の定着率を98.1%（入社後3〜6か月在籍した方の割合・2023年4月〜12月）と公表しています。",
  },
  {
    head: "質の高い非公開求人が豊富（39人中5人）",
    body: "同じアンケートで3番目に多かった良い点です。公式トップでは、求人総数39,020件のうち27,766件が非公開求人と表示されています（2026年12月29日確認）。",
  },
];

// 悪い評判（R&Gの利用者アンケート39人・OUTSIDEMAGAZINE の記事）
const badReviews = [
  {
    head: "地方求人が少ない",
    body: "OUTSIDEMAGAZINE は「首都圏以外の地方求人は少ない傾向」と書いており、R&Gも注意点に「地方の転職活動には使い勝手が悪い」を挙げています。公式も一都三県での転職を考える方向けのサービスと案内しています。",
    cope: "地方やUターン・Iターンを検討する場合は、全国対応の大手エージェントと併用して母集団を確保するのが現実的です。首都圏で探すと割り切れば強みになります。",
  },
  {
    head: "求人の偏りと求人数が少ない（39人中10人）",
    body: "R&Gのアンケートで最も多かった悪い点です。OUTSIDEMAGAZINE も、IT・Web・営業職が中心のため希望する業種によっては紹介が限られる場合があると書いています。なお公式は、IT職種で「業界未経験歓迎」「職種未経験歓迎」などの求人を多数保有していると案内しています。",
    cope: "希望の業種・職種が IT・Web 以外にもまたがる場合は、総合型のエージェントと併用して紹介の幅を補います。",
  },
  {
    head: "エージェントの対応がイマイチ（39人中6人）",
    body: "R&Gのアンケートで2番目に多かった悪い点です。良い点の1位が担当者の対応だったのと同じく、担当者によって評価が分かれています。",
    cope: "相性が合わないと感じたら担当変更を申し出る、または複数エージェントを併用して比較するのが有効です。遠慮せず希望を明確に伝えることが満足度を高めます。",
  },
];

const faqs = [
  {
    q: "type転職エージェントITの評判は実際どうですか？",
    a: "株式会社R&Gが利用者39人に行ったアンケート（2021年8月）では、良い点の上位が「コンサルタントの対応やサポートが良い」14人・「希望に合う求人が見つかる」9人・「質の高い非公開求人が豊富」5人、悪い点の上位が「求人の偏りと求人数が少ない」10人・「エージェントの対応がイマイチ」6人でした。OUTSIDEMAGAZINE も首都圏以外の地方求人は少ない傾向と書いています（2026年12月29日確認）。",
  },
  {
    q: "type転職エージェントITの実績データはどの時点のものですか？",
    a: "公式のIT向けページでは、IT/Webエンジニアの年収アップ率78%（計測期間2021年10月1日〜2022年9月30日・自社調べ）と、転職後の定着率98.1%（入社後3〜6か月在籍した方の割合・集計期間2023年4月1日〜12月31日）が公表されています。年収アップ率は計測期間が古いため、最新の状況とは差がある可能性があります（2026年12月29日確認）。",
  },
  {
    q: "type転職エージェントITの対応エリアは？",
    a: "東京・神奈川・千葉・埼玉の一都三県（首都圏）が中心です。首都圏以外の求人は少ないため、地方転職を希望する場合は全国対応のエージェントとの併用をおすすめします。",
  },
  {
    q: "type転職エージェントITの運営会社は？",
    a: "株式会社キャリアデザインセンター（1993年7月8日設立・公式の会社概要）が運営しています。転職サイト「type」や「女の転職type」なども運営する人材サービス企業です。",
  },
  {
    q: "type転職エージェントITの登録は無料ですか？",
    a: "はい、完全無料です。求人紹介、書類添削、面接対策、年収交渉まですべて無料でサポートを受けられます。",
  },
  {
    q: "IT未経験でも使えますか？",
    a: "公式のIT向けFAQでは「はい、可能です」と回答しており、「業界未経験歓迎」「職種未経験歓迎」などの求人を多数保有し、入社後の研修制度が整った企業を紹介すると案内しています。一都三県での転職が前提のサービスです（2026年12月29日確認）。",
  },
  {
    q: "type転職サイトとtype転職エージェントの違いは？",
    a: "type転職サイトは自分で求人を探して応募する転職サイト、type転職エージェントは担当アドバイザーが求人を紹介し、書類添削・面接対策・年収交渉を支援するエージェントサービスです。エージェントは非公開求人にアクセスでき、交渉も代行してくれます。",
  },
  {
    q: "30代・40代でも使えますか？",
    a: "利用可能です。首都圏のIT/Web実務経験者を支援しており、年収交渉や面接対策の手厚さはミドル層と相性が良いといえます。ただし求人エリアは一都三県が中心です。ハイクラスの求人を広く比べたい場合は、スカウト型サービスとの併用も選択肢になります。",
  },
  {
    q: "断られる・しつこいといったことはありますか？",
    a: "公式のIT向けページには「ご紹介可能な求人を保有していない場合、面談のご案内をお待ちいただく可能性がございます」と書かれています。R&Gも注意点に「紹介可能な案件がないと利用できない」を挙げています。連絡頻度が気になる場合は、希望する連絡手段やペースを最初に伝えておくとコントロールしやすくなります。",
  },
  {
    q: "他のエージェントと併用できますか？",
    a: "可能です。type転職エージェントIT（首都圏特化・丁寧な支援）と、IT特化で求人量の多いレバテックキャリアなどを併用すると、首都圏のIT求人を網羅的にカバーできます。",
  },
];

const relatedPosts: { name: string; href: string }[] = [
  { name: "type転職エージェントIT vs レバテックキャリア 比較", href: "/compare/type-it-vs-levtech/" },
  { name: "自分に合う転職サービスの選び方", href: "/knowledge/how-to-choose/" },
  { name: "複数エージェントの併用術", href: "/knowledge/multiple-agents/" },
  { name: "年収交渉の進め方", href: "/knowledge/salary-negotiation/" },
  { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/" },
  { name: "40代エンジニア転職のリアル", href: "/knowledge/40s-reality/" },
  { name: "リモートワーク求人の探し方", href: "/knowledge/remote-work/" },
];

export default function TypeAgentReview() {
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
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url="/review/type-agent/" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "評判・口コミ一覧", href: "/review/" },
          { name: "type転職エージェントIT" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">{TITLE}</h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月29日 | 首都圏（一都三県）特化のIT転職エージェントを、実績データと評判の傾向から30代・40代目線で検証
        </p>
        <p className="text-slate-700 leading-relaxed mb-2">
          type転職エージェントITは、株式会社キャリアデザインセンターが運営する、首都圏（一都三県）のIT/Web業界に特化した転職エージェントです。
          本記事では「type転職エージェントIT 評判」の検索意図に答えるため、首都圏特化という強みと、計測期間が2021年10月〜2022年9月の実績データの読み方を軸に、
          良い評判・悪い評判の傾向、デメリットの対処法、30代・40代エンジニアの使い方戦略までを整理します。
        </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "株式会社キャリアデザインセンター公式（type転職エージェント・type転職エージェントIT）",
            "株式会社R&G 利用者アンケート（39人・2021年8月）",
            "OUTSIDEMAGAZINE",
          ]}
        />

        {/* 目次 */}
        <nav aria-label="目次" className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-700 mb-3">目次</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-petrol-deep list-decimal list-inside">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="hover:underline">
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 要点 */}
        <section id="summary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">どんな人に向いているか</h2>
          <div className="bg-petrol-soft border-l-4 border-blue-500 rounded-r-lg p-6">
            <p className="font-bold text-blue-900 mb-3 text-lg">
              「首都圏でIT転職する実務経験者」に向く、丁寧支援型エージェント
            </p>
            <p className="text-sm text-blue-900 leading-relaxed mb-4">
              type転職エージェントITは、一都三県のIT/Web企業に絞って、年収交渉や面接対策まで丁寧に支援してくれるエージェントです。
              求人数の多さよりマッチング精度を重視する設計で、入社後のミスマッチを抑えたい首都圏在住・勤務希望のエンジニアに向きます。
            </p>
            <ul className="text-sm text-blue-900 space-y-1.5">
              <li>・<span className="font-medium">向いている</span>：首都圏でIT転職したい実務経験者、丁寧な支援と年収交渉を求める人です</li>
              <li>・<span className="font-medium">注意</span>：地方求人が少なく、IT・Web・営業職以外は紹介が限られる場合があります。担当者によって評価が分かれます</li>
              <li>・<span className="font-medium">おすすめの使い方</span>：求人量の多いIT特化エージェントと併用し、首都圏求人を網羅します</li>
            </ul>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            {[
              ["総合評価", "★★★★☆", "首都圏IT経験者に強みがあります"],
              ["支援の手厚さ", "★★★★☆", "丁寧なカウンセリング"],
              ["エリアの広さ", "★★★☆☆", "一都三県中心"],
            ].map(([k, v, note], i) => (
              <div key={i} className="border border-slate-200 rounded-lg p-4">
                <p className="text-xs text-slate-500 mb-1">{k}</p>
                <p className="text-yellow-500 text-lg">{v}</p>
                <p className="text-xs text-slate-500 mt-1">{note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 基本データ */}
        <section id="basic" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ（2026年12月29日確認）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basicData.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-2/5 border-b border-slate-200 align-top">
                      {label}
                    </th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            ※ 求人数は時期により変動が大きく、媒体経由の二次集計値です。実績データは2021年10月〜2022年9月の自社調査に基づきます。最新値は公式サイトでご確認ください。
          </p>
        </section>

        {/* 特徴・強み */}
        <section id="strength" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            type転職エージェントITの特徴・強み
          </h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">1. 首都圏（一都三県）のIT/Web企業への情報力</h3>
              <p className="text-sm text-blue-900 leading-relaxed">
                東京・神奈川・千葉・埼玉の首都圏に特化することで、エリア内のIT/Web企業との結びつきを深めています。
                公式トップでは求人総数39,020件のうち27,766件が非公開求人と表示されており（2026年12月29日確認）、R&Gの利用者アンケートでも「質の高い非公開求人が豊富」が39人中5人から挙がっています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">2. 年収交渉に注力するエージェント</h3>
              <p className="text-sm text-blue-900 leading-relaxed">
                公式は年収交渉や入社日などの交渉をキャリアアドバイザーが代行すると案内しており、IT/Webエンジニアの年収アップ率78%（計測期間2021年10月〜2022年9月・自社調べ）を公表しています。
                条件交渉を任せたいエンジニアと相性が良いサービスです。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">3. 面接対策が手厚く、ミスマッチが少ない</h3>
              <p className="text-sm text-blue-900 leading-relaxed">
                公式は面接対策・キャリアの棚卸し・書類の添削を行うと案内しています。
                IT/Webエンジニアの転職後の定着率98.1%（入社後3〜6か月在籍した方の割合・2023年4月〜12月）も公表されています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">4. 老舗キャリアデザインセンターの運営基盤</h3>
              <p className="text-sm text-blue-900 leading-relaxed">
                転職サイト「type」などを運営する株式会社キャリアデザインセンター（1993年7月8日設立・公式の会社概要）が運営しています。
                転職サイト「女の転職type」も同社が運営しています。
              </p>
            </div>
          </div>
        </section>

        {/* 実績データの読み方 */}
        <section id="results" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            実績データの読み方（計測期間2021-2022）
          </h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-5">
            <p className="text-sm text-amber-900 leading-relaxed">
              <span className="font-bold">重要な前提：</span>
              type転職エージェントITの年収アップ実績は、<span className="font-bold">2021年10月〜2022年9月の自社調査</span>に基づく数値です。
              計測期間がやや古いため、現在の市場や最新の支援実績とは差がある可能性があります。数値はこの計測期間を踏まえて読むことが大切です。
            </p>
          </div>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-3">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="px-4 py-2 text-left font-medium">指標</th>
                  <th className="px-4 py-2 text-left font-medium">数値</th>
                  <th className="px-4 py-2 text-left font-medium">計測期間・出典</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["IT/Webエンジニアの年収アップ率", "78%", "2021年10月1日〜2022年9月30日・自社調べ（公式IT向けページ）"],
                  ["IT/Webエンジニアの転職後の定着率", "98.1%", "入社後3〜6か月在籍した方の割合・2023年4月1日〜12月31日（公式IT向けページ）"],
                  ["定着率（type転職エージェント全体）", "97.4%", "6か月以内の離職者の割合から算出・2023年4月1日〜2024年3月31日（公式トップ）"],
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-3 text-slate-700 border-t border-slate-200">{row[0]}</td>
                    <td className="px-4 py-3 font-bold text-petrol-deep border-t border-slate-200">{row[1]}</td>
                    <td className="px-4 py-3 text-slate-500 border-t border-slate-200 text-xs">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed">
            参考として、転職市場全体では、doda（パーソルキャリア）2024年度 決定年収レポート（2025年5月公表）で、IT・通信の平均決定年収が469万円（2023年度）から486万円（2024年度）へ上昇しています。
            type転職の数値は特定期間の自社調査である点を踏まえ、こうした公的・公表データと併せて相場感を掴むのがおすすめです。
            年代別の相場は<Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代エンジニアの年収相場</Link>もあわせてご確認ください。
          </p>
        </section>

        {/* 良い評判 */}
        <section id="good" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">良い評判の傾向</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            株式会社R&Gが、type転職エージェントを利用した39人に行ったアンケート（調査期間2021年8月3日〜8月21日・インターネットによる任意回答）の集計から、良い点として多かった回答を紹介します。type転職エージェント全体の利用者が対象で、IT向けに限った集計ではありません。
          </p>
          <div className="space-y-4">
            {goodReviews.map((r, i) => (
              <div key={i} className="border border-green-200 rounded-lg p-5">
                <h3 className="font-bold text-green-700 mb-2 flex items-start gap-2">
                  <span className="shrink-0">+</span>
                  {r.head}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 悪い評判と対処法 */}
        <section id="bad" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">悪い評判の傾向と対処法</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            公平性のため、同じR&Gのアンケートで悪い点として多かった回答と、OUTSIDEMAGAZINE の記事で挙げられている注意点、その対処法を整理します。
          </p>
          <div className="space-y-5">
            {badReviews.map((r, i) => (
              <div key={i} className="border border-slate-200 rounded-lg overflow-hidden">
                <div className="border-l-4 border-red-300 p-5">
                  <h3 className="font-bold text-red-700 mb-2 flex items-start gap-2">
                    <span className="shrink-0">-</span>
                    {r.head}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">{r.body}</p>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-bold text-slate-800">対処法：</span>
                      {r.cope}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 30代・40代戦略 */}
        <section id="middle" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアの使い方戦略
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            当サイトの視点で、30代・40代がtype転職エージェントITをどう位置づけるべきかを整理します。
            首都圏特化・丁寧支援・年収交渉という特性は、ライフステージが固まりやすいミドル層と相性が良い一方、エリアとハイクラス求人の制約を理解した使い分けが重要です。
          </p>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">30代エンジニア：年収交渉と精度の高い提案を活かす</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                30代は実務経験を強みに年収アップを狙いやすい年代です。年収交渉に注力するtype転職エージェントITの特性は、
                首都圏で腰を据えて働きたい30代と合致します。相場感は<Link href="/knowledge/salary-30s/" className="text-petrol hover:underline">30代エンジニアの年収相場</Link>、
                交渉の進め方は<Link href="/knowledge/salary-negotiation/" className="text-petrol hover:underline">年収交渉の進め方</Link>を参考に、増額の根拠を準備して臨むと効果的です。
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">40代エンジニア：ミスマッチ回避と定着重視に向く</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                40代は入社後のミスマッチが転職全体の成否を大きく左右します。公表されているIT/Webエンジニアの転職後の定着率98.1%（入社後3〜6か月在籍・2023年4月〜12月）は、
                「次で長く働きたい」40代が比べる材料の1つになります。管理職・ハイクラスの求人も広く比べたい場合は、スカウト型のハイクラスサービスとの併用も選択肢です。
                40代の実態は<Link href="/knowledge/40s-reality/" className="text-petrol hover:underline">40代エンジニア転職のリアル</Link>もご覧ください。
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">市場全体の動向</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                経済産業省「IT人材需給に関する調査」（2019年3月公表の試算）では、2030年に最大約79万人のIT人材不足が見込まれています。
                首都圏のIT求人需要は底堅く、年収交渉に強いtype転職エージェントITはこの需要を交渉に活かしやすいサービスです。
                自分の立ち位置は<Link href="/knowledge/market-value/" className="text-petrol hover:underline">エンジニアの市場価値の測り方</Link>で確認しておくことをおすすめします。
              </p>
            </div>
          </div>
        </section>

        {/* チェックリスト */}
        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">向いている人／向いていない人</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-green-200 rounded-lg p-5">
              <h3 className="font-bold text-green-700 mb-3">向いている人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  "首都圏（一都三県）でIT転職をしたい",
                  "IT/Web業界の実務経験があります",
                  "年収交渉を任せたい・条件にこだわりたい",
                  "求人量より提案の精度・ミスマッチ回避を重視します",
                  "丁寧なカウンセリング・面接対策を受けたい",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-600 shrink-0">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-red-200 rounded-lg p-5">
              <h3 className="font-bold text-red-700 mb-3">向いていない人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  "地方・全国の幅広いエリアで探したい",
                  "IT完全未経験で求人紹介を受けたい",
                  "とにかく求人数・選択肢の多さを最優先します",
                  "外資・年収1,000万円超のハイクラス中心に探したい",
                  "自分のペースで自走したくスカウト型を好みます",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500 shrink-0">×</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5ステップ */}
        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録から内定までの5ステップ</h2>
          <ol className="space-y-4">
            {[
              ["無料登録・申し込み", "公式サイトから無料登録します。経歴・希望条件（勤務地は首都圏中心）・年収希望などを入力します。"],
              ["キャリアカウンセリング", "担当アドバイザーと面談し、経験・志向・希望条件をすり合わせます。首都圏IT企業の内部情報を踏まえた提案の土台になります。"],
              ["求人紹介・応募", "首都圏の公開・非公開求人から、精度重視で提案を受けます。気になる求人に書類添削を受けたうえで応募します。"],
              ["面接対策・面接", "手厚い面接対策を受けてから面接に臨みます。企業ごとの傾向を踏まえた準備でミスマッチを抑えます。"],
              ["内定・年収交渉・入社", "内定後は年収交渉をアドバイザーが支援します。条件に納得して入社へ進みます。"],
            ].map(([head, body], i) => (
              <li key={i} className="flex gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-petrol text-white font-bold flex items-center justify-center text-sm">
                  {i + 1}
                </span>
                <div>
                  <p className="font-bold text-slate-800 mb-1">{head}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-slate-600 mt-4">
            初回面談の準備は<Link href="/knowledge/agent-first-meeting/" className="text-petrol hover:underline">エージェント初回面談の進め方</Link>、
            職務経歴書は<Link href="/knowledge/resume/" className="text-petrol hover:underline">エンジニアの職務経歴書の書き方</Link>もあわせてご覧ください。
          </p>
        </section>

        {/* 比較・併用 */}
        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">他サービスとの比較・併用</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            type転職エージェントITは首都圏特化のため、エリアや求人量を補う併用で弱点をカバーできます。タイプ別の比較は以下が参考になります。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            {[
              { name: "30代におすすめのエージェント比較", href: "/compare/30s-agents/" },
              { name: "40代におすすめのエージェント比較", href: "/compare/40s-agents/" },
              { name: "ハイクラス向けエージェント比較", href: "/compare/highclass/" },
              { name: "リモート求人に強いエージェント比較", href: "/compare/remote-agents/" },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors"
              >
                {item.name} →
              </Link>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-bold text-amber-900 mb-2">おすすめの併用パターン</p>
            <p className="text-sm text-amber-900 leading-relaxed">
              <span className="font-medium">type転職エージェントIT（首都圏特化・丁寧支援・年収交渉）</span> +{" "}
              <Link href="/review/levtech/" className="text-petrol-deep underline">レバテックキャリア</Link>
              （IT特化で求人量が多い）の組み合わせがおすすめです。
              首都圏のIT求人を、精度の高い提案と豊富な母集団の両面からカバーできます。ハイクラス志向なら
              <Link href="/review/bizreach-it/" className="text-petrol-deep underline">ビズリーチ(IT)</Link>
              のスカウト型との併用も有効です。併用のコツは
              <Link href="/knowledge/multiple-agents/" className="text-petrol-deep underline">複数エージェントの併用術</Link>を参照してください。
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-12 text-center">
          <h2 className="text-xl font-bold mb-3">type転職エージェントITに無料相談する</h2>
          <p className="text-blue-100 text-sm mb-4">
            首都圏でのIT転職をお考えなら、まずは無料カウンセリングから始めてみませんか？
          </p>
          <a
            href="https://type.career-agent.jp/" target="_blank" rel="nofollow noopener"
            className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors"
          >
            無料カウンセリングを予約する
          </a>
        </section>

        {/* FAQ */}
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

        {/* 評判・口コミの参照元 */}
        <section className="mb-12">
          <h2 className="text-lg font-bold text-slate-800 mb-3">評判・口コミの参照元</h2>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            本記事の「評判・口コミの傾向」は、以下の各メディアが公開するtype転職エージェントの評判・口コミ記事を参照し、件数や記載を要約したものです（原文・スコアの転載ではありません）。各リンク先の内容は各運営者に帰属します。最終確認日：2026年12月29日。
          </p>
          <ul className="text-sm space-y-2 text-slate-600 list-disc pl-5">
            <li>
              <a href="https://r-andg.jp/blog/1702" rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                株式会社R&amp;G「type転職エージェントの評判は？」
              </a>
            </li>
            <li>
              <a href="https://outside.no-limit.careers/type-reputation/" rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                OUTSIDEMAGAZINE（株式会社アシロ運営）「type転職エージェントの評判」
              </a>
            </li>
          </ul>
        </section>

        {/* 関連記事 */}
        <section id="related" className="scroll-mt-20">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedPosts.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors"
              >
                {item.name} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
