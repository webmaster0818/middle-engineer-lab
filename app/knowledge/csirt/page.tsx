import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "CSIRTとは？役割・体制の5類型と、必要なスキルをJPCERT/CCの資料で解説【2026年】";
const DESCRIPTION =
  "CSIRT（シーサート）の意味と役割を、JPCERT/CCの公開資料で確認します。3つの活動、体制の5類型、SOC・PSIRTとの違い、必要なスキルに加え、国内665チームの加盟状況と最新のインシデント件数も整理しました。";
const URL = "/knowledge/csirt/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "role", label: "CSIRTの3つの活動" },
  { id: "type", label: "CSIRTの体制の5類型" },
  { id: "difference", label: "SOC・PSIRTとの違い" },
  { id: "number", label: "国内のCSIRTの数とインシデントの件数" },
  { id: "skill", label: "CSIRTに必要なスキル" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "CSIRTは何と読みますか？",
    a: "「シーサート」と読みます。Computer Security Incident Response Teamの略です。",
  },
  {
    q: "CSIRTとSOCの違いは何ですか？",
    a: "SOCは主に監視と検知、CSIRTは主に発生後の判断と対応・調整を担います。会社によっては、1つのチームが両方を担当します。",
  },
  {
    q: "中小企業にもCSIRTは必要ですか？",
    a: "専任の部署を置くことだけが方法ではありません。JPCERT/CCの資料は、すべての組織が同じ機能を備える必要はなく、組織の状況に応じた形があると説明しています。まず、連絡先と判断する人を決めることから始められます。",
  },
  {
    q: "CSIRTに未経験から転職できますか？",
    a: "求人の条件は会社によって異なります。インフラ運用や社内SEでの障害対応の経験は、CSIRTに求められる知識と重なるため、その経験を軸に応募先を探す方法があります。",
  },
];

export default function CsirtPage() {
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
          { name: "CSIRTとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">CSIRT（シーサート）とは？役割・体制の種類と必要なスキル</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】CSIRTとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>CSIRT（シーサート、Computer Security Incident Response Team）は、組織内の情報セキュリティ問題を専門に扱う、インシデント対応チームです（JPCERT/CCの説明）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・情報流出や不正侵入などが起きたときに、被害を小さく抑え、速やかな復旧につなげる役割を担います</li>
              <li>・専任の部署とは限りません。JPCERT/CCの資料では、兼務のチームを含む5つの形が示されています</li>
              <li>・日本シーサート協議会の会員一覧には665件が掲載され、2026年だけで58組織が加盟しました</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            JPCERT/CCの資料は、「インシデントの発生を完全に回避するための予防策はない」と明記しています。予防だけでは防ぎきれない前提で、起きた後の対応を決めておく体制がCSIRTです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            セキュリティ職への転職をお考えの方は、<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニア転職の進め方</Link>もあわせてご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "JPCERT/CC「CSIRTマテリアル」（2021年11月30日改訂）",
            "JPCERT/CC「四半期レポート」2026年度第2四半期",
            "日本シーサート協議会「会員一覧」・お知らせ（2026年12月23日確認、加盟数は当サイト集計）",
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

        <section id="role" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">CSIRTの3つの活動</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分類</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">活動の例</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">事後対応</td><td className="border border-slate-200 px-3 py-2">報告や検知をきっかけに動く</td><td className="border border-slate-200 px-3 py-2">インシデントの分析、現場での対応、関係者との調整、脆弱性への対応</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事前対応</td><td className="border border-slate-200 px-3 py-2">未然の防止と、発生時の被害の抑制に直接つながる</td><td className="border border-slate-200 px-3 py-2">脆弱性や脅威の情報提供、セキュリティ監査、ツールの設定と保守</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">品質の向上</td><td className="border border-slate-200 px-3 py-2">組織全体の底上げで、間接的に防止につなげる</td><td className="border border-slate-200 px-3 py-2">教育・訓練、リスク分析、コンサルティング</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JPCERT/CC「組織内CSIRTの理解」（CSIRTマテリアル、2021年11月30日改訂）をもとに当サイトが要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            事後対応は、発生の認知、被害拡大の防止、情報収集と分析、原因の究明、復旧、再発防止の順に進みます。技術的な作業だけでなく、顧客対応や広報対応との調整も含まれます。
          </p>
        </section>

        <section id="type" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">CSIRTの体制の5類型</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">類型</th><th className="border border-slate-200 px-3 py-2 text-left">特徴</th><th className="border border-slate-200 px-3 py-2 text-left">向いている場面・注意点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティチーム</td><td className="border border-slate-200 px-3 py-2">正式なCSIRTはなく、システム管理者などが職務の一部として対応する</td><td className="border border-slate-200 px-3 py-2">組織全体に及ぶインシデントへの対応が難しい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">分散型</td><td className="border border-slate-200 px-3 py-2">各部署の担当者を、兼務などでCSIRTのスタッフに任命する。責任者1人が調整する</td><td className="border border-slate-200 px-3 py-2">現場の事情を把握しやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">集中型</td><td className="border border-slate-200 px-3 py-2">主に専任のスタッフで構成し、すべてのインシデントに責任を持つ</td><td className="border border-slate-200 px-3 py-2">責任者は経営層への報告の義務を負う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">統合型</td><td className="border border-slate-200 px-3 py-2">分散型と集中型を合わせ、CSIRTが下位の組織を統括する</td><td className="border border-slate-200 px-3 py-2">既存の社員を最大限に活用する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">調整役</td><td className="border border-slate-200 px-3 py-2">組織の内外に対して、対応の調整や支援を行う</td><td className="border border-slate-200 px-3 py-2">広い範囲を対象とする組織</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JPCERT/CC 同資料「組織内CSIRTの形態の分類」をもとに当サイトが要約。「現場の事情を把握しやすい」は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票に「CSIRT」とあっても、専任で対応にあたる場合と、情報システム部門の業務と兼ねる場合があります。どの類型に近いかを面接で確認すると、仕事の内容を具体的に想像できます。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SOC・PSIRTとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">名称</th><th className="border border-slate-200 px-3 py-2 text-left">主な対象</th><th className="border border-slate-200 px-3 py-2 text-left">主な役割</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">CSIRT</td><td className="border border-slate-200 px-3 py-2">自社の情報システムと組織</td><td className="border border-slate-200 px-3 py-2">インシデント発生時の判断・対応・調整</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">SOC（Security Operation Center）</td><td className="border border-slate-200 px-3 py-2">ネットワークや機器の記録（ログ）</td><td className="border border-slate-200 px-3 py-2">監視と検知、異常の通知</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PSIRT（Product SIRT）</td><td className="border border-slate-200 px-3 py-2">自社が提供する製品やサービス</td><td className="border border-slate-200 px-3 py-2">製品の脆弱性の受付と対応</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">一般的な役割の違いを当サイトが整理したものです。会社によって、CSIRTがSOCの役割を兼ねる場合や、SOCを外部に委託する場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            JPCERT/CCの資料も、セキュリティ監視（SOC）を外部委託できるサービスの例として挙げています。監視を外部に任せても、事業を止めるかどうかといった判断は、社内のCSIRTと経営層に残ります。
          </p>
        </section>

        <section id="number" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国内のCSIRTの数とインシデントの件数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本シーサート協議会（2007年に任意団体として発足）の会員一覧には、2026年12月23日時点で665件が掲載されています。協議会のお知らせに載った2026年の加盟を月ごとに数えると、合計58組織でした。最も多かったのは5月の11組織です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、JPCERT/CCが2026年7〜9月に受けた報告では、インシデントの件数は8,755件でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-right">2026年7〜9月</th><th className="border border-slate-200 px-3 py-2 text-right">2026年4〜6月</th><th className="border border-slate-200 px-3 py-2 text-right">増減（当サイト算出）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">フィッシングサイト</td><td className="border border-slate-200 px-3 py-2 text-right">7,183件</td><td className="border border-slate-200 px-3 py-2 text-right">8,313件</td><td className="border border-slate-200 px-3 py-2 text-right">−1,130件</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Webサイト改ざん</td><td className="border border-slate-200 px-3 py-2 text-right">603件</td><td className="border border-slate-200 px-3 py-2 text-right">181件</td><td className="border border-slate-200 px-3 py-2 text-right">＋422件（約3.3倍）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スキャン</td><td className="border border-slate-200 px-3 py-2 text-right">264件</td><td className="border border-slate-200 px-3 py-2 text-right">190件</td><td className="border border-slate-200 px-3 py-2 text-right">＋74件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">マルウェアサイト</td><td className="border border-slate-200 px-3 py-2 text-right">31件</td><td className="border border-slate-200 px-3 py-2 text-right">21件</td><td className="border border-slate-200 px-3 py-2 text-right">＋10件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ランサムウェア</td><td className="border border-slate-200 px-3 py-2 text-right">6件</td><td className="border border-slate-200 px-3 py-2 text-right">8件</td><td className="border border-slate-200 px-3 py-2 text-right">−2件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">標的型攻撃</td><td className="border border-slate-200 px-3 py-2 text-right">4件</td><td className="border border-slate-200 px-3 py-2 text-right">8件</td><td className="border border-slate-200 px-3 py-2 text-right">−4件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他（制御システム関連、DoSを含む）</td><td className="border border-slate-200 px-3 py-2 text-right">664件</td><td className="border border-slate-200 px-3 py-2 text-right">584件</td><td className="border border-slate-200 px-3 py-2 text-right">＋80件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">8,755件</td><td className="border border-slate-200 px-3 py-2 text-right">9,305件</td><td className="border border-slate-200 px-3 py-2 text-right">−550件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JPCERT/CC「四半期レポート」2026年度第2四半期。JPCERT/CCに報告された件数で、国内の被害の総数ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            全体の件数は減りましたが、Webサイトの改ざんは約3.3倍に増えています。Webサイトを運営する会社では、改ざんに気付く仕組みと、公開を止める判断の手順を決めておく必要性が高まっています。
          </p>
        </section>

        <section id="skill" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">CSIRTに必要なスキル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JPCERT/CCの資料は、担当者に必要な技術の知識として、次のような項目を挙げています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>セキュリティの基本原則、脆弱性と攻撃手法の理解</li>
            <li>ネットワーク（IP、TCP、HTTPSなど）と機器（ルーター、ファイアウォール、IDS/IPSなど）</li>
            <li>ホストやシステムの運用と管理</li>
            <li>暗号技術、プログラミング</li>
            <li>インシデントが組織にもたらすリスクの理解</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            項目の多くは、インフラの運用や開発の経験と重なります。ネットワークやサーバーの障害対応を担当してきた方は、「発生の認知から復旧、再発防止まで」の経験を、そのまま対応力として説明できます。関係部署への連絡や、経営層への報告の経験も評価の材料になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            知識を示す資格としては、<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士</Link>や<Link href="/cert/cissp/" className="text-blue-600 hover:underline">CISSP</Link>があります。応募先を探す際は、IPAのリストを集計した<Link href="/knowledge/security-companies/" className="text-blue-600 hover:underline">セキュリティ会社の一覧の見方</Link>が参考になります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>JPCERT/CC「CSIRTマテリアル」：<a href="https://www.jpcert.or.jp/csirt_material/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jpcert.or.jp/csirt_material/</a></li>
            <li>同「組織内CSIRTの理解」（PDF）：<a href="https://www.jpcert.or.jp/csirt_material/files/01_conceptofcsirt_20211130.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jpcert.or.jp/csirt_material/files/01_conceptofcsirt_20211130.pdf</a></li>
            <li>同「経営リスクと情報セキュリティ」（PDF）：<a href="https://www.jpcert.or.jp/csirt_material/files/csirt_for_management_layer_20211130.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jpcert.or.jp/csirt_material/files/csirt_for_management_layer_20211130.pdf</a></li>
            <li>JPCERT/CC「四半期レポート」2026年度第2四半期（PDF）：<a href="https://www.jpcert.or.jp/qr/2026/QR_FY2026-Q2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jpcert.or.jp/qr/2026/QR_FY2026-Q2.pdf</a></li>
            <li>日本シーサート協議会：<a href="https://www.nca.gr.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nca.gr.jp/</a></li>
            <li>日本シーサート協議会 会員一覧：<a href="https://portal.nca.jp/M10/corporate_list" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://portal.nca.jp/M10/corporate_list</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "セキュリティエンジニア転職の進め方", href: "/skill/security/" },
              { name: "セキュリティ会社の一覧の見方", href: "/knowledge/security-companies/" },
              { name: "ホワイトハッカーとは", href: "/knowledge/white-hacker/" },
              { name: "SQLインジェクションとは", href: "/knowledge/sql-injection/" },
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
