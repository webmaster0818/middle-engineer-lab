import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "セキュリティインシデントとは？種類別の件数と、発生時の対応手順・報告期限【2027年】";
const DESCRIPTION =
  "セキュリティインシデントの意味を、JPCERT/CCとIPAの資料で確認します。2026年7〜9月の種類別の件数、警察庁のランサムウェア被害の統計、発生時の3つの対応段階、個人情報の漏えい時の報告期限を整理しました。";
const URL = "/knowledge/security-incident/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "公的機関による定義" },
  { id: "types", label: "種類別の件数（2026年7〜9月）" },
  { id: "ransom", label: "件数が少なくても被害が大きいランサムウェア" },
  { id: "response", label: "発生時の対応手順" },
  { id: "deadline", label: "個人情報の漏えいなどの報告期限" },
  { id: "career", label: "インシデント対応に関わる仕事" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "インシデントとアクシデントの違いは何ですか？",
    a: "一般に、アクシデントは実際に起きた事故を指し、インシデントは事故につながる可能性のある出来事も含みます。情報セキュリティでは、実際の被害があった場合もインシデントと呼びます。用語の使い分けは分野や組織によって異なります。",
  },
  {
    q: "メールの誤送信もセキュリティインシデントですか？",
    a: "はい。IPAの手引きは、情報漏えいの原因の1つに電子メールの誤送信を挙げています。送信先と内容によっては、個人情報保護委員会への報告が必要です。",
  },
  {
    q: "不審なメールを受け取っただけでも報告が必要ですか？",
    a: "勤務先の規程に従ってください。開いていない場合でも、同じメールがほかの従業員に届いている可能性があるため、窓口への連絡を求める組織があります。",
  },
  {
    q: "外部の相談先はありますか？",
    a: "JPCERT/CCはインシデントの対応依頼や相談を受け付けています。IPAや警察にも窓口があります。契約している保守会社やセキュリティ会社の連絡先も、発生前に一覧にしておくと対応が早まります。",
  },
];

export default function SecurityIncidentPage() {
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
          { name: "セキュリティインシデントとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">セキュリティインシデントとは？種類別の件数と、発生時の対応手順・報告期限</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】セキュリティインシデントとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>セキュリティインシデントとは、情報の漏えいや改ざん、マルウェア感染、システムの停止など、情報セキュリティに関する事故や出来事のことです。実際の被害だけでなく、被害につながる可能性のある事象も含みます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・JPCERT/CCが2026年7〜9月に報告を受けたインシデントは8,755件で、82.0％がフィッシングサイトでした</li>
              <li>・発生時は「検知・初動対応」「報告・公表」「復旧・再発防止」の順に対応します</li>
              <li>・個人情報の漏えいなどでは、速報を概ね3〜5日以内に行う義務が生じる場合があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            攻撃による被害だけが対象ではありません。メールの誤送信や、パソコンの紛失、設定の誤りによる情報の公開も、セキュリティインシデントに当たります。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "JPCERT/CC「四半期レポート」（2026年7〜9月）、IPAの対応の手引き（2026年6月）、警察庁、個人情報保護委員会",
            "割合の計算と、2つの「インシデント」の整理は当サイト",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的機関による定義</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">機関</th><th className="border border-slate-200 px-2 py-2 text-left">説明</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">JPCERT/CC</td><td className="border border-slate-200 px-2 py-2">「情報および制御システムの運用におけるセキュリティ上の問題として捉えられる事象」</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">IPA</td><td className="border border-slate-200 px-2 py-2">「セキュリティの事故・出来事のこと」。情報の漏えい、改ざん、破壊・消失、情報システムの機能停止、またはこれらにつながる可能性のある事象など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JPCERT/CC「<a href="https://www.jpcert.or.jp/aboutincident.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">インシデントとは</a>」、IPA「<a href="https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0_app_incidenttebiki.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">中小企業のためのセキュリティインシデント対応の手引き</a>」（2026年6月）。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ITサービス管理の「インシデント」との違い</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT運用の現場では、「インシデント」が別の意味で使われることがあります。<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">基本情報技術者試験のシラバス</a>は、サービスマネジメントのインシデントを、サービスに対する計画外の中断や、品質の低下などと説明しています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">出来事</th><th className="border border-slate-200 px-2 py-2 text-left">セキュリティ</th><th className="border border-slate-200 px-2 py-2 text-left">サービス管理</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">サーバーの故障でサイトが止まった</td><td className="border border-slate-200 px-2 py-2">原因と影響を確認して判断</td><td className="border border-slate-200 px-2 py-2">該当</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">不正アクセスで顧客情報が流出した（サイトは稼働中）</td><td className="border border-slate-200 px-2 py-2">該当</td><td className="border border-slate-200 px-2 py-2">組織の定めによる</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">ランサムウェアで業務システムが止まった</td><td className="border border-slate-200 px-2 py-2">該当</td><td className="border border-slate-200 px-2 py-2">該当</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">分類は、2つの説明を基にした当サイトの整理です。実際の扱いは組織の規程で決まります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            障害の連絡を受けたときは、どちらの意味かを確かめることが大切です。サービス管理の考え方は<Link href="/knowledge/itil/" className="text-blue-600 hover:underline">ITILとは</Link>で説明しています。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">種類別の件数（2026年7〜9月）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JPCERT/CCの<a href="https://www.jpcert.or.jp/qr/2026/QR_FY2026-Q2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">四半期レポート</a>から、報告されたインシデントの件数をまとめました。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">種類</th><th className="border border-slate-200 px-2 py-2 text-right">件数</th><th className="border border-slate-200 px-2 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">フィッシングサイト</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">7,183</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">82.0％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">Webサイト改ざん</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">603</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">6.9％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">スキャン（弱点の探索）</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">264</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">3.0％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">マルウェアサイト</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">31</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.4％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">ランサムウェア</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">6</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.1％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">標的型攻撃</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">4</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.05％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">制御システム関連</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">1</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0.01％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">DoS・DDoS</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">0％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">その他</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">663</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">7.6％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-2 py-2">合計</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">8,755</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">100％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">割合は、件数から当サイトが計算しました。四捨五入のため、合計が100％にならない場合があります。JPCERT/CCに報告された件数で、国内で起きたすべての件数ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Webサイト改ざんは、前の四半期の181件から603件に増え、約3.3倍になりました。一方、フィッシングサイトは8,313件から7,183件に減っています。
          </p>
        </section>

        <section id="ransom" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">件数が少なくても被害が大きいランサムウェア</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            警察庁の<a href="https://www.npa.go.jp/publications/statistics/cybersecurity/data/R8kami/R08_kami_cyber_jousei.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">令和8年上半期の資料</a>によると、警察に報告されたランサムウェアの被害は123件で、半期の件数としては令和2年下半期以降で最多でした。JPCERT/CCの件数とは、集計の対象と期間が異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>被害を受けた組織の約6割が中小企業</li>
            <li>業種別では、製造業が約3割で最も多い</li>
            <li>侵入経路は、VPN機器が約5割</li>
            <li>復旧に総額1,000万円以上かかった組織が約6割</li>
            <li>1か月未満で復旧した組織は5割弱</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">侵入経路、費用、期間は、被害を受けた組織へのアンケートの結果です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            種類別の件数だけで、対策の優先順位を決めることはできません。起こる頻度と、起きたときの影響の両方で判断する必要があります。
          </p>
        </section>

        <section id="response" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">発生時の対応手順</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの手引きは、対応を3つの段階に分けています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">段階</th><th className="border border-slate-200 px-2 py-2 text-left">行うこと</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">1. 検知・初動対応</td><td className="border border-slate-200 px-2 py-2">責任者に報告し、体制を作る。被害が広がる可能性がある場合は、ネットワークの遮断や機器の隔離を行う</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">2. 報告・公表</td><td className="border border-slate-200 px-2 py-2">関係者への通知、必要に応じた公表、所管の省庁や警察などへの届出を行う</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">3. 復旧・再発防止</td><td className="border border-slate-200 px-2 py-2">原因の調査、証拠の保全、修正、復旧、再発を防ぐ対策を行う</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">最初に避けたい行動：あわてて電源を切る</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの手引きは、初動対応の注意点として、対象の機器の電源を切るなど、不用意な操作で記録を消さないよう求めています。ランサムウェアなどの感染では、まず機器の利用を止め、ネットワークから切り離します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            従業員の立場では、自分で原因を調べ始める前に、決められた窓口へ連絡することが先です。次の内容を控えておくと、担当者が状況を把握しやすくなります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>気づいた日時と、気づいたきっかけ</li>
            <li>対象の機器、アカウント、データ</li>
            <li>表示されたメッセージ（写真でも可）</li>
            <li>その後に行った操作</li>
          </ul>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">個人情報の漏えいなどの報告期限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人データの漏えい、滅失、毀損やそのおそれがあり、次のいずれかに当たる場合、民間の事業者は個人情報保護委員会への報告が義務付けられています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>要配慮個人情報（病歴など）が含まれる</li>
            <li>不正に利用されると財産的な被害が生じるおそれがある（クレジットカード番号など）</li>
            <li>不正の目的で行われたおそれがある（不正アクセス、盗難など）</li>
            <li>本人の数が1,000人を超える</li>
          </ul>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">報告</th><th className="border border-slate-200 px-2 py-2 text-left">期限</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">速報</td><td className="border border-slate-200 px-2 py-2">知った時点から概ね3〜5日以内（「速やかに」の目安）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">確報</td><td className="border border-slate-200 px-2 py-2">知った日から30日以内</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">確報（不正の目的によるおそれがある場合）</td><td className="border border-slate-200 px-2 py-2">知った日から60日以内</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：個人情報保護委員会「<a href="https://www.ppc.go.jp/personalinfo/legal/leakAction/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">漏えい等の対応とお役立ち資料</a>」「<a href="https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ガイドライン（通則編）</a>」。行政機関等では、人数などの要件が異なります。例外があるため、実際の判断は公式資料または専門家に確認してください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            速報の段階では、把握している内容を報告すればよいとされています。法人では、いずれかの部署が知った時点が、期限の数え始めの基準です。現場から責任者への連絡が遅れると、その分だけ準備の時間が短くなります。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">インシデント対応に関わる仕事</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            組織内で対応を担うチームは、CSIRT（シーサート）と呼ばれます。役割と必要なスキルは<Link href="/knowledge/csirt/" className="text-blue-600 hover:underline">CSIRTとは</Link>、全社の責任者は<Link href="/knowledge/ciso/" className="text-blue-600 hover:underline">CISOとは</Link>で説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            インフラやアプリの担当者も、ログの確認、切り離し、復旧で関わります。転職の際に対応経験を伝える場合は、前の勤務先の機密を出さず、担当した範囲と改善した手順に絞って説明してください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>JPCERT/CC「インシデントとは」：<a href="https://www.jpcert.or.jp/aboutincident.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jpcert.or.jp/aboutincident.html</a></li>
            <li>JPCERT/CC「四半期レポート」2026年度第2四半期：<a href="https://www.jpcert.or.jp/qr/2026/QR_FY2026-Q2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jpcert.or.jp/qr/2026/QR_FY2026-Q2.pdf</a></li>
            <li>IPA「中小企業のためのセキュリティインシデント対応の手引き」：<a href="https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0_app_incidenttebiki.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0_app_incidenttebiki.pdf</a></li>
            <li>IPA「基本情報技術者試験 シラバス Ver.1.9.2」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
            <li>警察庁「令和8年上半期におけるサイバー空間をめぐる脅威の情勢等について」：<a href="https://www.npa.go.jp/publications/statistics/cybersecurity/data/R8kami/R08_kami_cyber_jousei.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.npa.go.jp/publications/statistics/cybersecurity/data/R8kami/R08_kami_cyber_jousei.pdf</a></li>
            <li>個人情報保護委員会「漏えい等の対応とお役立ち資料」：<a href="https://www.ppc.go.jp/personalinfo/legal/leakAction/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ppc.go.jp/personalinfo/legal/leakAction/</a></li>
            <li>個人情報保護委員会「ガイドライン（通則編）」：<a href="https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "CSIRTとは", href: "/knowledge/csirt/" },
              { name: "CISOとは", href: "/knowledge/ciso/" },
              { name: "クラウドセキュリティとは", href: "/knowledge/cloud-security/" },
              { name: "セキュリティチェックシートとは", href: "/knowledge/security-check-sheet/" },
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
