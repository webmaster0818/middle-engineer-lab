import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "QAとQCの違い｜品質保証と品質管理の役割を、12の業務の分類と計算例で解説【2027年】";
const DESCRIPTION =
  "QA（品質保証）とQC（品質管理・品質コントロール）の違いを、JSTQBのシラバスの定義をもとに解説します。開発現場の12の業務の分類、検査を増やす場合と不具合の発生を減らす場合の計算例、求人票の読み方も紹介します。";
const URL = "/knowledge/qa-vs-qc/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "table", label: "QAとQCの比較表" },
  { id: "tasks", label: "12の業務をQAとQCに分類した例" },
  { id: "calc", label: "検査を増やす場合と、発生を減らす場合の計算例" },
  { id: "test", label: "テスト・デバッグとの関係" },
  { id: "manufacturing", label: "製造業でのQA・QCとの違い" },
  { id: "job", label: "求人票で確認したい点" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "テストはQAとQCのどちらですか？",
    a: "JSTQBのシラバスでは、テストはQCの形式の1つとされています。ただし、テストの結果は、開発やテストの進め方を改善するQAの活動にも使われます。",
  },
  {
    q: "QAとQCは、どちらが上位の仕事ですか？",
    a: "上下の関係ではなく、注目する対象が異なります。QCで見つかった不具合の情報がなければ、QAで改善する点を判断できません。",
  },
  {
    q: "QAとQCを同じ人が担当できますか？",
    a: "小規模なチームでは、同じ人が両方を担当することがあります。その場合は、目の前の不具合の修正だけでなく、原因を振り返る時間を予定に入れておくと、予防の活動が続きやすくなります。",
  },
  {
    q: "QMSとの違いは何ですか？",
    a: "QMSは品質マネジメントシステムの略で、品質に関する方針、目標、手順を組織として管理する仕組みです。QAとQCは、その仕組みの中で行われる活動と考えると整理しやすくなります。",
  },
  {
    q: "QAエンジニアになるには資格が必要ですか？",
    a: "必須の資格はありません。ソフトウェアテストの知識を示す資格としては、JSTQBのFoundation Levelがあります。",
  },
];

export default function QaVsQcPage() {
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
          { name: "QAとQCの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">QAとQCの違い：品質保証と品質管理の役割を、12の業務の分類と計算例で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月1日 | 公式資料の確認日: 2027年1月1日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】QAとQCの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>QA（品質保証）は、不具合が生まれにくいように、開発の進め方を整える活動です。QC（品質管理・品質コントロール）は、できあがった製品やプログラムを調べ、不具合を見つけて直す活動です。QAは進め方、QCは成果物に注目する点が異なります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ソフトウェアのテストは、QCの活動の1つに位置付けられています</li>
              <li>・テストの結果は、QCでは不具合の修正に、QAでは開発の進め方の改善に使われます</li>
              <li>・求人の「QAエンジニア」は、テストを中心とするQCの仕事も含むことが多いため、業務内容の確認が必要です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、ソフトウェア開発でのQAとQCを中心に説明します。仕事としての進み方は、<Link href="/skill/qa/" className="text-blue-600 hover:underline">QAエンジニアの転職ガイド</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2027年1月1日"
          sources={[
            "JSTQB「Foundation Levelシラバス Version 2023 V4.0.J02」",
            "日本科学技術連盟「品質経営（顧客価値創造・TQM）」",
            "業務の分類と計算例は、当サイトが2027年1月1日に作成しました。",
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

        <section id="table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">QAとQCの比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">QA（Quality Assurance）</th><th className="border border-slate-200 px-3 py-2 text-left">QC（Quality Control）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">日本語</td><td className="border border-slate-200 px-3 py-2">品質保証</td><td className="border border-slate-200 px-3 py-2">品質管理、品質コントロール</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">注目する対象</td><td className="border border-slate-200 px-3 py-2">開発やテストの進め方（プロセス）</td><td className="border border-slate-200 px-3 py-2">製品、プログラム、文書（プロダクト）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">考え方</td><td className="border border-slate-200 px-3 py-2">予防</td><td className="border border-slate-200 px-3 py-2">是正（見つけて直す）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な活動</td><td className="border border-slate-200 px-3 py-2">標準の整備、教育、進め方の改善、監査</td><td className="border border-slate-200 px-3 py-2">テスト、レビューでの欠陥の検出、検査</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">テスト結果の使い方</td><td className="border border-slate-200 px-3 py-2">進め方がうまくいっているかの確認</td><td className="border border-slate-200 px-3 py-2">欠陥の修正</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">関わる人</td><td className="border border-slate-200 px-3 py-2">プロジェクトの参加者全員</td><td className="border border-slate-200 px-3 py-2">テストや検査の担当者、開発者など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4"><a href="https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">JSTQB Foundation Levelシラバス（Version 2023 V4.0.J02）</a>の1.2.2をもとに、当サイトが整理しました。「主な活動」と、QCの「関わる人」には、当サイトによる例を含みます（確認日：2027年1月1日）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            JSTQBのシラバスは、QCを「プロダクト指向の是正アプローチ」、QAを「プロセス指向の予防的アプローチ」と説明しています。また、テストと品質保証は同じではなく、テストはQCの形式の1つであると明記しています。
          </p>
        </section>

        <section id="tasks" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">12の業務をQAとQCに分類した例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            シラバスの定義に沿って、開発の現場でよく行われる業務を当サイトで分類しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">工程</th><th className="border border-slate-200 px-3 py-2 text-left">QAにあたる業務（予防）</th><th className="border border-slate-200 px-3 py-2 text-left">QCにあたる業務（検出・是正）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">要件定義</td><td className="border border-slate-200 px-3 py-2">要件の書き方の標準を決める</td><td className="border border-slate-200 px-3 py-2">要件定義書をレビューし、矛盾を見つける</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">設計</td><td className="border border-slate-200 px-3 py-2">過去の不具合をもとに、設計の確認項目を整える</td><td className="border border-slate-200 px-3 py-2">設計書をレビューし、抜けを見つける</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実装</td><td className="border border-slate-200 px-3 py-2">コーディング規約を決め、教育する</td><td className="border border-slate-200 px-3 py-2">静的解析で、問題のあるコードを見つける</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">テスト</td><td className="border border-slate-200 px-3 py-2">テストの進め方と完了の基準を決める</td><td className="border border-slate-200 px-3 py-2">テストを実行し、不具合を報告する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公開</td><td className="border border-slate-200 px-3 py-2">公開の手順と承認の流れを決める</td><td className="border border-slate-200 px-3 py-2">公開前に、動作を確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運用</td><td className="border border-slate-200 px-3 py-2">障害の振り返りの方法を決め、再発防止策を定着させる</td><td className="border border-slate-200 px-3 py-2">監視で異常を見つけ、修正する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが定義に沿って分類した例です。企業によって分け方は異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ「レビュー」でも、1つの設計書の誤りを直す活動はQC、誤りが起きやすい原因を調べて確認項目に加える活動はQAにあたります。活動の名前ではなく、「成果物を直しているのか、進め方を直しているのか」で区別すると分かりやすくなります。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">検査を増やす場合と、発生を減らす場合の計算例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            QAとQCの効果の違いを、単純な条件で計算しました。もともと100件の不具合が作り込まれ、3段階の検査が、それぞれ残っている不具合の60％を見つけると仮定します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">条件</th><th className="border border-slate-200 px-3 py-2 text-right">見つけて直す件数</th><th className="border border-slate-200 px-3 py-2 text-right">公開後に残る件数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">元の状態</td><td className="border border-slate-200 px-3 py-2 text-right">93.6件</td><td className="border border-slate-200 px-3 py-2 text-right">6.4件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">QCを強化：検査を4段階に増やす</td><td className="border border-slate-200 px-3 py-2 text-right">97.4件</td><td className="border border-slate-200 px-3 py-2 text-right">2.6件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">QAを強化：作り込む件数を30％減らす</td><td className="border border-slate-200 px-3 py-2 text-right">65.5件</td><td className="border border-slate-200 px-3 py-2 text-right">4.5件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">仮定にもとづく当サイトの計算です。実際の開発の実績ではありません。計算式：残る件数＝作り込む件数×0.4の検査回数乗。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この条件では、公開後に残る件数を減らす効果は、検査を増やす方が大きくなりました。一方、直す作業の件数は、作り込む件数を減らした場合に元の状態より約28件少なくなります。検査を増やすだけでは、手戻りの作業は減りません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらか一方を選ぶのではなく、公開直前の漏れにはQC、繰り返し起きる同じ種類の不具合にはQAというように、問題に合わせて組み合わせることが重要です。
          </p>
        </section>

        <section id="test" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">テスト・デバッグとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            用語が混同されやすいため、不具合が見つかってから改善されるまでの流れで整理します。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>テスト（QC）</strong>：プログラムを動かし、期待と異なる動作を見つける</li>
            <li><strong>デバッグ</strong>：原因を調べ、プログラムを修正する。シラバスでは、テストとは別の活動とされている</li>
            <li><strong>確認のテスト（QC）</strong>：修正後に、正しく動くことを確かめる</li>
            <li><strong>根本原因の分析（QA）</strong>：なぜ誤りが起きたかを調べ、進め方を変える</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            シラバスは、人間のエラーが欠陥を生み、欠陥が実行されると故障につながると説明しています。根本原因を取り除くことで、同様の欠陥や故障を減らせると考えられています。テストの段階の違いは<Link href="/knowledge/unit-vs-integration-test/" className="text-blue-600 hover:underline">単体テストと結合テストの違い</Link>で説明しています。
          </p>
        </section>

        <section id="manufacturing" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">製造業でのQA・QCとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            QCという言葉は、日本の製造業で広く使われてきました。日本科学技術連盟は、<a href="https://www.juse.or.jp/service_solution/quality_management/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">TQM（総合的品質管理）の源流は品質管理（QC）にある</a>とし、結果である製品だけでなく、製造工程というプロセスを改善することで、品質を向上させたと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このため、製造業で「QC活動」という場合は、工程の改善まで含むことがあります。本記事で説明したソフトウェアテストの分野の定義とは、範囲が異なります。製造業からソフトウェアの仕事に移る際は、「品質管理」の経験が検査なのか、工程の改善なのかを具体的に説明すると、誤解を防げます。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人票で確認したい点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">求人票の記載</th><th className="border border-slate-200 px-3 py-2 text-left">考えられる仕事の中心</th><th className="border border-slate-200 px-3 py-2 text-left">確認する内容</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">テストの実行、テスト項目の作成</td><td className="border border-slate-200 px-3 py-2">QC</td><td className="border border-slate-200 px-3 py-2">設計から担当できるか、実行だけか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">テストの自動化</td><td className="border border-slate-200 px-3 py-2">QC</td><td className="border border-slate-200 px-3 py-2">使用する道具と、開発への参加の範囲</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発プロセスの改善、品質の指標の管理</td><td className="border border-slate-200 px-3 py-2">QA</td><td className="border border-slate-200 px-3 py-2">改善を決める権限と、対象の範囲</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">品質管理部門でのプロジェクトの審査</td><td className="border border-slate-200 px-3 py-2">QA</td><td className="border border-slate-200 px-3 py-2">審査の基準と、開発チームとの関係</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが整理した確認の観点です。職種の名称は企業によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「QAエンジニア」という名称でも、テストの実行が中心の求人と、品質の仕組みを作る求人があります。テストの経験を、進め方の改善につなげた実績があると、QAの上流の仕事に応募する際の説明材料になります。開発職への転向は<Link href="/career/tester-to-developer/" className="text-blue-600 hover:underline">テスター・QAから開発者への転職</Link>で扱っています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月1日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>JSTQB「テスト技術者資格制度 Foundation Level シラバス 日本語版」：<a href="https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jstqb.jp/wordpress/wp-content/uploads/2026/02/CORE-FOUNDATION-FL%E3%82%B7%E3%83%A9%E3%83%90%E3%82%B9CTFL.pdf</a></li>
            <li>日本科学技術連盟「品質経営（顧客価値創造・TQM）」：<a href="https://www.juse.or.jp/service_solution/quality_management/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.juse.or.jp/service_solution/quality_management/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "単体テストと結合テストの違い", href: "/knowledge/unit-vs-integration-test/" },
              { name: "SE用語集", href: "/knowledge/se-glossary/" },
              { name: "コーディング規約とは", href: "/knowledge/coding-conventions/" },
              { name: "DevOpsとは", href: "/knowledge/devops/" },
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
