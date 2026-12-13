import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "面接結果が来ないときの対処法｜法令上の通知の定めと応募経路別の問い合わせ先を一次情報で整理【2026年】";
const DESCRIPTION =
  "面接結果が来ないときは、面接で伝えられた期日を過ぎてから応募経路ごとの窓口に問い合わせます。応募者本人への通知期限を定めた法令は確認できませんでしたが、ハローワーク紹介では求人者が採否をハローワークへ速やかに通知するものとされています。経路別の違いを表で整理しました。";
const URL = "/knowledge/interview-result-waiting/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "面接結果の通知について法令が定めていること" },
  { id: "egov", label: "法令の中の「採否」「選考の結果」（当サイトのe-Gov検索集計）" },
  { id: "route", label: "応募経路別の通知の仕組みと問い合わせ先（当サイト作成）" },
  { id: "hellowork", label: "ハローワークの紹介・オンライン自主応募の場合" },
  { id: "agent", label: "転職エージェント（民間の職業紹介）経由の場合" },
  { id: "steps", label: "問い合わせの手順と時期の目安" },
  { id: "mail", label: "問い合わせメールの文例" },
  { id: "after", label: "不採用だった場合・内定が出た場合に確認すること" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "面接結果は何日くらいで来るものですか？",
    a: "結果連絡までの日数を定めた法令や、公的機関が示す標準的な日数は、当サイトが確認した範囲では見当たりませんでした。日数は企業の選考の進め方によって異なるため、面接の際に伝えられた期日が最も確かな目安です。期日が示されなかった場合は、問い合わせの際に結果連絡の予定時期を尋ねる方法をおすすめしています。",
  },
  {
    q: "企業には面接結果を応募者に通知する義務がありますか？",
    a: "当サイトが職業安定法、同法施行規則、職業安定法に基づく指針（平成11年労働省告示第141号）を確認した範囲では、求人者が応募者本人に採否を通知する義務や期限を定めた規定は見当たりませんでした。一方、ハローワークから紹介を受けた求人者は、紹介元のハローワークに対し、採用したかどうかと、採用しないときはその理由を速やかに通知するものとされています（職業安定法施行規則第4条の2第8項）。",
  },
  {
    q: "ハローワークの紹介で受けた面接の結果が来ません。どうすればよいですか？",
    a: "まず企業の採用担当者に問い合わせ、あわせて紹介状を発行したハローワークの窓口に相談できます。ハローワークは求人者に対し、選考が終わった応募者に結果を連絡すること、ハローワークにも選考結果を登録することを案内しています。求職者マイページを開設している場合は、マイページのメッセージや求職活動状況の確認画面に結果が届いていないかも確認してください。",
  },
  {
    q: "転職エージェント経由の場合、企業に直接問い合わせてもよいですか？",
    a: "エージェント経由の選考では、日程調整や結果連絡をエージェントが仲介するのが一般的です。直接の問い合わせを禁じる法令はありませんが、連絡経路が二重になると行き違いが生じるおそれがあるため、まず担当者に確認するのが無難です。担当者から回答が得られない場合は、職業紹介責任者が苦情の処理を統括することとされています（職業安定法第32条の14）。",
  },
  {
    q: "問い合わせると選考で不利になりますか？",
    a: "問い合わせが選考にどう影響するかを示す公的なデータはありません。当サイトでは、伝えられた期日を過ぎてから、応募職種・面接日・氏名を明記して1回問い合わせる方法をご案内しています。期日前の催促や、短い間隔での繰り返しの連絡は控えるのが無難です。",
  },
  {
    q: "不採用の理由を教えてもらうことはできますか？",
    a: "厚生労働省は、雇用主には採用方針・採用基準・採否の決定などの「採用の自由」が認められていると説明しています。応募者本人に不採用理由を説明する義務を定めた規定は、当サイトの確認範囲では見当たりませんでした。なお、ハローワーク紹介の場合、求人者は採用しない理由をハローワークに通知するものとされています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト集計：e-Gov 法令API v2 キーワード検索（2026年12月14日実行）
const egovRows: { word: string; laws: string; hits: string; note: string }[] = [
  { word: "採否", laws: "10", hits: "13", note: "日本銀行法・自衛隊法・日本年金機構法など。労働・職業紹介に関する法令は0件" },
  { word: "選考の結果", laws: "8", hits: "14", note: "人事院規則8―12（国家公務員）、国立大学法人法など。民間企業の採用に関する法令は0件" },
  { word: "採用したかどうか", laws: "1", hits: "1", note: "職業安定法施行規則 第4条の2第8項（ハローワーク紹介の求人者→ハローワーク）" },
  { word: "採否の通知", laws: "0", hits: "0", note: "" },
  { word: "採用の通知", laws: "0", hits: "0", note: "" },
  { word: "不採用", laws: "0", hits: "0", note: "" },
];

// 当サイト作成：法令・厚生労働省・ハローワークの公式情報から整理（2026年12月14日確認）
const routeRows: {
  route: string;
  rule: string;
  basis: string;
  contact: string;
  note: string;
}[] = [
  {
    route: "企業への直接応募（企業の採用サイト・求人サイトなど）",
    rule: "応募者本人への通知の期限・方法を定めた規定は確認できませんでした。連絡の時期と方法は企業ごとに異なります",
    basis: "職業安定法・同法施行規則・指針（平成11年労働省告示第141号）に該当規定なし（当サイトの確認範囲）",
    contact: "面接の案内を送ってきた採用担当者",
    note: "面接で伝えられた期日・連絡方法を基準にします。返信がない場合でも、法令上の手続きで回答を求める方法はありません",
  },
  {
    route: "ハローワークの紹介（紹介状あり）",
    rule: "求人者は紹介元のハローワークに、採用したかどうかと、採用しないときはその理由を速やかに通知するものとされています。応募者本人へも結果を連絡するよう、ハローワークが求人者に案内しています",
    basis: "職業安定法施行規則 第4条の2第8項、ハローワークインターネットサービス（事業主向け）",
    contact: "採用担当者、または紹介状を発行したハローワークの窓口",
    note: "求職者マイページを開設している場合、結果がマイページに届くことがあります。届くメールの送信元は system@mail.hellowork.mhlw.go.jp です",
  },
  {
    route: "ハローワークインターネットサービスのオンライン自主応募",
    rule: "紹介ではないため施行規則第4条の2第8項の対象外ですが、ハローワークは求人者に、選考結果をハローワークへ連絡するよう依頼しています",
    basis: "ハローワークインターネットサービス「求人者マイページでの選考結果の登録等について」",
    contact: "求職者マイページのメッセージ、または採用担当者",
    note: "メッセージのやりとりは、選考結果の登録後1週間または求人無効後の翌々々月末を過ぎるとできなくなります",
  },
  {
    route: "転職エージェント（民間の職業紹介事業者）の紹介",
    rule: "求人者から事業者への通知期限を定めた規定は確認できませんでした。事業者は求人求職管理簿に採用・不採用の別を記載することとされています",
    basis: "職業安定法施行規則 第24条の7、厚生労働省「職業紹介事業の業務運営要領」第3",
    contact: "担当のキャリアアドバイザー。回答が得られない場合は職業紹介責任者",
    note: "職業紹介責任者は、求人者・求職者からの苦情の処理を統括します（職業安定法第32条の14第1号）",
  },
];

export default function InterviewResultWaitingPage() {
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
          { name: "面接結果が来ないとき" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          面接結果が来ないときの対処法｜法令上の通知の定めと応募経路別の問い合わせ先を一次情報で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】面接結果が来ないときの対処法</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              面接結果が来ないときは、面接で伝えられた期日を過ぎてから、応募した経路の窓口（直接応募は採用担当者、ハローワーク紹介は採用担当者または紹介元のハローワーク、転職エージェント経由は担当者）に1回問い合わせます。当サイトが職業安定法・同法施行規則・同法に基づく指針を確認した範囲では、企業が応募者本人に採否を通知する義務や期限を定めた規定は見当たりませんでした。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ハローワークの紹介を受けた求人者は、ハローワークに「採用したかどうか」と不採用の理由を速やかに通知するものとされています（職業安定法施行規則第4条の2第8項）</li>
              <li>・当サイトがe-Govの法令検索で調べた範囲では、「採否の通知」「採用の通知」「不採用」を用いた法令は0件でした</li>
              <li>・転職エージェントは、紹介した求職者の採用・不採用の別を求人求職管理簿に記載することとされています（厚生労働省 業務運営要領）</li>
              <li>・結果連絡までの日数について公的な基準は確認できませんでした。面接で伝えられた期日が最も確かな目安です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          面接の後、予定していた時期を過ぎても結果の連絡がないと、問い合わせてよいのか、いつまで待つべきかの判断に迷います。本記事では、企業が採否を知らせる仕組みが法令や公的な案内でどう定められているかを、e-Gov法令API、厚生労働省、ハローワークの公式情報で確認し、応募経路ごとの問い合わせ先と手順を整理しています。法令中の用語の使われ方は、当サイトがe-Govのキーワード検索で集計しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          他社の内定の返答期限が迫っている場合の対応は<Link href="/knowledge/offer-deadline/" className="text-blue-600 hover:underline">内定承諾の期限と延長の頼み方</Link>で、応募経路ごとの違いは<Link href="/knowledge/direct-apply/" className="text-blue-600 hover:underline">直接応募とエージェント経由の違い</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "e-Gov 法令API v2：職業安定法 第5条の3・第32条の14、職業安定法施行規則 第4条の2・第24条の7（2026年12月14日時点の現行条文）",
            "e-Gov 法令API v2 キーワード検索（当サイト集計）",
            "厚生労働省 法令等データベース「職業紹介事業者、求人者、労働者の募集を行う者…がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号）",
            "厚生労働省「職業紹介事業の業務運営要領」第3、厚生労働省「公正な採用選考の基本」",
            "ハローワークインターネットサービス 求人者マイページでの選考結果の登録等について・応募者管理について・オンラインハローワーク紹介について・よくあるご質問",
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

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接結果の通知について法令が定めていること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">応募者本人への通知：確認した範囲では定めがありません</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、求人・採用の手続きを定める職業安定法、職業安定法施行規則、同法に基づく「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号。以下「指針」）を確認しました。その範囲では、企業が応募者本人に対して採否を通知する義務や、通知までの期限を定めた規定は見当たりませんでした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            指針は、均等待遇、労働条件等の明示、求人情報の的確な表示、個人情報の取扱いなどを定めていますが、採否の通知に関する項目はありません。指針の第七は、労働者の募集を行う者に対し、募集に応じた者からの苦情を適切かつ迅速に処理するための体制の整備に努めることを求めています。また、厚生労働省の「公正な採用選考の基本」は、雇用主には採用方針・採用基準・採否の決定などの「採用の自由」が認められていると説明しています。そのため、結果連絡の時期や方法、不採用理由を伝えるかどうかは、各企業の運用によって異なります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">ハローワーク紹介の場合：求人者からハローワークへの通知</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法施行規則第4条の2第8項は、「求人者は、公共職業安定所から求職者の紹介を受けたときは、当該公共職業安定所に、その者を採用したかどうかを及び採用しないときはその理由を、速やかに、通知するものとする」と定めています（表記はe-Gov掲載の条文のとおりです）。通知先は応募者本人ではなく紹介元のハローワークですが、ハローワークの紹介で受けた選考については、結果がハローワークに伝わる仕組みが省令で定められています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">内定の段階：労働条件の明示</h3>
          <p className="text-slate-600 leading-relaxed">
            採用が決まる段階については、指針の第三の二が、求人票などで最初に示した労働条件を変更・特定・削除・追加して労働契約を結ぼうとする場合に、その変更内容等を明示することを求人者等に求めています（職業安定法第5条の3第3項）。同（四）は、この明示を、労働契約を締結するかどうか求職者が考える時間が確保されるよう、業務の内容等の調整が終了した後、可能な限り速やかに行うこととしています。結果連絡そのものの期限ではありませんが、内定を出す段階では速やかな対応が求められている点は、問い合わせの際の参考になります。
          </p>
        </section>

        <section id="egov" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令の中の「採否」「選考の結果」（当サイトのe-Gov検索集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、デジタル庁が提供するe-Gov法令API（v2）のキーワード検索で、採否の通知に関係する語が現行の法令（法律・政令・府省令・規則など）の中に何か所あるかを調べました。民間企業の採用選考の結果通知に関係する規定は、職業安定法施行規則第4条の2第8項の1か所だけでした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>検索した語</th>
                  <th className={th}>該当した法令数</th>
                  <th className={th}>該当した文の数</th>
                  <th className={th}>主な該当法令・備考</th>
                </tr>
              </thead>
              <tbody>
                {egovRows.map((r) => (
                  <tr key={r.word}>
                    <td className={td}>{r.word}</td>
                    <td className={td}>{r.laws}</td>
                    <td className={td}>{r.hits}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月14日）。e-Gov法令API v2 のキーワード検索（https://laws.e-gov.go.jp/api/2/keyword）に各語を指定して実行した結果です。該当した文の数はAPIが返した sentence_count です。法令の条文中の文字列を検索した結果であり、告示（指針を含む）・通達・行政機関の案内文は含みません。指針は厚生労働省の法令等データベースで別に確認しました。法令の改正により件数は変わります。
          </p>
        </section>

        <section id="route" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募経路別の通知の仕組みと問い合わせ先（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            結果の連絡がどこを通って届くか、誰に問い合わせればよいかは、応募した経路によって異なります。当サイトでは、法令とハローワーク・厚生労働省の公式の案内から、経路ごとの違いを次の表に整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>応募経路</th>
                  <th className={th}>採否の通知に関する定め・案内</th>
                  <th className={th}>根拠</th>
                  <th className={th}>問い合わせ先</th>
                  <th className={th}>留意点</th>
                </tr>
              </thead>
              <tbody>
                {routeRows.map((r) => (
                  <tr key={r.route}>
                    <td className={td}>{r.route}</td>
                    <td className={td}>{r.rule}</td>
                    <td className={td}>{r.basis}</td>
                    <td className={td}>{r.contact}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月14日）。職業安定法第32条の14、職業安定法施行規則第4条の2第8項・第24条の7、指針（平成11年労働省告示第141号）、厚生労働省「職業紹介事業の業務運営要領」第3、ハローワークインターネットサービスの事業主向け・求職者向けの案内をもとに整理しました。「規定は確認できませんでした」は、上記の法令・告示を当サイトが確認した範囲での結果です。
          </p>
        </section>

        <section id="hellowork" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ハローワークの紹介・オンライン自主応募の場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークインターネットサービスの事業主向けの案内は、ハローワークから求職者の紹介を受けた場合やオンライン自主応募があった場合に、選考結果をハローワークに連絡するよう求人者に依頼しています。あわせて、「まず、選考が終わった応募者に対して、選考結果を連絡してください」とし、応募者が求職者マイページを開設している場合は求人者マイページから、開設していない場合は電話等により直接連絡するよう案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークへの選考結果の登録では、「選考結果」（「採用」または「不採用」）と「求人票の労働条件と採用条件の相違」（該当する場合）が必須の入力項目です。不採用の場合は、採用しなかった理由を所定の区分から選び、詳細も入力するよう求められています。求人者マイページからの登録は求人無効後の翌々々月末までで、それを過ぎた場合は紹介したハローワークへ電話等で連絡するよう案内されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            応募者の側では、次の点を確認してください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>求職者マイページの「求職活動状況の確認」画面とメッセージ。ハローワークのFAQでは、求人者からのメッセージや選考結果等が送信された場合にメールが自動送信されると案内されています</li>
            <li>迷惑メールフォルダ。同FAQは、迷惑メール対策により受信拒否されているケースがあるとし、system@mail.hellowork.mhlw.go.jp からの受信を許可するよう案内しています</li>
            <li>求人者とのメッセージのやりとりは、選考結果の登録後1週間または求人無効後の翌々々月末を過ぎるとできなくなります。期限を過ぎた後は、電話等で採用担当者または紹介元のハローワークに確認します</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            紹介状を発行したハローワークの窓口では、紹介した求人の状況について相談できます。窓口でどのような対応が受けられるかは、各ハローワークでご確認ください。ハローワークの使い方全般は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>でご説明しています。
          </p>
        </section>

        <section id="agent" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職エージェント（民間の職業紹介）経由の場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェントは、職業安定法上の職業紹介事業者です。求人者から事業者への採否の通知について、施行規則第4条の2第8項のような期限の定めは、当サイトの確認範囲では見当たりませんでした。一方、職業安定法施行規則第24条の7は、有料職業紹介事業者が備え付ける帳簿書類を求人求職管理簿と手数料管理簿と定めています。厚生労働省の「職業紹介事業の業務運営要領」は、求人求職管理簿の「職業紹介の取扱状況」として、職業紹介を行った時期、求職者の氏名、採用・不採用の別を記載し、採用された場合は採用年月日も記載することとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            エージェント経由の選考では、まず担当者に、企業から結果の連絡があったか、連絡予定日はいつかを確認します。担当者からの回答が得られない場合、有料職業紹介事業者が選任する職業紹介責任者は、求人者または求職者から申出を受けた苦情の処理を統括管理することとされています（職業安定法第32条の14第1号）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            エージェントから紹介を断られた場合の対応は<Link href="/knowledge/agent-rejection/" className="text-blue-600 hover:underline">転職エージェントに断られた時の対処法</Link>で、職業紹介事業者の制度上の位置づけは<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link>でご説明しています。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">問い合わせの手順と時期の目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            結果連絡までの日数について、法令や公的機関の案内で基準となる日数は確認できませんでした。そのため当サイトでは、面接の際に企業から伝えられた期日を基準とし、期日の翌営業日以降を問い合わせの目安としています。期日が示されなかった場合は、問い合わせの際に結果連絡の予定時期を尋ねる方法をおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>面接の際に伝えられた結果連絡の期日と方法（電話・メール・マイページ）を、メモや案内メールで確認します</li>
            <li>迷惑メールフォルダ、留守番電話、ハローワークの求職者マイページ、エージェントの連絡手段に結果が届いていないかを確認します</li>
            <li>期日を過ぎていれば、応募経路ごとの窓口（上の表）に1回問い合わせます。応募職種・面接日・氏名を明記します</li>
            <li>回答の予定時期を確認します。他社の内定の返答期限がある場合は、その旨も伝えます</li>
            <li>回答がない場合も、他社の選考は並行して進めます。結果を待つ間に応募を止める必要はありません</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            期日前の催促や、短い間隔での繰り返しの連絡は控えるのが無難です。面接の終わりに結果連絡の時期を確認しておくと、待つ期間の判断がしやすくなります。逆質問の組み立て方は<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link>をご覧ください。
          </p>
        </section>

        <section id="mail" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">問い合わせメールの文例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            直接応募またはハローワーク紹介で、採用担当者にメールで問い合わせる場合の文例です。〔　〕内はご自身の状況に置き換えてください。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 text-sm text-slate-700 leading-7 mb-4 whitespace-pre-line">
            {`件名：〔応募職種〕の選考結果についてのお問い合わせ（〔氏名〕）

株式会社〔社名〕
人事部 採用ご担当 〔担当者名〕様

お世話になっております。〔月日〕に〔応募職種〕の面接を受けさせていただきました〔氏名〕です。
面接の際、〔月日〕頃までに結果をご連絡いただけると伺っておりましたが、現時点でご連絡を確認できておりません。行き違いでしたら申し訳ございませんが、選考の状況をお知らせいただけますと幸いです。

お忙しいところ恐れ入りますが、何卒よろしくお願い申し上げます。

〔氏名〕
〔電話番号〕〔メールアドレス〕`}
          </div>
          <p className="text-slate-600 leading-relaxed">
            他社から内定を受けて返答期限がある場合は、「〔月日〕までに他社へ返答する必要があるため」と理由を添えて、回答の予定時期を尋ねます。期限の延長を依頼する方法は<Link href="/knowledge/offer-deadline/" className="text-blue-600 hover:underline">内定承諾の期限と延長の頼み方</Link>でご説明しています。
          </p>
        </section>

        <section id="after" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">不採用だった場合・内定が出た場合に確認すること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">不採用の場合：応募書類の扱い</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            指針の第五の二（一）は、求人者を含む事業者に対し、収集目的に照らして保管する必要がなくなった個人情報を破棄または削除するための措置などを講じるとともに、求職者等からの求めに応じてその措置の内容を説明することを求めています。応募書類の返却や破棄の扱いを知りたい場合は、採用担当者に確認できます。ハローワークの求人者マイページ・求職者マイページに添付した応募書類は、求人者が選考結果を登録した時点などで両方のマイページから自動的に削除されると案内されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">内定の場合：労働条件の確認</h3>
          <p className="text-slate-600 leading-relaxed">
            内定の連絡を受けたら、労働条件の明示を書面などで受け、求人票や面接で示された条件との違いを確認します。ハローワークは求人者向けに、面接等の過程で求人票の労働条件を変更する場合は速やかに求職者に知らせるよう案内しています。条件の比べ方は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">内定条件の比較</Link>で、辞退する場合の伝え方は<Link href="/knowledge/offer-decline/" className="text-blue-600 hover:underline">内定辞退の伝え方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>内定の返答期限が迫っている場合：<Link href="/knowledge/offer-deadline/" className="text-blue-600 hover:underline">内定承諾の期限と延長の頼み方</Link></li>
            <li>応募経路の違い：<Link href="/knowledge/direct-apply/" className="text-blue-600 hover:underline">直接応募とエージェント経由の違い</Link></li>
            <li>ハローワークの紹介・職業訓練：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
            <li>職業紹介事業者の制度：<Link href="/knowledge/recruitment-agency/" className="text-blue-600 hover:underline">人材紹介会社とは</Link></li>
            <li>面接の終わりに確認すること：<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 職業安定法（昭和22年法律第141号）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-14</a></li>
            <li>e-Gov 法令検索 職業安定法：<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000141</a></li>
            <li>e-Gov 法令API v2 職業安定法施行規則（昭和22年労働省令第12号）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-14" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-14</a></li>
            <li>e-Gov 法令検索 職業安定法施行規則：<a href="https://laws.e-gov.go.jp/law/322M40002000012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40002000012</a></li>
            <li>e-Gov 法令API v2 キーワード検索（例：採否）：<a href="https://laws.e-gov.go.jp/api/2/keyword?keyword=%E6%8E%A1%E5%90%A6" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword?keyword=%E6%8E%A1%E5%90%A6</a></li>
            <li>厚生労働省 法令等データベース「職業紹介事業者、求人者、労働者の募集を行う者、募集受託者、募集情報等提供事業を行う者、労働者供給事業者、労働者供給を受けようとする者等がその責務等に関して適切に対処するための指針」（平成11年労働省告示第141号）：<a href="https://www.mhlw.go.jp/web/t_doc?dataId=00005680&dataType=0&pageNo=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/web/t_doc?dataId=00005680&amp;dataType=0&amp;pageNo=1</a></li>
            <li>厚生労働省「職業紹介事業の業務運営要領」第3 職業紹介事業の運営（PDF）：<a href="https://www.mhlw.go.jp/content/001570296.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001570296.pdf</a></li>
            <li>厚生労働省「公正な採用選考の基本」：<a href="https://kouseisaiyou.mhlw.go.jp/basic.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kouseisaiyou.mhlw.go.jp/basic.html</a></li>
            <li>ハローワークインターネットサービス「求人者マイページでの選考結果の登録等について」：<a href="https://www.hellowork.mhlw.go.jp/enterprise/selection_result.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/enterprise/selection_result.html</a></li>
            <li>ハローワークインターネットサービス「求人者マイページでの応募者管理について」：<a href="https://www.hellowork.mhlw.go.jp/enterprise/applmng.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/enterprise/applmng.html</a></li>
            <li>ハローワークインターネットサービス「オンラインハローワーク紹介について ～事業主の方へ～」：<a href="https://www.hellowork.mhlw.go.jp/enterprise/ent_service03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/enterprise/ent_service03.html</a></li>
            <li>ハローワークインターネットサービス「オンライン自主応募について ～求職者マイページをお持ちの方へ～」：<a href="https://www.hellowork.mhlw.go.jp/member/mem_service03.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/member/mem_service03.html</a></li>
            <li>ハローワークインターネットサービス「よくあるご質問（仕事をお探しの方）」：<a href="https://www.hellowork.mhlw.go.jp/help/question02.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/help/question02.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "内定承諾の期限と延長の頼み方【メール例文付き】", href: "/knowledge/offer-deadline/" },
              { name: "直接応募とエージェント経由の違い", href: "/knowledge/direct-apply/" },
              { name: "ハローワークのIT転職での使い方｜職業訓練と失業給付", href: "/knowledge/hello-work/" },
              { name: "内定辞退の伝え方【メール例文・電話の話し方】", href: "/knowledge/offer-decline/" },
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
