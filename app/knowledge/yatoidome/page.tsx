import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "雇い止め（雇止め）とは｜予告・労働契約法19条・失業保険の区分を契約パターン別に整理【2026年】";
const DESCRIPTION =
  "雇い止め（雇止め）は、有期労働契約を会社が更新せず期間満了で終了させることです。30日前の予告が必要か、労働契約法19条の対象になりうるか、失業保険の離職区分を、契約期間と更新回数別に当サイトが早見表にしました。";
const URL = "/knowledge/yatoidome/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "雇止めの意味と、解雇・自分から更新しない場合との違い" },
  { id: "quick-table", label: "契約パターン別の早見表：予告・労働契約法19条・失業保険の区分（当サイト作成）" },
  { id: "article19", label: "雇止め法理（労働契約法第19条）の2つの類型と判断の要素" },
  { id: "employer", label: "会社に求められる手続き：予告・理由の証明・更新上限の明示" },
  { id: "data", label: "雇止めの相談件数：令和7年度の個別労働紛争（厚生労働省）" },
  { id: "check", label: "雇止めを告げられたときに確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "雇い止めと解雇はどう違いますか？",
    a: "雇止めは、有期労働契約を会社が更新せず、契約期間の満了で終わらせることです。解雇は契約期間の途中で会社が一方的に契約を終わらせることで、有期契約の期間途中の解雇は「やむを得ない事由」がなければできません（労働契約法第17条第1項）。雇止めは期間満了時の問題として、同法第19条で別に扱われます。",
  },
  {
    q: "30日前に予告されなかった雇止めは無効になりますか？",
    a: "30日前の予告は、労働基準法第14条第2項に基づく「有期労働契約の締結、更新、雇止め等に関する基準」で定められており、労働基準監督署は使用者に助言・指導を行うことができます。雇止めそのものが認められるかどうかは、労働契約法第19条の要件に当たるかで個々の事案ごとに判断されます。予告がなかった事情も含め、総合労働相談コーナーなどに相談することをおすすめします。",
  },
  {
    q: "「次回で更新は最後」と言われました。労働契約法19条は使えませんか？",
    a: "厚生労働省の通達は、労働者が雇用継続への合理的な期待を抱いた後に、会社が更新年数や更新回数の上限を一方的に宣言しても、そのことだけで第19条第2号の該当性が否定されることにはならないとしています。また、最初の契約の後に更新上限を新設・短縮する場合、会社はその理由をあらかじめ説明する必要があります（雇止め等に関する基準 第1条）。",
  },
  {
    q: "雇い止めで辞めた場合、失業保険の給付制限はありますか？",
    a: "本人が満了日までに更新を申し出たのに更新されなかった場合は、特定受給資格者または特定理由離職者に当たり、自己都合退職の給付制限は原則としてかかりません（雇用保険業務取扱要領）。本人の申出で更新しなかった場合は、一般の期間満了による離職として扱われます。最終的な判定は住所地のハローワークが行います。",
  },
  {
    q: "派遣先との契約が終わったら、派遣社員は雇い止めになりますか？",
    a: "派遣社員の雇用契約は派遣元との契約のため、派遣先との契約終了がそのまま雇止めになるわけではありません。派遣元との雇用契約の満了時に更新されない場合が雇止めに当たります。登録型派遣で、派遣就業を希望していたのに満了日までに次の派遣就業を指示されずに離職した場合は、特定理由離職者の要件に当たる場合として扱われます。",
  },
];

export default function YatoidomePage() {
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
          { name: "雇い止めとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">雇い止め（雇止め）とは｜予告・労働契約法19条・失業保険の区分を契約パターン別に整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】雇い止め（雇止め）とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>雇い止め（法令・行政資料では「雇止め」と表記します）とは、契約社員や派遣社員などの期間の定めのある労働契約（有期労働契約）について、会社が契約を更新せず、契約期間の満了をもって雇用を終了させることです。契約期間の途中で辞めさせる「解雇」とは別のもので、有期労働契約は期間の満了で終わるのが原則ですが、更新が繰り返されている場合や、更新を期待する合理的な理由がある場合は、労働契約法第19条により雇止めが認められないことがあります（個別の事案ごとの判断です）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・3回以上更新されている、雇入れから1年を超えて継続勤務している、または1年を超える契約期間の場合、会社は満了日の30日前までに雇止めを予告する必要があります（有期労働契約の締結、更新、雇止め等に関する基準 第2条）</li>
              <li>・労働契約法第19条（雇止め法理）は、①反復更新で無期契約と同視できる場合、②更新を期待する合理的な理由がある場合に、客観的に合理的な理由と社会通念上の相当性を欠く雇止めを認めず、同じ労働条件で更新されたものとみなします</li>
              <li>・本人が更新を希望したのに更新されなかった場合、失業保険（基本手当）では特定受給資格者または特定理由離職者として扱われ、自己都合退職の給付制限はかかりません（雇用保険業務取扱要領）</li>
              <li>・令和7年度に全国の総合労働相談コーナーに寄せられた民事上の個別労働紛争相談のうち、雇止めは15,775件でした（厚生労働省）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、2026年12月20日時点の労働契約法・労働基準法・労働基準法施行規則の条文をe-Gov 法令APIで確認し、厚生労働省の告示・通達、ハローワークの資料をもとに、雇止めの定義と判断の枠組みを整理しました。契約パターンごとに「予告が必要か」「第19条の対象になりうるか」「失業保険でどの区分になるか」を当サイトが1つの表にまとめています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            契約社員が自分から辞める場合の退職届の書き方と更新申込みの文例は<Link href="/knowledge/contract-employee-resignation/" className="text-blue-600 hover:underline">契約社員の退職届</Link>、契約期間の途中での解雇と解雇予告手当は<Link href="/knowledge/dismissal-notice/" className="text-blue-600 hover:underline">解雇予告とは</Link>、無期転換ルールの仕組みは<Link href="/employment/contract-employee/" className="text-blue-600 hover:underline">契約社員エンジニアの働き方</Link>でご説明しています。本記事は一般的な制度の説明であり、個別の事案の結論を示すものではありません。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "労働契約法・労働基準法・労働基準法施行規則・雇用保険法（e-Gov 法令API、2026年12月20日時点の条文）",
            "厚生労働省 有期労働契約の締結、更新、雇止め等に関する基準（告示・リーフレット）",
            "厚生労働省 労働契約法の施行について（基発0810第2号）",
            "ハローワーク 特定受給資格者及び特定理由離職者の範囲の概要、雇用保険業務取扱要領（R8.4）",
            "厚生労働省 令和7年度個別労働紛争解決制度の施行状況",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇止めの意味と、解雇・自分から更新しない場合との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有期労働契約の終わり方は、誰が、いつ終わらせるかによって、根拠となる条文が変わります。雇止めは「期間の満了時に、会社が更新しない」場合を指します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">終わり方</th><th className="border border-slate-200 px-3 py-2 text-left">時期</th><th className="border border-slate-200 px-3 py-2 text-left">誰の判断か</th><th className="border border-slate-200 px-3 py-2 text-left">主な根拠</th><th className="border border-slate-200 px-3 py-2 text-left">主なルール</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">雇止め</td><td className="border border-slate-200 px-3 py-2">契約期間の満了時</td><td className="border border-slate-200 px-3 py-2">会社（更新しない）</td><td className="border border-slate-200 px-3 py-2">労働契約法第19条、雇止め等に関する基準</td><td className="border border-slate-200 px-3 py-2">一定の場合は30日前の予告。第19条の要件に当たる場合は雇止めが認められず、更新したものとみなされる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">有期契約の期間途中の解雇</td><td className="border border-slate-200 px-3 py-2">契約期間の途中</td><td className="border border-slate-200 px-3 py-2">会社</td><td className="border border-slate-200 px-3 py-2">労働契約法第17条第1項、労働基準法第20条</td><td className="border border-slate-200 px-3 py-2">「やむを得ない事由」がなければ解雇できない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">無期契約の解雇</td><td className="border border-slate-200 px-3 py-2">いつでも</td><td className="border border-slate-200 px-3 py-2">会社</td><td className="border border-slate-200 px-3 py-2">労働契約法第16条</td><td className="border border-slate-200 px-3 py-2">客観的に合理的な理由を欠き、社会通念上相当と認められない解雇は無効</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自分から更新しない</td><td className="border border-slate-200 px-3 py-2">契約期間の満了時</td><td className="border border-slate-200 px-3 py-2">労働者</td><td className="border border-slate-200 px-3 py-2">契約期間の満了</td><td className="border border-slate-200 px-3 py-2">雇止めには当たらない。失業保険では一般の期間満了の扱い</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成。条文はe-Gov 法令API（2026年12月20日時点）で確認しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働契約法第17条第1項は「使用者は、期間の定めのある労働契約……について、やむを得ない事由がある場合でなければ、その契約期間が満了するまでの間において、労働者を解雇することができない」と定めています。期間途中の解雇は無期契約の解雇よりも厳しく制限されているのに対し、雇止めは期間満了の時点の問題として、第19条で別に扱われます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同条第2項は、使用者に対し、必要以上に短い期間を定めて有期労働契約を反復更新しないよう配慮することを求めています。3か月や6か月の契約が何度も更新されている場合は、次の早見表のとおり、予告や第19条の扱いに関係します。
          </p>
        </section>

        <section id="quick-table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">契約パターン別の早見表：予告・労働契約法19条・失業保険の区分（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本人が更新を希望していたにもかかわらず会社が更新しなかった場合を前提に、契約パターンごとの扱いの目安を当サイトで整理しました。第19条に当たるかどうかは個々の事案ごとに総合的に判断されるため、表の「なりうるか」は検討の対象になりうるという意味で、結論を示すものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">契約のパターン（例）</th><th className="border border-slate-200 px-3 py-2 text-left">30日前の雇止め予告</th><th className="border border-slate-200 px-3 py-2 text-left">労働契約法第19条</th><th className="border border-slate-200 px-3 py-2 text-left">失業保険の離職区分の目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1年以下の契約で、初回の満了（更新0回・継続1年以下）</td><td className="border border-slate-200 px-3 py-2">基準上の予告義務の対象外</td><td className="border border-slate-200 px-3 py-2">1号（反復更新）は当たりにくい。更新を期待させる言動などがあれば2号が問題になりうる</td><td className="border border-slate-200 px-3 py-2">契約時に「更新する」と明示：特定受給資格者／「更新する場合がある」：特定理由離職者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6か月契約を1回更新し、通算1年で満了</td><td className="border border-slate-200 px-3 py-2">対象外（更新2回以下・継続1年以下）</td><td className="border border-slate-200 px-3 py-2">2号が問題になりうる</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3か月契約を3回更新し、通算1年で満了</td><td className="border border-slate-200 px-3 py-2">対象（3回以上の更新）</td><td className="border border-slate-200 px-3 py-2">更新回数・通算期間などを総合考慮。1号・2号が問題になりうる</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6か月契約を2回更新し、通算1年6か月で満了</td><td className="border border-slate-200 px-3 py-2">対象（雇入れから1年超の継続勤務）</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1年を超える契約期間（例：2年契約）の初回の満了</td><td className="border border-slate-200 px-3 py-2">対象（1年を超える契約期間）</td><td className="border border-slate-200 px-3 py-2">2号が問題になりうる</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1回以上更新し、雇入れから継続3年以上で満了</td><td className="border border-slate-200 px-3 py-2">対象</td><td className="border border-slate-200 px-3 py-2">1号・2号が問題になりうる</td><td className="border border-slate-200 px-3 py-2">特定受給資格者（更新により3年以上雇用された後の雇止め）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">通算契約期間が5年を超え、無期転換の申込みができる</td><td className="border border-slate-200 px-3 py-2">対象</td><td className="border border-slate-200 px-3 py-2">満了日までに無期転換を申し込めば、会社が承諾したものとみなされる（第18条）</td><td className="border border-slate-200 px-3 py-2">申し込まずに雇止めされた場合は、上の行と同じ目安</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">契約当初から更新上限・不更新が明示され、その上限で満了</td><td className="border border-slate-200 px-3 py-2">基準上は除外（あらかじめ更新しない旨を明示）</td><td className="border border-slate-200 px-3 py-2">当初の明示も含めて総合考慮。途中で上限を一方的に示しても、それだけで2号は否定されない（通達）</td><td className="border border-slate-200 px-3 py-2">原則は期間満了。上限が後から設定・引下げされた場合は、2027年3月31日までの離職について特定受給資格者・特定理由離職者とする暫定措置あり</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成。予告は「有期労働契約の締結、更新、雇止め等に関する基準」第2条と厚生労働省リーフレット、第19条は条文と「労働契約法の施行について」第5の5、離職区分はハローワーク「特定受給資格者及び特定理由離職者の範囲の概要」と雇用保険業務取扱要領（R8.4）50305・50305-2・50310によります。本人の申出で更新しなかった場合は、いずれのパターンも雇止めには当たりません。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">表の読み方</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>予告の要件は「3回以上更新」「雇入れから1年を超えて継続勤務」「1年を超える契約期間」のいずれか1つに当たれば対象です。いずれにも当たらない初回や1回目の更新時の満了は、基準上の予告義務の対象外です</li>
            <li>失業保険の「特定受給資格者」と「特定理由離職者」は、どちらも離職前1年間に被保険者期間が通算6か月以上あれば受給資格を得られます（一般の離職は離職前2年間に12か月以上）</li>
            <li>特定理由離職者のうち雇止めによる方は、離職日が2027年（令和9年）3月31日までであれば、所定給付日数が特定受給資格者と同じになります（ハローワーク「基本手当について」）</li>
            <li>特定理由離職者の要件の「本人が更新を希望していた」とは、契約期間の満了日までに更新を申し出た場合を指します（雇用保険業務取扱要領 50305-2）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本手当の手続きの流れは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の手続き</Link>、離職票が届かない場合の確認先は<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かない場合</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="article19" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇止め法理（労働契約法第19条）の2つの類型と判断の要素</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働契約法第19条は、最高裁判所の判決で確立していた雇止めに関する判例法理（いわゆる雇止め法理）を、内容や適用範囲を変更することなく条文にしたものです（厚生労働省「労働契約法の施行について」）。対象は次の2つの類型です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">類型</th><th className="border border-slate-200 px-3 py-2 text-left">条文の要件</th><th className="border border-slate-200 px-3 py-2 text-left">元になった最高裁判決（通達による）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">第1号</td><td className="border border-slate-200 px-3 py-2">過去に反復して更新されており、雇止めが無期契約の解雇と社会通念上同視できる</td><td className="border border-slate-200 px-3 py-2">東芝柳町工場事件（昭和49年7月22日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第2号</td><td className="border border-slate-200 px-3 py-2">契約期間の満了時に、更新されると期待することに合理的な理由がある</td><td className="border border-slate-200 px-3 py-2">日立メディコ事件（昭和61年12月4日）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">厚生労働省「労働契約法の施行について」第5の5(2)イ（34〜35ページ）をもとに当サイト作成。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれかに当たり、かつ会社が更新を拒むことが「客観的に合理的な理由を欠き、社会通念上相当であると認められないとき」は、会社は従前と同じ労働条件（契約期間を含みます）で更新の申込みを承諾したものとみなされます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">判断で考慮される要素</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            通達は、第1号・第2号に当たるかどうかについて、これまでの裁判例と同様に、次の事情を総合考慮して個々の事案ごとに判断されると説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>雇用の臨時性・常用性（担当業務が臨時的なものか、恒常的なものか）</li>
            <li>更新の回数</li>
            <li>雇用の通算期間</li>
            <li>契約期間管理の状況（更新のたびに契約書を取り交わしているか等）</li>
            <li>雇用継続の期待をもたせる使用者の言動の有無</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、第2号の「満了時に」は、最初の契約の締結時から満了時までのあらゆる事情を総合的に勘案するという意味で、いったん労働者が合理的な期待を抱いた後に、会社が更新年数や更新回数の上限を一方的に宣言しても、そのことだけで第2号の該当性が否定されることにはならないとされています（同通達）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">「更新の申込み」は書式を問いません</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            第19条が適用されるには、労働者が満了日までに更新を申し込むか、満了後遅滞なく契約の締結を申し込むことが必要です。通達は、この申込みは要式行為ではなく、会社の雇止めの意思表示に対して何らかの反対の意思表示が伝わればよいとしています。「遅滞なく」は、正当な理由や合理的な理由による遅れは許容されるという意味とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            失業保険の区分（特定理由離職者）でも満了日までの更新の申出が要件になるため、更新を希望する場合は、満了日までにメールや書面など記録が残る方法で伝えておくことをおすすめします。書面の文例は<Link href="/knowledge/contract-employee-resignation/" className="text-blue-600 hover:underline">契約社員の退職届</Link>に掲載しています。
          </p>
        </section>

        <section id="employer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社に求められる手続き：予告・理由の証明・更新上限の明示</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇止めの手続きは、労働基準法第14条第2項に基づく厚生労働大臣の告示「有期労働契約の締結、更新、雇止め等に関する基準」と、労働基準法施行規則第5条で定められています。労働基準監督署は、この基準に関して使用者に助言・指導を行うことができます（労働基準法第14条第3項）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">更新上限の明示</td><td className="border border-slate-200 px-3 py-2">契約の締結時と更新時に、更新上限（通算契約期間または更新回数の上限）の有無と内容を明示（2024年4月から）</td><td className="border border-slate-200 px-3 py-2">労働基準法施行規則第5条第1項第1号の2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">更新上限の新設・短縮の説明</td><td className="border border-slate-200 px-3 py-2">最初の契約の後に更新上限を新たに設ける、または短縮する場合は、その理由をあらかじめ説明</td><td className="border border-slate-200 px-3 py-2">基準 第1条（2024年4月改正）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇止めの予告</td><td className="border border-slate-200 px-3 py-2">対象の契約を更新しない場合、満了日の30日前までに予告</td><td className="border border-slate-200 px-3 py-2">基準 第2条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇止めの理由の証明書</td><td className="border border-slate-200 px-3 py-2">労働者の請求があれば遅滞なく交付。雇止めの後に請求した場合も同様</td><td className="border border-slate-200 px-3 py-2">基準 第3条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">契約期間の配慮</td><td className="border border-slate-200 px-3 py-2">1回以上更新し、1年を超えて継続雇用している労働者の契約を更新する場合は、実態と希望に応じて契約期間をできる限り長くするよう努める</td><td className="border border-slate-200 px-3 py-2">基準 第4条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">無期転換申込機会の明示</td><td className="border border-slate-200 px-3 py-2">無期転換の申込権が発生する契約の更新時ごとに、申込みができる旨と無期転換後の労働条件を明示</td><td className="border border-slate-200 px-3 py-2">労働基準法施行規則第5条第5項・第6項</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成。条文はe-Gov 法令API（2026年12月20日時点）、基準は厚生労働省告示第114号（令和5年3月30日）と厚生労働省リーフレットで確認しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇止めの理由の証明書について、厚生労働省のリーフレットは、明示すべき理由は「契約期間の満了とは別の理由」とすることが必要としています。例として「前回の契約更新時に、本契約を更新しないことが合意されていたため」「担当していた業務が終了・中止したため」「事業縮小のため」「業務を遂行する能力が十分ではないと認められるため」などが挙げられています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            理由の証明書は、第19条の判断や失業保険の離職理由の確認で、会社がどのような理由で更新しなかったかを示す資料になります。退職時に使用期間や退職の事由を証明してもらう退職証明書（労働基準法第22条）の請求方法は<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書</Link>でご説明しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇止めの相談件数：令和7年度の個別労働紛争（厚生労働省）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省が2026年（令和8年）7月7日に公表した「令和7年度個別労働紛争解決制度の施行状況」から、雇止めに関する件数を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">制度の段階</th><th className="border border-slate-200 px-3 py-2 text-right">雇止めの件数</th><th className="border border-slate-200 px-3 py-2 text-right">全体（延べ件数）</th><th className="border border-slate-200 px-3 py-2 text-right">雇止めの割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">総合労働相談コーナーでの民事上の個別労働紛争相談</td><td className="border border-slate-200 px-3 py-2 text-right">15,775件</td><td className="border border-slate-200 px-3 py-2 text-right">327,359件</td><td className="border border-slate-200 px-3 py-2 text-right">4.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">都道府県労働局長による助言・指導の申出</td><td className="border border-slate-200 px-3 py-2 text-right">590件</td><td className="border border-slate-200 px-3 py-2 text-right">11,382件</td><td className="border border-slate-200 px-3 py-2 text-right">5.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">紛争調整委員会によるあっせんの申請</td><td className="border border-slate-200 px-3 py-2 text-right">475件</td><td className="border border-slate-200 px-3 py-2 text-right">4,888件</td><td className="border border-slate-200 px-3 py-2 text-right">9.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">厚生労働省「令和7年度個別労働紛争解決制度の施行状況」別添3（14〜15ページ）から当サイトが抜粋。1件の相談が複数の内容にまたがる場合は複数に計上されるため、全体は延べ件数です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇止めが全体に占める割合は、相談の段階では4.8％ですが、あっせんの申請では9.7％と約2倍になっています（当サイト比較）。あっせんの申請件数（実件数4,486件）の内訳では、雇止めは解雇（892件）、いじめ・嫌がらせ（868件）に次ぐ3番目に多い内容です（同資料3ページ）。雇止めは、相談だけで終わらず、第三者を交えた話し合いに進む割合が比較的高い紛争であることがうかがえます（目安）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            あっせんは、都道府県労働局の紛争調整委員会が労使の間に入って話し合いによる解決を図る制度です。相談先と関係する法律の全体像は<Link href="/knowledge/labor-law/" className="text-blue-600 hover:underline">労働法とは</Link>にまとめています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇止めを告げられたときに確認したいこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇止めを告げられた場合、または更新されるか不安な場合は、次の順で確認すると、権利関係と失業保険の扱いを整理しやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>契約書（労働条件通知書）の「更新の有無」「更新の基準」「更新上限」の記載と、これまでの更新回数・通算期間を確認する</li>
            <li>更新を希望する場合は、満了日までに記録が残る方法で更新を申し込む（自分から退職届は出さない）</li>
            <li>雇止めの理由の証明書を請求する（基準 第3条）</li>
            <li>通算契約期間が5年を超えている場合は、満了日までに無期転換を申し込めるか確認する（労働契約法第18条）</li>
            <li>離職票を受け取ったら、離職理由が「契約期間満了」で更新希望の有無が正しく記載されているか確認する</li>
            <li>判断に迷う場合は、都道府県労働局や労働基準監督署にある総合労働相談コーナーに相談する</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">派遣・SESで働くITエンジニアの場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣社員の雇用契約の相手は派遣元（派遣会社）のため、雇止めの判断も派遣元との有期労働契約について行われます。雇用保険業務取扱要領は、いわゆる登録型派遣労働者が、派遣元での派遣就業を希望していたにもかかわらず、雇用契約期間の満了日までに派遣就業を指示されなかったことにより離職した場合を、特定理由離職者の要件に当たる場合として説明しています（50305-2、97ページ）。派遣の働き方の全体像は<Link href="/employment/dispatch/" className="text-blue-600 hover:underline">派遣エンジニア</Link>、SES企業で有期雇用の場合は<Link href="/employment/ses/" className="text-blue-600 hover:underline">SES</Link>をご覧ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">転職活動との関係</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇止めが予告された時点で正社員への転職を検討する場合、満了日までの期間は在職中として転職活動ができます。一方、転職先が決まったことを理由に自分から更新しないと伝えると、雇止めではなく本人の申出による期間満了になり、失業保険の区分が変わる点にご注意ください。失業保険と転職活動の関係は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の手続き</Link>で、短期間での離職が選考でどう見られるかは<Link href="/knowledge/short-tenure-job-change/" className="text-blue-600 hover:underline">短期離職からの転職</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月20日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令検索「労働契約法」（第16条〜第19条）：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov 法令検索「労働基準法」（第14条・第15条・第22条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov 法令検索「労働基準法施行規則」（第5条）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov 法令検索「雇用保険法」（第13条・第33条）：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>厚生労働省リーフレット「有期労働契約の締結、更新、雇止め等に関する基準について」（令和6年4月1日一部改正）：<a href="https://www.mhlw.go.jp/content/001249464.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001249464.pdf</a></li>
            <li>厚生労働省「令和5年3月30日厚生労働省告示第114号（有期労働契約の締結、更新及び雇止めに関する基準の一部改正）」：<a href="https://www.mhlw.go.jp/content/11200000/001080103.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/001080103.pdf</a></li>
            <li>厚生労働省「労働契約法の施行について」平成24年8月10日基発0810第2号（令和5年10月12日一部改正）第5の5（34〜35ページ）：<a href="https://www.mhlw.go.jp/content/001185951.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001185951.pdf</a></li>
            <li>厚生労働省「2024年4月から労働条件明示のルールが変わります」：<a href="https://www.mhlw.go.jp/stf/newpage_32105.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_32105.html</a></li>
            <li>厚生労働省リーフレット「2024年4月から労働条件明示のルールが変わりました」：<a href="https://www.mhlw.go.jp/content/11200000/001298245.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11200000/001298245.pdf</a></li>
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
            <li>ハローワークインターネットサービス「基本手当について」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html</a></li>
            <li>厚生労働省「雇用保険業務取扱要領 第4 所定給付日数について」（R8.4、93ページ・97ページ・106〜107ページ）：<a href="https://www.mhlw.go.jp/content/001689748.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001689748.pdf</a></li>
            <li>厚生労働省「令和7年度個別労働紛争解決制度の施行状況」令和8年7月7日公表（3ページ・14〜15ページ）：<a href="https://www.mhlw.go.jp/content/11909000/001719720.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11909000/001719720.pdf</a></li>
            <li>厚生労働省 報道発表「令和7年度個別労働紛争解決制度の施行状況」を公表します：<a href="https://www.mhlw.go.jp/stf/houdou/newpage_00235.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/houdou/newpage_00235.html</a></li>
            <li>厚生労働省「総合労働相談コーナーのご案内」：<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "契約社員の退職届", href: "/knowledge/contract-employee-resignation/" },
              { name: "解雇予告とは", href: "/knowledge/dismissal-notice/" },
              { name: "契約社員エンジニアの働き方と無期転換", href: "/employment/contract-employee/" },
              { name: "失業保険の手続き", href: "/knowledge/unemployment-insurance/" },
              { name: "依願退職とは", href: "/knowledge/igan-taishoku/" },
              { name: "労働法とは", href: "/knowledge/labor-law/" },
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
