import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "テキストマイニングの無料ツール比較｜AIテキストマイニング・KH Coderの制限と実測【2026年】";
const DESCRIPTION =
  "無料で使えるテキストマイニングツールを、ユーザーローカルのAIテキストマイニング、KH Coder、MeCab・Janomeなどに分けて比較します。文字数や段落数の制限、商用利用、入力データの扱いを公式情報で確認し、法律の条文で分割結果と処理時間を実測しました。";
const URL = "/knowledge/text-mining/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "テキストマイニングとは" },
  { id: "compare", label: "無料で使えるツールの比較" },
  { id: "userlocal", label: "ユーザーローカル「AIテキストマイニング」の無料の範囲" },
  { id: "khcoder", label: "KH Coderの無料版と有償版の違い" },
  { id: "library", label: "Pythonで使うライブラリのライセンスと動作環境" },
  { id: "test", label: "個人情報保護法の条文で比べた分割結果と処理時間（当サイト実測）" },
  { id: "code", label: "頻出語を数えるPythonコード" },
  { id: "genai", label: "従来の手法と生成AIの違い" },
  { id: "caution", label: "業務データを入力するときの注意" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2 align-top";
const link = "text-blue-600 hover:underline";

const tools = [
  {
    name: "AIテキストマイニング（ユーザーローカル）",
    type: "ブラウザ型",
    env: "ブラウザ",
    free: "登録なしで1文書の解析が可能。入力欄は10,000文字、ファイルは10,000文字・10MBまで",
    data: "提供会社のサーバーに送信。AIの学習等には利用されないと説明",
    license: "結果の論文・レポートへの掲載は無料（ツール名とURLを記載）",
  },
  {
    name: "KH Coder Startingエディション",
    type: "インストール型",
    env: "Windows（公式の動作環境はWindows 11 日本語版）",
    free: "自分のデータは最初の100段落まで。品詞の選択は不可",
    data: "分析にネット接続が不要",
    license: "本体はGNU GPL。学術・商業のどちらの目的でも利用可",
  },
  {
    name: "MeCab",
    type: "ライブラリ型",
    env: "Unix・Windows（Python版はMac・Linux・Windows）",
    free: "機能や文字数の制限の記載なし",
    data: "手元のパソコンで処理",
    license: "GPL・LGPL・BSDから選択",
  },
  {
    name: "Janome",
    type: "ライブラリ型",
    env: "Python 3.11以上（0.5.1）",
    free: "機能や文字数の制限の記載なし",
    data: "手元のパソコンで処理",
    license: "Apache License 2.0",
  },
  {
    name: "SudachiPy",
    type: "ライブラリ型",
    env: "Python 3.10以上（開発版の説明）",
    free: "機能や文字数の制限の記載なし",
    data: "手元のパソコンで処理",
    license: "Apache License 2.0（辞書も同じ）",
  },
  {
    name: "GiNZA",
    type: "ライブラリ型",
    env: "Python 3.10以上（5.3.0以降）",
    free: "機能や文字数の制限の記載なし",
    data: "手元のパソコンで処理",
    license: "MIT License",
  },
];

const khEditions = [
  { name: "Starting", price: "無料", academic: "無料", pc: "1台", note: "機能制限のある公開テスト（beta）版" },
  { name: "Base", price: "59,950円", academic: "24,750円", pc: "2台", note: "機能制限なしの正式版。1年間のアップデート付き" },
  { name: "Master", price: "196,900円", academic: "69,850円", pc: "2台", note: "Baseの内容に、導入のサポートとセミナー受講券（1名）を追加" },
  { name: "Pro", price: "396,000円", academic: "設定なし", pc: "2台", note: "Masterの内容に、使い方のQ&A対応（年6回）を追加" },
];

const results = [
  { name: "Janome", ver: "0.5.0（辞書を内蔵）", time: "0.92秒", tokens: "40,532", types: "1,117" },
  { name: "MeCab＋IPADIC", ver: "mecab-python3 1.0.12／ipadic 1.0.0", time: "0.02秒", tokens: "40,538", types: "1,115" },
  { name: "MeCab＋UniDic", ver: "mecab-python3 1.0.12／unidic-lite 1.0.8", time: "0.02秒", tokens: "42,433", types: "1,106" },
  { name: "SudachiPy（短い単位・A）", ver: "0.6.11／SudachiDict-core 20260723", time: "0.03秒", tokens: "41,911", types: "1,221" },
  { name: "SudachiPy（長い単位・C）", ver: "0.6.11／SudachiDict-core 20260723", time: "0.03秒", tokens: "39,406", types: "1,289" },
  { name: "GiNZA", ver: "5.2.1／ja_ginza 5.2.0", time: "20.06秒", tokens: "39,406", types: "1,289" },
];

const splits = [
  { word: "個人情報保護委員会", short: "個人｜情報｜保護｜委員｜会", long: "個人情報保護委員会" },
  { word: "個人情報取扱事業者", short: "個人｜情報｜取扱｜事業｜者", long: "個人情報｜取扱｜事業者" },
  { word: "匿名加工情報", short: "匿名｜加工｜情報", long: "匿名｜加工｜情報" },
  { word: "機械学習エンジニア", short: "機械｜学習｜エンジニア", long: "機械学習｜エンジニア" },
];

const ranking = [
  { r: 1, a: "情報（986）", b: "個人情報（482）" },
  { r: 2, a: "個人（809）", b: "規定（406）" },
  { r: 3, a: "規定（406）", b: "情報（383）" },
  { r: 4, a: "行政（375）", b: "当該（369）" },
  { r: 5, a: "当該（363）", b: "機関（351）" },
  { r: 6, a: "機関（352）", b: "こと（288）" },
  { r: 7, a: "こと（288）", b: "場合（280）" },
  { r: 8, a: "場合（280）", b: "行政（277）" },
  { r: 9, a: "とき（262）", b: "とき（262）" },
  { r: 10, a: "事業（239）", b: "もの（228）" },
];

const sampleCode = `import sys
from collections import Counter
from janome.tokenizer import Tokenizer
from janome.analyzer import Analyzer
from janome.tokenfilter import CompoundNounFilter

STOP = {"こと", "もの", "とき", "場合", "ため", "当該", "規定"}
t = Tokenizer()
compound = Analyzer(tokenizer=t, token_filters=[CompoundNounFilter()])

def count(tokens_of):
    c = Counter()
    for line in open(sys.argv[1], encoding="utf-8"):
        for tok in tokens_of(line.strip()):
            w = tok.surface
            if tok.part_of_speech.startswith("名詞") and len(w) >= 2 and w not in STOP:
                c[w] += 1
    return c

print("分割のまま", count(t.tokenize).most_common(10))
print("複合名詞化", count(compound.analyze).most_common(10))`;

const sampleOutput = `分割のまま [('情報', 986), ('個人', 809), ('行政', 375), ('機関', 352), ('事業', 239), ('請求', 223), ('加工', 211), ('委員', 205), ('開示', 194), ('利用', 184)]
複合名詞化 [('一項', 217), ('行政機関', 130), ('本人', 128), ('二項', 126), ('個人情報', 125), ('長等', 124), ('提供', 114), ('必要', 112), ('前項', 102), ('情報', 92)]`;

const faqs = [
  {
    q: "テキストマイニングは無料でできますか？",
    a: "できます。短い文章をブラウザで試す場合は、ユーザーローカルの「AIテキストマイニング」が登録なしで10,000文字まで使えます。パソコンに入れて使う場合はKH CoderのStartingエディションが無料ですが、自分のデータは最初の100段落までしか分析できません。プログラムを書ける場合は、MeCab・Janome・SudachiPy・GiNZAといったオープンソースのライブラリを利用できます（いずれも2026年12月26日確認）。",
  },
  {
    q: "ユーザーローカルのAIテキストマイニングに入力したデータは公開されますか？",
    a: "公式の「よくある質問」では、入力した本人が結果のURLを外部に公開しないかぎり、勝手に公開されることはないと説明されています。生成AIなどのAI学習に利用されることもないとされています。一方、入力画面には「外部に公開（URLを知っている全員が閲覧可能）」という公開設定があるため、解析の前に設定を確認してください。",
  },
  {
    q: "KH Coderは今も無料ですか？",
    a: "無料版はありますが、制限があります。Startingエディション（無料）は、自分のデータの分析対象が最初の100段落まで、強制抽出語と無視する語の指定が各1語まで、品詞の選択は不可です。制限のない正式版はBaseエディション（通常ライセンス59,950円・税込）からです。Mac版は12,800円で別に販売されています（2026年12月26日確認）。",
  },
  {
    q: "無料のツールを仕事で使ってもよいですか？",
    a: "ライセンスや規約によります。KH Coder本体は学術・商業のどちらの目的でも自由に利用できると説明されています。MeCab・Janome・SudachiPy・GiNZAは、それぞれGPL・LGPL・BSDの選択制、Apache License 2.0、Apache License 2.0、MIT Licenseで公開されています。ソフトウェアを製品に組み込んで配布する場合は、著作権表示などの条件を原文でご確認ください。",
  },
  {
    q: "形態素解析とテキストマイニングは何が違いますか？",
    a: "形態素解析は、文章を単語などの単位に分割し、品詞を付ける処理です。テキストマイニングは、分割した語の出現回数や、語どうしの共起（同じ文に一緒に出てくること）などを集計し、文章の傾向を読み取る作業全体を指します。形態素解析は、日本語のテキストマイニングの前処理にあたります。",
  },
  {
    q: "ChatGPTなどの生成AIがあれば、テキストマイニングツールは不要ですか？",
    a: "用途が異なるため、一方だけで足りるとは限りません。語の出現回数のように、同じ手順で同じ値を再現したい集計には、形態素解析と集計の組み合わせが向いています。自由回答の要約や分類の案出しには生成AIが使えますが、個人情報保護委員会は、応答結果に不正確な内容が含まれることがあると注意を促しています。",
  },
];

export default function TextMiningKnowledgePage() {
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
          { name: "テキストマイニングの無料ツール" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          テキストマイニングの無料ツール比較｜AIテキストマイニング・KH Coderの制限と実測
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月26日 | 公式情報の確認日: 2026年12月26日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】無料で使えるテキストマイニングツール</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>無料で使えるツールは、ブラウザ型・インストール型・プログラムから使うライブラリ型の3つに分けられます。短い文章を試すならブラウザ型、量の多い文章を無料で処理するならライブラリ型が候補になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・ブラウザ型：ユーザーローカルの「AIテキストマイニング」は、登録なしで10,000文字まで解析できます</li>
              <li>・インストール型：KH Coderの無料版（Starting）は、自分のデータの分析対象が最初の100段落までです</li>
              <li>・ライブラリ型：MeCab・Janome・SudachiPy・GiNZAはオープンソースで、手元のパソコンの中で処理できます</li>
              <li>・当サイトの実測では、同じ約6.5万字の条文でも、ツールによって最多の名詞が「情報」と「個人情報」に分かれました</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、無料で使える範囲と制限、対応OS、ライセンス、入力データの取り扱いを、各ツールの公式サイトと公開されているライセンスの原文で確認しました。あわせて、個人情報保護法の条文を使い、4種類のライブラリで日本語の分割結果と処理時間を比べています。
        </p>

        <DataNote
          surveyedAt="2026年12月26日"
          sources={[
            "ユーザーローカル「AIテキストマイニング」",
            "KH Coder公式サイト",
            "SCREENアドバンストシステムソリューションズ",
            "MeCab・Janome・SudachiPy・GiNZAの公式文書",
            "個人情報保護委員会",
            "e-Gov法令検索",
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

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">テキストマイニングとは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            テキストマイニングは、大量の文章を分析して有益な情報を得る手法です。ユーザーローカルの発表では、分析の対象として、アンケートの自由記述、コールセンターなどの問い合わせ履歴、Web上のクチコミが挙げられています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本語の文章は単語の間に空白がないため、はじめに文章を単語などの単位に分割し、品詞を付ける処理が必要です。この処理を形態素解析と呼びます。分割した後の主な集計には、次のものがあります。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li><strong>頻出語の集計</strong>：語ごとの出現回数を数えます。</li>
            <li><strong>特徴語の抽出</strong>：一般的な文書でもよく出る語の重みを軽くし、その文書に特有の語を取り出します。代表的な計算方法はTF-IDFです。</li>
            <li><strong>共起の分析</strong>：同じ文の中に一緒に出てくる語の組み合わせを数えます。線で結んだ図を共起ネットワークと呼びます。</li>
            <li><strong>係り受けの分析</strong>：「値段が高くない」のように、修飾する語と修飾される語の関係を集計します。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            文章は、表の形に整っていないデータの一種です。データの種類や大量のデータを扱う考え方は<Link href="/knowledge/big-data/" className={link}>ビッグデータとは</Link>でご説明しています。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">無料で使えるツールの比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式情報を確認できた6つのツールを、同じ項目で整理しました。市場にあるすべてのツールを網羅したものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ツール</th>
                  <th className={th}>種類</th>
                  <th className={th}>動作環境</th>
                  <th className={th}>無料の範囲</th>
                  <th className={th}>入力データの扱い</th>
                  <th className={th}>ライセンス・利用条件</th>
                </tr>
              </thead>
              <tbody>
                {tools.map((t) => (
                  <tr key={t.name}>
                    <td className={td}>{t.name}</td>
                    <td className={td}>{t.type}</td>
                    <td className={td}>{t.env}</td>
                    <td className={td}>{t.free}</td>
                    <td className={td}>{t.data}</td>
                    <td className={td}>{t.license}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：各ツールの公式サイト・README・ライセンス文書（2026年12月26日確認。URLは出典一覧に記載）。「手元のパソコンで処理」は、当サイトが各ライブラリを導入して動作を確認した結果にもとづく整理です。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">目的別の選び方（当サイトの整理）</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>公開されている短い文章を試したい場合は、ブラウザ型</li>
            <li>プログラムを書かずに、共起ネットワークなどの統計的な分析を手元で行いたい場合は、インストール型</li>
            <li>文章の量が多い場合や、同じ集計を定期的に繰り返す場合は、ライブラリ型</li>
          </ul>
        </section>

        <section id="userlocal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ユーザーローカル「AIテキストマイニング」の無料の範囲</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「AIテキストマイニング」は、株式会社ユーザーローカルが2019年4月に無料で提供を始めたツールです。文章を貼り付けるかファイルをアップロードすると、ワードクラウドや共起の図などが表示されます。登録していない状態の入力画面と「よくある質問」で確認できた内容は、次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>確認できた内容</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>文字数の上限</td><td className={td}>入力欄は10,000文字。ファイルは最大10,000文字、10MBまで</td></tr>
                <tr><td className={td}>対応するファイル</td><td className={td}>txt、csv、docx、xlsx・xlsm、pptx、pdf</td></tr>
                <tr><td className={td}>無料のユーザー登録</td><td className={td}>登録後に使える機能がある（固有名詞や除外語を設定する辞書の作成、個人情報匿名化ツールのベータ版など）</td></tr>
                <tr><td className={td}>より長い文章</td><td className={td}>別ページの「大容量テキストマイニング」が案内されている</td></tr>
                <tr><td className={td}>AIの学習への利用</td><td className={td}>「生成AIなどのAI学習に利用されることはありません」と説明</td></tr>
                <tr><td className={td}>データの公開</td><td className={td}>本人が結果のURLを外部に公開しないかぎり、公開されないと説明</td></tr>
                <tr><td className={td}>論文・レポートへの掲載</td><td className={td}>許諾なく無料で利用可能。ツール名とURLの記載が必要</td></tr>
                <tr><td className={td}>報道・Webサイト・動画への掲載</td><td className={td}>出典の明記と、掲載媒体・概要の報告を行えば無料</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：ユーザーローカル「AIテキストマイニング」の入力画面・よくある質問（2026年12月26日確認）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同社には有償版もあり、2019年10月の発表では月額5万円、初期費用5万円（いずれも税別）とされていました。発表に記載された製品ページは確認日の時点で開けなかったため、現在の料金は同社への確認が必要です。なお、公開されている利用規約は有償版を対象としたものです。無料版を業務で使う条件をまとめた規約は、当サイトが確認した範囲では見つかりませんでした。社内の規程で利用規約の確認が求められる場合は、同社の問い合わせ窓口でご確認ください。
          </p>
        </section>

        <section id="khcoder" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">KH Coderの無料版と有償版の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            KH Coderは、立命館大学の樋口耕一教授が開発した、計量テキスト分析とテキストマイニングのためのソフトウェアです。プログラミングをせずにマウスで操作でき、分析にネット接続を必要としません。Windows版は、株式会社SCREENアドバンストシステムソリューションズが4つのエディションで提供しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>エディション</th>
                  <th className={th}>通常（税込）</th>
                  <th className={th}>アカデミック（税込）</th>
                  <th className={th}>台数</th>
                  <th className={th}>内容</th>
                </tr>
              </thead>
              <tbody>
                {khEditions.map((e) => (
                  <tr key={e.name}>
                    <td className={td}>{e.name}</td>
                    <td className={td}>{e.price}</td>
                    <td className={td}>{e.academic}</td>
                    <td className={td}>{e.pc}</td>
                    <td className={td}>{e.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：SCREENアドバンストシステムソリューションズ「KH Coder オフィシャルパッケージ」（2026年12月26日確認）。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">無料版（Starting）の制限</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>分析対象は、データファイルの最初の100段落目まで</li>
            <li>強制抽出語と無視する語の指定は、それぞれ1語のみ</li>
            <li>分析対象の品詞の種類は選択できない</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            同梱のチュートリアルデータと、公式の入門書などに付属するデータは、100段落を超えて全件を分析できます。ダウンロードには、氏名・所属・メールアドレスを入力する申込みが必要です。授業向けには、条件付きで受講生が無料で使えるライセンスも用意されています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Macでは、Apple Silicon（M1以降）とmacOS 11以降に対応した「KH Coder for Mac」が12,800円で提供されています。公式サイトでは、使用しているツールのバージョンが異なるため、Windows版とは分析結果がわずかに異なると説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            KH Coder本体はGNU GPLで公開されており、学術・商業のどちらの目的でも自由に利用できます。ただし、2023年12月以降、インストーラと一部の同梱ツールは企業の製品となっており、再配布とリバースエンジニアリングが禁じられています。
          </p>
        </section>

        <section id="library" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Pythonで使うライブラリのライセンスと動作環境</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本語の形態素解析に使える4つのライブラリについて、公式文書の記載を整理しました。ライブラリ本体と辞書でライセンスが分かれている場合があるため、製品に組み込む際は両方の確認が必要です。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-3 list-disc pl-5">
            <li><strong>MeCab</strong>：京都大学とNTTの共同研究を通じて開発された解析エンジンです。GPL・LGPL・BSDのいずれかのライセンスで利用できます。公式サイトの新着情報では、2013年2月の0.996が最新です。Pythonから使う場合は mecab-python3 と辞書を別々に導入します。mecab-python3 の説明では、更新が止まっているIPADICよりも、UniDic系の辞書が推奨されています。</li>
            <li><strong>Janome</strong>：Pythonだけで書かれ、辞書を内蔵しています。ほかのソフトウェアを追加せずに導入できる点が特徴です。2026年11月7日に0.5.1が公開され、Python 3.11以上が必要です。</li>
            <li><strong>SudachiPy</strong>：分割の単位をA（短い）・B（中間）・C（長い）から選べます。辞書はsmall・core・fullの3種類で、別に導入します。</li>
            <li><strong>GiNZA</strong>：リクルートと国立国語研究所の共同研究の成果を含むライブラリです。分割に加えて、係り受けや固有表現も解析します。内部でspaCyとSudachiPyを使っています。</li>
          </ul>
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mt-6 text-sm text-slate-700 leading-relaxed">
            SudachiPyは0.7で辞書の形式が変わりました。0.6系では2026年10月版より前の辞書、0.7系では2026年10月版（v202610）以降の辞書が必要で、両者に互換性はありません。公式の説明では、0.7系は不安定で変更が入る可能性があるため、バージョンを固定して使うよう案内されています。
          </div>
          <p className="text-slate-600 leading-relaxed mt-4">
            Pythonのバージョンごとのサポート期限は<Link href="/knowledge/python/" className={link}>Pythonとは</Link>に掲載しています。
          </p>
        </section>

        <section id="test" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">個人情報保護法の条文で比べた分割結果と処理時間（当サイト実測）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ文章でも、ライブラリと辞書によって分割の結果は変わります。当サイトでは、e-Gov法令検索のAPIから取得した「個人情報の保護に関する法律」の本則（65,379字）を、6通りの設定で解析しました。法令は、著作権法第13条により著作権の対象とならない文章です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ライブラリ</th>
                  <th className={th}>版</th>
                  <th className={th}>処理時間</th>
                  <th className={th}>分割後の語数</th>
                  <th className={th}>語の種類</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.ver}</td>
                    <td className={td}>{r.time}</td>
                    <td className={td}>{r.tokens}</td>
                    <td className={td}>{r.types}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト実測（2026年12月26日）。Apple M4・メモリ16GB・macOS 26.5.2・Python 3.9.6。条文を1文ずつ渡し、3回測定した中央値です。辞書やモデルの読み込み時間は含みません。語数には句読点や括弧を含みます。Python 3.9で動く版を使ったため、JanomeとGiNZAは最新版ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            処理時間は、C++やRustで作られたMeCabとSudachiPyが0.02〜0.03秒、Pythonだけで書かれたJanomeが0.92秒でした。GiNZAは20.06秒かかりましたが、分割だけでなく係り受けなども同時に解析しているため、同じ作業の速さを比べた値ではありません。頻出語を数えるだけであればSudachiPyなどで足り、文の構造まで調べる場合にGiNZAが候補になります。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">複合語の分割の違い</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>元の語</th>
                  <th className={th}>Janome・MeCab・SudachiPy（A）</th>
                  <th className={th}>SudachiPy（C）・GiNZA</th>
                </tr>
              </thead>
              <tbody>
                {splits.map((s) => (
                  <tr key={s.word}>
                    <td className={td}>{s.word}</td>
                    <td className={td}>{s.short}</td>
                    <td className={td}>{s.long}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">頻出する名詞の上位10語</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>順位</th>
                  <th className={th}>Janome（回）</th>
                  <th className={th}>SudachiPy・C（回）</th>
                </tr>
              </thead>
              <tbody>
                {ranking.map((r) => (
                  <tr key={r.r}>
                    <td className={td}>{r.r}</td>
                    <td className={td}>{r.a}</td>
                    <td className={td}>{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト集計。2文字以上の名詞を対象とし、除外語は設定していません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            短い単位で分割するJanomeでは「情報」が986回で最多となり、長い単位で分割するSudachiPy（C）では「個人情報」が482回で最多となりました。条文の文字列をそのまま検索すると「個人情報」は601か所にあります。SudachiPy（C）の回数がこれより少ないのは、「個人情報保護委員会」（83か所）のように、より長い1語として数えられた分があるためです。頻出語の表を資料に載せるときは、使ったツール・辞書・版をあわせて記載すると、読み手が結果を検証できます。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">頻出語を数えるPythonコード</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次のコードは、テキストファイルから2文字以上の名詞を取り出し、多い順に10語を表示します。導入は <code>pip install janome</code>、実行は <code>python count_words.py 対象ファイル.txt</code> です。上の実測と同じ条文で動作を確認しました。
          </p>
          <pre className="bg-slate-900 text-slate-100 text-xs leading-5 rounded-lg p-4 overflow-x-auto mb-4"><code>{sampleCode}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-2">実行結果は次のとおりです。</p>
          <pre className="bg-slate-50 border border-slate-200 text-slate-700 text-xs leading-5 rounded-lg p-4 overflow-x-auto mb-4"><code>{sampleOutput}</code></pre>
          <p className="text-slate-600 leading-relaxed">
            <code>STOP</code> は、集計から除く語（ストップワード）です。連続する名詞をつなげる「複合名詞化」を行うと「行政機関」「個人情報」がまとまる一方、「一項」「長等」のような語も上位に入りました。1回の集計で終えず、結果を見て除外語や辞書を調整する作業が必要です。
          </p>
        </section>

        <section id="genai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">従来の手法と生成AIの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            「AIテキストマイニング」という言葉は、ユーザーローカルのツール名のほか、AIを使った文章の分析全般を指して使われることがあります。ここでは、語を数える従来の手法と、文章を生成するAIに指示して分析する方法の違いを整理します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>観点</th>
                  <th className={th}>形態素解析と集計</th>
                  <th className={th}>生成AIへの指示</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>得意な作業</td><td className={td}>語の出現回数、共起、文書どうしの比較</td><td className={td}>自由回答の分類、要約、分類名の案出し</td></tr>
                <tr><td className={td}>結果の再現</td><td className={td}>同じ版と辞書を使えば、同じ件数を確認しやすい</td><td className={td}>同じ指示でも応答が変わることがあり、件数は別の方法で確かめる必要がある</td></tr>
                <tr><td className={td}>根拠の確認</td><td className={td}>該当する文を検索して照合できる</td><td className={td}>応答に不正確な内容が含まれることがあり、元の文との照合が必要</td></tr>
                <tr><td className={td}>主な手間</td><td className={td}>除外語や辞書の調整</td><td className={td}>指示文の調整、結果の抜き取り確認、入力データの管理</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイトの整理。応答に不正確な内容が含まれることがある点は、個人情報保護委員会の注意喚起（2023年6月2日）にもとづきます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            両者は組み合わせることもできます。たとえば、生成AIで自由回答の分類案を作り、各分類の件数はプログラムで集計する方法です。ユーザーローカルも、アンケートの自由回答をAIで分類する「AIアフターコーディング」を、テキストマイニングツールと併用できるサービスとして案内しています。生成AIの基盤となる技術は<Link href="/knowledge/llm/" className={link}>LLM（大規模言語モデル）とは</Link>、AI全体の分類は<Link href="/knowledge/ai-types/" className={link}>AIの種類とは</Link>でご説明しています。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">業務データを入力するときの注意</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            アンケートや問い合わせ履歴には、氏名や連絡先などの個人情報が含まれることがあります。外部のサービスに入力する前に、次の点の確認が必要です。
          </p>
          <ol className="text-slate-600 leading-relaxed space-y-3 list-decimal pl-5">
            <li><strong>利用目的の範囲内か</strong>：個人情報保護委員会は、生成AIサービスに個人情報を含む指示を入力する場合、特定した利用目的の達成に必要な範囲内であることを十分に確認するよう求めています。</li>
            <li><strong>入力したデータが機械学習に使われないか</strong>：同委員会は、本人の同意を得ずに個人データを入力し、応答結果の出力以外の目的で扱われた場合、個人情報保護法の規定に違反する可能性があるとしています。そのうえで、提供事業者が機械学習に利用しないことなどを十分に確認するよう求めています。</li>
            <li><strong>別の事業者に送信されないか</strong>：ツールの提供会社が、他社の生成AIなどを使っている場合があります。ユーザーローカルの有償版の規約では、入力データをAPIを通じて外部のサービスに送信することが、サービスの提供・利用の目的に含まれると定められています。</li>
            <li><strong>結果の公開設定</strong>：結果のページをURLで共有できるツールでは、公開範囲を解析の前に確認します。</li>
            <li><strong>他人の文章の権利</strong>：著作権法第30条の4は、情報解析のための利用を、必要と認められる限度で認めています。ただし、著作権者の利益を不当に害する場合は対象外です。収集元のサイトの利用規約は、これとは別に確認が必要です。</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mt-4">
            外部に送信できないデータは、ライブラリ型やKH Coderのように手元で処理できるツールを使う方法があります。生成AIを手元で動かす方法は<Link href="/knowledge/local-llm/" className={link}>ローカルLLMとは</Link>でご説明しています。本節は一般的な情報の整理であり、個別の判断は社内の担当部門や専門家にご確認ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            テキストマイニングの作業は、データの取得、個人情報の除去、分割と集計、結果の説明に分けられます。ブラウザ型のツールで1回だけ分析する場合と異なり、業務で継続して使うには、処理の自動化、辞書の管理、ライブラリの版の固定が必要になります。この部分は、開発や運用の経験を活かせる作業です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            データ分析の仕事への転職を検討している場合は、公開されている文章を使って、データの出どころ、使ったライブラリと版、除外語を決めた理由、結果から言えないことまでをまとめると、作業の進め方を説明する材料になります。勤務先のデータは使わないでください。職種の違いは<Link href="/knowledge/data-analyst/" className={link}>データアナリストとは</Link>、求人の探し方は<Link href="/skill/data-analyst/" className={link}>データアナリストの転職ガイド</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月26日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>ユーザーローカル「AIテキストマイニング」：https://textmining.userlocal.jp/</li>
            <li>ユーザーローカル「よくある質問：AIテキストマイニングツール」：https://textmining.userlocal.jp/questions</li>
            <li>ユーザーローカル「AIアフターコーディング」：https://textmining.userlocal.jp/after_coding2/solutions</li>
            <li>ユーザーローカル「AI技術を活用したテキストマイニング（文書解析）ツールを公開」（2019年4月25日）：https://www.userlocal.jp/press/20190425at/</li>
            <li>ユーザーローカル「AIテキストマイングツール有償版を提供開始」（2019年10月8日）：https://www.userlocal.jp/press/20191008ta/</li>
            <li>ユーザーローカル「ユーザーローカルクラウドサービス規約（有償版）」：https://info.userlocal.jp/terms/?service_id=textmining</li>
            <li>KH Coder公式サイト：https://khcoder.net/</li>
            <li>KH Coder「ダウンロード」：https://khcoder.net/dl3.html</li>
            <li>KH Coder「使用許諾」：https://khcoder.net/license.html</li>
            <li>KH Coder「MacでKH Coderを」：https://khcoder.net/mac_com.html</li>
            <li>SCREENアドバンストシステムソリューションズ「KH Coder オフィシャルパッケージ」：https://www.screen.co.jp/as/solution/khcoder</li>
            <li>SCREENアドバンストシステムソリューションズ「Startingエディション 無料ダウンロード申込」：https://business.form-mailer.jp/fms/37df2414222454</li>
            <li>MeCab公式サイト：https://taku910.github.io/mecab/</li>
            <li>mecab-python3：https://github.com/SamuraiT/mecab-python3</li>
            <li>Janome公式文書：https://mocobeta.github.io/janome/</li>
            <li>SudachiPy（sudachi.rs）：https://github.com/WorksApplications/sudachi.rs</li>
            <li>SudachiDict：https://github.com/WorksApplications/SudachiDict</li>
            <li>GiNZA：https://github.com/megagonlabs/ginza</li>
            <li>個人情報保護委員会「生成AIサービスの利用に関する注意喚起等」（2023年6月2日）：https://www.ppc.go.jp/files/pdf/230602_alert_generative_AI_service.pdf</li>
            <li>e-Gov法令検索「個人情報の保護に関する法律」：https://laws.e-gov.go.jp/law/415AC0000000057</li>
            <li>e-Gov法令検索「著作権法」（第13条・第30条の4）：https://laws.e-gov.go.jp/law/345AC0000000048</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ビッグデータとは", href: "/knowledge/big-data/" },
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "AIの種類とは", href: "/knowledge/ai-types/" },
              { name: "データサイエンティストとは", href: "/knowledge/data-scientist/" },
              { name: "データアナリストの転職ガイド", href: "/skill/data-analyst/" },
              { name: "Pythonとは", href: "/knowledge/python/" },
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
