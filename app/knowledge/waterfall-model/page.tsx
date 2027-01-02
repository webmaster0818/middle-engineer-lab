import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ウォーターフォール開発とは？工程の流れと工数の比率、アジャイルとの違いを解説【2027年】";
const DESCRIPTION =
  "ウォーターフォール開発とは、要件定義、設計、製作、テストを順番に進める方法です。IPAの分析データによる工程別の期間と工数の比率、手戻りが大きくなる理由、1970年の原論文の提案、アジャイル開発との違いを解説します。";
const URL = "/knowledge/waterfall-model/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "process", label: "工程の流れと主な成果物" },
  { id: "ratio", label: "工程ごとの期間と工数の比率" },
  { id: "royce", label: "1970年の論文は、一方通行の開発を勧めていなかった" },
  { id: "agile", label: "アジャイル開発との違いと選び方" },
  { id: "career", label: "転職で確認したいこと" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ウォーターフォール開発は古い方法ですか？",
    a: "考え方の原型は1970年の論文にさかのぼりますが、IPAが2022年に公開したデータ集でも、対象プロジェクトの97.2％を占めていました。要件が明確な大規模開発などでは、現在も選択肢の一つです。",
  },
  {
    q: "ウォーターフォールとアジャイルはどちらがよいですか？",
    a: "要件がどこまで決まっているか、途中の変更がどのくらい見込まれるかで変わります。要件が固まっていて変更が少なければウォーターフォール、試しながら決めたい場合はアジャイルが合いやすい傾向があります。",
  },
  {
    q: "V字モデルとの違いは何ですか？",
    a: "V字モデルは、要件定義と総合テスト、基本設計と結合テストのように、設計とテストの対応関係を表した図です。ウォーターフォールの工程を、テストの観点から整理したものと考えると分かりやすくなります。",
  },
  {
    q: "ウォーターフォール開発では、途中で仕様を変更できませんか？",
    a: "変更はできますが、設計書の修正、作り直し、再テストの範囲が広がります。変更の依頼、影響の調査、承認の手順を事前に決めておくことが一般的です。",
  },
];

export default function WaterfallModelPage() {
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
          { name: "ウォーターフォール開発とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ウォーターフォール開発とは？工程の流れと工数の比率、アジャイルとの違いを解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ウォーターフォール開発とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ウォーターフォール開発とは、要件定義、設計、製作、テストといった工程を、原則として順番に進める開発方法です。各工程の成果物を確認してから、次の工程に移ります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・<strong>利点</strong>：全体の範囲・費用・日程を先に決めやすく、契約や進捗の管理がしやすい</li>
              <li>・<strong>欠点</strong>：実際に動くものを確認できる時期が遅く、後の工程で見つかった問題の手戻りが大きい</li>
              <li>・<strong>使われている割合</strong>：IPAが集めた開発プロジェクトのデータでは97.2％（1,377件中1,339件）でした。調査に協力した企業のデータで、国内全体の割合ではありません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、IPA（情報処理推進機構）の「ソフトウェア開発分析データ集2022」、デジタル庁のアジャイル開発の資料、ウォーターフォールの原型として知られるWinston Royce氏の1970年の論文をもとに説明します。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "IPA「ソフトウェア開発分析データ集2022」",
            "デジタル庁「アジャイル開発実践ガイドブック」",
            "Winston Royce氏の論文（1970年）",
            "スクラムガイド2020",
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

        <section id="process" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">工程の流れと主な成果物</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">工程</th><th className="border border-slate-200 px-2 py-2 text-left">決めること・行うこと</th><th className="border border-slate-200 px-2 py-2 text-left">主な成果物</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">要件定義</td><td className="border border-slate-200 px-2 py-2">システムで実現することと、性能などの条件</td><td className="border border-slate-200 px-2 py-2">要件定義書</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">基本設計</td><td className="border border-slate-200 px-2 py-2">画面、帳票、データ、外部との連携</td><td className="border border-slate-200 px-2 py-2">基本設計書</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">詳細設計</td><td className="border border-slate-200 px-2 py-2">プログラムの内部の構造と処理</td><td className="border border-slate-200 px-2 py-2">詳細設計書</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">製作</td><td className="border border-slate-200 px-2 py-2">プログラムの作成と単体テスト</td><td className="border border-slate-200 px-2 py-2">ソースコード、テスト結果</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">結合テスト</td><td className="border border-slate-200 px-2 py-2">プログラム同士の連携の確認</td><td className="border border-slate-200 px-2 py-2">テスト仕様書、結果報告書</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">総合テスト</td><td className="border border-slate-200 px-2 py-2">システム全体が要件を満たすかの確認</td><td className="border border-slate-200 px-2 py-2">テスト仕様書、結果報告書</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">運用・保守</td><td className="border border-slate-200 px-2 py-2">公開後の監視、修正、改善</td><td className="border border-slate-200 px-2 py-2">運用手順書</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 一般的な例です。工程の名称と区切り方は、会社やプロジェクトによって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            要件定義と設計を担当する範囲は<Link href="/knowledge/upstream/" className="text-blue-600 hover:underline">上流工程</Link>、テストの段階ごとの違いは<Link href="/knowledge/unit-vs-integration-test/" className="text-blue-600 hover:underline">単体テストと結合テストの違い</Link>で詳しく説明しています。
          </p>
        </section>

        <section id="ratio" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">工程ごとの期間と工数の比率</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAのデータ集は、基本設計から総合テストまでの5工程がそろった新規開発について、工程別の比率を公表しています。平均値は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">工程</th><th className="border border-slate-200 px-2 py-2 text-right">期間（192件）</th><th className="border border-slate-200 px-2 py-2 text-right">工数（270件）</th><th className="border border-slate-200 px-2 py-2 text-right">期間の累計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">基本設計</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20.0％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">18.2％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">20.0％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">詳細設計</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">16.7％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">17.2％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">36.7％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">製作</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">25.4％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">31.6％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">62.1％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">結合テスト</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">19.5％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">19.9％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">81.6％</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">総合テスト</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">18.3％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">13.0％</td><td className="border border-slate-200 px-2 py-2 text-right whitespace-nowrap">99.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 期間は表A3-3-5、工数は表A3-3-8の平均値。累計は当サイトが計算しました（四捨五入のため100％になりません）。要件定義の期間は含まれていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            工数の平均を合計すると、設計が35.4％、製作が31.6％、テストが32.9％で、<strong>プログラムを作る工程は全体の約3分の1</strong>です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            期間の累計を見ると、プログラム同士を組み合わせる結合テストが始まるのは、5工程の約62％が過ぎた時点です。5工程を12か月とすると、約7.5か月後に当たります。基本設計の誤りがこの時点で見つかると、設計、製作、テストをやり直すことになります。ウォーターフォール開発で手戻りが大きいといわれる理由は、この時間差にあります。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">※ 7.5か月は、平均の比率を12か月に当てはめた当サイトの試算です。実際のプロジェクトでは比率に大きな幅があります。</p>
        </section>

        <section id="royce" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">1970年の論文は、一方通行の開発を勧めていなかった</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ウォーターフォールの原型とされるのは、Winston Royce氏が1970年に発表した論文の図です。ただし、論文を読むと、工程を一方向に一度だけ流す方法を勧めているわけではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Royce氏は、分析と製作の前後に要件や設計、テストを加えた工程の図を示したうえで、<strong>そのままの実施は危険で、失敗を招く</strong>と述べています。終盤のテストで初めて性能などの問題が分かると、要件や設計まで戻る必要があり、日程や費用が最大で2倍になる可能性があるためです。基本の考え方は適切としながら、次の5つの対策を加えるよう提案しました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>分析の前に、プログラムの予備的な設計を行う</li>
            <li>設計の内容を文書に残す</li>
            <li>初めて作る種類のものは、試作してから本番用を作る（2回行う）</li>
            <li>テストを計画し、管理する</li>
            <li>顧客を、正式な形で早い段階から参加させる</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            3つ目の試作と5つ目の顧客の参加は、現在のアジャイル開発が重視する「早く作って確かめる」考え方と共通しています。ウォーターフォールを採用する場合でも、リスクの高い部分の試作や、途中の確認の機会を計画に入れることが有効です。
          </p>
        </section>

        <section id="agile" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">アジャイル開発との違いと選び方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-2 py-2 text-left">項目</th><th className="border border-slate-200 px-2 py-2 text-left">ウォーターフォール</th><th className="border border-slate-200 px-2 py-2 text-left">アジャイル</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-2 py-2">進め方</td><td className="border border-slate-200 px-2 py-2">工程を順番に進める</td><td className="border border-slate-200 px-2 py-2">短い期間の開発を繰り返す</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">範囲の決め方</td><td className="border border-slate-200 px-2 py-2">最初に全体を決める</td><td className="border border-slate-200 px-2 py-2">優先順位を見直しながら決める</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">動くものの確認</td><td className="border border-slate-200 px-2 py-2">主に後半のテスト</td><td className="border border-slate-200 px-2 py-2">繰り返しごと（スクラムでは1か月以内）</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">進捗の確認</td><td className="border border-slate-200 px-2 py-2">計画との差、成果物</td><td className="border border-slate-200 px-2 py-2">動くシステム</td></tr>
                <tr><td className="border border-slate-200 px-2 py-2">合いやすい条件</td><td className="border border-slate-200 px-2 py-2">要件が明確で、変更が少ない</td><td className="border border-slate-200 px-2 py-2">要件が変わりやすく、早く試したい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらか一方に限る必要はありません。デジタル庁の「アジャイル開発実践ガイドブック」は、初期計画の細かさと反復の頻度の2軸で開発方法を分類し、両者の中間として、<strong>要件定義とシステムテストは工程として区切り、開発部分を反復する方法</strong>も示しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ資料は、両者の文化を無意識に「混ぜる」ことへの注意も促しています。アジャイル開発なのに、進捗を心配して報告書の提出を増やすと、開発の流れを妨げるおそれがあるという例です。アジャイル開発の詳細は<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>をご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職で確認したいこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ウォーターフォール開発の経験は、担当した工程と成果物で説明すると伝わりやすくなります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>担当工程</strong>：「基本設計から結合テストまで」のように、始まりと終わりを書く</li>
            <li><strong>規模</strong>：期間、人数、担当した機能の数を書く</li>
            <li><strong>工夫</strong>：レビューでの指摘、手戻りを減らした方法、変更の管理を書く</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人を見るときは、開発方法の名前だけでなく、担当できる工程の範囲、要件が変わったときの進め方、利用者に確認してもらう時期を質問すると、実際の働き方を把握しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「ソフトウェア開発分析データ集2022」（PDF）：<a href="https://www.ipa.go.jp/digital/software-survey/metrics/hjuojm000000c6it-att/000102171.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/digital/software-survey/metrics/hjuojm000000c6it-att/000102171.pdf</a></li>
            <li>IPA「ソフトウェア開発分析データ集」：<a href="https://www.ipa.go.jp/digital/software-survey/metrics/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/digital/software-survey/metrics/index.html</a></li>
            <li>デジタル庁「DS-121 アジャイル開発実践ガイドブック」（掲載ページ）：<a href="https://www.digital.go.jp/resources/standard_guidelines" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.digital.go.jp/resources/standard_guidelines</a></li>
            <li>Winston W. Royce「Managing the Development of Large Software Systems」（PDF）：<a href="https://www.praxisframework.org/files/royce1970.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.praxisframework.org/files/royce1970.pdf</a></li>
            <li>スクラムガイド2020 日本語版（PDF）：<a href="https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Japanese.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Japanese.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "アジャイル開発とは", href: "/knowledge/agile/" },
              { name: "上流工程とは", href: "/knowledge/upstream/" },
              { name: "単体テストと結合テストの違い", href: "/knowledge/unit-vs-integration-test/" },
              { name: "MVP開発とは", href: "/knowledge/mvp-development/" },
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
