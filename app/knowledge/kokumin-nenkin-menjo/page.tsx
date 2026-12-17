import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "退職後の国民年金の免除｜失業の特例の条件・必要書類と、将来の年金が減る額を当サイトが計算【2026年】";
const DESCRIPTION =
  "退職後の国民年金の免除を、日本年金機構の公式情報で整理しました。失業の特例では本人の前年所得にかかわらず審査されます。令和8年度の保険料、配偶者がいる場合の条件、必要書類、免除で減る年金額の当サイト計算を掲載しています。";
const URL = "/knowledge/kokumin-nenkin-menjo/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "who", label: "免除が必要になる人・ならない人" },
  { id: "special", label: "失業等による特例免除の条件" },
  { id: "period", label: "対象になる期間と申請の期限" },
  { id: "docs", label: "申請先と必要書類" },
  { id: "effect", label: "免除で将来の年金はいくら減るか" },
  { id: "later", label: "再就職した後の追納" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職したら国民年金は免除されますか？",
    a: "自動では免除されません。国民年金の加入手続きとは別に申請が必要です。失業の特例を使うと、本人の前年所得にかかわらず審査を受けられます。",
  },
  {
    q: "自己都合退職でも失業の特例は使えますか？",
    a: "日本年金機構の案内では、失業等の事実を確認できる書類があることが条件で、自己都合を除く記載はありません。離職票などを用意し、窓口で確認してください。",
  },
  {
    q: "配偶者が働いていると免除は受けられませんか？",
    a: "配偶者の所得が基準を超えると、本人が失業の特例に当てはまっても承認されません。会社員の配偶者の扶養に入り、第3号被保険者になれるかを先に確認してください。",
  },
  {
    q: "免除と未納の違いは何ですか？",
    a: "全額免除の期間は年金額に2分の1が反映され、受給資格期間にも算入されます。未納の期間はどちらも対象にならず、障害年金などを受けられないおそれもあります。",
  },
  {
    q: "再就職したら免除の取り消しが必要ですか？",
    a: "厚生年金に加入した月からは、国民年金保険料を別に納める必要はありません。手続きの要否は、年金事務所または市区町村の窓口で確認してください。",
  },
];

export default function KokuminNenkinMenjoPage() {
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
          { name: "退職後の国民年金の免除" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">退職後の国民年金の免除｜失業の特例の条件と年金への影響</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】失業の特例なら、前年の所得が高くても免除を申請できる</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>退職して国民年金に加入した人は、失業の特例により、本人の前年所得にかかわらず保険料の免除・納付猶予の審査を受けられます。離職票か雇用保険受給資格者証の写しなどを添えて申請します。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・令和8年度の保険料は月17,920円で、全額免除なら0円になります。</li>
              <li>・配偶者や世帯主がいる場合は、その人の所得も審査の対象です。</li>
              <li>・全額免除の期間は、将来の年金額に2分の1が反映されます。未納のままでは反映されません。</li>
              <li>・1年間の全額免除で減る年金は、当サイトの計算で年約10,600円です。10年以内なら後から納められます。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            このページは、日本年金機構の公式ページと国民年金法・厚生年金保険法の条文を2026年12月17日に確認して作成しました。個別の承認の可否は、市区町村の国民年金窓口または年金事務所で確認してください。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "日本年金機構の公式ページ（免除制度・申請期間・追納）",
            "国民年金法・厚生年金保険法（e-Gov法令検索）",
            "減る年金額は当サイトの計算",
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

        <section id="who" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">免除が必要になる人・ならない人</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職後にすぐ次の会社で厚生年金に入る場合、免除の手続きは不要です。20歳以上60歳未満で、厚生年金にも配偶者の扶養（第3号被保険者）にも入らない期間がある人は、国民年金の加入手続きをしたうえで免除を検討します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">退職日の例</th><th className="border border-slate-200 px-3 py-2 text-left">厚生年金の最後の月</th><th className="border border-slate-200 px-3 py-2 text-left">国民年金が始まる月</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">12月31日（月末）</td><td className="border border-slate-200 px-3 py-2">12月</td><td className="border border-slate-200 px-3 py-2">1月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12月20日（月の途中）</td><td className="border border-slate-200 px-3 py-2">11月</td><td className="border border-slate-200 px-3 py-2">12月</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">厚生年金保険法14条・19条、国民年金法11条から当サイトが整理。厚生年金の資格は退職日の翌日に失い、失った月の前月までが加入期間です。同じ月のうちに再就職して厚生年金に入る場合は異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            翌月1日に入社する場合でも、月の途中で退職すると、その月は国民年金の対象になります。1か月だけの空白でも加入の手続きが必要です。
          </p>
        </section>

        <section id="special" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">失業等による特例免除の条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            通常の免除は、本人・配偶者・世帯主の前年所得で審査します。前年に会社員として働いていた人は、所得の基準を超えやすくなります。失業の特例では、失業した本人の前年所得にかかわらず、免除・納付猶予を受けられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">所得を審査される人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">一人暮らし（本人が世帯主・配偶者なし）</td><td className="border border-slate-200 px-3 py-2">なし（本人は特例の対象）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者がいる</td><td className="border border-slate-200 px-3 py-2">配偶者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">親が世帯主の実家で暮らしている</td><td className="border border-slate-200 px-3 py-2">世帯主である親</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">納付猶予を申請する（50歳未満）</td><td className="border border-slate-200 px-3 py-2">配偶者だけ（世帯主は対象外）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：日本年金機構の公式ページをもとに当サイトが整理。配偶者・世帯主も失業等の特例に当てはまる場合は、その人も特例で審査されます。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">配偶者・世帯主の所得の基準</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">前年所得の基準</th><th className="border border-slate-200 px-3 py-2 text-right">扶養0人</th><th className="border border-slate-200 px-3 py-2 text-right">扶養1人</th><th className="border border-slate-200 px-3 py-2 text-right">扶養2人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全額免除・納付猶予</td><td className="border border-slate-200 px-3 py-2">（扶養親族等の数＋1）×35万円＋32万円</td><td className="border border-slate-200 px-3 py-2 text-right">67万円</td><td className="border border-slate-200 px-3 py-2 text-right">102万円</td><td className="border border-slate-200 px-3 py-2 text-right">137万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            4分の3免除は88万円、半額免除は128万円、4分の1免除は168万円に、それぞれ扶養親族等控除額と社会保険料控除額等を加えた額が基準です。いずれも収入ではなく所得の額です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            配偶者が会社員で厚生年金に加入している場合は、免除より先に、扶養に入って第3号被保険者になれるかを確認してください。原則として年収が130万円未満であることなどの要件を満たせば、本人の保険料負担はありません。
          </p>
        </section>

        <section id="period" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">対象になる期間と申請の期限</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>特例は、失業した月の前月の分から対象になります。離職日の翌日が「失業した日」です。</li>
            <li>免除の年度は7月から翌年6月までで、1枚の申請書で申請できるのは1年度分です。</li>
            <li>納付期限から2年を経過していない分は、さかのぼって申請できます。</li>
            <li>特例で承認された人は継続審査の対象にならず、翌年度も失業中であれば改めて申請が必要です。</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">失業した年</th><th className="border border-slate-200 px-3 py-2 text-left">特例を申請できる期間（令和8年4月に申請する場合）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和5年</td><td className="border border-slate-200 px-3 py-2">令和6年3月〜令和7年6月</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年</td><td className="border border-slate-200 px-3 py-2">失業の前月〜令和8年6月（令和6年3月以降の分）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和7年</td><td className="border border-slate-200 px-3 py-2">失業の前月〜令和8年6月（7月以降の分は令和8年7月から申請）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：日本年金機構「国民年金保険料の免除等の申請が可能な期間」。12月31日に離職した場合は、翌年に失業したものとして扱われます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            申請が遅れると、その間の病気やけがで障害年金を受けられないおそれがあります。失業給付の手続きと同じ時期に済ませることをおすすめします。
          </p>
        </section>

        <section id="docs" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">申請先と必要書類</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>離職票または雇用保険受給資格者証（受給資格通知）の写しを用意します。</li>
            <li>住所地の市区町村の国民年金窓口で、国民年金の加入手続きをします。</li>
            <li>同じ窓口か年金事務所に、免除・納付猶予申請書を提出します。郵送と電子申請にも対応しています。</li>
          </ol>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">働き方</th><th className="border border-slate-200 px-3 py-2 text-left">失業等を確認する書類の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険に入っていた会社員</td><td className="border border-slate-200 px-3 py-2">雇用保険被保険者離職票の写し、雇用保険受給資格者証・受給資格通知の写し</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公務員など雇用保険の適用除外の人</td><td className="border border-slate-200 px-3 py-2">退職辞令、失業者退職手当受給資格証など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">廃業した個人事業主</td><td className="border border-slate-200 px-3 py-2">開廃業等届出書・事業廃止届出書の写しなど（別途、失業の状態の申立てが必要）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            本人確認には、基礎年金番号が分かる書類かマイナンバーカードなどが必要です。離職票が届かない場合は<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないとき</Link>をご覧ください。
          </p>
        </section>

        <section id="effect" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">免除で将来の年金はいくら減るか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和8年度の老齢基礎年金は、40年納付で年847,300円です。1か月分の納付で増える年金は、847,300円÷480か月で年約1,765円になります。これをもとに、対象期間ごとの差を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">月の保険料</th><th className="border border-slate-200 px-3 py-2 text-left">年金への反映</th><th className="border border-slate-200 px-3 py-2 text-right">1年間で減る年金（年額）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">納付</td><td className="border border-slate-200 px-3 py-2 text-right">17,920円</td><td className="border border-slate-200 px-3 py-2">全額</td><td className="border border-slate-200 px-3 py-2 text-right">0円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">全額免除</td><td className="border border-slate-200 px-3 py-2 text-right">0円</td><td className="border border-slate-200 px-3 py-2">2分の1</td><td className="border border-slate-200 px-3 py-2 text-right">約10,591円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4分の3免除</td><td className="border border-slate-200 px-3 py-2 text-right">4,480円</td><td className="border border-slate-200 px-3 py-2">8分の5</td><td className="border border-slate-200 px-3 py-2 text-right">約7,943円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">半額免除</td><td className="border border-slate-200 px-3 py-2 text-right">8,960円</td><td className="border border-slate-200 px-3 py-2">8分の6</td><td className="border border-slate-200 px-3 py-2 text-right">約5,296円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4分の1免除</td><td className="border border-slate-200 px-3 py-2 text-right">13,440円</td><td className="border border-slate-200 px-3 py-2">8分の7</td><td className="border border-slate-200 px-3 py-2 text-right">約2,648円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">納付猶予</td><td className="border border-slate-200 px-3 py-2 text-right">0円</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2 text-right">約21,183円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">未納</td><td className="border border-slate-200 px-3 py-2 text-right">0円</td><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2 text-right">約21,183円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">保険料と反映割合の出典：日本年金機構。減る年金額は当サイトの計算（847,300円×12÷480×反映されない割合）で、今後の年金額の改定は見込んでいません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            失業期間が3か月の場合、全額免除で支払わずに済む保険料は53,760円、減る年金は年約2,648円です。6か月では107,520円と年約5,296円になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            納付猶予と未納は、年金額への反映がない点は同じです。ただし納付猶予の期間は、年金を受け取るための資格期間と、障害年金・遺族年金の要件に算入されます。未納の期間は算入されません。一部免除は、減額後の保険料を納めないと未納と同じ扱いになります。
          </p>
        </section>

        <section id="later" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">再就職した後の追納</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            免除・猶予を受けた保険料は、承認された月の前10年以内の分を後から納められます。追納した額は社会保険料控除の対象です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">免除を受けた年度</th><th className="border border-slate-200 px-3 py-2 text-right">令和8年度に追納する場合（全額免除・1か月分）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和7年度</td><td className="border border-slate-200 px-3 py-2 text-right">17,510円（加算なし）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和6年度</td><td className="border border-slate-200 px-3 py-2 text-right">16,980円（加算なし）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和5年度</td><td className="border border-slate-200 px-3 py-2 text-right">16,770円（加算額を含む）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和4年度</td><td className="border border-slate-200 px-3 py-2 text-right">16,990円（加算額を含む）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：日本年金機構「国民年金保険料の追納制度」。承認を受けた期間の翌年度から数えて3年度目以降は、加算額が上乗せされます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            再就職して収入が戻った年に、加算がつく前の分から検討すると負担を抑えられます。全額免除の1か月分を17,510円で追納すると、年金は年約883円増える計算です。受け取り開始から約20年で追納額と同じになります（税の控除と年金額の改定は含みません）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職後のほかの手続きは<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link>、失業給付は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険</Link>で扱っています。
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
            <li>日本年金機構「国民年金保険料の免除制度・納付猶予制度」：<a href="https://www.nenkin.go.jp/service/kokunen/menjo/20150428.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/menjo/20150428.html</a></li>
            <li>日本年金機構「国民年金保険料の免除等の申請が可能な期間」：<a href="https://www.nenkin.go.jp/service/kokunen/menjo/20150402-01.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/menjo/20150402-01.html</a></li>
            <li>日本年金機構「国民年金保険料の追納制度」：<a href="https://www.nenkin.go.jp/service/kokunen/menjo/20150331.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/kokunen/menjo/20150331.html</a></li>
            <li>日本年金機構「就職・転職・退職」：<a href="https://www.nenkin.go.jp/service/scenebetsu/shushoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nenkin.go.jp/service/scenebetsu/shushoku.html</a></li>
            <li>国民年金法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/334AC0000000141" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/334AC0000000141</a></li>
            <li>厚生年金保険法（e-Gov法令検索）：<a href="https://laws.e-gov.go.jp/law/329AC0000000115" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/329AC0000000115</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職後の手続き", href: "/knowledge/after-resignation-procedures/" },
              { name: "退職後の健康保険", href: "/knowledge/health-insurance/" },
              { name: "失業保険", href: "/knowledge/unemployment-insurance/" },
              { name: "離職票が届かないとき", href: "/knowledge/rishokuhyo-not-arrived/" },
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
