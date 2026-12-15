import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ソースコードの著作権は誰のもの？会社・個人・受託開発の帰属と転職時の注意点を著作権法で整理【2026年】";
const DESCRIPTION =
  "ソースコードは著作権法のプログラムの著作物に当たり、業務で書いたコードの著作者は原則として会社です（15条2項）。個人開発・受託開発の帰属、IPAモデル契約の3案の違い、転職時の持ち出しやGitHub公開の注意点を条文で整理しました。";
const URL = "/knowledge/source-code-copyright/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "owner", label: "立場別：ソースコードの著作権の帰属（早見表）" },
  { id: "scope", label: "著作権で保護されるもの・されないもの" },
  { id: "work", label: "会社で書いたコードが会社のものになる条件（職務著作）" },
  { id: "contract", label: "受託開発の著作権：IPAモデル契約の3つの案" },
  { id: "career", label: "転職・退職のときに注意したいこと" },
  { id: "github", label: "GitHubで公開されたコードとOSSライセンス" },
  { id: "period", label: "保護期間と登録制度" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "会社で書いたソースコードは自分のものになりますか？",
    a: "業務として書いたコードの著作者は、契約や勤務規則に別段の定めがない限り会社です（著作権法第15条第2項）。書いた本人であっても、会社の許可なく持ち出したり公開したりすることはできません。",
  },
  {
    q: "業務時間外に個人で作ったアプリの著作権は会社に取られますか？",
    a: "会社の発意に基づかず、職務と関係なく作ったものであれば、著作者は本人です。ただし、会社の指示や業務の一部として作ったと評価される場合は会社が著作者になることがあります。就業規則の副業・知的財産の条項を確認し、会社の機材やコードを使わないようにしてください。",
  },
  {
    q: "受託開発で報酬を払えば、ソースコードの著作権は発注者のものになりますか？",
    a: "報酬の支払いだけで著作権が移るわけではありません。移すには契約で譲渡を定める必要があります。譲渡契約では、第27条・第28条の権利を明記しないと、譲渡した側に残ったものと推定されます（著作権法第61条第2項）。",
  },
  {
    q: "アルゴリズムに著作権はありますか？",
    a: "著作権法第10条第3項は、プログラムの著作物の保護は「解法」に及ばないとしており、解法は「プログラムにおける電子計算機に対する指令の組合せの方法」と定義されています。アルゴリズムそのものは著作権では保護されませんが、具体的なコードの表現は保護の対象になり得ます。特許権の対象になるかは別に検討が必要です。",
  },
];

export default function SourceCodeCopyrightPage() {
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
          { name: "ソースコードの著作権" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ソースコードの著作権は誰のもの？会社・個人・受託開発の帰属と転職時の注意点を著作権法で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ソースコードの著作権は誰にあるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>会社の業務として書いたソースコードの著作者は、契約や就業規則に別の定めがない限り、会社です（著作権法第15条第2項）。業務と関係なく個人で書いたコードは本人が著作者になり、受託開発では、契約で決めない限り、開発した側に著作権が残ります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・保護されるのはコードの「表現」で、プログラム言語・規約・解法（アルゴリズム）には保護が及びません（第10条第3項）</li>
              <li>・著作権は創作した時点で発生し、登録や©表示は必要ありません（第17条第2項）</li>
              <li>・在職中に業務で書いたコードは、自分が書いたものでも、会社の許可なく転職先へ持ち込んだりGitHubで公開したりできません</li>
              <li>・受託開発の契約で著作権を譲り受ける場合は、第27条・第28条の権利も契約書に明記する必要があります（第61条第2項）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            ソースコードの権利は、誰が書いたかだけでなく、どの立場で書いたかによって変わります。転職活動では、ポートフォリオに載せてよいコードの範囲や、退職時に返却・削除するデータの判断にも関わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、2026年12月15日に e-Gov 法令API（v2）で取得した著作権法の条文（2026年6月24日施行版）、IPA（情報処理推進機構）の「情報システム・モデル取引・契約書」、GitHubの公式ドキュメントを確認し、立場ごとの帰属と注意点を整理しました。法律相談に代わるものではないため、具体的な争いがある場合は弁護士・弁理士にご相談ください。
          </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "著作権法 第2条・第10条・第15条・第17条・第27条・第51条・第53条・第61条・第65条・第76条の2・第119条（e-Gov 法令API v2、2026年6月24日施行版）",
            "IPA 情報システム・モデル取引・契約書（受託開発・条文抜き出し版）第45条",
            "GitHub Docs リポジトリのライセンス",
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

        <section id="owner" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">立場別：ソースコードの著作権の帰属（早見表）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">書いた立場</th><th className="border border-slate-200 px-3 py-2 text-left">著作者・著作権者</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th><th className="border border-slate-200 px-3 py-2 text-left">例外・確認点</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">会社員が業務で書いた</td><td className="border border-slate-200 px-3 py-2">会社</td><td className="border border-slate-200 px-3 py-2">第15条第2項（職務著作）</td><td className="border border-slate-200 px-3 py-2">契約・勤務規則に別段の定めがあれば、それに従う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社員が業務外で個人的に書いた</td><td className="border border-slate-200 px-3 py-2">本人</td><td className="border border-slate-200 px-3 py-2">第2条・第17条</td><td className="border border-slate-200 px-3 py-2">会社の発意で、職務として作ったと評価されないか。就業規則の副業・知的財産の条項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">フリーランスが受託して書いた</td><td className="border border-slate-200 px-3 py-2">原則は受託者本人</td><td className="border border-slate-200 px-3 py-2">第17条</td><td className="border border-slate-200 px-3 py-2">契約に著作権の譲渡条項があれば発注者に移る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発会社が受託して作った</td><td className="border border-slate-200 px-3 py-2">原則は開発会社</td><td className="border border-slate-200 px-3 py-2">第15条第2項・第17条</td><td className="border border-slate-200 px-3 py-2">契約の著作権条項（IPAモデル契約のA・B・C案など）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">派遣社員が派遣先の業務で書いた</td><td className="border border-slate-200 px-3 py-2">契約と、誰の発意・業務として作られたかで判断</td><td className="border border-slate-200 px-3 py-2">第15条第2項</td><td className="border border-slate-200 px-3 py-2">派遣契約・就業条件の知的財産の条項を確認</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">在籍出向中に出向先で書いた</td><td className="border border-slate-200 px-3 py-2">出向契約と、誰の発意・業務として作られたかで判断</td><td className="border border-slate-200 px-3 py-2">第15条第2項</td><td className="border border-slate-200 px-3 py-2">出向契約書・出向規程の知的財産の条項を確認</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">複数人で共同して作り、分けられない</td><td className="border border-slate-200 px-3 py-2">共有</td><td className="border border-slate-200 px-3 py-2">第65条</td><td className="border border-slate-200 px-3 py-2">行使には全員の合意が必要（第65条第2項）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（2026年12月15日）。条文番号はいずれも著作権法です。個別の帰属は、契約と作成の経緯によって変わります。</p>
        </section>

        <section id="scope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">著作権で保護されるもの・されないもの</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            著作権法第2条第1項第10号の2は、プログラムを「電子計算機を機能させて一の結果を得ることができるようにこれに対する指令を組み合わせたものとして表現したもの」と定義し、第10条第1項第9号は「プログラムの著作物」を著作物の例に挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            一方、第10条第3項は、保護が「その著作物を作成するために用いるプログラム言語、規約及び解法に及ばない」としています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-left">著作権の保護</th><th className="border border-slate-200 px-3 py-2 text-left">条文上の位置づけ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ソースコードの具体的な記述</td><td className="border border-slate-200 px-3 py-2">創作性があれば対象</td><td className="border border-slate-200 px-3 py-2">プログラムの著作物（第10条第1項第9号）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プログラム言語そのもの（文法や記号の体系）</td><td className="border border-slate-200 px-3 py-2">対象外</td><td className="border border-slate-200 px-3 py-2">プログラム言語（第10条第3項第1号）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">特定のプログラムでの言語の用法についての特別の約束</td><td className="border border-slate-200 px-3 py-2">対象外</td><td className="border border-slate-200 px-3 py-2">規約（同項第2号）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">指令の組合せの方法（アルゴリズム）</td><td className="border border-slate-200 px-3 py-2">対象外</td><td className="border border-slate-200 px-3 py-2">解法（同項第3号）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">設計書・仕様書・マニュアルの文章や図</td><td className="border border-slate-200 px-3 py-2">創作性があれば対象</td><td className="border border-slate-200 px-3 py-2">言語の著作物・図形の著作物（第10条第1項第1号・第6号）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成。誰が書いても同じになる短い記述や、定型的な処理は、創作性が認められず保護されないことがあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            つまり、同じアルゴリズムを自分で一から実装することは、著作権法だけを見れば禁止されていません。ただし、特許権や秘密保持契約は別の問題です。前の会社で知った非公開の仕様や設計を使う場合は、契約上の義務に反しないかも確認してください。
          </p>
        </section>

        <section id="work" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社で書いたコードが会社のものになる条件（職務著作）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            著作権法第15条第2項の条文は次のとおりです。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            法人等の発意に基づきその法人等の業務に従事する者が職務上作成するプログラムの著作物の著作者は、その作成の時における契約、勤務規則その他に別段の定めがない限り、その法人等とする。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            条件を分けると、次の4つです。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>法人等の発意に基づくこと</li>
            <li>法人等の業務に従事する者が作成すること</li>
            <li>職務上作成すること</li>
            <li>作成した時点の契約・勤務規則に別段の定めがないこと</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            文章などの著作物について定めた第15条第1項には、「法人等が自己の著作の名義の下に公表するもの」という条件がありますが、プログラムを対象とする第2項にはこの条件がありません。公表していない社内システムのコードでも、上の条件を満たせば会社が著作者になります。著作者が会社になるため、書いた本人に著作者人格権（氏名表示権や同一性保持権）も生じません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            勤務時間外に自宅で書いたコードでも、会社の指示で担当業務として作ったものであれば、職務上の作成と評価される可能性があります。個人開発を続ける場合は、会社の機材・コード・データを使わず、開発の記録を分けておくことをお勧めします。個人開発の進め方は<Link href="/knowledge/side-project/" className="text-blue-600 hover:underline">サイドプロジェクト</Link>でご説明しています。
          </p>
        </section>

        <section id="contract" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受託開発の著作権：IPAモデル契約の3つの案</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.ipa.go.jp/archive/digital/model/ug65p90000001lgm-att/000079611.doc" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">IPAの「情報システム・モデル取引・契約書」</a>（受託開発、民法改正を踏まえた第一版の見直し整理反映版）の第45条は、納入物の著作権について3つの案を示しています。甲は発注者（ユーザ）、乙は開発会社（ベンダ）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">案</th><th className="border border-slate-200 px-3 py-2 text-left">新しく作ったプログラムの著作権</th><th className="border border-slate-200 px-3 py-2 text-left">汎用的に利用できるプログラム</th><th className="border border-slate-200 px-3 py-2 text-left">移転の時期</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">A案</td><td className="border border-slate-200 px-3 py-2">ベンダに帰属</td><td className="border border-slate-200 px-3 py-2">ベンダに帰属</td><td className="border border-slate-200 px-3 py-2">移転しない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">B案</td><td className="border border-slate-200 px-3 py-2">ユーザに移転</td><td className="border border-slate-200 px-3 py-2">ベンダに残る</td><td className="border border-slate-200 px-3 py-2">個別契約の委託料が完済されたとき</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">C案</td><td className="border border-slate-200 px-3 py-2">ユーザとベンダの共有（持分均等）</td><td className="border border-slate-200 px-3 py-2">ベンダに残る</td><td className="border border-slate-200 px-3 py-2">委託料の完済時または検収完了時から選択</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「ソフトウェア開発委託基本モデル契約書 条文抜き出し版」第45条。ユーザまたは第三者が以前から持っていた著作物の著作権などは、各案で対象から除かれます。表は当サイトがまとめました。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">「著作権を譲渡する」だけでは足りない理由</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            著作権法第61条第2項は、譲渡契約で「第二十七条又は第二十八条に規定する権利が譲渡の目的として特掲されていないときは、これらの権利は、譲渡した者に留保されたものと推定する」と定めています。第27条は翻訳・翻案などの権利で、プログラムの改変に関わります。モデル契約の条文にも「著作権法第27条及び第28条の権利を含む」と書かれています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            フリーランスとして契約する場合は、次の点を契約前に確認してください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>著作権が移るかどうか、移る場合はいつか（納品時・検収時・入金時）</li>
            <li>第27条・第28条の権利が含まれているか</li>
            <li>以前から使っている自作ライブラリが譲渡の対象から除かれているか</li>
            <li>著作者人格権を行使しない旨の条項があるか</li>
            <li>実績としてポートフォリオに掲載してよいか</li>
          </ul>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・退職のときに注意したいこと</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">行為</th><th className="border border-slate-200 px-3 py-2 text-left">著作権の面での考え方</th><th className="border border-slate-200 px-3 py-2 text-left">安全な進め方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">業務で書いたコードを個人のPCやクラウドにコピーして退職する</td><td className="border border-slate-200 px-3 py-2">著作権者である会社の許可がない複製に当たるおそれがある</td><td className="border border-slate-200 px-3 py-2">退職前に業務データを返却・削除し、持ち出さない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">前職のコードを転職先の製品に組み込む</td><td className="border border-slate-200 px-3 py-2">複製・翻案に当たるおそれがあり、転職先も巻き込む</td><td className="border border-slate-200 px-3 py-2">仕様から新しく書き起こす。非公開情報は使わない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務のコードをGitHubの公開リポジトリに置く</td><td className="border border-slate-200 px-3 py-2">複製・公衆送信に当たるおそれがある</td><td className="border border-slate-200 px-3 py-2">公開しない。説明は文章と自作の図で行う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">職務経歴書に担当機能や使用技術を書く</td><td className="border border-slate-200 px-3 py-2">事実の記載であり、コードの複製ではない</td><td className="border border-slate-200 px-3 py-2">秘密保持の範囲を確認し、顧客名や非公開の数値を伏せる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">個人開発のコードを見せる</td><td className="border border-slate-200 px-3 py-2">本人が著作者であれば問題になりにくい</td><td className="border border-slate-200 px-3 py-2">使ったライブラリのライセンス表示を守る</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成。「おそれがある」は、許可や契約の有無で結論が変わることを示しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            著作権法第119条第1項は、著作権を侵害した者への罰則を10年以下の拘禁刑もしくは1,000万円以下の罰金、またはその併科と定めています（除外される行為があります）。また、著作権とは別に、秘密保持契約や営業秘密の問題になる場合もあります。退職時に署名する書面の確認点は<Link href="/knowledge/non-compete/" className="text-blue-600 hover:underline">競業避止義務と転職</Link>をご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            業務のコードを見せられない場合のポートフォリオの作り方は<Link href="/knowledge/portfolio/" className="text-blue-600 hover:underline">ポートフォリオの見せ方</Link>と<Link href="/knowledge/github-showcase/" className="text-blue-600 hover:underline">GitHubの見せ方</Link>にまとめています。
          </p>
        </section>

        <section id="github" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">GitHubで公開されたコードとOSSライセンス</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公開されているコードを自由に使えるとは限りません。<a href="https://docs.github.com/ja/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GitHubの公式ドキュメント</a>は、ライセンスがない場合について「デフォルトの著作権法が適用されます。つまり、ソースコードについては作者があらゆる権利を留保し、ソースコードの複製、配布、派生物の作成は誰にも許可されない」と説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ライセンスの記載がないリポジトリのコードは、作者に許可を得るまで製品に組み込まない</li>
            <li>ライセンスがある場合は、著作権表示の保持やソースコードの開示など、条件を確認する</li>
            <li>自分のコードを公開するときは、使ってよい範囲が伝わるようにLICENSEファイルを置く</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ライセンスの種類と分類は<Link href="/knowledge/oss/" className="text-blue-600 hover:underline">OSSとは</Link>で、AIが生成したコードの扱いは<Link href="/knowledge/ai-driven-development/" className="text-blue-600 hover:underline">AI駆動開発</Link>でご説明しています。
          </p>
        </section>

        <section id="period" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保護期間と登録制度</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">条文</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">権利の発生</td><td className="border border-slate-200 px-3 py-2">創作した時。登録などの手続きは不要</td><td className="border border-slate-200 px-3 py-2">第17条第2項・第51条第1項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">個人が著作者の場合の保護期間</td><td className="border border-slate-200 px-3 py-2">著作者の死後70年</td><td className="border border-slate-200 px-3 py-2">第51条第2項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">団体名義の著作物の保護期間</td><td className="border border-slate-200 px-3 py-2">公表後70年（創作後70年以内に公表されなければ、創作後70年）</td><td className="border border-slate-200 px-3 py-2">第53条第1項</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">創作年月日の登録</td><td className="border border-slate-200 px-3 py-2">プログラムの著作物は、創作後6か月以内に登録を受けられる。登録した日に創作があったと推定される</td><td className="border border-slate-200 px-3 py-2">第76条の2</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：著作権法（2026年12月15日時点、e-Gov 法令API v2）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            登録をしなくても権利は発生します。登録は、いつ創作したかなどを後で示しやすくするための制度です。日常の開発では、Gitのコミット履歴や契約書を残しておくことが、作成の経緯を説明する材料になります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov 法令API v2 著作権法（2026年12月15日時点）：<a href="https://laws.e-gov.go.jp/api/2/law_data/345AC0000000048?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/345AC0000000048?asof=2026-12-15</a></li>
            <li>IPA「情報システム・モデル取引・契約書」ソフトウェア開発委託基本モデル契約書 条文抜き出し版（Word）：<a href="https://www.ipa.go.jp/archive/digital/model/ug65p90000001lgm-att/000079611.doc" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/archive/digital/model/ug65p90000001lgm-att/000079611.doc</a></li>
            <li>GitHub Docs「リポジトリのライセンス」：<a href="https://docs.github.com/ja/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.github.com/ja/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "OSSとは", href: "/knowledge/oss/" },
              { name: "競業避止義務と転職", href: "/knowledge/non-compete/" },
              { name: "GitHubの見せ方", href: "/knowledge/github-showcase/" },
              { name: "出向とは", href: "/knowledge/shukko/" },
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
