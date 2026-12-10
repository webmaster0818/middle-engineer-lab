import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "失業保険の必要書類｜離職票・マイナンバーカード・写真・通帳と離職票がない場合の仮手続きを9つの公式案内で比較【2026年】";
const DESCRIPTION =
  "失業保険（雇用保険の基本手当）の手続きでハローワークに持参する書類を、厚生労働省と7か所の労働局・ハローワークの案内を比べて整理しました。マイナンバーカードで写真を省略する条件、離職票がない場合の仮手続き、認定日の持ち物も解説します。";
const URL = "/knowledge/unemployment-insurance-documents/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "受給資格決定の日に持参する書類（全国共通の5点）" },
  { id: "mynumber", label: "マイナンバーカードがある場合・ない場合" },
  { id: "photo", label: "写真の規格と、マイナンバーカードで省略する条件" },
  { id: "compare", label: "9つの公式案内の必要書類の比較表（当サイト作成）" },
  { id: "rishokuhyo", label: "離職票の扱い（記入・複数枚・コピー・データ交付）" },
  { id: "no-rishokuhyo", label: "離職票が手元にない場合の仮手続きと持ち物" },
  { id: "after", label: "受給資格決定の後に必要になる書類（認定日・就職時）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "失業保険の手続きに必要な書類は何ですか？",
    a: "厚生労働省のリーフレット「離職されたみなさまへ」では、離職票-1、離職票-2、マイナンバーカード（お持ちでない方は個人番号確認書類と身元確認書類）、写真2枚（6か月以内、正面上三分身、縦3.0cm×横2.4cm）、本人名義の預金通帳を挙げています。船員であった方は、船員保険失業保険証と船員手帳も必要です。",
  },
  {
    q: "マイナンバーカードがあれば写真は不要ですか？",
    a: "受給資格決定の手続きと、その後の支給申請（認定日など）のたびにマイナンバーカードを提示する場合は、写真を省略できます。ハローワーク新宿は、認定日にマイナンバーカードを持参しなかった場合は本人確認ができず支給処理を行えないと案内しています。毎回カードを持参できるか不安な方は、写真を提出しておく方法もあります。",
  },
  {
    q: "通帳ではなくキャッシュカードでも手続きできますか？",
    a: "ハローワークインターネットサービス、大阪労働局、静岡労働局、ハローワーク新宿、ハローワーク岡崎などは「預金通帳又はキャッシュカード」と案内しています。一方、厚生労働省のリーフレット、兵庫労働局、佐賀労働局の記載は「本人名義の預金通帳」のみです。キャッシュカードで手続きする予定の方は、住所を管轄するハローワークに事前に確認しておくと確実です。",
  },
  {
    q: "マイナンバーカードを持っていない場合は何が必要ですか？",
    a: "個人番号確認書類（通知カード、または個人番号の記載のある住民票）を1種類と、身元（実在）確認書類が必要です。身元確認書類は、運転免許証、運転経歴証明書、官公署が発行した写真付きの身分証明書などであれば1種類、これらがない場合は公的医療保険の資格確認書や児童扶養手当証書など異なる2種類が必要で、コピーは使えません。",
  },
  {
    q: "離職票が届かなくても手続きできますか？",
    a: "離職日の翌日から12日目以降であれば、離職票がなくても受給資格の仮決定（仮手続き）を行える場合があります（兵庫労働局、佐賀労働局、ハローワーク新宿の案内）。兵庫労働局は、身元確認書類、退職したことがわかる書類（退職証明書等）、本人名義の通帳等を準備するよう案内しています。離職票は後日提出が必要です。",
  },
  {
    q: "2回目以降のハローワーク来所（認定日）には何を持っていけばよいですか？",
    a: "雇用保険法施行規則第22条により、失業の認定日には受給資格者証を添えて失業認定申告書を提出します。受給資格者証の代わりに受給資格通知の交付を受けた方は、マイナンバーカードを提示します。受給資格者証と失業認定申告書は、雇用保険説明会などで交付されます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 受給資格決定の日に持参する書類（厚生労働省リーフレット「離職されたみなさまへ」PL071030 保01、2026年12月10日確認）
const listRows: { item: string; detail: string; note: string }[] = [
  {
    item: "雇用保険被保険者離職票-1",
    detail: "氏名や口座番号などを記入します。個人番号欄は来所後に窓口で本人が記入します",
    note: "兵庫労働局は、氏名や口座番号も来所してから窓口で記入するよう案内しています",
  },
  {
    item: "雇用保険被保険者離職票-2",
    detail: "離職理由・賃金額が記載された書類です。写真を提出する場合は1枚を写真貼付欄に貼ります",
    note: "複数の離職票をお持ちの方は全て提出します（雇用保険法施行規則第19条第1項）",
  },
  {
    item: "マイナンバーカード",
    detail: "個人番号の確認と身元確認が1枚でできます",
    note: "お持ちでない方は、個人番号確認書類と身元（実在）確認書類の組み合わせが必要です",
  },
  {
    item: "写真2枚",
    detail: "6か月以内の写真、正面上三分身、縦3.0cm×横2.4cm",
    note: "手続きと支給申請のたびにマイナンバーカードを提示する場合は省略できます",
  },
  {
    item: "本人名義の預金通帳",
    detail: "基本手当の振込先の確認に使います（一部の金融機関を除く）",
    note: "「通帳又はキャッシュカード」と案内している局が多くあります（比較表参照）",
  },
];

// 当サイト作成：9つの公式案内の比較（2026年12月10日確認）
const compareRows: { src: string; photo: string; bank: string; id2: string; other: string }[] = [
  {
    src: "厚生労働省 リーフレット「離職されたみなさまへ」（全国版）",
    photo: "2枚・6か月以内・正面上三分身・縦3.0cm×横2.4cm",
    bank: "本人名義の預金通帳（一部の金融機関を除く）",
    id2: "公的医療保険の資格確認書、児童扶養手当証書など",
    other: "離職票-1の氏名・口座番号は記入して持参、個人番号欄は窓口で記入",
  },
  {
    src: "ハローワークインターネットサービス「雇用保険の具体的な手続き」",
    photo: "2枚・最近の写真・正面上三分身・縦3.0cm×横2.4cm",
    bank: "預金通帳又はキャッシュカード（ゆうちょ銀行は可、一部指定できない金融機関あり）",
    id2: "公的医療保険の被保険者証、児童扶養手当証書など",
    other: "受付は平日8時30分〜17時15分、16時前の来所を推奨",
  },
  {
    src: "東京：ハローワーク新宿「失業給付の受給に関するQ＆A」",
    photo: "2枚・6か月以内・縦3.0cm×横2.4cm程度",
    bank: "預金通帳またはキャッシュカード",
    id2: "記載なし（マイナンバーカードがない場合は、通知カード等と運転免許証等の写真付き身元確認書類）",
    other: "離職票が届かない場合、離職日の翌日から12日目以降は仮手続きを行える場合あり",
  },
  {
    src: "大阪労働局「雇用保険受給の手続きに必要な書類について」",
    photo: "2枚・最近の写真・正面上半身・縦3.0cm×横2.4cm（65歳以上で離職した方は1枚で可）",
    bank: "預金通帳又はキャッシュカード（一部の金融機関を除く）",
    id2: "資格確認書、年金手帳、児童扶養手当証書、印鑑登録証明書・公共料金の領収書・年金証書などから異なる2種類",
    other: "データで交付された離職票は印刷して持参。離職票は回収されるため、必要なら事前にコピー",
  },
  {
    src: "大阪：ハローワーク河内長野「雇用保険の受給手続き」",
    photo: "2枚・3×2.5cm",
    bank: "預金通帳又はキャッシュカード",
    id2: "被保険者証、年金手帳、児童扶養手当証書、印鑑登録証明書・公共料金の領収書などから異なる2種類",
    other: "1種類で足りる書類の例にパスポートを記載",
  },
  {
    src: "兵庫労働局「雇用保険（求職者給付）の受給手続きについて」",
    photo: "2枚・6か月以内・正面上三分身・縦3.0cm×横2.4cm",
    bank: "本人名義の預金通帳（一部のネット銀行等は利用できない場合あり）",
    id2: "公的医療保険の被保険者証、児童扶養手当証書など",
    other: "離職票-1の氏名・口座番号は来所後に窓口で記入",
  },
  {
    src: "静岡労働局 リーフレット「離職されたみなさまへ」（静岡版）",
    photo: "2枚・6か月以内・正面上三分身・縦3.0cm×横2.4cm（高年齢被保険者・短期雇用特例被保険者であった方は1枚）",
    bank: "預金通帳又はキャッシュカード（一部の金融機関を除く）",
    id2: "資格確認書、児童扶養手当証書、住民票記載事項証明書、公共料金の領収書など",
    other: "健康保険の切り替えや扶養申請で離職票が必要になる方は、事前にコピーを取ると便利",
  },
  {
    src: "愛知：ハローワーク岡崎「雇用保険給付」",
    photo: "2枚・最近の写真・正面上半身・縦3.0cm×横2.4cm（写真シール・スナップ切り抜き・不鮮明なものは不可）",
    bank: "預金通帳又はキャッシュカード（ゆうちょ銀行は可、一部指定できない金融機関あり）",
    id2: "公的医療保険の被保険者証、年金手帳・基礎年金番号通知書、児童扶養手当証書など",
    other: "複数の離職票は全て持参。手続き完了まで概ね1時間以上",
  },
  {
    src: "佐賀労働局「雇用保険の受給について」",
    photo: "2枚・6か月以内・正面上半身・縦3.0cm×横2.4cm",
    bank: "本人名義の預金通帳（一部の金融機関除く）",
    id2: "公的医療保険の資格確認書、児童扶養手当証書など",
    other: "離職票が届かない場合、退職日の翌日から12日目以降は仮受付が可能",
  },
];

// 受給資格決定の後に必要になる書類（2026年12月10日確認）
const afterRows: { when: string; docs: string; basis: string }[] = [
  {
    when: "雇用保険説明会（受給者初回説明会）",
    docs: "雇用保険受給資格者のしおり、筆記用具等",
    basis: "ハローワークインターネットサービス",
  },
  {
    when: "失業の認定日（原則4週間に1回）",
    docs: "失業認定申告書と雇用保険受給資格者証（受給資格通知の交付を受けた方は、受給資格者証に代えてマイナンバーカードを提示）",
    basis: "雇用保険法施行規則第22条第1項、ハローワークインターネットサービス",
  },
  {
    when: "認定日を変更する場合（体調不良・就労・採用面接など）",
    docs: "受給資格者証、失業認定申告書、理由を確認できる書類（医療機関の領収書、就労証明書、面接証明書など）",
    basis: "ハローワーク新宿 Q11・Q12",
  },
  {
    when: "就職が決まった場合",
    docs: "雇用保険受給資格者証、失業認定申告書、採用証明書（審査に必要な項目が明記された労働契約書等で代えられる場合あり）",
    basis: "ハローワーク新宿 Q18",
  },
  {
    when: "受給中に氏名を変更した場合",
    docs: "新氏名の本人確認書類（マイナンバーカード、運転免許証等）、新氏名の通帳またはキャッシュカード",
    basis: "ハローワーク新宿 Q26",
  },
];

export default function UnemploymentInsuranceDocumentsPage() {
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
          { name: "失業保険の必要書類" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          失業保険の必要書類｜離職票・マイナンバーカード・写真・通帳と離職票がない場合の仮手続きを9つの公式案内で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月10日 | 公式資料の確認日: 2026年12月10日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】失業保険の手続きでハローワークに持参する書類</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              厚生労働省のリーフレット「離職されたみなさまへ」では、①離職票-1、②離職票-2、③マイナンバーカード、④写真2枚（6か月以内、正面上三分身、縦3.0cm×横2.4cm）、⑤本人名義の預金通帳の5点を挙げています。手続きは住所を管轄するハローワークで、本人が行います。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・マイナンバーカードがない方は、個人番号確認書類（通知カード等）と身元確認書類（運転免許証等）が必要です</li>
              <li>・手続きと支給申請のたびにマイナンバーカードを提示する場合は、写真を省略できます</li>
              <li>・当サイトが9つの公式案内を比べたところ、6か所が「通帳又はキャッシュカード」、3か所が「通帳」のみと記載しており、写真の大きさを「3×2.5cm」と記載したハローワークも1か所ありました</li>
              <li>・離職票が届かない場合は、離職日の翌日から12日目以降に仮手続きを行える場合があります</li>
              <li>・認定日には、受給資格者証と失業認定申告書を持参します（雇用保険法施行規則第22条）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          失業保険（雇用保険の基本手当）の受給手続きでは、初めてハローワークに行く日（受給資格決定の日）に必要書類がそろっていないと、手続きを進められない場合があります。本記事では、厚生労働省のリーフレットとハローワークインターネットサービス、東京・大阪・兵庫・静岡・愛知・佐賀の労働局とハローワークが公開している案内を当サイトで読み比べ、必要書類に絞って整理しました。根拠となる条文は e-Gov 法令API で雇用保険法施行規則を取得して確認しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          受給要件、給付制限、所定給付日数、手続き全体の流れは<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>で、離職票が届かない原因と会社への確認の仕方は<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないときの対処</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月10日"
          sources={[
            "厚生労働省 リーフレット「離職されたみなさまへ」、ハローワークインターネットサービス「雇用保険の具体的な手続き」",
            "ハローワーク新宿「失業給付の受給に関するQ＆A」、大阪労働局、ハローワーク河内長野、兵庫労働局（受給手続き・仮決定のご案内）",
            "静岡労働局 リーフレット「離職されたみなさまへ」、ハローワーク岡崎、佐賀労働局",
            "雇用保険法施行規則 第19条・第22条（e-Gov 法令API）",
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受給資格決定の日に持参する書類（全国共通の5点）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークインターネットサービスは、住居を管轄するハローワークで「求職の申込み」を行った後に離職票を提出し、受給資格の決定を受けると案内しています。このときに持参する書類は、厚生労働省のリーフレットでは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>書類</th>
                  <th className={th}>内容・準備のしかた</th>
                  <th className={th}>補足</th>
                </tr>
              </thead>
              <tbody>
                {listRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.detail}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省・ハローワーク リーフレット「離職されたみなさまへ」（PL071030 保01）2ページ「受給手続きに必要なもの」、兵庫労働局「雇用保険（求職者給付）の受給手続きについて」、雇用保険法施行規則第19条（いずれも2026年12月10日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            船員であった方は、上記に加えて船員保険失業保険証と船員手帳が必要です。また、雇用保険法施行規則第19条第1項は、離職票に記載された離職の理由に異議がある場合は、離職票とあわせて離職の理由を証明することができる書類を提出するものと定めています。会社都合の退職であるのに自己都合と記載されているなど、離職理由に異議がある方は、それを証明できる書類をご用意のうえ、窓口で相談してください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            ハローワークインターネットサービスによると、雇用保険の手続きは月曜日〜金曜日（休祝日・年末年始を除く）の8時30分〜17時15分で、求職申込みにも時間がかかるため16時前の来所が勧められています。ハローワーク岡崎は、手続きが全て終わるまでおおむね1時間以上かかると案内しています。求職申込みはハローワークインターネットサービスで事前に仮登録できるため、当日の所要時間を短くしたい方は事前に登録しておくとよいでしょう。ハローワークの使い方は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>でご説明しています。
          </p>
        </section>

        <section id="mynumber" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">マイナンバーカードがある場合・ない場合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第19条第1項は、基本手当の支給を受けようとする方は、運転免許証その他の本人であることを確認できる書類を添えるか、個人番号カード（マイナンバーカード）を提示して、離職票を提出しなければならないと定めています。マイナンバーカードがあれば、個人番号の確認と身元の確認が1枚で済みます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-2">マイナンバーカードをお持ちでない方は、次の2つをそろえます（厚生労働省リーフレット）。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>個人番号確認書類（いずれか1種類）：通知カード、個人番号の記載のある住民票（住民票記載事項証明書）</li>
            <li>身元（実在）確認書類：（1）運転免許証、運転経歴証明書、官公署が発行した写真付きの身分証明書・資格証明書などのうち1種類。（1）をお持ちでない方は、（2）公的医療保険の資格確認書、児童扶養手当証書などのうち異なる2種類（コピー不可）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            （2）に当たる書類の例は、案内によって異なります。大阪労働局は年金手帳、印鑑登録証明書、公共料金の領収書、年金証書を、静岡労働局は住民票記載事項証明書と公共料金の領収書を、ハローワーク岡崎は年金手帳・基礎年金番号通知書を挙げています。また、公的医療保険の書類を「被保険者証」と記載している案内と「資格確認書」と記載している案内があります。手元の書類が使えるか迷う場合は、住所を管轄するハローワークに事前にご確認ください。
          </p>
        </section>

        <section id="photo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">写真の規格と、マイナンバーカードで省略する条件</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">写真の規格</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のリーフレットでは、写真は2枚で、6か月以内に撮影した正面上三分身の写真、縦3.0cm×横2.4cmとされ、1枚は離職票-2の写真貼付欄に貼ります。当サイトが比べた9つの案内のうち8つが縦3.0cm×横2.4cm（ハローワーク新宿は「程度」と付記）と記載していましたが、ハローワーク河内長野のページは「3×2.5cm」と記載していました。ハローワーク岡崎は、写真シール、スナップ写真の切り抜き、不鮮明なものは使えないと案内しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            枚数については、大阪労働局が65歳以上で離職した方は1枚で可、静岡労働局が高年齢被保険者または短期雇用特例被保険者であった方は1枚、ハローワーク岡崎が高年齢求職者給付金の申請の方は1枚としています。65歳未満で一般被保険者として働いていた方は2枚です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">マイナンバーカードで写真を省略する条件</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省のリーフレットとハローワークインターネットサービスは、受給資格決定の手続きと、これに続いて今後行う支給申請のたびにマイナンバーカードを提示する場合は、写真を省略できると案内しています。「受給資格決定の日にマイナンバーカードを提示すれば足りる」のではなく、認定日など以後の来所のたびに提示することが条件です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワーク新宿は、認定日にマイナンバーカードを持参しなかった場合は本人確認ができないため支給処理を行えず、当日の開庁時間内か後日にカードを持参する必要があると案内しています。また、受給資格者証に写真が貼られていない方が転居した場合は、マイナンバーカードの住所を変更してから窓口に行くよう求めています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            雇用保険法施行規則第19条第3項では、マイナンバーカードを提示して手続きをした方で希望する方には、受給資格者証の代わりに「雇用保険受給資格通知」が交付されると定めています。受給資格通知の交付を受けた方は、認定日に受給資格者証を添える代わりにマイナンバーカードを提示します（同規則第22条第1項）。当サイトでは、マイナンバーカードを毎回持参する自信がない方は、写真2枚を用意して提出しておく方法をおすすめしています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">9つの公式案内の必要書類の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            必要書類の大枠は全国で共通していますが、労働局やハローワークのページごとに、口座の確認書類、写真の大きさ、身元確認書類の例などの記載に違いがあります。当サイトでは、厚生労働省とハローワークインターネットサービスに加え、東京・大阪・兵庫・静岡・愛知・佐賀の7か所の労働局・ハローワークの案内を2026年12月10日に確認し、記載の違いを一覧にしました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>案内元</th>
                  <th className={th}>写真</th>
                  <th className={th}>口座の確認書類</th>
                  <th className={th}>身元確認書類（2種類で足りる書類の例）</th>
                  <th className={th}>その他の記載</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.src}>
                    <td className={td}>{r.src}</td>
                    <td className={td}>{r.photo}</td>
                    <td className={td}>{r.bank}</td>
                    <td className={td}>{r.id2}</td>
                    <td className={td}>{r.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月10日確認）。各案内の記載をそのまま要約しており、記載がないことは「その取扱いをしない」ことを意味しません。各ページのURLは出典一覧に記載しています。写真の省略条件（手続きと支給申請のたびにマイナンバーカードを提示）は9つの案内で共通しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            比較の結果、当サイトでは次の3点を、管轄のハローワークで事前に確認しておく価値がある項目と考えています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>キャッシュカードだけで手続きできるか：9つのうち6つが「通帳又はキャッシュカード」、厚生労働省リーフレット・兵庫労働局・佐賀労働局の3つが「通帳」のみの記載です。兵庫労働局は一部のネット銀行等を利用できない場合があるとしています</li>
            <li>写真の大きさ：8つが縦3.0cm×横2.4cm、ハローワーク河内長野のみ3×2.5cmの記載です。迷う場合は全国版のリーフレットに記載された縦3.0cm×横2.4cmで用意し、管轄のハローワークに確認するのが確実です</li>
            <li>離職票-1を事前に記入するか：厚生労働省リーフレットと大阪労働局は氏名や口座番号などを記入して持参するよう、兵庫労働局は来所してから窓口で記入するよう案内しています</li>
          </ul>
        </section>

        <section id="rishokuhyo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">離職票の扱い（記入・複数枚・コピー・データ交付）</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>離職票は-1と-2の2種類があり、両方とも提出します。離職票-1の個人番号欄は、来所後に窓口で本人が記入します（厚生労働省リーフレット）</li>
            <li>2枚以上の離職票を保管している場合は、併せて提出します（雇用保険法施行規則第19条第1項）。厚生労働省のリーフレットも、短期間の離職票であっても全て提出するよう案内しています</li>
            <li>大阪労働局は、離職票は手続き時に回収するため、他の手続きで必要な場合は事前にコピーを取っておくよう案内しています。静岡労働局も、健康保険の切り替えや扶養申請等で離職票が必要になる可能性のある方は、事前にコピーを取ると便利としています</li>
            <li>大阪労働局は、事業所からデータで交付された離職票は印刷して持参するよう案内しています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            離職票は、会社がハローワークに提出した離職証明書をもとに交付されます。ハローワークインターネットサービスは、離職証明書には離職前に本人が氏名を記載することになっているため、離職理由等の記載内容を確認するよう案内しています。マイナポータルで離職票を受け取る仕組みや、届くまでの日数は<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないときの対処</Link>でご説明しています。
          </p>
        </section>

        <section id="no-rishokuhyo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">離職票が手元にない場合の仮手続きと持ち物</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            兵庫労働局のリーフレット「受給資格の仮決定手続きのご案内」によると、離職票の交付が遅れている場合などは、離職票がない状態で受給資格の仮決定手続きを行える場合があります。仮決定をしておくと、後日離職票が発行された際に、仮決定手続きをした日にさかのぼって受給資格があったものとして判断できるとされています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>時期：原則として離職日の翌日から12日目以降。11日目が行政機関の休日に当たる場合は、翌開庁日の翌日以降（兵庫労働局）。佐賀労働局は「退職日の翌日から12日目以降は仮受付可能」、ハローワーク新宿は「離職日の翌日から12日目以降であれば仮手続きを行える場合がある」と案内しています</li>
            <li>持ち物：兵庫労働局は身元確認書類（マイナンバーカード等）、退職したことがわかる書類（退職証明書等）、本人名義の通帳等を挙げています。ハローワーク新宿は、受給資格決定の持ち物から離職票-1・2を除いた書類を持参するよう案内しています</li>
            <li>注意点：離職票は後日提出が必要です。仮手続きは支給を確定するものではなく、最終的な受給資格は離職票の審査で決まります。仮手続き中でも、指定された認定日には来所が必要です（ハローワーク新宿 Q04・Q13）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            退職したことがわかる書類として挙げられている退職証明書は、本人が請求すれば会社が交付しなければならない書類です。請求のしかたは<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link>で、会社への確認の順序は<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないときの対処</Link>でご説明しています。
          </p>
        </section>

        <section id="after" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受給資格決定の後に必要になる書類（認定日・就職時）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            受給資格が決定すると、「雇用保険受給資格者のしおり」が渡され、雇用保険説明会で「雇用保険受給資格者証」と「失業認定申告書」が交付されます（ハローワークインターネットサービス）。以後の来所では、次の書類を持参します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>場面</th>
                  <th className={th}>持参する書類</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                {afterRows.map((r) => (
                  <tr key={r.when}>
                    <td className={td}>{r.when}</td>
                    <td className={td}>{r.docs}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ハローワークインターネットサービス「雇用保険の具体的な手続き」、雇用保険法施行規則第22条（e-Gov 法令API）、ハローワーク新宿「失業給付の受給に関するQ＆A」（いずれも2026年12月10日確認）。ハローワーク新宿の取扱いは同所の案内であり、必要書類の細部は管轄のハローワークでご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            雇用保険法施行規則第22条第1項は、受給資格者は失業の認定日に管轄公共職業安定所に出頭し、受給資格者証を添えて失業認定申告書を提出した上、職業の紹介を求めなければならないと定めています。認定日に来所しないと、原則としてその期間の基本手当は支給されません（ハローワーク新宿 Q10）。早期に就職して再就職手当を申請する場合の要件は<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>基本手当の受給要件・給付制限・手続きの流れ：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>離職票が届かない場合：<Link href="/knowledge/rishokuhyo-not-arrived/" className="text-blue-600 hover:underline">離職票が届かないときの対処</Link></li>
            <li>退職したことを証明する書類：<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link></li>
            <li>ハローワークでの求職申込み：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
            <li>健康保険・年金を含む退職後の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
            <li>早期に再就職した場合：<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link></li>
            <li>受給中に配偶者の扶養に入れるか：<Link href="/knowledge/unemployment-insurance-fuyou/" className="text-blue-600 hover:underline">失業保険の受給中の扶養</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月10日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省・ハローワーク リーフレット「離職されたみなさまへ」（PDF）：<a href="https://www.mhlw.go.jp/content/11600000/000951119.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/000951119.pdf</a></li>
            <li>ハローワークインターネットサービス「雇用保険の具体的な手続き」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_procedure.html</a></li>
            <li>東京労働局 ハローワーク新宿「失業給付の受給に関するQ＆A」：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/list/shinjuku/goriyoujikan_access/_121011_00002.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/list/shinjuku/goriyoujikan_access/_121011_00002.html</a></li>
            <li>大阪労働局「雇用保険受給の手続きに必要な書類について」：<a href="https://jsite.mhlw.go.jp/osaka-roudoukyoku/hourei_seido_tetsuzuki/koyou_hoken/hourei_seido/situgyo/minasama/tetuduki.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/osaka-roudoukyoku/hourei_seido_tetsuzuki/koyou_hoken/hourei_seido/situgyo/minasama/tetuduki.html</a></li>
            <li>大阪労働局 ハローワーク河内長野「雇用保険の受給手続き」：<a href="https://jsite.mhlw.go.jp/osaka-hellowork/list/nagano/kyushokusha/koyouhoken-jyukyuu.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/osaka-hellowork/list/nagano/kyushokusha/koyouhoken-jyukyuu.html</a></li>
            <li>兵庫労働局「雇用保険（求職者給付）の受給手続きについて」：<a href="https://jsite.mhlw.go.jp/hyogo-roudoukyoku/hourei_seido_tetsuzuki/koyou_hoken/_122497.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/hyogo-roudoukyoku/hourei_seido_tetsuzuki/koyou_hoken/_122497.html</a></li>
            <li>兵庫労働局「受給資格の仮決定手続きのご案内」（PDF）：<a href="https://jsite.mhlw.go.jp/hyogo-roudoukyoku/content/contents/002575096.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/hyogo-roudoukyoku/content/contents/002575096.pdf</a></li>
            <li>静岡労働局 リーフレット「離職されたみなさまへ」（PDF）：<a href="https://jsite.mhlw.go.jp/shizuoka-roudoukyoku/content/contents/002333770.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/shizuoka-roudoukyoku/content/contents/002333770.pdf</a></li>
            <li>愛知労働局 ハローワーク岡崎「雇用保険給付」：<a href="https://jsite.mhlw.go.jp/aichi-hellowork/list/okazaki/kyushokusha/hokenn.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aichi-hellowork/list/okazaki/kyushokusha/hokenn.html</a></li>
            <li>佐賀労働局「雇用保険の受給について」：<a href="https://jsite.mhlw.go.jp/saga-roudoukyoku/newpage_02833.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/saga-roudoukyoku/newpage_02833.html</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第19条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=19" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=19</a></li>
            <li>e-Gov 法令API 雇用保険法施行規則 第22条：<a href="https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=22" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/1/articles;lawId=350M50002000003;article=22</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "離職票が届かないときの対処【会社の提出期限・仮手続き】", href: "/knowledge/rishokuhyo-not-arrived/" },
              { name: "退職証明書とは【記載事項・請求期限・離職票との違い】", href: "/knowledge/taishoku-shomeisho/" },
              { name: "再就職手当の条件と支給額の計算例", href: "/knowledge/reemployment-allowance/" },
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
