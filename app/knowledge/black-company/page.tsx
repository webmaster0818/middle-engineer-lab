import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ブラック企業の見分け方｜求人票・公的リスト・面接で確認する項目と、公表410件の内訳【2026年】";
const DESCRIPTION =
  "ブラック企業の見分け方を、求人票・公的な資料・面接の3段階で整理しました。厚生労働省の公表事案410件を当サイトが分類した結果から、公的リストでわかることと、わからないことをご説明します。";
const URL = "/knowledge/black-company/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "厚生労働省が挙げる特徴" },
  { id: "job", label: "応募前：求人票で確認する項目" },
  { id: "list", label: "公的リストの使い方と限界（公表410件の分類）" },
  { id: "industry", label: "業種別に見た違法な時間外労働の割合" },
  { id: "interview", label: "選考中：面接で確認する質問" },
  { id: "offer", label: "内定後：労働条件通知書で確認すること" },
  { id: "consult", label: "入社後に気付いた場合の相談先" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ブラック企業の公式リストはありますか？",
    a: "「ブラック企業」という名前の公的なリストはありません。厚生労働省が、労働基準関係法令違反に係る公表事案の一覧を毎月公開しています。約7割は安全衛生に関する違反です。",
  },
  {
    q: "年間休日は何日あれば安心ですか？",
    a: "日数だけで判断することはできません。年間休日数に加えて、残業時間、有給休暇の取得の状況、休日出勤の扱いをあわせて確認してください。",
  },
  {
    q: "求人がいつも出ている会社は避けるべきですか？",
    a: "それだけでは判断できません。事業の拡大による増員の場合もあります。面接で募集の背景と、同じ職種の直近の入社数・退職数を確認する方法があります。",
  },
  {
    q: "残業が月45時間を超えたら違法ですか？",
    a: "時間外労働の原則の上限は月45時間ですが、36協定に特別条項があれば、年6か月まで超えることが認められています。その場合も、月100時間未満などの上限があります。",
  },
];

export default function BlackCompanyPage() {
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
          { name: "ブラック企業の見分け方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ブラック企業の見分け方｜求人票・公的リスト・面接での確認項目</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ブラック企業の見分け方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>1つの情報だけで判断せず、求人票の賃金と労働時間の書き方、厚生労働省の公表事案、面接での回答の3つを照らし合わせる方法が確実です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省は「ブラック企業」を定義していません。一般的な特徴として、極端な長時間労働やノルマ、賃金不払残業やパワーハラスメントなどを挙げています</li>
              <li>・公表事案の約7割は安全衛生に関する違反です。長時間労働の違反は410件中29件で、リストに名前がないことは安心の根拠になりません</li>
              <li>・労働条件通知書の内容が事実と違う場合、労働者は直ちに契約を解除できます（労働基準法第15条第2項）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「ブラック企業」は法律の用語ではありません。そのため本記事では、特定の会社を名指しするのではなく、応募者が自分で確認できる項目と、その調べ方をご説明します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT業界全体の労働時間や離職率は、<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link>で統計を比べています。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "厚生労働省「労働基準関係法令違反に係る公表事案」（令和8年11月30日掲載、分類は当サイト集計）",
            "厚生労働省「長時間労働が疑われる事業場に対する令和7年度の監督指導結果」",
            "厚生労働省「確かめよう労働条件」・「令和7年雇用動向調査結果の概況」",
            "e-Gov法令検索（労働基準法）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省が挙げる特徴</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のサイト「確かめよう労働条件」は、ブラック企業について定義していないとしたうえで、一般的な特徴を3つ挙げています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>労働者に対し、極端な長時間労働やノルマを課す</li>
            <li>賃金不払残業やパワーハラスメントが横行するなど、企業全体のコンプライアンス意識が低い</li>
            <li>このような状況下で、労働者に対し過度の選別を行う</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            以下では、この3つにあてはまるおそれがないかを、応募前・選考中・内定後の順に確認します。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募前：求人票で確認する項目</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">確認すること</th><th className="border border-slate-200 px-3 py-2 text-left">注意したい書き方</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">固定残業代</td><td className="border border-slate-200 px-3 py-2">基本給と分けた金額、何時間分か、超えた分を追加で支払う旨の3点</td><td className="border border-slate-200 px-3 py-2">「月給30万円（残業代込み）」のように内訳がない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間・残業</td><td className="border border-slate-200 px-3 py-2">月の平均残業時間、変形労働時間制や裁量労働制の有無</td><td className="border border-slate-200 px-3 py-2">残業時間の記載がない、「アットホーム」など雰囲気の説明だけがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">休日</td><td className="border border-slate-200 px-3 py-2">年間休日数、週休2日制と完全週休2日制の区別</td><td className="border border-slate-200 px-3 py-2">「週休2日制」だけで、曜日や日数の説明がない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務と勤務地</td><td className="border border-slate-200 px-3 py-2">雇い入れ直後と、将来変わる範囲の両方</td><td className="border border-slate-200 px-3 py-2">範囲の記載がない、または「会社の定める業務」だけ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用形態</td><td className="border border-slate-200 px-3 py-2">正社員か、契約社員や業務委託か</td><td className="border border-slate-200 px-3 py-2">応募の段階で形態がはっきりしない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">固定残業代の3点は、厚生労働省のリーフレットの記載例にもとづきます。右の列は当サイトの整理で、あてはまる会社がすべて問題のある会社という意味ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            それぞれの欄の読み方は、<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>で詳しくご説明しています。客先で働く会社の場合は、<Link href="/knowledge/ses-identify/" className="text-blue-600 hover:underline">SESの見分け方</Link>もご確認ください。
          </p>
        </section>

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的リストの使い方と限界（公表410件の分類）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、労働基準関係法令に違反した疑いで送検し、公表した事案などを一覧にして、毎月更新しています。2026年11月30日掲載分には、1年間の410件が載っています。当サイトが違反法条の欄をもとに分類した結果は、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">違反の分野</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th><th className="border border-slate-200 px-3 py-2 text-left">内容の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働安全衛生法</td><td className="border border-slate-200 px-3 py-2 text-right">293件</td><td className="border border-slate-200 px-3 py-2 text-right">71.5％</td><td className="border border-slate-200 px-3 py-2">機械の安全装置、墜落の防止、労災の報告に関する違反</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最低賃金法</td><td className="border border-slate-200 px-3 py-2 text-right">68件</td><td className="border border-slate-200 px-3 py-2 text-right">16.6％</td><td className="border border-slate-200 px-3 py-2">定期賃金の不払い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働基準法</td><td className="border border-slate-200 px-3 py-2 text-right">48件</td><td className="border border-slate-200 px-3 py-2 text-right">11.7％</td><td className="border border-slate-200 px-3 py-2">違法な時間外労働、賃金の不払い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">最低賃金法と労働基準法の両方</td><td className="border border-slate-200 px-3 py-2 text-right">1件</td><td className="border border-slate-200 px-3 py-2 text-right">0.2％</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">（再掲）労働時間に関する第32条・第36条</td><td className="border border-slate-200 px-3 py-2 text-right">29件</td><td className="border border-slate-200 px-3 py-2 text-right">7.1％</td><td className="border border-slate-200 px-3 py-2">36協定の限度を超える残業など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「労働基準関係法令違反に係る公表事案」（令和7年11月1日〜令和8年10月31日公表分）。件数と割合は当サイトの集計です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>長時間労働に関する事案は29件しかありません。</strong>一方、同省が令和7年度に行った監督指導では、長時間労働が疑われる29,150事業場のうち11,228事業場（38.5％）で違法な時間外労働が見つかっています。一覧に載るのは、送検した事案と、労働局長が経営トップを指導して公表した事案です。是正の勧告を受けただけの会社は対象になりません。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>一覧に社名があれば、違反の内容と、その後の改善の説明を確認する</li>
            <li>一覧に社名がなくても、問題がないとは判断しない</li>
            <li>掲載はおおむね1年間で、送検は有罪の確定を意味しない（一覧には不起訴と書かれた事案もある）</li>
          </ul>
        </section>

        <section id="industry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種別に見た違法な時間外労働の割合</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">業種</th><th className="border border-slate-200 px-3 py-2 text-right">監督指導の対象</th><th className="border border-slate-200 px-3 py-2 text-right">違法な時間外労働</th><th className="border border-slate-200 px-3 py-2 text-right">割合（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">運輸交通業</td><td className="border border-slate-200 px-3 py-2 text-right">2,423</td><td className="border border-slate-200 px-3 py-2 text-right">1,326</td><td className="border border-slate-200 px-3 py-2 text-right">54.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">接客娯楽業</td><td className="border border-slate-200 px-3 py-2 text-right">3,116</td><td className="border border-slate-200 px-3 py-2 text-right">1,431</td><td className="border border-slate-200 px-3 py-2 text-right">45.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">4,567</td><td className="border border-slate-200 px-3 py-2 text-right">1,882</td><td className="border border-slate-200 px-3 py-2 text-right">41.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保健衛生業</td><td className="border border-slate-200 px-3 py-2 text-right">3,810</td><td className="border border-slate-200 px-3 py-2 text-right">1,460</td><td className="border border-slate-200 px-3 py-2 text-right">38.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">建設業</td><td className="border border-slate-200 px-3 py-2 text-right">2,421</td><td className="border border-slate-200 px-3 py-2 text-right">865</td><td className="border border-slate-200 px-3 py-2 text-right">35.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">その他の事業（情報処理サービス業、派遣業、警備業など）</td><td className="border border-slate-200 px-3 py-2 text-right">3,316</td><td className="border border-slate-200 px-3 py-2 text-right">1,137</td><td className="border border-slate-200 px-3 py-2 text-right">34.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">商業</td><td className="border border-slate-200 px-3 py-2 text-right">6,398</td><td className="border border-slate-200 px-3 py-2 text-right">2,133</td><td className="border border-slate-200 px-3 py-2 text-right">33.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合計（ほかの業種を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">29,150</td><td className="border border-slate-200 px-3 py-2 text-right">11,228</td><td className="border border-slate-200 px-3 py-2 text-right">38.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「長時間労働が疑われる事業場に対する令和7年度の監督指導結果」表1。単位は事業場。長時間労働が疑われる事業場を選んで行う調査のため、業種全体の違反率ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報処理サービス業を含む「その他の事業」でも、対象の約3分の1で違反が見つかっています。業種の印象だけで判断せず、会社ごとに確認することが大切です。
          </p>
        </section>

        <section id="interview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考中：面接で確認する質問</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「残業は多いですか」と聞くと、答えも「人によります」となりがちです。数字や仕組みを尋ねると、会社の管理の状況がわかります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">質問の例</th><th className="border border-slate-200 px-3 py-2 text-left">確認できること</th><th className="border border-slate-200 px-3 py-2 text-left">参考になる基準</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">配属予定の部署の、直近3か月の平均残業時間を教えてください</td><td className="border border-slate-200 px-3 py-2">部署ごとの数字を把握しているか</td><td className="border border-slate-200 px-3 py-2">時間外労働の原則の上限は、月45時間・年360時間</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">36協定の特別条項はありますか。昨年は何回使いましたか</td><td className="border border-slate-200 px-3 py-2">繁忙期の働き方</td><td className="border border-slate-200 px-3 py-2">特別条項があっても、年720時間以内、休日労働を含めて月100時間未満、2〜6か月平均で80時間以内</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間は、どのような方法で記録していますか</td><td className="border border-slate-200 px-3 py-2">自己申告か、入退室やPCの記録か</td><td className="border border-slate-200 px-3 py-2">監督指導では、4,045事業場が労働時間の把握について指導を受けた</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">このポジションを募集する背景を教えてください</td><td className="border border-slate-200 px-3 py-2">欠員の補充か、増員か</td><td className="border border-slate-200 px-3 py-2">欠員の場合は、前任者の在籍期間も確認する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">上限は労働基準法第36条、指導の件数は令和7年度の監督指導結果によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアの方は、<strong>新たな技術や商品の研究開発の業務は、時間外労働の上限規制の対象外</strong>である点にもご注意ください（労働基準法第36条第11項）。研究開発職に応募する場合は、社内で決めている上限を確認することをおすすめします。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            質問への回答だけで判断が難しい場合は、応募先の離職率が参考になります。令和7年の情報通信業の離職率は10.4％、全産業では13.7％でした（厚生労働省「雇用動向調査」）。
          </p>
        </section>

        <section id="offer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内定後：労働条件通知書で確認すること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社は、労働契約を結ぶときに、賃金や労働時間などの労働条件を明示しなければなりません（労働基準法第15条第1項）。承諾する前に書面を受け取り、求人票や面接での説明と比べます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>基本給と固定残業代の金額が、説明のとおりか</li>
            <li>試用期間の長さと、期間中の賃金</li>
            <li>業務の内容と勤務地が変わる範囲</li>
            <li>退職の手続きに関する記載</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            入社後に、明示された条件と事実が違うとわかった場合、労働者は直ちに労働契約を解除できます（同条第2項）。違いを説明できるよう、求人票と通知書は保存しておいてください。
          </p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社後に気付いた場合の相談先</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の同サイトは、新入社員が1人で会社と交渉するのは現実的に非常に難しいとして、外部の関係機関や労働組合への相談も有効な手段だと説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>残業代の不払いや違法な長時間労働：労働基準監督署</li>
            <li>ハラスメントや解雇を含む労働問題全般：都道府県労働局などの総合労働相談コーナー</li>
            <li>タイムカードの写し、業務の連絡の記録、給与明細は、相談の前にそろえておく</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            残業代の計算と相談の手順は<Link href="/knowledge/service-zangyo/" className="text-blue-600 hover:underline">サービス残業</Link>、転職活動の進め方は<Link href="/knowledge/regret/" className="text-blue-600 hover:underline">転職の後悔を防ぐ方法</Link>もあわせてご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「労働基準関係法令違反に係る公表事案」（PDF）：<a href="https://www.mhlw.go.jp/content/001725374.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001725374.pdf</a></li>
            <li>同 公表事案のホームページ掲載について（PDF）：<a href="https://www.mhlw.go.jp/kinkyu/dl/170510-02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/kinkyu/dl/170510-02.pdf</a></li>
            <li>厚生労働省「長時間労働が疑われる事業場に対する令和7年度の監督指導結果」（PDF）：<a href="https://www.mhlw.go.jp/content/11202000/001748780.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11202000/001748780.pdf</a></li>
            <li>厚生労働省「確かめよう労働条件」ブラック企業ってどんな会社なの？：<a href="https://www.check-roudou.mhlw.go.jp/qa/roudousya/zenpan/q4.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/qa/roudousya/zenpan/q4.html</a></li>
            <li>厚生労働省 募集時などに明示すべき労働条件のリーフレット（PDF）：<a href="https://www.mhlw.go.jp/content/001114110.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001114110.pdf</a></li>
            <li>厚生労働省「令和7年雇用動向調査結果の概況」（PDF）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf</a></li>
            <li>e-Gov法令検索（労働基準法）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT業界はブラックか", href: "/knowledge/it-industry-working-conditions/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "残業45時間は違法か", href: "/knowledge/overtime-45-hours/" },
              { name: "面接の逆質問", href: "/knowledge/reverse-questions/" },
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
