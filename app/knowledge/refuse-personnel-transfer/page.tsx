import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "人事異動は断れる？｜転勤・配置転換を断れる場合と断れない場合を判例と条文で整理【2026年】";
const DESCRIPTION =
  "人事異動（転勤・配置転換）の命令は断れるのかを、東亜ペイント事件・滋賀県社会福祉協議会事件の最高裁判決と労働契約法・育児介護休業法で整理しました。断れる可能性の判断表と、令和7年度の相談件数の推移を掲載しています。";
const URL = "/knowledge/refuse-personnel-transfer/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "basis", label: "会社が人事異動を命じられる根拠" },
  { id: "can-refuse", label: "人事異動を断れる場合（限定合意・権利の濫用・育児介護）" },
  { id: "judge-table", label: "断れる可能性の判断表（当サイト整理）" },
  { id: "scope", label: "労働条件通知書の「就業場所・業務の変更の範囲」の読み方" },
  { id: "after-refuse", label: "断ったときの扱いと、断る前に取りたい手順" },
  { id: "job-change", label: "転職を考えるときの判断材料" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "会社の人事異動を断ると解雇されますか？",
    a: "異動を命じる権限が会社にあり、命令が権利の濫用に当たらない場合は、正当な理由なく拒否すると業務命令違反として懲戒処分の対象になり得ます。東亜ペイント事件は、転勤を拒否した労働者が懲戒解雇された事案です。一方、職種・勤務地の限定合意に反する命令や権利の濫用に当たる命令は無効で、それを拒否したことを理由とする処分も無効と判断されることになります。懲戒は労働契約法第15条により、合理的な理由を欠き社会通念上相当でない場合は無効です。",
  },
  {
    q: "「転勤なし」と言われて入社したのに転勤を命じられました。断れますか？",
    a: "勤務地を限定する合意があれば、会社は本人の同意なしに合意に反する異動を命じる権限を持たないと考えられます（滋賀県社会福祉協議会事件 最高裁令和6年4月26日判決は職種限定の事案）。2024年4月1日以降に締結・更新した契約であれば、労働条件通知書の「就業場所の変更の範囲」を確認してください。口頭の説明だけの場合は、求人票やメールなど採用時の記録を残しておくことをおすすめします。",
  },
  {
    q: "育児や介護を理由に転勤を断れますか？",
    a: "育児・介護休業法第26条により、会社は転居を伴う異動で子の養育や家族の介護が困難になる労働者について、その状況に配慮する義務があります。家族の介護の状況から不利益が非常に大きいとして配置転換命令が無効とされた裁判例（ネスレ日本事件 大阪高裁平成18年4月14日判決）もあります。一方、東亜ペイント事件のように家族と別居になるだけでは通常甘受すべき程度とされることもあるため、具体的な事情を書面で会社に伝えることが大切です。",
  },
  {
    q: "同じ勤務地での部署異動（職種の変更）も断れないのですか？",
    a: "職種を限定する合意がなく、就業規則に配置転換の定めがある場合は、転居を伴わない部署異動は断れる可能性が低いと考えられます。ただし、職種限定の合意がある場合や、退職に追い込む目的など不当な動機・目的がある場合は別です。ITエンジニアとして採用された場合でも、職種の限定が合意されているかは契約書面や採用の経緯によって判断されます。",
  },
  {
    q: "配置転換と出向は何が違いますか？",
    a: "配置転換は同じ会社の中で職務内容や勤務場所が変わることで、出向は元の会社に籍を置いたまま別の会社で働くことです。出向については労働契約法第14条が、必要性や対象者の選定の事情などに照らして権利を濫用した出向命令は無効と定めています。出向の詳しい扱いは当サイトの「出向とは」の記事でご説明しています。",
  },
];

export default function RefusePersonnelTransferPage() {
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
          { name: "人事異動を断る" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">人事異動は断れる？転勤・配置転換を断れる場合と断れない場合を判例と条文で整理</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月20日 | 公式資料の確認日: 2026年12月20日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】人事異動の命令は断れるか</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>就業規則に異動（転勤・配置転換）を命じる定めがあり、職種や勤務地を限定する合意がない場合は、会社は原則として本人の個別の同意がなくても異動を命じることができ、断ると業務命令違反として懲戒の対象になり得ます（東亜ペイント事件 最高裁昭和61年7月14日判決）。一方で、①職種・勤務地を限定する合意がある場合は、会社は本人の同意なしに合意に反する配置転換を命じる権限を持ちません（滋賀県社会福祉協議会事件 最高裁令和6年4月26日判決）。また、②業務上の必要性がない、③不当な動機・目的がある、④通常甘受すべき程度を著しく超える不利益を負わせる、のいずれかに当たる命令は権利の濫用として無効になります。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・2024年4月1日以降に締結・更新した労働契約では、労働条件通知書に「就業場所・業務の変更の範囲」が書かれています（労働基準法施行規則第5条第1項第1号の3）。断れるかどうかを考える最初の資料になります</li>
              <li>・育児・介護をしている方への転居を伴う異動について、会社には子の養育や家族の介護の状況に配慮する義務があります（育児・介護休業法第26条）</li>
              <li>・全国の労働局に寄せられた「出向・配置転換」の相談は令和7年度に12,682件で、10年前（平成28年度9,244件）から37.2%増えています（厚生労働省の公表値から当サイト算出）</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            ITエンジニアの職場でも、開発部門から運用・営業支援部門への異動、地方拠点への転勤、事業の縮小に伴う職種の変更などが命じられることがあります。異動の命令を受けたときに、断れるのか、断った場合にどうなるのか、転職を考えるべきかを判断するには、労働契約の内容と判例の基準を知っておくことが役立ちます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、裁判所ウェブサイトの最高裁判決全文、労働契約法・育児介護休業法・労働基準法施行規則の現行条文（e-Gov 法令API v2、2026年12月20日時点）、厚生労働省の資料と統計を確認し、断れる可能性の目安を表に整理しました。個別の命令が有効かどうかは事情によって異なり、最終的には裁判所が判断するものです。本記事の内容は判断の目安としてご利用ください。
          </p>

        <DataNote
          surveyedAt="2026年12月20日"
          sources={[
            "最高裁判所 昭和61年7月14日判決（東亜ペイント事件）・令和6年4月26日判決（滋賀県社会福祉協議会事件）の判決全文（裁判所ウェブサイト）",
            "厚生労働省「確かめよう労働条件」裁判例 配置転換",
            "労働契約法・育児介護休業法・労働基準法・労働基準法施行規則・雇用保険法施行規則（e-Gov 法令API v2、2026年12月20日時点の条文）",
            "厚生労働省 育児・介護休業法の指針、労働条件明示のパンフレット、ハローワーク 特定受給資格者・特定理由離職者の範囲",
            "厚生労働省「令和7年度個別労働紛争解決制度の施行状況」（10年分の件数を当サイト集計）",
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

        <section id="basis" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">会社が人事異動を命じられる根拠</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            人事異動のうち、同じ会社の中で職務内容や勤務場所が変わるものを配置転換といい、そのうち転居を伴う勤務地の変更を一般に転勤と呼びます。会社が個別の同意なしに異動を命じられるかどうかは、労働契約の内容によって決まります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働契約法第7条は、会社が合理的な労働条件を定めた就業規則を労働者に周知していた場合、労働契約の内容はその就業規則で定める労働条件によるとしています。ただし、労働者と会社が就業規則と異なる労働条件を個別に合意していた部分は、その合意が優先します（同条ただし書）。そのため、就業規則に「業務上の都合により異動を命じることがある」といった定めがあり、職種や勤務地を限定する個別の合意がなければ、異動を命じる権限が会社にあると判断されやすくなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">東亜ペイント事件（最高裁 昭和61年7月14日判決）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            全国に営業所を持つ会社の営業担当者が、神戸営業所から広島営業所、続いて名古屋営業所への転勤の内示を家庭の事情を理由に断り、懲戒解雇された事案です。最高裁は、労働協約と就業規則に転勤を命じることができる旨の定めがあり、転勤が実際に頻繁に行われ、勤務地を限定する合意もなかったことから、会社は個別の同意なしに勤務場所を決定できるとしました。そのうえで、次の基準を示しました。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            転勤、特に転居を伴う転勤は、一般に、労働者の生活関係に少なからぬ影響を与えずにはおかないから、使用者の転勤命令権は無制約に行使することができるものではなく、これを濫用することの許されないことはいうまでもないところ、当該転勤命令につき業務上の必要性が存しない場合又は業務上の必要性が存する場合であつても、当該転勤命令が他の不当な動機・目的をもつてなされたものであるとき若しくは労働者に対し通常甘受すべき程度を著しく超える不利益を負わせるものであるとき等、特段の事情の存する場合でない限りは、当該転勤命令は権利の濫用になるものではないというべきである。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：最高裁判所 昭和61年7月14日第二小法廷判決（昭和59(オ)1318）判決全文。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ判決は、業務上の必要性を「余人をもつては容易に替え難い」といった高度なものに限らず、労働力の適正配置、業務の能率増進、労働者の能力開発、勤務意欲の高揚、業務運営の円滑化など企業の合理的運営に寄与する点が認められれば肯定されるとしています。この事案では、71歳の母親、28歳の妻（保育所勤務）、2歳の長女と同居していた事情について、転勤による家庭生活上の不利益は「通常甘受すべき程度のもの」とされ、転勤命令は権利の濫用に当たらないと判断されました（原判決破棄・差戻し）。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            この基準は、その後の裁判例でも配置転換・転勤の有効性を判断する枠組みとして用いられています（厚生労働省「確かめよう労働条件」裁判例 配置転換）。なお、別の会社に籍を置いて働く出向は、労働契約法第14条に別の定めがあります。出向の扱いは<Link href="/knowledge/shukko/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">出向とは</Link>でご説明しています。
          </p>
        </section>

        <section id="can-refuse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">人事異動を断れる場合（限定合意・権利の濫用・育児介護）</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">1. 職種・勤務地を限定する合意がある場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            滋賀県社会福祉協議会事件（最高裁 令和6年4月26日判決）は、福祉用具の改造・製作を担当する技術職として18年間勤務していた労働者に、業務の廃止を理由に総務課の施設管理担当への配置転換を命じた事案です。最高裁は次のように判断しました。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-7 mb-4">
            労働者と使用者との間に当該労働者の職種や業務内容を特定のものに限定する旨の合意がある場合には、使用者は、当該労働者に対し、その個別的同意なしに当該合意に反する配置転換を命ずる権限を有しないと解される。
          </blockquote>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：最高裁判所 令和6年4月26日第二小法廷判決（令和5(受)604）判決全文。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            原審は、職種限定の合意（黙示の合意と認定）を認めつつ、解雇を避けるための配置転換には業務上の必要性があるとして命令を有効としていましたが、最高裁はこれを破棄して差し戻しました。厚生労働省の「確かめよう労働条件」は、この判決の方向性を、職種限定合意のある職種が廃止される場合に解雇を回避するためであっても、個別的同意なしに合意に反する他職種への配置転換を命じることはできない、とまとめています。限定の合意は、労働条件通知書・雇用契約書のほか、採用の経緯や勤務の実態から認められることもありますが、書面で確認できる方が判断はしやすくなります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">2. 権利の濫用に当たる場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            限定の合意がなく、会社に異動を命じる権限がある場合でも、東亜ペイント事件の基準に当たる命令は権利の濫用として無効になります。労働契約法第3条第5項も、労働契約に基づく権利の行使に当たって濫用してはならないと定めています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">判断の要素</th><th className="border border-slate-200 px-3 py-2 text-left">無効の方向に働く事情の例</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">業務上の必要性</td><td className="border border-slate-200 px-3 py-2">異動先に人員の必要がない、異動させる合理的な理由が説明されない</td><td className="border border-slate-200 px-3 py-2">東亜ペイント事件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">不当な動機・目的</td><td className="border border-slate-200 px-3 py-2">退職に追い込む目的、内部告発や労働組合活動への報復、嫌がらせ</td><td className="border border-slate-200 px-3 py-2">東亜ペイント事件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">通常甘受すべき程度を著しく超える不利益</td><td className="border border-slate-200 px-3 py-2">本人以外に介護を担える家族がいない、本人や家族の病気の治療に支障が出る</td><td className="border border-slate-200 px-3 py-2">東亜ペイント事件、ネスレ日本事件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。「事情の例」は、判決が示した基準の各要素に当たり得る事情を当サイトが例示したもので、これに当たれば必ず無効になるという意味ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            ネスレ日本事件（大阪高裁 平成18年4月14日判決）では、姫路工場の一部門を茨城県の霞ヶ浦工場へ移転するのに伴う配置転換について、業務上の必要性は認めつつ、家族の介護の状況などから不利益が非常に大きいとして、命令は権利の濫用で無効とされました（厚生労働省「確かめよう労働条件」）。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">3. 育児・介護をしている場合の会社の配慮義務</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            育児・介護休業法第26条は、会社が就業場所の変更を伴う配置の変更をしようとする場合に、それによって子の養育や家族の介護が困難になる労働者がいるときは、その状況に配慮しなければならないと定めています。厚生労働省の指針（平成21年厚生労働省告示第509号）は、配慮の内容の例として、子の養育や家族の介護の状況を把握すること、本人の意向をしんしゃくすること、異動した場合の養育・介護の代替手段の有無を確認することを挙げています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また同じ指針は、育児休業などの申出・取得を理由とする「不利益な配置の変更」を禁止される不利益取扱いの例に挙げ、通常の人事異動のルールからは十分に説明できない職務や就業場所の変更により相当程度の経済的・精神的な不利益を生じさせることがこれに当たるとしています。労働契約法第3条第3項も、労働契約は仕事と生活の調和に配慮しつつ締結・変更すべきものとしています。育児休業からの復職と転職の関係は<Link href="/knowledge/job-change-after-childcare-leave/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">育休明けの転職</Link>をご覧ください。
          </p>
        </section>

        <section id="judge-table" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">断れる可能性の判断表（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの判決と条文をもとに、異動の命令を受けたときの状況ごとに、断れる可能性の目安を整理しました。上から順に確認すると、どの論点で争えるかが分かりやすくなります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">状況</th><th className="border border-slate-200 px-3 py-2 text-left">断れる可能性の目安</th><th className="border border-slate-200 px-3 py-2 text-left">主な根拠</th></tr>
              </thead>
              <tbody>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">労働条件通知書・契約書で職種や勤務地が限定されており、命令がその範囲を超える</td><td className="border border-slate-200 px-3 py-2">高い（会社に命令する権限がない）</td><td className="border border-slate-200 px-3 py-2">滋賀県社会福祉協議会事件、労働契約法第7条ただし書・第8条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">書面はないが、採用時の説明や長年の勤務実態から職種・勤務地の限定がうかがえる</td><td className="border border-slate-200 px-3 py-2">事情による（黙示の合意が認められるかが争点）</td><td className="border border-slate-200 px-3 py-2">滋賀県社会福祉協議会事件（原審で黙示の合意を認定）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">本人以外に担い手のいない家族の介護・重い病気の看護があり、転居を伴う</td><td className="border border-slate-200 px-3 py-2">比較的高い（著しい不利益として権利の濫用になり得る）</td><td className="border border-slate-200 px-3 py-2">ネスレ日本事件、育児・介護休業法第26条</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">退職勧奨を断った後の異動など、嫌がらせや報復の目的がうかがえる</td><td className="border border-slate-200 px-3 py-2">比較的高い（不当な動機・目的）</td><td className="border border-slate-200 px-3 py-2">東亜ペイント事件の基準</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">異動先に業務上の必要性が見当たらず、会社が理由を説明しない</td><td className="border border-slate-200 px-3 py-2">事情による（必要性は広く認められる傾向）</td><td className="border border-slate-200 px-3 py-2">東亜ペイント事件（企業の合理的運営に寄与すれば必要性あり）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">就業規則に異動の定めがあり、限定の合意がなく、単身赴任や通勤時間の増加などの不利益にとどまる</td><td className="border border-slate-200 px-3 py-2">低い（通常甘受すべき程度とされやすい）</td><td className="border border-slate-200 px-3 py-2">東亜ペイント事件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">同じ勤務地での部署異動で、職種の限定もない</td><td className="border border-slate-200 px-3 py-2">低い</td><td className="border border-slate-200 px-3 py-2">東亜ペイント事件、労働契約法第7条</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。各判決の事案と厚生労働省「確かめよう労働条件」の要約をもとにした目安で、個別の事案の結論を示すものではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            限定の有無を確かめる資料としては、労働条件通知書、雇用契約書、就業規則（異動・転勤の条項）、入社時の求人票、勤務地限定・職種限定などの社員区分の規程が挙げられます。2024年4月1日以降に契約を締結・更新した方は、労働条件通知書の「変更の範囲」の欄が最も直接的な資料です（次の節でご説明します）。
          </p>
        </section>

        <section id="scope" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">労働条件通知書の「就業場所・業務の変更の範囲」の読み方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働基準法施行規則第5条第1項第1号の3は、労働契約の締結時に明示する労働条件として「就業の場所及び従事すべき業務に関する事項（就業の場所及び従事すべき業務の変更の範囲を含む。）」を定めています。厚生労働省のパンフレットによると、変更の範囲の明示が必要になるのは2024年4月1日以降に契約締結・契約更新をする労働者で、配置転換や在籍型出向の際の異動先の場所や業務は含まれますが、臨時的な応援業務や出張、研修などの一時的な変更先は含まれません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">記載のタイプ</th><th className="border border-slate-200 px-3 py-2 text-left">厚生労働省パンフレットの記載例（変更の範囲）</th><th className="border border-slate-200 px-3 py-2 text-left">異動を断る場面での読み方の目安</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">限定がない</td><td className="border border-slate-200 px-3 py-2">会社の定める営業所／会社内での全ての業務</td><td className="border border-slate-200 px-3 py-2">命令する権限は会社にある前提。争点は権利の濫用かどうか</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一部に限定がある</td><td className="border border-slate-200 px-3 py-2">愛知県内／東京本社、大阪支社及び名古屋支社</td><td className="border border-slate-200 px-3 py-2">範囲を超える命令は、同意がなければ限定合意に反する可能性が高い</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">完全に限定</td><td className="border border-slate-200 px-3 py-2">旭川センター／変更なし／雇入れ直後の従事すべき業務と同じ</td><td className="border border-slate-200 px-3 py-2">範囲外への異動には本人の同意が必要になる目安</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">一時的に限定</td><td className="border border-slate-200 px-3 py-2">会社の定める支店（ただし会社の承認を受けた場合はAブロック内の支店）</td><td className="border border-slate-200 px-3 py-2">限定の期間・条件（育児・介護中など）を就業規則で確認する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">記載例は厚生労働省「2024年4月からの備えは大丈夫ですか？」3〜5ページから抜粋。右列は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じパンフレットは、テレワークを行うことが通常想定されている場合は、自宅などテレワークの場所を就業場所として明示するよう求めています。フルリモートで採用された方が出社を前提とする拠点への異動を命じられた場合は、この欄にテレワークの場所がどう書かれているかが確認の要点になります。求人票の段階での明示事項は<Link href="/knowledge/job-posting/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">求人票の見方</Link>、関係する法律の全体像は<Link href="/knowledge/labor-law/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">労働法とは</Link>にまとめています。
          </p>
        </section>

        <section id="after-refuse" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">断ったときの扱いと、断る前に取りたい手順</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            異動を命じる権限が会社にあり、命令が権利の濫用に当たらない場合、正当な理由なく命令に従わないと業務命令違反として懲戒処分の対象になり得ます。東亜ペイント事件も、転勤命令を拒否した労働者が懲戒解雇された事案でした。ただし、懲戒は、行為の性質・態様その他の事情に照らして客観的に合理的な理由を欠き、社会通念上相当と認められない場合は無効です（労働契約法第15条）。命令自体が無効であれば、それに従わなかったことを理由とする懲戒も無効と判断されることになります。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>命令の内容（異動先・時期・業務）と理由を、できれば書面やメールで確認する</li>
            <li>労働条件通知書・雇用契約書・就業規則・求人票で、職種や勤務地の限定の有無を確認する</li>
            <li>育児・介護・病気など異動が難しい事情がある場合は、具体的な状況（介護の担い手、通院先など）を書面で会社に伝え、配慮を求める</li>
            <li>単身赴任手当・時期の延期・勤務地の代替案など、条件の調整を申し出る</li>
            <li>納得できない場合は、命令にすぐ拒否の回答をする前に、都道府県労働局の総合労働相談コーナーや弁護士に相談する</li>
          </ol>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働局では、相談のほか、労働局長による助言・指導や、紛争調整委員会によるあっせん（無料）を利用できます。なお、令和7年度のあっせんでは、処理を終えた4,220件のうち合意が成立したのは1,141件（27.0%）で、相手方の不参加などで打ち切りになったものが2,814件（66.7%）でした（厚生労働省「令和7年度個別労働紛争解決制度の施行状況」）。あっせんは参加が任意の手続きであるため、解決の見込みは目安として考えておく必要があります。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">「出向・配置転換」の相談件数の推移（当サイト集計）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「個別労働紛争解決制度の施行状況」から、「出向・配置転換」に関する件数を10年分抜き出して集計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">年度</th><th className="border border-slate-200 px-3 py-2 text-right">相談件数</th><th className="border border-slate-200 px-3 py-2 text-right">内訳延べ相談件数に占める割合</th><th className="border border-slate-200 px-3 py-2 text-right">労働局長の助言・指導の申出</th><th className="border border-slate-200 px-3 py-2 text-right">あっせんの申請</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">28年度（2016）</td><td className="border border-slate-200 px-3 py-2 text-right">9,244件</td><td className="border border-slate-200 px-3 py-2 text-right">3.0%</td><td className="border border-slate-200 px-3 py-2 text-right">427件</td><td className="border border-slate-200 px-3 py-2 text-right">130件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">29年度</td><td className="border border-slate-200 px-3 py-2 text-right">9,075件</td><td className="border border-slate-200 px-3 py-2 text-right">3.0%</td><td className="border border-slate-200 px-3 py-2 text-right">466件</td><td className="border border-slate-200 px-3 py-2 text-right">119件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">30年度</td><td className="border border-slate-200 px-3 py-2 text-right">9,177件</td><td className="border border-slate-200 px-3 py-2 text-right">2.8%</td><td className="border border-slate-200 px-3 py-2 text-right">495件</td><td className="border border-slate-200 px-3 py-2 text-right">124件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">元年度</td><td className="border border-slate-200 px-3 py-2 text-right">10,163件</td><td className="border border-slate-200 px-3 py-2 text-right">3.0%</td><td className="border border-slate-200 px-3 py-2 text-right">527件</td><td className="border border-slate-200 px-3 py-2 text-right">138件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">2年度</td><td className="border border-slate-200 px-3 py-2 text-right">10,438件</td><td className="border border-slate-200 px-3 py-2 text-right">3.0%</td><td className="border border-slate-200 px-3 py-2 text-right">509件</td><td className="border border-slate-200 px-3 py-2 text-right">134件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">3年度</td><td className="border border-slate-200 px-3 py-2 text-right">10,749件</td><td className="border border-slate-200 px-3 py-2 text-right">3.0%</td><td className="border border-slate-200 px-3 py-2 text-right">487件</td><td className="border border-slate-200 px-3 py-2 text-right">136件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">4年度</td><td className="border border-slate-200 px-3 py-2 text-right">10,322件</td><td className="border border-slate-200 px-3 py-2 text-right">3.3%</td><td className="border border-slate-200 px-3 py-2 text-right">508件</td><td className="border border-slate-200 px-3 py-2 text-right">108件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">5年度</td><td className="border border-slate-200 px-3 py-2 text-right">10,384件</td><td className="border border-slate-200 px-3 py-2 text-right">3.3%</td><td className="border border-slate-200 px-3 py-2 text-right">488件</td><td className="border border-slate-200 px-3 py-2 text-right">132件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">6年度</td><td className="border border-slate-200 px-3 py-2 text-right">11,615件</td><td className="border border-slate-200 px-3 py-2 text-right">3.7%</td><td className="border border-slate-200 px-3 py-2 text-right">628件</td><td className="border border-slate-200 px-3 py-2 text-right">153件</td></tr>
                <tr className="bg-petrol-soft font-medium"><td className="border border-slate-200 px-3 py-2">7年度（2025）</td><td className="border border-slate-200 px-3 py-2 text-right">12,682件</td><td className="border border-slate-200 px-3 py-2 text-right">3.9%</td><td className="border border-slate-200 px-3 py-2 text-right">723件</td><td className="border border-slate-200 px-3 py-2 text-right">168件</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">増減（28年度→7年度、当サイト算出）</td><td className="border border-slate-200 px-3 py-2 text-right">+37.2%</td><td className="border border-slate-200 px-3 py-2 text-right">+0.9ポイント</td><td className="border border-slate-200 px-3 py-2 text-right">+69.3%</td><td className="border border-slate-200 px-3 py-2 text-right">+29.2%</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">増減（6年度→7年度、当サイト算出）</td><td className="border border-slate-200 px-3 py-2 text-right">+9.2%</td><td className="border border-slate-200 px-3 py-2 text-right">+0.2ポイント</td><td className="border border-slate-200 px-3 py-2 text-right">+15.1%</td><td className="border border-slate-200 px-3 py-2 text-right">+9.8%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「令和7年度個別労働紛争解決制度の施行状況」参考 第1表（民事上の個別労働関係紛争の相談）・第3表（助言・指導申出）・第7表（あっせん申請）。件数は1回の相談で複数の内容にまたがる場合にそれぞれ計上した内訳延べ件数です。増減率は当サイト算出。統計の項目は「出向」と「配置転換」を合わせたもので、配置転換だけの件数は公表されていません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            10年間で、相談全体（内訳延べ件数）は310,520件から327,359件へ5.4%の増加でしたが、「出向・配置転換」の相談は37.2%増えています（当サイト算出）。令和7年度は、相談件数に対する助言・指導の申出件数の比率が「出向・配置転換」で5.7%（723÷12,682）と、相談全体の3.5%（11,382÷327,359）より高くなっています（当サイト算出）。単位の異なる件数の比較のため参考値ですが、相談にとどまらず労働局の手続きに進む割合が比較的高い分野といえます。
          </p>
        </section>

        <section id="job-change" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職を考えるときの判断材料</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            異動を断れる可能性が低い場合や、断れても職場に残ることに不安がある場合は、転職も選択肢になります。判断の際には、次の制度上の扱いを確認しておくと役立ちます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">退職の理由</th><th className="border border-slate-200 px-3 py-2 text-left">雇用保険上の区分（ハローワークの判断基準）</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">会社が職種転換等に際して、職業生活の継続のために必要な配慮を行わなかった</td><td className="border border-slate-200 px-3 py-2">特定受給資格者（解雇等により離職した者）に該当し得る</td><td className="border border-slate-200 px-3 py-2">雇用保険法施行規則第36条第6号</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事業所の移転により通勤が困難になった</td><td className="border border-slate-200 px-3 py-2">特定受給資格者（倒産等により離職した者）に該当し得る</td><td className="border border-slate-200 px-3 py-2">ハローワーク 特定受給資格者の範囲</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">会社の命令による転勤・出向に伴う別居を避けるため</td><td className="border border-slate-200 px-3 py-2">特定理由離職者（通勤不可能または困難）に該当し得る</td><td className="border border-slate-200 px-3 py-2">ハローワーク 特定理由離職者の範囲 (5)(f)</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">配偶者や扶養すべき親族と別居生活を続けることが困難になった</td><td className="border border-slate-200 px-3 py-2">特定理由離職者に該当し得る</td><td className="border border-slate-200 px-3 py-2">ハローワーク 特定理由離職者の範囲 (4)</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">契約時に明示された労働条件が事実と著しく相違した</td><td className="border border-slate-200 px-3 py-2">特定受給資格者に該当し得る（労働基準法第15条第2項により即時に契約を解除することもできる）</td><td className="border border-slate-200 px-3 py-2">雇用保険法施行規則第36条第2号、労働基準法第15条</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイト整理。該当するかどうかは、離職理由の資料をもとにハローワークが判断します。給付日数や給付制限の扱いは<Link href="/knowledge/unemployment-insurance/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">失業保険（雇用保険の基本手当）</Link>をご覧ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            転勤を理由に退職する場合は、会社が作成する離職証明書の離職理由が実態と合っているかを確認し、異議があれば申し出ることができます。家族の事情による退職の伝え方は<Link href="/knowledge/resignation-family-reasons/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">家庭の事情による退職</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">次の会社で確認したいこと</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>労働条件通知書・求人票の「就業場所の変更の範囲」と「業務の変更の範囲」の書き方（「会社の定める」か、地域や職種で限定されているか）</li>
            <li>勤務地限定・職種限定の社員区分の有無と、限定がある場合の賃金・昇進の違い</li>
            <li>テレワークの場所が就業場所として明示されているか</li>
            <li>過去の転勤・異動の実績（頻度、本人の希望の聞き方）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            「転勤なし」と書かれた求人の見極め方は<Link href="/purpose/no-relocation/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">転勤なしのエンジニア求人の見極め方</Link>、有期契約で働く方の契約更新については<Link href="/knowledge/yatoidome/" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">雇い止めとは</Link>をご覧ください。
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
            <li>最高裁判所 昭和61年7月14日第二小法廷判決 昭和59(オ)1318（東亜ペイント事件）裁判例結果詳細・判決全文：<a href="https://www.courts.go.jp/hanrei/62925/detail2/index.html" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.courts.go.jp/hanrei/62925/detail2/index.html</a></li>
            <li>最高裁判所 令和6年4月26日第二小法廷判決 令和5(受)604（滋賀県社会福祉協議会事件）裁判例結果詳細・判決全文：<a href="https://www.courts.go.jp/hanrei/92928/detail2/index.html" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.courts.go.jp/hanrei/92928/detail2/index.html</a></li>
            <li>厚生労働省「確かめよう労働条件」裁判例 2-2 配置転換（東亜ペイント事件・ネスレ日本事件・滋賀県社会福祉協議会事件）：<a href="https://www.check-roudou.mhlw.go.jp/hanrei/haichi/haiten.html" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.check-roudou.mhlw.go.jp/hanrei/haichi/haiten.html</a></li>
            <li>e-Gov 法令検索「労働契約法」（第3条・第7条・第8条・第14条・第15条）：<a href="https://laws.e-gov.go.jp/law/419AC0000000128" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://laws.e-gov.go.jp/law/419AC0000000128</a></li>
            <li>e-Gov 法令検索「育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律」（第26条）：<a href="https://laws.e-gov.go.jp/law/403AC0000000076" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://laws.e-gov.go.jp/law/403AC0000000076</a></li>
            <li>厚生労働省「子の養育又は家族介護を行い、又は行うこととなる労働者の職業生活と家庭生活との両立が図られるようにするために事業主が講ずべき措置に関する指針」（平成21年厚生労働省告示第509号）第2の11・15：<a href="https://www.mhlw.go.jp/content/11900000/001535677.pdf" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.mhlw.go.jp/content/11900000/001535677.pdf</a></li>
            <li>e-Gov 法令検索「労働基準法施行規則」（第5条第1項第1号の3）：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://laws.e-gov.go.jp/law/322M40000100023</a></li>
            <li>e-Gov 法令検索「労働基準法」（第15条）：<a href="https://laws.e-gov.go.jp/law/322AC0000000049" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://laws.e-gov.go.jp/law/322AC0000000049</a></li>
            <li>厚生労働省「2024年4月からの備えは大丈夫ですか？ 早めに確認して安心！」（労働条件明示のパンフレット 第1章 3〜5ページ）：<a href="https://www.mhlw.go.jp/content/11200000/001298244.pdf" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.mhlw.go.jp/content/11200000/001298244.pdf</a></li>
            <li>e-Gov 法令検索「雇用保険法施行規則」（第36条）：<a href="https://laws.e-gov.go.jp/law/350M50002000003" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://laws.e-gov.go.jp/law/350M50002000003</a></li>
            <li>ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」：<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html</a></li>
            <li>厚生労働省「令和7年度個別労働紛争解決制度の施行状況」（別添資料 4・7・10ページ、参考 第1表・第3表・第7表）：<a href="https://www.mhlw.go.jp/content/11909000/001719720.pdf" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.mhlw.go.jp/content/11909000/001719720.pdf</a></li>
            <li>厚生労働省 報道発表「『令和７年度個別労働紛争解決制度の施行状況』を公表します」：<a href="https://www.mhlw.go.jp/stf/houdou/newpage_00235.html" target="_blank" rel="noopener noreferrer" className="[130, 119, 124, 138, 134, 136, 108, 132, 153, 168]">https://www.mhlw.go.jp/stf/houdou/newpage_00235.html</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "出向とは", href: "/knowledge/shukko/" },
              { name: "転勤なしのエンジニア求人の見極め方", href: "/purpose/no-relocation/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "労働法とは", href: "/knowledge/labor-law/" },
              { name: "失業保険（雇用保険の基本手当）", href: "/knowledge/unemployment-insurance/" },
              { name: "家庭の事情による退職", href: "/knowledge/resignation-family-reasons/" },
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
