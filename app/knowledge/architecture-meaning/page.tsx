import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "アーキテクチャの意味とは｜IT用語の定義と、ソフトウェア・システム・CPU・エンタープライズの違いを公式資料で整理【2026年】";
const DESCRIPTION =
  "IT用語のアーキテクチャとは、システムの基本的な構造と、その設計・変更の原則を指す言葉です。ISO/IEC/IEEE 42010の定義、ソフトウェア・システム・CPU・エンタープライズの4つの使い方の違い、代表的なアーキテクチャスタイルを公式資料で整理しました。";
const URL = "/knowledge/architecture-meaning/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "アーキテクチャの定義（ISO/IEC/IEEE 42010）" },
  { id: "compare", label: "4つの使い方の比較表（当サイト作成）" },
  { id: "computer", label: "コンピュータ・アーキテクチャ（CPU）" },
  { id: "software", label: "ソフトウェア・アーキテクチャと代表的なスタイル" },
  { id: "system", label: "システム・アーキテクチャと評価の観点" },
  { id: "enterprise", label: "エンタープライズ・アーキテクチャ（EA）" },
  { id: "egov", label: "法令の中での「アーキテクチャ」（当サイトのe-Gov検索集計）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "IT用語のアーキテクチャとは、簡単に言うと何ですか？",
    a: "システムの基本的な構造と、その構造を決めている考え方を指す言葉です。国際規格ISO/IEC/IEEE 42010（2011年版）は、アーキテクチャを「環境の中にあるシステムの基本的な概念または特性で、その要素、要素間の関係、設計と進化の原則に具現化されたもの」と定義しています（当サイト訳）。どの部品で構成し、部品どうしをどうつなぎ、どの原則に沿って作り変えていくかという、システムの骨格に当たる部分です。",
  },
  {
    q: "アーキテクチャと設計（デザイン）の違いは何ですか？",
    a: "明確な境界を定めた公的な基準は確認できませんでした。ISO/IEC/IEEE 42010の作業部会が運営するWebサイトでは、よく挙げられる違いとして、アーキテクチャは環境の中のシステムという外向きの視点に立ち、設計はシステムの境界が決まった後の内向きの視点に立つ、という説明を紹介しています。MicrosoftのAzure Architecture Centerも、アーキテクチャの方向を後から変えると費用がかかる可能性があると説明しています。両者の使い分けは組織や資料によって異なります。",
  },
  {
    q: "コンピュータ・アーキテクチャ（CPUのアーキテクチャ）とは何ですか？",
    a: "プログラマから見たコンピュータの属性、つまり命令やデータ形式など、ソフトウェアが前提にする仕様を指します。この用法は、1964年にIBMのAmdahl・Blaauw・Brooksが発表した論文「Architecture of the IBM System/360」で、アーキテクチャを「プログラマから見たシステムの属性」とし、データの流れや制御の構成、論理設計、物理的な実装とは区別すると定義したことに由来するとされています。同じアーキテクチャであれば、性能の異なる機種でも同じプログラムを動かせるという考え方です。",
  },
  {
    q: "マイクロサービスとモノリスのどちらを選べばよいですか？",
    a: "一律の正解はありません。MicrosoftのAzure Architecture Centerは、マイクロサービスを頻繁な変更とイノベーションが必要な複雑なドメインに適したスタイルとする一方、サービスの検出やデータの一貫性などで非常に複雑になり、成熟した開発とDevOpsの実践が必要になると説明しています。同センターは、アーキテクチャの純度を追うより実用性を重視し、解決する問題の性質と非機能要件の優先順位からスタイルを選ぶよう勧めています。",
  },
  {
    q: "エンタープライズ・アーキテクチャ（EA）とは何ですか？",
    a: "組織全体の業務・データ・アプリケーション・技術の構造を整理し、全体として最適化するための方法論または取り組みです。デジタル庁のDS-211は、EAを「企業の事業を構成する要素（組織や人的資源等）の構造を整理して、構造化する方法論、またはその取り組み」とし、業務プロセスや情報システム等の最適化・効率化を図るために導入・推進されると説明しています。同文書はガバナンス・業務・アプリケーション・技術の4つのレイヤーで構成を示しています。",
  },
  {
    q: "アーキテクチャを扱う仕事に就くには、どの資格が参考になりますか？",
    a: "国家試験では、IPAのシステムアーキテクト試験が、要件を定義し「それを実現するためのアーキテクチャを設計し、開発を主導する者」を対象者像としています。経済産業省とIPAのITスキル標準では、ITアーキテクトがこの試験に対応する職種です。なお、IPAは現行の試験制度を2026年度の実施をもって終了し、2027年度から新試験制度へ移行する予定と公表しています。クラウドでは各社の認定資格もあり、AWSのWell-Architectedフレームワークなどが評価の観点として使われます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：公式・公的資料から整理（2026年12月13日確認）
const compareRows: {
  kind: string;
  target: string;
  decide: string;
  source: string;
  role: string;
}[] = [
  {
    kind: "コンピュータ・アーキテクチャ（CPUのアーキテクチャ）",
    target: "CPU・コンピュータ本体",
    decide: "命令の種類、データ形式、記憶装置の扱い、入出力など、プログラマから見える属性",
    source: "Amdahl・Blaauw・Brooks（1964）IBM System/360 の論文",
    role: "CPU・半導体の設計、組み込みソフトウェアの開発（当サイトの整理）",
  },
  {
    kind: "ソフトウェア・アーキテクチャ",
    target: "1つのアプリケーション・サービス",
    decide: "部品（層・サービス）への分け方、部品どうしの依存関係と通信方式",
    source: "Microsoft Azure Architecture Center「アーキテクチャ スタイル」",
    role: "ITスキル標準のITアーキテクト（専門分野：アプリケーションアーキテクチャ）",
  },
  {
    kind: "システム・アーキテクチャ（ITアーキテクチャ）",
    target: "ハードウェア・ソフトウェア・ネットワーク・データを含む情報システム全体",
    decide: "情報システムの構造、システム方式、可用性・セキュリティ・性能などの非機能要件",
    source: "IPA システムアーキテクト試験の対象者像、ITスキル標準V3 2011、AWS Well-Architected",
    role: "システムアーキテクト試験、ITアーキテクト（インフラストラクチャ・インテグレーション）",
  },
  {
    kind: "エンタープライズ・アーキテクチャ（EA）",
    target: "組織全体（業務・データ・アプリケーション・技術）",
    decide: "業務と情報システムの全体最適、各層の整合",
    source: "デジタル庁 DS-211、旧「業務・システム最適化指針」（2006年）",
    role: "ITストラテジスト試験（業務の一体的な企画）など",
  },
];

// Azure Architecture Center「アーキテクチャ スタイル」の要約表（2026年12月13日確認・同ページ最終更新 2026-11-05）
const styleRows: { name: string; dep: string; domain: string }[] = [
  { name: "N層", dep: "サブネットごとに分割された横方向の層", domain: "従来のビジネス ドメイン。更新の頻度が低い" },
  { name: "Web-キュー-ワーカー", dep: "非同期メッセージングで切り離されたフロントエンドとバックエンドのジョブ", domain: "リソースを集中的に使うタスクがある比較的単純なドメイン" },
  { name: "マイクロサービス", dep: "APIで相互に呼び出すサービスへの垂直方向（機能単位）の分解", domain: "複雑なドメイン。頻繁な更新" },
  { name: "イベントドリブン", dep: "プロデューサーとコンシューマー。サブシステムごとの独立したビュー", domain: "IoT とリアルタイム システム" },
  { name: "ビッグデータ", dep: "巨大なデータセットを小さなチャンクに分割し、並列処理", domain: "バッチとリアルタイムのデータ分析、機械学習による予測分析" },
  { name: "ビッグコンピューティング", dep: "何千ものコアへのデータ割り当て", domain: "シミュレーションなどの計算集約型のドメイン" },
];

// 当サイト集計：e-Gov 法令API v2 キーワード検索（2026年12月13日実行）
const egovRows: { word: string; laws: string; hits: string; note: string }[] = [
  { word: "アーキテクチャ", laws: "2", hits: "2", note: "2件ともコンピュータ（CPU）の意味。職業能力開発促進法施行規則 別表第十一、省エネ法施行規則 第92条第5項第4号" },
  { word: "アーキテクト", laws: "3", hits: "4", note: "すべて「システムアーキテクト試験」の試験名。廃止済みの法令2件（3か所）を除いた数" },
  { word: "マイクロサービス", laws: "0", hits: "0", note: "" },
  { word: "エンタープライズ・アーキテクチャ", laws: "0", hits: "0", note: "" },
  { word: "クラウド（参考）", laws: "47", hits: "91", note: "比較のため検索" },
];

export default function ArchitectureMeaningPage() {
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
          { name: "アーキテクチャの意味" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          アーキテクチャの意味とは｜IT用語の定義と、ソフトウェア・システム・CPU・エンタープライズの違いを公式資料で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】IT用語の「アーキテクチャ」の意味</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              ITの分野でアーキテクチャとは、システムの基本的な構造と、その構造を決めている設計・変更の原則を指す言葉です。もとは「建築（様式）」を意味する英語で、国際規格ISO/IEC/IEEE 42010（2011年版）は「環境の中にあるシステムの基本的な概念または特性で、その要素、要素間の関係、設計と進化の原則に具現化されたもの」と定義しています（当サイト訳）。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・何を対象にするかで、コンピュータ（CPU）・ソフトウェア・システム・エンタープライズ（組織全体）の4つの使い方に分かれます</li>
              <li>・コンピュータ・アーキテクチャは、1964年のIBM System/360の論文で「プログラマから見たシステムの属性」と定義された用法です</li>
              <li>・ソフトウェアでは、N層・マイクロサービス・イベントドリブンなどの「アーキテクチャスタイル」が代表例です（Microsoft Azure Architecture Centerは6種類を掲載）</li>
              <li>・エンタープライズ・アーキテクチャ（EA）は、組織の業務・データ・アプリケーション・技術の構造を整理する方法論で、デジタル庁の文書でも使われています</li>
              <li>・当サイトがe-Govで調べた範囲では、「アーキテクチャ」を含む現行法令は2件で、いずれもコンピュータ（CPU）の意味でした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          求人票や技術資料では「アーキテクチャ設計」「x86アーキテクチャ」「マイクロサービスアーキテクチャ」「EA」のように、同じ言葉が異なる対象に使われています。本記事では、言葉の意味と使い分けに絞り、ISO/IEC/IEEE、IPA、デジタル庁、AWS、Microsoftの公式資料と1964年の原論文をもとに整理しています。法令の中での使われ方は、当サイトがe-Gov法令APIで集計しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          アーキテクチャを設計する職種のキャリアや、ITスキル標準のレベルについては<Link href="/knowledge/it-architect/" className="text-blue-600 hover:underline">ITアーキテクトのキャリアパス</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "ISO/IEC/IEEE 42010 作業部会のWebサイト（2011年版の定義・2022年版の変更点）、IEEE SA 規格ページ（42010-2022 の適用範囲）",
            "G. M. Amdahl, G. A. Blaauw, F. P. Brooks, Jr. \"Architecture of the IBM System/360\", IBM Journal, April 1964",
            "IPA システムアーキテクト試験、ITスキル標準V3 2011",
            "デジタル庁 デジタル社会推進標準ガイドライン（DS-130 用語集、DS-211）、内閣官房 標準ガイドライン説明会資料（2015年）",
            "AWS Well-Architected フレームワーク、Microsoft Azure Architecture Center",
            "e-Gov 法令API v2 キーワード検索・法令本文（当サイト集計）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">アーキテクチャの定義（ISO/IEC/IEEE 42010）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            システムやソフトウェアのアーキテクチャを記述する方法を定めた国際規格が、ISO/IEC/IEEE 42010（Systems and software engineering — Architecture description）です。規格の作業部会が運営するWebサイトによると、2011年版では、architecture を次のように定義しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-600 text-sm leading-7 mb-4">
            fundamental concepts or properties of a system in its environment embodied in its elements, relationships, and in the principles of its design and evolution
            <br />
            （当サイト訳：環境の中にあるシステムの基本的な概念または特性で、その要素、要素間の関係、設計と進化の原則に具現化されたもの）
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            同サイトの解説では、この定義の要点を次のように説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>アーキテクチャは、システムのすべてではなく、そのシステムにとって基本的な（本質的な）部分を指します</li>
            <li>アーキテクチャそのものは抽象的な概念で、図や文書のような成果物ではありません。成果物は「アーキテクチャ記述（architecture description）」と呼んで区別しています</li>
            <li>「要素」「関係」「設計と進化の原則」のどれを重視するかは分野によって異なり、ソフトウェア・アーキテクチャは部品とその接続を、システム・アーキテクチャはサブシステムの構造と割り当てを、エンタープライズ・アーキテクチャは原則を重視する傾向があるとしています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            2022年11月に第2版（ISO/IEC/IEEE 42010:2022）が発行されました。IEEE SAの規格ページによると、第2版はソフトウェア、システム、企業（エンタープライズ）、製品、サービス、技術、事業領域などのさまざまな対象（entity）を扱い、対象のアーキテクチャと、それを表現するアーキテクチャ記述を区別しています。作業部会のサイトは、第2版で記述の対象が「System of Interest」から「Entity of Interest」に一般化されたと説明しています。なお、第2版の定義文そのものは、ISOのオンライン閲覧サービス（OBP）にアクセスできなかったため、当サイトでは確認できていません。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">4つの使い方の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ「アーキテクチャ」でも、何を対象にしているかで決める内容が変わります。当サイトでは、公式・公的資料での使われ方を、対象・決めること・関連する役割の3点で次のように整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>使い方</th>
                  <th className={th}>対象</th>
                  <th className={th}>主に決めること</th>
                  <th className={th}>根拠とした資料</th>
                  <th className={th}>関連する役割・試験</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.kind}>
                    <td className={td}>{r.kind}</td>
                    <td className={td}>{r.target}</td>
                    <td className={td}>{r.decide}</td>
                    <td className={td}>{r.source}</td>
                    <td className={td}>{r.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月13日）。各行の「主に決めること」は、根拠とした資料の記述を当サイトで要約したものです。4つの区分は互いに重なる部分があり、資料によって範囲の取り方が異なります。「関連する役割・試験」のうち、コンピュータ・アーキテクチャの行は公的な職種定義によらない当サイトの整理です。
          </p>
        </section>

        <section id="computer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">コンピュータ・アーキテクチャ（CPU）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンピュータの分野で「アーキテクチャ」という語を定義した文献としてよく引用されるのが、IBMのG. M. Amdahl、G. A. Blaauw、F. P. Brooks, Jr. による論文「Architecture of the IBM System/360」（IBM Journal、1964年4月）です。論文は、この語を次の意味で使うと注記しています。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-slate-600 text-sm leading-7 mb-4">
            The term architecture is used here to describe the attributes of a system as seen by the programmer, i.e., the conceptual structure and functional behavior, as distinct from the organization of the data flow and controls, the logical design, and the physical implementation.
            <br />
            （当サイト訳：ここでいうアーキテクチャとは、プログラマから見たシステムの属性、すなわち概念的な構造と機能的なふるまいを指し、データの流れと制御の構成、論理設計、物理的な実装とは区別する）
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            同論文の要旨は、System/360の特徴の1つとして、性能の幅が50倍ある6機種の間で、機械語の上位・下位の互換性を厳密に保ったことを挙げています。仕様（アーキテクチャ）と実装を分けることで、実装の異なる機種でも同じプログラムを動かせるようにしたという考え方です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            法令でも、この意味で使われています。省エネ法（エネルギーの使用の合理化及び非化石エネルギーへの転換等に関する法律）施行規則第92条第5項第4号は、特定エネルギー消費機器（いわゆるトップランナー制度の対象）から除外する電子計算機として「六十四ビットのコンピュータアーキテクチャ専用に設計された中央演算処理装置を搭載したもの」を挙げています。組み込み機器の開発でCPUを選ぶ場面については<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link>もご覧ください。
          </p>
        </section>

        <section id="software" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ソフトウェア・アーキテクチャと代表的なスタイル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            アプリケーションの単位で使う「アーキテクチャ」は、部品への分け方と部品どうしの関係を指します。MicrosoftのAzure Architecture Centerは、特定の特性を共有するアーキテクチャのファミリを「アーキテクチャ スタイル」と呼び、クラウドアプリケーションでよく見られるスタイルとして次の6つを挙げています。同センターは、この一覧が包括的なものではないとも明記しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>アーキテクチャ スタイル</th>
                  <th className={th}>依存関係の管理</th>
                  <th className={th}>適したドメイン</th>
                </tr>
              </thead>
              <tbody>
                {styleRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.dep}</td>
                    <td className={td}>{r.domain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Microsoft Azure Architecture Center「アーキテクチャ スタイル」（日本語版、最終更新 2026-11-05、2026年12月13日確認）の比較表を、表記を一部整えて転記しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">N層（クライアントサーバー型の3層構成を含む）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同センターの解説では、N層アーキテクチャはアプリケーションを論理層と物理層に分け、上位の層は下位の層のサービスを使えるが、下位の層は上位の層を使えない構成です。従来の3層アプリケーションは、プレゼンテーション層、中間層、データベース層で構成されるとしています。課題として、モノリシックな設計のため機能を独立して展開できない点が挙げられています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">マイクロサービスとモノリス</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイクロサービス アーキテクチャは、アプリケーションを小規模で自律的なサービスに分け、各サービスが1つのビジネス機能と独自のデータストアを持ち、APIで通信する構成です。同センターは、モノリシック（一体型）のアプリケーションではコードの依存関係が時間とともに絡み合いやすく、複数の部品が同じデータを扱うためスキーマの変更が複雑になると説明し、マイクロサービスはコードやデータストアを共有しないことでこれを避けるとしています。一方で、サービスの検出、データの一貫性、分散システムの管理が複雑になり、成熟した開発とDevOpsの実践が必要になるとも説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            同センターは、スタイルを選ぶ前に、解決する問題の性質を特定し、ビジネス上の要因と非機能要件に優先順位を付けるよう勧めています。また、アーキテクチャの方向を後から変えると費用がかかるため、事前の検討に労力をかける価値があるとしています。どのスタイルが適するかは、対象のドメインや更新の頻度、開発・運用体制によって異なるため、上の表は目安としてご覧ください。
          </p>
        </section>

        <section id="system" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">システム・アーキテクチャと評価の観点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務システムの開発で「アーキテクチャ設計」という場合は、ソフトウェアだけでなく、サーバー・ネットワーク・データベース・セキュリティを含む情報システム全体の構造を指すことがあります。IPAのシステムアーキテクト試験は、対象者像を「ITストラテジストによる提案を受けて、情報システムを利用したシステムの開発に必要となる要件を定義し、それを実現するためのアーキテクチャを設計し、開発を主導する者」としています。業務と役割には、全体最適の観点から情報システムの構造を設計することや、要件を実現し情報セキュリティを確保できる最適なシステム方式を設計することが含まれています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省とIPAのITスキル標準V3 2011は、ITアーキテクトの職種を、課題を分析して情報システム化要件として再構成し、「顧客のビジネス戦略を実現するために情報システム全体の品質（整合性、一貫性等）を保ったＩＴアーキテクチャを設計する」職種と説明しています。専門分野は、アプリケーションアーキテクチャ、インテグレーションアーキテクチャ、インフラストラクチャアーキテクチャの3つです。システムアーキテクト試験が工程のどこを担うかは<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link>で、試験の内容は<Link href="/cert/system-architect/" className="text-blue-600 hover:underline">システムアーキテクト試験は転職に効くか</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">AWS Well-Architected フレームワークの6本の柱</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウド上のシステム・アーキテクチャを評価する観点として、AWSはWell-Architected フレームワークを公開しています。同フレームワークは、ソフトウェアシステムの作成をビルの建設にたとえ、技術ソリューションを設計する際に次の6本の柱を疎かにすると、要件どおりに稼働するシステムの構築が困難になると説明しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>運用上の優秀性</li>
            <li>セキュリティ</li>
            <li>信頼性</li>
            <li>パフォーマンス効率</li>
            <li>コスト最適化</li>
            <li>持続可能性</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            これらは機能要件ではなく、いわゆる非機能要件に当たる観点です。システム・アーキテクチャの良し悪しは、機能が動くかどうかだけでなく、こうした観点のバランスで評価されます。クラウド環境でこの役割を担う職種は<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link>で扱っています。
          </p>
        </section>

        <section id="enterprise" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンタープライズ・アーキテクチャ（EA）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンタープライズ・アーキテクチャ（EA）は、1つのシステムではなく組織全体を対象にする用法です。デジタル庁のデジタル社会推進実践ガイドブック「DS-211 常時リスク診断・対処（CRSA）のエンタープライズアーキテクチャ（EA）」（2024年1月31日改定）は、EAを「企業の事業を構成する要素（組織や人的資源等）の構造を整理して、構造化する方法論、またはその取り組み」とし、業務プロセスや情報システム等の最適化・効率化を図るために導入・推進されると説明しています。同文書は、EAを次の4つのレイヤーで示しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ガバナンスレイヤー：目指すべき方向性（目的・効果）</li>
            <li>業務レイヤー：対象とする業務に関係する要素</li>
            <li>アプリケーションレイヤー：システムを構成する機能</li>
            <li>技術レイヤー：機能を実装するための技術</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            政府では、2003年の「電子政府構築計画」にもとづき、87分野で「業務・システム最適化計画」が策定されました。その進め方を定めた「業務・システム最適化指針（ガイドライン）」（2006年3月31日 各府省CIO連絡会議決定）は、「現行体系の作成」「将来体系の作成」「最適化計画の作成」といった手順で、業務とシステムを一体で見直す進め方を定めていました。内閣官房の説明会資料（2015年）によると、同指針は2014年12月3日に決定された「政府情報システムの整備及び管理に関する標準ガイドライン」によって廃止されました。現在は、デジタル庁が「デジタル社会推進標準ガイドライン」を公開しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、当サイトがデジタル社会推進標準ガイドラインの用語集（DS-130、2026年6月12日改定）を確認したところ、「アーキテクチャ」「EA」の見出し語はありませんでした。一方、文書名には「ゼロトラストアーキテクチャ適用方針」（DS-210）やDS-211のように「アーキテクチャ」が使われており、政府の文書でも用語集で定義せずに使われている語であることがわかります。
          </p>
        </section>

        <section id="egov" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令の中での「アーキテクチャ」（当サイトのe-Gov検索集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、デジタル庁が提供するe-Gov法令API（v2）のキーワード検索で、アーキテクチャに関する語が現行の法令（法律・政令・府省令など）の中に何か所あるかを調べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>検索した語</th>
                  <th className={th}>該当した法令数</th>
                  <th className={th}>該当した文の数</th>
                  <th className={th}>該当法令・備考</th>
                </tr>
              </thead>
              <tbody>
                {egovRows.map((r) => (
                  <tr key={r.word}>
                    <td className={td}>{r.word}</td>
                    <td className={td}>{r.laws}</td>
                    <td className={td}>{r.hits}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月13日）。e-Gov法令API v2 のキーワード検索（https://laws.e-gov.go.jp/api/2/keyword）に各語を指定して実行し、APIが廃止済み（Repeal）と返した法令を除いて数えました。「アーキテクチャ」の2件は、法令本文（law_data、asof=2026-12-13）で前後の文を確認しています。法令の条文中の文字列を検索した結果であり、告示・通達や行政機関の案内文は含みません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            「アーキテクチャ」を含む現行法令は2件で、職業能力開発促進法施行規則の別表第十一（職業訓練指導員の情報処理科の関連学科に「コンピュータ・アーキテクチャ」）と、前述の省エネ法施行規則第92条です。どちらもCPU・コンピュータの意味で、ソフトウェアやエンタープライズの意味での使用は見つかりませんでした。当サイトの見方としては、法令では1964年の論文に近いCPUの意味に限って使われており、IT業界の日常的な用法のほうが広いといえます。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>アーキテクチャを設計する職種のキャリア：<Link href="/knowledge/it-architect/" className="text-blue-600 hover:underline">ITアーキテクトのキャリアパス</Link></li>
            <li>アーキテクチャ設計が含まれる工程：<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link></li>
            <li>国家試験：<Link href="/cert/system-architect/" className="text-blue-600 hover:underline">システムアーキテクト試験は転職に効くか</Link></li>
            <li>クラウド上の設計：<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアとは</Link></li>
            <li>CPUを扱う開発：<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link></li>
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
            <li>ISO/IEC/IEEE 42010 作業部会サイト「Defining architecture」（2011年版の定義 3.2）：<a href="http://www.iso-architecture.org/42010/defining-architecture.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">http://www.iso-architecture.org/42010/defining-architecture.html</a></li>
            <li>ISO/IEC/IEEE 42010 作業部会サイト「Conceptual Model」（2022年版の変更点）：<a href="http://www.iso-architecture.org/42010/cm/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">http://www.iso-architecture.org/42010/cm/</a></li>
            <li>IEEE SA「IEEE/ISO/IEC 42010-2022」：<a href="https://standards.ieee.org/ieee/42010/6846/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://standards.ieee.org/ieee/42010/6846/</a></li>
            <li>G. M. Amdahl, G. A. Blaauw, F. P. Brooks, Jr. &quot;Architecture of the IBM System/360&quot;, IBM Journal of Research and Development, Vol. 8, No. 2, p. 87〜（1964年4月）、DOI：<a href="https://doi.org/10.1147/rd.82.0087" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doi.org/10.1147/rd.82.0087</a>（本文はカリフォルニア大学デービス校の講義資料として公開されているPDFで確認：<a href="https://www.ece.ucdavis.edu/~vojin/CLASSES/EEC272/S2005/Papers/IBM360-Amdahl_april64.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ece.ucdavis.edu/~vojin/CLASSES/EEC272/S2005/Papers/IBM360-Amdahl_april64.pdf</a>）</li>
            <li>IPA「システムアーキテクト試験」：<a href="https://www.ipa.go.jp/shiken/kubun/sa.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/sa.html</a></li>
            <li>IPA ITスキル標準V3 2011 職種の概要と達成度指標（4）ITアーキテクト（PDF）：<a href="https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024927.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/skill-standard/plus-it-ui/itss/ps6vr70000004x60-att/000024927.pdf</a></li>
            <li>デジタル庁「デジタル社会推進標準ガイドライン」：<a href="https://www.digital.go.jp/resources/standard_guidelines" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.digital.go.jp/resources/standard_guidelines</a></li>
            <li>デジタル庁 DS-130 標準ガイドライン群用語集（PDF）：<a href="https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/bb231f8c/20260715_resources_standard_guidelines_glossary_01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/bb231f8c/20260715_resources_standard_guidelines_glossary_01.pdf</a></li>
            <li>デジタル庁 DS-211 常時リスク診断・対処（CRSA）のエンタープライズアーキテクチャ（EA）（PDF、3.1節）：<a href="https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/ef841b43/20240131_resources_standard_guidelines_guidelines_03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/ef841b43/20240131_resources_standard_guidelines_guidelines_03.pdf</a></li>
            <li>内閣官房「政府情報システムの整備及び管理に関する標準ガイドライン」事業者向け説明会資料（2015年3月・4月、PDF）：<a href="https://www.cas.go.jp/info/pdf/siryo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cas.go.jp/info/pdf/siryo.pdf</a></li>
            <li>AWS Well-Architected フレームワーク「フレームワークの柱」：<a href="https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/the-pillars-of-the-framework.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/framework/the-pillars-of-the-framework.html</a></li>
            <li>Microsoft Azure Architecture Center「アーキテクチャ スタイル」：<a href="https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/</a></li>
            <li>Microsoft Azure Architecture Center「マイクロサービス アーキテクチャ スタイル」：<a href="https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/microservices" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/microservices</a></li>
            <li>Microsoft Azure Architecture Center「N層アーキテクチャ スタイル」：<a href="https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/n-tier" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/n-tier</a></li>
            <li>e-Gov 法令API v2 キーワード検索（例：アーキテクチャ）：<a href="https://laws.e-gov.go.jp/api/2/keyword?keyword=%E3%82%A2%E3%83%BC%E3%82%AD%E3%83%86%E3%82%AF%E3%83%81%E3%83%A3" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword?keyword=%E3%82%A2%E3%83%BC%E3%82%AD%E3%83%86%E3%82%AF%E3%83%81%E3%83%A3</a></li>
            <li>e-Gov 法令API v2 省エネ法施行規則（第92条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/354M50000400074?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/354M50000400074?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 職業能力開発促進法施行規則（別表第十一）：<a href="https://laws.e-gov.go.jp/api/2/law_data/344M50002000024?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/344M50002000024?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 情報処理の促進に関する法律施行規則（第37条 別表）：<a href="https://laws.e-gov.go.jp/api/2/law_data/428M60000400102?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/428M60000400102?asof=2026-12-13</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ITアーキテクトのキャリアパス｜ITスキル標準のレベルと試験", href: "/knowledge/it-architect/" },
              { name: "上流工程とは｜共通フレームの範囲・工数と工期の比率", href: "/knowledge/upstream/" },
              { name: "クラウドエンジニアとは｜NISTの定義・責任共有モデル", href: "/knowledge/cloud-engineer/" },
              { name: "ITエンジニアの種類一覧｜職業分類11職種と対応するIPA試験", href: "/knowledge/it-engineer-types/" },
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
