import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "キャリアプランシートの書き方｜厚生労働省の公式記入例36件の文字数・内容を集計、エンジニアの記入例つき【2026年】";
const DESCRIPTION =
  "キャリアプランシートの書き方を、厚生労働省のジョブ・カード様式1-1にもとづいて整理しました。5つの欄に書く内容、公式記入例36件を当サイトが集計した文字数の目安、エンジニアの記入例、提出前の確認点を掲載しています。";
const URL = "/knowledge/career-plan-sheet/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "items", label: "5つの欄に書く内容" },
  { id: "length", label: "公式記入例36件の文字数と内容（当サイト集計）" },
  { id: "steps", label: "書く順番" },
  { id: "example", label: "エンジニアの記入例（当サイト作成）" },
  { id: "mistake", label: "書き直したい表現" },
  { id: "use", label: "転職活動での使い方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "キャリアプランシートは何文字書けばよいですか？",
    a: "厚生労働省の様式に文字数の決まりはありません。公式記入例36件の中央値は、1欄137〜212字でした。会社の様式に指定がある場合は、その指定に従ってください。",
  },
  {
    q: "将来やりたいことがない場合は何を書きますか？",
    a: "続けたい仕事と、減らしたい仕事を書く方法があります。そこから担いたい役割を考えます。決まっていないことは「その他」の欄に相談したいこととして書けます。",
  },
  {
    q: "手書きとパソコンのどちらで作りますか？",
    a: "様式はPDFとExcelで公開されており、マイジョブ・カードではウェブ上でも作成できます。記入しきれない場合は、枠の幅を広げてもよいと様式の注意事項に書かれています。",
  },
  {
    q: "就業経験がない場合も同じ様式ですか？",
    a: "就業経験のない方や学生には、様式1-2が用意されています。",
  },
];

export default function CareerPlanSheetPage() {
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
          { name: "キャリアプランシートの書き方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">キャリアプランシートの書き方｜公式記入例36件の集計とエンジニアの記入例</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】5つの欄を、経歴の整理を終えてから書く</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省の様式では、価値観・強み・将来の仕事・これから取り組むこと・その他の5欄を書きます。先に職務経歴と資格を整理し、各欄を150〜200字程度でまとめると書きやすくなります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・公式記入例36件の文字数は、1欄の中央値が137〜212字、5欄の合計が約810字でした。</li>
              <li>・「強み等」の欄には、弱みを補うための努力も書きます。</li>
              <li>・「これから取り組むこと等」では、36件のうち16件が資格・検定・免許に触れています。</li>
              <li>・様式は無料でダウンロードでき、ウェブ上でも作成できます。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            キャリアプランシートには、会社が独自に作る様式もあります。このページでは、厚生労働省のジョブ・カード「様式1-1 キャリア・プランシート（就業経験がある方用）」をもとに説明します。会社の様式を使う場合は、その記入要領を優先してください。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "厚生労働省 マイジョブ・カード「ジョブ・カード様式のダウンロード」様式1-1",
            "マイジョブ・カード「記入例を見る」の様式1-1 36件",
            "文字数と内容の件数は当サイトの集計",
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

        <section id="items" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">5つの欄に書く内容</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">欄</th><th className="border border-slate-200 px-3 py-2 text-left">様式の説明</th><th className="border border-slate-200 px-3 py-2 text-left">書くときの問い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">価値観、興味、関心事項等</td><td className="border border-slate-200 px-3 py-2">大事にしたい価値観、興味・関心を持っていること</td><td className="border border-slate-200 px-3 py-2">仕事で譲れないことは何か。どのようなときに充実感があるか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">強み等</td><td className="border border-slate-200 px-3 py-2">自分の強み、弱みを克服するために努力していること</td><td className="border border-slate-200 px-3 py-2">周囲から任される仕事は何か。苦手なことにどう対処しているか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">将来取り組みたい仕事や働き方等</td><td className="border border-slate-200 px-3 py-2">今後やってみたい仕事（職種）や働き方、仕事で達成したいこと</td><td className="border border-slate-200 px-3 py-2">3年後に担当していたい役割は何か</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">これから取り組むこと等</td><td className="border border-slate-200 px-3 py-2">今後向上・習得すべき職業能力や、その方法</td><td className="border border-slate-200 px-3 py-2">何を、いつまでに、どの方法で身につけるか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2">自己PRやキャリアコンサルティングで相談したいこと</td><td className="border border-slate-200 px-3 py-2">相談したいこと、条件、補足は何か</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">左の2列は様式1-1の記載、「書くときの問い」は当サイトが作成しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            第2面はキャリアコンサルティングの担当者が記入する欄です。本人が書くのは第1面だけです。
          </p>
        </section>

        <section id="length" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式記入例36件の文字数と内容（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイジョブ・カードの「記入例を見る」で公開されている様式1-1の36件（在職者31件・求職者5件）を、当サイトが2026年12月18日に集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">欄</th><th className="border border-slate-200 px-3 py-2 text-right">最も短い</th><th className="border border-slate-200 px-3 py-2 text-right">中央値</th><th className="border border-slate-200 px-3 py-2 text-right">最も長い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">価値観、興味、関心事項等</td><td className="border border-slate-200 px-3 py-2 text-right">98字</td><td className="border border-slate-200 px-3 py-2 text-right">172字</td><td className="border border-slate-200 px-3 py-2 text-right">261字</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">強み等</td><td className="border border-slate-200 px-3 py-2 text-right">129字</td><td className="border border-slate-200 px-3 py-2 text-right">212字</td><td className="border border-slate-200 px-3 py-2 text-right">277字</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">将来取り組みたい仕事や働き方等</td><td className="border border-slate-200 px-3 py-2 text-right">31字</td><td className="border border-slate-200 px-3 py-2 text-right">152字</td><td className="border border-slate-200 px-3 py-2 text-right">254字</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">これから取り組むこと等</td><td className="border border-slate-200 px-3 py-2 text-right">39字</td><td className="border border-slate-200 px-3 py-2 text-right">140字</td><td className="border border-slate-200 px-3 py-2 text-right">274字</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2 text-right">46字</td><td className="border border-slate-200 px-3 py-2 text-right">137字</td><td className="border border-slate-200 px-3 py-2 text-right">256字</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">5欄の合計</td><td className="border border-slate-200 px-3 py-2 text-right">520字</td><td className="border border-slate-200 px-3 py-2 text-right">810字</td><td className="border border-slate-200 px-3 py-2 text-right">1,155字</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            最も長く書かれているのは「強み等」でした。書く内容には、次の傾向があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">内容（該当する語があるか）</th><th className="border border-slate-200 px-3 py-2 text-left">主な欄</th><th className="border border-slate-200 px-3 py-2 text-right">件数（36件中）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">家族・子育て・介護・プライベート</td><td className="border border-slate-200 px-3 py-2">価値観、興味、関心事項等</td><td className="border border-slate-200 px-3 py-2 text-right">24件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">苦手・弱み</td><td className="border border-slate-200 px-3 py-2">強み等</td><td className="border border-slate-200 px-3 py-2 text-right">15件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">資格・検定・免許</td><td className="border border-slate-200 px-3 py-2">これから取り組むこと等</td><td className="border border-slate-200 px-3 py-2 text-right">16件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">相談・アドバイス</td><td className="border border-slate-200 px-3 py-2">その他</td><td className="border border-slate-200 px-3 py-2 text-right">29件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職</td><td className="border border-slate-200 px-3 py-2">いずれかの欄</td><td className="border border-slate-200 px-3 py-2 text-right">12件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">空白を除いた文字数です。内容は語の有無で機械的に数えたため、目安としてご覧ください。記入例はマイジョブ・カードが作成したもので、実際の利用者の統計ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            弱みに触れる場合は、「早い段階でほかの人に相談する」「作業の進み具合を日々整理する」のように、対処の方法まで書いた記入例が参考になります。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書く順番</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイジョブ・カードは、在職者向けに次の4段階を案内しています。キャリア・プランシートは最後に書きます。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>職務経歴シート（様式2）に、これまでの仕事を順番に書きます。</li>
            <li>職業能力証明シート（様式3-1・3-2）に、免許・資格と学習歴・訓練歴を書きます。</li>
            <li>キャリア・プラン作成補助シートで、価値観や強み・弱みを整理します。この段階は省略できます。</li>
            <li>キャリア・プランシート（様式1-1）にまとめます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            経験の洗い出しで手が止まる場合は、<Link href="/knowledge/self-analysis/" className="[{'rk': 74, 'nm': '画工，塗装・看板制作従事者', 'y': 497.7, 'age': 41.6, 'ten': 11.2, 'h': 165.0, 'ot': 14.0, 'w': 55570, 'small': 439.3, 'big': 691.4}, {'rk': 75, 'nm': '美術家，写真家，映像撮影者', 'y': 492.2, 'age': 39.8, 'ten': 12.4, 'h': 159.0, 'ot': 13.0, 'w': 16950, 'small': 415.9, 'big': 749.4}, {'rk': 76, 'nm': '建設・さく井機械運転従事者', 'y': 487.9, 'age': 49.5, 'ten': 13.0, 'h': 165.0, 'ot': 11.0, 'w': 36810, 'small': 478.4, 'big': 507.9}, {'rk': 77, 'nm': '大工', 'y': 485.5, 'age': 50.2, 'ten': 11.0, 'h': 174.0, 'ot': 12.0, 'w': 19310, 'small': 453.6, 'big': 394.2}, {'rk': 78, 'nm': '金属工作機械作業従事者', 'y': 483.9, 'age': 42.8, 'ten': 14.6, 'h': 166.0, 'ot': 18.0, 'w': 290010, 'small': 441.7, 'big': 644.0}, {'rk': 79, 'nm': '臨床検査技師', 'y': 482.0, 'age': 40.2, 'ten': 11.2, 'h': 158.0, 'ot': 8.0, 'w': 90710, 'small': 451.6, 'big': 520.9}, {'rk': 80, 'nm': '製図その他生産関連・生産類似作業従事者', 'y': 470.9, 'age': 41.5, 'ten': 11.1, 'h': 165.0, 'ot': 12.0, 'w': 99740, 'small': 444.1, 'big': 458.1}, {'rk': 81, 'nm': '他に分類されない輸送従事者', 'y': 470.1, 'age': 47.1, 'ten': 14.0, 'h': 164.0, 'ot': 18.0, 'w': 66680, 'small': 451.3, 'big': 498.7}, {'rk': 82, 'nm': '窯業・土石製品製造従事者', 'y': 467.6, 'age': 43.8, 'ten': 14.3, 'h': 163.0, 'ot': 13.0, 'w': 104910, 'small': 424.7, 'big': 574.3}, {'rk': 83, 'nm': 'その他の建設従事者', 'y': 466.9, 'age': 41.6, 'ten': 9.2, 'h': 168.0, 'ot': 12.0, 'w': 137860, 'small': 459.3, 'big': 465.0}, {'rk': 84, 'nm': 'その他の製品製造・加工処理従事者（金属製品）', 'y': 465.3, 'age': 45.3, 'ten': 14.2, 'h': 164.0, 'ot': 14.0, 'w': 256190, 'small': 409.3, 'big': 643.5}, {'rk': 85, 'nm': '製品検査従事者（金属製品）', 'y': 460.5, 'age': 44.0, 'ten': 13.5, 'h': 165.0, 'ot': 14.0, 'w': 104640, 'small': 382.4, 'big': 606.4}, {'rk': 86, 'nm': '歯科技工士', 'y': 458.6, 'age': 41.6, 'ten': 11.5, 'h': 172.0, 'ot': 10.0, 'w': 7520, 'small': 436.1, 'big': 515.7}, {'rk': 87, 'nm': 'ゴム・プラスチック製品製造従事者', 'y': 458.2, 'age': 43.0, 'ten': 13.5, 'h': 163.0, 'ot': 17.0, 'w': 255120, 'small': 397.3, 'big': 565.2}, {'rk': 88, 'nm': '金属プレス従事者', 'y': 458.1, 'age': 42.7, 'ten': 13.6, 'h': 167.0, 'ot': 15.0, 'w': 98480, 'small': 400.0, 'big': 684.7}, {'rk': 89, 'nm': '印刷・製本従事者', 'y': 457.9, 'age': 44.6, 'ten': 16.0, 'h': 167.0, 'ot': 15.0, 'w': 126350, 'small': 428.9, 'big': 582.2}, {'rk': 90, 'nm': 'その他の機械組立従事者', 'y': 457.5, 'age': 43.3, 'ten': 12.6, 'h': 160.0, 'ot': 14.0, 'w': 63980, 'small': 376.8, 'big': 571.6}, {'rk': 91, 'nm': '金属溶接・溶断従事者', 'y': 454.7, 'age': 41.8, 'ten': 13.3, 'h': 167.0, 'ot': 19.0, 'w': 94250, 'small': 425.0, 'big': 626.0}, {'rk': 92, 'nm': '板金従事者', 'y': 454.2, 'age': 43.0, 'ten': 13.6, 'h': 168.0, 'ot': 13.0, 'w': 46320, 'small': 433.7, 'big': 563.1}, {'rk': 93, 'nm': 'その他の保健医療従事者', 'y': 454.1, 'age': 37.6, 'ten': 8.4, 'h': 159.0, 'ot': 8.0, 'w': 76920, 'small': 404.6, 'big': 494.4}, {'rk': 94, 'nm': 'バス運転者', 'y': 453.1, 'age': 56.0, 'ten': 12.3, 'h': 168.0, 'ot': 30.0, 'w': 96280, 'small': 399.6, 'big': 514.1}, {'rk': 95, 'nm': 'その他の定置・建設機械運転従事者', 'y': 452.3, 'age': 47.3, 'ten': 11.6, 'h': 163.0, 'ot': 15.0, 'w': 117890, 'small': 423.7, 'big': 507.9}, {'rk': 96, 'nm': 'タクシー運転者', 'y': 450.8, 'age': 56.8, 'ten': 8.3, 'h': 169.0, 'ot': 23.0, 'w': 170210, 'small': 372.9, 'big': 505.9}, {'rk': 97, 'nm': '営業用貨物自動車運転者（大型車を除く）', 'y': 448.6, 'age': 50.3, 'ten': 11.6, 'h': 173.0, 'ot': 26.0, 'w': 451640, 'small': 410.0, 'big': 535.3}, {'rk': 98, 'nm': '金属彫刻・表面処理従事者', 'y': 448.5, 'age': 43.1, 'ten': 12.6, 'h': 168.0, 'ot': 14.0, 'w': 51000, 'small': 408.2, 'big': 580.8}, {'rk': 99, 'nm': '電気機械器具組立従事者', 'y': 446.1, 'age': 44.1, 'ten': 14.0, 'h': 160.0, 'ot': 12.0, 'w': 344630, 'small': 381.9, 'big': 549.1}, {'rk': 100, 'nm': '理学療法士，作業療法士，言語聴覚士，視能訓練士', 'y': 443.6, 'age': 36.2, 'ten': 8.4, 'h': 157.0, 'ot': 5.0, 'w': 279650, 'small': 442.3, 'big': 461.0}, {'rk': 101, 'nm': '幼稚園教員，保育教諭', 'y': 442.6, 'age': 39.1, 'ten': 10.1, 'h': 166.0, 'ot': 3.0, 'w': 185370, 'small': 445.2, 'big': 511.1}, {'rk': 102, 'nm': '個人教師', 'y': 442.0, 'age': 38.3, 'ten': 10.2, 'h': 165.0, 'ot': 7.0, 'w': 33500, 'small': 396.5, 'big': 474.7}, {'rk': 103, 'nm': 'その他の社会福祉専門職業従事者', 'y': 441.7, 'age': 46.0, 'ten': 10.4, 'h': 161.0, 'ot': 5.0, 'w': 229150, 'small': 426.9, 'big': 482.6}, {'rk': 104, 'nm': '介護支援専門員（ケアマネージャー）', 'y': 441.3, 'age': 53.1, 'ten': 12.4, 'h': 161.0, 'ot': 4.0, 'w': 94150, 'small': 421.4, 'big': 471.2}, {'rk': 105, 'nm': 'ダム・トンネル掘削従事者，採掘従事者', 'y': 439.3, 'age': 52.5, 'ten': 13.3, 'h': 168.0, 'ot': 10.0, 'w': 6320, 'small': 424.0, 'big': 681.0}, {'rk': 106, 'nm': '土木従事者，鉄道線路工事従事者', 'y': 435.2, 'age': 46.7, 'ten': 10.4, 'h': 164.0, 'ot': 8.0, 'w': 184910, 'small': 423.0, 'big': 648.3}, {'rk': 107, 'nm': '木・紙製品製造従事者', 'y': 434.2, 'age': 44.9, 'ten': 13.4, 'h': 166.0, 'ot': 15.0, 'w': 161960, 'small': 387.6, 'big': 536.1}, {'rk': 108, 'nm': 'その他の自動車運転従事者', 'y': 431.4, 'age': 53.6, 'ten': 8.7, 'h': 166.0, 'ot': 20.0, 'w': 13380, 'small': 445.6, 'big': 442.7}, {'rk': 109, 'nm': '自家用貨物自動車運転者', 'y': 430.2, 'age': 52.5, 'ten': 13.0, 'h': 168.0, 'ot': 17.0, 'w': 60850, 'small': 433.4, 'big': 468.5}, {'rk': 110, 'nm': '事務用機器操作員', 'y': 428.8, 'age': 43.4, 'ten': 11.7, 'h': 160.0, 'ot': 8.0, 'w': 55160, 'small': 372.8, 'big': 411.3}, {'rk': 111, 'nm': '保育士', 'y': 427.6, 'age': 40.3, 'ten': 9.1, 'h': 163.0, 'ot': 3.0, 'w': 291510, 'small': 428.5, 'big': 442.4}, {'rk': 112, 'nm': '准看護師', 'y': 427.5, 'age': 51.8, 'ten': 13.6, 'h': 159.0, 'ot': 4.0, 'w': 122920, 'small': 413.7, 'big': 457.4}, {'rk': 113, 'nm': '製品検査従事者（金属製品を除く）', 'y': 421.2, 'age': 43.2, 'ten': 12.3, 'h': 162.0, 'ot': 11.0, 'w': 101920, 'small': 351.6, 'big': 520.0}, {'rk': 114, 'nm': '建設躯体工事従事者', 'y': 414.5, 'age': 41.9, 'ten': 9.6, 'h': 166.0, 'ot': 8.0, 'w': 94790, 'small': 412.0, 'big': 374.7}, {'rk': 115, 'nm': 'その他の製品製造・加工処理従事者（金属製品を除く）', 'y': 410.6, 'age': 44.0, 'ten': 12.0, 'h': 160.0, 'ot': 10.0, 'w': 163910, 'small': 362.4, 'big': 454.3}, {'rk': 116, 'nm': '電話応接事務員', 'y': 407.0, 'age': 43.6, 'ten': 8.8, 'h': 154.0, 'ot': 10.0, 'w': 206690, 'small': 361.6, 'big': 388.6}, {'rk': 117, 'nm': 'その他の運搬従事者', 'y': 406.5, 'age': 46.3, 'ten': 11.5, 'h': 163.0, 'ot': 16.0, 'w': 605160, 'small': 370.8, 'big': 444.7}, {'rk': 118, 'nm': '栄養士', 'y': 404.0, 'age': 38.9, 'ten': 9.4, 'h': 162.0, 'ot': 6.0, 'w': 105330, 'small': 389.5, 'big': 435.0}, {'rk': 119, 'nm': 'その他のサービス職業従事者', 'y': 402.7, 'age': 43.4, 'ten': 9.6, 'h': 163.0, 'ot': 11.0, 'w': 221720, 'small': 398.7, 'big': 397.5}]">エンジニアの自己分析</Link>のワークシートを先にお使いください。5年後・10年後の方向を決める考え方は<Link href="/knowledge/career-plan/" className="[{'rk': 74, 'nm': '画工，塗装・看板制作従事者', 'y': 497.7, 'age': 41.6, 'ten': 11.2, 'h': 165.0, 'ot': 14.0, 'w': 55570, 'small': 439.3, 'big': 691.4}, {'rk': 75, 'nm': '美術家，写真家，映像撮影者', 'y': 492.2, 'age': 39.8, 'ten': 12.4, 'h': 159.0, 'ot': 13.0, 'w': 16950, 'small': 415.9, 'big': 749.4}, {'rk': 76, 'nm': '建設・さく井機械運転従事者', 'y': 487.9, 'age': 49.5, 'ten': 13.0, 'h': 165.0, 'ot': 11.0, 'w': 36810, 'small': 478.4, 'big': 507.9}, {'rk': 77, 'nm': '大工', 'y': 485.5, 'age': 50.2, 'ten': 11.0, 'h': 174.0, 'ot': 12.0, 'w': 19310, 'small': 453.6, 'big': 394.2}, {'rk': 78, 'nm': '金属工作機械作業従事者', 'y': 483.9, 'age': 42.8, 'ten': 14.6, 'h': 166.0, 'ot': 18.0, 'w': 290010, 'small': 441.7, 'big': 644.0}, {'rk': 79, 'nm': '臨床検査技師', 'y': 482.0, 'age': 40.2, 'ten': 11.2, 'h': 158.0, 'ot': 8.0, 'w': 90710, 'small': 451.6, 'big': 520.9}, {'rk': 80, 'nm': '製図その他生産関連・生産類似作業従事者', 'y': 470.9, 'age': 41.5, 'ten': 11.1, 'h': 165.0, 'ot': 12.0, 'w': 99740, 'small': 444.1, 'big': 458.1}, {'rk': 81, 'nm': '他に分類されない輸送従事者', 'y': 470.1, 'age': 47.1, 'ten': 14.0, 'h': 164.0, 'ot': 18.0, 'w': 66680, 'small': 451.3, 'big': 498.7}, {'rk': 82, 'nm': '窯業・土石製品製造従事者', 'y': 467.6, 'age': 43.8, 'ten': 14.3, 'h': 163.0, 'ot': 13.0, 'w': 104910, 'small': 424.7, 'big': 574.3}, {'rk': 83, 'nm': 'その他の建設従事者', 'y': 466.9, 'age': 41.6, 'ten': 9.2, 'h': 168.0, 'ot': 12.0, 'w': 137860, 'small': 459.3, 'big': 465.0}, {'rk': 84, 'nm': 'その他の製品製造・加工処理従事者（金属製品）', 'y': 465.3, 'age': 45.3, 'ten': 14.2, 'h': 164.0, 'ot': 14.0, 'w': 256190, 'small': 409.3, 'big': 643.5}, {'rk': 85, 'nm': '製品検査従事者（金属製品）', 'y': 460.5, 'age': 44.0, 'ten': 13.5, 'h': 165.0, 'ot': 14.0, 'w': 104640, 'small': 382.4, 'big': 606.4}, {'rk': 86, 'nm': '歯科技工士', 'y': 458.6, 'age': 41.6, 'ten': 11.5, 'h': 172.0, 'ot': 10.0, 'w': 7520, 'small': 436.1, 'big': 515.7}, {'rk': 87, 'nm': 'ゴム・プラスチック製品製造従事者', 'y': 458.2, 'age': 43.0, 'ten': 13.5, 'h': 163.0, 'ot': 17.0, 'w': 255120, 'small': 397.3, 'big': 565.2}, {'rk': 88, 'nm': '金属プレス従事者', 'y': 458.1, 'age': 42.7, 'ten': 13.6, 'h': 167.0, 'ot': 15.0, 'w': 98480, 'small': 400.0, 'big': 684.7}, {'rk': 89, 'nm': '印刷・製本従事者', 'y': 457.9, 'age': 44.6, 'ten': 16.0, 'h': 167.0, 'ot': 15.0, 'w': 126350, 'small': 428.9, 'big': 582.2}, {'rk': 90, 'nm': 'その他の機械組立従事者', 'y': 457.5, 'age': 43.3, 'ten': 12.6, 'h': 160.0, 'ot': 14.0, 'w': 63980, 'small': 376.8, 'big': 571.6}, {'rk': 91, 'nm': '金属溶接・溶断従事者', 'y': 454.7, 'age': 41.8, 'ten': 13.3, 'h': 167.0, 'ot': 19.0, 'w': 94250, 'small': 425.0, 'big': 626.0}, {'rk': 92, 'nm': '板金従事者', 'y': 454.2, 'age': 43.0, 'ten': 13.6, 'h': 168.0, 'ot': 13.0, 'w': 46320, 'small': 433.7, 'big': 563.1}, {'rk': 93, 'nm': 'その他の保健医療従事者', 'y': 454.1, 'age': 37.6, 'ten': 8.4, 'h': 159.0, 'ot': 8.0, 'w': 76920, 'small': 404.6, 'big': 494.4}, {'rk': 94, 'nm': 'バス運転者', 'y': 453.1, 'age': 56.0, 'ten': 12.3, 'h': 168.0, 'ot': 30.0, 'w': 96280, 'small': 399.6, 'big': 514.1}, {'rk': 95, 'nm': 'その他の定置・建設機械運転従事者', 'y': 452.3, 'age': 47.3, 'ten': 11.6, 'h': 163.0, 'ot': 15.0, 'w': 117890, 'small': 423.7, 'big': 507.9}, {'rk': 96, 'nm': 'タクシー運転者', 'y': 450.8, 'age': 56.8, 'ten': 8.3, 'h': 169.0, 'ot': 23.0, 'w': 170210, 'small': 372.9, 'big': 505.9}, {'rk': 97, 'nm': '営業用貨物自動車運転者（大型車を除く）', 'y': 448.6, 'age': 50.3, 'ten': 11.6, 'h': 173.0, 'ot': 26.0, 'w': 451640, 'small': 410.0, 'big': 535.3}, {'rk': 98, 'nm': '金属彫刻・表面処理従事者', 'y': 448.5, 'age': 43.1, 'ten': 12.6, 'h': 168.0, 'ot': 14.0, 'w': 51000, 'small': 408.2, 'big': 580.8}, {'rk': 99, 'nm': '電気機械器具組立従事者', 'y': 446.1, 'age': 44.1, 'ten': 14.0, 'h': 160.0, 'ot': 12.0, 'w': 344630, 'small': 381.9, 'big': 549.1}, {'rk': 100, 'nm': '理学療法士，作業療法士，言語聴覚士，視能訓練士', 'y': 443.6, 'age': 36.2, 'ten': 8.4, 'h': 157.0, 'ot': 5.0, 'w': 279650, 'small': 442.3, 'big': 461.0}, {'rk': 101, 'nm': '幼稚園教員，保育教諭', 'y': 442.6, 'age': 39.1, 'ten': 10.1, 'h': 166.0, 'ot': 3.0, 'w': 185370, 'small': 445.2, 'big': 511.1}, {'rk': 102, 'nm': '個人教師', 'y': 442.0, 'age': 38.3, 'ten': 10.2, 'h': 165.0, 'ot': 7.0, 'w': 33500, 'small': 396.5, 'big': 474.7}, {'rk': 103, 'nm': 'その他の社会福祉専門職業従事者', 'y': 441.7, 'age': 46.0, 'ten': 10.4, 'h': 161.0, 'ot': 5.0, 'w': 229150, 'small': 426.9, 'big': 482.6}, {'rk': 104, 'nm': '介護支援専門員（ケアマネージャー）', 'y': 441.3, 'age': 53.1, 'ten': 12.4, 'h': 161.0, 'ot': 4.0, 'w': 94150, 'small': 421.4, 'big': 471.2}, {'rk': 105, 'nm': 'ダム・トンネル掘削従事者，採掘従事者', 'y': 439.3, 'age': 52.5, 'ten': 13.3, 'h': 168.0, 'ot': 10.0, 'w': 6320, 'small': 424.0, 'big': 681.0}, {'rk': 106, 'nm': '土木従事者，鉄道線路工事従事者', 'y': 435.2, 'age': 46.7, 'ten': 10.4, 'h': 164.0, 'ot': 8.0, 'w': 184910, 'small': 423.0, 'big': 648.3}, {'rk': 107, 'nm': '木・紙製品製造従事者', 'y': 434.2, 'age': 44.9, 'ten': 13.4, 'h': 166.0, 'ot': 15.0, 'w': 161960, 'small': 387.6, 'big': 536.1}, {'rk': 108, 'nm': 'その他の自動車運転従事者', 'y': 431.4, 'age': 53.6, 'ten': 8.7, 'h': 166.0, 'ot': 20.0, 'w': 13380, 'small': 445.6, 'big': 442.7}, {'rk': 109, 'nm': '自家用貨物自動車運転者', 'y': 430.2, 'age': 52.5, 'ten': 13.0, 'h': 168.0, 'ot': 17.0, 'w': 60850, 'small': 433.4, 'big': 468.5}, {'rk': 110, 'nm': '事務用機器操作員', 'y': 428.8, 'age': 43.4, 'ten': 11.7, 'h': 160.0, 'ot': 8.0, 'w': 55160, 'small': 372.8, 'big': 411.3}, {'rk': 111, 'nm': '保育士', 'y': 427.6, 'age': 40.3, 'ten': 9.1, 'h': 163.0, 'ot': 3.0, 'w': 291510, 'small': 428.5, 'big': 442.4}, {'rk': 112, 'nm': '准看護師', 'y': 427.5, 'age': 51.8, 'ten': 13.6, 'h': 159.0, 'ot': 4.0, 'w': 122920, 'small': 413.7, 'big': 457.4}, {'rk': 113, 'nm': '製品検査従事者（金属製品を除く）', 'y': 421.2, 'age': 43.2, 'ten': 12.3, 'h': 162.0, 'ot': 11.0, 'w': 101920, 'small': 351.6, 'big': 520.0}, {'rk': 114, 'nm': '建設躯体工事従事者', 'y': 414.5, 'age': 41.9, 'ten': 9.6, 'h': 166.0, 'ot': 8.0, 'w': 94790, 'small': 412.0, 'big': 374.7}, {'rk': 115, 'nm': 'その他の製品製造・加工処理従事者（金属製品を除く）', 'y': 410.6, 'age': 44.0, 'ten': 12.0, 'h': 160.0, 'ot': 10.0, 'w': 163910, 'small': 362.4, 'big': 454.3}, {'rk': 116, 'nm': '電話応接事務員', 'y': 407.0, 'age': 43.6, 'ten': 8.8, 'h': 154.0, 'ot': 10.0, 'w': 206690, 'small': 361.6, 'big': 388.6}, {'rk': 117, 'nm': 'その他の運搬従事者', 'y': 406.5, 'age': 46.3, 'ten': 11.5, 'h': 163.0, 'ot': 16.0, 'w': 605160, 'small': 370.8, 'big': 444.7}, {'rk': 118, 'nm': '栄養士', 'y': 404.0, 'age': 38.9, 'ten': 9.4, 'h': 162.0, 'ot': 6.0, 'w': 105330, 'small': 389.5, 'big': 435.0}, {'rk': 119, 'nm': 'その他のサービス職業従事者', 'y': 402.7, 'age': 43.4, 'ten': 9.6, 'h': 163.0, 'ot': 11.0, 'w': 221720, 'small': 398.7, 'big': 397.5}]">キャリアプランの設計</Link>で説明しています。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの記入例（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務システムの開発経験がある30代後半の会社員を想定して、当サイトが作成した文例です。自分の経験と数字に置き換えてお使いください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">価値観、興味、関心事項等</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            利用者の作業が楽になる仕組みを作ることに、やりがいを感じる。仕様を決める段階から利用部門と話し合い、使われるシステムを作りたい。子どもが小さいため、急な休みに対応できる体制で働くことも大切にしている。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">強み等</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            要件の聞き取りから設計、テストまでを担当してきた。利用部門の言葉を図に直して確認する進め方により、手戻りを減らしてきた。クラウドの構築は経験が少ないため、社内の勉強会に参加し、検証用の環境で手を動かして補っている。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">将来取り組みたい仕事や働き方等</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            3年後には、5人程度のチームで設計の責任者を務めたい。自社の業務システムを長く育てる立場で、改善の提案から運用まで関わりたい。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">これから取り組むこと等</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            半年以内にクラウドの設計の基礎を学び、担当システムの一部で移行案を作る。1年以内に応用情報技術者試験を受験する。後輩の設計レビューを月2回引き受け、指導の経験を積む。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">その他</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            開発の専門性を高める道と、管理職を目指す道のどちらが自分に合うかを相談したい。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            期限と回数を入れると、後から達成できたかを確認できます。
          </p>
        </section>

        <section id="mistake" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書き直したい表現</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">そのままでは伝わりにくい表現</th><th className="border border-slate-200 px-3 py-2 text-left">直し方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">スキルアップしたい</td><td className="border border-slate-200 px-3 py-2">身につける技術と、使う場面を書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コミュニケーション能力がある</td><td className="border border-slate-200 px-3 py-2">誰と、何を、どのように調整したかを書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">苦手なことはない</td><td className="border border-slate-200 px-3 py-2">苦手なことと、補うために続けていることを書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">資格を取りたい</td><td className="border border-slate-200 px-3 py-2">資格名、受験の時期、仕事での使い道を書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の方針に従いたい</td><td className="border border-slate-200 px-3 py-2">会社の方針の中で、自分が担いたい役割を書く</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社に提出する場合は、退職や転職の予定など、社内で共有されて困る内容を書かないことも大切です。誰が読み、評価に使われるかを事前に確認してください。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職活動での使い方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            キャリアプランシートの内容は、応募書類と面接の材料になります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">欄</th><th className="border border-slate-200 px-3 py-2 text-left">使える場面</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">価値観、興味、関心事項等</td><td className="border border-slate-200 px-3 py-2">転職先を選ぶ条件の整理</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">強み等</td><td className="border border-slate-200 px-3 py-2">自己PR、短所を聞かれたときの回答</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">将来取り組みたい仕事や働き方等</td><td className="border border-slate-200 px-3 py-2">志望動機、将来のビジョンの回答</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">これから取り組むこと等</td><td className="border border-slate-200 px-3 py-2">入社後の学習計画の回答</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            在職中の人は、キャリア形成・リスキリング相談コーナーで、ジョブ・カードを使ったキャリアコンサルティングを無料で受けられます（原則1回）。志望動機への生かし方は<Link href="/knowledge/motivation-letter/" className="[{'rk': 74, 'nm': '画工，塗装・看板制作従事者', 'y': 497.7, 'age': 41.6, 'ten': 11.2, 'h': 165.0, 'ot': 14.0, 'w': 55570, 'small': 439.3, 'big': 691.4}, {'rk': 75, 'nm': '美術家，写真家，映像撮影者', 'y': 492.2, 'age': 39.8, 'ten': 12.4, 'h': 159.0, 'ot': 13.0, 'w': 16950, 'small': 415.9, 'big': 749.4}, {'rk': 76, 'nm': '建設・さく井機械運転従事者', 'y': 487.9, 'age': 49.5, 'ten': 13.0, 'h': 165.0, 'ot': 11.0, 'w': 36810, 'small': 478.4, 'big': 507.9}, {'rk': 77, 'nm': '大工', 'y': 485.5, 'age': 50.2, 'ten': 11.0, 'h': 174.0, 'ot': 12.0, 'w': 19310, 'small': 453.6, 'big': 394.2}, {'rk': 78, 'nm': '金属工作機械作業従事者', 'y': 483.9, 'age': 42.8, 'ten': 14.6, 'h': 166.0, 'ot': 18.0, 'w': 290010, 'small': 441.7, 'big': 644.0}, {'rk': 79, 'nm': '臨床検査技師', 'y': 482.0, 'age': 40.2, 'ten': 11.2, 'h': 158.0, 'ot': 8.0, 'w': 90710, 'small': 451.6, 'big': 520.9}, {'rk': 80, 'nm': '製図その他生産関連・生産類似作業従事者', 'y': 470.9, 'age': 41.5, 'ten': 11.1, 'h': 165.0, 'ot': 12.0, 'w': 99740, 'small': 444.1, 'big': 458.1}, {'rk': 81, 'nm': '他に分類されない輸送従事者', 'y': 470.1, 'age': 47.1, 'ten': 14.0, 'h': 164.0, 'ot': 18.0, 'w': 66680, 'small': 451.3, 'big': 498.7}, {'rk': 82, 'nm': '窯業・土石製品製造従事者', 'y': 467.6, 'age': 43.8, 'ten': 14.3, 'h': 163.0, 'ot': 13.0, 'w': 104910, 'small': 424.7, 'big': 574.3}, {'rk': 83, 'nm': 'その他の建設従事者', 'y': 466.9, 'age': 41.6, 'ten': 9.2, 'h': 168.0, 'ot': 12.0, 'w': 137860, 'small': 459.3, 'big': 465.0}, {'rk': 84, 'nm': 'その他の製品製造・加工処理従事者（金属製品）', 'y': 465.3, 'age': 45.3, 'ten': 14.2, 'h': 164.0, 'ot': 14.0, 'w': 256190, 'small': 409.3, 'big': 643.5}, {'rk': 85, 'nm': '製品検査従事者（金属製品）', 'y': 460.5, 'age': 44.0, 'ten': 13.5, 'h': 165.0, 'ot': 14.0, 'w': 104640, 'small': 382.4, 'big': 606.4}, {'rk': 86, 'nm': '歯科技工士', 'y': 458.6, 'age': 41.6, 'ten': 11.5, 'h': 172.0, 'ot': 10.0, 'w': 7520, 'small': 436.1, 'big': 515.7}, {'rk': 87, 'nm': 'ゴム・プラスチック製品製造従事者', 'y': 458.2, 'age': 43.0, 'ten': 13.5, 'h': 163.0, 'ot': 17.0, 'w': 255120, 'small': 397.3, 'big': 565.2}, {'rk': 88, 'nm': '金属プレス従事者', 'y': 458.1, 'age': 42.7, 'ten': 13.6, 'h': 167.0, 'ot': 15.0, 'w': 98480, 'small': 400.0, 'big': 684.7}, {'rk': 89, 'nm': '印刷・製本従事者', 'y': 457.9, 'age': 44.6, 'ten': 16.0, 'h': 167.0, 'ot': 15.0, 'w': 126350, 'small': 428.9, 'big': 582.2}, {'rk': 90, 'nm': 'その他の機械組立従事者', 'y': 457.5, 'age': 43.3, 'ten': 12.6, 'h': 160.0, 'ot': 14.0, 'w': 63980, 'small': 376.8, 'big': 571.6}, {'rk': 91, 'nm': '金属溶接・溶断従事者', 'y': 454.7, 'age': 41.8, 'ten': 13.3, 'h': 167.0, 'ot': 19.0, 'w': 94250, 'small': 425.0, 'big': 626.0}, {'rk': 92, 'nm': '板金従事者', 'y': 454.2, 'age': 43.0, 'ten': 13.6, 'h': 168.0, 'ot': 13.0, 'w': 46320, 'small': 433.7, 'big': 563.1}, {'rk': 93, 'nm': 'その他の保健医療従事者', 'y': 454.1, 'age': 37.6, 'ten': 8.4, 'h': 159.0, 'ot': 8.0, 'w': 76920, 'small': 404.6, 'big': 494.4}, {'rk': 94, 'nm': 'バス運転者', 'y': 453.1, 'age': 56.0, 'ten': 12.3, 'h': 168.0, 'ot': 30.0, 'w': 96280, 'small': 399.6, 'big': 514.1}, {'rk': 95, 'nm': 'その他の定置・建設機械運転従事者', 'y': 452.3, 'age': 47.3, 'ten': 11.6, 'h': 163.0, 'ot': 15.0, 'w': 117890, 'small': 423.7, 'big': 507.9}, {'rk': 96, 'nm': 'タクシー運転者', 'y': 450.8, 'age': 56.8, 'ten': 8.3, 'h': 169.0, 'ot': 23.0, 'w': 170210, 'small': 372.9, 'big': 505.9}, {'rk': 97, 'nm': '営業用貨物自動車運転者（大型車を除く）', 'y': 448.6, 'age': 50.3, 'ten': 11.6, 'h': 173.0, 'ot': 26.0, 'w': 451640, 'small': 410.0, 'big': 535.3}, {'rk': 98, 'nm': '金属彫刻・表面処理従事者', 'y': 448.5, 'age': 43.1, 'ten': 12.6, 'h': 168.0, 'ot': 14.0, 'w': 51000, 'small': 408.2, 'big': 580.8}, {'rk': 99, 'nm': '電気機械器具組立従事者', 'y': 446.1, 'age': 44.1, 'ten': 14.0, 'h': 160.0, 'ot': 12.0, 'w': 344630, 'small': 381.9, 'big': 549.1}, {'rk': 100, 'nm': '理学療法士，作業療法士，言語聴覚士，視能訓練士', 'y': 443.6, 'age': 36.2, 'ten': 8.4, 'h': 157.0, 'ot': 5.0, 'w': 279650, 'small': 442.3, 'big': 461.0}, {'rk': 101, 'nm': '幼稚園教員，保育教諭', 'y': 442.6, 'age': 39.1, 'ten': 10.1, 'h': 166.0, 'ot': 3.0, 'w': 185370, 'small': 445.2, 'big': 511.1}, {'rk': 102, 'nm': '個人教師', 'y': 442.0, 'age': 38.3, 'ten': 10.2, 'h': 165.0, 'ot': 7.0, 'w': 33500, 'small': 396.5, 'big': 474.7}, {'rk': 103, 'nm': 'その他の社会福祉専門職業従事者', 'y': 441.7, 'age': 46.0, 'ten': 10.4, 'h': 161.0, 'ot': 5.0, 'w': 229150, 'small': 426.9, 'big': 482.6}, {'rk': 104, 'nm': '介護支援専門員（ケアマネージャー）', 'y': 441.3, 'age': 53.1, 'ten': 12.4, 'h': 161.0, 'ot': 4.0, 'w': 94150, 'small': 421.4, 'big': 471.2}, {'rk': 105, 'nm': 'ダム・トンネル掘削従事者，採掘従事者', 'y': 439.3, 'age': 52.5, 'ten': 13.3, 'h': 168.0, 'ot': 10.0, 'w': 6320, 'small': 424.0, 'big': 681.0}, {'rk': 106, 'nm': '土木従事者，鉄道線路工事従事者', 'y': 435.2, 'age': 46.7, 'ten': 10.4, 'h': 164.0, 'ot': 8.0, 'w': 184910, 'small': 423.0, 'big': 648.3}, {'rk': 107, 'nm': '木・紙製品製造従事者', 'y': 434.2, 'age': 44.9, 'ten': 13.4, 'h': 166.0, 'ot': 15.0, 'w': 161960, 'small': 387.6, 'big': 536.1}, {'rk': 108, 'nm': 'その他の自動車運転従事者', 'y': 431.4, 'age': 53.6, 'ten': 8.7, 'h': 166.0, 'ot': 20.0, 'w': 13380, 'small': 445.6, 'big': 442.7}, {'rk': 109, 'nm': '自家用貨物自動車運転者', 'y': 430.2, 'age': 52.5, 'ten': 13.0, 'h': 168.0, 'ot': 17.0, 'w': 60850, 'small': 433.4, 'big': 468.5}, {'rk': 110, 'nm': '事務用機器操作員', 'y': 428.8, 'age': 43.4, 'ten': 11.7, 'h': 160.0, 'ot': 8.0, 'w': 55160, 'small': 372.8, 'big': 411.3}, {'rk': 111, 'nm': '保育士', 'y': 427.6, 'age': 40.3, 'ten': 9.1, 'h': 163.0, 'ot': 3.0, 'w': 291510, 'small': 428.5, 'big': 442.4}, {'rk': 112, 'nm': '准看護師', 'y': 427.5, 'age': 51.8, 'ten': 13.6, 'h': 159.0, 'ot': 4.0, 'w': 122920, 'small': 413.7, 'big': 457.4}, {'rk': 113, 'nm': '製品検査従事者（金属製品を除く）', 'y': 421.2, 'age': 43.2, 'ten': 12.3, 'h': 162.0, 'ot': 11.0, 'w': 101920, 'small': 351.6, 'big': 520.0}, {'rk': 114, 'nm': '建設躯体工事従事者', 'y': 414.5, 'age': 41.9, 'ten': 9.6, 'h': 166.0, 'ot': 8.0, 'w': 94790, 'small': 412.0, 'big': 374.7}, {'rk': 115, 'nm': 'その他の製品製造・加工処理従事者（金属製品を除く）', 'y': 410.6, 'age': 44.0, 'ten': 12.0, 'h': 160.0, 'ot': 10.0, 'w': 163910, 'small': 362.4, 'big': 454.3}, {'rk': 116, 'nm': '電話応接事務員', 'y': 407.0, 'age': 43.6, 'ten': 8.8, 'h': 154.0, 'ot': 10.0, 'w': 206690, 'small': 361.6, 'big': 388.6}, {'rk': 117, 'nm': 'その他の運搬従事者', 'y': 406.5, 'age': 46.3, 'ten': 11.5, 'h': 163.0, 'ot': 16.0, 'w': 605160, 'small': 370.8, 'big': 444.7}, {'rk': 118, 'nm': '栄養士', 'y': 404.0, 'age': 38.9, 'ten': 9.4, 'h': 162.0, 'ot': 6.0, 'w': 105330, 'small': 389.5, 'big': 435.0}, {'rk': 119, 'nm': 'その他のサービス職業従事者', 'y': 402.7, 'age': 43.4, 'ten': 9.6, 'h': 163.0, 'ot': 11.0, 'w': 221720, 'small': 398.7, 'big': 397.5}]">志望動機の作り方</Link>をご覧ください。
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
            <li>マイジョブ・カード「ジョブ・カード様式のダウンロード」：<a href="https://www.job-card.mhlw.go.jp/guidance/download_blank" target="_blank" rel="noopener noreferrer" className="[{'rk': 74, 'nm': '画工，塗装・看板制作従事者', 'y': 497.7, 'age': 41.6, 'ten': 11.2, 'h': 165.0, 'ot': 14.0, 'w': 55570, 'small': 439.3, 'big': 691.4}, {'rk': 75, 'nm': '美術家，写真家，映像撮影者', 'y': 492.2, 'age': 39.8, 'ten': 12.4, 'h': 159.0, 'ot': 13.0, 'w': 16950, 'small': 415.9, 'big': 749.4}, {'rk': 76, 'nm': '建設・さく井機械運転従事者', 'y': 487.9, 'age': 49.5, 'ten': 13.0, 'h': 165.0, 'ot': 11.0, 'w': 36810, 'small': 478.4, 'big': 507.9}, {'rk': 77, 'nm': '大工', 'y': 485.5, 'age': 50.2, 'ten': 11.0, 'h': 174.0, 'ot': 12.0, 'w': 19310, 'small': 453.6, 'big': 394.2}, {'rk': 78, 'nm': '金属工作機械作業従事者', 'y': 483.9, 'age': 42.8, 'ten': 14.6, 'h': 166.0, 'ot': 18.0, 'w': 290010, 'small': 441.7, 'big': 644.0}, {'rk': 79, 'nm': '臨床検査技師', 'y': 482.0, 'age': 40.2, 'ten': 11.2, 'h': 158.0, 'ot': 8.0, 'w': 90710, 'small': 451.6, 'big': 520.9}, {'rk': 80, 'nm': '製図その他生産関連・生産類似作業従事者', 'y': 470.9, 'age': 41.5, 'ten': 11.1, 'h': 165.0, 'ot': 12.0, 'w': 99740, 'small': 444.1, 'big': 458.1}, {'rk': 81, 'nm': '他に分類されない輸送従事者', 'y': 470.1, 'age': 47.1, 'ten': 14.0, 'h': 164.0, 'ot': 18.0, 'w': 66680, 'small': 451.3, 'big': 498.7}, {'rk': 82, 'nm': '窯業・土石製品製造従事者', 'y': 467.6, 'age': 43.8, 'ten': 14.3, 'h': 163.0, 'ot': 13.0, 'w': 104910, 'small': 424.7, 'big': 574.3}, {'rk': 83, 'nm': 'その他の建設従事者', 'y': 466.9, 'age': 41.6, 'ten': 9.2, 'h': 168.0, 'ot': 12.0, 'w': 137860, 'small': 459.3, 'big': 465.0}, {'rk': 84, 'nm': 'その他の製品製造・加工処理従事者（金属製品）', 'y': 465.3, 'age': 45.3, 'ten': 14.2, 'h': 164.0, 'ot': 14.0, 'w': 256190, 'small': 409.3, 'big': 643.5}, {'rk': 85, 'nm': '製品検査従事者（金属製品）', 'y': 460.5, 'age': 44.0, 'ten': 13.5, 'h': 165.0, 'ot': 14.0, 'w': 104640, 'small': 382.4, 'big': 606.4}, {'rk': 86, 'nm': '歯科技工士', 'y': 458.6, 'age': 41.6, 'ten': 11.5, 'h': 172.0, 'ot': 10.0, 'w': 7520, 'small': 436.1, 'big': 515.7}, {'rk': 87, 'nm': 'ゴム・プラスチック製品製造従事者', 'y': 458.2, 'age': 43.0, 'ten': 13.5, 'h': 163.0, 'ot': 17.0, 'w': 255120, 'small': 397.3, 'big': 565.2}, {'rk': 88, 'nm': '金属プレス従事者', 'y': 458.1, 'age': 42.7, 'ten': 13.6, 'h': 167.0, 'ot': 15.0, 'w': 98480, 'small': 400.0, 'big': 684.7}, {'rk': 89, 'nm': '印刷・製本従事者', 'y': 457.9, 'age': 44.6, 'ten': 16.0, 'h': 167.0, 'ot': 15.0, 'w': 126350, 'small': 428.9, 'big': 582.2}, {'rk': 90, 'nm': 'その他の機械組立従事者', 'y': 457.5, 'age': 43.3, 'ten': 12.6, 'h': 160.0, 'ot': 14.0, 'w': 63980, 'small': 376.8, 'big': 571.6}, {'rk': 91, 'nm': '金属溶接・溶断従事者', 'y': 454.7, 'age': 41.8, 'ten': 13.3, 'h': 167.0, 'ot': 19.0, 'w': 94250, 'small': 425.0, 'big': 626.0}, {'rk': 92, 'nm': '板金従事者', 'y': 454.2, 'age': 43.0, 'ten': 13.6, 'h': 168.0, 'ot': 13.0, 'w': 46320, 'small': 433.7, 'big': 563.1}, {'rk': 93, 'nm': 'その他の保健医療従事者', 'y': 454.1, 'age': 37.6, 'ten': 8.4, 'h': 159.0, 'ot': 8.0, 'w': 76920, 'small': 404.6, 'big': 494.4}, {'rk': 94, 'nm': 'バス運転者', 'y': 453.1, 'age': 56.0, 'ten': 12.3, 'h': 168.0, 'ot': 30.0, 'w': 96280, 'small': 399.6, 'big': 514.1}, {'rk': 95, 'nm': 'その他の定置・建設機械運転従事者', 'y': 452.3, 'age': 47.3, 'ten': 11.6, 'h': 163.0, 'ot': 15.0, 'w': 117890, 'small': 423.7, 'big': 507.9}, {'rk': 96, 'nm': 'タクシー運転者', 'y': 450.8, 'age': 56.8, 'ten': 8.3, 'h': 169.0, 'ot': 23.0, 'w': 170210, 'small': 372.9, 'big': 505.9}, {'rk': 97, 'nm': '営業用貨物自動車運転者（大型車を除く）', 'y': 448.6, 'age': 50.3, 'ten': 11.6, 'h': 173.0, 'ot': 26.0, 'w': 451640, 'small': 410.0, 'big': 535.3}, {'rk': 98, 'nm': '金属彫刻・表面処理従事者', 'y': 448.5, 'age': 43.1, 'ten': 12.6, 'h': 168.0, 'ot': 14.0, 'w': 51000, 'small': 408.2, 'big': 580.8}, {'rk': 99, 'nm': '電気機械器具組立従事者', 'y': 446.1, 'age': 44.1, 'ten': 14.0, 'h': 160.0, 'ot': 12.0, 'w': 344630, 'small': 381.9, 'big': 549.1}, {'rk': 100, 'nm': '理学療法士，作業療法士，言語聴覚士，視能訓練士', 'y': 443.6, 'age': 36.2, 'ten': 8.4, 'h': 157.0, 'ot': 5.0, 'w': 279650, 'small': 442.3, 'big': 461.0}, {'rk': 101, 'nm': '幼稚園教員，保育教諭', 'y': 442.6, 'age': 39.1, 'ten': 10.1, 'h': 166.0, 'ot': 3.0, 'w': 185370, 'small': 445.2, 'big': 511.1}, {'rk': 102, 'nm': '個人教師', 'y': 442.0, 'age': 38.3, 'ten': 10.2, 'h': 165.0, 'ot': 7.0, 'w': 33500, 'small': 396.5, 'big': 474.7}, {'rk': 103, 'nm': 'その他の社会福祉専門職業従事者', 'y': 441.7, 'age': 46.0, 'ten': 10.4, 'h': 161.0, 'ot': 5.0, 'w': 229150, 'small': 426.9, 'big': 482.6}, {'rk': 104, 'nm': '介護支援専門員（ケアマネージャー）', 'y': 441.3, 'age': 53.1, 'ten': 12.4, 'h': 161.0, 'ot': 4.0, 'w': 94150, 'small': 421.4, 'big': 471.2}, {'rk': 105, 'nm': 'ダム・トンネル掘削従事者，採掘従事者', 'y': 439.3, 'age': 52.5, 'ten': 13.3, 'h': 168.0, 'ot': 10.0, 'w': 6320, 'small': 424.0, 'big': 681.0}, {'rk': 106, 'nm': '土木従事者，鉄道線路工事従事者', 'y': 435.2, 'age': 46.7, 'ten': 10.4, 'h': 164.0, 'ot': 8.0, 'w': 184910, 'small': 423.0, 'big': 648.3}, {'rk': 107, 'nm': '木・紙製品製造従事者', 'y': 434.2, 'age': 44.9, 'ten': 13.4, 'h': 166.0, 'ot': 15.0, 'w': 161960, 'small': 387.6, 'big': 536.1}, {'rk': 108, 'nm': 'その他の自動車運転従事者', 'y': 431.4, 'age': 53.6, 'ten': 8.7, 'h': 166.0, 'ot': 20.0, 'w': 13380, 'small': 445.6, 'big': 442.7}, {'rk': 109, 'nm': '自家用貨物自動車運転者', 'y': 430.2, 'age': 52.5, 'ten': 13.0, 'h': 168.0, 'ot': 17.0, 'w': 60850, 'small': 433.4, 'big': 468.5}, {'rk': 110, 'nm': '事務用機器操作員', 'y': 428.8, 'age': 43.4, 'ten': 11.7, 'h': 160.0, 'ot': 8.0, 'w': 55160, 'small': 372.8, 'big': 411.3}, {'rk': 111, 'nm': '保育士', 'y': 427.6, 'age': 40.3, 'ten': 9.1, 'h': 163.0, 'ot': 3.0, 'w': 291510, 'small': 428.5, 'big': 442.4}, {'rk': 112, 'nm': '准看護師', 'y': 427.5, 'age': 51.8, 'ten': 13.6, 'h': 159.0, 'ot': 4.0, 'w': 122920, 'small': 413.7, 'big': 457.4}, {'rk': 113, 'nm': '製品検査従事者（金属製品を除く）', 'y': 421.2, 'age': 43.2, 'ten': 12.3, 'h': 162.0, 'ot': 11.0, 'w': 101920, 'small': 351.6, 'big': 520.0}, {'rk': 114, 'nm': '建設躯体工事従事者', 'y': 414.5, 'age': 41.9, 'ten': 9.6, 'h': 166.0, 'ot': 8.0, 'w': 94790, 'small': 412.0, 'big': 374.7}, {'rk': 115, 'nm': 'その他の製品製造・加工処理従事者（金属製品を除く）', 'y': 410.6, 'age': 44.0, 'ten': 12.0, 'h': 160.0, 'ot': 10.0, 'w': 163910, 'small': 362.4, 'big': 454.3}, {'rk': 116, 'nm': '電話応接事務員', 'y': 407.0, 'age': 43.6, 'ten': 8.8, 'h': 154.0, 'ot': 10.0, 'w': 206690, 'small': 361.6, 'big': 388.6}, {'rk': 117, 'nm': 'その他の運搬従事者', 'y': 406.5, 'age': 46.3, 'ten': 11.5, 'h': 163.0, 'ot': 16.0, 'w': 605160, 'small': 370.8, 'big': 444.7}, {'rk': 118, 'nm': '栄養士', 'y': 404.0, 'age': 38.9, 'ten': 9.4, 'h': 162.0, 'ot': 6.0, 'w': 105330, 'small': 389.5, 'big': 435.0}, {'rk': 119, 'nm': 'その他のサービス職業従事者', 'y': 402.7, 'age': 43.4, 'ten': 9.6, 'h': 163.0, 'ot': 11.0, 'w': 221720, 'small': 398.7, 'big': 397.5}]">https://www.job-card.mhlw.go.jp/guidance/download_blank</a></li>
            <li>マイジョブ・カード「在職者の方」：<a href="https://www.job-card.mhlw.go.jp/guidance/incumbent" target="_blank" rel="noopener noreferrer" className="[{'rk': 74, 'nm': '画工，塗装・看板制作従事者', 'y': 497.7, 'age': 41.6, 'ten': 11.2, 'h': 165.0, 'ot': 14.0, 'w': 55570, 'small': 439.3, 'big': 691.4}, {'rk': 75, 'nm': '美術家，写真家，映像撮影者', 'y': 492.2, 'age': 39.8, 'ten': 12.4, 'h': 159.0, 'ot': 13.0, 'w': 16950, 'small': 415.9, 'big': 749.4}, {'rk': 76, 'nm': '建設・さく井機械運転従事者', 'y': 487.9, 'age': 49.5, 'ten': 13.0, 'h': 165.0, 'ot': 11.0, 'w': 36810, 'small': 478.4, 'big': 507.9}, {'rk': 77, 'nm': '大工', 'y': 485.5, 'age': 50.2, 'ten': 11.0, 'h': 174.0, 'ot': 12.0, 'w': 19310, 'small': 453.6, 'big': 394.2}, {'rk': 78, 'nm': '金属工作機械作業従事者', 'y': 483.9, 'age': 42.8, 'ten': 14.6, 'h': 166.0, 'ot': 18.0, 'w': 290010, 'small': 441.7, 'big': 644.0}, {'rk': 79, 'nm': '臨床検査技師', 'y': 482.0, 'age': 40.2, 'ten': 11.2, 'h': 158.0, 'ot': 8.0, 'w': 90710, 'small': 451.6, 'big': 520.9}, {'rk': 80, 'nm': '製図その他生産関連・生産類似作業従事者', 'y': 470.9, 'age': 41.5, 'ten': 11.1, 'h': 165.0, 'ot': 12.0, 'w': 99740, 'small': 444.1, 'big': 458.1}, {'rk': 81, 'nm': '他に分類されない輸送従事者', 'y': 470.1, 'age': 47.1, 'ten': 14.0, 'h': 164.0, 'ot': 18.0, 'w': 66680, 'small': 451.3, 'big': 498.7}, {'rk': 82, 'nm': '窯業・土石製品製造従事者', 'y': 467.6, 'age': 43.8, 'ten': 14.3, 'h': 163.0, 'ot': 13.0, 'w': 104910, 'small': 424.7, 'big': 574.3}, {'rk': 83, 'nm': 'その他の建設従事者', 'y': 466.9, 'age': 41.6, 'ten': 9.2, 'h': 168.0, 'ot': 12.0, 'w': 137860, 'small': 459.3, 'big': 465.0}, {'rk': 84, 'nm': 'その他の製品製造・加工処理従事者（金属製品）', 'y': 465.3, 'age': 45.3, 'ten': 14.2, 'h': 164.0, 'ot': 14.0, 'w': 256190, 'small': 409.3, 'big': 643.5}, {'rk': 85, 'nm': '製品検査従事者（金属製品）', 'y': 460.5, 'age': 44.0, 'ten': 13.5, 'h': 165.0, 'ot': 14.0, 'w': 104640, 'small': 382.4, 'big': 606.4}, {'rk': 86, 'nm': '歯科技工士', 'y': 458.6, 'age': 41.6, 'ten': 11.5, 'h': 172.0, 'ot': 10.0, 'w': 7520, 'small': 436.1, 'big': 515.7}, {'rk': 87, 'nm': 'ゴム・プラスチック製品製造従事者', 'y': 458.2, 'age': 43.0, 'ten': 13.5, 'h': 163.0, 'ot': 17.0, 'w': 255120, 'small': 397.3, 'big': 565.2}, {'rk': 88, 'nm': '金属プレス従事者', 'y': 458.1, 'age': 42.7, 'ten': 13.6, 'h': 167.0, 'ot': 15.0, 'w': 98480, 'small': 400.0, 'big': 684.7}, {'rk': 89, 'nm': '印刷・製本従事者', 'y': 457.9, 'age': 44.6, 'ten': 16.0, 'h': 167.0, 'ot': 15.0, 'w': 126350, 'small': 428.9, 'big': 582.2}, {'rk': 90, 'nm': 'その他の機械組立従事者', 'y': 457.5, 'age': 43.3, 'ten': 12.6, 'h': 160.0, 'ot': 14.0, 'w': 63980, 'small': 376.8, 'big': 571.6}, {'rk': 91, 'nm': '金属溶接・溶断従事者', 'y': 454.7, 'age': 41.8, 'ten': 13.3, 'h': 167.0, 'ot': 19.0, 'w': 94250, 'small': 425.0, 'big': 626.0}, {'rk': 92, 'nm': '板金従事者', 'y': 454.2, 'age': 43.0, 'ten': 13.6, 'h': 168.0, 'ot': 13.0, 'w': 46320, 'small': 433.7, 'big': 563.1}, {'rk': 93, 'nm': 'その他の保健医療従事者', 'y': 454.1, 'age': 37.6, 'ten': 8.4, 'h': 159.0, 'ot': 8.0, 'w': 76920, 'small': 404.6, 'big': 494.4}, {'rk': 94, 'nm': 'バス運転者', 'y': 453.1, 'age': 56.0, 'ten': 12.3, 'h': 168.0, 'ot': 30.0, 'w': 96280, 'small': 399.6, 'big': 514.1}, {'rk': 95, 'nm': 'その他の定置・建設機械運転従事者', 'y': 452.3, 'age': 47.3, 'ten': 11.6, 'h': 163.0, 'ot': 15.0, 'w': 117890, 'small': 423.7, 'big': 507.9}, {'rk': 96, 'nm': 'タクシー運転者', 'y': 450.8, 'age': 56.8, 'ten': 8.3, 'h': 169.0, 'ot': 23.0, 'w': 170210, 'small': 372.9, 'big': 505.9}, {'rk': 97, 'nm': '営業用貨物自動車運転者（大型車を除く）', 'y': 448.6, 'age': 50.3, 'ten': 11.6, 'h': 173.0, 'ot': 26.0, 'w': 451640, 'small': 410.0, 'big': 535.3}, {'rk': 98, 'nm': '金属彫刻・表面処理従事者', 'y': 448.5, 'age': 43.1, 'ten': 12.6, 'h': 168.0, 'ot': 14.0, 'w': 51000, 'small': 408.2, 'big': 580.8}, {'rk': 99, 'nm': '電気機械器具組立従事者', 'y': 446.1, 'age': 44.1, 'ten': 14.0, 'h': 160.0, 'ot': 12.0, 'w': 344630, 'small': 381.9, 'big': 549.1}, {'rk': 100, 'nm': '理学療法士，作業療法士，言語聴覚士，視能訓練士', 'y': 443.6, 'age': 36.2, 'ten': 8.4, 'h': 157.0, 'ot': 5.0, 'w': 279650, 'small': 442.3, 'big': 461.0}, {'rk': 101, 'nm': '幼稚園教員，保育教諭', 'y': 442.6, 'age': 39.1, 'ten': 10.1, 'h': 166.0, 'ot': 3.0, 'w': 185370, 'small': 445.2, 'big': 511.1}, {'rk': 102, 'nm': '個人教師', 'y': 442.0, 'age': 38.3, 'ten': 10.2, 'h': 165.0, 'ot': 7.0, 'w': 33500, 'small': 396.5, 'big': 474.7}, {'rk': 103, 'nm': 'その他の社会福祉専門職業従事者', 'y': 441.7, 'age': 46.0, 'ten': 10.4, 'h': 161.0, 'ot': 5.0, 'w': 229150, 'small': 426.9, 'big': 482.6}, {'rk': 104, 'nm': '介護支援専門員（ケアマネージャー）', 'y': 441.3, 'age': 53.1, 'ten': 12.4, 'h': 161.0, 'ot': 4.0, 'w': 94150, 'small': 421.4, 'big': 471.2}, {'rk': 105, 'nm': 'ダム・トンネル掘削従事者，採掘従事者', 'y': 439.3, 'age': 52.5, 'ten': 13.3, 'h': 168.0, 'ot': 10.0, 'w': 6320, 'small': 424.0, 'big': 681.0}, {'rk': 106, 'nm': '土木従事者，鉄道線路工事従事者', 'y': 435.2, 'age': 46.7, 'ten': 10.4, 'h': 164.0, 'ot': 8.0, 'w': 184910, 'small': 423.0, 'big': 648.3}, {'rk': 107, 'nm': '木・紙製品製造従事者', 'y': 434.2, 'age': 44.9, 'ten': 13.4, 'h': 166.0, 'ot': 15.0, 'w': 161960, 'small': 387.6, 'big': 536.1}, {'rk': 108, 'nm': 'その他の自動車運転従事者', 'y': 431.4, 'age': 53.6, 'ten': 8.7, 'h': 166.0, 'ot': 20.0, 'w': 13380, 'small': 445.6, 'big': 442.7}, {'rk': 109, 'nm': '自家用貨物自動車運転者', 'y': 430.2, 'age': 52.5, 'ten': 13.0, 'h': 168.0, 'ot': 17.0, 'w': 60850, 'small': 433.4, 'big': 468.5}, {'rk': 110, 'nm': '事務用機器操作員', 'y': 428.8, 'age': 43.4, 'ten': 11.7, 'h': 160.0, 'ot': 8.0, 'w': 55160, 'small': 372.8, 'big': 411.3}, {'rk': 111, 'nm': '保育士', 'y': 427.6, 'age': 40.3, 'ten': 9.1, 'h': 163.0, 'ot': 3.0, 'w': 291510, 'small': 428.5, 'big': 442.4}, {'rk': 112, 'nm': '准看護師', 'y': 427.5, 'age': 51.8, 'ten': 13.6, 'h': 159.0, 'ot': 4.0, 'w': 122920, 'small': 413.7, 'big': 457.4}, {'rk': 113, 'nm': '製品検査従事者（金属製品を除く）', 'y': 421.2, 'age': 43.2, 'ten': 12.3, 'h': 162.0, 'ot': 11.0, 'w': 101920, 'small': 351.6, 'big': 520.0}, {'rk': 114, 'nm': '建設躯体工事従事者', 'y': 414.5, 'age': 41.9, 'ten': 9.6, 'h': 166.0, 'ot': 8.0, 'w': 94790, 'small': 412.0, 'big': 374.7}, {'rk': 115, 'nm': 'その他の製品製造・加工処理従事者（金属製品を除く）', 'y': 410.6, 'age': 44.0, 'ten': 12.0, 'h': 160.0, 'ot': 10.0, 'w': 163910, 'small': 362.4, 'big': 454.3}, {'rk': 116, 'nm': '電話応接事務員', 'y': 407.0, 'age': 43.6, 'ten': 8.8, 'h': 154.0, 'ot': 10.0, 'w': 206690, 'small': 361.6, 'big': 388.6}, {'rk': 117, 'nm': 'その他の運搬従事者', 'y': 406.5, 'age': 46.3, 'ten': 11.5, 'h': 163.0, 'ot': 16.0, 'w': 605160, 'small': 370.8, 'big': 444.7}, {'rk': 118, 'nm': '栄養士', 'y': 404.0, 'age': 38.9, 'ten': 9.4, 'h': 162.0, 'ot': 6.0, 'w': 105330, 'small': 389.5, 'big': 435.0}, {'rk': 119, 'nm': 'その他のサービス職業従事者', 'y': 402.7, 'age': 43.4, 'ten': 9.6, 'h': 163.0, 'ot': 11.0, 'w': 221720, 'small': 398.7, 'big': 397.5}]">https://www.job-card.mhlw.go.jp/guidance/incumbent</a></li>
            <li>マイジョブ・カード「記入例を見る」：<a href="https://search.job-card.mhlw.go.jp/?temp=p" target="_blank" rel="noopener noreferrer" className="[{'rk': 74, 'nm': '画工，塗装・看板制作従事者', 'y': 497.7, 'age': 41.6, 'ten': 11.2, 'h': 165.0, 'ot': 14.0, 'w': 55570, 'small': 439.3, 'big': 691.4}, {'rk': 75, 'nm': '美術家，写真家，映像撮影者', 'y': 492.2, 'age': 39.8, 'ten': 12.4, 'h': 159.0, 'ot': 13.0, 'w': 16950, 'small': 415.9, 'big': 749.4}, {'rk': 76, 'nm': '建設・さく井機械運転従事者', 'y': 487.9, 'age': 49.5, 'ten': 13.0, 'h': 165.0, 'ot': 11.0, 'w': 36810, 'small': 478.4, 'big': 507.9}, {'rk': 77, 'nm': '大工', 'y': 485.5, 'age': 50.2, 'ten': 11.0, 'h': 174.0, 'ot': 12.0, 'w': 19310, 'small': 453.6, 'big': 394.2}, {'rk': 78, 'nm': '金属工作機械作業従事者', 'y': 483.9, 'age': 42.8, 'ten': 14.6, 'h': 166.0, 'ot': 18.0, 'w': 290010, 'small': 441.7, 'big': 644.0}, {'rk': 79, 'nm': '臨床検査技師', 'y': 482.0, 'age': 40.2, 'ten': 11.2, 'h': 158.0, 'ot': 8.0, 'w': 90710, 'small': 451.6, 'big': 520.9}, {'rk': 80, 'nm': '製図その他生産関連・生産類似作業従事者', 'y': 470.9, 'age': 41.5, 'ten': 11.1, 'h': 165.0, 'ot': 12.0, 'w': 99740, 'small': 444.1, 'big': 458.1}, {'rk': 81, 'nm': '他に分類されない輸送従事者', 'y': 470.1, 'age': 47.1, 'ten': 14.0, 'h': 164.0, 'ot': 18.0, 'w': 66680, 'small': 451.3, 'big': 498.7}, {'rk': 82, 'nm': '窯業・土石製品製造従事者', 'y': 467.6, 'age': 43.8, 'ten': 14.3, 'h': 163.0, 'ot': 13.0, 'w': 104910, 'small': 424.7, 'big': 574.3}, {'rk': 83, 'nm': 'その他の建設従事者', 'y': 466.9, 'age': 41.6, 'ten': 9.2, 'h': 168.0, 'ot': 12.0, 'w': 137860, 'small': 459.3, 'big': 465.0}, {'rk': 84, 'nm': 'その他の製品製造・加工処理従事者（金属製品）', 'y': 465.3, 'age': 45.3, 'ten': 14.2, 'h': 164.0, 'ot': 14.0, 'w': 256190, 'small': 409.3, 'big': 643.5}, {'rk': 85, 'nm': '製品検査従事者（金属製品）', 'y': 460.5, 'age': 44.0, 'ten': 13.5, 'h': 165.0, 'ot': 14.0, 'w': 104640, 'small': 382.4, 'big': 606.4}, {'rk': 86, 'nm': '歯科技工士', 'y': 458.6, 'age': 41.6, 'ten': 11.5, 'h': 172.0, 'ot': 10.0, 'w': 7520, 'small': 436.1, 'big': 515.7}, {'rk': 87, 'nm': 'ゴム・プラスチック製品製造従事者', 'y': 458.2, 'age': 43.0, 'ten': 13.5, 'h': 163.0, 'ot': 17.0, 'w': 255120, 'small': 397.3, 'big': 565.2}, {'rk': 88, 'nm': '金属プレス従事者', 'y': 458.1, 'age': 42.7, 'ten': 13.6, 'h': 167.0, 'ot': 15.0, 'w': 98480, 'small': 400.0, 'big': 684.7}, {'rk': 89, 'nm': '印刷・製本従事者', 'y': 457.9, 'age': 44.6, 'ten': 16.0, 'h': 167.0, 'ot': 15.0, 'w': 126350, 'small': 428.9, 'big': 582.2}, {'rk': 90, 'nm': 'その他の機械組立従事者', 'y': 457.5, 'age': 43.3, 'ten': 12.6, 'h': 160.0, 'ot': 14.0, 'w': 63980, 'small': 376.8, 'big': 571.6}, {'rk': 91, 'nm': '金属溶接・溶断従事者', 'y': 454.7, 'age': 41.8, 'ten': 13.3, 'h': 167.0, 'ot': 19.0, 'w': 94250, 'small': 425.0, 'big': 626.0}, {'rk': 92, 'nm': '板金従事者', 'y': 454.2, 'age': 43.0, 'ten': 13.6, 'h': 168.0, 'ot': 13.0, 'w': 46320, 'small': 433.7, 'big': 563.1}, {'rk': 93, 'nm': 'その他の保健医療従事者', 'y': 454.1, 'age': 37.6, 'ten': 8.4, 'h': 159.0, 'ot': 8.0, 'w': 76920, 'small': 404.6, 'big': 494.4}, {'rk': 94, 'nm': 'バス運転者', 'y': 453.1, 'age': 56.0, 'ten': 12.3, 'h': 168.0, 'ot': 30.0, 'w': 96280, 'small': 399.6, 'big': 514.1}, {'rk': 95, 'nm': 'その他の定置・建設機械運転従事者', 'y': 452.3, 'age': 47.3, 'ten': 11.6, 'h': 163.0, 'ot': 15.0, 'w': 117890, 'small': 423.7, 'big': 507.9}, {'rk': 96, 'nm': 'タクシー運転者', 'y': 450.8, 'age': 56.8, 'ten': 8.3, 'h': 169.0, 'ot': 23.0, 'w': 170210, 'small': 372.9, 'big': 505.9}, {'rk': 97, 'nm': '営業用貨物自動車運転者（大型車を除く）', 'y': 448.6, 'age': 50.3, 'ten': 11.6, 'h': 173.0, 'ot': 26.0, 'w': 451640, 'small': 410.0, 'big': 535.3}, {'rk': 98, 'nm': '金属彫刻・表面処理従事者', 'y': 448.5, 'age': 43.1, 'ten': 12.6, 'h': 168.0, 'ot': 14.0, 'w': 51000, 'small': 408.2, 'big': 580.8}, {'rk': 99, 'nm': '電気機械器具組立従事者', 'y': 446.1, 'age': 44.1, 'ten': 14.0, 'h': 160.0, 'ot': 12.0, 'w': 344630, 'small': 381.9, 'big': 549.1}, {'rk': 100, 'nm': '理学療法士，作業療法士，言語聴覚士，視能訓練士', 'y': 443.6, 'age': 36.2, 'ten': 8.4, 'h': 157.0, 'ot': 5.0, 'w': 279650, 'small': 442.3, 'big': 461.0}, {'rk': 101, 'nm': '幼稚園教員，保育教諭', 'y': 442.6, 'age': 39.1, 'ten': 10.1, 'h': 166.0, 'ot': 3.0, 'w': 185370, 'small': 445.2, 'big': 511.1}, {'rk': 102, 'nm': '個人教師', 'y': 442.0, 'age': 38.3, 'ten': 10.2, 'h': 165.0, 'ot': 7.0, 'w': 33500, 'small': 396.5, 'big': 474.7}, {'rk': 103, 'nm': 'その他の社会福祉専門職業従事者', 'y': 441.7, 'age': 46.0, 'ten': 10.4, 'h': 161.0, 'ot': 5.0, 'w': 229150, 'small': 426.9, 'big': 482.6}, {'rk': 104, 'nm': '介護支援専門員（ケアマネージャー）', 'y': 441.3, 'age': 53.1, 'ten': 12.4, 'h': 161.0, 'ot': 4.0, 'w': 94150, 'small': 421.4, 'big': 471.2}, {'rk': 105, 'nm': 'ダム・トンネル掘削従事者，採掘従事者', 'y': 439.3, 'age': 52.5, 'ten': 13.3, 'h': 168.0, 'ot': 10.0, 'w': 6320, 'small': 424.0, 'big': 681.0}, {'rk': 106, 'nm': '土木従事者，鉄道線路工事従事者', 'y': 435.2, 'age': 46.7, 'ten': 10.4, 'h': 164.0, 'ot': 8.0, 'w': 184910, 'small': 423.0, 'big': 648.3}, {'rk': 107, 'nm': '木・紙製品製造従事者', 'y': 434.2, 'age': 44.9, 'ten': 13.4, 'h': 166.0, 'ot': 15.0, 'w': 161960, 'small': 387.6, 'big': 536.1}, {'rk': 108, 'nm': 'その他の自動車運転従事者', 'y': 431.4, 'age': 53.6, 'ten': 8.7, 'h': 166.0, 'ot': 20.0, 'w': 13380, 'small': 445.6, 'big': 442.7}, {'rk': 109, 'nm': '自家用貨物自動車運転者', 'y': 430.2, 'age': 52.5, 'ten': 13.0, 'h': 168.0, 'ot': 17.0, 'w': 60850, 'small': 433.4, 'big': 468.5}, {'rk': 110, 'nm': '事務用機器操作員', 'y': 428.8, 'age': 43.4, 'ten': 11.7, 'h': 160.0, 'ot': 8.0, 'w': 55160, 'small': 372.8, 'big': 411.3}, {'rk': 111, 'nm': '保育士', 'y': 427.6, 'age': 40.3, 'ten': 9.1, 'h': 163.0, 'ot': 3.0, 'w': 291510, 'small': 428.5, 'big': 442.4}, {'rk': 112, 'nm': '准看護師', 'y': 427.5, 'age': 51.8, 'ten': 13.6, 'h': 159.0, 'ot': 4.0, 'w': 122920, 'small': 413.7, 'big': 457.4}, {'rk': 113, 'nm': '製品検査従事者（金属製品を除く）', 'y': 421.2, 'age': 43.2, 'ten': 12.3, 'h': 162.0, 'ot': 11.0, 'w': 101920, 'small': 351.6, 'big': 520.0}, {'rk': 114, 'nm': '建設躯体工事従事者', 'y': 414.5, 'age': 41.9, 'ten': 9.6, 'h': 166.0, 'ot': 8.0, 'w': 94790, 'small': 412.0, 'big': 374.7}, {'rk': 115, 'nm': 'その他の製品製造・加工処理従事者（金属製品を除く）', 'y': 410.6, 'age': 44.0, 'ten': 12.0, 'h': 160.0, 'ot': 10.0, 'w': 163910, 'small': 362.4, 'big': 454.3}, {'rk': 116, 'nm': '電話応接事務員', 'y': 407.0, 'age': 43.6, 'ten': 8.8, 'h': 154.0, 'ot': 10.0, 'w': 206690, 'small': 361.6, 'big': 388.6}, {'rk': 117, 'nm': 'その他の運搬従事者', 'y': 406.5, 'age': 46.3, 'ten': 11.5, 'h': 163.0, 'ot': 16.0, 'w': 605160, 'small': 370.8, 'big': 444.7}, {'rk': 118, 'nm': '栄養士', 'y': 404.0, 'age': 38.9, 'ten': 9.4, 'h': 162.0, 'ot': 6.0, 'w': 105330, 'small': 389.5, 'big': 435.0}, {'rk': 119, 'nm': 'その他のサービス職業従事者', 'y': 402.7, 'age': 43.4, 'ten': 9.6, 'h': 163.0, 'ot': 11.0, 'w': 221720, 'small': 398.7, 'big': 397.5}]">https://search.job-card.mhlw.go.jp/?temp=p</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアのキャリアプラン設計", href: "/knowledge/career-plan/" },
              { name: "エンジニアの自己分析", href: "/knowledge/self-analysis/" },
              { name: "志望動機の作り方", href: "/knowledge/motivation-letter/" },
              { name: "研修の種類", href: "/knowledge/training-types/" },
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
