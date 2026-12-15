import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "チャットボットとは｜ルールベース型・検索型・生成AI型の違いを動くコードで解説【2026年】";
const DESCRIPTION =
  "チャットボットとは、文章や選択肢で質問すると自動で応答するプログラムです。3つの方式の違いを当サイトで動かしたPythonの例で示し、1966年のELIZA、国税庁の「ふたば」、自治体の導入件数、開発時の注意点を公式資料で整理しました。";
const URL = "/knowledge/chatbot/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "types", label: "チャットボットの3つの種類と違い" },
  { id: "code", label: "動かして比べる：ルールベース型と検索型" },
  { id: "history", label: "起源：1966年のELIZA" },
  { id: "cases", label: "国内の導入例と件数" },
  { id: "caution", label: "開発・導入するときの注意点" },
  { id: "career", label: "エンジニアの仕事との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "チャットボットとAIの違いは何ですか？",
    a: "チャットボットは「自動で応答する」という使い方を表す言葉で、AIはそれを実現する技術の1つです。決めた規則だけで動くルールベース型のように、AIを使わないチャットボットもあります。",
  },
  {
    q: "チャットボットとChatGPTは同じですか？",
    a: "ChatGPTは、大規模言語モデルを使って文章を作る対話型のサービスで、本記事の分類では生成AI型に当たります。企業や行政のサイトには、用意した回答を選んで示す方式のチャットボットもあり、すべてがChatGPTと同じ仕組みではありません。",
  },
  {
    q: "チャットボットに個人情報を入力してもよいですか？",
    a: "サービスごとの注意事項に従ってください。国税庁の「ふたば」は、個人情報を入力しないよう求めています。入力内容が記録や改善に使われる場合があるため、氏名や口座番号などは、入力を求められる正規の手続き以外では書かないことをおすすめします。",
  },
  {
    q: "チャットボットは自分で作れますか？",
    a: "簡単なものであれば作れます。本記事では、3件のFAQに答えるプログラムをPythonの標準機能だけで作りました。業務で使う場合は、回答データの整備、答えられない質問の引き継ぎ先、記録の取り扱いの設計が必要です。",
  },
];

export default function ChatbotPage() {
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
          { name: "チャットボットとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">チャットボットとは｜ルールベース型・検索型・生成AI型の違いを動くコードで解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月16日 | 公式資料の確認日: 2026年12月16日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】チャットボットの意味</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>チャットボットとは、利用者が文字の入力や選択肢で話しかけると、人に代わって自動で応答するプログラムです。応答の作り方によって、決めた規則で答える「ルールベース型」、用意した回答から近いものを選ぶ「検索型」、文章をその場で作る「生成AI型」の3つに整理できます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・3つの分類は、本記事で説明のために整理したものです。実際の製品は、複数の方式を組み合わせている場合があります</li>
              <li>・対話プログラムの初期の例は、1966年に論文が発表されたMITの「ELIZA」です。キーワードをもとに規則で応答を作る仕組みでした</li>
              <li>・国内の公的機関の例には、国税庁の「ふたば」があります。AIが回答を選んで提示するサービスで、有人のチャットではないと明記されています</li>
              <li>・全国の自治体では、チャットボットによる応答の導入件数が令和3年度の282件から令和5年度は369件に増えました（総務省調査）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「チャットボット」は、チャット（chat）とロボット（robot）を縮めたボット（bot）を組み合わせた言葉です。社内の問い合わせ窓口、行政サービスの案内、通販サイトのサポートなどで使われています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、ITエンジニアの方が仕組みの違いを理解できるように、ルールベース型と検索型を短いプログラムで実装し、同じ質問への応答を比べました。資料の確認日は2026年12月16日です。
          </p>

        <DataNote
          surveyedAt="2026年12月16日"
          sources={[
            "Weizenbaum「ELIZA」（Communications of the ACM, 1966年1月）",
            "国税庁 チャットボット（ふたば）",
            "総務省 自治体におけるAI・RPA活用促進（令和6年7月5日版）",
            "総務省 「AI事業者ガイドライン」掲載ページ",
            "EU AI法 第50条",
            "OWASP Top 10 for LLM Applications 2025",
            "個人情報保護委員会 生成AIサービスの利用に関する注意喚起",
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

        <section id="types" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">チャットボットの3つの種類と違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">応答の作り方</th><th className="border border-slate-200 px-3 py-2 text-left">得意なこと</th><th className="border border-slate-200 px-3 py-2 text-left">苦手なこと</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ルールベース型（シナリオ型）</td><td className="border border-slate-200 px-3 py-2">キーワードや選択肢ごとに、決めた回答を返す</td><td className="border border-slate-200 px-3 py-2">手続きの案内など、分岐が決まっている質問</td><td className="border border-slate-200 px-3 py-2">想定していない言い回し</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">検索型（FAQ型）</td><td className="border border-slate-200 px-3 py-2">用意した質問と回答の中から、入力に最も近いものを選ぶ</td><td className="border border-slate-200 px-3 py-2">質問の言い換えがあるFAQ</td><td className="border border-slate-200 px-3 py-2">用意していない内容。似た別の質問を選ぶことがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">生成AI型</td><td className="border border-slate-200 px-3 py-2">大規模言語モデル（LLM）が回答の文章を作る</td><td className="border border-slate-200 px-3 py-2">長い質問の要約や、複数の資料にまたがる説明</td><td className="border border-slate-200 px-3 py-2">事実と異なる文章を作ることがある</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            生成AI型で社内文書などを根拠に答えさせるときは、関連する文書を検索してからLLMに渡すRAG（検索拡張生成）がよく使われます。仕組みは<Link href="/knowledge/rag/" className="text-blue-600 hover:underline">RAGとは</Link>、LLMそのものは<Link href="/knowledge/llm/" className="text-blue-600 hover:underline">LLMとは</Link>でご説明しています。
          </p>
        </section>

        <section id="code" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">動かして比べる：ルールベース型と検索型</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            3件のFAQを持つ最小のチャットボットを、Pythonの標準機能だけで作りました。rule_bot はキーワードが含まれるかだけを調べ、search_bot は文字を2文字ずつに区切って、重なりの割合が最も大きいFAQを選びます。FAQの内容は、動作確認のために当サイトが作った例です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# ルールベースと検索型の違いを確かめる最小のチャットボット（標準ライブラリのみ）
FAQ = {
    "有給休暇の申請方法": "勤怠システムの「休暇申請」から申請してください。",
    "経費精算の締め日": "経費精算の締め日は毎月末日です。",
    "パスワードを忘れた": "ログイン画面の「再設定」から手続きしてください。",
}
RULES = [("有給", "有給休暇の申請方法"), ("経費", "経費精算の締め日"), ("パスワード", "パスワードを忘れた")]
FALLBACK = "該当する回答が見つかりません。担当者におつなぎします。"

def rule_bot(text):                      # キーワードが含まれるかだけを見る
    for word, key in RULES:
        if word in text:
            return FAQ[key]
    return FALLBACK

def grams(s):                            # 2文字ずつに区切る
    return {s[i:i + 2] for i in range(len(s) - 1)}

def search_bot(text, threshold=0.15):    # 文字の重なりが最も大きいFAQを選ぶ
    score, key = max((len(grams(text) & grams(q)) / len(grams(text) | grams(q)), q) for q in FAQ)
    return (FAQ[key] if score >= threshold else FALLBACK), round(score, 2)

for q in ["有給を取りたい", "休暇の申請方法は？", "有給休暇の残り日数は？", "社員食堂の営業時間は？"]:
    print(q, "|", rule_bot(q), "|", *search_bot(q))`}</code></pre>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">実行結果</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">入力した質問</th><th className="border border-slate-200 px-3 py-2 text-left">ルールベース型の応答</th><th className="border border-slate-200 px-3 py-2 text-left">検索型の応答</th><th className="border border-slate-200 px-3 py-2 text-right">検索型のスコア</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">有給を取りたい</td><td className="border border-slate-200 px-3 py-2">休暇申請の案内（正しい）</td><td className="border border-slate-200 px-3 py-2">該当なし</td><td className="border border-slate-200 px-3 py-2 text-right">0.08</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">休暇の申請方法は？</td><td className="border border-slate-200 px-3 py-2">該当なし</td><td className="border border-slate-200 px-3 py-2">休暇申請の案内（正しい）</td><td className="border border-slate-200 px-3 py-2 text-right">0.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">有給休暇の残り日数は？</td><td className="border border-slate-200 px-3 py-2">休暇申請の案内（質問とずれている）</td><td className="border border-slate-200 px-3 py-2">休暇申請の案内（質問とずれている）</td><td className="border border-slate-200 px-3 py-2 text-right">0.29</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">社員食堂の営業時間は？</td><td className="border border-slate-200 px-3 py-2">該当なし（正しい）</td><td className="border border-slate-200 px-3 py-2">該当なし（正しい）</td><td className="border border-slate-200 px-3 py-2 text-right">0.0</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトで2026年12月16日に Python 3 で実行しました。スコアは文字の重なりの割合（0〜1）で、0.15以上を回答の条件にしています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「有給」という単語があればルールベース型は答えられますが、単語がない言い換えには答えられません。検索型はその逆の結果になりました。3つ目の質問では、どちらも残り日数ではなく申請方法を案内しています。<strong>「答えられなかった質問」だけでなく「答えたが、ずれていた質問」を記録して見直すこと</strong>が、運用で必要になります。
          </p>
        </section>

        <section id="history" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">起源：1966年のELIZA</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            対話プログラムの初期の例として知られるのが、MITのジョセフ・ワイゼンバウムが開発したELIZAです。<a href="https://web.stanford.edu/class/cs124/p36-weizenabaum.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">1966年1月の論文</a>では、入力文を「キーワードによって起動する分解規則」で分析し、その規則に対応する「再構成規則」で応答を作ると説明されています。規則のまとまりは「スクリプト」と呼ばれ、書き換えられるようになっていました。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            論文は、キーワードの特定や、キーワードがない場合の応答の作り方を、技術上の課題に挙げています。上のプログラムで「該当なし」をどう返すかという問題は、60年前の論文でも扱われていたことになります。
          </p>
        </section>

        <section id="cases" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">国内の導入例と件数</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">国税庁「チャットボット（ふたば）」</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.nta.go.jp/taxes/shiraberu/chatbot/index.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">国税庁</a>は、年末調整、所得税や消費税の確定申告、インボイス制度などの相談に、税務職員の「ふたば」が答えるチャットボットを公開しています。質問の方法は、メニューからの選択と文字の入力の2つです。注意事項には「AI（人工知能）が回答を選択して提示するウェブサービスです。有人によるチャットではありません」とあり、本記事の分類では検索型に近い説明です。個人情報を入力しないことや、回答の精度を高めるために入力内容などを記録していることも示されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">自治体のAI導入状況（総務省）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            <a href="https://www.soumu.go.jp/main_content/000934146.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">総務省の調査（令和6年7月5日版）</a>は、全国1,788の都道府県・市区町村すべてから回答を得ています。AIの機能別の導入件数は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">機能</th><th className="border border-slate-200 px-3 py-2 text-right">令和3年度</th><th className="border border-slate-200 px-3 py-2 text-right">令和4年度</th><th className="border border-slate-200 px-3 py-2 text-right">令和5年度</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">音声認識</td><td className="border border-slate-200 px-3 py-2 text-right">431</td><td className="border border-slate-200 px-3 py-2 text-right">599</td><td className="border border-slate-200 px-3 py-2 text-right">714</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">文字認識</td><td className="border border-slate-200 px-3 py-2 text-right">429</td><td className="border border-slate-200 px-3 py-2 text-right">533</td><td className="border border-slate-200 px-3 py-2 text-right">564</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">チャットボットによる応答</td><td className="border border-slate-200 px-3 py-2 text-right">282</td><td className="border border-slate-200 px-3 py-2 text-right">340</td><td className="border border-slate-200 px-3 py-2 text-right">369</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">マッチング</td><td className="border border-slate-200 px-3 py-2 text-right">82</td><td className="border border-slate-200 px-3 py-2 text-right">102</td><td className="border border-slate-200 px-3 py-2 text-right">106</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：総務省「自治体におけるAI・RPA活用促進」。単位は件。主な4機能を当サイトが抜粋しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            チャットボットによる応答は、2年間で87件（約31％）増えました。音声認識、文字認識に次ぐ3番目の件数です。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">開発・導入するときの注意点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">注意点</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">根拠となる資料</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">AIであることを知らせる</td><td className="border border-slate-200 px-3 py-2">EUのAI法第50条は、人と直接やり取りするAIシステムについて、状況から明らかな場合などを除き、AIと対話していることが本人に伝わるように設計することを提供者に求めています</td><td className="border border-slate-200 px-3 py-2">EU AI法 第50条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">個人情報の入力</td><td className="border border-slate-200 px-3 py-2">個人情報保護委員会は、生成AIサービスの利用に関する注意喚起を公表しています。入力してよい情報を決め、画面にも表示します</td><td className="border border-slate-200 px-3 py-2">個人情報保護委員会</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">誤った回答</td><td className="border border-slate-200 px-3 py-2">OWASPのLLM向けリスク一覧（2025年版）は、誤情報（LLM09 Misinformation）を10項目の1つに挙げています。根拠の提示と、有人窓口への切り替えを用意します</td><td className="border border-slate-200 px-3 py-2">OWASP</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">指示の乗っ取り</td><td className="border border-slate-200 px-3 py-2">同じ一覧の1番目は、入力文でAIの動作を変えられるプロンプトインジェクション（LLM01）です。社内データや業務システムにつなぐ場合は、権限を最小限にします</td><td className="border border-slate-200 px-3 py-2">OWASP</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">「内容」の対策の部分は、資料をもとに当サイトが整理したものです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            国内では、総務省と経済産業省の「AI事業者ガイドライン」が、AIを開発・提供・利用する事業者の指針になります。<a href="https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">総務省の掲載ページ</a>では、2026年3月31日公表の第1.2版のほか、ガイドラインの内容を調べるためのチャットボットも公開されています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            チャットボットの開発では、方式によって必要な技術が変わります。ルールベース型は画面と分岐の設計、検索型は検索やデータの整備、生成AI型はLLMの<Link href="/knowledge/api/" className="text-blue-600 hover:underline">API</Link>の利用と評価の仕組みが中心です。いずれの方式でも、問い合わせ記録の分析と回答データの更新が、公開後も続きます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接などで開発経験を説明するときは、導入した製品名だけでなく、どの方式を選んだ理由、答えられない質問の扱い、効果を測った指標まで伝えると、担当した範囲が伝わりやすくなります。生成AIの分野の仕事は<Link href="/skill/generative-ai/" className="text-blue-600 hover:underline">生成AIエンジニアの転職ガイド</Link>で扱っています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月16日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Joseph Weizenbaum「ELIZA—A Computer Program For the Study of Natural Language Communication Between Man And Machine」（スタンフォード大学の掲載PDF）：<a href="https://web.stanford.edu/class/cs124/p36-weizenabaum.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.stanford.edu/class/cs124/p36-weizenabaum.pdf</a></li>
            <li>国税庁「チャットボット（ふたば）に質問する」：<a href="https://www.nta.go.jp/taxes/shiraberu/chatbot/index.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.nta.go.jp/taxes/shiraberu/chatbot/index.htm</a></li>
            <li>総務省「自治体におけるAI・RPA活用促進」：<a href="https://www.soumu.go.jp/main_content/000934146.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_content/000934146.pdf</a></li>
            <li>総務省「「AI事業者ガイドライン」掲載ページ」：<a href="https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html</a></li>
            <li>EU AI Act Article 50（条文の掲載サイト）：<a href="https://artificialintelligenceact.eu/article/50/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://artificialintelligenceact.eu/article/50/</a></li>
            <li>OWASP「LLM Top 10」2025年版：<a href="https://genai.owasp.org/llm-top-10/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://genai.owasp.org/llm-top-10/</a></li>
            <li>個人情報保護委員会「生成AIサービスの利用に関する注意喚起等について」：<a href="https://www.ppc.go.jp/news/careful_information/230602_AI_utilize_alert/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ppc.go.jp/news/careful_information/230602_AI_utilize_alert/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/" },
              { name: "RAGとは", href: "/knowledge/rag/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "生成AIエンジニアの転職ガイド", href: "/skill/generative-ai/" },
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
