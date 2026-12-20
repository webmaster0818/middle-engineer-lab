import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "プログラマーの就職先｜国勢調査で見る業種別の割合と企業規模別の年収を当サイトが集計【2026年】";
const DESCRIPTION =
  "プログラマー（ソフトウェア作成者）の就職先を、令和2年国勢調査の産業別就業者数で当サイトが集計しました。約75％が情報通信業、約12％が製造業です。賃金構造基本統計調査で企業規模別の年収目安も比べています。";
const URL = "/knowledge/programmer-employers/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "industry", label: "業種別の就職先の割合（国勢調査2020・当サイト集計）" },
  { id: "ranking", label: "勤め先の業種ランキング（産業小分類の上位10）" },
  { id: "types", label: "就職先の種類と統計の分類の対応" },
  { id: "status", label: "雇用形態と住んでいる地域（国勢調査2020）" },
  { id: "size", label: "企業規模別の分布と経験年数別の年収目安（賃金構造基本統計調査）" },
  { id: "howto", label: "30〜40代が就職先を選ぶときの確認点" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "プログラマーの就職先で一番多い業種は何ですか？",
    a: "令和2年国勢調査では、ソフトウェア作成者（プログラマーを含む）38万9,760人のうち、情報通信業に勤める人が29万1,850人（74.9％）で最も多く、そのうちソフトウェア業が25万1,150人（64.4％）です。次いで製造業が4万6,480人（11.9％）です（当サイト集計）。",
  },
  {
    q: "IT企業以外でプログラマーとして働く人はどれくらいいますか？",
    a: "情報通信業以外の産業で働くソフトウェア作成者は97,910人で、全体の約25％です。製造業が最も多く、学術研究・専門・技術サービス業、卸売業・小売業、サービス業、金融業・保険業が続きます。職業分類では社内システムエンジニアもソフトウェア作成者に含まれます。",
  },
  {
    q: "Web系企業で働くプログラマーは何人いますか？",
    a: "国勢調査の産業分類で、ポータルサイト・ASP・ホームページ作成業などが入る「インターネット附随サービス業」に勤めるソフトウェア作成者は2万8,760人（7.4％）です。ただし、ネット通販やインターネット広告の会社は別の産業に分類されるため、Web系と呼ばれる会社で働く人のすべてではありません。",
  },
  {
    q: "大企業と中小企業でプログラマーの年収はどれくらい違いますか？",
    a: "令和7年賃金構造基本統計調査から当サイトが算出した年収目安（所定内給与額×12＋年間賞与等）では、経験10〜14年で1,000人以上の企業が約683万円、10〜99人の企業が約543万円です。月の所定内給与額と賞与の両方に差があります。残業代は含みません。",
  },
  {
    q: "この統計は派遣やSESで働く人をどう数えていますか？",
    a: "国勢調査では、労働者派遣事業所から派遣されている人は派遣先の事業所の業種で数えています。派遣以外の契約で取引先に常駐している人がどちらの業種で回答したかは、統計表からは区別できません。",
  },
];

export default function ProgrammerEmployersPage() {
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
          { name: "プログラマーの就職先" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">プログラマーの就職先｜国勢調査で見る業種別の割合と企業規模別の年収を当サイトが集計</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】プログラマーの就職先（業種・企業規模）</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>令和2年国勢調査では、プログラマーを含む「ソフトウェア作成者」38万9,760人のうち、74.9％が情報通信業（うちソフトウェア業64.4％、インターネット附随サービス業7.4％）、11.9％が製造業に勤めています（当サイト集計）。残る約13％は、技術サービス業、卸売業、派遣先のサービス業、金融業など、IT以外の業種に分散しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・IT企業以外（情報通信業以外）で働くソフトウェア作成者は97,910人で、全体の25.1％です。社内SEやメーカーの開発部門が主にここに入ります</li>
              <li>・賃金構造基本統計調査（令和7年）では、10人以上の企業で働くソフトウェア作成者の39.4％が1,000人以上、28.0％が10〜99人の企業に勤めています</li>
              <li>・経験10〜14年の年収目安は、1,000人以上の企業で約683万円、10〜99人の企業で約543万円です（所定内給与額×12＋年間賞与等、当サイト算出）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「プログラマー 就職先」を調べる方の多くは、どのような業種・規模の会社にプログラマーの仕事があるのかを知りたいと考えています。本記事では、求人情報ではなく、国勢調査で「実際にどの業種で働いているか」を数え、就職先・転職先の分布を当サイトで集計しました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            プログラマーの定義や職種全体の賃金は<Link href="/knowledge/programmer/" className="text-blue-600 hover:underline">プログラマーとは</Link>で、ITエンジニアの職種の分け方は<Link href="/knowledge/it-engineer-types/" className="text-blue-600 hover:underline">ITエンジニアの種類一覧</Link>でご説明しています。本記事は、それらと重ならないよう、勤め先の業種・企業規模に絞って整理しています。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "総務省統計局 令和2年国勢調査 抽出詳細集計 第11-1表・第10表（当サイト集計）",
            "総務省統計局 令和2年国勢調査に用いる産業分類・職業分類、調査結果の利用案内",
            "厚生労働省 令和7年賃金構造基本統計調査（職種）第1表・第14表（当サイト算出）",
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

        <section id="industry" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業種別の就職先の割合（国勢調査2020・当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国勢調査の職業分類では、プログラマーは小分類「104 ソフトウェア作成者」に含まれます。総務省統計局の職業分類は、この小分類の例として「プログラマー，ゲ－ムプログラマー，ＣＧプログラマー，社内システムエンジニア」を挙げています（<a href="https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">令和2年国勢調査に用いる職業分類</a> 30ページ）。システム全体の構成を企画する人は、別の小分類「10a システムコンサルタント・設計者」に分類されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この3つの情報処理・通信技術者について、勤め先の産業（大分類）ごとの人数と構成比を、令和2年国勢調査 抽出詳細集計 第11-1表から当サイトで集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">勤め先の産業（大分類）</th><th className="border border-slate-200 px-3 py-2 text-right">ソフトウェア作成者（人）</th><th className="border border-slate-200 px-3 py-2 text-right">ソフトウェア作成者の構成比</th><th className="border border-slate-200 px-3 py-2 text-right">参考：システムコンサルタント・設計者</th><th className="border border-slate-200 px-3 py-2 text-right">参考：その他の情報処理・通信技術者</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">G 情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">291,850</td><td className="border border-slate-200 px-3 py-2 text-right">74.9％</td><td className="border border-slate-200 px-3 py-2 text-right">81.0％</td><td className="border border-slate-200 px-3 py-2 text-right">64.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">E 製造業</td><td className="border border-slate-200 px-3 py-2 text-right">46,480</td><td className="border border-slate-200 px-3 py-2 text-right">11.9％</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td><td className="border border-slate-200 px-3 py-2 text-right">7.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">L 学術研究，専門・技術サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">15,450</td><td className="border border-slate-200 px-3 py-2 text-right">4.0％</td><td className="border border-slate-200 px-3 py-2 text-right">2.8％</td><td className="border border-slate-200 px-3 py-2 text-right">3.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">I 卸売業，小売業</td><td className="border border-slate-200 px-3 py-2 text-right">13,380</td><td className="border border-slate-200 px-3 py-2 text-right">3.4％</td><td className="border border-slate-200 px-3 py-2 text-right">2.8％</td><td className="border border-slate-200 px-3 py-2 text-right">5.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">R サービス業（他に分類されないもの）</td><td className="border border-slate-200 px-3 py-2 text-right">8,280</td><td className="border border-slate-200 px-3 py-2 text-right">2.1％</td><td className="border border-slate-200 px-3 py-2 text-right">2.2％</td><td className="border border-slate-200 px-3 py-2 text-right">5.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">J 金融業，保険業</td><td className="border border-slate-200 px-3 py-2 text-right">3,360</td><td className="border border-slate-200 px-3 py-2 text-right">0.9％</td><td className="border border-slate-200 px-3 py-2 text-right">1.9％</td><td className="border border-slate-200 px-3 py-2 text-right">2.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">D 建設業</td><td className="border border-slate-200 px-3 py-2 text-right">2,320</td><td className="border border-slate-200 px-3 py-2 text-right">0.6％</td><td className="border border-slate-200 px-3 py-2 text-right">0.9％</td><td className="border border-slate-200 px-3 py-2 text-right">3.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">H 運輸業，郵便業</td><td className="border border-slate-200 px-3 py-2 text-right">1,440</td><td className="border border-slate-200 px-3 py-2 text-right">0.4％</td><td className="border border-slate-200 px-3 py-2 text-right">0.4％</td><td className="border border-slate-200 px-3 py-2 text-right">1.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">K 不動産業，物品賃貸業</td><td className="border border-slate-200 px-3 py-2 text-right">1,420</td><td className="border border-slate-200 px-3 py-2 text-right">0.4％</td><td className="border border-slate-200 px-3 py-2 text-right">0.2％</td><td className="border border-slate-200 px-3 py-2 text-right">0.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">O 教育，学習支援業</td><td className="border border-slate-200 px-3 py-2 text-right">1,130</td><td className="border border-slate-200 px-3 py-2 text-right">0.3％</td><td className="border border-slate-200 px-3 py-2 text-right">0.2％</td><td className="border border-slate-200 px-3 py-2 text-right">0.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">P 医療，福祉</td><td className="border border-slate-200 px-3 py-2 text-right">1,110</td><td className="border border-slate-200 px-3 py-2 text-right">0.3％</td><td className="border border-slate-200 px-3 py-2 text-right">0.3％</td><td className="border border-slate-200 px-3 py-2 text-right">1.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他の産業・分類不能（9区分の合計）</td><td className="border border-slate-200 px-3 py-2 text-right">3,540</td><td className="border border-slate-200 px-3 py-2 text-right">0.9％</td><td className="border border-slate-200 px-3 py-2 text-right">0.9％</td><td className="border border-slate-200 px-3 py-2 text-right">3.3％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">389,760</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。出典：令和2年国勢調査 抽出詳細集計 第11-1表（全国・男女総数・15歳以上就業者）。人数は統計表の値で、10人単位に四捨五入されています。抽出集計のため標本誤差を含みます。構成比は各職業の総数（656,770人・389,760人・207,400人）に対する割合です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソフトウェア作成者は、情報通信業に74.9％が集まっています。一方で、製造業にも46,480人（11.9％）がおり、システムコンサルタント・設計者（6.4％）より製造業の比率が高い点が特徴です。機器に組み込むソフトウェアや、生産設備を制御するソフトウェアの開発がメーカーの社内で行われていることが、背景の一つと考えられます（統計から理由までは分かりません）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">製造業の内訳（中分類・ソフトウェア作成者の人数）</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>26 生産用機械器具製造業：6,760人（ソフトウェア作成者全体の1.7％）</li>
            <li>29 電気機械器具製造業：6,480人（ソフトウェア作成者全体の1.7％）</li>
            <li>30 情報通信機械器具製造業：6,390人（ソフトウェア作成者全体の1.6％）</li>
            <li>27 業務用機械器具製造業：5,580人（ソフトウェア作成者全体の1.4％）</li>
            <li>31 輸送用機械器具製造業：5,440人（ソフトウェア作成者全体の1.4％）</li>
            <li>28 電子部品・デバイス・電子回路製造業：4,210人（ソフトウェア作成者全体の1.1％）</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：令和2年国勢調査 抽出詳細集計 第11-1表。輸送用機械器具製造業のうち、自動車・同附属品製造業は4,430人です。</p>
        </section>

        <section id="ranking" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">勤め先の業種ランキング（産業小分類の上位10）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            産業をさらに細かい小分類で見ると、勤め先の上位は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-right">順位</th><th className="border border-slate-200 px-3 py-2 text-left">勤め先の産業（小分類）</th><th className="border border-slate-200 px-3 py-2 text-left">大分類</th><th className="border border-slate-200 px-3 py-2 text-right">ソフトウェア作成者（人）</th><th className="border border-slate-200 px-3 py-2 text-right">構成比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2">391 ソフトウェア業</td><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">251,150</td><td className="border border-slate-200 px-3 py-2 text-right">64.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">401 インターネット附随サービス業</td><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">28,760</td><td className="border border-slate-200 px-3 py-2 text-right">7.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">3</td><td className="border border-slate-200 px-3 py-2">392 情報処理・提供サービス業</td><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">6,190</td><td className="border border-slate-200 px-3 py-2 text-right">1.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2">311 自動車・同附属品製造業</td><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">4,430</td><td className="border border-slate-200 px-3 py-2 text-right">1.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">5</td><td className="border border-slate-200 px-3 py-2">28a 電子部品・デバイス・電子回路製造業</td><td className="border border-slate-200 px-3 py-2">製造業</td><td className="border border-slate-200 px-3 py-2 text-right">4,210</td><td className="border border-slate-200 px-3 py-2 text-right">1.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2">743 機械設計業</td><td className="border border-slate-200 px-3 py-2">学術研究，専門・技術サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">4,060</td><td className="border border-slate-200 px-3 py-2 text-right">1.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">7</td><td className="border border-slate-200 px-3 py-2">912 労働者派遣業</td><td className="border border-slate-200 px-3 py-2">サービス業（他に分類されないもの）</td><td className="border border-slate-200 px-3 py-2 text-right">3,520</td><td className="border border-slate-200 px-3 py-2 text-right">0.9％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2">543 電気機械器具卸売業</td><td className="border border-slate-200 px-3 py-2">卸売業，小売業</td><td className="border border-slate-200 px-3 py-2 text-right">3,130</td><td className="border border-slate-200 px-3 py-2 text-right">0.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">9</td><td className="border border-slate-200 px-3 py-2">71a 学術・開発研究機関</td><td className="border border-slate-200 px-3 py-2">学術研究，専門・技術サービス業</td><td className="border border-slate-200 px-3 py-2 text-right">3,040</td><td className="border border-slate-200 px-3 py-2 text-right">0.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2 text-right">10</td><td className="border border-slate-200 px-3 py-2">92a 他に分類されない事業サービス業</td><td className="border border-slate-200 px-3 py-2">サービス業（他に分類されないもの）</td><td className="border border-slate-200 px-3 py-2 text-right">2,980</td><td className="border border-slate-200 px-3 py-2 text-right">0.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。出典：令和2年国勢調査 抽出詳細集計 第11-1表。小分類が細分されていない産業は中分類の値で並べています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1位のソフトウェア業だけで全体の64.4％を占め、2位以下とは大きな差があります。3位以下はいずれも1〜2％程度で、自動車・電子部品などの製造業、機械設計業、研究機関、派遣先の事業サービス業などに広く分散しています。就職先の選択肢として件数が多いのはソフトウェア業ですが、IT以外の業種にも一定数の働き口があることが分かります。
          </p>
        </section>

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">就職先の種類と統計の分類の対応</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SIer・Web系・社内SE・メーカーといった呼び方は業界の慣用的な区分で、統計にその区分はありません。そこで、総務省統計局の産業分類の定義（<a href="https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/industry_2020.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">令和2年国勢調査に用いる産業分類</a> 87〜88ページ）をもとに、主な就職先の種類が統計上どこに入るかを当サイトで対応づけました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">就職先の種類（慣用的な呼び方）</th><th className="border border-slate-200 px-3 py-2 text-left">主に入る産業分類</th><th className="border border-slate-200 px-3 py-2 text-left">産業分類の定義・例示（総務省統計局）</th><th className="border border-slate-200 px-3 py-2 text-left">ソフトウェア作成者の人数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">SIer・受託開発会社・パッケージソフト会社・ゲーム会社</td><td className="border border-slate-200 px-3 py-2">391 ソフトウェア業</td><td className="border border-slate-200 px-3 py-2">受託開発ソフトウェア業、情報システム開発業、システムインテグレーションサービス業、組込みソフトウェア業、パッケージソフトウェア業、ゲーム用ソフトウェア作成業</td><td className="border border-slate-200 px-3 py-2">251,150人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Web系（自社サービス・ASP・ポータル等）</td><td className="border border-slate-200 px-3 py-2">401 インターネット附随サービス業</td><td className="border border-slate-200 px-3 py-2">ポータルサイト・サーバ運営業、ASP（アプリケーション・サービス・プロバイダ）、電子認証業、情報ネットワーク・セキュリティ・サービス業、ホームページ作成業</td><td className="border border-slate-200 px-3 py-2">28,760人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メーカーの開発部門（組込み・制御など）</td><td className="border border-slate-200 px-3 py-2">E 製造業の各分類</td><td className="border border-slate-200 px-3 py-2">機器を製造する事業所。ただし、機器に組み込むソフトウェアを作成する独立した事業所は391 ソフトウェア業に分類</td><td className="border border-slate-200 px-3 py-2">46,480人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社内SE（ユーザー企業の情報システム部門）</td><td className="border border-slate-200 px-3 py-2">勤め先の業種（卸売・金融・サービスなど）</td><td className="border border-slate-200 px-3 py-2">職業分類で「社内システムエンジニア」はソフトウェア作成者の例示に含まれ、産業は勤め先の事業で分類</td><td className="border border-slate-200 px-3 py-2">業種ごとに分散</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">派遣で働くプログラマー</td><td className="border border-slate-200 px-3 py-2">派遣先の業種</td><td className="border border-slate-200 px-3 py-2">労働者派遣事業所から派遣されている人は、派遣先の事業所の主な事業の種類で分類</td><td className="border border-slate-200 px-3 py-2">派遣社員は16,350人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。人数は令和2年国勢調査 抽出詳細集計 第11-1表・第10表。派遣の扱いは「令和2年国勢調査 調査結果の利用案内」Ⅲ 用語の解説（産業の≪注意点≫②）によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この対応には限界があります。たとえば、ネット通販の会社は小売業、インターネット広告の会社は広告業に分類されるため、一般にWeb系と呼ばれる会社のすべてが401に入るわけではありません。また、取引先に常駐して働く場合（派遣を除く）にどちらの事業所の産業で回答されたかは、統計表からは区別できません。表の人数は就職先の種類ごとの目安としてご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業以外で働くソフトウェア作成者は25.1％でした。IPAの「DX白書2023」が同じ2020年国勢調査から示した、情報処理・通信に携わる人材（3職種の合計）のうちIT企業以外に所属する人の割合（26.4％）と近い水準です。IPAの「IT企業」の範囲は本記事の情報通信業と完全には一致しないため、目安として比べています。各分類の詳しい説明は、<Link href="/knowledge/sier-types/" className="text-blue-600 hover:underline">SIerの分類</Link>・<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニアとは</Link>・<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link>・<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SEとは</Link>をご覧ください。客先常駐の契約形態の見分け方は<Link href="/knowledge/ses-identify/" className="text-blue-600 hover:underline">SESの見分け方</Link>でご説明しています。
          </p>
        </section>

        <section id="status" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用形態と住んでいる地域（国勢調査2020）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            就職先を考えるうえで、正社員以外の働き方や、地域による偏りも参考になります。令和2年国勢調査 抽出詳細集計 第10表から、ソフトウェア作成者の従業上の地位を集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">従業上の地位</th><th className="border border-slate-200 px-3 py-2 text-right">人数（人）</th><th className="border border-slate-200 px-3 py-2 text-right">構成比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">雇用者（正規の職員・従業員）</td><td className="border border-slate-200 px-3 py-2 text-right">316,160</td><td className="border border-slate-200 px-3 py-2 text-right">81.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用者（労働者派遣事業所の派遣社員）</td><td className="border border-slate-200 px-3 py-2 text-right">16,350</td><td className="border border-slate-200 px-3 py-2 text-right">4.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用者（パート・アルバイト・その他）</td><td className="border border-slate-200 px-3 py-2 text-right">14,470</td><td className="border border-slate-200 px-3 py-2 text-right">3.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">役員</td><td className="border border-slate-200 px-3 py-2 text-right">17,880</td><td className="border border-slate-200 px-3 py-2 text-right">4.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇人のある業主</td><td className="border border-slate-200 px-3 py-2 text-right">1,460</td><td className="border border-slate-200 px-3 py-2 text-right">0.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇人のない業主</td><td className="border border-slate-200 px-3 py-2 text-right">21,950</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">家族従業者</td><td className="border border-slate-200 px-3 py-2 text-right">410</td><td className="border border-slate-200 px-3 py-2 text-right">0.1％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">総数</td><td className="border border-slate-200 px-3 py-2 text-right">389,760</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。出典：令和2年国勢調査 抽出詳細集計 第10表（全国・男女総数）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            正規の職員・従業員が81.1％を占めます。雇人のない業主（いわゆるフリーランスを含む個人事業主）は5.6％、派遣社員は4.2％です。フリーランスと会社員の比較は<Link href="/knowledge/freelance-vs-fulltime/" className="text-blue-600 hover:underline">フリーランスと正社員の比較</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">住んでいる都道府県の上位</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">都道府県</th><th className="border border-slate-200 px-3 py-2 text-right">ソフトウェア作成者（人）</th><th className="border border-slate-200 px-3 py-2 text-right">全国に占める割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">東京都</td><td className="border border-slate-200 px-3 py-2 text-right">102,380</td><td className="border border-slate-200 px-3 py-2 text-right">26.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">神奈川県</td><td className="border border-slate-200 px-3 py-2 text-right">63,480</td><td className="border border-slate-200 px-3 py-2 text-right">16.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">埼玉県</td><td className="border border-slate-200 px-3 py-2 text-right">28,810</td><td className="border border-slate-200 px-3 py-2 text-right">7.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">大阪府</td><td className="border border-slate-200 px-3 py-2 text-right">24,850</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">千葉県</td><td className="border border-slate-200 px-3 py-2 text-right">23,600</td><td className="border border-slate-200 px-3 py-2 text-right">6.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">愛知県</td><td className="border border-slate-200 px-3 py-2 text-right">23,400</td><td className="border border-slate-200 px-3 py-2 text-right">6.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">兵庫県</td><td className="border border-slate-200 px-3 py-2 text-right">12,870</td><td className="border border-slate-200 px-3 py-2 text-right">3.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">福岡県</td><td className="border border-slate-200 px-3 py-2 text-right">11,490</td><td className="border border-slate-200 px-3 py-2 text-right">2.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。出典：令和2年国勢調査 抽出詳細集計 第10表。この表は従業地ではなく、住んでいる地域（常住地）で集計した値です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            東京都・神奈川県・埼玉県・千葉県の1都3県に住む人が218,270人で、全国の56.0％を占めます。地方で就職先を探す場合は、求人の数が首都圏より少ないことを前提に、メーカーやユーザー企業の社内の開発部門も候補に入れると選択肢が広がります。東京への転職の検討点は<Link href="/knowledge/move-to-tokyo-job-change/" className="text-blue-600 hover:underline">上京して転職すると年収と家賃はどう変わるか</Link>をご覧ください。
          </p>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業規模別の分布と経験年数別の年収目安（賃金構造基本統計調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国勢調査には勤め先の企業規模の区分がないため、厚生労働省の令和7年賃金構造基本統計調査（10人以上の企業が対象）で、ソフトウェア作成者の企業規模別の人数と賃金を確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">企業規模</th><th className="border border-slate-200 px-3 py-2 text-right">ソフトウェア作成者の労働者数（推計）</th><th className="border border-slate-200 px-3 py-2 text-right">構成比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">321,930</td><td className="border border-slate-200 px-3 py-2 text-right">39.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100〜999人</td><td className="border border-slate-200 px-3 py-2 text-right">266,590</td><td className="border border-slate-200 px-3 py-2 text-right">32.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10〜99人</td><td className="border border-slate-200 px-3 py-2 text-right">229,340</td><td className="border border-slate-200 px-3 py-2 text-right">28.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">企業規模計（10人以上）</td><td className="border border-slate-200 px-3 py-2 text-right">817,860</td><td className="border border-slate-200 px-3 py-2 text-right">100.0％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。出典：令和7年賃金構造基本統計調査（職種）第1表（産業計・男女計・一般労働者）。統計表の単位は十人で、表では人に換算しています。10人未満の企業は含まれません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜40代の転職では、経験年数に応じた水準が比較の基準になります。第14表の経験年数別の所定内給与額と年間賞与等から、企業規模別の年収目安を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">企業規模</th><th className="border border-slate-200 px-3 py-2 text-right">経験5〜9年</th><th className="border border-slate-200 px-3 py-2 text-right">経験10〜14年</th><th className="border border-slate-200 px-3 py-2 text-right">経験15年以上</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1,000人以上</td><td className="border border-slate-200 px-3 py-2 text-right">約595万円</td><td className="border border-slate-200 px-3 py-2 text-right">約683万円</td><td className="border border-slate-200 px-3 py-2 text-right">約698万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">100〜999人</td><td className="border border-slate-200 px-3 py-2 text-right">約509万円</td><td className="border border-slate-200 px-3 py-2 text-right">約614万円</td><td className="border border-slate-200 px-3 py-2 text-right">約635万円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10〜99人</td><td className="border border-slate-200 px-3 py-2 text-right">約479万円</td><td className="border border-slate-200 px-3 py-2 text-right">約543万円</td><td className="border border-slate-200 px-3 py-2 text-right">約602万円</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">企業規模計（10人以上）</td><td className="border border-slate-200 px-3 py-2 text-right">約534万円</td><td className="border border-slate-200 px-3 py-2 text-right">約608万円</td><td className="border border-slate-200 px-3 py-2 text-right">約650万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト算出。年収目安＝所定内給与額×12＋年間賞与その他特別給与額。残業代などの超過労働給与は含みません。出典：令和7年賃金構造基本統計調査（職種）第14表（産業計・男女計）。経験年数は、その職種についた年からの年数です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            経験10〜14年では、1,000人以上と10〜99人の企業の差は約140万円、15年以上では約96万円でした。経験10〜14年では、月の所定内給与額（1,000人以上42.9万円、10〜99人36.7万円）と年間賞与等（168.2万円、102.9万円）の両方に差があります。経験15年以上では所定内給与額の差は月2.0万円と小さく、差の大部分は年間賞与等（191.0万円、119.6万円）によるものです。企業規模だけで年収が決まるわけではありませんが、提示額を比べる際の目安になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、企業規模計の平均年収や平均年齢は<Link href="/knowledge/programmer/" className="text-blue-600 hover:underline">プログラマーとは</Link>に、大企業とスタートアップの評価軸の違いは<Link href="/knowledge/startup-vs-enterprise/" className="text-blue-600 hover:underline">スタートアップと大企業の比較</Link>に掲載しています。
          </p>
        </section>

        <section id="howto" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30〜40代が就職先を選ぶときの確認点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの統計をもとに、当サイトでは、就職先の候補を次の順で確認することをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>業種で選択肢を広げる</strong>：ソフトウェア業が最大の受け皿ですが、全体の約4分の1は製造業・卸売業・金融業などIT以外の業種で働いています。経験した業務知識（製造・金融・物流など）が生きる業種のユーザー企業も候補になります</li>
            <li><strong>企業規模と経験年数で提示額を比べる</strong>：同じ経験年数でも、企業規模によって年収目安に差があります。上の表の経験年数の列と、提示された年収を比べると判断しやすくなります</li>
            <li><strong>働き方（派遣・常駐・自社開発）を確認する</strong>：統計上の業種が同じソフトウェア業でも、受託開発・自社製品・客先常駐など働き方は会社ごとに異なります。求人票と面接で、開発の場所と契約形態を確認してください</li>
            <li><strong>地域の求人の厚みを確かめる</strong>：ソフトウェア作成者の約56％が1都3県に住んでいます。地方では、メーカーや地元企業の社内開発部門も含めて探すと候補が増えます</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">本記事の数値は、国勢調査が2020年10月時点、賃金構造基本統計調査が2025年6月分（賞与は前年1年間）の調査結果です。現在の求人の件数や個別企業の条件を示すものではありません。</p>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月20日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Stat 令和2年国勢調査 抽出詳細集計 第11-1表「男女，産業（小分類），職業（小分類）別就業者数（15歳以上）」（ファイル d11_01-01・全国・総数）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266808" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266808</a></li>
            <li>e-Stat 令和2年国勢調査 抽出詳細集計 第10表「男女，従業上の地位，職業（小分類）別就業者数（15歳以上）」：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266822" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266822</a></li>
            <li>総務省統計局「令和2年国勢調査に用いる職業分類」（小分類104 ソフトウェア作成者、30ページ）：<a href="https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf</a></li>
            <li>総務省統計局「令和2年国勢調査に用いる産業分類」（中分類39 情報サービス業・中分類40 インターネット附随サービス業、87〜88ページ）：<a href="https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/industry_2020.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/industry_2020.pdf</a></li>
            <li>総務省統計局「令和2年国勢調査 調査結果の利用案内」Ⅲ 調査の結果で用いる用語の解説（産業の≪注意点≫）：<a href="https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/ug_03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/ug_03.pdf</a></li>
            <li>e-Stat 令和7年賃金構造基本統計調査（職種）第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116</a></li>
            <li>e-Stat 令和7年賃金構造基本統計調査（職種）第14表 職種（小分類）、性、経験年数階級別所定内給与額及び年間賞与その他特別給与額（産業計）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421129" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421129</a></li>
            <li>IPA「DX白書2023」第4部第2章（201ページ、情報処理・通信に携わる人材の所属）：<a href="https://www.ipa.go.jp/publish/wp-dx/gmcbt8000000botk-att/000108041.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/publish/wp-dx/gmcbt8000000botk-att/000108041.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "プログラマーとは", href: "/knowledge/programmer/" },
              { name: "ITエンジニアの種類一覧", href: "/knowledge/it-engineer-types/" },
              { name: "SIerの分類", href: "/knowledge/sier-types/" },
              { name: "社内SEとは", href: "/knowledge/shanai-se/" },
              { name: "Webエンジニアとは", href: "/knowledge/web-engineer/" },
              { name: "組み込みエンジニアの仕事内容", href: "/knowledge/embedded-engineer/" },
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
