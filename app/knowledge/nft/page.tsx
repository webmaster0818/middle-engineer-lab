import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "NFTとは？仕組みと暗号資産との違い、著作権・税金の扱いを公式資料で解説【2026年】";
const DESCRIPTION =
  "NFT（非代替性トークン）の意味を国税庁の定義と技術標準ERC-721で確認し、暗号資産との違い、画像の保存場所、著作権、税金の扱いをご説明します。4つのNFTの記録内容を当サイトが読み取った結果も掲載しています。";
const URL = "/knowledge/nft/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "difference", label: "暗号資産（代替性トークン）との違い" },
  { id: "onchain", label: "ブロックチェーンには何が記録されているか" },
  { id: "use", label: "NFTの使い道" },
  { id: "copyright", label: "著作権との関係" },
  { id: "law", label: "日本の制度での扱い" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "NFTは何の略ですか？",
    a: "Non-Fungible Tokenの略で、日本語では非代替性トークンと呼びます。1つずつ区別され、同じものと交換できないトークンという意味です。",
  },
  {
    q: "NFTと暗号資産は同じですか？",
    a: "同じではありません。どちらもブロックチェーンを使いますが、NFTは1つずつ番号で区別されます。ただし、支払いに使われる実態があるなど、内容によっては暗号資産にあたる場合があります。",
  },
  {
    q: "NFTの画像をコピーできないのですか？",
    a: "画像ファイルのコピー自体を防ぐ仕組みではありません。NFTが示すのは、どの番号のトークンをどのアドレスが持っているかという記録です。",
  },
  {
    q: "NFTを売ったら確定申告は必要ですか？",
    a: "所得税の課税対象になる場合があります。申告が必要かどうかは所得の区分や金額、ほかの所得によって変わるため、税務署または税理士にご確認ください。",
  },
];

export default function NftPage() {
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
          { name: "NFTとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">NFTとは？仕組みと暗号資産との違い、著作権・税金の扱い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】NFTとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>NFT（Non-Fungible Token、非代替性トークン）は、ブロックチェーン上で、デジタルデータに唯一の性質を付与して真贋性を担保する機能や、取引履歴を追跡できる機能をもつトークンです（国税庁「NFTに関する税務上の取扱いについて」の説明）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・1つずつ番号が付いていて、同じものに交換できない点が、暗号資産のような代替性トークンとの違いです</li>
              <li>・ブロックチェーンに記録されるのは、番号・持ち主・情報の参照先が中心です。画像そのものが入っているとは限りません</li>
              <li>・NFTを買っても、紐づく作品の著作権を取得したことにはなりません。使える範囲は、販売サイトの規約などで確認が必要です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            NFTは、デジタルアートやゲームのアイテム、会員証、チケットなどに使われる技術です。本記事では投資対象としてではなく、技術と制度の面から整理します。特定のNFTの購入をおすすめするものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            土台となる技術は<Link href="/knowledge/blockchain/" className="text-blue-600 hover:underline">ブロックチェーンの仕組み</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "国税庁「NFTに関する税務上の取扱いについて（情報）」・タックスアンサー No.1525-2",
            "金融庁「事務ガイドライン 第三分冊：金融会社関係 16 暗号資産交換業者関係」",
            "Ethereum Improvement Proposals（ERC-721・ERC-20）・ethereum.org",
            "イーサリアムの公開ノードから当サイトが読み取った値（2026年12月23日）",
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

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">暗号資産（代替性トークン）との違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            イーサリアムには、トークンの作り方を定めた標準があります。NFTの代表的な標準がERC-721、代替性トークンの標準がERC-20です。両方の仕様書を比べると、違いがはっきりします。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">比較項目</th><th className="border border-slate-200 px-3 py-2 text-left">NFT（ERC-721）</th><th className="border border-slate-200 px-3 py-2 text-left">代替性トークン（ERC-20）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">区別のしかた</td><td className="border border-slate-200 px-3 py-2">1つずつ番号（tokenId）で区別する</td><td className="border border-slate-200 px-3 py-2">同じ種類なら、どれも同じものとして扱う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">持ち主の調べ方</td><td className="border border-slate-200 px-3 py-2">番号ごとに持ち主を返す機能（ownerOf）がある</td><td className="border border-slate-200 px-3 py-2">アドレスごとの残高を返す（balanceOf）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">小数の扱い</td><td className="border border-slate-200 px-3 py-2">小数の桁数を示す機能（decimals）は仕様にない</td><td className="border border-slate-200 px-3 py-2">小数の桁数を示す機能（decimals）を任意で持てる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">身近なたとえ</td><td className="border border-slate-200 px-3 py-2">座席番号の付いた指定席券</td><td className="border border-slate-200 px-3 py-2">どの1枚でも価値が同じ紙幣</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Ethereum Improvement Proposals「ERC-721」「ERC-20」。たとえは当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ERC-721の仕様書は、ERC-20ではNFTを管理するのに不十分だと説明しています。理由は、NFTが1つずつ異なるのに対し、ERC-20のトークンは同じ種類なら区別がないためです。
          </p>
        </section>

        <section id="onchain" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ブロックチェーンには何が記録されているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「NFTを買うと、画像がブロックチェーンに保存される」と説明されることがあります。実際にどうなっているかを確かめるため、当サイトは4つのNFTについて、1番のトークンの参照先（tokenURI）を読み取りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">NFT</th><th className="border border-slate-200 px-3 py-2 text-right">発行数（totalSupply）</th><th className="border border-slate-200 px-3 py-2 text-right">tokenURIの文字数</th><th className="border border-slate-200 px-3 py-2 text-left">参照先の種類</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">Bored Ape Yacht Club</td><td className="border border-slate-200 px-3 py-2 text-right">10,000</td><td className="border border-slate-200 px-3 py-2 text-right">55文字</td><td className="border border-slate-200 px-3 py-2">IPFS（ブロックチェーンの外にある分散型の保存先）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Azuki</td><td className="border border-slate-200 px-3 py-2 text-right">10,000</td><td className="border border-slate-200 px-3 py-2 text-right">55文字</td><td className="border border-slate-200 px-3 py-2">IPFS</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Doodles</td><td className="border border-slate-200 px-3 py-2 text-right">10,000</td><td className="border border-slate-200 px-3 py-2 text-right">55文字</td><td className="border border-slate-200 px-3 py-2">IPFS</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Loot</td><td className="border border-slate-200 px-3 py-2 text-right">7,779</td><td className="border border-slate-200 px-3 py-2 text-right">1,681文字</td><td className="border border-slate-200 px-3 py-2">データそのもの（ブロックチェーン上に直接記録）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">2026年12月23日に、イーサリアムの公開ノードから当サイトが読み取りました。仕組みの確認のために選んだ例で、購入をおすすめするものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            <strong>4つのうち3つは、記録されていたのが「ipfs://」で始まる55文字の参照先だけでした。</strong>作品名や画像の情報は、その参照先に置かれています。一方、Lootは情報そのものを文字データとしてブロックチェーンに書き込んでいました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            参照先が外部にある場合、そのデータが保存され続けるかどうかは、ブロックチェーンとは別の問題になります。ERC-721の仕様でも、参照先を返す機能（tokenURI）は必須ではなく、追加の機能という位置づけです。
          </p>
        </section>

        <section id="use" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">NFTの使い道</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ethereum.orgは、NFTの用途として次のような例を挙げています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>デジタルアート</li>
            <li>ゲーム内で所有できるアイテム</li>
            <li>イベントの参加や講座の修了を示す証明</li>
            <li>チケットの発行、コンテンツへのアクセスの制限</li>
            <li>現実の資産をトークンとして扱う仕組み</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            NFTに関連するセキュリティの問題は、フィッシング詐欺、スマートコントラクト（ブロックチェーン上のプログラム）の脆弱性、秘密鍵を誤って公開するなどの利用者のミスが多いと、同サイトは説明しています。
          </p>
        </section>

        <section id="copyright" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">著作権との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NFTの持ち主になることと、作品の著作権を持つことは別です。国税庁のFAQは、次のような取引の例を挙げています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            マーケットプレイスの利用規約上、デジタルアートの著作権は制作者に帰属し、著作権に係る利用許諾は制作者のみが行うことができる（問10の前提の要旨）
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            この例の購入者は、著作権の譲渡を受けておらず、SNSのアイコンに使うことだけを許諾されています。つまり、許諾された使い方以外は別に確認が必要です。商品化や広告に使いたい場合は、販売ページと利用規約で範囲を確認してください。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">日本の制度での扱い</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">暗号資産にあたるか</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            金融庁の事務ガイドラインは、「社会通念上、法定通貨や暗号資産を用いて購入又は売却を行うことができる物品等にとどまる」と考えられるものは、資金決済法の1号暗号資産の要件の1つ（代価の弁済のために不特定の者に対して使用できること）を満たさないとしています。その目安は次の2点です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>発行者等が、代金の支払いに使われない意図であることを、規約や商品説明などで明確にしている</li>
            <li>価格や数量、仕様から見て、支払いに使える要素が限られている（最小単位の価格が高額である、発行数量が限定的であるなど）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            ただし、実際に支払いに使われている場合などは暗号資産にあたることがあり、最終的には個別に判断されます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">税金の扱い</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">場面</th><th className="border border-slate-200 px-3 py-2 text-left">所得税の区分</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">自分で作ったデジタルアートを紐づけたNFTを売った</td><td className="border border-slate-200 px-3 py-2">雑所得または事業所得</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">買ったNFTを転売し、値上がり益と認められる</td><td className="border border-slate-200 px-3 py-2">譲渡所得（営利を目的として継続的に行う場合は雑所得または事業所得）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">仕事の対価としてNFTを受け取った</td><td className="border border-slate-200 px-3 py-2">事業所得、給与所得または雑所得</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">臨時・偶発的に受け取った</td><td className="border border-slate-200 px-3 py-2">一時所得</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">財産的価値のある資産と交換できないNFTの取引</td><td className="border border-slate-200 px-3 py-2">所得税の課税対象にならない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：国税庁タックスアンサー No.1525-2（令和8年4月1日現在法令等）、同「NFTに関する税務上の取扱いについて（FAQ）」（令和5年1月）。個別の判断は、税務署または税理士にご確認ください。</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            NFTを扱う開発では、画面を作る技術に加えて、スマートコントラクトの開発と検査、秘密鍵の管理、外部に置いたデータの保全といった知識が必要になります。面接では「NFTに詳しい」と伝えるより、どの情報をブロックチェーンに置き、どの情報を外部に置くかを、費用と安全性の面から説明できるほうが伝わります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            業界の特徴と求められる技術は、<Link href="/industry/web3/" className="text-blue-600 hover:underline">Web3・ブロックチェーン業界への転職ガイド</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国税庁「NFTに関する税務上の取扱いについて（情報）」（PDF）：<a href="https://www.nta.go.jp/law/joho-zeikaishaku/shotoku/shinkoku/0022012-080.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/law/joho-zeikaishaku/shotoku/shinkoku/0022012-080.pdf</a></li>
            <li>国税庁 No.1525-2 NFTやFTを用いた取引を行った場合の課税関係：<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1525-2.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1525-2.htm</a></li>
            <li>金融庁「事務ガイドライン 16 暗号資産交換業者関係」（PDF）：<a href="https://www.fsa.go.jp/common/law/guide/kaisya/16.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.fsa.go.jp/common/law/guide/kaisya/16.pdf</a></li>
            <li>ERC-721: Non-Fungible Token Standard（英語）：<a href="https://eips.ethereum.org/EIPS/eip-721" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://eips.ethereum.org/EIPS/eip-721</a></li>
            <li>ERC-20: Token Standard（英語）：<a href="https://eips.ethereum.org/EIPS/eip-20" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://eips.ethereum.org/EIPS/eip-20</a></li>
            <li>ethereum.org「非代替性トークン（NFT）」：<a href="https://ethereum.org/ja/nft/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ethereum.org/ja/nft/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ブロックチェーンの仕組み", href: "/knowledge/blockchain/" },
              { name: "Web3・ブロックチェーン業界への転職ガイド", href: "/industry/web3/" },
              { name: "フィンテックとは", href: "/knowledge/fintech/" },
              { name: "ソースコードの著作権", href: "/knowledge/source-code-copyright/" },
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
