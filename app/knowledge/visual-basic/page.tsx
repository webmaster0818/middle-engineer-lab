import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Visual Basicとは｜VB6・VB.NET・VBA・VBScriptの違いと現状を公式資料で整理【2026年】";
const DESCRIPTION =
  "Visual Basicとは何かを、VB6・VB.NET・VBA・VBScriptの4系統に分けてご説明します。Microsoftの公式資料から系統ごとの最新版とサポート状況を当サイトで集計し、.NET各版のSDKに含まれるVisual Basicのバージョンも一覧にしました。";
const URL = "/knowledge/visual-basic/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "lineage", label: "Visual Basicの4つの系統（当サイト集計の早見表）" },
  { id: "vbnet", label: "現行のVisual Basic（VB.NET）のバージョンと開発方針" },
  { id: "dotnet", label: ".NET各版のSDKに含まれるVisual Basicのバージョン（当サイト集計）" },
  { id: "vb6", label: "VB6（Visual Basic 6.0）のサポート状況" },
  { id: "vba", label: "VBA（Visual Basic for Applications）の現状" },
  { id: "vbscript", label: "VBScriptの段階的な廃止" },
  { id: "survey", label: "公開調査での位置（Stack Overflow・TIOBE）" },
  { id: "career", label: "転職・キャリアとの関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

const lineage = [
  {
    name: "VB6以前（Visual Basic 6.0 まで）",
    what: "Windows向けアプリケーションを作る旧来のVisual Basic。開発環境（IDE）とランタイムで構成",
    latest: "Visual Basic 6.0",
    status: "IDEは2008年4月8日にサポート終了。ランタイムは、サポート対象のWindowsのサポート期間中、重大な不具合とセキュリティ問題に限って対応",
  },
  {
    name: "Visual Basic（VB.NET）",
    what: ".NETの上で動く現行のVisual Basic。2002年のVisual Studio .NET 2002が最初のリリース",
    latest: "Visual Basic 17.13（Visual Studio 2026）",
    status: "現行の言語として提供中。新しい構文は原則として追加せず、安定性を重視する方針",
  },
  {
    name: "VBA（Visual Basic for Applications）",
    what: "Officeアプリケーションを拡張・自動化するための言語。Officeの一部として提供",
    latest: "Officeに同梱（言語単体のバージョン表記は本記事の確認範囲外）",
    status: "Officeのサポートポリシーに従う。インターネットから取得したファイルのマクロは、2022年から既定でブロック",
  },
  {
    name: "VBScript",
    what: "Windowsに含まれるスクリプト言語。VB6とは無関係とMicrosoftが説明",
    latest: "Windowsに同梱（Windows 11 バージョン24H2からはオンデマンド機能）",
    status: "2023年10月に非推奨と発表。2027年ごろに既定で無効化、その後のWindowsで削除予定",
  },
];

const dotnetVb = [
  { v: ".NET 11", type: "STS", eol: "2028-11-14", phase: "サポート中", sdk: "11.0.100", vb: "17.13", cs: "15.0" },
  { v: ".NET 10", type: "LTS", eol: "2028-11-14", phase: "サポート中", sdk: "10.0.100", vb: "17.13", cs: "14.0" },
  { v: ".NET 9", type: "STS", eol: "2026-11-10", phase: "終了", sdk: "9.0.101", vb: "16.9", cs: "13.0" },
  { v: ".NET 8", type: "LTS", eol: "2026-11-10", phase: "終了", sdk: "8.0.100", vb: "16.9", cs: "12.0" },
  { v: ".NET 7", type: "STS", eol: "2024-05-14", phase: "終了", sdk: "7.0.100", vb: "16.9", cs: "11.0" },
  { v: ".NET 6", type: "LTS", eol: "2024-11-12", phase: "終了", sdk: "6.0.100", vb: "16.9", cs: "10.0" },
  { v: ".NET 5", type: "STS", eol: "2022-05-10", phase: "終了", sdk: "5.0.100", vb: "15.9", cs: "9.0" },
];

const vbVersions = [
  { vb: "Visual Basic 17.13", vs: "Visual Studio 2026", note: "現在のバージョン。unmanaged ジェネリック制約などを認識" },
  { vb: "Visual Basic 17.0", vs: "Visual Studio 2022", note: "CallerArgumentExpressionAttribute を利用可能に" },
  { vb: "Visual Basic 16.9", vs: "Visual Studio 2019 バージョン16.9", note: "init 専用プロパティの利用（コンシューム）に対応" },
  { vb: "Visual Basic 16.0", vs: "Visual Studio 2019 バージョン16.0", note: ".NET Coreに焦点を当てた最初のバージョン" },
  { vb: "Visual Basic 15.5／15.3／15", vs: "Visual Studio 2017", note: "名前付き引数の位置の緩和、桁区切り文字など" },
  { vb: "Visual Basic 14", vs: "Visual Studio 2015", note: "" },
  { vb: "（番号表記なし）", vs: "Visual Studio 2013・2012・2010・2008・2005", note: "2012年版で Async／Await、2008年版で LINQ など" },
  { vb: "（番号表記なし）", vs: "Visual Studio .NET 2003", note: "ビットシフト演算子など" },
  { vb: "（番号表記なし）", vs: "Visual Studio .NET 2002", note: "Visual Basic .NETの最初のリリース" },
];

const soVb = [
  { lang: "Visual Basic (.Net)", all: "4.43％", allRank: "23位", allN: "1,408", pro: "4.13％", desired: "1.91％", admired: "24.5％", admiredRank: "41位" },
  { lang: "VBA", all: "4.20％", allRank: "24位", allN: "1,333", pro: "3.29％", desired: "1.60％", admired: "24.5％", admiredRank: "40位" },
  { lang: "（参考）C#", all: "27.83％", allRank: "8位", allN: "8,842", pro: "29.88％", desired: "19.41％", admired: "55.8％", admiredRank: "11位" },
];

const faqs = [
  {
    q: "Visual Basicとは何ですか？",
    a: "Microsoftが提供するプログラミング言語の名称です。現在、Microsoft Learnで「Visual Basic」として案内されているのは、.NETの上で動く言語（いわゆるVB.NET）で、2002年のVisual Studio .NET 2002が最初のリリースです。2026年12月2日時点の最新版はVisual Basic 17.13（Visual Studio 2026）です。このほかに、旧来のVisual Basic 6.0（VB6）、Officeに含まれるVBA、Windowsに含まれるVBScriptがあり、名称は似ていますが、サポートの扱いはそれぞれ異なります。",
  },
  {
    q: "VB.NETとVB6の違いは何ですか？",
    a: "VB.NETは.NETの上で動く現行の言語で、.NETのSDKとVisual Studioで開発できます。VB6は旧来の言語で、Microsoftの「Support Statement for Visual Basic 6.0 on Windows」では、開発環境（IDE）のサポートは2008年4月8日に終了したと記載されています。VB6で作られたアプリケーションのランタイムは、サポート対象のWindowsのサポート期間中、重大な不具合と重大なセキュリティ問題に限って対応されますが、同じ文書でMicrosoftは他の技術への移行を強く推奨しています。",
  },
  {
    q: "Visual Basicは今後も使えますか？",
    a: "Microsoftは2023年2月に公表した「Visual Basic language strategy」で、Visual Basicを安定した設計の言語として維持し、.NETのコアライブラリでサポートする一方、新しい構文は原則として追加せず、新しいワークロードには拡張しないと説明しています。当サイトの集計では、2026年11月10日に公開された.NET 11のSDKにもVisual Basic 17.13が含まれており、.NET 10と.NET 11のサポート終了日は2028年11月14日と公表されています。それ以降の予定は、2026年12月2日時点では公表されていません。",
  },
  {
    q: "VBAはVisual Basicと同じものですか？",
    a: "別の技術です。Microsoftの「Support Statement for Visual Basic 6.0 on Windows」では、VBAは他のアプリケーション（主にOffice）の中で自動化やマクロに使われる「distinct technology（別個の技術）」で、Officeの一部として提供されるため、サポートはOfficeのサポートポリシーに従うと説明されています。Microsoft LearnのOffice VBAリファレンスも、2026年12月2日時点で公開されています。",
  },
  {
    q: "VBScriptはいつ使えなくなりますか？",
    a: "Microsoftは2023年10月にVBScriptを非推奨と発表し、2024年5月のWindows IT Pro Blogで3段階の予定を示しています。第1段階ではWindows 11 バージョン24H2でオンデマンド機能として既定で有効、第2段階では2027年ごろに既定で無効化、第3段階では将来のWindowsからVBScriptのDLLが削除されます。第3段階の具体的な時期は、2026年12月2日時点のこの記事には記載されていません。",
  },
];

export default function VisualBasicKnowledgePage() {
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
          { name: "Visual Basicとは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Visual Basicとは｜VB6・VB.NET・VBA・VBScriptの違いと現状を公式資料で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月2日 | 公式資料の確認日: 2026年12月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Visual Basicとは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Visual Basicは、Microsoftが提供するプログラミング言語の名称です。現在「Visual Basic」として提供されているのは.NETの上で動く言語（VB.NET）で、最新版はVisual Basic 17.13です。名称が似たVB6・VBA・VBScriptは別の系統で、サポートの扱いがそれぞれ異なります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・VB.NET：提供中。Microsoftは2023年に「新しい構文は原則として追加しない」安定重視の方針を公表しています</li>
              <li>・VB6：開発環境のサポートは2008年4月8日に終了。ランタイムはWindowsのサポート期間中、限定的に対応されます</li>
              <li>・VBA：Officeの一部として提供が続いています。インターネットから取得したファイルのマクロは2022年から既定でブロックされます</li>
              <li>・VBScript：2023年10月に非推奨となり、2027年ごろに既定で無効化される予定です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「Visual Basic」という名称は、時期や製品によって指す対象が異なります。求人票に「VB」「VB.NET」「VBA」と書かれている場合も、求められる知識や扱うシステムの状況は同じではありません。本記事では、Microsoft Learn、.NET Blog、Windows IT Pro Blog、.NETのリリース情報（releases-index.json と各版の releases.json）など、Microsoftの公式資料だけを当サイトで取得し、系統ごとの違いと現状を整理しました。あわせて、公開調査（Stack Overflow Developer Survey 2025・TIOBE指数）での位置もご紹介します。
        </p>

        <DataNote
          surveyedAt="2026年12月2日"
          sources={[
            "Microsoft Learn「What's new for Visual Basic」「Visual Basic language strategy」",
            "Microsoft Learn「Support Statement for Visual Basic 6.0 on Windows」",
            ".NET releases-index.json・各版の releases.json",
            "Windows IT Pro Blog「VBScript deprecation: Timelines and next steps」",
            "Microsoft Learn「Office VBA Reference」「Macros from the internet are blocked by default in Office」",
            "Stack Overflow Developer Survey 2025・TIOBE Index",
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

        <section id="lineage" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Visual Basicの4つの系統（当サイト集計の早見表）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、Microsoftの公式資料に記載された内容をもとに、「Visual Basic」の名称を含む技術を次の4つに分けて整理しました。系統の分け方は当サイトによるものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>系統</th>
                  <th className={th}>概要</th>
                  <th className={th}>最新版・提供形態</th>
                  <th className={th}>2026年12月2日時点の状態</th>
                </tr>
              </thead>
              <tbody>
                {lineage.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.what}</td>
                    <td className={td}>{r.latest}</td>
                    <td className={td}>{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Microsoft Learn「What's new for Visual Basic」「Visual Basic language strategy」「Support Statement for Visual Basic 6.0 on Windows」「Macros from the internet are blocked by default in Office」、Windows IT Pro Blog「VBScript deprecation: Timelines and next steps」（いずれも2026年12月2日確認）を当サイトで整理。VB1〜VB5の各バージョンのリリース時期は、本記事で確認したMicrosoftの公式資料に記載がなかったため掲載していません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Microsoftの「Support Statement for Visual Basic 6.0 on Windows」では、系統どうしの関係について次のように説明されています。VBAは「a distinct technology commonly used for application automation and macros inside of other applications」（主に他のアプリケーションの中で自動化やマクロに使われる別個の技術）で、Officeの一部として提供されるため、サポートはOfficeのサポートポリシーに従います。VBScriptについては「VBScript is unrelated to Visual Basic 6.0 and this support statement」（VBScriptはVisual Basic 6.0およびこのサポート声明とは無関係）と記載されています。名称は共通していても、サポートを判断する際には系統ごとに別の資料を確認する必要があります。
          </p>
        </section>

        <section id="vbnet" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">現行のVisual Basic（VB.NET）のバージョンと開発方針</h2>
          <h3 className="font-bold text-slate-800 mt-4 mb-2">バージョンと対応するVisual Studio</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Learnの「What's new for Visual Basic」（Visual Basicの新機能）には、バージョンと対応するVisual Studioが次のように掲載されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>Visual Basicのバージョン</th>
                  <th className={th}>Visual Studio</th>
                  <th className={th}>主な追加内容（Microsoft Learnの記載の要約）</th>
                </tr>
              </thead>
              <tbody>
                {vbVersions.map((r, i) => (
                  <tr key={i}>
                    <td className={td}>{r.vb}</td>
                    <td className={td}>{r.vs}</td>
                    <td className={td}>{r.note || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Microsoft Learn「What's new for Visual Basic」（英語版・日本語版、2026年12月2日確認）を当サイトで翻訳・整理。「（番号表記なし）」は、同ページの見出しに「Visual Basic / Visual Studio 2013」のようにバージョン番号が書かれていない行です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            Visual Basic 16.9以降の追加内容は、init専用プロパティの「利用」や属性の認識など、C#や.NETランタイムで導入された機能を使えるようにする範囲にとどまっています。これは次にご説明する開発方針と整合しています。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">Microsoftが公表している開発方針</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            .NETチームは、2020年3月11日の .NET Blog「Visual Basic support planned for .NET 5.0」で、.NET 5からVisual BasicでClass Library、Console、Windows Forms、WPF、Worker Service、ASP.NET Core Web APIの各アプリケーションの種類に対応すると発表しました。同じ記事では、言語としての方針を次のように述べています。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-sm text-slate-600 leading-7 mb-4">
            「Going forward, we do not plan to evolve Visual Basic as a language. This supports language stability and maintains compatibility between the .NET Core and .NET Framework versions of Visual Basic.」
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイト訳：今後、Visual Basicを言語として進化させる予定はありません。これにより言語の安定性を支え、.NET Core版と.NET Framework版のVisual Basicの互換性を維持します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            その後、2023年2月6日の .NET Blog「Update to the .NET language strategy」で各言語の戦略が更新され、Microsoft Learnに「Visual Basic language strategy」が公開されました。同ページの中心となる記述は次のとおりです。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-sm text-slate-600 leading-7 mb-4">
            「Visual Basic will remain a straightforward and approachable language with a stable design. ... When C# or the .NET Runtime introduce new features that would require language support, Visual Basic will generally adopt a consumption-only approach and avoid new syntax. Visual Basic won&apos;t be extended to new workloads.」
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイト訳：Visual Basicは、安定した設計を持つ、わかりやすく取り組みやすい言語であり続けます。（中略）C#や.NETランタイムが言語側の対応を必要とする新機能を導入する場合、Visual Basicは原則として「利用のみ（consumption-only）」の方針をとり、新しい構文は追加しません。Visual Basicは新しいワークロードには拡張されません。
          </p>
          <p className="text-slate-600 leading-relaxed">
            同ページでは、「利用のみ」とは、Visual Basicのコードから新しい.NETの機能で作られたAPIや型を使うことはできるが、それらの機能を使う型を定義するための構文は追加しない、という意味だと説明されています。また、Visual StudioでのVisual Basicの開発体験（アナライザー、コード修正機能など）と、C#との相互運用、特にWindows Formsやライブラリといった主要な用途への投資は続けるとしています。なお、日本語版のページは機械翻訳のため「consumption-only」が「従量課金のみ」と訳されており、本記事では英語版をもとに当サイトで訳しています。
          </p>
        </section>

        <section id="dotnet" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">.NET各版のSDKに含まれるVisual Basicのバージョン（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、Microsoftが公開している .NET の releases-index.json と、.NET 5〜.NET 11の各版の releases.json（いずれも2026年12月2日取得）から、各版の最初のリリース（x.0.0）に含まれるSDKの「vb-version」と「csharp-version」の値を取り出し、サポート終了日と並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>.NETの版</th>
                  <th className={th}>種類</th>
                  <th className={th}>サポート終了日</th>
                  <th className={th}>2026年12月2日時点</th>
                  <th className={th}>x.0.0のSDK</th>
                  <th className={th}>Visual Basic</th>
                  <th className={th}>（参考）C#</th>
                </tr>
              </thead>
              <tbody>
                {dotnetVb.map((r) => (
                  <tr key={r.v}>
                    <td className={td}>{r.v}</td>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.eol}</td>
                    <td className={td}>{r.phase}</td>
                    <td className={td}>{r.sdk}</td>
                    <td className={td}>{r.vb}</td>
                    <td className={td}>{r.cs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：.NET releases-index.json（release-type・eol-date・support-phase）と .NET 5〜11の各版の releases.json（x.0.0 の sdk の vb-version・csharp-version）を2026年12月2日に取得し、当サイトで集計。.NET 9 の x.0.0 には SDK 9.0.101 が記録されていたため、その値を掲載しています。値はリリース情報のメタデータに記録されたもので、Microsoft Learnの「What's new for Visual Basic」に掲載されているVisual Basic 17.0は、上記の x.0.0 のSDKの値としては現れませんでした。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">集計から確認できること</h3>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5">
            <li>.NET 5〜.NET 11の7つの版で、C#のバージョンは版ごとに9.0から15.0まで毎回上がっていますが、Visual Basicの値は15.9、16.9、17.13の3種類でした。.NET 6〜9の4つの版は、いずれもVisual Basic 16.9です。</li>
            <li>Visual Basic 17.13は、.NET 9の更新版（9.0.2、SDK 9.0.200、2025年2月11日）で初めて記録され、.NET 10と、2026年11月10日に公開された.NET 11の最初のSDK（11.0.100）にも含まれています。最新の.NETでもVisual Basicのコンパイラは提供が続いています。</li>
            <li>2026年12月2日時点でサポート中の.NETは.NET 10（LTS）と.NET 11（STS）の2つで、どちらもサポート終了日は2028年11月14日です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            言語のバージョンがほとんど変わらないことは、先にご説明した「新しい構文は原則として追加しない」という方針と一致しています。一方で、Visual Basicで作られたアプリケーションを動かす.NET自体には版ごとのサポート期限があるため、VB.NETのシステムを保守する場合も、.NETの版の移行作業は定期的に発生します。.NETの版ごとのサポート期間の詳しい集計は、<Link href="/knowledge/csharp/" className="text-blue-600 hover:underline">C#の将来性</Link>の記事でご説明しています。
          </p>
          <p className="text-xs text-slate-500 mt-2">
            本記事の作成にあたり、当サイトの作業環境には .NET SDK（dotnet コマンド）が入っていなかったため、コンパイラでの動作確認は行っていません。
          </p>
        </section>

        <section id="vb6" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">VB6（Visual Basic 6.0）のサポート状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Learnの「Support Statement for Visual Basic 6.0 on Windows」では、VB6を開発環境（IDE）、ランタイム、ランタイム拡張ファイルの3つに分けてサポートの範囲を定めています。IDEについては次のとおり記載されています。
          </p>
          <blockquote className="border-l-4 border-slate-300 pl-4 text-sm text-slate-600 leading-7 mb-4">
            「The Visual Basic 6.0 IDE and Visual Studio 6.0 IDE are no longer supported as of April 8, 2008. Because there is no supported method to create or maintain Visual Basic 6 applications, Microsoft strongly recommends that you replace your applications with modern technology.」
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイト訳：Visual Basic 6.0のIDEとVisual Studio 6.0のIDEは、2008年4月8日をもってサポートが終了しています。Visual Basic 6のアプリケーションを作成・保守するためのサポートされた方法がないため、Microsoftはアプリケーションを最新の技術に置き換えることを強く推奨します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ランタイムについては、「The Visual Basic 6.0 runtime will be supported for the support lifetime of Windows versions」（サポート対象のWindowsのサポート期間中はサポートされる）とされていますが、対応範囲は「serious regressions and critical security issues for existing applications」（既存のアプリケーションの重大な不具合と重大なセキュリティ問題）に限られています。同ページの表では、次のWindowsでランタイムとランタイム拡張ファイルが「Supported」、IDEが「Not Supported」と記載されています。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-1 list-disc pl-5 mb-4">
            <li>Windows 11、Windows 10、Windows 8.1 SP1、Windows 7 SP1</li>
            <li>Windows Server 2025、2022、2019、2016、2012 R2、2012、2008 R2（64ビット版のみ。Server Coreは対象外）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            同ページでは、VB6のランタイムファイルは32ビットのみで、64ビット版のWindowsではWOW（32ビット互換）環境の中でのみサポートされること、IDEには64ビット版がなく、32ビット版のIDEも64ビット版のWindowsではサポートされないことも説明されています。上記のWindowsの一覧は、Windows自体のサポート期間を変えるものではないと注記されています。VB6のアプリケーションが残る職場では、現行のWindows上で動かし続けつつ、置き換えの計画を進める状況が想定されます。
          </p>
          <p className="text-xs text-slate-500 mt-2">出典：Microsoft Learn「Support Statement for Visual Basic 6.0 on Windows」（2026年12月2日確認）。</p>
        </section>

        <section id="vba" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">VBA（Visual Basic for Applications）の現状</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Learnの「Office VBA Reference」では、Office VBAを「an event-driven programming language that enables you to extend Office applications」（Officeアプリケーションを拡張できるイベント駆動型のプログラミング言語）と説明しています。同ページでは、マウス・キーボード・ダイアログボックスで行えるほぼすべての操作をVBAで自動化でき、繰り返し作業の自動化が最も一般的な用途の一つであると記載されています。このリファレンスは2026年12月2日時点でも公開されています。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">インターネットから取得したファイルのマクロは既定でブロック</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Learnの「Macros from the internet are blocked by default in Office」では、VBAマクロがマルウェアやランサムウェアの侵入に使われることが多いため、インターネットから取得したファイル（メールの添付ファイルなど）のマクロを既定でブロックするよう、Officeの既定の動作を変更したと説明されています。対象はWindows版のOfficeのAccess、Excel、PowerPoint、Project、Publisher、Visio、Wordです。Access・Excel・PowerPoint・Visio・Wordでの提供時期は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>更新チャネル</th>
                  <th className={th}>バージョン</th>
                  <th className={th}>時期</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>Current Channel (Preview)</td><td className={td}>2203</td><td className={td}>2022年4月12日に展開開始</td></tr>
                <tr><td className={td}>Current Channel</td><td className={td}>2206</td><td className={td}>2022年7月27日に展開開始</td></tr>
                <tr><td className={td}>Monthly Enterprise Channel</td><td className={td}>2208</td><td className={td}>2022年10月11日</td></tr>
                <tr><td className={td}>Semi-Annual Enterprise Channel (Preview)</td><td className={td}>2208</td><td className={td}>2022年10月11日</td></tr>
                <tr><td className={td}>Semi-Annual Enterprise Channel</td><td className={td}>2208</td><td className={td}>2023年1月10日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Microsoft Learn「Macros from the internet are blocked by default in Office」（2026年12月2日確認）。Publisherは別の表で、2023年2月14日（Current Channel バージョン2301など）とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同ページでは、信頼できるファイルのマクロを実行する方法として、ファイルのプロパティで「ブロックの解除」を選ぶ、PowerShellの Unblock-File コマンドレットを使う、ネットワーク上の場所を信頼済みサイトに指定する、などの方法が案内されています。業務でVBAのマクロを配布・運用する場合は、こうした設定を含めて社内の情報システム部門と手順を確認することが目安です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、Windows IT Pro BlogのVBScriptの廃止に関する記事では、VBAから .vbs ファイルを呼び出す場合や、VBScriptの正規表現を型ライブラリとして参照している場合は、VBScriptの廃止の第2段階以降で影響を受けると説明されています。VBAのコードでVBScriptの機能を使っている場合は、次の節の予定もあわせてご確認ください。
          </p>
        </section>

        <section id="vbscript" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">VBScriptの段階的な廃止</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft Learnの「Deprecated features for Windows client」では、VBScriptについて「VBScript is deprecated. In future releases of Windows, VBScript will be available as a feature on demand before its removal from the operating system.」（VBScriptは非推奨です。将来のWindowsでは、OSから削除される前にオンデマンド機能として提供されます）と記載され、発表時期は2023年10月とされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            その後、2024年5月22日のWindows IT Pro Blog「VBScript deprecation: Timelines and next steps」で、次の3段階の予定が示されました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>段階</th>
                  <th className={th}>時期</th>
                  <th className={th}>内容（記事の記載の要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>第1段階</td><td className={td}>Windows 11 バージョン24H2から</td><td className={td}>VBScriptはオンデマンド機能（FOD）としてプレインストールされ、既定で有効</td></tr>
                <tr><td className={td}>第2段階</td><td className={td}>2027年ごろ</td><td className={td}>VBScriptのオンデマンド機能が既定で無効になる。使い続ける場合は「オプション機能」から有効にする必要がある</td></tr>
                <tr><td className={td}>第3段階</td><td className={td}>記事に具体的な時期の記載なし</td><td className={td}>将来のWindowsからVBScriptが削除され、VBScriptのDLLがすべて取り除かれる。VBScriptに依存するプロジェクトは動作しなくなる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Windows IT Pro Blog「VBScript deprecation: Timelines and next steps」（2024年5月22日公開・2024年6月13日更新、2026年12月2日確認）、Microsoft Learn「Deprecated features for Windows client」（2026年12月2日確認）を当サイトで翻訳・整理。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            同記事では、移行先としてWebページはJavaScript、タスクの自動化はPowerShellが挙げられています。社内の運用スクリプトに .vbs ファイルが残っている場合は、第2段階（2027年ごろ）までに洗い出しと移行を進めることが、Microsoftの示す予定に沿った対応の目安です。
          </p>
        </section>

        <section id="survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公開調査での位置（Stack Overflow・TIOBE）</h2>
          <h3 className="font-bold text-slate-800 mt-4 mb-2">Stack Overflow Developer Survey 2025</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Stack Overflow Developer Survey 2025の「Programming, scripting, and markup languages」の結果には、「Visual Basic (.Net)」と「VBA」が別々の項目として掲載されています。当サイトで公開ページのデータから値を取り出し、42の言語の中での順位を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>言語</th>
                  <th className={th}>利用率（全回答者）</th>
                  <th className={th}>回答数</th>
                  <th className={th}>利用率（プロの開発者）</th>
                  <th className={th}>Desired</th>
                  <th className={th}>Admired</th>
                </tr>
              </thead>
              <tbody>
                {soVb.map((r) => (
                  <tr key={r.lang}>
                    <td className={td}>{r.lang}</td>
                    <td className={td}>{r.all}（{r.allRank}）</td>
                    <td className={td}>{r.allN}人</td>
                    <td className={td}>{r.pro}</td>
                    <td className={td}>{r.desired}</td>
                    <td className={td}>{r.admired}（{r.admiredRank}）</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：Stack Overflow Developer Survey 2025「Technology」（2026年12月2日取得・当サイト集計）。全回答者の利用率の母数は31,771人（C#の回答数8,842と利用率0.2783から当サイトで逆算）です。順位はHTML/CSSなどのマークアップ言語を含む42項目の中での順位で、当サイトが算出しました。Desiredは「その言語を使いたい」と答えた回答者の割合、Admiredは「過去1年に使い、今後も使い続けたい」と答えた利用者の割合です（Stack Overflowの説明による）。Admiredの公表値はVisual Basic (.Net)が0.245、VBAが0.2453です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            全回答者のうち、Visual Basic (.Net)を使っていると答えた人は4.43％、VBAは4.20％でした。Admired（使い続けたい割合）はどちらも約24.5％で、42項目の中ではVBAが40位、Visual Basic (.Net)が41位と、下から2番目と3番目でした。調査は世界の開発者を対象とした任意回答で、日本の求人の状況を表すものではありません。
          </p>

          <h3 className="font-bold text-slate-800 mt-8 mb-2">TIOBE指数（2026年11月）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            TIOBE指数の2026年11月版では、「Visual Basic」は9位（前年同月は7位）、レーティングは1.88％（前年同月比−1.43ポイント）でした。TIOBEは同月の解説で「Visual Basic has also lost two places, making room for R and SQL in the Top 10」（Visual Basicも順位を2つ下げ、RとSQLが上位10位に入った）と説明しています。21位以下では、VBScriptが21位（0.71％）、Classic Visual Basicが22位（0.69％）に掲載されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            TIOBEは、2010年までは「(Visual) Basic」としてBasicのすべての方言をまとめて扱い、その後、Visual Basic .NET、Classic Visual Basicなどの方言に分けたと説明しています。現在の「Visual Basic」はVisual Basic .NETを指し、VB6以前は「Classic Visual Basic」として別に集計されています。各年12か月の平均順位では、「Visual Basic」は2016年が13位、2021年が6位、2026年が7位と掲載されています。
          </p>
          <p className="text-xs text-slate-500 mt-2">
            出典：TIOBE Index（2026年11月版・2026年12月2日確認）。TIOBE指数は検索エンジンなどの検索結果をもとに算出される指標で、TIOBE自身が「最良の言語や、最も多くのコードが書かれた言語を示すものではない」と説明しています。ほかの言語と並べた順位は<Link href="/knowledge/popular-languages/" className="text-blue-600 hover:underline">プログラミング言語の人気ランキング</Link>でご説明しています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・キャリアとの関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、Visual Basicの経験をキャリアの説明に使う場合、どの系統の経験かを明確にすることをおすすめしています。たとえば次のように、系統によって説明しやすい内容が異なります。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>VB.NET：使っていた.NETの版（.NET Frameworkか.NET 5以降か）と、Windows Formsなどのアプリケーションの種類。.NETの版の移行を担当した経験は、サポート期限のある環境での保守経験として説明できます。</li>
            <li>VB6：IDEのサポートが2008年に終了しているため、新規開発よりも、既存システムの保守や他の技術への置き換えの経験として説明するのが実態に沿っています。</li>
            <li>VBA：Officeの業務の自動化の経験。マクロの既定ブロック（2022年〜）に対応した配布・運用の経験は、社内の情報システム部門の業務と重なります。</li>
            <li>VBScript：2027年ごろの既定無効化に向けて、PowerShellなどへの移行を担当した経験は、運用改善の実績として説明できます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            VB.NETから.NETの中心言語であるC#へ広げる場合は<Link href="/knowledge/csharp/" className="text-blue-600 hover:underline">C#の将来性</Link>と<Link href="/skill/csharp/" className="text-blue-600 hover:underline">C#/.NETエンジニア転職ガイド</Link>、VBAやVBScriptによる業務の自動化から広げる場合は<Link href="/knowledge/rpa/" className="text-blue-600 hover:underline">RPAとは</Link>、社内システムの保守・移行の経験を活かす職種は<Link href="/knowledge/shanai-se/" className="text-blue-600 hover:underline">社内SEとは</Link>でご説明しています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            {[
              { name: "Microsoft Learn「What's new for Visual Basic」", href: "https://learn.microsoft.com/en-us/dotnet/visual-basic/whats-new/" },
              { name: "Microsoft Learn「Visual Basic の新機能」", href: "https://learn.microsoft.com/ja-jp/dotnet/visual-basic/whats-new/" },
              { name: "Microsoft Learn「Visual Basic language strategy」", href: "https://learn.microsoft.com/en-us/dotnet/visual-basic/getting-started/strategy" },
              { name: ".NET Blog「Visual Basic support planned for .NET 5.0」（2020年3月11日）", href: "https://devblogs.microsoft.com/vbteam/visual-basic-support-planned-for-net-5-0/" },
              { name: ".NET Blog「Update to the .NET language strategy」（2023年2月6日）", href: "https://devblogs.microsoft.com/dotnet/update-to-the-dotnet-language-strategy/" },
              { name: ".NET releases-index.json", href: "https://dotnetcli.blob.core.windows.net/dotnet/release-metadata/releases-index.json" },
              { name: ".NET 11 releases.json（各版も同じ形式のURL）", href: "https://builds.dotnet.microsoft.com/dotnet/release-metadata/11.0/releases.json" },
              { name: "Microsoft Learn「Support Statement for Visual Basic 6.0 on Windows」", href: "https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-basic-6/visual-basic-6-support-policy" },
              { name: "Microsoft Learn「Office VBA Reference」", href: "https://learn.microsoft.com/en-us/office/vba/api/overview/" },
              { name: "Microsoft Learn「Macros from the internet are blocked by default in Office」", href: "https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked" },
              { name: "Microsoft Learn「Deprecated features for Windows client」", href: "https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features" },
              { name: "Windows IT Pro Blog「VBScript deprecation: Timelines and next steps」（2024年5月22日）", href: "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-timelines-and-next-steps/4148301" },
              { name: "Stack Overflow Developer Survey 2025「Technology」", href: "https://survey.stackoverflow.co/2025/technology" },
              { name: "TIOBE Index", href: "https://www.tiobe.com/tiobe-index/" },
            ].map((s) => (
              <li key={s.href}>
                {s.name}：
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{s.href}</a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "C#の将来性", href: "/knowledge/csharp/" },
              { name: "C#/.NETエンジニア転職ガイド", href: "/skill/csharp/" },
              { name: "プログラミング言語の人気ランキング", href: "/knowledge/popular-languages/" },
              { name: "RPAとは", href: "/knowledge/rpa/" },
              { name: "社内SEとは", href: "/knowledge/shanai-se/" },
              { name: "プログラマーとは", href: "/knowledge/programmer/" },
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
