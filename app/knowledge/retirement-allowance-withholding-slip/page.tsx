import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "退職金の源泉徴収票（退職所得の源泉徴収票）とは｜見方・交付期限・確定申告が必要なケースを国税庁資料で確認【2026年】";
const DESCRIPTION =
  "退職金を受け取ると、会社から「退職所得の源泉徴収票・特別徴収票」が退職後1か月以内に交付されます（所得税法226条2項）。支払金額・源泉徴収税額・特別徴収税額などの見方、申告書を出さない場合の20.42％源泉徴収と確定申告、届かないときの手続を国税庁資料で整理しました。";
const URL = "/knowledge/retirement-allowance-withholding-slip/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "what", label: "退職所得の源泉徴収票・特別徴収票とは" },
  { id: "compare", label: "給与所得の源泉徴収票との違い（当サイト作成の比較表）" },
  { id: "deadline", label: "交付の時期（退職の日以後1か月以内）と令和8年分からの変更点" },
  { id: "shinkokusho", label: "「退職所得の受給に関する申告書」を出した場合と出さない場合" },
  { id: "howtoread", label: "源泉徴収票の見方（欄ごとの意味）" },
  { id: "examples", label: "計算例：源泉徴収票に記載される金額（当サイト試算）" },
  { id: "cases", label: "確定申告・転職先への提出が必要なケース" },
  { id: "notarrived", label: "源泉徴収票が届かないときの対応" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職金の源泉徴収票はいつまでにもらえますか？",
    a: "所得税法226条2項は、退職手当等の支払をする者は、源泉徴収票を作成し、その退職の日以後1か月以内に、1通を税務署長に提出し、他の1通を退職手当等の支払を受ける者に交付しなければならないと定めています。国税庁の手引でも、提出範囲にかかわらず、退職後1か月以内に全ての受給者に交付することとされています。",
  },
  {
    q: "退職金の源泉徴収票は転職先に提出する必要がありますか？",
    a: "転職先の年末調整は給与を対象とする手続で、前職分の確認には「給与所得の源泉徴収票」が使われます（国税庁 No.2674）。退職所得は原則として他の所得と分離して課税されるため（国税庁 No.1420）、当サイトでは、年末調整のために退職所得の源泉徴収票の提出が必要になるものではないと整理しています。ただし、同じ年に転職先など別の支払者からも退職手当等を受け取る場合は、「退職所得の受給に関する申告書」に支払済みの退職手当等の源泉徴収票を添付する必要があります（所得税法203条1項）。",
  },
  {
    q: "退職金を受け取ったら確定申告は必要ですか？",
    a: "「退職所得の受給に関する申告書」を提出している場合は、支払者が退職所得の金額に応じた所得税等を源泉徴収するため、原則として確定申告は必要ありません（国税庁 No.1420）。申告書を提出していない場合は、支払金額の20.42％が源泉徴収され、本人が確定申告で精算します。また、医療費控除や寄附金控除などのために確定申告書を提出する場合は、退職所得の金額も含めて申告する必要があります。",
  },
  {
    q: "源泉徴収票の「特別徴収税額」とは何ですか？",
    a: "退職手当等にかかる住民税（市町村民税・道府県民税）として、支払者が退職金から差し引いた税額です。退職所得の金額に市町村民税6％、道府県民税4％の税率を適用して計算します（地方税法328条の3・50条の4）。退職所得の源泉徴収票と特別徴収票は同じ様式で、1枚の書類に所得税と住民税の両方が記載されます。",
  },
  {
    q: "源泉徴収票が届かない場合はどうすればよいですか？",
    a: "まず勤務先に交付を求め、いつ・どこで・誰に・どのような方法で求め、どのような回答があったかを記録してください。交付期限（退職の日以後1か月）を過ぎても交付されない場合は、所轄の税務署に「源泉徴収票不交付の届出書」を提出できます。国税庁によると、届出を受けた税務署は勤務先に交付するよう行政指導を行いますが、行政指導に法律上の拘束力はなく、届出後も本人から継続して交付を求めるよう案内されています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：給与所得の源泉徴収票と退職所得の源泉徴収票の比較（所得税法・国税庁資料で確認、2026年12月9日）
const compareRows: { item: string; kyuyo: string; taishoku: string }[] = [
  {
    item: "根拠条文",
    kyuyo: "所得税法226条1項",
    taishoku: "所得税法226条2項（住民税の特別徴収票は地方税法328条の14）",
  },
  {
    item: "対象となる支払",
    kyuyo: "給与等（給料・賞与など）",
    taishoku: "退職手当等（退職金のほか、退職所得とみなされる一時金を含みます）",
  },
  {
    item: "受給者への交付期限",
    kyuyo: "翌年1月31日まで（年の中途で退職した場合は退職の日以後1か月以内）",
    taishoku: "退職の日以後1か月以内",
  },
  {
    item: "税金の計算",
    kyuyo: "1年分の給与をまとめて年末調整または確定申告で精算します",
    taishoku: "原則として他の所得と分離して計算し、支払の際に源泉徴収されます（国税庁 No.1420）",
  },
  {
    item: "記載される税額",
    kyuyo: "源泉徴収税額（所得税・復興特別所得税）",
    taishoku: "源泉徴収税額（所得税・復興特別所得税）と特別徴収税額（市町村民税・道府県民税）",
  },
  {
    item: "主な使い道",
    kyuyo: "転職先での年末調整、確定申告",
    taishoku: "確定申告をする場合の退職所得の記入、同じ年に別の退職手当等を受け取る場合の申告書への添付",
  },
];

// 当サイト作成：源泉徴収票の主な欄と記載内容（国税庁「退職所得の源泉徴収票」記載要領・令和8年分 法定調書の作成と提出の手引）
const fieldRows: { field: string; meaning: string; check: string }[] = [
  {
    field: "区分（上段・中段・下段）",
    meaning: "上段：申告書に同じ年の他の退職手当等がない旨の記載がある場合／中段：ある旨の記載がある場合／下段：申告書の提出がなく20.42％の税率で源泉徴収した場合",
    check: "金額が下段に記載されている場合、申告書が提出されていない扱いで源泉徴収されています。確定申告での精算が必要です",
  },
  {
    field: "支払金額",
    meaning: "その年中に支払の確定した退職手当等の金額。作成日に未払のものがあるときは、その金額を内書きします",
    check: "退職金の振込額ではなく、税金を差し引く前の金額です",
  },
  {
    field: "源泉徴収税額",
    meaning: "源泉徴収すべき所得税及び復興特別所得税の合計額（支払金額に対応する税額）",
    check: "下の計算例と同じ手順で、勤続年数と支払金額から検算できます",
  },
  {
    field: "特別徴収税額（市町村民税・道府県民税）",
    meaning: "特別徴収すべき地方税の税額（支払金額に対応する税額）",
    check: "退職所得の金額×6％（市町村民税）と×4％（道府県民税）を、それぞれ100円未満切り捨てた額になります",
  },
  {
    field: "退職所得控除額",
    meaning: "源泉徴収税額の計算に当たり控除した金額（万円単位で記載）",
    check: "勤続年数20年以下は40万円×勤続年数（80万円未満なら80万円）、20年超は800万円＋70万円×（勤続年数−20年）",
  },
  {
    field: "勤続年数",
    meaning: "源泉徴収税額の計算の基礎となった勤続年数。1年未満の端数は1年として計算します",
    check: "就職年月日・退職年月日の欄と合わせて、切り上げが正しいかを確認できます",
  },
  {
    field: "摘要",
    meaning: "勤続年数の計算の基礎、短期退職手当等・特定役員退職手当等の金額、同じ年に受けた他の退職手当等の内容など",
    check: "勤続5年以下の場合は、短期退職手当等の金額がここに記載されることがあります",
  },
];

// 当サイト試算：国税庁 No.2732・No.1420 の計算式と「退職所得の源泉徴収税額の速算表」、総務省の住民税の計算方法を用いて計算（2026年12月9日）。
// 支払金額と勤続年数は計算手順を示すための仮の値で、退職金の相場を示すものではありません。
const exampleRows: {
  label: string;
  pay: string;
  years: string;
  deduction: string;
  income: string;
  itax: string;
  city: string;
  pref: string;
  noShinkoku: string;
}[] = [
  { label: "A", pay: "100万円", years: "3年", deduction: "120万円", income: "0円", itax: "0円", city: "0円", pref: "0円", noShinkoku: "204,200円" },
  { label: "B", pay: "600万円", years: "5年", deduction: "200万円", income: "250万円（短期退職手当等）", itax: "155,702円", city: "150,000円", pref: "100,000円", noShinkoku: "1,225,200円" },
  { label: "C", pay: "500万円", years: "10年", deduction: "400万円", income: "50万円", itax: "25,525円", city: "30,000円", pref: "20,000円", noShinkoku: "1,021,000円" },
  { label: "D", pay: "900万円", years: "15年", deduction: "600万円", income: "150万円", itax: "76,575円", city: "90,000円", pref: "60,000円", noShinkoku: "1,837,800円" },
  { label: "E", pay: "1,500万円", years: "22年", deduction: "940万円", income: "280万円", itax: "186,332円", city: "168,000円", pref: "112,000円", noShinkoku: "3,063,000円" },
];

export default function RetirementAllowanceWithholdingSlipPage() {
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
          { name: "退職金の源泉徴収票とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          退職金の源泉徴収票（退職所得の源泉徴収票）とは｜見方・交付期限・確定申告が必要なケースを国税庁資料で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月9日 | 公式資料の確認日: 2026年12月9日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】退職金の源泉徴収票とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>退職金を支払った会社が、支払金額と差し引いた税額を記載して交付する書類で、正式名称は「退職所得の源泉徴収票・特別徴収票」です。所得税法226条2項により、退職の日以後1か月以内に交付することが定められています。毎月の給与や賞与について交付される「給与所得の源泉徴収票」とは別の書類です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・記載内容：支払金額、源泉徴収税額（所得税・復興特別所得税）、特別徴収税額（市町村民税・道府県民税）、退職所得控除額、勤続年数など</li>
              <li>・「退職所得の受給に関する申告書」を提出していれば、原則として確定申告は不要です</li>
              <li>・申告書を提出していないと支払金額の20.42％が源泉徴収され、確定申告で精算します</li>
              <li>・届かない場合は勤務先に交付を求め、それでも交付されなければ税務署に「源泉徴収票不交付の届出書」を提出できます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、所得税法・地方税法の条文を e-Gov 法令API で取得し、国税庁のタックスアンサー、源泉徴収票の記載要領、「令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引」とあわせて、退職所得の源泉徴収票の内容と使い方を整理しました。国税庁の計算式を用いて、勤続年数と支払金額の組み合わせ5例について源泉徴収票に記載される税額を当サイトで試算した結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          退職金にかかる税金の全体像と確定拠出年金の移換については<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">転職時の退職金・確定拠出年金</Link>で、退職時に受け取るその他の書類は<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link>でご説明しています。本記事は退職所得の源泉徴収票に絞って解説します。
        </p>

        <DataNote
          surveyedAt="2026年12月9日"
          sources={[
            "所得税法 第203条・第226条、所得税法施行規則 第94条（e-Gov 法令API）",
            "地方税法 第50条の4・第50条の6・第328条の3・第328条の6・第328条の14（e-Gov 法令API）",
            "国税庁 タックスアンサー No.1420・No.2732・No.2674、退職所得の源泉徴収税額の速算表",
            "国税庁 退職所得の源泉徴収票（記載要領）・令和8年分 法定調書の作成と提出の手引",
            "国税庁 源泉徴収票不交付の届出手続",
            "総務省 退職所得に対する住民税の特別徴収について",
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

        <section id="what" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職所得の源泉徴収票・特別徴収票とは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職金（退職手当等）を支払う会社は、支払の際に所得税等を源泉徴収し（国税庁 No.2732）、あわせて住民税を特別徴収します（地方税法328条の5）。その結果を受給者ごとにまとめた書類が、退職所得の源泉徴収票（所得税）と退職所得の特別徴収票（住民税）です。国税庁の手引では、両者は同じ様式であると説明されており、実際の様式も「退職所得の源泉徴収票・特別徴収票」という1枚の書類になっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税法226条2項は、2026年12月9日に e-Gov 法令API で取得した条文で次のとおり定めています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            居住者に対し国内において第三十条第一項（退職所得）に規定する退職手当等（中略）の支払をする者は、財務省令で定めるところにより、その年において支払の確定した退職手当等について、その退職手当等の支払を受ける者の各人別に源泉徴収票二通を作成し、その退職の日以後一月以内に、一通を税務署長に提出し、他の一通を退職手当等の支払を受ける者に交付しなければならない。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税の特別徴収票についても、地方税法328条の14が、特別徴収義務者は特別徴収票2通を作成し、その退職の日以後1か月以内に、1通を市町村長に提出し、他の1通を退職手当等の支払を受ける者に交付しなければならないと定めています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、国税庁の手引によると、死亡退職により支払われる退職手当等は相続税の対象となり、支払者は「退職手当金等受給者別支払調書」を提出するため、退職所得の源泉徴収票の対象にはなりません。また、所得税法226条4項により、受給者の承諾を得て、源泉徴収票の記載事項を電磁的方法で提供すること（電子交付）もできます。この場合でも、受給者から請求があれば書面の源泉徴収票を交付しなければならないとされています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与所得の源泉徴収票との違い（当サイト作成の比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年の途中で退職して退職金を受け取った場合、会社からは「給与所得の源泉徴収票」と「退職所得の源泉徴収票・特別徴収票」の2種類が交付されます。当サイトでは、両者の違いを条文と国税庁の資料で確認し、次の表に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>給与所得の源泉徴収票</th>
                  <th className={th}>退職所得の源泉徴収票・特別徴収票</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.kyuyo}</td>
                    <td className={td}>{r.taishoku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月9日）。所得税法226条1項・2項、地方税法328条の14、国税庁 No.1420・No.2674、令和8年分 法定調書の作成と提出の手引で確認しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2種類の源泉徴収票は使い道が異なります。転職先の年末調整に必要なのは給与所得の源泉徴収票です。給与所得の源泉徴収票や年末調整については、<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い（源泉徴収票の見方）</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">交付の時期（退職の日以後1か月以内）と令和8年分からの変更点</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">受給者には退職後1か月以内に交付されます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の手引では、受給者への交付について「提出範囲」にかかわらず、退職後1か月以内に全ての受給者に交付するとしています。ただし、源泉徴収票と特別徴収票をそれぞれ作成している場合、特別徴収税額が課されない受給者には、本人からの請求がなければ特別徴収票を交付しなくてよいとされています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">令和8年分から税務署への提出範囲が拡大しました</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            「令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引」によると、退職所得の源泉徴収票の税務署への提出は、これまで法人の役員に支払う退職手当等に限られていましたが、令和8年分からは「令和8年中に支払が確定した退職手当等のすべて」に拡大されました。税務署への提出期限は退職後1か月以内で、令和8年中に退職した受給者分を取りまとめて令和9年2月1日までに提出しても差し支えないとされています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            市区町村に提出する特別徴収票についても、同じ手引では、eLTAX による提出方法が整備されるまでの間は作成・提出を省略できると案内されています。広島市も、令和8年度税制改正により、当分の間は経過措置として市町村への提出を省略できると説明しています。いずれも会社側の提出に関する取り扱いで、受給者への交付が退職後1か月以内である点は変わりません。
          </p>
        </section>

        <section id="shinkokusho" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「退職所得の受給に関する申告書」を出した場合と出さない場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            源泉徴収票に記載される税額は、退職する人が「退職所得の受給に関する申告書」（退職所得申告書）を会社に提出したかどうかで大きく変わります。国税庁の手続案内（A2-29）では、申告書は退職手当等の支払を受ける時までに支払者に提出し、支払者は税務署長から特に求められた場合以外は税務署に提出せず保管すると説明されています。住民税の「退職所得申告書」も同じ用紙です（総務省）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>申告書を提出した場合</th>
                  <th className={th}>申告書を提出していない場合</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>所得税等の源泉徴収</td>
                  <td className={td}>勤続年数から退職所得控除額を計算し、課税退職所得金額に応じた税額を源泉徴収します</td>
                  <td className={td}>支払金額に20.42％の税率を乗じた額を源泉徴収します（1円未満切り捨て）</td>
                </tr>
                <tr>
                  <td className={td}>住民税の特別徴収</td>
                  <td className={td}>退職所得の金額に6％・4％を適用して計算します</td>
                  <td className={td}>その支払う退職手当等の金額について、同じ計算方法で計算します（地方税法50条の6第2項・328条の6第2項）</td>
                </tr>
                <tr>
                  <td className={td}>源泉徴収票の「区分」</td>
                  <td className={td}>上段（同じ年の他の退職手当等がない場合）または中段（ある場合）</td>
                  <td className={td}>下段</td>
                </tr>
                <tr>
                  <td className={td}>確定申告</td>
                  <td className={td}>原則として不要です（医療費控除などで申告する場合は退職所得も記載します）</td>
                  <td className={td}>本人が確定申告を行い、所得税等を精算します</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">国税庁 No.1420・No.2732・手続案内 A2-29・法定調書の作成と提出の手引（「区分」欄）、地方税法50条の6・328条の6をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            所得税については、申告書を出さない場合に一律20.42％で源泉徴収される一方、住民税には同様の一律税率の規定はなく、地方税法の条文上は申告書がない場合も退職所得の金額に6％・4％を適用して計算することとされています。所得税では、下の計算例のとおり、申告書を出した場合と比べて源泉徴収額が大きくなるのが通常で、差額は確定申告で精算することになります。
          </p>
        </section>

        <section id="howtoread" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">源泉徴収票の見方（欄ごとの意味）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁が公表している「退職所得の源泉徴収票」の様式（令和8年8月改訂の書面様式）と記載要領、法定調書の作成と提出の手引から、受給者が確認しておきたい主な欄を整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>欄</th>
                  <th className={th}>記載される内容（国税庁の記載要領・手引）</th>
                  <th className={th}>確認のポイント（当サイト整理）</th>
                </tr>
              </thead>
              <tbody>
                {fieldRows.map((r) => (
                  <tr key={r.field}>
                    <td className={td}>{r.field}</td>
                    <td className={td}>{r.meaning}</td>
                    <td className={td}>{r.check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">国税庁「退職所得の源泉徴収票」記載要領（PDF）および「令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引」の各欄の説明をもとに当サイトが作成しました。受給者交付用の様式には個人番号の欄の記載は要しないとされています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このほか、就職年月日・退職年月日、支払を受ける者の住所と氏名、支払者の名称・所在地が記載されます。住民税は、退職手当等の支払を受けるべき日（通常は退職した日）の属する年の1月1日現在の住所地の市町村が課税すると総務省は説明しています。
          </p>
        </section>

        <section id="examples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算例：源泉徴収票に記載される金額（当サイト試算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            源泉徴収票の税額は、次の手順で検算できます。当サイトでは、国税庁 No.2732・No.1420 の計算式、国税庁「退職所得の源泉徴収税額の速算表」、総務省が示す住民税の計算方法にもとづき、仮の支払金額と勤続年数を用いて5例を計算しました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>勤続年数を求めます（1年未満の端数は1年に切り上げ）</li>
            <li>退職所得控除額：20年以下は40万円×勤続年数（80万円未満は80万円）、20年超は800万円＋70万円×（勤続年数−20年）</li>
            <li>退職所得の金額：（支払金額−退職所得控除額）×1/2（1,000円未満切り捨て）。勤続5年以下（役員等以外）の短期退職手当等で、控除後の金額が300万円を超える部分には1/2を適用しません</li>
            <li>所得税等：速算表により（退職所得の金額×税率−控除額）×102.1％（1円未満切り捨て）</li>
            <li>住民税：退職所得の金額×6％（市町村民税）、×4％（道府県民税）をそれぞれ100円未満切り捨て</li>
          </ol>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>例</th>
                  <th className={th}>支払金額</th>
                  <th className={th}>勤続年数</th>
                  <th className={th}>退職所得控除額</th>
                  <th className={th}>退職所得の金額</th>
                  <th className={th}>源泉徴収税額（申告書あり）</th>
                  <th className={th}>市町村民税</th>
                  <th className={th}>道府県民税</th>
                  <th className={th}>源泉徴収税額（申告書なし・20.42％）</th>
                </tr>
              </thead>
              <tbody>
                {exampleRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={td}>{r.pay}</td>
                    <td className={td}>{r.years}</td>
                    <td className={td}>{r.deduction}</td>
                    <td className={td}>{r.income}</td>
                    <td className={td}>{r.itax}</td>
                    <td className={td}>{r.city}</td>
                    <td className={td}>{r.pref}</td>
                    <td className={td}>{r.noShinkoku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト試算（2026年12月9日）。支払金額と勤続年数は計算手順を示すための仮の値で、退職金の水準を示すものではありません。一般退職手当等（例Bのみ短期退職手当等）、障害者になったことによる退職ではない、前年以前・同じ年に他の退職手当等を受けていない、という前提です。計算に用いた手順は、国税庁 No.2732 の具体例（支払金額800万円・勤続10年2か月で91,890円、2,300万円・勤続29年2か月で380,322円、申告書なし800万円で1,633,600円）と同じ結果になることを確認しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">試算から読み取れる点は次のとおりです。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>例Aのように支払金額が退職所得控除額以下であれば、申告書を提出していれば所得税・住民税とも0円です。申告書がないと204,200円が源泉徴収され、確定申告で精算することになります</li>
            <li>例Bは勤続5年のため短期退職手当等に当たり、控除後の400万円のうち300万円を超える100万円には1/2が適用されず、退職所得の金額は150万円＋100万円＝250万円になります</li>
            <li>例Cでは、申告書がある場合の所得税等25,525円に対し、申告書がない場合は1,021,000円が源泉徴収されます。差額995,475円は確定申告で精算する金額の目安です（他の所得や控除により実際の精算額は異なります）</li>
          </ul>
        </section>

        <section id="cases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">確定申告・転職先への提出が必要なケース</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の資料と所得税法の条文から、退職所得の源泉徴収票を使う場面を当サイトで整理すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>状況</th>
                  <th className={th}>確定申告</th>
                  <th className={th}>源泉徴収票の使い方</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>申告書を提出し、源泉徴収票の区分が上段（他の退職手当等なし）</td>
                  <td className={td}>原則として不要</td>
                  <td className={td}>保管します</td>
                  <td className={td}>国税庁 No.1420</td>
                </tr>
                <tr>
                  <td className={td}>申告書を提出したが、医療費控除・寄附金控除などのために確定申告をする</td>
                  <td className={td}>退職所得の金額を含めて申告します</td>
                  <td className={td}>源泉徴収票の金額を確定申告書に記入します</td>
                  <td className={td}>国税庁 No.1420・手続案内 A2-29</td>
                </tr>
                <tr>
                  <td className={td}>申告書を提出しておらず、20.42％で源泉徴収された（区分が下段）</td>
                  <td className={td}>確定申告で精算します</td>
                  <td className={td}>源泉徴収票の支払金額・源泉徴収税額をもとに申告します</td>
                  <td className={td}>国税庁 No.1420・No.2732</td>
                </tr>
                <tr>
                  <td className={td}>同じ年に、別の支払者からも退職手当等を受け取る</td>
                  <td className={td}>申告書を提出すれば支払者が合算して計算します</td>
                  <td className={td}>後の支払者に出す申告書に、支払済みの退職手当等の源泉徴収票を添付します</td>
                  <td className={td}>所得税法203条1項、国税庁 手続案内 A2-29</td>
                </tr>
                <tr>
                  <td className={td}>転職先の年末調整</td>
                  <td className={td}>-</td>
                  <td className={td}>年末調整で使うのは前職の給与所得の源泉徴収票です</td>
                  <td className={td}>国税庁 No.2674</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月9日）。前年以前に退職手当等を受け取っている場合や、確定拠出年金の老齢給付金を一時金で受け取る場合は、勤続期間の重複により退職所得控除額の計算が変わることがあります（国税庁 No.2732）。該当する場合は税務署にご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            確定申告書等作成コーナーについて、国税庁は、一時勤務しなかった期間があるなど特殊な場合の勤続年数・退職所得控除額の計算には対応していないと説明しています（No.1420）。副業などで確定申告をする場合の全体の流れは<Link href="/knowledge/side-job-tax/" className="text-blue-600 hover:underline">副業の確定申告</Link>を、退職後の住民税の納め方は<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>をご覧ください。
          </p>
        </section>

        <section id="notarrived" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">源泉徴収票が届かないときの対応</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁は「源泉徴収票不交付の届出手続」として、源泉徴収票が支払者から交付されない場合の手続を案内しています。手続根拠は所得税法226条とされ、提出時期は交付期限（中途退職は退職後1か月）の経過後、随時です。当サイトでは、国税庁の案内にもとづき、次の順で対応することをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>交付期限（退職の日以後1か月）を過ぎているかを確認します。期限前であれば事務手続中の場合があります</li>
            <li>電子交付に同意していないか、勤務先の給与明細システムなどに掲載されていないかを確認します（所得税法226条4項）</li>
            <li>勤務先に交付を求めます。国税庁は、①いつ、②どこで、③誰に、④どのような方法で、⑤どのようなやりとりをしたかをメモ等に残すよう案内しています</li>
            <li>それでも交付されない場合、納税地を所轄する税務署に「源泉徴収票不交付の届出書」を提出します（e-Tax または書面）。添付書類は、給与支払明細書が保存されている場合はその写しと、勤務先に交付を求めたことが分かる書類等です</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の留意事項によると、届出書の提出を受けた税務署は勤務先に源泉徴収票を交付するよう行政指導を行いますが、行政指導に法律上の拘束力はなく、相手方の自主的な協力を前提としています。届出後も本人から継続して交付を求めるよう案内されています。また、既に交付された源泉徴収票の再発行はこの手続の対象外で、本人から勤務先に依頼する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、国税庁が届出の前に確認するよう求めているフローチャートと届出書の記載例は、給与所得の源泉徴収票を例に作成されています。退職所得の源泉徴収票について届出をする場合の書き方は、提出前に所轄の税務署にご確認ください。退職時に受け取る書類が届かない場合の一般的な対応は、<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないとき</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職金の税金と確定拠出年金の移換：<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">転職時の退職金・確定拠出年金</Link></li>
            <li>退職時に受け取る書類の比較：<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link></li>
            <li>退職後の健康保険・年金・税金の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>転職先に提出する書類：<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link></li>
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
            <li>e-Gov 法令API 所得税法 第226条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=226</a></li>
            <li>e-Gov 法令API 所得税法 第203条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=203" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=203</a></li>
            <li>e-Gov 法令API 所得税法施行規則 第94条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340M50000040011;article=94" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340M50000040011;article=94</a></li>
            <li>e-Gov 法令API 地方税法 第50条の4：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=50_4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=50_4</a></li>
            <li>e-Gov 法令API 地方税法 第50条の6：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=50_6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=50_6</a></li>
            <li>e-Gov 法令API 地方税法 第328条の3：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_3</a></li>
            <li>e-Gov 法令API 地方税法 第328条の5：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_5" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_5</a></li>
            <li>e-Gov 法令API 地方税法 第328条の6：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_6</a></li>
            <li>e-Gov 法令API 地方税法 第328条の14：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=328_14</a></li>
            <li>国税庁 タックスアンサー No.1420 退職金を受け取ったとき（退職所得）：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1420.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1420.htm</a></li>
            <li>国税庁 タックスアンサー No.2732 退職手当等に対する源泉徴収：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2732.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2732.htm</a></li>
            <li>国税庁 退職所得の源泉徴収税額の速算表：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2732_besshi.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2732_besshi.htm</a></li>
            <li>国税庁 タックスアンサー No.2674 年の中途で就職した人の年末調整：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm</a></li>
            <li>国税庁 手続案内 A2-29 退職所得の受給に関する申告（退職所得申告）：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/gensen/annai/1648_37.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/gensen/annai/1648_37.htm</a></li>
            <li>国税庁 退職所得の源泉徴収票（同合計表）：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100052.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100052.htm</a></li>
            <li>国税庁 【記載要領】退職所得の源泉徴収票（PDF）：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/r08/kisai_chousho02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/r08/kisai_chousho02.pdf</a></li>
            <li>国税庁 令和8年分 給与所得の源泉徴収票等の法定調書の作成と提出の手引（退職所得の源泉徴収票・特別徴収票 提出する必要がある方）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/3-1.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/3-1.htm</a></li>
            <li>同手引（その他の注意事項）：<a href="https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/3-3.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/hotei/tebikihtml/3-3.htm</a></li>
            <li>国税庁 源泉徴収票不交付の届出手続：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100017.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100017.htm</a></li>
            <li>国税庁「源泉徴収票不交付の届出書」を提出される前に、ご確認ください（PDF）：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/0023005-034.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/0023005-034.pdf</a></li>
            <li>総務省 平成25年1月1日以降の退職所得に対する住民税の特別徴収について：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/65871.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/65871.html</a></li>
            <li>広島市 退職所得に対する住民税のあらまし：<a href="https://www.city.hiroshima.lg.jp/living/zei/1006016/1025580/1019099.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.hiroshima.lg.jp/living/zei/1006016/1025580/1019099.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "転職時の退職金・確定拠出年金", href: "/knowledge/retirement-allowance/" },
              { name: "退職証明書とは", href: "/knowledge/taishoku-shomeisho/" },
              { name: "退職後の手続き【健康保険・年金・失業給付】", href: "/knowledge/after-resignation-procedures/" },
              { name: "住民税と転職", href: "/knowledge/residence-tax/" },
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
