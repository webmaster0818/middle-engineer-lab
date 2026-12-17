import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/company/fujifilm/" },
  title: "富士フイルムの年収1,040万円・旧富士ゼロックス1,059万円【2026年3月期有報】",
  description:
    "富士フイルムの年収を2026年3月期の有価証券報告書で解説します。富士フイルム株式会社は1,040万円、富士フイルムビジネスイノベーション（旧富士ゼロックス）は1,059万円、持株会社は1,086万円です。エンジニア転職の注意点もまとめました。",
};

const toc = [
  { id: "conclusion", label: "転職難易度と向いている人" },
  { id: "basic", label: "基本データ（出典明記）" },
  { id: "salary-truth", label: "会社別の平均年収（4社）と読み方" },
  { id: "feature", label: "エンジニア採用の特徴" },
  { id: "stack", label: "技術領域（公開情報の範囲）" },
  { id: "flow", label: "選考フローについて" },
  { id: "middle", label: "30代・40代から見た富士フイルム" },
  { id: "fit", label: "向いている人・向いていない人" },
  { id: "agent", label: "おすすめエージェント3社" },
  { id: "faq", label: "よくある質問" },
  { id: "related", label: "関連記事" },
];

const basicData: [string, string][] = [
  ["企業名", "富士フイルムホールディングス株式会社（証券コード4901・東証プライム）"],
  ["業種", "化学／医療機器・ヘルスケア／マテリアルズ／イメージング"],
  ["平均年収", "富士フイルム㈱ 1,039.6万円／富士フイルムビジネスイノベーション㈱ 1,059.0万円／持株会社 1,085.5万円（2026年3月期・全従業員平均・賞与含む）"],
  ["平均年齢", "富士フイルム㈱ 42.9歳／持株会社 43.3歳（2026年3月31日現在）"],
  ["平均勤続年数", "富士フイルム㈱ 17.3年／持株会社 17.2年（出向元での年数を通算）"],
  ["従業員数", "連結73,526人／富士フイルム㈱ 4,338人（2026年3月31日現在）"],
  ["本社所在地", "東京都港区"],
  ["技術領域", "医療画像AI／ヘルスケア／マテリアルズ（2025年にグループのIT機能をHDへ一元化）"],
];

const faqs = [
  {
    q: "富士フイルムの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書では、富士フイルム株式会社が10,396,228円（4,338人・平均42.9歳）、持株会社の富士フイルムホールディングスが10,855,077円（1,198人・平均43.3歳）です。いずれも賞与と基準外賃金を含む全従業員の平均で、エンジニア職だけの平均ではありません。",
  },
  {
    q: "富士ゼロックス（現・富士フイルムビジネスイノベーション）の年収はいくらですか？",
    a: "富士ゼロックスは2021年4月に富士フイルムビジネスイノベーションへ社名を変更しました。2026年3月期の平均年間給与は10,590,463円（3,875人・平均44.2歳）で、前年度比5.32%増です。国内販売を担う富士フイルムビジネスイノベーションジャパンは7,893,833円（9,591人・平均43.2歳）です。",
  },
  {
    q: "富士フイルムメディカルの年収やボーナスは公表されていますか？",
    a: "富士フイルムホールディングスの有価証券報告書で平均年間給与が開示されているのは、持株会社、富士フイルム、富士フイルムビジネスイノベーション、富士フイルムビジネスイノベーションジャパンの4社です。富士フイルムメディカルの値は含まれていません。求人票やオファー面談で確認してください。",
  },
  {
    q: "持株会社の平均年収が前年より下がったのはなぜですか？",
    a: "有価証券報告書では、グループ会社からの機能移管と制度統合に伴う給与の影響を当年度から反映したためと説明されています。その影響を除いた平均年間給与は11,649,362円で、前年度比3.62%増です。",
  },
  {
    q: "富士フイルムはエンジニアの中途採用を行っていますか？",
    a: "富士フイルムグループは、医療画像AI・ヘルスケア・マテリアルズなどの領域でデジタル/ソフトウェア人材のキャリア採用を行っています。2025年にグループのIT機能を持株会社（HD）へ一元化しており、グループ横断のデジタル変革を担う人材ニーズがあります。募集職種・採用主体は時期や領域により異なるため、最新は公式採用情報をご確認ください。",
  },
  {
    q: "富士フイルムではどのようなソフトウェア開発をしていますか？",
    a: "代表的なのは医療画像診断支援などの医療画像AI、ヘルスケア関連のシステム、マテリアルズ領域のデジタル技術です。写真フィルムで培った画像技術を、医療・ヘルスケアといったディープテック領域に展開している点が特徴です。具体的な使用言語・ツールは領域・募集により異なります。",
  },
  {
    q: "富士フイルムの開発言語を教えてください。",
    a: "医療画像系ではC++やPythonなどが想定されますが、富士フイルムは統一された技術スタック一覧を社外に体系公開していません。そのため当ガイドでは推測の言語一覧表は掲載していません。具体的な言語・フレームワークは、応募する領域・職種の各募集要項で確認する必要があります。",
  },
  {
    q: "2025年のIT機能のHD一元化とは何ですか？",
    a: "富士フイルムは2025年に、グループの情報システム・IT機能を持株会社（ホールディングス）へ一元化しました。これによりグループ横断でのデジタル基盤整備・DX推進が進めやすくなり、IT/デジタル人材の活躍領域が広がる方向にあります。採用の主体や配属がこの再編の影響を受ける場合があるため、応募時に確認が必要です。",
  },
  {
    q: "富士フイルムへの転職難易度はどの程度ですか？",
    a: "医療画像AI・ヘルスケアといったディープテック領域では、画像処理・機械学習・医療ドメインの専門性が高く評価される一方、即戦力性が問われます。写真・印刷のイメージが強い会社ですが、実態は医療・ヘルスケア・マテリアルズを軸とする多角的な企業であり、自分の専門領域がどの事業とマッチするかの見極めが重要です。",
  },
  {
    q: "富士フイルムの選考フローを教えてください。",
    a: "富士フイルムは中途採用の詳細な選考フローを体系的に公式公開しているわけではありません。一般に書類選考と複数回の面接が想定されますが、回数・内容は募集領域・職種により変わります。当ガイドでは出典のない面接質問リストや等級別年収表は掲載していません。最新の選考内容は応募時に確認してください。",
  },
];

export default function FujifilmCompanyPage() {
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) };

  return (
    <>
      <ArticleJsonLd title="富士フイルム エンジニア転職ガイド" description="富士フイルムへのエンジニア転職を有価証券報告書の一次情報で解説します。2026年3月期の平均年収は富士フイルム株式会社1,040万円、富士フイルムビジネスイノベーション1,059万円です。医療画像AI・ヘルスケア、IT機能のHD一元化、30代40代の現実をまとめました。" url="/company/fujifilm/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "ホーム", href: "/" }, { name: "企業別ガイド", href: "/company/" }, { name: "富士フイルム" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">富士フイルムの年収とエンジニア転職ガイド【2026年3月期の有報】</h1>
        <p className="text-slate-600 text-sm leading-relaxed mb-2">
          富士フイルムホールディングスへのエンジニア中途採用について、有価証券報告書の一次情報をもとに、転職難易度・年収・技術領域を中立にまとめました。写真フィルムの事業から<strong>医療画像AI・ヘルスケア・マテリアルズ</strong>を軸とするディープテック企業へと事業領域を広げた同社について、グループ4社の平均年収と読み方を、ミドル層の視点で整理します。
        </p>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 ｜ 出典は各データの直後に明記しています。</p>

        {/* 直答box (P0/company年収) */}
        <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">富士フイルムの年収は？</h2>
          <p className="text-sm leading-7 text-slate-700 mb-3"><strong>富士フイルム株式会社の平均年間給与は10,396,228円（約1,040万円）です。旧富士ゼロックスの富士フイルムビジネスイノベーションは10,590,463円（約1,059万円）です（2026年3月期 有価証券報告書）。</strong></p>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・持株会社の富士フイルムホールディングスは10,855,077円（約1,086万円）です。</li><li>・前年度比は、富士フイルム株式会社が3.76%増、富士フイルムビジネスイノベーションが5.32%増です。</li><li>・いずれも賞与と基準外賃金を含む全従業員の平均で、エンジニア職だけの平均は公表されていません。</li></ul>
        </div>

        <DataNote surveyedAt="2026年12月17日" sources={["富士フイルムホールディングス 有価証券報告書（2026年3月期・第130期）", "富士フイルム 公式採用情報"]} />

        <section id="conclusion" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職難易度と向いている人</h2>
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <p className="text-sm text-blue-900 font-bold mb-3">転職難易度：中〜高（ディープテック領域の専門性重視）</p>
            <ul className="space-y-2 text-sm text-blue-900">
              <li>・中核は<strong>医療画像AI・ヘルスケア・マテリアルズ</strong>です。写真技術を医療・ライフサイエンスに展開するディープテック企業です。</li>
              <li>・年収は<strong>富士フイルム株式会社の全従業員平均で約1,040万円（2026年3月期・有価証券報告書）</strong>です。<strong>エンジニアだけの平均ではありません</strong>。</li>
              <li>・2025年に<strong>グループのIT機能をHDへ一元化</strong>し、グループ横断のデジタル人材ニーズが拡大しています。</li>
            </ul>
            <p className="text-xs text-blue-800 mt-3">「高年収」という印象だけで判断せず、自分の専門（画像処理/機械学習/医療ドメイン等）がどの事業とマッチするかを最優先に見極めることが重要です。</p>
          </div>
        </section>

        <nav aria-label="目次" className="mb-10 bg-slate-50 border border-slate-200 rounded-xl p-5">
          <p className="font-bold text-slate-700 text-sm mb-3">目次</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {toc.map((t) => (
              <li key={t.id}><a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a></li>
            ))}
          </ol>
        </nav>

        <section id="basic" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ（出典明記）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-3">
            <table className="w-full text-sm"><tbody>
              {basicData.map(([label, value], i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}><th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th><td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td></tr>
              ))}
            </tbody></table>
          </div>
          <p className="text-xs text-slate-500">出典：富士フイルムホールディングス「有価証券報告書」2026年3月期の「従業員の状況」、富士フイルム公式採用情報。平均年収は全従業員平均（賞与・基準外賃金を含む）で、職種別の内訳は非開示です。</p>
        </section>

        <section id="salary-truth" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社別の平均年収（4社）と読み方</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">2026年3月期の有価証券報告書には、持株会社のほかに、人員の多いグループ会社3社の平均年間給与が記載されています。応募先の会社の値を見ることが重要です。</p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto mb-3">
            <table className="w-full text-sm min-w-[480px]">
              <thead><tr className="bg-slate-100"><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">会社</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">平均年間給与</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">前年度比</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">平均年齢</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">平均勤続年数</th><th className="px-3 py-3 text-left font-medium text-slate-700 border-b border-slate-200">従業員数</th></tr></thead>
              <tbody>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">富士フイルム㈱</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top"><strong>10,396,228円</strong></td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">+3.76%</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">42.9歳</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">17.3年</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">4,338人</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">富士フイルムビジネスイノベーション㈱（旧富士ゼロックス）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top"><strong>10,590,463円</strong></td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">+5.32%</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">44.2歳</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">18.9年</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">3,875人</td></tr>
                <tr className="bg-white"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">富士フイルムビジネスイノベーションジャパン㈱</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top"><strong>7,893,833円</strong></td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">+6.16%</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">43.2歳</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">20.2年</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">9,591人</td></tr>
                <tr className="bg-slate-50"><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">富士フイルムホールディングス㈱（持株会社）</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top"><strong>10,855,077円</strong></td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">-3.45%</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">43.3歳</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">17.2年</td><td className="px-3 py-3 text-slate-600 border-b border-slate-200 align-top">1,198人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">出典：<a href="https://ir.fujifilm.com/ja/investors/ir-news/auto_20260624154900_S100YIBH/pdfFile.pdf" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">富士フイルムホールディングス「有価証券報告書」2026年3月期</a>（2026年3月31日現在。従業員数は臨時従業員を除く）。</p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5 mb-4">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>持株会社の減少は制度統合の影響です。</strong>グループ会社からの機能移管と制度統合を反映したためで、影響を除くと11,649,362円（前年度比3.62%増）と説明されています。</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>持株会社の従業員は出向者です。</strong>富士フイルムと富士フイルムビジネスイノベーションなどからの出向者で、持株会社の平均額は中途入社時の提示額の目安にはなりません。</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>同じグループでも約270万円の差があります。</strong>ビジネスイノベーションとビジネスイノベーションジャパンの差は2,696,630円です。求人票の募集会社名を確認してください。</span></li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>職種別・等級別の年収は開示されていません。</strong>上の値は全職種の平均で、エンジニア職の平均ではありません。</span></li>
          </ul>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">他社との比較は<Link href="/salary/company-ranking/" className="text-petrol hover:underline">IT企業の平均年収ランキング</Link>、同業の<Link href="/company/canon/" className="text-petrol hover:underline">キヤノン</Link>・<Link href="/company/ricoh/" className="text-petrol hover:underline">リコー</Link>のページで確認できます。</p>
        </section>

        <section id="feature" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア採用の特徴</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5"><h3 className="font-bold text-blue-800 mb-2">医療画像AI・ヘルスケアのディープテック</h3><p className="text-sm text-petrol-deep">写真フィルムで培った画像技術を、医療画像診断支援などの医療画像AI、ヘルスケア領域へ展開している点が大きな特徴です。R&D色が強く、画像処理・機械学習・医療ドメインの専門性が活きるディープテック領域が中核に置かれています。</p></div>
            <div className="bg-petrol-soft rounded-lg p-5"><h3 className="font-bold text-blue-800 mb-2">2025年のIT機能HD一元化</h3><p className="text-sm text-petrol-deep">2025年にグループのIT/情報システム機能を持株会社（HD）へ一元化しました。これによりグループ横断でのデジタル基盤整備・DX推進が進めやすくなり、IT/デジタル人材の活躍領域が広がる方向にあります。採用主体・配属はこの再編の影響を受ける場合があります。</p></div>
            <div className="bg-petrol-soft rounded-lg p-5"><h3 className="font-bold text-blue-800 mb-2">多角化された事業ポートフォリオ</h3><p className="text-sm text-petrol-deep">富士フイルムはイメージング・ヘルスケア・マテリアルズなど多角的な事業を展開しています。「写真の会社」というイメージとは異なり、医療・ライフサイエンス・素材といった領域で技術者が活躍しており、自分の専門がどの事業に合うかの見極めが重要です。</p></div>
          </div>
        </section>

        <section id="stack" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術領域（公開情報の範囲）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">富士フイルムは社外向けに統一された技術スタック一覧を体系公開していないため、当ガイドでは<strong>具体的な使用言語・フレームワークの一覧表は作成していません</strong>（推測での創作を避けるため）。公開情報から確認できる技術領域は以下のとおりです。</p>
          <div className="border border-slate-200 rounded-lg p-5">
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>医療画像AI</strong>：画像診断支援などの画像処理・機械学習領域</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>ヘルスケア</strong>：医療・ライフサイエンス関連のシステム・ソフトウェア領域</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>マテリアルズ</strong>：素材領域のデジタル技術・データ活用</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span>医療画像系では一般にC++やPythonなどが想定されますが、<strong>公式の統一情報がないため断定はしていません</strong>。具体的言語は各募集要項で確認してください。</span></li>
            </ul>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：富士フイルム公式の事業・採用情報から確認できる技術領域に基づく記述です。具体的な開発言語・内製ツールの統一一覧は公開されていないため、推測の言語表は掲載していません。</p>
        </section>

        <section id="flow" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考フローについて</h2>
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>富士フイルムは中途採用の詳細な選考フローを体系的に公式公開しているわけではありません。一般に書類選考と複数回の面接が想定されますが、回数・内容・所要期間は募集領域・職種により変動します。</p>
            <p>具体的な面接質問リストも公式には公開されておらず、当ガイドでは<strong>出典のない面接質問や等級別年収表は掲載していません</strong>。応募時には、各募集要項で求められるスキル要件・選考プロセスを直接確認することをおすすめします。</p>
          </div>
        </section>

        <section id="middle" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代から見た富士フイルム</h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>富士フイルム株式会社の<strong>平均年齢は42.9歳、平均勤続年数は17.3年</strong>です（2026年3月期・有価証券報告書）。ミドル〜シニア層が中核を占める落ち着いた組織で、30代・40代で中途入社しても年齢構成的に浮きにくい環境といえます。中途では即戦力としての専門性が問われる一方、R&D志向で腰を据えたキャリア形成がしやすい点が特徴です。</p>
            <p>30代・40代の画像処理・機械学習・医療ドメイン経験者にとって、富士フイルムは「<strong>医療画像AIというディープテックR&Dに長期で関われる</strong>」数少ない環境です。ヘルスケアは社会的な需要が拡大する領域であり、専門性が長く活きる可能性があります。一方、公表されている平均年収は全職種の平均であり、配属される事業会社・職種での実際の提示条件を冷静に確認することが大切です。Webサービス中心のキャリアからの転身は、医療・素材ドメインの習得が前提になる点にも留意してください。</p>
            <p>転職活動では、ミドル層の年収交渉・市場価値の整理も確認しておくことをおすすめします。<Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代の年収相場</Link>や<Link href="/knowledge/market-value/" className="text-petrol hover:underline">市場価値の把握</Link>、医療領域を志向するなら<Link href="/industry/healthcare/" className="text-petrol hover:underline">ヘルスケア業界の転職</Link>もあわせて確認してください。</p>
          </div>
        </section>

        <section id="fit" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">向いている人・向いていない人</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-green-200 bg-green-50 rounded-lg p-5">
              <p className="font-bold text-green-800 text-sm mb-3">向いている人</p>
              <ul className="space-y-2 text-sm text-green-900">
                <li className="flex items-start gap-2"><span className="shrink-0">✓</span>画像処理・機械学習・医療ドメインの専門性を持つ即戦力</li>
                <li className="flex items-start gap-2"><span className="shrink-0">✓</span>医療画像AI・ヘルスケアのディープテックR&Dに長期で関わりたい</li>
                <li className="flex items-start gap-2"><span className="shrink-0">✓</span>大手の安定性・研究開発投資の手厚さを重視する</li>
                <li className="flex items-start gap-2"><span className="shrink-0">✓</span>グループ横断のDX・デジタル基盤づくりに挑戦したい</li>
              </ul>
            </div>
            <div className="border border-rose-200 bg-rose-50 rounded-lg p-5">
              <p className="font-bold text-rose-800 text-sm mb-3">向いていない人</p>
              <ul className="space-y-2 text-sm text-rose-900">
                <li className="flex items-start gap-2"><span className="shrink-0">×</span>全従業員の平均年収を自分の提示額と捉えている</li>
                <li className="flex items-start gap-2"><span className="shrink-0">×</span>医療・素材などのディープなドメイン習得に関心が持てない</li>
                <li className="flex items-start gap-2"><span className="shrink-0">×</span>スタートアップ的な意思決定スピードを最優先したい</li>
                <li className="flex items-start gap-2"><span className="shrink-0">×</span>専門の実務経験がなく未経験参入を狙う</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="agent" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">富士フイルム転職におすすめのエージェント3社</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[{ name: "レバテックキャリア", href: "/review/levtech/", desc: "IT・AI・画像処理領域に強く、技術面接対策のサポートも受けられます。" }, { name: "ビズリーチ（IT）", href: "/review/bizreach-it/", desc: "ハイクラスに特化しています。大手・R&D系の専門職・高年収ポジションのスカウトが届きやすくなります。" }, { name: "doda（IT）", href: "/review/doda-it/", desc: "国内最大級の求人数を持ち、メーカー・ヘルスケアの求人も幅広く取り扱っています。" }].map((agent, i) => (<Link key={i} href={agent.href} className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors"><h3 className="font-bold text-slate-800 text-sm mb-1">{agent.name}</h3><p className="text-xs text-slate-500">{agent.desc}</p></Link>))}
          </div>
          <p className="text-xs text-slate-500 mt-3">特定企業の求人保有状況は時期により変動します。複数社の併用で求人の取りこぼしを防ぐのが基本です。詳しくは<Link href="/compare/agents/" className="text-petrol hover:underline">エージェント比較</Link>を参照してください。</p>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">富士フイルムへの転職を相談する</h2>
          <p className="text-blue-100 text-sm mb-4">医療画像AI・ヘルスケア領域の求人に強いエージェントに無料相談してみませんか？</p>
          <Link href="/review/levtech/" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントを見る</Link>
        </section>

        <section id="faq" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">よくある質問</h2>
          <div className="space-y-3">{faqs.map((faq, i) => (<details key={i} className="group border border-slate-200 rounded-lg overflow-hidden"><summary className="flex items-center justify-between cursor-pointer px-5 py-3 bg-slate-50 hover:bg-slate-100 transition-colors font-medium text-sm text-slate-800"><span>Q. {faq.q}</span><span className="ml-4 text-slate-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-5 py-3 text-sm text-slate-600 leading-relaxed">A. {faq.a}</div></details>))}</div>
        </section>

        <section id="related">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[{ name: "C++の転職ガイド", href: "/skill/cpp/" }, { name: "AI・機械学習の転職ガイド", href: "/skill/ai-ml/" }, { name: "IT企業平均年収ランキング43社【有報準拠】", href: "/salary/company-ranking/" }, { name: "日立製作所の転職ガイド", href: "/company/hitachi/" }, { name: "パナソニックの転職ガイド", href: "/company/panasonic/" }, { name: "ソニーグループの転職ガイド", href: "/company/sony/" }, { name: "ヘルスケア業界の転職", href: "/industry/healthcare/" }, { name: "製造業エンジニアの転職", href: "/industry/manufacturing/" }, { name: "40代エンジニアの転職の現実", href: "/knowledge/40s-reality/" }].map((item, i) => (<Link key={i} href={item.href} className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">{item.name} →</Link>))}
          </div>
        </section>
      </article>
    </>
  );
}
