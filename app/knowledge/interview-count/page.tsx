import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職の面接回数は平均何回？IT・通信は2〜3回が約67％、規模・業種別の回数と内定までの日数【2026年】";
const DESCRIPTION =
  "転職の面接回数を、マイナビの中途採用状況調査2026年版で整理しました。平均はWEB面接3.0回・対面2.8回です。IT・通信業は2〜3回が約67％を占めます。従業員規模・業種別の回数、内定までの日数、日程の立て方も掲載しています。";
const URL = "/knowledge/interview-count/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "it", label: "IT・通信業の面接回数の内訳" },
  { id: "size", label: "従業員規模・業種別の平均面接回数" },
  { id: "format", label: "1次・2次面接はWEBか対面か" },
  { id: "days", label: "応募から内定までの日数" },
  { id: "plan", label: "複数社を受けるときの面接数の見積もり" },
  { id: "meaning", label: "面接回数が少ない・多いときの見方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職の面接は普通何回ですか？",
    a: "2〜3回が中心です。マイナビの中途採用状況調査2026年版では、平均はWEB面接3.0回、対面面接2.8回でした。IT・通信・インターネット業では2〜3回の企業が約67％です。",
  },
  {
    q: "面接1回で内定が出る会社は危険ですか？",
    a: "回数だけでは判断できません。同調査では、従業員3〜50名の企業の38.8％が対面面接1回と答えています。業務内容、残業時間、給与の内訳を書面で確認してから判断してください。",
  },
  {
    q: "面接から内定まで何日かかりますか？",
    a: "同調査の平均では、1次面接から内定まではWEB面接で11.0日、対面面接で10.1日です。応募から内定承諾までは約1か月です。",
  },
  {
    q: "大企業は面接回数が多いですか？",
    a: "多い傾向があります。平均は従業員1,001名以上でWEB面接3.3回・対面3.2回、3〜50名でWEB面接2.7回・対面2.3回です。",
  },
];

export default function InterviewCountPage() {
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
          { name: "転職の面接回数" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">転職の面接回数は平均何回？IT・通信業の割合と内定までの日数</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職の面接回数は2〜3回が中心</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>中途採用の面接回数は平均でWEB面接3.0回、対面面接2.8回です。IT・通信・インターネット業では2〜3回の企業が約67％を占めます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・1回だけで決まる企業は、IT・通信業ではWEB面接10.9％・対面12.6％です。</li>
              <li>・4回以上の企業も、IT・通信業で約2割あります。</li>
              <li>・従業員3〜50名は平均2.3〜2.7回、1,001名以上は平均3.2〜3.3回で、規模が大きいほど多くなります。</li>
              <li>・応募から内定承諾までの平均は、WEB面接で31.5日、対面面接で30.2日です。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            このページの数値は、株式会社マイナビ「中途採用状況調査 2026年版（2025年実績）」（調査時期：2025年12月17日〜22日）によります。従業員3名以上の企業で中途採用を担当し、採用費用の管理・運用に携わる人事担当者1,500名の回答です。割合の合算は当サイトで行いました。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "株式会社マイナビ「中途採用状況調査 2026年版（2025年実績）」（2025年12月17日〜22日調査）",
            "割合の合算は当サイトで算出",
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

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT・通信業の面接回数の内訳</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT・通信・インターネット業と全業種の、面接回数の内訳は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">面接回数</th><th className="border border-slate-200 px-3 py-2 text-right">IT・通信（WEB）</th><th className="border border-slate-200 px-3 py-2 text-right">IT・通信（対面）</th><th className="border border-slate-200 px-3 py-2 text-right">全業種（WEB）</th><th className="border border-slate-200 px-3 py-2 text-right">全業種（対面）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">1回</td><td className="border border-slate-200 px-3 py-2 text-right">10.9％</td><td className="border border-slate-200 px-3 py-2 text-right">12.6％</td><td className="border border-slate-200 px-3 py-2 text-right">15.7％</td><td className="border border-slate-200 px-3 py-2 text-right">20.7％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">2回</td><td className="border border-slate-200 px-3 py-2 text-right">30.1％</td><td className="border border-slate-200 px-3 py-2 text-right">33.5％</td><td className="border border-slate-200 px-3 py-2 text-right">30.8％</td><td className="border border-slate-200 px-3 py-2 text-right">34.0％</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">3回</td><td className="border border-slate-200 px-3 py-2 text-right">36.5％</td><td className="border border-slate-200 px-3 py-2 text-right">34.1％</td><td className="border border-slate-200 px-3 py-2 text-right">29.6％</td><td className="border border-slate-200 px-3 py-2 text-right">26.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4回</td><td className="border border-slate-200 px-3 py-2 text-right">6.4％</td><td className="border border-slate-200 px-3 py-2 text-right">6.0％</td><td className="border border-slate-200 px-3 py-2 text-right">4.3％</td><td className="border border-slate-200 px-3 py-2 text-right">3.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5回</td><td className="border border-slate-200 px-3 py-2 text-right">7.1％</td><td className="border border-slate-200 px-3 py-2 text-right">6.6％</td><td className="border border-slate-200 px-3 py-2 text-right">9.2％</td><td className="border border-slate-200 px-3 py-2 text-right">6.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6回以上</td><td className="border border-slate-200 px-3 py-2 text-right">7.1％</td><td className="border border-slate-200 px-3 py-2 text-right">6.6％</td><td className="border border-slate-200 px-3 py-2 text-right">9.0％</td><td className="border border-slate-200 px-3 py-2 text-right">7.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">平均</td><td className="border border-slate-200 px-3 py-2 text-right">3.0回</td><td className="border border-slate-200 px-3 py-2 text-right">2.9回</td><td className="border border-slate-200 px-3 py-2 text-right">3.0回</td><td className="border border-slate-200 px-3 py-2 text-right">2.8回</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：株式会社マイナビ「中途採用状況調査 2026年版（2025年実績）」Q33。回答者数はIT・通信がWEB 156人・対面 182人、全業種がWEB 955人・対面 1,338人。「0回」の回答（0.5〜1.9％）は表から省いています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT・通信業で2回または3回と答えた割合は、WEB面接で66.6％、対面面接で67.6％です。全業種（60.4％・60.8％）より2〜3回に集中しています。一方、4回以上もWEB面接で20.6％、対面面接で19.2％あります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この調査の回数は、企業の担当者がおおよその平均として答えたものです。WEB面接と対面面接を組み合わせる企業もあるため、応募先の実際の回数は求人票や担当者への確認で把握してください。
          </p>
        </section>

        <section id="size" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">従業員規模・業種別の平均面接回数</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">従業員規模別</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">従業員数</th><th className="border border-slate-200 px-3 py-2 text-right">WEB面接</th><th className="border border-slate-200 px-3 py-2 text-right">対面面接</th><th className="border border-slate-200 px-3 py-2 text-right">1回で決まる割合（対面）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">3〜50名</td><td className="border border-slate-200 px-3 py-2 text-right">2.7回</td><td className="border border-slate-200 px-3 py-2 text-right">2.3回</td><td className="border border-slate-200 px-3 py-2 text-right">38.8％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">51〜300名</td><td className="border border-slate-200 px-3 py-2 text-right">2.7回</td><td className="border border-slate-200 px-3 py-2 text-right">2.5回</td><td className="border border-slate-200 px-3 py-2 text-right">24.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">301〜1,000名</td><td className="border border-slate-200 px-3 py-2 text-right">3.1回</td><td className="border border-slate-200 px-3 py-2 text-right">2.9回</td><td className="border border-slate-200 px-3 py-2 text-right">18.7％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1,001名以上</td><td className="border border-slate-200 px-3 py-2 text-right">3.3回</td><td className="border border-slate-200 px-3 py-2 text-right">3.2回</td><td className="border border-slate-200 px-3 py-2 text-right">9.7％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            従業員3〜50名の企業では、対面面接が1回で終わる割合が約4割です。1,001名以上では1割を下回り、4回以上が約25％（WEB面接25.9％・対面25.1％）になります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">業種別</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">業種</th><th className="border border-slate-200 px-3 py-2 text-right">WEB面接</th><th className="border border-slate-200 px-3 py-2 text-right">対面面接</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">IT・通信・インターネット</td><td className="border border-slate-200 px-3 py-2 text-right">3.0回</td><td className="border border-slate-200 px-3 py-2 text-right">2.9回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">メーカー</td><td className="border border-slate-200 px-3 py-2 text-right">2.9回</td><td className="border border-slate-200 px-3 py-2 text-right">2.8回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">商社</td><td className="border border-slate-200 px-3 py-2 text-right">4.0回</td><td className="border border-slate-200 px-3 py-2 text-right">3.4回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">金融・保険・コンサルティング</td><td className="border border-slate-200 px-3 py-2 text-right">3.5回</td><td className="border border-slate-200 px-3 py-2 text-right">3.5回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">不動産・建設・設備・住宅関連</td><td className="border border-slate-200 px-3 py-2 text-right">3.1回</td><td className="border border-slate-200 px-3 py-2 text-right">2.9回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">流通・小売・フードサービス</td><td className="border border-slate-200 px-3 py-2 text-right">3.1回</td><td className="border border-slate-200 px-3 py-2 text-right">2.4回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">医療・福祉・介護</td><td className="border border-slate-200 px-3 py-2 text-right">2.9回</td><td className="border border-slate-200 px-3 py-2 text-right">2.4回</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">運輸・交通・物流・倉庫</td><td className="border border-slate-200 px-3 py-2 text-right">2.8回</td><td className="border border-slate-200 px-3 py-2 text-right">2.5回</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 Q33。商社のWEB面接は45人、医療・福祉・介護のWEB面接は77人の回答のため、数値は目安です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            社内SEとして金融機関や商社を受ける場合は、IT企業より面接が0.5〜1回ほど多い前提で日程を組むと余裕ができます。
          </p>
        </section>

        <section id="format" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">1次・2次面接はWEBか対面か</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT・通信業では、1次面接の半分以上をWEBで行う企業が76.0％です。2次面接では61.7％に下がり、対面の割合が増えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">区分</th><th className="border border-slate-200 px-3 py-2 text-right">1次面接：WEBが50％以上</th><th className="border border-slate-200 px-3 py-2 text-right">2次面接：WEBが50％以上</th><th className="border border-slate-200 px-3 py-2 text-right">2次面接がない</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">IT・通信・インターネット</td><td className="border border-slate-200 px-3 py-2 text-right">76.0％</td><td className="border border-slate-200 px-3 py-2 text-right">61.7％</td><td className="border border-slate-200 px-3 py-2 text-right">4.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">全業種</td><td className="border border-slate-200 px-3 py-2 text-right">65.2％</td><td className="border border-slate-200 px-3 py-2 text-right">55.2％</td><td className="border border-slate-200 px-3 py-2 text-right">9.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">従業員3〜50名</td><td className="border border-slate-200 px-3 py-2 text-right">43.1％</td><td className="border border-slate-200 px-3 py-2 text-right">31.8％</td><td className="border border-slate-200 px-3 py-2 text-right">23.2％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">従業員1,001名以上</td><td className="border border-slate-200 px-3 py-2 text-right">76.7％</td><td className="border border-slate-200 px-3 py-2 text-right">64.7％</td><td className="border border-slate-200 px-3 py-2 text-right">2.9％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 Q29。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            在職中の場合、1次面接は昼休みや終業後のWEB面接で調整しやすく、2次以降は移動を伴う対面を想定しておくと安全です。WEB面接の通信環境は<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link>に整理しています。
          </p>
        </section>

        <section id="days" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">応募から内定までの日数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接回数が気になる理由の一つは、転職活動の期間です。同じ調査では、応募から内定承諾までは平均で約1か月です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">段階</th><th className="border border-slate-200 px-3 py-2 text-right">WEB面接</th><th className="border border-slate-200 px-3 py-2 text-right">対面面接</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">応募〜面接</td><td className="border border-slate-200 px-3 py-2 text-right">12.1日</td><td className="border border-slate-200 px-3 py-2 text-right">12.1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">1次面接〜内定</td><td className="border border-slate-200 px-3 py-2 text-right">11.0日</td><td className="border border-slate-200 px-3 py-2 text-right">10.1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">内定通知〜承諾</td><td className="border border-slate-200 px-3 py-2 text-right">8.9日</td><td className="border border-slate-200 px-3 py-2 text-right">8.4日</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">応募〜内定承諾の合計</td><td className="border border-slate-200 px-3 py-2 text-right">31.5日</td><td className="border border-slate-200 px-3 py-2 text-right">30.2日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：同調査 Q33。段階ごとに回答数が異なるため、各段階の和と合計は一致しません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1次面接から内定までは平均10〜11日です。面接が3回ある企業では、1次面接の後におおむね週1回以上のペースで次の面接が入る計算になります。1次面接の時点で、2週間先までの候補日を3つ以上用意しておくと調整が進めやすくなります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            退職日から逆算した全体の予定は<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">転職活動のスケジュール</Link>、回答を待ってもらう方法は<Link href="/knowledge/offer-deadline/" className="text-blue-600 hover:underline">内定承諾の期限</Link>をご覧ください。
          </p>
        </section>

        <section id="plan" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">複数社を受けるときの面接数の見積もり</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            マイナビの「中途採用・転職総括レポート（2026年版）」に掲載された「転職活動実態調査（2025年）」では、転職者の活動量は、応募が平均13.6件、面接が平均3.8件、内定が平均2.3件でした。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            1社あたり2〜3回の面接がある企業を3社並行すると、面接は最大で6〜9回です。在職中は、次の順に確認すると予定の重なりを減らせます。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>応募時に、面接の回数と各回の形式（WEB・対面）を求人票または担当者に確認します。</li>
            <li>技術課題や適性検査が別の日にあるかを確認します。面接回数には含まれないことがあります。</li>
            <li>最終面接の時期がそろうよう、選考の長い企業から先に応募します。</li>
            <li>内定の回答期限を確認し、他社の最終面接の日程を伝えて調整を相談します。</li>
          </ol>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">担当者への確認の例文</h3>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            選考の流れについて確認させてください。<br />面接は何回を予定されていますでしょうか。<br />また、各回の形式（オンライン・対面）と、最終面接までのおおよその期間を伺えますと幸いです。
          </blockquote>
        </section>

        <section id="meaning" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接回数が少ない・多いときの見方</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>1回で内定が出た場合</strong>：従業員3〜50名では対面1回が38.8％あり、回数だけで問題のある企業とは判断できません。業務内容・残業・給与の内訳を書面で確認し、足りなければ面談を依頼します。</li>
            <li><strong>4回以上ある場合</strong>：IT・通信業でも約2割あります。各回の面接官と目的を尋ねると、準備する内容を絞れます。</li>
            <li><strong>予定より増えた場合</strong>：増えた理由は企業によって異なり、合否を示すものとは限りません。追加の面接で確認したい点を担当者に尋ねます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            書面での条件確認は<Link href="/knowledge/offer-meeting/" className="text-blue-600 hover:underline">オファー面談</Link>、技術面接の準備は<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接対策</Link>で扱っています。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月17日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>株式会社マイナビ「中途採用状況調査 2026年版（2025年実績）」：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/03/tyutosaiyouzyoukyou2026.pdf</a></li>
            <li>株式会社マイナビ「中途採用・転職総括レポート（2026年版）」：<a href="https://career-research.mynavi.jp/wp-content/uploads/2026/06/2026career-report.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://career-research.mynavi.jp/wp-content/uploads/2026/06/2026career-report.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Web面接の対策", href: "/knowledge/web-interview/" },
              { name: "技術面接対策", href: "/knowledge/tech-interview/" },
              { name: "転職活動のスケジュール", href: "/knowledge/timeline/" },
              { name: "面接結果の連絡待ち", href: "/knowledge/interview-result-waiting/" },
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
