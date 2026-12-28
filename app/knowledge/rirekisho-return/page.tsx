import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "不採用の履歴書は返却される？｜法律上の返却義務と返却・削除の求め方を一次情報で整理【2026年】";
const DESCRIPTION =
  "不採用時の履歴書について、個人情報保護委員会は個人情報保護法上の返却義務はないと回答しています。一方で企業には不要になった個人データを消去する努力義務があり、条件を満たせば本人が消去を請求できます。ハローワーク求人の返戻欄と依頼文の例も整理しました。";
const URL = "/knowledge/rirekisho-return/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "履歴書の返却について法令・公的機関が示していること" },
  { id: "stage", label: "応募から不採用後までの段階別のルール（当サイト整理）" },
  { id: "egov", label: "法令の中の「履歴書」と返却・消去の規定（当サイトのe-Gov検索集計）" },
  { id: "hellowork", label: "ハローワーク求人の「応募書類の返戻」欄" },
  { id: "agent", label: "転職エージェント・転職サイト経由で提出した場合" },
  { id: "steps", label: "返却・削除を求める手順" },
  { id: "template", label: "依頼文の例（当サイト作成の文例）" },
  { id: "before", label: "応募前に確認しておくこと" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "不採用になった履歴書は返してもらえますか？",
    a: "返却するかどうかは企業の取扱いによって異なります。個人情報保護委員会のQ&A（Q9-20）は、個人情報保護法には履歴書等の受け取った書類を返還する義務は規定されておらず、同法上、提出された履歴書を返却する義務はないと回答しています。返却を希望する場合は、採用担当者に返却が可能かどうか、難しい場合は破棄・削除の方法と時期を問い合わせる方法をおすすめしています。",
  },
  {
    q: "返却を断られた場合、企業の対応は違法ですか？",
    a: "個人情報保護法上の返却義務はないため、返却しないことだけをもって同法違反とはいえません。ただし、企業には利用する必要がなくなった個人データを遅滞なく消去する努力義務があり（同法第22条）、職業安定法に基づく指針は、保管する必要がなくなった個人情報を破棄・削除するための措置を講じ、求職者等の求めに応じてその内容を説明することを求人者に求めています。返却が難しい場合は、破棄・削除の方法を確認してください。",
  },
  {
    q: "返却されなかった履歴書は、その後どう扱われますか？",
    a: "具体的な保管期間や処分方法は企業ごとに異なり、一律の期間を定めた法令は当サイトの確認範囲では見当たりませんでした。個人情報保護委員会のガイドライン（通則編）は、利用目的が達成されて保有する合理的な理由がなくなった場合などに、個人データを遅滞なく消去するよう努めなければならないと説明しています。処分の方法を知りたい場合は、採用担当者に問い合わせると説明を受けられます。",
  },
  {
    q: "不採用の連絡を受けた直後に、すぐ削除してもらえますか？",
    a: "個人情報保護委員会のガイドラインは、採用に至らなかった応募者の情報について「再応募への対応等のための合理的な期間が経過した後」に本人が利用停止等を請求した場合を、利用停止等が認められる事例として挙げています。そのため、不採用の直後は一定期間保管されることがあります。合理的な期間の具体的な日数は、当サイトの確認範囲では示されていませんでした。依頼の際は、あわせて保管期間を尋ねると予定が分かります。",
  },
  {
    q: "ハローワークの紹介で応募した場合、応募書類は返ってきますか？",
    a: "ハローワークは求人者向けの案内で「応募書類は重要な個人情報です。原則として応募者に返却してください」としています。求人申込書には「応募書類の返戻」欄があり、「あり」または「求人者の責任で破棄」のどちらかを選ぶ様式になっています。応募前に求人票の該当欄を確認し、取扱いが分からない場合は紹介を受けたハローワークの窓口にご相談ください。",
  },
  {
    q: "転職エージェント経由で提出した書類の削除はどこに依頼しますか？",
    a: "応募先企業に渡った書類は応募先企業に、エージェントに登録した情報はエージェントに、それぞれ依頼します。職業安定法に基づく指針は、職業紹介事業者に対し、本人から求められた場合の個人情報の開示又は訂正（削除を含む）の取扱いを含む規程を作成し、遵守することを求めています。まず担当者に、応募先企業への提出書類の扱いもあわせて確認するのが確実です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：e-Gov 法令API v2・個人情報保護委員会・厚生労働省・ハローワークの公式情報から整理（2026年12月14日確認）
const stageRows: { stage: string; rule: string; basis: string; point: string }[] = [
  {
    stage: "応募時（履歴書・職務経歴書の提出）",
    rule: "本人から直接書面で個人情報を取得する場合は、あらかじめ利用目的を明示します。求人者は、業務の目的を明らかにして求職者の個人情報を収集します",
    basis: "個人情報保護法 第21条第2項、職業安定法 第5条の5第1項、職業安定法施行規則 第4条の4、指針 第五の一（一）",
    point: "取得の状況から利用目的が明らかな場合は通知等を要しない例外もあります（個人情報保護法第21条第4項第4号）。採用ページやプライバシーポリシーの記載を確認します",
  },
  {
    stage: "選考中",
    rule: "収集した目的の範囲内で保管・使用します。漏えい・滅失・毀損の防止などの安全管理措置を講じます",
    basis: "個人情報保護法 第18条・第23条、職業安定法 第5条の5、指針 第五の一（五）・第五の二（一）",
    point: "収集目的以外の保管・使用には、本人の同意か他の法律の定めが必要です（指針 第五の一（五））",
  },
  {
    stage: "不採用の決定後（書類の返却）",
    rule: "履歴書等の受け取った書類を返還する義務は、個人情報保護法に規定されていません",
    basis: "個人情報保護委員会 Q&A Q9-20",
    point: "ハローワーク求人では、求人者に原則として返却するよう案内されています（後述）",
  },
  {
    stage: "不採用の決定後（企業側の消去）",
    rule: "利用する必要がなくなった個人データは遅滞なく消去するよう努めます（努力義務）。保管する必要がなくなった個人情報を破棄・削除するための措置を講じ、求めに応じて措置の内容を説明します",
    basis: "個人情報保護法 第22条、指針 第五の二（一）ニ",
    point: "措置の内容の説明は、求職者等が求めれば受けられます",
  },
  {
    stage: "不採用の決定後（本人からの請求）",
    rule: "保有個人データに該当する場合、再応募への対応等のための合理的な期間が経過した後、利用する必要がなくなったとして利用停止等（消去を含む）を請求でき、企業は理由があれば遅滞なく応じます",
    basis: "個人情報保護法 第35条第5項・第6項、個人情報保護委員会 Q&A Q9-20・ガイドライン（通則編）3-8-5-1",
    point: "紙の書類は、五十音順に整理するなど容易に検索できる状態にある場合に個人データに当たります（ガイドライン 2-4）",
  },
  {
    stage: "保有されている情報の確認",
    rule: "本人は、自分が識別される保有個人データの開示を請求できます。企業は請求の受付方法を定めることができ、その手続を本人の知り得る状態に置きます",
    basis: "個人情報保護法 第32条第1項・第33条・第37条",
    point: "請求の方法は、企業のプライバシーポリシーなどで案内されていることがあります",
  },
];

// 当サイト集計：e-Gov 法令API v2 キーワード検索（2026年12月14日実行）
const egovRows: { word: string; laws: string; hits: string; note: string }[] = [
  {
    word: "履歴書",
    laws: "290",
    hits: "1,218",
    note: "許認可の申請書類・役員の届出書類などが中心。同じ文に「返却」「返還」「返戻」「消去」「廃棄」「破棄」を含むものは0件",
  },
  { word: "応募書類", laws: "0", hits: "0", note: "" },
  { word: "採用選考", laws: "0", hits: "0", note: "" },
  {
    word: "利用する必要がなくなった",
    laws: "8",
    hits: "10",
    note: "個人情報保護法の3文（第22条、第35条第5項、仮名加工情報の規定）のほか、医療・介護分野の匿名データの消去規定",
  },
  {
    word: "遅滞なく消去",
    laws: "1",
    hits: "2",
    note: "個人情報保護法（第22条と仮名加工情報の規定）",
  },
];

export default function RirekishoReturnPage() {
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
          { name: "不採用の履歴書の返却" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          不採用の履歴書は返却される？｜法律上の返却義務と返却・削除の求め方を一次情報で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】不採用の履歴書は返却されるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              不採用になった応募者の履歴書・職務経歴書を返却するかどうかは、企業の取扱いによって異なります。個人情報保護委員会は、個人情報保護法には受け取った書類を返還する義務は規定されておらず、同法上、提出された履歴書を返却する義務はないと回答しています。返却を希望する場合は、採用担当者に返却を依頼し、難しい場合は破棄・削除の方法と時期を確認します。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・企業には、利用する必要がなくなった個人データを遅滞なく消去する努力義務があります（個人情報保護法第22条）</li>
              <li>・保有個人データに当たる場合、再応募への対応等のための合理的な期間が経過した後は、本人が消去などの利用停止等を請求でき、企業は請求に理由があれば応じる義務があると考えられています（同法第35条第5項・第6項、個人情報保護委員会Q&A）</li>
              <li>・ハローワーク求人では、求人者に「原則として応募者に返却してください」と案内されており、求人申込書に「応募書類の返戻」欄があります</li>
              <li>・応募書類を返却している企業の割合を示す公的な統計は、当サイトの確認範囲では見当たりませんでした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          書類選考や面接で不採用になった後、提出した履歴書や職務経歴書がどう扱われるのかは、応募者の側からは見えにくい部分です。本記事では、応募書類の返却と消去について、個人情報保護法、職業安定法と同法に基づく指針、個人情報保護委員会のガイドライン・Q&A、ハローワークの求人者向け案内を確認し、応募から不採用後までの段階ごとに整理しています。法令中の用語の使われ方は、当サイトがe-Gov法令APIのキーワード検索で集計しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          選考結果の連絡が届かない場合の問い合わせ方は<Link href="/knowledge/interview-result-waiting/" className="text-blue-600 hover:underline">面接結果が来ないときの対処法</Link>で、履歴書の様式と書き方は<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "e-Gov 法令API v2：個人情報の保護に関する法律 第16条・第18条・第21条〜第23条・第32条〜第35条・第37条、職業安定法 第5条の5、職業安定法施行規則 第4条の4（2026年12月14日時点の現行条文）",
            "e-Gov 法令API v2 キーワード検索（当サイト集計）",
            "個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」2-4・3-4-1・3-8-5-1、同ガイドラインに関するQ&A Q9-20、個人情報保護法相談ダイヤル",
            "厚生労働省 法令等データベース「職業紹介事業者、求人者、労働者の募集を行う者…等がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号）第五",
            "ハローワークインターネットサービス 求人情報の入力方法について・求人申込書・求人申込書の書き方・オンラインハローワーク紹介について・オンライン自主応募について",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">履歴書の返却について法令・公的機関が示していること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">返却の義務：個人情報保護法には規定がありません</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人情報保護委員会の「『個人情報の保護に関する法律についてのガイドライン』に関するQ&A」Q9-20は、不採用にした応募者から履歴書の返却を求められた場合について、「個人情報保護法では、本人からの請求による保有個人データの削除（法第34条）、保有個人データの利用の停止又は消去（法第35条）に関する規定は定められていますが、履歴書等の受け取った書類を返還する義務は規定されていません。そのため、個人情報保護法上、提出された履歴書を返却する義務はありません」と回答しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法と同法に基づく「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号。以下「指針」）についても、当サイトが確認した範囲では、応募書類の返却を求人者に義務づける規定は見当たりませんでした。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">企業側の消去：努力義務と、破棄・削除の措置</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人情報保護法第22条は、「個人情報取扱事業者は、利用目的の達成に必要な範囲内において、個人データを正確かつ最新の内容に保つとともに、利用する必要がなくなったときは、当該個人データを遅滞なく消去するよう努めなければならない」と定めています。個人情報保護委員会のガイドライン（通則編）3-4-1は、「利用する必要がなくなったとき」を、利用目的が達成され当該目的との関係では個人データを保有する合理的な理由が存在しなくなった場合などと説明しています。なお、同ガイドラインは、法令の定めにより保存期間等が定められている場合はこの限りではないとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、指針の第五の二（一）は、求人者を含む事業者に対し、保管・使用する個人情報について「収集目的に照らして保管する必要がなくなった個人情報を破棄又は削除するための措置」などを講ずるとともに、「求職者等からの求めに応じ、当該措置の内容を説明しなければならない」としています。返却されない場合でも、どのように破棄・削除されるかの説明を求めることができます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">本人からの請求：利用停止等（消去）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人情報保護法第35条第5項は、本人が識別される保有個人データを事業者が「利用する必要がなくなった場合」などに、本人が利用停止等（利用の停止又は消去）を請求できると定めています。同条第6項により、事業者は請求に理由があることが判明したときは、遅滞なく利用停止等を行わなければなりません（多額の費用を要する場合などで、代わりの措置をとるときを除きます）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            Q&A Q9-20は、応募者本人から、履歴書に記載された情報について、保有個人データに該当する場合に、「再応募への対応等のための合理的な期間が経過した後、利用する必要がなくなった場合に該当するとして利用停止等の請求を受けたときには、当該請求に応じる義務があると考えられます（法第35条第６項）」としています。ガイドライン（通則編）3-8-5-1も、「採用応募者のうち、採用に至らなかった応募者の情報について、再応募への対応等のための合理的な期間が経過した後に、本人が利用停止等を請求した場合」を、利用停止等が認められる事例に挙げています。合理的な期間の具体的な日数は、当サイトの確認範囲では示されていませんでした。
          </p>
        </section>

        <section id="stage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募から不採用後までの段階別のルール（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            応募書類に関するルールは、個人情報保護法と職業安定法（指針を含む）にまたがっています。当サイトでは、応募から不採用後までの段階ごとに、適用される規定と条番号を次の表に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>定められていること</th>
                  <th className={th}>根拠</th>
                  <th className={th}>応募者側の確認点</th>
                </tr>
              </thead>
              <tbody>
                {stageRows.map((r) => (
                  <tr key={r.stage}>
                    <td className={td}>{r.stage}</td>
                    <td className={td}>{r.rule}</td>
                    <td className={td}>{r.basis}</td>
                    <td className={td}>{r.point}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月14日）。個人情報保護法の条番号は、e-Gov法令API v2で取得した2026年12月14日時点の現行条文（令和8年11月2日施行の改正を反映したもの）によります。個人情報保護法の義務は、個人情報データベース等を事業の用に供している「個人情報取扱事業者」（同法第16条第2項）に適用されます。採用された場合に応募書類を返却することを定めた規定は、当サイトの確認範囲では見当たりませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表の「保有個人データ」とは、事業者が開示・訂正・利用停止・消去などを行う権限を持つ個人データをいいます（個人情報保護法第16条第4項）。紙の履歴書については、ガイドライン（通則編）2-4が、紙面で処理した個人情報を五十音順などの一定の規則で整理し、目次・索引などを付して他人も容易に検索できる状態に置いているものも個人情報データベース等に当たると説明しています。メールや採用管理システムで受け取ったデータは、通常この状態で管理されていると考えられますが、個々の企業の管理方法は外部からは確認できません。
          </p>
        </section>

        <section id="egov" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令の中の「履歴書」と返却・消去の規定（当サイトのe-Gov検索集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、デジタル庁が提供するe-Gov法令API（v2）のキーワード検索で、応募書類の返却や消去に関係する語が現行の法令の中に何か所あるかを調べました。「履歴書」は290の法令・1,218の文に出てきますが、許認可の申請や役員の届出に添付する書類としての用例が中心で、同じ文の中で返却・返還・返戻・消去・廃棄・破棄に触れているものは0件でした。応募書類の消去に直接関係する規定は、個人情報保護法第22条・第35条第5項でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>検索した語</th>
                  <th className={th}>該当した法令数</th>
                  <th className={th}>該当した文の数</th>
                  <th className={th}>主な該当法令・備考</th>
                </tr>
              </thead>
              <tbody>
                {egovRows.map((r) => (
                  <tr key={r.word}>
                    <td className={td}>{r.word}</td>
                    <td className={td}>{r.laws}</td>
                    <td className={td}>{r.hits}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月14日）。e-Gov法令API v2 のキーワード検索（https://laws.e-gov.go.jp/api/2/keyword）に各語を指定して実行した結果です。該当した文の数はAPIが返した total_count、法令数は返された法令の数です。「履歴書」は全1,218文を取得し、同じ文に返却・返還・返戻・消去・廃棄・破棄を含むかを当サイトで判定しました。法令の条文中の文字列を検索した結果であり、告示（指針を含む）・ガイドライン・行政機関の案内文は含みません。法令の改正により件数は変わります。
          </p>
        </section>

        <section id="hellowork" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハローワーク求人の「応募書類の返戻」欄</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークインターネットサービスの求人者向けページ「求人情報の入力方法について」は、「応募書類の返戻」の項目について、「応募書類は重要な個人情報です。原則として応募者に返却してください。返却できない場合については、その理由及び処分方法等の取扱いをハローワークから確認させていただく場合があります」と案内しています。同じ説明は、ハローワークの「求人申込書の書き方」にも記載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人申込書の様式では、選考方法の欄に「応募書類の返戻：１．あり　・　２．求人者の責任で破棄」の選択肢が設けられています。ハローワークの紹介で応募する場合は、求人票で返却の有無を事前に確認できます。返却を求める根拠は法令ではなくハローワークの案内ですが、求人票に「あり」と記載されている場合は、返却を依頼しやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求職者マイページから応募書類をアップロードした場合（オンラインハローワーク紹介・オンライン自主応募）、応募書類は「求職者が応募を取り消した時点、求人者がハローワークに選考結果を登録した時点、求人無効後翌々々月末が経過した時点で、求人者マイページおよび求職者マイページの両方から自動的に削除されます」と案内されています。求人者向けの案内では、応募書類をダウンロード・印刷した場合は「求人票に記載した方法に従って適切に処分等をしてください」とされています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            応募書類の取扱いが分からない場合は、紹介状を発行したハローワークの窓口にご相談ください。ハローワークの使い方全般は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>でご説明しています。
          </p>
        </section>

        <section id="agent" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職エージェント・転職サイト経由で提出した場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェント経由で応募した場合、応募書類は「エージェントが保管するもの」と「応募先企業に渡ったもの」の二つに分かれます。応募先企業に渡った書類の扱いは、直接応募と同じく応募先企業の取扱いによります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            エージェント（職業紹介事業者）については、指針の第五の二（三）が、「本人から求められた場合の個人情報の開示又は訂正（削除を含む。以下同じ。）の取扱いに関する事項」などを含む個人情報の適正管理に関する規程を作成し、遵守することを求めています。同（四）は、職業紹介事業者などが、本人が開示又は訂正の求めをしたことを理由として不利益な取扱いをしてはならないとしています。なお、この（四）の対象は職業紹介事業者・特定募集情報等提供事業者・労働者供給事業者で、求人者（応募先企業）は含まれていません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            応募先企業に提出された書類の扱いを確認したい場合は、まずエージェントの担当者に問い合わせ、エージェント経由で応募先企業に確認してもらう方法が確実です。転職サイトの退会や登録情報の扱いは<Link href="/knowledge/job-site-privacy/" className="text-blue-600 hover:underline">転職活動は会社にバレる？（転職サイトの企業ブロック機能）</Link>で、職業紹介事業者の制度上の位置づけは<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link>でご説明しています。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">返却・削除を求める手順</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、法的な請求から始めるのではなく、まず採用担当者への依頼で確認する方法をおすすめしています。返却の義務がない以上、返却そのものは企業の判断によるためです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>応募経路を確認します（直接応募は採用担当者、ハローワーク紹介は採用担当者または紹介元のハローワーク、エージェント経由は担当者）</li>
            <li>企業の採用ページやプライバシーポリシーで、採用応募者の個人情報の利用目的・保管期間・開示等の請求の手続が案内されていないかを確認します。個人情報保護法第32条第1項は、保有個人データの利用目的や請求に応じる手続を本人の知り得る状態に置くことを事業者に求めています</li>
            <li>採用担当者に、返却が可能かどうかを依頼します。郵送で返却を依頼する場合は、返送用封筒を用意する旨を申し出ると手間を減らせます</li>
            <li>返却が難しい場合は、破棄・削除の方法と時期を尋ねます。指針の第五の二（一）により、求人者は求めに応じて措置の内容を説明することとされています</li>
            <li>データで提出した書類や、合理的な期間が経過した後の情報について消去を求める場合は、企業が定めた請求の受付方法に従います（個人情報保護法第37条第1項）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            依頼に応じてもらえず、個人情報の取扱いに関する苦情として相談したい場合は、個人情報保護委員会の「個人情報保護法相談ダイヤル」（電話番号 03-6457-9849、受付時間 9:30〜17:30、土日祝日及び年末年始を除く）が、ガイドラインやQ&Aに基づく助言などを行っています。同ダイヤルは、適法性・違法性の判断を求める相談には応じていないと案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、本記事は公的機関の公表資料をもとにした一般的な情報です。個別の事案で法的な判断が必要な場合は、弁護士などの専門家にご相談ください。
          </p>
        </section>

        <section id="template" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">依頼文の例（当サイト作成の文例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            以下は当サイトが作成した文例で、公的機関が示す様式ではありません。〔　〕内はご自身の状況に置き換えてください。企業が請求の様式や窓口を定めている場合は、そちらに従ってください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">文例1：郵送した応募書類の返却を依頼する場合</h3>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 text-sm text-slate-700 leading-7 mb-6 whitespace-pre-line">
            {`件名：応募書類の返却のお願い（〔応募職種〕／〔氏名〕）

株式会社〔社名〕
人事部 採用ご担当 〔担当者名〕様

お世話になっております。〔月日〕付で〔応募職種〕の選考結果のご連絡をいただきました〔氏名〕です。選考にお時間を割いていただき、ありがとうございました。

〔月日〕に郵送いたしました履歴書・職務経歴書について、ご返却いただくことは可能でしょうか。返送用の封筒が必要でしたら、宛名を記入し切手を貼付してお送りいたします。
ご返却が難しい場合は、破棄の方法と時期をお知らせいただけますと幸いです。

お手数をおかけいたしますが、何卒よろしくお願い申し上げます。

〔氏名〕
〔電話番号〕〔メールアドレス〕`}
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">文例2：データで提出した書類などの消去を依頼する場合</h3>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 text-sm text-slate-700 leading-7 mb-4 whitespace-pre-line">
            {`件名：応募時に提出した個人情報の消去のお願い（〔氏名〕）

株式会社〔社名〕
人事部 採用ご担当 〔担当者名〕様

お世話になっております。〔年月〕に〔応募職種〕へ応募し、〔月日〕付で選考結果のご連絡をいただきました〔氏名〕です。

応募の際に〔メール添付／採用サイトへのアップロード〕で提出した履歴書・職務経歴書、および選考の過程で取得された私の個人情報について、今後の選考にご利用の予定がないようでしたら、消去していただきたくご連絡いたしました。
貴社で請求の手続や様式を定めていらっしゃる場合は、その方法に従いますのでご案内ください。あわせて、消去の予定時期（保管期間を設けていらっしゃる場合はその期間）をお知らせいただけますと幸いです。

お手数をおかけいたしますが、何卒よろしくお願い申し上げます。

〔氏名〕
〔電話番号〕〔メールアドレス〕`}
          </div>
          <p className="text-slate-600 leading-relaxed">
            文例2は、個人情報保護法第35条第5項の利用停止等の請求に当たる内容を、依頼の形で伝えるものです。不採用の直後は、再応募への対応などのために一定期間保管されることがあるため、消去の時期を尋ねる一文を入れています。
          </p>
        </section>

        <section id="before" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募前に確認しておくこと</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ハローワーク求人では、求人票の「応募書類の返戻」欄（「あり」または「求人者の責任で破棄」）を確認します</li>
            <li>企業の採用ページやプライバシーポリシーで、採用応募者の個人情報の利用目的・保管期間・請求の手続を確認します。職業安定法施行規則第4条の4は、職業安定法第5条の5第1項により業務の目的を明らかにする方法を「インターネットの利用その他適切な方法」と定めています</li>
            <li>郵送する書類は、送付前に控え（コピーやPDF）を手元に残しておくと、返却されない場合でも応募内容を確認できます</li>
            <li>履歴書に記載を求められる事項に、本人の適性・能力と関係のない事項が含まれていないかも確認します。厚生労働省の「事業主の皆様へ 採用選考の具体的な方法」は、就職差別につながるおそれのある事項を含まない応募書類を用いるよう求人者に求めています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            応募書類の様式と、記載を求められない事項は<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>で、郵送する場合の封筒の書き方は<Link href="/knowledge/rirekisho-envelope/" className="text-blue-600 hover:underline">履歴書の封筒の書き方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>選考結果の連絡が届かない場合：<Link href="/knowledge/interview-result-waiting/" className="text-blue-600 hover:underline">面接結果が来ないときの対処法</Link></li>
            <li>履歴書の様式と書き方：<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link></li>
            <li>転職サイトに登録した情報の扱い：<Link href="/knowledge/job-site-privacy/" className="text-blue-600 hover:underline">転職活動は会社にバレる？</Link></li>
            <li>同じ企業への複数応募・再応募：<Link href="/knowledge/same-company-reapply/" className="text-blue-600 hover:underline">同じ企業に再応募はできるか（15社・機関の公式FAQの比較）</Link></li>
            <li>ハローワークの紹介：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
            <li>職業紹介事業者の制度：<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 個人情報の保護に関する法律（平成15年法律第57号）：<a href="https://laws.e-gov.go.jp/api/2/law_data/415AC0000000057?asof=2026-12-14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/415AC0000000057?asof=2026-12-14</a></li>
            <li>e-Gov 法令検索 個人情報の保護に関する法律：<a href="https://laws.e-gov.go.jp/law/415AC0000000057" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/415AC0000000057</a></li>
            <li>e-Gov 法令API v2 職業安定法（昭和22年法律第141号）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-14</a></li>
            <li>e-Gov 法令API v2 職業安定法施行規則（昭和22年労働省令第12号）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-14</a></li>
            <li>e-Gov 法令API v2 キーワード検索（例：履歴書）：<a href="https://laws.e-gov.go.jp/api/2/keyword?keyword=%E5%B1%A5%E6%AD%B4%E6%9B%B8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword?keyword=%E5%B1%A5%E6%AD%B4%E6%9B%B8</a></li>
            <li>個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」：<a href="https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/</a></li>
            <li>個人情報保護委員会「『個人情報の保護に関する法律についてのガイドライン』に関するQ&A」（Q9-20）：<a href="https://www.ppc.go.jp/personalinfo/faq/APPI_QA/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ppc.go.jp/personalinfo/faq/APPI_QA/</a></li>
            <li>個人情報保護委員会「個人情報保護法相談ダイヤル」：<a href="https://www.ppc.go.jp/personalinfo/pipldial/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ppc.go.jp/personalinfo/pipldial/</a></li>
            <li>厚生労働省 法令等データベース「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号）：<a href="https://www.mhlw.go.jp/web/t_doc?dataId=00005680&dataType=0&pageNo=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/web/t_doc?dataId=00005680&amp;dataType=0&amp;pageNo=1</a></li>
            <li>厚生労働省「事業主の皆様へ 採用選考の具体的な方法」：<a href="https://kouseisaiyou.mhlw.go.jp/methods.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/methods.html</a></li>
            <li>ハローワークインターネットサービス「求人情報の入力方法について」：<a href="https://www.hellowork.mhlw.go.jp/enterprise/ent_inputmethod03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/enterprise/ent_inputmethod03.html</a></li>
            <li>ハローワークインターネットサービス「求人申込書」（PDF）：<a href="https://www.hellowork.mhlw.go.jp/doc/kyuujinnmousikomisyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/kyuujinnmousikomisyo.pdf</a></li>
            <li>ハローワークインターネットサービス「求人申込書の書き方」（PDF）：<a href="https://www.hellowork.mhlw.go.jp/doc/kyuujinnmousikomisyonokakikata.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/kyuujinnmousikomisyonokakikata.pdf</a></li>
            <li>ハローワークインターネットサービス「オンラインハローワーク紹介について ～事業主の方へ～」：<a href="https://www.hellowork.mhlw.go.jp/enterprise/ent_service03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/enterprise/ent_service03.html</a></li>
            <li>ハローワークインターネットサービス「オンライン自主応募について ～求職者マイページをお持ちの方へ～」：<a href="https://www.hellowork.mhlw.go.jp/member/mem_service03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/member/mem_service03.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "面接結果が来ないときの対処法｜法令上の通知の定めと問い合わせ先", href: "/knowledge/interview-result-waiting/" },
              { name: "エンジニアの履歴書テンプレート｜厚生労働省様式例の欄と書き方", href: "/knowledge/rirekisho-template/" },
              { name: "転職活動は会社にバレる？｜転職サイトの企業ブロック機能", href: "/knowledge/job-site-privacy/" },
              { name: "履歴書の封筒の書き方｜表面・裏面の記入例", href: "/knowledge/rirekisho-envelope/" },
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
