import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "出向とは？在籍型出向と転籍・派遣の違い、給料・社会保険、拒否できるかを法令と厚労省資料で解説【2026年】";
const DESCRIPTION =
  "出向とは、出向元と関係を保ちながら出向先と雇用契約を結び、一定期間働くことです。在籍型出向と転籍・派遣の違い、給料や社会保険の扱い、命令を拒否できるかを、厚生労働省のハンドブックと労働契約法14条、裁判例で整理しました。";
const URL = "/knowledge/shukko/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "compare", label: "出向（在籍型）・転籍・派遣・請負の違い" },
  { id: "refuse", label: "出向は拒否できるか：労働契約法第14条と裁判例" },
  { id: "salary", label: "出向中の給料・労働時間・有給休暇" },
  { id: "insurance", label: "出向中の社会保険・雇用保険・労災保険" },
  { id: "check", label: "出向を打診されたときの確認項目" },
  { id: "career", label: "職務経歴書の書き方と転職への影響" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "出向と左遷は同じ意味ですか？",
    a: "同じではありません。出向は雇用契約の形を表す言葉で、評価の高低を示すものではありません。厚生労働省のハンドブックは、雇用の維持、技術指導、能力開発、グループ内の人事交流などを目的の例に挙げています。退職に追い込む目的で行われた出向命令は、権利の濫用として無効とされた裁判例があります。",
  },
  {
    q: "出向中に転職・退職はできますか？",
    a: "できます。出向中でも出向元との雇用契約は続いているため、退職の申し出は通常、出向元に行います。厚生労働省の規程例では、出向期間中に退職する場合は出向元に復職させたうえで退職する扱いになっています。出向先への連絡や引き継ぎの手順は、出向元の人事担当者に確認してください。",
  },
  {
    q: "出向の期間に上限はありますか？",
    a: "労働契約法には、出向期間の上限を定めた規定はありません。新日本製鐵事件では、3年間の出向期間が3回延長された事案でも、出向元との労働契約関係が形骸化しているとはいえないとして、出向命令は有効と判断されました。実際の期間は、会社の出向規程や個別の通知で確認してください。",
  },
  {
    q: "出向を断ったら解雇されますか？",
    a: "出向命令に就業規則等の根拠があり有効な場合、拒否が懲戒の対象になることがあります。一方、業務上の必要性や人選の合理性がない命令は、権利の濫用として無効になります。断る理由がある場合は書面で会社に伝え、総合労働相談コーナーや弁護士に相談することをお勧めします。",
  },
];

export default function ShukkoPage() {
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
          { name: "出向とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">出向とは？在籍型出向と転籍・派遣の違い、給料・社会保険、拒否できるかを法令と厚労省資料で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月15日 | 公式資料の確認日: 2026年12月15日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】出向の意味</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>出向とは、労働者が出向元の企業と何らかの関係を保ちながら、出向先の企業と新たな雇用契約関係を結び、一定期間継続して勤務することです。出向元・出向先の両方と雇用契約を結ぶ形を「在籍型出向」といいます（厚生労働省）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・転籍は、元の会社との雇用契約を終え、移った先の会社とだけ雇用契約を結ぶ形です。原則として本人の個別の同意が必要です</li>
              <li>・派遣は、派遣元とだけ雇用関係があり、派遣先とは指揮命令の関係にとどまります</li>
              <li>・給料は出向元と出向先が話し合って決め、出向先が直接払う方法と、出向元が払って出向先が負担金を支払う方法があります</li>
              <li>・就業規則などに詳しい規定がある場合、会社は個別の同意なしに在籍型出向を命じられることがあります。ただし、権利の濫用に当たる命令は無効です（労働契約法第14条）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの場合、親会社から情報システム子会社への出向や、グループ会社・取引先への出向の例があります。客先に常駐して働く形でも、出向・派遣・請負（準委任）のどれに当たるかによって、指揮命令をする会社や雇用主が異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事では、厚生労働省が2026年10月26日に掲載した「在籍型出向『基本がわかる』ハンドブック（通常時編）」と、労働契約法・民法・職業安定法の条文、厚生労働省が紹介する裁判例を2026年12月15日に確認し、出向の仕組みと確認したい点を整理しました。
          </p>

        <DataNote
          surveyedAt="2026年12月15日"
          sources={[
            "厚生労働省 在籍型出向「基本がわかる」ハンドブック（通常時編、2026年10月）",
            "厚生労働省 在籍型出向支援",
            "労働契約法第14条・民法第625条・職業安定法第4条・第44条（e-Gov 法令API v2）",
            "厚生労働省「確かめよう労働条件」裁判例（出向）",
            "厚生労働省 令和7年度個別労働紛争解決制度の施行状況",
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

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出向（在籍型）・転籍・派遣・請負の違い</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            4つの働き方の違いは、「誰と雇用契約を結ぶか」と「誰の指揮命令を受けるか」で整理できます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">在籍型出向</th><th className="border border-slate-200 px-3 py-2 text-left">転籍（移籍出向）</th><th className="border border-slate-200 px-3 py-2 text-left">労働者派遣</th><th className="border border-slate-200 px-3 py-2 text-left">請負</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">雇用契約</td><td className="border border-slate-200 px-3 py-2">出向元と出向先の両方</td><td className="border border-slate-200 px-3 py-2">転籍先のみ</td><td className="border border-slate-200 px-3 py-2">派遣元のみ</td><td className="border border-slate-200 px-3 py-2">請負会社のみ</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">指揮命令</td><td className="border border-slate-200 px-3 py-2">出向先</td><td className="border border-slate-200 px-3 py-2">転籍先</td><td className="border border-slate-200 px-3 py-2">派遣先</td><td className="border border-slate-200 px-3 py-2">請負会社</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">元の会社への復帰</td><td className="border border-slate-200 px-3 py-2">期間が終われば復帰するのが通常</td><td className="border border-slate-200 px-3 py-2">予定されていない</td><td className="border border-slate-200 px-3 py-2">派遣元の雇用が続く</td><td className="border border-slate-200 px-3 py-2">所属は変わらない</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">本人の同意</td><td className="border border-slate-200 px-3 py-2">個別の同意、または就業規則等の整備が必要</td><td className="border border-slate-200 px-3 py-2">個別の同意が必要</td><td className="border border-slate-200 px-3 py-2">派遣労働者として雇う際の明示・同意など</td><td className="border border-slate-200 px-3 py-2">—</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">根拠になる主な規定</td><td className="border border-slate-200 px-3 py-2">労働契約法第14条</td><td className="border border-slate-200 px-3 py-2">民法第625条第1項</td><td className="border border-slate-200 px-3 py-2">労働者派遣法</td><td className="border border-slate-200 px-3 py-2">民法第632条</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（2026年12月15日）。在籍型出向と派遣の違いは厚生労働省のハンドブック（6ページ）、転籍の同意は厚生労働省「確かめよう労働条件」が紹介する新日本製鐵事件の判示（「個別的な同意が必要な転籍出向」）によります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            派遣と請負の詳しい違いは<Link href="/employment/dispatch/" className="text-blue-600 hover:underline">派遣エンジニアの働き方</Link>と<Link href="/knowledge/ukeoi-vs-jisha/" className="text-blue-600 hover:underline">請負と自社開発の違い</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">出向と労働者供給の関係</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            在籍型出向は、形の上では職業安定法第4条の「労働者供給」に当たります。同法第44条は、労働者供給事業を原則として禁止しています。ハンドブックによると、次のいずれかの目的があるものなどは、基本的には「業として行う」ものではないと判断されます。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>労働者を離職させるのではなく、関係会社で雇用機会を確保する</li>
            <li>経営指導、技術指導を実施する</li>
            <li>職業能力開発の一環として行う</li>
            <li>企業グループ内の人事交流の一環として行う</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            反対に、これらの目的がなく、人を送って対価を得ることが中心になっている場合は、「出向」という名称でも問題になるおそれがあります。出向の目的は書面で確認しておきたい項目です。
          </p>
        </section>

        <section id="refuse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出向は拒否できるか：労働契約法第14条と裁判例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働契約法第14条は、次のように定めています。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            使用者が労働者に出向を命ずることができる場合において、当該出向の命令が、その必要性、対象労働者の選定に係る事情その他の事情に照らして、その権利を濫用したものと認められる場合には、当該命令は、無効とする。
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            条文の前提になる「命ずることができる場合」について、ハンドブックは、労働者の個別的な同意を得るか、出向先での賃金・労働条件、出向の期間、復帰の仕方などが就業規則や労働協約等によって労働者の利益に配慮して整備されている必要があるとされている、と説明しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">裁判例</th><th className="border border-slate-200 px-3 py-2 text-left">結論</th><th className="border border-slate-200 px-3 py-2 text-left">理由の要点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">新日本製鐵事件（最高裁 平成15年4月18日）</td><td className="border border-slate-200 px-3 py-2">出向命令は有効</td><td className="border border-slate-200 px-3 py-2">就業規則と労働協約に出向の詳細な規定があった。業務委託の経営判断に合理性があり、人選も不当ではなく、著しい不利益もなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">ゴールド・マリタイム事件（大阪高裁 平成2年7月26日）</td><td className="border border-slate-200 px-3 py-2">出向命令は無効</td><td className="border border-slate-200 px-3 py-2">出向規定自体は有効だが、業務上の必要性と人選の合理性がなかった</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">日本ステンレス・日ス梱包事件（新潟地裁高田支部 昭和61年10月31日）</td><td className="border border-slate-200 px-3 py-2">1名への命令は無効</td><td className="border border-slate-200 px-3 py-2">両親を介護しなければならない事情があり、転居を伴う出向は酷に失するとされた</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">東京地裁 平成25年11月12日判決</td><td className="border border-slate-200 px-3 py-2">出向命令は無効</td><td className="border border-slate-200 px-3 py-2">希望退職への応募の勧奨を断った労働者を、単純作業に従事させる子会社へ出向させた。自主退職を期待したもので、業務上の必要性も人選の合理性もないとされた</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「確かめよう労働条件」裁判例（出向）、東京地裁の例はハンドブック（11ページ）。要点は当サイトがまとめました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらの例から、命令が有効かどうかは、就業規則等の根拠、業務上の必要性、人選の理由、本人が受ける不利益の大きさから個別に判断されることが分かります。育児や介護など出向が難しい事情がある場合は、早めに書面で会社に伝えることをお勧めします。命令を一方的に拒否すると懲戒の問題に発展することもあるため、納得できない場合は、都道府県労働局の総合労働相談コーナーや弁護士に相談してから対応を決めてください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省<a href="https://www.mhlw.go.jp/content/11909000/001719720.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">「令和7年度個別労働紛争解決制度の施行状況」</a>では、民事上の個別労働関係紛争の相談のうち「出向・配置転換」は12,682件で、内訳延べ件数32万7,359件の3.9％でした。
          </p>
        </section>

        <section id="salary" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出向中の給料・労働時間・有給休暇</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ハンドブックによると、出向労働者の給与は出向元と出向先が話し合って決めます。支給方法は主に次の2つです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>出向先が出向労働者に直接支給する</li>
            <li>出向先が出向元に給与負担金を支払い、出向元が出向労働者に支給する</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省が示す出向規程の参考例では、項目ごとに次のような分担になっています。実際の分担は会社によって異なるため、確認項目の一覧としてご利用ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">参考例での扱い</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">賃金（割増賃金を含む）</td><td className="border border-slate-200 px-3 py-2">出向元の定めにより出向元が支払う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間・休憩・休日・休暇・服務規律・安全衛生</td><td className="border border-slate-200 px-3 py-2">出向先の定めによる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">年次有給休暇の日数</td><td className="border border-slate-200 px-3 py-2">出向元の勤続年数に基づき付与する</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労働時間や休日が出向元より不利になる場合</td><td className="border border-slate-200 px-3 py-2">不利益を解消するよう必要な措置を講じる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">人事評価</td><td className="border border-slate-200 px-3 py-2">出向先の勤務状況に基づき出向元が行う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">昇進・昇給</td><td className="border border-slate-200 px-3 py-2">出向元で勤務した場合と同等に扱う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">諭旨解雇・懲戒解雇</td><td className="border border-slate-200 px-3 py-2">出向元の定めにより出向元が行う</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">出向期間の勤続年数</td><td className="border border-slate-200 px-3 py-2">出向元の勤続年数に通算する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省 在籍型出向「基本がわかる」ハンドブック（通常時編）出向規程（例）第6条・第7条。当サイトで項目別に整理しました。</p>
        </section>

        <section id="insurance" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出向中の社会保険・雇用保険・労災保険</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">保険</th><th className="border border-slate-200 px-3 py-2 text-left">どちらの会社で適用されるか</th><th className="border border-slate-200 px-3 py-2 text-left">注意点</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">厚生年金・健康保険</td><td className="border border-slate-200 px-3 py-2">使用関係があり、報酬が支払われている企業（一方または双方）</td><td className="border border-slate-200 px-3 py-2">双方で被保険者になる場合は、二以上事業所勤務届が必要</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">雇用保険</td><td className="border border-slate-200 px-3 py-2">生計を維持するのに必要な主たる賃金を受けている方のみ</td><td className="border border-slate-200 px-3 py-2">失業時の基本手当は、被保険者となっている企業の賃金だけが計算の基礎になる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">労災保険</td><td className="border border-slate-200 px-3 py-2">出向先の組織に組み入れられ、指揮監督を受けて働く場合は出向先</td><td className="border border-slate-200 px-3 py-2">出向元が支払う賃金も出向先の賃金に含めて計算する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省 在籍型出向「基本がわかる」ハンドブック（通常時編）22ページ。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            出向先が健康保険組合に加入していて、報酬の支払元が出向先に変わる場合は、健康保険の加入先や保険料率が変わることがあります。出向の前後で、手取り額と資格確認書等の切り替え時期を確認してください。
          </p>
        </section>

        <section id="check" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出向を打診されたときの確認項目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の規程例は、会社が事前に説明する事項として、出向の目的、出向先の名称と勤務地、出向期間、業務の内容、労働条件を挙げています。当サイトでは、これにエンジニアの方が確認しておきたい点を加えました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">確認項目</th><th className="border border-slate-200 px-3 py-2 text-left">見るポイント</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">雇用契約の形</td><td className="border border-slate-200 px-3 py-2">在籍型出向か転籍か。「出向」と呼ばれていても、転籍の場合は元の会社との契約が終わる</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">期間と延長</td><td className="border border-slate-200 px-3 py-2">終了日、延長の条件、最長何年か</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">復帰</td><td className="border border-slate-200 px-3 py-2">復帰後の所属と職位、退職金の勤続年数への通算</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">賃金と手当</td><td className="border border-slate-200 px-3 py-2">支払元、残業代の計算方法、賞与の評価者、通勤費</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">業務内容</td><td className="border border-slate-200 px-3 py-2">使用する技術、役割、出向元の業務との兼務の有無</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">開発成果の権利</td><td className="border border-slate-200 px-3 py-2">出向先で書いたコードの著作権や発明の扱い（<Link href="/knowledge/source-code-copyright/" className="text-blue-600 hover:underline">ソースコードの著作権</Link>）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">秘密保持</td><td className="border border-slate-200 px-3 py-2">出向元・出向先のそれぞれの情報をどこまで共有できるか</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成（2026年12月15日）。規程例の項目は第4条によります。</p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">職務経歴書の書き方と転職への影響</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            在籍型出向の場合、雇用主である出向元の会社を先に書き、その中に出向先の期間と業務を記載します。転籍の場合は、会社が変わったことが分かるように分けて書きます。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            2020年4月　○○株式会社　入社<br />2023年4月　△△システム株式会社へ在籍出向（2026年3月まで）<br />担当：販売管理システムの刷新、要件定義と移行計画
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト作成の記載例です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の調査（令和5年6月、助成金活用企業が対象）では、在籍型出向を「評価できる」「やや評価できる」と答えた企業は、出向元で99.4％（315社）、出向先で99.1％（351社）でした。評価の理由では、出向元の22.1％が「キャリア形成・能力開発につながる」を挙げています。助成金を活用した企業への調査であり、すべての企業の傾向を示すものではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            出向先で得た経験は、担当した工程や規模を具体的に書くと伝わりやすくなります。詳しくは<Link href="/knowledge/resume/" className="text-blue-600 hover:underline">職務経歴書の書き方</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月15日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>厚生労働省「在籍型出向『基本がわかる』ハンドブック（通常時編）」：<a href="https://www.mhlw.go.jp/content/001762903.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/001762903.pdf</a></li>
            <li>厚生労働省「在籍型出向支援」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/jigyounushi/page06_00001.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/jigyounushi/page06_00001.html</a></li>
            <li>e-Gov 法令API v2 労働契約法（第14条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/419AC0000000128?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/419AC0000000128?asof=2026-12-15</a></li>
            <li>e-Gov 法令API v2 民法（第625条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/129AC0000000089?asof=2026-12-15</a></li>
            <li>e-Gov 法令API v2 職業安定法（第4条・第44条）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-15" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-15</a></li>
            <li>厚生労働省「確かめよう労働条件」具体的な裁判例（出向）：<a href="https://www.check-roudou.mhlw.go.jp/hanrei/haichi/syukkou.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.check-roudou.mhlw.go.jp/hanrei/haichi/syukkou.html</a></li>
            <li>厚生労働省「令和7年度個別労働紛争解決制度の施行状況」（2026年7月7日）：<a href="https://www.mhlw.go.jp/content/11909000/001719720.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/content/11909000/001719720.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "派遣エンジニアの働き方", href: "/employment/dispatch/" },
              { name: "請負と自社開発の違い", href: "/knowledge/ukeoi-vs-jisha/" },
              { name: "早期退職の理由の伝え方", href: "/knowledge/early-retirement-reason/" },
              { name: "ソースコードの著作権", href: "/knowledge/source-code-copyright/" },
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
