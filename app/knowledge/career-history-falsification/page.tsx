import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "職歴ロンダリングとは｜経歴詐称のリスクを就業規則・法令・判例と入社手続きの書類から確認【2026年】";
const DESCRIPTION =
  "「職歴ロンダリング」は法令用語ではなく、職歴を偽って応募する行為を指す言葉です。モデル就業規則の懲戒事由、労働契約法・刑法の条文、裁判所の判決2件と、入社手続きで前職の情報が記載される書類の一覧（当サイト作成）から、リスクと空白期間の正しい説明方法をご説明します。";
const URL = "/knowledge/career-history-falsification/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "「職歴ロンダリング」という言葉と法令上の扱い" },
  { id: "rules", label: "就業規則と労働契約法から見たリスク" },
  { id: "documents", label: "入社手続きで前職の情報が記載される書類（当サイト作成）" },
  { id: "cases", label: "裁判所の判決に見る職歴の詐称の扱い（2件）" },
  { id: "criminal", label: "刑法・職業安定法との関係" },
  { id: "honest", label: "空白期間・短期離職を正しく説明する方法" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "職歴ロンダリングとは何ですか？",
    a: "実際とは異なる勤務先・在籍期間・雇用形態などを職歴として示し、空白期間や短期離職を見えなくする行為を指して使われる言葉です。法令用語ではなく、当サイトがe-Govの法令検索（キーワード検索API）で「職歴ロンダリング」「経歴詐称」を検索した結果は、いずれも0件でした（2026年12月3日実行）。法的には、就業規則の「経歴の詐称」や、書類の偽造などの問題として扱われます。",
  },
  {
    q: "職歴を偽って入社すると、必ず懲戒解雇になりますか？",
    a: "必ずではありません。厚生労働省「モデル就業規則」（令和7年12月）は第68条第2項第1号で「重要な経歴を詐称して雇用されたとき」を懲戒解雇の事由としていますが、同項ただし書は情状により普通解雇や減給・出勤停止とすることがあると定めています。また、労働契約法第15条により、客観的に合理的な理由を欠き社会通念上相当と認められない懲戒は無効です。岐阜地裁平成25年2月14日判決では、直前の職歴を記載しなかったことが懲戒解雇事由に該当すると認めつつ、懲戒解雇は重きに失するとして無効とされました（ただし雇用契約の更新拒絶は有効とされています）。処分を免れられるという意味ではなく、個別の事情で判断されるという意味です。",
  },
  {
    q: "履歴書に事実と異なる職歴を書くと、犯罪になりますか？",
    a: "自分の名義の履歴書に事実と異なる内容を書く行為が刑法の罪に当たるかどうかについて、当サイトでは判断していません。一方、刑法第159条（私文書偽造等）は、行使の目的で他人の印章や署名を使って事実証明に関する文書を偽造する行為などを、3月以上5年以下の拘禁刑と定めています。会社名義の在籍証明書や源泉徴収票などを作ったり書き換えたりする行為は、この規定の対象となりうるものです。個別の事案は弁護士にご相談ください。",
  },
  {
    q: "入社後に前職の会社名や退職日が分かる書類はありますか？",
    a: "年の途中で入社した場合、新しい勤務先は前職の給与を含めて年末調整を行う必要があり、その確認は前職の「給与所得の源泉徴収票」で行うと国税庁は説明しています（タックスアンサーNo.2674）。源泉徴収票の様式には「中途就・退職」の欄と支払者の名称の欄があります。また、雇用保険の被保険者証の交付を受けた人は、被保険者となったときに被保険者証を事業主に提示しなければなりません（雇用保険法施行規則第6条第7項）。詳しくは本文の一覧表をご覧ください。",
  },
  {
    q: "空白期間や短期離職は、どう説明すればよいですか？",
    a: "当サイトでは、在籍期間を記録で確かめたうえで正確に書き、理由は一行で簡潔に添えることをおすすめしています。雇用保険の加入記録はマイナポータルやハローワークへの確認照会で、年金記録はねんきんネットで、ご自身で確認できます。説明の具体的な型は、経歴の空白期間の説明方法と転職回数が多い場合の対策のページでご説明しています。",
  },
];

const docRows = [
  {
    doc: "履歴書・職務経歴書",
    maker: "応募者本人",
    info: "学歴・職歴（勤務先名、入社・退職の年月）。厚生労働省履歴書様式例では学歴・職歴欄が計22行です",
    basis: "当サイト「エンジニアの履歴書テンプレート」で集計した厚生労働省履歴書様式例",
    url: "",
    internal: "/knowledge/rirekisho-template/",
  },
  {
    doc: "雇用保険被保険者証",
    maker: "公共職業安定所長が交付（事業主を通じて交付できる）",
    info: "被保険者番号など。交付を受けた人は、被保険者となったときに速やかに事業主へ提示しなければなりません",
    basis: "雇用保険法施行規則 第10条第1項・第2項、第6条第7項",
    url: "https://laws.e-gov.go.jp/law/350M50002000003",
    internal: "",
  },
  {
    doc: "雇用保険被保険者資格取得届",
    maker: "新しい勤務先（事業主）がハローワークへ提出",
    info: "過去に被保険者となったことがある人は、直近に交付された被保険者証の被保険者番号を記載します。提出期限は被保険者となった日の属する月の翌月10日です",
    basis: "雇用保険法 第7条、雇用保険法施行規則 第6条第1項",
    url: "https://laws.e-gov.go.jp/law/350M50002000003",
    internal: "",
  },
  {
    doc: "前職の給与所得の源泉徴収票",
    maker: "前職の会社（退職の日以後1か月以内に交付）",
    info: "支払者（前職の会社）の名称、「中途就・退職」の年月日、その年の支払金額・源泉徴収税額。年の途中で入社した人の年末調整では、この書類で前職の給与を確認します",
    basis: "所得税法 第226条第1項、国税庁タックスアンサーNo.2674、国税庁「給与所得の源泉徴収票（受給者交付用）」様式",
    url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm",
    internal: "",
  },
  {
    doc: "新しい勤務先が作成する源泉徴収票の「摘要」欄",
    maker: "新しい勤務先",
    info: "前職分を含めて年末調整をした場合、従前の支払者の給与等の金額、支払者の氏名又は名称、主たる給与等の支払者でなくなる日を記載します",
    basis: "国税庁「給与所得の源泉徴収票」記載要領 備考2(18)(ﾍ)",
    url: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/pdf/r08/kisai_chousho01.pdf",
    internal: "",
  },
  {
    doc: "退職時の証明書（退職証明書）",
    maker: "前職の会社（本人が請求した場合に交付）",
    info: "使用期間、業務の種類、その事業における地位、賃金、退職の事由のうち、本人が請求した事項。請求しない事項は記入できません",
    basis: "労働基準法 第22条第1項・第3項",
    url: "https://laws.e-gov.go.jp/law/322AC0000000049",
    internal: "",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function CareerHistoryFalsificationPage() {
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
          { name: "職歴ロンダリングとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          職歴ロンダリングとは｜経歴詐称のリスクを就業規則・法令・判例と入社手続きの書類から確認
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】職歴ロンダリングとは何か、どのようなリスクがあるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>「職歴ロンダリング」は、実際とは異なる職歴を示して空白期間や短期離職を見えなくする行為を指す言葉で、法令用語ではありません。法的には「経歴の詐称」として、就業規則の懲戒事由や解雇の問題になり、会社名義の書類を偽造すれば刑法の私文書偽造等の対象となりえます。当サイトでは、この行為をおすすめしません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省「モデル就業規則」（令和7年12月）は、第68条第2項第1号で「重要な経歴を詐称して雇用されたとき」を懲戒解雇の事由に挙げています</li>
              <li>・入社手続きでは、前職の源泉徴収票（年末調整に使用）や雇用保険被保険者証など、前職の情報が記載された書類を提出・提示します（当サイト作成の一覧表で根拠条文とともに掲載）</li>
              <li>・裁判所の判決では、職歴の詐称が解雇の理由の一つとして考慮された例があります。処分の重さは個別の事情で判断されます</li>
              <li>・空白期間や短期離職は、ご自身の雇用保険・年金の記録で在籍期間を確かめ、正確に書いたうえで理由を簡潔に説明する方法をおすすめします</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職回数の多さや経歴の空白を気にして、職歴を実際と異なる形で示すことを考える方がいらっしゃいます。本記事では、その行為が何の問題に当たるのかを、厚生労働省のモデル就業規則、e-Govで確認した法令の条文、裁判所ウェブサイトで全文を確認できる判決、入社手続きに関する国税庁・ハローワークの公式資料から整理しました。職歴を偽る方法は掲載していません。入社手続きで前職の情報が記載される書類の一覧は、各法令・様式をもとに当サイトで作成したものです。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "厚生労働省「モデル就業規則」（令和7年12月）",
            "e-Gov法令検索（労働契約法・刑法・労働基準法・雇用保険法・同施行規則・所得税法・職業安定法）",
            "国税庁タックスアンサーNo.2674・給与所得の源泉徴収票の様式と記載要領",
            "裁判所ウェブサイト 裁判例検索（さいたま地裁平成17年9月30日判決・岐阜地裁平成25年2月14日判決）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">「職歴ロンダリング」という言葉と法令上の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「職歴ロンダリング」は、実際とは異なる勤務先・在籍期間・雇用形態などを職歴として示し、空白期間や短期離職を見えなくする行為を指して使われる言葉です。「ロンダリング（洗浄）」という語が使われていますが、法令に定義された用語ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、e-Gov法令検索のキーワード検索API（法令本文の全文検索）で、この言葉と関連する語を検索しました。実行したコマンドと出力は次のとおりです。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-4"><code>{`$ for k in 職歴ロンダリング 経歴詐称; do
    curl -s -G "https://laws.e-gov.go.jp/api/2/keyword" --data-urlencode "keyword=$k" | head -c 200; echo
  done
{"code":"404001","message":"取得結果が０件です。"}
{"code":"404001","message":"取得結果が０件です。"}`}</code></pre>
          <p className="text-xs text-slate-500 mb-4">当サイト実行（2026年12月3日）。比較のため「懲戒」で検索した場合は total_count が1,378件と返りました。</p>
          <p className="text-slate-600 leading-relaxed">
            法令には「職歴ロンダリング」も「経歴詐称」という語もありません。実務上は、会社の就業規則に定められた「経歴の詐称」に当たるかどうか、それを理由とする懲戒や解雇が労働契約法のもとで有効かどうか、書類の偽造があれば刑法の罪に当たるかどうか、という形で問題になります。以下、この順にご説明します。
          </p>
        </section>

        <section id="rules" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">就業規則と労働契約法から見たリスク</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、就業規則を作成する際の参考として「モデル就業規則」を公開しています。2026年12月3日時点の最新版は令和7年12月版です。その第68条（懲戒の事由）第2項は、懲戒解雇とする事由の第1号に「重要な経歴を詐称して雇用されたとき。」を掲げています。同項のただし書は「平素の服務態度その他情状によっては、第５３条に定める普通解雇、前条に定める減給又は出勤停止とすることがある。」としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じモデル就業規則の解説は、就業規則に定めのない事由による懲戒処分はできないこと、懲戒事由に合理性がない場合は懲戒権の濫用と判断される場合があることを説明しています。実際の懲戒の可否は、応募先の就業規則の定めによります。モデル就業規則は参考例であり、すべての会社が同じ条文を置いているわけではありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>内容（原文の要旨）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>モデル就業規則 第68条第2項第1号</td><td className={td}>重要な経歴を詐称して雇用されたときは、懲戒解雇とする（情状により普通解雇・減給・出勤停止とすることがある）</td></tr>
                <tr><td className={td}>労働契約法 第15条（懲戒）</td><td className={td}>懲戒が、労働者の行為の性質及び態様その他の事情に照らして、客観的に合理的な理由を欠き、社会通念上相当であると認められない場合は、権利の濫用として無効とする</td></tr>
                <tr><td className={td}>労働契約法 第16条（解雇）</td><td className={td}>解雇は、客観的に合理的な理由を欠き、社会通念上相当であると認められない場合は、権利の濫用として無効とする</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「モデル就業規則」（令和7年12月）全体版PDF 第68条、e-Gov法令検索 労働契約法（2026年12月3日確認）。表の要旨は当サイトによる整理です。</p>
          <p className="text-slate-600 leading-relaxed">
            労働契約法の2つの条文は、懲戒や解雇を一定の歯止めのもとに置くものです。職歴を偽った人が必ず懲戒解雇になるとは限りませんが、偽った職歴が「重要な経歴」に当たると判断されれば、懲戒や解雇の正当な理由となりえます。いずれにしても、入社後に職歴の食い違いが問題になれば、勤務先との信頼関係や処遇に影響する点に変わりはありません。
          </p>
        </section>

        <section id="documents" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">入社手続きで前職の情報が記載される書類（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            履歴書に書いた職歴は、入社後の手続きで扱う書類の記載と照らし合わされることがあります。法令と国税庁の様式・記載要領をもとに、前職に関する情報が記載される主な書類を当サイトで一覧にしました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>書類</th>
                  <th className={th}>作成・交付する者</th>
                  <th className={th}>前職に関する記載・扱い</th>
                  <th className={th}>根拠・出典</th>
                </tr>
              </thead>
              <tbody>
                {docRows.map((r) => (
                  <tr key={r.doc}>
                    <td className={td}>{r.doc}</td>
                    <td className={td}>{r.maker}</td>
                    <td className={td}>{r.info}</td>
                    <td className={td}>
                      {r.internal ? (
                        <Link href={r.internal} className="text-blue-600 hover:underline">{r.basis}</Link>
                      ) : (
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{r.basis}</a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は、各法令（e-Gov法令検索）、国税庁タックスアンサーNo.2674、国税庁「給与所得の源泉徴収票」の様式と記載要領（令和8年分）をもとに当サイトで作成しました（2026年12月3日確認）。会社によって求める書類は異なります。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            このうち源泉徴収票について、国税庁は、年の途中で就職した人の年末調整では、就職前にその年中にほかの会社などから給与の支払を受けたかを確認し、その金額は「給与所得の源泉徴収票」などで確認すると説明しています。この確認ができないときは年末調整を行うことができず、本人が確定申告で精算することになります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、厚生労働省のモデル就業規則第5条（採用時の提出書類）の規程例は、住民票記載事項証明書、自動車運転免許証の写し、資格証明書の写し、「その他会社が指定するもの」を挙げています。前職に関する書類は規程例に個別には書かれておらず、何を提出させるかは会社ごとの定めによります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            書類のほかに、本人の同意を得て前職の関係者に照会するリファレンスチェックが選考で行われることもあります。準備と注意点は<Link href="/knowledge/reference-check/" className="text-blue-600 hover:underline">リファレンスチェックの対策</Link>でご説明しています。
          </p>
        </section>

        <section id="cases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">裁判所の判決に見る職歴の詐称の扱い（2件）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            裁判所ウェブサイトの裁判例検索で「経歴詐称」を検索すると27件が表示されました（2026年12月3日、当サイト実行）。このうち、職歴を偽った、または記載しなかったことが争点になり、全文を確認できた判決を2件ご紹介します。いずれも地方裁判所の判決で、同種の事案に一般化できるものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>判決</th>
                  <th className={th}>職歴に関する事実（判決の認定）</th>
                  <th className={th}>裁判所の判断</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>さいたま地裁 平成17年9月30日判決（平成12年(ワ)第2164号、通称 東建コーポレーション懲戒解雇）</td>
                  <td className={td}>入社時の履歴書に、実際とは異なる学歴と、在籍期間を実際と変え勤務した会社の一部を記載しない職歴を書き、前職を解雇されていた事実も記載しなかった。会社が経歴の食い違いを認識したのは、訴訟中に本人が提出した陳述書によるものだった</td>
                  <td className={td}>懲戒解雇の当時に会社が認識していなかった経歴詐称は、懲戒解雇の理由にできないと判断。一方、他の非違行為とあわせて、懲戒解雇に含まれていた普通解雇の意思表示は有効と判断し、経歴詐称を就業規則の懲戒解雇事由（重要な経歴を偽った採用）に該当する事情の一つとして認定した</td>
                </tr>
                <tr>
                  <td className={td}>岐阜地裁 平成25年2月14日判決（平成23年(ワ)第777号）</td>
                  <td className={td}>期間の定めのある契約で採用された従業員が、約2か月半勤務した直前の職歴を履歴書に記載しなかった。他の職歴は、それより短い期間のものも記載していた</td>
                  <td className={td}>直前の職歴をあえて記載しなかったことは、就業規則の懲戒解雇事由に該当すると判断。ただし、勤務期間の短さ、面接で確認したことが立証されていないこと、それまでの勤務態度などから、懲戒解雇は重きに失し無効とした。一方、懲戒解雇の通告には契約の更新拒絶の意思表示が含まれるとして、更新拒絶は有効とした</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：裁判所ウェブサイト 裁判例検索の判決全文PDF（2026年12月3日取得）。表の要約は当サイトによるもので、判決の全体ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2件とも、職歴の詐称や不記載は就業規則の懲戒解雇事由に当たると認定されました。そのうえで、懲戒解雇そのものの有効性は、会社がいつ詐称を知ったか、偽った内容の重要性、勤務期間や勤務態度などの事情で判断されています。どちらの事案でも、結果として本人は雇用を継続できませんでした。詐称が「見つからなければよい」「見つかっても処分は軽い」と考えられるものではないことが分かります。
          </p>
        </section>

        <section id="criminal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">刑法・職業安定法との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            自分の名義で作成する履歴書・職務経歴書に事実と異なる経歴を書く行為と、他人（会社など）の名義の書類を作ったり書き換えたりする行為とでは、問題となる法令が異なります。前者が刑法の罪に当たるかどうかについて、当サイトでは判断していません。後者について、関係する条文は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>条文</th>
                  <th className={th}>内容（要旨）</th>
                  <th className={th}>法定刑</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>刑法 第159条（私文書偽造等）</td><td className={td}>行使の目的で、他人の印章・署名などを使用して権利、義務若しくは事実証明に関する文書等を偽造する行為など。他人が押印・署名した文書等の変造も同様</td><td className={td}>3月以上5年以下の拘禁刑（印章等を使用しない偽造・変造は1年以下の拘禁刑又は10万円以下の罰金）</td></tr>
                <tr><td className={td}>刑法 第161条（偽造私文書等行使）</td><td className={td}>第159条・第160条の文書等を行使した者は、偽造等をした者と同一の刑。未遂も罰する</td><td className={td}>第159条等と同じ</td></tr>
                <tr><td className={td}>刑法 第155条（公文書偽造等）</td><td className={td}>行使の目的で、公務所・公務員の印章等を使用して公務所・公務員の作成すべき文書等を偽造する行為など</td><td className={td}>1年以上10年以下の拘禁刑（印章等を使用しない場合などは3年以下の拘禁刑又は20万円以下の罰金）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Gov法令検索 刑法（2026年5月21日施行の条文、2026年12月3日確認）。要旨は当サイトによる整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            たとえば、会社名義の在籍証明書や源泉徴収票を作ったり書き換えたりして提出する行為は、第159条・第161条の対象となりうるものです。雇用保険被保険者証は公共職業安定所長が交付する書類（雇用保険法施行規則第10条）であり、これを偽造・変造すれば第155条の問題となりえます。個別の事案が罪に当たるかどうかは事実関係によるため、心配な場合は弁護士にご相談ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            職業安定法についても条文を確認しました。同法第65条は、虚偽の広告や虚偽の条件を提示して職業紹介・労働者の募集などを行った者（第9号）や、虚偽の条件を提示して求人の申込みを行った者（第10号）を6月以下の拘禁刑又は30万円以下の罰金と定めています。これらは職業紹介や募集を行う側を対象とする規定で、当サイトが確認した範囲では、応募者が経歴を偽ることを直接罰する規定は同条にありません。また同法第5条の5は、求人者などが求職者の個人情報を収集する際は、業務の目的の達成に必要な範囲内で、目的を明らかにして収集するよう定めています。
          </p>
        </section>

        <section id="honest" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">空白期間・短期離職を正しく説明する方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職歴を偽る代わりに当サイトがおすすめするのは、記録で確かめた事実を正確に書き、理由を簡潔に添える方法です。転職回数が多い方や期間が空いている方ほど、入社年月や退職年月の記憶違いが起こりやすいため、まずご自身の記録を確認することをおすすめします。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>確認できる記録</th>
                  <th className={th}>確認の方法</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>雇用保険の加入記録</td><td className={td}>マイナンバーカードがあればマイナポータルで確認できます（マイナンバーがハローワークに届け出られている必要があります）。ハローワークに「雇用保険被保険者資格取得届出確認照会票」を来所または郵送で提出し、回答書で確認する方法もあります（電話での照会は不可）。雇用保険法第8条は、被保険者又は被保険者であった者は、いつでも確認を請求できると定めています</td><td className={td}><a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147331.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">厚生労働省「雇用保険の加入手続はきちんとなされていますか！」</a>、雇用保険法</td></tr>
                <tr><td className={td}>年金記録</td><td className={td}>日本年金機構の「ねんきんネット」で、ご自身の年金記録を確認できます</td><td className={td}><a href="https://www.nenkin.go.jp/n_net/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">日本年金機構「ねんきんネット」</a></td></tr>
                <tr><td className={td}>前職での使用期間・業務の種類など</td><td className={td}>退職した会社に退職時の証明書を請求できます。会社は遅滞なく交付しなければなりません</td><td className={td}><a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">労働基準法 第22条</a></td></tr>
                <tr><td className={td}>前職の退職年月日・支払者</td><td className={td}>前職から受け取った給与所得の源泉徴収票の「中途就・退職」欄と支払者の欄で確認できます</td><td className={td}><a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100051.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">国税庁「給与所得の源泉徴収票（同合計表）」</a></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">表は各公式資料をもとに当サイトで作成しました（2026年12月3日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            記録で事実を確かめたら、説明の内容を組み立てます。説明の型は状況によって異なるため、当サイトの各ページで詳しくご説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>空白期間（ブランク）がある場合：<Link href="/knowledge/career-gap/" className="text-blue-600 hover:underline">経歴の空白期間の説明方法</Link>（理由別の説明の型と面接での回答の組み立て）</li>
            <li>転職回数が多い場合：<Link href="/knowledge/job-change-count/" className="text-blue-600 hover:underline">転職回数が多い場合の対策</Link>（企業が見ている3点と退職理由の伝え方）</li>
            <li>職務経歴書の見せ方：<Link href="/knowledge/job-hopping/" className="text-blue-600 hover:underline">転職回数が多いエンジニアの見せ方</Link>（キャリアサマリーの例文と離職理由の言い換え例）</li>
            <li>職務経歴書の書き方全般：<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">エンジニアの職務経歴書の書き方</Link></li>
            <li>履歴書の学歴・職歴欄：<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link></li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>前職の関係者への照会と同意：<Link href="/knowledge/reference-check/" className="text-blue-600 hover:underline">リファレンスチェックの対策</Link></li>
            <li>入社後の試用期間の扱い：<Link href="/knowledge/probation/" className="text-blue-600 hover:underline">試用期間</Link></li>
            <li>退職後の雇用保険の手続き：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>退職後の健康保険・年金の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「モデル就業規則について」（令和7年12月版）：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/zigyonushi/model/index.html</a>（全体版PDF：https://www.mhlw.go.jp/content/001620507.pdf 第5条・第68条）</li>
            <li>e-Gov法令検索 労働契約法 第15条・第16条：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov法令検索 刑法 第155条・第159条・第161条：<a href="https://laws.e-gov.go.jp/law/140AC0000000045" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/140AC0000000045</a></li>
            <li>e-Gov法令検索 職業安定法 第5条の5・第65条：<a href="https://laws.e-gov.go.jp/law/322AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000141</a></li>
            <li>e-Gov法令検索 労働基準法 第22条：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>e-Gov法令検索 雇用保険法 第7条・第8条：<a href="https://laws.e-gov.go.jp/law/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/349AC0000000116</a></li>
            <li>e-Gov法令検索 雇用保険法施行規則 第6条・第10条：<a href="https://laws.e-gov.go.jp/law/350M50002000003" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/350M50002000003</a></li>
            <li>e-Gov法令検索 所得税法 第226条：<a href="https://laws.e-gov.go.jp/law/340AC0000000033" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/340AC0000000033</a></li>
            <li>国税庁 タックスアンサーNo.2674 中途就職者の年末調整：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2674.htm</a></li>
            <li>国税庁 給与所得の源泉徴収票（同合計表）（様式・記載要領）：<a href="https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100051.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100051.htm</a></li>
            <li>厚生労働省「雇用保険の加入手続はきちんとなされていますか！」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147331.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147331.html</a></li>
            <li>日本年金機構「ねんきんネット」：<a href="https://www.nenkin.go.jp/n_net/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/n_net/index.html</a></li>
            <li>裁判所 さいたま地裁平成17年9月30日判決（平成12年(ワ)第2164号）：<a href="https://www.courts.go.jp/hanrei/6041/detail6/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/hanrei/6041/detail6/index.html</a></li>
            <li>裁判所 岐阜地裁平成25年2月14日判決（平成23年(ワ)第777号）：<a href="https://www.courts.go.jp/hanrei/83180/detail4/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.courts.go.jp/hanrei/83180/detail4/index.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "経歴の空白期間の説明方法", href: "/knowledge/career-gap/" },
              { name: "転職回数が多い場合の対策", href: "/knowledge/job-change-count/" },
              { name: "転職回数が多いエンジニアの見せ方", href: "/knowledge/job-hopping/" },
              { name: "エンジニアの職務経歴書の書き方", href: "/knowledge/resume/" },
              { name: "リファレンスチェックの対策", href: "/knowledge/reference-check/" },
              { name: "エンジニアの履歴書テンプレート", href: "/knowledge/rirekisho-template/" },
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
