import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "UIとUXの違いとは？公的資料の定義・比較表・具体例で解説【2026年】";
const DESCRIPTION =
  "UIは人とシステムの接点、UXは利用を通じて生じる認識や評価を指します。違いをIPA・デジタル庁などの公的資料の定義と比較表、具体例で整理し、ユーザビリティやCXとの関係、評価方法、担当する職種、IPAの資料での使われ方の当サイト集計も掲載しています。";
const URL = "/knowledge/ui-ux-difference/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "comparison", label: "UIとUXの違い（比較表）" },
  { id: "definition", label: "公的資料・専門機関による定義" },
  { id: "example", label: "具体例で見るUIとUXの違い" },
  { id: "related", label: "ユーザビリティ・アクセシビリティ・CXとの関係" },
  { id: "evaluation", label: "UIとUXの評価方法の違い" },
  { id: "count", label: "IPAの資料でのUIとUXの使われ方（当サイト集計）" },
  { id: "job", label: "担当する職種とエンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2 align-top";

const comparison = [
  { item: "正式名称", ui: "User Interface（ユーザーインタフェース）", ux: "User Experience（ユーザーエクスペリエンス）" },
  { item: "指すもの", ui: "人とシステムの接点", ux: "製品・システム・サービスの利用によって生じる人の認識や反応、総合的な評価" },
  { item: "どこにあるか", ui: "製品・システムの側（画面、ボタン、音声など）", ux: "利用者の側（使った人が感じ、評価すること）" },
  { item: "範囲", ui: "操作する画面や入力手段", ux: "画面に加え、扱う情報の内容、処理の結果、サポートなど利用全体" },
  { item: "設計の対象", ui: "情報の配置、外観、動き、入力の補助", ux: "利用者の行動、行動に至る経緯・思考・感情を踏まえた体験の流れ" },
  { item: "主な確かめ方", ui: "専門家による評価、基準への適合の測定", ux: "利用者へのインタビューやアンケート、利用状況の分析" },
];

const definitions = [
  {
    term: "UI",
    source: "IPA「ITパスポート試験」シラバス Ver.1.6.5",
    text: "ヒューマンインタフェースとは「人とシステムの接点となるインタフェース」であり、様々な手法がある",
  },
  {
    term: "UX",
    source: "ISO 9241-210（IPA「SEC journal」Vol.10 No.5の日本語訳）",
    text: "「製品、システム、サービスの利用の結果もたらされる人間の認識と反応」",
  },
  {
    term: "UX",
    source: "デジタル庁「DS-671.1 ユーザビリティ導入ガイドブック」（2026年6月1日）",
    text: "合理性の観点と、利用が関係する活動全体に対する経験の観点を挙げ、「各観点からの総合的な利用者の評価」と説明",
  },
  {
    term: "UX",
    source: "Nielsen Norman Group「The Definition of User Experience (UX)」",
    text: "企業、そのサービス、製品と利用者との関わりのすべての側面を含む（当サイト訳）",
  },
];

const examples = [
  { scene: "予約する日付を選ぶ", ui: "日付の選択欄を大きくし、選べない日を区別して表示する", ux: "希望の日が埋まっている場合に、別の候補がすぐに分かり予約を終えられる" },
  { scene: "予約を確定する", ui: "確定ボタンとキャンセルボタンを離して配置する", ux: "予約が完了したことが分かり、不安なく当日を迎えられる" },
  { scene: "予約した会議室を使う", ui: "画面に部屋の場所と利用時間を表示する", ux: "部屋が予約どおりに空いており、会議を予定の時刻に始められる" },
];

const related = [
  { term: "ユーザビリティ", mean: "特定のユーザーが特定の目的を達成するために、システムや製品をどれだけ効果的、効率的に、満足して使用できるか", source: "デジタル庁 DS-671.1（JIS Z 8521:2020にもとづく説明）", rel: "UIの使いやすさを示す品質で、UXの一部を占める" },
  { term: "アクセシビリティ", mean: "情報システムを利用できること、またはその到達度。多種多様な利用者にとっての使いやすさ", source: "デジタル庁 DS-671.1", rel: "UIを使える人の範囲に関わり、満たされない場合はUXの前提が失われる" },
  { term: "CX（顧客体験）", mean: "顧客が企業・製品・サービスとの全ての接点で経験する体験", source: "IPA「応用情報技術者試験」シラバス Ver.1.7.2", rel: "購入前後の接客や問い合わせなども含む。同シラバスではCXデザインの用語例にUXが挙げられている" },
];

const evaluations = [
  { method: "ヒューリスティック評価", target: "主にUI", how: "人間工学の原則に基づき、専門家が画面を評価する" },
  { method: "WCAG 2.2への適合の確認", target: "主にUI", how: "コントラスト比や操作対象の大きさなどを、達成基準に照らして確認する" },
  { method: "認知的ウォークスルー", target: "UI（学習のしやすさ）", how: "初めて使う人の視点で、操作の手順ごとに迷わず進めるかを検証する" },
  { method: "ユーザビリティテスト", target: "UIとUXの両方", how: "利用者に操作課題を行ってもらい、つまずく箇所を確認する" },
  { method: "アンケート・インタビュー", target: "主にUX", how: "目的を達成できたか、どのように感じたかを利用者に尋ねる" },
  { method: "アクセス解析・A/Bテスト", target: "UIとUXの両方", how: "実際の利用動向を量的に分析し、改善案どうしの効果を比べる" },
];

const countRows = [
  { doc: "ITパスポート試験 シラバス Ver.1.6.5", both: 0, ux: 2, ui: 0, us: 3 },
  { doc: "基本情報技術者試験 シラバス Ver.1.9.2", both: 2, ux: 10, ui: 1, us: 7 },
  { doc: "応用情報技術者試験 シラバス Ver.1.7.2", both: 2, ux: 16, ui: 3, us: 8 },
  { doc: "システムアーキテクト試験 シラバス Ver.1.5.2", both: 2, ux: 0, ui: 0, us: 0 },
  { doc: "デジタルスキル標準 ver.1.2（2024年）", both: 13, ux: 6, ui: 10, us: 7 },
  { doc: "デジタルスキル標準 ver.2.0（2026年4月）", both: 5, ux: 5, ui: 8, us: 4 },
];

const skillRows = [
  { skill: "顧客・ユーザー/ステークホルダー理解", d: "a", f: "c" },
  { skill: "価値発見・定義", d: "a", f: "c" },
  { skill: "デジタルプロダクト設計（UI設計を含む）", d: "a", f: "b" },
  { skill: "検証（顧客・ユーザー視点）", d: "a", f: "b" },
  { skill: "デザイン制作実務", d: "b", f: "c" },
  { skill: "Webアプリケーション基本技術", d: "b", f: "a" },
  { skill: "フロントエンドシステム開発", d: "b", f: "a" },
  { skill: "コンピュータサイエンス", d: "d", f: "a" },
];

const faqs = [
  {
    q: "UIとUXの違いを簡単に説明すると何ですか？",
    a: "UIは画面やボタンなど、人とシステムの接点を指します。UXは、製品やサービスを利用した結果として利用者に生じる認識や反応、総合的な評価を指します。UIは製品の側にあるもの、UXは利用者の側に生じるものと整理できます。",
  },
  {
    q: "UIがよければUXもよくなりますか？",
    a: "UIはUXに影響しますが、UIだけでUXは決まりません。Nielsen Norman Groupは、映画のレビューサイトを例に、作品を探すUIが完璧でも、データベースに大手の作品しか入っていなければ、小規模な作品の情報を求める利用者のUXは低くなると説明しています（2026年12月26日確認）。",
  },
  {
    q: "UI/UXとUX/UIは意味が違いますか？",
    a: "表記の順序による意味の違いを定めた記載は、本記事で確認した資料にはありませんでした。IPAの資料でも表記は分かれており、デジタルスキル標準 ver.2.0は「UX/UIデザイナー」、システムアーキテクト試験のシラバスは「人間工学（UI/UX を含む）」と記載しています。",
  },
  {
    q: "ユーザビリティとUXは同じ意味ですか？",
    a: "同じではありません。ユーザビリティは、特定のユーザーが特定の目的を達成するために、どれだけ効果的、効率的に、満足して使用できるかを指します。デジタル庁の「DS-671.1 ユーザビリティ導入ガイドブック」では、UXがユーザビリティを超えた概念であることを示す図が掲載されています。",
  },
  {
    q: "UIデザイナーとUXデザイナーは別の職種ですか？",
    a: "企業によって分け方は異なります。IPAの「デジタルスキル標準 ver.2.0」では、UXを切り離して設計した製品・サービスでは提供したい価値を実現できない可能性があるとして、UXデザインとUIデザインを一体の「UX/UIデザイナー」というロールで定義しています。応募の際は、求人票の担当業務で調査・設計・画面制作のどこまでを担うかをご確認ください。",
  },
  {
    q: "エンジニアもUXを理解する必要がありますか？",
    a: "IPAの「デジタルスキル標準 ver.2.0」は、フロントエンドエンジニアの主な業務に「顧客体験価値を向上させるためのソフトウェアを設計・実装する」ことを挙げています。また、基本情報技術者試験のシラバスでは、要件定義や設計の用語例にUXデザインが含まれています。",
  },
];

export default function UiUxDifferenceKnowledgePage() {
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
          { name: "UIとUXの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          UIとUXの違いとは？公的資料の定義・比較表・具体例で解説
        </h1>
        <p className="text-slate-600 text-sm mb-6">最終更新: 2026年12月26日 | 公式情報の確認日: 2026年12月26日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】UIとUXの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>UI（ユーザーインタフェース）は、画面やボタンなど「人とシステムの接点」です。UX（ユーザーエクスペリエンス）は、製品やサービスを利用した結果として「利用者に生じる認識や反応、評価」です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・UIは製品の側にあり、UXは利用者の側に生じます</li>
              <li>・UIはUXを左右する要素の一つですが、情報の内容や処理の結果など、UI以外の要素もUXに影響します</li>
              <li>・UIは基準への適合を測定でき、UXは利用者への調査や利用状況の分析で確かめます</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、IPA（情報処理推進機構）とデジタル庁の公開資料、W3Cの標準などをもとに、UIとUXの違いを整理しています。あわせて、IPAの資料でUIとUXの語がどのように使われているかを集計した結果を掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年12月26日"
          sources={[
            "IPA「デジタルスキル標準」「情報処理技術者試験 シラバス」「SEC journal」",
            "デジタル庁「DS-671.1 ユーザビリティ導入ガイドブック」",
            "W3C「WCAG 2.2」",
            "Nielsen Norman Group",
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

        <section id="comparison" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">UIとUXの違い（比較表）</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>UI</th>
                  <th className={th}>UX</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r.item}>
                    <th scope="row" className={`${td} text-left font-medium whitespace-nowrap`}>{r.item}</th>
                    <td className={td}>{r.ui}</td>
                    <td className={td}>{r.ux}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-2">
            当サイトの整理（2026年12月26日）。「指すもの」は次の節の各資料の定義、「設計の対象」はIPA「デジタルスキル標準 ver.2.0」のUX/UIデザイナーの主な業務を参考にしています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            UIとUXは対立するものではなく、異なる範囲を指す言葉です。IPAの「デジタルスキル標準 ver.2.0」のデザイナー編には、「UXのデザイン」の下に複数の「UIのデザイン」が連なる図が掲載されています。一つの体験が、Webサイト、アプリなど複数の画面から成り立つ関係と読み取れます。
          </p>
        </section>

        <section id="definition" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的資料・専門機関による定義</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用語</th>
                  <th className={th}>資料</th>
                  <th className={th}>説明</th>
                </tr>
              </thead>
              <tbody>
                {definitions.map((r) => (
                  <tr key={r.source}>
                    <td className={td}>{r.term}</td>
                    <td className={td}>{r.source}</td>
                    <td className={td}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-2">
            いずれも2026年12月26日確認。かぎ括弧内は各資料の記載です。ISO 9241-210は規格の原文を閲覧できなかったため、IPAが公開する「SEC journal」（2015年1月）掲載の論文の訳を引用しています。引用した訳は2015年時点のものです。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            定義の書き方は資料によって異なります。前述の「SEC journal」の論文も、UXの定義は「現在も発展段階にある」と述べています。一方で、UXを画面そのものではなく、利用した人の側に生じるものと捉える点は、ISO 9241-210の訳とデジタル庁の説明に共通しています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            デジタル庁のガイドブックは、目覚まし時計のアラームが適切に作動しても実際に起床できるとは限らないという例を挙げ、「ユーザーエクスペリエンスは、それ自体を直接デザインすることはできません」と説明しています。制作側が直接手を加えられるのはUIや機能、情報の内容であり、それらを通じてよいUXにつながる条件を整えるという関係になります。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">具体例で見るUIとUXの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社内の会議室予約システムを想定した例です。違いを説明するために当サイトが作成したもので、実在のサービスの事例ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>場面（例）</th>
                  <th className={th}>UIの工夫</th>
                  <th className={th}>目指すUX</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((r) => (
                  <tr key={r.scene}>
                    <td className={td}>{r.scene}</td>
                    <td className={td}>{r.ui}</td>
                    <td className={td}>{r.ux}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            この例では、画面が見やすくても、予約の情報が実際の利用状況と合っていなければ、会議を予定どおりに始められません。この場合に見直す対象は画面ではなく、予約データの更新方法や運用のルールです。UIの問題とUXの問題を分けて考えると、画面を直すべきか、機能や運用を直すべきかを判断しやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Nielsen Norman Groupも、映画のレビューサイトを例に同様の説明をしています。作品を探すUIが完璧であっても、データベースに大手の映画会社の作品しか入っていなければ、小規模な作品の情報を求める利用者のUXは低くなるという内容です。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ユーザビリティ・アクセシビリティ・CXとの関係</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用語</th>
                  <th className={th}>意味</th>
                  <th className={th}>UI・UXとの関係（当サイトの整理）</th>
                  <th className={th}>意味の出典</th>
                </tr>
              </thead>
              <tbody>
                {related.map((r) => (
                  <tr key={r.term}>
                    <td className={td}>{r.term}</td>
                    <td className={td}>{r.mean}</td>
                    <td className={td}>{r.rel}</td>
                    <td className={td}>{r.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            Nielsen Norman Groupは、ユーザビリティをUIの品質に関する特性と位置付け、UXはそれよりも広い概念であると説明しています（当サイト訳）。デジタル庁のガイドブックは、ユーザビリティとアクセシビリティの間で齟齬が生じる場合は、アクセシビリティを優先して取り組む必要があるとしています。同ガイドブックは行政サービスを対象とした資料ですが、対象とする利用者の範囲を先に決めるという点は、民間のサービスでも参考になります。
          </p>
        </section>

        <section id="evaluation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">UIとUXの評価方法の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            UIは画面があれば専門家の評価や測定で確認できますが、UXは利用した人に関わる情報がなければ確認できません。主な方法を、確かめやすい対象ごとに整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>方法</th>
                  <th className={th}>確かめやすい対象</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                {evaluations.map((r) => (
                  <tr key={r.method}>
                    <td className={td}>{r.method}</td>
                    <td className={td}>{r.target}</td>
                    <td className={td}>{r.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-2">
            方法の内容はデジタル庁「DS-671.1」（2026年6月1日）とW3C「WCAG 2.2」によります。「確かめやすい対象」は当サイトの整理です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            デジタル庁のガイドブックは、ユーザビリティテストについて少なくとも5人以上の利用者に実施することを目標として示しています。先行研究の平均値（1人の被験者が発見できる課題の割合が31％）を用いると、5人で約85％の課題が見つかる計算になるという説明です。ただし、課題の深刻度は考慮されておらず、被験者によるばらつきもあるとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            UXについては、同ガイドブックが、できることを予測・イメージできるか、イメージどおりに操作できるか、やりたかったことが実現できたと利用者自身が評価できるか、個人が尊重され心地よく活動できたと利用者自身が評価できるか、という4つの観点を挙げています。後の2つは利用者自身の評価であり、アクセス解析の数値だけでは分かりません。
          </p>
        </section>

        <section id="count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IPAの資料でのUIとUXの使われ方（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAが公開している情報処理技術者試験等のシラバス13本と、「デジタルスキル標準」の新旧2版について、「UI」「UX」の語が出てくる回数を当サイトで数えました。シラバス13本のうち、いずれかの語が出てきたのは4本でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料</th>
                  <th className={th}>UX/UI・UI/UX（併記）</th>
                  <th className={th}>UX（単独）</th>
                  <th className={th}>UI（単独）</th>
                  <th className={th}>ユーザビリティ</th>
                </tr>
              </thead>
              <tbody>
                {countRows.map((r) => (
                  <tr key={r.doc}>
                    <td className={td}>{r.doc}</td>
                    <td className={td}>{r.both}回</td>
                    <td className={td}>{r.ux}回</td>
                    <td className={td}>{r.ui}回</td>
                    <td className={td}>{r.us}回</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-2">
            IPAの公開PDFからテキストを抽出して当サイトで集計（2026年12月26日）。目次や図の中の文字を含みます。「OOUI」のような略語の一部や「ユーザーインタフェース」の表記はUIの回数に含めていません。シラバスの残り9本はいずれも0回でした（情報処理安全確保支援士試験の追補版は対象外）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            基本情報技術者試験のシラバスでは、UI（単独）は「技術要素」の分野に1回出てきます。一方、UX（単独）の10回の内訳は、「技術要素」が5回、要件定義や設計を扱う「開発技術」が4回、マーケティングを扱う「経営戦略」が1回でした。UIが画面の技術として、UXが要件定義からマーケティングまで複数の工程に関わる考え方として扱われていることが、分野の広がりから読み取れます。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">担当する職種とエンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの「デジタルスキル標準 ver.2.0」は、UXデザインとUIデザインを一体の「UX/UIデザイナー」というロールで定義しています。UXを切り離して設計した製品・サービスでは、バリュープロポジション（提供する価値）を実現できない可能性があるためと説明されています。画面を実装する「フロントエンドエンジニア」と、スキルの重要度を比べると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>スキル項目（抜粋）</th>
                  <th className={th}>UX/UIデザイナー</th>
                  <th className={th}>フロントエンドエンジニア</th>
                </tr>
              </thead>
              <tbody>
                {skillRows.map((r) => (
                  <tr key={r.skill}>
                    <td className={td}>{r.skill}</td>
                    <td className={td}>{r.d}</td>
                    <td className={td}>{r.f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-2">
            出典：IPA「デジタルスキル標準 ver.2.0」（2026年4月）96ページ・121ページから当サイトが抜粋。aは「高い実践力と専門性が必要」、bは「一定の実践力と専門性が必要」、cは「説明可能なレベルで理解が必要」、dは「位置づけや関連性の理解が必要」です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            UX/UIデザイナーは利用者の理解や検証、フロントエンドエンジニアは開発技術の重要度が高くなっています。表の項目のうち、両方のロールでaかbとされているのは「デジタルプロダクト設計」「検証」「Webアプリケーション基本技術」「フロントエンドシステム開発」の4項目です。フロントエンドエンジニアの主な業務には、「顧客体験価値を向上させるためのソフトウェアを設計・実装する」ことや、利用者のフィードバックを踏まえた改善も含まれています。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">職務経歴書や面接での書き分け</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、経験を伝える際に「UI/UXを担当」とまとめず、次のように分けて記載することをおすすめしています。担当した範囲が採用側に伝わりやすくなるためです。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>UIの経験：画面設計、コンポーネントの実装、入力チェック、アクセシビリティ対応など、作った対象と適用した基準</li>
            <li>UXの経験：利用者への調査、課題の特定、ユーザビリティテスト、改善前後の比較など、確かめた方法と結果</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            フロントエンドの経験をもとにデザインの領域へ広げる方法は<Link href="/knowledge/uiux/" className="text-blue-600 hover:underline">UI/UXエンジニアへの転身ガイド</Link>、デザインツールの経験を生かす転職は<Link href="/skill/figma/" className="text-blue-600 hover:underline">Figmaスキルの転職ガイド</Link>、デザイナーから開発職へ移る手順は<Link href="/career/designer-to-frontend/" className="text-blue-600 hover:underline">Webデザイナーからフロントエンドエンジニアへの転職</Link>でご説明しています。画面側とサーバー側の役割の違いは<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link>をご覧ください。
          </p>
        </section>

        <section id="faq" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-slate-200 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-3 bg-slate-50 hover:bg-slate-100 transition-colors font-medium text-sm text-slate-800">
                  <span>Q. {faq.q}</span>
                  <span className="ml-4 text-slate-600 group-open:rotate-180 transition-transform">&#9662;</span>
                </summary>
                <div className="px-5 py-3 text-sm text-slate-600 leading-relaxed">A. {faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section id="sources" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月26日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「デジタルスキル標準 ver.2.0」（2026年4月）：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf</li>
            <li>IPA「デジタルスキル標準 ver.2.0（分冊版：デザイナー編）」：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/sep_dss-p_d.pdf</li>
            <li>IPA「デジタルスキル標準 ver.1.2」：https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver1.2.pdf</li>
            <li>IPA「試験要綱・シラバスなど」（各試験のシラバスの掲載ページ）：https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</li>
            <li>IPA「SEC journal」Vol.10 No.5「ユーザーエクスペリエンスを指向するサービスの開発と運用に向けて」（2015年1月）：https://www.ipa.go.jp/archive/files/000065857.pdf</li>
            <li>デジタル庁「DS-671.1 ユーザビリティ導入ガイドブック」（2026年6月1日）：https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/a39265b7/20260601_introduction_to_usability.pdf</li>
            <li>デジタル庁「デジタル社会推進標準ガイドライン」（掲載ページ）：https://www.digital.go.jp/resources/standard_guidelines</li>
            <li>W3C「Web Content Accessibility Guidelines (WCAG) 2.2」：https://www.w3.org/TR/WCAG22/</li>
            <li>Nielsen Norman Group「The Definition of User Experience (UX)」：https://www.nngroup.com/articles/definition-user-experience/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "UI/UXエンジニアへの転身ガイド", href: "/knowledge/uiux/" },
              { name: "Figmaスキルの転職ガイド", href: "/skill/figma/" },
              { name: "フロントエンドエンジニア転職ガイド", href: "/skill/frontend/" },
              { name: "Webデザイナーからフロントエンドへの転職", href: "/career/designer-to-frontend/" },
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
              { name: "SE用語集", href: "/knowledge/se-glossary/" },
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
