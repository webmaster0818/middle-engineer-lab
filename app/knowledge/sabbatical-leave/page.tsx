import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "サバティカル休暇とは｜法定休暇との違い・日本の導入状況・転職時に確かめる点を公的資料で整理【2026年】";
const DESCRIPTION =
  "サバティカル休暇は法律で義務付けられた休暇ではなく、企業が任意に設ける特別休暇です。年次有給休暇との違い、就労条件総合調査（令和7年）の導入割合と情報通信業の値、厚生労働省の事例、転職時に確かめる点を整理しました。";
const URL = "/knowledge/sabbatical-leave/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "サバティカル休暇の意味と、法定の休暇ではないこと" },
  { id: "legal", label: "年次有給休暇・公務員の自己啓発等休業との違い（当サイト作成の比較表）" },
  { id: "stats", label: "日本の導入状況：就労条件総合調査（令和7年）" },
  { id: "cases", label: "厚生労働省ポータルに掲載された事例（当サイト集計）" },
  { id: "koumuin", label: "国家公務員の自己啓発等休業" },
  { id: "check", label: "転職時に確かめる点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "サバティカル休暇とは何ですか？",
    a: "一定の勤続などを条件に、まとまった期間仕事を離れることを認める長期休暇制度を指して使われる言葉です。法令上の定義はありません。厚生労働省の働き方・休み方改善ポータルサイトは、法律によって義務とされている休暇ではなく企業が任意に設ける休暇制度を「特別な休暇制度」と説明しており、サバティカル休暇はこの特別休暇の一つとして各社の就業規則で定められます。",
  },
  {
    q: "サバティカル休暇は法律で義務付けられていますか？",
    a: "義務付けられていません。法律で付与が義務付けられているのは、労働基準法第39条の年次有給休暇などの法定休暇です。サバティカル休暇を設けるかどうか、期間、有給か無給か、対象者の条件は、会社が就業規則などで任意に定めます。",
  },
  {
    q: "サバティカル休暇は有給ですか、無給ですか？",
    a: "会社によって異なります。厚生労働省の事例集に掲載された例では、勤続3年ごとに約1か月（20日間）を有給で取得できる制度（株式会社アトラエ、2020年掲載）や、年間40日まで無給で取得できる制度（MSD株式会社、2020年掲載）があります。求人票や就業規則で、賃金の支払いの有無と範囲を確かめる必要があります。",
  },
  {
    q: "日本でサバティカル休暇はどのくらい導入されていますか？",
    a: "公的統計に「サバティカル休暇」という区分はありません。近い区分として、厚生労働省の令和7年就労条件総合調査では、夏季休暇などに当たらない「1週間以上の長期の休暇」がある企業は16.7％、「リフレッシュ休暇」は15.4％、「教育訓練休暇」は5.4％でした。情報通信業ではリフレッシュ休暇が31.2％で、全体の約2倍です。",
  },
  {
    q: "無給のサバティカル休暇中、社会保険はどうなりますか？",
    a: "休暇の期間や賃金の支払いの有無によって扱いが異なる場合があります。日本年金機構の疑義照会回答では、在籍したまま無報酬で相当期間（例として3年間）学校に通う休職について、事実上の使用関係が認められないとして被保険者資格を喪失させる取扱いが示されています。資格が続く場合の保険料の負担も含め、事前に会社の人事担当者に確認してください。",
  },
  {
    q: "公務員にもサバティカル休暇はありますか？",
    a: "一般職の国家公務員には、国家公務員の自己啓発等休業に関する法律にもとづく「自己啓発等休業」があります。在職期間2年以上の職員が、大学等での修学（原則2年以内）または国際貢献活動（3年以内）のために請求でき、任命権者が承認します。休業期間中は給与が支給されません。人事院の調査では、令和5年度に新たに取得した常勤職員は34人でした。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：労働基準法・自己啓発等休業法・厚生労働省ポータルの記載から整理（2026年12月12日確認）
const compareRows: { item: string; nenkyu: string; tokubetsu: string; jikokeihatsu: string }[] = [
  {
    item: "根拠",
    nenkyu: "労働基準法第39条（法定休暇）",
    tokubetsu: "会社の就業規則・労働協約（法定外休暇）",
    jikokeihatsu: "国家公務員の自己啓発等休業に関する法律",
  },
  {
    item: "会社の付与義務",
    nenkyu: "あり（6か月継続勤務・全労働日の8割以上出勤で10労働日から）",
    tokubetsu: "なし。設けるかどうかは会社が任意に決める",
    jikokeihatsu: "職員が請求し、公務の運営に支障がないと認めるときに任命権者が承認",
  },
  {
    item: "期間",
    nenkyu: "勤続年数に応じて年10〜20労働日",
    tokubetsu: "会社が定める（事例では約1か月〜3か月）",
    jikokeihatsu: "修学は2年以内（特に必要な場合3年）、国際貢献活動は3年以内",
  },
  {
    item: "賃金",
    nenkyu: "有給",
    tokubetsu: "会社が定める（有給・無給・一部有給の例がある）",
    jikokeihatsu: "給与は支給されない（第5条第2項）",
  },
  {
    item: "勤続要件",
    nenkyu: "雇入れから6か月継続勤務",
    tokubetsu: "会社が定める（事例では勤続3年ごと、勤続10年以上など）",
    jikokeihatsu: "在職期間2年以上",
  },
  {
    item: "使い道",
    nenkyu: "制限なし（労働者が時季を指定）",
    tokubetsu: "会社が定める（目的を問わない例と、修学などに限る例がある）",
    jikokeihatsu: "大学等における修学または国際貢献活動",
  },
];

// 令和7年就労条件総合調査 第13-1表（e-Stat、2025年12月19日公開）から当サイトで抜き出し（2026年12月12日確認）
const statRows: { label: string; any: string; refresh: string; kyoiku: string; choki: string; volunteer: string }[] = [
  { label: "調査産業計（全企業）", any: "60.3", refresh: "15.4", kyoiku: "5.4", choki: "16.7", volunteer: "7.3" },
  { label: "1,000人以上", any: "75.0", refresh: "44.4", kyoiku: "6.9", choki: "27.8", volunteer: "26.5" },
  { label: "300〜999人", any: "72.4", refresh: "29.6", kyoiku: "6.2", choki: "20.6", volunteer: "14.4" },
  { label: "100〜299人", any: "64.5", refresh: "23.5", kyoiku: "4.1", choki: "17.8", volunteer: "9.4" },
  { label: "30〜99人", any: "57.3", refresh: "10.4", kyoiku: "5.6", choki: "15.6", volunteer: "5.3" },
  { label: "情報通信業", any: "81.0", refresh: "31.2", kyoiku: "3.7", choki: "12.4", volunteer: "7.2" },
  { label: "金融業，保険業", any: "80.3", refresh: "39.9", kyoiku: "2.9", choki: "33.1", volunteer: "25.8" },
  { label: "学術研究，専門・技術サービス業", any: "79.4", refresh: "21.7", kyoiku: "4.9", choki: "18.3", volunteer: "14.3" },
];

// 当サイト集計：働き方・休み方改善ポータルサイト「取組・参考事例検索」（2026年12月12日実行）
const searchRows: { word: string; hits: string }[] = [
  { word: "（条件なし・全事例）", hits: "898件" },
  { word: "サバティカル", hits: "6件" },
  { word: "自己啓発休暇", hits: "3件" },
  { word: "留学", hits: "13件" },
  { word: "長期休暇", hits: "77件" },
  { word: "ボランティア休暇", hits: "84件" },
  { word: "リフレッシュ休暇", hits: "161件" },
];

// 当サイト作成：上記「サバティカル」検索でヒットした事例の個別資料（PDF）を確認（2026年12月12日）
const caseRows: { company: string; name: string; period: string; pay: string; cond: string; src: string }[] = [
  {
    company: "ヤフー株式会社（情報通信業）",
    name: "サバティカル休暇",
    period: "2〜3か月",
    pay: "1か月間は給与を支給。残りの期間に年次有給休暇や積立有給休暇を充てることも可能",
    cond: "勤続10年以上の正社員。4か月前までに申請。役職者は休暇期間中は役職を外れる。取得後に報告書を提出",
    src: "『特に配慮を必要とする労働者に対する休暇制度事例集』（2014年12月）",
  },
  {
    company: "株式会社アトラエ（サービス業）",
    name: "サバティカル3",
    period: "連続して約1か月（20日間）。分割取得は不可",
    pay: "有給",
    cond: "勤続3年ごと。用途の定めはなし。掲載時点の取得者は5名",
    src: "『特別休暇制度導入事例集』（2020）",
  },
  {
    company: "ＭＳＤ株式会社（製造業）",
    name: "ディスカバリー休暇（同社事例では「一般的にはサバティカル休暇と言われている長期休暇制度」と説明）",
    period: "年間40日まで。連続・断続のいずれも可",
    pay: "無給（「無給の方が気兼ねなく休める」という従業員の声を反映）",
    cond: "利用目的を問わない。副業のための利用も可。導入以来、延べ約40人が利用",
    src: "『特別休暇制度導入事例集』（2020）",
  },
  {
    company: "オルガノン株式会社（製造業）",
    name: "ディスカバリー休暇（サバティカル休暇）",
    period: "年40日まで",
    pay: "無給",
    cond: "キャリアの中での自己実現や社外での成長機会を目的とする",
    src: "『特別休暇制度導入事例集』（2024）",
  },
  {
    company: "株式会社ツナグ・ソリューションズ（サービス業）",
    name: "ツナグサバティカル休暇",
    period: "資料に記載なし",
    pay: "資料に記載なし",
    cond: "勤続年数に応じた功労休暇。連続休暇をとるための制度として社内提案制度をきっかけに導入",
    src: "厚生労働省『働き方改革取組事例』",
  },
];

export default function SabbaticalLeavePage() {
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
          { name: "サバティカル休暇とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          サバティカル休暇とは｜法定休暇との違い・日本の導入状況・転職時に確かめる点を公的資料で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】サバティカル休暇とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              サバティカル休暇とは、一定の勤続などを条件に、1か月から数か月程度まとまって仕事を離れることを認める長期休暇制度を指す言葉です。法律で義務付けられた休暇ではなく、企業が就業規則などで任意に設ける「特別休暇」の一つです。そのため、期間・有給か無給か・対象者の条件は会社ごとに異なります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省は、特別な休暇制度を「法律によって義務とされている休暇ではなく、企業が任意に設ける休暇制度」と説明しています</li>
              <li>・公的統計に「サバティカル休暇」の区分はありません。令和7年就労条件総合調査では、「1週間以上の長期の休暇」がある企業は16.7％、「リフレッシュ休暇」は15.4％でした</li>
              <li>・情報通信業はリフレッシュ休暇が31.2％で、調査産業計（15.4％）の約2倍です（当サイト計算）</li>
              <li>・厚生労働省の事例検索898件のうち、「サバティカル」を含む事例は6件でした（当サイト集計）</li>
              <li>・転職時は、有給か無給か、勤続要件、休暇中の社会保険の扱いを就業規則で確かめる必要があります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「サバティカル休暇」は、求人票の福利厚生欄や企業の採用ページで見かけることが増えている言葉です。本記事では、制度の位置づけ（法定休暇か特別休暇か）、日本でどの程度導入されているか、転職先の制度を確かめる際の着眼点に絞って、e-Gov法令API、厚生労働省、e-Stat、日本年金機構、人事院の公式情報をもとに整理しています。事例の件数と産業別の比較は、当サイトで集計・計算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          法定の年次有給休暇の扱いは<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">退職時の有給消化</Link>で、休暇や残業の実態の調べ方は<Link href="/knowledge/work-life-balance/" className="text-blue-600 hover:underline">ワークライフバランス重視のIT転職</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "厚生労働省 働き方・休み方改善ポータルサイト（特別な休暇制度とは・代表的な特別な休暇制度の例・取組・参考事例検索・特別休暇制度パンフレット2025）",
            "厚生労働省 令和7年就労条件総合調査（概況・e-Stat 第13-1表）",
            "e-Gov 法令API v2：労働基準法 第39条・第89条、国家公務員の自己啓発等休業に関する法律",
            "日本年金機構 疑義照会回答（厚生年金保険 適用）",
            "人事院 仕事と家庭の両立支援関係制度の利用状況調査（令和5年度）、令和7年度年次報告書",
            "厚生労働省 人材開発支援助成金（教育訓練休暇等付与コース・人への投資促進コース）のご案内",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サバティカル休暇の意味と、法定の休暇ではないこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サバティカル休暇は、一定の勤続などを条件に、通常の休暇より長い期間、仕事を離れることを認める制度を指して使われています。使い道を問わない制度もあれば、修学・留学・ボランティアなど自己啓発に目的を限る制度もあります。ただし、「サバティカル休暇」は法令で定義された用語ではなく、名称も会社によって「ディスカバリー休暇」「自己啓発休暇」などさまざまです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の働き方・休み方改善ポータルサイトは、休暇を次の2つに分けて説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>法定休暇：法律で定められた休暇（年次有給休暇、生理休暇、育児休業、介護休業など）</li>
            <li>法定外休暇：就業規則により会社が任意に定めた休暇（病気休暇、ボランティア休暇など）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同サイトは、特別な休暇制度について「法律によって義務とされている休暇ではなく、企業が任意に設ける休暇制度を指します」と説明し、代表例として、職業生涯の節目に心身の疲労回復等を目的として付与される「リフレッシュ休暇」（例：勤続3年ごとに5日間）を挙げています。また、厚生労働省の特別休暇制度パンフレット（2025）は、従業員の多様な活動を支援する特別休暇の例として、ボランティア休暇・ドナー休暇とともに「自己啓発休暇」を挙げています。サバティカル休暇は、これらと同じく法定外の特別休暇に当たります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、労働基準法第89条第1号は、常時10人以上の労働者を使用する使用者が作成する就業規則の記載事項として「休暇」を定めています。会社がサバティカル休暇を設ける場合は、就業規則（または労働協約）に、対象者・期間・賃金の扱いなどが書かれているのが通常です。
          </p>
        </section>

        <section id="legal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年次有給休暇・公務員の自己啓発等休業との違い（当サイト作成の比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サバティカル休暇は、法律で付与が義務付けられた年次有給休暇とは性格が異なります。国家公務員には、法律にもとづく無給の長期休業制度（自己啓発等休業）があります。3つを並べると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>年次有給休暇</th>
                  <th className={th}>サバティカル休暇（民間の特別休暇）</th>
                  <th className={th}>国家公務員の自己啓発等休業</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.nenkyu}</td>
                    <td className={td}>{r.tokubetsu}</td>
                    <td className={td}>{r.jikokeihatsu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月12日）。労働基準法第39条・第89条、国家公務員の自己啓発等休業に関する法律第3条・第5条（e-Gov法令API v2、2026年12月12日時点の現行条文）、厚生労働省 働き方・休み方改善ポータルサイト、同ポータルに掲載された事例資料をもとに整理しました。民間の特別休暇の欄は事例の範囲であり、すべての会社に当てはまるものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            労働基準法第39条第1項は、雇入れの日から6か月間継続勤務し全労働日の8割以上出勤した労働者に対して10労働日の有給休暇を与えなければならないと定め、同条第5項は、有給休暇を労働者の請求する時季に与えなければならないと定めています。これに対し、サバティカル休暇には法律上の付与義務がないため、取得の条件や時季の決め方も就業規則の定めによります。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本の導入状況：就労条件総合調査（令和7年）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の就労条件総合調査は、常用労働者30人以上の民営企業を対象に、特別休暇制度の有無と種類を調べています（令和7年調査の有効回答数3,820、調査時点は2025年1月1日現在）。2026年12月12日時点で厚生労働省の統計ページに掲載されている最新の結果は令和7年調査です。この調査に「サバティカル休暇」という区分はないため、近い区分として「リフレッシュ休暇」「教育訓練休暇」「1週間以上の長期の休暇」の値を掲載します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業規模・産業</th>
                  <th className={th}>特別休暇制度がある</th>
                  <th className={th}>リフレッシュ休暇</th>
                  <th className={th}>教育訓練休暇</th>
                  <th className={th}>1週間以上の長期の休暇</th>
                  <th className={th}>ボランティア休暇</th>
                </tr>
              </thead>
              <tbody>
                {statRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={td}>{r.any}％</td>
                    <td className={td}>{r.refresh}％</td>
                    <td className={td}>{r.kyoiku}％</td>
                    <td className={td}>{r.choki}％</td>
                    <td className={td}>{r.volunteer}％</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「令和7年就労条件総合調査」第13-1表 産業・企業規模、特別休暇制度の有無、特別休暇制度の種類別企業割合（e-Stat、2025年12月19日公開）。値は全企業を100とした割合（複数回答）です。「特別休暇」は、週休日や法定休暇以外に付与される休暇で、就業規則等で制度（慣行を含む）として認めている休暇をいいます。「1週間以上の長期の休暇」は、夏季休暇・病気休暇・リフレッシュ休暇・ボランティア休暇・教育訓練休暇以外のもので、法定休暇の上積分は含みません。産業は当サイトがエンジニアの転職先として多いと考える業種を抜き出しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">当サイトの計算：情報通信業の位置</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            第13-1表の大分類16産業（鉱業から複合サービス事業・サービス業まで）を、当サイトで値の大きい順に並べました。情報通信業は、特別休暇制度がある企業の割合が81.0％で16産業中1位、リフレッシュ休暇は31.2％で3位（1位は金融業，保険業の39.9％）でした。リフレッシュ休暇の割合は調査産業計15.4％の約2.0倍（31.2÷15.4）です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方で、情報通信業の「教育訓練休暇」は3.7％（16産業中11位）、「1週間以上の長期の休暇」は12.4％（同12位）で、いずれも調査産業計（5.4％・16.7％）を下回っています。IT企業ではリフレッシュ休暇の制度は比較的多いものの、学び直しや長期の休暇を目的とした制度がある企業は多くないことがうかがえます。ただし、この調査は制度の有無を尋ねたもので、休暇の日数や有給・無給、実際の取得状況は分かりません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            企業規模による差も大きく、リフレッシュ休暇は1,000人以上の企業で44.4％、30〜99人の企業で10.4％でした。概況によると、調査産業計の「1週間以上の長期の休暇」は令和6年調査の13.8％から令和7年調査で16.7％に、「教育訓練休暇」は5.0％から5.4％に増えています。
          </p>
        </section>

        <section id="cases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省ポータルに掲載された事例（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、厚生労働省の働き方・休み方改善ポータルサイトの「取組・参考事例検索」で、フリーワードごとの該当件数を調べました。条件を指定しない全事例898件のうち、「サバティカル」を含む事例は6件でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>フリーワード</th>
                  <th className={th}>該当件数</th>
                </tr>
              </thead>
              <tbody>
                {searchRows.map((r) => (
                  <tr key={r.word}>
                    <td className={td}>{r.word}</td>
                    <td className={td}>{r.hits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月12日）。働き方・休み方改善ポータルサイト「取組・参考事例検索」（https://work-holiday.mhlw.go.jp/case/）のフリーワード欄に各語を入力して検索した結果の件数です。同ポータルに事例を掲載した企業の件数であり、国内企業全体の導入状況を示すものではありません。同じ企業が年次の異なる事例集に複数回掲載されている場合は、それぞれ1件と数えられています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            「サバティカル」で該当した6件のうち、MSD株式会社は2件（2020年と2022年の事例集）でした。残りの企業を含め、個別の事例資料で確認できた制度の内容は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業（業種）</th>
                  <th className={th}>制度の名称</th>
                  <th className={th}>期間</th>
                  <th className={th}>有給・無給</th>
                  <th className={th}>対象・条件など</th>
                  <th className={th}>掲載資料</th>
                </tr>
              </thead>
              <tbody>
                {caseRows.map((r) => (
                  <tr key={r.company}>
                    <td className={td}>{r.company}</td>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.pay}</td>
                    <td className={td}>{r.cond}</td>
                    <td className={td}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月12日）。働き方・休み方改善ポータルサイトに掲載された各社の事例資料（PDF）の記載をもとに整理しました。いずれも事例集の掲載時点の内容です。企業名・制度の現在の内容は、各社の公式情報でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            事例を比べると、同じ「サバティカル休暇」でも、勤続10年以上を条件に2〜3か月（うち1か月は給与支給）とする制度、勤続3年ごとに約1か月を有給で付与する制度、勤続要件を設けず年40日まで無給で取得できる制度があり、設計は大きく異なります。名称だけで判断せず、期間・賃金・対象者を個別に確かめる必要があります。
          </p>
        </section>

        <section id="koumuin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国家公務員の自己啓発等休業</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            一般職の国家公務員には、国家公務員の自己啓発等休業に関する法律（平成19年法律第45号）にもとづく自己啓発等休業があります。同法第3条は、在職期間が2年以上の職員が請求した場合に、公務の運営に支障がないと認めるときは、大学等における修学のための休業は2年（人事院規則で定める場合は3年）、国際貢献活動のための休業は3年を超えない範囲で、任命権者が承認できると定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同法第5条は、休業中の職員は職員としての身分を保有するが職務に従事せず、休業期間中は給与を支給しないと定めています。人事院の令和7年度年次報告書も、この制度を「職員としての身分を保有しつつ、職務に従事しないことを認めることができる無給の休業制度」と説明しています。同報告書によると、令和8年7月から、国際連合ボランティア計画の要請に応じて参加する外国における活動が対象に加わりました。
          </p>
          <p className="text-slate-600 leading-relaxed">
            人事院の「仕事と家庭の両立支援関係制度の利用状況調査（令和5年度）」（令和7年1月公表）によると、令和5年度に新たに自己啓発等休業をした常勤職員は34人（男性19人、女性15人）で、休業事由別では大学等における修学が27人、国際貢献活動が7人、平均休業期間は1年11月でした。前回調査（令和3年度）は16人です。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職時に確かめる点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サバティカル休暇は会社ごとに内容が異なるため、求人票に「サバティカル休暇あり」と書かれていても、入社後に自分が使える制度かどうかは就業規則で確かめる必要があります。当サイトでは、上記の事例と法令をもとに、次の点を確認することをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>
              <span className="font-medium text-slate-700">有給か無給か、有給の範囲：</span>
              全期間有給、一部の期間のみ有給、無給の例があります。無給の場合は、休暇中の生活費と社会保険料の負担を見込む必要があります。
            </li>
            <li>
              <span className="font-medium text-slate-700">勤続要件：</span>
              「勤続10年以上」「勤続3年ごと」など、転職直後には使えない制度もあります。中途入社の場合に前職の勤続が通算されるかどうかも確認します。
            </li>
            <li>
              <span className="font-medium text-slate-700">期間と取り方：</span>
              連続取得のみか、分割・断続的な取得ができるか、何か月前までに申請が必要かを確認します。
            </li>
            <li>
              <span className="font-medium text-slate-700">用途の制限：</span>
              用途を問わない制度と、修学・留学など自己啓発に限る制度があります。副業への利用を認めた事例もあります。
            </li>
            <li>
              <span className="font-medium text-slate-700">役職・評価・退職金の扱い：</span>
              休暇中は役職を外れるとした事例があります。休暇期間を退職金の勤続年数や賞与・昇給の算定でどう扱うかは、退職金規程・賃金規程で確認します。
            </li>
            <li>
              <span className="font-medium text-slate-700">社会保険：</span>
              下記のとおり、無給の長期休暇では扱いが分かれる場合があります。
            </li>
            <li>
              <span className="font-medium text-slate-700">実際の取得実績：</span>
              制度があっても取得者が少ない場合があります。事例では、掲載時点の取得者を「5名」「延べ約40人」と公表している会社もありました。面接やオファー面談で取得実績を質問するのも一つの方法です。
            </li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mb-2">無給の休暇と社会保険</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本年金機構の「疑義照会回答（厚生年金保険 適用）」には、在籍したまま無報酬で看護学校に通う休職（在学期間3年間の予定）について、給与や休職手当等の支給が全くないのであれば被保険者資格を喪失させる取扱いが妥当とした回答や、事業所の指示による通学で保険料負担に労使が了承している場合でも、相当期間休職が続き給与が支給されないことから事実上の使用関係があると認めることは困難で、資格喪失となるとした回答が掲載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらは長期の無給休職の事例であり、1か月程度の休暇にそのまま当てはまるとは限りません。資格が続く場合は、無給の期間も保険料の負担が生じることがあります。資格を喪失する場合は、その期間の国民年金・国民健康保険への加入手続きが必要になります。休暇中の扱いは、事前に会社の人事担当者を通じて確認してください。退職後の健康保険の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">年次有給休暇の出勤率との関係</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第39条第10項は、年次有給休暇の出勤率の計算で「出勤したものとみなす」期間として、業務上の負傷・疾病による療養のための休業、育児休業、介護休業、産前産後の休業を挙げています。サバティカル休暇などの特別休暇はこの規定に含まれていないため、長期の休暇を取った年の出勤率の扱いを就業規則で確認しておくと安心です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">学び直しを目的とする長期休暇と国の助成金</h3>
          <p className="text-slate-600 leading-relaxed">
            厚生労働省の人材開発支援助成金（人への投資促進コース）には、所定労働日で30日以上の「長期教育訓練休暇」を取得できる制度を導入し実際に適用した事業主への助成があります（制度導入20万円。賃金助成は有給の休暇の場合のみで、中小企業は1人1時間あたり1,000円・最大1,600時間分）。同コースの長期教育訓練休暇制度は令和4年4月から令和9年3月までの期間限定の助成です。学び直しを目的とするサバティカル休暇を検討している会社では、この制度を利用している場合があります。リスキリング全般は<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリングとは</Link>をご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>法定の年次有給休暇・退職前の有給消化：<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">退職時の有給消化</Link></li>
            <li>休暇・残業の実態の調べ方：<Link href="/knowledge/work-life-balance/" className="text-blue-600 hover:underline">ワークライフバランス重視のIT転職</Link></li>
            <li>学び直しと公的支援：<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリングとは</Link></li>
            <li>退職して長期間離れた場合の説明：<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間（ブランク）の説明方法</Link></li>
            <li>内定先の制度の比べ方：<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月12日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省 働き方・休み方改善ポータルサイト「特別な休暇制度とは」：<a href="https://work-holiday.mhlw.go.jp/kyuukaseido/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/kyuukaseido/</a></li>
            <li>同「代表的な特別な休暇制度の例」：<a href="https://work-holiday.mhlw.go.jp/kyuukaseido/example.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/kyuukaseido/example.html</a></li>
            <li>厚生労働省 特別休暇制度パンフレット2025（PDF）：<a href="https://work-holiday.mhlw.go.jp/material/pdf/category4/kyuuka2025.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/material/pdf/category4/kyuuka2025.pdf</a></li>
            <li>同ポータル「取組・参考事例検索」：<a href="https://work-holiday.mhlw.go.jp/case/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/case/</a></li>
            <li>事例資料 ヤフー株式会社（PDF）：<a href="https://work-holiday.mhlw.go.jp/detail/0612.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/detail/0612.pdf</a></li>
            <li>事例資料 株式会社アトラエ（PDF）：<a href="https://work-holiday.mhlw.go.jp/detail/06180.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/detail/06180.pdf</a></li>
            <li>事例資料 ＭＳＤ株式会社（2020、PDF）：<a href="https://work-holiday.mhlw.go.jp/detail/06181.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/detail/06181.pdf</a></li>
            <li>事例資料 ＭＳＤ株式会社（2022、PDF）：<a href="https://work-holiday.mhlw.go.jp/detail/10044.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/detail/10044.pdf</a></li>
            <li>事例資料 オルガノン株式会社（PDF）：<a href="https://work-holiday.mhlw.go.jp/detail/06239.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/detail/06239.pdf</a></li>
            <li>事例資料 株式会社ツナグ・ソリューションズ（PDF）：<a href="https://work-holiday.mhlw.go.jp/detail/09028.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://work-holiday.mhlw.go.jp/detail/09028.pdf</a></li>
            <li>厚生労働省「令和7(2025)年就労条件総合調査 結果の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/index.html</a></li>
            <li>同 概況（PDF、第7表 特別休暇制度の有無、種類別企業割合）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf</a></li>
            <li>e-Stat 令和7年就労条件総合調査 第13-1表（CSV）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040389682&fileKind=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040389682&amp;fileKind=1</a></li>
            <li>e-Gov 法令API v2 労働基準法：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-12</a></li>
            <li>e-Gov 法令API v2 国家公務員の自己啓発等休業に関する法律：<a href="https://laws.e-gov.go.jp/api/2/law_data/419AC0000000045?asof=2026-12-12" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/419AC0000000045?asof=2026-12-12</a></li>
            <li>日本年金機構「疑義照会回答（厚生年金保険 適用）」（PDF）：<a href="https://www.nenkin.go.jp/service/seidozenpan/gigishokai.files/kounen_tekiyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/seidozenpan/gigishokai.files/kounen_tekiyou.pdf</a></li>
            <li>人事院「仕事と家庭の両立支援関係制度の利用状況調査（令和5年度）結果の概要」（PDF）：<a href="https://www.jinji.go.jp/content/000007960.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jinji.go.jp/content/000007960.pdf</a></li>
            <li>人事院「令和7年度 年次報告書」（PDF）：<a href="https://www.jinji.go.jp/content/000010709.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jinji.go.jp/content/000010709.pdf</a></li>
            <li>厚生労働省「人材開発支援助成金（教育訓練休暇等付与コース・人への投資促進コース）のご案内（詳細版）」（PDF）：<a href="https://www.mhlw.go.jp/content/11800000/001731970.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11800000/001731970.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職時の有給消化【時季変更権・買い取り・拒否への対処】", href: "/knowledge/paid-leave/" },
              { name: "ワークライフバランス重視のIT転職｜見極め方と残業実態の調べ方", href: "/knowledge/work-life-balance/" },
              { name: "リスキリングとは｜補助金で職種転換する30-40代の進め方", href: "/knowledge/reskilling/" },
              { name: "経歴の空白期間（ブランク）の説明方法【エンジニア転職】", href: "/knowledge/career-gap/" },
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
