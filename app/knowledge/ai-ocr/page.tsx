import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AI-OCRとは｜従来のOCRとの違い・仕組み・自治体の導入率と主要サービスの料金【2026年】";
const DESCRIPTION =
  "AI-OCRとは、AIを用いて手書きや活字の文字を読み取り、データにする技術です。従来のOCRとの違い、読み取りの仕組み、総務省調査を当サイトで集計した自治体の導入率（市区町村30.8％）、主要クラウド3社の料金を整理しました。";
const URL = "/knowledge/ai-ocr/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "従来のOCRとの違い" },
  { id: "mechanism", label: "AI-OCRの仕組み" },
  { id: "adoption", label: "自治体の導入状況（当サイト集計）" },
  { id: "services", label: "主なクラウドサービスと料金" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AI-OCRとOCRの違いは何ですか？",
    a: "OCRは、画像の中の文字を読み取ってテキストデータにする技術の総称です。AI-OCRは、そのうちAIを用いて文字を認識するものを指します。総務省は、AI-OCRを、自由な記入欄の手書き文字の認識を可能にするソリューションと説明しています。",
  },
  {
    q: "AI-OCRの読み取り精度は100％ですか？",
    a: "100％ではありません。総務省のガイドブックに掲載されたつくば市の共同研究では、正読率は文字単位で93.41％、項目単位で89.11％でした。読み取りが難しい画像は人が確認して入力する仕組みを設けることが推奨されています。",
  },
  {
    q: "AI-OCRは日本語の手書き文字に対応していますか？",
    a: "サービスによって異なります。Azure Document Intelligence の読み取りモデルと Google Cloud Vision API は、公式資料で日本語の手書き文字への対応を示しています。Amazon Textract は日本語の文字検出に対応していますが、フォームの項目抽出は日本語の対象外です（2026年12月24日確認）。",
  },
  {
    q: "AI-OCRの費用はどのくらいですか？",
    a: "主要クラウド3社の文字読み取り機能は、いずれも1,000ページあたり1.50ドルからの従量課金です（2026年12月24日確認）。項目の抽出や表の読み取りを使う場合は、1,000ページあたり10〜50ドルと高くなります。自治体向けのLGWAN-ASPサービスなど、年額定額の製品もあります。",
  },
  {
    q: "AI-OCRとRPAはどう違いますか？",
    a: "AI-OCRは紙や画像の文字をデータにする技術で、RPAはパソコン上の定型的な操作をソフトウェアで自動化する仕組みです。AI-OCRで作成したデータをRPAで業務システムに入力するなど、組み合わせて使われることがあります。",
  },
];

export default function AiOcrPage() {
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
          { name: "AI-OCRとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AI-OCRとは｜従来のOCRとの違いと仕組み、自治体の導入状況</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AI-OCRとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AI-OCRとは、AIを用いて紙や画像に書かれた手書き・活字の文字を認識し、テキストデータに変換する技術です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・OCR（光学式文字認識）のうち、AIによって自由な記入欄の手書き文字なども読み取れるようにしたものを指します（総務省の用語集）。</li>
              <li>・総務省の令和7年度調査を当サイトで集計したところ、AI-OCRなどの「文字認識」を導入・実証している団体は、都道府県の76.6％、指定都市の80.0％、その他の市区町村の30.8％でした。</li>
              <li>・Google Cloud・AWS・Microsoft Azure の文字読み取り機能は、いずれも1,000ページあたり1.50ドルからの従量課金です（2026年12月24日確認）。</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          OCRは「Optical Character Recognition」の略で、日本語では「光学式文字認識」と呼ばれます。申請書、アンケート、請求書など、紙で受け取った書類の内容をデータとして扱うために使われます。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          このページでは、総務省の資料と主要クラウド各社の公式資料をもとに、AI-OCRの定義と仕組みを説明します。あわせて、総務省が公表した自治体ごとの調査データを当サイトで集計し、AI-OCRの導入率を団体区分別に算出しました。料金や仕様は変更されることがあるため、ご利用前に各社の公式サイトにて最新情報をご確認ください。
        </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "総務省「地方自治体におけるAI・RPAの実証実験・導入状況等調査」令和7年度",
            "総務省「自治体におけるAI活用・導入ガイドブック＜導入手順編＞」第4版",
            "Google Cloud・AWS・Microsoft の公式資料と料金ページ",
            "AI導入団体詳細調査結果の団体区分別集計（当サイト）",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">従来のOCRとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の「自治体におけるAI活用・導入ガイドブック」は、用語集でAI-OCRを「AIを用いて文字認識を行うソリューションのことであり、フリーピッチ枠の手書き文字認識を可能にする」と説明しています。フリーピッチ枠とは、1文字ずつのマス目がない自由な記入欄のことです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS は Amazon Textract を機械学習で文書を読み取るサービスと説明し、Microsoft も Azure Document Intelligence のモデルを深層学習にもとづくものと説明しています。公式資料に記載された機能を、文字を読み取るだけの機能と比べると、次のような違いがあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">文字の読み取りのみ</th><th className="border border-slate-200 px-3 py-2 text-left">AI-OCRサービスで提供される機能</th><th className="border border-slate-200 px-3 py-2 text-left">公式資料の記載例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">手書き文字</td><td className="border border-slate-200 px-3 py-2">活字が中心</td><td className="border border-slate-200 px-3 py-2">自由な記入欄の手書き文字も認識</td><td className="border border-slate-200 px-3 py-2">総務省の用語集、Azure の手書き対応言語に日本語</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出力</td><td className="border border-slate-200 px-3 py-2">文字列</td><td className="border border-slate-200 px-3 py-2">段落・行・単語の位置と、認識結果の信頼度</td><td className="border border-slate-200 px-3 py-2">Azure の読み取りモデル、Textract の信頼度スコア</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">項目の抽出</td><td className="border border-slate-200 px-3 py-2">対象外</td><td className="border border-slate-200 px-3 py-2">「氏名」と記入内容の組、表の行と列を抽出</td><td className="border border-slate-200 px-3 py-2">Textract のフォーム・表、Document AI の Form パーサー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">書類の種類別の処理</td><td className="border border-slate-200 px-3 py-2">対象外</td><td className="border border-slate-200 px-3 py-2">請求書・領収書・身分証明書などの学習済みモデル</td><td className="border border-slate-200 px-3 py-2">Azure の事前構築済みモデル</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「自治体におけるAI活用・導入ガイドブック＜導入手順編＞」用語集、Microsoft Learn、AWS・Google Cloud の公式ドキュメントをもとに当サイトで整理（2026年12月24日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、「AI-OCR」と「OCR」の境界に統一された定義はなく、各社の呼び方も異なります。製品を比べる際は、名称ではなく、手書きへの対応、日本語への対応、項目の抽出ができるかどうかを個別に確認する必要があります。AIの分類については<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類の解説</Link>をご覧ください。
          </p>
        </section>

        <section id="mechanism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AI-OCRの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft の公式資料によると、Azure Document Intelligence の読み取りモデルは、PDFやスキャン画像から印刷と手書きのテキストを抽出し、段落・テキスト行・単語・位置・言語を検出します。各社の資料をもとに、処理の流れを整理すると次のとおりです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>画像の入力</strong>：スキャナーやカメラで書類を画像にします。Cloud Vision API と Azure Document Intelligence は、PDFの1ページを1単位として扱います。</li>
            <li><strong>文字の検出と認識</strong>：画像の中で文字がある範囲を見つけ、1文字ずつ、または単語ごとに文字を判定します。結果には位置の座標と信頼度が付きます。</li>
            <li><strong>構造の整理</strong>：行や段落にまとめ、表の行と列、記入欄の項目名と記入内容の組を抽出します。</li>
            <li><strong>人による確認</strong>：信頼度が低い結果や読み取れなかった画像を、人が確認して修正します。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS は、Amazon Textract の信頼度スコア（0〜100）について、手書きメモの保管のような用途では50％程度の基準でもよい一方、金銭の判断を伴う業務では90％以上の基準が必要になる場合があると説明しています。読み取り結果をそのまま使うのではなく、用途に応じて確認の基準を決めることが前提です。
          </p>
          <h3 className="font-bold text-slate-800 mb-2">自治体の実例（つくば市）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省のガイドブックには、茨城県つくば市の事例が掲載されています。2018年12月〜2019年3月に町田市・横浜市・福岡市・郡山市・市川市と共同で正読率を検証し、つくば市の20帳票では文字単位で93.41％、項目単位で89.11％でした。2019年12月からLGWAN-ASPのAI-OCRツールを本格導入し、2020年12月時点で24課に利用が広がっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同市のツールでは、AIが読み取れない画像だけが一覧で表示され、人が見て入力した内容がCSVファイルに反映されます。ガイドブックは、雑字・くせ字や枠からはみ出した文字は誤読となる場合があるとして、AIの判定結果を人間が確認する工程を設けるよう求めています。
          </p>
        </section>

        <section id="adoption" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自治体の導入状況（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省は平成30年度から毎年度、全国の都道府県・市区町村（1,788団体）を対象にAI・RPAの導入状況を調査しています。令和7年度調査（令和7年10月31日時点）では、全1,788団体が回答しました。概要版によると、AI（生成AIを除く）の導入済団体の割合は都道府県が98％、指定都市が100％、その他の市区町村が62％です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            機能別の導入件数では、「音声認識」（967件）が最も多く、AI-OCRなどが該当する「文字認識」（629件）が2番目でした。ただし概要版は件数のみを示しており、団体区分別に何割の団体がAI-OCRを使っているかは記載されていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            そこで当サイトでは、総務省が公表した「AI導入団体詳細調査結果」（Excel、2,392行）を集計しました。導入している事務ごとに1行で記載されたデータから、機能欄で「文字認識（手書きや活字の認識）」に印がある行を抜き出し、自治体コードで団体ごとにまとめて、団体区分別の割合を算出しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">団体区分</th><th className="border border-slate-200 px-3 py-2 text-right">団体数</th><th className="border border-slate-200 px-3 py-2 text-right">文字認識を導入・実証している団体</th><th className="border border-slate-200 px-3 py-2 text-right">全団体に対する割合</th><th className="border border-slate-200 px-3 py-2 text-right">AI導入団体に対する割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">都道府県</td><td className="border border-slate-200 px-3 py-2 text-right">47</td><td className="border border-slate-200 px-3 py-2 text-right">36</td><td className="border border-slate-200 px-3 py-2 text-right">76.6％</td><td className="border border-slate-200 px-3 py-2 text-right">78.3％（46団体中）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">指定都市</td><td className="border border-slate-200 px-3 py-2 text-right">20</td><td className="border border-slate-200 px-3 py-2 text-right">16</td><td className="border border-slate-200 px-3 py-2 text-right">80.0％</td><td className="border border-slate-200 px-3 py-2 text-right">80.0％（20団体中）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他の市区町村</td><td className="border border-slate-200 px-3 py-2 text-right">1,721</td><td className="border border-slate-200 px-3 py-2 text-right">530</td><td className="border border-slate-200 px-3 py-2 text-right">30.8％</td><td className="border border-slate-200 px-3 py-2 text-right">49.7％（1,067団体中）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">1,788</td><td className="border border-slate-200 px-3 py-2 text-right">582</td><td className="border border-slate-200 px-3 py-2 text-right">32.6％</td><td className="border border-slate-200 px-3 py-2 text-right">51.4％（1,133団体中）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計（2026年12月24日）。元データ：総務省「（R7年度版）AI導入団体詳細調査結果」（令和7年10月31日時点）。「導入済」「実証実験中」（単独・共同利用）を含みます。元データには公表不可の回答が掲載されていないため、実際の団体数はこれより多い可能性があります（集計した文字認識の行は619件で、概要版の629件より10件少なくなっています）。「AI導入団体」は同データに掲載された団体数です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIを導入している団体に限ると、都道府県と指定都市の約8割、その他の市区町村の約半数がAI-OCRなどの文字認識を使っています。全団体に対する割合で見ると、その他の市区町村は30.8％にとどまり、規模による差が大きいことがわかります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じデータで、文字認識の行（619件）に回答された導入効果（複数回答）を数えると、「処理手続時間の削減」が461件、「業務プロセスの効率化」が400件、「働き方改革の推進」が144件でした。導入分野は「複数の分野にまたがる横断的なもの」が305件で最も多く、特定の課に限らず庁内全体で使われている例が多いと考えられます。概要版には、人口3.9万人の市町村がAI-OCRで税収納業務の消込作業を年間1,200時間（60％）削減した例が掲載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            RPAの導入状況は<Link href="/knowledge/rpa/" className="text-blue-600 hover:underline">RPAの解説</Link>で扱っています。自治体や企業のデジタル化全体については<Link href="/knowledge/dx/" className="text-blue-600 hover:underline">DXの解説</Link>をご覧ください。
          </p>
        </section>

        <section id="services" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主なクラウドサービスと料金</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            開発者がプログラムから利用できる主要クラウド3社のOCRサービスについて、各社の公式資料を同じ項目にそろえました。順位付けは行っていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">サービス</th><th className="border border-slate-200 px-3 py-2 text-left">文字の読み取り（1,000ページあたり）</th><th className="border border-slate-200 px-3 py-2 text-left">無料枠</th><th className="border border-slate-200 px-3 py-2 text-left">項目・表の抽出（1,000ページあたり）</th><th className="border border-slate-200 px-3 py-2 text-left">日本語</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Google Cloud Vision API（ドキュメント テキスト検出）</td><td className="border border-slate-200 px-3 py-2">1.50ドル（500万件超は0.60ドル）</td><td className="border border-slate-200 px-3 py-2">毎月1,000件</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">対応（手書きの日本語文字にも対応）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Google Cloud Document AI</td><td className="border border-slate-200 px-3 py-2">Enterprise Document OCR：1.50ドル（500万件超は0.60ドル）</td><td className="border border-slate-200 px-3 py-2">1,000件まで無料の段階あり</td><td className="border border-slate-200 px-3 py-2">Form パーサー：30ドル（100万件超は20ドル）</td><td className="border border-slate-200 px-3 py-2">当サイトでは確認していません</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Amazon Textract</td><td className="border border-slate-200 px-3 py-2">Detect Document Text：1.50ドル（100万ページ超は0.60ドル）</td><td className="border border-slate-200 px-3 py-2">毎月1,000ページ（3か月間）</td><td className="border border-slate-200 px-3 py-2">表：15ドル、フォーム：50ドル</td><td className="border border-slate-200 px-3 py-2">文字検出・表は対応、フォームは対象外</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Azure Document Intelligence</td><td className="border border-slate-200 px-3 py-2">読み取り：1.50ドル（100万ページ超は0.60ドル）</td><td className="border border-slate-200 px-3 py-2">Free（F0）レベルあり</td><td className="border border-slate-200 px-3 py-2">事前構築済みモデル：10ドル</td><td className="border border-slate-200 px-3 py-2">活字・手書きとも対応</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の公式料金ページ・ドキュメント（2026年12月24日確認）。Google Cloud は従量課金（Standard）の単価。Amazon Textract は料金ページの例に使われている米国西部（オレゴン）リージョンの単価。Azure は Microsoft の価格API（Azure Retail Prices API）で取得した東日本リージョンの S0 レベルの単価。いずれも米ドル・税抜きで、地域や契約によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            文字を読み取るだけの機能は、3社とも1,000ページあたり1.50ドルで並んでいます。上の単価をもとに、1か月に1万ページを読み取る場合を当サイトで試算すると、無料枠1,000件を差し引くGoogle Cloud Vision API では13.50ドル、Amazon Textract（無料枠の期間後）と Azure（S0）では15.00ドルです。一方、記入欄の項目名と内容を組にして取り出す機能は、1,000ページあたり10〜50ドルと、読み取りのみの約7〜33倍になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Amazon Textract の対応言語の資料では、文字検出（DetectDocumentText）や表の抽出は日本語を含む40以上の言語に対応する一方、フォームの抽出は英語・フランス語・ドイツ語・イタリア語・ポルトガル語・スペイン語の6言語に限られています。日本語の帳票で項目を抽出したい場合は、対応言語を事前に確認する必要があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            自治体では、つくば市のようにLGWAN-ASP（行政専用ネットワーク上のサービス）として提供される製品を使う例もあります。総務省のガイドブックによると、同市が導入したサービスは年間定額で、基本使用量を超えると項目単位の従量課金になります。オンプレミスで構築すると億単位の費用がかかるとの見積もりから、この方式を選んだと記載されています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の令和7年度調査では、自治体がAI導入の課題として挙げた項目（3つ以内の複数回答）のうち、「取り組むための人材がいない又は不足している」が826件で最も多く、「取り組むためのコストが高額であり予算を獲得するのが難しい」（642件）、「導入効果が不明」（571件）が続きました。AI-OCRのように既製品として提供されるAIでも、対象業務の選定、帳票の整理、読み取り後のデータの流し方を設計できる人材が求められています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            クラウドのOCRサービスを使ったシステム開発では、APIの呼び出し、信頼度に応じた確認画面の設計、業務システムへの取り込みが主な作業です。業務システムの開発経験があるエンジニアは、その知識を生かせます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人情報の扱いも重要です。総務省のガイドブックは、個人番号欄を含む書類をマスキングせずに読み取る場合は特定個人情報保護評価書への記載が必要になること、クラウド型のAI-OCRではサービス自体も安全管理措置の要件を満たす必要があることを指摘しています。職務経歴書には、扱った帳票の種類と枚数、読み取り精度、削減できた作業時間を数値で書くと、経験の内容が伝わります。生成AIとの関係は<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIの解説</Link>で扱っています。
          </p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月24日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省 令和7年度「地方自治体におけるAI・RPAの実証実験・導入状況等調査」の調査結果の公表（令和8年4月24日）：<a href="https://www.soumu.go.jp/menu_news/s-news/01ryutsu06_02000479.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/menu_news/s-news/01ryutsu06_02000479.html</a></li>
            <li>総務省「自治体におけるAI・RPA活用促進（令和7年度）」概要版：<a href="https://www.soumu.go.jp/main_content/001070291.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001070291.pdf</a></li>
            <li>総務省「（R7年度版）AI導入団体詳細調査結果」（Excel）：<a href="https://www.soumu.go.jp/main_content/001070422.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001070422.xlsx</a></li>
            <li>総務省「自治体におけるAI活用・導入ガイドブック＜導入手順編＞」（令和7年12月・第4版）：<a href="https://www.soumu.go.jp/main_content/001069305.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001069305.pdf</a></li>
            <li>Microsoft Learn 読み取りモデルの OCR データ抽出：<a href="https://learn.microsoft.com/ja-jp/azure/ai-services/document-intelligence/prebuilt/read" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/azure/ai-services/document-intelligence/prebuilt/read</a></li>
            <li>Microsoft Learn Read・Layout の対応言語：<a href="https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/language-support/ocr?view=doc-intel-4.0.0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/language-support/ocr?view=doc-intel-4.0.0</a></li>
            <li>Azure Document Intelligence の料金：<a href="https://azure.microsoft.com/en-us/pricing/details/ai-document-intelligence/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://azure.microsoft.com/en-us/pricing/details/ai-document-intelligence/</a></li>
            <li>Azure Retail Prices API（Azure Document Intelligence・東日本）：<a href="https://prices.azure.com/api/retail/prices" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://prices.azure.com/api/retail/prices</a></li>
            <li>Google Cloud Vision API の料金：<a href="https://cloud.google.com/vision/pricing?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/vision/pricing?hl=ja</a></li>
            <li>Google Cloud Vision API 画像内のテキストを検出する：<a href="https://docs.cloud.google.com/vision/docs/ocr?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.cloud.google.com/vision/docs/ocr?hl=ja</a></li>
            <li>Google Cloud Vision API 対応言語：<a href="https://docs.cloud.google.com/vision/docs/languages" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.cloud.google.com/vision/docs/languages</a></li>
            <li>Google Cloud Document AI の料金：<a href="https://cloud.google.com/document-ai/pricing?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/document-ai/pricing?hl=ja</a></li>
            <li>Amazon Textract の料金：<a href="https://aws.amazon.com/textract/pricing/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/textract/pricing/</a></li>
            <li>Amazon Textract 対応言語：<a href="https://docs.aws.amazon.com/textract/latest/dg/supported-languages.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/textract/latest/dg/supported-languages.html</a></li>
            <li>Amazon Textract ベストプラクティス（信頼度スコア）：<a href="https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "RPAとは", href: "/knowledge/rpa/" },
              { name: "AIの種類とは", href: "/knowledge/ai-types/" },
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "DXとは", href: "/knowledge/dx/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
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
