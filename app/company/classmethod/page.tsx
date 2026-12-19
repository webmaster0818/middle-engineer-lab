import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/company/classmethod/" },
  title: "クラスメソッドの年収は平均964万円（公式）｜エンジニア転職の強み・難易度・選考【2026年版】",
  description:
    "クラスメソッドの平均年収は964万円・エンジニア職933万円（公式の待遇実績・2026年7月）。年代別・グレード別の年収、強み、実技試験のある選考、社員の入社のきっかけを公式情報で解説します。",
};

const basicData: [string, string][] = [
  ["企業名", "クラスメソッド株式会社（非上場）"],
  ["事業領域", "AWS等クラウドのコンサルティング・導入・運用、データ分析、モバイル／Web開発、生成AI活用支援 等"],
  ["パートナー実績", "AWSプレミアティアサービスパートナー（公式パートナープログラムの最上位ティア）"],
  ["平均年収（公式の待遇実績）", "964万円・中央値929万円（2026年7月の実績データ。賞与・手当を含む。在籍1年未満を除く）。非上場のため有価証券報告書はありません"],
  ["技術メディア", "DevelopersIO（自社技術ブログ。AWS関連を中心に多数の記事を公開）"],
  ["従業員数", "約900名（2026年4月現在・グループ全体／公式会社概要）。採用サイトの「数字でわかるクラスメソッド」では820人"],
  ["設立", "2004年7月7日（公式会社概要）"],
  ["本社所在地", "東京都港区（国内外に複数拠点）"],
  ["技術スタック（公式）", "AWS / Google Cloud / TypeScript / Python / Go / React / Flutter / Terraform / 各種データ分析基盤"],
];

const toc = [
  ["conclusion", "転職難易度と向いている人"],
  ["basic", "基本データ（出典明記）"],
  ["features", "エンジニア採用の特徴"],
  ["stack", "技術スタック（公式情報ベース）"],
  ["salary", "年収について（公式の待遇実績）"],
  ["flow", "選考フロー"],
  ["interview", "面接で重視される点"],
  ["middle", "30代・40代エンジニアの視点"],
  ["agents", "転職におすすめのエージェント"],
  ["faq", "よくある質問"],
  ["related", "関連記事"],
];

const faqs = [
  {
    q: "クラスメソッドのエンジニア選考フローを教えてください。",
    a: "公式採用情報によると、一般的には「書類選考」「カジュアル面談（任意）」「複数回の面接」「オファー面談」の流れで、ポジションにより技術面接やスキル確認が加わります。最新の内容は応募求人ごとに確認することが推奨されます。",
  },
  {
    q: "クラスメソッドの平均年収はいくらですか？",
    a: "クラスメソッドは非上場企業であり、有価証券報告書を提出していないため、平均年収は公式に開示されていません。本ページでは推測による年収額の創作は行いません。具体的な提示額は、応募ポジションごとの求人情報や面談で確認することが確実です。",
  },
  {
    q: "クラスメソッドのAWSパートナー実績を教えてください。",
    a: "クラスメソッドはAWSのパートナープログラムにおける最上位ティアであるプレミアティアサービスパートナーに認定されていることを公式に発信しています。AWS関連の各種コンピテンシー・認定資格の保有数が多く、クラウド導入・運用に特化した実績があります。",
  },
  {
    q: "DevelopersIO（デベロッパーズアイオー）とは何ですか？",
    a: "DevelopersIOはクラスメソッドが運営する自社技術ブログで、AWSをはじめとするクラウド・データ分析・モバイル開発などの技術記事が多数公開されています。エンジニアによる技術発信が事業・採用の中心に位置づけられている点が、同社の大きな特徴です。",
  },
  {
    q: "クラスメソッドではAWS認定資格は重要ですか？",
    a: "クラウドコンサルティングを主力とする性質上、AWS認定資格はスキルの客観的な裏付けとして重視されやすい傾向があります。会社としても認定取得を後押しする文化が公式に発信されています。AWS未経験でも、クラウドへの強い学習意欲があれば挑戦しやすいポジションが存在します。",
  },
  {
    q: "クラスメソッドへの転職難易度は高いですか？",
    a: "公式の選考プロセスでは、中途採用の二次面接に現場メンバーが同席し、実技試験とQAが行われます。クラウド（特にAWS）の設計・構築・運用の実務経験や、技術発信への前向きさが評価されやすい選考です。一方、公式の待遇実績では「経験者はG03以上からのスタートが一般的」「約半数がG03以上で入社」と案内されており、経験に応じたグレードで採用されています。合格率などの公式な数値は公開されていません。",
  },
  {
    q: "クラスメソッドの社員の入社理由は？",
    a: "採用サイトの社員紹介（6名）では、入社のきっかけとして「DevelopersIOを通じてクラスメソッドに興味をもった」（SRE）、「自分もアウトプットを行う環境でキャリアを伸ばしたい」（エンジニア）、「会社説明会を通じてこんな人たちと働いてみたいと思った」（エンジニア）、「自社サービス開発を行っていると知った」（リードエンジニア）、「これまでの経験を活かせる環境と組織文化」（ソリューションアーキテクト）などが挙げられています。技術発信と、経験を活かせる環境が共通しています。",
  },
  {
    q: "30代・40代でもクラスメソッドに転職できますか？",
    a: "年齢よりもクラウド・データ・コンサルティングの専門性が問われる傾向にあります。AWSをはじめとするクラウド構築・運用の実務、資格、顧客対応の経験があると、30代40代のミドルエンジニアでも専門性を活かしやすい環境と言えます。",
  },
];

export default function ClassmethodCompanyPage() {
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
      <ArticleJsonLd title="クラスメソッド エンジニア転職ガイド" description="クラスメソッドの平均年収は964万円・エンジニア職933万円（公式の待遇実績・2026年7月）。年代別・グレード別の年収、強み、実技試験のある選考、社員の入社のきっかけを公式情報で解説します。" url="/company/classmethod/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "ホーム", href: "/" }, { name: "企業別ガイド", href: "/company/" }, { name: "クラスメソッド" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">クラスメソッド エンジニア転職ガイド【2026年版】</h1>
        <p className="text-slate-500 text-sm mb-4">最終更新: 2026年12月 | AWSプレミアティアパートナー・技術発信に強いクラウド企業のエンジニア採用</p>

        {/* 直答box (P0/company年収) */}
        <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】クラスメソッドの年収は？</h2>
          <p className="text-sm leading-7 text-slate-700 mb-3"><strong>クラスメソッドの採用サイト「待遇実績」では、全社の平均年収が964万円（中央値929万円）、エンジニア職（PMを含む）の平均年収が933万円（中央値926万円）と公開されています（2026年7月の実績データ）。</strong>非上場で有価証券報告書はありませんが、同社は実在する社員の給与データの集計値を公開しています。</p>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5"><li>・年代別の平均年収：20代775万円・30代883万円・40代1,052万円・50代以上1,149万円。</li><li>・グレード別（G02〜G08の7段階に該当者あり）：G03 719万円・G04 879万円・G05 1,054万円・G06 1,262万円。公式は「経験者はG03以上からのスタートが一般的」「約半数がG03以上で入社」と案内しています。</li><li>・平均年収は7年連続で上昇し、FY2020の722万円からFY2026の964万円になりました。内訳は月給×12か月＋手当が約708万円、年間賞与が約149万円、決算賞与が約94万円などです。</li><li>・勤続1年の社員の年収中央値は741万円、勤続2年では885万円で、公式は「評価によっては入社前の水準から下がる場合もある」とも記載しています。</li></ul>
          <p className="text-xs text-slate-400 mt-2">出典：<a href="https://careers.classmethod.jp/feature/salary/" className="underline" target="_blank" rel="noopener noreferrer">クラスメソッド採用サイト「待遇実績」</a>（2026年7月の実績データに基づく。当サイト2026年12月19日確認）。金額は賞与・手当・報奨金等を含み、通勤費等は含みません。年度途中の入社者（在籍1年未満）は除かれています。</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">クラスメソッドの強み（公式サイトの掲載事実）</h2>
          <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
            <li>・<strong>AWSの表彰</strong>：2026年にAWS「Consulting Partner of the Year – Japan」（日本最優秀SIパートナー）を受賞しています（2年連続・5度目）。2022年にはAWS「Global SI Partner of the Year」を受賞しています。</li>
            <li>・<strong>エンジニアの資格</strong>：AWS「All Certification Engineers Champion」を4年連続で受賞し、AWS認定資格の保有数は4,000以上、AWS全認定資格の保有者数は国内AWSパートナーで最多と掲載しています。AWS Community Buildersには27名が選出されています。</li>
            <li>・<strong>AWS以外の領域</strong>：Google Cloud プレミアパートナー、Snowflake Partner Champion、dbt Labs 公式トレーニングパートナー（日本初）、OpenAI Select Partner などの認定があります。</li>
            <li>・<strong>規模</strong>：従業員数は約900名（2026年4月現在・グループ全体）です。採用サイト「数字でわかるクラスメソッド」では従業員数820人、職種構成はエンジニア65%・セールス16%・その他19%、取引社数5,000社と掲載しています。</li>
            <li>・<strong>働き方の数字</strong>：平均残業時間は月約12時間、年間休日125日、有休消化率80%、男性育休取得率95%、直近3年の平均離職率は約7%と掲載しています（採用サイト「数字でわかるクラスメソッド」）。</li>
          </ul>
          <p className="text-xs text-slate-400 mt-2">出典：クラスメソッド株式会社 会社概要 https://classmethod.jp/company/ （2026年12月6日確認）、採用サイト「数字でわかるクラスメソッド」https://careers.classmethod.jp/feature/number/ （2026年12月19日確認）。転職先として見ると、AWSを中心とした資格取得と技術発信（DevelopersIO）が評価される環境である点が特徴です。</p>
        </div>

        <p className="text-slate-600 leading-relaxed mb-4">
          クラスメソッドは、AWSをはじめとするクラウドのコンサルティング・導入・運用や、データ分析、モバイル／Web開発、生成AI活用支援などを手がける非上場のIT企業です。AWSパートナープログラムの最上位ティアであるプレミアティアサービスパートナーに認定され、自社技術ブログ「DevelopersIO」での活発な技術発信で知られます。本ページでは、公式採用情報・公式発表・技術ブログの公開情報をもとに、エンジニア転職の実態を整理します。なお、<strong>クラスメソッドは非上場のため有価証券報告書がなく、平均年収は公式に開示されていません</strong>。本ページでは年収額の創作は行いません。
        </p>

        <DataNote
          surveyedAt="2026年12月"
          sources={[
            "クラスメソッド公式 採用サイト（待遇実績・数字でわかるクラスメソッド・選考プロセス・社員紹介）／会社概要",
            "クラスメソッド公式 AWSパートナー認定に関する発表",
            "DevelopersIO（クラスメソッド自社技術ブログ）",
            "OpenWork（口コミ傾向）",
          ]}
        />

        <section id="conclusion" className="mb-10">
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6">
            <h2 className="text-lg font-bold text-blue-900 mb-3">転職難易度と向いている人</h2>
            <p className="text-sm text-blue-900 leading-relaxed mb-3">
              クラスメソッドは<strong>AWSプレミアティアパートナーとして、クラウド導入・運用と技術発信を事業の核に据えるクラウド専業企業</strong>です。AWSをはじめとするクラウドの設計・構築・運用の実務経験や、資格・技術発信が直接活きます。コンサルティング要素もあり、顧客課題の解決に向き合えるエンジニアに向いています。
            </p>
            <ul className="text-sm text-blue-900 space-y-1.5">
              <li>● <strong>向いている人</strong>：AWS等クラウドの構築・運用経験があり、資格取得や技術発信に前向きなエンジニア</li>
              <li>● <strong>向いていない人</strong>：自社単一プロダクトの開発に専念したい人、顧客折衝を避けたい人</li>
              <li>● <strong>30代・40代</strong>：クラウドの実務×AWS認定の掛け合わせがあれば専門性を活かしやすい環境</li>
            </ul>
          </div>
        </section>

        <nav aria-label="目次" className="mb-10 border border-slate-200 rounded-xl p-5 bg-slate-50">
          <p className="font-bold text-slate-700 text-sm mb-3">目次</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-sm">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-petrol hover:underline">{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="basic" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ（出典明記）</h2>
          <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {basicData.map(([label, value], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <th className="px-4 py-3 text-left font-medium text-slate-700 w-2/5 border-b border-slate-200 align-top">{label}</th>
                    <td className="px-4 py-3 text-slate-600 border-b border-slate-200">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">※クラスメソッドは非上場のため有価証券報告書がなく、平均年間給与・平均年齢は公式に開示されていません。技術スタック・パートナー実績は公式採用情報・公式発表・DevelopersIO（2026年6月時点）に基づきます。</p>
        </section>

        <section id="features" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニア採用の特徴</h2>
          <div className="space-y-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">AWSプレミアティアパートナーとしてのクラウド専門性</h3>
              <p className="text-sm text-petrol-deep">AWSパートナープログラムの最上位ティアに認定されており、各種コンピテンシーやAWS認定資格の保有数が多い点が特徴です。クラウド導入・運用の現場で、幅広い業種・規模の案件に携われます。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">DevelopersIOによる技術発信文化</h3>
              <p className="text-sm text-petrol-deep">自社技術ブログ「DevelopersIO」での発信が事業・採用の中心に据えられています。学んだ知見をアウトプットすることが評価・推奨される文化で、技術発信を通じて成長したいエンジニアに向いています。</p>
            </div>
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-2">資格取得を後押しする環境</h3>
              <p className="text-sm text-petrol-deep">クラウドコンサルティングを主力とするため、AWS認定をはじめとする資格取得を会社として後押しする文化が公式に発信されています。学習意欲の高いエンジニアがスキルを伸ばしやすい環境です。</p>
            </div>
          </div>
        </section>

        <section id="stack" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術スタック（公式情報ベース）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            クラスメソッドは公式採用情報・DevelopersIO（2026年6月時点）で扱う技術領域を公開しています。主な要素は以下のとおりです。案件・部門により使用技術は異なります。
          </p>
          <div className="border border-slate-200 rounded-lg p-5">
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>クラウド</strong>：AWS（中核）、Google Cloud 等</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>バックエンド</strong>：TypeScript（Node.js）、Python、Go</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>フロントエンド／モバイル</strong>：React、Flutter 等</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>IaC・運用</strong>：Terraform、AWS CDK、CI/CD、監視基盤</span></li>
              <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span><span><strong>データ・AI</strong>：各種データ分析基盤、生成AI活用支援</span></li>
            </ul>
          </div>
          <p className="text-xs text-slate-400 mt-2">出典: クラスメソッド公式 採用情報・DevelopersIO（2026年6月時点）。案件・部門により技術構成は異なります。</p>
        </section>

        <section id="salary" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">年収について（公式の待遇実績）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            クラスメソッドは非上場企業で有価証券報告書を提出していませんが、採用サイトの「待遇実績」で、実在する社員の給与データを集計した平均・中央値を公開しています（2026年7月の実績データ）。当サイトでは、この公式の公開値を掲載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50"><tr><th className="text-left p-2">区分</th><th className="text-left p-2">平均年収</th><th className="text-left p-2">中央値</th></tr></thead>
              <tbody>
                <tr className="border-t"><td className="p-2">全社（FY2026）</td><td className="p-2">964万円</td><td className="p-2">929万円</td></tr>
                <tr className="border-t"><td className="p-2">エンジニア職（エンジニア・PM）</td><td className="p-2">933万円</td><td className="p-2">926万円</td></tr>
                <tr className="border-t"><td className="p-2">30代エンジニア</td><td className="p-2">924万円</td><td className="p-2">915万円</td></tr>
                <tr className="border-t"><td className="p-2">30代（全職種）</td><td className="p-2">883万円</td><td className="p-2">872万円</td></tr>
                <tr className="border-t"><td className="p-2">40代（全職種）</td><td className="p-2">1,052万円</td><td className="p-2">1,003万円</td></tr>
                <tr className="border-t"><td className="p-2">マネジメント職</td><td className="p-2">1,300万円</td><td className="p-2">1,220万円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 mt-4 leading-relaxed">
            同ページでは、30代のエンジニアのうちG05以上のグレードに到達している割合が34.5%、同じグレードのスペシャリストとマネージャーの年収差は小さい（G05で1,048万円と1,093万円）と公開しています。参考として、レバテックが公表する正社員SEの年代別平均年収（2025年）は30代約499万円・40代約618万円です。集計の対象や方法が異なるため単純な比較はできませんが、クラスメソッドの公開値はこれを大きく上回っています。<Link href="/knowledge/salary-30s/" className="text-petrol hover:underline">30代の年収戦略</Link>・<Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代の年収戦略</Link>も参考にしてください。
          </p>
          <p className="text-xs text-slate-400 mt-2">出典：<a href="https://careers.classmethod.jp/feature/salary/" className="underline" target="_blank" rel="noopener noreferrer">クラスメソッド採用サイト「待遇実績」</a>（当サイト2026年12月19日確認）。賞与は2026年に年3回（夏季・冬季・決算月）支給と記載されています。</p>
        </section>

        <section id="flow" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">選考フロー（公式情報ベース）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            クラスメソッド公式採用ページで案内されている一般的な流れです。最新の内容は<a href="https://careers.classmethod.jp/" className="text-petrol hover:underline" target="_blank" rel="noopener noreferrer">公式採用ページ</a>でご確認ください。
          </p>
          <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside border border-slate-200 rounded-lg p-5">
            <li>応募（履歴書・職務経歴書を指定のメールアドレスへ送付）</li>
            <li>書類選考（採用担当）</li>
            <li>採用担当者との一次面接（原則オンライン）</li>
            <li>リーダー・チームメンバー・担当者との二次面接（中途採用は、現場で一緒に働く可能性のあるメンバーが同席し、実技試験やQAを実施）</li>
            <li>オファー通知（内定条件の説明・雇用契約）</li>
            <li>入社調整</li>
          </ol>
          <p className="text-xs text-slate-400 mt-2">出典：<a href="https://careers.classmethod.jp/selection/process/" className="underline" target="_blank" rel="noopener noreferrer">クラスメソッド採用サイト「選考プロセス」</a>（2026年12月19日確認）。採用活動は部署単位で行われ、選考前に社員とのカジュアル面談を申し込むこともできます。</p>
        </section>

        <section id="interview" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接で重視される点（公開情報・口コミ傾向）</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            公開情報と口コミ傾向から、確認される観点をまとめます（断定的な「質問リスト」は出典が不確かなため掲載していません）。
          </p>
          <ul className="space-y-2 text-sm text-slate-600 border border-slate-200 rounded-lg p-5">
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>AWS等クラウドの設計・構築・運用の実務理解</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>AWS認定資格や、継続的な学習・キャッチアップ姿勢</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>技術発信・アウトプットへの前向きさ</li>
            <li className="flex items-start gap-2"><span className="text-petrol shrink-0">●</span>顧客課題の理解と、コンサルティング的な提案・協働姿勢</li>
          </ul>
          <p className="text-sm text-slate-600 mt-3">技術面接の準備は<Link href="/knowledge/tech-interview/" className="text-petrol hover:underline">技術面接の対策</Link>、技術ブログでの発信は<Link href="/knowledge/tech-blog/" className="text-petrol hover:underline">技術ブログの活用</Link>も参考にしてください。</p>
        </section>

        <section id="middle" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代エンジニアの視点</h2>
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              クラスメソッドは年齢よりも、クラウド・データ・コンサルティングの専門性が問われる傾向があります。30代・40代のミドルエンジニアにとっては、<strong>AWSをはじめとするクラウド構築・運用の実務と、AWS認定資格の掛け合わせが大きな強み</strong>になります。資格取得を後押しする文化があるため、入社後にさらに認定を積み上げてキャリアを伸ばす道も描けます。
            </p>
            <p>
              30代40代では、<Link href="/skill/aws/" className="text-petrol hover:underline">AWS</Link>や<Link href="/skill/infrastructure/" className="text-petrol hover:underline">インフラ</Link>の実務に、<Link href="/cert/aws-saa/" className="text-petrol hover:underline">AWS認定ソリューションアーキテクト（SAA）</Link>や<Link href="/cert/aws-sap/" className="text-petrol hover:underline">プロフェッショナル（SAP）</Link>といった上位資格を掛け合わせると、クラウド専業企業での評価につながりやすくなります。
            </p>
            <p>
              公式の待遇実績では40代の平均年収が1,052万円（中央値1,003万円）と公開されています。入社時のグレードは経験により異なるため、個別の提示水準は求人・面談で確認することが前提です。<Link href="/age/40s/" className="text-petrol hover:underline">40代の転職事情</Link>や<Link href="/knowledge/salary-40s/" className="text-petrol hover:underline">40代の年収戦略</Link>も合わせて参考にしてください。
            </p>
          </div>
        </section>

        <section id="agents" className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クラスメソッド転職におすすめのエージェント</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "レバテックキャリア", href: "/review/levtech/", desc: "IT・Webに特化しています。クラウド・インフラ・SES／受託の求人に強く、非公開求人も豊富です。" },
              { name: "Geekly", href: "/review/geekly/", desc: "IT/Web/ゲームに特化しています。クラウド実務経験者への提案数が多い傾向にあります。" },
              { name: "ビズリーチ", href: "/review/bizreach-it/", desc: "スカウト型です。クラウド・コンサル領域のハイクラス求人が集まりやすい傾向があります。" },
            ].map((agent, i) => (
              <Link key={i} href={agent.href} className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors">
                <h3 className="font-bold text-slate-800 text-sm mb-1">{agent.name}</h3>
                <p className="text-xs text-slate-500">{agent.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3">複数エージェントの併用については<Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">エージェント併用のコツ</Link>も参考にしてください。</p>
        </section>

        <section id="faq" className="mb-10">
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

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">クラスメソッドへの転職を相談する</h2>
          <p className="text-blue-100 text-sm mb-4">クラウド・AWSの転職に強いエージェントに無料相談してみませんか？</p>
          <Link href="/review/levtech/" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめエージェントを見る</Link>
        </section>

        <section id="related">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "AWSジャパンの転職ガイド", href: "/company/aws-japan/" },
              { name: "GMOペパボの転職ガイド", href: "/company/gmo-pepabo/" },
              { name: "IIJ（インターネットイニシアティブ）の転職ガイド", href: "/company/iij/" },
              { name: "トレンドマイクロの転職ガイド", href: "/company/trendmicro/" },
              { name: "さくらインターネット エンジニア転職ガイド", href: "/company/sakura-internet/" },
              { name: "フューチャー エンジニア転職ガイド", href: "/company/future/" },
              { name: "AWSエンジニアのスキル", href: "/skill/aws/" },
              { name: "AWS認定ソリューションアーキテクト（SAA）", href: "/cert/aws-saa/" },
              { name: "AWS認定ソリューションアーキテクト プロフェッショナル（SAP）", href: "/cert/aws-sap/" },
              { name: "30代エンジニアの転職事情", href: "/age/30s/" },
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
