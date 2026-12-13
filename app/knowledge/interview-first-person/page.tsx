import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "面接の一人称は「わたし」か「わたくし」か｜僕・自分との違い、御社・貴社、家族や上司の呼び方を文化庁の資料で整理【2026年】";
const DESCRIPTION =
  "面接での一人称は「わたし」または「わたくし」がふさわしいと文化審議会答申「敬語の指針」は説明しています。僕・自分との違い、御社と貴社、家族や現職の上司の呼び方を、公的資料と文化庁の世論調査（令和7年度）の数値で整理しました。";
const URL = "/knowledge/interview-first-person/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "answer", label: "面接での一人称についての公的な説明" },
  { id: "compare", label: "面接の場面別の呼び方の比較表（当サイト作成）" },
  { id: "watashi", label: "「わたし」と「わたくし」の違いと表記" },
  { id: "boku", label: "「僕」「自分」「おれ」を使った場合の考え方" },
  { id: "onsha", label: "応募先企業の呼び方：御社と貴社" },
  { id: "uchi", label: "現職の上司・家族の呼び方（ウチ・ソトの関係）" },
  { id: "survey", label: "社外の人に自社の上司をどう呼ぶか（令和7年度 国語に関する世論調査）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "面接の一人称は「わたし」と「わたくし」のどちらがよいですか？",
    a: "文化審議会答申「敬語の指針」（平成19年）は、「わたし」はやや改まった場面で用いる言葉、「私（わたくし）」は「わたし」よりも更に改まった公的な場面などで用いられる言葉と説明し、面接試験などでは「僕」よりも「わたし」あるいは「私（わたくし）」を用いた方が場面にふさわしい選択だとしています。どちらか一方でなければならないという記載はありません。当サイトでは、言い慣れていて面接中に崩れにくい方を選び、面接の最初から最後まで同じ語で通すことをおすすめしています。",
  },
  {
    q: "面接で「僕」と言ってしまったら不合格になりますか？",
    a: "合否への影響を示した公的な資料は確認できませんでした。敬語の指針は、「僕」は男性が日常の生活で用いる言葉で、面接試験などでは「わたし」「私（わたくし）」の方が場面にふさわしいとする一方、必ずこうしなければいけないという決まりがあるわけではないとも述べています。言い直しが必要な場合は、話の流れを止めずに「わたしは」と言い直せば足ります。",
  },
  {
    q: "面接で「自分は」と言うのは失礼ですか？",
    a: "敬語の指針は、自分の呼び方の例として「おれ」「僕」「わたし」「私（わたくし）」を挙げていますが、一人称としての「自分」については記載がありません。失礼かどうかを判断した公的資料は確認できませんでした。当サイトでは、指針が面接について「わたし」「私（わたくし）」を挙げていることから、これらにそろえることをおすすめしています。",
  },
  {
    q: "面接では「御社」と「貴社」のどちらを使いますか？",
    a: "兵庫労働局（厚生労働省）の求職者向け資料「豆知識－１」は、「貴社」は文語体（文書に記入する言葉）、「御社」は口語体（話し言葉）と説明しています。この説明に沿うと、面接やWeb面接で話すときは「御社」、履歴書・職務経歴書・メールなど書類では「貴社」です。",
  },
  {
    q: "面接で現在の上司のことは何と呼べばよいですか？",
    a: "敬語の指針は、社外の人に自社の部長のことを話す場合、「田中」または「部長の田中」と呼ぶことは問題なく、「田中部長」はウチ扱いにした呼び方にならないため不適切としています。改まった場面では「弊社の部長」のように名前に触れずに言う方法も示しています。面接官は社外の人に当たるため、当サイトではこの考え方に沿って「上司」「当時の課長」のように職階で示す言い方をおすすめしています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：敬語の指針・常用漢字表・兵庫労働局資料から整理（2026年12月14日確認）
const compareRows: { scene: string; recommended: string; avoid: string; basis: string }[] = [
  {
    scene: "面接で自分のことを言う",
    recommended: "わたし／わたくし",
    avoid: "僕・おれ（日常の言葉）",
    basis: "敬語の指針 p.42【19】：面接試験などでは「わたし」あるいは「私（わたくし）」の方が場面にふさわしい",
  },
  {
    scene: "冒頭の名乗り",
    recommended: "「わたくし、〇〇と申します」",
    avoid: "「〇〇って言います」",
    basis: "敬語の指針 p.18・p.28：「申す」は自分側の行為を相手に丁重に述べる謙譲語Ⅱ（丁重語）",
  },
  {
    scene: "応募先企業を口頭で呼ぶ（対面・Web面接）",
    recommended: "御社",
    avoid: "書類用の「貴社」を口頭で使う（意味は通じます）",
    basis: "兵庫労働局「豆知識－１」：「御社」は口語体（話し言葉）",
  },
  {
    scene: "応募先企業を書類で呼ぶ（履歴書・職務経歴書・メール）",
    recommended: "貴社",
    avoid: "書類で「御社」",
    basis: "兵庫労働局「豆知識－１」：「貴社」は文語体（文書に記入する言葉）。敬語の指針 p.26：「貴」を付けた尊敬語はほとんどが書き言葉専用",
  },
  {
    scene: "面接官に呼び掛ける",
    recommended: "名前（「〇〇様」など）、または動作に敬語を使う（「お考えをお聞かせください」）",
    avoid: "あなた",
    basis: "敬語の指針 p.42〜43【20】：「あなた」は上位者には用いにくく、名前や敬語で言い換えられる",
  },
  {
    scene: "現職・前職の上司について話す",
    recommended: "「上司の田中」「部長の田中」「当時の部長」",
    avoid: "「田中部長」「田中さん」",
    basis: "敬語の指針 p.44【24】：社外の人に話す場合、「田中部長」はウチ扱いにした呼び方にならない",
  },
  {
    scene: "家族について話す",
    recommended: "父・母・祖父・祖母",
    avoid: "お父さん・お母さん",
    basis: "敬語の指針 p.43【22】：改まった面接などの場面では基本的に「父・母」のように言う方が良い",
  },
  {
    scene: "書類に一人称を書く",
    recommended: "私（読みは「わたくし」「わたし」のどちらも常用漢字表の訓）",
    avoid: "ひらがなの「ぼく」など日常の言葉",
    basis: "常用漢字表（平成22年内閣告示第2号）：「私」の訓に「わたくし」「わたし」",
  },
];

// 令和7年度「国語に関する世論調査」問13（2026年12月14日確認）
const surveyRows: { year: string; n: string; suzuki: string; san: string; kacho: string; kachoNo: string }[] = [
  { year: "令和7年度（郵送法）", n: "3,777", suzuki: "37.4%", san: "3.6%", kacho: "22.3%", kachoNo: "35.8%" },
  { year: "平成27年度（面接聴取法・参考値）", n: "1,959", suzuki: "41.1%", san: "2.0%", kacho: "24.3%", kachoNo: "30.9%" },
  { year: "平成17年度（面接聴取法・参考値）", n: "2,107", suzuki: "40.0%", san: "4.7%", kacho: "25.1%", kachoNo: "26.6%" },
];

export default function InterviewFirstPersonPage() {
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
          { name: "面接の一人称" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          面接の一人称は「わたし」か「わたくし」か｜僕・自分との違い、御社・貴社、家族や上司の呼び方を文化庁の資料で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】面接での一人称</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              面接での一人称は「わたし」または「わたくし」が目安です。文化審議会答申「敬語の指針」（平成19年）は、「わたし」はやや改まった場面、「私（わたくし）」はさらに改まった公的な場面などで用いられる言葉とし、面接試験などでは「僕」よりも「わたし」あるいは「私（わたくし）」を用いた方が場面にふさわしい選択だと説明しています。ただし、必ずこうしなければならないという決まりはないとも述べています。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・「わたし」と「わたくし」の優劣を定めた公的資料はありません。どちらも「私」の訓として常用漢字表に掲げられています</li>
              <li>・応募先企業は、話すときは「御社」、書類では「貴社」です（兵庫労働局の求職者向け資料）</li>
              <li>・現職の上司は「上司の田中」「部長の田中」と呼び、「田中部長」とはしません（敬語の指針）</li>
              <li>・家族は「父・母」と呼ぶ方が良いとされています（敬語の指針）</li>
              <li>・当サイトで確認したところ、敬語の指針が「面接」に触れているのは、一人称・「あなた」・家族の呼び方の3か所でした</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          転職の面接では、普段の会話で使っている「僕」「自分」をそのまま使ってよいか、迷う方が少なくありません。本記事では、文化審議会答申「敬語の指針」、常用漢字表、文化庁「国語に関する世論調査」（令和7年度）、兵庫労働局の求職者向け資料をもとに、面接での一人称と、応募先企業・現職の上司・家族の呼び方を整理しています。場面ごとの使い分けは、当サイトでこれらの資料を突き合わせて比較表にまとめました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          面接で話す内容の組み立ては<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方・例文</Link>と<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>で、オンラインでの面接の準備は<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "文化審議会答申「敬語の指針」（平成19年2月2日）",
            "常用漢字表（平成22年内閣告示第2号）",
            "文化庁「令和7年度 国語に関する世論調査」結果の概要・報告書（令和8年10月2日公表）",
            "文化審議会建議「公用文作成の考え方」（令和4年1月7日）",
            "兵庫労働局（厚生労働省）求職者向け資料「豆知識－１」",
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

        <section id="answer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接での一人称についての公的な説明</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            敬語の指針は、敬語の考え方と具体的な使い方を示した文化審議会の答申です。第3章の「自分や相手の呼び方の問題」の【19】では、「僕」と「わたし」の使い分けについて、次のように説明しています（指針 p.42）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>「僕」は、男性が日常の生活で用いる言葉</li>
            <li>「わたし」は、やや改まった場面で用いる言葉</li>
            <li>「私（わたくし）」は、「わたし」よりも更に改まった公的な場面などで用いられる言葉</li>
            <li>式典や会議の場、面接試験などのときには、「僕」よりも「わたし」あるいは「私（わたくし）」を用いた方が、その場面にふさわしい選択だと言える</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ項目の【解説2】では、自分のことをどう呼ぶかについて「必ずこうしなければいけないという決まりがあるわけではない」とし、どの言葉を選ぶかは自分をどう表現したいかという「自己表現」の在り方につながると述べています。面接での一人称は規則ではなく、場面にふさわしいかどうかで選ぶものと位置付けられています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">敬語の指針が「面接」に触れている箇所（当サイト集計）</h3>
          <p className="text-slate-600 leading-relaxed">
            当サイトで敬語の指針（PDF・82ページ）の本文を「面接」で検索したところ、該当は3か所でした。【19】の一人称（p.42）、【20】の「あなた」という呼び方（p.43）、【22】の家族の呼び方（p.43）です。いずれも、改まった場面である面接では、日常の呼び方とは異なる語を選ぶという趣旨です。御社・貴社の使い分けは、敬語の指針には記載がありませんでした。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接の場面別の呼び方の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接で使う呼び方を、場面ごとに公的資料の根拠と対応させました。「避けたい言い方」は、根拠とした資料が場面にふさわしくない、または不適切と説明しているものです。言い換えれば通じなくなるものではなく、選考の合否との関係を示した公的資料は確認できませんでした。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>場面</th>
                  <th className={th}>ふさわしい言い方の目安</th>
                  <th className={th}>避けたい言い方</th>
                  <th className={th}>根拠（資料・該当箇所）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.scene}>
                    <td className={td}>{r.scene}</td>
                    <td className={td}>{r.recommended}</td>
                    <td className={td}>{r.avoid}</td>
                    <td className={td}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月14日）。文化審議会答申「敬語の指針」の該当ページ（印刷ページ番号）、常用漢字表、兵庫労働局「豆知識－１」の記載をもとに整理しました。「冒頭の名乗り」「面接官に呼び掛ける」の言い方の例は、指針の説明を面接の場面に当てはめた当サイトの例示です。
          </p>
        </section>

        <section id="watashi" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「わたし」と「わたくし」の違いと表記</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            敬語の指針の説明では、「わたくし」は「わたし」よりも改まった言葉です。面接はどちらを使っても場面にふさわしいとされているため、改まり具合の差を気にするよりも、言い慣れた語を一貫して使う方が、話の内容に集中しやすいと当サイトでは考えています。「わたくし」を使い慣れていない方が途中で「僕」に戻ってしまうよりは、最初から「わたし」で通す方が自然です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            名乗りの場面では、「わたくし、〇〇と申します」という言い方がよく用いられます。敬語の指針は「申す」を、自分側の行為を話の相手に対して丁重に述べる謙譲語Ⅱ（丁重語）に位置付けています（指針 p.18、p.28）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            書類に書く場合、常用漢字表は「私」の訓として「わたくし」と「わたし」の両方を掲げています（PDF 65ページ）。履歴書や職務経歴書に「私」と書けば、読み方はどちらでも差し支えありません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、改まった言葉を重ねればよいというわけではありません。文化審議会建議「公用文作成の考え方」（令和4年）は、行政機関の文書についての指針ですが、程度の高い敬語を使えばよいというものではなく、相手を立てようとする気持ちから過度の敬語を用いると、伝えるべき内容が分かりにくくなることがあると説明しています（p.7、p.27）。面接でも、一人称を改まった語にしたうえで、回答の内容が伝わることを優先する方が適切です。
          </p>
        </section>

        <section id="boku" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「僕」「自分」「おれ」を使った場合の考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            敬語の指針は、「僕」を男性が日常の生活で用いる言葉と説明しており、面接試験などでは「わたし」「私（わたくし）」の方がふさわしいとしています。同時に、どういう場面においても「僕」（あるいは「わたし」）とだけ呼んでいる人もいるだろうとも記載しています。面接で「僕」と言ってしまった場合でも、それだけで評価が決まることを示した公的資料はありません。気付いた時点で「わたしは」と言い直せば足ります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            一人称としての「自分」は、敬語の指針の例示（「おれ」「僕」「わたし」「私（わたくし）」）に含まれておらず、面接での扱いを示した公的資料も確認できませんでした。当サイトでは、指針が面接について「わたし」「私（わたくし）」を挙げていることから、「自分」もこれらにそろえることをおすすめしています。職場で「自分」を使い慣れている方は、模擬面接などで声に出して練習しておくと、本番で戻りにくくなります。
          </p>
        </section>

        <section id="onsha" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募先企業の呼び方：御社と貴社</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            兵庫労働局（厚生労働省）の求職者向け資料「豆知識－１」は、「貴社」は文語体（文書に記入する言葉）、「御社」は口語体（話し言葉）と説明しています。面接やWeb面接、電話では「御社」、履歴書・職務経歴書・応募メール・お礼状などの書類では「貴社」を使います。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            敬語の指針は「御社」「貴社」という語そのものには触れていませんが、「貴信」「御地」のように「貴」「御」を付けて尊敬語として使う語について、ほとんどは書き言葉専用であると説明しています（p.26）。一方、自分側の会社を控え目に表す「小社」「弊社」は名詞の謙譲語Ⅱで、ほぼ書き言葉専用とされています（p.28）。ただし同じ指針の【24】では、改まった場面の話し言葉の例として「弊社の部長」を挙げています（p.44）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            応募先が企業ではない場合（銀行・官公庁など）について、同資料は「どう書くか、どう言うか分かりますか？」と問い掛け、相談窓口での確認を案内しています。当サイトでは、法人の種類ごとの呼び方を示した公的資料を確認できなかったため、具体的な語の一覧は掲載していません。応募先の採用ページで先方がどう名乗っているかを確認するか、ハローワークの窓口でご相談ください。
          </p>
        </section>

        <section id="uchi" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">現職の上司・家族の呼び方（ウチ・ソトの関係）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            敬語の指針は、尊敬語や謙譲語Ⅰを使う場合の基本的な原則として「自分側は立てない」ことを挙げ、「自分側」には自分だけでなく自分の家族なども含まれるとしています（p.22）。転職の面接では、面接官は社外の人に当たり、現職・前職の上司や家族は自分側（ウチ）として扱うことになります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">現職・前職の上司</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            【24】は、取引先の社員に自社の田中部長のことを話す場合について、「田中」と呼ぶことに問題はなく、「部長の田中」のように職階を示した上でウチ扱いにして呼ぶこともできるとしています。一方、「田中部長」と呼ぶことはウチ扱いにした呼び方にならないため不適切としています。また、改まった場面では「弊社の部長」、ややくだけた場面では「うちの部長」のように、名前に触れずに表現する方法も示しています（p.44）。面接では上司の氏名を出す必要がないことが多いため、当サイトでは「上司」「当時の課長」のように職階で示す言い方をおすすめしています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">家族</h3>
          <p className="text-slate-600 leading-relaxed">
            【22】は、自分の家族について改まった場面で話す場合、「父・母・祖父・祖母・伯父（叔父）・伯母（叔母）・兄・姉」と言うことになるとし、「改まった面接などの場面で、自分側について言及するときには、基本的に「父・母」のように言う方が良い」と説明しています（p.43）。家族の介護や転居が転職理由に関わる場合は、この呼び方で説明すると改まった印象になります。家族構成など本人の適性・能力と関係のない事項を面接で尋ねることの扱いは、<Link href="/knowledge/interview-motto-books/" className="text-blue-600 hover:underline">面接で座右の銘・最近読んだ本を聞かれたら</Link>でご説明しています。
          </p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">社外の人に自社の上司をどう呼ぶか（令和7年度 国語に関する世論調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            文化庁の「国語に関する世論調査」（令和7年度、全国16歳以上の3,777人が回答）の問13は、会社の受付の人が外部の人に自分の会社の鈴木課長のことを話す場合、どの言い方が一番良いと思うかを尋ねています。結果は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>調査年度</th>
                  <th className={th}>回答者数</th>
                  <th className={th}>「鈴木は…」</th>
                  <th className={th}>「鈴木さんは…」</th>
                  <th className={th}>「鈴木課長は…」</th>
                  <th className={th}>「課長の鈴木は…」</th>
                </tr>
              </thead>
              <tbody>
                {surveyRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={td}>{r.n}</td>
                    <td className={td}>{r.suzuki}</td>
                    <td className={td}>{r.san}</td>
                    <td className={td}>{r.kacho}</td>
                    <td className={td}>{r.kachoNo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：文化庁「令和7年度 国語に関する世論調査」報告書 問13・表17（p.40）。令和7年度の無回答は0.9%です。令和元年度以前は面接聴取法、令和2年度以降は郵送法で実施しており、文化庁は令和元年度以前の結果を参考値とし、比較に注意が必要としています。平成27年度・平成17年度には「どれが良いとも言えない」「分からない」の選択肢があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            令和7年度では、敬語の指針がウチ扱いとして挙げる「鈴木は…」（37.4%）と「課長の鈴木は…」（35.8%）を合わせると73.2%で、指針が不適切とする「鈴木課長は…」は22.3%でした（合計は当サイト計算）。同調査の報告書によると、「鈴木課長は…」は70歳以上で39.9%と他の年代より高くなっています。面接官の年代によって受け止め方が異なる可能性はありますが、指針に沿った「課長の鈴木」「上司」という言い方であれば、多くの回答者が良いとした言い方に当たります。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>面接で話す自己PRの組み立て：<Link href="/knowledge/self-pr/" className="text-blue-600 hover:underline">自己PRの書き方・例文</Link></li>
            <li>志望動機の組み立て：<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link></li>
            <li>現職の退職理由の伝え方：<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方（面接・退職時）</Link></li>
            <li>面接の最後の質問：<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link></li>
            <li>オンライン面接の準備：<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link></li>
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
            <li>文化審議会答申「敬語の指針」（平成19年2月2日、PDF）：<a href="https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/keigo_tosin.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/keigo_tosin.pdf</a></li>
            <li>常用漢字表（平成22年内閣告示第2号、PDF）：<a href="https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/pdf/joyokanjihyo_20101130.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/pdf/joyokanjihyo_20101130.pdf</a></li>
            <li>文化庁「令和7年度「国語に関する世論調査」の結果について」（令和8年10月2日）：<a href="https://www.bunka.go.jp/koho_hodo_oshirase/hodohappyo/94441001.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/koho_hodo_oshirase/hodohappyo/94441001.html</a></li>
            <li>文化庁「令和7年度「国語に関する世論調査」の結果の概要」（PDF）：<a href="https://www.bunka.go.jp/koho_hodo_oshirase/hodohappyo/pdf/94441001_01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/koho_hodo_oshirase/hodohappyo/pdf/94441001_01.pdf</a></li>
            <li>文化庁「令和7年度 国語に関する世論調査」報告書（PDF）：<a href="https://www.bunka.go.jp/tokei_hakusho_shuppan/tokeichosa/kokugo_yoronchosa/pdf/94441001_02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/tokei_hakusho_shuppan/tokeichosa/kokugo_yoronchosa/pdf/94441001_02.pdf</a></li>
            <li>文化審議会建議「公用文作成の考え方」（令和4年1月7日、PDF）：<a href="https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf</a></li>
            <li>兵庫労働局「豆知識－１」（「貴社」と「御社」の違い、PDF）：<a href="https://jsite.mhlw.go.jp/hyogo-roudoukyoku/content/contents/002058692.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://jsite.mhlw.go.jp/hyogo-roudoukyoku/content/contents/002058692.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "自己PRの書き方・例文", href: "/knowledge/self-pr/" },
              { name: "志望動機の作り方", href: "/knowledge/motivation-letter/" },
              { name: "面接の逆質問", href: "/knowledge/reverse-questions/" },
              { name: "Web面接の対策", href: "/knowledge/web-interview/" },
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
