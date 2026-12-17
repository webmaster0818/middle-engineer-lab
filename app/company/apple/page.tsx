import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/company/apple/" },
  title: "Apple Japanの年収は平均699万円（OpenWork）｜技術職21件の応募条件【2026年】",
  description:
    "Apple Japanは合同会社のため公式の平均年収はありません。OpenWorkの699万円とエン カイシャの評判の614万円（154人）を、回答者の範囲とあわせて解説します。公式求人の技術職21件の英語要件と経験年数、選考の流れも掲載しています。",
};

const tocItems = [
  { id: "conclusion", label: "転職難易度と向いている人" },
  { id: "basic", label: "基本データ（出典明記）" },
  { id: "features", label: "エンジニア採用の特徴" },
  { id: "jobs", label: "公式求人21件の応募条件" },
  { id: "fit", label: "向いている人・向いていない人" },
  { id: "tech", label: "技術スタック・開発文化" },
  { id: "salary", label: "年収データ（2つの集計の比較）" },
  { id: "flow", label: "選考フロー" },
  { id: "interview", label: "選考で重視される点" },
  { id: "middle", label: "30代・40代の視点" },
  { id: "agents", label: "おすすめエージェント" },
  { id: "faq", label: "よくある質問" },
  { id: "related", label: "関連記事" },
];

const faqs = [
  {
    q: "Apple Japanの平均年収はいくらですか？",
    a: "Apple Japan合同会社は平均年収を公表していません。社員の投稿を集計した値では、OpenWorkが699万円、エン カイシャの評判が614万円（正社員154人・平均35.9歳）です（いずれも2026年12月17日確認）。直営店や電話サポートの職種も含む平均で、エンジニア職だけの値ではありません。",
  },
  {
    q: "Apple Japanのエンジニアの年収はいくらですか？",
    a: "エンジニア職だけの平均は、当サイトが確認した範囲では公表されていません。日本の公式求人にも給与額の記載はないため、選考中に提示される条件で確認してください。基本給、賞与、株式報酬の内訳を分けて確認することをおすすめします。",
  },
  {
    q: "Apple Japanのエンジニア職にはどんな求人がありますか？",
    a: "2026年12月17日時点の公式採用サイトでは、日本の求人76件のうち、当サイトが技術職と分類したものが21件あります。バックエンド、セキュリティ、機械学習、テスト自動化、ネットワーク、データセンター、カメラ部品の品質管理、光学プロセスなどです。",
  },
  {
    q: "Apple Japanへの転職に英語力は必要ですか？",
    a: "技術職21件のうち10件は、最低限の応募資格に英語力や英語環境での業務が明記されています。残りの求人も、英語で書かれた募集要項が大半です。公式採用サイトにも、コーポレートの役割では英語のスキルが必要となる場合があると案内されています。",
  },
  {
    q: "Apple Japanの転職には何年の経験が必要ですか？",
    a: "技術職21件のうち、最低限の応募資格に経験年数が明記されているのは8件で、2年以上から10年以上まで幅があります。3〜6年以上が5件で最も多くなっています。",
  },
  {
    q: "Apple Japanの残業時間や有給休暇は？",
    a: "OpenWorkの集計では、月間の残業時間が9.6時間、有給休暇消化率が92.4%、総合評価が4.05です（2026年12月17日確認）。全職種の投稿による集計で、部署によって異なります。",
  },
];

export default function AppleCompanyPage() {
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
      <ArticleJsonLd title="Apple Japan エンジニア転職ガイド" description="Apple Japanのエンジニア中途採用を公式求人21件の応募条件と、OpenWork・エン カイシャの評判の年収集計をもとに解説します。" url="/company/apple/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "Pythonの転職ガイド", href: "/skill/python/" }, { name: "Swiftの転職ガイド", href: "/skill/swift/" }, { name: "C++の転職ガイド", href: "/skill/cpp/" }, { name: "IT企業平均年収ランキング43社【有報準拠】", href: "/salary/company-ranking/" }, { name: "ホーム", href: "/" }, { name: "企業別ガイド", href: "/company/" }, { name: "Apple Japan" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Apple Japanの年収とエンジニア転職ガイド【2026年12月】</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | iPhone・Mac等のプロダクトを支えるエンジニア組織</p>

        {/* 直答box (P0/company年収) */}
        <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">Apple Japanの年収は？</h2>
          <p className="text-sm leading-7 text-slate-700 mb-3"><strong>Apple Japan合同会社は平均年収を公表していません。社員の投稿の集計では、OpenWorkが699万円、エン カイシャの評判が614万円（正社員154人）です（2026年12月17日確認）。</strong></p>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・どちらも直営店やサポートの職種を含む平均で、エンジニア職だけの値ではありません。</li><li>・エン カイシャの評判の年収範囲は250万〜1,320万円、回答者の平均年齢は35.9歳です。</li><li>・日本の公式求人に給与額の記載はなく、金額は選考中の提示で確認する必要があります。</li></ul>
        </div>

        <p className="text-slate-700 leading-relaxed mb-4">
          Apple Japan合同会社は、iPhone・Mac・Apple Watch等を支えるソフトウェア／ハードウェア開発、機械学習、品質、ローカライゼーションなどのエンジニアリング職を擁する日本法人です。本ガイドは、公式採用サイト（jobs.apple.com）の求人と、社員投稿の集計値をもとに、エンジニア中途採用の実像を出典を明記して整理します。合同会社のため有価証券報告書による年収開示がない点を踏まえ、年収は「変動の大きい参考値」として扱います。30代・40代のミドルエンジニアが現実的に判断できる情報を重視しました。
        </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "Apple公式採用サイト jobs.apple.com（日本の求人76件）",
            "OpenWork（Apple Japan合同会社）",
            "エン カイシャの評判（Apple Japan合同会社・正社員154人）",
          ]}
        />

        <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-700 text-sm mb-3">目次</p>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-petrol hover:underline">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="conclusion" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職難易度と向いている人</h2>
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <p className="font-bold text-blue-900 mb-3">専門性・プロダクトへの共感・英語力の3点が揃う人に向いています。</p>
            <ul className="space-y-2 text-sm text-blue-900">
              <li>● <strong>向いている人</strong>：iOS/macOS開発、組み込み・低レイヤ、機械学習など特定領域で深い実務経験があり、ビジネスレベルの英語が使える人です。</li>
              <li>● <strong>特徴</strong>：ハードとソフトを統合的に扱う独自の開発環境で、世界規模のプロダクトに関われます。</li>
              <li>● <strong>注意点</strong>：エンジニア職だけの平均年収は公表されていません。条件は選考中の提示で確認する必要があります。</li>
            </ul>
          </div>
        </section>

        <section id="basic" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ（出典明記）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["企業名", "Apple Japan合同会社"],
                  ["業種", "ハードウェア・ソフトウェア・サービス"],
                  ["有価証券報告書による年収開示", "なし（合同会社のため）"],
                  ["年収の参考値", "OpenWork 699万円／エン カイシャの評判 614万円（正社員154人）。いずれも全職種の投稿（2026年12月17日確認）"],
                  ["技術スタック", "Swift / Objective-C / C++ / Python / Metal / Core ML 等（公式採用要件・公開情報）"],
                  ["英語要件", "技術職21件のうち10件で、最低限の応募資格に英語に関する条件を明記"],
                  ["採用ポータル", "jobs.apple.com（職種・勤務地で検索・応募）"],
                ].map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            ※年収は社員の投稿を集計した参考値で、回答者の職種や等級により変動します。最新の募集職種・条件は<a href="https://jobs.apple.com/ja-jp/search?location=japan-JPNC" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">Apple公式採用ポータル</a>でご確認ください。
          </p>
        </section>

        <section id="features" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア採用の特徴</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">2026年12月17日時点で、公式採用サイトに掲載されている日本の求人は76件です。直営店が20件と最も多く、ソフトウェアとサービスが17件、マーケティングが12件、ハードウェアが7件、機械学習とAIが3件です。</p>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">平均年収の集計には直営店やサポートの職種が含まれるため、エンジニア職の水準とは分けて考える必要があります。ハードウェアでは、カメラ部品や光学コーティング、ディスプレイの品質管理など、製造に近い技術職が日本で募集されています。</p>
        </section>

        <section id="jobs" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式求人21件の応募条件</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">当サイトが技術職と分類した21件について、最低限の応募資格（Minimum Qualifications）を確認しました。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">項目</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">件数</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">内容</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">英語に関する条件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">21件中10件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">「日本語と英語に堪能」「英語必須」「英語環境で働けること」など</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">経験年数の明記</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">21件中8件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">2年以上1件／3年以上2件／5年以上2件／6年1件／8年以上1件／10年以上1件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">出典：<a href="https://jobs.apple.com/ja-jp/search?location=japan-JPNC" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">Apple公式採用サイト</a>（2026年12月17日確認）を当サイトが集計。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">職種の例</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">最低限の応募資格（抜粋・当サイト訳）</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Software Engineer - Backend Systems</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">サーバーサイドSwift、Go、Temporalまたは同等の技術</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Security Software Engineer</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">C、C++、Swift、Rustなどのシステムプログラミング言語の基礎の理解</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Applied AI Engineer – Global Siri</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Pythonの習熟、機械学習の一連の工程の実務経験</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Software Development Engineer in Test, Siri AI QE</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">8年以上のソフトウェア開発またはテストの経験、PythonやSwift</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">Network Engineer — Retail Network</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">5年以上のネットワークの設計・構築・運用経験</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">データセンターエンジニア</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">3年以上の経験、英語力（英検2級程度以上が望ましい）</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">光学コーティング・プロセスエンジニア</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">2年以上の光学薄膜プロセス開発の実務経験、ネイティブ水準の日本語</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">募集は予告なく終了する場合があります。応募前に公式の募集要項を確認してください。</p>
        </section>

        <section id="fit" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">向いている人・向いていない人</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-3 text-sm">向いている人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>✓ iOS/macOS・低レイヤ・ML等で深い専門性がある</li>
                <li>✓ 英語でグローバルチームと協働できる</li>
                <li>✓ Appleのプロダクト・ものづくり哲学に強い共感がある</li>
                <li>✓ ハードウェアとソフトウェアを統合した開発に関心がある</li>
              </ul>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-3 text-sm">向いていない人</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>✕ 応募前に年収レンジを把握してから決めたい（求人に給与額の記載がないため）</li>
                <li>✕ 英語でのコミュニケーションに不安が大きい</li>
                <li>✕ 幅広く浅く担当する働き方を望む（専門特化が前提）</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="tech" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術スタック・開発文化</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            以下は公式採用要件や一般に公開されている情報に基づく概観です。ポジションにより使用技術は大きく異なります。
          </p>
          <div className="border border-slate-200 rounded-lg p-5 mb-4">
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><strong>アプリ・OS</strong>：Swift / Objective-C を中心としたAppleエコシステム</li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><strong>低レイヤ・組み込み</strong>：C / C++</li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><strong>機械学習・データ</strong>：Python / Core ML 等</li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><strong>グラフィックス</strong>：Metal 等の独自フレームワーク</li>
            </ul>
          </div>
        </section>

        <section id="salary" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収データ（2つの集計の比較）</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">Apple Japanは<strong>合同会社で、有価証券報告書による平均年収の開示がありません</strong>。社員の投稿を集計した2つのサイトの値を並べると、次のとおりです。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">集計元</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">平均年収</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">回答者・件数</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">その他の集計値</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top"><a href="https://www.openwork.jp/a0910000002WzNh/compa/a0910000000GW8O/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">OpenWork（企業比較ページ）</a></td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">699万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">社員クチコミ3,013件</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">総合評価4.05、残業時間 月9.6時間、有給休暇消化率92.4%</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top"><a href="https://en-hyouban.com/company/00011806013/salary/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">エン カイシャの評判</a></td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">614万円</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">正社員154人（平均35.9歳・2015年〜2026年）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">年収範囲 250万〜1,320万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">いずれも2026年12月17日確認。OpenWorkの年収の回答者数は、確認したページに表示されていません。</p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5 mb-4">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>エンジニア職だけの平均ではありません。</strong>回答者には直営店の販売職やサポート職が含まれます。</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>集計元により85万円の差があります。</strong>回答者と集計期間が異なるためで、どちらか一方だけで判断しないことをおすすめします。</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>提示額は内訳で確認してください。</strong>外資系企業では基本給のほかに賞与や株式報酬が提示される場合があり、総額だけでは比較できません。</span></li>
          </ul>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">外資系IT企業の水準は<Link href="/salary/gaishi-ranking/" className="text-petrol hover:underline">外資系IT企業の年収ランキング</Link>、日本拠点のレベル別の集計は<Link href="/company/google/" className="text-petrol hover:underline">Google Japanの年収</Link>で確認できます。</p>
        </section>

        <section id="flow" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考フロー</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">Appleは選考の手順や面接の回数を公表していません。公式採用サイトで確認できるのは、職種と勤務地で求人を検索し、プロフィールを登録して応募するところまでです。</p>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">応募後の流れはポジションにより異なるため、最初の連絡の際に、面接の回数、使用する言語、技術課題の有無を確認することをおすすめします。</p>
        </section>

        <section id="interview" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考に向けた準備</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">面接の質問内容は公表されていません。公式求人21件の応募資格に沿って、準備しておきたい点をまとめます。</p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5 mb-4">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span>担当領域の経験を、課題・判断・結果の順に具体例で説明できること</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span>英語に関する条件がある求人では、技術的な内容を英語で説明できること</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span>テスト・AI関連の求人では、生成AIを使った開発やテスト自動化の経験</span></li>
          </ul>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">コーディング対策は<Link href="/knowledge/coding-test/" className="text-petrol hover:underline">コーディングテスト対策ガイド</Link>、設計面接は<Link href="/knowledge/system-design/" className="text-petrol hover:underline">システム設計面接の準備</Link>、外資特有の進め方は<Link href="/knowledge/overseas/" className="text-petrol hover:underline">外資・グローバル転職ガイド</Link>も参考にしてください。</p>
        </section>

        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代の視点</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 space-y-3">
            <p className="text-sm text-amber-900 leading-relaxed">
              <strong>「広く浅く」より「狭く深く」の専門性が評価される企業です。</strong>公式求人の応募資格は、光学薄膜やモデムの試験、機械学習など領域が具体的に指定されています。30代・40代で積み上げてきた深い経験（iOS、低レイヤ、ML等）がそのまま強みになります。年齢そのものより、領域の専門性と英語が揃うかが分かれ目です。
            </p>
            <p className="text-sm text-amber-900 leading-relaxed">
              <strong>年収は応募前に確認できません。</strong>日本の公式求人に給与額の記載がないため、現職の年収と希望額、株式報酬の扱いを整理したうえで、選考の早い段階で確認することをおすすめします。
            </p>
            <p className="text-sm text-amber-900 leading-relaxed">
              市場価値の整理は<Link href="/knowledge/market-value/" className="text-petrol hover:underline">エンジニアの市場価値の測り方</Link>、年収交渉は<Link href="/knowledge/salary-negotiation/" className="text-petrol hover:underline">年収交渉の進め方</Link>も合わせてご覧ください。
            </p>
          </div>
        </section>

        <section id="agents" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Apple Japan転職におすすめのエージェント</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "ビズリーチ", href: "/review/bizreach-it/", desc: "ハイクラス・スカウト型です。外資や専門職を扱うヘッドハンター経由の案件に出会いやすくなります。" },
              { name: "レバテックキャリア", href: "/review/levtech/", desc: "IT/Web特化で高年収求人比率が高い傾向があります。iOS/組み込み等の専門求人もあります。" },
              { name: "Geekly", href: "/review/geekly/", desc: "IT/Web/ゲーム業界専門です。外資系メーカー・専門職の求人も取り扱っています。" },
            ].map((agent, i) => (
              <Link key={i} href={agent.href} className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors">
                <h3 className="font-bold text-slate-800 text-sm mb-1">{agent.name}</h3>
                <p className="text-xs text-slate-500">{agent.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">外資系企業では公式応募・リファラルも有力な応募経路です。併用の考え方は<Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">転職エージェントの併用ガイド</Link>を参照してください。</p>
        </section>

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

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">Apple Japanへの転職を相談する</h2>
          <p className="text-blue-100 text-sm mb-4">外資IT企業への転職に強いエージェントに無料相談してみませんか？</p>
          <Link href="/review/levtech/" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントを見る</Link>
        </section>

        <section id="related" className="scroll-mt-20">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AWSジャパンの転職ガイド", href: "/company/aws-japan/" },
              { name: "Google Japan の転職ガイド", href: "/company/google/" },
              { name: "Amazon Japan の転職ガイド", href: "/company/amazon/" },
              { name: "Microsoft Japan の転職ガイド", href: "/company/microsoft/" },
              { name: "Meta Japan の転職ガイド", href: "/company/meta/" },
              { name: "外資・グローバル転職ガイド", href: "/knowledge/overseas/" },
              { name: "ハイクラス向けエージェント比較", href: "/compare/highclass/" },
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
