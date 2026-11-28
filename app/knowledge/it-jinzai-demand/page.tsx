import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "IT人材の需要｜有効求人倍率と需給試算を公的統計で確かめる【2026年】";
const DESCRIPTION =
  "IT人材の需要を公的統計で確かめました。経済産業省の需給試算は2030年に7.2万人の供給超過から78.7万人の不足まで前提で幅があります。ハローワークの情報処理・通信技術者の有効求人倍率（2025年度1.45倍）と情報通信業の就業者数の推移は当サイト集計です。";
const URL = "/knowledge/it-jinzai-demand/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "sources-overview", label: "IT人材の需要を確かめる3種類の公的データ" },
  { id: "meti", label: "経済産業省の需給試算：前提と9通りの結果" },
  { id: "ratio", label: "ハローワークの有効求人倍率（当サイト集計）" },
  { id: "employment", label: "情報通信業の就業者数の推移（当サイト集計）" },
  { id: "ipa", label: "企業が感じている人材の不足（IPA調査）" },
  { id: "reading", label: "30〜40代の転職での読み方（当サイトの整理）" },
  { id: "related", label: "転職・働き方の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "IT人材は2030年に79万人不足するのですか？",
    a: "経済産業省の委託調査「IT人材需給に関する調査」（2019年3月、みずほ情報総研）の試算のうち、IT需要の伸びが最も高い「高位」シナリオ（年3〜9％）で、生産性の上昇率を年0.7％とした場合の値が78.7万人（約79万人）です。同じ報告書では、需要の伸びを年1％とした場合は16.4万人、生産性の上昇率を年2.4％とした場合は需要の伸びにより7.2万人の供給超過から43.8万人の不足までと試算されています。79万人は前提を置いた試算の上限の値であり、将来を確定した数字ではありません。",
  },
  {
    q: "IT人材の需給試算は最新のものがありますか？",
    a: "本記事で扱っている需給試算は、2019年3月公表の「IT人材需給に関する調査」です。経済産業省が2025年5月に公表した「Society 5.0 時代のデジタル人材育成に関する検討会 報告書」も当サイトで確認しましたが、IT人材の需給を人数で試算し直した値は見当たりませんでした。2019年の試算は2015年の国勢調査と2018年の企業アンケートを起点としているため、公表後の生成AIの普及などは反映されていません。足元の動きは、厚生労働省の一般職業紹介状況や総務省の労働力調査など、毎月・毎年更新される統計で確かめることをおすすめします。",
  },
  {
    q: "情報処理・通信技術者の有効求人倍率はどのくらいですか？",
    a: "厚生労働省「一般職業紹介状況」の職業別の表（パートタイムを含む常用）では、2025年度の平均が1.45倍で、職業計の1.10倍を上回っていました。ただし、2022〜2024年度の1.51〜1.53倍から低下しており、2026年9月は1.33倍でした。2022年度から2025年度にかけて、有効求人数は8.5％増えた一方で、有効求職者数が12.4％増えたことが、低下の主な要因と考えられます（当サイト算出）。",
  },
  {
    q: "転職サイトの求人倍率が10倍を超えるのに、ハローワークは1倍台なのはなぜですか？",
    a: "集計の対象が異なるためです。一般職業紹介状況はハローワークで受け付けた求人と求職者を集計した統計で、民間の転職サイトや人材紹介会社の求人・登録者は含まれません。民間の転職求人倍率は各社の登録者と求人で算出しており、定義が異なるため、数値を直接比べることはできません。民間の指標については「エンジニア転職は何月がベスト？」の記事で扱っています。",
  },
  {
    q: "情報通信業で働く人は増えていますか？",
    a: "総務省「労働力調査」の年平均では、情報通信業の就業者数は2015年の210万人から2025年の302万人へ、10年で92万人（43.8％）増えました。同じ期間の就業者総数の増加率は6.7％で、就業者全体に占める割合は3.28％から4.42％に上がっています（当サイト算出）。なお、情報通信業には放送・新聞・出版などの業種も含まれ、ITの仕事をしている人の数そのものではありません。",
  },
  {
    q: "IT人材の需要が高いなら、30代・40代でも転職しやすいですか？",
    a: "公的統計から言えるのは、IT分野全体で求人が求職者を上回る状態が続いていることまでです。経済産業省の試算では、AIやIoTなどの先端領域の人材が不足する一方、従来型のIT人材は供給が需要を上回る可能性も示されています。経験してきた技術や職種によって状況は異なるため、全体の数字だけで転職のしやすさを判断せず、応募先の職種の求人内容を個別にご確認ください。",
  },
];

const metiMatrixRows = [
  { prod: "0.7％（2010年代の情報通信業の平均）", low: "16.4万人の不足", mid: "44.9万人の不足", high: "78.7万人の不足" },
  { prod: "2.4％（1995年以降の情報通信業の平均）", low: "7.2万人の供給超過", mid: "16.1万人の不足", high: "43.8万人の不足" },
  { prod: "需給ギャップが0になる上昇率", low: "1.84％", mid: "3.54％", high: "5.23％" },
];

const metiTrendRows = [
  { name: "低位（需要の伸び1％）", y2018: "22.0万人", y2020: "19.9万人", y2025: "16.8万人", y2030: "16.4万人" },
  { name: "中位（需要の伸び約2〜5％）", y2018: "22.0万人", y2020: "30.4万人", y2025: "36.4万人", y2030: "44.9万人" },
  { name: "高位（需要の伸び約3〜9％）", y2018: "22.0万人", y2020: "41.2万人", y2025: "58.4万人", y2030: "78.7万人" },
];

const ratioFyRows = [
  { fy: "2022年度", openings: "48,641", seekers: "32,273", it: "1.51倍", all: "1.19倍", diff: "1.27" },
  { fy: "2023年度", openings: "51,841", seekers: "33,844", it: "1.53倍", all: "1.17倍", diff: "1.31" },
  { fy: "2024年度", openings: "53,551", seekers: "35,067", it: "1.53倍", all: "1.14倍", diff: "1.34" },
  { fy: "2025年度", openings: "52,799", seekers: "36,290", it: "1.45倍", all: "1.10倍", diff: "1.32" },
];

const ratioSepRows = [
  { ym: "2022年9月", openings: "47,913", seekers: "32,186", it: "1.49倍", all: "1.20倍" },
  { ym: "2023年9月", openings: "51,591", seekers: "34,028", it: "1.52倍", all: "1.18倍" },
  { ym: "2024年9月", openings: "53,101", seekers: "35,036", it: "1.52倍", all: "1.14倍" },
  { ym: "2025年9月", openings: "51,802", seekers: "36,746", it: "1.41倍", all: "1.10倍" },
  { ym: "2026年9月", openings: "51,575", seekers: "38,766", it: "1.33倍", all: "1.08倍" },
];

const employmentRows = [
  { year: "2013年", ict: "192", total: "6,326", share: "3.04％" },
  { year: "2015年", ict: "210", total: "6,402", share: "3.28％" },
  { year: "2018年", ict: "221", total: "6,682", share: "3.31％" },
  { year: "2019年", ict: "230", total: "6,750", share: "3.41％" },
  { year: "2020年", ict: "241", total: "6,710", share: "3.59％" },
  { year: "2021年", ict: "258", total: "6,713", share: "3.84％" },
  { year: "2022年", ict: "272", total: "6,723", share: "4.05％" },
  { year: "2023年", ict: "278", total: "6,747", share: "4.12％" },
  { year: "2024年", ict: "292", total: "6,781", share: "4.31％" },
  { year: "2025年", ict: "302", total: "6,828", share: "4.42％" },
];

const overviewRows = [
  { src: "経済産業省「IT人材需給に関する調査」（2019年3月）", what: "2030年までのIT人材の需要と供給の差（試算）", note: "前提により結果の幅が大きい。2018年時点が起点" },
  { src: "厚生労働省「一般職業紹介状況」（毎月）", what: "ハローワークの職業別の求人数・求職者数・求人倍率", note: "民間の転職サービスは含まない" },
  { src: "総務省「労働力調査」（毎月・年平均）", what: "産業別の就業者数（実際に働いている人の数）", note: "情報通信業にはIT以外の業種も含む" },
  { src: "IPA「DX動向2025」「DX動向2026」", what: "企業がDX推進人材の不足をどう感じているか", note: "企業アンケートの回答の割合" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function ItJinzaiDemandPage() {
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
          { name: "IT人材の需要" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          IT人材の需要｜有効求人倍率と需給試算を公的統計で確かめる
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】IT人材の需要は高いのか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>公的統計では、IT分野の求人が求職者を上回る状態が続いています。ただし、ハローワークの有効求人倍率は2025年度に低下しており、将来の不足数の試算も前提によって大きく変わります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・有効求人倍率：情報処理・通信技術者は2025年度平均1.45倍で、職業計（1.10倍）を上回りました。2022〜2024年度の1.51〜1.53倍からは低下し、2026年9月は1.33倍です（厚生労働省の公表値から当サイト集計）</li>
              <li>・低下の要因：2022年度から2025年度に、有効求人数は8.5％増えた一方で、有効求職者数が12.4％増えました（当サイト算出）</li>
              <li>・就業者数：情報通信業で働く人は2015年の210万人から2025年の302万人へ43.8％増えました（総務省「労働力調査」から当サイト算出）</li>
              <li>・将来の試算：経済産業省の委託調査（2019年3月）では、2030年の需給ギャップは前提により「7.2万人の供給超過」から「78.7万人の不足」まで幅があります。よく引用される約79万人は、需要の伸びが最も高い場合の値です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「IT人材は不足している」という説明は多く見られますが、その根拠となる数字の多くは、前提を置いた将来の試算です。本記事では、経済産業省の需給試算の前提とシナリオの幅を報告書の本文で確認し、あわせて厚生労働省の一般職業紹介状況と総務省の労働力調査から、足元の求人倍率と就業者数を当サイトで集計しました。IPAの企業調査による人材の不足感もご紹介します。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["経済産業省「IT人材需給に関する調査」（2019年3月）・「デジタル人材育成に関する検討会 報告書」（2025年5月）", "厚生労働省「一般職業紹介状況」長期時系列表 第21表（e-Stat）", "総務省「労働力調査」長期時系列表5（e-Stat）", "IPA「DX動向2025」「DX動向2026」"]}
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

        <section id="sources-overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT人材の需要を確かめる3種類の公的データ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「IT人材の需要」を示す公的なデータは、将来の試算、求人と求職の統計、働いている人の数の統計に分けられます。それぞれ測っているものが異なるため、当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料</th>
                  <th className={th}>測っているもの</th>
                  <th className={th}>読むときの注意</th>
                </tr>
              </thead>
              <tbody>
                {overviewRows.map((r) => (
                  <tr key={r.src}>
                    <td className={td}>{r.src}</td>
                    <td className={td}>{r.what}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">整理は当サイトによるものです。各資料の確認日は2026年11月29日です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            試算は「この前提ならこうなる」という見通しで、求人倍率と就業者数は実際に集計された値です。不足の有無を判断する際は、試算の数字だけでなく、実績の統計がどう動いているかをあわせて確かめることが大切です。
          </p>
        </section>

        <section id="meti" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">経済産業省の需給試算：前提と9通りの結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省の委託事業として、みずほ情報総研株式会社が2019年3月にまとめた「IT人材需給に関する調査」は、2030年までのIT人材の需要と供給の差（需給ギャップ）を試算しています。報告書の本文で確認した主な前提は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>対象とするIT人材</strong>：2015年国勢調査で「システムコンサルタント・設計者」「ソフトウェア作成者」「その他の情報処理・通信技術者」と回答した人です。主にIT企業と、ユーザー企業の情報システム部門などの人材に当たります。事業部門でITを活用する人材は、直接の対象とされていません</li>
            <li><strong>供給</strong>：国勢調査の人数を起点に、学校基本調査の新卒就職者数と、離職・入職による増減を年ごとに計算しています。2030年の供給は113.3万人（2018年から10.2万人増）と試算されています</li>
            <li><strong>需要</strong>：2018年時点の不足数22万人（IPAの企業アンケートから算出）と供給数を合わせた値を起点に、IT需要の伸びと生産性の上昇率から計算しています</li>
            <li><strong>IT需要の伸び（3通り）</strong>：低位は年1％（経済成長に準拠）、高位は約3〜9％（IPA企業アンケートの回答にもとづく）、中位はその中間の約2〜5％です</li>
            <li><strong>生産性の上昇率（3通り）</strong>：年0.7％（2010年以降の情報通信業の平均）、年2.4％（1995年以降の平均）、2030年の需給ギャップが0になる上昇率です</li>
          </ul>
          <p className="text-xs text-slate-500 mb-6">出典：経済産業省「IT人材需給に関する調査 調査報告書」（2019年3月、みずほ情報総研）第3章1.1〜1.4.1（p.6〜14）、表3-1・表3-2。</p>

          <h3 className="font-bold text-slate-800 mb-2">2030年の需給ギャップ（9通りの組み合わせ）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>生産性の上昇率（年率）</th>
                  <th className={th}>需要の伸び 低位（1％）</th>
                  <th className={th}>中位（約2〜5％）</th>
                  <th className={th}>高位（約3〜9％）</th>
                </tr>
              </thead>
              <tbody>
                {metiMatrixRows.map((r) => (
                  <tr key={r.prod}>
                    <td className={td}>{r.prod}</td>
                    <td className={td}>{r.low}</td>
                    <td className={td}>{r.mid}</td>
                    <td className={td}>{r.high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同報告書 表3-5「2030年のIT人材の需要と供給の差（需給ギャップ）」（p.17）。最下段は、需給ギャップを0にするために必要な生産性の上昇率です。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">生産性の上昇率を0.7％とした場合の推移</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>IT需要の伸び</th>
                  <th className={`${th} text-right`}>2018年</th>
                  <th className={`${th} text-right`}>2020年</th>
                  <th className={`${th} text-right`}>2025年</th>
                  <th className={`${th} text-right`}>2030年</th>
                </tr>
              </thead>
              <tbody>
                {metiTrendRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} text-right`}>{r.y2018}</td>
                    <td className={`${td} text-right`}>{r.y2020}</td>
                    <td className={`${td} text-right`}>{r.y2025}</td>
                    <td className={`${td} text-right`}>{r.y2030}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同報告書 表3-6「IT人材の需要と供給の差（需給ギャップ）の推移」（p.18）のうち、生産性の上昇率0.7％の3行を抜き出しました。値はいずれも需要が供給を上回る（不足する）人数です。</p>

          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            報告書は、生産性の上昇率0.7％を「標準的な条件」としたうえで、需要の伸びにより2030年の不足は16.4万〜78.7万人になると説明しています。一方で、生産性が年2.4％で上昇し、需要の伸びが年1％にとどまる場合は、供給が需要を7.2万人上回る結果になっています。よく引用される「最大約79万人」は、9通りのうち不足が最も大きくなる組み合わせの値です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ報告書は、IT人材を「先端IT人材」（AI・IoT・ビッグデータなどに対応する人材）と「従来型IT人材」に分けた試算も行っています。需要の伸びを中位、生産性の上昇率を0.7％、従来型から先端への転換（リスキル）率を年1.0％とした場合、2030年に先端IT人材は54.5万人不足する一方、従来型IT人材は需要を9.7万人上回ると試算されています。報告書は、従来型の人材で先端の人材を代替することは難しいとして、必要な人材を確保するには単に人数を増やすのではなく、生産性の向上と先端技術に対応した人材の育成が重要だとまとめています。なお、報告書自身も、この区分による試算は必要な仮定や条件が増えるため、確からしさの点でさまざまな課題があると述べています。
          </p>
          <p className="text-xs text-slate-500 mb-4">出典：同報告書「はじめに」、第3章2.1（先端IT人材・従来型IT人材の試算の対象）・2.4.2（試算結果概要）。</p>
          <p className="text-slate-600 leading-relaxed">
            この試算は2015年の国勢調査と2018年の企業アンケートを起点としています。報告書には、今後の外国人IT人材の増減は考慮しておらず、海外でオフショアリングなどに従事する人材も試算の対象に含まない、と明記されています。公表後の生成AIの普及なども反映されていないため、2030年の数字は「前提によって大きく変わる見通しの1つ」として受け止めることが適切です（当サイトの見方）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            供給を増やす側の政策として、経済産業省の「Society 5.0 時代のデジタル人材育成に関する検討会 報告書」（2025年5月）は、政府がデジタル田園都市国家構想で2022年度から2026年度の5年間に230万人のデジタル人材を育成する目標を掲げていると説明しています。2023年度は目標の約35万人に対して約51万人を育成し、2024年度は上半期だけで目標約48万人の約92％に当たる約44万人を育成したとされています。ここでの「育成」の人数は、IT職として働く人の増加数とは異なる点にご注意ください。
          </p>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省「Society 5.0 時代のデジタル人材育成に関する検討会 報告書」（令和7年5月）1.2.1（p.12）。</p>
        </section>

        <section id="ratio" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハローワークの有効求人倍率（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「一般職業紹介状況」は、ハローワークで受け付けた求人数と求職者数を職業別に公表しています。e-Statの長期時系列表「第21表 職業別労働市場関係指標（実数）」から、「情報処理・通信技術者」と「職業計」の年度平均の値を抜き出し、職業計との比を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年度</th>
                  <th className={`${th} text-right`}>有効求人数（情報処理・通信技術者）</th>
                  <th className={`${th} text-right`}>有効求職者数（同）</th>
                  <th className={`${th} text-right`}>有効求人倍率（同）</th>
                  <th className={`${th} text-right`}>有効求人倍率（職業計）</th>
                  <th className={`${th} text-right`}>職業計との比（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {ratioFyRows.map((r) => (
                  <tr key={r.fy}>
                    <td className={td}>{r.fy}</td>
                    <td className={`${td} text-right`}>{r.openings}</td>
                    <td className={`${td} text-right`}>{r.seekers}</td>
                    <td className={`${td} text-right`}>{r.it}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「一般職業紹介状況（職業安定業務統計）」長期時系列表 第21表-2（有効求人）・第21表-4（有効求職）・第21表-7（有効求人倍率）、パートタイムを含む常用、実数（原数値）、2026年10月30日公開。集計方法：表の年度の列（月平均）を転記し、職業計との比は「情報処理・通信技術者の倍率÷職業計の倍率」で算出しました（2026年11月29日、当サイト実施）。</p>

          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            情報処理・通信技術者の有効求人倍率は、4年度とも職業計の1.27〜1.34倍の水準にあり、IT分野の求人が求職者を上回る状態が続いています。一方で、2025年度は1.45倍と、前年度の1.53倍から低下しました。2022年度から2025年度にかけて、有効求人数は8.5％増えましたが、有効求職者数はそれを上回る12.4％増となっています。2025年度だけを前年度と比べると、有効求人数は1.4％減り、有効求職者数は3.5％増えました（いずれも当サイト算出）。4年間で見ると、求人の減少よりも、ハローワークでIT職を希望する人の増加が倍率を押し下げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            季節による変動の影響を避けるため、毎年9月の値も並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年月</th>
                  <th className={`${th} text-right`}>有効求人数</th>
                  <th className={`${th} text-right`}>有効求職者数</th>
                  <th className={`${th} text-right`}>有効求人倍率</th>
                  <th className={`${th} text-right`}>職業計</th>
                </tr>
              </thead>
              <tbody>
                {ratioSepRows.map((r) => (
                  <tr key={r.ym}>
                    <td className={td}>{r.ym}</td>
                    <td className={`${td} text-right`}>{r.openings}</td>
                    <td className={`${td} text-right`}>{r.seekers}</td>
                    <td className={`${td} text-right`}>{r.it}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上（第21表-2・-4・-7の各年9月の列）。求人数・求職者数・倍率は情報処理・通信技術者の値、右端は職業計の有効求人倍率です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            9月どうしで比べると、2022年から2026年にかけて有効求人数は7.6％増え、有効求職者数は20.4％増えました（当サイト算出）。同じ期間に職業計の有効求人数は10.0％減っており、全体の求人が減るなかでIT職の求人は増えています。ただし、求職者の増え方が大きいため、倍率は1.49倍から1.33倍に下がっています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この統計には、次の注意点があります。第一に、ハローワークの求人・求職だけを集計しており、民間の転職サイトや人材紹介会社の求人は含まれません。第二に、職業の区分は2023年4月分から日本標準職業分類（平成21年改定）に変わっており、長期時系列表では2022年4月分以降をこの分類で遡って集計しています。そのため、本記事では2022年度以降の値だけを使っています。第三に、パートタイムを除く常用では、2025年度の情報処理・通信技術者の有効求人倍率は1.62倍（職業計1.19倍）と、パートタイムを含む場合より高くなります。民間の転職サービスの求人倍率については、<Link href="/knowledge/best-timing/" className="text-blue-600 hover:underline">エンジニア転職は何月がベスト？</Link>でご紹介しています。
          </p>
        </section>

        <section id="employment" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業の就業者数の推移（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の労働力調査（基本集計）の長期時系列表5から、情報通信業の就業者数（年平均）を抜き出し、就業者総数に占める割合を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年</th>
                  <th className={`${th} text-right`}>情報通信業の就業者数（万人）</th>
                  <th className={`${th} text-right`}>就業者総数（万人）</th>
                  <th className={`${th} text-right`}>情報通信業の割合（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {employmentRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={`${td} text-right`}>{r.ict}</td>
                    <td className={`${td} text-right`}>{r.total}</td>
                    <td className={`${td} text-right`}>{r.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：総務省統計局「労働力調査」基本集計 長期時系列表5(1)「産業（第12・13回改定分類）別就業者数－全国」（e-Stat、2026年1月30日公開）。2015〜2021年は、2020年国勢調査基準の人口に合わせた時系列接続用の値です。割合は「情報通信業÷総数」で算出しました（2026年11月29日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報通信業の就業者数は、2015年の210万人から2025年の302万人へ、10年で92万人（43.8％）増えました。同じ期間の就業者総数の増加は6.7％で、就業者全体に占める情報通信業の割合は3.28％から4.42％に上がっています。2020年以降も毎年増えており、働く人の数で見ても、IT分野は人が集まり続けている産業だと言えます。ただし、情報通信業には放送業・新聞業・出版業なども含まれ、反対にユーザー企業の情報システム部門で働く人は含まれないため、この数字はIT人材の人数そのものではありません。業界の労働時間や離職率については、<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界の労働条件を公的統計で他業種と比べた記事</Link>でご説明しています。
          </p>
        </section>

        <section id="ipa" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業が感じている人材の不足（IPA調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            独立行政法人情報処理推進機構（IPA）は、DXに取り組む企業に、DXを推進する人材の「量」が足りているかを毎年尋ねています。人数の統計ではなく、企業の回答の割合です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>「DX動向2026」（2026年4月中旬〜6月中旬に調査、報告書では2025年度と表記）では、「やや不足している」「大幅に不足している」の合計が85.5％でした</li>
            <li>このうち「大幅に不足している」は50.1％で、2023年度の62.1％、2024年度の58.5％から下がっています。報告書は、従業員規模別に見ても全ての規模で「大幅に不足している」が減り、「量」の人材不足に一服感がみられるとしています</li>
            <li>「DX動向2025」（2025年2月上旬〜3月下旬に調査）の日米独比較では、日本は不足の合計が85.1％だった一方、「やや過剰である」「過不足はない」の合計は米国73.6％、ドイツ52.5％でした</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：IPA「DX動向2026」4.2（図表4-1・4-2、p.54〜55）、IPA「DX動向2025」3.2（図表3-1、p.50）。対象は、DXに全社または部門単位で取り組んでいると回答した企業です。</p>
          <p className="text-slate-600 leading-relaxed">
            企業の不足感は依然として高い水準にありますが、「大幅に不足」の割合は2年続けて下がっています。ハローワークの有効求人倍率が2025年度に低下した動きと、方向はそろっています。IT部門の人員の見通しや内製化の状況は、<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SEとは</Link>で、DXそのものの定義と企業の取組状況は<Link href="/knowledge/dx/" className="text-blue-600 hover:underline">DXとは</Link>で扱っています。
          </p>
        </section>

        <section id="reading" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30〜40代の転職での読み方（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの統計から、転職を考える方が押さえておきたい点を当サイトで整理しました。いずれも統計から読み取れる範囲の目安であり、個別の転職の結果を示すものではありません。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>「不足」は続いているが、強まってはいない</strong>：有効求人倍率は職業計を上回っていますが、2025年度は低下し、企業の「大幅に不足」の回答も減っています。「どこでも採用される」という前提で動くのではなく、応募先ごとに条件を確かめることが大切です</li>
            <li><strong>IT職を目指す人が増えている</strong>：ハローワークの有効求職者数は2022年9月から2026年9月に20.4％増えました。未経験からの転職や職種転換では、競争する相手が増えていると考えられます</li>
            <li><strong>不足するのは主に先端領域</strong>：経済産業省の試算では、先端IT人材が不足する一方で、従来型のIT人材は供給が需要を上回る可能性が示されています。これまでの経験に加えて、新しい技術への学び直しをどう示すかが、転職での評価に関わります</li>
            <li><strong>79万人という数字だけで判断しない</strong>：試算の上限値であり、生産性の上昇率が年2.4％なら同じ需要の伸びでも43.8万人に縮まります。数字を引用する求人広告や記事を読む際は、前提を確認することをおすすめします</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            学び直しの進め方は<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリングとは</Link>で、先端領域の職種は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニア</Link>や<Link href="/knowledge/data-scientist/" className="text-blue-600 hover:underline">データサイエンティスト</Link>の記事でご説明しています。ご自身の経験がどの程度評価されるかの考え方は、<Link href="/knowledge/market-value/" className="text-blue-600 hover:underline">エンジニアの市場価値</Link>をご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・働き方の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事はIT人材の需要と供給を公的統計で確かめることに絞ってご説明しました。近いテーマは次の記事で扱っており、それぞれ目的が異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>IT業界の労働時間・残業・離職率：<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link></li>
            <li>IT人材の所属と内製化・IT部門の人員見通し：<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SEとは</Link></li>
            <li>民間の転職求人倍率と応募の時期：<Link href="/knowledge/best-timing/" className="text-blue-600 hover:underline">エンジニア転職は何月がベスト？</Link></li>
            <li>IT職種の全体像：<Link href="/knowledge/it-engineer-types/" className="text-blue-600 hover:underline">ITエンジニアの種類一覧</Link></li>
            <li>40代の転職の実情：<Link href="/knowledge/40s-reality/" className="text-blue-600 hover:underline">40代エンジニア転職のリアル</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>経済産業省「デジタル人材の育成」：https://www.meti.go.jp/policy/it_policy/jinzai/index.html</li>
            <li>経済産業省「Society 5.0 時代のデジタル人材育成に関する検討会 報告書」（令和7年5月）：https://www.meti.go.jp/policy/it_policy/jinzai/dxjinzaireport_202505.pdf</li>
            <li>経済産業省「IT人材需給に関する調査 調査報告書」（2019年3月、みずほ情報総研株式会社）：https://www.meti.go.jp/policy/it_policy/jinzai/houkokusyo.pdf</li>
            <li>厚生労働省「一般職業紹介状況（職業安定業務統計）」長期時系列表 第21表 職業別労働市場関係指標（実数）（平成21年改定）（令和4年4月～）（e-Stat、2026年10月30日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040519001</li>
            <li>厚生労働省「令和５年４月以降の職業分類について」（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040519008</li>
            <li>総務省統計局「労働力調査」基本集計 長期時系列表5(1) 産業別就業者数（e-Stat、2026年1月30日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000001082692</li>
            <li>IPA「DX動向2026」：https://www.ipa.go.jp/digital/chousa/dx-trend/rcu1hd0000017uk8-att/dx-trend-2026.pdf</li>
            <li>IPA「DX動向2025」：https://www.ipa.go.jp/digital/chousa/dx-trend/tbl5kb0000001mn2-att/dx-trend-2025.pdf</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT業界はブラックか｜労働条件を公的統計で比べる", href: "/knowledge/it-industry-working-conditions/" },
              { name: "社内SEとは", href: "/knowledge/shanai-se/" },
              { name: "エンジニア転職は何月がベスト？", href: "/knowledge/best-timing/" },
              { name: "リスキリングとは", href: "/knowledge/reskilling/" },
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
