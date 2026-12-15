import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/area/fukuoka/" },
  title: "福岡のIT転職｜エンジニアの年収目安は約517万〜781万円・移住とエージェント4社【2026年】",
  description:
    "福岡のIT転職を、厚生労働省の統計から解説します。福岡県の年収目安はソフトウェア作成者が約517万円、システムコンサルタント・設計者が約781万円です。東京・大阪・熊本との比較、働き方、移住の進め方、対応エージェント4社を整理しました。",
};

const toc = [
  { id: "conclusion", label: "福岡IT転職市場の特徴" },
  { id: "market", label: "福岡のIT企業集積と特徴" },
  { id: "workstyle", label: "働き方の選択肢（移住×リモート含む）" },
  { id: "salary", label: "福岡のITエンジニアの年収（統計データ）" },
  { id: "agents", label: "福岡エリアに対応するエージェント" },
  { id: "howto", label: "転職・移住の進め方" },
  { id: "fit", label: "福岡転職が向いている人・向いていない人" },
  { id: "middle", label: "30代・40代エンジニアの視点" },
  { id: "faq", label: "よくある質問" },
];

const fitYes = [
  "スタートアップ・自社開発で裁量や成長機会を重視したい",
  "住居費を抑え、可処分所得やQOLを上げる移住を検討している",
  "都市機能とコミュニティの活発さの両方を大切にしたい",
  "首都圏のフルリモート求人も含めて柔軟に選択肢を広げたい",
];

const fitNo = [
  "大企業の安定性や手厚い福利厚生を最優先したい（首都圏の方が母数が多い）",
  "特定領域の超大規模プロダクト開発に限定して携わりたい",
  "出社不要のフルリモートのみを希望し、移住や地元出社は考えていない（求人選びで明示が必要）",
];

const salaryByAge = [
  { age: "20代", salary: "約378万円", note: "第二新卒〜若手の層です。ポテンシャル採用も多く見られます。" },
  { age: "30代", salary: "約499万円", note: "実務リーダー・専門性で評価される中核層です。" },
  { age: "40代", salary: "約618万円", note: "マネジメントや高度専門で年収が伸びやすい層です。" },
  { age: "50代", salary: "約685万円", note: "管理職・技術顧問など役割で差が大きい層です。" },
];

const agents = [
  {
    name: "レバテックキャリア",
    href: "/review/levtech/",
    point:
      "IT/Web領域に特化したエージェントです。技術理解の高いアドバイザーが特徴で、スタートアップ・自社開発を志向するエンジニアと相性が良いといえます。首都圏中心とされますが、フルリモート求人で福岡在住でも選択肢を広げやすくなります。",
  },
  {
    name: "ワークポート",
    href: "/review/workport/",
    point:
      "全国47都道府県56拠点を構える総合型のエージェントです。IT・ゲーム領域に強みを持ち、地方在住者からの相談にも対応しています。レスポンスの速さに定評があり、未経験歓迎求人も比較的多く見られます。",
  },
  {
    name: "doda ITエンジニア",
    href: "/review/doda-it/",
    point:
      "全国対応の総合型エージェントです。検索・エージェント・スカウトを組み合わせたハイブリッド型で、福岡の地元求人から首都圏のフルリモート求人まで幅広く探しやすくなります。求人量の多さが強みです。",
  },
  {
    name: "Green",
    href: "/review/green/",
    point:
      "成功報酬型の転職サイトです（ダイレクトリクルーティング）。IT/Webベンチャー・スタートアップの求人に強みがあり、カジュアル面談で社風を把握しやすくなります。仲介サポートはない点に留意が必要です。",
  },
];

const faqs = [
  {
    q: "福岡のITエンジニアの年収はどのくらいですか？",
    a: "厚生労働省「令和7年賃金構造基本統計調査」の都道府県別・職種別の表から当サイトが算出した福岡県の年収の目安は、ソフトウェア作成者が約517万円（全国約579万円・47都道府県で25位）、システムコンサルタント・設計者が約781万円（全国約889万円・11位）、その他の情報処理・通信技術者が約559万円（全国約610万円・23位）です。福岡市だけの値は公表されていません。いずれも平均値で、提示額はスキルや経験によって異なります。",
  },
  {
    q: "福岡がスタートアップに前向きな都市と言われるのはなぜですか？",
    a: "福岡市は創業・スタートアップ支援に積極的な都市として広く知られており、官民連携の支援拠点やエンジニア向けコミュニティ・勉強会が活発という定性的な評価があります。具体的な企業数や支援制度の最新内容は時期により変わるため、断定は避け、最新情報は公式の発表をご確認ください。",
  },
  {
    q: "東京から福岡への移住転職は現実的ですか？",
    a: "フルリモート前提であれば現実的な選択肢です。居住地を福岡に移し、首都圏企業の年収水準を保ちながら福岡の生活コストで暮らすという働き方を選ぶエンジニアもいます。一方、出社頻度のある求人では通勤・出張の負担を見積もる必要があります。求人ごとの出社要件を早めにご確認ください。",
  },
  {
    q: "福岡でフルリモートの求人は見つかりますか？",
    a: "福岡拠点の企業でもハイブリッドやフルリモートの選択肢が広がっているほか、首都圏企業のフルリモート求人に福岡在住のまま応募する方法もあります。エージェントに『福岡在住・フルリモート希望』と明確に伝えると、対象求人を絞り込んでもらいやすくなります。",
  },
  {
    q: "福岡のIT転職におすすめのエージェントは？",
    a: "IT特化で技術理解を重視するならレバテックキャリア、拠点網の広さとスピードを重視するならワークポート、求人量を重視するならdoda、スタートアップ志向ならダイレクトリクルーティングのGreenが候補です。複数併用して提案傾向を比較するのがおすすめです。",
  },
  {
    q: "福岡は生活コストが安いと聞きますが本当ですか？",
    a: "一般に住居費は首都圏より抑えやすいとされ、可処分所得の観点で利点があるとされています。ただし個々の家賃・生活費は条件次第で大きく異なるため、額面年収と生活コストの両面で具体的に試算して判断するのが確実です。",
  },
  {
    q: "福岡でスタートアップに転職する場合の注意点は？",
    a: "スタートアップは裁量や成長機会が大きい一方、事業フェーズによって安定性やストックオプションの扱いが異なります。給与・待遇・株式条件・キャッシュポジションなどを面談で具体的に確認することが重要です。大企業との違いは、スタートアップと大企業の比較記事もあわせて参考にしてください。",
  },
];

export default function FukuokaAreaPage() {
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
      <ArticleJsonLd
        title="福岡のIT転職｜エンジニアの年収目安は約517万〜781万円・移住とエージェント4社【2026年】"
        description="福岡のIT転職を、厚生労働省の統計から解説します。職種別の年収を東京・大阪・熊本と比較し、働き方、移住の進め方、対応エージェントを整理しました。"
        url="/area/fukuoka/"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "エリア別ガイド" },
          { name: "福岡のIT転職事情" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          福岡のIT転職｜エンジニアの年収目安は約517万〜781万円・移住とエージェント4社【2026年】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月15日 | 福岡エリアのIT転職ガイド
        </p>

        <section className="mb-8">
          <p className="text-slate-600 leading-relaxed">
            福岡は、創業・スタートアップ支援に前向きな都市として広く知られ、エンジニア向けのコミュニティや勉強会が活発な土地柄です。加えて、住居費を抑えやすく生活コストの面で移住先として注目される都市でもあります。本記事では、公開情報をベースに福岡のIT転職市場の特徴、働き方の選択肢、年代別の年収の考え方、エリア対応エージェントを30代・40代向けに整理します。
          </p>
        </section>

        <DataNote
          surveyedAt="2026年12月"
          sources={[
            "厚生労働省「令和7年賃金構造基本統計調査」都道府県別第3表（職種（特掲）・産業計・男女計）",
            "レバテック公表の年代別平均年収（2025年）",
            "経済産業省 IT人材需給に関する調査（2019年3月公表）",
            "各エージェント公式・転職メディア集計",
          ]}
        />

        {/* 市場の特徴 */}
        <section id="conclusion" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border-l-4 border-blue-500 rounded-r-lg p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">福岡IT転職市場の特徴</h2>
            <p className="text-sm text-blue-900 leading-relaxed mb-3">
              福岡のIT転職は「スタートアップ・自社開発を志向するエンジニア」と「生活コストを抑えてQOLを上げたい移住希望者」の双方に選択肢が広い市場です。地元のWeb/スタートアップ求人と、首都圏のフルリモート求人を組み合わせて考えると、年収と働き方のバランスを取りやすくなります。
            </p>
            <ul className="text-sm text-blue-900 space-y-1.5">
              <li>・<strong>福岡県の年収目安は、ソフトウェア作成者が約517万円、システムコンサルタント・設計者が約781万円</strong>です（令和7年賃金構造基本統計調査から当サイト算出・<a href="#salary" className="underline">年収の統計</a>）</li>
              <li>・IT関連3職種の働き手は約2.7万人で、全国5位の規模です</li>
              <li>・スタートアップ支援で知られ、Web/自社開発のコミュニティが活発です</li>
              <li>・住居費を抑えやすく、可処分所得の観点で移住先としての利点があります</li>
              <li>・首都圏フルリモート求人を併用すれば年収水準の選択肢が広がります</li>
            </ul>
          </div>
        </section>

        {/* 目次 */}
        <nav className="mb-10 bg-slate-50 border border-slate-200 rounded-lg p-5">
          <p className="font-bold text-slate-800 mb-3 text-sm">目次</p>
          <ol className="space-y-2 text-sm">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-petrol hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 市場 */}
        <section id="market" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">福岡のIT企業集積と特徴</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            福岡のIT市場を語るうえで欠かせないのが、スタートアップに前向きな都市文化です。福岡市は創業支援に積極的な都市として広く知られ、エンジニア向けのイベントや勉強会、コワーキング拠点を中心としたコミュニティが活発という定性的な評価があります。経済産業省が2019年3月に公表した「IT人材需給に関する調査」では2030年に最大約79万人のIT人材不足が試算されており、地方の中核都市である福岡でもDX・開発人材の需要は構造的に続くと見られます。
          </p>
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 text-sm mb-2">天神・博多エリア</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                天神は再開発が進むビジネス中心地として知られ、IT企業の拠点やWeb系・自社開発の企業が見られます。博多駅周辺はSIerや受託開発企業が集まりやすく、業務系システムの案件も多い土地柄です。都市機能が集約されており、出社・ハイブリッドいずれの働き方も選びやすいのが特徴です。
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 text-sm mb-2">スタートアップ・自社開発の層</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                福岡はスタートアップ支援で知られる都市として、Web/SaaS・自社開発を志向するエンジニアの受け皿が比較的厚いとされます。カジュアル面談を通じて社風を確かめながら選べる求人も見られ、裁量や成長機会を重視する人に向いた選択肢があります。一方で事業フェーズによる安定性の違いは、個別に確認が必要です。
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 text-sm mb-2">求められるスキルの傾向</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Web/SaaS寄りの領域では一般的なWebアプリ開発スタック、クラウド、開発プロセスの経験が評価されやすい傾向があります。スタートアップでは少人数で幅広く担える柔軟性も重視されます。自分の経験が地元の自社開発に向くか、首都圏フルリモート求人に向くかを見極めることが、福岡での求人探しの起点になります。
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            ※ 上記は公開情報に基づく一般的な傾向の整理です。特定企業の求人数・採用数の断定は避けています。
          </p>
        </section>

        {/* 働き方 */}
        <section id="workstyle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">働き方の選択肢（移住×リモート含む）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            福岡で働くエンジニアの選択肢は、大きく次の3つに整理できます。年収・出社頻度・生活コストのどれを優先するかで、軸にすべきパターンが変わります。
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-petrol text-white text-xs font-bold shrink-0">A</span>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>地元企業に出社・ハイブリッドで勤務:</strong> 天神・博多の都市機能を活かしつつ、通勤負担を抑えて働けます。地域に根ざしたキャリアやコミュニティを重視する人に向きます。
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-petrol text-white text-xs font-bold shrink-0">B</span>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>福岡のスタートアップ・自社開発でハイブリッド:</strong> 裁量や成長機会を重視するキャリアです。カジュアル面談で社風を見極めながら、開発寄りのポジションを選べます。
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-petrol text-white text-xs font-bold shrink-0">C</span>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>福岡在住×首都圏企業のフルリモート:</strong> 福岡の生活コストを保ちつつ首都圏水準の年収を狙う選択肢です。
                <Link href="/area/remote/" className="text-petrol hover:underline">フルリモートIT転職ガイド</Link>
                や
                <Link href="/area/iiju/" className="text-petrol hover:underline">地方移住×IT転職ガイド</Link>
                もあわせて検討する価値があります。
              </p>
            </div>
          </div>
        </section>

        {/* 年収 */}
        <section id="salary" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">福岡のITエンジニアの年収（統計データ）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の賃金構造基本統計調査には、都道府県別・職種別の賃金の表があります。当サイトでは令和7年調査の都道府県別第3表から、IT関連の3職種について福岡県と全国、主要な都府県の値を抜き出し、年収の目安を算出しました。福岡市だけの値は公表されていないため、福岡県の値です。
          </p>
          <div className="overflow-x-auto mb-2">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-slate-100">
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">地域</th>
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">ソフトウェア作成者</th>
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">システムコンサルタント・設計者</th>
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">その他の情報処理・通信技術者</th>
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">3職種の労働者数（推計）</th>
                </tr>
              </thead>
              <tbody>
                {([
                  { area: "福岡", hl: true, sw: "約517万円（37.9歳）", sc: "約781万円（45.5歳）", ot: "約559万円（42.1歳）", n: "約2.7万人（全国の2.2%）" },
                  { area: "全国", sw: "約579万円（37.1歳）", sc: "約889万円（38.3歳）", ot: "約610万円（42.2歳）", n: "約120.7万人" },
                  { area: "東京", href: "/area/tokyo/", sw: "約592万円（36.1歳）", sc: "約953万円（35.7歳）", ot: "約654万円（42.7歳）", n: "約66.9万人（全国の55.4%）" },
                  { area: "大阪", href: "/area/osaka/", sw: "約552万円（36.6歳）", sc: "約713万円（39.5歳）", ot: "約584万円（42.3歳）", n: "約9.8万人（全国の8.1%）" },
                  { area: "愛知", href: "/area/nagoya/", sw: "約614万円（39.1歳）", sc: "約723万円（36.6歳）", ot: "約624万円（40.7歳）", n: "約6.3万人（全国の5.2%）" },
                  { area: "熊本", href: "/area/kumamoto/", sw: "約618万円（40.2歳）", sc: "約718万円（50.5歳）", ot: "約509万円（45.0歳）", n: "約0.4万人（全国の0.3%）" },
                ] as { area: string; href?: string; hl?: boolean; sw: string; sc: string; ot: string; n: string }[]).map((r, i) => (
                  <tr key={i} className={r.hl ? "bg-blue-50" : i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-3 py-2 border border-slate-200 font-bold">{r.href ? <Link href={r.href} className="text-petrol hover:underline">{r.area}</Link> : r.area}</td>
                    <td className="px-3 py-2 border border-slate-200">{r.sw}</td>
                    <td className="px-3 py-2 border border-slate-200">{r.sc}</td>
                    <td className="px-3 py-2 border border-slate-200">{r.ot}</td>
                    <td className="px-3 py-2 border border-slate-200">{r.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            出典: 厚生労働省「令和7年賃金構造基本統計調査」都道府県別第3表（一般労働者・産業計・男女計／e-Stat 統計表ID 000040421195〜000040421198、2026年12月14日取得）。年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出しました（括弧内は平均年齢）。きまって支給する現金給与額には残業代などの超過労働給与を含みます。労働者数は調査結果からの推計値で、労働者数の少ない県は値が振れやすい点にご注意ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            福岡は、<strong>職種によって全国との差が大きく異なります</strong>。ソフトウェア作成者は約517万円で47都道府県中25位と、東京（約592万円）より約75万円低い水準です。システムコンサルタント・設計者は約781万円で11位ですが、平均年齢が45.5歳と全国（38.3歳）より高く、経験を積んだ層の値である点に注意が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT関連3職種の働き手は約2.7万人で、東京・神奈川・大阪・愛知に次ぐ全国5位です。移住を検討する場合、東京との差の約75万円（ソフトウェア作成者の平均値どうしの比較）を、家賃などの支出の差と比べることが1つの判断材料になります。以下は、年代別の水準を確認するための全国の参考値（レバテック公表・2025年）です。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse min-w-[560px]">
              <thead>
                <tr className="bg-slate-100">
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">年代</th>
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">正社員SE平均年収（2025年・全国）</th>
                  <th className="text-left px-3 py-3 border border-slate-200 font-medium">補足</th>
                </tr>
              </thead>
              <tbody>
                {salaryByAge.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="px-3 py-3 border border-slate-200 font-medium">{row.age}</td>
                    <td className="px-3 py-3 border border-slate-200 font-bold text-petrol">{row.salary}</td>
                    <td className="px-3 py-3 border border-slate-200 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            ※ 出典: レバテック公表の年代別平均年収（2025年・正社員SE）。年収1,000万円以上の割合は30代8.01%・40代12.67%とされています。いずれも全国の値で、福岡エリア限定の数値ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            福岡で年収を考えるときは、額面と生活コストのバランスが鍵になります。住居費を抑えやすいエリアでは、同じ額面でも可処分所得が増えやすい一方、首都圏のフルリモート求人を選べば、福岡の生活コストのまま高めの額面を狙える可能性もあります。年代別の考え方は
            <Link href="/knowledge/salary-30s/" className="text-petrol hover:underline">30代の年収アップ</Link>
            ・
            <Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代の年収戦略</Link>
            も参考にしてください。
          </p>
        </section>

        {/* エージェント */}
        <section id="agents" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">福岡エリアに対応するエージェント</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            福岡での転職は、全国対応の総合型と、技術理解の高いIT特化型・ダイレクトリクルーティングを組み合わせるのが基本戦略です。ワークポートは全国47都道府県56拠点を構えており、地方在住からの相談に向いています。
          </p>
          <div className="space-y-4">
            {agents.map((a, i) => (
              <div key={i} className="bg-petrol-soft rounded-lg p-5">
                <h3 className="font-bold text-blue-800 mb-2">
                  {i + 1}.{" "}
                  <Link href={a.href} className="hover:underline">
                    {a.name}
                  </Link>
                </h3>
                <p className="text-sm text-petrol-deep leading-relaxed">{a.point}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">
            ※ 各社の対応エリア・求人傾向は時点により変動します。複数社の比較は
            <Link href="/compare/agents/" className="text-petrol hover:underline">IT転職エージェント比較</Link>
            、リモート求人特化の比較は
            <Link href="/compare/remote-agents/" className="text-petrol hover:underline">リモート求人に強いエージェント比較</Link>
            を参照してください。
          </p>
        </section>

        {/* 進め方 */}
        <section id="howto" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・移住の進め方</h2>
          <div className="space-y-3">
            {[
              { step: "1", title: "軸を決める", desc: "「地元の自社開発」「スタートアップ」「首都圏フルリモート」のどれを中心に据えるかを先に決めます。提案される求人の質が変わります。" },
              { step: "2", title: "エージェントを2〜3社登録", desc: "IT特化型と全国対応の総合型を組み合わせ、スタートアップ志向ならGreenのようなダイレクト型も加えます。" },
              { step: "3", title: "出社要件・移住計画を確認", desc: "求人ごとの出社頻度を確認し、移住を伴う場合は引っ越し・住居費の試算を並行して進めます。" },
              { step: "4", title: "職務経歴書で強みを言語化", desc: "幅広く担える柔軟性やドメイン経験など、福岡市場で評価されやすい要素を具体的に示します。" },
              { step: "5", title: "額面＋生活コストで意思決定", desc: "複数の提案を比べ、額面だけでなく生活コスト・働き方を含めて総合判断します。" },
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-3 border border-slate-200 rounded-lg p-4">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-slate-800 text-white text-xs font-bold shrink-0">{s.step}</span>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm mb-1">{s.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 向き不向き */}
        <section id="fit" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">福岡転職が向いている人・向いていない人</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エリアには「合う・合わない」があります。福岡の市場特性を踏まえ、どんな志向の人が力を発揮しやすいかを整理しました。あくまで傾向であり、最終的には個々の求人とのマッチングで判断するのが基本です。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-green-200 bg-green-50 rounded-lg p-5">
              <h3 className="font-bold text-green-800 text-sm mb-3">向いている人</h3>
              <ul className="space-y-2">
                {fitYes.map((t, i) => (
                  <li key={i} className="text-sm text-green-900 leading-relaxed flex gap-2">
                    <span className="shrink-0">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-slate-200 bg-slate-50 rounded-lg p-5">
              <h3 className="font-bold text-slate-700 text-sm mb-3">慎重に検討したい人</h3>
              <ul className="space-y-2">
                {fitNo.map((t, i) => (
                  <li key={i} className="text-sm text-slate-700 leading-relaxed flex gap-2">
                    <span className="shrink-0">−</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            「慎重に検討したい人」に当てはまっても、福岡在住のまま首都圏のフルリモート求人を狙えば、希望と地域を両立できる場合があります。スタートアップ志向か安定志向か、地元出社かフルリモートかを面談で言語化しておくと、提案のミスマッチを防げます。
          </p>
        </section>

        {/* 30代40代視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代エンジニアの視点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            福岡は、30代・40代のミドルエンジニアが「働き方とQOLを見直す」転職先として検討しやすい市場です。スタートアップで裁量を広げる道も、首都圏の年収を保ちつつ生活コストを下げる道も選べます。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 text-sm mb-2">30代の進め方</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                技術の市場価値を高めつつ、スタートアップで裁量を広げるか、フルリモートで首都圏案件を経験するかを意識的に選ぶフェーズです。生活基盤を整えながらキャリアの幅を広げやすい時期です。
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 text-sm mb-2">40代の進め方</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                マネジメントや高度専門など役割で評価される段階です。安定性と裁量のバランスを見極め、移住によるQOL向上と年収水準を両立できる形を選ぶのが現実的です。
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            年代別の市場感は
            <Link href="/age/30s/" className="text-petrol hover:underline">30代の転職</Link>
            ・
            <Link href="/age/40s/" className="text-petrol hover:underline">40代の転職</Link>
            、スタートアップと大企業の違いは
            <Link href="/knowledge/startup-vs-enterprise/" className="text-petrol hover:underline">スタートアップvs大企業</Link>
            もあわせてご覧ください。
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-10 scroll-mt-20">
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

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">福岡のIT転職・移住を始める</h2>
          <p className="text-blue-100 text-sm mb-4">
            スタートアップから首都圏フルリモートまで、幅広い選択肢があります。エリア対応のエージェントに相談して、年収と働き方のバランスが取れる選択肢を見つけてください。
          </p>
          <Link
            href="/#ranking"
            className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors"
          >
            おすすめエージェントランキングを見る
          </Link>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "フルリモートIT転職ガイド", href: "/area/remote/" },
              { name: "地方移住×IT転職ガイド", href: "/area/iiju/" },
              { name: "名古屋のIT転職事情", href: "/area/nagoya/" },
              { name: "スタートアップvs大企業", href: "/knowledge/startup-vs-enterprise/" },
              { name: "リモート求人に強いエージェント比較", href: "/compare/remote-agents/" },
              { name: "IT転職エージェント10社比較", href: "/compare/agents/" },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors"
              >
                {item.name} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
