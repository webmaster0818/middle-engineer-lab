import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "源泉徴収票は退職後いつ届く？年の途中で退職した場合の交付期限・転職先の年末調整・確定申告を国税庁資料で確認【2026年】";
const DESCRIPTION =
  "年の途中で退職した場合、給与所得の源泉徴収票は退職の日以後1か月以内に交付されます（所得税法226条1項）。退職月別の交付期限の目安と、転職先の年末調整に間に合うか・確定申告が必要かの早見表、届かないときの手続を国税庁資料で整理しました。";
const URL = "/knowledge/withholding-slip-after-resignation/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "交付期限は「退職の日以後1か月以内」（所得税法226条1項）" },
  { id: "monthly", label: "退職月別の早見表：交付期限の目安と年末調整・確定申告（当サイト作成）" },
  { id: "howtoread", label: "年の途中で退職したときの源泉徴収票の特徴" },
  { id: "new-employer", label: "転職先に提出する場合（年末調整）" },
  { id: "no-job", label: "年内に再就職しない場合（還付申告・確定申告）" },
  { id: "electronic", label: "電子交付（Web明細など）で受け取る場合" },
  { id: "notarrived", label: "期限を過ぎても届かないとき" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職後、源泉徴収票はいつまでにもらえますか？",
    a: "所得税法226条1項は、給与等の支払者は源泉徴収票を作成し、その年の翌年1月31日まで（年の中途において退職した居住者については、その退職の日以後1か月以内）に受給者に交付しなければならないと定めています。国税庁 No.7411 でも、税務署への提出範囲にかかわらず、すべての受給者に対し、年の中途で退職した方の場合は退職の日以後1か月以内に交付しなければならないと説明されています。",
  },
  {
    q: "年の途中で退職した会社の源泉徴収票は、年末調整されていないのですか？",
    a: "国税庁 No.2665 によると、年の中途で退職した人のうち年末調整の対象となるのは、12月に支給されるべき給与等の支払を受けた後に退職した人、死亡によって退職した人、著しい心身の障害のために退職した人、年間の給与総額が136万円以下のパートタイマー等で年内に他から給与を受ける見込みのない人などに限られます。これら以外の中途退職者の源泉徴収票は年末調整前のもので、「給与所得控除後の金額」と「所得控除の額の合計額」の欄は記載されません（国税庁 法定調書の作成と提出の手引）。",
  },
  {
    q: "転職先に前の会社の源泉徴収票を出さないとどうなりますか？",
    a: "国税庁 No.2674 によると、前の勤務先に扶養控除等申告書を提出して受け取った給与がある場合、転職先はその給与を含めて年末調整を行います。前職の給与や源泉徴収税額を源泉徴収票などで確認できないときは年末調整を行うことができず、本人が確定申告で精算することになります。給与を2か所以上から受け、年末調整されなかった給与の収入金額と各種の所得金額（給与所得・退職所得を除く）の合計額が20万円を超える場合は、原則として確定申告が必要です（国税庁 No.1900）。",
  },
  {
    q: "年内に再就職しない場合、源泉徴収票は何に使いますか？",
    a: "年の途中で退職し、年末調整を受けずに源泉徴収税額が納め過ぎとなっているときは、確定申告（還付申告）により還付を受けられる場合があります（国税庁 No.2030）。還付申告書は、その年の翌年1月1日から5年間提出できます。確定申告書等作成コーナーでは、勤務先から交付された給与所得の源泉徴収票をもとに入力するよう案内されています。なお、源泉徴収税額が「0」の方は、申告しても還付される所得税額はありません。",
  },
  {
    q: "期限を過ぎても源泉徴収票が届かない場合はどうすればよいですか？",
    a: "国税庁の案内では、まず期限（中途退職は退職後1か月）を過ぎているかを確認し、勤務先に交付を求めるよう求めています。それでも交付されない場合は、所轄の税務署に「源泉徴収票不交付の届出書」を提出できます（e-Tax または書面）。届出を受けた税務署は勤務先に行政指導を行いますが、行政指導に法律上の拘束力はなく、届出後も本人から継続して交付を求めるよう案内されています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：退職月別の早見表（所得税法190条・226条1項、国税庁 No.2665・No.2674・No.1900・No.2030 で確認、2026年12月15日）
// 「交付期限の目安」は月末に退職した場合の例。期限の起算・満了日の厳密な計算を示すものではありません。
// 「年末調整までの残り」は、転職先の年末調整がその年最後の給与支払時（12月）に行われる前提で、交付期限の目安の月から12月までの月数を当サイトが数えたものです。
const monthRows: { month: string; deadline: string; margin: string; newJob: string; noJob: string }[] = [
  { month: "1月", deadline: "2月末ごろ", margin: "約10か月", newJob: "前職の源泉徴収票を転職先に提出すれば、前職分を含めて年末調整されます", noJob: "年末調整の対象外です。源泉徴収税額が納め過ぎなら還付申告ができます" },
  { month: "2月", deadline: "3月末ごろ", margin: "約9か月", newJob: "同上", noJob: "同上" },
  { month: "3月", deadline: "4月末ごろ", margin: "約8か月", newJob: "同上", noJob: "同上" },
  { month: "4月", deadline: "5月末ごろ", margin: "約7か月", newJob: "同上", noJob: "同上" },
  { month: "5月", deadline: "6月末ごろ", margin: "約6か月", newJob: "同上", noJob: "同上" },
  { month: "6月", deadline: "7月末ごろ", margin: "約5か月", newJob: "同上", noJob: "同上" },
  { month: "7月", deadline: "8月末ごろ", margin: "約4か月", newJob: "同上", noJob: "同上" },
  { month: "8月", deadline: "9月末ごろ", margin: "約3か月", newJob: "同上", noJob: "同上" },
  { month: "9月", deadline: "10月末ごろ", margin: "約2か月", newJob: "同上", noJob: "同上" },
  { month: "10月", deadline: "11月末ごろ", margin: "約1か月", newJob: "期限どおりに届けば間に合う見込みです。届いたら早めに転職先へ提出してください", noJob: "同上" },
  { month: "11月", deadline: "12月末ごろ", margin: "ほぼなし", newJob: "期限が転職先の年末調整の時期と重なります。間に合わない場合は年末調整を行えず、確定申告で精算します（No.2674）", noJob: "同上" },
  { month: "12月", deadline: "翌年1月末ごろ", margin: "なし", newJob: "12月の給与の支払を受けた後に退職した場合は、退職した会社で年末調整の対象になります（No.2665）。それ以外で年内に転職先から給与を受ける場合は、確定申告で精算する可能性が高くなります", noJob: "12月の給与の支払後に退職していれば、退職した会社で年末調整の対象になります。それ以外は還付申告ができます" },
];

export default function WithholdingSlipAfterResignationPage() {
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
          { name: "源泉徴収票は退職後いつ届くか" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          源泉徴収票は退職後いつ届く？年の途中で退職した場合の交付期限・転職先の年末調整・確定申告を国税庁資料で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】源泉徴収票は退職後いつ届くか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>年の途中で退職した場合、給与所得の源泉徴収票は「退職の日以後1か月以内」に交付することが所得税法226条1項で定められています。月末に退職した場合は、翌月末ごろまでが目安です。年末まで在籍した場合の期限（翌年1月31日）とは異なります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・中途退職の源泉徴収票は、原則として年末調整されていないものです（12月の給与を受けた後の退職などを除きます）</li>
              <li>・年内に転職した場合は、転職先に提出すると前職分を含めて年末調整されます。提出できなければ確定申告で精算します</li>
              <li>・年内に再就職しない場合は、還付申告で納め過ぎの所得税が戻る場合があります（翌年1月1日から5年間）</li>
              <li>・期限を過ぎても届かない場合は、勤務先に交付を求めたうえで、税務署に「源泉徴収票不交付の届出書」を提出できます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、所得税法の条文を e-Gov 法令API（v2、2026年12月15日時点）で取得し、国税庁のタックスアンサー、「令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引」、源泉徴収票不交付の届出手続の案内とあわせて、年の途中で退職したときの給与所得の源泉徴収票について整理しました。退職した月ごとに、交付期限の目安と、転職先の年末調整に間に合うか、確定申告が必要になるかを当サイトで早見表にまとめています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          退職金を受け取った場合に交付される「退職所得の源泉徴収票」は別の書類です。こちらは<Link href="/knowledge/retirement-allowance-withholding-slip/" className="text-blue-600 hover:underline">退職金の源泉徴収票（退職所得の源泉徴収票）とは</Link>でご説明しています。源泉徴収票の各欄の読み方は<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い（源泉徴収票の見方）</Link>をご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "所得税法 第121条・第190条・第226条・第242条（e-Gov 法令API v2、2026年12月15日時点の条文）",
            "国税庁 タックスアンサー No.7411・No.2665・No.2674・No.1900・No.2030",
            "国税庁 令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引",
            "国税庁 給与所得の源泉徴収票等の電磁的方法による提供（電子交付）に係るQ＆A",
            "国税庁 源泉徴収票不交付の届出手続・「源泉徴収票不交付の届出書」を提出される前に、ご確認ください",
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

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">交付期限は「退職の日以後1か月以内」（所得税法226条1項）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与所得の源泉徴収票の交付期限は、所得税法226条1項に定められています。2026年12月15日に e-Gov 法令API（v2）で取得した条文は次のとおりです。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            居住者に対し国内において第二十八条第一項（給与所得）に規定する給与等（中略）の支払をする者は、財務省令で定めるところにより、その年において支払の確定した給与等について、その給与等の支払を受ける者の各人別に源泉徴収票二通を作成し、その年の翌年一月三十一日まで（年の中途において退職した居住者については、その退職の日以後一月以内）に、一通を税務署長に提出し、他の一通を給与等の支払を受ける者に交付しなければならない。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.7411 は、給与所得の源泉徴収票は税務署への提出範囲にかかわらず、すべての受給者に対し、その年の翌年の1月31日まで（年の中途で退職した方の場合は、退職の日以後1か月以内）に交付しなければならないと説明しています。税務署に提出しない源泉徴収票であっても、退職者本人への交付は省略されません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、会社が税務署へ提出する期限については、国税庁の手引に「法令上、年の中途で退職した従業員に係る給与所得の源泉徴収票は退職の日以後１か月以内に税務署に提出することとされていますが、運用上の取り扱いとして、翌年1月末までにそのほかの給与所得の源泉徴収票とまとめて提出してもよい」との記載があります。これは税務署への提出に関する取り扱いで、本人への交付期限が延びるものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、所得税法242条6号は、源泉徴収票を交付の期限までに支払を受ける者に交付しなかった者などについて、1年以下の拘禁刑又は50万円以下の罰金を定めています。交付は勤務先の法律上の義務です。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職月別の早見表：交付期限の目安と年末調整・確定申告（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年末調整は、その年最後に給与等の支払をする際に行うこととされています（所得税法190条）。国税庁 No.2665 も、1年を通じて勤務している人や年の中途で就職し年末まで勤務している人の年末調整を「12月に行う年末調整」として説明しています。当サイトでは、この時期と源泉徴収票の交付期限を退職月ごとに並べ、次の表にまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>退職月（月末退職の例）</th>
                  <th className={th}>源泉徴収票の交付期限の目安</th>
                  <th className={th}>転職先の年末調整（12月）までの残り</th>
                  <th className={th}>年内に転職した場合</th>
                  <th className={th}>年内に再就職しない場合</th>
                </tr>
              </thead>
              <tbody>
                {monthRows.map((r) => (
                  <tr key={r.month}>
                    <td className={td}>{r.month}</td>
                    <td className={td}>{r.deadline}</td>
                    <td className={td}>{r.margin}</td>
                    <td className={td}>{r.newJob}</td>
                    <td className={td}>{r.noJob}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月15日）。所得税法190条・226条1項、国税庁 No.2665・No.2674・No.2030 で確認しました。「交付期限の目安」は月末に退職した場合の例で、期限の厳密な満了日を示すものではありません。「残り」は、転職先の年末調整が12月の最後の給与支払時に行われる前提で当サイトが数えた月数です。転職先の年末調整の書類の締切は会社ごとに異なるため、実際の提出期限は転職先にご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">表から読み取れる点は次のとおりです。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>1〜9月に退職した場合は、交付期限から年末調整まで2か月以上あり、期限どおりに交付されれば年末調整に間に合う見込みです</li>
            <li>11月・12月に退職して年内に転職した場合は、交付期限が年末調整の時期と重なるか、年末調整より後になります。前職分を年末調整に含められなかった場合は、本人が確定申告で精算します（国税庁 No.2674）</li>
            <li>12月に退職した場合は、12月に支給されるべき給与の支払を受けた後かどうかで扱いが分かれます。支払を受けた後の退職であれば、退職した会社で年末調整の対象になります（国税庁 No.2665）</li>
          </ul>
        </section>

        <section id="howtoread" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年の途中で退職したときの源泉徴収票の特徴</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.2665 によると、年の途中で退職した人のうち年末調整の対象となるのは、次のいずれかに当てはまる人です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>海外支店等に転勤したことなどの理由により非居住者となった人</li>
            <li>死亡によって退職した人</li>
            <li>著しい心身の障害のために退職した人（退職した後に再就職をし給与を受け取る見込みのある人を除きます）</li>
            <li>12月に支給されるべき給与等の支払を受けた後に退職した人</li>
            <li>パートタイマーとして働いている人などが退職した場合で、本年中に支払を受ける給与の総額が136万円以下である人（退職後その年に他の勤務先から給与の支払を受ける見込みのある人を除きます）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            これら以外の中途退職者の源泉徴収票は、年末調整をしていないものです。国税庁の手引では、各欄の記載方法を次のように定めています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>欄</th>
                  <th className={th}>年末調整をしていない源泉徴収票での記載（国税庁の手引）</th>
                  <th className={th}>確認のポイント（当サイト整理）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>支払金額</td>
                  <td className={td}>令和8年中に支払の確定した給与等の総額。作成日現在で未払のものがあるときは、その未払額を内書きします</td>
                  <td className={td}>退職した会社で、その年の1月から退職までに支払が確定した給与・賞与の合計です</td>
                </tr>
                <tr>
                  <td className={td}>給与所得控除後の金額（調整控除後）</td>
                  <td className={td}>年末調整を実施した受給者の源泉徴収票にのみ記載します</td>
                  <td className={td}>空欄であれば、年末調整されていない源泉徴収票です</td>
                </tr>
                <tr>
                  <td className={td}>所得控除の額の合計額</td>
                  <td className={td}>年末調整を実施した受給者の源泉徴収票にのみ記載します</td>
                  <td className={td}>同上</td>
                </tr>
                <tr>
                  <td className={td}>源泉徴収税額</td>
                  <td className={td}>年末調整をしない給与等の場合は、令和8年中に源泉徴収すべき所得税及び復興特別所得税の合計額を記載します</td>
                  <td className={td}>毎月の給与・賞与から差し引かれた税額の合計で、1年分の税額として精算された額ではありません</td>
                </tr>
                <tr>
                  <td className={td}>中途就・退職</td>
                  <td className={td}>年の中途で退職した方については、受給者交付用では「退職」欄に「○」を付し、その年月日を記載します</td>
                  <td className={td}>退職日が正しく記載されているかを確認します</td>
                </tr>
                <tr>
                  <td className={td}>支払を受ける者（住所）</td>
                  <td className={td}>中途退職者は、退職時現在の住所又は居所を記載します</td>
                  <td className={td}>退職後に転居した場合は、退職時の住所が記載されます</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">国税庁「令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引」の「支払を受ける者」「支払金額」「給与所得控除後の金額（調整控除後）」「所得控除の額の合計額」「源泉徴収税額」「中途就・退職」各欄の説明をもとに当サイトが作成しました（2026年12月15日確認）。受給者に交付する源泉徴収票には、マイナンバーは記載されません（国税庁 No.7411）。</p>
        </section>

        <section id="new-employer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先に提出する場合（年末調整）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.2674 は、年の中途で就職し年末まで勤務している人も年末調整の対象になるとしたうえで、手順を次のように説明しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>就職前に、その年中にほかの会社などから給与の支払を受けたことがあったかを確認します。ほかの会社などに「給与所得者の扶養控除等（異動）申告書」を提出して支払を受けた給与がある人は、それらの給与を含めて年末調整を行います</li>
            <li>ほかの会社などから支払を受けた給与の金額や、その給与から徴収された所得税や社会保険料の額を、その人が交付を受けた「給与所得の源泉徴収票」などで確認します</li>
            <li>この確認ができないときは年末調整を行うことができず、本人が確定申告により所得税等の精算を行います</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            前職分を含めて年末調整をした場合、転職先が作成する源泉徴収票の「支払金額」には前職の給与も含まれ、「摘要」欄に前の支払者の名称、退職年月日、前職で支払われた給与等の金額・源泉徴収税額・社会保険料の金額が記載されます（国税庁の手引「支払金額」欄・「摘要」欄）。転職先から翌年1月以降に受け取る源泉徴収票で、前職分が反映されているかを確認できます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、所得控除（基礎控除や扶養控除など）は、就職した月数であん分せず全額が認められます（国税庁 No.2674）。入社時に転職先へ提出する書類の全体は<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link>をご覧ください。
          </p>
        </section>

        <section id="no-job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年内に再就職しない場合（還付申告・確定申告）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年の途中で退職し、その年に再就職しない場合は、上記の例外に当たらない限り年末調整は行われません。国税庁 No.2030 は、還付申告ができる例として「年の途中で退職し、年末調整を受けずに源泉徴収税額が納め過ぎとなっているとき」を挙げています。還付申告書は、確定申告期間とは関係なく、その年の翌年1月1日から5年間提出できます。源泉徴収税額が「0」の方は、申告しても還付される所得税額はないと説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            確定申告書等作成コーナーでは、給与の収入は「勤務先等から交付された給与所得の源泉徴収票を基に入力」するよう案内されています。還付申告をする場合も、退職した会社の源泉徴収票が必要になります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            一方、年内に転職したものの前職の源泉徴収票を転職先に提出しなかった場合など、給与を2か所以上から受けていて、年末調整されなかった給与の収入金額と各種の所得金額（給与所得・退職所得を除く）の合計額が20万円を超える人は、原則として確定申告が必要です（国税庁 No.1900、所得税法121条1項2号）。失業保険を受け取った年の申告書の書き方や、ケース別の申告の要否は<Link href="/knowledge/unemployment-insurance-tax-return/" className="text-blue-600 hover:underline">失業保険をもらった年の確定申告</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="electronic" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">電子交付（Web明細など）で受け取る場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税法226条4項により、給与等の支払者は、受給者の承諾を得て、源泉徴収票の交付に代えて記載事項を電磁的方法により提供（電子交付）できます。この場合、同条5項により源泉徴収票を交付したものとみなされます。ただし、受給者の請求があるときは、源泉徴収票（書面）を交付しなければなりません（226条4項ただし書）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の電子交付Q＆A（問1・問2）によると、給与所得の源泉徴収票については、令和5年度・令和6年度の税制改正により、支払者が「期限までに回答がない時は承諾があったものとみなす」旨をあらかじめ通知し、期限までに回答がなかった場合には、承諾があったものとみなすことができるとされています。書面での交付を希望する場合の請求方法は決められておらず、電子メールや書面など適宜の方法で請求して差し支えないとされています（問14）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            在職中に給与明細をWebで受け取っていた方は、退職後の源泉徴収票も同じ方法で提供されている場合があります。届いていないと思ったときは、まず退職した会社の案内を確認し、閲覧できない場合は書面での交付を請求してください。
          </p>
        </section>

        <section id="notarrived" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">期限を過ぎても届かないとき</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の「源泉徴収票不交付の届出手続」では、源泉徴収票の交付期限を「中途退職は退職後1月」「上記以外は翌年1月31日」とし、期限の経過後に随時、届出書を提出できると案内しています。届出の前に確認するよう求めている国税庁のフローチャートの要点は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>雇用契約に基づく給与か（請負契約に基づく報酬などでは、給与所得の源泉徴収票は発行されません）</li>
            <li>交付期限を経過しているか（経過していなければ、勤務先で事務手続中の場合があります）</li>
            <li>一度交付を受けた源泉徴収票の再発行を求めるものではないか（再発行は本人が勤務先に依頼します）</li>
            <li>勤務先に交付を求めたか（いつ・どこで・誰に・どのような方法で・どのようなやりとりをしたかをメモ等に残します）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            それでも交付を受けられない場合は、納税地を所轄する税務署に「源泉徴収票不交付の届出書」を e-Tax または書面で提出します。添付書類は、給与支払明細書が保存されている場合はその写しと、勤務先に交付を求めたことが分かる書類等です。届出を受けた税務署は勤務先に行政指導を行いますが、行政指導に法律上の拘束力はなく、届出後も本人から継続して交付を求めるよう案内されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            届出の詳しい流れは<Link href="/knowledge/retirement-allowance-withholding-slip/#notarrived" className="text-blue-600 hover:underline">退職金の源泉徴収票が届かないときの対応</Link>でもご説明しています。年末調整の書類締切に間に合わない場合は、転職先の担当者に状況を伝え、確定申告で精算する方法も含めてご相談ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職金の源泉徴収票：<Link href="/knowledge/retirement-allowance-withholding-slip/" className="text-blue-600 hover:underline">退職金の源泉徴収票（退職所得の源泉徴収票）とは</Link></li>
            <li>源泉徴収票の各欄の読み方：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い（源泉徴収票の見方）</Link></li>
            <li>退職後の健康保険・年金・税金の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>年内に再就職しない場合の申告：<Link href="/knowledge/unemployment-insurance-tax-return/" className="text-blue-600 hover:underline">失業保険をもらった年の確定申告</Link></li>
            <li>退職後の住民税：<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link></li>
          </ul>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 所得税法（2026年12月15日時点、第121条・第190条・第226条・第242条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?asof=2026-12-15</a></li>
            <li>国税庁 タックスアンサー No.7411 「給与所得の源泉徴収票」の提出範囲と提出枚数等：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/hotei/7411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/hotei/7411.htm</a></li>
            <li>国税庁 タックスアンサー No.2665 年末調整の対象となる人：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2665.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2665.htm</a></li>
            <li>国税庁 タックスアンサー No.2674 中途就職者の年末調整：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm</a></li>
            <li>国税庁 タックスアンサー No.1900 給与所得者で確定申告が必要な人：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm</a></li>
            <li>国税庁 タックスアンサー No.2030 還付申告：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm</a></li>
            <li>国税庁 令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引（給与所得の源泉徴収票 提出する必要がある方）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-1.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-1.htm</a></li>
            <li>同手引（その他の注意事項）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-4.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-4.htm</a></li>
            <li>同手引（「支払を受ける者」欄）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-2.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-2.htm</a></li>
            <li>同手引（「支払金額」欄）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-4.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-4.htm</a></li>
            <li>同手引（「給与所得控除後の金額（調整控除後）」欄）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-5.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-5.htm</a></li>
            <li>同手引（「所得控除の額の合計額」欄）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-6.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-6.htm</a></li>
            <li>同手引（「源泉徴収税額」欄）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-7.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-7.htm</a></li>
            <li>同手引（「中途就・退職」欄）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-27.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-27.htm</a></li>
            <li>同手引（「摘要」欄）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-30.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/2-3-30.htm</a></li>
            <li>国税庁 給与所得の源泉徴収票等の電磁的方法による提供（電子交付）に係るQ＆A：<a href="https://www.nta.go.jp/publication/pamph/hotei/denshikofu-qa/answer.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/denshikofu-qa/answer.htm</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「給料、賃金、賞与などの収入がある場合」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat21e/cid443.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat21e/cid443.html</a></li>
            <li>国税庁 F5-4 源泉徴収票不交付の届出手続：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100017.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100017.htm</a></li>
            <li>国税庁「源泉徴収票不交付の届出書」を提出される前に、ご確認ください（PDF）：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/0023005-034.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/0023005-034.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職金の源泉徴収票（退職所得の源泉徴収票）とは", href: "/knowledge/retirement-allowance-withholding-slip/" },
              { name: "退職後の手続き【健康保険・年金・失業給付】", href: "/knowledge/after-resignation-procedures/" },
              { name: "失業保険をもらった年の確定申告", href: "/knowledge/unemployment-insurance-tax-return/" },
              { name: "収入と所得の違い（源泉徴収票の見方）", href: "/knowledge/income-vs-shotoku/" },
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
