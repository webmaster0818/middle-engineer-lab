import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AIのデメリットとは｜9つのリスクと対策、個人・企業・自治体の懸念を比較【2026年】";
const DESCRIPTION =
  "AIの主なデメリットを、誤情報・情報漏えい・著作権・依存・雇用への影響など9つに分け、何が起きるか、公的な根拠、対策を表に整理しました。公的調査5件をもとに、個人・企業・自治体の懸念の順位も比較しています。";
const URL = "/knowledge/ai-disadvantages/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "AIの9つのデメリットと対策の一覧" },
  { id: "survey", label: "個人・企業・自治体の懸念の順位を比較" },
  { id: "detail", label: "特に注意したいデメリットの詳細" },
  { id: "society", label: "雇用と電力消費への影響" },
  { id: "measures", label: "個人と会社でできる対策" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const risks = [
  {
    name: "誤った回答",
    what: "事実と異なる内容を、もっともらしい文章で出力することがあります",
    basis: "IPAは、実在しない情報を対話型AIが生成する可能性をリスクに挙げています",
    measure: "数字・固有名詞・法令は原典で確認する",
  },
  {
    name: "情報漏えい",
    what: "入力した機密情報や個人情報が、組織の外に渡るおそれがあります",
    basis: "個人情報保護委員会は、入力した個人情報が機械学習に利用され、出力されるリスクがあると注意を促しています",
    measure: "会社が許可したサービスを使い、学習に利用されない設定を確認する",
  },
  {
    name: "著作権の侵害",
    what: "生成物が既存の著作物と似てしまい、権利者から差止めや損害賠償を請求されるおそれがあります",
    basis: "文化審議会の小委員会は、類似性と依拠性の両方が認められれば侵害となり得ると整理しています",
    measure: "公開前に似た著作物がないか調べる",
  },
  {
    name: "偏見・差別",
    what: "学習データや入力の偏りが、不公平な結果につながることがあります",
    basis: "AI事業者ガイドラインは、回避できないバイアスがあることを認識するよう求めています",
    measure: "人の評価や選考では、AIだけで決めず人の判断を挟む",
  },
  {
    name: "偽情報・犯罪への悪用",
    what: "本物に見える映像や、自然な文面の詐欺メールが作りやすくなります",
    basis: "IPAの「情報セキュリティ10大脅威 2026」組織編で、AIの利用をめぐるサイバーリスクが3位に初選出されました",
    measure: "発信元を確かめる。多要素認証を使う",
  },
  {
    name: "依存・思考力の低下",
    what: "AIの答えをうのみにし、自分で考える機会が減るおそれがあります",
    basis: "消費者委員会事務局の調査では、利用者の57.8％が思考力・判断力の低下を不安だと回答しました",
    measure: "自分の考えを先に書き、AIの答えと比べる",
  },
  {
    name: "判断理由の不透明さ",
    what: "なぜその答えになったのかを、十分に説明できない場合があります",
    basis: "総務省の企業向け調査では、日本の20.2％が説明の不足を懸念しています",
    measure: "根拠を示せない出力を、重要な決定の理由にしない",
  },
  {
    name: "雇用への影響",
    what: "仕事の内容が変わり、一部の作業は人の手を離れる可能性があります",
    basis: "ILOは、世界の就業者の4人に1人が、生成AIの影響を何らかの形で受け得る職業に就いていると推計しています",
    measure: "自分の業務を作業単位に分け、変わりやすい部分を把握する",
  },
  {
    name: "電力消費の増加",
    what: "AIを動かすデータセンターの電力需要が増えます",
    basis: "IEAは、世界のデータセンターの電力消費が2025年の485TWhから2030年に950TWhへ増えると見込んでいます",
    measure: "軽量なモデルを選ぶなど、目的に応じて使い分ける",
  },
];

const ranks = [
  { theme: "情報漏えい・プライバシー", cells: ["11位（65.0％）", "2位（64.9％）", "1位（46.4％）", "4位（31.0％）", "3位（439件）"] },
  { theme: "回答の誤り・精度", cells: ["6位（69.3％）", "—", "2位（35.3％）", "6位（28.9％）", "1位（608件）"] },
  { theme: "偽情報・フェイク", cells: ["1位（74.9％）", "1位（68.5％）", "—", "—", "—"] },
  { theme: "著作権・類似した生成物", cells: ["4位（71.0％）", "—", "3位（31.3％）", "13位（13.4％）", "7位（296件）"] },
  { theme: "偏見・倫理", cells: ["5位（70.3％）", "—", "4位（24.7％）", "—", "—"] },
  { theme: "根拠や判断の不透明さ", cells: ["8位（65.8％）", "4位（51.8％）", "6位（20.2％）", "11位（14.7％）", "—"] },
  { theme: "依存・能力の低下", cells: ["—", "3位（57.8％）", "—", "10位（15.5％）", "—"] },
  { theme: "雇用への影響", cells: ["—", "7位（37.7％）", "—", "—", "—"] },
  { theme: "人材の不足", cells: ["—", "—", "—", "1位（50.1％）", "2位（558件）"] },
];

const surveys = [
  { name: "①総務省（個人）", target: "日本の15〜69歳。AIを使っていない人も含む", question: "AI利用のリスクをどう感じるか", form: "11項目それぞれに回答。リスクだと感じる2つの選択肢の合計" },
  { name: "②消費者委員会事務局（利用者）", target: "満10歳以上の生成AI利用者1,442人", question: "AIの利用についてどの程度不安に思うか", form: "8項目それぞれに回答。「非常に不安だ」と「やや不安だ」の合計" },
  { name: "③総務省（企業）", target: "日本の企業に所属する人", question: "生成AIの活用に関して懸念されるリスク", form: "当てはまる項目の割合。「わからない」「リスクはない」を除く6項目で順位付け" },
  { name: "④IPA（企業）", target: "日本企業。この設問の回答数は1,770", question: "AI導入・運用上の課題", form: "当てはまる項目の割合。「その他」を除く16項目で順位付け" },
  { name: "⑤総務省（自治体）", target: "全国の自治体", question: "生成AIの導入における課題", form: "3つ以内の複数回答。割合ではなく件数。「その他」を除く13項目で順位付け" },
];

const faqs = [
  {
    q: "AIの一番大きなデメリットは何ですか？",
    a: "立場によって異なります。公的調査では、個人は偽情報やフェイク、企業は情報漏えいや専門人材の不足、自治体は生成物の正確性への懸念が最も多く挙がりました。",
  },
  {
    q: "AIに入力してはいけない情報は何ですか？",
    a: "会社が許可していない機密情報や、本人の同意を得ていない個人データの入力は避ける必要があります。入力した内容が機械学習に利用されるかどうかを、利用規約と設定で確認してください。",
  },
  {
    q: "AIの回答が間違っていた場合、誰の責任になりますか？",
    a: "契約や状況によって異なるため、一律には決まりません。仕事で使う場合は、AIの出力をそのまま提出せず、内容を確認したうえで使うことが重要です。",
  },
  {
    q: "AIによって仕事はなくなりますか？",
    a: "ILOは、多くの職業には人の関与が必要な作業が含まれるため、仕事がなくなるよりも内容が変わる可能性が高いとしています。影響の大きさは職業によって異なります。",
  },
  {
    q: "デメリットがあるなら、AIは使わないほうがよいですか？",
    a: "用途によります。下書きや要約など、人が結果を確認できる作業は始めやすい使い方です。確認できない内容や、人の権利に大きく関わる判断をAIだけに任せることは避けてください。",
  },
];

const cell = "border border-slate-200 px-3 py-2 align-top";
const head = "border border-slate-200 px-3 py-2 text-left";
const link = "text-blue-600 hover:underline";

const sources = [
  { name: "総務省「令和8年版 情報通信白書」個人におけるAI利用の現状（図表Ⅰ-1-1-7、Ⅰ-1-1-16、PDF）", url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n1110000.pdf" },
  { name: "同 懸念されるリスク及びリスク対策のための取組状況（図表Ⅰ-2-1-8）", url: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121140.html" },
  { name: "消費者委員会事務局「生成ＡＩ利用者の利用実態に関するアンケート結果」令和8年6月4日（PDF）", url: "https://www.cao.go.jp/consumer/kabusoshiki/ai_technology/doc/004_260604_sankou1.pdf" },
  { name: "IPA「DX動向2026」（図表3-16〜3-18、PDF）", url: "https://www.ipa.go.jp/digital/chousa/dx-trend/rcu1hd0000017uk8-att/dx-trend-2026.pdf" },
  { name: "総務省「自治体における生成AI導入状況」令和7年度調査（PDF）", url: "https://www.soumu.go.jp/main_content/001070295.pdf" },
  { name: "総務省・経済産業省「AI事業者ガイドライン（第1.2版）」本編（PDF）", url: "https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf" },
  { name: "IPA「情報セキュリティ10大脅威 2026」", url: "https://www.ipa.go.jp/security/10threats/10threats2026.html" },
  { name: "同 解説書［組織編］（PDF）", url: "https://www.ipa.go.jp/security/10threats/omgdg50000008fi8-att/kaisetsu_2026_soshiki.pdf" },
  { name: "個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」令和5年6月2日（PDF）", url: "https://www.ppc.go.jp/files/pdf/230602_kouhou_houdou.pdf" },
  { name: "文化審議会「AIと著作権に関する考え方について」（PDF）", url: "https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf" },
  { name: "ILO「Generative AI and Jobs: A Refined Global Index of Occupational Exposure」（2025年）", url: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure" },
  { name: "IEA「Key Questions on Energy and AI」Executive summary（2026年）", url: "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary" },
];

export default function AiDisadvantagesPage() {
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
          { name: "AIのデメリットとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AIのデメリットとは｜9つのリスクと対策</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】AIの主なデメリット</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AIの主なデメリットは、誤った回答、情報漏えい、著作権の侵害、偏見、偽情報や犯罪への悪用、依存、判断理由の不透明さ、雇用への影響、電力消費の増加の9つです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・利用者がすぐに減らせるのは、誤った回答、情報漏えい、著作権、依存の4つです。入力する情報を絞り、出力を人が確認することが基本です。</li>
              <li>・公的調査で最も多く挙がった懸念は、個人では偽情報、企業では情報漏えいや人材不足、自治体では正確性でした。</li>
              <li>・AIのガイドラインもルールも定めていない企業は16.7％です（IPA「DX動向2026」。AIを導入・試験利用・検討中の企業が対象）。</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          このページでは、文章や画像を作る生成AIを中心に、AIを使うことで生じる問題と対策をご説明します。AIの意味や種類は<Link href="/knowledge/generative-ai/" className={link}>生成AIとは</Link>をご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={["総務省・消費者委員会事務局・IPAの調査5件（順位は当サイト集計）", "AI事業者ガイドライン（第1.2版）", "ILO・IEAの報告書"]}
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AIの9つのデメリットと対策の一覧</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${head} min-w-[130px]`}>デメリット</th>
                  <th className={head}>何が起きるか</th>
                  <th className={head}>公的な根拠</th>
                  <th className={head}>主な対策</th>
                </tr>
              </thead>
              <tbody>
                {risks.map((r) => (
                  <tr key={r.name}>
                    <td className={`${cell} font-medium`}>{r.name}</td>
                    <td className={cell}>{r.what}</td>
                    <td className={cell}>{r.basis}</td>
                    <td className={cell}>{r.measure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">9つの区分は当サイトの整理で、公的に定められた分類ではありません。対策は、各資料の内容をもとに当サイトがまとめました。</p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">個人・企業・自治体の懸念の順位を比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、2026年に公表された公的調査5件の回答を多い順に並べ、近い内容の項目を同じ行にまとめました。順位は、それぞれの調査の中での順位です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${head} min-w-[170px]`}>懸念・課題</th>
                  <th className={head}>①個人（総務省）</th>
                  <th className={head}>②AI利用者（消費者委員会事務局）</th>
                  <th className={head}>③企業（総務省）</th>
                  <th className={head}>④企業（IPA）</th>
                  <th className={head}>⑤自治体（総務省）</th>
                </tr>
              </thead>
              <tbody>
                {ranks.map((r) => (
                  <tr key={r.theme}>
                    <td className={`${cell} font-medium`}>{r.theme}</td>
                    {r.cells.map((c, i) => (
                      <td key={i} className={`${cell} whitespace-nowrap ${c.startsWith("1位") ? "bg-petrol-soft font-bold" : ""}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">「—」は、当サイトが対応する選択肢はないと判断したものです。色付きは各調査の1位です。1つの行に複数の選択肢が当たる場合は、最も順位の高いものを載せました。①の「AIによる不適切な判断が損害を与える」（2位、73.2％）、「悪意のあるものに犯罪等に利用される」（3位、71.5％）、「無自覚に判断や考えが偏る」（7位、67.7％）は、他の調査に近い項目が少ないため表に含めていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人の2つの調査では、どちらも偽情報やフェイクが1位でした。総務省の企業向け調査では情報漏えい、自治体では正確性が1位です。ただし、企業と自治体の調査には偽情報に当たる選択肢がないため、組織が偽情報を軽く見ているとはいえません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの調査では、2位が「生成AIの効果やリスクに関する理解が不足している」（45.8％）、3位が「適切な利用を管理するためのルールや基準の作成が難しい」（39.7％）でした。技術の欠点に加えて、使う側の体制も課題になっています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">比較するときの注意点</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            5件は対象も質問も答え方も異なるため、割合の大小を調査の間で直接比べることはできません。例えば①の情報漏えいは11位ですが、65.0％がリスクだと感じています。項目ごとに尋ねる調査では、全体に割合が高く出やすくなります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${head} min-w-[170px]`}>調査</th>
                  <th className={head}>対象</th>
                  <th className={head}>質問の内容</th>
                  <th className={head}>答え方と集計</th>
                </tr>
              </thead>
              <tbody>
                {surveys.map((s) => (
                  <tr key={s.name}>
                    <td className={`${cell} font-medium`}>{s.name}</td>
                    <td className={cell}>{s.target}</td>
                    <td className={cell}>{s.question}</td>
                    <td className={cell}>{s.form}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：①令和8年版 情報通信白書 図表Ⅰ-1-1-16（2025年度調査）、②アンケート結果Q23（令和8年2月実施）、③同白書 図表Ⅰ-2-1-8、④DX動向2026 図表3-16（2026年4月中旬〜6月中旬に調査）、⑤令和7年度調査（令和7年10月31日現在）。①②の合計と全調査の順位は当サイトが算出しました。④の対象はAI全般で、生成AIに限りません。</p>
        </section>

        <section id="detail" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">特に注意したいデメリットの詳細</h2>

          <h3 className="text-lg font-bold text-slate-800 mb-3">誤った回答：実在しない判例が書類に載った例</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの解説書は、米国テキサス州の弁護士が提出した意見書に、実在しない判例が含まれていた事例を紹介しています。生成AIで作成したもので、弁護士は誤った内容が出力され得ることを知らなかったとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            文章が自然でも、内容が正しいとは限りません。誤りが生じる仕組みは<Link href="/knowledge/llm/" className={link}>LLMの解説</Link>、社内資料などを検索して回答の根拠にする方法は<Link href="/knowledge/rag/" className={link}>RAGの解説</Link>で扱っています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">情報漏えい：会社が把握していないAIの利用</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            会社の許可を得ずに、個人で契約したAIを仕事に使うことを「シャドーAI」と呼びます。IPAは、持ち出しが禁止された業務データを入力すれば情報漏えいにつながると指摘しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            個人情報には法律上の問題もあります。個人情報保護委員会によると、事業者が本人の同意を得ずに個人データを入力し、それが回答の出力以外の目的で扱われた場合、個人情報保護法に違反する可能性があります。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">著作権：画風が似ているだけでは侵害にならない</h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            文化審議会の小委員会は、作風や画風などのアイデアが似ているだけで、既存の著作物との類似性が認められない生成物は、著作権侵害にならないと整理しています。一方、類似性と、既存の著作物をもとにしたという依拠性の両方が認められれば、差止めや損害賠償を請求される可能性があります。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">依存：AIの判断を過度に信頼する傾向</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            自動化された仕組みを過度に信頼することを「自動化バイアス」と呼びます。AI事業者ガイドラインは、対策の例として、人がAIの判断を承認する際に、承認する理由を自分で考えることを挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            消費者委員会事務局の調査で「思考力・判断力の低下」を不安だと答えた人は57.8％でした。これは不安を感じる人の割合で、実際に能力が下がったことを示す数値ではありません。
          </p>
        </section>

        <section id="society" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用と電力消費への影響</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-3">雇用：消えるよりも内容が変わる可能性が高い</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ILO（国際労働機関）の2025年の報告書では、生成AIの影響を最も強く受け得る区分に入るのは、世界の雇用の3.3％です。女性は4.7％、男性は2.4％と差があります。何らかの影響を受け得る職業の割合は、高所得国では34％に上ります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            これらは影響を受け得る範囲の推計で、失業する人の割合ではありません。ILOは、多くの職業に人の関与が必要な作業が含まれるため、最も可能性が高いのは仕事の変化だとしています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-3">電力消費：データセンター全体で5年間に約2倍</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${head} min-w-[240px]`}>項目</th>
                  <th className={head}>IEAの数値</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>データセンターの電力消費（2025年）</td><td className={cell}>485TWh</td></tr>
                <tr><td className={cell}>同（2030年の見通し）</td><td className={cell}>950TWh（世界の電力需要の約3％）</td></tr>
                <tr><td className={cell}>データセンター全体の伸び（2025年）</td><td className={cell}>17％</td></tr>
                <tr><td className={cell}>AI向けデータセンターの伸び（2025年）</td><td className={cell}>50％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IEA「Key Questions on Energy and AI」。485TWhと950TWhは、AI以外の用途も含むデータセンター全体の値です。1TWhは10億kWhです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IEAは、AIの1回の処理に使う電力が近年大きく減っていることも示しています。1回あたりの効率は上がる一方、利用の拡大によって全体の消費量が増えるという関係です。
          </p>
        </section>

        <section id="measures" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">個人と会社でできる対策</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-3">個人が使う前後に確認すること</h3>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-6">
            <li><strong>入力の前</strong>：会社の規程で認められたサービスか、機密情報や個人情報を含んでいないかを確認します。</li>
            <li><strong>設定</strong>：入力した内容が学習に使われるかを、利用規約と設定画面で確認します。</li>
            <li><strong>出力の後</strong>：数字・固有名詞・引用元を原典と照合します。</li>
            <li><strong>公開の前</strong>：既存の著作物と似ていないかを調べます。</li>
            <li><strong>決定のとき</strong>：採用する理由を自分の言葉で説明できるかを確かめます。</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mb-3">会社の対策の実施状況</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={`${head} min-w-[340px]`}>項目</th>
                  <th className={`${head} whitespace-nowrap`}>企業の割合</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={cell}>全社的な社内ガイドラインやルールを定めている</td><td className={cell}>32.5％</td></tr>
                <tr><td className={cell}>AIポリシーを定め、社内に周知している</td><td className={cell}>28.8％</td></tr>
                <tr><td className={cell}>ポリシーもガイドラインも定めていない</td><td className={cell}>16.7％</td></tr>
                <tr><td className={cell}>AIや生成AI独自のリスクマネジメントを実施している</td><td className={cell}>14.2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「DX動向2026」図表3-17、3-18。AIを導入している、試験利用している、または利用に向けて検討している企業が対象です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAは組織の対策として、許可していないAIサービスの禁止、個人アカウントによる業務利用の制限、入力データを学習対象から外す設定の徹底などを挙げています。禁止するだけでなく、会社として使えるAIサービスを検討することも、シャドーAIを避ける対策に含まれています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの調査では、AIの導入・運用上の課題として、50.1％の企業が専門人材の不足を挙げました。リスクの理解不足やルール作りの難しさも上位にあります。AIを使う技術に加えて、安全に使う仕組みを整えることも企業の課題です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            社内システムやセキュリティの経験があるエンジニアは、次のような経験を職務経歴書に整理しておくと、AIのリスクにどう対応してきたかを説明しやすくなります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>AIサービスの利用規程や、入力してよい情報の基準を作った経験</li>
            <li>アクセス権限、利用記録、多要素認証を管理した経験</li>
            <li>AIが作ったコードや文章の確認手順を決め、運用した経験</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            AIの基礎知識を体系的に学ぶ資格には<Link href="/cert/g-kentei/" className={link}>G検定</Link>があります。開発で生成したコードの権利については、<Link href="/knowledge/source-code-copyright/" className={link}>ソースコードの著作権</Link>もご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職活動でAIを使う場合も、同じ注意が必要です。応募書類の下書きを任せるときは、在籍中の会社の機密情報を入力せず、経歴や実績に事実と異なる記述がないかを確認してください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            {sources.map((s) => (
              <li key={s.url}>{s.name}：<a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>{s.url}</a></li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "AIの種類", href: "/knowledge/ai-types/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "生成AI時代に生き残るスキル", href: "/knowledge/generative-ai-era/" },
              { name: "AI駆動開発とは", href: "/knowledge/ai-driven-development/" },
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
