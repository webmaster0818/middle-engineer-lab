import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "PHPの資格一覧｜PHP8技術者認定試験の初級・準上級・上級の違いと受験料、合格に必要な正答数【2026年】";
const DESCRIPTION =
  "PHPの資格を、PHP技術者認定機構と試験会場の公式情報で整理します。PHP8技術者認定試験の初級・準上級・上級の受験料、合格ライン、出題割合から求めた問題数の目安、徳丸試験やZendの認定との違いを表で比較します。";
const URL = "/knowledge/php-certification/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "list", label: "PHPに関する資格の一覧" },
  { id: "novice", label: "PHP8技術者認定初級試験の出題範囲" },
  { id: "expert", label: "上級・準上級試験の違いと出題範囲" },
  { id: "version", label: "試験で使われるPHPの版と実務の版の違い" },
  { id: "related", label: "徳丸試験・Zendの認定との違い" },
  { id: "choose", label: "経験別の選び方" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "PHPの資格に有効期限はありますか？",
    a: "PHP技術者認定機構のFAQでは、認定自体に有効期限はないと案内されています。試験が終了した場合も、合格者への認定は機構が存続する限り有効とされています。",
  },
  {
    q: "不合格の場合、すぐに再受験できますか？",
    a: "2回目の受験には制限がありません。3回目以降は、前回の試験日から7日間（168時間）受験できない決まりです。",
  },
  {
    q: "合否はいつ分かりますか？",
    a: "試験の終了直後に判定され、試験結果レポートを受け取れます。合格認定証は4〜6週間以内に郵送されると案内されています。",
  },
  {
    q: "履歴書にはどのように書けばよいですか？",
    a: "試験会場の公式ページに「PHP8技術者認定初級試験 合格」「PHP8技術者認定準上級試験 合格」「PHP8技術者認定上級試験 合格」という記載例があります。",
  },
  {
    q: "PHPの資格は国家資格ですか？",
    a: "国家資格ではなく、一般社団法人BOSS-CON JAPANのPHP技術者認定機構が主催する民間資格です。",
  },
];

export default function PhpCertificationPage() {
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
          { name: "PHPの資格" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">PHPの資格一覧｜PHP8技術者認定試験の初級・準上級・上級の違いと受験料</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月30日 | 公式資料の確認日: 2026年12月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】PHPの資格</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>日本語で受験できるPHPの代表的な資格は、PHP技術者認定機構の「PHP8技術者認定試験」です。初級と上級／準上級の2つの試験があり、受験料は初級が13,200円、上級／準上級が16,500円（いずれも税込）です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・初級は40問中28問、上級は30問中21問の正解が合格の目安です。上級試験で15〜20問の場合は「準上級」の認定になります（当サイト計算）</li>
              <li>・認定に有効期限はありません</li>
              <li>・試験はPHP 8.0を前提に作られています。PHP 8.0の公式サポートは2023年11月に終了しているため、実務で使う新しい版の変更点は別に学ぶ必要があります</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、試験を選ぶときに確認したい受験料・合格ライン・出題範囲を1つの表にまとめ、学習の順番をご説明します。
          </p>

        <DataNote
          surveyedAt="2026年12月30日"
          sources={[
            "PHP技術者認定機構の試験概要・各試験ページ・FAQ",
            "オデッセイ コミュニケーションズの試験案内（受験料・再受験の規則）",
            "問題数の目安、合格に必要な正答数、税込の受験料の一部は当サイトが計算しました。",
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">PHPに関する資格の一覧</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">試験</th><th className="border border-slate-200 px-3 py-2 text-left">ITSSレベル</th><th className="border border-slate-200 px-3 py-2 text-left">問題数・時間</th><th className="border border-slate-200 px-3 py-2 text-left">合格ライン</th><th className="border border-slate-200 px-3 py-2 text-left">受験料（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">PHP8技術者認定 初級</td><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2">40問・60分</td><td className="border border-slate-200 px-3 py-2">70％以上</td><td className="border border-slate-200 px-3 py-2">13,200円（学割6,600円）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP8技術者認定 準上級</td><td className="border border-slate-200 px-3 py-2">2</td><td className="border border-slate-200 px-3 py-2">上級と同じ試験</td><td className="border border-slate-200 px-3 py-2">50％以上70％未満</td><td className="border border-slate-200 px-3 py-2">上級と同じ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP8技術者認定 上級</td><td className="border border-slate-200 px-3 py-2">3</td><td className="border border-slate-200 px-3 py-2">30問・120分</td><td className="border border-slate-200 px-3 py-2">70％以上</td><td className="border border-slate-200 px-3 py-2">16,500円（学割8,250円）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHP8技術者認定ウィザード</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">上級と同じ試験</td><td className="border border-slate-200 px-3 py-2">85％以上（1,275点以上）</td><td className="border border-slate-200 px-3 py-2">上級と同じ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ウェブ・セキュリティ基礎試験（徳丸基礎試験）</td><td className="border border-slate-200 px-3 py-2">1</td><td className="border border-slate-200 px-3 py-2">40問・60分</td><td className="border border-slate-200 px-3 py-2">70％以上</td><td className="border border-slate-200 px-3 py-2">11,000円</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ウェブ・セキュリティ実務知識試験（徳丸実務試験）</td><td className="border border-slate-200 px-3 py-2">記載なし</td><td className="border border-slate-200 px-3 py-2">50問・75分</td><td className="border border-slate-200 px-3 py-2">70％以上</td><td className="border border-slate-200 px-3 py-2">13,200円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.phpexam.jp/summary" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">PHP技術者認定機構</a>、<a href="https://cbt.odyssey-com.co.jp/phpexam/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">オデッセイ コミュニケーションズ</a>。徳丸試験の受験料は、公式の税抜表示に消費税10％を加えて当サイトが計算しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            いずれも民間資格で、PHPの仕事に就くために取得が義務づけられているものではありません。試験は、全国のオデッセイ コミュニケーションズのCBTテストセンターでほぼ通年実施されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            機構の試験一覧にはPHP5・PHP7の試験も掲載されていますが、試験会場の案内ページで現在表示されているのはPHP8の2試験です（2026年12月30日確認）。これから受験する場合は、PHP8の試験が候補になります。
          </p>
        </section>

        <section id="novice" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">PHP8技術者認定初級試験の出題範囲</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            初級は、PHPプログラミングの基本知識を問う試験です。書籍『独習PHP 第4版』（翔泳社）の章ごとに出題割合が公表されています。40問に掛け合わせて、問題数の目安を計算しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">章</th><th className="border border-slate-200 px-3 py-2 text-right">出題割合</th><th className="border border-slate-200 px-3 py-2 text-right">40問に換算した目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">第10章 オブジェクト指向構文</td><td className="border border-slate-200 px-3 py-2 text-right">17.5％</td><td className="border border-slate-200 px-3 py-2 text-right">7.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第4章 制御構文</td><td className="border border-slate-200 px-3 py-2 text-right">13.8％</td><td className="border border-slate-200 px-3 py-2 text-right">5.5問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第2章 PHPの基本</td><td className="border border-slate-200 px-3 py-2 text-right">12.5％</td><td className="border border-slate-200 px-3 py-2 text-right">5.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第3章 演算子</td><td className="border border-slate-200 px-3 py-2 text-right">10.0％</td><td className="border border-slate-200 px-3 py-2 text-right">4.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第8章 リクエスト情報</td><td className="border border-slate-200 px-3 py-2 text-right">10.0％</td><td className="border border-slate-200 px-3 py-2 text-right">4.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第5章 組み込み関数</td><td className="border border-slate-200 px-3 py-2 text-right">8.8％</td><td className="border border-slate-200 px-3 py-2 text-right">3.5問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第6章 ユーザー定義関数</td><td className="border border-slate-200 px-3 py-2 text-right">7.5％</td><td className="border border-slate-200 px-3 py-2 text-right">3.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第7章 標準クラスライブラリ</td><td className="border border-slate-200 px-3 py-2 text-right">7.5％</td><td className="border border-slate-200 px-3 py-2 text-right">3.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第9章 データベース連携</td><td className="border border-slate-200 px-3 py-2 text-right">5.0％</td><td className="border border-slate-200 px-3 py-2 text-right">2.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第11章 高度なプログラミング</td><td className="border border-slate-200 px-3 py-2 text-right">5.0％</td><td className="border border-slate-200 px-3 py-2 text-right">2.0問</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">第1章 イントロダクション</td><td className="border border-slate-200 px-3 py-2 text-right">2.5％</td><td className="border border-slate-200 px-3 py-2 text-right">1.0問</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出題割合は<a href="https://www.phpexam.jp/summary/novice8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">公式の試験ページ</a>によります。問題数は当サイトの計算で、実際の出題数とは異なる場合があります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            最も割合が大きいのは、オブジェクト指向構文です。第2〜4章の基本文法と第10章を合わせると53.8％になり、この4つの章の理解が合否を左右すると考えられます。1問に使える時間は平均90秒です。
          </p>
        </section>

        <section id="expert" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">上級・準上級試験の違いと出題範囲</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上級と準上級は別々の試験ではなく、同じ試験の正答率によって認定が分かれます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">正答率</th><th className="border border-slate-200 px-3 py-2 text-left">30問中の正答数の目安</th><th className="border border-slate-200 px-3 py-2 text-left">認定</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">85％以上</td><td className="border border-slate-200 px-3 py-2">26問以上</td><td className="border border-slate-200 px-3 py-2">上級＋ウィザードの呼称</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">70％以上</td><td className="border border-slate-200 px-3 py-2">21問以上</td><td className="border border-slate-200 px-3 py-2">上級</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50％以上70％未満</td><td className="border border-slate-200 px-3 py-2">15〜20問</td><td className="border border-slate-200 px-3 py-2">準上級</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">50％未満</td><td className="border border-slate-200 px-3 py-2">14問以下</td><td className="border border-slate-200 px-3 py-2">不合格</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">正答数は当サイトの計算です。</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">出題範囲</th><th className="border border-slate-200 px-3 py-2 text-right">出題割合</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">言語リファレンス</td><td className="border border-slate-200 px-3 py-2 text-right">49.6％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基本的な関数</td><td className="border border-slate-200 px-3 py-2 text-right">30.0％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">セキュリティ</td><td className="border border-slate-200 px-3 py-2 text-right">13.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">インストールと設定</td><td className="border border-slate-200 px-3 py-2 text-right">3.3％</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">機能</td><td className="border border-slate-200 px-3 py-2 text-right">3.3％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：<a href="https://www.phpexam.jp/summary/expert8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">PHP8上級/準上級試験</a>。公表されている割合を合計すると99.5％になります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            主教材は、市販の書籍ではなくPHPの公式マニュアルです。1問に使える時間は平均4分で、初級の2.7倍に当たります。マニュアルの内容を正確に読み解く力が問われる試験といえます。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">試験で使われるPHPの版と実務の版の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式の案内では、特に明記がない場合、試験で使用するPHPは「8.0.*」とされています。一方、PHP公式サイトのサポート状況は次のとおりです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">PHPの版</th><th className="border border-slate-200 px-3 py-2 text-left">リリース日</th><th className="border border-slate-200 px-3 py-2 text-left">セキュリティサポートの終了日</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">8.0（試験の前提）</td><td className="border border-slate-200 px-3 py-2">—</td><td className="border border-slate-200 px-3 py-2">2023年11月26日（終了済み）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.2</td><td className="border border-slate-200 px-3 py-2">2022年12月8日</td><td className="border border-slate-200 px-3 py-2">2026年12月31日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.3</td><td className="border border-slate-200 px-3 py-2">2023年11月23日</td><td className="border border-slate-200 px-3 py-2">2027年12月31日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.4</td><td className="border border-slate-200 px-3 py-2">2024年11月21日</td><td className="border border-slate-200 px-3 py-2">2028年12月31日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.5</td><td className="border border-slate-200 px-3 py-2">2025年11月20日</td><td className="border border-slate-200 px-3 py-2">2029年12月31日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">8.6</td><td className="border border-slate-200 px-3 py-2">2026年11月19日</td><td className="border border-slate-200 px-3 py-2">2030年12月31日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：PHP公式サイト（<a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">サポート中の版</a>・<a href="https://www.php.net/eol.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">終了した版</a>）。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            基本文法の多くは新しい版でも共通していますが、8.1以降に追加された機能は、試験の学習だけでは補えません。実務や転職活動に向けては、試験対策と合わせて、サポート中の版で動く成果物を用意する方法が考えられます。文法の基礎は<Link href="/knowledge/php-basics/" className="text-blue-600 hover:underline">PHPの基礎</Link>で、フレームワークは<Link href="/knowledge/laravel/" className="text-blue-600 hover:underline">Laravel</Link>の記事で解説しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">徳丸試験・Zendの認定との違い</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li><strong>徳丸基礎試験</strong>：Webアプリケーションの脆弱性に関する試験です。40問のうち27問が、機能別のセキュリティバグ（SQLインジェクション、クロスサイトスクリプティングなど）から出題されます。公式ページの合格率は72.8％（2023年10月時点）です</li>
            <li><strong>徳丸実務試験</strong>：同じ書籍を主教材とし、脆弱性診断や対策まで範囲が広がります。公式ページの合格率は64.8％（2023年10月時点）です。前提知識として、PHP7初級試験の合格レベルが推奨されています</li>
            <li><strong>Zend PHP Certified Engineer</strong>：Perforce社のZendが提供する認定です。公式ページでは、PHP 8.4までの内容を扱うと案内されています</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            PHP8技術者認定試験については、確認した公式の試験ページに合格率の記載がありませんでした。脆弱性の代表例は、<Link href="/knowledge/sql-injection/" className="text-blue-600 hover:underline">SQLインジェクションの記事</Link>で実際のコードを使って説明しています。
          </p>
        </section>

        <section id="choose" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">経験別の選び方</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">候補になる試験</th><th className="border border-slate-200 px-3 py-2 text-left">理由</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">PHPを学び始めた段階</td><td className="border border-slate-200 px-3 py-2">初級</td><td className="border border-slate-200 px-3 py-2">教材と出題範囲が1冊の書籍に対応している</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">PHPの実務経験がある</td><td className="border border-slate-200 px-3 py-2">上級／準上級</td><td className="border border-slate-200 px-3 py-2">70％に届かない場合も、50％以上で準上級の認定を得られる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">Webアプリケーションの開発を担当している</td><td className="border border-slate-200 px-3 py-2">徳丸基礎試験</td><td className="border border-slate-200 px-3 py-2">言語の知識に加えて、脆弱性の知識を示せる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">幅広いIT知識を示したい</td><td className="border border-slate-200 px-3 py-2">基本情報技術者試験</td><td className="border border-slate-200 px-3 py-2">国家試験で、PHP以外の分野も対象になる</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            資格の有無だけで採否が決まるとは限りません。PHPの求人や年収の情報は、<Link href="/skill/php/" className="text-blue-600 hover:underline">PHPエンジニアの転職ガイド</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>PHP技術者認定機構「試験概要」：<a href="https://www.phpexam.jp/summary" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpexam.jp/summary</a></li>
            <li>同「PHP8初級試験」：<a href="https://www.phpexam.jp/summary/novice8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpexam.jp/summary/novice8</a></li>
            <li>同「PHP8上級/準上級試験」：<a href="https://www.phpexam.jp/summary/expert8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpexam.jp/summary/expert8</a></li>
            <li>同「PHP技術者認定ウィザード」：<a href="https://www.phpexam.jp/summary/wizard" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpexam.jp/summary/wizard</a></li>
            <li>同「ウェブ・セキュリティ基礎試験」：<a href="https://www.phpexam.jp/tokumarubasic" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpexam.jp/tokumarubasic</a></li>
            <li>同「ウェブ・セキュリティ実務知識試験」：<a href="https://www.phpexam.jp/tokumarukaiden" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpexam.jp/tokumarukaiden</a></li>
            <li>同「FAQ」：<a href="https://www.phpexam.jp/contact/faq" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.phpexam.jp/contact/faq</a></li>
            <li>オデッセイ コミュニケーションズ「PHP8技術者認定初級試験」：<a href="https://cbt.odyssey-com.co.jp/phpexam/php8_2.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cbt.odyssey-com.co.jp/phpexam/php8_2.html</a></li>
            <li>同「PHP8技術者認定上級/準上級試験」：<a href="https://cbt.odyssey-com.co.jp/phpexam/php8.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://cbt.odyssey-com.co.jp/phpexam/php8.html</a></li>
            <li>PHP「Supported Versions」：<a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/supported-versions.php</a></li>
            <li>PHP「Unsupported Branches」：<a href="https://www.php.net/eol.php" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.php.net/eol.php</a></li>
            <li>Zend「PHP Certification Exam」：<a href="https://www.zend.com/training/php-certification-exam" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.zend.com/training/php-certification-exam</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "PHPの基礎", href: "/knowledge/php-basics/" },
              { name: "PHPエンジニアの転職ガイド", href: "/skill/php/" },
              { name: "Laravelとは", href: "/knowledge/laravel/" },
              { name: "情報処理技術者試験のレベル", href: "/knowledge/ipa-exam-levels/" },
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
