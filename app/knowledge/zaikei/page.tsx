import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "財形貯蓄制度とは｜一般・年金・住宅の違い、非課税550万円の要件と転職したときの扱い【2026年】";
const DESCRIPTION =
  "財形貯蓄制度（一般財形・財形年金・財形住宅）の仕組みと、利子非課税の枠（年金・住宅の合算550万円）、55歳未満などの要件、転職先に制度がある場合とない場合の扱いを法令と厚生労働省の資料で整理しました。導入率と残高の推移も掲載しています。";
const URL = "/knowledge/zaikei/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "types", label: "財形貯蓄の3種類と要件の比較" },
  { id: "tax", label: "非課税の枠と、非課税による差額（当サイト計算）" },
  { id: "job-change", label: "転職したときの扱い（転職先に制度がある場合・ない場合）" },
  { id: "withdraw", label: "退職時・目的外の払出しと課税" },
  { id: "adoption", label: "財形貯蓄制度がある企業の割合（情報通信業を含む）" },
  { id: "trend", label: "契約件数・残高の推移（当サイト算出）" },
  { id: "loan", label: "財形持家融資" },
  { id: "review", label: "制度見直しの議論（2026年）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "財形貯蓄制度とは何ですか？",
    a: "勤労者財産形成促進法にもとづき、勤労者が金融機関等と契約し、事業主が賃金から天引きして積み立てる貯蓄制度です。使途自由の一般財形貯蓄、60歳以降に年金として受け取る財形年金貯蓄、住宅の取得・増改築に充てる財形住宅貯蓄の3種類があり、財形年金貯蓄と財形住宅貯蓄は合算して元利合計550万円まで利子等が非課税になります。利用するには、勤務先に制度が導入されている必要があります。",
  },
  {
    q: "転職したら財形貯蓄はどうなりますか？",
    a: "転職先で財形貯蓄制度が導入されていれば、「勤務先異動申告書」の提出などの手続をすることで継続できると厚生労働省は説明しています。転職先で同じ金融機関を取り扱っていない場合も、退職等の日から2年以内に別の金融機関に預け替えて継続できます（勤労者財産形成促進法第6条第6項、同法施行令第14条の25）。財形年金貯蓄・財形住宅貯蓄の非課税を続けるための申告書も、前の勤務先でなくなった日から2年を経過する日までが期限です（租税特別措置法施行令第2条の19・第2条の20）。",
  },
  {
    q: "転職先に財形貯蓄制度がない場合はどうなりますか？",
    a: "勤労者でなくなった場合や天引きをしてくれる事業主がいない場合は、新たな積立ができなくなります。厚生労働省は、財形年金貯蓄・財形住宅貯蓄は退職後一定期間が経過すると課税扱いとなり、解約等は契約の定めによると説明しています。目的外で払い出すと、その日前5年内に支払われた利子等に遡って課税されます（租税特別措置法第4条の2第9項・第4条の3第10項）。一般財形貯蓄はもともと非課税ではありません。具体的な期限と手続は、契約している金融機関に確認してください。",
  },
  {
    q: "一般財形貯蓄はいつでも引き出せますか？",
    a: "厚生労働省は、一般財形貯蓄には払出しの制限はなく、理由によらず払い出せると説明しています。一方で、勤労者退職金共済機構の案内では「貯蓄開始から1年経てば」自由に払い出せるとしています。積立は3年以上の期間にわたって定期に行う契約であることが要件のため、実際にいつ払い出せるかは契約の定めを確認してください。",
  },
  {
    q: "財形貯蓄の非課税枠はいくらですか？",
    a: "財形年金貯蓄と財形住宅貯蓄を合わせて元利合計550万円から生じる利子等が非課税です。財形年金貯蓄のうち生命保険・損害保険などの保険型の商品は、払込ベースで385万円が上限です。一般財形貯蓄には非課税措置がありません（1988年に廃止）。非課税限度額は1994年に500万円から550万円に引き上げられて以降、変わっていません。",
  },
  {
    q: "財形貯蓄制度がある会社はどのくらいありますか？",
    a: "厚生労働省「令和6年就労条件総合調査」では、常用労働者30人以上の企業のうち財形貯蓄制度がある企業は28.9％でした。企業規模1,000人以上では71.4％、30〜99人では20.8％と、規模による差が大きくなっています。情報通信業は35.5％でした。",
  },
  {
    q: "財形持家融資とは何ですか？",
    a: "財形貯蓄（一般・年金・住宅のいずれでも）を1年以上続け、残高が50万円以上ある勤労者が、残高の10倍（上限4,000万円）の範囲で住宅の取得やリフォームの資金を借りられる制度です。厚生労働省によると、財形持家転貸融資の通常金利は年2.83％（令和8年10月1日から、5年固定制）で、子育て中の方や中小企業に勤める方には当初5年間0.3％引き下げる特例があります。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 厚生労働省「財形貯蓄制度」ページ・勤労者財産形成促進法第6条から当サイト整理（2026年12月11日確認）
const typeRows: { item: string; ippan: string; nenkin: string; jutaku: string }[] = [
  { item: "目的", ippan: "自由（使途の制限なし）", nenkin: "60歳以降に年金として受け取る", jutaku: "持家の取得・増改築（リフォーム）等" },
  { item: "契約時の年齢", ippan: "制限なし", nenkin: "55歳未満", jutaku: "55歳未満" },
  { item: "契約数", ippan: "複数契約できる", nenkin: "1人1契約", jutaku: "1人1契約" },
  { item: "積立期間", ippan: "3年以上、定期に天引き", nenkin: "5年以上、定期に天引き", jutaku: "5年以上、定期に天引き" },
  { item: "利子等の税金", ippan: "課税（非課税措置なし）", nenkin: "住宅と合算で元利合計550万円まで非課税（保険型は払込385万円）", jutaku: "年金と合算で元利合計550万円まで非課税" },
  { item: "払出し", ippan: "法令上の制限なし（契約の定めによる）", nenkin: "60歳以降、5年以上の期間にわたり年金で受取", jutaku: "要件を満たす住宅の取得・増改築等の費用" },
  { item: "目的外の払出し", ippan: "（制限なし）", nenkin: "利子等が課税（5年遡及）", jutaku: "利子等が課税（5年遡及）" },
];

// 当サイト計算：利子に対する税率20.315％（所得税15％＋復興特別所得税（所得税額の2.1％）＋利子割5％）
const taxRows: { rate: string; p550: string; p238: string; p100: string }[] = [
  { rate: "仮に年利0.1％の場合", p550: "利子5,500円 → 税1,117円", p238: "利子2,380円 → 税483円", p100: "利子1,000円 → 税203円" },
  { rate: "仮に年利0.5％の場合", p550: "利子27,500円 → 税5,586円", p238: "利子11,900円 → 税2,417円", p100: "利子5,000円 → 税1,015円" },
  { rate: "仮に年利1.0％の場合", p550: "利子55,000円 → 税11,173円", p238: "利子23,800円 → 税4,834円", p100: "利子10,000円 → 税2,031円" },
];

// 当サイト作成：法令・厚生労働省の説明から整理（2026年12月11日確認）
const jobRows: { case: string; ippan: string; hikazei: string; deadline: string }[] = [
  {
    case: "転職先に財形があり、同じ金融機関を扱っている",
    ippan: "転職先で所定の手続（勤務先異動申告書の提出など）をして継続",
    hikazei: "同左。非課税を続けるには勤務先異動申告書を転職先と金融機関を経由して提出",
    deadline: "前の勤務先でなくなった日から2年を経過する日まで（措置法施行令第2条の19）",
  },
  {
    case: "転職先に財形があるが、同じ金融機関を扱っていない",
    ippan: "別の金融機関と新契約を結び、残高を移して継続（預替え）",
    hikazei: "同左。転職者等の継続適用申告書を提出",
    deadline: "退職等の日から2年以内（財形法施行令第14条の25）。申告書は2年を経過する日または新契約で最初に払い込む日まで（措置法施行令第2条の20）",
  },
  {
    case: "転職先に財形がない",
    ippan: "新たな積立はできない。払出し・解約は契約の定めによる",
    hikazei: "新たな積立はできない。退職後一定期間が経過すると課税扱い。目的外の払出しは5年遡及で課税",
    deadline: "金融機関・契約により異なるため、退職前に確認",
  },
  {
    case: "フリーランスとして独立（勤労者でなくなる）",
    ippan: "新たな積立はできない",
    hikazei: "新たな積立はできない。退職後一定期間が経過すると課税扱い",
    deadline: "同上",
  },
];

// 厚生労働省「令和6年就労条件総合調査」第31-1表・第32表（2026年12月11日取得）
const adoptRows: { group: string; any: string; ippan: string; nenkin: string; jutaku: string }[] = [
  { group: "調査産業計", any: "28.9％", ippan: "28.0％", nenkin: "9.7％", jutaku: "9.5％" },
  { group: "1,000人以上", any: "71.4％", ippan: "68.9％", nenkin: "49.8％", jutaku: "50.9％" },
  { group: "300〜999人", any: "57.6％", ippan: "56.1％", nenkin: "31.0％", jutaku: "28.1％" },
  { group: "100〜299人", any: "40.8％", ippan: "40.0％", nenkin: "14.4％", jutaku: "12.7％" },
  { group: "30〜99人", any: "20.8％", ippan: "20.0％", nenkin: "4.8％", jutaku: "5.2％" },
  { group: "情報通信業", any: "35.5％", ippan: "34.1％", nenkin: "19.2％", jutaku: "19.2％" },
  { group: "金融業，保険業", any: "57.5％", ippan: "56.9％", nenkin: "44.6％", jutaku: "41.6％" },
  { group: "製造業", any: "37.9％", ippan: "36.3％", nenkin: "12.4％", jutaku: "13.2％" },
];

// 厚生労働省「財形制度の実施状況」から当サイト算出（2026年12月11日確認）
const trendRows: {
  kind: string;
  cnt3: string;
  cnt7: string;
  cntChg: string;
  bal7: string;
  balChg: string;
  avg7: string;
}[] = [
  { kind: "一般財形貯蓄", cnt3: "466.9万件", cnt7: "371.0万件", cntChg: "−20.5％", bal7: "9兆2,201億円", balChg: "−17.4％", avg7: "約249万円" },
  { kind: "財形年金貯蓄", cnt3: "147.5万件", cnt7: "116.7万件", cntChg: "−20.9％", bal7: "2兆3,312億円", balChg: "−15.3％", avg7: "約200万円" },
  { kind: "財形住宅貯蓄", cnt3: "55.4万件", cnt7: "37.9万件", cntChg: "−31.6％", bal7: "9,562億円", balChg: "−33.7％", avg7: "約252万円" },
  { kind: "合計", cnt3: "669.8万件", cnt7: "525.5万件", cntChg: "−21.5％", bal7: "12兆5,075億円", balChg: "−18.5％", avg7: "約238万円" },
];

export default function ZaikeiPage() {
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
          { name: "財形貯蓄制度とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          財形貯蓄制度とは｜一般・年金・住宅の違い、非課税550万円の要件と転職したときの扱い
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】財形貯蓄制度とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              財形貯蓄制度は、勤労者財産形成促進法にもとづき、勤労者が金融機関等と契約し、事業主が賃金から天引きして積み立てる貯蓄制度です。使途自由の「一般財形貯蓄」、60歳以降に年金で受け取る「財形年金貯蓄」、住宅の取得・リフォームに充てる「財形住宅貯蓄」の3種類があり、財形年金貯蓄と財形住宅貯蓄は合算で元利合計550万円まで利子等が非課税です。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・財形年金貯蓄・財形住宅貯蓄は、契約時に55歳未満であることが要件で、1人1契約・5年以上の積立が必要です</li>
              <li>・転職先に制度があれば、手続をして継続できます。金融機関が変わる場合も、退職等の日から2年以内であれば預け替えて継続できます</li>
              <li>・転職先に制度がない場合は新たな積立ができず、非課税の財形は退職後一定期間が経過すると課税扱いになります</li>
              <li>・制度がある企業は28.9％（情報通信業35.5％、1,000人以上71.4％）で、転職先によっては継続できません（令和6年就労条件総合調査）</li>
              <li>・契約件数は令和7年度末で526万件、残高は12兆5,075億円で、当サイトの算出では令和3年度末から件数が21.5％減少しています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          財形貯蓄は、内定時の労働条件通知書や入社手続の書類で「福利厚生」として目にすることの多い制度です。本記事では、厚生労働省の財形制度のページ、勤労者財産形成促進法・同法施行令、租税特別措置法・同法施行令（e-Gov法令API v2で現行条文を確認）、厚生労働省「就労条件総合調査」をもとに、制度の要件と、転職したときに財形がどうなるかを整理しています。非課税による差額と、契約件数・残高の推移は当サイトで計算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          転職時に移換の手続が必要な確定拠出年金は<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link>で、内定先の福利厚生の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "厚生労働省「勤労者財産形成促進制度（財形制度）」「財形貯蓄制度」「財形制度の実施状況」",
            "e-Gov 法令API v2：勤労者財産形成促進法 第2条・第6条、同法施行令 第14条の23・第14条の25、租税特別措置法 第3条・第4条の2・第4条の3、同法施行令 第2条の12・第2条の19・第2条の20・第2条の31、地方税法 第71条の6、東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法 第13条",
            "厚生労働省「令和6年就労条件総合調査」第31-1表・第31-2表・第32表（e-Stat）",
            "労働政策審議会勤労者生活分科会 第36回（令和8年7月15日）資料1・資料2、第37回（令和8年10月26日）資料2",
            "独立行政法人勤労者退職金共済機構 勤労者財産形成事業本部",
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

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">財形貯蓄の3種類と要件の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            勤労者財産形成促進法第2条第1号は、「勤労者」を「職業の種類を問わず、事業主に雇用される者」と定めています。厚生労働省は、法令上は雇用形態・就業形態による限定はないと説明しており、正社員以外の方も対象になります。ただし、財形年金貯蓄と財形住宅貯蓄の非課税を受けるには、勤務先に「給与所得者の扶養控除等申告書」を提出している勤労者であることが要件です。また、財形貯蓄を始めるには、勤務先で財形貯蓄制度が導入されている必要があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>一般財形貯蓄</th>
                  <th className={th}>財形年金貯蓄</th>
                  <th className={th}>財形住宅貯蓄</th>
                </tr>
              </thead>
              <tbody>
                {typeRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.ippan}</td>
                    <td className={td}>{r.nenkin}</td>
                    <td className={td}>{r.jutaku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月11日）。厚生労働省「財形貯蓄制度」、勤労者財産形成促進法第6条第1項・第2項・第3項・第4項・第5項、租税特別措置法第4条の2・第4条の3をもとに整理しました。厚生労働省は、毎月1,000円から積み立てられる点も挙げています。最低積立額や払出しの時期は、金融機関の商品や契約によって異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            一般財形貯蓄の払出しについて、厚生労働省は「払出しの制限はありませんので、理由によらず払出しをすることが可能」と説明しています。一方、勤労者退職金共済機構の案内では「貯蓄開始から1年経てば、自由に払い出しすることができます」としています。いずれにしても、一般財形貯蓄の利子には通常の預金と同じく税金がかかります。厚生労働省の審議会資料によると、一般財形貯蓄の非課税措置は1988年に廃止されています。
          </p>
        </section>

        <section id="tax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">非課税の枠と、非課税による差額（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            財形年金貯蓄と財形住宅貯蓄は、両方を合わせて元利合計550万円から生じる利子等が非課税です。財形年金貯蓄のうち、生命保険・損害保険の保険料や生命共済の共済掛金などに係るものは、払込ベースで385万円が上限です。租税特別措置法第4条の2第7項は、申告書に記載する最高限度額が550万円を超える場合、または財形年金貯蓄の最高限度額との合計が550万円を超える場合には、勤務先が申告書を受理できないと定めています。非課税限度額は、1971年の制度創設時の100万円から、1975年に500万円、1994年に550万円に引き上げられ、その後は変わっていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            通常の預貯金の利子には、所得税15％（租税特別措置法第3条）、復興特別所得税（所得税額の2.1％、復興財源確保法第13条）、住民税の利子割5％（地方税法第71条の6）がかかり、合計で20.315％です。当サイトでは、非課税になる財形年金貯蓄・財形住宅貯蓄と、課税される一般財形貯蓄とで、1年間に生じる差額を計算しました。財形の利率は金融機関・商品・時期によって異なり、公式の資料に共通の利率は示されていないため、下の表は「仮に」の利率で計算した目安です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>利率</th>
                  <th className={th}>元本550万円（非課税枠の上限）</th>
                  <th className={th}>元本238万円（1契約あたり平均残高）</th>
                  <th className={th}>元本100万円</th>
                </tr>
              </thead>
              <tbody>
                {taxRows.map((r) => (
                  <tr key={r.rate}>
                    <td className={td}>{r.rate}</td>
                    <td className={td}>{r.p550}</td>
                    <td className={td}>{r.p238}</td>
                    <td className={td}>{r.p100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月11日）。1年間の利子＝元本×年利、税額＝利子×20.315％（1円未満切り捨て）。非課税の財形であれば、この税額分だけ受取額が多くなります。元本238万円は、厚生労働省「財形制度の実施状況」の令和7年度末の残高合計を契約件数合計で割った値です（次の章を参照）。実際の源泉徴収では所得税・復興特別所得税と利子割を別々に計算するため、端数が異なる場合があります。複利の効果や積立途中の残高の変化は含みません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            計算のとおり、非課税による差額は「元本×利率×20.315％」で、利率が低い時期は金額も小さくなります。財形年金貯蓄・財形住宅貯蓄を選ぶかどうかは、非課税の差額だけでなく、55歳未満の年齢要件、5年以上の積立、目的外で払い出した場合の遡及課税、転職したときに継続できるかを合わせて判断する必要があります。
          </p>
        </section>

        <section id="job-change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職したときの扱い（転職先に制度がある場合・ない場合）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            財形貯蓄は事業主による賃金からの天引きで積み立てる制度のため、転職すると、転職先に制度があるかどうかで扱いが分かれます。厚生労働省は、転職・出向によって勤務先が変わった場合、新たな勤務先で財形貯蓄制度が導入されていれば、「勤務先異動申告書」の提出などの所定の手続を行うことで引き続き継続できると説明しています。また、新たな勤務先で同一金融機関の取扱いがない場合も、退職等の日から2年以内に別の金融機関に預け替えて積立を継続できるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この「預け替え」は、勤労者財産形成促進法第6条第6項（財形年金貯蓄・財形住宅貯蓄は第7項で準用）に定められています。退職の後に新しい事業主に雇用され、新しい事業主が従前の金融機関への払込みの契約を結べない場合に、政令で定める期間内に新しい金融機関と契約を結んで残高を移せば、従前の契約に関しても約定した契約とみなされます。期間は、同法施行令第14条の25で、退職や転職先での雇入れなどの場合は2年と定められています。従前の積立期間が3年未満の一般財形貯蓄は、新しい契約で残りの期間以上積み立てる必要があります（法第6条第6項第2号）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>転職先の状況</th>
                  <th className={th}>一般財形貯蓄</th>
                  <th className={th}>財形年金貯蓄・財形住宅貯蓄</th>
                  <th className={th}>期限</th>
                </tr>
              </thead>
              <tbody>
                {jobRows.map((r) => (
                  <tr key={r.case}>
                    <td className={td}>{r.case}</td>
                    <td className={td}>{r.ippan}</td>
                    <td className={td}>{r.hikazei}</td>
                    <td className={td}>{r.deadline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月11日）。厚生労働省「財形貯蓄制度」の「４．退職するとき」「５．転職するとき」、勤労者財産形成促進法第6条第6項・第7項、同法施行令第14条の23・第14条の25、租税特別措置法第4条の2第2項、同法施行令第2条の12・第2条の19・第2条の20・第2条の31をもとに整理しました。「退職後一定期間が経過すると課税扱い」の具体的な期間と、解約の手続は契約の定めによるため、契約している金融機関にご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">非課税を続けるための申告書の期限</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            財形年金貯蓄・財形住宅貯蓄の非課税は、税務署長に提出した申告書にもとづいて受けています。租税特別措置法施行令第2条の19は、勤務先の異動があった場合に、前の勤務先がその人の勤務先に該当しなくなった日から起算して2年を経過する日までに「勤務先異動申告書」を新しい勤務先と金融機関を経由して提出すれば、同じ金融機関で引き続き非課税の預入ができると定めています（財形住宅貯蓄の条文で、財形年金貯蓄には同施行令第2条の31で準用されます）。金融機関が変わる場合は、同施行令第2条の20の「転職者等の財産形成非課税住宅貯蓄継続適用申告書」を、2年を経過する日（それより前に新しい契約で払い込む場合はその日）までに提出します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">入社前に確認しておく点</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>転職先に財形貯蓄制度があるか、どの種類（一般・年金・住宅）があるか</li>
            <li>転職先が取り扱っている金融機関に、いまの契約先が含まれているか</li>
            <li>転職先の手続の時期と、前の勤務先でなくなった日から2年の期限との関係</li>
            <li>制度がない場合の、現在の契約先での解約・据置きの扱いと、課税の時期</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            内定から入社までの手続の流れは<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link>で、労働条件通知書の確認項目は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で確認すること</Link>でご説明しています。厚生労働省の第37回勤労者生活分科会の資料によると、労働政策研究・研修機構の「労働者調査」では、財形制度への要望として「会社に制度がない/退職した場合も財形を続けたい」を挙げた回答が39.9％で、同資料に示された選択肢の中で最も高い割合でした。
          </p>
        </section>

        <section id="withdraw" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職時・目的外の払出しと課税</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、退職や役員への就任などで勤労者でなくなった場合は新たな積立ができなくなり、財形年金貯蓄・財形住宅貯蓄は退職後一定期間が経過すると課税扱いになると説明しています。租税特別措置法第4条の2第2項も、退職・転任その他の理由で申告書に記載した賃金の支払者の勤労者に該当しなくなった場合などには、政令で定める日以後に支払を受ける利子等について非課税を適用しないと定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            その範囲は租税特別措置法施行令第2条の12（財形年金貯蓄は第2条の31で準用）が定めています。退職・転任などで申告書に記載した勤務先がその人の勤務先でなくなった場合（勤務先異動申告書などを提出して非課税が続く場合を除きます）、利子の計算期間が1年以下の預貯金等は、その日が属する計算期間の後の計算期間に対応する利子から、計算期間が1年を超えるものや保険型の差益は、その日から1年を経過する日後に支払われるものから、非課税が適用されなくなります。商品ごとに計算期間が異なるため、具体的な時期は契約している金融機関でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            財形住宅貯蓄を住宅以外の目的で、財形年金貯蓄を年金以外の方法で払い出すと、要件に該当しなくなった日前5年内に支払われた利子等について非課税がなかったものとされ、その日に支払があったものとみなして課税されます（租税特別措置法第4条の2第9項・第4条の3第10項）。地方税法第71条の6第2項は、この場合の利子割の税率を5％と定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、厚生労働省は、次の理由による払出しは、税務署の確認を受けることで非課税のまま払い出せると説明しています（平成29年4月から）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>本人または生計を一にする親族が所有する家屋が災害等による被害を受けた場合</li>
            <li>本人または生計を一にする親族に支払った医療費の年間合計額が200万円を超えた場合</li>
            <li>本人が所得税法上の一定の寡婦又は寡夫に該当することとなった場合（厚生労働省の表記のまま掲載しています）</li>
            <li>本人が所得税法上の特別障害者に該当することとなった場合</li>
            <li>本人が雇用保険の特定受給資格者または特定理由離職者に該当することとなった場合</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            最後の項目は、倒産・解雇・退職勧奨などで離職した方（特定受給資格者）や、正当な理由のある自己都合退職をした方（特定理由離職者）が対象です。離職理由の区分は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このほか、財形年金貯蓄・財形住宅貯蓄は、最後の天引きによる預入日から次の預入がないまま2年が経過すると、非課税措置を受けられなくなります。育児休業等や1年以上の海外転勤には、所定の申告書を出すことで非課税のまま積立を中断できる特例があります。転職の前後で空白期間が長くなる場合は、この2年にも注意が必要です。
          </p>
        </section>

        <section id="adoption" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">財形貯蓄制度がある企業の割合（情報通信業を含む）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職先で財形を続けられるかは、転職先に制度があるかどうかで決まります。厚生労働省「令和6年就労条件総合調査」（常用労働者30人以上の民間企業が対象）によると、財形貯蓄制度がある企業の割合は28.9％でした。当サイトでは、同調査の表から、企業規模別とIT企業が含まれる情報通信業などの値を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>産業・企業規模</th>
                  <th className={th}>財形貯蓄制度がある企業</th>
                  <th className={th}>うち一般財形</th>
                  <th className={th}>うち財形年金</th>
                  <th className={th}>うち財形住宅</th>
                </tr>
              </thead>
              <tbody>
                {adoptRows.map((r) => (
                  <tr key={r.group}>
                    <td className={td}>{r.group}</td>
                    <td className={td}>{r.any}</td>
                    <td className={td}>{r.ippan}</td>
                    <td className={td}>{r.nenkin}</td>
                    <td className={td}>{r.jutaku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            厚生労働省「令和6年就労条件総合調査」第31-1表（産業・企業規模、貯蓄制度の有無、貯蓄制度の種類別企業割合。全企業＝100、複数回答）から当サイトで抜粋（2026年12月11日取得）。企業規模は常用労働者数です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ調査の第32表によると、制度がある企業の常用労働者のうち一般財形貯蓄を契約している労働者の割合は14.9％（情報通信業は18.0％）、財形年金貯蓄は4.1％、財形住宅貯蓄は3.6％でした。厚生労働省の審議会資料に掲載された同調査の推移では、財形貯蓄制度の導入割合は平成16年の54.5％から令和6年の28.9％まで下がっています（資料のグラフは「事業所導入割合」と表記しており、上の表の「企業割合」とは表記が異なります。年ごとの調査設計の違いは当サイトでは確認していません）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトでこの表を読むと、1,000人以上の企業から30〜99人の企業へ移る場合は、転職先に制度がない可能性が高くなります。とくに財形年金貯蓄・財形住宅貯蓄は、制度がある企業でも一般財形しか扱っていない場合があるため、種類まで確認する必要があります。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">契約件数・残高の推移（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は毎年、財形貯蓄の契約件数と残高を公表しています。令和7年度末の契約件数は526万件、貯蓄残高は12兆5,075億円で、前年度比で件数93.4％、残高92.3％でした。当サイトでは、公表された過去5年分の表から、4年間の増減率と1契約あたりの平均残高を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>種類</th>
                  <th className={th}>契約件数（令和3年度末）</th>
                  <th className={th}>契約件数（令和7年度末）</th>
                  <th className={th}>件数の増減（4年間）</th>
                  <th className={th}>残高（令和7年度末）</th>
                  <th className={th}>残高の増減（4年間）</th>
                  <th className={th}>1契約あたり平均残高（令和7年度末）</th>
                </tr>
              </thead>
              <tbody>
                {trendRows.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.cnt3}</td>
                    <td className={td}>{r.cnt7}</td>
                    <td className={td}>{r.cntChg}</td>
                    <td className={td}>{r.bal7}</td>
                    <td className={td}>{r.balChg}</td>
                    <td className={td}>{r.avg7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト算出（2026年12月11日）。厚生労働省「財形制度の実施状況」の「財形貯蓄制度の実施状況（過去5年間）」（単位：千件、百万円、各年度末）をもとに、増減率＝令和7年度末÷令和3年度末−1、1契約あたり平均残高＝残高÷契約件数で計算しました。1人が複数の契約を持つ場合があるため、1人あたりの残高ではありません。各貯蓄の合計と「合計」欄は四捨五入の関係で一致しない場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            令和7年度末の構成比は、件数で一般財形70.6％・財形年金22.2％・財形住宅7.2％、残高で一般財形73.7％・財形年金18.6％・財形住宅7.6％です。4年間で最も減少したのは財形住宅貯蓄（件数−31.6％、残高−33.7％）でした。件数の減少に比べて1契約あたりの平均残高は横ばいから微増で、合計では令和3年度末の約229万円から令和7年度末の約238万円になっています。
          </p>
        </section>

        <section id="loan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">財形持家融資</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            財形持家融資制度は、財形貯蓄（一般・年金・住宅のいずれでも）を1年以上利用し、50万円以上の残高を持つ勤労者に、残高の10倍（上限4,000万円）の範囲で住宅の取得やリフォームの資金を貸し付ける制度です。事業主等を通じて借りる転貸融資と、住宅金融支援機構等から直接借りる直接融資があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省によると、財形持家転貸融資の通常金利は年2.83％（令和8年10月1日から、5年固定制）で、金利は毎年1月・4月・7月・10月に見直されます。18歳以下の子等を扶養している方と、常用労働者300人以下の企業に勤める方が新たに申し込む場合は、当初5年間、通常金利から0.3％引き下げる特例があります（勤労者退職金共済機構の表示では年2.53％）。令和7年度の貸付決定は179件・22億6,000万円で、前年度比で件数65.6％、金額52.0％でした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            転職で財形貯蓄の継続が途切れると、「1年以上の利用」の要件を満たさなくなる場合があります。住宅の購入を予定している方は、転職の時期と融資の申込時期の関係を、勤務先と勤労者退職金共済機構にご確認ください。
          </p>
        </section>

        <section id="review" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">制度見直しの議論（2026年）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の労働政策審議会勤労者生活分科会は、2026年7月15日の第36回から財形制度の見直しを議論しています。第36回の資料1は、検討の視点として、財形年金貯蓄・財形住宅貯蓄の加入開始可能年齢（55歳未満）の上限のあり方、金融機関の変更など財形貯蓄の継続のためのポータビリティ向上、非課税限度額（550万円）のあり方、財形住宅貯蓄の払出し要件、財形持家融資のあり方などを挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            2026年12月15日には第38回が「勤労者財産形成促進制度の見直しについて」を議題として開催される予定です。当サイトが確認した2026年12月11日時点では、非課税限度額や年齢要件を変える法令の改正は確認できていません。改正が決まった場合は、本記事の内容を更新します。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>確定拠出年金の移換手続：<Link href="/knowledge/ideco/" className="text-blue-600 hover:underline">iDeCo・企業型DCと転職</Link></li>
            <li>退職金にかかる税金：<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">転職すると退職金はどうなる？</Link></li>
            <li>内定先の待遇・福利厚生の比べ方：<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link></li>
            <li>入社前の手続：<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link></li>
            <li>離職理由の区分と基本手当：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月11日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「勤労者財産形成促進制度（財形制度）」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000105724.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000105724.html</a></li>
            <li>厚生労働省「財形貯蓄制度」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000106564.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000106564.html</a></li>
            <li>厚生労働省「財形制度の実施状況」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000108306.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000108306.html</a></li>
            <li>e-Gov 法令API v2 勤労者財産形成促進法：<a href="https://laws.e-gov.go.jp/api/2/law_data/346AC0000000092?asof=2026-12-11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/346AC0000000092?asof=2026-12-11</a></li>
            <li>e-Gov 法令API v2 勤労者財産形成促進法施行令：<a href="https://laws.e-gov.go.jp/api/2/law_data/346CO0000000332?asof=2026-12-11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/346CO0000000332?asof=2026-12-11</a></li>
            <li>e-Gov 法令API v2 租税特別措置法：<a href="https://laws.e-gov.go.jp/api/2/law_data/332AC0000000026?asof=2026-12-11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/332AC0000000026?asof=2026-12-11</a></li>
            <li>e-Gov 法令API v2 租税特別措置法施行令：<a href="https://laws.e-gov.go.jp/api/2/law_data/332CO0000000043?asof=2026-12-11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/332CO0000000043?asof=2026-12-11</a></li>
            <li>e-Gov 法令API v2 地方税法：<a href="https://laws.e-gov.go.jp/api/2/law_data/325AC0000000226?asof=2026-12-11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/325AC0000000226?asof=2026-12-11</a></li>
            <li>e-Gov 法令API v2 東日本大震災からの復興のための施策を実施するために必要な財源の確保に関する特別措置法：<a href="https://laws.e-gov.go.jp/api/2/law_data/423AC0000000117?asof=2026-12-11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/423AC0000000117?asof=2026-12-11</a></li>
            <li>厚生労働省「令和6年就労条件総合調査」第31-1表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040242238" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040242238</a></li>
            <li>厚生労働省「令和6年就労条件総合調査」第31-2表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040242239" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040242239</a></li>
            <li>厚生労働省「令和6年就労条件総合調査」第32表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040242240" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040242240</a></li>
            <li>労働政策審議会勤労者生活分科会（第36回）資料1「財形制度に関する今後の検討における主な視点」（PDF）：<a href="https://www.mhlw.go.jp/content/11909000/001723724.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11909000/001723724.pdf</a></li>
            <li>労働政策審議会勤労者生活分科会（第36回）資料2「財形制度の現状等について」（PDF）：<a href="https://www.mhlw.go.jp/content/11909000/001723725.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11909000/001723725.pdf</a></li>
            <li>労働政策審議会勤労者生活分科会（第37回）資料2「財形制度に関する今後の検討における主な視点（２）」（PDF）：<a href="https://www.mhlw.go.jp/content/11909000/001761644.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11909000/001761644.pdf</a></li>
            <li>厚生労働省「労働政策審議会（勤労者生活分科会）」：<a href="https://www.mhlw.go.jp/stf/shingi/shingi-rousei_126976.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/shingi/shingi-rousei_126976.html</a></li>
            <li>独立行政法人勤労者退職金共済機構 勤労者財産形成事業本部：<a href="https://www.zaikei.taisyokukin.go.jp/zaikei.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.zaikei.taisyokukin.go.jp/zaikei.php</a></li>
            <li>独立行政法人勤労者退職金共済機構「財形をもっと知る！」：<a href="https://www.zaikei.taisyokukin.go.jp/merit/index.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.zaikei.taisyokukin.go.jp/merit/index.php</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "iDeCo・企業型DCと転職【資産の移換手続き】", href: "/knowledge/ideco/" },
              { name: "転職すると退職金はどうなる？退職所得控除・企業型DC移換", href: "/knowledge/retirement-allowance/" },
              { name: "複数内定オファーの比較方法【比較表・辞退例文付き】", href: "/knowledge/offer-compare/" },
              { name: "入社前の準備チェックリスト【提出書類・手続き・心構え】", href: "/knowledge/pre-onboarding/" },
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
