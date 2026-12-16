import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "特定退職金共済とは｜中退共との給付額の比較と、転職時の通算・受け取り方【2026年】";
const DESCRIPTION =
  "特定退職金共済（特退共）の仕組みを、勤め先が加入している社員の立場で整理しました。月1万円の掛金で1〜30年勤めた場合の給付額を、東京・名古屋の商工会議所と中退共で比較し、転職時の通算と税金も説明しています。";
const URL = "/knowledge/tokutei-taishokukin-kyosai/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "system", label: "特定退職金共済の仕組み" },
  { id: "compare", label: "給付額の比較（月1万円を納付した場合）" },
  { id: "move", label: "転職したときの通算" },
  { id: "tax", label: "受け取り方と税金" },
  { id: "check", label: "転職前・退職前の確認項目" },
  { id: "share", label: "特定退職金共済を利用している会社の割合" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "特定退職金共済と中退共の違いは何ですか？",
    a: "中退共は国の中小企業向けの制度で、特定退職金共済は商工会議所などの団体が税務署長の承認を受けて運営する制度です。1年で退職した場合、中退共は掛金の総額を大きく下回りますが、特退共は総額に近い額が支給されます。長く勤めた場合は、比較した2団体より中退共の給付額が多くなります。",
  },
  {
    q: "特定退職金共済は自己都合退職でも受け取れますか？",
    a: "東京商工会議所の規約では、退職一時金の額は加入期間と口数で決まります。横領など、本人の責めに帰すべき事由による退職の場合は、減額される定めがあります。ほかの団体の扱いは、加入先の規約でご確認ください。",
  },
  {
    q: "特定退職金共済は転職先に引き継げますか？",
    a: "退職後3年以内で、退職金を請求しておらず、転職先が中退共または特退共に加入しているなどの条件を満たすと、通算できる場合があります。団体が中退共と引渡しの契約を結んでいるかどうかの確認が必要です。",
  },
  {
    q: "特定退職金共済の退職金に税金はかかりますか？",
    a: "退職一時金は退職所得として扱われます。勤続20年以下の退職所得控除は「40万円×勤続年数（最低80万円）」のため、ほかに退職金がなく、給付額が控除額以下であれば、退職所得は生じません。",
  },
];

export default function TokuteiTaishokukinKyosaiPage() {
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
          { name: "特定退職金共済" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">特定退職金共済とは｜中退共との給付額の比較と、転職時の通算・受け取り方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】特定退職金共済（特退共）とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>特定退職金共済（特退共）は、商工会議所などの団体が税務署長の承認を受けて運営する、会社の退職金の積立制度です。掛金は全額を会社が負担し、退職したときは団体から本人に退職金が支払われます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・1年で退職しても給付がある点が、中退共との違いです。中退共は掛金の納付が11か月以下の場合は支給されず、1年では掛金の総額を下回ります</li>
              <li>・長く勤めた場合は、比較した2つの商工会議所より中退共の給付額が多くなります。月1万円を30年納付した場合の差は約36万円〜45万円です</li>
              <li>・転職先が中退共に加入している場合などは、退職後3年以内に手続きをすると通算できることがあります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            求人票や就業規則に「特定退職金共済」「特退共」と書かれている場合に、社員が受け取れる金額と、転職したときの扱いを整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社の退職金制度全体の種類や相場は<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">退職金制度の基礎知識</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "所得税法施行令第64条・第72条・第73条（e-Gov 法令検索）",
            "東京商工会議所 特定退職金共済規約（令和8年7月改定）",
            "名古屋商工会議所・神戸商工会議所・高知商工会議所 特定退職金共済の案内",
            "中小企業退職金共済事業本部 制度の案内",
            "厚生労働省 基本退職金額表・令和5年就労条件総合調査",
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

        <section id="system" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">特定退職金共済の仕組み</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">運営</td><td className="border border-slate-200 px-3 py-2">税務署長の承認を受けた、市町村・商工会議所・商工会などの団体</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">掛金の負担</td><td className="border border-slate-200 px-3 py-2">加入した会社が全額を負担。社員の給与から差し引くことはできない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">掛金の上限</td><td className="border border-slate-200 px-3 py-2">社員1人につき月3万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">加入できない人</td><td className="border border-slate-200 px-3 py-2">個人事業主、事業主と生計を一にする親族、法人の役員（使用人を兼ねる役員を除く）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">重複加入</td><td className="border border-slate-200 px-3 py-2">ほかの特定退職金共済との重複は不可。中退共との重複は可能としている団体がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">掛金の返還</td><td className="border border-slate-200 px-3 py-2">会社には返還されない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">過去の勤務期間</td><td className="border border-slate-200 px-3 py-2">加入前の勤務期間を、10年まで通算の対象にできる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：所得税法施行令第73条、名古屋商工会議所・神戸商工会議所の案内（2026年12月17日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社が支払う掛金は、社員の給与の収入金額に含まれません（所得税法施行令第64条）。そのため、積み立てている間に社員へ所得税がかかることはありません。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給付額の比較（月1万円を納付した場合）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            掛金を月1万円とし、東京商工会議所・名古屋商工会議所の特定退職金共済と、中退共の給付額を、勤続年数別に比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">納付期間</th><th className="border border-slate-200 px-3 py-2 text-right">掛金の総額</th><th className="border border-slate-200 px-3 py-2 text-right">東京商工会議所</th><th className="border border-slate-200 px-3 py-2 text-right">名古屋商工会議所</th><th className="border border-slate-200 px-3 py-2 text-right">中退共</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1年</td><td className="border border-slate-200 px-3 py-2 text-right">120,000円</td><td className="border border-slate-200 px-3 py-2 text-right">115,870円</td><td className="border border-slate-200 px-3 py-2 text-right">約114,400円</td><td className="border border-slate-200 px-3 py-2 text-right">36,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5年</td><td className="border border-slate-200 px-3 py-2 text-right">600,000円</td><td className="border border-slate-200 px-3 py-2 text-right">587,550円</td><td className="border border-slate-200 px-3 py-2 text-right">約579,400円</td><td className="border border-slate-200 px-3 py-2 text-right">608,200円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">10年</td><td className="border border-slate-200 px-3 py-2 text-right">1,200,000円</td><td className="border border-slate-200 px-3 py-2 text-right">1,195,960円</td><td className="border border-slate-200 px-3 py-2 text-right">約1,177,100円</td><td className="border border-slate-200 px-3 py-2 text-right">1,265,600円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">20年</td><td className="border border-slate-200 px-3 py-2 text-right">2,400,000円</td><td className="border border-slate-200 px-3 py-2 text-right">2,478,340円</td><td className="border border-slate-200 px-3 py-2 text-right">約2,429,700円</td><td className="border border-slate-200 px-3 py-2 text-right">2,666,600円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30年</td><td className="border border-slate-200 px-3 py-2 text-right">3,600,000円</td><td className="border border-slate-200 px-3 py-2 text-right">3,853,360円</td><td className="border border-slate-200 px-3 py-2 text-right">約3,762,700円</td><td className="border border-slate-200 px-3 py-2 text-right">4,213,100円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月17日）。東京は規約（令和8年7月改定）、名古屋は公式サイトの1口1,000円当たりの額の10倍です。中退共は基本退職金額表の1,000円当たりの額の10倍で、運用の状況により加算される付加退職金は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            掛金の総額と比べると、東京商工会議所の退職一時金は、10年では総額をわずかに下回り、11年で132,021円（1口当たり）となって総額の132,000円を上回ります。名古屋商工会議所は、15年で179,370円（同）となり、総額の180,000円を下回っています。20年の時点では総額を上回ります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            中退共は、納付が11か月以下の場合は不支給、12〜23か月は掛金の総額を下回る額、24〜42か月は総額と同程度、43か月以上は総額を上回る仕組みです。短期間で転職する場合は特退共、長く勤める場合は中退共の給付額が多くなる傾向があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給付額は団体ごとに異なり、規約の改定で変わることがあります。勤め先が加入している団体の給付額表をご確認ください。
          </p>
        </section>

        <section id="move" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職したときの通算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            特退共と中退共の間には、退職金を受け取らずに次の勤め先へ引き継ぐ「通算」の仕組みがあります。主な条件は次の3点です。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>前の会社を退職してから3年以内に申し出る</li>
            <li>前の会社の退職金を請求していない</li>
            <li>転職先が中退共または特退共に加入し、自分が加入者になっている</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            特退共と中退共の間で通算するには、その特退共の団体が中退共と引渡しの契約を結んでいる必要があります。中退共が公表している一覧には、令和8年10月末現在で224団体が掲載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが一覧を確認したところ、京都・福岡・高知の商工会議所は掲載されていましたが、東京・名古屋・大阪・横浜の商工会議所は見当たりませんでした（2026年12月17日確認）。勤め先の団体が対象かどうかは、退職金を請求する前に団体へお問い合わせください。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://chutaikyo.taisyokukin.go.jp/kentou/seido/seido05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">中退共「通算制度」</a>。東京商工会議所の規約には、同じ制度に加入する会社へ転職した場合の引継ぎ（退職の翌日から3年以内）の定めがあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職先にどちらの制度もない場合は、通算はできず、退職金として受け取ることになります。受け取る金額と、次の勤め先の退職金制度を比べる方法は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">内定条件の比較方法</Link>をご確認ください。
          </p>
        </section>

        <section id="tax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受け取り方と税金</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">受け取り方</th><th className="border border-slate-200 px-3 py-2 text-left">税金の扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">退職一時金</td><td className="border border-slate-200 px-3 py-2">退職手当等とみなされ、退職所得として課税される（所得税法施行令第72条）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社が契約を解約した場合の解約手当金</td><td className="border border-slate-200 px-3 py-2">一時所得になると案内している団体がある（高知商工会議所）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：所得税法施行令、高知商工会議所の案内。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職所得には勤続年数に応じた控除があります。勤続20年以下は「40万円×勤続年数（最低80万円）」で、例えば勤続10年の控除額は400万円です。月1万円を10年納付した場合の給付額は約120万円のため、ほかに退職金がなければ、退職所得は生じません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社から別に退職金を受け取る場合は、合算して計算するため、団体への請求時に源泉徴収票の提出が必要になることがあります。書類の見方は<Link href="/knowledge/retirement-allowance-withholding-slip/" className="text-blue-600 hover:underline">退職所得の源泉徴収票</Link>でご説明しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職前・退職前の確認項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>団体名と掛金の月額</strong>：就業規則、退職金規程、加入通知書で確認します。求人票の「退職金共済加入」だけでは、中退共か特退共かを判別できません。</li>
            <li><strong>加入した時期</strong>：入社後、一定期間を経てから加入する会社もあります。納付期間は勤続年数と一致しない場合があります。</li>
            <li><strong>会社の退職金との関係</strong>：共済の給付額を会社の退職金から差し引く規程か、上乗せする規程かを確認します。</li>
            <li><strong>請求の方法</strong>：退職金は団体から本人の口座へ支払われます。退職時に会社から請求書類を受け取ります。</li>
            <li><strong>減額の条件</strong>：東京商工会議所の規約には、横領や秘密の漏えいなど、本人の責めに帰すべき事由で退職した場合に減額できる定めがあります。</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">面接・内定時に聞くときの例</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            退職金制度について確認させてください。特定退職金共済にご加入とのことですが、加入の時期と毎月の掛金は、どのように決まりますか。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の文例は当サイトが作成したものです。
          </p>
        </section>

        <section id="share" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">特定退職金共済を利用している会社の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和5年就労条件総合調査」では、退職一時金制度のある企業のうち、特定退職金共済を利用している企業は9.9％でした（複数回答）。中退共は42.0％、社内準備は56.5％です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">企業規模</th><th className="border border-slate-200 px-3 py-2 text-right">特定退職金共済を利用</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">3.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">300〜999人</td><td className="border border-slate-200 px-3 py-2 text-right">6.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100〜299人</td><td className="border border-slate-200 px-3 py-2 text-right">8.4％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">30〜99人</td><td className="border border-slate-200 px-3 py-2 text-right">11.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和5年就労条件総合調査」第17表（支払準備形態・複数回答）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            規模が小さい企業ほど、利用している割合が高くなっています。確定拠出年金など、ほかの制度との違いは<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCoと転職</Link>や<Link href="/knowledge/zaikei/" className="text-blue-600 hover:underline">財形貯蓄と転職</Link>もあわせてご確認ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令検索「所得税法施行令」：<a href="https://laws.e-gov.go.jp/law/340CO0000000096" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340CO0000000096</a></li>
            <li>東京商工会議所「特定退職金共済規約」：<a href="https://www.tokyo-cci.or.jp/kyosai/tokutaikyo/kiyaku.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tokyo-cci.or.jp/kyosai/tokutaikyo/kiyaku.pdf</a></li>
            <li>名古屋商工会議所「特定退職金共済」：<a href="https://www.nagoya-cci.or.jp/kyosai/taishoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nagoya-cci.or.jp/kyosai/taishoku.html</a></li>
            <li>神戸商工会議所「特定退職金共済」：<a href="https://www.kobe-cci.or.jp/kyousai-hoken/kyou_tokutai/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kobe-cci.or.jp/kyousai-hoken/kyou_tokutai/</a></li>
            <li>高知商工会議所「特定退職金共済」：<a href="http://www.cciweb.or.jp/kochi/sodan/tokutei-taishokukin-kyosai.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">http://www.cciweb.or.jp/kochi/sodan/tokutei-taishokukin-kyosai.html</a></li>
            <li>中退共「退職金の額」：<a href="https://chutaikyo.taisyokukin.go.jp/kentou/seido/seido06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://chutaikyo.taisyokukin.go.jp/kentou/seido/seido06.html</a></li>
            <li>中退共「通算制度」：<a href="https://chutaikyo.taisyokukin.go.jp/kentou/seido/seido05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://chutaikyo.taisyokukin.go.jp/kentou/seido/seido05.html</a></li>
            <li>厚生労働省「基本退職金額表」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/taisilyokukin_kyousai/ippanchuutai/taishokukin_kingakuhyo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/taisilyokukin_kyousai/ippanchuutai/taishokukin_kingakuhyo.html</a></li>
            <li>厚生労働省「令和5年就労条件総合調査」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/23/dl/gaiyou03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/23/dl/gaiyou03.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職金制度の基礎知識", href: "/knowledge/retirement-allowance/" },
              { name: "退職金制度のある会社への転職", href: "/purpose/taishokukin/" },
              { name: "退職所得の源泉徴収票", href: "/knowledge/retirement-allowance-withholding-slip/" },
              { name: "内定条件の比較方法", href: "/knowledge/offer-compare/" },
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
