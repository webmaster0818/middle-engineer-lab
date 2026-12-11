import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "面接で座右の銘・最近読んだ本を聞かれたら｜厚生労働省の「就職差別につながるおそれ」がある14事項と答え方【2026年】";
const DESCRIPTION =
  "面接で聞かれる座右の銘・最近読んだ本（愛読書）・尊敬する人物は、厚生労働省が思想・信条にかかわる事項とし、尋ねると就職差別につながるおそれがあるとしています。14事項との対応表、職業安定法と指針、聞かれた場合の答え方と相談先を整理しました。";
const URL = "/knowledge/interview-motto-books/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "official", label: "厚生労働省の位置づけ：就職差別につながるおそれがある14事項" },
  { id: "law", label: "法令と指針：職業安定法第5条の5と平成11年労働省告示第141号" },
  { id: "mapping", label: "面接でよくある質問と14事項の対応表（当サイト作成）" },
  { id: "stats", label: "ハローワークが把握した不適切な事象の件数" },
  { id: "answer", label: "面接で聞かれたときの対応" },
  { id: "examples", label: "答え方の例（当サイト作成）" },
  { id: "difference", label: "業務に関係する質問との違い" },
  { id: "consult", label: "相談できる窓口" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "面接で座右の銘を聞かれるのは問題ないのですか？",
    a: "厚生労働省「公正な採用選考の基本」は、「人生観、生活信条などに関すること」を本来自由であるべき事項（思想・信条にかかわること）とし、面接で尋ねるなどして把握することは就職差別につながるおそれがあるとしています。大阪労働局は、就職差別につながるおそれのある不適切な質問の例として「あなたの信条としている言葉は何ですか。」を挙げています。座右の銘を尋ねる質問は、この例と同じ性質の質問と当サイトでは整理しています。",
  },
  {
    q: "「最近読んだ本は何ですか」と聞かれたら答えなければいけませんか？",
    a: "答える義務はありません。厚生労働省は「購読新聞・雑誌・愛読書などに関すること」を面接で尋ねるなどして把握することは就職差別につながるおそれがあるとしています。答える場合は、業務に関係する分野の学習内容に絞って話すこともできます。答えないことや話題を変えることが選考にどう影響するかは企業によって異なり、当サイトでは判断できません。",
  },
  {
    q: "尊敬する人物を聞くことも同じ扱いですか？",
    a: "同じ扱いです。「尊敬する人物に関すること」は、厚生労働省が示す14事項のうち、本来自由であるべき事項（思想・信条にかかわること）の一つとして明記されています。",
  },
  {
    q: "中途採用の面接にも当てはまりますか？",
    a: "当てはまります。厚生労働省「公正な採用選考の基本」は新卒・中途を区別せず、採用選考全般について示しています。職業安定法第5条の5と平成11年労働省告示第141号の指針も、求人者や労働者の募集を行う者、職業紹介事業者などを対象としており、新卒採用に限ったものではありません。",
  },
  {
    q: "不適切な質問をされたらどこに相談できますか？",
    a: "厚生労働省の公正採用選考特設サイトは、このような質問があった場合は最寄りのハローワーク（公共職業安定所）または都道府県労働局に問い合わせるよう案内しています。転職エージェントを通じて応募している場合は、担当者に伝えることもできます。職業紹介事業者も同じ指針の対象です。",
  },
  {
    q: "企業が思想・信条にかかわる情報を集めることは一切認められないのですか？",
    a: "指針第5の1(2)は、思想及び信条を収集してはならない個人情報として挙げていますが、「特別な職業上の必要性が存在することその他業務の目的の達成に必要不可欠であって、収集目的を示して本人から収集する場合」は例外としています。どのような場合が例外に当たるかは個別の判断になるため、疑問がある場合はハローワークや労働局に相談するのが確実です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 厚生労働省「公正な採用選考の基本」（3）採用選考時に配慮すべき事項の原文どおり（2026年12月11日確認）
const fourteen: { group: string; items: string[] }[] = [
  {
    group: "a．本人に責任のない事項の把握",
    items: [
      "本籍・出生地に関すること（注：「戸籍謄(抄)本」や本籍が記載された「住民票(写し)」を提出させることはこれに該当します）",
      "家族に関すること（職業、続柄、健康、病歴、地位、学歴、収入、資産など）",
      "住宅状況に関すること（間取り、部屋数、住宅の種類、近隣の施設など）",
      "生活環境・家庭環境などに関すること",
    ],
  },
  {
    group: "b．本来自由であるべき事項（思想・信条にかかわること）の把握",
    items: [
      "宗教に関すること",
      "支持政党に関すること",
      "人生観、生活信条などに関すること",
      "尊敬する人物に関すること",
      "思想に関すること",
      "労働組合（加入状況や活動歴など）、学生運動などの社会運動に関すること",
      "購読新聞・雑誌・愛読書などに関すること",
    ],
  },
  {
    group: "c．採用選考の方法",
    items: [
      "身元調査などの実施（注：「現住所の略図等を提出させること」は生活環境などを把握したり身元調査につながる可能性があります）",
      "本人の適性・能力に関係ない事項を含んだ応募書類の使用",
      "合理的・客観的に必要性が認められない採用選考時の健康診断の実施",
    ],
  },
];

// 当サイト作成。分類は厚生労働省の14事項の原文、公式の質問例は大阪労働局・厚生労働省公正採用選考特設サイトの記載による
const mappingRows: { q: string; item: string; example: string; note: string }[] = [
  {
    q: "座右の銘は何ですか",
    item: "b 人生観、生活信条などに関すること",
    example: "「あなたの信条としている言葉は何ですか。」（大阪労働局）",
    note: "座右の銘は「信条としている言葉」と同じ性質の質問と当サイトでは整理しています",
  },
  {
    q: "最近読んだ本・愛読書は何ですか",
    item: "b 購読新聞・雑誌・愛読書などに関すること",
    example: "「あなたは、どんな本を愛読していますか。」（大阪労働局）／「あなたの購読新聞や愛読書があれば教えてください」（厚生労働省特設サイト）",
    note: "「最近読んだ本」も、読書の内容から思想・信条を推し量ることにつながる点で愛読書と同じ扱いと当サイトでは整理しています",
  },
  {
    q: "尊敬する人物は誰ですか",
    item: "b 尊敬する人物に関すること",
    example: "「尊敬する人物を言ってください。」（大阪労働局）",
    note: "14事項に明記されています",
  },
  {
    q: "購読している新聞は何ですか",
    item: "b 購読新聞・雑誌・愛読書などに関すること",
    example: "「あなたの家では、何新聞を読んでいますか。」（大阪労働局）",
    note: "14事項に明記されています",
  },
  {
    q: "今の社会をどう思いますか／自分の生き方をどう考えていますか",
    item: "b 人生観、生活信条などに関すること／思想に関すること",
    example: "「あなたは、今の社会をどう思いますか。」「あなたは、自分の生き方についてどう考えていますか。」（大阪労働局）",
    note: "「最近気になるニュース」も、政治・社会問題への考えを尋ねる形になると同じ性質を持ちます（当サイトの整理）",
  },
  {
    q: "将来、どんな人になりたいですか",
    item: "b 人生観、生活信条などに関すること",
    example: "「将来、どんな人になりたいと思いますか。」（大阪労働局）",
    note: "大阪労働局は思想・信条等に関する質問例に含めています。職務上のキャリアの見通しを尋ねる質問とは区別して考えられます（当サイトの整理）",
  },
  {
    q: "選挙には行きましたか／支持政党はありますか",
    item: "b 支持政党に関すること",
    example: "「先日行われた選挙には行きましたか」（厚生労働省特設サイト）",
    note: "14事項に明記されています",
  },
  {
    q: "労働組合をどう思いますか",
    item: "b 労働組合、学生運動などの社会運動に関すること",
    example: "「労働組合をどう思いますか。」（大阪労働局）",
    note: "14事項に明記されています",
  },
  {
    q: "ご家族のお仕事は何ですか",
    item: "a 家族に関すること",
    example: "「ご家族のお仕事について教えてください」（厚生労働省特設サイト）",
    note: "令和6年度にハローワークが把握した事象で最も多い分類です",
  },
  {
    q: "ご出身はどちらですか／ずっと今の住所に住んでいますか",
    item: "a 本籍・出生地に関すること",
    example: "「生まれてから、ずっと現住所に住んでいるのですか。」（大阪労働局）",
    note: "厚生労働省のQ&Aにも、面接で出生地を質問された求職者の相談例があります",
  },
  {
    q: "お住まいは持ち家ですか",
    item: "a 住宅状況に関すること",
    example: "「あなたの住んでいる家や土地は持ち家ですか、借家ですか。」（大阪労働局）",
    note: "14事項に明記されています",
  },
];

// 厚生労働省 公正採用選考特設サイト「採用選考時に配慮すべき事項」の円グラフ（令和6年度にハローワークで把握した854件の内訳）
const statRows: { label: string; pct: string; est: string }[] = [
  { label: "家族に関すること", pct: "41.8％", est: "約357件" },
  { label: "思想・信条", pct: "9.4％", est: "約80件" },
  { label: "住宅状況", pct: "8.4％", est: "約72件" },
  { label: "本籍・出生地", pct: "7.1％", est: "約61件" },
  { label: "健康診断", pct: "0.7％", est: "約6件" },
  { label: "その他", pct: "32.6％", est: "約278件" },
];

export default function InterviewMottoBooksPage() {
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
          { name: "面接で座右の銘・最近読んだ本を聞かれたら" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          面接で座右の銘・最近読んだ本を聞かれたら｜厚生労働省の「就職差別につながるおそれ」がある14事項と答え方
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】面接で座右の銘・最近読んだ本を聞かれたときの考え方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省「公正な採用選考の基本」は、「人生観、生活信条などに関すること」「尊敬する人物に関すること」「購読新聞・雑誌・愛読書などに関すること」を、本来自由であるべき事項（思想・信条にかかわること）としています。これらを応募用紙等に記載させたり、面接で尋ねたりして把握することは、就職差別につながるおそれがあるとされています。座右の銘・最近読んだ本・尊敬する人物の質問は、この位置づけにかかわる質問です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・応募者に答える義務はありません。答えない、または業務に関係する学びに置き換えて答える、という選択肢があります</li>
              <li>・答える場合は、担当分野の技術や業務の進め方など、応募職種の仕事に関係する内容に絞ると、思想・信条に立ち入らずに済みます</li>
              <li>・職業安定法第5条の5と平成11年労働省告示第141号の指針第5は、求人者・職業紹介事業者などが「思想及び信条」を収集することを原則として認めていません（特別な職業上の必要性がある場合などを除きます）</li>
              <li>・令和6年度にハローワークが把握した就職差別につながるおそれのある事象は854件で、そのうち「思想・信条」は9.4％でした（厚生労働省 公正採用選考特設サイト）</li>
              <li>・このような質問があった場合は、最寄りのハローワークまたは都道府県労働局に相談できます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          面接で「座右の銘は何ですか」「最近読んだ本を教えてください」と聞かれ、どう答えるべきか迷う方は少なくありません。本記事では、この種の質問を厚生労働省がどのように位置づけているかを最初にご説明し、そのうえで、聞かれた場合の対応を整理しています。根拠として、厚生労働省「公正な採用選考の基本」、厚生労働省の公正採用選考特設サイト、e-Gov 法令API で取得した職業安定法の現行条文、厚生労働省法令等データベースの平成11年労働省告示第141号、大阪労働局の資料を2026年12月11日に確認しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、面接で口頭で聞かれる場面を扱います。履歴書の欄の書き方は<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>、志望動機に書く内容は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "厚生労働省「公正な採用選考の基本」",
            "厚生労働省 公正採用選考特設サイト（採用選考時に配慮すべき事項・求職者の皆様へ・Q&A）",
            "職業安定法 第5条の5・第48条の2（e-Gov 法令API）",
            "平成11年労働省告示第141号（厚生労働省法令等データベース）",
            "大阪労働局「就職差別につながるおそれのある不適切な質問の例」",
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

        <section id="official" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省の位置づけ：就職差別につながるおそれがある14事項</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「公正な採用選考の基本」は、採用選考を「応募者の基本的人権を尊重すること」「応募者の適性・能力に基づいた基準により行うこと」の2点を基本的な考え方として実施するよう求めています。そのうえで「（3）採用選考時に配慮すべき事項」として、次のaやbのような適性と能力に関係がない事項を「応募用紙等に記載させたり、面接で尋ねる、作文の題材とするなどによって把握すること」や、cのような採用選考の方法を実施することは、就職差別につながるおそれがあるとしています。公正採用選考特設サイトでは、これらを「就職差別につながるおそれがある14事項」と呼び、「これらに限られるわけではありません」と注記しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>事項（原文）</th>
                </tr>
              </thead>
              <tbody>
                {fourteen.map((g) =>
                  g.items.map((item, i) => (
                    <tr key={`${g.group}-${i}`}>
                      {i === 0 && (
                        <td className={`${td} align-top font-medium`} rowSpan={g.items.length}>{g.group}</td>
                      )}
                      <td className={td}>{item}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「公正な採用選考の基本」（3）採用選考時に配慮すべき事項。2026年12月11日確認。a・b・cの区分名と各事項は原文のとおりです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じページは、面接について「職務遂行のために必要となる適性・能力を評価する観点から、あらかじめ質問項目や評価基準を決めておき、適性と能力に関係のない事項を尋ねないよう留意しましょう」としています。また、これらの事項は「採用基準としないつもりでも、把握すれば結果としてどうしても採否決定に影響を与えることになってしまい、就職差別につながるおそれがあります」と説明しています。面接の雰囲気を和らげる目的で尋ねた場合も、この考え方は変わりません。公正採用選考特設サイトのQ&Aも、「話の流れの中でうっかりたずねた事柄や、応募者の気持ちをやわらげようとして聞いた事柄の中にも、就職差別につながるおそれのある事項が含まれたりします」としています。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令と指針：職業安定法第5条の5と平成11年労働省告示第141号</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「公正な採用選考の基本」は、個人情報保護の観点からも、職業安定法第5条の5と平成11年告示第141号により、社会的差別の原因となるおそれのある個人情報などの収集は原則として認められないとしています。また、これらの法令中の「公共職業安定所等」「職業紹介事業者等」には「労働者の募集を行う者」も含まれると注記しています。
          </p>
          <h3 className="font-bold text-slate-800 mb-2 mt-6">職業安定法第5条の5（求職者等の個人情報の取扱い）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            第1項は、公共職業安定所、職業紹介事業者、求人者、労働者の募集を行う者などが、求職者等の個人情報を収集・保管・使用するに当たっては、「その業務の目的の達成に必要な範囲内で、厚生労働省令で定めるところにより、当該目的を明らかにして」収集し、収集の目的の範囲内で保管・使用しなければならないと定めています。ただし、本人の同意がある場合その他正当な事由がある場合は、この限りでないとされています。第2項は、求職者等の個人情報を適正に管理するために必要な措置を講じることを求めています。
          </p>
          <p className="text-xs text-slate-500 mb-4">出典：職業安定法第5条の5（e-Gov 法令API、2026年4月1日施行の現行版〔令和6年法律第50号による改正後〕。2026年12月11日確認）。</p>
          <h3 className="font-bold text-slate-800 mb-2 mt-6">指針（平成11年労働省告示第141号）第5の1(2)</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法に基づく指針の「第五　求職者等の個人情報の取扱いに関する事項(法第五条の五)」の一(二)は、職業紹介事業者、求人者、労働者の募集を行う者などは、業務の目的の達成に必要な範囲内で目的を明らかにして個人情報を収集することとし、次の個人情報を収集してはならないとしています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>イ　人種、民族、社会的身分、門地、本籍、出生地その他社会的差別の原因となるおそれのある事項</li>
            <li>ロ　思想及び信条</li>
            <li>ハ　労働組合への加入状況</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、「特別な職業上の必要性が存在することその他業務の目的の達成に必要不可欠であって、収集目的を示して本人から収集する場合はこの限りでない」とされています。同じ第5の一(六)は、本人の同意を得る際には、業務の目的の達成に必要な範囲を超えて個人情報を収集することへの同意を、職業紹介や労働者の募集の条件としないことなどを求めています。
          </p>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省法令等データベース「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号。令和6年厚生労働省告示第318号までの改正を反映した版）第5の1(2)・(6)。2026年12月11日確認。</p>
          <p className="text-slate-600 leading-relaxed">
            なお、職業安定法第48条の2は、厚生労働大臣が、求人者や労働者の募集を行う者などに対し、業務の適正な運営を確保するために必要な指導及び助言をすることができると定めています。厚生労働省の公正採用選考特設サイトは、ハローワークが事業主に対して公正な採用選考の周知・啓発を行っていると説明しています。
          </p>
        </section>

        <section id="mapping" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接でよくある質問と14事項の対応表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接で聞かれることのある質問を、厚生労働省の14事項のどれに当たるかで整理しました。「公式の質問例」の列は、大阪労働局「就職差別につながるおそれのある不適切な質問の例」と、厚生労働省の公正採用選考特設サイト「求職者の皆様へ」の「採用面接時に多い不適切な質問・指示事例」に掲載されている文言をそのまま引用しています。座右の銘・最近読んだ本のように公式資料に同じ言葉がない質問は、性質の近い公式の質問例をもとに当サイトが分類しました（備考欄に記載しています）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>面接で聞かれることのある質問</th>
                  <th className={th}>該当する14事項の分類</th>
                  <th className={th}>公式の質問例（原文）</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {mappingRows.map((r) => (
                  <tr key={r.q}>
                    <td className={`${td} font-medium`}>{r.q}</td>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.example}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。分類の根拠は厚生労働省「公正な採用選考の基本」の14事項の原文です。大阪労働局のページでは、「あなたの信条としている言葉は何ですか。」「尊敬する人物を言ってください。」「あなたは、どんな本を愛読していますか。」などが「5. 思想・信条、宗教、尊敬する人物、支持政党に関する質問」の例として並んでいます。2026年12月11日確認。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            大阪労働局は、これらの質問がいけない理由として、思想・信条や宗教、支持する政党、人生観などは憲法で保障されている個人の自由権に属することがらであり、採用選考に持ち込むことは基本的人権を侵すことになると説明しています。また、直接質問する場合のほか、形を変えた質問でこれらを把握しようとすることも行うべきではないとしています。座右の銘や最近読んだ本を尋ねる質問は、この「形を変えた質問」に当たり得ると当サイトでは考えています。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハローワークが把握した不適切な事象の件数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の公正採用選考特設サイト「採用選考時に配慮すべき事項」は、応募者から「本人の適性・能力以外の事項を把握された」と指摘があったものの内訳として、令和6年度にハローワークで把握した854件の構成比を円グラフで示しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>分類</th>
                  <th className={th}>構成比（厚生労働省）</th>
                  <th className={th}>件数の目安（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {statRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={tdr}>{r.pct}</td>
                    <td className={tdr}>{r.est}</td>
                  </tr>
                ))}
                <tr>
                  <td className={`${td} font-bold`}>合計</td>
                  <td className={`${tdr} font-bold`}>100.0％</td>
                  <td className={`${tdr} font-bold`}>854件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">構成比の出典：厚生労働省 公正採用選考特設サイト「採用選考時に配慮すべき事項」の円グラフ（※令和6年度にハローワークで把握した854件の内訳）。2026年12月11日確認。件数の目安は、当サイトが854件に各構成比を掛けて四捨五入した概算です。公表されているのは構成比のみのため、実際の件数とは数件程度ずれる可能性があります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            「思想・信条」は9.4％で、854件に掛けると約80件です。最も多いのは「家族に関すること」（41.8％）で、厚生労働省は「面接の空気を和らげるために聞いてしまうケースが多いようですので、注意しましょう」としています。これらはハローワークが把握した件数であり、相談や通報に至らなかった事例は含まれません。座右の銘や愛読書を尋ねる質問がこのうち何件かは、公表資料からは分かりません。
          </p>
        </section>

        <section id="answer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接で聞かれたときの対応</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の資料は企業側に向けて「尋ねないよう留意」することを求めるもので、応募者がどう答えるべきかは定めていません。そのため、以下は公式の位置づけをもとに当サイトが整理した対応の選択肢です。どれを選ぶかは応募者ご本人の判断であり、選んだ対応が選考にどう影響するかは企業によって異なるため、当サイトでは断定できません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>対応</th>
                  <th className={th}>内容</th>
                  <th className={th}>考えられる点（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={`${td} font-medium`}>① 答えない・控える</td>
                  <td className={td}>個人的な事柄であることを伝え、回答を控える</td>
                  <td className={td}>思想・信条にかかわる情報を伝えずに済みます。面接の流れが止まるため、②のように代わりの話題を示すと会話を続けやすくなります</td>
                </tr>
                <tr>
                  <td className={`${td} font-medium`}>② 業務に関係する学びに置き換える</td>
                  <td className={td}>担当分野の技術や業務の進め方について学んでいる内容を答える</td>
                  <td className={td}>面接官が知りたいのが学習習慣や関心の方向である場合、その意図に沿った情報を、思想・信条に立ち入らずに伝えられます</td>
                </tr>
                <tr>
                  <td className={`${td} font-medium`}>③ そのまま答える</td>
                  <td className={td}>座右の銘や読んだ本をそのまま答える</td>
                  <td className={td}>話すかどうかは本人の自由です。ただし、内容によっては人生観や思想・信条を推し量られる材料になり得ます</td>
                </tr>
                <tr>
                  <td className={`${td} font-medium`}>④ 面接後に相談する</td>
                  <td className={td}>ハローワーク・都道府県労働局、転職エージェント経由の応募であれば担当者に伝える</td>
                  <td className={td}>①〜③のどれを選んだ場合でも相談できます。ハローワークは通報を受けて事業所に事実確認と啓発・指導を行っています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。④の事業所への事実確認と啓発・指導は、千葉労働局「令和5年度 人権啓発協力員会議資料」の記載（「通報があったものについては、ハローワークが事業所に事実確認を行い、必要な啓発・指導を実施」）によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            大阪労働局は、企業側から質問しないのに応募者が家族の職業などを話し出した場合について、企業は趣旨を説明し、これらのことについて話す必要はないことを一言伝えるよう求めています。応募者の側も、思想・信条にかかわる内容は、面接で話す必要のない事項であると理解しておくと、質問を受けたときに落ち着いて対応しやすくなります。
          </p>
        </section>

        <section id="examples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">答え方の例（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            以下は、前の節の①・②の対応を言葉にした当サイト作成の例です。特定の人物の体験にもとづくものではありません。〇〇・△△の部分は、ご自身の担当分野や実際に学んでいる内容に置き換えてください。事実でない内容を話すことはおすすめしません。
          </p>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg p-4">
              <p className="text-sm font-bold text-slate-800 mb-2">座右の銘を聞かれた場合（①と②の組み合わせ）</p>
              <p className="text-sm text-slate-600 leading-7">
                「座右の銘は個人的な考え方にかかわりますので、差し支えなければ、仕事で大切にしている進め方についてお話ししてもよろしいでしょうか。私は〇〇の業務で、△△を事前に確認してから着手することを心がけています。」
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-4">
              <p className="text-sm font-bold text-slate-800 mb-2">最近読んだ本を聞かれた場合（②）</p>
              <p className="text-sm text-slate-600 leading-7">
                「業務に関係するところでは、担当している〇〇の分野について、公式ドキュメントと〇〇（書名）で△△を学んでいます。現在の業務では、□□の改善に活かしています。」
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-4">
              <p className="text-sm font-bold text-slate-800 mb-2">尊敬する人物を聞かれた場合（①）</p>
              <p className="text-sm text-slate-600 leading-7">
                「特定の人物についてお答えするのは控えさせていただけますでしょうか。仕事の面では、〇〇のように△△ができるエンジニアを目標にしています。」
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成の例です。面接官の反応や選考結果を保証するものではありません。</p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業務に関係する質問との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、面接の質問項目は「職務遂行のために必要となる適性・能力」を評価する観点から決めるよう求めています。当サイトでは、次のように区別して考えるのが目安と整理しています。ただし、公式資料はこの区別を明示しておらず、個別の質問が適切かどうかの最終的な判断はハローワークや労働局に相談するのが確実です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>14事項にかかわる質問の例</th>
                  <th className={th}>職務上の能力を確認する質問の例</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>座右の銘は何ですか</td><td className={td}>チームで開発するときに、どのような進め方をしていますか</td></tr>
                <tr><td className={td}>最近読んだ本・愛読書は何ですか</td><td className={td}>担当している技術分野の知識を、どのように習得・更新していますか</td></tr>
                <tr><td className={td}>尊敬する人物は誰ですか</td><td className={td}>これまでの業務で、どのような役割を担ってきましたか</td></tr>
                <tr><td className={td}>将来、どんな人になりたいですか</td><td className={td}>入社後、どのような業務や役割に取り組みたいですか</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。右列は質問の例であり、厚生労働省が適切な質問として示したものではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            職務上の能力を確認する質問への答え方は、<Link href="/knowledge/behavioral/" className="text-blue-600 hover:underline">行動面接（STAR法）の対策</Link>や<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方</Link>でご説明しています。
          </p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">相談できる窓口</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>ハローワーク（公共職業安定所）・都道府県労働局：厚生労働省の公正採用選考特設サイト「求職者の皆様へ」は、不適切な質問があった場合や不明な点がある場合は、最寄りのハローワークまたは都道府県労働局に問い合わせるよう案内しています。同サイトのQ&Aでも、面接での質問だけでなく、応募用紙・エントリーシートの記入項目も含めて、お近くのハローワークに相談するよう案内しています</li>
            <li>転職エージェント（職業紹介事業者）：職業紹介事業者は平成11年労働省告示第141号の指針の対象であり、同じく思想及び信条を原則として収集してはならないとされています。エージェント経由で応募した企業の面接で質問された場合は、担当者に伝えることもできます</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            相談する際は、いつ、どの企業の面接で、どのような質問をされたかを記録しておくと、状況を正確に伝えやすくなります。オンライン面接での注意点は<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link>もご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>履歴書の各欄の書き方と、書く必要のない事項：<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link></li>
            <li>志望動機に書く内容と公的調査：<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link></li>
            <li>オンライン面接の通信環境と注意点：<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link></li>
            <li>面接の最後に応募者から質問する場面：<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link></li>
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
            <li>厚生労働省「公正な採用選考の基本」：<a href="https://www.mhlw.go.jp/www2/topics/topics/saiyo/saiyo1.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/www2/topics/topics/saiyo/saiyo1.htm</a></li>
            <li>厚生労働省 公正採用選考特設サイト「採用選考時に配慮すべき事項」（令和6年度にハローワークで把握した854件の内訳）：<a href="https://kouseisaiyou.mhlw.go.jp/consider.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/consider.html</a></li>
            <li>厚生労働省 公正採用選考特設サイト「求職者の皆様へ」：<a href="https://kouseisaiyou.mhlw.go.jp/jobseekers.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/jobseekers.html</a></li>
            <li>厚生労働省 公正採用選考特設サイト「Q&amp;A」：<a href="https://kouseisaiyou.mhlw.go.jp/question.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/question.html</a></li>
            <li>厚生労働省 公正採用選考特設サイト「採用選考の具体的な方法」：<a href="https://kouseisaiyou.mhlw.go.jp/methods.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/methods.html</a></li>
            <li>e-Gov 法令API「職業安定法」（第5条の5・第48条の2。2026年4月1日施行版）：<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000141</a></li>
            <li>厚生労働省法令等データベース「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号）：<a href="https://www.mhlw.go.jp/web/t_doc?dataId=00005680&amp;dataType=0&amp;pageNo=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/web/t_doc?dataId=00005680&amp;dataType=0&amp;pageNo=1</a></li>
            <li>大阪労働局「就職差別につながるおそれのある不適切な質問の例」：<a href="https://jsite.mhlw.go.jp/osaka-roudoukyoku/hourei_seido_tetsuzuki/shokugyou_shoukai/hourei_seido/kosei/futeki.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/osaka-roudoukyoku/hourei_seido_tetsuzuki/shokugyou_shoukai/hourei_seido/kosei/futeki.html</a></li>
            <li>千葉労働局「令和5年度 千葉労働局人権啓発協力員会議資料」（ハローワークによる事実確認と啓発・指導の記載）：<a href="https://jsite.mhlw.go.jp/chiba-roudoukyoku/content/contents/001591676.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/chiba-roudoukyoku/content/contents/001591676.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの履歴書テンプレート", href: "/knowledge/rirekisho-template/" },
              { name: "志望動機の作り方", href: "/knowledge/motivation-letter/" },
              { name: "Web面接の対策", href: "/knowledge/web-interview/" },
              { name: "面接の逆質問", href: "/knowledge/reverse-questions/" },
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
