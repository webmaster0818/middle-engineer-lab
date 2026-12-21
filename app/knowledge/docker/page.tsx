import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Dockerとは？コンテナ・イメージの仕組みと仮想マシンとの違い、会社で使う際の料金条件【2026年】";
const DESCRIPTION =
  "Dockerの仕組みを公式ドキュメントにもとづいてご説明します。コンテナとイメージの関係、仮想マシンとの違い、Dockerfileの読み方、データが消える理由、会社でDocker Desktopを使う際の有料条件も整理しました。";
const URL = "/knowledge/docker/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "terms", label: "Dockerの基本用語" },
  { id: "vm", label: "仮想マシンとの違い" },
  { id: "image", label: "イメージとコンテナの関係" },
  { id: "dockerfile", label: "Dockerfileの読み方" },
  { id: "license", label: "会社で使うときの料金条件" },
  { id: "kubernetes", label: "DockerとKubernetesの違い" },
  { id: "usage", label: "どのくらい使われているか" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Dockerを使うメリットは何ですか？",
    a: "開発・テスト・本番の環境をそろえやすいこと、1台の機械で異なるバージョンの実行環境を同時に使えること、コンテナを削除してもパソコン本体の環境が変わらないことです。新しい参加者が開発環境を用意する作業も短くなります。",
  },
  {
    q: "Dockerは無料で使えますか？",
    a: "個人利用・教育・非商用のオープンソースプロジェクトと、従業員250人未満かつ年間売上1,000万ドル未満の会社であれば、Docker Desktopを無料で使えます。それを超える規模の会社の業務利用や政府機関での利用には、有料契約が必要です。",
  },
  {
    q: "コンテナを削除するとデータは消えますか？",
    a: "コンテナの中に書き込んだデータは消えます。残す必要があるデータは、ボリュームなどを使ってコンテナの外に保存します。ボリュームのデータは、使っていたコンテナを削除しても残ります。",
  },
  {
    q: "WindowsやMacでも使えますか？",
    a: "使えます。Docker Desktopが小さなLinuxの仮想マシンを自動で用意し、その中でLinuxコンテナを動かします。",
  },
];

export default function DockerPage() {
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
          { name: "Dockerとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Dockerとは？コンテナ・イメージの仕組みと仮想マシンとの違い</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月21日 | 公式資料の確認日: 2026年12月21日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Dockerとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Dockerは、アプリケーションを、動作に必要なファイルや設定ごと「コンテナ」にまとめ、Dockerが入っているどの環境でも同じように動かすためのソフトウェアです。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・コンテナは独立した環境で動くプロセスで、OS全体を起動する仮想マシンより軽く、約1秒で起動します（Docker公式）</li>
              <li>・コンテナの元になる読み取り専用のファイル一式を「イメージ」、その作り方を書いたファイルを「Dockerfile」と呼びます</li>
              <li>・Docker Desktopは、従業員250人以上または年間売上1,000万ドル以上の会社で業務に使う場合、有料契約が必要です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            開発の現場では、「自分のパソコンでは動くのに、サーバーでは動かない」という問題が起こります。言語や部品のバージョンが環境ごとに違うためです。Dockerは、アプリケーションと必要なもの一式を同じ形で運ぶことで、この差をなくします。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は用語と仕組みの説明です。求人・年収・必要な経験は<Link href="/skill/docker/" className="text-blue-600 hover:underline">Dockerスキルで転職</Link>でご説明しています。
          </p>

        <DataNote
          surveyedAt="2026年12月21日"
          sources={[
            "Docker 公式ドキュメント（概要・Dockerfile・ボリューム・Compose・ライセンス）",
            "Kubernetes 公式ドキュメント",
            "Stack Overflow Developer Survey 2025",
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

        <section id="terms" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Dockerの基本用語</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">たとえ</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">イメージ</td><td className="border border-slate-200 px-3 py-2">OSのファイル、言語の実行環境、部品、アプリのコード、起動コマンドなどをまとめたもの。作成後は変わりません</td><td className="border border-slate-200 px-3 py-2">料理のレシピと材料を詰めたセット</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コンテナ</td><td className="border border-slate-200 px-3 py-2">イメージから起動した、独立した環境で動くプロセス。1つのイメージからいくつでも起動できます</td><td className="border border-slate-200 px-3 py-2">セットから作った1皿</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Dockerfile</td><td className="border border-slate-200 px-3 py-2">イメージの作り方を命令の形で書いたテキストファイル</td><td className="border border-slate-200 px-3 py-2">セットの作り方の手順書</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">レジストリ</td><td className="border border-slate-200 px-3 py-2">イメージを保管・共有する場所。既定は Docker Hub（docker.io）です</td><td className="border border-slate-200 px-3 py-2">セットを置く倉庫</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ボリューム</td><td className="border border-slate-200 px-3 py-2">コンテナの外にデータを保存する仕組み</td><td className="border border-slate-200 px-3 py-2">皿とは別に置く保存容器</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Docker Compose</td><td className="border border-slate-200 px-3 py-2">複数のコンテナの構成を1つのYAMLファイルに書き、まとめて起動・停止する道具</td><td className="border border-slate-200 px-3 py-2">献立表</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">意味はDocker公式ドキュメントをもとに当サイトが要約しました。たとえは理解の補助のために当サイトが付けたものです。</p>
        </section>

        <section id="vm" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">仮想マシンとの違い</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">比較項目</th><th className="border border-slate-200 px-3 py-2 text-left">コンテナ</th><th className="border border-slate-200 px-3 py-2 text-left">仮想マシン（VM）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">動くもの</td><td className="border border-slate-200 px-3 py-2">ホストのOS上で動く、隔離されたプロセス</td><td className="border border-slate-200 px-3 py-2">OS全体（独自のカーネルを含む）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">カーネル</td><td className="border border-slate-200 px-3 py-2">同じ機械のコンテナ同士で共有</td><td className="border border-slate-200 px-3 py-2">VMごとに持つ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">起動</td><td className="border border-slate-200 px-3 py-2">OSの起動が不要で、約1秒</td><td className="border border-slate-200 px-3 py-2">OSの起動が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">隔離の強さ</td><td className="border border-slate-200 px-3 py-2">カーネルを共有する分、VMより弱い</td><td className="border border-slate-200 px-3 py-2">ハイパーバイザーで分けられ、より強い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">向く用途</td><td className="border border-slate-200 px-3 py-2">同じ機械で多くのアプリを動かす、開発環境をそろえる</td><td className="border border-slate-200 px-3 py-2">強い隔離が必要、異なるOSを動かす</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">「向く用途」は、公式ドキュメントの説明をもとに当サイトが整理しました。カーネルは、OSの中核としてハードウェアとやり取りする部分です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            実際には両方を組み合わせることが多く、クラウドのサーバーはVMの上で多数のコンテナを動かしています。macOSとWindowsのDocker Desktopも、小さなLinuxのVMを自動で用意し、その中でLinuxコンテナを動かします。Linuxコンテナの動作にはLinuxのカーネルが必要なためです。
          </p>
        </section>

        <section id="image" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">イメージとコンテナの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            イメージは、変更点を積み重ねた「レイヤー」でできています。たとえばNode.jsのアプリでは、Debianのファイル、Node.js、アプリの部品、アプリのコードの順に層が重なります。同じ層を使うイメージ同士は、その層を共有して保存します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            コンテナを起動すると、読み取り専用のイメージの上に、書き込み用の薄い層が1枚加わります。アプリが書き込んだデータはこの層に入るため、<strong>コンテナを削除すると、その中に書き込んだデータも消えます</strong>。データベースのように残す必要があるデータは、ボリュームを使ってコンテナの外に保存します。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">イメージ名の読み方</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">部分</th><th className="border border-slate-200 px-3 py-2 text-left">「docker.io/library/node:22-slim」の場合</th><th className="border border-slate-200 px-3 py-2 text-left">省略したとき</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">レジストリ</td><td className="border border-slate-200 px-3 py-2">docker.io</td><td className="border border-slate-200 px-3 py-2">Docker Hubになります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">リポジトリ</td><td className="border border-slate-200 px-3 py-2">library/node</td><td className="border border-slate-200 px-3 py-2">省略できません（公式イメージの library は省略可）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">タグ</td><td className="border border-slate-200 px-3 py-2">22-slim</td><td className="border border-slate-200 px-3 py-2">latest になります</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            タグを省略すると latest が使われ、取得する時期によって中身が変わることがあります。チームや本番環境で使う場合は、バージョンを示すタグを指定すると、環境の差を抑えられます。
          </p>
        </section>

        <section id="dockerfile" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Dockerfileの読み方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            次は、Docker公式ドキュメントに掲載されている、PythonのWebアプリを動かすDockerfileの例です。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`# syntax=docker/dockerfile:1
FROM ubuntu:22.04

# install app dependencies
RUN apt-get update && apt-get install -y python3 python3-pip
RUN pip install flask==3.0.*

# install app
COPY hello.py /

# final configuration
ENV FLASK_APP=hello
EXPOSE 8000
CMD ["flask", "run", "--host", "0.0.0.0", "--port", "8000"]`}</code></pre>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Docker Docs「Dockerfile overview」。当サイトでは実行していません。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">命令</th><th className="border border-slate-200 px-3 py-2 text-left">役割</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">FROM</td><td className="border border-slate-200 px-3 py-2">元になるイメージを指定します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">RUN</td><td className="border border-slate-200 px-3 py-2">イメージを作るときにコマンドを実行し、結果を新しい層として保存します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">COPY</td><td className="border border-slate-200 px-3 py-2">手元のファイルをイメージの中にコピーします</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ENV</td><td className="border border-slate-200 px-3 py-2">環境変数を設定します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">EXPOSE</td><td className="border border-slate-200 px-3 py-2">アプリが使うポート番号を示します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">CMD</td><td className="border border-slate-200 px-3 py-2">コンテナの起動時に実行する既定のコマンドを指定します。複数書いた場合は最後の1つだけが有効です</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            このファイルを置いた場所で「docker build」を実行するとイメージができ、「docker run」でコンテナが起動します。よく使うコマンドは次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">コマンド</th><th className="border border-slate-200 px-3 py-2 text-left">用途</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">docker pull イメージ名</td><td className="border border-slate-200 px-3 py-2">イメージを取得します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">docker build -t 名前 .</td><td className="border border-slate-200 px-3 py-2">Dockerfileからイメージを作ります</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">docker run イメージ名</td><td className="border border-slate-200 px-3 py-2">コンテナを作って起動します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">docker ps</td><td className="border border-slate-200 px-3 py-2">動いているコンテナの一覧を表示します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">docker stop コンテナ名</td><td className="border border-slate-200 px-3 py-2">コンテナを停止します</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">docker compose up</td><td className="border border-slate-200 px-3 py-2">Composeファイルに書いた複数のコンテナをまとめて起動します</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="license" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社で使うときの料金条件</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Dockerには、パソコンに入れて画面からも操作できる「Docker Desktop」と、コンテナを動かす本体である「Docker Engine」があります。料金の条件が異なるため、業務で使う前に確認が必要です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">Docker Desktopの利用</th><th className="border border-slate-200 px-3 py-2 text-left">料金</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">小規模の会社（従業員250人未満、かつ年間売上1,000万ドル未満）</td><td className="border border-slate-200 px-3 py-2">無料</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">個人利用・教育・非商用のオープンソースプロジェクト</td><td className="border border-slate-200 px-3 py-2">無料</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">上記を超える規模の組織での業務利用</td><td className="border border-slate-200 px-3 py-2">有料契約が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">政府機関での利用</td><td className="border border-slate-200 px-3 py-2">有料契約が必要</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Docker Docs「Docker Desktop license agreement」（2026年12月21日確認）。詳しい条件は Docker Subscription Service Agreement をご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            無料の条件は「従業員数」と「売上」の両方を満たす場合です。どちらか一方でも超えると、有料契約の対象となります。Docker EngineやMobyなどのオープンソース部分の条件は、これとは別です。Docker Engineは、2026年12月10日に29.10.2が公開されています。
          </p>
        </section>

        <section id="kubernetes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">DockerとKubernetesの違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Dockerは、イメージを作り、コンテナを動かすための道具です。Kubernetesは、コンテナ化されたアプリケーションを管理する基盤で、コンテナが停止したときの入れ替え、負荷の分散、段階的な更新などを自動で行います。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            学ぶ順番としては、まずDockerでイメージとコンテナの考え方を身につけ、次にComposeで複数のコンテナを扱い、必要に応じてKubernetesに進む流れが理解しやすいといえます。Kubernetesの求人や資格は<Link href="/skill/kubernetes/" className="text-blue-600 hover:underline">Kubernetesエンジニアの転職ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="usage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">どのくらい使われているか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの2025年の開発者調査では、過去1年にDockerを使って開発した人の割合は、回答者全体で71.1％、職業として開発している人で73.8％でした。前年から17ポイント増えており、調査対象の技術の中で最大の伸びと説明されています。ただし、同社は、この年の調査で一部の技術分野の設問を統合したことも増加の一因としています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この調査は同サイトの利用者を中心とした世界規模の調査で、日本の企業での利用率を示すものではありません。応募先で使われているかどうかは、求人票の開発環境の欄や面談で確認することをおすすめします。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月21日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Docker Docs「Docker overview」：<a href="https://docs.docker.com/get-started/docker-overview/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/get-started/docker-overview/</a></li>
            <li>Docker Docs「Dockerfile overview」：<a href="https://docs.docker.com/build/concepts/dockerfile/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/build/concepts/dockerfile/</a></li>
            <li>Docker Docs「Volumes」：<a href="https://docs.docker.com/engine/storage/volumes/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/engine/storage/volumes/</a></li>
            <li>Docker Docs「Docker Compose」：<a href="https://docs.docker.com/compose/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/compose/</a></li>
            <li>Docker Docs「Docker Desktop license agreement」：<a href="https://docs.docker.com/subscription/desktop-license/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/subscription/desktop-license/</a></li>
            <li>Docker Docs「Docker Engine version 29 release notes」：<a href="https://docs.docker.com/engine/release-notes/29/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.docker.com/engine/release-notes/29/</a></li>
            <li>Kubernetes 公式ドキュメント「概要」：<a href="https://kubernetes.io/ja/docs/concepts/overview/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kubernetes.io/ja/docs/concepts/overview/</a></li>
            <li>Stack Overflow「2025 Developer Survey：Technology」：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Dockerスキルで転職", href: "/skill/docker/" },
              { name: "DevOpsとは", href: "/knowledge/devops/" },
              { name: "プロビジョニングとは", href: "/knowledge/provisioning/" },
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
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
