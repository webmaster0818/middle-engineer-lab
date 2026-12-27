import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ADASとは？先進運転支援システムの機能・自動運転レベルとの違い・新車装着率の推移を国交省データで解説【2026年】";
const DESCRIPTION =
  "ADAS（先進運転支援システム）は、衝突被害軽減ブレーキや車線維持支援など、運転者の操作を支援する装置の総称です。SAE J3016と国土交通省の資料をもとに自動運転レベルとの違いと義務化の時期を整理し、国交省の調査から新車装着率の推移を当サイトで計算しました。";
const URL = "/knowledge/adas/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "ADASの意味と呼び方" },
  { id: "functions", label: "主な機能と自動運転レベル上の扱い" },
  { id: "levels", label: "自動運転レベルとの対応表" },
  { id: "regulation", label: "義務化の時期の一覧" },
  { id: "adoption", label: "新車装着率の推移（当サイト集計）" },
  { id: "supocar", label: "サポカーとサポカー2.0" },
  { id: "limits", label: "運転支援機能の限界" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ADASと自動運転の違いは何ですか？",
    a: "運転の主体が異なります。SAE J3016 では、レベル1・2は運転者による継続的な監視が必要な運転支援、レベル3以上は定められた条件の下でシステムが運転を行う自動運転と定義されています。当サイトでは、レベル1・2の機能と、レベルの対象外とされる衝突被害軽減ブレーキなどの安全装置を ADAS として扱っています。",
  },
  {
    q: "ADASは義務化されていますか？",
    a: "装置ごとに義務化されています。国土交通省の告示により、乗用車等の衝突被害軽減ブレーキは国産の新型車で2021年11月、継続生産車で2025年12月から義務付けられました。ペダル踏み間違い時加速抑制装置は、新型の乗用車で2028年9月から義務付けられる予定です。",
  },
  {
    q: "衝突被害軽減ブレーキがあれば事故は防げますか？",
    a: "防げるとは限りません。国土交通省は、運転支援装置には機能の限界があり作動しない場合もあるとしています。警察庁も、運転支援機能は運転者が前方や周囲の状況を確認して安全運転を行うことを前提としたものであり、自動運転機能とは異なると注意を呼びかけています。",
  },
  {
    q: "ADASの開発ではどのような経験が評価されますか？",
    a: "求人によって異なりますが、ECU などの組込みソフトウェア開発、ブレーキやステアリングの制御、カメラやレーダーの情報を扱う認識処理、機能安全規格 ISO 26262 に沿った開発の経験が関係します。応募前に、求人票でどの工程を担当するかを確認すると判断しやすくなります。",
  },
  {
    q: "サポカーとADASはどのような関係ですか？",
    a: "サポカー（セーフティ・サポートカー）は、衝突被害軽減ブレーキなどの先進安全技術を搭載した車の愛称で、国土交通省が普及に取り組んでいます。2026年7月には、ドライバーモニタリングシステムなどを対象に加えた「サポカー2.0」が発表されました。",
  },
];

export default function AdasPage() {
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
          { name: "ADASとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ADASとは｜先進運転支援システムの機能・自動運転レベルとの違い・新車装着率</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ADASとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ADAS（Advanced Driver Assistance Systems、先進運転支援システム）は、衝突被害軽減ブレーキ、車線維持支援、車間距離制御など、運転者の操作を支援する装置の総称です。運転の主体はあくまで運転者であり、システムが運転を担う自動運転（レベル3以上）とは区別されます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・自動運転レベルとの関係：レベル1・2が運転支援に当たります。衝突被害軽減ブレーキのような瞬間的に介入する装置は、SAE J3016 のレベル分けの対象外です</li>
              <li>・義務化：乗用車等の衝突被害軽減ブレーキは、国産の新型車で2021年11月、継続生産車で2025年12月から義務付けられています</li>
              <li>・普及状況：国土交通省の調査から当サイトで計算すると、2025年に国内で生産された乗用車の衝突被害軽減ブレーキ（対車両）の装着率は99.8％です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、自動運転レベルを定める米国の SAE International の規格 J3016、国土交通省の保安基準改正の報道発表と「ASV技術普及台数調査」、警察庁の公表資料をもとに、ADAS の範囲と普及状況を整理します。装着率は、同調査の装着台数と総生産台数から当サイトで計算した値です。
          </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "SAE International「J3016_202609 Taxonomy and Definitions for Terms Related to Driving Automation Systems for On-Road Motor Vehicles」",
            "国土交通省「ASV技術普及台数調査」（国産車：令和3〜7年、過去調査：平成22年〜令和2年）",
            "国土交通省 保安基準改正の報道発表（令和2年1月31日・令和3年9月30日・令和7年6月17日・令和8年1月9日）",
            "国土交通省「サポカーがVer.2.0に進化します！」（令和8年7月24日）",
            "警察庁「自動運転」",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ADASの意味と呼び方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ADAS は Advanced Driver Assistance Systems の略で、日本語では「先進運転支援システム」と訳されます。当サイトでは、国内の法令で「ADAS」という語を定義した条文を確認できませんでした。国の資料では、次の語が使われています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>先進安全自動車（ASV）：国土交通省は「先進技術を利用してドライバーの安全運転を支援するシステムを搭載した自動車」と説明しています</li>
            <li>運転支援車：国土交通省の ASV 推進検討会は、レベル1・2の車両を説明する用語を「運転支援車」としています</li>
            <li>安全運転サポート車（サポカー）：衝突被害軽減ブレーキなどを搭載した車の愛称です（後述）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省の ASV のページは、関連する外部サイトを「ASV/ADAS紹介サイト」として案内しており、ASV と ADAS をほぼ同じ範囲の語として併記しています。ASV 推進計画は平成3年度から続く取組みで、技術の開発・実用化・普及を促進するプロジェクトと位置付けられています。
          </p>
        </section>

        <section id="functions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主な機能と自動運転レベル上の扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表は、国土交通省が ASV の主な技術として説明している装置に、SAE J3016 での扱いを当サイトで対応させたものです。J3016 は、衝突被害軽減ブレーキ（AEB）や横滑り防止装置（ESC）のように危険な場面で瞬間的に介入する装置と、警報・注意喚起を行う装置を、自動運転レベルの対象外としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">装置（国土交通省の名称）</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">国土交通省の説明</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">SAE J3016 での扱い</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">前方障害物衝突被害軽減ブレーキ</td>
                  <td className="border border-slate-200 px-3 py-2">前方の障害物との衝突を予測して警報し、衝突被害を軽減するために制動制御する装置</td>
                  <td className="border border-slate-200 px-3 py-2">レベルの対象外（瞬間的な介入）</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">ペダル踏み間違い時加速抑制装置</td>
                  <td className="border border-slate-200 px-3 py-2">発進時や低速走行時に、誤操作で衝突するおそれがある場合に急発進や急加速を抑制する装置</td>
                  <td className="border border-slate-200 px-3 py-2">J3016 に個別の記載なし（当サイトでは確認できませんでした）</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">レーンキープアシスト</td>
                  <td className="border border-slate-200 px-3 py-2">走行車線の中央付近を維持するよう操作力を制御する装置</td>
                  <td className="border border-slate-200 px-3 py-2">J3016 は lane keeping assistance（LKA）を対象外の例に挙げています。国交省の装置定義と同じ範囲かどうかは製品ごとに異なる可能性があります</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">車線逸脱警報装置（LDW）</td>
                  <td className="border border-slate-200 px-3 py-2">車線から逸脱しそうになった場合、ドライバーに警報する装置</td>
                  <td className="border border-slate-200 px-3 py-2">レベルの対象外（警報）</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">後側方接近車両注意喚起装置</td>
                  <td className="border border-slate-200 px-3 py-2">走行中に後側方の車両を検知して情報を提供し、ウインカー操作時にはより注意を喚起する装置</td>
                  <td className="border border-slate-200 px-3 py-2">レベルの対象外（注意喚起）</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">定速走行・車間距離制御装置（ACC）</td>
                  <td className="border border-slate-200 px-3 py-2">前のクルマに付いて走る機能（国交省「自動運転のレベル分けについて」の例示）</td>
                  <td className="border border-slate-200 px-3 py-2">J3016 はレベル1の例として ACC を挙げています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            国土交通省の「自動運転のレベル分けについて」では、車線を維持しながら前のクルマに付いて走る機能（LKAS と ACC の組み合わせ）がレベル2の例として示されています。同じ車でも、どの機能を作動させているかによってレベルが変わる点に注意が必要です。J3016 も、レベルは車両ではなく作動中の機能に対して判定するとしています。
          </p>
        </section>

        <section id="levels" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">自動運転レベルとの対応表</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SAE J3016 は2026年9月20日付で改訂され（J3016_202609）、各レベルの簡易な説明文が見直されました。次の表は、改訂版の説明文（当サイト訳）と、国土交通省資料の呼び方、国内の法制度を当サイトで並べたものです。J3016 自体は、簡易な説明文はレベルの定義そのものではないとしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">レベル</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">SAE J3016_202609 の説明（当サイト訳）</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">国土交通省資料の呼び方</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">運転の主体・国内の制度</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">0</td>
                  <td className="border border-slate-200 px-3 py-2">運転の自動化なし</td>
                  <td className="border border-slate-200 px-3 py-2">（資料に記載なし）</td>
                  <td className="border border-slate-200 px-3 py-2">運転者</td>
                </tr>
                <tr className="bg-petrol-soft">
                  <td className="border border-slate-200 px-3 py-2">1</td>
                  <td className="border border-slate-200 px-3 py-2">操舵または速度のどちらかを支援。運転者による継続的な監視と、必要時の介入が必要</td>
                  <td className="border border-slate-200 px-3 py-2">一方向だけの運転支援</td>
                  <td className="border border-slate-200 px-3 py-2">運転者（ADAS の中心となる範囲）</td>
                </tr>
                <tr className="bg-petrol-soft">
                  <td className="border border-slate-200 px-3 py-2">2</td>
                  <td className="border border-slate-200 px-3 py-2">操舵と速度の両方を支援。運転者による継続的な監視と、必要時の介入が必要</td>
                  <td className="border border-slate-200 px-3 py-2">縦・横方向の運転支援</td>
                  <td className="border border-slate-200 px-3 py-2">運転者（ADAS の中心となる範囲）</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">3</td>
                  <td className="border border-slate-200 px-3 py-2">定められた条件の下で自動運転。警告や明らかな車両の不具合があれば人の運転が必要</td>
                  <td className="border border-slate-200 px-3 py-2">特定条件下で自動運転</td>
                  <td className="border border-slate-200 px-3 py-2">条件内はシステム。改正道路交通法（令和2年4月施行）で公道走行が可能に</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">4</td>
                  <td className="border border-slate-200 px-3 py-2">定められた条件の下で自動運転。危険回避のための人の運転は不要</td>
                  <td className="border border-slate-200 px-3 py-2">特定条件下で完全自動運転</td>
                  <td className="border border-slate-200 px-3 py-2">条件内はシステム。特定自動運行の許可制度（令和5年4月施行）</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">5</td>
                  <td className="border border-slate-200 px-3 py-2">人が運転できるあらゆる条件で自動運転。人の運転は不要</td>
                  <td className="border border-slate-200 px-3 py-2">完全自動運転</td>
                  <td className="border border-slate-200 px-3 py-2">システム</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            国土交通省の資料（2023年）では、高速道路でのレベル3の自動運転車が2021年3月に販売開始されたことが「世界初」として紹介されています。警察庁は、レベル3では使用条件を満たさなくなる場合などに、運転者が自動運行装置から運転操作を直ちに確実に引き継ぐことが求められると説明しています。
          </p>
        </section>

        <section id="regulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">義務化の時期の一覧</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省の報道発表から、乗用車に関係する主な ADAS の義務付けの時期を当サイトでまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">装置・改正内容</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">対象</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">新型車</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">継続生産車</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">発表日</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">衝突被害軽減ブレーキ（協定規則第152号）</td>
                  <td className="border border-slate-200 px-3 py-2">乗車定員10人未満の乗用車、車両総重量3.5トン以下の貨物車</td>
                  <td className="border border-slate-200 px-3 py-2">国産車 2021年11月／輸入車 2024年7月</td>
                  <td className="border border-slate-200 px-3 py-2">国産車 2025年12月／輸入車 2026年7月（軽トラックは2027年9月）</td>
                  <td className="border border-slate-200 px-3 py-2">2020年1月31日</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">衝突被害軽減ブレーキに対自転車の制動要件を追加</td>
                  <td className="border border-slate-200 px-3 py-2">同上</td>
                  <td className="border border-slate-200 px-3 py-2">2024年7月1日</td>
                  <td className="border border-slate-200 px-3 py-2">2026年7月1日</td>
                  <td className="border border-slate-200 px-3 py-2">2021年9月30日</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">ペダル踏み間違い時加速抑制装置（協定規則第175号）</td>
                  <td className="border border-slate-200 px-3 py-2">オートマチックの乗用車（電気自動車を含む）</td>
                  <td className="border border-slate-200 px-3 py-2">2028年9月1日（輸入車は2029年9月1日）</td>
                  <td className="border border-slate-200 px-3 py-2">発表資料に記載なし</td>
                  <td className="border border-slate-200 px-3 py-2">2025年6月17日</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">ペダル踏み間違い時加速抑制装置の要件強化（歩行者・クリープ走行時を追加）</td>
                  <td className="border border-slate-200 px-3 py-2">乗車定員10人未満のオートマチックの乗用車、車両総重量3.5トン以下のオートマチックの貨物車</td>
                  <td className="border border-slate-200 px-3 py-2">2030年9月</td>
                  <td className="border border-slate-200 px-3 py-2">2032年9月</td>
                  <td className="border border-slate-200 px-3 py-2">2026年1月9日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            国土交通省は、衝突被害軽減ブレーキの新車への義務付けを「世界に先駆けて」行うものと説明しています。同省の概要資料では、欧州の義務化開始は2024年7月とされています。適用時期は今後の告示改正で変わる可能性があるため、最新の内容は国土交通省の発表をご確認ください。
          </p>
        </section>

        <section id="adoption" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">新車装着率の推移（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省の「ASV技術普及台数調査」は、各年1月から12月に日本国内向けに生産された車両について、装置ごとの装着台数と総生産台数を公表しています。当サイトでは、乗用車（普通・小型と軽の合計）の装着台数を総生産台数で割り、装着率を計算しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">2021〜2025年（乗用車合計）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">装置</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2021年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2022年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2023年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2024年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2025年</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["衝突被害軽減ブレーキ（対車両）", "97.2％", "97.8％", "99.0％", "99.8％", "99.8％"],
                  ["衝突被害軽減ブレーキ（対歩行者・昼間）", "96.4％", "97.7％", "98.9％", "99.7％", "99.8％"],
                  ["衝突被害軽減ブレーキ（対歩行者・夜間・街灯なし）", "71.4％", "81.8％", "89.2％", "92.9％", "95.1％"],
                  ["衝突被害軽減ブレーキ（対自転車）", "49.1％", "60.1％", "72.0％", "78.5％", "83.5％"],
                  ["車線逸脱警報", "97.1％", "97.8％", "99.0％", "99.8％", "99.8％"],
                  ["車線逸脱抑制", "63.1％", "72.0％", "81.7％", "86.1％", "86.9％"],
                  ["車線維持支援", "49.2％", "53.9％", "62.9％", "69.1％", "68.8％"],
                  ["全車速域定速走行・車間距離制御装置", "―", "―", "―", "76.5％", "76.3％"],
                  ["ペダル踏み間違い時加速抑制（前進・後退対応、対車両）", "90.6％", "91.8％", "93.8％", "95.3％", "95.1％"],
                  ["ドライバーモニタリングシステム", "2.6％", "3.9％", "7.4％", "10.9％", "11.0％"],
                  ["ドライバー異常時対応システム（減速停止型・自動検知式）", "2.2％", "7.5％", "21.1％", "27.1％", "27.1％"],
                  ["総生産台数（台）", "3,361,263", "3,179,716", "3,668,806", "3,445,304", "3,543,182"],
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="border border-slate-200 px-3 py-2">{row[0]}</td>
                    {row.slice(1).map((v, j) => (
                      <td key={j} className="border border-slate-200 px-3 py-2 text-right">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-xs leading-6 mt-2 mb-6">
            出典：国土交通省「ASV技術普及台数調査（国産車）」の乗用車合計の装着台数・総生産台数から当サイトで計算（小数第2位を四捨五入）。「―」は同調査で数値が掲載されていない年です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">2010〜2020年（過去調査・乗用）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">装置</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2010年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2012年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2014年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2016年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2017年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2018年</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2020年</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["衝突被害軽減ブレーキ", "0.9％", "2.4％", "11.9％", "42.8％", "57.8％", "73.7％", "91.5％"],
                  ["車線逸脱警報", "0.3％", "1.7％", "8.6％", "40.4％", "56.9％", "71.6％", "90.9％"],
                  ["全車速域定速走行・車間距離制御装置", "0.2％", "1.6％", "2.8％", "13.7％", "13.1％", "16.7％", "28.0％"],
                  ["車線維持支援制御装置", "0.3％", "0.1％", "1.4％", "13.7％", "19.8％", "26.9％", "40.0％"],
                  ["ペダル踏み間違い時加速抑制装置", "―", "2.0％", "32.2％", "41.6％", "58.0％", "69.6％", "83.6％"],
                  ["総生産台数（台）", "3,939,768", "4,265,993", "4,377,953", "4,285,369", "4,624,760", "4,634,449", "4,044,976"],
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="border border-slate-200 px-3 py-2">{row[0]}</td>
                    {row.slice(1).map((v, j) => (
                      <td key={j} className="border border-slate-200 px-3 py-2 text-right">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-xs leading-6 mt-2 mb-4">
            出典：国土交通省「ASV技術普及状況調査（過去調査〜令和2年）」の乗用の装着台数・総生産台数から当サイトで計算。「―」は調査を実施していない年です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">集計から読み取れること</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>衝突被害軽減ブレーキの装着率は、2014年の11.9％から2017年に57.8％となり、この年に初めて5割を超えました。2014年から2019年までの5年間で75.1ポイント上昇しています</li>
            <li>2025年は対車両・対歩行者（昼間）とも99.8％で、義務付けの対象となる装置はほぼすべての新車に装着されています</li>
            <li>対自転車は2021年の49.1％から2025年の83.5％へ34.4ポイント、夜間・街灯なしの対歩行者は23.6ポイント上昇しました。検知できる対象の範囲は、現在も広がっている段階にあるといえます</li>
            <li>ドライバーモニタリングシステムは2025年でも11.0％にとどまり、後述のサポカー2.0で追加された装置のうち、当サイトで装着率を計算できたもののなかで最も低い値です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、国土交通省は令和3年（2021年）調査で調査方法を変更しており、令和2年以前の集計とは相違があるとしています。過去調査も平成27年調査で区分を変更しています。そのため、2020年以前と2021年以降の値は、同じ装置名であっても目安としての比較にとどめてください。
          </p>
        </section>

        <section id="supocar" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サポカーとサポカー2.0</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省は、平成29年（2017年）から、衝突被害軽減ブレーキやペダル踏み間違い時加速抑制装置などを搭載した車を「安全運転サポート車（愛称：セーフティ・サポートカー、略称：サポカー）」として普及に取り組んできました。令和8年（2026年）7月24日には、対象装置を拡大した「サポカー2.0」が発表されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">区分</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">対象装置（国土交通省のコンセプト資料）</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">2025年の装着率（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">サポカー1.0（ワイド）</td>
                  <td className="border border-slate-200 px-3 py-2">衝突被害軽減ブレーキ、ペダル踏み間違い時加速抑制装置、車線逸脱警報装置、先進ライト</td>
                  <td className="border border-slate-200 px-3 py-2 text-right">衝突被害軽減ブレーキ（対歩行者・昼間）99.8％ など</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">サポカー2.0（ベーシックⅠ）</td>
                  <td className="border border-slate-200 px-3 py-2">上記に加え、道路標識注意喚起装置、先進事故自動緊急通報装置</td>
                  <td className="border border-slate-200 px-3 py-2 text-right">道路標識注意喚起（情報提供・最高速度）89.4％</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">サポカー2.0（ベーシックⅡ）</td>
                  <td className="border border-slate-200 px-3 py-2">上記に加え、ドライバーモニタリングシステム</td>
                  <td className="border border-slate-200 px-3 py-2 text-right">11.0％</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">サポカー2.0（ベーシックⅢ）</td>
                  <td className="border border-slate-200 px-3 py-2">上記に加え、ドライバー異常時対応システム</td>
                  <td className="border border-slate-200 px-3 py-2 text-right">27.1％（減速停止型・自動検知式）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-xs leading-6 mt-2 mb-4">
            区分と対象装置は国土交通省「セーフティ・サポートカー2.0（サポカー2.0）のコンセプト」の図にもとづきます。同資料は、サポカー2.0ではサポカー1.0よりも高性能な装置が対象になるとしています。装着率は ASV技術普及台数調査の装置区分で計算した参考値であり、サポカー2.0の性能要件を満たす装置の割合ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省は、サポカーの区分は搭載している装置の違いによる分類であり、装置の性能を評価したものではないとしています。
          </p>
        </section>

        <section id="limits" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">運転支援機能の限界</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省は、衝突被害軽減ブレーキなどの運転支援装置について「機能には限界があり作動しない場合もあります」とし、過信せずに安全運転を続けることが重要だとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            警察庁も、衝突被害軽減ブレーキや定速走行・車間距離制御の性能を過信・誤用して前の車に追突するなどの事故が国内外で発生していると注意を呼びかけています。同庁は、運転支援機能は運転者が絶えず前方・周囲の状況を確認して安全運転を行うことを前提としたものであり、自動運転機能とは異なると説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ADAS の開発は、車載の組込みソフトウェア、制御、画像などの認識処理、安全性の論証にまたがります。当サイトでは、求人票を読む際の目安として、次の4つの領域に分けて整理しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left">領域</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">主な業務の例</th>
                  <th className="border border-slate-200 px-3 py-2 text-left">関係する経験</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">組込みソフトウェア</td>
                  <td className="border border-slate-200 px-3 py-2">ECU 上で動くソフトウェアの設計・実装・試験</td>
                  <td className="border border-slate-200 px-3 py-2">C/C++、リアルタイム処理、車載ネットワーク</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">制御</td>
                  <td className="border border-slate-200 px-3 py-2">ブレーキ・ステアリング・速度の制御ロジックの開発</td>
                  <td className="border border-slate-200 px-3 py-2">制御工学、モデルベース開発、実車・ベンチでの評価</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">認識（画像・センサー）</td>
                  <td className="border border-slate-200 px-3 py-2">カメラ・レーダーの情報から車両・歩行者・標識などを検出する処理の開発</td>
                  <td className="border border-slate-200 px-3 py-2">画像処理、機械学習、センサーデータの扱い</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">機能安全・品質</td>
                  <td className="border border-slate-200 px-3 py-2">ISO 26262 に沿った安全要求の定義、設計・検証の文書化</td>
                  <td className="border border-slate-200 px-3 py-2">要求管理、テスト設計、規格対応の開発プロセス</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            ISO 26262 は「Road vehicles — Functional safety」（自動車の機能安全）の規格群です。ISO の公式ページによると、第1部（用語）は2018年12月発行の第2版で、量産される道路車両に搭載され、電気・電子（E/E）システムを含む安全関連システムに適用されます（モペッドを除く）。同ページでは改訂版（ISO/DIS 26262-1）が開発中と表示されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            認識処理では AI の活用が進んでいます。交通政策審議会の報告書（2026年6月）は、衝突被害軽減ブレーキやドライバーモニタリングシステムなどで AI を活用した周辺環境や対象物の認識性能が向上し、検知の確実性や作動タイミングの精度が高まっていると述べています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>組込み開発の工程と求められる知識を確認する場合：<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link></li>
            <li>組込みエンジニアの転職市場を確認する場合：<Link href="/skill/embedded/" className="text-blue-600 hover:underline">組込みエンジニアの転職市場ガイド</Link></li>
            <li>自動車業界への転職ルートを検討する場合：<Link href="/industry/mobility/" className="text-blue-600 hover:underline">モビリティ・自動車IT業界へのエンジニア転職ガイド</Link></li>
            <li>製造業での経験を活かす場合：<Link href="/industry/manufacturing/" className="text-blue-600 hover:underline">製造業からIT転職はできる？</Link></li>
            <li>認識処理に使われる AI の分類を確認する場合：<Link href="/knowledge/ai-types/" className="text-blue-600 hover:underline">AIの種類とは</Link></li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票に「ADAS 開発」とだけ書かれている場合は、面談で、担当する機能（ブレーキ・車線維持・車間距離制御など）、担当工程（要求定義・実装・評価）、ISO 26262 への対応の有無を確認すると、業務内容を把握しやすくなります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月27日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>SAE International「J3016_202609 Taxonomy and Definitions for Terms Related to Driving Automation Systems for On-Road Motor Vehicles」：<a href="https://www.sae.org/standards/j3016_202609-taxonomy-definitions-terms-related-driving-automation-systems-road-motor-vehicles" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.sae.org/standards/j3016_202609-taxonomy-definitions-terms-related-driving-automation-systems-road-motor-vehicles</a></li>
            <li>国土交通省「ASV（先進安全自動車）」：<a href="https://www.mlit.go.jp/jidosha/anzen/01asv/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/jidosha/anzen/01asv/index.html</a></li>
            <li>国土交通省「ASV技術普及台数調査（国産車）」：<a href="https://www.mlit.go.jp/jidosha/anzen/01asv/data/r7hukyuudaisu_kokusan.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/jidosha/anzen/01asv/data/r7hukyuudaisu_kokusan.pdf</a></li>
            <li>国土交通省「ASV技術普及状況調査（過去調査〜令和2年）」：<a href="https://www.mlit.go.jp/jidosha/anzen/01asv/data/r3souchakudaisu.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/jidosha/anzen/01asv/data/r3souchakudaisu.pdf</a></li>
            <li>国土交通省「自動運転のレベル分けについて」：<a href="https://www.mlit.go.jp/common/001226541.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/common/001226541.pdf</a></li>
            <li>国土交通省「自動運転に関する取組進捗状況について」（2023年）：<a href="https://www.mlit.go.jp/jidosha/content/001583988.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/jidosha/content/001583988.pdf</a></li>
            <li>国土交通省 報道発表「乗用車等の衝突被害軽減ブレーキに関する国際基準を導入し、新車を対象とした義務付けを行います。」（令和2年1月31日）：<a href="https://www.mlit.go.jp/report/press/jidosha08_hh_003618.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/jidosha08_hh_003618.html</a></li>
            <li>国土交通省「乗用車等の衝突被害軽減ブレーキに関する保安基準（概要）」：<a href="https://www.mlit.go.jp/report/press/content/001326170.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/content/001326170.pdf</a></li>
            <li>国土交通省「道路運送車両の保安基準等の一部を改正する省令及び道路運送車両の保安基準の細目を定める告示等の一部を改正する告示について」（令和3年9月30日）：<a href="https://www.mlit.go.jp/report/press/content/001425717.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/content/001425717.pdf</a></li>
            <li>国土交通省 報道発表「ペダル踏み間違い時加速抑制装置の搭載を義務づけます！」（令和7年6月17日）：<a href="https://www.mlit.go.jp/report/press/jidosha10_hh_000330.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/jidosha10_hh_000330.html</a></li>
            <li>国土交通省 報道発表「ペダル踏み間違い時加速抑制装置の基準を強化します！」（令和8年1月9日）：<a href="https://www.mlit.go.jp/report/press/jidosha10_hh_000336.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/jidosha10_hh_000336.html</a></li>
            <li>国土交通省 報道発表「サポカーがVer.2.0に進化します！」（令和8年7月24日）：<a href="https://www.mlit.go.jp/report/press/jidosha07_hh_000571.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/jidosha07_hh_000571.html</a></li>
            <li>国土交通省「セーフティ・サポートカー2.0（サポカー2.0）のコンセプト」：<a href="https://www.mlit.go.jp/report/press/content/002013118.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/content/002013118.pdf</a></li>
            <li>国土交通省「サポカー及びサポカーＳの愛称及びキャンペーンロゴの使用上のお願い」：<a href="https://www.mlit.go.jp/common/001191061.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/common/001191061.pdf</a></li>
            <li>交通政策審議会陸上交通分科会自動車部会「交通事故のない社会を目指した今後の車両安全のあり方について」（令和8年6月30日）：<a href="https://www.mlit.go.jp/policy/shingikai/content/002009549.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/policy/shingikai/content/002009549.pdf</a></li>
            <li>警察庁「自動運転」：<a href="https://www.npa.go.jp/bureau/traffic/selfdriving/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.npa.go.jp/bureau/traffic/selfdriving/index.html</a></li>
            <li>ISO「ISO 26262-1:2018 Road vehicles — Functional safety — Part 1: Vocabulary」：<a href="https://committee.iso.org/standard/68383.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://committee.iso.org/standard/68383.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "組み込みエンジニアの仕事内容", href: "/knowledge/embedded-engineer/" },
              { name: "組込みエンジニアの転職市場ガイド", href: "/skill/embedded/" },
              { name: "モビリティ・自動車IT業界へのエンジニア転職ガイド", href: "/industry/mobility/" },
              { name: "AIの種類とは", href: "/knowledge/ai-types/" },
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
