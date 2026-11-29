import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "プログラマーの勉強時間｜公的統計で見る技術者の学習時間と実施率【2026年】";
const DESCRIPTION =
  "プログラマー・エンジニアの勉強時間を公的統計で確かめました。総務省の社会生活基本調査では、技術者の自己学習は1日平均9分（週約1時間）、学習した日の平均は109分です。IPA調査の先端IT従事者の年間学習時間は平均38.9時間でした。30代・40代の差も集計しています。";
const URL = "/knowledge/study-time/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "sources-overview", label: "勉強時間を確かめる3種類のデータ" },
  { id: "occupation", label: "職業別の学習時間と実施率（当サイト集計）" },
  { id: "age", label: "技術者の年代別・曜日別の学習時間（当サイト集計）" },
  { id: "frequency", label: "有業者の年齢別の実施率と頻度（当サイト集計）" },
  { id: "ipa", label: "IT人材の年間学習時間（IPA調査）" },
  { id: "methods", label: "開発者は何で学んでいるか（Stack Overflow調査）" },
  { id: "reading", label: "勉強時間を考える際の読み方（当サイトの整理）" },
  { id: "related", label: "学習・キャリアの詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "プログラマー・エンジニアは1日にどのくらい勉強していますか？",
    a: "総務省「令和3年社会生活基本調査」では、職業が「技術者」の有業者の「学習・自己啓発・訓練（学業以外）」の時間は、学習しなかった人も含めた平均で1日9分（週全体の平均）でした。調査日に学習した人の割合は8.3％で、学習した人だけの平均は109分です。有業者全体（1日7分、行動者率5.7％、行動者平均123分）と比べると、学習する人の割合が高いことが特徴です。なお、統計の職業分類はプログラマーだけを切り出しておらず、「技術者」には製造・建築・土木などの技術者も含まれます。",
  },
  {
    q: "エンジニアの勉強時間は何時間が目安ですか？",
    a: "公的な基準として示された目安は、当サイトで確認した範囲では見当たりませんでした。参考となる実績値としては、IPAの「デジタル時代のスキル変革等に関する調査（2024年度）」で、先端IT領域に従事する会社員の会社の指示によらない年間学習時間が平均38.9時間（30代46.0時間、40代41.1時間）でした。月に換算すると約3.2時間（30代約3.8時間、40代約3.4時間）です（当サイト算出）。これは回答の平均値であり、推奨される時間ではありません。必要な時間は、目標とする職種や資格、現在の業務内容によって異なります。",
  },
  {
    q: "30代・40代で勉強している人はどのくらいいますか？",
    a: "社会生活基本調査では、過去1年間に何らかの学習・自己啓発・訓練をした有業者の割合は、30〜34歳47.8％、35〜39歳45.9％、40〜44歳39.9％、45〜49歳38.8％でした。「パソコンなどの情報処理」に限ると、30〜34歳21.8％、40〜44歳16.8％です。IPA調査では、先端IT従事者の会社員のうち年間学習を「実施していない」人は30代7.8％、40代9.5％でした。いずれも年齢が上がると実施率が下がる傾向がありますが、IT人材の中では先端領域かどうかによる差の方が大きくなっています。",
  },
  {
    q: "勉強していないエンジニアはどのくらいいますか？",
    a: "IPA調査では、会社員のデジタル人材のうち、会社の指示によらない学習を過去1年間に「実施していない」人は全体で24.5％、先端IT従事者で10.4％、非先端IT従事者で42.3％でした（個人調査報告書p.30）。Stack Overflow Developer Survey 2025では、回答者の26.7％が「過去1年に新しいコーディング技術やプログラミング言語を学ばなかった」と答えています。調査の対象と質問の仕方が異なるため、数値を直接比べることはできません。",
  },
  {
    q: "エンジニアはどのような方法で勉強していますか？",
    a: "Stack Overflow Developer Survey 2025（過去1年の学習方法、複数回答、回答33,454件）では、技術ドキュメントが67.8％で最も多く、検索・フォーラムなどのオンライン資料58.7％、Stack Overflow 51.4％、動画50.0％、AIコード生成ツールなど44.0％が続きました。35〜44歳では、AIツール（47.2％）や書籍（31.4％）の割合が全体より高く、学校（6.8％）は低くなっています。回答者は主にStack Overflowの利用者で、世界177か国からの回答である点にご注意ください。",
  },
  {
    q: "会社の研修や業務中の調べものは勉強時間に含まれますか？",
    a: "本記事の社会生活基本調査の数値には含まれません。同調査の「学習・自己啓発・訓練（学業以外）」は個人の自由時間に行う学習で、職場で命ぜられて受けた研修は「仕事」に分類されます。IPA調査の学習時間も「会社の指示ではなく」行った学習を尋ねています。そのため、実際に技術の習得に使っている時間は、業務中の学習を含めるとこれらの数値より長い可能性があります。",
  },
];

const overviewRows = [
  { src: "総務省「令和3年社会生活基本調査」（2021年10月）", what: "職業別・年齢別・従業上の地位別の自由時間の学習時間（1日の平均）と、過去1年に学習した人の割合", note: "職業は「技術者」までの区分。プログラマー単独の値はない。会社の研修は含まない" },
  { src: "IPA「デジタル時代のスキル変革等に関する調査（2024年度）」個人調査", what: "企業に所属するデジタル人材1,454名の、会社の指示によらない年間学習時間", note: "調査会社のモニターによる回答。平均は選択肢の中間値から算出" },
  { src: "Stack Overflow Developer Survey 2025", what: "世界の開発者の学習の有無と学習方法", note: "Stack Overflowの利用者が中心。時間は尋ねていない" },
];

const occupationRows = [
  { name: "有業者全体", rateYear: "41.9％", rateIt: "18.7％", daysIt: "67.7日", avg: "7分", rateDay: "5.7％", doerAvg: "123分" },
  { name: "専門的・技術的職業従事者", rateYear: "60.7％", rateIt: "30.9％", daysIt: "79.3日", avg: "11分", rateDay: "9.6％", doerAvg: "122分" },
  { name: "うち技術者", rateYear: "61.9％", rateIt: "41.9％", daysIt: "88.0日", avg: "9分", rateDay: "8.3％", doerAvg: "109分" },
  { name: "事務従事者", rateYear: "47.3％", rateIt: "22.1％", daysIt: "55.4日", avg: "7分", rateDay: "6.1％", doerAvg: "117分" },
  { name: "販売従事者", rateYear: "41.6％", rateIt: "17.9％", daysIt: "64.0日", avg: "8分", rateDay: "5.3％", doerAvg: "148分" },
];

const engineerAgeRows = [
  { age: "30歳未満", avg: "12分", rateDay: "12.1％", doerAvg: "103分", work: "403分", n: "855" },
  { age: "30〜39歳", avg: "8分", rateDay: "7.0％", doerAvg: "100分", work: "398分", n: "1,421" },
  { age: "40〜49歳", avg: "11分", rateDay: "9.0％", doerAvg: "102分", work: "417分", n: "1,894" },
  { age: "50〜59歳", avg: "6分", rateDay: "6.4％", doerAvg: "91分", work: "417分", n: "1,930" },
  { age: "技術者 総数", avg: "9分", rateDay: "8.3％", doerAvg: "109分", work: "400分", n: "7,445" },
];

const dayRows = [
  { day: "週全体の平均", eng: "9分", engRate: "8.3％", all: "7分", allRate: "5.7％" },
  { day: "平日", eng: "7分", engRate: "7.6％", all: "6分", allRate: "5.5％" },
  { day: "うち仕事のある平日", eng: "6分", engRate: "7.3％", all: "4分", allRate: "4.8％" },
  { day: "土曜日", eng: "15分", engRate: "9.6％", all: "9分", allRate: "5.9％" },
  { day: "日曜日", eng: "16分", engRate: "10.8％", all: "10分", allRate: "6.2％" },
];

const ageRateRows = [
  { age: "25〜29歳", total: "48.7％", it: "22.6％" },
  { age: "30〜34歳", total: "47.8％", it: "21.8％" },
  { age: "35〜39歳", total: "45.9％", it: "19.3％" },
  { age: "40〜44歳", total: "39.9％", it: "16.8％" },
  { age: "45〜49歳", total: "38.8％", it: "16.0％" },
  { age: "50〜54歳", total: "39.4％", it: "16.4％" },
  { age: "有業者全体", total: "41.9％", it: "18.7％" },
];

const freqRows = [
  { freq: "年に1〜4日", rate: "4.1％" },
  { freq: "年に5〜9日", rate: "2.0％" },
  { freq: "年に10〜19日（月に1日）", rate: "2.9％" },
  { freq: "年に20〜39日（月に2〜3日）", rate: "2.3％" },
  { freq: "年に40〜99日（週に1日）", rate: "1.9％" },
  { freq: "年に100〜199日（週に2〜3日）", rate: "1.7％" },
  { freq: "年に200日以上（週に4日以上）", rate: "2.2％" },
];

const sizeRows = [
  { name: "雇用されている人（全体）", rateYear: "42.1％", rateIt: "18.7％", avg: "7分" },
  { name: "従業者1〜4人の企業", rateYear: "35.2％", rateIt: "15.6％", avg: "8分" },
  { name: "100〜299人", rateYear: "40.5％", rateIt: "18.3％", avg: "6分" },
  { name: "1000人以上", rateYear: "47.1％", rateIt: "21.1％", avg: "8分" },
  { name: "うち5000人以上", rateYear: "48.1％", rateIt: "21.9％", avg: "10分" },
  { name: "雇人のない業主（個人で働く人など）", rateYear: "42.3％", rateIt: "20.5％", avg: "10分" },
];

const ipaRows = [
  { group: "先端IT従事者 全体（n=812）", none: "10.3％", over100: "11.4％", avg: "38.9時間", month: "約3.2時間" },
  { group: "先端IT従事者 30代（n=219）", none: "7.8％", over100: "13.6％", avg: "46.0時間", month: "約3.8時間" },
  { group: "先端IT従事者 40代（n=243）", none: "9.5％", over100: "13.2％", avg: "41.1時間", month: "約3.4時間" },
  { group: "非先端IT従事者 全体（n=641）", none: "42.4％", over100: "5.5％", avg: "20.5時間", month: "約1.7時間" },
  { group: "非先端IT従事者 30代（n=146）", none: "42.5％", over100: "4.8％", avg: "20.2時間", month: "約1.7時間" },
  { group: "非先端IT従事者 40代（n=193）", none: "45.1％", over100: "7.8％", avg: "24.0時間", month: "約2.0時間" },
];

const soRows = [
  { method: "技術ドキュメント", all: "67.8％", a3544: "68.6％", a4554: "67.0％" },
  { method: "その他のオンライン資料（検索・フォーラム・コミュニティ）", all: "58.7％", a3544: "56.8％", a4554: "60.4％" },
  { method: "Stack Overflow / Stack Exchange", all: "51.4％", a3544: "48.2％", a4554: "52.5％" },
  { method: "動画（講座・認定に付属しないもの）", all: "50.0％", a3544: "48.0％", a4554: "48.4％" },
  { method: "AIコード生成ツール・AIを利用したアプリ", all: "44.0％", a3544: "47.2％", a4554: "45.6％" },
  { method: "ブログ・ポッドキャスト", all: "34.8％", a3544: "38.5％", a4554: "39.0％" },
  { method: "オンライン講座・認定資格", all: "32.7％", a3544: "33.4％", a4554: "34.0％" },
  { method: "書籍・紙の媒体", all: "30.4％", a3544: "31.4％", a4554: "35.1％" },
  { method: "同僚・職場での訓練（OJT）", all: "25.6％", a3544: "25.9％", a4554: "23.2％" },
  { method: "学校（大学など）", all: "16.6％", a3544: "6.8％", a4554: "6.5％" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function StudyTimePage() {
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
          { name: "プログラマーの勉強時間" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          プログラマーの勉強時間｜公的統計で見る技術者の学習時間と実施率
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】プログラマー・エンジニアはどのくらい勉強しているのか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>公的統計では、技術者の自由時間の学習は1日平均9分（週に約1時間）です。毎日学習する人は少数ですが、学習する人の割合は他の職業より高く、学習した日には平均で約1時間50分を充てています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・1日の学習時間：職業が「技術者」の有業者は、学習しなかった人も含めた週全体の平均で1日9分、有業者全体は7分です。調査日に学習した人だけの平均は109分でした（総務省「令和3年社会生活基本調査」から当サイト集計）</li>
              <li>・学習した人の割合：過去1年間に何らかの学習をした技術者は61.9％、「パソコンなどの情報処理」（プログラミングを含む）を学んだ技術者は41.9％で、有業者全体（41.9％・18.7％）を大きく上回ります</li>
              <li>・曜日の違い：技術者の学習時間は平日7分に対し、土曜日15分、日曜日16分で、休日に多く学習しています</li>
              <li>・IT人材の年間学習時間：IPAの調査では、先端IT領域に従事する会社員の会社の指示によらない学習は年平均38.9時間（月約3.2時間、当サイト換算）、それ以外の領域の会社員は20.5時間で、42.4％が学習を実施していませんでした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「エンジニアは毎日勉強が必要」という説明は多く見られますが、実際にどのくらいの時間を学習に充てているかを示す数字は多くありません。本記事では、総務省の社会生活基本調査の統計表（e-Stat）から職業別・年齢別・曜日別の学習時間と実施率を当サイトで集計し、IPAのIT人材調査とStack Overflowの開発者調査の結果とあわせてご紹介します。学習の進め方そのものは<Link href="/knowledge/continuous-learning/" className="text-blue-600 hover:underline">30代・40代エンジニアの学び続ける技術</Link>で扱っています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["総務省統計局「令和3年社会生活基本調査」生活行動編 第1-9表・第7-2表・第7-5表・第7-6表、生活時間編 第13-1表・第14-1〜14-3表（e-Stat）", "IPA「デジタル時代のスキル変革等に関する調査（2024年度）」個人調査報告書", "Stack Overflow Developer Survey 2025"]}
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

        <section id="sources-overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">勉強時間を確かめる3種類のデータ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアの学習時間を示すデータは、公的統計、IT人材を対象にした調査、開発者コミュニティの調査に分けられます。それぞれ対象と測り方が異なるため、当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料</th>
                  <th className={th}>測っているもの</th>
                  <th className={th}>読むときの注意</th>
                </tr>
              </thead>
              <tbody>
                {overviewRows.map((r) => (
                  <tr key={r.src}>
                    <td className={td}>{r.src}</td>
                    <td className={td}>{r.what}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">整理は当サイトによるものです。各資料の確認日は2026年11月29日です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            社会生活基本調査は、約9万1千世帯の10歳以上の世帯員約19万人を対象とした国の基幹統計調査です。2021年10月20日現在で実施され、1日の生活時間は10月16日から24日までのうち連続する2日間について記入されています。5年ごとの調査で、当サイトの確認日時点では2021年調査が最新の公表結果です。調査時期が新型コロナウイルス感染症の流行期に当たる点も、読む際の前提としてご留意ください。
          </p>
        </section>

        <section id="occupation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職業別の学習時間と実施率（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            社会生活基本調査の生活行動編（過去1年間に学習したかどうか）と生活時間編（調査日に何分学習したか）の統計表から、有業者の値を職業別に抜き出しました。「パソコンなどの情報処理」は、同調査の内容例示でパソコンソフトの使用方法、プログラミング、ITパスポート・基本情報技術者などの学習を指します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職業（有業者）</th>
                  <th className={`${th} text-right`}>過去1年に学習した人の割合</th>
                  <th className={`${th} text-right`}>うちパソコンなどの情報処理</th>
                  <th className={`${th} text-right`}>情報処理を学んだ人の年間平均日数</th>
                  <th className={`${th} text-right`}>1日の平均学習時間（全員の平均）</th>
                  <th className={`${th} text-right`}>調査日に学習した人の割合</th>
                  <th className={`${th} text-right`}>学習した人の平均時間</th>
                </tr>
              </thead>
              <tbody>
                {occupationRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} text-right`}>{r.rateYear}</td>
                    <td className={`${td} text-right`}>{r.rateIt}</td>
                    <td className={`${td} text-right`}>{r.daysIt}</td>
                    <td className={`${td} text-right`}>{r.avg}</td>
                    <td className={`${td} text-right`}>{r.rateDay}</td>
                    <td className={`${td} text-right`}>{r.doerAvg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：総務省統計局「令和3年社会生活基本調査」生活行動編（調査票A）学習・自己啓発・訓練 第7-5表（行動者率、男女総数・目的総数）・第7-6表（平均行動日数）、生活時間編 第14-1表（総平均時間）・第14-3表（行動者率）・第14-2表（行動者平均時間）、いずれも週全体・男女総数・介護の状況総数・年齢総数。集計方法：各表の該当する行と列の値を転記しました（2026年11月29日、当サイト実施）。</p>

          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            技術者は、過去1年に何らかの学習をした人の割合（61.9％）が有業者全体の約1.5倍、「パソコンなどの情報処理」を学んだ人の割合（41.9％）が約2.2倍でした（当サイト算出）。情報処理を学んだ技術者は、年間に平均88.0日学習しており、これは週に1.7日程度に当たります。一方、1日の平均学習時間は9分で、専門的・技術的職業従事者全体（11分）をやや下回ります。学習した日の時間（109分）は有業者全体（123分）より短く、技術者は「1回あたりの時間は長くないが、学ぶ人が多い」傾向が読み取れます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学習の目的別に見ると、「パソコンなどの情報処理」を「現在の仕事に役立てるため」に学んだ技術者は34.3％、「自分の教養を高めるため」は15.7％でした（第7-5表、目的は複数回答）。技術者の学習は、業務に直結した内容が中心と言えます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この統計には、次の注意点があります。第一に、職業の区分は「技術者」までで、プログラマーやシステムエンジニアだけの値はありません。調査の職業分類は令和2年国勢調査の中分類「技術者」に対応しており、情報処理・通信技術者のほか、製造・建築・土木などの技術者も含まれます。第二に、「学習・自己啓発・訓練」は個人の自由時間に行う学習で、職場で命ぜられて受けた研修は「仕事」に分類されます。業務中の調べものや社内研修の時間は含まれません。第三に、1日の平均学習時間は学習しなかった人も含めた平均で、週全体の値は月曜日から日曜日の平均です。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術者の年代別・曜日別の学習時間（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            生活時間編 第14表から、技術者の学習時間を年代別に抜き出しました。比較のため、同じ表の仕事の時間も並べています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>技術者の年代</th>
                  <th className={`${th} text-right`}>1日の平均学習時間（全員の平均）</th>
                  <th className={`${th} text-right`}>調査日に学習した人の割合</th>
                  <th className={`${th} text-right`}>学習した人の平均時間</th>
                  <th className={`${th} text-right`}>1日の平均仕事時間（参考）</th>
                  <th className={`${th} text-right`}>サンプルサイズ</th>
                </tr>
              </thead>
              <tbody>
                {engineerAgeRows.map((r) => (
                  <tr key={r.age}>
                    <td className={td}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.avg}</td>
                    <td className={`${td} text-right`}>{r.rateDay}</td>
                    <td className={`${td} text-right`}>{r.doerAvg}</td>
                    <td className={`${td} text-right`}>{r.work}</td>
                    <td className={`${td} text-right`}>{r.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：総務省統計局「令和3年社会生活基本調査」生活時間編（調査票A）第14-1表・第14-2表・第14-3表（週全体、男女総数、介護の状況総数、職業「技術者」）。サンプルサイズは統計表に掲載された値です。集計は当サイトによるものです（2026年11月29日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            技術者の1日の平均学習時間は、30代が8分、40代が11分で、年代による差は数分程度でした。学習した人の平均時間も、30歳未満から40代まで100分前後でほぼ同じです。30代は1日の仕事時間が398分、40代は417分で、仕事の時間が長い年代でも学習の時間に大きな違いは見られません。ただし、年代別の値はサンプルが少なくなるため、数分の差は誤差の範囲である可能性があります。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">曜日別の学習時間（技術者と有業者全体）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>曜日</th>
                  <th className={`${th} text-right`}>技術者：1日の平均学習時間</th>
                  <th className={`${th} text-right`}>技術者：学習した人の割合</th>
                  <th className={`${th} text-right`}>有業者全体：1日の平均学習時間</th>
                  <th className={`${th} text-right`}>有業者全体：学習した人の割合</th>
                </tr>
              </thead>
              <tbody>
                {dayRows.map((r) => (
                  <tr key={r.day}>
                    <td className={td}>{r.day}</td>
                    <td className={`${td} text-right`}>{r.eng}</td>
                    <td className={`${td} text-right`}>{r.engRate}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.allRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上 第14-1表・第14-3表（曜日別、男女総数、年齢総数）。「仕事のある平日」は出張・研修などを除く日です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            技術者の学習時間は、平日の7分に対して土曜日15分、日曜日16分と、休日には平日の約2倍になります。仕事のある平日は6分でした。週全体の1日9分を7日分にすると約63分で、技術者全体の平均としては「平日に少し、休日に多く、週に約1時間」という配分です（当サイト算出）。
          </p>
        </section>

        <section id="frequency" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">有業者の年齢別の実施率と頻度（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            過去1年間に学習した人の割合は、生活行動編の第1-9表で年齢5歳刻みに集計されています。職業別の年齢区分はないため、ここでは有業者全体の値を掲載します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢（有業者）</th>
                  <th className={`${th} text-right`}>過去1年に学習した人の割合</th>
                  <th className={`${th} text-right`}>うちパソコンなどの情報処理</th>
                </tr>
              </thead>
              <tbody>
                {ageRateRows.map((r) => (
                  <tr key={r.age}>
                    <td className={td}>{r.age}</td>
                    <td className={`${td} text-right`}>{r.total}</td>
                    <td className={`${td} text-right`}>{r.it}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：総務省統計局「令和3年社会生活基本調査」生活行動編 第1-9表（男女総数、ふだんの就業状態「有業者」、健康状態総数、頻度総数）。集計は当サイトによるものです（2026年11月29日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            有業者で学習した人の割合は30代前半の47.8％から40代前半の39.9％へ下がり、情報処理の学習も21.8％から16.8％に下がっています。30代後半から40代前半にかけての低下が最も大きく、この年代では学習の時間を確保しにくくなる状況がうかがえます。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">「パソコンなどの情報処理」を学んだ頻度（有業者全体）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>過去1年の頻度</th>
                  <th className={`${th} text-right`}>有業者に占める割合</th>
                </tr>
              </thead>
              <tbody>
                {freqRows.map((r) => (
                  <tr key={r.freq}>
                    <td className={td}>{r.freq}</td>
                    <td className={`${td} text-right`}>{r.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上 第1-9表（有業者、年齢総数、頻度別）。内訳の合計（17.1％）は総数（18.7％）と一致しません。統計表の「総数」には「不詳」などを含むためです（統計局「利用上の注意」）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            情報処理を週に1日以上（年40日以上）学んだ有業者は5.8％で、情報処理を学んだ人（18.7％）の約3割に当たります（当サイト算出）。残りの約7割は、月に数日以下の頻度でした。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">勤め先の規模・働き方別（有業者全体）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>従業上の地位・従業者規模</th>
                  <th className={`${th} text-right`}>過去1年に学習した人の割合</th>
                  <th className={`${th} text-right`}>うちパソコンなどの情報処理</th>
                  <th className={`${th} text-right`}>1日の平均学習時間</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} text-right`}>{r.rateYear}</td>
                    <td className={`${td} text-right`}>{r.rateIt}</td>
                    <td className={`${td} text-right`}>{r.avg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上 生活行動編 第7-2表（行動者率、男女総数・目的総数）、生活時間編 第13-1表（週全体、男女総数の総平均時間）。従業者規模は勤め先の企業全体の従業者数です。集計は当サイトによるものです（2026年11月29日）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            雇用されている人では、勤め先の規模が大きいほど学習した人の割合が高く、従業者1000人以上の企業では47.1％、1〜4人の企業では35.2％でした。1日の平均学習時間は、5000人以上の企業と雇人のない業主（フリーランスなど個人で働く人を含む区分）がいずれも10分で、雇用されている人全体の7分を上回ります。なお、この表は職業を問わない有業者全体の値です。
          </p>
        </section>

        <section id="ipa" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT人材の年間学習時間（IPA調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            独立行政法人情報処理推進機構（IPA）の「デジタル時代のスキル変革等に関する調査（2024年度）」は、企業に所属する20〜59歳のデジタル人材1,454名（調査会社の登録モニター、2025年2月17日〜3月11日に調査）に、この1年間に会社の指示ではなく、業務のスキル向上やキャリア形成のために行った学習・自己啓発の時間を尋ねています。報告書では、AI・データサイエンス、アジャイル・DevOps、サイバーセキュリティ、IoTなどの領域で業務に従事する人を「先端IT従事者」、それ以外を「非先端IT従事者」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分（会社員）</th>
                  <th className={`${th} text-right`}>学習を実施していない</th>
                  <th className={`${th} text-right`}>年100時間以上（当サイト合算）</th>
                  <th className={`${th} text-right`}>年間の平均時間</th>
                  <th className={`${th} text-right`}>月あたり（当サイト換算）</th>
                </tr>
              </thead>
              <tbody>
                {ipaRows.map((r) => (
                  <tr key={r.group}>
                    <td className={td}>{r.group}</td>
                    <td className={`${td} text-right`}>{r.none}</td>
                    <td className={`${td} text-right`}>{r.over100}</td>
                    <td className={`${td} text-right`}>{r.avg}</td>
                    <td className={`${td} text-right`}>{r.month}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「デジタル時代のスキル変革等に関する調査（2024年度）個人調査報告書」（2025年8月7日公開）p.31「補足：年代別 キャリア形成のために行った学習時間（年間）」。年100時間以上は「100〜200時間未満」と「200時間以上」の割合の合計、月あたりは年間の平均時間÷12で、いずれも当サイトで算出しました。報告書の平均時間は、選択肢の各時間帯の中間値（200時間以上は225時間）から算出された値です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            先端IT従事者は約9割が学習を実施しており、30代の平均は年46.0時間、40代は41.1時間でした。報告書も、先端ITの30代・40代で学びの時間が多いと指摘しています。一方、非先端IT従事者は4割強が学習を実施しておらず、平均は年20〜24時間程度にとどまります。同じ報告書の「学びに対する姿勢」の設問では、「学ぶ必要性は感じているが学んでいない」と答えた人が非先端IT従事者で30.4％、先端IT従事者で10.3％でした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            社会生活基本調査の技術者の1日9分を1年分にすると約55時間になります（当サイト算出）が、IPA調査とは対象・期間・質問の方法が異なるため、両者の値を直接比べることはできません。IT人材の需要や先端領域の人材不足の状況は、<Link href="/knowledge/it-jinzai-demand/" className="text-blue-600 hover:underline">IT人材の需要を公的統計で確かめた記事</Link>でご説明しています。
          </p>
        </section>

        <section id="methods" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発者は何で学んでいるか（Stack Overflow調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow Developer Survey 2025は、2025年5月29日〜6月23日に実施され、177か国の49,009件の回答が集計されています。「過去1年に新しいコーディング技術やプログラミング言語を学んだか」という設問（回答46,708件）では、69.1％が「学んだ」、26.7％が「学んでいない」、4.3％が「コーディングを学び始めた・学生」と回答しました。過去1年の学習方法（複数回答）は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>学習方法（過去1年、複数回答）</th>
                  <th className={`${th} text-right`}>全回答者（n=33,454）</th>
                  <th className={`${th} text-right`}>35〜44歳（n=8,457）</th>
                  <th className={`${th} text-right`}>45〜54歳（n=3,991）</th>
                </tr>
              </thead>
              <tbody>
                {soRows.map((r) => (
                  <tr key={r.method}>
                    <td className={td}>{r.method}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.a3544}</td>
                    <td className={`${td} text-right`}>{r.a4554}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Stack Overflow「2025 Developer Survey」1. Developers「How did you learn to code in the past year?」（年齢別の表示を含む）。項目名は当サイトで日本語にしました。「ゲーム・コーディングチャレンジ」「ブートキャンプ」「その他」は表から省いています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            全回答者では技術ドキュメント（67.8％）が最も多く、35〜44歳・45〜54歳でもほぼ同じ割合でした。年代による違いが目立つのは、学校（全体16.6％に対し35〜44歳6.8％）、AIツール（同44.0％に対し47.2％）、書籍（45〜54歳で35.1％）です。また、AIに関する学習の設問（回答45,065件）では、36.3％が「仕事やキャリアのためにAIツールの使い方を学んだ」と回答し、「過去1年に学習の時間を取らなかった」は10.8％でした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この調査の回答者は主にStack Overflowのサイト内告知やメールマガジンなどを通じて集められており、日本の開発者の傾向を代表するものではありません。学習に使える無料のサービスは、<Link href="/knowledge/free-learning-sites/" className="text-blue-600 hover:underline">プログラミングの無料学習サイトの比較</Link>で公式ページの情報をもとにまとめています。
          </p>
        </section>

        <section id="reading" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">勉強時間を考える際の読み方（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの統計から読み取れる点を当サイトで整理しました。いずれも統計の平均値にもとづく目安であり、必要な学習時間を示すものではありません。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>平均は「週に約1時間」</strong>：技術者の自由時間の学習は、学習しない人も含めた平均で1日9分、週に約63分です。「毎日2時間」のような学習量は、統計上の平均を大きく上回る水準です</li>
            <li><strong>差がつくのは「学ぶかどうか」</strong>：学習した日の時間は年代を問わず100分前後で、差が大きいのは学習した人の割合です。IPA調査でも、学習を実施していない人の割合が先端ITと非先端ITで約4倍異なります</li>
            <li><strong>40代前半から実施率が下がる</strong>：有業者で学習した人の割合は30代前半の47.8％から40代前半の39.9％に下がります。30代・40代の転職では、学習を続けていること自体が他の応募者との違いになり得ます</li>
            <li><strong>業務中の学習は統計に含まれない</strong>：社会生活基本調査もIPA調査も、会社の指示による研修は対象外です。業務で新しい技術を扱う機会があれば、統計に表れない学習の時間になります</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            学習の時間を確保する具体的な方法は<Link href="/knowledge/continuous-learning/" className="text-blue-600 hover:underline">30代・40代エンジニアの学び続ける技術</Link>で、公的な補助金を使った学び直しは<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリングとは</Link>でご説明しています。学んだ成果を転職で示す方法は<Link href="/knowledge/portfolio/" className="text-blue-600 hover:underline">30〜40代エンジニアのポートフォリオの見せ方</Link>をご覧ください。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">学習・キャリアの詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事はエンジニアの学習時間を統計で確かめることに絞ってご説明しました。近いテーマは次の記事で扱っており、それぞれ目的が異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>学習の進め方・時間の作り方・資格の考え方：<Link href="/knowledge/continuous-learning/" className="text-blue-600 hover:underline">30代・40代エンジニアの学び続ける技術</Link></li>
            <li>無料で使える学習サービスの範囲と価格：<Link href="/knowledge/free-learning-sites/" className="text-blue-600 hover:underline">プログラミングの無料学習サイト</Link></li>
            <li>補助金を使った職種転換：<Link href="/knowledge/reskilling/" className="text-blue-600 hover:underline">リスキリングとは</Link></li>
            <li>IT人材の需給と先端領域の不足：<Link href="/knowledge/it-jinzai-demand/" className="text-blue-600 hover:underline">IT人材の需要</Link></li>
            <li>生成AIの普及と求められるスキル：<Link href="/knowledge/generative-ai-era/" className="text-blue-600 hover:underline">生成AI時代に生き残るエンジニアのスキル</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>総務省統計局「令和3年社会生活基本調査の概要」：https://www.stat.go.jp/data/shakai/2021/gaiyou.html</li>
            <li>総務省統計局「令和3年社会生活基本調査の結果」（利用上の注意を含む）：https://www.stat.go.jp/data/shakai/2021/kekka.html</li>
            <li>総務省統計局「令和3年社会生活基本調査 用語の解説（調査票A関係）」：https://www.stat.go.jp/data/shakai/2021/pdf/kaisetsua.pdf</li>
            <li>生活行動編 第1-9表 男女,ふだんの就業状態,ふだんの健康状態,頻度,年齢,学習・自己啓発・訓練の種類別行動者率(15歳以上)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032222683</li>
            <li>生活行動編 第7-2表 男女,従業上の地位、従業者規模,目的,学習・自己啓発・訓練の種類別行動者率(有業者)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032222808</li>
            <li>生活行動編 第7-5表 男女,職業,目的,学習・自己啓発・訓練の種類別行動者率(有業者)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032222811</li>
            <li>生活行動編 第7-6表 男女,職業,学習・自己啓発・訓練の種類別平均行動日数(有業者)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032222812</li>
            <li>生活時間編 第13-1表 曜日,男女,従業上の地位、従業者規模,行動の種類別総平均時間(有業者)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032223917</li>
            <li>生活時間編 第14-1表 曜日,男女,介護の状況,職業,年齢,行動の種類別総平均時間(有業者)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032223944</li>
            <li>生活時間編 第14-2表 同 行動者平均時間(有業者)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032223945</li>
            <li>生活時間編 第14-3表 同 行動者率(有業者)（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000032223946</li>
            <li>IPA「デジタル時代のスキル変革等に関する調査（2024年度）」：https://www.ipa.go.jp/jinzai/chousa/skill-henkaku2024.html</li>
            <li>IPA「デジタル時代のスキル変革等に関する調査（2024年度）個人調査報告書」：https://www.ipa.go.jp/jinzai/chousa/tbl5kb000000a7iv-att/skill-henkaku2024-kojin.pdf</li>
            <li>Stack Overflow「2025 Developer Survey」Developers：https://survey.stackoverflow.co/2025/developers</li>
            <li>Stack Overflow「2025 Developer Survey」Methodology：https://survey.stackoverflow.co/2025/methodology</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "30代・40代エンジニアの学び続ける技術【学習戦略】", href: "/knowledge/continuous-learning/" },
              { name: "プログラミングの無料学習サイト9選", href: "/knowledge/free-learning-sites/" },
              { name: "リスキリングとは", href: "/knowledge/reskilling/" },
              { name: "IT人材の需要｜公的統計で確かめる", href: "/knowledge/it-jinzai-demand/" },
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
