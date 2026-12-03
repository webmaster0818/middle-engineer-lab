import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "システム監査とは｜経産省の基準の定義と構成、情報セキュリティ監査・J-SOX・ISMSとの違い【2026年】";
const DESCRIPTION =
  "システム監査とは何かを、経済産業省「システム監査基準」（令和5年改訂）の定義文から説明します。12の基準とシステム管理基準71項目の構成、情報セキュリティ監査・J-SOX・ISMS審査との比較表、システム監査企業台帳60者とIPA試験17回分の推移を当サイトで集計しました。";
const URL = "/knowledge/system-audit/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "システム監査の定義（システム監査基準）" },
  { id: "standards", label: "システム監査基準の12の基準と倫理の4原則" },
  { id: "kanri", label: "システム管理基準の構成（当サイト集計）" },
  { id: "compare", label: "情報セキュリティ監査・J-SOX・ISMS審査との違い" },
  { id: "jsox", label: "内部統制報告制度の「ITへの対応」" },
  { id: "who", label: "誰がシステム監査を行うか（システム監査企業台帳の集計）" },
  { id: "exam", label: "システム監査技術者試験の推移（当サイト集計）" },
  { id: "career", label: "SEの経験とシステム監査の関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2 align-top";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const auditStandards = [
  { group: "［1］システム監査の属性に係る基準", items: ["基準1 システム監査に係る権限と責任等の明確化", "基準2 専門的能力の保持と向上", "基準3 システム監査に対するニーズの把握と品質の確保", "基準4 監査の独立性と客観性の保持", "基準5 監査の能力及び正当な注意と秘密の保持"] },
  { group: "［2］システム監査の実施に係る基準", items: ["基準6 監査計画の策定", "基準7 監査計画の種類", "基準8 監査証拠の入手と評価", "基準9 監査調書の作成と保管", "基準10 監査の結論の形成"] },
  { group: "［3］システム監査の報告に係る基準", items: ["基準11 監査報告書の作成と報告", "基準12 改善提案（及び改善計画）のフォローアップ"] },
];

const kanriRows = [
  { part: "Ⅰ. ITガバナンス編", chapter: "1. ITガバナンスの実践", n: 4 },
  { part: "Ⅰ. ITガバナンス編", chapter: "2. ITガバナンス実践に必要な要件", n: 5 },
  { part: "Ⅱ. ITマネジメント編", chapter: "1. 推進・管理体制", n: 6 },
  { part: "Ⅱ. ITマネジメント編", chapter: "2. プロジェクト管理", n: 11 },
  { part: "Ⅱ. ITマネジメント編", chapter: "3. 企画プロセス", n: 6 },
  { part: "Ⅱ. ITマネジメント編", chapter: "4. 開発プロセス", n: 6 },
  { part: "Ⅱ. ITマネジメント編", chapter: "5. 運用プロセス", n: 8 },
  { part: "Ⅱ. ITマネジメント編", chapter: "6. 保守プロセス", n: 6 },
  { part: "Ⅱ. ITマネジメント編", chapter: "7. 廃棄プロセス", n: 3 },
  { part: "Ⅱ. ITマネジメント編", chapter: "8. 外部サービス管理", n: 5 },
  { part: "Ⅱ. ITマネジメント編", chapter: "9. 事業継続管理", n: 5 },
  { part: "Ⅱ. ITマネジメント編", chapter: "10. 人的資源管理", n: 6 },
];

const examRows = [
  { y: "平成21年度春期", apply: 5313, take: 3271, pass: 455, rate: "13.9" },
  { y: "平成22年度春期", apply: 5415, take: 3534, pass: 506, rate: "14.3" },
  { y: "平成23年度特別", apply: 4990, take: 3278, pass: 475, rate: "14.5" },
  { y: "平成24年度春期", apply: 4705, take: 3216, pass: 468, rate: "14.6" },
  { y: "平成25年度春期", apply: 4459, take: 3053, pass: 431, rate: "14.1" },
  { y: "平成26年度春期", apply: 4087, take: 2733, pass: 361, rate: "13.2" },
  { y: "平成27年度春期", apply: 4012, take: 2740, pass: 388, rate: "14.2" },
  { y: "平成28年度春期", apply: 3635, take: 2524, pass: 360, rate: "14.3" },
  { y: "平成29年度春期", apply: 4151, take: 2862, pass: 433, rate: "15.1" },
  { y: "平成30年度春期", apply: 4253, take: 2841, pass: 408, rate: "14.4" },
  { y: "平成31年度春期", apply: 4175, take: 2879, pass: 421, rate: "14.6" },
  { y: "令和2年度10月", apply: 2350, take: 1702, pass: 260, rate: "15.3" },
  { y: "令和3年度秋期", apply: 2552, take: 1877, pass: 301, rate: "16.0" },
  { y: "令和4年度秋期", apply: 2792, take: 1972, pass: 313, rate: "15.9" },
  { y: "令和5年度秋期", apply: 2851, take: 2039, pass: 335, rate: "16.4" },
  { y: "令和6年度秋期", apply: 3118, take: 2278, pass: 381, rate: "16.7" },
  { y: "令和7年度秋期", apply: 3183, take: 2245, pass: 362, rate: "16.1" },
];

const faqs = [
  {
    q: "システム監査とは何ですか？",
    a: "経済産業省「システム監査基準」（令和5年4月26日改訂）では、システム監査を「専門性と客観性を備えた監査人が、一定の基準に基づいてITシステムの利活用に係る検証・評価を行い、監査結果の利用者にこれらのガバナンス、マネジメント、コントロールの適切性等に対する保証を与える、又は改善のための助言を行う監査」と定義しています。ここでいう「ITシステム」は、IT、情報システム、データ・情報をまとめた概念です。",
  },
  {
    q: "システム監査と内部監査の違いは何ですか？",
    a: "対立する概念ではありません。システム監査基準は、監査人に「会社法上の監査役（会）等とその補助使用人、内部監査人、組織体からの依頼により監査を行う組織体の外部の第三者」が含まれると説明しています。内部監査部門がITシステムを対象に行う監査も、システム監査基準の適用対象です。",
  },
  {
    q: "システム監査と情報セキュリティ監査はどう違いますか？",
    a: "システム監査はITシステムの利活用全般（ガバナンス、マネジメント、コントロール）を対象とし、判断の尺度として「システム管理基準」を使うことが望ましいとされています。情報セキュリティ監査は、情報セキュリティに係るリスクのマネジメントを対象とする監査です。システム監査基準は、情報セキュリティの監査に際しては「システム管理基準」とともに「情報セキュリティ管理基準」も参照することが望ましいとしています。",
  },
  {
    q: "システム監査は法律で義務付けられていますか？",
    a: "当サイトが確認した経済産業省のシステム監査基準は、監査を実施する際に適合が求められる基準を示すもので、システム監査の実施そのものを義務付ける法令の条文は本記事の確認範囲では見つかりませんでした。一方、上場企業などに適用される金融商品取引法の内部統制報告制度では、経営者による評価と監査人による監査の対象に「ITへの対応」が含まれます。業種ごとの規制は本記事の対象外のため、所管官庁の資料をご確認ください。",
  },
  {
    q: "システム監査の仕事に就くには資格が必要ですか？",
    a: "当サイトが確認した範囲では、システム監査基準の本文に、監査人に特定の資格を求める規定はありません（基準2では専門的能力の保持と向上を求めています）。関連する資格には、IPAのシステム監査技術者試験（令和7年度秋期の合格率16.1％）、日本システム監査人協会（SAAJ）の公認システム監査人（CSA）・システム監査人補（ASA）、ISACAのCISAがあります。資格ごとの転職での評価は、当サイトのシステム監査技術者のページでご説明しています。",
  },
];

export default function SystemAuditPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const kanriTotal = kanriRows.reduce((s, r) => s + r.n, 0);

  return (
    <>
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url={URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "システム監査とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          システム監査とは｜経産省の基準の定義と構成、情報セキュリティ監査・J-SOX・ISMSとの違い
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】システム監査とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>システム監査とは、専門性と客観性を備えた監査人が、一定の基準に基づいてITシステムの利活用を検証・評価し、ガバナンス、マネジメント、コントロールの適切性等について「保証」を与える、または「改善のための助言」を行う監査です（経済産業省「システム監査基準」令和5年4月26日改訂）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・システム監査基準は、倫理の4原則と、属性・実施・報告に係る12の基準で構成されています。判断の尺度となる「システム管理基準」は2編12章71項目です（当サイト集計）</li>
              <li>・監査人には、監査役（会）等、内部監査人、外部の第三者が含まれます。経済産業省の「システム監査企業台帳」（令和8年度、令和8年9月16日更新）には60者が登録されています（当サイト集計）</li>
              <li>・情報セキュリティ監査・内部統制報告制度（J-SOX）の監査・ISMS認証審査とは、目的・基準・実施者が異なります。比較表で整理しました</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「システム監査」は、情報処理技術者試験の区分名として目にすることが多い言葉ですが、本来は経済産業省が定める基準にもとづく監査の名称です。本記事では、経済産業省「システム監査基準」「システム管理基準」（いずれも令和5年4月26日改訂）の原文、金融庁「財務報告に係る内部統制の評価及び監査の基準・実施基準」、IPA・ISMS-AC・日本システム監査人協会（SAAJ）・ISACAの公式情報を当サイトで取得し、システム監査の定義と、似た名前の監査・審査との違いを整理しました。基準の項目数、台帳の登録者数、試験の推移は当サイトで集計した値です。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "経済産業省「システム監査基準」「システム管理基準」（令和5年4月26日改訂）・改訂概要",
            "経済産業省「システム監査企業台帳 2026年度（令和8年度）登録分」",
            "金融庁「財務報告に係る内部統制の評価及び監査の基準・実施基準」（令和5年4月7日改訂）",
            "IPA「システム監査技術者試験」・情報処理技術者試験 推移表（令和7年度）",
            "IPA「情報セキュリティサービス基準適合サービスリスト（情報セキュリティ監査サービス）」",
            "ISMS-AC「ISMS適合性評価制度の概要」「ISMS認証取得組織検索」",
            "日本システム監査人協会（SAAJ）、ISACA「CISA」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">システム監査の定義（システム監査基準）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省「システム監査基準」の「システム監査の意義と目的」には、次のように定められています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            システム監査とは、専門性と客観性を備えた監査人が、一定の基準に基づいて IT システムの利活用に係る検証・評価を行い、監査結果の利用者にこれらのガバナンス、マネジメント、コントロールの適切性等に対する保証を与える、又は改善のための助言を行う監査である。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ箇所では、システム監査の目的を「ITシステムに係るリスクに適切に対応しているかどうかについて、監査人が検証・評価し、もって保証や助言を行うことを通じて、組織体の経営活動と業務活動の効果的かつ効率的な遂行、さらにはそれらの変革を支援し、組織体の目標達成に寄与すること、及び利害関係者に対する説明責任を果たすこと」としています。前文では、「ITシステム」をIT、情報システム、データ・情報をまとめた概念と説明しています。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">保証型と助言型</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム監査基準の前文では、監査業務は「保証を目的としたシステム監査」と「助言を目的としたシステム監査」から成り立つと説明されています。当事者の構成は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>種類</th>
                  <th className={th}>当事者</th>
                  <th className={th}>内容と範囲を決める者</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>保証を目的としたシステム監査</td>
                  <td className={td}>プロセス・オーナー（監査対象先）、監査人、利用者（経営者や取締役会等）の三者</td>
                  <td className={td}>監査人</td>
                </tr>
                <tr>
                  <td className={td}>助言を目的としたシステム監査</td>
                  <td className={td}>監査人、依頼者の二者</td>
                  <td className={td}>依頼者との合意による</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省「システム監査基準」（令和5年4月26日）前文「監査人と取締役会等、経営者との関係」を当サイトで表に整理（2026年12月3日取得）。同前文は、助言業務でも監査人は客観性を維持し、管理者としての職責を負ってはならないとしています。</p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">基準の改訂の経緯</h3>
          <p className="text-slate-600 leading-relaxed">
            システム監査基準は昭和60年（1985年）1月に策定され、平成8年（1996年）1月、平成16年（2004年）10月、平成30年（2018年）4月に改訂され、現行版は令和5年（2023年）4月26日の改訂です。改訂の背景として、AIの発展とDXの普及、サイバー攻撃の高度化・複雑化、アジャイル型監査の普及などが挙げられています。令和5年の改訂では、実施方法などの具体的な内容を基準から切り離し、民間団体（日本システム監査人協会）が整備する「システム監査基準ガイドライン」「システム管理基準ガイドライン」に記載する体制に変わりました。
          </p>
        </section>

        <section id="standards" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">システム監査基準の12の基準と倫理の4原則</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            現行のシステム監査基準は、「システム監査の意義と目的」「監査人の倫理」「システム監査の基準」の3部で構成されています。基準は「しなければならない」の形で書かれ、補足や実務上の留意事項は「解釈指針」として記載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>基準</th>
                  <th className={thr}>数</th>
                </tr>
              </thead>
              <tbody>
                {auditStandards.map((g) => (
                  <tr key={g.group}>
                    <td className={td}>{g.group}</td>
                    <td className={td}>
                      <ul className="space-y-1">
                        {g.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </td>
                    <td className={tdr}>{g.items.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省「システム監査基準」（令和5年4月26日）目次（2026年12月3日取得）。数は当サイトで数えたものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            「監査人の倫理」では、監査人が守るべき原則として、誠実性、客観性、監査人としての能力及び正当な注意、秘密の保持の4つが示されています。改訂概要によると、旧基準では基準5「慎重な姿勢と倫理の保持」に含まれていた倫理の規定を、基準から切り離して独立させたものです。秘密の保持については、依頼人や所属する組織との関係が終了した後も求められると明記されています。
          </p>
        </section>

        <section id="kanri" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">システム管理基準の構成（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム監査基準の前文は、ITシステムのガバナンス、マネジメント、コントロールを検証・評価する際の判断の尺度として、「システム管理基準」またはそれを組織体の特性に応じて調整した規程等を利用することが望ましいとしています。システム管理基準は、平成16年の改訂でシステム監査基準の「姉妹編」として策定されたものです。当サイトでは、令和5年版の目次から章ごとの項目数を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>編</th>
                  <th className={th}>章</th>
                  <th className={thr}>項目数</th>
                </tr>
              </thead>
              <tbody>
                {kanriRows.map((r) => (
                  <tr key={r.part + r.chapter}>
                    <td className={td}>{r.part}</td>
                    <td className={td}>{r.chapter}</td>
                    <td className={tdr}>{r.n}</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-medium">
                  <td className={td} colSpan={2}>合計（2編12章）</td>
                  <td className={tdr}>{kanriTotal}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省「システム管理基準」（令和5年4月26日）目次の「Ⅰ.1.1」〜「Ⅱ.10.6」の項目番号を当サイトで数えました（2026年12月3日取得）。ITガバナンス編は9項目、ITマネジメント編は62項目です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            項目数が最も多いのは「プロジェクト管理」の11項目で、調達管理、外部委託管理、構成管理・変更管理、ドキュメント管理、情報システムの品質保証などが含まれます。「運用プロセス」の8項目には、インシデント管理・問題管理、サービスレベル管理が含まれており、ITILで扱う運用管理の考え方と重なる部分があります（ITILの試験については<Link href="/knowledge/itil-foundation/" className="text-blue-600 hover:underline">ITIL ファンデーションの難易度</Link>でご説明しています）。改訂概要では、旧版の10区分（ITガバナンス、企画フェーズ、開発フェーズ、アジャイル開発など）を、国際規格のプロセス区分も参考に細分化して再整理したと説明されています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報セキュリティ監査・J-SOX・ISMS審査との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「監査」「審査」と呼ばれる取り組みは複数あり、求人票でも混同されることがあります。当サイトでは、各制度の公式資料にもとづき、目的・判断の基準・実施者を同じ項目で並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>種類</th>
                  <th className={th}>目的・対象</th>
                  <th className={th}>判断の基準・根拠</th>
                  <th className={th}>実施者</th>
                  <th className={th}>出典</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>システム監査</td>
                  <td className={td}>ITシステムの利活用に係るガバナンス、マネジメント、コントロールの適切性等について保証または助言を行う</td>
                  <td className={td}>システム監査基準（行為規範）、システム管理基準（判断の尺度。他のガイドラインや組織体独自の規程も利用可）</td>
                  <td className={td}>監査役（会）等、内部監査人、組織体外部の第三者</td>
                  <td className={td}>経済産業省「システム監査基準」</td>
                </tr>
                <tr>
                  <td className={td}>情報セキュリティ監査</td>
                  <td className={td}>情報セキュリティに係るリスクのマネジメントについて、リスクアセスメントに基づくコントロールの整備・運用状況を検証または評価し、保証または助言を行う</td>
                  <td className={td}>国際的にも整合性のとれた基準。システム監査基準は、情報セキュリティの監査では情報セキュリティ管理基準も参照することが望ましいとしています</td>
                  <td className={td}>情報セキュリティ監査を行う主体（独立かつ専門的な立場）</td>
                  <td className={td}>IPA 情報セキュリティサービス基準適合サービスリスト（経済産業省「情報セキュリティサービス基準」の定義を掲載）、経済産業省「システム監査基準」前文</td>
                </tr>
                <tr>
                  <td className={td}>内部統制報告制度（J-SOX）の内部統制監査</td>
                  <td className={td}>経営者が作成した内部統制報告書が、内部統制の有効性の評価結果を適正に表示しているかについて意見を表明する。対象は財務報告の信頼性に係る内部統制で、「ITへの対応」を含む</td>
                  <td className={td}>金融商品取引法、財務報告に係る内部統制の評価及び監査の基準・実施基準</td>
                  <td className={td}>評価は経営者、監査は財務諸表監査の監査人</td>
                  <td className={td}>金融庁「財務報告に係る内部統制の評価及び監査の基準・実施基準」</td>
                </tr>
                <tr>
                  <td className={td}>ISMS認証審査</td>
                  <td className={td}>認証を希望する組織の情報セキュリティマネジメントシステムが認証基準に適合しているかを評価する第三者適合性評価</td>
                  <td className={td}>JIS Q 27001（ISO/IEC 27001）</td>
                  <td className={td}>ISMS-ACが認定した認証機関</td>
                  <td className={td}>ISMS-AC「ISMS適合性評価制度の概要」</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">各行の記述は、出典欄の資料（2026年12月3日取得）の記載を当サイトで要約したものです。比較の観点の選び方は当サイトによります。経済産業省「情報セキュリティ監査制度」のページは、2026年12月3日に当サイトの環境から取得できなかったため、情報セキュリティ監査の定義はIPAのリストに掲載された経済産業省「情報セキュリティサービス基準」の文言によっています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            表から分かる違いは主に2点です。第一に、対象範囲です。システム監査はITシステムの利活用全般を対象とし、情報セキュリティ監査とISMS審査は情報セキュリティに、J-SOXは財務報告の信頼性に対象を絞っています。第二に、結果の形です。システム監査と情報セキュリティ監査は「保証」と「助言」の両方を取り得るのに対し、J-SOXは内部統制報告書への意見表明、ISMS審査は認証基準への適合の判定です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            参考として、ISMS-ACの「ISMS認証取得組織検索」には、2026年12月2日付で登録8,784組織（うち公表8,537組織）と表示されており、検索画面で選べる認証機関は28機関でした（認証機関の数は当サイトで数えたものです）。
          </p>
        </section>

        <section id="jsox" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">内部統制報告制度の「ITへの対応」</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            金融庁の「財務報告に係る内部統制の評価及び監査の基準」は、内部統制を、統制環境、リスクの評価と対応、統制活動、情報と伝達、モニタリング（監視活動）、ITへの対応の6つの基本的要素から構成されると定めています。「ITへの対応」は、「組織目標を達成するために予め適切な方針及び手続を定め、それを踏まえて、業務の実施において組織の内外のITに対し適時かつ適切に対応すること」と定義されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実施基準では、ITに対する統制活動は「全般統制」と「業務処理統制」の二つからなり、両者が一体となって機能することが重要とされています。それぞれの具体例は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={th}>実施基準の説明</th>
                  <th className={th}>実施基準に挙げられた具体例</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>ITに係る全般統制</td>
                  <td className={td}>業務処理統制が有効に機能する環境を保証するための統制活動。通常、複数の業務処理統制に関係する方針と手続</td>
                  <td className={td}>システムの開発、保守に係る管理／システムの運用・管理／内外からのアクセス管理などシステムの安全性の確保／外部委託に関する契約の管理</td>
                </tr>
                <tr>
                  <td className={td}>ITに係る業務処理統制</td>
                  <td className={td}>承認された業務が全て正確に処理、記録されることを確保するために業務プロセスに組み込まれたITに係る内部統制</td>
                  <td className={td}>入力情報の完全性、正確性、正当性等を確保する統制／例外処理（エラー）の修正と再処理／マスタ・データの維持管理／システムの利用に関する認証、操作範囲の限定などアクセスの管理</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：金融庁「財務報告に係る内部統制の評価及び監査の基準」「同 実施基準」（令和5年4月7日改訂版、2026年12月3日取得）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同じ資料は、金融商品取引法による内部統制報告制度でのITの統制は財務報告の信頼性を確保するために整備するもので、それ以外の目的のためのITの統制を直接求めるものではないと明記しています。また、全般統制が有効と評価されても、それだけで業務処理統制も有効とは結論付けられないとしています。システム開発や運用の経験がある方にとっては、全般統制の具体例がそのまま日常の業務（変更管理、運用管理、アクセス管理、委託先管理）に対応しています。
          </p>
        </section>

        <section id="who" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">誰がシステム監査を行うか（システム監査企業台帳の集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム監査基準は、監査人を「独立にして客観的な立場から情報システムに係る保証や助言の活動を行う者」とし、会社法上の監査役（会）等とその補助使用人、内部監査人、組織体の外部の第三者が含まれると説明しています。外部に依頼する場合の参考として、経済産業省は、他人の求めに応じてシステム監査基準に基づきシステム監査を行う者を登録する「システム監査企業台帳」を運用しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、経済産業省が公開している「システム監査企業台帳 2026年度（令和8年度）登録分」（Excel、令和8年9月16日更新）を取得し、登録者を集計しました。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className={th}>地域名（台帳の表記）</th>
                    <th className={thr}>登録数</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={td}>関東</td><td className={tdr}>53</td></tr>
                  <tr><td className={td}>近畿</td><td className={tdr}>4</td></tr>
                  <tr><td className={td}>中部</td><td className={tdr}>2</td></tr>
                  <tr><td className={td}>中国</td><td className={tdr}>1</td></tr>
                  <tr className="bg-slate-50 font-medium"><td className={td}>合計</td><td className={tdr}>60</td></tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className={th}>名称から見た種類（当サイト分類）</th>
                    <th className={thr}>登録数</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={td}>株式会社・合同会社等</td><td className={tdr}>52</td></tr>
                  <tr><td className={td}>監査法人</td><td className={tdr}>5</td></tr>
                  <tr><td className={td}>特定非営利活動法人</td><td className={tdr}>2</td></tr>
                  <tr><td className={td}>法律事務所</td><td className={tdr}>1</td></tr>
                  <tr className="bg-slate-50 font-medium"><td className={td}>合計</td><td className={tdr}>60</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省「システム監査企業台帳 2026年度（令和8年度）登録分」（令和8年9月16日更新、2026年12月3日取得）を当サイトで集計。種類は登録名称に「監査法人」「特定非営利活動法人」「法律事務所」を含むかで分けたもので、事業内容による分類ではありません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            登録者の約9割（60者中53者）が関東の事業者でした。経済産業省の申告案内には、台帳は経済産業大臣の認証文を付したものではなく、証明書となるものではないと明記されています。また、令和7年度に登録済みの事業者も、継続を希望する場合は毎年申告が必要です。台帳は監査の依頼先や、システム監査を事業として行う企業を調べる際の手がかりとしてご利用ください。
          </p>
        </section>

        <section id="exam" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">システム監査技術者試験の推移（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAのシステム監査技術者試験（AU）は、対象者像を「監査対象から独立かつ客観的な立場で、情報システムや組込みシステムを総合的に検証・評価して、監査報告の利用者に情報システムのガバナンス、マネジメント、コントロールの適切性などに対する保証を与える、又は改善のための助言を行う者」としています。システム監査基準の定義とほぼ同じ言葉で書かれている点が特徴です。IPAの推移表（令和7年度）から、平成21年度以降の17回分を取り出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>実施回</th>
                  <th className={thr}>応募者数</th>
                  <th className={thr}>受験者数</th>
                  <th className={thr}>合格者数</th>
                  <th className={thr}>合格率</th>
                </tr>
              </thead>
              <tbody>
                {examRows.map((r) => (
                  <tr key={r.y}>
                    <td className={td}>{r.y}</td>
                    <td className={tdr}>{r.apply.toLocaleString()}</td>
                    <td className={tdr}>{r.take.toLocaleString()}</td>
                    <td className={tdr}>{r.pass.toLocaleString()}</td>
                    <td className={tdr}>{r.rate}％</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-medium">
                  <td className={td}>17回の合計</td>
                  <td className={tdr}>66,041</td>
                  <td className={tdr}>45,044</td>
                  <td className={tdr}>6,658</td>
                  <td className={tdr}>14.8％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「推移表」（令和7年度、01_suiihyo_r07.xlsx、2026年12月3日取得）。実施回の名称と合格率は表の値です。17回の合計は当サイトで足し上げたもので、推移表の「新制度累計」（平成21年度春期からの累計）の値と一致しました。</p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">集計から確認できること</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>応募者数は平成21年度春期の5,313人から令和7年度秋期の3,183人へ、40.1％減りました（当サイト算出）。</li>
            <li>令和2年度10月（2,350人）以降は増加しており、令和7年度秋期は令和2年度比で35.4％増です（当サイト算出）。</li>
            <li>合格率の単純平均は、平成21〜31年度の11回が14.3％、令和2〜7年度の6回が16.1％でした（当サイト算出）。令和以降は15〜17％台で推移しています。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            IPAの試験区分ページ（最終更新日2026年7月6日）によると、2026年度はCBT方式により後期に実施され、現行試験制度は2026年度の試験実施をもって終了し、2027年度から新試験制度に移行する予定です。試験の形式（科目A-1・A-2・B-1・B-2）や受験料、転職での評価は<Link href="/cert/system-auditor/" className="text-blue-600 hover:underline">システム監査技術者は転職に効くか</Link>でご説明しています。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">そのほかの関連資格</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>公認システム監査人（CSA）・システム監査人補（ASA）：日本システム監査人協会（SAAJ）が2002年2月25日に制定した公認システム監査人認定制度による資格です。</li>
            <li>CISA（Certified Information Systems Auditor）：ISACAの資格で、公式ページでは5つのドメイン（Information Systems Auditing Process など）が示され、保有者は151K+（15万1千人以上）と表示されています。認定には試験合格に加え、実務経験の要件を満たした申請、倫理規定・継続教育方針の順守などが必要で、試験合格から5年以内に申請するとされています。</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2">出典：SAAJ「公認システム監査人認定制度のご案内」、ISACA「CISA Certification」（いずれも2026年12月3日確認）。</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SEの経験とシステム監査の関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            システム監査の判断の尺度であるシステム管理基準71項目のうち、62項目はITマネジメント編で、企画・開発・運用・保守・廃棄の各プロセス、プロジェクト管理、外部サービス管理などを扱っています。当サイトでは、システム開発や運用に携わってきた30〜40代の方がシステム監査に関わる仕事を検討する際、次の点で経験を説明できるか確認することをおすすめしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>これまでの経験</th>
                  <th className={th}>対応するシステム管理基準の章（ITマネジメント編）</th>
                  <th className={th}>対応するJ-SOXの全般統制の例</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>要件定義・設計・開発・テスト</td><td className={td}>3. 企画プロセス、4. 開発プロセス</td><td className={td}>システムの開発、保守に係る管理</td></tr>
                <tr><td className={td}>運用・障害対応・変更管理</td><td className={td}>5. 運用プロセス、6. 保守プロセス</td><td className={td}>システムの運用・管理</td></tr>
                <tr><td className={td}>権限管理・セキュリティ対策</td><td className={td}>2. プロジェクト管理（2.8 情報管理）、5. 運用プロセス</td><td className={td}>内外からのアクセス管理などシステムの安全性の確保</td></tr>
                <tr><td className={td}>発注・委託先管理・クラウド利用</td><td className={td}>2. プロジェクト管理（2.5 調達管理・2.6 外部委託管理）、8. 外部サービス管理</td><td className={td}>外部委託に関する契約の管理</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">対応づけは当サイトによる整理です。章名と具体例は、経済産業省「システム管理基準」と金融庁「実施基準」の記載によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ただし、システム監査基準は監査人に「監査の独立性と客観性の保持」（基準4）を求めており、自ら構築・運用したシステムを監査する立場にはなれない点に注意が必要です。システム監査に関わる求人の年収や評価、資格の取り方は、<Link href="/cert/system-auditor/" className="text-blue-600 hover:underline">システム監査技術者のページ</Link>のほか、<Link href="/knowledge/it-consultant/" className="text-blue-600 hover:underline">ITコンサルタントとは</Link>、情報セキュリティ寄りの資格は<Link href="/cert/info-sec-management/" className="text-blue-600 hover:underline">情報セキュリティマネジメント試験</Link>・<Link href="/cert/cissp/" className="text-blue-600 hover:underline">CISSP</Link>のページでご説明しています。工程や文書の用語は<Link href="/knowledge/se-glossary/" className="text-blue-600 hover:underline">SE用語集</Link>で確認できます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>経済産業省「システム監査制度」（システム監査基準・システム管理基準の掲載ページ）：<a href="https://www.meti.go.jp/policy/netsecurity/sys-kansa/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/sys-kansa/index.html</a></li>
            <li>経済産業省「システム監査基準」（令和5年4月26日改訂）：<a href="https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kansa-2023r.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kansa-2023r.pdf</a></li>
            <li>経済産業省「システム管理基準」（令和5年4月26日改訂）：<a href="https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kanri-2023.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kanri-2023.pdf</a></li>
            <li>経済産業省「システム監査基準・管理基準の改訂概要」：<a href="https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kansa-gaiyou.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kansa-gaiyou.pdf</a></li>
            <li>経済産業省「システム監査企業台帳 2026年度（令和8年度）登録分」：<a href="https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kansa2026.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/sys-kansa/sys-kansa2026.xlsx</a></li>
            <li>経済産業省「令和８年度「システム監査企業台帳」申告についてのお知らせ」：<a href="https://www.meti.go.jp/policy/netsecurity/sys-kansa/audit_sys.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/policy/netsecurity/sys-kansa/audit_sys.html</a></li>
            <li>金融庁「財務報告に係る内部統制の評価及び監査の基準・実施基準」（令和5年4月7日改訂）：<a href="https://www.fsa.go.jp/singi/singi_kigyou/kijun/20230407_naibutousei_kansa.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.fsa.go.jp/singi/singi_kigyou/kijun/20230407_naibutousei_kansa.pdf</a></li>
            <li>IPA「システム監査技術者試験」：<a href="https://www.ipa.go.jp/shiken/kubun/au.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/kubun/au.html</a></li>
            <li>IPA「統計情報」推移表（令和7年度）：<a href="https://www.ipa.go.jp/shiken/reports/toukei.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/reports/toukei.html</a></li>
            <li>IPA「情報セキュリティサービス基準適合サービスリスト」：<a href="https://www.ipa.go.jp/security/service_list.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/service_list.html</a></li>
            <li>ISMS-AC「ISMS適合性評価制度の概要」：<a href="https://isms.jp/isms/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://isms.jp/isms/about.html</a></li>
            <li>ISMS-AC「ISMS認証取得組織検索」：<a href="https://isms.jp/lst/ind/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://isms.jp/lst/ind/index.html</a></li>
            <li>日本システム監査人協会（SAAJ）「公認システム監査人認定制度のご案内」：<a href="https://www.saaj.or.jp/csa/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.saaj.or.jp/csa/index.html</a></li>
            <li>ISACA「CISA Certification」：<a href="https://www.isaca.org/credentialing/cisa" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.isaca.org/credentialing/cisa</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "システム監査技術者は転職に効くか", href: "/cert/system-auditor/" },
              { name: "SE用語集", href: "/knowledge/se-glossary/" },
              { name: "ITIL ファンデーションの難易度", href: "/knowledge/itil-foundation/" },
              { name: "ITコンサルタントとは", href: "/knowledge/it-consultant/" },
              { name: "情報セキュリティマネジメント試験", href: "/cert/info-sec-management/" },
              { name: "ITサービスマネージャ試験", href: "/cert/it-service-manager/" },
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
