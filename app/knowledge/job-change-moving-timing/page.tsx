import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職の引越しタイミング｜退職前・退職後・入社後で比べる届出期限と費用負担の制度【2026年】";
const DESCRIPTION =
  "転職に伴う引越しを退職前・退職から入社までの間・入社後のどこで行うかを、住民票・国民健康保険の14日の期限、会社負担の引越し費用の非課税、雇用保険の移転費の条件で比較し、届出期限の逆算例を当サイトが算出しました。";
const URL = "/knowledge/job-change-moving-timing/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "引越しの3つの時期の比較（当サイト整理）" },
  { id: "deadline", label: "引越しで必要な届出と期限（住民票・国民健康保険・国民年金）" },
  { id: "calendar", label: "届出期限の逆算カレンダー例（当サイト算出）" },
  { id: "cost", label: "引越し費用を補う制度と、時期による使い分け" },
  { id: "season", label: "住民税と引越しの繁忙期" },
  { id: "checklist", label: "内定から引越しまでに確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職に伴う引越しは、退職前と退職後のどちらがよいですか？",
    a: "引越し費用を誰が負担できるかで決めるのが目安です。転職先が引越し費用を負担する場合は、内定・入社日が決まってから（退職から入社までの間か入社直後）引越すと、通常必要な範囲で非課税で受け取れます（所得税法第9条第1項第4号）。雇用保険の移転費を使えるのは、退職して受給資格の決定を受けた後、ハローワークや職業紹介事業者の紹介で就職する場合に限られます。",
  },
  {
    q: "転入届はいつまでに出す必要がありますか？",
    a: "転入をした日から14日以内です（住民基本台帳法第22条第1項）。同じ市区町村内の引越しは転居をした日から14日以内（第23条）、他の市区町村へ引越す場合の転出届は引越し前に出します（第24条）。正当な理由なく届け出ない場合は5万円以下の過料の対象です（第52条第2項）。",
  },
  {
    q: "転職先が負担してくれた引越し費用に税金はかかりますか？",
    a: "就職に伴う転居のための旅行に必要な支出に充てるために支給され、通常必要と認められる範囲であれば非課税です（所得税法第9条第1項第4号、所得税基本通達9-3）。通常必要な範囲を超える部分は、就職に伴う転居の場合は雑所得になります（所得税基本通達9-4）。",
  },
  {
    q: "転職エージェントの紹介で就職した場合も、雇用保険の移転費は出ますか？",
    a: "雇用保険法第58条は、ハローワークのほか職業紹介事業者の紹介で就職する場合も対象としています。ただし、雇用保険の受給資格者であること、待期期間の経過後の就職であること、1年以上の雇用であること、通勤が往復4時間以上などの理由で住所の変更が必要とハローワークが認めることなどが要件です。在職中に転職する場合は対象になりません。",
  },
  {
    q: "自分で払った引越し費用は確定申告で控除できますか？",
    a: "給与所得者の特定支出控除の転居費は「転任に伴う」転居（転勤）が対象で、給与等の支払者の証明が必要です（所得税法第57条の2第2項第3号）。転職に伴う引越しの費用は対象にならないことが多いと考えられるため、個別の扱いは税務署にご確認ください。",
  },
];

export default function JobChangeMovingTimingPage() {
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
          { name: "転職の引越しタイミング" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">転職の引越しタイミング｜退職前・退職後・入社後で比べる届出期限と費用負担の制度</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職に伴う引越しは、退職・入社のどの時点で行うとよいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>引越しの時期は、引越し費用を誰が負担できるかで決めるのが目安です。転職先が引越し費用を負担する場合は、内定・入社日が決まってから（退職から入社までの間か入社直後）に引越すと、その費用は通常必要な範囲で非課税になります（所得税法第9条第1項第4号）。雇用保険の移転費は、退職して受給資格の決定を受けた後、ハローワークや職業紹介事業者の紹介で就職する場合に限られます。どの時期でも、転入届は引越しから14日以内です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・住民票の転入・転居の届出は引越した日から14日以内、転出は引越し前（住民基本台帳法第22条〜第24条）。正当な理由なく届け出ないと5万円以下の過料の対象です（同法第52条第2項）</li>
              <li>・退職から入社まで間が空く場合は、国民健康保険の加入（14日以内）と引越しの届出が重なります。4月30日退職・6月1日入社の例では、約1か月半に期限のある手続きが5つ入ります（当サイト算出）</li>
              <li>・給与所得者の特定支出控除の転居費は「転任に伴う」転居が対象です。転職による引越しの費用を自分で負担した場合に使えるとは限りません</li>
              <li>・3月中旬〜4月上旬は引越しの最繁忙期で、3月の件数は通常月の約2倍です（国土交通省、令和8年1月28日）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの転職では、勤務地が変わることや、出社の頻度が増えることをきっかけに引越しを検討する場合があります。引越しを退職前に行うか、退職から入社までの間に行うか、入社後に行うかによって、必要な届出の窓口と期限、引越し費用を補う制度が変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、住民基本台帳法・国民健康保険法施行規則・地方税法・雇用保険法・所得税法などの現行条文（e-Gov 法令API v2、2026年12月20日時点）と、国税庁・厚生労働省・日本年金機構・国土交通省の公表資料を確認し、3つの時期を比較しました。上京した場合の年収と家賃の差は<Link href="/knowledge/move-to-tokyo-job-change/" className="text-blue-600 hover:underline">上京して転職すると年収と家賃はどう変わるか</Link>、退職後の健康保険・年金・失業給付の手続きの全体は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>でご説明しています。本記事は、引越しの時期による違いに絞って整理しています。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "住民基本台帳法・国民健康保険法施行規則・地方税法・雇用保険法・雇用保険法施行規則・所得税法・所得税法施行令・道路交通法・民法（e-Gov 法令API v2、2026年12月20日時点の条文）",
            "国税庁 所得税基本通達9-3・9-4、タックスアンサー No.1415",
            "厚生労働省 移転費の案内ページ・リーフレット、日本年金機構 マイナンバーの利用の案内",
            "国土交通省 報道発表資料（令和8年1月28日）",
            "逆算カレンダーと移転費の単身額は当サイト算出",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">引越しの3つの時期の比較（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            引越しの時期を「退職前」「退職から入社までの間」「入社後」の3つに分け、届出の期限、健康保険の扱い、引越し費用を補う制度を比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">退職前に引越す</th><th className="border border-slate-200 px-3 py-2 text-left">退職〜入社の間に引越す</th><th className="border border-slate-200 px-3 py-2 text-left">入社後に引越す</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">住民票の届出</td><td className="border border-slate-200 px-3 py-2">転出届は引越し前、転入届は引越しから14日以内（どの時期も共通）</td><td className="border border-slate-200 px-3 py-2">同左</td><td className="border border-slate-200 px-3 py-2">同左</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">在職中の会社の健康保険のまま。住所の変更は勤務先に届け出る</td><td className="border border-slate-200 px-3 py-2">国民健康保険・任意継続・家族の扶養のいずれか。国民健康保険なら加入と住所の届出がそれぞれ14日以内</td><td className="border border-slate-200 px-3 py-2">転職先の健康保険。住所は転職先に届け出る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国民年金</td><td className="border border-slate-200 px-3 py-2">手続きなし（厚生年金に加入中）</td><td className="border border-slate-200 px-3 py-2">第1号被保険者になる。マイナンバー収録済みなら住所変更届は原則省略</td><td className="border border-slate-200 px-3 py-2">手続きなし（厚生年金に加入中）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職先の引越し費用負担</td><td className="border border-slate-200 px-3 py-2">入社前の引越しを対象にするかは転職先の規程による</td><td className="border border-slate-200 px-3 py-2">転職先が支給すれば、就職に伴う転居として通常必要な範囲は非課税</td><td className="border border-slate-200 px-3 py-2">同左（規程上の期限を確認）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険の移転費</td><td className="border border-slate-200 px-3 py-2">対象外（受給資格者ではない）</td><td className="border border-slate-200 px-3 py-2">対象になりうる（受給資格者・紹介による就職・待期経過後など）</td><td className="border border-slate-200 px-3 py-2">対象外（就職後の引越し）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な注意点</td><td className="border border-slate-200 px-3 py-2">在職中の通勤が遠くなる。引越し費用は原則自己負担</td><td className="border border-slate-200 px-3 py-2">収入のない期間に引越し費用と家賃を負担する。届出が集中する</td><td className="border border-slate-200 px-3 py-2">入社直後に休みを取りにくい。二重家賃や長距離通勤の期間が生じる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。届出期限は住民基本台帳法第22条〜第24条、国民健康保険法施行規則第2条〜第4条、非課税は所得税法第9条第1項第4号、移転費は雇用保険法第58条・同法施行規則第86条によります。転職先の引越し費用の支給対象や期限は企業ごとの規程で決まるため、表の記載は目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較すると、費用面で有利になりやすいのは「退職〜入社の間」と「入社後」です。どちらも、転職先が引越し費用を負担してくれる場合に非課税で受け取れる時期であり、退職〜入社の間であれば条件を満たすと雇用保険の移転費も対象になります。一方で、退職〜入社の間は健康保険の切り替えと引越しの届出が同じ時期に重なるため、期限の管理が必要です。
          </p>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">引越しで必要な届出と期限（住民票・国民健康保険・国民年金）</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">住民票：転出は引越し前、転入・転居は14日以内</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民基本台帳法は、他の市区町村へ引越す場合は「あらかじめ」転出届を（第24条）、新しい市区町村では転入をした日から14日以内に転入届を（第22条第1項）、同じ市区町村内の引越しでは転居をした日から14日以内に転居届を（第23条）出すよう定めています。正当な理由なく届け出ない場合は5万円以下の過料（第52条第2項）、虚偽の届出も5万円以下の過料（同条第1項）の対象です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイナンバーカードの交付を受けている方が転出届をした場合は、最初の転入届で転出証明書の添付が不要になる特例があります（第24条の2第1項）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">国民健康保険：加入・住所変更・脱退はそれぞれ14日以内</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職から入社まで間が空き、国民健康保険に加入する場合は、会社の健康保険の資格を失ってから14日以内に加入の届出をします（国民健康保険法施行規則第3条）。国民健康保険に加入している間に引越す場合は、同じ都道府県内なら新しい市区町村に14日以内に届け出（第4条）、他の都道府県へ引越すときは、元の市区町村で資格喪失の届出（第12条）、新しい市区町村で資格取得の届出（第2条）をそれぞれ14日以内に行います。転職先の健康保険に加入したら、国民健康保険の資格喪失の届出も14日以内です（第13条）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            任意継続や家族の扶養を選ぶ場合の比較は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>、任意継続と国民健康保険の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>をご覧ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">国民年金：マイナンバー収録済みなら住所変更届は原則省略</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職して国民年金の第1号被保険者になった方の住所変更届は、日本年金機構でマイナンバーを収録済みの場合、日本年金機構への届出を原則として省略できます（日本年金機構「マイナンバーの利用」4. 届出を省略できる手続き）。収録済みかどうかは「ねんきんネット」や年金事務所で確認できます。保険料の納付が難しい期間の制度は<Link href="/knowledge/kokumin-nenkin-menjo/" className="text-blue-600 hover:underline">国民年金の免除</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">運転免許証：期限の日数はなく「速やかに」</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            運転免許証の住所変更は、道路交通法第94条で「速やかに」住所地を管轄する公安委員会に届け出ることとされています。日数の定めはありませんが、本人確認書類として使う場面が多いため、転入届の後に続けて手続きしておくと安心です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">届出</th><th className="border border-slate-200 px-3 py-2 text-left">期限</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転出届</td><td className="border border-slate-200 px-3 py-2">引越し前（あらかじめ）</td><td className="border border-slate-200 px-3 py-2">住民基本台帳法第24条</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転入届（他の市区町村から）</td><td className="border border-slate-200 px-3 py-2">転入をした日から14日以内</td><td className="border border-slate-200 px-3 py-2">住民基本台帳法第22条第1項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転居届（同じ市区町村内）</td><td className="border border-slate-200 px-3 py-2">転居をした日から14日以内</td><td className="border border-slate-200 px-3 py-2">住民基本台帳法第23条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国民健康保険の加入（退職後）</td><td className="border border-slate-200 px-3 py-2">14日以内</td><td className="border border-slate-200 px-3 py-2">国民健康保険法施行規則第3条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国民健康保険の住所変更・他の都道府県への転出</td><td className="border border-slate-200 px-3 py-2">14日以内</td><td className="border border-slate-200 px-3 py-2">国民健康保険法施行規則第2条・第4条・第12条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国民健康保険の脱退（転職先の健康保険に加入）</td><td className="border border-slate-200 px-3 py-2">14日以内</td><td className="border border-slate-200 px-3 py-2">国民健康保険法施行規則第13条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国民年金の住所変更</td><td className="border border-slate-200 px-3 py-2">マイナンバー収録済みなら原則省略</td><td className="border border-slate-200 px-3 py-2">日本年金機構の案内</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運転免許証の住所変更</td><td className="border border-slate-200 px-3 py-2">速やかに</td><td className="border border-slate-200 px-3 py-2">道路交通法第94条</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。条文は e-Gov 法令API v2 で2026年12月20日時点の現行条文を確認しました。</p>
        </section>

        <section id="calendar" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">届出期限の逆算カレンダー例（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職日を2027年4月30日（金）、転職先への入社日を2027年6月1日（火）とした場合に、引越しの時期ごとに届出の期限がいつになるかを算出しました。期間は、初日を算入しない民法第140条・第141条の考え方で計算しています（例：引越しが4月17日なら翌日から数えて14日目の5月1日が期限）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">パターンA：退職前に引越す（引越し日 2027年4月17日（土））</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手続き</th><th className="border border-slate-200 px-3 py-2 text-left">期限（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">転出届（元の市区町村）</td><td className="border border-slate-200 px-3 py-2">2027年4月16日（金）までに（引越し前）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転入届（新しい市区町村）</td><td className="border border-slate-200 px-3 py-2">2027年5月1日（土）まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の住所</td><td className="border border-slate-200 px-3 py-2">在職中の勤務先に届け出る（期限は勤務先の規程による）</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">パターンB：退職〜入社の間に引越す（引越し日 2027年5月15日（土））</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手続き</th><th className="border border-slate-200 px-3 py-2 text-left">期限（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">国民健康保険の加入（元の市区町村）※任意継続・扶養を選ぶ場合は別の手続き</td><td className="border border-slate-200 px-3 py-2">資格取得日 2027年5月1日（土） から14日以内の 2027年5月15日（土） まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転出届（元の市区町村）</td><td className="border border-slate-200 px-3 py-2">2027年5月14日（金）までに（引越し前）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転入届・国民健康保険の住所の届出（新しい市区町村）</td><td className="border border-slate-200 px-3 py-2">2027年5月29日（土）まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険の移転費の申請（対象になる場合）</td><td className="border border-slate-200 px-3 py-2">移転の日の翌日から1か月以内の 2027年6月15日（火） まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国民健康保険の脱退（入社日 2027年6月1日（火） に転職先の健康保険に加入）</td><td className="border border-slate-200 px-3 py-2">2027年6月15日（火）まで</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">パターンC：入社後に引越す（引越し日 2027年6月12日（土））</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">手続き</th><th className="border border-slate-200 px-3 py-2 text-left">期限（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">転出届（元の市区町村）</td><td className="border border-slate-200 px-3 py-2">2027年6月11日（金）までに（引越し前）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転入届（新しい市区町村）</td><td className="border border-slate-200 px-3 py-2">2027年6月26日（土）まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の住所</td><td className="border border-slate-200 px-3 py-2">転職先に届け出る（入社手続きで旧住所を届け出た場合は変更を届け出る）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。日付と曜日は Python の datetime で計算しました。移転費の申請期限は雇用保険法施行規則第92条（移転の日の翌日から起算して1か月以内）と民法第143条第2項によります。期限の末日が土曜日・日曜日・祝日に当たる場合の扱いや、閉庁日の受付は市区町村によって異なるため、平日に届け出られるよう早めの日程を目安としてください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            パターンBでは、5月1日から6月15日までの約1か月半に、国民健康保険の加入、転出、転入、移転費の申請、国民健康保険の脱退という5つの手続きが入ります。このうち期限が決まっているものは、5月15日・5月29日・6月15日の3つの日付に集中します。退職前に引越すパターンAと入社後に引越すパターンCでは、引越しに伴う公的な届出は住民票の転出・転入が中心で、健康保険の住所は勤務先経由の手続きになります。
          </p>
        </section>

        <section id="cost" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">引越し費用を補う制度と、時期による使い分け</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">転職先が負担する引越し費用：就職に伴う転居は非課税</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税法第9条第1項第4号は、就職をした人がその就職に伴う転居のための旅行をした場合に、その旅行に必要な支出に充てるため支給される金品で、通常必要と認められるものを非課税としています。国税庁の所得税基本通達9-3は、非課税となる範囲を、運賃・宿泊料・移転料等のうち旅行に通常必要とされる費用の範囲内とし、支給額が役員・使用人の全体を通じて適正なバランスの基準で計算されているか、同業種・同規模の他の使用者等の支給額と比べて相当かを勘案するとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            通常必要な範囲を超えて支給された部分は、就職に伴う転居の場合は雑所得として課税されます（所得税基本通達9-4(3)）。転職先が引越し費用を負担するかどうか、上限額、対象期間（入社前の引越しも対象か、入社後何か月以内か）は企業の規程によるため、内定後に書面で確認しておくことをおすすめします。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">雇用保険の移転費：退職〜入社の間に限られる制度</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険の移転費は、受給資格者等が、ハローワーク、特定地方公共団体または職業紹介事業者の紹介した職業に就くために住所を変更する場合に、ハローワークの所長が必要と認めたときに支給されます（雇用保険法第58条）。厚生労働省のリーフレットでは、主な要件として次の点が示されています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>雇用保険の受給資格者であること（在職中の方は対象外）</li>
            <li>待期期間（7日）が経過した後に就職すること</li>
            <li>ハローワーク、特定地方公共団体、職業紹介事業者の紹介による就職であること（自分で応募した場合は対象外。事業停止命令・業務改善命令を受けている職業紹介事業者の紹介も対象外）</li>
            <li>雇用期間が1年以上であること（1年未満の場合などは除く）</li>
            <li>通勤時間が往復4時間以上、交通機関の便が著しく悪い、事業主の要求で移転を余儀なくされる、のいずれかに当たること</li>
            <li>就職先から引越し費用（就職支度費）が支給されないか、支給額が移転費の額に満たないこと（満たない場合は差額を支給）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            移転費は鉄道賃・船賃・航空賃・車賃・移転料・着後手当で構成されます（雇用保険法施行規則第87条）。このうち定額の移転料と着後手当を、家族を伴わない単身の引越しについて算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">鉄道賃の計算の基礎となる距離</th><th className="border border-slate-200 px-3 py-2 text-right">移転料（親族を随伴する場合）</th><th className="border border-slate-200 px-3 py-2 text-right">移転料（単身）</th><th className="border border-slate-200 px-3 py-2 text-right">着後手当（単身）</th><th className="border border-slate-200 px-3 py-2 text-right">単身の合計（運賃を除く）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">50km未満</td><td className="border border-slate-200 px-3 py-2 text-right">93,000円</td><td className="border border-slate-200 px-3 py-2 text-right">46,500円</td><td className="border border-slate-200 px-3 py-2 text-right">38,000円</td><td className="border border-slate-200 px-3 py-2 text-right">84,500円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50km以上100km未満</td><td className="border border-slate-200 px-3 py-2 text-right">107,000円</td><td className="border border-slate-200 px-3 py-2 text-right">53,500円</td><td className="border border-slate-200 px-3 py-2 text-right">38,000円</td><td className="border border-slate-200 px-3 py-2 text-right">91,500円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100km以上300km未満</td><td className="border border-slate-200 px-3 py-2 text-right">132,000円</td><td className="border border-slate-200 px-3 py-2 text-right">66,000円</td><td className="border border-slate-200 px-3 py-2 text-right">47,500円</td><td className="border border-slate-200 px-3 py-2 text-right">113,500円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">300km以上500km未満</td><td className="border border-slate-200 px-3 py-2 text-right">163,000円</td><td className="border border-slate-200 px-3 py-2 text-right">81,500円</td><td className="border border-slate-200 px-3 py-2 text-right">47,500円</td><td className="border border-slate-200 px-3 py-2 text-right">129,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">500km以上1,000km未満</td><td className="border border-slate-200 px-3 py-2 text-right">216,000円</td><td className="border border-slate-200 px-3 py-2 text-right">108,000円</td><td className="border border-slate-200 px-3 py-2 text-right">47,500円</td><td className="border border-slate-200 px-3 py-2 text-right">155,500円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000km以上1,500km未満</td><td className="border border-slate-200 px-3 py-2 text-right">227,000円</td><td className="border border-slate-200 px-3 py-2 text-right">113,500円</td><td className="border border-slate-200 px-3 py-2 text-right">47,500円</td><td className="border border-slate-200 px-3 py-2 text-right">161,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,500km以上2,000km未満</td><td className="border border-slate-200 px-3 py-2 text-right">243,000円</td><td className="border border-slate-200 px-3 py-2 text-right">121,500円</td><td className="border border-slate-200 px-3 py-2 text-right">47,500円</td><td className="border border-slate-200 px-3 py-2 text-right">169,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2,000km以上</td><td className="border border-slate-200 px-3 py-2 text-right">282,000円</td><td className="border border-slate-200 px-3 py-2 text-right">141,000円</td><td className="border border-slate-200 px-3 py-2 text-right">47,500円</td><td className="border border-slate-200 px-3 py-2 text-right">188,500円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。移転料は雇用保険法施行規則第89条の表の額で、親族を随伴しない場合はその2分の1です。着後手当は同第90条で、単身の場合は3万8,000円（距離100km以上は4万7,500円）、親族を随伴する場合は7万6,000円（同9万5,000円）です。鉄道賃などの運賃は別に支給されます（第88条）。支給の可否と額はハローワークの判断によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            移転費の申請は、移転の日の翌日から起算して1か月以内に管轄のハローワークに行います（同第92条）。在職中に次の会社へ移る場合や、入社後に引越す場合は対象にならないため、使えるのは退職して受給手続きをした後に、紹介を受けて就職する場合に限られます。制度の窓口と使い方は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークの使い方</Link>、受給手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>、面接の交通費を補う広域求職活動費は<Link href="/knowledge/interview-transportation-cost/" className="text-blue-600 hover:underline">面接の交通費</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">自己負担した引越し費用と特定支出控除</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与所得者の特定支出控除には転居費が含まれますが、所得税法第57条の2第2項第3号は「転任に伴うものであること」について給与等の支払者の証明がされた転居の支出を対象としています。国税庁のタックスアンサー（No.1415）も対象を「転勤に伴う転居のために通常必要であると認められる支出」と説明しています。このため、転職に伴う引越しの費用を自分で負担した場合は、この控除の対象にならないことが多いと考えられます。個別の扱いは税務署にご確認ください。なお、特定支出控除は、特定支出の合計額が給与所得控除額の2分の1を超える場合に、その超える部分を差し引く制度です（同条第1項）。
          </p>
        </section>

        <section id="season" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">住民税と引越しの繁忙期</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">住民税は1月1日の住所地で決まる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人の住民税（道府県民税・市町村民税）の賦課期日は、その年度の初日の属する年の1月1日です（地方税法第39条・第318条）。市町村内に住所を有する個人とは、住民基本台帳に記録されている人をいいます（同法第294条第2項）。このため、年末年始をまたいで引越す場合は、転入届の時期によって翌年度の住民税を課税する市区町村が変わる場合があります。退職時期による一括徴収・普通徴収の違いは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税は転職・退職でどう変わるか</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">3月中旬〜4月上旬は最繁忙期</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省は、引越しの依頼が3月から4月に集中し、3月の引越件数は通常月の約2倍になるとして、引越時期の分散を呼びかけています（令和8年1月28日の報道発表）。同じ資料の別添1は、3月中旬〜4月上旬を例年の最繁忙期とし、ドライバーと車両の両面から対応が難しくなっていると説明しています。時期をずらした利用者の声として、3月末の土日と比べて引越代金が安くなった、予約が取りやすくなったといった意見も紹介されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            4月1日入社の転職では、退職日と引越しが最繁忙期に重なりやすくなります。入社日は内定後に調整できる場合があるため、引越しの予約状況を見ながら入社日を相談することも選択肢になります。転職活動を始める月の考え方は<Link href="/knowledge/best-timing/" className="text-blue-600 hover:underline">エンジニア転職は何月がベストか</Link>をご覧ください。
          </p>
        </section>

        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内定から引越しまでに確認したいこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの転職では、リモートワークの可否や出社の頻度によって、引越しが必要かどうか自体が変わります。内定から引越しまでの間に、次の点を確認しておくと時期を決めやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>勤務地と出社の頻度、就業場所の変更の範囲（労働条件通知書）</li>
            <li>転職先が引越し費用を負担するか。負担する場合の上限額、対象期間（入社前の引越しも対象か）、精算の方法</li>
            <li>住宅手当・社宅の有無と、入居できる時期</li>
            <li>入社日を引越しの日程に合わせて調整できるか</li>
            <li>退職から入社まで間が空く場合、健康保険を国民健康保険・任意継続・扶養のどれにするか</li>
            <li>ハローワークや職業紹介事業者の紹介で就職し、雇用保険の移転費の要件に当たる可能性があるか</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            家族と一緒に引越す場合の判断の観点は<Link href="/knowledge/family/" className="text-blue-600 hover:underline">家族持ちエンジニアの転職</Link>、勤務地を固定したい場合の求人の見極め方は<Link href="/purpose/no-relocation/" className="text-blue-600 hover:underline">転勤なしの転職</Link>、通勤距離が変わる場合の通勤手当の非課税限度額は<Link href="/knowledge/commuting-allowance/" className="text-blue-600 hover:underline">通勤手当</Link>でご説明しています。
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
            <li>e-Gov 法令検索「住民基本台帳法」（第22条・第23条・第24条・第52条）：<a href="https://laws.e-gov.go.jp/law/342AC0000000081" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/342AC0000000081</a></li>
            <li>e-Gov 法令検索「国民健康保険法施行規則」（第2条・第3条・第4条・第12条・第13条）：<a href="https://laws.e-gov.go.jp/law/333M50000100053" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/333M50000100053</a></li>
            <li>e-Gov 法令検索「地方税法」（第39条・第294条・第318条）：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>e-Gov 法令検索「雇用保険法」（第58条）：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>e-Gov 法令検索「雇用保険法施行規則」（第86条〜第92条）：<a href="https://laws.e-gov.go.jp/law/350M50002000003" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/350M50002000003</a></li>
            <li>e-Gov 法令検索「所得税法」（第9条第1項第4号・第57条の2）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>e-Gov 法令検索「所得税法施行令」（第167条の3第3項）：<a href="https://laws.e-gov.go.jp/law/340CO0000000096" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340CO0000000096</a></li>
            <li>e-Gov 法令検索「道路交通法」（第94条）：<a href="https://laws.e-gov.go.jp/law/335AC0000000105" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/335AC0000000105</a></li>
            <li>e-Gov 法令検索「民法」（第140条・第141条・第143条）：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>国税庁「所得税基本通達 第9条《非課税所得》関係」（9-3 非課税とされる旅費の範囲、9-4 非課税とされる旅費の範囲を超えるものの所得区分）：<a href="https://www.nta.go.jp/law/tsutatsu/kihon/shotoku/02/02.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/law/tsutatsu/kihon/shotoku/02/02.htm</a></li>
            <li>国税庁 タックスアンサー No.1415「給与所得者の特定支出控除」（令和8年4月1日現在法令等）：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1415.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1415.htm</a></li>
            <li>厚生労働省「移転費、広域求職活動費、短期訓練受講費、求職活動関係役務利用費について」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000130693.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000130693.html</a></li>
            <li>厚生労働省・都道府県労働局・ハローワーク リーフレット「『広域求職活動費』と『移転費』のご案内」（3ページ「移転費の支給要件」）：<a href="https://www.mhlw.go.jp/content/11600000/001680246.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001680246.pdf</a></li>
            <li>厚生労働省・都道府県労働局・ハローワーク リーフレット「『移転費』『広域求職活動費』をご活用ください！」（「ご注意ください！」欄）：<a href="https://www.mhlw.go.jp/content/11600000/001680236.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001680236.pdf</a></li>
            <li>日本年金機構「国民年金、厚生年金保険に加入している方・年金を受け取っている方へ（マイナンバーの利用）」（4. 届出を省略できる手続き）：<a href="https://www.nenkin.go.jp/service/seidozenpan/mynumber/hihokenshajukyusha.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/seidozenpan/mynumber/hihokenshajukyusha.html</a></li>
            <li>国土交通省 報道発表資料「引越時期の分散に御協力をお願いします！～3月の引越件数は通常月の約2倍！～」（令和8年1月28日）：<a href="https://www.mlit.go.jp/report/press/jidosha04_hh_000349.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/jidosha04_hh_000349.html</a></li>
            <li>国土交通省 同 報道発表資料（PDF、別添1「繁忙期（3・4月）における円滑な引越のためのポイント」）：<a href="https://www.mlit.go.jp/report/press/content/001978842.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/content/001978842.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "上京して転職すると年収と家賃はどう変わるか", href: "/knowledge/move-to-tokyo-job-change/" },
              { name: "退職後の手続き", href: "/knowledge/after-resignation-procedures/" },
              { name: "住民税は転職・退職でどう変わるか", href: "/knowledge/residence-tax/" },
              { name: "家族持ちエンジニアの転職", href: "/knowledge/family/" },
              { name: "転勤なしの転職", href: "/purpose/no-relocation/" },
              { name: "面接の交通費", href: "/knowledge/interview-transportation-cost/" },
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
