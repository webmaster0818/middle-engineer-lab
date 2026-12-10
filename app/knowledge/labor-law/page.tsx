import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "労働法とは｜労働三法と主要18法令の一覧、転職・退職で関係する条文をe-Govの原文で整理【2026年】";
const DESCRIPTION =
  "労働法は1つの法律名ではなく、労働基準法や労働契約法など労働関係法令の総称です。当サイトがe-Gov法令APIで主要18法令の法令番号・公布日・最終改正の施行日を取得して一覧にし、転職・退職の場面ごとに関係する条文を原文で整理しました。";
const URL = "/knowledge/labor-law/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "what", label: "労働法とは（単一の法律ではなく労働関係法令の総称）" },
  { id: "sanpo", label: "労働三法（労働基準法・労働組合法・労働関係調整法）" },
  { id: "list", label: "主要18法令の一覧表（e-Gov 法令APIで取得・当サイト作成）" },
  { id: "scene", label: "転職・退職の場面と関係する条文の対応表（当サイト作成）" },
  { id: "articles", label: "転職者が原文で確認しておきたい条文" },
  { id: "consult", label: "労働条件のトラブルの相談先と根拠法" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "労働法という名前の法律はありますか？",
    a: "e-Gov 法令検索の法令名で「労働法」という名称の法律は見当たらず、労働法は、労働基準法、労働契約法、労働組合法、最低賃金法、労働安全衛生法など、働く人と使用者の関係を定めた法令をまとめて呼ぶ言葉として使われています。どの法令までを含めるかに決まった範囲はなく、本記事の一覧は当サイトが転職者に関係の深いものを選んだものです。",
  },
  {
    q: "労働三法とは何ですか？",
    a: "一般に、労働基準法、労働組合法、労働関係調整法の3つを指します。e-Gov 法令APIの法令データでは、労働組合法と労働関係調整法の略称欄に「労働三法」が登録されています。厚生労働省の資料「我が国の労使関係法制の基本的な枠組み」は、憲法第28条の労働三権（団結権・団体交渉権・団体行動権）を具体化するものとして労働組合法等の労使関係法が制定されていると説明しています。",
  },
  {
    q: "退職は何日前に伝えればよいですか？",
    a: "期間の定めのない雇用（正社員の多く）では、民法第627条第1項により、解約の申入れの日から2週間を経過することで雇用が終了します。ただし、就業規則で1か月前などと定めている会社も多く、確かめよう労働条件（厚生労働省）も就業規則の定めを確認するよう案内しています。引き継ぎを含めた実務上の目安は退職の伝え方の記事でご説明しています。",
  },
  {
    q: "入社したら求人票や労働条件通知書と条件が違っていました。どうすればよいですか？",
    a: "労働基準法第15条第2項は、明示された労働条件が事実と相違する場合、労働者は即時に労働契約を解除できると定めています。ハローワークの求人票と面接時の説明が違う場合は、ハローワークの窓口またはハローワーク求人ホットラインに申し出ることができます（確かめよう労働条件）。まずは労働条件通知書などの書面を保管し、相違点を記録しておくことをおすすめします。",
  },
  {
    q: "退職後、最後の給与が支払われません。",
    a: "労働基準法第23条は、退職した労働者（権利者）から請求があった場合、使用者は7日以内に賃金を支払い、労働者の権利に属する金品を返還しなければならないと定めています。また、賃金の支払の確保等に関する法律第6条と同法施行令第1条により、退職日（支払期日が退職後の場合はその期日）までに支払われなかった賃金（退職手当を除く）には年14.6%の遅延利息が生じます。解決しない場合は労働基準監督署や総合労働相談コーナーに相談できます。",
  },
  {
    q: "会社から解雇を告げられた場合、何を確認すればよいですか？",
    a: "労働基準法第20条により、使用者は原則として30日前に解雇を予告するか、30日分以上の平均賃金（解雇予告手当）を支払う必要があります。同法第22条第2項により、予告の日から退職の日までの間に解雇の理由の証明書を請求できます。また、労働契約法第16条は、客観的に合理的な理由を欠き、社会通念上相当と認められない解雇は無効と定めています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：e-Gov 法令API v2（/api/2/laws・/api/2/law_revisions）で取得（2026年12月11日取得）
// enforced＝現在施行中の版の基になった改正の施行日（amendment_enforcement_date）
// pending＝e-Gov に登録されている未施行の改正の件数と、最も早い施行日
const lawRows: {
  name: string;
  abbrev: string;
  num: string;
  promulgated: string;
  enforced: string;
  amendBy: string;
  pending: string;
  role: string;
}[] = [
  {
    name: "労働基準法",
    abbrev: "労基法",
    num: "昭和22年法律第49号",
    promulgated: "1947年4月7日",
    enforced: "2026年7月17日",
    amendBy: "労働者災害補償保険法等の一部を改正する法律（令和8年法律第60号）",
    pending: "2件（2027年4月1日〜）",
    role: "労働条件の最低基準（労働時間・賃金・休日・解雇予告・労働条件の明示など）",
  },
  {
    name: "労働組合法",
    abbrev: "労組法",
    num: "昭和24年法律第174号",
    promulgated: "1949年6月1日",
    enforced: "2026年6月24日",
    amendBy: "民法等の一部を改正する法律の施行に伴う関係法律の整備等に関する法律（令和8年法律第46号）",
    pending: "2件（2028年6月13日〜）",
    role: "労働組合の結成・団体交渉・労働協約",
  },
  {
    name: "労働関係調整法",
    abbrev: "労調法",
    num: "昭和21年法律第25号",
    promulgated: "1946年9月27日",
    enforced: "2016年4月1日",
    amendBy: "行政不服審査法の施行に伴う関係法律の整備等に関する法律（平成26年法律第69号）",
    pending: "なし",
    role: "労働争議の予防・解決（労働委員会による調整）",
  },
  {
    name: "労働契約法",
    abbrev: "労契法",
    num: "平成19年法律第128号",
    promulgated: "2007年12月5日",
    enforced: "2020年4月1日",
    amendBy: "働き方改革を推進するための関係法律の整備に関する法律（平成30年法律第71号）",
    pending: "なし",
    role: "労働契約の成立・変更・解雇・有期契約の無期転換のルール",
  },
  {
    name: "最低賃金法",
    abbrev: "最賃法",
    num: "昭和34年法律第137号",
    promulgated: "1959年4月15日",
    enforced: "2025年6月1日",
    amendBy: "刑法等の一部を改正する法律の施行に伴う関係法律の整理等に関する法律（令和4年法律第68号）",
    pending: "なし",
    role: "賃金の最低額の保障",
  },
  {
    name: "労働安全衛生法",
    abbrev: "安衛法",
    num: "昭和47年法律第57号",
    promulgated: "1972年6月8日",
    enforced: "2026年10月1日",
    amendBy: "労働安全衛生法及び作業環境測定法の一部を改正する法律（令和7年法律第33号）",
    pending: "4件（2027年1月1日〜）",
    role: "労働災害の防止、職場の安全と健康の確保（ストレスチェック等）",
  },
  {
    name: "職業安定法",
    abbrev: "職安法",
    num: "昭和22年法律第141号",
    promulgated: "1947年11月30日",
    enforced: "2026年4月1日",
    amendBy: "学校教育法の一部を改正する法律（令和6年法律第50号）",
    pending: "なし",
    role: "職業紹介・労働者の募集のルール（求人時の労働条件の明示など）",
  },
  {
    name: "男女雇用機会均等法（雇用の分野における男女の均等な機会及び待遇の確保等に関する法律）",
    abbrev: "男女雇用機会均等法",
    num: "昭和47年法律第113号",
    promulgated: "1972年7月1日",
    enforced: "2026年10月1日",
    amendBy: "労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律等の一部を改正する法律（令和7年法律第63号）",
    pending: "なし",
    role: "募集・採用・待遇での性別による差別の禁止など",
  },
  {
    name: "育児・介護休業法（育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律）",
    abbrev: "育児・介護休業法",
    num: "平成3年法律第76号",
    promulgated: "1991年5月15日",
    enforced: "2026年10月1日",
    amendBy: "令和7年法律第63号（上記と同じ改正法）",
    pending: "なし",
    role: "育児休業・介護休業などの制度",
  },
  {
    name: "労働施策総合推進法（労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律）",
    abbrev: "労働施策総合推進法",
    num: "昭和41年法律第132号",
    promulgated: "1966年7月21日",
    enforced: "2026年10月1日",
    amendBy: "令和7年法律第63号（上記と同じ改正法）",
    pending: "なし",
    role: "国の雇用施策、職場のパワーハラスメント・顧客等の言動への雇用管理上の措置（第31条・第33条）など",
  },
  {
    name: "パートタイム・有期雇用労働法（短時間労働者及び有期雇用労働者の雇用管理の改善等に関する法律）",
    abbrev: "パートタイム法",
    num: "平成5年法律第76号",
    promulgated: "1993年6月18日",
    enforced: "2026年10月1日",
    amendBy: "令和7年法律第63号（上記と同じ改正法）",
    pending: "なし",
    role: "短時間・有期雇用労働者の不合理な待遇の禁止（第8条）など",
  },
  {
    name: "労働者派遣法（労働者派遣事業の適正な運営の確保及び派遣労働者の保護等に関する法律）",
    abbrev: "労働者派遣法",
    num: "昭和60年法律第88号",
    promulgated: "1985年7月5日",
    enforced: "2026年10月1日",
    amendBy: "令和7年法律第63号（上記と同じ改正法）",
    pending: "2件（2027年1月1日〜）",
    role: "労働者派遣事業のルールと派遣労働者の保護",
  },
  {
    name: "雇用保険法",
    abbrev: "（登録なし）",
    num: "昭和49年法律第116号",
    promulgated: "1974年12月28日",
    enforced: "2026年5月13日",
    amendBy: "船員法等の一部を改正する法律（令和7年法律第32号）",
    pending: "1件（2028年10月1日）",
    role: "失業等給付（基本手当など）",
  },
  {
    name: "労働者災害補償保険法",
    abbrev: "労災保険法",
    num: "昭和22年法律第50号",
    promulgated: "1947年4月7日",
    enforced: "2026年7月17日",
    amendBy: "労働者災害補償保険法等の一部を改正する法律（令和8年法律第60号）",
    pending: "2件（2027年4月1日〜）",
    role: "業務上・通勤途中のけが・病気への保険給付",
  },
  {
    name: "賃金の支払の確保等に関する法律",
    abbrev: "賃確法",
    num: "昭和51年法律第34号",
    promulgated: "1976年5月27日",
    enforced: "2025年6月1日",
    amendBy: "令和4年法律第68号（刑法等の一部改正に伴う整理法）",
    pending: "なし",
    role: "退職労働者の未払賃金の遅延利息、未払賃金の立替払など",
  },
  {
    name: "個別労働関係紛争解決促進法（個別労働関係紛争の解決の促進に関する法律）",
    abbrev: "個別労働関係紛争解決促進法",
    num: "平成13年法律第112号",
    promulgated: "2001年7月11日",
    enforced: "2025年6月1日",
    amendBy: "令和4年法律第68号（刑法等の一部改正に伴う整理法）",
    pending: "なし",
    role: "都道府県労働局による相談・助言指導・あっせん",
  },
  {
    name: "労働審判法",
    abbrev: "（登録なし）",
    num: "平成16年法律第45号",
    promulgated: "2004年5月12日",
    enforced: "2026年5月21日",
    amendBy: "民事訴訟法等の一部を改正する法律（令和4年法律第48号）",
    pending: "1件（2028年6月13日）",
    role: "地方裁判所での労働審判手続",
  },
  {
    name: "民法",
    abbrev: "（登録なし）",
    num: "明治29年法律第89号",
    promulgated: "1896年4月27日",
    enforced: "2026年6月24日",
    amendBy: "民法等の一部を改正する法律（令和8年法律第45号）",
    pending: "5件（2027年6月23日〜）",
    role: "雇用契約の一般ルール（退職の申入れ・やむを得ない事由による解除など）",
  },
];

// 当サイト作成：転職・退職の場面×条文（条文は e-Gov 法令API v2 の現行版で原文を確認、2026年12月11日）
const sceneRows: { scene: string; law: string; point: string; link: string }[] = [
  {
    scene: "求人に応募する・転職エージェントから紹介を受ける",
    law: "職業安定法 第5条の3 第1項・第3項・第4項",
    point: "紹介・募集を行う者は、従事すべき業務の内容と賃金・労働時間などの労働条件を明示しなければなりません。当初の明示内容を変更して労働契約を結ぼうとする場合は、変更内容を明示しなければなりません",
    link: "",
  },
  {
    scene: "内定・入社時に労働条件を確認する",
    law: "労働基準法 第15条第1項、同法施行規則 第5条、労働契約法 第4条第2項",
    point: "契約期間、就業の場所と業務（変更の範囲を含む）、労働時間、賃金、退職に関する事項などは書面で明示されます（労働者が希望すれば電子メール等も可）。労働契約の内容はできる限り書面で確認するものとされています",
    link: "",
  },
  {
    scene: "入社後、明示された条件と実態が違った",
    law: "労働基準法 第15条第2項・第3項",
    point: "明示された労働条件が事実と相違する場合、労働者は即時に労働契約を解除できます。就業のために住居を変更した労働者が契約解除の日から14日以内に帰郷する場合、使用者は必要な旅費を負担します",
    link: "/knowledge/probation/",
  },
  {
    scene: "辞める際の違約金・損害賠償の約束を求められた",
    law: "労働基準法 第16条",
    point: "労働契約の不履行について違約金を定めたり、損害賠償額を予定したりする契約は禁止されています",
    link: "/knowledge/non-compete/",
  },
  {
    scene: "退職を申し出る（期間の定めのない雇用）",
    law: "民法 第627条第1項",
    point: "いつでも解約の申入れができ、申入れの日から2週間を経過すると雇用が終了します。就業規則の退職手続の定めも確認します",
    link: "/knowledge/resignation/",
  },
  {
    scene: "契約期間の途中で辞める（有期雇用）",
    law: "民法 第628条",
    point: "期間の定めがあっても、やむを得ない事由があるときは直ちに契約を解除できます。事由が一方の過失による場合は損害賠償の責任を負います",
    link: "",
  },
  {
    scene: "解雇を告げられた",
    law: "労働基準法 第20条、第22条第2項、労働契約法 第16条",
    point: "原則30日前の予告または30日分以上の平均賃金の支払いが必要です。予告の日から退職の日までの間に解雇理由の証明書を請求できます。客観的に合理的な理由を欠き社会通念上相当でない解雇は無効です",
    link: "/knowledge/igan-taishoku/",
  },
  {
    scene: "退職後に在籍や退職理由の証明が必要になった",
    law: "労働基準法 第22条第1項・第3項",
    point: "使用期間、業務の種類、地位、賃金、退職の事由（解雇の場合はその理由を含む）について請求すれば、使用者は遅滞なく証明書を交付します。請求しない事項は記入できません",
    link: "",
  },
  {
    scene: "最終給与・預けていた金品が戻らない",
    law: "労働基準法 第23条・第24条、賃金の支払の確保等に関する法律 第6条・同法施行令 第1条",
    point: "請求から7日以内に賃金を支払い、労働者の権利に属する金品を返還します。賃金は全額払いが原則です。退職日までに支払われなかった賃金（退職手当を除く）には年14.6%の遅延利息が生じます",
    link: "/knowledge/service-zangyo/",
  },
  {
    scene: "就業規則の変更で労働条件が下がった",
    law: "労働契約法 第9条・第10条",
    point: "合意なく就業規則の変更で不利益に変更することは原則できません。例外は、変更後の就業規則を周知させ、変更が合理的なものである場合です",
    link: "",
  },
  {
    scene: "有期契約が通算5年を超えた",
    law: "労働契約法 第18条",
    point: "同一の使用者との有期労働契約の通算契約期間が5年を超える労働者が申込みをすると、使用者は期間の定めのない労働契約の締結を承諾したものとみなされます",
    link: "",
  },
];

export default function LaborLawPage() {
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
          { name: "労働法とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          労働法とは｜労働三法と主要18法令の一覧、転職・退職で関係する条文をe-Govの原文で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 法令データの取得日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】労働法とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              労働法は、「労働法」という名前の1つの法律ではなく、労働基準法、労働契約法、労働組合法、最低賃金法、労働安全衛生法など、働く人と使用者の関係を定めた法令をまとめて呼ぶ言葉です。このうち、労働基準法・労働組合法・労働関係調整法の3つは、一般に「労働三法」と呼ばれています。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトが e-Gov 法令API で主要18法令を取得したところ、2026年12月11日時点で13法令の現行版が2026年中に施行された改正にもとづいており、8法令には施行日が先の改正（未施行）が登録されていました</li>
              <li>・転職の場面では、求人時の労働条件の明示（職業安定法第5条の3）と入社時の書面明示（労働基準法第15条）が関係します</li>
              <li>・退職の場面では、退職の申入れ（民法第627条）、退職時の証明（労働基準法第22条）、金品の返還（同第23条）が関係します</li>
              <li>・解雇の場面では、解雇予告（労働基準法第20条）と解雇の有効性（労働契約法第16条）が関係します</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          30〜40代のエンジニアが転職するときは、内定時の労働条件の確認、退職の申出、最終給与の受け取りなど、いくつもの場面で労働関係の法令が関わります。本記事では、当サイトが e-Gov 法令API（v2）で主要18法令の法令番号・公布日・最終改正の施行日を取得して一覧にし、転職・退職の場面ごとに関係する条文を、e-Gov に掲載された現行の原文で確認して整理しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は法令の全体像と条文の所在をご案内するものです。有給休暇、試用期間、ハラスメント、競業避止義務などの個別のテーマは、それぞれの記事で詳しくご説明しています（<a href="#related" className="text-blue-600 hover:underline">関連する詳しい情報</a>）。個別の事案の判断は、労働基準監督署や総合労働相談コーナー、弁護士などの専門家にご相談ください。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "e-Gov 法令API v2（デジタル庁）：主要18法令の法令番号・公布日・現行版の改正情報・未施行の改正（laws・law_revisions）",
            "e-Gov 法令API v2：労働基準法・同法施行規則・労働契約法・民法・職業安定法・賃金の支払の確保等に関する法律・同法施行令・個別労働関係紛争の解決の促進に関する法律ほかの条文（law_data）",
            "厚生労働省「我が国の労使関係法制の基本的な枠組み」（PDF）",
            "厚生労働省「確かめよう労働条件」（労働条件の明示、退職・解雇・雇止めなど）",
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

        <section id="what" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働法とは（単一の法律ではなく労働関係法令の総称）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「労働法」は、特定の法律の名称ではありません。e-Gov 法令API で法令名に「労働」を含む法律を検索すると、労働基準法、労働契約法、労働組合法、労働安全衛生法などが個別の法律として登録されており、「労働法」という名称の法律は登録されていません（法令名が「労働法」で終わる法律は、家内労働法と港湾労働法の2件でした）。労働法は、これらの法律と、その下の政令・省令（施行令・施行規則）をまとめて呼ぶ言葉として使われています。どの法令までを労働法に含めるかについて、法令上の定めはありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、転職者の立場から、労働法を次のように整理しています。この分類は当サイトによる整理であり、法令上の区分ではありません。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>個々の労働者と使用者の関係を定める法令：労働基準法、労働契約法、最低賃金法、労働安全衛生法、男女雇用機会均等法、育児・介護休業法、パートタイム・有期雇用労働法、賃金の支払の確保等に関する法律など</li>
            <li>労働組合と使用者の関係を定める法令：労働組合法、労働関係調整法</li>
            <li>求職・転職の市場に関する法令：職業安定法、労働者派遣法、労働施策総合推進法</li>
            <li>労働保険に関する法令：雇用保険法、労働者災害補償保険法</li>
            <li>紛争の解決に関する法令：個別労働関係紛争の解決の促進に関する法律、労働審判法</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            また、雇用契約の一般的なルールは民法にも定められています。例えば、期間の定めのない雇用の退職の申入れ（民法第627条）は、労働基準法ではなく民法の規定です。
          </p>
        </section>

        <section id="sanpo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働三法（労働基準法・労働組合法・労働関係調整法）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働三法は、一般に労働基準法、労働組合法、労働関係調整法の3つを指す呼び方です。e-Gov 法令API の法令データでは、労働組合法と労働関係調整法の略称（abbrev）欄に「労働三法」が登録されています（労働基準法の略称欄は「労基法」のみ）。なお、当サイトでは、厚生労働省が「労働三法」の範囲を定義したページは確認できませんでした。3つの法律の目的は、各法律の第1条に次のとおり定められています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>法律</th>
                  <th className={th}>第1条に定める内容（要約）</th>
                  <th className={th}>転職者との関わり</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>労働基準法</td>
                  <td className={td}>労働条件は労働者が人たるに値する生活を営むための必要を充たすべきものであり、この法律の基準は最低のものであるため、これを理由に労働条件を低下させてはならないと定めています</td>
                  <td className={td}>労働条件の明示、解雇予告、退職時の証明、賃金の支払いなど、転職・退職の多くの場面に関係します</td>
                </tr>
                <tr>
                  <td className={td}>労働組合法</td>
                  <td className={td}>労働者が使用者との交渉で対等の立場に立つことを促進し、労働組合の組織・団結、労働協約を締結するための団体交渉を擁護・助成することを目的としています</td>
                  <td className={td}>労働組合がある会社では、労働協約が労働条件に影響します</td>
                </tr>
                <tr>
                  <td className={td}>労働関係調整法</td>
                  <td className={td}>労働組合法と相まって、労働関係の公正な調整を図り、労働争議を予防・解決して産業の平和を維持することを目的としています</td>
                  <td className={td}>労働組合と会社の争議の調整を定めた法律で、個人の転職で直接関係する場面は多くありません</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov 法令API v2 労働基準法第1条、労働組合法第1条、労働関係調整法第1条（2026年12月11日確認）。要約は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省の資料「我が国の労使関係法制の基本的な枠組み」は、日本国憲法第28条に定める団結権・団体交渉権・団体行動権（労働三権）の保障を具体化するものとして、労働組合法等の労使関係法が制定されていると説明しています。転職者が日常的に関わるのは、労働三法のうちでは主に労働基準法であり、労働契約に関するルールは労働契約法に定められています。
          </p>
        </section>

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要18法令の一覧表（e-Gov 法令APIで取得・当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、2026年12月11日に e-Gov 法令API（v2）から主要18法令の法令番号、公布日、現行版の基になった改正とその施行日、登録されている未施行の改正を取得しました。法令は改正が多いため、条文を読む際は、その時点で施行されている版かどうかをご確認ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>法令名</th>
                  <th className={th}>略称（e-Gov登録）</th>
                  <th className={th}>法令番号</th>
                  <th className={th}>公布日</th>
                  <th className={th}>現行版の改正施行日</th>
                  <th className={th}>現行版の基になった改正法</th>
                  <th className={th}>未施行の改正</th>
                  <th className={th}>主な内容</th>
                </tr>
              </thead>
              <tbody>
                {lawRows.map((r) => (
                  <tr key={r.num}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.abbrev}</td>
                    <td className={td}>{r.num}</td>
                    <td className={td}>{r.promulgated}</td>
                    <td className={td}>{r.enforced}</td>
                    <td className={td}>{r.amendBy}</td>
                    <td className={td}>{r.pending}</td>
                    <td className={td}>{r.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。e-Gov 法令API v2 の laws（law_info・current_revision_info）と law_revisions（current_revision_status が UnEnforced のもの）から2026年12月11日に取得しました。「現行版の改正施行日」は、2026年12月11日時点で施行中の版の基になった改正の施行日です。「未施行の改正」は e-Gov に登録されているものに限られ、今後の国会で成立する改正は含みません。「主な内容」は当サイトの要約です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            取得結果から、当サイトでは次の点を確認しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>2026年10月1日施行の令和7年法律第63号により、男女雇用機会均等法、育児・介護休業法、労働施策総合推進法、パートタイム・有期雇用労働法、労働者派遣法の5法令が同じ日に改正されていました</li>
            <li>労働施策総合推進法では、職場のパワーハラスメントに関する雇用管理上の措置が第31条、顧客等の言動に関する措置が第33条に置かれています。古い解説記事で「第30条の2」と記載されている場合は、条番号が現行版と異なる可能性があります</li>
            <li>労働契約法の現行版は2020年4月1日施行の改正にもとづくもので、e-Gov に登録された未施行の改正はありませんでした</li>
            <li>労働基準法は2026年7月17日施行の改正が現行版で、さらに2027年4月1日以降に施行される改正が2件登録されていました</li>
          </ul>
        </section>

        <section id="scene" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・退職の場面と関係する条文の対応表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、エンジニアの転職で起こりやすい場面ごとに、関係する条文を e-Gov の現行の原文で確認し、次の表にまとめました。条文の要点は当サイトによる要約ですので、正確な文言は次の節と e-Gov の原文でご確認ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>場面</th>
                  <th className={th}>関係する条文</th>
                  <th className={th}>条文の要点</th>
                  <th className={th}>詳しい記事</th>
                </tr>
              </thead>
              <tbody>
                {sceneRows.map((r) => (
                  <tr key={r.scene}>
                    <td className={td}>{r.scene}</td>
                    <td className={td}>{r.law}</td>
                    <td className={td}>{r.point}</td>
                    <td className={td}>
                      {r.link ? (
                        <Link href={r.link} className="text-blue-600 hover:underline">関連記事</Link>
                      ) : (
                        "－"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日確認）。条文は e-Gov 法令API v2 で取得した現行版（労働基準法 2026年7月17日施行版、労働基準法施行規則 2026年4月1日施行版、労働契約法 2020年4月1日施行版、民法 2026年6月24日施行版、職業安定法 2026年4月1日施行版、賃金の支払の確保等に関する法律 2025年6月1日施行版）によります。</p>
        </section>

        <section id="articles" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職者が原文で確認しておきたい条文</h2>

          <h3 className="text-lg font-bold text-slate-800 mb-2">求人・内定の段階：職業安定法第5条の3、労働基準法第15条</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法第5条の3第1項は、公共職業安定所、職業紹介事業者、労働者の募集を行う者などは、職業紹介や募集に当たり、求職者に対し「その者が従事すべき業務の内容及び賃金、労働時間その他の労働条件を明示しなければならない」と定めています。同条第3項は、明示した内容を変更して労働契約を結ぼうとする場合に、変更する内容を明示するよう求めています。転職エージェント経由で応募する場合も、紹介を行う事業者に明示の義務がかかります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第15条第1項は、使用者は労働契約の締結に際し、賃金、労働時間その他の労働条件を明示しなければならないと定めています。労働基準法施行規則第5条は、明示する事項として、契約期間、就業の場所及び従事すべき業務（変更の範囲を含む）、始業・終業の時刻や所定労働時間を超える労働の有無、賃金の決定・計算・支払の方法、退職に関する事項（解雇の事由を含む）などを挙げ、このうち昇給を除く主要な事項は書面の交付（労働者が希望した場合は電子メール等も可）で明示するものとしています。確かめよう労働条件（厚生労働省）は、書面で示されない場合は書面の交付を求め、疑問点は確かめることが大切であると案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            同条第2項は「明示された労働条件が事実と相違する場合においては、労働者は、即時に労働契約を解除することができる」と定めています。入社後の実態との違いが判明しやすい試用期間中の扱いは<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link>で、残業の扱いは<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link>や<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職と管理監督者の判断基準</Link>でご説明しています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">退職の申出：民法第627条・第628条</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            民法第627条第1項は「当事者が雇用の期間を定めなかったときは、各当事者は、いつでも解約の申入れをすることができる。この場合において、雇用は、解約の申入れの日から二週間を経過することによって終了する。」と定めています。期間の定めがある雇用については、同法第628条が、やむを得ない事由があるときは直ちに契約を解除できると定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            確かめよう労働条件（厚生労働省）は、労働者には原則として退職の自由があるとしたうえで、期間の定めのない労働契約では原則として2週間前までに申し入れることと定められていること（民法第627条第1項）、一般的に就業規則等に退職の手続が定められていることを案内しています。円満に退職するための実務上の進め方は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link>で、退職時の有給休暇の消化は<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">退職時の有給消化</Link>でご説明しています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">退職時の書類と精算：労働基準法第22条・第23条、賃確法第6条</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第22条第1項は、労働者が退職の場合に、使用期間、業務の種類、その事業における地位、賃金又は退職の事由（退職の事由が解雇の場合はその理由を含む）について証明書を請求した場合、使用者は遅滞なくこれを交付しなければならないと定めています。同条第3項により、証明書には労働者の請求しない事項を記入してはなりません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            同法第23条第1項は、労働者の退職の場合、権利者の請求があったときは、使用者は7日以内に賃金を支払い、積立金、保証金、貯蓄金その他名称の如何を問わず労働者の権利に属する金品を返還しなければならないと定めています。賃金の支払の確保等に関する法律第6条第1項と同法施行令第1条により、退職した労働者の賃金（退職手当を除く）を退職の日（支払期日が退職の日より後の場合はその支払期日）までに支払わなかった事業主は、年14.6%の遅延利息を支払う必要があります。未払いの残業代の計算と請求期限は<Link href="/knowledge/service-zangyo/" className="text-blue-600 hover:underline">サービス残業は違法</Link>でご説明しています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">解雇：労働基準法第20条、労働契約法第16条</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第20条第1項は、使用者は労働者を解雇しようとする場合、少なくとも30日前に予告をしなければならず、30日前に予告をしない場合は30日分以上の平均賃金を支払わなければならないと定めています（天災事変その他やむを得ない事由で事業の継続が不可能となった場合と、労働者の責に帰すべき事由に基づいて解雇する場合を除く）。同条第2項により、1日について平均賃金を支払った場合は、その日数分だけ予告期間を短縮できます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            労働契約法第16条は「解雇は、客観的に合理的な理由を欠き、社会通念上相当であると認められない場合は、その権利を濫用したものとして、無効とする。」と定めています。退職勧奨を受けた場合の考え方や、自己都合退職・合意退職との違いは<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>でご説明しています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">退職後の競業・違約金：労働基準法第16条</h3>
          <p className="text-slate-600 leading-relaxed">
            労働基準法第16条は「使用者は、労働契約の不履行について違約金を定め、又は損害賠償額を予定する契約をしてはならない。」と定めています。退職後に同業他社へ転職しない旨の誓約（競業避止義務）は、この条文とは別の論点として、裁判例などにもとづいて有効性が判断されます。判断基準は<Link href="/knowledge/non-compete/" className="text-blue-600 hover:underline">競業避止義務とは</Link>でご説明しています。
          </p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働条件のトラブルの相談先と根拠法</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>労働基準監督署：労働基準法第104条第1項により、事業場に同法違反の事実がある場合、労働者はその事実を行政官庁または労働基準監督官に申告できます。同条第2項により、申告を理由とする解雇その他の不利益な取扱いは禁止されています</li>
            <li>都道府県労働局（総合労働相談コーナー）：個別労働関係紛争の解決の促進に関する法律第3条により、都道府県労働局長は労働者・求職者・事業主に対し、情報の提供、相談その他の援助を行います。同法第4条により助言・指導を、第5条により紛争調整委員会によるあっせんを行います。援助やあっせんを求めたことを理由とする解雇その他の不利益な取扱いは禁止されています（第4条第3項、第5条第2項）</li>
            <li>裁判所：労働審判法にもとづく労働審判手続があります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            職場のハラスメントについては、労働施策総合推進法、男女雇用機会均等法、育児・介護休業法がそれぞれ事業主の措置を定めています。種類ごとの根拠法と相談件数は<Link href="/knowledge/harassment-types/" className="text-blue-600 hover:underline">ハラスメントの種類一覧</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職を伝える時期と進め方：<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link></li>
            <li>自己都合退職・合意退職・退職勧奨の違い：<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link></li>
            <li>退職時の有給休暇：<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">退職時の有給消化</Link></li>
            <li>入社後の試用期間の扱い：<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間とは</Link></li>
            <li>みなし労働時間の制度：<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制とは</Link></li>
            <li>管理監督者の判断基準：<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職と管理監督者</Link></li>
            <li>未払い残業代：<Link href="/knowledge/service-zangyo/" className="text-blue-600 hover:underline">サービス残業は違法</Link></li>
            <li>職場のハラスメント：<Link href="/knowledge/harassment-types/" className="text-blue-600 hover:underline">ハラスメントの種類一覧</Link></li>
            <li>退職後の同業他社への転職：<Link href="/knowledge/non-compete/" className="text-blue-600 hover:underline">競業避止義務とは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月11日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 法令一覧（例：労働基準法）：<a href="https://laws.e-gov.go.jp/api/2/laws?law_title=%E5%8A%B4%E5%83%8D%E5%9F%BA%E6%BA%96%E6%B3%95" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/laws?law_title=労働基準法</a></li>
            <li>e-Gov 法令API v2 改正履歴（例：労働基準法）：<a href="https://laws.e-gov.go.jp/api/2/law_revisions/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_revisions/322AC0000000049</a></li>
            <li>e-Gov 法令検索 労働基準法：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov 法令検索 労働基準法施行規則：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov 法令検索 労働契約法：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov 法令検索 労働組合法：<a href="https://laws.e-gov.go.jp/law/324AC0000000174" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/324AC0000000174</a></li>
            <li>e-Gov 法令検索 労働関係調整法：<a href="https://laws.e-gov.go.jp/law/321AC0000000025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/321AC0000000025</a></li>
            <li>e-Gov 法令検索 民法：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>e-Gov 法令検索 職業安定法：<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000141</a></li>
            <li>e-Gov 法令検索 賃金の支払の確保等に関する法律：<a href="https://laws.e-gov.go.jp/law/351AC0000000034" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/351AC0000000034</a></li>
            <li>e-Gov 法令検索 賃金の支払の確保等に関する法律施行令：<a href="https://laws.e-gov.go.jp/law/351CO0000000169" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/351CO0000000169</a></li>
            <li>e-Gov 法令検索 個別労働関係紛争の解決の促進に関する法律：<a href="https://laws.e-gov.go.jp/law/413AC0000000112" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/413AC0000000112</a></li>
            <li>e-Gov 法令検索 労働施策総合推進法：<a href="https://laws.e-gov.go.jp/law/341AC0000000132" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/341AC0000000132</a></li>
            <li>厚生労働省「我が国の労使関係法制の基本的な枠組み」（PDF）：<a href="https://www.mhlw.go.jp/content/000843082.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/000843082.pdf</a></li>
            <li>厚生労働省 確かめよう労働条件「労働条件の明示」：<a href="https://www.check-roudou.mhlw.go.jp/study/roudousya_roudoujouken.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/study/roudousya_roudoujouken.html</a></li>
            <li>厚生労働省 確かめよう労働条件「退職、解雇、雇止めなど」：<a href="https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの退職の伝え方【切り出し方・引き止め対応・引き継ぎ】", href: "/knowledge/resignation/" },
              { name: "依願退職とは【自己都合退職・合意退職・退職勧奨との違い】", href: "/knowledge/igan-taishoku/" },
              { name: "退職時の有給消化【時季変更権・買い取り・拒否への対処】", href: "/knowledge/paid-leave/" },
              { name: "競業避止義務とは【エンジニアの転職で知るべき判断基準】", href: "/knowledge/non-compete/" },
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
