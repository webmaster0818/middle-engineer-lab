import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "サイバーフィジカルシステム（CPS）とは｜NIST・内閣府・経産省の定義比較とIoTとの違い・市場推計【2026年】";
const DESCRIPTION =
  "サイバーフィジカルシステム（CPS）とは、センサーで集めた現実世界のデータをコンピューターで分析し、その結果で現実世界を動かす仕組みです。NIST・内閣府・経済産業省・JEITA・総務省の定義を比較し、IoTとの違い、JEITAの分野別市場推計を当サイトで集計した表、エンジニアの仕事との関係を整理しました。";
const URL = "/knowledge/cyber-physical-system/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definitions", label: "出典ごとの定義の比較" },
  { id: "nist", label: "NISTのCPSフレームワーク" },
  { id: "iot", label: "IoT・デジタルツインとの違い" },
  { id: "levels", label: "経済産業省が示したITの実装段階" },
  { id: "market", label: "CPS/IoT市場の分野別推計（JEITA）" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "サイバーフィジカルシステム（CPS）を簡単に説明するとどうなりますか？",
    a: "現実世界（フィジカル空間）の状態をセンサーなどでデータにし、コンピューター上（サイバー空間）で分析した結果を、機器の制御などを通じて現実世界に戻す仕組みです。経済産業省は2015年の報告書で、データの収集、蓄積、解析、解析結果の実世界へのフィードバックという実世界とサイバー空間との相互連関と定義しています。",
  },
  {
    q: "CPSとIoTの違いは何ですか？",
    a: "経済産業省の2015年の報告書では、IoTを狭い意味で、センサーなどで現実社会がデジタルデータ化されネットワークに流通することと位置づけ、CPSはその後の解析と現実世界へのフィードバックまでを含む概念としています。一方、NISTの文書は、CPSとIoTは重なる部分が大きく、同じ意味で使われることもあるとしています。出典によって線引きが異なるため、文脈に応じて確認する必要があります。",
  },
  {
    q: "CPSとデジタルツインは同じものですか？",
    a: "同じものとしては扱われていません。総務省の平成30年版情報通信白書では、現実の社会とサイバー空間に構成されるビッグデータを「デジタルツイン」と呼び、サイバー空間上で解決策をシミュレーションして最適なものを現実世界に反映させる概念をCPSとして説明しています。",
  },
  {
    q: "CPSとSociety 5.0の関係を教えてください。",
    a: "内閣府は、Society 5.0を「サイバー空間とフィジカル空間を高度に融合させたシステムにより、経済発展と社会的課題の解決を両立する人間中心の社会」と説明し、その実現には「サイバー空間とフィジカル空間の融合」という手段が鍵になるとしています。CPSは、Society 5.0を実現する手段に当たる仕組みです。",
  },
  {
    q: "CPSの市場規模はどのくらいですか？",
    a: "JEITAが2017年に公表した推計では、CPS/IoT市場の世界需要額は2016年の194.0兆円から2030年に404.4兆円（年平均5.4%増）、日本は11.1兆円から19.7兆円になる見通しです。2017年時点の推計である点にご注意ください。",
  },
  {
    q: "CPSに関わるのはどのようなエンジニアですか？",
    a: "NISTの文書は、CPSの特徴として、センサーのデータを処理する情報技術（IT）と、機器を制御する制御技術（OT）を時間の制約の中で組み合わせる点を挙げています。そのため、組み込み、制御、データ基盤、ネットワーク、セキュリティなど複数の職種が関わります。",
  },
];

export default function CyberPhysicalSystemPage() {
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
          { name: "サイバーフィジカルシステム（CPS）とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">サイバーフィジカルシステム（CPS）とは｜定義の比較とIoTとの違い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月27日 | 公式資料の確認日: 2026年12月27日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】サイバーフィジカルシステム（CPS）とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>サイバーフィジカルシステム（Cyber-Physical System、CPS）とは、現実世界（フィジカル空間）の状態をセンサーなどでデータにし、コンピューター上（サイバー空間）で分析した結果を、機器の制御などを通じて現実世界に戻す仕組みです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・NIST（米国国立標準技術研究所）は、計算・通信・センシング・アクチュエーション（駆動）を物理システムと統合し、時間の制約がある機能を果たすシステムと定義しています</li>
              <li>・経済産業省は、IoTをデータ化と流通の段階に限った狭い意味で使い、解析結果を現実世界へ戻すところまでを含めてCPSと呼んでいます</li>
              <li>・内閣府が掲げるSociety 5.0では、「サイバー空間とフィジカル空間の融合」が実現の手段と位置づけられています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          CPSは、公的機関や業界団体ごとに定義の書き方が異なります。本記事では、NIST、内閣府、経済産業省、JEITA（電子情報技術産業協会）、総務省の公表資料を当サイトで読み比べ、共通点と違いを整理しました。あわせて、JEITAが公表した分野別の市場推計を当サイトで並べ替え、伸び率を算出しています。
        </p>

        <DataNote
          surveyedAt="2026年12月27日"
          sources={[
            "NIST SP 1500-201「Framework for Cyber-Physical Systems: Volume 1, Overview」",
            "内閣府「Society 5.0」",
            "経済産業省 産業構造審議会 情報経済小委員会「中間取りまとめ」（2015年5月）",
            "JEITA「調査統計ガイドブック Executive Summary 2018-2019」「電子情報産業の世界生産見通し」（2017年12月）",
            "総務省 情報通信白書（平成30年版・令和2年版・令和8年版）",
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

        <section id="definitions" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典ごとの定義の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次の表は、各機関の資料に書かれたCPSの説明を当サイトで要約し、「現実世界へのフィードバック（制御）を含むか」「時間の制約に触れているか」などの観点で並べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">出典（公表年）</th><th className="border border-slate-200 px-3 py-2 text-left">CPSの説明（当サイトの要約）</th><th className="border border-slate-200 px-3 py-2 text-left">現実世界への反映</th><th className="border border-slate-200 px-3 py-2 text-left">時間の制約</th><th className="border border-slate-200 px-3 py-2 text-left">IoTとの関係</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">NIST SP 1500-201（2017年）</td><td className="border border-slate-200 px-3 py-2">計算・通信・センシング・アクチュエーションを物理システムと統合し、人との関わりを含む環境とのやり取りの中で、時間の制約がある機能を果たすシステム</td><td className="border border-slate-200 px-3 py-2">含む（アクチュエーション）</td><td className="border border-slate-200 px-3 py-2">明記</td><td className="border border-slate-200 px-3 py-2">重なりが大きく、同じ意味で使われることもある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">経済産業省 情報経済小委員会（2015年）</td><td className="border border-slate-200 px-3 py-2">デジタルデータの収集、蓄積、解析、解析結果の実世界へのフィードバックという、実世界とサイバー空間との相互連関</td><td className="border border-slate-200 px-3 py-2">含む（フィードバック）</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">IoTはCPSのうちデータ化・流通の部分（狭義）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">内閣府 Society 5.0（第5期科学技術基本計画、2016年）</td><td className="border border-slate-200 px-3 py-2">「サイバー空間とフィジカル空間を高度に融合させたシステム」を、Society 5.0を実現する手段として位置づけ</td><td className="border border-slate-200 px-3 py-2">含む（デジタルツインで再構成した結果をフィジカル空間に反映）</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">該当ページに記載なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JEITA（2017年）</td><td className="border border-slate-200 px-3 py-2">実世界（フィジカル空間）と仮想世界（サイバー空間）の情報連携により新たな付加価値を生み出す概念</td><td className="border border-slate-200 px-3 py-2">「情報連携」と表現</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">「CPS/IoT」と併記し、市場を一体で推計</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">総務省 令和2年版情報通信白書（2020年）</td><td className="border border-slate-200 px-3 py-2">AI・IoTの社会実装が進むことで実現する、サイバー空間とフィジカル空間が一体化するシステム</td><td className="border border-slate-200 px-3 py-2">「一体化」と表現</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">AI・IoTの社会実装がCPSの前提</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各出典の該当箇所を当サイトが要約・分類しました（2026年12月27日確認）。「記載なし」は、本記事で参照したページ・章に記載が見当たらなかったことを示し、その機関の見解がないことを意味するものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            5つの出典に共通するのは、現実世界とサイバー空間の間でデータが行き来するという点です。違いが大きいのは、時間の制約とIoTの扱いです。時間の制約を定義の中に明記しているのはNISTだけで、機器の制御を担うシステムとしての性格が強く表れています。IoTについては、経済産業省がCPSの一部分と位置づけているのに対し、NISTとJEITAはほぼ一体のものとして扱っています。
          </p>
        </section>

        <section id="nist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">NISTのCPSフレームワーク</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NISTは2014年半ばに、CPSの専門家が参加する公開の作業部会（CPS Public Working Group）を設け、その成果を2017年6月に「SP 1500-201」として公表しました。なお、SP 1500シリーズは外部の見解をまとめた文書であり、NISTの公式見解を示すものではないと同文書に明記されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同文書は、CPSを分析する枠組みとして、開発の工程を3つの「ファセット」、関係者の関心事を9つの「アスペクト」に整理しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">ファセット</th><th className="border border-slate-200 px-3 py-2 text-left">扱う活動（当サイトの要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">概念化（Conceptualization）</td><td className="border border-slate-200 px-3 py-2">上位の目標、機能要件、CPSの構成を決め、概念モデルを作ります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実現（Realization）</td><td className="border border-slate-200 px-3 py-2">トレードオフの分析、詳細設計、シミュレーション、製造、実装、運用を行います</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保証（Assurance）</td><td className="border border-slate-200 px-3 py-2">実現したCPSが概念モデルを満たしているかを、主張・論証・証拠によって確かめます。設計上の要件や法令・規制への対応も含みます</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">NIST SP 1500-201 の Executive Summary を当サイトが日本語で要約しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            9つのアスペクトは、機能（Functional）、ビジネス（Business）、人（Human）、信頼性（Trustworthiness）、タイミング（Timing）、データ（Data）、境界（Boundaries）、構成可能性（Composability）、ライフサイクル（Lifecycle）です。このうち信頼性には、セキュリティ、プライバシー、安全性（safety）、信頼度（reliability）、レジリエンスが含まれると注記されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同文書は、CPSが従来の製品・システム設計と異なる点として、センサーのデータを処理する従来の情報技術（IT）と、制御と駆動を担う従来の制御技術（OT）を、時間の制約とあわせて組み合わせる点を挙げています。また、CPSは単体の機器の場合もあれば、複数のシステムからなる「システム・オブ・システムズ」の場合もあるとしています。適用分野の例としては、製造、交通、エネルギー、医療、農業、建物、都市、防災など24の領域が表に掲載されています。
          </p>
        </section>

        <section id="iot" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IoT・デジタルツインとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">公的資料での説明（当サイトの要約）</th><th className="border border-slate-200 px-3 py-2 text-left">出典</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">IoT（狭義）</td><td className="border border-slate-200 px-3 py-2">センサーなどによって現実社会がデジタルデータ化され、ネットワークに流通すること</td><td className="border border-slate-200 px-3 py-2">経済産業省（2015年）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ビッグデータ</td><td className="border border-slate-200 px-3 py-2">CPSのプロセスのうち、量・発生頻度・多様性を特徴とするデジタルデータが集積したもの</td><td className="border border-slate-200 px-3 py-2">経済産業省（2015年）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デジタルツイン</td><td className="border border-slate-200 px-3 py-2">現実の社会と、サイバー空間に構成されるビッグデータ。両者が「双子」のように影響し合うとされます</td><td className="border border-slate-200 px-3 py-2">総務省 平成30年版情報通信白書</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CPS</td><td className="border border-slate-200 px-3 py-2">データの収集から、解析、現実世界へのフィードバックまでを含む相互連関</td><td className="border border-slate-200 px-3 py-2">経済産業省（2015年）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">各資料の記載を当サイトが要約しました（2026年12月27日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省の報告書は、IoTについて、データの流通だけでなく現実世界の制御までを指してCPSとほぼ同じ意味で使われる場合もあると断ったうえで、報告書の中では狭い意味で使うとしています。また、ドイツの「インダストリー4.0」は概念としてはCPSと同義であるものの、実際には製造工程の取り組みが中心であると記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の平成30年版情報通信白書は、データにもとづいて物事の最適化を図るシステムへと発展したIoTは「CPS」とも呼ばれると説明しています。IoTとCPSの線引きは資料によって異なるため、求人票や社内資料でこれらの用語が使われている場合は、データの収集までを指すのか、機器の制御まで含むのかを確認すると、業務の範囲をつかみやすくなります。IoTの定義とデバイス数は<Link href="/knowledge/iot/" className="text-blue-600 hover:underline">IoTとは</Link>、データの扱いは<Link href="/knowledge/big-data/" className="text-blue-600 hover:underline">ビッグデータとは</Link>でご説明しています。
          </p>
        </section>

        <section id="levels" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">経済産業省が示したITの実装段階</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省の情報経済小委員会は、2015年5月の中間取りまとめで、ITの社会への実装を5つの段階に分け、当時を「レベルⅣのCPSの実現という段階」と位置づけました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">段階</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">時期（報告書の記載）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">レベルⅠ</td><td className="border border-slate-200 px-3 py-2">個別機器を独立して使用（スタンドアロン）</td><td className="border border-slate-200 px-3 py-2">1990年代後半まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">レベルⅡ</td><td className="border border-slate-200 px-3 py-2">一部の機器がネットワークに接続され、デジタルデータの流通が始まる（ネットワーク化）</td><td className="border border-slate-200 px-3 py-2">2000年代前半まで</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">レベルⅢ</td><td className="border border-slate-200 px-3 py-2">データの集積・集計・処理が、個別の端末からネットワーク上のデータセンターなどへ移る（クラウド化）</td><td className="border border-slate-200 px-3 py-2">2000年代後半まで</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">レベルⅣ</td><td className="border border-slate-200 px-3 py-2">現実世界をデジタルデータに変換し、処理したうえで現実にフィードバックするループが生まれる（CPS）</td><td className="border border-slate-200 px-3 py-2">2010年ごろから</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">レベルⅤ</td><td className="border border-slate-200 px-3 py-2">AIによる価値創造と、完全な自律化・自働化</td><td className="border border-slate-200 px-3 py-2">今後</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">経済産業省 産業構造審議会 商務流通情報分科会 情報経済小委員会「中間取りまとめ」（平成27年5月）4ページの記載を当サイトが表にしました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この整理では、ネットワーク化やクラウド化はCPSの前段に当たり、データを現実世界に戻すループができた段階で初めてCPSと呼んでいます。2015年時点の整理であるため、現在の状況がどの段階に当たるかについて、同省が改めて示した資料は本記事の調査では確認できませんでした。
          </p>
        </section>

        <section id="market" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">CPS/IoT市場の分野別推計（JEITA）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            JEITAは「注目分野に関する動向調査2017」で、CPS/IoT市場の世界需要額を、ネットワークにつながる電子機器（IoT機器）とソリューションサービスに分けて推計しました。推計は、供給側であるメーカーの視点に、需要側の10の利活用分野の視点を加えて行ったと説明されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">2016年</th><th className="border border-slate-200 px-3 py-2 text-right">2020年（推計）</th><th className="border border-slate-200 px-3 py-2 text-right">2030年（推計）</th><th className="border border-slate-200 px-3 py-2 text-right">2016年→2030年</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">IoT機器（世界）</td><td className="border border-slate-200 px-3 py-2 text-right">115.1兆円</td><td className="border border-slate-200 px-3 py-2 text-right">146.8兆円</td><td className="border border-slate-200 px-3 py-2 text-right">247.1兆円</td><td className="border border-slate-200 px-3 py-2 text-right">2.15倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ソリューションサービス（世界）</td><td className="border border-slate-200 px-3 py-2 text-right">78.9兆円</td><td className="border border-slate-200 px-3 py-2 text-right">100.4兆円</td><td className="border border-slate-200 px-3 py-2 text-right">157.3兆円</td><td className="border border-slate-200 px-3 py-2 text-right">1.99倍</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">世界合計</td><td className="border border-slate-200 px-3 py-2 text-right">194.0兆円</td><td className="border border-slate-200 px-3 py-2 text-right">247.3兆円</td><td className="border border-slate-200 px-3 py-2 text-right">404.4兆円</td><td className="border border-slate-200 px-3 py-2 text-right">2.08倍（年平均5.4%増）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">日本</td><td className="border border-slate-200 px-3 py-2 text-right">11.1兆円</td><td className="border border-slate-200 px-3 py-2 text-right">－</td><td className="border border-slate-200 px-3 py-2 text-right">19.7兆円</td><td className="border border-slate-200 px-3 py-2 text-right">1.77倍</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">JEITA「調査統計ガイドブック Executive Summary 2018-2019」9ページの図をもとに当サイトが作成。倍率は当サイトの計算です。「年平均5.4%増」はJEITAの表記で、当サイトが2016年と2030年の値から計算した年平均伸び率（14年間）も5.4%で一致しました。日本の2020年の値は同ページに記載がありません。</p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">利活用分野別の伸び率（当サイトの集計）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じページの「利活用分野別の需要額見通し（世界市場）」の図から10分野の値を読み取り、2016年から2030年までの年平均伸び率が高い順に並べ替えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分野</th><th className="border border-slate-200 px-3 py-2 text-right">2016年</th><th className="border border-slate-200 px-3 py-2 text-right">2030年（推計）</th><th className="border border-slate-200 px-3 py-2 text-right">倍率</th><th className="border border-slate-200 px-3 py-2 text-right">年平均伸び率</th><th className="border border-slate-200 px-3 py-2 text-right">2030年の構成比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">農業</td><td className="border border-slate-200 px-3 py-2 text-right">0.6兆円</td><td className="border border-slate-200 px-3 py-2 text-right">7.8兆円</td><td className="border border-slate-200 px-3 py-2 text-right">13.0倍</td><td className="border border-slate-200 px-3 py-2 text-right">20.1%</td><td className="border border-slate-200 px-3 py-2 text-right">1.9%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">医療・介護</td><td className="border border-slate-200 px-3 py-2 text-right">5.2兆円</td><td className="border border-slate-200 px-3 py-2 text-right">22.3兆円</td><td className="border border-slate-200 px-3 py-2 text-right">4.3倍</td><td className="border border-slate-200 px-3 py-2 text-right">11.0%</td><td className="border border-slate-200 px-3 py-2 text-right">5.5%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">流通・物流</td><td className="border border-slate-200 px-3 py-2 text-right">11.7兆円</td><td className="border border-slate-200 px-3 py-2 text-right">44.9兆円</td><td className="border border-slate-200 px-3 py-2 text-right">3.8倍</td><td className="border border-slate-200 px-3 py-2 text-right">10.1%</td><td className="border border-slate-200 px-3 py-2 text-right">11.1%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">その他産業</td><td className="border border-slate-200 px-3 py-2 text-right">35.6兆円</td><td className="border border-slate-200 px-3 py-2 text-right">79.8兆円</td><td className="border border-slate-200 px-3 py-2 text-right">2.2倍</td><td className="border border-slate-200 px-3 py-2 text-right">5.9%</td><td className="border border-slate-200 px-3 py-2 text-right">19.7%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">家庭・個人</td><td className="border border-slate-200 px-3 py-2 text-right">50.6兆円</td><td className="border border-slate-200 px-3 py-2 text-right">106.1兆円</td><td className="border border-slate-200 px-3 py-2 text-right">2.1倍</td><td className="border border-slate-200 px-3 py-2 text-right">5.4%</td><td className="border border-slate-200 px-3 py-2 text-right">26.2%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">製造（FA・自動車）</td><td className="border border-slate-200 px-3 py-2 text-right">21.5兆円</td><td className="border border-slate-200 px-3 py-2 text-right">44.0兆円</td><td className="border border-slate-200 px-3 py-2 text-right">2.0倍</td><td className="border border-slate-200 px-3 py-2 text-right">5.2%</td><td className="border border-slate-200 px-3 py-2 text-right">10.9%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">環境・エネルギー</td><td className="border border-slate-200 px-3 py-2 text-right">2.8兆円</td><td className="border border-slate-200 px-3 py-2 text-right">5.4兆円</td><td className="border border-slate-200 px-3 py-2 text-right">1.9倍</td><td className="border border-slate-200 px-3 py-2 text-right">4.8%</td><td className="border border-slate-200 px-3 py-2 text-right">1.3%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">金融</td><td className="border border-slate-200 px-3 py-2 text-right">19.3兆円</td><td className="border border-slate-200 px-3 py-2 text-right">29.9兆円</td><td className="border border-slate-200 px-3 py-2 text-right">1.5倍</td><td className="border border-slate-200 px-3 py-2 text-right">3.2%</td><td className="border border-slate-200 px-3 py-2 text-right">7.4%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">公共</td><td className="border border-slate-200 px-3 py-2 text-right">27.4兆円</td><td className="border border-slate-200 px-3 py-2 text-right">39.3兆円</td><td className="border border-slate-200 px-3 py-2 text-right">1.4倍</td><td className="border border-slate-200 px-3 py-2 text-right">2.6%</td><td className="border border-slate-200 px-3 py-2 text-right">9.7%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">放送・通信</td><td className="border border-slate-200 px-3 py-2 text-right">19.3兆円</td><td className="border border-slate-200 px-3 py-2 text-right">25.0兆円</td><td className="border border-slate-200 px-3 py-2 text-right">1.3倍</td><td className="border border-slate-200 px-3 py-2 text-right">1.9%</td><td className="border border-slate-200 px-3 py-2 text-right">6.2%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">JEITA「調査統計ガイドブック Executive Summary 2018-2019」9ページの図「CPS/IoT市場の利活用分野別の需要額見通し（世界市場）」の数値をもとに当サイトが集計しました。倍率・年平均伸び率（14年間）・構成比は、図に表示された小数第1位までの値から当サイトが計算したもので、JEITAの報告書本体の値とわずかに異なる可能性があります。10分野の合計は2030年が404.5兆円となり、図の合計404.4兆円との差は四捨五入によるものと考えられます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            伸び率が最も高いのは農業ですが、2030年でも構成比は2%に届きません。金額の増加幅で見ると、家庭・個人（55.5兆円増）、その他産業（44.2兆円増）、流通・物流（33.2兆円増）、製造（22.5兆円増）の順に大きくなります。医療・介護と流通・物流は、伸び率と増加額の両方で上位に入っています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらは2017年時点の推計であり、実績値ではありません。JEITAはその後も注目分野の調査を続けており、2022年版の需要見通しのデータ編は有償で頒布されています。当サイトでは最新版の数値を確認していないため、本記事では無償で公開されている2017年の推計を掲載しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、総務省の令和8年版情報通信白書では、企業のAI活用の事例として、ロート製薬が2025年12月に、工場や物流の状態をデジタル基盤上でリアルタイムに捉えるCPSと、富士通の複数のAIエージェントを組み合わせる技術の実証実験を始めると発表したことが紹介されています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NISTの文書がCPSの特徴として挙げる「ITとOTの組み合わせ」は、職種の面でも、データを扱うIT系のエンジニアと、機器や設備を扱う制御系のエンジニアの両方が関わることを意味します。NISTの3つのファセットに沿って、関わる業務を当サイトで整理すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">工程（NISTのファセット）</th><th className="border border-slate-200 px-3 py-2 text-left">主な業務の例</th><th className="border border-slate-200 px-3 py-2 text-left">関連する職種</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">概念化</td><td className="border border-slate-200 px-3 py-2">目的の設定、機能要件の定義、システム全体の構成の検討</td><td className="border border-slate-200 px-3 py-2">DX推進、システムアーキテクト、ITコンサルタント</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実現</td><td className="border border-slate-200 px-3 py-2">センサー・制御機器のソフトウェア開発、データ基盤の構築、シミュレーション、運用</td><td className="border border-slate-200 px-3 py-2">組み込みエンジニア、制御・プラントエンジニア、データエンジニア</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">保証</td><td className="border border-slate-200 px-3 py-2">要件・法令への適合の確認、安全性やセキュリティの検証</td><td className="border border-slate-200 px-3 py-2">品質保証、セキュリティエンジニア</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">工程の区分はNIST SP 1500-201 によります。業務の例と職種の対応は当サイトによる整理で、実際の分担は企業や案件によって異なります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜40代で転職を考える場合、これまでの経験がITとOTのどちら側にあるかによって、補うべき知識が変わります。業務システムやWebの開発経験がある方は、機器の制御や時間の制約といったOT側の考え方を、組み込みや設備の経験がある方は、クラウドやデータ分析といったIT側の技術を学ぶと、CPSに関わる業務で担当できる範囲が広がります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>機器側のソフトウェア開発に関わりたい場合：<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link></li>
            <li>工場や設備の設計・制御に関わりたい場合：<Link href="/knowledge/plant-engineer/" className="text-blue-600 hover:underline">プラントエンジニアとは</Link></li>
            <li>収集したデータの活用に関わりたい場合：<Link href="/knowledge/big-data/" className="text-blue-600 hover:underline">ビッグデータとは</Link>、<Link href="/knowledge/data-engineer/" className="text-blue-600 hover:underline">データエンジニアのキャリアパス</Link></li>
            <li>企業の変革の文脈で理解したい場合：<Link href="/knowledge/dx/" className="text-blue-600 hover:underline">DXとは</Link>、<Link href="/knowledge/society5/" className="text-blue-600 hover:underline">Society 5.0とは</Link></li>
            <li>製造業での経験を活かしたい場合：<Link href="/industry/manufacturing/" className="text-blue-600 hover:underline">製造業からIT転職</Link></li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票に「CPS」「IoT」「デジタルツイン」といった用語がある場合は、面談で、扱う機器やデータの種類、担当する工程、制御まで自社で行うのかを確認すると、業務内容を把握しやすくなります。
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
            <li>NIST「SP 1500-201 Framework for Cyber-Physical Systems: Volume 1, Overview」（2017年6月）：<a href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-201.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-201.pdf</a></li>
            <li>内閣府「Society 5.0」：<a href="https://www8.cao.go.jp/cstp/society5_0/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www8.cao.go.jp/cstp/society5_0/</a></li>
            <li>経済産業省「情報経済小委員会 中間取りまとめ報告書について」（2015年5月21日）：<a href="https://www.meti.go.jp/shingikai/sankoshin/shomu_ryutsu/joho_keizai/20150521_report.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/shingikai/sankoshin/shomu_ryutsu/joho_keizai/20150521_report.html</a></li>
            <li>経済産業省 産業構造審議会 商務流通情報分科会 情報経済小委員会「中間取りまとめ ～CPSによるデータ駆動型社会の到来を見据えた変革～」（平成27年5月）：<a href="https://www.meti.go.jp/shingikai/sankoshin/shomu_ryutsu/joho_keizai/pdf/report01_02_00.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.meti.go.jp/shingikai/sankoshin/shomu_ryutsu/joho_keizai/pdf/report01_02_00.pdf</a></li>
            <li>JEITA「調査統計ガイドブック Executive Summary 2018-2019」：<a href="https://www.jeita.or.jp/japanese/stat/pdf/executive_summary_2018_2019.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jeita.or.jp/japanese/stat/pdf/executive_summary_2018_2019.pdf</a></li>
            <li>JEITA「電子情報産業の世界生産見通し」（2017年12月）：<a href="https://www.jeita.or.jp/japanese/topics/2017/1219.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jeita.or.jp/japanese/topics/2017/1219.pdf</a></li>
            <li>JEITA「注目分野2022 世界需要見通しデータ編」：<a href="https://www.jeita.or.jp/japanese/public/pdf/878.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.jeita.or.jp/japanese/public/pdf/878.pdf</a></li>
            <li>総務省「平成30年版 情報通信白書」日米のICT人材の比較（コラム）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h30/html/nd114140.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h30/html/nd114140.html</a></li>
            <li>総務省「令和2年版 情報通信白書」データ主導型の「超スマート社会」への移行：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r02/html/nd141100.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r02/html/nd141100.html</a></li>
            <li>総務省「令和8年版 情報通信白書」調達：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121220.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121220.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IoTとは", href: "/knowledge/iot/" },
              { name: "Society 5.0とは", href: "/knowledge/society5/" },
              { name: "組み込みエンジニアの仕事内容", href: "/knowledge/embedded-engineer/" },
              { name: "プラントエンジニアとは", href: "/knowledge/plant-engineer/" },
              { name: "ビッグデータとは", href: "/knowledge/big-data/" },
              { name: "DXとは", href: "/knowledge/dx/" },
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
