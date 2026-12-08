import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "離職票が届かないときの対処｜会社の提出期限10日・ハローワークへの確認・マイナポータル受取りを法令で確認【2026年】";
const DESCRIPTION =
  "離職票は、会社が離職日の翌々日から10日以内に資格喪失届と離職証明書をハローワークへ提出した後に交付されます。届かないときに確認する時期と相手、会社が手続きをしない場合の対処、マイナポータルでの受取り条件を、雇用保険法施行規則と厚生労働省の案内で確認しました。";
const URL = "/knowledge/rishokuhyo-not-arrived/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "flow", label: "離職票が手元に届くまでの仕組み（雇用保険法施行規則7条・17条）" },
  { id: "timeline", label: "退職日から離職票が届くまでの日程表（当サイト作成）" },
  { id: "causes", label: "離職票が届かない主な原因" },
  { id: "checklist", label: "何日たったらどこへ確認するかのチェックリスト" },
  { id: "company", label: "会社が手続きをしない場合の対処と罰則" },
  { id: "mynaportal", label: "マイナポータルで受け取る場合の条件と、届かないときの確認先" },
  { id: "deadline", label: "待っている間に注意する期限（受給期間1年）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "離職票は退職後、何日くらいで届きますか？",
    a: "法令で定められているのは、会社がハローワークへ資格喪失届と離職証明書を提出する期限（厚生労働省の案内では離職日の翌々日から10日以内）です。ハローワークが離職票を交付してから郵送などで手元に届くまでの日数を定めた法令・公式の案内は、当サイトが確認した範囲では見当たりませんでした。厚生労働省は、離職日の翌々日から10日を経過しても届かない場合は会社に処理状況を確認するよう案内しています。",
  },
  {
    q: "退職時に「離職票はいらない」と伝えてしまいました。後から受け取れますか？",
    a: "雇用保険法施行規則7条3項により、本人が離職票の交付を希望しない場合、会社は資格喪失届に離職証明書を添えないことができます（離職の日に59歳以上の方を除きます）。この場合でも、同規則16条により、離職票の交付を請求するために離職証明書の交付を求めれば、会社は交付しなければなりません。その離職証明書を添えて公共職業安定所長に請求すると、離職票が交付されます（同規則17条1項2号）。まずは会社に離職証明書の交付を依頼し、対応がない場合は住居所を管轄するハローワークにご相談ください。",
  },
  {
    q: "離職票がないとハローワークで失業給付の手続きはできませんか？",
    a: "受給資格決定の手続きでは離職票の提出が求められます。ただし、ハローワーク新宿は、会社から離職票が届かない場合、離職日の翌日から12日目以降であれば離職票がなくても「受給資格決定の仮手続き」を行える場合があると案内しています。仮手続きの後も離職票の提出は必要で、最終的な受給資格は離職票の審査で決まります。取り扱いはハローワークによって異なる可能性があるため、住居所を管轄するハローワークにご確認ください。",
  },
  {
    q: "マイナポータルで受け取った離職票は印刷して持参する必要がありますか？",
    a: "厚生労働省の「マイナポータルを利用した離職票の受け取り FAQ」では、PDFファイルをスマートフォン等の画面に表示してハローワークの窓口で提示すれば、印刷する必要はないとされています。ただし、印刷して持参すると手続きが円滑になるとも案内されています。マイナポータルの「お知らせ」からは5年間閲覧・ダウンロードできます。",
  },
  {
    q: "届いた離職票をなくしてしまいました。どうすればよいですか？",
    a: "雇用保険法施行規則17条4項により、離職票を滅失・損傷した場合は、氏名・住所・生年月日、離職前の事業所の名称と所在地、滅失または損傷の理由を記載した申請書に本人確認書類を添えて、その離職票を交付した公共職業安定所長に再交付を申請できます。マイナポータルで受け取った離職票を誤って削除した場合は、本人確認書類を持参すればハローワークの窓口で写しを受け取れると厚生労働省は案内しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：退職日から離職票が届くまでの日程（離職日 2027年3月31日の例）。
// 日付は条文・公式案内の起算方法をそのまま当てはめて計算したもので、推測の日数は入れていません（2026年12月8日確認）。
const timelineRows: { step: string; example: string; mail: string; myna: string; basis: string }[] = [
  {
    step: "離職日（退職日）",
    example: "2027年3月31日",
    mail: "退職前に、離職票の交付を希望することを会社に伝えておきます",
    myna: "マイナンバー登録の確認は離職の2週間程度前まで、雇用保険WEBサービスとの連携は離職前までに済ませます",
    basis: "雇用保険法施行規則7条3項／厚生労働省リーフレット（被保険者向け）",
  },
  {
    step: "会社の提出期間の起算日（離職日の翌々日）",
    example: "2027年4月2日",
    mail: "会社が資格喪失届に離職証明書を添えてハローワークへ提出します（窓口または電子申請）",
    myna: "会社が電子申請で資格喪失届（離職票交付あり）を提出することが条件です",
    basis: "雇用保険法施行規則7条1項（被保険者でなくなった事実のあった日の翌日から起算して10日以内）。厚生労働省はこれを「離職日の翌々日から10日以内」と案内しています",
  },
  {
    step: "会社の提出期限",
    example: "2027年4月11日",
    mail: "この日までに会社の届出が行われていれば法定期限内です",
    myna: "同左",
    basis: "同上（起算日を含めて10日目）",
  },
  {
    step: "ハローワークの処理・離職票の交付",
    example: "日付は定められていません",
    mail: "ハローワークが離職票を発行し、会社を通じて本人に交付されます。郵送にかかる日数を定めた法令・公式案内は確認できませんでした",
    myna: "ハローワークの処理が済みしだい、マイナポータルの「お知らせ」にPDFで送信されます。処理日数の定めは確認できませんでした",
    basis: "雇用保険法施行規則17条1項・2項／厚生労働省「マイナポータルを利用した離職票の受け取り FAQ」Q6",
  },
  {
    step: "会社に処理状況を確認する時期",
    example: "2027年4月12日以降",
    mail: "離職日の翌々日から10日を経過しても届かない場合は、会社に処理状況を確認します",
    myna: "届かない場合はまず事業所に問い合わせます。会社が手続き済みの場合はハローワークの窓口で確認します",
    basis: "厚生労働省「Q＆A～労働者の皆様へ～」Q5／同FAQ Q6・Q7",
  },
  {
    step: "離職票なしの仮手続きを相談できる時期（ハローワーク新宿の案内）",
    example: "2027年4月12日以降（離職日の翌日から12日目）",
    mail: "離職票がなくても「受給資格決定の仮手続き」を行える場合があります。離職票は後日提出が必要です",
    myna: "同左",
    basis: "ハローワーク新宿「失業給付の受給に関するQ＆A」Q04。ハローワーク半田は「離職から2週間ほど」と案内しており、時期は安定所によって異なります",
  },
  {
    step: "基本手当の受給期間の終わり（原則）",
    example: "2028年3月31日",
    mail: "離職票が遅れても受給期間は延びないため、届きしだい手続きします",
    myna: "同左",
    basis: "雇用保険法20条1項1号（離職の日の翌日から起算して1年）",
  },
];

// 当サイト作成：確認の時期と確認先（厚生労働省・ハローワークの案内と条文にもとづく）
const checkRows: { when: string; action: string; where: string; basis: string }[] = [
  {
    when: "離職の2週間程度前まで（マイナポータルで受け取りたい場合）",
    action: "マイナポータルの「わたしの情報」で、現在の事業所名と被保険者番号が表示されるか（マイナンバーがハローワークに登録されているか）を確認します",
    where: "マイナポータル／未登録の場合は会社を通じてハローワークへ届出",
    basis: "厚生労働省リーフレット（被保険者向け）STEP1",
  },
  {
    when: "離職前まで",
    action: "離職票が必要であることを会社に伝えます。マイナポータルで受け取る場合は「雇用保険WEBサービス」との連携を済ませます",
    where: "会社の人事担当部署／マイナポータル",
    basis: "雇用保険法施行規則7条3項／厚生労働省リーフレット（被保険者向け）STEP2",
  },
  {
    when: "離職日の翌日から11日目まで",
    action: "会社の法定の提出期間内です。この間に、期限の短い健康保険・年金の切り替えを進めます",
    where: "市区町村・加入先の健康保険",
    basis: "雇用保険法施行規則7条1項",
  },
  {
    when: "離職日の翌日から12日目以降（翌々日から10日を経過）",
    action: "会社に処理状況を確認します。資格喪失届を提出した日、電子申請か紙か、「離職票交付あり」で届け出たかを確認すると、どこで止まっているかを切り分けやすくなります",
    where: "会社の人事担当部署",
    basis: "厚生労働省「Q＆A～労働者の皆様へ～」Q5",
  },
  {
    when: "会社が手続きをしない、督促しても届かない場合",
    action: "本人確認書類と、退職したことがわかる書類（退職証明書等）を持参して相談します。仮手続きを行える場合があるかも確認します",
    where: "住居所を管轄するハローワーク",
    basis: "厚生労働省「Q＆A～労働者の皆様へ～」Q5／ハローワーク新宿 Q04",
  },
  {
    when: "会社は電子申請を完了したと言うが、マイナポータルに届かない場合",
    action: "お知らせ容量の上限超過などによる送信エラーの可能性があります。送信エラーの場合は窓口で離職票が交付されます",
    where: "ハローワークの窓口（本人確認書類を持参）",
    basis: "厚生労働省「マイナポータルを利用した離職票の受け取り FAQ」Q7",
  },
  {
    when: "会社が倒産・所在不明などで連絡がとれない場合",
    action: "被保険者でなくなったことの確認を請求し、離職票の交付を請求します。事業主の所在が明らかでない場合などは、離職証明書を添えずに請求できます",
    where: "住居所を管轄するハローワーク",
    basis: "雇用保険法8条／雇用保険法施行規則8条・17条1項3号・3項／ハローワークインターネットサービス「雇用保険の具体的な手続き」",
  },
];

export default function RishokuhyoNotArrivedPage() {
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
          { name: "離職票が届かないときの対処" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          離職票が届かないときの対処｜会社の提出期限10日・ハローワークへの確認・マイナポータル受取りを法令で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】離職票が届かないときに確認すること</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>会社は、離職日の翌々日から10日以内に、資格喪失届に離職証明書を添えてハローワークへ提出しなければなりません（雇用保険法施行規則7条1項、厚生労働省の案内）。この期間を過ぎても離職票が届かない場合は、まず会社に処理状況を確認し、会社が手続きをしない・督促しても届かない場合は、本人確認書類と退職証明書等を持って住居所を管轄するハローワークに相談します（厚生労働省 Q＆A）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・確認の目安：離職日が3月31日なら、会社の提出期限は4月11日、確認を始めるのは4月12日以降です</li>
              <li>・離職票なしの仮手続き：ハローワーク新宿は、離職日の翌日から12日目以降であれば行える場合があると案内しています</li>
              <li>・マイナポータル受取り：2025年1月20日から、会社が電子申請し、本人がマイナンバー登録と雇用保険WEBサービスとの連携を済ませていれば、離職票がマイナポータルに直接送信されます</li>
              <li>・会社の届出義務違反：雇用保険法7条の届出をしない場合は、6月以下の拘禁刑又は30万円以下の罰金の対象です（同法83条1号）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          離職票は雇用保険の基本手当（失業給付）を受けるために必要な書類ですが、会社が作成するのではなく、会社の届出を受けて公共職業安定所長が交付する書類です。そのため、届かない原因は会社の届出、ハローワークの処理、会社から本人への送付のいずれかの段階にあります。本記事では、雇用保険法と雇用保険法施行規則の条文を e-Gov 法令API で取得し、厚生労働省・ハローワークの案内とあわせて、届かないときに確認する時期と確認先を整理しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          退職後の手続き全体の流れは<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>で、離職票が届いた後の受給手続きと給付制限は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。本記事は、離職票が届かないときの原因・確認先・期限・対処に絞って解説します。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
          sources={[
            "雇用保険法 第7条・第8条・第20条・第76条・第83条（e-Gov 法令API）",
            "雇用保険法施行規則 第7条・第8条・第16条・第17条（e-Gov 法令API）",
            "厚生労働省 Q＆A～労働者の皆様へ（基本手当、再就職手当）～",
            "厚生労働省 マイナポータルでの離職票受取りのリーフレット・FAQ",
            "ハローワークインターネットサービス 雇用保険の具体的な手続き",
            "ハローワーク新宿・ハローワーク半田 雇用保険のQ＆A",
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

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">離職票が手元に届くまでの仕組み（雇用保険法施行規則7条・17条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            離職票の交付に関わる条文は次のとおりです。2026年12月8日に e-Gov 法令API（法令API v2）で取得した条文から、該当部分を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>条文の記載（抜粋）</th>
                  <th className={th}>当サイトによる要点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>施行規則7条1項</td>
                  <td className={td}>事業主は、…被保険者でなくなつたことについて、当該事実のあつた日の翌日から起算して十日以内に、雇用保険被保険者資格喪失届…を…公共職業安定所の長に提出しなければならない。この場合において、…被保険者でなくなつたことの原因が離職であるときは、当該資格喪失届に…雇用保険被保険者離職証明書…を添えなければならない。</td>
                  <td className={td}>会社の届出期限は10日以内です。厚生労働省はこれを「離職日の翌々日から10日以内」と案内しています</td>
                </tr>
                <tr>
                  <td className={td}>施行規則7条3項</td>
                  <td className={td}>事業主は、…当該被保険者が雇用保険被保険者離職票…の交付を希望しないときは、…離職証明書を添えないことができる。ただし、離職の日において五十九歳以上である被保険者については、この限りでない。</td>
                  <td className={td}>本人が希望しないと伝えると、離職証明書が提出されず離職票も発行されません</td>
                </tr>
                <tr>
                  <td className={td}>施行規則16条</td>
                  <td className={td}>事業主は、…その者が離職票の交付を請求するため離職証明書の交付を求めたときは、これをその者に交付しなければならない。ただし、第七条第一項の規定により離職証明書を提出した場合は、この限りでない。</td>
                  <td className={td}>後から離職票が必要になった場合、本人は会社に離職証明書を求められます</td>
                </tr>
                <tr>
                  <td className={td}>施行規則17条1項・2項</td>
                  <td className={td}>公共職業安定所長は、…離職票を、離職したことにより被保険者でなくなつた者に交付しなければならない。…前項第一号の場合においては、離職票の交付は、当該被保険者でなくなつた者が当該離職の際雇用されていた事業主を通じて行うことができる。</td>
                  <td className={td}>離職票の交付者はハローワーク（公共職業安定所長）で、会社を通じて交付されるのが通常の流れです</td>
                </tr>
                <tr>
                  <td className={td}>施行規則17条3項</td>
                  <td className={td}>第一項第二号又は第三号の請求をしようとする者は、その者を雇用していた事業主の所在が明らかでないことその他やむを得ない理由があるときは、離職証明書を添えないことができる。</td>
                  <td className={td}>会社と連絡がとれない場合でも、本人からの請求で離職票の交付を受ける道があります</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">条文は e-Gov 法令API（雇用保険法施行規則、法令ID 350M50002000003）から取得した原文の抜粋です。「…」は当サイトによる省略です。要点の列は当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            離職票を郵送で受け取る通常の流れは、①会社がハローワークへ資格喪失届と離職証明書を提出する、②ハローワークが確認して離職票を発行し会社へ送付する、③会社が本人へ送付する、の3段階です（厚生労働省リーフレット）。2025年1月20日からは、一定の条件を満たすと③を経ずにマイナポータルへ直接送信されるようになりました（後述）。
          </p>
        </section>

        <section id="timeline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職日から離職票が届くまでの日程表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、離職日を2027年3月31日とした場合の日程を、条文と公式案内の起算方法に当てはめて計算し、郵送で受け取る場合とマイナポータルで受け取る場合に分けて整理しました。法令や公式案内で日数が定められていない段階は、日数を記載していません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>例（離職日 2027年3月31日）</th>
                  <th className={th}>郵送（会社経由）で受け取る場合</th>
                  <th className={th}>マイナポータルで受け取る場合</th>
                  <th className={th}>日付・日数の根拠</th>
                </tr>
              </thead>
              <tbody>
                {timelineRows.map((r) => (
                  <tr key={r.step}>
                    <td className={td}>{r.step}</td>
                    <td className={td}>{r.example}</td>
                    <td className={td}>{r.mail}</td>
                    <td className={td}>{r.myna}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月8日）。期限が土日祝日にあたる場合の取り扱いは本表では考慮していません。受給期間は、雇用保険法20条1項2号・3号に該当する方（一定の就職困難者・特定受給資格者の一部）は1年に60日または30日が加わり、妊娠・出産・病気などで30日以上働けない場合は延長の申出ができます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表のとおり、法令で日付が決まるのは会社の届出期限と受給期間の終わりだけで、ハローワークの処理や郵送にかかる日数は定められていません。そのため当サイトでは、「何日で届くか」ではなく「会社の届出期限を過ぎたかどうか」を基準に確認を始めることをおすすめしています。
          </p>
        </section>

        <section id="causes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">離職票が届かない主な原因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            条文と公式案内から、離職票が届かない原因として考えられるものを段階ごとに整理しました。どの段階で止まっているかによって、確認先が変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>考えられる原因</th>
                  <th className={th}>確認先</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>会社の届出</td><td className={td}>会社がまだ資格喪失届を提出していない</td><td className={td}>会社</td><td className={td}>施行規則7条1項</td></tr>
                <tr><td className={td}>会社の届出</td><td className={td}>本人が離職票を希望しない扱いになり、「離職票交付なし」で届け出られた（離職の日に59歳以上の方を除きます）</td><td className={td}>会社（離職証明書の交付を求めます）</td><td className={td}>施行規則7条3項・16条／厚生労働省リーフレット</td></tr>
                <tr><td className={td}>ハローワークの処理</td><td className={td}>届出の確認・処理が済んでいない</td><td className={td}>会社（提出日の確認）、その後ハローワーク</td><td className={td}>施行規則17条1項／厚生労働省FAQ Q6</td></tr>
                <tr><td className={td}>会社から本人への送付</td><td className={td}>ハローワークから会社に離職票が届いた後、本人への送付が済んでいない</td><td className={td}>会社</td><td className={td}>施行規則17条2項</td></tr>
                <tr><td className={td}>マイナポータルへの送信</td><td className={td}>お知らせ容量の上限超過などによる送信エラー、離職票交付までの間の連携解除</td><td className={td}>ハローワークの窓口</td><td className={td}>厚生労働省FAQ Q7・Q13／厚生労働省リーフレット</td></tr>
                <tr><td className={td}>マイナポータルへの送信</td><td className={td}>条件を満たさず、郵送（会社経由）での交付に切り替わった（会社が紙で届け出た、マイナンバーが未登録または前職の被保険者番号に登録されたまま、など）</td><td className={td}>会社</td><td className={td}>厚生労働省リーフレット・FAQ Q11・Q12</td></tr>
                <tr><td className={td}>会社の状況</td><td className={td}>倒産・事業主の所在不明などで手続きが行われない</td><td className={td}>住居所を管轄するハローワーク</td><td className={td}>施行規則17条3項／ハローワークインターネットサービス</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。原因は条文と公式案内に記載のあるものに限って掲載しています。</p>
        </section>

        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">何日たったらどこへ確認するかのチェックリスト</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省・ハローワークの案内と条文にもとづき、確認の時期と確認先を時系列で整理しました。日数は離職日の翌日を1日目として数えています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時期</th>
                  <th className={th}>行うこと</th>
                  <th className={th}>確認先</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                {checkRows.map((r) => (
                  <tr key={r.when}>
                    <td className={td}>{r.when}</td>
                    <td className={td}>{r.action}</td>
                    <td className={td}>{r.where}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月8日）。仮手続きの可否や時期は安定所ごとの案内によります（ハローワーク新宿は離職日の翌日から12日目以降、ハローワーク半田は離職から2週間ほどと案内しています）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ハローワークに相談する際に持参する「退職したことがわかる書類」として、厚生労働省は退職証明書を例に挙げています。退職証明書は本人が請求すれば会社が遅滞なく交付しなければならない書類（労働基準法22条1項）で、請求のしかたは<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link>でご説明しています。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社が手続きをしない場合の対処と罰則</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">本人からハローワークに確認を請求できます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法8条は、被保険者であった者は「いつでも」、被保険者でなくなったことの確認を請求できると定めています。請求は文書または口頭で行い、文書の場合は、請求者の氏名・住所・生年月日、請求の趣旨、事業主の氏名と事業所の名称・所在地、被保険者でなくなった事実と年月日・原因、請求の理由を記載し、証拠があれば添えて、事業所の所在地を管轄する公共職業安定所長に提出します（雇用保険法施行規則8条1項・2項）。この確認をした場合、本人から離職証明書を添えて請求があれば離職票が交付され（同規則17条1項3号）、事業主の所在が明らかでないなどのやむを得ない理由があるときは離職証明書を添えないことができます（同条3項）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実際の窓口は、厚生労働省・ハローワークインターネットサービスとも、会社から離職票が交付されない場合や事業主が行方不明の場合は、住居地（住居所）を管轄するハローワークに問い合わせるよう案内しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">会社の義務と罰則</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>会社の義務</th>
                  <th className={th}>根拠条文</th>
                  <th className={th}>違反した場合</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>被保険者でなくなったことの届出（資格喪失届）</td><td className={td}>雇用保険法7条／施行規則7条1項</td><td className={td}>届出をしない、または偽りの届出をした場合は6月以下の拘禁刑又は30万円以下の罰金（雇用保険法83条1号）</td></tr>
                <tr><td className={td}>離職した者から請求された、求職者給付の支給を受けるために必要な証明書の交付</td><td className={td}>雇用保険法76条3項</td><td className={td}>交付を拒んだ場合は6月以下の拘禁刑又は30万円以下の罰金（雇用保険法83条4号）</td></tr>
                <tr><td className={td}>離職票の交付を請求するために求められた離職証明書の交付</td><td className={td}>施行規則16条</td><td className={td}>同条自体には罰則の定めはありません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">e-Gov 法令API で取得した雇用保険法7条・76条・83条、雇用保険法施行規則7条・16条の条文から、当サイトが該当部分を整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            罰則の有無にかかわらず、本人にとって重要なのは受給期間内に手続きを始めることです。会社とのやりとりが長引く場合は、届出期限を過ぎた時点で早めにハローワークへ相談してください。
          </p>
        </section>

        <section id="mynaportal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">マイナポータルで受け取る場合の条件と、届かないときの確認先</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、2025年1月20日から、希望する離職者にはマイナポータルを通じて離職票を送付しています。ハローワークの審査が終わると、離職票（離職票－1・離職票－2）のほか、資格喪失確認通知書、雇用保険被保険者期間等証明票などが、マイナポータルの「お知らせ」にPDFファイルで送信されます。この場合、会社には離職証明書（事業主控）だけが送られ、離職票は送られません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条件</th>
                  <th className={th}>行う人・時期</th>
                  <th className={th}>満たさない場合</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>マイナンバーがハローワークに登録され、現在の被保険者番号に正しく紐付いていること</td><td className={td}>本人がマイナポータルで確認（離職の2週間程度前まで）。未登録の場合は会社を通じて届出</td><td className={td}>マイナポータルには送信されず、会社経由で交付されます。資格喪失届にマイナンバーを記載しても、離職票発行までに登録できないため対象になりません（FAQ Q11）</td></tr>
                <tr><td className={td}>マイナポータルと「雇用保険WEBサービス」を連携していること</td><td className={td}>本人（離職前まで）。一度連携すれば解除するまで有効です</td><td className={td}>会社経由で交付されます（FAQ Q12）</td></tr>
                <tr><td className={td}>会社が電子申請で離職手続き（資格喪失届・離職証明書）を行うこと</td><td className={td}>会社</td><td className={td}>紙の様式で届け出た場合は会社経由で交付されます。電子申請に対応していない会社もあります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">厚生労働省「『離職票』をマイナポータルで受け取れるようになります！」（被保険者向けリーフレット）、事業主向けリーフレット、「マイナポータルを利用した離職票の受け取り FAQ」の記載を当サイトが表に整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            マイナポータルで受け取る予定なのに届かない場合の確認先は、状況によって異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>会社の手続きが済んでいるか分からない場合：まず会社に問い合わせます（FAQ Q6）</li>
            <li>会社から、電子申請の結果「離職者本人用の公文書は離職者本人へマイナポータル上で直接交付しております」と表示されたと聞いているのに届かない場合：送信エラーの可能性があるため、ハローワークの窓口に問い合わせます。送信エラーの場合は窓口で交付されます（FAQ Q7）</li>
            <li>条件を満たしていなかった場合：郵送（会社経由）での交付に切り替わっているため、会社に確認します</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、厚生労働省のリーフレット（2026年11月版）では、2027年1月4日から雇用保険被保険者証などもマイナポータルで直接確認できるようになり、離職票も引き続きマイナポータルで受け取れると案内されています。各通知書の直接交付は、電子申請で行われたものに限られます。
          </p>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">待っている間に注意する期限（受給期間1年）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法20条1項は、基本手当を受けられる期間（受給期間）を、原則として離職の日の翌日から起算して1年と定めています。所定給付日数が残っていても、受給期間を過ぎた日の分は支給されません。厚生労働省は、離職票が届いた時点で就職（内定を含む）が決まっていない場合は、速やかに住居所を管轄するハローワークに来所するよう案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            離職票を待つ間に、期限の短い手続きを先に進めておくと、届いた後の手続きに集中できます。健康保険の任意継続と国民健康保険の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>で、早く就職した場合の再就職手当は<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            すでに転職先が決まっている場合に、入社手続きで提出する書類（雇用保険被保険者証など）は<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職後の健康保険・年金・失業給付の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>離職票が届いた後の受給手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>ハローワークでの求職と職業訓練：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
            <li>相談時に持参する退職証明書：<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link></li>
            <li>早期に就職した場合：<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件</Link></li>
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
            <li>e-Gov 法令API 雇用保険法 第7条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_7</a></li>
            <li>e-Gov 法令API 雇用保険法 第8条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_8</a></li>
            <li>e-Gov 法令API 雇用保険法 第20条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_20" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_20</a></li>
            <li>e-Gov 法令API 雇用保険法 第76条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_76" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_76</a></li>
            <li>e-Gov 法令API 雇用保険法 第83条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_83" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_83</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第7条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_7</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第8条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_8</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第16条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_16" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_16</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第17条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_17</a></li>
            <li>厚生労働省「Q＆A～労働者の皆様へ（基本手当、再就職手当）～」（Q5・Q6・Q11）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000139508.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000139508.html</a></li>
            <li>厚生労働省「2025年1月から、『離職票』をマイナポータルで受け取れるようになります！」（被保険者向け、PDF）：<a href="https://www.mhlw.go.jp/content/11600000/001353163.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001353163.pdf</a></li>
            <li>厚生労働省「2025年1月から、希望する離職者のマイナポータルに『離職票』を直接送付するサービスを開始します！」（事業主向け、PDF）：<a href="https://www.mhlw.go.jp/content/11600000/001353550.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001353550.pdf</a></li>
            <li>厚生労働省「マイナポータルを利用した離職票の受け取り FAQ」（PDF）：<a href="https://www.mhlw.go.jp/content/11600000/001367146.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001367146.pdf</a></li>
            <li>厚生労働省「2027年1月4日から、マイナポータルでできる雇用保険の手続きが増えます！」（PDF）：<a href="https://www.mhlw.go.jp/content/001773999.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001773999.pdf</a></li>
            <li>ハローワークインターネットサービス「雇用保険の具体的な手続き」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html</a></li>
            <li>東京労働局 ハローワーク新宿「失業給付の受給に関するQ＆A」（Q01・Q04・Q13）：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/list/shinjuku/goriyoujikan_access/_121011_00002.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/list/shinjuku/goriyoujikan_access/_121011_00002.html</a></li>
            <li>愛知労働局 ハローワーク半田「失業給付の受給について」：<a href="https://jsite.mhlw.go.jp/aichi-hellowork/list/handa/kyufu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aichi-hellowork/list/handa/kyufu.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職後の手続き【健康保険・年金・失業給付】", href: "/knowledge/after-resignation-procedures/" },
              { name: "失業保険（雇用保険）の受給と転職", href: "/knowledge/unemployment-insurance/" },
              { name: "退職証明書とは", href: "/knowledge/taishoku-shomeisho/" },
              { name: "再就職手当の条件", href: "/knowledge/reemployment-allowance/" },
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
