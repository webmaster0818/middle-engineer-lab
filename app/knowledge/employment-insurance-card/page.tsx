import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "雇用保険被保険者証は転職で必要？｜転職先に出す理由・会社保管の確認・紛失時の再交付を雇用保険法施行規則で確認【2026年】";
const DESCRIPTION =
  "雇用保険被保険者証は、被保険者番号を転職先に引き継ぐための書類です。雇用保険法施行規則第6条・第10条の原文、再交付の窓口・郵送・電子申請と必要書類、マイナポータルでの番号確認、番号が複数ある場合の統一、2027年1月4日からの変更を整理しました。";
const URL = "/knowledge/employment-insurance-card/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "what", label: "雇用保険被保険者証とは（交付の根拠と記載事項）" },
  { id: "why", label: "転職先に提出する理由：被保険者番号の引継ぎ" },
  { id: "where", label: "被保険者証は誰が持っているか（会社保管の場合）" },
  { id: "table", label: "場面別の根拠条文・窓口・必要書類（当サイト作成）" },
  { id: "number", label: "被保険者番号が記載されている書類（当サイトの様式確認）" },
  { id: "reissue", label: "紛失・損傷したときの再交付" },
  { id: "mynaportal", label: "マイナポータルでの確認と2027年1月4日からの変更" },
  { id: "duplicate", label: "被保険者番号が複数ある場合" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職のとき、雇用保険被保険者証は必ず提出しなければなりませんか？",
    a: "雇用保険法施行規則第6条第7項は、被保険者証の交付を受けた人が新たに被保険者となったときは、速やかに被保険者証をその事業主に「提示」しなければならないと定めています。転職先の会社は、ハローワークへ提出する資格取得届に、直近に交付された被保険者証の被保険者番号を記載します（同条第1項）。原本の提出か、写しや番号の申告でよいかは、転職先の会社の手続きによって異なります。",
  },
  {
    q: "雇用保険被保険者証が手元にありません。どこにありますか？",
    a: "被保険者証の交付は、事業主を通じて行うことができると定められています（雇用保険法施行規則第10条第2項）。ハローワーク犬山（愛知労働局）の案内では、紛失防止などの理由で事業所が保管し、退職時に渡す例も多いとされています。まず前の勤務先（在職中であれば現在の勤務先）の担当者に保管の有無を確認してください。",
  },
  {
    q: "紛失した場合、どこで再交付を受けられますか？",
    a: "公共職業安定所（ハローワーク）に雇用保険被保険者証再交付申請書（様式第8号）と本人確認書類を提出して再交付を受けます（雇用保険法施行規則第10条第3項）。ハローワーク犬山の案内では、どこのハローワークでも手続きができ、窓口では原則即日発行とされています。千葉労働局・群馬労働局は郵送での申請も受け付けており、交付まで2週間程度かかるとしています。電子申請（e-Gov）にも対応しています。",
  },
  {
    q: "被保険者番号は電話で教えてもらえますか？",
    a: "千葉労働局・群馬労働局・ハローワーク犬山は、いずれも電話では被保険者番号に回答できないと案内しています。番号を確認する方法は、手元の書類（離職票－1、資格取得確認通知書、資格喪失確認通知書など）を見る、マイナポータルで雇用保険の情報を表示する、本人確認書類を持ってハローワークで再交付を受ける、のいずれかです。",
  },
  {
    q: "マイナポータルで被保険者番号を確認できますか？",
    a: "厚生労働省のリーフレットは、マイナポータルの「わたしの情報」から「雇用保険」を選んで最新の情報を取得すると、現在の事業所名と被保険者番号が表示されると案内しています。表示されない場合は、マイナンバーがハローワークに正しく登録されていない可能性があります。また、2027年1月4日からは、電子申請で行われた手続きに限り、雇用保険被保険者証（新規取得を除く）もマイナポータルで直接確認できるようになると案内されています。",
  },
  {
    q: "退職するとき、雇用保険被保険者証は会社に返す必要がありますか？",
    a: "返す必要はありません。被保険者証（様式第7号）の注意書きには、新たに他の事業主に雇用され被保険者となったときに新しい勤務先に提示するものであるから大切に保管すること、と記載されています。退職時に返却が必要なのは健康保険の資格確認書などで、雇用保険被保険者証とは別の書類です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：雇用保険法・同法施行規則（e-Gov法令API v2、2026年12月13日時点の現行条文）と
// 厚生労働省・労働局・ハローワークの案内（2026年12月13日確認）から整理
const sceneRows: { scene: string; basis: string; window: string; docs: string }[] = [
  {
    scene: "転職先に入社し、雇用保険の被保険者となった",
    basis: "雇用保険法施行規則 第6条第7項（被保険者証の提示）、第6条第1項（資格取得届に被保険者番号を記載、翌月10日まで）",
    window: "転職先の会社（会社がハローワークへ届出）",
    docs: "雇用保険被保険者証（提示）。原本・写しのどちらを求めるかは会社によります",
  },
  {
    scene: "入社後に新しい被保険者証・確認通知書を受け取る",
    basis: "雇用保険法 第9条、同法施行規則 第9条第1項・第10条第1項・第2項（事業主を通じて交付できる）",
    window: "ハローワークから会社を通じて交付",
    docs: "本人が用意するものはありません",
  },
  {
    scene: "被保険者証を紛失・損傷した",
    basis: "雇用保険法施行規則 第10条第3項、様式第8号",
    window: "ハローワーク窓口（郵送・e-Gov電子申請も可）",
    docs: "雇用保険被保険者証再交付申請書、本人確認書類（運転免許証、資格確認書など）。損傷の場合は損傷した被保険者証",
  },
  {
    scene: "代理人（会社の担当者など）が再交付を申請する",
    basis: "雇用保険法施行規則 第10条第3項（千葉労働局・群馬労働局の案内）",
    window: "ハローワーク窓口",
    docs: "申請書、委任状（任意様式）、代理人の本人確認書類、本人の本人確認書類の写し",
  },
  {
    scene: "雇用保険に加入しているか分からない",
    basis: "雇用保険法 第8条（確認の請求）、同法施行規則 第8条（文書又は口頭。被保険者証の交付を受けた人は提出）",
    window: "勤務先（または前の勤務先）の所在地を管轄するハローワーク",
    docs: "請求書（口頭でも可）、証拠があればその書類、交付済みの被保険者証",
  },
  {
    scene: "被保険者番号だけを確認したい",
    basis: "雇用保険法施行規則 様式第6号・第6号の2・第6号の3（番号の記載欄）",
    window: "手元の書類、マイナポータル、ハローワーク窓口（電話では回答されません）",
    docs: "窓口では本人確認書類",
  },
  {
    scene: "被保険者番号が複数あると分かった",
    basis: "雇用保険法施行規則 様式第7号 第2面の注意3（二重交付の注意）。統一の手続を定めた条文はありません",
    window: "ハローワーク（会社を通じて申し出ることもできます）",
    docs: "番号の統一を申し出る書類（労働局ごとの様式）、過去の職歴が分かるもの",
  },
];

// 当サイト確認：e-Gov法令API v2 の添付様式PDF（雇用保険法施行規則、2026年10月22日施行版）
const numberDocRows: { doc: string; form: string; who: string; when: string }[] = [
  { doc: "雇用保険被保険者証", form: "様式第7号（第10条関係）", who: "本人（会社を通じて交付されることがあります）", when: "被保険者となったことの確認時" },
  { doc: "雇用保険被保険者資格取得確認通知書（被保険者通知用）", form: "様式第6号の2(2)（第9条関係）", who: "本人", when: "入社後の資格取得の確認時" },
  { doc: "雇用保険被保険者資格喪失確認通知書（被保険者通知用）", form: "様式第6号の3(2)（第9条関係）", who: "本人", when: "退職後の資格喪失の確認時" },
  { doc: "離職票－1（資格喪失確認通知書（被保険者通知用）を兼ねる）", form: "様式第6号(1)（第7条関係）", who: "本人", when: "離職票の交付を希望した場合の退職後" },
];

export default function EmploymentInsuranceCardPage() {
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
          { name: "雇用保険被保険者証と転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          雇用保険被保険者証は転職で必要？｜転職先に出す理由・会社保管の確認・紛失時の再交付を雇用保険法施行規則で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職時の雇用保険被保険者証</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              雇用保険被保険者証は、転職先の会社が雇用保険の加入手続きで前職と同じ被保険者番号を使うために必要な書類です。雇用保険法施行規則第6条第7項は、被保険者証の交付を受けた人が新たに被保険者となったときは、速やかに被保険者証をその事業主に提示しなければならないと定めています。手元にない場合は前の勤務先が保管していることがあり、紛失した場合はハローワークで再交付を受けられます。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・転職先の会社は、資格取得届に「直近に交付された被保険者証に記載されている被保険者番号」を記載して、入社月の翌月10日までにハローワークへ提出します（施行規則第6条第1項）</li>
              <li>・被保険者証は会社を通じて交付できるため（第10条第2項）、会社が保管し退職時に渡す例があります</li>
              <li>・紛失・損傷したときは、再交付申請書（様式第8号）と本人確認書類をハローワークに提出します（第10条第3項）。郵送・e-Gov電子申請も可能です</li>
              <li>・被保険者番号は離職票－1や資格取得・喪失の確認通知書にも記載され、マイナポータルでも表示できます。電話では回答されません</li>
              <li>・2027年1月4日から、電子申請で行われた手続きに限り、被保険者証をマイナポータルで直接確認できるようになります（新規取得を除く・厚生労働省リーフレット）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、転職の場面で必要になる雇用保険被保険者証に絞って、交付・提示・再交付の根拠条文を e-Gov 法令API（v2）の現行条文で確認し、厚生労働省・都道府県労働局・ハローワークの手続き案内と照らし合わせて整理しています。条文と手続きを場面ごとに並べた対照表と、被保険者番号が記載されている書類の一覧は、当サイトが法令の様式PDFを確認して作成したものです。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          入社前にそろえる書類の全体は<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link>で、退職時に会社から受け取る書類は<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "e-Gov 法令API v2：雇用保険法 第7条・第8条・第9条・第22条・第60条の2、雇用保険法施行規則 第6条・第7条・第8条・第9条・第10条、同規則 様式第6号・第6号の2・第6号の3・第7号・第8号（2026年10月22日施行版）",
            "厚生労働省「2027年1月4日から、マイナポータルでできる雇用保険の手続きが増えます！」（令和8年11月）、「2025年1月から、『離職票』をマイナポータルで受け取れるようになります！」、マイナポータルを利用した離職票の受け取り FAQ、雇用保険の電子申請リーフレット",
            "ハローワークインターネットサービス「雇用保険の具体的な手続き」「雇用保険被保険者証再交付申請書」、よくあるご質問（雇用保険について）",
            "千葉労働局・群馬労働局・愛知労働局（ハローワーク犬山）の被保険者証の再交付の案内、石川労働局「雇用保険関係手続き 電子申請のご案内」",
            "静岡労働局「雇用保険被保険者番号統一届」、愛知労働局「雇用保険被保険者証統一願」の様式、厚生労働省「雇用保険法施行規則の一部を改正する省令案について（概要）」（e-Govパブリック・コメント）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用保険被保険者証とは（交付の根拠と記載事項）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険被保険者証は、公共職業安定所長（ハローワーク）が、労働者が雇用保険の被保険者になったことを確認したときに交付する書類です。雇用保険法施行規則第10条第1項は「公共職業安定所長は、法第九条の規定により被保険者となつたことの確認をしたときは、その確認に係る者に雇用保険被保険者証（様式第七号）を交付しなければならない」と定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで様式第7号（e-Gov法令APIの添付PDF）を確認したところ、第1面の記載事項は「被保険者番号」「被保険者氏名」「生年月日」の3項目と、交付した公共職業安定所長の名称でした。勤務先の名称や資格取得日は被保険者証そのものには記載されず、一体で交付される「雇用保険被保険者資格取得確認通知書（被保険者通知用）」（様式第6号の2）に記載されます。ハローワーク犬山の案内も、被保険者証と一体となっている確認通知書に事業所名と資格取得年月日が記載されると説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、健康保険の「被保険者証」や「資格確認書」は退職時に返却する書類ですが、雇用保険被保険者証は返却するものではありません。様式第7号第2面の注意1は、新たに他の事業主に雇用され被保険者となったときに新しい勤務先に提示するものであるから「大切に保管すること」としています。健康保険の資格確認書の返却は<Link href="/knowledge/health-insurance-card-return/" className="text-blue-600 hover:underline">保険証・資格確認書の返却と郵送</Link>でご説明しています。
          </p>
        </section>

        <section id="why" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先に提出する理由：被保険者番号の引継ぎ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職先の会社は、新しく雇った労働者が被保険者になったことを、雇用保険被保険者資格取得届でハローワークに届け出ます。雇用保険法施行規則第6条第1項は、資格取得届の記載事項に「被保険者番号（直近に交付された第十条第一項の雇用保険被保険者証…に記載されている被保険者番号をいう。…）（過去に被保険者となつたことがある者に限る。）」を含め、提出期限を被保険者となった事実のあった日の属する月の翌月10日までとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            そのうえで同条第7項は、労働者の側の義務として「被保険者証の交付を受けた者は、被保険者となつたときは、速やかに、その被保険者証をその者を雇用する事業主に提示しなければならない」と定めています。転職先から被保険者証の提出を求められるのは、この番号を資格取得届に記載するためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、パブリック・コメントに付した省令案の概要の中で「雇用保険の被保険者番号は、被保険者ごとに、原則として生涯同一のものを用いる」と説明しています。番号を引き継ぐことで、ハローワークは前職と現職の加入記録を同じ人の記録として扱えます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">加入期間の通算との関係</h3>
          <p className="text-slate-600 leading-relaxed">
            基本手当の所定給付日数を決める算定基礎期間（雇用保険法第22条第3項）と、教育訓練給付金の支給要件期間（同法第60条の2第2項）は、前職で被保険者であった期間を通算して計算します。ただし、前の会社で被保険者でなくなった日が新しく被保険者となった日の前1年の期間内にない場合や、前職の離職で基本手当を受けた場合などは、その前の期間は通算されません。通算できるかどうかは被保険者番号ではなく条文の要件で決まります。番号が分かれてしまった場合の扱いは、後述の「被保険者番号が複数ある場合」をご覧ください。失業給付の受給手続きは<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link>でご説明しています。
          </p>
        </section>

        <section id="where" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">被保険者証は誰が持っているか（会社保管の場合）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第10条第2項は「前項の規定による被保険者証の交付は、当該被保険者を雇用する事業主を通じて行うことができる」と定めています。このため、被保険者証は入社後に会社経由で渡されるのが一般的です。ハローワーク犬山（愛知労働局）の案内では、紛失防止等の理由で事業所が保管して退職時に渡される場合も多く見受けられるとされ、手元にない場合は事業所の担当者に保管の有無を確認するよう案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークインターネットサービスの「雇用保険の具体的な手続き」も、離職の際は「できれば在職中に『雇用保険被保険者証』の有無を確認してください」と案内しています。手元にない場合の確認の順序は、次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>在職中：現在の勤務先の人事・総務担当者に、会社で保管しているかを確認します</li>
            <li>退職後：前の勤務先に、退職時の書類と一緒に送付済みか、まだ保管しているかを確認します</li>
            <li>どちらにもない場合：被保険者番号が分かる別の書類（次の章）で番号を確認するか、ハローワークで再交付を受けます</li>
          </ul>
        </section>

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">場面別の根拠条文・窓口・必要書類（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の前後で雇用保険被保険者証が関わる場面を、根拠条文、手続きの窓口、必要書類の順に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>場面</th>
                  <th className={th}>根拠条文</th>
                  <th className={th}>窓口</th>
                  <th className={th}>必要書類</th>
                </tr>
              </thead>
              <tbody>
                {sceneRows.map((r) => (
                  <tr key={r.scene}>
                    <td className={td}>{r.scene}</td>
                    <td className={td}>{r.basis}</td>
                    <td className={td}>{r.window}</td>
                    <td className={td}>{r.docs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月13日）。条文は e-Gov 法令API v2 で取得した現行条文（雇用保険法は2026年5月13日施行版、雇用保険法施行規則は2026年10月22日施行版）です。窓口・必要書類は、ハローワークインターネットサービス、千葉労働局・群馬労働局・ハローワーク犬山の案内をもとにしています。郵送の受付や窓口の受付時間はハローワークによって異なるため、利用するハローワークの案内をご確認ください。
          </p>
        </section>

        <section id="number" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">被保険者番号が記載されている書類（当サイトの様式確認）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職先が必要としているのは被保険者証に記載された被保険者番号です。当サイトでは、雇用保険法施行規則の様式（e-Gov法令APIの添付PDF）を確認し、本人に交付される書類のうち「被保険者番号」の記載欄があるものを一覧にしました。被保険者証が見つからない場合でも、次の書類が手元にあれば番号を確認できます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>書類</th>
                  <th className={th}>様式</th>
                  <th className={th}>交付先</th>
                  <th className={th}>交付される時期</th>
                </tr>
              </thead>
              <tbody>
                {numberDocRows.map((r) => (
                  <tr key={r.doc}>
                    <td className={td}>{r.doc}</td>
                    <td className={td}>{r.form}</td>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト確認（2026年12月13日）。e-Gov 法令API v2 の雇用保険法施行規則（2026年10月22日施行版）に添付された様式PDFで、第1面に「被保険者番号」の記載欄があることを確かめました。事業主通知用の通知書（様式第6号の2(1)・第6号の3(1)）にも番号欄がありますが、会社に交付されるもののため除いています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            これらの書類が見当たらない場合、電話で番号を問い合わせることはできません。千葉労働局は「雇用保険の被保険者番号は、お電話ではお答えできません」、群馬労働局は「情報漏洩防止のため、お電話では検索・お答えできません」と案内しています。ハローワーク犬山も、加入状況は電話では回答できないため、本人確認資料を持って来所し、再発行の手続きで確認するよう案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            前の勤務先が雇用保険の手続きをしていたかどうか自体が不明な場合は、雇用保険法第8条に基づき、ハローワークに被保険者となったことの確認を請求できます（同法施行規則第8条：文書又は口頭）。ハローワークインターネットサービスの「よくあるご質問」も、届出が適正になされているかは被保険者証と資格取得等確認通知書で確認でき、労働者自らハローワークに照会できると案内しています。
          </p>
        </section>

        <section id="reissue" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">紛失・損傷したときの再交付</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第10条第3項は、被保険者証の交付を受けた者が被保険者証を「滅失し、又は損傷したときは、雇用保険被保険者証再交付申請書（様式第八号）に運転免許証、健康保険法…第五十一条の三第一項に規定する書面その他の被保険者証の再交付の申請をしようとする者が本人であることを証明することができる書類を添えて公共職業安定所長に提出し、被保険者証の再交付を受けなければならない」と定めています。ここでいう健康保険法第51条の3第1項の書面は、健康保険の資格確認書です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">申請書（様式第8号）に書く内容</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで様式第8号を確認したところ、記載欄は11項目でした。氏名・性別・生年月日・住所又は居所のほか、現に雇用されている事業所の名称・所在地（在職中の場合）、最後に雇用されていた事業所の名称・所在地（在職中でない場合）、最後に被保険者となった取得年月日、被保険者番号、滅失又は損傷の理由を記載します。損傷による申請の場合は、損傷した被保険者証を添えます（様式の注意1）。番号が分からない場合でも申請できますが、群馬労働局は、過去の職歴などから本人の被保険者番号が確認できない場合は再交付が行えないとし、前職について過去の複数の履歴を尋ねる場合があると案内しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">窓口・郵送・電子申請の違い</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>窓口：ハローワーク犬山の案内では、最寄りのハローワークなどどこのハローワークでも手続きでき、原則即日発行とされています。申請書はハローワークで記入することもできます</li>
            <li>本人確認書類：千葉労働局・群馬労働局の案内では、マイナンバーカード・運転免許証・官公庁発行の写真付き身分証明書のいずれか1種類、これらがない場合は住民票（住民票記載事項証明書）・個人番号通知カード・公的医療保険の被保険者証などから異なる2種類です</li>
            <li>郵送：千葉労働局・群馬労働局は、申請書、本人確認書類の写し、切手を貼った返信用封筒を記録の残る郵便で最寄りのハローワークに送るよう案内しており、交付まで2週間程度かかるとしています</li>
            <li>代理人：申請書、委任状（任意様式）、代理人の本人確認書類、本人の本人確認書類の写しが必要です（千葉労働局・群馬労働局）。群馬労働局は、事業主が被保険者証を本人に手渡す前に紛失した場合を除き、委任状が必要としています</li>
            <li>電子申請：様式第8号の注意7とハローワークインターネットサービスの様式ページに「電子申請による届出も可能」と記載されています。石川労働局の電子申請の案内では、e-Govで電子申請できる雇用保険関係手続きの一つとして「雇用保険被保険者証の再交付の申請」が挙げられています。電子申請には、マイナンバーカードなどの電子証明書が必要です（厚生労働省リーフレット）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            転職先の入社手続きに間に合わない場合は、被保険者番号だけでも先に伝えられるよう、前の章の書類やマイナポータルで番号を確認しておくと手続きが円滑です。受付時間はハローワークによって異なり、千葉労働局は平日8時30分から17時15分、群馬労働局は平日8時30分から16時と案内しています。
          </p>
        </section>

        <section id="mynaportal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">マイナポータルでの確認と2027年1月4日からの変更</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">現在：被保険者番号の表示</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の被保険者向けリーフレット（離職票のマイナポータル受取り）は、マイナポータルのアプリで「その他のわたしの情報」→「雇用保険・労災」の「雇用保険」→「最新の情報を取得」と進むと、現在の事業所名と被保険者番号が表示されると案内しています。表示されない場合や、表示された事業所が現在の勤務先でない場合は、マイナンバーがハローワークに正しく登録されていないとされ、事業所を通じて個人番号登録・変更届を提出するよう案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、厚生労働省の「マイナポータルを利用した離職票の受け取り FAQ」（Q10）は、電子申請で離職手続きを行った場合にマイナポータルで交付される公文書として、離職票－1・資格喪失確認通知書（被保険者用）、離職票－2、雇用保険被保険者期間等証明票と並べて、雇用保険被保険者証（離職手続き時に氏名変更が行われた場合のみ）を挙げています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">2027年1月4日から：被保険者証の直接確認と再交付申請</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のリーフレット「2027年1月4日から、マイナポータルでできる雇用保険の手続きが増えます！」（令和8年11月）は、これまで事業主を通じて交付されていた各通知書等をマイナポータルから直接確認できるようになるとし、1月4日から追加されるものとして「雇用保険被保険者証（新規取得を除く）」を挙げています。あわせて、雇用保険被保険者証やその他各通知書の再交付申請なども、自身のマイナポータルから手続きできるようになると案内しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>直接交付されるのは、会社が電子申請で手続きを行ったものに限られます。電子申請で行われているかは会社に確認するよう案内されています</li>
            <li>受け取るには、会社がマイナンバーをハローワークに届け出て被保険者台帳に正しく紐付いていることと、本人がマイナポータルと「雇用保険WEBサービス」を連携していることが必要です（既に連携済みの場合は再設定不要）</li>
            <li>「新規取得を除く」とされているため、初めて雇用保険に加入する場合の被保険者証は対象外です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            本記事の確認日（2026年12月13日）の時点では、この変更はまだ始まっていません。また、e-Gov法令APIで確認した範囲では、雇用保険法施行規則第10条（被保険者証の交付・再交付）の条文に、2027年1月4日を施行日とする改正は登録されていませんでした。離職票のマイナポータル受取りの条件は<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないときの対処</Link>でご説明しています。
          </p>
        </section>

        <section id="duplicate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">被保険者番号が複数ある場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            被保険者番号は原則として生涯同一とされていますが、番号が2つ以上になっている人もいます。厚生労働省の省令案の概要（パブリック・コメント）によると、最後に被保険者でなくなった日から7年経過以後に資格を再取得した人については、例外的に新規の資格取得者として届け出て新しい被保険者番号を付与する取扱いがありました。同概要は、ハローワークで過去の番号を確認できるようになったことを踏まえ、こうした人にも直近の被保険者番号の記入を求めるよう資格取得届（様式第2号）の注意書きを改める案を示していました（公布日は令和7年1月中旬の予定）。様式第7号第2面の注意3は「被保険者証は、二重に交付を受けると、不利な扱いとなることもあるので、二重に交付を受けることのないように注意すること」としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            番号の統一の手続きを定めた条文は、当サイトが雇用保険法施行規則の現行条文を確認した範囲ではありませんでした。労働局が独自の様式を公開している例として、静岡労働局の「雇用保険被保険者番号統一届」と愛知労働局の「雇用保険被保険者証統一願」があります。いずれも、残す被保険者番号と、統一される過去の番号を記入し、事業主または被保険者本人が公共職業安定所長に申請する様式です。静岡労働局の様式には「過去の被保険者番号がわからない場合は、今までの職歴について思い当たるものを全て記入してください」「履歴書等のコピーでも構いません」と記載されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            これらの様式は作成時期が古いもの（静岡は平成24年、愛知は平成29年の表示）で、現在の受付方法と異なる可能性があります。番号が複数あると分かった場合は、手元の被保険者証や確認通知書をすべて持参し、勤務先を通じて、または直接、最寄りのハローワークに申し出て手続きを確認してください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>入社時に提出する書類の全体：<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link></li>
            <li>退職時に受け取る書類と退職後の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>離職票の受取りとマイナポータル：<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないときの対処</Link></li>
            <li>失業給付の手続きに持参する書類：<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link></li>
            <li>健康保険の資格確認書の返却：<Link href="/knowledge/health-insurance-card-return/" className="text-blue-600 hover:underline">保険証・資格確認書の返却と郵送</Link></li>
            <li>入社手続きの書類と経歴の扱い：<Link href="/knowledge/career-history-falsification/" className="text-blue-600 hover:underline">職歴ロンダリングとは</Link></li>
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
            <li>e-Gov 法令API v2 雇用保険法 第8条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_8</a></li>
            <li>e-Gov 法令API v2 雇用保険法 第9条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_9</a></li>
            <li>e-Gov 法令API v2 雇用保険法 第22条：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_22" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_22</a></li>
            <li>e-Gov 法令API v2 雇用保険法 第60条の2：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_60_2" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?elm=MainProvision-Article_60_2</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 第6条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_6</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 第8条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_8</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 第9条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_9</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 第10条：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_10" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?elm=MainProvision-Article_10</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 様式第7号（第1面）：<a href="https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025898.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025898.pdf</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 様式第7号（第2面）：<a href="https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/3FH00000035684.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/3FH00000035684.pdf</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 様式第8号：<a href="https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000039418.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000039418.pdf</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 様式第6号(1)：<a href="https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025880.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025880.pdf</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 様式第6号の2(2)：<a href="https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025890.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025890.pdf</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則 様式第6号の3(2)：<a href="https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025894.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/attachment/350M50002000003_20261022_508M60000100149?src=./pict/2FH00000025894.pdf</a></li>
            <li>厚生労働省「2027年1月4日から、マイナポータルでできる雇用保険の手続きが増えます！」（PDF）：<a href="https://www.mhlw.go.jp/content/001773999.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001773999.pdf</a></li>
            <li>厚生労働省「雇用保険の電子申請」リーフレット（PDF）：<a href="https://www.mhlw.go.jp/content/001774429.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001774429.pdf</a></li>
            <li>厚生労働省「2025年1月から、『離職票』をマイナポータルで受け取れるようになります！」（被保険者向け、PDF）：<a href="https://www.mhlw.go.jp/content/11600000/001353163.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001353163.pdf</a></li>
            <li>厚生労働省「マイナポータルを利用した離職票の受け取り FAQ」（PDF）：<a href="https://www.mhlw.go.jp/content/11600000/001367146.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001367146.pdf</a></li>
            <li>厚生労働省「雇用保険法施行規則の一部を改正する省令案について（概要）」（e-Govパブリック・コメント、PDF）：<a href="https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000286281" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000286281</a></li>
            <li>ハローワークインターネットサービス「雇用保険の具体的な手続き」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html</a></li>
            <li>ハローワークインターネットサービス「雇用保険被保険者証再交付申請書」：<a href="https://hoken.hellowork.mhlw.go.jp/static/koyohohi_saikofu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hoken.hellowork.mhlw.go.jp/static/koyohohi_saikofu.html</a></li>
            <li>ハローワークインターネットサービス「よくあるご質問（雇用保険について）」：<a href="https://www.hellowork.mhlw.go.jp/help/question05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/help/question05.html</a></li>
            <li>千葉労働局「雇用保険被保険者証の再交付について」：<a href="https://jsite.mhlw.go.jp/chiba-roudoukyoku/hourei_seido_tetsuzuki/koyou_hoken/tetsuzuki/koyouhoken/koyouhoken01_0002.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/chiba-roudoukyoku/hourei_seido_tetsuzuki/koyou_hoken/tetsuzuki/koyouhoken/koyouhoken01_0002.html</a></li>
            <li>群馬労働局「雇用保険被保険者証の再交付についてご案内」：<a href="https://jsite.mhlw.go.jp/gunma-roudoukyoku/newpage_00685.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/gunma-roudoukyoku/newpage_00685.html</a></li>
            <li>愛知労働局 ハローワーク犬山「雇用保険被保険者証について」：<a href="https://jsite.mhlw.go.jp/aichi-hellowork/inuyamahihokensyasyou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aichi-hellowork/inuyamahihokensyasyou.html</a></li>
            <li>石川労働局「雇用保険関係手続き 電子申請のご案内」（PDF）：<a href="https://jsite.mhlw.go.jp/ishikawa-roudoukyoku/content/contents/001246473.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/ishikawa-roudoukyoku/content/contents/001246473.pdf</a></li>
            <li>静岡労働局「雇用保険被保険者番号統一届」（PDF）：<a href="https://jsite.mhlw.go.jp/shizuoka-roudoukyoku/var/rev0/0119/2608/201381314613.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/shizuoka-roudoukyoku/var/rev0/0119/2608/201381314613.pdf</a></li>
            <li>愛知労働局「雇用保険被保険者証統一願」（PDF）：<a href="https://jsite.mhlw.go.jp/aichi-roudoukyoku/var/rev0/0120/0070/toitsu.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aichi-roudoukyoku/var/rev0/0120/0070/toitsu.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "入社前の準備チェックリスト【提出書類・手続き・心構え】", href: "/knowledge/pre-onboarding/" },
              { name: "離職票が届かないときの対処｜会社の提出期限10日・マイナポータル受取り", href: "/knowledge/rishokuhyo-not-arrived/" },
              { name: "失業保険の必要書類｜離職票・マイナンバーカード・写真・通帳", href: "/knowledge/unemployment-insurance-documents/" },
              { name: "保険証の返却は郵送でよいか｜退職時の資格確認書の返し方", href: "/knowledge/health-insurance-card-return/" },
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
