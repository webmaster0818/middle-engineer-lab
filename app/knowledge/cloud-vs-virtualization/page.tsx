import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "クラウドと仮想化の違いとは？NISTの5つの特徴での見分け方と、サーバー集約の効果の試算【2027年】";
const DESCRIPTION =
  "クラウドと仮想化の違いを、技術と提供の形という観点で説明します。NISTの定義にある5つの特徴での見分け方、10台のサーバーをまとめた場合の試算、オンプレミスの仮想化とクラウドの選び方も整理します。";
const URL = "/knowledge/cloud-vs-virtualization/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "クラウドと仮想化の比較表" },
  { id: "nist", label: "NISTの5つの特徴で見分ける" },
  { id: "mechanism", label: "仮想化の仕組み：ハイパーバイザーの2つの種類" },
  { id: "simulation", label: "サーバーをまとめる効果の試算" },
  { id: "choose", label: "オンプレミスの仮想化とクラウドの選び方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "クラウドは必ず仮想化を使っていますか？",
    a: "必ずではありません。物理的なサーバーを丸ごと貸し出すクラウドのサービスもあります。Red Hatの解説も、クラウドの構成要素として、ベアメタル、仮想化、コンテナを挙げています。",
  },
  {
    q: "仮想化すれば、クラウドになりますか？",
    a: "仮想化だけでは不足します。利用者が自分で資源を追加できること、すぐに増減できること、利用量を計測できることなどの仕組みを加えると、クラウドの特徴を満たします。",
  },
  {
    q: "仮想サーバーとクラウドサーバーの違いは何ですか？",
    a: "仮想サーバーは、仮想化で作られたサーバーを指します。クラウドサーバーは、クラウドのサービスとして提供されるサーバーで、多くは仮想サーバーです。",
  },
  {
    q: "コンテナは仮想化の一種ですか？",
    a: "OSの部分を仮想化する技術と説明されます。仮想マシンと異なり、土台のOSの中心部分を共有するため、起動が速く、使う資源も少なくなります。",
  },
];

export default function CloudVsVirtualizationPage() {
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
          { name: "クラウドと仮想化の違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">クラウドと仮想化の違いとは？NISTの5つの特徴での見分け方と、サーバー集約の効果の試算</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2027年1月2日 | 公式資料の確認日: 2027年1月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】クラウドと仮想化の違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>仮想化は、1台の物理的なサーバーを、複数のサーバーのように分けて使う「技術」です。クラウドは、サーバーなどの資源を、ネットワーク経由で必要なときに必要な分だけ使えるようにした「提供の形」です。多くのクラウドは、仮想化の技術を土台にしています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・仮想化だけでは、利用者が自分で即座に増減でき、使った量を計測できる仕組みまでは備わりません</li>
              <li>・当サイトの試算では、混雑の時刻が異なる10台をまとめると、必要な処理能力の合計が約3分の1になりました</li>
              <li>・同じ時刻に混雑する10台では、まとめても約6％しか減りませんでした</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、2つの言葉の違いと関係を説明するものです。クラウドの種類は<Link href="/knowledge/saas-paas-iaas/" className="text-blue-600 hover:underline">SaaS・PaaS・IaaSの違い</Link>、仮想化に近い技術は<Link href="/knowledge/docker/" className="text-blue-600 hover:underline">Dockerとは</Link>で説明しています。
          </p>

        <DataNote
          surveyedAt="2027年1月2日"
          sources={[
            "NIST SP 800-145（IPA訳）、Red Hat、Google Cloud、Microsoft Learn",
            "総務省「令和7年版 情報通信白書」",
            "サーバー集約の試算は、当サイトがPythonで2027年1月2日に計算",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クラウドと仮想化の比較表</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">観点</th><th className="border border-slate-200 px-3 py-2 text-left">仮想化</th><th className="border border-slate-200 px-3 py-2 text-left">クラウド</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">何を指すか</td><td className="border border-slate-200 px-3 py-2">1台の機器を複数に分ける技術</td><td className="border border-slate-200 px-3 py-2">資源をネットワーク経由で提供する形</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な目的</td><td className="border border-slate-200 px-3 py-2">機器を効率よく使うこと</td><td className="border border-slate-200 px-3 py-2">必要なときに、必要な分だけ使えること</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機器の所有者</td><td className="border border-slate-200 px-3 py-2">自社で持つ場合が多い</td><td className="border border-slate-200 px-3 py-2">パブリッククラウドでは提供会社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">資源の追加</td><td className="border border-slate-200 px-3 py-2">管理者が設定し、不足すれば機器を購入</td><td className="border border-slate-200 px-3 py-2">利用者が画面やプログラムから追加</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">費用の形</td><td className="border border-slate-200 px-3 py-2">機器の購入費が中心</td><td className="border border-slate-200 px-3 py-2">パブリッククラウドでは利用量に応じた料金が中心</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">代表例</td><td className="border border-slate-200 px-3 py-2">Hyper-V、KVM</td><td className="border border-slate-200 px-3 py-2">Google Cloud、Microsoft Azure、AWS</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            Red Hatの解説も、<a href="https://www.redhat.com/ja/topics/cloud-computing/cloud-vs-virtualization" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">仮想化はテクノロジーで、クラウドは環境である</a>と説明しています。どちらかを選ぶ関係ではなく、クラウドの内部で仮想化が使われる関係です。
          </p>
        </section>

        <section id="nist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">NISTの5つの特徴で見分ける</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            米国国立標準技術研究所（NIST）の<a href="https://www.ipa.go.jp/security/reports/oversea/nist/ug65p90000019cp4-att/begoj9000000buyd.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">クラウドコンピューティングの定義</a>（IPAによる日本語訳）は、クラウドの基本的な特徴を5つ挙げています。自社のサーバーを仮想化しただけの環境と比べると、違いが分かります。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">クラウドの特徴</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">仮想化しただけの環境</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">オンデマンド・セルフサービス</td><td className="border border-slate-200 px-3 py-2">利用者が、提供者とやりとりせずに自分で設定できる</td><td className="border border-slate-200 px-3 py-2">管理者への依頼と作業が必要な場合が多い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">幅広いネットワークアクセス</td><td className="border border-slate-200 px-3 py-2">標準的な仕組みで、さまざまな機器から使える</td><td className="border border-slate-200 px-3 py-2">社内だけで使う構成もある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リソースの共用</td><td className="border border-slate-200 px-3 py-2">資源を集め、需要に応じて割り当て直す</td><td className="border border-slate-200 px-3 py-2">1台の中では共用する。複数台の共用には管理の仕組みが必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">スピーディな拡張性</td><td className="border border-slate-200 px-3 py-2">需要に応じて、すぐに増減できる</td><td className="border border-slate-200 px-3 py-2">持っている機器の範囲に限られる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">計測可能であること</td><td className="border border-slate-200 px-3 py-2">利用量を計測し、利用者にも示す</td><td className="border border-slate-200 px-3 py-2">別に仕組みを用意する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">左の2列はNISTの定義の要約、右の列は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            自社専用の設備でも、5つの特徴を満たせば「プライベートクラウド」に当たります。機器の場所ではなく、使い方の仕組みで区別する点が重要です。自社でクラウドの仕組みを作るソフトウェアには、<Link href="/knowledge/openstack/" className="text-blue-600 hover:underline">OpenStack</Link>があります。
          </p>
        </section>

        <section id="mechanism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仮想化の仕組み：ハイパーバイザーの2つの種類</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            仮想化では、ハイパーバイザーというソフトウェアが、CPUやメモリを仮想マシンに割り当てます。<a href="https://cloud.google.com/learn/what-is-a-virtual-machine?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Cloudの解説</a>は、ハイパーバイザーを2種類に分けています。
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">動く場所</th><th className="border border-slate-200 px-3 py-2 text-left">主な用途</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">タイプ1（ベアメタル型）</td><td className="border border-slate-200 px-3 py-2">物理的な機器の上で直接動く</td><td className="border border-slate-200 px-3 py-2">企業のデータセンター、クラウド</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">タイプ2（ホスト型）</td><td className="border border-slate-200 px-3 py-2">既存のOSの上で、アプリとして動く</td><td className="border border-slate-200 px-3 py-2">個人のパソコンでの開発やテスト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ資料によると、Google Cloudの仮想マシンは、KVMを基にしたハイパーバイザーで動いています。クラウドで借りる「サーバー1台」の多くは、この仮想マシンです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Windowsでは、Microsoftの<a href="https://learn.microsoft.com/ja-jp/windows-server/virtualization/hyper-v/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Hyper-V</a>がWindows ServerとWindowsに組み込まれています。仮想マシンはOSごと分けるのに対し、コンテナは土台のOSの中心部分を共有するため、より軽く動きます。
          </p>
        </section>

        <section id="simulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">サーバーをまとめる効果の試算</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            仮想化やクラウドで機器を減らせる理由は、サーバーごとに混雑する時刻が異なるためです。効果を確かめるため、架空の10台の負荷を作って計算しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>通常の時間帯の負荷は、1台の能力の5～25％</li>
            <li>1日に1時間だけ、70～90％まで上がる</li>
            <li>30日分を計算し、乱数を変えて200通り試す</li>
          </ul>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">条件</th><th className="border border-slate-200 px-3 py-2 text-left">別々に用意する場合</th><th className="border border-slate-200 px-3 py-2 text-left">まとめる場合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">混雑の時刻がサーバーごとに異なる</td><td className="border border-slate-200 px-3 py-2">8.9台分</td><td className="border border-slate-200 px-3 py-2">3.2台分（2.6～4.0台分）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10台とも同じ時刻に混雑する</td><td className="border border-slate-200 px-3 py-2">8.9台分</td><td className="border border-slate-200 px-3 py-2">8.4台分（8.2～8.7台分）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">「別々」は各サーバーの最大負荷の合計の平均、「まとめる」は同じ時刻の負荷の合計の最大値で、200通りの中央値（かっこ内は最小～最大）です。1台の能力を1として示しています。平均の利用率は17.7％でした。仮定の負荷による試算で、実際の環境の値ではありません。故障への備えや、仮想化による処理の負担は含みません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            混雑の時刻が異なる場合、必要な能力は約3分の1になりました。一方、全社員が朝に使うシステムだけを集めた場合のように、混雑が重なると効果は小さくなります。大勢の利用者の資源をまとめるクラウドは、時刻や業種の違いを生かしやすい形といえます。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">オンプレミスの仮想化とクラウドの選び方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">向いている形</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">利用量の増減が大きい、または予測できない</td><td className="border border-slate-200 px-3 py-2">パブリッククラウド</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">短期間の検証や、新しいサービスの立ち上げ</td><td className="border border-slate-200 px-3 py-2">パブリッククラウド</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">負荷が一定で、長期間使うことが決まっている</td><td className="border border-slate-200 px-3 py-2">自社の仮想化と費用を比較</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">データの保管場所や接続先に制約がある</td><td className="border border-slate-200 px-3 py-2">自社の仮想化、プライベートクラウド</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">部門ごとに自由に環境を作りたいが、社外には置けない</td><td className="border border-slate-200 px-3 py-2">プライベートクラウド</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。費用は、機器の代金だけでなく、電気代、保守、担当者の作業時間を含めて比べます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd111210.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">令和7年版 情報通信白書</a>によると、2024年にクラウドサービスを利用していた企業は80.6％です。自社の設備とクラウドを併用する企業もあるため、インフラの仕事では両方の知識が役立ちます。仕事の内容は<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアとは</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2027年1月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>NIST「クラウドコンピューティングの定義」（IPA訳）：<a href="https://www.ipa.go.jp/security/reports/oversea/nist/ug65p90000019cp4-att/begoj9000000buyd.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/security/reports/oversea/nist/ug65p90000019cp4-att/begoj9000000buyd.pdf</a></li>
            <li>Red Hat「クラウドと仮想化の違い」：<a href="https://www.redhat.com/ja/topics/cloud-computing/cloud-vs-virtualization" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.redhat.com/ja/topics/cloud-computing/cloud-vs-virtualization</a></li>
            <li>Google Cloud「仮想マシンとは」：<a href="https://cloud.google.com/learn/what-is-a-virtual-machine?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cloud.google.com/learn/what-is-a-virtual-machine?hl=ja</a></li>
            <li>Microsoft「Hyper-Vの概要」：<a href="https://learn.microsoft.com/ja-jp/windows-server/virtualization/hyper-v/overview" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows-server/virtualization/hyper-v/overview</a></li>
            <li>総務省「令和7年版 情報通信白書」クラウドサービス：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd111210.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd111210.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SaaS・PaaS・IaaSの違い", href: "/knowledge/saas-paas-iaas/" },
              { name: "OpenStackとは", href: "/knowledge/openstack/" },
              { name: "Dockerとは", href: "/knowledge/docker/" },
              { name: "インフラエンジニアとは", href: "/knowledge/infra-engineer/" },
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
