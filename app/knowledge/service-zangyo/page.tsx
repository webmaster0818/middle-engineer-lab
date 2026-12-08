import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "サービス残業は違法｜厚労省の是正結果・未払い残業代の計算と請求期限を法令で確認【2026年】";
const DESCRIPTION =
  "サービス残業（賃金不払残業）は労働基準法24条・37条に反します。厚生労働省の監督指導結果（令和7年は賃金不払事案22,605件・128億5,782万円）の推移、月給から未払いの割増賃金を計算する式と計算例、請求期限（当分の間3年）を条文で確認しました。";
const URL = "/knowledge/service-zangyo/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "サービス残業が違法となる根拠条文" },
  { id: "worktime", label: "どこからが労働時間か（厚生労働省のガイドライン）" },
  { id: "stats", label: "厚生労働省の監督指導結果の推移（当サイト集計）" },
  { id: "industry", label: "業種別の内訳と情報処理サービス業の位置づけ" },
  { id: "calc", label: "未払いの割増賃金の計算式と計算例（当サイト計算）" },
  { id: "deadline", label: "請求できる期間（時効）と付加金" },
  { id: "howto", label: "未払い残業代を請求する前に確認すること" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "サービス残業は違法ですか？",
    a: "労働時間に当たる時間に賃金を支払わないことは、賃金の全額払いを定めた労働基準法24条に反し、法定労働時間（1日8時間・1週40時間、同法32条）を超える労働に割増賃金を支払わないことは同法37条に反します。罰則は、37条違反が6月以下の拘禁刑又は30万円以下の罰金（同法119条）、24条違反が30万円以下の罰金（同法120条）です。なお、同法41条に該当する管理監督者などには、労働時間に関する規定が適用されません。",
  },
  {
    q: "未払いの残業代は何年前までさかのぼって請求できますか？",
    a: "労働基準法115条は賃金の請求権の時効を5年と定めていますが、附則143条3項により、退職手当を除く賃金については当分の間3年とされています。この3年は、2020年4月1日以後に支払期日が到来する賃金に適用されます（令和2年法律第13号附則2条2項）。毎月の給与の支払日ごとに時効が進むため、早めに記録を整理することが重要です。",
  },
  {
    q: "残業代の時給単価はどのように計算しますか？",
    a: "月給制の場合、労働基準法施行規則19条1項4号により、月給を月の所定労働時間数（月によって異なる場合は1年間の1か月平均所定労働時間数）で割って1時間当たりの金額を求めます。家族手当・通勤手当・別居手当・子女教育手当・住宅手当・臨時に支払われた賃金・1か月を超える期間ごとに支払われる賃金は、割増賃金の基礎から除かれます（同法37条5項、同規則21条）。",
  },
  {
    q: "固定残業代が支給されていれば、追加の残業代は出ませんか？",
    a: "厚生労働省は、固定残業代として支払った額が実際の時間外労働等の時間に応じた割増賃金の額を下回る場合には差額の支払が必要であると説明しています。令和7年の監督指導の是正事例でも、月20時間分の固定残業代を超えた時間外労働に割増賃金を支払っていなかった事業場に対し、労働基準法37条違反として差額の支払を勧告した例が公表されています。",
  },
  {
    q: "どこに相談すればよいですか？",
    a: "賃金不払については、事業場を管轄する労働基準監督署が監督指導を行っています。厚生労働省の公表資料では、令和7年に労働基準監督署が取り扱った賃金不払事案22,605件のうち、21,731件（96.1％）で、使用者が賃金を支払い解決したとされています（一部のみ支払われたものを含みます）。裁判で付加金を求める場合などは、弁護士への相談もご検討ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト集計：賃金不払事案（全種類の賃金・1円以上）の監督指導結果（暦年）。厚生労働省の各年の公表資料から転記し、1件当たり・1人当たりは当サイトで計算（2026年12月8日）
const newRows: { year: string; cases: string; workers: string; amount: string; solved: string; perCase: string; perWorker: string }[] = [
  { year: "令和4年（2022年）", cases: "20,531件", workers: "179,643人", amount: "121億2,316万円", solved: "79億4,597万円（65.5％）", perCase: "約59.0万円", perWorker: "約6.7万円" },
  { year: "令和5年（2023年）", cases: "21,349件", workers: "181,903人", amount: "101億9,353万円", solved: "92億7,506万円（91.0％）", perCase: "約47.7万円", perWorker: "約5.6万円" },
  { year: "令和6年（2024年）", cases: "22,354件", workers: "185,197人", amount: "172億1,113万円", solved: "162億732万円（94.2％）", perCase: "約77.0万円", perWorker: "約9.3万円" },
  { year: "令和7年（2025年）", cases: "22,605件", workers: "173,016人", amount: "128億5,782万円", solved: "109億9,703万円（85.5％）", perCase: "約56.9万円", perWorker: "約7.4万円" },
];

// 当サイト集計：100万円以上の割増賃金の遡及支払（旧集計・年度）。厚生労働省「監督指導による賃金不払残業の是正結果」各年度の公表資料から転記（2026年12月8日）
const oldRows: { year: string; companies: string; workers: string; amount: string; perCompany: string; perWorker: string }[] = [
  { year: "平成29年度", companies: "1,870企業", workers: "205,235人", amount: "446億4,195万円", perCompany: "2,387万円", perWorker: "22万円" },
  { year: "平成30年度", companies: "1,768企業", workers: "118,680人", amount: "124億4,883万円", perCompany: "704万円", perWorker: "10万円" },
  { year: "令和元年度", companies: "1,611企業", workers: "78,717人", amount: "98億4,068万円", perCompany: "611万円", perWorker: "13万円" },
  { year: "令和2年度", companies: "1,062企業", workers: "65,395人", amount: "69億8,614万円", perCompany: "658万円", perWorker: "11万円" },
  { year: "令和3年度", companies: "1,069企業", workers: "64,968人", amount: "65億781万円", perCompany: "609万円", perWorker: "10万円" },
];

// 当サイト計算：長時間労働が疑われる事業場への監督指導のうち、「その他の事業」（派遣業、警備業、情報処理サービス業等）の賃金不払残業の割合（2026年12月8日）
const longRows: { year: string; allInspected: string; allUnpaid: string; otherInspected: string; otherUnpaid: string; otherRate: string }[] = [
  { year: "令和6年度", allInspected: "26,512", allUnpaid: "2,118（8.0％）", otherInspected: "3,264", otherUnpaid: "218", otherRate: "約6.7％" },
  { year: "令和7年度", allInspected: "29,150", allUnpaid: "1,901（6.5％）", otherInspected: "3,316", otherUnpaid: "202", otherRate: "約6.1％" },
];

export default function ServiceZangyoPage() {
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
          { name: "サービス残業は違法" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          サービス残業は違法｜厚生労働省の是正結果・未払い残業代の計算と請求期限を法令で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】サービス残業は違法か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>労働時間に当たる時間に賃金を支払わない、いわゆるサービス残業（賃金不払残業）は、賃金の全額払いを定めた労働基準法24条に反し、法定労働時間を超える部分に割増賃金を支払わない場合は同法37条にも反します。37条違反には6月以下の拘禁刑又は30万円以下の罰金が定められています（同法119条）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・割増率：法定時間外労働は2割5分以上、1か月60時間を超えた部分は5割以上（37条1項）。2023年4月1日から中小企業にも5割以上が適用されています</li>
              <li>・監督指導の状況：令和7年に労働基準監督署が取り扱った賃金不払事案は22,605件、対象労働者173,016人、金額128億5,782万円です（厚生労働省）</li>
              <li>・請求期限：賃金の請求権の時効は、当分の間、支払期日から3年です（115条・附則143条3項）</li>
              <li>・計算例：月給30万円・月の所定労働時間160時間で、法定時間外労働20時間分が未払いの場合、1か月当たり46,875円、3年分で1,687,500円です（当サイト計算）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、サービス残業に関係する労働基準法の条文を e-Gov 法令API で取得し、厚生労働省の「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」と、労働基準監督署による監督指導結果の公表資料をもとに、違法となる根拠・統計の推移・未払い額の計算方法・請求期限を整理しました。監督指導結果は、公表資料から当サイトが年次の推移表に集計しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          IT業界全体の労働時間や離職率は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界の労働条件</Link>で、裁量労働制のみなし労働時間は<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link>で、求人票の固定残業代の表示は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>でご説明しています。本記事は、賃金が支払われていない残業の違法性・統計・請求に絞って解説します。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
          sources={[
            "労働基準法 第24条・第32条・第37条・第41条・第109条・第114条・第115条・第119条・第120条・附則第143条（e-Gov 法令API）",
            "労働基準法施行規則 第19条・第21条（e-Gov 法令API）",
            "労働基準法第三十七条第一項の時間外及び休日の割増賃金に係る率の最低限度を定める政令（e-Gov 法令API）",
            "厚生労働省 労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン（平成29年1月20日策定）",
            "厚生労働省 賃金不払が疑われる事業場に対する監督指導結果（令和4年〜令和7年）",
            "厚生労働省 監督指導による賃金不払残業の是正結果（平成29年度〜令和3年度）",
            "厚生労働省 長時間労働が疑われる事業場に対する監督指導結果（令和6年度・令和7年度）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">サービス残業が違法となる根拠条文</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「サービス残業」は法令上の用語ではなく、厚生労働省の公表資料では「賃金不払残業」と表記されています。2026年12月8日に e-Gov 法令API で取得した労働基準法の関係条文を、次の表に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>定めている内容（条文の要旨）</th>
                  <th className={th}>違反した場合の罰則</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>24条1項（賃金の支払）</td>
                  <td className={td}>賃金は、通貨で、直接労働者に、その全額を支払わなければならない</td>
                  <td className={td}>30万円以下の罰金（120条1号）</td>
                </tr>
                <tr>
                  <td className={td}>32条（労働時間）</td>
                  <td className={td}>休憩時間を除き1週間について40時間、1日について8時間を超えて労働させてはならない</td>
                  <td className={td}>6月以下の拘禁刑又は30万円以下の罰金（119条1号）</td>
                </tr>
                <tr>
                  <td className={td}>37条1項（時間外の割増賃金）</td>
                  <td className={td}>労働時間を延長した場合、通常の労働時間の賃金の計算額の2割5分以上5割以下の範囲で政令で定める率以上の割増賃金を支払う。1か月60時間を超えた時間外労働は5割以上</td>
                  <td className={td}>6月以下の拘禁刑又は30万円以下の罰金（119条1号）</td>
                </tr>
                <tr>
                  <td className={td}>37条4項（深夜の割増賃金）</td>
                  <td className={td}>午後10時から午前5時までの労働は2割5分以上の割増賃金を支払う</td>
                  <td className={td}>同上</td>
                </tr>
                <tr>
                  <td className={td}>37条5項（割増賃金の基礎）</td>
                  <td className={td}>家族手当、通勤手当その他厚生労働省令で定める賃金は、割増賃金の基礎となる賃金に算入しない</td>
                  <td className={td}>－</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">e-Gov 法令API（労働基準法、法令ID 322AC0000000049）で取得した条文を当サイトが要約したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            37条1項の「政令で定める率」は、「労働基準法第三十七条第一項の時間外及び休日の割増賃金に係る率の最低限度を定める政令」により、時間外労働が2割5分、休日労働が3割5分とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1か月60時間を超える時間外労働の5割以上の割増率は、中小企業には2023年3月31日まで猶予されていましたが、厚生労働省のリーフレットによると、2023年4月1日から労働させた時間については、大企業・中小企業ともに5割以上となっています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、労働基準法41条2号は、監督若しくは管理の地位にある者（管理監督者）などには、労働時間・休憩・休日に関する規定を適用しないと定めています。役職名だけで管理監督者に当たるわけではありません。判断基準は<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職はどこから？</Link>でご説明しています。
          </p>
        </section>

        <section id="worktime" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">どこからが労働時間か（厚生労働省のガイドライン）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金を支払うべき「労働時間」の範囲について、厚生労働省は「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」（平成29年1月20日策定）で考え方を示しています。ガイドラインは、労働時間とは使用者の指揮命令下に置かれている時間のことをいい、使用者の明示又は黙示の指示により労働者が業務に従事する時間は労働時間に当たるとしています。また、労働時間に該当するか否かは、労働契約や就業規則などの定めによらず、客観的に定まるとしています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">労働時間として扱わなければならない時間の例</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>使用者の指示により、業務に必要な準備行為（所定の服装への着替え等）や業務終了後の後始末（清掃等）を事業場内で行った時間</li>
            <li>使用者の指示があれば即時に業務に従事することを求められ、労働から離れることが保障されていない状態で待機している時間（いわゆる手待時間）</li>
            <li>参加が業務上義務づけられている研修・教育訓練の受講や、使用者の指示により業務に必要な学習等を行っていた時間</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">使用者が講ずべき主な措置</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ガイドラインの項目</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>始業・終業時刻の確認・記録</td><td className={td}>労働日ごとの始業・終業時刻を確認し、記録すること</td></tr>
                <tr><td className={td}>原則的な方法</td><td className={td}>使用者が自ら現認するか、タイムカード、ICカード、パソコンの使用時間の記録等の客観的な記録を基礎として確認・記録すること</td></tr>
                <tr><td className={td}>自己申告制による場合</td><td className={td}>申告された労働時間と入退場記録やパソコンの使用時間の記録との間に著しい乖離がある場合は実態調査を行い、労働時間を補正すること。申告できる時間外労働の時間数に上限を設けるなど、適正な申告を阻害する措置を講じてはならないこと</td></tr>
                <tr><td className={td}>賃金台帳の適正な調製</td><td className={td}>労働日数、労働時間数、時間外労働時間数、深夜労働時間数などを適正に記入すること。故意に虚偽の労働時間数を記入した場合は30万円以下の罰金（労働基準法120条）</td></tr>
                <tr><td className={td}>記録の保存</td><td className={td}>出勤簿やタイムカード等の労働時間の記録に関する書類を保存すること</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">厚生労働省「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」（PDF）の記載を当サイトが表に整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            記録の保存期間について、ガイドラインは策定時の労働基準法109条にもとづき3年と記載しています。2026年12月8日に取得した現行の109条は保存期間を5年と定め、附則143条1項により当分の間は3年と読み替えられています。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省の監督指導結果の推移（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、労働基準監督署の監督指導によって支払われた不払賃金の状況を毎年公表しています。集計方法は令和4年分から変更されており、令和3年度までは「1企業で合計100万円以上の割増賃金が支払われた事案（年度単位・企業数）」、令和4年からは「定期賃金・割増賃金・休業手当を含む1円以上の賃金不払事案全体（暦年単位・事業場単位）」が対象です。新旧の数値は直接比較できないため、当サイトでは2つの表に分けて集計しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">賃金不払事案の監督指導結果（令和4年〜令和7年・新しい集計）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年</th>
                  <th className={th}>件数</th>
                  <th className={th}>対象労働者数</th>
                  <th className={th}>金額</th>
                  <th className={th}>うち指導により支払われた金額（割合）</th>
                  <th className={th}>1件当たり金額（当サイト計算）</th>
                  <th className={th}>1人当たり金額（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {newRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={tdr}>{r.cases}</td>
                    <td className={tdr}>{r.workers}</td>
                    <td className={tdr}>{r.amount}</td>
                    <td className={tdr}>{r.solved}</td>
                    <td className={tdr}>{r.perCase}</td>
                    <td className={tdr}>{r.perWorker}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト集計（2026年12月8日）。件数・対象労働者数・金額・支払われた金額は、厚生労働省「賃金不払が疑われる事業場に対する監督指導結果」（令和4年〜令和7年）の公表資料の値です。金額には、その年に解決せず翌年に繰り越した事案や、倒産等で支払われなかったものを含みます。支払われた金額には一部のみ支払われたものを含みます。1件当たり・1人当たりの金額は、金額を件数・対象労働者数で割って当サイトが算出した目安です。この集計は割増賃金だけでなく定期賃金・休業手当の不払を含みます。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-6">
            件数は令和4年から令和7年まで毎年増え、令和7年は22,605件でした。金額は令和6年の172億1,113万円から令和7年は128億5,782万円に減っています。令和7年は、指導により支払われた金額の割合が85.5％で、金額ベースでは14.5％（18.6億円）が令和7年中に支払われていません（翌年への繰り越しや倒産等によるものを含みます）。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">100万円以上の割増賃金の遡及支払（平成29年度〜令和3年度・旧集計）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年度</th>
                  <th className={th}>是正企業数</th>
                  <th className={th}>対象労働者数</th>
                  <th className={th}>支払われた割増賃金の合計額</th>
                  <th className={th}>1企業当たり平均</th>
                  <th className={th}>労働者1人当たり平均</th>
                </tr>
              </thead>
              <tbody>
                {oldRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={tdr}>{r.companies}</td>
                    <td className={tdr}>{r.workers}</td>
                    <td className={tdr}>{r.amount}</td>
                    <td className={tdr}>{r.perCompany}</td>
                    <td className={tdr}>{r.perWorker}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト集計（2026年12月8日）。厚生労働省「監督指導による賃金不払残業の是正結果」（平成29年度〜令和3年度）の各年度の公表ページの値を転記しました。対象は、労働基準監督署の監督指導により、1企業で合計100万円以上の割増賃金が支払われた事案に限られます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            旧集計では、平成29年度の支払額が446億4,195万円と突出しており、1企業当たり平均も2,387万円でした。令和2年度・令和3年度は是正企業数が1,000企業台、支払額が65億〜70億円程度で推移しています。厚生労働省は令和4年の公表資料で、同じ基準（100万円以上）の令和4年の状況を、定期賃金などを含む全ての賃金不払事案について1,335件・61,958人・96億4,398万円と示しています。
          </p>
        </section>

        <section id="industry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種別の内訳と情報処理サービス業の位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            監督指導結果の業種別の内訳は、労働基準監督行政の業種区分（製造業、建設業、商業、保健衛生業など）で示されており、総務省の日本標準産業分類の「情報通信業」の行はありません。令和7年の賃金不払事案の内訳では、「通信業」が金額2.0億円（1.6％）として示されていますが、件数と対象労働者数の内訳には「通信業」の行がありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、厚生労働省の「長時間労働が疑われる事業場に対する監督指導結果」では、情報処理サービス業が「その他の事業」（派遣業、警備業、情報処理サービス業等）に含まれると注記されています。この資料の賃金不払残業は、労働基準法37条違反のうち賃金不払残業に当たるもの（計算誤り等を除く）の件数です。当サイトでは、「その他の事業」の行から賃金不払残業が確認された事業場の割合を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年度</th>
                  <th className={th}>全業種：監督指導実施事業場</th>
                  <th className={th}>全業種：賃金不払残業があった事業場</th>
                  <th className={th}>その他の事業：監督指導実施事業場</th>
                  <th className={th}>その他の事業：賃金不払残業があった事業場</th>
                  <th className={th}>その他の事業の割合（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {longRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={tdr}>{r.allInspected}</td>
                    <td className={tdr}>{r.allUnpaid}</td>
                    <td className={tdr}>{r.otherInspected}</td>
                    <td className={tdr}>{r.otherUnpaid}</td>
                    <td className={tdr}>{r.otherRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト計算（2026年12月8日）。厚生労働省「長時間労働が疑われる事業場に対する監督指導結果」（令和6年度・令和7年度）の表1「監督指導実施事業場数」から転記し、割合は「その他の事業」の賃金不払残業があった事業場数を監督指導実施事業場数で割って算出しました。対象は時間外・休日労働が月80時間を超えると考えられる事業場などで、全事業場の実態を示すものではありません。「その他の事業」には情報処理サービス業以外の業種も含まれます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            令和7年度の「その他の事業」の割合（約6.1％）は全業種の6.5％と大きな差はありませんでした。公表資料の区分では情報処理サービス業だけの値は分からないため、ITエンジニアの職場の傾向として断定することはできません。IT業界の労働時間の統計は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界の労働条件</Link>をご覧ください。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">未払いの割増賃金の計算式と計算例（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            月給制の場合、未払いの時間外割増賃金は次の式で計算できます。1時間当たりの金額の求め方は労働基準法施行規則19条1項4号、割増の基礎から除く手当は同規則21条によります。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p>① 1時間当たりの金額 ＝（月給 － 割増の基礎から除く手当）÷ 月の所定労働時間数</p>
            <p>② 未払いの時間外割増賃金 ＝ ① × 1.25 × 未払いの法定時間外労働時間（月60時間以下の部分）</p>
            <p className="ml-6">＋ ① × 1.5 × 月60時間を超えた法定時間外労働時間</p>
            <p>③ 深夜（午後10時〜午前5時）の労働は ① × 0.25 × 深夜労働時間を加算、法定休日の労働は ① × 1.35 × 休日労働時間</p>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">割増の基礎から除く賃金（7種類）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法37条5項と同法施行規則21条により、家族手当、通勤手当、別居手当、子女教育手当、住宅手当、臨時に支払われた賃金、1か月を超える期間ごとに支払われる賃金は、割増賃金の基礎に算入しません。厚生労働省は、これらに該当しない賃金は割増賃金の基礎に算入する必要があると説明しています。また、愛知労働局のリーフレットでは、除外できる住宅手当は住宅に要する費用に応じて算定される手当に限られ、名称ではなく実質で判断し、一律に定額で支給される手当は除外できないとしています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">計算例</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条件</th>
                  <th className={th}>1時間当たりの金額</th>
                  <th className={th}>1か月の未払い額</th>
                  <th className={th}>3年（36か月）分</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>例1：月給30万円（除外手当なし）、所定160時間、法定時間外20時間が未払い</td>
                  <td className={tdr}>300,000 ÷ 160 ＝ 1,875円</td>
                  <td className={tdr}>1,875 × 1.25 × 20 ＝ 46,875円</td>
                  <td className={tdr}>1,687,500円</td>
                </tr>
                <tr>
                  <td className={td}>例2：月給30万円のうち住宅手当（家賃に応じた額）2万円・通勤手当1万円、所定160時間、法定時間外20時間が未払い</td>
                  <td className={tdr}>270,000 ÷ 160 ＝ 1,687.5円</td>
                  <td className={tdr}>1,687.5 × 1.25 × 20 ＝ 42,187.5円</td>
                  <td className={tdr}>1,518,750円</td>
                </tr>
                <tr>
                  <td className={td}>例3：例1と同じ条件で、法定時間外80時間が未払い（60時間超が20時間）</td>
                  <td className={tdr}>1,875円</td>
                  <td className={tdr}>1,875 × 1.25 × 60 ＋ 1,875 × 1.5 × 20 ＝ 196,875円</td>
                  <td className={tdr}>－</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト計算（2026年12月8日）。円未満の端数処理は行っていません。未払いの時間がすべて法定労働時間（1日8時間・1週40時間）を超える時間外労働で、深夜・休日労働を含まない前提です。3年分は毎月同じ額が未払いだった場合の単純な合計で、遅延損害金や付加金は含みません。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の際は、次の点にご注意ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>所定労働時間が1日8時間より短い会社では、所定労働時間を超えても法定労働時間（1日8時間・1週40時間）以内の残業には、37条の割増は義務づけられていません。この部分の賃金の扱いは就業規則・賃金規程によります</li>
            <li>月によって所定労働時間数が異なる場合は、1年間における1か月平均所定労働時間数で割ります（労働基準法施行規則19条1項4号）</li>
            <li>固定残業代が支給されている場合は、実際の時間外労働に応じた割増賃金の額から固定残業代を差し引いた差額が未払い額になります。求人票での固定残業代の表示は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>でご説明しています</li>
            <li>裁量労働制が適用される場合は、みなし労働時間で計算します。詳しくは<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link>をご覧ください</li>
          </ul>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">請求できる期間（時効）と付加金</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>本則</th>
                  <th className={th}>当分の間の取扱い（附則143条）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>賃金（退職手当を除く）の請求権の時効（115条）</td>
                  <td className={td}>行使することができる時から5年</td>
                  <td className={td}>3年（附則143条3項）</td>
                </tr>
                <tr>
                  <td className={td}>退職手当の請求権の時効（115条）</td>
                  <td className={td}>5年</td>
                  <td className={td}>5年</td>
                </tr>
                <tr>
                  <td className={td}>付加金の請求期限（114条ただし書）</td>
                  <td className={td}>違反のあった時から5年</td>
                  <td className={td}>3年（附則143条2項）</td>
                </tr>
                <tr>
                  <td className={td}>賃金台帳などの記録の保存（109条）</td>
                  <td className={td}>5年</td>
                  <td className={td}>3年（附則143条1項）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">e-Gov 法令API で取得した労働基準法114条・115条・109条・附則143条の条文から当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            時効を3年とする規定は、令和2年法律第13号の附則2条2項により、同法の施行日（民法の一部を改正する法律の施行日である2020年4月1日）以後に支払期日が到来する賃金に適用されます。それより前に支払期日が到来した賃金の時効は、同項により「なお従前の例による」（改正前の規定による）とされています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            付加金は、労働基準法114条により、37条（割増賃金）などに違反した使用者に対し、裁判所が労働者の請求により未払金と同一額の支払を命ずることができるものです。付加金は裁判所が命ずるもので、労働基準監督署の指導で支払われるものではありません。
          </p>
        </section>

        <section id="howto" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">未払い残業代を請求する前に確認すること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、ガイドラインと監督指導の是正事例の内容をもとに、請求の前に次の点を整理しておくことをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>労働時間の記録を集めます。ガイドラインは、タイムカード、ICカード、パソコンの使用時間の記録等の客観的な記録を基礎として確認する方法を原則としています。業務用パソコンのログや入退館記録と、申告した勤務時間が一致しているかを確認します</li>
            <li>雇用契約書・労働条件通知書・就業規則（賃金規程）で、所定労働時間、固定残業代の有無と時間数、手当の内訳を確認します</li>
            <li>給与明細で、毎月支払われた時間外手当の時間数と金額を確認し、上記の計算式で差額を求めます</li>
            <li>時効（当分の間3年）を確認し、古い月から順に期限が来ることを前提に整理します</li>
            <li>会社に支払を求めても解決しない場合は、事業場を管轄する労働基準監督署に相談します。付加金を含めて請求する場合は裁判手続きが必要になるため、弁護士への相談もご検討ください</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            令和7年の是正事例では、ICカードの記録で始業直前・終業直後の15分間を一律に切り捨てていた事業場や、固定残業代の20時間を超えた時間外労働を確認していなかった事業場が、過去にさかのぼって差額の割増賃金を支払ったと公表されています。退職を前提に請求を検討する場合は、<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link>や<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link>もあわせてご確認ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>IT業界の労働時間・離職率の統計：<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界の労働条件</Link></li>
            <li>みなし労働時間と割増賃金：<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link></li>
            <li>固定残業代の求人票での表示：<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link></li>
            <li>管理監督者の判断基準：<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職はどこから？</Link></li>
            <li>残業の少ない企業の探し方：<Link href="/purpose/no-overtime/" className="text-blue-600 hover:underline">残業少なめIT企業の見極め方</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月8日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API 労働基準法（第24条・第32条・第37条・第41条・第109条・第114条・第115条・第119条・第120条・附則第143条、令和2年法律第13号附則）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049</a></li>
            <li>e-Gov 法令API 労働基準法施行規則（第19条・第21条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322M40000100023</a></li>
            <li>e-Gov 法令API 労働基準法第三十七条第一項の時間外及び休日の割増賃金に係る率の最低限度を定める政令：<a href="https://laws.e-gov.go.jp/api/2/law_data/406CO0000000005" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/406CO0000000005</a></li>
            <li>厚生労働省「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudouzikan/070614-2.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudouzikan/070614-2.html</a>（PDF：<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf</a>）</li>
            <li>厚生労働省「賃金不払が疑われる事業場に対する監督指導結果（令和７年）を公表します」（令和8年8月21日）：<a href="https://www.mhlw.go.jp/stf/newpage_75588.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_75588.html</a>（別紙：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/dl/chingin-c_r07_01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/dl/chingin-c_r07_01.pdf</a>）</li>
            <li>厚生労働省「賃金不払が疑われる事業場に対する監督指導結果（令和６年）」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r06.html</a></li>
            <li>厚生労働省「賃金不払が疑われる事業場に対する監督指導結果（令和５年）」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r05.html</a></li>
            <li>厚生労働省「賃金不払が疑われる事業場に対する監督指導結果（令和４年）」（集計内容の変更点は別紙6ページ）：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r04.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r04.html</a></li>
            <li>厚生労働省「監督指導による賃金不払残業の是正結果（令和３年度）」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r03.html</a></li>
            <li>厚生労働省「監督指導による賃金不払残業の是正結果（令和２年度）」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r02.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r02.html</a></li>
            <li>厚生労働省「監督指導による賃金不払残業の是正結果（平成31年度・令和元年度）」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_r01.html</a></li>
            <li>厚生労働省「監督指導による賃金不払残業の是正結果（平成30年度）」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_h30.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_h30.html</a></li>
            <li>厚生労働省「監督指導による賃金不払残業の是正結果（平成29年度）」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_h29.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/chingin-c_h29.html</a></li>
            <li>厚生労働省「長時間労働が疑われる事業場に対する令和７年度の監督指導結果を公表します」：<a href="https://www.mhlw.go.jp/stf/newpage_76158.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_76158.html</a></li>
            <li>厚生労働省「長時間労働が疑われる事業場に対する令和６年度の監督指導結果を公表します」：<a href="https://www.mhlw.go.jp/stf/newpage_59983.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_59983.html</a></li>
            <li>厚生労働省「月６０時間を超える時間外労働の割増賃金率が引き上げられます」（リーフレット）：<a href="https://www.mhlw.go.jp/content/12600000/001076011.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/12600000/001076011.pdf</a></li>
            <li>厚生労働省「割増賃金を計算する際の基礎となる賃金は何か。」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/faq_kijyunhou_24.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/faq_kijyunhou_24.html</a></li>
            <li>愛知労働局「割増賃金の基礎となる賃金について」（PDF）：<a href="https://jsite.mhlw.go.jp/aichi-roudoukyoku/var/rev0/0119/6635/warimashikiso.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aichi-roudoukyoku/var/rev0/0119/6635/warimashikiso.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT業界の労働条件を公的統計で確認", href: "/knowledge/it-industry-working-conditions/" },
              { name: "裁量労働制とは", href: "/knowledge/discretionary-work/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "残業少なめIT企業の見極め方", href: "/purpose/no-overtime/" },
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
