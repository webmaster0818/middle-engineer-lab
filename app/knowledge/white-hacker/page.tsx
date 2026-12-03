import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ホワイトハッカーとは｜公的資料での位置づけと勉強の進め方、公的教材の比較・資格の合格率・法律の注意点【2026年】";
const DESCRIPTION =
  "ホワイトハッカーとは何かを、法令検索と総務省資料で確かめました。勉強の進め方を、IPAの無償教材・SECCON・セキュリティ・キャンプの公式条件、支援士試験の年齢別合格率（当サイト集計）、不正アクセス禁止法の条文とあわせてご説明します。";
const URL = "/knowledge/white-hacker/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "ホワイトハッカーとは（公的資料での使われ方）" },
  { id: "steps", label: "勉強の進め方（当サイトの整理）" },
  { id: "materials", label: "公的な教材・競技・育成事業の公式条件の比較" },
  { id: "exam", label: "情報処理安全確保支援士試験の推移と年齢別合格率（当サイト集計）" },
  { id: "registrants", label: "登録セキスペの登録者数の推移" },
  { id: "law", label: "勉強の前に確認したい法律（不正アクセス禁止法）" },
  { id: "career", label: "30〜40代が勉強を仕事につなげるには" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const steps = [
  {
    stage: "1. 土台となる知識",
    content: "ネットワーク（TCP/IP・HTTP）、Linux の操作、Webアプリケーションの仕組み",
    resources: "OSI参照モデル・ネットワーク・Linux の基礎（当サイトの関連記事）",
    check: "通信の流れとサーバーの設定を自分の言葉で説明できる",
  },
  {
    stage: "2. 脆弱性の体系的な知識",
    content: "代表的な脆弱性の原因と根本的な対策",
    resources: "IPA「安全なウェブサイトの作り方」（11種類の脆弱性を解説）",
    check: "SQLインジェクションやクロスサイト・スクリプティングの原因と対策を説明できる",
  },
  {
    stage: "3. 許可された環境での演習",
    content: "脆弱性を見つけ、ソースコードを修正する演習",
    resources: "IPA「AppGoat」（12種類の脆弱性、無償）、自分で用意した検証環境",
    check: "演習環境の外にある対象には一切試さない",
  },
  {
    stage: "4. 競技（CTF）への参加",
    content: "出題者が許可した範囲で問題を解く",
    resources: "SECCON Beginners CTF（初心者〜中級者向けのオンラインCTF）",
    check: "大会のルールと行動規範を読み、範囲外の攻撃をしない",
  },
  {
    stage: "5. 知識の証明",
    content: "国家試験で体系的な知識を確かめる",
    resources: "情報処理安全確保支援士試験（IPA）",
    check: "合格後、登録して「登録セキスペ」を名乗るかを判断する",
  },
];

const examRows = [
  { year: "2017年度（平成29年度）", applied: "48,555", took: "33,484", passed: "5,589", rate: "16.7" },
  { year: "2018年度（平成30年度）", applied: "45,627", took: "30,636", passed: "5,414", rate: "17.7" },
  { year: "2019年度（令和元年度）", applied: "43,404", took: "28,520", passed: "5,447", rate: "19.1" },
  { year: "2020年度（令和2年度）", applied: "16,597", took: "11,597", passed: "2,253", rate: "19.4" },
  { year: "2021年度（令和3年度）", applied: "32,627", took: "22,582", passed: "4,665", rate: "20.7" },
  { year: "2022年度（令和4年度）", applied: "34,796", took: "24,278", passed: "4,913", rate: "20.2" },
  { year: "2023年度（令和5年度）", applied: "37,697", took: "27,110", passed: "5,678", rate: "20.9" },
  { year: "2024年度（令和6年度）", applied: "43,597", took: "31,666", passed: "5,384", rate: "17.0" },
  { year: "2025年度（令和7年度）", applied: "49,030", took: "35,342", passed: "7,333", rate: "20.7" },
];

const ageRows = [
  { band: "29歳以下", applied: "14,722", took: "10,841", passed: "2,937", rate: "27.1", share: "40.1" },
  { band: "30〜39歳", applied: "13,815", took: "9,628", passed: "2,252", rate: "23.4", share: "30.7", hl: true },
  { band: "40〜49歳", applied: "11,719", took: "8,301", passed: "1,363", rate: "16.4", share: "18.6", hl: true },
  { band: "50歳以上", applied: "8,774", took: "6,572", passed: "781", rate: "11.9", share: "10.7" },
  { band: "合計", applied: "49,030", took: "35,342", passed: "7,333", rate: "20.7", share: "100.0", all: true },
];

const registrantRows = [
  { date: "2023年4月1日", count: "21,633" },
  { date: "2023年10月1日", count: "21,727" },
  { date: "2024年4月1日", count: "22,692" },
  { date: "2024年10月1日", count: "22,845" },
  { date: "2025年4月1日", count: "23,751" },
  { date: "2025年10月1日", count: "24,937" },
  { date: "2026年4月1日", count: "26,453" },
  { date: "2026年10月1日", count: "26,424" },
];

const faqs = [
  {
    q: "ホワイトハッカーとは何ですか？",
    a: "一般には、セキュリティの知識と技術を、組織やシステムを守る目的で使う人を指す呼び方です。ただし、法令や国家資格で定義された名称ではありません。当サイトが2026年12月3日にe-Gov法令APIで「ホワイトハッカー」を検索したところ、該当する法令は0件でした。総務省の資料（令和4年3月）では「将来のセキュリティリーダー、ホワイトハッカーになり得る人材の発掘と育成」という形で、一般的な呼び方として使われています。",
  },
  {
    q: "ホワイトハッカーになるための資格はありますか？",
    a: "「ホワイトハッカー」という名称の公的な資格はありません。国家資格としては、IPAが実施する情報処理安全確保支援士試験があり、合格後に登録すると「情報処理安全確保支援士（登録セキスペ）」を名乗ることができます。2025年度の試験の合格率は20.7％で、登録者数は2026年10月1日時点で26,424名です（IPA公表値）。",
  },
  {
    q: "ホワイトハッカーの勉強は何から始めればよいですか？",
    a: "当サイトでは、ネットワーク・Linux・Webアプリケーションの基礎を固めたうえで、IPAの「安全なウェブサイトの作り方」で脆弱性の原因と対策を体系的に学び、IPAの「AppGoat」など許可された演習環境で手を動かす順序をおすすめしています。AppGoatはIPAが無償で提供しており、利用申請のうえダウンロードして使います（動作環境はWindows 11）。",
  },
  {
    q: "勉強のために他人のサイトを試してもよいですか？",
    a: "いけません。不正アクセス禁止法は、アクセス管理者の承諾を得ずに、他人の識別符号（IDとパスワードなど）や、アクセス制限を免れる情報・指令を入力して、制限されている利用をできる状態にする行為を禁止しています（第2条第4項・第3条）。違反すると3年以下の拘禁刑または100万円以下の罰金です（第11条）。演習は、自分で用意した環境、AppGoatのような教材、ルールが定められたCTFの範囲に限ってください。",
  },
  {
    q: "30代・40代からでもホワイトハッカーを目指せますか？",
    a: "学習を始めることに年齢の制限はありません。情報処理安全確保支援士試験の2025年度の合格者7,333人のうち、30〜39歳は2,252人（30.7％）、40〜49歳は1,363人（18.6％）でした（IPA統計の年齢別一覧表から当サイト集計）。一方で、IPAのセキュリティ・キャンプ全国大会は13〜22歳の学生が対象で、正社員は応募対象外です。社会人は、教材・CTF・国家試験を組み合わせて学ぶことになります。",
  },
];

export default function WhiteHackerPage() {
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
          { name: "ホワイトハッカーとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ホワイトハッカーとは｜公的資料での位置づけと勉強の進め方、公的教材の比較・資格の合格率・法律の注意点
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ホワイトハッカーとは・何から勉強するか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ホワイトハッカーは、セキュリティの知識と技術を、組織やシステムを守る目的で使う人を指す一般的な呼び方です。法令や国家資格で定義された名称ではなく、e-Gov法令APIで検索した結果は0件でした（当サイト実行）。勉強は、ネットワークとWebの基礎→脆弱性の体系的な知識→許可された環境での演習→CTF→国家試験の順に進めることを、当サイトではおすすめしています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・IPAの脆弱性体験学習ツール「AppGoat」は無償で、Webアプリケーションの脆弱性12種類を演習形式で学べます</li>
              <li>・国家資格の情報処理安全確保支援士試験は、2025年度の合格率が20.7％、合格者は7,333人で、2009年度以降の推移表で最も多い人数でした（当サイト集計）</li>
              <li>・年齢別の合格率は、30〜39歳が23.4％、40〜49歳が16.4％でした（IPA統計から当サイト集計）</li>
              <li>・許可のない対象を試すことは、不正アクセス禁止法で禁止されています（違反は3年以下の拘禁刑または100万円以下の罰金）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「ホワイトハッカー」という言葉は、求人や講座の名称でも見かけますが、何を指すのかは使う人によって異なります。本記事では、まず法令と官公庁の資料で、この言葉がどのように使われているかを確かめました。そのうえで、IPA（情報処理推進機構）の教材と育成事業、SECCON の公式情報をもとに勉強の進め方を整理し、IPAの試験統計から国家資格の合格率を年度別・年齢別に集計しています。勉強の際に守るべき法律として、不正アクセス禁止法の条文も e-Gov 法令API で取得して確認しました。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "e-Gov 法令API（キーワード検索・不正アクセス行為の禁止等に関する法律）",
            "総務省 サイバーセキュリティタスクフォース資料36－3－1（令和4年3月）",
            "IPA 情報処理技術者試験 統計情報（推移表・年齢別一覧表 令和7年度）",
            "IPA 情報処理安全確保支援士登録者について（2023年4月1日〜2026年10月1日時点）",
            "IPA 脆弱性体験学習ツール AppGoat・安全なウェブサイトの作り方・セキュリティ・キャンプ",
            "SECCON 15 公式サイト",
            "国家公安委員会・総務大臣・経済産業大臣「不正アクセス行為の発生状況及びアクセス制御機能に関する技術の研究開発の状況」（令和8年3月12日）",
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

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ホワイトハッカーとは（公的資料での使われ方）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ホワイトハッカーは、一般に、セキュリティの知識と技術を、攻撃から組織やシステムを守る目的で使う人を指す呼び方です。ただし、公的な定義があるかどうかは別の問題です。当サイトでは、e-Gov 法令API のキーワード検索で、法令の本文にこの言葉が使われているかを確かめました。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-2"><code>{`$ python3 egov_kw.py   # e-Gov 法令API v2 の /keyword に各語を渡して件数を表示
ホワイトハッカー 404 取得結果が０件です。
ハッカー total_count: 3
情報処理安全確保支援士 total_count: 83
不正アクセス行為 total_count: 199`}</code></pre>
          <p className="text-xs text-slate-500 mb-4">
            当サイト実行（2026年12月3日 22時26分、エンドポイント https://laws.e-gov.go.jp/api/2/keyword）。出力はそのまま掲載しています。total_count は API が返した件数です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「ホワイトハッカー」は0件でした。「ハッカー」で返された法令はクレーン等安全規則だけで、玉掛けに使う用具を指す語として使われており、コンピュータ分野の意味ではありません。一方、国家資格の名称である「情報処理安全確保支援士」は、法令の本文で使われています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            官公庁の資料では、一般的な呼び方として使われている例があります。総務省のサイバーセキュリティタスクフォース資料（令和4年3月）では、北海道の取り組みとして「将来のセキュリティリーダー、ホワイトハッカーになり得る人材の発掘と育成を目的としたプロジェクト」が紹介されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このため当サイトでは、ホワイトハッカーを「職業名や資格名ではなく、守る側でセキュリティ技術を使う人の通称」と整理しています。求人では、ホワイトハッカーではなく、脆弱性診断、ペネトレーションテスト、SOC（監視）、CSIRT（インシデント対応）などの職種名で仕事の内容を示すことが多いため、職種名で探すことをおすすめしています（当サイトの整理）。職種ごとの仕事内容と年収は<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニア転職の進め方</Link>、業界の構造は<Link href="/industry/security-industry/" className="text-blue-600 hover:underline">セキュリティ業界へのエンジニア転職ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">勉強の進め方（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、次の5段階で勉強を進めることをおすすめしています。段階の分け方は当サイトによるもので、教材は公的機関や SECCON が公開しているものに絞りました。攻撃の手順を独学で試すことから始めるのではなく、守るための知識と、許可された環境での演習を組み合わせる順序にしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>学ぶ内容</th>
                  <th className={th}>使える教材・場</th>
                  <th className={th}>次へ進む目安・注意</th>
                </tr>
              </thead>
              <tbody>
                {steps.map((s) => (
                  <tr key={s.stage}>
                    <td className={td}>{s.stage}</td>
                    <td className={td}>{s.content}</td>
                    <td className={td}>{s.resources}</td>
                    <td className={td}>{s.check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。教材の内容は各公式ページ（2026年12月3日確認）によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            1の土台は、すでにインフラや開発の実務経験がある方であれば、多くを省略できます。ネットワークの基礎は<Link href="/knowledge/osi-model/" className="text-blue-600 hover:underline">OSI参照モデル</Link>、学習時間の確保の考え方は<Link href="/knowledge/study-time/" className="text-blue-600 hover:underline">プログラマーの勉強時間</Link>をご覧ください。クローラーを作る場合の法的な注意は<Link href="/knowledge/crawling/" className="text-blue-600 hover:underline">クローリングとは</Link>で、著作権法の条文とあわせてご説明しています。
          </p>
        </section>

        <section id="materials" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的な教材・競技・育成事業の公式条件の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            勉強に使える公的な教材や競技、育成事業について、対象者・費用・形式を各公式ページで確認し、同じ項目でそろえました。「公式に記載なし」とした項目は、確認したページに記載がなかったものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>名称（運営）</th>
                  <th className={th}>対象者</th>
                  <th className={th}>費用</th>
                  <th className={th}>形式・内容</th>
                  <th className={th}>社会人の利用</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>脆弱性体験学習ツール AppGoat（IPA）</td>
                  <td className={td}>Webアプリケーションの開発者・Webサイトの管理者におすすめと記載</td>
                  <td className={td}>無償</td>
                  <td className={td}>申請後にダウンロードして自分のPCで学習。Webアプリケーションの脆弱性12種類。前半は脆弱性を悪用する演習、後半はソースコードの修正演習。動作環境は Windows 11（x64／ARM）、ダウンロードは約810MB</td>
                  <td className={td}>可</td>
                </tr>
                <tr>
                  <td className={td}>安全なウェブサイトの作り方 改訂第7版（IPA）</td>
                  <td className={td}>Webサイトの開発者・運営者</td>
                  <td className={td}>公式に記載なし（IPAのサイトで公開）</td>
                  <td className={td}>SQLインジェクション、OSコマンド・インジェクション、クロスサイト・スクリプティング等11種類の脆弱性の原因と対策、失敗例、チェックリスト。ページの最終更新日は2021年3月31日</td>
                  <td className={td}>可</td>
                </tr>
                <tr>
                  <td className={td}>SECCON Beginners CTF（SECCON）</td>
                  <td className={td}>初心者〜中級者向け</td>
                  <td className={td}>公式に記載なし</td>
                  <td className={td}>オンラインのCTF。2026年は6月13日14時〜6月14日14時に開催</td>
                  <td className={td}>可（年齢・職業の制限の記載なし）</td>
                </tr>
                <tr>
                  <td className={td}>SECCON Beginners 勉強会（SECCON）</td>
                  <td className={td}>CTF未経験者</td>
                  <td className={td}>公式に記載なし</td>
                  <td className={td}>会場開催のワークショップ。2026年は東京（8月2日、Reversing／Pwnable）と大阪（9月6日、Web／Reversing）</td>
                  <td className={td}>可（年齢・職業の制限の記載なし）</td>
                </tr>
                <tr>
                  <td className={td}>CTF for GIRLS（SECCON）</td>
                  <td className={td}>女性限定</td>
                  <td className={td}>公式に記載なし</td>
                  <td className={td}>分野別のワークショップ。2026年12月12日はペネトレーションテスト分野</td>
                  <td className={td}>女性は可</td>
                </tr>
                <tr>
                  <td className={td}>セキュリティ・キャンプ全国大会（IPA・セキュリティ・キャンプ協議会）</td>
                  <td className={td}>2026年4月1日時点で13歳以上、2027年4月1日時点で22歳以下の学生・生徒</td>
                  <td className={td}>無料（交通費・宿泊費を含む）</td>
                  <td className={td}>合宿形式。応募課題の書類審査あり。定員80名程度。倫理・法令遵守の教育を重視</td>
                  <td className={td}>不可（正社員は応募対象外とFAQに記載）</td>
                </tr>
                <tr>
                  <td className={td}>セキュリティ・キャンプ オンライン初級・中級コース（IPA）</td>
                  <td className={td}>2027年3月31日時点で25歳以下の大学院生・学生・生徒・児童</td>
                  <td className={td}>無料</td>
                  <td className={td}>オンライン講習。定員は各20名</td>
                  <td className={td}>不可（学生が対象）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA「脆弱性体験学習ツール AppGoatについて」「AppGoat（個人学習向け）：ツール概要」「AppGoat：FAQ」「安全なウェブサイトの作り方」「セキュリティ・キャンプ2026全国大会」「同 オンライン初級コース・中級コース」「セキュリティ・キャンプ よくあるご質問」、SECCON 15「開催スケジュール」「SECCON Beginnersとは」（いずれも2026年12月3日確認）。比較の項目と「社会人の利用」の欄は、公式の記載をもとに当サイトが整理したものです。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            30〜40代の社会人が使えるのは、AppGoat・安全なウェブサイトの作り方・SECCON の各イベントです。IPAのセキュリティ・キャンプは「ホワイトハッカーの育成」の例として紹介されることが多い事業ですが、対象は学生で、社会人は応募できません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            AppGoat の公式ページには「本ツールで学んだことを別の目的で悪用することはしないでください」と記載されています。セキュリティ・キャンプの募集ページでも、学んだ技術が悪用されたり、技術を持った人が予期せず加害者になったりしないよう、倫理・モラル・法令遵守の意識の醸成を非常に重要視していると説明されています。勉強の段階から、許可された範囲を守ることが前提です。
          </p>
        </section>

        <section id="exam" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報処理安全確保支援士試験の推移と年齢別合格率（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「ホワイトハッカー」という資格はありませんが、セキュリティの知識を証明する国家資格として、IPAが実施する情報処理安全確保支援士試験があります。IPAが公開している統計情報の推移表（令和7年度、Excel）から、情報処理安全確保支援士試験として実施された2017年度以降の年度合計（春期・秋期の合計）を取り出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年度</th>
                  <th className={thr}>応募者数</th>
                  <th className={thr}>受験者数</th>
                  <th className={thr}>合格者数</th>
                  <th className={thr}>合格率</th>
                </tr>
              </thead>
              <tbody>
                {examRows.map((r) => (
                  <tr key={r.year} className={r.year.startsWith("2025") ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.year}</td>
                    <td className={tdr}>{r.applied}人</td>
                    <td className={tdr}>{r.took}人</td>
                    <td className={tdr}>{r.passed}人</td>
                    <td className={tdr}>{r.rate}％</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA 統計情報「推移表」（01_suiihyo_r07.xlsx、「年度　全国」シートの支援士欄、2026年12月3日取得）。合格率は合格者数÷受験者数で、表の値です。2016年度までは前身の情報セキュリティスペシャリスト試験のため、本表には含めていません。2020年度は、推移表の秋期シートに「令和２年度１０月」として1回分だけが計上されており、春期シートには値がありません。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">集計から確認できること</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>2025年度の応募者数は49,030人で、情報処理安全確保支援士試験となった2017年度以降で最も多い人数でした。2021年度（32,627人）から4年続けて増え、2021年度比で約1.5倍（50.3％増）です。</li>
            <li>2025年度の合格者数7,333人は、推移表に掲載された2009年度以降（前身の試験を含む）で最も多い人数でした。</li>
            <li>合格率は、2017年度の16.7％から2021〜2023年度は20％台で推移し、2024年度は17.0％、2025年度は20.7％でした。おおむね5人に1人の合格です。</li>
          </ul>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">年齢別の合格率（2025年度）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「年齢別 一覧表」（令和7年度）には、1歳刻みの応募者数・受験者数・合格者数が掲載されています。当サイトで、情報処理安全確保支援士試験の年度合計を10歳ごとに合算し、合格率を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢</th>
                  <th className={thr}>応募者数</th>
                  <th className={thr}>受験者数</th>
                  <th className={thr}>合格者数</th>
                  <th className={thr}>合格率</th>
                  <th className={thr}>合格者に占める割合</th>
                </tr>
              </thead>
              <tbody>
                {ageRows.map((r) => (
                  <tr key={r.band} className={r.hl ? "bg-petrol-soft font-medium" : r.all ? "bg-slate-50" : ""}>
                    <td className={td}>{r.band}</td>
                    <td className={tdr}>{r.applied}人</td>
                    <td className={tdr}>{r.took}人</td>
                    <td className={tdr}>{r.passed}人</td>
                    <td className={tdr}>{r.rate}％</td>
                    <td className={tdr}>{r.share}％</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA 統計情報「年齢別 一覧表」（09_nenreibetsu_r07.xlsx、「年度　全国」シートの支援士欄、2026年12月3日取得）を当サイトで10歳ごとに合算・算出。合計は表の「合計」行（応募者49,030人・受験者35,342人・合格者7,333人）と一致することを確認しました。表に掲載された平均年齢は、応募者37.8歳、受験者37.8歳、合格者34.7歳です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            合格率は年齢が上がるほど低く、30〜39歳は23.4％、40〜49歳は16.4％でした。ただし、30〜49歳の合格者は合わせて3,615人で、合格者全体の49.3％を占めています。年齢による差の理由は統計からは分からず、受験の目的や学習時間の違いなども考えられます（当サイトの推測）。受験料、試験の形式、登録の費用は<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士の解説</Link>でご説明しています。なお、IPAの試験区分のページでは、2026年度はCBT方式で前期・後期に実施し、2027年度から新しい試験制度に移行する予定と案内されています。
          </p>
        </section>

        <section id="registrants" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録セキスペの登録者数の推移</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            試験に合格したうえで登録した人が「情報処理安全確保支援士（登録セキスペ）」です。IPAが半年ごとに公表している登録者数を並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時点</th>
                  <th className={thr}>登録者総数</th>
                </tr>
              </thead>
              <tbody>
                {registrantRows.map((r) => (
                  <tr key={r.date}>
                    <td className={td}>{r.date}</td>
                    <td className={tdr}>{r.count}名</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「情報処理安全確保支援士登録者について」各時点のページ（2026年12月3日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            2023年4月1日の21,633名から2026年10月1日の26,424名まで、3年半で4,791名（約22.1％）増えました（当サイト算出）。2026年10月1日時点は、半年前（26,453名）より29名少ない値です。登録は3年ごとの更新制のため、新規登録と登録の消除の差で増減します。
          </p>
          <p className="text-slate-600 leading-relaxed">
            2026年10月1日時点の登録者の平均年齢は44.5歳で、年代別では40代が9,149名（34.6％）と最も多く、50代7,195名（27.2％）、30代6,322名（23.9％）が続きます。30代と40代を合わせると58.5％です（当サイト算出）。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">勉強の前に確認したい法律（不正アクセス禁止法）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            セキュリティの勉強で最も注意が必要なのは、許可のない対象で試さないことです。不正アクセス行為の禁止等に関する法律（平成11年法律第128号、以下「不正アクセス禁止法」）の条文を、e-Gov 法令API で取得して確認しました（現行の施行日は2025年6月1日）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>内容（当サイトの要約）</th>
                  <th className={th}>罰則</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>第2条第4項・第3条</td>
                  <td className={td}>アクセス制御機能のあるコンピュータに、ネットワークを通じて他人の識別符号（ID・パスワードなど）や、制限を免れる情報・指令を入力し、制限されている利用をできる状態にする行為を禁止。アクセス管理者の承諾を得てする場合などは除かれる</td>
                  <td className={td}>3年以下の拘禁刑または100万円以下の罰金（第11条）</td>
                </tr>
                <tr>
                  <td className={td}>第4条</td>
                  <td className={td}>不正アクセス行為に使う目的で、他人の識別符号を取得することを禁止</td>
                  <td className={td}>1年以下の拘禁刑または50万円以下の罰金（第12条）</td>
                </tr>
                <tr>
                  <td className={td}>第5条</td>
                  <td className={td}>業務その他正当な理由がないのに、他人の識別符号をアクセス管理者・利用権者以外に提供することを禁止</td>
                  <td className={td}>30万円以下の罰金（第13条）。不正アクセスの目的を知って提供した場合は第12条</td>
                </tr>
                <tr>
                  <td className={td}>第6条・第7条</td>
                  <td className={td}>不正に取得された識別符号の保管、アクセス管理者になりすまして識別符号の入力を求める行為（フィッシング）を禁止</td>
                  <td className={td}>1年以下の拘禁刑または50万円以下の罰金（第12条）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov 法令API「不正アクセス行為の禁止等に関する法律」（法令ID 411AC0000000128、2026年12月3日取得）。要約は当サイトによるもので、正確な内容は条文をご確認ください。個別の行為が違法かどうかの判断は、弁護士などの専門家にご相談ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            条文が禁止の対象から除いているのは、アクセス管理者自身が行う場合と、アクセス管理者（第1号では利用権者も含む）の承諾を得て行う場合です。当サイトでは、勉強で手を動かす対象を、自分で管理する検証環境、AppGoat のような教材、ルールの範囲内のCTFに限ることをおすすめしています。業務で診断を行う場合も、アクセス管理者の承諾があることが前提になります（当サイトの整理）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            国家公安委員会・総務大臣・経済産業大臣が公表した資料（令和8年3月12日）によると、2025年の不正アクセス行為の認知件数は7,190件で、前年より1,832件（約34.2％）増えました。同年に検挙した不正アクセス禁止法違反事件の被疑者の年齢は「20〜29歳」が91人で最も多く、「14〜19歳」81人、「30〜39歳」41人の順でした。学習の過程で好奇心から試すことも、法律上は区別されません。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30〜40代が勉強を仕事につなげるには</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事で確認したとおり、ホワイトハッカーは職業名ではないため、転職の際は「どの職種で、何を守る仕事をしたいか」を決めることが出発点になります。インフラ・ネットワークの経験はSOCやセキュリティ運用、Webアプリケーションの開発経験は脆弱性診断やセキュアコーディングの支援に結びつけやすい分野です（当サイトの整理）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では、AppGoat や CTF で学んだ内容を「何を学び、業務でどう活かせるか」の形で説明すると、学習の成果が伝わりやすくなります。CTFの順位や国家試験の合格は、第三者が確認できる記録として扱えます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>職種別の年収と転職の進め方：<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニア転職の進め方</Link></li>
            <li>国家資格の費用と活かし方：<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士の解説</Link></li>
            <li>管理側の資格：<Link href="/cert/info-sec-management/" className="text-blue-600 hover:underline">情報セキュリティマネジメント試験</Link>・<Link href="/cert/cissp/" className="text-blue-600 hover:underline">CISSP</Link></li>
            <li>業界の構造と企業の種類：<Link href="/industry/security-industry/" className="text-blue-600 hover:underline">セキュリティ業界へのエンジニア転職ガイド</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API（キーワード検索）：<a href="https://laws.e-gov.go.jp/api/2/keyword" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword</a></li>
            <li>e-Gov 法令API「不正アクセス行為の禁止等に関する法律」：<a href="https://laws.e-gov.go.jp/api/2/law_data/411AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/411AC0000000128</a></li>
            <li>総務省「総務省における人材育成・普及啓発等の現状と課題」（サイバーセキュリティタスクフォース資料36－3－1、令和4年3月）35ページ：<a href="https://www.soumu.go.jp/main_content/000801032.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000801032.pdf</a></li>
            <li>IPA 統計情報（応用情報技術者試験、高度試験、情報処理安全確保支援士試験）：<a href="https://www.ipa.go.jp/shiken/reports/toukei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/toukei.html</a></li>
            <li>IPA 推移表（令和7年度）：<a href="https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/h5f8pg00000037bj-att/01_suiihyo_r07.xlsx</a></li>
            <li>IPA 年齢別 一覧表（令和7年度）：<a href="https://www.ipa.go.jp/shiken/reports/h5f8pg0000003b8m-att/09_nenreibetsu_r07.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/h5f8pg0000003b8m-att/09_nenreibetsu_r07.xlsx</a></li>
            <li>IPA 情報処理安全確保支援士試験：<a href="https://www.ipa.go.jp/shiken/kubun/sc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/sc.html</a></li>
            <li>IPA 情報処理安全確保支援士（登録セキスペ）登録者情報：<a href="https://www.ipa.go.jp/jinzai/riss/reports/data/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/riss/reports/data/index.html</a></li>
            <li>IPA 情報処理安全確保支援士登録者について（2026年10月1日時点）：<a href="https://www.ipa.go.jp/jinzai/riss/reports/data/20261001allriss.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/riss/reports/data/20261001allriss.html</a></li>
            <li>IPA 脆弱性体験学習ツール AppGoatについて：<a href="https://www.ipa.go.jp/security/vuln/appgoat/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/vuln/appgoat/about.html</a></li>
            <li>IPA AppGoat（個人学習向け）：ツール概要：<a href="https://www.ipa.go.jp/security/vuln/appgoat/toolabust.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/vuln/appgoat/toolabust.html</a></li>
            <li>IPA AppGoat：FAQ：<a href="https://www.ipa.go.jp/security/vuln/appgoat/faq.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/vuln/appgoat/faq.html</a></li>
            <li>IPA 安全なウェブサイトの作り方：<a href="https://www.ipa.go.jp/security/vuln/websecurity/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/vuln/websecurity/about.html</a></li>
            <li>IPA セキュリティ・キャンプ：<a href="https://www.ipa.go.jp/jinzai/security-camp/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/security-camp/index.html</a></li>
            <li>IPA セキュリティ・キャンプ2026全国大会：<a href="https://www.ipa.go.jp/jinzai/security-camp/zenkoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/security-camp/zenkoku.html</a></li>
            <li>IPA セキュリティ・キャンプ2026オンライン初級コース：<a href="https://www.ipa.go.jp/jinzai/security-camp/online-shokyu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/security-camp/online-shokyu.html</a></li>
            <li>IPA セキュリティ・キャンプ2026オンライン中級コース：<a href="https://www.ipa.go.jp/jinzai/security-camp/online-chukyu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/security-camp/online-chukyu.html</a></li>
            <li>IPA セキュリティ・キャンプ よくあるご質問：<a href="https://www.ipa.go.jp/jinzai/security-camp/faq.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/security-camp/faq.html</a></li>
            <li>SECCON 15 開催スケジュール：<a href="https://www.seccon.jp/15/seccon/schedule.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.seccon.jp/15/seccon/schedule.html</a></li>
            <li>SECCON Beginnersとは：<a href="https://www.seccon.jp/15/beginners/about-seccon-beginners.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.seccon.jp/15/beginners/about-seccon-beginners.html</a></li>
            <li>国家公安委員会・総務大臣・経済産業大臣「不正アクセス行為の発生状況及びアクセス制御機能に関する技術の研究開発の状況」（令和8年3月12日）：<a href="https://www.npa.go.jp/bureau/cyber/pdf/R080312_access.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.npa.go.jp/bureau/cyber/pdf/R080312_access.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "セキュリティエンジニア転職の進め方", href: "/skill/security/" },
              { name: "情報処理安全確保支援士の解説", href: "/cert/security-specialist/" },
              { name: "セキュリティ業界へのエンジニア転職ガイド", href: "/industry/security-industry/" },
              { name: "クローリングとは", href: "/knowledge/crawling/" },
              { name: "OSI参照モデル", href: "/knowledge/osi-model/" },
              { name: "プログラマーの勉強時間", href: "/knowledge/study-time/" },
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
