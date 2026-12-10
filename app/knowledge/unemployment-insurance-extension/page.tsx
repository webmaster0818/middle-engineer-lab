import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "失業保険の受給期間延長｜病気・出産育児・介護・定年・起業の申請期限と必要書類を比較【2026年】";
const DESCRIPTION =
  "失業保険（雇用保険の基本手当）の受給期間延長を、雇用保険法第20条・施行規則の原文と4か所の労働局・ハローワークの案内で整理しました。理由別の延長期間・申請期限・必要書類、郵送や代理の可否、離職日からの満了日の計算例を掲載しています。";
const URL = "/knowledge/unemployment-insurance-extension/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "basics", label: "受給期間延長の仕組み（給付日数は増えません）" },
  { id: "reasons", label: "延長の理由別の比較表（期間・申請期限・必要書類・根拠条文）" },
  { id: "deadline", label: "病気・出産・育児・介護による延長の申請期限" },
  { id: "teinen", label: "60歳以上の定年等による延長（最長1年）" },
  { id: "kigyo", label: "起業等による受給期間の特例（最長3年）" },
  { id: "calc", label: "2026年3月31日離職の場合の満了日の計算例" },
  { id: "offices", label: "4か所の労働局・ハローワークの案内の比較表（当サイト作成）" },
  { id: "kyufu", label: "「給付日数の延長」（訓練・個別・広域延長給付）との違い" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "失業保険の受給期間は最長で何年まで延長できますか？",
    a: "病気・けが、妊娠・出産・育児、親族の介護などで引き続き30日以上働けない場合は、働けない日数を本来の受給期間（原則として離職日の翌日から1年）に加算でき、加算後の期間は最長で離職日の翌日から4年です（雇用保険法第20条第1項）。ハローワークインターネットサービスでは、延長できる期間は最長3年間と案内しています。",
  },
  {
    q: "受給期間を延長すると、もらえる失業保険の金額や日数は増えますか？",
    a: "増えません。受給期間延長は、所定給付日数を受け取れる期間を後ろにずらす手続きです。ハローワーク尼崎は「給付日数を増やす手続きではありません」、ハローワーク足立は「受給できる権利の有効期間を延ばす制度」と案内しています。",
  },
  {
    q: "受給期間延長の申請はいつまでにすればよいですか？",
    a: "病気・出産・育児・介護などの場合は、引き続き30日以上働けなくなった日の翌日以降、早期に申請するのが原則ですが、延長後の受給期間の最後の日までであれば申請できます（雇用保険法施行規則第31条第3項、厚生労働省リーフレット）。ただし申請が遅いと、所定給付日数の全てを受け取れない可能性があります。60歳以上の定年等による延長は、離職日の翌日から2か月以内です（同規則第31条の3第2項）。",
  },
  {
    q: "受給期間延長の申請は郵送や代理人でもできますか？",
    a: "病気・出産・育児・介護などによる延長は、厚生労働省のリーフレットで本人来所・郵送・代理（委任状が必要）のいずれでも申請できるとされています。60歳以上の定年等による延長は、同リーフレットでは原則として本人来所です。ただし、当サイトが確認した横浜の港北公共職業安定所の案内では定年による延長も「持参または送付」と記載されており、取扱いの細部はハローワークによって異なります。",
  },
  {
    q: "65歳以上で退職した場合も受給期間を延長できますか？",
    a: "厚生労働省のリーフレットは受給期間延長を「65歳未満で退職された場合」の手続きとしており、高年齢被保険者であった方に支給される高年齢求職者給付金は、受給期限の延長ができないと案内しています。ハローワーク足立も、離職日現在65歳未満の方のみが対象と記載しています。",
  },
  {
    q: "延長中にアルバイトなどで働いた場合はどうなりますか？",
    a: "ハローワーク足立は、受給期間延長中に就労した場合は就労日の前日で延長が終了し、失業給付を受給できなくなることがあると案内しています。働ける状態になった場合や延長理由がなくなった場合は、速やかにハローワークに届け出ます（雇用保険法施行規則第31条第7項）。",
  },
  {
    q: "給付日数そのものを延ばす制度はありますか？",
    a: "公共職業訓練を受ける場合の訓練延長給付（雇用保険法第24条）、倒産・解雇等で離職した方などが対象の個別延長給付（同法第24条の2）、厚生労働大臣が地域を指定する広域延長給付（同法第25条）などがあります。これらは所定給付日数を超えて支給する制度で、受給期間延長とは別の仕組みです。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：延長の理由別の比較（雇用保険法・同法施行規則（e-Gov 法令API v2）と厚生労働省・各ハローワークの案内、2026年12月11日確認）
const reasonRows: { reason: string; period: string; deadline: string; docs: string; basis: string }[] = [
  {
    reason: "病気・けが（傷病手当金・労災の休業補償を受けている場合を含む）",
    period: "働けない日数を加算（最長3年、加算後は離職日の翌日から最長4年）",
    deadline: "30日以上働けなくなった日の翌日から、延長後の受給期間の最後の日まで（早期申請が原則）",
    docs: "受給期間延長等申請書、離職票-2（受給資格決定後は受給資格者証）、医師の証明書・傷病手当金支給申請書の写しなど",
    basis: "法第20条第1項、規則第30条第1号・第31条",
  },
  {
    reason: "妊娠・出産・育児（育児は3歳未満の子に限る。不妊治療を含む）",
    period: "同上（最長3年）。ハローワーク尼崎は、育児のみの場合は子が3歳になる誕生日の前々日までと案内",
    deadline: "同上",
    docs: "受給期間延長等申請書、離職票-2、母子健康手帳（表紙・出生届出済証明のページの写し等）。不妊治療は診療明細書・領収書等",
    basis: "法第20条第1項（妊娠・出産・育児は条文に明記）、規則第31条",
  },
  {
    reason: "親族の介護",
    period: "同上（最長3年）",
    deadline: "同上",
    docs: "受給期間延長等申請書、離職票-2、介護が必要なことを示す医師の証明（看護・介護に関する証明書等）、親族関係がわかる住民票・戸籍謄本など",
    basis: "法第20条第1項、規則第30条第2号（管轄公共職業安定所の長がやむを得ないと認めるもの）・第31条",
  },
  {
    reason: "60歳以上の定年、または60歳以上の定年後の再雇用等の期限到来により離職し、しばらく休養する",
    period: "求職の申込みをしない期間として希望する期間（最長1年）を加算",
    deadline: "離職日の翌日から2か月以内",
    docs: "受給期間延長等申請書、離職票（離職理由は離職票-2で確認するため、理由の証明書類は不要とする案内あり）",
    basis: "法第20条第2項、規則第31条の2・第31条の3",
  },
  {
    reason: "離職後の起業等（事業の開始・事業への専念・事業の準備への専念）",
    period: "事業の実施期間を受給期間に算入しない（最長3年。合計で4年を超えない）",
    deadline: "事業を開始した日等の翌日から2か月以内",
    docs: "受給期間延長等申請書、離職票-2または受給資格者証、登記事項証明書・開業届の写し・事業許可証など",
    basis: "法第20条の2、規則第31条の4〜第31条の6",
  },
];

// 当サイト作成：2026年3月31日離職の場合の受給期間の満了日（目安）
const calcRows: { case: string; formula: string; end: string }[] = [
  {
    case: "延長なし（所定給付日数90〜300日の方）",
    formula: "離職日の翌日（2026年4月1日）から1年",
    end: "2027年3月31日",
  },
  {
    case: "延長なし（所定給付日数330日の方）",
    formula: "1年＋30日",
    end: "2027年4月30日",
  },
  {
    case: "延長なし（所定給付日数360日の方）",
    formula: "1年＋60日",
    end: "2027年5月30日",
  },
  {
    case: "病気で200日間働けなかった場合",
    formula: "1年＋200日",
    end: "2027年10月17日",
  },
  {
    case: "病気・育児等で最長まで延長した場合",
    formula: "離職日の翌日から4年（330日・360日の方も上限は同じ）",
    end: "2030年3月31日",
  },
  {
    case: "60歳以上の定年退職で1年の延長を申し出た場合",
    formula: "1年＋1年",
    end: "2028年3月31日",
  },
];

// 当サイト作成：労働局・ハローワークの案内の比較（2026年12月11日確認）
const officeRows: { src: string; method: string; teinen: string; rishokuhyo: string; id: string; other: string }[] = [
  {
    src: "厚生労働省 リーフレット「離職されたみなさまへ」（全国版、PL071030）",
    method: "本人来所、郵送、代理（委任状が必要）",
    teinen: "原則として本人来所",
    rishokuhyo: "離職票-2",
    id: "記載なし",
    other: "申請が遅い場合は所定給付日数の全てを受給できない可能性があると注記",
  },
  {
    src: "東京：ハローワーク足立「受給期間延長の手続き」",
    method: "本人来所、郵送（代理の記載なし）",
    teinen: "本人来所",
    rishokuhyo: "手元にある全ての離職票（-2）の原本",
    id: "マイナンバーカード、運転免許証等。窓口は提示、郵送は写しを添付",
    other: "申請書はダウンロード不可（窓口または郵送依頼フォームで入手）。独自の「受給期間延長申請にかかる確認書」あり。延長中に就労すると就労日の前日で延長終了",
  },
  {
    src: "神奈川：港北公共職業安定所（理由別リーフレット）",
    method: "持参または送付",
    teinen: "持参または送付（離職日の翌日以降2か月以内）",
    rishokuhyo: "離職票-2の原本。離職票-1は郵送せず保管",
    id: "運転免許証（両面）、住民基本台帳カード（両面）、国民健康保険証、住民票等のうち1点の写し",
    other: "郵送時は返信用封筒（特定記録郵便料金分の切手）。介護は6親等以内の血族・3親等以内の姻族に限り、申立書が必要",
  },
  {
    src: "愛知労働局 リーフレット「離職されたみなさまへ」（PL080401 愛保）",
    method: "本人来所、郵送、代理（委任状が必要）",
    teinen: "原則として本人来所",
    rishokuhyo: "離職票-2。延長申請時に離職票-1は不要で、添付された場合はハローワークで破棄",
    id: "記載なし",
    other: "申請期限を「離職日の翌日から4年を経過するまで（延長後の受給期間が4年に満たない場合はその最後の日まで）」と条文に沿って記載",
  },
  {
    src: "兵庫：ハローワーク尼崎「受給期間の延長申請について」",
    method: "本人来所、郵送、代理（委任状と代理人の身元確認書類が必要）",
    teinen: "原則として本人来所",
    rishokuhyo: "離職票-2",
    id: "写真付きの公的証明書は1種類、ない場合は資格確認証・住民票記載事項証明書等から2種類",
    other: "独自様式の「雇用保険受給期間延長に関する申告書」「傷病証明書」「介護状況証明書」あり（傷病証明書・介護状況証明書は、記載誤りが多いためダウンロード前に給付課へ連絡するよう案内）",
  },
];

// 給付日数を延ばす制度（雇用保険法・同法施行令（e-Gov 法令API v2）、2026年12月11日確認）
const kyufuRows: { name: string; target: string; days: string; basis: string }[] = [
  {
    name: "訓練延長給付",
    target: "公共職業安定所長の指示した公共職業訓練等（期間2年以内）を受ける受給資格者",
    days: "訓練を受け終わる日まで（訓練開始前の待期期間は90日を限度。訓練終了時の支給残日数が30日未満で、就職が相当程度困難と認められた方は、支給残日数と合わせて30日まで追加）",
    basis: "法第24条、施行令第4条・第5条",
  },
  {
    name: "個別延長給付",
    target: "特定受給資格者・一部の特定理由離職者で、心身の状況が基準に該当する方、激甚災害等の被害で離職した方など",
    days: "原則60日（所定給付日数330日・270日の一部の方は30日）。激甚災害の指定地域の方は120日（同90日）",
    basis: "法第24条の2",
  },
  {
    name: "地域延長給付（暫定措置）",
    target: "離職日が2027年3月31日以前の特定受給資格者・一部の特定理由離職者で、雇用機会が不足している指定地域に住む方",
    days: "60日（所定給付日数330日・270日の一部の方は30日）",
    basis: "法附則第5条",
  },
  {
    name: "広域延長給付",
    target: "厚生労働大臣が指定した地域で、広域職業紹介活動により職業のあっせんを受けることが適当と認定された受給資格者",
    days: "90日を限度",
    basis: "法第25条、施行令第6条第3項",
  },
];

export default function UnemploymentInsuranceExtensionPage() {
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
          { name: "失業保険の受給期間延長" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          失業保険の受給期間延長｜病気・出産育児・介護・定年・起業の申請期限と必要書類を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】失業保険の受給期間は最長で離職日の翌日から4年まで延長できます</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              失業保険（雇用保険の基本手当）を受け取れる期間は、原則として離職日の翌日から1年です。この間に病気・けが、妊娠・出産・育児、親族の介護などで引き続き30日以上働けない場合は、働けない日数を加算でき、加算後の期間は最長4年です（雇用保険法第20条第1項）。住所を管轄するハローワークに申請します。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・申請期限：30日以上働けなくなった日の翌日から、延長後の受給期間の最後の日まで（早期申請が原則。遅いと所定給付日数を受け取りきれない場合があります）</li>
              <li>・60歳以上の定年等で離職し休養する場合：最長1年の延長。申請は離職日の翌日から2か月以内です</li>
              <li>・離職後に起業した場合：事業の期間を最長3年、受給期間に算入しない特例があります（2022年7月1日から）</li>
              <li>・延長しても給付日数や金額は増えません。受け取れる時期を後ろにずらす手続きです</li>
              <li>・当サイトが4か所の労働局・ハローワークの案内を比べたところ、郵送・代理の可否や本人確認書類の扱いに違いがありました（比較表参照）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          退職後すぐに働けない事情がある方にとって、受給期間延長の申請を忘れると、所定給付日数が残っていても1年を過ぎた分は受け取れなくなります。本記事では、雇用保険法第20条・第20条の2と同法施行規則第30条〜第31条の6の原文を e-Gov 法令API（v2）で取得し、ハローワークインターネットサービス、厚生労働省のリーフレット、東京・神奈川・愛知・兵庫の労働局とハローワークの案内を当サイトで読み比べて整理しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          受給要件・給付制限・所定給付日数など基本手当の全体像は<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link>で、働けるようになった後の受給手続きに持参する書類は<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "雇用保険法 第20条・第20条の2・第24条・第24条の2・第25条・附則第5条、同法施行規則 第30条〜第31条の6、同法施行令 第4条〜第6条（e-Gov 法令API v2）",
            "ハローワークインターネットサービス「基本手当について」、厚生労働省 リーフレット「離職されたみなさまへ」・「受給期間延長の申請期限を変更します」・「雇用保険受給期間の特例を申請できます」",
            "ハローワーク足立、港北公共職業安定所、愛知労働局、ハローワーク尼崎の受給期間延長の案内",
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

        <section id="basics" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受給期間延長の仕組み（給付日数は増えません）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本手当は、受給期間内の失業している日について、所定給付日数分を限度に支給されます（雇用保険法第20条第1項）。受給期間は原則として離職日の翌日から1年で、所定給付日数が360日の方（就職困難者で45歳以上65歳未満の方）は1年に60日、330日の方（45歳以上60歳未満で算定基礎期間20年以上の特定受給資格者）は1年に30日を加えた期間です（同項第2号・第3号）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            病気や出産などで働けない間は「失業の状態」に当たらないため、基本手当を受け取れません。そのまま受給期間が過ぎると、働けるようになったときには受け取れる期間が残っていないことになります。受給期間延長は、働けない日数を受給期間に加算して、受け取れる期間を後ろにずらす制度です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>延長しても、所定給付日数と基本手当日額は変わりません（ハローワーク尼崎・ハローワーク足立）</li>
            <li>延長期間中は基本手当は支給されません。働ける状態になってから求職の申込みと受給手続きを行います（ハローワーク足立）</li>
            <li>厚生労働省のリーフレットは、受給期間延長を65歳未満で退職した方の手続きとしています。高年齢求職者給付金と特例一時金は受給期限を延長できません</li>
            <li>雇用保険法施行規則第30条第1号により、傷病手当（求職の申込みをした後に病気・けがで働けなくなった受給資格者への給付、雇用保険法第37条）を受ける場合の病気・けがは、延長の理由から除かれます</li>
          </ul>
        </section>

        <section id="reasons" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">延長の理由別の比較表（期間・申請期限・必要書類・根拠条文）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「受給期間の延長」と呼ばれる手続きには、法律上は3つの仕組み（第20条第1項・第20条第2項・第20条の2）があり、延長できる期間と申請期限がそれぞれ異なります。当サイトでは、条文と厚生労働省・各ハローワークの案内を理由ごとに並べ、次の表にまとめました。申請書はいずれも「受給期間延長等申請書」（様式第16号）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>延長の理由</th>
                  <th className={th}>延長できる期間</th>
                  <th className={th}>申請期限</th>
                  <th className={th}>主な必要書類</th>
                  <th className={th}>根拠条文</th>
                </tr>
              </thead>
              <tbody>
                {reasonRows.map((r) => (
                  <tr key={r.reason}>
                    <td className={td}>{r.reason}</td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.deadline}</td>
                    <td className={td}>{r.docs}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日確認）。「法」は雇用保険法、「規則」は雇用保険法施行規則です。必要書類は厚生労働省リーフレット、ハローワーク足立、港北公共職業安定所、ハローワーク尼崎の案内から主なものを記載しており、管轄のハローワークによって追加の書類や独自様式を求められる場合があります。介護は条文に名指しされていないため、規則第30条第2号（管轄公共職業安定所の長がやむを得ないと認めるもの）に当たるものとして当サイトで整理しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ハローワーク足立は、このほかに事業主の命令で海外勤務する配偶者に同行する場合（パスポートの出入国スタンプのページの写し、海外転勤辞令の写し等）と、青年海外協力隊など公的機関が行う海外技術指導による海外派遣の場合（派遣証明書等）も延長の対象として例示しています。該当する方は管轄のハローワークにご確認ください。
          </p>
        </section>

        <section id="deadline" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">病気・出産・育児・介護による延長の申請期限</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法施行規則第31条第3項は、申出の期間を、引き続き30日以上働けない状態に該当するに至った日の翌日から、離職日の翌日から起算して4年を経過する日まで（加算後の期間が4年に満たない場合は、その期間の最後の日まで）と定めています。天災など申出ができなかったことにやむを得ない理由がある場合は、その理由がやんだ日の翌日から7日以内に申し出ることができます（同条第4項）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>申請できるようになる日：ハローワーク足立は、離職前から働けない状態が続いていた場合は「離職した日の翌日から30日経過した日」の翌日から申請が可能と案内しています。厚生労働省のリーフレットの表現は「離職の日（働くことができなくなった日）の翌日から30日過ぎてから」です</li>
            <li>申請期限の延長：厚生労働省のリーフレット（LL290401保07）によると、2017年4月1日から、延長後の受給期間の最後の日までの申請が可能になりました。同リーフレットの図では、変更前の申請期間は30日経過後の1か月間とされていました</li>
            <li>遅い申請の注意点：同リーフレットは、申請期間内であっても、申請が遅い場合は所定給付日数の全てを受給できない可能性があると注意しています。ハローワーク足立も、受給期間は働ける状態になった日から進行するため、働けるようになった後に手続きが遅れると所定給付日数を受給しきれない場合があると案内しています</li>
            <li>働けるようになってからの申請：ハローワーク足立では、働ける状態になった後に受給手続きと併せて延長申請を行うこともでき、その場合は受給手続きの書類のみを準備すればよいとしています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            延長が認められると「受給期間延長等通知書」が交付されます（規則第31条第6項）。申請書の記載内容に重大な変更があった場合や、延長の理由がやんだ場合は、速やかにハローワークに届け出ます（同条第7項）。港北公共職業安定所のリーフレットも、満了日より前に働けるようになった場合は延長の解除の手続きを行うよう求めています。
          </p>
        </section>

        <section id="teinen" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">60歳以上の定年等による延長（最長1年）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用保険法第20条第2項と施行規則第31条の2により、60歳以上の定年に達したことによる離職、または60歳以上の定年後に再雇用等で一定の期限まで雇用されることとなっていた場合にその期限が到来したことによる離職の方は、離職後に求職の申込みをしない期間（1年が限度）を希望して申し出ると、その期間を受給期間に加えることができます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>申請期限：離職日の翌日から起算して2か月以内（規則第31条の3第2項）。厚生労働省のリーフレットは、原則としてこの期間を過ぎた申請は承認できないと案内しています</li>
            <li>必要書類：受給期間延長等申請書と離職票（規則第31条の3第1項）。離職理由は離職票-2で確認するため、ハローワーク足立は延長理由の証明書類は不要としています。港北公共職業安定所は、離職票-2の離職理由が定年退職となっていることを確認するよう案内しています</li>
            <li>提出方法：厚生労働省・愛知労働局・ハローワーク尼崎のリーフレットは原則として本人来所、ハローワーク足立は本人来所です。港北公共職業安定所のリーフレットは「持参または送付」と記載しています</li>
            <li>希望した期間の途中で求職の申込みをした場合：受給期間は、本来の期間に、離職日の翌日から求職の申込みをした日の前日までの期間を加えたものになります（法第20条第2項）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            定年後に再雇用された方が、その再雇用の期限の到来で離職する場合も対象になる点は、条文（規則第31条の2第2項）で確認できます。定年や再雇用の満了で退職される方は、離職票を受け取った後、2か月の期限内に手続きできるよう日程を確保しておくことをおすすめします。
          </p>
        </section>

        <section id="kigyo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">起業等による受給期間の特例（最長3年）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2022年7月1日から、離職後に事業を開始した方などが事業を行っている期間を、最大3年間受給期間に算入しない特例が設けられました（雇用保険法第20条の2、厚生労働省リーフレット LL040609保01）。事業を休廃業した場合でも、その後の再就職活動で基本手当を受給できるようにするための制度です。ハローワークインターネットサービスによると、次の要件を満たす場合に申請できます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>事業の実施期間が30日以上であること</li>
            <li>事業を開始した日・事業に専念し始めた日・事業の準備に専念し始めた日のいずれかから起算して30日を経過する日が、受給期間の末日以前であること</li>
            <li>その事業について、就業手当または再就職手当の支給を受けていないこと</li>
            <li>その事業により自立することができないと認められる事業ではないこと（雇用保険の適用事業の事業主となる場合や、登記事項証明書・開業届の写し・事業許可証等で事業の開始と実在が確認できる場合は、この要件を満たします）</li>
            <li>離職日の翌日以後に開始した事業であること（離職日以前に開始し、離職日の翌日以後に専念する場合を含みます）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            申請期限は、事業を開始した日等の翌日から2か月以内です（規則第31条の6第3項）。就業手当または再就職手当を申請して不支給となった場合は、この期間を過ぎても、その手当の支給申請日を特例の申請日として申請できます（ハローワークインターネットサービス）。提出方法は本人来所または郵送で、代理の場合は委任状が必要です（同リーフレット）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、大阪労働局が掲載している同リーフレットには、株式会社の取締役等の役員に就任して事業経営に専念する場合（労働者性が認められず雇用保険の被保険者とならない場合に限る）も特例の対象になると記載されています。起業した事業で再就職手当を受けた場合は特例の対象外になるため、再就職手当と特例のどちらを選ぶかは事前に検討が必要です。再就職手当の要件は<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link>でご説明しています。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2026年3月31日離職の場合の満了日の計算例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            受給期間は離職日の翌日から起算します（雇用保険法第20条第1項第1号）。2026年3月31日に離職した方を例に、当サイトで受給期間の満了日を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ケース</th>
                  <th className={th}>計算</th>
                  <th className={th}>受給期間の満了日（目安）</th>
                </tr>
              </thead>
              <tbody>
                {calcRows.map((r) => (
                  <tr key={r.case}>
                    <td className={td}>{r.case}</td>
                    <td className={td}>{r.formula}</td>
                    <td className={td}>{r.end}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成。期間の数え方は雇用保険法第20条の文言（離職日の翌日から起算して1年、加算後の期間は4年が上限）に基づく当サイトの計算で、実際の満了日は受給期間延長等通知書・受給資格者証に記載される日付でご確認ください。「病気で200日間働けなかった場合」は、厚生労働省リーフレットの図にある「職業に就くことができない期間200日間」を当サイトが日付に当てはめたものです。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mt-4">
            <li>病気の例では、2026年4月1日から働けない状態が30日間（4月30日まで）続いた後に申請できるようになり、申請期限は延長後の受給期間の最後の日（2027年10月17日）です。ただし、働けるようになってから手続きが遅れるほど、受け取れる日数が減る可能性があります</li>
            <li>所定給付日数330日・360日の方も、延長後の上限は離職日の翌日から4年で同じです。このためハローワークインターネットサービスは、延長できる期間をそれぞれ最大3年－30日、3年－60日と案内しています</li>
            <li>定年の例では、申請期限は離職日の翌日（2026年4月1日）から起算して2か月以内です</li>
          </ul>
        </section>

        <section id="offices" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">4か所の労働局・ハローワークの案内の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            制度は全国共通ですが、提出方法や本人確認書類の扱いは、各労働局・ハローワークの案内で書き方が異なります。当サイトでは、厚生労働省の全国版リーフレットと、東京・神奈川・愛知・兵庫の4か所の案内を2026年12月11日に確認し、次のとおり比較しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>案内元</th>
                  <th className={th}>提出方法（病気・出産・育児・介護など）</th>
                  <th className={th}>提出方法（60歳以上の定年等）</th>
                  <th className={th}>離職票の扱い</th>
                  <th className={th}>本人確認書類</th>
                  <th className={th}>その他の記載</th>
                </tr>
              </thead>
              <tbody>
                {officeRows.map((r) => (
                  <tr key={r.src}>
                    <td className={td}>{r.src}</td>
                    <td className={td}>{r.method}</td>
                    <td className={td}>{r.teinen}</td>
                    <td className={td}>{r.rishokuhyo}</td>
                    <td className={td}>{r.id}</td>
                    <td className={td}>{r.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト作成（2026年12月11日確認）。各案内の記載を要約したもので、記載がないことは「その取扱いをしない」ことを意味しません。各ページのURLは出典一覧に記載しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">比較の結果、当サイトでは次の点を、申請前に管轄のハローワークへ確認しておく価値がある項目と考えています。</p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>代理人による申請：全国版リーフレット・愛知労働局・ハローワーク尼崎は代理（委任状が必要）を認めていますが、ハローワーク足立の案内は本人来所と郵送のみの記載です</li>
            <li>定年による延長の郵送：4か所のうち3か所と全国版リーフレットは原則として本人来所ですが、港北公共職業安定所は「持参または送付」と記載しています</li>
            <li>本人確認書類の数：港北公共職業安定所は国民健康保険証や住民票を含む1点の写しとしていますが、ハローワーク尼崎は写真のない書類であれば2種類としています</li>
            <li>離職票-1：港北公共職業安定所は郵送せず保管、愛知労働局は延長申請時は不要（添付された場合は破棄し、受給手続きの際に再交付申請）としています</li>
            <li>独自様式：ハローワーク足立は「確認書」、ハローワーク尼崎は「申告書」「傷病証明書」「介護状況証明書」を求めています。申請書もハローワーク足立ではダウンロードできず、窓口か郵送依頼フォームでの入手です</li>
          </ul>
        </section>

        <section id="kyufu" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「給付日数の延長」（訓練・個別・広域延長給付）との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「失業保険の延長」には、受給期間を延ばす手続きのほかに、所定給付日数を超えて基本手当を支給する「延長給付」があります。延長給付は申請ではなく、ハローワークの指示や認定、厚生労働大臣の指定によって行われるものです。主な制度は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>制度</th>
                  <th className={th}>主な対象</th>
                  <th className={th}>延長される日数</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                {kyufuRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.target}</td>
                    <td className={td}>{r.days}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：雇用保険法 第24条・第24条の2・第25条・附則第5条、雇用保険法施行令 第4条〜第6条（e-Gov 法令API v2、2026年12月11日確認）。「所定給付日数330日・270日の一部の方」は、条文上は第23条第1項第2号イ（45歳以上60歳未満・算定基礎期間20年以上）と第3号イ（35歳以上45歳未満・算定基礎期間20年以上）の特定受給資格者です。対象になるかどうかはハローワークの判断によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            延長給付を受ける場合、受給期間も延長される日数分だけ延びます（法第24条第3項・第4項、第24条の2第4項、第25条第4項）。ハローワークインターネットサービスは、訓練の受講指示は原則として所定給付日数の支給残日数が一定以上ある時点で行うとしています。訓練の受講を検討している方は、受給資格決定後の早い時期に職業相談で相談しておくことをおすすめします。ハローワークの使い方は<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>基本手当の受給要件・給付制限・所定給付日数：<Link href="/knowledge/unemployment-insurance/" className="text-blue-600 hover:underline">失業保険（雇用保険）の受給と転職</Link></li>
            <li>働けるようになった後の受給手続きの持ち物：<Link href="/knowledge/unemployment-insurance-documents/" className="text-blue-600 hover:underline">失業保険の必要書類</Link></li>
            <li>延長中・受給中の健康保険の扶養：<Link href="/knowledge/unemployment-insurance-fuyou/" className="text-blue-600 hover:underline">失業保険の受給中の扶養</Link></li>
            <li>受給した年の税金の手続き：<Link href="/knowledge/unemployment-insurance-tax-return/" className="text-blue-600 hover:underline">失業保険をもらった年の確定申告</Link></li>
            <li>早期に再就職・起業した場合：<Link href="/knowledge/reemployment-allowance/" className="text-blue-600 hover:underline">再就職手当の条件と支給額</Link></li>
            <li>ハローワークでの求職申込み：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
            <li>健康保険・年金を含む退職後の手続き：<Link href="/knowledge/after-resignation-procedures/" className="text-blue-600 hover:underline">退職後の手続き</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月11日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ハローワークインターネットサービス「基本手当について」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html</a></li>
            <li>厚生労働省・ハローワーク リーフレット「離職されたみなさまへ」（PL071030、PDF）：<a href="https://www.mhlw.go.jp/content/11600000/000951119.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/000951119.pdf</a></li>
            <li>厚生労働省 リーフレット「受給期間延長の申請期限を変更します」（LL290401保07、PDF）：<a href="https://www.mhlw.go.jp/file/06-Seisakujouhou-11600000-Shokugyouanteikyoku/0000163256.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/file/06-Seisakujouhou-11600000-Shokugyouanteikyoku/0000163256.pdf</a></li>
            <li>厚生労働省・都道府県労働局・ハローワーク リーフレット「離職後に事業を開始等した方は雇用保険受給期間の特例を申請できます」（LL040609保01、大阪労働局掲載のPDF）：<a href="https://jsite.mhlw.go.jp/osaka-hellowork/content/contents/001492966.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/osaka-hellowork/content/contents/001492966.pdf</a></li>
            <li>東京労働局 ハローワーク足立「受給期間延長の手続き」：<a href="https://jsite.mhlw.go.jp/tokyo-hellowork/list/adachi/kyufu_encho.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/tokyo-hellowork/list/adachi/kyufu_encho.html</a></li>
            <li>神奈川労働局 港北公共職業安定所「定年による受給期間延長について」（PDF）：<a href="https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002170177.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002170177.pdf</a></li>
            <li>神奈川労働局 港北公共職業安定所「親族の介護による受給期間延長について」（PDF）：<a href="https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002162416.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002162416.pdf</a></li>
            <li>神奈川労働局 港北公共職業安定所「不妊治療による受給期間延長について」（PDF）：<a href="https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002162426.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/kanagawa-hellowork/content/contents/002162426.pdf</a></li>
            <li>愛知労働局 リーフレット「離職されたみなさまへ」（PL080401 愛保、PDF）：<a href="https://jsite.mhlw.go.jp/aichi-roudoukyoku/content/contents/002780600.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aichi-roudoukyoku/content/contents/002780600.pdf</a></li>
            <li>兵庫労働局 ハローワーク尼崎「受給期間の延長申請について」：<a href="https://jsite.mhlw.go.jp/hyogo-roudoukyoku/roudoukyoku/_105009/_111627_00165.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/hyogo-roudoukyoku/roudoukyoku/_105009/_111627_00165.html</a></li>
            <li>e-Gov 法令API（v2）雇用保険法：<a href="https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/349AC0000000116</a></li>
            <li>e-Gov 法令API（v2）雇用保険法施行令：<a href="https://laws.e-gov.go.jp/api/2/law_data/350CO0000000025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350CO0000000025</a></li>
            <li>e-Gov 法令API（v2）雇用保険法施行規則：<a href="https://laws.e-gov.go.jp/api/2/law_data/350M50002000003" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/350M50002000003</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "失業保険（雇用保険）の受給と転職【給付制限・受給期間】", href: "/knowledge/unemployment-insurance/" },
              { name: "失業保険の必要書類｜離職票・マイナンバーカード・写真・通帳", href: "/knowledge/unemployment-insurance-documents/" },
              { name: "再就職手当の条件と支給額の計算例", href: "/knowledge/reemployment-allowance/" },
              { name: "退職後の手続き【健康保険・年金・失業給付の期限と進め方】", href: "/knowledge/after-resignation-procedures/" },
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
