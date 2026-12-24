import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/inexperienced-30s/" },
  title: "30代未経験からのIT転職【30代前半・後半の年収データと現実的な入り口・学習ロードマップ】",
  description:
    "30代未経験からのIT転職を解説します。令和7年賃金構造基本統計調査から算出した30〜34歳・35〜39歳のIT職種の年収目安（企業規模別）、テスター・SESなど現実的な入り口、6か月の学習ロードマップをまとめました。",
};

const TITLE = "30代未経験からのIT転職【30代前半・後半の年収データと現実的な入り口・学習ロードマップ】";
const DESC =
  "30代未経験からのIT転職を解説します。令和7年賃金構造基本統計調査から算出した30〜34歳・35〜39歳のIT職種の年収目安（企業規模別）、テスター・SESなど現実的な入り口、6か月の学習ロードマップをまとめました。";

const toc = [
  { id: "conclusion", label: "30代未経験の現実的な進め方" },
  { id: "market", label: "市場の前提：人材不足という追い風" },
  { id: "entry", label: "現実的な入り口（テスター/サポート/SES）" },
  { id: "roadmap", label: "6か月学習ロードマップ" },
  { id: "paiza", label: "paizaスキルチェックの活用" },
  { id: "portfolio", label: "ポートフォリオの最低ライン" },
  { id: "salary", label: "年収の現実と『投資期間』の考え方" },
  { id: "age-data", label: "30代前半・後半のIT職種の年収目安（公的統計）" },
  { id: "mistakes", label: "避けるべき3つの失敗" },
  { id: "mid", label: "30代前半と後半で戦略は変わる" },
  { id: "faq", label: "よくある質問" },
];

const faqs = [
  {
    q: "30代未経験からIT転職は本当に可能ですか？",
    a: "可能です。経済産業省「IT人材需給に関する調査」（2019年公表の試算）では2030年に最大約79万人のIT人材不足が見込まれており、人材を確保したい企業は未経験層にも門戸を開いています。ただし20代と同じ進め方では難しく、現実的な入り口（テスター・サポート・SES等）から実務経験を作る戦略が必要です。",
  },
  {
    q: "未経験だとまずどんな職種に入るのが現実的ですか？",
    a: "テスター（QA）、テクニカルサポート／ヘルプデスク、SES（客先常駐の開発・運用）が現実的な入り口です。いずれも未経験採用枠が比較的多く、実務経験を積む足場になります。ここで1〜2年の経験を作り、自社開発や希望領域へステップアップするのが代表的なルートです。",
  },
  {
    q: "paizaのスキルチェックは未経験でも役立ちますか？",
    a: "役立ちます。paiza転職はプログラミングのスキルチェック（テスト）でランクを判定し、その実力評価をもとにスカウトが届く仕組みで、書類選考免除のケースもあります（2026年時点の二次情報）。学歴・経歴の壁が低く、高ランクなら年齢を問わずスカウトが来るという評判もあり、コードで実力を示したい未経験者の選択肢になります。",
  },
  {
    q: "30代未経験の初年度年収はどのくらいですか？",
    a: "前職より下がるケースが多いのが現実です。未経験スタートでは『最初の1〜2年は投資期間』と割り切り、実務経験を最優先するのが堅実です。参考までに、職種全体では厚生労働省 job tag の『システムエンジニア（受託開発）』で平均年収約578.5万円・平均年齢37.1歳（令和7年賃金構造基本統計調査ベース）という水準があり、経験を積めば到達は十分視野に入ります。",
  },
  {
    q: "プログラミングスクールには通うべきですか？",
    a: "独学でポートフォリオまで作り切る自信がなければ有効です。ただし高額スクールに通えば必ず転職できるわけではありません。『転職保証の条件』『ポートフォリオ制作サポート』『企業紹介の実績』を必ず確認し、最終的に自分でコードを書ける状態を作ることがゴールです。",
  },
  {
    q: "どの言語から学ぶべきですか？",
    a: "Web系を目指すならJavaScript／TypeScript、業務系ならJava、インフラ系ならLinux＋クラウド（AWS等）の基礎がおすすめです。複数に手を広げず、まず1つの言語でポートフォリオを作れるレベルまで深めてください。paizaのスキルチェックは対応言語が幅広いため、学んだ言語で実力を可視化できます。",
  },
  {
    q: "SES企業への入社は選択肢になりますか？",
    a: "最初の足場としては有効な選択肢です。SESは未経験採用枠が多く、実務経験を積む場として機能します。ただし配属案件によって経験の質に差が出る（いわゆる案件ガチャ）ため、1〜2年で実務経験を作ったら、自社開発や希望領域への転職を計画的に検討することをおすすめします。",
  },
  {
    q: "35歳から未経験でエンジニアに転職するのは遅いですか？",
    a: "不可能ではありませんが、30代前半より選択肢は狭まる傾向があります。令和7年賃金構造基本統計調査では、ソフトウェア作成者として働く35〜39歳は約9.2万人、年収目安は約636万円（当サイト算出）で、35歳以降もこの職種で働く人は多くいます。ただし、これは経験者を含む在職者の平均です。35歳以降の未経験転職では、前職の業務知識とITを組み合わせられる社内SE・DX推進・業界特化の職種を軸に検討することをおすすめします。",
  },
  {
    q: "SIerの経験があり、30代でITコンサルタントを目指す場合も同じ進め方ですか？",
    a: "異なります。SIerで設計や顧客折衝の経験がある方は未経験者ではなく、経験者としての転職になります。賃金構造基本統計調査の「システムコンサルタント・設計者」は30〜34歳の年収目安が約866万円（当サイト算出）で、ソフトウェア作成者より高い水準です。本記事の学習ロードマップよりも、これまでの上流工程の実績を職務経歴書で示すことが重要です。",
  },
];

export default function Inexperienced30sPage() {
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
      <ArticleJsonLd title={TITLE} description={DESC} url="/knowledge/inexperienced-30s/" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "30代未経験からのIT転職" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">{TITLE}</h1>
        <p className="text-slate-500 text-sm mb-4">最終更新: 2026年12月 | 30代未経験からのIT転職ロードマップ</p>

        <p className="text-slate-600 leading-relaxed mb-2">
          「30代・未経験からITエンジニアは無理なのでは」と不安に思う方は多いですが、可能です。ただし大切なのは、『いきなり自社開発を狙う』のではなく、テスター・サポート・SESといった現実的な入り口から実務経験を作ることです。本記事では、入り口の選び方・6か月の学習ロードマップ・paizaスキルチェックの活用まで、30代に最適化した道筋を解説します。
        </p>

        <DataNote
          surveyedAt="2026年6月"
          sources={[
            "経済産業省「IT人材需給に関する調査」（2019年公表）",
            "厚生労働省 job tag",
            "厚生労働省「令和7年賃金構造基本統計調査」職種（小分類）第5表（e-Stat 000040421120・2026年12月12日取得）",
            "paiza転職（2026年時点・二次情報）",
          ]}
        />

        {/* 直答box (P6-C2) */}
        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】30代未経験からITエンジニアに転職できる？</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3"><strong>可能です。現実的な入り口で実務経験を作り、2ステップでキャリアアップするのが成功率の高い代表的な方法です。</strong></p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・入り口はテスター（QA）／サポート／SESが現実的です（未経験枠が多い）</li><li>・学習は「1言語をポートフォリオまで」＋paizaスキルチェックで実力を可視化します</li><li>・最初の1〜2年は「投資期間」と割り切り、年収より実務経験を優先します</li><li>・ソフトウェア作成者の年収目安は30〜34歳で約560万円、35〜39歳で約636万円です（令和7年賃金構造基本統計調査から当サイト算出・経験者を含む平均）</li></ul>
          </div>
        </section>

        {/* 目次 */}
        <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-700 mb-3 text-sm">目次</p>
          <ol className="space-y-2 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        {/* 要点 */}
        <section id="conclusion" className="mb-12 scroll-mt-20">
          <div className="border-l-4 border-petrol bg-petrol-soft rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">30代未経験の現実的な進め方</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              30代未経験のIT転職は「<strong>現実的な入り口で実務経験を作り、2ステップでキャリアアップする</strong>」のが成功率の高い代表的な方法です。最初から理想の職種を狙うより、足場を固める方が結果的に早く到達できます。
            </p>
            <ul className="text-sm text-slate-700 space-y-1.5">
              <li>・入り口はテスター（QA）／サポート／SESが現実的です（未経験枠が多い）</li>
              <li>・学習は『1言語をポートフォリオまで』＋paizaスキルチェックで実力を可視化します</li>
              <li>・最初の1〜2年は『投資期間』と捉え、年収より実務経験を優先します</li>
            </ul>
          </div>
        </section>

        {/* 市場 */}
        <section id="market" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">市場の前提：人材不足という追い風</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            未経験者にとっての最大の追い風は、IT人材の構造的な不足です。経済産業省「IT人材需給に関する調査」（2019年公表の試算）では、2030年に最大約79万人のIT人材が不足すると見込まれています。人手が足りない市場では、企業は未経験層も育成して確保しようとします。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              一方で「未経験歓迎」と書かれていても、企業は『最低限のコードが書けるか』『学び続けられるか』を見ています。追い風はあくまで土台で、内定の決め手になるのは事前の準備（学習・ポートフォリオ・スキル可視化）です。職種全体の到達水準としては、厚生労働省 job tag のシステムエンジニア（受託開発）で平均年収約578.5万円・平均年齢37.1歳（令和7年賃金構造基本統計調査ベース）という数字があり、経験を積めば到達も視野に入ります。
            </p>
          </div>
        </section>

        {/* 入り口 */}
        <section id="entry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">現実的な入り口（テスター/サポート/SES）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            30代未経験が最短で「IT実務経験あり」のステータスを得るには、入り口の選び方が重要です。代表的な3つの入り口を、メリット・注意点とともに整理します。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-200 px-4 py-3 text-left font-bold text-slate-700">入り口</th>
                  <th className="border border-slate-200 px-4 py-3 text-left font-bold text-slate-700">向いている人</th>
                  <th className="border border-slate-200 px-4 py-3 text-left font-bold text-slate-700">次のステップ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-4 py-3 text-slate-700 font-medium">テスター／QA</td>
                  <td className="border border-slate-200 px-4 py-3 text-slate-600">丁寧さ・観察力が強みで、まず開発現場の進め方を知りたい人</td>
                  <td className="border border-slate-200 px-4 py-3 text-slate-600">テスト自動化エンジニア → 開発</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-4 py-3 text-slate-700 font-medium">テクニカルサポート／ヘルプデスク</td>
                  <td className="border border-slate-200 px-4 py-3 text-slate-600">前職が接客・営業など対人系で、製品理解と切り分け力を活かせる人</td>
                  <td className="border border-slate-200 px-4 py-3 text-slate-600">社内SE・インフラ・カスタマーサクセス</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-4 py-3 text-slate-700 font-medium">SES（客先常駐）</td>
                  <td className="border border-slate-200 px-4 py-3 text-slate-600">まず開発・運用の実務経験を作りたい人（採用枠が多め）</td>
                  <td className="border border-slate-200 px-4 py-3 text-slate-600">自社開発・受託（1〜2年後）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-1.5">テスター／QAの注意点</h3>
              <p className="text-sm text-petrol-deep leading-relaxed">手動テスト中心の現場に長居すると開発スキルが伸びにくい傾向があります。テスト自動化（コードを書く領域）や開発へ移る計画を最初から持っておくことが大切です。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-1.5">SESの注意点</h3>
              <p className="text-sm text-petrol-deep leading-relaxed">配属案件によって経験の質に差が出ます（いわゆる案件ガチャ）。面談で『どんな案件に入れるか』『開発に携われるか』を必ず確認し、運用監視だけで終わらない環境を選びます。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-1.5">前職との掛け合わせを意識する</h3>
              <p className="text-sm text-petrol-deep leading-relaxed">営業出身ならカスタマーサクセス、金融出身ならFinTechの社内SEなど、前職のドメイン知識が活きるポジションは未経験でも通りやすくなります。</p>
            </div>
          </div>
          <p className="text-slate-600 leading-relaxed text-sm mt-4">
            未経験向けの求人に強いエージェントの比較は<Link href="/compare/inexperienced/" className="text-petrol hover:underline">未経験向けエージェント比較</Link>を参照してください。未経験者の支援にも対応する専門エージェントの就職者数と早期離職は、<Link href="/review/unison-career/" className="text-petrol hover:underline">ユニゾンキャリアの評判</Link>で整理しています。
          </p>
        </section>

        {/* ロードマップ */}
        <section id="roadmap" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">6か月学習ロードマップ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            働きながらでも進められる現実的な6か月プランです。ポイントは「1言語をポートフォリオまで深める」「途中でpaizaスキルチェックを挟んで実力を測る」の2点です。
          </p>
          <div className="space-y-4">
            {[
              { period: "1〜2か月目", title: "基礎学習", desc: "HTML/CSS/JavaScript（または学びたい1言語）の基礎を学びます。教材はProgateやドットインストールなどで十分です。1日1〜2時間の学習を習慣化します。" },
              { period: "2か月目末", title: "paizaスキルチェック（初回）", desc: "まず1度受けて現在地を把握します。Dランクからでも問題ありません。継続学習の指標として使います。" },
              { period: "3〜4か月目", title: "フレームワーク／実践", desc: "React・Vue、またはサーバーサイド（Rails・Laravel等）を学習します。小さなアプリを写経ではなく自分で組みます。" },
              { period: "5か月目", title: "ポートフォリオ制作", desc: "オリジナルWebアプリを1つ企画・設計・開発し、GitHubで公開したうえでREADMEに設計意図を記載します。" },
              { period: "5か月目末", title: "paizaスキルチェック（再挑戦）", desc: "ランクアップを狙います。B以上だとスカウトが届きやすくなります（二次情報）。スコアを職務経歴書の補強材料にします。" },
              { period: "6か月目", title: "転職活動開始", desc: "職務経歴書作成、エージェント登録、現実的な入り口の求人へ応募します。学習は継続したまま進めます。" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start border border-slate-200 rounded-lg p-5">
                <span className="flex items-center justify-center min-w-[88px] h-8 rounded-full bg-petrol text-white font-bold text-xs shrink-0 px-2">{item.period}</span>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* paiza */}
        <section id="paiza" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">paizaスキルチェックの活用</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            30代未経験の弱点は「実務実績がない」ことです。これを補えるのがpaiza転職のスキルチェックです。プログラミングのテストでランク（S〜D）が判定され、その実力評価をもとにスカウトが届く仕組みで、書類選考免除のケースもあります（2026年時点の二次情報）。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-4">
            <p className="text-sm font-bold text-slate-700 mb-3">未経験者がpaizaを使うメリット</p>
            <ul className="text-sm text-slate-600 space-y-2">
              <li className="flex gap-2.5 items-start"><span className="text-petrol font-bold shrink-0">✓</span><span>スキルが数値（ランク）で可視化され、『実績がない』弱点を客観指標で補えます</span></li>
              <li className="flex gap-2.5 items-start"><span className="text-petrol font-bold shrink-0">✓</span><span>学歴・経歴の壁が低く、コードで評価されます（二次情報の評判）</span></li>
              <li className="flex gap-2.5 items-start"><span className="text-petrol font-bold shrink-0">✓</span><span>高ランクなら年齢を問わずスカウトが届くという声があります</span></li>
              <li className="flex gap-2.5 items-start"><span className="text-petrol font-bold shrink-0">✓</span><span>書類選考免除のケースがあり、職歴だけで不採用になりにくくなります</span></li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="text-sm font-bold text-amber-800 mb-2">注意点（二次情報の評判より）</p>
            <ul className="text-sm text-amber-700 space-y-1.5">
              <li>・希望条件と合わないスカウトが届くことがあります</li>
              <li>・ランクB以上でないとスカウトが届きにくいという声があります</li>
              <li>・総求人数は大手エージェントより少ないため、他サービスとの併用が前提です</li>
            </ul>
          </div>
          <p className="text-slate-600 leading-relaxed text-sm mt-4">
            使い方は<Link href="/review/paiza/" className="text-petrol hover:underline">paiza転職の評判・使い方</Link>、コーディングテスト全般の対策は<Link href="/knowledge/coding-test/" className="text-petrol hover:underline">コーディングテスト対策</Link>で詳しく解説しています。
          </p>
        </section>

        {/* ポートフォリオ */}
        <section id="portfolio" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ポートフォリオの最低ライン</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「未経験です」だけでは企業は判断できません。最低限、次を満たすオリジナルアプリを1つ用意してください。チュートリアルの写経のままでは評価されにくい点に注意します。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <ul className="space-y-2.5 text-sm text-slate-700">
              {[
                "自分で企画したオリジナルのテーマになっています（チュートリアルの丸写しではありません）",
                "CRUD（作成・閲覧・更新・削除）など基本機能が一通り動きます",
                "GitHubで公開され、READMEに『何を・なぜ・どう作ったか』が書いてあります",
                "可能ならデプロイ済みで、実際に触れるURLがあります",
                "工夫した点・つまずいた点・改善案を言語化できます",
              ].map((c, i) => (
                <li key={i} className="flex gap-2.5 items-start">
                  <span className="text-petrol font-bold shrink-0">✓</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-slate-600 leading-relaxed text-sm mt-4">
            作り込み方は<Link href="/knowledge/portfolio/" className="text-petrol hover:underline">ポートフォリオ作成ガイド</Link>を参照してください。
          </p>
        </section>

        {/* 年収 */}
        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収の現実と『投資期間』の考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            未経験スタートでは、前職より年収が下がるのが一般的です。ここで重要なのは、最初の1〜2年を『投資期間』と捉え、年収より実務経験を優先する割り切りです。
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              職種全体で見れば、システムエンジニア（受託開発）の平均年収は約578.5万円・平均年齢37.1歳（厚生労働省 job tag／令和7年賃金構造基本統計調査ベース）という水準です。未経験で入った直後はこの平均を下回ることが多いですが、実務経験を積みスキルを伸ばせば、平均水準への到達は現実的な目標になります。
            </p>
          </div>

          <h3 id="age-data" className="text-lg font-bold text-slate-800 mt-8 mb-3 scroll-mt-20">30代前半・後半のIT職種の年収目安（公的統計・企業規模別）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、令和7年賃金構造基本統計調査の職種（小分類）・年齢階級別の表から、IT職種の30代の年収目安を算出しました。年収目安は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」です（当サイト算出。ソフトウェア作成者の全年齢では578.5万円となり、job tag の公表値と一致します）。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-100">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">職種・企業規模</th>
                  <th className="border border-slate-200 px-3 py-2">25〜29歳</th>
                  <th className="border border-slate-200 px-3 py-2">30〜34歳</th>
                  <th className="border border-slate-200 px-3 py-2">35〜39歳</th>
                  <th className="border border-slate-200 px-3 py-2">40〜44歳</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["ソフトウェア作成者（企業規模計）", "約485万円", "約560万円", "約636万円", "約686万円"],
                  ["　うち従業員10〜99人の企業", "約433万円", "約499万円", "約580万円", "約581万円"],
                  ["　うち従業員1,000人以上の企業", "約540万円", "約636万円", "約710万円", "約746万円"],
                  ["その他の情報処理・通信技術者（企業規模計）", "約453万円", "約549万円", "約604万円", "約681万円"],
                  ["システムコンサルタント・設計者（企業規模計）", "約642万円", "約866万円", "約968万円", "約1,189万円"],
                  ["参考：ソフトウェア作成者の平均勤続年数", "3.7年", "6.1年", "9.2年", "14.0年"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((c, j) => (
                      <td key={j} className={`border border-slate-200 px-3 py-2 ${j === 0 ? "text-left" : "text-center"}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-4">
            <ul className="text-sm text-slate-600 leading-relaxed space-y-2">
              <li>・ソフトウェア作成者の労働者数は、30〜34歳が約12.9万人、35〜39歳が約9.2万人です（同調査の推計労働者数）。30代はこの職種の中心層の一つです。</li>
              <li>・30〜34歳の平均勤続年数は6.1年です。表の金額は経験を積んだ人を含む平均であり、未経験で入社した直後の年収ではありません。未経験の初年度は、同年代の平均を下回る前提で計画することをおすすめします。</li>
              <li>・同じ30〜34歳でも、従業員10〜99人の企業（約499万円）と1,000人以上の企業（約636万円）では約137万円の差があります。未経験の入り口になりやすいSESや中小企業から、経験を積んで規模の大きい企業へ移ると、この差を埋められる可能性があります。</li>
              <li>・35〜39歳の目安（約636万円）は30〜34歳（約560万円）より約76万円高く、35歳以降も年齢とともに上がる傾向です。ただし、これは在職者の平均であり、35歳以降の未経験採用が容易であることを示すものではありません。</li>
              <li>・SIerで設計や顧客折衝の経験がある方は、システムコンサルタント・設計者（30〜34歳 約866万円）の区分が近い職種です。開発経験のある方がITコンサルタントを目指す場合は、未経験からの転職とは別の進め方になります。</li>
            </ul>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              30代の年収相場やキャリア設計は<Link href="/knowledge/salary-30s/" className="text-petrol hover:underline">30代エンジニアの年収相場</Link>、長期のキャリア設計は<Link href="/knowledge/career-plan/" className="text-petrol hover:underline">キャリアプラン設計</Link>で扱っています。
            </p>
          </div>
        </section>

        {/* 失敗 */}
        <section id="mistakes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">避けるべき3つの失敗</h2>
          <div className="space-y-4">
            {[
              { t: "高額スクールに頼り切ること", d: "数十万円のスクールに通えば自動で転職できるわけではありません。スクールは学習のペースメーカーです。最終的に自分でコードを書ける状態を作らないと面接で見抜かれます。" },
              { t: "最初から年収・職種を絞りすぎること", d: "『自社開発しか受けない』『年収は下げたくない』と最初から絞ると、実務経験を作る機会を逃します。まずは足場を作り、その経験を強みに次の転職で希望条件を目指します。" },
              { t: "学習を続けるだけで応募しないこと", d: "完璧を目指して学習を続け、いつまでも応募しないのは機会損失です。ポートフォリオが最低ラインに達したら、学習を続けながら応募を始めます。" },
            ].map((x, i) => (
              <div key={i} className="bg-red-50 rounded-lg p-5">
                <h3 className="font-bold text-red-800 mb-1.5">{x.t}</h3>
                <p className="text-sm text-red-700 leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 30代視点 */}
        <section id="mid" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代前半と後半で戦略は変わる</h2>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">30代前半：純粋な未経験ルートが通用しやすい</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                30代前半は未経験歓迎の開発・SES求人がまだ一定数あります。学習→ポートフォリオ→paizaで実力を示す代表的な方法が通用しやすい年代です。早めに動くほど選択肢が広がります。
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">30代後半：前職の掛け算を強みにする</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                30代後半は『純粋未経験』より、前職のドメイン知識×ITを掛け合わせたポジション（社内SE・DX推進・業界特化のサポート等）が現実的です。40代に向けた動き方は<Link href="/knowledge/40s-reality/" className="text-petrol hover:underline">40代エンジニア転職のリアル</Link>も参考になります。
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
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

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">未経験からの第一歩を、無料で相談する</h2>
          <p className="text-blue-100 text-sm mb-4">
            未経験向け求人に強いエージェントなら、現実的な入り口の求人紹介から職務経歴書の添削まで無料で支援を受けられます。
          </p>
          <Link href="/#ranking" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">
            おすすめエージェントランキングを見る
          </Link>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/" },
              { name: "ポートフォリオ作成ガイド", href: "/knowledge/portfolio/" },
              { name: "paiza転職の評判・使い方", href: "/review/paiza/" },
              { name: "未経験向けエージェント比較", href: "/compare/inexperienced/" },
              { name: "エンジニアのセカンドキャリア", href: "/knowledge/second-career/" },
              { name: "職務経歴書の書き方", href: "/knowledge/resume/" },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors"
              >
                {item.name} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
