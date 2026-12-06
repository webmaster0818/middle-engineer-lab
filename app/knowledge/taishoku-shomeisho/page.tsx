import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "退職証明書とは｜記載事項・請求期限（2年）・離職票との違いを労働基準法22条と厚生労働省のモデル様式で確認【2026年】";
const DESCRIPTION =
  "退職証明書は、退職した労働者が請求したときに会社が遅滞なく交付しなければならない書類です（労働基準法22条）。記載事項、請求できる期間（退職時から2年）、厚生労働省のモデル様式、離職票・源泉徴収票との違いを、条文と公式資料で確認して整理しました。";
const URL = "/knowledge/taishoku-shomeisho/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "労働基準法22条の条文（退職時等の証明）" },
  { id: "items", label: "記載事項と「請求しない事項は記入してはならない」の意味" },
  { id: "deadline", label: "請求できる期間・回数と、交付されないときの罰則" },
  { id: "model", label: "厚生労働省のモデル退職証明書の欄" },
  { id: "compare", label: "退職時に受け取る書類の比較表（当サイト作成）" },
  { id: "scenes", label: "退職証明書が使われる場面（国民健康保険の加入手続きなど）" },
  { id: "howto", label: "退職証明書の請求のしかた" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職証明書は会社に必ず発行してもらえますか？",
    a: "退職した労働者が、使用期間・業務の種類・その事業における地位・賃金・退職の事由（解雇の場合はその理由を含む）について証明書を請求した場合、使用者は遅滞なく交付しなければならないと労働基準法22条1項に定められています。請求がない場合に会社が自動的に発行する書類ではないため、必要なときは本人から請求する必要があります。請求しても交付されない場合、厚生労働省の「確かめよう労働条件」では労働基準監督署への相談を案内しています。",
  },
  {
    q: "退職証明書は退職後いつまで請求できますか？",
    a: "厚生労働省の「確かめよう労働条件」では、退職時の証明の請求権の時効は労働基準法115条により退職時から2年とされ、2年を経過してから請求した場合には交付を受けられないこともあると説明されています。請求は退職と同時でなくてもよく、請求の回数にも制限はないとされています。",
  },
  {
    q: "離職票があれば退職証明書は不要ですか？",
    a: "用途によって異なります。離職票は雇用保険の基本手当などを受けるためにハローワークに提出する書類で、厚生労働省は、離職票は退職時の証明書に代えることはできず、離職票が交付されていても別に退職時の証明書を請求できると説明しています。国民健康保険の加入手続きでは、自治体によって離職票と退職証明書のどちらでも受け付ける場合と、健康保険の資格喪失証明書が必要な場合があります。",
  },
  {
    q: "退職理由を書かないでほしい場合はどうすればよいですか？",
    a: "労働基準法22条3項は、退職証明書には労働者の請求しない事項を記入してはならないと定めています。厚生労働省は、記載を希望しない事項は請求せず、希望する事項だけを記載した証明書の交付を受けることができると説明しています。たとえば使用期間と業務の種類だけを請求すれば、退職の事由は記載されません。",
  },
  {
    q: "退職証明書と在職証明書は何が違いますか？",
    a: "退職証明書は労働基準法22条にもとづき、退職した労働者の請求により交付される書類です。在職証明書は在職中であることを示す書類として会社が発行するもので、当サイトが確認した労働基準法・雇用保険法・所得税法の範囲では、交付義務を定めた条文は見当たりませんでした。発行の可否や様式は勤務先の取り扱いによるため、勤務先の人事担当部署にご確認ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：退職時に受け取る主な書類の比較（各法令の条文を e-Gov 法令API で確認、2026年12月7日）
const docRows: { name: string; law: string; issuer: string; when: string; request: string; use: string }[] = [
  {
    name: "退職証明書（退職時の証明）",
    law: "労働基準法22条1項・3項・4項",
    issuer: "使用者（退職した会社）",
    when: "請求があったとき遅滞なく。請求権の時効は退職時から2年（労基法115条、厚生労働省の解説）",
    request: "必要（本人の請求により交付。請求した事項だけを記載）",
    use: "用途は労働者に委ねられています（厚生労働省）。国民健康保険の加入手続きで受け付ける自治体があります",
  },
  {
    name: "解雇理由証明書（解雇予告期間中の証明）",
    law: "労働基準法22条2項",
    issuer: "使用者",
    when: "解雇の予告がされた日から退職の日までの間に請求があったとき遅滞なく",
    request: "必要（本人の請求により交付）",
    use: "解雇の理由の確認",
  },
  {
    name: "離職票（雇用保険被保険者離職票）",
    law: "雇用保険法施行規則7条・16条・17条",
    issuer: "公共職業安定所長（事業主を通じて交付することができます）",
    when: "事業主は被保険者でなくなった日の翌日から起算して10日以内に資格喪失届を提出し、離職の場合は離職証明書を添えます",
    request: "原則不要。本人が交付を希望しない場合、事業主は離職証明書を添えないことができます（離職の日に59歳以上の人を除く）",
    use: "雇用保険の基本手当などの受給手続き",
  },
  {
    name: "給与所得の源泉徴収票",
    law: "所得税法226条1項",
    issuer: "給与等の支払をする者（会社）",
    when: "年の中途で退職した場合は退職の日以後1か月以内",
    request: "不要（法律上、交付が義務付けられています）",
    use: "転職先での年末調整、確定申告など",
  },
  {
    name: "在職証明書",
    law: "当サイトが確認した範囲では、交付義務を定めた条文は見当たりませんでした",
    issuer: "勤務先（在職中の会社）",
    when: "勤務先の取り扱いによります",
    request: "勤務先の取り扱いによります",
    use: "在職中であることの証明",
  },
];

// 当サイト調べ：国民健康保険の加入手続き（職場の健康保険をやめたとき）に必要な書類（各自治体の公式サイト、2026年12月7日確認）
const kokuhoRows: { city: string; docs: string; taishoku: string }[] = [
  {
    city: "東京都新宿区",
    docs: "健康保険の資格喪失証明書（扶養家族がいない場合は、退職証明書でも代用できます）",
    taishoku: "扶養家族がいない場合は可",
  },
  {
    city: "東京都墨田区",
    docs: "健康保険喪失年月日のわかる書類1点（資格喪失証明書、退職証明書、離職票など）。郵送の場合は資格喪失（抹消）証明書、離職票、退職証明書のコピー（雇用保険被保険者証では申請できません）",
    taishoku: "可",
  },
  {
    city: "さいたま市",
    docs: "健康保険の資格喪失証明書・退職証明書・離職票・雇用保険受給資格者証・雇用保険受給資格通知（離職年月日が確認できるもの）のうちいずれか一つ",
    taishoku: "可",
  },
  {
    city: "東京都台東区",
    docs: "被用者保険資格喪失証明書。郵送での届出の場合は「健康保険の資格喪失証明書」の添付が必ず必要",
    taishoku: "案内ページに記載なし",
  },
];

export default function TaishokuShomeishoPage() {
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
          { name: "退職証明書とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          退職証明書とは｜記載事項・請求期限（2年）・離職票との違いを労働基準法22条と厚生労働省のモデル様式で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】退職証明書とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>退職証明書は、退職した労働者が請求したときに、会社（使用者）が遅滞なく交付しなければならない証明書です（労働基準法22条1項）。証明の対象は、使用期間、業務の種類、その事業における地位、賃金、退職の事由（解雇の場合はその理由を含む）の5項目で、労働者が請求しない事項は記入してはなりません（同条3項）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・請求できる期間：厚生労働省の解説では、退職時から2年（労働基準法115条）です。請求の回数に制限はありません</li>
              <li>・交付しない場合：22条1項から3項までの違反は30万円以下の罰金（労働基準法120条）の対象です</li>
              <li>・離職票との違い：離職票はハローワークでの雇用保険の手続きに使う書類で、退職証明書の代わりにはならないと厚生労働省は説明しています</li>
              <li>・様式：法令で定められた様式はなく、厚生労働省が「退職事由に係るモデル退職証明書」を公表しています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          退職時に会社から受け取る書類には、退職証明書のほかに離職票や源泉徴収票があり、それぞれ根拠となる法律、発行者、受け取れる時期が異なります。本記事では、労働基準法・雇用保険法施行規則・所得税法の条文を e-Gov 法令API で取得し、厚生労働省の解説とモデル様式とあわせて、退職証明書の内容と請求のしかたを整理しました。退職時に受け取る書類の比較表と、国民健康保険の加入手続きで退職証明書が使えるかを4つの自治体の公式サイトで確認した結果も掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          退職後に必要な手続き全体の流れは<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>で、転職先に提出する書類は<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link>でご説明しています。本記事は退職証明書に絞って解説します。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "労働基準法 第22条・第115条・第119条・第120条（e-Gov 法令API）",
            "雇用保険法施行規則 第7条・第16条・第17条（e-Gov 法令API）",
            "所得税法 第226条（e-Gov 法令API）",
            "厚生労働省 確かめよう労働条件 Q&A",
            "厚生労働省 退職事由に係るモデル退職証明書",
            "新宿区・墨田区・さいたま市・台東区 国民健康保険の加入手続き",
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

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働基準法22条の条文（退職時等の証明）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職証明書の根拠は、労働基準法22条（退職時等の証明）です。2026年12月7日に e-Gov 法令API で取得した条文は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項</th>
                  <th className={th}>条文</th>
                  <th className={th}>当サイトによる要点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>1項</td>
                  <td className={td}>労働者が、退職の場合において、使用期間、業務の種類、その事業における地位、賃金又は退職の事由（退職の事由が解雇の場合にあつては、その理由を含む。）について証明書を請求した場合においては、使用者は、遅滞なくこれを交付しなければならない。</td>
                  <td className={td}>退職証明書の交付義務。自己都合退職・解雇などの退職の理由を問いません</td>
                </tr>
                <tr>
                  <td className={td}>2項</td>
                  <td className={td}>労働者が、第二十条第一項の解雇の予告がされた日から退職の日までの間において、当該解雇の理由について証明書を請求した場合においては、使用者は、遅滞なくこれを交付しなければならない。ただし、解雇の予告がされた日以後に労働者が当該解雇以外の事由により退職した場合においては、使用者は、当該退職の日以後、これを交付することを要しない。</td>
                  <td className={td}>解雇の予告を受けた後、退職日より前でも解雇の理由の証明書を請求できます</td>
                </tr>
                <tr>
                  <td className={td}>3項</td>
                  <td className={td}>前二項の証明書には、労働者の請求しない事項を記入してはならない。</td>
                  <td className={td}>請求した項目だけが記載されます</td>
                </tr>
                <tr>
                  <td className={td}>4項</td>
                  <td className={td}>使用者は、あらかじめ第三者と謀り、労働者の就業を妨げることを目的として、労働者の国籍、信条、社会的身分若しくは労働組合運動に関する通信をし、又は第一項及び第二項の証明書に秘密の記号を記入してはならない。</td>
                  <td className={td}>就職を妨げる目的の通信や、証明書への秘密の記号の記入を禁止しています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">条文は e-Gov 法令API（労働基準法、法令ID 322AC0000000049）から取得した原文です。要点の列は当サイトが整理したものです。</p>
        </section>

        <section id="items" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">記載事項と「請求しない事項は記入してはならない」の意味</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            22条1項が定める証明の対象は、次の5項目です。厚生労働省の「確かめよう労働条件」では、これらの事項は労働者から請求があった場合には必ず記載しなければならないものと説明されています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>使用期間（雇用されていた期間）</li>
            <li>業務の種類</li>
            <li>その事業における地位</li>
            <li>賃金</li>
            <li>退職の事由（退職の事由が解雇の場合は、その理由を含みます）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            「退職の事由」について、厚生労働省は通達（平成11年1月29日基発45号ほか）にもとづき、自己都合退職、勧奨退職、解雇、定年退職等、労働者が身分を失った事由を示すものと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、22条3項により、労働者が請求しない事項は記入してはなりません。厚生労働省は、記載を希望しない事項は請求せず、希望する事項だけを記載した証明書の交付を受けることができると説明しています。転職先に退職の事由を知られたくない場合などは、使用期間や業務の種類だけを請求する方法があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            また、退職の事由について労働者と会社の見解が異なる場合、会社が自らの見解を記載して遅滞なく交付すれば労働基準法違反とはならないものの、それが虚偽であった場合には義務を果たしたことにはならないと解されています（厚生労働省、平成11年3月31日基発169号）。記載内容に納得できない場合は、労働基準監督署にご相談ください。
          </p>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">請求できる期間・回数と、交付されないときの罰則</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">請求できるのは退職時から2年が目安です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法115条は、「この法律の規定による賃金の請求権はこれを行使することができる時から五年間、この法律の規定による災害補償その他の請求権（賃金の請求権を除く。）はこれを行使することができる時から二年間行わない場合においては、時効によつて消滅する」と定めています。厚生労働省の「確かめよう労働条件」では、退職時の証明の請求権の時効はこの規定により退職時から2年とされ、請求は必ずしも退職と同時でなくてよいものの、2年を経過してから請求した場合には証明書の交付を受けられないこともあると説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、労働者が退職時の証明を求める回数に制限はないとされています（平成11年3月31日基発169号）。転職活動の途中で複数の応募先から提出を求められた場合も、改めて請求することができます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">罰則</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>違反した規定</th>
                  <th className={th}>罰則</th>
                  <th className={th}>根拠条文</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>22条1項から3項まで（証明書を交付しない、請求しない事項を記入する等）</td><td className={td}>30万円以下の罰金</td><td className={td}>労働基準法120条1号</td></tr>
                <tr><td className={td}>22条4項（就業を妨げる目的の通信、秘密の記号の記入）</td><td className={td}>6月以下の拘禁刑又は30万円以下の罰金</td><td className={td}>労働基準法119条1号</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">e-Gov 法令API で取得した労働基準法119条・120条の条文から当サイトが該当部分を整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            請求したにもかかわらず交付されない場合、厚生労働省は労働基準監督署への相談を案内しています。
          </p>
        </section>

        <section id="model" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省のモデル退職証明書の欄</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職証明書には法令で定められた様式はありません。厚生労働省は「主要様式ダウンロードコーナー（労働基準法等関係主要様式）」で、根拠法令を労働基準法22条とする「退職事由に係るモデル退職証明書」（平成11年2月19日基発81号で示されたもの）を公表しています。2026年12月7日に取得したPDFの欄を整理すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>欄</th>
                  <th className={th}>モデル様式の記載</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>宛名・本文</td><td className={td}>（労働者名）殿／以下の事由により、あなたは当社を　年　月　日に退職したことを証明します。</td></tr>
                <tr><td className={td}>発行者</td><td className={td}>日付、事業主氏名又は名称、使用者職氏名</td></tr>
                <tr><td className={td}>退職の事由（該当する番号に○）</td><td className={td}>①あなたの自己都合による退職（②を除く。）／②当社の勧奨による退職／③定年による退職／④契約期間の満了による退職／⑤移籍出向による退職／⑥その他（具体的には　）による退職／⑦解雇（別紙の理由による。）</td></tr>
                <tr><td className={td}>別紙：解雇の理由（該当するものに○を付け、具体的な理由を記入）</td><td className={td}>ア 天災その他やむを得ない理由／イ 事業縮小等当社の都合／ウ 職務命令に対する重大な違反行為／エ 業務について不正な行為／オ 相当長期間にわたる無断欠勤をしたこと等勤務不良であること／カ その他</td></tr>
                <tr><td className={td}>注意書き</td><td className={td}>解雇された労働者が解雇の理由を請求しない場合には、⑦の「（別紙の理由による。）」を二重線で消し、別紙は交付しないこと。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">厚生労働省「退職事由に係るモデル退職証明書」（PDF・2ページ）の記載を当サイトが表に整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このモデル様式は退職の事由に関する証明の様式です。使用期間、業務の種類、地位、賃金を請求した場合は、それらの事項も記載された証明書が交付されることになります。実際に使われる様式は会社によって異なります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職時に受け取る書類の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、退職時に受け取ることの多い書類について、根拠となる条文を e-Gov 法令API で取得し、発行者・受け取れる時期・請求の要否を次の表に整理しました。在職証明書は比較のために加えています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>書類</th>
                  <th className={th}>根拠法令</th>
                  <th className={th}>発行者</th>
                  <th className={th}>交付の時期・期限</th>
                  <th className={th}>本人の請求</th>
                  <th className={th}>主な用途</th>
                </tr>
              </thead>
              <tbody>
                {docRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.law}</td>
                    <td className={td}>{r.issuer}</td>
                    <td className={td}>{r.when}</td>
                    <td className={td}>{r.request}</td>
                    <td className={td}>{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月7日）。条文は労働基準法22条・115条、雇用保険法施行規則7条・16条・17条、所得税法226条を e-Gov 法令API で取得して確認しました。退職証明書の時効と用途は厚生労働省「確かめよう労働条件」の解説によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            表から分かる主な違いは次の3点です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>退職証明書は本人が請求して初めて交付される書類で、離職票・源泉徴収票のように退職に伴って手続きが進む書類とは性質が異なります</li>
            <li>離職票の発行者は公共職業安定所長で、会社は離職証明書を添えて資格喪失届を提出する立場です。雇用保険法施行規則16条により、離職票の交付を請求するため離職証明書を求めた場合、事業主は交付しなければなりません（資格喪失届に離職証明書を添えて提出した場合を除きます）</li>
            <li>源泉徴収票は、年の中途で退職した場合、退職の日以後1か月以内に交付することが所得税法226条1項で定められています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省は、離職票は公共職業安定所に提出する書類であるため退職時の証明書に代えることはできず、離職票が交付されている場合にも別に退職時の証明書を請求できると説明しています。雇用保険の手続きは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>をご覧ください。
          </p>
        </section>

        <section id="scenes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職証明書が使われる場面（国民健康保険の加入手続きなど）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、退職時の証明書の用途は労働者に委ねられていると説明しています。公的な手続きで退職証明書が使われる例として、退職後に国民健康保険へ加入する手続きがあります。当サイトでは、4つの自治体の公式サイトで「職場の健康保険をやめたとき」に必要な書類を確認し、退職証明書が挙げられているかを比較しました（2026年12月7日確認）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>自治体</th>
                  <th className={th}>案内されている書類（公式サイトの記載）</th>
                  <th className={th}>退職証明書</th>
                </tr>
              </thead>
              <tbody>
                {kokuhoRows.map((r) => (
                  <tr key={r.city}>
                    <td className={td}>{r.city}</td>
                    <td className={td}>{r.docs}</td>
                    <td className={td}>{r.taishoku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト調べ。各自治体の国民健康保険の加入手続きのページから、職場の健康保険をやめたときの書類の記載を抜き出しました。本人確認書類やマイナンバーの確認書類は別に必要です。4自治体のみの確認で、全国の傾向を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            確認した4自治体のうち、墨田区とさいたま市は退職証明書を受け付ける書類として挙げており、新宿区は扶養家族がいない場合に限って代用を認めていました。台東区の案内ページには、被用者保険資格喪失証明書が挙げられ、退職証明書の記載はありませんでした。必要な書類は自治体によって異なるため、お住まいの市区町村の公式サイトでご確認ください。なお、墨田区は14日以内の手続きを案内しています。任意継続と国民健康保険の選び方は<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            転職先から退職証明書の提出を求められることもありますが、提出を求めるかどうかは企業ごとの取り扱いで、当サイトでは一般的な基準を示す公的資料は確認できませんでした。入社手続きで提出を求められる書類と、経歴に関する書類の扱いについては、<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link>と<Link href="/knowledge/career-history-falsification/" className="text-blue-600 hover:underline">職歴ロンダリングとは</Link>をご覧ください。
          </p>
        </section>

        <section id="howto" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職証明書の請求のしかた</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法は請求の方法を定めていません。当サイトでは、後から請求の事実と内容を確認できるよう、次の点を整理しておくことをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>提出先が求めている項目を確認します（例：使用期間だけでよいのか、退職の事由も必要か）</li>
            <li>22条1項の5項目（使用期間・業務の種類・地位・賃金・退職の事由）のうち、記載を希望する項目を決めます。請求しない項目は記載されません（22条3項）</li>
            <li>退職した会社の人事担当部署に、希望する項目を明記して請求します。メールや書面など記録の残る方法で請求すると、請求した日と内容を確認しやすくなります</li>
            <li>交付された証明書の記載内容が事実と合っているかを確認します</li>
            <li>交付されない場合や記載内容に疑問がある場合は、労働基準監督署に相談します</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            退職前であれば、退職の伝え方や引き継ぎとあわせて準備しておくと手続きが円滑です。退職の進め方は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職後の健康保険・年金・失業給付の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>転職先に提出する書類：<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link></li>
            <li>退職の切り出し方と引き継ぎ：<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link></li>
            <li>離職票を使う雇用保険の手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>経歴と入社手続きの書類：<Link href="/knowledge/career-history-falsification/" className="text-blue-600 hover:underline">職歴ロンダリングとは</Link></li>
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
            <li>e-Gov 法令API 労働基準法 第22条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=22" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=22</a></li>
            <li>e-Gov 法令API 労働基準法 第115条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=115" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=115</a></li>
            <li>e-Gov 法令API 労働基準法 第119条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=119" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=119</a></li>
            <li>e-Gov 法令API 労働基準法 第120条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=120" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=322AC0000000049;article=120</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第7条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=7" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=7</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第16条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=16" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=16</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第17条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=17" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=17</a></li>
            <li>e-Gov 法令API 所得税法 第226条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=226" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=340AC0000000033;article=226</a></li>
            <li>厚生労働省 確かめよう労働条件「自己都合の退職の際、退職勤務証明書を請求できますか？方法は？」：<a href="https://www.check-roudou.mhlw.go.jp/qa/roudousya/kaiko/q9.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/qa/roudousya/kaiko/q9.html</a></li>
            <li>厚生労働省「主要様式ダウンロードコーナー（労働基準法等関係主要様式）」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudoukijunkankei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudoukijunkankei.html</a></li>
            <li>厚生労働省「退職事由に係るモデル退職証明書」（PDF）：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/roudoujouken01/pdf/130220-1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/roudoujouken01/pdf/130220-1.pdf</a></li>
            <li>新宿区「国民健康保険の届出について」：<a href="https://www.city.shinjuku.lg.jp/hoken/file02_02_00001.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.shinjuku.lg.jp/hoken/file02_02_00001.html</a></li>
            <li>墨田区「国民健康保険加入の手続き」：<a href="https://www.city.sumida.lg.jp/kurashi/kenkouhoken/kokuminkenkouhoken/kanyu/kokuhokanyu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.sumida.lg.jp/kurashi/kenkouhoken/kokuminkenkouhoken/kanyu/kokuhokanyu.html</a></li>
            <li>さいたま市「国民健康保険への加入」：<a href="https://www.city.saitama.lg.jp/001/153/002/002/p001370.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.saitama.lg.jp/001/153/002/002/p001370.html</a></li>
            <li>台東区「国民健康保険の加入の手続き」：<a href="https://www.city.taito.lg.jp/kurashi/zeikin/kokuminkenkohoken/kanyusoushitsu/kokuhokanyute.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.city.taito.lg.jp/kurashi/zeikin/kokuminkenkohoken/kanyusoushitsu/kokuhokanyute.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職後の手続き【健康保険・年金・失業給付】", href: "/knowledge/after-resignation-procedures/" },
              { name: "入社前の準備チェックリスト", href: "/knowledge/pre-onboarding/" },
              { name: "失業保険（雇用保険）の受給と転職", href: "/knowledge/unemployment-insurance/" },
              { name: "エンジニアの退職の伝え方", href: "/knowledge/resignation/" },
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
