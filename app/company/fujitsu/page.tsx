import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/company/fujitsu/" },
  title: "富士通の年収は平均1,012万円【2026年3月期】エンジニアの給与制度・手当・富士通Japan",
  description:
    "富士通の平均年収は1,012万円（2026年3月期 有価証券報告書・平均年齢42.7歳）です。エンジニアの給与の決まり方、賞与・家族手当・住宅支援・年間休日126日などの公式募集要項の条件、富士通Japanの年収、キャリア採用の選考の流れを出典つきで整理しました。",
};

const toc = [
  { id: "conclusion", label: "転職難易度と向いている人" },
  { id: "basic", label: "基本データ（出典明記）" },
  { id: "features", label: "エンジニア採用の特徴" },
  { id: "tech", label: "技術スタック・領域" },
  { id: "salary", label: "年収データ" },
  { id: "pay-system", label: "エンジニアの給与の決まり方・手当" },
  { id: "fujitsu-japan", label: "富士通Japanの年収について" },
  { id: "flow", label: "選考フロー" },
  { id: "interview", label: "面接で重視される点" },
  { id: "review", label: "働き方の条件（公式募集要項）" },
  { id: "middle", label: "30代・40代の視点" },
  { id: "agents", label: "おすすめエージェント" },
  { id: "faq", label: "よくある質問" },
  { id: "related", label: "関連記事" },
];

const basic: [string, string][] = [
  ["企業名", "富士通株式会社"],
  ["業種", "総合ITベンダー・SIer"],
  ["上場区分", "東証プライム上場"],
  ["平均年収", "1,012万円（2026年3月期 有価証券報告書・全社員平均、平均年齢42.7歳）"],
  ["従業員数", "単体32,224人（2026年3月31日現在・有価証券報告書）。連結では十数万名規模（公式IR）"],
  ["本社所在地", "東京都港区"],
  ["主要領域", "DX（Fujitsu Uvance）・クラウド・AI・セキュリティ・コンピューティング"],
];

const features = [
  {
    h: "ジョブ型人材マネジメントによる専門性重視",
    p: "富士通はジョブ型人材マネジメントを掲げ、新卒・キャリアの区分にこだわらず、必要な職務を担う人材を計画数を定めず通年でフレキシブルに採用する方針を公式に打ち出しています。専門性に応じた処遇設計が特徴です（公式プレスリリース）。",
  },
  {
    h: "Fujitsu Uvanceを軸にした事業変革",
    p: "DXブランド「Fujitsu Uvance」を中心に、コンサルティング・ビジネスアプリケーションに加え、AIやコンピューティングなどの最先端テクノロジー人材を重点的に獲得する方針です。従来のSIからの転換が進んでいます。",
  },
  {
    h: "管理職・リーダークラスのキャリア採用を強化",
    p: "公式採用方針では、ビジネス拡大やテクノロジー開発をリードできる優れた経験を持つ人材を、管理職やリーダークラスで採用強化するとしています。ミドル層の即戦力採用に積極的です。",
  },
];

const salaryRows: [string, string][] = [
  ["全社員平均年収（2026年3月期）", "1,012万円（平均年齢42.7歳）"],
  ["出典", "富士通株式会社 有価証券報告書（2026年3月期）に基づく公表値"],
];

const flow = [
  "エントリー（公式キャリア採用サイト／エージェント経由・通年募集）",
  "書類選考（応募ポジションの職務適合を確認）",
  "適性検査・Webテスト",
  "面接 複数回（一般に2〜3回。My Purpose=志向の言語化が重視される）",
  "オファー（条件提示）→ 内定",
];

const faqs = [
  {
    q: "富士通Japanの平均年収はいくらですか？",
    a: "富士通Japan株式会社は富士通の100%子会社で、自社の有価証券報告書を提出しておらず、親会社である富士通の有価証券報告書（2026年3月期）にも富士通Japan単独の平均年間給与は記載されていません。公表されている1,012万円は富士通株式会社の全社員平均です。なお、2026年4月1日に富士通Japanの民需分野の一部事業は富士通に承継されています（2026年12月6日確認）。",
  },
  {
    q: "富士通のエンジニア転職の難易度はどの程度ですか？",
    a: "東証プライム上場の大手で人気が高く、転職メディアでは難易度は高めと評されることが多くあります。ジョブ型採用のため、応募ポジションの専門性に合致した経験が重視されます。出典：talentsquare等の転職メディア解説。",
  },
  {
    q: "富士通の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書に基づく公表値で全社員平均1,012万円（平均年齢42.7歳）です。前期（2025年3月期）の929万円から80万円超の増加で、平均1,000万円台に乗りました。これは全社員平均であり、エンジニア職個別の年収レンジを示すものではありません。ジョブ型のため職務・等級により幅があります。",
  },
  {
    q: "選考フローはどのようになっていますか？",
    a: "公式採用情報・転職メディアによると、書類選考→適性検査→面接複数回（一般に2〜3回）→オファーという流れが一般的です。面接では入社後の貢献プラン（My Purpose）の言語化が重視されるとされています。",
  },
  {
    q: "富士通のDX推進はどのように進んでいますか？",
    a: "Fujitsu Uvanceブランドの下、DXコンサルティング、クラウドネイティブ開発、AI/データ活用を推進しています。従来のSI事業からモダン領域への転換が進行中です。",
  },
  {
    q: "富士通の技術的な強みは何ですか？",
    a: "スーパーコンピュータ「富岳」の開発実績、量子コンピュータ研究、5G/Beyond 5G、サイバーセキュリティなど、基礎研究から応用まで幅広い技術力を持つ数少ない国内企業です。",
  },
  {
    q: "ワークライフバランスについて教えてください。",
    a: "公式の募集要項では、年間休日126日（2025年度）、有給休暇年20日、コアタイムのないフレックスタイム制あり、時間外労働ありとされています（2026年12月16日確認）。裁量労働制の適用は職務内容により個別に決まるため、配属先の働き方は面談で確認することをおすすめします。",
  },
  {
    q: "SIerからWeb系への転職も検討すべきですか？",
    a: "富士通は安定と基礎研究が強みですが、内製・モダン志向ならWeb系も比較対象です。違いは「SIerからWeb系への転職」の解説をご覧ください。",
  },
  {
    q: "どのエージェントを利用すればよいですか？",
    a: "大手ITベンダーの求人に強いdoda(IT)・マイナビIT AGENT、IT特化でDX/クラウド系に強いレバテックキャリアの併用が現実的です。",
  },
];

export default function FujitsuCompanyPage() {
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
      <ArticleJsonLd title="富士通の年収は平均1,012万円【2026年3月期】エンジニアの給与制度・手当・富士通Japan" description="富士通の平均年収は1,012万円（2026年3月期 有価証券報告書・平均年齢42.7歳）です。エンジニアの給与の決まり方、賞与・家族手当・住宅支援・年間休日126日などの公式募集要項の条件、富士通Japanの年収、キャリア採用の選考の流れを出典つきで整理しました。" url="/company/fujitsu/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "AWSの転職ガイド", href: "/skill/aws/" }, { name: "Azureの転職ガイド", href: "/skill/azure/" }, { name: "Pythonの転職ガイド", href: "/skill/python/" }, { name: "Javaの転職ガイド", href: "/skill/java/" }, { name: "ホーム", href: "/" }, { name: "企業別ガイド", href: "/company/" }, { name: "富士通" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">富士通のエンジニア年収と転職ガイド【2026年12月】</h1>
        <p className="text-slate-500 text-sm mb-2">最終更新: 2027年1月 | DX推進と最先端コンピューティングの総合ITベンダー</p>

        {/* 直答box (P0/company年収) */}
        <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】富士通の年収は？</h2>
          <p className="text-sm leading-7 text-slate-700 mb-3"><strong>富士通株式会社の平均年収は1,012万円です（2026年3月期 有価証券報告書・全社員平均、平均年齢42.7歳）。</strong></p>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・平均年収 1,012万円です（2026年3月期 有価証券報告書）。前期の929万円から80万円超増え、全社員平均で1,000万円台に到達しました。エンジニア職個別の年収レンジを示すものではありません。</li><li>・有価証券報告書の原数値は平均年間給与10,122,665円・平均年齢42.7歳・平均勤続年数17.6年・従業員数32,224人で、平均年間給与は前事業年度比9.0%の増加です（2026年3月31日現在・提出会社）。</li><li>・<strong>同年代のエンジニアの公的統計との比較（当サイト計算）</strong>：平均年齢42.7歳に近い40〜44歳の「ソフトウェア作成者」の推定年収は686.3万円で、富士通の全社員平均はこれより約326万円（約1.5倍）高い水準です。同年代の「システムコンサルタント・設計者」は1,189.0万円です。富士通の値は職種を問わない全社員平均、統計は企業規模10人以上の一般労働者の平均で、集計の範囲が異なる目安の比較です（出典：厚生労働省「令和7年賃金構造基本統計調査」職種別第5表・<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" target="_blank" rel="noopener noreferrer" className="underline">e-Stat</a>。推定年収＝きまって支給する現金給与額×12＋年間賞与。<Link href="/salary/age-salary/" className="underline">年代別の早見表</Link>）。</li><li>・子会社の<strong>富士通Japan株式会社の平均年収は公表されていません</strong>（<a href="#fujitsu-japan" className="underline">詳しくはこちら</a>）。</li><li>・ジョブ型人材マネジメントを採用しており、職務・等級により金額に幅があります。</li><li>・エンジニア職の実際の提示額は求人票（ジョブディスクリプション）・オファーで確認が必要です。</li></ul>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          富士通は、DXブランド「Fujitsu Uvance」を軸にSIからの事業変革を進める総合ITベンダーです。ジョブ型人材マネジメントによる通年採用が特徴です。本記事では、有価証券報告書の平均年収、公式採用ページの選考フロー・募集要項の条件を、出典を明記して整理します。
        </p>
        <DataNote surveyedAt="2026年12月16日（募集要項）／2027年1月1日（賃金構造基本統計調査）／2026年8月（その他）" sources={["富士通株式会社 有価証券報告書（2026年3月期）", "厚生労働省 令和7年賃金構造基本統計調査 職種別第5表", "富士通 キャリア採用情報／ジョブ型採用方針プレスリリース（公式）", "厚生労働省 job tag", "経済産業省 IT人材需給調査（2019年公表）"]} />

        <nav className="bg-slate-50 border border-slate-200 rounded-lg p-5 mb-10">
          <p className="font-bold text-slate-700 text-sm mb-3">目次</p>
          <ol className="space-y-1.5 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="conclusion" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職難易度と向いている人</h2>
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <p className="text-slate-700 text-sm leading-relaxed mb-3">
              <strong></strong>富士通は「ジョブ型で専門性を評価され、DX・先端コンピューティングに関わりたい」エンジニアに適した企業です。全社員平均1,012万円（2026年3月期 有価証券報告書）と処遇は高水準です。専門性に合致した経験があれば、年齢に関係なく評価されやすい制度設計です。
            </p>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>・<strong>向いている人</strong>：クラウド/AI/セキュリティ等の専門性を持つ人、上流〜PM経験者、ジョブ型で処遇されたい人</li>
              <li>・<strong>向いていない人</strong>：少人数で内製・モダン技術を高速に回したい人（<Link href="/industry/sier-to-web/" className="text-petrol hover:underline">SIerからWeb系への転職</Link>も検討）</li>
              <li>・<strong>難易度の目安</strong>：転職メディアでは難易度は高めと評されます。</li>
            </ul>
          </div>
        </section>

        <section id="basic" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ（出典明記）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basic.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">※平均年収は有価証券報告書（2026年3月期）に基づく全社員平均で、職種別の年収を示すものではありません。</p>
        </section>

        <section id="features" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア採用の特徴</h2>
          <div className="space-y-4">
            {features.map((f, i) => (
              <div key={i} className="bg-petrol-soft rounded-lg p-5">
                <h3 className="font-bold text-blue-800 mb-2">{f.h}</h3>
                <p className="text-sm text-petrol-deep leading-relaxed">{f.p}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="tech" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術スタック・領域</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            富士通はジョブ型のため職務ごとに求められる技術が明確です。公式の採用方針・求人で示される代表的な領域は以下のとおりです。
          </p>
          <div className="border border-slate-200 rounded-lg p-5">
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>言語：Java / Python / C 等（業務系・基盤系で利用）</li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>クラウド：AWS / Azure（クラウドネイティブ開発）</li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>先端領域：AI／データ、セキュリティ、コンピューティング（富岳・量子等の研究）</li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>ビジネス領域：Fujitsu Uvance（DXコンサル・ビジネスアプリ）</li>
            </ul>
          </div>
          <p className="text-xs text-slate-400 mt-2">※具体的な使用技術は各求人票（ジョブディスクリプション）が一次情報です。応募前にご確認ください。</p>
        </section>

        <section id="salary" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収データ</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <tbody>
                {salaryRows.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            参考までに、IT職全体の市場水準としては、レバテックの2025年公表値で正社員SEの30代平均が約499万円、40代平均が約618万円とされています。富士通の全社員平均1,012万円（2026年3月期）はこれを上回りますが、管理職等を含む全社員平均です。ジョブ型のため、エンジニア職の実際の提示額は求人票（ジョブディスクリプション）・オファーでご確認ください。
          </p>
        </section>

        <section id="pay-system" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">富士通のエンジニアの給与の決まり方・手当</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            富士通の公式募集要項には、エンジニア職だけの年収額は記載されていません。給与は「経験・能力を考慮し、当社規定により決定」とされ、賞与と時間外勤務手当が加わります。オファーを比べるときは、平均年収だけでなく次の条件も確認することをおすすめします。
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-3">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["給与改定", "年1回（4月）"],
                  ["賞与", "年2回（6月・12月）"],
                  ["時間外勤務手当", "所定労働時間外に勤務した場合に支給（裁量労働制の適用は個別に決定）"],
                  ["家族手当", "扶養家族1名当たり月額12,000円（最大5名まで。3名の場合は月36,000円）"],
                  ["住宅支援", "寮・家賃補助等の住宅支援制度あり"],
                  ["その他", "通勤手当（実費）、福利厚生ポイント毎年20,000円相当、従業員持株会、年金・退職金制度"],
                ].map(([label, value], i) => (
                  <tr key={label} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400">
            出典：富士通「<a href="https://fujitsu.recruiting.jp.fujitsu.com/career/application/" target="_blank" rel="noopener noreferrer" className="underline">キャリア採用 募集要項・選考プロセス</a>」（2026年12月16日確認）。手当には別途条件があります。
          </p>
        </section>

        <section id="fujitsu-japan" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">富士通Japanの年収について</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            「富士通Japan 年収」で調べる方も多いため、当サイトで富士通株式会社の有価証券報告書（第126期・2026年6月26日提出）を確認しました。結果は次のとおりです。
          </p>
          <ul className="text-sm text-slate-600 leading-relaxed space-y-1.5 mb-3">
            <li>・富士通Japan株式会社は富士通の連結子会社（議決権100%）で、自社では有価証券報告書を提出していません。親会社の有価証券報告書の「従業員の状況」にも、<strong>富士通Japan単独の平均年間給与の記載はありません</strong>。上記の1,012万円は富士通株式会社（提出会社）の数値で、富士通Japanの社員の年収ではありません。</li>
            <li>・同じ有価証券報告書に掲載されている富士通Japanの指標は、管理職に占める女性労働者の割合11.1%、男性労働者の育児休業取得率86.4%、男女の賃金の差異76.3%（全労働者）です。</li>
            <li>・富士通は2026年4月1日付で、富士通Japanの民需分野の準大手・中堅中小企業向けおよび地域農林水産機関向けのソリューションビジネスを吸収分割により承継しました。応募先が富士通と富士通Japanのどちらになるかは、求人票の雇用主欄でご確認ください。</li>
          </ul>
          <p className="text-xs text-slate-400">
            出典：富士通株式会社 有価証券報告書 第126期（EDINET S100YM3K）https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YM3K.pdf （2026年12月6日確認）。富士通Japanの具体的な年収は、求人票・オファー面談で確認する必要があります。
          </p>
        </section>

        <section id="flow" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考フロー</h2>
          <p className="text-sm text-slate-600 mb-4">公式採用情報・転職メディアの解説に基づく一般的な流れです（ポジションにより異なります）。</p>
          <ol className="space-y-3">
            {flow.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-petrol text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <span className="text-sm text-slate-700 pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="interview" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接で重視される点</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            公開情報から、面接では次のような点が確認されやすいと考えられます（傾向の整理であり質問の断定ではありません）。
          </p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">✓</span>応募ポジション（ジョブ）への専門性・適合度</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">✓</span>入社後の貢献プラン・志向（My Purpose）の言語化</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">✓</span>クラウド/AI/セキュリティ等の実務経験</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">✓</span>チーム・顧客とのコミュニケーション力</li>
          </ul>
          <p className="text-xs text-slate-400 mt-2">※具体的な質問内容は時期・面接官・ポジションで変わります。実体験談の創作は行っていません。</p>
        </section>

        <section id="review" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">働き方の条件（公式募集要項）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden mb-3">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["所定労働時間", "8時45分〜17時30分（7時間45分・休憩1時間）。事業所・部署により異なる場合があります"],
                  ["勤務制度", "コアタイムのないフレックスタイム制、裁量労働制（適用は職務内容により個別に決定）"],
                  ["年間休日", "126日（2025年度）・完全週休2日制"],
                  ["有給休暇", "年20日（初年度は入社時期により異なります。翌年まで繰り越し可能・最大40日）"],
                  ["試用期間", "3か月"],
                ].map(([label, value], i) => (
                  <tr key={label} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-1/3 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400">
            出典：富士通「<a href="https://fujitsu.recruiting.jp.fujitsu.com/career/application/" target="_blank" rel="noopener noreferrer" className="underline">キャリア採用 募集要項・選考プロセス</a>」（2026年12月16日確認）。手当には別途条件があります。
          </p>
        </section>

        <section id="middle" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代の視点</h2>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              30代・40代のミドルエンジニアにとって富士通は、ジョブ型採用と「管理職・リーダークラスのキャリア採用強化」という方針が転職の後押しになります。特定領域（クラウド/AI/セキュリティ等）の専門性や上流・PM経験を持つ人は、年齢ではなく職務適合で評価されやすく、即戦力ポジションを狙いやすいと言えます。平均年齢42.7歳という有価証券報告書の数字からも、ミドル層が中核の企業であることが分かります。
            </p>
            <p>
              一方、勤務制度の適用は職務内容によって個別に決まるため、配属予定の領域・チームの働き方は面談でご確認ください。年収（全社員平均1,012万円）は高水準ですが全社員平均であるため、ジョブごとの提示額をオファーで必ずご確認ください。年代別の相場は<Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代エンジニアの年収</Link>も参考になります。
            </p>
          </div>
        </section>

        <section id="agents" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">富士通転職におすすめのエージェント</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "doda(IT)", href: "/review/doda-it/", desc: "国内最大級の求人数です。大手ITベンダーの各事業部門の求人を網羅しています。" },
              { name: "マイナビIT AGENT", href: "/review/mynavi-it/", desc: "大手SIerへの転職支援に強く、書類添削・面接対策が手厚い点が特徴です。" },
              { name: "レバテックキャリア", href: "/review/levtech/", desc: "IT特化でDX部門・クラウド系ポジションの提案に強みがあります。" },
            ].map((agent, i) => (
              <Link key={i} href={agent.href} className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors">
                <h3 className="font-bold text-slate-800 text-sm mb-1">{agent.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{agent.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3">複数登録の進め方は<Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">エージェント複数併用のコツ</Link>をご参照ください。</p>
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
          <h2 className="text-xl font-bold mb-3">富士通への転職を相談する</h2>
          <p className="text-blue-100 text-sm mb-4">大手ITベンダーへの転職に強いエージェントに無料相談してみませんか？</p>
          <Link href="/review/doda-it/" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントを見る</Link>
        </section>

        <section id="related" className="scroll-mt-20">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "横浜・神奈川のIT・エンジニア転職", href: "/area/yokohama/" },
{ name: "NTTデータ の転職ガイド", href: "/company/ntt-data/" },
              { name: "ソニーグループの転職ガイド", href: "/company/sony/" },
              { name: "日立製作所 の転職ガイド", href: "/company/hitachi/" },
              { name: "野村総合研究所 の転職ガイド", href: "/company/nri/" },
              { name: "パナソニック の転職ガイド", href: "/company/panasonic/" },
              { name: "SIerからWeb系への転職", href: "/industry/sier-to-web/" },
              { name: "40代エンジニアの年収", href: "/knowledge/salary-40s/" },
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
