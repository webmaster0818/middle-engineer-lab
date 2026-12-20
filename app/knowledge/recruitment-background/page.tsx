import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "募集背景とは｜欠員補充・増員・新規事業の違いと面接での確かめ方、IT企業の採用理由を当サイト集計【2026年】";
const DESCRIPTION =
  "募集背景とは、企業がその求人を出す理由です。欠員補充・増員・新規事業で入社後に求められることが変わります。マイナビ調査と厚生労働省の統計からIT企業の採用理由を当サイトで集計し、面接での確かめ方を整理しました。";
const URL = "/knowledge/recruitment-background/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "meaning", label: "募集背景とは（3つの種類と法令上の扱い）" },
  { id: "data", label: "企業はどんな理由で中途採用をしているか（当サイト集計）" },
  { id: "statistics", label: "公的統計で見る情報通信業の人の動き（当サイト算出）" },
  { id: "difference", label: "募集背景ごとに選考・入社後に違いやすい点（当サイトの整理）" },
  { id: "interview", label: "面接・カジュアル面談での確かめ方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "募集背景は求人票に必ず書かれていますか？",
    a: "いいえ。職業安定法施行規則第4条の2第3項が定める求人の明示事項（業務内容、契約期間、試用期間、就業場所、労働時間、賃金、社会保険など）に募集背景は含まれていません。書くかどうかは企業の任意のため、書かれていない場合は面接やカジュアル面談で質問して確かめることをおすすめします。",
  },
  {
    q: "欠員補充の求人は避けたほうがよいですか？",
    a: "一概には避ける必要はありません。業務の範囲が明確で、前任者の仕事から期待値を確かめやすいという面もあります。ただし、同じポジションで退職が続いている場合は体制や業務量に課題がある可能性もあるため、前任者の退職理由と引継ぎの有無を確かめておくと安心です。",
  },
  {
    q: "IT企業の求人は欠員補充と増員のどちらが多いですか？",
    a: "マイナビ「中途採用状況調査2026年版」では、IT・通信・インターネット業の企業が中途採用を行った理由（上位5つまでの複数回答）は「既存事業の拡大」40.8％が最多で、「退職者の増加」は26.2％でした。同調査の欠員充足率も239.3％と全体（131.1％）より高く、増員を理由とする採用の比重が大きい目安です。個々の求人の募集背景は企業ごとに確認が必要です。",
  },
  {
    q: "面接で募集背景を聞くのは失礼になりませんか？",
    a: "募集背景は入社後に任される業務や期待に直結する事項のため、当サイトでは、丁寧に尋ねる限り不自然な質問ではないと考えています。「このポジションを募集されている理由を教えていただけますか」のように、入社後の役割を理解したいという目的が伝わる聞き方をおすすめします。",
  },
  {
    q: "新規事業の求人で確認しておくべきことは何ですか？",
    a: "事業の現在の段階と、計画どおり進まない場合の配置を確かめておくことをおすすめします。2024年4月からは、求人の明示事項に「従事すべき業務の内容の変更の範囲」と「就業の場所の変更の範囲」が加わっているため、求人票や労働条件の書面でもあわせて確認できます。",
  },
];

export default function RecruitmentBackgroundPage() {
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
          { name: "募集背景" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">募集背景とは｜欠員補充・増員・新規事業の違いと面接での確かめ方</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】募集背景とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>募集背景とは、企業がその求人を出す理由のことで、大きく「欠員補充（退職・休職の穴埋め）」「増員（事業拡大）」「新規事業・新技術への対応」の3つに分かれます。どれに当たるかによって、入社直後に任される業務の範囲や立ち上がりの速さの期待が変わるため、応募前と面接で確かめておく価値があります。なお、募集背景は職業安定法施行規則で定める求人票の明示事項に含まれていないため、書かれていない求人も少なくありません。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・マイナビ「中途採用状況調査2026年版」では、IT・通信・インターネット業の企業が中途採用を行った理由の最多は「既存事業の拡大」40.8％で、全体（29.8％）を11.0ポイント上回っています</li>
              <li>・同調査でIT・通信・インターネット業の欠員充足率（退職者数に対する採用者数の割合）は239.3％で、全体の131.1％より高く、退職の穴埋めを超えた採用が多い傾向がうかがえます</li>
              <li>・厚生労働省「令和7年雇用動向調査」から当サイトで算出すると、情報通信業は入職者のうち約24％が離職者数を上回る純増分で、産業計（約6％）より大きくなっています</li>
              <li>・募集背景は求人票の法定の明示事項ではありません。面接やカジュアル面談で「このポジションが募集されている理由」を確かめることをおすすめします</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            求人票やスカウトに「募集背景：増員」「欠員補充のため」などと書かれていることがあります。本記事では、30〜40代のITエンジニアの転職を想定し、募集背景の種類ごとに選考や入社後に何が違いやすいか、面接でどう確かめるかを整理しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業がどのような理由で中途採用をしているかは、株式会社マイナビの企業調査と、厚生労働省の雇用動向調査・労働経済動向調査の値をもとに当サイトで集計しました。法令上の扱いは、e-Gov 法令API v2 で2026年12月20日時点の条文を確認しています。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "株式会社マイナビ 中途採用状況調査2026年版（2025年実績）Q8・Q9",
            "厚生労働省 令和7年雇用動向調査（付属統計表2-1・2-2）",
            "厚生労働省 労働経済動向調査（令和8年8月）表1・表3",
            "職業安定法施行規則 第4条の2（e-Gov 法令API v2、2026年12月20日時点の条文）",
            "e-Gov 法令API v2 キーワード検索「募集背景」（当サイト調べ）",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">募集背景とは（3つの種類と法令上の扱い）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集背景とは、企業がその求人を出す理由です。法令上の用語ではなく、e-Gov 法令API v2 で「募集背景」をキーワード検索すると、取得結果は0件でした（2026年12月20日、当サイト調べ）。求人票や転職サイトでは、一般に次のような区分で書かれています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">種類</th><th className="border border-slate-200 px-3 py-2 text-left">主な中身</th><th className="border border-slate-200 px-3 py-2 text-left">求人票での書かれ方の例</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">欠員補充</td><td className="border border-slate-200 px-3 py-2">退職者・休職者が出たポジションの穴埋め</td><td className="border border-slate-200 px-3 py-2">「欠員補充」「後任募集」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">増員（事業拡大）</td><td className="border border-slate-200 px-3 py-2">既存事業の拡大や業績の好転に伴う人員の追加</td><td className="border border-slate-200 px-3 py-2">「増員」「体制強化」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">新規事業・新技術</td><td className="border border-slate-200 px-3 py-2">新規事業の立ち上げ、技術革新・研究開発への対応</td><td className="border border-slate-200 px-3 py-2">「新規事業立ち上げ」「新設ポジション」</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組織・人員構成</td><td className="border border-slate-200 px-3 py-2">組織の活性化、年齢構成の適正化、幹部候補の確保</td><td className="border border-slate-200 px-3 py-2">「組織強化」「次世代リーダー候補」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">種類の区分と求人票での書かれ方は、マイナビ調査の選択肢（Q8）をもとに当サイトで整理したものです。企業によって表記は異なります。</p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">募集背景は求人票の明示事項に含まれません</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            職業安定法施行規則第4条の2第3項は、求人や募集の際に明示しなければならない事項として、業務の内容（変更の範囲を含む）、契約期間、試用期間、有期契約の更新基準、就業場所（変更の範囲を含む）、労働時間・休日、賃金、社会保険の適用、雇用主の氏名または名称、派遣労働者として雇用する旨（派遣の場合）、受動喫煙防止措置を定めています。募集背景はこの中に含まれていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            このため、募集背景を書くかどうかは企業の任意です。書かれていない場合でも違法ではなく、確かめたいときは応募者の側から質問する必要があります。明示事項の全体と見方は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>で詳しく解説しています。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業はどんな理由で中途採用をしているか（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイナビ「中途採用状況調査2026年版（2025年実績）」は、中途採用業務を担当する人事担当者1,500名に、2025年に正社員の中途採用を行った理由を1位から最大5位まで尋ねています（Q8、2025年12月17日〜22日、インターネット調査）。当サイトでは、選択肢を募集背景の種類ごとに並べ替え、全体とIT・通信・インターネット業の差を算出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">中途採用を行った理由</th><th className="border border-slate-200 px-3 py-2 text-left">当サイトの分類</th><th className="border border-slate-200 px-3 py-2 text-right">全体（n=1,500）</th><th className="border border-slate-200 px-3 py-2 text-right">IT・通信・インターネット（n=206）</th><th className="border border-slate-200 px-3 py-2 text-right">差（ポイント）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">退職者の増加</td><td className="border border-slate-200 px-3 py-2">欠員補充</td><td className="border border-slate-200 px-3 py-2 text-right">29.5％</td><td className="border border-slate-200 px-3 py-2 text-right">26.2％</td><td className="border border-slate-200 px-3 py-2 text-right">-3.3</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">休職者（産休育休を含む）増加のため</td><td className="border border-slate-200 px-3 py-2">欠員補充</td><td className="border border-slate-200 px-3 py-2 text-right">16.9％</td><td className="border border-slate-200 px-3 py-2 text-right">11.2％</td><td className="border border-slate-200 px-3 py-2 text-right">-5.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">他社の賃上げで人材流出リスクが高まり、補充が必要になった</td><td className="border border-slate-200 px-3 py-2">欠員補充</td><td className="border border-slate-200 px-3 py-2 text-right">21.1％</td><td className="border border-slate-200 px-3 py-2 text-right">18.0％</td><td className="border border-slate-200 px-3 py-2 text-right">-3.1</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">既存事業の拡大</td><td className="border border-slate-200 px-3 py-2">増員（事業拡大）</td><td className="border border-slate-200 px-3 py-2 text-right">29.8％</td><td className="border border-slate-200 px-3 py-2 text-right">40.8％</td><td className="border border-slate-200 px-3 py-2 text-right">+11.0</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">経営状態の好転</td><td className="border border-slate-200 px-3 py-2">増員（事業拡大）</td><td className="border border-slate-200 px-3 py-2 text-right">20.9％</td><td className="border border-slate-200 px-3 py-2 text-right">18.9％</td><td className="border border-slate-200 px-3 py-2 text-right">-2.0</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">新規事業への進出</td><td className="border border-slate-200 px-3 py-2">新規事業・新技術</td><td className="border border-slate-200 px-3 py-2 text-right">23.7％</td><td className="border border-slate-200 px-3 py-2 text-right">31.6％</td><td className="border border-slate-200 px-3 py-2 text-right">+7.9</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">技術革新への対応</td><td className="border border-slate-200 px-3 py-2">新規事業・新技術</td><td className="border border-slate-200 px-3 py-2 text-right">22.0％</td><td className="border border-slate-200 px-3 py-2 text-right">31.6％</td><td className="border border-slate-200 px-3 py-2 text-right">+9.6</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">研究開発体制の充実</td><td className="border border-slate-200 px-3 py-2">新規事業・新技術</td><td className="border border-slate-200 px-3 py-2 text-right">16.5％</td><td className="border border-slate-200 px-3 py-2 text-right">18.9％</td><td className="border border-slate-200 px-3 py-2 text-right">+2.4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組織の強化・活性化のため</td><td className="border border-slate-200 px-3 py-2">組織・人員構成</td><td className="border border-slate-200 px-3 py-2 text-right">33.2％</td><td className="border border-slate-200 px-3 py-2 text-right">35.9％</td><td className="border border-slate-200 px-3 py-2 text-right">+2.7</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年齢など人員構成の適正化</td><td className="border border-slate-200 px-3 py-2">組織・人員構成</td><td className="border border-slate-200 px-3 py-2 text-right">32.9％</td><td className="border border-slate-200 px-3 py-2 text-right">27.7％</td><td className="border border-slate-200 px-3 py-2 text-right">-5.2</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">コア人材の確保</td><td className="border border-slate-200 px-3 py-2">組織・人員構成</td><td className="border border-slate-200 px-3 py-2 text-right">28.5％</td><td className="border border-slate-200 px-3 py-2 text-right">33.0％</td><td className="border border-slate-200 px-3 py-2 text-right">+4.5</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">組織の存続のため</td><td className="border border-slate-200 px-3 py-2">組織・人員構成</td><td className="border border-slate-200 px-3 py-2 text-right">26.8％</td><td className="border border-slate-200 px-3 py-2 text-right">25.7％</td><td className="border border-slate-200 px-3 py-2 text-right">-1.1</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">将来の幹部候補</td><td className="border border-slate-200 px-3 py-2">組織・人員構成</td><td className="border border-slate-200 px-3 py-2 text-right">22.2％</td><td className="border border-slate-200 px-3 py-2 text-right">19.9％</td><td className="border border-slate-200 px-3 py-2 text-right">-2.3</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「中途採用状況調査2026年版」27ページ Q8（上位5つまで選択の複数回答のため、合計は100％になりません）。分類と差の計算は当サイト。色付きの行は差が7.9ポイント以上の3項目です。このほか「労働時間短縮への対応」（全体22.9％・IT 16.5％）、「他社の賃上げで採用競争が激化し、競争力維持のため採用を強化」（19.8％・19.4％）、「他社の賃上げで自社の給与条件を見直し、採用を強化した」（17.5％・18.9％）があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            全体では「組織の強化・活性化のため」33.2％が最多で、「既存事業の拡大」29.8％、「退職者の増加」29.5％が続きます。1位に選ばれた割合では「退職者の増加」が9.7％で最も多く、欠員補充が最優先の理由になっている企業も一定数あります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT・通信・インターネット業では「既存事業の拡大」40.8％が最多で、「新規事業への進出」と「技術革新への対応」がいずれも31.6％と、全体よりそれぞれ7.9ポイント・9.6ポイント高くなっています。一方、「退職者の増加」は26.2％で全体より3.3ポイント低い値です。IT業界の求人は、欠員補充よりも増員・新規事業を理由とするものの比重が大きい目安といえます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">採用者数と退職者数の比較（欠員充足率）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">採用者数（1社平均）</th><th className="border border-slate-200 px-3 py-2 text-right">退職者数（1社平均）</th><th className="border border-slate-200 px-3 py-2 text-right">欠員充足率</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">全体（n=1,327）</td><td className="border border-slate-200 px-3 py-2 text-right">12.3人</td><td className="border border-slate-200 px-3 py-2 text-right">9.4人</td><td className="border border-slate-200 px-3 py-2 text-right">131.1％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">IT・通信・インターネット（n=176）</td><td className="border border-slate-200 px-3 py-2 text-right">14.8人</td><td className="border border-slate-200 px-3 py-2 text-right">6.2人</td><td className="border border-slate-200 px-3 py-2 text-right">239.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：マイナビ「中途採用状況調査2026年版」35ページ Q9。欠員充足率は退職者数に対する採用者数の割合で、「わからない」と不良回答を除いた集計です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT・通信・インターネット業では、採用者数が退職者数の約2.4倍で、全体（約1.3倍）を大きく上回っています。退職者の穴埋めだけでは説明できない採用が多いことを示しています。
          </p>
        </section>

        <section id="statistics" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的統計で見る情報通信業の人の動き（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業調査の傾向が公的統計でも見られるかを、厚生労働省の2つの統計で確認しました。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">雇用動向調査：入職者の純増分の割合</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">入職者数</th><th className="border border-slate-200 px-3 py-2 text-right">離職者数</th><th className="border border-slate-200 px-3 py-2 text-right">入職者−離職者（純増）</th><th className="border border-slate-200 px-3 py-2 text-right">純増分の割合（当サイト算出）</th><th className="border border-slate-200 px-3 py-2 text-right">入職率</th><th className="border border-slate-200 px-3 py-2 text-right">離職率</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">情報通信業</td><td className="border border-slate-200 px-3 py-2 text-right">253.8千人</td><td className="border border-slate-200 px-3 py-2 text-right">194.0千人</td><td className="border border-slate-200 px-3 py-2 text-right">59.8千人</td><td className="border border-slate-200 px-3 py-2 text-right">23.6％</td><td className="border border-slate-200 px-3 py-2 text-right">13.6％</td><td className="border border-slate-200 px-3 py-2 text-right">10.4％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">産業計</td><td className="border border-slate-200 px-3 py-2 text-right">7,526.8千人</td><td className="border border-slate-200 px-3 py-2 text-right">7,052.6千人</td><td className="border border-slate-200 px-3 py-2 text-right">474.2千人</td><td className="border border-slate-200 px-3 py-2 text-right">6.3％</td><td className="border border-slate-200 px-3 py-2 text-right">14.7％</td><td className="border border-slate-200 px-3 py-2 text-right">13.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年雇用動向調査結果の概要」付属統計表2-1・2-2（2025年1年間、常用労働者）。純増分の割合＝（入職者数−離職者数）÷入職者数で、当サイトが算出しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業では、2025年の入職者253.8千人に対し離職者は194.0千人で、入職者のうち23.6％が離職者数を上回る純増分にあたります。産業計の6.3％と比べると約3.7倍です。産業全体の集計のため個々の求人の募集背景を示すものではありませんが、情報通信業では人員を増やす方向の採用の比重が大きいという、マイナビ調査と同じ傾向が見られます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">労働経済動向調査：正社員の不足感と雇用の増加見込み</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">指標（正社員等）</th><th className="border border-slate-200 px-3 py-2 text-right">情報通信業</th><th className="border border-slate-200 px-3 py-2 text-right">調査産業計</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">労働者過不足判断D.I.（2026年2月1日現在）</td><td className="border border-slate-200 px-3 py-2 text-right">+62</td><td className="border border-slate-200 px-3 py-2 text-right">+49</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働者過不足判断D.I.（2026年5月1日現在）</td><td className="border border-slate-200 px-3 py-2 text-right">+54</td><td className="border border-slate-200 px-3 py-2 text-right">+47</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">労働者過不足判断D.I.（2026年8月1日現在）</td><td className="border border-slate-200 px-3 py-2 text-right">+52</td><td className="border border-slate-200 px-3 py-2 text-right">+47</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用判断D.I.（2026年10〜12月期見込）</td><td className="border border-slate-200 px-3 py-2 text-right">+18</td><td className="border border-slate-200 px-3 py-2 text-right">+8</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「労働経済動向調査（令和8年8月）の概況」結果の概要 表3・表1。過不足判断D.I.は「不足」と回答した事業所の割合から「過剰」の割合を引いた値、雇用判断D.I.は「増加」から「減少」を引いた値（季節調整値）です。2026年12月20日時点で11月調査の結果ページは確認できなかったため、8月調査を掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            情報通信業の正社員の不足感は2月から8月にかけて低下していますが、産業計を上回る水準が続いています。2026年10〜12月期に正社員を増やす見込みの度合い（雇用判断D.I.）は+18で、掲載されている産業の中で最も高い値でした。IT人材の需給全体については<Link href="/knowledge/it-jinzai-demand/" className="text-blue-600 hover:underline">IT人材の需要</Link>で詳しく扱っています。
          </p>
        </section>

        <section id="difference" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">募集背景ごとに選考・入社後に違いやすい点（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集背景によって、企業が候補者に期待することは変わりやすくなります。次の表は、募集背景の性質から当サイトが整理した目安で、すべての企業に当てはまるものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">観点</th><th className="border border-slate-200 px-3 py-2 text-left">欠員補充</th><th className="border border-slate-200 px-3 py-2 text-left">増員（事業拡大）</th><th className="border border-slate-200 px-3 py-2 text-left">新規事業・新技術</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">任される業務の範囲</td><td className="border border-slate-200 px-3 py-2">前任者の担当業務が中心で、比較的明確になりやすい</td><td className="border border-slate-200 px-3 py-2">既存チームの業務の一部を分担。範囲はチームの状況による</td><td className="border border-slate-200 px-3 py-2">立ち上げ段階では範囲が固まっていないことがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">立ち上がりの期待</td><td className="border border-slate-200 px-3 py-2">引継ぎ期間が短いと、早期に戦力となることを求められやすい</td><td className="border border-slate-200 px-3 py-2">既存メンバーの支援を受けながら立ち上がれることが多い</td><td className="border border-slate-200 px-3 py-2">前例が少なく、自分で進め方を決める場面が多くなりやすい</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">選考で見られやすい点</td><td className="border border-slate-200 px-3 py-2">前任者と同等の経験・スキルがあるか</td><td className="border border-slate-200 px-3 py-2">チームとの相性、今後の役割の広がり</td><td className="border border-slate-200 px-3 py-2">不確実な状況での判断力、関連する経験の幅</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入社時期</td><td className="border border-slate-200 px-3 py-2">後任が決まるまでの空白を避けるため、早めの入社を求められることがある</td><td className="border border-slate-200 px-3 py-2">計画に沿った時期で調整しやすいことが多い</td><td className="border border-slate-200 px-3 py-2">事業計画の時期に左右されることがある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">入社前に確かめたい点</td><td className="border border-slate-200 px-3 py-2">前任者の退職理由、引継ぎの有無と期間</td><td className="border border-slate-200 px-3 py-2">増員の規模、受け入れ体制（オンボーディング）</td><td className="border border-slate-200 px-3 py-2">事業が計画どおり進まない場合の配置、業務内容の変更の範囲</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            欠員補充の求人が不利というわけではありません。業務の範囲が見えやすく、前任者の仕事ぶりから期待値を確かめやすいという面もあります。一方で、同じポジションで退職が続いている場合は、業務量や体制に課題がある可能性もあるため、退職理由を確かめておくと安心です。参考として、令和7年雇用動向調査での情報通信業の離職率は10.4％で、産業計の13.7％より低い値でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            新規事業の求人では、事業の縮小や撤退があった場合にどの部署・業務に移る可能性があるかを確認しておくことをおすすめします。2024年4月からは、職業安定法施行規則第4条の2第3項により「従事すべき業務の内容の変更の範囲」と「就業の場所の変更の範囲」も明示事項になっており、求人票や労働条件の書面で確かめることができます。
          </p>
        </section>

        <section id="interview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接・カジュアル面談での確かめ方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            募集背景は求人票の明示事項ではないため、書かれていない場合は面接やカジュアル面談で質問して確かめます。募集背景は入社後の役割に直結する事項であり、当サイトでは、丁寧に尋ねる限り質問すること自体は不自然ではないと考えています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>「このポジションを募集されている理由（欠員補充か増員か）を教えていただけますか」</li>
            <li>欠員補充の場合：「前任の方が担当されていた業務の範囲と、引継ぎの期間はどのくらいを想定されていますか」</li>
            <li>増員の場合：「チームを何名から何名に増やす計画ですか。入社後はどの業務から担当することになりますか」</li>
            <li>新規事業の場合：「事業の現在の段階（企画・開発・運用）と、計画どおり進まない場合の配置について教えていただけますか」</li>
            <li>共通：「入社後3か月・半年の時点で期待されている状態を教えていただけますか」</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            聞く相手によって答えの詳しさが変わります。人事担当者には募集の経緯や人数計画を、現場のマネージャーにはチームの状況や前任者の業務内容を尋ねると、具体的な回答を得やすくなります。逆質問全般の考え方と例文は<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link>、選考前に気軽に話を聞く方法は<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談</Link>で解説しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職エージェント経由の求人では、エージェントが企業から募集背景を聞いていることがあります。非公開で募集される求人の理由については<Link href="/knowledge/hidden-job-postings/" className="text-blue-600 hover:underline">非公開求人とは</Link>にまとめています。内定後に業務内容や配置を最終確認する場合は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談</Link>も参考にしてください。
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
            <li>株式会社マイナビ「中途採用状況調査 2026年版（2025年実績）」（27ページ Q8 中途採用活動を実施した理由、35ページ Q9 欠員充足率）：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf</a></li>
            <li>厚生労働省「令和7年 雇用動向調査結果の概要」（付属統計表2-1・2-2 産業、就業形態別入職・離職状況）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-05.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-05.pdf</a></li>
            <li>厚生労働省「令和7年 雇用動向調査結果の概要」（掲載ページ）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/index.html</a></li>
            <li>厚生労働省「労働経済動向調査（令和8年8月）の概況」結果の概要（表1 正社員等雇用判断D.I.、表3 正社員等労働者過不足判断D.I.）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/keizai/2608/dl/4kekkagaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/keizai/2608/dl/4kekkagaiyo.pdf</a></li>
            <li>厚生労働省「労働経済動向調査」（調査の一覧ページ）：<a href="https://www.mhlw.go.jp/toukei/list/43-1a.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/43-1a.html</a></li>
            <li>e-Gov 法令API v2「職業安定法施行規則」（第4条の2、2026年12月20日時点の条文）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-20" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322M40002000012?asof=2026-12-20</a></li>
            <li>e-Gov 法令検索「職業安定法施行規則」：<a href="https://laws.e-gov.go.jp/law/322M40002000012" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/322M40002000012</a></li>
            <li>e-Gov 法令API v2 キーワード検索「募集背景」（取得結果0件）：<a href="https://laws.e-gov.go.jp/api/2/keyword?keyword=%E5%8B%9F%E9%9B%86%E8%83%8C%E6%99%AF" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/keyword?keyword=%E5%8B%9F%E9%9B%86%E8%83%8C%E6%99%AF</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "面接の逆質問", href: "/knowledge/reverse-questions/" },
              { name: "非公開求人とは", href: "/knowledge/hidden-job-postings/" },
              { name: "IT人材の需要", href: "/knowledge/it-jinzai-demand/" },
              { name: "転職の面接回数", href: "/knowledge/interview-count/" },
              { name: "カジュアル面談", href: "/knowledge/casual-interview/" },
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
