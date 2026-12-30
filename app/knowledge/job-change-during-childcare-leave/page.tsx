import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "育休中の転職はできる？給付金・社会保険料・保育園への影響と退職までの手順【2026年】";
const DESCRIPTION =
  "育休中の転職活動や退職を禁止する規定は、育児・介護休業法と雇用保険法の条文には見当たりません。給付金は退職日まで支給されます。退職時期による違い、給付額の早見表、保育園の退園条件、退職までの手順を整理します。";
const URL = "/knowledge/job-change-during-childcare-leave/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "legal", label: "育休中の転職活動・退職の法律上の扱い" },
  { id: "benefit", label: "育児休業給付金はいつまで支給されるか" },
  { id: "timing", label: "退職・入社のタイミング別の比較" },
  { id: "work", label: "育休中に転職先で働き始めることはできるか" },
  { id: "insurance", label: "社会保険料の免除はどうなるか" },
  { id: "nursery", label: "保育園の入園と転職の注意点" },
  { id: "next", label: "転職先で育休・時短勤務を使えるか" },
  { id: "steps", label: "育休中に転職する場合の手順" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "育休中に転職活動をしていることは、会社に知られますか？",
    a: "SNSの投稿や知人を通じて伝わる場合があります。応募先には、在職中であり、今の会社には知らせていないことを伝えておくと、連絡の行き違いを防げます。スカウト型の転職サイトを使う場合は、今の会社を閲覧できない企業に設定しておく方法があります。",
  },
  {
    q: "育休中に退職したら、給付金を返す必要がありますか？",
    a: "受給資格の確認時点で退職を予定していた場合を除き、返す必要はないと厚生労働省が案内しています。給付金は退職日まで支給の対象になります。",
  },
  {
    q: "育休中に内定をもらった場合、復職せずに辞めてもよいですか？",
    a: "法律上は可能です。ただし、復職を条件に保育園への入園が認められている場合は、退園の対象になることがあります。退職の申出は、就業規則の期限を守って行うことをおすすめします。",
  },
  {
    q: "転職先で、同じ子どもの育休を続けられますか？",
    a: "自動的には引き継がれません。転職先に改めて申し出る必要があり、労使協定がある会社では、入社1年未満の方が対象外となることがあります。",
  },
  {
    q: "退職後すぐに働けない場合、失業保険は受け取れますか？",
    a: "失業保険は、働く意思と能力があり、仕事を探している方が対象です。育児のためにすぐ働けない場合は、受給期間を延長する手続きがあります。詳細は、受給期間の延長の記事で説明しています。",
  },
];

export default function JobChangeDuringChildcareLeavePage() {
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
          { name: "育休中の転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">育休中の転職はできる？給付金・社会保険料・保育園への影響と退職までの手順</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】育休中の転職についての結論</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>育休中でも転職活動や退職はできます。育児休業給付金は、受給資格の確認後に退職を決めた場合、退職日まで支給され、受け取った分を返す必要はありません。ただし、最初から退職するつもりで育休に入った場合は支給の対象外です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・育休は、今の会社に復帰することを前提とした制度です。退職すると育休は続けられず、給付金もその日で終わります</li>
              <li>・保育園は「元の勤務先への復職」を条件に入園を認めている場合があります。練馬区では、復職しないまま入園（内定）月中に転職・退職すると原則退園です</li>
              <li>・転職先で改めて育休を取りたい場合、入社1年未満の方は労使協定によって対象外とされることがあります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、育休に入っている方が、復職せずに転職する場合を中心に説明しています。復職した後の転職については、<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link>をご覧ください。給付金の支給の可否は、最終的にハローワークが個別に判断します。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "厚生労働省「Q&A～育児休業等給付～」「育児休業等給付の内容と支給申請手続」（2026年8月1日改訂版）",
            "育児・介護休業法、雇用保険法、健康保険法、民法の条文（e-Gov法令検索）",
            "給付額の早見表は、当サイトが算出しました。",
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

        <section id="legal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育休中の転職活動・退職の法律上の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児・介護休業法と雇用保険法には、育休中の転職活動や退職を禁止する条文は見当たりませんでした（2026年12月31日に確認）。契約期間の定めがない雇用であれば、民法第627条第1項により、退職の申入れから2週間が経過すると雇用は終了します。契約期間の定めがある方は扱いが異なるため、契約書の内容を先に確認してください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、育児休業給付は「育児休業終了後の職場復帰を前提とした給付金」と厚生労働省が説明しています。会社も復帰を見込んで人員を配置しています。法律上できることと、円満に進めることは分けて考え、退職を決めたら早めに伝えることをおすすめします。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、育休の申出や取得を理由に、会社が解雇などの不利益な取扱いをすることは禁止されています（育児・介護休業法第10条）。退職を求められて転職を考えている場合は、都道府県労働局の雇用環境・均等部（室）に相談できます。
          </p>
        </section>

        <section id="benefit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育児休業給付金はいつまで支給されるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            扱いは、退職をいつ決めたかによって変わります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">退職を決めた時期</th><th className="border border-slate-200 px-3 py-2 text-left">給付金の扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">育休を始める時点で、すでに退職を予定していた</td><td className="border border-slate-200 px-3 py-2">支給の対象になりません</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">受給資格の確認後に、退職することになった</td><td className="border border-slate-200 px-3 py-2">退職日まで支給の対象です。受け取った分を返す必要はありません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">復職した後に、転職を決めた</td><td className="border border-slate-200 px-3 py-2">復帰日の前日までの分が支給されます。受け取った分を返す必要はありません</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Q&A～育児休業等給付～</a>」Q14・Q50・Q51をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「退職日まで」という扱いは、2025年4月1日以後に退職した方に適用されています。それより前は、退職日を含む支給単位期間（1か月ごとの区切り）の一つ前までが対象でした。古い解説では、以前の扱いのまま説明されている場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            支給額は「休業開始時賃金日額×支給日数×67％」で、育休の開始から181日目以降は50％になります。退職を1か月早めた場合に受け取れなくなる額の目安は、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">育休前の月給（賞与を除く）</th><th className="border border-slate-200 px-3 py-2 text-right">180日目まで（30日分）</th><th className="border border-slate-200 px-3 py-2 text-right">181日目以降（30日分）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">20万円</td><td className="border border-slate-200 px-3 py-2 text-right">約13.4万円</td><td className="border border-slate-200 px-3 py-2 text-right">約10.0万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30万円</td><td className="border border-slate-200 px-3 py-2 text-right">約20.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">約15.0万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40万円</td><td className="border border-slate-200 px-3 py-2 text-right">約26.8万円</td><td className="border border-slate-200 px-3 py-2 text-right">約20.0万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50万円</td><td className="border border-slate-200 px-3 py-2 text-right">332,454円（上限額）</td><td className="border border-slate-200 px-3 py-2 text-right">248,100円（上限額）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが算出しました。月給が6か月間同じ場合の例です。賃金日額の上限16,540円は2027年7月31日までの額です（厚生労働省「<a href="https://www.mhlw.go.jp/content/11600000/001461102.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">育児休業等給付の内容と支給申請手続</a>」2026年8月1日改訂版）。出生後休業支援給付金は含みません。</p>
        </section>

        <section id="timing" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職・入社のタイミング別の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            育休中の方が転職する方法は、大きく3つに分けられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">進め方</th><th className="border border-slate-200 px-3 py-2 text-left">給付金</th><th className="border border-slate-200 px-3 py-2 text-left">利点</th><th className="border border-slate-200 px-3 py-2 text-left">注意点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">育休の途中で退職し、転職先に入社する</td><td className="border border-slate-200 px-3 py-2">退職日まで</td><td className="border border-slate-200 px-3 py-2">転職先の希望する時期に合わせやすい</td><td className="border border-slate-200 px-3 py-2">保育園の入園条件や、育休が途中で終わることの影響を確認する必要があります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">育休の終了に合わせて退職し、転職先に入社する</td><td className="border border-slate-200 px-3 py-2">退職日まで</td><td className="border border-slate-200 px-3 py-2">育休の期間を使い切れます</td><td className="border border-slate-200 px-3 py-2">受給資格の確認時点で退職を予定していた場合は、給付金の対象外です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">いったん復職し、しばらくしてから転職する</td><td className="border border-slate-200 px-3 py-2">復帰日の前日まで</td><td className="border border-slate-200 px-3 py-2">保育園の条件を満たしやすく、復職後の働き方も確認できます</td><td className="border border-slate-200 px-3 py-2">復職と転職の両方で、生活のリズムの調整が必要になります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが、厚生労働省のQ&Aと自治体の案内をもとに整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の令和7年度雇用均等基本調査によると、令和6年度に育休を終えて復職予定だった方のうち、復職せずに退職した方の割合は女性7.9％、男性1.9％でした。復職する方が大半ですが、復職前の退職も一定の割合で生じています。
          </p>
        </section>

        <section id="work" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育休中に転職先で働き始めることはできるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            今の会社に籍を残して育休を続けながら、転職先で本格的に働き始めることは、育休の前提に合いません。給付金の面でも、1支給単位期間の就業は10日まで、10日を超える場合は80時間までという条件があります。この日数と時間には、在職中の会社以外で働いた分も含まれます（厚生労働省Q&A Q33）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職先の入社日は、今の会社の退職日より後に設定します。入社前の研修やアルバイトを求められた場合も、就業にあたる可能性があるため、日数と賃金の有無を確認し、必要に応じてハローワークに相談してください。
          </p>
        </section>

        <section id="insurance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">社会保険料の免除はどうなるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            育休中は、会社の申出により、健康保険と厚生年金保険の保険料が本人・会社とも免除されます。対象は、育休を始めた日の属する月から、育休が終わる日の翌日が属する月の前月までです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職して日を空けずに転職先に入社すると、転職先で社会保険に加入し、給与から保険料が差し引かれます。退職から入社まで間が空く場合は、国民健康保険への加入や健康保険の任意継続、国民年金の手続きが必要です。手続きは<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>で説明しています。
          </p>
        </section>

        <section id="nursery" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保育園の入園と転職の注意点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            育休中の転職では、保育園の条件が最も大きな制約になることがあります。入園の選考は、申込時の勤務先と勤務時間をもとに行われるためです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">自治体</th><th className="border border-slate-200 px-3 py-2 text-left">転職に関する案内</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">練馬区</td><td className="border border-slate-200 px-3 py-2">育休中は元の勤務先に復職することを条件に在園を認めています。復職しないまま入園（内定）月中に転職・退職した場合は、原則退園になります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">世田谷区</td><td className="border border-slate-200 px-3 py-2">入園月中の転職は認められていません。転職に伴う求職活動で在園できる期間は3か月です</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：練馬区「就職・転職・求職活動について」、世田谷区「在園時によくある質問」（いずれも2026年12月31日確認）。自治体によって扱いが異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            申込みの後に転職が決まった場合、勤務時間や日数が変わると、選考の指数に影響することもあります。内定を承諾する前に、お住まいの自治体の保育担当課へ「育休から復職せずに転職する場合の扱い」を確認してください。
          </p>
        </section>

        <section id="next" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先で育休・時短勤務を使えるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職すると、今の会社での育休は終わります。転職先でも子どもが1歳になるまで休みたい場合は、転職先に改めて育休を申し出ることになりますが、入社1年未満の方は、労使協定によって対象外とされることがあります（育児・介護休業法第6条第1項）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            入社後すぐに時短勤務を希望する場合も、労使協定の有無を確認する必要があります。入社からの期間別に使える制度は、<Link href="/knowledge/job-change-after-childcare-leave/" className="text-blue-600 hover:underline">育休明けの転職</Link>の表で整理しています。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育休中に転職する場合の手順</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>保育園の条件を確認する</strong>：申込みの状況、入園月、転職した場合の扱いを自治体に確認します。</li>
            <li><strong>希望する働き方を決める</strong>：勤務時間、在宅勤務の可否、子どもの体調不良のときの対応を整理します。</li>
            <li><strong>在職中のまま応募する</strong>：応募書類には在籍中であることを事実どおりに書き、育休中であることは、入社できる時期の相談とあわせて伝えます。</li>
            <li><strong>労働条件を書面で確認する</strong>：入社日、勤務時間、時短勤務の可否、育休や看護等休暇の条件を確認します。</li>
            <li><strong>内定を承諾してから退職を申し出る</strong>：就業規則の申出期限を確認し、上司に直接または電話で伝えます。</li>
            <li><strong>給付金と社会保険の手続きを確認する</strong>：退職日を人事に伝え、最後の支給申請と離職票などの書類の受け取り方を確認します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接では、育休中であることを隠すと、入社日や働き方の調整で行き違いが生じます。「いつから、週に何時間働けるか」と「保育の見通し」を具体的に伝えると、会社側も判断しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月31日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「Q&A～育児休業等給付～」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html</a></li>
            <li>厚生労働省「育児休業等給付の内容と支給申請手続」（PDF）：<a href="https://www.mhlw.go.jp/content/11600000/001461102.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001461102.pdf</a></li>
            <li>厚生労働省「令和7年度雇用均等基本調査」事業所調査（PDF）：<a href="https://www.mhlw.go.jp/toukei/list/dl/71-r07/02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/71-r07/02.pdf</a></li>
            <li>e-Gov法令検索「育児・介護休業法」：<a href="https://laws.e-gov.go.jp/law/403AC0000000076" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/403AC0000000076</a></li>
            <li>e-Gov法令検索「雇用保険法」：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>e-Gov法令検索「民法」：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>日本年金機構「育児休業期間中の保険料免除」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/ikuji-menjo/20140327-05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/menjo/ikuji-menjo/20140327-05.html</a></li>
            <li>練馬区「就職・転職・求職活動について」：<a href="https://www.city.nerima.tokyo.jp/kosodatekyoiku/kodomo/hoiku/hoikuen/zaien/nyuuengo/kyusyokusanikukyu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.nerima.tokyo.jp/kosodatekyoiku/kodomo/hoiku/hoikuen/zaien/nyuuengo/kyusyokusanikukyu.html</a></li>
            <li>世田谷区「在園時によくある質問」：<a href="https://www.city.setagaya.lg.jp/01044/18376.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.setagaya.lg.jp/01044/18376.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "育休明けの転職", href: "/knowledge/job-change-after-childcare-leave/" },
              { name: "妊娠中の転職", href: "/knowledge/job-change-while-pregnant/" },
              { name: "育休中のボーナスと社会保険料", href: "/knowledge/bonus-during-leave/" },
              { name: "失業保険の受給期間の延長", href: "/knowledge/unemployment-insurance-extension/" },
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
