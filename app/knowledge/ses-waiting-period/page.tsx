import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SESの待機期間中の給料はいくら？休業手当の計算例と確認する項目を解説【2027年】";
const DESCRIPTION =
  "SESの待機期間中の給料を、出社や研修がある場合と、会社の都合で休む場合に分けて解説します。休業手当は平均賃金の6割以上ですが、月給30万円で1か月休むと月給の約39％になる計算例と、入社前に確認する項目も掲載しています。";
const URL = "/knowledge/ses-waiting-period/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "pattern", label: "待機中の過ごし方と支払われる賃金" },
  { id: "calc", label: "休業手当の計算例" },
  { id: "law", label: "根拠になる法律" },
  { id: "check", label: "入社前・待機前に確認する項目" },
  { id: "action", label: "待機中に給与が支払われないときの対応" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SESの待機期間に給料が出ないのは違法ですか？",
    a: "会社の都合で休ませているのに賃金も休業手当も支払わない場合は、労働基準法26条に違反する可能性があります。待機の理由や指示の内容によって判断が変わるため、労働基準監督署などへご相談ください。",
  },
  {
    q: "待機期間中に有給休暇を使うよう言われたら、従う必要がありますか？",
    a: "有給休暇は、原則として労働者が請求した時季に与えるものです。会社が待機日に一方的に充てることは、原則としてできません。労使協定による計画的付与など、例外となる制度の有無は就業規則で確認できます。",
  },
  {
    q: "待機期間はどのくらい続きますか？",
    a: "公的な統計は確認できていません。案件の時期、経験、勤務地の条件によって変わるため、面接で過去1年の平均日数と最長日数を質問する方法があります。",
  },
  {
    q: "待機中に転職活動をしてもよいですか？",
    a: "勤務時間外に行うことは可能です。会社の指示で研修や社内業務をしている時間は勤務時間に当たるため、応募や面接は時間外や有給休暇の日に行うのが適切です。",
  },
];

export default function SesWaitingPeriodPage() {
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
          { name: "SESの待機期間" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">SESの待機期間中の給料はいくら？休業手当の計算例と確認する項目を解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SESの待機期間中の給料</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SES企業に雇用されている場合、次の案件が決まるまでの待機期間中も雇用契約は続きます。会社の指示で出社や研修をしていれば通常の賃金、会社の都合で休む日は、少なくとも平均賃金の6割の休業手当が支払われるのが法律上の原則です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>6割は月給の6割ではありません</strong>：平均賃金は暦日数で割るため、月給30万円で20日間すべて休むと、休業手当の下限は約11万7,000円（月給の約39％）です</li>
              <li>・<strong>有給休暇での穴埋め</strong>：取得する日を決めるのは原則として労働者です。会社が待機日に一方的に充てることは原則できません</li>
              <li>・<strong>フリーランスは対象外</strong>：業務委託契約の場合、労働基準法の休業手当の規定は原則として適用されません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、労働基準法などの条文と、厚生労働省・労働局の資料をもとに、正社員・契約社員としてSES企業に雇用されている場合を説明します。個別の事情によって判断が変わるため、実際の請求を検討するときは労働基準監督署などへご相談ください。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "労働基準法・民法・労働者派遣法（e-Gov法令検索）",
            "厚生労働省のガイドライン・Q&A",
            "三重労働局・神奈川労働局の資料",
            "当サイトの試算",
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

        <section id="pattern" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">待機中の過ごし方と支払われる賃金</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ「待機」でも、会社の指示で何をしているかによって扱いが変わります。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">待機中の状態</th><th className="border border-slate-200 px-2 py-2 text-left">賃金の考え方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">出社して社内業務をしている</td><td className="border border-slate-200 px-2 py-2">労働時間に当たり、通常の賃金</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">会社の指示で研修・学習をしている</td><td className="border border-slate-200 px-2 py-2">労働時間に当たり、通常の賃金</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">自宅で、指示された課題や報告をしている</td><td className="border border-slate-200 px-2 py-2">指示の内容と拘束の程度による。業務上必要な学習の指示なら通常の賃金</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">会社の都合で、仕事をせずに休んでいる</td><td className="border border-slate-200 px-2 py-2">平均賃金の6割以上の休業手当</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">本人の希望で有給休暇を取っている</td><td className="border border-slate-200 px-2 py-2">有給休暇の賃金</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">本人の病気などで働けない</td><td className="border border-slate-200 px-2 py-2">会社の都合による休業には当たらない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 厚生労働省の労働時間のガイドラインは、使用者の指示により業務に必要な学習等を行っていた時間を、労働時間として扱う例に挙げています。表は、ガイドラインと労働基準法をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            案件の終了や商談の不成立は、一般に会社側の事情です。派遣で働く人について、厚生労働省は、休業手当が必要かどうかは<strong>派遣元</strong>の事情で判断し、ほかの事業場へ派遣する可能性なども含めて考えると説明しています。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">休業手当の計算例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            平均賃金は、原則として、直前の賃金締切日までの3か月間の賃金総額を、その期間の<strong>暦日数</strong>で割って求めます（労働基準法12条）。月給30万円、賃金締切日が月末、10〜12月の賃金をもとに計算します。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>平均賃金：30万円×3か月÷92日＝9,782円60銭（銭未満切り捨て）</li>
            <li>1日分の休業手当の下限：9,782円60銭×60％＝約5,870円</li>
            <li>休業した所定労働日の日数を掛ける</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            1か月の所定労働日を20日とし、休んだ日の賃金を「月給÷20日」で差し引いた場合の金額は、次のとおりです。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">休業日数</th><th className="border border-slate-200 px-2 py-2 text-right">通常の賃金</th><th className="border border-slate-200 px-2 py-2 text-right">休業手当</th><th className="border border-slate-200 px-2 py-2 text-right">合計</th><th className="border border-slate-200 px-2 py-2 text-right">月給比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">5日</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">225,000円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">29,348円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">254,348円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">84.8％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">10日</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">150,000円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">58,696円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">208,696円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">69.6％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">15日</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">75,000円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">88,043円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">163,043円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">54.3％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-2 py-2">20日（全休）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">117,391円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">117,391円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">39.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 当サイトの試算です（税・社会保険料を引く前の金額）。休業手当は、端数処理前の日額に日数を掛け、円未満を四捨五入しています。月給の控除方法は、会社の就業規則によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            全休の場合に6割を大きく下回るのは、<strong>賃金を暦日数（92日）で割った金額を、所定労働日数（20日）だけ受け取る</strong>ためです。直前3か月に残業代があれば、その分だけ平均賃金は上がります。月5万円の残業代があった場合、20日分の下限は136,956円です。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">月給</th><th className="border border-slate-200 px-2 py-2 text-right">平均賃金</th><th className="border border-slate-200 px-2 py-2 text-right">1日分の下限</th><th className="border border-slate-200 px-2 py-2 text-right">20日分の下限</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">25万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">8,152円17銭</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">4,891円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">97,826円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">30万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">9,782円60銭</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">5,870円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">117,391円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">40万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13,043円47銭</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">7,826円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">156,522円</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">50万円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">16,304円34銭</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">9,783円</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">195,652円</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">根拠になる法律</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">法律</th><th className="border border-slate-200 px-2 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">労働基準法26条</td><td className="border border-slate-200 px-2 py-2">使用者の責に帰すべき事由による休業では、平均賃金の60％以上を支払う</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">労働基準法24条</td><td className="border border-slate-200 px-2 py-2">賃金は、原則として全額を支払う</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">労働基準法39条5項</td><td className="border border-slate-200 px-2 py-2">有給休暇は、原則として労働者が請求する時季に与える</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">労働基準法120条</td><td className="border border-slate-200 px-2 py-2">26条などに違反した場合、30万円以下の罰金</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">民法536条2項</td><td className="border border-slate-200 px-2 py-2">債権者（会社）の責任で働けなくなった場合、会社は賃金の支払いを拒めない</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">労働者派遣法29条の2</td><td className="border border-slate-200 px-2 py-2">派遣先の都合で派遣契約を解除するときは、派遣先が休業手当の費用負担などの措置を講じる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            60％は、罰則付きで定められた<strong>下限</strong>です。会社の責任の程度によっては、民法の規定をもとに賃金の全額を請求できる場合もあります。どちらに当たるかは個別の事情で決まるため、専門の窓口での確認が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            休業手当の請求権には期限があり、当分の間は、請求できる時から3年です（労働基準法115条・143条）。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社前・待機前に確認する項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「待機中も給与100％保証」という求人でも、対象の範囲は会社によって異なります。次の項目を、労働条件通知書や就業規則で確認することをおすすめします。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>待機中の支給率と、その計算のもとになる金額（基本給だけか、手当を含むか）</li>
            <li>支給率が下がるまでの期間（例：最初の1か月だけ全額）</li>
            <li>固定残業代や、案件に参加している間だけ支給される手当の扱い</li>
            <li>待機中の勤務場所と、研修・社内業務の内容</li>
            <li>賞与や評価で、待機期間がどのように扱われるか</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            特に、<strong>基本給が低く、案件に応じた手当の割合が大きい給与</strong>では、「基本給の100％」でも受け取る額が大きく下がる場合があります。契約の種類の確認方法は<Link href="/knowledge/ses-identify/" className="text-blue-600 hover:underline">SESの見分け方</Link>で説明しています。
          </p>
        </section>

        <section id="action" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">待機中に給与が支払われないときの対応</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>労働条件通知書、就業規則（賃金規程）、給与明細を手元にそろえる</li>
            <li>待機を指示された日、指示の内容、実際の作業をメールなどの記録で残す</li>
            <li>会社に、支給額の計算方法と根拠を文書で確認する</li>
            <li>解決しない場合は、労働基準監督署や総合労働相談コーナーに相談する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            案件がないことだけを理由に、直ちに解雇できるわけではありません。厚生労働省は、派遣契約が中途解除された場合でも、派遣元と労働者の労働契約は別であり、即座に解雇できるものではないと説明しています。自分から退職する場合は、待機中の転職活動の進め方も含めて<Link href="/employment/ses/" className="text-blue-600 hover:underline">SESの働き方</Link>をご確認ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>労働基準法（e-Gov法令API）：<a href="https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/lawdata/322AC0000000049</a></li>
            <li>民法（e-Gov法令API）：<a href="https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/lawdata/129AC0000000089</a></li>
            <li>労働者派遣法（e-Gov法令API）：<a href="https://laws.e-gov.go.jp/api/1/lawdata/360AC0000000088" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/lawdata/360AC0000000088</a></li>
            <li>厚生労働省「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」：<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf</a></li>
            <li>厚生労働省「令和8年熊本地震に伴う労働基準法や労働契約法等に関するQ&A」（派遣労働者の休業手当の考え方）：<a href="https://www.mhlw.go.jp/content/001733049.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001733049.pdf</a></li>
            <li>三重労働局「休業手当の計算について」：<a href="https://jsite.mhlw.go.jp/mie-roudoukyoku/content/contents/000955219.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/mie-roudoukyoku/content/contents/000955219.pdf</a></li>
            <li>神奈川労働局「平均賃金について」：<a href="https://jsite.mhlw.go.jp/kanagawa-roudoukyoku/hourei_seido_tetsuzuki/saiteichingin_chinginseido/heikinchi.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/kanagawa-roudoukyoku/hourei_seido_tetsuzuki/saiteichingin_chinginseido/heikinchi.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SESエンジニアの実態", href: "/employment/ses/" },
              { name: "SESの見分け方", href: "/knowledge/ses-identify/" },
              { name: "保障給とは", href: "/knowledge/hoshokyu/" },
              { name: "派遣エンジニアの働き方", href: "/employment/dispatch/" },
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
