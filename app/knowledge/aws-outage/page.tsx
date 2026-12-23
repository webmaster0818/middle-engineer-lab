import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "AWS 障害の確認方法｜Health Dashboardの見方と公式事後報告18件の原因・リージョン別集計【2026年】";
const DESCRIPTION =
  "AWSの障害はAWS Health Dashboardで確認できます。AWSが公開する事後報告（PES）18件を当サイトで一覧にし、リージョン別・原因別に集計しました。2025年10月のus-east-1障害の概要、EC2・S3のSLA、マルチAZの考え方も公式資料から整理しています。";
const URL = "/knowledge/aws-outage/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "check", label: "いまAWSで障害が起きているかを確かめる方法" },
  { id: "pes", label: "AWSの事後報告（Post-Event Summary）とは" },
  { id: "list", label: "公式の事後報告18件の一覧（当サイト集計）" },
  { id: "stats", label: "リージョン別・原因別の集計" },
  { id: "2025", label: "2025年10月の us-east-1 障害の概要（公式報告より）" },
  { id: "design", label: "SLA・責任共有モデルと、障害に備える設計" },
  { id: "career", label: "エンジニアの仕事・転職との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "AWSで今障害が起きているかはどこで確認できますか。",
    a: "AWS Health Dashboard の Service health（health.aws.amazon.com/health/status）で確認できます。AWS のドキュメントでは、サインインや AWS アカウントがなくても閲覧できると説明されています。自分のアカウントに関係するイベントは、サインインして Your account health で確認します。",
  },
  {
    q: "過去の大規模障害は何件公開されていますか。",
    a: "2026年12月23日の確認で、AWS の Post-Event Summaries（英語版）には2011年4月から2025年10月までの18件が掲載されていました。日本語版の一覧は17件で、2025年10月の事例は載っていませんでした。",
  },
  {
    q: "AWSの障害で返金はありますか。",
    a: "サービスごとの SLA で約束した月間稼働率を下回った場合に、サービスクレジット（今後の支払いへの充当）の対象になります。返金ではなく、AWS Support Center でケースを開いて請求する必要があります。たとえば EC2 のリージョンレベルの約束は月間99.99％以上です。",
  },
  {
    q: "障害が多いリージョンはありますか。",
    a: "公式の事後報告18件のうち12件が米国東部（北バージニア、us-east-1）でした。ただし事後報告は大規模な障害だけが対象で、この件数がリージョンごとの障害の頻度や信頼性をそのまま示すものではありません。",
  },
];

export default function AwsOutagePage() {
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
          { name: "AWS 障害" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">AWS 障害の確認方法と過去の大規模障害18件（公式事後報告の集計）</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月23日 | 公式資料の確認日: 2026年12月23日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】現在の障害は AWS Health Dashboard、過去の大規模障害は公式の事後報告で確認できます</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>AWS で障害が起きているかは、サインイン不要の AWS Health Dashboard（health.aws.amazon.com）で確認できます。過去の大規模障害は、AWS が公開する事後報告（Post-Event Summaries）に2011〜2025年の18件が掲載されています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・Health Dashboard の Service history では過去12か月分の中断を見られます（AWS 公式ドキュメント）。</li>
              <li>・事後報告18件のうち12件が米国東部（北バージニア、us-east-1）、原因はソフトウェアと電源・設備が各6件でした（当サイト集計）。</li>
              <li>・最新の事後報告は2025年10月19〜20日の us-east-1 の障害で、DynamoDB の DNS 管理の潜在的な不具合が原因と報告されています。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            「AWS 障害」で検索する方の多くは、いま AWS で障害が起きているのかを確かめたい方と、過去にどのような大規模障害があったのかを知りたい方だと考えられます。本ページでは、AWS が公式に案内している確認先と、AWS 自身が公開している事後報告の内容を整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは2026年12月23日に AWS の公式ページ・ドキュメントを取得し、事後報告18件の本文をすべて読んだうえで、日付・リージョン・サービス・原因の分類を一覧表にし、件数を集計しました。原因の分類は当サイトの判断であり、AWS による分類ではありません。
          </p>

        <DataNote
          surveyedAt="2026年12月23日"
          sources={[
            "AWS Post-Event Summaries",
            "AWS Health ユーザーガイド",
            "Amazon EC2・S3 の SLA",
            "AWS Well-Architected Framework（信頼性）",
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

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">いまAWSで障害が起きているかを確かめる方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS で障害が起きているかどうかは、AWS が公開している <strong>AWS Health Dashboard</strong> で確認できます。AWS のドキュメントでは、サービスの状態を示すページ（Service health）は https://health.aws.amazon.com/health/status で、<strong>サインインや AWS アカウントがなくても閲覧できる</strong>と説明されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認先</th><th className="border border-slate-200 px-3 py-2 text-left">見られる内容（AWS 公式ドキュメントの説明）</th><th className="border border-slate-200 px-3 py-2 text-left">対象</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">AWS Health Dashboard – Service health</td><td className="border border-slate-200 px-3 py-2">リージョンごとの公開イベント。イベント名と影響リージョン、深刻度（Impacted・Degraded など）、更新の時系列、同じイベントで影響を受けている他のサービス</td><td className="border border-slate-200 px-3 py-2">誰でも（サインイン不要）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Service health の「Service history」</td><td className="border border-slate-200 px-3 py-2">過去12か月の AWS サービスの中断の一覧。サービス・リージョン・日付で絞り込み可能</td><td className="border border-slate-200 px-3 py-2">誰でも</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AWS Health Dashboard – Your account health</td><td className="border border-slate-200 px-3 py-2">自分のアカウントやリソースに関係するイベント</td><td className="border border-slate-200 px-3 py-2">AWS アカウントでサインインした利用者</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Amazon EventBridge 経由の AWS Health イベント</td><td className="border border-slate-200 px-3 py-2">障害などのイベントを自社の通知の仕組みに取り込む</td><td className="border border-slate-200 px-3 py-2">全利用者（追加料金なし）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">AWS Health API</td><td className="border border-slate-200 px-3 py-2">社内外のシステムとの連携</td><td className="border border-slate-200 px-3 py-2">一定以上のサポートプランの契約者</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AWS Health ユーザーガイド「What is AWS Health?」「AWS Health Dashboard」（2026年12月23日確認）。AWS Health Dashboard は全利用者が追加料金なしで使えると記載されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じドキュメントでは、公開ページは特定のアカウントに限らない公開イベントだけを表示するため、アカウントを持っている場合はサインインして自分のアカウントに関係するイベントも確認するよう勧めています。また、RSS フィードは形式が変わる可能性があるため、プログラムで取り込む場合は Amazon EventBridge との連携が推奨されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">ステータスページ自体が影響を受けた事例もある</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトで公式の事後報告18件を読んだところ、<strong>3件（2017年・2020年・2021年）で、障害の情報を出す側の仕組み自体が影響を受けたこと</strong>が記載されていました。2017年2月の S3 の障害では、当時の Service Health Dashboard の管理画面が S3 に依存していたため個別サービスの状態を更新できず、AWS の Twitter（現 X）アカウント（@AWSCloud）とダッシュボードのバナーで状況を伝えたと記されています。障害時に公式ページの表示が遅れることもあるため、自社のサービスの監視結果とあわせて判断するのが目安になります。
          </p>
        </section>

        <section id="pes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">AWSの事後報告（Post-Event Summary）とは</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS は、広範で重大な影響があった障害について、事後報告である <strong>Post-Event Summary（PES）</strong> を公開しています。公式ページには、公開の条件と内容が次のように書かれています（当サイト訳）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>コントロールプレーンの API 呼び出しのかなりの割合が失敗した、サービスのインフラ・リソース・API のかなりの割合に影響した、または全面的な電源障害や重大なネットワーク障害の結果である、といった顧客への広範で重大な影響があった場合に、問題の収束後に公開する</li>
            <li>PES は最低5年間公開される</li>
            <li>影響範囲、問題の原因となった要因、特定されたリスクへの対処が記載される</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            つまり、Health Dashboard の Service history が過去12か月分の中断を広く載せるのに対し、PES は大規模な障害に絞った詳しい報告です。AWS で起きたすべての障害が PES になるわけではない点には注意が必要です。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：AWS Post-Event Summaries（英語版・日本語版、2026年12月23日確認）</p>
        </section>

        <section id="list" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公式の事後報告18件の一覧（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            2026年12月23日に AWS の PES ページ（英語版）を取得したところ、<strong>2011年4月から2025年10月までの18件</strong>が掲載されていました。当サイトでは18件すべての本文を開き、原文に書かれた原因をもとに次の表にまとめました。日付は一覧ページの表記、リージョン名は各報告の題名・本文の表記に従っています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">No.</th><th className="border border-slate-200 px-3 py-2 text-left">日付（一覧の表記）</th><th className="border border-slate-200 px-3 py-2 text-left">リージョン</th><th className="border border-slate-200 px-3 py-2 text-left">主なサービス</th><th className="border border-slate-200 px-3 py-2 text-left">原因の分類（当サイト）</th><th className="border border-slate-200 px-3 py-2 text-left">原文に記載された主な原因（要約）</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2">2025年10月19日</td><td className="border border-slate-200 px-3 py-2">米国東部（北バージニア、us-east-1）</td><td className="border border-slate-200 px-3 py-2">DynamoDB（EC2・NLB・Lambda ほかに波及）</td><td className="border border-slate-200 px-3 py-2">ソフトウェアの潜在不具合</td><td className="border border-slate-200 px-3 py-2">DNS 管理自動化の潜在的な競合状態（race condition）により、リージョンのエンドポイントの DNS レコードが空になった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2</td><td className="border border-slate-200 px-3 py-2">2024年7月30日</td><td className="border border-slate-200 px-3 py-2">米国東部（北バージニア、us-east-1）</td><td className="border border-slate-200 px-3 py-2">Kinesis Data Streams（CloudWatch Logs ほかに波及）</td><td className="border border-slate-200 px-3 py-2">ソフトウェアの潜在不具合・挙動</td><td className="border border-slate-200 px-3 py-2">AWS 内部向けセルで、セル管理システムが特殊な負荷の形に正しく対処できなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2">2023年6月13日</td><td className="border border-slate-200 px-3 py-2">米国東部（北バージニア、us-east-1）</td><td className="border border-slate-200 px-3 py-2">Lambda（STS・コンソールほかに波及）</td><td className="border border-slate-200 px-3 py-2">ソフトウェアの潜在不具合・挙動</td><td className="border border-slate-200 px-3 py-2">Lambda Frontend の規模拡大が潜在的なソフトウェア不具合を引き起こした</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">2021年12月7日</td><td className="border border-slate-200 px-3 py-2">米国東部（北バージニア、us-east-1）</td><td className="border border-slate-200 px-3 py-2">AWS 内部ネットワーク（複数サービスに波及）</td><td className="border border-slate-200 px-3 py-2">ネットワーク</td><td className="border border-slate-200 px-3 py-2">自動スケーリング作業をきっかけに内部ネットワークとの間の機器が輻輳。クライアントの潜在的な問題で再試行の抑制が効かなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5</td><td className="border border-slate-200 px-3 py-2">2021年9月2日</td><td className="border border-slate-200 px-3 py-2">アジアパシフィック（東京、ap-northeast-1）</td><td className="border border-slate-200 px-3 py-2">Direct Connect</td><td className="border border-slate-200 px-3 py-2">ネットワーク</td><td className="border border-slate-200 px-3 py-2">ネットワーク層の一部の機器が故障。原因はネットワーク機器の OS の潜在的な問題と確認</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6</td><td className="border border-slate-200 px-3 py-2">2020年11月25日</td><td className="border border-slate-200 px-3 py-2">米国東部（北バージニア、us-east-1）</td><td className="border border-slate-200 px-3 py-2">Kinesis（Cognito ほかに波及）</td><td className="border border-slate-200 px-3 py-2">ソフトウェアの潜在不具合・挙動</td><td className="border border-slate-200 px-3 py-2">小規模な容量追加により、フロントエンドの全サーバーが OS 設定のスレッド数上限を超えた</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">7</td><td className="border border-slate-200 px-3 py-2">2019年8月23日</td><td className="border border-slate-200 px-3 py-2">アジアパシフィック（東京、ap-northeast-1）</td><td className="border border-slate-200 px-3 py-2">EC2・EBS（単一 AZ）</td><td className="border border-slate-200 px-3 py-2">電源・設備</td><td className="border border-slate-200 px-3 py-2">冗長化された空調設備の管理システム障害によるオーバーヒート</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8</td><td className="border border-slate-200 px-3 py-2">2018年11月22日</td><td className="border border-slate-200 px-3 py-2">アジアパシフィック（ソウル、ap-northeast-2）</td><td className="border border-slate-200 px-3 py-2">EC2 の DNS 名前解決</td><td className="border border-slate-200 px-3 py-2">設定変更・作業の誤り</td><td className="border border-slate-200 px-3 py-2">設定更新で DNS リゾルバの最小正常ホスト数の設定が誤って削除された</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">9</td><td className="border border-slate-200 px-3 py-2">2017年2月28日</td><td className="border border-slate-200 px-3 py-2">米国東部（北バージニア、us-east-1）</td><td className="border border-slate-200 px-3 py-2">S3</td><td className="border border-slate-200 px-3 py-2">設定変更・作業の誤り</td><td className="border border-slate-200 px-3 py-2">手順書に沿ったコマンドの入力の1つが誤っており、意図より多くのサーバーが外された</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10</td><td className="border border-slate-200 px-3 py-2">2016年6月4日</td><td className="border border-slate-200 px-3 py-2">シドニー</td><td className="border border-slate-200 px-3 py-2">EC2・EBS（単一 AZ）</td><td className="border border-slate-200 px-3 py-2">電源・設備</td><td className="border border-slate-200 px-3 py-2">悪天候で電力会社の変電所が停電し、一部の電源系統が発電機に切り替わらなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">11</td><td className="border border-slate-200 px-3 py-2">2015年9月20日</td><td className="border border-slate-200 px-3 py-2">米国東部（US-East）</td><td className="border border-slate-200 px-3 py-2">DynamoDB（SQS・Auto Scaling ほかに波及）</td><td className="border border-slate-200 px-3 py-2">ソフトウェアの潜在不具合・挙動</td><td className="border border-slate-200 px-3 py-2">短時間のネットワーク断をきっかけに、内部メタデータサービスが過負荷になった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">12</td><td className="border border-slate-200 px-3 py-2">2014年8月7日</td><td className="border border-slate-200 px-3 py-2">欧州（EU West）</td><td className="border border-slate-200 px-3 py-2">EC2・EBS・RDS（単一 AZ）</td><td className="border border-slate-200 px-3 py-2">電源・設備</td><td className="border border-slate-200 px-3 py-2">電力会社の変圧器の故障で停電し、発電機の一部が接続されなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">13</td><td className="border border-slate-200 px-3 py-2">2014年6月13日</td><td className="border border-slate-200 px-3 py-2">米国東部（US East）</td><td className="border border-slate-200 px-3 py-2">SimpleDB</td><td className="border border-slate-200 px-3 py-2">電源・設備</td><td className="border border-slate-200 px-3 py-2">1つのデータセンターでサーバーの電源が失われ、ロックサービスへの負荷集中でノードが離脱した</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">14</td><td className="border border-slate-200 px-3 py-2">2013年12月17日</td><td className="border border-slate-200 px-3 py-2">南米（sa-east-1）</td><td className="border border-slate-200 px-3 py-2">単一 AZ</td><td className="border border-slate-200 px-3 py-2">電源・設備</td><td className="border border-slate-200 px-3 py-2">電力会社の変電所の故障で停電し、発電機2台が使えず残りの発電機も停止した</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">15</td><td className="border border-slate-200 px-3 py-2">2012年12月24日</td><td className="border border-slate-200 px-3 py-2">米国東部（US-East）</td><td className="border border-slate-200 px-3 py-2">ELB</td><td className="border border-slate-200 px-3 py-2">設定変更・作業の誤り</td><td className="border border-slate-200 px-3 py-2">メンテナンス用の処理が誤って本番の ELB 状態データに対して実行され、データが削除された</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">16</td><td className="border border-slate-200 px-3 py-2">2012年10月22日</td><td className="border border-slate-200 px-3 py-2">米国東部（US-East）</td><td className="border border-slate-200 px-3 py-2">EBS ほか</td><td className="border border-slate-200 px-3 py-2">ソフトウェアの潜在不具合・挙動</td><td className="border border-slate-200 px-3 py-2">EBS ストレージサーバー上のデータ収集エージェントの潜在的なバグ（メモリリーク）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">17</td><td className="border border-slate-200 px-3 py-2">2012年6月29日</td><td className="border border-slate-200 px-3 py-2">米国東部（US East-1）</td><td className="border border-slate-200 px-3 py-2">単一 AZ の複数サービス</td><td className="border border-slate-200 px-3 py-2">電源・設備</td><td className="border border-slate-200 px-3 py-2">大規模な雷雨の際、1施設で発電機への切り替えが成功しなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">18</td><td className="border border-slate-200 px-3 py-2">2011年4月21日</td><td className="border border-slate-200 px-3 py-2">米国東部（US East）</td><td className="border border-slate-200 px-3 py-2">EC2・EBS・RDS</td><td className="border border-slate-200 px-3 py-2">設定変更・作業の誤り</td><td className="border border-slate-200 px-3 py-2">ネットワーク容量増強のためのトラフィック切り替えが誤って実行され、低容量の予備ネットワークに流れた</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">分類の方法：各報告で「root cause」「triggered」などとして挙げられた主な原因を、当サイトが「ソフトウェアの潜在不具合・挙動」「電源・設備」「ネットワーク」「設定変更・作業の誤り」の4つに分けました。複数の要因が重なった事例は、原文が主因として述べたものに寄せています。分類は当サイトの判断であり、AWS による分類ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、日本語版の PES ページ（/jp/）は同じ日の確認で17件の掲載にとどまり、2025年10月の DynamoDB の事例は載っていませんでした。最新の事例を確認する場合は英語版を見るのが確実です。東京リージョンの2件（2019年・2021年）は、日本語の報告文も公開されています。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">リージョン別・原因別の集計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の18件を、当サイトでリージョン別と原因の分類別に数えた結果です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">リージョン別の件数</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">リージョン</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-right">割合</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">米国東部（北バージニア／US East の表記を含む）</td><td className="border border-slate-200 px-3 py-2 text-right">12</td><td className="border border-slate-200 px-3 py-2 text-right">66.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アジアパシフィック（東京）</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2 text-right">11.1％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アジアパシフィック（ソウル）</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">シドニー</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">欧州（EU West）</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">南米（sa-east-1）</td><td className="border border-slate-200 px-3 py-2 text-right">1</td><td className="border border-slate-200 px-3 py-2 text-right">5.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">18</td><td className="border border-slate-200 px-3 py-2 text-right">100％</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">原因の分類別の件数</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">原因の分類（当サイト）</th><th className="border border-slate-200 px-3 py-2 text-right">件数</th><th className="border border-slate-200 px-3 py-2 text-left">該当する No.</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">ソフトウェアの潜在不具合・挙動</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2">1・2・3・6・11・16</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">電源・設備</td><td className="border border-slate-200 px-3 py-2 text-right">6</td><td className="border border-slate-200 px-3 py-2">7・10・12・13・14・17</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">設定変更・作業の誤り</td><td className="border border-slate-200 px-3 py-2 text-right">4</td><td className="border border-slate-200 px-3 py-2">8・9・15・18</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ネットワーク</td><td className="border border-slate-200 px-3 py-2 text-right">2</td><td className="border border-slate-200 px-3 py-2">4・5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">合計</td><td className="border border-slate-200 px-3 py-2 text-right">18</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            18件のうち12件が米国東部（北バージニア）で、2020年以降の6件でも東京の1件を除く5件が us-east-1 でした。電源・設備による事例は2012〜2019年に集中しており、2020年以降の6件はすべてソフトウェアとネットワークに分類されます。ただし、PES は大規模な障害だけを対象とした報告であり、この件数が AWS の障害の発生頻度やリージョンの信頼性をそのまま表すものではない点にご注意ください。
          </p>
        </section>

        <section id="2025" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2025年10月の us-east-1 障害の概要（公式報告より）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            PES の最新の事例は、2025年10月19〜20日に米国東部（北バージニア、us-east-1）で起きた障害です。公式の報告によると、影響は太平洋夏時間（PDT）で10月19日午後11時48分に始まり、10月20日午後2時20分に終わりました。当サイトで日本時間に換算すると、<strong>10月20日15時48分から10月21日6時20分までの約14時間32分</strong>です（PDT は協定世界時マイナス7時間、日本時間はプラス9時間として計算）。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">時間帯（PDT、原文）</th><th className="border border-slate-200 px-3 py-2 text-left">影響の内容（原文の要約）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">10月19日 23:48 〜 10月20日 2:40</td><td className="border border-slate-200 px-3 py-2">DynamoDB の API エラー率が上昇。DynamoDB に依存する顧客や AWS の他サービスが新しい接続を確立できなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10月20日 2:25 〜 10:36</td><td className="border border-slate-200 px-3 py-2">EC2 の新規インスタンスの起動が失敗。10:37 以降は起動できたが、一部は 13:50 まで接続の問題があった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">10月20日 5:30 〜 14:09</td><td className="border border-slate-200 px-3 py-2">Network Load Balancer（NLB）の一部で接続エラーが増加</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            根本原因は、DynamoDB の DNS 管理システムにあった<strong>潜在的な競合状態</strong>で、リージョンのエンドポイント（dynamodb.us-east-1.amazonaws.com）に誤った空の DNS レコードが設定され、自動化の仕組みで修復できなかったと説明されています。報告には、Lambda、ECS・EKS・Fargate、Amazon Connect、STS、IAM ユーザーでのコンソールへのサインイン、Redshift、サポートケースの作成などにも影響が及んだことが記載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            再発防止策として、DNS Planner と DNS Enactor の自動化を全世界で停止したこと、NLB で1つのロードバランサーが外せる容量を制限する仕組みを加えること、EC2 の復旧手順を確かめる試験の追加などが挙げられています。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region（2026年12月23日確認）</p>
        </section>

        <section id="design" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SLA・責任共有モデルと、障害に備える設計</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">SLA（サービスレベルアグリーメント）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS はサービスごとに SLA を公開しており、約束した月間稼働率を下回った場合はサービスクレジット（今後の支払いに充てる値引き）の対象になります。EC2 と S3 の公式 SLA の数値は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">サービス・区分</th><th className="border border-slate-200 px-3 py-2 text-left">約束する月間稼働率</th><th className="border border-slate-200 px-3 py-2 text-left">クレジット 10％</th><th className="border border-slate-200 px-3 py-2 text-left">クレジット 25〜30％</th><th className="border border-slate-200 px-3 py-2 text-left">クレジット 100％</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">EC2 リージョンレベル（同一リージョンの2つ以上の AZ に配置）</td><td className="border border-slate-200 px-3 py-2">99.99％以上</td><td className="border border-slate-200 px-3 py-2">99.99％未満〜99.0％以上</td><td className="border border-slate-200 px-3 py-2">30％：99.0％未満〜95.0％以上</td><td className="border border-slate-200 px-3 py-2">95.0％未満</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">EC2 インスタンスレベル（個々のインスタンス）</td><td className="border border-slate-200 px-3 py-2">99.5％以上</td><td className="border border-slate-200 px-3 py-2">99.5％未満〜99.0％以上</td><td className="border border-slate-200 px-3 py-2">30％：99.0％未満〜95.0％以上</td><td className="border border-slate-200 px-3 py-2">95.0％未満</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">S3 Standard など</td><td className="border border-slate-200 px-3 py-2">99.9％（下回るとクレジット対象）</td><td className="border border-slate-200 px-3 py-2">99.9％未満〜99.0％以上</td><td className="border border-slate-200 px-3 py-2">25％：99.0％未満〜95.0％以上</td><td className="border border-slate-200 px-3 py-2">95.0％未満</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">S3 Standard-IA・Intelligent-Tiering など</td><td className="border border-slate-200 px-3 py-2">99.0％（下回るとクレジット対象）</td><td className="border border-slate-200 px-3 py-2">99.0％未満〜98.0％以上</td><td className="border border-slate-200 px-3 py-2">25％：98.0％未満〜95.0％以上</td><td className="border border-slate-200 px-3 py-2">95.0％未満</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Amazon Compute Service Level Agreement（Last Updated: May 25, 2022）、Amazon S3 Service Level Agreement（Last Updated: November 28, 2023）。いずれも2026年12月23日確認。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            どちらの SLA も、クレジットは今後の支払いに充てるもので返金ではないこと、請求は AWS Support Center でケースを開いて行い、障害が起きた請求期間の2つ後の請求期間の終わりまでに届く必要があることが定められています。EC2 は、複数の AZ に配置した場合のリージョンレベルの約束（99.99％）が、単体インスタンスの約束（99.5％）より高く設定されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">責任共有モデルとマルチAZ</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS の Well-Architected の資料「Shared Responsibility Model for Resiliency」では、回復力（レジリエンシー）は AWS と利用者の共同の責任とされています。AWS はクラウドを動かすインフラ（ハードウェア、ソフトウェア、ネットワーク、施設）の回復力に責任を持ち、利用者は選んだサービスに応じた設定に責任を持つ、という整理です。たとえば EC2 では、複数の AZ にインスタンスを配置し、Auto Scaling などで自己修復させるのは利用者の責任と説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ資料は、ワークロードを1つのリージョン内の複数の AZ に配置することで問題を1つの AZ に閉じ込められること、災害対策では複数リージョンを使う構成もあることを挙げています。上の18件のうち、2012〜2019年の電源・設備の事例の多くは「単一の AZ」で起きたと報告されています。一方で2025年10月の事例は DNS を起点にリージョン全体のサービスに広がっており、マルチAZ だけでは防げない障害もあることが読み取れます。
          </p>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：Reliability Pillar「Shared Responsibility Model for Resiliency」（この資料は過去の参照用で、最新の指針は Well-Architected Framework 本体に移ったと注記されています）、AWS Well-Architected Framework「Reliability」（2026年12月23日確認）</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの仕事・転職との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            AWS の事後報告には、障害の検知、原因の切り分け、暫定対処、再発防止策という一連の流れが具体的に書かれています。これは、システムの信頼性を担う <Link href="/knowledge/sre/" className="text-blue-600 hover:underline">SRE</Link> や、日々の監視と障害対応を受け持つ <Link href="/knowledge/operation-maintenance/" className="text-blue-600 hover:underline">運用保守</Link> の仕事と重なる内容です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>監視と通知</strong>：AWS Health のイベントを EventBridge で取り込み、自社の通知につなぐ設計は、<Link href="/knowledge/cloud-engineer/" className="text-blue-600 hover:underline">クラウドエンジニア</Link> や <Link href="/knowledge/infra-engineer/" className="text-blue-600 hover:underline">インフラエンジニア</Link> が担うことが多い作業です。</li>
            <li><strong>設計</strong>：マルチAZ・マルチリージョンの構成や、依存するサービスが止まったときの影響の洗い出しは、Well-Architected の信頼性の柱で扱われる領域です。</li>
            <li><strong>変更管理</strong>：18件のうち4件は設定変更や作業の誤りが原因でした。変更の自動化や安全策の組み込みは <Link href="/knowledge/devops/" className="text-blue-600 hover:underline">DevOps</Link> の考え方と関係します。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            中堅エンジニアの転職では、障害対応やポストモーテム（事後振り返り）の経験を、何を検知し、どう判断し、何を改善したかという形で説明できると評価につながりやすいとされています。AWS の知識を体系的に示したい場合は、<Link href="/skill/aws/" className="text-blue-600 hover:underline">AWS のスキル</Link> や <Link href="/cert/aws/" className="text-blue-600 hover:underline">AWS 認定資格</Link>、<Link href="/knowledge/aws-certifications/" className="text-blue-600 hover:underline">AWS 認定資格の一覧</Link> もあわせてご覧ください。AWS 自体で働くことに関心がある場合は、<Link href="/company/aws-japan/" className="text-blue-600 hover:underline">アマゾン ウェブ サービス ジャパンの企業情報</Link> をまとめています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月23日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>AWS Post-Event Summaries（英語版）：<a href="https://aws.amazon.com/premiumsupport/technology/pes/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/premiumsupport/technology/pes/</a></li>
            <li>AWS Post-Event Summary（日本語版）：<a href="https://aws.amazon.com/jp/premiumsupport/technology/pes/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/jp/premiumsupport/technology/pes/</a></li>
            <li>2025年10月 DynamoDB（us-east-1）：<a href="https://aws.amazon.com/message/101925/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/101925/</a></li>
            <li>2024年7月 Kinesis Data Streams（us-east-1）：<a href="https://aws.amazon.com/message/073024/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/073024/</a></li>
            <li>2023年6月 Lambda（us-east-1）：<a href="https://aws.amazon.com/message/061323/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/061323/</a></li>
            <li>2021年12月 AWS Service Event（us-east-1）：<a href="https://aws.amazon.com/message/12721/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/12721/</a></li>
            <li>2021年9月 Direct Connect（東京）：<a href="https://aws.amazon.com/message/17908/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/17908/</a></li>
            <li>2020年11月 Kinesis（us-east-1）：<a href="https://aws.amazon.com/message/11201/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/11201/</a></li>
            <li>2019年8月 EC2・EBS（東京）：<a href="https://aws.amazon.com/message/56489/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/56489/</a></li>
            <li>2018年11月 EC2 DNS（ソウル）：<a href="https://aws.amazon.com/message/74876-2/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/74876-2/</a></li>
            <li>2017年2月 S3（us-east-1）：<a href="https://aws.amazon.com/message/41926/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/41926/</a></li>
            <li>2016年6月 シドニー：<a href="https://aws.amazon.com/message/4372T8/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/4372T8/</a></li>
            <li>2015年9月 DynamoDB（US-East）：<a href="https://aws.amazon.com/message/5467D2/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/5467D2/</a></li>
            <li>2014年8月 EC2・EBS・RDS（EU West）：<a href="https://aws.amazon.com/message/2329B7/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/2329B7/</a></li>
            <li>2014年6月 SimpleDB：<a href="https://aws.amazon.com/message/65649/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/65649/</a></li>
            <li>2013年12月 南米（SA-EAST-1）：<a href="https://aws.amazon.com/message/656481/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/656481/</a></li>
            <li>2012年12月 ELB（US-East）：<a href="https://aws.amazon.com/message/680587/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/680587/</a></li>
            <li>2012年10月 AWS Service Event（US-East）：<a href="https://aws.amazon.com/message/680342/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/680342/</a></li>
            <li>2012年6月 AWS Service Event（US East）：<a href="https://aws.amazon.com/message/67457/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/67457/</a></li>
            <li>2011年4月 EC2・RDS（US East）：<a href="https://aws.amazon.com/message/65648/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/message/65648/</a></li>
            <li>AWS Health ユーザーガイド「What is AWS Health?」：<a href="https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html</a></li>
            <li>AWS Health ユーザーガイド「AWS Health Dashboard」：<a href="https://docs.aws.amazon.com/health/latest/ug/aws-health-dashboard-status.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/health/latest/ug/aws-health-dashboard-status.html</a></li>
            <li>AWS Health Dashboard – Service health：<a href="https://health.aws.amazon.com/health/status" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://health.aws.amazon.com/health/status</a></li>
            <li>Amazon Compute Service Level Agreement：<a href="https://aws.amazon.com/compute/sla/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/compute/sla/</a></li>
            <li>Amazon S3 Service Level Agreement：<a href="https://aws.amazon.com/s3/sla/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://aws.amazon.com/s3/sla/</a></li>
            <li>Reliability Pillar「Shared Responsibility Model for Resiliency」：<a href="https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/shared-responsibility-model-for-resiliency.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/shared-responsibility-model-for-resiliency.html</a></li>
            <li>AWS Well-Architected Framework「Reliability」：<a href="https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SREとは", href: "/knowledge/sre/" },
              { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/" },
              { name: "運用保守エンジニアとは", href: "/knowledge/operation-maintenance/" },
              { name: "DevOpsとは", href: "/knowledge/devops/" },
              { name: "AWS認定資格の一覧", href: "/knowledge/aws-certifications/" },
              { name: "アマゾン ウェブ サービス ジャパンの企業情報", href: "/company/aws-japan/" },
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
