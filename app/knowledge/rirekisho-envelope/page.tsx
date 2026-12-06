import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "履歴書の封筒の書き方｜表面・裏面の記入例と角形2号の郵便料金・重さ早見表【2026年】";
const DESCRIPTION =
  "履歴書を郵送する封筒の書き方を、ハローワークの「応募書類の作り方」と日本郵便の料金表で確認しました。A4を折らずに入れる角形2号は定形外郵便物（規格内）で50g以内140円です。表面・裏面の書き方と、書類の枚数別の重さ・料金の早見表を掲載しています。";
const URL = "/knowledge/rirekisho-envelope/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "basis", label: "封筒の書き方の根拠（公的な案内の範囲）" },
  { id: "size", label: "封筒の大きさ：角形2号と長形3号" },
  { id: "front", label: "表面の書き方（宛名・応募書類在中）" },
  { id: "back", label: "裏面の書き方と封の仕方" },
  { id: "order", label: "書類を入れる順番" },
  { id: "fee", label: "郵便料金とオプションの比較（日本郵便）" },
  { id: "weight", label: "書類の枚数別の重さと料金の早見表（当サイト計算）" },
  { id: "related", label: "履歴書・職務経歴書の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "履歴書を入れる封筒は、角形2号と長形3号のどちらがよいですか？",
    a: "ハローワークインターネットサービスで公開されている「応募書類の作り方」では、白または薄茶色の角形2号に書類を折らずに入れる方法と、長形3号に三つ折りにして入れる方法が示され、採用担当者が扱いやすいことから、できれば折らない方法をとるよう案内されています。日本郵便が掲載しているJIS S 5502の寸法では、角形2号は240×332mm、長形3号は120×235mmです。",
  },
  {
    q: "角形2号の封筒で履歴書を送ると、切手はいくら必要ですか？",
    a: "角形2号（240×332mm）は日本郵便の定形郵便物の大きさ（長さ14〜23.5cm・幅9〜12cm）を超えるため、定形外郵便物（規格内）になります。料金は50g以内140円、100g以内180円です（2026年12月6日に日本郵便の料金表で確認）。当サイトの計算では、送付状・履歴書（A4で2枚分）・職務経歴書3枚をコピー用紙（坪量64g/㎡）で印刷した場合、紙の重さは約24gで、封筒を加えても50g以内に収まる目安です。クリアファイルを入れる場合や紙が厚い場合は重くなるため、郵便局の窓口で量ってもらうと確実です。",
  },
  {
    q: "宛名の「御中」と「様」はどう使い分けますか？",
    a: "ハローワークの資料では、採用担当者名が分かる場合は「○○部□□課 △△様」と省略せずに書き、担当者名が分からない場合は「採用ご担当者様」と書く例が示されています。送付状の宛先については、担当者名が分からない場合に所属部署の右に「御中」と書く方法も示されています。「御中」と「様」を重ねて書く例は資料にありません。なお、宛名の敬称に法令などの公的な基準はなく、一般的なビジネス文書の慣行です。",
  },
  {
    q: "「応募書類在中」は必ず赤で書く必要がありますか？",
    a: "ハローワークの「応募書類の作り方」では、封筒の表面左側に「応募書類在中」と朱書きするよう案内されています。法令で定められたものではありませんが、他の郵便物と区別してもらうための一般的な方法です。市販の封筒にあらかじめ印刷されているものを使う方法もあります。",
  },
  {
    q: "履歴書は簡易書留や速達で送ったほうがよいですか？",
    a: "応募先から指定がなければ、通常の定形外郵便物で差し支えないと当サイトでは考えています。差し出した記録を残したい場合は特定記録（基本料金に210円加算、郵便受箱に配達、損害賠償なし）、配達の記録と5万円までの賠償が必要な場合は簡易書留（350円加算）が選べます。締め切りが近い場合は速達（250gまで300円加算）があります。料金はいずれも2026年12月6日に日本郵便の公式ページで確認した額です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 当サイト算出（calc.py の実行結果）。紙：坪量64g/㎡、封筒：角形2号の表裏2面分（フラップ・のりしろを除く）
const weightRows: { label: string; sheets: string; paper: string; env85: string; env100: string; fee: string }[] = [
  { label: "送付状1枚＋履歴書（A4で2枚分）＋職務経歴書1枚", sheets: "4枚", paper: "16.0", env85: "29.5", env100: "31.9", fee: "50g以内：140円" },
  { label: "送付状1枚＋履歴書（A4で2枚分）＋職務経歴書2枚", sheets: "5枚", paper: "20.0", env85: "33.5", env100: "35.9", fee: "50g以内：140円" },
  { label: "送付状1枚＋履歴書（A4で2枚分）＋職務経歴書3枚", sheets: "6枚", paper: "24.0", env85: "37.5", env100: "39.9", fee: "50g以内：140円" },
  { label: "送付状1枚＋履歴書（A4で2枚分）＋職務経歴書4枚", sheets: "7枚", paper: "27.9", env85: "41.5", env100: "43.9", fee: "50g以内：140円" },
  { label: "送付状1枚＋履歴書（A4で2枚分）＋職務経歴書5枚", sheets: "8枚", paper: "31.9", env85: "45.5", env100: "47.9", fee: "50g以内：140円（50gに近い）" },
  { label: "送付状1枚＋履歴書（A4で2枚分）＋職務経歴書8枚", sheets: "11枚", paper: "43.9", env85: "57.5", env100: "59.8", fee: "100g以内：180円" },
];

export default function RirekishoEnvelopePage() {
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
          { name: "履歴書の封筒の書き方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          履歴書の封筒の書き方｜表面・裏面の記入例と角形2号の郵便料金・重さ早見表
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月6日 | 公式資料の確認日: 2026年12月6日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】履歴書を郵送する封筒の書き方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>白または薄茶色の角形2号（240×332mm）に書類を折らずに入れ、表面に応募先の郵便番号・住所・会社名（正式名称）・部署・担当者名を書き、左側に「応募書類在中」と朱書きします。裏面には自分の郵便番号・住所・氏名を書き、のりで封をして「〆」印を付けます。これはハローワークの「応募書類の作り方」に示された方法です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・宛名：担当者名が分かれば「○○部□□課 △△様」、分からなければ「採用ご担当者様」と書きます（ハローワーク・青森労働局の資料の例）</li>
              <li>・料金：角形2号は定形郵便物の大きさを超えるため定形外郵便物（規格内）になり、50g以内140円・100g以内180円です（日本郵便、2026年12月6日確認）</li>
              <li>・重さ：当サイトの計算では、送付状・履歴書（A4で2枚分）・職務経歴書3枚の場合は約38〜40g（封筒のフラップを除く目安）で、50g以内に収まります。クリアファイルを入れる場合は窓口で量ると確実です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          応募書類を郵送するときは、封筒の大きさ、宛名の書き方、郵便料金の3点で迷うことが多いと当サイトでは考えています。本記事では、厚生労働省のハローワークインターネットサービスで公開されている「応募書類の作り方」、青森労働局の送付状の案内、日本郵便の料金表とJIS S 5502（封筒）の寸法を確認し、封筒の書き方と料金をまとめました。あわせて、書類の枚数ごとの重さを紙の坪量から当サイトで計算し、料金区分に当てはめた早見表を掲載しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          履歴書そのものの様式（厚生労働省履歴書様式例）や各欄の書き方は、<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>でご説明しています。本記事は、書き終えた書類を封筒に入れて送る手順に絞っています。
        </p>

        <DataNote
          surveyedAt="2026年12月6日"
          sources={[
            "厚生労働省 ハローワークインターネットサービス「応募書類の作り方」",
            "青森労働局「応募書類の送付状の書き方」",
            "日本郵便 第一種郵便物（手紙・封書）・国内の料金表",
            "日本郵便 JIS S5502:2010「封筒」に適合する封筒の条件",
            "日本郵便 特定記録・書留・速達・レターパック",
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

        <section id="basis" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">封筒の書き方の根拠（公的な案内の範囲）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            応募書類の封筒の書き方を定めた法令や規格は、当サイトの確認範囲ではありません。本記事では、公的機関が求職者向けに案内している資料を根拠にしています。郵便の大きさ・重さ・料金は日本郵便の定めによるもので、守らないと料金不足などで返送される可能性があります。一方、宛名の敬称や朱書きは一般的なビジネス文書の慣行で、応募先の評価にどの程度影響するかを示した公的な調査はありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>根拠の種類</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>封筒の大きさ（定形・定形外）と料金</td><td className={td}>日本郵便の定め</td><td className={td}>日本郵便 第一種郵便物・国内の料金表</td></tr>
                <tr><td className={td}>角形2号・長形3号の寸法</td><td className={td}>JIS S 5502（日本郵便のページに掲載された寸法表）</td><td className={td}>日本郵便 JIS S5502:2010「封筒」に適合する封筒の条件</td></tr>
                <tr><td className={td}>封筒の種類、入れる順番、「応募書類在中」の朱書き、封の仕方</td><td className={td}>ハローワークの求職者向け案内</td><td className={td}>厚生労働省 ハローワークインターネットサービス「応募書類の作り方」</td></tr>
                <tr><td className={td}>宛名（正式名称・担当者名・「採用ご担当者様」）</td><td className={td}>労働局の求職者向け案内</td><td className={td}>青森労働局「応募書類の送付状の書き方」</td></tr>
                <tr><td className={td}>書類の重さ</td><td className={td}>紙の坪量（メーカー公表値）からの当サイト計算</td><td className={td}>富士フイルムビジネスイノベーション w paper 仕様</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">封筒の大きさ：角形2号と長形3号</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省履歴書様式例は、A4版（2ページ）とA3版（1ページ）のPDFが公開されています。当サイトで両方のPDFのページサイズを確認したところ、A4版は595×842ポイント（A4）、A3版は1,191×842ポイント（A3）でした。A3版を二つ折りにするとA4の大きさになるため、どちらの版で作成しても、折らずに入れるには A4 が入る封筒が必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの「応募書類の作り方」では、採用担当者からみると折られていない書類のほうが取り扱いやすく好印象なので、できれば角形2号に折らずに入れるよう案内されています。長形3号に三つ折りで入れる方法も示されており、市販の履歴書用紙に付属している場合があるとされています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>角形2号</th>
                  <th className={th}>長形3号</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>寸法（JIS S 5502）</td><td className={td}>240×332mm</td><td className={td}>120×235mm</td></tr>
                <tr><td className={td}>A4書類の入れ方</td><td className={td}>折らずに入れる</td><td className={td}>三つ折りにして入れる</td></tr>
                <tr><td className={td}>定形郵便物の条件（長さ14〜23.5cm・幅9〜12cm・厚さ1cm・50gまで）</td><td className={td}>長さ・幅とも超えるため対象外</td><td className={td}>長さ23.5cm・幅12cmで条件の上限ちょうど。厚さ1cm・50g以内なら定形</td></tr>
                <tr><td className={td}>定形外郵便物（規格内）の条件（長辺34cm・短辺25cm・厚さ3cm・1kg以内）</td><td className={td}>長辺33.2cm・短辺24cmで規格内</td><td className={td}>（定形の条件を満たす場合は定形）</td></tr>
                <tr><td className={td}>50g以内の料金</td><td className={td}>140円（定形外・規格内）</td><td className={td}>110円（定形）</td></tr>
                <tr><td className={td}>ハローワークの案内</td><td className={td}>できればこちら（折らない方法）</td><td className={td}>折る方法として掲載</td></tr>
                <tr><td className={td}>JIS S 5502のクラフト紙の坪量</td><td className={td}>70・85・100・120g/㎡</td><td className={td}>50・60・70・85g/㎡</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">判定は、日本郵便の定形郵便物・定形外郵便物の条件とJIS S 5502の寸法を当サイトで照らし合わせたものです。市販の封筒は製品によって寸法が異なる場合があるため、包装の表示もご確認ください。</p>
        </section>

        <section id="front" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">表面の書き方（宛名・応募書類在中）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの「応募書類の作り方」の記入例は、縦長の封筒に縦書きで書かれています。青森労働局の資料では、郵便番号・住所・あて名を正確に書くこと、「（株）」「（有）」と省略せずに「株式会社」「有限会社」と正式名称で書くことが案内されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>書く内容</th>
                  <th className={th}>書き方</th>
                  <th className={th}>根拠</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>郵便番号</td><td className={td}>応募先の郵便番号。郵便番号枠がある封筒は枠に書きます</td><td className={td}>青森労働局（郵便番号・住所・あて名を正確に）</td></tr>
                <tr><td className={td}>住所</td><td className={td}>都道府県から建物名まで省略せずに書きます。ハローワークの記入例は縦書きで、右側に住所を書いています</td><td className={td}>ハローワーク「応募書類の作り方」記入例</td></tr>
                <tr><td className={td}>会社名</td><td className={td}>「株式会社」「有限会社」を省略しない正式名称</td><td className={td}>青森労働局</td></tr>
                <tr><td className={td}>部署・担当者名</td><td className={td}>担当者名が分かる場合：「○○部□□課 △△様」と省略せずに書きます<br />担当者名が分からない場合：「◇◇株式会社 採用ご担当者様」</td><td className={td}>青森労働局</td></tr>
                <tr><td className={td}>応募書類在中</td><td className={td}>表面の左側に朱書き（赤字）</td><td className={td}>ハローワーク「応募書類の作り方」・青森労働局</td></tr>
                <tr><td className={td}>切手</td><td className={td}>料金が不足しないよう確認し、不明な場合は郵便局の窓口から差し出します</td><td className={td}>ハローワーク「応募書類の作り方」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            「御中」は会社や部署など組織あての敬称、「様」は個人あての敬称として使われるのが一般的です。ハローワークの資料では、送付状の宛先について、担当者名が分からない場合に所属部署の右に「御中」と書く方法と、「採用ご担当者様」と書く方法の両方が示されています。封筒でもどちらかに統一し、「人事部御中 採用ご担当者様」のように重ねないのが一般的な慣行です。公的な基準がある事項ではないため、応募先から宛名の指定がある場合はそれに従ってください。
          </p>
        </section>

        <section id="back" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">裏面の書き方と封の仕方</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>裏面には差出人である自分の郵便番号・住所・氏名を書きます（青森労働局）。ハローワークの記入例では、裏面に提出日（年月日）も書かれています</li>
            <li>封はのり付けし、「〆」印を付けます。ハローワークの資料では「×」（バツ）でないことに注意するよう書かれています</li>
            <li>セロハンテープ止めやホチキス止めは「厳禁」とされています（ハローワーク「応募書類の作り方」）</li>
            <li>提出日は、送付状・履歴書・職務経歴書とそろえ、郵送の場合は投函日を書くよう案内されています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            応募書類を持参する場合も、採用担当者以外の人が受け取ることがあるため、郵送の場合に準じて表と裏に必要な記載をする（応募先の住所を除く。切手と封は不要）とされています。
          </p>
        </section>

        <section id="order" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書類を入れる順番</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハローワークの「応募書類の作り方」では、上から「送付状」「ハローワーク紹介状」「履歴書」「職務経歴書」の順に並べて封筒に入れるよう案内されています。ハローワークの紹介を受けていない応募（求人サイトや企業への直接応募）では紹介状がないため、送付状・履歴書・職務経歴書の順になります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>書類が崩れないよう、ゼムクリップでとめるか、透明のクリアファイルに入れる方法が示されています</li>
            <li>送付状は、A4縦の白無地の紙1枚にパソコンで横書きで作成するのが一般的で、手書きでも差し支えないとされています</li>
            <li>エンジニアの場合、職務経歴書に加えてスキルシートやポートフォリオの資料を同封することがあります。枚数が増えると重さの区分が変わるため、次の早見表で確認してください</li>
          </ul>
        </section>

        <section id="fee" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">郵便料金とオプションの比較（日本郵便）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月6日に日本郵便の公式ページで確認した料金です。特定記録・簡易書留・速達は基本料金に加算する額です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>重さ</th>
                  <th className={thr}>定形郵便物</th>
                  <th className={thr}>定形外（規格内）</th>
                  <th className={thr}>定形外（規格外）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>50g以内</td><td className={tdr}>110円</td><td className={tdr}>140円</td><td className={tdr}>260円</td></tr>
                <tr><td className={td}>100g以内</td><td className={tdr}>－</td><td className={tdr}>180円</td><td className={tdr}>290円</td></tr>
                <tr><td className={td}>150g以内</td><td className={tdr}>－</td><td className={tdr}>270円</td><td className={tdr}>390円</td></tr>
                <tr><td className={td}>250g以内</td><td className={tdr}>－</td><td className={tdr}>320円</td><td className={tdr}>450円</td></tr>
                <tr><td className={td}>500g以内</td><td className={tdr}>－</td><td className={tdr}>510円</td><td className={tdr}>660円</td></tr>
                <tr><td className={td}>1kg以内</td><td className={tdr}>－</td><td className={tdr}>750円</td><td className={tdr}>920円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">定形郵便物は長さ14〜23.5cm・幅9〜12cm・厚さ1cm・重さ50gまで。定形外の規格内は長辺34cm・短辺25cm・厚さ3cm・重さ1kg以内。出典：日本郵便「国内の料金表（手紙・はがき）」。</p>

          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>送り方</th>
                  <th className={th}>料金</th>
                  <th className={th}>配達方法・記録</th>
                  <th className={th}>損害賠償</th>
                  <th className={thr}>角形2号・50g以内の合計（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>定形外郵便物（規格内）</td><td className={td}>50g以内140円</td><td className={td}>郵便受箱に配達。記録なし</td><td className={td}>なし</td><td className={tdr}>140円</td></tr>
                <tr><td className={td}>特定記録</td><td className={td}>＋210円</td><td className={td}>引受けを記録し受領証を渡す。郵便受箱に配達（受領印・署名なし）。配達状況をインターネットで確認できる</td><td className={td}>行わない</td><td className={tdr}>350円</td></tr>
                <tr><td className={td}>簡易書留</td><td className={td}>＋350円</td><td className={td}>引受けと配達を記録</td><td className={td}>原則5万円までの実損額</td><td className={tdr}>490円</td></tr>
                <tr><td className={td}>速達</td><td className={td}>250gまで＋300円</td><td className={td}>縦長の郵便物は表面の右上部に赤い線を表示</td><td className={td}>－</td><td className={tdr}>440円</td></tr>
                <tr><td className={td}>レターパックライト</td><td className={td}>全国一律430円</td><td className={td}>郵便受けに配達。追跡できる</td><td className={td}>行わない</td><td className={tdr}>430円（専用封筒）</td></tr>
                <tr><td className={td}>レターパックプラス</td><td className={td}>全国一律600円</td><td className={td}>対面で配達し受領印または署名。追跡できる</td><td className={td}>行わない</td><td className={tdr}>600円（専用封筒）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：日本郵便「特定記録」「書留」「速達」「レターパック」の各ページ。レターパックはA4ファイルサイズ（34×24.8cm）・4kgまで。合計は当サイトが基本料金と加算額を足したものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ハローワークの資料には、郵便料金の不足は応募先企業の印象を大きく悪くするため、不明な場合は郵便局の窓口から差し出すよう書かれています。どの送り方が適切かについての公的な基準はありません。当サイトでは、応募先の指定がなければ定形外郵便物で足り、差し出した記録を残したい場合に特定記録を検討する方法をおすすめしています。
          </p>
        </section>

        <section id="weight" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">書類の枚数別の重さと料金の早見表（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            紙の重さは「面積（㎡）×坪量（g/㎡）」で計算できます。A4（210×297mm）1枚の面積は0.06237㎡です。富士フイルムビジネスイノベーションのコピー用紙「w paper」の公表値は坪量64g/㎡のため、A4 1枚は0.06237×64＝約3.99gです。封筒は、JIS S 5502で角形2号のクラフト紙の坪量として示されている85g/㎡と100g/㎡の2通りで、表裏2面分（0.24×0.332×2＝0.15936㎡）の重さを計算しました（85g/㎡で約13.5g、100g/㎡で約15.9g）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>同封する書類</th>
                  <th className={thr}>A4換算の枚数</th>
                  <th className={thr}>紙の重さ（g）</th>
                  <th className={thr}>封筒85g/㎡の合計（g）</th>
                  <th className={thr}>封筒100g/㎡の合計（g）</th>
                  <th className={th}>料金区分（定形外・規格内）</th>
                </tr>
              </thead>
              <tbody>
                {weightRows.map((r) => (
                  <tr key={r.sheets}>
                    <td className={td}>{r.label}</td>
                    <td className={tdr}>{r.sheets}</td>
                    <td className={tdr}>{r.paper}</td>
                    <td className={tdr}>{r.env85}</td>
                    <td className={tdr}>{r.env100}</td>
                    <td className={td}>{r.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">計算方法：紙の重さ＝A4換算の枚数×0.06237㎡×64g/㎡、合計＝紙の重さ＋封筒の表裏2面分の重さ。履歴書は厚生労働省履歴書様式例のA4版2ページ（A3版1枚でも面積は同じ）として数えています。封筒のフラップ・のりしろ、クリアファイル、クリップの重さは含んでいないため、実際の重さはこれより重くなります。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">計算に使ったプログラムと実行結果</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`A4 = 0.210 * 0.297          # m2
PAPER = 64                  # g/m2（富士フイルム w paper の公表値）
KAKU2 = 0.240 * 0.332 * 2   # 角形2号の表裏2面分の面積（フラップ・のりしろを除く）
def fee(g):
    for lim, yen in [(50,140),(100,180),(150,270),(250,320),(500,510),(1000,750)]:
        if g <= lim: return lim, yen
print(f"A4 1枚: {A4:.5f} m2 x {PAPER} = {A4*PAPER:.2f} g")
for env_gsm in (85, 100):
    print(f"角2 本体2面 {env_gsm}g/m2: {KAKU2*env_gsm:.1f} g")
for n in (1, 2, 3, 4, 5, 8):
    sheets = 1 + 2 + n
    paper = sheets * A4 * PAPER
    for env_gsm in (85, 100):
        tot = paper + KAKU2 * env_gsm
        print(n, sheets, f"{paper:.1f}", env_gsm, f"{tot:.1f}", fee(tot))`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-2">実行結果（2026年12月6日、当サイト実行）：</p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6"><code>{`A4 1枚: 0.06237 m2 x 64 = 3.99 g
角2 本体2面 85g/m2: 13.5 g
角2 本体2面 100g/m2: 15.9 g
1 4 16.0 85 29.5 (50, 140)
1 4 16.0 100 31.9 (50, 140)
2 5 20.0 85 33.5 (50, 140)
2 5 20.0 100 35.9 (50, 140)
3 6 24.0 85 37.5 (50, 140)
3 6 24.0 100 39.9 (50, 140)
4 7 27.9 85 41.5 (50, 140)
4 7 27.9 100 43.9 (50, 140)
5 8 31.9 85 45.5 (50, 140)
5 8 31.9 100 47.9 (50, 140)
8 11 43.9 85 57.5 (100, 180)
8 11 43.9 100 59.8 (100, 180)`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出力の並びは、職務経歴書の枚数、A4換算の枚数（送付状1枚＋履歴書2枚分＋職務経歴書）、紙の重さ、封筒の坪量、合計の重さ、料金区分（上限g・円）です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">計算結果から分かること</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>坪量64g/㎡の紙なら、職務経歴書が3枚程度までは封筒を含めても40g前後で、50g以内（140円）に収まる目安です</li>
            <li>職務経歴書が5枚になると計算値で45〜48gとなり、フラップやクリアファイルを加えると50gを超える可能性があります。この場合は100g以内の180円分の切手を貼るか、窓口で量ってもらうと確実です</li>
            <li>市販の履歴書用紙や上質紙はコピー用紙より坪量が大きい場合があります。重さは坪量に比例するため、包装に表示された坪量を上の式に当てはめて計算できます</li>
          </ul>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">履歴書・職務経歴書の詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>履歴書の様式と各欄の書き方：<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート｜厚生労働省様式例の欄と書き方</Link></li>
            <li>同封する職務経歴書の作り方：<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">エンジニアの職務経歴書の書き方</Link></li>
            <li>スキルシートを同封する場合：<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link></li>
            <li>送付状や履歴書に書く志望動機：<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link></li>
            <li>自己PR欄の書き方：<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方・例文</Link></li>
            <li>ハローワークの紹介を受けて応募する場合：<Link href="/knowledge/hello-work/" className="text-blue-600 hover:underline">ハローワークのIT転職での使い方</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月6日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省 ハローワークインターネットサービス「応募書類の作り方」（PDF）：<a href="https://www.hellowork.mhlw.go.jp/doc/oubosyorui_pamphlet.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/oubosyorui_pamphlet.pdf</a></li>
            <li>青森労働局「応募書類の送付状の書き方」（PDF）：<a href="https://jsite.mhlw.go.jp/aomori-roudoukyoku/content/contents/002105366.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/aomori-roudoukyoku/content/contents/002105366.pdf</a></li>
            <li>厚生労働省「厚生労働省履歴書様式例」PDF（A4版）：<a href="https://www.mhlw.go.jp/content/11600000/05.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/05.pdf</a></li>
            <li>厚生労働省「厚生労働省履歴書様式例」PDF（A3版）：<a href="https://www.mhlw.go.jp/content/11600000/06.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/06.pdf</a></li>
            <li>日本郵便「第一種郵便物 手紙・封書」：<a href="https://www.post.japanpost.jp/service/standard/one_size.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/standard/one_size.html</a></li>
            <li>日本郵便「国内の料金表（手紙・はがき）」：<a href="https://www.post.japanpost.jp/send/fee/kokunai/one_two.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/send/fee/kokunai/one_two.html</a></li>
            <li>日本郵便「JIS S5502:2010「封筒」に適合する封筒の条件」：<a href="https://www.post.japanpost.jp/service/create/guideline/jis_envelope.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/create/guideline/jis_envelope.html</a></li>
            <li>日本郵便「特定記録」：<a href="https://www.post.japanpost.jp/service/fuka_service/tokutei_kiroku/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/tokutei_kiroku/index.html</a></li>
            <li>日本郵便「書留」：<a href="https://www.post.japanpost.jp/service/fuka_service/kakitome/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/kakitome/index.html</a></li>
            <li>日本郵便「速達」：<a href="https://www.post.japanpost.jp/service/fuka_service/sokutatsu/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/fuka_service/sokutatsu/index.html</a></li>
            <li>日本郵便「レターパック」：<a href="https://www.post.japanpost.jp/service/letterpack/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.post.japanpost.jp/service/letterpack/index.html</a></li>
            <li>富士フイルムビジネスイノベーション「w paper」：<a href="https://www.fujifilm.com/fb/ja/support/supply/paper/w-paper" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.fujifilm.com/fb/ja/support/supply/paper/w-paper</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの履歴書テンプレート", href: "/knowledge/rirekisho-template/" },
              { name: "エンジニアの職務経歴書の書き方", href: "/knowledge/resume/" },
              { name: "志望動機の作り方", href: "/knowledge/motivation-letter/" },
              { name: "スキルシートの書き方", href: "/knowledge/skill-sheet/" },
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
