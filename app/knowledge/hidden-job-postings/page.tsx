import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "非公開求人とは｜エージェント6社の公表数と比率・非公開にする理由・紹介を受ける条件【2026年】";
const DESCRIPTION =
  "非公開求人とは、転職エージェントがWebサイト等に掲載せず、登録者にだけ紹介する求人です。法令上の用語ではありません。リクルートエージェントやdoda等6社の公表数から非公開の比率を当サイトで計算し、理由と紹介を受ける条件を整理しました。";
const URL = "/knowledge/hidden-job-postings/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "非公開求人の意味（各社の公式な説明）" },
  { id: "law", label: "法令上の扱い：「非公開求人」は法令上の用語ではありません" },
  { id: "count", label: "非公開求人はどれくらいあるか（6社の公表値と当サイト計算）" },
  { id: "reason", label: "企業が求人を非公開にする理由（各社の説明の比較）" },
  { id: "how", label: "非公開求人の紹介を受ける条件と流れ" },
  { id: "caution", label: "非公開求人を検討する際の注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "非公開求人とは何ですか？",
    a: "転職エージェント（有料職業紹介事業者）が、自社の求人検索サイトや企業のホームページなど、インターネット上に掲載していない求人を指す言葉です。リクルートエージェントは「インターネット上に掲載していない、非公開の求人」と説明したうえで、「必ずしもこの定義というわけではなく、あくまで一例」と注記しています。会社によって範囲が異なる言葉です。",
  },
  {
    q: "「非公開求人」は法律で定められた言葉ですか？",
    a: "法令上の用語ではありません。当サイトがe-Gov法令API（v2）のキーワード検索で「非公開求人」を検索したところ、該当する法令は0件でした（2026年12月13日）。職業安定法は職業紹介事業者に求人の申込みを原則としてすべて受理する義務（第5条の6）を定めていますが、受理した求人をインターネット等で公開することを義務付ける条文は、当サイトが確認した範囲では見当たりませんでした。",
  },
  {
    q: "非公開求人は全体のどれくらいありますか？",
    a: "公表している会社の数値から当サイトが計算すると、リクルートエージェントは約25.0%（2026年11月30日時点）、マイナビ転職AGENTのSE・システムエンジニア求人は約24.9%（2026年12月11日更新）、JACリクルートメントは約52.9%（総数と非公開求人数の時点が異なる参考値）でした。パソナキャリアは公式に「約6割」と記載しています。会社ごとに数え方や時点が異なるため、比率は目安としてご覧ください。",
  },
  {
    q: "非公開求人を紹介してもらうにはどうすればよいですか？",
    a: "各社の公式サイトでは、転職支援サービスへの申込み（会員登録）が前提とされています。マイナビ転職AGENTは面談で経験や希望条件を確認した後に応募可能な場合にのみ案内する、ワークポートはカウンセリングを受けた方にのみ紹介すると記載しています。登録すれば必ず紹介を受けられるわけではなく、経験や希望条件に合う求人がある場合に紹介される仕組みです。",
  },
  {
    q: "非公開求人は公開求人より条件が良いのですか？",
    a: "一概には言えません。リクルートエージェントは、非公開求人は公開求人と比べて「仕事の内容や求める経験・スキル、勤務地など、基本的な項目に違いはありません」と説明しています。一方で、幹部候補や新規事業の求人が非公開で扱われることがあると説明している会社もあります。条件の良し悪しは、紹介を受けた求人ごとに労働条件を確認して判断する必要があります。",
  },
  {
    q: "非公開求人でも労働条件は事前に確認できますか？",
    a: "確認できます。職業安定法第5条の3第1項は、職業紹介事業者が職業紹介に当たり、求職者に対して従事すべき業務の内容と賃金・労働時間その他の労働条件を明示しなければならないと定めています。この規定は求人が公開か非公開かを区別していないため、非公開求人の紹介を受けた場合も、応募前に業務内容と労働条件の明示を受けることができます。",
  },
  {
    q: "複数のエージェントに登録すると非公開求人は増えますか？",
    a: "マイナビ転職AGENTは公式サイトで「転職エージェント毎に非公開求人や独占求人があるので、複数利用することでより多くの求人情報を知る事ができます」と説明しています。ただし、同じ企業の求人を複数のエージェントが扱っていることもあるため、同じ求人に複数の経路から応募しないよう、応募状況をご自身で管理する必要があります。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 各社公式サイトで2026年12月13日に確認した値
const countRows: {
  service: string;
  published: string;
  asof: string;
  ratio: string;
  formula: string;
}[] = [
  {
    service: "リクルートエージェント",
    published: "公開求人 約72万件／非公開求人 約24万件（表示件数は採用予定数）",
    asof: "2026年11月30日時点",
    ratio: "約25.0%",
    formula: "24万 ÷（72万＋24万）",
  },
  {
    service: "マイナビ転職AGENT（SE・システムエンジニアの求人）",
    published: "求人総数 34,820件／うち非公開求人 8,664件",
    asof: "最終更新日 2026年12月11日",
    ratio: "約24.9%",
    formula: "8,664 ÷ 34,820",
  },
  {
    service: "JACリクルートメント",
    published: "求人数 約8万7,000件（非公開求人含む）／非公開求人数 約4.6万件",
    asof: "求人数は2026年9月17日時点、非公開求人数は2026年10月時点",
    ratio: "約52.9%（時点が異なる参考値）",
    formula: "4.6万 ÷ 8.7万",
  },
  {
    service: "doda",
    published: "dodaの求人 327,387件（非公開求人を含む）／求人検索の該当求人数 292,286件",
    asof: "いずれも2026年12月13日に表示された値（公開求人は2026年12月10日更新）",
    ratio: "計算していません",
    formula: "非公開求人数の公表がなく、2つの表示件数の集計範囲も公式に説明がないため",
  },
  {
    service: "パソナキャリア",
    published: "「パソナキャリアが扱う求人の約6割は非公開求人」／公開求人情報総数 54,873件",
    asof: "比率は時点の記載なし、公開求人数は12月13日更新",
    ratio: "約6割（公式の記載。当サイトでは計算していません）",
    formula: "―",
  },
  {
    service: "レバテックキャリア",
    published: "IT・Webに特化した53,000件以上の求人（非公開求人を含む）／求人検索の表示 61,581件",
    asof: "53,000件は2026年1月時点、61,581件は2026年12月13日の表示",
    ratio: "計算できません",
    formula: "非公開求人数の公表がなく、総数の時点が古いため",
  },
];

// 各社の公式ページで説明されている理由（2026年12月13日確認）。〇＝その趣旨の説明あり
const reasonRows: { reason: string; recruit: string; mynavi: string; pasona: string; workport: string }[] = [
  { reason: "新規事業・極秘プロジェクトなど、競合他社に募集を知られたくない", recruit: "〇", mynavi: "〇", pasona: "〇", workport: "〇" },
  { reason: "欠員補充などで急いで採用したい（求人広告の掲載を待てない）", recruit: "〇", mynavi: "〇", pasona: "〇", workport: "―" },
  { reason: "人気企業で応募が殺到するのを避けたい", recruit: "〇", mynavi: "〇", pasona: "〇", workport: "〇" },
  { reason: "求人していること自体を社員・株主・取引先に知られたくない", recruit: "―", mynavi: "〇", pasona: "―", workport: "―" },
  { reason: "マネジメント層・幹部の募集", recruit: "―", mynavi: "―", pasona: "〇", workport: "―" },
  { reason: "株式公開を控えた企業の「株式公開要員」の募集", recruit: "〇", mynavi: "―", pasona: "―", workport: "―" },
];

// 各社公式サイトに記載された、非公開求人の紹介を受ける条件（2026年12月13日確認）
const howRows: { service: string; condition: string }[] = [
  { service: "リクルートエージェント", condition: "「非公開求人は、転職支援サービスにお申し込みいただいた方にのみご紹介可能です」" },
  { service: "マイナビ転職AGENT", condition: "「面談でご経験や希望条件を伺った後、応募可能な場合にのみご案内しております」" },
  { service: "ワークポート", condition: "「転職支援サービスにご登録いただき、カウンセリングを受けていただいた方にのみ非公開求人をご紹介しております」" },
  { service: "パソナキャリア", condition: "「非公開の求人情報のご紹介については、パソナキャリアにご登録いただくことが必要になります。（申込後、弊社からご連絡します）」" },
  { service: "JACリクルートメント", condition: "「ご登録後に非公開求人を含む最適な求人をご提案します」" },
];

export default function HiddenJobPostingsPage() {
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
          { name: "非公開求人とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          非公開求人とは｜転職エージェント6社の公表数と比率、非公開にする理由、紹介を受ける条件を公式情報で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】非公開求人とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              非公開求人とは、転職エージェントが自社の求人検索サイトや企業のホームページなど、インターネット上に掲載せず、転職支援サービスに申し込んだ方にだけ紹介する求人のことです。法令上の用語ではなく、範囲は会社ごとに異なります。各社の公表値から当サイトが計算した非公開求人の比率は、約25%〜53%（時点の異なる参考値を含む）で、公式に「約6割」と記載している会社もあります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・e-Gov法令APIで「非公開求人」を検索した結果は0件で、法令上の定義はありません（当サイト確認）</li>
              <li>・非公開の比率（当サイト計算）：リクルートエージェント約25.0%、マイナビ転職AGENT（SE職）約24.9%、JACリクルートメント約52.9%（参考値）。パソナキャリアは公式に「約6割」と記載しています</li>
              <li>・非公開にする理由として各社が共通して挙げているのは、「競合に知られたくない」「応募の殺到を避けたい」の2点です</li>
              <li>・紹介を受けるには、各社とも転職支援サービスへの申込み（登録）が前提で、面談で経験・希望条件を確認したうえで紹介されます</li>
              <li>・非公開求人であっても、紹介の際には業務内容と労働条件が明示されます（職業安定法第5条の3）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職エージェントの公式サイトでは、「非公開求人◯万件」という表記をよく目にします。本記事では、非公開求人の意味、法令上の扱い、どれくらいの割合があるのか、企業が非公開にする理由、紹介を受ける方法を、各社の公式サイトとe-Gov法令APIで確認した内容にもとづいて整理しています。各社の求人数は2026年12月13日に公式サイトで表示されていた値と、そこに記載された時点をそのまま掲載し、非公開求人の比率は当サイトで計算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          転職サイトと転職エージェントの使い分けは<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトとエージェントの違い</Link>で、エージェントの法令上の位置づけは<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "リクルートエージェント、doda、マイナビ転職AGENT、JACリクルートメント、パソナキャリア、レバテックキャリア、ワークポートの各公式サイト",
            "e-Gov 法令API v2：職業安定法 第4条・第5条の3・第5条の4・第5条の6・第5条の7・第5条の8、キーワード検索（当サイト確認）",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">非公開求人の意味（各社の公式な説明）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            非公開求人は、企業が転職エージェントに求人を預け、エージェントがその求人を誰でも閲覧できる場所には掲載せず、条件に合う登録者にだけ個別に紹介する求人です。各社は公式サイトで次のように説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>リクルートエージェント：「転職エージェントが自社の転職サイトやホームページなど、インターネット上に掲載していない、非公開の求人のことを指します」（「※必ずしもこの定義というわけではなく、あくまで一例となります」との注記つき）</li>
            <li>マイナビ転職AGENT：「企業のWebサイトや転職サイトなどで、一般に公開されていない求人情報です」</li>
            <li>パソナキャリア：「転職エージェントが保有している、一般の転職サイトや企業ホームページ等には公開されていない求人情報のことです」。同社は、企業名を伏せている求人も非公開求人に含めて説明しています</li>
            <li>ワークポート：「転職サイトやインターネット上などで、一般公開されていない求人情報のことです」</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            このように、「インターネット等に掲載していない」という点は共通していますが、企業名だけを伏せて掲載している求人を含めるかどうかなど、細部は会社によって異なります。リクルートエージェント自身が「あくまで一例」と注記しているとおり、統一された定義はありません。そのため、各社が公表する非公開求人数は、同じ基準で数えた数字ではない点に注意が必要です。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令上の扱い：「非公開求人」は法令上の用語ではありません</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、e-Gov法令API（v2）のキーワード検索で「非公開求人」を検索しました。結果は0件で（2026年12月13日）、この語を用いた法令はありません。「非公開」という語だけで検索すると、審理や聴聞の手続を非公開とする規定などが該当します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェント（有料職業紹介事業者）の業務は職業安定法で定められています。非公開求人に関係する主な条文は次のとおりです（2026年4月1日施行の改正を反映した現行条文を、2026年12月13日にe-Gov法令API v2で確認）。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>内容（要旨）</th>
                  <th className={th}>非公開求人との関係</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>第4条第1項（定義）</td>
                  <td className={td}>「職業紹介」とは、求人及び求職の申込みを受け、求人者と求職者との間における雇用関係の成立をあっせんすること</td>
                  <td className={td}>エージェントが企業から求人を預かり、求職者に紹介する行為そのものです</td>
                </tr>
                <tr>
                  <td className={td}>第5条の6（求人の申込み）</td>
                  <td className={td}>職業紹介事業者は、求人の申込みは全て受理しなければならない（法令違反の求人、労働条件が著しく不適当な求人、労働条件の明示がない求人などは受理しないことができる）</td>
                  <td className={td}>求人の「受理」を義務付ける規定で、受理した求人を公開するかどうかは定めていません</td>
                </tr>
                <tr>
                  <td className={td}>第5条の3第1項（労働条件等の明示）</td>
                  <td className={td}>職業紹介事業者は、職業紹介に当たり、求職者に対し、従事すべき業務の内容及び賃金、労働時間その他の労働条件を明示しなければならない</td>
                  <td className={td}>公開・非公開を区別していないため、非公開求人の紹介でも業務内容と労働条件は明示されます</td>
                </tr>
                <tr>
                  <td className={td}>第5条の4（求人等に関する情報の的確な表示）</td>
                  <td className={td}>広告等で求人に関する情報を提供するときは、虚偽の表示または誤解を生じさせる表示をしてはならず、正確かつ最新の内容に保つための措置を講じなければならない</td>
                  <td className={td}>Webサイト等に掲載した公開求人に関する規定です</td>
                </tr>
                <tr>
                  <td className={td}>第5条の7（求職の申込み）</td>
                  <td className={td}>職業紹介事業者は、求職の申込みは全て受理しなければならない（内容が法令に違反するときを除く）</td>
                  <td className={td}>登録（求職の申込み）は原則として受理されますが、紹介まで義務付ける規定ではありません</td>
                </tr>
                <tr>
                  <td className={td}>第5条の8（求職者の能力に適合する職業の紹介等）</td>
                  <td className={td}>求職者にはその能力に適合する職業を、求人者にはその雇用条件に適合する求職者を紹介するように努めなければならない</td>
                  <td className={td}>非公開求人が経験・希望条件に合う方に限って紹介される運用は、この考え方に沿ったものといえます</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            当サイト作成（2026年12月13日）。条文の内容は要旨で、正確な文言は出典一覧のe-Gov法令APIでご確認ください。「非公開求人との関係」の欄は当サイトの整理です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            当サイトが確認した職業安定法の条文には、職業紹介事業者が受理した求人をインターネット等で公開することを義務付ける規定は見当たりませんでした。求人を公開するか、登録者にだけ紹介するかは、企業とエージェントの判断に委ねられていると考えられます。
          </p>
        </section>

        <section id="count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">非公開求人はどれくらいあるか（6社の公表値と当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、主要な転職エージェント6社の公式サイトで、2026年12月13日に表示されていた求人数を確認しました。公開求人数と非公開求人数（または総数）の両方が分かる会社については、非公開求人の比率を計算しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>サービス</th>
                  <th className={th}>公式サイトの表示</th>
                  <th className={th}>公式に記載された時点</th>
                  <th className={th}>非公開の比率（当サイト計算）</th>
                  <th className={th}>計算式</th>
                </tr>
              </thead>
              <tbody>
                {countRows.map((r) => (
                  <tr key={r.service}>
                    <td className={td}>{r.service}</td>
                    <td className={td}>{r.published}</td>
                    <td className={td}>{r.asof}</td>
                    <td className={td}>{r.ratio}</td>
                    <td className={td}>{r.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            当サイト計算（2026年12月13日確認）。比率は「非公開求人数 ÷ 総数（公開＋非公開）」で計算し、小数第2位を四捨五入しました。総数が公表されている場合はその値を、公開求人数と非公開求人数が別々に公表されている場合はその合計を総数としています。各社で数え方（件数か採用予定数か）、対象（全職種かIT職のみか）、時点が異なるため、会社間の単純な比較はできません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">数値を読む際の注意点</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>リクルートエージェントは「表示件数は採用予定数」と注記しています。1件の求人で複数名を募集している場合は、その人数分が数えられています。</li>
            <li>マイナビ転職AGENTの値は、IT・WEBエンジニア向けページに表示された「SE・システムエンジニア（IT/通信/インターネット）」の求人のもので、全職種の値ではありません。総数と非公開求人数が同じ最終更新日で表示されているため、6社の中では比率の計算に最も適した値です。</li>
            <li>JACリクルートメントは、総数（2026年9月17日時点）と非公開求人数（2026年10月時点）の時点が異なります。そのため比率は参考値です。</li>
            <li>dodaは非公開求人数を公表していません。トップページの「dodaの求人 327,387件（非公開求人を含む）」と、条件を指定しない求人検索の該当件数292,286件は表示されていますが、両者の集計範囲が同じであるかどうかは公式に説明がないため、当サイトでは差を非公開求人数とみなさず、比率を計算していません。</li>
            <li>レバテックキャリアは、総数「53,000件以上」が2026年1月時点の値で、求人検索の表示件数（61,581件、2026年12月13日）のほうが多くなっています。時点の違う数値を組み合わせると比率が求められない例として掲載しています。</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">dodaの公開求人の内訳（当サイト確認）</h3>
          <p className="text-slate-600 leading-relaxed">
            dodaの求人検索（条件指定なし、2026年12月13日）では、該当求人数292,286件のうち、「エージェントサービスの求人のみ」が284,223件、「企業に直接応募する求人のみ」が8,063件と表示されていました（合計は292,286件で一致）。公開されている求人の約97.2%（当サイト計算：284,223 ÷ 292,286）がエージェント経由で応募する求人であり、「エージェントが扱う求人＝非公開求人」ではないことが分かります。
          </p>
        </section>

        <section id="reason" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業が求人を非公開にする理由（各社の説明の比較）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業が求人を非公開にする理由について、4社の公式ページに記載された内容を当サイトで項目ごとに整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>理由</th>
                  <th className={th}>リクルートエージェント</th>
                  <th className={th}>マイナビ転職AGENT</th>
                  <th className={th}>パソナキャリア</th>
                  <th className={th}>ワークポート</th>
                </tr>
              </thead>
              <tbody>
                {reasonRows.map((r) => (
                  <tr key={r.reason}>
                    <td className={td}>{r.reason}</td>
                    <td className={td}>{r.recruit}</td>
                    <td className={td}>{r.mynavi}</td>
                    <td className={td}>{r.pasona}</td>
                    <td className={td}>{r.workport}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            当サイト作成（2026年12月13日確認）。〇は各社の非公開求人の解説ページまたはFAQに、その趣旨の説明があることを示します。ワークポートはFAQでの短い説明のみのため、記載のない項目は「―」としています。「―」は、その理由が当てはまらないという意味ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            4社とも挙げているのは、「新規事業など、募集していることを競合他社に知られたくない」と「人気企業で応募が殺到するのを避けたい」の2点です。リクルートエージェントは、求人情報には採用の背景や仕事内容を記載する必要があるため、公開すると企業の戦略や募集の背景が明らかになってしまうと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            また、パソナキャリアは、企業が求人情報の掲載を転職サイトに依頼した場合、公開まで概ね3週間以上かかると説明しており、急な欠員補充では掲載を待たずにエージェントへ依頼されることがあるとしています。これらは各社の説明であり、個々の求人が非公開になっている実際の理由は、紹介を受けた際に担当者へ確認する必要があります。
          </p>
        </section>

        <section id="how" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">非公開求人の紹介を受ける条件と流れ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            非公開求人は、求人検索では見ることができません。各社の公式サイトには、紹介を受ける条件が次のように記載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>サービス</th>
                  <th className={th}>公式サイトの記載</th>
                </tr>
              </thead>
              <tbody>
                {howRows.map((r) => (
                  <tr key={r.service}>
                    <td className={td}>{r.service}</td>
                    <td className={td}>{r.condition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">
            各社公式サイトの記載を引用しています（2026年12月13日確認）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            各社の記載に共通するのは、次の流れです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li>転職支援サービスに申し込む（会員登録）</li>
            <li>キャリアアドバイザーとの面談（カウンセリング）で、経験・スキルと希望条件を伝える</li>
            <li>経験・希望条件に合う求人がある場合に、非公開求人を含めて紹介を受ける</li>
            <li>紹介の際に業務内容と労働条件の明示を受け（職業安定法第5条の3）、応募するかどうかを自分で判断する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイナビ転職AGENTが「応募可能な場合にのみ」と記載しているとおり、登録すれば必ず非公開求人を紹介されるわけではありません。30〜40代のエンジニアの場合、面談で担当してきた工程・技術・マネジメント経験を具体的に伝えることが、条件に合う求人の紹介につながります。面談で聞かれる内容は<Link href="/knowledge/agent-first-meeting/" className="text-blue-600 hover:underline">転職エージェント初回面談の準備と流れ</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            マイナビ転職AGENTは、エージェントごとに非公開求人や独占求人があるため、複数利用することでより多くの求人情報を知ることができると説明しています。併用の方法と注意点は<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link>をご覧ください。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">非公開求人を検討する際の注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>
              <strong>非公開であることは、条件が良いことを意味しません。</strong>リクルートエージェントは、非公開求人と公開求人で「仕事の内容や求める経験・スキル、勤務地など、基本的な項目に違いはありません」と説明しています。紹介を受けた求人は、公開求人と同じように労働条件を確認して判断する必要があります。確認の方法は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>でご説明しています。
            </li>
            <li>
              <strong>非公開求人の件数は、会社の比較には使いにくい数字です。</strong>前述のとおり、定義・数え方・時点が会社ごとに異なります。件数の多さよりも、ご自身の職種・地域・年収帯の求人をどれだけ紹介してもらえるかが重要です。
            </li>
            <li>
              <strong>同じ求人を複数のエージェントが扱っている場合があります。</strong>複数のエージェントから同じ企業の求人を紹介された場合は、どちらか一方からのみ応募します。
            </li>
            <li>
              <strong>エージェントに登録せずに探す方法もあります。</strong>企業やヘッドハンターから直接連絡を受けるスカウト型サービスもあります。仕組みは<Link href="/knowledge/scout/" className="text-blue-600 hover:underline">スカウトの活用法</Link>でご説明しています。
            </li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>転職サイトとエージェントの使い分け：<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトとエージェントの違い</Link></li>
            <li>職業安定法上のエージェントの位置づけ・手数料：<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link></li>
            <li>相談だけの利用・費用・退会：<Link href="/knowledge/agent-consult-only/" className="text-blue-600 hover:underline">転職エージェントに相談だけはできる？</Link></li>
            <li>複数のエージェントの組み合わせ：<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link></li>
            <li>求人票に必ず書かれる事項：<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link></li>
            <li>エンジニア向けエージェントの比較：<Link href="/compare/agents/" className="text-blue-600 hover:underline">エンジニア転職エージェント比較</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月13日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 職業安定法（現行条文、asof=2026-12-13）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-13</a></li>
            <li>e-Gov 法令検索 職業安定法：<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000141</a></li>
            <li>e-Gov 法令API v2 キーワード検索（非公開求人）：<a href="https://laws.e-gov.go.jp/api/2/keyword?keyword=%E9%9D%9E%E5%85%AC%E9%96%8B%E6%B1%82%E4%BA%BA" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword?keyword=%E9%9D%9E%E5%85%AC%E9%96%8B%E6%B1%82%E4%BA%BA</a></li>
            <li>リクルートエージェント 公式トップ（公開求人数・非公開求人数、FAQ）：<a href="https://www.r-agent.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.r-agent.com/</a></li>
            <li>リクルートエージェント「転職エージェントの非公開求人とは」（2025年10月27日掲載）：<a href="https://www.r-agent.com/guide/service/hikokai/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.r-agent.com/guide/service/hikokai/</a></li>
            <li>doda 公式トップ（dodaの求人数）：<a href="https://doda.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doda.jp/</a></li>
            <li>doda 求人情報の検索結果一覧（条件指定なし）：<a href="https://doda.jp/DodaFront/View/JobSearchList.action" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doda.jp/DodaFront/View/JobSearchList.action</a></li>
            <li>マイナビ転職AGENT 公式トップ（FAQ、サービス名変更の注記）：<a href="https://mynavi-agent.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://mynavi-agent.jp/</a></li>
            <li>マイナビ転職AGENT IT・WEBエンジニアの転職（求人総数・非公開求人数）：<a href="https://mynavi-agent.jp/it/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://mynavi-agent.jp/it/</a></li>
            <li>マイナビ転職AGENT「非公開求人とは？」：<a href="https://mynavi-agent.jp/service/term_private_recruitment.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://mynavi-agent.jp/service/term_private_recruitment.html</a></li>
            <li>JACリクルートメント 公式トップ（求人数・非公開求人数）：<a href="https://www.jac-recruitment.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jac-recruitment.jp/</a></li>
            <li>パソナキャリア 公式トップ（公開求人情報総数）：<a href="https://www.pasonacareer.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pasonacareer.jp/</a></li>
            <li>パソナキャリア「非公開求人とは」：<a href="https://www.pasonacareer.jp/support/service_secret/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pasonacareer.jp/support/service_secret/</a></li>
            <li>レバテックキャリア 公式トップ（求人数・求人検索の表示件数）：<a href="https://career.levtech.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career.levtech.jp/</a></li>
            <li>ワークポート 公式トップ（よくある質問「非公開求人」とはなんですか？）：<a href="https://www.workport.co.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.workport.co.jp/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "転職サイトとエージェントの違い【使い分け・比較表】", href: "/knowledge/site-vs-agent/" },
              { name: "人材紹介会社とは｜職業安定法の定義・手数料の決まり・許可の確かめ方", href: "/knowledge/recruitment-agency/" },
              { name: "転職エージェントの複数併用｜2〜3社の組み合わせと管理術", href: "/knowledge/multiple-agents/" },
              { name: "求人票の見方｜法令で決まった明示事項11項目と労働条件通知書との違い", href: "/knowledge/job-posting/" },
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
