import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ITS健保（関東ITソフトウェア健康保険組合）とは｜保険料率・加入条件・付加給付を公式情報で確認【2026年】";
const DESCRIPTION =
  "ITS健保（関東ITソフトウェア健康保険組合）の令和8年度の保険料率（健康9.50%・介護1.80%）を協会けんぽ東京支部と比較し、標準報酬月額30万円・50万円の本人負担を計算しました。加入基準、付加給付、任意継続、転職時の確認方法も公式情報で整理しています。";
const URL = "/knowledge/its-kenpo/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "overview", label: "ITS健保の概要（設立・事業所数・被保険者数）" },
  { id: "rate", label: "令和8年度の保険料率と内訳" },
  { id: "compare", label: "協会けんぽ東京支部との保険料率の比較表（当サイト作成）" },
  { id: "calc", label: "標準報酬月額30万円・50万円の本人負担（当サイト計算）" },
  { id: "join", label: "加入条件（個人の加入と、会社の加入基準）" },
  { id: "benefit", label: "付加給付の内容" },
  { id: "health", label: "健診・保養施設などの保健事業" },
  { id: "nini", label: "退職後の任意継続（要件と保険料の上限）" },
  { id: "change", label: "転職時の手続き（資格喪失・資格確認書・マイナ保険証）" },
  { id: "check", label: "転職先がITS健保に加入しているかの確かめ方" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ITS健保に個人で加入することはできますか？",
    a: "できません。ITS健保の被保険者となるのは、ITS健保に加入している事業所に使用される人です。ITS健保は、被保険者の資格は事業所に採用された日に取得し、退職または死亡した日の翌日に失うと説明しています。例外として、退職後に要件を満たした人は任意継続被保険者として最長2年間加入を続けることができます。",
  },
  {
    q: "ITS健保の保険料は協会けんぽより安いですか？",
    a: "令和8年4月分からの料率で比べると、健康保険料等（子ども・子育て支援金を含む）はITS健保が9.50%、協会けんぽ東京支部が10.08%（健康保険料率9.85%＋子ども・子育て支援金率0.23%）です。介護保険料率はITS健保が1.80%、協会けんぽが1.62%で、ITS健保の方が高くなっています。40歳以上65歳未満の人の合計でも、ITS健保11.30%、協会けんぽ東京支部11.70%で、ITS健保の方が低い水準です。料率は毎年度見直されるため、最新の値は各保険者の公式サイトでご確認ください。",
  },
  {
    q: "ITS健保の付加給付は退職後も受けられますか？",
    a: "任意継続被保険者になった場合、ITS健保は被保険者・被扶養者とも資格喪失前と同じ保険給付を受けられると説明しています。一方、任意継続に加入せず、傷病手当金や出産手当金などを資格喪失後の継続給付として受ける場合は、法定給付のみで、ITS健保が独自に行っている付加給付は受けられないとされています。",
  },
  {
    q: "ITS健保の任意継続の保険料に上限はありますか？",
    a: "ITS健保の「任意継続被保険者保険料額一覧表（令和8年4月1日適用）」は、退職した時の標準報酬月額が1等級（58,000円）から50等級（1,390,000円）までの保険料を掲載しており、退職した時の標準報酬月額をもとに算出すると説明しています（健康保険法47条2項）。協会けんぽの令和8年度の上限（標準報酬月額320,000円）のような上限の記載は、当サイトが確認した資料にはありませんでした。",
  },
  {
    q: "転職先がITS健保かどうかは、求人票で分かりますか？",
    a: "求人票で分かるとは限りません。職業安定法施行規則4条の2第3項6号は、求人の際に明示する事項として健康保険の「適用に関する事項」を定めていますが、加入している保険者の名称の明示までは定めていません。保険者名を知りたい場合は、内定時などに会社の人事担当部署へ確認するのが確実です。入社後は、マイナポータルの健康保険の資格情報や資格確認書で保険者名を確認できます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// ITS健保「事業概況」（令和8年10月末現在、2026年12月8日確認）
const gaikyouRows: { item: string; value: string }[] = [
  { item: "事業所数", value: "7,400社" },
  { item: "被保険者数", value: "731,357人（男458,153人・女273,204人）" },
  { item: "被保険者平均年齢", value: "38.60歳" },
  { item: "平均標準報酬月額", value: "448,747円（男501,615円・女360,090円）" },
  { item: "被扶養者数", value: "314,845人" },
  { item: "扶養率", value: "0.43" },
];

// ITS健保「健康保険料等内訳表（令和8年4月1日適用）」（2026年12月8日確認）
const itsRateRows: { item: string; rate: string; use: string }[] = [
  { item: "基本保険料", rate: "53.958/1000", use: "組合加入者に対する医療給付費、保健事業費など" },
  { item: "特定保険料", rate: "37.442/1000", use: "高齢者医療制度などへの支援金、納付金、拠出金など" },
  { item: "子ども・子育て支援金", rate: "2.3/1000", use: "こども未来戦略加速化プランの取り組み" },
  { item: "調整保険料", rate: "1.3/1000", use: "財政が窮迫している健保組合の助成事業等" },
  { item: "健康保険料等（合計）", rate: "95/1000（9.50%）", use: "事業主と被保険者で折半" },
  { item: "介護保険料（40〜64歳の被保険者）", rate: "18/1000（1.80%）", use: "事業主と被保険者で折半" },
];

// 当サイト作成：保険料率の比較（令和8年4月分保険料から、2026年12月8日確認）
const compareRows: { item: string; its: string; tokyo: string }[] = [
  { item: "健康保険料率（子ども・子育て支援金を除く）", its: "9.27%（一般保険料率のうち基本・特定 9.14%＋調整 0.13%）", tokyo: "9.85%（基本 6.61%＋特定 3.24%）" },
  { item: "子ども・子育て支援金率", its: "0.23%", tokyo: "0.23%" },
  { item: "健康保険料等の合計（A）", its: "9.50%", tokyo: "10.08%" },
  { item: "介護保険料率（B、40〜64歳）", its: "1.80%", tokyo: "1.62%" },
  { item: "40〜64歳の合計（A＋B）", its: "11.30%", tokyo: "11.70%" },
  { item: "被保険者負担（A÷2）", its: "4.75%", tokyo: "5.04%" },
  { item: "被保険者負担（（A＋B）÷2）", its: "5.65%", tokyo: "5.85%" },
];

// 当サイト計算：被保険者負担の月額（賞与を除く）。計算式：標準報酬月額 × 保険料率 ÷ 2
const calcRows: { std: string; range: string; age: string; its: string; tokyo: string; diff: string; year: string }[] = [
  { std: "300,000円（22等級）", range: "290,000円以上310,000円未満", age: "40歳未満・65歳以上（介護なし）", its: "14,250円", tokyo: "15,120円", diff: "870円", year: "10,440円" },
  { std: "300,000円（22等級）", range: "290,000円以上310,000円未満", age: "40〜64歳（介護あり）", its: "16,950円", tokyo: "17,550円", diff: "600円", year: "7,200円" },
  { std: "500,000円（30等級）", range: "485,000円以上515,000円未満", age: "40歳未満・65歳以上（介護なし）", its: "23,750円", tokyo: "25,200円", diff: "1,450円", year: "17,400円" },
  { std: "500,000円（30等級）", range: "485,000円以上515,000円未満", age: "40〜64歳（介護あり）", its: "28,250円", tokyo: "29,250円", diff: "1,000円", year: "12,000円" },
];

// ITS健保「保険給付一覧」より付加給付（2026年12月8日確認）
const fukaRows: { scene: string; houtei: string; fuka: string }[] = [
  { scene: "病気やケガをしたとき（本人）", houtei: "療養の給付（医療費の7割）", fuka: "一部負担還元金：同一人・同一月・同一保険医療機関等（「入院」「外来＋調剤」それぞれ）の自己負担額（高額療養費を除く額）から20,000円を控除した額。100円未満切り捨て、1,000円未満不支給" },
  { scene: "病気やケガをしたとき（家族）", houtei: "家族療養費（医療費の7割。小学校就学前は8割）", fuka: "家族療養費付加金（本人と同じ考え方で20,000円を控除した額）" },
  { scene: "在宅看護（訪問看護）", houtei: "訪問看護療養費・家族訪問看護療養費", fuka: "訪問看護療養費付加金・家族訪問看護療養費付加金（同一月・同一訪問看護ステーションの自己負担額から20,000円を控除した額）" },
  { scene: "高額な医療費がかかったとき（世帯合算）", houtei: "合算高額療養費", fuka: "合算高額療養費付加金：合算高額療養費を除く自己負担額から、診療報酬明細書1件につき20,000円を控除した額" },
  { scene: "出産したとき", houtei: "出産育児一時金・家族出産育児一時金：1児につき500,000円（産科医療補償制度の対象分娩でない場合は488,000円）", fuka: "出産育児付加金・家族出産育児付加金：1児につき90,000円（資格喪失後の出産は対象外）" },
  { scene: "亡くなられたとき", houtei: "埋葬料（費）・家族埋葬料：50,000円", fuka: "埋葬料（費）付加金・家族埋葬料付加金：150,000円（埋葬費の場合は150,000円と50,000円の合算額の範囲内で実費）" },
  { scene: "病気やケガで働けないとき", houtei: "傷病手当金：休業1日につき標準報酬日額の3分の2", fuka: "付加給付はありません" },
  { scene: "出産で休んだとき", houtei: "出産手当金：休業1日につき標準報酬日額の3分の2", fuka: "付加給付はありません" },
];

// 当サイト計算：任意継続の保険料月額（全額自己負担）。ITS健保・協会けんぽ東京支部の令和8年4月分からの保険料額表より
const niniRows: { std: string; age: string; its: string; tokyo: string }[] = [
  { std: "300,000円", age: "40歳未満", its: "28,500円", tokyo: "30,240円" },
  { std: "300,000円", age: "40〜64歳", its: "33,900円", tokyo: "35,100円" },
  { std: "500,000円", age: "40歳未満", its: "47,500円", tokyo: "32,256円（上限の320,000円で計算）" },
  { std: "500,000円", age: "40〜64歳", its: "56,500円", tokyo: "37,440円（上限の320,000円で計算）" },
];

export default function ItsKenpoPage() {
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
          { name: "ITS健保とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ITS健保（関東ITソフトウェア健康保険組合）とは｜保険料率・加入条件・付加給付を公式情報で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月8日 | 公式資料の確認日: 2026年12月8日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ITS健保とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ITS健保（関東ITソフトウェア健康保険組合）は、一般社団法人ソフトウェア協会を母体として昭和61年4月に設立された総合型の健康保険組合です。ソフトウェア業などの会社が加入しており、令和8年10月末現在で事業所数7,400社、被保険者数731,357人です（ITS健保「事業概況」）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・保険料率（令和8年4月分から）：健康保険料等9.50%（子ども・子育て支援金0.23%を含む）、介護保険料1.80%。事業主と被保険者で折半します</li>
              <li>・協会けんぽ東京支部との比較：健康保険料等は東京支部10.08%に対しITS健保9.50%。標準報酬月額30万円の40歳未満の人で、本人負担は月870円少ない計算です（当サイト計算）</li>
              <li>・加入条件：個人では加入できず、ITS健保に加入している会社に入社すると被保険者になります。会社側の加入基準は業種・所在地・被保険者数などで定められています</li>
              <li>・付加給付：医療費の自己負担のうち1か月20,000円を超える部分を払い戻す一部負担還元金、出産育児付加金90,000円などがあります。協会けんぽに付加給付はないとITS健保は説明しています</li>
              <li>・任意継続：協会けんぽと異なり、退職時の標準報酬月額をもとに保険料を計算します。退職時の標準報酬月額が高い人は、協会けんぽより保険料が高くなる場合があります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          ITエンジニアが転職すると、転職先の会社によって加入する健康保険が変わります。ソフトウェア業などの会社では、協会けんぽではなくITS健保に加入していることがあります。本記事では、ITS健保の公式サイトに掲載されている事業概況、保険料額表、加入基準、保険給付一覧、任意継続の案内を2026年12月8日に確認し、協会けんぽ東京支部の令和8年度の保険料額表と比較しました。保険料の本人負担の計算と比較表は当サイトが作成したものです。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          健康保険の仕組みと退職後の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>で、退職後の手続き全体は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>でご説明しています。本記事はITS健保に絞って解説します。
        </p>

        <DataNote
          surveyedAt="2026年12月8日"
          sources={[
            "関東ITソフトウェア健康保険組合 公式サイト（ITS健保について・事業概況・加入基準・保険給付一覧・任意継続被保険者・資格喪失後の受診ほか）",
            "ITS健保 健康保険料等内訳表／任意継続被保険者保険料額一覧表／保険料の月額対比表（いずれも令和8年4月1日適用、PDF）",
            "全国健康保険協会（協会けんぽ）東京支部 令和8年度保険料額表・任意継続被保険者の保険料額（PDF）",
            "健康保険法 第37条・第47条、職業安定法施行規則 第4条の2（e-Gov 法令API）",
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

        <section id="overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITS健保の概要（設立・事業所数・被保険者数）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITS健保は、一般社団法人ソフトウェア協会を母体として昭和61年4月に設立され、全国健康保険協会（協会けんぽ）に代わって健康保険に関する業務全般を行っている健康保険組合です。ITS健保の説明によると、健康保険組合には、常時700人以上の従業員がいる事業所が設立する「単一健保」と、同種・同業の事業所が集まって3,000人以上で設立する「総合健保」があり、ITS健保は総合健保として設立されました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITS健保の公式サイトに掲載されている事業概況は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>令和8年10月末現在</th>
                </tr>
              </thead>
              <tbody>
                {gaikyouRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ITS健保「事業概況」（2026年12月8日確認）。扶養率は被扶養者数を被保険者数で割った値です。</p>
        </section>

        <section id="rate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">令和8年度の保険料率と内訳</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITS健保の令和8年度の保険料率は、令和8年4月分保険料（6月1日納期）から適用されています。健康保険料等は、一般保険料等額（基本保険料・特定保険料・子ども・子育て支援金）と調整保険料の合計です。ITS健保の「健康保険料等内訳表（令和8年4月1日適用）」による内訳は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>料率</th>
                  <th className={th}>使い道（ITS健保の説明）</th>
                </tr>
              </thead>
              <tbody>
                {itsRateRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.rate}</td>
                    <td className={td}>{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ITS健保「健康保険料等内訳表（令和8年4月1日適用）」「保険料の月額対比表」（PDF、2026年12月8日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            健康保険料等と介護保険料は、事業主と被保険者で折半します。介護保険料は40歳以上65歳未満の被保険者が対象です。ITS健保は保険料率を毎年度見直しており、保険料率は厚生労働大臣の認可のもとに一定の範囲内で決められると説明しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">協会けんぽ東京支部との保険料率の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITS健保の加入基準では、加入前の事業所が東京都・神奈川県・千葉県・埼玉県などの協会けんぽに加入していることが条件の一つです。当サイトでは、比較の対象として協会けんぽ東京支部の令和8年度の料率を取り上げ、ITS健保と並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>ITS健保</th>
                  <th className={th}>協会けんぽ東京支部</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.its}</td>
                    <td className={td}>{r.tokyo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月8日）。ITS健保は「健康保険料等内訳表」「任意継続被保険者保険料額一覧表」（令和8年4月1日適用）、協会けんぽ東京支部は「令和8年3月分（4月納付分）からの健康保険・厚生年金保険の保険料額表」「任意継続被保険者の方の前納保険料額」（令和8年度）の記載によります。協会けんぽの健康保険料率・介護保険料率は令和8年3月分から、子ども・子育て支援金率は令和8年4月分から適用です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表から分かる主な点は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>健康保険料等（子ども・子育て支援金を含む）は、ITS健保の方が0.58ポイント低い水準です</li>
            <li>介護保険料率はITS健保の方が0.18ポイント高く、40〜64歳の人の合計では差が0.40ポイントに縮まります。ITS健保も、介護保険料を含む場合は差額が減少すると説明しています</li>
            <li>ITS健保の公式サイトの比較表は協会けんぽの全国平均（健康保険料等10.13%、介護保険料1.62%）を使っています。協会けんぽの料率は都道府県の支部ごとに異なるため、本記事では東京支部の料率を使いました</li>
          </ul>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">標準報酬月額30万円・50万円の本人負担（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、標準報酬月額が30万円と50万円の場合について、毎月の給与から控除される被保険者負担の額を計算しました。計算式は次のとおりです。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-7 mb-4">
            <p>被保険者負担（月額）＝ 標準報酬月額 × 保険料率 ÷ 2</p>
            <p>例：ITS健保・標準報酬月額300,000円・40歳未満 ＝ 300,000円 × 9.50% ÷ 2 ＝ 14,250円</p>
            <p>例：協会けんぽ東京支部・同条件 ＝ 300,000円 × 10.08% ÷ 2 ＝ 15,120円</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>標準報酬月額</th>
                  <th className={th}>報酬月額の範囲</th>
                  <th className={th}>年齢区分</th>
                  <th className={th}>ITS健保</th>
                  <th className={th}>協会けんぽ東京支部</th>
                  <th className={th}>差額（月）</th>
                  <th className={th}>差額（12か月）</th>
                </tr>
              </thead>
              <tbody>
                {calcRows.map((r, i) => (
                  <tr key={i}>
                    <td className={td}>{r.std}</td>
                    <td className={td}>{r.range}</td>
                    <td className={td}>{r.age}</td>
                    <td className={td}>{r.its}</td>
                    <td className={td}>{r.tokyo}</td>
                    <td className={td}>{r.diff}</td>
                    <td className={td}>{r.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト計算（2026年12月8日）。料率は令和8年4月分保険料からのものです。計算結果は、ITS健保「保険料の月額対比表」と協会けんぽ東京支部の保険料額表の折半額と一致することを確認しました。賞与にかかる保険料、厚生年金保険料、雇用保険料は含みません。差額（12か月）は同じ標準報酬月額が12か月続いた場合の目安です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            標準報酬月額は、残業代や通勤手当を含む給与をもとに等級で決められます。ITS健保の案内では、健康保険の標準報酬月額は1等級（58,000円）から50等級（1,390,000円）に区分されています。手取り額全体の目安は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>などの記事でご説明しています。
          </p>
        </section>

        <section id="join" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">加入条件（個人の加入と、会社の加入基準）</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">個人の場合：加入している会社に入社すると被保険者になります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険は会社（事業所）単位で加入する仕組みで、個人が加入先の健康保険を選ぶことはできません。ITS健保は、被保険者の資格は事業所に採用された日に取得し、退職または死亡した日の翌日に失うと説明しています。ITS健保の案内では、適用事業所に常用的に使用される人、1週間の所定労働時間および1か月の所定労働日数が通常の労働者の4分の3以上の人、一定の要件を満たす短時間労働者などが被保険者となります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">会社の場合：ITS健保の加入基準</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社がITS健保に加入するための基準は、ITS健保の「加入基準・申請の流れ」に次のように掲載されています（主な項目を当サイトが整理）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>加入基準の記載</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>業種</td><td className={td}>主要業務が次の(1)〜(4)で登記上の目的欄に同様の記載があること、または(5)に該当すること。(1)パッケージソフトウェアの利用技術・研究開発及び流通、(2)ソフトウェアプロダクト及び関連ソフトウェアの研究開発及び流通、(3)コンピュータ及び周辺機器の販売（レンタル・リースを含む）保守サービス、(4)コンピュータの利用による情報の提供、(5)組合の設立事業所と親会社・子会社・関連会社と同様な関係にある事業所</td></tr>
                <tr><td className={td}>現在の加入先</td><td className={td}>社会保険加入期間が1年以上あり、東京都、神奈川県、千葉県、埼玉県、茨城県、栃木県、群馬県、新潟県、長野県、山梨県の協会けんぽに加入していること</td></tr>
                <tr><td className={td}>被保険者数</td><td className={td}>20名以上（既加入事業所の親会社・子会社・関連会社は5名以上）</td></tr>
                <tr><td className={td}>報酬</td><td className={td}>著しい低報酬月額（標準報酬月額118千円以下）の被保険者がいないこと（事業所の平均がITS健保全被保険者の平均標準報酬月額を超える場合を除く。令和7年度は440千円）。事業所の標準報酬月額の平均が「（平均年齢＋2）×10,000円」未満でないこと</td></tr>
                <tr><td className={td}>年齢・扶養率</td><td className={td}>被保険者の平均年齢と扶養率がITS健保の平均を著しく上回らないこと</td></tr>
                <tr><td className={td}>その他</td><td className={td}>過去1年間の公租公課の滞納がないこと、反社会的勢力と関係がないこと、組合運営に支障を及ぼすおそれがないこと、指定銀行で口座振替納入が可能であることなど</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ITS健保「加入基準・申請の流れ」（2026年12月8日確認）。全項目と詳細は公式ページでご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ITS健保によると、加入は審査のうえで関東信越厚生局の認可が下りた場合に可能となり、必要書類の提出から約6か月程度かかります。会社がITS健保に加入すると、その会社で健康保険の被保険者となる従業員は、ITS健保の被保険者となります。
          </p>
        </section>

        <section id="benefit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">付加給付の内容</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険の給付には、法律で定められた法定給付と、健康保険組合が独自に行う付加給付があります。ITS健保は、協会けんぽには付加給付はないと説明しています。ITS健保の「保険給付一覧」に掲載されている法定給付と付加給付は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>場面</th>
                  <th className={th}>法定給付</th>
                  <th className={th}>ITS健保の付加給付</th>
                </tr>
              </thead>
              <tbody>
                {fukaRows.map((r) => (
                  <tr key={r.scene}>
                    <td className={td}>{r.scene}</td>
                    <td className={td}>{r.houtei}</td>
                    <td className={td}>{r.fuka}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ITS健保「保険給付一覧」（2026年12月8日確認）。出産育児一時金・付加金は令和5年4月1日以降の出産の場合の額です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">一部負担還元金の計算例（当サイト試算）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            本人が同じ月に同じ医療機関（外来＋調剤）で医療費150,000円の治療を受け、窓口で3割の45,000円を支払った場合を、高額療養費に該当しない前提で試算すると次のとおりです。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-7 mb-4">
            <p>一部負担還元金 ＝ 自己負担額45,000円 － 20,000円 ＝ 25,000円（100円未満切り捨て）</p>
            <p>実質の自己負担 ＝ 45,000円 － 25,000円 ＝ 20,000円</p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            自己負担額は医療機関ごと、入院と外来＋調剤ごとに計算されるため、複数の医療機関を受診した場合は合計額から20,000円を差し引くわけではありません。支払い時期や手続きの有無は、ITS健保の給付課（または審査課）にご確認ください。
          </p>
        </section>

        <section id="health" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">健診・保養施設などの保健事業</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITS健保は、疾病予防を保健事業の中心と位置づけています。公式サイトの「ITS加入のメリット」には、次の事業が掲載されています（2026年12月8日確認）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>健康診断：山王・大久保の2つの直営健診センターと、全国各地の契約健診機関</li>
            <li>直営保養施設：トスラブ箱根和奏林、トスラブ箱根ビオーレ、トスラブ館山ルアーナの3施設と通年保養施設。直営・通年保養施設は1泊6,600円（被保険者、被扶養者）</li>
            <li>宿泊施設の利用補助：JTB契約の旅館・ホテルなどの契約保養施設の利用に1泊につき最大5,000円（年度内3泊まで）、契約オートキャンプ場の利用に1泊につき1,000円（1回2泊まで）</li>
            <li>交通機関と宿泊のセット：半額補助（上限10,000円、年度内2回まで）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            健診の種類・受診資格・利用料金は年度ごとの「健康診断のご案内（健診実施要領）」で定められています。補助の額や対象は変更されることがあるため、利用前にITS健保の公式サイトでご確認ください。
          </p>
        </section>

        <section id="nini" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職後の任意継続（要件と保険料の上限）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            任意継続被保険者制度は、退職後も最長2年間、個人で同じ健康保険に加入できる制度です。ITS健保が案内している要件は次の3つで、すべてを満たす必要があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>資格喪失日の前日（退職日）までに、継続して2か月以上の被保険者期間があること</li>
            <li>資格喪失日（退職日の翌日）から20日以内に加入申請をすること（健康保険法37条1項）</li>
            <li>75歳未満であること</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            任意継続の保険料は事業主負担がなくなるため全額自己負担となり、在職中に給与から控除されていた健康保険料・介護保険料の2倍になります。初回保険料を納付期限までに納付しなかった場合は資格が取り消され（健康保険法37条2項）、2回目以降は納付期限（毎月10日）の翌日に資格を喪失します。ITS健保では任意継続保険料の口座振替は行っておらず、半期または1年分の前納制度があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">保険料の上限：協会けんぽとの違い</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法47条1項は、任意継続被保険者の標準報酬月額を、資格喪失時の標準報酬月額と、保険者の全被保険者の平均にもとづく額のうち少ない額とすると定めています。一方、同条2項により、健康保険組合は規約で定めるところにより、資格喪失時の標準報酬月額を使うことができます。ITS健保は、任意継続の保険料は資格喪失時（退職時）の標準報酬月額に保険料率を掛けて算出すると説明し（健康保険法47条2項）、保険料額一覧表には1等級58,000円から50等級1,390,000円までの額を掲載しています。協会けんぽの令和8年度の任意継続の標準報酬月額の上限は320,000円です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>退職時の標準報酬月額</th>
                  <th className={th}>年齢区分</th>
                  <th className={th}>ITS健保の任意継続（月額）</th>
                  <th className={th}>協会けんぽ東京支部の任意継続（月額）</th>
                </tr>
              </thead>
              <tbody>
                {niniRows.map((r, i) => (
                  <tr key={i}>
                    <td className={td}>{r.std}</td>
                    <td className={td}>{r.age}</td>
                    <td className={td}>{r.its}</td>
                    <td className={td}>{r.tokyo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月8日）。ITS健保「任意継続被保険者保険料額一覧表（令和8年4月1日適用）」、協会けんぽ東京支部「任意継続被保険者の方の保険料額（令和8年4月分〜）」の額です。協会けんぽの額は同じ会社にいた場合の比較ではなく、上限の仕組みの違いを示すための参考値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            退職時の標準報酬月額が30万円の場合はITS健保の方が低い一方、50万円の場合は、協会けんぽであれば上限の32万円で計算されるのに対し、ITS健保は50万円のまま計算されるため、ITS健保の方が月15,000円以上高くなります。ITS健保は、国民健康保険の保険料は前年の所得や退職理由によって異なり、会社都合退職などの軽減制度により任意継続より安くなる場合があると案内しています。退職後の加入先は、任意継続・国民健康保険・家族の健康保険（被扶養者）の保険料を比べて選ぶことをおすすめします。比較のしかたは<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、任意継続被保険者は、被保険者・被扶養者とも資格喪失前と同じ保険給付（付加給付を含む）を受けられるとITS健保は説明しています。任意継続に加入せず、資格喪失後の継続給付（傷病手当金・出産手当金など）を受ける場合は、法定給付のみで付加給付は受けられません。
          </p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職時の手続き（資格喪失・資格確認書・マイナ保険証）</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">ITS健保加入の会社を退職するとき</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>資格喪失日は退職日の翌日です（例：3月15日退職の場合、3月16日からITS健保は使えません）。月の途中で退職しても、月末まで使えるわけではありません。被扶養者も同時に資格を失います</li>
            <li>資格喪失届は事業主がITS健保に提出するため、個人での届出は不要です</li>
            <li>有効期限内の資格確認書は、被扶養者分も含めてすべて事業主へ返却します。自分で破棄せず、紛失した場合は「滅失・回収不能届」を提出します。有効期限後の資格確認書は返却不要です</li>
            <li>国民健康保険の加入手続きなどで健康保険資格証明書（資格喪失証明書）が必要な場合は、「健康保険 資格関係証明書発行願」を提出します。自動的には発行されません</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">マイナ保険証と資格確認書</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITS健保は、令和7年12月2日以降、医療機関等の受診にはマイナ保険証を利用することになると案内しています。マイナンバーカードを持っていない、保険証として利用登録をしていないなどの理由でマイナ保険証を使えない人には、資格確認書が交付されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の前後は、退職する会社の資格喪失手続きや、新しい健康保険での資格取得手続き・マイナンバーの登録が完了していない場合に、マイナ保険証で直近の正しい資格情報が表示されないことがあります。ITS健保は、マイナポータルで保険者名が新しい健康保険に変わっているかを確認するよう案内しています。資格喪失後に誤ってITS健保で受診した場合は、ITS健保が負担した医療費（7割または8割）の返還を求められます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            資格確認書の返却方法は<Link href="/knowledge/health-insurance-card-return/" className="text-blue-600 hover:underline">保険証の返却は郵送でよいか</Link>で、入社時の手続きは<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link>でご説明しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先がITS健保に加入しているかの確かめ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法施行規則4条の2第3項6号は、求人の際に明示する事項として「健康保険法による健康保険…の適用に関する事項」を定めています。この規定で明示が求められるのは健康保険が適用されるかどうかで、加入している保険者の名称は明示事項に含まれていません。そのため、求人票の社会保険欄には「健康保険」とだけ書かれていることがあります。当サイトが確認したITS健保の法人加入・事業概況のページには、加入事業所の一覧は掲載されていませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、次の順で確認する方法をおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>求人票・募集要項の社会保険欄や福利厚生欄を確認します。保険者名（関東ITソフトウェア健康保険組合）が記載されていれば、それで確認できます</li>
            <li>記載がない場合は、内定後の労働条件の確認の際などに、人事担当部署へ「加入している健康保険の保険者名」を問い合わせます</li>
            <li>入社後は、マイナポータルの健康保険の資格情報、資格情報のお知らせ、または資格確認書に記載された保険者名で確認できます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            加入している健康保険によって、保険料率、付加給付、退職後の任意継続の保険料が異なります。転職先を比べる際は、年収の額面だけでなく、健康保険を含む社会保険料と福利厚生もあわせて確認すると、手取りや保障の違いを把握しやすくなります。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職後の健康保険の選び方：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link></li>
            <li>資格確認書の返却：<Link href="/knowledge/health-insurance-card-return/" className="text-blue-600 hover:underline">保険証の返却は郵送でよいか</Link></li>
            <li>退職後の健康保険・年金・失業給付の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>入社時の書類と手続き：<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link></li>
            <li>退職時に受け取る書類：<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月8日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ITS健保「ITS健保について」：<a href="https://www.its-kenpo.or.jp/profile/about/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/profile/about/index.html</a></li>
            <li>ITS健保「事業概況」：<a href="https://www.its-kenpo.or.jp/profile/gaikyou/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/profile/gaikyou/index.html</a></li>
            <li>ITS健保「ITS加入のメリット」：<a href="https://www.its-kenpo.or.jp/kanyu/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/kanyu/index.html</a></li>
            <li>ITS健保「加入基準・申請の流れ」：<a href="https://www.its-kenpo.or.jp/kanyu/kanyukijun.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/kanyu/kanyukijun.html</a></li>
            <li>ITS健保「保険料の月額対比表（令和8年4月分保険料から適用）」（PDF）：<a href="https://www.its-kenpo.or.jp/documents/kanyu/hokenryo-taihi_R8.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/documents/kanyu/hokenryo-taihi_R8.pdf</a></li>
            <li>ITS健保「保険料の決定・変更等について」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/hokenryou/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/hokenryou/index.html</a></li>
            <li>ITS健保「健康保険料等内訳表（令和8年4月1日適用）」（PDF）：<a href="https://www.its-kenpo.or.jp/documents/hoken/shikaku/hokenryou/20260401_uchiwake.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/documents/hoken/shikaku/hokenryou/20260401_uchiwake.pdf</a></li>
            <li>ITS健保「入社したとき」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/shutoku/nyuusha/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/shutoku/nyuusha/index.html</a></li>
            <li>ITS健保「保険給付一覧」：<a href="https://www.its-kenpo.or.jp/hoken/kyufu/ichiran/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/kyufu/ichiran/index.html</a></li>
            <li>ITS健保「退職後も受けられる給付」：<a href="https://www.its-kenpo.or.jp/hoken/kyufu/taishokugo/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/kyufu/taishokugo/index.html</a></li>
            <li>ITS健保「健康診断のご案内」：<a href="https://www.its-kenpo.or.jp/kanri/kenshin/kenkoshindan/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/kanri/kenshin/kenkoshindan/index.html</a></li>
            <li>ITS健保「任意継続被保険者の要件・申請について」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/nini/shinsei/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/nini/shinsei/index.html</a></li>
            <li>ITS健保「任意継続被保険者 保険料について」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/nini/hokenryou/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/nini/hokenryou/index.html</a></li>
            <li>ITS健保「任意継続被保険者保険料額一覧表（令和8年4月1日適用）」（PDF）：<a href="https://www.its-kenpo.or.jp/documents/hoken/shikaku/nini/20260401_ninkei_ryouritu.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/documents/hoken/shikaku/nini/20260401_ninkei_ryouritu.pdf</a></li>
            <li>ITS健保「被保険者が退職・死亡したとき」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/soushitsu/taishoku/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/soushitsu/taishoku/index.html</a></li>
            <li>ITS健保「資格喪失後の受診について」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/soushitsugojushin/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/soushitsugojushin/index.html</a></li>
            <li>ITS健保「資格確認書について」：<a href="https://www.its-kenpo.or.jp/hoken/shikaku/kakuninsho/gaiyou/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.its-kenpo.or.jp/hoken/shikaku/kakuninsho/gaiyou/index.html</a></li>
            <li>協会けんぽ「令和8年度保険料額表（令和8年3月分から）」：<a href="https://www.kyoukaikenpo.or.jp/g7/cat330/sb3150/r08/r8ryougakuhyou3gatukara/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/g7/cat330/sb3150/r08/r8ryougakuhyou3gatukara/</a></li>
            <li>協会けんぽ 東京支部 保険料額表（PDF）：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>協会けんぽ 東京支部 任意継続被保険者の方の保険料額（PDF）：<a href="https://www.kyoukaikenpo.or.jp/assets/13tokyo2_r8.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/13tokyo2_r8.pdf</a></li>
            <li>協会けんぽ 東京支部 任意継続被保険者の方の前納保険料額（PDF）：<a href="https://www.kyoukaikenpo.or.jp/assets/13tokyo3_r8.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/13tokyo3_r8.pdf</a></li>
            <li>e-Gov 法令API 健康保険法 第37条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=211AC0000000070;article=37" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=211AC0000000070;article=37</a></li>
            <li>e-Gov 法令API 健康保険法 第47条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=211AC0000000070;article=47" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=211AC0000000070;article=47</a></li>
            <li>e-Gov 法令API 職業安定法施行規則 第4条の2：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322M40002000012;article=4_2" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322M40002000012;article=4_2</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "健康保険の任意継続 vs 国保【退職後の選び方】", href: "/knowledge/health-insurance/" },
              { name: "保険証（資格確認書）の返却方法", href: "/knowledge/health-insurance-card-return/" },
              { name: "退職後の手続き【健康保険・年金・失業給付】", href: "/knowledge/after-resignation-procedures/" },
              { name: "入社前の準備チェックリスト", href: "/knowledge/pre-onboarding/" },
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
