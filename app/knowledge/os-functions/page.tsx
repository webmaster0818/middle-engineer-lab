import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "OSの機能とは？タスク管理・記憶管理などの役割を、実際の動作を測って解説【2026年】";
const DESCRIPTION =
  "OSの主な機能は、タスク管理、記憶管理、データ管理、入出力管理などです。基本情報技術者試験のシラバスに沿って整理し、CPUの数を超える処理を同時に動かした時間や、メモリの割り当て方を実測した結果とともに解説します。";
const URL = "/knowledge/os-functions/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "OSの主な機能の一覧" },
  { id: "kernel", label: "カーネルとシステムコール" },
  { id: "task", label: "タスク管理：限られたCPUを分け合う" },
  { id: "memory", label: "記憶管理：メモリを分けて割り当てる" },
  { id: "protect", label: "保護：異常をほかに広げない" },
  { id: "data", label: "データ管理：書き込みが終わる時点に注意" },
  { id: "career", label: "エンジニアの仕事での使いどころ" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "OSの基本機能を3つ挙げると何ですか？",
    a: "タスク管理、記憶管理、データ管理が代表的です。資料によっては、入出力管理やジョブ管理を含めて説明することもあります。",
  },
  {
    q: "OSがないとコンピュータは動きませんか？",
    a: "動かすことはできます。小型の組み込み機器では、OSを使わずにプログラムが直接機器を制御する例があります。その場合、処理の切り替えや機器の制御を、プログラムの側で用意する必要があります。",
  },
  {
    q: "OSとカーネルの違いは何ですか？",
    a: "カーネルは、CPUやメモリなどを管理するOSの中心部分です。広い意味のOSには、カーネルに加えて、操作画面や基本的なコマンドなどのソフトウェアも含まれます。",
  },
  {
    q: "OSとミドルウェアの違いは何ですか？",
    a: "OSは機器を管理し、すべてのプログラムに共通する機能を提供します。ミドルウェアは、データベースやWebサーバーのように、特定の目的でアプリケーションを支えるソフトウェアです。",
  },
  {
    q: "OSの機能は、どの試験で出題されますか？",
    a: "基本情報技術者試験のシラバスに「オペレーティングシステム」の項目があり、ジョブ管理、タスク管理、記憶管理などが含まれています。",
  },
];

export default function OsFunctionsPage() {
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
          { name: "OSの機能" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">OSの機能とは？タスク管理・記憶管理などの役割を、実際の動作を測って解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月31日 | 公式資料の確認日: 2026年12月31日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】OSの機能とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>OS（オペレーティングシステム）の機能とは、CPU、メモリ、ストレージ、周辺機器を管理し、複数のプログラムが安全に使えるようにする働きです。代表的なものに、タスク管理、記憶管理、データ管理、入出力管理があります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・アプリケーションはOSの機能を呼び出すことで、機器ごとの違いを意識せずに動作します</li>
              <li>・当サイトの実測では、10個のCPUコアを持つパソコンで、657個のプロセスが動いていました</li>
              <li>・1つのプログラムに異常が起きても、ほかのプログラムに影響しにくいのは、OSがメモリを分けて管理しているためです</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、試験の用語と、実際のパソコンでの動作を対応させて説明します。OSの1つであるLinuxの種類やサポート期限は<Link href="/knowledge/linux/" className="text-blue-600 hover:underline">Linuxとは</Link>をご覧ください。
          </p>

        <DataNote
          surveyedAt="2026年12月31日"
          sources={[
            "IPA 基本情報技術者試験 シラバス",
            "Linuxカーネル・Microsoftの公式ドキュメント",
            "動作の確認は、当サイトがmacOSのパソコンで2026年12月31日に行いました。",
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

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">OSの主な機能の一覧</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">基本情報技術者試験のシラバス</a>で「オペレーティングシステム」の項目に挙げられている機能を、身近な例とともに整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">機能</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th><th className="border border-slate-200 px-3 py-2 text-left">身近な例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ジョブ管理</td><td className="border border-slate-200 px-3 py-2">ひとまとまりの仕事の実行順を管理する</td><td className="border border-slate-200 px-3 py-2">夜間にまとめて集計を行う</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">タスク管理</td><td className="border border-slate-200 px-3 py-2">CPUを使う順番と時間を割り当てる</td><td className="border border-slate-200 px-3 py-2">音楽を流しながら文書を作成する</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">記憶管理</td><td className="border border-slate-200 px-3 py-2">メモリをプログラムごとに割り当てる</td><td className="border border-slate-200 px-3 py-2">複数のアプリを同時に開く</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">データ管理</td><td className="border border-slate-200 px-3 py-2">ファイルとして読み書きできるようにする</td><td className="border border-slate-200 px-3 py-2">フォルダーに文書を保存する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入出力管理</td><td className="border border-slate-200 px-3 py-2">キーボードや画面などとのやり取りを制御する</td><td className="border border-slate-200 px-3 py-2">印刷の状況を確認する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ネットワーク制御</td><td className="border border-slate-200 px-3 py-2">通信の基本的な機能を提供する</td><td className="border border-slate-200 px-3 py-2">ブラウザでWebサイトを見る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運用の管理</td><td className="border border-slate-200 px-3 py-2">起動・終了、利用者、アクセス権を管理する</td><td className="border border-slate-200 px-3 py-2">ユーザーごとにログインする</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">機能の名称はシラバスにもとづき、役割と例は当サイトが要約しました。</p>
        </section>

        <section id="kernel" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">カーネルとシステムコール</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OSの中心となる部分をカーネルと呼びます。カーネルは、機器を直接操作できる特別な状態（カーネルモード）で動作します。アプリケーションは制限のある状態（ユーザーモード）で動作し、ファイルを開く、メモリを増やすといった操作は、カーネルに依頼します。この依頼の窓口がシステムコールです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            例えば、<a href="https://docs.kernel.org/filesystems/vfs.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Linuxのドキュメント</a>では、ファイルを扱うシステムコールとしてopen、stat、read、write、chmodなどが挙げられています。Pythonの<code className="bg-slate-100 px-1 rounded text-sm">open()</code>のような命令も、内部ではこうした窓口を通じてファイルを開いています。
          </p>
        </section>

        <section id="task" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">タスク管理：限られたCPUを分け合う</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            CPUが同時に実行できる処理の数には限りがあります。OSは、実行する処理を短い時間で切り替え、多くのプログラムが同時に動いているように見せます。CPUを使い続ける同じ計算を、数を変えて同時に実行し、すべてが終わるまでの時間を測りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">同時に実行した数</th><th className="border border-slate-200 px-3 py-2 text-right">完了までの時間</th><th className="border border-slate-200 px-3 py-2 text-right">1つの場合との比</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2 text-right">0.47秒</td><td className="border border-slate-200 px-3 py-2 text-right">1.0倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5</td><td className="border border-slate-200 px-3 py-2 text-right">0.62秒</td><td className="border border-slate-200 px-3 py-2 text-right">1.3倍</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">10（CPUコアの数と同じ）</td><td className="border border-slate-200 px-3 py-2 text-right">0.81秒</td><td className="border border-slate-200 px-3 py-2 text-right">1.7倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">20</td><td className="border border-slate-200 px-3 py-2 text-right">1.59秒</td><td className="border border-slate-200 px-3 py-2 text-right">3.4倍</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">40</td><td className="border border-slate-200 px-3 py-2 text-right">3.19秒</td><td className="border border-slate-200 px-3 py-2 text-right">6.8倍</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実測（2026年12月31日、macOS 26.5.2、Apple M4の10コア、Python 3.9.6）。時間には、プロセスの起動も含みます。10コアは、高性能な4コアと省電力の6コアの組み合わせです。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            10個までは、数を増やしても時間の増え方は緩やかです。10個を超えると、数が2倍になるごとに時間もほぼ2倍になりました。処理が止まったり失敗したりしないのは、OSが順番に時間を割り当てているためです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            処理の選び方は、OSによって異なります。<a href="https://docs.kernel.org/scheduler/sched-eevdf.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Linuxのドキュメント</a>によると、Linuxはバージョン6.6からEEVDFという方式への移行を始めており、優先度が同じ処理にはCPUの時間を均等に分けることを目指しています。<a href="https://learn.microsoft.com/ja-jp/windows/win32/procthread/about-processes-and-threads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Windows</a>は、プリエンプティブマルチタスク（OSが処理を中断させて切り替える方式）に対応しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">プロセスとスレッドの違い</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            プロセスは、実行中のプログラムの単位で、それぞれ独立したメモリの領域を持ちます。スレッドは、プロセスの中で処理を実行する単位で、同じプロセスのスレッドどうしはメモリを共有します。
          </p>
        </section>

        <section id="memory" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">記憶管理：メモリを分けて割り当てる</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OSは、プログラムごとに仮想的なメモリの番地（仮想アドレス）を用意し、実際のメモリと対応付けます。<a href="https://learn.microsoft.com/ja-jp/windows/win32/memory/virtual-address-space" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Microsoftのドキュメント</a>は、各プロセスのアドレス空間は独立しており、共有しない限り、ほかのプロセスからはアクセスできないと説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            仮想アドレスを確保した時点で、実際のメモリがすべて使われるわけではありません。1GBの領域を確保し、そのうち256MBに書き込んだときの、メモリの使用量を測りました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">操作</th><th className="border border-slate-200 px-3 py-2 text-right">実際に使われたメモリ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">確保する前</td><td className="border border-slate-200 px-3 py-2 text-right">16.4MB</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1GBを確保した直後</td><td className="border border-slate-200 px-3 py-2 text-right">16.4MB</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">256MB分に書き込んだ後</td><td className="border border-slate-200 px-3 py-2 text-right">272.4MB</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実測（同じ環境）。メモリは16KBのページという単位で割り当てられていました。1MBは1,048,576バイトとして計算しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            確保しただけでは使用量は変わらず、書き込んだ分だけ増えました。<a href="https://docs.kernel.org/admin-guide/mm/concepts.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Linuxのドキュメント</a>も、必要な情報だけを実際のメモリに置く仕組みを、デマンドページングとして説明しています。監視の画面で「仮想メモリ」の値が大きくても、その分の実メモリを使っているとは限りません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            メモリが足りなくなると、OSは使われていない内容をストレージに移して空きを作ります。この移動が増えすぎて処理が進まなくなる状態を、スラッシングと呼びます。Linuxでは、空きを作れない場合に、OOM Killerという仕組みがプロセスを選んで終了させます。
          </p>
        </section>

        <section id="protect" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">保護：異常をほかに広げない</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OSの管理によって、誤った操作が止められることを確かめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">試した操作</th><th className="border border-slate-200 px-3 py-2 text-left">結果</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">読み取りの権限がないファイルを開く</td><td className="border border-slate-200 px-3 py-2">「Permission denied」と表示され、開けなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">使えない番地（0番地）のメモリを読む</td><td className="border border-slate-200 px-3 py-2">そのプログラムだけが強制終了し、起動元は動作を続けた</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">別のプロセスで変数の値を999に変更する</td><td className="border border-slate-200 px-3 py-2">元のプロセスの変数は1のままだった</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトの実行結果（2026年12月31日、同じ環境）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つ目の例は、C言語などで「Segmentation fault」と表示される異常と同じ種類のものです。OSが不正なアクセスを見つけ、そのプログラムを終了させています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">データ管理：書き込みが終わる時点に注意</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            OSは、ストレージの種類が違っても、同じ方法でファイルを読み書きできるようにします。また、<a href="https://docs.kernel.org/admin-guide/mm/concepts.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Linuxのドキュメント</a>によると、ファイルに書いた内容はまずページキャッシュというメモリの領域に置かれ、後でストレージに書き込まれます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトのパソコンで256MBのファイルを書いたところ、書き込みの命令は0.14秒で終わりましたが、ストレージへの反映の完了を待つと、合計で0.20秒かかりました。命令が終わった時点では、停電などで内容が失われる可能性が残っています。データベースのように確実な保存が必要なソフトウェアは、反映を待つ命令を使い分けています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事での使いどころ</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">起きたこと</th><th className="border border-slate-200 px-3 py-2 text-left">関係する機能</th><th className="border border-slate-200 px-3 py-2 text-left">最初に確認すること</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">サーバーの応答が遅い</td><td className="border border-slate-200 px-3 py-2">タスク管理</td><td className="border border-slate-200 px-3 py-2">CPUの使用率と、実行を待っている処理の数</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">プロセスが突然終了した</td><td className="border border-slate-200 px-3 py-2">記憶管理</td><td className="border border-slate-200 px-3 py-2">メモリの使用量と、OSの記録（ログ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ファイルを開けない</td><td className="border border-slate-200 px-3 py-2">運用の管理・データ管理</td><td className="border border-slate-200 px-3 py-2">ファイルの所有者とアクセス権</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">書き込みができない</td><td className="border border-slate-200 px-3 py-2">データ管理</td><td className="border border-slate-200 px-3 py-2">ストレージの空き容量</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            OSの機能を理解していると、障害の原因を「プログラム」「OSの設定」「機器」に分けて調べやすくなります。サーバーを担当する仕事の内容は<Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニアとは</Link>、OSとアプリケーションの間で働くソフトウェアは<Link href="/knowledge/middleware/" className="text-blue-600 hover:underline">ミドルウェアとは</Link>で説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月31日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「基本情報技術者試験 シラバス」：<a href="https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/dbu78f0000005ve1-att/syllabus_fe_ver1_9_2.pdf</a></li>
            <li>Linuxカーネル公式「Concepts overview」（メモリ管理）：<a href="https://docs.kernel.org/admin-guide/mm/concepts.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.kernel.org/admin-guide/mm/concepts.html</a></li>
            <li>Linuxカーネル公式「EEVDF Scheduler」：<a href="https://docs.kernel.org/scheduler/sched-eevdf.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.kernel.org/scheduler/sched-eevdf.html</a></li>
            <li>Linuxカーネル公式「Overview of the Linux Virtual File System」：<a href="https://docs.kernel.org/filesystems/vfs.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.kernel.org/filesystems/vfs.html</a></li>
            <li>Microsoft「プロセスとスレッドの概要」：<a href="https://learn.microsoft.com/ja-jp/windows/win32/procthread/about-processes-and-threads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/win32/procthread/about-processes-and-threads</a></li>
            <li>Microsoft「仮想アドレス空間」：<a href="https://learn.microsoft.com/ja-jp/windows/win32/memory/virtual-address-space" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learn.microsoft.com/ja-jp/windows/win32/memory/virtual-address-space</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Linuxとは", href: "/knowledge/linux/" },
              { name: "ミドルウェアとは", href: "/knowledge/middleware/" },
              { name: "UNIXの歴史", href: "/knowledge/unix-history/" },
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
