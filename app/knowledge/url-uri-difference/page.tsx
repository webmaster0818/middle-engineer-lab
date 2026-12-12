import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "URLとURIの違い｜RFC 3986の定義・URNとの関係と、PythonとNode.jsの解析結果で確かめる【2026年】";
const DESCRIPTION =
  "URLとURIの違いを、RFC 3986の原文（1.1.3節）とWHATWG URL Standardで整理しました。URNとの関係、IANAのURIスキーム登録数の集計、PythonとNode.jsで同じ文字列を解析した結果の比較表を掲載しています。";
const URL = "/knowledge/url-uri-difference/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "RFC 3986の定義（URI・URL・URNの関係）" },
  { id: "history", label: "用語の経緯（RFC 1630・1738・2396・3305・3986）" },
  { id: "components", label: "URIの構成要素（scheme・authority・path・query・fragment）" },
  { id: "whatwg", label: "WHATWG URL Standardが「URL」に統一する理由" },
  { id: "iana", label: "IANAのURIスキーム登録数（当サイト集計）" },
  { id: "parse", label: "PythonとNode.jsで同じ文字列を解析した結果（当サイト実行）" },
  { id: "resolve", label: "相対参照の解決：RFC 3986の例42件との照合（当サイト実行）" },
  { id: "usage", label: "実務での使い分けの目安" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const compareRows = [
  { item: "正式名称", uri: "Uniform Resource Identifier", url: "Uniform Resource Locator", urn: "Uniform Resource Name" },
  { item: "RFC 3986での位置づけ", uri: "リソースを識別する文字列の総称", url: "URIのうち、主なアクセス手段（ネットワーク上の「場所」など）を示してリソースの所在を突き止められるもの", urn: "「urn」スキームのURI、および名前としての性質を持つURI（歴史的な用法）" },
  { item: "現行の主な規定", uri: "RFC 3986（STD 66、2005年1月）", url: "RFC 3986の用語。Webでは WHATWG URL Standard が「URL」の語で構文と解析手順を定めています", urn: "RFC 8141（2017年4月）" },
  { item: "例", uri: "下の2列の例はすべてURIです", url: "https://example.com/、ftp://ftp.is.co.za/rfc/rfc1808.txt", urn: "urn:oasis:names:specification:docbook:dtd:xml:4.1.2" },
  { item: "リソースが無くなった場合", uri: "RFC 3986は、URIが同じリソースを指し続けることを要求していません（1.1節）", url: "移転・削除で取得できなくなることがあります", urn: "RFC 8141は、永続的で場所に依存しない識別子とすることを意図しています（1節）" },
];

const historyRows = [
  { rfc: "RFC 1630", date: "1994年6月", status: "Informational", note: "「Universal Resource Identifiers in WWW」。WWWで1990年から使われていた識別子の考え方を記述しました（RFC 1738の第1節による）" },
  { rfc: "RFC 1738", date: "1994年12月", status: "Proposed Standard", note: "「Uniform Resource Locators (URL)」。URLの構文と意味を定めました。現在はRFC 3986などで更新されています" },
  { rfc: "RFC 2396", date: "1998年8月", status: "Draft Standard", note: "URIの汎用構文を定め、1.2節でURIを「locator（URL）」「name（URN）」またはその両方に分類しました。RFC 3986で廃止（Obsoleted）されています" },
  { rfc: "RFC 3305", date: "2002年8月", status: "Informational", note: "URIをURLとURNに二分する「古典的な見方」と、URLを正式な区分ではない便宜上の概念とする「現代的な見方」を整理しました" },
  { rfc: "RFC 3986", date: "2005年1月", status: "Internet Standard（STD 66）", note: "現行のURI汎用構文。RFC 2396・1808・2732を廃止し、RFC 1738を更新しています。今後の文書では「URI」の語を使うよう求めています" },
  { rfc: "RFC 8141", date: "2017年4月", status: "Proposed Standard", note: "現行のURNの規定。RFC 2141・3406を廃止し、URNの構文をRFC 3986の汎用構文とそろえました" },
];

const parseRows = [
  {
    input: "https://www.example.com:443/knowledge/osi-model/?utm_source=x#faq",
    py: "scheme=https／netloc=www.example.com:443／port=443／path=/knowledge/osi-model/／query=utm_source=x／fragment=faq",
    node: "protocol=https:／host=www.example.com／port=（空）／pathname=/knowledge/osi-model/／search=?utm_source=x／hash=#faq",
    note: "Node.jsは既定のポート443を省いた形で保持し、href からも :443 が消えます。Pythonは入力のまま保持します",
  },
  {
    input: "foo://example.com:8042/over/there?name=ferret#nose",
    py: "scheme=foo／netloc=example.com:8042／path=/over/there／query=name=ferret／fragment=nose",
    node: "protocol=foo:／host=example.com:8042／pathname=/over/there／search=?name=ferret／hash=#nose／origin=null",
    note: "RFC 3986 第3節の例です。両者とも5つの構成要素に分けられました。Node.jsでは特別なスキーム以外のため origin が null になります",
  },
  {
    input: "urn:example:animal:ferret:nose",
    py: "scheme=urn／netloc=（空）／path=example:animal:ferret:nose",
    node: "protocol=urn:／host=（空）／pathname=example:animal:ferret:nose／origin=null",
    note: "URNにはauthority（//で始まる部分）がなく、scheme以外はすべてpathとして扱われます",
  },
  {
    input: "mailto:John.Doe@example.com",
    py: "scheme=mailto／netloc=（空）／path=John.Doe@example.com",
    node: "protocol=mailto:／host=（空）／pathname=John.Doe@example.com／origin=null",
    note: "メールアドレスの@以降はホストではなくpathとして扱われます",
  },
  {
    input: "HTTPS://Example.COM/a/./b/../c",
    py: "scheme=https／netloc=Example.COM／hostname=example.com／path=/a/./b/../c",
    node: "protocol=https:／host=example.com／pathname=/a/c／href=https://example.com/a/c",
    note: "Node.jsはホストの小文字化と「.」「..」の除去を行います。Pythonの urlsplit() はschemeとhostnameを小文字で返しますが、pathの「.」「..」は除去しません",
  },
  {
    input: "https://example.com/日本語/?q=あ",
    py: "path=/日本語/／query=q=あ（そのまま）",
    node: "pathname=/%E6%97%A5%E6%9C%AC%E8%AA%9E/／search=?q=%E3%81%82",
    note: "RFC 3986のURIはASCII文字だけで構成されます。Node.jsはUTF-8でパーセントエンコードし、Pythonは検証や変換を行わずに分割します",
  },
  {
    input: "https://example.com/a b",
    py: "path=/a b（そのまま）",
    node: "pathname=/a%20b",
    note: "空白はRFC 3986の構文では使えない文字です。Node.jsは %20 に置き換え、Pythonはエラーにせず分割します",
  },
  {
    input: "http://[2001:db8::7]:8080/path",
    py: "netloc=[2001:db8::7]:8080／hostname=2001:db8::7／port=8080",
    node: "host=[2001:db8::7]:8080／hostname=[2001:db8::7]／port=8080",
    note: "IPv6アドレスは角かっこで囲みます（RFC 3986 3.2.2節）。hostname に角かっこを含めるかどうかが異なります",
  },
];

const ipaRows = [
  { exam: "ITパスポート試験", ver: "Ver.6.5", url: "2", uri: "0", where: "ネットワークの用語例（IPアドレス、ドメイン名、DNSと並ぶ）と「URLフィルタリング」" },
  { exam: "基本情報技術者試験", ver: "Ver.9.2", url: "2", uri: "0", where: "インターネットの用語例（HTTP、HTTPS、cookie、セッションIDと並ぶ）と「URLフィルタリング」" },
  { exam: "応用情報技術者試験", ver: "Ver.7.2", url: "2", uri: "0", where: "基本情報技術者試験と同じ2か所（用語例にはRESTやQUICも含まれます）" },
];

const faqs = [
  {
    q: "URLとURIの違いを一言でいうと何ですか？",
    a: "URIはリソースを識別する文字列の総称で、URLはそのうちアクセス手段（ネットワーク上の場所など）まで示すものです。RFC 3986の1.1.3節は、URLを「リソースを識別することに加えて、主なアクセス手段を記述することでリソースの所在を突き止める手段を提供するURIの部分集合」と定義しています。https://で始まる文字列は、URIでありURLでもあります。",
  },
  {
    q: "URNとは何ですか？URLとはどう違いますか？",
    a: "URNは「urn」スキームを使うURIで、RFC 8141で定められています。リソースの場所ではなく名前を表し、永続的で場所に依存しない識別子とすることを意図しています。たとえば RFC 3986 には urn:oasis:names:specification:docbook:dtd:xml:4.1.2 という例が載っています。URNの名前空間（isbn、issn、uuid など）はIANAに登録され、当サイトが2026年12月13日に確認した時点で98件でした。",
  },
  {
    q: "どちらの用語を使うのが正しいのですか？",
    a: "規格によって推奨が異なります。RFC 3986の1.1.3節は、今後の仕様や関連文書では、より限定的な「URL」「URN」ではなく一般的な語である「URI」を使うべきだとしています。一方、ブラウザの動作を定めるWHATWG URL Standardは、目標の1つに「Standardize on the term URL.」を掲げ、URIとIRIは紛らわしいため「URL」に統一するとしています。当サイトでは、HTTPのRFCなどIETFの文書を扱う場面では「URI」、ブラウザやWebアプリケーションの実装を扱う場面では「URL」と、参照する規格の用語に合わせることをおすすめしています。",
  },
  {
    q: "「https://example.com/」はURLですか、URIですか？",
    a: "どちらでもあります。RFC 3305は、http URIはURLであると説明しています。URLはURIの部分集合であるため、URLと呼べるものはすべてURIと呼ぶこともできます。逆に、urn:で始まるURNや、mailto:で始まるメールアドレスの指定は、URIではありますが、一般にURLとは呼びません。ただし、RFC 3986は、個々のスキームを「名前」か「場所」のどちらか一方に分類する必要はないとしています。",
  },
  {
    q: "プログラムでURLを解析するとき、PythonとJavaScriptで結果は同じですか？",
    a: "同じにならない場合があります。当サイトがmacOSで実行したところ、Node.js（v25.8.0）の new URL() は、ホストの小文字化、既定のポート番号の省略、パス中の「.」「..」の除去、日本語や空白のパーセントエンコードを行いました。Python 3.9.6 の urllib.parse.urlsplit() は、schemeとhostnameを小文字で返すほかは、これらを行わずに入力をそのまま分割しました。Pythonの公式ドキュメントには、urlsplit() は検証を行わないとの注意書きがあります。URLを比較・保存する処理では、どちらの方式で正規化しているかを確認することが重要です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";
const pre = "bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6";
const ext = "text-blue-600 hover:underline";
const quote = "border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 my-4";

export default function UrlUriDifferencePage() {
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
          { name: "URLとURIの違い" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          URLとURIの違い｜RFC 3986の定義・URNとの関係と、PythonとNode.jsの解析結果で確かめる
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月13日 | 公式資料の確認日: 2026年12月13日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】URLとURIの違い</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>URI（Uniform Resource Identifier）はリソースを識別する文字列の総称で、URL（Uniform Resource Locator）はそのうち、アクセス手段（ネットワーク上の場所など）まで示してリソースの所在を突き止められるものです（RFC 3986 1.1.3節）。URLはURIの部分集合です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・https://example.com/ はURIであり、URLでもあります。urn:で始まるURN（Uniform Resource Name）は、場所ではなく名前を表すURIです（RFC 8141）</li>
              <li>・用語の推奨は規格で異なります。RFC 3986は今後の文書で「URI」を使うよう求め、ブラウザの動作を定めるWHATWG URL Standardは「URL」に統一するとしています</li>
              <li>・当サイトがPython 3.9.6とNode.js v25.8.0で同じ8つの文字列を解析したところ、構成要素の分け方は一致しましたが、正規化（小文字化・「..」の除去・パーセントエンコード）の有無が異なりました</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          URLとURIは、Webエンジニアやバックエンドエンジニアの業務で日常的に使う用語ですが、仕様書によって使い分けが異なるため混同されやすい語です。本記事では、URIの現行規格であるRFC 3986の原文を英語の短い引用と日本語訳で示し、用語の経緯とWHATWG URL Standardの立場を整理しました。あわせて、当サイトがmacOS上でPythonとNode.jsを実行し、同じ文字列をどう分解・正規化するかを比べた結果を掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年12月13日"
          sources={["RFC 3986・RFC 8141・RFC 3305・RFC 2396・RFC 1738", "WHATWG URL Standard（Last Updated 8 December 2026）", "IANA Uniform Resource Identifier (URI) Schemes", "IANA Uniform Resource Names (URN) Namespaces", "当サイトによるプログラム実行結果（macOS）"]}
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">RFC 3986の定義（URI・URL・URNの関係）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            URIの構文は、IETFのRFC 3986「Uniform Resource Identifier (URI): Generic Syntax」（2005年1月）で定められています。RFC Editorの公開データでは、RFC 3986の状態はInternet Standard（STD 66）で、2026年12月13日時点で廃止（Obsoleted）されておらず、RFC 7320とRFC 8820による更新（Updated by）が登録されています。URL・URNとの関係は、同文書の1.1.3節「URI, URL, and URN」に次のとおり記載されています。
          </p>
          <blockquote className={quote}>
            <p className="font-mono text-xs mb-2">&quot;A URI can be further classified as a locator, a name, or both. The term &quot;Uniform Resource Locator&quot; (URL) refers to the subset of URIs that, in addition to identifying a resource, provide a means of locating the resource by describing its primary access mechanism (e.g., its network &quot;location&quot;).&quot;</p>
            <p>（訳）URIは、さらにロケーター（場所を示すもの）、名前、またはその両方に分類できる。「Uniform Resource Locator」（URL）という語は、リソースを識別することに加えて、そのリソースの主なアクセス手段（例えばネットワーク上の「場所」）を記述することで、リソースの所在を突き止める手段を提供するURIの部分集合を指す。</p>
            <p className="text-xs text-slate-500 mt-2">出典：RFC 3986 1.1.3節。訳は当サイトによるものです。</p>
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ節は、URNについて、「urn」スキームのURI（リソースが存在しなくなっても世界で一意かつ永続的であることが求められるもの）と、名前としての性質を持つそのほかのURIの両方を指して、歴史的に使われてきた語であると説明しています。さらに、節の最後で用語の使い方について次のように述べています。
          </p>
          <blockquote className={quote}>
            <p className="font-mono text-xs mb-2">&quot;Future specifications and related documentation should use the general term &quot;URI&quot; rather than the more restrictive terms &quot;URL&quot; and &quot;URN&quot; [RFC3305].&quot;</p>
            <p>（訳）今後の仕様と関連文書では、より限定的な「URL」「URN」ではなく、一般的な語である「URI」を使うべきである。</p>
            <p className="text-xs text-slate-500 mt-2">出典：RFC 3986 1.1.3節。訳は当サイトによるものです。</p>
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            RFC 3986の定義をもとに、URI・URL・URNを比較すると次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>URI</th>
                  <th className={th}>URL</th>
                  <th className={th}>URN</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.uri}</td>
                    <td className={td}>{r.url}</td>
                    <td className={td}>{r.urn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：RFC 3986 1.1節・1.1.2節・1.1.3節、RFC 8141 第1節、RFC Editorの公開データ（rfc3986.json、2026年12月13日取得）。URLとURNの例はRFC 3986 1.1.2節の例から引用しました。表の構成は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、RFC 3986は、1つのスキームを「名前」か「ロケーター」のどちらか一方だけに分類する必要はないとし、ある識別子が名前とロケーターのどちらの性質を持つかは、スキームの性質よりも、識別子を割り当てる側がどれだけ永続性に配慮しているかに左右されることが多いと説明しています（1.1.3節）。URLとURNは、厳密な区分というより性質の違いを表す呼び方と理解するのが目安です。
          </p>
        </section>

        <section id="history" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">用語の経緯（RFC 1630・1738・2396・3305・3986）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            URLとURIが混同されやすい背景には、規格の変遷があります。主なRFCの発行時期と内容を、RFC Editorの公開データと各RFCの本文で確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>RFC</th>
                  <th className={th}>発行</th>
                  <th className={th}>区分（現在の状態）</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                {historyRows.map((r) => (
                  <tr key={r.rfc}>
                    <td className={td}>{r.rfc}</td>
                    <td className={td}>{r.date}</td>
                    <td className={td}>{r.status}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：各RFCの本文と、RFC Editorの公開データ（2026年12月13日取得）。表の構成は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            RFC 3305「Report from the Joint W3C/IETF URI Planning Interest Group」（2002年8月）は、1990年代前半から半ばには、識別子はリソースの場所を示すURLか、場所に依存しない名前を示すURNのどちらかに分類されると考えられていたと説明しています（2.1節「Classical View」）。その後の「現代的な見方」については、次のように記載しています。
          </p>
          <blockquote className={quote}>
            <p className="font-mono text-xs mb-2">&quot;the term &quot;URL&quot; does not refer to a formal partition of URI space; rather, URL is a useful but informal concept.&quot;</p>
            <p>（訳）「URL」という語は、URIの空間を正式に区分したものを指すのではない。むしろ、URLは有用だが非公式な概念である。</p>
            <p className="text-xs text-slate-500 mt-2">出典：RFC 3305 2.2節「Contemporary View」。訳は当サイトによるものです。</p>
          </blockquote>
          <p className="text-slate-600 leading-relaxed">
            RFC 3305は2.3節「Confusion」で、URIについて詳しい人は「URL」と「URI」を互換的に使うことが多いが、インターネット利用者全体にとっては混乱の元になっていると指摘しています。RFC 2396の1.2節で区別を説明しようとしたものの、混乱は解消されなかったとも記載されています。現在のRFC 3986が「URI」に統一するよう求めているのは、この経緯を受けたものです。
          </p>
        </section>

        <section id="components" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">URIの構成要素（scheme・authority・path・query・fragment）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            RFC 3986の第3節は、URIの汎用構文を、scheme（スキーム）・authority（オーソリティ）・path（パス）・query（クエリ）・fragment（フラグメント）の5つの構成要素の階層的な並びと定めています。同節に掲載されている例は次のとおりです。
          </p>
          <pre className={pre}><code>{`  foo://example.com:8042/over/there?name=ferret#nose
  \\_/   \\______________/\\_________/ \\_________/ \\__/
   |           |            |            |        |
scheme     authority       path        query   fragment
   |   _____________________|__
  / \\ /                        \\
  urn:example:animal:ferret:nose`}</code></pre>
          <p className="text-xs text-slate-500 mt-2">出典：RFC 3986 第3節「Syntax Components」の図をそのまま掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同節によると、schemeとpathは必須の要素で、pathは空でも構いません。authorityは「//」に続く部分で、ホスト名やポート番号を含みます。下段のURNの例のように、authorityを持たないURIでは、scheme以外の部分がpathになります。スキーム名は大文字と小文字を区別せず、正規の形は小文字とされています（3.1節）。
          </p>
        </section>

        <section id="whatwg" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">WHATWG URL Standardが「URL」に統一する理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ブラウザやJavaScriptの URL オブジェクトの動作は、WHATWG（Web Hypertext Application Technology Working Group）のURL Standardで定められています。2026年12月13日に確認した版は「Living Standard — Last Updated 8 December 2026」でした。冒頭の「Goals」には、次の2つの目標が掲げられています。
          </p>
          <blockquote className={quote}>
            <p className="font-mono text-xs mb-2">&quot;Align RFC 3986 and RFC 3987 with contemporary implementations and obsolete the RFCs in the process.&quot;</p>
            <p>（訳）RFC 3986とRFC 3987を現在の実装に合わせ、その過程でこれらのRFCを廃止する。</p>
            <p className="font-mono text-xs mt-3 mb-2">&quot;Standardize on the term URL. URI and IRI are just confusing. In practice a single algorithm is used for both so keeping them distinct is not helping anyone.&quot;</p>
            <p>（訳）用語を「URL」に統一する。URIとIRIは紛らわしいだけである。実際には両者に同じ1つのアルゴリズムが使われており、区別し続けても誰の役にも立たない。</p>
            <p className="text-xs text-slate-500 mt-2">出典：WHATWG URL Standard「Goals」。訳は当サイトによるものです。RFC 3987はIRI（Internationalized Resource Identifier、ASCII以外の文字を使える識別子）の規格です。</p>
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            このように、IETFのRFC 3986は「URI」、WHATWGのURL Standardは「URL」を推奨しており、両者の推奨は逆になっています。IETFの文書は現在も「URI」の語を使っており、HTTPの仕様であるRFC 9110（2022年6月）も、第4節「Identifiers in HTTP」で、HTTPでリソースを識別する手段としてURIを使うと記載しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            参考として、各文書の本文で「URI（URIs）」と「URL（URLs）」が単語として現れる回数を当サイトで数えました。RFC 3986は「URI」581回・「URL」12回、RFC 9110は「URI」361回・「URL」1回でした。WHATWG URL Standardは、HTMLからタグを除いたテキスト（目次と参考文献を含む）で「URL」472回・「URI」9回でした。数え方は、英単語の境界で区切った完全一致です（URLSearchParams などの複合語は含みません）。
          </p>
        </section>

        <section id="iana" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IANAのURIスキーム登録数（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            http・https・mailto・urn などのスキーム名は、IANA（Internet Assigned Numbers Authority）の「Uniform Resource Identifier (URI) Schemes」レジストリに登録されています。2026年12月13日に同レジストリのCSV（最終更新2026年12月7日）を取得し、登録状態ごとに件数を数えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>登録状態</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">件数</th>
                  <th className={th}>意味（RFC 7595の要約）と例</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>Permanent（恒久）</td><td className={tdr}>99件</td><td className={td}>RFC 7595 第3節の要件を満たすスキーム。http・https（RFC 9110）、urn（RFC 8141）、mailto（RFC 6068）、tel（RFC 3966）、file（RFC 8089）、ftp（RFC 1738）、data（RFC 2397）、ws・wss（RFC 6455）など</td></tr>
                <tr><td className={td}>Provisional（暫定）</td><td className={tdr}>345件</td><td className={td}>標準の一部ではないものの、1つの組織の内部に限らず使われる（または使うことを意図した）スキーム。恒久登録への途中段階としても使われます（第4節）。git、ssh、spotify など</td></tr>
                <tr><td className={td}>Historical（歴史的）</td><td className={tdr}>18件</td><td className={td}>一般には使われなくなったスキーム（第5節）</td></tr>
                <tr><td className={td}>合計（行数）</td><td className={tdr}>462件</td><td className={td}>スキーム名の重複を除くと461種類（xrcp が2行登録されています）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IANA「Uniform Resource Identifier (URI) Schemes」（uri-schemes-1.csv、2026年12月13日取得、レジストリの最終更新2026年12月7日）。件数は当サイト集計です。登録状態の区分はRFC 7595（BCP 35）第3〜5節・第7.4節によります。javascript: はこのレジストリに登録されていませんでした。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            URNについては、別のレジストリ「Uniform Resource Names (URN) Namespaces」に名前空間識別子（NID）が登録されています。2026年12月13日に取得したCSV（レジストリの最終更新2026年10月28日）では98件で、isbn・issn・uuid・oid・ietf・example などが含まれていました。RFC 3305は、urn:isbn: で始まるURNの集合は1つのURN名前空間であり、「isbn」はURIスキームではなく名前空間識別子であると説明しています（2.2節）。
          </p>
        </section>

        <section id="parse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PythonとNode.jsで同じ文字列を解析した結果（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            規格の違いは、プログラムの動作にも表れます。当サイトでは、2026年12月13日 3時4分〜3時6分（日本時間）に、macOS 26.5.2 上で次の2つの方法を使い、同じ8つの文字列を解析しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>Python 3.9.6（macOS付属の /usr/bin/python3）の <code>urllib.parse.urlsplit()</code>。公式ドキュメント（3.9版）では、urllib.parse はURL文字列をスキーム・ネットワーク上の位置・パスなどの構成要素に分割するための標準のインタフェースとされています</li>
            <li>Node.js v25.8.0 の <code>new URL()</code>。Node.jsの公式ドキュメントでは、Webブラウザと同じWHATWG URL Standardを実装したAPIとされています</li>
          </ul>
          <pre className={pre}><code>{`# Python（抜粋）
import urllib.parse as u
r = u.urlsplit(s)
print(r.scheme, r.netloc, r.hostname, r.port, r.path, r.query, r.fragment)

// Node.js（抜粋）
const x = new URL(s);
console.log(x.protocol, x.host, x.hostname, x.port, x.pathname, x.search, x.hash, x.href);`}</code></pre>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>入力した文字列</th>
                  <th className={th}>Python 3.9.6 urlsplit()</th>
                  <th className={th}>Node.js v25.8.0 new URL()</th>
                  <th className={th}>違い</th>
                </tr>
              </thead>
              <tbody>
                {parseRows.map((r) => (
                  <tr key={r.input}>
                    <td className={td}><code className="text-xs break-all">{r.input}</code></td>
                    <td className={td}><span className="text-xs break-all">{r.py}</span></td>
                    <td className={td}><span className="text-xs break-all">{r.node}</span></td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト実行（2026年12月13日 3時4分〜3時6分 JST、macOS 26.5.2、Python 3.9.6、Node.js v25.8.0）。表には差が分かる項目を中心に掲載し、空の項目は一部省いています。Pythonの netloc はRFC 3986のauthorityにあたります（Pythonの最新版の公式ドキュメントには、netloc はRFC 1808で導入された語で、RFC 3986でauthorityに置き換えられたが、後方互換のために使い続けていると記載されています）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            結果から分かることは3点あります。第一に、8つの文字列すべてで、scheme・authority・path・query・fragmentの分け方は両者で一致しました。URNやmailtoのようにURLと呼ばれにくいURIも、同じ汎用構文で分解できることが確かめられます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            第二に、Node.jsの new URL() は、ホスト名の小文字化、既定のポート番号の省略、パス中の「.」「..」の除去、ASCII以外の文字と空白のパーセントエンコードを行い、正規化した文字列（href）を返しました。RFC 3986も6.2.2節で、schemeとhostの小文字化や「.」「..」の除去を正規化の方法として挙げています。一方、Pythonの urlsplit() は入力をほぼそのまま分割しました。Pythonの公式ドキュメントには「urlsplit() does not perform validation.」（urlsplit() は検証を行わない）という警告があります。
          </p>
          <p className="text-slate-600 leading-relaxed">
            第三に、Node.jsでは http・https などの「特別なスキーム」（WHATWG URL Standard 4.2節の表に挙がる ftp・file・http・https・ws・wss の6つ）とそれ以外とで扱いが異なり、foo: や urn: や mailto: の origin は null になりました。また、Node.jsで基準のURLを指定せずに相対パス「/knowledge/」を渡すと URL.canParse() は false を返し、基準のURL（https://example.com）を指定すると true を返しました。new URL() は絶対URLを返すため、相対パスを解析するには基準のURLを渡す必要があります。
          </p>
        </section>

        <section id="resolve" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">相対参照の解決：RFC 3986の例42件との照合（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「../g」のような相対参照を絶対URIに解決する手順は、RFC 3986の第5節で定められています。同文書の5.4節には、基準のURI「http://a/b/c/d;p?q」に対する解決例として、通常の例（5.4.1節）23件と、異常な例（5.4.2節）19件が掲載されています。当サイトでは、この42件をPythonの <code>urllib.parse.urljoin()</code> とNode.jsの <code>new URL(参照, 基準)</code> で解決し、RFCの期待値と照合しました（実行環境は前節と同じです）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>例の区分</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">件数</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">Python urljoin() の一致</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">Node.js new URL() の一致</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>通常の例（5.4.1節）</td><td className={tdr}>23件</td><td className={tdr}>23件</td><td className={tdr}>22件</td></tr>
                <tr><td className={td}>異常な例（5.4.2節）</td><td className={tdr}>19件</td><td className={tdr}>18件</td><td className={tdr}>18件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト実行・集計（2026年12月13日、Python 3.9.6、Node.js v25.8.0）。一致は、RFCに記載された期待値と文字列が完全に一致したものを数えています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            一致しなかった例は次の2件です。いずれも、RFC 3986の規定の範囲内の差でした。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>「//g」：RFCの期待値は「http://g」ですが、Node.jsは「http://g/」を返しました。RFC 3986の6.2.3節は、httpスキームでは空のパスを「/」と同じものとして扱い、「/」に正規化すべきとしているため、意味は同じです</li>
            <li>「http:g」：RFCは、厳密な解析器では「http:g」、後方互換のための解析器では「http://a/b/c/g」とする2つの結果を併記しています。PythonとNode.jsはどちらも後方互換の「http://a/b/c/g」を返しました。RFCは、この書き方は避けるべきだが後方互換のために認められると説明しています</li>
          </ul>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実務での使い分けの目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの規格の記載をもとに、当サイトでは次のように使い分けることをおすすめしています。いずれも規格で決まった使い分けではなく、目安です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>Webページのアドレスやリンク先を指す場合は「URL」で問題ありません。MDN Web Docs も、最も一般的なURIの形はURLであり「ウェブアドレス」として知られていると説明しています</li>
            <li>HTTPのRFCなどIETFの仕様を参照する文書や、URNのように名前としての識別子も含めて扱う場合は「URI」とすると、RFCの用語と一致します</li>
            <li>コードの変数名や関数名は、使う言語やライブラリの用語に合わせます。JavaScript（WHATWG URL Standard）は URL、Pythonの標準ライブラリは urllib.parse の関数名に url を使っています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、IPAの情報処理技術者試験のシラバス（2026年12月13日取得）を当サイトで確認したところ、ITパスポート試験・基本情報技術者試験・応用情報技術者試験のいずれも「URL」は2回現れ、単独の語としての「URI」は0回でした。試験の範囲では「URL」の語が使われています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>試験区分</th>
                  <th className={th}>シラバスの版</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">「URL」</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">「URI」（単独の語）</th>
                  <th className={th}>「URL」の記載箇所</th>
                </tr>
              </thead>
              <tbody>
                {ipaRows.map((r) => (
                  <tr key={r.exam}>
                    <td className={td}>{r.exam}</td>
                    <td className={td}>{r.ver}</td>
                    <td className={tdr}>{r.url}回</td>
                    <td className={tdr}>{r.uri}回</td>
                    <td className={td}>{r.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA「試験要綱・シラバス」掲載の各シラバスPDF（2026年12月13日取得）。PDFからテキストを取り出し、改行と空白を除いてから数えました（当サイト集計）。「SECURITY ACTION」に含まれる「URI」の文字列は数えていません。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>URLの文字列がどの層のプロトコルで運ばれるか：<Link href="/knowledge/osi-model/" className="text-blue-600 hover:underline">OSI参照モデルの7層とTCP/IPの対応</Link></li>
            <li>URIでリソースを指定するREST APIの考え方：<Link href="/knowledge/api/" className="text-blue-600 hover:underline">APIとは</Link></li>
            <li>URLを集めて巡回する仕組みとrobots.txt：<Link href="/knowledge/crawling/" className="text-blue-600 hover:underline">クローリングとは</Link></li>
            <li>URLを日常的に扱う職種と、扱うWeb標準：<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニアとは</Link></li>
            <li>new URL() を使うランタイムの転職市場：<Link href="/skill/nodejs/" className="text-blue-600 hover:underline">Node.jsエンジニアの転職ガイド</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月13日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>RFC 3986「Uniform Resource Identifier (URI): Generic Syntax」：<a href="https://www.rfc-editor.org/rfc/rfc3986" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc3986</a>（状態の確認：<a href="https://www.rfc-editor.org/rfc/rfc3986.json" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc3986.json</a>）</li>
            <li>RFC 8141「Uniform Resource Names (URNs)」：<a href="https://www.rfc-editor.org/rfc/rfc8141" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc8141</a></li>
            <li>RFC 3305「Report from the Joint W3C/IETF URI Planning Interest Group: Uniform Resource Identifiers (URIs), URLs, and Uniform Resource Names (URNs): Clarifications and Recommendations」：<a href="https://www.rfc-editor.org/rfc/rfc3305" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc3305</a></li>
            <li>RFC 2396「Uniform Resource Identifiers (URI): Generic Syntax」：<a href="https://www.rfc-editor.org/rfc/rfc2396" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc2396</a></li>
            <li>RFC 1738「Uniform Resource Locators (URL)」：<a href="https://www.rfc-editor.org/rfc/rfc1738" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc1738</a></li>
            <li>RFC 1630「Universal Resource Identifiers in WWW」：<a href="https://www.rfc-editor.org/rfc/rfc1630" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc1630</a></li>
            <li>RFC 7595「Guidelines and Registration Procedures for URI Schemes」：<a href="https://www.rfc-editor.org/rfc/rfc7595" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc7595</a></li>
            <li>RFC 9110「HTTP Semantics」：<a href="https://www.rfc-editor.org/rfc/rfc9110" target="_blank" rel="noopener noreferrer" className={ext}>https://www.rfc-editor.org/rfc/rfc9110</a></li>
            <li>WHATWG「URL Living Standard」：<a href="https://url.spec.whatwg.org/" target="_blank" rel="noopener noreferrer" className={ext}>https://url.spec.whatwg.org/</a></li>
            <li>IANA「Uniform Resource Identifier (URI) Schemes」：<a href="https://www.iana.org/assignments/uri-schemes/uri-schemes.xhtml" target="_blank" rel="noopener noreferrer" className={ext}>https://www.iana.org/assignments/uri-schemes/uri-schemes.xhtml</a></li>
            <li>IANA「Uniform Resource Names (URN) Namespaces」：<a href="https://www.iana.org/assignments/urn-namespaces/urn-namespaces.xhtml" target="_blank" rel="noopener noreferrer" className={ext}>https://www.iana.org/assignments/urn-namespaces/urn-namespaces.xhtml</a></li>
            <li>Python 3.9 ドキュメント「urllib.parse」：<a href="https://docs.python.org/3.9/library/urllib.parse.html" target="_blank" rel="noopener noreferrer" className={ext}>https://docs.python.org/3.9/library/urllib.parse.html</a>（最新版：<a href="https://docs.python.org/3/library/urllib.parse.html" target="_blank" rel="noopener noreferrer" className={ext}>https://docs.python.org/3/library/urllib.parse.html</a>）</li>
            <li>Node.js ドキュメント「URL」：<a href="https://nodejs.org/api/url.html" target="_blank" rel="noopener noreferrer" className={ext}>https://nodejs.org/api/url.html</a></li>
            <li>MDN Web Docs「URI」：<a href="https://developer.mozilla.org/ja/docs/Web/URI" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.mozilla.org/ja/docs/Web/URI</a></li>
            <li>IPA「試験要綱・シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/gaiyou.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/shiken/syllabus/gaiyou.html</a></li>
            <li>プログラムの実行結果：当サイト実行（2026年12月13日 3時4分〜3時6分 JST、macOS 26.5.2、Python 3.9.6、Node.js v25.8.0）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "OSI参照モデルの7層とTCP/IPの対応", href: "/knowledge/osi-model/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "クローリングとは", href: "/knowledge/crawling/" },
              { name: "Webエンジニアとは", href: "/knowledge/web-engineer/" },
              { name: "Node.jsエンジニアの転職ガイド", href: "/skill/nodejs/" },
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
