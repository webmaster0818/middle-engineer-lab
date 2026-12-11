import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "試用期間中の社会保険｜健康保険・厚生年金は入社日から加入、雇用保険・労災の要件と退職日・入社日別の早見表【2026年】";
const DESCRIPTION =
  "試用期間中でも健康保険・厚生年金保険は入社日から被保険者となり、雇用保険は週20時間以上・31日以上の雇用見込みで加入します。加入の確かめ方と確認請求、前職との間が空く場合の国保・国民年金（14日以内）と任意継続（20日以内）を、退職日・入社日別の早見表で整理しました。";
const URL = "/knowledge/probation-social-insurance/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "試用期間中の社会保険の加入状況（保険ごとの比較表）" },
  { id: "kenpo-kounen", label: "健康保険・厚生年金保険：入社日から被保険者になる根拠" },
  { id: "koyou", label: "雇用保険：週20時間以上・31日以上の雇用見込み" },
  { id: "rousai", label: "労災保険：雇用形態にかかわらず適用" },
  { id: "pattern", label: "退職日・入社日のパターン別早見表（当サイト作成）" },
  { id: "gap", label: "前職との間が空く場合：国民健康保険・国民年金・任意継続" },
  { id: "check", label: "会社が加入させていない場合の確認方法と確認請求" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "試用期間中は社会保険に入れないと言われました。正しいですか？",
    a: "正社員として期間の定めなく採用された場合、試用期間中であることを理由に健康保険・厚生年金保険の加入を遅らせる扱いは、法令上の根拠がありません。健康保険法第35条・厚生年金保険法第13条は、適用事業所に「使用されるに至った日」に資格を取得すると定めており、日本年金機構も「試用期間中でも報酬が支払われる場合は、使用関係が認められることとなります」と案内しています。",
  },
  {
    q: "試用期間中の雇用保険はいつから加入しますか？",
    a: "1週間の所定労働時間が20時間以上で、31日以上の雇用見込みがあれば、雇用された日から被保険者となります（雇用保険法第4条・第6条、厚生労働省「雇用保険制度Q&A」）。試用期間であるかどうかは要件に含まれていません。事業主は、被保険者となった日の属する月の翌月10日までに資格取得届をハローワークに提出します（雇用保険法施行規則第6条）。",
  },
  {
    q: "試用期間中に退職した場合、社会保険料はどうなりますか？",
    a: "月の途中で退職した場合、資格喪失日は退職日の翌日で、保険料は資格喪失日が属する月の前月分までです。入社した月のうちに退職した場合は、その月の厚生年金保険料の納付が必要です。ただし、その月のうちにさらに厚生年金保険または国民年金の資格を取得した場合は、先に喪失した厚生年金保険料は不要となり、会社を通じて還付されます（日本年金機構のQ&A）。",
  },
  {
    q: "前の会社の退職日と新しい会社の入社日の間が数日空く場合、手続きは必要ですか？",
    a: "1日でも空く場合、その期間は国民健康保険と国民年金（第1号被保険者）の対象になります。国民年金の種別変更の届出は退職日の翌日から14日以内（国民年金法施行規則第6条の2、日本年金機構）、国民健康保険の資格取得の届出も14日以内（国民健康保険法施行規則第3条）とされています。空白が1か月未満でも、どの月の保険料が発生するかは退職日と入社日で変わるため、本記事の早見表をご確認ください。",
  },
  {
    q: "試用期間中に辞めた場合、健康保険の任意継続はできますか？",
    a: "任意継続には、資格喪失日の前日までに健康保険の被保険者期間が継続して2か月以上あることが必要です（健康保険法第3条第4項）。協会けんぽのQ&Aは、退職した事業所で2か月に満たなくても、協会けんぽ・健康保険組合の被保険者期間が1日も空かずに2か月以上あれば加入できると説明しています。前職から間を空けずに入社していれば、試用期間中の退職でも条件を満たす場合があります。",
  },
  {
    q: "会社が社会保険の手続きをしているか、自分で確認できますか？",
    a: "厚生年金保険の加入記録は「ねんきんネット」で確認できます。記録がない場合は、厚生年金保険法第31条・健康保険法第51条に基づき、年金事務所に被保険者資格の確認を請求できます。雇用保険は、雇用保険被保険者証や資格取得等確認通知書で確認でき、ハローワークに照会することもできます（雇用保険法第8条に基づく確認の請求）。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 法令・公式案内から整理（2026年12月12日確認）
const summaryRows: { ins: string; probation: string; start: string; req: string; who: string }[] = [
  {
    ins: "健康保険",
    probation: "加入する",
    start: "入社日（適用事業所に使用されるに至った日）",
    req: "適用事業所に常時使用される人。所定労働時間・日数が通常の労働者の4分の3以上なら被保険者",
    who: "事業主が5日以内に資格取得届",
  },
  {
    ins: "厚生年金保険",
    probation: "加入する（70歳未満）",
    start: "入社日",
    req: "健康保険と同じ",
    who: "事業主が5日以内に資格取得届（健康保険と同じ届書）",
  },
  {
    ins: "雇用保険",
    probation: "加入する",
    start: "雇用された日",
    req: "週の所定労働時間20時間以上、かつ31日以上の雇用見込み",
    who: "事業主が翌月10日までに資格取得届",
  },
  {
    ins: "労災保険",
    probation: "適用される",
    start: "雇用された日（個人の加入手続きはありません）",
    req: "労働者であれば雇用形態を問わない",
    who: "事業単位で適用。保険料は事業主負担",
  },
];

// 当サイト作成：健康保険法第35条・第36条・第156条第3項、厚生年金保険法第13条・第14条・第19条・第81条、
// 国民年金法施行規則第6条の2、国民健康保険法施行規則第3条、健康保険法第3条第4項・第37条、日本年金機構Q&Aから計算（2026年12月12日）
const patternRows: {
  case: string;
  loss: string;
  gain: string;
  gap: string;
  todoke: string;
  premium: string;
}[] = [
  {
    case: "① 3月31日退職 → 4月1日入社（間を空けない）",
    loss: "4月1日",
    gain: "4月1日",
    gap: "なし",
    todoke: "国保・国民年金の届出は不要",
    premium: "3月分までは前職、4月分から新しい会社。月末退職のため、前職の最後の給与から前月分と3月分の2か月分が控除される場合があります（日本年金機構Q&A）",
  },
  {
    case: "② 3月15日退職 → 3月16日入社（月の途中で間を空けない）",
    loss: "3月16日",
    gain: "3月16日",
    gap: "なし",
    todoke: "国保・国民年金の届出は不要",
    premium: "3月は前職の資格喪失月のため前職では3月分がかからず、新しい会社で3月分から納めます",
  },
  {
    case: "③ 3月31日退職 → 4月16日入社",
    loss: "4月1日",
    gain: "4月16日",
    gap: "4月1日〜4月15日",
    todoke: "国民年金の種別変更・国保の加入届を4月1日から14日以内（4月14日まで）",
    premium: "4月末時点で厚生年金に加入しているため、4月分の国民年金保険料は不要。厚生年金・健康保険は新しい会社で4月分から。国保の4月分の扱いは市区町村にご確認ください",
  },
  {
    case: "④ 3月15日退職 → 4月1日入社",
    loss: "3月16日",
    gain: "4月1日",
    gap: "3月16日〜3月31日",
    todoke: "国民年金の種別変更・国保の加入届を3月16日から14日以内（3月29日まで）",
    premium: "3月分は前職ではかからず、国民年金（第1号）の3月分を納めます。国保も3月分が対象となるのが通常です（算定方法は市区町村の条例によります）",
  },
  {
    case: "⑤ 3月31日退職 → 6月1日入社（2か月空く）",
    loss: "4月1日",
    gain: "6月1日",
    gap: "4月1日〜5月31日",
    todoke: "国民年金の種別変更は4月14日まで。健康保険は国保（4月14日まで）か任意継続（4月20日まで）を選択",
    premium: "国民年金の4月分・5月分。健康保険は国保または任意継続の4月分・5月分",
  },
  {
    case: "⑥ 4月1日入社 → 試用期間中の4月20日に退職、次の勤務先は未定",
    loss: "4月21日",
    gain: "4月1日",
    gap: "4月21日〜",
    todoke: "国民年金の種別変更・国保の加入届を4月21日から14日以内（5月4日まで）。任意継続を選ぶ場合は5月10日まで",
    premium: "同じ月に資格を取得・喪失したため、厚生年金4月分は会社で徴収され、国民年金の4月分も必要。その後4月中に国民年金の資格を取得しているため、厚生年金4月分は還付の対象です（日本年金機構Q&A）。健康保険の4月分は会社で徴収されます（健康保険法第156条第3項が喪失月を算定しないのは前月から引き続き被保険者である場合です）",
  },
];

export default function ProbationSocialInsurancePage() {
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
          { name: "試用期間中の社会保険" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          試用期間中の社会保険｜健康保険・厚生年金は入社日から加入、雇用保険・労災の要件と退職日・入社日別の早見表
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】試用期間中も社会保険に加入します</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              試用期間中であっても、健康保険と厚生年金保険は入社日から被保険者となります。健康保険法・厚生年金保険法は資格取得日を「適用事業所に使用されるに至った日」と定めており、試用期間を加入の例外とする規定はありません。雇用保険は週20時間以上・31日以上の雇用見込みがあれば加入し、労災保険は雇用形態にかかわらず適用されます。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・日本年金機構は「試用期間中でも報酬が支払われる場合は、使用関係が認められることとなります」と案内しています</li>
              <li>・事業主は入社から5日以内に健康保険・厚生年金保険の資格取得届を提出する義務があります（健康保険法施行規則第24条、厚生年金保険法施行規則第15条）</li>
              <li>・前職の退職日と入社日の間が1日でも空く場合は、国民年金の種別変更と国民健康保険の加入を14日以内に届け出ます</li>
              <li>・加入されていない疑いがある場合は、ねんきんネットで記録を確認し、年金事務所・ハローワークに確認を請求できます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職直後は、「試用期間が終わるまで社会保険には入れない」と説明される場面や、前職の退職日と入社日の間に数日の空白ができる場面があります。本記事では、e-Gov法令API（v2、2026年12月12日時点の現行条文）、日本年金機構、協会けんぽ、厚生労働省・ハローワークの公式情報をもとに、試用期間中の各保険の扱いと、退職日・入社日の組み合わせごとにどの保険にいつから入るかを整理しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          試用期間そのものの位置づけは<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link>で、退職後に任意継続と国民健康保険のどちらを選ぶかは<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続 vs 国保</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "e-Gov 法令API v2：健康保険法 第3条・第35条〜第39条・第48条・第51条・第156条、厚生年金保険法 第9条・第12条〜第14条・第18条・第19条・第27条・第31条・第81条、雇用保険法 第4条〜第9条、労働者災害補償保険法 第3条、国民年金法 第7条・第9条・第12条、国民健康保険法 第5条〜第7条・第9条",
            "e-Gov 法令API v2：健康保険法施行規則 第24条・第29条、厚生年金保険法施行規則 第15条・第22条、雇用保険法施行規則 第6条・第7条、国民年金法施行規則 第1条の4・第6条の2、国民健康保険法施行規則 第2条・第3条",
            "日本年金機構「適用事業所と被保険者」「就職したとき（健康保険・厚生年金保険の資格取得）の手続き」「会社を退職したときの国民年金の手続き」「国民年金に加入するための手続き」「自身の被保険者記録について確認を請求するときの手続き」、Q&A「月の途中で入社したときや、退職したときは、厚生年金保険の保険料はどのようになりますか。」、「ねんきんネット」とは？",
            "協会けんぽ「任意継続」、よくあるご質問「任意継続の加入条件について」",
            "厚生労働省「雇用保険制度Q&A～事業主の皆様へ」、ハローワークインターネットサービス「よくあるご質問（雇用保険について）」、確かめよう労働条件「労働者災害補償保険法」、労災保険に関するQ&A 1－3",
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

        <section id="summary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">試用期間中の社会保険の加入状況（保険ごとの比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            4つの保険のいずれについても、法令の加入要件に「試用期間」は含まれていません。正社員と同じ所定労働時間で、期間の定めなく採用された場合、試用期間中であっても次のとおり加入します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>保険</th>
                  <th className={th}>試用期間中</th>
                  <th className={th}>加入する日</th>
                  <th className={th}>主な加入要件</th>
                  <th className={th}>手続き</th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((r) => (
                  <tr key={r.ins}>
                    <td className={td}>{r.ins}</td>
                    <td className={td}>{r.probation}</td>
                    <td className={td}>{r.start}</td>
                    <td className={td}>{r.req}</td>
                    <td className={td}>{r.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月12日）。健康保険法第3条・第35条、厚生年金保険法第9条・第12条・第13条、雇用保険法第4条・第6条、労働者災害補償保険法第3条、健康保険法施行規則第24条、厚生年金保険法施行規則第15条、雇用保険法施行規則第6条、日本年金機構「適用事業所と被保険者」、厚生労働省「雇用保険制度Q&A」、確かめよう労働条件「労働者災害補償保険法」をもとに整理しました。所定労働時間が短い方や2か月以内の有期契約の方は、扱いが異なる場合があります。
          </p>
        </section>

        <section id="kenpo-kounen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">健康保険・厚生年金保険：入社日から被保険者になる根拠</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">資格取得日は「使用されるに至った日」</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第35条は「被保険者は、適用事業所に使用されるに至った日（中略）から、被保険者の資格を取得する」と定め、厚生年金保険法第13条も同じく「適用事業所に使用されるに至つた日」に資格を取得するとしています。厚生年金保険法第9条は、適用事業所に使用される70歳未満の者を被保険者としています。日本年金機構の「適用事業所と被保険者」は、ここでいう使用関係について、雇用契約書の有無などとは関係なく、適用事業所で働き労務の対償として給与や賃金を受ける使用関係をいうとしたうえで、「試用期間中でも報酬が支払われる場合は、使用関係が認められることとなります」と説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">適用除外の条文にも試用期間はありません</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            被保険者とならない人は、健康保険法第3条第1項ただし書と厚生年金保険法第12条に列挙されています。対象は、日々雇い入れられる人、2か月以内の期間を定めて使用され、その期間を超えて使用されることが見込まれない人、所在地が一定しない事業所に使用される人、季節的業務（4か月以内）・臨時的事業（6か月以内）に使用される人、所定労働時間・日数が通常の労働者の4分の3未満で週20時間未満の短時間労働者などで、「試用期間中の者」という区分はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は、2か月以内の期間を定めて使用される人についても、当初の雇用期間が2か月以内であっても、その期間を超えて雇用されることが見込まれる場合は契約当初から被保険者となると説明しています。「最初の2か月は有期契約、その後に正社員登用」という形の採用でも、更新や登用が見込まれる場合は、契約当初から加入の対象になり得ます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">事業主の届出期限は5日以内</h3>
          <p className="text-slate-600 leading-relaxed">
            資格の取得は、事業主の届出（健康保険法第48条、厚生年金保険法第27条）にもとづく保険者等の確認によって効力を生じます（健康保険法第39条、厚生年金保険法第18条）。届出の期限は、事実があった日から5日以内です（健康保険法施行規則第24条、厚生年金保険法施行規則第15条）。従業員側は、基礎年金番号通知書（年金手帳）またはマイナンバーカードを会社に提示します（日本年金機構「就職したとき（健康保険・厚生年金保険の資格取得）の手続き」）。勤務先がITS健保などの健康保険組合に加入している場合、健康保険の保険者は組合になります。詳しくは<Link href="/knowledge/its-kenpo/" className="text-blue-600 hover:underline">ITS健保とは</Link>をご覧ください。
          </p>
        </section>

        <section id="koyou" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用保険：週20時間以上・31日以上の雇用見込み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第4条は、適用事業に雇用される労働者で、第6条各号に掲げる者以外のものを被保険者としています。第6条は、1週間の所定労働時間が20時間未満である者（第1号）と、同一の事業主の適用事業に継続して31日以上雇用されることが見込まれない者（第2号）などを適用除外としています。厚生労働省の「雇用保険制度Q&A」は、①1週間の所定労働時間が20時間以上であること、②31日以上の雇用見込みがあることのいずれにも該当する労働者は、原則として全て被保険者となり、雇用形態や事業主・労働者の加入希望の有無にかかわらず加入が必要であると説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            事業主は、労働者が被保険者となった日の属する月の翌月10日までに雇用保険被保険者資格取得届を提出します（雇用保険法施行規則第6条）。雇用保険の被保険者期間は、転職後に再び離職した場合の基本手当の受給資格に関わります。ハローワークは、受給資格の要件の一つとして、原則として離職の日以前2年間に被保険者期間が通算して12か月以上あることを挙げています。被保険者期間の数え方や基本手当の手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="rousai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労災保険：雇用形態にかかわらず適用</h2>
          <p className="text-slate-600 leading-relaxed">
            労働者災害補償保険法第3条は、労働者を使用する事業を適用事業としています。厚生労働省の「確かめよう労働条件」は、労災保険は原則として一人でも労働者を使用する事業に業種・規模を問わず適用され、労働者であればアルバイトやパートタイマー等の雇用形態は関係ないと説明しています。労災保険には労働者個人の加入手続きがなく、試用期間中に業務上または通勤途中でけがをした場合も、労災保険給付の対象となります。費用は原則として事業主が負担する保険料でまかなわれています。
          </p>
        </section>

        <section id="pattern" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職日・入社日のパターン別早見表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、次の公式ルールを組み合わせて、転職時によくある6つのパターンについて、前職の資格喪失日・新しい会社での資格取得日・空白期間・届出期限・保険料がかかる月を計算しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>資格喪失日は退職日の翌日（健康保険法第36条、厚生年金保険法第14条）。月末退職なら翌月1日です</li>
            <li>保険料は資格を取得した月から、資格を喪失した月の前月までかかります（厚生年金保険法第19条・第81条第2項、健康保険法第156条第3項）</li>
            <li>同じ月に資格を取得・喪失した場合、その月の厚生年金保険料がかかります。ただし、その月にさらに厚生年金保険または国民年金の資格を取得した場合は不要です（厚生年金保険法第19条第2項、日本年金機構Q&A）</li>
            <li>国民年金は月末時点の種別でその月の保険料が決まります（日本年金機構「会社を退職したときの国民年金の手続き」の例示）</li>
            <li>国民年金の種別変更・国民健康保険の加入の届出は14日以内、任意継続の申出は資格喪失日から20日以内です</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>パターン</th>
                  <th className={th}>前職の資格喪失日</th>
                  <th className={th}>新しい会社の資格取得日</th>
                  <th className={th}>空白期間</th>
                  <th className={th}>本人の届出と期限</th>
                  <th className={th}>保険料がかかる月</th>
                </tr>
              </thead>
              <tbody>
                {patternRows.map((r) => (
                  <tr key={r.case}>
                    <td className={td}>{r.case}</td>
                    <td className={td}>{r.loss}</td>
                    <td className={td}>{r.gain}</td>
                    <td className={td}>{r.gap}</td>
                    <td className={td}>{r.todoke}</td>
                    <td className={td}>{r.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月12日）。日付は説明のための例です。届出期限は、事実があった日を1日目として14日目・20日目を示しています（例：4月1日から14日以内＝4月14日まで）。国民年金法施行規則第6条の2、国民健康保険法施行規則第3条、健康保険法第37条、日本年金機構「会社を退職したときの国民年金の手続き」「国民年金に加入するための手続き」、同Q&A「月の途中で入社したときや、退職したときは、厚生年金保険の保険料はどのようになりますか。」、協会けんぽ「任意継続」をもとに整理しました。協会けんぽは、20日目が土日・祝日の場合は翌営業日までとしています。国民健康保険料（税）の月割の扱いと額は市区町村ごとに異なります。⑥の任意継続は、前職から1日も空けずに入社しており、通算して2か月以上被保険者期間がある場合に限られます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            早見表の②と④を比べると、同じ「3月15日退職」でも、翌日に入社すれば3月分は新しい会社の社会保険料だけで済み、届出も不要です。一方、入社日が4月1日になると、3月16日から3月31日までの半月について国民年金と国民健康保険の手続きと3月分の保険料が必要になります。退職日を調整できる場合は、入社日の前日を退職日とすると空白期間が生じません。
          </p>
        </section>

        <section id="gap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">前職との間が空く場合：国民健康保険・国民年金・任意継続</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">国民年金：退職日の翌日から14日以内に種別変更</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生年金保険の被保険者は国民年金の第2号被保険者で、退職して厚生年金保険の資格を失った20歳以上60歳未満の方は、第1号被保険者（配偶者の被扶養者になる場合は第3号被保険者）となります（国民年金法第7条）。第1号被保険者への種別変更の届出は、事実があった日から14日以内に市町村長に提出します（国民年金法施行規則第6条の2）。日本年金機構の「国民年金に加入するための手続き」も、提出期限を「退職日の翌日から14日以内」、提出者を本人または世帯主としています。マイナポータルから電子申請もできます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">国民健康保険：14日以内に市区町村へ</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国民健康保険法第6条第1号は、健康保険の被保険者を国民健康保険の適用除外としています。退職して健康保険の資格を失うと、適用除外に当たらなくなった日から国民健康保険の資格を取得し（同法第7条）、世帯主は14日以内に市区町村へ届け出ます（国民健康保険法施行規則第3条）。資格は届出の日ではなく事実があった日に取得するため、届出が遅れても、資格取得日にさかのぼって保険料（税）の対象となります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">任意継続：資格喪失日から20日以内、最長2年</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第3条第4項は、資格喪失日の前日まで継続して2か月以上被保険者であった方が、保険者に申し出て引き続き被保険者となる任意継続被保険者を定めています。申出は資格喪失日から20日以内（同法第37条）で、任意継続被保険者となった日から2年を経過すると資格を喪失します（同法第38条第1号）。期間中に就職して健康保険の被保険者になった場合も資格を喪失します（同条第4号）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽは、任意継続の保険料は退職時の標準報酬月額に都道府県別の保険料率（子ども・子育て支援金率を含む）を掛けた額で、退職時の標準報酬月額が32万円を超えていた場合は32万円で計算すると案内しています。在職中は事業主が保険料の半分を負担しているため、任意継続では原則として退職時の健康保険料の2倍になります。空白期間が短い場合は、国民健康保険と任意継続の保険料、それぞれの手続きの手間を比べて選ぶことになります。比較の考え方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続 vs 国保</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            退職時に返す資格確認書などの扱いは<Link href="/knowledge/health-insurance-card-return/" className="text-blue-600 hover:underline">保険証の返却は郵送でよいか</Link>で、退職後の手続き全体の期限は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>で整理しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社が加入させていない場合の確認方法と確認請求</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">ねんきんネットで加入記録を確認する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構の「ねんきんネット」では、自身の年金記録、電子版「ねんきん定期便」、電子版「被保険者記録照会回答票」などを確認できます。入社後、事業主の届出期限（5日以内）を過ぎても新しい勤務先での厚生年金保険の記録が表示されない場合は、まず勤務先の人事・総務担当に届出の状況を確認します。給与明細で健康保険料・厚生年金保険料が控除されているかも確認材料になります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年金事務所への被保険者資格の確認請求</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生年金保険法第31条と健康保険法第51条は、被保険者または被保険者であった者は「いつでも」資格の確認を請求できると定めています。日本年金機構は、事業主の未届や事実と異なる届出により、後日保険給付を受けるときに不利益を受けるおそれがあるため、本人が保険者に確認を請求できる仕組みであると説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>提出書類：厚生年金保険・健康保険被保険者資格確認請求書と、雇用契約書・給与明細・出勤状況がわかる書類・退職日がわかる書類などの証拠書類</li>
            <li>提出先：確認請求の対象となる事業所を管轄する年金事務所</li>
            <li>年金事務所は、請求者の氏名を事業所に示したうえで調査を行います</li>
            <li>調査は、請求書の受付日から原則2年間をさかのぼる範囲です</li>
            <li>資格が確認された場合、確認された期間の保険料の半額（被保険者負担分）をさかのぼって負担する義務が生じます</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">雇用保険はハローワークで確認</h3>
          <p className="text-slate-600 leading-relaxed">
            ハローワークは、雇用保険の届出が適正になされているかは、雇用保険被保険者証と雇用保険被保険者資格取得等確認通知書で確認でき、労働者自身がハローワークに照会することもできると案内しています。雇用保険法第8条は、被保険者または被保険者であった者は、いつでも被保険者となったことの確認を請求できると定めています。厚生労働省のQ&Aは、会社が手続きをしてくれない場合、事業所の所在地を管轄するハローワークに本人確認書類と、雇用契約書・給与明細書など雇入れの事実が確認できるものを持参して手続きするよう案内しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>試用期間の位置づけ・期間中の退職：<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link></li>
            <li>任意継続と国保の選び方：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続 vs 国保</Link></li>
            <li>退職後の健康保険・年金・失業給付の期限：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>基本手当の受給要件：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>IT企業に多い健康保険組合：<Link href="/knowledge/its-kenpo/" className="text-blue-600 hover:underline">ITS健保とは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月12日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 健康保険法（第3条・第35条〜第39条・第48条・第51条・第156条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 厚生年金保険法（第9条・第12条〜第14条・第18条・第19条・第27条・第31条・第81条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/329AC0000000115?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/329AC0000000115?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 雇用保険法（第4条〜第9条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 労働者災害補償保険法（第3条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000050?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000050?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 国民年金法（第7条・第9条・第12条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/334AC0000000141?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/334AC0000000141?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 国民健康保険法（第5条〜第7条・第9条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/333AC0000000192?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/333AC0000000192?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 健康保険法施行規則（第24条・第29条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/215M10000008036?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/215M10000008036?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 厚生年金保険法施行規則（第15条・第22条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/329M50000100037?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/329M50000100037?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則（第6条・第7条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 国民年金法施行規則（第1条の4・第6条の2）：<a href="https://laws.e-gov.go.jp/api/2/law_data/335M50000100012?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/335M50000100012?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 国民健康保険法施行規則（第2条・第3条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/333M50000100053?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/333M50000100053?asof=2026-12-12</a></li>
            <li>日本年金機構「適用事業所と被保険者」（更新日：2026年10月1日）：<a href="https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150518.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150518.html</a></li>
            <li>日本年金機構「就職したとき（健康保険・厚生年金保険の資格取得）の手続き」（更新日：2026年10月6日）：<a href="https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20150422.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20150422.html</a></li>
            <li>日本年金機構 Q&amp;A「月の途中で入社したときや、退職したときは、厚生年金保険の保険料はどのようになりますか。」（更新日：2025年9月1日）：<a href="https://www.nenkin.go.jp/section/faq/kounen/hihokensha/20140902-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/section/faq/kounen/hihokensha/20140902-01.html</a></li>
            <li>日本年金機構「会社を退職したときの国民年金の手続き」（更新日：2024年7月1日）：<a href="https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-03.html</a></li>
            <li>日本年金機構「国民年金に加入するための手続き」（更新日：2025年9月11日）：<a href="https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html</a></li>
            <li>日本年金機構「自身の被保険者記録について確認を請求するときの手続き」（更新日：2025年9月11日）：<a href="https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha2/20120524.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha2/20120524.html</a></li>
            <li>日本年金機構「「ねんきんネット」とは？」（更新日：2026年4月1日）：<a href="https://www.nenkin.go.jp/denshibenri_kojin/n_net/introduction/summary.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/denshibenri_kojin/n_net/introduction/summary.html</a></li>
            <li>協会けんぽ「任意継続」：<a href="https://www.kyoukaikenpo.or.jp/benefit/voluntary_continuation/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/benefit/voluntary_continuation/index.html</a></li>
            <li>協会けんぽ よくあるご質問「任意継続の加入条件について」：<a href="https://www.kyoukaikenpo.or.jp/faq/voluntary_continuation/002/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/faq/voluntary_continuation/002/index.html</a></li>
            <li>厚生労働省「雇用保険制度Q&amp;A～事業主の皆様へ」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000140565.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000140565.html</a></li>
            <li>ハローワークインターネットサービス「よくあるご質問（雇用保険について）」：<a href="https://www.hellowork.mhlw.go.jp/help/question05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/help/question05.html</a></li>
            <li>厚生労働省 確かめよう労働条件「労働者災害補償保険法」：<a href="https://www.check-roudou.mhlw.go.jp/law/rousai.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/law/rousai.html</a></li>
            <li>厚生労働省 労災保険に関するQ&amp;A 1－3：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000154443.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000154443.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "試用期間とは【制度の仕組み・注意点・期間中の転職】", href: "/knowledge/probation/" },
              { name: "健康保険の任意継続 vs 国保【退職後の選び方】", href: "/knowledge/health-insurance/" },
              { name: "退職後の手続き【健康保険・年金・失業給付の期限と進め方】", href: "/knowledge/after-resignation-procedures/" },
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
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
