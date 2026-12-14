import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Chromeデベロッパーツールの使い方｜開き方・主要パネル・ショートカット97件とCDP実行結果【2026年】";
const DESCRIPTION =
  "Chromeデベロッパーツールの開き方（F12・Ctrl+Shift+I・Cmd+Option+I）と主要11パネルの役割を公式ドキュメントで整理しました。公式ショートカット97件の集計と、Chrome 158でDevTools Protocolを実行した結果も掲載しています。";
const URL = "/knowledge/chrome-devtools/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "open", label: "デベロッパーツールの開き方（Windows・Linux／Mac）" },
  { id: "panels", label: "主要パネル11種の役割と開き方（当サイト整理）" },
  { id: "shortcuts", label: "よく使うショートカット（Windows・Linux／Mac 対照表）" },
  { id: "shortcut-count", label: "公式ショートカット一覧の件数（当サイト集計）" },
  { id: "cdp", label: "DevTools Protocolで計測した結果（当サイト実行）" },
  { id: "version", label: "Chromeのバージョンと最近の更新" },
  { id: "usage", label: "職種別の使いどころの目安" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const openRows = [
  { action: "最後に使ったパネルを開く", win: "F12 または Ctrl+Shift+I", mac: "Cmd+Option+I（Fn+F12 でも開きます）" },
  { action: "Console パネルを開く", win: "Ctrl+Shift+J", mac: "Cmd+Option+J" },
  { action: "Elements パネルを要素選択モードで開く", win: "Ctrl+Shift+C", mac: "Cmd+Option+C または Cmd+Shift+C" },
  { action: "メニューから開く", win: "アドレスバー右の︙ →［その他のツール］→［デベロッパー ツール］", mac: "同左" },
  { action: "特定の要素から開く", win: "ページ上で右クリック →［検証］", mac: "同左" },
];

const panelRows = [
  { panel: "Elements", what: "DOMツリーの確認と編集。Styles タブで、選択した要素に適用されているCSSルールの確認・編集、無効・上書き・非アクティブなCSSの発見ができます", how: "右クリック →［検証］、Ctrl+Shift+C／Cmd+Option+C" },
  { panel: "Console", what: "ログに出力されたメッセージの確認と、JavaScriptの実行。公式ドキュメントはこの2つを主な用途としています", how: "Ctrl+Shift+J／Cmd+Option+J。Drawer（Esc）のタブとしても開けます" },
  { panel: "Sources", what: "ファイルの閲覧、CSS・JavaScriptの編集、Snippets（任意のページで実行できる小さなスクリプト）の作成、JavaScriptのデバッグ、Workspace の設定", how: "Ctrl+P／Cmd+P でファイルを開く" },
  { panel: "Network", what: "ネットワーク通信の記録、リクエストの詳細確認、絞り込み・並べ替え、ヘッダーとレスポンスの検索、読み込み条件の変更", how: "パネルのタブから選択" },
  { panel: "Performance", what: "CPUのパフォーマンスプロファイルを記録し、ボトルネックを分析", how: "パネルのタブから選択" },
  { panel: "Memory", what: "Heap snapshot など4種類のプロファイルで、JavaScriptオブジェクトのメモリ配分やメモリリークを調べます", how: "パネルのタブから選択" },
  { panel: "Application", what: "マニフェスト、Service Worker、ストレージ（Cookie・Local Storage・IndexedDB など）、キャッシュの確認・編集", how: "パネルのタブから選択" },
  { panel: "Lighthouse", what: "Performance・Accessibility・Best Practices・SEO の4カテゴリで監査し、スコアと改善点のレポートを作成", how: "パネルのタブから選択" },
  { panel: "Recorder", what: "ユーザー操作の記録・再生・編集、Performance パネルでの計測、JSONや Puppeteer 形式での書き出し", how: "パネルのタブから選択" },
  { panel: "Privacy and security", what: "サードパーティCookieの一時的な制限と影響の確認、HTTPS の状態・証明書の確認", how: "パネルのタブから選択" },
  { panel: "AI assistance", what: "Gemini によるスタイル・パフォーマンス・ネットワーク・ソースの調査支援。最新のChromeへのログイン、18歳以上、対象地域での利用が条件です", how: "設定で有効化して利用" },
];

const shortcutRows = [
  { action: "コマンドメニューを開く（機能名で検索して実行）", win: "Ctrl+Shift+P", mac: "Cmd+Shift+P" },
  { action: "設定を開く", win: "? または F1", mac: "? または Fn+F1" },
  { action: "デバイスモード（スマホ表示の再現）の切り替え", win: "Ctrl+Shift+M", mac: "Cmd+Shift+M" },
  { action: "要素選択モードの切り替え", win: "Ctrl+Shift+C", mac: "Cmd+Shift+C" },
  { action: "Drawer（下部の補助パネル）の切り替え", win: "Esc", mac: "Esc" },
  { action: "次／前のパネルへ移動", win: "Ctrl+] ／ Ctrl+[", mac: "Cmd+] ／ Cmd+[" },
  { action: "ドッキング位置の切り替え（別ウィンドウ化）", win: "Ctrl+Shift+D", mac: "Cmd+Shift+D" },
  { action: "読み込まれた全リソースからテキスト検索", win: "Ctrl+Shift+F", mac: "Cmd+Option+F" },
  { action: "現在のパネル内を検索", win: "Ctrl+F", mac: "Cmd+F" },
  { action: "Sources パネルでファイルを開く", win: "Ctrl+O または Ctrl+P", mac: "Cmd+O または Cmd+P" },
  { action: "通常の再読み込み", win: "F5 または Ctrl+R", mac: "Cmd+R" },
  { action: "ハード再読み込み（キャッシュを使わない）", win: "Ctrl+F5 または Ctrl+Shift+R", mac: "Cmd+Shift+R" },
  { action: "Elements：選択中の要素を非表示にする", win: "H", mac: "H" },
  { action: "Elements：選択中の要素を HTML として編集", win: "F2", mac: "Fn+F2" },
  { action: "Elements：変更を元に戻す／やり直す", win: "Ctrl+Z ／ Ctrl+Y", mac: "Cmd+Z ／ Cmd+Shift+Z" },
];

const countRows = [
  { section: "DevTools を開くショートカット", n: 3 },
  { section: "全体（Global）", n: 17 },
  { section: "Elements パネル", n: 10 },
  { section: "Styles ペイン", n: 14 },
  { section: "Sources パネル", n: 16 },
  { section: "コードエディタ", n: 8 },
  { section: "Network パネル", n: 4 },
  { section: "Performance パネル", n: 3 },
  { section: "Memory パネル", n: 1 },
  { section: "Console パネル", n: 10 },
  { section: "Search タブ", n: 1 },
  { section: "Recorder パネル", n: 4 },
  { section: "Layers パネル", n: 6 },
];

const faqs = [
  {
    q: "Chromeのデベロッパーツールを開くショートカットは何ですか？",
    a: "Windows・Linuxでは F12 または Ctrl+Shift+I、Macでは Cmd+Option+I で、最後に使ったパネルが開きます。Console パネルを直接開く場合は Ctrl+Shift+J（Macは Cmd+Option+J）、Elements パネルを要素選択モードで開く場合は Ctrl+Shift+C（Macは Cmd+Option+C）です。公式ドキュメントは、C は CSS、J は JavaScript の頭文字と覚える方法を紹介しています。",
  },
  {
    q: "F12を押してもデベロッパーツールが開きません。ほかの開き方はありますか？",
    a: "アドレスバー右側のメニュー（︙）から［その他のツール］→［デベロッパー ツール］を選ぶ方法と、ページ上で右クリックして［検証］を選ぶ方法があります。Macでは公式の表で Fn+F12 と記載されているため、F12 単独では開かない場合があります。",
  },
  {
    q: "デベロッパーツールを日本語表示にできますか？",
    a: "できます。公式ドキュメントでは、Settings（設定）の Preferences にある Appearance の Language で表示言語を変更できると案内しています。設定は F1 または ?（Macは Fn+F1 または ?）で開けます。本記事では、公式ドキュメントのパネル名に合わせて英語の名称を併記しています。",
  },
  {
    q: "デベロッパーツールでページを書き換えると、サイトの本体も変わりますか？",
    a: "Elements パネルや Styles タブでの変更は、表示中のページに一時的に反映されるもので、サーバー上のファイルは変わりません。再読み込みすると元に戻ります。変更を自分の手元のファイルに保存したい場合は、Sources パネルの Workspace 機能を設定すると、DevTools での変更をファイルシステム上のコードに保存できると公式ドキュメントに記載されています。",
  },
  {
    q: "キャッシュを使わずにページを再読み込みするにはどうすればよいですか？",
    a: "ハード再読み込み（Windows・Linuxは Ctrl+F5 または Ctrl+Shift+R、Macは Cmd+Shift+R）を使います。公式ドキュメントによると、ハード再読み込みはキャッシュを使わずに読み込みますが、キャッシュ自体は削除しません。DevTools を開いた状態で再読み込みボタンを長押しすると「キャッシュの消去とハード再読み込み」も選べます。また、Network パネルの「Disable cache」にチェックを入れると、通常の再読み込みでもキャッシュを使わなくなります。",
  },
  {
    q: "デベロッパーツールの機能をプログラムから使うことはできますか？",
    a: "DevTools は Chrome DevTools Protocol（CDP）という JSON ベースのプロトコルでブラウザとやり取りしており、当サイトでも本記事の計測にこのプロトコルを直接使いました。ただし、公式サイトは CDP を Chrome の公開・サポート対象のAPIではなく、後方互換性も保証しないとしており、自動化には Puppeteer、ChromeDriver、Chrome DevTools for agents などのサポート対象の製品を使うよう案内しています。業務で使う場合はこれらの製品を選ぶことをおすすめします。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";
const pre = "bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6";
const ext = "text-blue-600 hover:underline";

export default function ChromeDevtoolsPage() {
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
          { name: "Chromeデベロッパーツールの使い方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Chromeデベロッパーツールの使い方｜開き方・主要パネル・ショートカット97件とCDP実行結果
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Chromeデベロッパーツールの開き方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Windows・Linuxでは F12 または Ctrl+Shift+I、Macでは Cmd+Option+I で開きます。メニューの［その他のツール］→［デベロッパー ツール］、またはページ上で右クリックして［検証］を選んでも開けます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Console を直接開くのは Ctrl+Shift+J（Mac：Cmd+Option+J）、要素選択モードで Elements を開くのは Ctrl+Shift+C（Mac：Cmd+Option+C）です</li>
              <li>・よく使うパネルは、HTML・CSSを調べる Elements、ログ確認と JavaScript 実行の Console、通信を調べる Network、速度を分析する Performance と Lighthouse です</li>
              <li>・当サイトが公式のショートカット一覧ページを集計したところ、13の表に計97件のショートカットが掲載されていました。迷ったときは、機能名で検索できるコマンドメニュー（Ctrl+Shift+P／Cmd+Shift+P）が便利です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          Chromeデベロッパーツール（Chrome DevTools）は、Google Chrome に組み込まれたWeb開発者向けのツール群です。公式ドキュメントは、ページをその場で編集し、問題をすばやく診断することで、より良いWebサイトをより速く作る手助けになると説明しています。本記事では、Chrome for Developers の公式ドキュメントをもとに開き方・主要パネル・ショートカットを整理し、あわせて当サイトが DevTools の土台である Chrome DevTools Protocol を実際に呼び出して取得した計測結果を掲載しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={["Chrome for Developers「Chrome DevTools」各ドキュメント", "Chrome DevTools「Keyboard shortcuts」（Last updated 2024-02-20 UTC）", "Chrome DevTools Protocol（公式サイト・protocol JSON）", "ChromiumDash（Chromeのリリース予定・配信記録）", "当サイトによる実行結果（macOS 26.5.2・Chrome 158.0.8127.108）"]}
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

        <section id="open" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">デベロッパーツールの開き方（Windows・Linux／Mac）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ドキュメント「Open Chrome DevTools」は、Chrome のメニューから開く方法と、キーボードショートカットで開く方法を紹介しています。ショートカットは、ブラウザの表示領域にカーソルがある状態で押します。OSごとの操作は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>操作</th>
                  <th className={th}>Windows・Linux</th>
                  <th className={th}>Mac</th>
                </tr>
              </thead>
              <tbody>
                {openRows.map((r) => (
                  <tr key={r.action}>
                    <td className={td}>{r.action}</td>
                    <td className={td}>{r.win}</td>
                    <td className={td}>{r.mac}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Chrome for Developers「Open Chrome DevTools」（英語版・日本語版、Last updated 2018-12-14 UTC）、「Keyboard shortcuts」（Last updated 2024-02-20 UTC）。メニュー名は日本語版ドキュメントの表記です。表の構成は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            公式ドキュメントは、覚え方として「C は CSS、J は JavaScript、I は好きなパネル」と紹介しています。Ctrl+Shift+C（Mac：Cmd+Option+C）で開くと要素選択モードになり、ページ上の要素にカーソルを合わせるとツールチップが表示され、クリックするとその要素のCSSを Elements パネルの Styles タブで確認できます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            新しいタブを開くたびに DevTools を自動で開きたい場合は、Chrome をすべて終了したうえで、コマンドラインから <code>--auto-open-devtools-for-tabs</code> フラグを付けて起動します（macOS は <code>open -a &quot;Google Chrome&quot; --args --auto-open-devtools-for-tabs</code>、Windows は <code>start chrome --auto-open-devtools-for-tabs</code>）。公式ドキュメントでは、このフラグは最初に起動した Chrome のインスタンスにだけ有効であると注意しています。
          </p>
        </section>

        <section id="panels" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主要パネル11種の役割と開き方（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DevTools の上部に並ぶタブを、公式ドキュメントでは「パネル（panel）」と呼んでいます。公式ドキュメントの索引（llms.txt）には、Autofill、CSS Overview、Layers、Media、WebAudio など、ここに挙げた以外のパネルも掲載されています。本記事では、Web開発の実務で使う機会が多いと当サイトが判断した11種について、各パネルの公式ドキュメントの説明を要約しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>パネル</th>
                  <th className={th}>何ができるか（公式ドキュメントの要約）</th>
                  <th className={th}>開き方</th>
                </tr>
              </thead>
              <tbody>
                {panelRows.map((r) => (
                  <tr key={r.panel}>
                    <td className={td}>{r.panel}</td>
                    <td className={td}>{r.what}</td>
                    <td className={td}>{r.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Chrome for Developers の各パネルのドキュメント（Elements panel overview、Console overview、Sources panel overview、Network panel、Performance panel、Memory panel overview、Application panel overview、Lighthouse、Recorder panel、Privacy and security panel、AI assistance、2026年12月14日取得）。要約と11種の選定は当サイトによるものです。パネル名は英語版ドキュメントの表記です（日本語版ドキュメントでは、Elements パネルは［要素］と表記されています）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Memory パネルで取得できる4種類のプロファイルは、Heap snapshot（JavaScriptオブジェクトと関連するDOMノードのメモリ配分）、Allocation instrumentation on timeline（時間経過に沿ったメモリ割り当て。メモリリークの切り分けに使います）、Allocation sampling（負荷の小さいサンプリング方式の記録）、Detached elements です。なお、Privacy and security パネルは、以前の公式概要ページ（Last updated 2016-03-28 UTC）では「Security panel」として紹介されていました。パネルの名称や構成は Chrome の更新で変わることがあるため、表示が異なる場合は公式ドキュメントで最新の情報をご確認ください。
          </p>
        </section>

        <section id="shortcuts" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">よく使うショートカット（Windows・Linux／Mac 対照表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の「Keyboard shortcuts」ページから、どのパネルでも使える全体のショートカットと、Elements パネルの代表的なショートカットを当サイトで抜き出しました。Windows・Linux の Ctrl が Mac では Cmd に対応するものが多い一方、全リソース検索（Ctrl+Shift+F と Cmd+Option+F）や、やり直し（Ctrl+Y と Cmd+Shift+Z）のように、修飾キーの組み合わせ自体が異なるものもあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>操作</th>
                  <th className={th}>Windows・Linux</th>
                  <th className={th}>Mac</th>
                </tr>
              </thead>
              <tbody>
                {shortcutRows.map((r) => (
                  <tr key={r.action}>
                    <td className={td}>{r.action}</td>
                    <td className={td}><code className="text-xs">{r.win}</code></td>
                    <td className={td}><code className="text-xs">{r.mac}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Chrome for Developers「Keyboard shortcuts」（Last updated 2024-02-20 UTC、2026年12月14日取得）。抜粋・日本語訳・表の構成は当サイトによるものです。公式ページは、ショートカットは各UI要素にカーソルを合わせたときのツールチップでも確認できるとしています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            DevTools を開いた状態では、再読み込みボタンを長押しすると「通常の再読み込み」「ハード再読み込み」「キャッシュの消去とハード再読み込み」の3つを選べます。公式ドキュメントによると、ハード再読み込みはキャッシュを使わずに読み込みますがキャッシュは削除せず、「キャッシュの消去とハード再読み込み」はすべてのサイトのキャッシュを消去してから読み込みます。また、Network パネルの「Disable cache」にチェックを入れると、通常の再読み込みでもキャッシュを使わなくなります。
          </p>
        </section>

        <section id="shortcut-count" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式ショートカット一覧の件数（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の「Keyboard shortcuts」ページ（英語版）のHTMLを2026年12月14日に取得し、掲載されている表ごとに行数（見出し行を除く）を数えました。13の表に、合計97件のショートカットが掲載されていました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>公式ページの区分</th>
                  <th className="border border-slate-200 px-3 py-2 text-right">件数</th>
                </tr>
              </thead>
              <tbody>
                {countRows.map((r) => (
                  <tr key={r.section}>
                    <td className={td}>{r.section}</td>
                    <td className={tdr}>{r.n}件</td>
                  </tr>
                ))}
                <tr>
                  <td className={`${td} font-bold`}>合計</td>
                  <td className={`${tdr} font-bold`}>97件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Chrome for Developers「Keyboard shortcuts」（Last updated 2024-02-20 UTC、2026年12月14日取得）。件数は当サイト集計です。1行に「Up Arrow / Down Arrow」のように2つの操作がまとめて記載されている場合も1件と数えています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            件数が多いのは、Sources パネル（16件）、Styles ペイン（14件）、Elements パネルと Console パネル（各10件）でした。すべてを覚える必要はなく、まずは「開く」3件と全体の17件のうち、コマンドメニュー（Ctrl+Shift+P／Cmd+Shift+P）と要素選択モードを使えるようにしておくのが目安です。コマンドメニューでは機能名を入力して実行できるため、ショートカットを覚えていない機能にもたどり着けます。なお、公式ページの最終更新は2024年2月20日のため、その後に追加された機能のショートカットは載っていない可能性があります。
          </p>
        </section>

        <section id="cdp" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">DevTools Protocolで計測した結果（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Chrome DevTools Protocol（CDP）の公式サイトは、CDP を基盤とする公式製品の1つに Chrome DevTools のフロントエンドを挙げています。同サイトは CDP を、ブラウザなどのデバッグ・自動化の対象と、信頼されたクライアントとをつなぐ JSON ベースのプロトコルと説明しており、機能は DOM・Debugger・Network などの「ドメイン」に分かれています。当サイトでは、Network・Performance・Console パネルが表示している情報の一部を、CDP を直接呼び出して取得しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>実行日時：2026年12月14日 21時58分（日本時間）</li>
            <li>環境：macOS 26.5.2、Google Chrome 158.0.8127.108（ヘッドレスモード、新規プロファイル）、Node.js v25.8.0</li>
            <li>対象：https://example.com/（ページ本文に、文書の例示用のドメインである旨が記載されています）</li>
            <li>方法：<code>--remote-debugging-port</code> 付きで Chrome を起動し、Node.js 標準の WebSocket で CDP に接続しました。同じプロファイルのまま3回続けて読み込んでいます</li>
          </ul>
          <pre className={pre}><code>{`// Node.js（抜粋）
const ver = await (await fetch("http://127.0.0.1:9333/json/version")).json();
// → Browser: Chrome/158.0.8127.108  Protocol-Version: 1.3
for (const d of ["Page", "Network", "Performance", "Runtime"]) await send(\`\${d}.enable\`);
await send("Page.navigate", { url: "https://example.com/" });
// Network.responseReceived / Network.loadingFinished イベントを集計
await send("Runtime.evaluate", { expression: "console.log('elements=' + document.querySelectorAll('*').length); document.title" });
const { metrics } = await send("Performance.getMetrics");`}</code></pre>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>取得した項目（対応するパネル）</th>
                  <th className={th}>CDP のメソッド・イベント</th>
                  <th className={th}>1回目</th>
                  <th className={th}>2回目・3回目</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>受信したレスポンス数と種類（Network）</td><td className={td}>Network.responseReceived</td><td className={td}>2件（Document 1・Script 1）、すべて200、プロトコルは h3（HTTP/3）</td><td className={td}>同じ</td></tr>
                <tr><td className={td}>転送量の合計（Network の Transferred 相当）</td><td className={td}>Network.loadingFinished の encodedDataLength</td><td className={td}>2,146バイト</td><td className={td}>0バイト</td></tr>
                <tr><td className={td}>ページのタイトル（Console で式を評価）</td><td className={td}>Runtime.evaluate</td><td className={td}>Example Domain</td><td className={td}>同じ</td></tr>
                <tr><td className={td}>console.log の出力（Console）</td><td className={td}>Runtime.consoleAPICalled</td><td className={td}>elements=22</td><td className={td}>同じ</td></tr>
                <tr><td className={td}>レイアウトの回数（Performance）</td><td className={td}>Performance.getMetrics の LayoutCount</td><td className={td}>2</td><td className={td}>2</td></tr>
                <tr><td className={td}>スタイル再計算の回数（Performance）</td><td className={td}>Performance.getMetrics の RecalcStyleCount</td><td className={td}>2</td><td className={td}>2</td></tr>
                <tr><td className={td}>JavaScript ヒープの使用量（Memory）</td><td className={td}>Performance.getMetrics の JSHeapUsedSize</td><td className={td}>790,868バイト</td><td className={td}>790,416バイト／792,036バイト</td></tr>
                <tr><td className={td}>タスクの合計時間（Performance）</td><td className={td}>Performance.getMetrics の TaskDuration</td><td className={td}>0.016472秒</td><td className={td}>0.018853秒／0.017024秒</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト実行（2026年12月14日 21時58分 JST、macOS 26.5.2、Chrome 158.0.8127.108、Node.js v25.8.0）。Performance.getMetrics は、CDP の定義（browser_protocol.json）で「実行時メトリクスの現在の値を取得する」コマンドとされています。値は実行環境・回線・時刻によって変わるため、目安としてご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            結果から分かることは2点あります。第一に、2回目と3回目は転送量が0バイトになりました。同じプロファイルで続けて読み込んだため、レスポンスがキャッシュから返されたと考えられます。DevTools の Network パネルで「Disable cache」やハード再読み込みを使い分ける理由は、この差にあります。ページ速度を確認するときは、キャッシュの有無をそろえてから比べることが重要です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            第二に、example.com のように小さなページでも、HTML 本体のほかに Script が1件読み込まれていることが Network の記録から確認できました。curl で取得した HTML にも <code>&lt;script src=/s.js&gt;</code> が含まれていました。ページのソースを読まなくても、どのリソースが読み込まれたかを一覧で確認できる点が Network パネルの基本的な使いどころです。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、CDP の公式サイトは、CDP は Chrome の公開・サポート対象のAPIではなく、後方互換性を保証せず、予告なく変わる場合があるとしています。自動化を行う第三者のツールは、CDP に直接接続するのではなく、Chrome DevTools for agents、Puppeteer、ChromeDriver などのサポート対象の製品を使うよう案内しています。本節の実行は DevTools の仕組みを確かめるためのもので、業務での自動化にはこれらの製品の利用をおすすめします。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Chromeのバージョンと最近の更新</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            DevTools は Chrome 本体と一緒に更新されます。Chrome のリリース予定を公開している ChromiumDash を2026年12月14日に確認したところ、Chrome 159 の安定版（stable）の予定日は2026年12月8日、Chrome 160 は先行の安定版（early stable）が2026年12月9日、安定版が2027年1月5日でした。Stable チャネルの配信記録には、2026年12月10日（日本時間）付けで 160.0.8195.19 と 158.0.8127.110 が登録されていました。利用しているバージョンは、環境や配信の段階によって異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式ブログの「What&apos;s new in DevTools」は、2026年9月22日公開の回で、Chrome が月2回リリースされるようになったため、過去1か月に追加された機能を毎月まとめる形式に変えると告知しています。2026年11月13日公開の「December 2026」版は、Chrome 157 と Chrome 158 の変更点として、Elements パネルでの :buffering・:stalled 状態の強制、Sources パネルでの元の変数名・関数名を表示する Scope ビュー、Application パネルでの Sub apps の確認、AI assistance での Lighthouse 監査などを挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            画面の表示が本記事の説明と異なる場合は、DevTools 内の「What&apos;s new」パネルや公式のリリースノートで、利用中のバージョンでの変更点をご確認ください。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職種別の使いどころの目安</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            各パネルの公式の説明をもとに、当サイトでは職種ごとに次のパネルから使い始めることをおすすめしています。いずれも目安であり、担当する業務によって必要なパネルは異なります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>Webデザイナー・コーダー：Elements（Styles タブでのCSSの確認・調整）とデバイスモード（Ctrl+Shift+M／Cmd+Shift+M）でのスマートフォン表示の確認</li>
            <li>フロントエンドエンジニア：Console・Sources（ブレークポイントを使った JavaScript のデバッグ）・Performance・Lighthouse</li>
            <li>バックエンドエンジニア：Network（APIリクエストのステータスコード、ヘッダー、レスポンスの確認）と Application（Cookie・ストレージの確認）</li>
            <li>Webサイトの運営担当者：Lighthouse（Performance・Accessibility・Best Practices・SEO の監査）と Network（読み込まれるリソースの確認）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            フロントエンドとバックエンドの業務範囲の違いは<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link>、Webサイトを公開するまでの流れは<Link href="/knowledge/website-howto/" className="text-blue-600 hover:underline">Webサイトの作り方</Link>で解説しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>Elements と Network を日常的に使う職種：<Link href="/knowledge/web-engineer/" className="text-blue-600 hover:underline">Webエンジニアとは</Link></li>
            <li>Console・Sources と Network の使い分けの背景：<Link href="/knowledge/frontend-backend/" className="text-blue-600 hover:underline">フロントエンドとバックエンドの違い</Link></li>
            <li>Lighthouse で確認する前に知っておきたい公開の手順：<Link href="/knowledge/website-howto/" className="text-blue-600 hover:underline">Webサイトの作り方</Link></li>
            <li>Network パネルに表示されるURLの構成要素：<Link href="/knowledge/url-uri-difference/" className="text-blue-600 hover:underline">URLとURIの違い</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Chrome for Developers「Open Chrome DevTools」：<a href="https://developer.chrome.com/docs/devtools/open" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/open</a>（日本語版：<a href="https://developer.chrome.com/docs/devtools/open?hl=ja" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/open?hl=ja</a>）</li>
            <li>Chrome for Developers「Keyboard shortcuts」：<a href="https://developer.chrome.com/docs/devtools/shortcuts" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/shortcuts</a></li>
            <li>Chrome for Developers「Overview」（Chrome DevTools）：<a href="https://developer.chrome.com/docs/devtools/overview" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/overview</a></li>
            <li>Chrome DevTools ドキュメント索引（llms.txt）：<a href="https://developer.chrome.com/docs/devtools/llms.txt" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/llms.txt</a></li>
            <li>Elements panel overview：<a href="https://developer.chrome.com/docs/devtools/elements" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/elements</a></li>
            <li>Console overview：<a href="https://developer.chrome.com/docs/devtools/console" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/console</a></li>
            <li>Sources panel overview：<a href="https://developer.chrome.com/docs/devtools/sources" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/sources</a></li>
            <li>Network panel：<a href="https://developer.chrome.com/docs/devtools/network/overview" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/network/overview</a></li>
            <li>Performance panel：<a href="https://developer.chrome.com/docs/devtools/performance/overview" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/performance/overview</a></li>
            <li>Memory panel overview：<a href="https://developer.chrome.com/docs/devtools/memory" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/memory</a></li>
            <li>Application panel overview：<a href="https://developer.chrome.com/docs/devtools/application" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/application</a></li>
            <li>Lighthouse panel：<a href="https://developer.chrome.com/docs/devtools/lighthouse" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/lighthouse</a></li>
            <li>Recorder panel：<a href="https://developer.chrome.com/docs/devtools/recorder/overview" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/recorder/overview</a></li>
            <li>Privacy and security panel：<a href="https://developer.chrome.com/docs/devtools/security" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/security</a></li>
            <li>AI assistance：<a href="https://developer.chrome.com/docs/devtools/ai-assistance" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/ai-assistance</a></li>
            <li>Customize DevTools（表示言語の変更）：<a href="https://developer.chrome.com/docs/devtools/customize" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/docs/devtools/customize</a></li>
            <li>What&apos;s new in DevTools（October 2026／December 2026）：<a href="https://developer.chrome.com/blog/new-in-devtools-october-2026" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/blog/new-in-devtools-october-2026</a>、<a href="https://developer.chrome.com/blog/new-in-devtools-december-2026" target="_blank" rel="noopener noreferrer" className={ext}>https://developer.chrome.com/blog/new-in-devtools-december-2026</a></li>
            <li>Chrome DevTools Protocol：<a href="https://chromedevtools.github.io/devtools-protocol/" target="_blank" rel="noopener noreferrer" className={ext}>https://chromedevtools.github.io/devtools-protocol/</a>（定義ファイル：<a href="https://github.com/ChromeDevTools/devtools-protocol" target="_blank" rel="noopener noreferrer" className={ext}>https://github.com/ChromeDevTools/devtools-protocol</a>）</li>
            <li>ChromiumDash（リリース予定・配信記録）：<a href="https://chromiumdash.appspot.com/schedule" target="_blank" rel="noopener noreferrer" className={ext}>https://chromiumdash.appspot.com/schedule</a>、<a href="https://chromiumdash.appspot.com/releases" target="_blank" rel="noopener noreferrer" className={ext}>https://chromiumdash.appspot.com/releases</a></li>
            <li>プログラムの実行結果：当サイト実行（2026年12月14日 21時58分 JST、macOS 26.5.2、Chrome 158.0.8127.108、Node.js v25.8.0）</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Webエンジニアとは", href: "/knowledge/web-engineer/" },
              { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/" },
              { name: "Webサイトの作り方", href: "/knowledge/website-howto/" },
              { name: "URLとURIの違い", href: "/knowledge/url-uri-difference/" },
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
