import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Photoshop Webデザイン｜工程での役割・Figmaとの違い・料金と書き出し形式【2026年】";
const DESCRIPTION =
  "Webデザインの工程でPhotoshopが担う作業（画像の補正・書き出し・カンプ）とFigmaとの役割の違いを整理し、Adobe公式の税込料金を比較します。同じ画像をJPEG・PNG・WebP・AVIFに変換したファイルサイズは当サイトの実測です。";
const URL = "/knowledge/photoshop-web/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "role", label: "Webデザインの工程でPhotoshopが担う作業" },
  { id: "figma", label: "Figmaとの役割の違い" },
  { id: "price", label: "Photoshopの料金（Adobe公式・税込）" },
  { id: "format", label: "Web用の画像形式と書き出し" },
  { id: "test", label: "同じ画像を4形式に変換したファイルサイズ（当サイト実測）" },
  { id: "exam", label: "国家検定・求人での扱い" },
  { id: "related", label: "職種・ツールの詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Webデザインの仕事でPhotoshopは必須ですか？",
    a: "当サイトの確認範囲では、必須とする公的な基準はありません。国家検定のウェブデザイン技能検定3級（令和8年度第3回）の実技試験では、受検用PCに用意されるアプリケーションはOS標準のアクセサリとテキストエディタで、Photoshopなどのグラフィックソフトは記載されていません。一方、写真の補正・合成やWeb用画像の書き出しはPhotoshopが得意とする作業のため、求人で利用経験を求められることがあります。応募先の求人票でご確認ください。",
  },
  {
    q: "Photoshop単体プランの料金はいくらですか？",
    a: "Adobeの日本公式サイト（2026年11月29日確認）では、年間プラン（月々払い）が3,280円/月（税込）、年間払いが34,680円/年（税込）です。月々払いの12か月分は39,360円のため、年間払いのほうが4,680円（約11.9％）安くなります（当サイト算出）。Photoshopデスクトップ版・web版・モバイル版とAdobe Expressプレミアムプランが含まれ、ストレージは100GBです。",
  },
  {
    q: "学生・教職員はPhotoshopを安く使えますか？",
    a: "Adobeの日本公式サイトの「Photoshopのプランと価格」では、学生・教職員向けCreative Cloudが、最初の3か月は980円/月、4か月目以降は2,180円/月、2年目以降は4,180円/月（いずれも税込・年間プラン月々払い）と記載されています。1年目の合計は22,560円です（当サイト算出）。価格や条件は変更されることがあるため、申し込み時に公式ページでご確認ください。",
  },
  {
    q: "PhotoshopとFigmaはどう使い分けますか？",
    a: "当サイトの整理では、Photoshopは写真などのビットマップ画像の補正・合成と、Web用の画像の書き出しに向いたツールで、Figmaは複数のメンバーで画面の設計を共有し、閲覧・コメントを受けながら進めるツールです。料金の仕組みも異なり、Figmaにはスタータープラン（無料）があり、有料プランは利用者ごとのシート（フルシート・Devシート・コラボシート）で米ドル建ての価格が示されています。職場によって使い分けは異なります。",
  },
  {
    q: "Web用の画像はどの形式で書き出せばよいですか？",
    a: "MDNは、JPEGを写真などの静止画の非可逆圧縮に、PNGを元画像の正確な再現や透明度が必要な場合に、WebP・AVIFをより高い圧縮が必要な場合に適した形式としています。当サイトで同じ画像を変換した結果では、グラデーションの多い風景画像はWebP・AVIFがJPEGの約5分の1、図形と単色が中心の画面画像はJPEGがPNGの約8.5倍の大きさになりました。画像の内容によって適した形式が変わるため、目安としてご覧ください。",
  },
];

const roleRows = [
  { step: "素材の補正・加工", work: "写真の明るさ・色の調整、不要物の除去、切り抜き、複数画像の合成", ps: "主に担う", note: "ビットマップ画像をピクセル単位で編集する作業" },
  { step: "カンプ（完成見本）の作成", work: "トップページなどの見た目の完成見本を作り、依頼者に確認してもらう", ps: "担う場合がある", note: "Adobeはアートボード・ベクターシェイプ・フォントを使ったモックアップの作成を紹介" },
  { step: "画面の設計・共有", work: "複数ページの画面構成、部品の共通化、関係者のコメント受付", ps: "他のツールを使うことが多い", note: "共同編集を前提としたFigmaなどのツールの領域（当サイトの整理）" },
  { step: "Web用画像の書き出し", work: "表示サイズへの縮小、JPEG・PNG・WebPなどへの変換と圧縮", ps: "主に担う", note: "Adobeは「別名で保存」の画像形式でWebPを選ぶ手順を案内" },
  { step: "HTML・CSSでの組み込み", work: "書き出した画像をページに配置し、ブラウザで表示を確認する", ps: "担わない", note: "テキストエディタ・ブラウザで行う作業" },
];

const compareRows = [
  { item: "主な用途（当サイトの整理）", ps: "写真などのビットマップ画像の補正・合成、Web用画像の書き出し、カンプ", fig: "画面の設計、部品の共通化、関係者との共有・コメント" },
  { item: "提供形態・利用の単位（公式の記載）", ps: "デスクトップ版・web版・モバイル版", fig: "利用者ごとのシート（フルシート・Devシート・コラボシート）。有料プランでは追加のシートなしで閲覧・コメントを許可できる" },
  { item: "無料で使える範囲", ps: "デスクトップ版は7日間の無料体験。web版の無料体験はなし", fig: "スタータープラン（無料）：ドラフト数無制限、UIキットとテンプレート、AIクレジット1日150・月最大500" },
  { item: "有料の最小構成", ps: "Photoshop単体 3,280円/月（税込・年間プラン月々払い）", fig: "プロフェッショナル フルシート $16/月（年払い選択時の表示）" },
  { item: "開発者向けの区分", ps: "記載なし", fig: "Devシート $12/月（プロフェッショナル・年払い選択時の表示）" },
];

const priceRows = [
  { plan: "Photoshop（単体）", price: "3,280円/月", pay: "年間プラン（月々払い）", annual: "34,680円/年（年間払い）", storage: "100GB", note: "デスクトップ版・web版・モバイル版、Adobe Expressプレミアムプラン" },
  { plan: "フォト", price: "2,380円/月", pay: "年間プラン（月々払い）", annual: "記載なし", storage: "1TB", note: "Lightroomデスクトップ＆モバイル版、Lightroom Classic、Photoshop" },
  { plan: "Creative Cloud Pro", price: "9,080円/月（通常価格）", pay: "年間プラン（月々払い）", annual: "102,960円/年（一括払い）", storage: "100GB", note: "Photoshopなど20以上のアプリ。新規向けに最初の3か月4,539円/月の特別価格あり" },
  { plan: "学生・教職員向け Creative Cloud", price: "980円/月→2,180円/月→4,180円/月", pay: "年間プラン（月々払い）", annual: "記載なし", storage: "100GB", note: "最初の3か月980円、4か月目以降2,180円、2年目以降4,180円" },
  { plan: "Photoshopグループ版", price: "5,080円/月（ライセンスごと）", pay: "年間プラン（月々払い）", annual: "記載なし", storage: "1TB", note: "法人向け。デスクトップ版・web版・モバイル版と法人専用の機能" },
];

const yearCostRows = [
  { plan: "Photoshop（単体）・月々払い", first: "39,360円", calc: "3,280円×12か月" },
  { plan: "Photoshop（単体）・年間払い", first: "34,680円", calc: "公式の年額。月々払いより4,680円（約11.9％）安い" },
  { plan: "Creative Cloud Pro・月々払い（通常価格）", first: "108,960円", calc: "9,080円×12か月（特別価格を除く）" },
  { plan: "Creative Cloud Pro・一括払い", first: "102,960円", calc: "公式の年額。月々払いの通常価格より6,000円安い" },
  { plan: "学生・教職員向け Creative Cloud", first: "22,560円", calc: "980円×3か月＋2,180円×9か月。2年目以降は4,180円×12か月＝50,160円" },
];

const formatRows = [
  { fmt: "JPEG", use: "静止画の非可逆圧縮に適しています（現在最も普及しています）", alpha: "MDNは、透明度が必要な場合はPNGが適しているとしています", support: "Chrome・Edge・Firefox・IE・Opera・Safari" },
  { fmt: "PNG", use: "元画像をより正確に再現したい場合や、透明度が必要な場合にJPEGより適しています", alpha: "あり", support: "Chrome・Edge・Firefox・IE・Opera・Safari" },
  { fmt: "WebP", use: "画像とアニメーションの両方に適しています。非可逆はJPEGより平均25〜35％、可逆はPNGより通常26％小さくなります", alpha: "あり", support: "Chrome・Edge・Firefox・Opera・Safari" },
  { fmt: "AVIF", use: "PNGやJPEGよりはるかに優れた圧縮。非可逆AVIFはJPEGより約50％小さいとされます。プログレッシブレンダリングには非対応", alpha: "あり（HDR・広い色域にも対応）", support: "Chrome・Edge・Firefox・Opera・Safari" },
];

const testRows = [
  { img: "風景画像", fmt: "PNG（変換前）", tool: "sips", size: "1,351,505", ratio: "100％" },
  { img: "風景画像", fmt: "JPEG（品質80）", tool: "sips", size: "91,119", ratio: "6.7％" },
  { img: "風景画像", fmt: "WebP（品質80・非可逆）", tool: "cwebp 1.6.0", size: "19,028", ratio: "1.4％" },
  { img: "風景画像", fmt: "AVIF（品質80）", tool: "sips", size: "18,106", ratio: "1.3％" },
  { img: "風景画像", fmt: "WebP（可逆）", tool: "cwebp 1.6.0", size: "885,008", ratio: "65.5％" },
  { img: "画面画像（図形・単色）", fmt: "PNG（変換前）", tool: "Python（Pillow）で作成", size: "8,938", ratio: "100％" },
  { img: "画面画像（図形・単色）", fmt: "JPEG（品質80）", tool: "sips", size: "75,876", ratio: "848.9％" },
  { img: "画面画像（図形・単色）", fmt: "WebP（品質80・非可逆）", tool: "cwebp 1.6.0", size: "8,142", ratio: "91.1％" },
  { img: "画面画像（図形・単色）", fmt: "AVIF（品質80）", tool: "sips", size: "4,972", ratio: "55.6％" },
  { img: "画面画像（図形・単色）", fmt: "WebP（可逆）", tool: "cwebp 1.6.0", size: "1,772", ratio: "19.8％" },
];

const testLog = `$ sw_vers -productVersion ; sips --version ; cwebp -version
26.5.2
sips-316
1.6.0
# 1600×900 の PNG 2枚を元画像として変換
$ sips -s format jpeg -s formatOptions 80 photo-source.png --out photo-q80.jpg
$ sips -s format avif -s formatOptions 80 photo-source.png --out photo-q80.avif
$ cwebp -q 80 photo-source.png -o photo-q80.webp
$ cwebp -lossless photo-source.png -o photo-lossless.webp
（画面画像 ui-source.png も同じ手順）
photo-source.png       1351505 bytes
photo-q80.jpg            91119 bytes
photo-q80.webp           19028 bytes
photo-q80.avif           18106 bytes
photo-lossless.webp     885008 bytes
ui-source.png             8938 bytes
ui-q80.jpg               75876 bytes
ui-q80.webp               8142 bytes
ui-q80.avif               4972 bytes
ui-lossless.webp          1772 bytes`;

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function PhotoshopWebKnowledgePage() {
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
          { name: "PhotoshopとWebデザイン" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Photoshop Webデザイン｜工程での役割・Figmaとの違い・料金と書き出し形式
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Webデザインで使うPhotoshopの役割</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Webデザインの工程でPhotoshopが主に担うのは、写真などの画像の補正・合成、カンプ（見た目の完成見本）の作成、Web用の画像の書き出しです。画面の設計と関係者との共有はFigmaなどのツールで行い、HTML・CSSでの組み込みはテキストエディタとブラウザで行うのが一般的な分担です（当サイトの整理）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・料金：Photoshop単体は年間プラン（月々払い）3,280円/月、年間払い34,680円/年（いずれも税込・Adobe日本公式、2026年11月29日確認）</li>
              <li>・Figmaとの違い：Figmaはスタータープラン（無料）があり、有料プランは利用者ごとのシートで米ドル建ての価格です</li>
              <li>・書き出し形式：当サイトで同じ画像を変換したところ、風景画像ではWebP・AVIFがJPEGの約5分の1、図形と単色が中心の画面画像ではJPEGがPNGの約8.5倍になりました（Photoshopでの結果ではありません）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、Webデザインの制作工程のうちPhotoshopが担う作業と、Figmaとの役割の違いを整理し、Adobeの日本公式サイトに記載された税込料金を比較します。あわせて、MDN（Mozilla）とweb.dev（Google）の画像形式の解説を確認し、当サイトのPCで同じ画像をJPEG・PNG・WebP・AVIFに変換してファイルサイズを比べました。Webデザイナーという職業の定義や検定の合格率は<Link href="/knowledge/web-designer/" className="text-blue-600 hover:underline">Webデザイナーとは</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["Adobe「Photoshopのプランと価格」「Adobe Photoshop」", "Adobe「WebPファイル」", "Figma「料金プラン」", "MDN「画像ファイルの種類と形式ガイド」", "web.dev「Learn Images: AVIF」", "インターネットスキル認定普及協会「令和8年度 第3回 ウェブデザイン技能検定 3級 試験要項」"]}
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

        <section id="role" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Webデザインの工程でPhotoshopが担う作業</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Adobeは、Photoshopについて「プロ仕様のフォント、ベクターシェイプ、アートボード、スマートオブジェクト、ライブラリを活用して、ビジュアルアセット、モックアップ、グラフィックを作成できます」と紹介しています。この記載と、画像形式の解説をもとに、Webデザインの工程ごとにPhotoshopが担う範囲を当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>工程</th>
                  <th className={th}>主な作業</th>
                  <th className={th}>Photoshopの関わり</th>
                  <th className={th}>補足</th>
                </tr>
              </thead>
              <tbody>
                {roleRows.map((r) => (
                  <tr key={r.step}>
                    <td className={td}>{r.step}</td>
                    <td className={td}>{r.work}</td>
                    <td className={td}>{r.ps}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Adobe「Adobe Photoshop」製品ページ、Adobe「WebPファイル」（2026年11月29日確認）。工程の分け方と「Photoshopの関わり」の列は当サイトによる整理で、職場の体制によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Photoshopが中心になるのは、写真やイラストなどのビットマップ画像を扱う工程です。ページのレイアウトそのものをPhotoshopで作る方法（カンプ）もありますが、ページ数が多いサイトや複数の担当者で進める案件では、画面設計を共同編集できるツールで行い、Photoshopは画像素材の作成と書き出しに使う分担が考えられます。工程全体の流れと、Webデザイナーの担当範囲は<Link href="/knowledge/web-designer/" className="text-blue-600 hover:underline">Webデザイナーとは</Link>の「仕事内容」の節で、公開までの手順は<Link href="/knowledge/website-howto/" className="text-blue-600 hover:underline">Webサイトの作り方</Link>でご説明しています。
          </p>
        </section>

        <section id="figma" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Figmaとの役割の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PhotoshopとFigmaを、両社の公式サイトの記載から比較しました。用途の行は当サイトの整理で、それ以外は各社の公式ページの記載によります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>Photoshop（Adobe）</th>
                  <th className={th}>Figma</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.ps}</td>
                    <td className={td}>{r.fig}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Adobe「Photoshopのプランと価格」「Adobe Photoshop」、Figma「料金プラン」（日本語ページ、2026年11月29日確認）。Figmaの価格は日本語ページでも「米ドルでの価格」として表示されており、税込・税抜の表記はありません。プロフェッショナルプランは「毎月」「年間」の切り替えがあり、上記は年間が選択された初期表示の値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Figmaの料金ページでは、有料プランの利用者が、追加のシートを購入せずに他の人にファイルの閲覧やコメントを許可できると説明されています。依頼者やエンジニアとの確認を同じファイル上で行える点が、1人で画像を仕上げる作業に強いPhotoshopとの大きな違いです。Figmaのスキルを転職でどう示すかは<Link href="/skill/figma/" className="text-blue-600 hover:underline">Figmaスキルの転職ガイド</Link>で、画面設計・体験設計を担う職種は<Link href="/knowledge/uiux/" className="text-blue-600 hover:underline">UI/UXエンジニアへの転身ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="price" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Photoshopの料金（Adobe公式・税込）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Adobeの日本公式サイト「Photoshopのプランと価格」に掲載されている、Photoshopを含むプランは次のとおりです。価格はすべて税込で表示されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>プラン</th>
                  <th className={`${th} text-right`}>月額（税込）</th>
                  <th className={th}>支払い方法</th>
                  <th className={th}>年額（税込）</th>
                  <th className={th}>ストレージ</th>
                  <th className={th}>含まれるもの・条件</th>
                </tr>
              </thead>
              <tbody>
                {priceRows.map((r) => (
                  <tr key={r.plan}>
                    <td className={td}>{r.plan}</td>
                    <td className={`${td} text-right`}>{r.price}</td>
                    <td className={td}>{r.pay}</td>
                    <td className={td}>{r.annual}</td>
                    <td className={td}>{r.storage}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Adobe「Photoshopのプランと価格」（https://www.adobe.com/jp/products/photoshop/plans.html、2026年11月29日確認）。同ページには、年間契約なしの月額プランの価格は記載されていませんでした。Creative Cloud Proの特別価格は「新規サブスクライバー限定」で、利用条件が適用されると記載されています。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">1年目の支払総額（当サイト算出）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>プラン・支払い方法</th>
                  <th className={`${th} text-right`}>1年目の合計（税込）</th>
                  <th className={th}>算出方法</th>
                </tr>
              </thead>
              <tbody>
                {yearCostRows.map((r) => (
                  <tr key={r.plan}>
                    <td className={td}>{r.plan}</td>
                    <td className={`${td} text-right`}>{r.first}</td>
                    <td className={td}>{r.calc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">算出方法：上表の公式価格をもとに当サイトで計算しました。キャンペーン価格や解約時の扱いは含めていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Photoshopだけを使う場合は単体プランが最も安く、年間払いを選ぶと月々払いより4,680円安くなります。IllustratorやPremiere Proなども使う場合はCreative Cloud Proが選択肢になります。無料体験は、Photoshop単体とCreative Cloud Proが7日間、グループ版が14日間と表示されており、無料体験の終了後は自動的に有料のメンバーシップに移行すると記載されています。価格は改定されることがあるため、申し込み時に公式ページでご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、Photoshopの必要システム構成（対応OS・メモリなど）はAdobeのヘルプページ（https://helpx.adobe.com/jp/photoshop/system-requirements.html）で公開されていますが、当サイトの確認時点（2026年11月29日）ではページを取得できなかったため、本記事には数値を掲載していません。購入前に同ページでご確認ください。
          </p>
        </section>

        <section id="format" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Web用の画像形式と書き出し</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MDN（Mozilla）の「画像ファイルの種類と形式ガイド」は、Webで一般的に使われる画像形式の特徴を次のように説明しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>形式</th>
                  <th className={th}>MDNの説明（要約）</th>
                  <th className={th}>透明度</th>
                  <th className={th}>対応ブラウザ（MDNの記載）</th>
                </tr>
              </thead>
              <tbody>
                {formatRows.map((r) => (
                  <tr key={r.fmt}>
                    <td className={td}>{r.fmt}</td>
                    <td className={td}>{r.use}</td>
                    <td className={td}>{r.alpha}</td>
                    <td className={td}>{r.support}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：MDN「画像ファイルの種類と形式ガイド」（日本語版、2026年5月7日最終更新、2026年11月29日確認）。要約は当サイトによるものです。AVIFの「JPEGより約50％小さい」は、MDNが例として示している値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            GoogleのWeb開発者向けサイトweb.devは、AVIFについて、ChromeとOperaが2020年、Firefoxが2021年、Safariが2022年から対応した比較的新しい形式であると説明しています。MDNも、AVIFを使う場合は、より対応状況のよい形式への代替を&lt;picture&gt;要素で用意するべきとしています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            Photoshopでの書き出しについて、AdobeはWebPファイルの解説ページで「Photoshopで画像を作成または編集し、「別名で保存」をクリック」し、「画像形式」メニューでWebPを選ぶ手順を案内しています。同じページでは、可逆圧縮のWebPはPNGより最大26％、非可逆圧縮のWebPは同等のJPEGより25〜34％小さくなると説明されています。AVIFの書き出しへの対応状況は、当サイトでAdobeの公式資料を確認できなかったため、本記事では扱っていません。
          </p>
        </section>

        <section id="test" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">同じ画像を4形式に変換したファイルサイズ（当サイト実測）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            画像の内容によって適した形式が変わることを確かめるため、性質の異なる2枚の画像を当サイトのPCでJPEG・WebP・AVIFに変換し、ファイルサイズを比べました。<strong>Photoshopは使用しておらず、Photoshopで書き出した場合の結果ではありません。</strong>
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>風景画像：macOSに付属する壁紙（Sonoma.heic）をsipsで幅1600ピクセルに縮小し、1600×900ピクセルに切り抜いてPNGで保存したもの。グラデーションが多い画像です</li>
            <li>画面画像：当サイトがPython（Pillow）で作成した1600×900ピクセルのPNG。ヘッダー、見出し・本文を模した帯、ボタン、カード3枚など、単色の図形で構成しています</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>画像</th>
                  <th className={th}>形式（設定）</th>
                  <th className={th}>変換に使ったツール</th>
                  <th className={`${th} text-right`}>ファイルサイズ（バイト）</th>
                  <th className={`${th} text-right`}>変換前のPNGとの比</th>
                </tr>
              </thead>
              <tbody>
                {testRows.map((r) => (
                  <tr key={`${r.img}-${r.fmt}`}>
                    <td className={td}>{r.img}</td>
                    <td className={td}>{r.fmt}</td>
                    <td className={td}>{r.tool}</td>
                    <td className={`${td} text-right`}>{r.size}</td>
                    <td className={`${td} text-right`}>{r.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 mt-3">{testLog}</pre>
          <p className="text-xs text-slate-500 mt-2">2026年11月29日に当サイトのPC（macOS 26.5.2、sips-316、cwebp 1.6.0）で実行した結果です。品質の数値は変換ツールごとに意味が異なるため、同じ「80」でも画質が同じとは限りません。画質の評価（見た目の比較）は行っていません。風景画像の元データ（HEIC）はすでに非可逆圧縮されたものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            風景画像では、WebP（19,028バイト）とAVIF（18,106バイト）がJPEG（91,119バイト）の約5分の1でした。一方、単色の図形が中心の画面画像では、JPEGが75,876バイトとなり、変換前のPNG（8,938バイト）の約8.5倍に増えました。この画像で最も小さかったのは可逆圧縮のWebP（1,772バイト）です。MDNがPNGを「元画像をより正確に再現したい場合」に適した形式としているとおり、色数の少ない図やボタンの画像をJPEGで書き出すと、画質だけでなくファイルサイズの面でも不利になる場合があります。今回は2枚だけの比較のため、目安としてご覧ください。
          </p>
        </section>

        <section id="exam" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国家検定・求人での扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国家検定のウェブデザイン技能検定3級（令和8年度第3回）の試験要項では、学科試験の「ウェブビジュアルデザイン」の範囲に「画像(イメージ) データの種類と加工、利用」が含まれ、実技試験の範囲にも「画像の利用」があります。一方、実技試験の受検用PC環境（予定）に記載されたアプリケーションは、Windows 11の場合「OS標準インストールのアクセサリ、サクラエディタ、TeraPad、Sublime Text」で、PhotoshopなどのグラフィックソフトやFigmaは含まれていません。受検者は指定されたソフトウェア以外を利用できないと定められています。
          </p>
          <p className="text-xs text-slate-500 mb-4">出典：インターネットスキル認定普及協会「令和8年度 第3回 ウェブデザイン技能検定 3級 試験要項」学科試験科目及びその範囲［5］、実技試験科目及びその範囲、受検用PC環境（予定）（PDFの13〜15ページ・17ページ、2026年11月29日確認）。</p>
          <p className="text-slate-600 leading-relaxed">
            このため、検定では画像形式の知識と、HTML・CSSで画像を正しく使う力が問われ、特定のグラフィックソフトの操作は求められていないと読み取れます（当サイトの解釈です）。実務では、写真素材の補正やバナー制作でPhotoshopの利用経験を求める求人もあるため、転職活動では「どの工程で、どの作業にPhotoshopを使ったか」を職務経歴書に書き分けると伝わりやすくなります。制作物の見せ方は<Link href="/knowledge/portfolio/" className="text-blue-600 hover:underline">ポートフォリオの作り方</Link>で、デザインからコードを書く職種への転職は<Link href="/career/designer-to-frontend/" className="text-blue-600 hover:underline">Webデザイナーからフロントエンドエンジニアへの転職</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種・ツールの詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事はWebデザインでのPhotoshopの役割と、料金・画像形式に絞ってご説明しました。近いテーマは次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>職業の定義・検定の合格率・年収：<Link href="/knowledge/web-designer/" className="text-blue-600 hover:underline">Webデザイナーとは</Link></li>
            <li>画面設計ツールのスキル：<Link href="/skill/figma/" className="text-blue-600 hover:underline">Figmaスキルの転職ガイド</Link></li>
            <li>画面設計・体験設計への転身：<Link href="/knowledge/uiux/" className="text-blue-600 hover:underline">UI/UXエンジニアへの転身ガイド</Link></li>
            <li>サイトを公開する手順：<Link href="/knowledge/website-howto/" className="text-blue-600 hover:underline">Webサイトの作り方</Link></li>
            <li>コードを書く職種への転職：<Link href="/career/designer-to-frontend/" className="text-blue-600 hover:underline">Webデザイナーからフロントエンドエンジニアへの転職</Link>・<Link href="/skill/frontend/" className="text-blue-600 hover:underline">フロントエンドエンジニア転職ガイド</Link></li>
            <li>制作の進行管理を担う職種：<Link href="/knowledge/web-director/" className="text-blue-600 hover:underline">Webディレクターとは</Link></li>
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
            <li>Adobe「Photoshopのプランと価格」：https://www.adobe.com/jp/products/photoshop/plans.html</li>
            <li>Adobe「Adobe Photoshop」：https://www.adobe.com/jp/products/photoshop.html</li>
            <li>Adobe「WebPファイル」：https://www.adobe.com/jp/creativecloud/file-types/image/raster/webp-file.html</li>
            <li>Adobe「Photoshop の必要システム構成」（当サイトの確認時点では取得できず）：https://helpx.adobe.com/jp/photoshop/system-requirements.html</li>
            <li>Figma「料金プラン」：https://www.figma.com/ja-jp/pricing/</li>
            <li>MDN「画像ファイルの種類と形式ガイド」：https://developer.mozilla.org/ja/docs/Web/Media/Guides/Formats/Image_types</li>
            <li>web.dev「Learn Images: AVIF」：https://web.dev/learn/images/avif</li>
            <li>インターネットスキル認定普及協会「令和8年度 第3回 ウェブデザイン技能検定 3級 試験要項」：https://www.webdesign.gr.jp/img/2026/09/R08-3-3.pdf</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Webデザイナーとは", href: "/knowledge/web-designer/" },
              { name: "Figmaスキルの転職ガイド", href: "/skill/figma/" },
              { name: "UI/UXエンジニアへの転身ガイド", href: "/knowledge/uiux/" },
              { name: "Webサイトの作り方", href: "/knowledge/website-howto/" },
              { name: "Webデザイナーからフロントエンドエンジニアへの転職", href: "/career/designer-to-frontend/" },
              { name: "ポートフォリオの作り方", href: "/knowledge/portfolio/" },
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
