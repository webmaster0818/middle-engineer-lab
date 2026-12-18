import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "体験入社とは｜給料は出るか・労働者に当たる基準と労災・最低賃金を公的資料で整理【2026年】";
const DESCRIPTION =
  "体験入社（職場体験）で給料が出るかは、会社の指揮命令を受けて働くかで決まります。昭和60年の労働基準法研究会報告と厚生労働省の通達をもとに判断の目安を整理し、令和8年度の最低賃金で体験時間ごとの賃金の下限を当サイトが算出しました。";
const URL = "/knowledge/taiken-nyusha/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "体験入社の意味と、法律上の位置づけ" },
  { id: "check", label: "労働者に当たるかの判断要素の早見表（当サイト整理）" },
  { id: "wage", label: "労働者に当たる場合の賃金と、最低賃金で見た下限額" },
  { id: "rosai", label: "労災保険と、労働者に当たらない場合の扱い" },
  { id: "compare", label: "試用期間・トライアル雇用との違い" },
  { id: "prepare", label: "参加前に確認したいこと（在職中の方の注意点）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "体験入社で給料は出ますか？",
    a: "体験の実態によって異なります。会社の指揮命令を受けて実際の業務を行い、その成果が会社に帰属する場合は、労働基準法上の労働者に当たる可能性が高く、最低賃金以上の賃金の支払いが必要になります。オフィス見学や業務説明が中心で、指揮命令を受けない場合は、労働者に当たらず、交通費などの実費だけの支給となることがあります。",
  },
  {
    q: "体験入社が無給と言われました。問題はありますか？",
    a: "見学・説明が中心であれば、直ちに問題になるとは限りません。一方、指示を受けて実際の開発作業などを行う場合は、名称にかかわらず労働に当たる可能性があり、無給の扱いは最低賃金法第4条や労働基準法第24条との関係で問題になり得ます。参加前に体験の内容と契約形態を確認し、判断に迷う場合は労働基準監督署などにご相談ください。",
  },
  {
    q: "体験入社中にけがをしたら労災保険は使えますか？",
    a: "体験入社の参加者が労働者に当たる場合は、労働者災害補償保険法第3条により、短期間でも労災保険の対象になると考えられます。労働者に当たらない見学型の場合は労災保険の対象外のため、企業側の保険等の扱いを事前に確認しておくと安心です。",
  },
  {
    q: "在職中でも体験入社に参加できますか？",
    a: "参加自体は可能ですが、雇用契約による就労に当たる場合は、労働基準法第38条により現職との労働時間が通算されます。また、現職の就業規則で他社での就労に届出や許可が必要とされていることがあるため、事前に確認することをおすすめします。",
  },
  {
    q: "体験入社とトライアル雇用は同じものですか？",
    a: "異なります。トライアル雇用は、ハローワーク等の紹介により、職業経験の不足などから就職が困難な求職者を原則3か月の有期雇用で雇い入れる制度で、事業主には月額最大4万円の助成金が最長3か月支給されます。安定した職業に就いている方は対象外のため、在職中の転職活動で使う制度ではありません。",
  },
];

export default function TaikenNyushaPage() {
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
          { name: "体験入社" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">体験入社とは｜給料は出るか・労働者に当たる基準と労災・最低賃金を公的資料で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】体験入社で給料は出るか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>体験入社という言葉は法律に定義がなく、見学や説明を受けるだけなのか、会社の指示を受けて実際の業務をするのかによって扱いが変わります。会社の指揮命令の下で業務に従事し、その成果が会社に帰属する場合は、労働基準法上の「労働者」に当たる可能性が高く、その場合は最低賃金以上の賃金の支払いと労災保険の適用が必要になります（目安）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・労働者に当たるかは、契約の名称ではなく実態（仕事の指示を断れるか、業務の進め方を指示されるか、時間と場所を拘束されるか等）で判断されます（昭和60年 労働基準法研究会報告）</li>
              <li>・労働者に当たる場合の賃金の下限は、東京都で1日8時間1万240円、3日間で3万720円です（令和8年度の東京都最低賃金1,280円から当サイト算出）</li>
              <li>・在職中に体験入社に参加する場合は、現職との労働時間の通算（労働基準法第38条）や、現職の就業規則の副業・兼業の定めも確認が必要です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            転職の選考では、内定前に「体験入社」「職場体験」「トライアル就業」などの名前で、数時間から数日、実際の職場で過ごす機会を設ける企業があります。ITエンジニアの場合、チームの開発作業への参加やペアプログラミング、実際のコードを使った課題などが含まれることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、労働基準法・最低賃金法・労働者災害補償保険法の現行条文（e-Gov 法令API、2026年12月19日時点）と、厚生労働省が公表している判断基準・通達・最低賃金の資料を確認し、体験入社で賃金や労災がどう扱われるかを整理しました。個別の事案の判断は実態によって異なるため、本記事の内容は判断の目安としてご利用ください。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "労働基準法・最低賃金法・労働者災害補償保険法（e-Gov 法令API、2026年12月19日時点の条文）",
            "厚生労働省 労働基準法研究会報告（昭和60年）",
            "厚生労働省 労働基準法における労働者性の関連通達（令和7年3月時点）",
            "厚生労働省 令和8年度 地域別最低賃金 答申状況",
            "厚生労働省 トライアル雇用助成金（一般トライアルコース）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">体験入社の意味と、法律上の位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法・最低賃金法・労働者災害補償保険法の条文には、「体験入社」という用語はありません（当サイトで2026年12月19日時点の条文を検索）。そのため、体験入社が法律上どう扱われるかは、名称ではなく、参加者が労働基準法上の「労働者」に当たるかどうかで決まります。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            労働基準法第9条　この法律で「労働者」とは、職業の種類を問わず、事業又は事務所（以下「事業」という。）に使用される者で、賃金を支払われる者をいう。<br />労働基準法第11条　この法律で賃金とは、賃金、給料、手当、賞与その他名称の如何を問わず、労働の対償として使用者が労働者に支払うすべてのものをいう。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            昭和60年の<a href="https://www.mhlw.go.jp/content/001477330.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">労働基準法研究会報告</a>は、労働者に当たるかどうかを「使用される＝指揮監督下の労働」と「報酬の労務に対する対償性」の2つで判断するとし、この2つを総称して「使用従属性」と呼んでいます。また、雇用契約・請負契約といった契約形式にかかわらず、実質的な使用従属性を総合的に判断する必要があるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            体験入社に近い場面について、厚生労働省は学生のインターンシップに関する通達（平成9年9月18日付け基発第636号）で、次のように示しています。学生を対象とした通達ですが、判断の枠組みは上記の使用従属性と同じです。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            インターンシップにおいての実習が、見学や体験的なものであり使用者から業務に係る指揮命令を受けていると解されないなど使用従属関係が認められない場合には、労働基準法第９条に規定される労働者に該当しないものであるが、直接生産活動に従事するなど当該作業による利益・効果が当該事業場に帰属し、かつ、事業場と学生との間に使用従属関係が認められる場合には、当該学生は労働者に該当するものと考えられ、また、この判断は、個々の実態に即して行う必要がある。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「労働基準法における労働者性の関連通達」（令和7年3月時点）36ページ。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この考え方に沿うと、体験入社は大きく2つに分かれます。オフィス見学・業務説明・社員との座談会が中心のものは、労働者に当たらない方向に、チームの一員として実際の開発作業やチケットの対応を指示どおりに行うものは、労働者に当たる方向に傾きます。カジュアル面談との違いは<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談</Link>でご説明しています。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働者に当たるかの判断要素の早見表（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            昭和60年の労働基準法研究会報告が挙げる判断要素を、体験入社の場面に当てはめて整理しました。どれか1つで決まるものではなく、全体を見て総合的に判断されます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">報告書の判断要素</th><th className="border border-slate-200 px-3 py-2 text-left">労働者に当たる方向に傾く体験入社の例</th><th className="border border-slate-200 px-3 py-2 text-left">労働者に当たらない方向に傾く体験入社の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">仕事の依頼・業務従事の指示に対する諾否の自由</td><td className="border border-slate-200 px-3 py-2">割り当てられたタスクを断れない</td><td className="border border-slate-200 px-3 py-2">参加するプログラムを自分で選べる・途中で辞退できる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務の内容・遂行方法に対する指揮命令</td><td className="border border-slate-200 px-3 py-2">担当者の指示に沿って本番のコードを修正し、レビューを受けて反映する</td><td className="border border-slate-200 px-3 py-2">説明を聞く・既存の画面やコードを見学する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">通常予定されている業務以外の業務への従事</td><td className="border border-slate-200 px-3 py-2">選考課題以外の作業（資料作成、問い合わせ対応など）も頼まれる</td><td className="border border-slate-200 px-3 py-2">あらかじめ示された見学・説明の範囲だけ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">勤務場所・勤務時間の指定と管理（拘束性）</td><td className="border border-slate-200 px-3 py-2">始業・終業時刻を指定され、勤怠を記録される</td><td className="border border-slate-200 px-3 py-2">来社時間は目安のみで、時間の管理はない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労務提供の代替性</td><td className="border border-slate-200 px-3 py-2">本人以外が代わりに作業することは認められない</td><td className="border border-slate-200 px-3 py-2">（体験入社ではほとんど問題にならない要素です）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">報酬の労務対償性</td><td className="border border-slate-200 px-3 py-2">時間給・日給で支払われる、作業時間に応じて額が変わる</td><td className="border border-slate-200 px-3 py-2">交通費などの実費だけが支給される</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他の補強要素（服務規律の適用、労働保険の適用など）</td><td className="border border-slate-200 px-3 py-2">就業規則や服務規律を守るよう求められ、労働保険の手続きがとられる</td><td className="border border-slate-200 px-3 py-2">入館ルールの説明程度にとどまる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。左列は昭和60年 労働基準法研究会報告の「第2 「労働者性」の判断基準」の項目です。中・右列の例は、報告書の基準を体験入社の場面に当てはめた当サイトの例示であり、公的な判断例ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            インターンシップの通達では、作業の「利益・効果が当該事業場に帰属」することも判断材料に挙げられています。体験入社で書いたコードがそのまま本番環境にリリースされる場合や、顧客向けの成果物に使われる場合は、労働者に当たる方向の事情になると考えられます。
          </p>
        </section>

        <section id="wage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働者に当たる場合の賃金と、最低賃金で見た下限額</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働者に当たる場合、体験入社の時間に対しても賃金を支払う必要があります。労働基準法第24条は、賃金を通貨で、直接労働者に、全額を支払うことを定めています。最低賃金法第4条は、最低賃金額以上の賃金の支払いを使用者に義務付けており、地域別最低賃金を下回った場合の罰則は50万円以下の罰金です（同法第40条）。「不採用なら無給」「謝礼として交通費のみ」という条件は、体験の実態が労働に当たる場合には、これらの規定との関係が問題になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、厚生労働省の<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">労働時間の適正な把握のためのガイドライン</a>は、使用者の指揮命令下に置かれている時間を労働時間とし、「参加することが業務上義務づけられている研修・教育訓練の受講」の時間も労働時間として扱うとしています。体験入社の初めに受けるオリエンテーションやツールの説明も、参加が義務付けられていれば労働時間に含まれる可能性があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">令和8年度の最低賃金で見た、体験入社の賃金の下限額</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">都道府県</th><th className="border border-slate-200 px-3 py-2 text-right">最低賃金（時間額）</th><th className="border border-slate-200 px-3 py-2 text-right">半日（4時間）</th><th className="border border-slate-200 px-3 py-2 text-right">1日（8時間）</th><th className="border border-slate-200 px-3 py-2 text-right">3日間（8時間×3日）</th><th className="border border-slate-200 px-3 py-2 text-left">発効日</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">東京都</td><td className="border border-slate-200 px-3 py-2 text-right">1,280円</td><td className="border border-slate-200 px-3 py-2 text-right">5,120円</td><td className="border border-slate-200 px-3 py-2 text-right">10,240円</td><td className="border border-slate-200 px-3 py-2 text-right">30,720円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">神奈川県</td><td className="border border-slate-200 px-3 py-2 text-right">1,279円</td><td className="border border-slate-200 px-3 py-2 text-right">5,116円</td><td className="border border-slate-200 px-3 py-2 text-right">10,232円</td><td className="border border-slate-200 px-3 py-2 text-right">30,696円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大阪府</td><td className="border border-slate-200 px-3 py-2 text-right">1,231円</td><td className="border border-slate-200 px-3 py-2 text-right">4,924円</td><td className="border border-slate-200 px-3 py-2 text-right">9,848円</td><td className="border border-slate-200 px-3 py-2 text-right">29,544円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">埼玉県</td><td className="border border-slate-200 px-3 py-2 text-right">1,196円</td><td className="border border-slate-200 px-3 py-2 text-right">4,784円</td><td className="border border-slate-200 px-3 py-2 text-right">9,568円</td><td className="border border-slate-200 px-3 py-2 text-right">28,704円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">千葉県</td><td className="border border-slate-200 px-3 py-2 text-right">1,195円</td><td className="border border-slate-200 px-3 py-2 text-right">4,780円</td><td className="border border-slate-200 px-3 py-2 text-right">9,560円</td><td className="border border-slate-200 px-3 py-2 text-right">28,680円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">愛知県</td><td className="border border-slate-200 px-3 py-2 text-right">1,195円</td><td className="border border-slate-200 px-3 py-2 text-right">4,780円</td><td className="border border-slate-200 px-3 py-2 text-right">9,560円</td><td className="border border-slate-200 px-3 py-2 text-right">28,680円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">京都府</td><td className="border border-slate-200 px-3 py-2 text-right">1,180円</td><td className="border border-slate-200 px-3 py-2 text-right">4,720円</td><td className="border border-slate-200 px-3 py-2 text-right">9,440円</td><td className="border border-slate-200 px-3 py-2 text-right">28,320円</td><td className="border border-slate-200 px-3 py-2">令和8年11月16日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">兵庫県</td><td className="border border-slate-200 px-3 py-2 text-right">1,172円</td><td className="border border-slate-200 px-3 py-2 text-right">4,688円</td><td className="border border-slate-200 px-3 py-2 text-right">9,376円</td><td className="border border-slate-200 px-3 py-2 text-right">28,128円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">広島県</td><td className="border border-slate-200 px-3 py-2 text-right">1,141円</td><td className="border border-slate-200 px-3 py-2 text-right">4,564円</td><td className="border border-slate-200 px-3 py-2 text-right">9,128円</td><td className="border border-slate-200 px-3 py-2 text-right">27,384円</td><td className="border border-slate-200 px-3 py-2">令和8年10月11日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">北海道</td><td className="border border-slate-200 px-3 py-2 text-right">1,131円</td><td className="border border-slate-200 px-3 py-2 text-right">4,524円</td><td className="border border-slate-200 px-3 py-2 text-right">9,048円</td><td className="border border-slate-200 px-3 py-2 text-right">27,144円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">福岡県</td><td className="border border-slate-200 px-3 py-2 text-right">1,114円</td><td className="border border-slate-200 px-3 py-2 text-right">4,456円</td><td className="border border-slate-200 px-3 py-2 text-right">8,912円</td><td className="border border-slate-200 px-3 py-2 text-right">26,736円</td><td className="border border-slate-200 px-3 py-2">令和8年10月4日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宮城県</td><td className="border border-slate-200 px-3 py-2 text-right">1,098円</td><td className="border border-slate-200 px-3 py-2 text-right">4,392円</td><td className="border border-slate-200 px-3 py-2 text-right">8,784円</td><td className="border border-slate-200 px-3 py-2 text-right">26,352円</td><td className="border border-slate-200 px-3 py-2">令和8年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">宮崎県（最低額）</td><td className="border border-slate-200 px-3 py-2 text-right">1,085円</td><td className="border border-slate-200 px-3 py-2 text-right">4,340円</td><td className="border border-slate-200 px-3 py-2 text-right">8,680円</td><td className="border border-slate-200 px-3 py-2 text-right">26,040円</td><td className="border border-slate-200 px-3 py-2">令和8年10月24日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全国加重平均</td><td className="border border-slate-200 px-3 py-2 text-right">1,177円</td><td className="border border-slate-200 px-3 py-2 text-right">4,708円</td><td className="border border-slate-200 px-3 py-2 text-right">9,416円</td><td className="border border-slate-200 px-3 py-2 text-right">28,248円</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出（最低賃金×時間）。最低賃金と発効日（予定）は厚生労働省「令和8年度 地域別最低賃金 答申状況」によります。発効日は異議申出の状況等により変更となる可能性があるとされているため、勤務地の都道府県労働局の公表もご確認ください。休憩時間は含めず、1日8時間以内・時間外労働なしを前提としています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この表は法律上の下限を示したものです。実際に支払われる額は、企業と参加者の合意によって決まり、下限を上回る額を提示する企業もあります。最低賃金は勤務する事業場の所在地で適用されるため、リモートで参加する場合など勤務地が分かりにくい場合は、事前に企業に確認することをおすすめします。
          </p>
        </section>

        <section id="rosai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労災保険と、労働者に当たらない場合の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働者災害補償保険法第3条は「労働者を使用する事業を適用事業とする」と定めています。厚生労働省は、労働者（パートタイマー、アルバイトを含む）を一人でも雇用していれば、業種・規模を問わず労働保険の適用事業になると案内しています（農林水産の一部の事業を除く）。体験入社の参加者が労働者に当たる場合は、短期間であっても労災保険の対象になると考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、労働者に当たらない見学型の体験入社では、労災保険の給付の対象にはなりません。移動や作業を伴う体験の場合は、企業側で保険等の手当てをしているかを事前に確認しておくと安心です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            体験入社が労働に当たるにもかかわらず雇用契約が結ばれていない場合、けがをしたときの補償の扱いで争いになることがあります。参加前に、企業がどのような契約形態（雇用・業務委託・無償の見学など）を想定しているかを書面で確認することが重要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            試用期間中・入社後の社会保険の扱いは<Link href="/knowledge/probation-social-insurance/" className="text-blue-600 hover:underline">試用期間中の社会保険</Link>でご説明しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">試用期間・トライアル雇用との違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">体験入社（見学型）</th><th className="border border-slate-200 px-3 py-2 text-left">体験入社（就労型）</th><th className="border border-slate-200 px-3 py-2 text-left">試用期間</th><th className="border border-slate-200 px-3 py-2 text-left">トライアル雇用（一般トライアルコース）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">法律上の位置づけ</td><td className="border border-slate-200 px-3 py-2">法律に定義なし。労働者に当たらない方向</td><td className="border border-slate-200 px-3 py-2">法律に定義なし。労働者に当たる可能性が高い</td><td className="border border-slate-200 px-3 py-2">雇用契約の一部。労働基準法第21条に「試の使用期間」の規定</td><td className="border border-slate-200 px-3 py-2">ハローワーク等の紹介による原則3か月の有期雇用</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">期間の例</td><td className="border border-slate-200 px-3 py-2">数時間〜1日</td><td className="border border-slate-200 px-3 py-2">数日程度</td><td className="border border-slate-200 px-3 py-2">企業が定める期間</td><td className="border border-slate-200 px-3 py-2">原則3か月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金</td><td className="border border-slate-200 px-3 py-2">交通費等の実費のみのことが多い</td><td className="border border-slate-200 px-3 py-2">最低賃金以上の賃金が必要</td><td className="border border-slate-200 px-3 py-2">雇用契約どおり</td><td className="border border-slate-200 px-3 py-2">雇用契約どおり</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労災保険</td><td className="border border-slate-200 px-3 py-2">対象外</td><td className="border border-slate-200 px-3 py-2">対象</td><td className="border border-slate-200 px-3 py-2">対象</td><td className="border border-slate-200 px-3 py-2">対象</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">対象者</td><td className="border border-slate-200 px-3 py-2">選考中の応募者</td><td className="border border-slate-200 px-3 py-2">選考中の応募者</td><td className="border border-slate-200 px-3 py-2">入社した労働者</td><td className="border border-slate-200 px-3 py-2">職業経験の不足などから就職が困難な求職者（2年以内に2回以上の離職・転職、離職期間1年超など）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。試用期間は労働基準法第21条、トライアル雇用は厚生労働省「トライアル雇用助成金（一般トライアルコース）」のページとリーフレット（R8.4.8）によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            試用期間は雇用契約が成立した後の期間で、労働基準法第21条により、試用期間中の者でも14日を超えて引き続き使用された場合は解雇予告の規定が適用されます。詳しくは<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            トライアル雇用は、ハローワーク等の紹介により対象者を原則3か月の有期雇用で雇い入れる制度で、要件を満たした事業主には、支給対象者1人につき月額最大4万円（母子家庭の母等または父子家庭の父の場合は5万円）が最長3か月支給されます。トライアル雇用では雇用保険の被保険者資格取得の手続きも必要とされています。紹介日の前日時点で安定した職業に就いている方は対象にならないため、在職中に転職活動をしている方が利用する制度ではありません。
          </p>
        </section>

        <section id="prepare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">参加前に確認したいこと（在職中の方の注意点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            体験入社の案内を受けたら、次の点を事前に確認しておくと、条件の食い違いを防ぎやすくなります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>体験の内容：見学・説明が中心か、実際の業務を行うか。書いたコードが本番に反映されるか</li>
            <li>契約形態：雇用契約を結ぶか、業務委託か、無償の見学か。雇用契約の場合、労働基準法第15条により賃金・労働時間などの労働条件の明示が必要です</li>
            <li>賃金・交通費：支払いの有無、時給・日給の額、支払日と方法</li>
            <li>時間と場所：開始・終了時刻、勤務地（リモートの場合の扱いを含む）</li>
            <li>労災・保険：けがをした場合の補償の扱い</li>
            <li>情報の取扱い：体験中に知った企業の情報の取扱い。あわせて、現職の秘密情報を持ち込まないこと</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">在職中の方は、現職との労働時間の通算に注意</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法第38条第1項は「労働時間は、事業場を異にする場合においても、労働時間に関する規定の適用については通算する」と定めています。体験入社が雇用契約による労働に当たる場合、現職の労働時間と体験入社の労働時間は、事業主が異なっても通算の対象になります（厚生労働省「副業・兼業の促進に関するガイドライン」）。平日の業務終了後や休日に参加すると、通算して法定労働時間を超える場合があります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、現職の就業規則で、他社での就労に届出や許可が必要とされていることがあります。有給休暇を使って参加する場合でも、体験入社が雇用契約による就労に当たるときは、現職の副業・兼業の規定を確認することをおすすめします。副業収入の税金の扱いは<Link href="/knowledge/side-job-tax/" className="text-blue-600 hover:underline">副業の確定申告</Link>、内定後の条件確認は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働条件や賃金の支払いについて企業と認識が食い違った場合は、勤務地を管轄する労働基準監督署や都道府県労働局の総合労働相談コーナーに相談できます。関係する主な法律の全体像は<Link href="/knowledge/labor-law/" className="text-blue-600 hover:underline">労働法とは</Link>にまとめています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月19日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令検索「労働基準法」（第9条・第11条・第15条・第21条・第24条・第38条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov 法令検索「最低賃金法」（第4条・第40条）：<a href="https://laws.e-gov.go.jp/law/334AC0000000137" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/334AC0000000137</a></li>
            <li>e-Gov 法令検索「労働者災害補償保険法」（第3条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000050" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000050</a></li>
            <li>厚生労働省「労働基準法研究会報告（労働基準法の「労働者」の判断基準について）」昭和60年12月19日：<a href="https://www.mhlw.go.jp/content/001477330.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001477330.pdf</a></li>
            <li>厚生労働省「労働基準法における労働者性の関連通達」令和7年3月時点（24 インターンシップ 平成9年9月18日付け基発第636号、36ページ）：<a href="https://www.mhlw.go.jp/content/001462702.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001462702.pdf</a></li>
            <li>厚生労働省「労働時間の適正な把握のために使用者が講ずべき措置に関するガイドライン」：<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/file/06-Seisakujouhou-11200000-Roudoukijunkyoku/0000149439.pdf</a></li>
            <li>厚生労働省「令和8年度 地域別最低賃金 答申状況」（別紙）：<a href="https://www.mhlw.go.jp/content/11302000/001745621.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11302000/001745621.pdf</a></li>
            <li>厚生労働省 報道発表「全ての都道府県で地域別最低賃金の改定額が答申されました」令和8年9月3日：<a href="https://www.mhlw.go.jp/stf/newpage_75950.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_75950.html</a></li>
            <li>厚生労働省「労働保険とはこのような制度です」：<a href="https://www.mhlw.go.jp/bunya/roudoukijun/howtoroudouhoken/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/bunya/roudoukijun/howtoroudouhoken/index.html</a></li>
            <li>厚生労働省「トライアル雇用助成金（一般トライアルコース）」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/newpage_16286.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/newpage_16286.html</a></li>
            <li>厚生労働省「トライアル雇用助成金（一般トライアルコース）のご案内」事業主向けリーフレット（R8.4.8）：<a href="https://www.mhlw.go.jp/content/11600000/001689685.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/001689685.pdf</a></li>
            <li>厚生労働省「副業・兼業」（副業・兼業の促進に関するガイドライン等）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000192188.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000192188.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "試用期間とは", href: "/knowledge/probation/" },
              { name: "試用期間中の社会保険", href: "/knowledge/probation-social-insurance/" },
              { name: "カジュアル面談の進め方", href: "/knowledge/casual-interview/" },
              { name: "オファー面談で聞くこと", href: "/knowledge/offer-meeting/" },
              { name: "労働法とは", href: "/knowledge/labor-law/" },
              { name: "副業の確定申告", href: "/knowledge/side-job-tax/" },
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
