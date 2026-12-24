import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "セキュリティチェックシートとは｜典型的な質問項目と回答の進め方【2026年】";
const DESCRIPTION =
  "セキュリティチェックシートとは、取引先が委託先などのセキュリティ対策を確認するために送る質問票です。典型的な質問項目と回答の進め方を、IPAの自社診断25項目とSCS評価制度の要求事項を当サイトで集計して整理しました。";
const URL = "/knowledge/security-check-sheet/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "background", label: "取引先からチェックシートが届く背景" },
  { id: "items", label: "典型的な質問項目（自社診断25項目の分類）" },
  { id: "scs", label: "SCS評価制度の要求事項の集計" },
  { id: "steps", label: "回答の進め方" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "セキュリティチェックシートに決まった様式はありますか？",
    a: "法令で定められた共通の様式はなく、取引先ごとに質問の内容や形式が異なります。IPAは、委託先企業がさまざまな委託元から異なる要求事項を求められ、負担が大きくなっていることを、SCS評価制度を設ける理由の一つに挙げています。",
  },
  {
    q: "対策をしていない項目は、どのように回答すればよいですか？",
    a: "実施していない項目を実施済みと回答することは避け、現状と今後の予定を記載します。IPAの自社診断では「わからない」が−1点、「実施していない」が0点と採点されるため、まず自社の状況を確認し、不明な項目を残さないことが重要です。",
  },
  {
    q: "ISMS認証を取得していれば、チェックシートは不要になりますか？",
    a: "取引先の判断によります。認証の有無を問う設問で回答に使えることはありますが、個別の設問への回答を求められることもあります。認証の適用範囲が、取引の対象となる業務を含んでいるかも確認が必要です。",
  },
  {
    q: "SCS評価制度とは何ですか？",
    a: "経済産業省と内閣官房国家サイバー統括室が示した方針に基づき、IPAが運営する制度です。★3は専門家確認付きの自己評価、★4は第三者評価で、IPAは2027年3月の受付開始に向けて準備を進めるとしています。",
  },
];

export default function SecurityCheckSheetPage() {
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
          { name: "セキュリティチェックシートとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">セキュリティチェックシートとは｜典型的な質問項目と回答の進め方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】セキュリティチェックシートとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>セキュリティチェックシートとは、業務の委託元や取引先が、委託先・取引先の情報セキュリティ対策の状況を確認するために送付する質問票です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・共通の様式はなく、質問の内容は取引先ごとに異なります。</li>
              <li>・典型的な質問は、OSの更新・ウイルス対策・パスワード・アクセス権・バックアップなどの技術的対策と、規程・教育・委託先管理・事故時の体制などの組織的対策です。</li>
              <li>・IPAの「5分でできる！情報セキュリティ自社診断」25項目を当サイトでSCS評価制度の大分類に対応付けたところ、19項目が「攻撃等の防御」に該当し、「攻撃等の検知」「インシデントからの復旧」に該当する項目はありませんでした。</li>
              <li>・回答では、実施していない対策を実施済みと記載せず、現状と予定を区別して記載することが基本です。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            IPA（情報処理推進機構）の「中小企業の情報セキュリティ対策ガイドライン 第4.0版」は、取引先からセキュリティ対策の実施を求められることは少なくないと記載しています。チェックシートは、その要請を書面で確認する手段の一つです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このページでは、IPAが公開している診断項目と評価制度の要求事項を当サイトで集計し、チェックシートで問われやすい領域と、回答を準備する手順を説明します。
          </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "IPA 中小企業の情報セキュリティ対策ガイドライン 第4.0版",
            "IPA 5分でできる！情報セキュリティ自社診断（PDF・Excel版）",
            "IPA SCS評価制度 ★3・★4要求事項・評価基準（Ver.1.1）",
            "診断項目と要求事項の集計（当サイト）",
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

        <section id="background" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">取引先からチェックシートが届く背景</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAのガイドラインは、経営者が実施すべき取り組みとして「委託や外部サービス利用の際にはセキュリティに関する責任を明確にする」ことを挙げています。業務の一部を外部に委託する場合は、委託先でも少なくとも自社と同等の対策が行われるようにする必要があり、契約書に委託先の責任や実施すべき対策を明記して合意することが求められます（本編PDF 19ページ）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            委託元がこの確認を行う際に用いる手段の一つが、セキュリティチェックシートです。一方で、IPAはSCS評価制度の概要で、次の2つの課題を示しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>委託元企業：委託先の対策が可視化しづらく、要求事項（チェックリスト等）の適正性の担保も難しい</li>
            <li>委託先企業：さまざまな委託元からさまざまな要求事項を求められ、過度な負担につながっている</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、ガイドラインのコラム「セキュリティ対策に関する取引先とのパートナーシップ構築」（本編PDF 20ページ）は、対策には費用がかかることから、取引関係にある企業間でパートナーシップを構築し、必要な対策の実施とともに価格交渉を行い、円満に合意することが重要であるとしています。チェックシートの結果、追加の対策が必要になった場合は、費用負担についても取引先と協議することが考えられます。
          </p>
        </section>

        <section id="items" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">典型的な質問項目（自社診断25項目の分類）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            チェックシートの内容は取引先ごとに異なりますが、基本的な対策の範囲は、IPAの「5分でできる！情報セキュリティ自社診断」（ガイドライン付録3）で確認できます。ガイドライン本編は、これを「25項目のチェックシート」と説明しています。IPAが公開しているExcel版の診断項目一覧をもとに、当サイトで25項目を整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分（IPA）</th><th className="border border-slate-200 px-3 py-2 text-right">項目数</th><th className="border border-slate-200 px-3 py-2 text-left">診断項目（IPAの項目名）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Part1 基本的対策</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2">アップデート、ウイルス感染、パスワード、アクセス制御、バックアップ、情報共有</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Part2 従業員としての対策</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2">電子メール受信、電子メール送信、添付重要情報の保護、無線LAN、インターネット、保管、盗難対策、破棄、利用者限定、立ち入り監視、盗難防止</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Part3 組織としての対策</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2">ネットワーク監視、ウェブサイト管理、意識教育、個人所有、取引先、外部サービス、事故対応、対策の明確化</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「5分でできる！情報セキュリティ自社診断」Excel版（_診断項目シート）・PDF版（3ページの診断編）をもとに当サイトで集計（2026年12月24日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            各項目は「実施している」4点、「一部実施している」2点、「実施していない」0点、「わからない」−1点で採点され、25項目の満点は100点です。Excel版では、70〜99点、50〜69点、49点以下の区分ごとに助言が表示されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            取引先から届くチェックシートでも、OSやソフトウェアの更新、ウイルス対策、パスワードの設定、共有設定や権限の管理、バックアップ、従業員教育、取引先との秘密保持契約、外部サービスの選定、事故発生時の体制といった項目は、同じ趣旨で問われることが多い領域です。自社診断を先に実施しておくと、回答の準備に役立ちます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            第4.0版では、診断項目に「外部から内部ネットワークへの不要な通信を遮断する」「ウェブサイトを安全に運用する」が追加されています（IPAのガイドライン掲載ページによる）。以前の版で診断を行った企業は、新しい版で確認し直すことをおすすめします。
          </p>
        </section>

        <section id="scs" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SCS評価制度の要求事項の集計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SCS評価制度（サプライチェーン強化に向けたセキュリティ対策評価制度）は、2社間の取引契約などにおいて、委託元が委託先に適切な段階（★）を提示し、対策の実施状況を確認することを想定した制度です。IPAは、★3・★4について2027年3月の受付開始に向けて準備を進めるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、IPAが公開している「★3・★4要求事項・評価基準（Ver.1.1：2026年10月28日）」のExcelファイルを読み込み、大分類ごとに要求事項と評価基準の件数をPythonで数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">大分類</th><th className="border border-slate-200 px-3 py-2 text-right">中分類</th><th className="border border-slate-200 px-3 py-2 text-right">★3の要求事項</th><th className="border border-slate-200 px-3 py-2 text-right">★4の要求事項</th><th className="border border-slate-200 px-3 py-2 text-right">★3の評価基準</th><th className="border border-slate-200 px-3 py-2 text-right">★4で加わる評価基準</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1 ガバナンスの整備</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2 text-right">11</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2 取引先管理</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3 リスクの特定</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">11</td><td className="border border-slate-200 px-3 py-2 text-right">18</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4 攻撃等の防御</td><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2 text-right">13</td><td className="border border-slate-200 px-3 py-2 text-right">21</td><td className="border border-slate-200 px-3 py-2 text-right">48</td><td className="border border-slate-200 px-3 py-2 text-right">34</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5 攻撃等の検知</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2 text-right">5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6 インシデントへの対応</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2 text-right">0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7 インシデントからの復旧</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">1</td></tr>
                <tr className="font-bold"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">16</td><td className="border border-slate-200 px-3 py-2 text-right">26</td><td className="border border-slate-200 px-3 py-2 text-right">43</td><td className="border border-slate-200 px-3 py-2 text-right">81</td><td className="border border-slate-200 px-3 py-2 text-right">72</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの集計（2026年12月24日）。IPA「SCS-400 ★3・★4要求事項・評価基準（Ver.1.1）」の全153行を対象とし、要求事項は要求事項No.単位、評価基準は評価基準No.単位で数えました。★3の対象となる要求事項26件はすべて★4にも含まれます。要求事項の合計（★3 26件・★4 43件）と分類数（7大分類・16中分類）は、IPAの「SCS評価制度の詳細情報」の記載と一致しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ★3の要求事項26件のうち13件が「攻撃等の防御」で、IDとパスワードの管理、アクセス権、バックアップ、パッチの適用、マルウェア対策、ネットワーク境界の防護などが含まれます。★4では、取引先のセキュリティ対策状況の確認や、ログの取得、機器やソフトウェアの挙動の監視など、範囲が広がります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">自社診断25項目との対応</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            さらに、自社診断の25項目を、内容が最も近いSCS評価制度の要求事項に当サイトの判断で1件ずつ対応付け、大分類ごとに数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">SCS評価制度の大分類</th><th className="border border-slate-200 px-3 py-2 text-right">自社診断の項目数</th><th className="border border-slate-200 px-3 py-2 text-left">該当した自社診断の項目（対応付けた要求事項No.）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1 ガバナンスの整備</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">情報共有（1-2-2）、対策の明確化（1-3-1）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2 取引先管理</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">取引先（2-1-2）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3 リスクの特定</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">個人所有（3-1-5）、外部サービス（3-1-3）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4 攻撃等の防御</td><td className="border border-slate-200 px-3 py-2 text-right">19</td><td className="border border-slate-200 px-3 py-2">アップデート、ウイルス感染、パスワード、アクセス制御、バックアップ、電子メール受信・送信、添付重要情報の保護、無線LAN、インターネット、保管、盗難対策、破棄、利用者限定、立ち入り監視、盗難防止、ネットワーク監視、ウェブサイト管理、意識教育</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5 攻撃等の検知</td><td className="border border-slate-200 px-3 py-2 text-right">0</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6 インシデントへの対応</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">事故対応（6-1-1）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7 インシデントからの復旧</td><td className="border border-slate-200 px-3 py-2 text-right">0</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの対応付けと集計（2026年12月24日）。1項目を1つの要求事項に割り当てています。対応付けは当サイトの判断であり、IPAが公表したものではありません。IPAは、ガイドラインと★3・★4の要求事項との対応を「情報セキュリティ関連規程（サンプル）」（付録5）56〜57ページに掲載するとしています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            自社診断は日常的な防御策が中心で、通信の監視や不審な挙動の検知、事業継続を前提とした復旧の準備は対象外でした。取引先のチェックシートでログの保管期間や監視の体制、復旧の手順を問われた場合は、自社診断の結果だけでは回答できないため、別途確認が必要です。
          </p>
        </section>

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">回答の進め方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、上記の公的資料の内容をもとに、チェックシートへの回答を次の手順で進めることをおすすめします。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li><strong>回答範囲と期限を確認する</strong>：対象が会社全体か、取引の対象となる部署やシステムに限られるかを、取引先に確認します。SCS評価制度でも、登録希望組織が取得単位と適用範囲を決めることになっています。</li>
            <li><strong>担当者を決め、設問を振り分ける</strong>：機器やネットワークの設問は情報システムの担当者、規程や契約の設問は総務・法務の担当者など、設問ごとに回答者を決めます。</li>
            <li><strong>現状を確認する</strong>：IPAの自社診断や資産管理台帳（ガイドライン付録6）を使い、機器・ソフトウェア・外部サービスの利用状況を把握します。自社診断では「わからない」が「実施していない」より低い−1点で採点されます。不明な項目を残さないことが、回答の第一歩です。</li>
            <li><strong>根拠となる文書をそろえる</strong>：情報セキュリティ基本方針、社内規程、教育の実施記録、委託先との契約書など、回答の裏付けとなる文書を確認します。IPAは基本方針と関連規程のサンプル（付録2・付録5）を公開しています。</li>
            <li><strong>事実のとおりに回答する</strong>：実施済み・一部実施・未実施を区別し、一部実施や未実施の項目には、現状と対応予定を記載します。</li>
            <li><strong>回答内容を記録し、更新する</strong>：同じ趣旨の質問は、別の取引先からも届くことがあります。回答した内容と根拠を一覧にしておくと、次回以降の回答や対策の見直しに使えます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            自社の取り組みを外部に示す方法として、IPAの「SECURITY ACTION」があります。「二つ星」は、自社診断を実施したうえで情報セキュリティ基本方針を策定・外部公開し、対策に取り組むことを自己宣言するものです。認証の有無を問う設問では、SECURITY ACTIONの宣言やISMS認証の取得状況を回答に用いることができます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            事故発生時の体制を問う設問については、<Link href="/knowledge/csirt/" className="text-blue-600 hover:underline">CSIRTの解説</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            チェックシートへの回答は、社内の情報システム部門や、受託開発・運用を行う企業のエンジニアが担当することが多い業務です。委託元の立場では、委託先から回収したチェックシートの内容を評価する業務もあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            SCS評価制度では、★3の自己評価の確認や★4の評価を担う「SCSセキュリティ専門家」の要件として、情報処理安全確保支援士、公認情報セキュリティ監査人、公認情報セキュリティ主任監査人、CISSP、CISA、CISM、ISO27001主任審査員のいずれかの資格の保持と、研修の受講が定められています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            利用者側の管理を担う立場では、<Link href="/cert/info-sec-management/" className="text-blue-600 hover:underline">情報セキュリティマネジメント試験</Link>の範囲が業務と重なります。セキュリティ分野での転職の進め方は<Link href="/skill/security/" className="text-blue-600 hover:underline">セキュリティエンジニア転職の解説</Link>で、監査の観点は<Link href="/knowledge/system-audit/" className="text-blue-600 hover:underline">システム監査の解説</Link>で扱っています。職務経歴書には、回答したチェックシートの件数や、回答をきっかけに整備した規程・対策を記載すると、経験の内容が伝わります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月24日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA 中小企業の情報セキュリティ対策ガイドライン：<a href="https://www.ipa.go.jp/security/guide/sme/about.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/guide/sme/about.html</a></li>
            <li>IPA 中小企業の情報セキュリティ対策ガイドライン 第4.0版 本編（PDF）：<a href="https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0.pdf</a></li>
            <li>IPA 付録3 5分でできる！情報セキュリティ自社診断（PDF）：<a href="https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0_app_3.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0_app_3.pdf</a></li>
            <li>IPA 5分でできる！情報セキュリティ自社診断 Excel版：<a href="https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/5minutes.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/5minutes.xlsx</a></li>
            <li>IPA サプライチェーン強化に向けたセキュリティ対策評価制度（SCS評価制度）：<a href="https://www.ipa.go.jp/security/scs/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/scs/index.html</a></li>
            <li>IPA SCS評価制度の詳細情報：<a href="https://www.ipa.go.jp/security/scs/details.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/scs/details.html</a></li>
            <li>IPA SCS評価制度 要求事項・評価基準及び評価用ガイド類：<a href="https://www.ipa.go.jp/security/scs/requirements-criteria.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/scs/requirements-criteria.html</a></li>
            <li>IPA SCS-400 ★3・★4要求事項・評価基準（Ver.1.1、Excel）：<a href="https://www.ipa.go.jp/security/scs/rcu1hd0000007a2i-att/SCS-400-criteria-v1.1.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/scs/rcu1hd0000007a2i-att/SCS-400-criteria-v1.1.xlsx</a></li>
            <li>IPA SECURITY ACTION「二つ星」を宣言する：<a href="https://www.ipa.go.jp/security/security-action/twostar/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/security-action/twostar/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "CSIRTとは", href: "/knowledge/csirt/" },
              { name: "システム監査とは", href: "/knowledge/system-audit/" },
              { name: "セキュリティエンジニア転職の進め方", href: "/skill/security/" },
              { name: "情報セキュリティマネジメント試験", href: "/cert/info-sec-management/" },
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
