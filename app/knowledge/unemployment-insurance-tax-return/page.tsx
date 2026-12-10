import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "失業保険をもらった年の確定申告｜申告書への記載・年末調整なしの還付申告・必要書類と住民税【2026年】";
const DESCRIPTION =
  "失業保険（雇用保険の基本手当）は非課税のため、確定申告書に記載する必要はありません。年の途中で退職し年末調整を受けていない方の還付申告、退職月別の申告の要否、必要書類、令和8年分の計算例、住民税・国保への影響を公式資料で整理しています。";
const URL = "/knowledge/unemployment-insurance-tax-return/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "nontax", label: "失業保険は非課税で、確定申告書には記載しません" },
  { id: "need", label: "確定申告が必要か・還付申告ができるかの判断基準" },
  { id: "pattern", label: "退職の時期・再就職の有無で見る年末調整と申告の要否（当サイト整理）" },
  { id: "calc", label: "退職した年の所得税の計算例（令和8年分・当サイト計算）" },
  { id: "documents", label: "還付申告に必要な書類と記載する内容" },
  { id: "deadline", label: "申告の時期と期限（還付申告は5年間）" },
  { id: "local", label: "住民税・国民健康保険への影響" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "失業保険（基本手当）をもらった年は確定申告が必要ですか？",
    a: "失業保険を受け取ったことを理由に確定申告が必要になることはありません。雇用保険法第12条により、失業等給付として支給を受けた金銭には租税その他の公課を課することができないとされており、国税庁の確定申告書等作成コーナーのよくある質問でも、求職者給付は同条により課税されないと説明されています。ただし、退職した年の給与について年末調整を受けていない場合は、還付申告をすると源泉徴収された所得税の一部または全部が戻る場合があります。",
  },
  {
    q: "確定申告書に失業保険の金額を書く欄はありますか？",
    a: "失業保険は非課税のため、確定申告書の収入金額や所得金額に含めません。申告書に記載するのは、退職した勤務先の給与所得の源泉徴収票に記載された支払金額・源泉徴収税額・社会保険料等の金額などです。雇用保険受給資格者証に記載された基本手当の金額を入力する必要はありません。",
  },
  {
    q: "年の途中で退職して再就職していません。確定申告をしないとどうなりますか？",
    a: "給与が1か所のみで、給与所得と退職所得以外の所得が20万円以下であれば、通常は確定申告の義務はありません。ただし、年の途中で退職した方は原則として年末調整の対象にならないため、源泉徴収された所得税が納め過ぎになっていることがあります。還付申告をしなければ、その納め過ぎ分は戻りません。また、確定申告をしない場合は、住所地の市区町村に住民税の申告が必要になる場合があります（横浜市は「給与所得のみで、年の途中で退職し、再就職していない人」を申告が必要な人に挙げています）。",
  },
  {
    q: "年内に再就職した場合も確定申告が必要ですか？",
    a: "新しい勤務先に前の勤務先の給与所得の源泉徴収票を提出し、前職分の給与を含めて年末調整を受けた場合は、原則として確定申告は必要ありません。国税庁は、前職の給与や源泉徴収税額を源泉徴収票などで確認できないときは年末調整を行うことができず、確定申告で精算することになると説明しています。",
  },
  {
    q: "還付申告はいつまでできますか？",
    a: "国税庁によると、還付申告書は確定申告期間とは関係なく、その年の翌年1月1日から5年間提出することができます。たとえば令和8年分は、令和9年1月1日から提出できます。国税通則法第74条でも、還付金等に係る請求権は、その請求をすることができる日から5年間行使しないことによって時効により消滅すると定められています。",
  },
  {
    q: "再就職手当も非課税ですか？",
    a: "雇用保険法第10条は、失業等給付を求職者給付・就職促進給付・教育訓練給付・雇用継続給付とし、同法第12条は失業等給付として支給を受けた金銭に租税その他の公課を課することができないと定めています。再就職手当は、同法第56条の3第1項第1号の就業促進手当（安定した職業に就いた受給資格者に支給されるもの）にあたり、同法第10条第4項で就業促進手当は就職促進給付に含まれるため、同条の対象になります。再就職手当の支給要件は再就職手当の解説ページでご説明しています。",
  },
  {
    q: "失業保険を受け取ると翌年の住民税や国民健康保険料は上がりますか？",
    a: "雇用保険法第12条の「租税その他の公課」には住民税も含まれ、横浜市も雇用保険等を非課税所得として案内しています。住民税は前年の1月から12月までの所得に対して課税されるため、退職した年の給与所得は翌年度の住民税の計算に含まれますが、失業保険の金額は含まれません。国民健康保険料は前年の所得をもとに計算され、解雇・倒産・雇止めなどで離職した65歳未満の方は、届出により前年の給与所得を100分の30として計算する軽減を受けられる場合があります（新宿区の案内による）。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト整理：退職の時期・再就職の有無と年末調整・申告の要否（国税庁 No.2665・No.2674・No.1900・No.2030、2026年12月10日確認）
const patternRows: { case: string; nencho: string; shinkoku: string; jumin: string }[] = [
  {
    case: "1月〜11月に退職し、その年は再就職しない",
    nencho: "受けません（年の中途で退職した人は原則として対象外）",
    shinkoku: "義務は通常ありません。源泉徴収税額が納め過ぎであれば還付申告ができます",
    jumin: "確定申告をしない場合、市区町村への住民税の申告が必要な場合があります",
  },
  {
    case: "12月に支給されるべき給与の支払を受けた後に退職した",
    nencho: "退職した勤務先で年末調整の対象になります",
    shinkoku: "原則として不要です（医療費控除などを受ける場合は申告します）",
    jumin: "勤務先から給与支払報告書が提出されていれば、住民税の申告は不要です（横浜市の例）",
  },
  {
    case: "年内に再就職し、新しい勤務先に前職の源泉徴収票を提出した",
    nencho: "新しい勤務先で前職分を含めて年末調整されます",
    shinkoku: "原則として不要です",
    jumin: "勤務先から給与支払報告書が提出されていれば、住民税の申告は不要です（横浜市の例）",
  },
  {
    case: "年内に再就職したが、前職の源泉徴収票を提出しなかった",
    nencho: "前職の給与を確認できないため、前職分を含めた年末調整は行われません",
    shinkoku: "確定申告で精算します（給与2か所以上で、年末調整されなかった給与が20万円を超える場合は原則として申告義務があります）",
    jumin: "確定申告をすれば住民税の申告をしたものとみなされます",
  },
  {
    case: "パートタイマー等で、その年の給与総額が136万円以下で退職し、年内に他の勤務先から給与を受ける見込みがない",
    nencho: "退職した勤務先で年の中途の年末調整の対象になります",
    shinkoku: "原則として不要です",
    jumin: "勤務先から給与支払報告書が提出されていれば、住民税の申告は不要です（横浜市の例）",
  },
];

// 当サイト計算：令和8年分・給与収入のみ・社会保険料控除等を差し引く前（2026年12月10日）
const calcRows: { income: string; kyuyo: string; kiso: string; kazei: string; tax: string }[] = [
  { income: "1,200,000円", kyuyo: "460,000円", kiso: "1,040,000円", kazei: "0円", tax: "0円" },
  { income: "1,780,000円", kyuyo: "1,040,000円", kiso: "1,040,000円", kazei: "0円", tax: "0円" },
  { income: "1,800,000円", kyuyo: "1,060,000円", kiso: "1,040,000円", kazei: "20,000円", tax: "1,021円" },
  { income: "2,400,000円", kyuyo: "1,600,000円", kiso: "1,040,000円", kazei: "560,000円", tax: "28,588円" },
  { income: "3,000,000円", kyuyo: "2,020,000円", kiso: "1,040,000円", kazei: "980,000円", tax: "50,029円" },
];

export default function UnemploymentInsuranceTaxReturnPage() {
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
          { name: "失業保険をもらった年の確定申告" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          失業保険をもらった年の確定申告｜申告書への記載・年末調整なしの還付申告・必要書類と住民税
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月10日 | 公式資料の確認日: 2026年12月10日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】失業保険をもらった年に確定申告は必要か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              失業保険（雇用保険の基本手当）は非課税のため、受け取ったことを理由に確定申告が必要になることはなく、申告書に金額を記載する必要もありません。確定申告を検討すべきなのは、年の途中で退職して年末調整を受けていない場合です。この場合、還付申告をすると、退職までの給与から源泉徴収された所得税の一部または全部が戻る場合があります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・失業等給付には租税その他の公課を課することができません（雇用保険法第12条）</li>
              <li>・年の中途で退職した人は、12月の給与を受けた後の退職などを除き、年末調整の対象になりません（国税庁 No.2665）</li>
              <li>・年末調整を受けずに源泉徴収税額が納め過ぎとなっているときは、還付申告ができます（国税庁 No.2030）</li>
              <li>・当サイトの計算では、令和8年分は給与収入のみで178万円以下であれば、社会保険料控除を差し引く前でも所得税は0円になります</li>
              <li>・還付申告書は翌年1月1日から5年間提出できます。確定申告をしない場合は、住民税の申告が必要な市区町村があります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          退職後に失業保険を受け取った年は、「失業保険も所得として申告するのか」「会社で年末調整を受けていないが、自分で何かする必要があるのか」という点が分かりにくくなります。本記事では、国税庁の確定申告書等作成コーナー・タックスアンサー、e-Gov 法令API で取得した雇用保険法・所得税法・地方税法の条文、横浜市・名古屋市・新宿区の案内をもとに、申告の要否と手続きを整理しています。退職の時期別の整理表と、令和8年分の所得税の計算例は当サイトで作成しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          基本手当の受給要件や手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>で、受給中に配偶者の扶養に入れるかは<Link href="/knowledge/unemployment-insurance-fuyou/" className="text-blue-600 hover:underline">失業保険の受給中の扶養</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月10日"
          sources={[
            "国税庁 確定申告書等作成コーナー よくある質問（求職者給付・給与所得者で確定申告が必要な人・給与所得控除・基礎控除・税率・社会保険料控除・退職所得）",
            "国税庁 タックスアンサー No.1900・No.2030・No.2665・No.2674（国税庁ホームページ停止中のため、インターネットアーカイブの保存版で掲載内容を確認）",
            "雇用保険法 第10条・第12条・第56条の3、所得税法 第28条・第86条・第89条・第120条・第122条・第190条・第226条・別表第五、租税特別措置法 第29条の4・第41条の16の2、国税通則法 第74条、地方税法 第317条の2・第317条の3（e-Gov 法令API）",
            "横浜市 市民税・県民税の申告について・申告書に関するよくあるご質問、名古屋市 市民税・県民税の申告に関するQ＆A",
            "新宿区 非自発的失業者の国民健康保険料の軽減について",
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

        <section id="nontax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">失業保険は非課税で、確定申告書には記載しません</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第10条は、失業等給付を求職者給付・就職促進給付・教育訓練給付・雇用継続給付の4種類とし、基本手当は求職者給付に含まれます。同法第12条は「租税その他の公課は、失業等給付として支給を受けた金銭を標準として課することができない」と定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁の確定申告書等作成コーナーのよくある質問でも、雇用保険法第13条から第56条の2の規定に基づき支給される求職者給付は、同法第10条に規定する失業等給付に該当し、同法第12条の規定により課税されないと説明されています。そのため、基本手当の金額は確定申告書の収入金額・所得金額に含めず、申告書に記載する必要はありません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            一方、退職するまでに受け取った給与は給与所得として課税されます。退職金は退職所得として扱われ、「退職所得の受給に関する申告書」を提出していれば、支払の際に源泉徴収で精算されるため原則として確定申告は不要です。ただし、医療費控除などのために確定申告書を提出する場合は、退職所得の金額も記載する必要があります。退職金の源泉徴収票の見方は<Link href="/knowledge/retirement-allowance-withholding-slip/" className="text-blue-600 hover:underline">退職金の源泉徴収票</Link>でご説明しています。
          </p>
        </section>

        <section id="need" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">確定申告が必要か・還付申告ができるかの判断基準</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">確定申告の義務がある給与所得者</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁は、大部分の給与所得者は年末調整によって所得税額が確定するため確定申告の必要はないとしたうえで、次のような人（確定申告をすれば税金が還付される人を除きます）は確定申告をしなければならないと案内しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>給与の年間収入金額が2,000万円を超える人</li>
            <li>給与を1か所から受けていて、給与所得・退職所得以外の所得の合計額が20万円を超える人</li>
            <li>給与を2か所以上から受けていて、年末調整されなかった給与の収入金額と、給与所得・退職所得以外の所得との合計額が20万円を超える人（給与の収入金額から一定の所得控除を差し引いた金額が150万円以下で、給与所得・退職所得以外の所得が20万円以下の人は不要）</li>
            <li>退職所得について正規の方法で計算した税額が、源泉徴収された金額よりも多くなる人</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            年の途中で退職して再就職せず、給与が退職した勤務先の1か所のみで、副業などの所得が20万円以下の方は、上の条件に当てはまらないため、通常は確定申告の義務はありません。失業保険は非課税のため、この20万円の判定にも含まれません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">還付申告ができる場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁は、確定申告書を提出する義務のない人でも、給与等から源泉徴収された所得税額が年間の所得金額について計算した所得税額よりも多いときは、確定申告をすることで納め過ぎの所得税の還付を受けられるとしています。これを還付申告といい、具体例の1番目に「年の途中で退職し、年末調整を受けずに源泉徴収税額が納め過ぎとなっているとき」が挙げられています。根拠は所得税法第122条（還付等を受けるための申告）です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、国税庁は、源泉徴収された所得税額がない方（給与所得の源泉徴収票の源泉徴収税額が「0」の方など）は、申告しても還付される所得税額はないと説明しています。還付申告を検討する際は、まず源泉徴収票の「源泉徴収税額」欄をご確認ください。
          </p>
        </section>

        <section id="pattern" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職の時期・再就職の有無で見る年末調整と申告の要否（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁は、年の中途で行う年末調整の対象を、非居住者となった人、死亡退職した人、著しい心身の障害のために退職した人（再就職して給与を受け取る見込みのある人を除く）、12月に支給されるべき給与等の支払を受けた後に退職した人、給与の総額が136万円以下のパートタイマー等で年内に他の勤務先から給与を受ける見込みのない人に限っており、これら以外の年の中途で退職した人は年末調整の対象にならないとしています。当サイトでは、この基準と、中途就職者の年末調整・確定申告が必要な人の基準を組み合わせて、退職後のパターン別に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>退職・再就職の状況</th>
                  <th className={th}>年末調整</th>
                  <th className={th}>確定申告（所得税）</th>
                  <th className={th}>住民税</th>
                </tr>
              </thead>
              <tbody>
                {patternRows.map((r) => (
                  <tr key={r.case}>
                    <td className={td}>{r.case}</td>
                    <td className={td}>{r.nencho}</td>
                    <td className={td}>{r.shinkoku}</td>
                    <td className={td}>{r.jumin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月10日）。国税庁 タックスアンサー No.2665（令和8年4月1日現在法令等）・No.2674・No.1900・No.2030、横浜市「市民税・県民税の申告について」、地方税法第317条の3の記載によります。給与・退職所得以外の所得が20万円以下で、医療費控除などを受けない場合を想定しています。住民税の申告の要否は市区町村によって案内が異なるため、お住まいの市区町村でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表のとおり、失業保険を受け取る方の多くが当てはまる「年の途中で退職し、その年は再就職しない」場合は、確定申告の義務はないものの、年末調整を受けていないため還付申告で所得税が戻る可能性があります。国税庁は、中途就職者について、前職の給与や源泉徴収税額を源泉徴収票などで確認できないときは年末調整を行うことができず、確定申告で精算することになると説明しています。年内に再就職した方は、新しい勤務先に前職の源泉徴収票を提出できるか、早めにご確認ください。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職した年の所得税の計算例（令和8年分・当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁は、年末調整を「毎月の給与等から源泉徴収をした所得税および復興特別所得税の合計額と、その人が1年間に納めるべき所得税および復興特別所得税の額との差額を精算するもの」と説明しています。年の途中で退職して年末調整を受けないと、この精算が行われません。所得税法第86条の基礎控除は勤務した月数で減額される仕組みではないため、退職して年間の給与収入が少なくなると、年間の所得税額が源泉徴収された額を下回る場合があります。令和8年分の所得税では、次の金額が適用されます（e-Gov 法令API で2026年12月10日に確認した、令和8年12月1日施行の改正後の条文による）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>給与所得控除は、所得税法第28条第3項では最低額69万円ですが、令和8年・令和9年は租税特別措置法第29条の4により、給与収入220万円以下の場合は74万円です。給与収入74万1,000円以上219万1,000円未満の給与所得は「給与収入−74万円」です</li>
            <li>基礎控除は62万円（合計所得金額2,350万円以下、所得税法第86条）に、令和8年分は租税特別措置法第41条の16の2により、合計所得金額489万円以下なら42万円が加算され、104万円です</li>
            <li>税率は課税所得195万円以下の部分が5%、195万円超330万円以下の部分が10%です（所得税法第89条）。所得税とあわせて、基準所得税額の2.1%の復興特別所得税を申告します</li>
          </ul>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-7 mb-4">
            <p className="font-bold mb-1">計算例：6月末に退職し、1〜6月の給与が月30万円（賞与なし）の場合（当サイト計算）</p>
            <p>給与収入 300,000円 × 6か月 ＝ 1,800,000円</p>
            <p>給与所得 1,800,000円 − 740,000円 ＝ 1,060,000円（租税特別措置法第29条の4の「収入金額から74万円を控除した残額」の区分）</p>
            <p>基礎控除 620,000円 ＋ 420,000円 ＝ 1,040,000円（合計所得金額106万円は489万円以下）</p>
            <p>課税所得 1,060,000円 − 1,040,000円 − 社会保険料控除 ＝ 20,000円 − 社会保険料控除</p>
            <p>→ 社会保険料控除が2万円以上あれば課税所得は0円となり、1〜6月に源泉徴収された所得税は全額が還付の対象になります</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料控除には、退職した勤務先の給与から差し引かれた健康保険料・厚生年金保険料・雇用保険料（源泉徴収票の「社会保険料等の金額」欄）に加え、退職後にご自身で支払った国民健康保険料（税）や国民年金保険料も含まれます。国税庁は、控除できる金額はその年に実際に支払った金額または給与から差し引かれた金額の全額であると説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与収入の金額ごとに、社会保険料控除などを差し引く前の所得税額を当サイトで計算すると次のとおりです。実際の税額は、社会保険料控除などを差し引くため、この表の金額より少なくなります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>退職した年の給与収入</th>
                  <th className={th}>給与所得（別表第五）</th>
                  <th className={th}>基礎控除（令和8年分）</th>
                  <th className={th}>課税所得（社会保険料控除前）</th>
                  <th className={th}>所得税＋復興特別所得税（社会保険料控除前）</th>
                </tr>
              </thead>
              <tbody>
                {calcRows.map((r) => (
                  <tr key={r.income}>
                    <td className={td}>{r.income}</td>
                    <td className={td}>{r.kyuyo}</td>
                    <td className={td}>{r.kiso}</td>
                    <td className={td}>{r.kazei}</td>
                    <td className={td}>{r.tax}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月10日）。給与所得は、給与収入220万円以下は租税特別措置法第29条の4（収入−74万円）、220万円超は所得税法別表第五（令和8年12月1日施行の改正後）の該当区分の値です（240万円→160万円、300万円→202万円）。基礎控除は所得税法第86条と租税特別措置法第41条の16の2の合計です。税額は課税所得×5%（所得税法第89条、国税庁の速算表では195万円以下は税率5%・控除額0円）に、復興特別所得税として基準所得税額×2.1%を加えています（例：560,000円×5%＝28,000円、28,000円×2.1%＝588円、合計28,588円）。給与以外の所得がなく、社会保険料控除以外の所得控除がない場合の目安です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            給与収入のみの場合、給与所得控除74万円と基礎控除104万円を合わせた178万円以下であれば、社会保険料控除を差し引く前でも所得税は0円になります。令和7年分は給与所得控除の最低額が65万円、合計所得金額132万円以下の基礎控除が95万円であったため、同じ計算で160万円以下でした。基準が変わっているため、年をまたいで比較する際はご注意ください。給与収入と給与所得の違いは<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            戻ってくる金額は「源泉徴収票の源泉徴収税額 − 年間の所得税額」です。源泉徴収税額は給与の額や扶養親族の数などで異なるため、本記事では金額を示していません。確定申告書等作成コーナーで源泉徴収票の金額を入力すると、還付される金額が計算されます。
          </p>
        </section>

        <section id="documents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">還付申告に必要な書類と記載する内容</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職した年の還付申告では、主に次の書類を用意します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><span className="font-medium">給与所得の源泉徴収票（退職した勤務先から交付）</span>：確定申告書等作成コーナーでは、給与の収入は勤務先等から交付された給与所得の源泉徴収票を基に入力するよう案内されています。所得税法第226条第1項により、給与の支払者は、年の中途で退職した人について退職の日以後1か月以内に源泉徴収票を交付しなければならないとされています</li>
            <li><span className="font-medium">退職後に支払った国民健康保険料（税）・国民年金保険料の金額が分かるもの</span>：社会保険料控除の入力に使います</li>
            <li><span className="font-medium">生命保険料・地震保険料の控除証明書、医療費の明細など</span>：該当する控除がある場合に使います。国税庁は、年末調整未済の方が勤務先に控除証明書を提出していて原本が手元にない場合は、勤務先から返却を受けて各所得控除の入力画面で入力するよう案内しています</li>
            <li><span className="font-medium">退職所得の源泉徴収票</span>：退職金を受け取り、医療費控除などのために確定申告書を提出する場合は、退職所得の金額も記載します</li>
            <li><span className="font-medium">マイナンバーが確認できる書類・還付金の振込先口座</span>：申告書に記載します</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険受給資格者証に記載された基本手当の金額は、確定申告書には記載しません。ただし、後述の国民健康保険料の軽減では雇用保険受給資格者証が必要になるため、保管しておくことをおすすめします。
          </p>
          <p className="text-slate-600 leading-relaxed">
            源泉徴収票が届かない場合は、まず退職した勤務先にご確認ください。源泉徴収票の交付期限や届かないときの対応は<Link href="/knowledge/retirement-allowance-withholding-slip/" className="text-blue-600 hover:underline">退職金の源泉徴収票</Link>で、退職時に受け取る書類の全体は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>でご説明しています。
          </p>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">申告の時期と期限（還付申告は5年間）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            確定申告の義務がある場合の申告期間は、所得税法第120条により翌年2月16日から3月15日までです。令和8年分の場合、令和9年2月16日（火）から3月15日（月）までとなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            還付申告は、国税庁によると確定申告期間とは関係なく、その年の翌年1月1日から5年間提出することができます。令和8年分の還付申告は令和9年1月1日から提出でき、2月16日を待つ必要はありません。提出先は、提出するときの納税地を所轄する税務署長です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            国税庁ホームページは2026年12月9日から不審な通信の検知により一時停止していますが、同庁の告知では、停止期間中も確定申告書等作成コーナーとe-Taxは利用できるとされています（2026年12月10日確認）。
          </p>
        </section>

        <section id="local" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">住民税・国民健康保険への影響</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">住民税：失業保険は含まれず、退職した年の給与は翌年度に課税されます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第12条の「租税その他の公課」には住民税も含まれます。横浜市も、市民税・県民税の申告に関するよくあるご質問で、遺族年金・障害者年金・雇用保険等は非課税所得となると案内しています。住民税は1月1日から12月31日までの1年間の所得に対して翌年に課税されるため、退職した年の給与所得は翌年度の住民税の計算に含まれますが、失業保険の金額は含まれません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            地方税法第317条の3により、所得税の確定申告書を提出した場合は、住民税の申告書が提出されたものとみなされます。一方、確定申告をしない場合、横浜市は「給与所得のみで、年の途中で退職し、再就職していない人」を市民税・県民税の申告が必要な人に挙げています。名古屋市は、前年中に所得がなかった方は申告の必要はないものの、国民健康保険料の算定や証明発行の資料となるため申告書の提出をすすめています。還付申告をすれば住民税の申告を兼ねられるため、当サイトでは、源泉徴収税額がある方は還付申告を先に検討することをおすすめしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職した年の住民税の納め方（退職時の一括徴収・普通徴収への切り替え）は<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">国民健康保険料：非自発的失業者の軽減</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職後に国民健康保険に加入した場合、保険料は前年の所得をもとに計算されます。新宿区は、離職日時点で65歳未満で、ハローワークで雇用保険の特定受給資格者（離職理由コード11・12・21・22・31・32）または特定理由離職者（同23・33・34）と認められた方について、本人の前年の給与所得を100分の30として保険料を計算する軽減を案内しています。軽減期間は離職日の翌日の属する月から、その月の属する年度の翌年度末までで、届出には雇用保険受給資格者証または雇用保険受給資格通知が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            対象コードや必要書類、届出の方法は市区町村によって異なる場合があるため、お住まいの市区町村の国民健康保険の窓口でご確認ください。任意継続と国民健康保険の比較は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>をご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>基本手当の受給要件・給付制限・手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>受給中の健康保険・税の扶養：<Link href="/knowledge/unemployment-insurance-fuyou/" className="text-blue-600 hover:underline">失業保険の受給中に扶養に入れるか</Link></li>
            <li>早期に再就職した場合：<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link></li>
            <li>退職金の源泉徴収票と確定申告：<Link href="/knowledge/retirement-allowance-withholding-slip/" className="text-blue-600 hover:underline">退職金の源泉徴収票</Link></li>
            <li>退職後の住民税：<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link></li>
            <li>給与収入と所得の関係：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月10日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁 確定申告書等作成コーナー よくある質問「雇用保険法上の求職者給付を受給している配偶者」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat22a/cid021.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat22a/cid021.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「給与所得者で確定申告が必要な人とは」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat213/cid405.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat213/cid405.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「確定申告とは」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat20/cid922.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat20/cid922.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「給料、賃金、賞与などの収入がある場合」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat21e/cid443.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat21e/cid443.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「年末調整未済の方が源泉徴収票に記載された控除を入力する方法」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat213/cid537.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat213/cid537.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「給与所得控除とは」（令和7年分）：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat213/cid160.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat213/cid160.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「基礎控除とは」（令和7年分）：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat22c/cid065.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat22c/cid065.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「所得税の税率とは」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat24/cat240/cid057.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat24/cat240/cid057.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「社会保険料控除とは」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat222/cid072.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat22/cat222/cid072.html</a></li>
            <li>国税庁 確定申告書等作成コーナー よくある質問「退職金の収入がある場合」：<a href="https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat21e/cid458.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keisan.nta.go.jp/r7yokuaru/cat2/cat21/cat21e/cid458.html</a></li>
            <li>国税庁 タックスアンサー No.1900 給与所得者で確定申告が必要な人：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm</a></li>
            <li>国税庁 タックスアンサー No.2030 還付申告：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2030.htm</a></li>
            <li>国税庁 タックスアンサー No.2665 年末調整の対象となる人：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2665.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2665.htm</a></li>
            <li>国税庁 タックスアンサー No.2674 中途就職者の年末調整：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm</a></li>
            <li>※国税庁ホームページ（www.nta.go.jp）は2026年12月9日から一時停止中のため、上記タックスアンサー4件は2026年12月10日にインターネットアーカイブの保存版（2026年6月〜12月保存）で掲載内容を確認しています</li>
            <li>e-Gov 法令API 雇用保険法 第10条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=10" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=10</a></li>
            <li>e-Gov 法令API 雇用保険法 第12条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=12</a></li>
            <li>e-Gov 法令API 雇用保険法 第56条の3：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=56_3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=56_3</a></li>
            <li>e-Gov 法令API 所得税法 第28条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=28" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=28</a></li>
            <li>e-Gov 法令API 所得税法 第86条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=86" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=86</a></li>
            <li>e-Gov 法令API 所得税法 第89条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=89" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=89</a></li>
            <li>e-Gov 法令API 所得税法 第120条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=120" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=120</a></li>
            <li>e-Gov 法令API 所得税法 第122条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=122" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=122</a></li>
            <li>e-Gov 法令API 所得税法 第190条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=190" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=190</a></li>
            <li>e-Gov 法令API 所得税法 第226条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=226</a></li>
            <li>e-Gov 法令API 所得税法（別表第五、附則（令和8年3月31日法律第12号）第3条・第9条を含む全文）：<a href="https://laws.e-gov.go.jp/api/1/lawdata/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/lawdata/340AC0000000033</a></li>
            <li>e-Gov 法令API v2 租税特別措置法（2026年12月1日施行の改正後。第29条の4・第41条の16の2）：<a href="https://laws.e-gov.go.jp/api/2/law_data/332AC0000000026?asof=2026-12-10" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/332AC0000000026?asof=2026-12-10</a></li>
            <li>e-Gov 法令API 国税通則法 第74条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=337AC0000000066;article=74" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=337AC0000000066;article=74</a></li>
            <li>e-Gov 法令API 地方税法 第317条の2：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=317_2" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=317_2</a></li>
            <li>e-Gov 法令API 地方税法 第317条の3：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=317_3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=325AC0000000226;article=317_3</a></li>
            <li>横浜市「市民税・県民税の申告について」：<a href="https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/kojin-shiminzei-shosai/shiminzei-shinkoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/kojin-shiminzei-shosai/shiminzei-shinkoku.html</a></li>
            <li>横浜市「市民税・県民税申告書に関するよくあるご質問」：<a href="https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/sinkokusitumon.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/kojin-shiminzei-kenminzei/sinkokusitumon.html</a></li>
            <li>名古屋市「昨年中所得がなかった場合、市民税・県民税の申告は？」：<a href="https://www.city.nagoya.jp/kurashi/zeikin/1035069/1012012/1012022/1033974/1012028.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.nagoya.jp/kurashi/zeikin/1035069/1012012/1012022/1033974/1012028.html</a></li>
            <li>新宿区「非自発的失業者の国民健康保険料の軽減について」：<a href="https://www.city.shinjuku.lg.jp/hoken/hoken02_000102.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.shinjuku.lg.jp/hoken/hoken02_000102.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "失業保険の受給中に扶養に入れるか【基本手当日額3,611円の基準】", href: "/knowledge/unemployment-insurance-fuyou/" },
              { name: "退職金の源泉徴収票の見方と確定申告が必要なケース", href: "/knowledge/retirement-allowance-withholding-slip/" },
              { name: "退職後の手続き【健康保険・年金・失業給付】", href: "/knowledge/after-resignation-procedures/" },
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
