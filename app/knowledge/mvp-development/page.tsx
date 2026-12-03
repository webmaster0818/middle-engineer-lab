import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "MVP開発とは｜デジタル庁・IPAの定義とPoC・プロトタイプとの違い、公的資料13件の記載を集計【2026年】";
const DESCRIPTION =
  "MVP開発とは何かを、デジタル庁のアジャイル開発実践ガイドブック、IPAのアジャイル開発版モデル契約、リーンスタートアップのEric Ries氏の定義から確かめました。公的資料13件でのMVPの記載有無を当サイトで集計し、PoC・プロトタイプとの違いもご説明します。";
const URL = "/knowledge/mvp-development/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "definition", label: "MVPの定義（Eric Ries氏と公的資料）" },
  { id: "survey", label: "公的資料13件でのMVPの記載状況（当サイト集計）" },
  { id: "difference", label: "PoC・プロトタイプとの違い" },
  { id: "procurement", label: "外部委託・契約でのMVPの扱い" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "MVP開発とは簡単に言うと何ですか？",
    a: "実用最小限の製品（Minimum Viable Product）を開発することです。IPA「情報システム・モデル取引・契約書（アジャイル開発版）」の公開ページでは、「「MVP開発」とは、実用最小限の製品（Minimum Viable Product）を開発することをいう。」と記載されています。デジタル庁の標準ガイドライン群「アジャイル開発実践ガイドブック」（DS-121）では、MVPを「実用的で最小限の範囲で動くプロダクト」と説明しています（いずれも2026年12月3日確認）。",
  },
  {
    q: "MVPとPoCの違いは何ですか？",
    a: "デジタル庁の「標準ガイドライン群用語集」（DS-130）は、PoC（概念検証）を「新しい概念、サービスやツールについて、実現可能性や有効性などの検証やデモンストレーションを行うこと」と定義しています。これに対し、DS-121はMVPを「実用的で最小限の範囲で動くプロダクト」としています。当サイトでは、PoCは技術や概念が実現できるかを確かめる検証、MVPは利用者に使ってもらえる最小限のプロダクトと整理しています。なお、同じ用語集にMVPの項目はありません（当サイト確認）。",
  },
  {
    q: "MVPとプロトタイプの違いは何ですか？",
    a: "デジタル庁の「デジタル・ガバメント推進標準ガイドライン実践ガイドブック」（DS-120）は、プロトタイピングを「情報システムを本格的に構築する前に、試作品（プロトタイプ）を作成し、実物を見ながら要件を具体化していく手法」と説明し、ウォーターフォール型の開発でも使われることがあるとしています。プロトタイプは要件を具体化するための試作品で、MVPは実用的に動くプロダクトである点が、公的資料の記述から読み取れる主な違いです（当サイトの整理）。",
  },
  {
    q: "スクラムガイドにMVPは書かれていますか？",
    a: "書かれていません。当サイトでは、スクラムガイド2020年版の英語版（14ページ）と日本語版（18ページ）のPDFを全文検索し、「MVP」「Minimum Viable」の語が0件であることを確認しました（2026年12月3日）。MVPは、The Lean Startupの公式サイトで、リーンスタートアップの手法の中核をなす構築・計測・学習のループの最初の段階として説明されている言葉です。スクラムガイドにMVPの定めはないため、スクラムでMVPに取り組む場合、その範囲はチームや組織で取り決めることになります（当サイトの整理）。",
  },
  {
    q: "MVP開発を外部に委託するとき、契約はどう考えればよいですか？",
    a: "IPAのアジャイル開発版モデル契約は準委任契約を前提としています。IPAが2022年3月14日に公表した資料では、MVPについてだけ完成保証を行う契約例を関係者に示して意見を求めたところ、「成果物の完成保証の考え方は、アジャイルの本質と整合せず」「MVP の要件を確定できるならアジャイル開発を選択する必要性がない」など、否定的な意見がほとんどであったと報告されています。契約の形は案件ごとに異なるため、発注者と受注者で事前に確認することをおすすめします。",
  },
];

const surveyRows = [
  { doc: "デジタル庁 DS-121「アジャイル開発実践ガイドブック」", date: "2021年3月30日", pages: "37", count: "13", where: "キーワード欄・目次・本文14、15、24ページ" },
  { doc: "IPA「アジャイル開発版モデル契約のバリエーションに関する議論について」", date: "2022年3月14日", pages: "6", count: "56", where: "全ページ（MVP完成保証付契約例の検討）" },
  { doc: "IPA「情報システム・モデル取引・契約書（アジャイル開発版）」公開ページ", date: "最終更新 2026年9月11日", pages: "Webページ", count: "1", where: "図1の注記" },
  { doc: "IPA「アジャイル開発外部委託モデル契約（解説付き）」", date: "2025年4月8日更新", pages: "66", count: "0", where: "なし" },
  { doc: "IPA「アジャイル開発外部委託モデル契約書（ひな型）」（Word）", date: "公開ページ掲載版", pages: "Word", count: "0", where: "なし" },
  { doc: "スクラムガイド2020年版（英語版）", date: "2020年11月", pages: "14", count: "0", where: "なし" },
  { doc: "スクラムガイド2020年版（日本語版）", date: "2020年11月", pages: "18", count: "0", where: "なし" },
  { doc: "デジタル庁 DS-100「デジタル・ガバメント推進標準ガイドライン」", date: "2026年6月12日改定", pages: "116", count: "0", where: "なし" },
  { doc: "デジタル庁 DS-110「同 解説書」", date: "2026年6月12日改定", pages: "322", count: "0", where: "なし" },
  { doc: "デジタル庁 DS-120「同 実践ガイドブック」", date: "2026年6月12日改定", pages: "460", count: "0", where: "なし" },
  { doc: "デジタル庁 DS-130「標準ガイドライン群用語集」", date: "2026年6月12日改定", pages: "20", count: "0", where: "なし（PoCの項目はあり）" },
  { doc: "IPA「DX白書2023」", date: "2023年", pages: "407", count: "0", where: "なし" },
  { doc: "IPA「DX動向2025」本文", date: "2025年", pages: "72", count: "0", where: "なし" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";
const ext = "text-blue-600 hover:underline";

export default function MvpDevelopmentPage() {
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
          { name: "MVP開発とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          MVP開発とは｜デジタル庁・IPAの定義とPoC・プロトタイプとの違い、公的資料13件の記載を集計
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月3日 | 公式資料の確認日: 2026年12月3日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】MVP開発とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>MVP開発とは、実用最小限の製品（Minimum Viable Product）を開発することです（IPA「情報システム・モデル取引・契約書（アジャイル開発版）」公開ページの記載）。最初から全ての機能を作るのではなく、課題の解決に必要な最小限の範囲を先に作り、利用者の反応を見ながら機能を追加していく進め方を指します。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・デジタル庁の「アジャイル開発実践ガイドブック」（DS-121）は、MVPを「実用的で最小限の範囲で動くプロダクト」と説明しています</li>
              <li>・リーンスタートアップを提唱したEric Ries氏は、最小限の労力で顧客について最大限の「検証による学び」を得られる新製品のバージョンと定義し、最小限の製品を作ること自体が目的ではないとしています</li>
              <li>・公的資料・公式ガイド13件を当サイトで全文検索したところ、MVPの記載があったのは3件でした。スクラムガイド2020年版には「MVP」の語はありません</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          MVPは、スタートアップや新規事業の開発でよく使われる言葉ですが、資料によって意味の置き方が異なります。本記事では、リーンスタートアップを提唱したEric Ries氏の公式サイトとブログ、デジタル庁の標準ガイドライン群、IPA（情報処理推進機構）のアジャイル開発版モデル契約の資料をもとに、MVPの定義を確かめました。あわせて、公的資料・公式ガイド13件にMVPの語が出てくるかを当サイトで全文検索し、該当ページと原文を表にまとめています。アジャイル開発そのものの考え方やスクラムの進め方は、<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月3日"
          sources={[
            "デジタル庁 DS-121「アジャイル開発実践ガイドブック」",
            "IPA「情報システム・モデル取引・契約書（アジャイル開発版）」",
            "IPA「アジャイル開発版モデル契約のバリエーションに関する議論について」",
            "Eric Ries「Minimum Viable Product: a guide」",
            "The Lean Startup「Methodology」",
            "スクラムガイド2020年版",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">MVPの定義（Eric Ries氏と公的資料）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MVPの定義として当サイトが原文を確認できたものは、次の4つです。日本の公的資料では、デジタル庁（作成時は内閣官房IT総合戦略室）とIPAの資料にMVPの説明があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料</th>
                  <th className={th}>該当箇所</th>
                  <th className={th}>原文</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>デジタル庁 DS-121「アジャイル開発実践ガイドブック」（2021年3月30日）</td>
                  <td className={td}>2.4 3)「開発範囲に MVP（Minimum Viable Product）の範囲を用意する」（14ページ）</td>
                  <td className={td}>「MVP とは、実用的で最小限の範囲で動くプロダクトを意味します。具体的には、予定されている開発範囲に含まれる、プロジェクトの課題を解決するために重要でかつ極力範囲を絞った領域を指します。」</td>
                </tr>
                <tr>
                  <td className={td}>IPA「情報システム・モデル取引・契約書（アジャイル開発版）」公開ページ</td>
                  <td className={td}>「概要と特徴」の図1の注記</td>
                  <td className={td}>「「MVP開発」とは、実用最小限の製品（Minimum Viable Product）を開発することをいう。」</td>
                </tr>
                <tr>
                  <td className={td}>Eric Ries「Minimum Viable Product: a guide」（2009年8月3日、同氏のブログ）</td>
                  <td className={td}>本文冒頭の定義</td>
                  <td className={td}>「the minimum viable product is that version of a new product which allows a team to collect the maximum amount of validated learning about customers with the least effort.」</td>
                </tr>
                <tr>
                  <td className={td}>The Lean Startup「Methodology」（theleanstartup.com）</td>
                  <td className={td}>「Develop An MVP」の項</td>
                  <td className={td}>「The first step is figuring out the problem that needs to be solved and then developing a minimum viable product (MVP) to begin the process of learning as quickly as possible.」</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：各資料（2026年12月3日確認）。原文は表記を変えずに引用しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            Ries氏の定義を当サイトで訳すと、「MVPとは、最小限の労力で、顧客についての検証による学び（validated learning）を最大限に集められる新製品のバージョン」となります。同じ記事でRies氏は「MVP, despite the name, is not about creating minimal products.」（名前に反して、MVPは最小限の製品を作ることが目的ではない）とも述べています。The Lean Startupの公式サイトでも、MVPは構築・計測・学習（Build-Measure-Learn）のフィードバックループを始めるための最初の段階として位置づけられています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            一方、DS-121は政府情報システムの調達を前提とした文書で、MVPを「その時点で必須もしくは解決すべき優先度の高い開発範囲」として扱っています。Ries氏の定義は「学びを得ること」に、DS-121の説明は「確実に作る範囲を決めること」に重点があり、同じMVPという言葉でも文脈によって意味の置き方が異なります（当サイトの整理）。
          </p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的資料13件でのMVPの記載状況（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、アジャイル開発や情報システム開発に関する公的資料・公式ガイド13件（PDF 11件、Word 1件、Webページ1件）を2026年12月3日に各公式サイトから取得し、「MVP」「Minimum Viable」の語が何回出てくるかを数えました。PDFは合計1,538ページです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料</th>
                  <th className={th}>公表・改定</th>
                  <th className={thr}>ページ数</th>
                  <th className={thr}>出現回数</th>
                  <th className={th}>出てくる箇所</th>
                </tr>
              </thead>
              <tbody>
                {surveyRows.map((r) => (
                  <tr key={r.doc} className={r.count !== "0" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.doc}</td>
                    <td className={td}>{r.date}</td>
                    <td className={tdr}>{r.pages}</td>
                    <td className={tdr}>{r.count}</td>
                    <td className={td}>{r.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト集計（2026年12月3日取得）。出現回数は「MVP」「Minimum Viable」「minimum viable」の出現数で、目次やキーワード欄も含みます。IPA公開ページは、別の制度名「JCMVP」に含まれる文字列を除いて数えました。ページ数はPDFのページ数です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            PDFの集計に使ったコマンドと出力は次のとおりです（ファイル名は当サイトで付けたもので、ds121.pdf がDS-121、ipa-000096627.pdf がIPAのバリエーションに関する資料、sg-en.pdf・sg-ja.pdf がスクラムガイドの英語版・日本語版、dxwp.pdf がDX白書2023、dxt25.pdf がDX動向2025の本文です）。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto mb-2"><code>{`for f in sg-en.pdf sg-ja.pdf ds121.pdf ds100.pdf ds110.pdf ds120.pdf ds130.pdf ipa-000081484.pdf ipa-000096627.pdf dxwp.pdf dxt25.pdf; do
  p=$(pdfinfo $f 2>/dev/null | awk '/^Pages/{print $2}')
  n=$(pdftotext -layout $f - 2>/dev/null | grep -o -E 'MVP|Minimum Viable|minimum viable' | wc -l | tr -d ' ')
  printf "%-22s %4s pages  MVP=%s\\n" $f $p $n
done

sg-en.pdf                14 pages  MVP=0
sg-ja.pdf                18 pages  MVP=0
ds121.pdf                37 pages  MVP=13
ds100.pdf               116 pages  MVP=0
ds110.pdf               322 pages  MVP=0
ds120.pdf               460 pages  MVP=0
ds130.pdf                20 pages  MVP=0
ipa-000081484.pdf        66 pages  MVP=0
ipa-000096627.pdf         6 pages  MVP=56
dxwp.pdf                407 pages  MVP=0
dxt25.pdf                72 pages  MVP=0`}</code></pre>
          <p className="text-xs text-slate-500 mb-4">当サイト実行（2026年12月3日、macOS・poppler の pdftotext／pdfinfo）。Wordのひな型は文書本体のXMLを展開して検索し、0件でした。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            集計から分かる点は3つです。第一に、MVPを説明している公的資料は、13件中、DS-121とIPAのアジャイル開発版モデル契約に関する2種類（3件）に限られました。第二に、IPAのモデル契約では、公開ページの図の注記にMVP開発の説明がある一方、契約書の本文（解説付きPDF・ひな型）にはMVPの語が出てきません。第三に、アジャイル開発の代表的なフレームワークの公式ガイドであるスクラムガイド2020年版にも、MVPの語はありません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、経済産業省の資料も確認の対象とする予定でしたが、当サイトの環境から同省のPDFを取得できなかったため、集計には含めていません。また、全文検索の結果は「MVP」という語の有無を示すもので、同じ考え方を別の言葉で説明している箇所までは数えていません。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PoC・プロトタイプとの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            MVPと混同されやすい言葉に、PoC（概念検証）とプロトタイプがあります。デジタル庁の標準ガイドライン群には、3つの言葉それぞれの説明があります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>用語</th>
                  <th className={th}>公的資料の説明（原文）</th>
                  <th className={th}>出典</th>
                  <th className={th}>主に確かめること（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>PoC（概念検証）</td>
                  <td className={td}>「新しい概念、サービスやツールについて、実現可能性や有効性などの検証やデモンストレーションを行うこと。Proof of Concept を略して、ＰｏＣと称する。」</td>
                  <td className={td}>DS-130「標準ガイドライン群用語集」（用語「概念検証」、2021年8月31日追加）</td>
                  <td className={td}>技術や考え方が実現できるか、効果があるか</td>
                </tr>
                <tr>
                  <td className={td}>プロトタイプ</td>
                  <td className={td}>「プロトタイピングとは、情報システムを本格的に構築する前に、試作品（プロトタイプ）を作成し、実物を見ながら要件を具体化していく手法です。」</td>
                  <td className={td}>DS-120「実践ガイドブック」第3編第7章（PDF 317ページ）</td>
                  <td className={td}>要件や使い勝手が関係者の考えと合っているか</td>
                </tr>
                <tr>
                  <td className={td}>MVP</td>
                  <td className={td}>「MVP とは、実用的で最小限の範囲で動くプロダクトを意味します。」</td>
                  <td className={td}>DS-121「アジャイル開発実践ガイドブック」14ページ</td>
                  <td className={td}>最小限の範囲で利用者の課題を解決できるか、利用者の反応から何を学べるか</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：デジタル庁 標準ガイドライン群（2026年12月3日確認）。右端の列は、原文とEric Ries氏の定義をもとにした当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            DS-120は、PoCの使い方として、利用実績の少ない技術を使う場合に「情報システムの設計・開発を行う前に概念検証（PoC）を実施するなどして、当該技術の実現可能性を評価することができる」と記載しています（第3編第2章、PDF 50ページ）。また、プロトタイピングについては、ウォーターフォール型の開発でも設計工程の中で取り入れることが増えていると説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            3つを並べると、PoCとプロトタイプは本格的な開発の前に行う検証・試作として説明されているのに対し、MVPは「実用的」に「動く」プロダクトとして説明されている点が異なります。ただし、民間の現場ではこれらの言葉が厳密に使い分けられていないこともあります。案件に参加する際は、どの意味で使われているかを最初に確認することをおすすめします。なお、DS-130の用語集にはPoCの項目がある一方、MVPの項目はありません（当サイト確認）。
          </p>
        </section>

        <section id="procurement" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">外部委託・契約でのMVPの扱い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DS-121は、アジャイル開発を調達する際に、調達仕様書に少なくとも2つの領域を設けることを求めています。「その時点で必須もしくは解決すべき優先度の高い開発範囲 (MVP)」と、「開発対象としたいが実現範囲と内容は調整可能」な範囲です。そのうえで、MVPについては確実に実現するように進め、そのほかの領域は開発を進めながら実現範囲と内容を決めていく方針を示しています（14〜15ページ）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じガイドブックは、MVPとして初期に開発したものが目的に合わない場合や、将来に向けて技術的な「負の遺産」になると想定される場合には、「MVP そのものを一度破棄して再度作り直すことがあり得ます」とし、作り直しの可能性を織り込んだマイルストーンを設定するよう求めています（24ページ）。MVPは完成品ではなく、作り直しも前提に含めた出発点として扱われています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            契約の面では、IPAが2022年3月14日に「アジャイル開発版モデル契約のバリエーションに関する議論について」を公表しています。準委任契約を前提とするモデル契約のバリエーションとして、MVPについてだけ完成保証を行う「MVP 完成保証付契約例」を関係者に示し、意見を求めた結果をまとめた資料です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>資料に記載された主な意見</th>
                  <th className={th}>原文（要旨の抜粋）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>アジャイルの考え方との関係</td><td className={td}>「成果物の完成保証の考え方は、アジャイルの本質と整合せず、正しいアジャイル開発が行われなくなる」</td></tr>
                <tr><td className={td}>発注者にとっての効果</td><td className={td}>「MVP について費用を固定して完成保証をすることは、ユーザにとってそれほどメリットはない」</td></tr>
                <tr><td className={td}>アジャイル開発を選ぶ理由との関係</td><td className={td}>「そもそも MVP の要件を確定できるならアジャイル開発を選択する必要性がない」</td></tr>
                <tr><td className={td}>交渉への影響</td><td className={td}>「費用が固定される MVP の内容を決める際、ユーザとベンダの間で利害が衝突して交渉に時間を要し、結果的にアジャイル開発の迅速性が失われるおそれがある」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：IPA 社会基盤センター「アジャイル開発版モデル契約のバリエーションに関する議論について」（2022年3月14日）1〜2ページ。項目名は当サイトで付けたものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同資料は、意見を総合すると、MVPの完成保証については「否定的なものがほとんどであった」としています。完成保証へのニーズに応える方法としては、要件定義（準委任）とMVP部分（請負）とアジャイル開発部分（準委任）を組み合わせる複合契約や、成果完成型準委任契約を用いる方法などが意見として紹介されています。請負と準委任の違いや、アジャイル開発版モデル契約の基本的な考え方は、<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>の「ウォーターフォール開発との違いと契約」の節をご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書や面接でMVP開発の経験を説明する場合、本記事で確かめたとおり、MVPという言葉は資料や組織によって意味の置き方が異なります。当サイトでは、「MVP開発を担当した」とだけ書くのではなく、次の点を具体的に書き添えることをおすすめしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>書き添える点</th>
                  <th className={th}>記載の例（形式）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>MVPで確かめようとした仮説</td><td className={td}>「〇〇の業務を△△で代替できるか」を確かめるために、□□の機能だけを先に開発した</td></tr>
                <tr><td className={td}>MVPに含めた範囲と外した範囲</td><td className={td}>必須とした機能、後回しにした機能と、その判断の理由</td></tr>
                <tr><td className={td}>MVPの後に行ったこと</td><td className={td}>利用者の反応を受けて機能を追加した、方針を変えた、作り直した、など</td></tr>
                <tr><td className={td}>契約・体制</td><td className={td}>自社開発か受託開発か、受託の場合は準委任か請負か、自分の役割</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表は当サイトによる整理です。職務経歴書の書き方は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>もご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            MVPの範囲や優先順位を決める役割は、プロダクトの責任者が担うことが多い仕事です。プロダクトマネージャーの役割とIPAのデジタルスキル標準での位置づけは<Link href="/knowledge/product-manager/" className="text-blue-600 hover:underline">プロダクトマネージャーとは</Link>、プロダクト検証の段階にあるスタートアップと大企業の働き方の違いは<Link href="/knowledge/startup-vs-enterprise/" className="text-blue-600 hover:underline">スタートアップと大企業の比較</Link>、自社開発と受託開発の違いは<Link href="/knowledge/ukeoi-vs-jisha/" className="text-blue-600 hover:underline">受託開発と自社開発の違い</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月3日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>デジタル庁「デジタル社会推進標準ガイドライン」（DS-100・DS-110・DS-120・DS-121・DS-130の掲載ページ）：<a href="https://www.digital.go.jp/resources/standard_guidelines" target="_blank" rel="noopener noreferrer" className={ext}>https://www.digital.go.jp/resources/standard_guidelines</a></li>
            <li>デジタル庁 DS-121「アジャイル開発実践ガイドブック」本文PDF：<a href="https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/150a60b4/20220422_resources_standard_guidelines_guidebook_01.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/150a60b4/20220422_resources_standard_guidelines_guidebook_01.pdf</a></li>
            <li>デジタル庁 DS-130「標準ガイドライン群用語集」本文PDF：<a href="https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/bb231f8c/20260715_resources_standard_guidelines_glossary_01.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/bb231f8c/20260715_resources_standard_guidelines_glossary_01.pdf</a></li>
            <li>デジタル庁 DS-120「デジタル・ガバメント推進標準ガイドライン実践ガイドブック」本文PDF：<a href="https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/0af5ce68/20260715_resources_standard_guidelines_guideline_05.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/0af5ce68/20260715_resources_standard_guidelines_guideline_05.pdf</a></li>
            <li>IPA「情報システム・モデル取引・契約書（アジャイル開発版）」：<a href="https://www.ipa.go.jp/digital/model/agile20200331.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/digital/model/agile20200331.html</a></li>
            <li>IPA「アジャイル開発版モデル契約のバリエーションに関する議論について」：<a href="https://www.ipa.go.jp/digital/model/ug65p90000001ldr-att/000096627.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/digital/model/ug65p90000001ldr-att/000096627.pdf</a></li>
            <li>IPA「アジャイル開発外部委託モデル契約（解説付き）」：<a href="https://www.ipa.go.jp/digital/model/ug65p90000001ldr-att/000081484.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/digital/model/ug65p90000001ldr-att/000081484.pdf</a></li>
            <li>IPA「DX白書2023」：<a href="https://www.ipa.go.jp/publish/wp-dx/dx-2023.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/publish/wp-dx/dx-2023.html</a></li>
            <li>IPA「DX動向2025」：<a href="https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2025.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2025.html</a></li>
            <li>Ken Schwaber・Jeff Sutherland「スクラムガイド」2020年版（英語版）：<a href="https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-US.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-US.pdf</a></li>
            <li>同（日本語版）：<a href="https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Japanese.pdf" target="_blank" rel="noopener noreferrer" className={ext}>https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Japanese.pdf</a></li>
            <li>Eric Ries「Minimum Viable Product: a guide」（2009年8月3日）：<a href="https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html" target="_blank" rel="noopener noreferrer" className={ext}>https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html</a></li>
            <li>The Lean Startup「Methodology」：<a href="https://theleanstartup.com/principles" target="_blank" rel="noopener noreferrer" className={ext}>https://theleanstartup.com/principles</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "アジャイル開発とは", href: "/knowledge/agile/" },
              { name: "プロダクトマネージャーとは", href: "/knowledge/product-manager/" },
              { name: "スタートアップと大企業の比較", href: "/knowledge/startup-vs-enterprise/" },
              { name: "受託開発と自社開発の違い", href: "/knowledge/ukeoi-vs-jisha/" },
              { name: "職務経歴書の書き方", href: "/knowledge/resume/" },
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
