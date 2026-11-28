import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SE用語集｜工程・契約・文書・品質・運用・体制の48語を公的資料と試験シラバスで整理【2026年】";
const DESCRIPTION =
  "SEの現場や求人票で使う工程・契約・文書・品質・運用・体制の用語48語を、IPAの共通フレーム2013と試験シラバス、民法などの公的資料で整理しました。各用語がITパスポート・基本情報・応用情報のどのシラバスに載っているかは当サイト集計です。";
const URL = "/knowledge/se-glossary/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "summary", label: "SE用語の調べ方と本記事の範囲" },
  { id: "names", label: "工程名の対応表（現場の呼び方と規格・シラバスの表記）" },
  { id: "count", label: "カテゴリ別の収録状況（当サイト集計）" },
  { id: "process", label: "工程の用語（13語）" },
  { id: "contract", label: "契約の用語（7語）" },
  { id: "document", label: "文書・図法の用語（7語）" },
  { id: "quality", label: "品質の用語（7語）" },
  { id: "operation", label: "運用の用語（8語）" },
  { id: "team", label: "体制の用語（6語）" },
  { id: "law", label: "請負と準委任の条文（民法）" },
  { id: "related", label: "工程・契約・職種の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SE用語の意味は何を基準に確認すればよいですか？",
    a: "当サイトでは、IPA（独立行政法人情報処理推進機構）の「共通フレーム2013」と、情報処理技術者試験のシラバス（ITパスポート Ver.6.5、基本情報技術者 Ver.9.2、応用情報技術者 Ver.7.2）を基準にしています。共通フレームはソフトウェアのライフサイクルの作業を「同じ言葉」で話すための共通の枠組みとして作られたもので、シラバスは試験で問われる知識の範囲と用語例を示しています。契約に関する用語は民法と労働者派遣法の条文で確認しています。",
  },
  {
    q: "「基本設計」「結合テスト」「総合テスト」はシラバスに載っていますか？",
    a: "当サイトでシラバス3区分の全文を検索したところ、「結合テスト」「総合テスト」の語は3区分のいずれにもありませんでした。「基本設計」も記載がなく、応用情報技術者試験のシラバスにデータベース開発工程の名称として「外部設計，内部設計」があるのみでした。シラバスでは「ソフトウェア統合テスト」「システム統合テスト」「ソフトウェア検証テスト」「システム検証テスト」などの表記が使われています。現場の呼び方とシラバスの表記は、本記事の工程名の対応表でご確認ください。",
  },
  {
    q: "請負契約と準委任契約の違いは何ですか？",
    a: "民法632条は、請負を「当事者の一方がある仕事を完成することを約し、相手方がその仕事の結果に対してその報酬を支払うことを約する」契約としています。準委任は、法律行為でない事務の委託で、委任の規定が準用されます（民法656条）。受任者は善良な管理者の注意をもって事務を処理する義務を負います（同644条）。成果に対して報酬を支払う準委任では、成果の引渡しと同時に報酬を支払うと定められています（同648条の2）。実際の契約内容は個別の契約書でご確認ください。",
  },
  {
    q: "基本情報技術者試験のシラバスには、本記事の48語のうち何語が載っていますか？",
    a: "当サイトの集計では、基本情報技術者試験シラバス Ver.9.2 の「用語例」に載っていたのは48語中40語、用語例以外の本文に載っていたのが4語、記載がなかったのが4語（基本設計・単体テスト・結合テスト・総合テスト）でした。応用情報技術者試験 Ver.7.2 は用語例41語、ITパスポート試験 Ver.6.5 は用語例28語です。",
  },
  {
    q: "ITILの最新版は何ですか？",
    a: "ITILの認定を行うPeopleCertの日本語の認定ページ（2026年11月29日確認）には、認定のバージョンとして「ITIL (Version 5)」と「ITIL 4」が並んで掲載されており、「ITIL Foundation (Version 5)」が入門の認定として案内されていました。シラバスでは、ITILは「サービスマネジメントのフレームワーク」として扱われています。",
  },
];

const nameRows = [
  {
    field: "要件定義",
    slcp: "システム要件定義／ソフトウェア要件定義",
    fe: "1. システム要件定義・ソフトウェア要件定義",
  },
  {
    field: "基本設計",
    slcp: "システム方式設計／ソフトウェア方式設計",
    fe: "2. 設計（システム設計・ソフトウェア設計）",
  },
  {
    field: "詳細設計",
    slcp: "ソフトウェア詳細設計",
    fe: "2. 設計（ソフトウェア設計・ソフトウェアユニットの設計）",
  },
  {
    field: "製作（プログラミング・単体テスト）",
    slcp: "ソフトウェアコード作成及びテスト",
    fe: "3. 実装・構築（ソフトウェア構築・ソフトウェアユニットのテスト）",
  },
  {
    field: "結合テスト",
    slcp: "ソフトウェア結合／システム結合",
    fe: "4. 統合・テスト（ソフトウェア統合テスト・システム統合テスト）",
  },
  {
    field: "総合テスト（ベンダ確認）",
    slcp: "ソフトウェア適格性確認テスト／システム適格性確認テスト",
    fe: "4. 統合・テスト（ソフトウェア検証テスト・システム検証テスト）",
  },
  {
    field: "総合テスト（ユーザ確認）",
    slcp: "ソフトウェア導入支援／ソフトウェア受け入れ支援",
    fe: "5. 導入・受入れ支援（受入れテスト・妥当性確認テスト）",
  },
];

type Mark = "用語例" | "本文" | "－";
type Term = {
  cat: "process" | "contract" | "document" | "quality" | "operation" | "team";
  term: string;
  def: string;
  src: string;
  ip: Mark;
  fe: Mark;
  ap: Mark;
  link?: { href: string; name: string };
};

const terms: Term[] = [
  // 工程
  {
    cat: "process",
    term: "要件定義",
    def: "システムとソフトウェアに求められる要件を明らかにし、技術的に実現できるかを検証して文書化する工程です。IPAのデータ白書では、共通フレームのシステム要件定義・ソフトウェア要件定義に対応づけられ、共同レビューを行うとされています。",
    src: "IPA「ソフトウェア開発データ白書2018-2019」付録A.1",
    ip: "本文",
    fe: "本文",
    ap: "用語例",
    link: { href: "/knowledge/upstream/", name: "上流工程とは" },
  },
  {
    cat: "process",
    term: "基本設計",
    def: "ハードウェア・ソフトウェア・手作業の分担を明確にし、システムの最上位の構造とソフトウェアコンポーネントを決める工程です。データ白書では、システム方式設計・ソフトウェア方式設計に対応づけられています。応用情報のシラバスでは、データベース開発工程の名称として「外部設計，内部設計」が使われています。",
    src: "IPAデータ白書 付録A.1／応用情報シラバス",
    ip: "－",
    fe: "－",
    ap: "本文",
    link: { href: "/knowledge/upstream/", name: "上流工程とは" },
  },
  {
    cat: "process",
    term: "詳細設計",
    def: "各ソフトウェアコンポーネントを、コーディング・コンパイル・テストを行うユニットの単位まで詳細化する工程です。インタフェースやデータベースの詳細設計、ユニットテスト・結合テストのテスト要求事項の定義も含まれます。",
    src: "IPAデータ白書 付録A.1（ソフトウェア詳細設計）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/se/", name: "SEの仕事内容" },
  },
  {
    cat: "process",
    term: "単体テスト",
    def: "作成した個々のプログラムに誤り（バグ）がないかを確認するテストです。ITパスポートのシラバスは、プログラミングの作業を「単体テストの実施までを含む」と説明しています。基本情報・応用情報のシラバスでは「ソフトウェアユニットのテスト」と表記されています。",
    src: "ITパスポート試験シラバス Ver.6.5",
    ip: "本文",
    fe: "－",
    ap: "－",
    link: { href: "/skill/qa/", name: "QAエンジニアの転職ガイド" },
  },
  {
    cat: "process",
    term: "結合テスト",
    def: "ソフトウェアユニットやコンポーネントを結合し、さらにハードウェアや他システムと組み合わせて、要件を満たしているかをテストする工程です。データ白書では、ソフトウェア結合・システム結合に対応づけられています。シラバスの表記は「ソフトウェア統合テスト」「システム統合テスト」です。",
    src: "IPAデータ白書 付録A.1／基本情報シラバス",
    ip: "－",
    fe: "－",
    ap: "－",
    link: { href: "/skill/qa/", name: "QAエンジニアの転職ガイド" },
  },
  {
    cat: "process",
    term: "総合テスト",
    def: "データ白書では、開発側が行う「総合テスト（ベンダ確認）」をソフトウェア適格性確認テスト・システム適格性確認テストに、発注側が行う「総合テスト（ユーザ確認）」を導入支援・受け入れ支援に対応づけています。基本情報のシラバスでは「ソフトウェア検証テスト」「システム検証テスト」と表記されています。",
    src: "IPAデータ白書 付録A.1／基本情報シラバス",
    ip: "－",
    fe: "－",
    ap: "－",
    link: { href: "/skill/qa/", name: "QAエンジニアの転職ガイド" },
  },
  {
    cat: "process",
    term: "受入れテスト",
    def: "取得者（発注者）が、供給者の支援を受けて受入れの準備、受入れレビューや妥当性確認テストを行い、結果を文書化するテストです。",
    src: "基本情報シラバス Ver.9.2（5. 導入・受入れ支援）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/upstream/", name: "上流工程とは" },
  },
  {
    cat: "process",
    term: "運用テスト",
    def: "業務とシステムの移行に関する用語例（移行計画、移行リハーサル、移行判断、受入れテスト、運用引継ぎなど）とともに挙がる用語です。シラバスに説明文はないため、本番の運用と同じ条件で業務が回るかを確かめるテストとご理解いただく目安としてください（当サイトの説明）。",
    src: "基本情報・応用情報シラバスの用語例",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "process",
    term: "移行",
    def: "旧システムや旧業務から新しいシステムへの切替えです。シラバスの用語例には、移行計画、移行リハーサル、移行判断、移行の通知、移行評価が挙がっています。要件定義の段階で「移行要件」を定義することも用語例にあります。",
    src: "基本情報シラバス Ver.9.2",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/se/", name: "SEの仕事内容" },
  },
  {
    cat: "process",
    term: "ウォーターフォールモデル",
    def: "代表的なソフトウェア開発モデルの1つとして、シラバスの「ソフトウェア開発モデル」の用語例に挙がっています。上記の工程を順に進める開発の進め方を指します（当サイトの説明）。",
    src: "基本情報シラバス Ver.9.2（1. 開発プロセス・手法）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/agile/", name: "アジャイル開発とは" },
  },
  {
    cat: "process",
    term: "アジャイル",
    def: "シラバスでは「迅速かつ適応的にソフトウェア開発を行う軽量な開発手法」と説明されています。基本情報の用語例には、アジャイルソフトウェア開発宣言、12の原則、XP、スクラムなどが挙がっています。",
    src: "ITパスポート・基本情報シラバス",
    ip: "本文",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/agile/", name: "アジャイル開発とは" },
  },
  {
    cat: "process",
    term: "スクラム",
    def: "アジャイルの手法の1つです。基本情報の用語例では、スクラムチームをプロダクトオーナー・開発者・スクラムマスターで構成し、スプリント、プロダクトバックログ、スプリントバックログを用いるとしています。",
    src: "基本情報シラバス Ver.9.2",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/agile/", name: "アジャイル開発とは" },
  },
  {
    cat: "process",
    term: "DevOps",
    def: "開発（Development）と運用（Operations）を組み合わせた語で（当サイトの説明）、シラバスではウォーターフォールモデル・アジャイルなどと並ぶソフトウェア開発モデルの用語例に挙がっています。",
    src: "基本情報シラバス Ver.9.2",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/devops/", name: "DevOpsとは" },
  },
  // 契約
  {
    cat: "contract",
    term: "請負契約",
    def: "当事者の一方が仕事を完成することを約し、相手方がその仕事の結果に対して報酬を支払うことを約する契約です（民法632条）。報酬は仕事の目的物の引渡しと同時に支払います（同633条）。",
    src: "民法632条・633条（e-Gov法令API）",
    ip: "本文",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/employment/gyomu-itaku/", name: "業務委託とは" },
  },
  {
    cat: "contract",
    term: "準委任契約",
    def: "法律行為でない事務の委託で、委任の規定が準用されます（民法656条）。受任者は善良な管理者の注意をもって事務を処理する義務を負います（同644条）。シラバスでは「（準）委任契約」と表記されています。",
    src: "民法644条・656条（e-Gov法令API）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/employment/gyomu-itaku/", name: "業務委託とは" },
  },
  {
    cat: "contract",
    term: "労働者派遣",
    def: "自己の雇用する労働者を、その雇用関係のもとで他人の指揮命令を受けて、その他人のために労働に従事させることです（労働者派遣法2条1号）。シラバスでは、派遣契約と請負契約の違いを理解することが求められています。",
    src: "労働者派遣法2条（e-Gov法令API）／基本情報シラバス",
    ip: "本文",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/employment/dispatch/", name: "派遣エンジニアから正社員になる道" },
  },
  {
    cat: "contract",
    term: "偽装請負",
    def: "シラバスでは、労働者派遣法の項目で「指揮命令」「二重派遣の禁止」と並ぶ用語例です。請負は仕事の完成を約する契約で、他人の指揮命令を受けて働かせるのは労働者派遣に当たるため、請負の形式のまま発注者が作業者に直接指示を出す状態が問題になります（当サイトの説明）。",
    src: "基本情報シラバス Ver.9.2／民法632条・労働者派遣法2条",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/employment/ses/", name: "SESエンジニアの実態" },
  },
  {
    cat: "contract",
    term: "RFI（情報提供依頼書）",
    def: "ベンダー企業に対し、システム化の目的や業務内容を示して情報の提供を依頼する文書です。",
    src: "基本情報シラバス Ver.9.2（調達計画・実施）",
    ip: "本文",
    fe: "本文",
    ap: "本文",
  },
  {
    cat: "contract",
    term: "RFP（提案依頼書）",
    def: "ベンダー企業に対し、調達対象システム、提案依頼事項、調達条件などを示して、提案書の提出を依頼する文書です。見積書の提出はRFQ（見積依頼書）で依頼します。",
    src: "基本情報シラバス Ver.9.2（調達計画・実施）",
    ip: "本文",
    fe: "本文",
    ap: "本文",
    link: { href: "/knowledge/sier/", name: "SIerとは" },
  },
  {
    cat: "contract",
    term: "SLA（サービスレベル合意書）",
    def: "サービスとその合意されたパフォーマンスを特定した、組織と顧客との間の合意文書です。用語例には、SLO（サービスレベル目標）、SLIも挙がっています。",
    src: "基本情報シラバス Ver.9.2（サービスマネジメント）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/sre/", name: "SREとは" },
  },
  // 文書
  {
    cat: "document",
    term: "WBS",
    def: "Work Breakdown Structure の略です。シラバスでは、作業と成果物のうち必要なものだけを特定して定義する「スコープ」のプロセスとして「WBSの作成」が挙がっています。",
    src: "基本情報シラバス Ver.9.2（プロジェクトマネジメント）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/project-manager/", name: "プロジェクトマネージャーとは" },
  },
  {
    cat: "document",
    term: "ガントチャート",
    def: "スケジュールを管理するためのツールと技法の用語例に、アローダイアグラム、マイルストーン、クリティカルパス法などとともに挙がっています。",
    src: "基本情報シラバス Ver.9.2（時間の対象群）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/project-manager/", name: "プロジェクトマネージャーとは" },
  },
  {
    cat: "document",
    term: "要件定義書",
    def: "要件定義の結果をまとめた文書です。シラバスでは、システム要件定義書の作成後に取得者と供給者が共同でレビューを行うこと、ソフトウェア設計はソフトウェア要件定義書を基に行うことが説明されています。",
    src: "基本情報シラバス Ver.9.2",
    ip: "－",
    fe: "本文",
    ap: "本文",
    link: { href: "/knowledge/upstream/", name: "上流工程とは" },
  },
  {
    cat: "document",
    term: "UML",
    def: "シラバスでは、要件定義のための業務分析に、DFD、E-R図、UMLなどの分析・表現方法を使用すると説明されています。",
    src: "基本情報シラバス Ver.9.2（ソフトウェア要件の定義）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "document",
    term: "DFD",
    def: "業務プロセスをデータの流れに着目して表現する場合に使う図法です。用語例には、アクティビティ、データストア、データフロー、プロセスが挙がっています。",
    src: "基本情報シラバス Ver.9.2（業務分析・要件定義）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "document",
    term: "E-R図",
    def: "業務で扱う情報を抽象化し、実体（エンティティ）と実体間の関連（リレーションシップ）を表現する場合に使う図法です。シラバスでは、データベースの概念設計でもE-R図やUMLを使うとしています。",
    src: "基本情報シラバス Ver.9.2（ソフトウェア要件の定義）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/database-engineer/", name: "データベースエンジニアとは" },
  },
  {
    cat: "document",
    term: "ユースケース",
    def: "利用者とシステムのやり取りを記述する手法で、シラバスではユーザーストーリー、シナリオ、DFD、E-R図、UMLなどと並ぶ用語例です。",
    src: "基本情報シラバス Ver.9.2（システム要件定義）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
  },
  // 品質
  {
    cat: "quality",
    term: "品質特性（JIS X 25010）",
    def: "シラバスは、JIS X 25010の製品品質モデルを8特性（機能適合性、性能効率性、互換性、使用性、信頼性、セキュリティ、保守性、移植性）、利用時の品質モデルを5特性（有効性、効率性、満足性、リスク回避性、利用状況網羅性）として挙げ、要件定義や設計の際に品質特性を考慮することを求めています。",
    src: "基本情報シラバス Ver.9.2（ソフトウェア品質）",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/skill/qa/", name: "QAエンジニアの転職ガイド" },
  },
  {
    cat: "quality",
    term: "レビュー",
    def: "プロジェクト活動の状況や成果物を評価する活動です。シラバスは、文書の作成、レビューの実施（方式・評価基準・参加者の決定）、結果の文書への反映という手順を示しています。共通フレーム2013には「共同レビュープロセス」があります。",
    src: "基本情報シラバス Ver.9.2／共通フレーム2013 第3部",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "quality",
    term: "インスペクション",
    def: "レビューの方式の1つとして、デザインレビュー、モデレーター、ウォークスルー、共同レビューなどとともに用語例に挙がっています。",
    src: "基本情報シラバス Ver.9.2（レビュー）",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "quality",
    term: "ウォークスルー",
    def: "インスペクションと同じく、レビューの方式の用語例に挙がっています。応用情報のシラバスでは、コードレビューの用語例にも挙がっています。",
    src: "基本情報・応用情報シラバス（レビュー）",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "quality",
    term: "ブラックボックステスト",
    def: "シラバスでは、ソフトウェア統合テストの設計（テストの範囲・計画・方式の定義）の用語例に挙がっています。",
    src: "基本情報シラバス Ver.9.2（ソフトウェア統合テストの設計）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/skill/qa/", name: "QAエンジニアの転職ガイド" },
  },
  {
    cat: "quality",
    term: "ホワイトボックステスト",
    def: "シラバスでは、ソフトウェアユニットのテストの設計の用語例に挙がっています。ITパスポートでは、プログラミング（単体テストまで）の用語例です。",
    src: "基本情報・ITパスポートシラバス",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/skill/qa/", name: "QAエンジニアの転職ガイド" },
  },
  {
    cat: "quality",
    term: "回帰テスト（リグレッションテスト）",
    def: "テストの種類の用語例として、機能テスト、性能テスト、負荷テスト、セキュリティテストなどと並んで挙がっています。変更によって既存の機能に影響が出ていないかを確かめるテストを指します（当サイトの説明）。",
    src: "基本情報シラバス Ver.9.2",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/skill/qa/", name: "QAエンジニアの転職ガイド" },
  },
  // 運用
  {
    cat: "operation",
    term: "ITIL",
    def: "Information Technology Infrastructure Library の略で、シラバスでは「サービスマネジメントのフレームワークで、現在、デファクトスタンダードとして世界で活用されている」と説明されています。",
    src: "基本情報シラバス Ver.9.2／PeopleCert 認定ページ",
    ip: "本文",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/cert/it-service-manager/", name: "ITサービスマネージャ試験" },
  },
  {
    cat: "operation",
    term: "サービスレベル管理",
    def: "サービスレベルを定義・合意・記録・管理するために、顧客とSLAを合意し、決められた間隔で目標に照らした実績を監視・レビュー・報告する活動です。",
    src: "基本情報シラバス Ver.9.2（サービスマネジメント）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/cert/it-service-manager/", name: "ITサービスマネージャ試験" },
  },
  {
    cat: "operation",
    term: "インシデント管理",
    def: "インシデントとは、サービスに対する計画外の中断、サービスの品質の低下、または顧客・利用者へのサービスにまだ影響していない事象のことで、定められた手順に従って対応します。",
    src: "基本情報シラバス Ver.9.2（サービスマネジメント）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/sre/", name: "SREとは" },
  },
  {
    cat: "operation",
    term: "問題管理",
    def: "インシデントのデータと傾向を分析し、根本原因の分析を行って、インシデントの発生・再発を防ぐ処置を決める活動です。インシデント管理（目の前の事象への対応）とは区別されています。",
    src: "基本情報シラバス Ver.9.2（サービスマネジメント）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/cert/it-service-manager/", name: "ITサービスマネージャ試験" },
  },
  {
    cat: "operation",
    term: "変更管理",
    def: "サービスの追加・廃止・提案を含む変更要求を記録・分類して管理する活動です。用語例には、変更要求（RFC）、ロールバック（切り戻し）、変更諮問委員会（CAB）、変更実施後のレビュー（PIR）が挙がっています。開発側の「構成管理・変更管理」の項目もあります。",
    src: "基本情報シラバス Ver.9.2",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "operation",
    term: "サービスデスク",
    def: "サービスの利用者からの問合せに対して単一の窓口機能を提供し、適切な部署への引継ぎ、対応結果の記録、記録の管理などを行う一連の活動です。",
    src: "基本情報シラバス Ver.9.2（サービスの運用）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "operation",
    term: "MTBF・MTTR",
    def: "MTBFは平均故障間動作時間、MTTRは平均修復時間です。ITパスポートのシラバスでは、稼働率・故障率とともに用語例に挙がり、活用例として「稼働率向上策の検討」が示されています。",
    src: "ITパスポート試験シラバス Ver.6.5",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/infra-engineer/", name: "インフラエンジニアの仕事内容" },
  },
  {
    cat: "operation",
    term: "保守（是正保守など）",
    def: "シラバスの保守のタイプ・形態の用語例には、是正保守、改良保守、予防保守、適応保守、完全化保守、保守契約、オンサイト保守、遠隔保守が挙がっています。",
    src: "基本情報シラバス Ver.9.2（保守・廃棄）",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/shanai-se/", name: "社内SEとは" },
  },
  // 体制
  {
    cat: "team",
    term: "ステークホルダ",
    def: "プロジェクトに関わる利害関係者です。シラバスの「ステークホルダ」の対象群は、プロジェクトスポンサー、顧客、その他のステークホルダを特定しマネジメントするためのプロセスを含むとされ、用語例に「ステークホルダ登録簿」があります。",
    src: "基本情報シラバス Ver.9.2（プロジェクトマネジメント）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
  },
  {
    cat: "team",
    term: "プロジェクトマネージャ（PM）",
    def: "プロジェクトの体制の用語例に、プロジェクトスポンサー、プロジェクトマネジメントチーム、プロジェクトチーム、PMOとともに挙がっています。",
    src: "基本情報シラバス Ver.9.2（プロジェクトの体制）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/project-manager/", name: "プロジェクトマネージャーとは" },
  },
  {
    cat: "team",
    term: "PMO",
    def: "プロジェクトの体制の用語例では Project Management Office の略として挙がっています。なお、シラバスの別の項目では Program Management Office（プログラムマネジメントオフィス）の略としても使われています。",
    src: "基本情報シラバス Ver.9.2",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/pmo/", name: "PMOとは" },
  },
  {
    cat: "team",
    term: "プロダクトオーナー",
    def: "スクラムチームを構成する役割の1つで、シラバスでは開発者、スクラムマスターとともに挙がっています。",
    src: "基本情報シラバス Ver.9.2（スクラムの特徴）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/product-manager/", name: "プロダクトマネージャーとは" },
  },
  {
    cat: "team",
    term: "PMBOK",
    def: "Project Management Body of Knowledge（プロジェクトマネジメント知識体系）の略です。シラバスでは JIS Q 21500 と並ぶ用語例で、プロジェクトマネジメントを10の対象群（統合・ステークホルダ・スコープ・資源・時間・コスト・リスク・品質・調達・コミュニケーション）で整理しています。",
    src: "基本情報シラバス Ver.9.2（プロジェクトマネジメント）",
    ip: "－",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/knowledge/pmo/", name: "PMOとは" },
  },
  {
    cat: "team",
    term: "クリティカルパス",
    def: "スケジュールを管理するツールと技法の用語例に「CPM（Critical Path Method：クリティカルパス法）」として挙がっています。",
    src: "基本情報シラバス Ver.9.2（時間の対象群）",
    ip: "用語例",
    fe: "用語例",
    ap: "用語例",
    link: { href: "/cert/project-manager/", name: "プロジェクトマネージャ試験" },
  },
];

const categories = [
  { id: "process", label: "工程の用語（13語）", lead: "要件定義からテスト・移行までの工程と、開発モデルの名称です。工程名は、現場の呼び方とシラバスの表記が異なるものがあります。" },
  { id: "contract", label: "契約の用語（7語）", lead: "開発を外部に依頼するときの契約形態と、発注前後の文書です。条文の内容は下の「請負と準委任の条文」にまとめています。" },
  { id: "document", label: "文書・図法の用語（7語）", lead: "計画や要件定義で作る文書と、業務やデータを表す図法です。" },
  { id: "quality", label: "品質の用語（7語）", lead: "品質の基準と、レビュー・テストの方式です。" },
  { id: "operation", label: "運用の用語（8語）", lead: "システムを公開した後のサービスマネジメントと保守の用語です。" },
  { id: "team", label: "体制の用語（6語）", lead: "プロジェクトの役割と、計画・管理の手法です。" },
] as const;

const countRows = [
  { cat: "工程", n: 13, ip: 6, fe: 8, ap: 9 },
  { cat: "契約", n: 7, ip: 2, fe: 5, ap: 5 },
  { cat: "文書・図法", n: 7, ip: 6, fe: 6, ap: 6 },
  { cat: "品質", n: 7, ip: 4, fe: 7, ap: 7 },
  { cat: "運用", n: 8, ip: 6, fe: 8, ap: 8 },
  { cat: "体制", n: 6, ip: 4, fe: 6, ap: 6 },
  { cat: "合計", n: 48, ip: 28, fe: 40, ap: 41 },
];

const lawRows = [
  { art: "民法632条（請負）", text: "請負は、当事者の一方がある仕事を完成することを約し、相手方がその仕事の結果に対してその報酬を支払うことを約することによって、その効力を生ずる。" },
  { art: "民法633条（報酬の支払時期）", text: "報酬は、仕事の目的物の引渡しと同時に、支払わなければならない。（ただし書略）" },
  { art: "民法637条1項（担保責任の期間の制限）", text: "注文者がその不適合を知った時から一年以内にその旨を請負人に通知しないときは、注文者は、その不適合を理由として、履行の追完の請求、報酬の減額の請求、損害賠償の請求及び契約の解除をすることができない。（要旨）" },
  { art: "民法644条（受任者の注意義務）", text: "受任者は、委任の本旨に従い、善良な管理者の注意をもって、委任事務を処理する義務を負う。" },
  { art: "民法648条（受任者の報酬）", text: "受任者は、特約がなければ、委任者に対して報酬を請求することができない。報酬は、原則として委任事務を履行した後でなければ請求できない（2項の要旨）。" },
  { art: "民法648条の2（成果等に対する報酬）", text: "委任事務の履行により得られる成果に対して報酬を支払うことを約した場合において、その成果が引渡しを要するときは、報酬は、その成果の引渡しと同時に、支払わなければならない。" },
  { art: "民法656条（準委任）", text: "この節の規定は、法律行為でない事務の委託について準用する。" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function SeGlossaryPage() {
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
          { name: "SE用語集" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          SE用語集｜工程・契約・文書・品質・運用・体制の48語を公的資料と試験シラバスで整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SE用語の要点</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>SE（システムエンジニア）の現場や求人票で使う用語は、工程・契約・文書・品質・運用・体制の6つに分けると整理しやすくなります。本記事では48語を、IPAの共通フレーム2013・ソフトウェア開発データ白書・情報処理技術者試験のシラバスと、民法・労働者派遣法の条文にもとづいてご説明します。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・現場で使う「基本設計」「結合テスト」「総合テスト」は、シラバス3区分のいずれにも記載がありませんでした。シラバスでは「ソフトウェア統合テスト」「システム検証テスト」などの表記が使われます（当サイト集計）</li>
              <li>・48語のうち、基本情報技術者試験シラバスの用語例に載っていたのは40語、応用情報技術者試験は41語、ITパスポート試験は28語でした（当サイト集計）</li>
              <li>・請負は「仕事の完成」に対して報酬を支払う契約（民法632条）、準委任は事務の処理を委託する契約（同656条）で、責任の範囲が異なります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          SEの仕事では、同じ作業を会社やプロジェクトによって違う名前で呼ぶことがあります。転職の際に職務経歴書や求人票の用語を読み違えると、担当してきた工程や契約形態が正しく伝わらないおそれがあります。本記事では、用語ごとに「意味（出典にもとづく要約）」「出典の資料名」「情報処理技術者試験のどのシラバスに載っているか」「当サイトの詳しいページ」を一覧にしました。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["IPA「共通フレーム2013」第3部・「国際規格/JIS改訂に対応する『共通フレーム』の利用について」", "IPA「ソフトウェア開発データ白書2018-2019」付録A.1", "IPA 情報処理技術者試験シラバス（ITパスポート Ver.6.5・基本情報 Ver.9.2・応用情報 Ver.7.2）", "民法・労働者派遣法（e-Gov法令API）", "PeopleCert「ITIL Certifications」"]}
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

        <section id="summary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SE用語の調べ方と本記事の範囲</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SEの用語には法令で定められた定義を持つものが少なく、本記事では公的機関が公開している標準的な資料を基準にしました。中心となるのは、IPAの「共通フレーム2013」です。IPAは共通フレームを、ソフトウェア、システム、サービスに関わる人々が「同じ言葉を話す」ことができるよう作成した、構想から開発、運用、保守、廃棄に至るまでのライフサイクルを通じて必要な作業項目や役割を包括的に規定した共通の枠組みと説明しています。ベースとなる国際規格は JIS X 0160:2012（ISO/IEC 12207:2008）です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、IPAは2021年9月の文書で、ISO/IEC/IEEE 12207:2017（JIS X 0160:2021）の発行後も共通フレーム2013の改訂は行わないとしています。そのため共通フレーム2013は最新の規格とは整合しなくなりますが、ソフトウェアに閉じた範囲で企画・開発・運用を行う場合は、共通フレーム2013にもとづくことに不都合は生じないとしています。JIS X 0160:2021 では、システム適格性確認テストやソフトウェア適格性確認テストなどのプロセスが、親和性の高いプロセスへ統合されました。
          </p>
          <p className="text-slate-600 leading-relaxed">
            各用語が試験でどう扱われているかは、IPAが公開している3区分のシラバス（ITパスポート試験 Ver.6.5、基本情報技術者試験 Ver.9.2、応用情報技術者試験 Ver.7.2）で確認しました。契約の用語は、e-Gov法令APIで取得した民法と労働者派遣法の条文で確認しています。共通フレーム2013のプロセスの全体像は<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link>で、工程ごとのSEの作業は<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link>でご説明しています。
          </p>
        </section>

        <section id="names" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">工程名の対応表（現場の呼び方と規格・シラバスの表記）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「ソフトウェア開発データ白書2018-2019」は、企業から収集したプロジェクトのデータで使う工程名（基本設計・製作・結合テスト・総合テストなど）と、共通フレーム（SLCP-JCF2007）のプロセスとの対応を付録A.1に掲載しています。これに、基本情報技術者試験シラバス Ver.9.2 の「システム開発技術」の項目名を当サイトで並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>データ白書の工程名</th>
                  <th className={th}>共通フレーム（SLCP-JCF2007）のプロセス／アクティビティ</th>
                  <th className={th}>基本情報シラバス Ver.9.2 の項目</th>
                </tr>
              </thead>
              <tbody>
                {nameRows.map((r) => (
                  <tr key={r.field}>
                    <td className={td}>{r.field}</td>
                    <td className={td}>{r.slcp}</td>
                    <td className={td}>{r.fe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「ソフトウェア開発データ白書2018-2019」付録A.1「工程の呼称と SLCP マッピング」（p.333〜334）、IPA「基本情報技術者試験 シラバス Ver.9.2」大分類4・中分類12「システム開発技術」。3列目の対応づけは当サイトによるものです。データ白書には、このほかにシステム化計画、フォロー（運用）の工程があります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じテストでも、データ白書は「適格性確認テスト」（共通フレームの用語）、基本情報のシラバスは「検証テスト」と表記しています。職務経歴書では、担当したテストを「結合テスト（ソフトウェア統合テスト）」のように、会社での呼び方に作業内容を添えて書くと、読み手の会社で呼び方が違っても伝わりやすくなります。書き方は<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link>をご覧ください。
          </p>
        </section>

        <section id="count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">カテゴリ別の収録状況（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事の48語が、3区分のシラバスの「用語例」に載っているかを当サイトで集計しました。用語例は、シラバスの各項目の下に「用語例」として列挙されている語です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>カテゴリ</th>
                  <th className={`${th} text-right`}>掲載語数</th>
                  <th className={`${th} text-right`}>ITパスポート Ver.6.5</th>
                  <th className={`${th} text-right`}>基本情報 Ver.9.2</th>
                  <th className={`${th} text-right`}>応用情報 Ver.7.2</th>
                </tr>
              </thead>
              <tbody>
                {countRows.map((r) => (
                  <tr key={r.cat}>
                    <td className={td}>{r.cat}</td>
                    <td className={`${td} text-right`}>{r.n}</td>
                    <td className={`${td} text-right`}>{r.ip}</td>
                    <td className={`${td} text-right`}>{r.fe}</td>
                    <td className={`${td} text-right`}>{r.ap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">集計方法：IPAが公開している各シラバスのPDFをテキストに変換し、改行と空白を除いたうえで「用語例」の直後から次の項目番号までを用語例の範囲として切り出しました。各用語の表記（複数の表記がある語はそのいずれか）がこの範囲に含まれれば「用語例」、範囲外の本文にだけあれば「本文」、どこにもなければ「－」としています（2026年11月29日、当サイト実施）。RFIのように別の語（RFID）の一部と一致するものは、文脈を目視で確認して除外しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            基本情報・応用情報では、48語のうち40語以上が用語例に載っていました。シラバスのどこにも記載がなかったのは、基本情報では基本設計・単体テスト・結合テスト・総合テストの4語、応用情報では単体テスト・結合テスト・総合テストの3語で、いずれも現場で使う工程の呼び名でした。ITパスポートは28語で、偽装請負、JIS X 25010、インスペクション、PMO、PMBOKなどの実務寄りの語は載っていません。現場の用語を体系的に確認したい場合は、<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者試験</Link>のシラバスが目安になります。
          </p>
        </section>

        {categories.map((c) => (
          <section key={c.id} id={c.id} className="mb-12 scroll-mt-20">
            <h2 className="text-xl font-bold text-slate-800 mb-4">{c.label}</h2>
            <p className="text-slate-600 leading-relaxed mb-4">{c.lead}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className={th}>用語</th>
                    <th className={th}>意味（出典にもとづく要約）</th>
                    <th className={th}>出典</th>
                    <th className={th}>IP</th>
                    <th className={th}>FE</th>
                    <th className={th}>AP</th>
                    <th className={th}>当サイトの詳しいページ</th>
                  </tr>
                </thead>
                <tbody>
                  {terms
                    .filter((t) => t.cat === c.id)
                    .map((t) => (
                      <tr key={t.term}>
                        <td className={`${td} font-medium whitespace-nowrap`}>{t.term}</td>
                        <td className={td}>{t.def}</td>
                        <td className={`${td} text-xs`}>{t.src}</td>
                        <td className={`${td} whitespace-nowrap`}>{t.ip}</td>
                        <td className={`${td} whitespace-nowrap`}>{t.fe}</td>
                        <td className={`${td} whitespace-nowrap`}>{t.ap}</td>
                        <td className={td}>
                          {t.link ? (
                            <Link href={t.link.href} className="text-blue-600 hover:underline">{t.link.name}</Link>
                          ) : (
                            "－"
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-2">IP＝ITパスポート試験 Ver.6.5、FE＝基本情報技術者試験 Ver.9.2、AP＝応用情報技術者試験 Ver.7.2 のシラバス。「用語例」＝用語例に記載、「本文」＝用語例以外の本文に記載、「－」＝記載なし（当サイト集計）。要約は当サイトによるもので、「当サイトの説明」とある部分は出典に説明文がないため当サイトが補ったものです。</p>
          </section>
        ))}

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">請負と準委任の条文（民法）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            共通フレーム2013は、外部組織に仕事を委託する場合について「請負契約と準委任契約では、法的に権限と責任に大きな違いがある」と注記しています。e-Gov法令APIで取得した民法（2026年6月24日施行の改正を反映した版）の該当条文は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                {lawRows.map((r) => (
                  <tr key={r.art}>
                    <td className={`${td} whitespace-nowrap`}>{r.art}</td>
                    <td className={td}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：民法（明治二十九年法律第八十九号）、e-Gov法令API（law_id 129AC0000000089）、2026年11月29日取得。「要旨」とある行は当サイトで一部を省略しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            条文上、請負は仕事の完成が報酬の条件で、目的物の引渡しと同時に報酬を支払います。準委任は事務の処理そのものを委託する契約で、受任者は善良な管理者の注意をもって処理する義務を負い、報酬は原則として履行の後に請求します。成果に対して報酬を支払う準委任（648条の2）もあるため、契約書の名称だけでなく、報酬が何に対して支払われるかを確認することが大切です。SESや業務委託で働く場合の注意点は<Link href="/employment/gyomu-itaku/" className="text-blue-600 hover:underline">業務委託とは</Link>と<Link href="/employment/ses/" className="text-blue-600 hover:underline">SESエンジニアの実態</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">工程・契約・職種の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は用語の意味と出典の確認に絞ってご説明しました。各テーマの詳しい情報は次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>SEの定義と工程ごとの作業：<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE（システムエンジニア）の仕事内容</Link></li>
            <li>共通フレームの範囲と要件定義の責任：<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link></li>
            <li>受託開発の業界構造：<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link>・<Link href="/knowledge/ukeoi-vs-jisha/" className="text-blue-600 hover:underline">受託開発と自社開発の違い</Link></li>
            <li>スクラムの役割とタイムボックス：<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link></li>
            <li>契約形態と働き方：<Link href="/employment/gyomu-itaku/" className="text-blue-600 hover:underline">業務委託とは</Link>・<Link href="/employment/dispatch/" className="text-blue-600 hover:underline">派遣エンジニアから正社員になる道</Link></li>
            <li>求人票の読み方：<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link></li>
            <li>試験の概要：<Link href="/cert/it-passport/" className="text-blue-600 hover:underline">ITパスポート試験</Link>・<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者試験</Link>・<Link href="/cert/applied-info/" className="text-blue-600 hover:underline">応用情報技術者試験</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「SEC BOOKS：共通フレーム2013」：https://www.ipa.go.jp/publish/secbooks20130304.html</li>
            <li>IPA「第3部_共通フレームとガイダンス（P90～293ガイダンス部分を抜粋）」（PDF）：https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000062659.pdf</li>
            <li>IPA「国際規格/JIS改訂に対応する『共通フレーム』の利用について」（2021年9月1日、PDF）：https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf</li>
            <li>IPA「ソフトウェア開発データ白書2018-2019」（PDF、付録A.1）：https://www.ipa.go.jp/archive/publish/wp-sd/qv6pgp0000000vv2-att/000069381.pdf</li>
            <li>IPA「試験要綱・シラバスについて」：https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</li>
            <li>IPA「ITパスポート試験」シラバス Ver.6.5：https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf</li>
            <li>IPA「基本情報技術者試験」シラバス Ver.9.2：https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf</li>
            <li>IPA「応用情報技術者試験」シラバス Ver.7.2：https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf</li>
            <li>民法（e-Gov法令API、第632条・633条・637条・644条・648条・648条の2・656条）：https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089</li>
            <li>労働者派遣事業の適正な運営の確保及び派遣労働者の保護等に関する法律（e-Gov法令API、第2条）：https://laws.e-gov.go.jp/api/2/law_data/360AC0000000088</li>
            <li>PeopleCert「ITIL Certifications」（日本語ページ）：https://www.peoplecert.org/jp/browse-certifications/it-governance-and-service-management/ITIL-1</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SE（システムエンジニア）の仕事内容", href: "/knowledge/se/" },
              { name: "上流工程とは", href: "/knowledge/upstream/" },
              { name: "SIerとは", href: "/knowledge/sier/" },
              { name: "アジャイル開発とは", href: "/knowledge/agile/" },
              { name: "業務委託とは", href: "/employment/gyomu-itaku/" },
              { name: "受託開発と自社開発の違い", href: "/knowledge/ukeoi-vs-jisha/" },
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
