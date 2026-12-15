import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "面接で健康状態を聞かれたら｜答え方の例文と、持病・既往歴を聞くことへの厚労省の見解【2026年】";
const DESCRIPTION =
  "面接で健康状態を聞かれたときは、応募した仕事に支障があるかどうかを中心に答えます。状況別の例文と、既往歴の確認は必要な場合を除き行わないよう企業に求める厚生労働省のQ&A、個人情報保護法、入社時の健康診断との違いを整理しました。";
const URL = "/knowledge/interview-health-condition/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "examples", label: "状況別の答え方の例文" },
  { id: "mhlw", label: "企業が健康状態を聞くことへの厚生労働省の見解" },
  { id: "law", label: "関係する法律：同意のない病歴の取得と、障害のある方への配慮" },
  { id: "hide", label: "持病を伝えるべきか：判断の目安" },
  { id: "checkup", label: "入社時の健康診断との違い" },
  { id: "consult", label: "不適切だと感じたときの相談先" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "面接で健康状態を聞くのは違法ですか？",
    a: "健康状態を尋ねる行為すべてを一律に禁じた規定は、本記事で確認した条文にはありませんでした。ただし、厚生労働省は、適性と能力の判断に合理的かつ客観的に必要な場合を除いて行わないよう求めています。病歴を本人の同意なく取得することは、個人情報保護法で原則として禁じられています。",
  },
  {
    q: "健康状態が「良好」のとき、理由も言う必要がありますか？",
    a: "必要ありません。「良好です。業務に支障はありません」で答えになります。補足する場合は、勤務への影響がないことを1文加える程度で十分です。",
  },
  {
    q: "履歴書に健康状態を書く欄がない場合はどうすればよいですか？",
    a: "書く必要はありません。厚生労働省が推奨する履歴書様式例にも、健康状態の欄はありません。業務への配慮を希望する場合は、本人希望記入欄や面接で伝える方法があります。",
  },
  {
    q: "うつ病などで休職した経験は伝えるべきですか？",
    a: "一律に答えが決まっているものではありません。現在の体調で応募した業務を続けられるか、配慮が必要かをもとに判断します。休職期間を直接尋ねられた場合は、事実と異なる説明を避け、現在の勤務できる状態を中心に伝えてください。主治医への相談もおすすめします。",
  },
];

export default function InterviewHealthConditionPage() {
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
          { name: "面接で健康状態を聞かれたら" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">面接で健康状態を聞かれたら｜答え方の例文と、持病・既往歴を聞くことへの厚労省の見解</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】面接で健康状態を聞かれたときの答え方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>健康で業務に支障がない場合は「良好です。業務に支障はありません」と簡潔に答えます。持病や通院がある場合は、病名よりも、応募した仕事ができるかどうかと、必要な配慮を伝えます。厚生労働省は、採用選考で既往歴や健康状態を確認する行為について、適性と能力の判断に合理的かつ客観的に必要な場合を除いて行わないよう企業に求めています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・病歴や健康診断の結果は、個人情報保護法の「要配慮個人情報」に当たり、企業が取得するには原則として本人の同意が必要です</li>
              <li>・仕事の内容と関係がわからない質問には、「業務との関係を教えていただけますか」と確認してかまいません</li>
              <li>・業務に影響する事情を隠すと、入社後の配置や安全への配慮が難しくなります。事実と異なる回答は避けます</li>
              <li>・入社が決まった後の健康診断は、法令で会社に義務づけられたもので、選考中の確認とは目的が異なります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            面接で「健康状態はいかがですか」「持病はありますか」と聞かれ、どこまで答えるべきか迷う方は少なくありません。本記事では、答え方の例文と、質問する側の企業に対して国が示している考え方を分けてご説明します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の公正採用選考特設サイトと関係する法令の条文を、2026年12月16日に確認しました。例文は当サイトが作成したもので、特定の企業の選考結果に基づくものではありません。個別の事情がある方は、ハローワークや都道府県労働局にご相談ください。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "厚生労働省 公正採用選考特設サイト（採用選考時に配慮すべき事項・Q&A・求職者の皆様へ・採用選考の具体的な方法）",
            "個人情報の保護に関する法律・同施行令",
            "職業安定法・障害者雇用促進法・労働契約法・労働安全衛生規則",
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

        <section id="examples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">状況別の答え方の例文</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">答え方の例文</th><th className="border border-slate-200 px-3 py-2 text-left">ポイント</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">特に問題がない</td><td className="border border-slate-200 px-3 py-2">「健康状態は良好です。前職でも体調を理由とする長期の休みはなく、業務に支障はありません」</td><td className="border border-slate-200 px-3 py-2">1〜2文で終える。事実だけを伝える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">定期的な通院がある</td><td className="border border-slate-200 px-3 py-2">「月に1回、通院をしています。平日の午前に半日ほどお休みをいただくことがありますが、日常の業務に支障はありません」</td><td className="border border-slate-200 px-3 py-2">頻度と、勤務への影響を伝える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務に配慮が必要</td><td className="border border-slate-200 px-3 py-2">「長時間の立ち作業には制限がありますが、開発や運用の業務は問題なく行えます。座って作業できる環境であれば支障はありません」</td><td className="border border-slate-200 px-3 py-2">できることと、必要な配慮を一緒に伝える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">過去に休職した</td><td className="border border-slate-200 px-3 py-2">「以前、体調を崩して休職した期間がありますが、現在は回復しており、フルタイムで勤務できる状態です」</td><td className="border border-slate-200 px-3 py-2">現在の状態を中心に話す。医師の意見がある場合は、その範囲で伝える</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">答えたくない質問をされた</td><td className="border border-slate-200 px-3 py-2">「差し支えなければ、業務とどのような関係があるか教えていただけますか。業務に支障がないことはお伝えできます」</td><td className="border border-slate-200 px-3 py-2">拒むのではなく、質問の目的を確認する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが作成した例文です。実際の状況に合わせて書き換えてください。事実と異なる内容をそのまま使わないでください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの仕事では、夜間の障害対応、客先への常駐、長時間の画面作業などが、体調と関係しやすい条件です。面接官が健康状態を尋ねる理由がこれらの条件にある場合は、求人票の勤務条件に触れて「月に数回の夜間対応は可能です」のように答えると、質問の目的に沿った回答になります。
          </p>
        </section>

        <section id="mhlw" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業が健康状態を聞くことへの厚生労働省の見解</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の<a href="https://kouseisaiyou.mhlw.go.jp/question.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公正採用選考特設サイトのQ&A</a>は、「採用選考時に健康診断を実施してもよいのでしょうか」という質問に、次のように答えています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            採用選考時の健康診断(応募者に既往歴を確認する行為や健康状態の確認・告知書を提出させる行為なども含む。)は、その必要性を慎重に検討し、それが応募者の適性と能力を判断する上で合理的かつ客観的に必要である場合を除いて実施しないようお願いします。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            この説明では、「健康診断」に、既往歴を確認する行為や、健康状態の告知書を出させる行為も含まれます。必要な場合であっても、検査の内容と必要性を、あらかじめ応募者に十分に説明することが求められています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、<a href="https://kouseisaiyou.mhlw.go.jp/consider.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">就職差別につながるおそれがある14事項</a>には、「合理的・客観的に必要性が認められない採用選考時の健康診断の実施」と、「家族に関すること（職業・続柄・健康・病歴など）」が含まれます。本人だけでなく、家族の病歴を尋ねる質問も、配慮すべき事項に当たります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">質問の内容による違い</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">質問の例</th><th className="border border-slate-200 px-3 py-2 text-left">考え方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">「月2回の夜間対応がありますが、対応できますか」</td><td className="border border-slate-200 px-3 py-2">仕事の条件に対応できるかの確認です。可否を答えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「この業務は重い機器を運びますが、支障はありますか」</td><td className="border border-slate-200 px-3 py-2">業務に必要な能力の確認です。支障の有無と必要な配慮を答えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「これまでにかかった病気をすべて教えてください」</td><td className="border border-slate-200 px-3 py-2">既往歴の確認に当たります。業務との関係と必要性を尋ねてかまいません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「健康診断書を応募書類と一緒に出してください」</td><td className="border border-slate-200 px-3 py-2">合理的・客観的な必要性が認められない場合は、14事項に当たります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「ご家族に病気の方はいますか」</td><td className="border border-slate-200 px-3 py-2">家族に関することの把握に当たります。答える必要性を確認してかまいません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">厚生労働省のQ&Aと14事項をもとに、当サイトが整理しました。個別の質問が適切かどうかを判定するものではありません。</p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関係する法律：同意のない病歴の取得と、障害のある方への配慮</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">法令</th><th className="border border-slate-200 px-3 py-2 text-left">定めている内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">個人情報保護法 第2条第3項・第20条第2項</td><td className="border border-slate-200 px-3 py-2">病歴などを「要配慮個人情報」とし、法令に基づく場合などを除き、あらかじめ本人の同意を得ないで取得してはならないと定めています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">個人情報保護法施行令 第2条</td><td className="border border-slate-200 px-3 py-2">心身の機能の障害があること、健康診断などの結果、医師による指導や診療・調剤が行われたことも、要配慮個人情報に含めています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職業安定法 第5条の5</td><td className="border border-slate-200 px-3 py-2">求人者などに、業務の目的の達成に必要な範囲内で、目的を明らかにして求職者の個人情報を収集するよう求めています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">障害者雇用促進法 第34条・第36条の2</td><td className="border border-slate-200 px-3 py-2">募集と採用で障害のある方に均等な機会を与えること、申し出に応じて障害の特性に配慮した措置を講じることを事業主に求めています（過重な負担になる場合を除く）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Gov 法令検索（2026年12月16日時点で施行されている条文）。内容は当サイトの要約です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接で応募者が自分から答えた場合は、通常、本人が情報を提供したことになります。一度伝えた情報は取り消しにくいため、どこまで話すかを面接の前に決めておくと安心です。障害のある方が面接時間や会場などの配慮を希望する場合は、申し出が配慮のきっかけになるため、事前に応募先へ伝えてください。
          </p>
        </section>

        <section id="hide" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">持病を伝えるべきか：判断の目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            持病があることを面接で必ず申告するよう定めた一般的な規定は、本記事で確認した法令の条文にはありませんでした。一方で、業務に影響する事情について事実と異なる回答をすると、入社後に信頼関係の問題になるおそれがあります。当サイトでは、次の3点で判断することをおすすめします。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>業務への影響があるか</strong>：求人票の業務と勤務条件を、いまの体調で続けられるかを確認します。影響がない場合、自分から病名を伝える必要性は高くありません</li>
            <li><strong>安全に関わるか</strong>：運転、高所での作業、夜勤など、本人や周囲の安全に関わる業務では、事前に伝えることを優先します</li>
            <li><strong>配慮が必要か</strong>：通院のための休みや業務の制限が必要な場合は、遅くとも入社の条件を確認する段階で伝えます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働契約法第5条は、使用者に、労働者の生命や身体の安全を確保しながら働けるよう必要な配慮をすることを求めています。会社が配慮をするには、必要な情報が伝わっていることが前提になります。判断に迷う場合は、主治医に、応募する仕事の内容を伝えて相談してください。
          </p>
        </section>

        <section id="checkup" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社時の健康診断との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働安全衛生規則第43条は、常時使用する労働者を雇い入れるときに、医師による健康診断を行うことを会社に義務づけています。項目には、既往歴と業務歴の調査、血圧、胸部エックス線検査などがあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">選考中の確認</th><th className="border border-slate-200 px-3 py-2 text-left">雇入時の健康診断</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">根拠</td><td className="border border-slate-200 px-3 py-2">法令上の実施義務はない。厚生労働省は必要な場合に限るよう求めている</td><td className="border border-slate-200 px-3 py-2">労働安全衛生規則 第43条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対象</td><td className="border border-slate-200 px-3 py-2">応募者</td><td className="border border-slate-200 px-3 py-2">雇い入れる労働者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">既往歴の確認</td><td className="border border-slate-200 px-3 py-2">業務に必要な場合を除き、行わないよう求められている</td><td className="border border-slate-200 px-3 py-2">調査の項目に含まれる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">診断書の提出</td><td className="border border-slate-200 px-3 py-2">必要性が認められない場合は14事項に当たる</td><td className="border border-slate-200 px-3 py-2">3か月以内に受けた健康診断の結果を提出すれば、該当する項目を省略できる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：労働安全衛生規則第43条、厚生労働省 公正採用選考特設サイト。表は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「入社時の健康診断が義務だから」という理由は、選考中に診断書を求める理由にはなりません。内定の後に提出を求められた場合は、この雇入時の健康診断に当たることが多いため、提出の目的と期限を人事の担当者に確認してください。
          </p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">不適切だと感じたときの相談先</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、適性や能力に関係のない質問があった場合や、不明な点がある場合は、最寄りのハローワークまたは都道府県労働局に問い合わせるよう<a href="https://kouseisaiyou.mhlw.go.jp/jobseekers.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">案内しています</a>。質問された日時、質問の言葉、面接官の役職を記録しておくと、状況を説明しやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェントを通じて応募した場合は、担当者に質問の意図の確認を依頼できます。面接で答えにくい質問は健康状態のほかにもあります。<Link href="/knowledge/interview-motto-books/" className="text-blue-600 hover:underline">座右の銘や最近読んだ本を聞かれたときの答え方</Link>では、思想や信条に関わる質問を扱っています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省 公正採用選考特設サイト「採用選考時に配慮すべき事項」：<a href="https://kouseisaiyou.mhlw.go.jp/consider.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/consider.html</a></li>
            <li>厚生労働省 公正採用選考特設サイト「Q&A」：<a href="https://kouseisaiyou.mhlw.go.jp/question.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/question.html</a></li>
            <li>厚生労働省 公正採用選考特設サイト「求職者の皆様へ」：<a href="https://kouseisaiyou.mhlw.go.jp/jobseekers.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/jobseekers.html</a></li>
            <li>厚生労働省 公正採用選考特設サイト「採用選考の具体的な方法」（履歴書様式例）：<a href="https://kouseisaiyou.mhlw.go.jp/methods.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/methods.html</a></li>
            <li>e-Gov 法令検索「個人情報の保護に関する法律」：<a href="https://laws.e-gov.go.jp/law/415AC0000000057" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/415AC0000000057</a></li>
            <li>e-Gov 法令検索「個人情報の保護に関する法律施行令」：<a href="https://laws.e-gov.go.jp/law/415CO0000000507" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/415CO0000000507</a></li>
            <li>e-Gov 法令検索「職業安定法」：<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000141</a></li>
            <li>e-Gov 法令検索「障害者の雇用の促進等に関する法律」：<a href="https://laws.e-gov.go.jp/law/335AC0000000123" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/335AC0000000123</a></li>
            <li>e-Gov 法令検索「労働契約法」：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov 法令検索「労働安全衛生規則」：<a href="https://laws.e-gov.go.jp/law/347M50002000032" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/347M50002000032</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "面接で座右の銘・最近読んだ本を聞かれたら", href: "/knowledge/interview-motto-books/" },
              { name: "履歴書のテンプレートと様式例", href: "/knowledge/rirekisho-template/" },
              { name: "SEのメンタルヘルス不調の実態", href: "/knowledge/se-mental-health/" },
              { name: "面接の逆質問", href: "/knowledge/reverse-questions/" },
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
