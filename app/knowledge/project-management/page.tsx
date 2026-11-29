import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ITプロジェクトマネジメントとは｜PMBOK第8版と規模別のQCD遵守状況【2026年】";
const DESCRIPTION =
  "ITプロジェクトマネジメントの知識体系と成否のデータを一次資料で整理しました。PMBOKガイド第6版・第7版・第8版の構成の対応、IPA試験シラバスの42項目、JUAS調査の規模別の品質・予算・工期の遵守状況（500人月以上は工期遅延47.8％）を当サイトで集計しています。";
const URL = "/knowledge/project-management/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "プロジェクトマネジメントの定義と主な知識体系" },
  { id: "pmbok", label: "PMBOKガイド第6版・第7版・第8版の構成の対応（当サイト整理）" },
  { id: "standards", label: "国際規格・JIS・共通フレーム2013での位置づけ" },
  { id: "syllabus", label: "IPAプロジェクトマネージャ試験シラバスの知識項目（当サイト集計）" },
  { id: "qcd", label: "ITプロジェクトの品質・予算・工期の遵守状況（規模別・当サイト集計）" },
  { id: "trend", label: "10年前（2016年度）との比較（当サイト算出）" },
  { id: "causes", label: "予定どおりにならなかった要因" },
  { id: "caution", label: "数値をお読みいただく際の注意点" },
  { id: "related", label: "プロジェクトマネジメントに関する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "プロジェクトマネジメントとは何ですか？",
    a: "プロジェクトの目的を達成するために、立ち上げから計画、実行、管理、終結までの活動を組み立てて進めることです。IPAのプロジェクトマネージャ試験シラバス（Ver.7.1）は、プロジェクトを「定められた目的を実現するために遂行する，開始日と終了日のある，独自性をもった，マネジメントする活動で構成されるプロセスの集合」と説明しています。手法や用語は、PMIのPMBOKガイドや、国際規格ISO 21502:2020（プロジェクトマネジメントの手引）などで体系化されています。",
  },
  {
    q: "PMBOKガイドの最新版は何版ですか？",
    a: "2026年11月30日時点の最新版は第8版です。PMI日本支部によると、英語電子版は2025年11月13日にリリースされました。日本語版は、PMI日本支部オンラインショップで紙版の発売日が2026年11月5日と記載され、PMIの会員向けダウンロードは2026年11月10日に正式リリースとなっています。第8版は6つの原則と、40のプロセスを含む7つのパフォーマンス領域で構成されています。",
  },
  {
    q: "PMBOKガイド第7版と第8版の違いは何ですか？",
    a: "PMI日本支部の書籍紹介によると、第7版は12個の原理・原則と8個のパフォーマンス領域を示していました。第8版は、第7版の原則とパフォーマンス領域の基盤を維持しながら、原則を6つに簡素化し、パフォーマンス領域を7つに整理しています。また、第7版では本体から外れていたプロセスの記述について、第8版では「プロセス群」を「重点分野」として再導入し、40のプロセスを含めています。付属文書では、PMO・人工知能・調達が扱われています。",
  },
  {
    q: "ITプロジェクトはどのくらいの割合で予定どおりに終わっていますか？",
    a: "JUAS「企業IT動向調査報告書2026」（2025年度調査）では、工期が「予定より早期に完了」または「予定どおり完了」だった割合は、10人月未満のプロジェクトで50.6％、500人月以上のプロジェクトで19.9％でした（当サイト算出）。「予定より遅延」は10人月未満で9.6％、500人月以上で47.8％です。品質・予算・工期のいずれも、規模が大きいほど良好な割合が低く、不良の割合が高い傾向が示されています。",
  },
  {
    q: "ITプロジェクトが予定どおりにならない主な原因は何ですか？",
    a: "同調査で、品質に不満、予算が超過、工期が遅延と回答した企業に要因を尋ねた結果（複数回答）では、「計画時の考慮不足」（品質48.8％・予算51.0％・工期52.5％）、「想定以上の現行業務・システムの複雑さ」（同48.8％・51.4％・48.8％）が品質・予算・工期に共通して高い割合でした。品質では「ベンダーのスキル不足」が59.9％と最も高くなっています。",
  },
  {
    q: "プロジェクトマネジメントの知識はどのように身につければよいですか？",
    a: "JUASの同調査で、企業がプロジェクトマネジメント担当の育成に取り組んでいる内容を自由回答で集計した結果では、OJT（131件）と研修・資格（120件）が多く、PMBOKなどの体系的な知識の習得やPM標準の制定（知識・スキル整理、14件）も挙げられています。体系的な知識の確認には、IPAのプロジェクトマネージャ試験やPMIのPMP資格の学習範囲も参考になります。試験・資格の詳細は、当サイトの各記事でご説明しています。",
  },
];

const pmbokRows = [
  {
    item: "日本語版の発売（紙版）",
    v6: "本記事では確認していません",
    v7: "2021年10月26日",
    v8: "2026年11月5日（会員向けダウンロードの正式リリースは2026年11月10日）",
  },
  {
    item: "英語版のリリース",
    v6: "本記事では確認していません",
    v7: "本記事では確認していません",
    v8: "英語電子版 2025年11月13日",
  },
  {
    item: "中心となる構成",
    v6: "5つのプロセス群（立上げ・計画・実行・監視・コントロール・終結）と49のプロセス（PMI日本支部の説明による）",
    v7: "12個の原理・原則と8個のプロジェクト・パフォーマンス領域",
    v8: "6つの原則と7つのプロジェクトマネジメント・パフォーマンス領域",
  },
  {
    item: "プロセスの扱い",
    v6: "第6版のプロセスアプローチを基にした『プロセス群：実務ガイド』で、49のプロセスとインプット、ツールと技法、アウトプットを解説",
    v7: "本体の目次にプロセス群の章はなし。プロセス群は別冊『プロセス群：実務ガイド』（日本語版2023年12月4日発売）で49のプロセスを解説",
    v8: "「プロセス群」を「重点分野」として再導入。7つのパフォーマンス領域に40のプロセスを含む",
  },
  {
    item: "ツール・技法に関する章",
    v6: "本記事では確認していません",
    v7: "「モデル、方法、作成物」",
    v8: "「インプットとアウトプット」「ツールと技法」",
  },
  {
    item: "テーラリング（自組織に合わせた調整）",
    v6: "本記事では確認していません",
    v7: "独立した章として設置",
    v8: "独立した章として設置",
  },
  {
    item: "付属文書で扱うテーマ（抜粋）",
    v6: "本記事では確認していません",
    v7: "本記事では確認していません",
    v8: "プロジェクトマネジメント・オフィス、人工知能、調達、『PMBOKガイド』の進化",
  },
];

const standardRows = [
  {
    name: "ISO 21502:2020",
    title: "プロジェクト，プログラム及びポートフォリオマネジメント－プロジェクトマネジメントの手引",
    date: "2020年12月22日発行",
    note: "ISO/TC 258。英・日対訳版あり",
  },
  {
    name: "ISO 21500:2021",
    title: "プロジェクト，プログラム及びポートフォリオマネジメント－コンテキスト及び概念",
    date: "2021年3月16日発行",
    note: "ISO/TC 258。英・日対訳版あり",
  },
  {
    name: "JIS Q 21500:2018",
    title: "プロジェクトマネジメントの手引",
    date: "2018年3月20日制定・2022年6月20日確認",
    note: "状態は有効。対応国際規格はISO 21500:2012（IDT：一致）",
  },
];

const projectProcessRows = [
  "5.1 プロジェクト計画プロセス",
  "5.2 プロジェクトアセスメント及び制御プロセス",
  "5.3 意思決定管理プロセス",
  "5.4 リスク管理プロセス",
  "5.5 構成管理プロセス",
  "5.6 ソフトウェア構成管理プロセス",
  "5.7 情報管理プロセス",
  "5.8 測定プロセス",
];

const syllabusRows = [
  {
    major: "1 プロジェクト立ち上げ",
    count: 5,
    items: "個別システム化計画の作成／個別システム化計画の承認／プロジェクト憲章の作成／ステークホルダの特定／プロジェクトチームの編成",
  },
  {
    major: "2 プロジェクトの計画",
    count: 17,
    items: "プロジェクト計画の作成／システム開発アプローチの選択／スコープの定義／WBSの作成／活動の定義／資源の見積り／プロジェクト組織の定義／活動の順序付け／活動期間の見積り／スケジュールの作成／コストの見積り／予算の作成／リスクの特定／リスクの評価／品質の計画／調達の計画／コミュニケーションの計画",
  },
  {
    major: "3 プロジェクトの実行",
    count: 7,
    items: "プロジェクト作業の指揮／ステークホルダのマネジメント／プロジェクトチームの開発／リスクへの対応／品質保証の遂行／供給者の選定／情報の配布",
  },
  {
    major: "4 プロジェクトの管理",
    count: 11,
    items: "プロジェクト作業の管理／変更の管理／スコープの管理／資源の管理／プロジェクトチームのマネジメント／スケジュールの管理／コストの管理／リスクの管理／品質管理の遂行／調達の運営管理／コミュニケーションのマネジメント",
  },
  {
    major: "5 プロジェクトの終結",
    count: 2,
    items: "プロジェクトフェーズ又はプロジェクトの終結／得た教訓の収集",
  },
];

const qcdRows = [
  { size: "10人月未満", qGood: "42.3％", qBad: "5.4％", cGood: "50.7％", cBad: "6.0％", dGood: "50.6％", dBad: "9.6％" },
  { size: "10〜50人月未満", qGood: "36.8％", qBad: "8.2％", cGood: "42.9％", cBad: "10.4％", dGood: "36.9％", dBad: "16.2％" },
  { size: "50〜100人月未満", qGood: "26.6％", qBad: "15.6％", cGood: "31.8％", cBad: "19.6％", dGood: "25.3％", dBad: "25.4％" },
  { size: "100〜500人月未満", qGood: "20.0％", qBad: "26.0％", cGood: "24.5％", cBad: "36.2％", dGood: "20.2％", dBad: "38.8％" },
  { size: "500人月以上", qGood: "19.3％", qBad: "29.6％", cGood: "23.1％", cBad: "42.2％", dGood: "19.9％", dBad: "47.8％" },
];

const gapRows = [
  { item: "品質", good: "23.0ポイント", bad: "約5.5倍（5.4％→29.6％）" },
  { item: "予算", good: "27.6ポイント", bad: "約7.0倍（6.0％→42.2％）" },
  { item: "工期", good: "30.7ポイント", bad: "約5.0倍（9.6％→47.8％）" },
];

const trendRows = [
  { item: "品質「不満」", size: "100人月未満", y16: "7.8％", y25: "8.8％", diff: "+1.0" },
  { item: "品質「不満」", size: "100〜500人月未満", y16: "13.2％", y25: "26.0％", diff: "+12.8" },
  { item: "品質「不満」", size: "500人月以上", y16: "24.0％", y25: "29.6％", diff: "+5.6" },
  { item: "予算「予定より超過」", size: "100人月未満", y16: "10.4％", y25: "10.8％", diff: "+0.4" },
  { item: "予算「予定より超過」", size: "100〜500人月未満", y16: "21.6％", y25: "36.2％", diff: "+14.6" },
  { item: "予算「予定より超過」", size: "500人月以上", y16: "41.1％", y25: "42.2％", diff: "+1.1" },
  { item: "工期「予定より遅延」", size: "100人月未満", y16: "14.3％", y25: "15.7％", diff: "+1.4" },
  { item: "工期「予定より遅延」", size: "100〜500人月未満", y16: "25.1％", y25: "38.8％", diff: "+13.7" },
  { item: "工期「予定より遅延」", size: "500人月以上", y16: "44.5％", y25: "47.8％", diff: "+3.3" },
];

const causeRows = [
  { cause: "計画時の考慮不足", q: "48.8％", c: "51.0％", d: "52.5％" },
  { cause: "想定以上の現行業務・システムの複雑さ", q: "48.8％", c: "51.4％", d: "48.8％" },
  { cause: "仕様変更の多発", q: "30.2％", c: "48.6％", d: "42.4％" },
  { cause: "社員のスキル不足", q: "44.8％", c: "31.8％", d: "46.5％" },
  { cause: "ベンダーのスキル不足", q: "59.9％", c: "27.8％", d: "37.0％" },
  { cause: "開発体制のリソース不足", q: "28.5％", c: "21.2％", d: "29.3％" },
  { cause: "想定外の外的要因", q: "9.3％", c: "22.9％", d: "20.9％" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function ProjectManagementPage() {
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
          { name: "ITプロジェクトマネジメントとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          ITプロジェクトマネジメントとは｜PMBOK第8版の構成と規模別の品質・予算・工期の遵守状況
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式資料の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ITプロジェクトマネジメントとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>プロジェクトの目的を達成するために、立ち上げ・計画・実行・管理・終結の各活動を組み立てて進めることです。手法と用語は、PMIのPMBOKガイドや国際規格ISO 21502:2020などで体系化されています。当サイトでは、知識体系の構成と、日本企業のITプロジェクトの成否のデータを一次資料から整理しました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・PMBOKガイドの最新版は第8版です（英語電子版2025年11月13日、日本語紙版2026年11月5日発売）。6つの原則と、40のプロセスを含む7つのパフォーマンス領域で構成されています。第7版は12の原理・原則と8つのパフォーマンス領域でした</li>
              <li>・IPAのプロジェクトマネージャ試験シラバス（Ver.7.1）は、立ち上げから終結までの5つの大項目に42の小項目を定めています（当サイト集計）</li>
              <li>・JUAS「企業IT動向調査報告書2026」では、工期が予定どおり以上だった割合は10人月未満で50.6％、500人月以上で19.9％でした。500人月以上では予算超過42.2％、工期遅延47.8％です（当サイト算出を含む）</li>
              <li>・予定どおりにならなかった要因は、「計画時の考慮不足」「想定以上の現行業務・システムの複雑さ」が品質・予算・工期に共通して約5割でした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、プロジェクトマネジメントの「手法・知識体系」と「ITプロジェクトの成否のデータ」に絞ってご説明します。PMI日本支部が公開しているPMBOKガイドの書籍情報、日本規格協会の規格情報、IPAの共通フレーム2013と試験シラバス、一般社団法人日本情報システム・ユーザー協会（JUAS）の「企業IT動向調査報告書2026」を確認し、版ごとの構成の対応表と、プロジェクト規模別の品質・予算・工期の比較表を当サイトで作成しました。プロジェクトマネージャーという職種の役割や資格者数は、<Link href="/knowledge/project-manager/" className="text-blue-600 hover:underline">プロジェクトマネージャーとは</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["PMI日本支部「『PMBOKガイド』第8版の勉強会メンバー募集」「PMI標準類の日本語版ダウンロード・サービス」「2025年度アニュアルレポート」", "PMI日本支部オンラインショップ（PMBOKガイド第7版・第8版、プロセス群：実務ガイドの書籍情報）", "日本規格協会 Webdesk（ISO 21502:2020、ISO 21500:2021、JIS Q 21500:2018）", "IPA「共通フレーム2013」第3部 抜粋", "IPA「プロジェクトマネージャ試験（レベル4）シラバス Ver.7.1」", "JUAS「企業IT動向調査報告書2026」（2026年3月31日発行）"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">プロジェクトマネジメントの定義と主な知識体系</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAのプロジェクトマネージャ試験シラバス（Ver.7.1）は、プロジェクトを「定められた目的を実現するために遂行する，開始日と終了日のある，独自性をもった，マネジメントする活動で構成されるプロセスの集合」と説明しています。日常の運用業務と異なり、期限と目的が決まっていて、毎回条件が異なる点が特徴です。そのため、範囲・スケジュール・コスト・品質・リスク・関係者などを計画し、進捗に合わせて調整する手法が体系化されてきました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本のITエンジニアが参照する主な知識体系は、次の3系統です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>PMBOKガイド</strong>：米国のPMI（Project Management Institute）が発行する知識体系ガイドです。PMP資格の学習範囲の基礎になっています</li>
            <li><strong>ISO 21502・JIS Q 21500</strong>：国際標準化機構（ISO）の規格と、それに対応する日本産業規格です。業種を問わないプロジェクトマネジメントの手引として位置づけられています</li>
            <li><strong>IPAの共通フレーム2013・試験シラバス</strong>：日本のソフトウェア開発の取引で用いられる作業の枠組みと、国家試験で問われる知識・技能の細目です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            JUASの「企業IT動向調査報告書2026」でも、企業がプロジェクトマネジメント担当を育成する取組みとして、「PMBOK のような標準もあり、それと合わせて体系的な知識・スキルの整理を行っている企業も多い」と報告されています。ウォーターフォール型とアジャイル型の違いは、<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>でご説明しています。
          </p>
        </section>

        <section id="pmbok" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PMBOKガイド第6版・第7版・第8版の構成の対応（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PMBOKガイドは版によって構成が大きく変わっています。第6版はプロセスを中心とした構成でしたが、第7版は原理・原則とパフォーマンス領域を中心とした構成に改められ、第8版ではその基盤を維持したうえでプロセスの記述が再び加えられました。PMI日本支部が公開している書籍情報をもとに、版ごとの構成を当サイトで対応表にまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>第6版</th>
                  <th className={th}>第7版</th>
                  <th className={th}>第8版</th>
                </tr>
              </thead>
              <tbody>
                {pmbokRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.v6}</td>
                    <td className={td}>{r.v7}</td>
                    <td className={td}>{r.v8}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：第8版の英語電子版のリリース日と6つの原理・原則はPMI日本支部「『PMBOKガイド』第8版の勉強会メンバー募集」、日本語版の正式リリースは同「PMI標準類の日本語版ダウンロード・サービス」、第7版・第8版の発売日・構成・目次はPMI日本支部オンラインショップの各書籍ページ、第6版のプロセス群とプロセス数は同ショップの『プロセス群：実務ガイド』の書籍ページおよびPMI日本支部「2025年度アニュアルレポート」（「PMBOK®ガイド第6版のプロセスアプローチを基に、5つのプロセス群と49のプロセスを体系的に解説」）によります。表の整理は当サイトによるものです（2026年11月30日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            表から読み取れる点は次のとおりです（当サイトの整理）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>原則の数は第7版の12から第8版の6へ、パフォーマンス領域は8から7へ減りました。PMI日本支部の書籍情報では、第8版は「効果的なプロジェクトマネジメントを導く、実行可能な6つの原則に簡素化」したと説明されています</li>
            <li>第7版では本体の目次からプロセス群の章がなくなり、49のプロセスは別冊の『プロセス群：実務ガイド』で扱われていました。第8版では「プロセス群」が「重点分野」として再導入され、40のプロセスがパフォーマンス領域に統合されています</li>
            <li>第8版のプロセス数（40）と第6版のプロセス数（49）は、プロセスの区切り方が異なるため、単純に「9プロセス減った」と比べることはできません</li>
            <li>PMI日本支部の2025年度アニュアルレポートは、第8版について「第7版の原則とパフォーマンス領域の基盤を維持しながら、より実践的な形に簡素化・明確化」し、「AI、PMO、調達に関する内容の拡充」を行ったと紹介しています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            PMBOKガイドの本文は有料の書籍またはPMI会員向けの提供であるため、本記事では個々の原則やパフォーマンス領域の名称の訳語は掲載していません。学習や資格取得の際は、受験する時点の試験が準拠する版を、PMIの公式情報でご確認ください。PMP資格の受験要件は<Link href="/cert/pmp/" className="text-blue-600 hover:underline">PMP資格</Link>でご説明しています。
          </p>
        </section>

        <section id="standards" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国際規格・JIS・共通フレーム2013での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            プロジェクトマネジメントは、ISOの技術委員会ISO/TC 258で国際規格として扱われています。日本規格協会のWebdeskで確認した規格の状況は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>規格番号</th>
                  <th className={th}>名称</th>
                  <th className={th}>発行・制定</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {standardRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.title}</td>
                    <td className={td}>{r.date}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：日本規格協会 Webdesk の各規格ページ（2026年11月30日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            JIS Q 21500:2018の規格概要は、「公共，民間又は地域の組織を含むあらゆる種類の組織が，複雑さ，規模又は期間に関係なく，あらゆる種類のプロジェクトに使用するプロジェクトマネジメントの手引を示す」としています。JIS Q 21500:2018が一致している国際規格はISO 21500:2012で、ISO側では、手引の内容がISO 21502:2020に、概念の説明がISO 21500:2021に分かれています。JIS Q 21500:2018とISO 21502:2020では元になった版が異なる点にご注意ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの共通フレーム2013は、ソフトウェア・システムのライフサイクルの作業項目を規定した枠組みで、プロジェクトの管理に関する作業を「5. プロジェクトプロセス」としてまとめています。共通フレーム2013第3部のプロセス体系図に掲載されている項目は次の8つです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            {projectProcessRows.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：IPA「共通フレーム2013」第3部 抜粋（共通フレームとガイダンス）。</p>
          <p className="text-slate-600 leading-relaxed">
            同資料は、プロジェクト計画プロセスについて「システム又はソフトウェア製品の構築に係るプロジェクトだけでなく，新しい事業又は業務を構築するためのプロジェクト全体に利用するとよい」としています。要件定義や設計などの工程（テクニカルプロセス）の範囲は、<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程とは</Link>でご説明しています。
          </p>
        </section>

        <section id="syllabus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IPAプロジェクトマネージャ試験シラバスの知識項目（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAが2023年12月25日に掲載したプロジェクトマネージャ試験（レベル4）シラバス Ver.7.1は、ITプロジェクトのマネジメントで求められる知識・技能を、プロジェクトの流れに沿った5つの大項目で整理しています。大項目ごとの小項目を当サイトで数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>大項目</th>
                  <th className={`${th} text-right`}>小項目の数</th>
                  <th className={th}>小項目</th>
                </tr>
              </thead>
              <tbody>
                {syllabusRows.map((r) => (
                  <tr key={r.major}>
                    <td className={td}>{r.major}</td>
                    <td className={`${td} text-right`}>{r.count}</td>
                    <td className={td}>{r.items}</td>
                  </tr>
                ))}
                <tr>
                  <td className={td}>合計</td>
                  <td className={`${td} text-right`}>42</td>
                  <td className={td}>—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「プロジェクトマネージャ試験（レベル4）シラバス Ver.7.1」。大項目・小項目の名称はシラバスの表記によります。小項目の数の集計は当サイトによるものです（2026年11月30日、当サイト実施）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            42の小項目のうち、計画が17項目（約40％）、管理が11項目（約26％）を占めます（当サイト算出）。シラバスは、計画の段階でスコープ・スケジュール・コスト・リスク・品質・調達・コミュニケーションを個別に計画し、管理の段階で同じ観点ごとに監視・調整する構成です。1-2「個別システム化計画の承認」の概要には「立ち上げプロセス群及び計画プロセス群」という表現があり、PMBOKガイド第6版のプロセス群に近い考え方で組み立てられていると当サイトでは見ています。試験の概要と合格率は<Link href="/cert/project-manager/" className="text-blue-600 hover:underline">IPAプロジェクトマネージャ試験</Link>でご説明しています。
          </p>
        </section>

        <section id="qcd" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ITプロジェクトの品質・予算・工期の遵守状況（規模別・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JUASの「企業IT動向調査報告書2026」は、東証上場企業とそれに準じる企業の計4,500社のIT部門長を対象に、2025年9月5日から10月24日に実施したアンケート調査（回答957社、有効回答率21.3％）の結果です。システム開発プロジェクトの品質・予算・工期の遵守状況が、プロジェクト規模別に公表されています。2025年度調査では、100人月未満の区分が「10人月未満」「10〜50人月未満」「50〜100人月未満」に細分化されました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公表された回答の割合から、良好な割合（品質は「期待を超えて満足」＋「満足」、予算は「予定より抑えて完了」＋「予定どおり完了」、工期は「予定より早期に完了」＋「予定どおり完了」）と、不良の割合（品質「不満」、予算「予定より超過」、工期「予定より遅延」）を当サイトで並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>プロジェクト規模</th>
                  <th className={`${th} text-right`}>品質 良好</th>
                  <th className={`${th} text-right`}>品質 不満</th>
                  <th className={`${th} text-right`}>予算 良好</th>
                  <th className={`${th} text-right`}>予算 超過</th>
                  <th className={`${th} text-right`}>工期 良好</th>
                  <th className={`${th} text-right`}>工期 遅延</th>
                </tr>
              </thead>
              <tbody>
                {qcdRows.map((r) => (
                  <tr key={r.size}>
                    <td className={td}>{r.size}</td>
                    <td className={`${td} text-right`}>{r.qGood}</td>
                    <td className={`${td} text-right`}>{r.qBad}</td>
                    <td className={`${td} text-right`}>{r.cGood}</td>
                    <td className={`${td} text-right`}>{r.cBad}</td>
                    <td className={`${td} text-right`}>{r.dGood}</td>
                    <td className={`${td} text-right`}>{r.dBad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JUAS「企業IT動向調査報告書2026」図表7-1-4「プロジェクト規模別 システム開発 QCD 遵守状況」（2025年度調査）。回答数（n）は規模・項目ごとに223〜688です。「良好」の列は、公表されている2つの選択肢の割合を当サイトで合計した値です。500人月以上の品質は、「期待を超えて満足」の値が図表に表示されていないため、「満足」の19.3％のみを記載しています（2026年11月30日、当サイト算出）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            10人月未満と500人月以上を比べた差は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={`${th} text-right`}>良好な割合の差（10人月未満−500人月以上）</th>
                  <th className={`${th} text-right`}>不良の割合の倍率（500人月以上÷10人月未満）</th>
                </tr>
              </thead>
              <tbody>
                {gapRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right`}>{r.good}</td>
                    <td className={`${td} text-right`}>{r.bad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上の値から当サイトが算出しました。倍率は小数第2位を四捨五入しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            報告書も「QCD すべてでプロジェクト規模が小さいほど良好な割合が高く、プロジェクト規模が大きいほど良好な割合が低い」としています。当サイトの算出では、工期の良好な割合の差が30.7ポイントと最も大きく、不良の倍率は予算が約7.0倍と最も大きくなりました。50〜100人月未満の段階で、工期の遅延（25.4％）が良好な割合（25.3％）とほぼ同じ水準になっている点も読み取れます。数十人月を超える規模のプロジェクトを担う場合、計画の精度と変更の管理が成否に大きく関わると考えられます（当サイトの見方）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、同報告書の売上高別の集計では、売上高1兆円以上の企業で工期の「予定より遅延」が12.1％、売上高100億〜1,000億円未満の企業で26.2％でした（図表7-1-5）。プロジェクトの規模だけでなく、発注する企業の規模によっても状況が異なります。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">10年前（2016年度）との比較（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同報告書には、2016年度から2025年度までの10年間の推移が、100人月未満・100〜500人月未満・500人月以上の3区分で掲載されています。不良の割合について、2016年度と2025年度の値を抜き出し、差を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>プロジェクト規模</th>
                  <th className={`${th} text-right`}>2016年度</th>
                  <th className={`${th} text-right`}>2025年度</th>
                  <th className={`${th} text-right`}>差（ポイント）</th>
                </tr>
              </thead>
              <tbody>
                {trendRows.map((r) => (
                  <tr key={`${r.item}-${r.size}`}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.size}</td>
                    <td className={`${td} text-right`}>{r.y16}</td>
                    <td className={`${td} text-right`}>{r.y25}</td>
                    <td className={`${td} text-right`}>{r.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JUAS「企業IT動向調査報告書2026」図表7-1-1（品質）、7-1-2（予算）、7-1-3（工期）「プロジェクト規模別・年度別」。差は当サイトが算出しました。2025年度の100人月未満は、細分化した3区分の合計値として報告書に掲載された値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            10年間で不良の割合が最も大きく増えたのは100〜500人月未満の区分で、品質で12.8ポイント、予算で14.6ポイント、工期で13.7ポイント増えました（当サイト算出）。500人月以上は2016年度の時点で予算超過41.1％・工期遅延44.5％と高く、2025年度も同程度です。報告書は、2025年度に品質・予算・工期とも良好側の選択肢を1つ追加したため、その影響を勘案する必要があるとしており、10年間の全体の傾向を「悪化・横ばい」と表現しています。
          </p>
        </section>

        <section id="causes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">予定どおりにならなかった要因</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同報告書では、品質で「不満」、予算で「予定より超過」、工期で「予定より遅延」と回答した企業に、予定どおりにならなかった要因を尋ねています（複数回答）。2025年度の値は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>要因</th>
                  <th className={`${th} text-right`}>品質（n=172）</th>
                  <th className={`${th} text-right`}>予算（n=245）</th>
                  <th className={`${th} text-right`}>工期（n=297）</th>
                </tr>
              </thead>
              <tbody>
                {causeRows.map((r) => (
                  <tr key={r.cause}>
                    <td className={td}>{r.cause}</td>
                    <td className={`${td} text-right`}>{r.q}</td>
                    <td className={`${td} text-right`}>{r.c}</td>
                    <td className={`${td} text-right`}>{r.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：JUAS「企業IT動向調査報告書2026」図表7-1-6、7-1-7、7-1-8（2025年度の値）。「その他」は省略しています。3つの図表の値を1つの表にまとめたのは当サイトです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            報告書は、「計画時の考慮不足」「想定以上の現行業務・システムの複雑さ」「仕様変更の多発」の3項目を「QCD に共通する悪化要因として依然根強い」と評価しています。また、品質と工期では「社員のスキル不足」が「仕様変更の多発」を上回り、品質では「ベンダーのスキル不足」が59.9％と最も高くなりました。工程別では、QCDの悪化に影響した工程として「要件定義」（57.4〜69.0％）と「設計・実装・テスト」（51.7〜74.1％）が高いと報告されています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            これらの要因は、PMBOKガイドやIPAシラバスで扱う、スコープの定義・リスクの特定・変更の管理・ステークホルダのマネジメントなどの知識項目と対応しています（当サイトの見方）。知識体系を学ぶ際は、こうした実際の失敗要因と照らし合わせると、どの項目を重点的に身につけるべきかを判断しやすくなります。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数値をお読みいただく際の注意点</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7">
            <li><strong>回答はユーザー企業のIT部門の評価です</strong>：JUASの調査は、発注側であるユーザー企業のIT部門長への調査で、ベンダー側の評価は含まれません。品質の「満足」「不満」は回答者の主観的な評価です</li>
            <li><strong>回答数は規模ごとに異なります</strong>：規模別の回答数（n）は223〜688で、回答企業数（957社）とは一致しません。大規模プロジェクトの区分は回答数が少ない点にご留意ください</li>
            <li><strong>2025年度に選択肢が変わっています</strong>：良好側の選択肢が追加されたため、2024年度以前との比較には注意が必要です。本記事の10年比較は不良の割合に限っています</li>
            <li><strong>PMBOKガイドの内容は公開情報の範囲です</strong>：本記事の対応表は、PMI日本支部が公開している書籍情報・目次・紹介文にもとづいています。本文の記述を確認したものではありません</li>
            <li><strong>試験は制度変更が予定されています</strong>：IPAは2027年度から新しい試験制度に移行する予定と公表しています。シラバスの構成は今後変わる可能性があります</li>
          </ol>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">プロジェクトマネジメントに関する詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、プロジェクトマネジメントの手法・知識体系と、ITプロジェクトの成否のデータに絞ってご説明しました。目的に応じて、次の記事もご覧ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>PMという職種の定義・役割・試験の合格率：<Link href="/knowledge/project-manager/" className="text-blue-600 hover:underline">プロジェクトマネージャーとは</Link></li>
            <li>組織としてプロジェクトを支援する仕組み：<Link href="/knowledge/pmo/" className="text-blue-600 hover:underline">PMOとは</Link></li>
            <li>短い間隔で開発を繰り返す手法：<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link></li>
            <li>国家試験の概要：<Link href="/cert/project-manager/" className="text-blue-600 hover:underline">IPAプロジェクトマネージャ試験</Link></li>
            <li>国際資格の受験要件：<Link href="/cert/pmp/" className="text-blue-600 hover:underline">PMP資格</Link></li>
            <li>SEからPMへの進み方：<Link href="/career/se-to-pm/" className="text-blue-600 hover:underline">SEからPMへのキャリアチェンジ</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>PMI日本支部 標準推進委員会「『PMBOK®ガイド』第8版の勉強会メンバー募集」：https://www.pmi-japan.org/standards/post-2065/</li>
            <li>PMI日本支部 標準推進委員会「PMI標準類の日本語版ダウンロード・サービス」：https://www.pmi-japan.org/standards/post-1892/</li>
            <li>PMI日本支部「2025年度アニュアルレポート」：https://www.pmi-japan.org/wp-content/uploads/2026/03/PMIJ_annual_REP2025_single-page.pdf</li>
            <li>PMI日本支部オンラインショップ「プロジェクトマネジメント知識体系ガイド（PMBOKガイド）第8版＋プロジェクトマネジメント標準」：https://www.pmi-japan.shop/view/item/000000000034</li>
            <li>PMI日本支部オンラインショップ「プロジェクトマネジメント知識体系ガイド（PMBOKガイド）第7版＋プロジェクトマネジメント標準」：https://www.pmi-japan.shop/view/item/000000000028</li>
            <li>PMI日本支部オンラインショップ「プロセス群：実務ガイド」：https://www.pmi-japan.shop/view/item/000000000031</li>
            <li>日本規格協会 Webdesk「ISO 21502:2020」：https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=ISO%2021502:2020</li>
            <li>日本規格協会 Webdesk「ISO 21500:2021」：https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=ISO%2021500:2021</li>
            <li>日本規格協会 Webdesk「JIS Q 21500:2018」：https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=JIS%20Q%2021500:2018</li>
            <li>IPA「共通フレーム2013」第3部 抜粋：https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000062659.pdf</li>
            <li>IPA 試験要綱・シラバス：https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</li>
            <li>IPA「プロジェクトマネージャ試験（レベル4）シラバス Ver.7.1」：https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014gb-att/syllabus_pm_ver7_1.pdf</li>
            <li>IPA 試験制度の見直しについて：https://www.ipa.go.jp/shiken/minaoshi/index.html</li>
            <li>JUAS 企業IT動向調査（報告書一覧）：https://juas.or.jp/library/research_rpt/it_trend/</li>
            <li>JUAS「企業IT動向調査報告書2026」：https://juas.or.jp/cms/media/2026/04/JUAS_IT2026.pdf</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "プロジェクトマネージャーとは", href: "/knowledge/project-manager/" },
              { name: "PMOとは", href: "/knowledge/pmo/" },
              { name: "上流工程とは", href: "/knowledge/upstream/" },
              { name: "アジャイル開発とは", href: "/knowledge/agile/" },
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
