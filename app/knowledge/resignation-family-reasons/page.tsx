import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "退職理由が家庭の事情のときの伝え方｜介護・育児・配偶者の転勤の文例と失業保険の扱い【2026年】";
const DESCRIPTION =
  "退職理由が家庭の事情の場合の伝え方を、退職届・上司への説明・面接の文例で整理しました。介護・育児・配偶者の転勤などで退職した場合の雇用保険の扱いと、家庭の事情で離職した人の割合も公的統計で確認しています。";
const URL = "/knowledge/resignation-family-reasons/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "data", label: "家庭の事情で離職する人の割合" },
  { id: "insurance", label: "家庭の事情の種類と雇用保険の扱い" },
  { id: "before", label: "退職を決める前に使える制度" },
  { id: "company", label: "会社への伝え方と文例" },
  { id: "interview", label: "面接での伝え方と文例" },
  { id: "caution", label: "実際の理由が家庭の事情ではない場合" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職理由を「家庭の事情」とだけ伝えてもよいですか？",
    a: "差し支えありません。退職の理由を会社に詳しく説明する義務は、法律に定められていません。期間の定めのない雇用では、民法第627条により、退職の申入れから2週間で契約が終了します。就業規則に申出の時期の定めがある場合は、あわせてご確認ください。",
  },
  {
    q: "家庭の事情で退職すると、失業保険はすぐに受け取れますか？",
    a: "父母の介護や配偶者の転勤などで特定理由離職者と認められた場合は、7日間の待期の後に給付制限がありません。該当するかどうかはハローワークが書類などを確認して判断します。すぐに働けない場合は基本手当を受け取れないため、受給期間の延長をご検討ください。",
  },
  {
    q: "退職届には「家庭の事情」と「一身上の都合」のどちらを書きますか？",
    a: "どちらでも問題ありません。具体的な事情を社内に残したくない場合は「一身上の都合により」と書くと簡潔です。雇用保険の離職理由は、退職届の文言だけでなく、実際の事情をもとにハローワークが判断します。",
  },
  {
    q: "面接で家族の病名や家族構成を聞かれたら、答える必要がありますか？",
    a: "答える必要はありません。厚生労働省は、家族の職業・健康・病歴などの把握を、就職差別につながるおそれがある事項に挙げています。勤務に影響があるかどうかに絞って答える方法があります。",
  },
];

export default function ResignationFamilyReasonsPage() {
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
          { name: "退職理由が家庭の事情の場合" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">退職理由が家庭の事情のときの伝え方｜介護・育児・配偶者の転勤の文例と失業保険の扱い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】退職理由が「家庭の事情」の場合の伝え方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>会社への説明は「家庭の事情により」で足り、法律上、詳しい内容を説明する義務は定められていません。ただし、介護・育児・配偶者の転勤などによる退職は、雇用保険で「特定理由離職者」に当たる場合があるため、離職票の離職理由を確認することをおすすめします。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・退職届は「一身上の都合により」または「家庭の事情により」と書くのが簡潔です。期間の定めのない雇用では、退職の申入れから2週間で契約が終了します（民法第627条）</li>
              <li>・特定理由離職者に当たると、自己都合退職の給付制限がなく、離職前1年間に6か月の被保険者期間があれば基本手当の受給資格を得られます</li>
              <li>・面接では、事情が落ち着いているか、勤務に制約があるかを伝えると、採用側が働き方を判断しやすくなります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            介護や育児、配偶者の転勤などを理由に退職する場合、会社・ハローワーク・転職先の面接官では、確認したい内容が異なります。本記事では、相手ごとの伝え方と、家庭の事情の種類ごとの雇用保険の扱いを整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事への不満など、ほかの理由も含めた伝え方は<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "ハローワークインターネットサービス 特定受給資格者及び特定理由離職者の範囲の概要・雇用継続給付",
            "厚生労働省 令和7年転職者実態調査（個人票）第20表",
            "厚生労働省 令和7年雇用動向調査結果の概要 表5",
            "民法・雇用保険法・育児介護休業法（e-Gov 法令検索）",
            "厚生労働省 公正採用選考特設サイト",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">家庭の事情で離職する人の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年転職者実態調査」では、自己都合で離職した転職者に、離職の具体的な理由を3つまでの複数回答で尋ねています。家庭に関係する3項目を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">結婚・出産・育児のため</th><th className="border border-slate-200 px-3 py-2 text-right">介護・看護のため</th><th className="border border-slate-200 px-3 py-2 text-right">家族の転職・転居のため</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td><td className="border border-slate-200 px-3 py-2 text-right">2.4％</td><td className="border border-slate-200 px-3 py-2 text-right">4.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜34歳</td><td className="border border-slate-200 px-3 py-2 text-right">11.2％</td><td className="border border-slate-200 px-3 py-2 text-right">1.6％</td><td className="border border-slate-200 px-3 py-2 text-right">4.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">11.4％</td><td className="border border-slate-200 px-3 py-2 text-right">1.1％</td><td className="border border-slate-200 px-3 py-2 text-right">6.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">5.2％</td><td className="border border-slate-200 px-3 py-2 text-right">3.7％</td><td className="border border-slate-200 px-3 py-2 text-right">3.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">2.6％</td><td className="border border-slate-200 px-3 py-2 text-right">1.4％</td><td className="border border-slate-200 px-3 py-2 text-right">5.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50〜54歳</td><td className="border border-slate-200 px-3 py-2 text-right">1.3％</td><td className="border border-slate-200 px-3 py-2 text-right">4.2％</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">直前の勤め先が情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">4.0％</td><td className="border border-slate-200 px-3 py-2 text-right">3.1％</td><td className="border border-slate-200 px-3 py-2 text-right">0.6％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第20表（男女計・構成比1）から当サイトが抜粋（2026年12月17日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30代では結婚・出産・育児、40代以降では介護・看護と家族の転居の割合が相対的に高くなります。直前の勤め先が情報通信業の人では、家族の転職・転居を理由に挙げた割合が0.6％と全体の4.4％より低くなっています。理由は調査に示されていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「令和7年雇用動向調査」で離職理由を1つに絞った割合を見ると、介護・看護は男性0.8％、女性1.0％です。55〜59歳では男性3.8％、女性4.0％に上がります。家庭の事情による離職は多数派ではないものの、年齢によっては珍しい理由ではありません。
          </p>
        </section>

        <section id="insurance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">家庭の事情の種類と雇用保険の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            正当な理由のある自己都合退職は、雇用保険で「特定理由離職者」として扱われます。ハローワークが示している範囲のうち、家庭に関係するものは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">事情</th><th className="border border-slate-200 px-3 py-2 text-left">特定理由離職者の範囲の記載（要約）</th><th className="border border-slate-200 px-3 py-2 text-left">退職前に確認したい制度</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">親の介護・扶養</td><td className="border border-slate-200 px-3 py-2">父母の死亡・疾病・負傷等により扶養するため、または常時看護を必要とする親族の疾病・負傷等のために離職を余儀なくされた場合</td><td className="border border-slate-200 px-3 py-2">介護休業（対象家族1人につき通算93日・3回まで）、介護休暇（年5日、2人以上は年10日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">妊娠・出産・育児</td><td className="border border-slate-200 px-3 py-2">妊娠、出産、育児等により離職し、受給期間の延長措置を受けた場合</td><td className="border border-slate-200 px-3 py-2">育児休業、子の看護等休暇（小学校3年生修了まで、年5日、2人以上は年10日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者の転勤</td><td className="border border-slate-200 px-3 py-2">配偶者の転勤・出向・再就職に伴う別居を避けるために、通勤が不可能または困難となった場合</td><td className="border border-slate-200 px-3 py-2">勤務地の変更、テレワークの可否</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">結婚による転居</td><td className="border border-slate-200 px-3 py-2">結婚に伴う住所の変更により、通勤が不可能または困難となった場合</td><td className="border border-slate-200 px-3 py-2">勤務地の変更、テレワークの可否</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">家族との別居の解消</td><td className="border border-slate-200 px-3 py-2">配偶者または扶養すべき親族との別居生活を続けることが困難となった場合</td><td className="border border-slate-200 px-3 py-2">勤務地の変更、テレワークの可否</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」</a>、育児・介護休業法第11条・第16条の2・第16条の5。当サイト作成（2026年12月17日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の表に当てはまるかどうかは、ハローワークが個別の事情と証明書類を確認して判断します。「家庭の事情」と申し出ただけで認められるものではないため、診断書、介護の状況がわかる書類、配偶者の転勤辞令の写し、住民票などを保管しておくと説明しやすくなります。必要な書類は事情によって異なるため、住所を管轄するハローワークにご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">一般の自己都合退職との違い</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">正当な理由のない自己都合退職</th><th className="border border-slate-200 px-3 py-2 text-left">特定理由離職者（正当な理由のある自己都合退職）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">受給資格に必要な被保険者期間</td><td className="border border-slate-200 px-3 py-2">離職前2年間に通算12か月以上</td><td className="border border-slate-200 px-3 py-2">離職前1年間に通算6か月以上でも可</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7日間の待期の後の給付制限</td><td className="border border-slate-200 px-3 py-2">原則1か月</td><td className="border border-slate-200 px-3 py-2">なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：雇用保険法第13条・第33条、厚生労働省の給付制限に関する案内。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児や介護ですぐに働けない間は、基本手当を受け取れません。受給期間を延長する手続きがありますので、<Link href="/knowledge/unemployment-insurance-extension/" className="text-blue-600 hover:underline">失業保険の受給期間延長</Link>をご確認ください。給付制限の回数による違いは<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>に記載しています。
          </p>
        </section>

        <section id="before" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職を決める前に使える制度</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            介護が理由の場合は、退職の前に介護休業の利用を検討できます。育児・介護休業法では、要介護状態にある対象家族1人につき、通算93日まで、3回に分けて介護休業を取得できます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険の被保険者で要件を満たす場合は、介護休業給付金が支給されます。支給額は原則として「休業開始時賃金日額×支給日数×67％」で、1か月当たりの上限は36万6,222円です（毎年8月1日に変更。2026年12月17日確認）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            介護休業は、家族の介護を本人がすべて担うための期間としては短く、介護サービスの手配や分担の調整に充てる期間と考えると計画を立てやすくなります。休業後の働き方は、<Link href="/purpose/remote-full/" className="text-blue-600 hover:underline">フルリモート求人の探し方</Link>や<Link href="/purpose/short-hours/" className="text-blue-600 hover:underline">短時間勤務ができる企業への転職</Link>も選択肢です。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社への伝え方と文例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            以下の文例は当サイトが作成したものです。実際の事情に合わせて変更してください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">退職届</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            このたび、家庭の事情により、2027年2月28日をもって退職いたします。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            「一身上の都合により」と書いても問題ありません。離職票の離職理由は、退職届の文言だけで決まるものではなく、本人も異議の有無を記入できます。特定理由離職者に当たると考える場合は、ハローワークの窓口で事情をお伝えください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">上司への説明（親の介護）</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            親の介護が必要になり、実家の近くへ転居することになりました。勤務を続ける方法も検討しましたが、2月末で退職させていただきたいと考えております。引き継ぎは1月中に資料をまとめ、2月に後任の方へご説明する予定です。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">上司への説明（配偶者の転勤）</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            配偶者の転勤に伴い、3月に転居することになりました。通勤が難しくなるため、2月末での退職を希望しております。担当している開発の引き継ぎ計画を、今週中にお送りいたします。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            詳しい事情を話したくない場合は、「家庭の事情のため、詳細は控えさせてください」と伝えて差し支えありません。リモート勤務や異動で続けられる場合は会社から提案を受けることがあるため、受け入れられるかどうかを事前に決めておくと、話が長引きにくくなります。
          </p>
        </section>

        <section id="interview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接での伝え方と文例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接官が確認したいのは、家庭の内容そのものではなく、入社後に安定して働けるかどうかです。「退職の理由」「現在の状況」「勤務上の条件」の3点に分けると、簡潔に説明できます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">介護が落ち着いた場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            親の介護のため、前職を退職しました。現在は介護サービスの利用が決まり、通常の勤務が可能です。離職中も学習を続けており、前職のインフラ運用の経験を御社の基盤チームで生かしたいと考えております。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">勤務に条件がある場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            配偶者の転勤に伴い、前職を退職しました。新しい住居での生活が整い、フルタイムで勤務できます。月に1回ほど通院の付き添いがあり、その日は半日の休暇を取得する見込みです。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            勤務の条件を伏せて入社すると、入社後に調整が難しくなることがあります。残業や出社日数に制約がある場合は、内定を承諾する前に伝えることをおすすめします。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">家族について詳しく聞かれた場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の公正採用選考特設サイトでは、家族の職業・続柄・健康・病歴・地位・学歴・収入などを把握することを、就職差別につながるおそれがある14事項の1つに挙げています。病名や家族構成まで答える必要はなく、「勤務への影響はありません」と業務に関する範囲で答える方法があります。答えにくい質問への対応は<Link href="/knowledge/interview-health-condition/" className="text-blue-600 hover:underline">面接で健康状態を聞かれた場合</Link>も参考になります。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実際の理由が家庭の事情ではない場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            人間関係や待遇が本当の理由である場合に「家庭の事情」と説明すると、面接で状況を尋ねられたときに説明が食い違うおそれがあります。ハローワークに事実と異なる離職理由を申告することも避けてください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社に不満を伝えたくない場合は、「一身上の都合により」とだけ述べれば、事実と異なる説明をせずに済みます。面接では、次の職場で実現したいことを中心に話すと、一貫した説明になります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
            <li>ハローワークインターネットサービス「雇用継続給付」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_continue.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_continue.html</a></li>
            <li>e-Stat「令和7年転職者実態調査（個人票）第20表」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505230" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505230</a></li>
            <li>厚生労働省「令和7年雇用動向調査 転職入職者の状況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-03.pdf</a></li>
            <li>e-Gov 法令検索「民法」：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>e-Gov 法令検索「雇用保険法」：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>e-Gov 法令検索「育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律」：<a href="https://laws.e-gov.go.jp/law/403AC0000000076" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/403AC0000000076</a></li>
            <li>厚生労働省 公正採用選考特設サイト「採用選考時に配慮すべき事項」：<a href="https://kouseisaiyou.mhlw.go.jp/consider.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/consider.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職理由の伝え方", href: "/knowledge/resignation-reason/" },
              { name: "失業保険の受給期間延長", href: "/knowledge/unemployment-insurance-extension/" },
              { name: "家庭と両立する転職", href: "/knowledge/family/" },
              { name: "経歴の空白期間の説明方法", href: "/knowledge/career-gap/" },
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
