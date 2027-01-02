import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "求職とは｜求職者・求職活動の意味、在職中の転職活動との違いと有効求職者数【2026年】";
const DESCRIPTION =
  "求職とは、職に就くために仕事を探すことです。職業安定法・雇用保険法での意味、失業の認定で求職活動実績になるもの、在職者・離職者別の新規求職申込件数（厚生労働省統計から当サイト集計）を整理しました。";
const URL = "/knowledge/kyushoku/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "求職とは（法令と統計での意味の違い）" },
  { id: "data", label: "求職者の内訳：在職者・離職者・無業者（当サイト集計）" },
  { id: "apply", label: "ハローワークでの求職申込み（在職中・オンラインも可）" },
  { id: "jisseki", label: "失業の認定で求職活動実績になるもの・ならないもの" },
  { id: "market", label: "有効求職者数と有効求人倍率（2026年11月）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "求職とは簡単にいうと何ですか？",
    a: "職に就くために仕事を探すことです。ハローワークや転職エージェントなどの職業紹介事業者に仕事探しを申し込むことを、職業安定法では「求職の申込み」といいます。",
  },
  {
    q: "在職中でも求職者になりますか？",
    a: "なります。職業安定法上、求職の申込みを離職した人に限る定めはなく、厚生労働省の統計でも2026年11月のハローワークの新規求職申込み（パートタイムを除く常用）の約29.6％が在職者でした（当サイト算出）。ただし、雇用保険の基本手当は離職して失業の状態にある人が対象です。",
  },
  {
    q: "求職活動と就職活動・転職活動は何が違いますか？",
    a: "日常的にはほぼ同じ意味で使われますが、雇用保険の手続きでいう「求職活動」は、失業の認定で確認される、就職しようとする意思を具体的かつ客観的に確認できる積極的な活動を指します。求人への応募や職業紹介事業者の職業相談などが該当し、求人情報の閲覧だけでは該当しません。",
  },
  {
    q: "転職エージェントとの面談は求職活動実績になりますか？",
    a: "ハローワークの案内では、許可・届出のある民間職業紹介機関が行う職業相談・職業紹介等を受けたことは求職活動の範囲に含まれるとされています。許可を受けた転職エージェントでの面談や求人紹介はこれに当たると考えられますが、実際の認定は管轄のハローワークが判断するため、事前に確認することをおすすめします。",
  },
  {
    q: "有効求職者数とは何ですか？",
    a: "ハローワークに求職を申し込み、申込みの有効期間内にある人の数です。厚生労働省「一般職業紹介状況」の2026年11月分では、月間有効求職者数は1,854,401人（新規学卒者を除きパートタイムを含む）でした。オンラインで求職登録した人も含まれます。",
  },
];

export default function KyushokuPage() {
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
          { name: "求職とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">求職とは｜求職者・求職活動の意味と在職中の転職活動との違い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 一般職業紹介状況 2027年1月2日・法令と労働力調査 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】求職とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>求職とは、職に就くために仕事を探すことで、ハローワークや職業紹介事業者に仕事探しを申し込むことを法令上「求職の申込み」といいます。在職中に転職先を探す人も求職者に含まれ、ハローワークの新規求職申込み（パートタイムを除く常用）の約3割（2026年11月は29.6％）は在職者です。一方、雇用保険の基本手当（いわゆる失業手当）を受けるための「求職活動」は、離職して失業の状態にある人が対象で、認定対象期間ごとに原則2回以上の実績が必要です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省「一般職業紹介状況」の2026年11月分（2026年12月25日公表）では、新規求職申込件数（パートタイムを除く常用）187,850件のうち在職者は55,551件で、約29.6％を占めています（当サイト算出）</li>
              <li>・同じ月の離職者の内訳は、自己都合離職者85,534件、事業主都合離職者26,956件で、自己都合が事業主都合の約3.2倍です（当サイト算出）</li>
              <li>・総務省「労働力調査」では、仕事を変えたい・別の仕事もしたいと考える就業者（転職等希望者）984万人のうち、実際に仕事を探している人は350万人（約35.6％）です（2026年7～9月期）</li>
              <li>・失業の認定では、求人への応募や、許可・届出のある職業紹介事業者の職業相談などが求職活動実績になります。求人情報を閲覧しただけでは実績になりません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「求職」は、転職サイトやハローワーク、法律の条文、雇用統計などでよく使われる言葉ですが、資料によって指す範囲が少しずつ異なります。本記事では、30〜40代のITエンジニアの転職を想定し、法令・公的統計での「求職」「求職者」「求職活動」の意味と、在職中の転職活動との関係を整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            法令は e-Gov 法令API v2 で2026年12月21日時点の条文を確認しました。統計値は、厚生労働省「一般職業紹介状況」（2026年11月分・2027年1月2日確認）と、総務省統計局「労働力調査」の公表資料から引用し、割合は当サイトで算出しています。
          </p>

        <DataNote
          surveyedAt="2027年1月2日（法令・労働力調査は2026年12月21日）"
          sources={[
            "職業安定法・雇用保険法・雇用保険法施行規則（e-Gov 法令API v2、2026年12月21日時点）",
            "厚生労働省「一般職業紹介状況（令和8年11月分）」（e-Stat 表番号22・23を含む・2027年1月2日確認）",
            "総務省統計局「労働力調査」（基本集計2026年10月分、詳細集計2026年7～9月期平均、Q&A）",
            "ハローワークインターネットサービス（雇用保険の具体的な手続き、求職申込み手続きのご案内）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">求職とは（法令と統計での意味の違い）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求職とは、職に就くために仕事を探すことです。職業安定法第4条第1項は、職業紹介を「求人及び求職の申込みを受け、求人者と求職者との間における雇用関係の成立をあつせんすること」と定めており、ハローワークや職業紹介事業者に仕事探しを申し込むことを「求職の申込み」と呼んでいます。なお、同条の定義規定には「求職者」そのものの定義は置かれていません（当サイト調べ）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「求職者」「求職活動」が誰を指すかは、資料によって次のように異なります。とくに、在職中の人が含まれるかどうかが大きな違いです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">資料</th><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味（要旨）</th><th className="border border-slate-200 px-3 py-2 text-left">在職中の人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">職業安定法</td><td className="border border-slate-200 px-3 py-2">求職の申込み</td><td className="border border-slate-200 px-3 py-2">ハローワーク・特定地方公共団体・職業紹介事業者に仕事探しを申し込むこと。法令に違反する内容を除き、全て受理しなければならないとされています（第5条の7）</td><td className="border border-slate-200 px-3 py-2">含まれる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険法</td><td className="border border-slate-200 px-3 py-2">失業・求職活動</td><td className="border border-slate-200 px-3 py-2">「失業」は、被保険者が離職し、労働の意思と能力があるのに職業に就けない状態（第4条第3項）。失業の認定は、求人者への面接、職業紹介・職業指導などの求職活動を確認して行います（第15条第5項）</td><td className="border border-slate-200 px-3 py-2">含まれない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働力調査（総務省）</td><td className="border border-slate-200 px-3 py-2">完全失業者</td><td className="border border-slate-200 px-3 py-2">仕事についていない、仕事があればすぐつける、仕事を探す活動をしていた、の3条件を満たす人。ハローワークへの登録に限らず、求人広告や知人への紹介依頼など方法を問いません</td><td className="border border-slate-200 px-3 py-2">含まれない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働力調査（総務省）</td><td className="border border-slate-200 px-3 py-2">転職等希望者のうち求職者</td><td className="border border-slate-200 px-3 py-2">就業者のうち、ほかの仕事に変わりたい、または別の仕事もしたいと希望し、仕事を探している人</td><td className="border border-slate-200 px-3 py-2">含まれる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一般職業紹介状況（厚生労働省）</td><td className="border border-slate-200 px-3 py-2">新規求職申込件数・有効求職者数</td><td className="border border-slate-200 px-3 py-2">ハローワークで受け付けた求職の申込みの件数と、有効期間内にある求職者の数（オンラインで求職登録した人を含む）</td><td className="border border-slate-200 px-3 py-2">含まれる（在職者の区分あり）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：職業安定法・雇用保険法（e-Gov 法令API v2、2026年12月21日時点）、総務省統計局「労働力調査に関するQ&A」F-8・F-9、「労働力調査（詳細集計）」追加参考表の注、厚生労働省「一般職業紹介状況」の注。表の整理は当サイトによるものです。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">在職中の転職活動も「求職」に当たります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法の条文上、求職の申込みを離職した人に限る定めはなく、ハローワークの統計でも在職者からの求職申込みが別に集計されています。在職中に転職サイトへ登録したり、転職エージェントに申し込んだりすることも、一般的な意味では求職に当たります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、雇用保険の基本手当は「失業している日」について支給されるもので（雇用保険法第15条第1項）、在職中の転職活動は基本手当の求職活動実績の対象になりません。言葉は同じ「求職活動」でも、失業手当の手続きで使う場合は意味が狭くなる点に注意が必要です。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求職者の内訳：在職者・離職者・無業者（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「一般職業紹介状況」は、ハローワークに新しく求職を申し込んだ人を、申込み時点の状況により「在職者」「離職者」「無業者」に分けて集計しています。当サイトでは、正社員などの常用の仕事を探す人（パートタイムを除く常用）について、最新月・前年平均・2013年平均の構成比を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">在職区分（離職理由）</th><th className="border border-slate-200 px-3 py-2 text-right">2026年11月</th><th className="border border-slate-200 px-3 py-2 text-right">2025年（月平均）</th><th className="border border-slate-200 px-3 py-2 text-right">2013年（月平均）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">在職者（仕事を続けながら申し込んだ人）</td><td className="border border-slate-200 px-3 py-2 text-right">55,551件（29.6％）</td><td className="border border-slate-200 px-3 py-2 text-right">63,407件（28.7％）</td><td className="border border-slate-200 px-3 py-2 text-right">101,838件（27.0％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">離職者</td><td className="border border-slate-200 px-3 py-2 text-right">118,483件（63.1％）</td><td className="border border-slate-200 px-3 py-2 text-right">142,271件（64.3％）</td><td className="border border-slate-200 px-3 py-2 text-right">235,873件（62.6％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち自己都合離職者</td><td className="border border-slate-200 px-3 py-2 text-right">85,534件（45.5％）</td><td className="border border-slate-200 px-3 py-2 text-right">101,132件（45.7％）</td><td className="border border-slate-200 px-3 py-2 text-right">146,237件（38.8％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち事業主都合離職者</td><td className="border border-slate-200 px-3 py-2 text-right">26,956件（14.3％）</td><td className="border border-slate-200 px-3 py-2 text-right">33,176件（15.0％）</td><td className="border border-slate-200 px-3 py-2 text-right">76,682件（20.4％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち定年到達者</td><td className="border border-slate-200 px-3 py-2 text-right">3,260件（1.7％）</td><td className="border border-slate-200 px-3 py-2 text-right">4,813件（2.2％）</td><td className="border border-slate-200 px-3 py-2 text-right">6,939件（1.8％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち理由不明・前職自営など</td><td className="border border-slate-200 px-3 py-2 text-right">2,733件（1.5％）</td><td className="border border-slate-200 px-3 py-2 text-right">3,151件（1.4％）</td><td className="border border-slate-200 px-3 py-2 text-right">6,015件（1.6％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">無業者（家事・育児従事者など）</td><td className="border border-slate-200 px-3 py-2 text-right">13,816件（7.4％）</td><td className="border border-slate-200 px-3 py-2 text-right">15,511件（7.0％）</td><td className="border border-slate-200 px-3 py-2 text-right">38,933件（10.3％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合計（全数）</td><td className="border border-slate-200 px-3 py-2 text-right">187,850件</td><td className="border border-slate-200 px-3 py-2 text-right">221,190件</td><td className="border border-slate-200 px-3 py-2 text-right">376,644件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 一般職業紹介状況 表番号23 第23表-2「在職区分別新規求職申込件数（パートタイムを除く常用）」（2026年12月25日公表）。年の値は月平均です。括弧内の構成比は当サイト算出で、四捨五入のため合計が100％にならない場合があります。月平均の値は、内訳の合計が全数と1件ずれる場合があります。「理由不明・前職自営など」は、前職雇用者のうち離職理由が不明の人と、前職が自営・その他の人の合計です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年11月は、在職者が29.6％、離職者が63.1％、無業者が7.4％でした。離職者のうち自己都合離職者は全体の45.5％を占め、事業主都合離職者（14.3％）の約3.2倍です。前月（2026年10月）の在職者は27.3％で、在職者の割合は2013年（27.0％）、2025年（28.7％）とおおむね3割前後で推移しており、ハローワークの利用者の中でも、仕事を続けながら次の仕事を探す人が一定の割合を占めています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">労働力調査で見る「仕事を探している人」</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワーク以外も含めた全体像は、総務省「労働力調査」で確かめられます。仕事を探している人は、仕事に就いていない「完全失業者」と、仕事に就きながら転職先を探す「転職等希望者のうち求職者」に分かれます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">人数</th><th className="border border-slate-200 px-3 py-2 text-left">時点・出典</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">完全失業者</td><td className="border border-slate-200 px-3 py-2 text-right">169万人</td><td className="border border-slate-200 px-3 py-2">2026年10月（基本集計 表4）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち非自発的な離職（定年・契約満了、勤め先や事業の都合）</td><td className="border border-slate-200 px-3 py-2 text-right">39万人</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち自発的な離職（自己都合）</td><td className="border border-slate-200 px-3 py-2 text-right">72万人</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち新たに求職（学卒未就職、収入を得る必要が生じたなど）</td><td className="border border-slate-200 px-3 py-2 text-right">49万人</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転職等希望者（就業者）</td><td className="border border-slate-200 px-3 py-2 text-right">984万人</td><td className="border border-slate-200 px-3 py-2">2026年7～9月期平均（詳細集計 追加参考表）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">　うち求職者（実際に仕事を探している）</td><td className="border border-slate-200 px-3 py-2 text-right">350万人</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">　うち非求職者</td><td className="border border-slate-200 px-3 py-2 text-right">634万人</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">（参考）転職者（過去1年間に離職を経験した就業者）</td><td className="border border-slate-200 px-3 py-2 text-right">339万人</td><td className="border border-slate-200 px-3 py-2">同上</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省統計局「労働力調査（基本集計）2026年10月分 結果の概要」表4、「労働力調査（詳細集計）2026年7～9月期平均 結果の概要」12ページ 追加参考表。完全失業者の内訳は主な求職理由のみを掲げており、合計は完全失業者数と一致しません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            在職しながら仕事を探している人（350万人）は、完全失業者（169万人）の約2.1倍です（当サイト算出。時点が異なるため目安です）。仕事を探している人の多くは、仕事を辞めずに求職していることがうかがえます。
          </p>
        </section>

        <section id="apply" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハローワークでの求職申込み（在職中・オンラインも可）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの求職申込みは、ハローワークの窓口のほか、自宅のパソコンなどからハローワークインターネットサービスで行うこともできます。オンラインで登録した場合は、求人情報の検索やオンライン自主応募など、求職者マイページを通じた自主的な就職活動ができます。ハローワークで職業相談を受けると「利用登録者」に切り替わり、職業紹介や応募書類の作成、面接のアドバイスなどの支援を受けられます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>雇用保険（基本手当）の手続きをする人は、住所を管轄するハローワークに出向く必要があります</li>
            <li>オンライン登録は、アカウント登録の完了後14日以内に求職情報を入力して求職者マイページを開設する流れです</li>
            <li>求人への応募はハローワークの紹介状を通すほか、求職者マイページからのオンライン自主応募もあります</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：ハローワークインターネットサービス「求職申込み手続きのご案内」（2026年12月21日確認）。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">民間の転職エージェントへの申込みも「求職の申込み」です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェント（有料職業紹介事業者）に登録することも、職業安定法上は求職の申込みに当たります。同法第32条の3第2項は、有料職業紹介事業者は原則として求職者から手数料を徴収してはならないと定めており、厚生労働省令で定める例外を除き、求職者側の費用負担はありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、職業安定法第3条は、人種・国籍・信条・性別・社会的身分・従前の職業などを理由に、職業紹介や職業指導で差別的取扱いを受けないことを定めています。ハローワークの使い方は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>、エージェントの仕組みは<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">転職エージェントとは</Link>で詳しく解説しています。
          </p>
        </section>

        <section id="jisseki" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">失業の認定で求職活動実績になるもの・ならないもの</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            離職して雇用保険の基本手当を受ける場合、ハローワークは原則として4週間に1回、失業の認定を行います（雇用保険法第15条第3項）。失業の認定は、求人者への面接、職業紹介や職業指導を受けたことなどの求職活動を確認して行うとされており（同条第5項）、受給資格者は失業認定申告書に求職活動の内容を記入します（雇用保険法施行規則第28条の2）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの案内では、認定対象期間中に原則として2回以上（基本手当の支給に係る最初の認定日の認定対象期間中は1回）の求職活動の実績が必要とされています。求職活動とは「就職しようとする意思を具体的かつ客観的に確認できる積極的な活動」のことです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">活動</th><th className="border border-slate-200 px-3 py-2 text-left">実績になるか</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th><th className="border border-slate-200 px-3 py-2 text-left">ITエンジニアの転職での当てはめ（当サイト整理）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">求人への応募</td><td className="border border-slate-200 px-3 py-2">なる</td><td className="border border-slate-200 px-3 py-2">ハローワーク「求職活動の範囲」</td><td className="border border-slate-200 px-3 py-2">企業の採用ページや転職サイトからの応募、エージェント経由の応募</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ハローワークの職業相談・職業紹介、各種講習・セミナーの受講</td><td className="border border-slate-200 px-3 py-2">なる</td><td className="border border-slate-200 px-3 py-2">雇用保険法第15条第5項、ハローワーク「求職活動の範囲」</td><td className="border border-slate-200 px-3 py-2">窓口での職業相談、紹介状の発行、ハローワークのセミナー</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">許可・届出のある民間機関（民間職業紹介機関・労働者派遣機関）の職業相談・職業紹介、求職活動方法を指導するセミナー等の受講</td><td className="border border-slate-200 px-3 py-2">なる</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">許可を受けた転職エージェントでのキャリア面談・求人紹介</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公的機関等（高齢・障害・求職者雇用支援機構、地方自治体、求人情報提供会社、新聞社等）の職業相談、講習・セミナー、個別相談ができる企業説明会等への参加</td><td className="border border-slate-200 px-3 py-2">なる</td><td className="border border-slate-200 px-3 py-2">ハローワーク「求職活動の範囲」</td><td className="border border-slate-200 px-3 py-2">転職サイト運営会社などが実施する、個別相談ができる企業説明会</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">再就職に資する国家試験、検定等の資格試験の受験</td><td className="border border-slate-200 px-3 py-2">なる</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">情報処理技術者試験などの受験（再就職に資するかはハローワークが判断）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ハローワーク・新聞・インターネットなどで求人情報を閲覧しただけ</td><td className="border border-slate-200 px-3 py-2">ならない</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">転職サイトの求人を見る・保存するだけ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">知人に紹介を頼んだだけ</td><td className="border border-slate-200 px-3 py-2">ならない</td><td className="border border-slate-200 px-3 py-2">同上</td><td className="border border-slate-200 px-3 py-2">元同僚に「良い求人があれば教えて」と頼むだけ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：雇用保険法第15条（e-Gov 法令API v2、2026年12月21日時点）、ハローワークインターネットサービス「雇用保険の具体的な手続き」の「求職活動の範囲（主なもの）」。右列は当サイトによる当てはめの例で、実際に実績と認められるかは管轄のハローワークが判断します。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの案内では、公共職業訓練等の受講期間中や採否の通知を待っている間など、求職活動実績を必要としない場合があること、また、利用した機関等への問い合わせによりハローワークが事実確認を行うことがあることも示されています。実績がないのに失業認定申告書に虚偽の記載をすると不正受給となり、それ以後の支給が停止されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            判断に迷う活動がある場合は、認定日の前に管轄のハローワークで確認することをおすすめします。基本手当の受給期間や給付制限は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険の受給と転職</Link>、手続きに必要な書類は<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link>で解説しています。
          </p>
        </section>

        <section id="market" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有効求職者数と有効求人倍率（2026年11月）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「一般職業紹介状況」の2026年11月分では、ハローワークの月間有効求職者数は1,854,401人、新規求職申込件数は311,159件でした（新規学卒者を除きパートタイムを含む、原数値）。有効求人倍率（季節調整値）は1.20倍で、前月を0.01ポイント上回りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">有効求人数</th><th className="border border-slate-200 px-3 py-2 text-right">有効求職者数</th><th className="border border-slate-200 px-3 py-2 text-right">有効求人倍率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">職業計（常用、パートタイムを除く）</td><td className="border border-slate-200 px-3 py-2 text-right">1,354,081人</td><td className="border border-slate-200 px-3 py-2 text-right">1,096,031人</td><td className="border border-slate-200 px-3 py-2 text-right">1.24倍</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報処理・通信技術者（常用、パートタイムを除く）</td><td className="border border-slate-200 px-3 py-2 text-right">51,512人</td><td className="border border-slate-200 px-3 py-2 text-right">34,131人</td><td className="border border-slate-200 px-3 py-2 text-right">1.51倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職業計（常用、パートタイムを含む）</td><td className="border border-slate-200 px-3 py-2 text-right">2,071,257人</td><td className="border border-slate-200 px-3 py-2 text-right">1,842,601人</td><td className="border border-slate-200 px-3 py-2 text-right">1.12倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">情報処理・通信技術者（常用、パートタイムを含む）</td><td className="border border-slate-200 px-3 py-2 text-right">52,363人</td><td className="border border-slate-200 px-3 py-2 text-right">38,826人</td><td className="border border-slate-200 px-3 py-2 text-right">1.35倍</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「一般職業紹介状況（令和8年11月分）」参考統計表6（常用、パート含む）・7-2（常用、除パート）。いずれも原数値です。2027年1月2日確認。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報処理・通信技術者の有効求人倍率は職業計を上回っており、ハローワークで見てもIT職は求人が求職者を上回る状態です。ただし、ハローワークの統計は民間の転職サイトやエージェントの求人を含まないため、IT転職市場全体の倍率とは異なります。推移や需給の試算は<Link href="/knowledge/it-jinzai-demand/" className="text-blue-600 hover:underline">IT人材の需要</Link>で詳しく解説しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">30〜40代の有効求職者数</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年齢</th><th className="border border-slate-200 px-3 py-2 text-right">有効求職者数（2026年11月）</th><th className="border border-slate-200 px-3 py-2 text-right">構成比（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">30～34歳</td><td className="border border-slate-200 px-3 py-2 text-right">162,443人</td><td className="border border-slate-200 px-3 py-2 text-right">8.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">35～39歳</td><td className="border border-slate-200 px-3 py-2 text-right">148,608人</td><td className="border border-slate-200 px-3 py-2 text-right">8.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40～44歳</td><td className="border border-slate-200 px-3 py-2 text-right">152,002人</td><td className="border border-slate-200 px-3 py-2 text-right">8.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">45～49歳</td><td className="border border-slate-200 px-3 py-2 text-right">163,780人</td><td className="border border-slate-200 px-3 py-2 text-right">8.9％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">30〜49歳の計</td><td className="border border-slate-200 px-3 py-2 text-right">626,833人</td><td className="border border-slate-200 px-3 py-2 text-right">34.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年齢計</td><td className="border border-slate-200 px-3 py-2 text-right">1,842,601人</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 一般職業紹介状況 表番号22 第22表-2「年齢別有効求職者数（パートタイムを含む常用）」2026年11月。構成比は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜49歳の有効求職者は626,833人で、全体の約34.0％でした（2026年11月）。ハローワークを利用して仕事を探す人のおよそ3人に1人が、本記事の主な読者と同じ年代に当たります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月21日・一般職業紹介状況は2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2「職業安定法」（第2条・第3条・第4条第1項・第5条の7・第32条の3第2項、2026年12月21日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-21" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-21</a></li>
            <li>e-Gov 法令API v2「雇用保険法」（第4条第3項・第15条、2026年12月21日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-21" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116?asof=2026-12-21</a></li>
            <li>e-Gov 法令API v2「雇用保険法施行規則」（第28条の2、2026年12月21日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-21" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003?asof=2026-12-21</a></li>
            <li>ハローワークインターネットサービス「雇用保険の具体的な手続き」（失業とは・基本手当の支給を受けるためには・求職活動の範囲）：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html</a></li>
            <li>ハローワークインターネットサービス「求職申込み手続きのご案内」：<a href="https://www.hellowork.mhlw.go.jp/member/app_entryguide.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/member/app_entryguide.html</a></li>
            <li>厚生労働省「一般職業紹介状況（令和8年11月分）について」（2026年12月25日公表）：<a href="https://www.mhlw.go.jp/stf/newpage_78177.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_78177.html</a></li>
            <li>厚生労働省「一般職業紹介状況（令和8年11月分）」報道発表資料（第1表 一般職業紹介状況）：<a href="https://www.mhlw.go.jp/content/11602000/001784996.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11602000/001784996.pdf</a></li>
            <li>厚生労働省「一般職業紹介状況（令和8年11月分）」参考統計表（参考統計表6・7-2 職業別）：<a href="https://www.mhlw.go.jp/content/11602000/001784997.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11602000/001784997.pdf</a></li>
            <li>e-Stat 一般職業紹介状況（職業安定業務統計）表番号23「在職区分（離職理由）別 新規求職申込件数（実数）」第23表-2（パートタイムを除く常用）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040554897&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040554897&fileKind=0</a></li>
            <li>e-Stat 一般職業紹介状況（職業安定業務統計）表番号22「年齢別労働市場関係指標」第22表-2（有効求職者数、パートタイムを含む常用）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040554896&fileKind=0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040554896&fileKind=0</a></li>
            <li>総務省統計局「労働力調査（基本集計）2026年（令和8年）10月分 結果の概要」（表4 求職理由別完全失業者数）：<a href="https://www.stat.go.jp/data/roudou/sokuhou/tsuki/pdf/gaiyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/roudou/sokuhou/tsuki/pdf/gaiyou.pdf</a></li>
            <li>総務省統計局「労働力調査（詳細集計）2026年（令和8年）7～9月期平均 結果の概要」（12ページ 追加参考表 転職者及び転職等希望者の推移）：<a href="https://www.stat.go.jp/data/roudou/sokuhou/4hanki/dt/pdf/gaiyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/roudou/sokuhou/4hanki/dt/pdf/gaiyou.pdf</a></li>
            <li>総務省統計局「労働力調査に関するQ&A（回答）」（F-8・F-9・F-10）：<a href="https://www.stat.go.jp/data/roudou/qa-1.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/roudou/qa-1.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ハローワークのIT転職での使い方", href: "/knowledge/hello-work/" },
              { name: "失業保険（雇用保険）の受給と転職", href: "/knowledge/unemployment-insurance/" },
              { name: "失業保険の必要書類", href: "/knowledge/unemployment-insurance-documents/" },
              { name: "退職後の手続き", href: "/knowledge/after-resignation-procedures/" },
              { name: "再就職手当の条件と支給額", href: "/knowledge/reemployment-allowance/" },
              { name: "IT人材の需要（有効求人倍率と需給試算）", href: "/knowledge/it-jinzai-demand/" },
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
