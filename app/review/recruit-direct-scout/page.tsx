import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";
import AffCta from "@/components/AffCta";
import PlacementStats from "@/components/PlacementStats";

const TITLE = "リクルートダイレクトスカウトの評判・口コミ｜アプリの口コミ42件を集計";
const DESCRIPTION =
  "リクルートダイレクトスカウトの評判を、App Store の口コミ42件の集計（平均1.9・スカウトの多さと操作性への不満が中心）と、IT求人107,898件の年収別内訳、会員規約で整理します。30代・40代エンジニア向けです。";
const URL = "/review/recruit-direct-scout/";

export const metadata: Metadata = {
  alternates: { canonical: "/review/recruit-direct-scout/" },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "要点（どんな人向けか）" },
  { id: "reviews", label: "アプリの口コミ42件の集計" },
  { id: "jobs", label: "年収別の求人数（IT・全職種）" },
  { id: "basic", label: "基本データ表（2026年12月24日確認）" },
  { id: "rules", label: "登録前に確認したい規約" },
  { id: "type", label: "リクルートエージェントとの違い" },
  { id: "placement", label: "就職者数と早期離職（厚生労働省）" },
  { id: "middle", label: "30代・40代エンジニアの使い方" },
  { id: "fit", label: "向いている人／向いていない人" },
  { id: "flow", label: "登録から面談までの流れ" },
  { id: "compare", label: "他サービスとの使い分け" },
  { id: "sources", label: "出典" },
  { id: "faq", label: "よくある質問" },
];

const basicData: [string, string][] = [
  ["運営会社", "株式会社インディードリクルートパートナーズ（2025年4月1日に株式会社リクルートより分割して創業・従業員5,283人／2026年4月1日現在）"],
  ["許可番号", "有料職業紹介 13-ユ-317880"],
  ["サービス種別", "レジュメを登録し、企業または転職エージェントからスカウトを受け取る転職スカウトサービス"],
  ["求人数（検索画面）", "年収600万円以上 399,069件／800万円以上 247,589件／1,000万円以上 121,945件（全職種・2026年12月24日）"],
  ["ITの求人数", "107,898件（職種「IT」・2026年12月24日）"],
  ["スカウトに返信した後", "企業の担当者またはエージェントとの面談を必ず受けられる（公式Q&A）"],
  ["匿名性", "返信するまで氏名・生年月日・住所などは表示されない（公式Q&A）"],
  ["アプリの評価", "App Store 4.41（評価1,264件・2026年12月24日）。文章つきの口コミ42件に限ると平均1.9"],
  ["利用できない人", "日本以外に居住している人（長期の海外出張を含む・会員規約）"],
];

const reviewTally: [string, string, string][] = [
  ["操作・画面・検索のしにくさ", "16件", "文字サイズを変えられない、辞退済みの求人が一覧に残る、「気になる」を後から見返せない"],
  ["スカウトや通知の量が多い", "14件", "必要なメッセージが埋もれる、メール・SMS・LINEが続く"],
  ["希望と合わないスカウト", "8件", "希望と違う職種が届く、フルリモートを勤務地に指定できない"],
  ["企業からの直接スカウトが少ない", "7件", "届くのはほとんどが転職エージェントからで、企業の直接スカウトは少ない"],
  ["不具合（更新・認証・動作）", "5件", "更新を繰り返し求められる、認証メールが届かない"],
];

const jobsBySalary: [string, string, string][] = [
  ["年収600万円以上", "81,263件（75.3％）", "399,069件"],
  ["年収800万円以上", "55,804件（51.7％）", "247,589件"],
  ["年収1,000万円以上", "32,125件（29.8％）", "121,945件"],
];

const fitYes = [
  "年収800万円以上のIT求人を広く見たい30代・40代",
  "転職時期は未定で、どのような声がかかるかを先に知りたい",
  "届いたスカウトを自分で選別する時間を取れる",
  "IT以外の業種・職種も含めて検討したい",
];

const fitNo = [
  "企業の採用担当からの直接スカウトだけを受けたい",
  "メッセージの量を抑えて転職活動を進めたい",
  "技術に詳しい担当者と二人三脚で進めたい（IT特化のエージェント型が向く）",
  "海外に居住している、または長期の海外出張中である",
];

const flow = [
  {
    step: "STEP1",
    title: "会員登録・レジュメ作成",
    body: "リクルートIDで登録し、経験・能力・希望条件を選んでレジュメを作ります。企業やエージェントが検索するのはこのレジュメのため、使用技術・担当工程・チームの人数を具体的に入れます。",
  },
  {
    step: "STEP2",
    title: "ブロック設定",
    body: "現職や関連会社をブロック対象に指定します。反映には一定の時間がかかり、社名変更や組織再編があった会社には匿名の情報が公開される場合があると規約に書かれています。",
  },
  {
    step: "STEP3",
    title: "スカウトの受信と選別",
    body: "届いたスカウトの送り主が企業かエージェントかを確認し、求人票の年収幅・勤務地・リモート可否を見て返信するものを決めます。",
  },
  {
    step: "STEP4",
    title: "返信・面談",
    body: "返信すると氏名などの個人情報が相手に公開され、チャットでやり取りが始まります。公式は、返信後は企業担当者またはエージェントとの面談を必ず受けられると案内しています。",
  },
];

const faqs = [
  {
    q: "リクルートダイレクトスカウトの評判は悪いのですか？",
    a: "App Store の評価は4.41（1,264件）ですが、文章つきの口コミ42件（2024年5月〜2026年12月）に限ると平均1.9で、27件が星1でした。不満は操作性、スカウトの多さ、希望と合わない求人に集まっています。星だけの評価と文章つきの口コミで差が大きいため、両方を見て判断してください。",
  },
  {
    q: "スカウトが多すぎる場合、止められますか？",
    a: "会員規約には「本サービスの利用中は、スカウトの受信を停止することはできません」と書かれています。量を減らすには、希望職種・勤務地・年収の条件を絞る、合わない企業やエージェントをブロックするといった方法になります。",
  },
  {
    q: "リクルートエージェントとは何が違いますか？",
    a: "リクルートダイレクトスカウトは、レジュメを登録して企業やほかの転職エージェントからのスカウトを受け取るサービスです。リクルートエージェントは、担当のキャリアアドバイザーが求人を紹介し、書類や面接の準備を支援します。運営会社はどちらも株式会社インディードリクルートパートナーズです。",
  },
  {
    q: "ITエンジニア向けの求人はどのくらいありますか？",
    a: "2026年12月24日に検索画面で確認した職種「IT」の求人は107,898件です。このうち年収800万円以上で絞ると55,804件、1,000万円以上では32,125件でした。求人票の年収幅のうち上限が条件を満たすだけの求人も含まれる可能性があるため、下限の金額も確認してください。",
  },
  {
    q: "現職の会社に知られませんか？",
    a: "スカウトに返信するまで、氏名・生年月日・住所は表示されません。ただし年齢・都道府県・職務経験は表示されるため、内容から推測される可能性は残ります。ブロック機能も、設定直後や社名変更があった会社には公開される場合があると規約に書かれています。",
  },
  {
    q: "登録したまま放置するとどうなりますか？",
    a: "会員規約では、1年以上ログインしない状態が続くと、アカウントやメッセージが削除される場合があるとされています。",
  },
];

const related = [
  { name: "リクルートエージェント（IT）の評判・口コミ", href: "/review/recruit-it/" },
  { name: "ビズリーチ（IT）の評判・口コミ", href: "/review/bizreach-it/" },
  { name: "スカウト型サービスの使い方", href: "/knowledge/scout/" },
  { name: "ハイクラス向けエージェント比較", href: "/compare/highclass/" },
  { name: "40代エンジニアの転職リアル", href: "/knowledge/40s-reality/" },
  { name: "40代エンジニアの年収相場", href: "/knowledge/salary-40s/" },
];

export default function RecruitDirectScoutReview() {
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
          { name: "リクルートダイレクトスカウト" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          リクルートダイレクトスカウトの評判・口コミ【アプリの口コミ42件を集計】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月24日 ｜ App Store の口コミ・求人検索の件数・会員規約で検証
        </p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          リクルートダイレクトスカウトは、レジュメを登録して企業や転職エージェントからのスカウトを受け取るサービスです。本記事では、App Store に投稿された文章つきの口コミ42件の内容を分類し、年収別の求人数と会員規約もあわせて、30代・40代のエンジニアが登録前に知っておきたい点を整理します。
        </p>
        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "リクルートダイレクトスカウト公式サイト・会員規約",
            "App Store の口コミ（2024年5月2日〜2026年12月17日の42件）",
            "厚生労働省 人材サービス総合サイト",
          ]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">評判の要点</h2>
            <p className="text-sm text-blue-900 mb-3">
              <span className="font-bold">求人の量と年収帯は強みですが、届くスカウトを自分で選別する手間がかかるサービスです</span>。どのような声がかかるかを確かめたい方に向いています。
            </p>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・ITの求人は107,898件で、年収800万円以上に絞っても55,804件あります（2026年12月24日・公式の検索画面）。</li>
              <li>・App Store の文章つきの口コミ42件は平均1.9です。操作性（16件）とスカウトの多さ（14件）への不満が目立ちます。</li>
              <li>・企業ではなくエージェントからのスカウトが中心という指摘が7件ありました。</li>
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

        {/* 口コミの集計 */}
        <section id="reviews" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">App Store の口コミ42件の集計</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">2026年12月24日時点で、App Store の評価は4.41（1,264件）です。一方、文章つきで公開されている口コミは42件（2024年5月2日〜2026年12月17日）あり、星の内訳は星5が4件、星4が3件、星3が5件、星2が3件、星1が27件で、平均は1.9でした。</p>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">当サイトで口コミの内容を読み、挙がっている点を分類した結果は次のとおりです（1件が複数の分類に入る場合があります）。</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4">
            <table className="w-full text-sm">
              <thead><tr className="bg-slate-100">{["内容", "件数", "主な指摘"].map((h) => (<th key={h} className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200 whitespace-nowrap">{h}</th>))}</tr></thead>
              <tbody>
                {reviewTally.map(([a, b, c]) => (
                  <tr key={a}>
                    <th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200 align-top">{a}</th>
                    <td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top whitespace-nowrap">{b}</td>
                    <td className="px-3 py-2 text-slate-600 border-b border-slate-200 align-top">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">良い評価（星4〜5の7件）では、やり取りのしやすさ、辞退や応募を1回の操作で済ませられる点、レジュメを詳しく書くと声がかかる点が挙げられていました。同じ画面でも、使いやすいという声と使いにくいという声の両方があります。</p>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">不満の多くは求人の質そのものより「量と選別の手間」に関するものです。会員規約でもスカウトの受信は停止できないとされているため、登録時に希望条件を絞り、通知の設定を先に見直すと負担を抑えやすくなります。</p>
          <p className="text-xs text-slate-500 leading-relaxed">口コミの原文は転載していません。文章つきの口コミは不満を持った利用者が投稿しやすい傾向があり、利用者全体の評価を表すものではありません。</p>
        </section>

        {/* 年収別の求人数 */}
        <section id="jobs" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収別の求人数（2026年12月24日に検索画面で確認）</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4">
            <table className="w-full text-sm">
              <thead><tr className="bg-slate-100">{["年収の条件", "職種「IT」", "全職種"].map((h) => (<th key={h} className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">{h}</th>))}</tr></thead>
              <tbody>
                {jobsBySalary.map(([a, b, c]) => (
                  <tr key={a}>
                    <th className="px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200">{a}</th>
                    <td className="px-3 py-2 text-slate-600 border-b border-slate-200">{b}</td>
                    <td className="px-3 py-2 text-slate-600 border-b border-slate-200">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">括弧内は、職種「IT」の求人107,898件に対する割合を当サイトで計算した値です。IT求人の約半数が年収800万円以上の条件に該当し、全職種の年収1,000万円以上の求人121,945件のうち26.3％をITが占めています。</p>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">求人票の年収は「600万円〜1,000万円」のように幅で示されるため、上限だけが条件を満たす求人も件数に含まれる可能性があります。応募前に下限の金額を確認してください。</p>
        </section>

        {/* 違い（最重要） */}
        <section id="type" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            リクルートエージェントとの違い
          </h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="text-sm text-amber-900 leading-relaxed">
              名前が似ているため混同されがちですが、<span className="font-bold">「リクルートダイレクトスカウト」と「リクルートエージェント」は仕組みの異なる別サービス</span>です。ここを理解しておくと選び方を間違えません。
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="px-4 py-3 text-left font-medium">観点</th>
                  <th className="px-4 py-3 text-left font-medium">リクルートダイレクトスカウト</th>
                  <th className="px-4 py-3 text-left font-medium">リクルートエージェント</th>
                </tr>
              </thead>
              <tbody>
                {([
                  ["型", "スカウト型（待つ）", "エージェント型（求人を提案）"],
                  ["運営会社", "インディードリクルートパートナーズ", "インディードリクルートパートナーズ"],
                  ["主体", "企業・転職エージェントがスカウト", "担当アドバイザーが求人提案"],
                  ["年収帯", "年収600万円以上の求人が399,069件（公式の検索件数）", "幅広い層に対応"],
                  ["進め方", "受け身でも進められる", "担当者と能動的に進める"],
                  ["向く人", "高年収狙い・市場価値確認", "伴走・幅広い求人紹介を希望"],
                ] as [string, string, string][]).map(([a, b, c], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 border-t border-slate-200 align-top">
                      {a}
                    </th>
                    <td className="px-4 py-3 text-slate-600 border-t border-slate-200">{b}</td>
                    <td className="px-4 py-3 text-slate-600 border-t border-slate-200">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            エージェント型の詳細は
            <Link href="/review/recruit-it/" className="text-petrol hover:underline">リクルートエージェント（IT）の評判・口コミ</Link>
            で解説しています。また、同じスカウト型でもFindy・LAPRAS・Forkwellは「エンジニアの技術活動を可視化する」仕組みで、年収帯でスカウトする本サービスとは評価軸が異なります。技術発信で評価されたい場合は
            <Link href="/review/findy/" className="text-petrol hover:underline">Findy</Link>
            や
            <Link href="/review/lapras/" className="text-petrol hover:underline">LAPRAS</Link>
            を検討してください。
          </p>
        </section>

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
            ※求人数は公式の検索画面で表示された件数で、日々変わります。運営会社の情報は同社の会社概要、利用条件は会員規約によります。以前掲載していた求人総数・毎月の登録者数・転職後の平均年収は、公式で確認できない二次情報のため削除しました。
          </p>
        </section>

        <AffCta slug="recruit-direct-scout" heading="リクルートダイレクトスカウトの公式サイト" />

        {/* 規約 */}
        <section id="rules" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録前に確認したい会員規約の内容</h2>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg p-5"><h3 className="font-bold text-slate-800 mb-2 text-sm">スカウトの受信は停止できません</h3><p className="text-sm text-slate-600 leading-relaxed">会員規約の第1条に、利用中はスカウトの受信を停止できないと書かれています。受け取りをやめたい場合は、アカウントを削除することになります。</p></div>
            <div className="border border-slate-200 rounded-lg p-5"><h3 className="font-bold text-slate-800 mb-2 text-sm">ブロックした会社にも情報が公開される場合があります</h3><p className="text-sm text-slate-600 leading-relaxed">第6条では、社名変更や組織再編があった会社、設定した直後の会社には、匿名の会員情報が公開されることがあるとされています。個人事業主など法人番号のない相手は指定できません。</p></div>
            <div className="border border-slate-200 rounded-lg p-5"><h3 className="font-bold text-slate-800 mb-2 text-sm">面談や推薦は保証されていません</h3><p className="text-sm text-slate-600 leading-relaxed">第8条に、スカウトの受信や転職エージェントからの推薦を保証するものではないと書かれています。声がかからない時期があることを前提に、ほかの方法と並行して進めるのが安全です。</p></div>
            <div className="border border-slate-200 rounded-lg p-5"><h3 className="font-bold text-slate-800 mb-2 text-sm">提供した情報の削除は相手先に依頼します</h3><p className="text-sm text-slate-600 leading-relaxed">返信して企業やエージェントに渡った情報の削除は、運営会社ではなく相手先に直接依頼する必要があります（第6条）。</p></div>
          </div>
        </section>

        <PlacementStats company="irp">
          <p>運営会社は2025年4月に設立されたため、登録値は令和7年度の1年分です。就職者87,754人には、リクルートエージェントなど同社が行う職業紹介の全体が含まれ、リクルートダイレクトスカウトだけの人数は公表されていません。</p>
        </PlacementStats>

        {/* 30代40代視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアが使う場合の戦略
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              <span className="font-bold text-slate-700">30代の場合：</span>
              開発経験を軸に年収を上げたい時期です。IT求人の約75％が年収600万円以上の条件に該当するため、現在の年収より上の求人を探す場として使えます。レジュメには使用技術だけでなく、担当工程と成果を書くと、送り主が求人との適合を判断しやすくなります。
            </p>
            <p>
              <span className="font-bold text-slate-700">40代の場合：</span>
              年齢はスカウトの送り主に表示されます。マネジメントの人数や予算規模、特定業界の知見を先頭に書くと、年齢だけで判断されにくくなります。年収の水準は
              <Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代エンジニアの年収相場</Link>
              で確認できます。
            </p>
            <p>
              技術面接の対策や条件交渉を任せたい場合は、
              <Link href="/review/recruit-it/" className="text-petrol hover:underline">リクルートエージェント（IT）</Link>
              や
              <Link href="/review/levtech/" className="text-petrol hover:underline">レバテックキャリア</Link>
              などのエージェント型と併用してください。スカウトの見分け方は
              <Link href="/knowledge/scout/" className="text-petrol hover:underline">スカウト型サービスの使い方</Link>
              で解説しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録から面談までの流れ</h2>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">他サービスとの使い分け</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            リクルートダイレクトスカウトは「待ち型・ハイクラス・全業種」が特徴です。能動的な伴走が欲しいならエージェント型、技術発信で評価されたいならエンジニア特化のスカウト型、というように、目的に応じて併用すると機会を広げられます。ハイクラス領域ではビズリーチも同系統のサービスとして比較されます。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/review/recruit-it/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              リクルートエージェント（IT）の評判・口コミ →
            </Link>
            <Link href="/review/bizreach-it/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              ビズリーチ（IT）の評判・口コミ →
            </Link>
            <Link href="/review/findy/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              Findyの評判・口コミ →
            </Link>
            <Link href="/compare/highclass/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              ハイクラス向けエージェント比較 →
            </Link>
          </div>
        </section>

        {/* 評判・口コミの参照元 */}
        <section id="sources" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典（2026年12月24日確認）</h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li><a href="https://directscout.recruit.co.jp/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">リクルートダイレクトスカウト公式サイト（Q&amp;A・求人検索の件数）</a></li>
            <li><a href="https://cdn.p.recruit.co.jp/terms/rds-t-1003/index.html" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">リクルートダイレクトスカウト会員規約</a></li>
            <li><a href="https://www.indeedrecruit-partners.co.jp/about/profile/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">株式会社インディードリクルートパートナーズ 会社概要</a></li>
            <li><a href="https://apps.apple.com/jp/app/id6479983775" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">App Store「リクルートダイレクトスカウト」の評価と口コミ</a></li>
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

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">リクルートダイレクトスカウトで市場価値を確認する</h2>
          <p className="text-blue-100 text-sm mb-4">
            レジュメを登録して、ご自身にどのようなスカウトが届くか確かめてみませんか？
          </p>
          <a href="https://directscout.recruit.co.jp/" target="_blank" rel="nofollow noopener" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">
            無料で登録する
          </a>
          <AffCta slug="recruit-direct-scout" heading="リクルートダイレクトスカウトの公式サイト" />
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
