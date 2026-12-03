import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "テクニカルサポートの年収｜賃金構造基本統計調査と職業分類で見る仕事内容・将来性【2026年】";
const DESCRIPTION =
  "テクニカルサポートの年収を公的統計で整理しました。令和7年賃金構造基本統計調査から当サイトが算出した年収目安（その他の情報処理・通信技術者609.8万円、電話応接事務員407.0万円）、職業分類での定義、有効求人倍率の推移をご説明します。";
const URL = "/knowledge/technical-support/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "サポートエンジニア（テクニカルサポート）とは：職業分類での定義" },
  { id: "names", label: "職業名索引の「サポート」を含む職業名（当サイト集計）" },
  { id: "wage-category", label: "賃金統計ではどの職種に集計されるか" },
  { id: "salary", label: "テクニカルサポートの年収の参考値（当サイト算出）" },
  { id: "outlook", label: "テクニカルサポートの将来性：公的統計で確認できること" },
  { id: "caution", label: "数値をお読みいただく際の注意点" },
  { id: "related", label: "サポート職からのキャリアに関する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "テクニカルサポートの年収はどのくらいですか？",
    a: "公的統計にテクニカルサポートだけの職種区分はありません。令和7年賃金構造基本統計調査（企業規模10人以上・男女計）から当サイトが算出した年収目安は、サーバー管理者やシステム保守技術者などを含む「その他の情報処理・通信技術者」が609.8万円、コールセンターオペレーターを含む「電話応接事務員」が407.0万円です。社内システムの障害対応まで担う技術職に近いか、電話での問い合わせ受付に近いかで、参考にする区分が変わります。",
  },
  {
    q: "サポートエンジニアとは何ですか？",
    a: "厚生労働省編職業分類（2022年改定）の職業名索引に「サポートエンジニア」という職業名はありません（当サイト確認）。仕事内容が近い項目として、社内に常駐して操作方法の問い合わせへの応対、コンピュータの設定、OS・ソフトウェアの保守、障害時の対応などを行う「010-05 ITヘルプデスク」と、市販のハードウェア・ソフトウェアの操作方法・設定方法の問い合わせに応対する「テクニカルサポート受付係（電話によるもの）」（036-01 コールセンターオペレーター）があります。",
  },
  {
    q: "テクニカルサポートとヘルプデスクは職業分類上どう違いますか？",
    a: "厚生労働省編職業分類では、社内の利用者からの問い合わせに応じる社内ヘルプデスクは「010-05 ITヘルプデスク」（研究・技術の職業）、市販製品の利用者からの問い合わせに電話・メールなどで応じるテクニカルサポート受付係は「036-01 コールセンターオペレーター」（事務的職業）に分類されています。誰からの問い合わせに応じるか（社内か社外か）と、設定・保守・障害対応まで担うかが分かれ目です。",
  },
  {
    q: "テクニカルサポートに将来性はありますか？",
    a: "テクニカルサポートだけの将来予測を示した公的統計は確認できませんでした。参考として、ハローワークの「情報処理・通信技術者」の有効求人倍率（パートタイムを含む常用）は、2025年度が1.45倍で、職業計の1.10倍を上回っています。一方、2022年度の1.51倍からは低下しており、2026年10月は1.34倍でした。有効求職者数が2022年度から2025年度に12.4％増えたことが主な要因です（当サイト算出）。",
  },
  {
    q: "カスタマーエンジニアとテクニカルサポートの違いは何ですか？",
    a: "厚生労働省編職業分類では、コンピュータ機器の点検・部品交換・修理などの保守作業を行うカスタマーエンジニアは「075-02 電気機械器具整備・修理工」に分類され、問い合わせへの応対を中心とするヘルプデスクやテクニカルサポート受付係とは別の項目です。カスタマーエンジニアの定義と賃金は、当サイトの「カスタマーエンジニアとは」でご説明しています。",
  },
];

const definitionRows = [
  { code: "010-05 ITヘルプデスク", group: "大分類02 研究・技術の職業／中分類010 情報処理・通信技術者（ソフトウェア開発を除く）", who: "社内の利用者", work: "操作方法等の問い合わせへの電話・メール・出向いての応対、社内に導入したコンピュータの設定、OS・ソフトウェアの保守、システム・ネットワークの障害時の対応" },
  { code: "036-01 コールセンターオペレーター", group: "大分類06 事務的職業／中分類036 電話・インターネットによる応接事務の職業", who: "社外の利用者（市販製品の利用者など）", work: "市販のハードウェア・ソフトウェアの操作方法・設定方法などに関する電話・メールなどによる問い合わせへの応対（テクニカルサポート受付係・ユーザーサポート受付係）、受託したヘルプデスク業務での障害・不具合の電話受付（社外ヘルプデスク受付係）" },
  { code: "036-04 インターネット応接等事務員", group: "大分類06 事務的職業／中分類036", who: "社外の利用者", work: "インターネットによる、商品・サービスに関する問い合わせへの応対、製品の使用説明、苦情・相談の受付など（チャットサポートスタッフ）" },
  { code: "058-99 他に分類されないサービスの職業", group: "大分類05 サービスの職業", who: "個人宅の利用者", work: "個人宅に出張し、コンピュータの設定、操作方法の説明などを行う仕事（パソコン訪問サポート員）" },
];

const nameRows = [
  { name: "社内サポートデスク", code: "010-05", cls: "ITヘルプデスク" },
  { name: "テクニカルサポート受付係（電話によるもの）", code: "036-01", cls: "コールセンターオペレーター" },
  { name: "ユーザーサポート受付係（電話によるもの）", code: "036-01", cls: "コールセンターオペレーター" },
  { name: "チャットサポートスタッフ", code: "036-04", cls: "インターネット応接等事務員" },
  { name: "パソコン訪問サポート員", code: "058-99", cls: "他に分類されないサービスの職業" },
  { name: "地域若者サポートステーション相談員", code: "019-03", cls: "（IT分野以外）" },
];

const compareRows = [
  { job: "その他の情報処理・通信技術者（1109）", ex: "ITサービスマネージャ、システム保守技術者、サーバー管理者、情報セキュリティ技術者など", age: "42.2歳", hours: "160＋12時間", monthly: "41.58万円", bonus: "110.80万円", annual: "609.8万円", base: "565.7万円" },
  { job: "電話応接事務員（1256）", ex: "電話交換手、コールセンターオペレーター、テレフォンアポインターなど", age: "43.6歳", hours: "154＋10時間", monthly: "30.50万円", bonus: "41.02万円", annual: "407.0万円", base: "374.7万円" },
  { job: "ソフトウェア作成者（1104）", ex: "プログラマー、社内システムエンジニアなど", age: "37.1歳", hours: "159＋12時間", monthly: "39.08万円", bonus: "109.51万円", annual: "578.5万円", base: "537.7万円" },
  { job: "システムコンサルタント・設計者（1101）", ex: "システムコンサルタント、システムアナリスト、情報処理プロジェクトマネージャ", age: "38.3歳", hours: "173＋11時間", monthly: "54.21万円", bonus: "238.52万円", annual: "889.0万円", base: "846.7万円" },
];

const sizeRows = [
  { size: "企業規模計（10人以上）", age: "42.2歳", monthly: "41.58万円", bonus: "110.80万円", annual: "609.8万円" },
  { size: "1,000人以上", age: "41.9歳", monthly: "41.45万円", bonus: "142.03万円", annual: "639.4万円" },
  { size: "100〜999人", age: "42.4歳", monthly: "43.35万円", bonus: "101.24万円", annual: "621.4万円" },
  { size: "10〜99人", age: "42.6歳", monthly: "37.39万円", bonus: "74.55万円", annual: "523.2万円" },
];

const ratioRows = [
  { period: "2022年度", it: "1.51倍", all: "1.19倍", offers: "48,641人", seekers: "32,273人" },
  { period: "2023年度", it: "1.53倍", all: "1.17倍", offers: "51,841人", seekers: "33,844人" },
  { period: "2024年度", it: "1.53倍", all: "1.14倍", offers: "53,551人", seekers: "35,067人" },
  { period: "2025年度", it: "1.45倍", all: "1.10倍", offers: "52,799人", seekers: "36,290人" },
  { period: "2026年10月", it: "1.34倍", all: "1.09倍", offers: "52,590人", seekers: "39,280人" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function TechnicalSupportKnowledgePage() {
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
          { name: "テクニカルサポートの年収" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          テクニカルサポートの年収｜賃金構造基本統計調査と職業分類で見る仕事内容・将来性
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月4日 | 公式資料の確認日: 2026年12月4日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】テクニカルサポートの年収</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>公的統計にテクニカルサポートだけの職種区分はありません。令和7年賃金構造基本統計調査から当サイトが算出した年収目安は、サーバー管理者やシステム保守技術者などを含む「その他の情報処理・通信技術者」が609.8万円、コールセンターオペレーターを含む「電話応接事務員」が407.0万円です（企業規模10人以上・男女計）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省編職業分類では、社内向けのサポートは「010-05 ITヘルプデスク」（技術の職業）、市販製品の利用者向けの電話・メール対応は「テクニカルサポート受付係」として「036-01 コールセンターオペレーター」（事務的職業）に分類されています</li>
              <li>・職業名索引に「サポートエンジニア」という職業名はなく、「サポート」を含む職業名は6件でした（当サイト集計）</li>
              <li>・ハローワークの「情報処理・通信技術者」の有効求人倍率は、2025年度が1.45倍で、職業計（1.10倍）を上回る一方、求職者の増加により2022年度の1.51倍から低下しています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「テクニカルサポート」や「サポートエンジニア」は、IT製品やシステムの利用者からの問い合わせに応じ、設定や不具合の解決を支援する職種名として求人で使われています。本記事では、JILPTが発行する厚生労働省編職業分類（2022年改定）、厚生労働省の賃金構造基本統計調査の職種解説と令和7年調査の職種別集計、ハローワークの一般職業紹介状況を当サイトで確認し、テクニカルサポートの仕事の範囲、年収の参考値、求人・求職の動きを整理しました。年収はいずれも公表値から当サイトが算出した参考値です。
        </p>

        <DataNote
          surveyedAt="2026年12月4日"
          sources={["JILPT「第5回改定 厚生労働省編職業分類」", "厚生労働省「賃金構造基本統計調査」資料3 職種一覧と解説・業種別主な職種早見表・役職･職種一覧表", "厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表", "厚生労働省「一般職業紹介状況（職業安定業務統計）」長期時系列表 第21表"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">サポートエンジニア（テクニカルサポート）とは：職業分類での定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            サポートエンジニアやテクニカルサポートは、IT機器・ソフトウェア・システムの利用者からの問い合わせに応じ、操作方法の案内、設定、障害や不具合への対応を行う職種です。ただし、厚生労働省編職業分類では、問い合わせの相手と仕事の範囲によって分類先が分かれています。社内向けのサポートを担う「010-05 ITヘルプデスク」の説明は次のとおりです。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-600 leading-relaxed text-sm mb-4">
            社内に常駐する等して、基幹業務システム・ネットワーク・IT機器・ソフトウェアなどに関する操作方法等の問い合わせへの電話やメール、出向いて応対、社内に導入したコンピュータの設定、OS・ソフトウェアの保守、システム・ネットワークの障害時の対応などを行う仕事に従事するものをいう。
          </blockquote>
          <p className="text-xs text-slate-500 mb-4">出典：JILPT「第5回改定 厚生労働省編職業分類」010-05 ITヘルプデスクの説明（原文のまま）。例示職業名は「社内サポートデスク、社内ヘルプデスク」です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ項目の注記では、「市販のハードウェア・ソフトウェアの操作方法・設定方法などに関する電話・メールなどによる問い合わせに応対する仕事に従事するもの」は「036-01 テクニカルサポート受付係（電話によるもの）、036-01 ユーザーサポート受付係（電話によるもの）」に分類すると記載されています。また、「他の事業所からヘルプデスク機能を受託している会社において、障害・不具合の発生などを電話で受け付け、対応する仕事に従事するもの」は「036-01 社外ヘルプデスク受付係（電話によるもの）」とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業分類の記載から、サポートに関する仕事の分類先を当サイトで整理すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>分類項目</th>
                  <th className={th}>大分類・中分類</th>
                  <th className={th}>主な問い合わせの相手（当サイトの整理）</th>
                  <th className={th}>分類される仕事（記載の要約）</th>
                </tr>
              </thead>
              <tbody>
                {definitionRows.map((r) => (
                  <tr key={r.code}>
                    <td className={td}>{r.code}</td>
                    <td className={td}>{r.group}</td>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.work}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JILPT「第5回改定 厚生労働省編職業分類」010-04・010-05・036-01・036-04・043-01の説明と分類上の注記。「主な問い合わせの相手」は当サイトが記載をもとに整理したもので、分類表にこの列はありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            分類の考え方を当サイトでまとめると、社内の利用者を対象に、設定・OSやソフトウェアの保守・障害対応まで担う仕事は技術の職業（010-05）、市販製品の利用者からの電話・メールの問い合わせに応じる仕事は事務的職業（036-01）という区分です。求人の「テクニカルサポート」「サポートエンジニア」は、両者のどちらにも当たり得るため、問い合わせの相手と、調査・設定・障害対応をどこまで担うかを職務内容でご確認ください。なお、システム・ネットワークの運用・監視・管理を主に行う仕事は「010-04 ITシステム運用管理者」、コンピュータ機器の保守・修理は「075-02 電気機械器具整備・修理工」に分類されます（機器保守については<Link href="/knowledge/customer-engineer/" className="text-blue-600 hover:underline">カスタマーエンジニアとは</Link>でご説明しています）。
          </p>
        </section>

        <section id="names" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業名索引の「サポート」を含む職業名（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省編職業分類の「小分類項目名及び例示職業名索引」から、「サポート」を含む職業名を当サイトで抜き出しました。該当は6件で、「サポートエンジニア」という職業名、および「テクニカルサポート」単独の職業名は収録されていませんでした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職業名</th>
                  <th className={th}>分類番号</th>
                  <th className={th}>小分類</th>
                </tr>
              </thead>
              <tbody>
                {nameRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.code}</td>
                    <td className={td}>{r.cls}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">数え方：JILPT「第5回改定 厚生労働省編職業分類」（PDF・522ページ）をテキストに変換し、第5章「小分類項目名及び例示職業名索引」の範囲で「サポート」を含む職業名を数えました（2026年12月4日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            6件のうち、IT機器・ソフトウェアの利用者支援に関するものは5件で、技術の職業（010-05）に入るのは「社内サポートデスク」の1件のみでした。残る4件は事務的職業（036-01・036-04）とサービスの職業（058-99）に分類されています。職業分類上、「サポート」の名称がつく職業の多くは問い合わせの受付・応対を中心とする仕事として扱われていることがわかります。
          </p>
        </section>

        <section id="wage-category" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">賃金統計ではどの職種に集計されるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査は、厚生労働省編職業分類とは別に、調査用の職種番号を定めています。調査票の記入要領に付属する「資料3 職種一覧と解説」と「役職･職種一覧表」を当サイトで確認したところ、「ヘルプデスク」「テクニカルサポート」「サポートエンジニア」を例示に挙げた職種はありませんでした。IT関連で最も近いと考えられるのは「1109 その他の情報処理・通信技術者」で、仕事の概要は次のとおりです。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-600 leading-relaxed text-sm mb-4">
            構築されたシステムに関する安全性の確保を含めた維持・管理・保守の仕事に従事するもの、有線電気通信・無線通信などの事業用電気通信設備及びLAN設備に関する計画・設計・施設工事の監督・維持管理などの技術的な仕事に従事するもの、通信規格など通信技術に関する技術的な仕事に従事するものなど、[1101 システムコンサルタント・設計者]及び[1104 ソフトウェア作成者]に含まれない情報処理・通信技術に関する仕事に従事するものをいう。
          </blockquote>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「令和8年賃金構造基本統計調査」資料3 職種一覧と解説 1109（原文のまま）。含まれる職種の例は、ITサービスマネージャ、システム保守技術者、サーバー管理者、情報セキュリティ技術者、電気通信主任技術者、電気通信施設技術者、有線電気通信技術者、無線電気通信技術者です。役職･職種一覧表では、このほかに「AI開発者」も1109に挙げられています。資料は令和8年調査用ですが、1101・1104・1109・1256の職種名は令和7年調査の集計表と同じです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、電話での問い合わせ応対については、「1256 電話応接事務員」の含まれる職種の例に「コールセンターオペレーター」があり、仕事の概要は「電話の呼び出し・交換・取次ぎの仕事や電話による苦情、照会への対応、アポイントの取り付けなどの仕事に従事するものをいう」と記載されています。厚生労働省編職業分類でテクニカルサポート受付係が属する「036-01 コールセンターオペレーター」に名称が対応する区分です（当サイトの整理です）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、職種一覧には「[1072〜1119 技術者]は、仕事を遂行するために通例、大学（短期大学を除く）の課程を修了したか又はこれと同程度以上の専門的知識を必要とするもの」と記載され、該当する職種がない場合は「最も近いと思われるものを1つ記入してください」とされています。ヘルプデスクやテクニカルサポートの担当者がどの職種番号で回答されているかは、回答する事業所の判断によるため、統計からは確認できません。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">テクニカルサポートの年収の参考値（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前の節の整理にもとづき、令和7年賃金構造基本統計調査の職種（小分類）別の表から、技術職に近い「その他の情報処理・通信技術者」と、電話での応対に近い「電話応接事務員」の値を抜き出し、年収目安を算出しました。比較のため、開発・設計の職種も並べています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種（職種番号）</th>
                  <th className={th}>含まれる職種の例</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>月の労働時間（所定内＋超過）</th>
                  <th className={`${th} text-right`}>きまって支給する現金給与額</th>
                  <th className={`${th} text-right`}>年間賞与その他特別給与額</th>
                  <th className={`${th} text-right`}>年収目安</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.job}>
                    <td className={td}>{r.job}</td>
                    <td className={td}>{r.ex}</td>
                    <td className={`${td} text-right`}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.hours}</td>
                    <td className={`${td} text-right`}>{r.monthly}</td>
                    <td className={`${td} text-right`}>{r.bonus}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表（産業計・男女計・企業規模計10人以上）。年収目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出し、0.1万円単位に四捨五入しました。含まれる職種の例は同調査の資料3 職種一覧と解説によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            「その他の情報処理・通信技術者」と「電話応接事務員」の年収目安の差は202.8万円で、このうち年間賞与その他特別給与額の差が69.78万円を占めます。サポートの仕事が技術職として扱われるか、問い合わせの受付として扱われるかで、参考になる水準が大きく異なります。なお、残業代などを含まない所定内給与額を使って同じ方法で計算すると、それぞれ565.7万円と374.7万円になります（当サイト算出）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「その他の情報処理・通信技術者」について、企業規模別の値は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業規模</th>
                  <th className={`${th} text-right`}>平均年齢</th>
                  <th className={`${th} text-right`}>きまって支給する現金給与額</th>
                  <th className={`${th} text-right`}>年間賞与その他特別給与額</th>
                  <th className={`${th} text-right`}>年収目安</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r.size}>
                    <td className={td}>{r.size}</td>
                    <td className={`${td} text-right`}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.monthly}</td>
                    <td className={`${td} text-right`}>{r.bonus}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表（産業計・男女計）。年収目安の算出方法は上の表と同じです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            1,000人以上と10〜99人の差は116.2万円で、月々の給与（4.06万円の差）よりも賞与（67.48万円の差）の開きが大きくなっています。男女別では、男性が635.9万円（平均43.2歳）、女性が509.3万円（平均38.7歳）と算出されました。いずれも企業規模計の値です。インフラ系の職種全体の年収の見方は、<Link href="/salary/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの年収</Link>でご説明しています。
          </p>
        </section>

        <section id="outlook" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">テクニカルサポートの将来性：公的統計で確認できること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            テクニカルサポートやヘルプデスクだけの求人数や将来予測を示した公的統計は、当サイトでは確認できませんでした。そのため、ここではハローワークの一般職業紹介状況から、ヘルプデスクを含むIT職全体の区分と考えられる「情報処理・通信技術者」の値をご紹介します（パートタイムを含む常用）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>期間</th>
                  <th className={`${th} text-right`}>情報処理・通信技術者の有効求人倍率</th>
                  <th className={`${th} text-right`}>職業計の有効求人倍率</th>
                  <th className={`${th} text-right`}>有効求人数</th>
                  <th className={`${th} text-right`}>有効求職者数</th>
                </tr>
              </thead>
              <tbody>
                {ratioRows.map((r) => (
                  <tr key={r.period}>
                    <td className={td}>{r.period}</td>
                    <td className={`${td} text-right`}>{r.it}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.offers}</td>
                    <td className={`${td} text-right`}>{r.seekers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「一般職業紹介状況（職業安定業務統計）」長期時系列表 第21表 職業別労働市場関係指標（実数）（e-Stat、2026年12月1日公開）。有効求人数・有効求職者数は情報処理・通信技術者の値です。年度は年度の値、2026年10月は月の値で、いずれも季節調整をしていない実数です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            情報処理・通信技術者の有効求人倍率は、4年度とも職業計を0.3倍以上上回っています。ただし、2022年度から2025年度にかけて、有効求人数が8.5％増えたのに対し、有効求職者数は12.4％増えており（当サイト算出）、倍率は1.51倍から1.45倍に下がりました。2026年10月の有効求職者数は39,280人で、2025年度の値をさらに上回っています。IT職を希望する人が増えるなかで、求人に対する競争はやや強まっていると読み取れます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この統計にはソフトウェア開発や運用管理など多くのIT職が含まれるため、テクニカルサポートの需要を直接示すものではありません。また、ハローワークを経由した求人・求職だけの集計で、民間の転職サービスの求人は含まれません。IT人材全体の需給の見通しは、<Link href="/knowledge/it-jinzai-demand/" className="text-blue-600 hover:underline">IT人材の需要を公的統計で確認した記事</Link>でご説明しています。将来性を判断する際は、職業分類で見たとおり、問い合わせの受付にとどまるか、設定・保守・障害対応まで担うかによって、参考になる統計の区分と賃金水準が変わる点にご留意ください。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数値をお読みいただく際の注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>賃金構造基本統計調査に、テクニカルサポート・ヘルプデスク・サポートエンジニアの職種区分はありません。本記事の年収目安は、仕事内容が近いと当サイトが判断した区分の値です。</li>
            <li>「その他の情報処理・通信技術者」には、サーバー管理者、情報セキュリティ技術者、電気通信技術者なども含まれます。</li>
            <li>年収目安は令和7年6月分の給与を12倍し、前年1年間の賞与を加えたもので、個人の年収を示すものではありません。企業規模10人以上の一般労働者の値です。</li>
            <li>有効求人倍率はハローワーク経由の求人・求職のみの値です。</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サポート職からのキャリアに関する詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事はテクニカルサポートの公的資料での扱いと賃金の参考値に絞ってご説明しました。サポート職からの職種の広げ方は、次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>インフラ職への移行：<Link href="/career/support-to-infra/" className="text-blue-600 hover:underline">サポート→インフラエンジニアへの転職ガイド</Link></li>
            <li>顧客の信頼性を技術で支える職種：<Link href="/career/cre/" className="text-blue-600 hover:underline">CRE転職ガイド</Link></li>
            <li>運用・構築の仕事の範囲：<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link></li>
            <li>インフラ職の賃金：<Link href="/salary/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの年収</Link></li>
            <li>機器の保守を担う職種：<Link href="/knowledge/customer-engineer/" className="text-blue-600 hover:underline">カスタマーエンジニアとは</Link></li>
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
            <li>JILPT「第5回改定 厚生労働省編職業分類」（010-04・010-05・036-01・036-04・043-01・043-99、小分類項目名及び例示職業名索引）：https://www.jil.go.jp/institute/seika/shokugyo/bunrui/documents/shokugyo05.pdf</li>
            <li>厚生労働省「賃金構造基本統計調査」調査票記入要領等（令和8年調査）：https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/index.html</li>
            <li>厚生労働省「令和8年賃金構造基本統計調査」資料3 職種一覧と解説（1072〜1119の注記、1101・1104・1109・1256）：https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-06.pdf</li>
            <li>厚生労働省「令和8年賃金構造基本統計調査」業種別主な職種早見表：https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf</li>
            <li>厚生労働省「賃金構造基本統計調査」役職･職種一覧表（Excel）：https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-08.xlsx</li>
            <li>厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</li>
            <li>厚生労働省「一般職業紹介状況（職業安定業務統計）」長期時系列表 第21表 職業別労働市場関係指標（実数）（2026年12月1日公開）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040533678</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "サポート→インフラエンジニアへの転職ガイド", href: "/career/support-to-infra/" },
              { name: "CRE転職ガイド", href: "/career/cre/" },
              { name: "カスタマーエンジニアとは", href: "/knowledge/customer-engineer/" },
              { name: "インフラエンジニアの年収", href: "/salary/infra-engineer/" },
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
