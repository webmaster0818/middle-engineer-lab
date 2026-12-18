import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "書類選考が通らないときの見直し方｜エンジニア職の通過率45.5％と企業が気にする転職回数・期間【2026年】";
const DESCRIPTION =
  "書類選考が通らないときの見直し方を、マイナビの2026年調査で整理しました。エンジニア職の書類通過率は45.5％で、応募の半数前後は書類で落ちます。企業が気にする在籍期間・転職回数と、結果が出るまでの日数も掲載しています。";
const URL = "/knowledge/document-screening-fail/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "rate", label: "書類選考の通過率の平均（年代・転職経験別）" },
  { id: "count", label: "何件応募すると書類が何件通るか（当サイト計算）" },
  { id: "company", label: "企業が書類選考で気にする在籍期間・離職期間・転職回数" },
  { id: "route", label: "応募経路別に見た面接につながった割合" },
  { id: "check", label: "通らないときの見直し手順とチェック項目" },
  { id: "period", label: "書類選考の結果が出るまでの期間" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "書類選考の通過率は平均どのくらいですか？",
    a: "マイナビの転職活動実態調査（2026年）では、全体で42.4％、クリエイター・エンジニア職で45.5％でした。転職が決まった人に限ると47.2％です。応募の半数前後は書類で不採用になるのが平均的な状況です。",
  },
  {
    q: "何件落ちたら書類を見直すべきですか？",
    a: "当サイトの計算では、通過率45.5％で5件続けて不採用になる確率は約4.8％です。5件程度応募して通過がない場合は、応募先の必須条件と書類の内容を見直す目安になります。2〜3件の不採用は平均どおりでも起こり得ます。",
  },
  {
    q: "転職回数が多いと書類選考で落ちやすいですか？",
    a: "マイナビの中途採用状況調査2026年版では、転職回数を気にする人事担当者のうち、30代の応募者で56.5％、40代で52.1％が4回までの転職で採用をためらうと回答しています。職務経歴書で経歴の一貫性と各社での成果を示すことが対策になります。",
  },
  {
    q: "転職エージェント経由のほうが書類は通りやすいですか？",
    a: "転職活動実態調査（2026年）で、転職していない人のうち実際に応募した人が面接に進んだ割合を当サイトで計算すると、転職サイト72.6％、人材紹介会社72.7％で、ほぼ同じでした。経路よりも書類の内容と応募先の条件を先に確認することをおすすめします。",
  },
  {
    q: "書類選考の結果はどのくらいで届きますか？",
    a: "中途採用状況調査2026年版では、IT・通信業で応募から面接までの平均は11.9日（WEB面接）でした。2週間未満の企業が約7割ですが、1か月以上かかる企業も15.4％あります。",
  },
];

export default function DocumentScreeningFailPage() {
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
          { name: "書類選考が通らない" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">書類選考が通らないときの見直し方｜エンジニア職の通過率と企業が気にする点</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】書類選考が通らないのは珍しいことか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>書類選考で落ちること自体は珍しくありません。マイナビの2026年調査では、クリエイター・エンジニア職の書類選考通過率は45.5％で、応募の半数以上は書類の段階で不採用になっています。通過率が平均を大きく下回る場合は、書類の内容と応募先の選び方を見直す目安になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・書類通過率は、転職経験がある人で44.7％、ない人で36.9％でした（全体）。初めての転職では通過率が低めに出ています</li>
              <li>・企業の人事担当者の83.3％が前職の在籍期間を、78.9％が離職期間（ブランク）を選考で気にすると回答しています。IT・通信業では在籍期間を気にする企業が84.0％です</li>
              <li>・IT・通信業で応募から面接までにかかる日数は平均11.9日（WEB面接）です。2週間を過ぎても連絡がない場合は、応募経路に確認することを当サイトではおすすめしています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、書類選考で不採用が続いている30〜40代のエンジニアの方に向けて、通過率の平均値、企業側が書類で確認している点、見直しの手順を一次資料から整理したものです。数値は、マイナビの「転職活動実態調査（2026年）」と「中途採用状況調査2026年版」の報告書、書類の作成ルールはハローワークのパンフレット「応募書類の作り方」（令和8年5月発行）を2026年12月18日に確認して記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            応募数の平均や何社まで並行するかは<Link href="/knowledge/multiple-applications/" className="text-blue-600 hover:underline">転職の複数応募</Link>、職務経歴書の具体的な書き方は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">エンジニアの職務経歴書の書き方</Link>でご説明しています。本記事では重複を避け、「通らない原因の切り分け」に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "マイナビ「転職活動実態調査（2026年）」（2026年9月公開）",
            "マイナビ「中途採用状況調査2026年版（2025年実績）」",
            "ハローワーク「応募書類の作り方」（令和8年5月発行）",
            "書類で不採用の割合・必要な応募数・連続不採用の確率・応募した人のうち面接に進んだ割合は当サイトの計算",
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

        <section id="rate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書類選考の通過率の平均（年代・転職経験別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイナビの「転職活動実態調査（2026年）」は、2025年7月〜2026年6月に転職活動をした正社員に、応募（紹介を受けた求人を含む）・書類通過・面接・内定の件数を尋ねています。書類選考通過率は、応募・紹介の件数のうち書類選考に通過した件数の割合です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分（回答者）</th><th className="border border-slate-200 px-3 py-2 text-right">応募・紹介</th><th className="border border-slate-200 px-3 py-2 text-right">書類通過</th><th className="border border-slate-200 px-3 py-2 text-right">書類通過率</th><th className="border border-slate-200 px-3 py-2 text-right">書類で不採用の割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体（1,432人）</td><td className="border border-slate-200 px-3 py-2 text-right">10.3件</td><td className="border border-slate-200 px-3 py-2 text-right">4.4件</td><td className="border border-slate-200 px-3 py-2 text-right">42.4％</td><td className="border border-slate-200 px-3 py-2 text-right">57.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">クリエイター・エンジニア職（280人）</td><td className="border border-slate-200 px-3 py-2 text-right">13.6件</td><td className="border border-slate-200 px-3 py-2 text-right">6.2件</td><td className="border border-slate-200 px-3 py-2 text-right">45.5％</td><td className="border border-slate-200 px-3 py-2 text-right">54.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性30代（322人）</td><td className="border border-slate-200 px-3 py-2 text-right">8.2件</td><td className="border border-slate-200 px-3 py-2 text-right">4.4件</td><td className="border border-slate-200 px-3 py-2 text-right">53.7％</td><td className="border border-slate-200 px-3 py-2 text-right">46.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性40代（327人）</td><td className="border border-slate-200 px-3 py-2 text-right">11.9件</td><td className="border border-slate-200 px-3 py-2 text-right">4.7件</td><td className="border border-slate-200 px-3 py-2 text-right">39.5％</td><td className="border border-slate-200 px-3 py-2 text-right">60.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">女性30代（134人）</td><td className="border border-slate-200 px-3 py-2 text-right">12.0件</td><td className="border border-slate-200 px-3 py-2 text-right">4.9件</td><td className="border border-slate-200 px-3 py-2 text-right">40.4％</td><td className="border border-slate-200 px-3 py-2 text-right">59.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">女性40代（84人）</td><td className="border border-slate-200 px-3 py-2 text-right">6.0件</td><td className="border border-slate-200 px-3 py-2 text-right">1.9件</td><td className="border border-slate-200 px-3 py-2 text-right">31.9％</td><td className="border border-slate-200 px-3 py-2 text-right">68.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職経験あり（1,039人）</td><td className="border border-slate-200 px-3 py-2 text-right">9.9件</td><td className="border border-slate-200 px-3 py-2 text-right">4.4件</td><td className="border border-slate-200 px-3 py-2 text-right">44.7％</td><td className="border border-slate-200 px-3 py-2 text-right">55.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職経験なし（393人）</td><td className="border border-slate-200 px-3 py-2 text-right">11.4件</td><td className="border border-slate-200 px-3 py-2 text-right">4.2件</td><td className="border border-slate-200 px-3 py-2 text-right">36.9％</td><td className="border border-slate-200 px-3 py-2 text-right">63.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「転職活動実態調査（2026年）」Q42〜Q46（報告書112ページ、転職した人と転職活動をしたが転職していない人の合計）。「書類で不採用の割合」は、100％から書類通過率を引いた当サイトの計算です。職種は転職活動時の職種です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            前年（2025年調査）の全体の書類通過率は37.6％で、2026年は4.8ポイント上がっています。転職が決まった人に限ると、2025年の37.3％から2026年は47.2％に上がりました（報告書113ページ）。それでも、応募の半数前後が書類で不採用になる状況は変わっていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            男性は30代の53.7％に対し、40代は39.5％と14.2ポイント低くなっています（当サイト計算）。40代で通過率が下がることは平均的な傾向ですので、1件ごとの不採用で書類全体を作り直す必要はありません。一方で、下の表の平均を大きく下回る状態が続く場合は、原因を切り分けて見直すことをおすすめします。
          </p>
        </section>

        <section id="count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">何件応募すると書類が何件通るか（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            通過率から、書類選考を通過して面接に進みたい件数に対して必要な応募数を逆算しました。クリエイター・エンジニア職の3つの通過率を使っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">前提とした書類通過率</th><th className="border border-slate-200 px-3 py-2 text-right">1件通過に必要な応募</th><th className="border border-slate-200 px-3 py-2 text-right">3件通過に必要な応募</th><th className="border border-slate-200 px-3 py-2 text-right">5件通過に必要な応募</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">36.4％（転職していない人）</td><td className="border border-slate-200 px-3 py-2 text-right">3件</td><td className="border border-slate-200 px-3 py-2 text-right">9件</td><td className="border border-slate-200 px-3 py-2 text-right">14件</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">45.5％（全体）</td><td className="border border-slate-200 px-3 py-2 text-right">3件</td><td className="border border-slate-200 px-3 py-2 text-right">7件</td><td className="border border-slate-200 px-3 py-2 text-right">11件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">57.2％（転職が決まった人）</td><td className="border border-slate-200 px-3 py-2 text-right">2件</td><td className="border border-slate-200 px-3 py-2 text-right">6件</td><td className="border border-slate-200 px-3 py-2 text-right">9件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト計算（必要な件数＝通過したい件数÷書類通過率、小数点以下切り上げ）。通過率はマイナビ「転職活動実態調査（2026年）」報告書112〜114ページのクリエイター・エンジニア職の値です。平均値からの計算のため、目安としてご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            たとえば応募が5件で通過が0件の場合、通過率45.5％のもとで5件すべてが不採用になる確率は約4.8％です（0.545の5乗、当サイト計算）。偶然とは言い切れない水準ですので、書類の内容か応募先の条件のどちらかに原因がある可能性を考えて見直す時期といえます。反対に、応募が2〜3件で通過がない段階では、平均どおりでも起こり得る結果です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職が決まった人と決まっていない人の差（57.2％と36.4％）は、件数の差よりも通過率の差が大きい点が特徴です。転職が決まった人は応募も18.3件と多く、件数と通過率の両方が高い結果でした。応募数の決め方は<Link href="/knowledge/multiple-applications/" className="text-blue-600 hover:underline">転職の複数応募</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業が書類選考で気にする在籍期間・離職期間・転職回数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイナビの「中途採用状況調査2026年版」は、中途採用を担当する人事担当者1,500人に、採用をためらう前職の在籍期間・離職期間・転職回数を尋ねています。いずれも履歴書・職務経歴書で最初に分かる情報です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">全体</th><th className="border border-slate-200 px-3 py-2 text-right">IT・通信・インターネット業</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">前職の在籍期間を気にする企業</td><td className="border border-slate-200 px-3 py-2 text-right">83.3％</td><td className="border border-slate-200 px-3 py-2 text-right">84.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ためらう在籍期間の平均（この期間未満）</td><td className="border border-slate-200 px-3 py-2 text-right">15.3か月</td><td className="border border-slate-200 px-3 py-2 text-right">16.2か月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">離職期間（ブランク）を気にする企業</td><td className="border border-slate-200 px-3 py-2 text-right">78.9％</td><td className="border border-slate-200 px-3 py-2 text-right">82.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ためらう離職期間の平均（この期間以上）</td><td className="border border-slate-200 px-3 py-2 text-right">12.7か月</td><td className="border border-slate-200 px-3 py-2 text-right">12.6か月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30代の応募者でためらう転職回数の平均</td><td className="border border-slate-200 px-3 py-2 text-right">6.9回</td><td className="border border-slate-200 px-3 py-2 text-right">7.2回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30代：4回までの転職でためらう企業の割合</td><td className="border border-slate-200 px-3 py-2 text-right">56.5％</td><td className="border border-slate-200 px-3 py-2 text-right">57.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40代の応募者でためらう転職回数の平均</td><td className="border border-slate-200 px-3 py-2 text-right">7.0回</td><td className="border border-slate-200 px-3 py-2 text-right">6.8回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40代：4回までの転職でためらう企業の割合</td><td className="border border-slate-200 px-3 py-2 text-right">52.1％</td><td className="border border-slate-200 px-3 py-2 text-right">54.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「中途採用状況調査2026年版（2025年実績）」Q27（報告書60〜62ページ）。転職回数の項目は、各年代の応募者について転職回数を気にすると回答した人事担当者が対象です。IT・通信・インターネット業の回答者は206人（転職回数は30代147人、40代144人）です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT・通信業では、在籍期間を気にする企業の割合がわずかに全体を上回り、ためらう期間の平均も16.2か月と長めです。在籍が1年数か月未満の職歴がある場合は、書類の段階で退職理由と在籍中の成果が伝わるように書くことが大切です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職回数については、30代・40代とも、4回までの転職でためらう企業が半数を超えています。回数そのものは変えられないため、職務経歴書で経歴の一貫性を示すことが対策になります。書き方は<Link href="/knowledge/job-change-count/" className="text-blue-600 hover:underline">転職回数が多い場合の対策</Link>、離職期間の説明は<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間の説明方法</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査では、選考で重視する要素として、IT・通信業の93.2％が「これまでの経歴における成績や業績などの高さ」を挙げています（報告書64ページ）。担当した業務の一覧だけでなく、成果が数字で分かる記載があるかを確認してください。
          </p>
        </section>

        <section id="route" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募経路別に見た面接につながった割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ転職活動実態調査では、利用したサービスごとに、そのサービスを通じて面接に進んだ人の割合を集計しています。報告書ではこの値を「書類選考通過率」と呼んでいますが、応募件数ではなく人数で見た割合です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">応募経路</th><th className="border border-slate-200 px-3 py-2 text-right">転職が決まった人：利用者のうち面接に進んだ割合</th><th className="border border-slate-200 px-3 py-2 text-right">転職していない人：利用者のうち面接に進んだ割合</th><th className="border border-slate-200 px-3 py-2 text-right">転職していない人：応募した人のうち面接に進んだ割合（当サイト計算）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">転職サイト</td><td className="border border-slate-200 px-3 py-2 text-right">71.8％</td><td className="border border-slate-200 px-3 py-2 text-right">49.3％</td><td className="border border-slate-200 px-3 py-2 text-right">72.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人材紹介会社（転職エージェント）</td><td className="border border-slate-200 px-3 py-2 text-right">72.6％</td><td className="border border-slate-200 px-3 py-2 text-right">48.5％</td><td className="border border-slate-200 px-3 py-2 text-right">72.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">求人検索エンジン</td><td className="border border-slate-200 px-3 py-2 text-right">60.5％</td><td className="border border-slate-200 px-3 py-2 text-right">35.3％</td><td className="border border-slate-200 px-3 py-2 text-right">63.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職業安定所（ハローワーク）</td><td className="border border-slate-200 px-3 py-2 text-right">56.5％</td><td className="border border-slate-200 px-3 py-2 text-right">42.3％</td><td className="border border-slate-200 px-3 py-2 text-right">73.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ダイレクトリクルーティング</td><td className="border border-slate-200 px-3 py-2 text-right">61.5％</td><td className="border border-slate-200 px-3 py-2 text-right">40.5％</td><td className="border border-slate-200 px-3 py-2 text-right">72.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ヘッドハンティング</td><td className="border border-slate-200 px-3 py-2 text-right">57.6％</td><td className="border border-slate-200 px-3 py-2 text-right">35.3％</td><td className="border border-slate-200 px-3 py-2 text-right">66.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業ホームページ</td><td className="border border-slate-200 px-3 py-2 text-right">36.7％</td><td className="border border-slate-200 px-3 py-2 text-right">31.0％</td><td className="border border-slate-200 px-3 py-2 text-right">70.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「転職活動実態調査（2026年）」Q39（報告書105〜106ページ、転職が決まった人500人・転職していない人1,000人）。右端の列は、「面接に繋がったサービス」の回答割合を「求人応募をしたサービス」の回答割合で割った当サイトの計算です（例：転職サイト 24.7％÷34.0％）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職していない人について、実際に応募した人のうち面接に進んだ割合を計算すると、主な経路はいずれも7割前後で、経路による差は小さい結果でした。書類が通らない原因を応募経路だけに求めるより、書類の内容と応募先の条件を先に確認するほうが効率的と考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            エージェントを利用している場合は、不採用の理由について担当者に確認できることがあります。経路の違いは<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトと転職エージェントの違い</Link>でご説明しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">通らないときの見直し手順とチェック項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の順番で確認すると、原因を切り分けやすくなります。手順は当サイトの提案で、チェック項目はハローワークのパンフレット「応募書類の作り方」の記載をもとにしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>応募数と通過数を数える</strong>：応募経路ごとに件数と通過数を記録し、上の平均（エンジニア職45.5％）と比べます。</li>
            <li><strong>応募先の必須条件を確認する</strong>：不採用になった求人の必須条件と、自分の経験年数・使用技術を並べて照合します。</li>
            <li><strong>履歴書の形式を確認する</strong>：下の表の項目を点検します。</li>
            <li><strong>職務経歴書を応募先ごとに直す</strong>：応募先が求めている経験から順に書きます。</li>
            <li><strong>直した書類で数件応募し、通過率の変化を見る</strong>：一度に複数の要素を変えると原因が分からなくなるため、変える点を絞ります。</li>
          </ol>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認する点</th><th className="border border-slate-200 px-3 py-2 text-left">ハローワーク「応募書類の作り方」の記載</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">履歴書の位置づけ</td><td className="border border-slate-200 px-3 py-2">採用担当者はまず履歴書を見るため、その段階で不採用と判断されると職務経歴書を見てもらえない（2ページ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">誤字・脱字</td><td className="border border-slate-200 px-3 py-2">誤字・脱字や作成ルールに沿っていない書類は、意欲や仕事の丁寧さを疑われる原因になる（2ページ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">様式</td><td className="border border-slate-200 px-3 py-2">A4版を勧める。様式の右下に「保護者」欄がある旧版の履歴書は使用しない（3ページ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手書きかパソコンか</td><td className="border border-slate-200 px-3 py-2">手書きでもパソコンでも構わないとする企業が多い。IT関連企業への応募はパソコン作成を勧める（3ページ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">名称の書き方</td><td className="border border-slate-200 px-3 py-2">「（株）」「同上」などの省略をせず、学校名・会社名・資格名は正式名称で書く（3ページ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職務経歴書の内容</td><td className="border border-slate-200 px-3 py-2">応募先企業が知りたいこと・求めていることに応じて記載する（13ページ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職務経歴書の分量</td><td className="border border-slate-200 px-3 py-2">A4の白無地の紙1〜2枚程度にパソコンで横書きで作成するのが一般的（13ページ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職務経歴書の必須項目</td><td className="border border-slate-200 px-3 py-2">冒頭の「標題」「氏名」「日付」と「職務経歴」は必須（13ページ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ハローワーク「応募書類の作り方」（令和8年5月発行）。ページ番号はパンフレットに印刷されたページです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、事業主に対し、応募書類には「厚生労働省履歴書様式例」を用い、適性と能力に関係のない事項を含めないよう求めています（公正な採用選考の基本）。様式例の欄と書き方は<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>、技術経歴の書き方は<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link>をご覧ください。
          </p>
        </section>

        <section id="period" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書類選考の結果が出るまでの期間</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            中途採用状況調査2026年版では、応募から面接までの平均日数を企業に尋ねています。書類選考の期間に加え、面接日程の調整も含んだ日数です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">1週間未満</th><th className="border border-slate-200 px-3 py-2 text-right">1〜2週間未満</th><th className="border border-slate-200 px-3 py-2 text-right">2週間〜1か月未満</th><th className="border border-slate-200 px-3 py-2 text-right">1か月以上</th><th className="border border-slate-200 px-3 py-2 text-right">平均</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">IT・通信業（WEB面接・156社）</td><td className="border border-slate-200 px-3 py-2 text-right">41.0％</td><td className="border border-slate-200 px-3 py-2 text-right">28.2％</td><td className="border border-slate-200 px-3 py-2 text-right">15.4％</td><td className="border border-slate-200 px-3 py-2 text-right">15.4％</td><td className="border border-slate-200 px-3 py-2 text-right">11.9日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT・通信業（対面の面接・182社）</td><td className="border border-slate-200 px-3 py-2 text-right">30.8％</td><td className="border border-slate-200 px-3 py-2 text-right">38.5％</td><td className="border border-slate-200 px-3 py-2 text-right">21.4％</td><td className="border border-slate-200 px-3 py-2 text-right">9.3％</td><td className="border border-slate-200 px-3 py-2 text-right">11.7日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全体（WEB面接・955社）</td><td className="border border-slate-200 px-3 py-2 text-right">35.2％</td><td className="border border-slate-200 px-3 py-2 text-right">34.5％</td><td className="border border-slate-200 px-3 py-2 text-right">17.0％</td><td className="border border-slate-200 px-3 py-2 text-right">13.4％</td><td className="border border-slate-200 px-3 py-2 text-right">12.1日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「中途採用状況調査2026年版（2025年実績）」Q33（報告書74ページ）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT・通信業（WEB面接）では、2週間未満の企業が69.2％（41.0％＋28.2％、当サイト計算）を占めます。2週間を過ぎても連絡がない場合は、直接応募なら採用担当者に、エージェント経由なら担当者に状況を確認することを当サイトではおすすめしています。一方で、1か月以上かかる企業も15.4％あるため、連絡がないことだけで不採用と判断しないほうが安全です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接後の結果を待つ期間は<Link href="/knowledge/interview-result-waiting/" className="text-blue-600 hover:underline">面接の結果待ち</Link>、面接回数と内定までの日数は<Link href="/knowledge/interview-count/" className="text-blue-600 hover:underline">転職の面接回数</Link>でご説明しています。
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
            <li>マイナビ「転職活動実態調査（2026年）」報告書：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/09/tenshokukatudoujittaichousa2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/09/tenshokukatudoujittaichousa2026.pdf</a></li>
            <li>マイナビ「中途採用状況調査2026年版（2025年実績）」報告書：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf</a></li>
            <li>ハローワーク「応募書類の作り方」（令和8年5月発行）：<a href="https://www.hellowork.mhlw.go.jp/doc/oubosyorui_pamphlet.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/oubosyorui_pamphlet.pdf</a></li>
            <li>厚生労働省「公正な採用選考の基本」：<a href="https://www.mhlw.go.jp/www2/topics/topics/saiyo/saiyo1.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/www2/topics/topics/saiyo/saiyo1.htm</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "転職の複数応募は何社まで？", href: "/knowledge/multiple-applications/" },
              { name: "エンジニアの職務経歴書の書き方", href: "/knowledge/resume/" },
              { name: "エンジニアの履歴書テンプレート", href: "/knowledge/rirekisho-template/" },
              { name: "転職回数が多い場合の対策", href: "/knowledge/job-change-count/" },
              { name: "経歴の空白期間の説明方法", href: "/knowledge/career-gap/" },
              { name: "転職の面接回数は平均何回？", href: "/knowledge/interview-count/" },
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
