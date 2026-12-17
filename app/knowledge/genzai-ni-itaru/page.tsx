import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "履歴書の「現在に至る」「以上」の書き方｜在職中・退職予定・離職中・派遣の記入例【2026年】";
const DESCRIPTION =
  "履歴書の「現在に至る」と「以上」の書き方を、厚生労働省・ハローワークの「応募書類の作り方」（令和8年5月発行）で整理しました。在職中・退職予定・契約満了予定・離職中・派遣・個人事業主の記入例と、書く位置を掲載しています。";
const URL = "/knowledge/genzai-ni-itaru/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "rule", label: "公的資料に書かれているルール" },
  { id: "example", label: "状況別の記入例" },
  { id: "position", label: "「以上」を書く位置と行の使い方" },
  { id: "mistake", label: "間違えやすい点" },
  { id: "doc", label: "職務経歴書での書き方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "「現在に至る」と「以上」は両方必要ですか？",
    a: "在職中の場合は両方書きます。「現在に至る」は在職中であること、「以上」は記載の終わりを示します。離職中の場合は「以上」だけを書きます。",
  },
  {
    q: "「以上」はどこに書きますか？",
    a: "職歴の最後の行に、右寄せで書きます。厚生労働省・ハローワークの記入例では、免許・資格欄の最後にも入っています。",
  },
  {
    q: "退職が決まっている場合はどう書きますか？",
    a: "「現在に至る（令和○年○月末退職予定）」と書く方法が、厚生労働省・ハローワークの「応募書類の作り方」に示されています。",
  },
  {
    q: "「現在に至る」と「在職中」はどちらが正しいですか？",
    a: "公的資料に示されているのは「現在に至る」です。「などと記載します」と案内されているため、在職中であることが伝われば他の表記が誤りになるとは限りません。",
  },
];

export default function GenzaiNiItaruPage() {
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
          { name: "「現在に至る」「以上」の書き方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">履歴書の「現在に至る」「以上」の書き方と記入例</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月17日 | 公式資料の確認日: 2026年12月17日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】在職中は「現在に至る」、職歴の最後に「以上」</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>在職中の場合は職歴の最後の行に「現在に至る」と書き、その下に「以上」と書いて職歴を締めます。離職中の場合は「現在に至る」を書かず、退職の行の下に「以上」と書きます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・退職日が決まっている場合は「現在に至る（令和○年○月末退職予定）」と書けます。</li>
              <li>・有期契約の場合は「現在に至る（令和○年○月末契約期間満了見込）」と書けます。</li>
              <li>・「以上」は職歴の最後に書きます。公的な記入例では、免許・資格の最後にも入っています。</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            このページは、厚生労働省職業安定局・都道府県労働局・ハローワークが発行する「応募書類の作り方」（令和8年5月発行）の記載にもとづいています。記入例は、同資料の書き方に沿って当サイトが作成した架空の例です。
          </p>

        <DataNote
          surveyedAt="2026年12月17日"
          sources={[
            "厚生労働省職業安定局・都道府県労働局・ハローワーク「応募書類の作り方」（令和8年5月発行）",
            "記入例は当サイトが作成した架空の例",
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

        <section id="rule" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公的資料に書かれているルール</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">語</th><th className="border border-slate-200 px-3 py-2 text-left">書く場面</th><th className="border border-slate-200 px-3 py-2 text-left">位置</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">現在に至る</td><td className="border border-slate-200 px-3 py-2">在職中の場合</td><td className="border border-slate-200 px-3 py-2">職歴の最後の行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">現在に至る（令和○年○月末退職予定）</td><td className="border border-slate-200 px-3 py-2">在職中で退職日が決まっている場合</td><td className="border border-slate-200 px-3 py-2">職歴の最後の行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">現在に至る（令和○年○月末契約期間満了見込）</td><td className="border border-slate-200 px-3 py-2">契約社員などで満了日が決まっている場合</td><td className="border border-slate-200 px-3 py-2">職歴の最後の行</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">以上</td><td className="border border-slate-200 px-3 py-2">在職中・離職中を問わない</td><td className="border border-slate-200 px-3 py-2">職歴の記載の最後</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省職業安定局ほか「応募書類の作り方」（令和8年5月発行）の「職歴」「在職中の場合の記載方法」。位置の整理は当サイトによります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同資料は「現在に至る」の表記を「などと記載します」と案内しています。一字一句が決められているわけではなく、在職中であることと退職の予定が伝わる書き方であれば差し支えないと読み取れます。
          </p>
        </section>

        <section id="example" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">状況別の記入例</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">在職中（退職日は未定）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年</th><th className="border border-slate-200 px-3 py-2 text-left">月</th><th className="border border-slate-200 px-3 py-2 text-left">学歴・職歴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">職歴</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">平成30</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">株式会社○○ 入社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">システム開発部にて業務システムの設計・開発を担当</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和5</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">同部 チームリーダーに昇格</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">現在に至る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">以上（右寄せ）</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">在職中（退職日が決まっている）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年</th><th className="border border-slate-200 px-3 py-2 text-left">月</th><th className="border border-slate-200 px-3 py-2 text-left">学歴・職歴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和2</td><td className="border border-slate-200 px-3 py-2">10</td><td className="border border-slate-200 px-3 py-2">株式会社○○ 入社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">現在に至る（令和9年3月末退職予定）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">以上（右寄せ）</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">離職中</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年</th><th className="border border-slate-200 px-3 py-2 text-left">月</th><th className="border border-slate-200 px-3 py-2 text-left">学歴・職歴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和2</td><td className="border border-slate-200 px-3 py-2">10</td><td className="border border-slate-200 px-3 py-2">株式会社○○ 入社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">令和8</td><td className="border border-slate-200 px-3 py-2">11</td><td className="border border-slate-200 px-3 py-2">株式会社○○ 一身上の都合により退職</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">以上（右寄せ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            離職中の場合、最後の会社を退職しているため「現在に至る」は書きません。退職後に職業訓練を受けている場合は、訓練の入所を記載する方法が同資料に示されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">派遣社員として就業中</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年</th><th className="border border-slate-200 px-3 py-2 text-left">月</th><th className="border border-slate-200 px-3 py-2 text-left">学歴・職歴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和6</td><td className="border border-slate-200 px-3 py-2">4</td><td className="border border-slate-200 px-3 py-2">株式会社○○（派遣元）に派遣登録</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">株式会社△△にて、派遣社員としてインフラ運用業務に従事</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">現在に至る（令和9年3月末契約期間満了見込）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">以上（右寄せ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣元と派遣先の書き分けは<Link href="/knowledge/rirekisho-haken/" className="text-blue-600 hover:underline">履歴書の職歴欄の派遣の書き方</Link>で詳しく扱っています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">個人事業主・フリーランス</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年</th><th className="border border-slate-200 px-3 py-2 text-left">月</th><th className="border border-slate-200 px-3 py-2 text-left">学歴・職歴</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">令和4</td><td className="border border-slate-200 px-3 py-2">7</td><td className="border border-slate-200 px-3 py-2">個人事業主として開業（Webアプリケーションの受託開発）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">現在に至る</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2"></td><td className="border border-slate-200 px-3 py-2">以上（右寄せ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            同資料では、個人事業主の仕事には「開業」「廃業」、会社経営者には「設立」「解散」の語を使うと案内しています。学校・病院・官公庁など会社以外の勤務先では「勤務」または「入職」と「退職」を使います。
          </p>
        </section>

        <section id="position" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「以上」を書く位置と行の使い方</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>「現在に至る」の次の行に、右寄せで「以上」と書きます。</li>
            <li>公的な記入例では、職歴欄と免許・資格欄のそれぞれの最後に「以上」が入っています。</li>
            <li>学歴と職歴を1つの欄に続けて書く様式では、学歴の最後ではなく、職歴の最後に書きます。</li>
            <li>行が足りない場合に「現在に至る」と「以上」を同じ行に書くことについて、同資料に記載はありません。可能であれば業務内容の行をまとめ、行を分けます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            「以上」には、ここで記載が終わることを示す役割があります。書き忘れだけで不採用になると示した公的資料は、当サイトでは確認できていません。提出前に見直す項目の一つとして扱ってください。
          </p>
        </section>

        <section id="mistake" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">間違えやすい点</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">間違いやすい例</th><th className="border border-slate-200 px-3 py-2 text-left">直し方</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">離職中なのに「現在に至る」と書く</td><td className="border border-slate-200 px-3 py-2">退職の行を書き、その下に「以上」と書きます。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">在職中で「現在に至る」がなく、入社の行で終わる</td><td className="border border-slate-200 px-3 py-2">在職中か離職中か判別できないため、「現在に至る」を加えます。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">「以上」の後に職歴を書き足す</td><td className="border border-slate-200 px-3 py-2">「以上」は最後の行に移します。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">退職予定日を書いた後に日付が変わった</td><td className="border border-slate-200 px-3 py-2">最新の予定に直した履歴書を使い、提出済みの場合は担当者に連絡します。</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アルバイトの雇用形態を書かない</td><td className="border border-slate-200 px-3 py-2">「入社（アルバイト）」のように雇用形態を添えます。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            在職中であることを事実と異なる形で書くと、入社手続きの書類と食い違う原因になります。事実と異なる記載の扱いは<Link href="/knowledge/career-history-falsification/" className="text-blue-600 hover:underline">経歴詐称</Link>で整理しています。
          </p>
        </section>

        <section id="doc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職務経歴書での書き方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職務経歴書では、在籍期間を「2020年10月〜現在」のように書く形式が広く使われています。履歴書の「現在に至る」と在籍状況が一致しているかを確認してください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            履歴書全体の欄と書き方は<Link href="/knowledge/rirekisho-template/" className="text-blue-600 hover:underline">エンジニアの履歴書テンプレート</Link>、職務経歴書は<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>をご覧ください。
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
            <li>厚生労働省職業安定局ほか「応募書類の作り方」（令和8年5月発行）：<a href="https://www.hellowork.mhlw.go.jp/doc/oubosyorui_pamphlet.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.hellowork.mhlw.go.jp/doc/oubosyorui_pamphlet.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "エンジニアの履歴書テンプレート", href: "/knowledge/rirekisho-template/" },
              { name: "履歴書の派遣の書き方", href: "/knowledge/rirekisho-haken/" },
              { name: "履歴書の封筒の書き方", href: "/knowledge/rirekisho-envelope/" },
              { name: "退職理由の伝え方", href: "/knowledge/resignation-reason/" },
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
