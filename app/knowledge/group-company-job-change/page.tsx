import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "グループ会社への転職｜出向・転籍・自己応募の違いと、有給・雇用保険・退職金が引き継がれるかを法令で整理【2026年】";
const DESCRIPTION =
  "グループ会社への転職を、会社の命令による出向、同意して移る転籍、自分で応募する転職の3つに分けて比較しました。有給休暇・雇用保険・退職金が引き継がれるかを法令で確認し、確認項目と志望動機の例文を掲載しています。";
const URL = "/knowledge/group-company-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "type", label: "グループ会社へ移る3つの形" },
  { id: "data", label: "グループ内の移動はどのくらいあるか" },
  { id: "transfer", label: "有給・雇用保険・退職金は引き継がれるか" },
  { id: "merit", label: "グループ会社を選ぶ利点と注意点" },
  { id: "steps", label: "自分で応募するときの進め方" },
  { id: "tenseki", label: "転籍を提案されたときに確認すること" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "グループ会社への転職は転職回数に入りますか？",
    a: "自分で応募して退職・入社した場合は、契約する会社が変わるため転職に当たります。在籍型出向は元の会社との契約が続くため、転職には当たりません。職務経歴書には、出向・転籍・転職の別を書くと伝わりやすくなります。",
  },
  {
    q: "グループ会社へ移ると有給休暇はなくなりますか？",
    a: "自分で応募した転職では、元の会社の有給は退職日までに使い切る必要があります。新しい会社では、入社から6か月継続勤務し、8割以上出勤すると付与されます。入社時に前倒しで付与する会社もあります。",
  },
  {
    q: "転籍を断ることはできますか？",
    a: "転籍には原則として本人の個別の同意が必要なため、断ることができます。会社の命令による在籍型出向は、就業規則などに根拠があれば個別の同意が不要とされることがあります。",
  },
  {
    q: "グループ会社に落ちたら今の会社に知られますか？",
    a: "知られるかどうかは、グループ内で採用の情報を共有しているかによります。応募する前に、個人情報の取扱いに「グループ会社との共同利用」の記載があるかを確認してください。",
  },
];

export default function GroupCompanyJobChangePage() {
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
          { name: "グループ会社への転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">グループ会社への転職｜出向・転籍・自己応募の違いと引き継がれるもの</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】グループ会社でも別の法人なので、退職と入社が必要</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>グループ会社に自分で応募して移る場合、法律上は通常の転職と同じです。今の会社との契約を終え、新しい会社と労働契約を結びます。有給休暇や勤続年数は、自動では引き継がれません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・会社を通じて移る場合は、契約が残る「出向」と、契約が移る「転籍」に分かれます。</li>
              <li>・転籍には、原則として本人の個別の同意が必要です。</li>
              <li>・雇用保険の加入期間は、空白が1年以内で、基本手当などを受け取っていなければ通算されます。</li>
              <li>・退職金と有給休暇は会社ごとの規程によるため、移る前に書面で確認します。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            このページは、民法・労働契約法・労働基準法・雇用保険法・所得税法施行令の条文と、厚生労働省の調査を2026年12月18日に確認して作成しました。個別の扱いは、両方の会社の人事窓口で確認してください。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "民法・労働契約法・労働基準法・雇用保険法・所得税法施行令（e-Gov法令検索）",
            "厚生労働省「令和7年転職者実態調査」「令和7年雇用動向調査」",
            "厚生労働省「確かめよう労働条件」裁判例（配置転換・出向・転籍）",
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

        <section id="type" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">グループ会社へ移る3つの形</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">在籍型出向</th><th className="border border-slate-200 px-3 py-2 text-left">転籍（移籍出向）</th><th className="border border-slate-200 px-3 py-2 text-left">自分で応募する転職</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">きっかけ</td><td className="border border-slate-200 px-3 py-2">会社の命令</td><td className="border border-slate-200 px-3 py-2">会社の提案と本人の同意</td><td className="border border-slate-200 px-3 py-2">本人の応募</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">元の会社との契約</td><td className="border border-slate-200 px-3 py-2">続く</td><td className="border border-slate-200 px-3 py-2">終わる</td><td className="border border-slate-200 px-3 py-2">終わる（自分で退職する）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">移った先との契約</td><td className="border border-slate-200 px-3 py-2">結ぶ</td><td className="border border-slate-200 px-3 py-2">結ぶ</td><td className="border border-slate-200 px-3 py-2">結ぶ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">本人の同意</td><td className="border border-slate-200 px-3 py-2">就業規則などの根拠があれば、個別の同意なしに命じられることがある</td><td className="border border-slate-200 px-3 py-2">原則として個別の同意が必要</td><td className="border border-slate-200 px-3 py-2">本人の意思による</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">退職の手続き</td><td className="border border-slate-200 px-3 py-2">不要</td><td className="border border-slate-200 px-3 py-2">会社間の取り決めに沿って進める</td><td className="border border-slate-200 px-3 py-2">退職届を出し、引き継ぎを行う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">条件の決まり方</td><td className="border border-slate-200 px-3 py-2">出向の規程・出向契約</td><td className="border border-slate-200 px-3 py-2">転籍の同意書・転籍先の規程</td><td className="border border-slate-200 px-3 py-2">選考と労働条件通知書</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">民法625条1項、労働契約法14条、厚生労働省「確かめよう労働条件」が紹介する新日本製鐵事件（最高裁 平成15年4月18日）をもとに当サイトが整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            民法625条は、使用者が労働者の承諾なしに権利を第三者へ譲り渡せないと定めています。「グループ内の異動」と説明された場合も、契約の相手が変わるかを確認してください。出向の詳細は<Link href="/knowledge/shukko/" className="text-blue-600 hover:underline">出向とは</Link>で説明しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">グループ内の移動はどのくらいあるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社の主導で別の会社へ移る人は、転職者全体から見ると少数です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-right">今回</th><th className="border border-slate-200 px-3 py-2 text-right">前回・比較</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">直前の会社を離れた理由が「出向（移籍出向）」の転職者</td><td className="border border-slate-200 px-3 py-2 text-right">0.7％（令和7年）</td><td className="border border-slate-200 px-3 py-2 text-right">2.3％（令和2年）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職活動の方法が「出向・前の会社の斡旋」の転職者</td><td className="border border-slate-200 px-3 py-2 text-right">3.0％（令和7年）</td><td className="border border-slate-200 px-3 py-2 text-right">7.0％（令和2年）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">離職者のうち、理由が「出向」の人</td><td className="border border-slate-200 px-3 py-2 text-right">2.0％（令和7年）</td><td className="border border-slate-200 px-3 py-2 text-right">男性45〜49歳は6.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：上の2行は厚生労働省「令和7年転職者実態調査」表10・表12（12は複数回答）、3行目は「令和7年雇用動向調査」付属統計表3-1。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職者の離職理由は「自己都合」が81.3％です。グループ会社へ移りたい場合も、会社からの打診を待つだけでなく、公開されている求人を確認する方法が現実的です。
          </p>
        </section>

        <section id="transfer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有給・雇用保険・退職金は引き継がれるか</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">自分で応募する転職</th><th className="border border-slate-200 px-3 py-2 text-left">転籍</th><th className="border border-slate-200 px-3 py-2 text-left">根拠・確認先</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">年次有給休暇</td><td className="border border-slate-200 px-3 py-2">引き継がれない。入社から6か月後に付与</td><td className="border border-slate-200 px-3 py-2">会社間の取り決めによる</td><td className="border border-slate-200 px-3 py-2">労働基準法39条（同じ会社での継続勤務が条件）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険の加入期間</td><td className="border border-slate-200 px-3 py-2">条件を満たせば通算</td><td className="border border-slate-200 px-3 py-2">条件を満たせば通算</td><td className="border border-slate-200 px-3 py-2">雇用保険法22条3項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金の加入期間</td><td className="border border-slate-200 px-3 py-2">空白がなければ続く</td><td className="border border-slate-200 px-3 py-2">空白がなければ続く</td><td className="border border-slate-200 px-3 py-2">年金は会社ではなく個人の記録</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">退職金</td><td className="border border-slate-200 px-3 py-2">今の会社で精算</td><td className="border border-slate-200 px-3 py-2">精算する場合と、期間を通算する場合がある</td><td className="border border-slate-200 px-3 py-2">両社の退職金規程</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">試用期間</td><td className="border border-slate-200 px-3 py-2">設けられることがある</td><td className="border border-slate-200 px-3 py-2">同意書で確認</td><td className="border border-slate-200 px-3 py-2">労働条件通知書</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">雇用保険は空白1年以内なら通算</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            前の会社で雇用保険の資格を失ってから、次の会社で加入するまでが1年以内であれば、加入期間は通算されます。途中で基本手当などの支給を受けた場合、その前の期間は通算されません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">退職金を通算する場合の税金</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            転籍先が前の会社の勤務期間を含めて退職金を計算する場合、その期間を退職所得控除の勤続年数に加えられます（所得税法施行令69条）。前の会社で退職金を精算する場合は、その会社の勤務期間で控除額を計算します。どちらになるかで税額が変わることがあるため、転籍の同意書に書かれているかを確認してください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職金の計算は<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">退職金の仕組み</Link>、有給の付与日数は<Link href="/knowledge/paid-leave/" className="text-blue-600 hover:underline">有給休暇</Link>をご覧ください。
          </p>
        </section>

        <section id="merit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">グループ会社を選ぶ利点と注意点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">利点になりうること</th><th className="border border-slate-200 px-3 py-2 text-left">注意すること</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">事業や取引先、社内の用語に詳しい</td><td className="border border-slate-200 px-3 py-2">元の職場と取引が続き、関係が残る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">共通のシステムや制度を使っている場合がある</td><td className="border border-slate-200 px-3 py-2">給与・賞与・退職金の規程は会社ごとに異なる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">親会社の仕事を発注側・受注側の両方から理解できる</td><td className="border border-slate-200 px-3 py-2">親会社から子会社へ移ると、担当する工程や年収が変わることがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">グループ内の公募制度を使える場合がある</td><td className="border border-slate-200 px-3 py-2">応募の条件や、上司に知らされる時期を確認する必要がある</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム子会社への転職では、親会社の案件の割合と、外部の顧客向けの案件の割合を確認すると、入社後の仕事を想像しやすくなります。子会社の種類は<Link href="/knowledge/sier-types/" className="text-blue-600 hover:underline">SIerの種類</Link>で整理しています。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自分で応募するときの進め方</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>就業規則で、グループ内の公募制度、再雇用、競業避止、退職の申し出の期限を確認します。</li>
            <li>応募先の求人で、雇用主の会社名、給与、勤務地、出向の可能性を確認します。</li>
            <li>応募書類では、社内だけで通じる略語を、社外の人にも分かる言葉に直します。</li>
            <li>内定後に労働条件通知書を受け取り、有給と退職金の扱いを書面で確認します。</li>
            <li>条件に納得してから、今の会社に退職を申し出ます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            グループ会社の人事同士で情報が共有されるかは、会社によって異なります。在職中に知られたくない場合は、応募先に「現在の勤務先への連絡は控えてほしい」と伝えてください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">志望動機の例文（当サイト作成）</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            現在はグループの販売会社で、受発注システムの運用を担当しています。運用の中で、画面の作りが現場の作業時間を左右すると感じ、設計から関わりたいと考えるようになりました。御社はグループ各社の業務システムを開発されており、利用する側の経験を設計に生かせると考え、志望しました。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">退職を申し出るときの例文（当サイト作成）</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            グループの○○社に採用が決まり、○月○日付で退職したく、ご相談に参りました。異動ではなく、一度退職したうえでの入社となります。引き継ぎの計画をまとめましたので、ご確認をお願いいたします。
          </blockquote>
        </section>

        <section id="tenseki" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転籍を提案されたときに確認すること</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>元の会社に戻る約束があるか。口頭ではなく書面になっているか</li>
            <li>基本給・賞与・手当・年間休日がどう変わるか</li>
            <li>有給の残り日数と勤続年数が引き継がれるか</li>
            <li>退職金を精算するか、通算するか</li>
            <li>転籍先の主な取引先と業績</li>
            <li>断った場合の扱い</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            転籍の同意は、条件の書かれた書面を受け取り、持ち帰って考えてから返事をすることをおすすめします。不利益を示されて同意を迫られた場合は、都道府県労働局などの<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">総合労働相談コーナー</a>に相談できます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月18日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>民法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>労働契約法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>労働基準法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>雇用保険法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>所得税法施行令（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/340CO0000000096" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340CO0000000096</a></li>
            <li>厚生労働省「確かめよう労働条件」出向に関する裁判例：<a href="https://www.check-roudou.mhlw.go.jp/hanrei/haichi/syukkou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/hanrei/haichi/syukkou.html</a></li>
            <li>厚生労働省「令和7年転職者実態調査」離職理由：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-02.pdf</a></li>
            <li>厚生労働省「令和7年転職者実態調査」転職活動の方法：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-03.pdf</a></li>
            <li>厚生労働省「令和7年雇用動向調査」付属統計表：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-05.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-05.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "出向とは", href: "/knowledge/shukko/" },
              { name: "退職金の仕組み", href: "/knowledge/retirement-allowance/" },
              { name: "引き抜きによる転職", href: "/knowledge/poaching-job-change/" },
              { name: "SIerの種類", href: "/knowledge/sier-types/" },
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
