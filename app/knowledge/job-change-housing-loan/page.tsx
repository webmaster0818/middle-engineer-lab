import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職と住宅ローン｜勤続年数の審査上の扱い・【フラット３５】の要件と年収別の借入額の目安を公的資料で整理【2026年】";
const DESCRIPTION =
  "転職と住宅ローンの関係を、国土交通省の令和7年度調査（勤続年数を審査項目とする金融機関93.9％）と【フラット３５】の総返済負担率の基準・転職者の年収の計算方法で整理し、年収500万・700万・900万円の借入額の目安を当サイトで計算しました。";
const URL = "/knowledge/job-change-housing-loan/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "survey", label: "金融機関が審査で考慮する項目（国土交通省調査・当サイト集計）" },
  { id: "kinzoku", label: "勤続年数・返済負担率の具体的な基準の回答内訳" },
  { id: "flat35", label: "【フラット３５】の借入要件と、勤続年数の扱い" },
  { id: "calc", label: "年収500万・700万・900万円の借入額の目安（当サイト計算）" },
  { id: "before", label: "転職後に住宅ローンを申し込む場合" },
  { id: "after", label: "住宅ローンを借りた後に転職する場合" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職したばかりでも住宅ローンは組めますか？",
    a: "金融機関によって異なります。国土交通省「令和7年度 民間住宅ローンの実態に関する調査」では、回答した994機関のうち93.9％が勤続年数を融資審査の項目としています。一方、住宅金融支援機構は、【フラット３５】と併用する住宅ローンについて「基本的に【フラット３５】と同様、職業、勤続年数等による申込要件は設けておりません」と説明しており、【フラット３５】の利用条件にも勤続年数の要件は記載されていません。ただし、取扱金融機関の審査は別途行われます。",
  },
  {
    q: "勤続年数は何年あればよいですか？",
    a: "公的に一律の基準はありません。国土交通省の調査で勤続年数の具体的な基準を選んだ回答の内訳は、「1年以上」612件、「3年以上」128件、「2年以上」53件、「その他」168件でした（複数回答）。この内訳の件数は令和6年度の報告書と同じ値が掲載されているため、最新の状況を正確に示しているとは限りません。申し込む金融機関の基準をご確認ください。",
  },
  {
    q: "【フラット３５】では転職した年の年収をどう計算しますか？",
    a: "【フラット３５】Web申込サービスの入力要領（2024年11月現在）では、借入申込年の前年以後に転職した給与収入のみの方について、転職後12か月以上の給与がある場合は「直近12か月分の給与＋直近12か月のうち支給されたボーナス」、12か月に満たない場合は「転職した月から申込月の前月までの給与の合計÷その月数×12＋その期間のボーナス」で年収を計算する例が示されています。",
  },
  {
    q: "年収700万円だと住宅ローンはいくらまで借りられますか？",
    a: "【フラット３５】の総返済負担率の基準（年収400万円以上は35％以下）を上限まで使い、他の借入れがない、金利年3.850％（2026年12月の【フラット３５】の最も多い金利）、借入期間35年、元利均等返済と仮定した場合、当サイトの計算では約4,706万円が目安です。実際の借入可能額は、取扱金融機関の審査、購入価額、借入期間の上限などで変わります。",
  },
  {
    q: "住宅ローンを借りた後に転職したら、金融機関に届け出る必要がありますか？",
    a: "届出の要否は、住宅ローンの契約内容によって異なり、一律ではありません。【フラット３５】の場合、住宅金融支援機構は住所・住居表示・氏名・電話番号が変わったときは必ず返済中の金融機関に届け出るよう案内しており、同機構の変更届の書式には「勤務先の変更」の欄も設けられています。銀行などの住宅ローンは、ご自身の金銭消費貸借契約書と返済中の金融機関でご確認ください。",
  },
  {
    q: "転職で収入が減り返済が苦しくなった場合はどうすればよいですか？",
    a: "【フラット３５】では、住宅金融支援機構が返済でお困りの方向けに返済方法の変更メニューを用意しており、具体的な申請手続は返済中の金融機関に連絡するよう案内しています。民間金融機関の住宅ローンも、まずは返済中の金融機関にご相談ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 国土交通省「民間住宅ローンの実態に関する調査」資料編 Ⅱ－１関連 ２．（２）審査項目（令和7年度：994機関、令和6年度：974機関）
// 前年度差は当サイト計算（2026年12月12日確認）
const itemRows: { item: string; r7: string; r6: string; diff: string; note: string }[] = [
  { item: "完済時年齢", r7: "98.4％", r6: "98.4％", diff: "±0.0", note: "【フラット３５】は借入期間の上限を「80歳−申込時の年齢」と35年の短い方としています" },
  { item: "借入時年齢", r7: "96.2％", r6: "96.0％", diff: "+0.2", note: "" },
  { item: "健康状態", r7: "96.1％", r6: "95.1％", diff: "+1.0", note: "団体信用生命保険への加入の可否など" },
  { item: "年収", r7: "94.2％", r6: "93.4％", diff: "+0.8", note: "転職で年収が変わると審査の前提が変わります" },
  { item: "勤続年数", r7: "93.9％", r6: "93.2％", diff: "+0.7", note: "転職直後の申込みで最も影響が大きい項目です" },
  { item: "担保評価", r7: "91.0％", r6: "90.5％", diff: "+0.5", note: "" },
  { item: "返済負担率", r7: "90.9％", r6: "90.3％", diff: "+0.6", note: "年収に占める年間返済額の割合" },
  { item: "金融機関の営業エリア", r7: "89.2％", r6: "90.5％", diff: "−1.3", note: "居住地・勤務地がエリア内か。転職で勤務地が変わる場合に関係します" },
  { item: "連帯保証", r7: "84.7％", r6: "85.5％", diff: "−0.8", note: "" },
  { item: "国籍", r7: "80.6％", r6: "75.6％", diff: "+5.0", note: "" },
  { item: "カードローン等の他の債務の状況や返済履歴", r7: "72.5％", r6: "69.1％", diff: "+3.4", note: "" },
  { item: "雇用形態", r7: "70.6％", r6: "69.5％", diff: "+1.1", note: "正社員から契約社員・派遣社員への転職では確認が必要です" },
  { item: "業種", r7: "47.3％", r6: "42.4％", diff: "+4.9", note: "" },
  { item: "雇用先の規模", r7: "35.6％", r6: "31.8％", diff: "+3.8", note: "資本金・従業員数など" },
];

// 同調査 資料編の「具体的な内容（複数回答）」の勤続年数欄。構成比は当サイト計算
const kinzokuRows: { label: string; count: number; share: string }[] = [
  { label: "1年以上", count: 612, share: "63.7％" },
  { label: "2年以上", count: 53, share: "5.5％" },
  { label: "3年以上", count: 128, share: "13.3％" },
  { label: "その他", count: 168, share: "17.5％" },
];

// 当サイト計算：総返済負担率35％・他の借入れなし・金利年3.850％（2026年12月の【フラット３５】最も多い金利、借入期間21〜35年・融資率9割以下）・元利均等・ボーナス払いなし
const calcRows: { income: string; annual: string; monthly: string; y35: string; y30: string }[] = [
  { income: "500万円", annual: "175万円", monthly: "14万5,833円", y35: "約3,361万円", y30: "約3,110万円" },
  { income: "700万円", annual: "245万円", monthly: "20万4,166円", y35: "約4,706万円", y30: "約4,355万円" },
  { income: "900万円", annual: "315万円", monthly: "26万2,500円", y35: "約6,050万円", y30: "約5,599万円" },
];

export default function JobChangeHousingLoanPage() {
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
          { name: "転職と住宅ローン" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          転職と住宅ローン｜勤続年数の審査上の扱い・【フラット３５】の要件と年収別の借入額の目安を公的資料で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職は住宅ローンの審査に影響するか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              国土交通省の令和7年度調査では、回答した金融機関の93.9％が勤続年数を、94.2％が年収を、90.9％が返済負担率を融資審査の項目としています。転職直後は勤続年数が短くなり、年収の算定方法も変わるため、民間金融機関の住宅ローンでは審査に影響する可能性があります。一方、【フラット３５】の利用条件には勤続年数の要件は記載されておらず、年収に占める総返済負担率（年収400万円以上は35％以下）が基準です。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・勤続年数の具体的な基準の回答は「1年以上」が612件で最も多く、「3年以上」は128件でした（複数回答・内訳は令和6年度報告書と同じ値）</li>
              <li>・【フラット３５】では、転職した方の年収を、転職後の給与の月数から12か月分に換算して計算する方法が示されています</li>
              <li>・当サイト計算では、年収700万円・総返済負担率35％・金利年3.850％・35年返済の場合、借入額の目安は約4,706万円です</li>
              <li>・借入後に転職した場合の届出は、契約内容によって異なり一律ではありません</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          住宅の購入と転職の時期が重なる30代・40代のエンジニアの方に向けて、本記事では、国土交通省「民間住宅ローンの実態に関する調査」と住宅金融支援機構の【フラット３５】の公式情報をもとに、転職が住宅ローンの審査にどう関係するかを整理しています。個別の銀行の審査基準は公表されていないため、本記事では推測による記載を控え、公的な調査と公式に確認できる要件のみを掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          借入額の目安を考える際の手取り額は<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>で、転職による年収の変化は<Link href="/knowledge/salary-change/" className="text-blue-600 hover:underline">転職で年収は上がる？</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "国土交通省 住宅局「令和7年度 民間住宅ローンの実態に関する調査 結果報告書」（令和8年3月）、「令和6年度 同」（令和7年3月）",
            "住宅金融支援機構【フラット３５】ご利用条件、フラットパッケージ、金利情報（2026年12月資金受取分）",
            "住宅金融支援機構 フラット３５Ｗｅｂ申込サービス専用 入力要領（2024年11月現在）",
            "住宅金融支援機構【フラット３５】住所・氏名等の変更、変更届（令和7年4月）、返済方法の変更",
            "借入額の目安は当サイト計算（元利均等返済の計算式）",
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

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">金融機関が審査で考慮する項目（国土交通省調査・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省の「民間住宅ローンの実態に関する調査」は、市場における住宅ローンの供給状況を把握し、住宅金融政策の検討・立案のための統計データを収集することを目的に、住宅ローンを供給している民間金融機関を対象として実施されています。令和7年度調査は令和7年10月〜11月に実施され、調査対象1,175機関のうち1,112機関が回答しました（回答率94.6％）。このうち、融資を行う際に考慮する審査項目の設問には994機関が回答しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            下の表は、同調査の資料編に掲載された審査項目ごとの回答割合を、転職と関係の深い項目を中心に並べ、令和6年度調査（974機関）との差を当サイトで計算したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>審査項目</th>
                  <th className={th}>令和7年度</th>
                  <th className={th}>令和6年度</th>
                  <th className={th}>差（ポイント）</th>
                  <th className={th}>転職との関係（当サイト注記）</th>
                </tr>
              </thead>
              <tbody>
                {itemRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.r7}</td>
                    <td className={td}>{r.r6}</td>
                    <td className={td}>{r.diff}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：国土交通省 住宅局「令和7年度 民間住宅ローンの実態に関する調査 結果報告書」（令和8年3月）「Ⅲ．資料編」の「Ⅱ－１．個人向け住宅ローンの実績」関連 ２．（２）審査項目（32ページ）、「令和6年度 同」（令和7年3月）の同じ表。差は当サイト計算（2026年12月12日）。回答割合は、各項目を審査項目とした機関数を設問の回答機関数で割った値（複数回答）です。対象は長期・固定金利の住宅ローン等に関する融資審査で、各機関の審査で各項目がどの程度重視されているかまでは示していません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同調査の本文は、完済時年齢・健康状態・借入時年齢・年収・勤続年数・返済負担率・担保評価について、引き続き9割以上の機関が融資を行う際の審査項目としていると説明しています。転職と直接関係する年収・勤続年数・返済負担率は、いずれも9割以上の機関が審査項目としています。また、申込者のデータを項目ごとに点数化して審査するスコアリング方式については、「スコアリング方式では審査を行っていない」が59.9％、「一部審査を行っている」が24.4％、「中心にして審査を行っている」が15.7％でした。
          </p>
        </section>

        <section id="kinzoku" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">勤続年数・返済負担率の具体的な基準の回答内訳</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同調査では、審査項目ごとに「具体的な内容」も選択肢で尋ねています。勤続年数の欄の回答は次のとおりです。構成比は、具体的な内容の回答の合計（961件）に占める割合として当サイトで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>勤続年数の基準</th>
                  <th className={th}>回答数</th>
                  <th className={th}>構成比（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {kinzokuRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={td}>{r.count}件</td>
                    <td className={td}>{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：国土交通省「令和7年度 民間住宅ローンの実態に関する調査 結果報告書」資料編 32ページ「勤続年数」欄の具体的な内容（複数回答）。構成比は当サイト計算（2026年12月12日）。当サイトで令和6年度の報告書と照合したところ、具体的な内容の件数は、勤続年数を含む全項目で令和6年度報告書と同じ値が掲載されていました（審査項目の回答割合は年度ごとに異なります）。そのため、内訳は令和7年度時点の状況を正確に示していない可能性があり、目安としてご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            返済負担率について、年収にかかわらず一律に基準を決めている場合の回答は、「40％以内」74件、「35％以内」58件、「30％以内」39件、「20％以内」6件、「45％以内」4件、「50％以内」2件、「その他」5件でした（同じく令和6年度報告書と同じ値）。返済負担率を審査項目とする904機関のうち、一律の基準として回答したのはこの合計188件で、年収に応じて基準を変えている機関は自由記述のため件数が公表されていません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、金融機関の営業エリアの欄では「エリア内に居住」811件、「エリア内に勤務」565件の回答がありました。転職によって勤務地が変わる場合は、申し込む金融機関の営業エリアの条件も確認が必要です。
          </p>
        </section>

        <section id="flat35" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">【フラット３５】の借入要件と、勤続年数の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            【フラット３５】は、取扱金融機関を通じて申し込む全期間固定金利の住宅ローンで、借入金利は取扱金融機関が決めています。同機構の「ご利用条件」（2026年4月1日現在）に記載されている主な要件は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>申込時の年齢が満70歳未満の方（親子リレー返済を利用する場合を除く）</li>
            <li>日本国籍の方、永住許可を受けている方または特別永住者の方</li>
            <li>すべての借入れに関して、年収に占める年間合計返済額の割合（総返済負担率）が、年収400万円未満は30％以下、400万円以上は35％以下であること</li>
            <li>借入額は100万円以上1億2,000万円以下で、建設費または購入価額以内</li>
            <li>借入期間は15年以上で、「80歳−申込時の年齢（1年未満切上げ）」と35年のいずれか短い年数が上限</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            総返済負担率の計算に含める「すべての借入れ」には、【フラット３５】のほか、他の住宅ローン、自動車ローン、教育ローン、カードローン（クレジットカードによるキャッシング、分割払いやリボ払いによる購入を含む）などが含まれます。年収は、原則として申込年の前年の収入を証する公的証明書に記載された金額で、給与収入のみの方は給与収入金額です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            利用条件のページには、勤続年数に関する要件は記載されていません。また、同機構のフラットパッケージのページは、「併用する住宅ローンは、基本的に【フラット３５】と同様、職業、勤続年数等による申込要件は設けておりません」と説明しています。ただし、【フラット３５】も取扱金融機関を通じて申し込み、審査を受ける仕組みです。勤続年数の要件がないことは、転職直後でも必ず借りられることを意味するものではありません。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収500万・700万・900万円の借入額の目安（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、【フラット３５】の総返済負担率の基準（年収400万円以上は35％以下）を上限まで使った場合の年間返済額と、そこから逆算した借入額の目安を計算しました。金利は、住宅金融支援機構の金利情報に掲載された2026年12月資金受取分の【フラット３５】（借入期間21年以上35年以下・融資率9割以下・新機構団信付き）の「最も多い金利」年3.850％を使っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年収</th>
                  <th className={th}>年間返済額の上限（35％）</th>
                  <th className={th}>毎月の返済額の上限</th>
                  <th className={th}>借入額の目安（35年）</th>
                  <th className={th}>借入額の目安（30年）</th>
                </tr>
              </thead>
              <tbody>
                {calcRows.map((r) => (
                  <tr key={r.income}>
                    <td className={td}>{r.income}</td>
                    <td className={td}>{r.annual}</td>
                    <td className={td}>{r.monthly}</td>
                    <td className={td}>{r.y35}</td>
                    <td className={td}>{r.y30}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月12日）。前提：他の借入れなし、収入合算なし、金利年3.850％（全期間固定）、元利均等毎月払い、ボーナス払いなし。毎月の返済額の上限は年間返済額の上限÷12（1円未満切捨て）、借入額の目安は1万円未満切捨てです。30年は、申込時の年齢が50歳の場合（80歳−50歳＝30年）を想定した参考値です。実際の借入可能額は、取扱金融機関の審査、購入価額、適用される金利（資金受取時の金利）、団体信用生命保険の種類などにより変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">計算に使った式（元利均等返済）は次のとおりです。</p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`借入額 ＝ 毎月の返済額 × {1 − (1 + r)^(−n)} ÷ r
  r ＝ 年利 ÷ 12 ＝ 0.0385 ÷ 12
  n ＝ 返済回数（35年なら420回、30年なら360回）
毎月の返済額 ＝ 年収 × 35％ ÷ 12`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            総返済負担率には他の借入れの返済額も含まれます。たとえば年収700万円の方に、自動車ローンなどの返済が年間36万円ある場合（当サイトの仮定）、住宅ローンに充てられる年間返済額は245万円−36万円＝209万円となり、同じ条件での借入額の目安は約4,014万円に下がります。総返済負担率は審査上の上限の基準であり、無理なく返済できる額を示すものではありません。手取り額との関係は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>や<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link>の計算もあわせてご覧ください。
          </p>
        </section>

        <section id="before" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職後に住宅ローンを申し込む場合</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年収の算定方法が変わる</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            【フラット３５】では、年収は原則として前年の公的収入証明書の金額です。住宅金融支援機構のフラット３５Ｗｅｂ申込サービス専用の入力要領（2024年11月現在）は、借入申込年の前年以後に転職した方について、次の計算例を示しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>借入申込年の前年に転職し、転職後から申込みまでに12か月以上の給与がある場合：直近12か月分の給与＋直近12か月のうち支給されたボーナス</li>
            <li>借入申込年またはその前年に転職し、12か月以上の給与がない場合：転職した月から申込月の前月までの給与の合計額÷その月数×12＋転職した月から申込月までのボーナス支給額</li>
            <li>転職直後の給与が1か月分支給されていない場合は、その月を合計額（分子）と月数（分母）から除いて計算</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同要領では、現在の勤務先に就職した年月と、転職したことがあるかどうかも入力項目になっています。民間金融機関の住宅ローンでの年収の算定方法は、各金融機関の定めによります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">勤続年数と雇用形態</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            前述のとおり、国土交通省の調査では93.9％の機関が勤続年数を、70.6％の機関が雇用形態を審査項目としています。雇用形態の具体的な内容では「派遣社員は対象外」368件、「契約社員は対象外」312件の回答がありました（令和6年度報告書と同じ値）。正社員から契約社員への転職や、試用期間中の申込みの扱いは金融機関ごとに異なるため、申込み前に確認が必要です。試用期間の制度については<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">住宅購入と転職の順序を考える際の確認事項</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>申し込む予定の金融機関が勤続年数を審査項目としているか、その基準は何年か</li>
            <li>転職後の年収がどの期間の給与で算定されるか（賞与の支給時期を含む）</li>
            <li>転職後の勤務地が金融機関の営業エリアの条件を満たすか</li>
            <li>転職で年収が下がる場合、総返済負担率の基準を満たすか（<Link href="/knowledge/salary-down/" className="text-blue-600 hover:underline">年収ダウン転職の判断軸</Link>も参考になります）</li>
          </ul>
        </section>

        <section id="after" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">住宅ローンを借りた後に転職する場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            借入後に転職した場合に金融機関へ届け出る必要があるかどうかは、住宅ローンの金銭消費貸借契約の内容によって異なり、一律の決まりは確認できませんでした。当サイトで公式に確認できたのは、【フラット３５】に関する次の案内です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>住宅金融支援機構は、住所、住居表示、氏名または電話番号が変わったときは、必ず返済中の金融機関に届出をするよう案内しています（「住所・氏名等の変更」ページ）</li>
            <li>同機構の変更届の書式（買取型、令和7年4月）には、変更内容の選択肢として「勤務先の変更」「勤務先電話番号の変更」が設けられています</li>
            <li>家族全員が融資住宅に居住できない場合は住宅借入金等特別控除の対象外となり、融資額残高証明書は送付されないと案内されています（変更届では、転居の理由の選択肢に「転勤・転職」があります）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            銀行などの住宅ローンを利用している場合は、ご自身の契約書の届出事項の条項を確認し、不明な点は返済中の金融機関に問い合わせることをおすすめします。また、申込み後・資金受取前に転職する場合の扱いについては、公式の案内を確認できませんでした。この期間に勤務先が変わる場合は、申し込んだ金融機関に事前にご相談ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            転職によって収入が減り、返済が難しくなった場合について、住宅金融支援機構は【フラット３５】の返済方法の変更メニューを用意しており、具体的な申請手続は返済中の金融機関に連絡するよう案内しています。転職先を比べる際の年収以外の条件は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数オファーの比較方法</Link>で、家族との相談の進め方は<Link href="/knowledge/family/" className="text-blue-600 hover:underline">家族持ちエンジニアの転職</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>年収別の手取り額：<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>・<Link href="/knowledge/take-home-700man/" className="text-blue-600 hover:underline">年収700万円の手取り</Link></li>
            <li>転職による年収の変化：<Link href="/knowledge/salary-change/" className="text-blue-600 hover:underline">転職で年収は上がる？</Link></li>
            <li>年収が下がる転職の判断：<Link href="/knowledge/salary-down/" className="text-blue-600 hover:underline">年収ダウン転職の判断軸</Link></li>
            <li>家族がいる場合の転職：<Link href="/knowledge/family/" className="text-blue-600 hover:underline">家族持ちエンジニアの転職</Link></li>
            <li>試用期間の制度：<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link></li>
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
            <li>国土交通省 住宅局「令和7年度 民間住宅ローンの実態に関する調査 結果報告書」（令和8年3月、PDF）：<a href="https://www.mlit.go.jp/report/press/content/001991057.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/content/001991057.pdf</a></li>
            <li>国土交通省 住宅局「令和6年度 民間住宅ローンの実態に関する調査 結果報告書」（令和7年3月、PDF）：<a href="https://www.mlit.go.jp/report/press/content/001880178.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/content/001880178.pdf</a></li>
            <li>住宅金融支援機構【フラット３５】ご利用条件（2026年4月1日現在）：<a href="https://www.flat35.com/loan/flat35/conditions.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.flat35.com/loan/flat35/conditions.html</a></li>
            <li>住宅金融支援機構 フラットパッケージ：<a href="https://www.flat35.com/loan/lineup/package/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.flat35.com/loan/lineup/package/index.html</a></li>
            <li>住宅金融支援機構【フラット３５】金利情報（2026年12月資金受取分）：<a href="https://www.simulation.jhf.go.jp/flat35/kinri/index.php/rates/top" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.simulation.jhf.go.jp/flat35/kinri/index.php/rates/top</a></li>
            <li>住宅金融支援機構 フラット３５Ｗｅｂ申込サービス専用 入力要領（2024年11月現在、PDF）：<a href="https://www.flat35.com/files/a/public/flat35/400370152.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.flat35.com/files/a/public/flat35/400370152.pdf</a></li>
            <li>住宅金融支援機構【フラット３５】住所・氏名等の変更：<a href="https://www.flat35.com/user/attension_change.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.flat35.com/user/attension_change.html</a></li>
            <li>住宅金融支援機構 変更届（買取型、令和7年4月、PDF）：<a href="https://www.flat35.com/files/a/public/flat35/300323087.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.flat35.com/files/a/public/flat35/300323087.pdf</a></li>
            <li>住宅金融支援機構【フラット３５】返済方法の変更：<a href="https://www.flat35.com/user/henkou/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.flat35.com/user/henkou/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収700万円の手取りはいくら？賞与の有無・40歳以上の介護保険料で当サイトが試算", href: "/knowledge/take-home-700man/" },
              { name: "エンジニア転職で年収は上がる？下がる？【2026年データ】", href: "/knowledge/salary-change/" },
              { name: "年収ダウン転職の判断軸【下げてでも取るべき時】", href: "/knowledge/salary-down/" },
              { name: "家族持ちエンジニアの転職【相談・年収・転居の判断】", href: "/knowledge/family/" },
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
