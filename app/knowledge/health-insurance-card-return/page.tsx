import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "保険証の返却は郵送でよいか｜退職時の資格確認書の返し方・期限・送料を健康保険法施行規則と公式案内で確認【2026年】";
const DESCRIPTION =
  "退職時の保険証・資格確認書の返却を、健康保険法施行規則第51条（改正前後の対照表）と協会けんぽ・厚生労働省の案内で確認しました。返却期限、郵送する場合の方法別の送料・追跡・補償の比較（当サイト算出）、紛失時やマイナ保険証の場合もご説明します。";
const URL = "/knowledge/health-insurance-card-return/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "what", label: "返却が必要なもの・不要なもの（2025年12月2日以降）" },
  { id: "law", label: "健康保険法施行規則第51条の内容と改正前後の対照表" },
  { id: "deadline", label: "返却の期限と、使えなくなる日" },
  { id: "mail", label: "郵送で返す場合の方法別比較（当サイト算出）" },
  { id: "lost", label: "紛失した場合・返し忘れた場合" },
  { id: "myna", label: "マイナ保険証の場合と、任意継続の場合" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職したら、従来の健康保険証（カード）も会社に返す必要がありますか？",
    a: "厚生労働省は、従来の健康保険証の有効期限は2025年12月1日で終了したと案内しています。協会けんぽの石川支部・埼玉支部・徳島支部は、2025年12月2日以降の退職では従来の健康保険証の返却（回収）は不要とし、個人情報に注意してご自身で破棄するよう案内しています（2026年12月3日確認）。健康保険組合に加入している場合や、勤務先が独自に回収している場合もあるため、勤務先の案内に従ってください。",
  },
  {
    q: "資格確認書はいつまでに返せばよいですか？",
    a: "健康保険法施行規則第51条第4項は、被保険者（任意継続被保険者を除く）は資格を喪失したとき、5日以内に資格確認書を事業主に提出しなければならないと定めています。事業主は同条第1項により、遅滞なく資格確認書を回収して保険者に返納することとされています。資格確認書を使えるのは退職日までで、退職日の翌日以降は使えません（協会けんぽの案内）。",
  },
  {
    q: "資格確認書は郵送で返してもよいですか？",
    a: "健康保険法施行規則には、被保険者が事業主に資格確認書を提出する方法（手渡し・郵送など）の定めはありません。郵送で返すかどうか、送付先や送料の負担は勤務先によって異なるため、勤務先の案内に従ってください。郵送する場合、当サイトでは差し出した記録と配達状況を確認できる特定記録郵便、簡易書留、レターパックのいずれかをおすすめしています（料金は本文の比較表をご覧ください）。",
  },
  {
    q: "資格確認書をなくしてしまった場合はどうすればよいですか？",
    a: "協会けんぽ徳島支部は、紛失等で保険証・資格確認書を回収できない場合、事業主が「回収不能届」を提出する必要があると案内しています。まず勤務先に紛失した旨を伝えてください。なお、健康保険法施行規則第49条第4項は、再交付を受けた後に失った資格確認書を発見したときは、直ちに保険者に返納しなければならないと定めています。",
  },
  {
    q: "マイナ保険証を使っている場合、退職時に何か返すものはありますか？",
    a: "マイナンバーカードそのものは返却しません。厚生労働省のよくある質問では、健康保険証利用登録が完了していれば、転職や退職に伴う再度の登録は必要ないとされています。マイナ保険証の利用者に交付される「資格情報のお知らせ」について、協会けんぽ徳島支部・石川支部は返却不要とし、ご自身で破棄するよう案内しています。資格確認書の交付を受けている場合は、有効期限内のものを勤務先に返却します。",
  },
];

const compareRows = [
  ["改正前（2024年8月30日施行版）", "被保険者証の返納", "被保険者証", "5日以内（被保険者→事業主）", "遅滞なく回収・返納（事業主→保険者）"],
  ["現行（2026年10月28日施行版）", "資格確認書の返納", "資格確認書（交付を受けている被保険者に限る）", "5日以内（被保険者→事業主）", "遅滞なく回収・返納（事業主→保険者）"],
];

const mailRows = [
  { way: "定形郵便物（普通郵便）", fee: "110円", basis: "50g以内の定形郵便物 110円", track: "なし", deliver: "郵便受け", comp: "なし" },
  { way: "定形郵便物＋特定記録", fee: "320円", basis: "110円＋特定記録 210円", track: "あり（引受けを記録・配達状況をWebで確認）", deliver: "郵便受け（受領印なし）", comp: "なし（損害賠償は行わない）" },
  { way: "定形郵便物＋簡易書留", fee: "460円", basis: "110円＋簡易書留 350円", track: "あり（引受けと配達を記録）", deliver: "対面（受領印または署名）", comp: "原則5万円までの実損額" },
  { way: "定形郵便物＋一般書留", fee: "590円", basis: "110円＋一般書留 480円（損害要償額10万円まで）", track: "あり（送達過程を記録）", deliver: "対面（受領印または署名）", comp: "申し出た損害要償額の範囲内の実損額（申し出がない場合10万円）" },
  { way: "レターパックライト", fee: "430円", basis: "全国一律", track: "あり（引受情報とお届け完了情報）", deliver: "郵便受け", comp: "なし（損害賠償はいたしかねる）" },
  { way: "レターパックプラス", fee: "600円", basis: "全国一律", track: "あり（引受情報とお届け完了情報）", deliver: "対面（受領印または署名）", comp: "なし（損害賠償はいたしかねる）" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";
const ext = "text-blue-600 hover:underline";

export default function HealthInsuranceCardReturnPage() {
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
          { name: "保険証・資格確認書の返却" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          保険証の返却は郵送でよいか｜退職時の資格確認書の返し方・期限・送料を健康保険法施行規則と公式案内で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】退職時に保険証を返す必要があるか・郵送でよいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>2025年12月2日以降の退職では、返却の対象は有効期限内の「資格確認書」です。健康保険法施行規則第51条第4項により、資格を喪失したときは5日以内に事業主へ提出することとされています。従来の健康保険証（カード）は、協会けんぽの支部の案内では返却不要（ご自身で破棄）とされています。郵送でよいかどうかは規則に定めがなく、勤務先の案内に従います。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・資格確認書を使えるのは退職日までです。退職日の翌日以降に使うと、保険者が負担した医療費（総医療費の7〜9割）の返還を求められます（協会けんぽの案内）</li>
              <li>・郵送する場合、日本郵便の公式料金から当サイトで算出すると、定形郵便物に特定記録を付けて320円、簡易書留を付けて460円、レターパックライトは430円です</li>
              <li>・マイナ保険証（マイナンバーカード）は返却しません。「資格情報のお知らせ」も協会けんぽの支部の案内では返却不要です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職や退職の際、健康保険の証を会社へ返す必要があるか、遠方に引っ越した後に郵送で返してよいかは、よくある疑問です。2024年12月2日に健康保険証の新規発行が終了し、2025年12月1日に従来の健康保険証の有効期限が終了したことで、返却の対象も変わりました。本記事では、e-Gov法令APIで取得した健康保険法施行規則の現行版と改正前の版の条文、厚生労働省と全国健康保険協会（協会けんぽ）の案内、日本郵便の公式料金をもとに、返却の義務・期限・郵送の方法・紛失時の扱いを整理しました。条文の対照表と郵送方法の比較表は、当サイトで作成したものです。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は条文と公式の案内に書かれている内容を紹介するもので、個別の事案についての法的な判断を示すものではありません。返却の方法・送付先・期限の運用は勤務先によって異なるため、勤務先の案内に従ってください。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={["e-Gov法令検索 健康保険法施行規則（現行版・改正前の版）", "厚生労働省 マイナ保険証・資格確認方法のページ", "全国健康保険協会 各支部の案内", "日本郵便 料金・オプションサービスのページ"]}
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

        <section id="what" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">返却が必要なもの・不要なもの（2025年12月2日以降）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、従来の健康保険証は2024年12月2日以降新たに発行されなくなり、有効期限は2025年12月1日で終了したと案内しています。医療機関・薬局では、マイナ保険証を持っている人は「マイナ保険証」、持っていない人は「資格確認書」を提示する仕組みです。資格確認書は、マイナンバーカードの健康保険証利用登録をしていない人などに、本人の申請によらず無償で保険者から交付されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職時の扱いについて、協会けんぽの支部が公表している案内を整理すると、次のとおりです（2026年12月3日確認）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>手元にあるもの</th>
                  <th className={th}>退職時の扱い（協会けんぽの支部の案内）</th>
                  <th className={th}>案内している支部</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className={td}>有効期限内の資格確認書（扶養家族の分を含む）</td><td className={td}>勤務先へ返却</td><td className={td}>石川・埼玉</td></tr>
                <tr><td className={td}>従来の健康保険証（カード）</td><td className={td}>返却不要。個人情報に注意してご自身で破棄</td><td className={td}>石川・埼玉・徳島</td></tr>
                <tr><td className={td}>有効期限が切れた資格確認書</td><td className={td}>返却不要。ご自身で破棄</td><td className={td}>石川・徳島</td></tr>
                <tr><td className={td}>資格情報のお知らせ</td><td className={td}>返却不要。ご自身で破棄</td><td className={td}>石川・徳島</td></tr>
                <tr><td className={td}>マイナンバーカード（マイナ保険証）</td><td className={td}>返却しない（転職・退職に伴う再登録も不要）</td><td className={td}>厚生労働省のよくある質問</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：協会けんぽ石川支部「健康保険証等の返却について（令和7年12月2日より）」、埼玉支部「退職後の資格確認書の取り扱いについて」、徳島支部「退職等による保険証の返却・回収について」、厚生労働省「マイナンバーカードの健康保険証利用についてよくある質問」Q8。表の整理は当サイトによるものです（2026年12月3日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            上の表は協会けんぽの案内です。健康保険組合に加入している場合は、組合と勤務先の案内をご確認ください。勤務先が従来の健康保険証の回収を続けている場合もあり、その場合は勤務先の指示に従います。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">健康保険法施行規則第51条の内容と改正前後の対照表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            返却の根拠は、健康保険法施行規則（大正15年内務省令第36号）第51条です。e-Gov法令APIで取得した現行版（2026年10月28日施行、令和8年厚生労働省令第151号による改正後）の見出しは「資格確認書の返納」で、主な定めは次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>第1項：事業主は、被保険者（資格確認書の交付を受けているものに限る）が資格を喪失したときなどは、遅滞なく資格確認書を回収して保険者に返納しなければならない</li>
            <li>第2項：任意継続被保険者は、5日以内に保険者に返納しなければならない</li>
            <li>第3項：資格喪失の場合に事業主が返納する資格確認書は、やむを得ない場合を除き、資格喪失届に添えなければならない。この場合、その理由を資格喪失届に付記しなければならない</li>
            <li>第4項：被保険者（任意継続被保険者を除く）は、資格を喪失したときなどは、5日以内に資格確認書を事業主に提出しなければならない</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じAPIで2024年8月30日施行の版（2024年12月2日の改正の前）を取得し、第51条を比べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>版</th>
                  <th className={th}>条の見出し</th>
                  <th className={th}>返却の対象</th>
                  <th className={th}>被保険者の期限（第4項）</th>
                  <th className={th}>事業主の義務（第1項）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r, i) => (
                  <tr key={r[0]} className={i === 1 ? "bg-petrol-soft font-medium" : ""}>
                    {r.map((c, j) => (
                      <td key={j} className={td}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令API 健康保険法施行規則 第51条（版ID 215M10000008036_20240830_506M60000100119 と 215M10000008036_20261028_508M60000100151）。対照表は当サイトが両版の条文を比べて作成したものです（2026年12月3日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            当サイトで両版を比べた結果、第51条の違いは返却の対象が「被保険者証」から「資格確認書」に置き換わった点と、第1項第1号に「資格確認書の交付を受けているものに限る」が加わった点でした。5日以内という被保険者の期限、事業主の「遅滞なく」回収・返納する義務、資格喪失届に添える定めは、改正前と同じ文言です。なお、2027年8月1日施行予定の版（同APIで未施行として掲載）の第51条も、現行版と同じ文言でした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            従来の被保険者証の経過措置は、令和6年厚生労働省令第119号の附則第2条に定められています。施行日（2024年12月2日）の時点で交付を受けていた被保険者証は、従来の規定で効力を有するとされた間（施行日から1年を超える場合は1年間）、医療機関等で療養を受ける場合について「なお従前の例による」とされています。
          </p>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">返却の期限と、使えなくなる日</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽ大阪支部・宮城支部の案内では、会社に勤めている本人（被保険者）の保険証・資格確認書が使えなくなるのは「退職日の翌日」以降です。宮城支部は、3月20日に退職した場合は3月21日以降、在職時の保険資格では受診できないという例を示しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時点</th>
                  <th className={th}>内容</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>退職日まで</td><td className={td}>在職時の資格確認書を使える</td><td className={td}>協会けんぽ石川支部・埼玉支部</td></tr>
                <tr><td className={td}>退職日の翌日</td><td className={td}>資格を喪失し、在職時の資格確認書は使えない</td><td className={td}>協会けんぽ大阪支部・宮城支部</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className={td}>資格喪失から5日以内</td><td className={td}>被保険者が資格確認書を事業主に提出する</td><td className={td}>健康保険法施行規則第51条第4項</td></tr>
                <tr><td className={td}>遅滞なく</td><td className={td}>事業主が回収した資格確認書を資格喪失届に添えて返納する</td><td className={td}>同条第1項・第3項</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトが条文と協会けんぽの案内を時系列に整理したものです。協会けんぽの場合、事業主は資格喪失届を日本年金機構に提出し、回収した資格確認書を添付します（石川支部・徳島支部の案内）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            埼玉支部は、資格確認書にはICチップや磁気データ等が組み込まれていないため、医療機関等では資格確認書が有効かどうかを判断できず、無効な資格確認書で受診した場合でも医療費が協会けんぽに請求されてしまうと説明しています。誤って使用した場合は、協会けんぽが負担した医療費（総医療費の7〜9割）を後日返還することになり、退職後に国民健康保険などに加入していても協会けんぽに返還しなければならないとされています（宮城支部・埼玉支部）。
          </p>
        </section>

        <section id="mail" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">郵送で返す場合の方法別比較（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法施行規則第51条には、被保険者が事業主に資格確認書を提出する方法の定めはありません。最終出社日に手渡しする、退職後に郵送するなど、方法は勤務先の案内によります。郵送で返すよう指示された場合に備えて、日本郵便の公式ページに掲載された料金から、方法別の送料を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>送り方</th>
                  <th className={th}>送料（当サイト算出）</th>
                  <th className={th}>内訳</th>
                  <th className={th}>追跡</th>
                  <th className={th}>届け方</th>
                  <th className={th}>補償</th>
                </tr>
              </thead>
              <tbody>
                {mailRows.map((r) => (
                  <tr key={r.way}>
                    <td className={td}>{r.way}</td>
                    <td className={tdr}>{r.fee}</td>
                    <td className={td}>{r.basis}</td>
                    <td className={td}>{r.track}</td>
                    <td className={td}>{r.deliver}</td>
                    <td className={td}>{r.comp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：日本郵便「第一種郵便物 手紙・封書」（定形郵便物 50g以内 110円、レターパックライト 430円、レターパックプラス 600円）、「特定記録」（郵便物 +210円）、「書留」（簡易書留 +350円・損害要償額5万円まで、一般書留 +480円・損害要償額10万円まで）、「レターパック」（追跡・補償）。2026年12月3日に各ページで確認しました。合計額は当サイトが基本料金とオプション料金を足したもので、定形郵便物の条件（長さ14〜23.5cm、幅9〜12cm、厚さ1cmまで、重さ50gまで）に収まる場合の金額です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            資格確認書には、氏名や被保険者等記号・番号、保険者番号などが記載されています（健康保険法施行規則第47条第3項）。当サイトでは、差し出した記録と配達状況を後から確認できる方法（特定記録、簡易書留、レターパック）で送ることをおすすめしています。上の表のとおり、特定記録とレターパックは損害賠償の対象外で、補償があるのは書留です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            郵送する際は、勤務先の指定する送付先・担当者を確認し、氏名、退職日、返却する資格確認書の枚数（扶養家族の分を含む）を書いた送付状を同封すると、受け取った側が照合しやすくなります（当サイトの整理）。送料の負担や返信用封筒の有無も、勤務先によって異なります。
          </p>
        </section>

        <section id="lost" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">紛失した場合・返し忘れた場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            協会けんぽ徳島支部は、紛失等で保険証・資格確認書を回収できない場合は、事業主が「回収不能届」を提出する必要があると案内しています。資格確認書をなくした場合は、まず勤務先に伝えて指示を受けてください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            健康保険法施行規則第49条は在職中の再交付の規定で、資格確認書を破り、汚し、または失ったときは再交付を申請できるとしています（第1項）。再交付を受けた後に失った資格確認書を発見したときは、直ちに保険者に返納しなければならず（第4項）、この返納は任意継続被保険者である場合を除き、事業主を経由して行うものとされています（第5項）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            退職後に有効期限内の資格確認書が見つかった場合について、石川支部は、事業所が年金機構への届出後に回収したときは速やかに協会けんぽ石川支部へ送るよう事業所に案内しています。見つけた時点で元の勤務先に連絡し、送付先を確認してください。
          </p>
        </section>

        <section id="myna" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">マイナ保険証の場合と、任意継続の場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のよくある質問（Q8）では、マイナンバーカードの健康保険証利用登録が完了している場合、転職や退職、引越し等に伴う再度の登録は必要ないとされています。ただし、新たに加入した保険者への異動届等の手続は必要で、新しい資格情報の反映が完了するまでには一定の期間を要するとされています。協会けんぽ宮城支部は、日本年金機構が資格取得届等を受理してから2〜5営業日程度でマイナ保険証に情報が反映されると案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じく宮城支部は、新しい資格情報が反映されたマイナ保険証または新しい資格確認書を持たない状態で受診する場合は、その旨を医療機関に伝えるよう案内しています。状況によっては一度医療費を10割負担し、後から払戻しを受ける場合があるとされています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            退職後に任意継続被保険者になった人は、手続の相手が事業主ではなく保険者になります。健康保険法施行規則第51条第2項は、任意継続被保険者が資格確認書を返納すべき場合は5日以内に保険者に返納するとしています。任意継続と国民健康保険のどちらを選ぶかは、<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">退職後の健康保険の選び方（任意継続と国保の比較）</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職後の健康保険・年金・失業給付の期限：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>任意継続と国民健康保険の比べ方：<Link href="/knowledge/health-insurance/" className="text-blue-600 hover:underline">健康保険の任意継続と国保の比較</Link></li>
            <li>退職の申し出から最終出社日までの進め方：<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link></li>
            <li>転職先に提出する書類と入社前の手続き：<Link href="/knowledge/pre-onboarding/" className="text-blue-600 hover:underline">入社前の準備チェックリスト</Link></li>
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
            <li>e-Gov法令検索「健康保険法施行規則」（第47条・第49条・第51条、令和6年厚生労働省令第119号附則第2条）：<a href="https://laws.e-gov.go.jp/law/215M10000008036" target="_blank" rel="noopener noreferrer" className={ext}>https://laws.e-gov.go.jp/law/215M10000008036</a></li>
            <li>e-Gov法令API 健康保険法施行規則 改正履歴（現行版・2024年8月30日施行版・2027年8月1日施行予定版）：<a href="https://laws.e-gov.go.jp/api/2/law_revisions/215M10000008036" target="_blank" rel="noopener noreferrer" className={ext}>https://laws.e-gov.go.jp/api/2/law_revisions/215M10000008036</a></li>
            <li>厚生労働省「マイナンバーカードの健康保険証利用（マイナ保険証）について」：<a href="https://www.mhlw.go.jp/stf/newpage_08277.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/stf/newpage_08277.html</a></li>
            <li>厚生労働省「資格確認方法について」：<a href="https://www.mhlw.go.jp/stf/newpage_50657.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/stf/newpage_50657.html</a></li>
            <li>厚生労働省「マイナンバーカードの健康保険証利用についてよくある質問」：<a href="https://www.mhlw.go.jp/stf/newpage_40406.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.mhlw.go.jp/stf/newpage_40406.html</a></li>
            <li>協会けんぽ石川支部「健康保険証等の返却について（令和7年12月2日より）」：<a href="https://www.kyoukaikenpo.or.jp/shibu/ishikawa/public_relations/010/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.kyoukaikenpo.or.jp/shibu/ishikawa/public_relations/010/index.html</a></li>
            <li>協会けんぽ埼玉支部「《退職》退職後の資格確認書の取り扱いについて」：<a href="https://www.kyoukaikenpo.or.jp/shibu/saitama/public_relations/018/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.kyoukaikenpo.or.jp/shibu/saitama/public_relations/018/index.html</a></li>
            <li>協会けんぽ徳島支部「退職等による保険証の返却・回収について」：<a href="https://www.kyoukaikenpo.or.jp/shibu/tokushima/public_relations/003/008/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.kyoukaikenpo.or.jp/shibu/tokushima/public_relations/003/008/index.html</a></li>
            <li>協会けんぽ大阪支部「【会社を退職される方へ】保険証・資格確認書はいつから使えなくなるの？」：<a href="https://www.kyoukaikenpo.or.jp/shibu/osaka/cat080/5512-82449/" target="_blank" rel="noopener noreferrer" className={ext}>https://www.kyoukaikenpo.or.jp/shibu/osaka/cat080/5512-82449/</a></li>
            <li>協会けんぽ宮城支部「《就職、退職》マイナ保険証や資格確認書の使用について」：<a href="https://www.kyoukaikenpo.or.jp/shibu/miyagi/public_relations/019/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.kyoukaikenpo.or.jp/shibu/miyagi/public_relations/019/index.html</a></li>
            <li>日本郵便「第一種郵便物 手紙・封書」：<a href="https://www.post.japanpost.jp/service/standard/one_size.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.post.japanpost.jp/service/standard/one_size.html</a></li>
            <li>日本郵便「特定記録」：<a href="https://www.post.japanpost.jp/service/send/domestic/option/tokutei-kiroku/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.post.japanpost.jp/service/send/domestic/option/tokutei-kiroku/index.html</a></li>
            <li>日本郵便「書留」：<a href="https://www.post.japanpost.jp/service/send/domestic/option/kakitome/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.post.japanpost.jp/service/send/domestic/option/kakitome/index.html</a></li>
            <li>日本郵便「レターパック」：<a href="https://www.post.japanpost.jp/service/send/domestic/mail/letterpack/index.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.post.japanpost.jp/service/send/domestic/mail/letterpack/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職後の手続き", href: "/knowledge/after-resignation-procedures/" },
              { name: "健康保険の任意継続と国保の比較", href: "/knowledge/health-insurance/" },
              { name: "円満退職の交渉術", href: "/knowledge/smooth-resignation/" },
              { name: "入社前の準備チェックリスト", href: "/knowledge/pre-onboarding/" },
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
