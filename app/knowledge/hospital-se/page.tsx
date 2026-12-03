import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "院内SEとは｜医療情報システムの安全管理ガイドラインでの役割・電子カルテ普及率・医療情報技師を一次情報で整理【2026年】";
const DESCRIPTION =
  "院内SEとは、病院などの医療機関で電子カルテ等の医療情報システムを担う職員です。厚労省ガイドライン第7.0版での企画管理者・システム運用担当者の役割、電子カルテ普及率の推移と未導入病院数（当サイト集計）、医療情報技師の試験と認定者数を一次情報で整理します。";
const URL = "/knowledge/hospital-se/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "院内SEの定義と仕事内容" },
  { id: "guideline", label: "安全管理ガイドライン第7.0版での役割" },
  { id: "checklist", label: "サイバーセキュリティ対策チェックリストの項目" },
  { id: "emr", label: "電子カルテの普及状況（当サイト集計）" },
  { id: "dx", label: "医療DXの工程表と電子カルテ" },
  { id: "qualification", label: "医療情報技師の試験と認定者数" },
  { id: "career", label: "院内SEへの転職の考え方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "院内SEとは簡単に言うと何ですか？",
    a: "病院・診療所などの医療機関に所属し、電子カルテやオーダリングシステムなどの医療情報システムの企画・導入・運用、端末やネットワークの管理、職員からの問い合わせ対応などを担う職員です。法令で定められた職種名ではなく、求人などで使われる呼び方のため、担当範囲は医療機関によって異なります。",
  },
  {
    q: "院内SEは公的な文書ではどのように位置付けられていますか？",
    a: "「院内SE」という語は厚生労働省のガイドラインでは使われていません。近い役割として、「医療情報システムの安全管理に関するガイドライン 第7.0版」では、安全管理の実務を担う「企画管理者」と、医療情報システムの実装・運用の実務を担う「システム運用担当者」が想定されています。",
  },
  {
    q: "電子カルテはどのくらいの病院で導入されていますか？",
    a: "厚生労働省「医療施設調査」によると、令和5年の電子カルテシステムの普及率は一般病院全体で65.6％、400床以上で93.7％、200〜399床で79.2％、200床未満で59.0％、一般診療所で55.0％です。",
  },
  {
    q: "院内SEに必要な資格はありますか？",
    a: "院内SEとして働くために必須の国家資格はありません。関連する民間資格として、日本医療情報学会の「医療情報技師」があり、受検資格は問われません。また、厚生労働省のチェックリストマニュアルでは、医療情報システム安全管理責任者は情報セキュリティマネジメント試験の合格や情報処理安全確保支援士の資格を有していることが望ましいとされています。",
  },
  {
    q: "院内SEの年収はどのくらいですか？",
    a: "院内SEだけを対象とした公的な賃金統計は、当サイトでは確認できていません。そのため本記事では年収の数値を掲載していません。個別の求人に記載された給与条件と、雇用主（医療法人・自治体病院・国立病院機構など）ごとの給与規程をご確認ください。",
  },
];

export default function HospitalSePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const cell = "border border-slate-200 px-3 py-2";

  return (
    <>
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url={URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "院内SEとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          院内SEとは｜安全管理ガイドラインでの役割・電子カルテ普及率・医療情報技師
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月4日 | 公式資料の確認日: 2026年12月4日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】院内SEとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>院内SEとは、病院などの医療機関に所属し、電子カルテをはじめとする医療情報システムの企画・導入・運用と安全管理を担う職員です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省のガイドライン第7.0版では、安全管理の実務を担う「企画管理者」と、システムの実装・運用を担う「システム運用担当者」が想定されています</li>
              <li>・電子カルテの普及率は一般病院で65.6％（令和5年）で、200床未満の病院では約2,100施設が未導入です（医療施設調査・当サイト算出）</li>
              <li>・関連資格の医療情報技師は受検資格を問わず、第24回（2026年）は受検者3,452名・認定者1,231名でした（日本医療情報学会）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、院内SEの仕事内容を整理したうえで、厚生労働省のガイドライン・チェックリスト・医療施設調査、内閣官房の医療DX工程表、日本医療情報学会の公表資料から、院内SEに関係する数値と要件をご紹介します。院内SEだけを対象とした公的統計はないため、各資料の対象範囲をあわせて記載しています。
        </p>

        <DataNote
          surveyedAt="2026年12月4日"
          sources={[
            "厚生労働省「医療情報システムの安全管理に関するガイドライン 第7.0版」",
            "厚生労働省「医療機関・薬局におけるサイバーセキュリティ対策チェックリスト」（令和8年度版）",
            "厚生労働省「電子カルテシステム等の普及状況の推移」（医療施設調査）",
            "医療DX推進本部「医療DXの推進に関する工程表」",
            "日本医療情報学会 医療情報技師育成部会",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">院内SEの定義と仕事内容</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            院内SEは求人などで使われる呼び方で、法令や統計で定義された職種名ではありません。一般には、病院の医療情報部門・情報システム部門などに所属し、医療機関のITを担う職員を指します。事業会社で自社のITを担う<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SE</Link>の医療機関版と考えると分かりやすい職種です。主な仕事内容は次のとおりです（当サイトの整理。担当範囲は医療機関によって異なります）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${cell} text-left`}>領域</th>
                  <th className={`${cell} text-left`}>仕事内容の例</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>企画・安全管理</td><td className={cell}>システム化の企画、運用管理規程などの規程整備、職員への教育・訓練</td></tr>
                <tr><td className={cell}>システム導入・更新</td><td className={cell}>電子カルテ・部門システムの選定と更新、ベンダーとの役割分担の取り決め</td></tr>
                <tr><td className={cell}>運用・保守</td><td className={cell}>サーバ・端末・ネットワーク機器の台帳管理、障害対応、セキュリティパッチの適用</td></tr>
                <tr><td className={cell}>アカウント・権限管理</td><td className={cell}>職種・担当業務別のアクセス権限の設定、退職者アカウントの削除</td></tr>
                <tr><td className={cell}>インシデント対応・BCP</td><td className={cell}>連絡体制図の整備、バックアップと復旧手順の確認、サイバー攻撃を想定した事業継続計画</td></tr>
                <tr><td className={cell}>データ活用・問い合わせ対応</td><td className={cell}>診療データの抽出・集計、職員からの操作や端末の問い合わせへの対応</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            運用・保守、アカウント・権限管理、インシデント対応・BCPの例は、厚生労働省のサイバーセキュリティ対策チェックリストの項目をもとに当サイトで整理しました。
          </p>
        </section>

        <section id="guideline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">安全管理ガイドライン第7.0版での役割</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、医療機関などが医療情報システムを安全に管理するための指針として「医療情報システムの安全管理に関するガイドライン」を公表しています。令和5年5月策定の第6.0版に続き、令和8年6月に第7.0版が策定されました。第7.0版は、読者の役割ごとに次の編で構成されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${cell} text-left`}>編</th>
                  <th className={`${cell} text-left`}>主な対象</th>
                  <th className={`${cell} text-left`}>ガイドラインでの位置付け（概説編より）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>経営管理編</td><td className={cell}>経営層</td><td className={cell}>組織の経営方針を策定し、意思決定を担う経営層として遵守・判断すべき事項</td></tr>
                <tr><td className={cell}>企画管理編</td><td className={cell}>企画管理者</td><td className={cell}>医療情報システムの安全管理（企画管理、システム運営）の実務を担う担当者として遵守すべき事項</td></tr>
                <tr><td className={cell}>システム運用編</td><td className={cell}>システム運用担当者</td><td className={cell}>情報機器、ソフトウェア、インフラ等の各種資源の設計、実装、運用等の実務を担う担当者として対応すべき事項</td></tr>
                <tr><td className={cell}>保守委託機関編</td><td className={cell}>医療機関管理者・担当者</td><td className={cell}>セキュリティアップデートを含むサーバの保守を事業者にすべて委託できている医療機関等向け（第7.0版で新設）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「医療情報システムの安全管理に関するガイドライン 第7.0版（概説編）」3.1。表の右列は当サイトで要約しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            院内SEの仕事は、主に企画管理者とシステム運用担当者の役割に当たると考えられます。概説編では、保守委託機関編の対象として「専任のシステム担当者が配置されておらず、経営管理者や企画管理者が分離していないことが多い小規模医療機関等」を想定していると記載されています。このことから、専任の院内SEを置くかどうかは医療機関の規模によって異なることがうかがえます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            また、第7.0版の策定通知では、パスワードの「定期的な変更」の要件の削除、二要素認証の対象（クライアント端末及びサーバ）の明確化、令和9年4月1日時点で対応が困難な医療機関等に次期システム改修での対応を認める緩和措置などが改定内容として示されています。
          </p>
        </section>

        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サイバーセキュリティ対策チェックリストの項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「医療機関・薬局におけるサイバーセキュリティ対策チェックリスト」（令和8年度版）は、医療法第25条第1項に基づく立入検査で確認される資料です。チェックリストには「令和8年度中にすべての項目で『はい』にマルが付くよう取り組んでください」と記載されています。医療機関・薬局確認用の項目は、次の4区分です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${cell} text-left`}>区分</th>
                  <th className={`${cell} text-right`}>項目数</th>
                  <th className={`${cell} text-left`}>主な項目</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>1 体制構築</td><td className={`${cell} text-right`}>1</td><td className={cell}>医療情報システム安全管理責任者の設置</td></tr>
                <tr><td className={cell}>2 医療情報システムの管理・運用</td><td className={`${cell} text-right`}>14</td><td className={cell}>機器の台帳管理、アクセス権限の設定、不要なアカウントの削除、セキュリティパッチの適用、パスワードの使い回し禁止、二要素認証、アクセスログの管理、接続元制限など</td></tr>
                <tr><td className={cell}>3 インシデント発生に備えた対応</td><td className={`${cell} text-right`}>3</td><td className={cell}>連絡体制図、バックアップと復旧手順の確認、サイバー攻撃を想定したBCPの策定</td></tr>
                <tr><td className={cell}>4 規程類の整備</td><td className={`${cell} text-right`}>1</td><td className={cell}>上記の実施方法を運用管理規程等に定めること</td></tr>
                <tr className="bg-slate-50"><td className={cell}>合計（当サイト集計）</td><td className={`${cell} text-right`}>19</td><td className={cell}>—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「医療機関・薬局におけるサイバーセキュリティ対策チェックリスト」（令和8年度版）医療機関・薬局確認用。項目数は当サイトで数えた値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同チェックリストのマニュアルでは、医療情報システム安全管理責任者の職務を「情報セキュリティ方針の策定及び教育・訓練を含む情報セキュリティ対策を推進すること」と説明しています。経営層が就くことが望ましいとしつつ、医療機関の規模・組織等によっては企画管理者が兼務することもあるとされています。院内SEは、これらの項目の実務を担う立場になることが多いと考えられます。
          </p>
        </section>

        <section id="emr" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">電子カルテの普及状況（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、医療施設調査にもとづき「電子カルテシステム等の普及状況の推移」を公表しています。当サイトでは、平成23年から令和5年までの普及率の変化と、令和5年時点の未導入施設数を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${cell} text-left`}>区分</th>
                  <th className={`${cell} text-right`}>平成23年</th>
                  <th className={`${cell} text-right`}>平成26年</th>
                  <th className={`${cell} text-right`}>平成29年</th>
                  <th className={`${cell} text-right`}>令和2年</th>
                  <th className={`${cell} text-right`}>令和5年</th>
                  <th className={`${cell} text-right`}>12年間の増加幅</th>
                  <th className={`${cell} text-right`}>令和5年の未導入施設数</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>一般病院（全体）</td><td className={`${cell} text-right`}>21.9％</td><td className={`${cell} text-right`}>34.2％</td><td className={`${cell} text-right`}>46.7％</td><td className={`${cell} text-right`}>57.2％</td><td className={`${cell} text-right`}>65.6％</td><td className={`${cell} text-right`}>+43.7pt</td><td className={`${cell} text-right`}>2,427</td></tr>
                <tr><td className={cell}>400床以上</td><td className={`${cell} text-right`}>57.3％</td><td className={`${cell} text-right`}>77.5％</td><td className={`${cell} text-right`}>85.4％</td><td className={`${cell} text-right`}>91.2％</td><td className={`${cell} text-right`}>93.7％</td><td className={`${cell} text-right`}>+36.4pt</td><td className={`${cell} text-right`}>41</td></tr>
                <tr><td className={cell}>200〜399床</td><td className={`${cell} text-right`}>33.4％</td><td className={`${cell} text-right`}>50.9％</td><td className={`${cell} text-right`}>64.9％</td><td className={`${cell} text-right`}>74.8％</td><td className={`${cell} text-right`}>79.2％</td><td className={`${cell} text-right`}>+45.8pt</td><td className={`${cell} text-right`}>251</td></tr>
                <tr><td className={cell}>200床未満</td><td className={`${cell} text-right`}>14.4％</td><td className={`${cell} text-right`}>24.4％</td><td className={`${cell} text-right`}>37.0％</td><td className={`${cell} text-right`}>48.8％</td><td className={`${cell} text-right`}>59.0％</td><td className={`${cell} text-right`}>+44.6pt</td><td className={`${cell} text-right`}>2,135</td></tr>
                <tr><td className={cell}>一般診療所</td><td className={`${cell} text-right`}>21.2％</td><td className={`${cell} text-right`}>35.0％</td><td className={`${cell} text-right`}>41.6％</td><td className={`${cell} text-right`}>49.9％</td><td className={`${cell} text-right`}>55.0％</td><td className={`${cell} text-right`}>+33.8pt</td><td className={`${cell} text-right`}>47,232</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「電子カルテシステム等の普及状況の推移」（出典表記：医療施設調査）。「12年間の増加幅」は令和5年と平成23年の差、「未導入施設数」は令和5年の施設数から導入施設数を引いた値で、いずれも当サイトで算出しました（例：200床未満は5,208施設−3,073施設＝2,135施設）。一般病院は精神科病床のみ・結核病床のみを有する病院を除き、一般診療所は歯科医業のみの診療所を除きます。平成23年は宮城県の石巻医療圏、気仙沼医療圏及び福島県の全域を除いた数値です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            400床以上の病院では普及率が9割を超えており、院内SEの仕事は新規導入よりも、更新・標準化対応・セキュリティ対策が中心になると考えられます。一方、令和5年時点で未導入の一般病院2,427施設のうち2,135施設（約88％、当サイト算出）は200床未満の病院で、今後の導入が見込まれる層です。なお、同資料によると、オーダリングシステムの普及率は令和5年に一般病院全体で68.0％でした。
          </p>
        </section>

        <section id="dx" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">医療DXの工程表と電子カルテ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            医療DX推進本部が令和5年6月2日に決定した「医療DXの推進に関する工程表」では、電子カルテについて次の方針が示されています。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 mb-4">
            <li>・「遅くとも2030年には概ねすべての医療機関において必要な患者の医療情報を共有するための電子カルテの導入を目指す」</li>
            <li>・電子カルテ情報については、3文書6情報（診療情報提供書、退院時サマリー、健康診断結果報告書、傷病名、アレルギー情報、感染症情報、薬剤禁忌情報、検査情報（救急及び生活習慣病）、処方情報）の共有を進める</li>
            <li>・標準規格に準拠したクラウドベースの電子カルテ（標準型電子カルテ）の整備を行う</li>
            <li>・同工程表の注記では、「医療機関における電子カルテシステムの更新は、通常5～7年で行われる」とされています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            標準規格への対応、外部との情報共有、クラウド化はいずれも医療機関側での企画・調整が必要な取り組みです。院内SEにとっては、ベンダーとの役割分担を取り決めながら、こうした国の方針に沿ってシステムを更新していく役割が求められると考えられます。工程表は令和5年時点の内容のため、個別施策の最新の進捗は厚生労働省の公表資料をご確認ください。医療業界のIT職種全般については<Link href="/industry/healthcare/" className="text-blue-600 hover:underline">医療・製薬業界からヘルステック転職</Link>でもご説明しています。
          </p>
        </section>

        <section id="qualification" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">医療情報技師の試験と認定者数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本医療情報学会 医療情報技師育成部会は、医療情報技師を「保健医療福祉の質と安全の向上のために、医療の特質をふまえ、最適な情報処理技術を用い、医療情報を安全かつ適切に管理・活用・提供することができる保健医療福祉分野の専門職」と定義しています。試験の概要は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${cell} text-left`}>項目</th>
                  <th className={`${cell} text-left`}>内容（2026年度）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>受検資格</td><td className={cell}>受検のための資格は問わない</td></tr>
                <tr><td className={cell}>実施時期</td><td className={cell}>年1回（第24回は2026年8月23日）</td></tr>
                <tr><td className={cell}>試験会場</td><td className={cell}>全国13会場</td></tr>
                <tr><td className={cell}>科目</td><td className={cell}>情報処理技術系（60分）、医療情報システム系（90分）、医学・医療系（60分）。マークシート方式の多肢選択試験</td></tr>
                <tr><td className={cell}>認定条件</td><td className={cell}>3科目すべてに合格。合格した科目は2年間有効（科目合格制度）</td></tr>
                <tr><td className={cell}>検定料</td><td className={cell}>はじめて受検する場合15,000円（税込）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：医療情報技師育成部会「医療情報技師能力検定試験」「医療情報技師 試験実施概要」。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-3">受検者数・認定者数の推移</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${cell} text-left`}>回（実施年）</th>
                  <th className={`${cell} text-right`}>受検者総数</th>
                  <th className={`${cell} text-right`}>認定者</th>
                  <th className={`${cell} text-right`}>取得率</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>第24回（2026年）</td><td className={`${cell} text-right`}>3,452名</td><td className={`${cell} text-right`}>1,231名</td><td className={`${cell} text-right`}>35.7％</td></tr>
                <tr><td className={cell}>第23回（2025年）</td><td className={`${cell} text-right`}>3,089名</td><td className={`${cell} text-right`}>1,086名</td><td className={`${cell} text-right`}>35.2％</td></tr>
                <tr><td className={cell}>第22回（2024年）</td><td className={`${cell} text-right`}>2,974名</td><td className={`${cell} text-right`}>1,111名</td><td className={`${cell} text-right`}>37.4％</td></tr>
                <tr><td className={cell}>第21回（2023年）</td><td className={`${cell} text-right`}>3,170名</td><td className={`${cell} text-right`}>1,153名</td><td className={`${cell} text-right`}>36.4％</td></tr>
                <tr><td className={cell}>第20回（2022年）</td><td className={`${cell} text-right`}>3,400名</td><td className={`${cell} text-right`}>1,161名</td><td className={`${cell} text-right`}>34.2％</td></tr>
                <tr><td className={cell}>第19回（2021年）</td><td className={`${cell} text-right`}>3,489名</td><td className={`${cell} text-right`}>1,357名</td><td className={`${cell} text-right`}>38.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：医療情報技師育成部会「医療情報技師 年度別認定者数」。同部会は2026年11月25日、第24回の医学・医療系の1問について再採点を行い、4名を新たに医療情報技師として認定したと公表しています。上表の第24回の値にこの4名が含まれているかは、当サイトでは確認できていません。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-3">2026年の認定者の勤務先（当サイト算出）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${cell} text-left`}>勤務先</th>
                  <th className={`${cell} text-right`}>認定者数</th>
                  <th className={`${cell} text-right`}>構成比（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>保健医療福祉施設</td><td className={`${cell} text-right`}>455名</td><td className={`${cell} text-right`}>37.0％</td></tr>
                <tr><td className={cell}>企業</td><td className={`${cell} text-right`}>501名</td><td className={`${cell} text-right`}>40.7％</td></tr>
                <tr><td className={cell}>教育研究機関</td><td className={`${cell} text-right`}>36名</td><td className={`${cell} text-right`}>2.9％</td></tr>
                <tr><td className={cell}>行政機関</td><td className={`${cell} text-right`}>4名</td><td className={`${cell} text-right`}>0.3％</td></tr>
                <tr><td className={cell}>その他</td><td className={`${cell} text-right`}>235名</td><td className={`${cell} text-right`}>19.1％</td></tr>
                <tr className="bg-slate-50"><td className={cell}>合計</td><td className={`${cell} text-right`}>1,231名</td><td className={`${cell} text-right`}>100.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：医療情報技師育成部会「医療情報技師 勤務先分布」（認定取得年別勤務先・新コード形態）。構成比は当サイトで算出し、小数第2位を四捨五入しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2026年の認定者のうち、医療機関などの保健医療福祉施設に勤務する人は37.0％で、企業に勤務する人（40.7％）をやや下回りました。医療情報技師は院内SEだけでなく、電子カルテベンダーなど企業側の担当者も多く取得している資格であることが分かります。上位資格として上級医療情報技師もあり、同部会は医療情報部門のリーダーを目指す方向けの試験と案内しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">院内SEへの転職の考え方</h2>
          <ul className="text-slate-600 leading-relaxed space-y-2">
            <li>・インフラ運用、アカウント・権限管理、ベンダー管理の経験は、チェックリストの項目と重なる部分が多い経験です。サーバやネットワークの運用経験については<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link>、運用保守の仕事は<Link href="/knowledge/operation-maintenance/" className="text-blue-600 hover:underline">運用保守とは</Link>をご覧ください。</li>
            <li>・応募先が専任の担当者を置く規模の病院か、保守を事業者に委託している医療機関かによって、担当範囲は大きく異なります。面接では、病床数、電子カルテの導入状況、情報システム部門の人数、ベンダーとの役割分担を確認することをおすすめします。</li>
            <li>・事業会社の社内SEとの違いは<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SEとは</Link>、安定性を重視した求人選びは<Link href="/purpose/stable/" className="text-blue-600 hover:underline">安定重視のエンジニア転職</Link>でご説明しています。</li>
          </ul>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月4日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「医療情報システムの安全管理に関するガイドライン 第7.0版」掲載ページ：https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html</li>
            <li>同 第7.0版（概説編）（3.1 各編の目的・概要）：https://www.mhlw.go.jp/content/10808000/001716290.pdf</li>
            <li>厚生労働省「医療情報システムの安全管理に関するガイドライン第7.0版の策定について」（令和8年6月29日）：https://www.mhlw.go.jp/content/10808000/001716656.pdf</li>
            <li>厚生労働省「医療機関・薬局におけるサイバーセキュリティ対策チェックリスト」（令和8年度版）：https://www.mhlw.go.jp/content/10808000/001716185.pdf</li>
            <li>厚生労働省「医療機関・薬局におけるサイバーセキュリティ対策チェックリストマニュアル」（令和8年6月）：https://www.mhlw.go.jp/content/10808000/001716186.pdf</li>
            <li>厚生労働省「電子カルテシステム等の普及状況の推移」（医療施設調査）：https://www.mhlw.go.jp/content/10800000/000938782.pdf</li>
            <li>厚生労働省「医療分野の情報化の推進について」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/johoka/index.html</li>
            <li>医療DX推進本部「医療DXの推進に関する工程表」（令和5年6月2日）：https://www.cas.go.jp/jp/seisaku/iryou_dx_suishin/pdf/suisin_kouteihyou.pdf</li>
            <li>日本医療情報学会 医療情報技師育成部会「医療情報技師能力検定試験」：https://www.hcit.or.jp/standard/about/</li>
            <li>同「医療情報技師 試験実施概要」：https://www.hcit.or.jp/standard/overview/</li>
            <li>同「医療情報技師 年度別認定者数」：https://www.hcit.or.jp/standard/statistics/year/</li>
            <li>同「医療情報技師 勤務先分布」：https://www.hcit.or.jp/standard/statistics/workplace/</li>
            <li>同「第24回医療情報技師能力検定試験における出題の誤りについて」（2026年11月25日）：https://www.hcit.or.jp/wp-content/uploads/2026/11/the-24th-exam_err.pdf</li>
            <li>同 トップページ（上級医療情報技師の案内）：https://www.hcit.or.jp/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "社内SEとは", href: "/knowledge/shanai-se/" },
              { name: "医療・製薬業界からヘルステック転職", href: "/industry/healthcare/" },
              { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/" },
              { name: "システム監査とは", href: "/knowledge/system-audit/" },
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
