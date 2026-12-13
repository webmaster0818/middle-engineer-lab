import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "休職中のボーナスは出る？｜支給日在籍要件・休職月数別の日割り試算・育休中の社会保険料・傷病手当金との関係を法令と判例で整理【2026年】";
const DESCRIPTION =
  "休職中のボーナスは法律で支給が義務付けられておらず、就業規則の支給要件と算定方法で決まります。支給日在籍要件と出勤率要件の判例、育児休業を理由とする不利益な算定の禁止、賞与の社会保険料免除、傷病手当金との関係を法令で整理し、休職月数別の日割り試算を掲載しました。";
const URL = "/knowledge/bonus-during-leave/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "賞与は法律で支給が義務付けられていないこと" },
  { id: "rules", label: "休職中の賞与を決める3つの規定（在籍要件・出勤率要件・欠勤控除）" },
  { id: "cases", label: "判例：支給日在籍要件（大和銀行事件）と出勤率90％条項（東朋学園事件）" },
  { id: "simulation", label: "休職月数別の日割り試算表（当サイト計算）" },
  { id: "kinds", label: "休職の種類別の扱い：私傷病休職・産前産後休業・育児休業・介護休業" },
  { id: "premium", label: "休職中に支給された賞与の社会保険料" },
  { id: "benefits", label: "傷病手当金・育児休業給付金と賞与の関係" },
  { id: "jobchange", label: "休職中に転職する場合の賞与と退職日" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "休職中でもボーナスはもらえますか？",
    a: "会社の就業規則（賃金規程）の定めによります。賞与は労働基準法その他の法律で支給が義務付けられたものではなく、支給の有無・算定期間・計算方法は会社ごとに決まります。休職中も会社に在籍しているため「支給日に在籍していること」という要件は満たしますが、算定期間に勤務していない期間がある場合は、欠勤控除や出勤率の要件によって減額または不支給となることがあります。",
  },
  {
    q: "休職するとボーナスはどのくらい減りますか？",
    a: "会社の算定方法によって異なります。算定期間のうち勤務しなかった期間を日割りで差し引く方式であれば、算定期間6か月のうち2か月休職した場合は約3分の2（66.7％）、3か月なら50％が目安です（当サイト計算。実際は所定労働日数で計算されます）。一方、「出勤率90％以上の者に支給する」といった要件がある場合、6か月のうち約0.6か月を超えて休むと要件を満たさず不支給となる計算になります。",
  },
  {
    q: "育児休業中のボーナスを減らされるのは違法ですか？",
    a: "育児休業をした期間を日割りで算定対象期間から差し引く減額は、厚生労働省の指針で不利益な取扱いに該当しないとされています。一方、休業した期間を超えて働かなかったものとして扱うことは、育児・介護休業法第10条で禁止される不利益な取扱い（賞与等において不利益な算定を行うこと）に該当するとされています。最高裁判所も、産前産後休業の日数等を出勤率の計算で欠勤扱いとし、賞与を全額不支給とする規定を公序に反し無効と判断しています（平成15年12月4日判決）。",
  },
  {
    q: "休職中にボーナスが出たら社会保険料はかかりますか？",
    a: "私傷病による休職中に賞与が支給された場合は、通常どおり標準賞与額に応じた健康保険料・厚生年金保険料がかかります。産前産後休業中は保険料が免除されます。育児休業中は、令和4年10月1日以降に開始した育児休業等の場合、賞与月の末日を含んで連続した1か月を超える育児休業等を取得した場合に限り、賞与にかかる保険料が免除されます（日本年金機構）。",
  },
  {
    q: "傷病手当金を受けている間にボーナスが出たら、傷病手当金は減りますか？",
    a: "健康保険法第108条が傷病手当金との調整の対象としているのは「報酬」で、同法第3条第5項は、3か月を超える期間ごとに受けるものを「報酬」から除いています。このため条文上は、年2回の賞与は傷病手当金の調整の対象になりません。ただし、賞与の名称で毎月支払われるものなどは扱いが異なる可能性があるため、加入している健康保険の保険者にご確認ください。",
  },
  {
    q: "休職中に転職する場合、ボーナスをもらってから退職できますか？",
    a: "就業規則に支給日在籍要件がある場合、支給日より前に退職すると賞与を受け取れません。最高裁判所は、支給日在籍要件を定めた就業規則のもとで、支給日前に退職した者は賞与の受給権を有しないと判断しています（昭和57年10月7日判決）。退職日を決める前に、賞与の支給日・在籍要件・算定期間と、傷病手当金の継続給付の条件をあわせてご確認ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト計算（2026年12月13日）。算定期間6か月・基準額60万円（仮定）・月単位の日割り
const simRows: { months: string; rate: string; ratio: string; amount: string; ninety: string }[] = [
  { months: "0か月", rate: "100.0％", ratio: "100.0％", amount: "60万0,000円", ninety: "支給（要件を満たす）" },
  { months: "0.5か月（約半月）", rate: "91.7％", ratio: "91.7％", amount: "55万0,000円", ninety: "支給（要件を満たす）" },
  { months: "1か月", rate: "83.3％", ratio: "83.3％", amount: "50万0,000円", ninety: "不支給" },
  { months: "2か月", rate: "66.7％", ratio: "66.7％", amount: "40万0,000円", ninety: "不支給" },
  { months: "3か月", rate: "50.0％", ratio: "50.0％", amount: "30万0,000円", ninety: "不支給" },
  { months: "4か月", rate: "33.3％", ratio: "33.3％", amount: "20万0,000円", ninety: "不支給" },
  { months: "5か月", rate: "16.7％", ratio: "16.7％", amount: "10万0,000円", ninety: "不支給" },
  { months: "6か月（算定期間の全部）", rate: "0.0％", ratio: "0.0％", amount: "0円", ninety: "不支給" },
];

// 当サイト作成：健康保険法・育児・介護休業法・厚生労働省指針・日本年金機構の案内から整理（2026年12月13日確認）
const kindRows: { kind: string; law: string; calc: string; premium: string }[] = [
  {
    kind: "私傷病（業務外の病気・けが）による休職",
    law: "休職の定義・期間・賞与の扱いについて労働基準法に定めはありません。会社の就業規則で決まります",
    calc: "就業規則の算定方法（欠勤控除・出勤率要件など）がそのまま適用されます",
    premium: "免除の制度はありません。賞与が支給されれば標準賞与額に応じて保険料がかかります",
  },
  {
    kind: "産前産後休業",
    law: "男女雇用機会均等法第9条第3項（妊娠・出産等を理由とする不利益取扱いの禁止）と同法に基づく指針",
    calc: "同法に基づく指針では、賞与の算定に当たり不就労期間や労働能率が低下した割合を超えて不支給とすることは不利益取扱いに当たるとされています（大阪府の労働相談資料による）。出勤率要件で全額不支給とする規定を無効とした判例があります",
    premium: "休業期間中の月の保険料が免除されます（健康保険法第159条の3）",
  },
  {
    kind: "育児休業",
    law: "育児・介護休業法第10条（不利益取扱いの禁止）と指針（平成21年厚生労働省告示第509号）",
    calc: "休業期間を日割りで控除するのは不利益取扱いに該当しません。休業期間を超えて働かなかったものとして扱うのは不利益な算定に該当します",
    premium: "賞与月の末日を含む連続した1か月を超える育児休業等の場合に、賞与の保険料が免除されます（令和4年10月1日以降に開始した育児休業等）",
  },
  {
    kind: "介護休業",
    law: "育児・介護休業法第16条（不利益取扱いの禁止）と同じ指針",
    calc: "育児休業と同じく、休業期間を超えて働かなかったものとして扱うのは不利益な算定に該当します",
    premium: "保険料免除の対象に含まれていません（健康保険法第159条・第159条の3は産前産後休業と育児休業等が対象）",
  },
];

// 当サイト作成：健康保険法第159条第1項と日本年金機構の案内にもとづく例（賞与支給日を12月10日とした場合）
const premiumRows: { period: string; bonus: string; monthly: string }[] = [
  {
    period: "11月1日〜翌年3月31日",
    bonus: "免除される（12月31日を含み、連続して1か月を超える）",
    monthly: "11月〜翌年3月の5か月分が免除される（開始月から、終了日の翌日（4月1日）の属する月の前月まで）",
  },
  {
    period: "12月20日〜12月31日（12日間）",
    bonus: "免除されない（12月31日を含むが、1か月以下）",
    monthly: "12月分が免除される（開始月の12月と終了日の翌日の1月が異なるため）",
  },
  {
    period: "12月1日〜12月30日（30日間）",
    bonus: "免除されない（月末の12月31日が育児休業等の期間に含まれない）",
    monthly: "12月分が免除される（同じ月内で14日以上の育児休業等）",
  },
];

export default function BonusDuringLeavePage() {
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
          { name: "休職中のボーナス" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          休職中のボーナスは出る？｜支給日在籍要件・休職月数別の日割り試算・育休中の社会保険料・傷病手当金との関係を法令と判例で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】休職中のボーナスは出るか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              休職中にボーナス（賞与）が出るかどうか、いくら減るかは、勤務先の就業規則（賃金規程）の支給要件と算定方法で決まります。賞与は労働基準法その他の法律で支給が義務付けられたものではないためです。休職中も在籍しているため支給日在籍要件は満たしますが、算定期間に休んだ期間があれば、日割りの減額や出勤率の要件によって減額・不支給となることがあります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・算定期間6か月のうち休職が1か月なら約83％、3か月なら50％が日割り減額の目安です（当サイト計算）</li>
              <li>・育児休業・介護休業は、休業期間を日割りで差し引くまでは認められ、それを超える減額は不利益な取扱いとされています（厚生労働省の指針）</li>
              <li>・出勤率90％以上を支給要件とし、産前産後休業等を欠勤扱いして全額不支給とする規定を、最高裁判所は公序に反し無効としました（平成15年）</li>
              <li>・休職中に支給された賞与にも社会保険料がかかります。免除されるのは産前産後休業と、一定の条件を満たす育児休業の場合です</li>
              <li>・傷病手当金の調整の対象は「報酬」で、3か月を超える期間ごとに受ける賞与は条文上、調整の対象外です（健康保険法第3条第5項・第108条）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、私傷病による休職、産前産後休業、育児休業、介護休業の期間中のボーナスについて、労働基準法・健康保険法・育児・介護休業法の条文（e-Gov法令API）、厚生労働省のモデル就業規則と指針、日本年金機構と協会けんぽの案内、最高裁判所の判決をもとに整理しています。休職月数ごとの減額の目安は、当サイトで計算した試算表で示しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          休職中の転職活動の進め方と傷病手当金の継続給付は<Link href="/knowledge/kyushoku-job-change/" className="text-blue-600 hover:underline">休職中の転職活動</Link>で、賞与の支給日を踏まえた退職時期は<Link href="/knowledge/bonus-timing/" className="text-blue-600 hover:underline">夏ボーナス後に転職するベストタイミング</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "e-Gov 法令API v2：労働基準法 第24条・第89条、健康保険法 第3条・第45条・第99条・第108条・第159条・第159条の3、育児・介護休業法 第10条・第16条、男女雇用機会均等法 第9条",
            "厚生労働省 モデル就業規則（令和7年12月）、子の養育又は家族の介護を行い、又は行うこととなる労働者の職業生活と家庭生活との両立が図られるようにするために事業主が講ずべき措置等に関する指針、Q&A～育児休業等給付～",
            "最高裁判所 昭和57年10月7日第一小法廷判決（昭和56(オ)661）、平成15年12月4日第一小法廷判決（平成13(受)1066）",
            "日本年金機構「従業員が育児休業等を取得・延長したときの手続き」「厚生年金保険料等の免除（産前産後休業・育児休業等期間）」",
            "協会けんぽ 傷病手当金・傷病手当金支給申請書 記入の手引き、雇用保険事務手続きの手引き【第3編】（令和8年8月版）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与は法律で支給が義務付けられていないこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のモデル就業規則（令和7年12月）は、賞与の条文の解説で「賞与は、労基法その他の法律によって設けることが義務付けられているものではありません」としたうえで、賞与を支給する場合は、就業規則に支給対象時期、賞与の算定基準、査定期間、支払方法等を明確にしておくことが必要であるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第89条第4号は、「臨時の賃金等（退職手当を除く。）」の定めをする場合には、これに関する事項を就業規則に記載しなければならないと定めています。また、同法第24条第2項は、賃金の毎月払い・一定期日払いの原則について、「臨時に支払われる賃金、賞与その他これに準ずるもので厚生労働省令で定める賃金」を例外としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の意味については、行政解釈（昭和22年9月13日発基第17号）が、賞与を「定期又は臨時に、原則として労働者の勤務成績に応じて支給されるものであって、その支給額が予め確定されていないもの」と定義しているとされています。当サイトでは通達の原文を厚生労働省のサイトで確認できなかったため、大阪府の労働相談資料（令和8年3月更新）に引用された文言を掲載しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、モデル就業規則は、休職についても「休職の定義、休職期間の制限、復職等については、労基法に定めはありません」と解説しています。休職中の賞与の扱いは、法律ではなく、会社の就業規則の休職の規定と賞与の規定を組み合わせて確認することになります。
          </p>
        </section>

        <section id="rules" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">休職中の賞与を決める3つの規定（在籍要件・出勤率要件・欠勤控除）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            休職中の賞与が支給されるか、いくら減るかは、主に次の3種類の規定で決まります。勤務先の就業規則・賃金規程で、それぞれの有無と内容をご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">支給日在籍要件（基準日在籍要件）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            モデル就業規則第50条の規程例は「賞与は、原則として、下記の算定対象期間に在籍した労働者に対し、会社の業績等を勘案して下記の支給日に支給する」としています。同解説は、賞与の支給対象者を一定の日（例えば6月1日や12月1日、又は賞与支給日）に在籍した者とする規定を設けることで、期間の途中で退職等し、その日に在職しない者には支給しないことも可能であるとしています。休職は在籍したまま就労義務を免除する扱いのため、休職中であることだけで在籍要件を欠くことにはなりません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">出勤率要件</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            「算定期間の出勤率が一定以上の者に支給する」という要件です。休職期間を欠勤として出勤率を計算する規定であれば、休職が一定の長さを超えると賞与が全額支給されないことになります。後述の東朋学園事件では、出勤率90％以上を支給要件とする規定が問題となりました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">算定期間中の欠勤控除・日割り</h3>
          <p className="text-slate-600 leading-relaxed">
            「基準額から、算定期間中の欠勤日数に応じて減額する」という算定方法です。モデル就業規則第50条第2項の規程例は「賞与の額は、会社の業績及び労働者の勤務成績などを考慮して各人ごとに決定する」としており、休職期間をどう扱うかは各社の規程によります。また、賞与に人事評価（査定）を反映する会社では、休職期間中の評価の扱いも支給額に影響します。
          </p>
        </section>

        <section id="cases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">判例：支給日在籍要件（大和銀行事件）と出勤率90％条項（東朋学園事件）</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">支給日在籍要件：最高裁判所 昭和57年10月7日判決</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            裁判所の裁判例検索によると、最高裁判所第一小法廷は昭和57年10月7日（昭和56(オ)661）、就業規則が「賞与は決算期毎の業績により支給日に在籍している者に対し各決算期につき一回支給する」と改訂された事案で、改訂前から支給日に在籍している者に対してのみ賞与を支給する慣行があり、改訂がその慣行を明文化したものであって内容にも合理性がある場合には、「賞与の支給日前に退職した者は当該賞与の受給権を有しない」と判断しました。厚生労働省の「確かめよう労働条件」も、この判決を大和銀行事件として紹介し、支給日または一定の基準日に在籍する者のみに賞与を支給する取扱いは有効であるとされていると説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">出勤率90％条項：最高裁判所 平成15年12月4日判決</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            最高裁判所第一小法廷は平成15年12月4日（平成13(受)1066、東朋学園事件）、出勤率が90％以上の従業員を賞与の支給対象とする就業規則の条項について、出勤率の計算で産前産後休業の日数を出勤すべき日数に含め、産前産後休業の日数と育児のための勤務時間短縮措置で短縮された時間を出勤した日数に含めない定めを、公序に反し無効と判断しました。判決は、年間総収入に占める賞与の比重が高く、不支給となった場合の経済的不利益が大きいこと、産前産後休業を取得するなどしただけで支給を受けられなくなる可能性が高いことを理由に挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で同判決は、賞与の額を欠勤日数に応じて減額する計算式について、「賞与の額を一定の範囲内でその欠勤日数に応じて減額するにとどまるもの」であり、産前産後休業の日数等を欠勤として減額の対象とすることは「直ちに公序に反し無効なものということはできない」としています。判決は、労働基準法第65条は産前産後休業が有給であることまで保障したものではなく、不就労期間を出勤として扱うかどうかは原則として労使間の合意に委ねられているとも述べています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このように、判例では「全額を不支給とする出勤率要件」と「休んだ日数に応じた減額」が区別されています。ただし、この判決は産前産後休業と育児のための勤務時間短縮措置に関するものです。私傷病による休職について出勤率要件や欠勤控除がどこまで認められるかは、この判決から直ちには決まりません。
          </p>
        </section>

        <section id="simulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">休職月数別の日割り試算表（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、算定期間6か月の賞与について、休職した月数ごとに、(1) 休職期間を日割りで差し引く方式と、(2) 出勤率90％以上を支給要件とする方式で、支給額がどう変わるかを計算しました。基準額は計算を分かりやすくするための仮定の金額（60万円）で、平均的な賞与額を示すものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>算定期間6か月のうち休職した期間</th>
                  <th className={th}>出勤率</th>
                  <th className={th}>日割り後の支給割合</th>
                  <th className={th}>(1) 日割り方式の支給額（基準額60万円の場合）</th>
                  <th className={th}>(2) 出勤率90％以上を支給要件とする場合</th>
                </tr>
              </thead>
              <tbody>
                {simRows.map((r) => (
                  <tr key={r.months}>
                    <td className={td}>{r.months}</td>
                    <td className={td}>{r.rate}</td>
                    <td className={td}>{r.ratio}</td>
                    <td className={td}>{r.amount}</td>
                    <td className={td}>{r.ninety}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月13日）。計算方法：出勤率＝（6か月−休職した月数）÷6か月、日割り方式の支給額＝基準額60万円×出勤率。出勤率90％の境目は6か月×10％＝0.6か月です。各月の所定労働日数が同じものと仮定した月単位の計算で、実際の賞与は会社の規程に従い、所定労働日数・欠勤日数・人事評価・会社業績などにより計算されます。就業規則の規定例を示すものではなく、計算方法の目安です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            日割り方式では休職した期間に比例して減額されますが、出勤率要件がある場合は、算定期間6か月のうち約0.6か月（所定労働日数が月20日であれば約12日）を超えて休むと、残りの期間に勤務していても賞与が支給されない計算になります。休職に入る時期や復職の時期によって、どの算定期間に休職期間が含まれるかも変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            育児休業と介護休業については、後述の厚生労働省の指針により、(1) の日割り方式までは不利益な取扱いに該当しないとされ、休業期間を超えて働かなかったものとして扱うことは不利益な算定に該当するとされています。休職前の賞与の水準を公的統計で確認したい場合は<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link>をご覧ください。
          </p>
        </section>

        <section id="kinds" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">休職の種類別の扱い：私傷病休職・産前産後休業・育児休業・介護休業</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            休職・休業の理由によって、賞与の算定を法律がどこまで制限しているかが異なります。当サイトで法令と公的資料から整理すると、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>休職・休業の種類</th>
                  <th className={th}>関係する法令・指針</th>
                  <th className={th}>賞与の算定についての考え方</th>
                  <th className={th}>賞与にかかる社会保険料</th>
                </tr>
              </thead>
              <tbody>
                {kindRows.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.law}</td>
                    <td className={td}>{r.calc}</td>
                    <td className={td}>{r.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月13日）。厚生労働省 モデル就業規則（令和7年12月）、育児・介護休業法第10条・第16条、厚生労働省告示第509号の指針、健康保険法第159条・第159条の3、日本年金機構の案内、大阪府「賞与の決定と支払い」（令和8年3月更新）、最高裁判所平成15年12月4日判決をもとに整理しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2 mt-6">育児休業・介護休業：厚生労働省の指針の内容</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児・介護休業法第10条は、育児休業の申出や取得を理由とする解雇その他不利益な取扱いを禁止し、第16条は介護休業について同様に定めています。同法に基づく指針（平成21年厚生労働省告示第509号、令和6年9月11日厚生労働省告示第286号まで改正）は、不利益な取扱いの例に「減給をし、又は賞与等において不利益な算定を行うこと」を挙げ、その内容を次のように説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>賞与の算定に当たり現に勤務した日数を考慮する場合に、休業した期間などに相当する日数を日割りで算定対象期間から控除するなど、専ら育児休業等により労務を提供しなかった期間を働かなかったものとして取り扱うことは、不利益な取扱いには該当しない</li>
            <li>休業期間などに相当する日数を超えて働かなかったものとして取り扱うことは、不利益な算定を行うことに該当する</li>
            <li>実際には労務の不提供が生じていないにもかかわらず、育児休業等の申出等をしたことのみをもって賞与を減額することも、不利益な算定に該当する</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">私傷病による休職</h3>
          <p className="text-slate-600 leading-relaxed">
            私傷病による休職には、育児・介護休業法のような不利益取扱いの禁止規定はありません。賞与の算定は就業規則の定めに従い、モデル就業規則第45条の解説も、欠勤等で労働しなかった日・時間については賃金を支払う必要はないとしています。情報通信業のメンタルヘルス不調の状況は<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link>で公的統計をもとにご紹介しています。
          </p>
        </section>

        <section id="premium" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">休職中に支給された賞与の社会保険料</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第3条第6項は「賞与」を、労働の対償として受けるもののうち「三月を超える期間ごとに受けるもの」と定義し、同法第45条は、賞与を受けた月に、その賞与額の1,000円未満を切り捨てた額を標準賞与額とすると定めています（健康保険の標準賞与額は年度の累計573万円が上限）。休職中であっても賞与が支給されれば、標準賞与額に応じた保険料がかかります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">産前産後休業中の賞与</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第159条の3は、産前産後休業をしている被保険者について事業主が申出をしたときは、産前産後休業を開始した日の属する月から終了する日の翌日が属する月の前月までの期間、保険料を徴収しないと定めています。日本年金機構も、事業主の申出により被保険者・事業主の両方の負担が免除され、免除期間は将来の年金額の計算で保険料を納めた期間として扱われると案内しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">育児休業中の賞与（令和4年10月以降の要件）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は、賞与にかかる保険料（育児休業等期間に月末が含まれる月に支給された賞与にかかる保険料）も免除されるとしたうえで、令和4年10月1日以降に開始した育児休業等については「当該賞与月の末日を含んだ連続した1カ月を超える育児休業等を取得した場合に限り免除」と案内しています。健康保険法第159条第1項も、育児休業等の期間が1か月以下である者は、免除の対象を標準報酬月額に係る保険料に限ると定めています。賞与の支給日を12月10日とした場合の例は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>育児休業等の期間</th>
                  <th className={th}>12月に支給された賞与の保険料</th>
                  <th className={th}>毎月の給与（標準報酬月額）の保険料</th>
                </tr>
              </thead>
              <tbody>
                {premiumRows.map((r) => (
                  <tr key={r.period}>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.bonus}</td>
                    <td className={td}>{r.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月13日）。健康保険法第159条第1項・第2項と、日本年金機構「従業員（健康保険・厚生年金保険の被保険者）が育児休業等を取得・延長したときの手続き」（2026年10月5日更新）の記載をもとにした例です。令和4年10月1日以降に開始した育児休業等で、事業主が申出をした場合を前提としています。連続する2以上の育児休業等は1つの育児休業等とみなされます（同条第2項）。実際の免除の可否は、事業主を通じて日本年金機構・加入している健康保険の保険者にご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2 mt-6">私傷病休職・介護休業中の賞与</h3>
          <p className="text-slate-600 leading-relaxed">
            保険料の免除は、健康保険法第159条（育児休業等）と第159条の3（産前産後休業）に定められたもので、私傷病による休職や介護休業は対象に含まれていません。休職中で給与が支払われない月も、毎月の保険料は標準報酬月額に応じてかかります。賞与が支給された場合は、標準賞与額に応じた保険料がかかります。休職中の保険料の本人負担分の納め方は、勤務先の人事・総務部門にご確認ください。
          </p>
        </section>

        <section id="benefits" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">傷病手当金・育児休業給付金と賞与の関係</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">傷病手当金：賞与は条文上、調整の対象外</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法第108条第1項は、疾病・負傷の場合に「報酬の全部又は一部を受けることができる者」には、その期間は傷病手当金を支給せず、報酬の額が傷病手当金の額より少ないときは差額を支給すると定めています。同法第3条第5項は「報酬」を定義する中で「臨時に受けるもの及び三月を超える期間ごとに受けるもの」を除いています。このため、年2回などの賞与は条文上、傷病手当金との調整の対象になりません。協会けんぽの傷病手当金支給申請書の記入の手引きも、事業主記入欄について、見舞金等の一時的に支給したものの記入は不要としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、傷病手当金の1日あたりの額は、健康保険法第99条第2項により、支給開始日の属する月以前の直近の継続した12か月間の各月の標準報酬月額の平均額の30分の1に相当する額の3分の2とされています。標準報酬月額には賞与が含まれないため、賞与の多い少ないは傷病手当金の額にも影響しません。標準報酬月額別の傷病手当金の目安は<Link href="/knowledge/kyushoku-job-change/" className="text-blue-600 hover:underline">休職中の転職活動</Link>の試算表をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            以上は当サイトが条文から整理した内容です。賞与という名称でも実際には3か月以内の間隔で支払われるものは「報酬」に当たる可能性があるため、個別の扱いは加入している健康保険の保険者にご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">育児休業給付金：賞与は減額の対象外</h3>
          <p className="text-slate-600 leading-relaxed">
            雇用保険事務手続きの手引き【第3編】（令和8年8月版）は、育児休業給付金支給申請書の「支払われた賃金額」欄について、支給単位期間において支払われた賃金（臨時の賃金、3か月を超える期間ごとに支払われる賃金を除く）の額を記入するよう案内しています。育児休業中に賞与が支払われても、育児休業給付金を減額する計算には含まれないことになります。また、厚生労働省の「Q&amp;A～育児休業等給付～」は、給付額の基礎となる休業開始時賃金日額を、原則として育児休業開始前6か月間の総支給額（賞与は除く）を180で除した額としています。
          </p>
        </section>

        <section id="jobchange" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">休職中に転職する場合の賞与と退職日</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            休職中に転職先が決まった場合、退職日が賞与の支給日（または就業規則の基準日）の前か後かで、賞与を受け取れるかが変わることがあります。前述の昭和57年の最高裁判決のとおり、支給日在籍要件がある会社では、支給日前に退職すると、算定期間に勤務していた期間があっても賞与の受給権がないとされています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>就業規則の賞与の条文で、支給日・基準日の在籍要件、算定期間、休職・欠勤期間の扱いを確認する</li>
            <li>休職期間満了による退職の規定（モデル就業規則第9条第3項は、休職期間が満了しても就業が困難な場合は満了をもって退職とする例を示しています）と、満了日・賞与の支給日の前後関係を確認する</li>
            <li>算定期間の大部分を休職していた場合、支給日まで在籍しても日割りや出勤率要件で支給額が少ない、または不支給となる可能性がある</li>
            <li>退職後の傷病手当金の継続給付には、資格喪失の日の前日（退職日等）までに被保険者期間が継続して1年以上あることなどの条件がある（協会けんぽ）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            賞与の支給日を待つかどうかは、賞与の見込み額だけでなく、転職先の入社日、傷病手当金の継続給付、健康保険の切り替えなどとあわせて判断する必要があります。退職後の健康保険の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国民健康保険の選び方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>休職中の転職活動と傷病手当金：<Link href="/knowledge/kyushoku-job-change/" className="text-blue-600 hover:underline">休職中の転職活動</Link></li>
            <li>賞与の支給日と退職時期：<Link href="/knowledge/bonus-timing/" className="text-blue-600 hover:underline">夏ボーナス後に転職するベストタイミング</Link></li>
            <li>賞与の水準（公的統計）：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link></li>
            <li>退職後の健康保険：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国民健康保険の選び方</Link></li>
            <li>メンタルヘルス不調の公的統計：<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link></li>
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
            <li>e-Gov 法令API v2 労働基準法（第24条・第89条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 健康保険法（第3条・第45条・第99条・第108条・第159条・第159条の3、令和8年10月1日施行の改正を反映した現行版）：<a href="https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070_20261001_507AC0000000087" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/211AC0000000070_20261001_507AC0000000087</a></li>
            <li>e-Gov 法令API v2 育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律（第10条・第16条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/403AC0000000076?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/403AC0000000076?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 雇用の分野における男女の均等な機会及び待遇の確保等に関する法律（第9条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/347AC0000000113?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/347AC0000000113?asof=2026-12-13</a></li>
            <li>厚生労働省「モデル就業規則について」（令和7年12月）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html</a></li>
            <li>厚生労働省 モデル就業規則 全体版（PDF、第9条・第45条・第50条と解説）：<a href="https://www.mhlw.go.jp/content/001620507.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001620507.pdf</a></li>
            <li>厚生労働省 子の養育又は家族の介護を行い、又は行うこととなる労働者の職業生活と家庭生活との両立が図られるようにするために事業主が講ずべき措置等に関する指針（平成21年厚生労働省告示第509号、PDF）：<a href="https://www.mhlw.go.jp/content/11900000/001403423.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001403423.pdf</a></li>
            <li>厚生労働省「Q&amp;A～育児休業等給付～」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html</a></li>
            <li>雇用保険事務手続きの手引き【第3編】育児休業等給付・介護休業給付・高年齢雇用継続給付編（令和8年8月版、岡山労働局掲載PDF）：<a href="https://jsite.mhlw.go.jp/okayama-roudoukyoku/content/contents/002780183.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/okayama-roudoukyoku/content/contents/002780183.pdf</a></li>
            <li>厚生労働省 確かめよう労働条件「賞与不払い」（裁判例）：<a href="https://www.check-roudou.mhlw.go.jp/hanrei/chingin/syouyo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/hanrei/chingin/syouyo.html</a></li>
            <li>裁判所 裁判例検索 最高裁判所 昭和57年10月7日第一小法廷判決（昭和56(オ)661）：<a href="https://www.courts.go.jp/hanrei/70434/detail2/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/hanrei/70434/detail2/index.html</a></li>
            <li>裁判所 裁判例検索 最高裁判所 平成15年12月4日第一小法廷判決（平成13(受)1066）：<a href="https://www.courts.go.jp/hanrei/62492/detail2/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/hanrei/62492/detail2/index.html</a></li>
            <li>同判決 全文（PDF）：<a href="https://www.courts.go.jp/assets/hanrei/hanrei-pdf-62492.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/assets/hanrei/hanrei-pdf-62492.pdf</a></li>
            <li>日本年金機構「従業員（健康保険・厚生年金保険の被保険者）が育児休業等を取得・延長したときの手続き」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/ikuji-menjo/20140327-05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/ikuji-menjo/20140327-05.html</a></li>
            <li>日本年金機構「厚生年金保険料等の免除（産前産後休業・育児休業等期間）」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/20140122-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/20140122-01.html</a></li>
            <li>協会けんぽ「傷病手当金」：<a href="https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/</a></li>
            <li>協会けんぽ 健康保険 傷病手当金支給申請書 記入の手引き（PDF）：<a href="https://www.kyoukaikenpo.or.jp/assets/k_shoute_guide2610.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/k_shoute_guide2610.pdf</a></li>
            <li>大阪府「賞与の決定と支払い」（労働相談の資料、令和8年3月更新、PDF）：<a href="https://www.pref.osaka.lg.jp/documents/6136/023.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.pref.osaka.lg.jp/documents/6136/023.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "休職中の転職活動｜傷病手当金の継続給付・退職日の注意点", href: "/knowledge/kyushoku-job-change/" },
              { name: "夏ボーナス後に転職するベストタイミング【エンジニアの賞与と退職時期】", href: "/knowledge/bonus-timing/" },
              { name: "ボーナスの平均はいくら？公的統計で比較", href: "/knowledge/bonus-average/" },
              { name: "健康保険の任意継続 vs 国保【退職後の選び方】", href: "/knowledge/health-insurance/" },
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
