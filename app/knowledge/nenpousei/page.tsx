import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年俸制とは｜残業代が出る条件、賞与部分の割増賃金の扱い、裁量労働制・管理監督者との違いを公的資料で確認【2026年】";
const DESCRIPTION =
  "年俸制は、賃金の額を1年単位で決める制度です。労働基準法24条の毎月払い、37条の割増賃金、年俸を分割した賞与を割増の基礎に含める通達（平12.3.8基収78号）、裁量労働制・管理監督者との違い、導入企業の割合を公的資料で整理しています。";
const URL = "/knowledge/nenpousei/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "年俸制の定義と支払いのルール（労働基準法24条）" },
  { id: "split", label: "年俸の分け方（12分割・賞与つき分割）" },
  { id: "overtime", label: "年俸制でも残業代が出る条件（労働基準法37条）" },
  { id: "bonus", label: "賞与部分は割増賃金の基礎に含まれるか" },
  { id: "calc", label: "計算例：賞与部分を含めた場合と除いた場合の差" },
  { id: "compare", label: "年俸制・裁量労働制・管理監督者の違い" },
  { id: "reduce", label: "年度途中の減額について公的資料で確認できること" },
  { id: "stats", label: "年俸制を導入している企業の割合" },
  { id: "check", label: "エンジニアが求人票・労働条件通知書で確認する点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年俸制とは何ですか？",
    a: "賃金の額を1年単位で決める賃金制度です。沖縄労働局の労働相談事例では「業績評価や本人の役割に応じて1年単位で賃金の額を決定する賃金制度」と説明されています。年俸制であっても労働基準法は適用されるため、年俸額を一度に支払うことはできず、毎月1回以上、一定の期日を定めて支払う必要があります（労働基準法第24条第2項）。",
  },
  {
    q: "年俸制だと残業代は出ないのですか？",
    a: "出ます。厚生労働省の「確かめよう労働条件」では、年俸制を導入した場合でも、実際の労働時間が1週または1日の法定労働時間を超えれば、原則として割増賃金を支払わなければならないとされています。例外は、労働基準法第41条で労働時間等の規定が適用されない管理監督者などと、みなし労働時間制の適用を受け、年俸がみなし労働時間に応じて設定されている場合です（沖縄労働局の労働相談事例）。",
  },
  {
    q: "年俸の一部を賞与として支払う場合、その賞与は残業代の計算に含まれますか？",
    a: "あらかじめ年俸額が確定しており、その一部を賞与の時期に支払う場合、その賞与部分は割増賃金の算定基礎から除外できないとする通達（平成12年3月8日 基収第78号）があると、厚生労働省の「確かめよう労働条件」に記載されています。そのため、賞与部分を含めて確定した年俸額をもとに割増賃金を計算する必要があります。業績によって額が変わる通常の賞与とは扱いが異なります。",
  },
  {
    q: "年俸に残業代が含まれていると言われました。追加の支払いはありませんか？",
    a: "厚生労働省の「確かめよう労働条件」が引用する通達（平成12年3月8日 基収第78号）では、割増賃金相当部分と通常の賃金部分とを区分でき、割増賃金相当部分が法定の額以上であれば労働基準法第37条に違反しないと解されるとしています。一方で、年間の割増賃金相当額に対応する時間数を超えて時間外労働をさせて、その分を支払わない場合や、各月の割増賃金相当額が各月の実際の時間外労働にもとづく額に満たない場合は、同条違反になるとされています。",
  },
  {
    q: "年俸制で年度の途中に減額されることはありますか？",
    a: "本記事では可否を断定しません。労働契約法第8条は労働者と使用者の合意により労働条件を変更できると定め、第9条は使用者が労働者と合意することなく就業規則の変更によって労働者の不利益に労働条件を変更することはできない（第10条の場合を除く）と定めています。個別の事情によって判断が異なるため、提示された場合は労働条件通知書や就業規則を確認し、総合労働相談コーナーなどにご相談ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 計算例：年俸600万円。分割方法ごとの1回あたりの支払額（当サイト算出、円未満四捨五入）
const splitRows: { label: string; monthly: string; bonus: string; note: string }[] = [
  { label: "12分割", monthly: "500,000円", bonus: "なし", note: "年俸額の12分の1を毎月支払う" },
  { label: "16分割（月額1/16×12回＋賞与2/16×2回）", monthly: "375,000円", bonus: "750,000円×2回", note: "賞与の時期にまとめて支払う部分がある" },
  { label: "17分割（月額1/17×12回＋賞与5/17を2回に分割）", monthly: "352,941円", bonus: "882,353円×2回", note: "厚生労働省「確かめよう労働条件」に例示された分け方" },
];

const compareRows: { label: string; v: string[] }[] = [
  {
    label: "何を決める制度か",
    v: ["賃金の額の決め方（1年単位）", "労働時間の数え方（みなし労働時間）", "労働時間・休憩・休日の規定の適用除外となる人の範囲"],
  },
  {
    label: "根拠となる規定",
    v: ["法律上の制度名ではない。支払いは労働基準法第24条、割増賃金は第37条による", "労働基準法第38条の3（専門業務型）・第38条の4（企画業務型）", "労働基準法第41条第2号"],
  },
  {
    label: "時間外・休日の割増賃金",
    v: ["法定労働時間を超えた時間・法定休日の労働に必要", "みなし労働時間のうち1日8時間を超える部分に必要。休日労働は実際の時間に応じて必要", "労働時間・休日の規定が適用されないため不要"],
  },
  {
    label: "深夜（22時〜5時）の割増賃金",
    v: ["必要", "実際に働いた時間に応じて必要", "必要（厚生労働省パンフレット）"],
  },
  {
    label: "該当するかの判断",
    v: ["労働契約・就業規則の賃金の定め方による", "法令で定めた対象業務に就き、労使協定・決議などの手続を経た場合に限る", "肩書ではなく、職務内容・責任と権限・勤務態様・待遇の実態で判断"],
  },
];

export default function NenpouseiPage() {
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
          { name: "年俸制とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          年俸制とは｜残業代が出る条件、賞与部分の割増賃金の扱い、裁量労働制・管理監督者との違い
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年俸制とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>年俸制は、賃金の額を1年単位で決める賃金制度です。年俸制であっても労働基準法は適用されるため、年俸額は毎月1回以上・一定の期日に分けて支払われ（第24条第2項）、法定労働時間を超えて働いた場合は原則として割増賃金（残業代）が支払われます（第37条）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・「年俸制だから残業代は出ない」わけではありません。割増賃金が不要になるのは、管理監督者（第41条第2号）などに当たる場合や、みなし労働時間制で年俸がみなし労働時間に応じて設定されている場合です（沖縄労働局の労働相談事例）</li>
              <li>・あらかじめ確定した年俸の一部を賞与として支払う場合、その賞与部分は割増賃金の算定基礎から除外できないとする通達（平成12年3月8日 基収第78号）があります（厚生労働省「確かめよう労働条件」）</li>
              <li>・年俸制は賃金の決め方、裁量労働制は労働時間の数え方であり、別の制度です</li>
              <li>・厚生労働省の平成26年就労条件総合調査では、年俸制を採用している企業は9.5％、情報通信業では26.0％でした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          30〜40代のエンジニアの転職では、求人票に「年俸制」「年俸○○万円（残業代含む）」と書かれていることがあります。年俸制は年収が分かりやすい反面、分割の方法や残業代の扱いによって、同じ年俸額でも受け取る金額が変わることがあります。本記事では、労働基準法・同法施行規則・労働契約法の条文（e-Gov法令APIで確認）、厚生労働省と労働局のQ&A、厚生労働省「就労条件総合調査」をもとに、年俸制の仕組みを整理しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          当サイトでは独自の整理として、分割方法ごとの支払額と、賞与部分を割増賃金の基礎に含めた場合と除いた場合の差を計算例で示し、年俸制・裁量労働制・管理監督者の比較表を掲載しています。個別の契約が適法かどうかは労働契約の内容や実態によって異なるため、最寄りの労働基準監督署や総合労働相談コーナーでご確認ください。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "労働基準法・労働基準法施行規則・労働契約法（e-Gov法令検索）",
            "厚生労働省 確かめよう労働条件 Q&A（年俸制）",
            "厚生労働省 スタートアップ労働条件 Q&A（年俸制）",
            "沖縄労働局 労働相談事例 賃金・賞与・退職金Q4",
            "厚生労働省 労働基準法における管理監督者の範囲の適正化のために",
            "厚生労働省 就労条件総合調査（平成18年・平成26年・令和4年）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">年俸制の定義と支払いのルール（労働基準法24条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年俸制は法律で定義された制度名ではありません。沖縄労働局の労働相談事例では「業績評価や本人の役割に応じて1年単位で賃金の額を決定する賃金制度」と説明され、労働基準法が適用されることから、実際の賃金は毎月1回以上、所定期日に支払わなければならないとされています。根拠となる条文は次のとおりです（e-Gov法令APIで2026年12月7日に確認した現行の条文から抜粋）。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">労働基準法 第24条第2項</p>
            <p className="mb-3">「賃金は、毎月一回以上、一定の期日を定めて支払わなければならない。ただし、臨時に支払われる賃金、賞与その他これに準ずるもので厚生労働省令で定める賃金（第八十九条において「臨時の賃金等」という。）については、この限りでない。」</p>
            <p className="font-bold mb-1">労働基準法施行規則 第8条（ただし書の「賞与に準ずるもの」）</p>
            <p>「一　一箇月を超える期間の出勤成績によつて支給される精勤手当」「二　一箇月を超える一定期間の継続勤務に対して支給される勤続手当」「三　一箇月を超える期間にわたる事由によつて算定される奨励加給又は能率手当」</p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            したがって、年俸を年1回や半年に1回まとめて支払うことはできず、年俸額を分割して毎月支払う形になります。月例給とは別に賞与の時期に一部を支払う分け方もありますが、その賞与部分の扱いは割増賃金の計算で問題になります（後述）。
          </p>
        </section>

        <section id="split" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年俸の分け方（12分割・賞与つき分割）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「確かめよう労働条件」では、年俸制の代表的な支払方法として、①年俸額の12分の1を月例給与として支給するもの、②年俸額の一部を賞与支給時に支給するもの（例として、年俸の17分の1を月例給与とし、17分の5を二分して6月と12月に賞与として支給する方法）が挙げられています。年俸600万円の場合の1回あたりの支払額を当サイトで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>分割方法（計算例：年俸600万円）</th>
                  <th className={thr}>毎月の支払額</th>
                  <th className={thr}>賞与時の支払額</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {splitRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={tdr}>{r.monthly}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日）。額面の計算例で、税・社会保険料の控除は考慮していません。円未満は四捨五入しています。特定の企業の制度を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ年俸額でも、賞与つきの分割では毎月の支払額が小さくなります。転職時に現年収と比較する場合や、毎月の手取りを見積もる場合は、年俸額だけでなく分割方法も確認することが大切です。
          </p>
        </section>

        <section id="overtime" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年俸制でも残業代が出る条件（労働基準法37条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「確かめよう労働条件」と「スタートアップ労働条件」のQ&Aでは、年俸制を導入した場合でも、実際の労働時間が1週または1日の法定労働時間を超えれば、原則として割増賃金を支払わなければならないとされています。また、労働基準法第37条は強行規定であり、労使で割増賃金を支払わない申し合わせをしても無効になるとされています（同Q&Aが引用する昭和24年1月10日 基収第68号）。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">労働基準法 第37条第1項（抜粋）</p>
            <p className="mb-3">「使用者が、第三十三条又は前条第一項の規定により労働時間を延長し、又は休日に労働させた場合においては、その時間又はその日の労働については、通常の労働時間又は労働日の賃金の計算額の二割五分以上五割以下の範囲内でそれぞれ政令で定める率以上の率で計算した割増賃金を支払わなければならない。ただし、当該延長して労働させた時間が一箇月について六十時間を超えた場合においては、その超えた時間の労働については、通常の労働時間の賃金の計算額の五割以上の率で計算した割増賃金を支払わなければならない。」</p>
            <p className="font-bold mb-1">労働基準法 第37条第4項（抜粋）</p>
            <p>「使用者が、午後十時から午前五時まで（略）の間において労働させた場合においては、その時間の労働については、通常の労働時間の賃金の計算額の二割五分以上の率で計算した割増賃金を支払わなければならない。」</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            沖縄労働局の労働相談事例では、年俸制でも割増賃金を支払う必要がない場合として、次の2つが挙げられています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>労働時間の規制が除外されている管理監督者または機密事務取扱者の場合（労働基準法第41条第2号）</li>
            <li>みなし労働時間制の適用を受ける労働者の年俸が、みなし労働時間に応じて設定されている場合（労働基準法第38条の2〜第38条の4）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            ただし、1の管理監督者であっても深夜労働の割増賃金は支払う必要があるとされています（厚生労働省「スタートアップ労働条件」Q&A、同「管理監督者の範囲の適正化のために」）。2の裁量労働制でも、みなし労働時間が1日8時間を超える部分や、深夜・休日に実際に働いた時間には割増賃金が必要です。詳しくは<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link>でご説明しています。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与部分は割増賃金の基礎に含まれるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            割増賃金の基礎となる賃金から除外できるものは、労働基準法第37条第5項と同法施行規則第21条で定められています。施行規則第21条の条文は次のとおりです。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">労働基準法施行規則 第21条</p>
            <p>「法第三十七条第五項の規定によつて、家族手当及び通勤手当のほか、次に掲げる賃金は、同条第一項及び第四項の割増賃金の基礎となる賃金には算入しない。一　別居手当　二　子女教育手当　三　住宅手当　四　臨時に支払われた賃金　五　一箇月を超える期間ごとに支払われる賃金」</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            通常の賞与は、額が確定しておらず1か月を超える期間ごとに支払われるため、割増賃金の算定基礎に含まれません（沖縄労働局の労働相談事例）。一方、年俸制で毎月払い部分と賞与部分を合計してあらかじめ年俸額が確定している場合について、厚生労働省の「確かめよう労働条件」は次の通達を引用しています。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">平成12年3月8日 基収第78号（厚生労働省「確かめよう労働条件」の引用による）</p>
            <p className="mb-3">「賞与として支払われている賃金は、労基則21条4号の『臨時に支払われた賃金』及び同条5号の『一箇月を超える期間ごとに支払われる賃金』のいずれにも該当しないものであるから、割増賃金の算定基礎から除外できない」</p>
            <p>「年俸に時間外労働等の割増賃金が含まれていることが労働契約の内容であることが明らかであって、割増賃金相当部分と通常の労働時間に対応する賃金部分とに区分することができ、かつ、割増賃金相当部分が法定の割増賃金額以上支払われている場合は労基法37条に違反しないと解されるが、年間の割増賃金相当額に対応する時間数を超えて時間外労働等を行わせ、かつ、当該時間数に対応する割増賃金が支払われていない場合は、労基法37条違反となることに留意されたい。また、あらかじめ、年間の割増賃金相当額を各月均等に支払うこととしている場合において、各月ごとに支払われている割増賃金相当額が、各月の時間外労働等の時間数に基づいて計算した割増賃金額に満たない場合も、同条違反となることに留意されたい。」</p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            つまり、確定した年俸の一部を賞与の時期に支払う場合は、賞与部分を含めた年俸額を基礎に割増賃金を計算する必要があるとされています。また、「残業代込みの年俸」であっても、割増賃金相当部分が区分されていない場合や、実際の時間外労働がその相当時間を超えた場合は、追加の支払いが必要になると読めます。通達の原文は本記事の確認日時点で厚生労働省のウェブサイト上に見つからなかったため、本記事では上記の公的Q&Aの引用部分のみを掲載しています。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算例：賞与部分を含めた場合と除いた場合の差</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上記の通達の考え方にもとづき、賞与部分を割増賃金の基礎に含めた場合と、誤って除いた場合の差を当サイトで計算しました。前提は、年俸600万円を16分割（月額37万5,000円×12回＋賞与75万円×2回）、1か月平均の所定労働時間160時間（年1,920時間）、時間外労働は月20時間（深夜・休日なし）、割増率25％です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={thr}>賞与部分を含める（通達の考え方）</th>
                  <th className={thr}>賞与部分を除く（誤った計算）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>算定基礎とする年額</td><td className={tdr}>6,000,000円</td><td className={tdr}>4,500,000円</td></tr>
                <tr><td className={td}>1時間あたりの賃金（÷1,920時間）</td><td className={tdr}>3,125円</td><td className={tdr}>2,344円</td></tr>
                <tr><td className={td}>時間外1時間あたりの割増賃金（×1.25）</td><td className={tdr}>3,906円</td><td className={tdr}>2,930円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>月20時間分</td><td className={tdr}>78,125円</td><td className={tdr}>58,594円</td></tr>
                <tr><td className={td}>差額（月）</td><td className={tdr} colSpan={2}>19,531円</td></tr>
                <tr><td className={td}>差額（年、12か月）</td><td className={tdr} colSpan={2}>234,375円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日）。計算の途中は端数を残し、表示は円未満を四捨五入しています。実際の所定労働時間・割増率・端数処理は勤務先の就業規則によります。特定の企業や人物の事例ではありません。</p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年俸制・裁量労働制・管理監督者の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年俸制は賃金の決め方、裁量労働制は労働時間の数え方、管理監督者は労働時間等の規定が適用されない人の範囲であり、それぞれ別のものです。年俸制と裁量労働制が組み合わされることもあります。労働基準法の条文と厚生労働省・労働局の資料をもとに、当サイトで比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>年俸制</th>
                  <th className={th}>裁量労働制</th>
                  <th className={th}>管理監督者</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label}>
                    <td className={`${td} font-medium`}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={td}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。裁量労働制の割増賃金は厚生労働省「専門業務型裁量労働制の解説」、管理監督者の判断基準と深夜割増は厚生労働省「労働基準法における管理監督者の範囲の適正化のために」によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省のパンフレットでは、管理監督者は「労働条件の決定その他労務管理について経営者と一体的な立場にある者」とされ、役職名ではなく職務内容、責任と権限、勤務態様、賃金等の待遇の実態で判断するとされています。「課長」「リーダー」などの肩書があっても、多くの事項で上司の決裁を仰ぐ必要がある場合などは管理監督者とは言えないとされています。詳しくは<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職はどこから？</Link>をご覧ください。
          </p>
        </section>

        <section id="reduce" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年度途中の減額について公的資料で確認できること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年俸を年度の途中で減額できるかどうかについて、本記事の確認日時点で厚生労働省・労働局の年俸制に特化したQ&Aは見つかりませんでした。そのため本記事では可否を断定せず、労働条件の変更に関する一般的な条文と公的資料の内容のみを掲載します。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">労働契約法 第8条</p>
            <p className="mb-3">「労働者及び使用者は、その合意により、労働契約の内容である労働条件を変更することができる。」</p>
            <p className="font-bold mb-1">労働契約法 第9条</p>
            <p>「使用者は、労働者と合意することなく、就業規則を変更することにより、労働者の不利益に労働契約の内容である労働条件を変更することはできない。ただし、次条の場合は、この限りでない。」</p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            福井労働局のリーフレット「労働条件の変更を検討されている事業主の皆さまへ」では、労働契約の変更は労働者と使用者の合意によることが原則であり、就業規則の変更による場合は、変更が合理的であることと変更後の就業規則を周知させることの両方が必要とされています（労働契約法第10条）。年俸の決め方や見直しの時期は就業規則や労働契約で定められていることが多いため、入社前に労働条件通知書と就業規則で確認しておくことをおすすめします。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年俸制を導入している企業の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の就労条件総合調査で年俸制を採用している企業の割合が掲載されているのは、当サイトが確認した範囲では平成26年調査が最後です（平成27年〜令和7年の概況では、賃金形態別の採用割合は掲載されていません）。平成26年調査は、常用労働者30人以上の民営企業を対象に、平成26年1月1日現在の状況を調べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（平成26年調査）</th>
                  <th className={thr}>年俸制を採用している企業の割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>調査計</td><td className={tdr}>9.5％</td></tr>
                <tr><td className={td}>（参考）平成22年調査計</td><td className={tdr}>13.4％</td></tr>
                <tr><td className={td}>1,000人以上</td><td className={tdr}>26.4％</td></tr>
                <tr><td className={td}>300〜999人</td><td className={tdr}>21.2％</td></tr>
                <tr><td className={td}>100〜299人</td><td className={tdr}>12.1％</td></tr>
                <tr><td className={td}>30〜99人</td><td className={tdr}>7.3％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>情報通信業</td><td className={tdr}>26.0％</td></tr>
                <tr><td className={td}>学術研究，専門・技術サービス業</td><td className={tdr}>24.2％</td></tr>
                <tr><td className={td}>金融業，保険業</td><td className={tdr}>20.7％</td></tr>
                <tr><td className={td}>製造業</td><td className={tdr}>9.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「平成26年就労条件総合調査結果の概況」第17表（賃金形態別企業割合、複数回答）。期間を定めずに雇われている常用労働者（パートタイム労働者を除く）のうち、当該形態の労働者が1人でもいる企業を計上しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            これより前の平成18年調査（第11表 年俸制の導入状況別企業数割合）では、年俸制を導入している企業は17.3％（前回平成14年調査11.7％）で、産業別では情報通信業が35.4％と最も高い値でした。調査年によって集計の方法が異なるため、平成18年と平成26年の値を単純に比べることはできません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            最近の動きとしては、令和4年調査の第20表で、平成31年から令和3年までの過去3年間に賃金制度を改定した企業（全体の40.4％）のうち、「年俸制の拡大・導入」を行った企業は5.6％、「年俸制の縮小・廃止」は1.5％でした（平成29年調査ではそれぞれ4.9％、1.3％）。いずれの調査も企業単位の割合であり、年俸制が適用される労働者の割合とは異なります。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアが求人票・労働条件通知書で確認する点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの条文と公的資料を踏まえ、当サイトでは年俸制の求人について次の点の確認をおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>年俸額の分割方法（12分割か、賞与の時期に支払う部分があるか）と毎月の支払額</li>
            <li>年俸に割増賃金（固定残業代）が含まれるか。含まれる場合、その金額と何時間分か、超えた分を追加で支払うか</li>
            <li>適用される労働時間制度（通常の労働時間制・フレックスタイム制・裁量労働制）</li>
            <li>管理監督者として扱われる場合、その役職の権限と待遇、深夜割増の扱い</li>
            <li>年俸の決定時期と見直しの方法、評価の基準</li>
            <li>年俸とは別に支給される業績賞与やインセンティブがあるか（確定した年俸の一部か、別枠か）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            求人票の明示事項と固定残業代の書き方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>で、年俸額の提示を受けた後の交渉の進め方は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">エンジニア転職の年収交渉ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>みなし労働時間と割増賃金の扱い：<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link></li>
            <li>求人票の明示事項と固定残業代の書き方：<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link></li>
            <li>年俸額の交渉のタイミングと伝え方：<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">エンジニア転職の年収交渉ガイド</Link></li>
            <li>管理監督者の判断基準：<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職はどこから？</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月7日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「労働基準法」（第24条・第37条・第41条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov法令検索「労働基準法施行規則」（第8条・第21条）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov法令検索「労働契約法」（第8条・第9条）：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>厚生労働省「確かめよう労働条件」Q&A「年俸制の場合には、何時間残業しても割増賃金はもらえないのですか。」：<a href="https://www.check-roudou.mhlw.go.jp/qa/roudousya/chingin/q4.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/qa/roudousya/chingin/q4.html</a></li>
            <li>厚生労働省「スタートアップ労働条件」事業者・労務管理担当の方のQ&A（賃金 Q6）：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/chingin/q6.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/chingin/q6.html</a></li>
            <li>沖縄労働局「労働相談事例 賃金・賞与・退職金Q4 年俸制導入時の割増賃金の取り扱いについて」：<a href="https://jsite.mhlw.go.jp/okinawa-roudoukyoku/yokuaru_goshitsumon/jigyounushi/question_4.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/okinawa-roudoukyoku/yokuaru_goshitsumon/jigyounushi/question_4.html</a></li>
            <li>厚生労働省「労働基準法における管理監督者の範囲の適正化のために」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/dl/kanri.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/dl/kanri.pdf</a></li>
            <li>厚生労働省「専門業務型裁量労働制の解説」：<a href="https://www.mhlw.go.jp/content/001236401.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001236401.pdf</a></li>
            <li>福井労働局「労働条件の変更を検討されている事業主の皆さまへ」：<a href="https://jsite.mhlw.go.jp/fukui-roudoukyoku/content/contents/001660767.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/fukui-roudoukyoku/content/contents/001660767.pdf</a></li>
            <li>厚生労働省「平成26年就労条件総合調査結果の概況」結果の概要（3 賃金制度）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/14/gaiyou03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/14/gaiyou03.html</a>（概況 PDF：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/14/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/14/dl/gaikyou.pdf</a>）</li>
            <li>厚生労働省「平成18年就労条件総合調査結果の概況」2 賃金制度：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/06/kekka2.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/06/kekka2.html</a></li>
            <li>厚生労働省「令和4年就労条件総合調査の概況」第20表：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/22/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/22/dl/gaikyou.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "裁量労働制とは", href: "/knowledge/discretionary-work/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "エンジニア転職の年収交渉ガイド", href: "/knowledge/salary-negotiation/" },
              { name: "管理職はどこから？", href: "/knowledge/kanrishoku/" },
              { name: "ボーナスの平均はいくら？", href: "/knowledge/bonus-average/" },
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
