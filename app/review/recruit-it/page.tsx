import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";
import AffCta from "@/components/AffCta";
import PlacementStats from "@/components/PlacementStats";

export const metadata: Metadata = {
  alternates: { canonical: "/review/recruit-it/" },
  title: "リクルートエージェントの評判・口コミ｜2026年の口コミ108件を集計【IT】",
  description:
    "リクルートエージェントのITエンジニア向けの評判を、2026年に App Store へ投稿された口コミ108件（平均1.9）の内容別の集計と、厚生労働省に届け出た就職者数87,754人・6か月以内の離職の割合で整理します。30代・40代の使い方も解説します。",
};

const PAGE_TITLE = "リクルートエージェントの評判・口コミ｜2026年の口コミ108件を集計【IT】";
const PAGE_DESC =
  "リクルートエージェントのITエンジニア向けの評判を、2026年に App Store へ投稿された口コミ108件（平均1.9）の内容別の集計と、厚生労働省に届け出た就職者数87,754人・6か月以内の離職の割合で整理します。30代・40代の使い方も解説します。";

const toc = [
  { id: "summary", label: "評判の要点" },
  { id: "reviews", label: "2026年の口コミ108件の集計" },
  { id: "basic", label: "基本データ表（2026年12月24日確認）" },
  { id: "placement", label: "就職者数と早期離職（厚生労働省）" },
  { id: "strengths", label: "特徴・強み" },
  { id: "countermeasure", label: "デメリットへの対処法" },
  { id: "midcareer", label: "30代・40代エンジニアの活用戦略" },
  { id: "checklist", label: "向いている人／向いていない人" },
  { id: "flow", label: "登録から内定までの5ステップ" },
  { id: "compare", label: "他社との比較・使い分け" },
  { id: "sources", label: "出典" },
  { id: "faq", label: "よくある質問" },
  { id: "related", label: "関連記事" },
];

const basicData: [string, string][] = [
  ["運営会社", "株式会社インディードリクルートパートナーズ（2025年4月1日に株式会社リクルートより分割して創業）"],
  ["許可番号", "有料職業紹介 13-ユ-317880（職業紹介優良事業者の認定あり）"],
  ["求人数（公式）", "公開求人約72万件・非公開求人約24万件（全職種・2026年11月30日時点・採用予定数／公式トップ 2026年12月24日確認）"],
  ["IT職種の求人数", "総数の記載なし（検索画面では「891件以上」のように上限つきで表示され、全体の件数は分かりません）"],
  ["対応エリア", "全国（47都道府県）"],
  ["得意領域", "国内最大級の求人数／大手〜スタートアップまで網羅"],
  ["年収アップ実績", "統一された公式アップ率は未確認（断定せず）"],
  ["サポート期間", "公式トップ・ご利用ガイドに期間の記載なし（2026年12月11日確認）"],
  ["アプリの評価", "App Store 4.45（評価3,653件・2026年12月24日）。2026年の文章つきの口コミ108件に限ると平均1.9"],
  ["料金", "求職者は完全無料"],
];

const reviewTally: [string, string, string][] = [
  ["アプリの操作性・不具合", "24件", "アプリから担当者へ返信できない、起動や更新でエラーになる"],
  ["連絡の遅さ・助言の少なさ", "22件", "面談後に放置された、書類や面接の具体的な助言がなかった"],
  ["希望と違う求人の紹介", "13件", "断った職種や勤務地の求人が届く、応募資格のない求人が混ざる"],
  ["応募数や内定承諾を急かされる", "8件", "とにかく多く応募するよう勧められる、内定後の連絡が多い"],
  ["連絡・書類の手違い", "7件", "応募部門の登録誤り、推薦状の経歴の誤り、面接中止の連絡漏れ"],
  ["担当者が丁寧・親身（良い評価）", "11件", "返信が早い、面接の助言が役に立った、相談しやすい"],
  ["アプリが使いやすい（良い評価）", "7件", "応募が1回の操作で済む、見やすい"],
  ["求人が多い（良い評価）", "6件", "希望に近い求人が見つかる、情報量が多い"],
];

const suitedFor = [
  "とにかく多くの求人を比較してから決めたいエンジニア",
  "非IT企業のDX・社内SEなど業種横断で探したい人",
  "地方在住で全国の求人にアクセスしたい人",
  "短期集中で効率的に転職活動を終えたい人",
];

const notSuitedFor = [
  "じっくり時間をかけて伴走サポートを受けたい人",
  "年収1,000万超のハイクラス専任支援を最優先したい人",
  "Web系スタートアップ特化の濃い情報だけが欲しい人",
];

const steps = [
  {
    title: "1. 無料登録（所要5〜10分）",
    body: "公式サイトから経歴・希望条件を登録します。求人数が膨大なため、希望条件を具体的に入力しておくと紹介の精度が上がります。",
  },
  {
    title: "2. キャリアアドバイザーとの面談",
    body: "電話・オンラインで経験や希望をすり合わせます。求人量が多いぶん、譲れない条件と優先順位を最初に明確化しておくのが重要です。",
  },
  {
    title: "3. 求人紹介・応募",
    body: "大量の求人から条件に合うものを紹介してもらい、職務経歴書を整えて応募します。AIによる求人提案など独自ツールも活用できます。",
  },
  {
    title: "4. 書類添削・面接対策・選考",
    body: "豊富な選考データを踏まえた書類添削・面接対策を受けられます。対策は早めに依頼すると、選考に余裕を持てます。",
  },
  {
    title: "5. 内定・条件交渉・入社",
    body: "内定後は年収・入社日などの条件交渉を代行してもらえます。大手企業からスタートアップまで幅広い選択肢の中で決定できます。",
  },
];

const compareLinks = [
  { name: "リクルートIT と doda の比較", href: "/compare/recruit-vs-doda/" },
  { name: "30代におすすめのエージェント比較", href: "/compare/30s-agents/" },
  { name: "40代向けエージェント比較", href: "/compare/40s-agents/" },
  { name: "求人数・スピード重視で選ぶなら", href: "/compare/speed/" },
  { name: "年収アップ実績ランキング", href: "/compare/salary-ranking/" },
];

const relatedLinks = [
  { name: "doda(IT特化)の評判レビュー", href: "/review/doda-it/" },
  { name: "マイナビIT AGENTの評判レビュー", href: "/review/mynavi-it/" },
  { name: "レバテックキャリアの評判レビュー", href: "/review/levtech/" },
  { name: "エージェントは複数併用すべきか", href: "/knowledge/multiple-agents/" },
  { name: "サポート期間内に転職を決めるコツ", href: "/knowledge/timeline/" },
  { name: "40代エンジニア転職のリアル", href: "/knowledge/40s-reality/" },
];

const faqs = [
  {
    q: "リクルートエージェントの評判が悪いのはなぜですか？",
    a: "2026年に App Store へ投稿された文章つきの口コミ108件では、73件が星1でした。内容はアプリの操作性・不具合（24件）、連絡の遅さや助言の少なさ（22件）、希望と違う求人の紹介（13件）に集まっています。一方で、担当者が丁寧だったという声も11件あり、担当者による差が大きいことがうかがえます。",
  },
  {
    q: "運営会社はリクルートではないのですか？",
    a: "2025年4月1日に株式会社リクルートから分割して創業した、株式会社インディードリクルートパートナーズが運営しています。リクルートホールディングスのグループ会社です。",
  },
  {
    q: "リクルートエージェントITの登録・利用は無料ですか？",
    a: "はい、求職者は完全無料です。求人紹介、書類添削、面接対策、年収交渉まですべて無料で利用できます。費用は採用企業側が負担します。",
  },
  {
    q: "IT求人数はどのくらいですか？",
    a: "公式トップでは、全職種で公開求人約72万件・非公開求人約24万件（2026年11月30日時点・表示件数は採用予定数）と案内されています（2026年12月24日確認）。IT職種だけの総数は公式に記載がなく、検索画面も件数に上限があるため確認できませんでした。",
  },
  {
    q: "40代エンジニアでも利用できますか？",
    a: "はい。求人数が非常に多いため、40代でもPM・PL経験や特定業界の知見があれば紹介につながりやすい傾向があります。ハイクラス帯を厚く狙う場合はビズリーチとの併用も有効です。",
  },
  {
    q: "サポート期間に決まりはありますか？",
    a: "公式トップとご利用ガイドでは、サポート期間の記載を確認できませんでした（2026年12月11日確認）。期間を気にする場合は、初回面談で担当者に確かめてください。",
  },
  {
    q: "他のエージェントと併用できますか？",
    a: "可能です。求人数の多いリクルートエージェントITで母数を確保しつつ、IT特化のレバテックキャリアやハイクラスのビズリーチを併用すると、求人の網と専門性を両立できます。",
  },
  {
    q: "退会・利用停止はできますか？",
    a: "担当者への連絡、または公式サイトの退会フォームから手続きできます。活動を一時休止したい場合も、その旨を伝えれば連絡頻度の調整に応じてもらえます。",
  },
  {
    q: "地方在住でも利用できますか？",
    a: "全国47都道府県の求人を扱っており、地方在住でもオンライン面談で利用できます。リモートワーク求人も多数あります。",
  },
];

export default function RecruitItReview() {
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
      <ArticleJsonLd title={PAGE_TITLE} description={PAGE_DESC} url="/review/recruit-it/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "評判・口コミ一覧", href: "/review/" },
          { name: "リクルートエージェントIT" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          リクルートエージェントの評判・口コミ【2026年の口コミ108件を集計・ITエンジニア向け】
        </h1>
        <p className="text-slate-500 text-sm mb-2">最終更新: 2026年12月24日 | App Store の口コミと厚生労働省への届出データで検証</p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          リクルートエージェントは、株式会社インディードリクルートパートナーズが運営する総合型の転職エージェントです。本記事では、2026年に App Store へ投稿された口コミ108件の内容を分類し、国に届け出た就職者数・離職者数とあわせて、30代・40代のITエンジニアが使う場合の注意点を整理します。
        </p>
        <DataNote
          surveyedAt="2026年12月24日"
          sources={["リクルートエージェント公式トップ", "App Store の口コミ（2026年1月5日〜12月18日の108件）", "厚生労働省 人材サービス総合サイト"]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-3">評判の要点</h2>
            <p className="text-sm text-blue-900 leading-relaxed mb-3">
              <span className="font-bold">求人の多さは評価されていますが、支援の質は担当者による差が大きいサービスです</span>。求人を広く集める目的で使い、助言や技術面の支援は別のエージェントで補う使い方が向いています。
            </p>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・2026年の口コミ108件は平均1.9で、73件が星1です。アプリの不具合、連絡の遅さ、希望と違う求人への不満が目立ちます。</li>
              <li>・担当者が丁寧だったという口コミは11件、求人が多いという口コミは6件あります。</li>
              <li>・令和7年度の就職者は87,754人、無期雇用の就職者のうち6か月以内に離職した人は6.1％です（厚生労働省への届出）。</li>
            </ul>
          </div>
        </section>

        {/* 目次 */}
        <nav aria-label="目次" className="mb-10 bg-slate-50 border border-slate-200 rounded-xl p-5">
          <p className="font-bold text-slate-800 mb-3 text-sm">目次</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-petrol-deep">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 口コミの集計 */}
        <section id="reviews" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2026年に投稿された口コミ108件の集計</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">App Store の評価は4.45（3,653件・2026年12月24日時点）です。このうち、2026年1月5日〜12月18日に投稿された文章つきの口コミは108件あり、星5が17件、星4が3件、星3が8件、星2が7件、星1が73件で、平均は1.9でした。当サイトで内容を分類した結果は次のとおりです（1件が複数の分類に入る場合があります）。</p>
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
          <p className="text-sm text-slate-600 leading-relaxed mb-4">不満の中心は「面談までは連絡が多いが、その後の支援が薄い」「希望を伝えても違う求人が届く」という点です。求人の紹介にはAIによる自動の案内も含まれると担当者から説明されたという声もあり、担当者が選んだ求人と自動で届く求人を分けて見る必要があります。</p>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">これらの口コミは全職種の利用者によるもので、ITエンジニアに限った評価ではありません。文章つきの口コミは不満を持った利用者が投稿しやすい傾向があるため、割合をそのまま利用者全体に当てはめることはできません。口コミの原文は転載していません。</p>
        </section>

        {/* 基本データ表 */}
        <section id="basic" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ表（2026年12月24日確認）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basicData.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            ※求人数は公式トップの表記（全職種・表示件数は採用予定数）で、時期により変動します。2026年9月29日時点の公開求人は約82万件と案内されていました。
          </p>
        </section>

        <AffCta slug="recruit-agent" heading="リクルートエージェントの公式サイト" />

        <PlacementStats company="irp">
          <p>運営会社は2025年4月に設立されたため、登録値は令和7年度の1年分です。就職者87,754人のうち無期雇用は83,999人で、5,144人が6か月以内に離職しています。リクルートダイレクトスカウトなど、同社が行う職業紹介の全体を合計した値です。</p>
          <p>手数料の規定では、入社後1か月以内に自己都合で退職した場合などに、紹介手数料の一部を企業へ返す取り決めが公開されています（1か月以内80％、3か月以内50％、6か月以内10％）。</p>
        </PlacementStats>

        {/* 強み */}
        <section id="strengths" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">リクルートエージェントITの特徴・強み</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">1. 国内最大級の求人数</h3>
              <p className="text-sm text-petrol-deep leading-relaxed">
                公式トップでは、全職種で公開求人約72万件・非公開求人約24万件（2026年11月30日時点）と案内されています。比較できる求人が多い一方で、希望と違う求人も届きやすいため、条件を具体的に伝えることが重要です。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">2. 非公開求人が豊富</h3>
              <p className="text-sm text-petrol-deep leading-relaxed">
                公式トップで約24万件の非公開求人があると案内されており、一般には出回らない好条件のポジションにアクセスできる可能性があります。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">3. 大手〜スタートアップまで業種横断で網羅</h3>
              <p className="text-sm text-petrol-deep leading-relaxed">
                純粋なIT企業だけでなく、製造業・金融・商社などの社内SE・DX推進ポジションまで幅広くカバーします。IT特化エージェントでは見つからない非IT企業のIT求人にアクセスできるのは、総合型ならではの強みです。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">4. 書類・面接対策と条件交渉まで支援</h3>
              <p className="text-sm text-petrol-deep leading-relaxed">
                公式の案内では、キャリア面談、求人紹介、書類・面接対策、年収交渉、入社日の調整までが無料の支援に含まれます。アプリにはAIによる面接練習の機能もあります。
              </p>
            </div>
          </div>
        </section>

        {/* 対処法 */}
        <section id="countermeasure" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デメリットへの対処法</h2>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">担当者と合わない → 担当変更も選択肢に</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                口コミでは担当者による対応の差を指摘する声が多く見られます。返信の遅さや提案のずれが続く場合は、早めに担当変更を申し出てください。
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">選考対策は早めに → 初動を早く設計する</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                登録直後に活動スケジュールを共有し、書類添削・面接対策を早めに依頼することが重要です。
                <Link href="/knowledge/timeline/" className="text-petrol hover:underline">転職スケジュールの組み方</Link>
                も参考にしてください。
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">求人が多すぎて選べない → IT特化を併用して絞る</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                母数が多すぎて選びにくい場合は、専門性の高い
                <Link href="/review/levtech/" className="text-petrol hover:underline">レバテックキャリア</Link>
                を併用し、技術領域に合った求人を厳選する視点を補うと判断しやすくなります。
              </p>
            </div>
          </div>
        </section>

        {/* 30代40代戦略 */}
        <section id="midcareer" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代エンジニアの活用戦略（当サイト独自視点）</h2>
          <div className="text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              当サイトは30代・40代エンジニアの読者を想定しています。その視点でリクルートエージェントITの位置づけを整理します。
            </p>
            <p>
              <span className="font-bold text-slate-800">30代は「求人母数を確保する起点」として有力です。</span>
              全職種で公開求人約72万件という規模は、年収・働き方・技術領域の選択肢を大きく広げます。レバテックの公表値（2025年）では正社員SEの30代平均年収は約499万円とされ、現年収との差を踏まえて応募先の年収レンジを設計する起点に使えます。
            </p>
            <p>
              <span className="font-bold text-slate-800">40代は「業種横断の網」として有効です。</span>
              IT特化エージェントは30代までが中心になりがちですが、総合型のリクルートは非IT企業の社内SE・DX推進ポジションまで広く扱うため、40代の経験者が応募先を見つけやすくなります。同公表値では40代の正社員SE平均年収は約618万円とされ、マネジメントや特定業界の知見を強みに条件交渉する価値があります。
            </p>
            <p>
              経済産業省が2019年に公表した試算では2030年に最大約79万人のIT人材不足が見込まれており、経験豊富なミドル層への需要は底堅いと考えられます。求人数の多いリクルートを主軸に、IT特化やハイクラス特化を併用して「網の広さ」と「専門性」を両立させるのが効率的です。
              <Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">複数エージェント併用のコツ</Link>
              も参考にしてください。
            </p>
          </div>
        </section>

        {/* チェックリスト */}
        <section id="checklist" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">向いている人／向いていない人チェックリスト</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-green-200 rounded-lg p-5">
              <h3 className="font-bold text-green-700 mb-3">向いている人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {suitedFor.map((s, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-green-600 shrink-0">✓</span>{s}</li>
                ))}
              </ul>
            </div>
            <div className="border border-red-200 rounded-lg p-5">
              <h3 className="font-bold text-red-700 mb-3">向いていない人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {notSuitedFor.map((s, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-500 shrink-0">✕</span>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5ステップ */}
        <section id="flow" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録から内定までの5ステップ</h2>
          <ol className="space-y-3">
            {steps.map((s, i) => (
              <li key={i} className="border border-slate-200 rounded-lg p-5">
                <h3 className="font-bold text-slate-800 mb-1 text-sm">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 他社比較 */}
        <section id="compare" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">他社との比較・使い分け</h2>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
            リクルートエージェントITは「求人数」が大きな強みですが、専門性の深さやハイクラス特化では他社が優れる場面もあります。目的別の比較記事も参考にしてください。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {compareLinks.map((item, i) => (
              <Link key={i} href={item.href} className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
                {item.name} →
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">リクルートエージェントITに無料相談する</h2>
          <p className="text-blue-100 text-sm mb-4">国内最大級の求人から、ご自身に合うIT求人を探してみませんか？</p>
          <a href="https://www.r-agent.com/" target="_blank" rel="nofollow noopener" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">無料カウンセリングを予約する</a>
          <AffCta slug="recruit-agent" heading="リクルートエージェントの公式サイト" />
        </section>

        {/* 評判・口コミの参照元 */}
        <section id="sources" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典（2026年12月24日確認）</h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li><a href="https://www.r-agent.com/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">リクルートエージェント公式サイト（求人数・支援の流れ）</a></li>
            <li><a href="https://www.indeedrecruit-partners.co.jp/about/profile/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">株式会社インディードリクルートパートナーズ 会社概要</a></li>
            <li><a href="https://www.indeedrecruit-partners.co.jp/license-epb/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">同社 事業許可内容について（業務の運営に関する規程・手数料表）</a></li>
            <li><a href="https://apps.apple.com/jp/app/id6499424428" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">App Store「リクルートエージェント」の評価と口コミ</a></li>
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
        <section id="related" className="scroll-mt-20">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedLinks.map((item, i) => (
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
