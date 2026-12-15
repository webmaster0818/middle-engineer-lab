import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "退職予定者のボーナスは減額される？2割までとした裁判例と支給日前後の退職の伝え方【2026年】";
const DESCRIPTION =
  "退職を伝えた後のボーナス減額は、就業規則の定めと減額の幅で扱いが変わります。将来への期待分として2割の差を認めたベネッセコーポレーション事件（東京地裁・平成8年）と支給日在籍要件の判例、減額の試算表、確認手順を整理しました。";
const URL = "/knowledge/bonus-reduction-resignation/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "patterns", label: "減額・不支給が起こる4つの場面" },
  { id: "benesse", label: "退職予定者の減額を2割とした裁判例（ベネッセコーポレーション事件）" },
  { id: "zaiseki", label: "支給日在籍要件：支給日前に退職した場合" },
  { id: "simulation", label: "減額の試算表（当サイト計算）" },
  { id: "law", label: "労働基準法との関係" },
  { id: "timing", label: "退職を伝える時期と確認の手順" },
  { id: "consult", label: "減額に納得できないときの進め方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職を伝えた後にボーナスを減らされました。違法ですか？",
    a: "一律には決まりません。賃金規程に退職予定者の条項があり、減額の幅が合理的な範囲であれば認められることがあります。東京地裁の平成8年の判決は、差をつけること自体は不合理ではないとしたうえで、その従業員について減額できる範囲を2割としました。規程に根拠がない場合や減額幅が大きい場合は、総合労働相談コーナーや弁護士にご相談ください。",
  },
  {
    q: "ボーナスをもらった直後に退職したら返還を求められますか？",
    a: "支給日在籍要件を満たして受け取った賞与について、退職したことだけを理由に返還する義務が当然に生じるわけではありません。ただし、上の裁判例のように、退職予定者の支給基準を根拠に返還を求められた例があります。この事案では、退職しない人の賞与額の8割までは受け取る権利があると判断されました。",
  },
  {
    q: "有給休暇の消化中にボーナスの支給日が来る場合は受け取れますか？",
    a: "有給休暇の消化中は退職日が来ておらず、在籍しています。支給日に在籍していることだけが条件であれば、要件を満たします。退職予定者の減額条項や、別の条件が規程にないかは確認が必要です。",
  },
  {
    q: "就業規則に退職予定者の減額の規定がない場合はどうなりますか？",
    a: "会社に減額の根拠と計算方法を確認してください。賞与の額を人事評価で決める会社では、査定の結果として額が変わることがあります。退職予定だけを理由にした減額かどうかを、評価の基準と照らし合わせて確認することになります。",
  },
];

export default function BonusReductionResignationPage() {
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
          { name: "退職予定者のボーナス減額" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">退職予定者のボーナスは減額される？2割までとした裁判例と支給日前後の退職の伝え方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】退職するとボーナスは減額されるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>就業規則や賃金規程に定めがあれば、退職予定を理由に賞与へ一定の差をつけること自体は不合理ではないとした裁判例があります。ただし、その裁判例（東京地裁 平成8年6月28日）は、退職しない人より82％余り低い額にする定めを認めず、減額できる範囲を、退職しない人の賞与額の2割としました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・2割は、中途入社から間もない1人の従業員について示された割合です。すべての会社に当てはまる法律上の上限ではありません</li>
              <li>・支給日に在籍していることを条件とする定め（支給日在籍要件）は、最高裁判所が合理性を認めた例があり、支給日前に退職すると受け取れないことがあります</li>
              <li>・金額がすでに決まっている賞与を、退職を申し出た後に会社が一方的に差し引けるかは、賃金の全額払い（労働基準法第24条）との関係が問題になります</li>
              <li>・減額を避けたい場合は、就業規則を確認し、支給日の後に退職を申し出ることが実務上の選択肢です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            賞与は、法律で支払いが義務付けられている賃金ではありません。支給するかどうか、算定の方法、支給の条件は、就業規則や賃金規程で決まります。そのため、退職を予定している人の扱いも、まず自社の規程を確認することになります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、全国労働基準関係団体連合会の判例検索に掲載された判決理由、厚生労働省「確かめよう労働条件」の裁判例、労働基準法の条文を2026年12月15日に確認し、減額が問題になる場面を整理しました。個別の減額が有効かどうかを判断するものではありません。
          </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "全国労働基準関係団体連合会 判例検索（ベネッセコーポレーション事件 東京地裁 平成8年6月28日）",
            "厚生労働省「確かめよう労働条件」裁判例（賞与不払い）",
            "労働基準法第16条・第24条・第91条、民法第627条（e-Gov 法令API v2）",
            "労働新聞社 労働判例（事案の概要）",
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

        <section id="patterns" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">減額・不支給が起こる4つの場面</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「退職でボーナスが減った」という状況には、性質の違うものが含まれます。まず、どの場面に当たるかを分けて考えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">場面</th><th className="border border-slate-200 px-3 py-2 text-left">扱いの考え方</th><th className="border border-slate-200 px-3 py-2 text-left">確認する書類</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">支給日の前に退職した</td><td className="border border-slate-200 px-3 py-2">支給日在籍要件があれば、受け取れないことがある（大和銀行事件）</td><td className="border border-slate-200 px-3 py-2">就業規則・賃金規程の支給対象者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">支給日には在籍しているが、退職予定を理由に低い額になった</td><td className="border border-slate-200 px-3 py-2">規程の定めと減額の幅が問題になる（ベネッセコーポレーション事件）</td><td className="border border-slate-200 px-3 py-2">賃金規程・支給基準書の退職予定者の条項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人事評価が下がり、結果として賞与が減った</td><td className="border border-slate-200 px-3 py-2">査定の範囲内かどうかの問題。退職予定だけを理由にした評価かを確認する</td><td className="border border-slate-200 px-3 py-2">評価基準・評価シート</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">支給が確定した後、または支給後に返還を求められた</td><td className="border border-slate-200 px-3 py-2">確定した賃金の全額払いと、返還の根拠になる規程の有無が問題になる</td><td className="border border-slate-200 px-3 py-2">賞与明細・支給通知・規程</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（2026年12月15日）。</p>
        </section>

        <section id="benesse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職予定者の減額を2割とした裁判例（ベネッセコーポレーション事件）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.zenkiren.com/Portals/0/html/jinji/hannrei/shoshi/06822.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">全国労働基準関係団体連合会の判例検索</a>によると、東京地方裁判所は平成8年6月28日（平成5年(ワ)1609号）、年内に退職する予定の人の冬期賞与を低くする支給基準について判断しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">事案</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>中途採用者の冬期賞与は基礎額の4か月分。ただし、12月31日までに退職を予定している人は「4万円×在職月数」とする支給基準があった</li>
            <li>従業員は、4か月分に当たる162万2,800円（税引き前）を基準に賞与の支給を受けた後、年内に退職した</li>
            <li>会社は、退職予定者の基準では28万円になるとして、差額の返還を求めた</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">判断</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            判決は、「将来に対する期待の程度の差に応じて、退職予定者と非退職予定者の賞与額に差を設けること自体は、不合理ではなく、これが禁止されていると解するべき理由はない」としました。賞与に、過去の働きへの賃金だけでなく、将来への期待を含めてよいという考え方です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、退職予定者の額が、退職しない場合の17％余りにしかならない点は認めませんでした。将来への期待分が82％余りを占めるとみるのは「肯認できない」とし、この従業員の場合に減額できる範囲は「同一の条件の非年内退職者の賞与額の二割とするのが相当」と述べています。その結果、退職予定者も、退職しない人の賞与額の8割に達するまでは受け取る権利があるとされました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">金額</th><th className="border border-slate-200 px-3 py-2 text-right">162万2,800円に対する割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">退職しない場合の賞与</td><td className="border border-slate-200 px-3 py-2 text-right">1,622,800円</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の基準による退職予定者の額（4万円×7か月）</td><td className="border border-slate-200 px-3 py-2 text-right">280,000円</td><td className="border border-slate-200 px-3 py-2 text-right">17.3％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">判決の考え方で受け取れる額（8割）</td><td className="border border-slate-200 px-3 py-2 text-right">1,298,240円</td><td className="border border-slate-200 px-3 py-2 text-right">80％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">判決の考え方で減額できる額（2割）</td><td className="border border-slate-200 px-3 py-2 text-right">324,560円</td><td className="border border-slate-200 px-3 py-2 text-right">20％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">162万2,800円・28万円・割合の考え方は判決理由の記載によります。8割・2割の金額と17.3％は当サイトが計算しました（税引き前）。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">この裁判例を読むときの注意</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>地方裁判所の判決であり、法律で2割と決まったわけではありません</li>
            <li>判決は、入社から間もない中途入社者は「将来に対する期待部分の割合が比較的多い類型」であることなどを考慮しています。勤続年数の長い人では、割合の判断が変わる可能性があります</li>
            <li>賞与の趣旨や支給基準の書き方が異なる会社に、そのまま当てはまるとは限りません</li>
          </ul>
        </section>

        <section id="zaiseki" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">支給日在籍要件：支給日前に退職した場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.check-roudou.mhlw.go.jp/hanrei/chingin/syouyo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省「確かめよう労働条件」</a>は、大和銀行事件（最高裁 昭和57年10月7日）を紹介しています。就業規則で「支給日に在籍している者」に賞与を支給すると定めた事案で、以前からの慣行を明文化したもので内容も合理的であるとして、退職した後に支給日が来る賞与を受け取る権利はないと判断されました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            支給日在籍要件がある会社では、退職日が支給日の1日前か後かで、受け取れるかどうかが分かれることがあります。休職中の場合の扱いや、出勤率を条件にした規程の判例は<Link href="/knowledge/bonus-during-leave/" className="text-blue-600 hover:underline">休職中のボーナス</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="simulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">減額の試算表（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の基準額ごとに、2割の減額があった場合の差を計算しました。2割は上の裁判例で示された割合を仮に当てはめたもので、実際の減額率は会社の規程によります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-right">基準額（税引き前）</th><th className="border border-slate-200 px-3 py-2 text-right">8割の額</th><th className="border border-slate-200 px-3 py-2 text-right">減額分（2割）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">300,000円</td><td className="border border-slate-200 px-3 py-2 text-right">240,000円</td><td className="border border-slate-200 px-3 py-2 text-right">60,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">500,000円</td><td className="border border-slate-200 px-3 py-2 text-right">400,000円</td><td className="border border-slate-200 px-3 py-2 text-right">100,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">700,000円</td><td className="border border-slate-200 px-3 py-2 text-right">560,000円</td><td className="border border-slate-200 px-3 py-2 text-right">140,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">1,000,000円</td><td className="border border-slate-200 px-3 py-2 text-right">800,000円</td><td className="border border-slate-200 px-3 py-2 text-right">200,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">1,500,000円</td><td className="border border-slate-200 px-3 py-2 text-right">1,200,000円</td><td className="border border-slate-200 px-3 py-2 text-right">300,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト計算。手取り額は、社会保険料と所得税を差し引いた後の金額になります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職日を数週間遅らせるだけで減額を避けられる場合もあれば、転職先の入社日が優先になる場合もあります。賞与と入社時期のどちらを優先するかは<Link href="/knowledge/bonus-timing/" className="text-blue-600 hover:underline">ボーナス時期と転職タイミング</Link>を参考にしてください。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働基準法との関係</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">条文</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">退職時の賞与との関係</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働基準法第24条第1項</td><td className="border border-slate-200 px-3 py-2">賃金は、その全額を支払わなければならない</td><td className="border border-slate-200 px-3 py-2">規程に基づき額が確定した賞与を、一方的に差し引くことは問題になりうる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働基準法第16条</td><td className="border border-slate-200 px-3 py-2">労働契約の不履行について違約金を定めてはならない</td><td className="border border-slate-200 px-3 py-2">退職したことへの制裁として金銭を支払わせる定めは問題になりうる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働基準法第91条</td><td className="border border-slate-200 px-3 py-2">減給の制裁は、1回が平均賃金の1日分の半額、総額が一賃金支払期の賃金総額の10分の1まで</td><td className="border border-slate-200 px-3 py-2">懲戒による減給の上限。上の裁判例は、賞与額の決定は懲戒とは直接関係がないとしている</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">条文は e-Gov 法令API v2（2026年12月15日時点）で確認しました。「退職時の賞与との関係」は当サイトの整理で、個別の事案の結論を示すものではありません。</p>
        </section>

        <section id="timing" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職を伝える時期と確認の手順</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>就業規則・賃金規程で、賞与の支給対象者、算定期間、支給日、退職予定者の条項を確認する</li>
            <li>支給日在籍要件がある場合は、退職日を支給日より後に設定できるかを検討する</li>
            <li>退職予定者を減額する条項がある場合は、「退職予定」の判定日（支給日時点か、申し出の時点か）を確認する</li>
            <li>転職先の入社日と、就業規則の退職予告期間から、申し出る日を逆算する</li>
            <li>支給後に申し出る場合も、引き継ぎに必要な期間を確保する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            民法第627条第1項により、期間の定めのない雇用は、解約の申し入れから2週間が経過すると終了します。支給日の直後に伝える場合でも、会社の予告期間や引き継ぎを考えて日程を組むことをお勧めします。伝え方は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">退職の伝え方</Link>と<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link>にまとめています。
          </p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">減額に納得できないときの進め方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>賞与明細と規程を照らし合わせ、減額の根拠になる条項と計算方法を、人事担当者に書面やメールで質問する</li>
            <li>回答と、前回までの賞与明細、評価の結果を保管する</li>
            <li>規程に根拠がない、または減額幅が大きい場合は、都道府県労働局の総合労働相談コーナーや弁護士に相談する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与を含む賃金を請求できる期間には時効があります。時間がたつほど資料の確認も難しくなるため、早めに相談することをお勧めします。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国労働基準関係団体連合会 判例検索 ID06822（ベネッセコーポレーション事件）：<a href="https://www.zenkiren.com/Portals/0/html/jinji/hannrei/shoshi/06822.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.zenkiren.com/Portals/0/html/jinji/hannrei/shoshi/06822.html</a></li>
            <li>労働新聞社「ベネッセコーポレーション事件（東京地判平8・6・28）」：<a href="https://www.rodo.co.jp/precedent/102886/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rodo.co.jp/precedent/102886/</a></li>
            <li>厚生労働省「確かめよう労働条件」具体的な裁判例（賞与不払い）：<a href="https://www.check-roudou.mhlw.go.jp/hanrei/chingin/syouyo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/hanrei/chingin/syouyo.html</a></li>
            <li>e-Gov 法令API v2 労働基準法（第16条・第24条・第91条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-15</a></li>
            <li>e-Gov 法令API v2 民法（第627条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-15</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ボーナス時期と転職タイミング", href: "/knowledge/bonus-timing/" },
              { name: "休職中のボーナス", href: "/knowledge/bonus-during-leave/" },
              { name: "円満退職の交渉術", href: "/knowledge/smooth-resignation/" },
              { name: "早期退職の理由の伝え方", href: "/knowledge/early-retirement-reason/" },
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
