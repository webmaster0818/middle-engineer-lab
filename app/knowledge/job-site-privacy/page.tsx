import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職活動は会社にバレる？｜転職サイトの企業ブロック機能を公式ヘルプで比較【2026年】";
const DESCRIPTION =
  "在職中の転職活動が勤務先に知られる主な経路と、ビズリーチ・リクナビNEXT・マイナビ転職など7サービスの企業ブロック機能を公式ヘルプで比較しました。対象・件数上限・関連会社の扱いと、機能では防げない経路、職業安定法の規定もご説明します。";
const URL = "/knowledge/job-site-privacy/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "routes", label: "転職活動が勤務先に知られる主な経路" },
  { id: "law", label: "法令上のルール（職業安定法・個人情報保護法）" },
  { id: "compare", label: "7サービスの企業ブロック機能の比較（当サイト集計）" },
  { id: "notes", label: "公式ヘルプに書かれている注意点" },
  { id: "limits", label: "ブロック機能では防げない経路" },
  { id: "checklist", label: "登録時に確認したい項目（当サイトの整理）" },
  { id: "related", label: "スカウト・退職の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職サイトに登録すると、今の会社にバレますか？",
    a: "当サイトが公式ヘルプを確認した転職サイト（LinkedInを除く6サービス）では、スカウトを受けるときに企業へ公開されるのは氏名や連絡先を伏せたプロフィールと説明されています（Greenは「匿名公開情報」と表記）。ビズリーチやpaiza転職は、スカウトへの返信や応募の時点で氏名などが相手に公開されると説明しています。さらに、勤務先を指定してプロフィールを見せない「企業ブロック」の機能があります。ただし、社名の登録漏れ、関連会社、転職エージェント経由の紹介、社内の端末や同僚への相談など、機能では防げない経路があります。「絶対に知られない」とはいえないため、登録直後にブロック設定を行い、本記事の確認項目を見直すことをおすすめします。",
  },
  {
    q: "企業ブロックは何社まで登録できますか？",
    a: "当サイトが確認した範囲で上限が公式ヘルプに書かれていたのは、マイナビ転職の「非公開企業設定」（キーワード最大50個・部分一致）だけでした。ビズリーチ、リクナビNEXT、リクルートダイレクトスカウト、Green、paiza転職のヘルプ・規約には件数の記載がありませんでした。上限が書かれていないサービスは、実際の設定画面でご確認ください。",
  },
  {
    q: "関連会社やグループ会社も自動でブロックされますか？",
    a: "自動でブロックされると書いているサービスはありませんでした。リクナビNEXTとリクルートダイレクトスカウトのヘルプは「勤務先のほか、必要に応じて関連会社や取引先等も併せてご確認ください」と案内しています。マイナビ転職は社名の一部を含む企業をまとめてブロックする部分一致方式のため、共通する社名の語で登録すると関連会社も対象になる場合があります。社名が共通しない関連会社や取引先は、個別に登録する必要があると考えられます。",
  },
  {
    q: "ブロックした企業の求人が届いたのですが、こちらの情報は見られていますか？",
    a: "リクナビNEXTのヘルプは、転職エージェントからの紹介としてブロックした企業のオファーが届く可能性があるが、求人企業にはレジュメや転職状況は公開されないと説明しています。リクルートダイレクトスカウトも、エージェント企業からのスカウトにブロック対象企業の求人が添付される場合があるが、ブロックしている企業に対してレジュメは非公開と説明しています。ビズリーチのヘルプも、ブロックした企業の求人は閲覧可能としています。",
  },
  {
    q: "LinkedInには企業ブロック機能がありますか？",
    a: "LinkedInのヘルプで当サイトが確認できたのは、企業名を指定するブロック機能ではなく、#OpenToWork（仕事の機会に関心あり）の公開範囲を「採用担当者のみ」にする設定です。この場合、プロフィールで「現在の勤務先」としてマークした会社に勤務するLinkedIn Recruiterユーザーには表示しない対策を取るとされていますが、同じヘルプに「プライバシーが完全に保証されるわけではありません」と書かれています。",
  },
  {
    q: "転職サイトの運営会社が、勤務先に登録の事実を伝えることはありますか？",
    a: "職業安定法は、職業紹介事業者や特定募集情報等提供事業者などに対し、業務上知り得た人の秘密を正当な理由なく漏らすことや、個人情報をみだりに他人に知らせることを禁じています（第51条）。個人情報保護法も、法令に基づく場合などの例外を除き、本人の同意なく個人データを第三者に提供することを禁じています（第27条）。ただし、これは運営会社の義務であり、本人が応募した企業や、本人の行動から周囲に知られる経路まで防ぐものではありません。",
  },
];

const routeRows = [
  { route: "転職サイト上のプロフィールを勤務先の採用担当者が見る", channel: "サービス上", control: "企業ブロック機能で対策できる（登録漏れ・関連会社に注意）" },
  { route: "転職エージェントが勤務先の求人を紹介してくる・勤務先の採用を受託しているエージェントが見る", channel: "サービス上", control: "一部のサービスはエージェント単位のブロックに対応。紹介は届いても勤務先へ情報は公開されないと説明するサービスがあります" },
  { route: "スカウトに返信する・応募する", channel: "サービス上", control: "返信・応募の時点で氏名などが相手に公開されます。相手先の確認が必要です" },
  { route: "社内のパソコン・社内ネットワーク・社用メールアドレスで閲覧や登録をする", channel: "勤務先の環境", control: "ブロック機能の対象外。私用の端末とメールアドレスを使うことで避けられます" },
  { route: "SNSのプロフィール変更や投稿、LinkedInの公開設定", channel: "SNS", control: "ブロック機能の対象外。公開範囲と更新の通知を確認します" },
  { route: "同僚・取引先への相談、面接のための不在や服装の変化", channel: "人づて・日常の行動", control: "ブロック機能の対象外。話す相手と時期を限ります" },
];

const lawRows = [
  {
    law: "職業安定法 第5条の5",
    who: "職業紹介事業者、求人者、労働者の募集を行う者、特定募集情報等提供事業者など",
    rule: "求職者等の個人情報は、業務の目的の達成に必要な範囲内で、目的を明らかにして収集し、収集の目的の範囲内で保管・使用する（本人の同意がある場合その他正当な事由がある場合を除く）。個人情報を適正に管理するために必要な措置を講じる",
  },
  {
    law: "職業安定法 第51条",
    who: "職業紹介事業者、求人者、特定募集情報等提供事業者など（従業者を含む。辞めた後も同様）",
    rule: "正当な理由なく、業務上取り扱ったことについて知り得た人の秘密を漏らしてはならない。業務に関して知り得た個人情報を、みだりに他人に知らせてはならない",
  },
  {
    law: "指針（平成11年労働省告示第141号）第五",
    who: "同上",
    rule: "個人情報の利用目的は、求職者等が一般的かつ合理的に想定できる程度に具体的に明示する。目的の範囲を超える同意を、職業紹介や募集情報等提供の条件としない。秘密に該当する個人情報を知り得た場合は、正当な理由なく他人に知られることのないよう厳重な管理を行う",
  },
  {
    law: "個人情報保護法 第27条",
    who: "個人情報取扱事業者",
    rule: "法令に基づく場合などを除き、あらかじめ本人の同意を得ないで、個人データを第三者に提供してはならない",
  },
];

const blockRows = [
  {
    service: "ビズリーチ",
    name: "ブロック設定",
    target: "企業（設定ページで検索して追加）、ヘッドハンター（プロフィールページから個別に）",
    limit: "記載なし",
    group: "記載なし（ブロックしたい企業が見つからない場合はカスタマーサービスへ問い合わせ）",
    view: "ブロックした企業・ヘッドハンターはプロフィール（職務経歴書）を閲覧できない。ブロックした企業の求人は自分から閲覧できる",
    url: "https://www.bizreach.jp/static/help/",
  },
  {
    service: "リクナビNEXT",
    name: "企業ブロック設定",
    target: "現在や過去の勤務先等の特定の企業（企業名・ワードで検索して選択）",
    limit: "記載なし",
    group: "「必要に応じて関連会社や取引先等も併せてご確認ください」と案内",
    view: "検索・閲覧・オファーの送信をされない。エージェントからの紹介として、ブロックした企業のオファーが届く可能性があるが、求人企業にレジュメや転職状況は公開されない",
    url: "https://help.next.rikunabi.com/s/article/000025477",
  },
  {
    service: "リクルートダイレクトスカウト",
    name: "企業ブロック設定・エージェントブロック設定",
    target: "企業、エージェント企業（社名の一部やAND検索で検索し、複数まとめて選択可。エージェント企業全ての一括ブロックは不可）",
    limit: "記載なし",
    group: "「必要に応じて関連会社や取引先等も併せてご確認ください」と案内",
    view: "検索・閲覧・スカウトの送信をされない。おすすめの企業や求人検索結果にはブロック済みの企業が表示される場合があるが、企業側にレジュメは見えない。やりとり開始後にブロックした場合は反映されない",
    url: "https://help.directscout.recruit.co.jp/s/article/000030152",
  },
  {
    service: "マイナビ転職",
    name: "非公開企業設定",
    target: "企業名（企業名の一部も可）。特定の転職エージェントは紹介会社名を設定",
    limit: "キーワード最大50個",
    group: "部分一致方式（社名の一部に指定したワードを含む企業の閲覧をブロック）",
    view: "ブロックした企業はWEB履歴書を閲覧できない。WEB履歴書は、スカウトサービス利用設定を「利用する」とした場合のみ、個人情報を伏せた状態で企業に公開される",
    url: "https://tenshoku.mynavi.jp/help/scout/006/",
  },
  {
    service: "Green",
    name: "ブロック企業（情報非公開）設定",
    target: "情報を公開したくない企業名",
    limit: "記載なし",
    group: "記載なし",
    view: "特定企業の検索の対象外となり、匿名公開情報が非公開になる",
    url: "https://www.green-japan.com/policies/faq",
  },
  {
    service: "paiza転職",
    name: "情報非公開企業（利用規約）",
    target: "紹介を望まない企業",
    limit: "記載なし",
    group: "記載なし（社名変更時は運営会社が更新。追加・見直しは会員の責任）",
    view: "公開ヘルプでの説明は確認できず。スカウト時は個人情報を公開せず、応募時はプロフィールの全情報が応募企業に公開される",
    url: "https://paiza.jp/guide/kiyaku",
  },
  {
    service: "LinkedIn",
    name: "#OpenToWorkの公開範囲「採用担当者のみ」",
    target: "企業名を指定する機能ではない。プロフィールで「現在の勤務先」とした会社が対象",
    limit: "該当なし",
    group: "記載なし",
    view: "現在の会社に勤務するLinkedIn Recruiterユーザーに表示しない対策を取るが、プライバシーが完全に保証されるわけではないと明記。「すべてのLinkedInメンバー」を選ぶと現在の勤務先の採用担当者も含まれる",
    url: "https://www.linkedin.com/help/linkedin/answer/a507508/",
  },
];

const tallyRows = [
  { item: "企業を指定して自分の情報を見せない機能がある", count: "6／7", detail: "LinkedInは企業指定ではなく、現在の勤務先を自動で対象にする方式" },
  { item: "登録件数の上限が書かれている", count: "1／7", detail: "マイナビ転職（キーワード最大50個）" },
  { item: "関連会社・取引先の確認を案内している", count: "2／7", detail: "リクナビNEXT、リクルートダイレクトスカウト" },
  { item: "エージェント（ヘッドハンター）単位で設定できる", count: "3／7", detail: "ビズリーチ（ヘッドハンター）、リクルートダイレクトスカウト（エージェント企業）、マイナビ転職（紹介会社名を設定）" },
  { item: "機能の限界（完全ではない・反映されない場合）を書いている", count: "4／7", detail: "リクナビNEXT（エージェント経由でブロック企業のオファーが届く場合）、リクルートダイレクトスカウト（エージェント経由の求人添付・やりとり開始後は反映されない）、paiza転職（見直しは会員の責任）、LinkedIn（完全には保証されない）" },
];

const checklistRows = [
  { when: "登録前", item: "私用のパソコン・スマートフォンと私用のメールアドレスで登録する", why: "社内の端末・ネットワーク・社用メールは企業ブロック機能の対象外です" },
  { when: "登録直後", item: "スカウトを有効にする前に、現在の勤務先をブロックする", why: "リクルートダイレクトスカウトでは、やりとり開始後にブロックしても反映されないと説明されています" },
  { when: "登録直後", item: "正式な社名に加え、略称・旧社名・関連会社・取引先も登録する", why: "リクナビNEXTとリクルートダイレクトスカウトが関連会社や取引先の確認を案内しています" },
  { when: "登録直後", item: "勤務先の採用を手伝っているエージェント・ヘッドハンターがいれば、エージェント単位でブロックする", why: "ビズリーチ・リクルートダイレクトスカウト・マイナビ転職はエージェント側の指定に対応しています" },
  { when: "職務経歴の入力時", item: "勤務先名の表記を確認する", why: "ビズリーチは「（例）国内大手IT系コンサルティング会社」のように、企業名を伏せて登録できると案内しています" },
  { when: "返信・応募の前", item: "相手の企業と、背後の求人企業を確認する", why: "ビズリーチでは、スカウトへの返信時点で氏名・生年月日が公開され、連絡先公開の設定は初期状態でONです" },
  { when: "定期的に", item: "ブロック一覧を見直す（社名変更・グループ再編・取引先の追加）", why: "paiza転職の利用規約は、情報非公開企業の追加・見直しを会員の責任としています" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function JobSitePrivacyKnowledgePage() {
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
          { name: "転職活動は会社にバレる？" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          転職活動は会社にバレる？｜転職サイトの企業ブロック機能を公式ヘルプで比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職サイトの利用は会社に知られるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>当サイトが確認した転職サイトの多くは、スカウト用のプロフィールを氏名や連絡先を伏せて公開し、勤務先を指定して見せない「企業ブロック」機能を備えています。運営会社には法律上の守秘義務もあります。一方で、ブロックの登録漏れ、関連会社、エージェント経由の紹介、社内の端末や人づてといった経路は機能では防げないため、「絶対に知られない」とはいえません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトが公式ヘルプを確認した7サービスのうち、企業を指定して情報を見せない機能があるのは6サービスです（LinkedInは現在の勤務先を自動で対象にする方式）</li>
              <li>・登録件数の上限が書かれていたのはマイナビ転職（最大50個）だけで、関連会社の確認を案内していたのはリクナビNEXTとリクルートダイレクトスカウトの2サービスでした（当サイト集計）</li>
              <li>・職業安定法第51条は、職業紹介事業者や特定募集情報等提供事業者に、業務上知り得た秘密や個人情報をみだりに他人に知らせないよう定めています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          在職中に転職活動を進める方にとって、勤務先に知られないかは大きな関心事です。本記事では、転職活動が勤務先に知られる経路を整理したうえで、職業安定法と個人情報保護法の規定を確認し、7つの転職サービスの公式ヘルプ・利用規約から企業ブロック機能の仕様を当サイトで比較しました。スカウトの活用法そのものは<Link href="/knowledge/scout/" className="text-blue-600 hover:underline">スカウトの活用法</Link>で、退職の伝え方は<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["e-Gov法令検索「職業安定法」「個人情報の保護に関する法律」", "厚生労働省「職業紹介事業者、求人者、労働者の募集を行う者…等がその責務等に関して適切に対処するための指針」", "ビズリーチ・リクナビNEXT・リクルートダイレクトスカウト・マイナビ転職・Green・paiza・LinkedInの各公式ヘルプ・利用規約"]}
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

        <section id="routes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職活動が勤務先に知られる主な経路</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職活動が勤務先に知られる経路は、大きく「転職サービス上で情報が見られる経路」と「サービスの外で知られる経路」に分けられます。企業ブロック機能が対策になるのは前者だけです。次の表は、当サイトが一般的な経路を整理したもので、特定の事例にもとづくものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>経路</th>
                  <th className={th}>場所</th>
                  <th className={th}>企業ブロック機能との関係</th>
                </tr>
              </thead>
              <tbody>
                {routeRows.map((r) => (
                  <tr key={r.route}>
                    <td className={td}>{r.route}</td>
                    <td className={td}>{r.channel}</td>
                    <td className={td}>{r.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイトによる整理です。エージェント・返信・応募に関する記載は、後述の各社公式ヘルプにもとづきます。</p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令上のルール（職業安定法・個人情報保護法）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職サイトや転職エージェントの運営会社が、登録者の情報をどう扱わなければならないかは、法令で定められています。当サイトでe-Gov法令API（職業安定法は令和8年4月1日施行時点、個人情報保護法は令和8年11月2日施行時点の版）と厚生労働省の指針（最終改正 令和6年厚生労働省告示第318号）を取得し、該当する条文を確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>法令・指針</th>
                  <th className={th}>対象</th>
                  <th className={th}>定められている内容（要旨）</th>
                </tr>
              </thead>
              <tbody>
                {lawRows.map((r) => (
                  <tr key={r.law}>
                    <td className={td}>{r.law}</td>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令検索「職業安定法」（昭和22年法律第141号）第5条の5・第51条、「個人情報の保護に関する法律」（平成15年法律第57号）第27条、厚生労働省「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」第五。2026年11月29日確認。要旨は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            これらの規定により、運営会社が登録の事実を勤務先に伝えることは、本人の同意がある場合や法令に基づく場合などを除いて認められていません。ただし、法令が定めているのは運営会社や求人者の義務です。勤務先の採用担当者が転職サイトで候補者を検索し、匿名のプロフィールの経歴から本人だと推測できてしまう場合は、法令ではなく各サービスのブロック機能で防ぐことになります。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">7サービスの企業ブロック機能の比較（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各サービスの公式ヘルプ・よくある質問・利用規約を2026年11月29日に取得し、「設定できる対象」「件数上限」「関連会社の扱い」「ブロックした相手からの見え方」の4項目で整理しました。公式の記載がない項目は「記載なし」とし、推測では埋めていません。dodaは当サイトの確認時に公式ページを取得できなかったため、表に含めていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>サービス</th>
                  <th className={th}>機能の名称</th>
                  <th className={th}>設定できる対象</th>
                  <th className={th}>件数上限</th>
                  <th className={th}>関連会社の扱い</th>
                  <th className={th}>ブロックした相手からの見え方</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                {blockRows.map((r) => (
                  <tr key={r.service}>
                    <td className={td}>{r.service}</td>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.target}</td>
                    <td className={td}>{r.limit}</td>
                    <td className={td}>{r.group}</td>
                    <td className={td}>{r.view}</td>
                    <td className={`${td} break-all text-xs`}>{r.url}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">集計方法：各サービスの公式ドメインのヘルプ・よくある質問・利用規約のページを取得し、「ブロック」「非公開」「公開」「関連会社」の語を含む箇所を読んで整理しました（2026年11月29日、当サイト実施）。paiza転職は公開ヘルプに設定方法の説明が見つからず、利用規約の条項で記載しています。ログイン後の設定画面は確認していません。仕様は変更されることがあるため、目安としてご覧ください。</p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">項目ごとの集計</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>確認項目</th>
                  <th className={th}>該当数</th>
                  <th className={th}>該当するサービス</th>
                </tr>
              </thead>
              <tbody>
                {tallyRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.count}</td>
                    <td className={td}>{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">上の比較表をもとに当サイトが集計しました。「記載なし」は機能がないという意味ではなく、公開されているヘルプ・規約に記載が見つからなかったことを示します。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            比較すると、企業名で検索して選ぶ方式（ビズリーチ・リクナビNEXT・リクルートダイレクトスカウト）と、社名の一部をキーワードとして登録する部分一致方式（マイナビ転職）に分かれます。部分一致方式は、社名に共通する語を1つ登録すればグループ会社をまとめて対象にできる一方、社名が共通しない関連会社や取引先は別に登録する必要があります。検索して選ぶ方式では、候補に表示される企業を1社ずつ選ぶため、略称や旧社名、子会社の正式名称をあらかじめ調べておくと登録漏れを防げます。各サービスの仕組みの違いは、<Link href="/review/bizreach-it/" className="text-blue-600 hover:underline">ビズリーチ</Link>・<Link href="/review/recruit-direct-scout/" className="text-blue-600 hover:underline">リクルートダイレクトスカウト</Link>・<Link href="/review/green/" className="text-blue-600 hover:underline">Green</Link>・<Link href="/review/paiza/" className="text-blue-600 hover:underline">paiza転職</Link>の各ページでもご説明しています。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式ヘルプに書かれている注意点</h2>
          <h3 className="font-bold text-slate-800 mb-2">エージェント経由で勤務先の求人が届くことがある</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            リクナビNEXTは「転職エージェントからの紹介として、企業ブロック設定をした求人企業のオファーが届く可能性がありますが、求人企業にはあなたのレジュメや転職状況は公開されません」と説明しています。リクルートダイレクトスカウトも、エージェント企業からのスカウトにブロック対象企業の求人が添付される場合があるとしています。勤務先の求人が届いても、それだけで勤務先に情報が渡ったことにはなりませんが、そのエージェントに返信する際は相手を確認することが大切です。
          </p>
          <h3 className="font-bold text-slate-800 mb-2">やりとりを始めた後のブロックは反映されない</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            リクルートダイレクトスカウトのヘルプは、やりとりを開始した後に企業ブロック設定をした場合は「企業ブロックは反映されず引き続きやりとり可能な状態になります」と説明しています。ブロックは、スカウトに返信する前、できれば登録直後に設定しておくことをおすすめします。
          </p>
          <h3 className="font-bold text-slate-800 mb-2">返信・応募の時点で氏名などが公開される</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ビズリーチでは、スカウトに返信した時点で「氏名」「生年月日」が公開され、「メールアドレス」「電話番号」は返信欄の「連絡先を公開」をONにした場合に公開されます。この設定は初期状態でONです。求人に応募した時点では、これら4項目が公開されます。paiza転職も、応募時はプロフィールに入力した情報がすべて応募企業に公開されると説明しています。返信の文面の作り方は<Link href="/knowledge/scout-reply/" className="text-blue-600 hover:underline">スカウト返信の例文</Link>をご覧ください。
          </p>
          <h3 className="font-bold text-slate-800 mb-2">匿名でも経歴から推測される可能性がある</h3>
          <p className="text-slate-600 leading-relaxed">
            リクナビNEXTで企業に公開されるレジュメには、学歴、資格、職歴、都道府県、生年月日から自動算出された年齢などが含まれます。氏名や連絡先が伏せられていても、勤務先の採用担当者であれば、職歴の内容から本人を推測できる場合があります。勤務先をブロックする理由はここにあります。ビズリーチは、在籍している企業名を公開したくない場合に「（例）国内大手IT系コンサルティング会社」のように登録できるとし、その際は事業内容・業種・資本・規模などが分かる内容を書くよう案内しています。
          </p>
        </section>

        <section id="limits" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ブロック機能では防げない経路</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業ブロック機能は、転職サービス上でプロフィールが見られることを防ぐ機能です。次のような経路は機能の対象外で、ご自身の行動で防ぐ必要があります。いずれも当サイトが一般論として整理したものです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>社内の端末・ネットワーク・社用メール</strong>：会社が貸与したパソコンや社内ネットワークは、会社の管理下にあります。転職サイトの閲覧や登録、エージェントとの連絡は、私用の端末と私用のメールアドレスで行うのが基本です。</li>
            <li><strong>SNS・LinkedIn</strong>：プロフィールの変更や投稿は、勤務先の同僚の目に触れる可能性があります。LinkedInの#OpenToWorkを「すべてのLinkedInメンバー」に公開すると、現在の勤務先の採用担当者も含まれ、フォトフレームも表示されます。設定の詳細は<Link href="/knowledge/linkedin/" className="text-blue-600 hover:underline">エンジニアのLinkedIn活用術</Link>でご説明しています。</li>
            <li><strong>同僚・取引先への相談</strong>：信頼できる相手であっても、話が広がる可能性があります。内定を得て退職を伝えるまでは、話す相手を限ることをおすすめします。</li>
            <li><strong>面接の日程</strong>：平日の日中の面接が続くと、不在の理由を尋ねられることがあります。オンライン面接や業務時間外の日程を相談する方法は<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">エンジニア転職のスケジュール</Link>で扱っています。</li>
            <li><strong>前職・現職への照会</strong>：選考の過程で、リファレンスチェックとして関係者への照会を求められることがあります。リファレンスチェックは本人の同意を得て行うものとされていますが、照会先の選び方によっては勤務先の関係者に転職活動が伝わる可能性があります。進め方は<Link href="/knowledge/reference-check/" className="text-blue-600 hover:underline">リファレンスチェックの対策</Link>をご覧ください。</li>
          </ul>
        </section>

        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">登録時に確認したい項目（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上記の公式ヘルプの記載をもとに、在職中に転職サービスへ登録する際の確認項目を時系列でまとめました。複数のサービスを併用する場合は、サービスごとに設定が必要です。併用の管理は<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link>でご説明しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時期</th>
                  <th className={th}>確認項目</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                {checklistRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.when}</td>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">確認項目の選定は当サイトによるものです。根拠欄は各社の公式ヘルプ・利用規約（2026年11月29日確認）にもとづきます。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">スカウト・退職の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、在職中の転職活動が勤務先に知られる経路と、企業ブロック機能の仕様に絞ってご説明しました。関連するテーマは次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>スカウト型サービスの仕組みとプロフィールの書き方：<Link href="/knowledge/scout/" className="text-blue-600 hover:underline">スカウトの活用法</Link></li>
            <li>転職サイトと転職エージェントの違い：<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトとエージェントの違い</Link></li>
            <li>在職中の3か月の進め方：<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">エンジニア転職のスケジュール</Link></li>
            <li>内定後に退職を伝える順序：<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link></li>
            <li>LinkedInの公開設定：<Link href="/knowledge/linkedin/" className="text-blue-600 hover:underline">エンジニアのLinkedIn活用術</Link></li>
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
            <li>e-Gov法令検索「職業安定法」（法令API）：https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141</li>
            <li>e-Gov法令検索「個人情報の保護に関する法律」（法令API）：https://laws.e-gov.go.jp/api/2/law_data/415AC0000000057</li>
            <li>厚生労働省「職業紹介事業に係る法令・指針」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/shoukaihourei.html</li>
            <li>厚生労働省「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」（PDF）：https://www.mhlw.go.jp/content/001003997.pdf</li>
            <li>ビズリーチ「ヘルプ」：https://www.bizreach.jp/static/help/</li>
            <li>リクナビNEXT「「企業ブロック設定」とは」：https://help.next.rikunabi.com/s/article/000025477</li>
            <li>リクナビNEXT「企業へはどんなレジュメ情報が公開されている」：https://help.next.rikunabi.com/s/article/000025475</li>
            <li>リクルートダイレクトスカウト「企業ブロック設定・エージェントブロック設定とは何か」：https://help.directscout.recruit.co.jp/s/article/000030152</li>
            <li>リクルートダイレクトスカウト「やりとりを開始後に企業ブロック設定した場合、メッセージ一覧画面から非表示になるか」：https://help.directscout.recruit.co.jp/s/article/000030183</li>
            <li>マイナビ転職「特定の企業だけWEB履歴書を非公開にしたい」：https://tenshoku.mynavi.jp/help/scout/006/</li>
            <li>Green「よくある質問（FAQ）」：https://www.green-japan.com/policies/faq</li>
            <li>paiza「利用規約」：https://paiza.jp/guide/kiyaku</li>
            <li>paiza転職「企業へ公開される情報を知ろう」：https://paiza.jp/career/advice/privacy</li>
            <li>LinkedInヘルプ「仕事の機会に関心があることを採用担当者に知らせる」：https://www.linkedin.com/help/linkedin/answer/a507508/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "スカウトの活用法", href: "/knowledge/scout/" },
              { name: "スカウト返信の例文", href: "/knowledge/scout-reply/" },
              { name: "転職サイトとエージェントの違い", href: "/knowledge/site-vs-agent/" },
              { name: "エンジニア転職のスケジュール", href: "/knowledge/timeline/" },
              { name: "円満退職の交渉術", href: "/knowledge/smooth-resignation/" },
              { name: "エンジニアのLinkedIn活用術", href: "/knowledge/linkedin/" },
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
