import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "短期離職からの転職｜勤続1年未満で辞めた転職者は19.0％、失業保険の12か月要件と退職手続き【2026年】";
const DESCRIPTION =
  "短期離職からの転職を、厚生労働省の統計と法令で整理しました。転職者の19.0％は前職の勤続が1年未満です。情報通信業の割合や、入社後すぐ辞める場合の退職の申出・失業保険の要件も示しています。";
const URL = "/knowledge/short-tenure-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "data", label: "統計で見る短期離職：転職者の19.0％は前職1年未満" },
  { id: "it", label: "情報通信業は短期離職の割合が産業計の約半分（当サイト集計）" },
  { id: "law", label: "入社後すぐ辞めるときの法律上のルール" },
  { id: "insurance", label: "入社後すぐ辞めた場合の失業保険（基本手当）" },
  { id: "check", label: "短期離職の前に確認したい4つのこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "短期離職とは、何年未満の退職を指しますか？",
    a: "法令上の定義はありません。本記事では勤続1年未満での退職を短期離職としています。厚生労働省の統計では「6か月未満」「6か月以上1年未満」などの区分で集計されており、令和7年転職者実態調査では、前職の勤続が1年未満だった転職者は19.0％です。",
  },
  {
    q: "入社1か月でも退職できますか？",
    a: "期間の定めのない雇用であれば、民法627条1項により、退職の申入れから2週間を経過すると雇用は終了します。試用期間中でも同じです。ただし、就業規則で申出期限を定めている会社もあるため、確認したうえで申し出るのが安全です。契約社員など期間の定めのある雇用は扱いが異なります。",
  },
  {
    q: "入社半年で辞めた場合、失業保険はもらえますか？",
    a: "前職の被保険者期間と通算して、離職前2年間に12か月以上あれば受給資格を満たします。新卒入社などで通算できる期間がない場合は、6か月では原則として受給資格がありません。倒産・解雇などの特定受給資格者や特定理由離職者に当たる場合は、離職前1年間に6か月以上で受給資格を満たします。",
  },
  {
    q: "IT業界では短期離職は不利になりますか？",
    a: "当サイトの集計では、情報通信業の離職者に占める勤続1年未満の割合は14.6％で、産業計の28.7％の約半分です。短期離職が少ない業界のため、書類上で目立ちやすい可能性があります。不利になるかどうかは応募先によって異なるため、在籍期間を事実どおりに記載し、経緯を簡潔に説明できるよう準備しておくことをおすすめします。",
  },
  {
    q: "短期離職を繰り返すと、失業保険に影響はありますか？",
    a: "影響があります。離職日が2025年4月1日以降の自己都合退職の給付制限は原則1か月ですが、離職日からさかのぼって5年間に2回以上、正当な理由のない自己都合離職で受給資格の決定を受けている場合は3か月になります。",
  },
];

export default function ShortTenureJobChangePage() {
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
          { name: "短期離職からの転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">短期離職からの転職｜勤続1年未満で辞めた転職者は19.0％、失業保険の12か月要件と退職手続き</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】短期離職からの転職はどのくらいあり、何に注意すべきか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>短期離職（本記事では勤続1年未満での退職）からの転職は珍しくありません。令和7年転職者実態調査では、直前の勤め先での勤続が1年未満だった転職者は19.0％です。ただし、情報通信業では離職者に占める勤続1年未満の割合が14.6％と、産業計の28.7％の約半分です（当サイト集計）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・入社後すぐ辞める場合でも、期間の定めのない雇用であれば、民法627条により退職の申入れから2週間で雇用は終了します。就業規則の申出期限もあわせて確認してください</li>
              <li>・失業保険（基本手当）は、原則として離職前2年間に被保険者期間が通算12か月以上必要です。前職の期間を通算できるかどうかで、受給できるかが変わります</li>
              <li>・自己都合退職の給付制限は、2025年4月1日以降の離職で原則1か月です。5年間に2回以上、自己都合離職で受給資格の決定を受けている場合は3か月になります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、「短期離職 転職」「転職後すぐ辞める」で調べている方に向けて、短期離職がどの程度あるのかを厚生労働省の統計で確認し、入社後すぐ辞める場合の退職の手続きと雇用保険の扱いを法令に沿って整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接での退職理由の伝え方や例文は<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間中の転職</Link>と<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>、転職回数が多い場合の職務経歴書の書き方は<Link href="/knowledge/job-change-count/" className="text-blue-600 hover:underline">転職回数が多い場合の対策</Link>と<Link href="/knowledge/job-hopping/" className="text-blue-600 hover:underline">転職回数が多いエンジニアの見せ方</Link>でご説明しています。本記事では、これらのページで扱っていない統計と手続きを中心にまとめています。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "厚生労働省 新規学卒就職者の離職状況（令和5年3月卒業者）",
            "厚生労働省 令和7年雇用動向調査",
            "厚生労働省 令和7年転職者実態調査（個人票）",
            "雇用保険法・民法・労働基準法（e-Gov 法令API v2で現行条文を確認）",
            "ハローワーク 基本手当について",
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

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計で見る短期離職：転職者の19.0％は前職1年未満</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年転職者実態調査（個人調査、有効回答7,310人）によると、転職者のうち、直前の勤め先での通算勤務期間が「6か月未満」は8.2％、「6か月以上1年未満」は10.8％で、あわせて19.0％が勤続1年未満で前職を離れています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">6か月未満</th><th className="border border-slate-200 px-3 py-2 text-right">6か月以上1年未満</th><th className="border border-slate-200 px-3 py-2 text-right">1年未満の合計</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転職者全体</td><td className="border border-slate-200 px-3 py-2 text-right">8.2％</td><td className="border border-slate-200 px-3 py-2 text-right">10.8％</td><td className="border border-slate-200 px-3 py-2 text-right">19.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直前の職種：専門的・技術的な仕事</td><td className="border border-slate-200 px-3 py-2 text-right">6.3％</td><td className="border border-slate-200 px-3 py-2 text-right">9.5％</td><td className="border border-slate-200 px-3 py-2 text-right">15.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直前の就業形態：正社員</td><td className="border border-slate-200 px-3 py-2 text-right">6.2％</td><td className="border border-slate-200 px-3 py-2 text-right">8.1％</td><td className="border border-slate-200 px-3 py-2 text-right">14.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">25〜29歳</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td><td className="border border-slate-200 px-3 py-2 text-right">12.1％</td><td className="border border-slate-200 px-3 py-2 text-right">18.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜34歳</td><td className="border border-slate-200 px-3 py-2 text-right">13.3％</td><td className="border border-slate-200 px-3 py-2 text-right">12.4％</td><td className="border border-slate-200 px-3 py-2 text-right">25.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">3.4％</td><td className="border border-slate-200 px-3 py-2 text-right">8.3％</td><td className="border border-slate-200 px-3 py-2 text-right">11.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">4.1％</td><td className="border border-slate-200 px-3 py-2 text-right">9.1％</td><td className="border border-slate-200 px-3 py-2 text-right">13.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">5.7％</td><td className="border border-slate-200 px-3 py-2 text-right">8.4％</td><td className="border border-slate-200 px-3 py-2 text-right">14.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：令和7年転職者実態調査（個人票）第14表。「1年未満の合計」は2つの区分を当サイトで合計した値です。ここでの転職者は、令和6年10月1日から令和7年9月30日に雇用された一般労働者のうち、雇用される前の1年間に他企業での雇用経験がある方です（同調査の概要）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜34歳の25.7％は他の年齢階級より高い値ですが、標本調査のため年齢階級別の値は振れが大きい可能性があります。30代・40代の転職者でも、おおむね7〜8人に1人以上が前職を1年未満で離れていると読むのが目安です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">新卒入社の3年以内離職率（大卒）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「新規学卒就職者の離職状況」（令和8年10月発表）では、令和5年3月に大学を卒業して就職した方の就職後3年以内の離職率は31.2％です。内訳は1年目11.0％、2年目10.9％、3年目9.3％で、前年の令和4年3月卒（33.8％）より2.6ポイント低くなっています。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業は短期離職の割合が産業計の約半分（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアが多く働く情報通信業について、2つの統計で産業計と比べました。どちらの統計でも、情報通信業は短期離職の割合が産業計より低い結果です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">産業計</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">離職者のうち勤続1年未満の割合（就業形態計）</td><td className="border border-slate-200 px-3 py-2 text-right">28.7％</td><td className="border border-slate-200 px-3 py-2 text-right">14.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同（一般労働者）</td><td className="border border-slate-200 px-3 py-2 text-right">21.0％</td><td className="border border-slate-200 px-3 py-2 text-right">12.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同（一般労働者・期間の定めなし）</td><td className="border border-slate-200 px-3 py-2 text-right">17.2％</td><td className="border border-slate-200 px-3 py-2 text-right">8.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">離職者のうち勤続6か月未満の割合（就業形態計）</td><td className="border border-slate-200 px-3 py-2 text-right">17.2％</td><td className="border border-slate-200 px-3 py-2 text-right">7.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大卒新卒の就職後1年以内の離職率（令和5年3月卒）</td><td className="border border-slate-200 px-3 py-2 text-right">10.9％</td><td className="border border-slate-200 px-3 py-2 text-right">7.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大卒新卒の就職後3年以内の離職率（令和5年3月卒）</td><td className="border border-slate-200 px-3 py-2 text-right">31.2％</td><td className="border border-slate-200 px-3 py-2 text-right">25.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">参考：年間の離職率（令和7年、就業形態計）</td><td className="border border-slate-200 px-3 py-2 text-right">13.7％</td><td className="border border-slate-200 px-3 py-2 text-right">10.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月18日）。上の4行は令和7年雇用動向調査 年計 第33表の離職者数（千人）から算出しました。例：情報通信業は離職者194.0千人のうち6か月未満14.9千人と6か月以上1年未満13.5千人の計28.4千人で14.6％、産業計は7,052.6千人のうち2,022.7千人で28.7％です。新卒の2行は「新規大学卒業就職者の産業別離職状況」の人数から算出しました（情報通信業：就職者53,587人、1年目までの離職者3,837人、3年目までの離職者13,664人。産業計：456,908人、49,928人、142,415人）。最下行は同調査の概況（産業別の入職率・離職率）の値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業の大卒新卒の3年以内離職率は、令和4年3月卒の27.2％（当サイト算出：就職者50,819人、離職者13,833人）から令和5年3月卒の25.5％に下がっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業は、他の産業に比べて短期離職が少ない業界といえます。そのため、IT企業の選考では1年未満の在籍が書類上で目立ちやすい可能性があります。在籍期間を隠さず、退職の経緯と次の職場で確認したことを短く説明できるよう準備しておくことをおすすめします。説明の例文は<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間中の転職</Link>に掲載しています。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社後すぐ辞めるときの法律上のルール</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「転職後すぐ辞めたい」と考えたときに、まず確認したい法令の規定は次のとおりです。いずれも2026年12月18日時点の条文を e-Gov 法令API で確認しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">規定</th><th className="border border-slate-200 px-3 py-2 text-left">短期離職での意味</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">退職の申入れ</td><td className="border border-slate-200 px-3 py-2">民法627条1項：期間の定めのない雇用は、解約の申入れの日から2週間を経過すると終了</td><td className="border border-slate-200 px-3 py-2">入社直後や試用期間中でも、期間の定めのない雇用であれば同じ扱いです</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社からの解雇予告</td><td className="border border-slate-200 px-3 py-2">労働基準法21条：試用期間中の者は、14日を超えて引き続き使用されると解雇予告（20条）の対象</td><td className="border border-slate-200 px-3 py-2">入社から14日を超えると、試用期間中でも会社は予告などの手続きが必要です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年次有給休暇</td><td className="border border-slate-200 px-3 py-2">労働基準法39条1項：雇入れから6か月継続勤務し、全労働日の8割以上出勤で10労働日</td><td className="border border-slate-200 px-3 py-2">入社6か月未満で退職する場合、法定の年次有給休暇はまだ付与されていないのが通常です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本手当の受給資格</td><td className="border border-slate-200 px-3 py-2">雇用保険法13条：離職前2年間に被保険者期間が通算12か月以上（特定受給資格者・特定理由離職者は離職前1年間に6か月以上）</td><td className="border border-slate-200 px-3 py-2">次の節で詳しくご説明します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            就業規則で、民法より長い退職の申出期限（例：1か月前）を定めている会社もあります。引き継ぎや最終出社日の調整を円滑に進めるためにも、就業規則の規定を確認したうえで申し出るのが安全です。期間の定めのある雇用（契約社員など）は扱いが異なるため、契約書をご確認ください。退職の切り出し方と引き継ぎは<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">退職の伝え方</Link>、引き止めへの対応は<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            在籍期間が短くても、健康保険・厚生年金の資格喪失や、源泉徴収票・雇用保険被保険者証などの書類の受け取りは通常の退職と同じです。退職後の手続きは<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>をご覧ください。
          </p>
        </section>

        <section id="insurance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社後すぐ辞めた場合の失業保険（基本手当）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            短期離職で特に影響が大きいのが、雇用保険の基本手当（いわゆる失業保険）です。雇用保険法13条1項により、原則として離職の日以前2年間に、被保険者期間が通算して12か月以上必要です。倒産・解雇などの特定受給資格者と、契約の雇止めなどやむを得ない理由による特定理由離職者は、離職の日以前1年間に6か月以上で受給資格を満たします（同条2項）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            被保険者期間は、離職日から1か月ごとに区切った期間のうち、賃金の支払の基礎となった日数が11日以上、または時間数が80時間以上ある月を1か月として数えます（雇用保険法14条、ハローワーク）。前職の期間も通算できますが、前職を辞めたときに受給資格を得ている場合、それ以前の期間は数えません（同法14条2項1号）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ケース（いずれも自己都合退職）</th><th className="border border-slate-200 px-3 py-2 text-left">離職前2年間の被保険者期間</th><th className="border border-slate-200 px-3 py-2 text-left">受給資格の目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">前職に3年勤務し、間を空けずに転職。基本手当は申請していない。転職先を4か月で退職</td><td className="border border-slate-200 px-3 py-2">前職20か月＋転職先4か月＝24か月</td><td className="border border-slate-200 px-3 py-2">12か月以上のため、受給資格を満たす見込み</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新卒で入社し、8か月で退職</td><td className="border border-slate-200 px-3 py-2">8か月</td><td className="border border-slate-200 px-3 py-2">12か月に満たないため、原則として受給資格なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">前職の離職時に基本手当の受給資格の決定を受けた。その後入社した会社を10か月で退職</td><td className="border border-slate-200 px-3 py-2">10か月（前職の期間は通算しない）</td><td className="border border-slate-200 px-3 py-2">12か月に満たないため、原則として受給資格なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">前職を辞めて1年6か月後に入社し、6か月で退職</td><td className="border border-slate-200 px-3 py-2">6か月（前職の期間は2年の範囲外）</td><td className="border border-slate-200 px-3 py-2">12か月に満たないため、原則として受給資格なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成の計算例です。各月に賃金の支払の基礎となった日数が11日以上ある前提です。実際の判定は、離職票をもとにハローワークが行います。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            自己都合退職の給付制限は、雇用保険法33条で「1か月以上3か月以内で公共職業安定所長の定める期間」とされています。厚生労働省の資料（鹿児島労働局掲載）では、離職日が2025年4月1日以降の場合は原則1か月です。ただし、離職日からさかのぼって5年間に2回以上、正当な理由のない自己都合離職で受給資格の決定を受けている場合は3か月となります。短期離職を繰り返すと、給付制限が長くなる点にご注意ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">転職者のうち失業手当を受け取った人は19.4％</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">離職期間なし</th><th className="border border-slate-200 px-3 py-2 text-right">離職期間あり：失業手当を受給</th><th className="border border-slate-200 px-3 py-2 text-right">離職期間あり：受給しなかった</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転職者全体</td><td className="border border-slate-200 px-3 py-2 text-right">24.0％</td><td className="border border-slate-200 px-3 py-2 text-right">19.4％</td><td className="border border-slate-200 px-3 py-2 text-right">53.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直前の勤め先が情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">36.4％</td><td className="border border-slate-200 px-3 py-2 text-right">14.4％</td><td className="border border-slate-200 px-3 py-2 text-right">46.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜34歳</td><td className="border border-slate-200 px-3 py-2 text-right">25.0％</td><td className="border border-slate-200 px-3 py-2 text-right">16.7％</td><td className="border border-slate-200 px-3 py-2 text-right">56.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">25.1％</td><td className="border border-slate-200 px-3 py-2 text-right">13.7％</td><td className="border border-slate-200 px-3 py-2 text-right">59.6％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：令和7年転職者実態調査（個人票）第28表。離職期間の有無が不明の方などがいるため、合計は100％になりません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業から転職した方は、離職期間を置かずに次の会社に移った割合が36.4％と、全体（24.0％）より高い結果です。短期離職の場合は受給資格を満たさないこともあるため、可能であれば在職中に次の勤め先を決めておくと、収入の空白を避けやすくなります。受給手続きの流れは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の受給と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">短期離職の前に確認したい4つのこと</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>辞めたい理由が、異動や配置換えで解消できないか</strong>：業務内容や技術スタックの相違が理由であれば、社内での調整で解決する場合があります。</li>
            <li><strong>退職の申出期限と最終出社日</strong>：民法627条の2週間と、就業規則の申出期限の両方を確認します。</li>
            <li><strong>雇用保険の被保険者期間</strong>：前職と通算して12か月以上あるか、前職の離職時に受給資格の決定を受けていないかを確認します。</li>
            <li><strong>次の勤め先の見込み</strong>：在職中に選考を進めるか、離職後に進めるかを決めます。離職期間がある場合は、健康保険と年金の切り替えが必要です（<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国民健康保険の選び方</Link>）。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            短期間の在籍であっても、雇用保険の被保険者記録などに在籍の事実は残ります。履歴書・職務経歴書では在籍期間を事実どおりに記載してください。経歴を偽った場合のリスクは<Link href="/knowledge/career-history-falsification/" className="text-blue-600 hover:underline">職歴ロンダリングと経歴詐称のリスク</Link>でご説明しています。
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
            <li>厚生労働省「新規学卒就職者の離職状況」（令和5年3月卒業者、令和8年10月発表分）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000137940.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000137940.html</a></li>
            <li>厚生労働省「新規学校卒業就職者の在職期間別離職状況」（表）：<a href="https://www.mhlw.go.jp/content/11800000/001318985.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11800000/001318985.pdf</a></li>
            <li>厚生労働省「新規大学卒業就職者の産業別離職状況」（表）：<a href="https://www.mhlw.go.jp/content/11800000/001319024.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11800000/001319024.pdf</a></li>
            <li>厚生労働省「令和7年雇用動向調査結果の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf</a></li>
            <li>e-Stat 令和7年雇用動向調査 年計 第33表（産業・企業規模・性・就業形態・雇用形態・勤続期間別 離職者数）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040490232&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040490232&fileKind=4</a></li>
            <li>厚生労働省「令和7年転職者実態調査の概況」調査の概要：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf</a></li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第14表（直前の勤め先の通算勤務期間階級別転職者割合）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505224&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505224&fileKind=4</a></li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第28表（離職期間の有無・失業手当受給の有無別転職者割合）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505238&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505238&fileKind=4</a></li>
            <li>e-Gov 法令検索「雇用保険法」第13条・第14条・第33条：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>e-Gov 法令検索「民法」第627条：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>e-Gov 法令検索「労働基準法」第21条・第39条：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>ハローワークインターネットサービス「基本手当について」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html</a></li>
            <li>鹿児島労働局「『雇用保険の失業等給付受給資格者のしおり』の変更について」：<a href="https://jsite.mhlw.go.jp/kagoshima-roudoukyoku/content/contents/2025-0417-2_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/kagoshima-roudoukyoku/content/contents/2025-0417-2_2.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "試用期間中の転職", href: "/knowledge/probation/" },
              { name: "転職回数が多い場合の対策", href: "/knowledge/job-change-count/" },
              { name: "転職回数が多いエンジニアの見せ方", href: "/knowledge/job-hopping/" },
              { name: "退職理由の伝え方", href: "/knowledge/resignation-reason/" },
              { name: "早期退職の理由の伝え方", href: "/knowledge/early-retirement-reason/" },
              { name: "失業保険の受給と転職", href: "/knowledge/unemployment-insurance/" },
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
