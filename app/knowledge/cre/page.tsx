import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "CREとは｜Googleの定義・SREとの違い・SLOを顧客と共有する仕組み【2026年】";
const DESCRIPTION =
  "CRE（Customer Reliability Engineering）とは、SREの考え方を顧客のシステムに広げる取り組みです。Googleの公式ブログの定義、SREとの違い、SLOを顧客と共有する仕組み、依存先が増えたときの許容停止時間の計算、日本企業での職務を整理しました。";
const URL = "/knowledge/cre/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "Googleが示したCREの定義" },
  { id: "compare", label: "SREとの違い" },
  { id: "slo", label: "SLOを顧客と共有する考え方" },
  { id: "calc", label: "依存先が増えたときの許容停止時間（当サイト計算）" },
  { id: "japan", label: "日本企業でのCREの職務" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "CREは何の略ですか？",
    a: "Customer Reliability Engineering（カスタマー・リライアビリティ・エンジニアリング）の略です。担当者を指す場合はCustomer Reliability Engineerと呼びます。Googleは2016年10月の公式ブログで、Google社内の新しい職種として発表しました。",
  },
  {
    q: "CREとSREの違いは何ですか？",
    a: "SREは自社が提供するサービスの信頼性を担います。CREは、SREの原則を顧客に適用し、顧客が運用するアプリケーションの信頼性を顧客と一緒に高める点が異なります。Googleの発表では、アプリケーションの信頼性はクラウド側の信頼性と、顧客側の設計・コード・運用の信頼性の両方で決まると説明されています。",
  },
  {
    q: "CREとカスタマーサクセスやテクニカルサポートは同じですか？",
    a: "企業によって範囲が異なります。株式会社はてなのMackerelのCREは、カスタマーサクセスとテクニカルサポートの2つの役割を持つと採用ページで説明しています。モノグサ株式会社は、カスタマーサクセスと信頼性の2つの観点からプロダクト開発などを行う職種としてCREを定義しています。求人ごとに業務内容を確認する必要があります。",
  },
  {
    q: "依存するサービスが増えると、自社サービスの可用性はどうなりますか？",
    a: "すべての依存先が同時に止まる場合は最も停止が長い依存先と同じになり、別々の時間に止まる場合は各依存先の停止時間の合計になります。当サイトの計算では、SLO 99.9％のサービスに3つ依存すると、30日あたりの停止時間は43.2分から129.6分の範囲になります。",
  },
];

const singleRows = [
  { slo: "99.9％", month: "43.2分", year: "525.6分（約8.76時間）" },
  { slo: "99.95％", month: "21.6分", year: "262.8分（約4.38時間）" },
  { slo: "99.99％", month: "4.32分", year: "52.56分" },
];

const depRows = [
  { slo: "99.9％", n: "2", same: "43.2分", apart: "86.4分（可用性99.8％）" },
  { slo: "99.9％", n: "3", same: "43.2分", apart: "129.6分（可用性99.7％）" },
  { slo: "99.9％", n: "5", same: "43.2分", apart: "216.0分（可用性99.5％）" },
  { slo: "99.95％", n: "2", same: "21.6分", apart: "43.2分（可用性99.9％）" },
  { slo: "99.95％", n: "3", same: "21.6分", apart: "64.8分（可用性99.85％）" },
  { slo: "99.95％", n: "5", same: "21.6分", apart: "108.0分（可用性99.75％）" },
  { slo: "99.99％", n: "2", same: "4.32分", apart: "8.64分（可用性99.98％）" },
  { slo: "99.99％", n: "3", same: "4.32分", apart: "12.96分（可用性99.97％）" },
  { slo: "99.99％", n: "5", same: "4.32分", apart: "21.6分（可用性99.95％）" },
];

const td = "border border-slate-200 px-3 py-2";

export default function CrePage() {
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
          { name: "CREとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">CRE（Customer Reliability Engineering）とは｜SREとの違いと仕組み</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月24日 | 公式資料の確認日: 2026年12月24日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】CREとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>CRE（Customer Reliability Engineering）とは、Googleが2016年に発表した、SRE（Site Reliability Engineering）の原則と教訓を顧客に適用する取り組みと職種です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・SREが自社サービスの信頼性を担うのに対し、CREは顧客が運用するアプリケーションの信頼性を顧客と一緒に高めます。</li>
              <li>・顧客と共通の監視とSLO（サービスレベル目標）を持ち、障害時の呼び出しや対応を共有する考え方です。</li>
              <li>・日本企業の求人では、カスタマーサクセスやテクニカルサポートを含む職種としてCREを置く例もあり、業務範囲は企業ごとに異なります。</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          このページでは、Google Cloudの公式ブログに掲載されたCREの発表記事と、CREの担当者が執筆した解説記事をもとに、CREの定義と仕組みを説明します。あわせて、依存するサービスが増えたときに許容される停止時間がどう変わるかを、当サイトでPythonを使って計算した結果を掲載します。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          CREの職種へ移るための準備や職務経歴書の書き方は、<Link href="/career/cre/" className="text-blue-600 hover:underline">CRE転職ガイド</Link>で扱っています。転職の進め方は、そちらをご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月24日"
          sources={[
            "Google Cloud 公式ブログ（CREの発表記事・CRE life lessons）",
            "株式会社はてな・モノグサ株式会社の採用ページ",
            "依存先と許容停止時間の計算（当サイト）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">Googleが示したCREの定義</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            CREは、2016年10月11日にGoogle Cloudの公式ブログに掲載された記事「Introducing Google Customer Reliability Engineering (CRE)」で紹介されました。執筆者は、Google CloudのCRE部門のディレクターであるDave Rensin氏です。記事では、前の週にGoogle社内の新しい職種としてCREを発表したと述べています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同記事は、CREを「SREの原則と教訓を顧客に適用したもの」と説明しています。また、CREの使命を、GoogleとGoogle Cloudの顧客との間で運用上の運命を共有すること（shared operational fate）としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            背景として記事が挙げているのは、クラウドの利用者が気にしているのはクラウド事業者の信頼性ではなく、自社のアプリケーションの信頼性であるという点です。記事では、アプリケーションの信頼性は次の2つの積で決まると説明しています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>クラウド事業者の信頼性</li>
            <li>アプリケーションの設計・コード・運用に由来する信頼性</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            1はクラウド事業者のSREが担っていますが、2はこれまで顧客自身だけが担ってきました。CREは、この2の部分に事業者側の技術者が関わる仕組みとして位置付けられています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            発表記事に記載されたCREの進め方は、次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>顧客の重要な本番アプリケーションのコード・設計・実装・運用手順を詳しく調べます。</li>
            <li>本番運用の準備ができているかを確認する審査（PRR：Production Readiness Review）を行い、信頼性の不足点とエラーバジェットを顧客に伝えます。</li>
            <li>呼び出しやチケットの基準として、双方で合意した共通の監視を構築します。</li>
            <li>審査を通過した顧客には、障害時の呼び出しの共有、最優先チケットの自動作成とエスカレーション、障害対応の会議へのCREの参加などを提供します。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            記事では、顧客がバグ修正や合同の振り返りなどの役割を果たさない場合、CREは担当から外れる（呼び出し用の端末を返す）としています。この条件は、Google社内でSREが開発チームとの間で結んでいる取り決めと同じ考え方です。なお、ここに記載した提供内容は2016年の発表時点のものです。現在の提供条件は、当サイトでは確認できていません。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SREとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={`${td} text-left`}>項目</th><th className={`${td} text-left`}>SRE</th><th className={`${td} text-left`}>CRE</th></tr>
              </thead>
              <tbody>
                <tr><td className={td}>対象</td><td className={td}>自社が提供するサービス</td><td className={td}>顧客が運用するアプリケーション</td></tr>
                <tr><td className={td}>担う信頼性</td><td className={td}>クラウド・サービス側の信頼性</td><td className={td}>顧客側の設計・コード・運用に由来する信頼性</td></tr>
                <tr><td className={td}>協力する相手</td><td className={td}>社内の開発チーム</td><td className={td}>顧客の開発・運用チーム</td></tr>
                <tr><td className={td}>受け入れの条件</td><td className={td}>PRRの通過、監視の維持、エラーバジェットを継続して超えないこと</td><td className={td}>PRRの通過、共通の監視、顧客側の役割（バグ修正・合同の振り返りなど）の遂行</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Google Cloud公式ブログ「Introducing Google Customer Reliability Engineering (CRE)」（2016年10月11日）をもとに当サイトで整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            CREはSREから生まれた考え方であり、SLO・エラーバジェット・PRRといった道具はSREと共通です。違いは、その道具を自社の中ではなく顧客との間で使う点にあります。SREの定義と原則は<Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SREの解説</Link>で説明しています。
          </p>
        </section>

        <section id="slo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SLOを顧客と共有する考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            CREでは、SLO（Service Level Objective：サービスレベル目標）が顧客との共通の物差しになります。発表記事では、審査の結果として「システムの信頼性の不足点」「エラーバジェット」「さらに信頼性を高めるために必要な変更」を顧客に伝えるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Google CloudのCREの担当者が執筆した記事「優れた SLO を策定するには : CRE が現場で学んだこと」（日本語版は2017年11月8日掲載）では、SLOについて次の点を挙げています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>SLOはSLA（サービスレベル契約）ではなく、ユーザー体験で最も重要な側面を表すものにします。</li>
            <li>目標値を必要以上に高く設定しません。100％を目標にするとエラーバジェットがなくなります。</li>
            <li>SLOの例として、「1か月のリクエストのうち最低でも99.95％の割合で30秒以内に503以外のレスポンスを返す」という形式が示されています。</li>
            <li>SLOは四半期ごとに報告し、呼び出しやリリースの凍結の判断には、より短い期間の基準を使います。</li>
            <li>SLOは期待値を伝える便利な道具ですが、多くの人に知られると変更が難しくなるため、特に初期は共有する相手を意識します。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、CREの担当者とSREの担当者が執筆した記事「Defining SLOs for services with dependencies」（2018年5月8日）は、依存するサービスがある場合のSLOの決め方を扱っています。記事では、依存先から積み上げて「達成できるSLO」を決めるのではなく、「顧客が満足するために必要なSLO」から決めるよう勧めています。障害の原因が依存先にあった場合でも、利用者にとっては誰の責任かは関係がないため、SLO違反として扱うべきだとしています。
          </p>
        </section>

        <section id="calc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">依存先が増えたときの許容停止時間（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            CREが扱う顧客のアプリケーションは、クラウドの複数のサービスに依存しています。前述の2018年の記事は、複数の依存先が常に同時に止まる場合、停止時間は理論上、最も停止が長い依存先と同じ（max）になり、別々の時間に止まる場合は各依存先の停止時間の合計（sum）になると説明しています。実際はその間になるとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、この説明をもとに、同じSLOを持つ「止まると自社サービスも止まる依存先（ハード依存）」がn個ある場合の、30日あたりの停止時間の幅をPython 3.9で計算しました。まず、依存先1つの場合の許容停止時間です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={`${td} text-left`}>SLO</th><th className={`${td} text-right`}>30日あたり</th><th className={`${td} text-right`}>365日あたり</th></tr>
              </thead>
              <tbody>
                {singleRows.map((r) => (
                  <tr key={r.slo}><td className={td}>{r.slo}</td><td className={`${td} text-right`}>{r.month}</td><td className={`${td} text-right`}>{r.year}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの計算（2026年12月24日）。（1−SLO）×期間で算出。1か月を30日、1年を365日として計算しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            次に、同じSLOのハード依存先がn個ある場合です。自社のアプリケーション自体の停止は含めていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={`${td} text-left`}>各依存先のSLO</th><th className={`${td} text-right`}>依存先の数</th><th className={`${td} text-right`}>すべて同時に止まる場合</th><th className={`${td} text-right`}>別々の時間に止まる場合</th></tr>
              </thead>
              <tbody>
                {depRows.map((r) => (
                  <tr key={`${r.slo}-${r.n}`}><td className={td}>{r.slo}</td><td className={`${td} text-right`}>{r.n}</td><td className={`${td} text-right`}>{r.same}</td><td className={`${td} text-right`}>{r.apart}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの計算（2026年12月24日）。30日あたりの停止時間。依存先が互いに無関係に止まると仮定した場合（可用性の積）も計算しましたが、上表の「別々の時間に止まる場合」との差は最大0.43分（99.9％・5個）でした。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            計算の結果、SLO 99.9％の依存先が3つあると、30日あたりの停止時間は最大129.6分となり、自社サービスとして99.9％（43.2分）を約束することは理論上難しくなります。99.95％の依存先2つでも、最大で99.9％相当の停止時間に達します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            発表記事の「クラウド側とアプリケーション側の信頼性の積」という説明に当てはめると、クラウド側が99.99％、アプリケーション側が99.9％の場合、両者が無関係に止まると仮定した可用性は99.89％、30日あたりの停止時間は約47.5分です（当サイト計算）。アプリケーション側の改善が全体の信頼性を大きく左右することがわかります。CREが顧客の設計や運用に踏み込むのは、このためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、2018年の記事は、サービスは通常SLOより良い実績を出すため、SLOだけで停止時間を見積もると保守的になりすぎることが多いとも述べています。上の表は理論上の幅を示す目安であり、実際の停止時間の予測ではありません。
          </p>
        </section>

        <section id="japan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本企業でのCREの職務</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本でもCREという名称の職種を置く企業があります。ただし、業務範囲はGoogleの定義と同じとは限りません。当サイトで公式の採用ページを確認できた2社の例は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className={`${td} text-left`}>企業</th><th className={`${td} text-left`}>採用ページでの位置付け</th><th className={`${td} text-left`}>記載されている主な業務</th></tr>
              </thead>
              <tbody>
                <tr><td className={td}>株式会社はてな（Mackerel）</td><td className={td}>顧客活動・カスタマーサクセス活動・技術広報活動を通じて、担当プロダクトの顧客満足度を高める職種</td><td className={td}>カスタマーサクセス、テクニカルサポート、カスタマーサポート、プリセールス、アーキテクチャ提案、技術文書の執筆、セミナーの講師など</td></tr>
                <tr><td className={td}>モノグサ株式会社（Monoxer）</td><td className={td}>カスタマーサクセスと信頼性（Customer Reliability）の2つの観点から、SaaSの基本機能の開発と技術的な支援を行う職種</td><td className={td}>顧客管理システムとの連携開発、ヘルススコアの設計・運用、契約から請求までのプロダクト開発、問い合わせを効率的に解決するための開発など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：各社の採用ページ（2026年12月24日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            はてなの採用ページでは、MackerelのCREには、商談の同席や既存顧客のフォローアップを行う「カスタマーサクセス」と、問い合わせ対応を主とする「テクニカルサポート」の2つの役割があると説明されています。モノグサの求人は、プロダクト開発の比重が大きく、必須条件にコンピュータサイエンス分野の学位または同等の実務経験を挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このように、日本の求人でのCREは、Googleが示した「顧客のシステムの信頼性を共に高める」役割を軸にしつつ、カスタマーサクセスや<Link href="/knowledge/technical-support/" className="text-blue-600 hover:underline">テクニカルサポート</Link>、社内向けの開発まで含めて定義されることがあります。顧客の技術的な課題に向き合う職種としては<Link href="/knowledge/customer-engineer/" className="text-blue-600 hover:underline">カスタマーエンジニア</Link>もあり、名称だけで業務を判断することはできません。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            CREの求人を検討する際は、職種名よりも「顧客対応・問い合わせ対応」「プロダクト開発」「信頼性の改善（監視・SLO・障害対応）」のうち、どこに比重があるかを確認することが重要です。上記の2社の例でも、前者は顧客対応と技術広報、後者は開発が中心です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Googleの発表記事は、CREの取り組みに参加する顧客に対して、SREの書籍『Site Reliability Engineering』を読み、そこに書かれた内容を実行する意思があるかを確認するよう勧めています。SLO・エラーバジェット・振り返り（ポストモーテム）など、SREの基本的な考え方は、CREを目指す場合にも前提の知識になると考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            CREへの移行の手順や職務経歴書の書き方は、<Link href="/career/cre/" className="text-blue-600 hover:underline">CRE転職ガイド</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月24日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Google Cloud 公式ブログ「Introducing Google Customer Reliability Engineering (CRE)」（2016年10月11日）：<a href="https://cloud.google.com/blog/products/devops-sre/introducing-a-new-era-of-customer-support-google-customer-reliability-engineering" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/blog/products/devops-sre/introducing-a-new-era-of-customer-support-google-customer-reliability-engineering</a></li>
            <li>Google Cloud 公式ブログ「優れた SLO を策定するには : CRE が現場で学んだこと」（2017年11月8日）：<a href="https://cloud.google.com/blog/ja/products/gcp/building-good-slos-cre-life-lessons" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/blog/ja/products/gcp/building-good-slos-cre-life-lessons</a></li>
            <li>Google Cloud 公式ブログ「Defining SLOs for services with dependencies—CRE life lessons」（2018年5月8日）：<a href="https://cloud.google.com/blog/products/devops-sre/defining-slos-for-services-with-dependencies-cre-life-lessons" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/blog/products/devops-sre/defining-slos-for-services-with-dependencies-cre-life-lessons</a></li>
            <li>株式会社はてな CRE (Customer Reliability Engineer) 職 採用：<a href="https://hatena.co.jp/recruit/career/cre" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://hatena.co.jp/recruit/career/cre</a></li>
            <li>モノグサ株式会社 Customer Reliability Engineer（採用ページ）：<a href="https://herp.careers/v1/monoxer/ah1J2igiEyrt" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://herp.careers/v1/monoxer/ah1J2igiEyrt</a></li>
            <li>許容停止時間の計算：当サイトがPython 3.9で実行（2026年12月24日）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "CRE転職ガイド", href: "/career/cre/" },
              { name: "SREとは", href: "/knowledge/sre/" },
              { name: "DevOpsとは", href: "/knowledge/devops/" },
              { name: "カスタマーエンジニアとは", href: "/knowledge/customer-engineer/" },
              { name: "テクニカルサポートとは", href: "/knowledge/technical-support/" },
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
