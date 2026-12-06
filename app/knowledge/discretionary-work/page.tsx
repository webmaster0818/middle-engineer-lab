import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "裁量労働制とは｜専門業務型・企画業務型の違いと2024年改正の本人同意、フレックス・固定残業代との比較【2026年】";
const DESCRIPTION =
  "裁量労働制は、実際の労働時間にかかわらず労使で定めた時間働いたものとみなす制度です。労働基準法38条の3・38条の4、専門業務型20業務のうちIT関連の3業務、2024年4月からの本人同意、深夜・休日の割増、フレックス・固定残業代との違いを公的資料で整理しています。";
const URL = "/knowledge/discretionary-work/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "裁量労働制の定義（労働基準法の条文）" },
  { id: "types", label: "専門業務型と企画業務型の違い" },
  { id: "jobs", label: "専門業務型の対象20業務とIT関連の業務" },
  { id: "kaisei", label: "2024年4月施行の改正点" },
  { id: "wage", label: "みなし労働時間と割増賃金（深夜・休日）" },
  { id: "compare", label: "裁量労働制・フレックス・固定残業代・通常の労働時間制の比較" },
  { id: "stats", label: "裁量労働制を採用している企業・適用労働者の割合" },
  { id: "check", label: "エンジニアが求人票・労働条件通知書で確認する点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "裁量労働制とは何ですか？",
    a: "業務の遂行の方法や時間配分を大幅に労働者の裁量に委ねる必要がある業務について、実際の労働時間にかかわらず、労使協定または労使委員会の決議で定めた時間を労働したものとみなす制度です。労働基準法第38条の3（専門業務型）と第38条の4（企画業務型）に定められています。対象は法令で定められた業務に限られ、どの職種にも適用できるものではありません。",
  },
  {
    q: "システムエンジニアやプログラマーは裁量労働制の対象になりますか？",
    a: "労働基準法施行規則第24条の2の2第2項第2号の「情報処理システムの分析又は設計の業務」は専門業務型の対象です。一方、厚生労働省の「専門業務型裁量労働制の解説」では、プログラムの設計又は作成を行うプログラマーは含まれないとされています。職種名ではなく実際の業務内容で判断されるため、肩書がSEであっても、上司の具体的な指示のもとで業務や時間配分が決められている場合は対象になりません。",
  },
  {
    q: "裁量労働制では残業代は出ないのですか？",
    a: "実際の労働時間にかかわらず「みなし労働時間」で計算されるため、日々の残業時間に応じた残業代は原則として発生しません。ただし、みなし労働時間が法定労働時間（1日8時間）を超える場合はその部分に割増賃金が必要です。また、深夜（午後10時から午前5時）と休日の労働は、みなし労働時間ではなく実際に働いた時間に応じて割増賃金を支払う必要があると厚生労働省の解説に記載されています。",
  },
  {
    q: "2024年4月の改正で何が変わりましたか？",
    a: "令和6年4月1日から、専門業務型でも労働者本人の同意を得ることが必要になり、同意しなかった労働者への不利益な取扱いの禁止、同意の撤回の手続を労使協定で定めることが求められるようになりました。対象業務には、銀行または証券会社における顧客のM&Aに関する調査・分析と考案・助言の業務（いわゆるM&Aアドバイザーの業務）が加わりました。企画業務型では、同意の撤回の手続や、賃金・評価制度を変更する場合の労使委員会への説明などが決議事項に加わっています。",
  },
  {
    q: "一度同意した裁量労働制をやめることはできますか？",
    a: "できます。2024年4月以降、労使協定（専門業務型）または労使委員会の決議（企画業務型）で同意の撤回の手続を定めることが必要になりました。厚生労働省のQ&Aでは、同意の撤回を認めない旨を定めることはできないとされています。また、同意の撤回を理由として配置や処遇で不利益に取り扱うことはできないとされています。手続の窓口や方法は勤務先の労使協定・就業規則でご確認ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 厚生労働省「専門業務型裁量労働制について」（R5.11）に掲載の対象業務20件。it は当サイトの判定（業務の文言に「情報処理システム」または「ソフトウェア」を含むもの）
const jobs: { no: number; name: string; it: boolean }[] = [
  { no: 1, name: "新商品・新技術の研究開発、人文科学・自然科学に関する研究の業務", it: false },
  { no: 2, name: "情報処理システムの分析又は設計の業務", it: true },
  { no: 3, name: "新聞・出版の事業における記事の取材・編集の業務、放送番組の制作のための取材・編集の業務", it: false },
  { no: 4, name: "衣服、室内装飾、工業製品、広告等の新たなデザインの考案の業務", it: false },
  { no: 5, name: "放送番組、映画等の制作の事業におけるプロデューサー又はディレクターの業務", it: false },
  { no: 6, name: "広告、宣伝等における商品等の内容、特長等に係る文章の案の考案の業務（いわゆるコピーライター）", it: false },
  { no: 7, name: "事業運営において情報処理システムを活用するための問題点の把握又は活用方法の考案・助言の業務（いわゆるシステムコンサルタント）", it: true },
  { no: 8, name: "建築物内における照明器具、家具等の配置に関する考案、表現又は助言の業務（いわゆるインテリアコーディネーター）", it: false },
  { no: 9, name: "ゲーム用ソフトウェアの創作の業務", it: true },
  { no: 10, name: "有価証券市場における相場等の動向や有価証券の価値等の分析、評価、投資に関する助言の業務（いわゆる証券アナリスト）", it: false },
  { no: 11, name: "金融工学等の知識を用いて行う金融商品の開発の業務", it: false },
  { no: 12, name: "大学における教授研究の業務（主として研究に従事するものに限る）", it: false },
  { no: 13, name: "銀行又は証券会社における顧客の合併及び買収に関する調査・分析と考案・助言の業務（いわゆるM&Aアドバイザー、2024年4月追加）", it: false },
  { no: 14, name: "公認会計士の業務", it: false },
  { no: 15, name: "弁護士の業務", it: false },
  { no: 16, name: "建築士（一級建築士、二級建築士及び木造建築士）の業務", it: false },
  { no: 17, name: "不動産鑑定士の業務", it: false },
  { no: 18, name: "弁理士の業務", it: false },
  { no: 19, name: "税理士の業務", it: false },
  { no: 20, name: "中小企業診断士の業務", it: false },
];

const compareRows: { label: string; v: string[] }[] = [
  {
    label: "根拠となる規定",
    v: ["労働基準法 第38条の3（専門業務型）・第38条の4（企画業務型）", "労働基準法 第32条の3", "法律上の制度名ではなく賃金の払い方（労働基準法 第37条の割増賃金を定額で前払いする方式）", "労働基準法 第32条（1日8時間・週40時間）"],
  },
  {
    label: "労働時間の数え方",
    v: ["実際の時間にかかわらず、労使で定めた「みなし労働時間」働いたものとみなす", "実際に働いた時間を数える。清算期間（3か月以内）を平均して週40時間以内であれば、日・週の上限を超えて働くことができる", "実際に働いた時間を数える（労働時間制度とは別の話）", "実際に働いた時間を数える"],
  },
  {
    label: "始業・終業の時刻",
    v: ["時間配分の決定は労働者の裁量に委ねられ、使用者は具体的な指示をしない", "労働者が決める（コアタイムを設ける場合あり）", "勤務先の労働時間制度による", "就業規則で決まっている"],
  },
  {
    label: "時間外の割増賃金",
    v: ["みなし労働時間のうち1日8時間を超える部分に必要。日々の実労働時間による増減はない", "清算期間の総枠（平均週40時間）を超えた時間に必要", "定めた時間数を超えた分は追加で支給が必要", "1日8時間・週40時間を超えた時間に必要"],
  },
  {
    label: "深夜（22時〜5時）・休日の割増",
    v: ["実際に働いた時間に応じて必要", "必要", "必要", "必要"],
  },
  {
    label: "対象となる人",
    v: ["法令で定めた業務に就く人のみ（専門業務型は20業務）。2024年4月から専門業務型でも本人の同意が必要", "就業規則と労使協定で定めた範囲の人", "制限はない", "制限はない"],
  },
  {
    label: "求人票での主な確認点",
    v: ["制度の種類と「●時間働いたものとみなす」時間数", "清算期間、コアタイムの有無", "基本給、何時間分でいくらか、超過分の追加支給の有無", "所定労働時間、時間外労働の月平均"],
  },
];

export default function DiscretionaryWorkPage() {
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
          { name: "裁量労働制とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          裁量労働制とは｜専門業務型・企画業務型の違いと2024年改正の本人同意、フレックス・固定残業代との比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月7日 | 公式資料の確認日: 2026年12月7日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】裁量労働制とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>裁量労働制は、仕事の進め方や時間配分を労働者の裁量に委ねる必要がある業務について、実際の労働時間にかかわらず、労使であらかじめ定めた時間（みなし労働時間）を働いたものとみなす制度です。労働基準法第38条の3（専門業務型）と第38条の4（企画業務型）に定められています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・専門業務型の対象は法令で定めた20業務に限られます。IT関連では「情報処理システムの分析又は設計」「システムコンサルタント」「ゲーム用ソフトウェアの創作」の3業務が含まれ、プログラマーは対象外とされています（厚生労働省の解説）</li>
              <li>・2024年4月1日から、専門業務型でも本人の同意が必要になり、同意の撤回の手続も定めることになりました</li>
              <li>・みなし労働時間が1日8時間を超える部分と、深夜・休日に実際に働いた時間には割増賃金が必要です。「裁量労働制だから残業代は一切出ない」わけではありません</li>
              <li>・厚生労働省の令和7年就労条件総合調査では、専門業務型の適用を受ける労働者は1.1％、企画業務型は0.3％でした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          30〜40代のエンジニアが転職先を比べる際、求人票に「裁量労働制」と書かれていることがあります。月給が高く見えても、労働時間の数え方や割増賃金の扱いが通常の労働時間制とは異なるため、制度の中身を理解したうえで条件を比べることが大切です。本記事では、労働基準法と同法施行規則の条文（e-Gov法令検索で確認）、厚生労働省の解説資料・Q&A、就労条件総合調査をもとに、裁量労働制の仕組みを整理しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          当サイトでは独自の整理として、専門業務型の対象20業務のうちIT関連の業務を一定の基準で数えた結果と、裁量労働制・フレックスタイム制・固定残業代・通常の労働時間制の比較表を掲載しています。個別の契約が適法かどうかの判断は、勤務先の労使協定や実態によって異なるため、最寄りの労働基準監督署などでご確認ください。
        </p>

        <DataNote
          surveyedAt="2026年12月7日"
          sources={[
            "労働基準法（e-Gov法令検索）",
            "労働基準法施行規則（e-Gov法令検索）",
            "厚生労働省 裁量労働制の概要",
            "厚生労働省 専門業務型裁量労働制の解説",
            "厚生労働省 令和5年改正労働基準法施行規則等に係る裁量労働制に関するQ&A",
            "厚生労働省 令和7年就労条件総合調査",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">裁量労働制の定義（労働基準法の条文）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第32条は、休憩時間を除き1週間について40時間、1日について8時間を超えて労働させてはならないと定めています。裁量労働制は、この労働時間の算定について「みなし」を認める制度です。条文の該当部分は次のとおりです（e-Gov法令検索で2026年12月7日に確認した現行の条文から抜粋）。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 text-sm text-slate-700 leading-7">
            <p className="font-bold mb-1">労働基準法 第38条の3第1項（専門業務型）</p>
            <p className="mb-3">「使用者が、当該事業場に、労働者の過半数で組織する労働組合があるときはその労働組合、労働者の過半数で組織する労働組合がないときは労働者の過半数を代表する者との書面による協定により、次に掲げる事項を定めた場合において、労働者を第一号に掲げる業務に就かせたときは、当該労働者は、厚生労働省令で定めるところにより、第二号に掲げる時間労働したものとみなす。」</p>
            <p className="font-bold mb-1">労働基準法 第38条の4第1項第1号（企画業務型の対象業務）</p>
            <p>「事業の運営に関する事項についての企画、立案、調査及び分析の業務であつて、当該業務の性質上これを適切に遂行するにはその遂行の方法を大幅に労働者の裁量に委ねる必要があるため、当該業務の遂行の手段及び時間配分の決定等に関し使用者が具体的な指示をしないこととする業務」</p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            専門業務型の協定で定める事項は、対象業務、労働時間として算定される時間（みなし労働時間）、使用者が業務の遂行の手段や時間配分について具体的な指示をしないこと、健康・福祉を確保するための措置、苦情処理の措置、その他省令で定める事項です（第38条の3第1項各号）。なお、同法施行規則第24条の2の2第1項により、みなしの対象は「労働時間に関する規定の適用に係る労働時間の算定」に限られます。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">専門業務型と企画業務型の違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>専門業務型（第38条の3）</th>
                  <th className={th}>企画業務型（第38条の4）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>対象業務</td><td className={td}>省令・告示で定めた20業務</td><td className={td}>事業の運営に関する企画・立案・調査・分析の業務で、厚生労働省のパンフレットに示された4要件をすべて満たすもの</td></tr>
                <tr><td className={td}>導入の手続</td><td className={td}>過半数労働組合または過半数代表者との労使協定を締結し、労働基準監督署に届け出る</td><td className={td}>労使委員会を設置し、委員の5分の4以上の多数で決議し、労働基準監督署に届け出る</td></tr>
                <tr><td className={td}>本人の同意</td><td className={td}>2024年4月1日から必要（施行規則第24条の2の2第3項第1号）</td><td className={td}>改正前から必要（法第38条の4第1項第6号）</td></tr>
                <tr><td className={td}>同意の撤回の手続</td><td className={td}>2024年4月1日から労使協定で定める</td><td className={td}>2024年4月1日から決議で定める</td></tr>
                <tr><td className={td}>運用中の主な義務</td><td className={td}>健康・福祉確保措置、苦情処理措置、労働者ごとの記録の保存</td><td className={td}>左記に加え、労使委員会を6か月以内ごとに1回以上開催、労働基準監督署への定期報告（初回は6か月以内、その後1年以内ごとに1回）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は、労働基準法・同法施行規則の条文と、厚生労働省のパンフレット「専門業務型裁量労働制について」「企画業務型裁量労働制について」の記載を当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            労働者ごとの記録（労働時間の状況、健康・福祉確保措置と苦情処理措置の実施状況、同意とその撤回）の保存期間は、施行規則第24条の2の2の2では協定の有効期間中と満了後5年間とされていますが、同規則附則第71条により当分の間は3年間と読み替えられています。厚生労働省のパンフレットでも3年間と記載されています。
          </p>
        </section>

        <section id="jobs" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">専門業務型の対象20業務とIT関連の業務</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門業務型の対象業務は、労働基準法施行規則第24条の2の2第2項の5業務（第1号〜第5号）と、同項第6号にもとづき厚生労働大臣が指定する業務を合わせた20業務です。厚生労働省のパンフレット「専門業務型裁量労働制について」に掲載された20業務を、当サイトで一覧にしました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>当サイトの数え方</strong>：パンフレットに記載された各業務の文言に「情報処理システム」または「ソフトウェア」という語を含むものを「IT関連」として数えました。その結果、20業務のうちIT関連は3業務（第2・7・9番）でした。第1番の研究開発の業務にはIT分野の研究開発も含まれ得ますが、文言にこれらの語を含まないため数えていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={thr}>番号</th>
                  <th className={th}>対象業務</th>
                  <th className={th}>IT関連（当サイト判定）</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.no} className={j.it ? "bg-petrol-soft font-medium" : ""}>
                    <td className={tdr}>{j.no}</td>
                    <td className={td}>{j.name}</td>
                    <td className={td}>{j.it ? "該当" : "－"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">業務の名称は厚生労働省「専門業務型裁量労働制について」（R5.11）の記載を当サイトが一部省略して掲載しています。正確な文言は出典をご確認ください。第1〜5番は施行規則第24条の2の2第2項第1〜5号と同じ内容です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">IT関連3業務の範囲（厚生労働省の解説より）</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-2">
            <li><strong>情報処理システムの分析又は設計の業務（第2番）</strong>：ニーズの把握やユーザーの業務分析にもとづく最適な業務処理方法の決定と機種の選定、入出力設計・処理手順の設計などアプリケーション・システムの設計、システム稼働後の評価・問題点の発見・改善などの業務とされています。<strong>プログラムの設計又は作成を行うプログラマーは含まれません</strong>と明記されています。</li>
            <li><strong>システムコンサルタントの業務（第7番）</strong>：情報処理システムを活用するための問題点の把握と、活用方法の考案・助言の業務です。専ら時間配分を顧客の都合に合わせざるを得ない相談業務は含まれず、アプリケーションの設計・開発やデータベースの設計・構築の業務は第2番に含まれるとされています。</li>
            <li><strong>ゲーム用ソフトウェアの創作の業務（第9番）</strong>：シナリオ作製（全体構想）、映像制作、音響制作などが含まれます。専ら他人の具体的指示にもとづく裁量権のないプログラミングなどを行う人は含まれません。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ解説では、プロジェクトチームで開発を行う場合に、チーフの管理のもとで業務の遂行や時間配分が行われている人は対象にならないこと、対象業務と対象外の業務を混在して行う場合は、対象外の業務が短時間でも予定されていれば適用できないことも示されています。職種名ではなく、実際の業務内容と裁量の有無で判断される点に注意が必要です。
          </p>
        </section>

        <section id="kaisei" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2024年4月施行の改正点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「裁量労働制の概要」ページによると、令和5年厚生労働省令第39号と令和5年厚生労働省告示第115号が令和6年（2024年）4月1日から施行・適用されました。パンフレットでは、すでに協定・決議をしている場合も改めて協定・決議をし直す必要があるとされています。主な変更点は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>変更点</th>
                  <th className={th}>対象</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>本人の同意</td><td className={td}>専門業務型</td><td className={td}>本人の同意を得ること、同意しなかった労働者に解雇その他不利益な取扱いをしないことを労使協定で定める</td></tr>
                <tr><td className={td}>同意の撤回の手続</td><td className={td}>専門業務型・企画業務型</td><td className={td}>撤回の申出先・方法などの手続を協定・決議で定める。撤回を認めない旨は定められない（厚生労働省Q&A 1-3）</td></tr>
                <tr><td className={td}>対象業務の追加</td><td className={td}>専門業務型</td><td className={td}>銀行または証券会社における顧客のM&Aに関する調査・分析と考案・助言の業務（いわゆるM&Aアドバイザー）を追加し、20業務に</td></tr>
                <tr><td className={td}>健康・福祉確保措置</td><td className={td}>専門業務型・企画業務型</td><td className={td}>勤務間インターバル、深夜業の回数制限、一定時間を超えた場合の適用解除などから選んで実施することが適切とされた</td></tr>
                <tr><td className={td}>賃金・評価制度の変更時の説明</td><td className={td}>企画業務型</td><td className={td}>対象労働者の評価制度・賃金制度を変更する場合に、労使委員会に変更内容を説明することを決議で定める</td></tr>
                <tr><td className={td}>記録の保存</td><td className={td}>専門業務型・企画業務型</td><td className={td}>同意とその撤回を、労働者ごとの記録の対象に加える</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">厚生労働省のパンフレット・解説・Q&Aと、労働基準法施行規則第24条の2の2・第24条の2の3の条文を当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            また、厚生労働省のQ&A（1-2）では、同意した場合に適用される評価制度・賃金制度や、同意しなかった場合の配置・処遇について、同意に先立って誤った説明を行ったことなどにより適切に判断できないまま同意に至った場合は、自由な意思にもとづく同意とは認められないと考えられるとしています。同じQ&A（1-1）では、使用者が説明すべき「制度の概要」にはみなし労働時間が含まれるとされています。
          </p>
        </section>

        <section id="wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">みなし労働時間と割増賃金（深夜・休日）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「専門業務型裁量労働制の解説」では、裁量労働制の扱いを次のように説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>実際の労働時間と関係なく、労使協定で定めた時間労働したものとみなす効果が発生します</li>
            <li>法定労働時間を超えてみなし労働時間を設定する場合は36協定の締結が必要で、法定労働時間を超える部分には割増賃金の支払いが必要です</li>
            <li>休日労働（第35条）と深夜労働（第37条）の規定は適用され、みなし労働時間ではなく実際に働いた時間に応じて割増賃金を支払う必要があります</li>
            <li>休憩（第34条）や年次有給休暇（第39条）の規定も適用されます</li>
            <li>みなし労働時間は対象業務の内容や賃金・評価制度を考慮して適切な水準とし、手当の支給や基本給の引上げなど相応の処遇を確保することが必要です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            割増率の最低限度は、時間外労働が2割5分、休日労働が3割5分です（労働基準法第37条第1項の政令）。深夜（午後10時から午前5時）の労働は2割5分以上です（同条第4項）。時間外労働が1か月60時間を超えた部分は5割以上とされています（同条第1項ただし書）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">当サイトの計算例：みなし労働時間ごとの割増対象時間</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            上記の規定にもとづき、1か月の所定労働日数を20日とした場合に、割増賃金の対象となる時間を当サイトで計算しました。法定休日の労働や深夜の労働はないものとしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ケース</th>
                  <th className={thr}>実際の労働時間（1日）</th>
                  <th className={thr}>労働時間として扱われる時間（1日）</th>
                  <th className={thr}>時間外割増の対象（月20日）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>裁量労働制・みなし8時間</td><td className={tdr}>11時間</td><td className={tdr}>8時間</td><td className={tdr}>0時間</td></tr>
                <tr><td className={td}>裁量労働制・みなし8時間</td><td className={tdr}>6時間</td><td className={tdr}>8時間</td><td className={tdr}>0時間</td></tr>
                <tr><td className={td}>裁量労働制・みなし9時間</td><td className={tdr}>実際の時間に関係なし</td><td className={tdr}>9時間</td><td className={tdr}>20時間</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>通常の労働時間制（所定8時間）</td><td className={tdr}>11時間</td><td className={tdr}>11時間</td><td className={tdr}>60時間</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト算出（2026年12月7日）。時間外割増の対象は「1日の労働時間として扱われる時間－8時間」×20日で計算しています。週40時間の上限や60時間超の割増率は考慮していません。深夜・休日に実際に働いた時間は、いずれのケースでも別に割増の対象になります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            このように、裁量労働制では実際の労働時間が長くなっても、深夜・休日を除き賃金は増えません。厚生労働省の解説でも、所定労働時間相当働いても明らかに処理できない分量の業務を与えながら相応の処遇を確保しないことは不適当とされています。業務量に対してみなし労働時間と処遇が見合っているかを確認することが大切です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">裁量労働制・フレックス・固定残業代・通常の労働時間制の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票では、裁量労働制、フレックスタイム制、固定残業代が混同されることがあります。固定残業代は労働時間制度ではなく賃金の払い方であり、フレックスタイム制や通常の労働時間制と組み合わせて使われることもあります。当サイトで、労働基準法の条文と厚生労働省の資料をもとに4つを比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>裁量労働制</th>
                  <th className={th}>フレックスタイム制</th>
                  <th className={th}>固定残業代</th>
                  <th className={th}>通常の労働時間制</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label}>
                    <td className={`${td} font-medium`}>{r.label}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={td}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。フレックスタイム制の清算期間は労働基準法第32条の3第1項第2号、固定残業代の記載事項は厚生労働省リーフレット（2024年4月施行 改正職業安定法施行規則）の記載例によります。清算期間が1か月を超える場合は、1か月ごとに平均週50時間を超えないことも条件です（同条第2項）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            フレックスタイム制の詳しい確認点は<Link href="/purpose/flextime/" className="text-blue-600 hover:underline">フレックスタイム制のエンジニア求人の見極め方</Link>でご説明しています。固定残業代の求人票の読み方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>をご覧ください。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">裁量労働制を採用している企業・適用労働者の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の令和7年就労条件総合調査（常用労働者30人以上の民営企業が対象、令和7年1月1日現在、有効回答3,820社）の結果です。2026年12月7日時点で厚生労働省のページで確認できた最新の調査年です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業規模</th>
                  <th className={thr}>専門業務型がある企業</th>
                  <th className={thr}>企画業務型がある企業</th>
                  <th className={thr}>専門業務型の適用労働者</th>
                  <th className={thr}>企画業務型の適用労働者</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>調査計（令和7年）</td><td className={tdr}>2.1％</td><td className={tdr}>1.0％</td><td className={tdr}>1.1％</td><td className={tdr}>0.3％</td></tr>
                <tr><td className={td}>1,000人以上</td><td className={tdr}>8.7％</td><td className={tdr}>5.0％</td><td className={tdr}>1.6％</td><td className={tdr}>0.4％</td></tr>
                <tr><td className={td}>300〜999人</td><td className={tdr}>4.4％</td><td className={tdr}>1.6％</td><td className={tdr}>0.9％</td><td className={tdr}>0.1％</td></tr>
                <tr><td className={td}>100〜299人</td><td className={tdr}>2.7％</td><td className={tdr}>1.2％</td><td className={tdr}>0.8％</td><td className={tdr}>0.4％</td></tr>
                <tr><td className={td}>30〜99人</td><td className={tdr}>1.4％</td><td className={tdr}>0.7％</td><td className={tdr}>0.8％</td><td className={tdr}>0.1％</td></tr>
                <tr><td className={td}>調査計（令和6年）</td><td className={tdr}>2.2％</td><td className={tdr}>1.0％</td><td className={tdr}>1.4％</td><td className={tdr}>0.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年就労条件総合調査 結果の概況」第10表（みなし労働時間制の有無、種類別企業割合）・第11表（種類別適用労働者割合）。企業割合は複数回答です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ調査で、フレックスタイム制がある企業は8.3％、適用を受ける労働者は11.1％でした（第8表・第9表）。裁量労働制はフレックスタイム制と比べて採用している企業・適用労働者ともに少なく、規模の大きい企業ほど採用している割合が高い傾向です。なお、この概況では産業別の内訳は示されていないため、IT業界に限った割合は本記事では掲載していません。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアが求人票・労働条件通知書で確認する点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のリーフレット（2024年4月施行 改正職業安定法施行規則）では、裁量労働制を採用している場合、求人票の時間外労働の欄に「企画業務型裁量労働制により、●時間働いたものとみなされます。」のような記載が必要とされています。これを踏まえ、当サイトでは次の点の確認をおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1">
            <li>制度の種類（専門業務型か企画業務型か）と、1日のみなし労働時間</li>
            <li>担当する業務が対象業務に当たるか（専門業務型なら20業務のどれか。実装中心の業務やプログラマーとしての業務は対象外とされています）</li>
            <li>みなし労働時間が8時間を超える場合、その分の割増賃金が月給に含まれているか、別に支払われるか</li>
            <li>裁量労働制の手当の有無と金額、基本給の額（固定残業代と組み合わせて記載されていないか）</li>
            <li>深夜・休日に働いた場合の割増賃金の扱いと、事前の許可が必要か</li>
            <li>本人の同意の手続、同意しなかった場合・撤回した場合の配置と処遇</li>
            <li>健康・福祉確保措置の内容（勤務間インターバル、深夜業の回数制限、適用解除の基準など）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            内定後のオファー面談では、適用される労働時間制度を労働条件通知書と照らし合わせて確認できます。質問の仕方は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で聞くこと</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>求人票の明示事項と固定残業代の書き方：<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link></li>
            <li>フレックスタイム制の確認点：<Link href="/purpose/flextime/" className="text-blue-600 hover:underline">フレックスタイム制のエンジニア求人の見極め方</Link></li>
            <li>内定後に労働条件を確認する方法：<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で聞くこと</Link></li>
            <li>残業実態の調べ方：<Link href="/knowledge/work-life-balance/" className="text-blue-600 hover:underline">ワークライフバランス重視のIT転職</Link></li>
            <li>IT業界の労働時間を公的統計で比べる：<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月7日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「労働基準法」（第32条・第32条の3・第37条・第38条の3・第38条の4）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov法令検索「労働基準法施行規則」（第24条の2の2・第24条の2の2の2・第24条の2の3・附則第71条）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov法令検索「労働基準法第三十七条第一項の時間外及び休日の割増賃金に係る率の最低限度を定める政令」：<a href="https://laws.e-gov.go.jp/law/406CO0000000005" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/406CO0000000005</a></li>
            <li>厚生労働省「裁量労働制の概要」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudouzikan/sairyo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudouzikan/sairyo.html</a></li>
            <li>厚生労働省「専門業務型裁量労働制について」（パンフレット）：<a href="https://www.mhlw.go.jp/content/001164346.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001164346.pdf</a></li>
            <li>厚生労働省「企画業務型裁量労働制について」（パンフレット）：<a href="https://www.mhlw.go.jp/content/001164442.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001164442.pdf</a></li>
            <li>厚生労働省「専門業務型裁量労働制の解説」：<a href="https://www.mhlw.go.jp/content/001236401.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001236401.pdf</a></li>
            <li>厚生労働省「令和5年改正労働基準法施行規則等に係る裁量労働制に関するQ&A」：<a href="https://www.mhlw.go.jp/content/001130424.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001130424.pdf</a></li>
            <li>厚生労働省「2024（令和6）年4月1日施行 改正職業安定法施行規則 募集時などに明示すべき労働条件が追加されます」：<a href="https://www.mhlw.go.jp/content/001114110.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001114110.pdf</a></li>
            <li>厚生労働省「令和7年就労条件総合調査 結果の概況」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/index.html</a>（結果の概要 PDF：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou01.pdf</a>）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "フレックスタイム制のエンジニア求人の見極め方", href: "/purpose/flextime/" },
              { name: "オファー面談で聞くこと", href: "/knowledge/offer-meeting/" },
              { name: "IT業界はブラックか", href: "/knowledge/it-industry-working-conditions/" },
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
