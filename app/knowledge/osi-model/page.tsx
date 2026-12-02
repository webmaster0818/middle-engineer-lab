import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "OSI参照モデルの7層とTCP/IPの対応｜X.200とRFC 1122の原文、curlの出力で確かめる【2026年】";
const DESCRIPTION =
  "OSI参照モデルの7層の役割を、ISO/IEC 7498-1と同一の本文であるITU-T X.200から整理し、RFC 1122のTCP/IP 4層との対応を表にしました。当サイトがmacOSで実行したcurl・dig・ncの出力を層ごとに対応付け、IPA試験シラバスでの扱いも集計しています。";
const URL = "/knowledge/osi-model/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "standard", label: "OSI参照モデルを定める規格（X.200とISO/IEC 7498-1）" },
  { id: "layers", label: "7層の名称・役割・代表的なプロトコルと機器" },
  { id: "tcpip", label: "TCP/IP（RFC 1122の4層）との対応" },
  { id: "curl", label: "curl -v の出力を層ごとに読む（当サイト実行）" },
  { id: "other-commands", label: "dig・nc・ping・ifconfig で各層を確かめる（当サイト実行）" },
  { id: "limits", label: "階層モデルの限界（RFC 3439の指摘）" },
  { id: "syllabus", label: "情報処理技術者試験のシラバスでの扱い（当サイト集計）" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const layers = [
  {
    no: "第7層",
    name: "アプリケーション層",
    en: "Application Layer",
    role: "アプリケーションプロセスがOSI環境にアクセスするための唯一の手段を提供します。最上位の層であり、上位の層との境界はありません（7.1.2.1）。",
    proto: "HTTP、SMTP、DNS、FTP、SSH",
    device: "プロキシサーバ、ゲートウェイ（アプリケーション層で中継するもの）",
  },
  {
    no: "第6層",
    name: "プレゼンテーション層",
    en: "Presentation Layer",
    role: "アプリケーション間で交換するデータの表現を共通化し、構文の違いを意識せずに済むようにします。利用する抽象構文に対して、互いに受け入れられる転送構文を選びます（7.2.2.1〜7.2.2.3）。",
    proto: "TCP/IPには独立した層がありません（文字コードやデータ形式の取り決めは各アプリケーションのプロトコルが扱います）",
    device: "―",
  },
  {
    no: "第5層",
    name: "セション層",
    en: "Session Layer",
    role: "プレゼンテーション層の実体どうしが対話を組織化・同期し、データ交換を管理するための手段を提供します。セション接続の確立、秩序立ったデータ交換、秩序立った解放を行います（7.3.2.1）。",
    proto: "TCP/IPには独立した層がありません",
    device: "―",
  },
  {
    no: "第4層",
    name: "トランスポート層",
    en: "Transport Layer",
    role: "セション層の実体の間で透過的なデータ転送を提供し、信頼性と費用対効果のある転送をどう実現するかを上位から隠します。プロトコルはエンドツーエンドで働き、経路選択や中継は扱いません（7.4.2.1〜7.4.2.4）。",
    proto: "TCP、UDP",
    device: "（中継機器は原則として下位3層で働きます。6.5.2.4）",
  },
  {
    no: "第3層",
    name: "ネットワーク層",
    en: "Network Layer",
    role: "トランスポート層の実体の間の伝送手段を提供し、経路選択と中継をトランスポート層から見えなくします。複数のサブネットワークを直列・並列に使う場合も含みます（7.5.2.1〜7.5.2.3）。",
    proto: "IP（IPv4・IPv6）、ICMP、IGMP",
    device: "ルータ、レイヤー3（L3）スイッチ",
  },
  {
    no: "第2層",
    name: "データリンク層",
    en: "Data Link Layer",
    role: "ネットワーク層の実体の間のデータリンク接続の確立・維持・解放とデータ転送の手段を提供します。物理層で起こりうる誤りを検出し、場合によっては訂正します（7.6.2.1〜7.6.2.2）。",
    proto: "イーサネット、Wi-Fi（IEEE 802.11）、ARP（RFC 1122ではリンク層の章で扱われます）",
    device: "スイッチングハブ（L2スイッチ）、ブリッジ",
  },
  {
    no: "第1層",
    name: "物理層",
    en: "Physical Layer",
    role: "データリンク層の実体の間でビットを伝送するための物理的接続を活性化・維持・非活性化する、機械的・電気的・機能的・手続き的な手段を提供します（7.7.2）。",
    proto: "ケーブル・コネクタ・信号の規格（例：イーサネットの物理層規格）",
    device: "リピータ、ハブ",
  },
];

const tcpipRows = [
  { osi: "第7層 アプリケーション層", tcpip: "アプリケーション層", note: "RFC 1122に「OSI参照モデルの上位2層（プレゼンテーション層とアプリケーション層）の機能を実質的に合わせたもの」と明記されています" },
  { osi: "第6層 プレゼンテーション層", tcpip: "アプリケーション層", note: "同上" },
  { osi: "第5層 セション層", tcpip: "（RFC 1122には記載なし）", note: "RFC 1122はセション層との対応に触れていません。一般的な解説ではアプリケーション層に含める整理が多く、当サイトの表もこれに倣っています" },
  { osi: "第4層 トランスポート層", tcpip: "トランスポート層", note: "主なプロトコルとしてTCPとUDPの2つが挙げられています" },
  { osi: "第3層 ネットワーク層", tcpip: "インターネット層", note: "IP・ICMP・IGMPがこの層のプロトコルとされています。IPはOSIのコネクションレス型ネットワークプロトコルの手本になったと記載されています" },
  { osi: "第2層 データリンク層", tcpip: "リンク層", note: "直接つながったネットワークとやり取りするためのプロトコルで、「リンク層またはメディアアクセス層のプロトコル」と呼ぶと記載されています" },
  { osi: "第1層 物理層", tcpip: "リンク層（RFC 1122は物理層を区別していません）", note: "RFC 1122は物理層に言及しておらず、リンク層の下に含めるのは当サイトの対応付けです" },
];

const curlRows = [
  { line: "* Host example.com:443 was resolved. ／ * IPv6: … ／ * IPv4: …", layer: "名前解決（DNS＝第7層のプロトコル）の結果", reading: "通信の前に、ホスト名からIPアドレス（第3層のアドレス）を得た段階です。IPv6とIPv4のアドレスがそれぞれ2つ返っています" },
  { line: "* Trying [2606:4700:…]:443... ／ * Connected to example.com (…) port 443", layer: "第3層（IPv6）・第4層（TCP）", reading: "IPv6アドレスの443番ポートへTCP接続を試み、接続が確立した段階です。アドレスが第3層、ポート番号と接続の確立が第4層にあたります" },
  { line: "* ALPN: curl offers h2,http/1.1", layer: "TLSの拡張（第7層のプロトコルの選択）", reading: "TLSのハンドシェイクの中で、この後に使うアプリケーション層のプロトコル（HTTP/2またはHTTP/1.1）を提示しています（RFC 7301）" },
  { line: "* (304) (OUT), TLS handshake, Client hello (1): ～ Finished (20):", layer: "TLS（TCPとHTTPの間）", reading: "暗号化した通信路を作るための手順です。OSIのどの層にあたるかは規格で決まっていません（後述）" },
  { line: "* SSL connection using TLSv1.3 / AEAD-CHACHA20-POLY1305-SHA256", layer: "TLS", reading: "TLS 1.3で、暗号スイートはAEAD-CHACHA20-POLY1305-SHA256に決まりました" },
  { line: "* Server certificate: ～ * SSL certificate verify ok.", layer: "TLS", reading: "サーバ証明書の名前（CN=example.com）と有効期限、発行者を確認し、検証に成功しています" },
  { line: "* ALPN: server accepted h2 ／ * using HTTP/2", layer: "第7層（HTTP/2）", reading: "サーバがHTTP/2を受け入れ、以降の通信はHTTP/2で行われます" },
  { line: "> GET / HTTP/2 ～ > Accept: */*", layer: "第7層（HTTPリクエスト）", reading: "curlが送ったリクエストです。「>」で始まる行が送信、「<」で始まる行が受信です" },
  { line: "< HTTP/2 200 ～ < alt-svc: …", layer: "第7層（HTTPレスポンス）", reading: "ステータスコード200とレスポンスヘッダーです。server: cloudflare から、応答したのがCDNのサーバであることが分かります" },
  { line: "{ [577 bytes data]", layer: "第7層のデータ（TLS・TCPで運ばれたもの）", reading: "レスポンス本文を受信した記録です" },
];

const syllabusRows = [
  { exam: "ITパスポート試験", ver: "Ver.6.5", basic: "2", other: "―", where: "ネットワークアーキテクチャの項で、7層の名称が用語例に挙がっています" },
  { exam: "基本情報技術者試験", ver: "Ver.9.2", basic: "6", other: "―", where: "7層の各層の機能、接続装置と層の対応、TCP/IPと7階層の対比が目標・説明に含まれています" },
  { exam: "応用情報技術者試験", ver: "Ver.7.2", basic: "6", other: "―", where: "基本情報技術者試験と同様の構成で掲載されています" },
  { exam: "ネットワークスペシャリスト試験", ver: "Ver.4.1", basic: "0", other: "「OSIモデル」1回", where: "ネットワークシステムの設計の「要求される知識」に「OSIモデルにおける上位層サービスに関する知識」とあります" },
];

const faqs = [
  {
    q: "OSI参照モデルとは何ですか？",
    a: "異なるシステムどうしが通信するための機能を7つの層に分けて整理した参照モデルです。ITU-T勧告X.200（1994年7月1日承認）と、同一の本文であるISO/IEC 7498-1:1994で定められています。ISOの公開データでは、ISO/IEC 7498-1:1994は1984年版（ISO 7498:1984）を置き換えた規格として登録されており、2026年12月3日時点で後継の版は登録されていません。ISOの公開データにある概要には、このモデルは実装仕様を意図したものではないと記載されています。",
  },
  {
    q: "OSI参照モデルとTCP/IPの違いは何ですか？",
    a: "OSI参照モデルは7層、TCP/IPはRFC 1122でアプリケーション層・トランスポート層・インターネット層・リンク層の4層に整理されています。RFC 1122には、TCP/IPのアプリケーション層はOSIの上位2層（プレゼンテーション層とアプリケーション層）の機能を実質的に合わせたものと記載されています。セション層と物理層についてはRFC 1122に対応の記載がないため、当サイトの対応表では一般的な整理に倣って、セション層をアプリケーション層、物理層をリンク層に含めています。",
  },
  {
    q: "TLS（SSL）は何層にあたりますか？",
    a: "規格で決まった対応はありません。TLS 1.3を定めるRFC 8446は、下位のトランスポートに求めるのは信頼性があり順序が保たれたデータの流れだけと説明しており、TCPの上、HTTPなどのアプリケーション層のプロトコルの下で動きます。解説によって第5層・第6層・第4層と第7層の間などと扱いが分かれるため、当サイトでは「TCPとHTTPの間」と表記しています。",
  },
  {
    q: "実務でOSI参照モデルは使いますか？",
    a: "機器や障害の説明で層の番号が使われます。たとえば、IPAの基本情報技術者試験シラバス（Ver.9.2）には「レイヤー2（L2）スイッチ」「レイヤー3（L3）スイッチ」が用語例として挙がっており、接続装置の機能がどの層に対応するかを理解することが目標とされています。一方で、RFC 3439は、層を増やすと層の間の依存が生じて複雑さが増しやすいと指摘しています。当サイトでは、OSI参照モデルを実装の手順ではなく、機能を切り分けて考えるための共通語として理解することをおすすめしています。",
  },
  {
    q: "OSI参照モデルは試験に出ますか？",
    a: "当サイトがIPAのシラバス（2026年12月3日取得）を集計したところ、「OSI基本参照モデル」という語は、ITパスポート試験（Ver.6.5）で2回、基本情報技術者試験（Ver.9.2）で6回、応用情報技術者試験（Ver.7.2）で6回出現しました。ネットワークスペシャリスト試験（Ver.4.1）では0回で、「OSIモデル」という表記が1回ありました。出題の有無や頻度はシラバスからは分からないため、過去問題もあわせてご確認ください。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";
const pre = "bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6";
const ext = "text-blue-600 hover:underline";

export default function OsiModelPage() {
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
          { name: "OSI参照モデル" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          OSI参照モデルの7層とTCP/IPの対応｜X.200とRFC 1122の原文、curlの出力で確かめる
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】OSI参照モデルの7層とTCP/IPとの対応</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>OSI参照モデルは、通信の機能を上から順にアプリケーション層（第7層）、プレゼンテーション層（第6層）、セション層（第5層）、トランスポート層（第4層）、ネットワーク層（第3層）、データリンク層（第2層）、物理層（第1層）の7つに分けたモデルです（ITU-T X.200／ISO/IEC 7498-1）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・TCP/IPはRFC 1122でアプリケーション層・トランスポート層・インターネット層・リンク層の4層に整理されており、TCP/IPのアプリケーション層はOSIの上位2層を合わせたものと記載されています</li>
              <li>・代表的なプロトコルは、第7層がHTTP・DNS、第4層がTCP・UDP、第3層がIP・ICMPです。機器は、ルータが第3層、L2スイッチが第2層で働きます</li>
              <li>・当サイトがmacOSで実行した curl -v の出力では、TCP接続（第3・4層）→TLSのハンドシェイク→HTTP/2の送受信（第7層）の順に記録が並びます。第1・2層は curl の出力には現れません</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          OSI参照モデルは、ネットワークエンジニアやインフラエンジニアの面接、情報処理技術者試験で繰り返し問われる基礎知識です。本記事では、各層の役割を規格の原文（ITU-T勧告X.200）から要約し、TCP/IPとの対応はインターネットの標準文書であるRFC 1122の記載をもとに整理しました。あわせて、当サイトがmacOS 26.5.2で実際に実行したコマンドの出力を、どの行がどの層にあたるかに対応付けてご説明します。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={["ITU-T勧告X.200（07/94）", "ISO 公開データ（ISO/IEC 7498-1:1994）", "RFC 1122・RFC 3439・RFC 8446", "IPA 情報処理技術者試験シラバス", "当サイトによるコマンド実行結果（macOS）"]}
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

        <section id="standard" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OSI参照モデルを定める規格（X.200とISO/IEC 7498-1）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OSI参照モデル（正式名称は「Open Systems Interconnection - Basic Reference Model: The basic model」）は、ITU-T（国際電気通信連合の電気通信標準化部門）とISO/IECが共同で定めた規格です。ITU-Tのページでは、勧告X.200（07/94）は1994年7月1日承認で、状態は「In force」（有効）と表示されています。勧告本文のまえがきには「The identical text is also published as ISO/IEC International Standard 7498-1.」とあり、ISO/IEC 7498-1と同一の本文です。X.200の本文はITU-Tのサイトから無料でダウンロードできます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>ITU-T X.200</th>
                  <th className={th}>ISO/IEC 7498-1</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>現在の版</td><td className={td}>X.200（07/94）</td><td className={td}>ISO/IEC 7498-1:1994</td></tr>
                <tr><td className={td}>日付</td><td className={td}>1994年7月1日承認</td><td className={td}>1994年11月17日発行</td></tr>
                <tr><td className={td}>状態・前後の版</td><td className={td}>In force（有効）</td><td className={td}>ISO 7498:1984とその正誤票（1988年）を置き換え。後継の版の登録なし</td></tr>
                <tr><td className={td}>担当</td><td className={td}>ITU-T</td><td className={td}>ISO/IEC JTC 1</td></tr>
                <tr><td className={td}>入手</td><td className={td}>無料（PDF）</td><td className={td}>英語版59ページ（価格は本記事では扱いません）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：ITU-T「X.200 : Information technology - Open Systems Interconnection - Basic Reference Model: The basic model」のページと勧告本文PDF、ISO 公開データ（iso_deliverables_metadata）のISO/IEC 7498-1:1994の項目（2026年12月3日取得）。表の構成は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ISOの公開データにある概要には、このモデルはシステム間接続の規格を整備するための共通の基盤であり、実装仕様として使うことは意図していないと記載されています。7層のそれぞれに、実際に動く個別のプロトコルが1対1で決まっているわけではない点にご注意ください。
          </p>
        </section>

        <section id="layers" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">7層の名称・役割・代表的なプロトコルと機器</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            X.200の第6.1.2項は、参照モデルが7つの層からなるとし、上からApplication Layer（layer 7）からPhysical Layer（layer 1）までを列挙しています。各層の役割は、X.200の第7章にある各層の「Purpose」の項を当サイトで要約しました（かっこ内は項番号）。日本語の層の名称は、IPAの試験シラバスの表記（「セション層」など）に合わせています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>層</th>
                  <th className={th}>名称</th>
                  <th className={th}>役割（X.200の要約）</th>
                  <th className={th}>代表的なプロトコル（当サイトの整理）</th>
                  <th className={th}>代表的な機器（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                {layers.map((l) => (
                  <tr key={l.no}>
                    <td className={td}>{l.no}</td>
                    <td className={td}>{l.name}<br /><span className="text-xs text-slate-500">{l.en}</span></td>
                    <td className={td}>{l.role}</td>
                    <td className={td}>{l.proto}</td>
                    <td className={td}>{l.device}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：役割はITU-T X.200（07/94）第7.1〜7.7節の「Purpose」を当サイトで要約したものです。X.200はOSI用のプロトコルを前提とした規格で、HTTPやTCPなどの名前は出てきません。プロトコルと機器の列は、RFC 1122の層の区分と、IPAの基本情報技術者試験シラバス（Ver.9.2）の用語例（リピータ、ハブ、スイッチングハブ、ルータ、L2スイッチ、L3スイッチ、ブリッジ、ゲートウェイ、プロキシサーバ）を当サイトで各層に振り分けたものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            X.200の第6.5.2.4項には、中継システムを通してデータを転送するための経路選択と中継の機能は、下位3層またはアプリケーション層で提供されると記載されています。ルータやスイッチが第1〜3層の機器として説明されるのは、この考え方によるものです。逆に、トランスポート層は経路選択や中継を扱わず、通信の両端のシステムの間だけで働く層とされています（第7.4.2.3〜7.4.2.4項）。
          </p>
        </section>

        <section id="tcpip" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">TCP/IP（RFC 1122の4層）との対応</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            インターネットで使われるTCP/IPの層は、IETFのRFC 1122「Requirements for Internet Hosts -- Communication Layers」（1989年10月）の第1.1.3項で、アプリケーション層・トランスポート層・インターネット層・リンク層の4つに整理されています。同項の記載をもとに、OSI参照モデルとの対応を表にしました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>OSI参照モデル</th>
                  <th className={th}>TCP/IP（RFC 1122）</th>
                  <th className={th}>RFC 1122の記載・注記</th>
                </tr>
              </thead>
              <tbody>
                {tcpipRows.map((r) => (
                  <tr key={r.osi}>
                    <td className={td}>{r.osi}</td>
                    <td className={td}>{r.tcpip}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：RFC 1122 第1.1.3項「Internet Protocol Suite」。原文は「The application layer of the Internet suite essentially combines the functions of the top two layers -- Presentation and Application -- of the OSI reference model.」です。セション層と物理層の対応は、RFC 1122に記載がないため当サイトの対応付けです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            RFC 1122は同じ文書の第1.3.1項で、厳密な階層化は不完全なモデルであり、異なる層のプロトコルが複雑に関わり合い、1つの機能が複数の層にまたがることも多いと述べています。OSI参照モデルとTCP/IPの対応表は、両者の考え方を比べるための目安としてご覧ください。
          </p>
        </section>

        <section id="curl" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">curl -v の出力を層ごとに読む（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            層の考え方は、普段使うコマンドの出力にも表れます。当サイトでは、2026年12月3日 0時03分（日本時間）に、macOS 26.5.2 の標準の curl（8.7.1）で、例示用のドメインであるexample.comにHTTPSで接続し、詳細表示（-v）の出力を記録しました。本文は表示せず（-o /dev/null）、出力は加工せずにそのまま掲載しています。
          </p>
          <pre className={pre}><code>{`$ curl -v -s -o /dev/null https://example.com/
* Host example.com:443 was resolved.
* IPv6: 2606:4700:10::ac42:93f3, 2606:4700:10::6814:179a
* IPv4: 104.20.23.154, 172.66.147.243
*   Trying [2606:4700:10::ac42:93f3]:443...
* Connected to example.com (2606:4700:10::ac42:93f3) port 443
* ALPN: curl offers h2,http/1.1
* (304) (OUT), TLS handshake, Client hello (1):
} [316 bytes data]
*  CAfile: /etc/ssl/cert.pem
*  CApath: none
* (304) (IN), TLS handshake, Server hello (2):
{ [122 bytes data]
* (304) (IN), TLS handshake, Unknown (8):
{ [19 bytes data]
* (304) (IN), TLS handshake, Certificate (11):
{ [3688 bytes data]
* (304) (IN), TLS handshake, CERT verify (15):
{ [79 bytes data]
* (304) (IN), TLS handshake, Finished (20):
{ [36 bytes data]
* (304) (OUT), TLS handshake, Finished (20):
} [36 bytes data]
* SSL connection using TLSv1.3 / AEAD-CHACHA20-POLY1305-SHA256 / [blank] / UNDEF
* ALPN: server accepted h2
* Server certificate:
*  subject: CN=example.com
*  start date: Nov 24 23:48:34 2026 GMT
*  expire date: Feb 22 23:53:08 2027 GMT
*  subjectAltName: host "example.com" matched cert's "example.com"
*  issuer: C=US; O=SSL Corporation; CN=Cloudflare TLS Issuing ECC CA 3
*  SSL certificate verify ok.
* using HTTP/2
* [HTTP/2] [1] OPENED stream for https://example.com/
* [HTTP/2] [1] [:method: GET]
* [HTTP/2] [1] [:scheme: https]
* [HTTP/2] [1] [:authority: example.com]
* [HTTP/2] [1] [:path: /]
* [HTTP/2] [1] [user-agent: curl/8.7.1]
* [HTTP/2] [1] [accept: */*]
> GET / HTTP/2
> Host: example.com
> User-Agent: curl/8.7.1
> Accept: */*
>
* Request completely sent off
< HTTP/2 200
< date: Wed, 02 Dec 2026 15:03:13 GMT
< content-type: text/html; charset=utf-8
< server: cloudflare
< last-modified: Tue, 01 Dec 2026 17:44:20 GMT
< allow: GET, HEAD
< accept-ranges: bytes
< age: 6843
< cf-cache-status: HIT
< cf-ray: a63b37975ed3e371-NRT
< alt-svc: h3=":443"; ma=86400
<
{ [577 bytes data]
* Connection #0 to host example.com left intact`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">当サイト実行（2026年12月3日 0時03分 JST、macOS 26.5.2、curl 8.7.1）。レスポンスヘッダーの date はグリニッジ標準時（GMT）の表記です。</p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>出力の行</th>
                  <th className={th}>対応する層</th>
                  <th className={th}>読み方</th>
                </tr>
              </thead>
              <tbody>
                {curlRows.map((r) => (
                  <tr key={r.line}>
                    <td className={td}><code className="text-xs break-all">{r.line}</code></td>
                    <td className={td}>{r.layer}</td>
                    <td className={td}>{r.reading}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">層の対応付けは当サイトによるものです。ALPNはRFC 7301「Application-Layer Protocol Negotiation Extension」、HTTP/2の識別子「h2」はRFC 9113 第3.1節によります。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            出力から分かることは3点あります。第一に、curl -v はTCP接続が確立したこと（Connected to …）は表示しますが、TCPの3ウェイハンドシェイクのパケットそのものは表示しません。第4層の詳細を見るには、パケットキャプチャのツールが必要です。第二に、TLSは「TCPの上、HTTPの下」で動いています。TLS 1.3を定めるRFC 8446は、下位のトランスポートに求めるのは「信頼性があり順序が保たれたデータの流れ」だけと説明しています。TLSをOSIのどの層にあてはめるかは規格で決まっておらず、解説によって扱いが異なります。第三に、第1層・第2層の情報（ケーブルやWi-Fi、MACアドレス）は、curlの出力には現れません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、今回の接続ではIPv6のアドレスが使われました。名前解決でIPv6とIPv4の両方のアドレスが返り、curlが先にIPv6で接続を試みて成功したためです。接続先の環境によってはIPv4が使われます。
          </p>
        </section>

        <section id="other-commands" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">dig・nc・ping・ifconfig で各層を確かめる（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            curlが1つのコマンドで行っている処理を、層ごとに別のコマンドで確かめました。いずれも2026年12月3日 0時03分〜0時07分（日本時間）に同じmacOSで実行し、出力をそのまま掲載しています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">名前解決（DNS）：dig</h3>
          <p className="text-slate-600 leading-relaxed mb-2">
            DNSはTCP/IPのアプリケーション層のプロトコルです（RFC 1122ではサポート用のプロトコルとして挙げられています）。問い合わせ先には公開DNSリゾルバ（1.1.1.1）を指定しました。
          </p>
          <pre className={pre}><code>{`$ dig @1.1.1.1 example.com A

; <<>> DiG 9.10.6 <<>> @1.1.1.1 example.com A
; (1 server found)
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 28530
;; flags: qr rd ra ad; QUERY: 1, ANSWER: 2, AUTHORITY: 0, ADDITIONAL: 1

;; OPT PSEUDOSECTION:
; EDNS: version: 0, flags:; udp: 1232
;; QUESTION SECTION:
;example.com.			IN	A

;; ANSWER SECTION:
example.com.		101	IN	A	104.20.23.154
example.com.		101	IN	A	172.66.147.243

;; Query time: 6 msec
;; SERVER: 1.1.1.1#53(1.1.1.1)
;; WHEN: Thu Dec 03 00:03:18 JST 2026
;; MSG SIZE  rcvd: 72`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-2 mb-6">
            「SERVER: 1.1.1.1#53」は、問い合わせ先のIPアドレス（第3層）と53番ポート（第4層）を示しています。digは、オプションで指定しない限りUDPで問い合わせます（macOSのdigのマニュアルの「+[no]tcp」の項による）。応答の中身（ANSWER SECTION）はDNSというアプリケーション層のプロトコルのデータで、example.comのIPv4アドレス（第3層のアドレス）が2つ返っています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">第4層（TCP）の接続だけを試す：nc -vz</h3>
          <pre className={pre}><code>{`$ nc -vz -w 5 example.com 443
Connection to example.com port 443 [tcp/https] succeeded!`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-2 mb-4">
            nc（netcat）の -z オプションは、データを送らずに接続できるかだけを確かめます。TLSやHTTPは使われず、TCPの443番ポートに接続できたことだけが分かります。障害の切り分けで「ポートは開いているが、アプリケーションが応答しない」かどうかを確かめるときに使う方法です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">第7層（HTTP）を手で送る：nc でHTTP/1.1のリクエスト</h3>
          <pre className={pre}><code>{`$ (printf 'HEAD / HTTP/1.1\\r\\nHost: example.com\\r\\nConnection: close\\r\\n\\r\\n'; sleep 3) | nc -w 5 example.com 80
HTTP/1.1 200 OK
Date: Wed, 02 Dec 2026 15:03:28 GMT
Content-Type: text/html; charset=utf-8
Connection: close
Server: cloudflare
Last-Modified: Tue, 01 Dec 2026 18:03:11 GMT
Allow: GET, HEAD
Accept-Ranges: bytes
Age: 6865
cf-cache-status: HIT
CF-RAY: a63b37f10d84e362-NRT
alt-svc: h3=":443"; ma=86400`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-2 mb-6">
            暗号化しない80番ポートに、ncでTCP接続し、HTTP/1.1のリクエストを文字列のまま送りました。ncが担うのはTCP接続（第4層）までで、その上で送った文字列がそのままアプリケーション層のプロトコル（HTTP）として解釈されています。各層が下の層に処理を任せ、自分の役割だけを担う構造を確かめられる例です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">第3層（IP・ICMP）：ping</h3>
          <pre className={pre}><code>{`$ ping -c 3 104.20.23.154
PING 104.20.23.154 (104.20.23.154): 56 data bytes
64 bytes from 104.20.23.154: icmp_seq=0 ttl=57 time=4.692 ms
64 bytes from 104.20.23.154: icmp_seq=1 ttl=57 time=4.032 ms
64 bytes from 104.20.23.154: icmp_seq=2 ttl=57 time=4.580 ms

--- 104.20.23.154 ping statistics ---
3 packets transmitted, 3 packets received, 0.0% packet loss
round-trip min/avg/max/stddev = 4.032/4.435/4.692/0.288 ms`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-2 mb-6">
            pingはICMPを使います。RFC 1122では、ICMPはIPと一体のインターネット層のプロトコルとされています。ポート番号がなく、TCPもUDPも使わない点が、ここまでのコマンドとの違いです。「ttl=57」は、受信したIPパケットのヘッダーにある生存時間（TTL）の値で、第3層の情報です。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mb-2">第2層（リンク層）の値：ifconfig</h3>
          <pre className={pre}><code>{`$ ifconfig en1 | head -1 | sed 's/flags=[^ ]* //'
en1: mtu 1500`}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-2">
            当サイトの実行環境で接続に使われていたネットワークインタフェース（en1）のMTU（1回に送れるデータの最大長）は1500バイトでした。MTUはデータリンク層の性質で、ここで決まる長さに収まるように、上位のIPパケットの大きさが調整されます。表示を簡潔にするため、フラグとMACアドレスなどの行は省いています。
          </p>
        </section>

        <section id="limits" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">階層モデルの限界（RFC 3439の指摘）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            層に分けて考える方法には限界もあります。RFC 3439「Some Internet Architectural Guidelines and Philosophy」（2002年12月、Informational）は、第3節の見出しを「Layering Considered Harmful」としています。同節では、階層化には概念の整理や構造化の利点があると認めたうえで、各層の処理を順に完了させる構造が効率的な実装と衝突すること、多重化や分割が下位の層の最適化に必要な情報を隠すことを挙げ、その例として「TCP/IP and ISO OSI」の階層モデルを名指ししています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            さらに同節は、層の間の依存関係によって、層を増やすとすぐに単純さの原則に反しやすく、層を増やすと複雑さが増して運用コストが上がることが多いと述べています。当サイトでは、OSI参照モデルを「実装の設計図」ではなく、障害の切り分けや機器の説明で共通に使う言葉として身につけることをおすすめしています。上記のcurlの例でも、TLSのように層の境界にきれいに収まらない仕組みがあります。
          </p>
        </section>

        <section id="syllabus" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報処理技術者試験のシラバスでの扱い（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPA（独立行政法人情報処理推進機構）が公開している試験のシラバス（PDF）を2026年12月3日に取得し、「OSI基本参照モデル」という語の出現回数を当サイトで数えました。PDFからテキストを取り出し、改行と空白を除いてから数えています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験区分</th>
                  <th className={th}>シラバスの版</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">「OSI基本参照モデル」の出現回数</th>
                  <th className={th}>その他の表記</th>
                  <th className={th}>主な記載箇所</th>
                </tr>
              </thead>
              <tbody>
                {syllabusRows.map((r) => (
                  <tr key={r.exam}>
                    <td className={td}>{r.exam}</td>
                    <td className={td}>{r.ver}</td>
                    <td className={tdr}>{r.basic}回</td>
                    <td className={td}>{r.other}</td>
                    <td className={td}>{r.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「試験要綱・シラバス」掲載の各シラバスPDF（2026年12月3日取得）。出現回数は当サイト集計です。応用情報技術者試験のシラバスには「OSI」の文字列がほかに4回ありますが、POSIX、Open Source Initiative、OSI-RDA、OSINTの一部であるため数えていません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            基本情報技術者試験のシラバス（Ver.9.2）では、ネットワーク方式の項で「ISO が策定した 7 層からなるネットワークアーキテクチャである OSI 基本参照モデルの各層の基本的な機能，各層の間の関係を理解する。」とされ、通信プロトコルの目標には「代表的なプロトコルである TCP/IP が OSI 基本参照モデルのどの階層の機能を実現しているかを理解し，担当する事項に適用する。」と記載されています。本記事の7層の表とTCP/IPの対応表は、この2つの目標に沿った内容です。一方、ネットワークスペシャリスト試験のシラバスでは、7層の暗記ではなく、ネットワークシステムの設計に必要な知識の1つとして「OSIモデルにおける上位層サービスに関する知識」が挙げられています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>ネットワークやサーバを扱う職種の仕事内容：<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアの仕事内容</Link></li>
            <li>ネットワークエンジニアへの転職の進め方：<Link href="/skill/network/" className="text-blue-600 hover:underline">ネットワークエンジニアの転職ガイド</Link></li>
            <li>OSI基本参照モデルが範囲に含まれる国家試験：<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者は転職に効くか</Link></li>
            <li>ネットワークの専門性を示す国家試験：<Link href="/cert/network-specialist/" className="text-blue-600 hover:underline">ネットワークスペシャリストは転職に効くか</Link></li>
            <li>ベンダー資格：<Link href="/cert/ccna/" className="text-blue-600 hover:underline">CCNAは転職に使えるか</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ITU-T「X.200 (07/94) Information technology - Open Systems Interconnection - Basic Reference Model: The basic model」：<a href="https://www.itu.int/rec/T-REC-X.200-199407-I/en" target="_blank" rel="noopener noreferrer" className={ext}>https://www.itu.int/rec/T-REC-X.200-199407-I/en</a></li>
            <li>ISO 公開データ（ISO deliverables metadata、ISO/IEC 7498-1:1994 の項目）：<a href="https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/json/iso_deliverables_metadata.jsonl" target="_blank" rel="noopener noreferrer" className={ext}>https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/json/iso_deliverables_metadata.jsonl</a>（ISOの規格ページ：<a href="https://www.iso.org/standard/20269.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.iso.org/standard/20269.html</a>）</li>
            <li>RFC 1122「Requirements for Internet Hosts -- Communication Layers」：<a href="https://www.rfc-editor.org/rfc/rfc1122" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc1122</a></li>
            <li>RFC 3439「Some Internet Architectural Guidelines and Philosophy」：<a href="https://www.rfc-editor.org/rfc/rfc3439" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc3439</a></li>
            <li>RFC 8446「The Transport Layer Security (TLS) Protocol Version 1.3」：<a href="https://www.rfc-editor.org/rfc/rfc8446" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc8446</a></li>
            <li>RFC 7301「Transport Layer Security (TLS) Application-Layer Protocol Negotiation Extension」：<a href="https://www.rfc-editor.org/rfc/rfc7301" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc7301</a></li>
            <li>RFC 9113「HTTP/2」：<a href="https://www.rfc-editor.org/rfc/rfc9113" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc9113</a></li>
            <li>IPA「試験要綱・シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/gaiyou.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</a></li>
            <li>IPA 基本情報技術者試験 シラバス Ver.9.2：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf</a></li>
            <li>IPA ネットワークスペシャリスト試験 シラバス Ver.4.1：<a href="https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014fp-att/syllabus_nw_ver4_1.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014fp-att/syllabus_nw_ver4_1.pdf</a></li>
            <li>IPA ITパスポート試験 シラバス Ver.6.5：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf</a></li>
            <li>IPA 応用情報技術者試験 シラバス Ver.7.2：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf</a></li>
            <li>digの既定の動作：macOS付属のdigのマニュアル（man dig、「+[no]tcp」の項）</li>
            <li>コマンドの実行結果：当サイト実行（2026年12月3日 0時03分〜0時07分 JST、macOS 26.5.2、curl 8.7.1、DiG 9.10.6）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/" },
              { name: "ネットワークエンジニアの転職ガイド", href: "/skill/network/" },
              { name: "ネットワークスペシャリストは転職に効くか", href: "/cert/network-specialist/" },
              { name: "CCNAは転職に使えるか", href: "/cert/ccna/" },
              { name: "基本情報技術者は転職に効くか", href: "/cert/basic-info/" },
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
