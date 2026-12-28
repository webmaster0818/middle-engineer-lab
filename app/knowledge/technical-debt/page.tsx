import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "技術的負債とは？意味・4つの種類・返し方を一次資料と当サイトの複雑度測定で解説【2026年】";
const DESCRIPTION =
  "技術的負債とは、開発を急いだ設計やコードの問題が、後の変更に余分な手間（利息）を生む状態を表す比喩です。1992年のCunninghamの報告、Fowlerの4象限、開発者調査で職場の不満1位の62.4%、当サイトで測定した循環的複雑度をもとに説明します。";
const URL = "/knowledge/technical-debt/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "技術的負債とは：言葉の由来と意味" },
  { id: "interest", label: "「元本」と「利息」の考え方" },
  { id: "quadrant", label: "技術的負債の4つの種類（Fowlerの4象限）" },
  { id: "data", label: "調査データで見る技術的負債" },
  { id: "measure", label: "当サイトで循環的複雑度を測定した結果" },
  { id: "repay", label: "技術的負債の返し方と優先順位" },
  { id: "career", label: "転職・キャリアとの関わり" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "技術的負債とは簡単に言うと何ですか？",
    a: "開発を急ぐために選んだ設計やコードの問題が残り、後から機能を追加・変更するたびに余分な手間がかかる状態を、借金とその利息にたとえた言葉です。1992年にWard Cunninghamが用いた比喩が由来とされています。",
  },
  {
    q: "技術的負債は悪いものですか？",
    a: "一概には悪いとはいえません。Cunninghamは、少しの負債は開発を速めるが、すぐに書き直して返すことが条件だと述べています。問題になるのは、返さずに放置して利息がふくらむ場合です。",
  },
  {
    q: "技術的負債とレガシーシステムの違いは何ですか？",
    a: "技術的負債はコードや設計の内部品質の問題を表す比喩です。経済産業省の委員会の総括レポートでは、レガシーシステムを、技術の老朽化・肥大化と複雑化・ブラックボックス化などにより、運用維持保守や機能改良が困難になったシステムと定義しています。技術的負債の蓄積は、レガシー化の要因の一つと考えられます。",
  },
  {
    q: "技術的負債は数値で測れますか？",
    a: "負債の総額を正確に測る方法はありません。Martin Fowlerも、こうした費用は客観的に測れないと述べています。循環的複雑度などの指標は、変更しにくい箇所を見つける手がかりとして使われます。",
  },
  {
    q: "技術的負債はすべて返すべきですか？",
    a: "すべてを返す必要はないとされています。利息は、そのコードを変更するときにだけ発生するためです。変更の多い箇所から優先して返し、ほとんど触らない箇所は残す判断もあり得ます。",
  },
];

export default function TechnicalDebtPage() {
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
          { name: "技術的負債とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">技術的負債とは？意味と4つの種類、返し方の考え方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月28日 | 出典の確認日: 2026年12月28日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】技術的負債とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>技術的負債（Technical Debt）とは、開発を急ぐために選んだ設計やコードの問題が残り、後から機能を追加・変更するたびに余分な手間がかかる状態を、借金にたとえた言葉です。余分にかかる手間が「利息」、問題を直す作業が「元本の返済」にあたります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・由来は、Ward Cunninghamが1992年のOOPSLAで発表した経験報告です</li>
              <li>・Martin Fowlerは「無謀か慎重か」「意図的か無自覚か」の2軸で4種類に分けています</li>
              <li>・Stack Overflowの2024年調査では、プロの開発者の62.4%が職場の不満に「技術的負債の量」を挙げ、選択肢の中で最も多い結果でした</li>
              <li>・利息は変更するときにだけ発生するため、変更の多い箇所から返すのが基本とされています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事は、Cunninghamの原文、Martin Fowlerの解説、Stack Overflow Developer Survey、経済産業省の委員会資料（IPA掲載）、NISTの資料を2026年12月28日に確認して作成しました。あわせて、当サイトで循環的複雑度を測定するプログラムを作成し、実行した結果を掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年12月28日"
          sources={[
            "Ward Cunningham「The WyCash Portfolio Management System」（OOPSLA '92 経験報告）",
            "Martin Fowler「TechnicalDebt」「TechnicalDebtQuadrant」",
            "Stack Overflow Developer Survey 2024",
            "経済産業省 レガシーシステムモダン化委員会 総括レポート（2025年5月28日、IPA掲載）",
            "NIST SP 500-235「Structured Testing」",
            "当サイトによる循環的複雑度の測定（Python 3.9.6）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術的負債とは：言葉の由来と意味</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            技術的負債という比喩は、Ward Cunninghamが1992年のOOPSLA（オブジェクト指向技術の国際会議）で発表した経験報告「The WyCash Portfolio Management System」（1992年3月26日付）に由来します。報告では、次のように述べられています。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-sm text-slate-600 leading-7 mb-4">
            「Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite.」<br />
            （最初に書いたコードを出荷することは、借金をするようなものです。少しの借金は、書き直しによってすぐに返済される限り、開発を速めます。）
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ報告は、危険なのは返済されない場合であり、完全ではないコードに費やす時間はすべて負債の利息にあたること、整理されないまま積み上がった負債は開発組織全体を停止させかねないことも指摘しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Martin Fowlerは、技術的負債を、内部品質の欠陥（cruft）によってシステムの変更や拡張が本来より難しくなる状態を、金融の負債にたとえて考える比喩と説明しています。画面の不具合のように利用者から見える問題ではなく、コードの構造や設計といった内部の品質の問題を指す点が特徴です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本では、経済産業省の「DXレポート」（2018年）に関連する資料の中で、老朽化したシステムで長期的に保守・運用費が高騰する状態が「技術的負債」として紹介されています。DXレポートは、こうした既存システムの問題を放置した場合、2025年以降に最大で年間12兆円の経済損失が生じる可能性があると試算し、これを「2025年の崖」と呼びました（IPAセミナー資料による紹介）。DXの全体像は<Link href="/knowledge/dx/" className="text-blue-600 hover:underline">DXとは</Link>で整理しています。
          </p>
        </section>

        <section id="interest" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「元本」と「利息」の考え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Fowlerは、技術的負債を数値の例で説明しています。分かりにくいモジュール構成のコードに機能を1つ追加する場面です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 mb-4">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">日数</th><th className="border border-slate-200 px-3 py-2 text-left">負債の比喩</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">構成が明快な場合の追加作業</td><td className="border border-slate-200 px-3 py-2">4日</td><td className="border border-slate-200 px-3 py-2">本来の作業量</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">現状のままの追加作業</td><td className="border border-slate-200 px-3 py-2">6日</td><td className="border border-slate-200 px-3 py-2">差の2日が「利息」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">構成を整理する作業</td><td className="border border-slate-200 px-3 py-2">5日</td><td className="border border-slate-200 px-3 py-2">「元本の返済」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            この機能1つだけのために整理すると、5日＋4日で9日かかり、整理せずに進める6日より遅くなります。一方、同じような機能の追加があと2つ控えている場合は、先に整理した方が全体では早く終わります。返すかどうかは、今後その箇所をどれだけ変更するかで決まるという考え方です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただしFowlerは、こうした費用は客観的に測定できず、見積もりの精度も低いと述べています。そのため、変更のたびに少しずつ整理し、元本を徐々に返す方法が通常は最善とされています。
          </p>
        </section>

        <section id="quadrant" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術的負債の4つの種類（Fowlerの4象限）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Fowlerは2009年の記事「TechnicalDebtQuadrant」で、問題が負債かどうかを区別するより、「無謀（Reckless）か慎重（Prudent）か」「意図的（Deliberate）か無自覚（Inadvertent）か」で分ける方が有用だとしました。図に添えられた言葉と、当サイトによる要約は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 mb-4">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">図に添えられた言葉</th><th className="border border-slate-200 px-3 py-2 text-left">内容（当サイトの要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">無謀×意図的</td><td className="border border-slate-200 px-3 py-2">「We don&apos;t have time for design」（設計する時間がない）</td><td className="border border-slate-200 px-3 py-2">良い設計を知りながら、時間がないとして手早く雑に作る負債。Fowlerは、設計に時間をかけた方が速くなる地点を過小評価した結果であることが多いとしています</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">慎重×意図的</td><td className="border border-slate-200 px-3 py-2">「We must ship now and deal with consequences」（今は出荷し、影響には後で対処する）</td><td className="border border-slate-200 px-3 py-2">リリースを早める利点と返済の費用を比べたうえで、あえて負う負債</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">無謀×無自覚</td><td className="border border-slate-200 px-3 py-2">「What&apos;s Layering?」（レイヤー化とは何か）</td><td className="border border-slate-200 px-3 py-2">設計の知識が不足し、負債を負っていること自体に気付いていない状態</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">慎重×無自覚</td><td className="border border-slate-200 px-3 py-2">「Now we know how we should have done it」（どう作るべきだったか、今なら分かる）</td><td className="border border-slate-200 px-3 py-2">開発を通じて学んだ結果、後から最善の設計が分かる負債。Fowlerは、優れたチームでも避けられないとしています</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            この分類から分かるのは、技術的負債には担当者の知識不足だけでなく、事業上の判断や開発を通じた学習によって生じるものもあるという点です。Fowlerは、負債の比喩が技術者以外の人に説明する際に役立つとも述べており、経営層や事業部門と改修の優先順位を話し合う場面で使われています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">調査データで見る技術的負債</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-3">開発者の職場の不満：Stack Overflow Developer Survey 2024</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowが2024年5月19日〜6月20日に実施した開発者調査（有効回答65,437件、185か国）では、プロの開発者に「職場で最も不満を感じる会社の課題」を複数回答で尋ねています。回答者全体（28,251件）の上位は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 mb-4">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">選択肢</th><th className="border border-slate-200 px-3 py-2 text-right">回答者全体</th><th className="border border-slate-200 px-3 py-2 text-right">個人貢献者</th><th className="border border-slate-200 px-3 py-2 text-right">マネージャー</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">技術的負債の量</td><td className="border border-slate-200 px-3 py-2 text-right">62.4%</td><td className="border border-slate-200 px-3 py-2 text-right">62.3%</td><td className="border border-slate-200 px-3 py-2 text-right">62.4%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">構築に使う技術スタックの複雑さ</td><td className="border border-slate-200 px-3 py-2 text-right">32.9%</td><td className="border border-slate-200 px-3 py-2 text-right">33.5%</td><td className="border border-slate-200 px-3 py-2 text-right">29.1%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">デプロイに使う技術スタックの複雑さ</td><td className="border border-slate-200 px-3 py-2 text-right">32.3%</td><td className="border border-slate-200 px-3 py-2 text-right">32.7%</td><td className="border border-slate-200 px-3 py-2 text-right">30.0%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ツール・システムの信頼性</td><td className="border border-slate-200 px-3 py-2 text-right">31.5%</td><td className="border border-slate-200 px-3 py-2 text-right">31.6%</td><td className="border border-slate-200 px-3 py-2 text-right">31.2%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">回答件数</td><td className="border border-slate-200 px-3 py-2 text-right">28,251</td><td className="border border-slate-200 px-3 py-2 text-right">24,434</td><td className="border border-slate-200 px-3 py-2 text-right">3,735</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Stack Overflow Developer Survey 2024「Professional Developers」。選択肢名は当サイトによる和訳です。同ページの本文では「63%」と記載されていますが、本表はグラフの数値を掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            技術的負債の量は、2位の約2倍の割合で選ばれており、個人で開発を担う人とマネージャーの間で差がほとんどありません。なお、同調査の2025年版・2026年版では設問の内容が変わっており、技術的負債の選択肢がないため、年ごとの比較はできません。海外中心の調査であり、日本の開発現場にそのまま当てはまるとは限らない点にご留意ください。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">日本企業のレガシーシステム：経済産業省の委員会の調査</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省の「レガシーシステムモダン化委員会」の総括レポート（2025年5月28日、IPA掲載）は、約4,000社のユーザー企業とベンダー企業に実施したアンケート（回答799社、2024年12月17日〜2025年2月14日）の結果を掲載しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ユーザー企業の61%がレガシーシステムを保有しています（n=516）</li>
            <li>企業規模別では、大企業の保有率が74%で、中小企業より高い結果です（n=402）</li>
            <li>ベンダー企業側の課題として、技術者不足とともに「技術的負債であり新規育成に消極的」という点が挙げられています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同レポートは、レガシーシステムの要因を、技術の観点（技術の老朽化、システムの肥大化・複雑化、システムのブラックボックス化）と経営の観点（IT投資がされていない、古い制度としがらみ）に分けて整理しています。技術的負債はコードや設計の問題を表す比喩であり、レガシーシステムはそれに経営や体制の問題も加わった状態と捉えると、両者の関係が分かりやすくなります。
          </p>
        </section>

        <section id="measure" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイトで循環的複雑度を測定した結果</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            技術的負債の総額を測る方法はありませんが、変更しにくい箇所を見つける手がかりとして、循環的複雑度（McCabeの複雑度）がよく使われます。関数の中の分岐の数に1を足した値で、値が大きいほど処理の経路が多く、理解やテストが難しくなります。NISTの資料（SP 500-235）は、McCabeが提案した上限10には十分な裏付けがあり、15で運用して成功した例もあるものの、10を超える上限は経験豊富な担当者や充実したテスト計画などの条件がそろった案件に限るべきだとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、Pythonの標準ライブラリ（ast）だけで循環的複雑度を数えるプログラムを作成しました。数え方は、基本値1に、if・elif、for・while、except、条件式、and・orの演算子、内包表記のforとifをそれぞれ1ずつ加えるものです。NISTの資料の定義に沿っていますが、radonなど既存のツールの数え方とは一部異なります。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">サンプルコード：分岐を重ねた書き方と、表を引く書き方</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            地域と重さで送料を決める処理を、条件分岐を重ねた書き方と、料金表を引く書き方の2通りで作成し、測定しました（料金は説明用の値です）。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# 変更前：条件分岐を重ねた書き方（複雑度 14）
def shipping_fee_before(region, weight, member, coupon):
    if region == "honshu":
        if weight <= 2:   fee = 800
        elif weight <= 5: fee = 1000
        else:             fee = 1400
    elif region == "hokkaido" or region == "kyushu":
        ...（同じ形の分岐が続く）
    elif region == "okinawa":
        ...
    else:
        raise ValueError(region)
    if member and coupon:
        fee = 0
    elif member:
        fee = fee // 2
    return fee

# 変更後：料金表を引く書き方（複雑度 4 ＋ 補助関数 3）
FEES = {"honshu": (800, 1000, 1400), "hokkaido": (1000, 1300, 1700),
        "kyushu": (1000, 1300, 1700), "okinawa": (1300, 1700, 2200)}

def weight_band(weight):
    if weight <= 2:
        return 0
    if weight <= 5:
        return 1
    return 2

def shipping_fee_after(region, weight, member, coupon):
    if region not in FEES:
        raise ValueError(region)
    fee = FEES[region][weight_band(weight)]
    if member:
        fee = 0 if coupon else fee // 2
    return fee`}</code></pre>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 mb-2">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">関数</th><th className="border border-slate-200 px-3 py-2 text-right">循環的複雑度</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">shipping_fee_before（変更前）</td><td className="border border-slate-200 px-3 py-2 text-right">14</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">shipping_fee_after（変更後）</td><td className="border border-slate-200 px-3 py-2 text-right">4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">weight_band（変更後の補助関数）</td><td className="border border-slate-200 px-3 py-2 text-right">3</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月28日、当サイトで実行（Python 3.9.6、macOS）。上のコードは掲載用に一部を省略しています。複雑度は省略前の全文で測定しました。4地域×6通りの重さ×会員の有無×クーポンの有無の96通りで、変更前と変更後の結果が一致することを確認しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            変更前の関数は複雑度14で、NISTの資料が示す上限10を超えています。料金表を分けた変更後は、最も大きい関数でも4になりました。地域を追加する場合も、変更前は分岐を書き足す必要がありますが、変更後は表に1行を加えるだけで済みます。このように、動作を変えずに内部の構造を整える作業がリファクタリングであり、技術的負債の返済にあたります。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-3">参考：Python 3.9.6 標準ライブラリの関数の分布</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じプログラムで、Python 3.9.6の標準ライブラリ（テストコードなどを除く578ファイル、関数・メソッド14,460個）を測定しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 mb-2">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">循環的複雑度</th><th className="border border-slate-200 px-3 py-2 text-right">関数の数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1（分岐なし）</td><td className="border border-slate-200 px-3 py-2 text-right">6,958</td><td className="border border-slate-200 px-3 py-2 text-right">48.1%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2〜5</td><td className="border border-slate-200 px-3 py-2 text-right">5,568</td><td className="border border-slate-200 px-3 py-2 text-right">38.5%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6〜10</td><td className="border border-slate-200 px-3 py-2 text-right">1,255</td><td className="border border-slate-200 px-3 py-2 text-right">8.7%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">11〜15</td><td className="border border-slate-200 px-3 py-2 text-right">400</td><td className="border border-slate-200 px-3 py-2 text-right">2.8%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16〜20</td><td className="border border-slate-200 px-3 py-2 text-right">141</td><td className="border border-slate-200 px-3 py-2 text-right">1.0%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">21〜50</td><td className="border border-slate-200 px-3 py-2 text-right">130</td><td className="border border-slate-200 px-3 py-2 text-right">0.9%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">51以上</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2 text-right">0.1%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月28日、当サイトで実行（Python 3.9.6、macOS 付属の Command Line Tools）。test・tests・idle_test・lib2to3・site-packages の各フォルダは除外しています。割合は四捨五入のため、合計が100%にならない場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            中央値は2、上限の目安である10を超える関数は679個（4.7%）、15を超える関数は279個（1.9%）でした。最も値が大きかったのは正規表現の構文を解析する sre_parse モジュールの _parse 関数（120）で、日付文字列を解析する _strptime 関数（77）が続きます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            構文解析のように、処理の性質上どうしても分岐が多くなる関数もあり、複雑度が高いことがそのまま技術的負債を意味するわけではありません。Fowlerの考え方に沿えば、複雑度が高く、かつ変更の頻度も高い箇所が、返済を優先すべき候補になります。
          </p>
        </section>

        <section id="repay" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">技術的負債の返し方と優先順位</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Fowlerは、利息はそのコードを変更するときにだけ発生すると述べています。このため、問題のある箇所でもほとんど変更しなければ残しておくことができ、変更の多い箇所では問題を残さない姿勢が必要だとしています。経済産業省のDXレポート（簡易版）も、システムを機能ごとに評価して再構築を計画する考え方を示しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 mb-4">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">観点</th><th className="border border-slate-200 px-3 py-2 text-left">Martin Fowler（コードの単位）</th><th className="border border-slate-200 px-3 py-2 text-left">DXレポート簡易版（システムの機能の単位）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">変更が多い部分</td><td className="border border-slate-200 px-3 py-2">問題を残さず、優先して整理する</td><td className="border border-slate-200 px-3 py-2">頻繁に変更が発生する機能はクラウド上で再構築する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新しく必要になる部分</td><td className="border border-slate-200 px-3 py-2">変更のたびに少しずつ整理する</td><td className="border border-slate-200 px-3 py-2">変更される機能や新たに必要な機能は、適宜クラウドへ追加する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">不要な部分</td><td className="border border-slate-200 px-3 py-2">（記事では扱っていません）</td><td className="border border-slate-200 px-3 py-2">肥大化したシステムの中の不要な機能は廃棄する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ほとんど変更しない部分</td><td className="border border-slate-200 px-3 py-2">問題があっても残してよい</td><td className="border border-slate-200 px-3 py-2">あまり更新が発生しない機能は塩漬けにする</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Martin Fowler「TechnicalDebt」、経済産業省「レガシーシステムモダン化委員会について」（2024年9月12日、IPA掲載）に再掲された DXレポート（簡易版）の図。比較表は当サイトが両者を並べて作成したものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            コードと企業システムという対象の違いはありますが、「変更が多い部分から手を付け、変更しない部分は無理に直さない」という考え方は共通しています。現場で取り入れやすい方法としては、次のようなものが挙げられます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>機能追加やバグ修正のついでに、触る箇所を少しずつ整理する（Fowlerのいう段階的な返済）</li>
            <li>意図的に負債を負う場合は、理由と返す時期を記録し、課題管理に載せる</li>
            <li>循環的複雑度などの指標と変更履歴を組み合わせ、返済の候補を絞り込む</li>
            <li>命名や書き方の統一で新たな負債を増やさない（<Link href="/knowledge/coding-conventions/" className="text-blue-600 hover:underline">コーディング規約とは</Link>）</li>
            <li>短い周期で改善の時間を確保する開発の進め方を取り入れる（<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            返済の費用は正確に見積もれないため、どの方法でも一度に大規模な書き直しを計画するより、効果を確かめながら進める方が判断を誤りにくいと考えられます。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関わり</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            技術的負債への向き合い方は、応募先の開発環境を見極めるうえで確認しておきたい項目の一つです。当サイトの<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接の対策</Link>では、面接の最後の逆質問の例として「技術的負債に対して、普段どのように優先順位をつけて向き合っていますか？」を掲載しています。<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link>でも、技術的負債への取り組みやリファクタリングに割く時間を尋ねる例を紹介しています。Stack Overflowの調査で技術的負債が職場の不満の1位であったことを踏まえると、入社後の働き方に関わる確認事項といえます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            回答を聞く際は、本記事の4象限に当てはめると状況を整理しやすくなります。たとえば、意図的に負った負債を記録して返す時期を決めているのか、負債があること自体が把握されていないのかによって、入社後に求められる役割は異なります。自身の経験を説明する場面でも、「変更の多い箇所から返した」など、優先順位の根拠を添えて話すと判断の筋道が伝わりやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            30〜40代で<Link href="/career/tech-lead/" className="text-blue-600 hover:underline">テックリード</Link>などの立場を目指す場合、当サイトの解説ページでは、システム全体の設計判断と技術的負債の管理を役割の一つとして挙げています。Fowlerが述べるとおり、負債の比喩は技術者以外への説明に役立つため、改修の必要性を経営層や事業部門に説明する場面でも活用できます。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月28日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Ward Cunningham「The WyCash Portfolio Management System」（OOPSLA &apos;92 Experience Report）：<a href="http://c2.com/doc/oopsla92.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">http://c2.com/doc/oopsla92.html</a></li>
            <li>Martin Fowler「TechnicalDebt」（2019年5月21日）：<a href="https://martinfowler.com/bliki/TechnicalDebt.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://martinfowler.com/bliki/TechnicalDebt.html</a></li>
            <li>Martin Fowler「TechnicalDebtQuadrant」（2009年10月14日）：<a href="https://martinfowler.com/bliki/TechnicalDebtQuadrant.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://martinfowler.com/bliki/TechnicalDebtQuadrant.html</a></li>
            <li>Stack Overflow Developer Survey 2024「Professional Developers」：<a href="https://survey.stackoverflow.co/2024/professional-developers" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2024/professional-developers</a></li>
            <li>Stack Overflow Developer Survey 2024「Methodology」：<a href="https://survey.stackoverflow.co/2024/methodology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2024/methodology</a></li>
            <li>経済産業省「DXの現在地とレガシーシステム脱却に向けて レガシーシステムモダン化委員会総括レポート」（2025年5月28日、IPA掲載）：<a href="https://www.ipa.go.jp/disc/committee/begoj90000002xuk-att/legacy-system-modernization-committee-20250528-report.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/disc/committee/begoj90000002xuk-att/legacy-system-modernization-committee-20250528-report.pdf</a></li>
            <li>経済産業省「レガシーシステムモダン化委員会について」（2024年9月12日、IPA掲載）：<a href="https://www.ipa.go.jp/disc/committee/begoj90000002xuk-att/legacy-system-modernization-comittee-20240912-overview.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/disc/committee/begoj90000002xuk-att/legacy-system-modernization-comittee-20240912-overview.pdf</a></li>
            <li>IPA セミナー資料「レガシー刷新の勘どころ」（2019年3月26日）：<a href="https://www.ipa.go.jp/archive/files/000073572.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/archive/files/000073572.pdf</a></li>
            <li>NIST Special Publication 500-235「Structured Testing: A Testing Methodology Using the Cyclomatic Complexity Metric」（1996年）：<a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-235.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-235.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "DXとは", href: "/knowledge/dx/" },
              { name: "コーディング規約とは", href: "/knowledge/coding-conventions/" },
              { name: "アジャイル開発とは", href: "/knowledge/agile/" },
              { name: "技術面接の対策", href: "/knowledge/tech-interview/" },
              { name: "面接の逆質問", href: "/knowledge/reverse-questions/" },
              { name: "テックリードへのキャリア", href: "/career/tech-lead/" },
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
