import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "ISPとは？意味・回線事業者との違い・役割｜FTTH 4,167万契約の内訳と電気通信事業法の原文で確認【2026年】";
const DESCRIPTION =
  "ISP（インターネットサービスプロバイダ）の意味、回線事業者・光コラボとの違い、IPアドレス割り当てやDNSなどの役割を、電気通信事業法の条文、JPNIC・NTT東日本の公式説明、総務省のFTTH契約数（2026年6月末）で解説します。";
const URL = "/knowledge/isp/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "ISPの定義と電気通信事業法上の位置づけ" },
  { id: "line-vs-isp", label: "回線事業者とISPの違い・光コラボの仕組み" },
  { id: "role", label: "ISPの役割：IPアドレス・接続認証・DNS" },
  { id: "data", label: "【独自集計】総務省データで見るFTTH契約数と事業者別シェア" },
  { id: "operators", label: "ISPを含む電気通信事業者とIPアドレス管理指定事業者の数" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "ISPとプロバイダは同じ意味ですか？",
    a: "同じ意味で使われています。ISPはInternet Service Providerの略で、日本語では「インターネットサービスプロバイダ」または「プロバイダ」と呼ばれます。NTT東日本の公式ページでも「ISP事業者」と「プロバイダ」の両方の表記が使われています。",
  },
  {
    q: "光回線を契約すればISPとの契約は不要ですか？",
    a: "契約形態によって異なります。NTT東西のフレッツ光は回線のサービスで、インターネット接続にはISPとの契約が別に必要です。光コラボ事業者の場合は、契約先が光コラボ事業者になり、ISPの機能を一体で提供する事業者もあります。契約前に各社の提供条件をご確認ください。",
  },
  {
    q: "ISPを始めるには許可が必要ですか？",
    a: "電気通信事業法に基づき、総務大臣の登録（第9条）または届出（第16条）が必要です。総務省の参入マニュアルでは、一定規模を超える回線設備を設置する場合は登録、自社で回線設備を持たずに他社の回線を再販する場合などは届出と整理されています。",
  },
  {
    q: "IPv6 IPoEを使うには何が必要ですか？",
    a: "NTT東日本のフレッツ光の場合、IPv6 IPoEに対応したISPへの申込と、ISPへの申込とは別に「フレッツ・v6オプション」の申込が必要です。フレッツ 光クロスや一部の光ネクストのプランでは、フレッツ・v6オプション相当の機能があらかじめ提供されています。",
  },
];

export default function IspPage() {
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
          { name: "ISPとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">ISPとは？意味・回線事業者との違い・役割を総務省データと法令の原文で確認</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】ISPとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>ISP（Internet Service Provider、インターネットサービスプロバイダ）は、利用者の端末や家庭・企業のネットワークをインターネットにつなぐ接続サービスを提供する事業者です。光回線などの「回線」を提供する事業者とは役割が分かれており、ISPはIPアドレスの割り当てや接続認証、DNSなどを担います。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・総務省の「電気通信事業参入マニュアル［追補版］」では、ISPは登録または届出が必要な電気通信事業の例として明記されています。</li>
              <li>・日本のIPアドレスは IANA→APNIC→JPNIC→IPアドレス管理指定事業者（ISPなど）→利用者 の順に分配されます（JPNIC）。指定事業者は2026年11月時点で525者です。</li>
              <li>・総務省の四半期データ（2026年6月末）では、FTTH 4,167万契約のうち54.5％（2,269万）が卸電気通信役務を利用して提供されています。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「ISP」は、光回線やモバイル回線を契約するときに必ず出てくる用語です。ただし、現在は回線とプロバイダを1社でまとめて契約する形態（光コラボレーションモデルなど）が広がっているため、ISPが何を担っているのかが見えにくくなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、電気通信事業法の条文（e-Gov 法令API v2で取得）、総務省の公表資料、JPNIC・NTT東日本の公式説明だけを根拠に、ISPの定義・回線事業者との違い・技術的な役割を整理しました。あわせて、総務省「電気通信サービスの契約数及びシェアに関する四半期データ」の最新公表分（令和8年度第1四半期、2026年9月25日公表）から、FTTHの契約数と事業者別シェアを当サイトで表にまとめています。ネットワークエンジニアとしてISPで働く場合に関係する法令上の義務も最後に紹介します。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "総務省 四半期データ（令和8年度第1四半期）",
            "総務省 情報通信白書 令和8年版",
            "電気通信事業法（e-Gov 法令API v2）",
            "JPNIC IPアドレス管理の基礎知識・統計",
            "NTT東日本 フレッツ光公式",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">ISPの定義と電気通信事業法上の位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ISPは、インターネットへの接続サービスを提供する事業者を指す一般的な呼び方です。電気通信事業法には「ISP」という用語そのものの定義はありませんが、同法第2条で定義される「電気通信事業」に該当し、事業を始める前に総務大臣の登録または届出が必要になります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">電気通信事業法 第2条（定義）の該当部分</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            三 電気通信役務　電気通信設備を用いて他人の通信を媒介し、その他電気通信設備を他人の通信の用に供することをいう。<br />四 電気通信事業　電気通信役務を他人の需要に応ずるために提供する事業（放送法（昭和二十五年法律第百三十二号）第百十八条第一項に規定する放送局設備供給役務に係る事業を除く。）をいう。<br />五 電気通信事業者　電気通信事業を営むことについて、第九条の登録を受けた者及び第十六条第一項（同条第二項の規定により読み替えて適用する場合を含む。）の規定による届出をした者をいう。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：電気通信事業法（昭和59年法律第86号）第2条。e-Gov 法令API v2で2026年12月23日時点の現行条文（2026年5月27日施行の改正反映版）を取得。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の「電気通信事業参入マニュアル［追補版］」（令和5年1月30日改定）は、「登録又は届出が必要な電気通信事業」に一般的に該当する役務として、加入電話・携帯電話・FTTH・DSL・CATVなどと並べて<strong>ISP</strong>を挙げています。また、これらの役務の卸・再販を行う場合も登録または届出が必要とされています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">登録と届出の違い（参入マニュアルの整理）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">電気通信回線設備</th><th className="border border-slate-200 px-3 py-2 text-left">規模</th><th className="border border-slate-200 px-3 py-2 text-left">必要な手続</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">端末系伝送路設備の設置区域が一の市町村を超える、または中継系伝送路設備の設置区間が一の都道府県を超える</td><td className="border border-slate-200 px-3 py-2">登録（第9条）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">あり</td><td className="border border-slate-200 px-3 py-2">上記に該当しない（例：同一市区町村内のCATVアクセスサービス）</td><td className="border border-slate-200 px-3 py-2">届出（第16条）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">なし</td><td className="border border-slate-200 px-3 py-2">他社の電気通信サービスの再販、サーバやルータ等の伝送路設備以外の機器のみで提供する場合</td><td className="border border-slate-200 px-3 py-2">届出（第16条）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「電気通信事業参入マニュアル［追補版］」p.4「（３）登録又は届出が必要な電気通信事業」の表を当サイトで要約。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            つまり、自社で広域に光ファイバーなどの回線設備を持つ大手は「登録」、自社で回線を持たずに他社の回線を借りてサーバやルータでインターネット接続を提供するISPは「届出」に当たるのが一般的な整理です。個別の事業がどちらに当たるかは事業内容によって異なるとマニュアル自体も注記しています。
          </p>
        </section>

        <section id="line-vs-isp" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">回線事業者とISPの違い・光コラボの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            光回線でインターネットを使う場合、利用者と事業者の間には大きく「回線（アクセス回線）」と「インターネット接続（ISP）」の2つの役割があります。NTT東日本のフレッツ光は前者を提供するサービスで、インターネットに接続するにはISPとの契約が別に必要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            NTT東日本の公式ページ（フレッツ 光クロス、フレッツ 光ネクスト「IPv6アドレスを用いたインターネット接続」について）では、IPv6 IPoE接続について「ISP事業者さまへのお申し込みとは別に、当社が提供する『フレッツ・v6オプション』をお申し込みいただく必要があります」と説明しており、回線側の申込とISP側の申込が分かれていることが確認できます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">光コラボレーションモデル（光コラボ）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省の会議資料「光コラボレーションモデルってなあに？」（ドラフト版、問合先：一般社団法人テレコムサービス協会）は、光コラボを「NTT東西から光回線を借り受けた電気通信事業者（光コラボ事業者）が、自社のサービスとしてオプションサービスと合わせることなどにより光回線を提供するモデル」と説明しています。同資料のポイントは次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>光コラボ事業者がサービス提供元（契約先）となる。</li>
            <li>NTT東西が提供するフレッツ光は光コラボではない。</li>
            <li>フレッツ光から光コラボへの「転用」では、フレッツ光の契約が解約となり、契約先がNTT東西から光コラボ事業者に変わる。転用前の図には「別途インターネットプロバイダ事業者とのプロバイダ契約があります」と注記されている。</li>
            <li>転用時は、利用中のメールアドレスが使えなくなったり、プロバイダの契約解除料（違約金）がかかったりする場合がある。</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">当サイトによる整理</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">回線事業者（例：NTT東西のフレッツ光）</th><th className="border border-slate-200 px-3 py-2 text-left">ISP</th><th className="border border-slate-200 px-3 py-2 text-left">光コラボ事業者</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">主な役割</td><td className="border border-slate-200 px-3 py-2">光ファイバーなどのアクセス回線を提供</td><td className="border border-slate-200 px-3 py-2">インターネットへの接続、IPアドレスの割り当て、接続認証、DNSなど</td><td className="border border-slate-200 px-3 py-2">NTT東西から借り受けた回線を自社サービスとして提供（ISPを兼ねる事業者もある）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用者との契約</td><td className="border border-slate-200 px-3 py-2">回線の契約</td><td className="border border-slate-200 px-3 py-2">プロバイダ契約</td><td className="border border-slate-200 px-3 py-2">回線（コラボ光）の契約</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">根拠資料</td><td className="border border-slate-200 px-3 py-2">NTT東日本 フレッツ光公式</td><td className="border border-slate-200 px-3 py-2">JPNIC、NTT東日本</td><td className="border border-slate-200 px-3 py-2">総務省会議資料</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">表は上記の公式資料をもとに当サイトが作成したものです。光コラボ事業者がISPの機能まで一体で提供するかどうかは事業者ごとに異なるため、契約前に各社の提供条件をご確認ください。</p>
        </section>

        <section id="role" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ISPの役割：IPアドレス・接続認証・DNS</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">1. IPアドレスの割り当て</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            JPNIC（日本ネットワークインフォメーションセンター）の「IPアドレス管理の基礎知識」によると、IPアドレスはTCP/IPネットワーク上で通信相手を識別するための番号です。日本国内では、アジア太平洋地域を管理するAPNICから「JPNICを介してIPアドレス管理指定事業者と呼ばれるISPへ切り分けられ、ISPは自ら持っているパイの中から実際のネットワークへIPアドレスを分配します」と説明されています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>IANA（ICANN）</li>
            <li>APNIC（地域インターネットレジストリ：RIR）</li>
            <li>JPNIC（国別インターネットレジストリ：NIR）</li>
            <li>IPアドレス管理指定事業者（ローカルインターネットレジストリ：LIR）</li>
            <li>エンドユーザー</li>
          </ol>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JPNIC「インターネット用語1分解説～割り振り(Allocation)、割り当て(Assignment)とは～」。上位から下位への再分配用の分配を「割り振り」、指定事業者から利用者への分配を「割り当て」と呼びます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            JPNICの「IPアドレス管理の基礎知識」によると、IPv4は32ビットで約43億個あり、IANAの未使用在庫は2011年2月3日に、APNIC/JPNICの新規在庫は2011年4月15日になくなっています。IPv6は128ビットで、アドレス数はおよそ3.4×10の38乗とされています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">2. 接続認証（PPPoE）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            JPNICの用語解説によると、PPPoE（PPP over Ethernet）はPPPの機能をEthernet上で利用できるようにしたプロトコルで、PPPの機能には「ユーザーの認証やIPアドレスの割り当て等が含まれます」。NTT東日本の公式ページでも、IPv6 PPPoEでは「PPPoE接続の都度、ISP事業者さまからIPv6アドレスが割り当てられます」とされ、ISPが指定する接続用のID・パスワードを機器に設定する必要があると説明されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">3. DNS（名前解決）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            JPNICは、キャッシュDNSサーバを「DNSクライアントからドメイン名に関する問い合わせ依頼を受け」、権威DNSサーバに繰り返し問い合わせて結果を回答するDNSサーバと説明し、キャッシュDNSサーバは「社内ネットワークやプロバイダー、クラウド事業者など、さまざまな場所で運用されています」としています。ISPは契約者向けにこのキャッシュDNSサーバを運用する役割も担っています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">IPv4 PPPoE方式とIPv6 IPoE方式の違い</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">PPPoE（トンネル接続方式）</th><th className="border border-slate-200 px-3 py-2 text-left">IPoE（ネイティブ接続方式）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">仕組み（JPNIC）</td><td className="border border-slate-200 px-3 py-2">エンドユーザーと回線事業者の間で、PPPによりパケットをカプセル化してEthernetなどで流すトンネリングを行ったうえで、IPパケットをISPに転送</td><td className="border border-slate-200 px-3 py-2">エンドユーザーのIPパケットを、直接回線事業者の設備を通してISPまで転送（RFC894で規定）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アドレスの割り当て（NTT東日本・IPv6の場合）</td><td className="border border-slate-200 px-3 py-2">PPPoE接続の都度、ISPからIPv6アドレスが割り当てられる</td><td className="border border-slate-200 px-3 py-2">ISP等への申込に応じて、フレッツ網から接続事業者のIPv6アドレスがあらかじめ割り当てられる（利用者の設定は不要）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">利用者側の準備（NTT東日本・IPv6の場合）</td><td className="border border-slate-200 px-3 py-2">IPv6 PPPoE対応アダプターと、ISP指定のID・パスワードの設定が必要</td><td className="border border-slate-200 px-3 py-2">ISPへの申込とは別に「フレッツ・v6オプション」の申込が必要（一部プランは相当機能を標準提供）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JPNIC「IP over Ethernetとは」「PPPoEとは」、NTT東日本「『IPv6アドレスを用いたインターネット接続』について」。速度の違いについては公式資料で一律の数値が示されていないため、当サイトでは記載していません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ネットワークの階層構造で整理すると、IPアドレスはネットワーク層、PPPoEやEthernetはその下の層の話です。各層の役割は<Link href="/knowledge/osi-model/" className="text-blue-600 hover:underline">OSI参照モデルの解説</Link>でまとめています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">【独自集計】総務省データで見るFTTH契約数と事業者別シェア</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省「電気通信サービスの契約数及びシェアに関する四半期データの公表（令和8年度第1四半期（6月末））」（2026年9月25日公表）の別紙から、FTTH（光回線）に関する数値を当サイトで抜き出して表にしました。2026年12月23日時点で、総務省の四半期データ掲載ページに載っている最新の公表分です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">FTTH契約数の推移（単位：万契約）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">時点</th><th className="border border-slate-200 px-3 py-2 text-right">FTTH契約数</th><th className="border border-slate-200 px-3 py-2 text-right">固定系ブロードバンド全体</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2022年3月末</td><td className="border border-slate-200 px-3 py-2 text-right">3,778</td><td className="border border-slate-200 px-3 py-2 text-right">4,487</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2023年3月末</td><td className="border border-slate-200 px-3 py-2 text-right">3,967</td><td className="border border-slate-200 px-3 py-2 text-right">4,629</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024年3月末</td><td className="border border-slate-200 px-3 py-2 text-right">4,055</td><td className="border border-slate-200 px-3 py-2 text-right">5,129</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2025年3月末</td><td className="border border-slate-200 px-3 py-2 text-right">4,125</td><td className="border border-slate-200 px-3 py-2 text-right">5,203</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2026年3月末</td><td className="border border-slate-200 px-3 py-2 text-right">4,148</td><td className="border border-slate-200 px-3 py-2 text-right">5,237</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2026年6月末</td><td className="border border-slate-200 px-3 py-2 text-right">4,167</td><td className="border border-slate-200 px-3 py-2 text-right">5,257</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省 四半期データ 別紙「固定系ブロードバンドサービスの契約数の推移」「ＦＴＴＨの契約数の推移」のグラフの数値。2022年度第4四半期（2023年3月末）以前の固定系ブロードバンドには、ワイヤレス固定ブロードバンドの契約数が含まれていない点に注意が必要です。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">FTTH契約数の内訳と事業者別シェア（2026年6月末）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-left">数値</th><th className="border border-slate-200 px-3 py-2 text-left">備考</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">FTTH契約数</td><td className="border border-slate-200 px-3 py-2">4,167万</td><td className="border border-slate-200 px-3 py-2">前期比＋0.5％、前年同期比＋1.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">うち卸電気通信役務を利用して提供される契約</td><td className="border border-slate-200 px-3 py-2">2,269万（54.5％）</td><td className="border border-slate-200 px-3 py-2">回線を他社から借りてサービスを提供する形態</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">うちNTT東西の卸（サービス卸）を利用する契約</td><td className="border border-slate-200 px-3 py-2">1,750万（42.0％）</td><td className="border border-slate-200 px-3 py-2">NTT東西の提供するFTTHの卸売サービス</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">卸を利用しない契約（当サイト算出）</td><td className="border border-slate-200 px-3 py-2">1,898万</td><td className="border border-slate-200 px-3 py-2">4,167万－2,269万</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">固定系ブロードバンドに占めるFTTHの比率（当サイト算出）</td><td className="border border-slate-200 px-3 py-2">約79.3％</td><td className="border border-slate-200 px-3 py-2">4,167万÷5,257万</td></tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">シェアの見方</th><th className="border border-slate-200 px-3 py-2 text-left">上位事業者とシェア</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">設備設置事業者別（卸の提供分を含む）</td><td className="border border-slate-200 px-3 py-2">NTT東西 56.2％、KDDIグループ 10.7％、ソニーネットワークコミュニケーションズ 4.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">サービス提供主体別（卸の提供を受けて最終利用者に提供する事業者を含む）</td><td className="border border-slate-200 px-3 py-2">NTTドコモ 17.7％、NTT東西 14.4％、ソフトバンク 12.1％、KDDIグループ 9.8％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省 四半期データ 別紙「③ＦＴＴＨ」の本文。比率・算出値以外はすべて総務省の記載どおりです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            設備を持つ事業者で見るとNTT東西が56.2％を占める一方、利用者と契約している事業者で見るとNTT東西は14.4％にとどまり、NTTドコモやソフトバンクが上位に入ります。光回線の過半数が卸を利用した契約であることから、当サイトでは「回線を持つ会社」と「利用者が契約する会社（多くはISPの機能も提供）」が別であるケースが一般的になっていると読み取っています。ただし、総務省の四半期データにはISP単体の契約数やシェアは掲載されていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、情報通信白書（令和8年版）によると、2023年度末の光ファイバの整備率（世帯カバー率）は97.09％です。
          </p>
        </section>

        <section id="operators" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ISPを含む電気通信事業者とIPアドレス管理指定事業者の数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ISPは電気通信事業者の一部です。情報通信白書（令和8年版）によると、2025年度末の電気通信事業者数は2万7,808者（登録事業者342者、届出事業者2万7,466者）で、前年度に引き続き増加傾向となっています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年度末</th><th className="border border-slate-200 px-3 py-2 text-right">電気通信事業者数</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">2017</td><td className="border border-slate-200 px-3 py-2 text-right">19,079</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2018</td><td className="border border-slate-200 px-3 py-2 text-right">19,818</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2019</td><td className="border border-slate-200 px-3 py-2 text-right">20,947</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2020</td><td className="border border-slate-200 px-3 py-2 text-right">21,913</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2021</td><td className="border border-slate-200 px-3 py-2 text-right">23,111</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2022</td><td className="border border-slate-200 px-3 py-2 text-right">24,272</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2023</td><td className="border border-slate-200 px-3 py-2 text-right">25,534</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2024</td><td className="border border-slate-200 px-3 py-2 text-right">26,642</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2025</td><td className="border border-slate-200 px-3 py-2 text-right">27,808</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「情報通信白書 令和8年版」図表Ⅱ-1-2-4「電気通信事業者数の推移」（出典表記：情報通信統計データベース）。当サイトで計算すると、2017年度末から2025年度末までの増加率は約45.8％、2025年度末の事業者のうち届出事業者は約98.8％です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            電気通信事業者の大半が届出事業者であることは、前述の参入マニュアルの整理（自社で広域の回線設備を持たない事業者は届出）と整合しています。ただし、この数にはISP以外の事業者も含まれるため、ISPの数そのものではありません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">IPアドレス管理指定事業者数（JPNIC統計）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">2026年11月時点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">IPアドレス管理指定事業者数</td><td className="border border-slate-200 px-3 py-2">525</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">JPNICからIPv6アドレスの割り振りを受けている指定事業者数</td><td className="border border-slate-200 px-3 py-2">375</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">IPv6の割り振りを受けている比率（当サイト算出）</td><td className="border border-slate-200 px-3 py-2">約71.4％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：JPNIC「JPNICが管理するIPアドレス・AS番号・IRRサービスに関する統計」（最終更新：2026年12月3日）。指定事業者はJPNICからIPアドレスの割り振りを受ける事業者で、JPNICはこれを「IPアドレス管理指定事業者と呼ばれるISP」と説明していますが、ISP以外の組織が含まれる可能性もあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            参考として、同白書によると2024年度の電気通信業売上高は16.2兆円で、インターネットアクセス（ISP、FTTH等）を含む「固定データ伝送」は4.2兆円（25.8％）です。また、全国の消費生活センター等と総務省が受け付けた苦情・相談等の内訳（2024年4月～2025年3月受付分から無作為抽出）では、「プロバイダサービス」は2.7％、「FTTHサービス」は23.2％でした。白書は、FTTH回線と一体的に提供されるISPサービスが「プロバイダサービス」のみに計上されている可能性があると注記しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ISPの業務は、ネットワークの設計・構築、IPアドレスやDNSサーバの管理、接続認証設備や網終端装置の運用、障害対応など、インフラ系エンジニアの仕事と重なります。ネットワークの基礎知識は<Link href="/skill/network/" className="text-blue-600 hover:underline">ネットワークスキルの解説</Link>、職種全体の位置づけは<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの解説</Link>、24時間体制の監視や保守については<Link href="/knowledge/operation-maintenance/" className="text-blue-600 hover:underline">運用・保守の解説</Link>をご覧ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ISPで働く場合に関係する電気通信事業法の規定</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>第3条（検閲の禁止）</strong>：「電気通信事業者の取扱中に係る通信は、検閲してはならない。」</li>
            <li><strong>第4条（秘密の保護）</strong>：電気通信事業に従事する者は、在職中に知り得た他人の秘密を守らなければならず、「その職を退いた後においても、同様とする」とされています。転職後も守秘義務が続く点は、ISP出身者が理解しておくべき事項です。</li>
            <li><strong>第45条（電気通信主任技術者）</strong>：電気通信事業者は、事業用電気通信設備の工事、維持及び運用に関する事項を監督させるため、電気通信主任技術者資格者証の交付を受けている者のうちから電気通信主任技術者を選任しなければならない（小規模な設備など総務省令で定める場合を除く）とされています。</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：電気通信事業法 第3条・第4条・第45条（e-Gov 法令API v2で取得、2026年12月23日確認）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ISPでのネットワーク運用経験は、クラウドのネットワーク設計やWebサービスの基盤運用にも応用しやすい経験です。キャリアの広げ方は<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニアの解説</Link>や<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニアの解説</Link>も参考にしてください。求人票でISPの経験が評価されるかどうかは企業や職種によって異なるため、応募先ごとに確認されることをおすすめします。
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
            <li>総務省「電気通信サービスの契約数及びシェアに関する四半期データの公表（令和8年度第1四半期（6月末））」：<a href="https://www.soumu.go.jp/menu_news/s-news/01kiban04_02000283.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/menu_news/s-news/01kiban04_02000283.html</a></li>
            <li>同 別紙（PDF）：<a href="https://www.soumu.go.jp/main_content/001093189.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001093189.pdf</a></li>
            <li>同 参考（用語、PDF）：<a href="https://www.soumu.go.jp/main_content/001093191.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/001093191.pdf</a></li>
            <li>総務省「電気通信サービスの契約数及びシェアに関する四半期データ」掲載ページ：<a href="https://www.soumu.go.jp/main_sosiki/joho_tsusin/kyousouhyouka/data.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/joho_tsusin/kyousouhyouka/data.html</a></li>
            <li>総務省「情報通信白書 令和8年版」第Ⅱ部 第1章 第2節（PDF）：<a href="https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n2120000.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n2120000.pdf</a></li>
            <li>総務省「電気通信事業参入マニュアル［追補版］」（令和5年1月30日改定、PDF）：<a href="https://www.soumu.go.jp/main_content/000477428.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000477428.pdf</a></li>
            <li>総務省 会議資料「光コラボレーションモデルってなあに？」（PDF）：<a href="https://www.soumu.go.jp/main_content/000561377.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000561377.pdf</a></li>
            <li>e-Gov 法令検索「電気通信事業法」：<a href="https://laws.e-gov.go.jp/law/359AC0000000086" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/359AC0000000086</a></li>
            <li>e-Gov 法令API v2（電気通信事業法の条文取得に使用）：<a href="https://laws.e-gov.go.jp/api/2/law_data/359AC0000000086" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/359AC0000000086</a></li>
            <li>JPNIC「IPアドレス管理の基礎知識」：<a href="https://www.nic.ad.jp/ja/ip/admin-basic.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nic.ad.jp/ja/ip/admin-basic.html</a></li>
            <li>JPNIC「割り振り(Allocation)、割り当て(Assignment)とは」：<a href="https://www.nic.ad.jp/ja/basics/terms/allocation-assignment.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nic.ad.jp/ja/basics/terms/allocation-assignment.html</a></li>
            <li>JPNIC「PPPoEとは」：<a href="https://www.nic.ad.jp/ja/basics/terms/pppoe.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nic.ad.jp/ja/basics/terms/pppoe.html</a></li>
            <li>JPNIC「IP over Ethernetとは」：<a href="https://www.nic.ad.jp/ja/basics/terms/ipoe.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nic.ad.jp/ja/basics/terms/ipoe.html</a></li>
            <li>JPNIC「キャッシュDNSサーバとは」：<a href="https://www.nic.ad.jp/ja/basics/terms/cache-dns-server.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nic.ad.jp/ja/basics/terms/cache-dns-server.html</a></li>
            <li>JPNIC「JPNICが管理するIPアドレス・AS番号・IRRサービスに関する統計」：<a href="https://www.nic.ad.jp/ja/stat/ip/20261204.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nic.ad.jp/ja/stat/ip/20261204.html</a></li>
            <li>NTT東日本「『IPv6アドレスを用いたインターネット接続』について」：<a href="https://flets.com/next/ipv6/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://flets.com/next/ipv6/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "OSI参照モデルの7層とTCP/IPの対応", href: "/knowledge/osi-model/" },
              { name: "ネットワークスキルの解説", href: "/skill/network/" },
              { name: "インフラエンジニアとは", href: "/knowledge/infra-engineer/" },
              { name: "運用・保守の仕事", href: "/knowledge/operation-maintenance/" },
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
              { name: "Webエンジニアとは", href: "/knowledge/web-engineer/" },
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
