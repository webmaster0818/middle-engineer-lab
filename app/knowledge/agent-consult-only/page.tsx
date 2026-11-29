import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職エージェントに相談だけはできる？｜費用・退会を法令と8社で確認【2026年】";
const DESCRIPTION =
  "転職エージェントに相談だけすることは可能です。職業安定法は求職者からの手数料を原則禁止し、令和6年度の求職者手数料は全体の0.011％でした（当サイト集計）。転職を決めていない段階の利用・費用・退会方法を、主要8社の公式ページで比較しました。";
const URL = "/knowledge/agent-consult-only/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "職業安定法で定められていること" },
  { id: "fee", label: "費用：求職者から手数料を取れる例外と実際の徴収額（当サイト集計）" },
  { id: "companies", label: "主要8社の公式ページの記載（当サイト調べ）" },
  { id: "how", label: "相談だけで利用するときの進め方（当サイトの整理）" },
  { id: "check", label: "許可番号と事業者情報の確かめ方" },
  { id: "related", label: "転職エージェントの使い方の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職するか決めていなくても、転職エージェントに相談できますか？",
    a: "当サイトが確認した8社のうち7社は、転職を決めていない段階や情報収集の目的でも利用できる旨を公式ページに記載していました。たとえば、パソナキャリアは「転職活動をするか迷っている場合も、お気軽にご登録下さい」、ギークリーは「転職の意思が固まっていない方の、ご相談も受けつけております」としています。JACリクルートメントのよくあるご質問では、同様の記載を確認できませんでした。",
  },
  {
    q: "相談だけで終わった場合、費用を請求されることはありますか？",
    a: "職業安定法第32条の3第2項は、有料職業紹介事業者が求職者から手数料を徴収することを原則として禁止しています。例外は職業安定法施行規則第20条第2項で、芸能家・モデルのほか、年収700万円を超える職業に紹介して就職した経営管理者・科学技術者・熟練技能者に限られ、いずれも「紹介により就職した」場合の手数料です。就職していない相談の段階で、これらの例外に当たることはないと当サイトでは整理しています。また、確認した8社はいずれも公式ページで基本的な利用を無料としていました。ただし、ビズリーチのように任意の有料プランを用意しているサービスもあるため、申し込む前に料金の記載をご確認ください。",
  },
  {
    q: "相談した後、紹介された求人に応募しなければいけませんか？",
    a: "応募するかどうかは本人が決めることです。厚生労働省「職業紹介事業の業務運営要領」は、職業紹介事業者に対し「求職者の意思に反して特定の職業を強制するような接し方はしないこと」としています。JACリクルートメントも、応募するかどうかは「あくまでも転職希望者本人の意思によります」と公式に記載しています。断り方の文例は「転職エージェントの断り方・退会方法」の記事でご紹介しています。",
  },
  {
    q: "相談だけで利用をやめた後、登録した個人情報は消してもらえますか？",
    a: "業務運営要領は、職業紹介事業者に、本人から求められた場合の個人情報の開示・訂正（削除を含む）の取扱いを定めた規程の作成と、保管の必要がなくなった個人情報を破棄・削除する措置を求めています。ただし、退会と個人情報の削除が別の手続きになっているサービスもあります。レバテックは、レバテックIDを削除しても「個人情報削除の手続きは発生いたしません」としており、削除はプライバシーポリシーの開示等の請求の手続きによると案内しています。削除を希望する場合は、退会の際にその旨を明示して申し出ることをおすすめします。",
  },
  {
    q: "登録したのに、面談の案内が来ないことはありますか？",
    a: "あります。JACリクルートメントのよくあるご質問では、登録後に「すぐにご提案できる求人があった場合にコンサルタントとの面談をご用意しております」と記載されています。職業安定法第5条の7は、職業紹介事業者に求職の申込みを原則としてすべて受理するよう定めていますが、受理したうえで面談の時期や内容をどう組むかは各社の運用によります。相談だけを目的とする場合は、相談の機会を設けているかを各社の公式ページでご確認ください。",
  },
  {
    q: "転職エージェントが国の許可を受けているかは、どこで確かめられますか？",
    a: "厚生労働省の「人材サービス総合サイト」で、職業紹介事業者の許可・届出の情報を検索できます。業務運営要領は、職業紹介事業者に、就職者数、無期雇用で就職した人のうち6か月以内に離職した人の数、手数料に関する事項、返戻金に関する事項などを同サイトに掲載するよう求めています。各社の公式サイトに記載された許可番号（例：JACリクルートメントは13-ユ-010227）と照らし合わせると確実です。",
  },
];

const lawRows = [
  {
    art: "第2条（職業選択の自由）",
    gist: "何人も、公共の福祉に反しない限り、職業を自由に選択することができる",
    meaning: "応募するか、転職するかは本人が決めることです",
  },
  {
    art: "第5条の5（求職者等の個人情報の取扱い）",
    gist: "業務の目的の達成に必要な範囲内で、目的を明らかにして収集し、その範囲内で保管・使用する。適正に管理するための措置を講じる",
    meaning: "相談の段階で預けた職務経歴なども、この規定の対象です",
  },
  {
    art: "第5条の7（求職の申込み）",
    gist: "職業紹介事業者は、求職の申込みは全て受理しなければならない（内容が法令に違反するときを除く）",
    meaning: "転職時期が未定であることは、条文が定める不受理の例外（法令違反）には当たらないと当サイトでは読んでいます",
  },
  {
    art: "第32条の3第2項（手数料）",
    gist: "有料職業紹介事業者は、求職者からは手数料を徴収してはならない。ただし省令で定めるときは例外",
    meaning: "相談・紹介の費用は、原則として求職者にかかりません",
  },
  {
    art: "第32条の13・施行規則第24条の5（明示）",
    gist: "手数料に関する事項、苦情の処理、個人情報の取扱い、返戻金制度などを、求職の申込みの受理後速やかに求職者に明示する",
    meaning: "登録後に届く書面・メールで、手数料や個人情報の扱いを確認できます",
  },
];

const feeRows = [
  { item: "手数料の合計（有料・無料の民営職業紹介事業）", value: "約9,835億円（983,454,157千円）", note: "厚生労働省の公表値" },
  { item: "うち求職者紹介手数料（求職者から徴収した手数料）", value: "約1億471万円（104,712千円）", note: "芸能家87,596千円・モデル17,116千円の合計" },
  { item: "手数料合計に占める求職者紹介手数料の割合", value: "0.011％", note: "当サイト算出" },
  { item: "経営管理者・科学技術者・熟練技能者の求職者紹介手数料", value: "0円", note: "表の該当行がいずれも0" },
  { item: "常用就職1件あたりの手数料（全職業）", value: "約103万円", note: "厚生労働省の公表値。主に求人者が負担" },
];

const itRows = [
  { item: "新規求職申込件数（有料）", sw: "891,060件", other: "525,923件", total: "1,416,983件" },
  { item: "常用就職件数（有料）", sw: "39,780件", other: "26,882件", total: "66,662件" },
  { item: "新規求職申込に対する常用就職の比率（当サイト算出）", sw: "4.5％", other: "5.1％", total: "4.7％" },
];

const companyRows = [
  {
    name: "リクルートエージェント",
    undecided: "「転職をすると決めている人だけではなく、相談だけでも利用可能です」（同社サイトの解説記事）",
    fee: "「転職希望者の方には、一切費用はかかりません」。料金は求人企業から受け取ると記載（ヘルプ）",
    exit: "退会は「担当のキャリアアドバイザーまでお申し出ください」。担当が不明な場合は窓口へ連絡（ヘルプ）",
  },
  {
    name: "doda",
    undecided: "転職時期が1年以上先でも「将来的に転職をお考えの場合でも申し込みは可能です」（ヘルプ）",
    fee: "「すべてのサービスを無料で提供しています」。求人企業からのコンサルティング料・広告掲載料で運営（ヘルプ）",
    exit: "会員専用ページから退会を申し込む。完了まで1〜2週間程度の場合あり。ログインできる状態のままサービスを停止することも可能（ヘルプ）",
  },
  {
    name: "マイナビ転職エージェント",
    undecided: "「すぐに面談や求人応募をすることも、まずは情報収集だけすることも可能」（同社の転職情報サイトの解説記事）",
    fee: "登録から求人紹介、書類添削、面接対策、条件交渉まで無料と記載（同解説記事）",
    exit: "退会方法の一般的な解説（フォーム・担当者・問い合わせ窓口）は掲載。同サービス固有の退会手順は公式で記載を確認できず",
  },
  {
    name: "JACリクルートメント",
    undecided: "転職を決めていない段階の利用について、公式で記載を確認できず。登録後は「すぐにご提案できる求人があった場合に」面談を用意すると記載（よくあるご質問）",
    fee: "「転職を希望されている個人のお客様からは一切料金は頂きません」（よくあるご質問）",
    exit: "MyPageのお問い合わせ「転職支援サービス 停止・退会申込」、担当コンサルタント、またはメールで申請。退会後の再開は新規登録が必要で、活動休止をすすめると記載（よくあるご質問）",
  },
  {
    name: "パソナキャリア",
    undecided: "「転職活動をするか迷っている場合も、お気軽にご登録下さい」。転職の必要がないと分かる場合もあると記載（よくあるご質問）",
    fee: "登録から退職・入社のサポートまで「全てのサービスが無料です」（よくあるご質問）",
    exit: "公式の各種お手続きページで「サービスを停止したい」「退会したい」を選んで申請",
  },
  {
    name: "ビズリーチ（スカウト型の転職サイト）",
    undecided: "「ビズリーチは登録だけでも問題ありません」（同社サイトの解説記事）",
    fee: "基本機能は無料。有料プラン「プレミアムステージ」あり。「登録後に自動で有料プランに移行し、課金されるようなことは一切ありません」（同解説記事）",
    exit: "「マイページから退会手続きが可能です」。再登録も可能（同解説記事）",
  },
  {
    name: "レバテックキャリア",
    undecided: "登録後すぐに応募を希望しない場合でも「情報収集目的でサービスをご利用いただくことが可能」（ヘルプ）",
    fee: "「利用料金は一切かかりません」（ヘルプ）",
    exit: "レバテックIDの削除は可能。ただし連絡停止・個人情報削除は別の手続きで、全サービスからの消去はプライバシーポリシーの開示等の請求による（レバテックID よくあるご質問）",
  },
  {
    name: "ギークリー",
    undecided: "「転職の意思が固まっていない方の、ご相談も受けつけております」（よくあるご質問）",
    fee: "「登録はもちろん、転職が決まるまでの一切のサービスはすべて無料です」（よくあるご質問）",
    exit: "利用規約第18条で「当社所定の方法により退会申請」と規定。具体的な手順は公式で記載を確認できず",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function AgentConsultOnlyPage() {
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
          { name: "転職エージェントに相談だけ" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          転職エージェントに相談だけはできる？｜費用・退会を法令と8社で確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職を決めていなくても相談だけしてよいのか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>転職エージェントには、転職を決めていない段階でも相談できます。相談だけで費用がかかることは、法令上も各社の公式の記載上も、原則としてありません。紹介された求人に応募するかどうかも、本人が決められます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・費用：職業安定法第32条の3第2項は、求職者からの手数料の徴収を原則として禁止しています。例外は芸能家・モデルと、年収700万円を超える職業に就職した経営管理者・科学技術者・熟練技能者に限られます</li>
              <li>・実際の徴収額：令和6年度に求職者から徴収された紹介手数料は約1億471万円で、手数料全体（約9,835億円）の0.011％でした。経営管理者・科学技術者・熟練技能者の分は0円です（厚生労働省の集計から当サイト算出）</li>
              <li>・各社の記載：主要8社の公式ページを確認したところ、8社とも基本的な利用を無料とし（ビズリーチには任意の有料プランあり）、7社が転職を決めていない段階や情報収集での利用に言及していました（当サイト調べ）</li>
              <li>・断る・やめる：応募の強制は業務運営要領で戒められており、退会は各社の手続きで行えます。退会と個人情報の削除が別の手続きになっているサービスもあります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「まだ転職するか決めていないのに、転職エージェントに相談してよいのか」「相談だけで費用を請求されないか」「相談した後に断れるのか」という疑問に、本記事では法令と公式資料でお答えします。職業安定法と同法施行規則の条文をe-Gov法令検索で確認し、厚生労働省の「職業紹介事業の業務運営要領」と「職業紹介事業報告書」の集計結果をあわせて読みました。そのうえで、主要8社の公式ページに書かれている内容を、当サイトで同じ項目にそろえて比較しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["職業安定法・職業安定法施行規則（e-Gov法令検索）", "厚生労働省「職業紹介事業の業務運営要領」（令和8年10月1日適用）", "厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」", "主要8社の公式サイト"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業安定法で定められていること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェントは、職業安定法上の「有料職業紹介事業者」として厚生労働大臣の許可を受けて事業を行っています。相談だけで利用したい方に関係する条文を、e-Gov法令検索の現行の条文（2026年11月29日確認）から当サイトで抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>定められている内容（要旨）</th>
                  <th className={th}>相談だけで利用する方にとっての意味（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                {lawRows.map((r) => (
                  <tr key={r.art}>
                    <td className={td}>{r.art}</td>
                    <td className={td}>{r.gist}</td>
                    <td className={td}>{r.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：職業安定法（昭和22年法律第141号）第2条・第5条の5・第5条の7・第32条の3・第32条の13、職業安定法施行規則第24条の5（e-Gov法令検索、2026年11月29日確認）。要旨と右列の整理は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            厚生労働省の「職業紹介事業の業務運営要領」は、条文の運用をさらに具体的に示しています。相談だけの利用に関係する主な記載は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>応募の強制をしない</strong>：職業選択の自由（法第2条）に関して、職業紹介事業者は「求職者の意思に反して特定の職業を強制するような接し方はしないこと」とされています（第9の8(1)）</li>
            <li><strong>個人情報の削除</strong>：職業紹介事業者は、収集目的に照らして保管する必要がなくなった個人情報を破棄・削除するための措置を講じ、本人から求められた場合の開示・訂正（削除を含む）の取扱いを定めた規程を作成しなければならないとされています（第9の4(2)）</li>
            <li><strong>手数料の明示</strong>：有料職業紹介事業者が求職者に手数料に関する事項を明示する場合は、求職者から徴収する手数料と、求人者から徴収する手数料の両方を明示しなければならないとされています（第9の5(4)）</li>
            <li><strong>就職後の転職勧奨の禁止</strong>：紹介により期間の定めのない雇用で就職した人に対し、就職した日から2年間は転職の勧奨を行ってはならないとされています（第9の5(4)）</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「職業紹介事業の業務運営要領」（令和8年10月1日から適用）第9 職業紹介事業の運営（p.115〜117・p.127）。</p>
          <p className="text-slate-600 leading-relaxed">
            なお、第5条の7が義務づけているのは求職の申込みの「受理」です。受理したうえで、いつ面談を設けるか、どのような求人を紹介するかは各社の運用によります。次の節以降では、費用の実態と各社の公式の記載をご紹介します。
          </p>
        </section>

        <section id="fee" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">費用：求職者から手数料を取れる例外と実際の徴収額（当サイト集計）</h2>
          <h3 className="font-bold text-slate-800 mb-2">法令上の例外</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法第32条の3第2項は、有料職業紹介事業者が求職者から手数料を徴収することを禁止したうえで、「当該求職者の利益のために必要であると認められるときとして厚生労働省令で定めるとき」に限って例外を認めています。その内容は職業安定法施行規則第20条第2項に定められており、業務運営要領の第6（手数料）で次のように説明されています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>対象となる職業</strong>：芸能家・モデルの職業に紹介した求職者と、経営管理者・科学技術者・熟練技能者の職業に紹介した求職者です。後者の3つは、紹介により就職した職業の賃金が「年収700万円又はこれに相当する額」を超える場合に限られます</li>
            <li><strong>上限</strong>：就職後6か月以内に支払われた賃金の11％（免税事業者は10.3％）に相当する額以下です</li>
            <li><strong>ITエンジニアとの関係</strong>：業務運営要領は、科学技術者に「システム・エンジニア、システム・アナリストなど情報処理技術者も」含まれるとしています。科学技術者と言えるためには、大学の課程を修了するなどしたうえで5年以上の経験が必要とされています</li>
            <li><strong>徴収の時期</strong>：経営管理者等の求職者からの手数料は、就職から一定の期間（6か月程度）を経過した後に徴収することが適当であるとされています</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：職業安定法第32条の3第2項、職業安定法施行規則第20条第2項（e-Gov法令検索）、厚生労働省「職業紹介事業の業務運営要領」第6 手数料 1(5)（p.77〜78）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このように、例外はいずれも「紹介により就職した」ことを前提とした手数料です。就職に至っていない相談の段階で、求職者がこの例外による手数料を負担することはないと当サイトでは整理しています。また、求職の申込みを受け付けた際の受付手数料は、経過措置として芸能家・家政婦（夫）・配ぜん人・調理師・モデル・マネキンの職業に限って認められており、エンジニアの職業は含まれていません（業務運営要領 第6 1(2)ロ）。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">令和6年度の手数料の内訳</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            法令上の例外が実際にどの程度使われているかを確かめるため、厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」（2026年3月31日公表）の手数料徴収状況の表から、求職者から徴収された手数料を当サイトで抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（令和6年度）</th>
                  <th className={`${th} text-right`}>値</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {feeRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right`}>{r.value}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」概要（p.1）、4．手数料徴収状況（1）手数料徴収状況（令和6年度）（p.16）。集計方法：表の「求職者紹介手数料」の列と「手数料合計」の列の合計行を転記し、割合を「求職者紹介手数料÷手数料合計」で算出しました（2026年11月29日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            求職者から徴収された紹介手数料は、芸能家とモデルの職業の分だけで、手数料全体の0.011％にとどまりました。経営管理者・科学技術者・熟練技能者の行はいずれも0で、令和6年度の報告では、これらの職業で求職者が紹介手数料を支払った例はありませんでした。手数料のほとんどは、採用した企業が負担する届出制手数料などです。厚生労働省の求職者向けリーフレットも、職業紹介事業について「基本的に求職者はどちらも無料で利用することができます」と案内しています。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">情報処理・通信技術者の求職申込と就職の件数</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ報告書から、有料職業紹介事業の情報処理・通信技術者の新規求職申込件数と常用就職件数を抜き出し、比率を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目（令和6年度）</th>
                  <th className={`${th} text-right`}>ソフトウェア開発</th>
                  <th className={`${th} text-right`}>ソフトウェア開発を除く</th>
                  <th className={`${th} text-right`}>合計（当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {itRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right`}>{r.sw}</td>
                    <td className={`${td} text-right`}>{r.other}</td>
                    <td className={`${td} text-right`}>{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同報告書 「職業紹介事業 運営状況」1．（1）新規求職申込件数（有料）（p.1）、3．（1）常用就職件数（有料）（p.10）。「常用」は4か月以上の期間を定めた雇用または期間の定めのない雇用です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報処理・通信技術者では、新規の求職申込に対して常用就職に至った件数は4.7％でした。報告書は、求職者が複数の職業紹介事業者を利用する場合があるため新規求職申込件数には重複計上があるとしており、この比率は1人あたりの就職率ではありません。それでも、申し込んだ人の多くが、その事業者を通じた就職に至っていないことがうかがえます。登録や相談をしたうえで転職しないことは、珍しいことではないと考えられます（当サイトの見方）。
          </p>
        </section>

        <section id="companies" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要8社の公式ページの記載（当サイト調べ）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアの転職で利用されることの多い8つのサービスについて、「転職を決めていない段階で利用できるか」「費用」「退会・停止の方法」の3項目を、各社の公式ドメインのページで確認しました。各社のよくあるご質問・ヘルプのほか、各社が自社サイトで公開している解説記事も参照しており、表には記載元を併記しています。かぎ括弧内は公式ページの文言です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>サービス</th>
                  <th className={th}>転職を決めていない段階の利用</th>
                  <th className={th}>費用</th>
                  <th className={th}>退会・停止</th>
                </tr>
              </thead>
              <tbody>
                {companyRows.map((r) => (
                  <tr key={r.name}>
                    <td className={`${td} font-medium`}>{r.name}</td>
                    <td className={td}>{r.undecided}</td>
                    <td className={td}>{r.fee}</td>
                    <td className={td}>{r.exit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">確認日：2026年11月29日。確認した各ページのURLは出典一覧に掲載しています。表の整理は当サイトによるもので、各社の記載は変更される場合があります。ご利用前に、各社の公式サイトにて最新情報をご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            8社とも、求人紹介やスカウトなどの基本的な利用を無料としていました。ビズリーチは企業やヘッドハンターからのスカウトを受け取る転職サイトで、基本機能は無料ですが、任意の有料プランがあります。転職を決めていない段階の利用については、7社が公式ページで可能である旨を記載していました。JACリクルートメントのよくあるご質問では同様の記載を確認できず、登録後は紹介できる求人がある場合に面談を用意すると説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            退会の方法は、担当者への申し出、会員ページからの申請、専用ページのフォームなど、各社で異なります。dodaとJACリクルートメントは、退会とは別に、登録情報を残したままサービスを止める方法を案内していました。また、レバテックはIDの削除と個人情報の削除を別の手続きとしています。相談だけで利用を終える場合は、退会と個人情報の削除のどちらを希望するかを明確に伝えることをおすすめします。
          </p>
        </section>

        <section id="how" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">相談だけで利用するときの進め方（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの法令と各社の記載をふまえ、転職を決めていない段階で相談するときの進め方を当サイトで整理しました。面談当日の流れや準備の詳細は、<Link href="/knowledge/agent-first-meeting/" className="text-blue-600 hover:underline">転職エージェント初回面談の準備と流れ</Link>でご説明しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>申込みの時点で「情報収集の段階」と伝える</strong>：多くの申込みフォームには転職希望時期の項目があります。未定であることや、相談したい内容（市場での評価、年収の水準、キャリアの方向性など）を具体的に書くと、担当者が面談の内容を組み立てやすくなります</li>
            <li><strong>相談の機会があるサービスを選ぶ</strong>：JACリクルートメントのように、紹介できる求人がある場合に面談を設けると記載しているサービスもあります。相談そのものを目的とする場合は、転職を決めていない段階の利用に言及しているサービスや、個別相談会を設けているサービスを選ぶと目的に合いやすくなります</li>
            <li><strong>連絡の頻度と手段を最初に決める</strong>：求人の紹介を希望しない期間がある場合は、その旨と連絡の手段を面談で伝えておくと、行き違いを避けられます</li>
            <li><strong>登録後に届く明示事項を確認する</strong>：職業安定法第32条の13により、手数料に関する事項や個人情報の取扱いは、求職の申込みの受理後に明示されます。費用や個人情報の扱いに不安がある場合は、この書面・メールで確かめられます</li>
            <li><strong>応募しない求人ははっきり断る</strong>：応募は本人の意思で決めるものです。断り方は<Link href="/knowledge/agent-decline/" className="text-blue-600 hover:underline">転職エージェントの断り方・退会方法</Link>に文例があります</li>
            <li><strong>やめるときは「停止」か「退会・削除」かを選ぶ</strong>：将来また相談する可能性があれば、サービスの停止や活動休止を選べる社もあります。情報を残したくない場合は、退会と個人情報の削除をあわせて申し出ます</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            相談を複数の社に申し込む場合の管理方法は<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link>で、企業の担当者と直接話す場としてのカジュアル面談は<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談の進め方</Link>でご紹介しています。相談の前に自分の経験を整理しておきたい方は、<Link href="/knowledge/market-value/" className="text-blue-600 hover:underline">エンジニアの市場価値の測り方</Link>や<Link href="/knowledge/career-plan/" className="text-blue-600 hover:underline">エンジニアのキャリアプラン設計</Link>もご覧ください。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">許可番号と事業者情報の確かめ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            相談の相手が国の許可を受けた職業紹介事業者かどうかは、厚生労働省職業安定局の「人材サービス総合サイト」で確かめられます。業務運営要領は、職業紹介事業者に、次の事項を同サイトに掲載して情報提供を行うよう求めています（第9の6、法第32条の16第3項）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>その事業者の紹介により就職した人の数と、そのうち期間の定めのない労働契約を結んだ人の数</li>
            <li>無期雇用で就職した人のうち、6か月以内に離職した人（解雇などを除く）の数</li>
            <li>手数料に関する事項、返戻金に関する事項（有料職業紹介事業者のみ）</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「職業紹介事業の業務運営要領」第9の6 法第32条の16第3項に関する事項（情報提供）（p.122）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省と都道府県労働局のリーフレットでは、令和7年4月1日以降、職種ごとの平均手数料率などの実績を同サイトに掲載することが職業紹介事業者に義務付けられていると案内されています。許可番号は、各社の公式サイトの会社概要や、法令にもとづく届出内容の掲載ページに記載されています。たとえば、JACリクルートメントの「事業に関する届出内容について」のページには、許可番号「13-ユ-010227」と、求職の申込みを法令違反の場合を除いて受理する旨が掲載されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            転職活動が勤務先に知られないかが気になる方は、転職サイトの企業ブロック機能を比べた<Link href="/knowledge/job-site-privacy/" className="text-blue-600 hover:underline">転職活動は会社にバレる？</Link>の記事もご参照ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職エージェントの使い方の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、転職を決めていない段階で相談だけ利用する場合の法令と各社の記載に絞ってご説明しました。近いテーマは次の記事で扱っており、それぞれ目的が異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>初回面談の流れ・準備・聞かれること：<Link href="/knowledge/agent-first-meeting/" className="text-blue-600 hover:underline">転職エージェント初回面談の準備と流れ</Link></li>
            <li>求人の断り方・退会のメール文例：<Link href="/knowledge/agent-decline/" className="text-blue-600 hover:underline">転職エージェントの断り方・退会方法</Link></li>
            <li>複数社の使い分けと管理：<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">転職エージェントの複数併用</Link></li>
            <li>企業とのカジュアル面談：<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談の進め方</Link></li>
            <li>転職サイトとエージェントの違い：<Link href="/knowledge/site-vs-agent/" className="text-blue-600 hover:underline">転職サイトとエージェントの違い</Link></li>
            <li>エージェントを使わない転職：<Link href="/knowledge/no-agent/" className="text-blue-600 hover:underline">エージェントを使わない転職</Link></li>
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
            <li>職業安定法（昭和22年法律第141号）（e-Gov法令検索）：https://laws.e-gov.go.jp/law/322AC0000000141</li>
            <li>職業安定法施行規則（昭和22年労働省令第12号）（e-Gov法令検索）：https://laws.e-gov.go.jp/law/322M40002000012</li>
            <li>厚生労働省「令和８年１０月１日から適用される職業紹介事業の業務運営要領」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000172486.html</li>
            <li>同 第６ 手数料：https://www.mhlw.go.jp/content/11650000/001497513.pdf</li>
            <li>同 第９ 職業紹介事業の運営：https://www.mhlw.go.jp/content/11600000/001681217.pdf</li>
            <li>厚生労働省「令和６年度職業紹介事業報告書の集計結果（速報）」（2026年3月31日）：https://www.mhlw.go.jp/content/11600000/001683019.pdf</li>
            <li>厚生労働省「職業紹介事業の事業報告の集計結果」：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/shoukaishukei.html</li>
            <li>厚生労働省「民間人材サービス事業者を利用する求職者の皆さまへ」：https://www.mhlw.go.jp/content/001749148.pdf</li>
            <li>厚生労働省・都道府県労働局「ご存知ですか？職業紹介事業者の上手な探し方」：https://www.mhlw.go.jp/content/001525303.pdf</li>
            <li>厚生労働省職業安定局「人材サービス総合サイト」：https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&amp;screenId=GICB101010</li>
            <li>リクルートエージェント ヘルプ「転職支援サービスに費用はかかりますか？」：https://www.help.r-agent.com/s/article/000025312</li>
            <li>リクルートエージェント ヘルプ「転職支援サービスを退会したい」：https://www.help.r-agent.com/s/article/000025325</li>
            <li>リクルートエージェント「転職エージェントは相談だけでも利用できる？」：https://www.r-agent.com/guide/agent/16120/</li>
            <li>doda ヘルプ「転職時期が1年以上先ですが、dodaエージェントサービスを利用できますか？」：https://faq.doda.jp/faq/show/30?site_domain=default</li>
            <li>doda ヘルプ「dodaを利用するのに料金はかかりますか？」：https://faq.doda.jp/faq/show/23?site_domain=default</li>
            <li>doda ヘルプ「退会方法を教えてください」：https://faq.doda.jp/faq/show/109?site_domain=default</li>
            <li>マイナビ転職「転職エージェントは登録だけでも問題ない？」：https://tenshoku.mynavi.jp/knowhow/magfaq/03/</li>
            <li>マイナビ転職「転職エージェントが無料の理由とは？」：https://tenshoku.mynavi.jp/knowhow/magfaq/01/</li>
            <li>マイナビ転職「転職エージェントの退会方法は？」：https://tenshoku.mynavi.jp/knowhow/magfaq/04/</li>
            <li>JACリクルートメント「よくあるご質問」：https://www.jac-recruitment.jp/faq/</li>
            <li>JACリクルートメント「事業に関する届出内容について」：https://www.jac-recruitment.jp/service/approval/</li>
            <li>パソナキャリア「よくあるご質問・お問い合わせ」：https://www.pasonacareer.jp/inquiry/</li>
            <li>パソナキャリア「各種お手続きについて」：https://pages.pasonacareer.jp/ACCOUNT_SETTINGS.html</li>
            <li>ビズリーチ「ビズリーチは無料で使える？ 有料プランとの違い」：https://www.bizreach.jp/column/introduction-01/</li>
            <li>ビズリーチ「ビズリーチは登録だけでも問題ない？」：https://www.bizreach.jp/column/introduction-03/</li>
            <li>レバテックキャリア「ヘルプ」：https://career.levtech.jp/help/</li>
            <li>レバテックID「よくあるご質問」：https://id.levtech.jp/faq/career</li>
            <li>ギークリー「よくあるご質問」：https://www.geekly.co.jp/services/faq/</li>
            <li>ギークリー「転職支援等サービス利用規約」：https://www.geekly.co.jp/terms/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "転職エージェント初回面談の準備と流れ", href: "/knowledge/agent-first-meeting/" },
              { name: "転職エージェントの断り方・退会方法", href: "/knowledge/agent-decline/" },
              { name: "転職エージェントの複数併用", href: "/knowledge/multiple-agents/" },
              { name: "カジュアル面談の進め方", href: "/knowledge/casual-interview/" },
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
