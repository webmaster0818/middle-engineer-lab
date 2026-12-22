import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import BusySeasonNote from "@/components/BusySeasonNote";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/compare/findy-vs-forkwell/" },
  title: "FindyとForkwellの比較｜どっちがおすすめ？",
  description:
    "FindyとForkwellを、公式サイトの情報（2026年12月22日確認）で比較します。アドバイザーへの相談の有無、スカウトの仕組み、GitHubの扱い、登録者数・求人企業数を一覧にし、30代・40代エンジニアの選び方とスカウトが来ない時の対処を整理しています。",
};

const toc = [
  { id: "conclusion", label: "どちらがおすすめか" },
  { id: "basic", label: "基本データ比較表（2026年12月22日確認）" },
  { id: "axis", label: "項目別比較①：経験・スキルの伝え方" },
  { id: "scout", label: "項目別比較②：スカウトの仕組み" },
  { id: "community", label: "項目別比較③：相談先・学習の場" },
  { id: "area", label: "項目別比較④：求人・対象職種" },
  { id: "noscout", label: "スカウトが来ない時の対処" },
  { id: "review", label: "口コミ・利用者の声" },
  { id: "checklist", label: "向いている人チェックリスト" },
  { id: "heiyo", label: "両方登録のすすめ" },
  { id: "middle", label: "30代・40代エンジニアの視点" },
  { id: "faq", label: "よくある質問" },
  { id: "related", label: "関連記事" },
];

const comparison = [
  { item: "運営会社", a: "ファインディ株式会社（2014年2月設立）", b: "株式会社フォークウェル" },
  { item: "サービス形態", a: "スカウト・求人検索・専任アドバイザーへの相談", b: "スカウト・求人への直接応募・プロフィール（ポートフォリオ）" },
  { item: "アドバイザーへの相談", a: "あり（キャリア面談は必須ではない）", b: "公式トップページに記載なし" },
  { item: "スカウトの仕組み", a: "マッチングした企業のみから届く", b: "企業からの一括送信機能がない" },
  { item: "経験・スキルの伝え方", a: "職歴などのキャリア分析。GitHub連携でスキル偏差値を表示", b: "実績・スキル・希望をプロフィールで可視化" },
  { item: "公表されている規模", a: "登録者数 165,000名（2026年9月時点）", b: "求人企業 約950社" },
  { item: "学習・イベント", a: "公式トップページで確認した範囲には記載なし", b: "登壇者を招いた勉強会、エンジニア向け記事" },
  { item: "料金", a: "無料", b: "無料" },
];

const faqs = [
  { q: "FindyとForkwellの最大の違いは何ですか？", a: "専任アドバイザーに相談できると明記されているかどうかです。Findyの公式サイトでは、スカウトに加えてキャリア面談と求人紹介が案内されています。Forkwellは、企業からの直接スカウトと求人への直接応募が中心です（2026年12月22日確認）。" },
  { q: "スカウトの仕組みはどう違いますか？", a: "Findyはマッチングした企業のみからスカウトが届く仕組みです。Forkwellには企業がスカウトを一括送信する機能がありません。いずれも公式サイトの説明です（2026年12月22日確認）。届く件数は、どちらも公表されていません。" },
  { q: "スカウトが来ない場合はどうすればよいですか？", a: "プロフィールの職歴・使用技術・担当範囲を具体的に記載し、求人の検索や直接応募も並行してください。Findyでは専任アドバイザーに相談する方法もあります。" },
  { q: "GitHubがなくてもFindyを使えますか？", a: "使えます。Findyの公式サイトのよくある質問に、GitHubアカウントがなくても利用できると記載されています（2026年12月22日確認）。" },
  { q: "30代・40代でも使えますか？", a: "Findyの公式サイトには30代・40代の利用者の声が掲載されており、年齢制限の記載はありません（2026年12月22日確認）。Forkwellの公式トップページにも年齢制限の記載はありませんでした。年代別の転職実績は、両社とも確認できていません。" },
  { q: "両方登録するメリットはありますか？", a: "どちらも無料のため、届くスカウトと求人の内容を実際に見比べられます。Findyでアドバイザーに相談しながら、Forkwellで企業からの直接スカウトを受ける使い分けができます。" },
];

const goodFindy = [
  "専任アドバイザーに相談しながら進めたい",
  "キャリア分析や想定年収で経験を整理したい",
  "GitHubを連携してスキル偏差値を確認したい",
  "PdM・EM・プロジェクトマネージャーなども含めて検討したい",
];
const goodForkwell = [
  "企業から直接スカウトを受けたい",
  "一括送信ではないスカウトを希望する",
  "プロフィールで実績・スキル・希望を伝えたい",
  "勉強会やエンジニア向けの記事も活用したい",
];

export default function FindyVsForkwellPage() {
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) };

  return (
    <>
      <ArticleJsonLd title="FindyとForkwellの比較｜どっちがおすすめか" description="FindyとForkwellを、アドバイザーへの相談の有無、スカウトの仕組み、GitHubの扱い、公表されている規模で比較します。" url="/compare/findy-vs-forkwell/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "ホーム", href: "/" }, { name: "比較" }, { name: "Findy vs Forkwell" }]} />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">FindyとForkwellを比較｜どっちがおすすめ？</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月22日 ｜ 両サービスの公式サイトの情報をもとに比較</p>

        <p className="text-slate-600 leading-relaxed mb-4">FindyとForkwellは、いずれもITエンジニア向けの転職サービスです。アドバイザーに相談しながら進めたい方はFindy、企業からの直接スカウトを中心に進めたい方はForkwellが候補になります。本記事では、公式サイトで確認した情報をもとに両サービスの違いを整理します。どちらも無料で利用できます。</p>

        <DataNote surveyedAt="2026年12月22日" sources={["Findy公式サイト", "ファインディ株式会社 会社概要", "Forkwell公式サイト・利用規約", "コエテコキャリア（Findyの口コミ3件）"]} />

        <nav aria-label="目次" className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm">
            {toc.map((t) => (
              <li key={t.id}><a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a></li>
            ))}
          </ol>
        </nav>

        <section id="conclusion" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">どちらがおすすめか</h2>
          <div className="bg-petrol-soft border border-[var(--line)] rounded-xl p-6 mb-4">
            <p className="font-bold text-blue-900 mb-3">要点は以下のとおりです。</p>
            <ul className="space-y-2 text-sm text-blue-900">
              <li><strong>・相談しながら進めたい方は「Findy」</strong>。専任アドバイザーとのキャリア面談と求人紹介を利用できます。面談は必須ではありません。</li>
              <li><strong>・企業からの直接スカウトを中心に進めたい方は「Forkwell」</strong>。企業による一括送信の機能がなく、求人への直接応募もできます。</li>
              <li><strong>・迷う場合は両方への登録をおすすめします</strong>。どちらも無料のため、届くスカウトと求人の内容を見比べて判断できます。</li>
            </ul>
          </div>
        </section>

        <section id="basic" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基本データ比較表（2026年12月22日確認）</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead><tr className="bg-slate-100"><th className="text-left px-3 py-3 border border-slate-200 font-medium w-32">比較項目</th><th className="text-left px-3 py-3 border border-slate-200 font-medium">Findy</th><th className="text-left px-3 py-3 border border-slate-200 font-medium">Forkwell</th></tr></thead>
              <tbody>{comparison.map((row, i) => (<tr key={i} className="hover:bg-slate-50 align-top"><td className="px-3 py-3 border border-slate-200 font-medium">{row.item}</td><td className="px-3 py-3 border border-slate-200">{row.a}</td><td className="px-3 py-3 border border-slate-200">{row.b}</td></tr>))}</tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">※ 両サービスの公式サイトの記載に基づきます。登録者数と求人企業数は集計の対象が異なるため、規模の大小は比較できません。出典：<a href="https://findy-code.io/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">Findy公式</a>・<a href="https://findy.co.jp/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">ファインディ株式会社</a>・<a href="https://forkwell.com/" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">Forkwell公式</a>・<a href="https://forkwell.com/terms_of_use" rel="nofollow noopener" target="_blank" className="text-petrol hover:underline">Forkwell利用規約</a></p>
        </section>

        <section id="axis" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">項目別比較①：経験・スキルの伝え方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Findyでは、職歴などをもとにしたキャリア分析、16の質問による価値発揮診断、想定年収の確認機能を利用できます。GitHubを連携すると、開発言語ごとのスキル偏差値も表示されます。GitHubアカウントがなくても利用できます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">Forkwellでは、これまでの実績、現在のスキル、今後の希望をプロフィールにまとめて企業に伝えます。公式サイトでは、キャリアの棚卸しによって希望に近いスカウトを受け取りやすくなると説明されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">ほかのサービスとの違いは<Link href="/compare/scout-agents/" className="text-petrol hover:underline">スカウト型サービスの比較</Link>でご確認いただけます。</p>
        </section>

        <section id="scout" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">項目別比較②：スカウトの仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Findyの公式サイトでは、マッチングした企業のみからスカウトが届く仕組みと案内されています。Forkwellの公式サイトでは、企業によるスカウトの一括送信機能がないと説明されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">どちらも、1人あたりに届くスカウトの件数は確認できませんでした。スカウトの仕組みと付き合い方は<Link href="/knowledge/scout/" className="text-petrol hover:underline">スカウトの仕組み解説</Link>をご覧ください。</p>
        </section>

        <section id="community" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">項目別比較③：相談先・学習の場</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Findyでは、専任アドバイザーによるキャリア面談と求人紹介を利用できます。転職するか決めていない段階でも相談でき、連絡の頻度や進め方は面談で調整できます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">Forkwellは、登壇者を招いた勉強会を開催し、エンジニアへのインタビューやスキルアップに関する記事も公開しています。転職活動と並行して技術やキャリアの情報を集めたい方に合います。</p>
        </section>

        <section id="area" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">項目別比較④：求人・対象職種</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Findyの公式サイトでは、エンジニア各職種のほか、PdM・プロジェクトマネージャー・EM・SRE・QA・情報システム・ITコンサルタントなどが対象職種に挙げられています。Forkwellの公式サイトでは、Web系企業や自社サービスを開発する企業の求人が多く掲載されていると説明されています。</p>
          <p className="text-slate-600 leading-relaxed mb-4">勤務地別の求人の割合は、両サービスとも確認できていません。地方在住の方やフルリモートを希望する方は、登録後に求人検索で条件を確認するか、<Link href="/compare/remote-agents/" className="text-petrol hover:underline">リモート向けエージェント比較</Link>もあわせてご覧ください。</p>
        </section>

        <section id="noscout" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">スカウトが来ない時の対処</h2>
          <p className="text-slate-600 leading-relaxed mb-4">以下は、両サービスの機能をもとに当サイトが整理した確認項目です。</p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <ul className="space-y-3 text-sm text-slate-700">
              <li><strong>① プロフィールを具体的にする：</strong>使用技術、担当した工程、チームの規模、成果を記載します。</li>
              <li><strong>② 希望条件を見直す：</strong>勤務地・年収・職種の条件を絞りすぎていないか確認します。</li>
              <li><strong>③ 自分からも応募する：</strong>どちらのサービスでも求人を探せます。スカウトを待つだけでなく、応募も並行してください。</li>
              <li><strong>④ アドバイザーに相談する：</strong>Findyでは、専任アドバイザーに求人の探し方を相談できます。</li>
              <li><strong>⑤ 別のサービスを併用する：</strong>スキルチェックを使う<Link href="/review/paiza/" className="text-petrol hover:underline">paiza</Link>など、仕組みの異なるサービスも候補になります。</li>
            </ul>
          </div>
        </section>

        <section id="review" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">口コミ・利用者の声</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">Findy</h3>
              <p className="text-sm text-slate-600 leading-relaxed">コエテコキャリアの口コミは総合4.0点（全3件・2026年12月22日確認）です。面談の丁寧さと求人の絞り込みが評価される一方、面接対策・書類対策の充実を求める声がありました。件数が少ないため、参考程度にご覧ください。詳細は<Link href="/review/findy/" className="text-petrol hover:underline">Findyの評判・口コミ</Link>で整理しています。</p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5">
              <h3 className="font-bold text-slate-800 mb-2">Forkwell</h3>
              <p className="text-sm text-slate-600 leading-relaxed">今回の確認では、出典と件数を示せる口コミを確認できていないため、評価の傾向は掲載していません。スカウトや求人の内容は、公式サイトと登録後の画面でご確認ください。</p>
            </div>
          </div>
        </section>

        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">向いている人チェックリスト</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-petrol-soft rounded-lg p-5">
              <h3 className="font-bold text-blue-800 mb-3">Findyが向いている人</h3>
              <ul className="space-y-2 text-sm text-petrol-deep">{goodFindy.map((t, i) => (<li key={i}>✓ {t}</li>))}</ul>
            </div>
            <div className="bg-green-50 rounded-lg p-5">
              <h3 className="font-bold text-green-800 mb-3">Forkwellが向いている人</h3>
              <ul className="space-y-2 text-sm text-green-700">{goodForkwell.map((t, i) => (<li key={i}>✓ {t}</li>))}</ul>
            </div>
          </div>
        </section>

        <section id="heiyo" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">両方登録のすすめ</h2>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
            <p className="text-sm text-slate-600 leading-relaxed mb-4">どちらも無料で利用できるため、両方に登録し、届くスカウトと求人の内容を見比べる方法があります。</p>
            <div className="space-y-4">
              {[
                { num: "1", title: "Findyで経験を整理し、必要に応じて相談する", desc: "キャリア分析や想定年収を確認し、相談したい点があればキャリア面談を利用します。" },
                { num: "2", title: "Forkwellのプロフィールを整える", desc: "実績・スキル・今後の希望を記載し、企業からの直接スカウトを受け取ります。気になる求人には直接応募します。" },
                { num: "3", title: "届いた内容を比較する", desc: "職種・年収・働き方・スカウトの具体性を見比べ、自分に合うサービスを中心に進めます。" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-petrol text-white font-bold text-sm shrink-0">{item.num}</span>
                  <div><h3 className="font-bold text-slate-800 mb-1">{item.title}</h3><p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="middle" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代エンジニアの視点</h2>
          <p className="text-slate-600 leading-relaxed mb-4">経済産業省「IT人材需給に関する調査」（2019年3月公表の試算）では、2030年に最大約79万人のIT人材不足が見込まれています。ただし、年代別の採用のされやすさを示す数値ではありません。以下は、公式情報をもとにした当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4"><strong>30代エンジニアの場合：</strong>転職時期が決まっていない方は、Findyのキャリア分析で経験を整理し、Forkwellの勉強会や記事で情報を集める使い方ができます。</p>
          <p className="text-slate-600 leading-relaxed mb-4"><strong>40代エンジニアの場合：</strong>Findyの公式サイトには40代の利用者の声と転職事例が掲載されています。公式が選んだ事例のため、結果を保証するものではありません。マネジメント経験を中心に評価を受けたい方は、<Link href="/compare/scout-agents/" className="text-petrol hover:underline">スカウト型サービス一覧</Link>のハイクラス型との併用もご検討ください。</p>
        </section>

        <BusySeasonNote />

        <section id="faq" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-slate-200 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-3 bg-slate-50 hover:bg-slate-100 transition-colors font-medium text-sm text-slate-800"><span>Q. {faq.q}</span><span className="ml-4 text-slate-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
                <div className="px-5 py-3 text-sm text-slate-600 leading-relaxed">A. {faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">2つのサービスを見比べて選ぶ</h2>
          <p className="text-blue-100 text-sm mb-4">どちらも無料で利用できます。ほかの転職サービスもあわせて比較したい方は、ランキングをご覧ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors">おすすめサービスランキングを見る</Link>
        </section>

        <section id="related" className="scroll-mt-20">
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Findyの評判・口コミ", href: "/review/findy/" },
              { name: "Forkwellの評判・口コミ", href: "/review/forkwell/" },
              { name: "Findy vs レバテック 比較", href: "/compare/findy-vs-levtech/" },
              { name: "Forkwell vs レバテック 比較", href: "/compare/forkwell-vs-levtech/" },
              { name: "スカウト型サービス比較", href: "/compare/scout-agents/" },
              { name: "LAPRASの評判・口コミ", href: "/review/lapras/" },
              { name: "paizaの評判・口コミ", href: "/review/paiza/" },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">{item.name} →</Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
