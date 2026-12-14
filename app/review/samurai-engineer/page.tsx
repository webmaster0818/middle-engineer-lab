import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "侍エンジニアの評判・特徴は？30代40代のリスキリング目線で料金・給付金を検証【2026年12月】";
const DESCRIPTION =
  "マンツーマン専門のプログラミングスクール「侍エンジニア（SAMURAI ENGINEER）」を、30代・40代の未経験からのキャリアチェンジ・リスキリングの目線で整理します。料金（税込）、専門実践教育訓練給付金、50歳以上の5%OFF、転職保証コースの条件、返金規定、向く人・向かない人を公式情報（2026年12月14日確認）で解説します。";
const URL = "/review/samurai-engineer/";
const OFFICIAL_URL = "https://www.sejuku.net/";
const COURSE_URL = "https://lp.sejuku.net/web-job-change_ss/";
const SENIOR_URL = "https://www.sejuku.net/courses/sdgs/senior/";
const LEGAL_URL = "https://www.sejuku.net/corp/legal";
const COMPANY_URL = "https://www.openupitengineer.co.jp/company/overview/";

export const metadata: Metadata = {
  alternates: { canonical: "/review/samurai-engineer/" },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "要点（どんな人向けか）" },
  { id: "basic", label: "基本データ表（2026年12月14日確認）" },
  { id: "price", label: "Webエンジニア転職コースの料金" },
  { id: "strength", label: "特徴・強み" },
  { id: "caution", label: "注意点と対処法" },
  { id: "middle", label: "30代・40代のリスキリングで使う視点" },
  { id: "fit", label: "向いている人／向いていない人" },
  { id: "flow", label: "利用の流れ" },
  { id: "faq", label: "よくある質問" },
];

const basicData: [string, string][] = [
  ["サービス名", "侍エンジニア（SAMURAI ENGINEER）"],
  ["サービス種別", "マンツーマン専門のプログラミングスクール（公式は「日本初のマンツーマン専門」と自称。2013年創業以来マンツーマン特化）"],
  ["運営会社", "株式会社オープンアップITエンジニア（特定商取引法に基づく表記の事業者。2026年10月1日に株式会社SAMURAIが同社へ事業統合・公式トップのお知らせ）"],
  ["サポート体制", "現役エンジニア講師1人が卒業まで担当＋講師とは別に学習コーチ。転職保証コースではキャリアアドバイザーも付く（公式）"],
  ["料金（例）", "Webエンジニア転職コース 16週間 728,000円（税込・入学金99,000円込み）など。詳細は下の料金表"],
  ["給付金", "厚生労働省の専門実践教育訓練給付金の対象講座あり（受講料の最大80%・最大64万円。条件はコース・本人の受給資格による）"],
  ["年齢による割引", "50歳以上 優待プログラム：全コース一律5%OFF（公式）"],
  ["返金", "契約内容の通知から8日以内の解約は全額返金。クーリング・オフの適用なし（特定商取引法に基づく表記）"],
  ["受講前の相談", "無料カウンセリングあり（公式）"],
];

const priceRows: [string, string][] = [
  ["16週間", "728,000円"],
  ["24週間", "924,000円"],
  ["36週間", "1,143,500円"],
  ["集中8週間", "497,000円（給付金で最大316,272円支給・実質180,728円と公式に記載）"],
  ["集中12週間", "698,000円"],
  ["集中18週間", "924,000円"],
];

const cautions = [
  {
    title: "費用は数十万〜100万円超の水準",
    body: "Webエンジニア転職コースの合計額（税込・受講料＋入学金99,000円）は、集中8週間の497,000円から36週間の1,143,500円までです（2026年12月14日確認）。給付金の対象になれば負担は下がりますが、支給の可否はコースと本人の受給資格によります。",
    cope: "申し込み前に、自分が専門実践教育訓練給付金の受給資格を満たすかをハローワークで確認し、給付金がない場合の総額でも納得できるかを判断してください。",
  },
  {
    title: "ITエンジニア転職にスクールは必須ではない",
    body: "未経験からの転職でも、スクールに通わず無料教材などで基礎を学び、未経験対応のエージェントに相談しながら進める方法があります。スクールは費用がかかるため、目的に対して費用対効果が見合うかの判断が必要です。",
    cope: "まず無料の学習サイトで基礎に触れ、続けられそうか・どの言語に関心があるかを確かめてから、無料カウンセリングで具体的なカリキュラムと総額を比較すると判断しやすくなります。",
  },
  {
    title: "転職保証・成功率の数値は条件付きの自社集計",
    body: "転職保証コースの「転職成功率99%・平均年収65万円アップ」は、所定の学習完了および転職活動をした方を対象とした2021年1月〜2022年6月の集計です（公式）。受講者全員の結果を示す数値ではなく、年代別の内訳も公式には示されていません。",
    cope: "全額返金の条件（学習完了・転職活動の要件など）を、契約前に無料カウンセリングと利用約款で必ず確認してください。",
  },
  {
    title: "8日を過ぎた解約は解約手数料がかかる",
    body: "契約内容の通知から8日以内の解約は全額返金ですが、クーリング・オフの適用はなく、それ以外は利用約款に従い所定の解約手数料での解約となります（特定商取引法に基づく表記）。",
    cope: "学習時間を確保できるかを家族や現職の繁忙期と照らし合わせ、通知から8日以内に続けられるかを見極めてください。",
  },
];

const fitYes = [
  "30代・40代で、未経験からエンジニアへのキャリアチェンジを本気で検討している",
  "独学が続かず、講師に1対1で質問できる環境がほしい",
  "給付金の受給資格を確認したうえで、費用を投資として判断できる",
  "50歳以上で、リスキリングの手段を探している（全コース5%OFF）",
];

const fitNo = [
  "すでにエンジニア実務経験があり、転職先を探したい（転職エージェントの方が直接的）",
  "まずは費用をかけずに適性を確かめたい",
  "毎週の学習時間を確保する見込みが立たない",
  "第三者サイトの評点・件数を見比べてから決めたい",
];

const flow = [
  {
    step: "STEP1",
    title: "無料カウンセリング",
    body: "公式サイトから無料カウンセリングを申し込み、目的・学習時間・希望コースを相談します。",
  },
  {
    step: "STEP2",
    title: "コース・給付金の確認",
    body: "コースと期間を選び、専門実践教育訓練給付金の対象かどうか・自分の受給資格を確認します。",
  },
  {
    step: "STEP3",
    title: "受講開始",
    body: "Webエンジニア転職コースの場合、基礎（1〜2か月）→応用（3か月目）→模擬案件（4か月目）→オリジナルアプリ（5〜6か月目）の順で進みます（公式）。",
  },
  {
    step: "STEP4",
    title: "転職活動",
    body: "転職保証コースではキャリアアドバイザーが付きます（公式）。並行して未経験対応の転職エージェントにも相談すると、求人の比較材料が増えます。",
  },
];

const faqs = [
  {
    q: "侍エンジニアの料金はいくらですか？",
    a: "Webエンジニア転職コースの合計額（税込・受講料＋入学金99,000円）は、16週間728,000円、24週間924,000円、36週間1,143,500円、集中8週間497,000円、集中12週間698,000円、集中18週間924,000円です（2026年12月14日に公式で確認）。",
  },
  {
    q: "給付金は使えますか？",
    a: "公式には、厚生労働省の専門実践教育訓練給付金の認定を受けており、受講料（税込）の最大80%（最大64万円）が支給される旨の記載があります。支給はコースと本人の受給資格によるため、ハローワークで受給資格を確認してください。",
  },
  {
    q: "30代・40代の未経験でも受講できますか？",
    a: "受講は可能です。公式によると受講生の90%が未経験者です（フリーランスコースの説明）。50歳以上には全コース一律5%OFFの優待プログラムがあります。ただし転職のしやすさは年齢や職種で変わるため、学習と並行して転職エージェントにも相談することをおすすめします。",
  },
  {
    q: "転職保証の内容は？",
    a: "転職保証コースでは、内定が出なかった場合は全額返金とされています（公式）。転職成功率99%・平均年収65万円アップは、所定の学習完了および転職活動をした方を対象とした2021年1月〜2022年6月の集計です。返金の条件は契約前に確認してください。",
  },
  {
    q: "途中で解約できますか？",
    a: "契約内容の通知から8日以内の解約は全額返金です。クーリング・オフの適用はなく、それ以外は利用約款に従い所定の解約手数料で解約となります（特定商取引法に基づく表記）。",
  },
  {
    q: "プログラミングスクールに通う必要はありますか？",
    a: "必須ではありません。無料の学習サイトで基礎を学び、未経験対応の転職エージェントに相談しながら進める方法もあります。スクールは講師に1対1で質問できる環境を費用で得る選択肢として、費用対効果で判断してください。",
  },
];

const related = [
  { name: "未経験向け転職エージェント比較", href: "/compare/inexperienced/" },
  { name: "30代未経験からのエンジニア転職", href: "/knowledge/inexperienced-30s/" },
  { name: "エンジニアのリスキリング", href: "/knowledge/reskilling/" },
  { name: "無料で学べるプログラミング学習サイト", href: "/knowledge/free-learning-sites/" },
  { name: "エンジニアの勉強時間の目安", href: "/knowledge/study-time/" },
  { name: "転職サービス評判一覧（ハブ）", href: "/review/" },
];

export default function SamuraiEngineerReview() {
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
          { name: "侍エンジニア" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          侍エンジニアの評判・特徴は？30代40代のリスキリング目線で料金・給付金を検証【2026年12月】
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          最終更新: 2026年12月14日 ｜ マンツーマン専門のプログラミングスクールを公式情報で検証
        </p>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          侍エンジニア（SAMURAI ENGINEER）は、マンツーマン専門のプログラミングスクールです。本記事では公式サイトの情報（2026年12月14日確認）をもとに、30代・40代が未経験からエンジニアへキャリアチェンジする、またはリスキリングする場合の視点で、料金・給付金・注意点を整理します。架空の体験談や星評価、第三者サイトの口コミは掲載せず、出典のある情報のみを扱います。
        </p>
        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "侍エンジニア公式サイト",
            "Webエンジニア転職コース公式ページ",
            "50歳以上 優待プログラム公式ページ",
            "特定商取引法に基づく表記",
            "株式会社オープンアップITエンジニア 会社概要",
          ]}
        />

        {/* 要点 */}
        <section id="summary" className="mb-10 scroll-mt-20">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">このような方におすすめ</h2>
            <p className="text-sm text-blue-900 mb-3">
              <span className="font-bold">総合評価：30代・40代で、費用をかけてでも1対1の指導でキャリアチェンジに取り組みたい人向けです</span>。要約すると「現役エンジニア講師のマンツーマン指導で、未経験からWebエンジニアを目指すためのスクール」です。
            </p>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>・Webエンジニア転職コースは税込497,000円〜1,143,500円（入学金込み・2026年12月14日確認）。</li>
              <li>・専門実践教育訓練給付金の対象講座があり、受講料の最大80%（最大64万円）が支給される旨の記載があります（受給資格による）。</li>
              <li>・50歳以上は全コース一律5%OFFの優待プログラムがあります。</li>
              <li>・エンジニア転職にスクールは必須ではありません。無料の学習とエージェント相談から始める選択肢もあります。</li>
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
            <a href={OFFICIAL_URL} rel="nofollow noopener" target="_blank" className="underline">侍エンジニア公式サイト</a>・
            <a href={SENIOR_URL} rel="nofollow noopener" target="_blank" className="underline">50歳以上 優待プログラム</a>・
            <a href={LEGAL_URL} rel="nofollow noopener" target="_blank" className="underline">特定商取引法に基づく表記</a>・
            <a href={COMPANY_URL} rel="nofollow noopener" target="_blank" className="underline">オープンアップITエンジニア会社概要</a>
            （いずれも2026年12月14日確認）。最新情報は公式サイトをご確認ください。
          </p>
        </section>

        {/* 料金 */}
        <section id="price" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Webエンジニア転職コースの料金（2026年12月14日確認）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Webエンジニア転職コースは、PHP・Python・Javaから1つを選び、HTML/CSS/JavaScript/MySQL/Laravel/Gitは共通で学ぶ構成です（公式）。料金は税込の合計額（受講料＋入学金99,000円）で、公式の「リスキリングを通じたキャリアアップ支援事業」の表に記載された金額です。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100">
                  <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200">期間</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200">合計（税込）</th>
                </tr>
              </thead>
              <tbody>
                {priceRows.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            出典：
            <a href={COURSE_URL} rel="nofollow noopener" target="_blank" className="underline">侍エンジニア「Webエンジニア転職コース」公式ページ</a>
            （2026年12月14日確認）。給付金の支給はコースと本人の受給資格によります。期間限定のキャンペーンは時期によって変わるため掲載していません。
          </p>
        </section>

        {/* 強み */}
        <section id="strength" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">侍エンジニアの特徴・強み</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">1. 講師と学習コーチによるマンツーマン体制</h3>
              <p className="text-sm text-petrol-deep">
                一人の現役エンジニア講師が卒業までサポートし、講師とは別に学習コーチが付く体制です（公式）。2013年の創業以来マンツーマンに特化しているとしています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">2. 給付金・年齢による割引の制度</h3>
              <p className="text-sm text-petrol-deep">
                専門実践教育訓練給付金の対象講座があり、受講料（税込）の最大80%（最大64万円）が支給される旨が公式に記載されています。50歳以上には全コース一律5%OFFの優待プログラムがあり、ミドル・シニア層のリスキリングにも使える制度が用意されています。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">3. 模擬案件・オリジナルアプリまでのカリキュラム</h3>
              <p className="text-sm text-petrol-deep">
                Webエンジニア転職コースは基礎（1〜2か月）→応用（3か月目）→模擬案件（4か月目）→オリジナルアプリ（5〜6か月目）の順で進みます（公式）。転職活動で示せる成果物づくりまでを含む構成です。
              </p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">4. 転職保証コース（条件付き）</h3>
              <p className="text-sm text-petrol-deep">
                転職保証コースではキャリアアドバイザーが付き、内定が出なかった場合は全額返金とされています。所定の学習完了および転職活動をした方の転職成功率99%・平均年収65万円アップ（2021年1月〜2022年6月集計）が公式に掲載されています（公式の自社集計）。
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
        </section>

        {/* ミドル視点 */}
        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            30代・40代がリスキリングで使う場合の視点
          </h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              当サイトはミドル層の転職を扱う立場から、使い方を整理します。侍エンジニアは受講生の90%が未経験者（公式・フリーランスコースの説明）のスクールで、30代・40代が未経験からエンジニアを目指す、または現職のスキルにプログラミングを加えるリスキリングの手段のひとつです。
            </p>
            <p>
              <span className="font-bold text-slate-700">30代の場合：</span>
              未経験からの転職では、学習の成果物に加えて年齢に合った職種選びが重要です。スクールを検討する前に、
              <Link href="/knowledge/inexperienced-30s/" className="text-petrol underline hover:no-underline">
                30代未経験からのエンジニア転職
              </Link>
              で進め方の全体像を確認し、未経験対応のエージェントにも並行して相談すると、学習の方向性を決めやすくなります。
            </p>
            <p>
              <span className="font-bold text-slate-700">40代以降の場合：</span>
              エンジニア職への完全な転身だけでなく、現職の業務知識を活かして社内のIT・DX業務に関わるリスキリングという使い方もあります。給付金の受給資格や、50歳以上の5%OFFを含めた総額を確認し、学習時間を確保できるかを見極めたうえで判断してください。未経験対応のエージェントは
              <Link href="/compare/inexperienced/" className="text-petrol underline hover:no-underline">
                未経験向け転職エージェント比較
              </Link>
              で整理しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">利用の流れ</h2>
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
          <h2 className="text-xl font-bold mb-3">侍エンジニアの無料カウンセリング</h2>
          <p className="text-blue-100 text-sm mb-4">
            コースの総額や給付金の対象かどうかは、無料カウンセリングで確認できます。
          </p>
          <a
            href={OFFICIAL_URL}
            rel="nofollow noopener"
            target="_blank"
            className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors"
          >
            公式サイトで無料カウンセリングを見る
          </a>
        </section>

        {/* 参照元 */}
        <section className="mb-10">
          <h2 className="text-lg font-bold text-slate-800 mb-3">情報の参照元</h2>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            本記事の料金・制度・数値は、2026年12月14日に公式サイトで確認した情報のみに基づきます。第三者サイトの評点・口コミは掲載していません。公式の実績値は運営会社による集計です。
          </p>
          <ul className="text-sm space-y-2 text-slate-600 list-disc pl-5">
            <li>
              <a href={OFFICIAL_URL} rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                侍エンジニア公式サイト（サービス概要・転職保証コース・事業統合のお知らせ）
              </a>
            </li>
            <li>
              <a href={COURSE_URL} rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                Webエンジニア転職コース（カリキュラム・料金・給付金）
              </a>
            </li>
            <li>
              <a href={SENIOR_URL} rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                50歳以上 優待プログラム（全コース一律5%OFF）
              </a>
            </li>
            <li>
              <a href={LEGAL_URL} rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                特定商取引法に基づく表記（返金・解約）
              </a>
            </li>
            <li>
              <a href={COMPANY_URL} rel="nofollow noopener" target="_blank" className="text-petrol underline hover:no-underline">
                株式会社オープンアップITエンジニア 会社概要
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
