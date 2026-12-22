import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Findy（ファインディ）の評判・口コミ｜30代40代エンジニアの本音";
const DESCRIPTION =
  "Findyの評判・口コミを、コエテコキャリアの口コミ3件（総合4.0）と公式サイトの利用者の声で確認しました。登録者16.5万人、専任アドバイザーへの相談、GitHubなしでの利用可否、30代・40代の使い方も公式情報（2026年12月22日確認）で整理しています。";
const URL = "/review/findy/";

export const metadata: Metadata = {
  alternates: { canonical: "/review/findy/" },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "要点（どんな人向けか）" },
  { id: "type", label: "Findyの仕組み（スカウト＋アドバイザー）と他サービスとの違い" },
  { id: "basic", label: "基本データ表（2026年12月22日確認）" },
  { id: "strength", label: "特徴・強み" },
  { id: "good", label: "良い口コミ" },
  { id: "bad", label: "気になる口コミと対処法" },
  { id: "middle", label: "30代・40代エンジニアの活用戦略" },
  { id: "fit", label: "向いている人／向いていない人" },
  { id: "flow", label: "登録からスカウト・内定までの流れ" },
  { id: "compare", label: "LAPRAS・Forkwellとの使い分け" },
  { id: "sources", label: "評判・口コミの参照元" },
  { id: "faq", label: "よくある質問" },
];

const basicData: [string, string][] = [
  ["運営会社", "ファインディ株式会社（2014年2月設立・本格的な事業開始は2016年7月）"],
  ["サービス種別", "ハイクラス向けのIT転職サービス（スカウト・求人検索・専任アドバイザーへの相談）"],
  ["登録者数", "165,000名（2026年9月時点・公式）"],
  ["年収アップした割合", "転職したユーザーの79.8%（2026年1〜6月実績・公式）"],
  ["掲載企業数・求人数", "公式トップページに記載なし"],
  ["GitHubアカウント", "なくても利用可（連携すると開発言語ごとのスキル偏差値を表示）"],
  ["対応職種の例", "エンジニア各職種・PdM・プロジェクトマネージャー・EM・SRE・QA・情報システム・ITコンサルタントなど"],
  ["許可番号", "有料職業紹介事業 13-ユ-308478"],
  ["料金", "無料（キャリア面談・求人紹介を含む）"],
];

const goodReviews = [
  {
    title: "キャリア相談が有意義だった（30代・IT・メディア／3.5点）",
    body: "最初の面談が丁寧で、その後もチャットでおすすめ求人の紹介やカジュアル面談の状況確認があり、好印象だったという内容です。",
  },
  {
    title: "技術を評価してもらえる（30代・娯楽・レジャー／3.5点）",
    body: "技術を評価してもらえる点と、互いに「いいね」をしないと会話が始まらない仕組みを良い点に挙げています。",
  },
  {
    title: "求人を厳選してもらえた（30代・IT・メディア／5.0点）",
    body: "多くの求人の選考を次々に勧められることがなく、マッチ度の高い求人に集中できた点がよかったという内容です。",
  },
];

const badReviews = [
  {
    title: "選考対策の支援を増やしてほしい",
    body: "コエテコキャリアの口コミに、面接対策・書類対策・コーディング試験対策や、選考を受けた人からのアドバイスの共有を求める声が1件あります。項目別の平均も、面接対策2.0点・書類対策2.5点と、求人の充実度3.7点より低くなっています。",
    cope: "職務経歴書の添削や面接対策を重視する場合は、選考対策の内容を面談で確認したうえで、担当者が対策まで行うエージェントとの併用をご検討ください。",
  },
  {
    title: "口コミの件数が少ない",
    body: "当サイトが確認できた第三者サイトの口コミは3件で、投稿者はすべて30代です。40代の口コミは公式サイトの利用者の声のみのため、40代の評判を判断できる件数ではありません。",
    cope: "公式サイトでは、転職するか決めていない段階でも相談できると案内されています。無料の面談で、ご自身の年代・職種に合う求人の有無を直接ご確認ください。",
  },
];

const fitYes = [
  "開発経験があり、スキルや経験を客観的に把握したい",
  "企業からのスカウトと、アドバイザーへの相談を使い分けたい",
  "大量の求人紹介よりも、絞り込んだ提案を希望する",
  "エンジニアに加え、PdM・EM・プロジェクトマネージャーなどの職種も検討している",
  "転職するか決めていない段階で市場価値を確認したい",
];

const fitNo = [
  "IT以外の職種も含めて幅広く探したい",
  "書類添削・面接対策の手厚さを最優先したい",
  "掲載求人数を確認してから登録先を選びたい（公式トップページに求人数の記載がありません）",
  "対面での相談を希望する（面談の形式は公式サイトでご確認ください）",
];

const flow = [
  {
    step: "STEP1",
    title: "無料登録",
    body: "公式サイトから登録します。GitHubアカウントがなくても利用できます。連携すると、開発言語ごとのスキル偏差値が表示されます。",
  },
  {
    step: "STEP2",
    title: "プロフィールの入力とAI分析",
    body: "職歴などをもとに、キャリア分析・価値発揮診断（16の質問）・想定年収などで経験や強みを確認できます。",
  },
  {
    step: "STEP3",
    title: "求人を探す・スカウトを受け取る",
    body: "自分で求人を検索できるほか、マッチングした企業からスカウトが届きます。マッチングした企業のみからスカウトが届く仕組みと案内されています。",
  },
  {
    step: "STEP4",
    title: "必要に応じてアドバイザーに相談",
    body: "キャリア面談は必須ではありません。相談したくなった段階で、専任アドバイザーとの面談や求人紹介を利用できます。連絡の頻度や進め方は面談で調整できます。",
  },
  {
    step: "STEP5",
    title: "選考・内定・入社",
    body: "企業との面談・選考を経て内定に進みます。内定後は、年収や働き方などの条件を書面で確認してから入社を決めてください。",
  },
];

const faqs = [
  {
    q: "FindyはGitHubがないと使えませんか？",
    a: "GitHubアカウントがなくても利用できると、公式サイトのよくある質問に記載されています（2026年12月22日確認）。GitHubを連携すると、開発言語ごとのスキル偏差値を確認できます。",
  },
  {
    q: "Findyはスカウト型ですか、エージェント型ですか？",
    a: "両方の使い方ができます。公式サイトでは、マッチングした企業からスカウトが届く仕組みに加えて、専任アドバイザーとのキャリア面談や求人紹介も案内されています。キャリア面談は必須ではなく、自分で求人を探すことから始められます（2026年12月22日確認）。",
  },
  {
    q: "40代でも利用できますか？",
    a: "公式サイトに年齢制限の記載はなく、40代の転職事例（インフラエンジニア・年収800万円から900万円）と40代の利用者の声が掲載されています（2026年12月22日確認）。公式が選んだ事例のため、40代全体の結果を示すものではありません。",
  },
  {
    q: "Findyの口コミの評価は何点ですか？",
    a: "コエテコキャリアでは総合4.0点（全3件）です。項目別の平均は、求人の充実度3.7点、アドバイザー3.0点、書類対策2.5点、面接対策2.0点でした（2026年12月22日確認）。件数が少ないため、参考程度にご覧ください。",
  },
  {
    q: "登録は無料ですか？",
    a: "無料です。公式サイトでは、キャリア面談から求人紹介まで、転職活動で費用が発生することはないと案内されています（2026年12月22日確認）。",
  },
  {
    q: "転職するか決めていなくても相談できますか？",
    a: "相談できます。公式サイトのよくある質問に、転職を前提とせず、選択肢を知るところから相談できると記載されています（2026年12月22日確認）。",
  },
];

const related = [
  { name: "LAPRASの評判・口コミ", href: "/review/lapras/" },
  { name: "Forkwellの評判・口コミ", href: "/review/forkwell/" },
  { name: "スカウト型サービスの使い方", href: "/knowledge/scout/" },
  { name: "ポートフォリオの作り方", href: "/knowledge/portfolio/" },
  { name: "Go言語エンジニアの転職", href: "/skill/go/" },
  { name: "30代エンジニア向けエージェント比較", href: "/compare/30s-agents/" },
];

export default function FindyReview() {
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
          { name: "Findy（ファインディ）" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Findy（ファインディ）の評判・口コミ【30代・40代エンジニア向け】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月22日 ｜ 第三者サイトの口コミと公式サイトの情報をもとに整理
        </p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          Findy（ファインディ）は、経験や強みをAIで分析し、企業からのスカウトと専任アドバイザーへの相談の両方を使えるIT転職サービスです。本記事では、コエテコキャリアに掲載された口コミ3件と、公式サイトの利用者の声・公表値（いずれも2026年12月22日確認）をもとに、30代・40代エンジニアの視点で整理します。
          </p>
        <DataNote
          surveyedAt="2026年12月22日"
          sources={[
            "Findy公式サイト",
            "ファインディ株式会社 会社概要",
            "コエテコキャリア（口コミ3件）",
          ]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">このような方におすすめ</h2>
            <p className="text-sm text-blue-900 mb-3">
              <span className="font-bold">総合評価：開発経験があり、スカウトとアドバイザーへの相談を使い分けたいエンジニアに向くサービスです。</span>
              コエテコキャリアの口コミは総合4.0点（全3件・2026年12月22日確認）で、面談の丁寧さと求人の絞り込みが評価される一方、選考対策の支援を求める声がありました。
            </p>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・登録者数は165,000名（2026年9月時点・公式）で、キャリア面談から求人紹介まで無料です。</li>
              <li>・GitHubアカウントがなくても利用できます。連携すると開発言語ごとのスキル偏差値を確認できます。</li>
              <li>・キャリア面談は必須ではなく、自分で求人を探すか、アドバイザーに相談するかを選べます。</li>
              <li>・口コミは3件と少なく、投稿者はすべて30代です。評価は参考程度にご覧ください。</li>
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

        {/* 仕組みと違い */}
        <section id="type" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Findyの仕組み（スカウト＋アドバイザー）と他サービスとの違い
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              Findyは、企業から届くスカウトと、専任アドバイザーによるキャリア面談・求人紹介の両方を使えるサービスです。公式サイトでは、スカウトはマッチングした企業のみから届くこと、キャリア面談は必須ではないことが案内されています（2026年12月22日確認）。
            </p>
            <p>
              担当者との面談を起点に求人紹介を受ける
              <Link href="/review/recruit-it/" className="text-petrol hover:underline">リクルートエージェント</Link>
              などと比べると、自分で求人を探す段階から始められる点が異なります。
            </p>
            <p>
              経験や強みの確認方法も、サービスごとに異なります。<span className="font-bold text-slate-700">Findyは職歴などをもとにしたキャリア分析に加え、GitHubを連携すると開発言語ごとのスキル偏差値を表示</span>します。ほかのサービスの特徴は、
              <Link href="/review/lapras/" className="text-petrol hover:underline">LAPRAS</Link>
              、
              <Link href="/review/forkwell/" className="text-petrol hover:underline">Forkwell</Link>
              、
              <Link href="/review/paiza/" className="text-petrol hover:underline">paiza</Link>
              の各ページで整理しています。
            </p>
          </div>
        </section>

        {/* 基本データ */}
        <section id="basic" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            基本データ表（2026年12月22日確認）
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
            ※掲載企業数は公式公表値（2024年7月時点）です。登録者数は二次情報で幅があり公式値は確認できませんでした。求人数は公式LPで非明示のため確認不可とし、断定を避けています。
          </p>
        </section>

        {/* 強み */}
        <section id="strength" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Findyの特徴・強み</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">1. 経験や強みを分析する機能がある</h3>
              <p className="text-sm text-petrol-deep">
                職歴などをもとにしたキャリア分析、16の質問による価値発揮診断、想定年収の確認機能があります。GitHubを連携すると、開発言語ごとのスキル偏差値も表示されます。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">2. スカウトはマッチングした企業のみから届く</h3>
              <p className="text-sm text-petrol-deep">
                公式サイトでは、マッチングした企業のみからスカウトが届く仕組みと案内されています。コエテコキャリアの口コミでも、互いに「いいね」をしないと会話が始まらない点が良い点に挙げられていました。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">3. 専任アドバイザーに相談できる</h3>
              <p className="text-sm text-petrol-deep">
                キャリア面談と求人紹介を利用できます。公式の集計では、面談後の満足度は97.6%です。転職するか決めていない段階でも相談でき、面談を受けずに自分で求人を探すこともできます。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">4. 年収アップの実績を公表している</h3>
              <p className="text-sm text-petrol-deep">
                公式サイトでは、転職したユーザーの79.8%が年収アップしたと公表しています（2026年1〜6月実績）。転職が決まった人の集計であり、登録者全体の割合ではありません。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">5. 求職者は無料で利用できる</h3>
              <p className="text-sm text-petrol-deep">
                キャリア面談から求人紹介まで、求職者に費用は発生しないと公式サイトに記載されています。
              </p>
            </div>
          </div>
        </section>

        {/* 良い評判 */}
        <section id="good" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">良い口コミ（コエテコキャリア）</h2>
          <p className="text-sm text-slate-600 mb-4">
            コエテコキャリアに掲載された口コミ全3件の良い点を要約しました（2026年12月22日確認）。項目別の平均は、求人の充実度3.7点、アドバイザー3.0点、書類対策2.5点、面接対策2.0点です。
          </p>
          <div className="space-y-4">
            {goodReviews.map((r, i) => (
              <div key={i} className="border border-green-200 rounded-lg p-5">
                <h3 className="font-bold text-green-700 mb-2 text-sm">◎ {r.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 悪い評判と対処法 */}
        <section id="bad" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">気になる口コミと対処法</h2>
          <p className="text-sm text-slate-600 mb-4">
            改善を求める声と、口コミを読む際の注意点をまとめます。
          </p>
          <div className="space-y-4">
            {badReviews.map((r, i) => (
              <div key={i} className="border border-slate-200 rounded-lg p-5">
                <h3 className="font-bold text-red-600 mb-2 text-sm">△ {r.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{r.body}</p>
                <div className="bg-amber-50 border border-amber-200 rounded p-3">
                  <p className="text-xs text-amber-800 leading-relaxed">
                    <span className="font-bold">対処法：</span>
                    {r.cope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 30代40代視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアがFindyを使う場合の戦略
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              公式サイトに年齢制限の記載はなく、30代・40代の利用者の声が掲載されています（2026年12月22日確認）。以下の使い方は、公式情報と口コミをもとにした当サイトの整理です。
            </p>
            <p>
              <span className="font-bold text-slate-700">30代の場合：</span>
              コエテコキャリアの口コミ3件は、すべて30代の投稿です。面談の丁寧さと求人の絞り込みが評価されているため、紹介件数の多さより提案の精度を重視する方に合います。転職時期が決まっていない場合は、キャリア分析と想定年収の確認から始める方法があります。
            </p>
            <p>
              <span className="font-bold text-slate-700">40代の場合：</span>
              公式サイトには、インフラエンジニアが年収800万円から900万円になった40代の転職事例が掲載されています。ただし公式が選んだ事例であり、40代全体の結果を示すものではありません。マネジメント経験を中心に評価を受けたい場合は、
              <Link href="/compare/highclass/" className="text-petrol hover:underline">ハイクラス向けサービス</Link>
              との併用もご検討ください。
            </p>
            <p>
              口コミでは面接対策・書類対策の評価が低めのため、選考対策を重視する場合は、
              <Link href="/review/levtech/" className="text-petrol hover:underline">レバテックキャリア</Link>
              など別のサービスの支援内容も確認しておくと比較しやすくなります。
              <Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">複数エージェント併用のコツ</Link>
              や
              <Link href="/knowledge/scout/" className="text-petrol hover:underline">スカウト型サービスの使い方</Link>
              もあわせてご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録からスカウト・内定までの流れ</h2>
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

        {/* 比較・使い分け */}
        <section id="compare" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">LAPRAS・Forkwellとの使い分け</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Findyは、スカウトに加えて専任アドバイザーに相談できる点と、GitHub連携によるスキル偏差値が特徴です。LAPRASとForkwellは、それぞれのページで仕組みと口コミを確認したうえで、相談のしやすさや求人の内容を比較してください。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/review/lapras/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              LAPRASの評判・口コミ →
            </Link>
            <Link href="/review/forkwell/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              Forkwellの評判・口コミ →
            </Link>
            <Link href="/review/levtech/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              レバテックキャリアの評判・口コミ →
            </Link>
            <Link href="/compare/30s-agents/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              30代エンジニア向けエージェント比較 →
            </Link>
          </div>
        </section>

        {/* 参照元 */}
        <section id="sources" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">評判・口コミの参照元</h2>
          <p className="text-sm text-slate-600 mb-4">
            本記事の口コミは、コエテコキャリアに掲載された全3件を要約したものです（2026年12月22日確認）。同サイトでは口コミの投稿者に最大1,500円分のギフトが提供されています。利用者の声と公表値は、公式サイトで確認しました。
          </p>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>
              ・
              <a href="https://coeteco.jp/career/job_change/findy" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">
                コエテコキャリア（Findyの口コミ）
              </a>
              — 口コミ3件・項目別の評価
            </li>
            <li>
              ・
              <a href="https://findy-code.io/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">
                Findy公式サイト
              </a>
              — 登録者数、年収アップの割合、利用の流れ、よくある質問、利用者の声
            </li>
            <li>
              ・
              <a href="https://findy.co.jp/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">
                ファインディ株式会社 公式サイト
              </a>
              — 設立年・会社情報
            </li>
          </ul>
          <p className="text-xs text-slate-400 mt-3">
            ※口コミの件数・評価と公式の公表値は変わる場合があります。最新の情報は各サイトでご確認ください。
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
          <h2 className="text-xl font-bold mb-3">Findyで市場価値を確認する</h2>
          <p className="text-blue-100 text-sm mb-4">
            GitHubを連携して、ご自身の技術力がどう評価されるか確かめてみませんか？
          </p>
          <a href="https://findy-code.io/" target="_blank" rel="nofollow noopener" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">
            無料で登録する
          </a>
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
