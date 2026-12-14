import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "キッカケエージェントの評判・特徴は？30代40代経験者目線で公式情報を検証【2026年12月】";
const DESCRIPTION =
  "キッカケエージェント（株式会社キッカケクリエイション）の特徴を30代・40代のエンジニア経験者目線で整理します。量より質の厳選マッチング、定着率・年収アップ実績の集計条件、未経験非対応の点、向く人・向かない人、利用の流れ、FAQを公式情報（2026年12月14日確認）で解説します。";
const URL = "/review/kikkake-agent/";
const OFFICIAL_URL = "https://kikkakeagent.co.jp/";

export const metadata: Metadata = {
  alternates: { canonical: "/review/kikkake-agent/" },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "要点（どんな人向けか）" },
  { id: "basic", label: "基本データ表（2026年12月14日確認）" },
  { id: "strength", label: "特徴・強み" },
  { id: "caution", label: "注意点と対処法" },
  { id: "middle", label: "30代・40代エンジニアの活用視点" },
  { id: "fit", label: "向いている人／向いていない人" },
  { id: "flow", label: "利用の流れ" },
  { id: "faq", label: "よくある質問" },
];

const basicData: [string, string][] = [
  ["サービス名", "キッカケエージェント"],
  ["運営会社", "株式会社キッカケクリエイション（Kikkake Creation Inc.）"],
  ["許可番号", "有料職業紹介事業 13-ユ-312698（公式フッター）"],
  ["サービス種別", "エンジニア特化のIT転職エージェント（公式の自称）"],
  ["対象者", "ITエンジニア経験者（公式の比較表で「未経験対応 ×」）"],
  ["稼働求人数", "約15,000件（2026年8月時点・公式の比較表）。公式トップの求人検索は「IT・Web求人 20,502件 公開中」と表示（2026年12月14日表示）"],
  ["リモート求人", "公式の比較表で「△」"],
  ["サポート", "24項目のヒアリング・求人提案・書類作成代行・企業別の面接対策・年収や入社日などの条件交渉代行"],
  ["料金", "求職者は無料（公式「登録は完全無料」）"],
];

const cautions = [
  {
    title: "未経験者は対象外",
    body: "公式の比較表では「未経験対応」が「×」となっており、ITエンジニア経験者向けのサービスです。異業種からエンジニアを目指す30代・40代の方は、登録しても紹介を受けられない可能性があります。",
    cope: "未経験からのキャリアチェンジを考えている場合は、未経験に対応したエージェントを比較した未経験向けの比較ページから選ぶのが現実的です。",
  },
  {
    title: "年収アップの数値は20〜30歳が対象",
    body: "公式の「年収アップ 平均約72万円」は、2025年の20〜30歳の内定承諾者を対象に、年収の減少・維持を含む全データを平均した値です（公式の自社集計）。31歳以上の30代・40代の実績を示した数値ではありません。",
    cope: "面談では自分の年代・経験年数に近い支援例があるかを具体的に聞き、年収の見込みは複数のエージェントの提示を比べて判断してください。",
  },
  {
    title: "応募数を絞る方針",
    body: "公式は30〜40社の同時応募はしない方針を掲げ、一人当たりの書類応募数は12.14件（2025年4月〜2026年4月の実績・公式）としています。多数の企業に一気に応募して比較したい人には合わない場合があります。",
    cope: "選択肢の幅を確保したい場合は、求人量の多い総合型エージェントやスカウト型サービスと併用し、キッカケエージェントは厳選した提案を受ける窓口として使い分けると進めやすくなります。",
  },
  {
    title: "公式の実績値は自社集計",
    body: "入社後定着率98.49%（2025年1月1日〜12月31日の入社者465人中、半年以内の退職者7人）、年間2,688名の転職支援（2024年3月1日〜2025年3月1日に初回面談を実施した求職者数）など、公式に掲載された数値はいずれも運営会社による集計です。",
    cope: "数値は対象期間・対象者の注記とあわせて参考にとどめ、実際の提案内容や担当者との相性は初回カウンセリングで確かめてください。",
  },
];

const fitYes = [
  "ITエンジニアとしての実務経験がある",
  "応募数を絞り、自分に合う求人をじっくり検討したい",
  "書類作成や面接対策を手厚く支援してほしい",
  "エンジニア経験のあるアドバイザーに相談したい",
  "転職すべきか、現職に残るべきかも含めて相談したい",
];

const fitNo = [
  "ITエンジニアの実務経験がない（未経験対応×）",
  "多数の企業に同時応募して比較したい",
  "フルリモート求人を最優先で探したい（リモート求人は公式比較表で△）",
  "第三者サイトの評点・件数を見比べてから決めたい",
];

const flow = [
  {
    step: "STEP1",
    title: "登録（無料・1分）",
    body: "公式サイトのフォームから無料で登録します（公式の案内では所要1分）。",
  },
  {
    step: "STEP2",
    title: "カウンセリング",
    body: "24項目でスキルや市場価値をヒアリングし、希望条件をすり合わせます。現職に残るのがベストな場合はそのように伝える、と公式は案内しています。",
  },
  {
    step: "STEP3",
    title: "求人紹介",
    body: "ヒアリング内容をもとに、希望に合う求人の提案を受けます。",
  },
  {
    step: "STEP4",
    title: "応募・面接",
    body: "書類はエンジニア領域に特化した担当が0から作成を代行し、企業ごとの面接対策として「実際の質問」「評価されるポイント」のリストが共有されます（公式）。",
  },
  {
    step: "STEP5",
    title: "内定・各種交渉",
    body: "年収・入社日などの条件交渉を代行してもらえます（公式）。",
  },
];

const faqs = [
  {
    q: "キッカケエージェントの料金はかかりますか？",
    a: "求職者の利用は無料です。公式サイトでも「登録は完全無料」と案内されています。",
  },
  {
    q: "未経験でも利用できますか？",
    a: "公式の比較表では「未経験対応」が「×」となっており、ITエンジニア経験者向けのサービスです。未経験からエンジニアを目指す場合は、未経験に対応したエージェントを検討してください。",
  },
  {
    q: "30代・40代でも使えますか？",
    a: "経験者向けのサービスのため、実務経験のある30代・40代は対象になり得ます。ただし公式の年収アップ平均約72万円は2025年の20〜30歳の内定承諾者が対象の数値です。自分の年代に近い支援例は面談で確認してください。",
  },
  {
    q: "運営会社はどこですか？",
    a: "株式会社キッカケクリエイション（Kikkake Creation Inc.）です。有料職業紹介事業の許可番号は13-ユ-312698です（公式フッター、2026年12月14日確認）。",
  },
  {
    q: "どんな求人がありますか？",
    a: "公式の比較表では稼働求人数約15,000件（2026年8月時点）とされています。公式トップには求人例として大塚商会・CTC・ベイカレント・テクノロジーの求人が掲載されていました（2026年12月14日確認・公式トップの求人例）。",
  },
  {
    q: "他社と併用してもいいですか？",
    a: "併用は可能です。キッカケエージェントは応募数を絞る方針のため、求人量の多いエージェントやスカウト型サービスと組み合わせると、比較材料を確保しやすくなります。",
  },
];

const related = [
  { name: "EDBエージェントの評判（IT経験者向け）", href: "/review/edb-agent/" },
  { name: "ウィルオブテックの評判（経験者向け）", href: "/review/willof-tech/" },
  { name: "レバテックキャリアの評判（IT特化）", href: "/review/levtech/" },
  { name: "30代向け転職エージェント比較", href: "/compare/30s-agents/" },
  { name: "40代向け転職エージェント比較", href: "/compare/40s-agents/" },
  { name: "未経験向け転職エージェント比較", href: "/compare/inexperienced/" },
  { name: "転職サービス評判一覧（ハブ）", href: "/review/" },
  { name: "30代・40代の年収相場データ", href: "/salary/age-salary/" },
];

export default function KikkakeAgentReview() {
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
          { name: "キッカケエージェント" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          キッカケエージェントの評判・特徴は？30代40代経験者目線で公式情報を検証【2026年12月】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月14日 ｜ エンジニア経験者向けIT転職エージェントを公式情報で検証
        </p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          キッカケエージェントは、株式会社キッカケクリエイションが運営する「エンジニア特化のIT転職エージェント」です（公式の自称）。本記事では公式サイトの情報（2026年12月14日確認）をもとに、30代・40代のエンジニア経験者の視点で特徴・注意点・向き不向きを整理します。架空の体験談や星評価、第三者サイトの口コミは掲載せず、出典のある情報のみを扱います。
        </p>
        <DataNote
          surveyedAt="2026年12月14日"
          sources={["キッカケエージェント公式サイト（2026年12月14日確認）"]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">このような方におすすめ</h2>
            <p className="text-sm text-blue-900 mb-3">
              <span className="font-bold">総合評価：ITエンジニア経験があり、応募先を絞って丁寧に進めたい人向けです</span>。要約すると「“量より質”の厳選マッチングで、書類作成から条件交渉まで任せたい経験者」向けのエージェントです。
            </p>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・公式の比較表で「未経験対応 ×」。ITエンジニア経験者向けです。</li>
              <li>・30〜40社の同時応募はせず、一人当たり書類応募数は12.14件（2025年4月〜2026年4月の実績・公式）。</li>
              <li>・年収アップ平均約72万円は2025年の20〜30歳の内定承諾者が対象（公式の自社集計）で、30代・40代全体の数値ではありません。</li>
              <li>・求職者の利用は無料です。</li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ表（2026年12月14日確認）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basicData.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">
                      {label}
                    </th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            ※出典：
            <a href={OFFICIAL_URL} rel="nofollow noopener" target="_blank" className="underline">
              キッカケエージェント公式サイト
            </a>
            （2026年12月14日確認）。求人数は時点によって変わります。最新情報は公式サイトをご確認ください。
          </p>
        </section>

        {/* 強み */}
        <section id="strength" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">キッカケエージェントの特徴・強み</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">1. “量より質”の厳選マッチング</h3>
              <p className="text-sm text-petrol-deep">
                公式は24項目でスキル・市場価値をヒアリングし、希望に合う求人を提案すると案内しています。30〜40社の同時応募はせず、一人当たりの書類応募数は12.14件（2025年4月〜2026年4月の実績・公式）です。現職に残るのがベストな場合は正直に伝える、とも明記しています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">2. 書類作成・面接対策・条件交渉まで代行</h3>
              <p className="text-sm text-petrol-deep">
                書類はエンジニア領域に特化した担当が0から作成を代行し、面接対策では企業ごとの「実際の質問」「評価されるポイント」のリストを共有、年収・入社日などの条件交渉も代行すると公式は案内しています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">3. エンジニア経験のあるアドバイザー</h3>
              <p className="text-sm text-petrol-deep">
                公式は、エンジニア経験のあるキャリアアドバイザーが多数在籍しているとしています。技術的な経歴を説明する際に話が通じやすい点は、経験者にとって利点になり得ます。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">4. 公式が公表する実績（自社集計）</h3>
              <p className="text-sm text-petrol-deep">
                入社後定着率98.49%（2025年1月1日〜12月31日の入社者465人中、半年以内に退職した人が7人）、年間2,688名の転職支援（2024年3月1日〜2025年3月1日に初回面談を実施した求職者数）、年収アップ平均約72万円（2025年の20〜30歳の内定承諾者が対象、年収の減少・維持を含む全データの平均）が公式に掲載されています。いずれも運営会社による集計です。
              </p>
            </div>
          </div>
        </section>

        {/* 注意点 */}
        <section id="caution" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">注意点と対処法</h2>
          <div className="space-y-4">
            {cautions.map((r, i) => (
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
          <p className="text-xs text-slate-500 mt-3">
            未経験からの転職を検討している方は、
            <Link href="/compare/inexperienced/" className="text-petrol underline hover:no-underline">
              未経験向け転職エージェント比較
            </Link>
            をご覧ください。
          </p>
        </section>

        {/* ミドル視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアが使う場合の視点
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              当サイトはミドルエンジニアの転職を扱う立場から、使い方を整理します。キッカケエージェントは公式の比較表で未経験対応を「×」としており、経験者に絞ったサービス設計です。実務経験のある30代・40代は対象になり得る一方、公式の年収アップの数値は20〜30歳の内定承諾者を対象にしたもので、ミドル層の実績を示すものではない点に注意が必要です。
            </p>
            <p>
              <span className="font-bold text-slate-700">30代の場合：</span>
              応募数を絞って書類・面接の準備を厚くする方針は、経験を整理して伝えたい人に向いています。求人の幅を確保するため、IT特化型や総合型のエージェントと併用して提案内容を比べると判断しやすくなります。詳しくは
              <Link href="/compare/30s-agents/" className="text-petrol underline hover:no-underline">
                30代向け転職エージェント比較
              </Link>
              も参考にしてください。
            </p>
            <p>
              <span className="font-bold text-slate-700">40代の場合：</span>
              年収・役職を重視するなら、ハイクラス向けのサービスも並行して使い、自分の市場価値を複数の視点で確認するのが堅実です。キッカケエージェントでは「転職すべきか、残るべきか」も含めて相談できると公式は案内しています。
              <Link href="/compare/40s-agents/" className="text-petrol underline hover:no-underline">
                40代向け転職エージェント比較
              </Link>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用の流れ（公式5ステップ）</h2>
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
          <h2 className="text-xl font-bold mb-3">キッカケエージェントに無料で相談する</h2>
          <p className="text-blue-100 text-sm mb-4">
            エンジニア経験を整理し、応募先を絞って転職を進めたい方は公式サイトをご確認ください。
          </p>
          <a
            href={OFFICIAL_URL}
            rel="nofollow noopener"
            target="_blank"
            className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors"
          >
            公式サイトで無料相談する
          </a>
        </section>

        {/* 参照元 */}
        <section className="mb-10">
          <h2 className="text-lg font-bold text-slate-800 mb-3">情報の参照元</h2>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            本記事の数値・サービス内容は、2026年12月14日に公式サイトで確認した情報のみに基づきます。第三者サイトの評点・口コミは掲載していません。公式の実績値は運営会社による集計です。
          </p>
          <ul className="text-sm space-y-2 text-slate-600 list-disc pl-5">
            <li>
              <a href={OFFICIAL_URL} rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                キッカケエージェント公式サイト（サービス概要・比較表・実績の注記・許可番号）
              </a>
            </li>
            <li>
              <a href="https://kikkakecreation.com" rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                株式会社キッカケクリエイション（運営会社サイト）
              </a>
            </li>
          </ul>
        </section>

        {/* 関連記事 */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {related.map((item, i) => (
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
