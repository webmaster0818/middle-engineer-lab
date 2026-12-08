import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "失業保険の受給中に扶養に入れるか｜基本手当日額3,611円の基準・待期中の扱い・税の配偶者控除【2026年】";
const DESCRIPTION =
  "失業保険（雇用保険の基本手当）の受給中に配偶者の健康保険の扶養に入れるかを、日本年金機構の基準（日額3,611円以下）と当サイトの計算で解説します。待期期間中の扱い、国民年金第3号被保険者、配偶者控除の判定に基本手当が含まれない点も公式情報で整理しています。";
const URL = "/knowledge/unemployment-insurance-fuyou/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "criteria", label: "健康保険の被扶養者の収入要件（130万円・150万円・180万円）" },
  { id: "daily", label: "基本手当は日額で判定されます（3,611円・4,166円・4,999円）" },
  { id: "calc", label: "離職前の賃金がいくら以上だと扶養から外れるか（当サイト計算）" },
  { id: "timing", label: "待期期間・給付制限期間・受給終了後の扱い" },
  { id: "kumiai", label: "健康保険組合の場合（加入先による違い）" },
  { id: "nenkin", label: "国民年金第3号被保険者の扱い" },
  { id: "tax", label: "税の配偶者控除・扶養控除では基本手当は所得に含まれません" },
  { id: "compare", label: "社会保険と税の扶養の比較表（当サイト作成）" },
  { id: "steps", label: "退職から受給終了までの手続きの順序" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "失業保険を受給しながら夫（妻）の健康保険の扶養に入ることはできますか？",
    a: "基本手当日額によります。日本年金機構は、雇用保険等の受給者の場合、日額3,611円以下であれば収入要件を満たすと案内しています（60歳未満で、19歳以上23歳未満の子などに当たらない場合）。基本手当日額が3,612円以上の場合は、基本手当の支給が始まった時点で扶養から外れる届出が必要です。収入要件のほか、同居の場合は被保険者の収入の半分未満であることなどの要件もあります。",
  },
  {
    q: "失業保険の総額が130万円未満なら扶養に入れますか？",
    a: "総額では判定されません。被扶養者の年間収入は、被扶養者に該当する時点以降の年間の見込み収入額で判定され、雇用保険の受給者は日額で判断するものとされています。所定給付日数が短く受給総額が130万円未満になる場合でも、日額が3,612円以上であれば受給期間中は被扶養者になれません。",
  },
  {
    q: "待期期間や給付制限期間中は扶養に入れますか？",
    a: "日本年金機構は、雇用保険の待期期間中でも収入要件を満たしている場合は被扶養者として認定できると案内しています。給付制限期間については同機構の案内に明記がないため、加入先の健康保険にご確認ください。なお、ITS健保（関東ITソフトウェア健康保険組合）は、受給開始までの期間は被扶養者となることができると案内しています。",
  },
  {
    q: "失業保険の受給が終わったら、また扶養に入れますか？",
    a: "他の収入が収入要件の範囲内であれば、改めて被扶養者の届出ができます。日本年金機構は、雇用保険失業給付の受給終了により収入要件を満たす場合の添付書類として、雇用保険受給資格者証または雇用保険受給資格通知の写しを挙げています。",
  },
  {
    q: "失業保険は配偶者控除の判定で収入に含まれますか？",
    a: "含まれません。国税庁は、雇用保険法に基づく求職者給付は同法第10条の失業等給付に当たり、同法第12条により課税されないため、控除対象配偶者に該当するかどうかを判定する場合の合計所得金額に含める必要はないと説明しています。ただし、退職するまでに受け取った給与は合計所得金額の計算に含まれます。",
  },
  {
    q: "扶養から外れた期間の国民年金はどうなりますか？",
    a: "20歳以上60歳未満で厚生年金保険に加入していない方は、第3号被保険者に当たらない期間は国民年金の第1号被保険者となり、保険料を自分で納めます。令和8年度の国民年金保険料は月額17,920円です。失業した場合には、申請により保険料が免除される「失業等による特例免除」の制度があります。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 日本年金機構・協会けんぽ・ITS健保（2026年12月9日確認）
const criteriaRows: { who: string; year: string; daily: string; note: string }[] = [
  { who: "60歳未満（下記以外）", year: "130万円未満", daily: "3,611円以下", note: "日本年金機構が日額3,611円以下と明記" },
  { who: "19歳以上23歳未満（被保険者の配偶者を除く）", year: "150万円未満", daily: "4,166円以下", note: "扶養認定日が令和7年10月1日以降の場合。日額はITS健保の掲載値" },
  { who: "60歳以上、または障害厚生年金を受けられる程度の障害がある方", year: "180万円未満", daily: "4,999円以下", note: "日額はITS健保の掲載値" },
];

// 当サイト計算：60歳未満の基本手当日額（令和8年8月1日以降の給付率で計算、2026年12月9日）
const calcRows: { month: string; wage: string; kihon: string; judge: string }[] = [
  { month: "120,000円", wage: "4,000円", kihon: "3,200円", judge: "3,611円以下（収入要件を満たします）" },
  { month: "135,000円", wage: "4,500円", kihon: "3,600円", judge: "3,611円以下（収入要件を満たします）" },
  { month: "140,000円", wage: "4,666円", kihon: "3,732円", judge: "3,612円以上（受給中は外れます）" },
  { month: "200,000円", wage: "6,666円", kihon: "5,036円", judge: "3,612円以上（受給中は外れます）" },
  { month: "300,000円", wage: "10,000円", kihon: "6,307円", judge: "3,612円以上（受給中は外れます）" },
  { month: "400,000円", wage: "13,333円", kihon: "6,744円", judge: "3,612円以上（受給中は外れます）" },
];

// 当サイト作成：社会保険の扶養と税の扶養の比較（2026年12月9日確認）
const compareRows: { item: string; shaho: string; zei: string }[] = [
  { item: "判定の対象", shaho: "健康保険の被扶養者・国民年金第3号被保険者", zei: "所得税の配偶者控除・扶養控除" },
  { item: "基本手当（失業保険）", shaho: "収入に含まれます", zei: "非課税のため合計所得金額に含まれません" },
  { item: "判定の基準", shaho: "年間収入130万円未満など（基本手当は日額3,611円以下など）", zei: "配偶者控除：合計所得金額62万円以下（給与のみの場合は給与収入136万円以下、令和8年分）" },
  { item: "判定の時点", shaho: "被扶養者に該当する時点以降の年間の見込み収入額", zei: "その年の12月31日の現況（1月〜12月の合計所得金額）" },
  { item: "退職前の給与", shaho: "退職後の見込みで判定するため、退職により収入がなくなれば原則として含みません", zei: "その年に受け取った給与は合計所得金額に含まれます" },
];

export default function UnemploymentInsuranceFuyouPage() {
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
          { name: "失業保険の受給中の扶養" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          失業保険の受給中に扶養に入れるか｜基本手当日額3,611円の基準・待期中の扱い・税の配偶者控除
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月9日 | 公式資料の確認日: 2026年12月9日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】失業保険を受給しながら扶養に入れるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              健康保険の扶養（被扶養者）は、基本手当の日額で判定されます。60歳未満の方は基本手当日額が3,611円以下であれば収入要件を満たし、3,612円以上であれば支給が始まった時点で扶養から外れます。一方、税の配偶者控除・扶養控除では、基本手当は非課税のため所得に含まれません。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・基本手当は健康保険の被扶養者の収入に含まれます（日本年金機構）</li>
              <li>・当サイトの計算では、離職前6か月の賃金が月平均約13.5万円を超えると、60歳未満の方の基本手当日額は3,612円以上になります</li>
              <li>・待期期間中は、収入要件を満たしていれば被扶養者として認定できるとされています</li>
              <li>・給付制限期間の扱いは公式案内に明記がなく、健康保険組合によって異なる場合があります</li>
              <li>・配偶者控除の判定では、基本手当は合計所得金額に含まれません（国税庁、雇用保険法第12条）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          退職後に失業保険（雇用保険の基本手当）を受給する方が、配偶者や親の健康保険の被扶養者になれるかどうかは、日本年金機構と各保険者が公表している基準で判定されます。本記事では、協会けんぽ・日本年金機構・厚生労働省・国税庁の公式情報をもとに、扶養の判定に絞って解説します。基準日額を超える賃金の水準は、厚生労働省が公表している令和8年8月1日以降の給付率をもとに当サイトで計算しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          基本手当の受給要件、給付制限、所定給付日数、手続きの流れは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。退職後の健康保険を任意継続にするか国民健康保険にするかは<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>をご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月9日"
          sources={[
            "日本年金機構（被扶養者にするときの手続き・19歳以上23歳未満の年間収入要件・労働契約内容による認定・第3号被保険者・国民年金保険料）",
            "全国健康保険協会（協会けんぽ）令和8年度被扶養者資格の再確認について",
            "厚生労働省 雇用保険の基本手当日額の変更（令和8年8月1日実施）、ハローワークインターネットサービス 基本手当について",
            "国税庁 タックスアンサー No.1180・No.1190・No.1191、確定申告書等作成コーナー よくある質問",
            "雇用保険法 第10条・第12条（e-Gov 法令API）、ITS健保 被扶養者に入れるとき・被扶養者Q&A",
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

        <section id="criteria" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">健康保険の被扶養者の収入要件（130万円・150万円・180万円）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽの被扶養者の届出は日本年金機構が受け付けており、協会けんぽも被扶養者の範囲や収入の要件については日本年金機構のページを参照するよう案内しています。日本年金機構によると、被扶養者に該当するのは、日本国内に住所を有し、被保険者により主として生計を維持されている方で、次の収入要件と同一世帯の条件を満たす場合です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>年間収入130万円未満（60歳以上または障害者の場合は180万円未満）</li>
            <li>同居の場合は、収入が被保険者の収入の半分未満であること</li>
            <li>別居の場合は、収入が被保険者からの仕送り額未満であること</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間収入は過去の収入ではなく、被扶養者に該当する時点および認定された日以降の年間の見込み収入額をいいます。被扶養者の収入には、雇用保険の失業等給付、公的年金、健康保険の傷病手当金や出産手当金も含まれます。退職によって給与収入がなくなった場合でも、基本手当を受給している間は、基本手当が収入として扱われます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、令和7年度税制改正を受けて、扶養認定日が令和7年10月1日以降で、扶養認定を受ける方（被保険者の配偶者を除く）が19歳以上23歳未満の場合は、年間収入要件が150万円未満に変わりました。年齢は扶養認定日が属する年の12月31日時点で判定します。協会けんぽの令和8年度の被扶養者資格の再確認でも、130万円（60歳以上は180万円、19歳以上23歳未満かつ配偶者でない場合は150万円）が基準として示されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、令和8年4月1日以降は、収入が給与収入のみの方について、労働条件通知書などの労働契約の内容から年間収入を判定する取扱いが始まっています。この取扱いは給与収入のみの場合に限られるため、基本手当を受給している方は対象になりません。
          </p>
        </section>

        <section id="daily" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本手当は日額で判定されます（3,611円・4,166円・4,999円）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は、雇用保険等の受給者の場合、日額3,611円以下であれば収入要件を満たすと案内しています。また、雇用保険の待期期間中でも収入要件を満たしていれば被扶養者として認定できる一方、基本手当（3,612円以上）の支給が始まった場合は扶養削除の届出が必要になるとしています。所定給付日数や受給総額ではなく、1日当たりの金額で判定される点にご注意ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>扶養認定を受ける方</th>
                  <th className={th}>年間収入の基準</th>
                  <th className={th}>雇用保険受給者の日額の基準</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {criteriaRows.map((r) => (
                  <tr key={r.who}>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.year}</td>
                    <td className={td}>{r.daily}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：日本年金機構「従業員（健康保険・厚生年金保険の被保険者）が家族を被扶養者にするとき、被扶養者に異動があったときの手続き」「19歳以上23歳未満の方の被扶養者認定における年間収入要件が変わります」、ITS健保「被扶養者に入れるとき」（いずれも2026年12月9日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトで確かめたところ、日額の基準は年間収入の基準を360日で割った値と一致します。130万円÷360日＝3,611.1円で、日本年金機構が示す3,611円と同じです。150万円÷360日＝4,166.7円、180万円÷360日＝5,000円となり、ITS健保が掲載している4,166円以下・4,999円以下と一致します。日本年金機構のページには150万円・180万円に対応する日額の記載がないため、60歳以上の方や19歳以上23歳未満の方は、加入先の健康保険で基準日額をご確認ください。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">離職前の賃金がいくら以上だと扶養から外れるか（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本手当日額は、離職した日の直前の6か月に毎月決まって支払われた賃金（賞与等を除く）の合計を180で割った「賃金日額」に、50〜80%（60歳〜64歳は45〜80%）の給付率を掛けて算出されます。賃金が低いほど給付率は高くなります。厚生労働省によると、令和8年8月1日以降、60歳未満の方の給付率は、賃金日額3,203円以上5,480円以下の範囲で80%、5,480円超13,490円以下の範囲で80%から50%へ逓減し、基本手当日額の最低額は2,562円、30歳以上45歳未満の最高額は8,270円です。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-7 mb-4">
            <p className="font-bold mb-1">基準日額3,611円との境目（60歳未満、当サイト計算）</p>
            <p>賃金日額4,514円 × 80% ＝ 3,611円（3,611.2円の1円未満を切り捨て）→ 収入要件を満たします</p>
            <p>賃金日額4,515円 × 80% ＝ 3,612円 → 受給が始まると扶養から外れます</p>
            <p>賃金日額4,515円 × 180 ＝ 812,700円（離職前6か月の賃金合計）、月平均135,450円</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            つまり、60歳未満の方は、離職前6か月の賃金（残業代や各種手当を含み、賞与を除く）が月平均でおおむね13.5万円を超えると、基本手当日額が3,612円以上となり、受給期間中は被扶養者になれません。同じ方法で計算すると、19歳以上23歳未満（配偶者を除く）の方の基準日額4,166円を超えるのは、賃金日額5,209円以上（6か月の賃金合計937,620円以上、月平均156,270円以上）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>離職前6か月の月平均賃金</th>
                  <th className={th}>賃金日額</th>
                  <th className={th}>基本手当日額（60歳未満）</th>
                  <th className={th}>基準日額3,611円との比較</th>
                </tr>
              </thead>
              <tbody>
                {calcRows.map((r) => (
                  <tr key={r.month}>
                    <td className={td}>{r.month}</td>
                    <td className={td}>{r.wage}</td>
                    <td className={td}>{r.kihon}</td>
                    <td className={td}>{r.judge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月9日）。厚生労働省「雇用保険の基本手当日額の変更～8月1日（土）から実施～」（令和8年7月31日）別添2の給付率（60歳未満）を用い、逓減区間は 賃金日額×0.8−0.3×（賃金日額−5,480）÷（13,490−5,480）×賃金日額 で計算し、1円未満を切り捨てています。この式で、同資料に例示された賃金日額6,000円→4,683円、9,000円→6,013円と一致することを確認しました。月平均賃金×6÷180で賃金日額を求めています。実際の基本手当日額は、ハローワークが交付する雇用保険受給資格者証でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトの計算では、離職前の月給が20万円の方の基本手当日額は5,036円で、基準日額の約1.4倍です。正社員としてフルタイムで勤務していた方の多くは、基本手当の受給期間中は配偶者等の健康保険の被扶養者にならず、任意継続または国民健康保険に加入することになります。60歳以上65歳未満の方は給付率の計算方法が異なるため、上の表は当てはまりません。
          </p>
        </section>

        <section id="timing" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">待期期間・給付制限期間・受給終了後の扱い</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">待期期間（7日間）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は、雇用保険の待期期間中でも収入要件を満たしている場合は被扶養者として認定できると案内しています。基本手当日額が3,612円以上の方は、待期期間中に被扶養者となった後、基本手当の支給が始まった時点で扶養削除の届出が必要です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">給付制限期間（自己都合退職の場合など）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが確認した日本年金機構の案内には、給付制限期間中の扱いは明記されていません。ITS健保は、雇用保険の受給開始までの期間は被扶養者となることができると案内しています。給付制限期間の扱いは保険者によって異なる可能性があるため、加入先の健康保険にご確認ください。給付制限の期間そのものについては<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の受給と転職</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">受給が終わった後・受給しない場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は、収入要件確認のための添付書類として、退職したことにより収入要件を満たす場合は退職証明書または雇用保険被保険者離職票の写し、雇用保険失業給付受給中の場合または受給終了により収入要件を満たす場合は雇用保険受給資格者証または雇用保険受給資格通知の写しを挙げています。受給が終わった後は、他の収入が基準内であれば改めて被扶養者の届出ができます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            早期に再就職して再就職手当を受け取る場合の扱いは、本記事の範囲外です。再就職手当の支給要件は<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件</Link>でご説明しています。
          </p>
        </section>

        <section id="kumiai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">健康保険組合の場合（加入先による違い）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者等が健康保険組合に加入している場合、被扶養者の認定は各健康保険組合が行います。年間収入130万円未満などの基準は共通していますが、提出書類や、待期期間・給付制限期間の扱いは組合によって異なる場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            例として、IT企業が多く加入するITS健保は、被扶養者Q&Aで次のように案内しています（2026年12月9日確認）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>雇用保険（失業給付）を受給している場合、原則として被扶養者の認定は行いません。ただし、受給日額が60歳未満の方は3,612円未満、60歳以上の方は5,000円未満であれば認定できます</li>
            <li>受給開始までの期間は被扶養者となることができます。受給日額が3,612円（60歳以上は5,000円）以上の場合は、受給が開始された時点で被扶養者から外す手続きが必要です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            ITS健保の詳細は<Link href="/knowledge/its-kenpo/" className="text-blue-600 hover:underline">ITS健保とは</Link>でご説明しています。その他の健康保険組合や共済組合に加入している場合は、配偶者等の勤務先の人事担当部署または加入先の保険者に、失業給付受給中の認定基準と必要書類をご確認ください。
          </p>
        </section>

        <section id="nenkin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国民年金第3号被保険者の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は、厚生年金に加入している第2号被保険者に扶養されている20歳以上60歳未満の配偶者で、年収が130万円未満かつ配偶者の年収の2分の1未満の方を第3号被保険者と説明しています。第3号被保険者の保険料は第2号被保険者全体で負担するため、個別に納める必要はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者の健康保険の被扶養者になる手続きと第3号被保険者の手続きは、「健康保険 被扶養者（異動）届 国民年金第3号被保険者関係届」という一つの様式で行います。そのため、基本手当日額が基準を超えて健康保険の被扶養者になれない期間は、第3号被保険者にも該当しません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            日本年金機構は、配偶者の扶養を外れた方で厚生年金保険等に加入しない場合は、国民年金第1号被保険者の加入手続きを行うよう案内しています。手続き先は住所地の市区役所または町村役場です。令和8年度の国民年金保険料は月額17,920円です。収入の減少や失業により保険料の納付が困難な場合は、申請により「失業等による特例免除」を受けられる場合があります。
          </p>
        </section>

        <section id="tax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">税の配偶者控除・扶養控除では基本手当は所得に含まれません</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第10条は、失業等給付を求職者給付・就職促進給付・教育訓練給付・雇用継続給付とし、求職者給付に基本手当を含めています。同法第12条は「租税その他の公課は、失業等給付として支給を受けた金銭を標準として課することができない」と定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁は、雇用保険法に基づく求職者給付は同法第12条により課税されないため、控除対象配偶者に該当するかどうかを判定する場合の合計所得金額に含める必要はないと説明しています。タックスアンサーNo.1190でも、非課税所得は配偶者控除を受けられるかどうかを判定する場合の合計所得金額から除かれるとされています。扶養控除の扶養親族の判定も、同じく年間の合計所得金額で行います。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和8年分の所得税では、控除対象配偶者の合計所得金額の要件は62万円以下で、給与のみの場合は給与収入136万円以下です（令和7年分は58万円以下・給与収入123万円以下）。扶養控除の扶養親族の合計所得金額の要件も、令和8年分から62万円以下とされています。これらの金額は令和8年12月1日に施行され、令和8年分から適用されます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            税の判定はその年の12月31日の現況で、1月から12月までの合計所得金額により行います。退職した年は、退職までに受け取った給与が合計所得金額に含まれます。たとえば令和8年に退職した配偶者の場合、その年の給与収入が136万円以下であれば、基本手当をいくら受け取っていても配偶者控除の所得要件を満たします。給与の額と所得の関係は<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">社会保険と税の扶養の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険・年金の扶養と税の扶養は、基本手当の扱いが反対になります。健康保険では扶養から外れていても、税では配偶者控除を受けられる場合があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>健康保険・国民年金（社会保険の扶養）</th>
                  <th className={th}>所得税（税の扶養）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.shaho}</td>
                    <td className={td}>{r.zei}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月9日）。日本年金機構「従業員が家族を被扶養者にするとき」、国税庁 タックスアンサーNo.1180・No.1190・No.1191、確定申告書等作成コーナー「雇用保険法上の求職者給付を受給している配偶者」の記載によります。住民税の控除の要件は所得税と異なる場合があるため、お住まいの市区町村でご確認ください。</p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職から受給終了までの手続きの順序</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、公式の案内をもとに、次の順で確認することをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>ハローワークで受給資格の決定を受け、雇用保険受給資格者証（または受給資格通知）で基本手当日額を確認します</li>
            <li>基本手当日額が基準日額（60歳未満は3,611円）以下であれば、配偶者等の勤務先を通じて被扶養者（異動）届を提出します。添付書類は雇用保険受給資格者証などの写しです</li>
            <li>基準日額を超える場合は、待期期間（給付制限期間を含むかは加入先に確認）だけ被扶養者になるか、退職直後から任意継続または国民健康保険に加入するかを決めます</li>
            <li>基本手当の支給が始まった時点で被扶養者から外れる場合は、扶養削除の届出と、国民年金第1号被保険者・国民健康保険等の加入手続きを行います</li>
            <li>受給が終わり、収入要件を満たすようになったら、改めて被扶養者の届出を行います</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            待期期間など短期間だけ被扶養者になると、届出の回数が増えます。退職後の健康保険の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>で、退職後の手続き全体は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>基本手当の受給要件・給付制限・手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>ハローワークでの手続き：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークの活用ガイド</Link></li>
            <li>早期に再就職した場合：<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link></li>
            <li>退職後の健康保険の選び方：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月9日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>日本年金機構「従業員（健康保険・厚生年金保険の被保険者）が家族を被扶養者にするとき、被扶養者に異動があったときの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html</a></li>
            <li>日本年金機構「19歳以上23歳未満の方の被扶養者認定における年間収入要件が変わります」：<a href="https://www.nenkin.go.jp/oshirase/taisetu/2025/202508/0819.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/oshirase/taisetu/2025/202508/0819.html</a></li>
            <li>日本年金機構「労働契約内容による年間収入での被扶養者の認定の取り扱いについて」：<a href="https://www.nenkin.go.jp/oshirase/taisetu/jigyosho/2026/202605/0501.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/oshirase/taisetu/jigyosho/2026/202605/0501.html</a></li>
            <li>日本年金機構「第3号被保険者」：<a href="https://www.nenkin.go.jp/service/yougo/tagyo/dai3hihokensha.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/yougo/tagyo/dai3hihokensha.html</a></li>
            <li>日本年金機構「国民年金第1号被保険者の加入手続き」：<a href="https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html</a></li>
            <li>日本年金機構「国民年金保険料」：<a href="https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html</a></li>
            <li>日本年金機構「国民年金保険料の免除制度・納付猶予制度」：<a href="https://www.nenkin.go.jp/service/kokunen/menjo/20150428.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/menjo/20150428.html</a></li>
            <li>全国健康保険協会（協会けんぽ）「事業主・加入者のみなさまへ『令和8年度被扶養者資格の再確認について』」：<a href="https://www.kyoukaikenpo.or.jp/about/business/dependent_status/001/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/about/business/dependent_status/001/</a></li>
            <li>厚生労働省「雇用保険の基本手当日額の変更」（令和8年7月31日）：<a href="https://www.mhlw.go.jp/stf/newpage_74837.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_74837.html</a></li>
            <li>厚生労働省「雇用保険の基本手当日額の変更～8月1日（土）から実施～」（PDF）：<a href="https://www.mhlw.go.jp/content/11607000/001729233.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11607000/001729233.pdf</a></li>
            <li>ハローワークインターネットサービス「基本手当について」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html</a></li>
            <li>国税庁 タックスアンサー No.1180 扶養控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm</a></li>
            <li>国税庁 タックスアンサー No.1190 配偶者の所得がいくらまでなら配偶者控除が受けられるか：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1190.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1190.htm</a></li>
            <li>国税庁 タックスアンサー No.1191 配偶者控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「雇用保険法上の求職者給付を受給している配偶者」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat22a/cid021.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat22a/cid021.html</a></li>
            <li>e-Gov 法令API 雇用保険法 第10条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=10" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=10</a></li>
            <li>e-Gov 法令API 雇用保険法 第12条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=12</a></li>
            <li>ITS健保「被扶養者に入れるとき」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/hifuyou/in/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/hifuyou/in/index.html</a></li>
            <li>ITS健保「被扶養者Q&amp;A」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/hifuyou/qa/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/hifuyou/qa/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "健康保険の任意継続 vs 国保【退職後の選び方】", href: "/knowledge/health-insurance/" },
              { name: "退職後の手続き【健康保険・年金・失業給付】", href: "/knowledge/after-resignation-procedures/" },
              { name: "再就職手当の条件と支給額の計算例", href: "/knowledge/reemployment-allowance/" },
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
