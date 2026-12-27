import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "テックゲートエキスパートの評判・口コミは？特徴・料金・対応【2026年】";
const DESCRIPTION =
  "テックゲートエキスパート（株式会社セルバ）の公式ページは、2026年12月27日時点でサービス内容が表示されていません。6月の公式ページの記載内容と、同社の求人サイト「テックゲート エンジニア転職」の求人32件の内訳、代わりの選び方を整理しました。";
const URL = "/review/techgate-expert/";
const OFFICIAL_URL = "https://www.selva-i.co.jp/tecgate/highclass/";
const ARCHIVE_URL = "https://web.archive.org/web/20260615170600/https://www.selva-i.co.jp/tecgate/highclass/";
const TECJOB_URL = "https://tecjob.selva-i.co.jp/";
const COMPANY_URL = "https://www.selva-i.co.jp/";
const CHECKED = "2026年12月27日";

export const metadata: Metadata = {
  alternates: { canonical: "/review/techgate-expert/" },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "要点（現在の公式ページの状態）" },
  { id: "basic", label: "公式ページに記載されていた内容（2026年6月）" },
  { id: "strength", label: "同じ会社の「テックゲート エンジニア転職」" },
  { id: "good", label: "公式の記載で確認できた利点" },
  { id: "bad", label: "登録前に注意したい点と対処法" },
  { id: "middle", label: "30代・40代エンジニアの活用視点" },
  { id: "fit", label: "向いている人／向いていない人" },
  { id: "flow", label: "利用の流れ（2026年6月の公式記載）" },
  { id: "sources", label: "確認した公式ページと口コミの状況" },
  { id: "faq", label: "よくある質問" },
];

const basicData: [string, string][] = [
  ["サービス名", "テックゲートエキスパート"],
  ["運営会社", "株式会社セルバ"],
  ["許可番号", "厚生労働大臣許可 27-ユ-302296"],
  ["サービス内容", "ハイクラスSE・ITエンジニア転職の求人紹介"],
  ["働き方", "フルリモートの案件も多数あると記載"],
  ["サポート", "キャリアプランニング、応募書類の添削、模擬面接、日程調整、年収交渉、入社日の調整"],
  ["勤続支援金", "同社経由で就職した場合に2万円（詳しい条件は別に案内）"],
  ["年収の例", "経験3年で450万円→600万円、経験6年で650万円→800万円（同社が掲載した例）"],
];

const tecjobData: [string, string][] = [
  ["公開求人数", "32件"],
  ["年収で募集する求人", "5件（平均654万円・中央値650万円）"],
  ["月給で募集する求人", "24件（平均48.3万円・中央値49.5万円・賞与を含まない）"],
  ["時給で募集する求人", "3件（平均1,333円・中央値1,200円）"],
  ["検索できる職種", "サーバーサイド、フロントエンド、インフラ、データベース、セキュリティ、SE・ディレクター、ITコンサルなど"],
  ["雇用形態", "正社員、契約社員、派遣社員、パート・アルバイト、紹介予定派遣、業務委託"],
  ["料金", "求人の検索・応募は無料"],
  ["相談", "アドバイザーへの相談と、非公開求人の紹介あり"],
];

const goodReviews = [
  {
    title: "応募書類から年収交渉まで支援すると記載されていた",
    body: "2026年6月の公式ページでは、キャリアプランニング、応募書類の添削、模擬面接、日程調整、年収交渉、入社日の調整まで支援すると案内していました。",
  },
  {
    title: "地方在住者向けにフルリモートの案件を案内していた",
    body: "同じページのよくある質問では、地方在住でリモート案件があるかという質問に、フルリモートの案件も多数あると回答していました。",
  },
];

const badReviews = [
  {
    title: "公式ページから申し込めない",
    body: "2026年12月27日に公式ページを開くと、サービスの説明と登録フォームがなく、サイト作成ソフトの初期画面が表示されました。サービス終了の告知は確認できず、一時的な不具合か、受付を終えたのかは判断できません。",
    cope: "申し込みを検討している場合は、運営会社の問い合わせ窓口で受付状況を確認してください。急ぐ場合は、受付中の他のエージェントを先に利用することをおすすめします。",
  },
  {
    title: "同じ会社の求人サイトは、公開求人が32件と少ない",
    body: "「テックゲート エンジニア転職」の公開求人は32件で、年収を示す求人は5件です。新着求人の欄には、工事現場の管理やデータ入力の派遣求人も表示されていました（2026年12月27日確認）。",
    cope: "希望する職種・年収の求人があるかを、登録の前にサイトの検索で確認してください。",
  },
  {
    title: "件数と評価を確認できる口コミが見つかっていない",
    body: "公式ページに載っていた「利用者の声」は、運営会社が選んで掲載したものです。評判を判断できる件数の第三者の口コミは、当サイトでは確認できていません。",
    cope: "相談の際に、担当者の経歴、紹介できる求人の件数、勤続支援金の条件を直接確認することをおすすめします。",
  },
];

const fitYes = [
  "運営会社に受付状況を確認したうえで相談したい方",
  "公開求人を自分で検索しながら、必要に応じて相談したい方",
  "大手のエージェントと併用し、紹介される求人の幅を広げたい方",
];

const fitNo = [
  "すぐに登録して選考を始めたい方",
  "多くの求人から比較したい方",
  "利用者の口コミの件数や評価を重視する方",
];

const flow = [
  {
    step: "STEP1",
    title: "無料登録・相談",
    body: "公式ページの登録フォームから申し込む流れでした。現在は、このフォームが表示されていません。",
  },
  {
    step: "STEP2",
    title: "キャリアプランニング・面談",
    body: "コンサルタントがキャリアプランニングを支援すると案内していました。",
  },
  {
    step: "STEP3",
    title: "求人紹介・選考対策",
    body: "条件に合う求人の紹介を受けます。求人サイトに掲載されない求人も扱うと記載していました。",
  },
  {
    step: "STEP4",
    title: "選考・面接",
    body: "応募書類の添削、模擬面接、日程調整の支援を受けて選考に進みます。",
  },
  {
    step: "STEP5",
    title: "内定・年収交渉・入社",
    body: "年収交渉と入社日の調整まで支援すると案内していました。",
  },
];

const faqs = [
  {
    q: "テックゲートエキスパートは現在も利用できますか？",
    a: "2026年12月27日時点では、公式ページにサービスの説明と登録フォームが表示されていません。サービス終了の告知も確認できていないため、利用を検討している場合は、運営会社の株式会社セルバに受付状況を確認してください。",
  },
  {
    q: "テックゲートエキスパートとテックゲート エンジニア転職の違いは何ですか？",
    a: "どちらも株式会社セルバのサービスです。テックゲートエキスパートはハイクラスSE・ITエンジニア向けの求人紹介、テックゲート エンジニア転職は求人を自分で検索できるサイトで、アドバイザーへの相談もできます。後者の公開求人は32件です（2026年12月27日確認）。",
  },
  {
    q: "料金はかかりますか？",
    a: "テックゲート エンジニア転職は、求人の検索・応募とも無料と案内しています（2026年12月27日確認）。テックゲートエキスパートは現在の公式ページで料金を確認できません。",
  },
  {
    q: "テックゲートエキスパートの口コミはありますか？",
    a: "2026年6月の公式ページには「利用者の声」が掲載されていましたが、運営会社が選んだものです。評判を判断できる件数の第三者の口コミは、当サイトでは確認できていません。",
  },
  {
    q: "代わりに使えるエージェントはありますか？",
    a: "ITエンジニア専門ならレバテックキャリア、コンサルへの転職ならアクシスコンサルティング、ハイクラスならJACリクルートメントが候補です。それぞれの特徴は、このページの下部にある各レビューで解説しています。",
  },
];

const related = [
  { name: "レバテックキャリアの評判（IT特化）", href: "/review/levtech/" },
  { name: "アクシスコンサルティングの評判（コンサル特化）", href: "/review/axis-consulting/" },
  { name: "JACリクルートメントの評判（ハイクラス）", href: "/review/jac-recruitment/" },
  { name: "EDBエージェントの評判（IT特化）", href: "/review/edb-agent/" },
  { name: "転職サービス評判一覧（ハブ）", href: "/review/" },
  { name: "30代・40代の年収相場データ", href: "/salary/age-salary/" },
];

export default function TechgateExpertReview() {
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
          { name: "テックゲートエキスパート" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          テックゲートエキスパートの評判・口コミは？特徴・料金・対応【2026年】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月27日 ｜ 公式ページの現在の状態と、2026年6月の公式の記載を確認
        </p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          テックゲートエキスパートは、株式会社セルバが運営するハイクラスSE・ITエンジニア向けの転職支援サービスです。2026年12月27日時点で、公式ページにはサービス内容と登録フォームが表示されていません。本記事では、公式ページの2026年6月の記載と、同社が運営する「テックゲート エンジニア転職」の現在の求人状況を整理します。
        </p>
        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "テックゲートエキスパート公式ページ（現在の表示と、2026年6月15日の保存版）",
            "テックゲート エンジニア転職 公式サイト",
          ]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">公式ページにサービス内容が表示されていません（{CHECKED}確認）</h2>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・公式ページを開くと、サービスの説明と登録フォームがなく、サイト作成ソフトの初期画面が表示されます。終了の告知は確認できていません。</li>
              <li>・同じ会社の求人サイト「テックゲート エンジニア転職」は公開中です。公開求人は32件です。</li>
              <li>・急いで転職活動を進める方には、受付中の<Link href="/review/levtech/" className="underline">レバテックキャリア</Link>や<Link href="/review/jac-recruitment/" className="underline">JACリクルートメント</Link>などを先に利用することをおすすめします。</li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式ページに記載されていた内容（2026年6月時点）</h2>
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
            出典：<a href={ARCHIVE_URL} rel="nofollow noopener" target="_blank" className="underline">公式ページの2026年6月15日の保存版（Internet Archive）</a>。現在の公式ページでは確認できない内容です。
          </p>
        </section>

        {/* 同じ会社のサイト */}
        <section id="strength" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ会社の「テックゲート エンジニア転職」の求人状況</h2>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
            株式会社セルバの公式サイトは、「ITエンジニアの転職支援」としてこのサイトを案内しています。同サイトが公開している求人の集計は次のとおりです。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {tecjobData.map(([label, value], i) => (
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
            出典：<a href={TECJOB_URL} rel="nofollow noopener" target="_blank" className="underline">テックゲート エンジニア転職</a>（{CHECKED}時点の公式の集計）
          </p>
        </section>

        {/* 良い評判 */}
        <section id="good" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式の記載で確認できた利点</h2>
          <p className="text-sm text-slate-600 mb-4">
            2026年6月の公式ページの記載にもとづく内容です。現在も同じ支援を受けられるかは確認できていません。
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

        {/* 気になる評判 */}
        <section id="bad" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録前に注意したい点と対処法</h2>
          <p className="text-sm text-slate-600 mb-4">
            2026年12月27日に確認した内容と、現実的な対処法をまとめます。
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

        {/* ミドル視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアが使う場合の視点
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              現在は公式ページから申し込めないため、テックゲートエキスパートだけに絞って転職活動を進めることはおすすめしません。受付中のエージェントを主に使い、受付状況を確認できた場合に追加の相談先として検討するのが現実的です。
            </p>
            <p>
              <span className="font-bold text-slate-700">30代の場合：</span>
              開発職を続けるか、上流・コンサルへ移るかで適したサービスが変わります。開発職を続ける場合はIT専門のレバテックキャリア、コンサルを検討する場合はアクシスコンサルティングとの比較をおすすめします。
            </p>
            <p>
              <span className="font-bold text-slate-700">40代の場合：</span>
              マネジメントやPMOの経験を生かす場合は、管理職の求人を扱うJACリクルートメントやビズリーチが候補です。求人サイトを使う場合は、年収を示した求人の件数を先に確認すると、希望に合うかを判断しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用の流れ（2026年6月の公式記載）</h2>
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

        {/* 評判・口コミの参照元 */}
        <section id="sources" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">確認した公式ページと口コミの状況</h2>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
            次の公式ページを2026年12月27日に確認しました。以前このページで紹介していた「各転職メディアでの評判の傾向」は、件数と出典を示せないため削除しました。
          </p>
          <ul className="space-y-2 text-sm">
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a href={OFFICIAL_URL} rel="nofollow noopener" target="_blank" className="text-petrol hover:underline font-medium">
                テックゲートエキスパート 公式ページ（現在はサービス内容の表示なし）
              </a>
            </li>
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a href={ARCHIVE_URL} rel="nofollow noopener" target="_blank" className="text-petrol hover:underline font-medium">
                同ページの2026年6月15日の保存版（Internet Archive）
              </a>
            </li>
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a href={TECJOB_URL} rel="nofollow noopener" target="_blank" className="text-petrol hover:underline font-medium">
                テックゲート エンジニア転職（株式会社セルバ）
              </a>
            </li>
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a href={COMPANY_URL} rel="nofollow noopener" target="_blank" className="text-petrol hover:underline font-medium">
                株式会社セルバ 公式サイト
              </a>
            </li>
          </ul>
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
