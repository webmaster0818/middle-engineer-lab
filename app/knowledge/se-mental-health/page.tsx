import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SEのメンタルヘルス不調の実態｜情報通信業と全産業を公的統計で比較【2026年】";
const DESCRIPTION =
  "SE・情報通信業のメンタルヘルス不調を厚生労働省の統計で確かめました。メンタルヘルス不調で1か月以上休業・退職した人がいた事業所は情報通信業37.4％で、産業計13.5％の約2.8倍でした（17産業で最高）。ストレスチェック制度と公的な相談窓口もご説明します。";
const URL = "/knowledge/se-mental-health/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "sources-overview", label: "本記事で使用する公的統計" },
  { id: "ranking", label: "メンタルヘルス不調による休業・退職：17産業の比較（当サイト集計）" },
  { id: "compare", label: "情報通信業と産業計の比較表（当サイト算出）" },
  { id: "stress", label: "強い不安・悩み・ストレスの内容" },
  { id: "measures", label: "事業所のメンタルヘルス対策の取組状況" },
  { id: "rousai", label: "精神障害の労災補償状況（情報サービス業・情報処理・通信技術者）" },
  { id: "system", label: "ストレスチェック制度と長時間労働者の面接指導" },
  { id: "consult", label: "公的な相談窓口" },
  { id: "job-change", label: "転職先を検討する際に確認できること" },
  { id: "caution", label: "数値をお読みいただく際の注意点" },
  { id: "related", label: "働き方・メンタルに関する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "SE（情報通信業）はメンタルヘルス不調になりやすいのですか？",
    a: "厚生労働省「令和7年 労働安全衛生調査（実態調査）」では、過去1年間にメンタルヘルス不調により連続1か月以上休業した労働者または退職した労働者がいた事業所の割合は、情報通信業が37.4％で、調査対象の17産業の中で最も高い値でした（産業計13.5％）。常用労働者に占める連続1か月以上の休業者の割合も、情報通信業は1.4％で産業計（0.6％）を上回っています。一方、同じ調査の個人調査では、強い不安・悩み・ストレスを感じる事柄がある労働者の割合は情報通信業55.5％で、産業計（67.5％）より低い結果でした。統計は業界全体の傾向を示すもので、個人が不調になるかどうかを示すものではありません。",
  },
  {
    q: "休業者がいた事業所の割合が高いのは、IT企業の事業所の規模が大きいからではありませんか？",
    a: "その影響は考えられます。事業所の割合は、労働者数が多い事業所ほど「1人でも該当者がいた」に当てはまりやすい指標です。同調査の第00-03表では、労働者数50人以上の事業所の割合は情報通信業で30.9％、産業計で15.2％でした（当サイト算出）。このため当サイトでは、事業所規模の影響を受けにくい「常用労働者に占める休業者の割合」（情報通信業1.4％、産業計0.6％）もあわせて掲載しています。",
  },
  {
    q: "ストレスチェックは、従業員50人未満の会社でも受けられますか？",
    a: "労働安全衛生法第66条の10は、事業者に心理的な負担の程度を把握するための検査（ストレスチェック）を義務付けていますが、現在は附則第4条により、労働者数50人未満の事業場では努力義務とされています。令和7年の法改正により、50人未満の事業場でも実施が義務となり、施行日は令和10年（2028年）4月1日です（厚生労働省「こころの耳」で確認）。それまでの間は、勤務先が任意で実施していない限り、職場でストレスチェックを受ける機会がない場合があります。",
  },
  {
    q: "メンタルの不調を感じたら、どこに相談すればよいですか？",
    a: "体調の不良が続く場合は、まず医療機関（精神科・心療内科など）や勤務先の産業医への相談をおすすめします。当サイトでは診断や治療に関する助言は行っていません。公的な窓口として、厚生労働省の「こころの耳」が働く人向けの電話相談（0120-565-455）・SNS相談・メール相談を設けているほか、こころの健康相談統一ダイヤル（0570-064-556）では、電話をかけた所在地の都道府県・政令指定都市の公的な相談機関につながります。職場のパワハラなど労働問題については、都道府県労働局の総合労働相談コーナーで相談できます。",
  },
  {
    q: "残業が多い月に、医師の面接を受けることはできますか？",
    a: "労働安全衛生規則第52条の2・第52条の3により、休憩時間を除き1週間当たり40時間を超えて労働した時間が1か月当たり80時間を超え、かつ疲労の蓄積が認められる労働者が申し出た場合、事業者は医師による面接指導を行わなければなりません（労働安全衛生法第66条の8）。労働安全衛生調査では、過去1年間に時間外・休日労働が80時間を超えた月があった労働者は情報通信業で4.1％（産業計1.4％）でした。申出の方法は勤務先の衛生管理の担当部署にご確認ください。",
  },
  {
    q: "メンタルヘルス不調で休職した経験は、転職で不利になりますか？",
    a: "公的統計から、休職経験が採否に与える影響を読み取ることはできません。病歴などの健康情報を応募先にどこまで伝えるかは、ご本人が判断する事柄です。体調が回復していない段階では転職の判断を急がず、主治医と相談したうえで進めることをおすすめします。休職と転職の判断の考え方は「燃え尽き症候群と転職判断」の記事でご説明しています。",
  },
];

const rankingRows = [
  { rank: "1", ind: "情報通信業", any: "37.4", leave: "32.7", quit: "17.5", lr: "1.4", qr: "0.5", hl: true },
  { rank: "2", ind: "学術研究，専門・技術サービス業", any: "27.0", leave: "19.9", quit: "10.3", lr: "0.9", qr: "0.3" },
  { rank: "3", ind: "電気・ガス・熱供給・水道業", any: "26.2", leave: "25.3", quit: "6.5", lr: "1.1", qr: "0.1" },
  { rank: "4", ind: "複合サービス事業", any: "25.5", leave: "21.9", quit: "10.5", lr: "0.9", qr: "0.2" },
  { rank: "5", ind: "金融業，保険業", any: "24.3", leave: "18.1", quit: "14.0", lr: "0.9", qr: "0.5" },
  { rank: "6", ind: "サービス業（他に分類されないもの）", any: "21.1", leave: "15.7", quit: "10.1", lr: "0.6", qr: "0.3" },
  { rank: "7", ind: "製造業", any: "18.1", leave: "16.2", quit: "7.3", lr: "0.7", qr: "0.2" },
  { rank: "8", ind: "医療，福祉", any: "16.8", leave: "13.5", quit: "9.3", lr: "0.6", qr: "0.3" },
  { rank: "9", ind: "教育，学習支援業", any: "15.3", leave: "10.6", quit: "7.0", lr: "0.6", qr: "0.2" },
  { rank: "10", ind: "不動産業，物品賃貸業", any: "14.9", leave: "12.5", quit: "8.3", lr: "0.6", qr: "0.4" },
  { rank: "11", ind: "運輸業，郵便業", any: "13.3", leave: "11.7", quit: "2.9", lr: "0.5", qr: "0.1" },
  { rank: "12", ind: "農業，林業（林業に限る）", any: "11.9", leave: "8.8", quit: "6.3", lr: "0.4", qr: "0.3" },
  { rank: "13", ind: "卸売業，小売業", any: "8.5", leave: "6.5", quit: "4.4", lr: "0.3", qr: "0.2" },
  { rank: "14", ind: "生活関連サービス業，娯楽業", any: "8.3", leave: "6.7", quit: "3.2", lr: "0.3", qr: "0.1" },
  { rank: "15", ind: "建設業", any: "7.1", leave: "5.6", quit: "3.6", lr: "0.4", qr: "0.2" },
  { rank: "16", ind: "鉱業，採石業，砂利採取業", any: "4.9", leave: "3.0", quit: "3.2", lr: "0.2", qr: "0.1" },
  { rank: "17", ind: "宿泊業，飲食サービス業", any: "3.3", leave: "1.8", quit: "3.0", lr: "0.1", qr: "0.2" },
  { rank: "－", ind: "産業計", any: "13.5", leave: "10.8", quit: "6.5", lr: "0.6", qr: "0.2", hl: true },
];

const compareRows = [
  { item: "メンタルヘルス不調で連続1か月以上休業・退職した労働者がいた事業所", all: "13.5％", ict: "37.4％", is: "39.4％", diff: "+23.9pt", basis: "事業所" },
  { item: "常用労働者に占める連続1か月以上の休業者の割合", all: "0.6％", ict: "1.4％", is: "1.4％", diff: "+0.8pt", basis: "労働者（事業所調査）" },
  { item: "常用労働者に占める退職者の割合", all: "0.2％", ict: "0.5％", is: "0.5％", diff: "+0.3pt", basis: "労働者（事業所調査）" },
  { item: "メンタルヘルス対策に取り組んでいる事業所", all: "63.0％", ict: "82.8％", is: "87.0％", diff: "+19.8pt", basis: "事業所" },
  { item: "強い不安・悩み・ストレスを感じる事柄がある労働者", all: "67.5％", ict: "55.5％", is: "50.5％", diff: "−12.0pt", basis: "労働者（個人調査）" },
  { item: "ストレスを相談できる人がいる労働者", all: "94.8％", ict: "95.8％", is: "95.7％", diff: "+1.0pt", basis: "労働者（個人調査）" },
  { item: "相談できる人がいる労働者のうち、実際に相談したことがある", all: "71.2％", ict: "64.8％", is: "59.9％", diff: "−6.4pt", basis: "労働者（個人調査）" },
  { item: "相談できる人がいる労働者のうち、実際に相談したことはない", all: "9.5％", ict: "20.4％", is: "25.3％", diff: "+10.9pt", basis: "労働者（個人調査）" },
  { item: "過去1年間に時間外・休日労働が80時間を超えた月があった", all: "1.4％", ict: "4.1％", is: "－", diff: "+2.7pt", basis: "労働者（個人調査）" },
];

const stressRows = [
  { item: "仕事の量", all: "39.5％", ict: "39.1％" },
  { item: "仕事の質", all: "30.7％", ict: "39.4％" },
  { item: "仕事の失敗、責任の発生等", all: "39.5％", ict: "38.9％" },
  { item: "対人関係（セクハラ・パワハラを含む）", all: "32.9％", ict: "25.4％" },
  { item: "顧客、取引先等からのクレーム", all: "22.1％", ict: "24.9％" },
  { item: "会社の将来性", all: "20.5％", ict: "18.4％" },
  { item: "役割・地位の変化等（昇進・昇格、配置転換等）", all: "17.7％", ict: "17.6％" },
];

const measureRows = [
  { item: "メンタルヘルス対策に取り組んでいる", all: "63.0", ict: "82.8", is: "87.0" },
  { item: "ストレスチェックの実施", all: "40.3", ict: "54.4", is: "55.6" },
  { item: "事業所内での相談体制の整備", all: "30.4", ict: "46.3", is: "45.7" },
  { item: "メンタルヘルス不調の労働者に対する必要な配慮の実施", all: "33.1", ict: "48.8", is: "50.5" },
  { item: "職場復帰における支援（職場復帰支援プログラムの策定を含む）", all: "14.8", ict: "30.4", is: "30.4" },
  { item: "管理監督者への教育研修・情報提供", all: "18.3", ict: "25.5", is: "25.0" },
  { item: "メンタルヘルス対策に取り組んでいない", all: "33.3", ict: "16.8", is: "13.0" },
];

const consultRows = [
  { name: "働く人の「こころの耳電話相談」（厚生労働省）", how: "電話 0120-565-455", time: "平日17時〜22時、土日10時〜16時", note: "発信者番号を通知してかける必要があります。病名の診断や治療方法の提示には対応していません" },
  { name: "働く人の「こころの耳SNS相談」（厚生労働省）", how: "LINE", time: "平日17時〜22時、土日10時〜16時（祝日・年末年始を除く）", note: "働く方・家族・企業の人事労務担当者が対象です" },
  { name: "働く人の「こころの耳メール相談」（厚生労働省）", how: "専用フォーム", time: "1週間以内に回答", note: "緊急の対応が必要な相談には応じていません" },
  { name: "こころの健康相談統一ダイヤル", how: "電話 0570-064-556（ナビダイヤル）", time: "都道府県により異なります", note: "電話をかけた所在地の都道府県・政令指定都市の公的な相談機関につながります。050で始まるIP電話からは接続できません" },
  { name: "総合労働相談コーナー（都道府県労働局）", how: "面談・電話", time: "土日祝日・年末年始は閉庁", note: "いじめ・嫌がらせ、パワハラなど労働問題全般が対象です。予約不要・無料です" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function SeMentalHealthPage() {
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
          { name: "SEのメンタルヘルス不調の実態" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          SEのメンタルヘルス不調の実態｜情報通信業と全産業を公的統計で比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式資料の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SE・情報通信業のメンタルヘルス不調はどのくらい多いか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省「令和7年 労働安全衛生調査（実態調査）」では、メンタルヘルス不調により連続1か月以上休業した労働者または退職した労働者がいた事業所の割合は、情報通信業が37.4％で、17産業の中で最も高い値でした。産業計（13.5％）の約2.8倍です（当サイト算出）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・常用労働者に占める連続1か月以上の休業者の割合も、情報通信業1.4％・産業計0.6％と、情報通信業が17産業で最も高い値でした</li>
              <li>・一方、強い不安・悩み・ストレスを感じる事柄がある労働者の割合は、情報通信業55.5％で、産業計（67.5％）より12.0ポイント低い結果でした</li>
              <li>・情報通信業の事業所は、メンタルヘルス対策に取り組んでいる割合（82.8％）や職場復帰支援を行っている割合（30.4％）が産業計より高く、休業を把握・支援する体制が整っている面もあります</li>
              <li>・ストレスチェックは労働安全衛生法第66条の10で定められた制度で、労働者数50人未満の事業場への義務化は令和10年（2028年）4月1日に施行されます</li>
              <li>・不調を感じた場合は、医療機関や産業医、厚生労働省「こころの耳」の相談窓口（電話0120-565-455）などへのご相談をおすすめします</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「SEはメンタルを病みやすい」という話はよく聞かれますが、その根拠が示されることは多くありません。本記事では、厚生労働省「令和7年 労働安全衛生調査（実態調査）」の統計表をe-Statから取得し、情報通信業（SE・プログラマーが多く働く産業の一つ）と産業計の値を当サイトで比較しました。あわせて、精神障害の労災補償状況、ストレスチェック制度、公的な相談窓口をご説明します。本記事は統計と制度をご紹介するもので、医学的な診断や治療に関する助言は行っていません。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["厚生労働省「令和7年 労働安全衛生調査（実態調査）」事業所調査 第1-1表・第2表・第3表・第00-03表、個人調査 第1表・第2-1表・第2-2表・第4表（e-Stat、2026年8月7日公開）", "厚生労働省「令和7年度 過労死等の労災補償状況」別添資料2（2026年7月15日公表）", "e-Gov法令検索「労働安全衛生法」「労働安全衛生規則」", "厚生労働省「こころの耳」相談窓口案内"]}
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

        <section id="sources-overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">本記事で使用する公的統計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働安全衛生調査（実態調査）は、厚生労働省が事業所の安全衛生管理と、労働者の仕事上の不安やストレスの実態を把握するために実施している調査です。令和7年調査は、常用労働者10人以上の民営事業所から無作為に抽出した約14,000事業所と、そこで働く約18,000人を対象とし、有効回答は8,054事業所・8,393人でした（調査時点は原則2025年10月31日、休業・退職の状況は2024年11月1日〜2025年10月31日の1年間）。
          </p>
          <p className="text-slate-600 leading-relaxed">
            この調査は「SE」という職種ではなく、勤務先の事業所の産業で集計されています。本記事では、ソフトウェア開発や受託開発を行う企業が含まれる「情報通信業」と、その中分類である「情報サービス業」の値を、SEが働く職場の目安として用いています。情報通信業には通信業・放送業・映像制作業なども含まれ、またIT企業以外で働く社内SEなどは各業種の側に含まれる点にご注意ください。
          </p>
        </section>

        <section id="ranking" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">メンタルヘルス不調による休業・退職：17産業の比較（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            事業所調査の第1-1表・第2表から、過去1年間にメンタルヘルス不調により連続1か月以上休業した労働者または退職した労働者がいた事業所の割合と、常用労働者に占める休業者・退職者の割合を、産業ごとに並べました。順位は「休業又は退職した労働者がいた事業所」の割合の高い順に当サイトで付けたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>順位</th>
                  <th className={th}>産業</th>
                  <th className={`${th} text-right`}>休業又は退職した労働者がいた事業所（％）</th>
                  <th className={`${th} text-right`}>うち休業者がいた（％）</th>
                  <th className={`${th} text-right`}>うち退職者がいた（％）</th>
                  <th className={`${th} text-right`}>常用労働者に占める休業者（％）</th>
                  <th className={`${th} text-right`}>常用労働者に占める退職者（％）</th>
                </tr>
              </thead>
              <tbody>
                {rankingRows.map((r) => (
                  <tr key={r.ind} className={r.hl ? "bg-slate-50 font-medium" : undefined}>
                    <td className={td}>{r.rank}</td>
                    <td className={td}>{r.ind}</td>
                    <td className={`${td} text-right`}>{r.any}</td>
                    <td className={`${td} text-right`}>{r.leave}</td>
                    <td className={`${td} text-right`}>{r.quit}</td>
                    <td className={`${td} text-right`}>{r.lr}</td>
                    <td className={`${td} text-right`}>{r.qr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 労働安全衛生調査（実態調査）」事業所調査 第1-1表「企業規模・事業所規模・産業、過去１年間におけるメンタルヘルス不調による連続１か月以上の休業をした労働者又は退職者の有無別事業所割合」、第2表「常用労働者に占める過去１年間におけるメンタルヘルス不調による連続１か月以上の休業をした労働者割合及び退職者割合」。「うち休業者がいた」「うち退職者がいた」は複数回答です。休業者・退職者には受け入れている派遣労働者を含みません。同じ労働者が休業した後に退職した場合は、退職者のみに計上されています。順位付けは当サイトによるものです（2026年11月30日、当サイト集計）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報通信業は、休業又は退職した労働者がいた事業所の割合（37.4％）と、常用労働者に占める休業者の割合（1.4％）のいずれも17産業で最も高い値でした。退職者の割合（0.5％）は金融業，保険業と並んで最も高い水準です。中分類で見ると、情報サービス業は事業所の割合が39.4％、休業者の割合が1.4％、退職者の割合が0.5％でした。産業計では、休業者の割合が0.6％、退職者の割合が0.2％です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業と産業計の比較表（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ調査の事業所調査と個人調査から、メンタルヘルスに関わる指標を抜き出し、情報通信業と産業計の差を当サイトで算出しました。差は「情報通信業の値−産業計の値」で、単位はポイント（pt）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>指標</th>
                  <th className={th}>集計の単位</th>
                  <th className={`${th} text-right`}>産業計</th>
                  <th className={`${th} text-right`}>情報通信業</th>
                  <th className={`${th} text-right`}>うち情報サービス業</th>
                  <th className={`${th} text-right`}>差（情報通信業−産業計、当サイト算出）</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.basis}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.ict}</td>
                    <td className={`${td} text-right`}>{r.is}</td>
                    <td className={`${td} text-right`}>{r.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 労働安全衛生調査（実態調査）」事業所調査 第1-1表・第2表・第3表、個人調査 第1表・第2-1表・第2-2表・第4表。「実際に相談したことがある／ない」は、ストレスを相談できる人がいる労働者を100とした割合で、産業計で19.2％、情報通信業で14.8％の「不明」を含みます。80時間の行の情報サービス業の値は本記事では抜き出していません（「－」）。差の算出は当サイトによるものです（2026年11月30日、当サイト算出）。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            比較表からは、次の点が読み取れます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>休業・退職に至る人の割合は高い</strong>：常用労働者に占める休業者の割合は産業計の約2.3倍、退職者の割合は約2.5倍でした（当サイト算出）</li>
            <li><strong>強いストレスを感じる人の割合は低い</strong>：強い不安・悩み・ストレスを感じる事柄がある労働者は、情報通信業で55.5％、情報サービス業で50.5％と、産業計（67.5％）を下回りました</li>
            <li><strong>相談できる相手はいても、相談していない人が多い</strong>：相談できる人がいる割合は産業計と同程度（95.8％）ですが、実際に相談したことはないと答えた人は20.4％で、産業計（9.5％）の約2.1倍でした（当サイト算出）</li>
            <li><strong>長時間労働の月がある人の割合は高い</strong>：時間外・休日労働が80時間を超えた月があった労働者は4.1％で、産業計（1.4％）の約2.9倍でした（当サイト算出）。このうち医師による面接指導を受けなかった人は、労働者全体の2.8％（産業計1.1％）でした</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            強いストレスを感じる人の割合が低いのに、休業・退職に至る人の割合が高い理由は、統計からは特定できません。考えられる要因として、事業所の規模の構成の違い、休業制度や復職支援が整っていて休業として把握されやすいこと、不調を相談しないまま悪化させる人がいることなどが挙げられます（当サイトの見方）。個人調査は産業別の回答者数が多くないため、値は目安としてご覧ください。
          </p>
        </section>

        <section id="stress" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">強い不安・悩み・ストレスの内容</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            個人調査の第1表から、強い不安・悩み・ストレスを感じる事柄がある労働者について、その内容（主なもの3つ以内）の割合を比べました。値はいずれも「強いストレスがある労働者」を100とした割合で、e-Statの第1表（その2）に公表されている値です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>ストレスの内容（主なもの3つ以内）</th>
                  <th className={`${th} text-right`}>産業計（公表値）</th>
                  <th className={`${th} text-right`}>情報通信業（公表値）</th>
                </tr>
              </thead>
              <tbody>
                {stressRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.ict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 労働安全衛生調査（実態調査）」個人調査 第1表（その2、強い不安、悩み、ストレスと感じる事柄がある労働者＝100）。産業計・情報通信業ともe-Statの公表値です（2026年11月30日確認）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報通信業では「仕事の質」を挙げた人の割合が39.4％と、産業計（30.7％）より8.7ポイント高い一方、「対人関係（セクハラ・パワハラを含む）」は25.4％と、産業計（32.9％）より低い結果でした（当サイト算出）。「顧客、取引先等からのクレーム」も24.9％と、産業計をやや上回っています。仕様の高度化や品質への要求、顧客対応がストレスの要因になっていることがうかがえます。なお、過労死等防止対策白書のIT産業の調査結果（所定外労働が生じる理由やハラスメントの経験率など）は、<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link>の記事でご紹介しています。
          </p>
        </section>

        <section id="measures" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">事業所のメンタルヘルス対策の取組状況</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            事業所調査の第3表から、メンタルヘルス対策の主な取組内容を抜き出しました。値はすべての事業所を100とした割合です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>取組内容（複数回答）</th>
                  <th className={`${th} text-right`}>産業計（％）</th>
                  <th className={`${th} text-right`}>情報通信業（％）</th>
                  <th className={`${th} text-right`}>うち情報サービス業（％）</th>
                </tr>
              </thead>
              <tbody>
                {measureRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.ict}</td>
                    <td className={`${td} text-right`}>{r.is}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 労働安全衛生調査（実態調査）」事業所調査 第3表「企業規模・事業所規模・産業、メンタルヘルス対策の取組の有無及び取組内容（複数回答）別事業所割合」。結果の概況では、取組内容は「メンタルヘルス対策に取り組んでいる事業所」を100とした割合で公表されています（産業計のストレスチェックの実施は64.0％）。本表はe-Statの統計表の値（事業所計＝100）を掲載しています。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報通信業では、メンタルヘルス対策に取り組んでいる事業所が82.8％と産業計（63.0％）を19.8ポイント上回り、職場復帰における支援を行っている事業所は30.4％で産業計（14.8％）の約2倍でした（当サイト算出）。個人調査の第2-1表でも、ストレスを相談できる相手として産業医を挙げた労働者の割合は、情報通信業15.9％・産業計6.7％、人事労務担当者は情報通信業21.8％・産業計10.2％でした（いずれも労働者全体を100とした割合）。休業者が多い一方で、休業者を支える仕組みを持つ事業所の割合も高いといえます。ただし、これは産業全体の割合であり、個別の企業の体制は応募先ごとに異なります。
          </p>
        </section>

        <section id="rousai" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">精神障害の労災補償状況（情報サービス業・情報処理・通信技術者）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            仕事による強い心理的負荷が原因で精神障害を発病した場合、労災保険の給付の対象となることがあります。厚生労働省「令和7年度 過労死等の労災補償状況」で、IT分野に関わる値を確認しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>業種（大分類）の情報通信業は、請求件数238件（前年度183件）、決定件数199件、うち支給決定件数41件（前年度30件）でした。支給決定のうち自殺（未遂を含む）は5件です</li>
            <li>業種（中分類）の情報サービス業は、支給決定件数29件で、中分類の上位15業種の7位でした（うち自殺（未遂を含む）4件）</li>
            <li>職種（中分類）の情報処理・通信技術者は、請求件数150件（上位15職種の9位）、支給決定件数26件（同13位）でした</li>
            <li>決定件数に占める支給決定件数の割合は、情報通信業で20.6％、全業種で28.2％でした（41÷199、1,082÷3,839、当サイト算出）</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「令和7年度 過労死等の労災補償状況」別添資料2「業務災害に係る精神障害に関する事案の労災補償状況」表2-2、表2-2-2、表2-3-1、表2-3-2（2026年7月15日公表）。決定件数は令和7年度中に決定した件数で、前年度以前の請求を含みます。</p>
          <p className="text-slate-600 leading-relaxed">
            件数は労災請求に至った事案の数であり、業界全体の不調の多さをそのまま表す値ではありません。精神障害の労災請求件数のうち情報サービス業の件数（181件）や、雇用者100万人当たりの自殺（未遂を含む）事案の比較は、<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link>でご紹介しています。
          </p>
        </section>

        <section id="system" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ストレスチェック制度と長時間労働者の面接指導</h2>
          <h3 className="font-bold text-slate-800 mt-2 mb-2">ストレスチェック制度（労働安全衛生法第66条の10）</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>事業者は、医師・保健師などによる心理的な負担の程度を把握するための検査（ストレスチェック）を行わなければなりません（第1項）</li>
            <li>検査の結果は実施した医師等から本人に通知され、本人の同意なく事業者に提供されることはありません（第2項）</li>
            <li>一定の要件に該当する労働者が医師による面接指導を希望して申し出た場合、事業者は面接指導を行わなければならず、申出を理由とした不利益な取扱いは禁止されています（第3項）</li>
            <li>現在は附則第4条により、労働者数50人未満の事業場（産業医の選任義務がない事業場）では努力義務とされています。令和7年の法改正で50人未満の事業場にも義務が拡大され、令和10年（2028年）4月1日に施行されます</li>
          </ul>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">長時間労働者に対する医師の面接指導（労働安全衛生法第66条の8）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働安全衛生規則第52条の2・第52条の3により、休憩時間を除き1週間当たり40時間を超えて労働した時間が1か月当たり80時間を超え、かつ疲労の蓄積が認められる労働者が申し出た場合、事業者は遅滞なく医師による面接指導を行わなければなりません。前述のとおり、情報通信業では80時間を超えた月があった労働者が4.1％で、このうち面接指導を受けなかった人は労働者全体の2.8％でした。該当する月がある場合は、申出の制度があることを知っておくことが大切です。
          </p>
          <p className="text-xs text-slate-500">出典：e-Gov法令検索「労働安全衛生法」第66条の8・第66条の10・附則第4条、「労働安全衛生規則」第52条の2・第52条の3、厚生労働省「こころの耳」ストレスチェック制度について（労働者数50人未満の事業場）（いずれも2026年11月30日確認）。</p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的な相談窓口</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            心身の不調が続く場合は、医療機関（精神科・心療内科など）や勤務先の産業医への相談をおすすめします。「こころの耳」では、精神科・心療内科などの医療機関の検索も案内されています。相談先に迷う場合は、次の公的な窓口を利用できます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>窓口</th>
                  <th className={th}>方法</th>
                  <th className={th}>受付時間など</th>
                  <th className={th}>主な注意事項</th>
                </tr>
              </thead>
              <tbody>
                {consultRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.how}</td>
                    <td className={td}>{r.time}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「こころの耳」相談窓口案内・電話相談・SNS相談・メール相談の各ページ、厚生労働省「電話相談窓口」、厚生労働省「総合労働相談コーナーのご案内」（いずれも2026年11月30日確認）。受付時間や番号は変更されることがあるため、ご利用前に各窓口の公式ページでご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            「こころの耳」の電話・SNS・メール相談は、所定の訓練を受けた産業カウンセラー等が対応する窓口で、病名の診断や治療方法の提示、ハラスメントに該当するかどうかの判断などには対応していないと案内されています。労働条件やハラスメントの問題は総合労働相談コーナー、体調そのものについては医療機関というように、相談の内容に応じて窓口を使い分けることが大切です。
          </p>
        </section>

        <section id="job-change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職先を検討する際に確認できること</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            統計で見たとおり、メンタルヘルス対策の体制は事業所によって差があります。転職先を検討する際に、面接やオファー面談で確認できる事項を当サイトで整理しました。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>ストレスチェックの実施の有無と、集団分析の結果を職場環境の改善に生かしているか（50人未満の事業場では令和10年4月1日まで努力義務です）</li>
            <li>産業医や保健師など、社内で相談できる専門職がいるか。外部の相談窓口（EAP）と契約しているか</li>
            <li>休職制度の期間と、職場復帰支援の手順が定められているか</li>
            <li>配属予定の部署の時間外労働の実績と、月80時間を超えた場合の面接指導の運用</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            労働時間や離職率などを公的なデータで確かめる方法は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link>、働き方を軸にした転職先の選び方は<Link href="/knowledge/work-life-balance/" className="text-blue-600 hover:underline">ワークライフバランス重視のIT転職</Link>でご説明しています。現在、心身の不調を感じている方は、転職活動よりも休息と相談を優先していただくことをおすすめします。休職と転職の判断の考え方は<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">燃え尽き症候群と転職判断</Link>をご覧ください。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数値をお読みいただく際の注意点</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7">
            <li><strong>産業別の集計であり、SEだけの値ではありません</strong>：情報通信業には通信業・放送業なども含まれます。IT企業以外で働く社内SEは、勤務先の業種の側に含まれます</li>
            <li><strong>事業所の割合は規模の影響を受けます</strong>：労働者数50人以上の事業所の割合は、情報通信業30.9％、産業計15.2％でした（第00-03表から当サイト算出）。規模が大きい事業所ほど該当者が1人でもいる割合は高くなるため、労働者に占める割合もあわせてご覧ください</li>
            <li><strong>個人調査は回答者数が限られます</strong>：個人調査の有効回答は全体で8,393人で、産業別の値は誤差を含みます</li>
            <li><strong>労災の件数は請求・認定に至った事案の数です</strong>：不調の発生件数そのものではありません</li>
            <li><strong>統計は個人のリスクを示すものではありません</strong>：統計は業界全体の傾向を示すもので、特定の人や企業に当てはまるとは限りません。体調についての判断は、医師などの専門家にご相談ください</li>
          </ol>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">働き方・メンタルに関する詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、SE・情報通信業のメンタルヘルス不調の実態を公的統計で確かめることに絞ってご説明しました。目的に応じて、次の記事もご覧ください。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>労働時間・残業・離職率と過労死等防止対策白書のIT産業の調査結果：<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link></li>
            <li>燃え尽きのサインと、休む・休職・転職の判断：<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">燃え尽き症候群と転職判断</Link></li>
            <li>転職そのものへの不安の整理の仕方：<Link href="/knowledge/anxiety/" className="text-blue-600 hover:underline">転職への不安との向き合い方</Link></li>
            <li>働き方を軸にした転職先の選び方：<Link href="/knowledge/work-life-balance/" className="text-blue-600 hover:underline">ワークライフバランス重視のIT転職</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年 労働安全衛生調査（実態調査）結果の概況」（2026年8月7日公表）：https://www.mhlw.go.jp/toukei/list/r07-46-50b.html</li>
            <li>同 結果の概要（事業所調査）：https://www.mhlw.go.jp/toukei/list/dl/r07-46-50_kekka-gaiyo01.pdf</li>
            <li>同 結果の概要（個人調査）：https://www.mhlw.go.jp/toukei/list/dl/r07-46-50_kekka-gaiyo02.pdf</li>
            <li>同 調査の概要：https://www.mhlw.go.jp/toukei/list/dl/r07-46-50_chousa-gaiyo.pdf</li>
            <li>同 事業所調査 第1-1表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464186</li>
            <li>同 事業所調査 第2表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464189</li>
            <li>同 事業所調査 第3表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464190</li>
            <li>同 事業所調査 第00-03表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464184</li>
            <li>同 個人調査 第1表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464245</li>
            <li>同 個人調査 第2-1表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464246</li>
            <li>同 個人調査 第2-2表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464247</li>
            <li>同 個人調査 第4表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464249</li>
            <li>厚生労働省「令和７年度『過労死等の労災補償状況』を公表します」（2026年7月15日）：https://www.mhlw.go.jp/stf/newpage_74476.html</li>
            <li>同 別添資料2「業務災害に係る精神障害に関する事案の労災補償状況」：https://www.mhlw.go.jp/content/11402000/001723467.pdf</li>
            <li>e-Gov法令検索「労働安全衛生法」：https://laws.e-gov.go.jp/law/347AC0000000057</li>
            <li>e-Gov法令検索「労働安全衛生規則」：https://laws.e-gov.go.jp/law/347M50002000032</li>
            <li>厚生労働省「こころの耳」ストレスチェック制度について（労働者数50人未満の事業場）：https://kokoro.mhlw.go.jp/etc/small-sc/</li>
            <li>厚生労働省「こころの耳」相談窓口案内：https://kokoro.mhlw.go.jp/agency/</li>
            <li>厚生労働省「こころの耳」働く人の「こころの耳電話相談」：https://kokoro.mhlw.go.jp/tel-soudan/</li>
            <li>厚生労働省「こころの耳」働く人の「こころの耳SNS相談」：https://kokoro.mhlw.go.jp/sns-soudan/</li>
            <li>厚生労働省「こころの耳」働く人の「こころの耳メール相談」：https://kokoro.mhlw.go.jp/mail-soudan/</li>
            <li>厚生労働省「電話相談窓口」（こころの健康相談統一ダイヤル）：https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/jisatsu/soudan_tel.html</li>
            <li>厚生労働省「総合労働相談コーナーのご案内」：https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "IT業界はブラックか｜労働時間・残業・離職率を公的統計で比較", href: "/knowledge/it-industry-working-conditions/" },
              { name: "エンジニアの燃え尽き症候群と転職判断", href: "/knowledge/burnout/" },
              { name: "転職への不安との向き合い方", href: "/knowledge/anxiety/" },
              { name: "ワークライフバランス重視のIT転職", href: "/knowledge/work-life-balance/" },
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
