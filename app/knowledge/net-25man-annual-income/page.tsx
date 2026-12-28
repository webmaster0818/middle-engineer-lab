import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "手取り25万円に必要な年収は378万円｜月収・賞与別の早見表と新社会人の場合も計算【2026年】";
const DESCRIPTION =
  "月の手取り25万円に必要な年収を、令和8年度の保険料率と税制で当サイトが逆算しました。40歳未満は378万円、40歳以上は381万円です。給与明細で25万円になる月収、賞与がある場合の月給、手取り22万〜28万円の早見表も掲載します。";
const URL = "/knowledge/net-25man-annual-income/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "conditions", label: "計算の前提条件と料率" },
  { id: "table", label: "手取り月22万〜28万円に必要な年収（早見表）" },
  { id: "breakdown", label: "年収378万円の内訳" },
  { id: "monthly", label: "給与明細の手取りが25万円になる月収" },
  { id: "bonus", label: "賞与がある場合に必要な月給" },
  { id: "boundary", label: "月収31万円で手取りが下がる境目" },
  { id: "offer", label: "求人票で確認する項目" },
  { id: "code", label: "計算に使ったプログラムと実行結果" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "手取り25万円は年収いくらですか？",
    a: "東京都・独身・協会けんぽ加入で賞与がない場合、当サイトの計算では40歳未満が年収378万円、40歳以上が381万円です。年間の手取り300万円を12で割った金額を基準にしています。",
  },
  {
    q: "手取り25万円には月収いくら必要ですか？",
    a: "毎月の給与明細の手取りを25万円にするには、40歳未満で月収31万8,000円、40歳以上で32万円が目安です。住民税が引かれない入社1年目は、月収30万1,000円で届きます。",
  },
  {
    q: "賞与がある場合の月給はいくらですか？",
    a: "年2回、月給1か月分ずつの賞与がある場合、月給26万8,000円（40歳未満）で年間の手取りが300万円を超えます。ただし、毎月の給与明細の手取りは25万円より少なくなります。",
  },
  {
    q: "額面25万円の手取りはいくらですか？",
    a: "当サイトの計算では約19.8万円です（独身・40歳未満・協会けんぽ加入）。内訳は「月収25万円の手取り」のページに掲載しています。",
  },
  {
    q: "東京都以外でも同じ金額になりますか？",
    a: "協会けんぽの健康保険料率は都道府県ごとに異なるため、金額は少し変わります。住民税の均等割に独自の上乗せがある自治体もあります。",
  },
];

export default function Net25manAnnualIncomePage() {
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
          { name: "手取り25万円に必要な年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">手取り25万円に必要な年収は378万円｜月収・賞与別の早見表</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】手取り25万円に必要な年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>東京都に住む独身の会社員（協会けんぽ加入）の場合、年間の手取りが300万円（25万円×12か月）に届く年収は378万円です。40歳以上では381万円になります（当サイト算出、賞与なし）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・毎月の給与明細の手取りを25万円にするには、月収31万8,000円（40歳以上は32万円）が必要です</li>
              <li>・賞与が年2回・月給1か月分ずつの場合は、月給26万8,000円で年間の手取りが300万円を超えます</li>
              <li>・住民税が引かれない入社1年目は、月収30万1,000円で給与明細の手取りが25万円に届きます</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「手取り25万円」には、年間の手取りを12で割った金額と、毎月の給与明細の金額の2つの見方があります。本記事では両方を計算しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            金額は公表されている料率と税制による目安です。勤務先の健康保険組合の料率、通勤手当、各種控除によって実際の金額は変わります。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
            "厚生労働省 令和8年度の雇用保険料率",
            "国税庁 タックスアンサー（No.1410・1199・2260）",
            "国税庁 給与所得の源泉徴収税額表（令和9年分）月額表",
            "東京都主税局 個人住民税",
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
                <tr><td className="border border-slate-200 px-3 py-2">対象</td><td className="border border-slate-200 px-3 py-2">東京都に住む独身・扶養なしの会社員。給与収入のみ</td><td className="border border-slate-200 px-3 py-2">当サイトの設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険</td><td className="border border-slate-200 px-3 py-2">協会けんぽ東京支部 9.85％、介護保険 1.62％（40〜64歳）、子ども・子育て支援金 0.23％（いずれも労使折半）</td><td className="border border-slate-200 px-3 py-2">協会けんぽ 令和8年度保険料額表</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金</td><td className="border border-slate-200 px-3 py-2">18.3％（労使折半）</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">1,000分の5（一般の事業・労働者負担）</td><td className="border border-slate-200 px-3 py-2">厚生労働省</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">給与所得控除</td><td className="border border-slate-200 px-3 py-2">年収360万円以下は収入×30％＋8万円、360万円超660万円以下は収入×20％＋44万円</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1410</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税の基礎控除</td><td className="border border-slate-200 px-3 py-2">104万円（合計所得金額489万円以下、令和8年分・令和9年分）</td><td className="border border-slate-200 px-3 py-2">国税庁 No.1199</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税率</td><td className="border border-slate-200 px-3 py-2">課税所得195万円未満は5％。復興特別所得税2.1％を加算します</td><td className="border border-slate-200 px-3 py-2">国税庁 No.2260</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2">所得割10％、基礎控除43万円、均等割と森林環境税で5,000円（東京都特別区）</td><td className="border border-slate-200 px-3 py-2">東京都主税局</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は、同じ年収が前年から続いているものとして計算しています。
          </p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取り月22万〜28万円に必要な年収（早見表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年間の手取り÷12が目標額に届く、最小の年収です。年収は1万円刻み、賞与なしで計算しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">月の手取り（年間）</th><th className="border border-slate-200 px-3 py-2 text-right">年収 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">月収換算</th><th className="border border-slate-200 px-3 py-2 text-right">年収 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">月収換算</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">22万円（264万円）</td><td className="border border-slate-200 px-3 py-2 text-right">331万円</td><td className="border border-slate-200 px-3 py-2 text-right">約27.6万円</td><td className="border border-slate-200 px-3 py-2 text-right">333万円</td><td className="border border-slate-200 px-3 py-2 text-right">約27.8万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">23万円（276万円）</td><td className="border border-slate-200 px-3 py-2 text-right">344万円</td><td className="border border-slate-200 px-3 py-2 text-right">約28.7万円</td><td className="border border-slate-200 px-3 py-2 text-right">347万円</td><td className="border border-slate-200 px-3 py-2 text-right">約28.9万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">24万円（288万円）</td><td className="border border-slate-200 px-3 py-2 text-right">361万円</td><td className="border border-slate-200 px-3 py-2 text-right">約30.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">364万円</td><td className="border border-slate-200 px-3 py-2 text-right">約30.3万円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">25万円（300万円）</td><td className="border border-slate-200 px-3 py-2 text-right">378万円</td><td className="border border-slate-200 px-3 py-2 text-right">31.5万円</td><td className="border border-slate-200 px-3 py-2 text-right">381万円</td><td className="border border-slate-200 px-3 py-2 text-right">約31.8万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">26万円（312万円）</td><td className="border border-slate-200 px-3 py-2 text-right">392万円</td><td className="border border-slate-200 px-3 py-2 text-right">約32.7万円</td><td className="border border-slate-200 px-3 py-2 text-right">395万円</td><td className="border border-slate-200 px-3 py-2 text-right">約32.9万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">27万円（324万円）</td><td className="border border-slate-200 px-3 py-2 text-right">409万円</td><td className="border border-slate-200 px-3 py-2 text-right">約34.1万円</td><td className="border border-slate-200 px-3 py-2 text-right">412万円</td><td className="border border-slate-200 px-3 py-2 text-right">約34.3万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">28万円（336万円）</td><td className="border border-slate-200 px-3 py-2 text-right">426万円</td><td className="border border-slate-200 px-3 py-2 text-right">35.5万円</td><td className="border border-slate-200 px-3 py-2 text-right">429万円</td><td className="border border-slate-200 px-3 py-2 text-right">約35.8万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（2026年12月29日、Pythonで計算）。月収換算は年収÷12です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            手取り30万円以上に必要な年収は、<Link href="/knowledge/net-40man-annual-income/" className="text-blue-600 hover:underline">手取り40万円に必要な年収</Link>のページで計算しています。
          </p>
        </section>

        <section id="breakdown" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収378万円の内訳</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（年額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">378万円 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">381万円 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">健康保険料（介護含む）</td><td className="border border-slate-200 px-3 py-2 text-right">189,120</td><td className="border border-slate-200 px-3 py-2 text-right">220,224</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">子ども・子育て支援金</td><td className="border border-slate-200 px-3 py-2 text-right">4,416</td><td className="border border-slate-200 px-3 py-2 text-right">4,416</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金保険料</td><td className="border border-slate-200 px-3 py-2 text-right">351,360</td><td className="border border-slate-200 px-3 py-2 text-right">351,360</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険料</td><td className="border border-slate-200 px-3 py-2 text-right">18,900</td><td className="border border-slate-200 px-3 py-2 text-right">19,044</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料の合計</td><td className="border border-slate-200 px-3 py-2 text-right">563,796</td><td className="border border-slate-200 px-3 py-2 text-right">595,044</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税</td><td className="border border-slate-200 px-3 py-2 text-right">50,000</td><td className="border border-slate-200 px-3 py-2 text-right">49,500</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">161,500</td><td className="border border-slate-200 px-3 py-2 text-right">160,500</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">3,004,704</td><td className="border border-slate-200 px-3 py-2 text-right">3,004,956</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">手取り率</td><td className="border border-slate-200 px-3 py-2 text-right">79.5％</td><td className="border border-slate-200 px-3 py-2 text-right">78.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。賞与なし、標準報酬月額は32万円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            差し引かれる77万5,296円のうち、社会保険料が約73％を占めます（40歳未満）。所得税は課税所得98万円に対する5％で、負担の中心は厚生年金と健康保険です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            40歳以上は介護保険料が加わるため、年収378万円のままでは手取りが297万8,400円となり、300万円に2万1,600円届きません。
          </p>
        </section>

        <section id="monthly" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給与明細の手取りが25万円になる月収</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            毎月の給与からは、社会保険料、源泉徴収税額表による所得税、住民税（年額の12分の1）が引かれます。賞与なしで、手取りが25万円に届く最小の月収を1,000円刻みで調べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目（月額・円）</th><th className="border border-slate-200 px-3 py-2 text-right">40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">入社1年目（40歳未満・住民税なし）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">必要な月収</td><td className="border border-slate-200 px-3 py-2 text-right">318,000</td><td className="border border-slate-200 px-3 py-2 text-right">320,000</td><td className="border border-slate-200 px-3 py-2 text-right">301,000</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">46,998</td><td className="border border-slate-200 px-3 py-2 text-right">49,600</td><td className="border border-slate-200 px-3 py-2 text-right">44,075</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">所得税（源泉徴収）</td><td className="border border-slate-200 px-3 py-2 text-right">6,690</td><td className="border border-slate-200 px-3 py-2 text-right">6,690</td><td className="border border-slate-200 px-3 py-2 text-right">6,160</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">住民税</td><td className="border border-slate-200 px-3 py-2 text-right">約13,683</td><td className="border border-slate-200 px-3 py-2 text-right">約13,583</td><td className="border border-slate-200 px-3 py-2 text-right">0</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り</td><td className="border border-slate-200 px-3 py-2 text-right">約250,629</td><td className="border border-slate-200 px-3 py-2 text-right">約250,127</td><td className="border border-slate-200 px-3 py-2 text-right">250,765</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。所得税は令和9年分の月額表（甲欄・扶養親族等0人）によります。住民税は年額÷12です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            源泉徴収は概算のため、扶養親族や保険料控除がなくても年末調整で差額が精算されます。月収31万8,000円の場合、12か月分の源泉徴収額は年税額より2万8,880円多く、その分が戻る計算です。年間で見た必要額（月31.5万円）のほうが低くなるのは、この還付を含むためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            住民税は前年の所得に対して課されます。前年に所得がなかった新社会人は、入社2年目の6月から引かれ始めるため、給与が変わらなければ手取りは月1万円以上減ります。
          </p>
        </section>

        <section id="bonus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賞与がある場合に必要な月給</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賞与を含めて、年間の手取りが300万円に届く月給を計算しました。賞与は年2回、同じ額が支給される想定です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">賞与</th><th className="border border-slate-200 px-3 py-2 text-right">月給 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">年収 40歳未満</th><th className="border border-slate-200 px-3 py-2 text-right">月給 40歳以上</th><th className="border border-slate-200 px-3 py-2 text-right">年収 40歳以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2 text-right">31.5万円</td><td className="border border-slate-200 px-3 py-2 text-right">378万円</td><td className="border border-slate-200 px-3 py-2 text-right">約31.8万円</td><td className="border border-slate-200 px-3 py-2 text-right">381万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">月給1か月分×2回</td><td className="border border-slate-200 px-3 py-2 text-right">26.8万円</td><td className="border border-slate-200 px-3 py-2 text-right">375.2万円</td><td className="border border-slate-200 px-3 py-2 text-right">27.3万円</td><td className="border border-slate-200 px-3 py-2 text-right">382.2万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">月給2か月分×2回</td><td className="border border-slate-200 px-3 py-2 text-right">23.6万円</td><td className="border border-slate-200 px-3 py-2 text-right">377.6万円</td><td className="border border-slate-200 px-3 py-2 text-right">23.8万円</td><td className="border border-slate-200 px-3 py-2 text-right">380.8万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。月給は1,000円刻み（賞与なしは年収1万円刻み）で計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収がほぼ同じでも、賞与の割合が高いほど毎月の手取りは少なくなります。家賃や返済など毎月の支払いを考えるときは、年収ではなく月給で比べることをお勧めします。
          </p>
        </section>

        <section id="boundary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">月収31万円で手取りが下がる境目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会保険料は、給与を一定の幅で区切った「標準報酬月額」で決まります。月収が31万円になると等級が30万円から32万円に上がり、保険料が増えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年収（月収）</th><th className="border border-slate-200 px-3 py-2 text-right">標準報酬月額</th><th className="border border-slate-200 px-3 py-2 text-right">年間の手取り 40歳未満</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">371万円（約30.9万円）</td><td className="border border-slate-200 px-3 py-2 text-right">300,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,972,708</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">372万円（31万円）</td><td className="border border-slate-200 px-3 py-2 text-right">320,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,952,404</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">377万円（約31.4万円）</td><td className="border border-slate-200 px-3 py-2 text-right">320,000</td><td className="border border-slate-200 px-3 py-2 text-right">2,996,252</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">378万円（31.5万円）</td><td className="border border-slate-200 px-3 py-2 text-right">320,000</td><td className="border border-slate-200 px-3 py-2 text-right">3,004,704</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（賞与なし）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収371万円から372万円に上がると、手取りは年2万304円減ります。一方で、標準報酬月額が上がると将来の厚生年金や傷病手当金の計算の基礎も上がるため、保険料の増加がすべて不利になるわけではありません。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人票で確認する項目</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>月給に固定残業代や手当が含まれるか：賞与の計算の基礎が基本給だけの場合、同じ月給でも年収が変わります</li>
            <li>賞与の実績と支給条件：入社初年度は算定期間が短く、満額にならない場合があります</li>
            <li>通勤手当：所得税は一定額まで非課税ですが、標準報酬月額には含まれます</li>
            <li>健康保険の種類：健康保険組合に加入している会社では、料率が協会けんぽと異なります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票の読み方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>、年収の相談は<Link href="/knowledge/salary-negotiation/" className="text-blue-600 hover:underline">年収交渉テクニック</Link>をご覧ください。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">計算に使ったプログラムと実行結果</h2>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`from decimal import Decimal as D, ROUND_FLOOR
# 健康保険の標準報酬月額（令和8年度・報酬月額21万円以上39万5,000円未満の等級、千円）
STD  = [220, 240, 260, 280, 300, 320, 340, 360, 380]
LOWS = [210, 230, 250, 270, 290, 310, 330, 350, 370]
def half(x):  # 被保険者負担分：50銭以下切捨て・50銭超切上げ
    f = x.to_integral_value(rounding=ROUND_FLOOR)
    return int(f + 1 if x - f > D("0.5") else f)
def calc(gross, age40, monthly=None, bonus=(), restax=True):
    monthly = monthly or gross // 12
    std = max(s for s, low in zip(STD, LOWS) if monthly >= low * 1000) * 1000
    hr = D("0.0985") + (D("0.0162") if age40 else 0)      # 健康保険＋介護保険
    pays = [monthly] * 12 if bonus else [monthly] * 11 + [gross - monthly * 11]
    soc = 12 * (half(D(std) * hr / 2) + half(D(std) * D("0.0023") / 2)
                + half(D(std) * D("0.183") / 2))          # 健保・支援金・厚生年金
    soc += sum(half(D(p) * D("0.005")) for p in pays)     # 雇用保険
    for b in bonus:
        s = b // 1000 * 1000                              # 標準賞与額
        soc += (half(D(s) * hr / 2) + half(D(s) * D("0.0023") / 2)
                + half(D(s) * D("0.183") / 2) + half(D(b) * D("0.005")))
    g = gross // 4000 * 4000                              # 給与所得控除後の金額
    income = int(g * D("0.7")) - 80000 if gross < 3600000 else int(g * D("0.8")) - 440000
    t = max(0, (income - soc - 1040000) // 1000 * 1000)   # 所得税の基礎控除104万円
    itax = int(int(t * D("0.05")) * D("1.021")) // 100 * 100    # 課税所得194.9万円まで5％
    r = (income - soc - 430000) // 1000 * 1000            # 住民税の基礎控除43万円
    res = ((int(r * D("0.06")) - 1500) // 100 * 100
           + (int(r * D("0.04")) - 1000) // 100 * 100 + 5000) if restax else 0  # 調整控除・均等割等
    return std, soc, t, itax, res, gross - soc - itax - res
def need(net_year, age40, **k):
    return next(g for g in range(2600000, 4700000, 10000) if calc(g, age40, **k)[-1] >= net_year)
if __name__ == "__main__":
    for a in (False, True):
        print("40歳以上" if a else "40歳未満")
        for n in (22, 23, 24, 25, 26, 27, 28):
            g = need(n * 120000, a); print(f"手取り月{n}万円", g, calc(g, a))
        g = need(3000000, a, restax=False); print("住民税なし", g, calc(g, a, restax=False))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`40歳未満
手取り月22万円 3310000 (280000, 493332, 702000, 35800, 133600, 2647268)
手取り月23万円 3440000 (280000, 493980, 794000, 40500, 142800, 2762720)
手取り月24万円 3610000 (300000, 528888, 877000, 44700, 151100, 2885312)
手取り月25万円 3780000 (320000, 563796, 980000, 50000, 161500, 3004704)
手取り月26万円 3920000 (320000, 564492, 1091000, 55600, 172500, 3127408)
手取り月27万円 4090000 (340000, 599400, 1191000, 60800, 182500, 3247300)
手取り月28万円 4260000 (360000, 634308, 1293000, 66000, 192700, 3366992)
住民税なし 3580000 (300000, 528744, 857000, 43700, 0, 3007556)
40歳以上
手取り月22万円 3330000 (280000, 520644, 688000, 35100, 132200, 2642056)
手取り月23万円 3470000 (280000, 521352, 786000, 40100, 142000, 2766548)
手取り月24万円 3640000 (300000, 558204, 873000, 44500, 150700, 2886596)
手取り月25万円 3810000 (320000, 595044, 971000, 49500, 160500, 3004956)
手取り月26万円 3950000 (320000, 595752, 1082000, 55200, 171600, 3127448)
手取り月27万円 4120000 (340000, 632604, 1183000, 60300, 181700, 3245396)
手取り月28万円 4290000 (360000, 669444, 1280000, 65300, 191500, 3363756)
住民税なし 3610000 (300000, 558048, 848000, 43200, 0, 3008752)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出力は、年収、（標準報酬月額、社会保険料、課税所得、所得税、住民税、手取り）の順です。2026年12月29日に Python 3 で実行しました。年収約252万〜474万円の範囲を対象としています。</p>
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
            <li>国税庁「給与所得の源泉徴収税額表（令和9年分）月額表」：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2027/data/01-07.pdf</a></li>
            <li>東京都主税局「個人住民税」：<a href="https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "月収25万円の手取り", href: "/knowledge/net-monthly-25man/" },
              { name: "月収30万円の手取り", href: "/knowledge/net-monthly-30man/" },
              { name: "手取り40万円に必要な年収", href: "/knowledge/net-40man-annual-income/" },
              { name: "年収400万円の手取り", href: "/knowledge/take-home-400man/" },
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
