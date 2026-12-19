import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ケース面接・フェルミ推定とは｜コンサル11社の公式採用ページの記載を比較、公的統計での計算例【2026年】";
const DESCRIPTION =
  "コンサルのケース面接とフェルミ推定を、11社の公式採用ページの記載で比較しました。ケース面接を選考に含むと明記していたのは4社です。公的統計を使ったフェルミ推定の計算例も掲載しています。";
const URL = "/knowledge/case-interview/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "official-table", label: "コンサル11社の公式採用ページの記載（当サイト比較表）" },
  { id: "what-is", label: "ケース面接とフェルミ推定の違い（公式の説明から）" },
  { id: "fermi-example", label: "フェルミ推定の計算例（公的統計で当サイトが計算）" },
  { id: "engineer", label: "ITエンジニアが受ける場合：職種による違い" },
  { id: "prep", label: "準備の進め方：各社の公式の助言を横断して整理" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "コンサルの中途採用では必ずケース面接がありますか。",
    a: "会社と職種によります。当サイトが11社の公式採用ページを確認したところ、ケース面接を選考に含むと明記していたのは4社で、そのうちBCG・ベイン・アクセンチュアは対象をクライアント対応職やコンサルティング職に限定していました。6社は確認したページに記載がなく、応募する募集要項や応募後の案内で確認する必要があります。",
  },
  {
    q: "フェルミ推定はケース面接と別に出題されますか。",
    a: "今回確認した11社の公式ページには、フェルミ推定という語での記載はありませんでした。BCGは「簡単な計算」、ベインは「計算を素早くできるか」をケース面接の中の要素として挙げており、数量の概算はケース面接の一部として扱われると考えられます。",
  },
  {
    q: "ITエンジニアがテクノロジー系の職種に応募する場合もケース面接の対策は必要ですか。",
    a: "職種によって異なります。アクセンチュアはケース面接をビジネス コンサルティング本部や一部コンサルティング職種で実施すると書いており、デロイト トーマツは技術テストを実施する場合があると書いています。募集要項で選考方法を確認し、記載がなければ採用担当者やカジュアル面談で確かめるのが目安です。",
  },
  {
    q: "フェルミ推定の練習はどう進めればよいですか。",
    a: "公的統計で前提を置いて計算し、前提を変えると結果がどう変わるかを確かめる方法があります。本記事の計算例では、国勢調査・消費動向調査・通信利用動向調査を使い、前提の違いで約466万〜551万台の幅が出ることを示しています。BCGは事前知識ではなく自身の思考で結論を導くよう求めているため、解答の暗記より過程の説明を練習することをおすすめします。",
  },
];

export default function CaseInterviewPage() {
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
          { name: "ケース面接とフェルミ推定" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ケース面接・フェルミ推定とは｜コンサル11社の公式採用ページの記載を比較、公的統計での計算例</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ケース面接・フェルミ推定とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ケース面接は、面接官が示すビジネス上の課題について、その場で前提を確認し、論点を構造化して解決策を示す面接です。当サイトがコンサルティング会社11社の公式採用ページを確認したところ、ケース面接を選考に含むと明記していたのはBCG・ベイン・A.T. カーニー・アクセンチュアの4社で、デロイト トーマツは「実施される場合がある」、残る6社は確認したページに記載がありませんでした。「フェルミ推定」という語は11社とも見当たらず、BCGとベインが「簡単な計算」「計算を素早くできるか」をケース面接の中で求めると説明しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ケース面接は職種で対象が分かれます。BCGは「クライアント対応職」、ベインは「コンサルティング職」、アクセンチュアは「ビジネス コンサルティング本部や、一部コンサルティング職種」で実施すると書いています</li>
              <li>・ITエンジニアの経験者採用では、ケース面接がない職種もあります。応募する募集要項の「選考方法」と、応募後の案内で確認するのが確実です</li>
              <li>・フェルミ推定は、公的統計で前提を置けば検算できる形で練習できます。本記事では国勢調査・消費動向調査・通信利用動向調査を使って当サイトが計算しています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            コンサルティング会社への転職では「ケース面接」「フェルミ推定」の対策が必要とよく言われます。本記事では、各社が自社の採用ページで選考について何を書いているかを当サイトが2026年12月19日に確認し、会社ごとの記載を一覧にしました。転職支援会社の解説や選考体験談は使わず、公式の記載だけで整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアからITコンサルタントへ移る場合の全体の進め方は<Link href="/career/engineer-to-consultant/" className="text-blue-600 hover:underline">エンジニアからITコンサルへの転職</Link>、各社の規模や拠点は<Link href="/knowledge/consulting-big4/" className="text-blue-600 hover:underline">コンサルのBIG4とは</Link>でご説明しています。本記事は選考のうちケース面接とフェルミ推定に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "BCG・ベイン・A.T. カーニー・アクセンチュア・デロイト トーマツ・PwCコンサルティング・KPMGコンサルティング・EYストラテジー・アンド・コンサルティング・野村総合研究所・ベイカレント・アビームコンサルティングの公式採用ページ",
            "総務省統計局「令和2年国勢調査 人口等基本集計結果 結果の概要」",
            "内閣府「消費動向調査（令和8（2026）年3月実施分）」",
            "総務省「令和7年通信利用動向調査報告書（世帯編）」",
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

        <section id="official-table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">コンサル11社の公式採用ページの記載（当サイト比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各社の公式採用ページ（中途・経験者採用ページを優先し、無い場合は採用サイト全体の面接案内）で、選考フローとケース面接の記載を確認しました。マッキンゼー・アンド・カンパニーは公式サイトに当サイトの環境から接続できなかったため、対象に含めていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">会社</th><th className="border border-slate-200 px-3 py-2 text-left">ケース面接の記載</th><th className="border border-slate-200 px-3 py-2 text-left">対象・条件</th><th className="border border-slate-200 px-3 py-2 text-left">記載の要旨</th><th className="border border-slate-200 px-3 py-2 text-left">確認したページ</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">ボストン コンサルティング グループ（BCG）</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">クライアント対応職</td><td className="border border-slate-200 px-3 py-2">面接は「スキル面接」「ケース面接」「チーム面接」で構成。ケース面接では問題解決力と分析力を評価し、アプローチの組み立て・データ分析・簡単な計算などに段階を踏んで取り組むと説明</td><td className="border border-slate-200 px-3 py-2"><a href="https://careers.bcg.com/jp/ja/interview-process" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">面接について</a>／<a href="https://careers.bcg.com/jp/ja/case-interview-preparation" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ケース面接の準備</a></td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">ベイン・アンド・カンパニー</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">コンサルティング職</td><td className="border border-slate-200 px-3 py-2">「コンサルティング職の場合は、ケース面接を実施します」。仮説を立てられるか、計算を素早くできるか、他の人のアイデアをもとに建設的に考えられるかを評価。面接前にオンライン適性検査</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.bain.com/ja/careers/hiring-process/interviewing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">面接について</a></td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">A.T. カーニー</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">記載なし（採用情報全体）</td><td className="border border-slate-200 px-3 py-2">採用情報に「ケースインタビュー」の解説ページを掲載。面接官のコンサルタントがクライアントの立場で問題を提示し、解決策の提言を求めるシミュレーションと説明</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.jp.kearney.com/working-here/case-interview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ケースインタビュー</a></td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">アクセンチュア</td><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">ビジネス コンサルティング本部・一部コンサルティング職種</td><td className="border border-slate-200 px-3 py-2">経験者採用は書類選考と面接2〜3回（部門により異なる）、ポジションによりWebテスト。ケース面接は「ビジネス コンサルティング本部や、一部コンサルティング職種の選考で実施」</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.accenture.com/jp-ja/careers/explore-careers/area-of-interest/journey-to-accenture" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">採用プロセスおよびFAQ</a>／<a href="https://www.accenture.com/jp-ja/blogs/japan-careers-blog/casestudy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ケース面接の心得</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デロイト トーマツ（コンサルティング）</td><td className="border border-slate-200 px-3 py-2">場合あり</td><td className="border border-slate-200 px-3 py-2">求人・経験による</td><td className="border border-slate-200 px-3 py-2">グループ共通のキャリア採用ページに、面接は平均2〜3回、求人や経験・実績により筆記試験や技術テスト、ケース面接などを実施する場合があると記載。コンサルティング部門の採用ページには記載なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.deloitte.com/jp/ja/careers/experienced.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">キャリア採用情報</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PwCコンサルティング</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">中途採用の募集要項ページに選考方法の記載なし。社内の戦略部門 Strategy& の中途採用ページは、書類選考の後に「筆記試験または個人面接」と記載</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.pwc.com/jp/ja/careers/consulting/mid-career/recruiting-info.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">募集要項</a>／<a href="https://www.strategyand.pwc.com/jp/ja/careers/industry-recruiting.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Strategy& 中途採用</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">KPMGコンサルティング</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">書類選考・適性検査（対象者のみ）・面接（複数回）・オファー面談。一部部門（VCT）の求人は選考方法に「新事業/サービスのテーマ仮説プレゼン（対象者のみ）」を記載</td><td className="border border-slate-200 px-3 py-2"><a href="https://recruit.kpmg-consulting.jp/mid-career/guide" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">応募・選考ガイド</a>／<a href="https://recruit.kpmg-consulting.jp/information/os/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">VCT 中途採用情報</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">EYストラテジー・アンド・コンサルティング</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">キャリア採用サイト・エントリーページ・採用ブローシャーに選考方法の記載なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.eysc.jp/recruit/entry/career/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">キャリア採用 エントリー</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">野村総合研究所</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">キャリア採用の選考はオンラインまたは対面、原則平日9時〜20時に実施と記載（選考時の対応ルール）。選考の内容の記載なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://career.nri.co.jp/wp-content/uploads/2026/09/NRI_career_recruiting_rules.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">選考時の対応ルール</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ベイカレント</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">中途採用ページ・職種別の募集ページに選考方法の記載なし</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.baycurrent.co.jp/careers/mid-career/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">中途採用</a></td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アビームコンサルティング</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">応募・書類選考（約1週間で連絡）・面接（複数回）・オファー。募集ポジションによりWebテスト</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.abeam.com/jp/ja/recruit/career/process/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">選考プロセス</a></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが2026年12月19日に各社の公式ページを確認して作成しました。「記載なし」は、確認したページに書かれていなかったことを示し、選考でケース面接が行われないことを意味するものではありません。BCG・ベイン・A.T. カーニーのケース面接のページは新卒・中途を区別していません。網掛けの行は、ケース面接を選考に含むと明記していた会社です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">表から読み取れること（当サイト集計）</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>11社のうち、ケース面接を選考に含むと明記していたのは4社、「場合がある」が1社、記載なしが6社でした。</strong>戦略系の3社（BCG・ベイン・A.T. カーニー）はいずれも専用の解説ページを設けています。</li>
            <li><strong>明記している会社も、全職種で行うとは書いていません。</strong>BCG・ベイン・アクセンチュアは対象をクライアント対応職やコンサルティング職に限定しています。</li>
            <li><strong>「フェルミ推定」という語を使っていた会社はありませんでした。</strong>計算については、BCGが「簡単な計算」、ベインが「計算を素早くできるか」をケース面接の中の要素として挙げています。</li>
            <li><strong>ケース面接以外の形式も公式に書かれています。</strong>ベインの持ち帰り課題（3日程度）、KPMGのテーマ仮説プレゼン（対象者のみ）、デロイト トーマツの技術テスト、アクセンチュア・アビームのWebテストなどです。</li>
          </ul>
        </section>

        <section id="what-is" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ケース面接とフェルミ推定の違い（公式の説明から）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ケース面接は、面接官が実際のプロジェクトに近いビジネス課題を示し、応募者がその場で考えを説明しながら面接官と議論する形式の面接です。BCGは「通常このケースは実際のプロジェクトに基づいています」、A.T. カーニーは「いわばコンサルティング・プロジェクトの縮図」と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            フェルミ推定は、統計などで直接は分からない数量を、分かっている数値と前提を組み合わせて概算する方法です。今回確認した11社の公式ページには「フェルミ推定」という語はありませんでしたが、BCGはケース面接の中で「簡単な計算」に取り組むこと、ベインは「計算を素早くできるか」を評価することを示しています。当サイトでは、ケース面接の中で市場規模や台数を概算する場面がフェルミ推定にあたるものと整理しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">ケース面接</th><th className="border border-slate-200 px-3 py-2 text-left">フェルミ推定</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">問われること</td><td className="border border-slate-200 px-3 py-2">課題の構造化、優先順位付け、解決策の提示</td><td className="border border-slate-200 px-3 py-2">数量の概算（市場規模・台数・人数など）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公式の記載</td><td className="border border-slate-200 px-3 py-2">BCG・ベイン・A.T. カーニー・アクセンチュアが明記</td><td className="border border-slate-200 px-3 py-2">11社とも語としての記載なし（計算への言及はBCG・ベイン）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">答えの扱い</td><td className="border border-slate-200 px-3 py-2">BCG「ほとんどの場合、『正しい答え』や『間違った答え』というものはなく」</td><td className="border border-slate-200 px-3 py-2">前提の置き方で結果が変わるため、前提と計算の過程を説明することが重要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">面接官との関係</td><td className="border border-slate-200 px-3 py-2">アクセンチュア「面接官はクライアントであり、課題を解決するための情報を握る唯一のキーマン」</td><td className="border border-slate-200 px-3 py-2">前提の数値を面接官に確認できる場合がある</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">「答えの扱い」「面接官との関係」の引用は各社の公式ページによります。フェルミ推定の列の説明は当サイトの整理です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">各社が評価すると書いている点</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">会社</th><th className="border border-slate-200 px-3 py-2 text-left">公式ページに書かれている評価の観点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">BCG</td><td className="border border-slate-200 px-3 py-2">思考プロセス、戦略的アプローチ、説得力のある解決策を提示する能力。傾聴力、コミュニケーション力、プレゼンテーション力</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ベイン</td><td className="border border-slate-200 px-3 py-2">適切な仮説を立てられるか、計算を素早くできるか、他の人のアイデアをもとに建設的に考えられるか。正確さだけでなく創造性</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">A.T. カーニー</td><td className="border border-slate-200 px-3 py-2">論理的なアプローチ（トップダウンで考える・仮説を立てる）、コミュニケーション、限界を知ること、クリエイティブに考えること</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アクセンチュア</td><td className="border border-slate-200 px-3 py-2">不明点を質問して課題を明確にすること、前提や仮説・考察の過程を明確に示して端的に伝えること</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の公式ページ（比較表の「確認したページ」）。当サイトが要旨をまとめています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            4社に共通するのは、正解を当てることよりも、前提を確認し、考えの道筋を相手に伝えながら議論できるかを見ているという点です。論点を分けて結論から伝える考え方の基礎は<Link href="/knowledge/logical-thinking/" className="text-blue-600 hover:underline">ロジカルシンキングとは</Link>でご説明しています。
          </p>
        </section>

        <section id="fermi-example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">フェルミ推定の計算例（公的統計で当サイトが計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            フェルミ推定は、前提に公的統計を使うと、どこまでが事実でどこからが仮定かを区別して説明できます。ここでは「国内の家庭で、1年間に買い替えられるパソコンは何台か」という問いを当サイトが設定し、公的統計だけで計算しました。これは当サイトの作例であり、特定の会社の面接で出題された問題ではありません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ルートA：二人以上の世帯の保有台数と平均使用年数から求める</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手順</th><th className="border border-slate-200 px-3 py-2 text-left">使う数値</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th><th className="border border-slate-200 px-3 py-2 text-left">計算</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1. 二人以上の世帯数</td><td className="border border-slate-200 px-3 py-2">一般世帯 55,704,949世帯、うち1人世帯 21,151,042世帯</td><td className="border border-slate-200 px-3 py-2">令和2年国勢調査 表Ⅰ－4－2</td><td className="border border-slate-200 px-3 py-2">55,704,949−21,151,042＝34,553,907世帯</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2. 保有台数</td><td className="border border-slate-200 px-3 py-2">100世帯あたり 122.8台（2026年3月末、二人以上の世帯）</td><td className="border border-slate-200 px-3 py-2">消費動向調査 2026年3月実施分</td><td className="border border-slate-200 px-3 py-2">34,553,907×1.228≒4,243万台</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3. 1年あたりの買い替え</td><td className="border border-slate-200 px-3 py-2">平均使用年数 7.7年（買替えをした世帯）</td><td className="border border-slate-200 px-3 py-2">消費動向調査 2026年3月実施分</td><td className="border border-slate-200 px-3 py-2">4,243万台÷7.7年≒551万台</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ルートB：全世帯のパソコン保有率から求める</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手順</th><th className="border border-slate-200 px-3 py-2 text-left">使う数値</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th><th className="border border-slate-200 px-3 py-2 text-left">計算</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1. 保有世帯数</td><td className="border border-slate-200 px-3 py-2">一般世帯 55,704,949世帯×保有率 64.4％（2025年8月末）</td><td className="border border-slate-200 px-3 py-2">国勢調査・通信利用動向調査</td><td className="border border-slate-200 px-3 py-2">≒3,587万世帯</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2. 1年あたりの買い替え</td><td className="border border-slate-200 px-3 py-2">1世帯1台と仮定、平均使用年数 7.7年を適用</td><td className="border border-slate-200 px-3 py-2">仮定＋消費動向調査</td><td className="border border-slate-200 px-3 py-2">3,587万台÷7.7年≒466万台</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。国勢調査は2020年10月1日現在、消費動向調査は2026年3月実施分（二人以上の世帯）、通信利用動向調査は令和7年8月末時点の数値です。国勢調査の値はPDF p.18、消費動向調査の値はPDF p.17〜18（資料の3〜4ページ）、通信利用動向調査の値はPDF p.19（報告書の4ページ）に掲載されています。実際の出荷台数との照合は行っていません。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">2つのルートの差から分かること</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>同じ問いでも、前提の取り方で約466万〜551万台と2割近い幅が出ます。</strong>ルートAは1世帯で複数台持つ分を含み、ルートBは1世帯1台と仮定しているためです。</li>
            <li><strong>統計ごとに対象が異なります。</strong>消費動向調査のパソコン普及率は74.7％（二人以上の世帯）、通信利用動向調査の保有率は64.4％（20歳以上の世帯主がいる世帯）で、1人世帯を含むかどうかで差が出ます。</li>
            <li><strong>平均使用年数7.7年は二人以上の世帯の値です。</strong>ルートBで全世帯に当てはめているのは当サイトの仮定です。</li>
            <li><strong>どちらのルートも、新規購入（初めて買う世帯）や法人の購入は含んでいません。</strong>面接で同じ問いを扱う場合は、何を含め何を除いたかを先に伝えると、面接官と前提をそろえやすくなります。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ケース面接で数値を求められた場合も、公的統計を覚えている必要はなく、使った前提を言葉で示せることが重要と考えられます。BCGは「計算能力よりも、数字を使って効果的に思考をまとめ、意思決定することを意識してください」と書いています。
          </p>
        </section>

        <section id="engineer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニアが受ける場合：職種による違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの経験を生かしてコンサルティング会社へ移る場合、応募する職種によってケース面接の有無が変わります。公式ページの記載から、次の点を確認できます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>アクセンチュアは、ケース面接をビジネス コンサルティング本部や一部コンサルティング職種で実施すると書いています。</strong>テクノロジー系の職種に応募する場合は、募集要項と応募後の案内で選考内容を確認するのが確実です。</li>
            <li><strong>ベインは面接の種類の見出しを「ケース面接やコーディングチャレンジによる課題解決」としています。</strong>職種によって課題の形式が異なることを示しています。</li>
            <li><strong>BCGの公式の練習問題には「クラウド移行の支援」があります。</strong>消費財企業のERPのアップグレードとクラウド移行の選択肢を評価する内容で、ITの知識がケースの題材になる場合があることが分かります。</li>
            <li><strong>デロイト トーマツは、ケース面接のほかに技術テストを実施する場合があると書いています。</strong>技術職ではケース面接より技術面の確認が中心になる場合も考えられます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            技術面の面接の準備は<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">エンジニア転職の技術面接対策</Link>、Webテストや適性検査の種類は<Link href="/knowledge/aptitude-test/" className="text-blue-600 hover:underline">転職の適性検査とは</Link>でご説明しています。ITコンサルタントの職務の定義は<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>、シンクタンク系の会社との違いは<Link href="/knowledge/think-tank-vs-consulting/" className="text-blue-600 hover:underline">シンクタンクとコンサルの違い</Link>をご参照ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">選考内容を事前に確かめる方法</h3>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>応募する募集要項の「選考方法」「選考プロセス」の欄を確認します（KPMGのように部門の求人ページにだけ書かれている場合があります）。</li>
            <li>公式ページに記載がない場合は、応募前の<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談</Link>や採用担当者、転職エージェントにケース面接の有無を確認します。</li>
            <li>面接の案内を受けた段階で、形式（ケース面接・技術面接・持ち帰り課題など）を確認し、準備の配分を決めます。</li>
          </ol>
        </section>

        <section id="prep" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">準備の進め方：各社の公式の助言を横断して整理</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            BCG・A.T. カーニー・アクセンチュアは、ケース面接の進め方の助言を公式ページに載せています。当サイトが3社の助言を項目ごとに並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">助言の内容</th><th className="border border-slate-200 px-3 py-2 text-left">BCG</th><th className="border border-slate-200 px-3 py-2 text-left">A.T. カーニー</th><th className="border border-slate-200 px-3 py-2 text-left">アクセンチュア</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">分からない点は質問して前提を確認する</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">△（情報が足りないことを認める）</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">課題を構造化し、優先順位を付ける</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仮説を立てて示す</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一般的なフレームワークに頼りすぎない</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">面接官との対話を重視し、指摘を受けて考えを見直す</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">紙やホワイトボードで視覚的に説明する</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">数字を使って結論を出す（計算）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">―</td><td className="border border-slate-200 px-3 py-2">―</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが各社の公式ページ（BCG「BCG の面接プロセス」「ケース面接の準備」、A.T. カーニー「ケースインタビュー」、アクセンチュア「ケース面接の心得」）の記載をもとに作成しました。「―」はそのページに該当する記載がないこと、「△」は近い趣旨の記載があることを示します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            3社とも挙げているのは、構造化と優先順位付け、仮説を示すことの2点です。質問して前提を確認することはBCGとアクセンチュアが挙げ、A.T. カーニーも、情報が足りないときはそれを認めるよう書いています。ITエンジニアが要件定義や障害対応で行ってきた、前提の確認や原因の切り分けと近い作業です。一方で、BCGとA.T. カーニーは、ビジネス書にあるような枠組みに無理に当てはめないよう注意を促しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            BCGは、聞き覚えのあるケースでも以前の候補者と同じアプローチでうまく解決できるとは限らないとし、事前知識ではなく自身の思考で結論を導くよう求めています。問題集の解答を覚えるより、前節のように公的統計で前提を置いて計算し、前提を変えると結果がどう動くかを自分で確かめる練習の方が、公式の助言に沿った準備になると当サイトでは考えています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月19日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ボストン コンサルティング グループ「BCG の面接プロセス」（日本）：<a href="https://careers.bcg.com/jp/ja/jp-interview-resources" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://careers.bcg.com/jp/ja/jp-interview-resources</a></li>
            <li>ボストン コンサルティング グループ「面接について」（日本）：<a href="https://careers.bcg.com/jp/ja/interview-process" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://careers.bcg.com/jp/ja/interview-process</a></li>
            <li>ボストン コンサルティング グループ「ケース面接の準備」（日本）：<a href="https://careers.bcg.com/jp/ja/case-interview-preparation" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://careers.bcg.com/jp/ja/case-interview-preparation</a></li>
            <li>ベイン・アンド・カンパニー「面接について」（日本語ページ）：<a href="https://www.bain.com/ja/careers/hiring-process/interviewing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bain.com/ja/careers/hiring-process/interviewing/</a></li>
            <li>A.T. カーニー「ケースインタビュー」（採用情報）：<a href="https://www.jp.kearney.com/working-here/case-interview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jp.kearney.com/working-here/case-interview</a></li>
            <li>A.T. カーニー「戦略コンサルタント（中途採用）」募集要項：<a href="https://hrmos.co/pages/kearney/jobs/consultant" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hrmos.co/pages/kearney/jobs/consultant</a></li>
            <li>アクセンチュア「アクセンチュアの採用プロセスおよびFAQ」：<a href="https://www.accenture.com/jp-ja/careers/explore-careers/area-of-interest/journey-to-accenture" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.accenture.com/jp-ja/careers/explore-careers/area-of-interest/journey-to-accenture</a></li>
            <li>アクセンチュア 採用ブログ「ケース面接の心得」：<a href="https://www.accenture.com/jp-ja/blogs/japan-careers-blog/casestudy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.accenture.com/jp-ja/blogs/japan-careers-blog/casestudy</a></li>
            <li>デロイト トーマツ グループ「キャリア採用情報」（採用プロセス・Q&A）：<a href="https://www.deloitte.com/jp/ja/careers/experienced.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.deloitte.com/jp/ja/careers/experienced.html</a></li>
            <li>PwCコンサルティング合同会社「募集要項（中途採用）」：<a href="https://www.pwc.com/jp/ja/careers/consulting/mid-career/recruiting-info.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pwc.com/jp/ja/careers/consulting/mid-career/recruiting-info.html</a></li>
            <li>PwCコンサルティング合同会社 Strategy&「中途採用」：<a href="https://www.strategyand.pwc.com/jp/ja/careers/industry-recruiting.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.strategyand.pwc.com/jp/ja/careers/industry-recruiting.html</a></li>
            <li>KPMGコンサルティング「応募・選考ガイド」（中途採用）：<a href="https://recruit.kpmg-consulting.jp/mid-career/guide" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://recruit.kpmg-consulting.jp/mid-career/guide</a></li>
            <li>KPMGコンサルティング「VCT 中途採用情報」：<a href="https://recruit.kpmg-consulting.jp/information/os/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://recruit.kpmg-consulting.jp/information/os/</a></li>
            <li>EYストラテジー・アンド・コンサルティング「キャリア採用 エントリー」：<a href="https://www.eysc.jp/recruit/entry/career/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.eysc.jp/recruit/entry/career/</a></li>
            <li>野村総合研究所「【キャリア採用】採用選考時の対応ルールについて」（2026年9月1日制定）：<a href="https://career.nri.co.jp/wp-content/uploads/2026/09/NRI_career_recruiting_rules.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career.nri.co.jp/wp-content/uploads/2026/09/NRI_career_recruiting_rules.pdf</a></li>
            <li>ベイカレント「中途採用」：<a href="https://www.baycurrent.co.jp/careers/mid-career/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.baycurrent.co.jp/careers/mid-career/</a></li>
            <li>アビームコンサルティング「選考プロセス｜キャリア採用」：<a href="https://www.abeam.com/jp/ja/recruit/career/process/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.abeam.com/jp/ja/recruit/career/process/</a></li>
            <li>総務省統計局「令和2年国勢調査 人口等基本集計結果 結果の概要」表Ⅰ－4－2：<a href="https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/outline_01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/outline_01.pdf</a></li>
            <li>内閣府「消費動向調査（令和8（2026）年3月実施分）結果の概要」：<a href="https://www.esri.cao.go.jp/jp/stat/shouhi/kekkanogaiyou2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.esri.cao.go.jp/jp/stat/shouhi/kekkanogaiyou2026.pdf</a></li>
            <li>総務省「令和7年通信利用動向調査報告書（世帯編）」：<a href="https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_001.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_001.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアからITコンサルへの転職", href: "/career/engineer-to-consultant/" },
              { name: "コンサルのBIG4とは", href: "/knowledge/consulting-big4/" },
              { name: "ITコンサルタントとは", href: "/knowledge/it-consultant/" },
              { name: "ロジカルシンキングとは", href: "/knowledge/logical-thinking/" },
              { name: "シンクタンクとコンサルの違い", href: "/knowledge/think-tank-vs-consulting/" },
              { name: "エンジニア転職の技術面接対策", href: "/knowledge/tech-interview/" },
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
