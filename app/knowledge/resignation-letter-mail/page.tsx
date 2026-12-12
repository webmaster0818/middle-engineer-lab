import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "退職届の郵送｜封筒のサイズ（長形3号・長形4号）と送り方6通りの料金・到達の証明を比較【2026年】";
const DESCRIPTION =
  "退職届を郵送する場合の封筒と送り方を、民法と日本郵便の公式情報で整理しました。A4三つ折りは長形3号に入り、定形郵便物（50g以内110円）で送れます。特定記録・簡易書留・一般書留・配達証明・内容証明の料金と、到達を証明できる範囲を比較表にしています。";
const URL = "/knowledge/resignation-letter-mail/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "郵送でも退職の意思表示は有効か（民法第97条・第627条）" },
  { id: "compare", label: "送り方6通りの料金と記録に残るもの（当サイト比較）" },
  { id: "strength", label: "到達の証明の強さで見た選び方" },
  { id: "naiyou", label: "内容証明で送る場合の条件" },
  { id: "envelope", label: "封筒のサイズ：長形3号・長形4号と定形郵便物の規格" },
  { id: "fold", label: "三つ折りで入るかの検算と重さ（当サイト計算）" },
  { id: "date", label: "到達日と退職日の数え方（当サイト計算例）" },
  { id: "manner", label: "封筒の書き方と同封物について" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "退職届を郵送で提出しても有効ですか？",
    a: "民法第97条第1項は「意思表示は、その通知が相手方に到達した時からその効力を生ずる」と定めており、手渡しか郵送かを区別していません。期間の定めのない雇用であれば、民法第627条第1項により、解約の申入れの日から2週間を経過すると雇用は終了します。厚生労働省の「スタートアップ労働条件」のQ&Aも、辞職の意思表示を郵送した場合を例に、使用者に届くまでの間は撤回が可能と説明しており、郵送による意思表示を前提としています。",
  },
  {
    q: "退職届を郵送するときは、何で送るのがよいですか？",
    a: "法令上の決まりはありません。会社と争いがなく受け取りの確認ができる場合は、差し出した記録が残る特定記録（基本料金に210円加算）や、配達の記録が残る簡易書留（350円加算）が選択肢になります。会社が受け取りを拒む、退職日について争いが予想されるなど、到達した事実と内容を証明しておきたい場合は、内容証明（一般書留・配達証明と併用）が最も証明の範囲が広い方法です。定形郵便物50g以内で送った場合の合計は、特定記録320円、簡易書留460円、内容証明（謄本1枚）＋配達証明1,420円です（当サイト計算、日本郵便の料金表で2026年12月13日確認・税込）。",
  },
  {
    q: "退職届の封筒は長形3号と長形4号のどちらを使いますか？",
    a: "日本郵便が掲載しているJIS S 5502の寸法では、長形3号は120×235mm、長形4号は90×205mmです。当サイトの検算では、A4（210×297mm）を三つ折りにすると約99×210mmとなり、長形3号には入りますが、長形4号には入りません。B5（182×257mm）の三つ折り（約86×182mm）は長形4号にも入ります。用紙の大きさに合わせて選び、どちらも定形郵便物の規格（長さ14〜23.5cm・幅9〜12cm）に収まります。",
  },
  {
    q: "内容証明で退職届を送るときの注意点はありますか？",
    a: "日本郵便の案内では、内容証明は一般書留とする必要があり、文書1通のみを内容とするため、それ以外の物（返信用封筒など）は同封できません。窓口には、内容文書、その謄本2通、差出人と受取人の住所氏名を書いた封筒を提出します。謄本は縦書き・横書きとも1行20字以内・1枚26行以内などの字数制限があります。差し出せるのは集配郵便局と支社が指定した郵便局のため、事前に郵便局へ確認が必要です。",
  },
  {
    q: "会社が郵送した退職届を受け取らなかった場合はどうなりますか？",
    a: "民法第97条第2項は「相手方が正当な理由なく意思表示の通知が到達することを妨げたときは、その通知は、通常到達すべきであった時に到達したものとみなす」と定めています。ただし、個別の事案で到達が認められるかは事実関係によって判断されるため、受け取りを拒まれた場合は、配達状況の記録や返送された郵便物を保管したうえで、都道府県労働局の総合労働相談コーナーなどに相談することをおすすめします。",
  },
  {
    q: "郵送した退職届を撤回できますか？",
    a: "厚生労働省の「スタートアップ労働条件」のQ&Aは、辞職の意思表示であれば到達するまでの間（郵送をした場合にそれが使用者に届くまでの間）、合意退職の申込みであれば使用者の承諾があるまでの間は撤回が可能としています。期間を過ぎた後でも、使用者が撤回を認めれば撤回できます。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト比較：日本郵便「国内の料金表（手紙・はがき）」「国内の料金表（オプションサービス）」、
// 各オプションサービスのページ、郵便法第44条〜第48条（2026年12月13日確認・税込）
const methodRows: {
  method: string;
  add: string;
  total: string;
  hikiuke: string;
  haitatsu: string;
  naiyou: string;
  deliver: string;
  rank: string;
}[] = [
  {
    method: "定形郵便物のみ",
    add: "－",
    total: "110円",
    hikiuke: "なし",
    haitatsu: "なし",
    naiyou: "なし",
    deliver: "郵便受箱",
    rank: "6",
  },
  {
    method: "特定記録",
    add: "＋210円",
    total: "320円",
    hikiuke: "記録あり（受領証を交付）",
    haitatsu: "配達状況をインターネットで確認できる。受領印・署名による配達の記録は行わない",
    naiyou: "なし",
    deliver: "郵便受箱。土曜日・日曜日・休日の配達は行わない（速達等を除く）",
    rank: "5",
  },
  {
    method: "簡易書留",
    add: "＋350円",
    total: "460円",
    hikiuke: "記録あり",
    haitatsu: "記録あり（引受けと配達のみを記録）",
    naiyou: "なし",
    deliver: "土曜日・日曜日・休日も配達",
    rank: "4",
  },
  {
    method: "一般書留",
    add: "＋480円",
    total: "590円",
    hikiuke: "記録あり",
    haitatsu: "引受けから配達までの送達過程を記録",
    naiyou: "なし",
    deliver: "土曜日・日曜日・休日も配達",
    rank: "3",
  },
  {
    method: "一般書留＋配達証明",
    add: "＋480円＋350円",
    total: "940円",
    hikiuke: "記録あり",
    haitatsu: "配達した事実を日本郵便が証明（実際の受取人が誰かは証明しない）",
    naiyou: "なし",
    deliver: "同上",
    rank: "2",
  },
  {
    method: "内容証明（謄本1枚）＋一般書留＋配達証明",
    add: "＋480円＋480円＋350円",
    total: "1,420円",
    hikiuke: "記録あり",
    haitatsu: "配達した事実を証明",
    naiyou: "いつ、どのような内容の文書を誰から誰あてに差し出したかを証明（内容が真実であるかは証明しない）",
    deliver: "同上",
    rank: "1",
  },
];

// 当サイト計算（calc.py の実行結果）。寸法は日本郵便掲載の JIS S 5502、用紙は JIS の A4・B5
const foldRows: { paper: string; folded: string; env: string; fit: string; margin: string }[] = [
  { paper: "A4（210×297mm）", folded: "約99×210mm", env: "長形3号（120×235mm）", fit: "入る", margin: "幅21mm・長さ25mm" },
  { paper: "A4（210×297mm）", folded: "約99×210mm", env: "長形4号（90×205mm）", fit: "入らない", margin: "幅9mm・長さ5mm不足" },
  { paper: "B5（182×257mm）", folded: "約86×182mm", env: "長形3号（120×235mm）", fit: "入る", margin: "幅34mm・長さ53mm" },
  { paper: "B5（182×257mm）", folded: "約86×182mm", env: "長形4号（90×205mm）", fit: "入る", margin: "幅4mm・長さ23mm" },
];

export default function ResignationLetterMailPage() {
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
          { name: "退職届の郵送" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          退職届の郵送｜封筒のサイズ（長形3号・長形4号）と送り方6通りの料金・到達の証明を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】退職届を郵送する場合の封筒と送り方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              退職の意思表示は、郵送でも会社に到達した時点で効力が生じます（民法第97条第1項）。A4の退職届を三つ折りにすると長形3号（120×235mm）に入り、定形郵便物として50g以内110円で送れます。到達した事実まで証明しておきたい場合は一般書留＋配達証明（合計940円）、文書の内容まで証明しておきたい場合は内容証明（謄本1枚で合計1,420円）を選びます。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・期間の定めのない雇用は、解約の申入れの日から2週間を経過すると終了します（民法第627条第1項）。郵送の場合は、会社に届いた日が基準になります</li>
              <li>・特定記録（＋210円）は差し出した記録が残りますが、郵便受箱への配達で、土曜日・日曜日・休日は配達されません</li>
              <li>・簡易書留（＋350円）と一般書留（＋480円）は配達の記録が残り、休日も配達されます</li>
              <li>・長形4号（90×205mm）にはA4の三つ折りは入りません（当サイト計算）。B5の三つ折りであれば入ります</li>
              <li>・料金は日本郵便の料金表で2026年12月13日に確認した税込の額です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          退職届は手渡しで提出するのが通常ですが、休職中である、遠方に住んでいる、会社が受け取りに応じないといった事情で、郵送を検討する場合があります。本記事では、郵送した退職届の法的な効力をe-Gov法令API（v2）で確認した民法の条文で、送り方の料金と記録の範囲を日本郵便の公式ページと郵便法で確認し、当サイトで比較表にまとめました。封筒に入るかどうかの寸法の検算と、到達日から退職日までの日数の数え方は当サイトの計算です。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          退職届の書式と記載例は<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link>で、退職願と退職届の違いや撤回できる時期は<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>でご説明しています。本記事は、書き終えた退職届を郵送で出す場合に絞っています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={[
            "e-Gov 法令API v2：民法 第97条・第140条・第141条・第627条・第628条、郵便法 第44条〜第48条",
            "日本郵便 国内の料金表（手紙・はがき）・国内の料金表（オプションサービス）・国内郵便料金等早見表（関東、2026年10月1日現在）",
            "日本郵便 特定記録・書留・配達証明・内容証明・内容証明 ご利用の条件等・JIS S5502:2010「封筒」に適合する封筒の条件",
            "厚生労働省 スタートアップ労働条件 Q&A、確かめよう労働条件",
            "富士フイルムビジネスイノベーション w paper 仕様",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">郵送でも退職の意思表示は有効か（民法第97条・第627条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            民法第97条第1項は「意思表示は、その通知が相手方に到達した時からその効力を生ずる」と定めています（到達主義）。手渡し・郵送といった伝え方の区別はなく、郵送した退職届も会社に到達した時点で効力が生じます。同条第2項は「相手方が正当な理由なく意思表示の通知が到達することを妨げたときは、その通知は、通常到達すべきであった時に到達したものとみなす」と定めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            期間の定めのない雇用（正社員など）については、民法第627条第1項が「当事者が雇用の期間を定めなかったときは、各当事者は、いつでも解約の申入れをすることができる。この場合において、雇用は、解約の申入れの日から二週間を経過することによって終了する」と定めています。厚生労働省の「確かめよう労働条件」も、無期労働契約では、労働者が退職届を提出するなど退職の申し入れをすれば、原則としてその後2週間経過した時点で労働契約は終了すると説明しています。期間の定めのある雇用（契約社員など）は、民法第628条により、やむを得ない事由があるときに直ちに契約の解除ができるとされています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            厚生労働省の「スタートアップ労働条件」のQ&amp;Aは、辞職の意思表示であれば「それが到達するまでの間（例えば郵送をした場合にそれが使用者に届くまでの間）」は撤回が可能としており、郵送による退職の意思表示を前提にした説明をしています。郵送の場合に重要になるのは、いつ会社に届いたかを後から示せるかどうかです。次の章で、送り方ごとに記録に残る範囲を比較しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">送り方6通りの料金と記録に残るもの（当サイト比較）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職届1枚を長形3号の封筒で送る場合（定形郵便物・50g以内110円）を前提に、日本郵便の料金表と各サービスのページの記載を当サイトで整理しました。料金は2026年12月13日に確認した税込の額です（日本郵便「国内郵便料金等早見表」に「掲載の金額は全て税込金額」と記載されています）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>送り方</th>
                  <th className={th}>加算料金</th>
                  <th className={thr}>合計（当サイト計算）</th>
                  <th className={th}>引受けの記録</th>
                  <th className={th}>配達の記録・証明</th>
                  <th className={th}>内容の証明</th>
                  <th className={th}>配達方法・配達日</th>
                  <th className={thr}>証明の範囲の広さ（当サイト順位）</th>
                </tr>
              </thead>
              <tbody>
                {methodRows.map((r) => (
                  <tr key={r.method}>
                    <td className={td}>{r.method}</td>
                    <td className={td}>{r.add}</td>
                    <td className={tdr}>{r.total}</td>
                    <td className={td}>{r.hikiuke}</td>
                    <td className={td}>{r.haitatsu}</td>
                    <td className={td}>{r.naiyou}</td>
                    <td className={td}>{r.deliver}</td>
                    <td className={tdr}>{r.rank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月13日）。合計＝定形郵便物の基本料金110円＋加算料金。内容証明は謄本1枚の場合で、2枚目以降は1枚ごとに290円が加算されます。配達証明を差出後に請求する場合は350円ではなく480円です（発送後1年以内、受領証の提示が必要）。速達とする場合は250gまで300円が加算されます。順位は、記録・証明される事項（引受け・配達・内容）の範囲を当サイトで比べたもので、裁判などでの証拠としての評価を示すものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            郵便法では、書留について「引受けから配達に至るまでの記録」をすること（第45条第1項）、配達証明は「当該郵便物を配達し、又は交付した事実を証明する」こと（第47条）、内容証明は「当該郵便物の内容である文書の内容を証明する」こと（第48条第1項）と定めています。引受時刻証明・配達証明・内容証明は書留とする郵便物について行うとされ（第44条第3項）、日本郵便の案内では、いずれも一般書留とする必要があり、簡易書留とすることはできません。
          </p>
        </section>

        <section id="strength" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">到達の証明の強さで見た選び方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            どの送り方を選ぶべきかについて、法令や公的機関の基準はありません。当サイトでは、会社との関係と、後から何を示す必要がありそうかによって、次のように整理しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li><strong>上司・人事と退職について合意ができており、郵送は書類の受け渡しの手段にすぎない場合</strong>：定形郵便物または特定記録で足りると考えられます。特定記録は差し出した記録（受領証）が残り、配達状況をインターネットで確認できますが、受領印・署名による配達の記録は行われず、土曜日・日曜日・休日は配達されません</li>
            <li><strong>確実に届いたことを記録しておきたい場合</strong>：簡易書留または一般書留です。配達の記録が残り、休日も配達されます。簡易書留は引受けと配達のみを記録し、一般書留は送達の過程を記録します</li>
            <li><strong>届いた日を日本郵便の証明として残したい場合</strong>：一般書留＋配達証明です。ただし、日本郵便は配達証明について「郵便物の実際の受取人が誰であるかを証明するものではありません」としています</li>
            <li><strong>会社が受け取りや退職を認めない、退職日について争いが予想される場合</strong>：内容証明＋配達証明です。どのような文書を、いつ、誰から誰あてに送り、いつ配達されたかまで証明されます。日本郵便は、証明するのは文書の存在であり、文書の内容が真実であるかどうかを証明するものではないとしています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            書留以外の方法で送った場合でも、退職の意思表示が無効になるわけではありません。違いは、到達の事実や日付を後から示す手段が残るかどうかです。退職の申し出を会社が受け付けない状況への対応は<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link>でもご説明しています。
          </p>
        </section>

        <section id="naiyou" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内容証明で送る場合の条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            内容証明は、通常の郵便物と差し出し方が異なります。日本郵便の「内容証明」「ご利用の条件等」のページの記載は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>差し出せるのは集配郵便局と支社が指定した郵便局で、一部の郵便局は特定の曜日のみの取扱いです。事前に郵便局への確認が必要です</li>
            <li>窓口に、内容文書（会社へ送るもの）、その謄本2通（差出人と郵便局が1通ずつ保管）、差出人と受取人の住所氏名を記載した封筒、加算料金を含む郵便料金を提出します。差出人の印鑑の持参が勧められています</li>
            <li>文書1通のみを内容とするため、内容文書以外の物（返信用封筒など）は同封できません</li>
            <li>謄本の字数・行数は、縦書きの場合1行20字以内・1枚26行以内、横書きの場合は1行20字以内・1枚26行以内、1行13字以内・1枚40行以内、1行26字以内・1枚20行以内のいずれかです。内容文書には字数・行数の制限はありません</li>
            <li>用紙の大きさや記載用具は問われず、コピーで作成しても差し支えないとされています</li>
            <li>差出人は差し出した日から5年以内に限り、差出郵便局に保管されている謄本の閲覧（480円）を請求できます</li>
            <li>インターネットで24時間受け付ける電子内容証明サービス（e内容証明）もあります</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            退職届に添えて保険証・資格確認書などの返却物や送付状を送りたい場合、内容証明の封筒には同封できないため、別の郵便物として送る必要があります。返却物の送り方は<Link href="/knowledge/health-insurance-card-return/" className="text-blue-600 hover:underline">保険証の返却は郵送でよいか</Link>をご覧ください。
          </p>
        </section>

        <section id="envelope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">封筒のサイズ：長形3号・長形4号と定形郵便物の規格</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本郵便が掲載しているJIS S 5502（封筒）の寸法と、定形郵便物の条件は次のとおりです。長形3号・長形4号とも定形郵便物の大きさに収まり、厚さ1cm・重さ50gまでであれば110円で送れます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>長形3号</th>
                  <th className={th}>長形4号</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>寸法（JIS S 5502）</td><td className={td}>120×235mm</td><td className={td}>90×205mm</td></tr>
                <tr><td className={td}>定形郵便物の条件（長さ14〜23.5cm・幅9〜12cm・厚さ1cmまで・重さ50gまで）</td><td className={td}>長さ23.5cm・幅12cmで上限ちょうど。規格内</td><td className={td}>長さ20.5cm・幅9cmで規格内（幅は下限ちょうど）</td></tr>
                <tr><td className={td}>50g以内の料金</td><td className={td}>110円</td><td className={td}>110円</td></tr>
                <tr><td className={td}>JIS S 5502のクラフト紙の坪量</td><td className={td}>50・60・70・85g/㎡</td><td className={td}>50・60・70・85g/㎡</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">判定は、日本郵便の定形郵便物の条件とJIS S 5502の寸法を当サイトで照らし合わせたものです。市販の封筒は製品によって寸法が異なる場合があるため、包装の表示もご確認ください。</p>
        </section>

        <section id="fold" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">三つ折りで入るかの検算と重さ（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            用紙を長い辺に沿って三等分に折ると、短い辺はそのまま、長い辺は3分の1になります。当サイトで、A4とB5の三つ折り後の大きさを封筒の内寸ではなく外寸と比べた結果は次のとおりです。封筒の紙の厚さやのりしろの分だけ実際の余裕は小さくなるため、目安としてご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用紙</th>
                  <th className={th}>三つ折り後</th>
                  <th className={th}>封筒</th>
                  <th className={th}>判定</th>
                  <th className={th}>余裕（封筒の外寸との差）</th>
                </tr>
              </thead>
              <tbody>
                {foldRows.map((r) => (
                  <tr key={r.paper + r.env}>
                    <td className={td}>{r.paper}</td>
                    <td className={td}>{r.folded}</td>
                    <td className={td}>{r.env}</td>
                    <td className={td}>{r.fit}</td>
                    <td className={td}>{r.margin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト計算（2026年12月13日）。A4の三つ折り＝210mm×(297÷3＝99mm)、B5の三つ折り＝182mm×(257÷3≒85.7mm)。B5の三つ折りを長形4号に入れる場合は幅の余裕が約4mmのため、折り目がずれると入りにくくなることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            重さについても計算しました。富士フイルムビジネスイノベーションのコピー用紙「w paper」の公表値（坪量64g/㎡）では、A4 1枚は0.06237㎡×64＝約3.99gです。長形3号の封筒の表裏2面分（0.120×0.235×2＝0.0564㎡）は、JIS S 5502のクラフト紙の坪量85g/㎡で約4.8gです。退職届1枚と封筒で約8.8g、A4を3枚入れても約16.8gで、定形郵便物の上限50gを大きく下回ります。フラップやのりしろの重さは含んでいないため、実際の重さはこれより少し重くなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">計算に使ったプログラムと実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`A4 = (210, 297); B5 = (182, 257)
env = {"長形3号": (120, 235), "長形4号": (90, 205)}
for pn, (w, h) in {"A4": A4, "B5": B5}.items():
    short, long_ = sorted((w, h / 3))          # 三つ折り後
    for en, (ew, eh) in env.items():
        es, el = sorted((ew, eh))
        ok = short < es and long_ < el
        print(pn, f"{long_:.1f}x{short:.1f}", en, "入る" if ok else "入らない",
              f"長辺{el-long_:.1f} 短辺{es-short:.1f}")
A4m = 0.210 * 0.297
print(f"A4 1枚 64g/m2: {A4m*64:.2f} g")
print(f"長3 表裏2面 85g/m2: {0.120*0.235*2*85:.2f} g")
for n in (1, 2, 3):
    print(n, "枚", f"{n*A4m*64 + 0.120*0.235*2*85:.1f} g")`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月13日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`A4 210.0x99.0 長形3号 入る 長辺25.0 短辺21.0
A4 210.0x99.0 長形4号 入らない 長辺-5.0 短辺-9.0
B5 182.0x85.7 長形3号 入る 長辺53.0 短辺34.3
B5 182.0x85.7 長形4号 入る 長辺23.0 短辺4.3
A4 1枚 64g/m2: 3.99 g
長3 表裏2面 85g/m2: 4.79 g
1 枚 8.8 g
2 枚 12.8 g
3 枚 16.8 g`}</code></pre>
        </section>

        <section id="date" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">到達日と退職日の数え方（当サイト計算例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            郵送の場合、民法第627条第1項の「解約の申入れの日」は、民法第97条第1項により退職届が会社に到達した日と考えられます。期間の計算は、民法第140条（日・週・月・年で期間を定めたときは初日を算入しない）と第141条（期間は末日の終了をもって満了する）によります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>例1：2026年12月14日（月）に到達した場合、初日を除いた12月15日から数えて14日目は12月28日（月）で、同日の終了をもって2週間が満了します</li>
            <li>例2：2026年12月18日（金）に到達した場合、同じ数え方で2027年1月1日（金）の終了をもって満了します</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">
            当サイト計算（2026年12月13日）。到達日に14日を加えた日を期間の末日としています。民法第142条は、期間の末日が日曜日・休日に当たる場合に、その日に取引をしない慣習があるときに限り翌日に満了すると定めています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            特定記録は土曜日・日曜日・休日に配達されないため、差し出す曜日によっては到達が週明けになることがあります。また、会社が休業日の場合に郵便物を誰が受け取るかは会社によって異なります。上の計算は民法の規定による目安で、実際の退職日は、会社との合意の内容や就業規則、有期契約かどうかによって変わることがあります。
          </p>
        </section>

        <section id="manner" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">封筒の書き方と同封物について</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職届を郵送する封筒の書き方について、法令や公的機関が定めた基準は、当サイトの確認範囲ではありません。郵便物として必要なのは、受取人の郵便番号・住所・あて名と差出人の住所・氏名を正確に書くことです。内容証明の場合、日本郵便は差出人と受取人の住所氏名を記載した封筒を提出するよう案内しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>あて名は、提出先として指示された部署・担当者（人事部門や直属の上司など）にするのが一般的です。宛先の指示がある場合はそれに従ってください</li>
            <li>表面に「退職届在中」と書く方法や、白無地の封筒を使う方法は慣行として紹介されることがありますが、公的な基準はありません</li>
            <li>内容証明以外の方法で送る場合は、退職届に送付状を添えることもできます。内容証明の場合は同封できません</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            応募書類を郵送する場合の封筒の書き方（ハローワークの案内）と、角形2号の料金は<Link href="/knowledge/rirekisho-envelope/" className="text-blue-600 hover:underline">履歴書の封筒の書き方</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>退職届の書式・退職の切り出し方：<Link href="/knowledge/resignation/" className="text-blue-600 hover:underline">エンジニアの退職の伝え方</Link></li>
            <li>退職願と退職届の違い・撤回できる時期：<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link></li>
            <li>引き止めへの対応：<Link href="/knowledge/smooth-resignation/" className="text-blue-600 hover:underline">円満退職の交渉術</Link></li>
            <li>封筒の書き方（応募書類の場合）：<Link href="/knowledge/rirekisho-envelope/" className="text-blue-600 hover:underline">履歴書の封筒の書き方</Link></li>
            <li>退職後に受け取る書類：<Link href="/knowledge/taishoku-shomeisho/" className="text-blue-600 hover:underline">退職証明書とは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月13日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 民法（第97条・第140条・第141条・第142条・第627条・第628条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-13</a></li>
            <li>e-Gov 法令API v2 郵便法（第44条〜第48条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000165?asof=2026-12-13" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000165?asof=2026-12-13</a></li>
            <li>日本郵便「国内の料金表（手紙・はがき）」：<a href="https://www.post.japanpost.jp/send/fee/kokunai/one_two.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/send/fee/kokunai/one_two.html</a></li>
            <li>日本郵便「国内の料金表（オプションサービス）」：<a href="https://www.post.japanpost.jp/send/fee/kokunai/option.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/send/fee/kokunai/option.html</a></li>
            <li>日本郵便「国内郵便料金等早見表・ゆうパック運賃等早見表（関東）」2026年10月1日現在（PDF）：<a href="https://www.post.japanpost.jp/send/domestic/charge/list/pdf/kanto.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/send/domestic/charge/list/pdf/kanto.pdf</a></li>
            <li>日本郵便「第一種郵便物 手紙・封書」：<a href="https://www.post.japanpost.jp/service/standard/one_size.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/standard/one_size.html</a></li>
            <li>日本郵便「特定記録」：<a href="https://www.post.japanpost.jp/service/fuka_service/tokutei_kiroku/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/tokutei_kiroku/index.html</a></li>
            <li>日本郵便「書留」：<a href="https://www.post.japanpost.jp/service/fuka_service/kakitome/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/kakitome/index.html</a></li>
            <li>日本郵便「配達証明」：<a href="https://www.post.japanpost.jp/service/fuka_service/haitatsu/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/haitatsu/index.html</a></li>
            <li>日本郵便「内容証明」：<a href="https://www.post.japanpost.jp/service/fuka_service/syomei/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/syomei/index.html</a></li>
            <li>日本郵便「内容証明 ご利用の条件等」：<a href="https://www.post.japanpost.jp/service/fuka_service/syomei/use.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/syomei/use.html</a></li>
            <li>日本郵便「JIS S5502:2010「封筒」に適合する封筒の条件」：<a href="https://www.post.japanpost.jp/service/create/guideline/jis_envelope.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/create/guideline/jis_envelope.html</a></li>
            <li>厚生労働省 スタートアップ労働条件 Q&amp;A「退職願を出した労働者がこれを撤回したいと言ってきた場合、撤回を認めなければならないのですか。」：<a href="https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q9.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.startup-roudou.mhlw.go.jp/qa/zigyonushi/kaiko/q9.html</a></li>
            <li>厚生労働省 確かめよう労働条件「退職、解雇、雇止めなど」：<a href="https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/study/roudousya_taisyoku.html</a></li>
            <li>富士フイルムビジネスイノベーション「w paper」：<a href="https://www.fujifilm.com/fb/ja/support/supply/paper/w-paper" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.fujifilm.com/fb/ja/support/supply/paper/w-paper</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの退職の伝え方【切り出し方・引き止め対応・引き継ぎ】", href: "/knowledge/resignation/" },
              { name: "依願退職とは｜辞職・合意退職の違いと撤回できる時期", href: "/knowledge/igan-taishoku/" },
              { name: "円満退職の交渉術", href: "/knowledge/smooth-resignation/" },
              { name: "履歴書の封筒の書き方｜角形2号の郵便料金", href: "/knowledge/rirekisho-envelope/" },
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
