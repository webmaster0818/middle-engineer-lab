import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Webデザイナーの志望動機の書き方｜厚生労働省 job tag のスキル項目で経験を棚卸しする方法と作成例【2026年】";
const DESCRIPTION =
  "Webデザイナー職へ転職する際の志望動機を、厚生労働省 job tag のスキル・タスクの数値で整理しました。スキル項目と前職の経験の対応表（当サイト作成）、有効求人倍率0.11倍などの求人統計、前職別の作成例3件を掲載しています。";
const URL = "/knowledge/web-designer-motivation/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "jobtag", label: "job tag で見るWebデザイナーの仕事とスキル" },
  { id: "market", label: "求人の状況：志望動機が比較されやすい理由" },
  { id: "mapping", label: "スキル項目と志望動機の材料の対応表（当サイト作成）" },
  { id: "background", label: "前職別に強調する材料と補う材料" },
  { id: "points", label: "Webデザイナー職の志望動機で押さえる3点" },
  { id: "samples", label: "当サイトの作成例（前職別の3例）" },
  { id: "proof", label: "志望動機を裏付ける材料：ポートフォリオと技能検定" },
  { id: "ng", label: "避けたい書き方" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Webデザイナーの志望動機では何を書けばよいですか？",
    a: "当サイトでは、①応募先のWebサイト制作で取り組みたいこと、②それに使える前職の経験、③入社後に担当したい工程の3点を書くことをおすすめしています。厚生労働省の職業情報提供サイト（job tag）では、Webデザイナーのスキルのうち数値が高いのは文章力（4.3）、傾聴力（4.2）、読解力（4.0）、説明力（3.9）で、プログラミング（2.8）を上回っています。デザインの経験に加え、依頼者の要望を聞き取り、言葉で説明した経験を書くと、仕事内容と結びついた志望動機になります。",
  },
  {
    q: "未経験からWebデザイナーを志望する場合、志望動機で何を示せばよいですか？",
    a: "前職で依頼者や顧客の要望を聞き取った経験、文章や資料を作った経験など、job tag のスキル項目に当たる経験を具体的に示し、デザインやHTML・CSSについては学習の成果物（ポートフォリオ）で補う形が目安です。job tag では、入職前の実務経験を「特に必要ない」と回答した割合が39.6％でした。一方で、令和7年度のハローワークの有効求人倍率は0.11倍と低いため、学習の成果を作品で示すことが重要になります。",
  },
  {
    q: "Webデザイナーの求人倍率はどのくらいですか？",
    a: "job tag に掲載されているハローワーク求人統計では、Webデザイナー（Web制作会社）の有効求人倍率は令和7年度の全国で0.11倍です。同じ年度の全職業の有効求人倍率（年度平均）は1.20倍でした。ハローワークを通じた求人と求職者の数から算出した値で、転職サイトや人材紹介会社の求人は含みません。",
  },
  {
    q: "志望動機でウェブデザイン技能検定に触れたほうがよいですか？",
    a: "必須ではありませんが、学んだ範囲を客観的に示す材料になります。ウェブデザイン技能検定は職業能力開発促進法にもとづく国家検定で、job tag でもWebデザイナーの関連資格として挙げられています。3級は「ウェブの作成や運営に関する業務に従事している者及び従事しようとしている者」が受検できるため、実務経験がない段階でも受検できます。",
  },
  {
    q: "Web制作会社と事業会社のWeb担当では、志望動機の書き方は変わりますか？",
    a: "書き方の順序は同じですが、①で触れる材料が変わります。Web制作会社では公開されている制作実績や得意とする業種、事業会社では自社サイトやサービスの目的を確認して書くことが目安です。job tag では、勤務先としてWebサイトの制作会社と一般企業などのWebサイト関連部門が挙げられており、小さなサイトでは一人ですべてを担当し、大規模なサイトでは分業して制作するとされています。応募先でどの工程を担当するかを求人票で確認し、③に反映してください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// job tag「Webデザイナー（Web制作会社）」タスク（Wayback 2026年11月20日保存版で確認）
const taskRows: { no: string; task: string; rate: string; imp: string }[] = [
  { no: "1", task: "依頼主と打ち合わせを行い、目的、内容、予算、納品期日などを確認する", rate: "88.0％", imp: "3.6" },
  { no: "2", task: "共同作業するスタッフと協議し、アイディアをまとめる", rate: "60.0％", imp: "3.3" },
  { no: "3", task: "制作するWebサイトのコンセプト（方向性）を決める", rate: "90.0％", imp: "3.5" },
  { no: "4", task: "画面のデザインやレイアウト、提供する機能などの仮案を作成する", rate: "90.0％", imp: "3.5" },
  { no: "5", task: "作成した仮案を依頼主に見せ、了承を得る", rate: "94.0％", imp: "3.7" },
  { no: "6", task: "各ページに用いる素材（写真、イラスト、アイコン、ロゴ等）を自分で作成・加工する", rate: "94.0％", imp: "3.1" },
  { no: "7", task: "カメラマンやイラストレーター、デザイナー等に素材の制作を依頼または指示する", rate: "62.0％", imp: "3.2" },
  { no: "8", task: "Webサイトに掲載する情報に関して、電話やメール、訪問等により取材を行う", rate: "68.0％", imp: "3.3" },
  { no: "9", task: "Webサイトに掲載する情報（文書、図表等）を作成する", rate: "92.0％", imp: "3.4" },
  { no: "10", task: "Webサイトに掲載する情報（文書、図表等）の修正、変更等をする", rate: "92.0％", imp: "3.3" },
  { no: "11", task: "htmlやCSSなどのプログラミング言語を用いて、Webサイトを制作する", rate: "80.0％", imp: "3.6" },
  { no: "12", task: "CMS（コンテンツマネジメントシステム）などを使用したWebサイト制作を行う", rate: "82.0％", imp: "3.1" },
  { no: "13", task: "Webサイトの制作を外注先に依頼する", rate: "44.0％", imp: "2.6" },
  { no: "14", task: "動作確認を行い、必要な修正を行う", rate: "86.0％", imp: "3.7" },
  { no: "15", task: "Webサイトを公開し、必要に応じてアフターフォローやメンテナンスを行う", rate: "88.0％", imp: "3.2" },
  { no: "16", task: "既に運用しているWebサイトのページやデザインを修正・変更する", rate: "90.0％", imp: "3.2" },
];

// job tag スキル39項目のうち上位12項目（当サイトで数値順に並べ替え）
const skillRows: { rank: string; name: string; value: string }[] = [
  { rank: "1", name: "文章力", value: "4.3" },
  { rank: "2", name: "傾聴力", value: "4.2" },
  { rank: "3", name: "読解力", value: "4.0" },
  { rank: "4", name: "説明力", value: "3.9" },
  { rank: "5", name: "新しい情報の応用力", value: "3.3" },
  { rank: "6", name: "クオリティチェック", value: "3.2" },
  { rank: "7", name: "他者の反応の理解", value: "3.1" },
  { rank: "7", name: "他者との調整", value: "3.1" },
  { rank: "9", name: "要件分析（仕様作成）", value: "3.0" },
  { rank: "9", name: "カスタマイズと開発", value: "3.0" },
  { rank: "9", name: "道具、機器、設備の選択", value: "3.0" },
  { rank: "12", name: "時間管理", value: "2.9" },
];

// 求人統計の比較（job tag ハローワーク求人統計データ・令和7年度、全職業は一般職業紹介状況）
const marketRows: { name: string; ratio: string; offer: string; annual: string }[] = [
  { name: "Webデザイナー（Web制作会社）", ratio: "0.11倍", offer: "28.2万円", annual: "539.6万円" },
  { name: "参考：システムエンジニア（受託開発）", ratio: "2.54倍", offer: "36.4万円", annual: "578.5万円" },
  { name: "参考：全職業（令和7年度平均）", ratio: "1.20倍", offer: "－", annual: "－" },
];

// 当サイト作成：job tag のスキル項目・タスクと志望動機の材料の対応
const mappingRows: { skill: string; task: string; material: string; write: string }[] = [
  {
    skill: "傾聴力（4.2）・要件分析（仕様作成）（3.0）",
    task: "1 依頼主との打ち合わせ（88.0％）",
    material: "顧客・社内の依頼者から要望を聞き取り、目的や条件を整理した経験（営業、販売、窓口、社内からの制作依頼の受付など）",
    write: "誰から、どのような要望を聞き、何を決めたかを1文で書く。応募先の制作実績に近い業種であれば、その業種名も添える",
  },
  {
    skill: "説明力（3.9）・他者の反応の理解（3.1）",
    task: "5 仮案を依頼主に見せ、了承を得る（94.0％）",
    material: "提案資料やデザイン案を相手に説明し、意見を受けて修正した経験",
    write: "説明した相手と、修正して合意に至った経緯を書く。デザインの意図を言葉で伝えられることを示す",
  },
  {
    skill: "文章力（4.3）・読解力（4.0）",
    task: "9・10 掲載する情報の作成・修正（各92.0％）、8 取材（68.0％）",
    material: "Webページ・パンフレット・社内報・マニュアルなどの文章を書いた経験、資料を読み込んで要約した経験",
    write: "書いた文書の種類と、読み手に合わせて工夫した点を書く。Webデザイナーが掲載情報の作成も担う職業であることと結びつける",
  },
  {
    skill: "カスタマイズと開発（3.0）・道具、機器、設備の選択（3.0）",
    task: "4 仮案の作成（90.0％）、6 素材の作成・加工（94.0％）、11 HTML・CSSでの制作（80.0％）、12 CMSでの制作（82.0％）",
    material: "デザインツール・画像編集ソフト・HTML・CSS・CMSを使った制作物（業務または学習）",
    write: "使ったツールと作ったものを具体的に書き、ポートフォリオの該当作品を示す。学習中の場合は学習の範囲と期間を正確に書く",
  },
  {
    skill: "クオリティチェック（3.2）",
    task: "14 動作確認と修正（86.0％）",
    material: "成果物の誤り・表示崩れ・抜け漏れを点検した経験、チェックリストを作って品質を保った経験",
    write: "何を基準に、どのように確認したかを書く。複数のブラウザ・端末での表示確認の経験があれば具体的に書く",
  },
  {
    skill: "新しい情報の応用力（3.3）",
    task: "16 運用中のサイトの修正・変更（90.0％）",
    material: "新しいツールや技術を学んで業務に取り入れた経験",
    write: "学んだ内容と、それを業務や制作物にどう使ったかを書く。応募先が使っているツールや技術と重なれば、その点を書く",
  },
  {
    skill: "他者との調整（3.1）・時間管理（2.9）",
    task: "2 スタッフとの協議（60.0％）、7 素材の制作の依頼・指示（62.0％）",
    material: "納期のある仕事で関係者と分担し、進行を調整した経験",
    write: "関わった人数や職種、守った納期を書く。写真家・コピーライター・プログラマーなどと分業する職場では特に関係する",
  },
];

// 当サイト作成：job tag「就業するには？」に挙げられた前職ごとの材料
const backgroundRows: { prev: string; strong: string; add: string }[] = [
  {
    prev: "DTPデザイナー・グラフィックデザイナーなど（印刷物のデザイン）",
    strong: "素材の作成・加工、レイアウト、仮案の作成と依頼主への説明",
    add: "HTML・CSS・CMSでの制作、ブラウザでの動作確認、画面サイズの違いへの対応。Web上で公開した作品で示す",
  },
  {
    prev: "プログラマー・コーダーなど（IT業界の技術職）",
    strong: "HTML・CSSでの制作、動作確認と修正、新しい技術の習得",
    add: "画面のデザインと素材の作成、依頼主の要望の聞き取りと説明。デザインの意図を説明できる作品で示す",
  },
  {
    prev: "広告業界の営業・企画、販売・接客など",
    strong: "依頼主との打ち合わせ、要望の聞き取り、説明と調整、掲載情報（文章）の作成",
    add: "デザインツールでの仮案の作成、HTML・CSSでの制作。学習の範囲を作品と技能検定などで示す",
  },
];

export default function WebDesignerMotivationPage() {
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
          { name: "Webデザイナーの志望動機" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Webデザイナーの志望動機の書き方｜厚生労働省 job tag のスキル項目で経験を棚卸しする方法と作成例
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日（job tag は2026年11月20日の保存版で確認）</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Webデザイナーの志望動機の書き方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              Webデザイナー職の志望動機は、①応募先のWebサイト制作で取り組みたいこと、②それに使える前職の経験、③入社後に担当したい工程の順に書くことが目安です。②では、デザインの経験だけでなく、依頼者の要望を聞き取り、文章や言葉で説明した経験を挙げると、Webデザイナーの実際の仕事と結びついた内容になります。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・厚生労働省 job tag のWebデザイナーのスキル39項目のうち、数値の上位4項目は文章力（4.3）・傾聴力（4.2）・読解力（4.0）・説明力（3.9）で、プログラミング（2.8）より高い値です（当サイトで並べ替え）</li>
              <li>・job tag のタスクでは、「仮案を依頼主に見せ、了承を得る」「素材を自分で作成・加工する」の実施率が94.0％で最も高くなっています</li>
              <li>・令和7年度のハローワークの有効求人倍率は0.11倍（全国）で、全職業平均の1.20倍を大きく下回ります。応募者どうしで比較されやすいため、経験を仕事内容に対応させて具体的に書くことが重要です</li>
              <li>・job tag は中途採用の例として、DTPデザイナーやプログラマーのほか、IT業界・広告業界からの転職者を挙げています。前職別の材料の整理と作成例を本記事に掲載しています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、Webデザイナー職へ転職するときの志望動機に絞って、厚生労働省の職業情報提供サイト（job tag）に掲載されている「Webデザイナー（Web制作会社）」のタスク・スキル・求人統計の数値をもとに、志望動機の材料の集め方と書き方をご説明します。job tag のスキル項目と前職の経験を対応させた表は、当サイトが作成したものです。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          Webデザイナーという職業の定義や仕事の工程、年収、検定の合格率は<Link href="/knowledge/web-designer/" className="text-blue-600 hover:underline">Webデザイナーとは</Link>で、職種を問わない志望動機の組み立て方は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "厚生労働省 職業情報提供サイト（job tag）「Webデザイナー（Web制作会社）」「システムエンジニア（受託開発）」（Internet Archive の保存版で確認）",
            "厚生労働省「一般職業紹介状況（令和8年3月分及び令和7年度分）」",
            "インターネットスキル認定普及協会「ウェブデザイン技能検定 受検資格」",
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

        <section id="jobtag" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">job tag で見るWebデザイナーの仕事とスキル</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            job tag は、厚生労働省が運営する職業情報のサイトで、職業ごとに仕事の内容、タスク（職業に含まれるこまかな仕事）、スキル・知識の数値、求人統計などを掲載しています。「Webデザイナー（Web制作会社）」のページでは、仕事の中心をデザインとしたうえで、依頼者の要望を聞いてサイトの目的を明確にし、コンセプトを決め、画面のデザインやレイアウトを決めてから、動作確認を経て公開するまでの流れが説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、job tag は2026年12月14日に当サイトの環境から閲覧できなかった（アクセス制限による）ため、本記事の job tag の数値は、Internet Archive が2026年11月20日に保存したページで確認しています。保存版のページに表示されている統計の対象年度（令和7年度・令和7年賃金構造基本統計調査）は、本記事の記載と同じです。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">タスクの実施率と重要度</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            job tag では、Webデザイナーのタスクとして16項目が挙げられ、それぞれに実施率と重要度（1〜5点）が示されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>実施順</th>
                  <th className={th}>タスク</th>
                  <th className={`${th} text-right`}>実施率</th>
                  <th className={`${th} text-right`}>重要度</th>
                </tr>
              </thead>
              <tbody>
                {taskRows.map((r) => (
                  <tr key={r.no}>
                    <td className={td}>{r.no}</td>
                    <td className={td}>{r.task}</td>
                    <td className={`${td} text-right`}>{r.rate}</td>
                    <td className={`${td} text-right`}>{r.imp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省 職業情報提供サイト（job tag）「Webデザイナー（Web制作会社）」タスク（Internet Archive 2026年11月20日保存版、2026年12月14日確認）。7・8のタスク名は、括弧内の例示を省略しています。job tag の注記のとおり、実施順は必ずしもこの順番どおりに実施されることを示すものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            実施率が90％以上のタスクは16項目中7項目で、依頼主への仮案の提示（94.0％）、素材の作成・加工（94.0％）、掲載する情報の作成・修正（各92.0％）が含まれます（当サイトで集計）。重要度が最も高いのは、「仮案を依頼主に見せ、了承を得る」と「動作確認を行い、必要な修正を行う」の3.7でした。デザインを作るだけでなく、依頼主に説明して合意を得ること、掲載する文章を作ること、公開前に確認することが、仕事の大きな部分を占めていることが分かります。
          </p>

          <h3 className="font-bold text-slate-800 mb-2">スキルの数値（上位12項目）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            job tag の「しごと能力プロフィール」には、39項目のスキルについて、その職業でどの程度必要かを職業間で比較できる数値が掲載されています。当サイトで数値の高い順に並べ替えた上位12項目は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>順位（当サイト集計）</th>
                  <th className={th}>スキル</th>
                  <th className={`${th} text-right`}>数値</th>
                </tr>
              </thead>
              <tbody>
                {skillRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.rank}</td>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} text-right`}>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：同上「しごと能力プロフィール」スキル。保存版のページに表示された39項目の数値を、当サイトで数値の高い順に並べ替えました（同じ数値は同順位）。プログラミングは2.8で、継続的観察と評価・設置と設定と並んで13位です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            上位4項目は、いずれも言葉で理解し、伝える力に関するものです。知識の数値でも、「コミュニケーションとメディア」（2.5）と「日本語の語彙・文法」（2.4）が上位2項目で、「芸術」（2.0）や「コンピュータと電子工学」（1.8）を上回っていました。job tag は「就業するには？」の中で、Webサイトのデザインでは何よりも表現力が求められ、伝えたいことをインターネットの特徴を生かして表現する技術も必要であると説明しています。志望動機でも、デザインの技術とあわせて、相手の要望を理解し、伝える経験を示すことが、この職業の実態に沿った書き方になります。
          </p>
        </section>

        <section id="market" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">求人の状況：志望動機が比較されやすい理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            job tag に掲載されているハローワーク求人統計データ（令和7年度・全国）と、厚生労働省の一般職業紹介状況を並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職業</th>
                  <th className={`${th} text-right`}>有効求人倍率（令和7年度）</th>
                  <th className={`${th} text-right`}>求人賃金（月額・令和7年度）</th>
                  <th className={`${th} text-right`}>賃金（年収・令和7年賃金構造基本統計調査）</th>
                </tr>
              </thead>
              <tbody>
                {marketRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={`${td} text-right`}>{r.ratio}</td>
                    <td className={`${td} text-right`}>{r.offer}</td>
                    <td className={`${td} text-right`}>{r.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：job tag「Webデザイナー（Web制作会社）」（Internet Archive 2026年11月20日保存版）・「システムエンジニア（受託開発）」（同2026年11月21日保存版）のハローワーク求人統計データ・就業者統計データ、厚生労働省「一般職業紹介状況（令和8年3月分及び令和7年度分）」の令和7年度平均（いずれも2026年12月14日確認）。job tag の値は、その職業が属する職業分類（Webデザイナーは「ウェブデザイナー」、システムエンジニア（受託開発）は「ソフトウェア開発技術者（WEB・オープン系）」）の統計で、その職業だけの値ではありません。賃金（年収）は、Web以外のデザイナーも含む区分の値です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            有効求人倍率0.11倍は、有効求職者1人当たりの有効求人数が0.11件であることを示します。当サイトで逆数を計算すると、求人1件当たりの有効求職者は約9人です（倍率の端数処理を考慮すると約8.7〜9.5人）。全職業の1.20倍や、システムエンジニア（受託開発）の2.54倍と比べると、ハローワークを通じた求人では応募先を探す側の人数が多い職業といえます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            これらはハローワークで扱った求人・求職の数から算出した値で、転職サイトや人材紹介会社を通じた求人は含みません。そのため、Webデザイナーの採用市場全体の倍率を示すものではない点にご注意ください。ただし、応募者どうしで書類が比較されやすい状況であることは読み取れるため、「デザインが好き」といった誰にでも書ける動機ではなく、応募先の仕事内容と自分の経験を具体的に対応させた志望動機が重要になります。また job tag は「労働条件の特徴」の中で、Webサイトを簡単に作成できるツールの普及や、生成AIを利用したWebデザインとの競争により、高いクオリティで顧客のニーズに合ったWebサイトをデザインすることがより一層求められていると説明しています。
          </p>
        </section>

        <section id="mapping" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">スキル項目と志望動機の材料の対応表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            job tag のスキルの上位項目と、それが使われるタスクを組み合わせ、前職のどのような経験が志望動機の材料になるかを当サイトで整理しました。経験の棚卸しをするときは、左の列から順に、自分に当てはまる経験があるかを確認してください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>job tag のスキル（数値）</th>
                  <th className={th}>関係するタスク（実施率）</th>
                  <th className={th}>材料になる前職の経験</th>
                  <th className={th}>志望動機での書き方</th>
                </tr>
              </thead>
              <tbody>
                {mappingRows.map((r) => (
                  <tr key={r.skill}>
                    <td className={td}>{r.skill}</td>
                    <td className={td}>{r.task}</td>
                    <td className={td}>{r.material}</td>
                    <td className={td}>{r.write}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月14日）。左の2列の項目名と数値は job tag「Webデザイナー（Web制作会社）」の記載によります。スキルとタスクの組み合わせ、右の2列は当サイトによる整理で、job tag が示した対応関係ではありません。タスク番号は前の節の表の実施順です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            表の7行のうち、カスタマイズと開発の行を除く6行は、デザイン以外の職種でも経験できる内容です。異業種から応募する場合でも、これらの行で具体的な経験を挙げ、デザインツールやHTML・CSSの行は学習の成果物で補う構成にできます。経験を書き出す手順は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>で、自己PRとの書き分けは<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方</Link>でご説明しています。
          </p>
        </section>

        <section id="background" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">前職別に強調する材料と補う材料</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            job tag の「就業するには？」は、中途採用の場合、DTPデザイナーやプログラマーなど関連する職種以外にも、IT業界や広告業界などからの転職者がいると説明しています。この記載をもとに、前職ごとに、前の節の対応表のどの材料を強調し、どの材料を補うとよいかを整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>前職</th>
                  <th className={th}>強調しやすい材料（対応表の項目）</th>
                  <th className={th}>補う材料と示し方</th>
                </tr>
              </thead>
              <tbody>
                {backgroundRows.map((r) => (
                  <tr key={r.prev}>
                    <td className={td}>{r.prev}</td>
                    <td className={td}>{r.strong}</td>
                    <td className={td}>{r.add}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">前職の区分は job tag「就業するには？」の記載によります。各列の内容は当サイトによる整理です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            job tag では、入職前の実務経験を「特に必要ない」と回答した割合が39.6％、入職後に一般的な就業者と同じように働けるまでの期間を1年以下と回答した割合が合計50.9％でした（「必要でない」7.5％、「1ヶ月以下」1.9％、「1ヶ月超～6ヶ月以下」24.5％、「6ヶ月超～1年以下」17.0％を当サイトで合計）。また、制作会社に就職して写真や画像加工など素材作りから始め、経験を積んで徐々にページ全体のデザインを行うようになると説明されています。未経験から応募する場合は、③の「入社後に担当したい工程」に、素材の作成・加工など最初に担当する可能性が高い工程を含めると、応募先の育成の流れと合った内容になります。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Webデザイナー職の志望動機で押さえる3点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            志望動機の基本の組み立て（応募先で取り組みたいこと・活かせる経験・入社後の役割・将来の方向）は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>と同じです。ここでは、Webデザイナー職に応募する場合に特に確認したい点を3つに絞ってご説明します。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2">
            <li><strong>応募先のWebサイトと制作実績を見て書きます。</strong>Webデザイナーの成果物は公開されていることが多いため、Web制作会社であれば制作実績のページ、事業会社であれば自社サイトやサービスのページを確認し、どの点に関心を持ったかを書きます。job tag によると、Webサイトは広報、広告宣伝やマーケティング、商品販売など様々な目的で活用されているため、応募先のサイトが何を目的としているかに触れると具体的になります。</li>
            <li><strong>担当する工程を求人票で確認し、③に反映します。</strong>job tag は、小さなサイトでは一人ですべてをこなすこともある一方、数百ページに及ぶサイトではページのデザイン、画像の作成、進行管理などを分業すると説明しています。求人票でコーディングやCMSでの更新を含むかを確認し、担当したい工程を書きます。求人票の読み方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>をご覧ください。</li>
            <li><strong>デザイン以外の経験を言葉にします。</strong>前の節までのとおり、job tag の数値では、文章力・傾聴力・読解力・説明力がプログラミングより高い値です。依頼者の要望を聞き取った経験、デザインの意図を説明した経験、掲載する文章を作った経験を、②の「活かせる経験」に1つ以上入れます。</li>
          </ol>
        </section>

        <section id="samples" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイトの作成例（前職別の3例）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            前の節までの対応表と3点の使い方を示すため、当サイトで作成した例文です。特定の人物の実例ではなく、経験の内容は説明のための設定です。応募先は「A社」とし、①〜③は冒頭でご説明した要素を示します。そのまま使わず、ご自身の経験と応募先の情報に置き換えてご利用ください。
          </p>

          <div className="border border-slate-200 rounded-lg p-5 bg-slate-50 mb-4">
            <p className="text-xs text-slate-500 mb-2">当サイトの作成例1：印刷物のDTPデザインの経験があり、Web制作会社に応募する場合</p>
            <p className="text-sm text-slate-700 leading-7">
              <span className="font-bold">①</span>貴社の制作実績で、地域の企業の採用サイトを、印刷物の会社案内と表現をそろえて制作されている事例を拝見し、紙とWebの両方で一貫した表現をつくる仕事に携わりたいと考え、応募いたしました。
              <span className="font-bold">②</span>現職では会社案内やパンフレットのDTPデザインを担当し、依頼主との打ち合わせで目的を確認したうえでレイアウト案を作成し、意図を説明して修正を重ねてきました。Web制作については、HTML・CSSを学習し、レスポンシブ対応のページを制作してポートフォリオにまとめています。
              <span className="font-bold">③</span>入社後は、素材の作成・加工とページのデザインを担当し、印刷物で培った依頼主への説明と修正の経験を、仮案の提示から公開までの工程で活かしたいと考えております。
            </p>
          </div>

          <div className="border border-slate-200 rounded-lg p-5 bg-slate-50 mb-4">
            <p className="text-xs text-slate-500 mb-2">当サイトの作成例2：Webサイトのコーディングの経験があり、事業会社のWeb担当に応募する場合</p>
            <p className="text-sm text-slate-700 leading-7">
              <span className="font-bold">①</span>貴社の自社サイトが、商品の比較と購入までを1つの流れで案内する構成になっている点に関心を持ち、自社サービスのサイトを継続して改善する立場で、デザインから携わりたいと考え、応募いたしました。
              <span className="font-bold">②</span>現職では、HTML・CSSとCMSを用いたWebサイトの制作を担当し、公開前に複数のブラウザと端末で表示を確認して修正する工程を担ってきました。デザインについては、デザイナーの意図を確認しながら実装してきた経験に加え、デザインツールで画面案を作成した作品をポートフォリオにまとめています。
              <span className="font-bold">③</span>入社後は、表示確認と修正の経験を活かして既存ページの改善を担当し、画面のデザインと実装の両方を見通した提案ができるよう取り組みたいと考えております。
            </p>
          </div>

          <div className="border border-slate-200 rounded-lg p-5 bg-slate-50">
            <p className="text-xs text-slate-500 mb-2">当サイトの作成例3：広告会社の営業の経験があり、Web制作会社に応募する場合</p>
            <p className="text-sm text-slate-700 leading-7">
              <span className="font-bold">①</span>貴社が、企業の広報サイトについて、打ち合わせからデザイン・公開後の更新までを一貫して担当されていることを拝見し、依頼主の目的を形にする工程に、デザインの担当として携わりたいと考え、応募いたしました。
              <span className="font-bold">②</span>現職では広告の営業として、依頼主から目的・予算・納期を聞き取り、制作担当者に要望を整理して伝える役割を担ってきました。デザインについては、公的職業訓練でデザインツールとHTML・CSSを学び、ウェブデザイン技能検定3級を取得し、訓練中に制作したサイトをポートフォリオにまとめています。
              <span className="font-bold">③</span>入社後は、素材の作成・加工から担当し、要望の聞き取りと掲載する文章の整理の経験を活かして、依頼主に説明しやすい仮案づくりに取り組みたいと考えております。
            </p>
          </div>

          <p className="text-slate-600 leading-relaxed mt-4">
            3例とも、②でデザインに関する経験（または学習の成果）と、デザイン以外の経験（説明・聞き取り・確認）を1つずつ挙げています。作成例3の技能検定や公的職業訓練は、実際に取得・修了した場合にのみ記載してください。学習中であれば「学習しています」「受検を予定しています」と正確に書き、実績を誇張しないことが大切です。
          </p>
        </section>

        <section id="proof" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">志望動機を裏付ける材料：ポートフォリオと技能検定</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            job tag は、Webデザイナーを、利用者に支持されるサイトを作ることができるかという個人のスキルが問われる職業と説明しています。志望動機で書いた経験やスキルは、作品と資格で裏付けられると説得力が増します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>ポートフォリオ</strong>：志望動機の②で挙げた経験に対応する作品を入れます。作品ごとに、目的、担当した範囲、使ったツール、制作期間を添えると、対応表の「書き方」の列と一致した説明になります。成果物を選ぶときの考え方は、エンジニア向けの内容ですが<Link href="/knowledge/portfolio/" className="text-blue-600 hover:underline">ポートフォリオの見せ方</Link>も参考になります。</li>
            <li><strong>ウェブデザイン技能検定</strong>：job tag でもWebデザイナーの関連資格として「ウェブデザイン技能士」が挙げられています。実施団体の受検資格では、3級は「ウェブの作成や運営に関する業務に従事している者及び従事しようとしている者」とされており、異業種から転職を目指す段階でも受検できます（2026年12月14日確認）。合格率と出題範囲は<Link href="/knowledge/web-designer/" className="text-blue-600 hover:underline">Webデザイナーとは</Link>に掲載しています。</li>
            <li><strong>ツールの経験</strong>：job tag は、よく使う道具として、デザイン作成ソフト（Illustrator、Clip Studio、Figma等）、画像等編集ソフト（Photoshop、GIMP等）、Web画面作成のソフトウェア（HTML、CSSを含む）を挙げています。応募先の求人票に記載されたツールと重なるものを書きます。Photoshopの工程での役割は<Link href="/knowledge/photoshop-web/" className="text-blue-600 hover:underline">PhotoshopとWebデザイン</Link>でご説明しています。</li>
          </ul>
        </section>

        <section id="ng" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">避けたい書き方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>避けたい書き方</th>
                  <th className={th}>理由</th>
                  <th className={th}>書き換えの方向</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>「デザインが好きだから」「ものづくりがしたいから」だけで終わる</td>
                  <td className={td}>応募先を問わず書ける内容で、他の応募者と区別されにくいためです</td>
                  <td className={td}>好きになった経緯を、応募先の制作実績やサイトのどこに関心を持ったかにつなげます</td>
                </tr>
                <tr>
                  <td className={td}>見た目のデザインの話だけを書く</td>
                  <td className={td}>job tag では、依頼主への仮案の提示（実施率94.0％）や掲載情報の作成（92.0％）も主要なタスクで、文章力・傾聴力などのスキルの数値が高いためです</td>
                  <td className={td}>要望の聞き取りや説明の経験を②に加えます</td>
                </tr>
                <tr>
                  <td className={td}>「未経験ですが、一から学ばせてください」と学ぶ姿勢だけを書く</td>
                  <td className={td}>入社後にどの工程で貢献するかが伝わらないためです</td>
                  <td className={td}>学習の成果物と、最初に担当したい工程（素材の作成・加工など）を書きます</td>
                </tr>
                <tr>
                  <td className={td}>応募先の求人票にないツールや工程を中心に書く</td>
                  <td className={td}>応募先の仕事内容と結びつかないためです</td>
                  <td className={td}>求人票の仕事内容・必須要件と重なる経験を優先して書きます</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">避けたい書き方と書き換えの方向は当サイトによる整理です。実施率は job tag の記載によります。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>職業の定義・仕事の工程・年収・検定の合格率：<Link href="/knowledge/web-designer/" className="text-blue-600 hover:underline">Webデザイナーとは</Link></li>
            <li>職種を問わない志望動機の組み立て：<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link></li>
            <li>成果物の見せ方（エンジニア向け）：<Link href="/knowledge/portfolio/" className="text-blue-600 hover:underline">ポートフォリオの見せ方</Link></li>
            <li>経験の書き出し：<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link></li>
            <li>デザインからコードを書く職種への転職：<Link href="/career/designer-to-frontend/" className="text-blue-600 hover:underline">Webデザイナーからフロントエンドエンジニアへの転職</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省 職業情報提供サイト（job tag）「Webデザイナー（Web制作会社）」：<a href="https://shigoto.mhlw.go.jp/User/Occupation/Detail/326" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://shigoto.mhlw.go.jp/User/Occupation/Detail/326</a>（2026年12月14日はアクセス制限により閲覧できなかったため、Internet Archive の保存版で確認：<a href="https://web.archive.org/web/20261120090033/https://shigoto.mhlw.go.jp/User/Occupation/Detail/326" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20261120090033/https://shigoto.mhlw.go.jp/User/Occupation/Detail/326</a>）</li>
            <li>厚生労働省 職業情報提供サイト（job tag）「システムエンジニア（受託開発）」：<a href="https://shigoto.mhlw.go.jp/User/Occupation/Detail/312" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://shigoto.mhlw.go.jp/User/Occupation/Detail/312</a>（Internet Archive 2026年11月21日保存版で確認：<a href="https://web.archive.org/web/20261121191646/https://shigoto.mhlw.go.jp/User/Occupation/Detail/312" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20261121191646/https://shigoto.mhlw.go.jp/User/Occupation/Detail/312</a>）</li>
            <li>厚生労働省「一般職業紹介状況（令和8年3月分及び令和7年度分）について」：<a href="https://www.mhlw.go.jp/stf/newpage_72811.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/newpage_72811.html</a></li>
            <li>インターネットスキル認定普及協会「ウェブデザイン技能検定 受検資格」：<a href="https://www.webdesign.gr.jp/summery/conditions/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.webdesign.gr.jp/summery/conditions/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Webデザイナーとは｜仕事内容・なるには・国家検定の合格率", href: "/knowledge/web-designer/" },
              { name: "志望動機の作り方｜企業が転職者を採用する理由と組み立ての手順", href: "/knowledge/motivation-letter/" },
              { name: "職務経歴書の書き方", href: "/knowledge/resume/" },
              { name: "Webデザイナーからフロントエンドエンジニアへの転職", href: "/career/designer-to-frontend/" },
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
