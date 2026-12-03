import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "運用保守とは｜運用と保守の違いを共通フレーム・JIS X 0161・IPA試験シラバスで整理【2026年】";
const DESCRIPTION =
  "運用保守とは、システムを手順どおりに動かす「運用」と、修正・変更を加える「保守」をまとめた呼び方です。IPAの共通フレーム2013と試験シラバスをもとに両者の違いを比較表で整理し、保守の4タイプとIT予算の配分、内製・外部委託の割合を公的資料でご説明します。";
const URL = "/knowledge/operation-maintenance/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "運用と保守の定義（共通フレーム2013・試験シラバス）" },
  { id: "compare", label: "運用と保守の違い（当サイト作成の比較表）" },
  { id: "types", label: "保守の4つのタイプ（JIS X 0161）" },
  { id: "syllabus", label: "IPA試験シラバスでの扱い（当サイト集計）" },
  { id: "budget", label: "IT予算の配分と内製・外部委託の割合（JUAS調査）" },
  { id: "career", label: "求人票の「運用保守」を読むときの確認点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "運用保守とは何ですか？",
    a: "システムの稼働開始後に行う「運用」と「保守」をまとめた呼び方です。IPAの基本情報技術者試験シラバス Ver.9.2では、運用オペレーションを「システムを安定稼働させるために、定められた手順に沿ってシステムの監視・操作・状況連絡を実施すること」、保守を「問題の発生、改善、機能拡張要求などへの対応として、既存システム及び／又は既存ソフトウェアの安全性を維持しつつ修正や変更を行うこと」と説明しています。「運用保守」という一語の公的な定義は、当サイトの確認範囲では見当たりませんでした。",
  },
  {
    q: "運用と保守の違いを一言でいうと何ですか？",
    a: "運用はシステムを変えずに決められた手順で動かし続ける仕事、保守はシステムそのものに修正や変更を加える仕事です（当サイトの整理）。IPAの共通フレーム2013でも、運用プロセス（3.1）と保守プロセス（2.6）は別のプロセスとして定められており、試験シラバスでは運用が「サービスマネジメント」、保守が「開発技術」の分類に置かれています。",
  },
  {
    q: "保守にはどのような種類がありますか？",
    a: "ソフトウェア保守の規格 ISO/IEC 14764（JIS X 0161）では、是正保守・予防保守・適応保守・完全化保守の4タイプが示されています。IPAの資料では、是正保守を「引渡し後に発見された問題を訂正するために行う受身の修正」、適応保守を「変化した又は変化している環境において、ソフトウェア製品を使用できるように保ち続けるために実施する修正」と紹介しています。試験シラバスの用語例には、これに加えて改良保守、オンサイト保守、遠隔保守なども挙がっています。",
  },
  {
    q: "企業のIT予算のうち、運用保守にはどのくらい使われていますか？",
    a: "運用保守費だけを取り出した公的な統計は、当サイトの確認範囲では見当たりませんでした。近い指標として、JUAS「企業IT動向調査報告書 2026」（2025年度調査）では、IT予算のうち「現行ビジネスの維持・運営」（ランザビジネス）の割合が75.9％、「ビジネスの新しい施策展開」（バリューアップ）が24.1％でした。ランザビジネスには運用保守のほか、法制度改定への対応やライセンス切れ・保守切れへの対応も含まれます。",
  },
  {
    q: "運用保守の仕事に役立つ資格はありますか？",
    a: "国家試験では、IPAの基本情報技術者試験・応用情報技術者試験のシラバスに、運用（サービスの運用）と保守（保守・廃棄）の両方の項目があります。運用の管理を専門に問う試験としてはITサービスマネージャ試験があり、民間資格ではITIL Foundationがあります。どの資格を選ぶかは、担当する業務が運用中心か保守中心かによって異なります。",
  },
];

const compareRows = [
  {
    item: "基本的な説明",
    ops: "システムを安定稼働させるために、定められた手順に沿ってシステムの監視・操作・状況連絡を実施する（運用オペレーション）",
    mnt: "問題の発生、改善、機能拡張要求などへの対応として、既存システム及び／又は既存ソフトウェアの安全性を維持しつつ修正や変更を行う",
    src: "基本情報技術者試験シラバス Ver.9.2（大分類6 中分類15「4. サービスの運用」、大分類4 中分類12「6. 保守・廃棄」）",
  },
  {
    item: "システムへの変更",
    ops: "作業指示書に従って操作する。システムそのものは変更しない",
    mnt: "システム・ソフトウェアと関連文書を修正し、修正後にテスト・レビューを行う",
    src: "基本情報技術者試験シラバス Ver.9.2／共通フレーム2013 ガイダンス 2.6.3・2.6.4",
  },
  {
    item: "対象",
    ops: "システムの運用、業務の運用、パッケージソフトウェア利用の支援",
    mnt: "引き渡し後のシステム及びソフトウェア製品",
    src: "共通フレーム2013 ガイダンス 3.1・2.6",
  },
  {
    item: "代表的な作業",
    ops: "ジョブスケジューリング、バックアップ、システムの監視と操作、アウトプットの管理、ジョブの復旧と再実行、サービスデスク",
    mnt: "保守プロセス開始の準備、問題把握及び修正の分析、修正の実施、保守レビュー及び／又は受入れ、再発防止策の実施、移行",
    src: "基本情報技術者試験シラバス Ver.9.2（用語例・保守の手順）",
  },
  {
    item: "共通フレームでの位置",
    ops: "運用・サービスプロセス「3.1 運用プロセス」",
    mnt: "テクニカルプロセス「2.6 保守プロセス」",
    src: "共通フレーム2013 第3部 目次",
  },
  {
    item: "担い手の呼び方",
    ops: "運用者",
    mnt: "保守者",
    src: "共通フレーム2013 ガイダンス 3.1・2.6.1",
  },
  {
    item: "職業分類",
    ops: "010-04 ITシステム運用管理者（運用・監視・維持・管理・安全性確保・保守）",
    mnt: "同じ 010-04 に含まれる（職業名の例示に「システム保守員」）。コンピュータ機器の保守作業は 075-02 カスタマーエンジニア",
    src: "JILPT「第5回改定 厚生労働省編職業分類 職業分類表 改定の経緯とその内容」",
  },
];

const typeRows = [
  {
    type: "是正保守（corrective maintenance）",
    def: "ソフトウェア製品の引渡し後に発見された問題を訂正するために行う受身の修正",
    note: "是正保守の一部として、是正保守を実施するまでシステム運用を確保するための計画外で一時的な修正を「緊急保守」と呼ぶ",
  },
  {
    type: "予防保守（preventive maintenance）",
    def: "引渡し後のソフトウェア製品の潜在的な障害が運用障害になる前に発見し、是正を行うための修正",
    note: "障害が表面化する前に手を打つ点が是正保守との違い",
  },
  {
    type: "適応保守（adaptive maintenance）",
    def: "引渡し後、変化した又は変化している環境において、ソフトウェア製品を使用できるように保ち続けるために実施する修正",
    note: "例として、オペレーティングシステムやミドルウェアの変更、ハードウェアの変更、法改正などに伴う改良が挙げられている",
  },
  {
    type: "完全化保守（perfective maintenance）",
    def: "引渡し後のソフトウェア製品の性能又は保守性を改善するための修正",
    note: "利用者のための改良、プログラム文書の改善、業務の改善に伴って機能要件が変わるときの改良などを指す",
  },
];

const syllabusRows = [
  { exam: "ITパスポート試験 Ver.6.5", types: "0", ops: "0", desk: "5", job: "0", note: "「保守」は、システムの安定稼働やITの進展・経営戦略の変化に対応するための修正・変更・改善として説明" },
  { exam: "基本情報技術者試験 Ver.9.2", types: "各1", ops: "4", desk: "4", job: "2", note: "4タイプは「保守のタイプ及び形態」の用語例" },
  { exam: "応用情報技術者試験 Ver.7.2", types: "各1", ops: "4", desk: "8", job: "2", note: "保守・廃棄の構成は基本情報と同じ" },
  { exam: "ITサービスマネージャ試験 Ver.5.1", types: "予防保守のみ1", ops: "3", desk: "7", job: "2", note: "大項目4「サービスの運用」、5-3「システム保守管理」" },
  { exam: "情報セキュリティマネジメント試験 Ver.4.1", types: "0", ops: "1", desk: "1", job: "0", note: "－" },
  { exam: "エンベデッドシステムスペシャリスト試験 Ver.5.1", types: "予防保守のみ2", ops: "0", desk: "0", job: "0", note: "状態監視や時間間隔にもとづく予防保守（機器の保守の文脈）" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";
const ext = "text-blue-600 hover:underline";

export default function OperationMaintenancePage() {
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
          { name: "運用保守とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          運用保守とは｜運用と保守の違いを共通フレーム・JIS X 0161・IPA試験シラバスで整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】運用保守とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>運用保守とは、稼働を始めたシステムを決められた手順で動かし続ける「運用」と、問題の訂正や環境の変化への対応のためにシステムを修正・変更する「保守」をまとめた呼び方です。IPAの共通フレーム2013では、運用プロセスと保守プロセスは別のプロセスとして定められています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・運用：監視・操作・ジョブスケジューリング・バックアップ・サービスデスクなど。システムそのものは変更しません</li>
              <li>・保守：問題の分析、修正の実施、テスト・レビュー、移行など。規格（JIS X 0161）では是正・予防・適応・完全化の4タイプに分けています</li>
              <li>・企業のIT予算では「現行ビジネスの維持・運営」が75.9％を占めます（JUAS 2025年度調査。運用保守以外の費用も含みます）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票では「運用保守」と一語で書かれることが多いものの、運用と保守では作業の中身も求められる技能も異なります。本記事では、IPA（独立行政法人情報処理推進機構）の「共通フレーム2013」と情報処理技術者試験のシラバス、ソフトウェア保守の規格 ISO/IEC 14764（JIS X 0161）を紹介したIPAの資料をもとに、運用と保守の違いを当サイトで比較表に整理しました。あわせて、IPAの試験シラバス17ファイルにおける運用・保守の用語の記載回数を当サイトで集計し、日本情報システム・ユーザー協会（JUAS）の調査からIT予算の配分と内製・外部委託の割合をご紹介します。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "IPA「共通フレーム2013」第3部 共通フレームとガイダンス（抜粋）",
            "IPA「共通フレーム2013の概説」（ソフトウェア・エンジニアリング・センター）",
            "IPA 情報処理技術者試験 シラバス（ITパスポート Ver.6.5、基本情報 Ver.9.2、応用情報 Ver.7.2、ITサービスマネージャ Ver.5.1 ほか）",
            "JUAS「企業IT動向調査報告書 2026」（2025年度調査）",
            "JILPT「第5回改定 厚生労働省編職業分類 職業分類表 改定の経緯とその内容」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">運用と保守の定義（共通フレーム2013・試験シラバス）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「運用保守」という一語を定義した公的な資料は、当サイトの確認範囲では見当たりませんでした。一方で、運用と保守のそれぞれについては、IPAの資料に説明があります。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">共通フレーム2013での位置づけ</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            共通フレーム2013はIPAが公開しているソフトウェアライフサイクルプロセスの枠組みで、ガイダンスには国際規格 ISO/IEC 12207（JIS X 0160）に適合すると記載されています。第3部の目次では、保守プロセスは「2. テクニカルプロセス」の「2.6 保守プロセス」、運用プロセスは「3. 運用・サービスプロセス」の「3.1 運用プロセス」として、別々に置かれています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            運用プロセスのガイダンスは、運用プロセスで扱う運用には「システムの運用、業務の運用及びパッケージソフトウェア利用の支援が含まれる」と説明しています。また、運用プロセスからもたらされる情報は、保守や企画などに関係する場合があるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            保守プロセスのガイダンスは、「システム及びソフトウェア製品は開発段階にあるものよりも保守段階にあるものが多い」と述べ、保守プロセスを代行するアウトソーシング契約を共通フレームでは「保守サービス」と呼ぶとしています。保守者の作業は、プロセス開始の準備（2.6.1）、問題把握及び修正分析（2.6.2）、修正の実施（2.6.3）、保守レビュー及び／又は受入れ（2.6.4）、移行（2.6.5）の順に記載されています。修正を実施するときは、システム開発プロセスとソフトウェア実装プロセスを開始するとされており、保守には開発の作業が含まれることが分かります。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">試験シラバスでの説明</h3>
          <p className="text-slate-600 leading-relaxed">
            基本情報技術者試験シラバス Ver.9.2は、運用オペレーションを「システムを安定稼働させるために、定められた手順に沿ってシステムの監視・操作・状況連絡を実施すること」、保守を「問題の発生、改善、機能拡張要求などへの対応として、既存システム及び／又は既存ソフトウェアの安全性を維持しつつ修正や変更を行うこと」と説明しています。同シラバスは、運用を「大分類6：サービスマネジメント」の「4. サービスの運用」に、保守を「大分類4：開発技術」の「6. 保守・廃棄」に分類しています。応用情報技術者試験シラバス Ver.7.2も同じ分類です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">運用と保守の違い（当サイト作成の比較表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の資料と職業分類から、運用と保守の違いを項目ごとに並べました。各行の右端に、その行の出典を記載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>運用</th>
                  <th className={th}>保守</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={`${td} font-medium whitespace-nowrap`}>{r.item}</td>
                    <td className={td}>{r.ops}</td>
                    <td className={td}>{r.mnt}</td>
                    <td className={`${td} text-xs text-slate-500`}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが各出典の記載を要約して作成したものです（2026年12月3日確認）。「システムそのものは変更しない」は、シラバスの「定められた手順に沿って」「作業指示書に従って操作する」という記載からの当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            職業分類では、運用と保守はどちらも「010-04 ITシステム運用管理者」に含まれます。定義は「構築されたシステム及びネットワークの運用・監視・維持・管理・安全性確保・保守に関する技術的な仕事」で、職業名の例示には運用監視オペレーター、システム運用管理者、システム保守員などが並んでいます。求人で運用と保守がまとめて扱われるのは、職業分類上も同じ区分だからといえます。構築の仕事との違いは<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容（構築と運用の違い）</Link>でご説明しています。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保守の4つのタイプ（JIS X 0161）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            共通フレーム2013のガイダンスは、保守プロセスと密接な関係を持つ規格として「ISO/IEC 14764（JIS X 0161）ソフトウェア保守」を挙げ、システム開発プロセスは「保守に伴う開発（是正保守、予防保守、適応保守、完全化保守）」を行う場合にも用いられるとしています。規格本文は有料のため、当サイトでは、IPAのソフトウェア・エンジニアリング・センターが公開している「共通フレーム2013の概説」に掲載された定義を引用します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>タイプ</th>
                  <th className={th}>定義（IPA資料の記載）</th>
                  <th className={th}>補足（同資料の注記の要約）</th>
                </tr>
              </thead>
              <tbody>
                {typeRows.map((r) => (
                  <tr key={r.type}>
                    <td className={`${td} font-medium`}>{r.type}</td>
                    <td className={td}>{r.def}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「共通フレーム2013の概説」（ソフトウェア・エンジニアリング・センター）の「4つの保守タイプ」の頁。同資料は、完全化保守の定義を ISO/IEC 14764:1999（JIS X 0161:2002）から引用したと注記しています。2006年版（JIS X 0161:2008）では完全化保守と予防保守の定義が似た表現になっているため、あえて旧規格の定義を掲載したとの説明です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            同じ資料の「現在の運用の位置付け」の図では、業務改善のニーズから行う「拡充開発」に完全化保守、ITの改善ニーズから行う「保守開発」に適応保守が対応づけられています。また、実際には複数の保守タイプが混合する案件も多いと注記されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            基本情報・応用情報の試験シラバスの用語例には、4タイプのほかに「改良保守」「ハードウェア保守」「日常点検」「オンサイト保守」「遠隔保守」も挙がっています。改良保守の定義は、当サイトが確認したIPAの資料には記載がありませんでした。保守の用語の一覧は<Link href="/knowledge/se-glossary/" className="text-blue-600 hover:underline">SE用語集</Link>でもご確認いただけます。
          </p>
        </section>

        <section id="syllabus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IPA試験シラバスでの扱い（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            運用と保守の用語が国家試験のどの区分で扱われているかを確かめるため、IPAの「試験要綱・シラバス」のページに掲載されている17のPDFを2026年12月3日に取得し、当サイトのMac上で語の出現回数を数えました。PDFから取り出した文字は全角・半角の表記ゆれがあるため、Unicodeの正規化（NFKC）と空白・改行の除去を行ってから数えています。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto"><code>{`# IPAのシラバス等PDFをpdftotextで文字化し、NFKC正規化・空白改行除去のうえ語の出現回数を数える
import sys, glob, os, subprocess, unicodedata
terms = ["是正保守", "予防保守", "適応保守", "完全化保守", "運用オペレーション", "サービスデスク", "ジョブスケジューリング", "保守契約"]
print("file", *terms, sep="\\t")
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.pdf"))):
    raw = subprocess.run(["pdftotext", "-enc", "UTF-8", f, "-"], capture_output=True, text=True).stdout
    t = "".join(unicodedata.normalize("NFKC", raw).split())
    print(os.path.basename(f), *[t.count(k) for k in terms], sep="\\t")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行したコマンドと出力（pdftotext 26.07.0、Python 3.9.6）：</p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto"><code>{`$ python3 -I om-scripts/count_terms.py om-dl/syl
file	是正保守	予防保守	適応保守	完全化保守	運用オペレーション	サービスデスク	ジョブスケジューリング	保守契約
shiken_yougo_ver5_1.pdf	0	0	0	0	0	0	0	0
syllabus_ap_ver7_2.pdf	1	1	1	1	4	8	2	1
syllabus_au_ver6_2.pdf	0	0	0	0	0	0	0	0
syllabus_db_ver4_1.pdf	0	0	0	0	0	0	0	0
syllabus_es_ver5_1.pdf	0	2	0	0	0	0	0	0
syllabus_fe_ver9_2.pdf	1	1	1	1	4	4	2	1
syllabus_ip_ver6_5.pdf	0	0	0	0	0	5	0	0
syllabus_nw_ver4_1.pdf	0	0	0	0	0	0	0	0
syllabus_pm_ver7_1.pdf	0	0	0	0	0	0	0	0
syllabus_sa_ver5_2.pdf	0	0	0	0	0	0	0	2
syllabus_sc_am2_tsuiho4_0.pdf	1	1	1	1	4	8	2	1
syllabus_sc_am2_tsuiho4_0_henkou.pdf	1	1	1	1	4	8	2	1
syllabus_sc_ver2_1.pdf	0	0	0	0	0	1	0	0
syllabus_sg_ver4_1.pdf	0	0	0	0	1	1	0	0
syllabus_sm_ver5_1.pdf	0	1	0	0	3	7	2	0
syllabus_st_ver4_2.pdf	0	0	0	0	0	0	0	0
youkou_ver5_6.pdf	0	0	0	0	4	6	1	0`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">当サイト実行（2026年12月3日）。ファイル名はIPAの公開ファイル名のままです。ip＝ITパスポート試験、fe＝基本情報技術者試験、ap＝応用情報技術者試験、sg＝情報セキュリティマネジメント試験、sm＝ITサービスマネージャ試験、es＝エンベデッドシステムスペシャリスト試験、sa＝システムアーキテクト試験、sc＝情報処理安全確保支援士試験（sc_am2_tsuiho は午前Ⅱの追補版とその変更箇所表示版）、youkou＝試験要綱、shiken_yougo＝試験で使用する用語など。単純な文字列の一致を数えたもので、語の意味の違いは区別していません。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">主な試験区分の比較</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験区分（シラバス）</th>
                  <th className={th}>保守の4タイプ</th>
                  <th className={thr}>運用オペレーション</th>
                  <th className={thr}>サービスデスク</th>
                  <th className={thr}>ジョブスケジューリング</th>
                  <th className={th}>該当箇所の確認結果</th>
                </tr>
              </thead>
              <tbody>
                {syllabusRows.map((r) => (
                  <tr key={r.exam}>
                    <td className={td}>{r.exam}</td>
                    <td className={td}>{r.types}</td>
                    <td className={tdr}>{r.ops}</td>
                    <td className={tdr}>{r.desk}</td>
                    <td className={tdr}>{r.job}</td>
                    <td className={`${td} text-xs`}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">上の実行結果から抜粋し、該当箇所を当サイトで読んで補記しました（2026年12月3日）。数値は語の出現回数です。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">集計から確認できること</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>保守の4タイプ（是正・予防・適応・完全化）がそろって記載されていたのは、基本情報技術者試験 Ver.9.2、応用情報技術者試験 Ver.7.2、情報処理安全確保支援士試験の午前Ⅱ追補版（とその変更箇所表示版）の4ファイルで、いずれも各1回でした。基本情報・応用情報では「保守のタイプ及び形態」の用語例です。</li>
            <li>ITサービスマネージャ試験 Ver.5.1は、大項目4「サービスの運用」に「4-1 システム運用管理」「4-2 運用オペレーション」「4-3 サービスデスク」を置き、保守は大項目5「ファシリティマネジメント」の「5-3 システム保守管理」で扱っています。5-3の概要には「予防保守の計画策定と実施遂行」が含まれますが、是正・適応・完全化の各保守は記載されていませんでした。運用の管理に重点を置いた試験といえます。</li>
            <li>ITパスポート試験 Ver.6.5には保守のタイプの用語はなく、保守は「システムの安定稼働、ITの進展や経営戦略の変化に対応するために、システム・ソフトウェアの修正、変更及び改善が行われること」と説明されています。サービスデスクは5回記載されていました。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            シラバスの用語例は出題範囲の目安を示すもので、出題の有無や頻度を示すものではありません。各試験の詳細は<Link href="/cert/it-service-manager/" className="text-blue-600 hover:underline">ITサービスマネージャ試験の解説</Link>、<Link href="/cert/applied-info/" className="text-blue-600 hover:underline">応用情報技術者試験の解説</Link>、<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者試験の解説</Link>をご覧ください。
          </p>
        </section>

        <section id="budget" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT予算の配分と内製・外部委託の割合（JUAS調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JUAS（一般社団法人日本情報システム・ユーザー協会）の「企業IT動向調査報告書 2026」は、東証上場企業とそれに準じる企業の計4,500社のIT部門長を対象に、2025年9月5日から10月24日に実施したアンケート調査（回答957社）の結果です。運用保守費そのものは調査項目にありませんが、近い指標が2つあります。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">IT予算のうち「現行ビジネスの維持・運営」の割合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同調査は、IT予算を「現行ビジネスの維持・運営」（ランザビジネス）と「ビジネスの新しい施策展開」（バリューアップ）に分けて尋ねています。調査票の注記では、ランザビジネスを「現行ビジネスを維持、運営するために必要な費用（法制度改定などを含む）」と、新たに起案する予算のうち「価値は変わらないもの（ライセンス切れや保守切れなども含む）」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>調査年度</th>
                  <th className={thr}>回答数</th>
                  <th className={thr}>ランザビジネス</th>
                  <th className={thr}>バリューアップ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>21年度</td><td className={tdr}>1,078</td><td className={tdr}>76.4％</td><td className={tdr}>23.6％</td></tr>
                <tr><td className={td}>22年度</td><td className={tdr}>993</td><td className={tdr}>76.1％</td><td className={tdr}>23.9％</td></tr>
                <tr><td className={td}>23年度</td><td className={tdr}>936</td><td className={tdr}>75.5％</td><td className={tdr}>24.5％</td></tr>
                <tr><td className={td}>24年度</td><td className={tdr}>941</td><td className={tdr}>76.2％</td><td className={tdr}>23.8％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>25年度</td><td className={tdr}>929</td><td className={tdr}>75.9％</td><td className={tdr}>24.1％</td></tr>
                <tr><td className={td}>25年度調査の3年後の目標</td><td className={tdr}>927</td><td className={tdr}>67.3％</td><td className={tdr}>32.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JUAS「企業IT動向調査報告書 2026」図表2-1-18「年度別 IT予算配分」（2026年12月3日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            報告書は、バリューアップ予算の比率は21年度から24％前後で推移して大きな変動はなく、22年度調査で掲げた3年後の目標（33.0％）にも届いていないと述べています。IT予算の約4分の3が既存システムの維持に使われる状況が続いていることになります。ただし、ランザビジネスには運用保守のほかライセンス費用なども含まれるため、この割合を運用保守費の割合と読み替えることはできません。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">システム運用・保守の内製・外部委託の度合い</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同報告書の図表7-2-3は、システム開発の工程ごとに、内製と外部委託のどちらが多いかを尋ねた結果です。「システム運用・保守」と、比較のために「システム企画」「設計・実装・テスト」の値を掲載します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>工程</th>
                  <th className={thr}>ほぼ内製</th>
                  <th className={thr}>内製が多い</th>
                  <th className={thr}>同程度</th>
                  <th className={thr}>外部委託が多い</th>
                  <th className={thr}>ほぼ外部委託</th>
                  <th className={thr}>内製側の合計</th>
                  <th className={thr}>外部委託側の合計</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>システム企画（n=886）</td><td className={tdr}>42.2</td><td className={tdr}>28.7</td><td className={tdr}>11.5</td><td className={tdr}>8.0</td><td className={tdr}>9.6</td><td className={tdr}>70.9</td><td className={tdr}>17.6</td></tr>
                <tr><td className={td}>設計・実装・テスト（n=884）</td><td className={tdr}>8.9</td><td className={tdr}>9.6</td><td className={tdr}>18.1</td><td className={tdr}>29.8</td><td className={tdr}>33.6</td><td className={tdr}>18.5</td><td className={tdr}>63.4</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>システム運用・保守（n=903）</td><td className={tdr}>20.5</td><td className={tdr}>21.9</td><td className={tdr}>19.3</td><td className={tdr}>18.4</td><td className={tdr}>19.9</td><td className={tdr}>42.4</td><td className={tdr}>38.3</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JUAS「企業IT動向調査報告書 2026」図表7-2-3「工程別 システム開発の内製／外部委託度合い」（単位：％）。「内製側の合計」「外部委託側の合計」は当サイトが表の値を足し合わせて算出したものです（システム企画の70.9％と設計・実装・テストの63.4％は報告書本文の値と一致）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            報告書は、システム運用・保守について「内製と外部委託の割合は拮抗している」とまとめています。設計・実装・テストでは外部委託が6割を超えるのに対し、運用・保守では内製側（42.4％）と外部委託側（38.3％）がほぼ同じ水準です（当サイト算出）。ユーザー企業の社内で運用保守を担う人と、ITベンダーで受託して担う人の両方がいることを示しています。社内での働き方は<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SEとは</Link>、受託側との違いは<Link href="/knowledge/ukeoi-vs-jisha/" className="text-blue-600 hover:underline">受託開発と自社開発の違い</Link>でご説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人票の「運用保守」を読むときの確認点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの資料から分かるとおり、「運用保守」という言葉には、手順どおりの監視・操作から、プログラムの修正を伴う保守開発まで、幅の広い作業が含まれます。当サイトでは、求人票と面接で次の点を確認することをおすすめしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>確認する点</th>
                  <th className={th}>理由・質問の例</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>運用と保守の比重</td><td className={td}>監視・ジョブ運用が中心か、修正・改修が中心かで必要な技能が異なります。「業務時間のうち、修正や改修の作業はどのくらいですか」と確認します</td></tr>
                <tr><td className={td}>保守のタイプ</td><td className={td}>障害対応（是正保守）中心か、OS・ミドルウェア更新への対応（適応保守）や機能改善（完全化保守）も担うかを確認します</td></tr>
                <tr><td className={td}>シフト・待機の有無</td><td className={td}>24時間監視の体制か、障害時の呼び出しがあるかを確認します</td></tr>
                <tr><td className={td}>内製か受託か</td><td className={td}>自社システムの運用保守か、顧客から受託した運用保守かで、契約の範囲と裁量が変わります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。求人票の読み方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>をご覧ください。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>構築と運用の違い・職業分類・賃金：<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link></li>
            <li>工程・運用の用語48語：<Link href="/knowledge/se-glossary/" className="text-blue-600 hover:underline">SE用語集</Link></li>
            <li>運用のサービスマネジメントの民間資格：<Link href="/knowledge/itil-foundation/" className="text-blue-600 hover:underline">ITIL ファンデーションの難易度</Link></li>
            <li>運用の管理を問う国家試験：<Link href="/cert/it-service-manager/" className="text-blue-600 hover:underline">ITサービスマネージャ試験の解説</Link></li>
            <li>サーバー・アカウントを用意する作業：<Link href="/knowledge/provisioning/" className="text-blue-600 hover:underline">プロビジョニングとは</Link></li>
            <li>運用を自動化・改善する職種：<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SREとは</Link></li>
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
            <li>IPA「第3部_共通フレームとガイダンス（P90～293ガイダンス部分を抜粋）」（PDF）：<a href="https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000062659.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000062659.pdf</a></li>
            <li>IPA ソフトウェア・エンジニアリング・センター「共通フレーム2013の概説」（PDF）：<a href="https://www.ipa.go.jp/archive/files/000027415.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/archive/files/000027415.pdf</a></li>
            <li>IPA「試験要綱・シラバスについて」：<a href="https://www.ipa.go.jp/shiken/syllabus/gaiyou.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</a></li>
            <li>IPA 基本情報技術者試験 シラバス Ver.9.2：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf</a></li>
            <li>IPA 応用情報技術者試験 シラバス Ver.7.2：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf</a></li>
            <li>IPA ITパスポート試験 シラバス Ver.6.5：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf</a></li>
            <li>IPA ITサービスマネージャ試験 シラバス Ver.5.1：<a href="https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014kl-att/syllabus_sm_ver5_1.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014kl-att/syllabus_sm_ver5_1.pdf</a></li>
            <li>JUAS「企業IT動向調査報告書 2026」（PDF）：<a href="https://juas.or.jp/cms/media/2026/04/JUAS_IT2026.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://juas.or.jp/cms/media/2026/04/JUAS_IT2026.pdf</a></li>
            <li>JUAS「企業IT動向調査」掲載ページ：<a href="https://juas.or.jp/library/research_rpt/it_trend/" target="_blank" rel="noopener noreferrer" className={ext}>https://juas.or.jp/library/research_rpt/it_trend/</a></li>
            <li>労働政策研究・研修機構「第5回改定 厚生労働省編職業分類 職業分類表 改定の経緯とその内容」（PDF）：<a href="https://www.jil.go.jp/institute/seika/shokugyo/bunrui/documents/shokugyo05.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.jil.go.jp/institute/seika/shokugyo/bunrui/documents/shokugyo05.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/" },
              { name: "SE用語集", href: "/knowledge/se-glossary/" },
              { name: "ITIL ファンデーションの難易度", href: "/knowledge/itil-foundation/" },
              { name: "ITサービスマネージャ試験の解説", href: "/cert/it-service-manager/" },
              { name: "プロビジョニングとは", href: "/knowledge/provisioning/" },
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
