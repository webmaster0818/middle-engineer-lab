import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "依願退職とは｜自己都合退職・辞職・合意退職・退職勧奨との違いと失業保険の給付制限を法令で整理【2026年】";
const DESCRIPTION =
  "依願退職とは、労働者の申し出による退職を指す慣用語で、法令上の定義はありません。辞職・合意退職・退職勧奨・解雇との違い、雇用保険の給付制限（原則1か月）や特定受給資格者との関係、退職金、公務員の「辞職」を法令と厚生労働省の資料で整理しました。";
const URL = "/knowledge/igan-taishoku/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "依願退職の意味と、法令上の定義がないこと" },
  { id: "egov", label: "法令の中で使われている言葉（当サイトのe-Gov検索集計）" },
  { id: "types", label: "労働契約の終わり方：辞職・合意退職・解雇の違い" },
  { id: "compare", label: "依願退職と関連用語の比較表（当サイト作成）" },
  { id: "withdraw", label: "退職願と退職届の違い、撤回できる時期" },
  { id: "koyou", label: "雇用保険の離職理由と給付制限" },
  { id: "kansho", label: "退職勧奨に応じた退職・希望退職への応募の扱い" },
  { id: "taishokukin", label: "退職金規程での扱い" },
  { id: "koumuin", label: "公務員の場合：国家公務員法・人事院規則の「辞職」" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "依願退職とは何ですか？",
    a: "労働者本人の申し出（願い出）によって退職することを指す言葉です。当サイトがe-Govの法令検索で確認した範囲では、「依願退職」という語を用いた法令は見つからず、法律上の定義はありません。法律上は、労働者からの一方的な退職の意思表示である「辞職」か、労働者の申込みを会社が承諾して成立する「合意退職」のいずれかとして扱われます。",
  },
  {
    q: "依願退職と自己都合退職は同じですか？",
    a: "多くの場合は重なりますが、同じ意味ではありません。依願退職は「誰が退職を申し出たか」に着目した言葉で、自己都合退職は主に雇用保険の離職理由として「本人の都合による退職か」に着目した言葉です。本人が申し出た退職でも、事業主から退職するよう勧奨を受けたことによる離職は、雇用保険では特定受給資格者に当たります（雇用保険法施行規則第36条第9号）。",
  },
  {
    q: "依願退職だと失業保険はいつからもらえますか？",
    a: "正当な理由のない自己都合退職として扱われた場合、7日間の待期期間の満了後、原則1か月の給付制限があります（退職日が令和7年4月1日以降の場合）。退職日から遡って5年間のうちに2回以上、正当な理由なく自己都合退職して受給資格決定を受けている場合は3か月です。体力の不足や家族の介護など正当な理由があると認められた場合は特定理由離職者となり、給付制限はかかりません。",
  },
  {
    q: "退職願を出した後に撤回できますか？",
    a: "厚生労働省の解説では、退職願が合意退職の申込みであれば、会社が承諾するまでは撤回できるとされています。一方、会社の承諾の有無にかかわらず退職する一方的な意思表示（辞職）であれば、会社に到達した時点で効力が生じ、撤回できなくなります。辞職か合意退職の申込みか区別がつかない場合は、合意退職の申込みと考えられるとされています。",
  },
  {
    q: "会社が退職を承認してくれない場合はどうなりますか？",
    a: "期間の定めのない雇用であれば、民法第627条第1項により、労働者はいつでも解約の申入れができ、申入れの日から2週間を経過すると雇用は終了します。厚生労働省のモデル就業規則の解説も、会社の承認がなくても申出の日から原則として14日を経過したときは退職となると説明しています。期間の定めのある雇用では、やむを得ない事由がある場合に直ちに解除できるとされています（民法第628条）。",
  },
  {
    q: "公務員の依願退職は法令上どう呼ばれますか？",
    a: "国家公務員の場合、人事院規則8―12（職員の任免）第4条第11号で「辞職」を「職員がその意により退職することをいう」と定めています。同規則第51条により、職員から書面で辞職の申出があったときは、任命権者は特に支障のない限りこれを承認するものとされています。人事異動通知書には「辞職を承認する」と記入します。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト集計：e-Gov 法令API v2 キーワード検索（2026年12月10日実行）
const egovRows: { word: string; laws: string; hits: string; note: string }[] = [
  { word: "依願退職", laws: "0", hits: "0", note: "「依願」「依願免職」も0件" },
  { word: "合意退職", laws: "0", hits: "0", note: "「合意解約」は漁業法施行法の1法令のみ" },
  { word: "任意退職", laws: "0", hits: "0", note: "" },
  { word: "会社都合", laws: "0", hits: "0", note: "" },
  { word: "退職願", laws: "0", hits: "0", note: "「退職届」は共済組合関係の3法令（7か所）" },
  { word: "自己都合退職", laws: "1", hits: "1", note: "私立学校教職員共済法施行規則" },
  { word: "退職勧奨", laws: "1", hits: "3", note: "内閣官房令の附則（旧省令の廃止規定）" },
  { word: "自己の都合によつて退職", laws: "1", hits: "2", note: "雇用保険法（第33条など）" },
  { word: "辞職", laws: "21", hits: "45", note: "人事院規則8―12、地方自治法、国会法など" },
  { word: "解約の申入れ", laws: "28", hits: "77", note: "民法第627条など" },
];

// 当サイト作成：法令・厚生労働省資料から整理（2026年12月10日確認）
const compareRows: {
  kind: string;
  who: string;
  consent: string;
  withdraw: string;
  koyou: string;
  seigen: string;
}[] = [
  {
    kind: "辞職（一方的な退職の申入れ。退職届の提出など）",
    who: "労働者",
    consent: "不要。期間の定めのない雇用は申入れから2週間で終了（民法627条1項）",
    withdraw: "会社に到達した後は一方的に撤回できない",
    koyou: "正当な理由のない自己都合退職。正当な理由があれば特定理由離職者",
    seigen: "正当な理由がなければ待期7日の後に原則1か月（5年以内に2回以上は3か月）。正当な理由があればなし",
  },
  {
    kind: "合意退職（労働者からの申込み。退職願の提出など）",
    who: "労働者",
    consent: "必要。会社の承諾で成立（民法522条）",
    withdraw: "会社が承諾するまでは撤回できる",
    koyou: "同上（本人の都合による退職であれば自己都合退職）",
    seigen: "同上",
  },
  {
    kind: "退職勧奨に応じた退職",
    who: "会社が退職を勧め、労働者が応じる",
    consent: "労働者の同意が必要（応じるかどうかは労働者の自由）",
    withdraw: "法令に明文なし。合意の成立前後で異なるため個別に確認",
    koyou: "特定受給資格者（施行規則36条9号）。恒常的な早期退職優遇制度への応募は除く",
    seigen: "給付制限の対象外（雇用保険法33条1項の対象に当たらない）",
  },
  {
    kind: "希望退職の募集への応募（企業整備による人員整理など）",
    who: "会社が募集し、労働者が応募",
    consent: "会社の募集条件による",
    withdraw: "法令に明文なし。募集条件で確認",
    koyou: "特定理由離職者（退職勧奨に当たらないもの）",
    seigen: "なし（ハローワークの範囲では「正当な理由のある自己都合」に分類）",
  },
  {
    kind: "解雇",
    who: "会社",
    consent: "労働者の同意は不要。少なくとも30日前の予告または予告手当（労働基準法20条）",
    withdraw: "（労働者からの撤回の問題は生じません）",
    koyou: "特定受給資格者（自己の責めに帰すべき重大な理由による解雇を除く）",
    seigen: "なし。重責解雇の場合は3か月",
  },
];

// 雇用保険法第22条・第23条（2026年12月10日確認）。30代・40代の例
const daysRows: { age: string; period: string; ippan: string; tokutei: string }[] = [
  { age: "35歳以上45歳未満", period: "5年以上10年未満", ippan: "90日", tokutei: "180日" },
  { age: "35歳以上45歳未満", period: "10年以上20年未満", ippan: "120日", tokutei: "240日" },
  { age: "45歳以上60歳未満", period: "5年以上10年未満", ippan: "90日", tokutei: "240日" },
  { age: "45歳以上60歳未満", period: "10年以上20年未満", ippan: "120日", tokutei: "270日" },
  { age: "45歳以上60歳未満", period: "20年以上", ippan: "150日", tokutei: "330日" },
];

export default function IganTaishokuPage() {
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
          { name: "依願退職とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          依願退職とは｜自己都合退職・辞職・合意退職・退職勧奨との違いと失業保険の給付制限を法令で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月10日 | 公式資料の確認日: 2026年12月10日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】依願退職とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              依願退職とは、労働者本人の申し出（願い出）によって退職することを指す言葉です。法令上の定義はなく、法律上は、労働者からの一方的な退職の意思表示である「辞職」か、労働者の申込みを会社が承諾して成立する「合意退職」として扱われます。雇用保険では、正当な理由のない自己都合退職であれば、待期7日間の後に原則1か月の給付制限がかかります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトがe-Govの法令検索で調べた範囲では、「依願退職」「合意退職」「会社都合」を用いた法令は0件でした</li>
              <li>・期間の定めのない雇用は、会社の承認がなくても申入れから2週間で終了します（民法第627条第1項）</li>
              <li>・退職願（合意退職の申込み）は会社が承諾するまで撤回でき、退職届（辞職）は会社に届いた時点で撤回できなくなります（厚生労働省の解説）</li>
              <li>・本人が申し出た退職でも、退職勧奨による離職は特定受給資格者となり、給付制限はかかりません</li>
              <li>・国家公務員では、人事院規則で「辞職」を「職員がその意により退職すること」と定めています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「依願退職」は、退職の手続きや離職票、公務員の人事異動の場面で目にすることの多い言葉です。本記事では、言葉の意味と、民法・労働基準法・雇用保険法・国家公務員法などの制度上の扱いに絞って、e-Gov法令API、厚生労働省、ハローワーク、人事院の公式情報をもとに整理しています。法令内でどの言葉が使われているかは、当サイトがe-Govのキーワード検索で集計しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          退職の切り出し方や退職届の書式は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link>で、基本手当の受給手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月10日"
          sources={[
            "e-Gov 法令API：民法 第97条・第522条・第627条・第628条、労働基準法 第20条・第22条・第89条、雇用保険法 第6条・第13条・第22条・第23条・第33条、雇用保険法施行規則 第19条の2・第36条、国家公務員法 第61条・第77条、人事院規則8―12、国家公務員退職手当法 第3条",
            "e-Gov 法令API v2 キーワード検索（当サイト集計）",
            "厚生労働省 モデル就業規則（令和7年12月）、確かめよう労働条件、スタートアップ労働条件 Q&A、給付制限の解除に関するページ",
            "ハローワークインターネットサービス 特定受給資格者及び特定理由離職者の範囲の概要・基本手当について",
            "人事院「人事異動通知書の様式及び記載事項等について」、国土交通省 人事異動（令和6年4月1日付）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">依願退職の意味と、法令上の定義がないこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            依願退職は、文字どおり「願いに依（よ）る退職」で、会社や役所から求められたのではなく、本人の申し出によって退職することを指します。会社から一方的に労働契約を終了させる「解雇」や、定年・契約期間満了による退職と区別するために使われる言葉です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、「依願退職」は法令で定義された用語ではありません。当サイトがe-Gov法令APIのキーワード検索で確認した範囲では、「依願退職」「依願」という語を含む法令は見つかりませんでした（次の章で詳しくご説明します）。厚生労働省のモデル就業規則（令和7年12月）も、退職の条文では「退職を願い出て会社が承認したとき、又は退職願を提出して　日を経過したとき」と表現しており、「依願退職」という語は使っていません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            そのため、「依願退職」と書かれていても、それだけで法律上の扱いが決まるわけではありません。法律上は、後述する「辞職」か「合意退職」のどちらに当たるか、雇用保険では離職に至った理由が何か、退職金では会社の退職金規程がどう定めているかによって、扱いが決まります。
          </p>
        </section>

        <section id="egov" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令の中で使われている言葉（当サイトのe-Gov検索集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、デジタル庁が提供するe-Gov法令API（v2）のキーワード検索で、退職に関する言葉が現行の法令（法律・政令・府省令・規則など）の中に何か所あるかを調べました。日常的に使われる「依願退職」「合意退職」「会社都合」は0件で、法令では「辞職」「解約の申入れ」「自己の都合によつて退職」といった表現が使われています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>検索した語</th>
                  <th className={th}>該当した法令数</th>
                  <th className={th}>該当した文の数</th>
                  <th className={th}>主な該当法令・備考</th>
                </tr>
              </thead>
              <tbody>
                {egovRows.map((r) => (
                  <tr key={r.word}>
                    <td className={td}>{r.word}</td>
                    <td className={td}>{r.laws}</td>
                    <td className={td}>{r.hits}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月10日）。e-Gov法令API v2 のキーワード検索（https://laws.e-gov.go.jp/api/2/keyword）に各語を指定して実行した結果です。該当した文の数はAPIが返した sentence_count です。法令の条文中の文字列を検索した結果であり、通達・告示の一部や行政機関の案内文は含みません。法令の改正により件数は変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            雇用保険法第33条は、給付制限の対象を「正当な理由がなく自己の都合によつて退職した場合」と定めています。「自己都合退職」という4文字の語は、雇用保険法ではなく、私立学校教職員共済法施行規則の1か所にだけ現れます。このように、日常的な言葉と法令の言葉は一致しないため、制度上の扱いは法令の表現に沿って確かめる必要があります。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働契約の終わり方：辞職・合意退職・解雇の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「スタートアップ労働条件」のQ&amp;Aは、労働契約の終了原因として、解雇、辞職、合意退職、定年、休職期間満了等就業規則に定めた自動退職、労働者の死亡、会社の消滅を挙げています。依願退職に関係するのは、このうち辞職と合意退職です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">辞職（任意退職）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            辞職は、労働者からの一方的な意思表示によって労働契約を終了させることです。民法第627条第1項は「当事者が雇用の期間を定めなかったときは、各当事者は、いつでも解約の申入れをすることができる。この場合において、雇用は、解約の申入れの日から二週間を経過することによって終了する」と定めています。同Q&amp;Aは、令和2年4月1日施行の民法改正により、労働者からの辞職の予告期間は月給制や年俸制であっても一律2週間になったと説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">合意退職（合意解約）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            合意退職は、労働者と使用者が合意して労働契約を終了させることです。労働者が申し込んで会社が承諾する場合と、会社が申し込んで労働者が承諾する場合があります。民法第522条第1項は、契約は申込みに対して相手方が承諾をしたときに成立すると定めており、合意退職も会社の承諾によって成立します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">解雇</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            解雇は、使用者からの一方的な意思表示で労働契約を終了させるものです。労働基準法第20条は、使用者が労働者を解雇しようとする場合、少なくとも30日前に予告するか、30日分以上の平均賃金を支払わなければならないと定めています。依願退職とは、退職を申し出た人が異なります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">期間の定めのある雇用（有期契約）の場合</h3>
          <p className="text-slate-600 leading-relaxed">
            民法第627条は期間の定めのない雇用についての規定です。期間の定めのある雇用については、民法第628条が「やむを得ない事由があるときは、各当事者は、直ちに契約の解除をすることができる」と定め、その事由が当事者の一方の過失によって生じたものであるときは、相手方に対して損害賠償の責任を負うとしています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">依願退職と関連用語の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            依願退職は、下の表の上の2行（辞職・合意退職）のいずれかに当たるのが通常です。退職勧奨に応じた退職は、本人が退職の意思を示していても、雇用保険では扱いが異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>申し出る人</th>
                  <th className={th}>相手方の承諾</th>
                  <th className={th}>撤回</th>
                  <th className={th}>雇用保険の離職理由</th>
                  <th className={th}>給付制限</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.consent}</td>
                    <td className={td}>{r.withdraw}</td>
                    <td className={td}>{r.koyou}</td>
                    <td className={td}>{r.seigen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月10日）。民法第522条・第627条、労働基準法第20条、雇用保険法第33条、雇用保険法施行規則第19条の2・第36条、ハローワーク「特定受給資格者及び特定理由離職者の範囲の概要」、厚生労働省「確かめよう労働条件」「スタートアップ労働条件」Q&amp;A、同省「令和７年４月以降に教育訓練等を受ける場合、給付制限が解除され、基本手当を受給できます」の記載をもとに整理しました。実際の離職理由はハローワークが個別の事情をもとに判断します。
          </p>
        </section>

        <section id="withdraw" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職願と退職届の違い、撤回できる時期</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「スタートアップ労働条件」のQ&amp;Aは、「退職願」には、退職を承認してほしいという意思表示（合意退職の申込み）と、使用者の承諾の有無にかかわらず退職するという一方的な意思表示（辞職）の2つの可能性があり、後者は「退職届」という名称であることが多いものの、両者が厳密に区別されずに使われることもあると説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>辞職の場合：意思表示が会社に到達した時点で効力が生じ（民法第97条第1項）、その段階で撤回できなくなります</li>
            <li>合意退職の申込みの場合：会社の承諾の意思表示が到達するまでは撤回できます。直属の上司に提出しても、承諾の権限を持つ人に届くまでは撤回が可能とされています</li>
            <li>区別がつかない場合：辞職は労働契約の終了という重大な効力を持つため、合意退職の申込みと考えられるとされています</li>
            <li>上記の時期を過ぎても、会社が撤回を認めれば撤回できます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、厚生労働省の「確かめよう労働条件」は、退職時期などが争いになった場合には、文書の表題だけでなく、記載内容や当事者の言動などから判断されると説明しています。そのうえで、確実に一定の期日に退職したい場合は、合意退職の申込みと解釈されない表現で退職の意思を明確に記載した「退職届」を提出することが無難であるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            就業規則で民法の2週間を超える予告期間を定めている会社もあります。同Q&amp;Aは、就業規則等で合意退職の申込み期限として2週間を超える期間を定めることは可能でも、民法第627条第1項に基づく辞職の予告期間には影響せず、2週間の予告期間を置いた辞職は可能であるとしています。退職届の書き方と提出の時期は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link>と<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link>をご覧ください。
          </p>
        </section>

        <section id="koyou" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用保険の離職理由と給付制限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険では、「依願退職」という区分はありません。基本手当の扱いは、離職理由が次のどれに当たるかで決まります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">正当な理由のない自己都合退職（給付制限あり）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第33条第1項は、被保険者が「自己の責めに帰すべき重大な理由によつて解雇され、又は正当な理由がなく自己の都合によつて退職した場合」には、待期期間の満了後1か月以上3か月以内の間で公共職業安定所長の定める期間は基本手当を支給しないと定めています。厚生労働省は、退職日が令和7年4月1日以降である場合は原則1か月（同年3月31日以前は原則2か月）、退職日から遡って5年間のうちに2回以上正当な理由なく自己都合退職し受給資格決定を受けた場合は3か月、重責解雇の場合は3か月と案内しています。令和7年4月以降は、教育訓練等を受けた場合に給付制限が解除される制度もあります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">正当な理由のある自己都合退職（特定理由離職者・給付制限なし）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第19条の2第2号は、法第33条第1項の「正当な理由」により離職した者を特定理由離職者としています。ハローワークは、体力の不足・心身の障害・疾病などによる離職、父母の扶養や親族の看護など家庭の事情の急変による離職、配偶者等との別居生活の継続が困難になったことによる離職、結婚に伴う住所の変更などで通勤が困難になったことによる離職などを例示しています。本人が申し出た退職でもこれらに当たれば、給付制限はかかりません。また、特定理由離職者は、離職の日以前1年間に被保険者期間が通算6か月以上あれば受給資格を得られます（雇用保険法第13条第2項）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">特定受給資格者（倒産・解雇・退職勧奨など）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第23条第2項と同法施行規則第36条は、倒産・事業所の廃止などのほか、解雇（重責解雇を除く）、労働条件の著しい相違、賃金の不払い、長時間の時間外労働、ハラスメント、事業主からの退職勧奨などによる離職を特定受給資格者としています。特定受給資格者は給付制限の対象外で、年齢と算定基礎期間によっては所定給付日数が長くなります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>離職時の年齢</th>
                  <th className={th}>算定基礎期間</th>
                  <th className={th}>自己都合退職など（一般の受給資格者）</th>
                  <th className={th}>特定受給資格者</th>
                </tr>
              </thead>
              <tbody>
                {daysRows.map((r) => (
                  <tr key={r.age + r.period}>
                    <td className={td}>{r.age}</td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.ippan}</td>
                    <td className={td}>{r.tokutei}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            雇用保険法第22条第1項・第23条第1項（e-Gov法令API、2026年12月10日確認）から30代・40代に関係する行を当サイトで抜き出しました。就職困難者の日数は除いています。ハローワークによると、特定理由離職者のうち「範囲の1」（有期契約の更新を希望したのに更新されなかった方）は、離職の日が令和9年3月31日までの場合に限り、所定給付日数が特定受給資格者と同様になります。正当な理由のある自己都合退職の方の所定給付日数は、一般の受給資格者と同じ日数です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトで条文を比べると、たとえば40歳で同じ会社に12年勤めた方は、自己都合退職であれば120日、特定受給資格者であれば240日となり、所定給付日数に2倍の差があります。会社が離職票に「依願退職」と記載していても、雇用保険法第33条第2項により正当な理由の有無は公共職業安定所長が認定します。退職勧奨を受けた経緯などがある場合は、ハローワークで事情を申し出て判断を受けてください。離職票が届かない場合の対応は<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないとき</Link>で、退職の事由を記載した証明書（労働基準法第22条）は<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link>でご説明しています。
          </p>
        </section>

        <section id="kansho" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職勧奨に応じた退職・希望退職への応募の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職勧奨は、会社が労働者に対して退職を勧めることです。厚生労働省の「確かめよう労働条件」は、勧めに応じて退職することも、拒否して勤め続けることも、労働者が自由に選択できると説明しています。また、退職勧奨の手段・方法は社会通念上相当と認められる範囲に限られ、これを超えた退職を強要するような行為は違法とされるため、執拗な勧奨を受けた場合は都道府県労働局の総合労働相談コーナーなどに相談するよう案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            勧奨に応じて本人が退職願を出した場合でも、雇用保険では、ハローワークが「事業主から直接若しくは間接に退職するよう勧奨を受けたことにより離職した者」を特定受給資格者としています。ただし、従来から恒常的に設けられている「早期退職優遇制度」等に応募して離職した場合は、これに該当しないとされています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            一方、退職勧奨に当たらない「企業整備による人員整理等で希望退職者の募集に応じて離職した者等」は、特定理由離職者の範囲に含まれています。同じ「会社が退職者を募る」場面でも、勧奨か、恒常的な早期退職優遇制度か、人員整理のための希望退職募集かによって区分が分かれます。
          </p>
        </section>

        <section id="taishokukin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職金規程での扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            民間企業の退職金は、法律で支給が義務付けられたものではありません。労働基準法第89条第3号の2は、退職手当の定めをする場合には、適用される労働者の範囲、退職手当の決定・計算・支払の方法、支払の時期を就業規則に記載しなければならないと定めています。厚生労働省のモデル就業規則の解説も、退職金制度は必ず設けなければならないものではないとし、不支給事由や減額事由を設ける場合は就業規則に明記する必要があるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            モデル就業規則（令和7年12月）の退職金の規程例（第54条・第55条）は、退職または解雇の時の基本給に勤続年数に応じた支給率を掛ける方式で、自己都合退職と会社都合退職で支給率を分ける例は示していません。実際の会社では、自己都合退職の場合に支給率を下げる規程を設けている例もあるため、依願退職で退職金がどう計算されるかは、勤務先の退職金規程（就業規則）で確認する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            参考として、国家公務員の退職手当では、国家公務員退職手当法第3条第2項が、傷病や死亡によらずその者の都合により退職した者等（自己都合等退職者）の基本額について、勤続期間1年以上10年以下は100分の60、11年以上15年以下は100分の80、16年以上19年以下は100分の90を乗じると定めています。退職金にかかる税金と、確定拠出年金の移換手続きは<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">転職すると退職金はどうなる？</Link>でご説明しています。
          </p>
        </section>

        <section id="koumuin" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公務員の場合：国家公務員法・人事院規則の「辞職」</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国家公務員法第61条は「職員の休職、復職、退職及び免職は、任命権者が、この法律及び人事院規則に従い、これを行う」と定め、同法第77条は職員の離職に関する規定はこの法律及び人事院規則で定めるとしています。これを受けた人事院規則8―12（職員の任免）は、第4条で用語を次のように定めています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>退職：失職の場合及び懲戒免職の場合を除いて、職員が離職すること（第9号）</li>
            <li>免職：職員をその意に反して退職させること（第10号）</li>
            <li>辞職：職員がその意により退職すること（第11号）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同規則第51条は「任命権者は、職員から書面をもって辞職の申出があったときは、特に支障のない限り、これを承認するものとする」と定めています。人事院の「人事異動通知書の様式及び記載事項等について」では、辞職を承認する場合は通知書に「辞職を承認する」と記入するとされています。国家公務員の場合、一般に「依願退職」と呼ばれるものは、法令上はこの「辞職」に当たります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで国土交通省が公表している人事異動（令和6年4月1日付、第10の2号）のPDFを確認したところ、「辞職」は40か所（「即日辞職」など）に記載がある一方、「依願」の記載は0か所でした。官公庁の発令でも、法令上の用語である「辞職」が使われています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、雇用保険法第6条第6号は、国・都道府県・市町村などの事業に雇用される者のうち、離職した場合に他の法令等に基づいて支給を受けるべき諸給与の内容が求職者給付等の内容を超えると認められる者を、雇用保険の適用除外としています。公務員から民間企業へ転職する方の失業時の給付は、民間の雇用保険とは仕組みが異なるため、所属の人事担当部署でご確認ください。地方公務員の辞職は、各地方公共団体の条例・規則に従います。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職の切り出し方・退職届の書式：<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link></li>
            <li>退職理由の伝え方：<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方（面接・退職時）</Link></li>
            <li>基本手当の受給要件・手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>退職の事由を記載した証明書：<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link></li>
            <li>離職票が届かない場合：<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないとき</Link></li>
            <li>退職金の税金・企業型DC：<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">転職すると退職金はどうなる？</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月10日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API 民法 第627条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=627" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=627</a></li>
            <li>e-Gov 法令API 民法 第628条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=628" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=628</a></li>
            <li>e-Gov 法令API 民法 第522条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=522" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=522</a></li>
            <li>e-Gov 法令API 民法 第97条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=97" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=97</a></li>
            <li>e-Gov 法令API 労働基準法 第20条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=20" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=20</a></li>
            <li>e-Gov 法令API 労働基準法 第22条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=22" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=22</a></li>
            <li>e-Gov 法令API 労働基準法 第89条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=89" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=89</a></li>
            <li>e-Gov 法令API 雇用保険法 第6条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=6</a></li>
            <li>e-Gov 法令API 雇用保険法 第13条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=13</a></li>
            <li>e-Gov 法令API 雇用保険法 第22条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=22" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=22</a></li>
            <li>e-Gov 法令API 雇用保険法 第23条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=23" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=23</a></li>
            <li>e-Gov 法令API 雇用保険法 第33条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=33" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=349AC0000000116;article=33</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第19条の2：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=19_2" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=19_2</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第36条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=36" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=36</a></li>
            <li>e-Gov 法令API 国家公務員法 第61条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000120;article=61" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000120;article=61</a></li>
            <li>e-Gov 法令API 国家公務員法 第77条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000120;article=77" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000120;article=77</a></li>
            <li>e-Gov 法令API 人事院規則8―12（職員の任免）：<a href="https://laws.e-gov.go.jp/api/1/lawdata/421RJNJ08012007" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/lawdata/421RJNJ08012007</a></li>
            <li>e-Gov 法令API 国家公務員退職手当法：<a href="https://laws.e-gov.go.jp/api/1/lawdata/328AC1000000182" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/lawdata/328AC1000000182</a></li>
            <li>e-Gov 法令API v2 キーワード検索（例：依願退職）：<a href="https://laws.e-gov.go.jp/api/2/keyword?keyword=%E4%BE%9D%E9%A1%98%E9%80%80%E8%81%B7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword?keyword=%E4%BE%9D%E9%A1%98%E9%80%80%E8%81%B7</a></li>
            <li>厚生労働省「モデル就業規則について」（令和7年12月）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html</a></li>
            <li>厚生労働省 モデル就業規則 全体版（PDF）：<a href="https://www.mhlw.go.jp/content/001620507.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001620507.pdf</a></li>
            <li>厚生労働省「令和７年４月以降に教育訓練等を受ける場合、給付制限が解除され、基本手当を受給できます」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html</a></li>
            <li>厚生労働省 確かめよう労働条件「退職、解雇、雇止めなど」：<a href="https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html</a></li>
            <li>厚生労働省 スタートアップ労働条件 Q&amp;A「解雇と合意退職・辞職の違いについて教えてください。」：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q7.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q7.html</a></li>
            <li>厚生労働省 スタートアップ労働条件 Q&amp;A「退職願を出した労働者がこれを撤回したいと言ってきた場合、撤回を認めなければならないのですか。」：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q9.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q9.html</a></li>
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
            <li>ハローワークインターネットサービス「基本手当について」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html</a></li>
            <li>人事院「人事異動通知書の様式及び記載事項等について」（昭和27年6月1日 13―799）：<a href="https://www.jinji.go.jp/seisaku/kisoku/tsuuchi/08_ninmen/0803000_S27_13-799.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jinji.go.jp/seisaku/kisoku/tsuuchi/08_ninmen/0803000_S27_13-799.html</a></li>
            <li>国土交通省 人事異動（令和6年4月1日付、第10の2号、PDF）：<a href="https://www.mlit.go.jp/about/content/001734984.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/about/content/001734984.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの退職の伝え方【切り出し方・引き止め対応・引き継ぎ】", href: "/knowledge/resignation/" },
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "退職証明書とは｜記載事項・請求期限・離職票との違い", href: "/knowledge/taishoku-shomeisho/" },
              { name: "転職すると退職金はどうなる？退職所得控除・企業型DC移換", href: "/knowledge/retirement-allowance/" },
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
