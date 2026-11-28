import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "エンジニアの履歴書テンプレート｜厚生労働省様式例の欄と書き方・資格の正式名称【2026年】";
const DESCRIPTION =
  "エンジニアの転職で使う履歴書の様式（テンプレート）を、厚生労働省履歴書様式例（令和3年）で確認し、旧JIS様式との欄の違いを当サイトで比較しました。各欄の書き方、情報処理技術者試験の正式名称の早見表、記入例も掲載します。";
const URL = "/knowledge/rirekisho-template/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "template", label: "履歴書のテンプレートはどれを使うか（公的な様式）" },
  { id: "fields", label: "厚生労働省履歴書様式例の欄（当サイト集計）" },
  { id: "compare", label: "旧JIS様式例との比較（当サイト集計）" },
  { id: "howto", label: "エンジニアの各欄の書き方" },
  { id: "license", label: "資格欄の正式名称早見表（IPA公式で確認）" },
  { id: "sample", label: "記入例（当サイトの作例）" },
  { id: "fair", label: "履歴書に書く必要のない事項（公正な採用選考）" },
  { id: "related", label: "職務経歴書・スキルシートなどの詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "エンジニアの転職では、どの履歴書テンプレートを使えばよいですか？",
    a: "応募先から指定がない場合は、厚生労働省が令和3年4月に作成した「厚生労働省履歴書様式例」が目安になります。厚生労働省のページでPDF（A4版・A3版）とExcel（A4版・A3版）が公開されています。ジョブ・カード制度総合サイトの「履歴書（ジョブ・カード準拠様式）」も、当サイトでPDFの記載欄を照合したところ、厚生労働省履歴書様式例と同じ見出しでした。応募先が独自の様式やエントリーシートを指定している場合は、そちらに従ってください。",
  },
  {
    q: "JIS規格の履歴書は今も使えますか？",
    a: "厚生労働省によると、日本規格協会は令和2年7月にJIS規格の解説の様式例から履歴書の様式例を削除しました。厚生労働省はそれまでJIS規格の様式例の使用を推奨していましたが、削除を受けて新たに厚生労働省履歴書様式例を作成しています。市販の「JIS規格」と表示された履歴書の使用を禁じる規定は当サイトの確認範囲ではありませんが、旧様式には通勤時間・扶養家族数・配偶者・配偶者の扶養義務の欄と「男・女」の選択式の性別欄があります。",
  },
  {
    q: "履歴書の性別欄は書かなければなりませんか？",
    a: "厚生労働省履歴書様式例では、性別欄は任意記載欄で、様式に「記載は任意です。未記載とすることも可能です。」と書かれています。厚生労働省の事業主向けリーフレットは、性別欄の記載内容や未記載であることで採否を決めないよう事業主に求めています。",
  },
  {
    q: "資格欄には「基本情報」のような略称を書いてもよいですか？",
    a: "履歴書は正式名称で書くことが目安です。IPAの試験区分一覧では、正式名称は「基本情報技術者試験」「応用情報技術者試験」のように「試験」まで含めた名称です。情報処理安全確保支援士は、試験に合格しただけでは国家資格の保持者にならず、所定の登録手続きを行うことで「情報処理安全確保支援士（登録セキスペ）」の資格保持者になるとIPAが説明しています。登録の有無に応じて書き分けてください。",
  },
  {
    q: "転職回数が多く、学歴・職歴欄に書ききれない場合はどうすればよいですか？",
    a: "厚生労働省履歴書様式例（A4版）の学歴・職歴欄は、当サイトで数えたところ1ページ目15行・2ページ目7行の計22行です。行が足りない場合の書き方は様式例に定めがありません。当サイトでは、履歴書には入社・退社の事実を時系列で書き、担当したプロジェクトや技術の詳細は職務経歴書にまとめる方法をおすすめしています。",
  },
];

const fieldRows = [
  { no: "1", name: "日付（年 月 日現在）", note: "提出時点の日付" },
  { no: "2", name: "写真をはる位置", note: "「写真をはる必要がある場合」として縦・横の寸法欄、「本人単身胸から上」「裏面のりづけ」の注記。寸法の数値は記載なし" },
  { no: "3", name: "ふりがな・氏名", note: "" },
  { no: "4", name: "生年月日・満年齢", note: "「年 月 日生（満 歳）」" },
  { no: "5", name: "性別", note: "※印つきの任意記載欄。「記載は任意です。未記載とすることも可能です。」と注記" },
  { no: "6", name: "現住所（ふりがな・〒）", note: "" },
  { no: "7", name: "電話（現住所）", note: "" },
  { no: "8", name: "連絡先（ふりがな・〒）", note: "「現住所以外に連絡を希望する場合のみ記入」" },
  { no: "9", name: "電話（連絡先）", note: "" },
  { no: "10", name: "学歴・職歴", note: "「各別にまとめて書く」。年・月・内容の3列で、1ページ目15行＋2ページ目7行＝22行" },
  { no: "11", name: "免許・資格", note: "年・月・内容の3列で6行" },
  { no: "12", name: "志望の動機、特技、好きな学科、アピールポイントなど", note: "罫線のない自由記述欄が1つ" },
  { no: "13", name: "本人希望記入欄", note: "「特に給料・職種・勤務時間・勤務地・その他についての希望などがあれば記入」。4行" },
];

const compareRows = [
  { item: "性別", jis: "「男・女」を○で囲む選択式", mhlw: "任意記載欄（未記載も可）" },
  { item: "通勤時間", jis: "あり（約 時間 分）", mhlw: "なし" },
  { item: "扶養家族数（配偶者を除く）", jis: "あり（人）", mhlw: "なし" },
  { item: "配偶者", jis: "あり（有・無）", mhlw: "なし" },
  { item: "配偶者の扶養義務", jis: "あり（有・無）", mhlw: "なし" },
  { item: "写真の寸法", jis: "縦36～40mm・横24～30mm と記載", mhlw: "縦・横の欄のみ（数値の記載なし）" },
  { item: "記入上の注意", jis: "あり（鉛筆以外の黒又は青の筆記具で記入、数字はアラビア数字で文字はくずさず正確に書く、※印は該当するものを○で囲む）", mhlw: "なし（性別欄の注記のみ）" },
  { item: "上記以外の欄（日付・氏名・生年月日・住所・連絡先・電話・学歴・職歴・免許・資格・志望の動機等・本人希望記入欄）", jis: "あり", mhlw: "あり（同じ見出し）" },
  { item: "記載欄の数（当サイトの数え方）", jis: "17欄", mhlw: "13欄" },
];

const howtoRows = [
  {
    field: "日付・氏名・生年月日",
    form: "「年 月 日現在」「年 月 日生（満 歳）」",
    engineer: "日付は提出日（郵送なら投函日、メール・応募フォームなら送信日）を書くのが目安です。様式例に和暦・西暦の指定はありません。職務経歴書と表記をそろえると、確認する側が読みやすくなります。",
  },
  {
    field: "写真",
    form: "「写真をはる必要がある場合」とあり、寸法の数値は記載なし",
    engineer: "応募先や応募フォームの指定を優先します。データで提出する場合は、指定された形式・サイズに合わせます。",
  },
  {
    field: "現住所・連絡先・電話",
    form: "連絡先は「現住所以外に連絡を希望する場合のみ記入」",
    engineer: "在職中で日中に電話に出られない場合でも、連絡先欄は現住所以外の連絡先を希望する場合だけに使います。連絡のつきやすい時間帯の希望は本人希望記入欄に書く方法があります。",
  },
  {
    field: "学歴・職歴",
    form: "「各別にまとめて書く」。計22行",
    engineer: "学歴と職歴を分けて書きます。職歴は雇用契約を結んだ会社名を書き、客先常駐やSESの常駐先は職務経歴書に書くのが目安です。社内での異動・昇格は、行数に余裕があれば1行ずつ書きます。",
  },
  {
    field: "免許・資格",
    form: "6行",
    engineer: "業務に関係する資格を取得年月の順に正式名称で書きます。情報処理技術者試験は「◯◯試験 合格」、情報処理安全確保支援士は登録している場合に「情報処理安全確保支援士 登録」と書き分けます（下の早見表）。6行に収まらない場合は職務経歴書のスキル欄に回します。",
  },
  {
    field: "志望の動機、特技、好きな学科、アピールポイントなど",
    form: "自由記述欄が1つ",
    engineer: "志望動機を中心に、応募先で活かせる経験を短くまとめます。組み立て方は志望動機の記事で、技術的な強みの書き方は自己PRの記事でご説明しています。",
  },
  {
    field: "本人希望記入欄",
    form: "「特に給料・職種・勤務時間・勤務地・その他についての希望などがあれば記入」",
    engineer: "勤務地や職種など譲れない条件がある場合に、理由と合わせて簡潔に書きます。条件の細かい交渉は面接や内定後の面談で行うことが一般的です。",
  },
];

const ipaRows = [
  { name: "ITパスポート試験", abbr: "IP", write: "ITパスポート試験 合格" },
  { name: "情報セキュリティマネジメント試験", abbr: "SG", write: "情報セキュリティマネジメント試験 合格" },
  { name: "基本情報技術者試験", abbr: "FE", write: "基本情報技術者試験 合格" },
  { name: "応用情報技術者試験", abbr: "AP", write: "応用情報技術者試験 合格" },
  { name: "ITストラテジスト試験", abbr: "ST", write: "ITストラテジスト試験 合格" },
  { name: "システムアーキテクト試験", abbr: "SA", write: "システムアーキテクト試験 合格" },
  { name: "プロジェクトマネージャ試験", abbr: "PM", write: "プロジェクトマネージャ試験 合格" },
  { name: "ネットワークスペシャリスト試験", abbr: "NW", write: "ネットワークスペシャリスト試験 合格" },
  { name: "データベーススペシャリスト試験", abbr: "DB", write: "データベーススペシャリスト試験 合格" },
  { name: "エンベデッドシステムスペシャリスト試験", abbr: "ES", write: "エンベデッドシステムスペシャリスト試験 合格" },
  { name: "ITサービスマネージャ試験", abbr: "SM", write: "ITサービスマネージャ試験 合格" },
  { name: "システム監査技術者試験", abbr: "AU", write: "システム監査技術者試験 合格" },
  { name: "情報処理安全確保支援士試験", abbr: "SC", write: "情報処理安全確保支援士試験 合格（登録している場合は「情報処理安全確保支援士 登録」）" },
];

const oldExamRows = [
  { period: "平成21年度春期〜平成28年度秋期", names: "情報セキュリティスペシャリスト試験（SC）。他の区分は現行と同じ名称" },
  { period: "平成13年度春期〜平成20年度秋期", names: "システムアナリスト試験、アプリケーションエンジニア試験、ソフトウェア開発技術者試験、テクニカルエンジニア（ネットワーク）試験、テクニカルエンジニア（データベース）試験、テクニカルエンジニア（システム管理）試験、テクニカルエンジニア（エンベデッドシステム）試験、テクニカルエンジニア（情報セキュリティ）試験、情報セキュリティアドミニストレータ試験、上級システムアドミニストレータ試験、初級システムアドミニストレータ試験 など" },
  { period: "平成6年度秋期〜平成12年度秋期", names: "システム運用管理エンジニア試験、プロダクションエンジニア試験、マイコン応用システムエンジニア試験、第一種情報処理技術者試験、第二種情報処理技術者試験 など" },
];

const historySample = `【学歴・職歴欄の作例（当サイト作成・架空の経歴）】
年    月  学歴・職歴
                 学歴
2008  3   （高等学校名） 卒業
2008  4   （大学名）工学部情報工学科 入学
2012  3   （大学名）工学部情報工学科 卒業
                 職歴
2012  4   株式会社（A社） 入社
          受託開発部門でWebアプリケーションの開発に従事
2018  3   一身上の都合により退社
2018  4   株式会社（B社） 入社
          自社サービスのバックエンド開発に従事
2023  4   同社 開発部 テックリードに昇格
          現在に至る
                                                以上`;

const licenseSample = `【免許・資格欄の作例（当サイト作成・架空の経歴）】
年    月  免許・資格
2011  9   普通自動車第一種運転免許 取得
2013  5   基本情報技術者試験 合格
2016  6   応用情報技術者試験 合格
2021  6   データベーススペシャリスト試験 合格
2024  4   情報処理安全確保支援士 登録`;

const wishSample = `【本人希望記入欄の作例（当サイト作成）】
貴社の規定に従います。
なお、在職中のため、平日のご連絡は18時以降にいただけますと幸いです。`;

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function RirekishoTemplateKnowledgePage() {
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
          { name: "エンジニアの履歴書テンプレート" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          エンジニアの履歴書テンプレート｜厚生労働省様式例の欄と書き方・資格の正式名称
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】エンジニアの履歴書はどのテンプレートを使うか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>応募先から様式の指定がない場合は、厚生労働省が令和3年4月に作成した「厚生労働省履歴書様式例」（PDF・Excel、A4版・A3版）が目安です。性別欄は任意記載で、旧JIS様式例にあった通勤時間・扶養家族数・配偶者・配偶者の扶養義務の4欄はありません。技術や担当業務の詳細は職務経歴書に書き、履歴書には経歴の事実と資格を正式名称で書きます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省履歴書様式例の記載欄は13欄で、学歴・職歴欄は計22行、免許・資格欄は6行です（当サイトでPDFを集計）</li>
              <li>・旧JIS様式例（17欄）と比べると、4欄の削除、性別欄の任意記載化、記入上の注意の削除が違いです（当サイト比較）</li>
              <li>・情報処理技術者試験の資格は「基本情報技術者試験 合格」のように試験名の正式名称で書きます（IPAの試験区分一覧で確認）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「履歴書 テンプレート」で検索すると多くの書式が見つかりますが、欄の構成には公的な基準があります。本記事では、厚生労働省の履歴書様式例と、その作成経緯を説明した労働政策審議会職業安定分科会の資料、事業主向けリーフレットを当サイトで取得し、欄を1つずつ数えて旧JIS様式例と比較しました。あわせて、エンジニアが各欄に何を書くかと、資格欄に書く情報処理技術者試験の正式名称を、IPA（独立行政法人情報処理推進機構）の公式ページで確認してまとめています。職務経歴書の書き方は扱わず、<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["厚生労働省「厚生労働省履歴書様式例」（PDF・Excel）", "厚生労働省「新たな履歴書の様式例の作成について」（事業主向けリーフレット）", "厚生労働省「履歴書の様式例の作成について」（令和3年4月16日 労働政策審議会職業安定分科会資料）", "厚生労働省「公正な採用選考の基本」", "マイジョブ・カード「ジョブ・カード様式のダウンロード」", "IPA「試験区分一覧」「旧制度の試験区分一覧」"]}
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

        <section id="template" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">履歴書のテンプレートはどれを使うか（公的な様式）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、公正な採用選考を確保する観点から、一般財団法人日本規格協会がJIS規格の解説の様式例で示していた履歴書の様式例の使用を推奨していました。令和2年7月に日本規格協会がJIS規格の解説の様式例から履歴書の様式例を削除したため、厚生労働省が新たな様式を検討し、令和3年4月に「厚生労働省履歴書様式例」を作成しました。労働政策審議会職業安定分科会の資料（令和3年4月16日）によると、削除の契機は、令和2年7月にLGBT当事者を支援する団体から性別欄の削除等の検討を求める要請が行われたことです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本規格協会のJIS Z 8303:2008（帳票の設計基準）の商品ページには、解説の箇条4（様式例の目次）から「4（履歴書）」を削除したこと、その理由として、履歴書の様式例に性別欄があり、公務員試験や高校入試などで性別欄をなくす動きが広がる中で掲載を続けると、JISが何らかの方向付けをしているなどの誤解を招きかねないことが記載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ分科会資料では、様式例は「法的拘束力はない」とされ、使用するかどうかは個々の企業が判断できるとしています。厚生労働省「公正な採用選考の基本」は、新規大卒者は「新規大学等卒業予定者用標準的事項の参考例」または「厚生労働省履歴書様式例」を、中途採用などその他の求職者は「厚生労働省履歴書様式例」を用いるようにし、事業主が独自に応募用紙やエントリーシートを設定する場合は適性と能力に関係のない事項を含めないよう求めています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            公開されている形式は、PDF（A4版・A3版）とExcel（A4版・A3版）です。このほか、厚生労働省のジョブ・カード制度総合サイト（マイジョブ・カード）でも「履歴書（ジョブ・カード準拠様式）」がPDF・Excel（A3・A4）で公開されています。当サイトで両方のA4版PDFからテキストを抽出して比べたところ、記載欄の見出しと注記は同一でした。ジョブ・カードの職務経歴シートやキャリア・プランシートの使い方は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>でご説明しています。
          </p>
        </section>

        <section id="fields" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省履歴書様式例の欄（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省履歴書様式例（A4版・2ページ）の記載欄を、上から順に数えました。見出しと注記は様式の文言をそのまま記載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>No.</th>
                  <th className={th}>記載欄</th>
                  <th className={th}>様式上の注記・行数</th>
                </tr>
              </thead>
              <tbody>
                {fieldRows.map((r) => (
                  <tr key={r.no}>
                    <td className={td}>{r.no}</td>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">集計方法：厚生労働省履歴書様式例（PDF・A4版）を2026年11月29日に取得し、テキスト抽出と画像表示で見出しと罫線の行数を当サイトで数えました。現住所と連絡先に付く電話欄はそれぞれ1欄、ふりがなは氏名・住所の欄に含めて数えています。Excel版（A4）の文字列も同じ見出しであることを確認しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            エンジニアの転職で影響が大きいのは、学歴・職歴欄が計22行、免許・資格欄が6行と決まっている点です。転職回数が多い方や資格の多い方は、履歴書だけですべてを書くことは難しいため、詳細は職務経歴書やスキルシートで補う前提で使うことが目安です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">旧JIS様式例との比較（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働政策審議会職業安定分科会資料の別紙には、厚生労働省履歴書様式例と、日本規格協会が示していた履歴書様式例（JIS規格様式例）が並べて掲載されています。この別紙をもとに、欄ごとの違いを当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>旧JIS規格様式例</th>
                  <th className={th}>厚生労働省履歴書様式例</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.jis}</td>
                    <td className={td}>{r.mhlw}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「履歴書の様式例の作成について」（令和3年4月16日 労働政策審議会職業安定分科会資料）別紙「ＪＩＳ規格の履歴書と厚生労働省が作成した履歴書様式例の相違点」。欄の数は前の節と同じ数え方で当サイトが集計しました（2026年11月29日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省の事業主向けリーフレットは、4欄を設けない理由を「特に応募者のプライバシーの要素が非常に高い情報であることなど」と説明しています。そのうえで、残業・休日出勤、オンコールなどの緊急対応、配置先、転勤に関して確認が必要な場合は、面接時等に質問例を参考に確認するよう事業主に求めています。オンコール対応がある運用・保守の求人などでは、こうした条件を面接で質問される場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            性別欄について、同じリーフレットは「性自認の多様な在り方に対応するため」任意記載欄にしたと説明し、性別欄の記載内容や未記載であることで採否を決めないよう事業主に求めています。
          </p>
        </section>

        <section id="howto" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの各欄の書き方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省履歴書様式例の欄ごとに、様式に書かれている指示と、エンジニアの中途転職での書き方の目安をまとめました。書き方の目安は当サイトの考え方で、応募先の指定がある場合はそちらを優先してください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>欄</th>
                  <th className={th}>様式の指示</th>
                  <th className={th}>エンジニアの書き方の目安（当サイトの考え方）</th>
                </tr>
              </thead>
              <tbody>
                {howtoRows.map((r) => (
                  <tr key={r.field}>
                    <td className={td}>{r.field}</td>
                    <td className={td}>{r.form}</td>
                    <td className={td}>{r.engineer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            履歴書は経歴の事実を確認する書類で、技術スタックやプロジェクトの規模、担当工程といったエンジニアの評価に直結する情報は、職務経歴書やスキルシートで伝える役割分担になります。職務経歴書は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>、SES・フリーランス案件で求められるスキルシートは<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link>、志望の動機の欄は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>、アピールポイントは<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方</Link>をご覧ください。離職期間がある場合の説明は<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間の説明方法</Link>で扱っています。
          </p>
        </section>

        <section id="license" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">資格欄の正式名称早見表（IPA公式で確認）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「試験区分一覧」に掲載されている現行の試験区分（平成29年度春期から）の正式名称と略号です。「書き方の例」は、正式名称に「合格」を付けた当サイトの作例です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>正式名称（IPA）</th>
                  <th className={th}>略号</th>
                  <th className={th}>履歴書での書き方の例（当サイトの作例）</th>
                </tr>
              </thead>
              <tbody>
                {ipaRows.map((r) => (
                  <tr key={r.abbr}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.abbr}</td>
                    <td className={td}>{r.write}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「試験区分一覧」（最終更新日：2026年7月8日）。2026年11月29日確認。試験区分は国家試験の情報処理技術者試験12区分と情報処理安全確保支援士試験の計13区分です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            IPAは、情報処理安全確保支援士試験の合格者は所定の登録手続きを行うことで国家資格「情報処理安全確保支援士（登録セキスペ）」の資格保持者になれると説明しています。試験に合格して登録していない場合は「情報処理安全確保支援士試験 合格」、登録している場合は「情報処理安全確保支援士 登録」のように、事実に合わせて書き分けることが目安です。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">30〜40代の方が持っていることのある旧制度の試験</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「旧制度の試験区分一覧」には、過去の試験区分の正式名称が掲載されています。旧制度の試験に合格した方は、合格した当時の正式名称で書くことが目安です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>実施期間</th>
                  <th className={th}>現行にない試験区分の正式名称（抜粋）</th>
                </tr>
              </thead>
              <tbody>
                {oldExamRows.map((r) => (
                  <tr key={r.period}>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.names}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「旧制度の試験区分一覧」。2026年11月29日確認。各期間の区分のうち、現行の試験区分一覧にない名称を当サイトで抜き出しました。旧区分と現行区分の対応関係は本表では示していません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            各試験の内容は<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者試験</Link>・<Link href="/cert/applied-info/" className="text-blue-600 hover:underline">応用情報技術者試験</Link>・<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士試験</Link>などの各ページでご説明しています。ベンダー資格（クラウド・ネットワーク機器など）は、各ベンダーの公式サイトや認定証に記載された名称で書くことが目安です。
          </p>
        </section>

        <section id="sample" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">記入例（当サイトの作例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省履歴書様式例の欄に沿って、30代のバックエンドエンジニアを想定した記入例を作成しました。学校名・会社名は伏せ字にしています。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">学歴・職歴欄</h3>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{historySample}</pre>
          <p className="text-xs text-slate-500 mt-2 mb-6">当サイトが作成した架空の例です。実在の人物・学校・会社とは関係ありません。</p>

          <h3 className="font-bold text-slate-800 mb-2">免許・資格欄</h3>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{licenseSample}</pre>
          <p className="text-xs text-slate-500 mt-2 mb-6">当サイトが作成した架空の例です。取得年月は実在のものではありません。</p>

          <h3 className="font-bold text-slate-800 mb-2">本人希望記入欄</h3>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{wishSample}</pre>
          <p className="text-xs text-slate-500 mt-2">当サイトが作成した架空の例です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            作例では、職歴の各社に1行ずつ担当業務の概要を添えています。行数に余裕がない場合は省略し、職務経歴書に任せても差し支えありません。志望の動機等の欄の作例は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>に掲載しています。
          </p>
        </section>

        <section id="fair" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">履歴書に書く必要のない事項（公正な採用選考）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「公正な採用選考の基本」は、次のような適性と能力に関係がない事項を応募用紙等に記載させたり面接で尋ねたりして把握することは、就職差別につながるおそれがあるとしています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>本人に責任のない事項：本籍・出生地、家族に関すること（職業、続柄、健康、病歴、地位、学歴、収入、資産など）、住宅状況、生活環境・家庭環境など</li>
            <li>本来自由であるべき事項：宗教、支持政党、人生観・生活信条、尊敬する人物、思想、労働組合・学生運動などの社会運動、購読新聞・雑誌・愛読書など</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「公正な採用選考の基本」（3）採用選考時に配慮すべき事項。2026年11月29日確認。</p>
          <p className="text-slate-600 leading-relaxed">
            同ページは、個人情報保護の観点からも、職業安定法第5条の5と平成11年告示第141号により、社会的差別の原因となるおそれのある個人情報などの収集は原則として認められないと説明しています。厚生労働省履歴書様式例にはこれらの事項を書く欄がありません。市販の履歴書や応募先の独自様式に家族構成などの欄がある場合でも、書くかどうかに迷うときは、応募先や転職エージェントに確認することをおすすめします。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職務経歴書・スキルシートなどの詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は履歴書の様式と欄の書き方に絞ってご説明しました。応募書類のほかの部分は次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>職務要約・職務経歴・スキル一覧の書き方：<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link></li>
            <li>SES・フリーランス案件の書類：<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link></li>
            <li>志望の動機の欄とジョブ・カードの活用：<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link></li>
            <li>アピールポイントの欄：<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方</Link></li>
            <li>離職期間がある場合：<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間の説明方法</Link></li>
            <li>転職回数が多い場合：<Link href="/knowledge/job-change-count/" className="text-blue-600 hover:underline">転職回数が多い場合の対策</Link></li>
            <li>応募書類を準備する時期：<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">エンジニア転職のスケジュール</Link></li>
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
            <li>厚生労働省「公正な採用選考の基本」：https://www.mhlw.go.jp/www2/topics/topics/saiyo/saiyo1.htm</li>
            <li>厚生労働省「厚生労働省履歴書様式例」PDF（A4版）：https://www.mhlw.go.jp/content/11600000/05.pdf</li>
            <li>厚生労働省「厚生労働省履歴書様式例」PDF（A3版）：https://www.mhlw.go.jp/content/11600000/06.pdf</li>
            <li>厚生労働省「厚生労働省履歴書様式例」Excel（A4版）：https://www.mhlw.go.jp/content/11600000/07.xlsx</li>
            <li>厚生労働省「厚生労働省履歴書様式例」Excel（A3版）：https://www.mhlw.go.jp/content/11600000/08.xlsx</li>
            <li>厚生労働省「新たな履歴書の様式例の作成について」（事業主向けリーフレット）：https://www.mhlw.go.jp/content/11600000/04.pdf</li>
            <li>厚生労働省「履歴書の様式例の作成について」（令和3年4月16日 労働政策審議会職業安定分科会資料）：https://www.mhlw.go.jp/content/11601000/000769679.pdf</li>
            <li>日本規格協会「JIS Z 8303:2008 帳票の設計基準」：https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=JIS+Z+8303%3A2008</li>
            <li>マイジョブ・カード「ジョブ・カード様式のダウンロード」：https://www.job-card.mhlw.go.jp/guidance/download_blank</li>
            <li>IPA「試験区分一覧」：https://www.ipa.go.jp/shiken/kubun/list.html</li>
            <li>IPA「旧制度の試験区分一覧」：https://www.ipa.go.jp/shiken/kubun/old.html</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "職務経歴書の書き方", href: "/knowledge/resume/" },
              { name: "スキルシートの書き方", href: "/knowledge/skill-sheet/" },
              { name: "志望動機の作り方", href: "/knowledge/motivation-letter/" },
              { name: "自己PRの書き方", href: "/knowledge/self-pr/" },
              { name: "経歴の空白期間の説明方法", href: "/knowledge/career-gap/" },
              { name: "基本情報技術者試験", href: "/cert/basic-info/" },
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
