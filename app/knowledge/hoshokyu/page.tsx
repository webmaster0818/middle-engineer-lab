import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "保障給とは｜出来高払制の労働基準法27条・6割の目安と最低賃金との関係を当サイトが計算【2026年】";
const DESCRIPTION =
  "保障給とは、歩合給（出来高払制）で働く人に、成果が少なくても労働時間に応じて一定額の賃金を保障する仕組みです。労働基準法27条と厚生労働省の通達の6割の目安を整理し、令和8年度の最低賃金で下限額を当サイトが計算しました。";
const URL = "/knowledge/hoshokyu/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "保障給の意味と根拠条文（労働基準法第27条）" },
  { id: "amount", label: "保障給はいくら必要か（6割の目安と通達）" },
  { id: "minimum-wage", label: "最低賃金との関係と、6割の目安が下限を決める境目（当サイト算出）" },
  { id: "calc", label: "保障給の有無で月収がどう変わるか（計算例）" },
  { id: "terms", label: "「保障給」「保証給」と関連用語の比較（当サイト調べ）" },
  { id: "jobchange", label: "ITエンジニアの転職で確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "保障給と保証給はどちらが正しい表記ですか？",
    a: "法令上の用語は「保障給」です（労働基準法第27条の見出し「出来高払制の保障給」）。e-Gov の法令検索では「保証給」は0件でした。求人票で「保証給」「最低保証」と書かれている場合は、表記にかかわらず、金額と、労働時間に応じた額かどうかを確認することをおすすめします。",
  },
  {
    q: "保障給はいくら以上と決まっていますか？",
    a: "労働基準法に金額の定めはありません。厚生労働省は通達（昭和22年9月13日発基17号、昭和63年3月14日基発150号）を根拠に、少なくとも平均賃金の6割程度を保障することが妥当としています。また、時間当たりに換算した賃金が最低賃金を下回ることは認められないため、6割の目安と最低賃金の高い方が実際の下限になります。",
  },
  {
    q: "固定給がある歩合給でも保障給は必要ですか？",
    a: "厚生労働省のQ&Aでは、固定給の部分が賃金総額の大半（おおむね6割程度以上）を占める場合は、労働基準法第27条の対象にならないと説明されています。固定給が少なく歩合給の比重が大きい場合は保障給の定めが必要になる目安です。いずれの場合も最低賃金法は適用されます。",
  },
  {
    q: "完全歩合制は違法ですか？",
    a: "完全歩合の雇用契約であっても、労働時間に応じた保障給を定めて支払い、時間当たりの賃金が最低賃金以上であれば、直ちに違法とはいえません。保障給を定めていない場合や、成果がないことを理由に賃金を支払わない場合は、労働基準法第27条や最低賃金法第4条との関係で問題になります。なお、業務委託契約の場合は労働基準法の対象外ですが、実態が雇用と判断されれば適用されます。",
  },
  {
    q: "歩合給にも残業代は出ますか？",
    a: "出ます。歩合給の割増単価は、歩合給の総額を総労働時間で除して算出します（労働基準法施行規則第19条第1項第6号）。厚生労働省のQ&Aでは、100%分は歩合給として支払い済みと考えられるため、時間外労働については0.25の割増分の支払いで足りるのが原則とされています。固定給部分は別に計算します。",
  },
];

export default function HoshokyuPage() {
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
          { name: "保障給" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">保障給とは｜出来高払制の労働基準法27条・6割の目安と最低賃金との関係を当サイトが計算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】保障給とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>保障給とは、歩合給・出来高払制など成果に応じて賃金が決まる働き方で、成果が少ない月でも、働いた時間に応じて一定額の賃金を支払う仕組みです。労働基準法第27条が使用者に義務付けています。法律に金額の定めはありませんが、厚生労働省は通達を根拠に「少なくとも平均賃金の6割程度」を妥当な目安として案内しています。あわせて、時間当たりに換算した賃金が最低賃金を下回ることも認められません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省のQ&Aでは、固定給が賃金総額の大半（おおむね6割程度以上）を占める場合は第27条の対象にならないと説明されています。主に完全歩合や歩合の比重が大きい給与で問題になります</li>
              <li>・東京都（令和8年度の最低賃金1,280円）では、過去の時間当たり賃金が約2,134円未満の方は、6割の目安より最低賃金の方が高い下限になります（当サイト算出）</li>
              <li>・法令上の用語は「保障給」（労働基準法第27条の見出し）です。「保証給」「最低保証」は求人票などで見かける表記で、e-Gov の法令検索では賃金の意味での使用は見つかりませんでした（当サイト調べ）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの転職では、セールスエンジニアや営業を兼ねる職種、成果報酬の比重が大きい求人などで、給与が「固定給＋歩合給（インセンティブ）」の形で示されることがあります。このような給与体系では、成果が少ない月にいくら受け取れるかが、生活設計のうえで重要になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、労働基準法・最低賃金法と各施行規則の現行条文（e-Gov 法令API v2、2026年12月20日時点）、厚生労働省のQ&A・通達、令和8年度の地域別最低賃金を確認し、保障給の考え方と、成果が少ない月の賃金の下限を計算しました。個別の給与体系の適法性は実態によって異なるため、本記事の内容は判断の目安としてご利用ください。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "労働基準法・労働基準法施行規則・最低賃金法・最低賃金法施行規則・職業安定法施行規則（e-Gov 法令API v2、2026年12月20日時点の条文）",
            "厚生労働省 スタートアップ労働条件 事業者向けQ&A（歩合給制）",
            "厚生労働省 令和4年12月23日付け基発1223第3号（自動車運転者の保障給）",
            "厚生労働省 令和8年度 地域別最低賃金 答申状況",
            "e-Gov 法令API v2 キーワード検索（当サイト調べ）",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保障給の意味と根拠条文（労働基準法第27条）</h2>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            労働基準法第27条（出来高払制の保障給）　出来高払制その他の請負制で使用する労働者については、使用者は、労働時間に応じ一定額の賃金の保障をしなければならない。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/chingin/q14.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">事業者向けQ&A</a>は、歩合給制を「売上高や契約成立件数等の一定の成果に対して、定められた金額を支払う賃金制度」とし、「出来高払制」「請負給制」とも呼ばれると説明しています。第27条の趣旨については、使用者が賃金率を不当に低く定めたり、仕事の不出来を理由に賃金を支払わないといった弊害を背景に、労働者の最低限の生活を保障するために設けられたもので、労働者が就業した以上は、成果が少ない場合でも一定の賃金を保障することが使用者に義務付けられているとしています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">第27条の対象になる給与・ならない給与</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じQ&Aは、固定給の部分が賃金総額中の大半（おおむね6割程度以上）を占めている労働者は第27条の対象に該当しないとしています。そのため、保障給が問題になるのは、完全歩合給や、固定給が少なく歩合給の比重が大きい給与体系です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">給与の例（当サイトの例示）</th><th className="border border-slate-200 px-3 py-2 text-left">固定給の割合</th><th className="border border-slate-200 px-3 py-2 text-left">第27条の扱いの目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">固定給30万円のみ（歩合なし）</td><td className="border border-slate-200 px-3 py-2">100%</td><td className="border border-slate-200 px-3 py-2">出来高払制ではないため対象外</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">固定給24万円＋歩合給6万円</td><td className="border border-slate-200 px-3 py-2">80%</td><td className="border border-slate-200 px-3 py-2">固定給がおおむね6割以上のため対象外の目安</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">固定給15万円＋歩合給15万円</td><td className="border border-slate-200 px-3 py-2">50%</td><td className="border border-slate-200 px-3 py-2">対象になる目安。保障給の定めが必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">固定給なし（完全歩合）</td><td className="border border-slate-200 px-3 py-2">0%</td><td className="border border-slate-200 px-3 py-2">対象。保障給の定めが必要</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。固定給の割合は固定給÷賃金総額。「おおむね6割程度以上」の基準は厚生労働省のQ&Aによります。金額は計算のための例示で、特定の企業の給与ではありません。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">保障給を定めない・支払わない場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            第27条に違反した使用者は、第120条により30万円以下の罰金の対象になります。厚生労働省のQ&Aは、実際に保障給を支払わなかった場合だけでなく、保障給を定めていない場合にも法違反が成立すると解されるとし、対象となる歩合給制を導入する場合は、就業規則や労働契約等で保障給を定めておく必要があるとしています。常時10人以上の労働者を使用する事業場では、賃金の決定・計算の方法は就業規則の記載事項です（労働基準法第89条第2号）。
          </p>
        </section>

        <section id="amount" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保障給はいくら必要か（6割の目安と通達）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法には保障給の金額の定めがありません。厚生労働省のQ&Aは、通達（昭和22年9月13日発基17号、昭和63年3月14日基発150号・婦発47号）で「通常の実収賃金と余りへだたらない程度の収入が保障されるように保障給の額を定める」べきとされていることを示し、少なくとも平均賃金の6割程度を保障することが妥当としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、保障給は「労働時間に応じ」た額であることが条文で求められています。月にいくらと固定するだけでなく、働いた時間に連動して保障される仕組みになっているかが確認の要点です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">自動車運転者の通達で示されている具体的な基準</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            業種を限った通達ですが、タクシー・トラック等の自動車運転者については、厚生労働省の通達（令和4年12月23日付け基発1223第3号）で保障給の水準と計算方法が具体的に示されています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            歩合給制度が採用されている場合には、労働時間に応じ、固定的給与と併せて通常の賃金の６割以上の賃金が保障されるよう保障給を定めるものとすること。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省 令和4年12月23日付け基発1223第3号「自動車運転者の労働時間等の改善のための基準の一部改正等について」44ページ。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ通達は、この基準は各人の通常賃金の6割以上を保障する趣旨であって、6割以上の固定的給与を設けなければならないという趣旨ではないとしています。さらに、「一時間当たりの保障給」は、特段の事情のない限り、各人ごとに過去3か月程度の期間に支払われた賃金の総額（時間外・休日労働の手当を含み、臨時の賃金・賞与を除く）をその期間の総労働時間数で除した金額の100分の60以上とすることで差し支えないとしています。本記事の計算では、この時間当たりの考え方を目安として使っています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">労働基準法に出てくる「6割」の比較</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">規定</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">出来高払制の保障給</td><td className="border border-slate-200 px-3 py-2">金額の定めはない。通達を根拠に、少なくとも平均賃金の6割程度が妥当とされる</td><td className="border border-slate-200 px-3 py-2">労働基準法第27条、厚生労働省Q&A</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自動車運転者の保障給</td><td className="border border-slate-200 px-3 py-2">固定的給与と併せて通常の賃金の6割以上（過去3か月程度の時間当たり賃金の60%以上で可）</td><td className="border border-slate-200 px-3 py-2">基発1223第3号</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">休業手当</td><td className="border border-slate-200 px-3 py-2">使用者の責に帰すべき事由による休業で、平均賃金の100分の60以上</td><td className="border border-slate-200 px-3 py-2">労働基準法第26条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">平均賃金の最低保障</td><td className="border border-slate-200 px-3 py-2">出来高払制等の場合、賃金総額÷労働日数の100分の60を下回らない</td><td className="border border-slate-200 px-3 py-2">労働基準法第12条第1項第1号</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。条文は e-Gov 法令API v2 で2026年12月20日時点の現行条文を確認しました。</p>
        </section>

        <section id="minimum-wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">最低賃金との関係と、6割の目安が下限を決める境目（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            歩合給にも最低賃金法が適用されます（最低賃金法第4条）。出来高払制の賃金は、賃金算定期間の歩合給の総額を、その期間に歩合給制で働いた総労働時間数で除して時間額に換算します（最低賃金法施行規則第2条第1項第5号）。固定給と歩合給がある場合、厚生労働省のQ&Aは、次の(A)と(B)の合計を最低賃金額と比べるとしています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>(A) 固定給の1時間当たりの賃金：固定給の額 ÷ 1か月平均所定労働時間</li>
            <li>(B) 歩合給の1時間当たりの賃金：歩合給の額 ÷ その賃金計算期間の総労働時間</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            保障給の6割の目安と最低賃金は、どちらか高い方が実際の下限として働きます。そこで、時間当たりの賃金の6割が最低賃金を上回る境目（最低賃金÷0.6）を、令和8年度の最低賃金で算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">都道府県</th><th className="border border-slate-200 px-3 py-2 text-right">最低賃金（時間額）</th><th className="border border-slate-200 px-3 py-2 text-right">最低賃金×月160時間</th><th className="border border-slate-200 px-3 py-2 text-right">6割が最低賃金を上回る時間当たり賃金</th><th className="border border-slate-200 px-3 py-2 text-right">同・月160時間換算</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">東京都</td><td className="border border-slate-200 px-3 py-2 text-right">1,280円</td><td className="border border-slate-200 px-3 py-2 text-right">204,800円</td><td className="border border-slate-200 px-3 py-2 text-right">2,133円</td><td className="border border-slate-200 px-3 py-2 text-right">341,333円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">神奈川県</td><td className="border border-slate-200 px-3 py-2 text-right">1,279円</td><td className="border border-slate-200 px-3 py-2 text-right">204,640円</td><td className="border border-slate-200 px-3 py-2 text-right">2,132円</td><td className="border border-slate-200 px-3 py-2 text-right">341,067円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大阪府</td><td className="border border-slate-200 px-3 py-2 text-right">1,231円</td><td className="border border-slate-200 px-3 py-2 text-right">196,960円</td><td className="border border-slate-200 px-3 py-2 text-right">2,052円</td><td className="border border-slate-200 px-3 py-2 text-right">328,267円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">愛知県</td><td className="border border-slate-200 px-3 py-2 text-right">1,195円</td><td className="border border-slate-200 px-3 py-2 text-right">191,200円</td><td className="border border-slate-200 px-3 py-2 text-right">1,992円</td><td className="border border-slate-200 px-3 py-2 text-right">318,667円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">福岡県</td><td className="border border-slate-200 px-3 py-2 text-right">1,114円</td><td className="border border-slate-200 px-3 py-2 text-right">178,240円</td><td className="border border-slate-200 px-3 py-2 text-right">1,857円</td><td className="border border-slate-200 px-3 py-2 text-right">297,067円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宮崎県（最低額）</td><td className="border border-slate-200 px-3 py-2 text-right">1,085円</td><td className="border border-slate-200 px-3 py-2 text-right">173,600円</td><td className="border border-slate-200 px-3 py-2 text-right">1,808円</td><td className="border border-slate-200 px-3 py-2 text-right">289,333円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全国加重平均</td><td className="border border-slate-200 px-3 py-2 text-right">1,177円</td><td className="border border-slate-200 px-3 py-2 text-right">188,320円</td><td className="border border-slate-200 px-3 py-2 text-right">1,962円</td><td className="border border-slate-200 px-3 py-2 text-right">313,867円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。最低賃金は厚生労働省「令和8年度 地域別最低賃金 答申状況」によります（各都道府県の発効日は令和8年10月1日〜12月2日の予定）。月160時間は1日8時間×20日とした当サイトの仮定です。右2列は最低賃金÷0.6を四捨五入した値で、この額を下回る方は、6割の目安で計算した保障給より最低賃金の方が高くなります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            たとえば東京都で月160時間働く場合、過去の時間当たり賃金が約2,134円未満（月約34.1万円未満）の方は、保障給の6割の目安よりも最低賃金（月20万4,800円）の方が高い下限になります。逆に、それより賃金が高い方にとっては、保障給の定めの有無が、成果の少ない月の受取額に直接影響します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">固定給＋歩合給で最低賃金を下回らないかの計算例</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            東京都で、固定給15万円、1か月平均所定労働時間160時間、その月の総労働時間180時間（時間外20時間）の場合を計算しました（当サイト算出、金額は例示）。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>(A) 固定給の時間額：150,000円 ÷ 160時間 ＝ 937.5円</li>
            <li>最低賃金1,280円に届くために必要な(B)：1,280円 − 937.5円 ＝ 342.5円</li>
            <li>必要な歩合給の額：342.5円 × 180時間 ＝ 61,650円</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            この条件では、その月の歩合給が6万1,650円未満だと最低賃金を下回り、差額の支払いが必要になります。固定給を18万円とした場合は、(A)が1,125円となり、必要な歩合給は2万7,900円です。なお、最低賃金との比較では、所定労働時間を超える労働に対する賃金などは算入しません（最低賃金法施行規則第1条第2項）。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保障給の有無で月収がどう変わるか（計算例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            固定給なし（完全歩合）で、東京都で月160時間働いた場合の受取額を、その月の歩合給の額ごとに計算しました。保障給の時間額は、過去3か月の時間当たり賃金を2,500円と仮定し、その6割の1,500円とした例です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-right">その月の歩合給</th><th className="border border-slate-200 px-3 py-2 text-right">最低賃金だけが下限の場合（1,280円×160時間＝204,800円）</th><th className="border border-slate-200 px-3 py-2 text-right">保障給1,500円/時の定めがある場合（×160時間＝240,000円）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">0円</td><td className="border border-slate-200 px-3 py-2 text-right">204,800円</td><td className="border border-slate-200 px-3 py-2 text-right">240,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">100,000円</td><td className="border border-slate-200 px-3 py-2 text-right">204,800円</td><td className="border border-slate-200 px-3 py-2 text-right">240,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">200,000円</td><td className="border border-slate-200 px-3 py-2 text-right">204,800円</td><td className="border border-slate-200 px-3 py-2 text-right">240,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">240,000円</td><td className="border border-slate-200 px-3 py-2 text-right">240,000円</td><td className="border border-slate-200 px-3 py-2 text-right">240,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">300,000円</td><td className="border border-slate-200 px-3 py-2 text-right">300,000円</td><td className="border border-slate-200 px-3 py-2 text-right">300,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">400,000円</td><td className="border border-slate-200 px-3 py-2 text-right">400,000円</td><td className="border border-slate-200 px-3 py-2 text-right">400,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。受取額は「歩合給」と「下限額」の高い方で、時間外労働なし・控除前の額です。過去の時間当たり賃金2,500円は計算のための仮定で、特定の企業・職種の実績ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            歩合給が24万円以上の月は、保障給の有無で受取額は変わりません。成果が少ない月ほど差が大きく、この例では歩合給が20万円以下の月に、最大3万5,200円（240,000円−204,800円）の差が出ます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">時間外労働がある場合の割増賃金</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            歩合給にも時間外労働の割増賃金が必要です（労働基準法第37条）。歩合給の割増単価は、歩合給の総額を総労働時間で除して算出します（労働基準法施行規則第19条第1項第6号）。厚生労働省のQ&Aは、歩合給は時間外労働を含めた総労働時間の成果として計算されているため、100%分は支払い済みと考えられ、割増分（時間外は0.25）のみの支払いで足りるのが原則としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            たとえば、歩合給30万円・総労働時間180時間・時間外20時間の場合、割増賃金は 300,000円÷180時間×0.25×20時間 ＝ 約8,333円です（当サイト算出）。固定給がある場合は、固定給部分の割増賃金を別に計算します。残業代の未払いの考え方は<Link href="/knowledge/service-zangyo/" className="text-blue-600 hover:underline">サービス残業は違法か</Link>でご説明しています。
          </p>
        </section>

        <section id="terms" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「保障給」「保証給」と関連用語の比較（当サイト調べ）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票では「保証給」「最低保証」「インセンティブ」などの表記も見られます。e-Gov 法令API v2 のキーワード検索（2026年12月20日実施）で、各語が法令で使われているかを確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">法令での使用（e-Gov検索）</th><th className="border border-slate-200 px-3 py-2 text-left">意味・確認する点</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">保障給</td><td className="border border-slate-200 px-3 py-2">労働基準法第27条の見出し「出来高払制の保障給」。ほかの検索結果（26法令）は「社会保障給付」の一部一致</td><td className="border border-slate-200 px-3 py-2">出来高払制で、労働時間に応じて保障される一定額の賃金</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保証給</td><td className="border border-slate-200 px-3 py-2">0件</td><td className="border border-slate-200 px-3 py-2">法令用語ではない表記ゆれ。求人票で使われている場合は、第27条の保障給と同じ趣旨か、金額と計算方法を確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最低保証</td><td className="border border-slate-200 px-3 py-2">賃金の意味では見当たらず（保険・年金関係の規定での使用）</td><td className="border border-slate-200 px-3 py-2">求人票では「最低保証○万円」のような表記がある。月額固定か、労働時間に応じた額かを確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出来高払制</td><td className="border border-slate-200 px-3 py-2">労働基準法第27条、労働基準法施行規則第19条、最低賃金法施行規則第2条など</td><td className="border border-slate-200 px-3 py-2">成果・出来高に応じて賃金を定める方式。条文では「出来高払制その他の請負制」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">歩合給</td><td className="border border-slate-200 px-3 py-2">0件（「歩合」は船員法・船員保険法等で使用）</td><td className="border border-slate-200 px-3 py-2">厚生労働省のQ&Aでは歩合給制＝出来高払制・請負給制として説明</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">固定給</td><td className="border border-slate-200 px-3 py-2">船員法第4条（船員の「給料」の定義）など</td><td className="border border-slate-200 px-3 py-2">成果にかかわらず一定額が支払われる部分。総額の約6割以上なら第27条の対象外の目安</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">インセンティブ</td><td className="border border-slate-200 px-3 py-2">0件</td><td className="border border-slate-200 px-3 py-2">法令用語ではない。歩合給・賞与・手当のどれに当たるかで、最低賃金や割増賃金の計算での扱いが変わる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト調べ。e-Gov 法令API v2 の keyword エンドポイントで各語を検索した結果（2026年12月20日時点）。部分一致の検索のため、別の語の一部として一致した結果は除いて整理しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            インセンティブが毎月の成果に応じて支払われる場合は歩合給として、四半期・半期ごとの業績に応じて支払われる場合は賞与に近いものとして扱われることがあります。最低賃金の計算では、1か月を超える期間ごとに支払われる賃金は算入されません（最低賃金法施行規則第1条第1項）。支払いの頻度と計算方法を確認しておくと、下限額を正しく見積もれます。
          </p>
        </section>

        <section id="jobchange" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニアの転職で確認したいこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人の段階で示すべき事項には「賃金の額に関する事項」が含まれ（職業安定法施行規則第4条の2第3項第5号）、入社時の労働条件通知書では「賃金の決定、計算及び支払の方法」を明示する必要があります（労働基準法施行規則第5条第1項第3号）。歩合給・インセンティブのある求人では、次の点を確認しておくことをおすすめします。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>固定給と歩合給（インセンティブ）の内訳と、それぞれの計算方法</li>
            <li>固定給が賃金総額に占める割合の見込み（おおむね6割未満なら保障給の定めが必要になる目安）</li>
            <li>保障給（最低保証）の有無と額。月額固定か、労働時間に応じた額か</li>
            <li>歩合給の算定期間と支払時期（毎月か、四半期・半期ごとか）</li>
            <li>時間外労働の割増賃金が歩合給部分についても計算されるか</li>
            <li>提示年収のうち、歩合給を見込んだ部分がどれだけあるか</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            セールスエンジニアや技術営業の求人では、成果に応じた手当が設けられることがあります。職種の内容は<Link href="/knowledge/sales-engineer/" className="text-blue-600 hover:underline">セールスエンジニアとは</Link>、求人票の明示事項の全体は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>、年俸の分割払いや残業代の扱いは<Link href="/knowledge/nenpousei/" className="text-blue-600 hover:underline">年俸制とは</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            内定後に条件を確認する場では、上記の点を書面で確認しておくと、入社後の認識の違いを防ぎやすくなります。進め方は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談</Link>をご覧ください。保障給や最低賃金の支払いについて疑問がある場合は、勤務地を管轄する労働基準監督署や都道府県労働局の総合労働相談コーナーに相談できます。関係する法律の全体像は<Link href="/knowledge/labor-law/" className="text-blue-600 hover:underline">労働法とは</Link>にまとめています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月20日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令検索「労働基準法」（第12条・第15条・第26条・第27条・第37条・第89条・第120条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov 法令検索「労働基準法施行規則」（第5条・第19条）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov 法令検索「最低賃金法」（第4条）：<a href="https://laws.e-gov.go.jp/law/334AC0000000137" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/334AC0000000137</a></li>
            <li>e-Gov 法令検索「最低賃金法施行規則」（第1条・第2条）：<a href="https://laws.e-gov.go.jp/law/334M50002000016" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/334M50002000016</a></li>
            <li>e-Gov 法令検索「職業安定法施行規則」（第4条の2）：<a href="https://laws.e-gov.go.jp/law/322M40002000012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40002000012</a></li>
            <li>e-Gov 法令API v2（キーワード検索）：<a href="https://laws.e-gov.go.jp/api/2/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/</a></li>
            <li>厚生労働省 スタートアップ労働条件「歩合給制とはどのような制度ですか？制度の概要や留意点を教えてください。」（事業者・労務管理担当の方のQ&A 賃金 Q14）：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/chingin/q14.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/chingin/q14.html</a></li>
            <li>厚生労働省 令和4年12月23日付け基発1223第3号「自動車運転者の労働時間等の改善のための基準の一部改正等について」（44ページ「２ 賃金制度等の取扱い」）：<a href="https://www.mhlw.go.jp/content/001179482.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001179482.pdf</a></li>
            <li>厚生労働省「自動車運転者の労働時間等の改善のための基準（改善基準告示）」（通達の掲載ページ）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/gyosyu/roudoujouken05/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/gyosyu/roudoujouken05/index.html</a></li>
            <li>厚生労働省「令和8年度 地域別最低賃金 答申状況」（別紙）：<a href="https://www.mhlw.go.jp/content/11302000/001745621.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11302000/001745621.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "年俸制とは", href: "/knowledge/nenpousei/" },
              { name: "セールスエンジニアとは", href: "/knowledge/sales-engineer/" },
              { name: "サービス残業は違法か", href: "/knowledge/service-zangyo/" },
              { name: "労働法とは", href: "/knowledge/labor-law/" },
              { name: "オファー面談で聞くこと", href: "/knowledge/offer-meeting/" },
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
