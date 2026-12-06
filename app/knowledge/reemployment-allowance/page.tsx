import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "再就職手当の条件は？支給要件8項目と支給額の計算例（所定給付日数90・120・150日）【2026年】";
const DESCRIPTION =
  "再就職手当の支給要件8項目を厚生労働省・ハローワークの資料で確認し、支給額の計算方法を整理しました。支給率は残日数が3分の2以上で70％、3分の1以上で60％です。所定給付日数90・120・150日の計算例、申請期限、就業促進定着手当との違いも掲載しています。";
const URL = "/knowledge/reemployment-allowance/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "requirements", label: "再就職手当の支給要件（8項目）" },
  { id: "amount", label: "支給額の計算方法と基本手当日額の上限" },
  { id: "examples", label: "当サイトの計算例（所定給付日数90・120・150日）" },
  { id: "restriction", label: "自己都合退職（給付制限1か月）の場合の注意点" },
  { id: "procedure", label: "申請の手続きと期限" },
  { id: "compare", label: "就業促進定着手当・就業手当との違い" },
  { id: "law", label: "根拠となる法律（雇用保険法第56条の3）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "再就職手当の条件を簡単に教えてください。",
    a: "厚生労働省のQ&Aでは、8つの要件をすべて満たすことが必要とされています。主なものは、就職日の前日までの失業の認定を受けた後の基本手当の支給残日数が所定給付日数の3分の1以上あること、待期（7日間）の満了後の就職であること、1年を超えて勤務することが確実であること、離職前の事業主（密接な関係にある事業主を含む）への再就職でないこと、受給資格決定（求職申込み）前から内定していた事業主でないことです。最終的な判断はハローワークが行います。",
  },
  {
    q: "再就職手当はいくらもらえますか？",
    a: "基本手当日額×所定給付日数の支給残日数×支給率（残日数が3分の2以上なら70％、3分の1以上なら60％）で計算し、1円未満は切り捨てます。計算に使う基本手当日額には上限があり、ハローワークの案内（令和9年7月31日までの額）では離職時60歳未満の方が6,745円、60歳以上65歳未満の方が5,454円です。当サイトの計算では、日額が上限の6,745円で所定給付日数90日をすべて残して就職した場合、42万4,935円になります。",
  },
  {
    q: "自己都合で退職した場合も再就職手当はもらえますか？",
    a: "要件を満たせば受給できます。ただし、給付制限がある方は、待期満了後1か月の期間内は、ハローワークまたは許可・届出のある職業紹介事業者の紹介による就職であることが必要です。厚生労働省のQ&Aによると、退職日が令和7年4月1日以降の自己都合退職の給付制限は原則1か月です。この1か月を過ぎた後は、知人の紹介や求人広告への応募による就職も対象になるとハローワークの案内に記載されています。",
  },
  {
    q: "退職前に内定をもらっていた会社に入社した場合はどうなりますか？",
    a: "受給資格決定（求職申込み）前から採用が内定していた事業主に雇用された場合は、再就職手当の支給要件を満たしません。また、厚生労働省のQ&Aでは、基本手当の受給手続前に再就職先が決まった場合は、受給手続を行っていないため再就職手当を含む各手当は受給できないと説明されています。",
  },
  {
    q: "再就職手当の申請期限はいつまでですか？",
    a: "ハローワークの案内では、再就職手当の支給申請書は就職した日の翌日から1か月以内に、本人、代理人、または郵送で提出するとされています。期限を過ぎた場合の扱いはハローワークにご相談ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出：基本手当日額×支給残日数×支給率（1円未満切り捨て）
const exampleRows: { days: string; remain: string; rate: string; v: string[]; strong?: boolean }[] = [
  { days: "90日", remain: "90日（全日数）", rate: "70％", v: ["424,935", "315,000", "252,000"], strong: true },
  { days: "90日", remain: "60日（3分の2ちょうど）", rate: "70％", v: ["283,290", "210,000", "168,000"] },
  { days: "90日", remain: "59日", rate: "60％", v: ["238,773", "177,000", "141,600"] },
  { days: "90日", remain: "30日（3分の1ちょうど）", rate: "60％", v: ["121,410", "90,000", "72,000"] },
  { days: "120日", remain: "120日（全日数）", rate: "70％", v: ["566,580", "420,000", "336,000"], strong: true },
  { days: "120日", remain: "80日（3分の2ちょうど）", rate: "70％", v: ["377,720", "280,000", "224,000"] },
  { days: "120日", remain: "79日", rate: "60％", v: ["319,713", "237,000", "189,600"] },
  { days: "120日", remain: "40日（3分の1ちょうど）", rate: "60％", v: ["161,880", "120,000", "96,000"] },
  { days: "150日", remain: "150日（全日数）", rate: "70％", v: ["708,225", "525,000", "420,000"], strong: true },
  { days: "150日", remain: "100日（3分の2ちょうど）", rate: "70％", v: ["472,150", "350,000", "280,000"] },
  { days: "150日", remain: "99日", rate: "60％", v: ["400,653", "297,000", "237,600"] },
  { days: "150日", remain: "50日（3分の1ちょうど）", rate: "60％", v: ["202,350", "150,000", "120,000"] },
];

export default function ReemploymentAllowancePage() {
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
          { name: "再就職手当の条件" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          再就職手当の条件は？支給要件8項目と支給額の計算例（所定給付日数90・120・150日）
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】再就職手当の条件</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>再就職手当は、雇用保険の基本手当の受給資格決定を受けた方が、基本手当の支給残日数を所定給付日数の3分の1以上残して安定した職業に就き、厚生労働省が定める8つの要件をすべて満たした場合に支給されます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・主な要件：待期（7日間）満了後の就職、1年を超えて勤務することが確実、離職前の事業主（密接な関係にある事業主を含む）への再就職でない、受給資格決定前から内定していた事業主でない、過去3年以内に再就職手当・常用就職支度手当を受けていない など</li>
              <li>・支給額：基本手当日額×支給残日数×支給率。残日数が所定給付日数の3分の2以上なら70％、3分の1以上なら60％です</li>
              <li>・計算に使う基本手当日額の上限：離職時60歳未満は6,745円、60歳以上65歳未満は5,454円（ハローワークの案内による令和9年7月31日までの額）</li>
              <li>・自己都合退職で給付制限がある方は、待期満了後1か月の間はハローワークまたは許可・届出のある職業紹介事業者の紹介による就職であることが必要です</li>
              <li>・申請は就職した日の翌日から1か月以内です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          再就職手当は、基本手当（いわゆる失業保険）を受けている方が早く再就職した場合に、残っている基本手当の一部をまとめて受け取れる制度です。雇用保険法では「就業促進手当」の一つに位置づけられています。本記事では、厚生労働省・ハローワークが公表している資料と雇用保険法の条文を2026年12月7日に確認し、支給要件、支給額の計算方法、申請期限を整理しました。あわせて、所定給付日数90日・120日・150日の場合の支給額を当サイトで計算しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          基本手当の受給資格や給付制限の全体像は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>でご説明しています。本記事は、そのうち早期に再就職した場合の再就職手当に絞った内容です。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "ハローワークインターネットサービス 就職促進給付",
            "ハローワーク 再就職手当のご案内（LL080801保02）",
            "厚生労働省 Q&A～労働者の皆様へ（基本手当、再就職手当）～",
            "厚生労働省 雇用保険の基本手当日額の変更（令和8年8月1日）",
            "e-Gov法令検索 雇用保険法",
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

        <section id="requirements" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">再就職手当の支給要件（8項目）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のQ&A（Q39）では、次の8つの要件をすべて満たすことが必要とされています。表の左列はQ&Aの記載、右列はハローワークの「再就職手当のご案内」にある補足説明を当サイトで整理したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>要件（厚生労働省 Q&A Q39）</th>
                  <th className={th}>補足（ハローワークの案内などから）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>1. 就職日の前日までの失業の認定を受けた後の基本手当の支給残日数が、所定給付日数の3分の1以上あること</td><td className={td}>支給残日数が就職日から受給期間満了日までの日数を超えるときは、受給期間満了日までの日数が支給残日数になります。延長給付の残日数は含まれません</td></tr>
                <tr><td className={td}>2. 1年を超えて勤務することが確実であると認められること</td><td className={td}>1年以下の雇用期間で更新に一定の目標達成が条件になっている場合や、派遣就業で雇用期間が定められ更新が見込まれない場合は該当しません</td></tr>
                <tr><td className={td}>3. 待期満了後の就職であること</td><td className={td}>待期は受給手続後の7日間です。待期中に仕事をした日や失業の認定を受けていない日は待期に含まれません</td></tr>
                <tr><td className={td}>4. 離職理由による給付制限を受けた場合は、待期満了後1か月間については、ハローワークまたは許可・届け出のある職業紹介事業者の紹介により就職したものであること</td><td className={td}>教育訓練を受けたことなどで給付制限が解除された場合も、待期満了後1か月の期間内は同じ条件が必要です</td></tr>
                <tr><td className={td}>5. 離職前の事業主に再び雇用されたものでないこと</td><td className={td}>資本・資金・人事・取引等の状況からみて、離職前の事業主と密接な関係にある事業主も含みます</td></tr>
                <tr><td className={td}>6. 就職日前3年以内の就職について、再就職手当または常用就職支度手当の支給を受けていないこと</td><td className={td}>事業開始にかかる再就職手当も含みます</td></tr>
                <tr><td className={td}>7. 受給資格決定（求職申し込み）前から採用が内定していた事業主に雇用されたものでないこと</td><td className={td}>在職中に内定を得て、退職後にその会社へ入社する場合は対象外です</td></tr>
                <tr><td className={td}>8. 原則、雇用保険の被保険者資格を取得する要件を満たす条件での雇用であること</td><td className={td}>事業を開始して雇用保険の被保険者を雇用する場合なども対象になります（ハローワーク 就職促進給付のページ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「Q&A～労働者の皆様へ（基本手当、再就職手当）～」Q39、ハローワーク「再就職手当のご案内」（LL080801保02）。表の整理は当サイトによるものです。個別のケースが要件に当てはまるかどうかは、住所地を管轄するハローワークが判断します。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            要件7のとおり、在職中に転職先を決めてから退職した場合は再就職手当の対象になりません。また、厚生労働省のQ&A（Q42）では、基本手当の受給手続前に再就職先が決まった場合は、受給手続を行っていないため再就職手当を含む各手当は受給できないと説明されています。再就職手当は、退職後にハローワークで受給手続を行い、その後に就職先が決まった方のための制度です。
          </p>
        </section>

        <section id="amount" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">支給額の計算方法と基本手当日額の上限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの案内では、再就職手当の額は次の式で計算し、1円未満の端数は切り捨てるとされています。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-4 text-sm text-slate-700 leading-7">
            <p>再就職手当の額 ＝ 基本手当日額（上限あり）× 所定給付日数の支給残日数 × 支給率</p>
            <p>・支給残日数が所定給付日数の3分の2以上：支給率70％</p>
            <p>・支給残日数が所定給付日数の3分の1以上：支給率60％</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            支給残日数とは、就職日の前日までの失業の認定を受けた後に残っている基本手当の日数です。基本手当を受け取った日数だけ残日数は減るため、早く就職するほど支給率と残日数の両方が大きくなります。所定給付日数ごとの支給率の境目は、ハローワークの案内に次のように示されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>所定給付日数</th>
                  <th className={thr}>支給率60％となる残日数</th>
                  <th className={thr}>支給率70％となる残日数</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>90日</td><td className={tdr}>30日以上</td><td className={tdr}>60日以上</td></tr>
                <tr><td className={td}>120日</td><td className={tdr}>40日以上</td><td className={tdr}>80日以上</td></tr>
                <tr><td className={td}>150日</td><td className={tdr}>50日以上</td><td className={tdr}>100日以上</td></tr>
                <tr><td className={td}>180日</td><td className={tdr}>60日以上</td><td className={tdr}>120日以上</td></tr>
                <tr><td className={td}>210日</td><td className={tdr}>70日以上</td><td className={tdr}>140日以上</td></tr>
                <tr><td className={td}>240日</td><td className={tdr}>80日以上</td><td className={tdr}>160日以上</td></tr>
                <tr><td className={td}>270日</td><td className={tdr}>90日以上</td><td className={tdr}>180日以上</td></tr>
                <tr><td className={td}>300日</td><td className={tdr}>100日以上</td><td className={tdr}>200日以上</td></tr>
                <tr><td className={td}>330日</td><td className={tdr}>110日以上</td><td className={tdr}>220日以上</td></tr>
                <tr><td className={td}>360日</td><td className={tdr}>120日以上</td><td className={tdr}>240日以上</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ハローワーク「再就職手当のご案内」（LL080801保02）の「再就職手当の額」の表。60％の欄は「70％となる残日数」未満の場合に適用されます。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">基本手当日額の上限（再就職手当の計算用）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            再就職手当の計算に使う基本手当日額には、基本手当そのものの上限とは別の上限額があります。2026年12月7日時点の金額は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>離職時の年齢</th>
                  <th className={thr}>再就職手当の計算に使う基本手当日額の上限</th>
                  <th className={thr}>（参考）基本手当日額の上限（令和8年8月1日以降）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>30歳未満</td><td className={tdr}>6,745円</td><td className={tdr}>7,450円</td></tr>
                <tr><td className={td}>30歳以上45歳未満</td><td className={tdr}>6,745円</td><td className={tdr}>8,270円</td></tr>
                <tr><td className={td}>45歳以上60歳未満</td><td className={tdr}>6,745円</td><td className={tdr}>9,110円</td></tr>
                <tr><td className={td}>60歳以上65歳未満</td><td className={tdr}>5,454円</td><td className={tdr}>7,830円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：再就職手当の上限はハローワーク「再就職手当のご案内」（令和9年7月31日までの額）、基本手当日額の上限は厚生労働省「雇用保険の基本手当日額の変更」（令和8年7月31日公表、8月1日実施）。いずれも毎年8月1日に「毎月勤労統計」の平均給与額により改定されます。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表を並べると分かるとおり、30〜59歳の方は基本手当日額が6,745円を超えていても、再就職手当の計算では6,745円に抑えられます。例えば30〜44歳で基本手当日額が上限の8,270円の方の場合、再就職手当の計算に使う日額は6,745円で、基本手当日額の約81.6％です（当サイト算出）。離職前の給与が高かった方ほど、受給資格者証に記載された基本手当日額でそのまま計算すると実際の支給額より多く見積もってしまうため、ご注意ください。
          </p>
        </section>

        <section id="examples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイトの計算例（所定給付日数90・120・150日）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの「基本手当の所定給付日数」の表では、倒産・解雇等や就職困難者に当たらない離職者（自己都合退職など）の所定給付日数は、被保険者であった期間が10年未満で90日、10年以上20年未満で120日、20年以上で150日です。当サイトでは、この3つの所定給付日数について、支給率が変わる境目の残日数ごとに再就職手当の額を計算しました（単位：円）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>所定給付日数</th>
                  <th className={th}>支給残日数</th>
                  <th className={thr}>支給率</th>
                  <th className={thr}>日額6,745円（上限）</th>
                  <th className={thr}>日額5,000円（仮の例）</th>
                  <th className={thr}>日額4,000円（仮の例）</th>
                </tr>
              </thead>
              <tbody>
                {exampleRows.map((r, i) => (
                  <tr key={i} className={r.strong ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.days}</td>
                    <td className={td}>{r.remain}</td>
                    <td className={tdr}>{r.rate}</td>
                    {r.v.map((x, j) => (
                      <td key={j} className={tdr}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日）。計算式は「基本手当日額×支給残日数×支給率」で、1円未満は切り捨てています。日額6,745円は離職時60歳未満の方の上限額、5,000円と4,000円は計算の仕組みを示すために当サイトが置いた仮の金額で、特定の年収や年齢の方の金額を示すものではありません。ご自身の基本手当日額は雇用保険受給資格者証でご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            計算方法の確認として、ハローワークの案内にある例（基本手当日額4,000円・所定給付日数90日・給付制限期間中に就職、残日数90日・支給率70％）を同じ式で計算すると25万2,000円となり、案内に記載された金額と一致しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">計算結果から分かること</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>支給率が70％から60％に変わる境目では、残日数が1日違うだけで支給額が大きく変わります。日額6,745円の場合、所定給付日数90日では残日数60日と59日で4万4,517円、120日では80日と79日で5万8,007円、150日では100日と99日で7万1,497円の差でした</li>
            <li>所定給付日数をすべて残して就職した場合の支給額は、日額6,745円で90日なら42万4,935円、150日なら70万8,225円です。給付制限期間中（基本手当がまだ支給されていない期間）に就職すると、残日数は所定給付日数のままです</li>
            <li>残日数が3分の1を下回ると再就職手当は支給されません。所定給付日数90日の場合、基本手当を61日分以上受け取った後の就職は対象外です</li>
          </ul>
        </section>

        <section id="restriction" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自己都合退職（給付制限1か月）の場合の注意点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のQ&A（Q20）によると、正当な理由のない自己都合退職の給付制限は、退職日が令和7年（2025年）4月1日以降の場合は原則1か月、同年3月31日以前の場合は原則2か月です。ただし、退職日から遡って5年間のうちに2回以上、正当な理由なく自己都合退職して受給資格決定を受けた場合と、重責解雇の場合は3か月です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給付制限がある方が再就職手当を受けるには、待期満了後1か月の期間内に就職する場合、ハローワークまたは許可・届出のある職業紹介事業者の紹介による就職であることが必要です（要件4）。ハローワークの案内では、この1か月の経過後は、知人の紹介や求人広告への応募などによる就職も対象になると記載されています。給付制限が原則1か月に短くなったため、給付制限期間と「紹介による就職が必要な期間」がほぼ重なるようになりました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアの転職では、転職エージェント（有料職業紹介事業者）を通じて応募することが多くあります。当サイトでは、待期満了後1か月以内に入社する場合は、利用している紹介会社が許可・届出のある職業紹介事業者かどうかを確認し、応募の経路を記録しておくことをおすすめしています。企業の採用ページから直接応募した場合は、この期間内の就職では要件4を満たさないことになります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、厚生労働省のQ&A（Q37）では、受給中に再就職先が決まった場合は、就職日の前日（就職日が次回認定日より前の場合）にハローワークへ来所して就職の申告をすること、給付制限期間中に採用される場合は就職日の前日でなくてもよいことが説明されています。申告の際は、就職先に記入してもらった採用証明書を持参します（後日の郵送等での提出も可能とされています）。
          </p>
        </section>

        <section id="procedure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">申請の手続きと期限</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>退職後、住所地を管轄するハローワークで基本手当の受給手続（求職申込み）を行い、受給資格決定を受けます</li>
            <li>7日間の待期の後に就職先が決まったら、ハローワークへ就職の申告をし、採用証明書を提出します</li>
            <li>就職した日の翌日から1か月以内に、再就職手当の支給申請書を本人、代理人、または郵送で提出します</li>
            <li>ハローワークが審査を行い、支給の可否を判断します。厚生労働省のQ&A（Q41）では、申請書の受理後、支給までには一定程度時間を要するとされています</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            退職から入社までの手続き全体の流れは、<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>と<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>でご説明しています。ハローワークの案内には、再就職手当の支給後に万一離職して失業状態になった場合、再就職手当分を除く残日数分を受給できる可能性があると記載されています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">就業促進定着手当・就業手当との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの就職促進給付のページでは、「就業促進手当」として再就職手当、就業促進定着手当、常用就職支度手当の3つが挙げられています。以前は就業手当もありましたが、鹿児島労働局の案内によると令和7年4月1日以降は廃止されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>手当</th>
                  <th className={th}>対象となる方</th>
                  <th className={th}>支給額・上限</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>再就職手当</td><td className={td}>支給残日数が所定給付日数の3分の1以上ある状態で安定した職業に就き、要件をすべて満たした方</td><td className={td}>基本手当日額×支給残日数×70％または60％</td></tr>
                <tr><td className={td}>就業促進定着手当</td><td className={td}>再就職手当を受けた方が同じ再就職先に6か月以上雇用され、その6か月間の賃金の1日分の額が離職前の賃金日額を下回る場合</td><td className={td}>（離職前の賃金日額－再就職後6か月間の賃金の1日分の額）×賃金の支払基礎日数。上限は基本手当日額×支給残日数×20％（令和7年3月31日以前に再就職した方は最大40％）</td></tr>
                <tr><td className={td}>常用就職支度手当</td><td className={td}>支給残日数が3分の1未満の受給資格者などのうち、障害のある方など就職が困難な方が安定した職業に就いた場合</td><td className={td}>90（残日数などにより45〜90）×40％×基本手当日額（上限あり）</td></tr>
                <tr><td className={td}>就業手当</td><td className={td}>令和7年4月1日以降は廃止</td><td className={td}>―</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ハローワーク「就職促進給付」、同「再就職後の賃金が、離職前の賃金より低い場合には『就業促進定着手当』が受けられます」（LL080801保03）、鹿児島労働局の案内。表の整理は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            就業促進定着手当は、再就職手当の支給決定通知書とともにハローワークから申請書が郵送され、再就職した日から6か月経過した日の翌日から2か月間に申請します。上限の計算に使う支給残日数は、再就職手当の給付を受ける前の残日数です。厚生労働省のQ&A（Q43）では、再就職手当の対象となった事業所を6か月未満で退職した場合は対象とならないとされています。転職後に年収が下がる場合は、この手当の対象になるかを確認しておくと、収入の見込みを立てやすくなります。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">根拠となる法律（雇用保険法第56条の3）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            再就職手当は、雇用保険法第56条の3に定める「就業促進手当」の一つです。e-Gov法令検索で確認した条文（令和8年5月13日施行時点の現行法）では、第1項第1号で、厚生労働省令で定める安定した職業に就いた受給資格者で、職業に就いた日の前日における基本手当の支給残日数が所定給付日数の3分の1以上であるものが対象とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同条第3項第1号では、支給額を、基本手当日額（一定の金額を超えるときはその金額）に支給残日数に相当する日数に10分の6（支給残日数が所定給付日数の3分の2以上である者は10分の7）を乗じて得た数を乗じた額と定めています。また、同条第2項では、職業に就いた日前の厚生労働省令で定める期間内の就職について就業促進手当を受けたことがあるときは支給しないと定めており、ハローワークの案内ではこの期間を「過去3年以内」と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            給付制限の根拠は同法第33条で、正当な理由がなく自己の都合によって退職した場合などは、待期の満了後「一箇月以上三箇月以内の間で公共職業安定所長の定める期間」は基本手当を支給しないと定められています。待期は同法第21条で、失業している日が通算して7日に満たない間は基本手当を支給しないと定められています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>基本手当の受給資格・給付制限・受給期間：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>ハローワークでの手続きと求人の探し方：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
            <li>退職後に必要な手続きの一覧：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>転職活動の期間とスケジュール：<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">エンジニア転職のスケジュール</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月7日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ハローワークインターネットサービス「就職促進給付」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_stepup.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_stepup.html</a></li>
            <li>ハローワーク「再就職手当のご案内」（LL080801保02）：<a href="https://www.hellowork.mhlw.go.jp/doc/saishuushokuteate.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/saishuushokuteate.pdf</a></li>
            <li>ハローワーク「再就職後の賃金が、離職前の賃金より低い場合には『就業促進定着手当』が受けられます」（LL080801保03）：<a href="https://www.hellowork.mhlw.go.jp/doc/syuugyousokushin.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/syuugyousokushin.pdf</a></li>
            <li>ハローワークインターネットサービス「基本手当の所定給付日数」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html</a></li>
            <li>厚生労働省「Q&A～労働者の皆様へ（基本手当、再就職手当）～」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000139508.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000139508.html</a></li>
            <li>厚生労働省「雇用保険の基本手当日額の変更」（令和8年7月31日）：<a href="https://www.mhlw.go.jp/stf/newpage_74837.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_74837.html</a>（報道発表資料：<a href="https://www.mhlw.go.jp/content/11607000/001729233.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11607000/001729233.pdf</a>）</li>
            <li>e-Gov法令検索「雇用保険法」（第21条・第33条・第56条の3）：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>鹿児島労働局「改正雇用保険法が施行されることに伴い、以下の内容に変わります」：<a href="https://jsite.mhlw.go.jp/kagoshima-roudoukyoku/content/contents/2025-0417-2_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/kagoshima-roudoukyoku/content/contents/2025-0417-2_2.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "失業保険（雇用保険）の受給と転職", href: "/knowledge/unemployment-insurance/" },
              { name: "ハローワークのIT転職での使い方", href: "/knowledge/hello-work/" },
              { name: "退職後の手続き", href: "/knowledge/after-resignation-procedures/" },
              { name: "エンジニア転職のスケジュール", href: "/knowledge/timeline/" },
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
