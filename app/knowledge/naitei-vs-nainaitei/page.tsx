import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "内定と内々定の違い｜法的な効力・取り消せる範囲・辞退できる時期を最高裁判決と法令で整理【2026年】";
const DESCRIPTION =
  "内定は最高裁判決で、就労の始期と解約権を留保した労働契約の成立が認められた例がある一方、内々定は福岡高裁判決で労働契約の成立が否定されました。内々定・内定・内定承諾・入社の各時点で会社が取り消せる範囲と本人が辞退できる範囲を、判決文と条文で整理しました。";
const URL = "/knowledge/naitei-vs-nainaitei/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "内定と内々定の違いの要点" },
  { id: "naitei", label: "内定の法的性質（最高裁 昭和54年7月20日判決）" },
  { id: "nainaitei", label: "内々定の法的性質（コーセーアールイー事件 福岡高裁判決）" },
  { id: "compare", label: "内々定・内定・内定承諾・入社の比較表（当サイト作成）" },
  { id: "schedule", label: "新卒採用の日程ルールと「正式な内定日」" },
  { id: "midcareer", label: "中途採用の場合の考え方" },
  { id: "torikeshi", label: "内定取消しの件数とハローワークへの通知・企業名の公表" },
  { id: "decline", label: "本人から辞退する場合の条文" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "内定と内々定は法律上どこが違いますか？",
    a: "法律に「内定」「内々定」を定義した条文はなく、違いは裁判例で判断されています。最高裁判所の昭和54年7月20日判決（大日本印刷事件）は、その事案の採用内定について、就労の始期を大学卒業直後とし、それまでの間は誓約書記載の取消事由に基づく解約権を留保した労働契約が成立したとした原審の判断を正当としました。一方、福岡高等裁判所の平成23年2月16日判決（コーセーアールイー事件）は、その事案の内々定について、内定とは明らかに性質を異にし、労働契約が成立したとはいえないと判断しました。いずれも個別の事実関係にもとづく判断であり、名称だけで法的性質が決まるわけではありません。",
  },
  {
    q: "内々定を取り消された場合、会社に責任を問えますか？",
    a: "コーセーアールイー事件の福岡高裁判決は、内々定によって労働契約は成立していないとしたうえで、契約締結の過程は信義則の適用を受けるとし、採用内定通知書の交付予定日の2日前に内々定を取り消した会社の対応を不誠実と判断して、慰謝料20万円と弁護士費用2万円の支払いを命じました。労働契約の成立を前提とする請求は認められていません。具体的な事案では事情によって結論が変わるため、都道府県労働局の総合労働相談コーナーや弁護士への相談をご検討ください。",
  },
  {
    q: "内定承諾書を提出した後でも辞退できますか？",
    a: "内定によって期間の定めのない労働契約が成立していると評価される場合、民法627条1項により、当事者はいつでも解約の申入れをすることができ、申入れの日から2週間を経過すると雇用は終了します。この規定は労働者からの解約にも適用されます。期間の定めのある契約の場合は民法628条（やむを得ない事由による解除）が関係します。辞退の伝え方は「内定辞退の伝え方」の記事でご説明しています。",
  },
  {
    q: "新卒の「正式な内定」は何月からですか？",
    a: "内閣官房が公表している2027（令和9）年度卒業・修了予定者等の就職・採用活動日程ルールでは、正式な内定日は卒業・修了年度の10月1日以降とされています（広報活動開始は卒業・修了年度に入る直前の3月1日以降、採用選考活動開始は卒業・修了年度の6月1日以降）。これは政府から経済団体等への要請であり、法律で定められた期日ではありません。",
  },
  {
    q: "中途採用でも内々定はありますか？",
    a: "当サイトが確認した公的資料では、内々定は新卒採用の日程ルール（正式な内定日を10月1日以降とする要請）と結び付けて説明されており、中途採用について内々定の段階を定めた公的なルールは確認できませんでした。中途採用で企業が「内々定」という言葉を使う場合も、大日本印刷事件の最高裁判決が示したとおり、法的性質は名称ではなく、労働条件の提示や承諾の有無などの事実関係によって判断されると考えられます。",
  },
  {
    q: "内定取消しはどのくらい起きていますか？",
    a: "厚生労働省の公表（令和8年8月28日）によると、令和8年3月新卒者の採用内定取消しは29事業所・80人で、前年の令和7年3月新卒者（21事業所・34人）から増えました。このうち情報通信業は2事業所・10人でした。この統計は、職業安定法施行規則35条2項にもとづいて事業主からハローワークに通知された新卒者の内定取消しを集計したもので、中途採用の内定取消しは含まれていません。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2 align-top";

// 当サイト作成：各時点の法的な状態・会社が取り消せる範囲・本人が辞退できる範囲
// （判決文は裁判所ウェブサイト、条文は e-Gov 法令API で確認、2026年12月8日）
const stageRows: { stage: string; status: string; company: string; person: string }[] = [
  {
    stage: "内々定",
    status:
      "コーセーアールイー事件の福岡高裁判決（平成23年2月16日）は、その事案の内々定を「内定までの間、企業が新卒者をできるだけ囲い込んで、他の企業に流れることを防ごうとする事実上の活動の域を出るものではない」とし、始期付解約権留保付労働契約の成立を否定しました。",
    company:
      "労働契約が成立していなければ、解雇に関する労働契約法16条の問題にはなりません。ただし同判決は、契約締結の過程は信義則の適用を受けるとし、内定通知書交付予定日の2日前の取消しを不誠実として慰謝料20万円・弁護士費用2万円の支払いを命じました。",
    person:
      "労働契約が成立していない段階であるため、労働契約の解約に関する民法627条の手続きを前提とする場面ではありません。当サイトが確認した法令の範囲では、内々定の辞退を制限する条文は見当たりませんでした。",
  },
  {
    stage: "内定通知（承諾書・誓約書の提出前）",
    status:
      "大日本印刷事件の最高裁判決（昭和54年7月20日）は、応募を労働契約の申込み、採用内定通知をその承諾とし、「誓約書の提出とあいまつて」労働契約が成立したとした原審の判断を正当としました。同判決は、採用内定の法的性質は「当該企業の当該年度における採用内定の事実関係に即して」検討する必要があるとしています。",
    company:
      "労働契約が成立していると評価される場合は、次の行（内定承諾）と同じ基準になります。成立していないと評価される場合でも、契約締結過程の信義則（コーセーアールイー事件）が問題になり得ます。",
    person:
      "労働契約が成立していなければ、解約の問題は生じません。成立していると評価される場合は、次の行と同じく民法627条の対象になります。",
  },
  {
    stage: "内定承諾（承諾書・誓約書の提出後）",
    status:
      "大日本印刷事件では、就労の始期を大学卒業直後とし、それまでの間、誓約書記載の取消事由に基づく解約権を留保した労働契約が成立したとされました。労働契約法6条は、労働契約は労働者と使用者の合意によって成立すると定めています。",
    company:
      "同判決は、取消事由を「採用内定当時知ることができず、また知ることが期待できないような事実」であって、取消しが「客観的に合理的と認められ社会通念上相当として是認することができるもの」に限るとしました。新卒者の内定取消しは、職業安定法施行規則35条2項2号によりハローワーク等への事前通知の対象です。",
    person:
      "期間の定めのない労働契約であれば、民法627条1項により、いつでも解約の申入れができ、申入れの日から2週間を経過すると雇用は終了します。期間の定めのある契約は民法628条（やむを得ない事由による解除）が関係します。",
  },
  {
    stage: "入社後（試用期間を含む）",
    status:
      "就労が始まった労働契約です。大日本印刷事件の最高裁判決は、採用内定者の地位は「一定の試用期間を付して雇用関係に入つた者の試用期間中の地位と基本的には異なるところはない」としています。",
    company:
      "解雇は、客観的に合理的な理由を欠き、社会通念上相当であると認められない場合は無効です（労働契約法16条）。解雇する場合は、原則として少なくとも30日前の予告か、30日分以上の平均賃金の支払いが必要です（労働基準法20条1項）。",
    person:
      "期間の定めのない労働契約であれば、民法627条1項により申入れの日から2週間で雇用は終了します。労働契約の締結に際して明示された労働条件が事実と相違する場合は、即時に労働契約を解除できます（労働基準法15条2項）。",
  },
];

// 厚生労働省「令和8年3月新卒者採用内定取消し等の状況」（令和8年8月28日公表）の参考表から抜粋
const trendRows: { year: string; offices: string; people: string; univ: string }[] = [
  { year: "平成21年3月卒", offices: "447", people: "2,143", univ: "1,761" },
  { year: "令和2年3月卒", offices: "82（52）", people: "211（140）", univ: "167（117）" },
  { year: "令和3年3月卒", offices: "38（25）", people: "137（124）", univ: "117（111）" },
  { year: "令和4年3月卒", offices: "28（9）", people: "51（30）", univ: "26（20）" },
  { year: "令和5年3月卒", offices: "25（3）", people: "42（7）", univ: "18（5）" },
  { year: "令和6年3月卒", offices: "25（2）", people: "47（2）", univ: "31（2）" },
  { year: "令和7年3月卒", offices: "21", people: "34", univ: "15" },
  { year: "令和8年3月卒", offices: "29", people: "80", univ: "66" },
];

export default function NaiteiVsNainaiteiPage() {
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
          { name: "内定と内々定の違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          内定と内々定の違い｜法的な効力・取り消せる範囲・辞退できる時期を最高裁判決と法令で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 判決文・条文・公式資料の確認日: 2026年12月8日</p>

        <section id="summary" className="max-w-3xl mx-auto px-4 pt-2 pb-4 scroll-mt-20">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】内定と内々定の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>内定は、最高裁判所の判決で「就労の始期」と「解約権の留保」が付いた労働契約の成立が認められた例があり、会社が取り消せるのは内定当時に知り得なかった事実で、客観的に合理的かつ社会通念上相当な場合に限られます。内々定は、福岡高等裁判所の判決で労働契約の成立が否定された例があり、その事案では、取消しは契約違反ではなく、契約締結過程の信義則違反（不法行為）として損害賠償が認められました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・内定：最高裁 昭和54年7月20日判決（大日本印刷事件）。内定者の地位は試用期間中の地位と基本的に異ならないとされました</li>
              <li>・内々定：福岡高裁 平成23年2月16日判決（コーセーアールイー事件）。労働契約は不成立、信義則違反で慰謝料20万円・弁護士費用2万円</li>
              <li>・法律に「内定」「内々定」の定義はなく、どちらに当たるかは名称ではなく事実関係で判断されます</li>
              <li>・新卒の正式な内定日は、政府の要請で卒業・修了年度の10月1日以降とされています（法律上の期日ではありません）</li>
              <li>・令和8年3月新卒者の内定取消しは29事業所・80人（厚生労働省、令和8年8月28日公表）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「内定」と「内々定」はどちらも採用の決定を伝える言葉として使われますが、法律に定義はなく、法的な効力の違いは裁判例によって判断されてきました。本記事では、裁判所ウェブサイトに掲載されている最高裁判所と福岡高等裁判所の判決文、e-Gov 法令API で取得した労働基準法・労働契約法・民法・職業安定法・職業安定法施行規則の条文、厚生労働省と内閣官房の公表資料をもとに、両者の違いを整理しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          当サイトでは、内々定・内定通知・内定承諾・入社の4つの時点について、法的な状態、会社が取り消せる範囲、本人が辞退できる範囲を、判決と条文の根拠つきで一覧にしています。承諾前に確認すべき労働条件は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で聞くこと</Link>で、承諾期限の扱いは<Link href="/knowledge/offer-deadline/" className="text-blue-600 hover:underline">内定承諾の期限と延長の頼み方</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
          sources={[
            "最高裁判所 昭和54年7月20日 第二小法廷判決（昭和52(オ)94、大日本印刷事件）判決文（裁判所ウェブサイト）",
            "福岡高等裁判所 平成23年2月16日判決（平成22(ネ)663等、コーセーアールイー採用内定取消）判決文（裁判所ウェブサイト）",
            "労働基準法 第15条・第20条、労働契約法 第6条・第16条、民法 第627条・第628条（e-Gov 法令API）",
            "職業安定法 第5条の3、職業安定法施行規則 第17条の4・第35条（e-Gov 法令API）",
            "厚生労働省「令和8年3月新卒者採用内定取消し等の状況を公表します」（令和8年8月28日）",
            "内閣官房「2027（令和9）年度卒業・修了予定者等の就職・採用活動に関する要請」",
            "厚生労働省 確かめよう労働条件「採用内定の取消」裁判例",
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

        <section id="naitei" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内定の法的性質（最高裁 昭和54年7月20日判決）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            採用内定の法的性質について最初に参照されるのが、最高裁判所第二小法廷の昭和54年7月20日判決（事件番号 昭和52(オ)94、民集33巻5号582頁、一般に「大日本印刷事件」と呼ばれる事案）です。2026年12月8日に裁判所ウェブサイトで判決文を確認した要点は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>論点</th>
                  <th className={th}>判決文の記載</th>
                  <th className={th}>当サイトによる要点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>判断の前提</td>
                  <td className={td}>採用内定の「実態は多様であるため、採用内定の法的性質について一義的に論断することは困難」であり、「当該企業の当該年度における採用内定の事実関係に即してこれを検討する必要がある」</td>
                  <td className={td}>「内定」という名称だけで法的性質は決まりません</td>
                </tr>
                <tr>
                  <td className={td}>契約の成立</td>
                  <td className={td}>募集（申込みの誘引）への応募は「労働契約の申込み」、採用内定通知は「右申込みに対する承諾」であり、「本件誓約書の提出とあいまつて」、就労の始期を大学卒業直後とし、それまでの間、誓約書記載の採用内定取消事由に基づく「解約権を留保した労働契約が成立した」とした原審の判断を正当とした</td>
                  <td className={td}>この事案では、内定通知と誓約書の提出によって労働契約が成立したとされました。一般に「始期付解約権留保付労働契約」と呼ばれます</td>
                </tr>
                <tr>
                  <td className={td}>内定者の地位</td>
                  <td className={td}>「採用内定者の地位は、一定の試用期間を付して雇用関係に入つた者の試用期間中の地位と基本的には異なるところはない」</td>
                  <td className={td}>就労していない点を除き、試用期間中の社員に近い保護を受けます</td>
                </tr>
                <tr>
                  <td className={td}>取り消せる範囲</td>
                  <td className={td}>取消事由は「採用内定当時知ることができず、また知ることが期待できないような事実であつて、これを理由として採用内定を取消すことが解約権留保の趣旨、目的に照らして客観的に合理的と認められ社会通念上相当として是認することができるものに限られる」</td>
                  <td className={td}>内定時点で分かっていた事情を理由に後から取り消すことは認められにくいとされます</td>
                </tr>
                <tr>
                  <td className={td}>結論</td>
                  <td className={td}>当初から「グルーミーな印象」で不適格と思いながら内定し、打ち消す材料が出なかったとして取り消したことは「解約権の濫用」として無効</td>
                  <td className={td}>上告は棄却され、内定取消しは無効とされました</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：最高裁判所 昭和54年7月20日 第二小法廷判決 判決文（裁判所ウェブサイト 裁判例検索、2026年12月8日確認）。要点の列は当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            この判決は大学の新規卒業予定者に関するものです。厚生労働省が「青少年の雇用の促進等に関する法律」7条にもとづく指針の内容として周知しているリーフレットでも、新卒の採用内定者について労働契約が成立したと認められる場合には、客観的に合理的な理由を欠き、社会通念上相当であると認められない採用内定の取消し（解雇）は無効とされると説明されています。
          </p>
        </section>

        <section id="nainaitei" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内々定の法的性質（コーセーアールイー事件 福岡高裁判決）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            内々定について判断した裁判例として、不動産会社が新卒者の内々定を取り消した「コーセーアールイー採用内定取消」事件があります。当サイトでは、裁判所ウェブサイトに掲載されている第一審（福岡地方裁判所 平成22年6月2日判決、平成21(ワ)1737）と控訴審（福岡高等裁判所 平成23年2月16日判決、平成22(ネ)663等）の判決文を確認しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">福岡高裁が労働契約の成立を否定した事情</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            控訴審判決は、会社が「同年10月1日付けで内定を行うことを前提として」内々定通知を出していたことを認定したうえで、次の事情を挙げています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>内々定後に具体的な労働条件の提示・確認や入社に向けた手続が行われていなかった</li>
            <li>提出された入社承諾書は、入社を誓約したり会社の解約権留保を認めたりする内容ではなかった</li>
            <li>説明会が1回開かれたほかは入社前教育などがなく、他社への就職活動も制限されていなかった</li>
            <li>本人も、内々定は正式な内定ではなく、翻意される可能性があると認識していた</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらから判決は、本件内々定は「内定（労働契約に関する確定的な意思の合致があること）とは明らかにその性質を異にするもの」で、「内定までの間、企業が新卒者をできるだけ囲い込んで、他の企業に流れることを防ごうとする事実上の活動の域を出るものではない」とし、始期付解約権留保付労働契約は成立していないと判断しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">それでも損害賠償が認められた理由</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で判決は、契約当事者は交渉開始の時点から信頼関係に立ち、契約締結に至る過程は「契約上の信義則の適用を受ける」とし、この法理は労働契約の締結過程でも異ならないとしました。会社は採用内定通知書の交付日程を電話で調整した5日後、交付予定日の2日前に取消通知を送り、方針変更について説明もしなかったことから、判決はこの対応を信義則に照らして不誠実と判断しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>審級</th>
                  <th className={th}>労働契約の成立</th>
                  <th className={th}>認容額</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>請求額</td><td className={td}>—</td><td className={td}>115万5,000円（慰謝料100万円、就職活動費5万円、弁護士費用10万5,000円）</td></tr>
                <tr><td className={td}>第一審（福岡地裁 平成22年6月2日）</td><td className={td}>否定</td><td className={td}>85万円（慰謝料75万円、弁護士費用10万円）</td></tr>
                <tr><td className={td}>控訴審（福岡高裁 平成23年2月16日）</td><td className={td}>否定</td><td className={td}>22万円（慰謝料20万円、弁護士費用2万円）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：福岡高等裁判所 平成23年2月16日判決 判決文（主文・事案の概要・当裁判所の判断）。いずれも遅延損害金を除きます。2026年12月8日確認。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            控訴審は、労働契約にもとづく請求は認めず、「当事者双方が正式な労働契約締結を目指す上での信義則違反による不法行為」にもとづく慰謝料請求のみを認めました。なお、厚生労働省の「確かめよう労働条件」の裁判例紹介ページでは、同事件の福岡高裁判決を「H23.03.10」として掲載しています。当サイトが裁判所ウェブサイトで確認できた控訴審判決は平成23年2月16日付（平成22(ネ)663等）のものです。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内々定・内定・内定承諾・入社の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記2件の判決文と、e-Gov 法令API で取得した条文をもとに、採用の各時点について次の表を作成しました。各セルには根拠となる判決または条文を記載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時点</th>
                  <th className={th}>法的な状態</th>
                  <th className={th}>会社が取り消せる範囲</th>
                  <th className={th}>本人が辞退できる範囲</th>
                </tr>
              </thead>
              <tbody>
                {stageRows.map((r) => (
                  <tr key={r.stage}>
                    <td className={`${td} font-medium`}>{r.stage}</td>
                    <td className={td}>{r.status}</td>
                    <td className={td}>{r.company}</td>
                    <td className={td}>{r.person}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月8日）。判決文は裁判所ウェブサイト、条文（労働基準法15条・20条、労働契約法6条・16条、民法627条・628条、職業安定法施行規則35条）は e-Gov 法令API で確認しました。各判決は個別の事実関係にもとづく判断であり、実際の事案に当てはまるかは事情によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            表から読み取れる主な点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>境目は「内定」「内々定」という名称ではなく、労働契約が成立したと評価できるかどうかです。大日本印刷事件では内定通知と誓約書の提出、コーセーアールイー事件では労働条件の提示や入社手続がなかったことなどが判断の材料になりました</li>
            <li>労働契約が成立した後の取消しは、解約権の行使として厳しく制限されます。成立前の取消しは、コーセーアールイー事件のように、契約違反ではなく信義則違反による損害賠償の問題として扱われた例があります</li>
            <li>本人からの辞退は、契約成立後であれば民法627条が根拠になり、契約成立前であれば解約の問題自体が生じません</li>
            <li>労働基準法15条1項は、使用者は「労働契約の締結に際し」労働条件を明示しなければならないと定めています。内定で労働契約が成立すると評価される場合、労働条件は承諾の前に確認しておくことが目安になります</li>
          </ul>
        </section>

        <section id="schedule" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">新卒採用の日程ルールと「正式な内定日」</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            新卒採用で「内々定」と「内定」が使い分けられる背景には、政府が経済団体等に要請している就職・採用活動の日程ルールがあります。内閣官房によると、2018年以降、政府は毎年度、就職・採用活動日程に関する関係省庁連絡会議を開催し、日程を決定して経済団体等に要請しています。2026年12月8日時点で内閣官房のサイトに掲載されている最新の要請（2027（令和9）年度卒業・修了予定者等、令和8年3月24日）の日程は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>日程ルール</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>広報活動開始</td><td className={td}>卒業・修了年度に入る直前の3月1日以降</td></tr>
                <tr><td className={td}>採用選考活動開始</td><td className={td}>卒業・修了年度の6月1日以降</td></tr>
                <tr><td className={td}>正式な内定日</td><td className={td}>卒業・修了年度の10月1日以降</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：内閣官房「2027（令和9）年度卒業・修了予定者等の就職・採用活動に関する要請」（2026年12月8日確認）。専門活用型インターンシップ（2週間以上）を経た学生について、6月より前に採用選考へ移行できる例外も示されています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このルールは政府からの要請であり、法律で定められた期日ではありません。コーセーアールイー事件でも、会社は当時の倫理憲章の存在等を理由に、10月1日付けで内定を行うことを前提として内々定通知を出していたと認定されています。正式な内定日より前に出される採用の通知が、新卒採用における「内々定」の典型例といえます。
          </p>
        </section>

        <section id="midcareer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">中途採用の場合の考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上記の日程ルールの対象は大学等の卒業・修了予定者です。当サイトが確認した公的資料の範囲では、中途採用について「内々定」の段階を定めたルールは見当たりませんでした。そのため、中途採用で内々定という段階が置かれるかどうかは企業ごとの運用によります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            中途採用の内定取消しについては、厚生労働省の「確かめよう労働条件」が、インフォミックス事件（東京地方裁判所 平成9年10月31日）を紹介しています。同ページによると、コンピューター会社に勤務していた人が別会社からスカウトされて採用内定を得た後、経営悪化を理由に内定を取り消された事案で、裁判所は、既に退社届を出して後戻りできない状態にあった人に著しく過酷な結果を強いるもので、社会通念上相当と是認できないとして、内定取消しを無効としました。同ページでは、経営悪化等を理由とする場合には、整理解雇の有効性の判断に関する四要素を総合考慮して判断すべきとした判示の骨子も紹介されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            30〜40代の転職では、内定を受けて現職に退職を申し出た後に取消しを受けると、影響が大きくなります。中途採用でも、内定で労働契約が成立したと評価されるかは、労働条件の提示、承諾書の提出、入社日の確定といった事実関係によって判断されると考えられます。退職の申出は、労働条件通知書などで条件を確認し、内定を承諾した後に行うことが目安です。複数の内定を比べる際の観点は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="torikeshi" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内定取消しの件数とハローワークへの通知・企業名の公表</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">新卒者の内定取消しはハローワークへの事前通知の対象です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法施行規則35条2項は、新規学卒者を雇い入れようとする者が、新規学卒者を労働させ賃金を支払う旨を「約し、又は通知した後」就業開始予定日までの間（内定期間）に「これを取り消し、又は撤回するとき」は、あらかじめ公共職業安定所と学校等の長に通知するものとしています（2号）。内定期間を延長しようとするとき（3号）も同様です。厚生労働省は、この通知を集計して毎年公表しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">令和8年3月新卒者の内定取消しは29事業所・80人</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省が令和8年8月28日に公表した資料（令和8年7月末までに通知された事項）によると、令和8年3月新卒者の採用内定取消しは29事業所・80人で、前年の21事業所・34人から増加しました。内訳は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>学校種別：高校生11事業所・14人、大学生等（大学生、短期大学生、専修学校生等）21事業所・66人</li>
            <li>取消し理由別：企業倒産1事業所・1人、経営の悪化9事業所・34人、別会社移行1事業所・7人、その他18事業所・38人</li>
            <li>産業別：情報通信業は2事業所・10人。人数が最も多かったのは宿泊、飲食サービス業の4事業所・27人</li>
            <li>入職時期の繰下げ：2事業所・2人（前年は2事業所・93人）</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>卒業年月</th>
                  <th className={th}>事業所数</th>
                  <th className={th}>人数（合計）</th>
                  <th className={th}>うち大学生等</th>
                </tr>
              </thead>
              <tbody>
                {trendRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={td}>{r.offices}</td>
                    <td className={td}>{r.people}</td>
                    <td className={td}>{r.univ}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和8年3月新卒者採用内定取消し等の状況を公表します」（令和8年8月28日）の参考表「新規学校卒業者の採用内定取消し件数の推移」から当サイトが抜粋。（ ）内は、令和2年3月卒から令和5年3月卒までは主として新型コロナウイルス感染症の影響によると考えられるもの、令和6年3月卒は主として震災の影響によるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            推移表で最も多いのは平成21年3月卒の447事業所・2,143人で、令和8年3月卒の80人はその約4％にあたります（当サイトによる計算）。令和8年3月卒の80人のうち大学生等は66人で、約83％を占めました。なお、この統計はハローワークに通知された新卒者の内定取消しの集計で、中途採用の内定取消しや、内々定の取消しがどこまで含まれるかは資料に記載がありません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">企業名が公表される基準</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法施行規則17条の4第1項は、通知された内定取消しの内容（対象者の責めに帰すべき理由によるものを除きます）が厚生労働大臣の定める場合に該当するときは、その内容を公表することができると定めています。倒産により翌年度の新規学卒者の募集・採用が行われないことが確実な場合は除かれます。厚生労働大臣が定める場合（平成21年厚生労働省告示第5号）は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>2年度以上連続して行われたもの</li>
            <li>同一年度内に10名以上の者に対して行われたもの（対象者の安定した雇用を速やかに確保した場合を除きます）</li>
            <li>生産量や雇用量を示す最近の指標等から、事業活動の縮小を余儀なくされているとは明らかに認められないときに行われたもの</li>
            <li>対象者に内定取消しを行わざるを得ない理由について十分な説明を行わなかったとき、または対象者の就職先の確保に向けた支援を行わなかったとき</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2">職業安定法施行規則17条の4は e-Gov 法令API、告示は厚生労働省の公表資料（令和8年8月28日）に掲載された抄録で確認しました。令和6年3月新卒者については、公表要件に該当する内定取消しが1件あったと厚生労働省が公表しています。</p>
        </section>

        <section id="decline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">本人から辞退する場合の条文</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            内定で労働契約が成立していると評価される場合、本人からの辞退は労働契約の解約にあたります。2026年12月8日に e-Gov 法令API で取得した条文は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>内容</th>
                  <th className={th}>当サイトによる要点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>民法627条1項</td>
                  <td className={td}>当事者が雇用の期間を定めなかったときは、各当事者は、いつでも解約の申入れをすることができる。この場合において、雇用は、解約の申入れの日から二週間を経過することによって終了する。</td>
                  <td className={td}>期間の定めのない契約（正社員の多く）では、労働者からも申入れができます</td>
                </tr>
                <tr>
                  <td className={td}>民法628条</td>
                  <td className={td}>当事者が雇用の期間を定めた場合であっても、やむを得ない事由があるときは、各当事者は、直ちに契約の解除をすることができる。（以下略）</td>
                  <td className={td}>契約社員など期間の定めのある契約では、こちらが関係します</td>
                </tr>
                <tr>
                  <td className={td}>労働基準法15条2項</td>
                  <td className={td}>前項の規定によつて明示された労働条件が事実と相違する場合においては、労働者は、即時に労働契約を解除することができる。</td>
                  <td className={td}>明示された労働条件と実際が異なる場合の規定です</td>
                </tr>
                <tr>
                  <td className={td}>職業安定法5条の3第3項</td>
                  <td className={td}>求人者等が、紹介・募集に応じた者と労働契約を締結しようとする場合に、当初明示した従事すべき業務の内容等を変更するときは、変更する内容等を明示しなければならない（要旨）。</td>
                  <td className={td}>求人票や募集時の条件から変わる場合、変更内容の明示が必要です</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">e-Gov 法令API（民法 129AC0000000089、労働基準法 322AC0000000049、職業安定法 322AC0000000141）から取得。職業安定法5条の3第3項は当サイトが要旨にまとめています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            法的に辞退が可能であることと、企業への伝え方は別の問題です。連絡の時期や方法は<Link href="/knowledge/offer-decline/" className="text-blue-600 hover:underline">内定辞退の伝え方</Link>でご説明しています。入社後の試用期間の扱いは<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link>をご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>承諾前に確認すべき労働条件：<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で聞くこと</Link></li>
            <li>承諾期限の扱いと延長の相談：<Link href="/knowledge/offer-deadline/" className="text-blue-600 hover:underline">内定承諾の期限と延長の頼み方</Link></li>
            <li>辞退の連絡方法：<Link href="/knowledge/offer-decline/" className="text-blue-600 hover:underline">内定辞退の伝え方</Link></li>
            <li>複数の内定を比べる方法：<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link></li>
            <li>入社後の試用期間：<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link></li>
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
            <li>最高裁判所 昭和54年7月20日 第二小法廷判決（昭和52(オ)94）裁判例結果詳細：<a href="https://www.courts.go.jp/hanrei/52138/detail2/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/hanrei/52138/detail2/index.html</a></li>
            <li>同 判決文（PDF）：<a href="https://www.courts.go.jp/assets/hanrei/hanrei-pdf-52138.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/assets/hanrei/hanrei-pdf-52138.pdf</a></li>
            <li>福岡高等裁判所 平成23年2月16日判決（平成22(ネ)663等、コーセーアールイー採用内定取消）裁判例結果詳細：<a href="https://www.courts.go.jp/hanrei/82379/detail4/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/hanrei/82379/detail4/index.html</a></li>
            <li>同 判決文（PDF）：<a href="https://www.courts.go.jp/assets/hanrei/hanrei-pdf-82379.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/assets/hanrei/hanrei-pdf-82379.pdf</a></li>
            <li>福岡地方裁判所 平成22年6月2日判決（平成21(ワ)1737）裁判例結果詳細：<a href="https://www.courts.go.jp/hanrei/80302/detail4/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/hanrei/80302/detail4/index.html</a></li>
            <li>e-Gov 法令API 労働基準法 第15条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=15</a></li>
            <li>e-Gov 法令API 労働基準法 第20条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=20" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=20</a></li>
            <li>e-Gov 法令API 労働契約法 第6条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=419AC0000000128;article=6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=419AC0000000128;article=6</a></li>
            <li>e-Gov 法令API 労働契約法 第16条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=419AC0000000128;article=16" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=419AC0000000128;article=16</a></li>
            <li>e-Gov 法令API 民法 第627条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=627" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=627</a></li>
            <li>e-Gov 法令API 民法 第628条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=628" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=628</a></li>
            <li>e-Gov 法令API 職業安定法 第5条の3：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000141;article=5_3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000141;article=5_3</a></li>
            <li>e-Gov 法令API 職業安定法施行規則 第17条の4：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322M40002000012;article=17_4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322M40002000012;article=17_4</a></li>
            <li>e-Gov 法令API 職業安定法施行規則 第35条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322M40002000012;article=35" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322M40002000012;article=35</a></li>
            <li>厚生労働省「令和8年3月新卒者採用内定取消し等の状況を公表します」（令和8年8月28日、PDF）：<a href="https://www.mhlw.go.jp/content/11804000/001742493.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11804000/001742493.pdf</a></li>
            <li>厚生労働省「令和7年3月新卒者内定取消しの状況等を公表します」（令和7年8月8日）：<a href="https://www.mhlw.go.jp/stf/houdou/0000184815_00056.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/houdou/0000184815_00056.html</a></li>
            <li>厚生労働省「令和6年3月新卒者内定取消し等の状況を公表します」（令和6年7月19日）：<a href="https://www.mhlw.go.jp/stf/houdou/0000184815_00050.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/houdou/0000184815_00050.html</a></li>
            <li>厚生労働省「採用内定取消しの防止について」（リーフレット、PDF）：<a href="https://www.mhlw.go.jp/content/001195754.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001195754.pdf</a></li>
            <li>厚生労働省 確かめよう労働条件「採用内定の取消」裁判例：<a href="https://www.check-roudou.mhlw.go.jp/hanrei/saiyo/torikeshi.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/hanrei/saiyo/torikeshi.html</a></li>
            <li>内閣官房「2027（令和9）年度卒業・修了予定者等の就職・採用活動に関する要請」：<a href="https://www.cas.go.jp/jp/seisaku/shushoku_katsudou_yousei/2027nendosotu/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cas.go.jp/jp/seisaku/shushoku_katsudou_yousei/2027nendosotu/index.html</a></li>
            <li>内閣官房「就職・採用活動日程に関する関係省庁連絡会議」：<a href="https://www.cas.go.jp/jp/seisaku/shushoku_katsudou/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cas.go.jp/jp/seisaku/shushoku_katsudou/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "オファー面談で聞くこと", href: "/knowledge/offer-meeting/" },
              { name: "内定承諾の期限と延長の頼み方", href: "/knowledge/offer-deadline/" },
              { name: "内定辞退の伝え方", href: "/knowledge/offer-decline/" },
              { name: "複数内定オファーの比較方法", href: "/knowledge/offer-compare/" },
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
