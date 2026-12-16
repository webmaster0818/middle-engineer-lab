import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "上京して転職すると年収と家賃はどう変わる？46道府県と東京の差をエンジニアの統計で試算【2026年】";
const DESCRIPTION =
  "上京して転職した場合の年収と家賃の差を、厚生労働省の賃金統計と総務省の住宅統計から46道府県別に当サイトが試算しました。年収が上がっても、家賃の差を引くと増加が小さくなる県があります。";
const URL = "/knowledge/move-to-tokyo-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "method", label: "比較に使った統計と計算方法" },
  { id: "table", label: "46道府県と東京都の差（年収・家賃）" },
  { id: "takehome", label: "手取りで見た場合の例" },
  { id: "occupation", label: "職種による違い：上流の職種は東京・神奈川の水準が高い" },
  { id: "rent", label: "東京の家賃はどのくらいか" },
  { id: "flow", label: "東京圏に移る人はどのくらいいるか" },
  { id: "before", label: "上京して転職する前に確認すること" },
  { id: "caution", label: "数値をお読みいただく際の注意点" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "上京して転職すると年収は上がりますか？",
    a: "ソフトウェア作成者の平均では、39道府県で東京都のほうが年収の目安が高くなっています。ただし、兵庫県・熊本県・愛知県・山梨県・京都府・千葉県・神奈川県は東京都を上回ります。実際の年収は企業と経験によって異なります。",
  },
  {
    q: "東京で1人暮らしをする場合の家賃の目安はいくらですか？",
    a: "総務省の令和5年住宅・土地統計調査では、借家に住む1人世帯の平均は東京都全体で月7万4,637円、特別区部で月7万9,592円です。現在住んでいる人の平均のため、新しく借りる場合は募集家賃も確認してください。",
  },
  {
    q: "上京と転職はどちらを先にすべきですか？",
    a: "当サイトでは、在職中に内定を得てから引っ越す順番をおすすめしています。収入のない期間に家賃を負担することを避けられ、勤務地が決まってから住む場所を選べるためです。",
  },
  {
    q: "30代・40代で上京して転職する場合の注意点は何ですか？",
    a: "家族がいる場合は1人暮らしより家賃の差が大きくなります。東京都の借家に住む世帯全体の平均家賃は月8万8,295円で、家計を主に支える人が35〜44歳の世帯では月10万1,502円です。配偶者の仕事や子どもの学校も含めて、時期を検討してください。",
  },
];

export default function MoveToTokyoJobChangePage() {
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
          { name: "上京して転職する場合の年収と家賃" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">上京して転職すると年収と家賃はどう変わる？46道府県と東京の差をエンジニアの統計で試算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】上京して転職すると、年収の増加は家賃の増加を上回るか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ソフトウェア作成者の平均で比べると、東京都の年収の目安は約592万円、1人暮らしの平均家賃は月7万4,637円です。年収の差から家賃の差（年額）を引いた額は、31府県で東京がプラス、14道府県でマイナス、栃木県はほぼ同額でした（当サイト試算、税引き前）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・差が大きいのは鳥取県・島根県・宮崎県・沖縄県で、家賃の差を引いても東京のほうが年100万円以上多くなります</li>
              <li>・兵庫県・熊本県・愛知県・京都府・神奈川県・千葉県・山梨県は、ソフトウェア作成者の年収の目安が東京都より高く、年収だけを理由に上京する利点は統計からは確認できません</li>
              <li>・いずれも平均値で、家賃は現在住んでいる人の平均です。新しく借りる場合の家賃や引越し費用は含まれていません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            上京して転職するかどうかを考えるとき、東京の求人の年収だけを見ると、家賃の増加を見落としやすくなります。本記事では、公的統計を使い、エンジニアの年収の差と家賃の差を道府県別に並べて比べました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            東京のIT企業の集積やエリアごとの特徴は<Link href="/area/tokyo/" className="text-blue-600 hover:underline">東京のIT・エンジニア転職</Link>で、地方へ移る場合の進め方は<Link href="/area/iiju/" className="text-blue-600 hover:underline">地方移住とエンジニア転職</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "厚生労働省 令和7年賃金構造基本統計調査 都道府県別第3表",
            "総務省 令和5年住宅・土地統計調査 第48-2表・第123-3表",
            "総務省 住民基本台帳人口移動報告 2025年結果",
            "全国健康保険協会 令和8年度保険料額表（東京支部）",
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

        <section id="method" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">比較に使った統計と計算方法</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">使った統計</th><th className="border border-slate-200 px-3 py-2 text-left">計算方法</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">年収の目安</td><td className="border border-slate-200 px-3 py-2">厚生労働省「令和7年賃金構造基本統計調査」都道府県別第3表「ソフトウェア作成者」（一般労働者・男女計）</td><td className="border border-slate-200 px-3 py-2">きまって支給する現金給与額×12＋年間賞与その他特別給与額</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">家賃</td><td className="border border-slate-200 px-3 py-2">総務省「令和5年住宅・土地統計調査」第123-3表（借家に住む世帯人員1人の世帯、家賃0円を除く平均）</td><td className="border border-slate-200 px-3 py-2">東京都との差×12か月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">差し引き</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">年収の差（東京−道府県）から家賃の差（年額）を引く</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">賃金は事業所のある都道府県、家賃は住んでいる都道府県の値です。賃金には残業代を含みます。税金と社会保険料は差し引いていません。</p>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">46道府県と東京都の差（年収・家賃）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            東京へ移ったときの差し引きが大きい順に並べました。「＋」は東京のほうが多いこと、「−」は東京のほうが少ないことを示します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">道府県</th><th className="border border-slate-200 px-3 py-2 text-right">年収の目安（万円・平均年齢）</th><th className="border border-slate-200 px-3 py-2 text-right">1人世帯の家賃（円／月）</th><th className="border border-slate-200 px-3 py-2 text-right">年収の差（万円／年）</th><th className="border border-slate-200 px-3 py-2 text-right">家賃の差（万円／年）</th><th className="border border-slate-200 px-3 py-2 text-right">差し引き（万円／年）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">鳥取県</td><td className="border border-slate-200 px-3 py-2 text-right">445.3（34.9歳）</td><td className="border border-slate-200 px-3 py-2 text-right">39,249</td><td className="border border-slate-200 px-3 py-2 text-right">＋147.1</td><td className="border border-slate-200 px-3 py-2 text-right">42.5</td><td className="border border-slate-200 px-3 py-2 text-right">＋104.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">島根県</td><td className="border border-slate-200 px-3 py-2 text-right">446.2（37.7歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,767</td><td className="border border-slate-200 px-3 py-2 text-right">＋146.3</td><td className="border border-slate-200 px-3 py-2 text-right">43.0</td><td className="border border-slate-200 px-3 py-2 text-right">＋103.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宮崎県</td><td className="border border-slate-200 px-3 py-2 text-right">446.2（38歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,667</td><td className="border border-slate-200 px-3 py-2 text-right">＋146.2</td><td className="border border-slate-200 px-3 py-2 text-right">43.2</td><td className="border border-slate-200 px-3 py-2 text-right">＋103.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">沖縄県</td><td className="border border-slate-200 px-3 py-2 text-right">457.0（39.2歳）</td><td className="border border-slate-200 px-3 py-2 text-right">45,797</td><td className="border border-slate-200 px-3 py-2 text-right">＋135.4</td><td className="border border-slate-200 px-3 py-2 text-right">34.6</td><td className="border border-slate-200 px-3 py-2 text-right">＋100.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">岐阜県</td><td className="border border-slate-200 px-3 py-2 text-right">458.9（36.5歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,395</td><td className="border border-slate-200 px-3 py-2 text-right">＋133.6</td><td className="border border-slate-200 px-3 py-2 text-right">39.9</td><td className="border border-slate-200 px-3 py-2 text-right">＋93.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大分県</td><td className="border border-slate-200 px-3 py-2 text-right">475.3（39.5歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,756</td><td className="border border-slate-200 px-3 py-2 text-right">＋117.1</td><td className="border border-slate-200 px-3 py-2 text-right">43.1</td><td className="border border-slate-200 px-3 py-2 text-right">＋74.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">富山県</td><td className="border border-slate-200 px-3 py-2 text-right">478.1（37.8歳）</td><td className="border border-slate-200 px-3 py-2 text-right">40,442</td><td className="border border-slate-200 px-3 py-2 text-right">＋114.4</td><td className="border border-slate-200 px-3 py-2 text-right">41.0</td><td className="border border-slate-200 px-3 py-2 text-right">＋73.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新潟県</td><td className="border border-slate-200 px-3 py-2 text-right">481.6（39.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">42,636</td><td className="border border-slate-200 px-3 py-2 text-right">＋110.9</td><td className="border border-slate-200 px-3 py-2 text-right">38.4</td><td className="border border-slate-200 px-3 py-2 text-right">＋72.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高知県</td><td className="border border-slate-200 px-3 py-2 text-right">481.6（36.9歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,751</td><td className="border border-slate-200 px-3 py-2 text-right">＋110.9</td><td className="border border-slate-200 px-3 py-2 text-right">43.1</td><td className="border border-slate-200 px-3 py-2 text-right">＋67.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">青森県</td><td className="border border-slate-200 px-3 py-2 text-right">482.8（40.1歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,123</td><td className="border border-slate-200 px-3 py-2 text-right">＋109.6</td><td className="border border-slate-200 px-3 py-2 text-right">43.8</td><td className="border border-slate-200 px-3 py-2 text-right">＋65.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">茨城県</td><td className="border border-slate-200 px-3 py-2 text-right">491.6（36.1歳）</td><td className="border border-slate-200 px-3 py-2 text-right">43,211</td><td className="border border-slate-200 px-3 py-2 text-right">＋100.8</td><td className="border border-slate-200 px-3 py-2 text-right">37.7</td><td className="border border-slate-200 px-3 py-2 text-right">＋63.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">長野県</td><td className="border border-slate-200 px-3 py-2 text-right">492.9（35.7歳）</td><td className="border border-slate-200 px-3 py-2 text-right">42,513</td><td className="border border-slate-200 px-3 py-2 text-right">＋99.6</td><td className="border border-slate-200 px-3 py-2 text-right">38.5</td><td className="border border-slate-200 px-3 py-2 text-right">＋61.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">福島県</td><td className="border border-slate-200 px-3 py-2 text-right">492.3（40歳）</td><td className="border border-slate-200 px-3 py-2 text-right">40,801</td><td className="border border-slate-200 px-3 py-2 text-right">＋100.1</td><td className="border border-slate-200 px-3 py-2 text-right">40.6</td><td className="border border-slate-200 px-3 py-2 text-right">＋59.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">鹿児島県</td><td className="border border-slate-200 px-3 py-2 text-right">487.8（36.5歳）</td><td className="border border-slate-200 px-3 py-2 text-right">36,462</td><td className="border border-slate-200 px-3 py-2 text-right">＋104.6</td><td className="border border-slate-200 px-3 py-2 text-right">45.8</td><td className="border border-slate-200 px-3 py-2 text-right">＋58.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宮城県</td><td className="border border-slate-200 px-3 py-2 text-right">504.2（36.4歳）</td><td className="border border-slate-200 px-3 py-2 text-right">47,064</td><td className="border border-slate-200 px-3 py-2 text-right">＋88.3</td><td className="border border-slate-200 px-3 py-2 text-right">33.1</td><td className="border border-slate-200 px-3 py-2 text-right">＋55.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">山形県</td><td className="border border-slate-200 px-3 py-2 text-right">499.2（38.7歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,543</td><td className="border border-slate-200 px-3 py-2 text-right">＋93.3</td><td className="border border-slate-200 px-3 py-2 text-right">39.7</td><td className="border border-slate-200 px-3 py-2 text-right">＋53.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">静岡県</td><td className="border border-slate-200 px-3 py-2 text-right">514.0（38.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">46,164</td><td className="border border-slate-200 px-3 py-2 text-right">＋78.4</td><td className="border border-slate-200 px-3 py-2 text-right">34.2</td><td className="border border-slate-200 px-3 py-2 text-right">＋44.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">埼玉県</td><td className="border border-slate-200 px-3 py-2 text-right">525.4（38.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">55,061</td><td className="border border-slate-200 px-3 py-2 text-right">＋67.1</td><td className="border border-slate-200 px-3 py-2 text-right">23.5</td><td className="border border-slate-200 px-3 py-2 text-right">＋43.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">山口県</td><td className="border border-slate-200 px-3 py-2 text-right">506.2（37.7歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,496</td><td className="border border-slate-200 px-3 py-2 text-right">＋86.2</td><td className="border border-slate-200 px-3 py-2 text-right">43.4</td><td className="border border-slate-200 px-3 py-2 text-right">＋42.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">秋田県</td><td className="border border-slate-200 px-3 py-2 text-right">507.4（40.2歳）</td><td className="border border-slate-200 px-3 py-2 text-right">39,264</td><td className="border border-slate-200 px-3 py-2 text-right">＋85.0</td><td className="border border-slate-200 px-3 py-2 text-right">42.4</td><td className="border border-slate-200 px-3 py-2 text-right">＋42.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">長崎県</td><td className="border border-slate-200 px-3 py-2 text-right">509.5（38.8歳）</td><td className="border border-slate-200 px-3 py-2 text-right">40,419</td><td className="border border-slate-200 px-3 py-2 text-right">＋83.0</td><td className="border border-slate-200 px-3 py-2 text-right">41.1</td><td className="border border-slate-200 px-3 py-2 text-right">＋41.9</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">福岡県</td><td className="border border-slate-200 px-3 py-2 text-right">517.1（37.9歳）</td><td className="border border-slate-200 px-3 py-2 text-right">45,880</td><td className="border border-slate-200 px-3 py-2 text-right">＋75.4</td><td className="border border-slate-200 px-3 py-2 text-right">34.5</td><td className="border border-slate-200 px-3 py-2 text-right">＋40.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">愛媛県</td><td className="border border-slate-200 px-3 py-2 text-right">510.2（42.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,368</td><td className="border border-slate-200 px-3 py-2 text-right">＋82.2</td><td className="border border-slate-200 px-3 py-2 text-right">43.5</td><td className="border border-slate-200 px-3 py-2 text-right">＋38.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">香川県</td><td className="border border-slate-200 px-3 py-2 text-right">513.5（40.4歳）</td><td className="border border-slate-200 px-3 py-2 text-right">40,687</td><td className="border border-slate-200 px-3 py-2 text-right">＋79.0</td><td className="border border-slate-200 px-3 py-2 text-right">40.7</td><td className="border border-slate-200 px-3 py-2 text-right">＋38.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">岩手県</td><td className="border border-slate-200 px-3 py-2 text-right">517.6（39.4歳）</td><td className="border border-slate-200 px-3 py-2 text-right">40,262</td><td className="border border-slate-200 px-3 py-2 text-right">＋74.9</td><td className="border border-slate-200 px-3 py-2 text-right">41.3</td><td className="border border-slate-200 px-3 py-2 text-right">＋33.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">群馬県</td><td className="border border-slate-200 px-3 py-2 text-right">522.0（39.1歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,899</td><td className="border border-slate-200 px-3 py-2 text-right">＋70.4</td><td className="border border-slate-200 px-3 py-2 text-right">39.3</td><td className="border border-slate-200 px-3 py-2 text-right">＋31.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大阪府</td><td className="border border-slate-200 px-3 py-2 text-right">551.5（36.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">52,553</td><td className="border border-slate-200 px-3 py-2 text-right">＋40.9</td><td className="border border-slate-200 px-3 py-2 text-right">26.5</td><td className="border border-slate-200 px-3 py-2 text-right">＋14.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">岡山県</td><td className="border border-slate-200 px-3 py-2 text-right">541.1（39.4歳）</td><td className="border border-slate-200 px-3 py-2 text-right">43,702</td><td className="border border-slate-200 px-3 py-2 text-right">＋51.4</td><td className="border border-slate-200 px-3 py-2 text-right">37.1</td><td className="border border-slate-200 px-3 py-2 text-right">＋14.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">滋賀県</td><td className="border border-slate-200 px-3 py-2 text-right">545.9（41.2歳）</td><td className="border border-slate-200 px-3 py-2 text-right">45,431</td><td className="border border-slate-200 px-3 py-2 text-right">＋46.5</td><td className="border border-slate-200 px-3 py-2 text-right">35.0</td><td className="border border-slate-200 px-3 py-2 text-right">＋11.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">佐賀県</td><td className="border border-slate-200 px-3 py-2 text-right">542.9（36.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,911</td><td className="border border-slate-200 px-3 py-2 text-right">＋49.5</td><td className="border border-slate-200 px-3 py-2 text-right">39.3</td><td className="border border-slate-200 px-3 py-2 text-right">＋10.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">和歌山県</td><td className="border border-slate-200 px-3 py-2 text-right">547.6（37.4歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,830</td><td className="border border-slate-200 px-3 py-2 text-right">＋44.8</td><td className="border border-slate-200 px-3 py-2 text-right">43.0</td><td className="border border-slate-200 px-3 py-2 text-right">＋1.9</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">栃木県</td><td className="border border-slate-200 px-3 py-2 text-right">554.4（34.8歳）</td><td className="border border-slate-200 px-3 py-2 text-right">42,923</td><td className="border border-slate-200 px-3 py-2 text-right">＋38.1</td><td className="border border-slate-200 px-3 py-2 text-right">38.1</td><td className="border border-slate-200 px-3 py-2 text-right">±0.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">福井県</td><td className="border border-slate-200 px-3 py-2 text-right">554.5（39.5歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,986</td><td className="border border-slate-200 px-3 py-2 text-right">＋37.9</td><td className="border border-slate-200 px-3 py-2 text-right">39.2</td><td className="border border-slate-200 px-3 py-2 text-right">−1.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">広島県</td><td className="border border-slate-200 px-3 py-2 text-right">564.0（42.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">46,132</td><td className="border border-slate-200 px-3 py-2 text-right">＋28.5</td><td className="border border-slate-200 px-3 py-2 text-right">34.2</td><td className="border border-slate-200 px-3 py-2 text-right">−5.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">石川県</td><td className="border border-slate-200 px-3 py-2 text-right">560.2（39.8歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,732</td><td className="border border-slate-200 px-3 py-2 text-right">＋32.2</td><td className="border border-slate-200 px-3 py-2 text-right">39.5</td><td className="border border-slate-200 px-3 py-2 text-right">−7.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">北海道</td><td className="border border-slate-200 px-3 py-2 text-right">564.2（40.5歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,389</td><td className="border border-slate-200 px-3 py-2 text-right">＋28.2</td><td className="border border-slate-200 px-3 py-2 text-right">39.9</td><td className="border border-slate-200 px-3 py-2 text-right">−11.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">奈良県</td><td className="border border-slate-200 px-3 py-2 text-right">571.1（47.1歳）</td><td className="border border-slate-200 px-3 py-2 text-right">45,350</td><td className="border border-slate-200 px-3 py-2 text-right">＋21.4</td><td className="border border-slate-200 px-3 py-2 text-right">35.1</td><td className="border border-slate-200 px-3 py-2 text-right">−13.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">三重県</td><td className="border border-slate-200 px-3 py-2 text-right">573.7（39.9歳）</td><td className="border border-slate-200 px-3 py-2 text-right">43,282</td><td className="border border-slate-200 px-3 py-2 text-right">＋18.7</td><td className="border border-slate-200 px-3 py-2 text-right">37.6</td><td className="border border-slate-200 px-3 py-2 text-right">−18.9</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">徳島県</td><td className="border border-slate-200 px-3 py-2 text-right">569.6（45.3歳）</td><td className="border border-slate-200 px-3 py-2 text-right">38,445</td><td className="border border-slate-200 px-3 py-2 text-right">＋22.8</td><td className="border border-slate-200 px-3 py-2 text-right">43.4</td><td className="border border-slate-200 px-3 py-2 text-right">−20.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">神奈川県</td><td className="border border-slate-200 px-3 py-2 text-right">600.2（38.5歳）</td><td className="border border-slate-200 px-3 py-2 text-right">61,806</td><td className="border border-slate-200 px-3 py-2 text-right">−7.8</td><td className="border border-slate-200 px-3 py-2 text-right">15.4</td><td className="border border-slate-200 px-3 py-2 text-right">−23.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">千葉県</td><td className="border border-slate-200 px-3 py-2 text-right">600.8（41.9歳）</td><td className="border border-slate-200 px-3 py-2 text-right">54,575</td><td className="border border-slate-200 px-3 py-2 text-right">−8.3</td><td className="border border-slate-200 px-3 py-2 text-right">24.1</td><td className="border border-slate-200 px-3 py-2 text-right">−32.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">京都府</td><td className="border border-slate-200 px-3 py-2 text-right">608.3（39.6歳）</td><td className="border border-slate-200 px-3 py-2 text-right">51,739</td><td className="border border-slate-200 px-3 py-2 text-right">−15.9</td><td className="border border-slate-200 px-3 py-2 text-right">27.5</td><td className="border border-slate-200 px-3 py-2 text-right">−43.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">愛知県</td><td className="border border-slate-200 px-3 py-2 text-right">613.5（39.1歳）</td><td className="border border-slate-200 px-3 py-2 text-right">50,036</td><td className="border border-slate-200 px-3 py-2 text-right">−21.1</td><td className="border border-slate-200 px-3 py-2 text-right">29.5</td><td className="border border-slate-200 px-3 py-2 text-right">−50.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">山梨県</td><td className="border border-slate-200 px-3 py-2 text-right">609.4（38.8歳）</td><td className="border border-slate-200 px-3 py-2 text-right">41,777</td><td className="border border-slate-200 px-3 py-2 text-right">−17.0</td><td className="border border-slate-200 px-3 py-2 text-right">39.4</td><td className="border border-slate-200 px-3 py-2 text-right">−56.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">熊本県</td><td className="border border-slate-200 px-3 py-2 text-right">617.6（40.2歳）</td><td className="border border-slate-200 px-3 py-2 text-right">40,535</td><td className="border border-slate-200 px-3 py-2 text-right">−25.2</td><td className="border border-slate-200 px-3 py-2 text-right">40.9</td><td className="border border-slate-200 px-3 py-2 text-right">−66.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">兵庫県</td><td className="border border-slate-200 px-3 py-2 text-right">630.3（39.8歳）</td><td className="border border-slate-200 px-3 py-2 text-right">50,385</td><td className="border border-slate-200 px-3 py-2 text-right">−37.9</td><td className="border border-slate-200 px-3 py-2 text-right">29.1</td><td className="border border-slate-200 px-3 py-2 text-right">−67.0</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト試算（2026年12月16日）。比較対象の東京都は、年収の目安592.4万円（平均36.1歳）、家賃7万4,637円です。端数処理のため、差し引きが表の値の計算と0.1万円ずれることがあります。労働者数の少ない県は、年によって値が大きく変わることがあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収の差だけを見ると、東京のほうが高いのは39道府県です。このうち福井県・広島県・石川県・北海道・奈良県・三重県・徳島県の7道県は、家賃の差を引くと東京のほうが少なくなります。
          </p>
        </section>

        <section id="takehome" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">手取りで見た場合の例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            年収が上がると税金と社会保険料も増えるため、手元に残る額の差は額面の差より小さくなります。年収500万円の方が、上京して年収590万円になった場合を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">年収500万円</th><th className="border border-slate-200 px-3 py-2 text-right">年収590万円</th><th className="border border-slate-200 px-3 py-2 text-right">差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">社会保険料</td><td className="border border-slate-200 px-3 py-2 text-right">723,132</td><td className="border border-slate-200 px-3 py-2 text-right">880,896</td><td className="border border-slate-200 px-3 py-2 text-right">＋157,764</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取り（年間）</td><td className="border border-slate-200 px-3 py-2 text-right">3,942,268</td><td className="border border-slate-200 px-3 py-2 text-right">4,578,504</td><td className="border border-slate-200 px-3 py-2 text-right">＋636,236</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宮城県と東京都の家賃の差（年額）</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">330,876</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">手取りの差から家賃の差を引いた額</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">—</td><td className="border border-slate-200 px-3 py-2 text-right">305,360</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（単位：円）。手取りは40歳未満・独身・賞与なしで、どちらも協会けんぽ東京支部の令和8年度の料率と東京都特別区の住民税で計算した目安です。宮城県の家賃は月4万7,064円です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            額面では90万円の増加でも、手取りでは約63.6万円、家賃の差を引くと約30.5万円の増加になります。手取りの計算方法は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>・<Link href="/knowledge/take-home-650man/" className="text-blue-600 hover:underline">年収650万円の手取り</Link>でご説明しています。
          </p>
        </section>

        <section id="occupation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種による違い：上流の職種は東京・神奈川の水準が高い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">職種</th><th className="border border-slate-200 px-3 py-2 text-right">東京都</th><th className="border border-slate-200 px-3 py-2 text-right">神奈川県</th><th className="border border-slate-200 px-3 py-2 text-right">大阪府</th><th className="border border-slate-200 px-3 py-2 text-right">全国</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">システムコンサルタント・設計者</td><td className="border border-slate-200 px-3 py-2 text-right">952.8</td><td className="border border-slate-200 px-3 py-2 text-right">981.2</td><td className="border border-slate-200 px-3 py-2 text-right">713.3</td><td className="border border-slate-200 px-3 py-2 text-right">889.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソフトウェア作成者</td><td className="border border-slate-200 px-3 py-2 text-right">592.4</td><td className="border border-slate-200 px-3 py-2 text-right">600.2</td><td className="border border-slate-200 px-3 py-2 text-right">551.5</td><td className="border border-slate-200 px-3 py-2 text-right">578.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他の情報処理・通信技術者</td><td className="border border-slate-200 px-3 py-2 text-right">654.0</td><td className="border border-slate-200 px-3 py-2 text-right">605.9</td><td className="border border-slate-200 px-3 py-2 text-right">584.1</td><td className="border border-slate-200 px-3 py-2 text-right">609.8</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年賃金構造基本統計調査」都道府県別第3表から当サイト算出（単位：万円）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソフトウェア作成者では東京都と全国の差が約14万円にとどまるのに対し、システムコンサルタント・設計者では約64万円の差があります。要件定義や設計を担当してきた方、またはこれから担当したい方ほど、上京による年収の増加を見込みやすい統計になっています。
          </p>
        </section>

        <section id="rent" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">東京の家賃はどのくらいか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            東京都の借家に住む1人世帯の平均家賃は月7万4,637円、特別区部では月7万9,592円です。特別区部の中でも、区によって2倍以上の差があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">地域</th><th className="border border-slate-200 px-3 py-2 text-right">1人世帯の平均家賃（円／月）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">港区</td><td className="border border-slate-200 px-3 py-2 text-right">135,624</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">千代田区</td><td className="border border-slate-200 px-3 py-2 text-right">122,058</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">渋谷区</td><td className="border border-slate-200 px-3 py-2 text-right">109,759</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新宿区</td><td className="border border-slate-200 px-3 py-2 text-right">90,492</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">品川区</td><td className="border border-slate-200 px-3 py-2 text-right">89,946</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">世田谷区</td><td className="border border-slate-200 px-3 py-2 text-right">81,969</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大田区</td><td className="border border-slate-200 px-3 py-2 text-right">72,200</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">板橋区</td><td className="border border-slate-200 px-3 py-2 text-right">65,779</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">江戸川区</td><td className="border border-slate-200 px-3 py-2 text-right">64,097</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">葛飾区</td><td className="border border-slate-200 px-3 py-2 text-right">60,867</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">足立区</td><td className="border border-slate-200 px-3 py-2 text-right">59,404</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">横浜市</td><td className="border border-slate-200 px-3 py-2 text-right">64,096</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">さいたま市</td><td className="border border-slate-200 px-3 py-2 text-right">58,355</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">千葉市</td><td className="border border-slate-200 px-3 py-2 text-right">53,047</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「令和5年住宅・土地統計調査」第123-3表（家賃0円を除く平均）。長く住んでいる人や公営住宅・社宅なども含む平均のため、新しく借りる部屋の募集家賃はこれより高くなることがあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            東京都の1人世帯の家賃の分布は、6万円以上8万円未満が31.5％で最も多く、4万円以上6万円未満と8万円以上10万円未満がそれぞれ18.8％、10万円以上が16.6％です。会社に住宅手当や借り上げ社宅がある場合の見方は、<Link href="/purpose/housing-allowance/" className="text-blue-600 hover:underline">住宅手当・家賃補助がある企業への転職</Link>をご覧ください。
          </p>
        </section>

        <section id="flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">東京圏に移る人はどのくらいいるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の住民基本台帳人口移動報告（2025年結果）では、東京圏は12万3,534人の転入超過で、前年より1万2,309人縮小しました。都道府県別では東京都が6万5,219人の転入超過で最も多くなっています。転入超過は縮小したものの、東京圏へ移る人が東京圏から出る人を上回る状態は続いています。
          </p>
        </section>

        <section id="before" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">上京して転職する前に確認すること</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>在職中に内定を得てから引っ越す</strong>：収入のない期間に東京の家賃を負担することを避けられます。面接はオンラインで受けられる場合があるため、応募時に来社が必要な回数を確認してください。準備は<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接のポイント</Link>でご説明しています</li>
            <li><strong>面接の交通費の扱いを確認する</strong>：支給の有無は企業によって異なります。<Link href="/knowledge/interview-transportation-cost/" className="text-blue-600 hover:underline">面接の交通費</Link>をご覧ください</li>
            <li><strong>労働条件通知書で勤務地と手当を確認する</strong>：就業場所の変更の範囲、住宅手当の条件と期間、引越し費用の負担を、入社を承諾する前に書面で確認します</li>
            <li><strong>フルリモートの求人も比較する</strong>：今の住まいのまま東京の企業で働ければ、家賃の増加を避けられます。出社の頻度や居住地の条件は<Link href="/purpose/remote-full/" className="text-blue-600 hover:underline">フルリモート求人の見極め方</Link>をご参照ください</li>
            <li><strong>入居審査と初期費用の時期を確認する</strong>：入社日と入居日の間隔、内定段階で契約できるかどうかを、不動産会社に事前に確認します</li>
          </ol>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数値をお読みいただく際の注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>平均年齢や経験年数の違いは調整していません。東京都のソフトウェア作成者は平均36.1歳で、40歳を超える県と比べると若い集団です</li>
            <li>家賃は令和5年（2023年）、賃金は令和7年（2025年）の調査で、時点が異なります</li>
            <li>食費・交通費・車の維持費など、家賃以外の生活費の差は含めていません</li>
            <li>転職後の年収は、経験・スキル・企業によって決まります。統計の平均との差を目安としてご利用ください</li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年賃金構造基本統計調査」都道府県別第3表（全国〜埼玉、e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421195&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421195&fileKind=4</a></li>
            <li>同（千葉〜愛知、e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421196&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421196&fileKind=4</a></li>
            <li>同（三重〜山口、e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421197&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421197&fileKind=4</a></li>
            <li>同（徳島〜沖縄、e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421198&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421198&fileKind=4</a></li>
            <li>総務省「令和5年住宅・土地統計調査」第123-3表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040210066&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040210066&fileKind=0</a></li>
            <li>同 第48-2表（e-Stat）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040209930&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040209930&fileKind=0</a></li>
            <li>総務省「住民基本台帳人口移動報告 2025年（令和7年）結果」：<a href="https://www.stat.go.jp/data/idou/2025np/jissu/youyaku/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/idou/2025np/jissu/youyaku/index.html</a></li>
            <li>全国健康保険協会「令和8年度保険料額表（東京支部）」：<a href="https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "東京のIT・エンジニア転職", href: "/area/tokyo/" },
              { name: "地方移住とエンジニア転職", href: "/area/iiju/" },
              { name: "Uターン・Iターンの転職", href: "/purpose/uturnable/" },
              { name: "住宅手当・家賃補助がある企業への転職", href: "/purpose/housing-allowance/" },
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
