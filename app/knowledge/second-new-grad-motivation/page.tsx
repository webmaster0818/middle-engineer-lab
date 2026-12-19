import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "第二新卒の志望動機｜企業が若手の中途採用で重視する点（意欲72.7％・職業経験42.3％）と組み立て方の型【2026年】";
const DESCRIPTION =
  "第二新卒の志望動機は、意欲の根拠と1〜3年の実務経験の2点で組み立てるのが目安です。厚生労働省の調査で企業が若手の中途採用で重視した点を、情報通信業と新卒採用を比べて当サイトで集計しました。";
const URL = "/knowledge/second-new-grad-motivation/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "data", label: "企業は若手正社員の採用で何を重視しているか" },
  { id: "it", label: "情報通信業の比較：中途採用では経験と専門知識の比重が高い（当サイト集計）" },
  { id: "frame", label: "新卒枠か中途枠か：応募する枠で書き方が変わる" },
  { id: "reason", label: "前職を辞めた理由と志望動機をつなげる" },
  { id: "build", label: "第二新卒の志望動機の組み立て方（型）" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "第二新卒は何年目までを指しますか。",
    a: "法令上の定義はありません。本記事では、学校を卒業しておおむね3年以内に初めての勤務先を離れて転職する方を指しています。若者雇用促進法に基づく厚生労働省の指針は、卒業後少なくとも3年間は新卒の採用枠に応募できるようにすることを事業主に求めています（努力義務）。実際に新卒枠で応募できるかは、各社の募集要項でご確認ください。",
  },
  {
    q: "第二新卒の志望動機では、経験と意欲のどちらを重視して書くべきですか。",
    a: "両方が必要です。令和5年若年者雇用実態調査では、若年正社員の中途採用で最も重視された点は「職業意識・勤労意欲・チャレンジ精神」（72.7％）でしたが、「業務に役立つ職業経験・訓練経験」も42.3％（情報通信業では55.2％）が重視しています。意欲の根拠として、1〜3年で取り組んだ業務を具体的に書くことが目安です。",
  },
  {
    q: "前職を短期間で辞めた理由は、志望動機に書くべきですか。",
    a: "志望動機の中心に離職理由を置く必要はありません。離職理由から「次に実現したいこと」を取り出し、それが応募先で実現できる根拠と結びつけて書くのが基本です。マイナビの調査では、未経験者採用で選考基準を厳しくした企業の30.9％が「転職理由」を厳しくしており、面接で一貫した説明ができるよう準備しておくことをおすすめします。",
  },
  {
    q: "新卒枠に応募する場合、志望動機は新卒の就職活動と同じでよいですか。",
    a: "基本的な考え方は共通ですが、職歴がある場合は、働いた経験を通じて確かめた適性や関心を短く添えると、その仕事を選んだ理由に根拠が加わります。また、新卒枠の募集では、求めに応じて青少年雇用情報（離職者数、平均継続勤務年数、所定外労働時間など）の提供を受けられます（若者雇用促進法第13条第2項）。",
  },
];

export default function SecondNewGradMotivationPage() {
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
          { name: "第二新卒の志望動機" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">第二新卒の志望動機｜企業が若手の中途採用で重視する点と組み立て方の型</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月19日 | 公式資料の確認日: 2026年12月19日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】第二新卒の志望動機は何を軸に書けばよいか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>第二新卒の志望動機は、「なぜこの仕事・この会社なのか（意欲の根拠）」と「1〜3年の実務で何を身につけ、入社後にどう使うか（経験）」の2点を軸に組み立てるのが目安です。厚生労働省「令和5年若年者雇用実態調査」では、34歳以下の正社員を中途採用した事業所が採用選考で重視した点は、「職業意識・勤労意欲・チャレンジ精神」72.7％、「コミュニケーション能力」66.9％、「マナー・社会常識」58.1％の順で、「業務に役立つ職業経験・訓練経験」は42.3％でした（新卒採用では14.7％）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・情報通信業では、中途採用で「業務に役立つ職業経験・訓練経験」を重視した事業所が55.2％と、同業種の新卒採用（18.9％）より36.3ポイント高くなっています（当サイト集計）。社会人経験が短くても、経験の中身が問われると考えられます</li>
              <li>・若者雇用促進法に基づく厚生労働省の指針は、卒業後少なくとも3年間は新卒の採用枠に応募できるようにすることを事業主に求めています（努力義務）。新卒枠で応募するか中途枠で応募するかで、志望動機で重く見られる点が変わります</li>
              <li>・初めての勤務先を1〜3年で辞めた若年者の離職理由は「労働時間・休日・休暇の条件」「賃金の条件」「人間関係」が上位です。志望動機では、前職の不満ではなく、次の職場で確かめた事実と自分が取り組みたいことを書くのが基本です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            第二新卒には法令上の定義はありません。本記事では、学校を卒業しておおむね3年以内に初めての勤務先を離れて転職する方を指して用います。本記事では、例文を並べるのではなく、企業が若手の正社員をどのような点で選んでいるかを厚生労働省とマイナビの調査で確認し、志望動機の組み立て方につなげています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            志望動機全般の組み立て手順（4つの要素）と作例は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の書き方</Link>、転職理由の整理は<Link href="/knowledge/motivation/" className="text-blue-600 hover:underline">転職理由の伝え方</Link>、第二新卒の転職全体の進め方は<Link href="/purpose/second-new-grad/" className="text-blue-600 hover:underline">第二新卒エンジニアの転職戦略</Link>でご説明しています。本記事は、第二新卒に特有の論点に絞っています。
          </p>

        <DataNote
          surveyedAt="2026年12月19日"
          sources={[
            "厚生労働省「令和5年若年者雇用実態調査の概況」表4・表17、e-Stat 事業所調査 第7表（2026年12月19日取得）",
            "株式会社マイナビ「中途採用状況調査 2026年版（2025年実績）」p.52〜53（Q23）、p.124・p.126（Q39）",
            "青少年の雇用の促進等に関する法律 第7条・第13条、同法施行規則 第2条〜第4条（e-Gov 法令API v2、2026年12月19日時点）",
            "厚生労働省「青少年の雇用機会の確保及び職場への定着に関して…適切に対処するための指針」第二の三（一）",
            "厚生労働省「新規学卒就職者の離職状況」（令和5年3月大卒）",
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

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業は若手正社員の採用で何を重視しているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「令和5年若年者雇用実態調査」は、5人以上の常用労働者を雇用する事業所（有効回答7,867事業所）と、そこで働く15〜34歳の若年労働者（有効回答13,218人）を対象とした調査です（令和5年10月1日現在）。事業所調査では、過去1年間（令和4年10月〜令和5年9月）に若年正社員の採用選考をした事業所に、採用選考で重視した点を採用区分別に尋ねています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">重視した点（複数回答）</th><th className="border border-slate-200 px-3 py-2 text-right">新規学卒者</th><th className="border border-slate-200 px-3 py-2 text-right">中途採用者</th><th className="border border-slate-200 px-3 py-2 text-right">中途−新卒（ポイント）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">職業意識・勤労意欲・チャレンジ精神</td><td className="border border-slate-200 px-3 py-2 text-right">79.3％</td><td className="border border-slate-200 px-3 py-2 text-right">72.7％</td><td className="border border-slate-200 px-3 py-2 text-right">-6.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コミュニケーション能力</td><td className="border border-slate-200 px-3 py-2 text-right">74.8％</td><td className="border border-slate-200 px-3 py-2 text-right">66.9％</td><td className="border border-slate-200 px-3 py-2 text-right">-7.9</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">マナー・社会常識</td><td className="border border-slate-200 px-3 py-2 text-right">58.6％</td><td className="border border-slate-200 px-3 py-2 text-right">58.1％</td><td className="border border-slate-200 px-3 py-2 text-right">-0.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組織への適応性</td><td className="border border-slate-200 px-3 py-2 text-right">53.2％</td><td className="border border-slate-200 px-3 py-2 text-right">51.8％</td><td className="border border-slate-200 px-3 py-2 text-right">-1.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務に役立つ職業経験・訓練経験</td><td className="border border-slate-200 px-3 py-2 text-right">14.7％</td><td className="border border-slate-200 px-3 py-2 text-right">42.3％</td><td className="border border-slate-200 px-3 py-2 text-right">+27.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務に役立つ専門知識や技能（資格・免許や語学力）</td><td className="border border-slate-200 px-3 py-2 text-right">30.4％</td><td className="border border-slate-200 px-3 py-2 text-right">34.8％</td><td className="border border-slate-200 px-3 py-2 text-right">+4.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">体力・ストレス耐性</td><td className="border border-slate-200 px-3 py-2 text-right">36.2％</td><td className="border border-slate-200 px-3 py-2 text-right">31.4％</td><td className="border border-slate-200 px-3 py-2 text-right">-4.8</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学歴・経歴</td><td className="border border-slate-200 px-3 py-2 text-right">22.4％</td><td className="border border-slate-200 px-3 py-2 text-right">23.1％</td><td className="border border-slate-200 px-3 py-2 text-right">+0.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">柔軟な発想</td><td className="border border-slate-200 px-3 py-2 text-right">29.3％</td><td className="border border-slate-200 px-3 py-2 text-right">22.9％</td><td className="border border-slate-200 px-3 py-2 text-right">-6.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">従順さ・会社への忠誠心</td><td className="border border-slate-200 px-3 py-2 text-right">20.1％</td><td className="border border-slate-200 px-3 py-2 text-right">20.3％</td><td className="border border-slate-200 px-3 py-2 text-right">+0.2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和5年若年者雇用実態調査の概況」表4（若年正社員の採用選考をした事業所＝100とした割合）。差の列は当サイトで算出しました。調査上の「新規学卒者」は、学校卒業後3年以内の者で新規学卒者採用枠で採用された者、「中途採用者」はそれ以外の採用者です（同概況「主な用語の定義・解説」）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            新卒・中途のどちらの採用でも、最も重視されているのは「職業意識・勤労意欲・チャレンジ精神」で、次いで「コミュニケーション能力」です。中途採用で新卒採用より大きく上がるのは「業務に役立つ職業経験・訓練経験」（+27.6ポイント）で、次いで「業務に役立つ専門知識や技能」（+4.4ポイント）です。その他の項目は新卒採用と同程度か、低くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この結果から、若手の中途採用では、新卒採用と同じく意欲や仕事への姿勢が中心に見られたうえで、これまでの職業経験が加えて評価されていると読むことができます。志望動機では、意欲を言葉だけで示すのではなく、1〜3年の実務で取り組んだことを意欲の根拠として示すことが目安になります。なお、この調査の「中途採用者」には第二新卒以外の34歳以下の転職者も含まれます。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業の比較：中途採用では経験と専門知識の比重が高い（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、e-Statに掲載された同調査の事業所調査 第7表を取得し、情報通信業について新卒採用と中途採用の重視点を比べました。右端の列は、情報通信業の中途採用と全産業の中途採用との差です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">重視した点（複数回答）</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業 新規学卒者</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業 中途採用者</th><th className="border border-slate-200 px-3 py-2 text-right">中途−新卒（ポイント）</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業−全産業（中途、ポイント）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">コミュニケーション能力</td><td className="border border-slate-200 px-3 py-2 text-right">86.8％</td><td className="border border-slate-200 px-3 py-2 text-right">74.4％</td><td className="border border-slate-200 px-3 py-2 text-right">-12.4</td><td className="border border-slate-200 px-3 py-2 text-right">+7.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職業意識・勤労意欲・チャレンジ精神</td><td className="border border-slate-200 px-3 py-2 text-right">93.5％</td><td className="border border-slate-200 px-3 py-2 text-right">70.7％</td><td className="border border-slate-200 px-3 py-2 text-right">-22.8</td><td className="border border-slate-200 px-3 py-2 text-right">-2.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組織への適応性</td><td className="border border-slate-200 px-3 py-2 text-right">54.1％</td><td className="border border-slate-200 px-3 py-2 text-right">58.2％</td><td className="border border-slate-200 px-3 py-2 text-right">+4.1</td><td className="border border-slate-200 px-3 py-2 text-right">+6.4</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">業務に役立つ職業経験・訓練経験</td><td className="border border-slate-200 px-3 py-2 text-right">18.9％</td><td className="border border-slate-200 px-3 py-2 text-right">55.2％</td><td className="border border-slate-200 px-3 py-2 text-right">+36.3</td><td className="border border-slate-200 px-3 py-2 text-right">+12.9</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">マナー・社会常識</td><td className="border border-slate-200 px-3 py-2 text-right">55.5％</td><td className="border border-slate-200 px-3 py-2 text-right">49.1％</td><td className="border border-slate-200 px-3 py-2 text-right">-6.4</td><td className="border border-slate-200 px-3 py-2 text-right">-9.0</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">業務に役立つ専門知識や技能（資格・免許や語学力）</td><td className="border border-slate-200 px-3 py-2 text-right">33.0％</td><td className="border border-slate-200 px-3 py-2 text-right">47.4％</td><td className="border border-slate-200 px-3 py-2 text-right">+14.4</td><td className="border border-slate-200 px-3 py-2 text-right">+12.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">学歴・経歴</td><td className="border border-slate-200 px-3 py-2 text-right">29.2％</td><td className="border border-slate-200 px-3 py-2 text-right">30.3％</td><td className="border border-slate-200 px-3 py-2 text-right">+1.1</td><td className="border border-slate-200 px-3 py-2 text-right">+7.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">体力・ストレス耐性</td><td className="border border-slate-200 px-3 py-2 text-right">40.4％</td><td className="border border-slate-200 px-3 py-2 text-right">26.8％</td><td className="border border-slate-200 px-3 py-2 text-right">-13.6</td><td className="border border-slate-200 px-3 py-2 text-right">-4.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">柔軟な発想</td><td className="border border-slate-200 px-3 py-2 text-right">31.9％</td><td className="border border-slate-200 px-3 py-2 text-right">23.6％</td><td className="border border-slate-200 px-3 py-2 text-right">-8.3</td><td className="border border-slate-200 px-3 py-2 text-right">+0.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">従順さ・会社への忠誠心</td><td className="border border-slate-200 px-3 py-2 text-right">15.3％</td><td className="border border-slate-200 px-3 py-2 text-right">8.4％</td><td className="border border-slate-200 px-3 py-2 text-right">-6.9</td><td className="border border-slate-200 px-3 py-2 text-right">-11.9</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：e-Stat 令和5年若年者雇用実態調査 事業所調査 第7表（採用区分：新規学卒者／中途採用者、若年正社員の採用選考をした事業所＝100とした割合）を2026年12月19日に取得し、情報通信業の中途採用者の割合が高い順に並べ、差を当サイトで算出しました。情報通信業にはエンジニア以外の職種の採用も含まれます。標本調査のため、産業別の値には一定の誤差がある点にご留意ください。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">表から読み取れること</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>情報通信業の中途採用では「業務に役立つ職業経験・訓練経験」が55.2％で、同業種の新卒採用（18.9％）より36.3ポイント、全産業の中途採用（42.3％）より12.9ポイント高くなっています。</strong>「業務に役立つ専門知識や技能」も47.4％で、全産業の中途採用より12.6ポイント高い値です。</li>
            <li><strong>一方、「職業意識・勤労意欲・チャレンジ精神」は新卒採用の93.5％から中途採用では70.7％に下がります。</strong>意欲は引き続き重視されていますが、中途採用では意欲だけでなく経験と知識が並んで見られていることになります。</li>
            <li><strong>「コミュニケーション能力」は情報通信業の中途採用で74.4％と、全産業の中途採用より7.5ポイント高く、最も多く挙げられた項目です。</strong>書類の志望動機だけでなく、面接で業務の進め方を具体的に説明できるかが判断材料になると考えられます。</li>
            <li><strong>「従順さ・会社への忠誠心」は8.4％にとどまり、全産業の中途採用より11.9ポイント低い値です。</strong></li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT業界の第二新卒の志望動機では、「エンジニアとして成長したい」という意欲の表明に加えて、1〜3年で担当した工程・使った技術・自分で学んだことを具体的に示すことが、他の業種以上に求められると考えられます。経験の書き出し方は<Link href="/knowledge/skill-sheet/" className="text-blue-600 hover:underline">スキルシートの書き方</Link>をご参照ください。
          </p>
        </section>

        <section id="frame" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">新卒枠か中途枠か：応募する枠で書き方が変わる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            若者雇用促進法第7条に基づく厚生労働省の指針は、事業主に対し、学校等の卒業者も新規卒業予定者の採用枠に応募できるような募集条件とし、卒業後少なくとも3年間は応募できるものとするよう求めています（第二の三（一）、努力義務）。同じ箇所で、過去の就業形態や離職状況、卒業時期にとらわれず、人物本位で正当に評価するよう努めることも求めています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            職歴のある方の応募を新卒枠で受け付けるかどうかは企業ごとに異なるため、募集要項の応募資格（「卒業後3年以内の方」「既卒可」など）で確認する必要があります。前の節の調査結果を踏まえると、応募する枠によって志望動機の重心は次のように変わると考えられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">応募する枠</th><th className="border border-slate-200 px-3 py-2 text-left">調査で重視される傾向（全産業）</th><th className="border border-slate-200 px-3 py-2 text-left">志望動機の重心（当サイトの整理）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">新卒枠（既卒として応募）</td><td className="border border-slate-200 px-3 py-2">職業意識・勤労意欲 79.3％、コミュニケーション能力 74.8％。職業経験は14.7％</td><td className="border border-slate-200 px-3 py-2">仕事と応募先を選んだ理由、入社後に学びたいことを中心に書きます。前職の経験は、働くことを通じて確かめた適性の裏付けとして短く添えます</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">中途枠</td><td className="border border-slate-200 px-3 py-2">職業意識・勤労意欲 72.7％、コミュニケーション能力 66.9％、職業経験 42.3％（情報通信業は55.2％）</td><td className="border border-slate-200 px-3 py-2">意欲の根拠として、担当した業務・技術・成果を具体的に書き、入社後にどの業務で使うかまでつなげます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">重視される傾向の数値は、厚生労働省「令和5年若年者雇用実態調査の概況」表4と、e-Stat 事業所調査 第7表によります。志望動機の重心の列は当サイトによる整理であり、企業ごとの選考基準を示すものではありません。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">新卒枠で応募するときは「青少年雇用情報」を使えます</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            学校卒業見込者等であることを条件とした募集（新卒枠の募集）を行う事業主は、応募者等から求めがあった場合、青少年雇用情報を提供しなければなりません（若者雇用促進法第13条第2項）。同法施行規則第2条により、学校を卒業した方もこの「学校卒業見込者等」に含まれます。提供される情報は、直近3事業年度の新卒等の採用者数と離職者数、平均継続勤務年数、研修の有無と内容、月平均の所定外労働時間、年次有給休暇の平均取得日数などで、「募集・採用の状況」「職業能力の開発・向上」「職場への定着の促進」の3つの区分ごとに1つ以上です（同施行規則第3条・第4条第3項）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            前職を労働時間や育成環境を理由に離れた方にとって、これらは志望動機の根拠を確かめる材料になります。志望動機に書く場合は「研修制度が充実しているから」と書くよりも、提供を受けた情報のうち実際に確認した事実と、その環境で取り組みたいことを結びつけて書く方が、説得力が増すと考えられます。中途枠の募集はこの規定の対象外のため、<Link href="/knowledge/company-research/" className="text-blue-600 hover:underline">企業分析のやり方</Link>や<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談</Link>で確認します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">採用する側の見通し：20代の中途採用</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイナビ「中途採用状況調査 2026年版」では、2026年に中途採用を予定している企業のうち、20代の採用に積極的と回答した企業は90.8％でした（n=1,431）。内訳は「経験者採用に積極的」計77.8％、「未経験者採用に積極的」計62.1％です（同調査では、未経験者は前職の業種と職種の両方が異なる人を指します）。IT・通信・インターネット業界（n=199）では、それぞれ91.5％、76.4％、59.3％でした（同調査p.124、p.126、Q39）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            20代の採用意欲は高い一方、IT業界でも経験者採用への積極性が未経験者採用を上回っています。職種を変えてエンジニアを目指す方は、<Link href="/knowledge/inexperienced-30s/" className="text-blue-600 hover:underline">30代未経験からのIT転職</Link>の学習実績の示し方もご参照ください。
          </p>
        </section>

        <section id="reason" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">前職を辞めた理由と志望動機をつなげる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査の個人調査では、初めて勤務した会社を辞めた若年労働者に、その理由を3つまで尋ねています。第二新卒に当たる勤続1〜3年の区分を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">初めての勤務先を辞めた理由（3つまで）</th><th className="border border-slate-200 px-3 py-2 text-right">総数</th><th className="border border-slate-200 px-3 py-2 text-right">勤続1年〜2年未満</th><th className="border border-slate-200 px-3 py-2 text-right">勤続2年〜3年未満</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間・休日・休暇の条件がよくなかった</td><td className="border border-slate-200 px-3 py-2 text-right">28.5％</td><td className="border border-slate-200 px-3 py-2 text-right">29.1％</td><td className="border border-slate-200 px-3 py-2 text-right">30.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金の条件がよくなかった</td><td className="border border-slate-200 px-3 py-2 text-right">21.8％</td><td className="border border-slate-200 px-3 py-2 text-right">22.3％</td><td className="border border-slate-200 px-3 py-2 text-right">30.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人間関係がよくなかった</td><td className="border border-slate-200 px-3 py-2 text-right">26.4％</td><td className="border border-slate-200 px-3 py-2 text-right">25.1％</td><td className="border border-slate-200 px-3 py-2 text-right">23.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事が自分に合わない</td><td className="border border-slate-200 px-3 py-2 text-right">21.7％</td><td className="border border-slate-200 px-3 py-2 text-right">20.7％</td><td className="border border-slate-200 px-3 py-2 text-right">18.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ノルマや責任が重すぎた</td><td className="border border-slate-200 px-3 py-2 text-right">15.2％</td><td className="border border-slate-200 px-3 py-2 text-right">16.0％</td><td className="border border-slate-200 px-3 py-2 text-right">14.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社に将来性がない</td><td className="border border-slate-200 px-3 py-2 text-right">11.5％</td><td className="border border-slate-200 px-3 py-2 text-right">10.1％</td><td className="border border-slate-200 px-3 py-2 text-right">14.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">結婚、子育てのため</td><td className="border border-slate-200 px-3 py-2 text-right">12.1％</td><td className="border border-slate-200 px-3 py-2 text-right">8.9％</td><td className="border border-slate-200 px-3 py-2 text-right">14.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">自分の技能・能力が活かせられなかった</td><td className="border border-slate-200 px-3 py-2 text-right">6.9％</td><td className="border border-slate-200 px-3 py-2 text-right">9.3％</td><td className="border border-slate-200 px-3 py-2 text-right">7.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和5年若年者雇用実態調査の概況」表17（初めて勤務した会社を離職した在学していない若年労働者＝100、複数回答3つまで）。19項目のうち8項目を抜粋しています。調査時点で15〜34歳の方の回答で、ITエンジニアに限った集計ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            勤続1〜3年で辞めた方の理由は、労働条件（労働時間・賃金）と人間関係が上位です。こうした理由は事実であっても、志望動機の中心に置くと「条件が合わなければまた辞めるのではないか」という印象を与えるおそれがあります。一方で、前の節のとおり企業は意欲と職業意識を最も重視しているため、離職理由から「次の職場で実現したいこと」を取り出し、それが応募先で実現できる根拠を示す構成が目安になります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            採用する側も、転職理由と志望動機を以前より厳しく見ています。マイナビの同調査では、2025年に未経験者採用の選考基準を前年より厳しくした企業（n=456）のうち、厳しくした項目として「転職理由」を挙げた割合が30.9％（前年23.9％）、「志望動機」が28.9％でした。経験者採用で厳しくした企業（n=598）でも「志望動機」は31.3％です（同調査p.52〜53、Q23）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、大学を卒業して就職した方の就職後3年以内の離職率は、令和5年3月卒で31.2％（1年目11.0％、2年目10.9％、3年目9.3％）です（厚生労働省「新規学卒就職者の離職状況」）。早期の離職は珍しいことではありませんが、情報通信業は産業計より離職率が低い業種です。業種別の比較と、短期離職の手続き面は<Link href="/knowledge/short-tenure-job-change/" className="text-blue-600 hover:underline">短期離職からの転職</Link>でご説明しています。面接での退職理由の伝え方は<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>をご覧ください。
          </p>
        </section>

        <section id="build" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">第二新卒の志望動機の組み立て方（型）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの調査結果をもとに、第二新卒の志望動機に入れる要素と、それぞれの根拠を整理しました。要素の順序や書き方の基本は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の書き方</Link>と共通です。ここでは、第二新卒で特に意識したい点を示しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">要素</th><th className="border border-slate-200 px-3 py-2 text-left">書く内容</th><th className="border border-slate-200 px-3 py-2 text-left">この要素を置く根拠</th><th className="border border-slate-200 px-3 py-2 text-left">第二新卒で避けたい書き方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">①応募先を選んだ理由</td><td className="border border-slate-200 px-3 py-2">求人票・企業情報・青少年雇用情報で確認した事業や環境のうち、自分が取り組みたいもの</td><td className="border border-slate-200 px-3 py-2">職業意識・勤労意欲は新卒・中途とも最も重視（79.3％、72.7％）</td><td className="border border-slate-200 px-3 py-2">「成長できる環境だから」のように、応募先でなくても当てはまる理由だけを書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">②1〜3年で身につけたこと</td><td className="border border-slate-200 px-3 py-2">担当した業務・工程・技術と、自分で工夫したこと。数値で示せる成果があれば添える</td><td className="border border-slate-200 px-3 py-2">中途採用の職業経験 42.3％（情報通信業 55.2％）</td><td className="border border-slate-200 px-3 py-2">「経験が浅いので」と経験に触れない、または担当範囲を実際より広く書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">③前職の経験から明確になったこと</td><td className="border border-slate-200 px-3 py-2">離職理由を「次に実現したいこと」に置き換えたもの（①とつながる内容）</td><td className="border border-slate-200 px-3 py-2">未経験者採用で「転職理由」を厳しくした企業が30.9％（前年23.9％）</td><td className="border border-slate-200 px-3 py-2">前職の労働条件や人間関係への不満をそのまま書く</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">④入社後に取り組むこと</td><td className="border border-slate-200 px-3 py-2">最初に担当したい業務と、そのために続けている学習（資格・個人開発など）</td><td className="border border-slate-200 px-3 py-2">情報通信業の中途採用で専門知識・技能 47.4％</td><td className="border border-slate-200 px-3 py-2">「一から学ばせていただきたい」と受け身の姿勢だけを書く</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">要素の分け方と避けたい書き方は当サイトによる整理です。根拠の数値は、厚生労働省「令和5年若年者雇用実態調査」表4・事業所調査 第7表と、マイナビ「中途採用状況調査 2026年版」Q23によります。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">型の例</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            要素①〜④を並べた型です。括弧内をご自身の事実に置き換えてください。特定の人物の例ではなく、数値や経歴は含めていません。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            （応募先で確認した事業・環境）を拝見し、（取り組みたい業務）に携わりたいと考え、応募いたしました。<br />現職では（担当業務・工程・使用技術）を担当し、（自分で工夫したこと・身につけたこと）に取り組んでまいりました。<br />その中で（前職の経験から明確になった、次に実現したいこと）と考えるようになりました。<br />入社後は（最初に担当したい業務）で現職の経験を活かすとともに、（続けている学習）を通じて（目指す役割）を担えるよう努めます。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">提出前の確認</h3>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>①の理由は、応募先の社名を他社に替えても成り立つ内容になっていないかを確認します。</strong>成り立つ場合は、求人票や企業情報で確認した具体的な事実を加えます。</li>
            <li><strong>②に書いた経験が、求人票の必須・歓迎要件と重なっているかを確認します。</strong>重ならない場合は、近い経験や自分で学んだことで補います。要件の読み方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>をご覧ください。</li>
            <li><strong>③の内容が、面接で話す退職理由と食い違っていないかを確認します。</strong></li>
            <li><strong>応募する枠（新卒枠・中途枠）に合わせて、①と②の分量を調整します。</strong>新卒枠では①と④、中途枠では②と④の比重を大きくするのが目安です。</li>
            <li><strong>職務経歴や在籍期間を、事実と異なる内容にしていないかを確認します。</strong></li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            自己PRとの書き分けは<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方</Link>、キャリアの方向性を整理する方法は<Link href="/knowledge/career-plan/" className="text-blue-600 hover:underline">キャリアプランの考え方</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月19日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和5年若年者雇用実態調査の概況」（令和6年9月25日公表）：<a href="https://www.mhlw.go.jp/toukei/list/4-21c-jyakunenkoyou-r05.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/4-21c-jyakunenkoyou-r05.html</a></li>
            <li>厚生労働省「令和5年若年者雇用実態調査」統計表（Excel：表4・表17）：<a href="https://www.mhlw.go.jp/toukei/list/dl/4-21c-jyakunenkoyou-r05_zuhyo.xlsx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/4-21c-jyakunenkoyou-r05_zuhyo.xlsx</a></li>
            <li>e-Stat 令和5年若年者雇用実態調査 事業所調査 第7表（採用区分、産業・事業所規模・企業規模、若年正社員の採用選考にあたり重視した点別事業所割合）：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040252212" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040252212</a></li>
            <li>株式会社マイナビ「中途採用状況調査 2026年版（2025年実績）」（2026年3月公表）：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf</a></li>
            <li>厚生労働省「青少年の雇用機会の確保及び職場への定着に関して事業主、特定地方公共団体、職業紹介事業者等その他の関係者が適切に対処するための指針」（平成27年厚生労働省告示第406号、最終改正 令和8年厚生労働省告示第53号）：<a href="https://www.mhlw.go.jp/content/11800000/000922209.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11800000/000922209.pdf</a></li>
            <li>厚生労働省・都道府県労働局・ハローワーク「卒業後3年以内の既卒者は、『新卒枠』での応募受付を！」：<a href="https://www.mhlw.go.jp/content/11600000/000693889.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11600000/000693889.pdf</a></li>
            <li>厚生労働省「青少年の雇用の促進等に関する法律（若者雇用促進法）について」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000097679.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000097679.html</a></li>
            <li>e-Gov 法令検索「青少年の雇用の促進等に関する法律」：<a href="https://laws.e-gov.go.jp/law/345AC0000000098" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/345AC0000000098</a></li>
            <li>e-Gov 法令検索「青少年の雇用の促進等に関する法律施行規則」：<a href="https://laws.e-gov.go.jp/law/427M60000100155" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/427M60000100155</a></li>
            <li>厚生労働省「新規学卒就職者の離職状況」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000137940.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000137940.html</a></li>
            <li>厚生労働省「新規学校卒業就職者の在職期間別離職状況」（学歴別の表）：<a href="https://www.mhlw.go.jp/content/11800000/001318985.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11800000/001318985.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "志望動機の書き方", href: "/knowledge/motivation-letter/" },
              { name: "第二新卒エンジニアの転職戦略", href: "/purpose/second-new-grad/" },
              { name: "転職理由の伝え方", href: "/knowledge/motivation/" },
              { name: "退職理由の伝え方", href: "/knowledge/resignation-reason/" },
              { name: "短期離職からの転職", href: "/knowledge/short-tenure-job-change/" },
              { name: "スキルシートの書き方", href: "/knowledge/skill-sheet/" },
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
