import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "派遣社員の平均年収はいくら？職種別の一覧と、統計によって約290万円と約402万円に分かれる理由【2027年】";
const DESCRIPTION =
  "派遣社員の平均年収を、厚生労働省の2つの統計から試算しました。職種別の1日の賃金と年収の目安、5年間の推移、無期雇用と有期雇用の差、統計によって金額が異なる理由、年収を確認するときの注意点を説明します。";
const URL = "/knowledge/dispatch-worker-income/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "two", label: "2つの統計で金額が異なる理由" },
  { id: "job", label: "職種別の賃金と年収の目安" },
  { id: "trend", label: "5年間の賃金の推移" },
  { id: "type", label: "雇用の種類による違い" },
  { id: "check", label: "自分の年収を見積もる方法" },
  { id: "raise", label: "年収を上げるために確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "派遣社員の平均時給はいくらですか？",
    a: "厚生労働省の令和4年派遣労働者実態調査では、平均1,510円でした。登録型は1,364円、登録型以外は1,650円です。職種や地域によって異なります。",
  },
  {
    q: "派遣で年収500万円は可能ですか？",
    a: "職種によっては可能です。令和6年度の集計では、情報処理・通信技術者の賃金が1日平均21,032円で、年240日働く場合の目安は約505万円です。",
  },
  {
    q: "派遣社員にボーナスはありますか？",
    a: "令和4年の調査では、賞与・一時金の支給があると答えた派遣社員は31.9％でした。時給に含めて支払われる場合もあるため、契約の前に確認してください。",
  },
  {
    q: "派遣社員の年収が低いといわれるのはなぜですか？",
    a: "時給制で働く日数によって収入が変わること、賞与がない人が多いこと、一般事務や製造など賃金が平均より低い職種で働く人もいることが、理由として考えられます。職種によっては、全体の平均を大きく上回ります。",
  },
];

export default function DispatchWorkerIncomePage() {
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
          { name: "派遣社員の平均年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">派遣社員の平均年収はいくら？職種別の一覧と、統計によって約290万円と約402万円に分かれる理由</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】派遣社員の平均年収の目安</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>派遣社員の年収の目安は、厚生労働省の統計から試算すると約290万円〜約402万円です。派遣会社の報告を集計した統計では1日16,735円（年240日で約402万円）、派遣社員本人への調査では時給1,510円（同じ条件で約290万円）でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・どちらも、1日8時間・年240日働いた場合の当サイトの試算で、残業代は含みません</li>
              <li>・職種による差が大きく、情報処理・通信技術者は約505万円、一般事務は約294万円が目安です</li>
              <li>・一般的な働き方に近い目安を知りたい場合は、全体の平均より、職種別の金額をご確認ください</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            国の統計には、派遣社員の「年収」をそのまま示した表が見当たらなかったため、当サイトでは1日または1時間の賃金から年収を試算しました。ITエンジニアの派遣については、<Link href="/employment/dispatch/" className="text-blue-600 hover:underline">正社員型派遣（無期雇用派遣）のエンジニア</Link>で詳しく説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "厚生労働省「労働者派遣事業報告書の集計結果」（令和2年度〜令和6年度。令和6年度は速報）",
            "厚生労働省「令和4年派遣労働者実態調査の概況」",
            "年収の目安・区分の数・伸び率は、当サイトが公表値から計算（1日8時間・年240日）",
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

        <section id="two" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2つの統計で金額が異なる理由</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">労働者派遣事業報告書の集計</th><th className="border border-slate-200 px-3 py-2 text-left">派遣労働者実態調査</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">回答した人</td><td className="border border-slate-200 px-3 py-2">派遣会社</td><td className="border border-slate-200 px-3 py-2">派遣社員本人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対象の時期</td><td className="border border-slate-200 px-3 py-2">令和6年度</td><td className="border border-slate-200 px-3 py-2">令和4年（2022年）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金の平均</td><td className="border border-slate-200 px-3 py-2">1日（8時間）16,735円</td><td className="border border-slate-200 px-3 py-2">時給1,510円（1日8時間で12,080円）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年収の目安（240日）</td><td className="border border-slate-200 px-3 py-2">約402万円</td><td className="border border-slate-200 px-3 py-2">約290万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">平均の出し方</td><td className="border border-slate-200 px-3 py-2">事業所ごとの平均額を、さらに平均した値</td><td className="border border-slate-200 px-3 py-2">派遣社員の回答をもとにした平均</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出典</td><td className="border border-slate-200 px-3 py-2"><a href="https://www.mhlw.go.jp/content/001684019.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">速報・表7</a></td><td className="border border-slate-200 px-3 py-2"><a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/haken/22/dl/haken22_2_03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">調査の概況・表24</a></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">年収の目安は当サイトの試算です。1日の賃金または時給×8時間に、240日を掛けました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            事業報告書の集計は、派遣会社の事業所ごとの平均額を単純に平均した値です。働く人数の多い職種の重みが反映されないため、専門職を扱う事業所の高い賃金が平均を押し上げている可能性があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実際に、当サイトで令和6年度の表7に賃金が載っている68の業務の区分を数えたところ、全体の平均16,735円を上回ったのは17区分だけでした。68区分の中央の値は12,896円で、年収に直すと約310万円です。一方、本人への調査は2022年のもので、その後の賃金の上昇は含まれていません。そのため、当サイトでは1つの金額に絞らず、幅で示しています。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種別の賃金と年収の目安</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">職種</th><th className="border border-slate-200 px-2 py-2 text-right">年収の目安</th><th className="border border-slate-200 px-2 py-2 text-right">1日の賃金</th><th className="border border-slate-200 px-2 py-2 text-right">前年度</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">薬剤師</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約623万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">25,965円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">24,390円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">経営・金融・保険の専門職</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約526万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">21,936円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">22,018円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">建築・土木・測量技術者</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約514万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">21,429円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20,897円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">情報処理・通信技術者</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約505万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">21,032円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20,430円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">製造技術者</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約425万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">17,724円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">17,279円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">営業職業従事者</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約389万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">16,193円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">15,878円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">看護師</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約382万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">15,913円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">16,059円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">事務用機器操作員</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約321万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13,383円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,978円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">営業・販売事務</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約314万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13,098円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,727円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">会計事務</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約305万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,719円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,367円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">生産関連事務</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約301万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,542円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,228円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">一般事務</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約294万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,231円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,893円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">機械組立</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約287万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,942円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,615円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">製品製造・加工処理</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約274万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,406円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,153円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">商品販売</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約273万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,372円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,062円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">運搬</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約272万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,350円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,049円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">介護サービス</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約266万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,093円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10,840円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">清掃</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">約247万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10,272円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">10,029円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://www.mhlw.go.jp/content/001684019.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省「令和6年度 労働者派遣事業報告書の集計結果（速報）」</a>の表7から、主な18の職種を当サイトが選びました。1日の賃金は令和6年度の8時間当たりの金額、年収の目安は240日分の当サイトの試算です。職種名は読みやすく短くしています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一般事務と情報処理・通信技術者では、同じ日数を働いた場合の差が年間で約211万円になります。年収を上げたい場合は、時給の交渉だけでなく、経験を生かせる専門職への変更も選択肢です。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">5年間の賃金の推移</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">年度</th><th className="border border-slate-200 px-2 py-2 text-right">全業務</th><th className="border border-slate-200 px-2 py-2 text-right">IT技術者</th><th className="border border-slate-200 px-2 py-2 text-right">一般事務</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">令和2年度</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">15,590円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">19,779円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,297円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和3年度</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">15,698円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">19,886円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,435円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和4年度</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">15,968円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20,120円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,656円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和5年度</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">16,190円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20,430円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">11,893円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">令和6年度</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">16,735円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">21,032円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">12,231円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000079194.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省の各年度の集計結果</a>から当サイトが作成しました。1日8時間当たりの賃金です。「IT技術者」は情報処理・通信技術者を指します。令和6年度は速報値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和2年度から令和6年度までの伸びは、全業務の平均が7.3％、情報処理・通信技術者が6.3％、一般事務が8.3％でした。金額は情報処理・通信技術者が高いものの、伸び率は一般事務のほうが上回っています。物価の上昇は考慮していない金額です。
          </p>
        </section>

        <section id="type" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用の種類による違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">統計</th><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">賃金</th><th className="border border-slate-200 px-3 py-2 text-left">年収の目安（240日）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">事業報告書（令和6年度）</td><td className="border border-slate-200 px-3 py-2">無期雇用</td><td className="border border-slate-200 px-3 py-2">1日17,181円</td><td className="border border-slate-200 px-3 py-2">約412万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事業報告書（令和6年度）</td><td className="border border-slate-200 px-3 py-2">有期雇用</td><td className="border border-slate-200 px-3 py-2">1日14,407円</td><td className="border border-slate-200 px-3 py-2">約346万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実態調査（令和4年）</td><td className="border border-slate-200 px-3 py-2">登録型以外</td><td className="border border-slate-200 px-3 py-2">時給1,650円</td><td className="border border-slate-200 px-3 py-2">約317万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実態調査（令和4年）</td><td className="border border-slate-200 px-3 py-2">登録型</td><td className="border border-slate-200 px-3 py-2">時給1,364円</td><td className="border border-slate-200 px-3 py-2">約262万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらの統計でも、派遣会社に継続して雇用される形のほうが高い結果です。ただし、就いている職種の構成も異なるため、雇用の種類だけで差が生じているとは限りません。同じ情報処理・通信技術者で比べると、無期雇用は21,149円、有期雇用は20,485円で、差は1日664円でした。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自分の年収を見積もる方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣の年収は、契約の時給と働く日数で大きく変わります。次の式で、残業代を含まない年収を見積もれます。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`年収の目安 ＝ 時給 × 1日の契約時間 × 年間の勤務日数

例：時給1,800円 × 7.5時間 × 240日 ＝ 324万円`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            例の時給は、計算方法を示すための仮の金額です。見積もるときは、次の点も確認してください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>契約が切れてから次の仕事が始まるまでの期間があると、その分の収入が減ります</li>
            <li>派遣社員のうち、賞与・一時金の支給があると答えた人は<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/haken/22/dl/haken22_2_03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">31.9％</a>です。時給に含まれるのか、別に支払われるのかを派遣会社に確認してください</li>
            <li>通勤手当の支給があると答えた人は84.4％です。支給がない場合は、手元に残る金額が減ります</li>
            <li>祝日や年末年始が多い月は、時給制では収入が下がります</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">賞与・通勤手当の割合は、厚生労働省「令和4年派遣労働者実態調査」表26の値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取りの金額は、社会保険料と税金を差し引いて計算します。<Link href="/knowledge/take-home-300man/" className="text-blue-600 hover:underline">年収300万円の手取り</Link>と<Link href="/knowledge/take-home-400man/" className="text-blue-600 hover:underline">年収400万円の手取り</Link>の記事も参考にしてください。
          </p>
        </section>

        <section id="raise" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収を上げるために確認したいこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣社員の待遇は、派遣先の社員との均等・均衡を図る方式か、労使協定で定める方式のどちらかで決まります。労使協定の方式では、<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000077386_00001.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省が職種ごとに示す一般の労働者の賃金</a>と同等以上の賃金が求められます。自分の職種と地域の基準額を、派遣会社に確認する方法があります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>就業条件の書面で、業務の内容と契約上の職種が合っているかを確認します</li>
            <li>任される業務が増えた場合は、更新の前に、増えた業務を具体的に伝えて相談します</li>
            <li>同じ職種の求人を調べ、経験年数に合った時給かどうかを比べます</li>
            <li>直接雇用を希望する場合は、紹介予定派遣や正社員の求人も検討します</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            正社員への転職を考えている方は、<Link href="/employment/" className="text-blue-600 hover:underline">エンジニアの雇用形態の違い</Link>で、契約と収入の安定性を比べられます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月1日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和6年度 労働者派遣事業報告書の集計結果（速報）」：<a href="https://www.mhlw.go.jp/content/001684019.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001684019.pdf</a></li>
            <li>厚生労働省「労働者派遣事業の事業報告の集計結果について」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000079194.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000079194.html</a></li>
            <li>厚生労働省「令和4年派遣労働者実態調査の概況」現在の派遣業務：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/haken/22/dl/haken22_2_03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/haken/22/dl/haken22_2_03.pdf</a></li>
            <li>厚生労働省「派遣労働者の同一労働同一賃金について」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000077386_00001.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000077386_00001.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "正社員型派遣のエンジニアとは", href: "/employment/dispatch/" },
              { name: "エンジニアの雇用形態の違い", href: "/employment/" },
              { name: "平均年収と中央値", href: "/knowledge/average-income-median/" },
              { name: "派遣社員の履歴書の書き方", href: "/knowledge/rirekisho-haken/" },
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
