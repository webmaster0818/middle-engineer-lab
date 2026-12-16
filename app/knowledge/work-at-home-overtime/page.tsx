import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "仕事の持ち帰りは労働時間になる？認められる条件をIT職の事例と厚労省の資料で確認【2026年】";
const DESCRIPTION =
  "仕事の持ち帰り（持ち帰り残業）が労働時間に当たる条件を、厚生労働省の質疑応答・参考事例集で確認しました。ウェブデザイナーとIT技術者の事例、残す記録、残業代の計算例、断り方を整理しています。";
const URL = "/knowledge/work-at-home-overtime/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "rule", label: "労働時間に当たるかどうかの基準" },
  { id: "cases", label: "認められた例・認められなかった例" },
  { id: "telework", label: "テレワークとの違い" },
  { id: "record", label: "持ち帰った場合に残しておく記録" },
  { id: "calc", label: "残業代の計算例" },
  { id: "reduce", label: "持ち帰りを減らすために伝えること" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "仕事の持ち帰りは違法ですか？",
    a: "持ち帰り自体を一律に禁止する規定を、本記事で確認した法令と資料の中では確認していません。労働時間に当たる作業に賃金を支払わないことは労働基準法に反します。また、会社の規程で持ち帰りが禁止されている場合があるため、就業規則の確認が必要です。",
  },
  {
    q: "上司の指示がなくても労働時間と認められますか？",
    a: "認められることがあります。明確な指示がなくても、勤務時間内に終わらない業務量や締切などから、黙示の指示があったと判断された例があります。一方、持ち帰る必要がなかったとされ、認められなかった例もあります。",
  },
  {
    q: "休日に自宅でメールを確認する時間は労働時間ですか？",
    a: "対応を義務付けられ、実際に業務を行った時間は労働時間に当たることがあります。参考事例集では、自宅での待機中にときどきメールを確認するだけの時間について、すべてを労働時間とみることは適当ではないとした裁決が紹介されています。",
  },
  {
    q: "持ち帰り残業で体調を崩した場合、労災の対象になりますか？",
    a: "業務による負荷と認められれば対象になる可能性があります。労災の審査では、持ち帰りの時間が労働時間に当たるかどうかが個別に調べられるため、作業の記録を残しておくことが重要です。相談先は労働基準監督署です。",
  },
];

export default function WorkAtHomeOvertimePage() {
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
          { name: "仕事の持ち帰り" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">仕事の持ち帰りは労働時間になる？認められる条件をIT職の事例と厚労省の資料で確認</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】仕事の持ち帰りが労働時間に当たる条件</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>自宅での作業でも、会社から義務付けられた場合や、持ち帰らざるを得ない状況に置かれていた場合は、労働時間に当たることがあります。自分の判断で持ち帰った作業は、労働時間と認められないことがあります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省の参考事例集は、持ち帰りを義務付けられ、または余儀なくされたことと、客観的な資料で成果を特定できることを判断の要点としています</li>
              <li>・上司の明確な指示がなくても、業務量や締切から「黙示の指示」があったと判断された裁判例があります</li>
              <li>・パソコンのログ、メールの送信記録、ファイルの更新記録、成果物が判断の材料になります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            持ち帰った仕事が労働時間に当たるかどうかは、作業した場所ではなく、会社の指揮命令の下に置かれていたかどうかで決まります。本記事では、厚生労働省が公表している資料をもとに、判断の考え方と、IT職の事例で分かれ目になった点を整理しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働時間に当たるのに賃金が支払われない場合の計算や請求期限は、<Link href="/knowledge/service-zangyo/" className="text-blue-600 hover:underline">サービス残業は違法</Link>で詳しくご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "厚生労働省 労働時間の認定に係る質疑応答・参考事例集",
            "厚生労働省 労働時間の適正な把握に関するガイドライン・テレワークガイドライン",
            "労働基準法（e-Gov 法令API）",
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

        <section id="rule" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働時間に当たるかどうかの基準</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」は、労働時間を「使用者の指揮命令下に置かれている時間」とし、使用者の明示または黙示の指示によって業務に従事する時間は労働時間に当たるとしています。就業規則などの定めではなく、実態から客観的に判断されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            持ち帰り残業については、同省の「労働時間の認定に係る質疑応答・参考事例集」（令和3年3月）の問11が、次の2つを満たす場合に労働時間に当たると考えられるとしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>自宅などに仕事を持ち帰って行うことを、使用者に義務付けられ、または余儀なくされていたことが確認できる</li>
            <li>客観的な資料によって、持ち帰り残業の成果が特定できる</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">この事例集は、脳・心臓疾患と精神障害の労災認定で労働時間を調べるための業務参考資料です。残業代の請求では個別の事情によって判断が異なることがあります。</p>
        </section>

        <section id="cases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">認められた例・認められなかった例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            事例集に掲載されている参考事例・裁判例・裁決から、持ち帰りや自宅での作業に関するものを整理しました。参考事例の会社名・人名は架空のものとされています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">事例</th><th className="border border-slate-200 px-3 py-2 text-left">自宅での作業</th><th className="border border-slate-200 px-3 py-2 text-left">判断</th><th className="border border-slate-200 px-3 py-2 text-left">分かれ目になった点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ウェブデザイナー（参考事例5）</td><td className="border border-slate-200 px-3 py-2">帰り際に上司から、翌日午前の会議資料を作るよう指示された</td><td className="border border-slate-200 px-3 py-2">労働時間に当たる</td><td className="border border-slate-200 px-3 py-2">上司の指示があり、実際に資料を作成したことが確認できた</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ウェブデザイナー（参考事例5）</td><td className="border border-slate-200 px-3 py-2">上記以外の日の持ち帰り</td><td className="border border-slate-200 px-3 py-2">労働時間に当たらない</td><td className="border border-slate-200 px-3 py-2">具体的な業務命令がなく、成果物や作業にかかった時間が明らかにならなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT技術者（参考事例7）</td><td className="border border-slate-200 px-3 py-2">電話当番の日に、6時から6時30分までシステムの保守確認をした</td><td className="border border-slate-200 px-3 py-2">労働時間に当たる</td><td className="border border-slate-200 px-3 py-2">業務命令として行われていた</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IT技術者（参考事例7）</td><td className="border border-slate-200 px-3 py-2">緊急対応の電話当番で待機した</td><td className="border border-slate-200 px-3 py-2">労働時間に当たらない</td><td className="border border-slate-200 px-3 py-2">制約が少なく、実際の対応は2か月に1回程度だった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">広域ルート営業（参考事例2）</td><td className="border border-slate-200 px-3 py-2">直行直帰で働き、月報や日報を自宅や宿泊先で作成した</td><td className="border border-slate-200 px-3 py-2">労働時間に当たる</td><td className="border border-slate-200 px-3 py-2">自宅などで行うことが当然に予定されており、黙示の指示があったとされた</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">神戸地裁 平成16年6月10日判決</td><td className="border border-slate-200 px-3 py-2">全社発表の準備を自宅のパソコンで繰り返し行った</td><td className="border border-slate-200 px-3 py-2">黙示の業務命令があったと認められた</td><td className="border border-slate-200 px-3 py-2">修正を求められる一方、勤務時間内に作業時間が確保されていなかった（上司の明確な指示がなかった別の発表準備は業務と認められていない）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働保険審査会 平成25年労第223号</td><td className="border border-slate-200 px-3 py-2">持ち帰って資料を作成したと主張した</td><td className="border border-slate-200 px-3 py-2">主張は採用されなかった</td><td className="border border-slate-200 px-3 py-2">更新日時などの客観的な資料と、業務命令を裏付ける資料がなかった</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「労働時間の認定に係る質疑応答・参考事例集」問11・問12・事例2・事例5・事例7を当サイトが要約しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じウェブデザイナーの事例でも、指示と成果物が確認できた日だけが労働時間と判断されています。退勤後にパソコンへログインした記録やメールの送信履歴があっても、それだけでは継続して作業していた時間を特定できないとされた点が参考になります。
          </p>
        </section>

        <section id="telework" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">テレワークとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社が認めたテレワークの時間は、自宅で行う場合でも、使用者の指揮命令下に置かれていれば労働時間に当たります（同事例集 問12）。一方、持ち帰りは会社が把握していない作業になりやすく、労働時間として申告されないまま残ることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のテレワークガイドラインは、自己申告で労働時間を把握する場合、申告できる時間外労働に上限を設けるなど、適正な申告を妨げる措置を講じてはならないとしています。また、時間外の業務指示や報告のメールが長時間労働の要因になり得るとして、時間外のメール送付の自粛を命じることなどを有効な対策に挙げています。
          </p>
        </section>

        <section id="record" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">持ち帰った場合に残しておく記録</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            事例集が調査の際に収集するとしている資料をもとに、エンジニアが残しやすい記録を整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認される内容</th><th className="border border-slate-200 px-3 py-2 text-left">残しておくもの</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">会社の指示があったか</td><td className="border border-slate-200 px-3 py-2">依頼のメールやチャット、締切が書かれたチケット、会議の議事録</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">持ち帰らざるを得なかったか</td><td className="border border-slate-200 px-3 py-2">担当業務の一覧と見積もり時間、残業の制限を示す社内通知、上司への相談の記録</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">いつ作業したか</td><td className="border border-slate-200 px-3 py-2">パソコンや社内システムへのアクセス記録、メールの送信時刻、コミットやファイルの更新日時</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">何を作ったか</td><td className="border border-slate-200 px-3 py-2">提出した資料、作成したコード、レビューの依頼</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            顧客情報やソースコードを、許可なく私用のパソコンや個人のクラウドに保存することは避けてください。就業規則や秘密保持の定めに反するおそれがあります。記録は、作業した日時・内容・指示した人を自分でまとめる方法でも残せます。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">残業代の計算例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働時間に当たり、1日8時間または1週40時間を超える場合は、通常の賃金の2割5分以上を割増しした賃金の支払いが必要です（労働基準法第32条・第37条）。月給40万円、1か月の所定労働時間160時間の場合を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">計算</th><th className="border border-slate-200 px-3 py-2 text-right">金額</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1時間当たりの賃金</td><td className="border border-slate-200 px-3 py-2">40万円÷160時間</td><td className="border border-slate-200 px-3 py-2 text-right">2,500円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">時間外の賃金（2割5分増し）</td><td className="border border-slate-200 px-3 py-2">2,500円×1.25</td><td className="border border-slate-200 px-3 py-2 text-right">3,125円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">持ち帰りが月10時間ある場合</td><td className="border border-slate-200 px-3 py-2">3,125円×10時間</td><td className="border border-slate-200 px-3 py-2 text-right">月31,250円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">36か月続いた場合</td><td className="border border-slate-200 px-3 py-2">31,250円×36か月</td><td className="border border-slate-200 px-3 py-2 text-right">1,125,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。家族手当・通勤手当など計算から除く手当はないものとし、固定残業代や深夜の割増は考慮していません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金を請求できる期間は、法律上は5年ですが、当分の間は3年とされています（労働基準法第115条・第143条第3項）。管理監督者や裁量労働制の方は扱いが異なります。<Link href="/knowledge/kanrishoku/" className="text-blue-600 hover:underline">管理職の範囲</Link>・<Link href="/knowledge/discretionary-work/" className="text-blue-600 hover:underline">裁量労働制</Link>もご確認ください。
          </p>
        </section>

        <section id="reduce" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">持ち帰りを減らすために伝えること</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>作業量と時間を示して相談する</strong>：「この作業は6時間かかる見込みで、今日の残り時間は2時間です」のように、数値で伝えます</li>
            <li><strong>優先順位を上司に決めてもらう</strong>：「AとBのどちらを先に進めますか」と確認し、後回しにする作業を合意します</li>
            <li><strong>持ち帰りが必要なら、事前に残業として申請する</strong>：「自宅で2時間作業が必要です。残業として申請してよろしいでしょうか」と、作業の前に確認します</li>
            <li><strong>改善しない場合は外部に相談する</strong>：残業代の未払いは労働基準監督署、職場の問題全般は総合労働相談コーナーに相談できます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            持ち帰りが常態化しており、相談しても業務量が変わらない場合は、働き方の見直しとして転職も選択肢になります。残業の実態を求人や面接で確認する方法は、<Link href="/purpose/no-overtime/" className="text-blue-600 hover:underline">残業の少ない企業への転職</Link>と<Link href="/knowledge/overtime-45-hours/" className="text-blue-600 hover:underline">残業45時間は違法か</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「労働時間の認定に係る質疑応答・参考事例集の活用について」（令和3年3月30日 基補発0330第1号、PDF）：<a href="https://www.mhlw.go.jp/content/000900451.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/000900451.pdf</a></li>
            <li>厚生労働省「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」（PDF）：<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf</a></li>
            <li>厚生労働省「テレワークの適切な導入及び実施の推進のためのガイドライン」（PDF）：<a href="https://www.mhlw.go.jp/content/000759469.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/000759469.pdf</a></li>
            <li>e-Gov 法令検索「労働基準法」（第32条・第37条・第115条・第143条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>厚生労働省「総合労働相談コーナーのご案内」：<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "サービス残業は違法", href: "/knowledge/service-zangyo/" },
              { name: "残業45時間は違法か", href: "/knowledge/overtime-45-hours/" },
              { name: "裁量労働制で働く", href: "/knowledge/discretionary-work/" },
              { name: "残業の少ない企業への転職", href: "/purpose/no-overtime/" },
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
