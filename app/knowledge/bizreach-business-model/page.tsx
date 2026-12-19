import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ビズリーチのビジネスモデル｜誰からいくら受け取るか・売上構成とKPIを有価証券報告書で整理【2026年】";
const DESCRIPTION =
  "ビズリーチは採用企業・ヘッドハンター・求職者の3者から料金を受け取る仕組みです。有価証券報告書と決算説明資料をもとに、料金体系、売上の68％を占める成功報酬、セグメント別の売上と利益、KPIの推移を整理しています。";
const URL = "/knowledge/bizreach-business-model/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "money-flow", label: "ビズリーチは誰からお金を受け取っているか（3者の料金体系）" },
  { id: "revenue-mix", label: "BizReach事業の売上の内訳：成功報酬が68％、企業からが67％" },
  { id: "segments", label: "セグメント・事業別の売上と利益（2026年7月期）" },
  { id: "kpi", label: "ビズリーチ事業のKPIの推移" },
  { id: "license", label: "職業安定法上の位置づけ：「紹介」ではなく募集情報等提供" },
  { id: "reading", label: "転職を考える方がこの仕組みから読み取れること" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ビズリーチの主な収益源は何ですか。",
    a: "採用企業とヘッドハンター（人材紹介会社）からの成功報酬と利用料です。2026年7月期のBizReach事業の売上高80,126百万円のうち、成功報酬（パフォーマンス売上高）が68％、利用料などのリカーリング売上高が32％でした。支払う人別では直接採用企業が67％、ヘッドハンターが33％です（有価証券報告書p.7）。",
  },
  {
    q: "企業がビズリーチに支払う料金はいくらですか。",
    a: "公表されているスタンダードプランでは、6か月850,000円（税抜き）のプラットフォーム利用料と、採用した人材の理論年収の15％の成功報酬です。プラチナスカウトの追加購入料金もあります。スタンダードプラン以外の料金は公表されていません。",
  },
  {
    q: "求職者はビズリーチにお金を払う必要がありますか。",
    a: "無料のスタンダードステージで、求人の閲覧・応募、スカウトの閲覧・返信ができます。有料のプレミアムステージはWeb決済で5,478円（税込）/30日、App Store決済で5,500円（税込）/月です（2026年12月19日確認）。採用が決まったときの成功報酬は企業またはヘッドハンターが支払うもので、求職者が支払う仕組みはありません。",
  },
  {
    q: "ビズリーチは人材紹介会社ですか。",
    a: "ビズリーチのプラットフォームは、有価証券報告書で職業安定法の「募集情報等提供事業」と位置づけられており、公式トップページのよくある質問でも「ビズリーチが紹介するわけではありません」と説明されています。運営会社の株式会社ビズリーチは特定募集情報等提供事業の届出（51-募-000175）と、有料職業紹介事業の許可（13-ユ-302647、人材紹介センター）の両方を持っています。",
  },
  {
    q: "ビズリーチを運営するビジョナルの売上高と利益はどのくらいですか。",
    a: "2026年7月期の連結売上高は99,300百万円（前年比＋23.9％）、営業利益は24,563百万円（同＋14.6％）です。このうちBizReach事業の売上高は80,126百万円で、連結売上高の80.7％を占めます（当サイト集計）。",
  },
];

export default function BizreachBusinessModelPage() {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "ビズリーチのビジネスモデル" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ビズリーチのビジネスモデル｜誰からいくら受け取るか・売上構成とKPIを有価証券報告書で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ビズリーチは誰からお金を受け取っているのか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ビズリーチは、採用企業・ヘッドハンター（人材紹介会社）・求職者の3者から料金を受け取る会員制の転職プラットフォームです。2026年7月期のBizReach事業の売上高は801億2,600万円で、採用が決まったときの成功報酬（パフォーマンス売上高）が68％、6か月単位のプラットフォーム利用料などの定額部分（リカーリング売上高）が32％でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・採用企業は、スタンダードプランで6か月850,000円の利用料と、採用者の理論年収の15％の成功報酬を支払います（決算説明資料では利用料は税抜き）</li>
              <li>・ヘッドハンターは、6か月600,000円の利用料と、採用企業から受け取った紹介手数料の25.5〜40％を支払います</li>
              <li>・求職者は無料（スタンダードステージ）で利用でき、有料のプレミアムステージはWeb決済で5,478円（税込）/30日です。求職者からの売上高の比率は開示されていません</li>
              <li>・BizReach事業はグループ売上高の80.7％を占め、管理部門経費配賦前の営業利益率は41.3％です（当サイト集計）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、ビズリーチを運営する株式会社ビズリーチの持株会社であるビジョナル株式会社（東証プライム）の有価証券報告書（2026年7月期）と決算説明資料をもとに、ビズリーチが「誰から」「どのような名目で」お金を受け取っているかと、事業別の売上・利益・KPIを整理しました。数値はすべて会社の開示資料の値で、当サイトが計算した値には「当サイト集計」「当サイト算出」と記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ビジョナルの年収・選考は<Link href="/company/visional/" className="text-blue-600 hover:underline">ビジョナル（ビズリーチ）の年収と転職</Link>、求職者としての使い方と有料プランは<Link href="/review/bizreach-it/" className="text-blue-600 hover:underline">ビズリーチの評判と使い方</Link>でご説明しています。本記事は事業の仕組みと数字に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "ビジョナル株式会社「有価証券報告書 第7期」（2026年10月21日提出）p.5〜10、p.26、p.29〜30、p.87、p.116、p.118〜119",
            "ビジョナル株式会社「2026年7月期 通期決算説明資料」p.8、p.12〜14、p.82、「2027年7月期 第1四半期決算説明資料」p.10〜11",
            "ビズリーチ公式トップページ・「ビズリーチプレミアム」「よくある質問」「法令に基づく表記」（2026年12月19日確認）",
            "厚生労働省「人材サービス総合サイト」（令和8年12月1日現在）、職業安定法 第4条・第32条の3・第43条の2（e-Gov 法令API v2）",
          ]}
        />

        <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-800 mb-3 text-sm">目次</p>
          <ol className="space-y-2 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="money-flow" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ビズリーチは誰からお金を受け取っているか（3者の料金体系）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有価証券報告書は、『BizReach』を「直接採用企業、ヘッドハンター、求職者の三者にサービス提供をしている」ため、一般的な人材紹介業と同様の企業からの課金だけでなく、ヘッドハンター（人材紹介会社）と求職者からの課金売上もある収益構造だと説明しています。収益源を整理すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">支払う人</th><th className="border border-slate-200 px-3 py-2 text-left">売上高の種類</th><th className="border border-slate-200 px-3 py-2 text-left">料金・内容（公式の記載）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">直接採用企業（人事・採用担当）</td><td className="border border-slate-200 px-3 py-2">リカーリング売上高（プラットフォーム利用料）</td><td className="border border-slate-200 px-3 py-2">契約期間・プラチナスカウトの通数などに応じた複数プラン。スタンダードプランで6か月850,000円。一括前払いで回収</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直接採用企業</td><td className="border border-slate-200 px-3 py-2">リカーリング売上高（追加プラチナスカウト料金）</td><td className="border border-slate-200 px-3 py-2">面談・面接確約の特別なスカウト（プラチナスカウト）を追加購入したときの料金</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直接採用企業</td><td className="border border-slate-200 px-3 py-2">パフォーマンス売上高（採用成功報酬）</td><td className="border border-slate-200 px-3 py-2">ビズリーチ経由で採用に成功したとき、採用した人材の理論年収に一定の割合（スタンダードプランで15％）を掛けた金額</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">ヘッドハンター（人材紹介会社）</td><td className="border border-slate-200 px-3 py-2">リカーリング売上高（プラットフォーム利用料）</td><td className="border border-slate-200 px-3 py-2">契約期間などに応じた複数プラン。スタンダードプランで6か月600,000円。一括前払いで回収</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ヘッドハンター</td><td className="border border-slate-200 px-3 py-2">リカーリング売上高（追加プラチナスカウト料金）</td><td className="border border-slate-200 px-3 py-2">プラチナスカウトを追加購入したときの料金</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ヘッドハンター</td><td className="border border-slate-200 px-3 py-2">パフォーマンス売上高（採用支援成功報酬）</td><td className="border border-slate-200 px-3 py-2">ビズリーチで接点を持った人材を企業に紹介して採用が決まったとき、企業からヘッドハンターに支払われた紹介手数料の25.5〜40％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">求職者（会員ユーザー）</td><td className="border border-slate-200 px-3 py-2">リカーリング売上高（プレミアム課金）</td><td className="border border-slate-200 px-3 py-2">プレミアムステージの月額課金。Web決済5,478円（税込）/30日、App Store決済5,500円（税込）/月。無料のスタンダードステージでも利用可能</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ビジョナル「有価証券報告書 第7期」p.7（BizReach事業の収益源の表）、「2026年7月期 通期決算説明資料」p.82（BizReachの料金体系。プラットフォーム利用料は税抜き・スタンダードプラン）、ビズリーチ公式「ビズリーチプレミアム」のプラン表（2026年12月19日確認）。ヘッドハンターの成功報酬率25.5〜40％は決算説明資料p.82の記載です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">理論年収と成功報酬の計算例（当サイト算出）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            決算説明資料p.82は、成功報酬の基準となる転職後理論年収を「月額固定給×12ヵ月＋賞与算定基準額×前年度実績賞与支給月数」と定義しています。当サイトでは、この定義と公表された料率をもとに、転職後の理論年収が800万円の場合の金額を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">採用の経路</th><th className="border border-slate-200 px-3 py-2 text-left">計算式</th><th className="border border-slate-200 px-3 py-2 text-right">ビズリーチが受け取る金額（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">企業がビズリーチで直接採用（スタンダードプラン）</td><td className="border border-slate-200 px-3 py-2">800万円×15％</td><td className="border border-slate-200 px-3 py-2 text-right">120万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。理論年収800万円は計算のための例です。ヘッドハンター経由の場合は、紹介手数料（人材紹介会社と企業の契約で決まり、公表されていません）の25.5〜40％がビズリーチの受け取りとなります。企業の料金プランもスタンダードプラン以外は公表されていないため、金額は目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この料金体系から、求職者が無料で利用できる部分の費用は、主に採用企業とヘッドハンターからの利用料と成功報酬で賄われている構造であることが分かります。成功報酬は理論年収に比例するため、年収が高い人材の採用ほど1件あたりの売上が大きくなります。
          </p>
        </section>

        <section id="revenue-mix" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">BizReach事業の売上の内訳：成功報酬が68％、企業からが67％</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有価証券報告書は、BizReach事業の2026年7月期の売上高構成を2つの切り口で開示しています。当サイトでは、この比率をBizReach事業の売上高80,126百万円に当てはめ、おおよその金額を試算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">切り口</th><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">構成比（公式）</th><th className="border border-slate-200 px-3 py-2 text-right">金額の目安（当サイト試算）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">売上高の種類</td><td className="border border-slate-200 px-3 py-2">パフォーマンス売上高（成功報酬）</td><td className="border border-slate-200 px-3 py-2 text-right">68％</td><td className="border border-slate-200 px-3 py-2 text-right">約545億円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">売上高の種類</td><td className="border border-slate-200 px-3 py-2">リカーリング売上高（利用料・追加スカウト・プレミアム課金）</td><td className="border border-slate-200 px-3 py-2 text-right">32％</td><td className="border border-slate-200 px-3 py-2 text-right">約256億円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">支払う人</td><td className="border border-slate-200 px-3 py-2">直接採用企業</td><td className="border border-slate-200 px-3 py-2 text-right">67％</td><td className="border border-slate-200 px-3 py-2 text-right">約537億円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">支払う人</td><td className="border border-slate-200 px-3 py-2">ヘッドハンター（人材紹介会社）</td><td className="border border-slate-200 px-3 py-2 text-right">33％</td><td className="border border-slate-200 px-3 py-2 text-right">約264億円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ビジョナル「有価証券報告書 第7期」p.7、「2026年7月期 通期決算説明資料」p.14。構成比はリカーリング売上高とパフォーマンス売上高の合計を100％とした値です。金額の目安は当サイトが80,126百万円×構成比で計算したもので、会社が開示した金額ではありません。「支払う人」の構成比は直接採用企業とヘッドハンターの2区分で開示されており、求職者（プレミアム課金）からの売上高の比率は開示されていません。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">売上を計上するタイミング</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            有価証券報告書の会計方針によると、プラットフォーム利用料は契約期間に応じて均等に按分して売上に計上し、成功報酬は求職者が採用企業に入社した時点で計上しています。ヘッドハンター経由の成功報酬は、早期退職などが発生した場合の返金値引の見積額を差し引いて計上しています（同p.87）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            利用料は一括前払いで回収するため、まだ売上に計上していない前受け分は契約負債として貸借対照表に載ります。2026年7月末の契約負債は16,660百万円で、前年同期末の12,125百万円から37.4％増えました（同p.116の数値から当サイト算出）。契約負債には他のサービス分も含まれますが、有価証券報告書は増加の主な要因を「BizReach事業において、利用企業数が伸長したこと等」と説明しています（同p.30）。
          </p>
        </section>

        <section id="segments" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">セグメント・事業別の売上と利益（2026年7月期）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ビジョナルの報告セグメントは「HR Tech」と「Incubation」の2つです。HR TechはBizReach事業、HRMOS事業（人事・労務のクラウドサービス）、その他（ビズリーチ・キャンパスなど）で構成されています。当サイトでは、有価証券報告書のセグメント情報から、事業別の構成比と前年比を集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">事業</th><th className="border border-slate-200 px-3 py-2 text-right">2025年7月期 売上高（百万円）</th><th className="border border-slate-200 px-3 py-2 text-right">2026年7月期 売上高（百万円）</th><th className="border border-slate-200 px-3 py-2 text-right">前年比</th><th className="border border-slate-200 px-3 py-2 text-right">売上構成比（当サイト集計）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">BizReach事業</td><td className="border border-slate-200 px-3 py-2 text-right">68,610</td><td className="border border-slate-200 px-3 py-2 text-right">80,126</td><td className="border border-slate-200 px-3 py-2 text-right">＋16.8％</td><td className="border border-slate-200 px-3 py-2 text-right">80.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HRMOS事業</td><td className="border border-slate-200 px-3 py-2 text-right">5,212</td><td className="border border-slate-200 px-3 py-2 text-right">9,289</td><td className="border border-slate-200 px-3 py-2 text-right">＋78.2％</td><td className="border border-slate-200 px-3 py-2 text-right">9.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HR Techのその他</td><td className="border border-slate-200 px-3 py-2 text-right">3,139</td><td className="border border-slate-200 px-3 py-2 text-right">4,391</td><td className="border border-slate-200 px-3 py-2 text-right">＋39.9％</td><td className="border border-slate-200 px-3 py-2 text-right">4.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HR Techセグメント 計</td><td className="border border-slate-200 px-3 py-2 text-right">76,962</td><td className="border border-slate-200 px-3 py-2 text-right">93,807</td><td className="border border-slate-200 px-3 py-2 text-right">＋21.9％</td><td className="border border-slate-200 px-3 py-2 text-right">94.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Incubationセグメント</td><td className="border border-slate-200 px-3 py-2 text-right">3,139</td><td className="border border-slate-200 px-3 py-2 text-right">5,488</td><td className="border border-slate-200 px-3 py-2 text-right">＋74.9％</td><td className="border border-slate-200 px-3 py-2 text-right">5.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">連結売上高</td><td className="border border-slate-200 px-3 py-2 text-right">80,161</td><td className="border border-slate-200 px-3 py-2 text-right">99,300</td><td className="border border-slate-200 px-3 py-2 text-right">＋23.9％</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ビジョナル「有価証券報告書 第7期」p.118〜119（セグメント情報、外部顧客への売上高）、p.29（前年比）。構成比は当サイトが連結売上高99,300百万円に対する割合として計算しました（小数第2位を四捨五入）。2025年7月期のBizReach事業の構成比は85.6％で、HRMOS事業の買収（2025年10月のThinkings株式会社の株式取得）などにより比率が下がっています。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">2026年7月期 利益（百万円）</th><th className="border border-slate-200 px-3 py-2 text-right">利益率（当サイト算出）</th><th className="border border-slate-200 px-3 py-2 text-right">前年</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">BizReach事業（管理部門経費配賦前の営業利益）</td><td className="border border-slate-200 px-3 py-2 text-right">33,093</td><td className="border border-slate-200 px-3 py-2 text-right">41.3％</td><td className="border border-slate-200 px-3 py-2 text-right">28,408</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HRMOS事業（同、営業損失）</td><td className="border border-slate-200 px-3 py-2 text-right">△485</td><td className="border border-slate-200 px-3 py-2 text-right">−</td><td className="border border-slate-200 px-3 py-2 text-right">△769</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">HR Techセグメント利益</td><td className="border border-slate-200 px-3 py-2 text-right">28,673</td><td className="border border-slate-200 px-3 py-2 text-right">30.6％</td><td className="border border-slate-200 px-3 py-2 text-right">24,739</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Incubationセグメント損失</td><td className="border border-slate-200 px-3 py-2 text-right">△2,434</td><td className="border border-slate-200 px-3 py-2 text-right">−</td><td className="border border-slate-200 px-3 py-2 text-right">△1,691</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">連結営業利益</td><td className="border border-slate-200 px-3 py-2 text-right">24,563</td><td className="border border-slate-200 px-3 py-2 text-right">24.7％</td><td className="border border-slate-200 px-3 py-2 text-right">21,442</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ビジョナル「有価証券報告書 第7期」p.29、p.118〜119、「2026年7月期 通期決算説明資料」p.13（BizReachの前年の管理部門経費配賦前営業利益28,408百万円）。管理部門経費配賦前の営業利益は、経理・法務・人事などの管理部門の費用を事業に負担させる前の数値で、セグメント利益とは基準が異なります。利益率は当サイトが利益÷売上高で計算しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            BizReach事業は、売上の8割と、管理部門経費配賦前で4割を超える利益率を持つグループの中心事業です。有価証券報告書は、Incubationセグメントの各事業について「HR Techセグメントより生み出される利益の範囲内で」人材投資や新規プロダクト開発を行っていると説明しています（同p.29）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社は2027年7月期の見通しとして、BizReach事業の売上高92,940百万円（前年比＋16.0％）、連結売上高119,850百万円を公表しています（決算説明資料p.8）。見通しは会社の予想であり、実績とは異なる場合があります。
          </p>
        </section>

        <section id="kpi" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ビズリーチ事業のKPIの推移</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            有価証券報告書は、採用企業・ヘッドハンター・求職者のそれぞれについて、増加を管理する指標を開示しています。当サイトでは、前年比と4年間の年平均成長率を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">指標</th><th className="border border-slate-200 px-3 py-2 text-right">2022年7月期</th><th className="border border-slate-200 px-3 py-2 text-right">2024年7月期</th><th className="border border-slate-200 px-3 py-2 text-right">2025年7月期</th><th className="border border-slate-200 px-3 py-2 text-right">2026年7月期</th><th className="border border-slate-200 px-3 py-2 text-right">前年比（当サイト算出）</th><th className="border border-slate-200 px-3 py-2 text-right">4年の年平均成長率（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">累計導入企業数</td><td className="border border-slate-200 px-3 py-2 text-right">21,100社以上</td><td className="border border-slate-200 px-3 py-2 text-right">31,700社以上</td><td className="border border-slate-200 px-3 py-2 text-right">38,100社以上</td><td className="border border-slate-200 px-3 py-2 text-right">45,800社以上</td><td className="border border-slate-200 px-3 py-2 text-right">＋20.2％</td><td className="border border-slate-200 px-3 py-2 text-right">＋21.4％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">年次利用中企業数</td><td className="border border-slate-200 px-3 py-2 text-right">10,400社以上</td><td className="border border-slate-200 px-3 py-2 text-right">16,000社以上</td><td className="border border-slate-200 px-3 py-2 text-right">18,800社以上</td><td className="border border-slate-200 px-3 py-2 text-right">23,100社以上</td><td className="border border-slate-200 px-3 py-2 text-right">＋22.9％</td><td className="border border-slate-200 px-3 py-2 text-right">＋22.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用ヘッドハンター数</td><td className="border border-slate-200 px-3 py-2 text-right">5,500人以上</td><td className="border border-slate-200 px-3 py-2 text-right">7,800人以上</td><td className="border border-slate-200 px-3 py-2 text-right">9,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">9,500人以上</td><td className="border border-slate-200 px-3 py-2 text-right">＋5.6％</td><td className="border border-slate-200 px-3 py-2 text-right">＋14.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スカウト可能会員数</td><td className="border border-slate-200 px-3 py-2 text-right">170万人以上</td><td className="border border-slate-200 px-3 py-2 text-right">258万人以上</td><td className="border border-slate-200 px-3 py-2 text-right">307万人以上</td><td className="border border-slate-200 px-3 py-2 text-right">353万人以上</td><td className="border border-slate-200 px-3 py-2 text-right">＋15.0％</td><td className="border border-slate-200 px-3 py-2 text-right">＋20.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">BizReach事業の売上高</td><td className="border border-slate-200 px-3 py-2 text-right">37,607百万円</td><td className="border border-slate-200 px-3 py-2 text-right">57,776百万円</td><td className="border border-slate-200 px-3 py-2 text-right">68,610百万円</td><td className="border border-slate-200 px-3 py-2 text-right">80,126百万円</td><td className="border border-slate-200 px-3 py-2 text-right">＋16.8％</td><td className="border border-slate-200 px-3 py-2 text-right">＋20.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ビジョナル「有価証券報告書 第7期」p.8（BizReach事業の売上高の推移）、p.10（BizReach事業の指標）。2023年7月期は表から省略しています（累計導入企業数26,200社以上、年次利用中企業数13,400社以上、利用ヘッドハンター数6,600人以上、スカウト可能会員数214万人以上、売上高49,161百万円）。前年比・年平均成長率は「以上」を除いた数値で当サイトが計算しました。売上高の年平均成長率20.8％は有価証券報告書p.8の記載と一致します。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">各指標の定義</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>累計導入企業数</strong>：ビズリーチを導入した累計の企業数で、ヘッドハンターを除きます</li>
            <li><strong>年次利用中企業数</strong>：会計期間中に1日以上利用がある直接採用企業の数です</li>
            <li><strong>利用ヘッドハンター数</strong>：期末時点で株式会社ビズリーチの審査を経たヘッドハンターの数です</li>
            <li><strong>スカウト可能会員数</strong>：会員のうち、採用企業またはヘッドハンターへの職務経歴書の公開設定を「公開」にしている会員の数で、無料会員を含みます（決算説明資料p.12の注記）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            直近では、2027年7月期第1四半期（2026年8〜10月）末に累計導入企業数47,400社以上、スカウト可能会員数363万人以上、利用ヘッドハンター数9,700人以上となり、同四半期のBizReach事業の売上高は23,373百万円（前年同期比＋18.9％）でした（2027年7月期 第1四半期決算説明資料p.10〜11）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ヘッドハンター数の伸び（前年比＋5.6％）は、企業数・会員数の伸びより小さくなっています。有価証券報告書は、ヘッドハンターについて「質を重視しながらも、量を担保」する方針を示しています（同p.10）。
          </p>
        </section>

        <section id="license" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業安定法上の位置づけ：「紹介」ではなく募集情報等提供</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ビズリーチ公式トップページのよくある質問は、「ビズリーチが求人を紹介してくれるのですか」という質問に対し、「ビズリーチが紹介するわけではありません」と回答しています。ビズリーチは企業やヘッドハンターが保有する求人を掲載する転職プラットフォームで、求職者は応募やスカウトへの返信を通じて企業・ヘッドハンターと直接やり取りする仕組みです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            有価証券報告書も、『BizReach』などの採用プラットフォームを職業安定法が定める「募集情報等提供事業」と位置づけています（同p.26）。職業安定法第4条は、求職者に関する情報を収集して行う募集情報等提供を「特定募集情報等提供」と定め、第43条の2はこの事業を行う者に厚生労働大臣への届出を義務づけています（2026年12月19日時点の条文を e-Gov 法令API で確認）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">番号・年月日</th><th className="border border-slate-200 px-3 py-2 text-left">事業者・事業所</th><th className="border border-slate-200 px-3 py-2 text-left">確認先</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">特定募集情報等提供事業の届出</td><td className="border border-slate-200 px-3 py-2">51-募-000175（令和4年11月4日受理）</td><td className="border border-slate-200 px-3 py-2">株式会社ビズリーチ（サービス名：ビズリーチ）。優良募集情報等提供事業者の認定の表示あり</td><td className="border border-slate-200 px-3 py-2">厚生労働省 人材サービス総合サイト</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">有料職業紹介事業の許可</td><td className="border border-slate-200 px-3 py-2">13-ユ-302647（平成19年11月1日許可）</td><td className="border border-slate-200 px-3 py-2">株式会社ビズリーチ 人材紹介センター（取扱職種：全職種、取扱地域：国内）</td><td className="border border-slate-200 px-3 py-2">厚生労働省 人材サービス総合サイト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「人材サービス総合サイト」の特定募集情報等提供事業・職業紹介事業の検索結果（いずれも令和8年12月1日現在、2026年12月19日確認）。ビズリーチ公式「法令に基づく表記」には、職業安定法に基づく表記（募集情報の時点、順位付けに用いる主要な項目、苦情の申出先など）が掲載されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            株式会社ビズリーチは有料職業紹介事業の許可も持っており、人材サービス総合サイトでは人材紹介センターの令和7年度の就職者数が190人と掲載されています。ただし、ビズリーチのプラットフォーム上でスカウトを送るヘッドハンターは、それぞれの人材紹介会社に所属しています（有価証券報告書p.6）。人材紹介会社の手数料の決まりや許可番号の確かめ方は<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法第32条の3第2項は、有料職業紹介事業者が求職者から手数料を徴収することを原則として禁止しています。ビズリーチのプレミアムステージは、会社が募集情報等提供事業と位置づけるプラットフォームの利用料として設定されているもので、職業紹介の手数料とは区分が異なると当サイトでは整理しています。個別の法的な扱いについては、厚生労働省や都道府県労働局にご確認ください。
          </p>
        </section>

        <section id="reading" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職を考える方がこの仕組みから読み取れること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの開示内容から、ビズリーチを利用する求職者が把握しておくと判断に役立つ点を整理しました。いずれも事業の仕組みから読み取れる範囲の整理であり、個別のスカウトや求人の質を示すものではありません。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>スカウトを送る側は費用を払っています。</strong>採用企業とヘッドハンターは6か月単位の利用料を前払いし、プラチナスカウトを追加購入する場合もあります。プラチナスカウトは面談・面接確約の特別なスカウトと定義されています（有価証券報告書p.7）。</li>
            <li><strong>採用が決まると、企業またはヘッドハンターからビズリーチに成功報酬が支払われます。</strong>直接採用では理論年収の15％（スタンダードプラン）で、売上全体の68％が成功報酬です。求職者が成功報酬を支払う仕組みはありません。</li>
            <li><strong>ヘッドハンター経由の場合は、企業が紹介会社に紹介手数料を払い、その一部がビズリーチに支払われます。</strong>同じ求人でも、企業が直接スカウトしたかヘッドハンター経由かで、企業側の費用構造が異なります。</li>
            <li><strong>求職者の有料プランは任意です。</strong>公式のよくある質問では、無料のスタンダードステージでも求人の閲覧・応募、スカウトの閲覧・返信ができ、有料のプレミアムステージではこれに加えてシゴト観診断とビズリーチキャリアコンシェルジュを利用できると説明されています（2026年12月19日確認）。</li>
            <li><strong>会員は審査を経て登録されます。</strong>公式のよくある質問は、登録後に独自の基準（非公開）で審査を行うと説明しています。審査で承認されると、個人を特定できる情報を除いて職務経歴書が採用担当者に公開されます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            スカウト型サービスの使い分けや返信の仕方は<Link href="/knowledge/scout/" className="text-blue-600 hover:underline">スカウトの活用法</Link>、転職サイトと転職エージェントの違いは<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトとエージェントの違い</Link>でご説明しています。上場企業の開示資料から事業の状況を調べる方法は<Link href="/knowledge/company-research/" className="text-blue-600 hover:underline">企業研究のやり方</Link>もご参照ください。
          </p>
        </section>

        <section id="faq" className="mb-12 scroll-mt-20">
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

        <section id="sources" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月19日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ビジョナル株式会社「有価証券報告書 第7期（2025年8月1日〜2026年7月31日）」（2026年10月21日提出、EDINET）：<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z8ZJ.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z8ZJ.pdf</a></li>
            <li>ビジョナル株式会社 IRライブラリー「有価証券報告書」：<a href="https://www.visional.inc/ja/ir/library/securities.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.visional.inc/ja/ir/library/securities.html</a></li>
            <li>ビジョナル株式会社「2026年7月期 通期決算説明資料」：<a href="https://www.visional.inc/ja/ir/library/presentation/main/0/teaserItems1/011112/linkList/0/link/FY26_FY_Financial_Release_JPN.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.visional.inc/ja/ir/library/presentation/main/0/teaserItems1/011112/linkList/0/link/FY26_FY_Financial_Release_JPN.pdf</a></li>
            <li>ビジョナル株式会社「2027年7月期 第1四半期決算説明資料」：<a href="https://www.visional.inc/ja/ir/library/presentation/main/0/teaserItems1/011114/linkList/0/link/FY27_1Q_Financial_Release_JPN.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.visional.inc/ja/ir/library/presentation/main/0/teaserItems1/011114/linkList/0/link/FY27_1Q_Financial_Release_JPN.pdf</a></li>
            <li>ビズリーチ公式「ビズリーチプレミアム」（プラン・料金）：<a href="https://www.bizreach.jp/lp/premium/pc/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bizreach.jp/lp/premium/pc/</a></li>
            <li>ビズリーチ公式「よくある質問」：<a href="https://www.bizreach.jp/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bizreach.jp/faq/</a></li>
            <li>ビズリーチ公式トップページ：<a href="https://www.bizreach.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bizreach.jp/</a></li>
            <li>ビズリーチ公式「法令に基づく表記」：<a href="https://www.bizreach.jp/pages/service/laws/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bizreach.jp/pages/service/laws/</a></li>
            <li>厚生労働省「人材サービス総合サイト」（職業紹介事業・特定募集情報等提供事業の検索、令和8年12月1日現在）：<a href="https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010</a></li>
            <li>e-Gov 法令検索「職業安定法」：<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000141</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ビジョナル（ビズリーチ）の年収と転職", href: "/company/visional/" },
              { name: "ビズリーチの評判と使い方", href: "/review/bizreach-it/" },
              { name: "スカウトの活用法", href: "/knowledge/scout/" },
              { name: "人材紹介会社とは", href: "/knowledge/recruitment-agency/" },
              { name: "転職サイトとエージェントの違い", href: "/knowledge/site-vs-agent/" },
              { name: "企業研究のやり方", href: "/knowledge/company-research/" },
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
