import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ITILとは｜ITサービスマネジメントの枠組みの定義・版の変遷（v3〜ITIL 4〜Version 5）とISO/IEC 20000との違い【2026年12月】";
const DESCRIPTION =
  "ITIL（アイティル）とは、英国政府が作成し、現在はPeopleCertが権利を持つITサービスマネジメントのベストプラクティスの枠組みです。2026年公開のVersion 5までの版の変遷、ITIL 4の構成要素、ISO/IEC 20000との違い、IPA試験での扱いを公式資料で整理しています。";
const URL = "/knowledge/itil/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "ITILの定義（PeopleCert・IPAの説明）" },
  { id: "history", label: "成り立ちと版の変遷（当サイト作成の年表）" },
  { id: "itil4", label: "ITIL 4 の構成要素" },
  { id: "version5", label: "ITIL (Version 5) で変わった点・引き継がれた点" },
  { id: "iso20000", label: "ISO/IEC 20000（JIS Q 20000）との関係" },
  { id: "japan", label: "IPA試験シラバスでの扱い（当サイト集計）" },
  { id: "career", label: "エンジニアのキャリアとの関係" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const historyRows = [
  {
    when: "初版（年は未確認）",
    what: "英国政府（公務部門）がITサービス管理の実践を文書化（ITIL の初版）",
    src: "PeopleCert は「30年以上」の実績があると説明し、2021年の買収発表では「過去30年にわたり英国政府が開発してきた枠組み」と記載。英国政府（2013年）は「公務部門が開発した」と説明",
  },
  {
    when: "2005年",
    what: "英国規格 BS 15000 が国際規格 ISO/IEC 20000 となる",
    src: "英国 OGC（政府商務局）の ITIL ページ（2008年1月の保存版）。ITIL の初版は BS 15000 と同時期に、整合をとって作成されたと記載",
  },
  {
    when: "2007年6月5日",
    what: "ITIL v3（サービスライフサイクルの書籍）がロンドンで公式に発表",
    src: "OGC の ITIL ページ（同上）",
  },
  {
    when: "2011年7月29日",
    what: "ITIL 2011 年版を公式出版社 TSO が発行",
    src: "TSO のプレスリリース（2011年9月7日）。2007年版との違いは表紙の「2011 Edition」の表示で見分けられると記載",
  },
  {
    when: "2013年",
    what: "英国内閣府と Capita plc の合弁会社 AXELOS が発足し、ITIL を管理",
    src: "英国政府の発表（2013年4月26日、Capita 51％・政府49％）、PeopleCert の買収完了の発表",
  },
  {
    when: "2019年2月",
    what: "ITIL 4 を公開（ITIL 4 Foundation の書籍が2月18日、研修・試験が2月28日に開始）",
    src: "AXELOS のニュース（2019年2月28日、Internet Archive の保存版）",
  },
  {
    when: "2021年",
    what: "PeopleCert が AXELOS を買収（評価額3億8,000万ポンド）",
    src: "PeopleCert の買収完了の発表（買収の合意発表は2021年6月21日）",
  },
  {
    when: "2026年",
    what: "ITIL (Version 5) の段階的な公開",
    src: "PeopleCert のニュース一覧・ITIL FAQ。ITIL 4 の全モジュールは2027年12月31日に終了する計画",
  },
];

const syllabusRows = [
  { file: "ITパスポート試験 シラバス（Ver.1.6.5）", itil: 2, jis: 0, note: "「サービスマネジメントのフレームワークとして，ITIL…があること」" },
  { file: "基本情報技術者試験 シラバス（Ver.1.9.2）", itil: 3, jis: 1, note: "「デファクトスタンダードとして世界で活用されているITIL…のあらましを理解する」ほか、フレームワークの用語例に1回" },
  { file: "応用情報技術者試験 シラバス（Ver.1.7.2）", itil: 3, jis: 1, note: "同じ文で「…ITILの目的，考え方を理解する」ほか、フレームワークの用語例に1回" },
  { file: "ITサービスマネージャ試験 シラバス（Ver.1.5.1）", itil: 1, jis: 1, note: "サービスマネジメントの用語例に「JIS Q 20000の規格群」と並んで1回" },
  { file: "情報処理安全確保支援士試験 シラバス追補版（科目A-2、Ver.1.4.0）", itil: 2, jis: 1, note: "応用情報技術者試験と同じ記載（変更箇所表示版も同数）" },
  { file: "試験要綱（Ver.1.5.7）", itil: 2, jis: 0, note: "出題範囲の用語例に1回、商標の注記（「ITILは，AXELOS Limitedの登録商標です」）に1回" },
  { file: "上記以外の10ファイル", itil: 0, jis: 0, note: "ストラテジスト・システムアーキテクト・PM・ネットワーク・DB・エンベデッド・監査・情報セキュリティマネジメント・支援士・用語集" },
];

const newSyllabusRows = [
  { file: "ITパスポート試験 シラバス案（Ver.2.0.2）", itil: 0, jis: 0 },
  { file: "基本情報技術者試験 シラバス案（Ver.2.0.2）", itil: 0, jis: 0 },
  { file: "高度情報技術試験・支援士試験 科目A-1 シラバス案（Ver.2.0.2）", itil: 0, jis: 1 },
  { file: "高度情報技術マネジメント試験 シラバス案（Ver.2.0.3）", itil: 0, jis: 1 },
  { file: "上記以外の7ファイル（試験要綱 Ver.2.1.0、新旧対応表、データマネジメント、情報セキュリティマネジメント、データ・AI、システム、支援士）", itil: 0, jis: 0 },
];

const v5Rows = [
  { kind: "入門", modules: "ITIL Foundation", count: "1", note: "閉じた形式（持ち込み不可）の多肢選択式。研修の受講は任意" },
  { kind: "上位（Practice Manager 系）", modules: "Monitor, Support and Fulfil／Plan, Implement and Control／Collaborate, Assure and Improve", count: "3", note: "各5プラクティス、計15プラクティス。試験形式は調整中（持ち込み可の試験を予定）" },
  { kind: "上位（その他）", modules: "ITIL Product／ITIL Service／ITIL Experience／ITIL Strategy／ITIL Transformation", count: "5", note: "持ち込み可の試験。Transformation はすべての称号に共通" },
  { kind: "拡張", modules: "ITIL AI Governance", count: "1", note: "受験の前提条件なし。称号とは結び付かない" },
  { kind: "移行用", modules: "ITIL Foundation Bridge／ITIL Managing Professional Transition", count: "2", note: "ITIL 4・v3 の資格保有者向け。Bridge は2027年12月31日に終了予定" },
];

const faqs = [
  {
    q: "ITILとは何ですか？",
    a: "ITIL（アイティル）は、ITサービスマネジメントのベストプラクティスをまとめた枠組み（フレームワーク）です。もとは英国政府が作成したもので、現在は2021年に AXELOS を買収した PeopleCert が権利を持っています。IPAの基本情報技術者試験シラバスでは「サービスマネジメントのフレームワークで，現在，デファクトスタンダードとして世界で活用されている」と説明されています。PeopleCert は現在、ITIL を「デジタル製品・サービス管理のためのベストプラクティスの枠組み」と位置づけています（2026年12月25日確認）。",
  },
  {
    q: "ITIL は何の略ですか？",
    a: "IT Infrastructure Library（ITインフラストラクチャ・ライブラリ）の略です。IPAの試験シラバスでは「ITIL（Information Technology Infrastructure Library）」と表記されています。英国 OGC の旧ページ（2008年の保存版）でも「The IT Infrastructure Library (ITIL)」と記載されていました。",
  },
  {
    q: "ITIL の最新版はどれですか？",
    a: "2026年12月25日時点の最新版は ITIL (Version 5) です。PeopleCert は Version 5 を段階的に公開しており、ITIL 4 の全モジュールは2027年12月31日に終了する計画を示しています（原文は「The current plan」）。ITIL 4 の資格は、Version 5 の上位資格の前提条件として引き続き認められます。",
  },
  {
    q: "ITIL 4 の構成要素には何がありますか？",
    a: "PeopleCert の ITIL 4 Foundation のページでは、サービスバリューシステム（サービスバリューチェーン、従うべき原則、ガバナンスを含む）、サービスマネジメントの4つの側面（組織と人材、情報と技術、パートナーとサプライヤ、バリューストリームとプロセス）、7つの従うべき原則、サービスバリューチェーン、ITIL のプラクティスが挙げられています。プラクティスは34あり、Version 5 でも34のまま2つのグループに整理し直されました。",
  },
  {
    q: "ITIL と ISO/IEC 20000 の違いは何ですか？",
    a: "ISO/IEC 20000-1 は、組織がサービスマネジメントシステムを確立・実施・維持・継続的に改善するための「要求事項」を定めた国際規格で、適合性評価（認証）にも使われます。日本では同じ内容の JIS Q 20000-1:2020 が発行されています。ITIL は、サービスマネジメントの進め方を示すベストプラクティスの枠組みで、PeopleCert の資格制度は個人を対象としています。英国 OGC は、ITIL の初版が BS 15000（ISO/IEC 20000 の前身）と整合をとって作成されたと説明していました。",
  },
  {
    q: "IPAの試験で ITIL は出題されますか？",
    a: "現行の試験制度（2026年度まで）では、ITパスポート試験・基本情報技術者試験・応用情報技術者試験・ITサービスマネージャ試験などのシラバスに ITIL の記載があります。一方、IPAが2026年12月22日に掲載した2027年度以降の新試験制度のシラバス案など11ファイルには、当サイトの集計で「ITIL」の語は0回でした。ただし、JIS Q 20000 の規格群は高度情報技術マネジメント試験などのシラバス案に残っており、サービスマネジメント自体は引き続き出題範囲に含まれています。シラバス案は変更される可能性があります。",
  },
  {
    q: "ITIL を学ぶとエンジニアのキャリアにどう役立ちますか？",
    a: "ITIL は、インシデント管理・変更管理・サービスレベル管理などの用語と考え方を、組織の内外で共通の言葉として使えるようにするための枠組みです。運用・保守、サービスデスク、SRE など、稼働中のサービスを扱う職種で、業務の説明や改善提案の土台になります。PeopleCert は、ITIL の認定者が世界で300万人を超えると公表しています。資格を取得する場合の受験料・難易度は、当サイトの「ITIL ファンデーションの受験料と難易度」で解説しています。",
  },
];

export default function ItilPage() {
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
          { name: "ITILとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ITILとは｜定義・版の変遷（v3〜ITIL 4〜Version 5）とISO/IEC 20000との違い
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ITILとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ITIL（アイティル、IT Infrastructure Library）は、ITサービスマネジメントのベストプラクティスをまとめた枠組みです。英国政府が作成し、2013年からは合弁会社 AXELOS、2021年からは同社を買収した PeopleCert が権利を持っています。IPAの試験シラバスでは「サービスマネジメントのフレームワークで，現在，デファクトスタンダードとして世界で活用されている」と説明されています。</strong>
            </p>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>2026年12月25日時点の最新版は ITIL (Version 5) で、ITIL 4 の全モジュールは2027年12月31日に終了する計画です。ITIL は進め方の指針であり、組織が認証を受けるための要求事項を定めた国際規格 ISO/IEC 20000（日本では JIS Q 20000）とは役割が異なります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・主な版：ITIL v3（2007年）→ 2011年版 → ITIL 4（2019年）→ ITIL (Version 5)（2026年）。当時の公式の発表・保存資料で確認しました</li>
              <li>・ITIL 4 の構成要素は、サービスバリューシステム、4つの側面、7つの従うべき原則、34のプラクティスなどです。34のプラクティスは Version 5 でも維持されています</li>
              <li>・IPAの現行の試験要綱・シラバス17ファイルのうち7ファイルに「ITIL」の記載がありましたが、2027年度以降の新試験制度のシラバス案など11ファイルでは0回でした（当サイト集計）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、ITIL の権利者である PeopleCert の公式サイト、英国政府・旧 OGC（政府商務局）・AXELOS の発表資料、ISO と日本規格協会の規格情報、IPA の試験要綱・シラバスを確認し、ITIL の定義と成り立ち、構成要素、ISO/IEC 20000 との関係、日本の国家試験での扱いを整理しました。年表と、IPAのシラバスにおける語の出現回数は当サイトが作成・集計したものです。ITIL Foundation 試験の受験料・難易度は、<Link href="/knowledge/itil-foundation/" className="text-blue-600 hover:underline">ITIL ファンデーションの受験料と難易度</Link>で解説しています。
        </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "PeopleCert「ITIL FAQ」「New ITIL Explained for Certified Professionals」、ITIL 4 Foundation・ITIL Foundation (Version 5) 製品ページ",
            "ITIL 公式サイト（itil.com）",
            "英国政府「New deal will market government professional qualifications」（2013年）",
            "英国 OGC「ITIL」ページ（Internet Archive の保存版）・AXELOS のニュース（同）",
            "ISO「ISO/IEC 20000-1:2018」（同）・日本規格協会「JIS Q 20000-1:2020」",
            "IPA「試験要綱・シラバス」「新試験制度の試験要綱・シラバスについて」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITILの定義（PeopleCert・IPAの説明）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITIL の説明は、版や資料によって表現が異なります。当サイトで確認した主な資料の記載は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料</th>
                  <th className={th}>ITIL の説明（要旨）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>PeopleCert「ITIL at a glance」（2026年）</td><td className={td}>デジタル製品・サービス管理のための世界的なベストプラクティスの枠組み（原文は「the global best‑practice framework for Digital Product and Service Management」）</td></tr>
                <tr><td className={td}>IPA 基本情報技術者試験シラバス Ver.1.9.2</td><td className={td}>サービスマネジメントのフレームワークで，現在，デファクトスタンダードとして世界で活用されているITIL（Information Technology Infrastructure Library）</td></tr>
                <tr><td className={td}>IPA ITパスポート試験シラバス Ver.1.6.5</td><td className={td}>サービスマネジメントのフレームワークとして，ITIL（Information Technology Infrastructure Library）があること</td></tr>
                <tr><td className={td}>英国 OGC の ITIL ページ（2008年1月の保存版）</td><td className={td}>ITサービスマネジメントで世界で最も広く受け入れられている手法。ITの資源を組織して事業価値を提供する方法と、ITサービスマネジメントのプロセス・機能・役割を文書化したもの</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：各資料（2026年12月25日確認）。英語の資料の要旨は当サイトの翻訳です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            以前は「ITサービス」の管理を対象とした枠組みとして説明されていましたが、PeopleCert は Version 5 について「以前の版は主にサービスマネジメントに焦点を当てていたが、現在の組織は製品とサービスを一体で管理している」と説明し、対象を「デジタル製品とサービス」に広げています。ITIL は規則や法令ではなく、組織が自らの状況に合わせて取り入れる指針です。PeopleCert も「adopt and adapt（取り入れて適応させる）」という表現を用いています。
          </p>
        </section>

        <section id="history" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">成り立ちと版の変遷（当サイト作成の年表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITIL の主な出来事を、英国政府・旧 OGC・公式出版社 TSO・AXELOS・PeopleCert の資料で確認できた範囲で年表にまとめました。現在の公式サイトに残っていない資料は、Internet Archive に保存された当時のページで確認しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時期</th>
                  <th className={th}>出来事</th>
                  <th className={th}>確認した資料</th>
                </tr>
              </thead>
              <tbody>
                {historyRows.map((r) => (
                  <tr key={r.when}>
                    <td className={`${td} whitespace-nowrap`}>{r.when}</td>
                    <td className={td}>{r.what}</td>
                    <td className={`${td} text-xs`}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：出典一覧の各資料（2026年12月25日確認）。表は当サイトが作成しました。初版（いわゆる V1）の正確な発行年と、V2 の発行時期は、当サイトでは当時の一次資料を確認できなかったため、年表に記載していません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            版の名称は、ITIL v3 から ITIL 4 で「v」が外れ、Version 5 で再び「Version」が付きました。PeopleCert の ITIL FAQ は、この理由を「ITIL が置き換えやリセットではなく、職業とともに進化していることを示すため」と説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            Version 5 の公開日について、PeopleCert の公式ページで日付を特定できる記載は確認できませんでした。PeopleCert のニュース一覧では Version 5 の解説記事がいずれも2026年付で掲載されており、ITIL Foundation (Version 5) の製品ページは Internet Archive では2026年2月9日に初めて保存されています（当サイト確認）。PeopleCert は「段階的に公開しており、その間 ITIL 4 も引き続き利用できる」と説明しています。
          </p>
        </section>

        <section id="itil4" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITIL 4 の構成要素</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PeopleCert の ITIL 4 Foundation の製品ページでは、学習内容として次の要素が挙げられています（2026年12月25日確認）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>構成要素</th>
                  <th className={th}>公式ページの説明（要旨）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>サービスバリューシステム（SVS）</td><td className={td}>サービスを作り、提供し、管理するための枠組み。サービスバリューチェーン、従うべき原則、ガバナンスを含む</td></tr>
                <tr><td className={td}>サービスマネジメントの4つの側面</td><td className={td}>組織と人材、情報と技術、パートナーとサプライヤ、バリューストリームとプロセス</td></tr>
                <tr><td className={td}>従うべき原則</td><td className={td}>ITIL のプラクティスを自組織に合わせて取り入れるための考え方。ITIL 4 では7つ（原文は「the seven guiding principles of ITIL 4」）</td></tr>
                <tr><td className={td}>サービスバリューチェーン</td><td className={td}>組織が活動と資源を最適化して価値を生み出す仕組み</td></tr>
                <tr><td className={td}>ITIL のプラクティス</td><td className={td}>事業戦略に沿った働き方を可能にする管理の実践。34のプラクティスがある（ITIL FAQ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：PeopleCert「ITIL 4 Foundation」製品ページ、「ITIL FAQ」（2026年12月25日確認）。要旨は当サイトの翻訳です。7つの原則それぞれの名称は、当サイトが確認した公式の公開ページには記載がなかったため掲載していません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ITIL の設計担当者が PeopleCert のサイトに寄稿した記事によると、ITIL 4 Foundation では34のプラクティスのうち15が研修の範囲で、そのうち7つは詳細まで理解が求められる重点プラクティスでした。プラクティスに関する問題は Foundation 試験の60％を占めていたとされています。プラクティスは「プロセスやツールではなく、管理の方法」と説明されており、たとえばインシデントを解決する一連の作業にはインシデント管理以外のプラクティスも関わるとされています。
          </p>
        </section>

        <section id="version5" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITIL (Version 5) で変わった点・引き継がれた点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PeopleCert の ITIL FAQ（2026年12月25日確認）には、Version 5 について次のように記載されています。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>ITIL 4 以前の版で実績のある概念やモデル（バリューシステムや従うべき原則など）を取り入れています。</li>
            <li>34の管理プラクティスはおおむね維持され、「製品・サービス管理のプラクティス」と「一般的管理のプラクティス」の2つのグループに整理されました。</li>
            <li>AI を前提とした設計（AI-native）とされ、AI のガバナンスに関する指針も含まれます。一方で、特定の技術には依存しない（technology-agnostic）とされています。</li>
            <li>ITIL 4 の拡張モジュールは Version 5 の資格体系には含まれず、内容は ITIL の指針全体に吸収されたと説明されています。</li>
            <li>Version 5 の資格は3年ごとの更新制です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            Version 5 の製品ページでは、4つの側面は「製品・サービス管理の側面」として、組織と人材、バリューストリームとプロセス、情報と技術、パートナーとサプライヤの4つが挙げられています。ITIL バリューシステムは、従うべき原則、ガバナンス、バリューチェーン活動、管理プラクティス、継続的改善をまとめたものと説明されています。前述の寄稿記事では、Foundation の研修は製品・サービスのライフサイクルの8つのステップに沿って構成されていると説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITIL FAQ に記載された Version 5 の資格体系を、当サイトでモジュールの種類ごとに数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>種類</th>
                  <th className={th}>モジュール</th>
                  <th className={thr}>数</th>
                  <th className={th}>補足</th>
                </tr>
              </thead>
              <tbody>
                {v5Rows.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.modules}</td>
                    <td className={tdr}>{r.count}</td>
                    <td className={`${td} text-xs`}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：PeopleCert「ITIL FAQ」（2026年12月25日確認）をもとに当サイトが分類・集計しました。上位モジュールは計8つです。称号は ITIL Practice Manager、ITIL Managing Professional、ITIL Strategic Leader の3つで、3つすべてを取得すると ITIL Master (Version 5) となります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Practice Manager 系の3モジュールに含まれるプラクティスは計15で、34のプラクティスの約44％にあたります（当サイト算出）。たとえば Monitor, Support and Fulfil には、サービスデスク、インシデント管理、問題管理、サービス要求管理、モニタリングとイベント管理が含まれます。ITIL の設計担当者の寄稿記事には「ITIL のプラクティスガイドと資格は2027年に更新予定」との注記があります。資格の移行や受験する版の選び方は、<Link href="/knowledge/itil-foundation/" className="text-blue-600 hover:underline">ITIL ファンデーションの受験料と難易度</Link>で解説しています。
          </p>
        </section>

        <section id="iso20000" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ISO/IEC 20000（JIS Q 20000）との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITIL とよく並べて扱われるのが、サービスマネジメントの国際規格 ISO/IEC 20000 です。両者の性格の違いを、公式資料で確認できた項目で比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>ITIL</th>
                  <th className={th}>ISO/IEC 20000-1</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>性格</td><td className={td}>ベストプラクティスの枠組み（指針）</td><td className={td}>サービスマネジメントシステム（SMS）の要求事項を定めた国際規格</td></tr>
                <tr><td className={td}>作成・管理</td><td className={td}>PeopleCert（2021年に AXELOS を買収）</td><td className={td}>ISO/IEC JTC 1/SC 40</td></tr>
                <tr><td className={td}>現行の版</td><td className={td}>ITIL (Version 5)（ITIL 4 は2027年末に終了予定）</td><td className={td}>第3版（2018年9月発行、2023年に見直しのうえ確認。2024年に追補1）</td></tr>
                <tr><td className={td}>日本での位置づけ</td><td className={td}>民間の枠組み・資格（日本語の試験あり）</td><td className={td}>JIS Q 20000-1:2020（2020年3月23日発行、2024年6月20日確認、ISO/IEC 20000-1:2018 と一致）</td></tr>
                <tr><td className={td}>認証・資格の対象</td><td className={td}>個人（ITIL Foundation などの資格）</td><td className={td}>組織（適合性評価を行う者が規格を使用できると記載）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：ISO「ISO/IEC 20000-1:2018」（iso.org は当サイトの環境から直接取得できなかったため、Internet Archive の2026年12月5日の保存版で確認）、日本規格協会「JIS Q 20000-1:2020」、PeopleCert「ITIL FAQ」（いずれも2026年12月25日確認）。表は当サイトが作成しました。日本産業標準調査会（JISC）のサイトは12月25日にサービス停止中で、確認できませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            両者の関係について、英国 OGC は2008年当時、「ITIL の初版は英国規格 BS 15000 と同時期に、整合をとって作成された。BS 15000 は2005年に ISO/IEC 20000 となった。OGC は今後の ITIL の版と ISO/IEC 20000 の整合を維持する」と説明していました。また TSO は、ITIL 2011年版が ISO/IEC 20000-1 の2011年版を反映していると発表しています。ISO/IEC 20000-1 の要求事項は、サービスの計画、設計、移行、提供、改善を含むとされています（ISO の規格紹介ページ）。組織として認証を目指す場合は ISO/IEC 20000、進め方や用語を学ぶ場合は ITIL というように、目的によって参照先が異なります。
          </p>
        </section>

        <section id="japan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IPA試験シラバスでの扱い（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本の国家試験で ITIL がどの程度扱われているかを確かめるため、IPAの「試験要綱・シラバス」のページに掲載されている現行の試験制度の17ファイルと、2026年12月22日に掲載された2027年度以降の新試験制度の11ファイル（試験要綱、新旧対応表、シラバス案）を2026年12月25日に取得し、語の出現回数を数えました。PDFから取り出した文字は全角・半角の表記ゆれがあるため、Unicodeの正規化（NFKC）と空白・改行の除去を行ってから数えています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto"><code>{`# IPAの試験要綱・シラバスPDFをpdftotextで文字化し、NFKC正規化・空白改行除去のうえ語の出現回数を数える
import sys, glob, os, subprocess, unicodedata
terms = ["ITIL", "JISQ20000", "ISO/IEC20000", "サービスマネジメントシステム", "インシデント管理", "問題管理", "変更管理", "サービスレベル管理", "SLA"]
print("file", *terms, sep="\\t")
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.pdf"))):
    raw = subprocess.run(["pdftotext", "-enc", "UTF-8", f, "-"], capture_output=True, text=True).stdout
    t = "".join(unicodedata.normalize("NFKC", raw).split())
    print(os.path.basename(f), *[t.count(k) for k in terms], sep="\\t")`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト実行（2026年12月25日、pdftotext 26.07.0、Python 3.9.6）。単純な文字列の一致を数えたもので、語の意味の違いは区別していません。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">現行の試験制度（2026年度まで）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ファイル</th>
                  <th className={thr}>「ITIL」</th>
                  <th className={thr}>「JIS Q 20000」</th>
                  <th className={th}>ITIL の記載箇所</th>
                </tr>
              </thead>
              <tbody>
                {syllabusRows.map((r) => (
                  <tr key={r.file}>
                    <td className={td}>{r.file}</td>
                    <td className={tdr}>{r.itil}</td>
                    <td className={tdr}>{r.jis}</td>
                    <td className={`${td} text-xs`}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA「試験要綱・シラバス」掲載のPDF（2026年12月25日取得）をもとに当サイトが集計。IPAは2026年12月22日にバージョン体系を変更しており（現行制度は Ver.1.x.x）、用語の見直し・整理などの変更はないと説明しています。基本情報・応用情報の「3回」は、見出しの「ITIL」、説明文中の「ITIL」、フレームワークの用語例の「ITIL」を合計した回数です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">2027年度以降の新試験制度（シラバス案）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ファイル</th>
                  <th className={thr}>「ITIL」</th>
                  <th className={thr}>「JIS Q 20000」</th>
                </tr>
              </thead>
              <tbody>
                {newSyllabusRows.map((r) => (
                  <tr key={r.file}>
                    <td className={td}>{r.file}</td>
                    <td className={tdr}>{r.itil}</td>
                    <td className={tdr}>{r.jis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：IPA「新試験制度の試験要綱・シラバスについて」掲載のPDF（2026年12月25日取得）をもとに当サイトが集計。「Infrastructure Library」の表記と小文字の「itil」も0回でした。IPAは「シラバスの内容は公表時点の検討状況に基づくものであり、変更する可能性があります」としています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            現行の試験制度では、17ファイルのうち7ファイル（変更箇所表示版を含む）に「ITIL」の記載がありました。基本情報技術者試験では ITIL の「あらまし」、応用情報技術者試験では「目的，考え方」の理解が求められており、試験区分によって求められる深さが異なります。ITサービスマネージャ試験のシラバスでは、サービスマネジメントの用語例として「JIS Q 20000の規格群（ISO/IEC 20000シリーズ）」と並んで記載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、新試験制度の11ファイルでは「ITIL」は0回でした。IPAは、現在の応用情報技術者試験と高度試験を再編して「高度情報技術マネジメント試験」「高度情報技術データ・AI試験」「高度情報技術システム試験」を新設する予定で、ITサービスマネージャ試験は新試験制度の試験区分の一覧に含まれていません（新試験区分の開始は令和9年秋以降の予定）。ただし、高度情報技術マネジメント試験のシラバス案には、サービスマネジメントの小分類に「JIS Q 20000の規格群（ISO/IEC 20000シリーズ）」やサービスレベル管理、インシデント管理などの用語例が残っています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            当サイトでは、この結果を「新試験制度では ITIL という名称の用語例が見当たらず、サービスマネジメントは JIS Q 20000 を軸に記載されている」と整理しています。シラバス案の語の有無だけで、出題の有無を判断することはできません。受験の際は、IPAが公表する最新の試験要綱・シラバスをご確認ください。現行のITサービスマネージャ試験の内容は、<Link href="/cert/it-service-manager/" className="text-blue-600 hover:underline">ITサービスマネージャ試験の解説</Link>をご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアのキャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITIL は、稼働中のサービスを安定して提供し、改善していくための共通の言葉として使われます。インシデント管理、問題管理、変更管理、サービスレベル管理などの用語は、IPAの基本情報技術者試験・応用情報技術者試験のシラバスにも含まれており、運用・保守の現場で用いられる用語と重なります。運用と保守の違いは、<Link href="/knowledge/operation-maintenance/" className="text-blue-600 hover:underline">運用保守とは</Link>で解説しています。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>PeopleCert は、ITIL の認定者が世界で300万人を超え、Fortune 500 企業の82％が ITIL を利用していると公表しています（ITIL 公式サイト「Key Facts about ITIL」、2026年12月25日確認。調査方法は同ページに記載がありません）。</li>
            <li>ITIL Foundation と ITIL AI Governance は研修の受講が必須ではなく、自習で受験できます。それ以外の Version 5 のモジュールは、認定研修機関または公式eラーニングでの受講が必要です（ITIL FAQ）。</li>
            <li>Version 5 では、サービスデスク、インシデント管理、変更管理など15のプラクティスを扱う Practice Manager 系のモジュールが設けられており、担当業務に近いプラクティスから学べる構成になっています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、ITIL の知識は運用・保守、サービスデスク、SRE など、サービスの稼働後を担う職種で、業務の説明や改善提案の土台として役立つと考えています。ただし、ITIL の資格の有無が採用や年収にどの程度影響するかを示す公的な統計は、当サイトの確認範囲では見当たりませんでした。求人票で ITIL が求められている場合は、用語の理解を求めているのか、資格の保有を条件としているのかを確認することをおすすめします。
          </p>
          <p className="text-slate-600 leading-relaxed">
            SRE（サイトリライアビリティエンジニアリング）と ITIL はいずれもサービスの信頼性を扱いますが、成り立ちと手法が異なります。SRE の仕事内容は<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SREとは</Link>で解説しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>ITIL の資格を取得する：<Link href="/knowledge/itil-foundation/" className="text-blue-600 hover:underline">ITIL ファンデーションの受験料と難易度</Link></li>
            <li>国家試験で運用マネジメントの力を示す：<Link href="/cert/it-service-manager/" className="text-blue-600 hover:underline">ITサービスマネージャ試験の解説</Link></li>
            <li>運用と保守の違い：<Link href="/knowledge/operation-maintenance/" className="text-blue-600 hover:underline">運用保守とは</Link></li>
            <li>信頼性のエンジニアリング：<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SREとは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>PeopleCert「ITIL FAQ」：<a href="https://www.peoplecert.org/help-and-support/faq-itil" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/help-and-support/faq-itil</a></li>
            <li>PeopleCert「New ITIL Explained for Certified Professionals」：<a href="https://www.peoplecert.org/news-and-announcements/itil-version-5-explained" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/news-and-announcements/itil-version-5-explained</a></li>
            <li>PeopleCert「ITIL Foundation (Version 5) and the ITIL practices: greater flexibility and practicality」：<a href="https://www.peoplecert.org/news-and-announcements/ITIL-Foundation-Version-5-and-the-ITIL-practices-greater-flexibility-and-practicality" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/news-and-announcements/ITIL-Foundation-Version-5-and-the-ITIL-practices-greater-flexibility-and-practicality</a></li>
            <li>PeopleCert「ITIL 4 Foundation」：<a href="https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565</a></li>
            <li>PeopleCert「ITIL Foundation (Version 5)」：<a href="https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154</a></li>
            <li>PeopleCert「PeopleCert completes Axelos acquisition」：<a href="https://www.peoplecert.org/news-and-announcements/2021/peoplecert-completes-axelos-acquisition" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.peoplecert.org/news-and-announcements/2021/peoplecert-completes-axelos-acquisition</a></li>
            <li>ITIL 公式サイト「Welcome to ITIL」：<a href="https://itil.com/welcome-to-itil" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://itil.com/welcome-to-itil</a></li>
            <li>ITIL 公式サイト「ITIL at a glance」：<a href="https://itil.com/at-a-glance" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://itil.com/at-a-glance</a></li>
            <li>英国政府「New deal will market government professional qualifications」（2013年4月26日）：<a href="https://www.gov.uk/government/news/new-deal-will-market-government-professional-qualifications" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.gov.uk/government/news/new-deal-will-market-government-professional-qualifications</a></li>
            <li>英国 OGC「ITIL」（2008年1月23日の Internet Archive 保存版）：<a href="https://web.archive.org/web/20080123105332/http://www.ogc.gov.uk/guidance_itil.asp" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20080123105332/http://www.ogc.gov.uk/guidance_itil.asp</a></li>
            <li>TSO「TSO Publishes ITIL 2011」（2011年9月7日）：<a href="https://www.prnewswire.co.uk/news-releases/tso-publishes-itil-2011-145114755.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.prnewswire.co.uk/news-releases/tso-publishes-itil-2011-145114755.html</a></li>
            <li>AXELOS「AXELOS launches ITIL 4 Foundation」（2019年2月28日、2019年4月10日の Internet Archive 保存版）：<a href="https://web.archive.org/web/20190410073453/https://www.axelos.com/news/axelos-launches-itil4-foundation" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20190410073453/https://www.axelos.com/news/axelos-launches-itil4-foundation</a></li>
            <li>ISO「ISO/IEC 20000-1:2018」（2026年12月5日の Internet Archive 保存版）：<a href="https://web.archive.org/web/20261205134110/https://www.iso.org/standard/70636.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20261205134110/https://www.iso.org/standard/70636.html</a></li>
            <li>日本規格協会「JIS Q 20000-1:2020」：<a href="https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=JIS%20Q%2020000-1:2020" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=JIS%20Q%2020000-1:2020</a></li>
            <li>IPA「試験要綱・シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/gaiyou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</a></li>
            <li>IPA「新試験制度の試験要綱・シラバスについて」：<a href="https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20260630.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20260630.html</a></li>
            <li>IPA「情報処理技術者試験及び情報処理安全確保支援士試験 2027年度以降の試験制度について」：<a href="https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ITIL ファンデーションの受験料と難易度", href: "/knowledge/itil-foundation/" },
              { name: "ITサービスマネージャ試験の解説", href: "/cert/it-service-manager/" },
              { name: "運用保守とは", href: "/knowledge/operation-maintenance/" },
              { name: "SREとは", href: "/knowledge/sre/" },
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
