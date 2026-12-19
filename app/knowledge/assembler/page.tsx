import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "アセンブラとは｜アセンブリ言語・機械語との違い、命令セット比較とCから変換した実行結果【2026年】";
const DESCRIPTION =
  "アセンブラは、アセンブリ言語で書いた命令を機械語に変換するプログラムです。IPAのシラバスとIntel・Arm・RISC-Vの公式資料で用語と命令セットを整理し、C言語の関数をアセンブリに変換した当サイトの実行結果を掲載します。";
const URL = "/knowledge/assembler/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "アセンブラ・アセンブリ言語・機械語の違い" },
  { id: "run", label: "C言語の関数をアセンブリに変換した結果（当サイト実行）" },
  { id: "isa", label: "命令セットの比較表（x86-64・AArch64・RISC-V・CASL II）" },
  { id: "exam", label: "基本情報技術者試験でのアセンブラの扱い（旧CASL IIと現行）" },
  { id: "trend", label: "アセンブリ言語の利用率と人気指標" },
  { id: "career", label: "組込み・セキュリティでの使われ方と転職での位置づけ" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "アセンブラとアセンブリ言語は同じものですか？",
    a: "厳密には異なります。アセンブリ言語は、CPUの命令をaddやretなどの記号で書く言語で、アセンブラはその言語で書いたプログラムを機械語に変換するプログラムです。IPAのシラバスでは、言語を「アセンブラ言語」、変換プログラムを「アセンブラ」と表記しています。日常的には言語のことを「アセンブラ」と呼ぶこともあります。",
  },
  {
    q: "アセンブリ言語はCPUが変わると書き直しが必要ですか？",
    a: "命令セットが異なるCPUでは書き直しが必要です。当サイトで同じC言語の関数を変換したところ、arm64ではadd w0, w1, w0、x86-64ではleal (%rdi,%rsi), %eaxのように、命令もレジスタ名も異なる出力になりました。C言語などの高水準言語で書いておけば、コンパイラが対象のCPU向けに変換します。",
  },
  {
    q: "基本情報技術者試験でCASL IIは出題されますか？",
    a: "2023年4月以降の基本情報技術者試験では、科目Bの出題が擬似言語に統一され、CASL IIを含むアセンブラ言語による出題はなくなりました。ただし、科目Aのシラバスには、機械語命令の種類や、機械語のバイナリ表現とアセンブラの記号表現の対応を理解することが含まれています。",
  },
  {
    q: "アセンブリ言語を学ぶにはどうすればよいですか？",
    a: "手元のC言語の小さな関数をclang -Sやgcc -Sでアセンブリに変換し、最適化の有無で出力を比べる方法があります。命令の意味は、Intel・Arm・RISC-V Internationalが公開している公式のリファレンスマニュアルで確認できます。当サイトの実行例では、足し算の関数が最適化なしで8命令、最適化ありで2命令になりました。",
  },
  {
    q: "アセンブリ言語の経験は転職で評価されますか？",
    a: "単独の応募条件になることは多くありませんが、組込み開発やセキュリティの解析業務では、機械語やアセンブリを読む知識が役立つ場面があります。IPAの情報処理安全確保支援士試験のシラバスには、マルウェア解析の手順に関する知識が記載されています。経歴書では、対象のCPU、使ったツール、目的を具体的に書くと伝わりやすくなります（目安）。",
  },
];

export default function AssemblerPage() {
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
          { name: "アセンブラとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">アセンブラとは｜アセンブリ言語・機械語との違い、命令セット比較とCから変換した実行結果</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】アセンブラとは何か</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>アセンブラは、CPUの命令を人が読める記号（ニーモニック）で書いた「アセンブリ言語」のプログラムを、CPUが直接実行できる「機械語」に変換するプログラムです。日常的には言語そのものを「アセンブラ」と呼ぶこともありますが、IPAのシラバスでは言語を「アセンブラ言語」、変換プログラムを「アセンブラ」と分けて記載しています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・アセンブリ言語の命令は、CPUの命令セット（x86-64、AArch64、RISC-Vなど）ごとに異なり、同じC言語の関数でも出力される命令が変わります（当サイトの実行結果）</li>
              <li>・当サイトの検証用Mac（Apple Silicon・Apple clang 17.0.0）で、整数を足すだけの関数は -O0 で8命令、-O2 で2命令のアセンブリになりました</li>
              <li>・基本情報技術者試験では、2023年4月から科目Bの出題が擬似言語に統一され、アセンブラ言語（CASL II）の出題はなくなりました。科目Aでは機械語命令とアセンブラの記号表現の対応が出題範囲に残っています</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            アセンブラやアセンブリ言語は、日常の業務で直接書く機会は多くありませんが、組込み機器の起動処理、性能の調査、セキュリティ分野の解析（リバースエンジニアリング）などで、読む力が求められることがあります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、IPAの試験シラバス、Intel・Arm・RISC-V Internationalの命令セットの公式資料、GNU as・LLVM（clang）の公式ドキュメント、Stack OverflowとTIOBEの公表値を確認し、アセンブラの意味と現在の位置づけを整理しました。あわせて、当サイトの検証用Macで、C言語の小さな関数をアセンブリに変換した結果をコマンドと出力のまま掲載しています。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "IPA 基本情報技術者試験・応用情報技術者試験・エンベデッドシステムスペシャリスト試験・情報処理安全確保支援士試験のシラバス、試験要綱Ver.5.6",
            "Intel・Arm・RISC-V International の命令セットの公式資料",
            "GNU as・LLVM（clang）の公式ドキュメント",
            "Stack Overflow 2025 Developer Survey、TIOBE Index（2026年12月）",
            "当サイトでの実行結果（macOS 26.5.2・Apple clang 17.0.0、2026年12月20日）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">アセンブラ・アセンブリ言語・機械語の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            アセンブラに関する用語は、変換する「プログラム」と、変換される「言語」が同じ言葉で呼ばれることがあり、混同しやすくなっています。公的な試験の出題範囲と、アセンブラ・コンパイラの公式ドキュメントで、それぞれの意味を整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">用語</th><th className="border border-slate-200 px-3 py-2 text-left">意味</th><th className="border border-slate-200 px-3 py-2 text-left">公式資料での記載</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">アセンブラ（プログラム）</td><td className="border border-slate-200 px-3 py-2">アセンブリ言語のプログラムを機械語（オブジェクトファイル）に変換するプログラム</td><td className="border border-slate-200 px-3 py-2">IPA 基本情報技術者試験シラバスVer.9.2で「言語処理ツール」の用語例として、コンパイラ・リンカ・ローダなどと並んで記載。clangの公式ドキュメントは、コンパイラの出力をオブジェクトファイル（.o）に変換する段階をAssemblerと説明</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アセンブリ言語（アセンブラ言語）</td><td className="border border-slate-200 px-3 py-2">CPUの命令を、addやretなどの記号（ニーモニック）とレジスタ名で表す言語。命令セットごとに書き方が異なる</td><td className="border border-slate-200 px-3 py-2">IPAのシラバスでは「アセンブラ言語」と表記し、プログラム言語は「機械語，アセンブラ言語，高水準言語と発展してきた」と記載</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機械語</td><td className="border border-slate-200 px-3 py-2">CPUが直接解釈して実行する、0と1（16進数で表すことが多い）の命令の並び</td><td className="border border-slate-200 px-3 py-2">IPA シラバスVer.9.2で「機械語演算のバイナリ表現とアセンブラの記号表現との対応を理解する」ことが出題範囲とされている</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コンパイラ</td><td className="border border-slate-200 px-3 py-2">C言語などの高水準言語を、アセンブリ言語や機械語に変換するプログラム</td><td className="border border-slate-200 px-3 py-2">clangの公式ドキュメントでは、-S でアセンブリファイルを出力し、-c でアセンブラまで実行してオブジェクトファイルを出力すると説明</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">逆アセンブラ</td><td className="border border-slate-200 px-3 py-2">機械語をアセンブリ言語の表記に戻して表示するプログラム</td><td className="border border-slate-200 px-3 py-2">当サイトの実行例では、LLVMのobjdumpで機械語とアセンブリを並べて表示</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA「基本情報技術者試験（レベル2）」シラバスVer.9.2、LLVM Project「clang」コマンドガイド。逆アセンブラの行は当サイトでの実行内容です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            GNUプロジェクトのアセンブラ（GNU as）の公式マニュアルは、GNU asを「アセンブラのファミリー」と説明し、主にGNU Cコンパイラ（gcc）の出力をアセンブルしてリンカ（ld）に渡すことを目的としていると記載しています。LLVMには、アセンブリの入力からオブジェクトファイルを作ったり、バイト列を逆アセンブルしたりできるllvm-mcというツールがあります。当サイトの検証用Macでは、/usr/bin/as のバージョン表示が Apple clang 17.0.0 となっており、clangのアセンブラが使われています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            プログラムが機械語になるまでの流れは、C言語の場合「ソースコード → コンパイラ → アセンブリ言語 → アセンブラ → オブジェクトファイル（機械語） → リンカ → 実行ファイル」です。C言語の規格や成り立ちは<Link href="/knowledge/c-language/" className="text-blue-600 hover:underline">C言語とは</Link>で、UNIXの初期にカーネルがアセンブリ言語で書かれていた経緯は<Link href="/knowledge/unix-history/" className="text-blue-600 hover:underline">UNIXの歴史</Link>でご説明しています。
          </p>
        </section>

        <section id="run" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">C言語の関数をアセンブリに変換した結果（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトの検証用Mac（macOS 26.5.2、Apple Silicon、Apple clang 17.0.0）で、C言語の小さな関数を clang -S でアセンブリに変換しました。-O0 は最適化なし、-O2 は多くの最適化を有効にする指定です（clangの公式ドキュメント）。以下の出力は2026年12月20日に実行したもので、読みやすさのため、デバッグ用の .cfi_ 系の指示やセクション指定などの行は一部省略しています（省略した箇所以外は出力のままです）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">例1：2つの整数を足す関数（arm64）</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`$ cat add.c
int add(int a, int b) {
    return a + b;
}

$ clang -S -O0 add.c -o -   （抜粋）
_add:
	sub	sp, sp, #16
	str	w0, [sp, #12]
	str	w1, [sp, #8]
	ldr	w8, [sp, #12]
	ldr	w9, [sp, #8]
	add	w0, w8, w9
	add	sp, sp, #16
	ret

$ clang -S -O2 add.c -o -   （抜粋）
_add:
	add	w0, w1, w0
	ret`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            -O0 では、引数をいったんメモリ（スタック）に書き出してから読み直しているため8命令になり、-O2 ではレジスタ同士を足して返すだけの2命令になりました。w0・w1 は64ビットのレジスタ x0・x1 の下位32ビットを指す名前で、int（32ビット）の計算のためW表記が使われています（Arm公式ガイドの説明）。この出力では、1つ目の引数が w0、2つ目の引数が w1 で渡され、戻り値は w0 に入れて返していることが読み取れます。AppleはARM64のコードについて、一部の違いを除きArmの64ビットの呼び出し規約に従うと説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">例2：1からnまでの合計を求めるループ（arm64、-O2）</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`$ cat sum.c
int sum_to(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) {
        s += i;
    }
    return s;
}

$ clang -S -O2 sum.c -o -   （抜粋）
_sum_to:
	subs	w8, w0, #1
	b.lt	LBB0_2
	sub	w9, w0, #2
	umull	x8, w8, w9
	lsr	x8, x8, #1
	add	w8, w8, w0, lsl #1
	sub	w0, w8, #1
	ret
LBB0_2:
	mov	w0, #0
	ret`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            -O0 では、ソースコードどおりに繰り返しの分岐（b）を含む23命令が出力されました。-O2 では繰り返しがなくなり、(n−1)×(n−2)÷2＋2n−1 を計算する10命令に置き換わっています。この式を整理すると n×(n＋1)÷2 となり、1からnまでの和の公式と一致します（当サイトで式を展開して確認）。両方の実行ファイルで n＝0、1、10、100、1000 を計算したところ、結果はいずれも 0、1、55、5050、500500 で一致しました。アセンブリを読むと、ソースコードの書き方と実際に実行される命令が大きく異なる場合があることが分かります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">例3：同じ関数をx86-64向けに変換し、機械語を表示した結果</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            clangは対象のCPUを -target で指定できます。例1の関数を -O2 でx86-64（Intel・AMD系）向けにも変換し、オブジェクトファイルを逆アセンブルして機械語のバイト列を表示しました。
          </p>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`$ clang -c -O2 add.c -o add.o && objdump -d add.o   （arm64）
       0: 0b000020     	add	w0, w1, w0
       4: d65f03c0     	ret

$ clang -c -O2 -target x86_64-apple-macos add.c -o add86.o && objdump -d add86.o
       0: 55                           	pushq	%rbp
       1: 48 89 e5                     	movq	%rsp, %rbp
       4: 8d 04 37                     	leal	(%rdi,%rsi), %eax
       7: 5d                           	popq	%rbp
       8: c3                           	retq`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            arm64 では2命令がどちらも4バイトで、合計8バイトでした。x86-64 では5命令が1・3・3・1・1バイトと長さが異なり、合計9バイトでした。x86-64 版では、引数が edi・esi レジスタで渡され、lea 命令で足し算をしています。x86-64 の出力の書き方はAT&T記法で、-masm=intel を付けるとIntel記法（lea eax, [rdi + rsi]）で出力されました。GNU asのマニュアルは、AT&T記法とIntel記法ではオペランドの順序（転送元・転送先）が逆になると説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">例4：アセンブリ言語で書いた関数をCから呼び出す</h3>
          <pre className="bg-slate-100 text-slate-800 text-xs rounded-lg p-4 overflow-x-auto leading-6 mb-4"><code>{`$ cat twice.s
// 引数 w0 を2倍して返す関数（手書き）
	.globl	_twice
	.p2align	2
_twice:
	add	w0, w0, w0
	ret

$ as twice.s -o twice.o && clang main2.c twice.o -o t2 && ./t2
twice(21) = 42`}</code></pre>
          <p className="text-slate-600 leading-relaxed mb-4">
            main2.c は twice(21) の結果を表示するだけのC言語のプログラムです。アセンブラ（as）で twice.s をオブジェクトファイルに変換し、C言語のプログラムとリンクして実行したところ、42が表示されました。逆アセンブルすると add w0, w0, w0 の機械語は 0b000000 で、例1の add w0, w1, w0（0b000020）とは、使うレジスタの違いの分だけバイト列が異なっていました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">関数</th><th className="border border-slate-200 px-3 py-2 text-left">CPU</th><th className="border border-slate-200 px-3 py-2 text-right">-O0 の命令数</th><th className="border border-slate-200 px-3 py-2 text-right">-O2 の命令数</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">add（足し算）</td><td className="border border-slate-200 px-3 py-2">arm64</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2 text-right">2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">add（足し算）</td><td className="border border-slate-200 px-3 py-2">x86-64</td><td className="border border-slate-200 px-3 py-2 text-right">8</td><td className="border border-slate-200 px-3 py-2 text-right">5</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">sum_to（1からnの合計）</td><td className="border border-slate-200 px-3 py-2">arm64</td><td className="border border-slate-200 px-3 py-2 text-right">23</td><td className="border border-slate-200 px-3 py-2 text-right">10</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">sum_to（1からnの合計）</td><td className="border border-slate-200 px-3 py-2">x86-64</td><td className="border border-slate-200 px-3 py-2 text-right">18</td><td className="border border-slate-200 px-3 py-2 text-right">15</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト集計。Apple clang 17.0.0 の clang -S 出力から、ラベル・コメント・ピリオドで始まる指示（ディレクティブ）を除いた命令の行数を数えました（2026年12月20日）。x86-64 の -O2 の命令数には、macOS向けの既定で出力されたフレームポインタ（rbp）の保存・復元の命令が含まれます。コンパイラのバージョンやオプションで結果は変わります。</p>
        </section>

        <section id="isa" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">命令セットの比較表（x86-64・AArch64・RISC-V・CASL II）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            アセンブリ言語の書き方は、CPUの命令セットアーキテクチャ（ISA）で決まります。主な命令セットについて、各団体・企業の公式資料に記載されている基本的な仕様を比較しました。参考として、旧基本情報技術者試験で出題されていた仮想のコンピュータ COMET II（アセンブラ言語 CASL II）も並べています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">x86-64（Intel 64）</th><th className="border border-slate-200 px-3 py-2 text-left">AArch64（A64命令セット）</th><th className="border border-slate-200 px-3 py-2 text-left">RISC-V（RV64I）</th><th className="border border-slate-200 px-3 py-2 text-left">COMET II（CASL II）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">公式資料</td><td className="border border-slate-200 px-3 py-2">Intel 64 and IA-32 Architectures Software Developer's Manual（各巻 version 093、2026年12月17日更新）</td><td className="border border-slate-200 px-3 py-2">Arm Architecture Reference Manual（Armの開発者向けサイト）</td><td className="border border-slate-200 px-3 py-2">The RISC-V Instruction Set Manual（ISA 20260120版を確認）</td><td className="border border-slate-200 px-3 py-2">IPA「試験で使用する情報技術に関する用語・プログラム言語など」Ver.4.2 別紙1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">汎用レジスタ</td><td className="border border-slate-200 px-3 py-2">64ビットモードで16個（RAX〜RSP、R8〜R15）</td><td className="border border-slate-200 px-3 py-2">31個（X0〜X30。下位32ビットはW0〜W30として使える）</td><td className="border border-slate-200 px-3 py-2">32個（x0〜x31。x0は常に0）</td><td className="border border-slate-200 px-3 py-2">8個（GR0〜GR7、16ビット）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">命令の長さ</td><td className="border border-slate-200 px-3 py-2">可変長（当サイトの例では1〜3バイト）</td><td className="border border-slate-200 px-3 py-2">固定長32ビット</td><td className="border border-slate-200 px-3 py-2">基本命令は固定長32ビット。C拡張で16ビットの命令も使える</td><td className="border border-slate-200 px-3 py-2">1語または2語（1語＝16ビット）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な利用先</td><td className="border border-slate-200 px-3 py-2">Windows・Linuxのパソコンやサーバー</td><td className="border border-slate-200 px-3 py-2">スマートフォン、Apple Silicon搭載Mac、サーバーなど</td><td className="border border-slate-200 px-3 py-2">組込み機器や研究・教育など（仕様は無償で公開）</td><td className="border border-slate-200 px-3 py-2">情報処理技術者試験（仮想のコンピュータ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">当サイトの実行例での足し算</td><td className="border border-slate-200 px-3 py-2">leal (%rdi,%rsi), %eax</td><td className="border border-slate-200 px-3 py-2">add w0, w1, w0</td><td className="border border-slate-200 px-3 py-2">（検証用Macのclangに対象が無く未実行）</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Intel SDM Volume 1（3.4.1.1）、Arm「A64 Instruction Set Architecture Guide」、RISC-V International「The RISC-V Instruction Set Manual Volume I」（RV32I・RV64I・C拡張の章）、IPA 用語・プログラム言語など Ver.4.2。「主な利用先」は一般的な例で、公式資料の記載ではありません。最後の行は当サイトの実行結果です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Armの公式ガイドは、A64命令セットについて「64」は実行状態（AArch64）を指し、命令のメモリ上の大きさではなく、命令は固定長32ビットであると説明しています。RISC-Vの仕様書は、基本命令形式はすべて固定長32ビットとしたうえで、C拡張（圧縮命令）ではよく使う命令に16ビットの短い形式を追加し、プログラム中の命令の50〜60％を置き換えてコードサイズを25〜30％減らせる場合が典型的だと記載しています。また、RISC-Vの基本整数命令セットには、専用のスタックポインタやリターンアドレス用のレジスタが定められていない点も特徴です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            命令の詳しい動作は、各社のリファレンスマニュアルで確認するのが確実です。Armは、アーキテクチャのバージョンごとのArm Architecture Reference Manualに、各命令のエンコーディング、引数、疑似コード、制約が記載されていると案内しています。Intelのマニュアルは、まとめた1冊版、4分冊版、10分冊版のいずれも内容は同一とされています。Apple SiliconのMacでアセンブリを書く場合、Appleはx18レジスタをプラットフォームが予約しているため使わないことなどを公式に案内しています。
          </p>
        </section>

        <section id="exam" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本情報技術者試験でのアセンブラの扱い（旧CASL IIと現行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAの基本情報技術者試験では、2019年当時の資料で、午後の試験に出題するプログラム言語を「C，Java，Python，アセンブラ言語（CASLⅡ）の4言語」（このほかに表計算ソフト）としていました。CASL IIは、1語16ビット、主記憶65,536語、汎用レジスタGR0〜GR7の8個を持つ仮想のコンピュータCOMET II向けのアセンブラ言語として、IPAが仕様を定めていたものです。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IPAは2022年4月25日に、2023年4月からの試験の変更内容を公表し、科目B試験について「個別プログラム言語（C、Java、Python、アセンブラ言語、表計算ソフト）による出題は、普遍的・本質的なプログラミング的思考力を問う擬似言語による出題に統一します」としました。現行の試験要綱Ver.5.6でも、基本情報技術者試験の科目Bの出題範囲の注記に「プログラム言語について，基本情報技術者試験では擬似言語を扱う」と記載されています。また、現行の「試験で使用する情報技術に関する用語・プログラム言語など」Ver.5.1には、擬似言語の記述形式は掲載されていますが、アセンブラ言語の仕様は掲載されていません（当サイトで確認）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">2019年当時（午後の試験）</th><th className="border border-slate-200 px-3 py-2 text-left">現行（2023年4月以降の科目A・科目B）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">アセンブラ言語で書かれたプログラムの読解</td><td className="border border-slate-200 px-3 py-2">CASL IIによる出題あり（選択問題）</td><td className="border border-slate-200 px-3 py-2">科目Bは擬似言語に統一され、出題なし</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機械語・アセンブラの知識</td><td className="border border-slate-200 px-3 py-2">午前の試験の出題範囲</td><td className="border border-slate-200 px-3 py-2">科目Aの出題範囲（シラバスVer.9.2「命令とアドレッシング」に、機械語命令の種類と、バイナリ表現とアセンブラの記号表現との対応）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">言語処理ツールとしてのアセンブラ</td><td className="border border-slate-200 px-3 py-2">午前の試験の出題範囲</td><td className="border border-slate-200 px-3 py-2">科目Aの出題範囲（シラバスVer.9.2の用語例にアセンブラ）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">試験時間・出題数（後半の試験）</td><td className="border border-slate-200 px-3 py-2">午後150分・11問出題中5問解答</td><td className="border border-slate-200 px-3 py-2">科目B 100分・20問（全問必須）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA 用語・プログラム言語など Ver.4.2（2019年）、IPA 2022年4月25日公表資料、試験要綱Ver.5.6、基本情報技術者試験シラバスVer.9.2。当サイト整理。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            上位の応用情報技術者試験のシラバスVer.7.2では、機械語演算のバイナリ表現、アセンブラの記号表現との対応に加えて「相互の変換を行う方法」を理解することが出題範囲とされています。試験の概要は<Link href="/cert/basic-info/" className="text-blue-600 hover:underline">基本情報技術者試験</Link>と<Link href="/cert/applied-info/" className="text-blue-600 hover:underline">応用情報技術者試験</Link>のページでご説明しています。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">アセンブリ言語の利用率と人気指標</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            アセンブリ言語がどの程度使われているかについて、世界の開発者を対象とした調査と、検索エンジンの情報をもとにした指標の公表値を確認しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">指標</th><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-left">Assemblyの値</th><th className="border border-slate-200 px-3 py-2 text-left">順位</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">Stack Overflow Developer Survey 2025</td><td className="border border-slate-200 px-3 py-2">全回答者</td><td className="border border-slate-200 px-3 py-2">7.1％（2,243人）</td><td className="border border-slate-200 px-3 py-2">42言語中17位</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Stack Overflow Developer Survey 2025</td><td className="border border-slate-200 px-3 py-2">プロの開発者</td><td className="border border-slate-200 px-3 py-2">5.7％</td><td className="border border-slate-200 px-3 py-2">42言語中19位</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Stack Overflow Developer Survey 2025</td><td className="border border-slate-200 px-3 py-2">プログラミングを学習中の人</td><td className="border border-slate-200 px-3 py-2">19.4％</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">TIOBE Index 2026年12月</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">0.89％（前年同月比−0.14ポイント）</td><td className="border border-slate-200 px-3 py-2">19位（2025年12月も19位）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Stack Overflow「2025 Developer Survey」Technology（過去1年に開発で使った言語・複数回答）、TIOBE Software「TIOBE Index for December 2026」。順位は公表された一覧での並び順を当サイトが数えたものです（Stack Overflowの学習中の人の順位は数えていません）。TIOBE Indexは、世界の熟練エンジニア・講座・関連ベンダーの数をもとに、GoogleやWikipediaなど20を超えるサイトを使って算出される人気の指標で、TIOBE自身が、最も優れた言語や最も多くのコードが書かれた言語を示すものではないと説明しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflowの調査では、全回答者のうちアセンブリ言語で過去1年に開発した人は7.1％で、プロの開発者（5.7％）よりも学習中の人（19.4％）で高い割合でした。大学や学習の場でコンピュータの仕組みを学ぶ際にアセンブリ言語に触れることが、この差に表れていると考えられますが、調査の公表資料には理由は示されていません（目安としてご覧ください）。いずれも世界の開発者を対象とした指標で、日本の求人数とは一致しません。主な言語全体の比較は<Link href="/knowledge/popular-languages/" className="text-blue-600 hover:underline">人気のプログラミング言語</Link>をご覧ください。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">組込み・セキュリティでの使われ方と転職での位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            アセンブリ言語は、アプリケーション全体を書く言語としてではなく、ハードウェアに近い処理や、機械語を読む必要がある業務で使われます。IPAの高度試験のシラバスには、次のような関連する知識・技能が記載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">分野</th><th className="border border-slate-200 px-3 py-2 text-left">アセンブリ言語・機械語が関わる場面の例</th><th className="border border-slate-200 px-3 py-2 text-left">IPAのシラバスの関連する記載</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">組込み開発</td><td className="border border-slate-200 px-3 py-2">起動処理や割り込み処理、性能が厳しい処理の確認、コンパイラの出力の確認</td><td className="border border-slate-200 px-3 py-2">エンベデッドシステムスペシャリスト試験Ver.5.1「製品戦略の策定」で、リバースエンジニアリングに関する知識、技術分析と知的財産処理を分離する“クリーンルーム設計”に関する知識</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ</td><td className="border border-slate-200 px-3 py-2">マルウェアの解析、脆弱性の調査、インシデント対応での不審なプログラムの調査</td><td className="border border-slate-200 px-3 py-2">情報処理安全確保支援士試験Ver.2.1「情報セキュリティインシデントへの対応」で、マルウェア解析の手順、マルウェアが解析を回避する仕組み、マルウェア検体の安全な取扱いに関する知識</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">性能改善・コンパイラ</td><td className="border border-slate-200 px-3 py-2">最適化の結果の確認、ボトルネックの調査</td><td className="border border-slate-200 px-3 py-2">（応用情報技術者試験Ver.7.2で、機械語とアセンブラの記号表現の相互の変換を行う方法）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：IPA エンベデッドシステムスペシャリスト試験シラバスVer.5.1、情報処理安全確保支援士試験シラバスVer.2.1、応用情報技術者試験シラバスVer.7.2。「場面の例」は当サイトの例示です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職の場面では、アセンブリ言語は単独の応募条件としてよりも、C・C++による組込み開発やセキュリティの解析業務の経験を補う知識として扱われることが多いと考えられます（目安）。職務経歴書では「アセンブリが書ける」とだけ書くよりも、対象のCPU（ARM Cortex-Mなど）、使ったツール（GNU as、objdump、デバッガなど）、目的（起動処理の修正、性能調査、解析）を具体的に示すと、経験の範囲が伝わりやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            解析の業務では、対象のソフトウェアの利用規約や契約、法令上の制約を確認し、許可された範囲で行うことが前提になります。組込み分野の仕事内容は<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link>、セキュリティ分野の学習と資格は<Link href="/knowledge/white-hacker/" className="text-blue-600 hover:underline">ホワイトハッカーとは</Link>、関連する資格は<Link href="/cert/embedded-systems/" className="text-blue-600 hover:underline">エンベデッドシステムスペシャリスト試験</Link>と<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士試験</Link>でご説明しています。職種としての位置づけは<Link href="/knowledge/programmer/" className="text-blue-600 hover:underline">プログラマーとは</Link>も参考になります。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月20日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>IPA「基本情報技術者試験（レベル2）」シラバス（Ver.9.2）（プログラム言語の変遷と分類、命令とアドレッシング、言語処理ツールの種類と特徴）：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kpe-att/syllabus_fe_ver9_2.pdf</a></li>
            <li>IPA「応用情報技術者試験（レベル3）」シラバス（Ver.7.2）：<a href="https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kq5-att/syllabus_ap_ver7_2.pdf</a></li>
            <li>IPA「情報処理技術者試験における出題範囲・シラバス等の変更内容の公表について（基本情報技術者試験、情報セキュリティマネジメント試験の通年試験化）」2022年4月25日公開・2023年2月6日最終更新：<a href="https://www.ipa.go.jp/shiken/syllabus/henkou/2022/20220425.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/henkou/2022/20220425.html</a></li>
            <li>IPA「試験要綱」Ver.5.6（改訂履歴 Ver.5.0）：<a href="https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf</a></li>
            <li>IPA「試験で使用する情報技術に関する用語・プログラム言語など」Ver.5.1：<a href="https://www.ipa.go.jp/shiken/syllabus/doe3um0000002djj-att/shiken_yougo_ver5_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/doe3um0000002djj-att/shiken_yougo_ver5_1.pdf</a></li>
            <li>IPA「試験で使用する情報技術に関する用語・プログラム言語など」Ver.4.2（別紙1 アセンブラ言語の仕様。Internet Archive の2019年9月19日保存版）：<a href="https://web.archive.org/web/20190919044311/https://www.jitec.ipa.go.jp/1_13download/shiken_yougo_ver4_2.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://web.archive.org/web/20190919044311/https://www.jitec.ipa.go.jp/1_13download/shiken_yougo_ver4_2.pdf</a></li>
            <li>IPA「エンベデッドシステムスペシャリスト試験（レベル4）」シラバス（Ver.5.1）（1-7 製品戦略の策定）：<a href="https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014cn-att/syllabus_es_ver5_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014cn-att/syllabus_es_ver5_1.pdf</a></li>
            <li>IPA「情報処理安全確保支援士試験（レベル4）」シラバス（Ver.2.1）（4-3 情報セキュリティインシデントへの対応）：<a href="https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014ir-att/syllabus_sc_ver2_1.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.ipa.go.jp/shiken/syllabus/nq6ept00000014ir-att/syllabus_sc_ver2_1.pdf</a></li>
            <li>Intel「Intel 64 and IA-32 Architectures Software Developer Manuals」（2026年12月17日更新、各巻 version 093）：<a href="https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html</a></li>
            <li>Intel「Intel 64 and IA-32 Architectures Software Developer's Manual Volume 1: Basic Architecture」Order Number 253665-093US（3.4.1.1 General-Purpose Registers in 64-Bit Mode）：<a href="https://cdrdv2.intel.com/v1/dl/getContent/671436" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cdrdv2.intel.com/v1/dl/getContent/671436</a></li>
            <li>Arm「Learn the architecture - A64 Instruction Set Architecture Guide」Instruction sets in the Arm architecture：<a href="https://developer.arm.com/documentation/102374/latest/Instruction-sets-in-the-Arm-architecture" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.arm.com/documentation/102374/latest/Instruction-sets-in-the-Arm-architecture</a></li>
            <li>Arm「Learn the architecture - A64 Instruction Set Architecture Guide」Registers in AArch64 - general-purpose registers：<a href="https://developer.arm.com/documentation/102374/latest/Registers-in-AArch64---general-purpose-registers" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.arm.com/documentation/102374/latest/Registers-in-AArch64---general-purpose-registers</a></li>
            <li>Arm「Learn the architecture - A64 Instruction Set Architecture Guide」Instruction set resources：<a href="https://developer.arm.com/documentation/102374/latest/Instruction-set-resources" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.arm.com/documentation/102374/latest/Instruction-set-resources</a></li>
            <li>RISC-V International「The RISC-V Instruction Set Manual Volume I: Unprivileged Architecture」ISA 20260120版 RV32I Base Integer Instruction Set：<a href="https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html</a></li>
            <li>RISC-V International「The RISC-V Instruction Set Manual Volume I」ISA 20260120版 RV64I Base Integer Instruction Set：<a href="https://docs.riscv.org/reference/isa/v20260120/unpriv/rv64.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.riscv.org/reference/isa/v20260120/unpriv/rv64.html</a></li>
            <li>RISC-V International「The RISC-V Instruction Set Manual Volume I」ISA 20260120版 "C" Extension for Compressed Instructions：<a href="https://docs.riscv.org/reference/isa/v20260120/unpriv/c-st-ext.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.riscv.org/reference/isa/v20260120/unpriv/c-st-ext.html</a></li>
            <li>GNU Binutils「Using as」（GNU assembler version 2.47 の利用者ガイド）：<a href="https://sourceware.org/binutils/docs/as/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sourceware.org/binutils/docs/as/</a></li>
            <li>GNU Binutils「Using as」1.2 The GNU Assembler：<a href="https://sourceware.org/binutils/docs/as/GNU-Assembler.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sourceware.org/binutils/docs/as/GNU-Assembler.html</a></li>
            <li>GNU Binutils「Using as」i386-Variations（AT&T Syntax versus Intel Syntax）：<a href="https://sourceware.org/binutils/docs/as/i386_002dVariations.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://sourceware.org/binutils/docs/as/i386_002dVariations.html</a></li>
            <li>LLVM Project「clang - the Clang C, C++, and Objective-C compiler」（Stage Selection Options、Code Generation Options）：<a href="https://clang.llvm.org/docs/CommandGuide/clang.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://clang.llvm.org/docs/CommandGuide/clang.html</a></li>
            <li>LLVM Project「llvm-mc - LLVM Machine Code Playground」：<a href="https://llvm.org/docs/CommandGuide/llvm-mc.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://llvm.org/docs/CommandGuide/llvm-mc.html</a></li>
            <li>Apple Developer「Writing ARM64 code for Apple platforms」：<a href="https://developer.apple.com/documentation/xcode/writing-arm64-code-for-apple-platforms" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://developer.apple.com/documentation/xcode/writing-arm64-code-for-apple-platforms</a></li>
            <li>Stack Overflow「2025 Developer Survey」Technology（Programming, scripting, and markup languages）：<a href="https://survey.stackoverflow.co/2025/technology" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://survey.stackoverflow.co/2025/technology</a></li>
            <li>TIOBE Software「TIOBE Index for December 2026」：<a href="https://www.tiobe.com/tiobe-index/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tiobe.com/tiobe-index/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "C言語とは", href: "/knowledge/c-language/" },
              { name: "組み込みエンジニアの仕事内容", href: "/knowledge/embedded-engineer/" },
              { name: "ホワイトハッカーとは", href: "/knowledge/white-hacker/" },
              { name: "UNIXの歴史", href: "/knowledge/unix-history/" },
              { name: "プログラマーとは", href: "/knowledge/programmer/" },
              { name: "基本情報技術者試験", href: "/cert/basic-info/" },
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
