import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "妊娠中の転職はできる？産休・育休・給付金の条件を入社時期別に整理【2026年】";
const DESCRIPTION =
  "妊娠中の転職を禁止する法律はありませんが、育休や給付金の条件は入社の時期によって変わります。入社週数別の早見表と、産休・出産手当金・育休・育児休業給付金の勤続要件、選考で妊娠を伝えるときの考え方を条文で整理します。";
const URL = "/knowledge/job-change-while-pregnant/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "system", label: "産休・育休・給付金と勤続期間の条件" },
  { id: "table", label: "入社した週数別の早見表" },
  { id: "benefit", label: "育児休業給付金と出産手当金の注意点" },
  { id: "tell", label: "選考で妊娠を伝えるべきか" },
  { id: "judge", label: "妊娠中に転職するか、出産後にするかの判断" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "妊娠中に転職すると、産休は取れますか？",
    a: "取れます。労働基準法第65条の産前産後休業に、勤続期間の条件はありません。産前休業は本人の請求により、産後休業は原則として請求がなくても適用されます。",
  },
  {
    q: "入社してすぐに産休に入ると、出産手当金はもらえますか？",
    a: "転職先の健康保険の被保険者であれば、在職中の受給に加入期間の条件はありません。ただし、加入から12か月に満たない場合は、支給額の計算方法が変わります。",
  },
  {
    q: "妊娠を理由に内定を取り消されることはありますか？",
    a: "内定の取消しは、労働契約が成立していると認められるかなど、個別の事情によって扱いが変わります。妊娠を理由に取り消された場合は、都道府県労働局の雇用環境・均等部（室）や弁護士に相談することをおすすめします。",
  },
  {
    q: "妊娠中に転職活動をする場合、いつ始めるとよいですか？",
    a: "体調には個人差があるため、一律の時期はありません。制度の面では、入社が早いほど勤続期間が長くなります。応募から入社までの期間も考え、体調が安定している時期に進めることになります。",
  },
  {
    q: "妊娠中の転職に転職エージェントは使えますか？",
    a: "利用できます。育休の労使協定や入社1年未満の取得実績など、本人から聞きにくい点の確認を依頼できます。希望する働き方と出産予定日は、担当者に伝えておくと求人を絞りやすくなります。",
  },
];

export default function JobChangeWhilePregnantPage() {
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
          { name: "妊娠中の転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">妊娠中の転職はできる？産休・育休・給付金の条件を入社時期別に整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】妊娠中の転職についての結論</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>妊娠中でも転職はできます。産休と出産手当金は、入社して間もない場合も対象です。一方、育休は、入社1年未満の方を労使協定で対象外としている会社では、希望する時期に取得できないことがあります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・妊娠してから入社した場合、産後休業が終わる時点で勤続1年に達することは、出産予定日どおりであればありません</li>
              <li>・育児休業給付金には「休業開始前2年間に12か月」の要件があり、前職の期間を通算できるかどうかが重要になります</li>
              <li>・退職後に出産手当金を受け続けるには、1年以上の被保険者期間などの条件があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、2026年12月30日時点の法令をもとにした一般的な整理です。体調や働き方の制限については主治医に、給付については加入先の健康保険とハローワークにご確認ください。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "労働基準法・男女雇用機会均等法・育児・介護休業法・雇用保険法・健康保険法の条文（2026年12月30日時点）",
            "厚生労働省「男女雇用機会均等法のあらまし」",
            "入社週数別の早見表は、当サイトが算出しました。",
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

        <section id="system" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">産休・育休・給付金と勤続期間の条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            妊娠・出産に関する制度は、勤続期間の条件があるものとないものに分かれます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">制度</th><th className="border border-slate-200 px-3 py-2 text-left">入社後の勤続期間の条件</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">産前産後休業（産休）</td><td className="border border-slate-200 px-3 py-2">なし。産前は出産予定日の6週間前（多胎妊娠は14週間前）から、請求により取得できます</td><td className="border border-slate-200 px-3 py-2">労働基準法第65条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">軽易な業務への転換、時間外・休日・深夜の労働の制限</td><td className="border border-slate-200 px-3 py-2">なし。請求により適用されます</td><td className="border border-slate-200 px-3 py-2">労働基準法第65条・第66条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康診査などを受ける時間の確保</td><td className="border border-slate-200 px-3 py-2">なし。会社に措置が義務付けられています</td><td className="border border-slate-200 px-3 py-2">男女雇用機会均等法第17条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出産手当金</td><td className="border border-slate-200 px-3 py-2">在職中に受ける場合、受給そのものに期間の条件はありません。健康保険の被保険者であることが必要です</td><td className="border border-slate-200 px-3 py-2">健康保険法第102条</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">育児休業（育休）</td><td className="border border-slate-200 px-3 py-2">労使協定がある会社では、入社1年未満の方が対象外になることがあります</td><td className="border border-slate-200 px-3 py-2">育児・介護休業法第6条</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">育児休業給付金</td><td className="border border-slate-200 px-3 py-2">休業開始前の2年間に、雇用保険の被保険者期間が12か月以上必要です。前職の期間を通算できる場合があります</td><td className="border border-slate-200 px-3 py-2">雇用保険法第61条の7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">有給休暇</td><td className="border border-slate-200 px-3 py-2">入社から6か月の継続勤務と、8割以上の出勤が必要です</td><td className="border border-slate-200 px-3 py-2">労働基準法第39条</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各法律の条文（e-Gov法令検索、2026年12月30日時点）。有期雇用の方の育休には、子が1歳6か月になるまでに契約が満了することが明らかでないことという条件もあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            産休の期間や出産手当金の計算方法は、<Link href="/knowledge/maternity-leave-law/" className="text-blue-600 hover:underline">産休の法律</Link>で詳しく説明しています。
          </p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社した週数別の早見表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            妊娠何週で入社すると、産休や勤続1年の時期がどうなるかを当サイトで計算しました。労使協定で入社1年未満の方を育休の対象外としている会社に入社した場合の例です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">入社した時期</th><th className="border border-slate-200 px-3 py-2 text-right">産前休業を開始できるまで</th><th className="border border-slate-200 px-3 py-2 text-right">出産予定日まで</th><th className="border border-slate-200 px-3 py-2 text-right">勤続1年に達する時期</th><th className="border border-slate-200 px-3 py-2 text-right">産後休業の終了から勤続1年まで</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">妊娠8週</td><td className="border border-slate-200 px-3 py-2 text-right">182日</td><td className="border border-slate-200 px-3 py-2 text-right">224日</td><td className="border border-slate-200 px-3 py-2 text-right">出産の141日後</td><td className="border border-slate-200 px-3 py-2 text-right">84日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">妊娠12週</td><td className="border border-slate-200 px-3 py-2 text-right">154日</td><td className="border border-slate-200 px-3 py-2 text-right">196日</td><td className="border border-slate-200 px-3 py-2 text-right">出産の169日後</td><td className="border border-slate-200 px-3 py-2 text-right">112日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">妊娠16週</td><td className="border border-slate-200 px-3 py-2 text-right">126日</td><td className="border border-slate-200 px-3 py-2 text-right">168日</td><td className="border border-slate-200 px-3 py-2 text-right">出産の197日後</td><td className="border border-slate-200 px-3 py-2 text-right">140日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">妊娠20週</td><td className="border border-slate-200 px-3 py-2 text-right">98日</td><td className="border border-slate-200 px-3 py-2 text-right">140日</td><td className="border border-slate-200 px-3 py-2 text-right">出産の225日後</td><td className="border border-slate-200 px-3 py-2 text-right">168日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">妊娠24週</td><td className="border border-slate-200 px-3 py-2 text-right">70日</td><td className="border border-slate-200 px-3 py-2 text-right">112日</td><td className="border border-slate-200 px-3 py-2 text-right">出産の253日後</td><td className="border border-slate-200 px-3 py-2 text-right">196日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">妊娠28週</td><td className="border border-slate-200 px-3 py-2 text-right">42日</td><td className="border border-slate-200 px-3 py-2 text-right">84日</td><td className="border border-slate-200 px-3 py-2 text-right">出産の281日後</td><td className="border border-slate-200 px-3 py-2 text-right">224日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">計算の前提：出産予定日を妊娠40週0日とし、各週の0日目に入社して、予定日に出産した場合。産前休業は予定日の42日前から、産後休業は出産の翌日から56日間、勤続1年は入社日の365日後としました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この表から、次の2点が分かります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>産後休業のあとに空白が生じる</strong>：労使協定で対象外となる場合、産後休業の終了から勤続1年まで、妊娠8週の入社で84日、妊娠28週の入社では224日あります。この間は、復職する、会社独自の休業制度を使う、配偶者が育休を取るなどの検討が必要です。</li>
            <li><strong>産前休業までに有給休暇が付与されないことがある</strong>：法律どおり入社の6か月後（約182日後）に付与される会社では、妊娠8週より後に入社すると、付与日が産前休業を開始できる日より後になります。通院や体調不良で休む日の扱いを、入社前に確認しておく必要があります。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            入社1年未満かどうかは、休業を始める日ではなく、育休を申し出る時点で判断されます。また、労使協定がない会社や、入社直後から取得を認めている会社では、この空白は生じません。判断時点の詳細は、<Link href="/knowledge/marriage-job-change-timing/" className="text-blue-600 hover:underline">結婚と転職のタイミング</Link>で説明しています。
          </p>
        </section>

        <section id="benefit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育児休業給付金と出産手当金の注意点</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">育児休業給付金は前職の期間を通算できるかを確認する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児休業給付金を受けるには、休業を開始した日の前2年間に、賃金の支払いの基礎となった日数が11日以上ある月などが、通算して12か月以上必要です。産後休業をした方で、この数え方では12か月に満たない場合は、産前休業の開始日などを基準に数える特例があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の間に基本手当（失業保険）の受給資格の決定を受けると、その離職より前の期間は通算されません。入社後の期間だけで12か月を満たす必要が生じるため、妊娠中や出産を予定している時期の転職では影響が大きくなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">退職後の出産手当金には条件がある</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            出産手当金は、健康保険の被保険者が出産のために働かなかった期間に支給されます。退職して被保険者でなくなったあとも受け続けるには、次の両方を満たす必要があります（健康保険法第104条）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>資格を失う日の前日まで、引き続き1年以上被保険者であったこと（任意継続の期間などを除きます）</li>
            <li>資格を失う時点で、出産手当金の支給を受けていること</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職日を先に決めてから転職活動を始めると、給付の条件から外れる場合があります。在職中に、加入している健康保険へ確認することをおすすめします。
          </p>
        </section>

        <section id="tell" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考で妊娠を伝えるべきか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            妊娠していることを応募先に申告するよう義務付ける規定は、今回確認した労働基準法、男女雇用機会均等法、育児・介護休業法の条文には見当たりませんでした。一方、入社後すぐに産休に入る場合、会社は人員の配置を見直す必要があります。伝えずに入社すると、信頼関係に影響することも考えられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">伝える時期</th><th className="border border-slate-200 px-3 py-2 text-left">考えられる利点</th><th className="border border-slate-200 px-3 py-2 text-left">注意点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">応募時・面接</td><td className="border border-slate-200 px-3 py-2">勤務時間、在宅勤務、休業の予定を前提に話し合えます</td><td className="border border-slate-200 px-3 py-2">選考の結果に影響した場合も、不採用の理由は分からないことが多くあります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">内定後、入社を承諾する前</td><td className="border border-slate-200 px-3 py-2">採用の意思が示されたあとに、条件を具体的に確認できます</td><td className="border border-slate-200 px-3 py-2">入社日や担当業務の再調整が必要になることがあります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入社後</td><td className="border border-slate-200 px-3 py-2">安定期に入ってから伝えたいなどの希望に合わせられます</td><td className="border border-slate-200 px-3 py-2">業務の計画や引き継ぎに影響します。体調の配慮も受けにくくなります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。体調への配慮が必要な業務の場合は、早めに伝える方が安全を確保しやすくなります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            法律上の保護は、採用の前と後で異なります。男女雇用機会均等法第9条第3項は、会社が「雇用する」女性労働者について、妊娠や出産を理由とする解雇などの不利益な取扱いを禁止しています。妊娠中と産後1年以内の解雇は、会社が妊娠などを理由とするものでないと証明しない限り、無効です（同条第4項）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            採用選考については、第5条が性別にかかわりなく均等な機会を与えることを定めています。厚生労働省の資料は、面接で子どもが生まれた場合の就労の希望などを女性にだけ質問することを、法違反の例として挙げています。選考での扱いに疑問がある場合は、都道府県労働局の雇用環境・均等部（室）に相談できます。
          </p>
        </section>

        <section id="judge" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">妊娠中に転職するか、出産後にするかの判断</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">検討しやすい選択</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">現在の勤務先で育休の条件を満たしている</td><td className="border border-slate-200 px-3 py-2">産休・育休を取得し、復職の前後に転職を検討する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">長時間労働や重い作業があり、体調への影響が心配</td><td className="border border-slate-200 px-3 py-2">まず軽易な業務への転換や、時間外労働の制限を請求する。改善しない場合に転職を検討する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">契約の満了や会社の都合で、勤務を続けられない</td><td className="border border-slate-200 px-3 py-2">産休・育休の条件を確認しながら、早めに応募を始める</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">応募先が入社1年未満でも育休を認めている</td><td className="border border-slate-200 px-3 py-2">給付金の通算条件も満たせる場合は、妊娠中の転職も選択肢になる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            応募先には、育休に関する労使協定の有無、入社1年未満の方の取得実績、在宅勤務の利用条件を確認します。出産後の転職で注意する点は、<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「労働基準法」：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov法令検索「男女雇用機会均等法」：<a href="https://laws.e-gov.go.jp/law/347AC0000000113" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/347AC0000000113</a></li>
            <li>e-Gov法令検索「育児・介護休業法」：<a href="https://laws.e-gov.go.jp/law/403AC0000000076" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/403AC0000000076</a></li>
            <li>e-Gov法令検索「雇用保険法」：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>e-Gov法令検索「健康保険法」：<a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/211AC0000000070</a></li>
            <li>厚生労働省「男女雇用機会均等法のあらまし」：<a href="https://www.mhlw.go.jp/content/001444637.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001444637.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "産休の法律", href: "/knowledge/maternity-leave-law/" },
              { name: "結婚と転職のタイミング", href: "/knowledge/marriage-job-change-timing/" },
              { name: "育休明けの転職", href: "/knowledge/job-change-after-childcare-leave/" },
              { name: "女性エンジニアの転職", href: "/knowledge/woman-engineer/" },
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
