import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "早期退職の理由の伝え方｜面接・履歴書・退職届の文例と、募集の種類で変わる雇用保険の扱い【2026年】";
const DESCRIPTION =
  "早期退職の理由は、会社の募集に応じた事実と次の仕事で取り組みたいことを分けて伝えます。面接・履歴書・退職届の文例、早期退職優遇制度・希望退職・退職勧奨で異なる雇用保険の扱い、退職給付額の統計を整理しました。";
const URL = "/knowledge/early-retirement-reason/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "types", label: "早期退職の4つの種類と伝え方の違い" },
  { id: "interview", label: "面接での伝え方：3つの要素と文例" },
  { id: "ng", label: "避けたい伝え方と言い換え" },
  { id: "documents", label: "履歴書・職務経歴書・退職届の書き方" },
  { id: "insurance", label: "雇用保険の扱い：同じ早期退職でも給付日数が変わる" },
  { id: "data", label: "統計で見る早期退職：割合・退職給付額・募集企業数" },
  { id: "check", label: "応募する前に確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "早期退職は履歴書に「一身上の都合」と書いてもよいですか？",
    a: "自分の判断による定年前の退職であれば「一身上の都合により退職」と書けます。会社の募集や勧奨に応じた場合は、「早期退職優遇制度の利用により退職」「希望退職者の募集に応じ退職」など、実際の経緯に合わせた書き方のほうが、面接での説明や離職票と食い違いません。",
  },
  {
    q: "早期退職は会社都合になりますか？",
    a: "募集の種類によって異なります。ハローワークの案内では、退職勧奨を受けた離職は特定受給資格者の範囲に含まれますが、従来から恒常的に設けられている早期退職優遇制度等に応募した場合は該当しません。退職勧奨に該当しない人員整理等の希望退職募集に応じた場合は、特定理由離職者の範囲に含まれます。判定はハローワークが行います。",
  },
  {
    q: "早期退職の理由は転職で不利になりますか？",
    a: "採用の判断は企業によって異なるため、一律には言えません。東京商工リサーチの集計では、2026年1月から11月10日までに募集が判明した上場28社のうち18社は直近決算が黒字でした。募集に応じた事実を簡潔に述べ、次の仕事で何に取り組むかを具体的に説明することをお勧めします。",
  },
  {
    q: "早期退職の退職金は自己都合よりどれくらい多いですか？",
    a: "令和5年就労条件総合調査では、勤続20年以上かつ45歳以上の大学・大学院卒の場合、早期優遇の1人平均退職給付額は2,266万円、自己都合は1,441万円で、差は825万円です。勤続年数や賃金の構成が異なるため、差がそのまま割増額を示すものではありません。",
  },
];

export default function EarlyRetirementReasonPage() {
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
          { name: "早期退職の理由" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">早期退職の理由の伝え方｜面接・履歴書・退職届の文例と、募集の種類で変わる雇用保険の扱い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】早期退職の理由はどう伝えるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>会社の募集に応じて早期退職した場合は、「募集に応じた」という事実を短く述べ、応募を決めた自分の理由と、次の仕事で取り組みたいことを続けて伝えます。募集の背景を伏せる必要はありませんが、前の会社への不満を中心にしないことが大切です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・履歴書は「早期退職優遇制度の利用により退職」「希望退職者の募集に応じ退職」など、制度の名称に合わせて書くと、面接での説明と一致します</li>
              <li>・雇用保険では、退職勧奨による離職は特定受給資格者、人員整理に伴う希望退職への応募は特定理由離職者の範囲に含まれます。恒常的な早期退職優遇制度への応募は、退職勧奨による離職には当たりません（ハローワーク）</li>
              <li>・45歳以上60歳未満・被保険者期間20年以上の場合、所定給付日数は特定受給資格者が330日、一般の離職者が150日で、180日の差があります</li>
              <li>・令和5年の厚生労働省の調査では、早期優遇による退職者の1人平均退職給付額は大学・大学院卒で2,266万円、自己都合は1,441万円です（勤続20年以上かつ45歳以上）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「早期退職」には、会社が常に設けている早期退職優遇制度、業績や事業再編に伴う期間限定の希望退職募集、会社から個別に退職を促される退職勧奨、自分の判断による定年前の退職が含まれます。どれに当たるかによって、履歴書の書き方だけでなく、雇用保険の給付日数や給付制限の有無も変わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、ハローワークの公表資料、雇用保険法・同施行規則の条文、厚生労働省「令和5年就労条件総合調査」を2026年12月15日に確認し、伝え方の文例と手続き上の注意点を整理しました。文例は当サイトが作成したもので、実在の応募書類ではありません。
          </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "ハローワークインターネットサービス 特定受給資格者及び特定理由離職者の範囲の概要・基本手当の所定給付日数",
            "雇用保険法第33条・雇用保険法施行規則第36条（e-Gov 法令API v2）",
            "厚生労働省 令和5年就労条件総合調査 第21表・第22表",
            "東京商工リサーチ 上場企業「早期・希望退職募集」状況（2026年11月11日配信）",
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

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">早期退職の4つの種類と伝え方の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            まず、ご自身の退職がどの種類に当たるかを、会社の募集要項・退職合意書・離職票で確認してください。当サイトで、種類ごとの書き方と雇用保険の扱いを対応させた表が次のものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">履歴書の書き方（例）</th><th className="border border-slate-200 px-3 py-2 text-left">面接で先に述べる事実</th><th className="border border-slate-200 px-3 py-2 text-left">雇用保険の扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">早期退職優遇制度（恒常的な制度）への応募</td><td className="border border-slate-200 px-3 py-2">早期退職優遇制度の利用により退職</td><td className="border border-slate-200 px-3 py-2">会社に制度があり、自分から応募したこと</td><td className="border border-slate-200 px-3 py-2">退職勧奨による特定受給資格者には該当しない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">希望退職の募集（人員整理など）への応募</td><td className="border border-slate-200 px-3 py-2">希望退職者の募集に応じ退職</td><td className="border border-slate-200 px-3 py-2">募集の時期・対象と、応募を決めたこと</td><td className="border border-slate-200 px-3 py-2">退職勧奨に当たらない場合も、特定理由離職者の範囲に含まれる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">退職勧奨による退職</td><td className="border border-slate-200 px-3 py-2">退職勧奨に応じ退職／会社都合により退職</td><td className="border border-slate-200 px-3 py-2">会社から勧奨があり、合意したこと</td><td className="border border-slate-200 px-3 py-2">特定受給資格者の範囲に含まれる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自分の判断による定年前の退職</td><td className="border border-slate-200 px-3 py-2">一身上の都合により退職</td><td className="border border-slate-200 px-3 py-2">自分の意思で退職を決めたこと</td><td className="border border-slate-200 px-3 py-2">正当な理由がなければ一般の離職者（給付制限あり）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（2026年12月15日）。雇用保険の扱いはハローワーク「特定受給資格者及び特定理由離職者の範囲の概要」によります。最終的な離職理由の判定はハローワークが行います。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            自己都合退職・合意退職・退職勧奨の法律上の違いは<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>で詳しくご説明しています。
          </p>
        </section>

        <section id="interview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接での伝え方：3つの要素と文例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接で早期退職の理由を聞かれたときは、次の順に話すと、会社の事情と本人の判断が区別されて伝わります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>事実</strong>：いつ、どの制度・募集に応じたか（1文）</li>
            <li><strong>自分の理由</strong>：なぜ残らずに応募を選んだか</li>
            <li><strong>次の仕事</strong>：応募先で何に取り組みたいか、どの経験を使えるか</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">文例1：事業再編に伴う希望退職に応募した場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            前職では、事業再編に伴い希望退職者の募集がありました。担当していた基幹システムの保守が外部に移管されることになり、開発の現場に残って働きたいと考えて応募しました。前職で担当した要件定義と移行計画の経験を、御社の業務システムの刷新で生かしたいと考えています。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">文例2：恒常的な早期退職優遇制度を利用した場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            前職には一定の年齢から利用できる早期退職優遇制度があり、今年、自分から利用を申し出ました。管理業務の割合が増えるなかで、設計と技術検証に軸足を戻すなら今だと判断したためです。クラウド環境への移行を主導した経験を、御社の基盤チームで役立てたいと考えています。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">文例3：退職勧奨を受けて退職した場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            所属部門の縮小に伴い、会社から退職の打診があり、条件を確認したうえで合意しました。部門では運用の自動化を担当しており、縮小までの引き継ぎも完了しています。自動化の経験を続けて生かせる環境を希望しています。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">文例は当サイトが作成したものです。担当業務・時期・制度の名称は、ご自身の事実に置き換えてください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接で話す内容と、退職時に現職へ伝える内容の使い分けは<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>にまとめています。
          </p>
        </section>

        <section id="ng" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">避けたい伝え方と言い換え</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">避けたい伝え方</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th><th className="border border-slate-200 px-3 py-2 text-left">言い換えの例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">「リストラされました」だけで終える</td><td className="border border-slate-200 px-3 py-2">勧奨なのか応募なのかが分からず、本人の判断も伝わらない</td><td className="border border-slate-200 px-3 py-2">「希望退職の募集があり、条件を確認して応募しました」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「割増退職金が出たので辞めました」</td><td className="border border-slate-200 px-3 py-2">条件だけで決めた印象になりやすい</td><td className="border border-slate-200 px-3 py-2">「条件も確認したうえで、開発を続けられる環境に移ると決めました」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">募集への応募を伏せ、「一身上の都合」とだけ説明する</td><td className="border border-slate-200 px-3 py-2">離職票や前職の公表情報と説明が食い違うおそれがある</td><td className="border border-slate-200 px-3 py-2">「会社の募集に応じた退職です」と事実を先に述べる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の経営判断への批判を続ける</td><td className="border border-slate-200 px-3 py-2">応募先で何をしたいかが伝わらない</td><td className="border border-slate-200 px-3 py-2">背景は1文にとどめ、次の仕事の話に移る</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの見解をまとめたもので、採用結果を保証するものではありません。</p>
        </section>

        <section id="documents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">履歴書・職務経歴書・退職届の書き方</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">履歴書の職歴欄</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            履歴書の職歴欄は、会社名と退職年月に続けて理由を短く添えます。会社の募集に応じた場合は、「一身上の都合により退職」よりも、制度や募集の名称を書くほうが経緯を説明しやすくなります。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            2026年9月　○○株式会社　希望退職者の募集に応じ退職
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">職務経歴書</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では、退職理由の説明を長く書く必要はありません。補足する場合は「事業再編に伴う希望退職者の募集に応じ、2026年9月に退職」のように1文にとどめ、紙面は担当業務と成果に使います。書き方は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>をご覧ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">退職届</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            早期退職優遇制度や希望退職の募集では、会社が専用の応募書や退職合意書を用意していることがあります。まず指定の書式の有無を確認してください。自分で退職届を書く場合に、会社の募集や勧奨に応じた退職を「一身上の都合」と書くと、離職理由を確認するときに経緯が分かりにくくなります。書面には「早期退職優遇制度の利用により」「希望退職者の募集に応じ」など、実際の経緯を書けるかを会社に確認してください。募集要項・応募書の控え・面談の記録は、離職理由の確認に備えて保管しておくと安心です。
          </p>
        </section>

        <section id="insurance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用保険の扱い：同じ早期退職でも給付日数が変わる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第36条第9号は、特定受給資格者となる離職理由の1つとして「事業主から退職するよう勧奨を受けたこと」を挙げています。<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ハローワークの案内</a>では、これに「従来から恒常的に設けられている「早期退職優遇制度」等に応募して離職した場合は、これに該当しない」とのただし書きがあります。一方、退職勧奨に該当しない「企業整備による人員整理等で希望退職者の募集に応じて離職した者等」は、特定理由離職者の範囲に含まれています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            特定受給資格者と一般の離職者では、年齢と被保険者期間によって所定給付日数が異なります。<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ハローワークの所定給付日数の表</a>から、35歳以上60歳未満の部分を抜き出し、差を当サイトで計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢</th><th className="border border-slate-200 px-3 py-2 text-left">被保険者期間</th><th className="border border-slate-200 px-3 py-2 text-right">特定受給資格者</th><th className="border border-slate-200 px-3 py-2 text-right">一般の離職者</th><th className="border border-slate-200 px-3 py-2 text-right">差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">35歳以上45歳未満</td><td className="border border-slate-200 px-3 py-2">5年以上10年未満</td><td className="border border-slate-200 px-3 py-2 text-right">180日</td><td className="border border-slate-200 px-3 py-2 text-right">90日</td><td className="border border-slate-200 px-3 py-2 text-right">90日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35歳以上45歳未満</td><td className="border border-slate-200 px-3 py-2">10年以上20年未満</td><td className="border border-slate-200 px-3 py-2 text-right">240日</td><td className="border border-slate-200 px-3 py-2 text-right">120日</td><td className="border border-slate-200 px-3 py-2 text-right">120日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35歳以上45歳未満</td><td className="border border-slate-200 px-3 py-2">20年以上</td><td className="border border-slate-200 px-3 py-2 text-right">270日</td><td className="border border-slate-200 px-3 py-2 text-right">150日</td><td className="border border-slate-200 px-3 py-2 text-right">120日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45歳以上60歳未満</td><td className="border border-slate-200 px-3 py-2">5年以上10年未満</td><td className="border border-slate-200 px-3 py-2 text-right">240日</td><td className="border border-slate-200 px-3 py-2 text-right">90日</td><td className="border border-slate-200 px-3 py-2 text-right">150日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45歳以上60歳未満</td><td className="border border-slate-200 px-3 py-2">10年以上20年未満</td><td className="border border-slate-200 px-3 py-2 text-right">270日</td><td className="border border-slate-200 px-3 py-2 text-right">120日</td><td className="border border-slate-200 px-3 py-2 text-right">150日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">45歳以上60歳未満</td><td className="border border-slate-200 px-3 py-2">20年以上</td><td className="border border-slate-200 px-3 py-2 text-right">330日</td><td className="border border-slate-200 px-3 py-2 text-right">150日</td><td className="border border-slate-200 px-3 py-2 text-right">180日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">日数はハローワーク「基本手当の所定給付日数」。差は当サイトが計算しました。同ページによると、特定理由離職者のうち特定受給資格者と同じ日数になるのは、有期労働契約が更新されなかった場合などに該当する方で、離職日が2027年3月31日までの場合です。希望退職の募集に応じた方は、この区分とは別の「正当な理由のある自己都合」の例示に含まれています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            給付制限にも違いがあります。雇用保険法第33条第1項は、正当な理由がなく自己の都合によって退職した場合、待期期間の満了後1か月以上3か月以内の間で公共職業安定所長が定める期間は、基本手当を支給しないと定めています。恒常的な早期退職優遇制度を利用した方は、この給付制限の対象になる可能性があるため、応募の前に管轄のハローワークで確認することをお勧めします。受給の手順は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の受給手続き</Link>でご説明しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">統計で見る早期退職：割合・退職給付額・募集企業数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/23/dl/gaiyou04.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">「令和5年就労条件総合調査」</a>によると、退職給付制度があり、勤続20年以上かつ45歳以上の退職者がいた企業で、令和4年1年間の退職者のうち「早期優遇」による退職は5.7％でした。情報通信業では10.3％で、調査産業計を4.6ポイント上回っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">定年</th><th className="border border-slate-200 px-3 py-2 text-right">会社都合</th><th className="border border-slate-200 px-3 py-2 text-right">自己都合</th><th className="border border-slate-200 px-3 py-2 text-right">早期優遇</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">調査産業計</td><td className="border border-slate-200 px-3 py-2 text-right">56.5％</td><td className="border border-slate-200 px-3 py-2 text-right">6.1％</td><td className="border border-slate-200 px-3 py-2 text-right">31.7％</td><td className="border border-slate-200 px-3 py-2 text-right">5.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">50.5％</td><td className="border border-slate-200 px-3 py-2 text-right">5.7％</td><td className="border border-slate-200 px-3 py-2 text-right">33.5％</td><td className="border border-slate-200 px-3 py-2 text-right">10.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">59.4％</td><td className="border border-slate-200 px-3 py-2 text-right">11.2％</td><td className="border border-slate-200 px-3 py-2 text-right">23.0％</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業規模1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">58.5％</td><td className="border border-slate-200 px-3 py-2 text-right">7.6％</td><td className="border border-slate-200 px-3 py-2 text-right">25.3％</td><td className="border border-slate-200 px-3 py-2 text-right">8.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企業規模30〜99人</td><td className="border border-slate-200 px-3 py-2 text-right">52.5％</td><td className="border border-slate-200 px-3 py-2 text-right">2.1％</td><td className="border border-slate-200 px-3 py-2 text-right">43.8％</td><td className="border border-slate-200 px-3 py-2 text-right">1.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和5年就労条件総合調査」第21表（勤続20年以上かつ45歳以上の退職者の退職事由別割合）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査の退職者1人平均退職給付額は、どの学歴でも早期優遇が最も高くなっています。自己都合との差は当サイトが計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">学歴・職種</th><th className="border border-slate-200 px-3 py-2 text-right">早期優遇</th><th className="border border-slate-200 px-3 py-2 text-right">自己都合</th><th className="border border-slate-200 px-3 py-2 text-right">差</th><th className="border border-slate-200 px-3 py-2 text-right">早期優遇の月収換算</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">大学・大学院卒（管理・事務・技術職）</td><td className="border border-slate-200 px-3 py-2 text-right">2,266万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,441万円</td><td className="border border-slate-200 px-3 py-2 text-right">825万円</td><td className="border border-slate-200 px-3 py-2 text-right">39.9か月分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高校卒（管理・事務・技術職）</td><td className="border border-slate-200 px-3 py-2 text-right">2,432万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,280万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,152万円</td><td className="border border-slate-200 px-3 py-2 text-right">58.0か月分</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">高校卒（現業職）</td><td className="border border-slate-200 px-3 py-2 text-right">2,146万円</td><td className="border border-slate-200 px-3 py-2 text-right">921万円</td><td className="border border-slate-200 px-3 py-2 text-right">1,225万円</td><td className="border border-slate-200 px-3 py-2 text-right">60.7か月分</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 第22表（令和4年1年間、勤続20年以上かつ45歳以上）。退職一時金と年金現価額の合計で、割増分だけの金額ではありません。早期優遇と自己都合では勤続年数や賃金の構成も異なるため、差がそのまま割増額を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            上場企業の募集については、<a href="https://news.yahoo.co.jp/articles/9153e43ef62890ac6f0e5da339d01b9c9842560f" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">東京商工リサーチの集計</a>によると、2026年1月から11月10日までに早期・希望退職の募集が判明した上場企業は28社、対象人数は5,569人でした。前年同期の41社・1万7,185人から減っています。直近決算が黒字の企業が18社で、全体の64.2％を占めました。業績が悪くない企業でも募集は行われているため、募集に応じたという事実だけで、本人の評価や会社の経営不振を示すとは限りません。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募する前に確認したいこと</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>募集要項に、制度の名称、対象者、割増の条件、退職日、応募の撤回の可否がどう書かれているか</li>
            <li>離職票の離職理由がどの区分で記載される予定か</li>
            <li>年次有給休暇の残日数と最終出社日</li>
            <li>退職金の支給時期と税金の手続き（<Link href="/knowledge/retirement-allowance/" className="text-blue-600 hover:underline">退職金の相場と仕組み</Link>）</li>
            <li>次の仕事の応募時期。在職中に始めるか、退職後に始めるか</li>
            <li>競業避止義務や秘密保持について署名を求められる書面の内容（<Link href="/knowledge/non-compete/" className="text-blue-600 hover:underline">競業避止義務と転職</Link>）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            40代・50代の転職活動の進め方は、<Link href="/age/40s/" className="text-blue-600 hover:underline">40代エンジニアの転職</Link>と<Link href="/age/50s/" className="text-blue-600 hover:underline">50代エンジニアの転職</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
            <li>ハローワークインターネットサービス「基本手当の所定給付日数」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html</a></li>
            <li>e-Gov 法令API v2 雇用保険法（第33条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-15</a></li>
            <li>e-Gov 法令API v2 雇用保険法施行規則（第36条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-15</a></li>
            <li>厚生労働省「令和5年就労条件総合調査 結果の概況」退職給付（一時金・年金）の支給実態：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/23/dl/gaiyou04.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/23/dl/gaiyou04.pdf</a></li>
            <li>東京商工リサーチ「1-11月の上場企業『早期・希望退職募集』28社」（Yahoo!ニュース配信）：<a href="https://news.yahoo.co.jp/articles/9153e43ef62890ac6f0e5da339d01b9c9842560f" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://news.yahoo.co.jp/articles/9153e43ef62890ac6f0e5da339d01b9c9842560f</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職理由の伝え方", href: "/knowledge/resignation-reason/" },
              { name: "依願退職とは", href: "/knowledge/igan-taishoku/" },
              { name: "退職予定者のボーナス減額", href: "/knowledge/bonus-reduction-resignation/" },
              { name: "出向とは", href: "/knowledge/shukko/" },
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
