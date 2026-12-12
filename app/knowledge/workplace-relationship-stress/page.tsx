import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "職場の人間関係のストレス｜感じる人の割合を性別・年齢別に比較、転職理由での順位と相談窓口【2026年】";
const DESCRIPTION =
  "厚生労働省の令和7年労働安全衛生調査では、強いストレスがある労働者の32.9％が対人関係を挙げ、30代女性では44.4％で最多でした。性別・年齢別の比較表（当サイト集計）、転職理由での順位、公的な相談窓口をご説明します。";
const URL = "/knowledge/workplace-relationship-stress/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "sources-overview", label: "本記事で使用する公的統計" },
  { id: "gender-age", label: "性別・年齢別に見た対人関係のストレス（当サイト集計）" },
  { id: "attributes", label: "就業形態・勤続年数・職種別の比較" },
  { id: "job-change", label: "転職理由としての「職場の人間関係」（雇用動向調査）" },
  { id: "consult-data", label: "ストレスを相談できる相手がいる人の割合" },
  { id: "disputes", label: "労働局に寄せられた「いじめ・嫌がらせ」の相談件数" },
  { id: "law", label: "パワハラ防止の措置義務（労働施策総合推進法第31条）" },
  { id: "consult", label: "公的な相談窓口" },
  { id: "before-change", label: "転職を考える前に整理しておくこと" },
  { id: "caution", label: "数値をお読みいただく際の注意点" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "職場の人間関係でストレスを感じている人は、どのくらいいますか？",
    a: "厚生労働省「令和7年 労働安全衛生調査（実態調査）」では、仕事や職業生活に関する強い不安・悩み・ストレスを感じる事柄がある労働者は67.5％で、そのうち32.9％が内容（主なもの3つ以内）として「対人関係（セクハラ・パワハラを含む）」を挙げました。労働者全体を100とすると22.2％で、おおむね4〜5人に1人に当たります。内容の10項目の中では、「仕事の量」「仕事の失敗、責任の発生等」（いずれも39.5％）に次ぐ3番目です。",
  },
  {
    q: "人間関係のストレスを感じやすいのは、どの年代ですか？",
    a: "同調査で強いストレスがある労働者のうち対人関係を挙げた割合は、30〜39歳が37.1％、40〜49歳が36.8％と高く、20〜29歳は26.1％でした。性別では女性37.6％、男性29.1％で、30〜39歳の女性では44.4％と、ストレスの内容の10項目の中で最も高い値でした（当サイト集計）。個人調査の回答者は全体で8,393人のため、性別・年齢別の値は目安としてご覧ください。",
  },
  {
    q: "人間関係を理由に転職する人は多いのですか？",
    a: "厚生労働省「令和7年 雇用動向調査」では、転職入職者が前職を辞めた理由のうち「職場の人間関係が好ましくなかった」は男性8.9％、女性11.5％でした。「その他の個人的理由」「その他の理由（出向等を含む）」を除く11項目で並べると、男性は3番目、女性は2番目に多い理由です（当サイト集計）。年齢階級別では、男性の45〜49歳・55〜59歳、女性の40〜44歳・55〜59歳で最も多い理由になっています。",
  },
  {
    q: "職場のいじめやパワハラは、どこに相談できますか？",
    a: "勤務先の相談窓口のほか、都道府県労働局や労働基準監督署内などに設置されている総合労働相談コーナー（全国378か所、予約不要・無料）で相談できます。いじめ・嫌がらせ、パワハラを含むあらゆる労働問題が対象です。心身の不調については、厚生労働省「こころの耳」の電話相談（0120-565-455）・SNS相談・メール相談を利用できます。ただし、こころの耳の相談窓口では、ハラスメントに該当するかどうかの判断には対応していないと案内されています。",
  },
  {
    q: "会社にパワハラの相談をしたことで、不利益な扱いを受けることはありますか？",
    a: "労働施策総合推進法第31条第2項は、労働者がパワハラの相談を行ったことや、事業主による相談への対応に協力した際に事実を述べたことを理由として、解雇その他不利益な取扱いをしてはならないと定めています。同法第36条第2項・第37条第2項は、都道府県労働局長に紛争解決の援助を求めたことや調停を申請したことを理由とする不利益な取扱いも禁止しています。なお、この条文は2026年10月1日の改正法施行前は第30条の2でした。",
  },
  {
    q: "転職の面接で、退職理由が人間関係だと伝えてもよいですか？",
    a: "公的統計から、退職理由の伝え方が採否に与える影響を読み取ることはできません。一般的には、前職への不満をそのまま述べるよりも、次の職場で求める働き方として伝える方法が用いられています。具体的な言い換えの例は、当サイトの「退職理由の伝え方」の記事でご説明しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト集計：令和7年 労働安全衛生調査（実態調査）個人調査 第1表（その1・その2）から抜き出し（2026年12月12日）
// stress=強いストレスがある（労働者計=100）、b=対人関係（強いストレスがある労働者=100）、a=対人関係（労働者計=100）、rank=ストレスの内容10項目中の順位（その2の値で当サイトが順位付け）
const genderAgeRows: { label: string; stress: string; b: string; a: string; rank: string; top: string; hl?: boolean }[] = [
  { label: "労働者計", stress: "67.5", b: "32.9", a: "22.2", rank: "3位", top: "仕事の量・仕事の失敗、責任の発生等（各39.5）", hl: true },
  { label: "男性 計", stress: "67.9", b: "29.1", a: "19.7", rank: "4位", top: "仕事の失敗、責任の発生等（39.5）" },
  { label: "男性 20〜29歳", stress: "67.9", b: "20.7", a: "14.1", rank: "4位", top: "仕事の失敗、責任の発生等（55.8）" },
  { label: "男性 30〜39歳", stress: "77.1", b: "32.4", a: "25.0", rank: "3位", top: "仕事の失敗、責任の発生等（48.3）" },
  { label: "男性 40〜49歳", stress: "75.1", b: "34.4", a: "25.8", rank: "4位", top: "仕事の失敗、責任の発生等（36.2）" },
  { label: "男性 50〜59歳", stress: "68.2", b: "26.3", a: "17.9", rank: "6位", top: "仕事の質（44.6）" },
  { label: "男性 60歳以上", stress: "39.1", b: "24.7", a: "9.7", rank: "5位", top: "仕事の失敗、責任の発生等（42.8）" },
  { label: "女性 計", stress: "66.9", b: "37.6", a: "25.2", rank: "3位", top: "仕事の量（44.6）" },
  { label: "女性 20〜29歳", stress: "75.5", b: "30.4", a: "23.0", rank: "3位", top: "仕事の量（65.9）" },
  { label: "女性 30〜39歳", stress: "59.3", b: "44.4", a: "26.4", rank: "1位", top: "対人関係（44.4）", hl: true },
  { label: "女性 40〜49歳", stress: "67.0", b: "40.1", a: "26.9", rank: "2位", top: "仕事の量（44.1）" },
  { label: "女性 50〜59歳", stress: "62.9", b: "39.3", a: "24.7", rank: "2位", top: "仕事の量（40.4）" },
  { label: "女性 60歳以上", stress: "76.2", b: "31.2", a: "23.8", rank: "2位", top: "仕事の失敗、責任の発生等（37.3）" },
];

// 同上。男女計の年齢階級別
const ageRows: { label: string; stress: string; b: string; a: string; rank: string }[] = [
  { label: "20〜29歳", stress: "72.0", b: "26.1", a: "18.8", rank: "3位" },
  { label: "30〜39歳", stress: "69.0", b: "37.1", a: "25.6", rank: "3位" },
  { label: "40〜49歳", stress: "71.5", b: "36.8", a: "26.3", rank: "2位" },
  { label: "50〜59歳", stress: "66.0", b: "31.5", a: "20.8", rank: "3位" },
  { label: "60歳以上", stress: "54.5", b: "28.5", a: "15.5", rank: "2位" },
];

// 同上。就業形態・経験年数・職種・産業
const attrRows: { group: string; label: string; stress: string; b: string; a: string; rank: string }[] = [
  { group: "就業形態", label: "正社員", stress: "69.1", b: "32.5", a: "22.5", rank: "3位" },
  { group: "就業形態", label: "契約社員", stress: "58.8", b: "37.8", a: "22.2", rank: "1位" },
  { group: "就業形態", label: "パートタイム労働者", stress: "61.7", b: "38.5", a: "23.8", rank: "1位" },
  { group: "就業形態", label: "派遣労働者", stress: "53.5", b: "30.1", a: "16.1", rank: "4位" },
  { group: "現在の会社での経験年数", label: "1年未満", stress: "54.1", b: "43.3", a: "23.4", rank: "2位" },
  { group: "現在の会社での経験年数", label: "1年以上3年未満", stress: "61.2", b: "31.1", a: "19.0", rank: "3位" },
  { group: "現在の会社での経験年数", label: "10年以上", stress: "71.0", b: "32.0", a: "22.7", rank: "4位" },
  { group: "職種", label: "専門的・技術的職業従事者", stress: "73.3", b: "24.5", a: "18.0", rank: "4位" },
  { group: "職種", label: "事務従事者", stress: "54.0", b: "37.1", a: "20.0", rank: "2位" },
  { group: "産業", label: "情報通信業", stress: "55.5", b: "25.4", a: "14.1", rank: "4位" },
];

// 当サイト集計：令和7年 雇用動向調査 表5（2026年12月12日）。
// 順位は「その他の個人的理由」「その他の理由（出向等を含む）」を除く11項目の中での順位
const reasonRows: { label: string; m: string; mr: string; f: string; fr: string }[] = [
  { label: "計", m: "8.9", mr: "3位", f: "11.5", fr: "2位" },
  { label: "20〜24歳", m: "10.3", mr: "3位", f: "10.3", fr: "2位" },
  { label: "25〜29歳", m: "10.7", mr: "3位", f: "10.5", fr: "3位" },
  { label: "30〜34歳", m: "5.9", mr: "6位", f: "10.6", fr: "2位" },
  { label: "35〜39歳", m: "9.5", mr: "4位", f: "8.3", fr: "3位" },
  { label: "40〜44歳", m: "7.3", mr: "6位", f: "15.4", fr: "1位" },
  { label: "45〜49歳", m: "13.3", mr: "1位", f: "11.2", fr: "2位" },
  { label: "50〜54歳", m: "7.9", mr: "3位", f: "8.9", fr: "3位" },
  { label: "55〜59歳", m: "14.4", mr: "1位", f: "16.5", fr: "1位" },
];

// 令和7年 労働安全衛生調査 個人調査 第2-1表（労働者計=100、複数回答）
const consultDataRows: { item: string; all: string; m: string; f: string }[] = [
  { item: "ストレスを相談できる人がいる", all: "94.8", m: "92.5", f: "97.7" },
  { item: "　うち 家族・友人", all: "70.9", m: "65.7", f: "77.3" },
  { item: "　うち 上司", all: "60.5", m: "61.6", f: "59.1" },
  { item: "　うち 同僚", all: "59.3", m: "53.0", f: "67.0" },
  { item: "　うち 人事労務担当者", all: "10.2", m: "11.9", f: "8.1" },
  { item: "　うち 産業医", all: "6.7", m: "8.1", f: "5.0" },
  { item: "　うち 事業場が契約した外部機関のカウンセラー、「こころの耳電話相談等」の相談窓口", all: "2.3", m: "2.5", f: "2.1" },
  { item: "ストレスを相談できる人はいない", all: "3.6", m: "5.3", f: "1.6" },
];

// 令和7年度 個別労働紛争解決制度の施行状況【参考】第1表
const disputeRows: { year: string; n: string; share: string; note?: string }[] = [
  { year: "平成28年度", n: "70,917", share: "22.8" },
  { year: "令和元年度", n: "87,570", share: "25.5" },
  { year: "令和3年度", n: "86,034", share: "24.4" },
  { year: "令和4年度", n: "69,932", share: "22.1", note: "パワハラの相談を別集計に変更" },
  { year: "令和5年度", n: "60,125", share: "19.1" },
  { year: "令和6年度", n: "54,987", share: "17.4" },
  { year: "令和7年度", n: "55,614", share: "17.0" },
];

const consultRows = [
  { name: "総合労働相談コーナー（都道府県労働局）", how: "面談・電話", time: "土・日・祝日・年末年始（12月29日〜1月3日）は閉庁", note: "いじめ・嫌がらせ、パワハラなどあらゆる分野の労働問題が対象です。全国378か所、予約不要・無料です。労働局長による助言・指導やあっせんの案内も受けられます" },
  { name: "働く人の「こころの耳電話相談」（厚生労働省）", how: "電話 0120-565-455", time: "平日17時〜22時（受付21時50分まで）、土日10時〜16時（受付15時50分まで）。祝日・振替休日・年末年始を除く", note: "2026年1月から、発信者番号を非通知とする電話は受け付けていません。病名の診断、ハラスメントに該当するかどうかの判断などには対応していません" },
  { name: "働く人の「こころの耳SNS相談」（厚生労働省）", how: "LINE（友だち登録が必要）", time: "平日17時〜22時（受付21時30分まで）、土日10時〜16時（受付15時30分まで）。祝日・振替休日・年末年始を除く", note: "1回の相談時間は最大60分が目安とされています" },
  { name: "働く人の「こころの耳メール相談」（厚生労働省）", how: "専用フォーム", time: "24時間受付、1週間以内に回答", note: "緊急の対応が必要な相談には応じていません" },
];

export default function WorkplaceRelationshipStressPage() {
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
          { name: "職場の人間関係のストレス" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          職場の人間関係のストレス｜感じる人の割合を性別・年齢別に比較、転職理由での順位と相談窓口
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】職場の人間関係でストレスを感じている人の割合</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省「令和7年 労働安全衛生調査（実態調査）」では、強い不安・悩み・ストレスを感じる事柄がある労働者（67.5％）のうち32.9％が、その内容として「対人関係（セクハラ・パワハラを含む）」を挙げました。労働者全体に対しては22.2％で、ストレスの内容の10項目の中で3番目に多い値です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・性別では女性37.6％、男性29.1％で、30〜39歳の女性では44.4％と、10項目の中で最も多い内容でした（当サイト集計）</li>
              <li>・現在の会社での経験年数が1年未満の人では43.3％と、勤続年数の区分の中で最も高い値でした</li>
              <li>・「令和7年 雇用動向調査」では、転職入職者が前職を辞めた理由のうち「職場の人間関係が好ましくなかった」は男性8.9％・女性11.5％で、具体的な理由の中で男性3番目・女性2番目でした（当サイト集計）</li>
              <li>・都道府県労働局への民事上の個別労働紛争の相談では、「いじめ・嫌がらせ」が令和7年度に55,614件で、14年連続で最多でした</li>
              <li>・相談先として、総合労働相談コーナー（予約不要・無料）や厚生労働省「こころの耳」の電話・SNS・メール相談があります</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、厚生労働省の「労働安全衛生調査（実態調査）」「雇用動向調査」「個別労働紛争解決制度の施行状況」をもとに、職場の人間関係によるストレスを、性別・年齢・就業形態の違い、転職理由としての位置づけ、相談の状況の3つの側面から整理しました。性別・年齢別の順位付けと比較表は、e-Statの統計表から当サイトで集計したものです。産業別（情報通信業と全産業）のメンタルヘルス不調の比較は<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link>でご説明しています。本記事は統計と制度をご紹介するもので、医学的な診断や、個別の事案がハラスメントに当たるかどうかの判断は行っていません。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "厚生労働省「令和7年 労働安全衛生調査（実態調査）」個人調査 第1表・第2-1表（e-Stat、2026年8月7日公開）",
            "厚生労働省「令和7年 雇用動向調査結果の概要」表5",
            "厚生労働省「令和7年度個別労働紛争解決制度の施行状況」（2026年7月7日公表）",
            "厚生労働省「令和7年度の都道府県労働局雇用環境・均等部（室）における雇用均等関係法令の施行状況について」",
            "e-Gov法令API v2「労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律」",
            "厚生労働省「こころの耳」、厚生労働省「総合労働相談コーナーのご案内」、厚生労働省「あかるい職場応援団」",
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

        <section id="sources-overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">本記事で使用する公的統計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働安全衛生調査（実態調査）の個人調査は、常用労働者10人以上の民営事業所から抽出した事業所で働く労働者約18,000人を対象とした調査です。令和7年調査の有効回答は8,393人（有効回答率45.2％）で、調査時点は原則として2025年10月31日です。仕事や職業生活に関する強い不安・悩み・ストレスを感じる事柄があるかどうかと、ある場合はその内容（主なもの3つ以内）を尋ねています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この調査で「人間関係」に当たる項目は「対人関係（セクハラ・パワハラを含む）」です。値には2つの見方があり、e-Statの第1表は次の2通りで公表されています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>強いストレスがある労働者を100とした割合</strong>（第1表その2）：ストレスを抱えている人のうち、何割が対人関係を挙げたか。本記事の「32.9％」はこの値です</li>
            <li><strong>労働者全体を100とした割合</strong>（第1表その1）：ストレスの有無にかかわらず、全労働者のうち何割が対人関係の強いストレスを抱えているか。本記事の「22.2％」はこの値です</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            転職理由は「雇用動向調査」の転職入職者（入職者のうち、入職前1年間に就業経験のある人）が前職を辞めた理由、相談件数は都道府県労働局の「個別労働紛争解決制度の施行状況」を用いています。
          </p>
        </section>

        <section id="gender-age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">性別・年齢別に見た対人関係のストレス（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            第1表のその1・その2から、性別・年齢階級ごとに「強いストレスがある人の割合」「対人関係を挙げた人の割合（2つの見方）」を抜き出し、ストレスの内容10項目（仕事の量、仕事の質、対人関係、役割・地位の変化等、仕事の失敗・責任の発生等、顧客・取引先等からのクレーム、事故や災害の体験、雇用の安定性、会社の将来性、その他）の中で対人関係が何番目に多いかを当サイトで順位付けしました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>区分</th>
                  <th className={`${th} text-right`}>強いストレスがある（労働者計＝100、％）</th>
                  <th className={`${th} text-right`}>対人関係（強いストレスがある人＝100、％）</th>
                  <th className={`${th} text-right`}>対人関係（労働者計＝100、％）</th>
                  <th className={th}>10項目中の順位（当サイト集計）</th>
                  <th className={th}>最も多い内容（強いストレスがある人＝100、％）</th>
                </tr>
              </thead>
              <tbody>
                {genderAgeRows.map((r) => (
                  <tr key={r.label} className={r.hl ? "bg-slate-50 font-medium" : undefined}>
                    <td className={td}>{r.label}</td>
                    <td className={`${td} text-right`}>{r.stress}</td>
                    <td className={`${td} text-right`}>{r.b}</td>
                    <td className={`${td} text-right`}>{r.a}</td>
                    <td className={td}>{r.rank}</td>
                    <td className={td}>{r.top}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 労働安全衛生調査（実態調査）」個人調査 第1表「事業所規模・産業・性、年齢階級・就業形態・経験年数・職種・勤務形態・深夜業務の有無、仕事や職業生活に関する強い不安、悩み、ストレスの有無及び内容（主なもの３つ以内）別労働者割合」（e-Stat、2026年8月7日公開）。「対人関係」は調査票の「対人関係（セクハラ・パワハラを含む。）」です。順位は第1表その2の値で当サイトが付けたもので、同率は同順位としています。20歳未満と年齢不明は回答者が少ないため掲載を省略しました。数値はいずれもe-Statの公表値です（2026年12月12日、当サイト集計）。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">男女計の年齢階級別</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階級</th>
                  <th className={`${th} text-right`}>強いストレスがある（％）</th>
                  <th className={`${th} text-right`}>対人関係（強いストレスがある人＝100、％）</th>
                  <th className={`${th} text-right`}>対人関係（労働者計＝100、％）</th>
                  <th className={th}>10項目中の順位（当サイト集計）</th>
                </tr>
              </thead>
              <tbody>
                {ageRows.map((r) => (
                  <tr key={r.label}>
                    <td className={td}>{r.label}</td>
                    <td className={`${td} text-right`}>{r.stress}</td>
                    <td className={`${td} text-right`}>{r.b}</td>
                    <td className={`${td} text-right`}>{r.a}</td>
                    <td className={td}>{r.rank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：同上（第1表その1・その2、性別「計」の年齢階級別の行）。順位は当サイトによるものです。</p>

          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            表からは、次の点が読み取れます。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li><strong>30代・40代で高い</strong>：対人関係を挙げた人の割合（強いストレスがある人＝100）は30〜39歳37.1％、40〜49歳36.8％で、20〜29歳（26.1％）より10ポイント以上高い値でした。労働者全体に対しても、30代・40代は約4人に1人（25.6％・26.3％）に当たります</li>
            <li><strong>女性のほうが高い</strong>：女性37.6％、男性29.1％で、8.5ポイントの差がありました（当サイト算出）。女性は40代以降の各年齢階級でも2位で、30〜39歳では1位です</li>
            <li><strong>若い年代では「仕事の失敗」「仕事の量」が上位</strong>：20〜29歳では、男性は仕事の失敗・責任の発生等（55.8％）、女性は仕事の量（65.9％）が最も多く、対人関係は男性4位・女性3位でした</li>
          </ul>
        </section>

        <section id="attributes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">就業形態・勤続年数・職種別の比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ第1表から、就業形態・現在の会社での経験年数・職種・産業（情報通信業）の主な区分を抜き出しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>分類</th>
                  <th className={th}>区分</th>
                  <th className={`${th} text-right`}>強いストレスがある（％）</th>
                  <th className={`${th} text-right`}>対人関係（強いストレスがある人＝100、％）</th>
                  <th className={`${th} text-right`}>対人関係（労働者計＝100、％）</th>
                  <th className={th}>10項目中の順位（当サイト集計）</th>
                </tr>
              </thead>
              <tbody>
                {attrRows.map((r) => (
                  <tr key={r.group + r.label}>
                    <td className={td}>{r.group}</td>
                    <td className={td}>{r.label}</td>
                    <td className={`${td} text-right`}>{r.stress}</td>
                    <td className={`${td} text-right`}>{r.b}</td>
                    <td className={`${td} text-right`}>{r.a}</td>
                    <td className={td}>{r.rank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 労働安全衛生調査（実態調査）」個人調査 第1表（その1・その2）。経験年数は現在の会社での経験年数の区分で、3年以上10年未満の区分は掲載を省略しています（3年以上5年未満28.7％、5年以上10年未満35.5％、いずれも強いストレスがある人＝100）。順位は当サイトによるものです（2026年12月12日、当サイト集計）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            契約社員とパートタイム労働者では、対人関係が10項目の中で最も多い内容でした。また、現在の会社での経験年数が1年未満の人では、強いストレスがある人のうち43.3％が対人関係を挙げており、「仕事の失敗、責任の発生等」（54.1％）に次いで2番目でした。転職した直後は、新しい職場での人間関係がストレスの要因になりやすいことがうかがえます。職種別では、専門的・技術的職業従事者は24.5％で、仕事の量（51.1％）や仕事の失敗・責任の発生等（42.4％）を挙げる人が多い結果でした。情報通信業は25.4％で、産業計（32.9％）を下回っています。
          </p>
        </section>

        <section id="job-change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職理由としての「職場の人間関係」（雇用動向調査）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年 雇用動向調査」は、2025年1年間の転職入職者について、前職を辞めた理由別の割合を男女・年齢階級別に公表しています。「職場の人間関係が好ましくなかった」の割合と、「その他の個人的理由」「その他の理由（出向等を含む）」を除く11項目の中での順位を当サイトで整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年齢階級</th>
                  <th className={`${th} text-right`}>男性（％）</th>
                  <th className={th}>男性の順位（当サイト集計）</th>
                  <th className={`${th} text-right`}>女性（％）</th>
                  <th className={th}>女性の順位（当サイト集計）</th>
                </tr>
              </thead>
              <tbody>
                {reasonRows.map((r) => (
                  <tr key={r.label} className={r.label === "計" ? "bg-slate-50 font-medium" : undefined}>
                    <td className={td}>{r.label}</td>
                    <td className={`${td} text-right`}>{r.m}</td>
                    <td className={td}>{r.mr}</td>
                    <td className={`${td} text-right`}>{r.f}</td>
                    <td className={td}>{r.fr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 雇用動向調査結果の概要」表5「転職入職者が前職を辞めた理由別割合」（図表 xlsx）。転職入職者のうち前職雇用者で調査時在籍者について集計したもので、理由不詳を含む合計を100とした割合です。11項目は、仕事の内容に興味を持てなかった、能力・個性・資格を生かせなかった、職場の人間関係が好ましくなかった、会社の将来が不安だった、給料等収入が少なかった、労働時間・休日等の労働条件が悪かった、結婚、出産・育児、介護・看護、定年・契約期間の満了、会社都合です。順位は当サイトによるものです（2026年12月12日、当サイト集計）。19歳以下と60歳以上は掲載を省略しました。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            男性全体では、定年・契約期間の満了（16.1％）、給料等収入が少なかった（9.9％）に次いで3番目、女性全体では、労働時間・休日等の労働条件が悪かった（12.9％）に次いで2番目でした。年齢階級別に見ると、男性の45〜49歳（13.3％）・55〜59歳（14.4％）と、女性の40〜44歳（15.4％）・55〜59歳（16.5％）では、人間関係が11項目の中で最も多い理由です。前年（令和6年）と比べると、男性は9.0％から8.9％、女性は11.7％から11.5％で、ほぼ横ばいでした。
          </p>
          <p className="text-slate-600 leading-relaxed">
            なお、表5は理由別の割合の合計が100％となる形で公表されており、人間関係と給料など複数の理由が重なっている場合の実態までは読み取れません。面接での退職理由の伝え方は<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>でご説明しています。
          </p>
        </section>

        <section id="consult-data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ストレスを相談できる相手がいる人の割合</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働安全衛生調査の第2-1表から、仕事や職業生活に関するストレスを相談できる人の有無と、相談できる相手（複数回答）を男女別に抜き出しました。値はいずれも労働者全体を100とした割合です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={`${th} text-right`}>労働者計（％）</th>
                  <th className={`${th} text-right`}>男性（％）</th>
                  <th className={`${th} text-right`}>女性（％）</th>
                </tr>
              </thead>
              <tbody>
                {consultDataRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={`${td} text-right`}>{r.all}</td>
                    <td className={`${td} text-right`}>{r.m}</td>
                    <td className={`${td} text-right`}>{r.f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年 労働安全衛生調査（実態調査）」個人調査 第2-1表「事業所規模・産業・性、年齢階級・就業形態・経験年数・職種・勤務形態・深夜業務の有無、仕事や職業生活に関するストレスを相談できる人の有無及び相談できる人（複数回答）別労働者割合」（e-Stat、2026年8月7日公開、2026年12月12日確認）。相談できる相手は主なものを抜き出しており、合計は100％になりません。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            相談できる人がいる労働者は94.8％で、相手は家族・友人（70.9％）、上司（60.5％）、同僚（59.3％）が中心でした。一方、事業場が契約した外部機関のカウンセラーや「こころの耳電話相談等」の相談窓口を挙げた人は2.3％にとどまっています。相談できる人はいないと答えた人は男性5.3％、女性1.6％でした。人間関係の悩みは、相手が上司や同僚である場合に職場内で相談しにくいことがあるため、次の章以降で職場の外の公的な相談先をご紹介します。
          </p>
        </section>

        <section id="disputes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働局に寄せられた「いじめ・嫌がらせ」の相談件数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省「令和7年度個別労働紛争解決制度の施行状況」によると、令和7年度に全国の総合労働相談コーナーに寄せられた相談は119万8,010件で、このうち民事上の個別労働関係紛争の相談は27万7,053件でした。相談内容別では「いじめ・嫌がらせ」が55,614件（前年度比1.1％増）で、14年連続で最も多い内容です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年度</th>
                  <th className={`${th} text-right`}>「いじめ・嫌がらせ」の相談件数（件）</th>
                  <th className={`${th} text-right`}>内訳延べ相談件数に占める割合（％）</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {disputeRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={`${td} text-right`}>{r.n}</td>
                    <td className={`${td} text-right`}>{r.share}</td>
                    <td className={td}>{r.note ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年度個別労働紛争解決制度の施行状況」【参考】第1表「民事上の個別労働関係紛争相談件数の推移（相談内容別）」（2026年7月7日公表）から一部の年度を抜き出しました。割合は、1回の相談で複数の内容にまたがる場合にそれぞれ計上した内訳延べ件数（令和7年度327,359件）に占める割合です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            令和4年度以降の件数の減少には、集計方法の変更が影響しています。令和4年4月に改正労働施策総合推進法が全面施行されたことに伴い、同法に規定する職場のパワーハラスメントに関する相談は同法に基づいて対応・集計されることになり、「いじめ・嫌がらせ」の件数には計上されていません。同じ令和7年度の「令和7年度の都道府県労働局雇用環境・均等部（室）における雇用均等関係法令の施行状況」では、労働施策総合推進法に関する相談80,969件のうち、パワーハラスメントに関するものが77,514件でした。ハラスメントの種類別の相談件数と3年間の推移は<Link href="/knowledge/harassment-types/" className="text-blue-600 hover:underline">ハラスメントの種類一覧</Link>でご紹介しています。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">パワハラ防止の措置義務（労働施策総合推進法第31条）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職場の人間関係のうち、上司などからのパワーハラスメントについては、事業主に防止のための措置が義務付けられています。e-Gov法令API（v2）で2026年12月12日時点の現行条文を確認したところ、令和7年法律第63号による改正（2026年10月1日施行）で条文番号が変わり、従来の第30条の2は第31条になっています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>第31条第1項</strong>：事業主は、職場において行われる優越的な関係を背景とした言動であって、業務上必要かつ相当な範囲を超えたものにより、雇用する労働者の就業環境が害されることのないよう、労働者からの相談に応じ、適切に対応するために必要な体制の整備その他の雇用管理上必要な措置を講じなければなりません</li>
            <li><strong>第31条第2項</strong>：労働者が相談を行ったことや、事業主による相談への対応に協力した際に事実を述べたことを理由として、解雇その他不利益な取扱いをしてはなりません</li>
            <li><strong>第32条第4項</strong>：労働者も、他の労働者に対する言動に必要な注意を払うとともに、事業主の講ずる措置に協力するよう努めなければならないとされています</li>
            <li><strong>第36条・第37条</strong>：パワハラに関する労働者と事業主の紛争について、都道府県労働局長による紛争解決の援助（助言・指導・勧告）と、紛争調整委員会による調停を利用できます。援助を求めたことや調停を申請したことを理由とする不利益な取扱いも禁止されています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            同じ改正により、顧客や取引先などの言動に起因する問題（いわゆるカスタマーハラスメント）についても、事業主に相談体制の整備などの措置が義務付けられました（第33条）。統計上の「対人関係」には、職場内の上司・同僚との関係のほか、このような社外の相手との関係も含まれ得る点にご注意ください。なお、法律上のパワハラに当たらない人間関係の不和（同僚との相性など）は、この措置義務の直接の対象ではありません。
          </p>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令API v2「労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律」（昭和41年法律第132号）2026年12月12日時点（改正法：令和7年法律第63号、施行日2026年10月1日）第31条・第32条・第33条・第36条・第37条。2026年9月30日時点の条文では、同じ内容が第30条の2に置かれていることを確認しました（2026年12月12日確認）。</p>
        </section>

        <section id="consult" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的な相談窓口</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職場のいじめ・嫌がらせやパワハラなど、労働問題としての相談は総合労働相談コーナー、心身の不調や悩みそのものについては「こころの耳」というように、相談の内容に応じて窓口が分かれています。体調の不良が続く場合は、医療機関（精神科・心療内科など）や勤務先の産業医への相談をおすすめします。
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
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「総合労働相談コーナーのご案内」、厚生労働省「こころの耳」電話相談・SNS相談・メール相談の各ページ（いずれも2026年12月12日確認）。受付時間や番号は変更されることがあるため、ご利用前に各窓口の公式ページでご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省のハラスメント対策の総合情報サイト「あかるい職場応援団」では、このほかの相談先として、都道府県労働委員会・都道府県庁の個別労働紛争のあっせん、法テラス（日本司法支援センター）、法務局の「みんなの人権110番」が案内されています。公務員の方の相談は、総合労働相談コーナーではなく、人事院や各地方公共団体の人事委員会（公平委員会）などの窓口が担当します。
          </p>
        </section>

        <section id="before-change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職を考える前に整理しておくこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            人間関係のストレスが転職を考えるきっかけになることは、雇用動向調査の結果からも読み取れます。一方で、統計では現在の会社での経験年数が1年未満の人ほど対人関係を挙げる割合が高く、転職によって人間関係の悩みがなくなるとは限りません。当サイトでは、転職を判断する前に次の点を整理しておくことをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>事実を記録する</strong>：「あかるい職場応援団」は、総合労働相談コーナーに相談する際、ハラスメントだと感じたことが起こった日時、場所、言われたことや強要されたこと、相手、その場にいた人を整理して持参するとよいと案内しています</li>
            <li><strong>社内の相談窓口・人事・産業医を確認する</strong>：パワハラについては、事業主に相談体制の整備が義務付けられています（労働施策総合推進法第31条第1項）。部署の異動などで解決できる場合もあります</li>
            <li><strong>社外の窓口を使う</strong>：社内で相談しにくい場合は、総合労働相談コーナーで労働局長による助言・指導やあっせんの案内を受けられます</li>
            <li><strong>体調を優先する</strong>：心身の不調がある場合は、転職活動よりも休息と医療機関への相談を優先してください。休職と転職の判断は<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">燃え尽き症候群と転職判断</Link>でご説明しています</li>
          </ol>
          <p className="text-slate-600 leading-relaxed">
            なお、ハラスメントなどにより離職した場合、雇用保険では特定受給資格者として扱われることがあります。離職理由と給付制限の関係は<Link href="/knowledge/igan-taishoku/" className="text-blue-600 hover:underline">依願退職とは</Link>の記事でご説明しています。実際の離職理由はハローワークが個別の事情をもとに判断します。
          </p>
        </section>

        <section id="caution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数値をお読みいただく際の注意点</h2>
          <ol className="list-decimal pl-6 text-slate-600 leading-7">
            <li><strong>個人調査は回答者数が限られます</strong>：労働安全衛生調査の個人調査の有効回答は8,393人で、性別・年齢別などの細かい区分の値は誤差を含みます。目安としてご覧ください</li>
            <li><strong>「対人関係」にはセクハラ・パワハラが含まれます</strong>：調査票の項目は「対人関係（セクハラ・パワハラを含む）」で、同僚との不和からハラスメントまで幅広い内容を含みます。また、ストレスの内容は主なもの3つ以内の回答です</li>
            <li><strong>転職理由は合計100％の内訳です</strong>：雇用動向調査の前職を辞めた理由は、複数の理由が重なる場合の実態を表すものではありません</li>
            <li><strong>相談件数は集計方法の変更の影響を受けます</strong>：令和4年度以降、パワハラの相談は「いじめ・嫌がらせ」とは別に集計されています</li>
            <li><strong>統計は個人の状況を示すものではありません</strong>：個別の事案がハラスメントに当たるかどうかや、体調についての判断は、労働局や医師などの専門家にご相談ください</li>
          </ol>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>法律で防止措置が義務付けられたハラスメントの種類と相談件数：<Link href="/knowledge/harassment-types/" className="text-blue-600 hover:underline">ハラスメントの種類一覧</Link></li>
            <li>情報通信業と全産業のメンタルヘルス不調の比較：<Link href="/knowledge/se-mental-health/" className="text-blue-600 hover:underline">SEのメンタルヘルス不調の実態</Link></li>
            <li>休む・休職・転職の判断：<Link href="/knowledge/burnout/" className="text-blue-600 hover:underline">燃え尽き症候群と転職判断</Link></li>
            <li>面接・退職時の退職理由の伝え方：<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月12日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「令和7年 労働安全衛生調査（実態調査）結果の概況」：https://www.mhlw.go.jp/toukei/list/r07-46-50b.html</li>
            <li>同 調査の概要：https://www.mhlw.go.jp/toukei/list/dl/r07-46-50_chousa-gaiyo.pdf</li>
            <li>同 個人調査 第1表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464245</li>
            <li>同 個人調査 第2-1表（e-Stat）：https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464246</li>
            <li>厚生労働省「令和7年 雇用動向調査結果の概要」：https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/index.html</li>
            <li>同 転職入職者の状況（PDF）：https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-03.pdf</li>
            <li>同 図表（xlsx）：https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/zuhyo.xlsx</li>
            <li>厚生労働省「「令和７年度個別労働紛争解決制度の施行状況」を公表します」（2026年7月7日）：https://www.mhlw.go.jp/stf/houdou/newpage_00235.html</li>
            <li>同 資料（PDF）：https://www.mhlw.go.jp/content/11909000/001719720.pdf</li>
            <li>厚生労働省「令和７年度の都道府県労働局雇用環境・均等部（室）における雇用均等関係法令の施行状況について」（PDF）：https://www.mhlw.go.jp/content/11900000/001730947.pdf</li>
            <li>e-Gov法令API v2「労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律」：https://laws.e-gov.go.jp/api/2/law_data/341AC0000000132?asof=2026-12-12</li>
            <li>e-Gov法令検索「労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律」：https://laws.e-gov.go.jp/law/341AC0000000132</li>
            <li>厚生労働省「総合労働相談コーナーのご案内」：https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</li>
            <li>厚生労働省「こころの耳」働く人の「こころの耳電話相談」：https://kokoro.mhlw.go.jp/tel-soudan/</li>
            <li>厚生労働省「こころの耳」働く人の「こころの耳SNS相談」：https://kokoro.mhlw.go.jp/sns-soudan/</li>
            <li>厚生労働省「こころの耳」働く人の「こころの耳メール相談」：https://kokoro.mhlw.go.jp/mail-soudan/</li>
            <li>厚生労働省「あかるい職場応援団」相談窓口のご案内：https://www.no-harassment.mhlw.go.jp/inquiry-counter/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "ハラスメントの種類一覧｜法律で防止措置が義務づけられた6種類と相談件数", href: "/knowledge/harassment-types/" },
              { name: "SEのメンタルヘルス不調の実態｜情報通信業と全産業を公的統計で比較", href: "/knowledge/se-mental-health/" },
              { name: "エンジニアの燃え尽き症候群と転職判断", href: "/knowledge/burnout/" },
              { name: "退職理由の伝え方【面接・退職時の本音と建前】", href: "/knowledge/resignation-reason/" },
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
