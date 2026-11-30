import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SEのやりがい｜転職者の仕事内容への満足度を公的調査で16産業と比べる【2026年】";
const DESCRIPTION =
  "SEのやりがいを、厚生労働省「令和7年転職者実態調査」の満足度の表から確かめました。情報通信業の転職者が仕事内容・職種に満足している割合と、16産業の中での順位を当サイトで集計し、満足度が低い項目もあわせてご説明します。";
const URL = "/knowledge/se-yarigai/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "survey", label: "使った調査と読み方の注意" },
  { id: "industry", label: "情報通信業の転職者の満足度（11項目・16産業中の順位）" },
  { id: "occupation", label: "職種別に見た満足度" },
  { id: "low", label: "満足度が低い項目と、やりがいを感じにくい場面" },
  { id: "check", label: "やりがいのある職場か確かめる方法" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SEはやりがいのある仕事ですか？",
    a: "公的な調査で「やりがい」そのものを職種別に尋ねた統計は、当サイトの確認範囲では見当たりませんでした。近い指標として、厚生労働省「令和7年転職者実態調査」の「仕事内容・職種」への満足度を見ると、情報通信業の転職者は「満足」「やや満足」の合計が78.9％で、16産業の中で最も高い値でした（産業計は68.7％、当サイト集計）。転職した人の回答ではありますが、仕事の内容に満足している人の割合は他業種より高いといえます。",
  },
  {
    q: "SEのやりがいは何から生まれますか？",
    a: "調査では、やりがいを感じる理由までは集計されていません。同じ調査で情報通信業の転職者の満足度が産業計を大きく上回ったのは、仕事内容・職種（78.9％）、労働時間・休日・休暇（86.4％）、役職（59.4％）、人間関係（73.2％）などでした。どの要素にやりがいを感じるかは人によって異なるため、応募先ではご自身が重視する要素を具体的に確認することをおすすめします。",
  },
  {
    q: "SEが満足していない点はありますか？",
    a: "令和7年転職者実態調査では、情報通信業の転職者のうち「通勤の便」に満足している割合は61.5％で、産業計（70.0％）を下回り、16産業中15番目でした。「会社の将来性」は58.6％で、産業計（49.1％）より高いものの、「不満」「やや不満」の合計は15.2％と産業計（13.8％）を上回っています。",
  },
  {
    q: "この調査の数字はSE全体の満足度ですか？",
    a: "いいえ。調査の対象は、2024年10月1日から2025年9月30日までに雇用された転職者で、転職して1年以内の人の回答です。また「情報通信業」には、SE以外に通信・放送・出版などの事業所で働く人も含まれます。SE全体の満足度ではなく、IT業界に転職した人の満足度の目安としてご覧ください。",
  },
  {
    q: "やりがいを重視して転職するときは、何を確認すればよいですか？",
    a: "当サイトでは、担当する工程（要件定義・設計・開発・運用など）、顧客や利用者との距離、裁量の範囲、評価の基準の4点を、求人票と面接で確認することをおすすめしています。統計は業界全体の傾向であり、個々の職場のやりがいは分からないためです。",
  },
];

const industryRows = [
  { item: "仕事内容・職種", it: "78.9", all: "68.7", rank: "1位", itDi: "72.1", allDi: "57.8" },
  { item: "労働時間・休日・休暇", it: "86.4", all: "65.6", rank: "1位", itDi: "81.9", allDi: "47.9" },
  { item: "役職", it: "59.4", all: "39.7", rank: "1位", itDi: "51.0", allDi: "32.6" },
  { item: "賃金", it: "61.7", all: "49.8", rank: "2位", itDi: "45.8", allDi: "22.2" },
  { item: "安全や衛生等の職場環境", it: "79.9", all: "60.0", rank: "2位", itDi: "74.0", allDi: "48.5" },
  { item: "人間関係", it: "73.2", all: "62.1", rank: "2位", itDi: "65.3", allDi: "48.7" },
  { item: "職業生活全体", it: "68.8", all: "54.7", rank: "2位", itDi: "60.8", allDi: "44.0" },
  { item: "福利厚生", it: "68.3", all: "53.2", rank: "4位", itDi: "59.7", allDi: "38.1" },
  { item: "会社の規模・知名度", it: "64.8", all: "56.5", rank: "4位", itDi: "61.0", allDi: "52.3" },
  { item: "会社の将来性", it: "58.6", all: "49.1", rank: "5位", itDi: "43.4", allDi: "35.3" },
  { item: "通勤の便", it: "61.5", all: "70.0", rank: "15位", itDi: "43.2", allDi: "58.0" },
];

const occupationRows = [
  { job: "事務的な仕事", sat: "75.7", dis: "7.3", di: "68.4" },
  { job: "専門的・技術的な仕事", sat: "70.1", dis: "11.4", di: "58.7", hl: true },
  { job: "サービスの仕事", sat: "69.0", dis: "5.0", di: "64.0" },
  { job: "職種計", sat: "68.7", dis: "10.9", di: "57.8", all: true },
  { job: "管理的な仕事", sat: "65.1", dis: "10.4", di: "54.7" },
  { job: "生産工程の仕事", sat: "59.7", dis: "20.7", di: "39.0" },
  { job: "販売の仕事", sat: "57.7", dis: "21.7", di: "36.0" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

export default function SeYarigaiPage() {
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
          { name: "SEのやりがい" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          SEのやりがい｜転職者の仕事内容への満足度を公的調査で16産業と比べる
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式資料の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SEはやりがいのある仕事か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>「やりがい」を職種別に尋ねた公的統計は見当たりませんが、近い指標である「仕事内容・職種」への満足度では、IT業界（情報通信業）に転職した人の78.9％が「満足」または「やや満足」と回答しており、16産業の中で最も高い値でした（厚生労働省「令和7年転職者実態調査」、当サイト集計）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・産業計は68.7％で、情報通信業は10.2ポイント上回っています。「不満」「やや不満」の合計は6.8％で、産業計（10.9％）より低い値です</li>
              <li>・満足度を調べた11項目のうち10項目で、情報通信業は産業計を上回りました。下回ったのは「通勤の便」だけです</li>
              <li>・対象は転職して1年以内の人で、情報通信業にはSE以外の職種も含まれます。SE全体の評価ではなく、目安としてご覧ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          SEのやりがいは、個人の体験談をもとに語られることが多いテーマです。本記事では、体験談ではなく、厚生労働省が実施した「令和7年転職者実態調査」の個人調査の統計表（e-Stat 第31表）を使い、IT業界に転職した人が現在の職場のどの点に満足しているかを、他の産業と同じ基準で比べました。各産業の値を並べた順位は、当サイトで集計したものです。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["厚生労働省「令和7年転職者実態調査の概況」（2026年9月25日公表）", "e-Stat 令和7年転職者実態調査（個人票）第31表「現在の職場での満足度項目、…満足度別転職者割合及び満足度D.I.」"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">使った調査と読み方の注意</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「令和7年転職者実態調査」は、厚生労働省が転職者を受け入れた事業所と転職者本人の両方を対象に行った調査です。個人調査は7,310人の有効回答を集計しています（2025年10月1日現在の状況）。ここでいう転職者は、2024年10月1日から2025年9月30日までに雇用された一般労働者のうち、雇用される前の1年間に他企業に雇用された経験のある人を指します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人調査では、現在の職場について「仕事内容・職種」「賃金」「人間関係」など11の項目ごとに、「満足」「やや満足」「どちらでもない」「やや不満」「不満」の5段階で尋ねています。本記事では「満足」と「やや満足」の合計を「満足の割合」と呼びます。満足度D.I.は、満足の割合から「不満」「やや不満」の合計を引いた値（ポイント）です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            読み方の注意が3点あります。第一に、調査は「やりがい」という言葉では尋ねていません。本記事では、仕事そのものへの評価にあたる「仕事内容・職種」への満足度を、やりがいに最も近い指標として扱っています（当サイトの整理）。第二に、回答者は転職して1年以内の人で、転職先を自ら選んだ直後の評価です。第三に、「情報通信業」は日本標準産業分類の大分類で、ソフトウェア業・情報処理サービス業のほか、通信業・放送業・出版業なども含みます。
          </p>
        </section>

        <section id="industry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業の転職者の満足度（11項目・16産業中の順位）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            第31表から、性別計の情報通信業と産業計の値を11項目すべて取り出しました。順位は、日本標準産業分類の大分類16産業の「満足の割合」を当サイトで並べたものです（製造業の内訳など、表に含まれる小区分は数えていません）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>満足度の項目</th>
                  <th className={thr}>満足の割合 情報通信業</th>
                  <th className={thr}>満足の割合 産業計</th>
                  <th className={th}>16産業中の順位（高い順）</th>
                  <th className={thr}>D.I. 情報通信業</th>
                  <th className={thr}>D.I. 産業計</th>
                </tr>
              </thead>
              <tbody>
                {industryRows.map((r) => (
                  <tr key={r.item} className={r.item === "仕事内容・職種" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.item}</td>
                    <td className={tdr}>{r.it}％</td>
                    <td className={tdr}>{r.all}％</td>
                    <td className={td}>{r.rank}</td>
                    <td className={tdr}>{r.itDi}</td>
                    <td className={tdr}>{r.allDi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Stat 令和7年転職者実態調査（個人票）第31表（全転職者＝100とした構成比、性別計）。満足の割合は「満足」「やや満足」の合計、D.I.は満足の割合から「不満」「やや不満」の合計を引いた値（ポイント）で、いずれも表の値です。順位と並べ替えは当サイトによるものです（2026年11月30日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            「仕事内容・職種」の満足の割合は78.9％で、16産業の中で最も高い値でした。2番目は電気・ガス・熱供給・水道業（76.3％）、3番目は建設業（76.2％）です。D.I.で見ると、建設業（73.6ポイント）が情報通信業（72.1ポイント）をわずかに上回り、情報通信業は2番目になります。建設業は「不満」「やや不満」の合計が2.6％と小さいためです。
          </p>
          <p className="text-slate-600 leading-relaxed">
            「職業生活全体」でも、情報通信業の満足の割合は68.8％で、電気・ガス・熱供給・水道業（78.1％）に次ぐ2番目でした。11項目のうち10項目で産業計を上回っており、IT業界に転職した人は、仕事の内容だけでなく働く条件全般を比較的高く評価している結果です。
          </p>
        </section>

        <section id="occupation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種別に見た満足度</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ第31表には、現在の勤め先での職種別の値も掲載されています。SE・プログラマーは「専門的・技術的な仕事」に含まれますが、この区分には医師、看護師、教員、デザイナーなども含まれます。「仕事内容・職種」への満足度を、主な職種で並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>現在の勤め先での職種</th>
                  <th className={thr}>満足の割合</th>
                  <th className={thr}>不満の割合</th>
                  <th className={thr}>D.I.</th>
                </tr>
              </thead>
              <tbody>
                {occupationRows.map((r) => (
                  <tr key={r.job} className={r.hl ? "bg-petrol-soft font-medium" : r.all ? "bg-slate-50" : ""}>
                    <td className={td}>{r.job}</td>
                    <td className={tdr}>{r.sat}％</td>
                    <td className={tdr}>{r.dis}％</td>
                    <td className={tdr}>{r.di}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Stat 令和7年転職者実態調査（個人票）第31表「仕事内容・職種」、性別計・現在の勤め先での職種別。不満の割合は「不満」「やや不満」の合計です。保安、輸送・機械運転、建設・採掘、運搬・清掃・包装等の職種は表から省き、満足の割合の高い順に当サイトで並べました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            職種で見ると、専門的・技術的な仕事の満足の割合は70.1％で、職種計（68.7％）を1.4ポイント上回る程度でした。産業で見た情報通信業（78.9％）との差が大きいことから、IT業界の満足度の高さは、職種よりも業界の働く環境による部分が大きい可能性があります（当サイトの推測で、調査はこの点を検証していません）。
          </p>
        </section>

        <section id="low" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">満足度が低い項目と、やりがいを感じにくい場面</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業の転職者が産業計より低い評価をした項目は「通勤の便」でした。満足の割合は61.5％で産業計（70.0％）を8.5ポイント下回り、16産業中15番目でした。「不満」「やや不満」の合計は18.3％で、産業計（12.0％）より高い値です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「会社の将来性」は、満足の割合こそ58.6％と産業計（49.1％）を上回りますが、「不満」「やや不満」の合計は15.2％で、産業計（13.8％）より高い値です。評価が分かれやすい項目といえます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            満足の割合が高い業界でも、仕事内容に「不満」「やや不満」と答えた人は6.8％います。業界の平均で判断せず、担当する工程や案件の受注構造を確かめることが大切です。働く条件の負荷については<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link>、心身の不調の統計は<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">やりがいのある職場か確かめる方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            統計からは業界全体の傾向は分かりますが、個々の職場でやりがいを感じられるかは分かりません。当サイトでは、応募の段階で次の4点を確認することをおすすめしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>確認する点</th>
                  <th className={th}>確認する場所・質問の例</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>担当する工程</td><td className={td}>求人票の「仕事内容」の欄。面接で「入社後に担当する工程はどこからどこまでですか」と確認します</td></tr>
                <tr><td className={td}>顧客や利用者との距離</td><td className={td}>自社サービスか受託開発か、元請か下請か。面接で「利用者や発注者の声を直接聞く機会はありますか」と確認します</td></tr>
                <tr><td className={td}>裁量の範囲</td><td className={td}>技術選定や設計を誰が決めるか。面接で「直近のプロジェクトで技術選定はどなたが行いましたか」と確認します</td></tr>
                <tr><td className={td}>評価の基準</td><td className={td}>評価制度と昇格の要件。内定後の面談で、評価項目と評価者を確認します</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。求人票の読み方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>、内定後の確認は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で聞くこと</Link>をご覧ください。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>SEの仕事の範囲と賃金：<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SEの仕事内容</Link></li>
            <li>同じ調査で見た、転職者が勤め先を選んだ理由：<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link></li>
            <li>受託開発と自社開発の働き方の違い：<Link href="/knowledge/ukeoi-vs-jisha/" className="text-blue-600 hover:underline">受託開発と自社開発の違い</Link></li>
            <li>心身の負荷が続いている場合の判断：<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">エンジニアの燃え尽き症候群と転職判断</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年転職者実態調査の概況」：https://www.mhlw.go.jp/toukei/list/6-18c-r07.html</li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第31表 現在の職場での満足度項目、…満足度別転職者割合及び満足度D.I.：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505241</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT業界はブラックか", href: "/knowledge/it-industry-working-conditions/" },
              { name: "SEのメンタルヘルス不調の実態", href: "/knowledge/se-mental-health/" },
              { name: "SEの仕事内容", href: "/knowledge/se/" },
              { name: "志望動機の作り方", href: "/knowledge/motivation-letter/" },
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
