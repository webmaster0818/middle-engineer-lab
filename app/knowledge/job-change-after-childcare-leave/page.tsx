import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "育休明けの転職｜給付金の返還・転職先での育休と時短・保育園の手続きを法令で整理【2026年】";
const DESCRIPTION =
  "育休明けの転職を制限する法律はなく、育児休業給付金は休業開始時に退職予定がなければ返還不要です。転職先で入社1年未満の方が労使協定で除外されうる制度、子の看護等休暇、保育園の届出の区ごとの違いを法令と厚生労働省資料で整理しました。";
const URL = "/knowledge/job-change-after-childcare-leave/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "timing", label: "育休明けすぐに転職してよいか" },
  { id: "kyufu", label: "育児休業給付金は返す必要があるか" },
  { id: "tenure", label: "入社からの期間別に使える制度（当サイト作成）" },
  { id: "kango", label: "子の看護等休暇は入社直後から使える（2025年4月改正）" },
  { id: "jitan", label: "転職先での短時間勤務と育児時短就業給付金" },
  { id: "hoiku", label: "保育園の継続利用と届出（自治体ごとの違い）" },
  { id: "stats", label: "統計で見る育休の取得と復職後の退職" },
  { id: "check", label: "内定前・入社前に確認しておく事項" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "育休明けすぐに転職しても法律上の問題はありますか？",
    a: "育休から復帰した後の退職や転職を禁止・制限する法律の規定はありません。期間の定めのない雇用であれば、民法第627条第1項により退職の申入れから2週間で雇用は終了します。ただし、育児休業給付金は職場復帰を前提とした給付のため、育休を始める時点ですでに退職を予定していた場合は支給対象になりません。",
  },
  {
    q: "育休明けに転職したら、育児休業給付金を返さなければなりませんか？",
    a: "厚生労働省の「Q&A～育児休業等給付～」は、育児休業給付の受給資格確認時点で退職が予定されていた場合を除き、それまで受給した育児休業給付を返金する必要はないとしています。復帰後に転職を決めた場合は、返還の対象にはなりません。",
  },
  {
    q: "転職先ですぐに育休や時短勤務を使えますか？",
    a: "会社が労使協定を結んでいれば、入社1年未満の方は育児休業・産後パパ育休・短時間勤務・所定外労働の制限の対象から除外されることがあります（育児・介護休業法第6条第1項第1号、第23条第1項第1号など）。労使協定がなければ入社直後から使えます。時間外労働の制限と深夜業の制限は、労使協定の有無にかかわらず、法律上入社1年未満の方は対象外です。転職先の就業規則と労使協定で確認する必要があります。",
  },
  {
    q: "子の看護等休暇は入社直後でも取れますか？",
    a: "取れます。2025年4月1日の改正で、労使協定により「継続雇用期間6か月未満」の労働者を除外できる仕組みが廃止されました。現行の第16条の3第2項は第6条第1項ただし書の第2号のみを準用しており、労使協定で除外できるのは週の所定労働日数が2日以下の労働者などに限られます。対象は小学校3年生修了までの子で、1年度に5日（子が2人以上の場合は10日）が上限です。",
  },
  {
    q: "転職すると保育園を退園になりますか？",
    a: "当サイトが確認した世田谷区・渋谷区・練馬区では、転職後に新しい勤務先の就労証明書などを届け出ることで在園を続ける手続きが案内されています。ただし扱いは自治体ごとに異なります。世田谷区は入園月中の転職を認めておらず、練馬区は育休から元の勤務先に復職しないまま入園（内定）月中に転職・退職した場合は原則退園としています。お住まいの市区町村の案内を必ず確認してください。",
  },
  {
    q: "転職先で次の子の育休を取った場合、育児休業給付金はもらえますか？",
    a: "育児休業給付金は、育休を開始した日前2年間に、賃金支払基礎日数が11日以上ある月が12か月以上あることが要件です（雇用保険法第61条の7）。この期間は前職の被保険者期間も通算されますが、転職の間に基本手当（失業保険）の受給資格を得た場合は、それ以前の期間は通算されません（同法第14条第2項第1号）。また、転職先が労使協定で入社1年未満の方の育休を除外している場合は、育休そのものを取れないことがあります。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：育児・介護休業法・同施行規則・労働基準法の条文（e-Gov法令API v2、asof=2026-12-13）から整理
const tenureRows: {
  seido: string;
  law: string;
  m0: string;
  m6: string;
  y1: string;
}[] = [
  {
    seido: "育児休業（1歳まで・延長を含む）",
    law: "育介法 第5条・第6条第1項",
    m0: "労使協定があれば除外されうる",
    m6: "労使協定があれば除外されうる",
    y1: "取得できる（申出から1年以内に雇用が終了することが明らかな方などは除外されうる）",
  },
  {
    seido: "産後パパ育休（出生時育児休業）",
    law: "育介法 第9条の2・第9条の3第2項",
    m0: "労使協定があれば除外されうる",
    m6: "労使協定があれば除外されうる",
    y1: "取得できる",
  },
  {
    seido: "子の看護等休暇（小学校3年生修了まで、年5日・2人以上は10日）",
    law: "育介法 第16条の2・第16条の3",
    m0: "取得できる（勤続期間による除外なし）",
    m6: "取得できる",
    y1: "取得できる",
  },
  {
    seido: "所定外労働の制限（残業免除、小学校就学前まで）",
    law: "育介法 第16条の8",
    m0: "労使協定があれば除外されうる",
    m6: "労使協定があれば除外されうる",
    y1: "請求できる",
  },
  {
    seido: "時間外労働の制限（月24時間・年150時間まで、小学校就学前まで）",
    law: "育介法 第17条",
    m0: "法律上の対象外",
    m6: "法律上の対象外",
    y1: "請求できる",
  },
  {
    seido: "深夜業の制限（午後10時〜午前5時、小学校就学前まで）",
    law: "育介法 第19条",
    m0: "法律上の対象外",
    m6: "法律上の対象外",
    y1: "請求できる（深夜に常態として保育できる同居の家族がいる場合などは除く）",
  },
  {
    seido: "短時間勤務（3歳未満）",
    law: "育介法 第23条第1項",
    m0: "労使協定があれば除外されうる",
    m6: "労使協定があれば除外されうる",
    y1: "利用できる（業務の性質上困難として労使協定で除外された場合は代替措置）",
  },
  {
    seido: "柔軟な働き方を実現するための措置（3歳〜小学校就学前、会社が2つ以上を用意）",
    law: "育介法 第23条の3",
    m0: "労使協定があれば除外されうる",
    m6: "労使協定があれば除外されうる",
    y1: "利用できる",
  },
  {
    seido: "年次有給休暇（法定の付与）",
    law: "労働基準法 第39条",
    m0: "法定の付与前（会社が入社時に付与する場合を除く）",
    m6: "6か月継続勤務・全労働日の8割以上出勤で10日",
    y1: "1年6か月以上で11日、以後勤続に応じて加算",
  },
];

// 自治体の公式ページ（2026年12月13日確認）
const hoikuRows: { city: string; tenshoku: string; taishoku: string; note: string }[] = [
  {
    city: "世田谷区",
    tenshoku: "在園している保育施設に「世帯状況等変更届」と就労証明書を提出",
    taishoku: "求職要件での在園期間は3か月。3か月以内に就労証明書を提出",
    note: "入園月中の転職は認めていない。勤務日数・時間が入園時より減らないよう注意を求めている",
  },
  {
    city: "渋谷区",
    tenshoku: "保育の変更届・家庭状況票・新しい就労先の就労証明書・前職の退職日がわかる書類を提出",
    taishoku: "退職日から2か月以内に就労を開始しない場合、退職日から3か月を経過する日の月末で退園",
    note: "退職日が月末の場合は期限の数え方に特例あり",
  },
  {
    city: "練馬区",
    tenshoku: "退職日から就労開始日まで1か月未満の転職は、転職後14日以内に認定変更届と就労（予定）証明書を提出",
    taishoku: "退職後14日以内に認定変更届を提出。求職事由の認定の有効期間は3か月",
    note: "育休から元の勤務先に復職しないまま入園（内定）月中に転職・退職した場合は原則退園",
  },
];

export default function JobChangeAfterChildcareLeavePage() {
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
          { name: "育休明けの転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          育休明けの転職｜給付金の返還・転職先での育休と時短・保育園の手続きを法令で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】育休明けに転職してよいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              育休から復帰した後の転職を制限する法律の規定はありません。育児休業給付金も、育休を始める時点で退職を予定していた場合を除き、返還する必要はありません。注意が必要なのは転職先での制度の扱いで、会社が労使協定を結んでいれば、入社1年未満の方は育休や短時間勤務の対象から除外されることがあります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・給付金：厚生労働省のQ&amp;Aは「受給資格確認時点で退職が予定されていた場合を除き」返金は不要としています</li>
              <li>・転職先の育休・短時間勤務・残業免除：入社1年未満は労使協定で除外されうる制度です（育児・介護休業法第6条・第16条の8・第23条）</li>
              <li>・時間外労働の制限・深夜業の制限：入社1年未満は法律上の対象外です（同法第17条・第19条）</li>
              <li>・子の看護等休暇：2025年4月から勤続期間による除外がなくなり、入社直後から取得できます</li>
              <li>・保育園：届出の期限や求職期間の扱いは自治体ごとに異なり、入園月中の転職を認めない区もあります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、育休から復帰した（または復帰予定の）エンジニアの方が転職を考える際に確認が必要な、育児休業給付金・転職先での育児関連制度・保育園の手続きの3点に絞って、e-Gov法令API（v2、2026年12月13日時点の現行条文）、厚生労働省の資料、自治体の公式ページをもとに整理しています。入社からの経過期間ごとにどの制度が使えるかは、当サイトで条文を当てはめて表にしました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          育休の取得実績が多い会社の探し方は<Link href="/purpose/childcare-leave/" className="text-blue-600 hover:underline">育休取得実績が豊富な企業へ転職</Link>で、時短勤務の制度がある求人の見極め方は<Link href="/purpose/short-hours/" className="text-blue-600 hover:underline">時短勤務ができる企業へ転職</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "e-Gov 法令API v2（asof=2026-12-13）：育児・介護休業法 第5条・第6条・第9条の2・第9条の3・第16条の2・第16条の3・第16条の8・第17条・第19条・第23条・第23条の3、同法施行規則 第8条・第36条・第73条の2、労働基準法 第39条、雇用保険法 第14条・第61条の7、子ども・子育て支援法施行規則 第1条の5",
            "厚生労働省「Q&A～育児休業等給付～」（Q11・Q12・Q50・Q51・Q61・Q73・Q93・Q94）",
            "厚生労働省 リーフレット「育児・介護休業法 改正ポイントのご案内」",
            "厚生労働省「令和７年度雇用均等基本調査」（令和8年7月31日公表）",
            "世田谷区・渋谷区・練馬区の保育施設在園中の手続きに関するページ",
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

        <section id="timing" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育休明けすぐに転職してよいか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児・介護休業法には、育休から復帰した労働者に一定期間の勤務を義務付ける規定はありません。期間の定めのない雇用であれば、民法第627条第1項により、労働者はいつでも解約の申入れができ、申入れの日から2週間を経過すると雇用は終了します。就業規則で1か月前の申出などを定めている会社もあるため、退職の時期は就業規則と合わせて確認してください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            法律上の制限がない一方で、育休明けの転職では次の3点で、在職を続ける場合と扱いが変わります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>育児休業給付金：育休を始める時点で退職を予定していた場合は支給対象外です（次の章）</li>
            <li>転職先の制度：入社1年未満の方は、労使協定や法律により育休・短時間勤務などの対象外となることがあります（「入社からの期間別に使える制度」の章）</li>
            <li>保育園：退職・転職の届出が必要で、期限や求職期間の扱いは自治体ごとに異なります（「保育園の継続利用と届出」の章）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            転職活動を始める時期の考え方は<Link href="/knowledge/best-timing/" className="text-blue-600 hover:underline">エンジニア転職のベストな時期</Link>をご覧ください。育休明けの場合は、上記の3点の期限から逆算して入社日を決めることが目安になります。
          </p>
        </section>

        <section id="kyufu" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">育児休業給付金は返す必要があるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「Q&amp;A～育児休業等給付～」は、育児休業期間中に退職した場合の返金について、次のように回答しています（Q51）。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-600 leading-relaxed mb-4">
            「育児休業給付の受給資格確認時点で退職が予定されていた場合を除き、それまで受給した育児休業給付を返金する必要はありません。」
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、同Q&amp;AのQ50は、育児休業給付は育児休業終了後の職場復帰を前提とした給付金であり、育児休業の当初からすでに退職を予定している場合は支給対象とならないとしています。ただし、受給資格確認後に退職することとなった場合は支給対象となり、支給対象期間中に退職した場合はその退職日まで支給対象となります（令和7年4月1日以後に退職した方の取扱い）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>退職を決めた時期</th>
                  <th className={th}>育児休業給付金の扱い</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>育休を始める時点（受給資格確認時点）ですでに退職を予定していた</td>
                  <td className={td}>支給対象外</td>
                </tr>
                <tr>
                  <td className={td}>育休中に退職することになった</td>
                  <td className={td}>退職日まで支給対象。受給済みの分の返金は不要</td>
                </tr>
                <tr>
                  <td className={td}>育休から復帰した後に転職を決めた</td>
                  <td className={td}>受給済みの分の返金は不要</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            厚生労働省「Q&amp;A～育児休業等給付～」Q50・Q51（2026年12月13日確認）をもとに当サイトで整理しました。個別の事情による支給の判断はハローワークが行います。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            参考として、育児休業給付金の額は、休業開始時賃金日額×支給日数×67％（育休開始から181日目以降は50％）です（雇用保険法第61条の7第6項、同Q&amp;A Q12）。Q12には、休業開始前6か月間の賃金が平均月額30万円程度の場合、180日目までは月額20.1万円程度、181日目以降は月額15万円程度という目安が示されています。
          </p>
        </section>

        <section id="tenure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社からの期間別に使える制度（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児・介護休業法の制度の多くは、「当該事業主に引き続き雇用された期間が一年に満たない労働者」を、会社と過半数労働組合（ない場合は過半数代表者）との書面による協定（労使協定）で対象外にできる仕組みになっています。一方で、時間外労働の制限と深夜業の制限は、労使協定がなくても法律の条文自体が入社1年未満の方を対象から外しています。当サイトでは、各条文の要件を入社からの経過期間に当てはめ、次の表にまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>制度</th>
                  <th className={th}>根拠条文</th>
                  <th className={th}>入社0〜6か月</th>
                  <th className={th}>6か月〜1年</th>
                  <th className={th}>1年以上</th>
                </tr>
              </thead>
              <tbody>
                {tenureRows.map((r) => (
                  <tr key={r.seido}>
                    <td className={td}>{r.seido}</td>
                    <td className={td}>{r.law}</td>
                    <td className={td}>{r.m0}</td>
                    <td className={td}>{r.m6}</td>
                    <td className={td}>{r.y1}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月13日）。e-Gov法令API v2で取得した2026年12月13日時点の育児・介護休業法（最終改正の施行日2026年10月1日）、同法施行規則、労働基準法の条文から、「引き続き雇用された期間が一年に満たない労働者」（育介法第6条第1項第1号、第16条の8第1項第1号、第17条第1項第1号、第19条第1項第1号、第23条第1項第1号、第23条の3第3項第1号）と「六箇月間継続勤務」（労働基準法第39条第1項）の要件を、申出・請求の時点での入社からの経過期間に当てはめて整理した目安です。「労使協定があれば除外されうる」は、労使協定がない会社では入社直後から利用できることを意味します。週の所定労働日数が2日以下の方など、勤続期間以外の理由による除外は表に含めていません。会社が法律を上回る制度を設けている場合は、その定めが適用されます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表のとおり、入社1年未満で影響を受けるかどうかは、転職先が労使協定を結んでいるかどうかで決まる制度が大半です。労使協定の有無と内容は求人票には書かれていないことが多いため、内定後の条件確認の場で就業規則（育児・介護休業規程）と合わせて確認する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、育児休業については、施行規則第8条により、入社期間にかかわらず、申出の日から1年（1歳6か月・2歳までの延長の申出は6か月）以内に雇用関係が終了することが明らかな方と、週の所定労働日数が2日以下の方も、労使協定で対象外にできるとされています。
          </p>
        </section>

        <section id="kango" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">子の看護等休暇は入社直後から使える（2025年4月改正）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            子どもの病気・けがの世話や予防接種・健康診断などに使う子の看護等休暇は、2025年4月1日施行の改正で、勤続期間による除外がなくなりました。厚生労働省のリーフレット「育児・介護休業法 改正ポイントのご案内」は、改正内容を次のとおり示しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>名称：子の看護休暇 → 子の看護等休暇</li>
            <li>対象となる子：小学校就学の始期に達するまで → 小学校3年生修了まで</li>
            <li>取得事由：病気・けが、予防接種・健康診断に、感染症に伴う学級閉鎖等、入園（入学）式・卒園式を追加</li>
            <li>労使協定で除外できる労働者：「週の所定労働日数が2日以下」「継続雇用期間6か月未満」→「継続雇用期間6か月未満」を撤廃</li>
            <li>取得できる日数：1年間に5日、子が2人以上の場合は10日（変更なし）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            現行の育児・介護休業法第16条の3第2項は、第6条第1項ただし書のうち第2号に係る部分だけを準用しており、同項第1号（入社1年未満）は準用していません。施行規則第36条も、除外できる労働者を第8条第2号の労働者（週の所定労働日数が著しく少ない方）としています。このため、入社した日から子の看護等休暇を申し出ることができ、会社は申出を拒めません（第16条の3第1項）。法律上は有給とする義務はないため、有給か無給かは転職先の就業規則で確認してください。
          </p>
        </section>

        <section id="jitan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先での短時間勤務と育児時短就業給付金</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            3歳未満の子を育てる方の短時間勤務（育児・介護休業法第23条）は、入社1年未満の方を労使協定で除外できる制度です。転職先で入社直後から時短勤務を希望する場合は、労使協定で除外されていないか、または会社が独自に入社直後から認めているかを確認する必要があります。最初から短時間正社員などの所定労働時間が短い雇用契約で入社する方法もあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2025年4月に創設された育児時短就業給付金は、2歳未満の子を養育するために週の所定労働時間を短縮して働く雇用保険の被保険者に支給されます。厚生労働省のQ&amp;A（Q94）は、転職先で育児時短就業を行う場合でも、1週間当たりの所定労働時間が転職前の事業所で育児時短就業を開始する前と比べて短いときは、給付金の対象になるとしています。ただし、転職によって被保険者期間に空白期間がある場合は、その間に基本手当等の受給資格決定を受けていないことが必要です（Q93）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            支給額は、支給対象月に支払われた賃金額が育児時短就業開始時賃金月額の90％以下の場合、支払われた賃金額の10％です（Q73）。転職前に被保険者でなかった期間が長い場合は、育児時短就業開始日前2年間に賃金支払基礎日数11日以上の完全月が12か月あるという要件を満たさないことがあるとされています（Q58・Q61）。
          </p>
        </section>

        <section id="hoiku" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保育園の継続利用と届出（自治体ごとの違い）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            認可保育所などを利用するための「保育の必要性」の事由は、子ども・子育て支援法施行規則第1条の5に定められています。就労については「一月において、四十八時間から六十四時間までの範囲内で月を単位に市町村が定める時間以上労働することを常態とすること」とされ、求職活動を継続的に行っていることも事由の一つです。転職そのものは保育の必要性を失わせるものではありませんが、届出の方法、退職から次の就職までに認められる期間、入園直後の転職の扱いは市町村が定めており、自治体ごとに異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、東京都内の3区の公式ページで、在園中に転職・退職する場合の扱いを確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区</th>
                  <th className={th}>転職したとき</th>
                  <th className={th}>退職して求職活動をするとき</th>
                  <th className={th}>入園直後の転職など</th>
                </tr>
              </thead>
              <tbody>
                {hoikuRows.map((r) => (
                  <tr key={r.city}>
                    <td className={td}>{r.city}</td>
                    <td className={td}>{r.tenshoku}</td>
                    <td className={td}>{r.taishoku}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月13日確認）。世田谷区「世帯状況に変更がある方へ」「在園時によくある質問」（いずれも最終更新日2026年10月16日）、渋谷区「入園後の就労状況・家庭状況などの変更について」（更新日2026年6月2日）、練馬区「就職・転職・求職活動について」の記載を要約しました。様式名・期限は各区の案内に従ってください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            3区に共通するのは、転職後に新しい勤務先の就労証明書を提出することと、退職後の求職期間が3か月程度に限られていることです。一方で、渋谷区は「退職日から2か月以内に就労を開始」しない場合に退園としており、同じ「3か月」でも就労開始の期限の数え方が異なります。また、世田谷区は勤務日数・時間が入園時より減らないよう注意を求めており、転職先で短時間勤務を選ぶ場合は、利用調整の指数に影響しないかを事前に確認しておくことが目安になります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            特に、育休明けの入園月中に転職する予定がある場合は注意が必要です。練馬区は、育児休業中は元の勤務先に復職するという条件で在園を認めているため、元の勤務先に復職しないまま入園（内定）月中に転職・退職をしたときは原則退園になるとしています。前職をいつ退職し、転職先にいつ入社するかは、お住まいの市区町村の保育担当窓口に事前に相談したうえで決めてください。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計で見る育休の取得と復職後の退職</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和７年度雇用均等基本調査」（令和8年7月31日公表、事業所調査）による育児休業取得者の割合と、育休終了後に復職予定だった方のうち退職した方の割合は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>女性</th>
                  <th className={th}>男性</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>育児休業取得者の割合（産業計）</td>
                  <td className={td}>88.3％</td>
                  <td className={td}>50.9％</td>
                </tr>
                <tr>
                  <td className={td}>育児休業取得者の割合（情報通信業）</td>
                  <td className={td}>82.6％</td>
                  <td className={td}>51.1％</td>
                </tr>
                <tr>
                  <td className={td}>育休終了後に退職した方の割合（産業計）</td>
                  <td className={td}>7.9％</td>
                  <td className={td}>1.9％</td>
                </tr>
                <tr>
                  <td className={td}>育休終了後に退職した方の割合（情報通信業）</td>
                  <td className={td}>3.7％</td>
                  <td className={td}>「-」（該当数値なし）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            厚生労働省「令和７年度雇用均等基本調査」事業所調査 統計表 第12表・第15表（2026年12月13日確認）。小数第2位を四捨五入しました。育児休業取得者の割合は、令和5年10月1日〜令和6年9月30日に出産した女性（男性は配偶者が出産した男性）のうち、令和7年10月1日までに育児休業（産後パパ育休を含む）を開始した方（申出をしている方を含む）の割合です。退職した方の割合は、令和6年4月1日〜令和7年3月31日に育児休業を終了し復職予定であった方のうち、実際には退職した方の割合です。育休終了後に退職した方には、転職した方以外も含まれます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            この調査は、育休明けに退職した方がその後転職したかどうかまでは集計していません。また、同調査では、3歳までの子の育児のための短時間勤務制度がある事業所の割合は74.0％でした。制度がある会社でも、入社1年未満の方を労使協定で除外しているかどうかは、この統計からは分かりません。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内定前・入社前に確認しておく事項</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの法令と自治体の扱いを踏まえ、当サイトでは、育休明けの転職で内定前後に確認しておく事項を次のように整理しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>転職先が、入社1年未満の方を育児休業・短時間勤務・所定外労働の制限の対象外とする労使協定を結んでいるか</li>
            <li>入社直後の所定労働時間・勤務日数が、保育園の入園時の条件（利用調整の指数）を下回らないか</li>
            <li>前職の退職日と転職先の入社日の間が、お住まいの自治体が認める期間（例：渋谷区は退職日から2か月以内に就労開始）に収まるか</li>
            <li>入園月中の転職・退職に当たらないか（世田谷区・練馬区などは扱いに制限あり）</li>
            <li>子の看護等休暇が有給か無給か、年次有給休暇が入社何か月後に付与されるか</li>
            <li>次の子の育休を予定している場合、育休開始時点で入社1年を超えるか、労使協定の対象外か</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            前職の年次有給休暇を退職前に消化する方法は<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">退職時の有給消化</Link>で、入社日と退職日の組み合わせによる社会保険の扱いは<Link href="/knowledge/probation-social-insurance/" className="text-blue-600 hover:underline">試用期間中の社会保険</Link>でご説明しています。企業の育休・復職の実績の確かめ方は<Link href="/knowledge/woman-engineer/" className="text-blue-600 hover:underline">女性エンジニアの転職</Link>もご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>育休実績の多い会社の探し方：<Link href="/purpose/childcare-leave/" className="text-blue-600 hover:underline">育休取得実績が豊富な企業へ転職</Link></li>
            <li>男性の育休取得率の見方：<Link href="/purpose/mens-childcare/" className="text-blue-600 hover:underline">男性育休が取りやすい企業へ転職</Link></li>
            <li>時短勤務ができる求人：<Link href="/purpose/short-hours/" className="text-blue-600 hover:underline">時短勤務ができる企業へ転職</Link></li>
            <li>産育休の実績・面接での確認方法：<Link href="/knowledge/woman-engineer/" className="text-blue-600 hover:underline">女性エンジニアの転職</Link></li>
            <li>転職時期の決め方：<Link href="/knowledge/best-timing/" className="text-blue-600 hover:underline">エンジニア転職のベストな時期</Link></li>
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
            <li>e-Gov 法令API v2 育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律（平成3年法律第76号）：<a href="https://laws.e-gov.go.jp/api/2/law_data/403AC0000000076?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/403AC0000000076?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 育児・介護休業法施行規則：<a href="https://laws.e-gov.go.jp/api/2/law_data/403M50002000025?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/403M50002000025?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 労働基準法：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000049?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 雇用保険法：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 子ども・子育て支援法施行規則：<a href="https://laws.e-gov.go.jp/api/2/law_data/426M60000002044?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/426M60000002044?asof=2026-12-13</a></li>
            <li>e-Gov 法令API 民法 第627条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=627" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=129AC0000000089;article=627</a></li>
            <li>厚生労働省「Q&amp;A～育児休業等給付～」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html</a></li>
            <li>厚生労働省「育児・介護休業法について」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000130583.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000130583.html</a></li>
            <li>厚生労働省 リーフレット「育児・介護休業法 改正ポイントのご案内」（PDF）：<a href="https://www.mhlw.go.jp/content/11900000/001259367.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11900000/001259367.pdf</a></li>
            <li>厚生労働省「令和７年度雇用均等基本調査」：<a href="https://www.mhlw.go.jp/toukei/list/71-r07.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/71-r07.html</a></li>
            <li>同 報道用発表資料（PDF）：<a href="https://www.mhlw.go.jp/toukei/list/dl/71-r07/05.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/71-r07/05.pdf</a></li>
            <li>同 事業所調査 統計表（Excel、第12表・第15表）：<a href="https://www.mhlw.go.jp/toukei/list/dl/71-r07/04.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/71-r07/04.xlsx</a></li>
            <li>同 事業所調査 結果概要（PDF）：<a href="https://www.mhlw.go.jp/toukei/list/dl/71-r07/02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/71-r07/02.pdf</a></li>
            <li>世田谷区「世帯状況に変更がある方へ」：<a href="https://www.city.setagaya.lg.jp/01044/1571.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.setagaya.lg.jp/01044/1571.html</a></li>
            <li>世田谷区「在園時によくある質問」：<a href="https://www.city.setagaya.lg.jp/01044/18376.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.setagaya.lg.jp/01044/18376.html</a></li>
            <li>渋谷区「入園後の就労状況・家庭状況などの変更について」：<a href="https://www.city.shibuya.tokyo.jp/kodomo/hoiku/zaienji-oshirase/nyuengo_henkou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.shibuya.tokyo.jp/kodomo/hoiku/zaienji-oshirase/nyuengo_henkou.html</a></li>
            <li>練馬区「就職・転職・求職活動について」：<a href="https://www.city.nerima.tokyo.jp/kosodatekyoiku/kodomo/hoiku/hoikuen/zaien/nyuuengo/kyusyokusanikukyu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.nerima.tokyo.jp/kosodatekyoiku/kodomo/hoiku/hoikuen/zaien/nyuuengo/kyusyokusanikukyu.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "育休取得実績が豊富な企業へ転職【くるみん認定の見極め】", href: "/purpose/childcare-leave/" },
              { name: "時短勤務ができる企業へ転職【制度と求人の見極め方2026】", href: "/purpose/short-hours/" },
              { name: "女性エンジニアの転職【30代40代・両立と企業の見極め方】", href: "/knowledge/woman-engineer/" },
              { name: "退職時の有給消化【時季変更権・買い取り・拒否への対処】", href: "/knowledge/paid-leave/" },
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
