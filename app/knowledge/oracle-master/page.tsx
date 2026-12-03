import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ORACLE MASTERの難易度｜Bronze・Silver・Gold・Platinumの試験仕様と合格ライン、受験料を公式情報で比較【2026年】";
const DESCRIPTION =
  "ORACLE MASTERの難易度を、日本オラクル公式の出題数・試験時間・合格ラインと受験料から確かめました。Bronze〜Platinumの前提資格、2019と26aiの違い、合格に必要な正答数とデータベーススペシャリスト試験との比較表を当サイトで作成しています。";
const URL = "/knowledge/oracle-master/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "grades", label: "ORACLE MASTER のグレードと前提資格（公式）" },
  { id: "spec", label: "各試験の試験仕様（公式）" },
  { id: "pass-line", label: "合格に必要な正答数（当サイト算出）" },
  { id: "platinum", label: "Platinum DBA 2019 実技試験の仕組み" },
  { id: "fee", label: "受験料と取得までの費用（当サイト集計）" },
  { id: "compare", label: "データベーススペシャリスト試験との比較（当サイト作成）" },
  { id: "passrate", label: "合格率について" },
  { id: "prepare", label: "受験する順序の決め方" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const gradeRows = [
  {
    grade: "Bronze DBA",
    v19: "Bronze DBA Oracle Database Fundamentals（1Z0-085-JPN）",
    v26: "Bronze DBA Oracle AI Database 26ai Fundamentals（1Z0-185-JPN）",
    pre: "なし",
    skill: "2019：DB の基礎知識／26ai：アーキテクチャ・基本的なDBAタスク・用語の理解",
  },
  {
    grade: "Silver DBA",
    v19: "Oracle Database Administration I（1Z0-082-JPN）",
    v26: "Oracle AI Database 26ai Administration Associate（1Z0-182-JPN）",
    pre: "なし（Bronze は前提ではありません）",
    skill: "2019：SQL の基礎知識・DB の運用管理／26ai：日常的な運用管理・障害の一次対応",
  },
  {
    grade: "Gold DBA",
    v19: "Oracle Database Administration II（1Z0-083-JPN）",
    v26: "Oracle AI Database 26ai Administration Professional（1Z0-183-JPN）",
    pre: "Silver（DBA）資格または Gold 資格（版ごとの対象は本文参照）",
    skill: "2019：バックアップ・リカバリ、マルチテナント、インストール・アップグレードなど／26ai：環境設計・構築、運用設計・管理、性能管理、障害対応",
  },
  {
    grade: "Platinum DBA",
    v19: "ORACLE MASTER Platinum DBA 2019 実技試験（2日間）",
    v26: "提供予定（2026年12月4日時点）",
    pre: "10g 以降の Gold 資格、または Gold DBA Oracle AI Database 26ai",
    skill: "ミッション・クリティカルなシステムにおける設計・構築・運用、高度な障害対応",
  },
  {
    grade: "Silver SQL",
    v19: "Oracle Database SQL（1Z0-071-JPN）",
    v26: "Oracle AI Database 26ai SQL Associate（1Z0-171-JPN）",
    pre: "なし",
    skill: "SELECT文による問合せ、DMLによるデータ操作、DDLによる表の管理",
  },
];

const specRows = [
  { exam: "Bronze DBA 2019（1Z0-085-JPN）", time: "120分", q: "70問", line: "65％", need: 46, miss: 24, per: "約1.7分" },
  { exam: "Silver DBA 2019（1Z0-082-JPN）", time: "120分", q: "72問", line: "60％", need: 44, miss: 28, per: "約1.7分" },
  { exam: "Gold DBA 2019（1Z0-083-JPN）", time: "120分", q: "68問", line: "57％", need: 39, miss: 29, per: "約1.8分" },
  { exam: "Silver SQL 2019（1Z0-071-JPN）", time: "120分", q: "78問", line: "63％", need: 50, miss: 28, per: "約1.5分" },
  { exam: "Bronze DBA 26ai（1Z0-185-JPN）", time: "120分", q: "70問", line: "65％", need: 46, miss: 24, per: "約1.7分" },
  { exam: "Silver DBA 26ai（1Z0-182-JPN）", time: "120分", q: "60問", line: "65％", need: 39, miss: 21, per: "2.0分" },
  { exam: "Gold DBA 26ai（1Z0-183-JPN）", time: "120分", q: "65問", line: "60％", need: 39, miss: 26, per: "約1.8分" },
  { exam: "Silver SQL 26ai（1Z0-171-JPN）", time: "120分", q: "60問", line: "65％", need: 39, miss: 21, per: "2.0分" },
];

const compareRows = [
  {
    item: "実施団体",
    om: "日本オラクル（Oracle University）。ベンダー資格",
    db: "IPA（国家試験）",
  },
  {
    item: "試験時間",
    om: "Bronze・Silver・Gold は各120分（ほかに受験契約の同意・アンケートの時間15〜30分以内）。Platinum 実技試験は2日間",
    db: "合計300分（科目A-1 50分・A-2 40分・B-1 90分・B-2 120分）",
  },
  {
    item: "出題形式",
    om: "Bronze・Silver・Gold は選択問題。Platinum は実機で課題を行う実技試験",
    db: "多肢選択式（四肢択一）30問＋25問、記述式（3問中2問）、記述式（2問中1問）",
  },
  {
    item: "合格基準",
    om: "57〜65％（試験により異なる）。Platinum の合格ラインは非公開",
    db: "科目A-1・A-2・B-1・B-2 が各60点以上（100点満点）",
  },
  {
    item: "前提条件",
    om: "Gold は Silver 資格、Platinum は Gold 資格が必要",
    db: "試験区分ページに受験資格の記載なし",
  },
  {
    item: "受験料（税込）",
    om: "48,593円（ピアソンVUE配信・監督付き試験、1試験）。Platinum 実技試験は255,750円",
    db: "7,500円",
  },
  {
    item: "実施時期",
    om: "ピアソンVUEのテストセンターまたはオンライン（監督付き）。Platinum は日程指定（直近は2027年2月・5月）",
    db: "2026年度はCBT方式で後期に実施（科目A-1・A-2：2027年2月20日〜3月2日）",
  },
  {
    item: "合格率",
    om: "公表されていない（当サイトの確認範囲）",
    db: "18.4％（令和7年度秋期、当サイト算出）",
  },
];

const dbTrend = [
  { year: "令和3年度秋期", applied: "10,648", examinees: "7,409", passed: "1,268", rate: "17.1" },
  { year: "令和4年度秋期", applied: "12,399", examinees: "8,445", passed: "1,486", rate: "17.6" },
  { year: "令和5年度秋期", applied: "13,121", examinees: "8,980", passed: "1,664", rate: "18.5" },
  { year: "令和6年度秋期", applied: "14,549", examinees: "10,120", passed: "1,744", rate: "17.2" },
  { year: "令和7年度秋期", applied: "14,416", examinees: "9,769", passed: "1,796", rate: "18.4" },
];

const faqs = [
  {
    q: "ORACLE MASTER の難易度はどのくらいですか？",
    a: "日本オラクルの認定試験一覧（2026年12月4日確認）では、Bronze・Silver・Gold の各試験は120分の選択問題で、合格ラインは57〜65％です。当サイトの算出では、たとえば Silver DBA 2019（72問・60％）は44問、Gold DBA 2019（68問・57％）は39問の正答が合格の目安です。上位の Gold は Silver 資格が前提で、最上位の Platinum は2日間の実技試験で合格ラインも非公開です。公式は合格率を公表していないため、グレード間の難しさは試験仕様と前提条件の違いで判断するのが確実です。",
  },
  {
    q: "ORACLE MASTER の合格率は公表されていますか？",
    a: "当サイトが確認した日本オラクルの公式ページ（ORACLE MASTER Portal、ORACLE MASTER 2019・Oracle AI Database 26ai の各ページ、認定試験一覧、各試験のページ）には、合格率の記載はありませんでした（2026年12月4日確認）。当サイトでは、公式の数値がない合格率は推測で掲載しません。比較の参考として、IPAのデータベーススペシャリスト試験の合格率は令和7年度秋期で18.4％でした（IPA「推移表」から当サイト算出）。",
  },
  {
    q: "Bronze を取らずに Silver から受験できますか？",
    a: "できます。ORACLE MASTER 2019 のページでは、Silver DBA 2019 の前提資格は「なし」とされ、Bronze が前提から外れた理由として「Silver DBA の試験範囲は Bronze DBA の試験範囲を内包しているため」と説明されています。同じページのFAQでは、初学者や基礎知識から確認したい方には Bronze DBA から、基礎を確実に習得している方には Silver DBA からの受験が勧められています。Oracle AI Database 26ai 版の Silver DBA も前提資格はなしです。",
  },
  {
    q: "Gold や Platinum の取得に研修の受講は必要ですか？",
    a: "公式ページの記載では必要ありません。ORACLE MASTER 2019 のページには「Platinum / Gold 取得のための要履修コースや、Silver 取得のための前提資格が不要になりました」と記載されています。Oracle AI Database 26ai 版も、FAQ で Gold DBA の認定に「コース受講は必須ではありません」と説明されています（2026年12月4日確認）。なお、Oracle Database 12c 資格の要履修コース修了申請は、2023年1月15日に受付を終了しています。",
  },
  {
    q: "2019 と Oracle AI Database 26ai のどちらを受験すればよいですか？",
    a: "2026年12月4日時点では、どちらの試験も認定試験一覧に掲載されています。26ai 版は、Bronze・Silver DBA がマルチテナント環境を前提とした出題になり、Silver DBA は SQL 分野から出題されなくなり、Gold DBA の出題分野にパフォーマンス管理が追加されたと公式に説明されています。Silver DBA 2019 と Silver DBA 26ai はどちらも相互の Gold の前提資格として有効です。当サイトでは、業務で使っている Oracle Database のバージョンに合わせて選ぶことを目安としてご案内しています。Platinum は2026年12月4日時点で 2019 版のみで、26ai 版は「提供予定」です。",
  },
];

export default function OracleMasterPage() {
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
          { name: "ORACLE MASTER の難易度" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ORACLE MASTERの難易度｜Bronze・Silver・Gold・Platinumの試験仕様と合格ライン、受験料を公式情報で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月4日 | 公式資料の確認日: 2026年12月4日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ORACLE MASTER の難易度</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ORACLE MASTER の Bronze・Silver・Gold は、いずれも120分の選択問題で、合格ラインは57〜65％です。上位ほど前提資格が必要になり、Gold は Silver 資格、最上位の Platinum は Gold 資格を持つ人だけが受験できる2日間の実技試験です。Platinum の合格ラインは非公開で、公式はどのグレードの合格率も公表していません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・合格に必要な正答数の目安は、Bronze DBA 2019 が70問中46問、Silver DBA 2019 が72問中44問、Gold DBA 2019 が68問中39問です（当サイト算出）</li>
              <li>・Bronze は Silver の前提ではありません。Gold・Platinum の取得に研修の受講は不要です（日本オラクル公式、2026年12月4日確認）</li>
              <li>・受験料は1試験48,593円（税込、ピアソンVUE配信の監督付き試験）、Platinum 実技試験は255,750円（税込）です</li>
              <li>・比較対象のIPAデータベーススペシャリスト試験の合格率は、令和3〜7年度秋期の5回で17.1〜18.5％でした（IPA「推移表」から当サイト算出）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          ORACLE MASTER は、日本オラクルが日本語試験で認定している Oracle Database の資格です。本記事では、Oracle University Japan の公式ページに掲載された各試験の出題数・試験時間・合格ライン、前提資格、受験料を確認し、IPAのデータベーススペシャリスト試験と同じ項目で比較しました。合格に必要な正答数、取得までの費用、IPAの試験の合格率は、公式資料の値から当サイトで算出したものです。
        </p>

        <DataNote
          surveyedAt="2026年12月4日"
          sources={[
            "日本オラクル「ORACLE MASTER Portal」「ORACLE MASTER 2019」「ORACLE MASTER Oracle AI Database 26ai」",
            "日本オラクル「認定試験一覧（日本語試験）」と各試験のページ",
            "日本オラクル「ORACLE MASTER Platinum DBA 2019 実技試験 / 移行試験」「新着ニュース」",
            "IPA「データベーススペシャリスト試験」「試験要綱 Ver.5.6」",
            "IPA 統計情報「推移表」（令和7年度）",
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

        <section id="grades" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ORACLE MASTER のグレードと前提資格（公式）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月4日時点で、ORACLE MASTER には Oracle Database 19c に対応する「ORACLE MASTER 2019」と、「ORACLE MASTER Oracle AI Database 26ai」の2つの体系があります。データベース管理者向けの Bronze DBA・Silver DBA・Gold DBA・Platinum DBA と、SQL の知識を証明する Silver SQL で構成されています。公式の資格-試験対応表を、当サイトで同じ項目に並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>グレード</th>
                  <th className={th}>2019 の試験</th>
                  <th className={th}>Oracle AI Database 26ai の試験</th>
                  <th className={th}>前提資格</th>
                  <th className={th}>証明されるスキル（公式の記載）</th>
                </tr>
              </thead>
              <tbody>
                {gradeRows.map((r) => (
                  <tr key={r.grade}>
                    <td className={td}>{r.grade}</td>
                    <td className={td}>{r.v19}</td>
                    <td className={td}>{r.v26}</td>
                    <td className={td}>{r.pre}</td>
                    <td className={td}>{r.skill}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：日本オラクル「ORACLE MASTER 2019」「ORACLE MASTER Oracle AI Database 26ai」の資格-試験対応表、各試験のページ（2026年12月4日確認）。表は当サイトが作成しました。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Gold の前提資格は、試験のページで次のように定められています。Gold DBA 2019（1Z0-083-JPN）は、Silver DBA 2019、Silver DBA Oracle AI Database 26ai、Oracle Database 12c・11g・10g の Silver 資格、または同じく 12c・11g・10g の Gold 資格のいずれかです。Gold DBA 26ai（1Z0-183-JPN）は、Silver DBA Oracle AI Database 26ai、Silver DBA 2019、12c・11g の Silver 資格、Gold DBA 2019、12c・11g の Gold 資格のいずれかです。Silver SQL は、どちらの版も Gold の前提資格に含まれていません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ORACLE MASTER 2019 のページでは、制度の特徴として「Platinum / Gold 取得のための要履修コースや、Silver 取得のための前提資格が不要になりました」と説明されています。26ai 版でも、Gold DBA の認定に「コース受講は必須ではありません」とされています。なお、認定試験一覧の注記によると、ORACLE MASTER として認定されるには日本語で受験する必要があり、英語で受験した場合は Oracle Certification Program の認定のみが対象となります。
          </p>
        </section>

        <section id="spec" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">各試験の試験仕様（公式）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本オラクルの認定試験一覧と各試験のページに記載された仕様を、当サイトで同じ項目に並べました。出題形式はいずれも「選択問題」です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験（試験番号）</th>
                  <th className={tdr}>試験時間</th>
                  <th className={tdr}>出題数</th>
                  <th className={tdr}>合格ライン</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map((r) => (
                  <tr key={r.exam}>
                    <td className={td}>{r.exam}</td>
                    <td className={tdr}>{r.time}</td>
                    <td className={tdr}>{r.q}</td>
                    <td className={tdr}>{r.line}</td>
                  </tr>
                ))}
                <tr>
                  <td className={td}>Platinum DBA 2019 実技試験（19cOCM）</td>
                  <td className={tdr}>2日間</td>
                  <td className={tdr}>－</td>
                  <td className={tdr}>非公開</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：日本オラクル「認定試験一覧（日本語試験）」および各試験のページ（2026年12月4日確認）。認定試験一覧には「下表の試験時間のほか、試験受験時には受験契約の同意やアンケートのための時間(15～30分以内)が必要です」と注記されています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Bronze・Silver・Gold の試験時間はすべて120分で、違いは出題数と合格ラインです。合格ラインは Gold DBA 2019 が57％と最も低く、Bronze（両版）と 26ai 版の Silver DBA・Silver SQL が65％と最も高くなっています。ただし、合格ラインの高低は出題内容の難しさを考慮した設定とも考えられるため、合格ラインが低い試験ほど合格しやすいとは限りません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            日本オラクルの新着ニュース（2026年5月18日掲載）では、Oracle Database SQL（1Z0-071）の出題数を78問から63問に変更すると案内されています。変更時期は「2027年7月下旬から」とされ、当初の案内より延期されています。受験の前に、公式の最新の記載をご確認ください。
          </p>
        </section>

        <section id="pass-line" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">合格に必要な正答数（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の出題数と合格ラインから、何問正解すれば合格ラインに届くかを当サイトで算出しました。1問あたりの時間は、試験時間（120分）を出題数で割った目安です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験</th>
                  <th className={tdr}>合格に必要な正答数</th>
                  <th className={tdr}>誤答できる問題数</th>
                  <th className={tdr}>1問あたりの時間</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map((r) => (
                  <tr key={r.exam}>
                    <td className={td}>{r.exam}</td>
                    <td className={tdr}>{r.need}問</td>
                    <td className={tdr}>{r.miss}問</td>
                    <td className={tdr}>{r.per}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：日本オラクル「認定試験一覧（日本語試験）」の出題数・合格ラインをもとに当サイトが算出（2026年12月4日）。正答数は「出題数×合格ライン」を切り上げた値です（例：Bronze DBA 2019 は70問×0.65＝45.5のため46問）。1問ずつの配点が均等であることは公式ページに明記されていないため、全問同じ配点と仮定した目安です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2019 版の DBA 系3試験で比べると、合格に必要な正答数は Bronze 46問、Silver 44問、Gold 39問で、上位の試験ほど少なくなります。一方で、Gold は Silver 資格を持つ人だけが認定の対象となり、出題分野もバックアップ・リカバリやマルチテナント・アーキテクチャなどに広がります。正答数だけでなく、前提資格と出題分野をあわせてご確認ください。
          </p>
        </section>

        <section id="platinum" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Platinum DBA 2019 実技試験の仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Platinum は、選択問題ではなく実機で課題を行う実技試験で認定されます。公式ページ（2026年12月4日確認）に記載された主な条件は次のとおりです。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>申込みの前提条件は、Gold DBA Oracle AI Database 26ai、Gold DBA 2019、または Oracle Database 12c・11g・10g の Gold 資格のいずれかです。前提条件を満たしていることが確認された後に申込みが完了します。</li>
            <li>実技試験は4モジュールで構成され、モジュールごとに専用のサーバーが割り当てられます。各モジュールに制限時間と採点基準があり、すべてのモジュールで合格ラインに達する必要があります。部分点が与えられるモジュールもあります。</li>
            <li>試験環境は Oracle Linux Server release 7.8、Oracle Database 19c Enterprise Edition（19.3.0）などで、製品ドキュメントは試験中に参照できます。ノート・書籍の使用や携帯デバイスの使用はできません。</li>
            <li>会場は東京都品川区の JTP株式会社 品川トレーニングセンタで、直近の日程は2027年2月9日〜10日と2027年5月18日〜19日です（各日9:30〜17:30）。申込みはWebでは受け付けておらず、メールで行います。</li>
            <li>合否結果は試験の2週間後に通知されます。認定試験一覧での合格ラインは「非公開」です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            公式ページの準備の案内では、「試験合格のためには、特に長年の経験と実機練習が極めて重要である」と記載されています。Bronze・Silver・Gold が知識を選択問題で確認する試験であるのに対し、Platinum は要件から構成を判断してコマンドを実行する実技の試験です。過去の Platinum 資格（10g・11g・12c）を持つ方には、1日間の移行試験も用意されています。
          </p>
        </section>

        <section id="fee" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受験料と取得までの費用（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Bronze・Silver・Gold の試験は、ピアソンVUE配信の監督付き試験です。日本オラクルの新着ニュース（2026年6月1日掲載）によると、2026年6月1日から受験料が改定され、受験チケット・ピアソンVUEでの決済のいずれも48,593円（税込、改定前は41,773円）です。Platinum DBA 2019 実技試験と移行試験の受験料は、それぞれ255,750円（税込）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>取得の経路（いずれも1回で合格した場合）</th>
                  <th className={tdr}>試験数</th>
                  <th className={tdr}>受験料の合計（税込）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>Silver DBA のみ</td><td className={tdr}>1</td><td className={tdr}>48,593円</td></tr>
                <tr><td className={td}>Bronze → Silver</td><td className={tdr}>2</td><td className={tdr}>97,186円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>Silver → Gold</td><td className={tdr}>2</td><td className={tdr}>97,186円</td></tr>
                <tr><td className={td}>Bronze → Silver → Gold</td><td className={tdr}>3</td><td className={tdr}>145,779円</td></tr>
                <tr><td className={td}>Silver → Gold → Platinum（2019 実技試験）</td><td className={tdr}>3</td><td className={tdr}>352,936円</td></tr>
                <tr><td className={td}>参考：IPA データベーススペシャリスト試験</td><td className={tdr}>1</td><td className={tdr}>7,500円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：日本オラクル「新着ニュース」（2026年6月1日掲載の価格改定）、「ORACLE MASTER Platinum DBA 2019 実技試験 / 移行試験」、IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」（いずれも2026年12月4日確認）。合計は当サイトの集計で、研修・教材の費用やキャンペーンによる割引は含みません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Silver から Gold までの受験料の合計（97,186円）は、IPAのデータベーススペシャリスト試験の受験料（7,500円）の約13倍です（当サイト算出）。不合格の場合は再受験の受験料がかかるため、実際の費用はこの表より多くなることがあります。日本オラクルは受験料に関するキャンペーンを実施することがありますので、申込みの前に公式ページをご確認ください。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データベーススペシャリスト試験との比較（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            データベースの資格として比較されることの多いIPAのデータベーススペシャリスト試験と、同じ項目で比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>ORACLE MASTER</th>
                  <th className={th}>データベーススペシャリスト試験</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.om}</td>
                    <td className={td}>{r.db}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：日本オラクルの認定試験一覧・各試験のページ・新着ニュース・Platinum 試験のページ、IPA「データベーススペシャリスト試験」の試験区分ページ、IPA「試験要綱 Ver.5.6」（2026年10月の試験から適用）、IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」、IPA「推移表」（いずれも2026年12月4日確認）。表は当サイトが作成しました。IPAの試験は、試験結果に問題の難易差が認められた場合に基準点を変更することがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            データベーススペシャリスト試験の科目A-1（30問・1問3.4点、上限100点）は18問、科目A-2（25問・1問4点）は15問の正答で基準点（60点）に届きます（試験要綱の配点から当サイト算出）。科目B-1・B-2は記述式で部分点があるため、正答数では算出していません。IPAの高度試験は、科目A-1・A-2が基準点に達しないと科目Bを採点しない「多段階選抜方式」で、さらに科目B-1が基準点に達しないと科目B-2は採点されません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            比較すると、ORACLE MASTER の Bronze・Silver・Gold は選択問題だけで合否が決まり、試験は1回120分です。データベーススペシャリスト試験は記述式を含む合計300分の試験です。一方で、ORACLE MASTER は Oracle Database の製品知識を問い、上位グレードには前提資格と1試験48,593円の受験料がかかります。どちらが難しいかは公式の合格率がそろわないため数値では比べられませんが、出題形式と費用の構造は大きく異なります。IPAは、現行の試験制度を2026年度の実施で終了し、2027年度から新しい試験制度に移行する予定を公表しています。
          </p>
        </section>

        <section id="passrate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">合格率について</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトが確認した日本オラクルの公式ページ（ORACLE MASTER Portal、ORACLE MASTER 2019・Oracle AI Database 26ai の各ページ、認定試験一覧、各試験のページ）には、ORACLE MASTER の合格率は掲載されていませんでした（2026年12月4日確認）。公式の数値がないため、当サイトでは ORACLE MASTER の合格率を掲載しません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            比較の参考として、IPAが公表している「推移表」から、データベーススペシャリスト試験（秋期に実施）の直近5回の合格率を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>実施回</th>
                  <th className={tdr}>応募者数</th>
                  <th className={tdr}>受験者数</th>
                  <th className={tdr}>合格者数</th>
                  <th className={tdr}>合格率</th>
                </tr>
              </thead>
              <tbody>
                {dbTrend.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={tdr}>{r.applied}人</td>
                    <td className={tdr}>{r.examinees}人</td>
                    <td className={tdr}>{r.passed}人</td>
                    <td className={tdr}>{r.rate}％</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-medium">
                  <td className={td}>5回の合計</td>
                  <td className={tdr}>65,133人</td>
                  <td className={tdr}>44,723人</td>
                  <td className={tdr}>7,958人</td>
                  <td className={tdr}>17.8％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA 統計情報「推移表」（01_suiihyo_r07.xlsx、秋期 全国、2026年12月4日取得）。合格率は合格者数÷受験者数で当サイトが算出し、小数第2位を四捨五入しました（各回の値は推移表の掲載値と一致しています）。5回の合計は当サイトの集計です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            データベーススペシャリスト試験の合格率は、5回とも17.1〜18.5％の範囲でした。令和7年度秋期は、応募者14,416人のうち受験したのは9,769人（受験率67.8％）で、合格者は1,796人です。
          </p>
        </section>

        <section id="prepare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受験する順序の決め方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式資料で確認できた前提資格と試験の仕組みをもとに、当サイトでは次の順序で検討することをおすすめしています。必要な学習時間は経験によって異なり、公式の目安は公表されていないため、本記事では時間数は示しません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>内容</th>
                  <th className={th}>根拠となる公式情報</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>1. 版を決める</td><td className={td}>業務で使っているバージョンに合わせて 2019（19c）か 26ai を選びます。Platinum まで目指す場合、2026年12月4日時点では 2019 版のみ提供されています</td><td className={td}>ORACLE MASTER Oracle AI Database 26ai（Platinum は提供予定）</td></tr>
                <tr><td className={td}>2. 最初の試験を決める</td><td className={td}>基礎から確認したい方は Bronze、基礎を習得済みの方は Silver から受験します</td><td className={td}>ORACLE MASTER 2019 の FAQ（Q3・Q5）</td></tr>
                <tr><td className={td}>3. Gold に進む</td><td className={td}>Silver DBA の取得後に Gold を受験します。研修の受講は必須ではありません</td><td className={td}>各試験のページ（前提資格）、26ai の FAQ（Q3）</td></tr>
                <tr><td className={td}>4. 時間配分を練習する</td><td className={td}>1問あたり1.5〜2.0分の配分で解く練習をします</td><td className={td}>認定試験一覧（120分・60〜78問）</td></tr>
                <tr><td className={td}>5. Platinum を検討する</td><td className={td}>試験内容チェックリストのタスクを実機で練習します。日程が限られるため、早めに申し込みます</td><td className={td}>Platinum DBA 2019 実技試験のページ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。各段階の根拠は出典一覧の日本オラクル公式ページによります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ORACLE MASTER 2019 の FAQ では、Silver DBA の試験範囲に DB の運用管理で必要になる基本的な SQL が含まれていると説明されています。データベースの運用経験がある方は、日頃の業務で使っている操作と試験範囲の違いを確認してから、受験するグレードを決めると準備の範囲を絞りやすくなります。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>国家試験でデータベースの専門性を示す：<Link href="/cert/database-specialist/" className="text-blue-600 hover:underline">データベーススペシャリスト試験の解説</Link></li>
            <li>データベースの仕事と転職市場：<Link href="/knowledge/database-engineer/" className="text-blue-600 hover:underline">データベースエンジニアの仕事と転職</Link></li>
            <li>Silver SQL の範囲を確認する：<Link href="/knowledge/sql-basics/" className="text-blue-600 hover:underline">SQLの基礎</Link>・<Link href="/skill/sql/" className="text-blue-600 hover:underline">SQLスキルの評価</Link></li>
            <li>試験を実施する企業について：<Link href="/company/oracle-japan/" className="text-blue-600 hover:underline">日本オラクルの企業情報</Link></li>
            <li>ほかの資格との比較：<Link href="/cert/" className="text-blue-600 hover:underline">IT資格一覧</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月4日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>日本オラクル「ORACLE MASTER Portal」：<a href="https://www.oracle.com/jp/education/master-portal/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/master-portal/</a></li>
            <li>日本オラクル「ORACLE MASTER 2019」：<a href="https://www.oracle.com/jp/education/master-portal/oracle-master-2019/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/master-portal/oracle-master-2019/</a></li>
            <li>日本オラクル「ORACLE MASTER Oracle AI Database 26ai」：<a href="https://www.oracle.com/jp/education/master-portal/oracle-master-26ai/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/master-portal/oracle-master-26ai/</a></li>
            <li>日本オラクル「認定試験一覧（日本語試験）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/</a></li>
            <li>日本オラクル「Bronze DBA Oracle Database Fundamentals（1Z0-085-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/bronze-dba-fundamentals-1z0-085-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/bronze-dba-fundamentals-1z0-085-exam/</a></li>
            <li>日本オラクル「Oracle Database Administration I（1Z0-082-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/dba-i-1z0-082-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/dba-i-1z0-082-exam/</a></li>
            <li>日本オラクル「Oracle Database Administration II（1Z0-083-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/dba-ii-1z0-083-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/dba-ii-1z0-083-exam/</a></li>
            <li>日本オラクル「Oracle Database SQL（1Z0-071-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/db-sql-1z0-071-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/db-sql-1z0-071-exam/</a></li>
            <li>日本オラクル「Bronze DBA Oracle AI Database 26ai Fundamentals（1Z0-185-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-185-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-185-exam/</a></li>
            <li>日本オラクル「Oracle AI Database 26ai Administration Associate（1Z0-182-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-182-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-182-exam/</a></li>
            <li>日本オラクル「Oracle AI Database 26ai Administration Professional（1Z0-183-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-183-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-183-exam/</a></li>
            <li>日本オラクル「Oracle AI Database 26ai SQL Associate（1Z0-171-JPN）」：<a href="https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-171-exam/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/certification/certification-exam-list/1z0-171-exam/</a></li>
            <li>日本オラクル「ORACLE MASTER Platinum DBA 2019 実技試験 / 移行試験」：<a href="https://www.oracle.com/jp/education/oracle-master-platinum-dba-2019/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/oracle-master-platinum-dba-2019/</a></li>
            <li>日本オラクル「新着ニュース」（2026年6月1日 価格改定、2026年5月18日 試験内容変更）：<a href="https://www.oracle.com/jp/education/news/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.oracle.com/jp/education/news/</a></li>
            <li>IPA「データベーススペシャリスト試験」：<a href="https://www.ipa.go.jp/shiken/kubun/db.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/db.html</a></li>
            <li>IPA「試験要綱 Ver.5.6」：<a href="https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf</a></li>
            <li>IPA「令和8年度 応用情報技術者試験、高度試験及び情報処理安全確保支援士試験の申込受付期間及び試験実施期間について」：<a href="https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/2026/ap_koudo_sc_kikan.html</a></li>
            <li>IPA 統計情報（推移表）：<a href="https://www.ipa.go.jp/shiken/reports/toukei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/toukei.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "データベーススペシャリスト試験の解説", href: "/cert/database-specialist/" },
              { name: "データベースエンジニアの仕事と転職", href: "/knowledge/database-engineer/" },
              { name: "SQLの基礎", href: "/knowledge/sql-basics/" },
              { name: "IT資格一覧", href: "/cert/" },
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
