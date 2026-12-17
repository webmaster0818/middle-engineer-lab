import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職の複数応募は何社まで？応募数の平均はエンジニア職18.3件・内定2.8件、職種と年代別の通過率【2026年】";
const DESCRIPTION =
  "転職で複数応募してよいか、何社まで並行するかを、マイナビの2026年調査をもとに整理しました。転職者の応募数の平均、エンジニア職の書類通過率と内定数、年代別の違い、他社の選考状況を聞かれたときの答え方を掲載しています。";
const URL = "/knowledge/multiple-applications/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "average", label: "転職者の応募数の平均と内定までの件数" },
  { id: "age", label: "年代・職種別の応募数" },
  { id: "plan", label: "何社まで並行するかの決め方" },
  { id: "company", label: "企業側から見た応募と辞退" },
  { id: "answer", label: "他社の選考状況を聞かれたときの答え方" },
  { id: "caution", label: "複数応募で起きやすい問題と防ぎ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職で同時に何社も応募するのは失礼ですか？",
    a: "失礼には当たりません。転職した人の応募・紹介の件数は平均13.2件で、複数の会社を受けることは一般的です。日程の変更や辞退は、決まった時点ですぐに連絡してください。",
  },
  {
    q: "応募した会社から全部内定が出たらどうしますか？",
    a: "入社する1社を決め、ほかの会社には承諾の期限までに辞退を伝えます。承諾した後の辞退は相手の負担が大きくなるため、承諾する前に比較を終えてください。",
  },
  {
    q: "転職の応募数が平均より少ないと不利ですか？",
    a: "件数だけでは決まりません。転職した人の中でも、医療・福祉・保育・教育・通訳は平均4.6件、クリエイター・エンジニアは18.3件と、職種で大きく異なります。書類の通過率とあわせて見てください。",
  },
  {
    q: "とりあえず応募しても問題ありませんか？",
    a: "応募は契約ではないため、選考の途中で辞退できます。ただし、入社する可能性のない会社への応募は、準備の時間が減る原因になります。年収・勤務地・仕事内容の3点を満たす求人に絞ることをおすすめします。",
  },
];

export default function MultipleApplicationsPage() {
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
          { name: "転職の複数応募" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">転職の複数応募は何社まで？応募数の平均と並行して進める件数の目安</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月18日 | 公式資料の確認日: 2026年12月18日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】複数応募は一般的で、転職者の平均は13.2件</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>転職では複数の会社に同時に応募して問題ありません。マイナビの2026年調査では、転職した人が応募した件数（紹介された求人を含む）の平均は13.2件で、クリエイター・エンジニア職では18.3件でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・クリエイター・エンジニア職の転職者は、18.3件のうち書類通過が10.5件、面接が6.4件、内定が2.8件です。</li>
              <li>・内定1件に必要な応募は、同職種で約6.5件の計算です（当サイト計算）。</li>
              <li>・半年で18件なら月3件、3か月なら月6件が目安です。</li>
              <li>・内定を承諾する前に、選考中の会社をすべて整理しておくことが大切です。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            このページは、マイナビの「転職活動実態調査（2026年）」と「中途採用状況調査2026年版」の報告書を2026年12月18日に確認して作成しました。件数には、転職エージェントなどから紹介された求人の数も含まれます。
          </p>

        <DataNote
          surveyedAt="2026年12月18日"
          sources={[
            "マイナビ「転職活動実態調査（2026年）」（2026年9月24日公開）",
            "マイナビ「中途採用状況調査2026年版（2025年実績）」",
            "内定1件あたりの応募数・月あたりの件数・採用割合は当サイトの計算",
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

        <section id="average" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職者の応募数の平均と内定までの件数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            直近1年間に転職した正社員と、活動したものの転職していない正社員では、件数と通過率に差があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-right">応募・紹介</th><th className="border border-slate-200 px-3 py-2 text-right">書類通過</th><th className="border border-slate-200 px-3 py-2 text-right">面接</th><th className="border border-slate-200 px-3 py-2 text-right">内定</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">転職した人（全体）</td><td className="border border-slate-200 px-3 py-2 text-right">13.2件</td><td className="border border-slate-200 px-3 py-2 text-right">6.2件（47.2％）</td><td className="border border-slate-200 px-3 py-2 text-right">4.3件（32.2％）</td><td className="border border-slate-200 px-3 py-2 text-right">2.1件（15.9％）</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">転職した人（クリエイター・エンジニア）</td><td className="border border-slate-200 px-3 py-2 text-right">18.3件</td><td className="border border-slate-200 px-3 py-2 text-right">10.5件（57.2％）</td><td className="border border-slate-200 px-3 py-2 text-right">6.4件（35.0％）</td><td className="border border-slate-200 px-3 py-2 text-right">2.8件（15.4％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職していない人（全体）</td><td className="border border-slate-200 px-3 py-2 text-right">8.9件</td><td className="border border-slate-200 px-3 py-2 text-right">3.4件（38.8％）</td><td className="border border-slate-200 px-3 py-2 text-right">2.4件（27.5％）</td><td className="border border-slate-200 px-3 py-2 text-right">1.1件（12.7％）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">転職していない人（クリエイター・エンジニア）</td><td className="border border-slate-200 px-3 py-2 text-right">11.3件</td><td className="border border-slate-200 px-3 py-2 text-right">4.1件（36.4％）</td><td className="border border-slate-200 px-3 py-2 text-right">2.8件（24.5％）</td><td className="border border-slate-200 px-3 py-2 text-right">1.2件（10.4％）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「転職活動実態調査（2026年）」Q42〜Q46。かっこ内は応募・紹介の件数に対する割合です。クリエイター・エンジニアの回答者は、転職した人が91人、転職していない人が189人です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職したクリエイター・エンジニア職は、応募の件数も書類の通過率も、転職していない人を上回っています。応募を増やすことと、書類を求人に合わせて直すことの両方が必要だと考えられます。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年代・職種別の応募数</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">転職した人の区分</th><th className="border border-slate-200 px-3 py-2 text-right">応募・紹介</th><th className="border border-slate-200 px-3 py-2 text-right">書類通過率</th><th className="border border-slate-200 px-3 py-2 text-right">内定</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">男性20代</td><td className="border border-slate-200 px-3 py-2 text-right">9.7件</td><td className="border border-slate-200 px-3 py-2 text-right">67.1％</td><td className="border border-slate-200 px-3 py-2 text-right">2.9件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性30代</td><td className="border border-slate-200 px-3 py-2 text-right">10.3件</td><td className="border border-slate-200 px-3 py-2 text-right">49.3％</td><td className="border border-slate-200 px-3 py-2 text-right">2.1件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性40代</td><td className="border border-slate-200 px-3 py-2 text-right">15.5件</td><td className="border border-slate-200 px-3 py-2 text-right">48.7％</td><td className="border border-slate-200 px-3 py-2 text-right">2.2件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">男性50代</td><td className="border border-slate-200 px-3 py-2 text-right">12.8件</td><td className="border border-slate-200 px-3 py-2 text-right">54.9％</td><td className="border border-slate-200 px-3 py-2 text-right">1.6件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">女性20代</td><td className="border border-slate-200 px-3 py-2 text-right">17.3件</td><td className="border border-slate-200 px-3 py-2 text-right">40.4％</td><td className="border border-slate-200 px-3 py-2 text-right">2.0件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">女性30代</td><td className="border border-slate-200 px-3 py-2 text-right">15.3件</td><td className="border border-slate-200 px-3 py-2 text-right">44.2％</td><td className="border border-slate-200 px-3 py-2 text-right">1.9件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">営業</td><td className="border border-slate-200 px-3 py-2 text-right">11.5件</td><td className="border border-slate-200 px-3 py-2 text-right">42.9％</td><td className="border border-slate-200 px-3 py-2 text-right">2.6件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">企画・経営・管理・事務</td><td className="border border-slate-200 px-3 py-2 text-right">19.7件</td><td className="border border-slate-200 px-3 py-2 text-right">37.6％</td><td className="border border-slate-200 px-3 py-2 text-right">2.2件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コンサルタント・専門職</td><td className="border border-slate-200 px-3 py-2 text-right">13.2件</td><td className="border border-slate-200 px-3 py-2 text-right">61.8％</td><td className="border border-slate-200 px-3 py-2 text-right">1.6件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査。女性40代（29人）と女性50代（11人）は回答者が30人未満で参考値とされているため、表から除きました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            男性40代の応募数は15.5件で、男性30代の10.3件より多くなっています。40代で転職する場合は、30代のときより多めの応募を見込んで日程を組むことをおすすめします。
          </p>
        </section>

        <section id="plan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">何社まで並行するかの決め方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査で、転職活動にかける想定期間は「3か月以上6か月未満」が26.9％で最も多い回答でした。クリエイター・エンジニア職の平均18.3件を、活動期間で割ると次のようになります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">活動期間</th><th className="border border-slate-200 px-3 py-2 text-right">1か月の応募</th><th className="border border-slate-200 px-3 py-2 text-right">1か月の面接</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">3か月</td><td className="border border-slate-200 px-3 py-2 text-right">約6件</td><td className="border border-slate-200 px-3 py-2 text-right">約2件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6か月</td><td className="border border-slate-200 px-3 py-2 text-right">約3件</td><td className="border border-slate-200 px-3 py-2 text-right">約1件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">18.3件・6.4件を期間で割った当サイトの計算です。面接は会社の数で、1社で複数回受ける場合は日程がさらに必要です。</p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>最初に5件前後へ応募し、書類の通過率を確かめます。</li>
            <li>通過が少ない場合は、件数を増やす前に職務経歴書と応募先の条件を見直します。</li>
            <li>面接に進む会社が3社を超えたら、新しい応募をいったん抑えます。</li>
            <li>第1志望の選考が始まる時期に、ほかの会社の選考も近づけます。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の件数は当サイトの提案です。在職中に面接を入れられる日数から逆算して調整してください。面接の回数は<Link href="/knowledge/interview-count/" className="text-blue-600 hover:underline">転職の面接回数</Link>、週ごとの進め方は<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">転職活動のスケジュール</Link>で説明しています。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業側から見た応募と辞退</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業側の数字を見ると、応募から採用に至る人は一部に限られます。IT・通信・インターネット業の中途採用は、1社の年間平均で次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">段階</th><th className="border border-slate-200 px-3 py-2 text-right">IT・通信・インターネット</th><th className="border border-slate-200 px-3 py-2 text-right">全業種</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">総応募者数</td><td className="border border-slate-200 px-3 py-2 text-right">102.6人</td><td className="border border-slate-200 px-3 py-2 text-right">68.4人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">面接を設定した人</td><td className="border border-slate-200 px-3 py-2 text-right">55.3人</td><td className="border border-slate-200 px-3 py-2 text-right">33.0人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">内定者</td><td className="border border-slate-200 px-3 py-2 text-right">18.1人</td><td className="border border-slate-200 px-3 py-2 text-right">14.4人</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">採用者</td><td className="border border-slate-200 px-3 py-2 text-right">14.8人</td><td className="border border-slate-200 px-3 py-2 text-right">12.3人</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">応募者のうち採用された割合</td><td className="border border-slate-200 px-3 py-2 text-right">14.4％</td><td className="border border-slate-200 px-3 py-2 text-right">18.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">内定者のうち採用に至らなかった割合</td><td className="border border-slate-200 px-3 py-2 text-right">18.2％</td><td className="border border-slate-200 px-3 py-2 text-right">14.6％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「中途採用状況調査2026年版（2025年実績）」。下の2行は、公表された平均値から当サイトが計算しました。報告書の内定辞退率（全体15.0％）とは、端数の扱いにより差があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT業では、応募者のおよそ7人に1人が採用される計算です。1社だけに応募を絞ると、不採用のたびに活動が止まります。
          </p>
        </section>

        <section id="answer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">他社の選考状況を聞かれたときの答え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            他社も受けていることは、隠す必要がありません。社名は伝えず、業種・段階・志望の理由を短く答えます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">並行して受けている場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            御社のほかに2社の選考を受けており、1社は来週に二次面接の予定です。いずれも業務システムを自社で開発している会社です。なかでも、設計から運用まで担当できる御社を強く志望しています。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">1社だけ受けている場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            現在は御社だけに応募しています。自社サービスの開発に長く関われる環境に絞って探しており、条件に合う求人があれば今後応募する予定です。
          </blockquote>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ほかの会社から内定が出ている場合</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            1社から内定をいただいており、今月25日までに返事をする予定です。御社の選考を受けたうえで決めたいと考えております。結果のご連絡の時期を伺えますでしょうか。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">例文は当サイトが作成しました。事実と異なる内定や選考状況を伝えることは避けてください。</p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">複数応募で起きやすい問題と防ぎ方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">起きやすい問題</th><th className="border border-slate-200 px-3 py-2 text-left">防ぎ方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">同じ会社に、複数のエージェントから応募する</td><td className="border border-slate-200 px-3 py-2">応募先・経路・日付を一覧にし、紹介を受けるたびに照合する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">志望動機の社名や事業内容を取り違える</td><td className="border border-slate-200 px-3 py-2">提出した書類を会社ごとに保存し、面接の前に読み返す</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">面接の日程が重なる</td><td className="border border-slate-200 px-3 py-2">候補日を出した時点で仮の予定を入れる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">内定の返事の期限が先に来る</td><td className="border border-slate-200 px-3 py-2">内定の連絡を受けた日に期限を確認し、ほかの会社へ選考の時期を問い合わせる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同じ会社の複数の職種に応募する</td><td className="border border-slate-200 px-3 py-2">募集要項で併願の可否を確認し、優先する職種を伝える</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            エージェントを併用する場合の管理は<Link href="/knowledge/multiple-agents/" className="text-blue-600 hover:underline">エージェントの複数登録</Link>、返事の期限の延ばし方は<Link href="/knowledge/offer-deadline/" className="text-blue-600 hover:underline">内定の返事の期限</Link>、断り方は<Link href="/knowledge/offer-decline/" className="text-blue-600 hover:underline">内定辞退の伝え方</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月18日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>マイナビキャリアリサーチLab「転職活動実態調査（2026年）」：<a href="https://career-research.mynavi.jp/reserch/20260924_114974/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/reserch/20260924_114974/</a></li>
            <li>同 報告書PDF（112〜114ページ）：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/09/tenshokukatudoujittaichousa2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/09/tenshokukatudoujittaichousa2026.pdf</a></li>
            <li>マイナビ「中途採用状況調査2026年版」PDF（33ページ）：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "転職エージェントの複数登録", href: "/knowledge/multiple-agents/" },
              { name: "転職の面接回数", href: "/knowledge/interview-count/" },
              { name: "転職活動のスケジュール", href: "/knowledge/timeline/" },
              { name: "内定辞退の伝え方", href: "/knowledge/offer-decline/" },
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
