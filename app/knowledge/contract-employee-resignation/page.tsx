import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "契約社員の退職届の書き方｜期間満了・期間途中・1年経過後の文例と根拠条文を比較【2026年】";
const DESCRIPTION =
  "契約社員（有期労働契約）の退職届・退職願を、期間満了・期間途中・契約初日から1年経過後の3つに分け、民法・労働基準法の条文に沿った文例と、申出時期・雇用保険の離職区分の比較表で整理しました。";
const URL = "/knowledge/contract-employee-resignation/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "状況別の比較表：根拠条文・書面・申出時期・雇用保険" },
  { id: "expire", label: "期間満了で辞める場合の書き方と文例" },
  { id: "midterm", label: "期間途中で辞める場合：退職願と退職届の使い分け" },
  { id: "one-year", label: "契約初日から1年経過後の退職（労働基準法第137条）" },
  { id: "non-renewal", label: "更新されない（雇止め）と言われた場合は退職届を出さない" },
  { id: "data", label: "契約社員の人数（労働力調査 2025年平均）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "契約社員が期間満了で辞める場合も、退職届は必要ですか？",
    a: "契約は期間の満了で終了するため、会社に伝えるべき内容は「契約の更新を希望しない」という意思です。書面の名称や様式は就業規則や会社の指示に従ってください。満了後も働き続けると、民法第629条により同一条件で更新されたと推定される点にご注意ください。",
  },
  {
    q: "契約期間の途中で辞めたいと伝えたら、損害賠償を請求すると言われました。",
    a: "民法第628条は、やむを得ない事由による解除の場合でも、その事由が一方の過失によって生じたときは損害賠償の責任を負うと定めています。一方、労働基準法第16条は、使用者が違約金や損害賠償額の予定を契約で定めることを禁止しています。個別の事情により判断が異なるため、まずは会社と合意退職の調整を行い、解決しない場合は都道府県労働局の総合労働相談コーナーへの相談をおすすめします。",
  },
  {
    q: "1年契約を更新しています。1年経過後はいつでも辞められますか？",
    a: "労働基準法第137条の対象は、1回の契約期間が1年を超える契約です。1年契約を更新している場合は対象外のため、期間途中の退職は会社との合意か、民法第628条のやむを得ない事由によります。",
  },
  {
    q: "会社から更新しないと言われました。退職届を出すべきですか？",
    a: "自分から退職届を出す必要はありません。更新を希望する場合は、契約期間の満了日までに更新を申し込み、その記録を残してください。雇用保険業務取扱要領は、特定理由離職者の要件を満了日までに更新を申し出た場合と説明しています。雇止めの理由の証明書も請求できます。",
  },
  {
    q: "無期転換した後は、どのように退職しますか？",
    a: "無期転換後は期間の定めのない雇用になるため、民法第627条第1項により、解約の申入れの日から2週間を経過すると雇用は終了します。正社員と同じ考え方で退職届を出せます。無期転換の仕組みは契約社員エンジニアの無期転換をご覧ください。",
  },
];

export default function ContractEmployeeResignationPage() {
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
          { name: "契約社員の退職届の書き方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">契約社員の退職届の書き方｜期間満了・期間途中・1年経過後の文例と根拠条文を比較</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】契約社員の退職届は、いつ辞めるかで書き方が変わります</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>契約社員の退職は、契約期間の満了で辞めるのか、期間の途中で辞めるのかによって、根拠となる法律と提出する書面が変わります。期間満了で辞める場合は「契約の更新を希望しない」旨を伝える書面、期間途中で辞める場合は会社の合意を求める「退職願」が基本です。契約期間が1年を超える契約で、契約の初日から1年を経過した後は、労働基準法第137条により「退職届」で退職を申し出ることができます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・期間満了：契約は期間の満了で終了します（厚生労働省モデル就業規則第52条②）。書面は「契約更新を希望しない旨」の通知が中心です</li>
              <li>・期間途中：民法第628条は「やむを得ない事由」がある場合に限り直ちに解除できると定めています。それ以外は会社との合意による退職（退職願）が基本です</li>
              <li>・1年経過後：契約期間1年超の契約（高度専門職・60歳以上を除く）は、初日から1年経過後いつでも退職を申し出ることができます（労働基準法第137条）</li>
              <li>・更新を希望していたのに更新されなかった場合は、退職届を出さず、満了日までに更新を申し出た記録を残すことが、雇用保険の離職区分（特定理由離職者）の判定に関わります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            正社員（期間の定めのない雇用）であれば、民法第627条により申出から2週間で雇用が終了します。契約社員（有期労働契約）にはこの規定がそのまま当てはまらず、契約期間中は原則として双方が契約に拘束されます。そのため、正社員向けの退職届の文例をそのまま使うと、法的な意味が合わない場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、e-Gov 法令API で2026年12月18日時点の現行条文を確認し、契約社員の退職を状況別に整理しました。退職願と退職届の一般的な違いは<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>、無期転換ルールは<Link href="/employment/contract-employee/" className="text-blue-600 hover:underline">契約社員エンジニアの無期転換</Link>、退職届の郵送は<Link href="/knowledge/resignation-letter-mail/" className="text-blue-600 hover:underline">退職届の郵送</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "条文：e-Gov 法令API v2（asof=2026-12-18）で民法・労働基準法・労働契約法・雇用保険法の現行条文を確認",
            "雇止めの基準：厚生労働省告示第114号（令和5年3月30日）・2024年4月の労働条件明示ルール改正リーフレット",
            "雇用保険：ハローワーク「特定受給資格者及び特定理由離職者の範囲の概要」・雇用保険業務取扱要領（令和8年4月版）",
            "人数：総務省統計局「労働力調査（詳細集計）」長期時系列表10（2025年平均）",
            "文例・比較表：当サイト作成",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">状況別の比較表：根拠条文・書面・申出時期・雇用保険</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            契約社員が退職する主な場面を、根拠となる条文ごとに当サイトで整理しました。提出する書面の名称は、条文の意味に合わせた当サイトの推奨です。会社に様式がある場合は、その様式に従ってください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th><th className="border border-slate-200 px-3 py-2 text-left">提出する書面（当サイト推奨）</th><th className="border border-slate-200 px-3 py-2 text-left">申出時期の目安</th><th className="border border-slate-200 px-3 py-2 text-left">雇用保険の離職区分の目安</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">期間満了で、自分から更新しない</td><td className="border border-slate-200 px-3 py-2">契約期間の満了（モデル就業規則第52条②）</td><td className="border border-slate-200 px-3 py-2">契約更新を希望しない旨の通知</td><td className="border border-slate-200 px-3 py-2">契約書・就業規則の定めに従う。定めがなければ更新の判断前に</td><td className="border border-slate-200 px-3 py-2">離職票の離職理由「3 労働契約期間満了等によるもの」の区分。判定はハローワーク</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">期間満了で、更新を希望したが合意に至らない</td><td className="border border-slate-200 px-3 py-2">労働契約法第19条（雇止め法理）</td><td className="border border-slate-200 px-3 py-2">退職届は出さない。更新の申込みを書面で残す</td><td className="border border-slate-200 px-3 py-2">契約期間の満了日まで</td><td className="border border-slate-200 px-3 py-2">更新の確約がない契約は特定理由離職者（雇用保険法第13条第3項）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3年以上反復更新された後の雇止め</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">特定受給資格者（ハローワーク範囲の概要 2.(8)）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">期間途中で、会社と合意して辞める</td><td className="border border-slate-200 px-3 py-2">合意解約（民法に定める解除事由によらない）</td><td className="border border-slate-200 px-3 py-2">退職願</td><td className="border border-slate-200 px-3 py-2">会社と調整。就業規則の申出期限を確認</td><td className="border border-slate-200 px-3 py-2">自己都合退職。給付制限は原則1か月（業務取扱要領52205-1）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">期間途中で、やむを得ない事由がある</td><td className="border border-slate-200 px-3 py-2">民法第628条</td><td className="border border-slate-200 px-3 py-2">退職届（事由を記載）</td><td className="border border-slate-200 px-3 py-2">直ちに解除できる</td><td className="border border-slate-200 px-3 py-2">事由により判定。体力の不足・家族の介護などは特定理由離職者となる場合がある</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">契約期間1年超の契約で、初日から1年経過後</td><td className="border border-slate-200 px-3 py-2">労働基準法第137条</td><td className="border border-slate-200 px-3 py-2">退職届</td><td className="border border-slate-200 px-3 py-2">1年経過日以後いつでも。条文に予告期間の定めはない</td><td className="border border-slate-200 px-3 py-2">自己都合退職として判定される場合がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">明示された労働条件が事実と違う</td><td className="border border-slate-200 px-3 py-2">労働基準法第15条第2項</td><td className="border border-slate-200 px-3 py-2">退職届（相違点を記載）</td><td className="border border-slate-200 px-3 py-2">即時に解除できる</td><td className="border border-slate-200 px-3 py-2">特定受給資格者の範囲に「労働条件が事実と著しく相違」がある</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（2026年12月18日）。条文はe-Gov 法令API v2（asof=2026-12-18）の現行条文、雇用保険の区分はハローワーク「特定受給資格者及び特定理由離職者の範囲の概要」と厚生労働省「雇用保険業務取扱要領」（令和8年4月版）で確認しました。離職区分は最終的にハローワークが判定するため、表は目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            表のうち、契約期間が5年を超える契約（または終期が不確定な契約）は、民法第626条により5年経過後、労働者は2週間前の予告で解除できます。労働基準法第14条により契約期間の上限は原則3年（高度の専門的知識等を持つ方・60歳以上の方は5年）のため、IT企業の契約社員で該当する場面は多くありません。
          </p>
        </section>

        <section id="expire" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">期間満了で辞める場合の書き方と文例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有期労働契約は、期間が満了すれば終了します。厚生労働省のモデル就業規則も、第52条（退職）で「期間を定めて雇用されている場合、その期間を満了したとき」を退職事由の1つとしています。期間満了で辞める場合に会社へ伝えるべき内容は、「次の契約を結ばない（更新を希望しない）」という意思です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社から次の契約の打診があった後に返事をするのではなく、更新の判断時期より前に伝えると、後任の手配や引継ぎの調整がしやすくなります。当サイトでは、次の文例を作成しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">文例1：期間満了で更新しない場合（契約更新を希望しない旨の通知）</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`株式会社〇〇
代表取締役 〇〇 〇〇 様

　　　　　　　契約更新についてのご連絡

　私は、2027年〇月〇日をもって期間が満了する
労働契約について、契約の更新を希望いたしません。
期間満了の日をもって退職いたしますので、
ご連絡申し上げます。

2027年〇月〇日
〇〇部〇〇課　氏名　〇〇 〇〇　（印）`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成の文例です。会社名・氏名・日付は伏せ字にしています。会社が「退職届」の様式を指定している場合は、その様式に「契約期間満了により」と記入する方法もあります。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">注意：満了後も働き続けると契約が更新されたと推定される</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            民法第629条第1項は、期間の満了後も労働者が引き続き働き、使用者がこれを知りながら異議を述べないときは、従前と同一の条件で更に雇用したものと推定すると定めています。この場合は期間の定めのない雇用と同じく、第627条による解約の申入れ（2週間）が必要になります。退職日は契約期間の満了日にそろえることをおすすめします。
          </p>
        </section>

        <section id="midterm" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">期間途中で辞める場合：退職願と退職届の使い分け</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            契約期間の途中で辞める場合、使える根拠は次の3つです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>会社との合意による退職（合意解約）：会社が承諾すれば、いつでも退職できます。書面は合意を求める「退職願」が適しています</li>
            <li>やむを得ない事由による解除（民法第628条）：やむを得ない事由があるときは、直ちに契約を解除できます。ただし、その事由が当事者の一方の過失によって生じたものであるときは、相手方に対して損害賠償の責任を負うと定められています</li>
            <li>契約初日から1年経過後の退職（労働基準法第137条）：契約期間が1年を超える契約に限ります。次の節でご説明します</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            「やむを得ない事由」の具体的な範囲は条文に列挙されていません。転職先が決まったという理由だけでは当てはまらない可能性があるため、期間途中の退職は、まず会社に退職願を出して合意を求めるのが穏当です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">文例2：期間途中で会社の合意を求める場合（退職願）</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`　　　　　　　　　退職願

　私は、一身上の都合により、
現在の労働契約の期間の途中ではございますが、
2027年〇月〇日をもって退職いたしたく、
ここにお願い申し上げます。

2027年〇月〇日
〇〇部〇〇課　氏名　〇〇 〇〇　（印）

株式会社〇〇
代表取締役 〇〇 〇〇 様`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成の文例です。退職願は合意退職の申込みであり、会社が承諾するまでは撤回できるとされています（撤回の扱いは<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>でご説明しています）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、労働基準法第16条は、使用者が労働契約の不履行について違約金を定めたり、損害賠償額を予定したりする契約を禁止しています。契約書に「期間途中で退職した場合は違約金〇円」といった定めがあっても、この条文に照らして確認する必要があります。
          </p>
        </section>

        <section id="one-year" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">契約初日から1年経過後の退職（労働基準法第137条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第137条は、契約期間が1年を超える有期労働契約を結んだ労働者は、民法第628条にかかわらず、契約期間の初日から1年を経過した日以後は、使用者に申し出ることによりいつでも退職できると定めています。条文の要件を当サイトで分解すると、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要件</th><th className="border border-slate-200 px-3 py-2 text-left">条文の内容</th><th className="border border-slate-200 px-3 py-2 text-left">確認方法</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">契約期間</td><td className="border border-slate-200 px-3 py-2">1年を超える期間の定め（一定の事業の完了に必要な期間を定めるものを除く）</td><td className="border border-slate-200 px-3 py-2">労働条件通知書・契約書の契約期間欄</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対象外の方</td><td className="border border-slate-200 px-3 py-2">第14条第1項各号の労働者（高度の専門的知識等を持ち、その業務に就く方／満60歳以上の方）</td><td className="border border-slate-200 px-3 py-2">契約書が第14条第1項による5年契約になっていないか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">時期</td><td className="border border-slate-200 px-3 py-2">契約期間の初日から1年を経過した日以後</td><td className="border border-slate-200 px-3 py-2">例：2025年4月1日が初日の契約は、目安として2026年4月1日以後</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">方法</td><td className="border border-slate-200 px-3 py-2">使用者に申し出る（会社の承諾は要件とされていない）</td><td className="border border-slate-200 px-3 py-2">書面で申し出て、控えを残す</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（労働基準法第137条・第14条の条文を要件ごとに分解）。日付の例は目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1年契約を更新している方は、1回の契約期間が1年以下のため、この条文の対象外です。この場合の期間途中の退職は、前節の合意退職か民法第628条によります。条文には予告期間の定めがありませんが、引継ぎの期間を考えると、就業規則の申出期限にそろえて申し出るのが現実的です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">文例3：初日から1年経過後に退職する場合（退職届）</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`　　　　　　　　　退職届

　私は、2025年〇月〇日を初日とする
期間〇年の労働契約により勤務しておりますが、
契約期間の初日から1年を経過いたしましたので、
労働基準法第137条に基づき、
2027年〇月〇日をもって退職いたします。

2027年〇月〇日
〇〇部〇〇課　氏名　〇〇 〇〇　（印）

株式会社〇〇
代表取締役 〇〇 〇〇 様`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成の文例です。根拠条文を書くかどうかは任意ですが、会社が期間途中の退職を認めない姿勢の場合には、条文を示すことで趣旨が伝わりやすくなります。</p>
        </section>

        <section id="non-renewal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">更新されない（雇止め）と言われた場合は退職届を出さない</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社から契約を更新しないと伝えられた場合、自分から退職届を出す必要はありません。自己都合の退職届を出すと、離職理由の判定で不利に扱われるおそれがあります。確認する点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>雇止めの予告</strong>：3回以上更新されているか、雇入れの日から1年を超えて継続勤務している場合、使用者は契約期間の満了日の30日前までに予告しなければなりません（有期労働契約の締結、更新及び雇止めに関する基準 第2条。あらかじめ更新しない旨が明示されている場合を除く）</li>
            <li><strong>雇止めの理由の証明書</strong>：労働者が請求したときは、使用者は遅滞なく交付しなければなりません（同基準 第3条）</li>
            <li><strong>更新上限の明示</strong>：2024年4月から、有期労働契約の締結時と更新時に、更新上限（通算契約期間または更新回数の上限）の有無と内容の明示が必要になりました。最初の契約より後に更新上限を新設・短縮する場合は、その理由をあらかじめ説明する必要があります（厚生労働省リーフレット）</li>
            <li><strong>雇止め法理</strong>：反復更新されて実質的に無期契約と同視できる場合や、更新を期待する合理的な理由がある場合、労働者が満了日までに更新を申し込み、会社の拒絶が客観的に合理的な理由を欠き社会通念上相当と認められないときは、同一の条件で更新されたものとみなされます（労働契約法第19条）</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">文例4：更新を希望する意思を書面で残す（契約更新の申込み）</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`　　　　　　　契約更新の申込みについて

　私は、2027年〇月〇日をもって期間が満了する
労働契約について、同一の条件での
契約の更新を希望し、申し込みます。

2027年〇月〇日
〇〇部〇〇課　氏名　〇〇 〇〇

株式会社〇〇
代表取締役 〇〇 〇〇 様`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成の文例です。雇用保険業務取扱要領（50305-2）は、特定理由離職者の要件の「労働者が希望していたにもかかわらず」を「労働者本人が契約期間満了日までに契約更新を申し出た場合」と説明しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇止めを受けて離職した場合、雇用保険では次のように区分されます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">雇止めの状況</th><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">主な扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">更新の明示はあるが確約はなく、本人は更新を希望していた</td><td className="border border-slate-200 px-3 py-2">特定理由離職者</td><td className="border border-slate-200 px-3 py-2">受給資格は離職前1年間に被保険者期間6か月以上で可。給付制限なし。離職日が2027年3月31日までなら所定給付日数は特定受給資格者と同じ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1回以上更新され、通算3年以上雇用された後の雇止め</td><td className="border border-slate-200 px-3 py-2">特定受給資格者</td><td className="border border-slate-200 px-3 py-2">本人の申出で更新しない場合を除く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">契約締結時に「更新する」と明示されていたのに更新されない</td><td className="border border-slate-200 px-3 py-2">特定受給資格者</td><td className="border border-slate-200 px-3 py-2">「更新する場合がある」という明示（確約なし）は含まない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">ハローワーク「特定受給資格者及び特定理由離職者の範囲の概要」、雇用保険法第13条、雇用保険業務取扱要領 50305・50305-2・50309（令和8年4月版 93〜97ページ・106ページ）をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            離職票の受け取りや受給手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の手続き</Link>、退職証明書の請求は<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書</Link>でご説明しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">契約社員の人数（労働力調査 2025年平均）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省統計局の労働力調査（詳細集計）によると、2025年平均の契約社員は273万人です。役員を除く雇用者5,828万人の約4.7％、非正規の職員・従業員2,128万人の約12.8％にあたります（割合は当サイト算出）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢階級</th><th className="border border-slate-200 px-3 py-2 text-right">2021年</th><th className="border border-slate-200 px-3 py-2 text-right">2022年</th><th className="border border-slate-200 px-3 py-2 text-right">2023年</th><th className="border border-slate-200 px-3 py-2 text-right">2024年</th><th className="border border-slate-200 px-3 py-2 text-right">2025年</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">15〜24歳</td><td className="border border-slate-200 px-3 py-2 text-right">15</td><td className="border border-slate-200 px-3 py-2 text-right">13</td><td className="border border-slate-200 px-3 py-2 text-right">13</td><td className="border border-slate-200 px-3 py-2 text-right">13</td><td className="border border-slate-200 px-3 py-2 text-right">15</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">25〜34歳</td><td className="border border-slate-200 px-3 py-2 text-right">46</td><td className="border border-slate-200 px-3 py-2 text-right">45</td><td className="border border-slate-200 px-3 py-2 text-right">45</td><td className="border border-slate-200 px-3 py-2 text-right">42</td><td className="border border-slate-200 px-3 py-2 text-right">43</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">35〜44歳</td><td className="border border-slate-200 px-3 py-2 text-right">42</td><td className="border border-slate-200 px-3 py-2 text-right">43</td><td className="border border-slate-200 px-3 py-2 text-right">40</td><td className="border border-slate-200 px-3 py-2 text-right">38</td><td className="border border-slate-200 px-3 py-2 text-right">35</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45〜54歳</td><td className="border border-slate-200 px-3 py-2 text-right">53</td><td className="border border-slate-200 px-3 py-2 text-right">54</td><td className="border border-slate-200 px-3 py-2 text-right">51</td><td className="border border-slate-200 px-3 py-2 text-right">49</td><td className="border border-slate-200 px-3 py-2 text-right">47</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">55〜64歳</td><td className="border border-slate-200 px-3 py-2 text-right">71</td><td className="border border-slate-200 px-3 py-2 text-right">75</td><td className="border border-slate-200 px-3 py-2 text-right">78</td><td className="border border-slate-200 px-3 py-2 text-right">77</td><td className="border border-slate-200 px-3 py-2 text-right">76</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">65歳以上</td><td className="border border-slate-200 px-3 py-2 text-right">49</td><td className="border border-slate-200 px-3 py-2 text-right">53</td><td className="border border-slate-200 px-3 py-2 text-right">55</td><td className="border border-slate-200 px-3 py-2 text-right">58</td><td className="border border-slate-200 px-3 py-2 text-right">58</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">277</td><td className="border border-slate-200 px-3 py-2 text-right">283</td><td className="border border-slate-200 px-3 py-2 text-right">283</td><td className="border border-slate-200 px-3 py-2 text-right">277</td><td className="border border-slate-200 px-3 py-2 text-right">273</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">総務省統計局「労働力調査（詳細集計）長期時系列表10（1）」男女計シートの「契約社員」列から当サイトが抜粋（単位：万人）。年齢階級別の値は四捨五入のため、合計と一致しない場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            35〜44歳の契約社員は2021年の42万人から2025年の35万人へ、4年間で7万人減っています。30代・40代で契約社員として働くITエンジニアの方は、期間満了のタイミングで正社員への転職を検討する場合、退職日を契約期間の満了日にそろえると、手続き上の調整が少なく済みます。転職活動の進め方は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">円満退職の進め方</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月18日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令検索「民法」（第97条・第626条〜第629条）：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>e-Gov 法令検索「労働基準法」（第14条・第15条・第16条・第22条・第137条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov 法令検索「労働契約法」（第17条〜第19条）：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov 法令検索「雇用保険法」（第13条・第33条）：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>厚生労働省「令和5年3月30日厚生労働省告示第114号（有期労働契約の締結、更新及び雇止めに関する基準の一部改正）」：<a href="https://www.mhlw.go.jp/content/11200000/001080103.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/001080103.pdf</a></li>
            <li>厚生労働省「令和6年4月から労働条件明示のルールが改正されます」：<a href="https://www.mhlw.go.jp/stf/newpage_32105.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_32105.html</a></li>
            <li>厚生労働省リーフレット「2024年4月から労働条件明示のルールが変わりました」：<a href="https://www.mhlw.go.jp/content/11200000/001298245.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/001298245.pdf</a></li>
            <li>厚生労働省「モデル就業規則（令和7年12月版）」第52条とその解説：<a href="https://www.mhlw.go.jp/content/001620507.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001620507.pdf</a></li>
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
            <li>ハローワークインターネットサービス「基本手当について」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html</a></li>
            <li>厚生労働省「雇用保険業務取扱要領 第4 所定給付日数について」（令和8年4月版）：<a href="https://www.mhlw.go.jp/content/001689748.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001689748.pdf</a></li>
            <li>厚生労働省「雇用保険業務取扱要領 第9〜第12」（令和8年4月版）：<a href="https://www.mhlw.go.jp/content/001730829.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001730829.pdf</a></li>
            <li>総務省統計局「労働力調査（詳細集計）長期時系列表10（1）年齢階級別就業者数及び雇用形態別雇用者数 年平均結果」（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000021915917&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000021915917&fileKind=0</a></li>
            <li>厚生労働省 スタートアップ労働条件 Q&A「退職願を出した労働者がこれを撤回したいと言ってきた場合、撤回を認めなければならないのですか。」：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q9.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q9.html</a></li>
            <li>厚生労働省「総合労働相談コーナーのご案内」：<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "契約社員エンジニアの無期転換と契約期間の上限", href: "/employment/contract-employee/" },
              { name: "依願退職とは：退職願と退職届の違い", href: "/knowledge/igan-taishoku/" },
              { name: "退職届の郵送：封筒と送り方", href: "/knowledge/resignation-letter-mail/" },
              { name: "円満退職の進め方", href: "/knowledge/resignation/" },
              { name: "失業保険の手続き", href: "/knowledge/unemployment-insurance/" },
              { name: "退職証明書の請求方法", href: "/knowledge/taishoku-shomeisho/" },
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
