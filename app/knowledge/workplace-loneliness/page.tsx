import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "職場で孤独を感じる人はどのくらい？正社員・年代別の孤独感と転職の影響を内閣府調査で確認【2026年】";
const DESCRIPTION =
  "職場の孤独を、内閣府の孤独・孤立の全国調査（令和7年）と厚生労働省の統計で確認しました。正社員の約39％が孤独感があると回答しています。年代別・一人暮らし別の割合、転職との関係、相談先を整理しています。";
const URL = "/knowledge/workplace-loneliness/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "survey", label: "本記事で使用する調査" },
  { id: "job", label: "働き方別：正社員の38.6％に孤独感がある" },
  { id: "age", label: "年代別・一人暮らし別の孤独感" },
  { id: "change", label: "転職・職場の出来事と孤独感の関係" },
  { id: "consult", label: "職場に相談相手がいる人は30〜50代で3割前後" },
  { id: "action", label: "転職を考える前に確認すること" },
  { id: "contact", label: "公的な相談先" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "職場で孤独を感じるのは珍しいことですか？",
    a: "珍しいことではありません。内閣府の令和7年の調査では、正社員の38.6％が孤独を感じることが「たまにある」以上と回答しています。ただし、この割合は生活全体の孤独感で、職場に限った数値ではありません。",
  },
  {
    q: "孤独を理由に転職してもよいですか？",
    a: "理由の一つにはなりますが、転職や退職は孤独感に影響を与えた出来事として12.2％の人が挙げています。何が足りないのかを整理し、次の職場の体制を確認したうえで判断することをおすすめします。",
  },
  {
    q: "面接で「孤独だったから」と伝えてもよいですか？",
    a: "そのまま伝えるよりも、「チームで相談しながら開発できる環境で働きたい」のように、希望する働き方として説明すると、入社後の仕事と結びつけて伝えられます。",
  },
  {
    q: "リモートワークの孤独を減らすにはどうすればよいですか？",
    a: "定例の面談や相談の時間を決めておくこと、出社日を設けることが考えられます。一人暮らしの場合は、仕事以外で人と話す予定をあわせて作ることも有効と考えられます。",
  },
];

export default function WorkplaceLonelinessPage() {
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
          { name: "職場の孤独" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">職場で孤独を感じる人はどのくらい？正社員・年代別の孤独感と転職の影響を内閣府調査で確認</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】孤独を感じている正社員の割合</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>内閣府の全国調査（令和7年）では、正社員の38.6％が、孤独を感じることが「たまにある」「時々ある」「しばしばある・常にある」と回答しています。「しばしばある・常にある」に限ると4.5％で、全体の割合と同じです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・30歳代から50歳代は「しばしばある・常にある」の割合が5.7〜6.1％で、調査でも他の年代より高いとされています</li>
              <li>・孤独を感じている人の12.2％が、影響を与えた出来事として「転校・転職・離職・退職」を挙げています</li>
              <li>・この調査は生活全体の孤独感を尋ねたもので、「職場で感じる孤独」だけを測った割合ではありません</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            職場で孤独を感じていても、周囲には話しにくいものです。本記事では、自分だけの問題なのかを判断する手がかりとして、公的な調査の結果を働き方や年代ごとに整理しました。あわせて、転職を考える前に確認したいことと相談先を示しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            上司や同僚との対立、いじめ・嫌がらせなど、対人関係のストレスについては<Link href="/knowledge/workplace-relationship-stress/" className="text-blue-600 hover:underline">職場の人間関係のストレス</Link>で別に整理しています。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "内閣府孤独・孤立対策推進室 人々のつながりに関する基礎調査（令和7年）",
            "厚生労働省 こころの耳・総合労働相談コーナー",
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

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">本記事で使用する調査</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            使用したのは、内閣府孤独・孤立対策推進室の「人々のつながりに関する基礎調査（令和7年）」です。全国の満16歳以上の2万人を無作為に選び、令和7年12月1日を調査期日として実施され、11,873人が回答しました（有効回答率59.4％、令和8年4月14日公表）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この調査には「職場で孤独を感じるか」を直接尋ねる質問はありません。以下の数値は、働いている人が生活全体で感じている孤独感の割合です。
          </p>
        </section>

        <section id="job" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">働き方別：正社員の38.6％に孤独感がある</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">現在の仕事</th><th className="border border-slate-200 px-3 py-2 text-right">回答者数</th><th className="border border-slate-200 px-3 py-2 text-right">しばしばある・常にある</th><th className="border border-slate-200 px-3 py-2 text-right">時々ある</th><th className="border border-slate-200 px-3 py-2 text-right">たまにある</th><th className="border border-slate-200 px-3 py-2 text-right">3つの合計</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">正社員</td><td className="border border-slate-200 px-3 py-2 text-right">3,790人</td><td className="border border-slate-200 px-3 py-2 text-right">4.5％</td><td className="border border-slate-200 px-3 py-2 text-right">14.6％</td><td className="border border-slate-200 px-3 py-2 text-right">19.5％</td><td className="border border-slate-200 px-3 py-2 text-right">38.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">非正規の職員・従業員</td><td className="border border-slate-200 px-3 py-2 text-right">2,341人</td><td className="border border-slate-200 px-3 py-2 text-right">4.8％</td><td className="border border-slate-200 px-3 py-2 text-right">13.5％</td><td className="border border-slate-200 px-3 py-2 text-right">21.3％</td><td className="border border-slate-200 px-3 py-2 text-right">39.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社役員</td><td className="border border-slate-200 px-3 py-2 text-right">359人</td><td className="border border-slate-200 px-3 py-2 text-right">1.4％</td><td className="border border-slate-200 px-3 py-2 text-right">11.4％</td><td className="border border-slate-200 px-3 py-2 text-right">15.9％</td><td className="border border-slate-200 px-3 py-2 text-right">28.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自営業主</td><td className="border border-slate-200 px-3 py-2 text-right">741人</td><td className="border border-slate-200 px-3 py-2 text-right">3.0％</td><td className="border border-slate-200 px-3 py-2 text-right">11.6％</td><td className="border border-slate-200 px-3 py-2 text-right">19.4％</td><td className="border border-slate-200 px-3 py-2 text-right">34.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事を探している人</td><td className="border border-slate-200 px-3 py-2 text-right">418人</td><td className="border border-slate-200 px-3 py-2 text-right">11.0％</td><td className="border border-slate-200 px-3 py-2 text-right">21.1％</td><td className="border border-slate-200 px-3 py-2 text-right">25.1％</td><td className="border border-slate-200 px-3 py-2 text-right">57.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全体</td><td className="border border-slate-200 px-3 py-2 text-right">11,873人</td><td className="border border-slate-200 px-3 py-2 text-right">4.5％</td><td className="border border-slate-200 px-3 py-2 text-right">13.7％</td><td className="border border-slate-200 px-3 py-2 text-right">19.5％</td><td className="border border-slate-200 px-3 py-2 text-right">37.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：内閣府「人々のつながりに関する基礎調査（令和7年）」図1-19。合計は当サイトが3つの割合を足した値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            正社員と非正規の職員・従業員の差は小さく、雇用形態だけで孤独感が大きく変わるわけではありません。一方、仕事を探している人では合計が57.2％、「しばしばある・常にある」が11.0％と高くなっています。孤独を理由に転職を考える場合でも、次の仕事を決める前に退職すると、人と関わる機会がさらに減るおそれがある点に注意が必要です。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年代別・一人暮らし別の孤独感</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年代</th><th className="border border-slate-200 px-3 py-2 text-right">しばしばある・常にある</th><th className="border border-slate-200 px-3 py-2 text-right">時々ある</th><th className="border border-slate-200 px-3 py-2 text-right">たまにある</th><th className="border border-slate-200 px-3 py-2 text-right">3つの合計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">20〜29歳</td><td className="border border-slate-200 px-3 py-2 text-right">5.5％</td><td className="border border-slate-200 px-3 py-2 text-right">16.4％</td><td className="border border-slate-200 px-3 py-2 text-right">20.1％</td><td className="border border-slate-200 px-3 py-2 text-right">42.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">30〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">6.1％</td><td className="border border-slate-200 px-3 py-2 text-right">16.0％</td><td className="border border-slate-200 px-3 py-2 text-right">20.9％</td><td className="border border-slate-200 px-3 py-2 text-right">43.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">40〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">5.7％</td><td className="border border-slate-200 px-3 py-2 text-right">15.7％</td><td className="border border-slate-200 px-3 py-2 text-right">18.8％</td><td className="border border-slate-200 px-3 py-2 text-right">40.2％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">50〜59歳</td><td className="border border-slate-200 px-3 py-2 text-right">5.7％</td><td className="border border-slate-200 px-3 py-2 text-right">16.1％</td><td className="border border-slate-200 px-3 py-2 text-right">20.7％</td><td className="border border-slate-200 px-3 py-2 text-right">42.5％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">60〜69歳</td><td className="border border-slate-200 px-3 py-2 text-right">4.0％</td><td className="border border-slate-200 px-3 py-2 text-right">11.7％</td><td className="border border-slate-200 px-3 py-2 text-right">19.4％</td><td className="border border-slate-200 px-3 py-2 text-right">35.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 図1-3（20歳代から60歳代を抜粋）。合計は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30歳代から50歳代の4割以上が孤独感があると回答しています。同居人の有無による差はさらに大きく、同居人がいる人の合計が34.3％であるのに対し、いない人では54.9％です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">同居人がいない人の年代</th><th className="border border-slate-200 px-3 py-2 text-right">回答者数</th><th className="border border-slate-200 px-3 py-2 text-right">しばしばある・常にある</th><th className="border border-slate-200 px-3 py-2 text-right">時々ある</th><th className="border border-slate-200 px-3 py-2 text-right">たまにある</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">20〜29歳</td><td className="border border-slate-200 px-3 py-2 text-right">242人</td><td className="border border-slate-200 px-3 py-2 text-right">6.6％</td><td className="border border-slate-200 px-3 py-2 text-right">18.6％</td><td className="border border-slate-200 px-3 py-2 text-right">25.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">200人</td><td className="border border-slate-200 px-3 py-2 text-right">14.0％</td><td className="border border-slate-200 px-3 py-2 text-right">18.5％</td><td className="border border-slate-200 px-3 py-2 text-right">26.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">185人</td><td className="border border-slate-200 px-3 py-2 text-right">10.8％</td><td className="border border-slate-200 px-3 py-2 text-right">24.3％</td><td className="border border-slate-200 px-3 py-2 text-right">22.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50〜59歳</td><td className="border border-slate-200 px-3 py-2 text-right">271人</td><td className="border border-slate-200 px-3 py-2 text-right">17.0％</td><td className="border border-slate-200 px-3 py-2 text-right">21.4％</td><td className="border border-slate-200 px-3 py-2 text-right">22.1％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 図1-15。回答者数が少ない区分は、誤差が大きくなります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職場で孤独を感じる背景に、職場の外で人と話す機会が少ないことが重なっている場合があります。一人暮らしでフルリモート勤務の方は、働き方と生活の両方から見直すことをおすすめします。<Link href="/knowledge/remote-work/" className="text-blue-600 hover:underline">リモートワークの転職</Link>もご参照ください。
          </p>
        </section>

        <section id="change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・職場の出来事と孤独感の関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            調査では、現在の孤独感に影響を与えたと思う出来事を複数回答で尋ねています。仕事に関わる項目と、回答の多かった項目を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">出来事</th><th className="border border-slate-200 px-3 py-2 text-right">孤独感がある人（4,479人）</th><th className="border border-slate-200 px-3 py-2 text-right">孤独感がほとんどない・ない人（7,270人）</th><th className="border border-slate-200 px-3 py-2 text-right">差</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">一人暮らし</td><td className="border border-slate-200 px-3 py-2 text-right">19.4％</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td><td className="border border-slate-200 px-3 py-2 text-right">13.8ポイント</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転校・転職・離職・退職（失業を除く）</td><td className="border border-slate-200 px-3 py-2 text-right">12.2％</td><td className="border border-slate-200 px-3 py-2 text-right">3.5％</td><td className="border border-slate-200 px-3 py-2 text-right">8.7ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人間関係による重大なトラブル（いじめ・ハラスメント等を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">10.3％</td><td className="border border-slate-200 px-3 py-2 text-right">1.7％</td><td className="border border-slate-200 px-3 py-2 text-right">8.6ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事上（職場）の重大なトラブル</td><td className="border border-slate-200 px-3 py-2 text-right">6.5％</td><td className="border border-slate-200 px-3 py-2 text-right">2.2％</td><td className="border border-slate-200 px-3 py-2 text-right">4.3ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転居</td><td className="border border-slate-200 px-3 py-2 text-right">6.0％</td><td className="border border-slate-200 px-3 py-2 text-right">1.9％</td><td className="border border-slate-200 px-3 py-2 text-right">4.1ポイント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">特に影響を与えたと思われる出来事はない</td><td className="border border-slate-200 px-3 py-2 text-right">18.6％</td><td className="border border-slate-200 px-3 py-2 text-right">55.7％</td><td className="border border-slate-200 px-3 py-2 text-right">−37.1ポイント</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 図1-63。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職や退職は、孤独感のある人の約8人に1人が影響を与えた出来事として挙げています。転職は環境を変える手段になる一方、それまでの人間関係から離れる出来事でもあります。入社直後に相談相手がいない状態は起こりやすいため、あらかじめ備えておくと負担を減らせます。入社後の進め方は<Link href="/knowledge/first-90days/" className="text-blue-600 hover:underline">転職後90日の過ごし方</Link>でご説明しています。
          </p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職場に相談相手がいる人は30〜50代で3割前後</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            不安や悩みの相談相手がいる人に、その相手を尋ねた結果です。「仕事・学校関係者（職場の同僚など）」を挙げた割合は、働いている人の多い年代でも3割前後でした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年代</th><th className="border border-slate-200 px-3 py-2 text-right">男性：仕事・学校関係者</th><th className="border border-slate-200 px-3 py-2 text-right">男性：友人・知人</th><th className="border border-slate-200 px-3 py-2 text-right">女性：仕事・学校関係者</th><th className="border border-slate-200 px-3 py-2 text-right">女性：友人・知人</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">30〜39歳</td><td className="border border-slate-200 px-3 py-2 text-right">29.7％</td><td className="border border-slate-200 px-3 py-2 text-right">59.7％</td><td className="border border-slate-200 px-3 py-2 text-right">25.5％</td><td className="border border-slate-200 px-3 py-2 text-right">72.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40〜49歳</td><td className="border border-slate-200 px-3 py-2 text-right">31.8％</td><td className="border border-slate-200 px-3 py-2 text-right">58.3％</td><td className="border border-slate-200 px-3 py-2 text-right">28.7％</td><td className="border border-slate-200 px-3 py-2 text-right">72.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50〜59歳</td><td className="border border-slate-200 px-3 py-2 text-right">29.6％</td><td className="border border-slate-200 px-3 py-2 text-right">51.1％</td><td className="border border-slate-200 px-3 py-2 text-right">25.4％</td><td className="border border-slate-200 px-3 py-2 text-right">70.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">60〜69歳</td><td className="border border-slate-200 px-3 py-2 text-right">16.0％</td><td className="border border-slate-200 px-3 py-2 text-right">48.7％</td><td className="border border-slate-200 px-3 py-2 text-right">12.3％</td><td className="border border-slate-200 px-3 py-2 text-right">63.5％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 図1-48（複数回答）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職場に悩みを話せる相手がいないことは、統計上は珍しいことではありません。ただし、相談相手がまったくいない人では「しばしばある・常にある」が23.4％と、いる人の2.5％を大きく上回ります。職場に限らず、話せる相手を1人確保しておくことが大切です。
          </p>
        </section>

        <section id="action" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職を考える前に確認すること</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>何が足りないのかを分ける</strong>：雑談の相手がいないのか、仕事の相談ができないのか、評価や情報から外れていると感じるのかによって、対応が変わります</li>
            <li><strong>仕事の相談の場を予定に入れる</strong>：上司との1対1の面談や、レビュー・設計の相談の時間を定例にすると、話すきっかけを毎回作る必要がなくなります</li>
            <li><strong>職場の外のつながりを持つ</strong>：勉強会やオープンソースの活動は、同じ職種の人と話す機会になります。<Link href="/knowledge/oss-contribution/" className="text-blue-600 hover:underline">OSSへの貢献の始め方</Link>をご覧ください</li>
            <li><strong>異動や勤務形態の変更を相談する</strong>：客先に1人で常駐している、フルリモートで関わりが少ないといった場合は、配置や出社日の変更で改善することがあります</li>
            <li><strong>転職する場合は、面接で体制を確認する</strong>：チームの人数、入社後の担当者、出社の頻度、1対1の面談の有無を質問します。質問の例は<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link>にまとめています</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            上記は当サイトの編集部が整理した一般的な確認項目です。意図的に無視される、仕事を与えられない、情報を知らされないといった状況が続く場合は、パワーハラスメントに当たる可能性があります。種類と判断の考え方は<Link href="/knowledge/harassment-types/" className="text-blue-600 hover:underline">ハラスメントの種類</Link>をご確認ください。
          </p>
        </section>

        <section id="contact" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的な相談先</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">窓口</th><th className="border border-slate-200 px-3 py-2 text-left">方法</th><th className="border border-slate-200 px-3 py-2 text-left">受付時間など</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">働く人の「こころの耳電話相談」（厚生労働省）</td><td className="border border-slate-200 px-3 py-2">電話 0120-565-455（フリーダイヤル）</td><td className="border border-slate-200 px-3 py-2">平日17時〜22時（受付は21時50分まで）、土日10時〜16時（受付は15時50分まで）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">総合労働相談コーナー（都道府県労働局など）</td><td className="border border-slate-200 px-3 py-2">面談・電話、予約不要・無料</td><td className="border border-slate-200 px-3 py-2">窓口によって異なります。職場のいじめ・嫌がらせなど労働問題全般が対象です</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">あなたはひとりじゃない（内閣府）</td><td className="border border-slate-200 px-3 py-2">Webサイトのチャットボットで支援制度や窓口を検索</td><td className="border border-slate-200 px-3 py-2">悩みに応じた相談先を探せます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月16日に各公式サイトで確認しました。受付日時は変更されることがあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            眠れない、食欲がない、仕事に行けないといった状態が続く場合は、転職活動よりも先に、医療機関や勤務先の産業医への相談をおすすめします。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>内閣府「人々のつながりに関する基礎調査（令和7年）調査報告書」（PDF）：<a href="https://www.cao.go.jp/kodoku_koritsu/torikumi/zenkokuchousa/r7/pdf/tyosakekka_gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cao.go.jp/kodoku_koritsu/torikumi/zenkokuchousa/r7/pdf/tyosakekka_gaiyo.pdf</a></li>
            <li>内閣府「孤独・孤立の実態把握に関する全国調査（令和7年）調査結果のポイント」（PDF）：<a href="https://www.cao.go.jp/kodoku_koritsu/torikumi/zenkokuchousa/r7/pdf/tyosakekka_point.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cao.go.jp/kodoku_koritsu/torikumi/zenkokuchousa/r7/pdf/tyosakekka_point.pdf</a></li>
            <li>内閣府「あなたはひとりじゃない」：<a href="https://www.notalone-cas.go.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.notalone-cas.go.jp/</a></li>
            <li>厚生労働省 こころの耳「働く人の『こころの耳電話相談』」：<a href="https://kokoro.mhlw.go.jp/tel-soudan/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kokoro.mhlw.go.jp/tel-soudan/</a></li>
            <li>厚生労働省「総合労働相談コーナーのご案内」：<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "職場の人間関係のストレス", href: "/knowledge/workplace-relationship-stress/" },
              { name: "燃え尽き症候群と転職判断", href: "/knowledge/burnout/" },
              { name: "転職後90日の過ごし方", href: "/knowledge/first-90days/" },
              { name: "リモートワークの転職", href: "/knowledge/remote-work/" },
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
