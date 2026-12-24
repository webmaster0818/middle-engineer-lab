import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Soraの終了日はいつ？｜アプリ・APIの停止日とデータの書き出し方【2026年】";
const DESCRIPTION =
  "OpenAIの動画生成AI「Sora」は、Web・アプリが2026年4月26日、APIが9月24日に終了しました。データの書き出しと削除、返金、終了理由の説明、告知から停止までの日数の集計、代替となる動画生成APIを公式情報で整理しました。";
const URL = "/knowledge/sora-discontinued/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "dates", label: "Soraの終了日と経緯" },
  { id: "data", label: "データの書き出し・削除・返金" },
  { id: "reason", label: "終了の理由についてのOpenAIの説明" },
  { id: "api", label: "停止したAPIのモデルと開発者の対応" },
  { id: "notice", label: "告知から停止までの日数の集計" },
  { id: "alternatives", label: "代替となる動画生成APIの比較" },
  { id: "design", label: "外部AI APIの廃止に備える設計" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Soraは今も使えますか？",
    a: "使えません。Web・アプリは2026年4月26日、APIは2026年9月24日に提供を終了しました。",
  },
  {
    q: "Soraで作った動画は今からでも保存できますか？",
    a: "OpenAIのヘルプには、2026年12月25日時点でも sora.chatgpt.com/sunset から書き出す手順が掲載されています。受付の締切日は記載されていないため、必要な方は早めに手続きすることをおすすめします。",
  },
  {
    q: "Soraのデータはいつ削除されますか？",
    a: "ヘルプに具体的な日付は記載されていません。OpenAIは、最終的な書き出し期間を設ける場合はその終了後に、Soraの利用に関連するデータを完全に削除すると説明しています。",
  },
  {
    q: "購入済みのクレジットはどうなりますか？",
    a: "OpenAIのヘルプでは、購入済みのChatGPT/SoraクレジットはCodexで引き続き使用できると案内されています。",
  },
  {
    q: "Sora APIの後継モデルはありますか？",
    a: "OpenAIの廃止予定ページでは、Videos APIとSora 2系の5モデルのいずれも、1対1で置き換えられる後継はないと記載されています。",
  },
];

const sources = [
  { name: "OpenAIヘルプ Soraの提供終了（日本語）", url: "https://help.openai.com/ja-jp/articles/20001152-what-to-know-about-the-sora-discontinuation" },
  { name: "OpenAIヘルプ Soraの提供終了（英語）", url: "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation" },
  { name: "OpenAI API 廃止予定（Deprecations）", url: "https://developers.openai.com/api/docs/deprecations" },
  { name: "OpenAI API Soraによる動画生成（終了の告知と旧仕様）", url: "https://developers.openai.com/api/docs/guides/video-generation" },
  { name: "OpenAI API モデル情報の取得", url: "https://developers.openai.com/api/reference/resources/models/methods/retrieve" },
  { name: "Impress Watch OpenAI、動画生成AI「Sora」を終了", url: "https://www.watch.impress.co.jp/docs/news/2095964.html" },
  { name: "Google Gemini API 廃止予定", url: "https://aistudio.google.com/docs/deprecations" },
  { name: "Google Gemini API 動画生成", url: "https://aistudio.google.com/docs/video" },
  { name: "Google Gemini API Gemini Omni Flash", url: "https://aistudio.google.com/docs/omni" },
  { name: "Google Cloud Veo 3.1", url: "https://docs.cloud.google.com/gemini/platform/models/veo/3-1-generate" },
  { name: "Runway モデル一覧", url: "https://docs.dev.runwayml.com/guides/models/" },
  { name: "Runway 更新履歴", url: "https://docs.dev.runwayml.com/changelog/" },
  { name: "IPA 基本情報技術者試験 シラバス Ver.9.2", url: "https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf" },
];

function P({ children }: { children: ReactNode }) {
  return <p className="text-slate-600 leading-relaxed mb-4">{children}</p>;
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-xs text-slate-500 mt-2 mb-4">{children}</p>;
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm border border-slate-200">
        <thead className="bg-slate-50">
          <tr>
            {head.map((h, i) => (
              <th key={i} className={`border border-slate-200 px-3 py-2 text-left ${i === 0 ? "min-w-[9rem]" : "min-w-[6rem]"}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border border-slate-200 px-3 py-2">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const CHECK_CODE = `import json, os, sys, urllib.error, urllib.request
from datetime import date

LIMIT_DAYS = 120  # 停止日までの残りがこの日数以下なら失敗にする

def fetch(model_id):
    req = urllib.request.Request(
        "https://api.openai.com/v1/models/" + model_id,
        headers={"Authorization": "Bearer " + os.environ["OPENAI_API_KEY"]},
    )
    with urllib.request.urlopen(req, timeout=30) as res:
        return json.load(res)

def judge(model, today):
    if "shutdown_date" not in model:
        return "要確認: 項目なし。廃止予定ページを確認"
    if model["shutdown_date"] is None:
        return "OK: 停止日の発表なし"
    left = (date.fromisoformat(model["shutdown_date"]) - today).days
    return ("NG" if left <= LIMIT_DAYS else "OK") + ": 停止まで" + str(left) + "日"

if __name__ == "__main__":
    ok = True
    for model_id in os.environ["AI_MODEL_IDS"].split(","):
        try:
            result = judge(fetch(model_id), date.today())
        except urllib.error.HTTPError as e:
            result = "要確認: HTTP " + str(e.code)
        print(model_id, result)
        ok = ok and result.startswith("OK")
    sys.exit(0 if ok else 1)`;

export default function SoraDiscontinuedPage() {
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
          { name: "Soraの終了" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Soraの終了日はいつ？アプリ・APIの停止日とデータの扱い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月25日 | 公式資料の確認日: 2026年12月25日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Soraはいつ終了したか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>OpenAIの動画生成AI「Sora」は、Web・アプリが2026年4月26日、APIが2026年9月24日に提供を終了しました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・作成した動画は、OpenAIのヘルプで案内されている専用ページから書き出しを申請します。締切日は記載されていません。</li>
              <li>・関連データは、最終的な書き出し期間を設ける場合はその終了後に、完全に削除されます。</li>
              <li>・APIには、OpenAIの1対1の後継がありません。開発者は他社のAPIへの移行などを検討する必要があります。</li>
            </ul>
          </div>
        </section>

          <P>このページでは、OpenAIのヘルプと開発者向け資料をもとに、終了日、データの扱い、APIを利用していた開発者の対応をご説明します。あわせて、OpenAIが廃止を告知してから停止するまでの日数を当サイトで集計し、Soraの事例と比較しました。</P>

        <DataNote
          surveyedAt="2026年12月25日"
          sources={[
            "OpenAI のヘルプ・APIの廃止予定ページ",
            "Google・Runway の開発者向け資料",
            "告知から停止までの日数の集計（当サイト）",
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

        <section id="dates" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Soraの終了日と経緯</h2>
          <Table
            head={["日付", "内容", "告知からの日数"]}
            rows={[
              ["2026年3月24日", "Soraの公式Xアカウントがアプリの終了を発表。APIの利用者にも廃止を告知", "—"],
              ["2026年4月26日", "Web・アプリの提供を終了", "33日"],
              ["2026年9月24日", "API（Videos APIとSora 2系の5モデル）を停止", "184日"],
            ]}
          />
          <Note>出典：OpenAIヘルプ、OpenAI APIの廃止予定ページ、Impress Watch（公式Xの投稿を掲載）。日数は当サイトで計算。</Note>
          <P>Web・アプリとAPIでは、終了日が約5か月異なります。4月26日以降もAPIは動いていたため、時期によって「使える」とする情報と「終了した」とする情報の両方が見つかります。現在はどちらも利用できません。</P>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データの書き出し・削除・返金</h2>
          <h3 className="text-base font-bold text-slate-800 mb-2">作成した動画の書き出し</h3>
          <P>OpenAIのヘルプには、次の手順が掲載されています。</P>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>sora.chatgpt.com/sunset を開きます。</li>
            <li>「エクスポート」を選びます。</li>
            <li>準備が完了すると、メールで通知が届きます。</li>
          </ol>
          <P>OpenAIは、できるだけ早く書き出すことを推奨しています。最終的な書き出し期間を設ける場合は、開始前にメールで知らせるとしています。当サイトではヘルプの記載を確認しており、実際の書き出し操作は行っていません。</P>
          <h3 className="text-base font-bold text-slate-800 mb-2">データの削除</h3>
          <P>最終的な書き出し期間を設ける場合はその終了後に、Soraの利用に関連するデータを完全に削除すると説明されています。ヘルプには、削除の具体的な日付も、書き出しの締切日も記載されていません。</P>
          <h3 className="text-base font-bold text-slate-800 mb-2">返金とクレジット</h3>
          <P>返金については、ChatGPTの契約の返金申請を説明するページが案内されています。購入済みのChatGPT/Soraクレジットは、希望すればCodex（OpenAIのプログラミング支援サービス）で引き続き使用できます。</P>
        </section>

        <section id="reason" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">終了の理由についてのOpenAIの説明</h2>
          <P>OpenAIのヘルプとAPIの廃止予定ページには、終了日とデータの扱いは記載されていますが、終了の理由は記載されていません。</P>
          <P>一方、報道機関に対しては広報担当者がコメントしています。Impress Watchの記事によると、計算リソースへの需要が高まる中、Soraの研究チームは、ロボティクスの進展などに貢献する「世界シミュレーション研究」に注力していくという内容です。同記事は、エージェント型AIの実現に必要な計算リソースを確保する観点から「難しい決断に至った」という説明も伝えています。</P>
          <P>当サイトが確認した範囲では、OpenAIの公式サイト上に、これ以上の理由の説明は見つかりませんでした。OpenAIの説明として確認できない推測は掲載しません。</P>
        </section>

        <section id="api" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">停止したAPIのモデルと開発者の対応</h2>
          <P>2026年9月24日に停止したのは、動画の生成や編集に使うVideos APIと、次の5つのモデルです。</P>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>sora-2</li>
            <li>sora-2-pro</li>
            <li>sora-2-2025-10-06</li>
            <li>sora-2-2025-12-08</li>
            <li>sora-2-pro-2025-10-06</li>
          </ul>
          <P>廃止予定ページの代替欄は、いずれも「No one-to-one replacement（1対1の代替なし）」です。モデル名を書き換えるだけでは移行できません。Soraを組み込んだシステムが残っている場合は、次の順に確認します。</P>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>ソースコードと設定ファイルから「sora-2」「/v1/videos」を検索し、呼び出し箇所を特定します。</li>
            <li>停止したモデルへの再試行と定期実行を止めます。OpenAIも、廃止を確認できたモデルへの再試行をやめるよう案内しています。</li>
            <li>動画生成の機能を終了するか、他社のAPIに切り替えるかを決めます。</li>
            <li>切り替える場合は、保存してある過去の指示文と生成結果を基準に、品質・処理時間・費用を比べます。</li>
          </ol>
          <P>APIの基本的な仕組みは<Link href="/knowledge/api/" className="text-blue-600 hover:underline">APIの解説</Link>をご覧ください。</P>
        </section>

        <section id="notice" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">告知から停止までの日数の集計</h2>
          <P>Soraの184日という告知期間が短いのかどうかを確かめるため、OpenAIの廃止予定ページに掲載された全158行について、告知日から停止日までの日数を集計しました。</P>
          <Table
            head={["集計の単位", "件数", "最短", "中央値", "最長", "184日未満", "184日", "185日以上"]}
            rows={[
              ["表の1行を1件とする", "158件", "3日", "182日", "724日", "106件", "32件", "20件"],
              ["告知日と停止日が同じ行を1件にまとめる", "42件", "3日", "182日", "724日", "28件", "4件", "10件"],
            ]}
          />
          <Note>当サイトの集計（2026年12月25日取得）。告知日と停止日の両方がある3つの表（今後の廃止27行、機能・エンドポイントの廃止2行、過去の廃止129行）が対象。1行に複数のモデル名がある場合も1件と数え、同じモデルが複数の行にある場合はそれぞれ数えました。停止日が「最も早い場合の見込み」とされた1行と、停止日が未到来の29行を含みます。</Note>
          <Table
            head={["告知から停止まで", "件数", "割合", "主な例"]}
            rows={[
              ["89日以下", "11件", "7.0%", "旧Codexモデル（3日）、gpt-5.4-cyber（20日）"],
              ["90〜179日", "32件", "20.3%", "gpt-5-codex（92日）"],
              ["180〜184日", "95件", "60.1%", "Sora 2系の5モデルとVideos API（184日）"],
              ["185日以上", "20件", "12.7%", "babbage-002（367日）、gpt-4-32k-0314（724日）"],
            ]}
          />
          <Note>同じ158行を日数で分けたもの。割合は四捨五入のため、合計が100%にならない場合があります。</Note>
          <P>Soraの184日は中央値より2日長く、最も件数の多い180〜184日の範囲に入ります。告知期間に限れば、OpenAIのAPIの廃止として標準的な長さでした。異なるのは、多くの行に後継のモデルが示されているのに対し、Soraには示されていない点です。</P>
          <P>OpenAIは、モデルの廃止前に設ける最低限の告知期間も公表しています。安全性や法令順守の理由がある場合は、これより短くなることがあります。</P>
          <Table
            head={["モデルの区分", "最低限の告知期間"]}
            rows={[
              ["一般提供のモデル", "6か月以上"],
              ["一般提供モデルの特化版・画像生成モデル", "3か月以上"],
              ["プレビュー版", "2週間など、大幅に短い場合がある"],
            ]}
          />
          <Note>出典：OpenAI「Deprecations」の Model deprecation notice periods。動画生成モデルの区分は明記されていません。</Note>
        </section>

        <section id="alternatives" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">代替となる動画生成APIの比較</h2>
          <P>開発者向けの公式資料で、提供中であることと停止予定日についての記載の両方を確認できた2つのモデルを、同じ項目で比較しました。掲載順は優劣を示すものではありません。</P>
          <Table
            head={["モデル", "提供元", "停止予定日", "1回に生成できる長さ", "出力の大きさ", "音声の生成"]}
            rows={[
              ["gemini-omni-1.2-flash", "Google（Gemini API）", "発表なし", "3〜15秒", "360p・720p・1080p・4K（1080pと4Kは拡大処理）", "対応"],
              ["veo-3.1-generate-001", "Google Cloud", "2027年5月4日以降", "4・6・8秒", "720p・1080p・4K", "対応"],
            ]}
          />
          <Note>出典：各社の開発者向け資料（2026年12月25日確認）。Runwayのgen4.5も公式のモデル一覧に掲載されていますが、当サイトが確認した範囲（モデル一覧と更新履歴）では停止予定日の記載が見つからなかったため、表に含めていません。生成結果の品質は検証していません。料金と利用条件は各社の公式ページでご確認ください。</Note>
          <P>Sora 2のAPIは、16秒と20秒の生成に対応していました。上の2つは、いずれも1回に生成できる長さがこれより短いため、長い動画を作っていた場合は、延長機能の利用や、複数の動画をつなぐ処理を検討する必要があります。</P>
          <P>移行先でも、モデルの入れ替えは続いています。Googleは、Gemini APIで提供していたVeo 3.1のプレビュー版を2026年10月22日に停止しました。同年8月27日公開のgemini-omni-1.1-flashも、12月10日から後継の1.2への自動的な振り替えに変わっています。Runwayも、Gen-3 Alpha TurboとGen-4 Alephの提供終了を7月30日付の更新履歴に掲載しました。移行先を決める際は、機能に加えて停止予定日の確認が欠かせません。</P>
        </section>

        <section id="design" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">外部AI APIの廃止に備える設計</h2>
          <P>OpenAIの廃止予定ページに掲載された推奨事項をもとに、開発時の対策を整理しました。設定の分離と呼び出し処理の集約は、当サイトの提案です。</P>
          <Table
            head={["対策", "内容", "根拠"]}
            rows={[
              ["モデル名を設定に分離する", "モデル名をソースコードに直接書かず、環境変数や設定ファイルで管理する", "当サイトの提案"],
              ["呼び出し処理を1か所に集める", "各社固有の項目を画面や業務処理に広げず、変換用の部品にまとめる", "当サイトの提案"],
              ["停止日を自動で確認する", "CI（自動テストの仕組み）でモデル情報を取得し、shutdown_date を調べる", "OpenAIの推奨"],
              ["プレビュー版を重要な処理に使わない", "短期間で移行できる場合を除き、業務上重要な本番環境では避ける", "OpenAIの推奨"],
              ["比較用の記録を残す", "生成結果・処理時間・使用量を保存し、移行先の評価の基準にする", "OpenAIの推奨"],
            ]}
          />
          <P>OpenAIのモデル情報を取得するAPIには、停止日を示す shutdown_date という項目があります。日付があれば停止日が決まっており、null であれば発表がない状態です。次のプログラムは、停止まで120日以下のモデルがあれば異常として終了します。</P>
          <pre className="bg-slate-900 text-slate-100 text-xs leading-6 rounded-lg p-4 overflow-x-auto mb-2"><code>{CHECK_CODE}</code></pre>
          <Note>当サイト作成（Python 3.9）。環境変数 AI_MODEL_IDS に、使用中のモデル名をカンマ区切りで設定します。判定部分は、公式リファレンスの応答例の値で動作を確認しました。実際のAPIへの接続は確認していません。</Note>
          <P>応答例にある停止日「2026年10月23日」のモデルで判定すると、告知日の4月22日時点では残り184日で「OK」、6月25日時点では残り120日で「NG」となりました。何日前に知らせるかは、移行に必要な期間に合わせて調整してください。この方法で確認できるのはOpenAIのモデルだけです。他社のAPIは、各社の廃止予定ページや更新履歴を定期的に確認します。</P>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <P>外部サービスの終了への対応は、システムの運用・保守に含まれる業務です。IPA（情報処理推進機構）の基本情報技術者試験のシラバスには、外部供給者との契約や実績を監視する「供給者管理」や、サービスの追加・廃止を含む変更要求の管理が、サービスマネジメントの項目として掲載されています。業務の全体像は<Link href="/knowledge/operation-maintenance/" className="text-blue-600 hover:underline">運用・保守の解説</Link>で扱っています。</P>
          <P>外部のAIを組み込んだ開発の経験を職務経歴書に書く場合は、使用したモデルの名前だけでなく、移行の対象範囲、比較に使った指標、停止日までの進め方を記載すると、担当した業務の内容が伝わりやすくなります。関連する職種は<Link href="/knowledge/ai-engineer/" className="text-blue-600 hover:underline">AIエンジニアの解説</Link>、技術の概要は<Link href="/knowledge/generative-ai/" className="text-blue-600 hover:underline">生成AIの解説</Link>をご覧ください。</P>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月25日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            {sources.map((s) => (
              <li key={s.url}>{s.name}：<a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{s.url}</a></li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "生成AIとは", href: "/knowledge/generative-ai/" },
              { name: "APIとは", href: "/knowledge/api/" },
              { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/" },
              { name: "運用・保守とは", href: "/knowledge/operation-maintenance/" },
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
