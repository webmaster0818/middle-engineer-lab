import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ポータブルスキルとは｜転職で役立つスキルを厚生労働省の9要素で整理、ITエンジニアの場面別対応表と企業の採用理由【2026年】";
const DESCRIPTION =
  "ポータブルスキルとは、業種や職種が変わっても持ち運べる仕事のスキルです。厚生労働省の9要素と5段階の水準を、ITエンジニアの場面に当てはめた対応表と、転職者実態調査の採用理由の集計で整理しました。";
const URL = "/knowledge/portable-skills/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "ポータブルスキルとは（厚生労働省の定義と9要素）" },
  { id: "levels", label: "9要素の5段階の水準（自分の水準を言葉にする基準）" },
  { id: "it-map", label: "9要素をITエンジニアの職務に当てはめた対応表（当サイト作成）" },
  { id: "data", label: "企業は中途採用で何を見ているか（転職者実態調査の当サイト集計）" },
  { id: "dss", label: "ITエンジニアの専門スキル標準との関係（IPA デジタルスキル標準）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ポータブルスキルとは何ですか？",
    a: "厚生労働省は、職種の専門性以外に、業種や職種が変わっても持ち運びができる職務遂行上のスキルと定義しています。同省のポータブルスキル見える化ツールでは、「仕事のし方」5要素（現状の把握・課題の設定・計画の立案・課題の遂行・状況への対応）と「人との関わり方」4要素（社内対応・社外対応・上司対応・部下マネジメント）の9要素で整理されています。",
  },
  {
    q: "転職で役立つスキルは専門スキルとポータブルスキルのどちらですか？",
    a: "両方です。令和7年転職者実態調査では、専門的・技術的な仕事で転職者を採用した理由は「経験を活かし即戦力になるから」64.1％、「専門知識・能力があるから」51.2％が上位で、専門性と経験が中心です。一方で「職場への適応力があるから」も27.6％あり、事業所規模にかかわらずほぼ同じ割合でした。専門スキルを土台に、どの水準で仕事を進めてきたかをポータブルスキルで示すことが目安になります。",
  },
  {
    q: "ポータブルスキル見える化ツールは誰でも使えますか？",
    a: "厚生労働省の職業情報提供サイト（job tag）から利用できます。ただし、同省はキャリアコンサルタント等の支援者が相談支援で活用することを前提としており、診断は自己評価にもとづく相対的な得意・不得意を示すもので職種への適性を判定するものではないと説明しています。結果は自己分析の材料の一つとして扱うことをおすすめします。",
  },
  {
    q: "ITエンジニアはポータブルスキルをどう職務経歴書に書けばよいですか？",
    a: "当サイトでは、要素（例：社外対応）、相手・範囲（例：顧客の情報システム部門と業務部門の双方）、結果を示す数値や事実の3点をそろえて書くことをおすすめしています。厚生労働省の活用教材には9要素ごとに5段階の水準が定義されているため、「チームの計画」か「部署の計画」かといった範囲を明確にすると、読み手が水準を判断しやすくなります。",
  },
  {
    q: "IPAのスキル標準にもポータブルスキルにあたるものはありますか？",
    a: "IPAのデジタルスキル標準ver.2.0の共通スキルリストでは、67のスキル項目のうち6項目（リーダーシップ、コラボレーション、ゴール設定、創造的な問題解決、批判的思考、適応力）が「パーソナルスキル」として定義され、全17ロールで役割や状況に応じた実践力が必要とされています。名称や定義は厚生労働省のポータブルスキルと異なりますが、職種を問わず求められる能力という点で近い考え方です。",
  },
];

export default function PortableSkillsPage() {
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
          { name: "ポータブルスキル" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ポータブルスキルとは｜転職で役立つスキルを厚生労働省の9要素で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ポータブルスキルとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ポータブルスキルとは、職種の専門性以外に、業種や職種が変わっても持ち運びができる職務遂行上のスキルのことです（厚生労働省の定義）。厚生労働省の「ポータブルスキル見える化ツール」では、「仕事のし方」5要素（現状の把握・課題の設定・計画の立案・課題の遂行・状況への対応）と「人との関わり方」4要素（社内対応・社外対応・上司対応・部下マネジメント）の9要素で整理されています。ITエンジニアの転職では、専門スキルに加えて、これらを職務経歴書や面接で具体的な水準として示せるかが評価の材料になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省の活用教材では、9要素それぞれに5段階の水準（例：計画の立案は「担当業務の計画」から「会社全体の計画・戦略」まで）が定義されており、自分の水準を言葉にする手がかりになります</li>
              <li>・令和7年転職者実態調査では、専門的・技術的な仕事で転職者を採用した理由（3つまでの複数回答）は「経験を活かし即戦力になるから」64.1％、「専門知識・能力があるから」51.2％が上位で、「職場への適応力があるから」は27.6％でした</li>
              <li>・「職場への適応力」は、事業所規模1,000人以上（29.0％）と5〜29人（29.6％）でほぼ同じ水準で、規模による差が36.8ポイントある「専門知識・能力」と対照的です（当サイト算出）</li>
              <li>・IPAのデジタルスキル標準ver.2.0では、67のスキル項目のうち6項目がパーソナルスキル（リーダーシップ・コラボレーション・批判的思考など）で、全17ロールに共通して求められています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「転職で役立つスキル」と聞くと、プログラミング言語やクラウドの資格を思い浮かべる方が多いかもしれません。30〜40代のITエンジニアの転職では、それらの専門スキルに加えて、課題の設定や関係者との合意形成といった、職種が変わっても通用するスキルをどの水準で発揮してきたかも問われます。本記事では、このスキルを厚生労働省が整理した「ポータブルスキル」の枠組みで説明します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            定義と9要素・5段階の水準は厚生労働省の公式ページと活用教材、企業が中途採用で何を見ているかは厚生労働省「令和7年転職者実態調査」の統計表、ITエンジニアの専門スキルとの関係はIPAのデジタルスキル標準で、いずれも2026年12月21日に確認しました。9要素をITエンジニアの職務に当てはめた対応表と数値の比較は、当サイトが作成したものです。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "厚生労働省 ポータブルスキル見える化ツール（公式ページ・診断結果の見方・支援者向け活用教材 Ver1.0）",
            "厚生労働省 職業能力評価基準",
            "厚生労働省 令和7年転職者実態調査 事業所調査 表4・表5（当サイト集計）",
            "IPA デジタルスキル標準 ver.2.0 DX推進スキル標準 共通スキルリスト",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ポータブルスキルとは（厚生労働省の定義と9要素）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は、ポータブルスキルを「職種の専門性以外に、業種や職種が変わっても持ち運びができる職務遂行上のスキル」と定義しています。同省の「ポータブルスキル見える化ツール（職業能力診断ツール）」は、このスキルを測定し、活かせる職務・職位を提示するツールで、ミドルシニア層のホワイトカラー職種の方がキャリアチェンジやキャリア形成を進める際の利用を想定しています。なお、ポータブルスキルの枠組みは一般社団法人人材サービス産業協議会（JHR）が開発したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">要素</th><th className="border border-slate-200 px-3 py-2 text-left">厚生労働省の説明（要旨）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">仕事のし方</td><td className="border border-slate-200 px-3 py-2">現状の把握</td><td className="border border-slate-200 px-3 py-2">取り組むべき課題やテーマを設定するために行う情報収集やその分析のし方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事のし方</td><td className="border border-slate-200 px-3 py-2">課題の設定</td><td className="border border-slate-200 px-3 py-2">事業、商品、組織、仕事の進め方などの取り組むべき課題の設定のし方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事のし方</td><td className="border border-slate-200 px-3 py-2">計画の立案</td><td className="border border-slate-200 px-3 py-2">担当業務や課題を遂行するための具体的な計画の立て方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事のし方</td><td className="border border-slate-200 px-3 py-2">課題の遂行</td><td className="border border-slate-200 px-3 py-2">スケジュール管理や各種調整、業務を進めるうえでの障害の排除や高いプレッシャーの乗り越え方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事のし方</td><td className="border border-slate-200 px-3 py-2">状況への対応</td><td className="border border-slate-200 px-3 py-2">予期せぬ状況への対応や責任の取り方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人との関わり方</td><td className="border border-slate-200 px-3 py-2">社内対応</td><td className="border border-slate-200 px-3 py-2">経営層・上司・関係部署に対する納得感の高いコミュニケーションや支持の獲得のし方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人との関わり方</td><td className="border border-slate-200 px-3 py-2">社外対応</td><td className="border border-slate-200 px-3 py-2">顧客・社外パートナー等に対する納得感の高いコミュニケーションや利害調整・合意形成のし方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人との関わり方</td><td className="border border-slate-200 px-3 py-2">上司対応</td><td className="border border-slate-200 px-3 py-2">上司への報告や課題に対する改善に関する意見の述べ方</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人との関わり方</td><td className="border border-slate-200 px-3 py-2">部下マネジメント</td><td className="border border-slate-200 px-3 py-2">メンバーの動機付けや育成、持ち味を活かした業務の割り当てのし方</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「ポータブルスキル見える化ツール（職業能力診断ツール）」ポータブルスキルの要素の表（2026年12月21日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同省の説明では、「仕事のし方」は仕事の前工程から後工程のどこが得意かを、「人との関わり方」はマネジメントだけでなく経営層・上司・顧客など全方向の対人スキルを見るものとされています。プログラミング言語やクラウドの設計といった職種固有の専門スキルとは区別され、両方を組み合わせて職業能力をとらえる考え方です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ツールの仕組みと診断対象</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>9要素に合計29点（各要素最低1点）を、得意だと思う順に割り振って「持ち味」を入力します</li>
            <li>9要素それぞれについて、5段階の水準から自分に当てはまるものを選びます（複数当てはまる場合は一番高い水準）</li>
            <li>入力結果を、厚生労働省「職業能力評価基準」のホワイトカラー職種（9職種19職務×6職位＝114の職務・職位）のデータベースと比べ、構成比が近い5つの職務・職位を提示します</li>
            <li>職務には「情報システム」が含まれ、職位はスタッフ・シニアスタッフ・マネージャー・シニアマネージャー・スペシャリスト・シニアスペシャリストの6つです</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「キャリアコンサルタント等支援者向け活用教材」13・16〜18ページ、「診断結果の見方」。同資料には、この診断は自己評価にもとづく相対的な得意・不得意を示すもので、職種への適性を判定するものではないと記載されています。ツールはキャリアコンサルタント等の支援者が相談支援で使うことを前提としています。</p>
        </section>

        <section id="levels" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">9要素の5段階の水準（自分の水準を言葉にする基準）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            活用教材では、9要素それぞれに測定の尺度と5段階の水準が定義されています。職務経歴書で「調整力があります」と書くよりも、どの水準で発揮してきたかを示す方が、読み手は判断しやすくなります。次の表は、教材の定義から水準2・3・5を抜き出したものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要素</th><th className="border border-slate-200 px-3 py-2 text-left">測定の尺度</th><th className="border border-slate-200 px-3 py-2 text-left">水準2</th><th className="border border-slate-200 px-3 py-2 text-left">水準3</th><th className="border border-slate-200 px-3 py-2 text-left">水準5</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">現状の把握</td><td className="border border-slate-200 px-3 py-2">情報収集の範囲</td><td className="border border-slate-200 px-3 py-2">チームレベルの業務に必要な情報を収集・分析</td><td className="border border-slate-200 px-3 py-2">所属する部署に関連する業務に必要な情報を収集・分析</td><td className="border border-slate-200 px-3 py-2">業界全体の情報を収集し、自社に与える影響を多角的に分析</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">課題の設定</td><td className="border border-slate-200 px-3 py-2">解決困難度から見た課題のレベル</td><td className="border border-slate-200 px-3 py-2">決まった対応策で対応可能な問題</td><td className="border border-slate-200 px-3 py-2">既存の解決策から最適な方法を選択して対応可能な問題</td><td className="border border-slate-200 px-3 py-2">前例がなく、自ら仮説を立てて解決策を導き出す問題</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計画の立案</td><td className="border border-slate-200 px-3 py-2">関係者の影響範囲</td><td className="border border-slate-200 px-3 py-2">チームレベルの計画・施策</td><td className="border border-slate-200 px-3 py-2">所属する部署の計画・施策</td><td className="border border-slate-200 px-3 py-2">会社全体の計画・戦略</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">課題の遂行</td><td className="border border-slate-200 px-3 py-2">遂行方法の新規性</td><td className="border border-slate-200 px-3 py-2">大まかな指示を受け、既存の方法から最適な方法を選択</td><td className="border border-slate-200 px-3 py-2">既存の方法を自分なりに改善</td><td className="border border-slate-200 px-3 py-2">既存の方法がない場合に新しい方法を考案</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">状況への対応</td><td className="border border-slate-200 px-3 py-2">意思決定のレベル</td><td className="border border-slate-200 px-3 py-2">既存の方法やマニュアルに従って対応</td><td className="border border-slate-200 px-3 py-2">担当業務で既存の方法やマニュアルを変更して対応</td><td className="border border-slate-200 px-3 py-2">経営上のリスクを考慮し、マニュアルを超えた対応</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社内対応</td><td className="border border-slate-200 px-3 py-2">コミュニケーション相手の属性</td><td className="border border-slate-200 px-3 py-2">所属部署の人と合意を得るための交渉・折衝</td><td className="border border-slate-200 px-3 py-2">他部署の人に業務連絡や担当業務の説明</td><td className="border border-slate-200 px-3 py-2">他部署の人と新たな価値を生み出すためのコミュニケーション</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社外対応</td><td className="border border-slate-200 px-3 py-2">コミュニケーションの目的</td><td className="border border-slate-200 px-3 py-2">情報交換・情報収集</td><td className="border border-slate-200 px-3 py-2">業務を遂行するための連絡・調整</td><td className="border border-slate-200 px-3 py-2">新たな価値を生み出すためのコミュニケーション</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">上司対応</td><td className="border border-slate-200 px-3 py-2">コミュニケーションの複雑性</td><td className="border border-slate-200 px-3 py-2">直属の上司に定期的に進捗報告し、問題時に相談</td><td className="border border-slate-200 px-3 py-2">所属部署の管理職にチームの状況を報告し、改善策を提案</td><td className="border border-slate-200 px-3 py-2">経営層に自社の課題と改善策を提案</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">部下マネジメント</td><td className="border border-slate-200 px-3 py-2">マネジメントの責任範囲</td><td className="border border-slate-200 px-3 py-2">同僚や後輩に助言</td><td className="border border-slate-200 px-3 py-2">同僚や後輩に進捗管理をしながら指導</td><td className="border border-slate-200 px-3 py-2">会社のビジョンや経営戦略に基づき、権限委譲などで育成</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「キャリアコンサルタント等支援者向け活用教材」11〜12ページ「能力レベル定義」（表現は当サイトで一部短縮）。水準1と4は省略しています。教材では、水準の目安を「レベル3：グループやチームの中心メンバー」「レベル4：中小規模組織の責任者もしくは高度専門職」「レベル5：大規模組織の責任者もしくは最高度の専門職」としています（18ページ）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜40代で転職を考える場合、多くの要素で水準3（チームの中心）から水準4（中小規模組織の責任者または高度専門職）のどちらに当たるかが、応募するポジションの職位と合っているかを考える目安になります。ただし、要素ごとに水準がばらつくのは自然なことで、すべてを高くそろえる必要はありません。
          </p>
        </section>

        <section id="it-map" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">9要素をITエンジニアの職務に当てはめた対応表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の9要素は、ホワイトカラー職種全般を前提に定義されています。当サイトでは、ITエンジニアが職務経歴書や面接で使いやすいように、各要素がプロジェクトマネージャー・システムエンジニア・インフラエンジニアの業務のどの場面に現れやすいかを対応表にしました。場面の例は当サイトが要素の定義から当てはめたもので、公的な分類ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要素</th><th className="border border-slate-200 px-3 py-2 text-left">PM・PL の場面の例</th><th className="border border-slate-200 px-3 py-2 text-left">SE（設計・開発）の場面の例</th><th className="border border-slate-200 px-3 py-2 text-left">インフラ・SRE の場面の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">現状の把握</td><td className="border border-slate-200 px-3 py-2">プロジェクトの進捗・品質・コストの数値の収集と分析</td><td className="border border-slate-200 px-3 py-2">既存システムの仕様・業務フローの調査</td><td className="border border-slate-200 px-3 py-2">監視データやログからの傾向分析</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">課題の設定</td><td className="border border-slate-200 px-3 py-2">遅延や品質低下の根本原因の特定と対策テーマの設定</td><td className="border border-slate-200 px-3 py-2">要件の曖昧さや技術的負債の論点化</td><td className="border border-slate-200 px-3 py-2">障害の再発防止策・運用負荷削減のテーマ設定</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計画の立案</td><td className="border border-slate-200 px-3 py-2">WBS・マイルストーン・要員計画の作成</td><td className="border border-slate-200 px-3 py-2">設計・実装・テストの作業計画と見積り</td><td className="border border-slate-200 px-3 py-2">移行計画・キャパシティ計画の作成</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">課題の遂行</td><td className="border border-slate-200 px-3 py-2">スケジュール管理と関係者間の調整</td><td className="border border-slate-200 px-3 py-2">納期内での実装・レビュー対応</td><td className="border border-slate-200 px-3 py-2">計画停止作業や移行作業の完遂</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">状況への対応</td><td className="border border-slate-200 px-3 py-2">仕様変更・要員の離脱時の計画の組み直し</td><td className="border border-slate-200 px-3 py-2">本番不具合発生時の原因調査と暫定対応</td><td className="border border-slate-200 px-3 py-2">障害発生時の一次対応とエスカレーション判断</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社内対応</td><td className="border border-slate-200 px-3 py-2">経営層・営業・他部署への報告と合意形成</td><td className="border border-slate-200 px-3 py-2">他チームとのインターフェース調整</td><td className="border border-slate-200 px-3 py-2">開発チームとの運用ルールの合意</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社外対応</td><td className="border border-slate-200 px-3 py-2">顧客との要件・費用・納期の交渉</td><td className="border border-slate-200 px-3 py-2">顧客へのデモ・仕様説明、ベンダーとの技術調整</td><td className="border border-slate-200 px-3 py-2">クラウド事業者・保守ベンダーとの調整</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">上司対応</td><td className="border border-slate-200 px-3 py-2">プロジェクトの状況報告とリスクの事前相談</td><td className="border border-slate-200 px-3 py-2">設計方針の提案と判断材料の提示</td><td className="border border-slate-200 px-3 py-2">運用改善・投資の提案</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">部下マネジメント</td><td className="border border-slate-200 px-3 py-2">メンバーの役割分担と育成</td><td className="border border-slate-200 px-3 py-2">後輩のコードレビュー・指導</td><td className="border border-slate-200 px-3 py-2">当番体制の設計と手順の教育</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成。職務の具体的な内容は<Link href="/knowledge/project-manager/" className="text-blue-600 hover:underline">プロジェクトマネージャー</Link>・<Link href="/knowledge/se/" className="text-blue-600 hover:underline">SE</Link>・<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニア</Link>の各記事で解説しています。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">職務経歴書への書き方の型</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            対応表の場面に、前節の水準を組み合わせると、ポータブルスキルを具体的に書きやすくなります。当サイトでは、次の3点をそろえて書くことをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>どの要素か（例：社外対応）</li>
            <li>相手・範囲（例：顧客の情報システム部門と業務部門の双方）＝水準の判断材料</li>
            <li>結果を示す数値や事実（例：要件の確定時期、対応した件数、手戻りの削減など、実際に記録が残っているもの）</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            数値は社内の記録などで確かめられるものだけを書き、推測で補わないことが大切です。職務経歴書全体の書き方は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>、自己PRへの落とし込みは<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方</Link>、強みの洗い出しは<Link href="/knowledge/self-analysis/" className="text-blue-600 hover:underline">自己分析</Link>で詳しく扱っています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業は中途採用で何を見ているか（転職者実態調査の当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年転職者実態調査」の事業所調査は、転職者がいる事業所に、職種ごとに転職者を採用した理由を3つまで尋ねています（2025年10月1日現在）。プログラマーやシステムエンジニアが含まれる「専門的・技術的な仕事」を中心に、ポータブルスキルに近い選択肢（職場への適応力、幅広い人脈）と専門性に関する選択肢を当サイトで並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">専門知識・能力がある</th><th className="border border-slate-200 px-3 py-2 text-right">経験を活かし即戦力になる</th><th className="border border-slate-200 px-3 py-2 text-right">職場への適応力がある</th><th className="border border-slate-200 px-3 py-2 text-right">幅広い人脈を期待できる</th><th className="border border-slate-200 px-3 py-2 text-right">離職者の補充</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">管理的な仕事（総数）</td><td className="border border-slate-200 px-3 py-2 text-right">50.2％</td><td className="border border-slate-200 px-3 py-2 text-right">60.7％</td><td className="border border-slate-200 px-3 py-2 text-right">19.1％</td><td className="border border-slate-200 px-3 py-2 text-right">13.1％</td><td className="border border-slate-200 px-3 py-2 text-right">30.9％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">専門的・技術的な仕事（総数）</td><td className="border border-slate-200 px-3 py-2 text-right">51.2％</td><td className="border border-slate-200 px-3 py-2 text-right">64.1％</td><td className="border border-slate-200 px-3 py-2 text-right">27.6％</td><td className="border border-slate-200 px-3 py-2 text-right">3.1％</td><td className="border border-slate-200 px-3 py-2 text-right">44.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的・技術的な仕事（令和2年調査）</td><td className="border border-slate-200 px-3 py-2 text-right">52.7％</td><td className="border border-slate-200 px-3 py-2 text-right">66.1％</td><td className="border border-slate-200 px-3 py-2 text-right">26.7％</td><td className="border border-slate-200 px-3 py-2 text-right">3.9％</td><td className="border border-slate-200 px-3 py-2 text-right">44.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的・技術的な仕事（1,000人以上）</td><td className="border border-slate-200 px-3 py-2 text-right">86.1％</td><td className="border border-slate-200 px-3 py-2 text-right">86.2％</td><td className="border border-slate-200 px-3 py-2 text-right">29.0％</td><td className="border border-slate-200 px-3 py-2 text-right">4.7％</td><td className="border border-slate-200 px-3 py-2 text-right">43.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">専門的・技術的な仕事（5〜29人）</td><td className="border border-slate-200 px-3 py-2 text-right">49.3％</td><td className="border border-slate-200 px-3 py-2 text-right">64.6％</td><td className="border border-slate-200 px-3 py-2 text-right">29.6％</td><td className="border border-slate-200 px-3 py-2 text-right">3.4％</td><td className="border border-slate-200 px-3 py-2 text-right">40.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査の概況」事業所調査 表4（3つまでの複数回答。該当する職種で転職者を採用した事業所＝100とした割合）。このほかの選択肢は「新卒者の採用が困難なため」（専門的・技術的な仕事の総数11.6％）、「親会社・関連会社からの要請のため」（1.0％）、「その他」（4.8％）です。並べ替えは当サイト。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            専門的・技術的な仕事では「経験を活かし即戦力になるから」64.1％と「専門知識・能力があるから」51.2％が上位で、専門性と経験が採用理由の中心です。そのうえで、「職場への適応力があるから」は27.6％で、管理的な仕事（19.1％）より8.5ポイント高くなっています（当サイト算出）。一方、「幅広い人脈を期待できるから」は管理的な仕事で13.1％と、専門的・技術的な仕事（3.1％）より10.0ポイント高い値でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            事業所規模で比べると、専門的・技術的な仕事の「専門知識・能力があるから」は1,000人以上で86.1％、5〜29人で49.3％と36.8ポイントの差がある一方、「職場への適応力があるから」は29.0％と29.6％でほぼ同じでした。令和2年調査（26.7％）からも大きくは変わっていません。統計から読み取れる範囲では、適応力は事業所の規模にかかわらず一定の割合で採用理由に挙がる能力といえますが、選択肢の「職場への適応力」が厚生労働省のポータブルスキル9要素と同じものを指すわけではない点に注意が必要です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">賃金を決める際に考慮される要素</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">これまでの経験・能力・知識</th><th className="border border-slate-200 px-3 py-2 text-right">年齢</th><th className="border border-slate-200 px-3 py-2 text-right">前職の賃金</th><th className="border border-slate-200 px-3 py-2 text-right">免許・資格</th><th className="border border-slate-200 px-3 py-2 text-right">賃金の世間相場</th><th className="border border-slate-200 px-3 py-2 text-right">学歴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">総数（全産業）</td><td className="border border-slate-200 px-3 py-2 text-right">59.2％</td><td className="border border-slate-200 px-3 py-2 text-right">35.3％</td><td className="border border-slate-200 px-3 py-2 text-right">27.0％</td><td className="border border-slate-200 px-3 py-2 text-right">30.6％</td><td className="border border-slate-200 px-3 py-2 text-right">34.2％</td><td className="border border-slate-200 px-3 py-2 text-right">12.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">81.3％</td><td className="border border-slate-200 px-3 py-2 text-right">50.8％</td><td className="border border-slate-200 px-3 py-2 text-right">50.7％</td><td className="border border-slate-200 px-3 py-2 text-right">15.1％</td><td className="border border-slate-200 px-3 py-2 text-right">28.4％</td><td className="border border-slate-200 px-3 py-2 text-right">10.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年転職者実態調査の概況」事業所調査 表5（複数回答、転職者がいる事業所＝100）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業では、転職者の賃金を決める際に「これまでの経験・能力・知識」を考慮した事業所が81.3％で、「免許・資格」の15.1％の約5.4倍でした（全産業では約1.9倍、当サイト算出）。資格の有無よりも、これまでの経験の中身が評価と賃金に反映されやすい傾向がうかがえます。経験の中身を伝える際に、専門スキルとあわせてポータブルスキルの水準を示すことが役立つと当サイトでは考えています。採用理由から志望動機を組み立てる方法は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の書き方</Link>で解説しています。
          </p>
        </section>

        <section id="dss" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITエンジニアの専門スキル標準との関係（IPA デジタルスキル標準）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの専門スキルの公的な目安としては、IPAの「デジタルスキル標準（DSS）」があります。DX推進スキル標準の共通スキルリストは67のスキル項目からなり、そのうち6項目が「パーソナルスキル」です。パーソナルスキルは、ビジネスアーキテクト、データサイエンティスト、ソフトウェアエンジニア（フロントエンド・バックエンド・クラウドエンジニア／SRE など）、サイバーセキュリティを含む全17ロールで、重要度が「z（役割や状況に応じた実践力が必要）」とされています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">DSS のパーソナルスキル</th><th className="border border-slate-200 px-3 py-2 text-left">DSS の説明（要旨）</th><th className="border border-slate-200 px-3 py-2 text-left">近いポータブルスキルの要素（当サイトの対応付け）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">リーダーシップ（ヒューマンスキル）</td><td className="border border-slate-200 px-3 py-2">関係者が参画しやすいチームを作り、強み・関心を踏まえてタスク遂行を働きかける</td><td className="border border-slate-200 px-3 py-2">部下マネジメント、社内対応</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コラボレーション（ヒューマンスキル）</td><td className="border border-slate-200 px-3 py-2">意見の対立や矛盾を引き出して論点を深め、多様な人たちの間で合意をとって協働する</td><td className="border border-slate-200 px-3 py-2">社内対応、社外対応</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ゴール設定（コンセプチュアルスキル）</td><td className="border border-slate-200 px-3 py-2">問題提起を通じて目的と最終到達点を設定し、達成イメージをビジョンとして描く</td><td className="border border-slate-200 px-3 py-2">課題の設定、計画の立案</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">創造的な問題解決（コンセプチュアルスキル）</td><td className="border border-slate-200 px-3 py-2">複数の専門性や顧客の動向を踏まえ、斬新なアイデアで創造的に問題を解決する</td><td className="border border-slate-200 px-3 py-2">課題の設定、課題の遂行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">批判的思考（コンセプチュアルスキル）</td><td className="border border-slate-200 px-3 py-2">情報を鵜呑みにせず評価し、合理的なプロセスで思考する</td><td className="border border-slate-200 px-3 py-2">現状の把握</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">適応力（コンセプチュアルスキル）</td><td className="border border-slate-200 px-3 py-2">変化に適応し、短いサイクルでフィードバックを反映して改善する。新たに必要なスキルを把握し学習する</td><td className="border border-slate-200 px-3 py-2">状況への対応</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「デジタルスキル標準 ver.2.0」DX推進スキル標準 共通スキルリスト（スキル項目一覧、スキルマッピング）。説明は当サイトで要約。右列の対応付けは当サイトによるもので、IPA・厚生労働省が示したものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この対応付けから、ITエンジニア向けのスキル標準でも、職種を問わず求められる能力が専門スキルとは別の枠で定義されていることがわかります。DSSのパーソナルスキルのうち「批判的思考」については<Link href="/knowledge/logical-thinking/" className="text-blue-600 hover:underline">ロジカルシンキングとは</Link>、対人面は<Link href="/knowledge/se-communication/" className="text-blue-600 hover:underline">SEのコミュニケーション能力</Link>で詳しく扱っています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ポータブルスキルを伸ばす・示すための進め方</h3>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>9要素それぞれについて、教材の5段階の水準のうち現在どこに当たるかを書き出します（厚生労働省の見える化ツールを使う方法もあります）</li>
            <li>応募先の職位（例：シニアスタッフ相当か、マネージャー相当か）で求められそうな水準と比べ、差がある要素を確かめます</li>
            <li>差がある要素は、現職で担当範囲を一段広げる（他部署との調整、計画の立案範囲の拡大など）ことで経験を積みます</li>
            <li>専門スキルの学び直しは<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリング</Link>、中長期の方向づけは<Link href="/knowledge/career-plan/" className="text-blue-600 hover:underline">キャリアプランの立て方</Link>を参考にしてください</li>
          </ol>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月21日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「ポータブルスキル見える化ツール（職業能力診断ツール）」（ポータブルスキルの要素の表）：<a href="https://www.mhlw.go.jp/stf/newpage_23112.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_23112.html</a></li>
            <li>厚生労働省「ポータブルスキル見える化ツール 診断結果の見方」（1ページ、19の職務と6つの役割）：<a href="https://www.mhlw.go.jp/content/11800000/000900493.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11800000/000900493.pdf</a></li>
            <li>厚生労働省人材開発統括官「ポータブルスキル見える化ツール キャリアコンサルタント等支援者向け活用教材 Ver1.0」（資料内10ページ 定義、11〜12ページ 能力レベル定義、13ページ 診断対象、16ページ 算出方法、17〜18ページ 入力方法）：<a href="https://www.mhlw.go.jp/content/11800000/000935264.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11800000/000935264.pdf</a></li>
            <li>職業情報提供サイト（job tag）「ポータブルスキル見える化ツール」入口（厚生労働省のページに掲載のリンク）：<a href="https://shigoto.mhlw.go.jp/User/VocationalAbilityDiagnosticTool/Step1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://shigoto.mhlw.go.jp/User/VocationalAbilityDiagnosticTool/Step1</a></li>
            <li>厚生労働省「職業能力評価基準」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/ability_skill/syokunou/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/ability_skill/syokunou/index.html</a></li>
            <li>厚生労働省「令和7年転職者実態調査の概況」事業所調査（表4 職種、事業所規模、転職者を採用した理由別事業所割合／表5 転職者の賃金決定の際に考慮した要素別事業所割合）：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-1-02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-1-02.pdf</a></li>
            <li>厚生労働省「令和7年転職者実態調査の概況」（掲載ページ）：<a href="https://www.mhlw.go.jp/toukei/list/6-18c-r07.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/6-18c-r07.html</a></li>
            <li>独立行政法人情報処理推進機構（IPA）「デジタルスキル標準 ver.2.0」DX推進スキル標準 共通スキルリスト（スキル項目一覧・スキルマッピング）：<a href="https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss-p_ver2.0_skilllist.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss-p_ver2.0_skilllist.xlsx</a></li>
            <li>IPA「デジタルスキル標準」ダウンロードページ：<a href="https://www.ipa.go.jp/jinzai/skill-standard/dss/download.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/jinzai/skill-standard/dss/download.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "職務経歴書の書き方", href: "/knowledge/resume/" },
              { name: "自己PRの書き方", href: "/knowledge/self-pr/" },
              { name: "ロジカルシンキングとは", href: "/knowledge/logical-thinking/" },
              { name: "SEのコミュニケーション能力", href: "/knowledge/se-communication/" },
              { name: "リスキリングとは", href: "/knowledge/reskilling/" },
              { name: "キャリアプランの立て方", href: "/knowledge/career-plan/" },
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
