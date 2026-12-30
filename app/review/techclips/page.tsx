import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "TechClipsエージェントの評判・口コミ｜公開求人677件と評判記事4本で検証【2026年12月】";
const DESCRIPTION =
  "TechClips（テッククリップス）エージェントの評判・口コミを検証しています。公開求人677件の勤務地・年収・職種の集計、公式の体験談10件の年収の変化、評判記事4本に共通する不満（首都圏への集中・求人数・対応）をまとめています。";
const URL = "/review/techclips/";

export const metadata: Metadata = {
  alternates: { canonical: "/review/techclips/" },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "要点（どんな人向けか）" },
  { id: "basic", label: "基本データ表（2026年12月31日確認）" },
  { id: "jobs", label: "公開求人677件の集計" },
  { id: "voices", label: "公式の体験談10件の集計" },
  { id: "cases", label: "公式の転職事例2件の進み方" },
  { id: "strength", label: "特徴・強み" },
  { id: "good", label: "良い評判" },
  { id: "bad", label: "悪い評判と対処法" },
  { id: "salary", label: "30代・40代の年収相場データ" },
  { id: "middle", label: "30代・40代エンジニアの活用戦略" },
  { id: "fit", label: "向いている人／向いていない人" },
  { id: "flow", label: "登録から内定までの5ステップ" },
  { id: "compare", label: "他社との使い分け" },
  { id: "sources", label: "評判・口コミの参照元" },
  { id: "faq", label: "よくある質問" },
];

const basicData: [string, string][] = [
  ["運営会社", "notari株式会社（2014年12月設立・東京都港区）"],
  ["許可番号", "有料職業紹介 13-ユ-308393"],
  ["対象", "ITエンジニア（SIer・SESから事業会社やITコンサルへの転職が中心）"],
  ["紹介先", "事業会社に特化。ITコンサルティングファームの求人も多数（公式）"],
  ["求人数", "公式の案内は5,000件超（紹介できる企業は1,000社以上）。サイトで見られる公開求人は677件・52社（12月17日に当サイトが数えた件数。12月31日の件数表示も677件）"],
  ["求人の年収", "年収500万円以上の求人のみ（公式）"],
  ["実績", "利用者の95%が年収アップ、転職後1年以内の離職者ゼロを更新中（公式。集計した期間と人数の記載はありません）"],
  ["対応エリア", "首都圏（東京・神奈川・埼玉・千葉）が中心"],
  ["担当者", "現役エンジニアのキャリアコンサルタント"],
  ["料金", "求職者は無料"],
];

// 公開求人の集計：agent.tech-clips.com/jobs/ の34ページ・677件を2026-12-17に全件確認
const jobStats: [string, string][] = [
  ["勤務地", "東京都671件／記載なし6件"],
  ["年収の表示", "応相談429件（63%）／上限額の表示あり248件"],
  ["上限額の内訳", "500万〜700万円が34件／800万〜900万円が144件／1,000万円以上が70件"],
  ["多い職種", "サーバーサイド80件／アプリ54件／インフラ50件／フロントエンド49件／社内SE35件"],
  ["管理・上流の職種", "PM25件／プロダクトマネージャー24件／EM20件／ITコンサルタント14件"],
  ["フルリモートの語を含む求人", "18件"],
  ["求人を出している企業", "52社。DMM.com 83件、freee 47件、クラスメソッド 45件など上位4社で約3割"],
];

// 公式「利用者の声」10件（本人申告・2026-12-31確認）
const voices: [string, string, string][] = [
  ["49歳・男性", "ITエンジニア → ITコンサル", "800万→1,000万円"],
  ["48歳・女性", "デザイナー → ITコンサルタント", "1,200万→1,400万円"],
  ["47歳・女性", "PM → ITコンサルタント", "650万→800万円"],
  ["40歳・男性", "ITエンジニア → ITコンサル", "800万→950万円"],
  ["37歳・男性", "バックエンド → ITコンサルタント", "860万→1,100万円"],
  ["36歳・女性", "ITエンジニア → ITコンサルタント", "600万→750万円"],
  ["29歳・女性", "バックエンド → ITコンサルタント", "500万→650万円"],
  ["29歳・女性", "テストエンジニア → テスト設計者", "300万→380万円"],
  ["25歳・男性", "ITエンジニア → ITコンサル", "300万→500万円"],
  ["25歳・女性", "データアナリスト → CRMコンサルタント", "350万→460万円"],
];

// 公式「転職事例」2件（agent.tech-clips.com/cases/4452/・/4499/、2026-12-31確認）
const cases: [string, string, string][] = [
  ["相談時の仕事", "外資系SaaS企業のマーケティング（前職は広告代理店で業務改善・PMO）", "地方の受託開発会社のプロジェクトリーダー・PM"],
  ["面談と練習", "面談3回（模擬面接では別の担当者が面接官役）", "キャリア面談2回と面接練習5回（約3週間・合計約3時間）"],
  ["応募と書類選考", "4社に応募し、1社が通過", "10社以上に応募し、3分の1ほどが通過"],
  ["内定までの期間", "約3か月", "約半年（うち数か月は本人が検討した期間）"],
  ["転職先", "独立系コンサルティング会社（シニアコンサルタント）", "実行支援型のITコンサルティング会社（コンサルタント）"],
];

const goodReviews = [
  {
    title: "担当者が現役エンジニアで、技術の話が通じる（4本中4本）",
    body: "4本すべてが良い点として挙げています。他社では技術の話が通じにくかったという比較や、スキルを正確に見てもらえたという声が載っています。公式サイトのよくある質問にも、担当者が自社サービスの開発を兼務していると書かれています。",
  },
  {
    title: "年収が上がる求人を紹介された（4本中4本）",
    body: "4本とも、年収500万円以上の求人に絞っている点か、年収が上がった声のどちらかを載せています。公式の体験談10件でも、全員の年収が上がっています。ただし、公開求人の63%は年収が「応相談」で、金額は面談で確かめる必要があります。",
  },
];

const badReviews = [
  {
    title: "求人が東京・首都圏に集中している（4本中4本）",
    body: "4本すべてが挙げている不満です。「東京を除く関東圏で探したが、東京の求人しかないと言われた」という投稿も引用されています。当サイトが公開求人677件を確認したところ、勤務地は東京都が671件、記載なしが6件で、神奈川・埼玉・千葉を勤務地とする公開求人は見つかりませんでした。",
    cope: "東京都内へ通えるかどうかを先に判断してください。地方勤務を希望する場合は、全国の求人を扱うdodaやレバテックキャリアと併用すると選択肢が増えます。",
  },
  {
    title: "求人数が少ない・希望に合う求人がなかった（4本中3本）",
    body: "公式サイトも、大手の総合型エージェントより求人数が少ないことを認めています。求人を大量に送るのではなく、経歴に合わせて絞り込む方針と説明しています。",
    cope: "求人の数を見比べたい方は、総合型のエージェントを1社加えてください。公式サイトは併用を認めており、同じ企業への重複応募だけ避けるよう案内しています。",
  },
  {
    title: "連絡が遅い・対応が冷たいと感じた（4本中3本）",
    body: "「書類の提出前に1週間以上連絡がなかった」「経歴から転職は難しいとほのめかされ、その後のサポートが減った」という声が引用されています。",
    cope: "初回の連絡で、希望する連絡手段と時間帯、次の連絡の期日を決めておくと、行き違いを減らせます。申し込みから1週間たっても連絡がない場合は、入力した電話番号やメールアドレスの誤りが考えられるため、公式サイトはもう一度申し込むよう案内しています。",
  },
  {
    title: "未経験や経験の浅い人は紹介を受けにくい（4本中3本）",
    body: "公式サイトも、向いていない人として「IT業界未経験の方」を挙げ、求人のほとんどが実務経験を前提としていると説明しています。",
    cope: "実務経験が浅い場合は、未経験者や第二新卒の求人を扱うエージェントを先に検討してください。",
  },
];

const fitYes = [
  "IT実務経験のある30代・40代エンジニア",
  "SIer・SESから事業会社やITコンサルへ移りたい",
  "年収500万円以上の高年収求人を狙いたい",
  "東京都内へ通勤できる",
  "現役エンジニア視点のサポートを受けたい",
];

const fitNo = [
  "IT実務未経験・経験が浅く即戦力アピールが難しい",
  "地方在住・地方転職を中心に探している",
  "SIer・SESへの転職を希望している",
  "フリーランス（業務委託）で単価を最大化したい",
];

const flow = [
  {
    step: "STEP1",
    title: "無料登録（約1〜3分）",
    body: "公式サイトから経歴・希望条件を登録します。移りたい業界（事業会社・ITコンサルなど）や、使いたい技術・希望年収を入力しておくと提案がスムーズです。",
  },
  {
    step: "STEP2",
    title: "キャリアカウンセリング",
    body: "現役エンジニア視点のコンサルタントと面談します。転職で実現したいこと・希望年収・避けたい条件をすり合わせます。年収を上げたい軸を最初に明確に伝えます。",
  },
  {
    step: "STEP3",
    title: "求人紹介・応募確認",
    body: "年収500万円以上の求人の紹介を受けます。応募は自分の同意後に進めるよう明言し、応募先を都度確認します。",
  },
  {
    step: "STEP4",
    title: "書類添削・面接対策・選考",
    body: "職務経歴書の添削や面接対策を受けて選考に進みます。応募先に合わせた技術経歴の見せ方を相談できます。",
  },
  {
    step: "STEP5",
    title: "内定・年収交渉・入社",
    body: "内定後は年収・条件の交渉をサポートします。複数内定の比較や退職交渉の相談をして入社日を調整します。",
  },
];

const faqs = [
  {
    q: "TechClipsエージェントの評判は良いですか？",
    a: "評判記事4本（2026年12月17日確認）では、担当者が現役エンジニアで話が通じる点を4本すべてが評価しています。一方で、求人が東京・首都圏に集中している点も4本すべてが不満として挙げています。東京都内で働けるかどうかで評価が分かれます。",
  },
  {
    q: "自社開発企業だけを紹介してもらえますか？",
    a: "公式サイトの現在の説明は「事業会社に特化」で、ITコンサルティングファームの求人も多数あるとしています。「紹介求人の100%が自社開発企業」という記載は、2026年12月17日に確認した公式ページにはありませんでした。公開求人にはNTTデータグループやクラスメソッドなどの求人も含まれます。",
  },
  {
    q: "地方在住でも利用できますか？",
    a: "公式サイトは、首都圏以外での勤務を希望する方を「向いていない人」に挙げています。公開求人677件のうち勤務地が東京都のものは671件で、残り6件は勤務地の記載がありません。求人の本文にフルリモートの語があるのは18件です。",
  },
  {
    q: "40代でも利用できますか？",
    a: "公式の体験談10件のうち4件が40代（40歳・47歳・48歳・49歳）で、4件とも転職先はITコンサルタントです。年収は150万〜200万円上がっています。成功した方だけの声のため、同じ結果になるとは限りません。",
  },
  {
    q: "年収はどのくらい上がりますか？",
    a: "公式サイトは利用者の95%が年収アップとしていますが、集計した期間と人数の記載はありません。公開されている体験談10件では、80万〜240万円、平均163万円上がっています（当サイト計算）。",
  },
  {
    q: "未経験でも使えますか？",
    a: "公式サイトは、IT業界未経験の方を「向いていない人」に挙げています。求人のほとんどが実務経験を前提としているためです。",
  },
  {
    q: "登録すると電話がしつこく来ますか？",
    a: "公式サイトは、希望する連絡手段と時間帯を初回に聞き、その範囲で連絡すると説明しています。評判記事では、連絡の多さよりも連絡が遅いという不満が引用されています。",
  },
  {
    q: "申し込んだのに連絡が来ないときはどうすればよいですか？",
    a: "公式サイトは、入力した電話番号やメールアドレスが間違っている可能性があるとして、もう一度申し込むよう案内しています（2026年12月31日確認）。",
  },
  {
    q: "内定までの期間と応募数の目安はどのくらいですか？",
    a: "公式サイトが公開している転職事例2件では、4社に応募して約3か月、10社以上に応募して約半年（うち数か月は本人が検討した期間）で内定しています。書類選考の通過は、4社中1社と、10社以上のうち3分の1ほどでした（2026年12月31日確認）。2件だけの事例のため、目安としてお考えください。",
  },
  {
    q: "他社と併用してもいいですか？",
    a: "公式サイトは併用して構わないと案内しています。同じ企業への重複応募だけ避けるよう求めています。",
  },
];

const related = [
  { name: "レバテックキャリアの評判（IT特化・全国）", href: "/review/levtech/" },
  { name: "ビズリーチ（ITハイクラス）の評判", href: "/review/bizreach-it/" },
  { name: "doda（総合型・全国対応）の評判", href: "/review/doda-it/" },
  { name: "IT転職エージェントの比較", href: "/compare/agents/" },
  { name: "正社員という働き方の基礎", href: "/employment/seishain/" },
  { name: "口コミ・評判レビュー一覧", href: "/review/" },
];

export default function TechClipsReview() {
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
          { name: "TechClips" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          TechClipsエージェントの評判・口コミ【30代・40代エンジニア向け】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月31日 ｜ 公開求人677件・公式の体験談10件と転職事例2件・評判記事4本で検証
        </p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          TechClips（テッククリップス）エージェントは、担当者が現役エンジニアで技術の話が通じる点が評価されている、<span className="font-bold">ITエンジニア専門の転職エージェント</span>です。不満で最も多いのは、求人が東京・首都圏に集中していることです。当サイトが公開求人677件をすべて確認したところ、勤務地は東京都が671件、記載なしが6件でした。東京都内で事業会社やITコンサルへ移りたい経験者に向いています。
        </p>
        <DataNote
          surveyedAt="2026年12月31日（公開求人の集計と評判記事は12月17日）"
          sources={[
            "TechClipsエージェント公式サイト（公開求人・利用者の声・サービス紹介）",
            "notari株式会社",
            "評判記事4本（本文に記載）",
          ]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">このような方におすすめ</h2>
            <p className="text-sm text-blue-900 mb-3">
              <span className="font-bold">総合評価：東京都内で、SIer・SESから事業会社やITコンサルへ年収を上げて移りたい経験者向けです。</span>
            </p>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・公式の体験談10件は全員の年収が上がり、上がり幅は平均163万円です（当サイト計算）。9件の転職先はコンサルタント職です。</li>
              <li>・40代の体験談が4件あります。</li>
              <li>・公開求人の63%は年収が「応相談」です。金額の範囲は面談で確認してください。</li>
              <li>・地方勤務や、SIer・SESへの転職を希望する方には向いていません。</li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ表（2026年12月31日確認）</h2>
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
            ※<a href="https://agent.tech-clips.com/services/aboutagent/" target="_blank" rel="nofollow noopener" className="underline">公式サイトのサービス紹介</a>・<a href="https://notari.co.jp/" target="_blank" rel="nofollow noopener" className="underline">運営会社のサイト</a>で2026年12月31日に確認しました。
          </p>
        </section>

        {/* 公開求人の集計 */}
        <section id="jobs" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公開求人677件の集計（勤務地・年収・職種）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            公式サイトの<a href="https://agent.tech-clips.com/jobs/" target="_blank" rel="nofollow noopener" className="text-petrol hover:underline">公開求人一覧</a>を2026年12月17日にすべて確認し、当サイトで数えました。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <tbody>
                {jobStats.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            公式サイトは首都圏（東京・神奈川・埼玉・千葉）を対応エリアとしていますが、公開求人で勤務地が分かるものはすべて東京都でした。求人名に「大阪」を含むものも、勤務地の欄は東京都の住所です。神奈川・埼玉・千葉での勤務を希望する場合は、非公開求人の有無を面談で確認してください。
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            公開求人には「株式会社ミクシィ」（現・MIXI）のように以前の社名のまま載っているものもあります。募集が続いているかどうかは、応募の前に担当者へ確認することをおすすめします。非公開求人は、この集計に含まれていません。
          </p>
        </section>

        {/* 公式の体験談 */}
        <section id="voices" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式の体験談10件で年収はどう変わったか</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            公式サイトの<a href="https://agent.tech-clips.com/voices/" target="_blank" rel="nofollow noopener" className="text-petrol hover:underline">利用者の声</a>に載っている10件を、年齢の高い順に並べました（2026年12月31日確認）。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="px-3 py-2 text-left font-medium">年齢・性別</th>
                  <th className="px-3 py-2 text-left font-medium">転職前 → 転職後</th>
                  <th className="px-3 py-2 text-left font-medium">年収</th>
                </tr>
              </thead>
              <tbody>
                {voices.map(([a, b, c], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">{a}</td>
                    <td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">{b}</td>
                    <td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            年収の上がり幅は80万〜240万円、平均163万円です（当サイト計算・本人申告の金額）。10件中9件はコンサルタント職への転職で、事業会社の開発職に移った例は載っていません。公式サイトも、転職を決めた方の声だけで、途中で他社を選んだ方や求人を紹介できなかった方の声は含まれないと説明しています。
          </p>
        </section>

        {/* 公式の転職事例 */}
        <section id="cases" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式の転職事例2件でわかる面談と選考の進み方</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            公式サイトは、実際の面談をもとにした<a href="https://agent.tech-clips.com/cases/" target="_blank" rel="nofollow noopener" className="text-petrol hover:underline">転職事例</a>も公開しています。2026年12月31日時点で載っている2件から、面談の回数・応募数・期間を当サイトで整理しました。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="px-3 py-2 text-left font-medium min-w-[5.5rem]">項目</th>
                  <th className="px-3 py-2 text-left font-medium">30代後半・男性</th>
                  <th className="px-3 py-2 text-left font-medium">20代後半・男性</th>
                </tr>
              </thead>
              <tbody>
                {cases.map(([a, b, c], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th scope="row" className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200 align-top">{a}</th>
                    <td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">{b}</td>
                    <td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            2件とも内定に至った事例ですが、書類選考で見送りになった応募のほうが多く、書類を通過したのは4社中1社と、10社以上のうち3分の1ほどでした。応募先を数社に絞り込みすぎず、期間は3か月から半年を見込んでおくと計画を立てやすくなります。
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            転職後の年収は、2件とも記載がありません。公式サイトは、個人が特定されないよう年齢・居住地・企業名・経歴の一部・日程を変更していると説明しています。運営会社が選んだ事例のため、利用者全体の傾向を示すものではありません。
          </p>
        </section>

        {/* 強み */}
        <section id="strength" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">TechClipsエージェントの特徴・強み</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">1. 担当者が現役エンジニア</h3>
              <p className="text-sm text-petrol-deep">
                公式サイトは、担当者がIT業界を数社経験し、自社サービスの開発も兼務していると説明しています。使っている技術を一から説明したくない方に合います。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">2. SIer・SESから事業会社やITコンサルへの転職が中心</h3>
              <p className="text-sm text-petrol-deep">
                公式サイトは紹介先を「事業会社に特化」としています。体験談ではITコンサルへの転職が多く、公式サイトも強みとして挙げています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">3. 転職するか決めていない段階でも相談できる</h3>
              <p className="text-sm text-petrol-deep">
                公式サイトは、キャリア設計の相談だけの申し込みも受け付けており、今の会社に残る結論になっても構わないとしています。公式の転職事例にも、最初の面談では求人を紹介せず、本人が数か月考えてから応募を始めた例があります。
              </p>
            </div>
          </div>
        </section>

        {/* 良い評判 */}
        <section id="good" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">評判記事4本に共通する良い評判</h2>
          <p className="text-sm text-slate-600 mb-4">
            「TechClipsエージェント 評判」で検索して見つかった記事のうち、本文を読めた4本（末尾の参照元に記載）を2026年12月17日に確認し、取り上げている記事の本数を数えました。サービスを紹介する目的の記事が含まれ、公式サイトの声の引用もあるため、好意的な内容に偏っている可能性があります。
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

        {/* 悪い評判 */}
        <section id="bad" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">評判記事4本に共通する悪い評判と対処法</h2>
          <p className="text-sm text-slate-600 mb-4">
            同じ4本が挙げている不満を、公式サイトの説明と公開求人の集計に照らして整理しました。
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

        {/* 年収相場データ */}
        <section id="salary" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアの年収相場データ
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            TechClipsが扱う「年収500万円以上」の求人が自分に合うかを判断するには、自分の年代の相場を知っておくことが大切です。以下はレバテックが公表する年代別平均年収（2025年・正社員SE）です。提案された求人や交渉額の妥当性を判断する目安にしてください。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <tbody>
                {([
                  ["20代", "約378万円"],
                  ["30代", "約499万円"],
                  ["40代", "約618万円"],
                  ["50代", "約685万円"],
                ] as [string, string][]).map(([a, b], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200">
                      {a}
                    </th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            年収1,000万円以上の割合は30代で8.01%、40代で12.67%です（レバテック公表・2025年）。厚労省 job tag「システムエンジニア（受託開発）」の平均年収は578.5万円・平均年齢37.1歳で、ミドル層が市場のボリュームゾーンです。年収500万円以上の求人に絞るTechClipsは、30代の平均を上回る年収を目指す方の選択肢になります。
          </p>
          <p className="text-xs text-slate-400">
            ※出典：レバテック公表の年代別平均年収（2025年）、厚生労働省 job tag。年収は職種・地域・経験により大きく異なります。
          </p>
        </section>

        {/* 30代40代視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代エンジニアが使う場合の戦略
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              当サイトはミドルエンジニアの転職を扱う立場から、年代別の使い方を整理します。TechClipsは、東京都内でSIer・SESから事業会社やITコンサルへ移りたい30代・40代に合うエージェントです。
            </p>
            <p>
              <span className="font-bold text-slate-700">30代の場合：</span>
              公式の体験談では、37歳が860万円から1,100万円、36歳が600万円から750万円に上がっています。2件ともITコンサルタントへの転職のため、事業会社の開発職を希望する場合は面談でその旨を最初に伝えてください。求人数を補うため、IT特化大手のレバテックキャリアと併用するのが堅実です。
            </p>
            <p>
              <span className="font-bold text-slate-700">40代の場合：</span>
              体験談10件のうち4件が40代で、4件ともITコンサルタントへの転職です。公開求人にはPM25件、EM20件、システムアーキテクト14件があり、管理や設計の経験を活かせる求人から確認すると効率的です。求人の幅を確保するために、ハイクラスのビズリーチや全国対応のdodaを併用すると選択肢が広がります。
            </p>
            <p>
              経産省「IT人材需給に関する調査」（2019年公表の試算）では2030年に最大約79万人のIT人材不足が見込まれており、経験あるミドル層への需要は底堅いと考えられます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">他社との使い分け</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            TechClipsの公開求人は東京都内に集中しています。地方の求人や、SIerを含めた比較が必要な場合は、次のエージェントとの併用を検討してください。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/review/levtech/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              レバテックキャリア（IT特化・全国）の評判 →
            </Link>
            <Link href="/review/bizreach-it/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              ビズリーチ（ITハイクラス）の評判 →
            </Link>
            <Link href="/review/doda-it/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              doda（総合型・全国対応）の評判 →
            </Link>
            <Link href="/compare/agents/" className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
              IT転職エージェントの比較 →
            </Link>
          </div>
        </section>

        {/* 評判・口コミの参照元 */}
        <section id="sources" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">評判・口コミの参照元</h2>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
            良い評判・悪い評判の本数は、次の4本を数えたものです（2026年12月17日確認）。口コミの原文は、短い引用と要約だけを載せています。
          </p>
          <ul className="space-y-2 text-sm">
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a
                href="https://sakufuri.jp/media/techclips/"
                rel="nofollow noopener"
                target="_blank"
                className="text-petrol hover:underline font-medium"
              >
                TechClipsエージェントの口コミ・評判（サクフリ）
              </a>
            </li>
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a
                href="https://jobs.qiita.com/tech-clips/"
                rel="nofollow noopener"
                target="_blank"
                className="text-petrol hover:underline font-medium"
              >
                TechClipsエージェントの評判・口コミ（Qiita Job Change）
              </a>
            </li>
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a
                href="https://talentsquare.co.jp/career/techclips-agent-reputation/"
                rel="nofollow noopener"
                target="_blank"
                className="text-petrol hover:underline font-medium"
              >
                TechClipsエージェントの評判・口コミを解説（タレントスクエア）
              </a>
            </li>
            <li className="border border-slate-200 rounded-lg px-4 py-3">
              <a
                href="https://tleon.co.jp/media/techclips-review/"
                rel="nofollow noopener"
                target="_blank"
                className="text-petrol hover:underline font-medium"
              >
                TechClipsエージェントの評判（tleon）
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

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">TechClipsエージェントに無料相談する</h2>
          <p className="text-blue-100 text-sm mb-4">
            東京都内で事業会社やITコンサルへの転職を検討している方は、公式サイトから無料で相談できます。
          </p>
          <a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+GB1IC2+3SWM+5YRHE" target="_blank" rel="nofollow sponsored noopener" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">
            TechClipsエージェント公式サイトで無料相談する
          </a>
          <span dangerouslySetInnerHTML={{ __html: '<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BIQI9+GB1IC2+3SWM+5YRHE" alt="">' }} />
          <p className="text-blue-100 text-xs mt-2">PR</p>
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
