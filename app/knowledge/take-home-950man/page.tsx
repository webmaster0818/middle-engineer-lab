import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "年収950万円の手取りは約677万〜694万円｜賞与・扶養別の計算と手取りが減る境目【2026年】";
const DESCRIPTION =
  "年収950万円の手取りを、令和8年度の保険料率と令和8年分の税制で当サイトが計算しました。年間約677万〜694万円、月あたり約56万〜58万円です。賞与の有無、扶養・共働きによる差、手取りが下がる年収の境目も示します。";
const URL = "/knowledge/take-home-950man/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "result", label: "年収950万円の手取り（賞与の有無・年齢別）" },
  { id: "monthly", label: "毎月の給与から差し引かれる社会保険料" },
  { id: "family", label: "子どもや配偶者を扶養している場合・共働きの場合" },
  { id: "boundary", label: "年収900万〜1000万円の比較と、手取りが下がる境目" },
  { id: "furusato", label: "ふるさと納税で自己負担が2,000円に収まる額の目安" },
  { id: "offer", label: "転職の年収提示で確認する項目" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "年収950万円の手取りはいくらですか？",
    a: "東京都・独身・協会けんぽ加入の場合、当サイトの計算では年間約677万〜694万円です。賞与なしの場合、40歳未満は694万4,924円、40歳以上は689万1,536円です。",
  },
  {
    q: "年収950万円の月の手取りはいくらですか？",
    a: "年間の手取りを12で割ると、賞与なし・40歳未満で約57.9万円、40歳以上で約57.4万円です。賞与がある場合、毎月の給与の手取りはこれより少なくなります。",
  },
  {
    q: "年収950万円の所得税と住民税はいくらですか？",
    a: "40歳未満・賞与なし・扶養なしの場合、所得税（復興特別所得税を含む）は72万5,600円、住民税は59万500円です。課税所得は569万1,000円で、所得税率20％の区分に当たります。",
  },
  {
    q: "年収950万円で配偶者控除は受けられますか？",
    a: "給与収入だけの場合、合計所得金額は755万円で900万円以下のため、配偶者の所得などの条件を満たせば38万円の控除を受けられます（国税庁 No.1191）。",
  },
  {
    q: "年収950万円と1000万円の手取りの差はいくらですか？",
    a: "当サイトの計算では32万9,400円です（40歳未満・賞与なし）。",
  },
];

export default function TakeHome950manPage() {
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
          { name: "年収950万円の手取り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">年収950万円の手取りは約677万〜694万円｜賞与・年齢・扶養別の計算結果</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】年収950万円の手取り額</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身・扶養なしの会社員（協会けんぽ加入）の場合、年収950万円の手取りは年間約677万〜694万円です。賞与なし・40歳未満では694万4,924円で、12で割ると月約57.9万円です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・40歳未満・賞与なしで差し引かれるのは、社会保険料123万8,976円、所得税72万5,600円、住民税59万500円の合計255万5,076円です</li>
              <li>・40歳以上では介護保険料が加わり、賞与なしの手取りは689万1,536円です</li>
              <li>・年収924万円と972万円では、社会保険料の等級が上がり、手取りが年約1万円下がります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の金額は、公表されている料率と税制をもとに当サイトが計算した目安です。勤務先の健康保険組合の料率、住宅ローン控除、生命保険料控除などによって実際の金額は変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ方法で年収900万円と1000万円（賞与なし）を計算し、<Link href="/knowledge/take-home-900man/" className="text-blue-600 hover:underline">年収900万円の手取り</Link>・<Link href="/knowledge/take-home-1000man/" className="text-blue-600 hover:underline">年収1000万円の手取り</Link>に掲載している値と一致することを確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（No.1410・1199・2260・1180・1191・1411）",
            "東京都主税局 個人住民税",
            "総務省 ふるさと納税ポータルサイト",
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

        <section id="conditions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算の前提条件と料率</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">本記事の前提</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">収入</td><td className="border border-slate-200 px-3 py-2">給与収入のみで年収950万円。副業・配当などは含めません</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（いずれも労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険の標準報酬月額</td><td className="border border-slate-200 px-3 py-2">79万円（報酬月額77万円以上81万円未満）。賞与なしの月収は約79.2万円です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）。標準報酬月額は上限の65万円、賞与は1回150万円が上限です</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得控除</td><td className="border border-slate-200 px-3 py-2">195万円（収入850万円超の上限額）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">62万円（合計所得金額655万円超2,350万円以下、令和8年分・令和9年分）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税率</td><td className="border border-slate-200 px-3 py-2">課税所得330万円以上695万円未満は20％、控除額42万7,500円。復興特別所得税2.1％を加算します</td><td className="border border-slate-200 px-3 py-2">国税庁 No.2260</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">所得割10％、基礎控除43万円、均等割と森林環境税で5,000円（東京都特別区）</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="result" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収950万円の手取り（賞与の有無・年齢別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与の配分は、賞与なし（年収を12等分）、月約63.3万円と賞与95万円が年2回、月50万円と賞与175万円が年2回の3通りで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（年額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与なし 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">賞与95万円×2 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">賞与95万円×2 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">1,238,976</td><td className="border border-slate-200 px-3 py-2 text-right">1,315,764</td><td className="border border-slate-200 px-3 py-2 text-right">1,372,848</td><td className="border border-slate-200 px-3 py-2 text-right">1,448,502</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税</td><td className="border border-slate-200 px-3 py-2 text-right">725,600</td><td className="border border-slate-200 px-3 py-2 text-right">709,900</td><td className="border border-slate-200 px-3 py-2 text-right">698,200</td><td className="border border-slate-200 px-3 py-2 text-right">682,700</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">590,500</td><td className="border border-slate-200 px-3 py-2 text-right">582,800</td><td className="border border-slate-200 px-3 py-2 text-right">577,100</td><td className="border border-slate-200 px-3 py-2 text-right">569,500</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">6,944,924</td><td className="border border-slate-200 px-3 py-2 text-right">6,891,536</td><td className="border border-slate-200 px-3 py-2 text-right">6,851,852</td><td className="border border-slate-200 px-3 py-2 text-right">6,799,298</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">73.1％</td><td className="border border-slate-200 px-3 py-2 text-right">72.5％</td><td className="border border-slate-200 px-3 py-2 text-right">72.1％</td><td className="border border-slate-200 px-3 py-2 text-right">71.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12で割った額</td><td className="border border-slate-200 px-3 py-2 text-right">約57.9万円</td><td className="border border-slate-200 px-3 py-2 text-right">約57.4万円</td><td className="border border-slate-200 px-3 py-2 text-right">約57.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">約56.7万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月29日、Pythonで計算）。月50万円と賞与175万円×2回の場合の手取りは、40歳未満が686万7,802円、40歳以上が681万4,352円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与125万円が年2回（月約58.3万円）の場合は、40歳以上の手取りが677万4,210円で、計算した中で最も少なくなりました。月給の厚生年金保険料は標準報酬月額65万円で頭打ちになるのに対し、賞与には1回150万円まで別に保険料がかかるためです。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">毎月の給与から差し引かれる社会保険料</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">月約79.2万円 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">月約79.2万円 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">38,907</td><td className="border border-slate-200 px-3 py-2 text-right">45,306</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">908</td><td className="border border-slate-200 px-3 py-2 text-right">908</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td><td className="border border-slate-200 px-3 py-2 text-right">59,475</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">3,958</td><td className="border border-slate-200 px-3 py-2 text-right">3,958</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">103,248</td><td className="border border-slate-200 px-3 py-2 text-right">109,647</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与なしの場合です。このほかに所得税の源泉徴収と住民税が差し引かれます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生年金の標準報酬月額の上限は65万円で、月収79万円でも保険料は上限の5万9,475円です。上限は段階的に引き上げられる予定で、影響は<Link href="/knowledge/net-monthly-75man/" className="text-blue-600 hover:underline">月収75万円の手取り</Link>で計算しています。
          </p>
        </section>

        <section id="family" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">子どもや配偶者を扶養している場合・共働きの場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収850万円を超え、23歳未満の扶養親族がいる場合は、給与所得から所得金額調整控除が差し引かれます（国税庁 No.1411）。年収950万円の控除額は（950万円−850万円）×10％の10万円です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">扶養の状況</th><th className="border border-slate-200 px-3 py-2 text-left">所得税の控除</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">扶養なしとの差（40歳未満）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">扶養なし</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2 text-right">6,944,924</td><td className="border border-slate-200 px-3 py-2 text-right">6,891,536</td><td className="border border-slate-200 px-3 py-2 text-right">―</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16歳未満の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除10万円</td><td className="border border-slate-200 px-3 py-2 text-right">6,975,324</td><td className="border border-slate-200 px-3 py-2 text-right">6,922,036</td><td className="border border-slate-200 px-3 py-2 text-right">＋30,400</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16〜18歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除10万円＋扶養控除38万円</td><td className="border border-slate-200 px-3 py-2 text-right">7,085,924</td><td className="border border-slate-200 px-3 py-2 text-right">7,032,636</td><td className="border border-slate-200 px-3 py-2 text-right">＋141,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">19〜22歳の子ども1人</td><td className="border border-slate-200 px-3 py-2">調整控除10万円＋特定扶養控除63万円</td><td className="border border-slate-200 px-3 py-2 text-right">7,149,024</td><td className="border border-slate-200 px-3 py-2 text-right">7,095,636</td><td className="border border-slate-200 px-3 py-2 text-right">＋204,100</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者控除の対象となる配偶者</td><td className="border border-slate-200 px-3 py-2">配偶者控除38万円</td><td className="border border-slate-200 px-3 py-2 text-right">7,055,524</td><td className="border border-slate-200 px-3 py-2 text-right">7,002,136</td><td className="border border-slate-200 px-3 py-2 text-right">＋110,600</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし）。住民税の控除は一般の扶養33万円・特定扶養45万円・配偶者33万円（地方税法第314条の2）で計算しています。児童手当は含めていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収950万円の合計所得金額は755万円で、900万円以下のため、配偶者控除は満額の38万円を受けられます（国税庁 No.1191）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            世帯の年収が同じ950万円でも、475万円ずつの共働きの場合の手取りは2人で744万7,432円となり、1人で950万円を得る場合より年50万2,508円多くなりました（いずれも40歳未満・賞与なし・扶養なし）。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収900万〜1000万円の比較と、手取りが下がる境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与なしの場合、年収924万円と972万円で健康保険の標準報酬月額の等級が1つ上がり、手取りが一時的に下がります（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">社会保険料</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">手取り 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">900万円</td><td className="border border-slate-200 px-3 py-2 text-right">750,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,212,288</td><td className="border border-slate-200 px-3 py-2 text-right">6,615,812</td><td className="border border-slate-200 px-3 py-2 text-right">6,565,112</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">923万円</td><td className="border border-slate-200 px-3 py-2 text-right">750,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,213,440</td><td className="border border-slate-200 px-3 py-2 text-right">6,775,060</td><td className="border border-slate-200 px-3 py-2 text-right">6,724,360</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">924万円</td><td className="border border-slate-200 px-3 py-2 text-right">790,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,237,680</td><td className="border border-slate-200 px-3 py-2 text-right">6,765,020</td><td className="border border-slate-200 px-3 py-2 text-right">6,711,532</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">950万円</td><td className="border border-slate-200 px-3 py-2 text-right">790,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,238,976</td><td className="border border-slate-200 px-3 py-2 text-right">6,944,924</td><td className="border border-slate-200 px-3 py-2 text-right">6,891,536</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">971万円</td><td className="border border-slate-200 px-3 py-2 text-right">790,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,240,032</td><td className="border border-slate-200 px-3 py-2 text-right">7,090,668</td><td className="border border-slate-200 px-3 py-2 text-right">7,036,980</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">972万円</td><td className="border border-slate-200 px-3 py-2 text-right">830,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,264,272</td><td className="border border-slate-200 px-3 py-2 text-right">7,080,528</td><td className="border border-slate-200 px-3 py-2 text-right">7,024,152</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,000万円</td><td className="border border-slate-200 px-3 py-2 text-right">830,000</td><td className="border border-slate-200 px-3 py-2 text-right">1,265,676</td><td className="border border-slate-200 px-3 py-2 text-right">7,274,324</td><td className="border border-slate-200 px-3 py-2 text-right">7,218,348</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし。社会保険料は40歳未満の額）。年収を1万円刻みで計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収900万円から950万円では手取りが32万9,112円、950万円から1000万円では32万9,400円増えました。増えた額面の約66％が手取りとして残る計算です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取りが年700万円に届くのは年収958万円（40歳以上は966万円）です。所得税率が20％から23％に上がるのは課税所得695万円からで、賞与なし・扶養なしの場合は年収約1,083万円に当たります。
          </p>
        </section>

        <section id="furusato" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ふるさと納税で自己負担が2,000円に収まる額の目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省が示す計算式（住民税の特例分の控除は所得割額の20％が上限）から逆算すると、年収950万円（独身・賞与なし・他の控除なし）で自己負担が2,000円に収まる額は約17万円です（40歳未満 約17万200円、40歳以上 約16万8,000円、当サイト算出）。所得税率は20％で計算しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            扶養控除、住宅ローン控除、医療費控除などがあると上限は下がります。寄附の前に、源泉徴収票の金額で計算し直すことをお勧めします。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職の年収提示で確認する項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>月給と賞与の内訳：本記事の計算では、配分の違いで手取りに年約8万〜12万円の差が生じました</li>
            <li>950万円に含まれるもの：固定残業代、業績賞与の標準額、入社時一時金が含まれるかを確認します</li>
            <li>2年目の住民税：住民税は前年の所得に対して課されるため、年収が上がった翌年の6月から増えます</li>
            <li>退職金・企業年金：年収に含める会社と、別に積み立てる会社があります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            交渉の進め方は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉テクニック</Link>、住民税の切り替えは<Link href="/knowledge/residence-tax/" className="text-blue-600 hover:underline">住民税と転職</Link>をご覧ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
# 健康保険の標準報酬月額（令和8年度・報酬月額48万5,000円以上の等級、千円）
STD  = [500, 530, 560, 590, 620, 650, 680, 710, 750, 790, 830, 880, 930]
LOWS = [485, 515, 545, 575, 605, 635, 665, 695, 730, 770, 810, 855, 905]
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def calc(gross, age40, monthly=None, bonus=()):
    monthly = monthly or gross // 12
    std = max(s for s, low in zip(STD, LOWS) if monthly >= low * 1000) * 1000
    hr = D("0.0985") + (D("0.0162") if age40 else 0)      # 健康保険＋介護保険
    pays = [monthly] * 12 if bonus else [monthly] * 11 + [gross - monthly * 11]
    soc = 12 * (half(D(std) * hr / 2) + half(D(std) * D("0.0023") / 2)
                + half(D(min(std, 650000)) * D("0.183") / 2))  # 厚生年金は上限65万円
    soc += sum(half(D(p) * D("0.005")) for p in pays)     # 雇用保険
    for b in bonus:                                       # 厚生年金は1回150万円まで
        soc += (half(D(b) * hr / 2) + half(D(b) * D("0.0023") / 2)
                + half(D(min(b, 1500000)) * D("0.183") / 2) + half(D(b) * D("0.005")))
    income = gross - 1950000                              # 給与所得控除195万円
    t = (income - soc - 620000) // 1000 * 1000            # 基礎控除62万円
    for top, rate, ded in ((6949000, "0.20", 427500), (8999000, "0.23", 636000)):
        if t <= top:
            break
    itax = int((int(t * D(rate)) - ded) * D("1.021")) // 100 * 100
    r = (income - soc - 430000) // 1000 * 1000            # 住民税の基礎控除43万円
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000)
    return std, soc, t, itax, res, gross - soc - itax - res
for a in (False, True):
    print("40歳以上" if a else "40歳未満")
    for g in (9000000, 9230000, 9240000, 9500000, 9710000, 9720000, 10000000):
        print(g, calc(g, a))
    print("賞与95万円×2", calc(9500000, a, 633333, (950000, 950000)))
    print("賞与175万円×2", calc(9500000, a, 500000, (1750000, 1750000)))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`40歳未満
9000000 (750000, 1212288, 5217000, 628800, 543100, 6615812)
9230000 (750000, 1213440, 5446000, 675500, 566000, 6775060)
9240000 (790000, 1237680, 5432000, 672700, 564600, 6765020)
9500000 (790000, 1238976, 5691000, 725600, 590500, 6944924)
9710000 (790000, 1240032, 5899000, 768000, 611300, 7090668)
9720000 (830000, 1264272, 5885000, 765200, 610000, 7080528)
10000000 (830000, 1265676, 6164000, 822200, 637800, 7274324)
賞与95万円×2 (620000, 1372848, 5557000, 698200, 577100, 6851852)
賞与175万円×2 (500000, 1349798, 5580000, 702900, 579500, 6867802)
40歳以上
9000000 (750000, 1285188, 5144000, 613900, 535800, 6565112)
9230000 (750000, 1286340, 5373000, 660600, 558700, 6724360)
9240000 (790000, 1314468, 5355000, 657000, 557000, 6711532)
9500000 (790000, 1315764, 5614000, 709900, 582800, 6891536)
9710000 (790000, 1316820, 5823000, 752500, 603700, 7036980)
9720000 (830000, 1344948, 5805000, 748900, 602000, 7024152)
10000000 (830000, 1346352, 6083000, 805600, 629700, 7218348)
賞与95万円×2 (620000, 1448502, 5481000, 682700, 569500, 6799298)
賞与175万円×2 (500000, 1426748, 5503000, 687200, 571700, 6814352)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、（標準報酬月額、社会保険料、課税所得、所得税、住民税、手取り）の順です。2026年12月29日に Python 3 で実行しました。年収850万円超〜約1,085万円の範囲を対象としています。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
            <li>厚生労働省「令和8年度の雇用保険料率について」：<a href="https://www.mhlw.go.jp/content/001692566.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001692566.pdf</a></li>
            <li>国税庁「No.1410 給与所得控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm</a></li>
            <li>国税庁「No.1199 基礎控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm</a></li>
            <li>国税庁「No.2260 所得税の税率」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm</a></li>
            <li>国税庁「No.1180 扶養控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm</a></li>
            <li>国税庁「No.1191 配偶者控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm</a></li>
            <li>国税庁「No.1411 所得金額調整控除」：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm</a></li>
            <li>e-Gov法令検索「地方税法」：<a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/325AC0000000226</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
            <li>総務省 ふるさと納税ポータルサイト「税金の控除について」：<a href="https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/deduction.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/deduction.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "年収900万円の手取り", href: "/knowledge/take-home-900man/" },
              { name: "年収1000万円の手取り", href: "/knowledge/take-home-1000man/" },
              { name: "年収800万円の手取り", href: "/knowledge/take-home-800man/" },
              { name: "手取り55万円に必要な年収", href: "/knowledge/net-55man-annual-income/" },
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
