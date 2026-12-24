import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";
import AffCta from "@/components/AffCta";
import PlacementStats from "@/components/PlacementStats";

const TITLE = "アクシスコンサルティング（AXIS Agent）の評判｜年653人の就職実績";
const DESCRIPTION =
  "アクシスコンサルティング（AXIS Agent）の評判を、厚生労働省に届け出た就職者数653人・早期離職1.1％、決算資料の入社決定の内訳（コンサル約7割・事業会社約3割）、公式の転職事例から検証します。エンジニアのコンサル転職向けです。";
const URL = "/review/axis-consulting/";

export const metadata: Metadata = {
  alternates: { canonical: "/review/axis-consulting/" },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "要点（どんな人向けか）" },
  { id: "basic", label: "基本データ表（2026年12月24日確認）" },
  { id: "placement", label: "就職者数と早期離職（厚生労働省）" },
  { id: "results", label: "入社先の内訳（決算資料）" },
  { id: "scope", label: "コンサル特化＝純開発志向には不向き" },
  { id: "strength", label: "特徴・強み" },
  { id: "voices", label: "評判の根拠と公式の転職事例" },
  { id: "caution", label: "注意点" },
  { id: "salary", label: "30代・40代の年収相場データ" },
  { id: "middle", label: "エンジニアからコンサルへのキャリアチェンジ視点" },
  { id: "fit", label: "向いている人／向いていない人" },
  { id: "flow", label: "登録から内定までの5ステップ" },
  { id: "compare", label: "他社との比較・使い分け" },
  { id: "faq", label: "よくある質問" },
];

const basicData: [string, string][] = [
  ["運営会社", "アクシスコンサルティング株式会社（2002年設立・2023年東証グロース上場）"],
  ["サービス名", "AXIS Agent（旧称：アクシスコンサルティング）"],
  ["サービス類型", "コンサル業界特化の転職エージェント（CxO層ネットワーク）"],
  ["非公開求人比率", "約78%（公式トップ・2026年12月24日確認／公開求人の総数は記載なし）"],
  ["支援実績（公式）", "創業から20年間で現役コンサルタント10,000人以上・転職志望者約100,000名を支援／BIG4コンサルタントの3人に1人が登録（2026年5月時点）"],
  ["対象", "コンサルファーム転職／ポストコンサル／IT・DXコンサル／CxO"],
  ["得意領域", "コンサル業界の知識・選考対策、非公開ハイクラス求人"],
  ["許可番号", "有料職業紹介 13-ユ-010759（許可年月日 2002年7月1日）"],
  ["キャリアアドバイザー", "公式の紹介ページに84名を掲載（2026年12月24日）"],
  ["対応エリア", "東京本社。関西への転職の案内ページがあり、遠方の人は電話などでの面談に対応（公式）"],
  ["料金", "求職者無料"],
];

const fitYes = [
  "エンジニアからITコンサル・PM・DX人材へキャリアチェンジしたい30〜40代",
  "技術力を土台に、上流・経営に近い立場で価値を出したい",
  "年収を一段上げる手段としてコンサル業界を検討している",
  "コンサルファーム特有の選考（ケース面接等）の対策を受けたい",
  "非公開のコンサル・ポストコンサル求人を知りたい",
];

const fitNo = [
  "純粋な開発職にこだわり、コードを書き続けたい（IT特化型が向く）",
  "コンサル業界に関心がなく、事業会社のエンジニアを探している",
  "コンサル・事業会社の企画職以外の求人を幅広く見たい",
  "コンサル特有の働き方（高負荷・論理思考の徹底）に抵抗がある",
];

const flow = [
  {
    step: "STEP1",
    title: "無料登録（約5分）",
    body: "公式サイト（AXIS Agent）から経歴・希望を入力します。コンサル未経験でも登録可能です。なぜコンサル／DXに進みたいかを軽く整理しておくと面談がスムーズです。",
  },
  {
    step: "STEP2",
    title: "コンサルタントとの面談",
    body: "コンサル業界に精通した担当と面談します（オンライン可）。エンジニア経験をコンサルでどう活かすか、狙えるファーム・ポジションのレンジをすり合わせます。",
  },
  {
    step: "STEP3",
    title: "求人紹介・応募",
    body: "非公開求人（比率約78%）を含むコンサル・ポストコンサル求人の紹介を受け、応募先を決定します。ファームごとの特徴の説明を受けてから選べます。",
  },
  {
    step: "STEP4",
    title: "選考対策（ケース面接等）",
    body: "コンサル特有のケース面接・フェルミ推定・志望動機の整理など、業界特化の選考対策を受けます。ここがアクシスの最大の価値といえます。",
  },
  {
    step: "STEP5",
    title: "内定・条件交渉・入社",
    body: "内定後の条件交渉をサポートします。キャリアチェンジでも年収を上げられるケースがある一方、入社後のギャップを避けるため働き方の確認も行います。",
  },
];

const faqs = [
  {
    q: "アクシスコンサルティングとAXIS Agentは同じですか？",
    a: "同じサービスです。アクシスコンサルティング株式会社が運営する転職エージェントで、サービス名は「AXIS Agent」です。社名・サービス名の表記が併存しているため混同されがちですが、別物ではありません。本記事では新旧を併記しています。",
  },
  {
    q: "純粋な開発職を続けたいエンジニアにも向いていますか？",
    a: "向いていません。アクシスコンサルティング（AXIS Agent）はコンサル業界に特化したエージェントで、ITコンサル・PM・DX人材といった上流・経営に近いポジションが中心です。コードを書き続けたい・純粋な開発職にこだわる場合は、レバテックキャリアなどのIT特化エージェントが本筋です。アクシスは『エンジニアからコンサル／DX人材へキャリアチェンジしたい』場合に限って有効、という位置づけで考えてください。",
  },
  {
    q: "エンジニアからITコンサルやDX人材に転身できますか？",
    a: "可能性はあります。技術力を土台に上流・経営に近い立場で価値を出したい層には、コンサル業界特化のアクシスが適しています。ただし、なぜコンサル／DXに進みたいのかをエンジニア経験と結びつけて言語化できることが重要です。キャリアチェンジの全体像や適性は、当サイトの『エンジニアからコンサルへ』の記事で詳しく解説しているので、方向性に迷う場合はそちらを先に読むことをおすすめします。",
  },
  {
    q: "非公開求人はどのくらいありますか？",
    a: "非公開求人の比率は約78%とされています（公開求人の総数は公式に記載なし）。CxO層ネットワークを通じて、表に出ないコンサル・ポストコンサルのハイクラス求人を扱う点が特徴です。",
  },
  {
    q: "地方在住でも使えますか？",
    a: "公式FAQでは、遠方の人も電話などで面談や相談ができると案内しています。関西への転職を扱う専用の案内ページもあります。それ以外の地域で勤務したい場合は、希望地の求人があるかを面談で確認してください。",
  },
  {
    q: "アクシスコンサルティングの評判は信頼できますか？",
    a: "当サイトで件数と点数を確認できた利用者の口コミサイトはありません。代わりに、厚生労働省への届出では令和7年度の就職者653人に対し6か月以内の離職は7人（1.1％）、決算資料では2026年6月期の第3四半期累計で496人の入社が決まっています。",
  },
  {
    q: "登録は無料ですか？",
    a: "求職者は無料です。求人紹介・選考対策・条件交渉まで費用はかかりません。費用は採用企業側が負担する仕組みです。",
  },
  {
    q: "コンサルではなく年収アップだけが目的でも使えますか？",
    a: "年収アップを「コンサル業界への転身」という手段で実現したい場合には有効ですが、コンサルに関心がなく単に高年収を狙うだけなら、ハイクラス・ミドル特化のJACリクルートメントやスカウト型のdoda Xの方が幅広く合います。アクシスはあくまでコンサル特化である点を踏まえて選んでください。",
  },
];

const related = [
  { name: "エンジニアからコンサルへのキャリア", href: "/career/engineer-to-consultant/" },
  { name: "JACリクルートメントの評判（ハイクラス・ミドル特化）", href: "/review/jac-recruitment/" },
  { name: "明光キャリアパートナーズの評判（明光義塾グループ）", href: "/review/meiko-career/" },
  { name: "ハイクラス向けエージェント比較", href: "/compare/highclass/" },
  { name: "40代エンジニア向けエージェント比較", href: "/compare/40s-agents/" },
  { name: "40代エンジニアの転職リアル", href: "/age/40s/" },
  { name: "自己分析でキャリアの軸を決める", href: "/knowledge/self-analysis/" },
];

export default function AxisConsultingReview() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "評判・口コミ一覧", href: "/review/" },
          { name: "アクシスコンサルティング" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          アクシスコンサルティング（AXIS Agent）の評判・口コミ【就職実績と決算資料で検証】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月24日 ｜ 厚生労働省への届出データと決算資料で検証
        </p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          アクシスコンサルティング（サービス名：AXIS Agent）は、コンサル業界に特化した転職エージェントです。CxO層ネットワークを背景に、コンサルファーム転職・ポストコンサル・IT／DXコンサル・CxOポジションを扱います。本記事では、国への届出と上場企業としての決算資料から就職実績を確認し、コンサルへのキャリアチェンジを考える30代・40代エンジニアの視点で整理します。
        </p>
        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "アクシスコンサルティング（AXIS Agent）公式",
            "厚生労働省 人材サービス総合サイト・job tag",
            "アクシスコンサルティング 2026年6月期 第3四半期決算短信",
          ]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">このような方におすすめ</h2>
            <p className="text-sm text-blue-900 mb-3">
              <span className="font-bold">総合評価：エンジニアから「ITコンサル・PM・DX人材」へキャリアチェンジしたい30〜40代に有効です</span>。要約すると「技術力を土台に、上流・経営に近い立場へ進みたい」人向けのエージェントです。
            </p>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・コンサル業界特化の選考対策（ケース面接等）とCxO層ネットワークが強みです。非公開求人比率は約78%です。</li>
              <li>・令和7年度の就職者は653人、6か月以内の離職は7人（1.1％）です（厚生労働省への届出）。</li>
              <li>・<span className="font-bold">純粋な開発職にこだわる人には不向き</span>。入社先の約7割はコンサルティング会社です。</li>
            </ul>
          </div>
        </section>

        {/* 目次 */}
        <nav aria-label="目次" className="mb-10 border border-slate-200 rounded-xl p-5 bg-white">
          <p className="font-bold text-slate-800 mb-3 text-sm">目次</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-petrol-deep">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="hover:underline">
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 基本データ */}
        <section id="basic" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            基本データ表（2026年12月24日確認）
          </h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basicData.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">
                      {label}
                    </th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            ※非公開求人比率約78%と支援実績は公式トップの記載です（2026年12月24日確認）。公開求人の総数は公式に記載がありません。設立（2002年）・上場（2023年3月28日 東証グロース）は日本取引所グループの上場資料によります。社名・サービス名（アクシスコンサルティング／AXIS Agent）は併記しています。
          </p>
        </section>

        <PlacementStats company="axis">
          <p>令和2年度からの6年間、就職者は年466〜661人で推移し、6か月以内の離職は毎年11人以下です。離職の割合は0.6〜1.7％で、割合を算出できる3社の中で最も低い値です。</p>
          <p>企業が払う手数料の実績率は50.3％と高めです。年収の高いコンサルタント職の採用支援が中心であることを反映した水準と考えられます。求職者の負担はありません。</p>
        </PlacementStats>

        {/* 入社先の内訳 */}
        <section id="results" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社先の内訳（2026年6月期 第3四半期決算短信）</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4"><table className="w-full text-sm"><thead><tr className="bg-slate-100"><th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">入社先</th><th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">前年同期</th><th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">2026年6月期</th><th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">増減</th></tr></thead><tbody>
            <tr><th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">コンサルティング会社</th><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">303人</td><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">345人（69.6％）</td><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">＋42人</td></tr>
            <tr><th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">事業会社</th><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">120人</td><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">151人（30.4％）</td><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">＋31人</td></tr>
            <tr><th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">合計</th><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">423人</td><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">496人</td><td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">＋73人（17.3％）</td></tr>
          </tbody></table></div>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">運営会社は上場企業のため、入社決定の人数を決算資料で公開しています。2025年7月〜2026年3月の9か月間に496人の入社が決まり、約7割がコンサルティング会社、約3割が事業会社でした。割合は当サイトで計算した値です。</p>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">同じ資料では、マネージャー以上の採用支援案件を安定して確保していると説明されています。未経験からの応募では、管理職層より紹介できる求人が絞られる可能性があるため、面談で応募できる職位を確認してください。</p>
        </section>

        {/* コンサル特化＝純開発には不向き */}
        <section id="scope" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            コンサル特化＝純開発志向のエンジニアには不向き
          </h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="text-sm text-amber-900 leading-relaxed">
              アクシスコンサルティング（AXIS Agent）は<span className="font-bold">純粋な開発職にこだわるエンジニアには向いていません</span>。コンサル業界に特化しており、ITコンサル・PM・DX人材といった上流・経営に近いポジションが中心だからです。
            </p>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            「コードを書き続けたい」「事業会社の開発組織で技術を深めたい」という志向なら、IT特化エージェント（レバテックキャリア等）が本筋です。アクシスは<span className="font-bold text-slate-700">「エンジニアとしての技術力を土台にしつつ、コンサル／DX人材へキャリアチェンジしたい」場合に限って有効</span>、という位置づけで考えてください。
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            そもそもコンサルに進むべきか迷っている段階なら、まず当サイトの
            <Link href="/career/engineer-to-consultant/" className="text-petrol-deep underline">エンジニアからコンサルへのキャリア</Link>
            の記事で、向き不向き・年収・働き方の現実を確認することをおすすめします。方向性が定まってからアクシスのような特化エージェントに相談する方が、ミスマッチを避けられます。
          </p>
        </section>

        <AffCta slug="axis-agent" heading="アクシスコンサルティング（AXIS Agent）の公式サイト" />

        {/* 強み */}
        <section id="strength" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">アクシスコンサルティングの特徴・強み</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">1. コンサル業界特化の選考対策</h3>
              <p className="text-sm text-petrol-deep">
                ケース面接・フェルミ推定・志望動機の整理など、コンサルファーム特有の選考に踏み込んだ対策を受けられるのが最大の価値です。一般的な総合エージェントでは得にくい、ファームごとの傾向に基づく支援が期待できます。公式FAQには、コンサルティング会社の面接を想定した模擬面接を行うと書かれています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">2. CxO層ネットワークと非公開求人</h3>
              <p className="text-sm text-petrol-deep">
                CxO層とのネットワークを背景に、非公開求人比率は約78%です。表に出ないコンサル・ポストコンサルのハイクラスポジションを扱い、選択肢を広げられます。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">3. 平均3年以上の支援期間と面接のフィードバック</h3>
              <p className="text-sm text-petrol-deep">
                公式は平均の転職支援期間を3年以上と案内しており、すぐに転職しない段階から相談できます。模擬面接や、面接後に合否の理由と次回の留意点を伝える支援も公式FAQに記載があります。
              </p>
            </div>
          </div>
        </section>

        {/* 評判の根拠 */}
        <section id="voices" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">評判の根拠と公式の転職事例</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">以前は社員向けの口コミサイトをもとに評判の傾向を掲載していましたが、転職支援の利用者の評価ではなく件数も示せないため削除しました。現時点で、件数と点数を確認できた利用者の口コミサイトはありません。</p>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">利用者の声として確認できるのは、公式サイトの「転職（キャリア）事例・体験談」です。一覧の1〜3ページ目に載っている54本のうち、エンジニア・プログラマー・SEのタグがついた事例は27本で、半数を占めます。二次請け・三次請けのSEからITコンサルタントへ移った事例や、1年の離職期間を挟んだ事例も含まれます。</p>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">いずれも運営会社が選んで掲載した成功事例であり、古い年代の事例も含まれます。利用者全体の評価を表すものではありません。</p>
        </section>

        {/* 注意点 */}
        <section id="caution" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">注意点</h2>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg p-5"><h3 className="font-bold text-slate-800 mb-2 text-sm">純粋な開発職の求人は多くありません</h3><p className="text-sm text-slate-600 leading-relaxed">入社先の約7割はコンサルティング会社で、事業会社の求人もDX推進やIT戦略などの企画職が中心です。開発を続けたい場合は、IT特化のエージェントを併用してください。</p></div>
            <div className="border border-slate-200 rounded-lg p-5"><h3 className="font-bold text-slate-800 mb-2 text-sm">公開求人だけでは比較しにくいサービスです</h3><p className="text-sm text-slate-600 leading-relaxed">求人の約78％が非公開で、公開求人も基本的に社名を伏せて掲載されています（公式FAQ）。登録前に求人の質を見比べることは難しいため、面談で紹介できる企業名と職位を確認してください。</p></div>
            <div className="border border-slate-200 rounded-lg p-5"><h3 className="font-bold text-slate-800 mb-2 text-sm">転職の案内以外の連絡が届くことがあります</h3><p className="text-sm text-slate-600 leading-relaxed">公式FAQでは、企業からの依頼にもとづくヘッドハンティングも行っていると説明しています。登録していない人に連絡が届く場合があるのはこのためです。</p></div>
          </div>
        </section>

        {/* 年収相場データ */}
        <section id="salary" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアの年収相場データ
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            コンサルへの転身は年収アップの手段になり得ますが、その妥当性を判断するには、まずエンジニアとしての現在地（相場）を把握しておくことが大切です。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <tbody>
                {([
                  ["システムエンジニア（受託開発）平均年収", "約578.5万円"],
                  ["同・平均年齢", "約37.1歳"],
                  ["コンサル転身で狙う方向性", "上流・経営に近いポジションでの年収アップ"],
                ] as [string, string][]).map(([a, b], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/2 border-b border-slate-200 align-top">
                      {a}
                    </th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            厚労省 job tag「システムエンジニア（受託開発）」の平均年収は578.5万円・平均年齢37.1歳です（権威データ）。コンサルファームはこの水準より上の年収レンジを提示するケースもありますが、その分だけ求められる論理的思考力・成果へのプレッシャーも上がります。年収だけでなく働き方の変化も含めて、転身の是非を判断することが重要です。
          </p>
          <p className="text-xs text-slate-400">
            ※出典：厚生労働省 job tag。年収は職種・地域・経験・ファームにより大きく異なります。
          </p>
        </section>

        {/* キャリアチェンジ視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            エンジニアからコンサルへのキャリアチェンジ視点（30代・40代）
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              当サイトはミドルエンジニアの転職を扱う立場から、アクシスコンサルティングを「コンサル／PM／DXへのキャリアチェンジを決めた人が使う特化エージェント」と位置づけます。裏を返せば、まだ純開発を続けたい人や、コンサルに迷いがある人が最初に登録する先ではありません。
            </p>
            <p>
              <span className="font-bold text-slate-700">30代の場合：</span>
              技術力を土台に、ITコンサル・DX人材として上流・経営に近い領域へ広げたいなら、転身のタイミングとして現実的な年代です。エンジニア経験（要件定義・技術選定・チームリード）はコンサルでも強みになります。面談前に「技術者としての強みをどうコンサルで活かすか」を言語化しておくと、選考対策が活きます。
            </p>
            <p>
              <span className="font-bold text-slate-700">40代の場合：</span>
              ポテンシャル採用の側面があるコンサル業界では、40代でのキャリアチェンジは30代より難度が上がる傾向があります。ただし、特定ドメインの深い知見やマネジメント経験を「DX推進・PMO・ITコンサル」として位置づけ直せれば道はあります。年収一段アップの手段として現実的かは、まず
              <Link href="/career/engineer-to-consultant/" className="text-petrol-deep underline">エンジニアからコンサルへのキャリア</Link>
              で適性を確認したうえで判断してください。
            </p>
            <p>
              経産省「IT人材需給に関する調査」（2019年公表の試算）では2030年に最大約79万人のIT人材不足が見込まれており、DX推進を担えるIT×コンサル人材への需要は構造的に底堅いと考えられます。純開発か、コンサル／上流かは優劣ではなく適性の問題です。自分の軸を定めてから特化エージェントを使うのが、後悔のない選択につながります。
            </p>
          </div>
        </section>

        {/* 向き不向き */}
        <section id="fit" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            向いている人／向いていない人チェックリスト
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-green-200 rounded-lg p-5">
              <h3 className="font-bold text-green-700 mb-3 text-sm">向いている人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {fitYes.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-600 shrink-0">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-red-200 rounded-lg p-5">
              <h3 className="font-bold text-red-700 mb-3 text-sm">向いていない人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {fitNo.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500 shrink-0">×</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 流れ */}
        <section id="flow" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録から内定までの流れ（5ステップ）</h2>
          <div className="space-y-3">
            {flow.map((f, i) => (
              <div key={i} className="flex gap-4 border border-slate-200 rounded-lg p-4">
                <div className="shrink-0 text-petrol-deep font-bold text-sm w-16">{f.step}</div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm mb-1">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 他社比較 */}
        <section id="compare" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">他社との比較・使い分け</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            アクシスはコンサル特化が強みです。コンサルに限らず上場・外資・管理職を広く狙うならJACリクルートメント、純開発を続けるならIT特化型が向きます。そもそもコンサルに進むべきか迷うなら、キャリアの方向性を整理してから特化エージェントを使うのが基本です。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/career/engineer-to-consultant/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              エンジニアからコンサルへのキャリア →
            </Link>
            <Link href="/review/jac-recruitment/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              JACリクルートメントの評判 →
            </Link>
            <Link href="/compare/highclass/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              ハイクラス向けエージェント比較 →
            </Link>
            <Link href="/knowledge/self-analysis/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              自己分析でキャリアの軸を決める →
            </Link>
          </div>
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

        {/* 評判・口コミの参照元 */}
        <section id="sources" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典（2026年12月24日確認）</h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li><a href="https://www.axc.ne.jp/" target="_blank" rel="nofollow noopener" className="text-petrol-deep underline hover:text-petrol">AXIS Agent 公式サイト（実績・非公開求人の比率）</a></li>
            <li><a href="https://www.axc.ne.jp/faq/" target="_blank" rel="nofollow noopener" className="text-petrol-deep underline hover:text-petrol">AXIS Agent よくあるご質問</a></li>
            <li><a href="https://www.axc.ne.jp/column/career-change-case/" target="_blank" rel="nofollow noopener" className="text-petrol-deep underline hover:text-petrol">AXIS Agent 転職（キャリア）事例・体験談</a></li>
            <li><a href="https://www2.jpx.co.jp/disc/93440/140120260513531630.pdf" target="_blank" rel="nofollow noopener" className="text-petrol-deep underline hover:text-petrol">アクシスコンサルティング株式会社 2026年6月期 第3四半期決算短信（PDF）</a></li>
          </ul>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">アクシスコンサルティング（AXIS Agent）に無料相談する</h2>
          <p className="text-blue-100 text-sm mb-4">
            コンサル・DXへのキャリアチェンジを決めたら、業界特化の選考対策を受けてみませんか？
          </p>
          <a href="https://www.axc.ne.jp/" target="_blank" rel="nofollow noopener" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">
            無料相談を予約する
          </a>
          <AffCta slug="axis-agent" heading="アクシスコンサルティング（AXIS Agent）の公式サイト" />
        </section>

        {/* 関連記事 */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {related.map((item, i) => (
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
