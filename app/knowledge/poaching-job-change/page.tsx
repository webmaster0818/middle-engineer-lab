import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "引き抜き転職は違法？｜誘われた側・誘う側のリスクと裁判例、SES・派遣の引き抜き禁止の扱い【2026年】";
const DESCRIPTION =
  "引き抜きによる転職は違法なのかを、民法・労働契約法と4件の裁判例から整理しました。誘われた側と誘う側の注意点、派遣とSESの引き抜き禁止条項の違い、応じる前の確認項目、知人経由の転職の割合も掲載しています。";
const URL = "/knowledge/poaching-job-change/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "side", label: "誘われた側と誘う側で異なるリスク" },
  { id: "case", label: "引き抜きが争われた4件の裁判例" },
  { id: "ses", label: "派遣・SESの「引き抜き禁止」の扱い" },
  { id: "data", label: "知人の誘いや会社のつながりで転職した人の割合" },
  { id: "check", label: "引き抜きの誘いに応じる前の確認項目" },
  { id: "tell", label: "退職時の伝え方" },
  { id: "agent", label: "転職エージェントによる勧誘の制限" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "引き抜きで転職すると、転職した本人が訴えられますか？",
    a: "誘いに応じて転職すること自体は、違法ではありません。ただし、有効な競業避止義務に反した場合や、秘密情報を持ち出した場合は、責任を問われるおそれがあります。会社から書面で警告を受けた場合は、弁護士にご相談ください。",
  },
  {
    q: "元同僚を転職先に誘うのは違法ですか？",
    a: "直ちに違法になるものではありません。裁判例では、地位や人数、会社への影響、勧誘の方法などを総合して、社会的相当性を逸脱した場合に違法と判断されています。管理職が部下をまとめて誘う場合などは、特に慎重な対応が必要です。",
  },
  {
    q: "SESの常駐先に引き抜かれて転職できますか？",
    a: "本人の転職が法律で一律に禁止されているわけではありません。ただし、常駐先と所属会社の契約に引き抜きを禁じる条項があると、常駐先が採用を見送る場合があります。誓約書の内容とあわせて、常駐先の採用担当者にご確認ください。",
  },
  {
    q: "派遣先から直接雇用の誘いを受けました。派遣会社は止められますか？",
    a: "派遣元が、正当な理由なく、雇用関係の終了後に派遣先に雇用されることを禁止する契約を結ぶことは、労働者派遣法第33条で認められていません。契約期間の途中で移る場合は、派遣契約と雇用契約の終了時期を派遣元に確認する必要があります。",
  },
];

export default function PoachingJobChangePage() {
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
          { name: "引き抜き転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">引き抜き転職は違法？｜誘われた側・誘う側のリスクと裁判例、SES・派遣の引き抜き禁止の扱い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】引き抜きによる転職は違法か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>誘いを受けて転職すること自体は、違法ではありません。問題になりやすいのは誘う側で、在職中に部下などを大量に、会社に隠して計画的に引き抜いた場合などに、社会的相当性を逸脱したとして損害賠償責任が認められた裁判例があります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・誘われて転職する人は、期間の定めのない雇用であれば、退職の申入れから2週間で契約を終了できます（民法第627条）</li>
              <li>・派遣社員が派遣契約の終了後に派遣先へ就職することを、派遣元が正当な理由なく禁止する契約は、労働者派遣法第33条で認められていません</li>
              <li>・転職に応じる前に、労働条件を書面で受け取り、競業避止と秘密保持の誓約の内容を確認することをおすすめします</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            取引先や元同僚から転職に誘われた場合に、法的な問題がないかを確認したい方に向けて、法令と裁判例を整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は一般的な情報の提供を目的としており、個別の事案について法的な判断を示すものではありません。会社から警告を受けた場合や、ほかの社員を誘う予定がある場合は、弁護士にご相談ください。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "民法・労働契約法・労働者派遣法（e-Gov 法令検索）",
            "労働新聞社・＠IT・慶應義塾大学・同志社大学による裁判例の解説",
            "厚生労働省 確かめよう労働条件「競業避止義務」",
            "厚生労働省 令和7年転職者実態調査（個人票）第23表",
            "厚生労働省 職業紹介事業に関する資料",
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

        <section id="side" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">誘われた側と誘う側で異なるリスク</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">立場</th><th className="border border-slate-200 px-3 py-2 text-left">主な論点</th><th className="border border-slate-200 px-3 py-2 text-left">確認すること</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">誘われて転職する人</td><td className="border border-slate-200 px-3 py-2">転職は原則として自由。競業避止の誓約、秘密情報の持ち出しは別の問題になる</td><td className="border border-slate-200 px-3 py-2">誓約書、就業規則、退職の申出時期</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">在職中に同僚を誘う人</td><td className="border border-slate-200 px-3 py-2">労働契約上の誠実義務（労働契約法第3条第4項）に反しないか</td><td className="border border-slate-200 px-3 py-2">誘う人数・方法・時期、自分の役職</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">退職後に元同僚を誘う人</td><td className="border border-slate-200 px-3 py-2">社会的相当性を逸脱した方法であれば、不法行為（民法第709条）となる余地がある</td><td className="border border-slate-200 px-3 py-2">退職時の誓約書、秘密情報の利用の有無</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">引き抜く企業</td><td className="border border-slate-200 px-3 py-2">引き抜きの方法によっては、企業も不法行為責任を負う場合がある</td><td className="border border-slate-200 px-3 py-2">取引先との契約、採用の手順</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">労働契約法・民法の条文と、次の節の裁判例をもとに当サイトが整理（2026年12月17日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人の転職と、ほかの社員への勧誘は分けて考える必要があります。誘いに応じて自分だけが転職する場合と、自分が同僚に声をかけて集団で移る場合では、問題になる範囲が異なります。
          </p>
        </section>

        <section id="case" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">引き抜きが争われた4件の裁判例</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">裁判例</th><th className="border border-slate-200 px-3 py-2 text-left">事案の概要</th><th className="border border-slate-200 px-3 py-2 text-left">裁判所の判断</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">東京地裁 平成3年2月25日（ラクソン等事件）</td><td className="border border-slate-200 px-3 py-2">英会話教室の取締役営業本部長が、部下を連れて競業会社へ移籍</td><td className="border border-slate-200 px-3 py-2">単なる転職の勧誘の域を超え、社会的相当性を逸脱した方法だったとして、本人と競業会社の責任を肯定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">東京地裁 平成17年9月27日（アイメックス事件）</td><td className="border border-slate-200 px-3 py-2">従業員の引き抜きをめぐり、会社が損害賠償を請求</td><td className="border border-slate-200 px-3 py-2">請求を棄却</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">東京地裁 平成19年4月27日（リアルゲート事件）</td><td className="border border-slate-200 px-3 py-2">プログラマーなどを派遣する会社で、子会社の代表者らが移籍を勧誘</td><td className="border border-slate-200 px-3 py-2">共同不法行為を肯定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">東京地裁 令和2年3月6日</td><td className="border border-slate-200 px-3 py-2">ソフトウェア開発企業の東京支店の全員が転職し、支店が閉鎖</td><td className="border border-slate-200 px-3 py-2">社会的相当性を逸脱したとは認められないとして、会社の請求を否定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：労働新聞社の判例解説、慶應義塾大学の判例研究、同志社法学、＠IT の判決解説。リンクは記事末尾に掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和2年の判決は、同業他社への引き抜き行為について、労働者の転職の自由に照らすと直ちに違法とはいえないとしたうえで、企業の正当な利益を考慮することなく、著しく背信的な方法で行われ、社会的相当性を逸脱した場合には違法となる、という考え方を示しています。支店の全員が転職した事案でも、人数だけで違法とは判断されていません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">違法かどうかの判断で考慮される事情</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>転職する従業員の地位、待遇、人数</li>
            <li>転職が会社に及ぼす影響</li>
            <li>勧誘の方法（退職時期を予告したか、秘密に進めたか、計画的だったか など）</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同志社法学に引用された裁判例の判断枠組みを当サイトが要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらの事情を総合して判断するため、「何人までなら問題ない」という基準は示されていません。管理職が部下に声をかける場合は、一般の社員より慎重な対応が必要です。
          </p>
        </section>

        <section id="ses" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">派遣・SESの「引き抜き禁止」の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            客先に常駐するエンジニアが、常駐先の企業から入社を誘われることがあります。派遣とSES（準委任契約）では、適用される法律が異なります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">派遣</th><th className="border border-slate-200 px-3 py-2 text-left">SES（準委任契約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働者を縛る契約</td><td className="border border-slate-200 px-3 py-2">派遣元は、正当な理由なく、雇用関係の終了後に派遣先に雇用されることを禁止する契約を結べない（労働者派遣法第33条第1項）</td><td className="border border-slate-200 px-3 py-2">同条は派遣元事業主に関する規定のため、直接は適用されない。誓約の有効性は、競業避止と同様に個別に判断される</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業間の契約</td><td className="border border-slate-200 px-3 py-2">派遣先との間でも、正当な理由なく同様の禁止を定められない（同条第2項）</td><td className="border border-slate-200 px-3 py-2">企業間の契約に、社員の引き抜きを禁じる条項が置かれることがある。契約の当事者は企業であり、社員本人ではない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">本人の確認事項</td><td className="border border-slate-200 px-3 py-2">派遣契約と雇用契約の終了時期</td><td className="border border-slate-200 px-3 py-2">入社時・退職時の誓約書、就業規則の競業避止規定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：労働者派遣法第33条（e-Gov 法令検索）。SESの欄は契約の一般的な構造に基づく当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SESの場合、常駐先の企業が、所属会社との契約を理由に採用を見送ることがあります。本人に契約違反がなくても選考が止まる可能性があるため、誘いを受けたときは、常駐先の採用担当者に「所属会社との契約で採用に制限がないか」を確認すると確実です。SESからの転職の進め方は<Link href="/career/ses-to-jigyo/" className="text-blue-600 hover:underline">SESから自社開発への転職</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">競業避止の誓約をしている場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「確かめよう労働条件」では、競業の制限が合理的な範囲を超え、職業選択の自由を不当に拘束する場合は、公序良俗に反して無効になると説明しています。誓約の見方は<Link href="/knowledge/non-compete/" className="text-blue-600 hover:underline">競業避止義務と転職</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">知人の誘いや会社のつながりで転職した人の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「引き抜き」の件数を示す公的統計は、確認できませんでした。近い数値として、厚生労働省「令和7年転職者実態調査」から、現在の勤め先への就職経路（複数回答）を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">縁故（知人・友人等）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">19.5％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">直前の勤め先が情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">21.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直前の役職が課長相当職</td><td className="border border-slate-200 px-3 py-2 text-right">19.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">直前の役職が部長相当職以上</td><td className="border border-slate-200 px-3 py-2 text-right">24.6％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査（個人票）」第23表（2026年12月17日確認）。縁故には、引き抜き以外の紹介も含まれます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            直前の役職が部長相当職以上の人は24.6％で、全体より5.1ポイント高くなっています。また、直前の勤め先が情報通信業の人では、「出向・前の会社の斡旋」が6.1％（全体2.4％）、「民間の職業紹介機関」が29.0％（同14.7％）でした。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">引き抜きの誘いに応じる前の確認項目</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>労働条件を書面で受け取る</strong>：口頭で示された年収や役職は、労働条件通知書で確認します。確認項目は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談で聞くこと</Link>にまとめています。</li>
            <li><strong>正式な選考の有無を確認する</strong>：誘った人に採用の権限がない場合、面接で不採用になる可能性があります。内定が書面で出るまで、退職を申し出ないことをおすすめします。</li>
            <li><strong>誓約書と就業規則を読む</strong>：競業避止、秘密保持、退職の申出時期の3点を確認します。</li>
            <li><strong>他社の条件と比較する</strong>：1社だけでは提示額が相場に合うか判断しにくいため、<Link href="/salary/" className="text-blue-600 hover:underline">年代別・職種別の年収相場</Link>や他社の求人と比べます。</li>
            <li><strong>誘ってくれた人が退職した場合も想定する</strong>：その人がいなくても働き続けたい会社かどうかを検討します。</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">転職時に避けたい行動</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ソースコード、設計書、顧客名簿などを持ち出す（<Link href="/knowledge/source-code-copyright/" className="text-blue-600 hover:underline">ソースコードの著作権と持ち出し</Link>）</li>
            <li>在職中に、勤務時間や社内の連絡手段を使って同僚を勧誘する</li>
            <li>引き継ぎをせずに、複数人で同じ日に退職する</li>
            <li>転職先の社名や条件を社内で広める</li>
          </ul>
        </section>

        <section id="tell" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">退職時の伝え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職の際に、誘った人や転職先の名前を会社に伝える義務は、法律に定められていません。転職先を尋ねられた場合は、「退職後に落ち着きましたらご連絡します」と答える方法があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            以下は当サイトが作成した文例です。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            新しい環境で経験を広げたいと考え、2月末で退職させていただきたくご相談いたしました。担当業務の引き継ぎは、後任の方が決まり次第、資料と打ち合わせで進めます。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            誓約書で競業避止や転職先の届出を約束している場合は、事実と異なる説明を避け、対応に迷うときは弁護士にご相談ください。退職の手順は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">退職の進め方</Link>でご説明しています。
          </p>
        </section>

        <section id="agent" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職エージェントによる勧誘の制限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            人材紹介会社にも、勧誘に関する制限があります。厚生労働省は、紹介会社が自らの紹介で就職した人（期間の定めのない雇用に限る）に対し、就職した日から2年間は転職の勧奨を行ってはならないとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            紹介会社やヘッドハンターから連絡を受けた場合の見方は、<Link href="/knowledge/scout/" className="text-blue-600 hover:underline">スカウト・ヘッドハンティングの活用方法</Link>をご確認ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>労働新聞社「ラクソン等事件」：<a href="https://www.rodo.co.jp/precedent/149790/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rodo.co.jp/precedent/149790/</a></li>
            <li>慶應義塾大学「判例研究（ラクソン等事件）」：<a href="https://aslp.law.keio.ac.jp/pdf/AN00224504-20060728-0067.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aslp.law.keio.ac.jp/pdf/AN00224504-20060728-0067.pdf</a></li>
            <li>労働新聞社「リアルゲート事件」：<a href="https://www.rodo.co.jp/precedent/49434/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.rodo.co.jp/precedent/49434/</a></li>
            <li>同志社法学（アイメックス事件の研究）：<a href="https://doshisha.repo.nii.ac.jp/record/19908/files/028003190009.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://doshisha.repo.nii.ac.jp/record/19908/files/028003190009.pdf</a></li>
            <li>＠IT「東京支店全員転職の裁判例の解説」：<a href="https://atmarkit.itmedia.co.jp/ait/articles/2209/05/news009.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://atmarkit.itmedia.co.jp/ait/articles/2209/05/news009.html</a></li>
            <li>厚生労働省 確かめよう労働条件「競業避止義務」：<a href="https://www.check-roudou.mhlw.go.jp/hanrei/kyougyou/kyougyou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/hanrei/kyougyou/kyougyou.html</a></li>
            <li>e-Gov 法令検索「労働者派遣法」：<a href="https://laws.e-gov.go.jp/law/360AC0000000088" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/360AC0000000088</a></li>
            <li>e-Gov 法令検索「労働契約法」：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov 法令検索「民法」：<a href="https://laws.e-gov.go.jp/law/129AC0000000089" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/129AC0000000089</a></li>
            <li>e-Stat「令和7年転職者実態調査（個人票）第23表」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505233" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505233</a></li>
            <li>厚生労働省「職業紹介事業に関する資料（就職後2年間の転職勧奨の禁止）」：<a href="https://www.mhlw.go.jp/content/11600000/001603370.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001603370.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "競業避止義務と転職", href: "/knowledge/non-compete/" },
              { name: "スカウトの活用方法", href: "/knowledge/scout/" },
              { name: "出向と転籍", href: "/knowledge/shukko/" },
              { name: "退職の進め方", href: "/knowledge/resignation/" },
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
