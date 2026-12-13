import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "面接の交通費は出る？企業の負担・受け取ったときの税金・ハローワークの広域求職活動費を法令で整理【2026年】";
const DESCRIPTION =
  "面接の交通費を企業が支給する義務を定めた法令は見当たらず、支給は企業ごとの扱いです。ハローワークの紹介で遠方の企業を訪問する雇用保険の受給者には広域求職活動費（交通費・宿泊料）があり、東京→大阪などの支給額を当サイトで試算しました。受け取った交通費の税金の扱いも整理しています。";
const URL = "/knowledge/interview-transportation-cost/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "who-pays", label: "面接の交通費は誰が負担するか" },
  { id: "kouiki", label: "ハローワークの広域求職活動費とは" },
  { id: "requirements", label: "広域求職活動費の支給要件" },
  { id: "amount", label: "支給額の計算方法（施行規則第98条）" },
  { id: "simulation", label: "東京から名古屋・大阪へ面接に行く場合の試算（当サイト計算）" },
  { id: "count", label: "支給を受けられる回数の上限（当サイト計算）" },
  { id: "apply", label: "申請の手順と期限" },
  { id: "tax", label: "受け取った交通費の税金の扱い" },
  { id: "other", label: "関連する制度：移転費・求職活動関係役務利用費" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "面接の交通費は企業が負担しなければならないのですか？",
    a: "当サイトがe-Gov法令API v2のキーワード検索で確認した範囲では、「面接交通費」「面接旅費」「採用面接」という語を含む法令は0件で、面接の交通費の支給を企業に義務付ける規定は見当たりませんでした。支給するかどうか、全額か一部かは企業ごとの扱いのため、求人票や面接の案内、採用担当者への問い合わせで確認する必要があります。",
  },
  {
    q: "ハローワークの広域求職活動費は、在職中の転職活動でも受け取れますか？",
    a: "受け取れません。広域求職活動費は雇用保険の受給資格者等が対象で、厚生労働省の雇用保険業務取扱要領は、広域求職活動を開始した日に雇用保険の被保険者である場合は支給対象とならないとしています。退職後に基本手当の受給手続きをし、待期（7日間）が経過した後に開始する求職活動が対象です。自己都合退職による給付制限（雇用保険法第33条）は、施行規則第96条第1号が挙げる期間に含まれていないため、その期間中に開始した広域求職活動も条文上は対象になります。",
  },
  {
    q: "転職エージェントや転職サイト経由の面接でも広域求職活動費は出ますか？",
    a: "広域求職活動費は「公共職業安定所の紹介」による求職活動が対象です（雇用保険法第59条第1項第1号、同法施行規則第96条）。民間の職業紹介事業者の紹介や、企業への直接応募による面接は対象になりません。なお、就職に伴う引っ越しの費用を支給する移転費は、許可・届出のある職業紹介事業者が紹介した職業に就く場合も対象になります。",
  },
  {
    q: "企業から面接交通費をもらった場合、広域求職活動費はどうなりますか？",
    a: "企業から支給された額が広域求職活動費の額以上であれば支給されず、満たないときは差額が支給されます（雇用保険法施行規則第98条の2）。申請の際は、企業から受ける額をハローワークに届け出る必要があります（同第99条第3項）。",
  },
  {
    q: "広域求職活動費に税金はかかりますか？",
    a: "かかりません。広域求職活動費は雇用保険の失業等給付（就職促進給付の求職活動支援費）の一つで、雇用保険法第12条は、租税その他の公課は失業等給付として支給を受けた金銭を標準として課することができないと定めています。",
  },
  {
    q: "企業から受け取った面接交通費は確定申告が必要ですか？",
    a: "当サイトが確認した範囲では、採用面接を受けた人が企業から受け取る交通費の所得税の扱いを明示した国税庁の公表資料は見当たりませんでした。所得税法第9条第1項第4号が非課税とする旅費は、給与所得を有する者の職務上の旅行や、就職に伴う転居のための旅行の費用であり、面接のための旅行は明記されていません。取り扱いに不安がある場合は、所轄の税務署にご確認ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 雇用保険法施行規則第98条第2項・雇用保険業務取扱要領57803（2026年12月13日確認）
const stayRows: { dist: string; few: string; many: string }[] = [
  { dist: "400km未満", few: "支給なし", many: "支給なし" },
  { dist: "400km以上800km未満", few: "1泊", many: "2泊" },
  { dist: "800km以上1,200km未満", few: "2泊", many: "3泊" },
  { dist: "1,200km以上1,600km未満", few: "3泊", many: "4泊" },
  { dist: "1,600km以上2,000km未満", few: "4泊", many: "5泊" },
  { dist: "2,000km以上", few: "5泊", many: "6泊" },
];

// 当サイト計算（2026年12月13日）
const simRows: {
  route: string;
  km: string;
  fare: string;
  stayFew: string;
  totalFew: string;
  stayMany: string;
  totalMany: string;
}[] = [
  {
    route: "東京 → 名古屋（往復）",
    km: "366.0km × 2 = 732.0km",
    fare: "11,300円 × 2 = 22,600円",
    stayFew: "1泊 × 8,700円 = 8,700円",
    totalFew: "31,300円",
    stayMany: "2泊 × 8,700円 = 17,400円",
    totalMany: "40,000円",
  },
  {
    route: "東京 → 新大阪（往復）",
    km: "552.6km × 2 = 1,105.2km",
    fare: "14,720円 × 2 = 29,440円",
    stayFew: "2泊 × 8,700円 = 17,400円",
    totalFew: "46,840円",
    stayMany: "3泊 × 8,700円 = 26,100円",
    totalMany: "55,540円",
  },
];

// 雇用保険法施行規則第96条の2第1号にもとづく当サイト計算
const countRows: { days: string; times: string }[] = [
  { days: "90日", times: "3回" },
  { days: "120日", times: "4回" },
  { days: "150日", times: "5回" },
  { days: "180日", times: "6回" },
  { days: "240日", times: "8回" },
  { days: "270日", times: "9回" },
  { days: "330日", times: "11回" },
];

export default function InterviewTransportationCostPage() {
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
          { name: "面接の交通費" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          面接の交通費は出る？企業の負担・受け取ったときの税金・ハローワークの広域求職活動費を法令で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】面接の交通費は出るのか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              面接の交通費を企業が支給しなければならないとする法令の規定は、当サイトが確認した範囲では見当たりません。支給の有無や金額は企業ごとの扱いのため、求人票や面接の案内で確認する必要があります。一方、雇用保険の基本手当を受けている方がハローワークの紹介で遠方の企業の面接を受ける場合は、公的な「広域求職活動費」として交通費と宿泊料が支給されることがあります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・広域求職活動費は、ハローワークの紹介による面接で、ハローワーク間の距離が往復200km以上の場合が対象です</li>
              <li>・在職中（雇用保険の被保険者である間）の転職活動や、転職エージェント経由・直接応募の面接は対象外です</li>
              <li>・東京から大阪の企業へ1社の面接に行く場合、当サイトの試算では交通費29,440円と宿泊料17,400円の計46,840円が目安です</li>
              <li>・申請期限は、広域求職活動を終えた日の翌日から10日以内です（雇用保険法施行規則第99条）</li>
              <li>・広域求職活動費は雇用保険の給付のため非課税です。企業から受け取った面接交通費の所得税の扱いは、国税庁の公表資料に明示が見当たりません</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、面接の交通費について、企業が支給する場合の扱い、雇用保険の広域求職活動費の要件と支給額、受け取った場合の税金の扱いを、e-Gov法令API v2で確認した現行の条文、厚生労働省の雇用保険業務取扱要領、ハローワークインターネットサービス、国税庁の公表資料をもとに整理しています。広域求職活動費の支給額は、施行規則の計算方法とJR東海が公表している運賃・料金を使って当サイトで試算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          基本手当の受給要件と手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>で、遠方の企業でも交通費がかからないオンライン面接の準備は<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "e-Gov 法令API v2：雇用保険法 第10条・第12条・第59条、雇用保険法施行規則 第87条・第88条・第95条の2〜第100条、所得税法 第9条、労働施策総合推進法施行規則 第3条",
            "e-Gov 法令API v2 キーワード検索（当サイト集計）",
            "厚生労働省 雇用保険業務取扱要領「就職促進給付」（57751〜57851）",
            "ハローワークインターネットサービス「就職促進給付」",
            "国税庁 消費税の軽減税率制度・インボイス制度に関するQ&A 問107－3",
            "JR東海「東海道・山陽新幹線における「のぞみ」・「みずほ」号の指定席特急料金及びグリーン料金の見直し等について」（2026年10月16日）、JR東海「統合報告書2025」",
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

        <section id="who-pays" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接の交通費は誰が負担するか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、e-Gov法令API v2のキーワード検索で、面接の交通費に関する語が現行の法令に含まれているかを調べました（2026年12月13日実行）。「面接交通費」「面接旅費」「採用面接」「応募者の交通費」はいずれも0件でした。「求職活動費」を含む法令は雇用保険法施行規則などに限られ、いずれも公共職業安定所が支給する広域求職活動費に関する規定です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このため、採用面接の交通費を支給するかどうかは企業の判断に委ねられており、支給の案内がない場合は自己負担になることを前提に準備しておくことが目安になります。支給する企業でも、全額か上限付きか、遠方の応募者に限るか、最終面接のみかといった条件は企業ごとに異なります。遠方の企業に応募する場合は、面接の日程調整の段階で、交通費の支給の有無と精算の方法（領収書の要否など）を採用担当者に確認しておくと、当日の手続きで迷わずに済みます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、国税庁の「消費税の軽減税率制度・インボイス制度に関するQ&amp;A」（問107－3）は、企業が採用面接者に支給する交通費について、採用面接者は通常、従業員等に該当しないため、帳簿のみの保存で仕入税額控除が認められる「出張旅費等特例」の対象にはならないと説明しています。企業側はこの場合、公共交通機関特例（3万円未満）などによる処理か、領収書等の保存が必要になるため、面接交通費の精算で領収書の提出を求められることがあります。
          </p>
        </section>

        <section id="kouiki" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハローワークの広域求職活動費とは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第10条第4項は、就職促進給付として就業促進手当・移転費・求職活動支援費を定めています。求職活動支援費について、同法第59条第1項は、受給資格者等が「公共職業安定所の紹介による広範囲の地域にわたる求職活動」などをする場合に、公共職業安定所長が必要と認めたときに支給すると定めています。雇用保険法施行規則第95条の2により、この広範囲の地域にわたる求職活動に対して支給されるものが「広域求職活動費」です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            ハローワークインターネットサービスは、広域求職活動費を「受給資格者等がハローワークの紹介により遠隔地にある求人事業所を訪問して求人者と面接等をした場合支払われるもので、交通費及び宿泊料が支給されます」と説明しています。雇用保険業務取扱要領は、広範囲の地域にわたる求職活動を、管轄のハローワークの管轄区域外にある求人者の事業所を訪問し、就職するかどうかを決めるために求人者と面接したり、事業所の状況を実見したりすることとしています。
          </p>
        </section>

        <section id="requirements" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">広域求職活動費の支給要件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第96条とハローワークの案内、雇用保険業務取扱要領（57751・57752）から、主な要件を整理すると次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>雇用保険の受給資格者等であること（広域求職活動を開始した日に雇用保険の被保険者である場合は対象外）</li>
            <li>待期（7日間）が経過した後に広域求職活動を開始したこと（職業紹介の拒否等による給付制限を受けた場合は、その期間の経過後）。自己都合退職による給付制限（雇用保険法第33条）は、施行規則第96条第1号が挙げる期間に含まれていません</li>
            <li>ハローワークに紹介された求人が、管轄区域外にある事業所の常用求人であること</li>
            <li>住居を管轄するハローワークから、訪問する事業所を管轄するハローワークまでの距離が、交通費の計算の基礎となる鉄道等の距離で往復200km以上あること（水路・陸路は4分の1kmを鉄道1kmとみなします）</li>
            <li>広域求職活動に要する費用が訪問先の事業主から支給されないこと、またはその支給額が広域求職活動費の額に満たないこと</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            30代・40代で在職したまま転職活動をしている方は、雇用保険の被保険者のままであるため、この制度の対象になりません。また、対象は「公共職業安定所の紹介」による求職活動であり、転職エージェントなど民間の職業紹介事業者の紹介や、企業への直接応募による面接は対象外です。ハローワークの利用方法は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>をご覧ください。
          </p>
        </section>

        <section id="amount" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">支給額の計算方法（施行規則第98条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            広域求職活動費は、鉄道賃・船賃・航空賃・車賃・宿泊料の5種類です（雇用保険法施行規則第97条第1項）。交通費は、住居を管轄するハローワークの所在地から、訪問する事業所を管轄するハローワークの所在地を経て帰着するまでの通常の経路で計算します（同条第2項、雇用保険業務取扱要領57801）。自宅や事業所の住所ではなく、ハローワークの所在地どうしで計算する点に注意が必要です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">交通費（鉄道賃・航空賃・車賃）</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>鉄道賃：普通旅客運賃相当額。特別急行列車を運行する線路では、線路ごとの距離が100km以上の場合などに特別急行料金相当額を加えます（施行規則第88条第1項、業務取扱要領57602）</li>
            <li>航空賃：現に支払った旅客運賃の額。業務取扱要領は、航空機を利用することが最も経済的な通常の経路と事前に認められる場合に限るとし、申請時に領収書等の添付を求めています</li>
            <li>車賃：鉄道のない区間について1kmにつき37円（施行規則第88条第4項）</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">宿泊料</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            宿泊料は1泊8,700円です。訪問する事業所を管轄するハローワークが、東京都特別区や大阪市・名古屋市など施行規則で定める地域（業務取扱要領は、令和7年4月1日以降に開始した広域求職活動について、仙台市・さいたま市・千葉市・東京都特別区・川崎市・横浜市・相模原市・静岡市・名古屋市・京都市・大阪市・堺市・神戸市・広島市・福岡市を挙げています）以外にある場合は、1泊7,800円です。これに、鉄道賃の計算の基礎となる往復の距離と訪問事業所の数に応じた泊数を掛けます（施行規則第98条第2項）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>鉄道賃の計算の基礎となる距離（往復）</th>
                  <th className={th}>訪問事業所が2か所以下</th>
                  <th className={th}>訪問事業所が3か所以上</th>
                </tr>
              </thead>
              <tbody>
                {stayRows.map((r) => (
                  <tr key={r.dist}>
                    <td className={td}>{r.dist}</td>
                    <td className={td}>{r.few}</td>
                    <td className={td}>{r.many}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            雇用保険法施行規則第98条第2項・第3項、雇用保険業務取扱要領57803（2026年12月13日確認）。船賃・車賃の支給を受ける場合は、その計算の基礎となる距離の4倍を鉄道の距離に含めます。施行規則の条文は宿泊料の泊数を距離と訪問事業所数で定めており、実際の宿泊の有無の扱いは管轄のハローワークにご確認ください。
          </p>
        </section>

        <section id="simulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">東京から名古屋・大阪へ面接に行く場合の試算（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            東京23区に住む受給資格者が、ハローワークの紹介で名古屋市または大阪市の企業を訪問する場合について、施行規則第98条の計算方法で支給額を試算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区間</th>
                  <th className={th}>往復の距離</th>
                  <th className={th}>鉄道賃（往復）</th>
                  <th className={th}>宿泊料（2か所以下）</th>
                  <th className={th}>合計（2か所以下）</th>
                  <th className={th}>宿泊料（3か所以上）</th>
                  <th className={th}>合計（3か所以上）</th>
                </tr>
              </thead>
              <tbody>
                {simRows.map((r) => (
                  <tr key={r.route}>
                    <td className={td}>{r.route}</td>
                    <td className={td}>{r.km}</td>
                    <td className={td}>{r.fare}</td>
                    <td className={td}>{r.stayFew}</td>
                    <td className={td}>{r.totalFew}</td>
                    <td className={td}>{r.stayMany}</td>
                    <td className={td}>{r.totalMany}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月13日）。計算式は「鉄道賃（片道の運賃・料金 × 2）＋ 宿泊料（1泊8,700円 × 泊数）」です。片道の運賃・料金は、JR東海が2026年10月16日に公表した資料の「主な区間の発売額」の現行額（通常期に「のぞみ」の普通車指定席をおとな1名・片道で利用する場合の運賃・料金の合算額。東京⇔名古屋11,300円、東京⇔新大阪14,720円）を用いました。距離はJR東海「統合報告書2025」に記載の東京〜名古屋366.0km・東京〜新大阪552.6kmで、宿泊料の泊数は施行規則第98条第2項の表に当てはめました。名古屋市・大阪市は宿泊料8,700円の地域に当たります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            この試算は目安です。実際の支給額は、ハローワークの所在地どうしの経路で計算されるため、駅間の運賃とは異なります。また、施行規則は特別急行料金について「特別急行料金相当額」と定めており、指定席と自由席のどちらの料金で計算するか、繁忙期・閑散期の扱いは条文と業務取扱要領に明記がないため、当サイトでは通常期の指定席の額を用いています。JR東海の同資料によると、「のぞみ」の指定席特急料金は2027年7月1日購入分から改定され、東京⇔新大阪の発売額は15,420円（＋700円）になる予定です。訪問先の企業から交通費が支給される場合は、この額から企業の支給額を差し引いた差額のみが支給されます。
          </p>
        </section>

        <section id="count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">支給を受けられる回数の上限（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第96条の2第1号により、基本手当の受給資格者が広域求職活動費を受けられる回数は、所定給付日数を30で割った数（1未満の端数は切り上げ）が上限です。延長給付がある場合は、延長された日数を加えて計算します。所定給付日数ごとの上限回数は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>所定給付日数</th>
                  <th className={th}>広域求職活動費の上限回数</th>
                </tr>
              </thead>
              <tbody>
                {countRows.map((r) => (
                  <tr key={r.days}>
                    <td className={td}>{r.days}</td>
                    <td className={td}>{r.times}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月13日）。所定給付日数 ÷ 30 を切り上げた数です。雇用保険業務取扱要領57753は、離職後しばらくしてから手続きをしたため支給残日数が少ない場合でも、所定給付日数をもとに上限回数を計算するとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            たとえば、自己都合で退職した35歳以上45歳未満の方で、被保険者期間が5年以上10年未満の場合、所定給付日数は90日のため、上限は3回です。所定給付日数の詳細は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>をご覧ください。
          </p>
        </section>

        <section id="apply" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">申請の手順と期限</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ハローワークで遠方の求人の紹介を受け、広域求職活動指示書（または訪問すべき年月日と事業主名が記載された広域求職活動面接等訪問証明書）の交付を受けます</li>
            <li>指示された期間内に事業所を訪問して面接等を受け、広域求職活動面接等訪問証明書に事業主の証明を受けます</li>
            <li>広域求職活動を終えた日の翌日から10日以内に、住居を管轄するハローワークへ「求職活動支援費（広域求職活動費）支給申請書」に受給資格者証等と訪問証明書を添えて提出します（施行規則第99条第1項）</li>
            <li>企業から交通費等を受ける場合は、その金額を届け出ます（同条第3項）</li>
            <li>支給が決定されると、その翌日から7日以内に支給されます（同第100条）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            面接の前にハローワークの指示を受けておく必要があるため、紹介を受けた時点で広域求職活動費の対象になるかを窓口で確認しておくことが大切です。受給手続きに必要な書類は<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link>でご説明しています。
          </p>
        </section>

        <section id="tax" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受け取った交通費の税金の扱い</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">広域求職活動費は非課税</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            広域求職活動費は、雇用保険の失業等給付のうち就職促進給付（求職活動支援費）に当たります（雇用保険法第10条第4項第3号）。同法第12条は「租税その他の公課は、失業等給付として支給を受けた金銭を標準として課することができない」と定めているため、所得税はかかりません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">企業から受け取った面接交通費</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業から受け取った面接交通費の所得税の扱いについて、当サイトが国税庁の質疑応答事例・タックスアンサーを確認した範囲では、採用面接を受けた人の側の扱いを明示した資料は見当たりませんでした。所得税法第9条第1項第4号は、給与所得を有する者が職務を遂行するために旅行をした場合や、就職・退職に伴う転居のための旅行をした場合に支給される金品で、その旅行に通常必要と認められるものを非課税としていますが、採用面接のための旅行は明記されていません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            前述のとおり、国税庁は消費税の資料で、採用面接者は通常、従業員等に該当しないとしています。所得税の扱いは断定できないため、実費の範囲を超える額を受け取った場合や、取り扱いに不安がある場合は、所轄の税務署にご確認ください。入社後に支給される通勤手当の非課税限度額は<Link href="/knowledge/commuting-allowance/" className="text-blue-600 hover:underline">通勤手当の非課税限度額と社会保険料への影響</Link>でご説明しています。
          </p>
        </section>

        <section id="other" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する制度：移転費・求職活動関係役務利用費</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">移転費（遠方の企業に就職して引っ越す場合）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            移転費は、受給資格者等がハローワーク、特定地方公共団体または許可・届出のある職業紹介事業者の紹介した職業に就くため、住所を変更する必要がある場合に支給されます。ハローワークの案内では、通勤時間が往復4時間以上であることなどが要件で、鉄道賃・船賃・航空賃・車賃・移転料・着後手当の6種類があり、移転の日の翌日から1か月以内に申請します。就職先から就職支度費が支給される場合は、その額との差額が支給されます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">求職活動関係役務利用費（面接の間の子どもの保育費用）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            受給資格者等が求人者との面接等のために子どもを保育等サービスに預けた場合、本人が負担した費用の80%（1日あたりの上限6,400円）が支給されます。面接等の日は15日分が上限で、失業の認定日に申請します（ハローワークインターネットサービス「就職促進給付」）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">雇用保険の受給資格者以外が対象の広域求職活動費</h3>
          <p className="text-slate-600 leading-relaxed">
            労働施策総合推進法施行規則第3条は、へき地・離島に居住している方や災害による離職者など、特定の求職者を対象とする広域求職活動費も定めています。対象者は限られているため、該当する可能性がある場合はハローワークにご相談ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>基本手当の受給要件・給付制限・所定給付日数：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>受給手続きの必要書類：<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link></li>
            <li>ハローワークの求人紹介の使い方：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
            <li>交通費のかからないオンライン面接の準備：<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link></li>
            <li>入社後の通勤手当と税金：<Link href="/knowledge/commuting-allowance/" className="text-blue-600 hover:underline">通勤手当の非課税限度額</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月13日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 雇用保険法（第10条・第12条・第59条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則（第87条・第88条・第95条の2〜第100条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 所得税法（第9条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律施行規則（第3条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/341M50002000023?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/341M50002000023?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 キーワード検索（例：求職活動費）：<a href="https://laws.e-gov.go.jp/api/2/keyword?keyword=%E6%B1%82%E8%81%B7%E6%B4%BB%E5%8B%95%E8%B2%BB" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword?keyword=%E6%B1%82%E8%81%B7%E6%B4%BB%E5%8B%95%E8%B2%BB</a></li>
            <li>厚生労働省 雇用保険業務取扱要領「就職促進給付」（PDF）：<a href="https://www.mhlw.go.jp/content/001730830.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001730830.pdf</a></li>
            <li>厚生労働省「雇用保険に関する業務取扱要領」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/koyouhoken/data/toriatsukai_youryou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/koyouhoken/data/toriatsukai_youryou.html</a></li>
            <li>ハローワークインターネットサービス「就職促進給付」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_stepup.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_stepup.html</a></li>
            <li>国税庁 消費税の軽減税率制度・インボイス制度に関するQ&amp;A 問107－3（派遣社員等や内定者等へ支払った出張旅費等の仕入税額控除）：<a href="https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/qa/107-3.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/qa/107-3.pdf</a></li>
            <li>JR東海「東海道・山陽新幹線における「のぞみ」・「みずほ」号の指定席特急料金及びグリーン料金の見直し等について」（2026年10月16日、PDF）：<a href="https://jr-central.co.jp/news/release/_pdf/000046069.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jr-central.co.jp/news/release/_pdf/000046069.pdf</a></li>
            <li>JR東海「統合報告書2025」会社概要（PDF）：<a href="https://company.jr-central.co.jp/ir/annualreport/_pdf/annualreport2025-02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://company.jr-central.co.jp/ir/annualreport/_pdf/annualreport2025-02.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "失業保険の必要書類｜離職票・マイナンバーカード・写真・通帳", href: "/knowledge/unemployment-insurance-documents/" },
              { name: "Web面接の対策｜Zoom・Teams・Meetの通信速度と環境を比較", href: "/knowledge/web-interview/" },
              { name: "通勤手当の非課税限度額と社会保険料への影響", href: "/knowledge/commuting-allowance/" },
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
