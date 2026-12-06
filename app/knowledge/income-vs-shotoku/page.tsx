import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "収入と所得の違いとは？給与収入300万〜1,000万円の給与所得早見表と源泉徴収票の見方【令和8年分】";
const DESCRIPTION =
  "収入と所得の違いを国税庁の資料にもとづいてご説明します。会社員の給与所得は、給与収入から給与所得控除を差し引いた金額です。給与収入300万〜1,000万円の給与所得を令和8年分の規定で当サイトが計算した早見表、源泉徴収票の見方、副業の20万円基準も掲載しています。";
const URL = "/knowledge/income-vs-shotoku/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "terms", label: "国税庁の用語で見る「収入」と「所得」" },
  { id: "flow", label: "所得税の計算の流れ（収入から税額まで）" },
  { id: "kinds", label: "所得の10区分と、会社員・副業・フリーランスに関係するもの" },
  { id: "table", label: "給与収入別の給与所得早見表（当サイト算出）" },
  { id: "method", label: "早見表の計算方法とプログラム" },
  { id: "gensen", label: "源泉徴収票で「収入」と「所得」を確認する欄" },
  { id: "criteria", label: "「所得」で判定される主な基準" },
  { id: "side", label: "副業・フリーランスの場合の収入と所得" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "収入と所得の違いは何ですか？",
    a: "収入は、源泉徴収される前の受け取った金額そのものです。所得は、収入から必要経費（会社員の場合は給与所得控除額）を差し引いた金額です。国税庁タックスアンサー No.1400 では、給与所得の金額を「収入金額（源泉徴収される前の金額）－給与所得控除額」と示しています。事業所得や業務に係る雑所得は「総収入金額－必要経費」で計算します（No.1350・No.1500）。",
  },
  {
    q: "年収500万円の会社員の所得はいくらですか？",
    a: "給与収入だけの場合、令和8年分の規定で当サイトが計算すると、給与所得は356万円です（給与所得控除額144万円）。給与収入が660万円未満のときは所得税法別表第五で求めることとされており、国税庁 No.1410 の計算方法（収入金額を4で割って千円未満を切り捨て、4を掛けた金額×80％－44万円）で計算しました。国税庁 No.1000 の具体例では、給与収入600万円の源泉徴収票の給与所得控除後の金額が436万円とされており、当サイトの計算結果と一致しています。",
  },
  {
    q: "配偶者控除の「62万円以下」は収入ですか、所得ですか？",
    a: "所得（合計所得金額）です。国税庁 No.1191 によると、令和8年分から控除対象配偶者の要件は合計所得金額62万円以下で、給与のみの場合は給与収入136万円以下です（令和7年分は58万円以下・123万円以下）。令和8年分の金額は令和8年12月1日に施行されます。配偶者の収入の種類によって、収入で見た目安は変わります。",
  },
  {
    q: "会社員の副業で確定申告が必要になる「20万円」は収入ですか、所得ですか？",
    a: "所得です。国税庁 No.1900 では、給与を1か所から受けていて全部が源泉徴収の対象となる人のうち、給与所得・退職所得以外の各種の所得金額の合計額が20万円を超える人は確定申告が必要とされています。副業の売上（収入）ではなく、必要経費を差し引いた後の所得金額で判断します。なお、住民税は所得税とは別の手続きのため、お住まいの市区町村の案内もご確認ください。",
  },
  {
    q: "源泉徴収票のどの欄が収入で、どの欄が所得ですか？",
    a: "「支払金額」の欄が給与等の収入金額、「給与所得控除後の金額」の欄が給与所得の金額です。国税庁 No.1410 は給与所得控除の表で「給与等の収入金額（給与所得の源泉徴収票の支払金額）」と記載しており、No.1000 の具体例では源泉徴収票の給与所得控除後の金額を所得金額（給与所得）として計算しています。転職した年に源泉徴収票が2枚以上ある場合は、支払金額を合計して給与所得控除の表を当てはめます（No.1410）。",
  },
];

// 当サイト算出（calc_income.py の実行結果）。令和8年分の規定（国税庁 No.1410・所得税法別表第五）
const tableRows: { income: string; deduction: string; shotoku: string; ratio: string; kiso: string }[] = [
  { income: "300万円", deduction: "98万円", shotoku: "202万円", ratio: "67.3％", kiso: "104万円" },
  { income: "400万円", deduction: "124万円", shotoku: "276万円", ratio: "69.0％", kiso: "104万円" },
  { income: "500万円", deduction: "144万円", shotoku: "356万円", ratio: "71.2％", kiso: "104万円" },
  { income: "600万円", deduction: "164万円", shotoku: "436万円", ratio: "72.7％", kiso: "104万円" },
  { income: "700万円", deduction: "180万円", shotoku: "520万円", ratio: "74.3％", kiso: "67万円" },
  { income: "800万円", deduction: "190万円", shotoku: "610万円", ratio: "76.2％", kiso: "67万円" },
  { income: "1,000万円", deduction: "195万円", shotoku: "805万円", ratio: "80.5％", kiso: "62万円" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

export default function IncomeVsShotokuPage() {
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
          { name: "収入と所得の違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          収入と所得の違いとは？給与収入300万〜1,000万円の給与所得早見表と源泉徴収票の見方
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】収入と所得の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>収入は税金や社会保険料が差し引かれる前に受け取った金額、所得は収入から必要経費（会社員の場合は給与所得控除額）を差し引いた金額です。会社員の場合は「給与収入－給与所得控除額＝給与所得」で、年収（給与収入）500万円の給与所得は356万円です（令和8年分の規定で当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・源泉徴収票では「支払金額」が収入、「給与所得控除後の金額」が所得にあたります</li>
              <li>・配偶者控除・扶養控除の「62万円以下」（令和8年分）、副業の確定申告の「20万円超」、基礎控除の区分は、いずれも収入ではなく所得で判定します</li>
              <li>・副業やフリーランスの所得は「総収入金額－必要経費」です。売上がそのまま所得になるわけではありません</li>
              <li>・所得から所得控除（基礎控除・社会保険料控除など）を差し引いた金額が「課税所得金額」で、所得税の税率はこの金額に掛けます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票の「年収」、源泉徴収票の「支払金額」、扶養の条件の「所得」など、似た言葉が場面ごとに使い分けられています。本記事では、30〜40代の会社員エンジニアが転職・副業・フリーランス化を検討する場面を想定し、国税庁タックスアンサーと所得税法の用語どおりに「収入」と「所得」の違いをご説明します。あわせて、給与収入300万〜1,000万円の給与所得を、国税庁 No.1410 の計算方法で当サイトが計算した早見表を掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          所得から税額と手取り額までを計算した例は、<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>と<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>でご紹介しています。本記事は、その前提となる収入と所得の区別に絞っています。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "国税庁 タックスアンサー No.1000・No.1300・No.1400・No.1410",
            "国税庁 タックスアンサー No.1199・No.1180・No.1191・No.2672",
            "国税庁 タックスアンサー No.1350・No.1500・No.1900・No.2220・No.2260・No.7411",
            "所得税法（e-Gov法令検索）",
            "総務省 個人住民税",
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

        <section id="terms" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国税庁の用語で見る「収入」と「所得」</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税の計算では、「収入金額」「所得金額」「合計所得金額」「課税所得金額」がそれぞれ別の意味で使われています。国税庁タックスアンサーと所得税法の記載を、当サイトで次の表に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用語</th>
                  <th className={th}>意味（公式資料の記載）</th>
                  <th className={th}>給与収入だけの会社員の場合</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>収入金額</td><td className={td}>源泉徴収される前の金額。金銭のほか、商品の無償譲渡や社宅の低額貸与などの経済的利益（現物給与）も含まれます</td><td className={td}>年収（額面）。源泉徴収票の「支払金額」</td><td className={td}>国税庁 No.1400・No.1410</td></tr>
                <tr><td className={td}>所得金額（各種所得の金額）</td><td className={td}>所得の種類ごとに計算した金額。給与所得は「収入金額－給与所得控除額」、事業所得は「総収入金額－必要経費」</td><td className={td}>給与所得。源泉徴収票の「給与所得控除後の金額」</td><td className={td}>国税庁 No.1400・No.1350</td></tr>
                <tr><td className={td}>総所得金額</td><td className={td}>総合課税の対象となる所得（不動産所得・事業所得・給与所得・雑所得など）の金額を一定の方法で合計した金額</td><td className={td}>給与所得と同じ金額</td><td className={td}>国税庁 No.2220、所得税法第22条</td></tr>
                <tr><td className={td}>合計所得金額</td><td className={td}>純損失・雑損失の繰越控除を適用しないで計算した総所得金額、退職所得金額および山林所得金額の合計額。基礎控除・配偶者控除などの判定に使われます</td><td className={td}>給与所得と同じ金額</td><td className={td}>所得税法第2条第1項第30号、国税庁 No.1199・No.1191</td></tr>
                <tr><td className={td}>課税所得金額</td><td className={td}>すべての所得金額から所得控除額を差し引いた金額。この金額に税率を適用して所得税額を計算します</td><td className={td}>給与所得－（基礎控除・社会保険料控除など）</td><td className={td}>国税庁 No.1000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の該当箇所を整理したものです。退職金や山林の譲渡、申告分離課税の対象となる所得（土地建物・株式等の譲渡など）がある場合は、各金額の範囲が変わるため、国税庁の各タックスアンサーでご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            総務省の個人住民税の説明でも、「所得とは、企業などから受け取る収入から必要経費を差し引いた額」とされています。会社員には必要経費の実額を差し引く代わりに、所得税法で定められた給与所得控除額を差し引く仕組みがあります（国税庁 No.1400）。通勤費や研修費、資格取得費などの特定支出が給与所得控除額の2分の1を超える場合は、確定申告で超える部分を差し引ける「特定支出控除」もあります。
          </p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">所得税の計算の流れ（収入から税額まで）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.1000「所得税のしくみ」と所得税法第21条（税額の計算の順序）では、所得税を次の順序で計算すると示されています。「収入」は出発点で、税率を掛けるのは「課税所得金額」です。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>収入金額から、所得の種類ごとに所得金額を計算します（給与所得・事業所得・雑所得など10種類）</li>
            <li>各所得金額をもとに、総所得金額などを計算します</li>
            <li>所得控除（基礎控除、社会保険料控除、配偶者控除、扶養控除など16種類）を差し引いて課税所得金額を計算します</li>
            <li>課税所得金額に税率（5〜45％の7段階の超過累進税率、国税庁 No.2260）を適用して所得税額を計算します</li>
            <li>税額控除（住宅借入金等特別控除など）を差し引き、基準所得税額に2.1％の復興特別所得税を加えます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            国税庁 No.1000 の具体例では、給与収入600万円の会社員の源泉徴収票の給与所得控除後の金額が436万円、所得控除の額の合計額が166万円とされています。このとき、収入600万円・所得436万円・課税所得金額270万円（436万円－166万円）と、同じ人でも3つの金額が別々に存在します。なお、令和9年1月1日以後に生ずる所得については、復興特別所得税の税率が1.1％に引き下げられ、防衛特別所得税が加わります（国税庁 No.1000・No.1400）。
          </p>
        </section>

        <section id="kinds" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">所得の10区分と、会社員・副業・フリーランスに関係するもの</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            所得税法では、所得をその性質によって10種類に区分しています（国税庁 No.1300）。利子所得、配当所得、不動産所得、事業所得、給与所得、退職所得、山林所得、譲渡所得、一時所得、雑所得です。エンジニアの働き方に関係が深いものを、当サイトで次の表にまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>所得の種類</th>
                  <th className={th}>国税庁の説明（要約）</th>
                  <th className={th}>所得金額の計算</th>
                  <th className={th}>主な場面</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>給与所得</td><td className={td}>使用人や役員等が受ける俸給・給料・賃金・賞与などに係る所得</td><td className={td}>収入金額－給与所得控除額</td><td className={td}>会社員としての給与・賞与</td></tr>
                <tr><td className={td}>事業所得</td><td className={td}>農業、製造業、卸売業、小売業、サービス業その他の事業から生ずる所得</td><td className={td}>総収入金額－必要経費</td><td className={td}>事業として営むフリーランス</td></tr>
                <tr><td className={td}>雑所得</td><td className={td}>他の9種類のいずれにも当たらない所得。副業に係る所得（原稿料など）や公的年金等が該当</td><td className={td}>業務に係るもの：総収入金額－必要経費</td><td className={td}>会社員の副業（営利を目的とした継続的なもの）</td></tr>
                <tr><td className={td}>退職所得</td><td className={td}>退職により勤務先から受ける退職手当などの所得</td><td className={td}>（収入金額－退職所得控除額）×2分の1が原則</td><td className={td}>転職時の退職金</td></tr>
                <tr><td className={td}>譲渡所得・配当所得</td><td className={td}>資産の譲渡による所得、株式の配当などに係る所得</td><td className={td}>種類ごとに規定</td><td className={td}>株式・自社株の売却や配当</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">国税庁 No.1300・No.1350・No.1500 の記載を当サイトが要約したものです。退職所得の計算式は所得税法第30条第2項の原則で、短期退職手当等・特定役員退職手当等は計算方法が異なります。副業の所得が事業所得と雑所得のどちらに当たるかは取引の実態で判断されるため、本記事では判定の基準までは扱っていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            雑所得の金額の計算上生じた損失は、他の所得の金額と損益通算できません（国税庁 No.1500）。副業で赤字が出ても、給与所得と相殺できない場合がある点にご注意ください。
          </p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与収入別の給与所得早見表（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            給与収入だけの会社員について、令和8年分の給与所得控除の規定（国税庁 No.1410）と所得税法別表第五の規定にもとづき、当サイトが給与所得を計算しました。給与所得だけの場合は合計所得金額も同じ金額になるため、その金額に対応する令和8年分の所得税の基礎控除（国税庁 No.1199）もあわせて記載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>給与収入（源泉徴収票の支払金額）</th>
                  <th className={thr}>給与所得控除額</th>
                  <th className={thr}>給与所得（給与所得控除後の金額）</th>
                  <th className={thr}>収入に占める所得の割合</th>
                  <th className={thr}>所得税の基礎控除（令和8年分）</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((r) => (
                  <tr key={r.income} className={r.income === "500万円" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.income}</td>
                    <td className={tdr}>{r.deduction}</td>
                    <td className={tdr}>{r.shotoku}</td>
                    <td className={tdr}>{r.ratio}</td>
                    <td className={tdr}>{r.kiso}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月6日、Pythonで計算）。給与所得控除額は「給与収入－給与所得」として求めています。所得金額調整控除（子ども・特別障害者等を有する場合など）や特定支出控除は考慮していません。基礎控除は合計所得金額489万円以下で104万円、489万円超655万円以下で67万円、655万円超2,350万円以下で62万円です（令和8年分・令和9年分）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算結果から、次の点が読み取れます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>給与収入300万円では所得が収入の67.3％、1,000万円では80.5％でした。給与所得控除額は収入が増えるほど増えますが、850万円を超えると195万円で頭打ちになるため、収入が高いほど所得の割合が高くなります</li>
            <li>給与収入600万円の給与所得436万円は、国税庁 No.1000 の具体例（源泉徴収票の給与所得控除後の金額436万円）と一致しています。給与収入400万円・500万円・1,000万円の値は、当サイトの手取り試算で使った給与所得（276万円・356万円・805万円）とも一致しています</li>
            <li>給与収入700万円の給与所得は520万円で、合計所得金額489万円を超えるため、所得税の基礎控除は104万円から67万円に下がります。基礎控除の区分は給与収入ではなく所得で判定されるため、年収だけを見ても区分は分かりません</li>
            <li>令和8年分の改正では、給与所得控除の最低額が65万円（令和7年分）から74万円に引き上げられました。改正で変わったのは給与収入220万円未満の部分のため、この表の7例（300万円以上）の給与所得は令和7年分と同じです</li>
          </ul>
        </section>

        <section id="method" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">早見表の計算方法とプログラム</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国税庁 No.1410 によると、給与等の収入金額が660万円未満の場合は、所得税法別表第五（年末調整等のための給与所得控除後の給与等の金額の表）により給与所得の金額を求めます。別表第五は収入金額を4,000円刻みで区切った表のため、No.1410 に掲載されている計算方法では、収入金額を4で割って千円未満の端数を切り捨て、4を掛けた金額を使います。660万円以上の場合は No.1410 の速算表（850万円未満は「収入金額×90％－110万円」、850万円以上は「収入金額－195万円」）を使います。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>給与等の収入金額（令和8年分・令和9年分）</th>
                  <th className={th}>給与所得控除額</th>
                  <th className={th}>給与所得の金額の計算（国税庁 No.1410 の計算方法）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>220万円まで</td><td className={td}>74万円</td><td className={td}>収入金額69万1,000円以上の部分は No.1410 の注2の表による</td></tr>
                <tr><td className={td}>220万円超360万円まで</td><td className={td}>収入金額×30％＋8万円</td><td className={td}>（収入金額÷4、千円未満切捨て）×4×70％－8万円</td></tr>
                <tr><td className={td}>360万円超660万円まで</td><td className={td}>収入金額×20％＋44万円</td><td className={td}>（収入金額÷4、千円未満切捨て）×4×80％－44万円（660万円未満）</td></tr>
                <tr><td className={td}>660万円超850万円まで</td><td className={td}>収入金額×10％＋110万円</td><td className={td}>収入金額×90％－110万円</td></tr>
                <tr><td className={td}>850万円超</td><td className={td}>195万円（上限）</td><td className={td}>収入金額－195万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">国税庁 No.1410 の表と、同ページの計算機能で使われている計算方法を当サイトが整理したものです。令和8年分の金額は令和8年12月1日に施行され、令和8年分および令和9年分に適用されます。給与所得の源泉徴収票が2枚以上ある場合は、支払金額の合計額で表を適用します。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">計算に使ったプログラム（Python）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`def kyuyo_shotoku_r8(x):
    if x <= 740_999: return 0
    if x < 2_191_000: return x - 740_000
    if x < 2_193_000: return 1_451_000
    if x < 2_196_000: return 1_453_000
    if x < 2_200_000: return 1_456_000
    if x < 3_600_000: return (x // 4000 * 4000) * 7 // 10 - 80_000
    if x < 6_600_000: return (x // 4000 * 4000) * 8 // 10 - 440_000
    if x < 8_500_000: return x * 9 // 10 - 1_100_000
    return x - 1_950_000

def kiso_r8(g):
    if g <= 4_890_000: return 1_040_000
    if g <= 6_550_000: return 670_000
    if g <= 23_500_000: return 620_000
    return None

for man in (300, 400, 500, 600, 700, 800, 1000):
    x = man * 10_000
    g = kyuyo_shotoku_r8(x)
    print(man, x, x - g, g, f"{g/x:.1%}", kiso_r8(g))`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月6日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`300 3000000 980000 2020000 67.3% 1040000
400 4000000 1240000 2760000 69.0% 1040000
500 5000000 1440000 3560000 71.2% 1040000
600 6000000 1640000 4360000 72.7% 1040000
700 7000000 1800000 5200000 74.3% 670000
800 8000000 1900000 6100000 76.2% 670000
1000 10000000 1950000 8050000 80.5% 620000`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、給与収入（万円）、給与収入（円）、給与所得控除額、給与所得、収入に占める所得の割合、所得税の基礎控除です。給与収入300万円・400万円・500万円・600万円の給与所得は、e-Gov法令検索に掲載されている所得税法別表第五の該当欄（給与等の金額300万円・400万円・500万円・600万円の行）の値とも一致することを確認しています。</p>
        </section>

        <section id="gensen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">源泉徴収票で「収入」と「所得」を確認する欄</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社員の場合、自分の収入と所得は、勤務先から交付される給与所得の源泉徴収票で確認できます。給与の支払者は、原則としてすべての受給者に、その年の翌年1月31日まで（年の中途で退職した方は退職の日以後1か月以内）に源泉徴収票を交付することとされています（国税庁 No.7411）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>源泉徴収票の欄</th>
                  <th className={th}>税法上の意味</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>支払金額</td><td className={td}>給与等の収入金額（収入）</td><td className={td}>国税庁 No.1410 の表の見出し「給与等の収入金額（給与所得の源泉徴収票の支払金額）」</td></tr>
                <tr><td className={td}>給与所得控除後の金額</td><td className={td}>給与所得の金額（所得）</td><td className={td}>国税庁 No.1000 の具体例2で、この金額を所得金額（給与所得）として計算</td></tr>
                <tr><td className={td}>所得控除の額の合計額</td><td className={td}>年末調整で差し引かれた所得控除の合計</td><td className={td}>国税庁 No.1000 の具体例2</td></tr>
                <tr><td className={td}>源泉徴収税額</td><td className={td}>年末調整後の所得税および復興特別所得税の額</td><td className={td}>国税庁 No.1000 の具体例2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが国税庁の記載をもとに整理したものです。年末調整を受けていない場合は、記載内容が異なることがあります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            転職した年は、前職と現職の源泉徴収票が1枚ずつになることがあります。国税庁 No.1410 は、同一年分の源泉徴収票が2枚以上ある場合は支払金額の合計額で給与所得控除の表を適用するとしています。2枚の「給与所得控除後の金額」を単純に足した金額とは一致しない場合があるため、合計の収入から計算し直す必要があります。転職の年の住民税の扱いは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>でご説明しています。
          </p>
        </section>

        <section id="criteria" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「所得」で判定される主な基準</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            税制上の基準の多くは、収入ではなく所得（合計所得金額など）で定められています。国税庁の資料で確認できたものを、当サイトで次の表にまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>基準</th>
                  <th className={th}>所得での基準（令和8年分）</th>
                  <th className={th}>給与収入だけの場合の目安</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>控除対象配偶者の要件</td><td className={td}>配偶者の合計所得金額62万円以下（令和7年分は58万円以下、令和2〜6年分は48万円以下）</td><td className={td}>配偶者の給与収入136万円以下（令和7年分は123万円以下、令和6年分以前は103万円以下）</td><td className={td}>国税庁 No.1191</td></tr>
                <tr><td className={td}>配偶者特別控除の対象</td><td className={td}>配偶者の合計所得金額62万円超133万円以下</td><td className={td}>国税庁 No.2672 の表では、配偶者特別控除の最初の区分（62万円超95万円以下）は給与収入136万円超169万円以下</td><td className={td}>国税庁 No.1191・No.2672</td></tr>
                <tr><td className={td}>扶養親族の要件</td><td className={td}>扶養親族の合計所得金額62万円以下（令和7年分は58万円以下）</td><td className={td}>令和7年分は給与収入123万円以下（令和8年分の給与収入の目安は No.1180 に記載なし）</td><td className={td}>国税庁 No.1180</td></tr>
                <tr><td className={td}>配偶者控除を受ける本人の所得</td><td className={td}>本人の合計所得金額900万円以下で38万円、1,000万円超は適用なし</td><td className={td}>本人の給与収入1,095万円以下で38万円</td><td className={td}>国税庁 No.1191・No.2672</td></tr>
                <tr><td className={td}>所得税の基礎控除</td><td className={td}>本人の合計所得金額489万円以下：104万円、489万円超655万円以下：67万円、655万円超2,350万円以下：62万円</td><td className={td}>本記事の早見表では、給与収入600万円まで104万円、700万円・800万円で67万円、1,000万円で62万円</td><td className={td}>国税庁 No.1199、当サイト算出</td></tr>
                <tr><td className={td}>会社員の確定申告の要否</td><td className={td}>給与所得・退職所得以外の各種の所得金額の合計額が20万円超（給与を1か所から受け、全部が源泉徴収の対象の場合）</td><td className={td}>副業の売上ではなく、必要経費を差し引いた所得で判定</td><td className={td}>国税庁 No.1900</td></tr>
                <tr><td className={td}>住民税の所得割</td><td className={td}>前年の1月1日から12月31日までの所得で算定。所得から所得控除を差し引いた課税所得金額に10％</td><td className={td}>前年の給与所得をもとに計算</td><td className={td}>総務省 個人住民税</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">令和8年分の金額は令和8年12月1日に施行されます（国税庁 No.1191・No.1180・No.1199）。施行日前の適用関係は、国税庁「令和8年度税制改正（所得税の基礎控除の引上げ等関係）Q&A」でご確認ください。住民税の控除額や非課税の基準は所得税と異なり、自治体ごとに定める部分もあります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            配偶者控除の「62万円以下」は配偶者の所得の基準で、給与収入だけの場合に136万円以下となるのは、令和8年分の給与所得控除の最低額74万円を差し引くためです（62万円＋74万円＝136万円）。配偶者にパート収入以外の所得がある場合や、給与ではなく業務委託で収入を得ている場合は、収入で見た目安が変わります。健康保険の被扶養者の基準など、税以外の制度は別の基準で判定されるため、それぞれの制度の案内をご確認ください。
          </p>
        </section>

        <section id="side" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">副業・フリーランスの場合の収入と所得</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            副業やフリーランスの所得は、給与所得控除のような一律の控除ではなく、総収入金額から実際に支出した必要経費を差し引いて計算します（国税庁 No.1350・No.1500）。必要経費とは、収入を得るために直接必要な売上原価や販売費、管理費その他の費用で、家事上の経費は原則として必要経費になりません（No.1350）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算の例として、会社員が副業で年間50万円の報酬を受け取り、必要経費が20万円だった場合、副業の所得は30万円です（50万円－20万円）。給与を1か所から受けていて全部が源泉徴収の対象の場合、給与所得以外の所得の合計額が20万円を超えるため、確定申告が必要になります（国税庁 No.1900）。同じ報酬50万円でも、必要経費が35万円なら所得は15万円で、この基準には該当しません。この数値は説明のために当サイトが設定した例です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>業務に係る雑所得の前々年分の収入金額が300万円を超える方は、請求書・領収書など現金預金取引等関係書類の保存が必要です（国税庁 No.1500）</li>
            <li>業務に係る雑所得の前々年分の収入金額が1,000万円を超える方が確定申告書を提出する場合は、収支内訳書などの添付が必要です（同上）</li>
            <li>この2つの基準は「所得」ではなく「収入金額」で定められています。基準ごとに収入と所得のどちらで判定するかを確認する必要があります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            副業の確定申告の手続きは<Link href="/knowledge/side-job-tax/" className="text-blue-600 hover:underline">副業の確定申告</Link>、正社員とフリーランスの税・社会保険の違いは<Link href="/knowledge/freelance-vs-fulltime/" className="text-blue-600 hover:underline">フリーランスと正社員の比較</Link>、消費税の扱いは<Link href="/knowledge/invoice/" className="text-blue-600 hover:underline">インボイス制度とフリーランスエンジニア</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>所得から税額・手取りまでの計算例：<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取りはいくら？</Link>・<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取りはいくら？</Link></li>
            <li>転職の年の住民税の徴収方法：<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link></li>
            <li>副業の所得と確定申告：<Link href="/knowledge/side-job-tax/" className="text-blue-600 hover:underline">副業の確定申告</Link></li>
            <li>フリーランスになった場合の税・保険：<Link href="/knowledge/freelance-vs-fulltime/" className="text-blue-600 hover:underline">フリーランスと正社員の比較</Link></li>
            <li>年収帯ごとのスキル・役職：<Link href="/salary/500man/" className="text-blue-600 hover:underline">年収500万円</Link>・<Link href="/salary/1000man/" className="text-blue-600 hover:underline">年収1,000万円</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月6日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁 タックスアンサー No.1000 所得税のしくみ：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1000.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1000.htm</a></li>
            <li>国税庁 タックスアンサー No.1300 所得の区分のあらまし：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1300.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1300.htm</a></li>
            <li>国税庁 タックスアンサー No.1400 給与所得：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1400.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1400.htm</a></li>
            <li>国税庁 タックスアンサー No.1410 給与所得控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁 タックスアンサー No.1199 基礎控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁 タックスアンサー No.1191 配偶者控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁 タックスアンサー No.1180 扶養控除：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm</a></li>
            <li>国税庁 タックスアンサー No.2672 年末調整で配偶者控除または配偶者特別控除の適用を受けるとき：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2672.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2672.htm</a></li>
            <li>国税庁 タックスアンサー No.1350 事業所得：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1350.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1350.htm</a></li>
            <li>国税庁 タックスアンサー No.1500 雑所得：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1500.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1500.htm</a></li>
            <li>国税庁 タックスアンサー No.1900 給与所得者で確定申告が必要な人：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm</a></li>
            <li>国税庁 タックスアンサー No.2220 総合課税制度：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2220.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2220.htm</a></li>
            <li>国税庁 タックスアンサー No.2260 所得税の税率：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁 タックスアンサー No.7411 「給与所得の源泉徴収票」の提出範囲と提出枚数等：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/hotei/7411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/hotei/7411.htm</a></li>
            <li>e-Gov法令検索「所得税法」（第2条第1項第30号、第21条、第22条、第28条、第30条、別表第五）：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>総務省「個人住民税」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収500万円の手取りはいくら？", href: "/knowledge/take-home-500man/" },
              { name: "年収700万円の手取りはいくら？", href: "/knowledge/take-home-700man/" },
              { name: "副業の確定申告", href: "/knowledge/side-job-tax/" },
              { name: "住民税と転職", href: "/knowledge/residence-tax/" },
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
