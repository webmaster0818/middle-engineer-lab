import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "通勤手当の非課税限度額と社会保険料への影響｜支給義務・残業代・リモートワーク時の扱い【2026年】";
const DESCRIPTION =
  "通勤手当は法律上の支給義務がなく、会社の規程で決まります。電車・バス通勤なら所得税は月15万円まで非課税ですが、社会保険料と雇用保険料の計算には含まれます。月給38万円で通勤手当が1.5万円になると標準報酬月額の等級が上がり、社会保険料が年約5.2万円増える当サイトの試算も掲載しています。";
const URL = "/knowledge/commuting-allowance/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "通勤手当の扱いの一覧（税・社会保険・労働保険・残業代）" },
  { id: "obligation", label: "通勤手当に法律上の支給義務はありません" },
  { id: "tax", label: "所得税の非課税限度額（令和7年・令和8年の改正を含む）" },
  { id: "social", label: "社会保険料・雇用保険料の計算には含まれます" },
  { id: "simulation", label: "当サイトの試算：通勤手当で標準報酬月額の等級が上がる例" },
  { id: "overtime", label: "残業代（割増賃金）の計算基礎からは除外できます" },
  { id: "remote", label: "リモートワーク時の交通費・在宅勤務手当の扱い" },
  { id: "survey", label: "通勤手当を支給している企業の割合と平均支給額" },
  { id: "offer", label: "内定先を比べるときの確認ポイント" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "通勤手当は会社が必ず支給しなければならないものですか？",
    a: "法律上の支給義務はありません。厚生労働省の「社会保険料・労働保険料の賦課対象となる報酬等の範囲に関する検討会」の資料（平成24年9月20日）では、通勤に要する費用は使用者が支給することは義務付けられておらず、通勤手当の支払いを強制する法律はないと整理されています。支給の有無・上限・計算方法は、就業規則や賃金規程、労働契約で決まります。なお、厚生労働省の令和7年就労条件総合調査では、諸手当を支給した企業のうち90.2％が「通勤手当など」を支給していました。",
  },
  {
    q: "通勤手当は所得税がかからないのですか？",
    a: "一定の限度額までは非課税です。国税庁 タックスアンサー No.2582 によると、電車やバスなどの交通機関だけで通勤する場合は、最も経済的かつ合理的な経路・方法による定期券などの金額が非課税で、1か月15万円が上限です。マイカーや自転車で通勤する場合は片道の通勤距離に応じた限度額（2km以上10km未満は月4,200円、95km以上は月6万6,400円など）が定められています（No.2585）。限度額を超える部分は給与として課税されます。",
  },
  {
    q: "所得税がかからないのに、社会保険料はかかるのですか？",
    a: "かかります。日本年金機構は、厚生年金保険の標準報酬月額の対象となる報酬の例に通勤手当を挙げており、報酬月額は通勤手当等を含めて決定されると説明しています。雇用保険でも、厚生労働省の業務取扱要領が「賃金と解されるものの例」に通勤手当を挙げています。所得税の非課税枠と社会保険料の対象は別の制度で決まっているため、扱いが異なります。",
  },
  {
    q: "残業代の計算に通勤手当は含まれますか？",
    a: "含めなくてよいとされています。労働基準法第37条第5項は、割増賃金の基礎となる賃金に家族手当・通勤手当その他厚生労働省令で定める賃金は算入しないと定めています。厚生労働省令である労働基準法施行規則第21条は、このほかに別居手当、子女教育手当、住宅手当、臨時に支払われた賃金、1か月を超える期間ごとに支払われる賃金を挙げています。実際の計算方法は勤務先の賃金規程でご確認ください。",
  },
  {
    q: "フルリモートになって通勤手当がなくなると、社会保険料は変わりますか？",
    a: "変わる場合があります。日本年金機構の事例集では、在宅勤務・テレワークの導入に伴い通勤手当が支払われなくなる、月額から日額に変わるなどの固定的賃金の変動があった場合は、随時改定の対象になるとされています。随時改定は、標準報酬月額に2等級以上の差が生じたときに行われます。当サイトの試算では、月給38万円で通勤手当1万5,000円がなくなると、標準報酬月額が41万円から38万円に下がります（1等級の差のため、この例では随時改定の対象にはならず、次の定時決定で反映されます）。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。月給38万円（基本給など通勤手当以外の報酬）・40歳未満
const simRows: { c: string; pay: string; std: string; health: string; child: string; pension: string; employ: string; total: string; diff: string; diff40: string; strong?: boolean }[] = [
  { c: "0円", pay: "380,000", std: "380,000", health: "18,715", child: "437", pension: "34,770", employ: "1,900", total: "55,822", diff: "―", diff40: "―" },
  { c: "5,000円", pay: "385,000", std: "380,000", health: "18,715", child: "437", pension: "34,770", employ: "1,925", total: "55,847", diff: "+300", diff40: "+300" },
  { c: "10,000円", pay: "390,000", std: "380,000", health: "18,715", child: "437", pension: "34,770", employ: "1,950", total: "55,872", diff: "+600", diff40: "+600" },
  { c: "15,000円", pay: "395,000", std: "410,000", health: "20,192", child: "471", pension: "37,515", employ: "1,975", total: "60,153", diff: "+51,972", diff40: "+54,888", strong: true },
  { c: "20,000円", pay: "400,000", std: "410,000", health: "20,192", child: "471", pension: "37,515", employ: "2,000", total: "60,178", diff: "+52,272", diff40: "+55,188" },
  { c: "30,000円", pay: "410,000", std: "410,000", health: "20,192", child: "471", pension: "37,515", employ: "2,050", total: "60,228", diff: "+52,872", diff40: "+55,788" },
  { c: "50,000円", pay: "430,000", std: "440,000", health: "21,670", child: "506", pension: "40,260", employ: "2,150", total: "64,586", diff: "+105,168", diff40: "+111,000", strong: true },
];

export default function CommutingAllowancePage() {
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
          { name: "通勤手当" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          通勤手当の非課税限度額と社会保険料への影響｜支給義務・残業代・リモートワーク時の扱い
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】通勤手当の扱いの要点</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>通勤手当は法律上の支給義務がなく、支給の有無や上限は会社の規程で決まります。所得税は一定額まで非課税（電車・バス通勤は月15万円が上限）ですが、社会保険料（標準報酬月額）と雇用保険料の計算には含まれます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・所得税：交通機関の定期代などは最も経済的かつ合理的な経路の金額まで非課税で、月15万円が上限です。マイカー・自転車は片道距離ごとの限度額があり、令和7年と令和8年に引き上げられました（国税庁）</li>
              <li>・社会保険料：通勤手当は標準報酬月額の対象となる報酬に含まれます（日本年金機構）。当サイトの試算では、月給38万円の人の通勤手当が1万5,000円になると等級が38万円から41万円に上がり、本人負担の社会保険料が年5万1,972円増えます（40歳未満）</li>
              <li>・残業代：通勤手当は割増賃金の算定基礎に算入しないと定められています（労働基準法第37条第5項）</li>
              <li>・リモートワーク：在宅勤務の日に業務命令で一時的に出社した交通費は、原則として実費弁償として社会保険料の対象外です（厚生労働省・日本年金機構）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票や内定通知書では、通勤手当は「全額支給」「上限月3万円」「支給なし（リモート勤務のため）」など、会社によって書き方が異なります。通勤手当は年収の額面に含めずに記載されることも多いため、転職先を比べるときに見落としやすい項目です。本記事では、国税庁・日本年金機構・協会けんぽ・厚生労働省・e-Gov法令検索で2026年12月7日に確認した内容をもとに、通勤手当の税・社会保険・残業代での扱いを整理し、通勤手当が社会保険料に与える影響を当サイトで計算しました。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "国税庁 タックスアンサー No.2582・No.2585",
            "国税庁 通勤手当の非課税限度額の改正について（令和7年11月・令和8年4月）",
            "日本年金機構 厚生年金保険の保険料",
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 雇用保険 業務取扱要領・令和8年度の雇用保険料率",
            "e-Gov法令検索 労働基準法・労働基準法施行規則",
            "厚生労働省 令和7年就労条件総合調査",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">通勤手当の扱いの一覧（税・社会保険・労働保険・残業代）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            通勤手当は、制度ごとに「含まれる」「含まれない」が分かれます。当サイトで各出典の該当箇所を整理すると、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>制度</th>
                  <th className={th}>通勤手当の扱い</th>
                  <th className={th}>根拠・出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>支給義務</td><td className={td}>法律上の義務なし。会社の規程・労働契約による</td><td className={td}>厚生労働省 検討会資料（平成24年）</td></tr>
                <tr><td className={td}>所得税</td><td className={td}>限度額まで非課税（交通機関は月15万円が上限、マイカー等は距離区分ごと）。超える部分は課税</td><td className={td}>国税庁 No.2582・No.2585（所得税法第9条、所得税法施行令第20条の2）</td></tr>
                <tr><td className={td}>健康保険・厚生年金（標準報酬月額）</td><td className={td}>報酬に含まれる</td><td className={td}>日本年金機構 厚生年金保険の保険料</td></tr>
                <tr><td className={td}>雇用保険（保険料・失業給付の賃金日額）</td><td className={td}>賃金に含まれる</td><td className={td}>厚生労働省 雇用保険 業務取扱要領 50501</td></tr>
                <tr><td className={td}>残業代（割増賃金）の算定基礎</td><td className={td}>算入しない</td><td className={td}>労働基準法第37条第5項・労働基準法施行規則第21条</td></tr>
                <tr><td className={td}>最低賃金の比較対象</td><td className={td}>通勤手当を除外することが一般化している</td><td className={td}>厚生労働省 検討会資料（平成24年）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の記載を整理したものです。住民税の扱いは本記事では確認範囲に含めていません。</p>
        </section>

        <section id="obligation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">通勤手当に法律上の支給義務はありません</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「第2回 社会保険料・労働保険料の賦課対象となる報酬等の範囲に関する検討会」（平成24年9月20日）の資料1「通勤手当について」では、通勤に要する費用は「使用者が支給することは義務付けられておらず、使用者が負担しなければならないという法律はない」と整理されています。同じ資料は、通勤手当を「労働の対償」として支払われる労働基準法上の「賃金」の一部としています。出張の旅費は通常使用者が負担すべきものとして実費弁償で支給されるため賃金にならない点で、通勤手当とは扱いが異なると説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            そのため、支給するかどうか、全額か上限ありか、定期券の現物支給か、新幹線通勤を認めるかといった点は、会社ごとに異なります。同資料も、全額支給、上限あり、定期券での現物支給、新幹線通勤制度など「様々な実態がある」としています。内定先の条件は、労働条件通知書や賃金規程で確認する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この資料は平成24年のものです。個別の労働契約や就業規則で支給が定められている場合は、その定めに従って支給されます。法的な判断が必要な場合は、労働基準監督署や社会保険労務士にご相談ください。
          </p>
        </section>

        <section id="tax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">所得税の非課税限度額（令和7年・令和8年の改正を含む）</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">電車・バスなどの交通機関で通勤する場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 タックスアンサー No.2582（令和8年4月1日現在法令等）によると、交通機関だけで通勤する場合の非課税限度額は、運賃・時間・距離等の事情に照らして最も経済的かつ合理的な経路および方法で通勤した場合の通勤定期券などの金額です。その金額が1か月15万円を超える場合は、15万円が限度額になります。新幹線や特急の運賃も、その経路が最も経済的かつ合理的なものであれば含まれますが、グリーン料金は含まれません。交通機関とマイカー・自転車を併用する場合は、定期券などの金額と距離に応じた限度額の合計で、こちらも月15万円が上限です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">マイカー・自転車などで通勤する場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイカー・自転車などの交通用具を使う場合は、片道の通勤距離（通勤経路に沿った長さ）に応じて1か月当たりの限度額が決まっています。国税庁が公表している改正前後の金額を、当サイトで1つの表にまとめました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>片道の通勤距離</th>
                  <th className={thr}>令和7年3月以前に支払われるべき分</th>
                  <th className={thr}>令和7年4月1日以後</th>
                  <th className={thr}>令和8年4月1日以後（現行）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>2km未満</td><td className={tdr}>全額課税</td><td className={tdr}>全額課税</td><td className={tdr}>全額課税</td></tr>
                <tr><td className={td}>2km以上10km未満</td><td className={tdr}>4,200</td><td className={tdr}>4,200</td><td className={tdr}>4,200</td></tr>
                <tr><td className={td}>10km以上15km未満</td><td className={tdr}>7,100</td><td className={tdr}>7,300</td><td className={tdr}>7,300</td></tr>
                <tr><td className={td}>15km以上25km未満</td><td className={tdr}>12,900</td><td className={tdr}>13,500</td><td className={tdr}>13,500</td></tr>
                <tr><td className={td}>25km以上35km未満</td><td className={tdr}>18,700</td><td className={tdr}>19,700</td><td className={tdr}>19,700</td></tr>
                <tr><td className={td}>35km以上45km未満</td><td className={tdr}>24,400</td><td className={tdr}>25,900</td><td className={tdr}>25,900</td></tr>
                <tr><td className={td}>45km以上55km未満</td><td className={tdr}>28,000</td><td className={tdr}>32,300</td><td className={tdr}>32,300</td></tr>
                <tr><td className={td}>55km以上65km未満</td><td className={tdr}>31,600</td><td className={tdr}>38,700</td><td className={tdr}>38,700</td></tr>
                <tr><td className={td}>65km以上75km未満</td><td className={tdr}>31,600</td><td className={tdr}>38,700</td><td className={tdr}>45,700</td></tr>
                <tr><td className={td}>75km以上85km未満</td><td className={tdr}>31,600</td><td className={tdr}>38,700</td><td className={tdr}>52,700</td></tr>
                <tr><td className={td}>85km以上95km未満</td><td className={tdr}>31,600</td><td className={tdr}>38,700</td><td className={tdr}>59,600</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>95km以上</td><td className={tdr}>31,600</td><td className={tdr}>38,700</td><td className={tdr}>66,400</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">国税庁「通勤手当の非課税限度額の改正について」（令和7年11月・令和8年4月）とタックスアンサー No.2585 をもとに当サイト作成。令和7年改正前は「片道55km以上」が一つの区分（31,600円）、令和7年改正後は「片道55km以上」が38,700円で、令和8年改正で65km以上が細分化されました。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mt-4">
            <li>令和7年の改正：令和7年11月19日に所得税法施行令の一部を改正する政令が公布され、11月20日に施行されました。令和7年4月1日以後に支払われるべき通勤手当に適用されるため、改正前の限度額を超えて支払っていた場合は、令和7年分の年末調整で対応が必要となることがあると国税庁は案内しています</li>
            <li>令和8年の改正：令和8年度税制改正により、片道65km以上の限度額が引き上げられ、勤務先周辺や利用する駅の周辺にある一定の駐車場等の料金を負担することを常例とする人は、距離区分の限度額に駐車場等の料金相当額（上限月5,000円）を加算できるようになりました。令和8年4月1日以後に支払われるべき通勤手当に適用されます</li>
            <li>有料道路を利用してマイカーなどで通勤する場合は、合理的な料金の額と距離区分の限度額の合計（駐車場等の加算を含め最高月15万円）が限度額です（No.2585）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            限度額を超えて支給された部分は、支給した月の給与に上乗せして源泉徴収されます（No.2582・No.2585）。転職先の年収を比べるときは、通勤手当を含んだ金額か含まない金額かを分けて確認すると整理しやすくなります。給与収入と所得の違いは<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="social" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">社会保険料・雇用保険料の計算には含まれます</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">健康保険・厚生年金：標準報酬月額の対象になります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構は「厚生年金保険の保険料」のページで、被保険者が受け取る給与を「基本給のほか残業手当や通勤手当などを含めた税引き前の給与」とし、報酬月額は「通勤手当等を含めた報酬」に現物給与の額も含めて決定されると説明しています。標準報酬月額の対象となる報酬の例にも通勤手当が挙げられています。日本年金機構の「標準報酬月額の定時決定及び随時改定の事務取扱いに関する事例集」でも、報酬等の例に通勤手当が含まれています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            標準報酬月額は、原則として毎年4月・5月・6月に受けた報酬の平均で決まり、9月から翌年8月まで適用されます（定時決定）。固定的賃金が変わり、標準報酬月額に2等級以上の差が生じた場合は随時改定が行われます。事例集では、自動車通勤者のガソリン単価の見直しにより通勤手当が変わる場合も、固定的賃金の変動として扱うとされています。転居や転職で通勤手当が変わると、社会保険料が変わる可能性があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">雇用保険：賃金に含まれます</h3>
          <p className="text-slate-600 leading-relaxed">
            厚生労働省の雇用保険に関する業務取扱要領（失業等給付関係・賃金日額の算定の基礎となる賃金の範囲）は、雇用保険法が標準報酬制ではなく総賃金制をとっていると説明し、「賃金と解されるものの例」に通勤手当を挙げています。通勤手当など月に対応する手当を支払いの便宜上年3回以内にまとめて支払った場合も、賃金日額の算定の基礎に含まれるとされています。雇用保険料は等級ではなく実際の支給額に料率（令和8年度の一般の事業の労働者負担は1,000分の5）を掛けて計算するため、通勤手当1万円につき月50円の負担です。退職後の失業給付（基本手当）の計算の基礎となる賃金日額にも、通勤手当は含まれます。
          </p>
        </section>

        <section id="simulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイトの試算：通勤手当で標準報酬月額の等級が上がる例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ月給でも、通勤手当の額によって標準報酬月額の等級が変わり、社会保険料が増えることがあります。当サイトでは、通勤手当以外の報酬が月38万円（賞与なし・年456万円）の会社員について、通勤手当の額ごとに毎月の本人負担の社会保険料を計算しました（協会けんぽ東京支部・40歳未満、単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>通勤手当（月）</th>
                  <th className={thr}>報酬月額</th>
                  <th className={thr}>標準報酬月額</th>
                  <th className={thr}>健康保険</th>
                  <th className={thr}>子ども・子育て支援金</th>
                  <th className={thr}>厚生年金</th>
                  <th className={thr}>雇用保険</th>
                  <th className={thr}>月の合計</th>
                  <th className={thr}>年間の増加（0円との差）</th>
                  <th className={thr}>40歳以上の年間の増加</th>
                </tr>
              </thead>
              <tbody>
                {simRows.map((r) => (
                  <tr key={r.c} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.c}</td>
                    <td className={tdr}>{r.pay}</td>
                    <td className={tdr}>{r.std}</td>
                    <td className={tdr}>{r.health}</td>
                    <td className={tdr}>{r.child}</td>
                    <td className={tdr}>{r.pension}</td>
                    <td className={tdr}>{r.employ}</td>
                    <td className={tdr}>{r.total}</td>
                    <td className={tdr}>{r.diff}</td>
                    <td className={tdr}>{r.diff40}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日、Pythonで計算）。健康保険・子ども・子育て支援金・厚生年金は、協会けんぽ 令和8年度保険料額表（東京支部）の標準報酬月額38万円・41万円・44万円の「折半額」の欄（端数は50銭以下切捨て・50銭超切上げ）と一致することを確認しています。40歳以上の列は介護保険料（1.62％）を含めた健康保険料で計算した増加額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算の手順は次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>月給38万円に通勤手当を加えた額を報酬月額とし、協会けんぽ 令和8年度保険料額表（東京支部）の等級に当てはめます。報酬月額37万円以上39万5,000円未満は標準報酬月額38万円、39万5,000円以上42万5,000円未満は41万円、42万5,000円以上45万5,000円未満は44万円です。</li>
            <li>標準報酬月額に、健康保険料率9.85％（40歳以上は介護保険料率を加えた11.47％）、子ども・子育て支援金率0.23％、厚生年金保険料率18.3％のそれぞれ半分を掛け、本人負担額を出します。</li>
            <li>雇用保険料は、等級ではなく報酬月額（通勤手当を含む実際の支給額）に1,000分の5を掛けます。</li>
            <li>通勤手当0円の場合との差を12倍して、年間の増加額とします。</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">試算から分かること</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            この例では、通勤手当が1万円までは等級が変わらず、増えるのは雇用保険料（年600円まで）だけです。通勤手当が1万5,000円になると報酬月額が39万5,000円に達し、等級が38万円から41万円に上がるため、本人負担の社会保険料は年5万1,972円増えます（40歳以上は年5万4,888円）。通勤手当は年18万円ですが、これは通勤費の補填であり、手元に残るお金ではありません。一方で社会保険料は増えるため、通勤費がかかる勤務先では、同じ月給でも手取りが少なくなる場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料が増えると社会保険料控除も増えるため、所得税・住民税は少し減ります。同じ前提（東京都特別区・独身・社会保険料控除と基礎控除のみ・令和8年分の所得税と翌年度分の住民税）で当サイトが計算すると、通勤手当0円の場合の所得税・住民税の合計は28万9,600円、1万5,000円の場合は28万1,800円で、年7,800円少なくなりました。差し引きでは、通勤手当1万5,000円の場合の手取り（通勤手当を除く）は、0円の場合より年約4.4万円少なくなります。所得税・住民税の計算方法は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>と同じです。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、厚生年金の標準報酬月額は将来の年金額の計算にも使われます（日本年金機構）。増えた厚生年金保険料は将来の老齢厚生年金に反映されるため、増加分のすべてが損失になるわけではありません。また、等級の境目に近いかどうかで結果は大きく変わります。月給が等級の上限に近い場合は少額の通勤手当でも等級が上がり、下限に近い場合は数万円の通勤手当でも等級が変わらないことがあります。ご自身の金額は、協会けんぽまたは加入する健康保険組合の保険料額表で確認してください。
          </p>
        </section>

        <section id="overtime" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">残業代（割増賃金）の計算基礎からは除外できます</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第37条第5項は、時間外・休日・深夜労働の割増賃金の基礎となる賃金には「家族手当、通勤手当その他厚生労働省令で定める賃金は算入しない」と定めています。厚生労働省令である労働基準法施行規則第21条は、家族手当・通勤手当のほか、別居手当、子女教育手当、住宅手当、臨時に支払われた賃金、1か月を超える期間ごとに支払われる賃金を算入しない賃金として挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            そのため、月給の内訳で通勤手当が多い場合でも、残業代の単価は通勤手当を除いた賃金で計算されるのが一般的です。逆に、求人票の「月給」に通勤手当が含まれて表示されている場合、残業代の単価は表示額より低くなる点に注意が必要です。個別の判断は勤務先や労働基準監督署でご確認ください。
          </p>
        </section>

        <section id="remote" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">リモートワーク時の交通費・在宅勤務手当の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニア職では、フルリモートや出社日が限られた働き方も多く見られます。厚生労働省のテレワーク総合ポータルサイトのQ＆Aと、日本年金機構の事例集では、出社時の交通費の扱いを、その日の労働契約上の労務提供地が自宅か会社かで分けています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ケース</th>
                  <th className={th}>社会保険料・労働保険料の扱い</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>労務提供地が自宅の日に、業務命令で一時的に出社した交通費を会社が負担</td><td className={td}>原則として実費弁償。報酬等・賃金に含まれない</td><td className={td}>厚生労働省 テレワーク総合ポータルサイト、日本年金機構 事例集</td></tr>
                <tr><td className={td}>労務提供地が会社の日に、自宅から出社する費用を会社が負担</td><td className={td}>原則として通勤手当。報酬等・賃金に含まれる</td><td className={td}>同上</td></tr>
                <tr><td className={td}>在宅勤務手当（使わなくても返還不要な渡し切り。例：毎月5,000円）</td><td className={td}>報酬等・賃金に含まれると考えられる</td><td className={td}>厚生労働省 テレワーク総合ポータルサイト</td></tr>
                <tr><td className={td}>在宅勤務手当（業務に必要な費用の実費分に対応するもの）</td><td className={td}>実費弁償として報酬等・賃金に含まれないと考えられる</td><td className={td}>同上</td></tr>
                <tr><td className={td}>テレワーク導入で通勤手当が支払われなくなる・日額支給に変わる</td><td className={td}>固定的賃金の変動として随時改定の対象</td><td className={td}>日本年金機構 事例集</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが出典の記載を整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            所得税については、国税庁の「在宅勤務に係る費用負担等に関するFAQ（源泉所得税関係）」（令和8年4月1日更新）が、在宅勤務に通常必要な費用を実費相当額で精算する方法で支給する金銭は給与として課税する必要がない一方、毎月5,000円を渡し切りで支給する在宅勤務手当のように返還不要なものは給与として課税する必要があるとしています。同FAQでは、会社が認めた職場以外の場所での勤務に通常必要な交通費などを、精算する方法または旅費規程等に基づいて支給する場合も、給与として課税する必要はないとされています。ただし、このFAQの事例は感染予防のためのホテル勤務を想定したもので、在宅勤務者が出社する場合の交通費全般について国税庁がどう扱うかは、本記事で確認した範囲では明示されていませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            リモートワーク可の求人では、「出社時の交通費は実費精算」「通勤手当は日額支給」など扱いがさまざまです。リモートワーク求人の見極め方は<Link href="/knowledge/remote-work/" className="text-blue-600 hover:underline">リモートワーク求人の探し方</Link>でご説明しています。
          </p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">通勤手当を支給している企業の割合と平均支給額</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「令和7年就労条件総合調査」（常用労働者30人以上の民営企業が対象、有効回答3,820社）では、令和6年11月分の諸手当の支給状況が集計されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業規模</th>
                  <th className={thr}>「通勤手当など」の支給企業割合（諸手当を支給した企業に対する割合）</th>
                  <th className={thr}>支給された労働者1人平均支給額（1か月換算）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>令和7年調査計</td><td className={tdr}>90.2％（全企業に対しては82.5％）</td><td className={tdr}>12,700円</td></tr>
                <tr><td className={td}>1,000人以上</td><td className={tdr}>93.9％</td><td className={tdr}>12,300円</td></tr>
                <tr><td className={td}>300〜999人</td><td className={tdr}>93.1％</td><td className={tdr}>12,100円</td></tr>
                <tr><td className={td}>100〜299人</td><td className={tdr}>91.7％</td><td className={tdr}>11,300円</td></tr>
                <tr><td className={td}>30〜99人</td><td className={tdr}>89.3％</td><td className={tdr}>15,300円</td></tr>
                <tr><td className={td}>（参考）令和2年調査計（令和元年11月分）</td><td className={tdr}>92.3％（全企業に対しては79.7％）</td><td className={tdr}>11,700円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">厚生労働省「令和7（2025）年就労条件総合調査の概況」第17表・第18表より当サイト作成。平均支給額は千円単位の公表値を円に換算しています。調査上の「通勤手当」は定期乗車券などの現物支給を含み、1か月以上の期間を対象とする支給は1か月分に換算されています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            支給企業割合は9割前後ですが、全企業に対する割合では82.5％で、通勤手当を支給していない企業もあります。平均支給額の月1万2,700円は、当サイトの試算で等級が上がらなかった1万円と、等級が上がった1万5,000円の間にあたる金額です。平均額は通勤距離や居住地によって大きく変わるため、目安としてご覧ください。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内定先を比べるときの確認ポイント</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの内容をもとに、当サイトでは内定先の通勤手当について次の点を確認することをおすすめしています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>支給の有無と上限：全額支給か、上限（月3万円など）があるか。上限を超える通勤費は自己負担になります</li>
            <li>表示されている年収・月給に通勤手当が含まれているか：含まれている場合、残業代の単価は表示額より低くなります</li>
            <li>リモートワーク時の扱い：定期代の月額支給か、出社日数に応じた実費精算か。出社日の交通費が報酬に含まれるかは、その日の労務提供地で変わります</li>
            <li>新幹線通勤の可否：非課税限度額は最も経済的かつ合理的な経路の金額まで（月15万円が上限）で、会社が認めるかは規程によります</li>
            <li>社会保険料への影響：通勤手当は標準報酬月額に含まれるため、遠方から通う場合は同じ月給でも社会保険料が高くなることがあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            年収・手当・働き方をまとめて比べる方法は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>内定条件の比べ方：<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link></li>
            <li>リモートワーク求人の見極め方：<Link href="/knowledge/remote-work/" className="text-blue-600 hover:underline">リモートワーク求人の探し方</Link></li>
            <li>給与収入と給与所得の違い：<Link href="/knowledge/income-vs-shotoku/" className="text-blue-600 hover:underline">収入と所得の違いとは？</Link></li>
            <li>社会保険料・税金を差し引いた手取りの計算：<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取りはいくら？</Link></li>
            <li>退職後の健康保険の選び方：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link></li>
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
            <li>国税庁 タックスアンサー No.2582 電車・バス通勤者の通勤手当：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2582.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2582.htm</a></li>
            <li>国税庁 タックスアンサー No.2585 マイカー・自転車通勤者の通勤手当：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2585.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2585.htm</a></li>
            <li>国税庁「通勤手当の非課税限度額の改正について」（令和7年11月）：<a href="https://www.nta.go.jp/users/gensen/2025tsukin/index.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/users/gensen/2025tsukin/index.htm</a></li>
            <li>国税庁「通勤手当の非課税限度額の改正について」（令和8年4月）：<a href="https://www.nta.go.jp/users/gensen/2026tsukin/index.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/users/gensen/2026tsukin/index.htm</a></li>
            <li>国税庁「通勤手当の非課税限度額の改正に関するＱ＆Ａ」（令和8年4月）：<a href="https://www.nta.go.jp/users/gensen/2026tsukin/pdf/01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/users/gensen/2026tsukin/pdf/01.pdf</a></li>
            <li>国税庁「在宅勤務に係る費用負担等に関するFAQ（源泉所得税関係）」（令和8年4月1日更新）：<a href="https://www.nta.go.jp/publication/pamph/pdf/0020012-080.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/pdf/0020012-080.pdf</a></li>
            <li>日本年金機構「厚生年金保険の保険料」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html</a></li>
            <li>日本年金機構「標準報酬月額の定時決定及び随時改定の事務取扱いに関する事例集」：<a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.files/jireisyu.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.files/jireisyu.pdf</a></li>
            <li>全国健康保険協会「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>厚生労働省 雇用保険に関する業務取扱要領（賃金日額の算定の基礎となる賃金の範囲）：<a href="https://www.mhlw.go.jp/content/001689749.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001689749.pdf</a></li>
            <li>厚生労働省 第2回 社会保険料・労働保険料の賦課対象となる報酬等の範囲に関する検討会 資料1「通勤手当について」（平成24年9月20日）：<a href="https://www.mhlw.go.jp/stf/shingi/2r9852000002lwz0-att/2r9852000002lx1m.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/shingi/2r9852000002lwz0-att/2r9852000002lx1m.pdf</a></li>
            <li>厚生労働省 テレワーク総合ポータルサイト「テレワークを導入した際の交通費や在宅勤務手当は社会保険料・労働保険料等の算定基礎に含めるべきでしょうか？」：<a href="https://telework.mhlw.go.jp/info/qa/%E3%83%86%E3%83%AC%E3%83%AF%E3%83%BC%E3%82%AF%E3%82%92%E5%B0%8E%E5%85%A5%E3%81%97%E3%81%9F%E9%9A%9B%E3%81%AE%E4%BA%A4%E9%80%9A%E8%B2%BB%E3%82%84%E5%9C%A8%E5%AE%85%E5%8B%A4%E5%8B%99%E6%89%8B%E5%BD%93/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://telework.mhlw.go.jp/info/qa/（テレワークを導入した際の交通費や在宅勤務手当）</a></li>
            <li>厚生労働省「令和7（2025）年就労条件総合調査の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf</a></li>
            <li>e-Gov法令検索「労働基準法」（第37条第5項）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov法令検索「労働基準法施行規則」（第21条）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "複数内定オファーの比較方法", href: "/knowledge/offer-compare/" },
              { name: "リモートワーク求人の探し方", href: "/knowledge/remote-work/" },
              { name: "収入と所得の違いとは？", href: "/knowledge/income-vs-shotoku/" },
              { name: "年収500万円の手取りはいくら？", href: "/knowledge/take-home-500man/" },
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
