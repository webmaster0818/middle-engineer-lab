import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "結婚と転職のタイミング｜育休の入社1年要件・育児休業給付の12か月・扶養と氏名変更を出産予定時期別に整理【2026年】";
const DESCRIPTION =
  "結婚の前後どちらで転職するかは、出産予定時期から逆算すると判断しやすくなります。育児・介護休業法の入社1年未満の除外、育児休業給付の12か月要件を条文で確認し、入社時期別の早見表を当サイトが算出しました。";
const URL = "/knowledge/marriage-job-change-timing/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conclusion", label: "結論：転職の時期は「出産予定時期」から逆算する" },
  { id: "ikukyu", label: "育児休業の「入社1年未満」の除外と申出の時期" },
  { id: "kyufu", label: "育児休業給付の「2年間に12か月」要件と、前職との通算" },
  { id: "matrix", label: "出産予定時期×入社時期の早見表（当サイト算出）" },
  { id: "procedures", label: "結婚に伴う手続きと転職の関係（扶養・氏名変更・年金）" },
  { id: "data", label: "平均初婚年齢と、結婚休暇・有給休暇の扱い" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "結婚前と結婚後、どちらで転職するのがよいですか？",
    a: "結婚そのものに勤続期間の要件がある制度はほとんどないため、法律上どちらが有利とは決まっていません。結婚後1〜2年以内に出産を予定している場合は、転職先が労使協定で入社1年未満の方を育休の対象外としていることがあるため、早めに転職を済ませておくと要件を満たしやすくなります。当サイトの算出では、出産予定日のおおむね1年2か月以上前の入社が目安です。",
  },
  {
    q: "転職して1年未満でも育休は取れますか？",
    a: "転職先が労使協定で入社1年未満の方を除外していなければ取得できます（育児・介護休業法第6条第1項）。除外している場合は、育児休業の申出の時点で入社1年未満であれば取得できないことがあります。判断時点は休業開始日ではなく申出の時点です（厚生労働省の施行通達）。",
  },
  {
    q: "転職直後でも育児休業給付金はもらえますか？",
    a: "休業開始前2年間に、賃金支払基礎日数11日以上の月が12か月以上あれば対象になります（雇用保険法第61条の7）。前職を退職した後に基本手当の受給資格決定を受けていなければ、前職の期間も通算されます。受給資格決定を受けていた場合は、転職先での期間だけで12か月が必要です。",
  },
  {
    q: "結婚して名字が変わった場合、転職時に年金や雇用保険の届出は必要ですか？",
    a: "マイナンバーと基礎年金番号が結びついていれば、健康保険・厚生年金の氏名変更の届出は原則不要です（日本年金機構）。雇用保険の氏名変更届は令和2年1月に廃止され、資格喪失届や給付の申請の際にあわせて届け出る扱いです。協会けんぽの被扶養者の氏名変更は届出が必要です。",
  },
  {
    q: "配偶者を扶養に入れたまま転職すると、手続きは必要ですか？",
    a: "転職すると加入する健康保険が変わるため、転職先の事業主を通じて被扶養者の届出をあらためて行います。国民年金の第3号被保険者は、厚生年金のある会社へ転職し被扶養者の要件を満たす場合は手続き不要です（共済組合等へ転職した場合を除く）。",
  },
];

export default function MarriageJobChangeTimingPage() {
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
          { name: "結婚と転職のタイミング" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">結婚と転職のタイミング｜育休の入社1年要件・育児休業給付の12か月・扶養と氏名変更を出産予定時期別に整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】結婚の前後どちらで転職するとよいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>結婚そのものには、転職の時期を制限する法律上の要件はありません。判断の基準になるのは、結婚後に出産・育児休業を予定する時期です。転職先が労使協定を結んでいる場合、入社1年未満の方は育児休業を取得できないことがあり（育児・介護休業法第6条第1項第1号）、前職からの被保険者期間を通算できない場合は、育児休業給付金の「休業開始前2年間に12か月」の要件（雇用保険法第61条の7）も満たしにくくなります。当サイトの算出では、出産予定日のおおむね1年2か月以上前に入社していれば、どちらの要件も満たす目安になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・育児休業の「入社1年未満」の判断時点は、育児休業を始める日ではなく申出の時点です（厚生労働省の施行通達）。申出は原則として開始の1か月前（産後パパ育休は2週間前）までに行います</li>
              <li>・前職を辞めてから基本手当（失業保険）の受給資格を得ずに転職した場合は、前職の被保険者期間も通算されるため、給付の12か月要件は入社時期にかかわらず満たしやすくなります</li>
              <li>・結婚に伴う氏名変更は、マイナンバーと基礎年金番号が結びついていれば年金の届出は原則不要です。配偶者を扶養に入れている方が転職した場合は、転職先で健康保険の被扶養者の届出をあらためて行います</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            30〜40代のITエンジニアの方からは、結婚を控えた時期の転職について「結婚前に転職を済ませるべきか、結婚後に落ち着いてからにすべきか」という判断に迷う声が多く聞かれます。結婚そのものに勤続期間の要件がある制度はほとんどなく、実際に入社時期の影響を受けるのは、出産・育児に関する休業と給付です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、育児・介護休業法と雇用保険法の現行条文（e-Gov 法令API v2、2026年12月20日時点）、厚生労働省の施行通達と育児休業等給付のQ&A、日本年金機構の手続き案内、人口動態統計（令和7年確定数）を確認し、出産予定日を基準に入社時期別の要件の充足状況を算出しました。勤続期間は日単位で判断されるため、本記事の表は判断の目安としてご利用ください。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "育児・介護休業法・同法施行規則・雇用保険法・労働基準法（e-Gov 法令API v2、2026年12月20日時点の条文）",
            "厚生労働省 育児・介護休業法の施行通達（令和7年10月1日）",
            "厚生労働省 育児休業等給付について Q&A",
            "日本年金機構 被扶養者・氏名変更・結婚・配偶者の転職の手続き案内",
            "厚生労働省 雇用保険事務手続きの手引き【第２編】令和8年8月版",
            "人口動態調査 令和7年確定数（e-Stat）",
            "令和8年就労条件総合調査（e-Stat）",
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

        <section id="conclusion" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">結論：転職の時期は「出産予定時期」から逆算する</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            結婚と転職の順序について、法律上どちらが有利と決まっているわけではありません。結婚の届出や結婚に伴う手続きには、勤続期間の要件はありません。一方で、出産・育児に関する次の2つの要件は、転職先での勤続期間や雇用保険の加入期間によって結果が変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要件</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">入社時期の影響</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">育児休業の取得（労使協定がある会社）</td><td className="border border-slate-200 px-3 py-2">入社1年未満の方を労使協定で育休の対象外にできる</td><td className="border border-slate-200 px-3 py-2">申出の時点で入社1年以上かどうかで決まる</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">育児休業給付金・出生時育児休業給付金</td><td className="border border-slate-200 px-3 py-2">休業開始前2年間に、賃金支払基礎日数11日以上の月が12か月以上</td><td className="border border-slate-200 px-3 py-2">前職と通算できるかどうかで大きく変わる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">産前産後休業（女性）</td><td className="border border-slate-200 px-3 py-2">出産予定日の6週間前から請求でき、産後8週間は就業できない</td><td className="border border-slate-200 px-3 py-2">勤続期間の要件なし（労働基準法第65条）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の被扶養者</td><td className="border border-slate-200 px-3 py-2">年間収入130万円未満などの要件</td><td className="border border-slate-200 px-3 py-2">勤続期間の要件なし。転職時に転職先で届出が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年次有給休暇</td><td className="border border-slate-200 px-3 py-2">雇入れから6か月継続勤務・8割以上出勤で10日</td><td className="border border-slate-200 px-3 py-2">入社6か月未満は法定の年休がない（労働基準法第39条）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。各要件の根拠は本文の各章と出典一覧に記載しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このため、結婚後1〜2年以内に出産を予定している場合は、結婚前、または結婚直後の早い時期に転職を済ませておくと、育休・給付の要件を満たしやすくなります。反対に、出産の予定が当面ない場合は、結婚の前後で制度上の差はほとんどなく、求人の多い時期や仕事の区切りで判断して差し支えありません。求人が増える時期の考え方は<Link href="/knowledge/best-timing/" className="text-blue-600 hover:underline">エンジニア転職のベストな時期</Link>、家族への相談の進め方は<Link href="/knowledge/family/" className="text-blue-600 hover:underline">家族持ちの転職</Link>でご説明しています。
          </p>
        </section>

        <section id="ikukyu" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育児休業の「入社1年未満」の除外と申出の時期</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児・介護休業法第6条第1項は、事業主は育児休業の申出を拒むことができないとしたうえで、労使協定で定めた場合の例外を設けています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            第六条　事業主は、労働者からの育児休業申出があったときは、当該育児休業申出を拒むことができない。ただし、（中略）書面による協定で、次に掲げる労働者のうち育児休業をすることができないものとして定められた労働者に該当する労働者からの育児休業申出があった場合は、この限りでない。<br />一　当該事業主に引き続き雇用された期間が一年に満たない労働者
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            産後パパ育休（出生時育児休業）にも、第9条の3第2項でこの規定が準用されています。労使協定がない会社では、入社直後でも育児休業を取得できます。労使協定の有無は求人票に書かれていないことが多いため、内定後に就業規則（育児・介護休業規程）で確認する必要があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">「1年」は申出の時点で判断される</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の施行通達（令和7年10月1日）は、第6条第1項第1号の「一年に満たない」か否かの判断時点は「育児休業申出の時点」であるとしています。また、「引き続き雇用された期間」は、勤務の実態に即して雇用関係が実質的に継続しているかで判断するとしています。転職した場合は、転職先に入社した日から数えることになります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児休業の申出は、開始予定日の1か月前までに行うのが原則です。開始予定日が申出の翌日から1か月を経過する日より前の場合、事業主は開始日を繰り下げて指定できます（第6条第3項）。産後パパ育休は2週間前までです（第9条の3第3項）。申出の期限と勤続1年の境目を、出産予定日を2028年4月1日とした例で算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">休業の種類</th><th className="border border-slate-200 px-3 py-2 text-left">開始日（例）</th><th className="border border-slate-200 px-3 py-2 text-left">申出の期限（例）</th><th className="border border-slate-200 px-3 py-2 text-left">申出時に勤続1年以上となる入社日</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">女性の育児休業（産後休業から続けて取得）</td><td className="border border-slate-200 px-3 py-2">2028年5月28日</td><td className="border border-slate-200 px-3 py-2">2028年4月28日</td><td className="border border-slate-200 px-3 py-2">2027年4月28日以前（予定日の約11か月前）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性の産後パパ育休（出生日から）</td><td className="border border-slate-200 px-3 py-2">2028年4月1日</td><td className="border border-slate-200 px-3 py-2">2028年3月18日</td><td className="border border-slate-200 px-3 py-2">2027年3月18日以前（同約12.5か月前）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性の育児休業（出生日から）</td><td className="border border-slate-200 px-3 py-2">2028年4月1日</td><td className="border border-slate-200 px-3 py-2">2028年3月1日</td><td className="border border-slate-200 px-3 py-2">2027年3月1日以前（同約13か月前）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。出産予定日（2028年4月1日）に出産した場合の例示です。女性の育児休業開始日は、産後8週間（出産日の翌日から56日間）の翌日として計算しました（厚生労働省Q&A Q13「出産日から起算して58日目」）。申出の期限は第6条第3項・第9条の3第3項の「1月」「2週間」から逆算しています。申出を期限より早く行うと、その分だけ勤続期間は短く判定されます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、施行規則第8条により、申出の日から1年以内に雇用関係が終了することが明らかな方なども、労使協定で対象外にできます。入社1年未満の方が利用できる育児関連制度の全体（短時間勤務・子の看護等休暇など）は<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link>の「入社からの期間別に使える制度」の表でご確認いただけます。
          </p>
        </section>

        <section id="kyufu" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育児休業給付の「2年間に12か月」要件と、前職との通算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険の育児休業給付金は、育児休業を開始した日前2年間に、みなし被保険者期間が通算して12か月以上あることが要件です（雇用保険法第61条の7第1項）。厚生労働省のQ&A（Q11）は、これを「賃金支払基礎日数が11日以上ある（ない場合は就業した時間数が80時間以上の）月が12か月以上あること」と説明しています。産後パパ育休の出生時育児休業給付金も同じ要件です（Q3）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">前職の期間を通算できる場合・できない場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            被保険者期間は、会社ごとではなく雇用保険の加入期間として数えます。ただし、雇用保険法第14条第2項第1号により、最後に被保険者となった日より前に基本手当（失業保険）の受給資格を取得していた場合は、その離職日以前の期間は被保険者期間に含めません。厚生労働省のQ&A（Q93）も、育児時短就業給付金について、転職によって被保険者期間に空白がある場合は「その間に基本手当等の受給資格決定を受けていないことが必要」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">転職の仕方</th><th className="border border-slate-200 px-3 py-2 text-left">給付の12か月の数え方</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">退職後すぐに入社（空白期間なし）</td><td className="border border-slate-200 px-3 py-2">前職と転職先の期間を通算できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">空白期間はあるが、ハローワークで受給資格決定を受けていない</td><td className="border border-slate-200 px-3 py-2">通算できる。ただし「休業開始前2年間」に入る月だけを数える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">空白期間中に基本手当の受給資格決定を受けた</td><td className="border border-slate-200 px-3 py-2">前職の期間は数えない。転職先での期間だけで12か月が必要</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。雇用保険法第14条第2項第1号、厚生労働省「育児休業等給付について」Q&A Q93によります。個別の支給の判断はハローワークが行います。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">女性の場合の特例（産前休業の開始日で数える）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            産前産後休業中は、通常は賃金が支払われないため、その期間の月は被保険者期間に数えられません。このため雇用保険法第61条の7第4項は、産前産後休業をした方で、育児休業開始日を基準とすると12か月に満たない場合は、産前休業を開始した日（特例基準日）を基準に数えるとしています。前職と通算できない場合、女性は産前休業の開始日までに、転職先で12か月の被保険者期間が必要になる目安です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、休業開始前2年間に、疾病・負傷などで引き続き30日以上賃金を受けられなかった期間がある場合は、その日数分だけ期間が延長されます（最長4年。第61条の7第1項、Q&A Q11）。給付金の額や、育休中に退職した場合の扱いは<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link>、産前産後休業中の出産手当金は<Link href="/knowledge/maternity-leave-law/" className="text-blue-600 hover:underline">産休の法律</Link>でご説明しています。
          </p>
        </section>

        <section id="matrix" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出産予定時期×入社時期の早見表（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            出産予定日を2028年4月1日とし、何か月前に転職先へ入社すると、育児休業の取得と給付の要件をそれぞれ満たすかを算出しました。日付を置き換えれば、ほかの予定日でも同じ考え方で確認できます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">表1　労使協定で入社1年未満を除外している会社での育児休業の取得</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">入社時期（予定日の何か月前）</th><th className="border border-slate-200 px-3 py-2 text-left">女性の育休：申出期限時の勤続／判定</th><th className="border border-slate-200 px-3 py-2 text-left">男性の産後パパ育休：同</th><th className="border border-slate-200 px-3 py-2 text-left">男性の育休（出生日から）：同</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">24か月前（2026年4月1日）</td><td className="border border-slate-200 px-3 py-2">2年0か月／○</td><td className="border border-slate-200 px-3 py-2">1年11か月／○</td><td className="border border-slate-200 px-3 py-2">1年11か月／○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">18か月前（2026年10月1日）</td><td className="border border-slate-200 px-3 py-2">1年6か月／○</td><td className="border border-slate-200 px-3 py-2">1年5か月／○</td><td className="border border-slate-200 px-3 py-2">1年5か月／○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">14か月前（2027年2月1日）</td><td className="border border-slate-200 px-3 py-2">1年2か月／○</td><td className="border border-slate-200 px-3 py-2">1年1か月／○</td><td className="border border-slate-200 px-3 py-2">1年1か月／○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">13か月前（2027年3月1日）</td><td className="border border-slate-200 px-3 py-2">1年1か月／○</td><td className="border border-slate-200 px-3 py-2">1年0か月／○</td><td className="border border-slate-200 px-3 py-2">1年0か月／○</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">12か月前（2027年4月1日）</td><td className="border border-slate-200 px-3 py-2">1年0か月／○</td><td className="border border-slate-200 px-3 py-2">11か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">11か月／×（除外されうる）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">11か月前（2027年5月1日）</td><td className="border border-slate-200 px-3 py-2">11か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">10か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">10か月／×（除外されうる）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">9か月前（2027年7月1日）</td><td className="border border-slate-200 px-3 py-2">9か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">8か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">8か月／×（除外されうる）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6か月前（2027年10月1日）</td><td className="border border-slate-200 px-3 py-2">6か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">5か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">5か月／×（除外されうる）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3か月前（2028年1月1日）</td><td className="border border-slate-200 px-3 py-2">3か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">2か月／×（除外されうる）</td><td className="border border-slate-200 px-3 py-2">2か月／×（除外されうる）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。申出を期限（女性2028年4月28日、産後パパ育休2028年3月18日、男性の育休2028年3月1日）に行った場合の勤続期間です。「×」は労使協定で育休の対象外とされうることを示し、協定のない会社では入社時期にかかわらず取得できます。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">表2　育児休業給付金・出生時育児休業給付金の12か月要件</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">入社時期（予定日の何か月前）</th><th className="border border-slate-200 px-3 py-2 text-left">女性：前職と通算できる</th><th className="border border-slate-200 px-3 py-2 text-left">男性：前職と通算できる</th><th className="border border-slate-200 px-3 py-2 text-left">女性：通算できない（転職先の期間のみ）</th><th className="border border-slate-200 px-3 py-2 text-left">男性：通算できない（同）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">24か月前（2026年4月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">18か月前（2026年10月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">14か月前（2027年2月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">13か月前（2027年3月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">12か月前（2027年4月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td><td className="border border-slate-200 px-3 py-2">○</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">11か月前（2027年5月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">9か月前（2027年7月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6か月前（2027年10月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3か月前（2028年1月1日）</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">○</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td><td className="border border-slate-200 px-3 py-2">×（満たさない目安）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。「通算できる」は、前職を含めて休業開始前2年間に賃金支払基礎日数11日以上の月が12か月以上あることを前提にしています。「通算できない」場合の境目は、女性は産前休業開始日（2028年2月20日）の12か月前の2027年2月20日、男性は育休開始日（出生日2028年4月1日）の12か月前の2027年4月1日として計算しました。毎月の賃金支払基礎日数が11日以上ある正社員の勤務を想定しています。実際の出生日が予定日とずれると境目も前後します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            表のとおり、前職と通算できる転職であれば、給付の要件は入社時期にほとんど左右されません。入社時期の影響が大きいのは、転職先が労使協定で入社1年未満を除外している場合の育休の取得と、退職後に基本手当の受給資格決定を受けてから転職した場合の給付です。2028年4月1日の例では、2027年2月20日（予定日の約1年1か月半前）までに入社していればどちらの要件も満たす計算で、出生日のずれを考慮すると、おおむね1年2か月以上前の入社が目安になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            結婚後に転職を考える場合は、退職から入社までの間に空白期間を作らないこと、空白期間がある場合はハローワークで受給資格決定を受けるかどうかを、出産の予定と合わせて判断することをおすすめします。退職後の失業保険の手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（基本手当）</Link>をご覧ください。
          </p>
        </section>

        <section id="procedures" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">結婚に伴う手続きと転職の関係（扶養・氏名変更・年金）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            結婚に伴う社会保険の手続きのうち、転職の前後で扱いが変わるものを、日本年金機構と厚生労働省の案内で確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手続き</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">転職との関係</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">配偶者を健康保険の被扶養者にする</td><td className="border border-slate-200 px-3 py-2">年間収入130万円未満（60歳以上・障害者は180万円未満）で、同居の場合は被保険者の収入の半分未満。配偶者は同居が要件ではない</td><td className="border border-slate-200 px-3 py-2">転職すると健康保険が変わるため、転職先で被扶養者の届出をあらためて行う。届出は事実発生から5日以内に事業主経由</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国民年金の第3号被保険者</td><td className="border border-slate-200 px-3 py-2">被扶養配偶者は第3号被保険者。被扶養者（異動）届と一体の届書</td><td className="border border-slate-200 px-3 py-2">厚生年金のある会社へ転職し被扶養者の要件を満たす場合、第3号の手続きは不要（共済組合等へ転職した場合を除く）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">夫婦とも収入がある場合</td><td className="border border-slate-200 px-3 py-2">子などの被扶養者は、年間収入の多い方の被扶養者として認定</td><td className="border border-slate-200 px-3 py-2">転職で夫婦の年収の大小が変わる場合は、どちらの扶養に入れるかを確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">氏名変更（健康保険・厚生年金）</td><td className="border border-slate-200 px-3 py-2">マイナンバーと基礎年金番号が結びついていれば原則届出不要。協会けんぽの被扶養者の氏名変更は届出が必要</td><td className="border border-slate-200 px-3 py-2">入社手続きで新しい氏名を伝える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">氏名変更（雇用保険）</td><td className="border border-slate-200 px-3 py-2">雇用保険被保険者氏名変更届は令和2年1月に廃止。資格喪失届・育児休業給付金の支給申請などの際にあわせて届け出る</td><td className="border border-slate-200 px-3 py-2">退職時の資格喪失届や、転職先での給付申請の際に新しい氏名で手続きされる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。日本年金機構「従業員が家族を被扶養者にするとき」（更新日2026年9月30日）、「年金に加入している方が結婚したときの手続き」、「配偶者が転職・退職したときの手続き」、「従業員の氏名に変更があったときの手続き」（更新日2025年12月2日）、厚生労働省「雇用保険事務手続きの手引き【第２編】」令和8年8月版46ページによります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構の案内では、被扶養者の年間収入は過去の収入ではなく、認定される時点以降の見込み額で判断します。給与収入のみの方は、扶養認定日が令和8年4月1日以降であれば、労働条件通知書などの労働契約の内容で年間収入を判定できるようになっています。また、被扶養者の収入には雇用保険の失業等給付も含まれ、基本手当の日額が3,612円以上になると扶養から外す届出が必要です。結婚を機に配偶者が退職して失業保険を受け取る場合の扶養の扱いは<Link href="/knowledge/unemployment-insurance-fuyou/" className="text-blue-600 hover:underline">失業保険の受給中に扶養に入れるか</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            住宅の購入を予定している場合は、転職直後の住宅ローン審査で勤続年数がどう扱われるかも、転職時期の判断材料になります。詳しくは<Link href="/knowledge/job-change-housing-loan/" className="text-blue-600 hover:underline">転職と住宅ローン</Link>をご覧ください。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">平均初婚年齢と、結婚休暇・有給休暇の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            人口動態統計（令和7年確定数）によると、2025年の平均初婚年齢は全国で夫31.0歳・妻29.7歳、東京都で夫32.0歳・妻30.6歳でした。30代前半は結婚・出産と転職の時期が重なりやすい年代であり、転職の時期を決める際に、出産の予定時期を合わせて考えておく意義は大きいといえます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">2015年</th><th className="border border-slate-200 px-3 py-2 text-right">2020年</th><th className="border border-slate-200 px-3 py-2 text-right">2025年</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">平均初婚年齢（全国・夫）</td><td className="border border-slate-200 px-3 py-2 text-right">31.1歳</td><td className="border border-slate-200 px-3 py-2 text-right">31.0歳</td><td className="border border-slate-200 px-3 py-2 text-right">31.0歳</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">平均初婚年齢（全国・妻）</td><td className="border border-slate-200 px-3 py-2 text-right">29.4歳</td><td className="border border-slate-200 px-3 py-2 text-right">29.4歳</td><td className="border border-slate-200 px-3 py-2 text-right">29.7歳</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 人口動態調査 令和7年確定数 上巻 婚姻 第9.12表-1・第9.12表-2（各届出年に結婚生活に入り届け出たもの）の「全国」の行。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">結婚休暇は会社の制度による</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            結婚休暇（慶弔休暇）は、法律で付与が義務付けられた休暇ではなく、会社が就業規則で独自に定める特別休暇です。e-Gov 法令API v2 のキーワード検索（2026年12月20日実施）では、「結婚休暇」「慶弔休暇」を含む法令は0件でした（当サイト調べ）。厚生労働省の就労条件総合調査でも、特別休暇の種類は夏季休暇・病気休暇・リフレッシュ休暇・ボランティア休暇・教育訓練休暇・1週間以上の長期の休暇の区分で集計されており、結婚休暇の制度の有無を示す区分はありません。入社直後に結婚式や新婚旅行を予定している場合は、転職先の就業規則で、結婚休暇の日数と、入社後の期間による取得条件の有無を確認する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年次有給休暇は、雇入れの日から6か月継続勤務し、全労働日の8割以上出勤した場合に10日付与されます（労働基準法第39条第1項）。入社6か月未満の時期に休暇が必要な場合は、会社が入社時に前倒しで付与しているかどうかも確認しておくと安心です。年休の詳細は<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">有給休暇</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            女性エンジニアの方が、転職先の産育休の実績や制度の使われ方を見極める方法は<Link href="/knowledge/woman-engineer/" className="text-blue-600 hover:underline">女性エンジニアの転職</Link>にまとめています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月20日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令検索「育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律」（第5条・第6条・第9条の2・第9条の3）：<a href="https://laws.e-gov.go.jp/law/403AC0000000076" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/403AC0000000076</a></li>
            <li>e-Gov 法令検索「育児・介護休業法施行規則」（第8条）：<a href="https://laws.e-gov.go.jp/law/403M50002000025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/403M50002000025</a></li>
            <li>e-Gov 法令検索「雇用保険法」（第14条・第61条の7）：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>e-Gov 法令検索「労働基準法」（第39条・第65条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>厚生労働省【通達】育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律の施行について（令和7年10月1日）第二の(9)（通達27ページ）：<a href="https://www.mhlw.go.jp/content/11900000/001378914.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001378914.pdf</a></li>
            <li>厚生労働省「育児休業等給付について」Q&A（Q3・Q11・Q13・Q93）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html</a></li>
            <li>日本年金機構「従業員（健康保険・厚生年金保険の被保険者）が家族を被扶養者にするとき、被扶養者に異動があったときの手続き」（更新日2026年9月30日）：<a href="https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html</a></li>
            <li>日本年金機構「年金に加入している方が結婚したときの手続き」：<a href="https://www.nenkin.go.jp/service/kokunen/kanyu/20120325.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/kanyu/20120325.html</a></li>
            <li>日本年金機構「従業員（健康保険・厚生年金保険の被保険者）の氏名に変更があったときの手続き」（更新日2025年12月2日）：<a href="https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha2/20140930.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha2/20140930.html</a></li>
            <li>日本年金機構「配偶者が転職・退職したときの手続き」：<a href="https://www.nenkin.go.jp/service/kokunen/kanyu/20120712.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/kanyu/20120712.html</a></li>
            <li>厚生労働省「雇用保険事務手続きの手引き【第２編】被保険者資格の取得・喪失編【令和８年８月版】」46ページ「５ 被保険者が氏名を変更したとき」：<a href="https://www.mhlw.go.jp/content/11600000/001738607.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001738607.pdf</a></li>
            <li>e-Stat 人口動態調査 令和7年 確定数 上巻 婚姻 第9.12表-1「都道府県別にみた年次別夫妻の平均初婚年齢」【夫】：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503705&fileKind=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503705&fileKind=1</a></li>
            <li>e-Stat 人口動態調査 令和7年 確定数 上巻 婚姻 第9.12表-2「都道府県別にみた年次別夫妻の平均初婚年齢」【妻】：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503706&fileKind=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503706&fileKind=1</a></li>
            <li>e-Stat 令和8年就労条件総合調査 第16-1表「企業規模・産業・労働組合の有無、特別休暇制度の有無、特別休暇制度の種類別企業割合」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040549900&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040549900&fileKind=0</a></li>
            <li>e-Gov 法令API v2（キーワード検索）：<a href="https://laws.e-gov.go.jp/api/2/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "育休明けの転職", href: "/knowledge/job-change-after-childcare-leave/" },
              { name: "産休の法律", href: "/knowledge/maternity-leave-law/" },
              { name: "家族持ちの転職", href: "/knowledge/family/" },
              { name: "転職と住宅ローン", href: "/knowledge/job-change-housing-loan/" },
              { name: "女性エンジニアの転職", href: "/knowledge/woman-engineer/" },
              { name: "失業保険の受給中に扶養に入れるか", href: "/knowledge/unemployment-insurance-fuyou/" },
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
