import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職の適性検査とは｜SPI3・玉手箱Ⅲ・GAB・CABの違いと受検方式を公式情報で整理【2026年】";
const DESCRIPTION =
  "転職（中途採用）の適性検査は、能力検査と性格検査の組み合わせが基本です。SPI3（中途向けSPI３-G）、SHLの玉手箱Ⅲ・GAB・CAB、TG-WEBの測定内容・所要時間・受検方式を公式情報で整理し、当サイト掲載96社の選考フローの記載も集計しました。";
const URL = "/knowledge/aptitude-test/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "what", label: "転職の適性検査とは：能力検査と性格検査" },
  { id: "products", label: "主な適性検査の測定内容と所要時間（公式情報の比較）" },
  { id: "methods", label: "SPI3の4つの受検方式の比較（当サイト作成）" },
  { id: "company", label: "当サイト掲載企業の選考フローに見る適性検査（当サイト集計）" },
  { id: "prepare", label: "受検前に確認しておきたいこと" },
  { id: "fair", label: "公正な採用選考と適性検査" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職の適性検査では何を測りますか？",
    a: "主な適性検査は、知的能力を測る検査（能力検査）と、性格・行動特性を測る検査（性格検査・パーソナリティ検査）の2つで構成されています。リクルートマネジメントソリューションズはSPIについて、能力検査は職種の違いを越えて共通して要求される知的能力を、性格検査は性格的な特徴に加えてどのような業務内容や職場の雰囲気に適応しやすいかを測定すると説明しています。日本エス・エイチ・エルのGAB・玉手箱Ⅲ・CABも、知的能力とパーソナリティ（OPQ）の両面を測定する検査です。",
  },
  {
    q: "中途採用のSPIは新卒向けと違いますか？",
    a: "SPI３には大卒採用向け・中途採用向け・高卒採用向けのテストがあり、中途採用向けは「SPI３-G」と案内されています。公式ページでは、中途採用向けの報告書で「職務への適応のしやすさ」と「組織への適応のしやすさ」をそれぞれ5段階で確認できると説明しています。出題内容が新卒向けとどう異なるかは公式ページに記載がなく、当サイトでは確認できていません。",
  },
  {
    q: "対策本で勉強すると点数は上がりますか？",
    a: "SPI３の公式サイト（「SPI３の特長」ページのよくある質問）では、受検者が「対策本」を利用して事前学習を行った場合も、能力検査の得点には影響がないことを実験により確認していると記載されています。これは提供会社の見解であり、他社の検査にそのまま当てはまるとは限りません。テストセンターの受検者には、マイページに検査の仕組みや回答方法を練習するページが用意されています。",
  },
  {
    q: "以前受けたSPIの結果を別の会社に送ることはできますか？",
    a: "テストセンター（オンライン会場を含む）で過去1年以内に受検した場合は、「前回結果送信」で前回の結果を別の企業に送ることができます。送れるのは最新の結果のみで、検査ごとに送信するか受け直すかを選べます。送信手続きの完了後は取り消しできません。新たに受検したか前回結果を送信したかは企業に通知されないと案内されています。WEBテスティングやインハウスCBTの結果を使い回す仕組みについては、公式サイトに記載がありません。",
  },
  {
    q: "自宅で受ける適性検査ではどのような準備が必要ですか？",
    a: "SPI３のWEBテスティングでは、受検者のパソコン（Windows 11またはmacOS 10.13以降）と、1台あたり5Mbps相当以上の回線が推奨されており、タブレット・スマートフォンでは受検できません。テストセンターのオンライン会場では、顔写真付きで有効期限内の本人確認書類の原本、シャープペンシルまたは鉛筆、A4白紙のメモ用紙2枚までを用意し、監督者と画面で接続して受検します。検査中は計算機を使用できません。",
  },
  {
    q: "エンジニア職の転職ではどの適性検査が使われますか？",
    a: "どの検査を使うかは応募先の企業が決めるため、一概には言えません。日本エス・エイチ・エルのCABは、ITエンジニアやデジタル人材のポテンシャルを測定する検査で、新卒・中途を問わずエンジニア未経験者にも使えると説明されています。当サイト掲載の企業ページ96社のうち、選考フローに適性検査・適性試験やWebテストの記載があるのは20社で、検査名まで記載しているのは野村総合研究所（SPI形式）の1社でした。受検案内に記載された検査名と受検方式で確認するのが確実です。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 提供会社の公式製品ページから整理（2026年12月11日確認）
const productRows: {
  name: string;
  maker: string;
  measure: string;
  time: string;
  format: string;
  note: string;
}[] = [
  {
    name: "SPI３（中途採用向けはSPI３-G）",
    maker: "リクルートマネジメントソリューションズ",
    measure: "基礎能力検査・性格検査",
    time: "公式ページに記載なし（実施方法とテストの種類により異なる）",
    format: "テストセンター・WEBテスティング・インハウスCBT・ペーパーテスティング",
    note: "中途向け報告書で職務・組織への適応のしやすさを5段階で表示",
  },
  {
    name: "GAB",
    maker: "日本エス・エイチ・エル",
    measure: "言語・計数・英語・パーソナリティ（OPQ）",
    time: "合計80〜90分",
    format: "紙・Web・テストセンター方式",
    note: "英語はテストセンター方式のみ。新卒・中途を問わず使用。AI監視機能付きのWebGAB Secureもある",
  },
  {
    name: "玉手箱Ⅲ",
    maker: "日本エス・エイチ・エル",
    measure: "言語・計数・英語・パーソナリティ（OPQ）",
    time: "合計49分（言語・計数・英語は各約10分）",
    format: "Web",
    note: "計数は四則逆算、言語は約1000字の文章の大意把握",
  },
  {
    name: "CAB",
    maker: "日本エス・エイチ・エル",
    measure: "四則逆算・法則性・命令表・暗号・パーソナリティ（OPQ）",
    time: "合計72〜95分",
    format: "紙・Web・テストセンター方式",
    note: "ITエンジニア・デジタル人材向け。ITやプログラミングの知識は問わない。新卒・中途を問わず使用",
  },
  {
    name: "TG-WEB",
    maker: "ヒューマネージ",
    measure: "コンピテンシー、パーソナリティ、判断推理力（言語・数理）など検査を組み合わせ",
    time: "公式ページに記載なし",
    format: "Web（AI監視型のTG-WEB eyeもある）",
    note: "新卒採用・キャリア採用・従業員向けの専用検査があると案内",
  },
];

// SPI３ 公式サイト（料金・プラン、よくある質問、テストセンター情報）から整理（2026年12月11日確認）
const methodRows: {
  method: string;
  place: string;
  device: string;
  supervise: string;
  tag: string;
  note: string;
}[] = [
  {
    method: "テストセンター（リアル会場）",
    place: "リクルートMSが運営する会場（常設は札幌・仙台・東京・名古屋・大阪・広島・福岡の7都市）",
    device: "会場のパソコン。筆記用具・メモ用紙は会場が用意し、私物は使用不可",
    supervise: "対面の監督者。顔写真付き本人確認書類（原本）と受検票が必要",
    tag: "大卒（公式FAQでは中途採用にも利用可）",
    note: "性格検査は予約時に自宅などで先に受検。過去1年以内の結果は前回結果送信が可能。受検料は不要",
  },
  {
    method: "テストセンター（オンライン会場）",
    place: "自宅など",
    device: "自分のパソコン。シャープペンシルまたは鉛筆、A4白紙のメモ用紙2枚まで",
    supervise: "監督者と画面で接続し、リアルタイムで監督。本人確認書類（原本）が必要",
    tag: "同上",
    note: "リアル会場と同じくテストセンターの受検結果として扱われる",
  },
  {
    method: "WEBテスティング",
    place: "自宅など、都合のよい時間と場所",
    device: "自分のパソコン（タブレット・スマートフォン不可）。回線は1台あたり5Mbps相当以上を推奨",
    supervise: "公式ページに監督の記載なし",
    tag: "（対象の表示なし）",
    note: "公式は「受検者の負荷が最も少ない方法」と説明。企業は性格検査のみの実施も選べる",
  },
  {
    method: "インハウスCBT",
    place: "応募先の企業（来社時）",
    device: "応募先企業のパソコン",
    supervise: "応募先企業が実施",
    tag: "中途",
    note: "SPIの実施・結果の確認・面接を1日で完了できると説明",
  },
  {
    method: "ペーパーテスティング",
    place: "企業が用意した会場",
    device: "マークシート",
    supervise: "企業が実施",
    tag: "高卒",
    note: "会社説明会などで大人数に実施する場合に向くと説明",
  },
];

// 当サイト集計：app/company/*/page.tsx 96ページの選考フローの記載（2026年12月11日集計・20社）
const companyRows: { name: string; href: string; wording: string; kind: string }[] = [
  { name: "富士通", href: "/company/fujitsu/", wording: "書類選考の後に「適性検査・Webテスト」", kind: "選考フローに記載" },
  { name: "野村総合研究所（NRI）", href: "/company/nri/", wording: "書類選考の後に「適性検査（Web。一般にSPI形式と案内される）」", kind: "選考フローに記載" },
  { name: "リコー", href: "/company/ricoh/", wording: "書類選考の後に「適性検査」（公式キャリア採用ページの流れ）", kind: "選考フローに記載" },
  { name: "SBIホールディングス", href: "/company/sbi/", wording: "複数回の面接と並んで「適性検査」（グループ各社・ポジションにより異なる）", kind: "選考フローに記載" },
  { name: "フューチャー", href: "/company/future/", wording: "「適性検査やスキル確認」", kind: "選考フローに記載" },
  { name: "トヨタ自動車", href: "/company/toyota/", wording: "トヨタ本体は「書類選考→適性検査→面接（複数回）」", kind: "選考フローに記載" },
  { name: "NTTデータ", href: "/company/ntt-data/", wording: "一次面接の後に「適性試験・最終面接」", kind: "選考フローに記載" },
  { name: "SHIFT", href: "/company/shift/", wording: "「書類選考・適性試験（職種により独自試験あり）」（公式キャリア採用ページの流れ）", kind: "選考フローに記載" },
  { name: "BIPROGY", href: "/company/biprogy/", wording: "ポジションによっては適性検査", kind: "職種・ポジションによる" },
  { name: "キヤノン", href: "/company/canon/", wording: "職種・時期により適性検査の有無が変動", kind: "職種・ポジションによる" },
  { name: "伊藤忠テクノソリューションズ（CTC）", href: "/company/ctc/", wording: "ポジションによっては適性検査", kind: "職種・ポジションによる" },
  { name: "サイバーエージェント", href: "/company/cyberagent/", wording: "応募職種に応じて適性検査（Web検査）", kind: "職種・ポジションによる" },
  { name: "DMM.com", href: "/company/dmm/", wording: "適性検査（ポジションにより実施）", kind: "職種・ポジションによる" },
  { name: "DTS", href: "/company/dts/", wording: "ポジションによっては適性検査", kind: "職種・ポジションによる" },
  { name: "富士ソフト", href: "/company/fujisoft/", wording: "ポジションにより適性検査やスキル確認", kind: "職種・ポジションによる" },
  { name: "IIJ", href: "/company/iij/", wording: "ポジションにより適性検査や技術確認", kind: "職種・ポジションによる" },
  { name: "LINEヤフー", href: "/company/line-yahoo/", wording: "職種によりWebテストや技術課題、コーディングテスト", kind: "職種・ポジションによる" },
  { name: "オービック", href: "/company/obic/", wording: "ポジションにより適性検査やスキル確認", kind: "職種・ポジションによる" },
  { name: "タイミー", href: "/company/timee/", wording: "（職種により）Webテスト・技術課題", kind: "職種・ポジションによる" },
  { name: "TIS", href: "/company/tis/", wording: "ポジションにより適性検査やスキル確認", kind: "職種・ポジションによる" },
];

export default function AptitudeTestPage() {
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
          { name: "転職の適性検査とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          転職の適性検査とは｜SPI3・玉手箱Ⅲ・GAB・CABの違いと受検方式を公式情報で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月11日 | 公式資料の確認日: 2026年12月11日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職の適性検査とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              転職（中途採用）の適性検査は、知的能力を測る「能力検査」と、性格や行動特性を測る「性格検査」を組み合わせたものが一般的です。代表的な検査には、リクルートマネジメントソリューションズのSPI３（中途採用向けはSPI３-G）、日本エス・エイチ・エルのGAB・玉手箱Ⅲ・CAB、ヒューマネージのTG-WEBがあり、受検方式は会場・自宅のパソコン・応募先企業のパソコン・マークシートに分かれます。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・SPI３は年間16,500社・276.6万人が受検（2026年3月期実績、提供会社公表）。中途採用での導入実績は約5,800社以上（2017年度、Gシリーズの利用実績法人数）</li>
              <li>・所要時間は、玉手箱Ⅲが合計49分、GABが合計80〜90分、CABが合計72〜95分（日本エス・エイチ・エル公表）</li>
              <li>・SPI３のテストセンターで過去1年以内に受検した結果は、別の企業に送信できます（前回結果送信）</li>
              <li>・当サイト掲載の企業ページ96社のうち、選考フローに適性検査・適性試験・Webテストの記載があるのは20社（当サイト集計）</li>
              <li>・どの検査をどの方式で受けるかは応募先が決めるため、受検案内の検査名と方式を確認することが出発点です</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、転職の選考で課される適性検査について、提供会社の公式サイトに記載された測定内容・所要時間・受検方式に絞って整理しています。問題の解き方や出題例は扱っていません。当サイトに掲載している企業ページのうち、選考フローに適性検査の記載がある企業の数は、当サイトで集計しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          エンジニア職の選考では、適性検査とは別にコーディングテストや技術面接が行われることもあります。それぞれの準備は<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト対策</Link>と<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接対策ガイド</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月11日"
          sources={[
            "リクルートマネジメントソリューションズ SPI３公式サイト（総合トップ、中途採用向け、特長、料金・プラン、よくある質問、テストセンター情報・よくある質問）",
            "日本エス・エイチ・エル アセスメント一覧、GAB・玉手箱Ⅲ・CABの製品ページ、日本エス・エイチ・エルの強み",
            "ヒューマネージ 適性アセスメント TG-WEB",
            "厚生労働省「公正な採用選考の基本」、e-Gov 法令API v2 職業安定法 第5条の5",
            "当サイトの企業ページ96件の選考フローの記載（当サイト集計）",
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

        <section id="what" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職の適性検査とは：能力検査と性格検査</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            適性検査は、応募者の資質を共通の物差しで測り、書類選考や面接の判断材料にするための検査です。リクルートマネジメントソリューションズによると、SPIはSynthetic Personality Inventory（総合適性検査）の略で、1974年に「学歴や職歴などの表面的な情報だけではなく、個人の資質をベースとした採用選考に寄与したい」という考え方から生まれました。SPIは大きく「能力検査」と「性格検査」に分かれ、能力検査は職種の違いを越えて共通して要求される知的能力を、性格検査は性格的な特徴に加えてどのような業務内容や職場の雰囲気に適応しやすいかを数値化するとされています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本エス・エイチ・エルの検査も、知的能力とパーソナリティの両面を測る構成です。パーソナリティ検査（OPQ）は、4つの行動に関する記述の中から自分に最も近いものと最も遠いものを1つずつ選ぶ形式で、GABの製品ページでは「作為的な回答がしにくい形式」と説明されています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">中途採用での使われ方</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            SPI３の中途採用向けページは、中途採用では職歴の確認に面接の時間を取られやすいことや、社風になじめず早期に退職する例があることを課題として挙げています。中途採用向けの報告書では、「チームワーク」や「リーダーシップ」など職務に必要な要素への適応のしやすさと、自社の社風との相性（組織への適応のしやすさ）を、それぞれ5段階で確認できると説明しています。また、報告書内の質問例を面接で使えることも特長として挙げられています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            このため、転職の適性検査は、学力試験として合否を一律に決めるものというよりも、初期選考の材料や面接で確かめる観点として使われることが多いと考えられます。ただし、結果をどの段階でどう使うかは企業ごとに異なり、公表されていないことがほとんどです。
          </p>
        </section>

        <section id="products" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">主な適性検査の測定内容と所要時間（公式情報の比較）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、主な適性検査について、公式の製品ページに記載された測定項目・所要時間・実施形態を同じ項目でそろえました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>検査名</th>
                  <th className={th}>提供会社</th>
                  <th className={th}>測定項目</th>
                  <th className={th}>所要時間</th>
                  <th className={th}>実施形態</th>
                  <th className={th}>備考</th>
                </tr>
              </thead>
              <tbody>
                {productRows.map((r) => (
                  <tr key={r.name}>
                    <td className={td}>{r.name}</td>
                    <td className={td}>{r.maker}</td>
                    <td className={td}>{r.measure}</td>
                    <td className={td}>{r.time}</td>
                    <td className={td}>{r.format}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月11日確認）。各社の公式製品ページの記載のみで整理しています。GAB・玉手箱Ⅲ・CABの製品ページでは、GABとCABは新卒・中途を問わず使われていると説明されており（玉手箱Ⅲのページには採用区分の記載はありません）、結果の比較対象となる集団（ノルム）はいずれも「大卒」と記載されています。企業が実施方法や科目を選べるため、実際に受ける検査の時間や科目は受検案内でご確認ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">利用規模の公表値</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            リクルートマネジメントソリューションズは、SPI３を年間16,500社・276.6万人が受検していると公表しています（2026年3月期実績）。中途採用での導入実績は約5,800社以上とされていますが、これは2017年度のGシリーズ（中途向け）の利用実績法人数で、最新の値ではありません。同社は、利用企業の約67％が中小企業であるとも説明しています。日本エス・エイチ・エルは、国内で年間約9,000社の企業にサービスを提供していると公表しています（適性検査以外のサービスを含むかどうかは記載がありません）。いずれも提供会社自身の公表値です。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">エンジニア職向けのCAB</h3>
          <p className="text-slate-600 leading-relaxed">
            CABは、ITエンジニアやデジタル人材のポテンシャルを測定する検査です。日本エス・エイチ・エルは、ITやプログラミングに関する知識を問わない出題形式で、新卒・中途を問わずエンジニア未経験者にも使えると説明しています。知的能力の科目は、等式の未知数を求める「四則逆算」、図形群の法則性を見分ける「法則性」、指示・命令を記憶して使いこなす「命令表」、事象の背後にある構造を推理する「暗号」の4つで、SE・プログラマー・カスタマーエンジニア・プロジェクトマネージャーそれぞれの職務適性を予測するとしています。ただし、エンジニア職の採用でCABが使われるとは限らず、どの検査を使うかは企業が選びます。
          </p>
        </section>

        <section id="methods" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SPI3の4つの受検方式の比較（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            SPI３の実施方法は、テストセンター・WEBテスティング・インハウスCBT・ペーパーテスティングの4つです。どの方式で実施するかは企業が選びます。テストセンターはリアル会場とオンライン会場の2種類があり、どちらで受けてもテストセンターの受検結果として等しく扱われるとされています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>受検方式</th>
                  <th className={th}>受検場所</th>
                  <th className={th}>使う機器・持ち物</th>
                  <th className={th}>監督・本人確認</th>
                  <th className={th}>料金ページの対象表示</th>
                  <th className={th}>主な特徴</th>
                </tr>
              </thead>
              <tbody>
                {methodRows.map((r) => (
                  <tr key={r.method}>
                    <td className={td}>{r.method}</td>
                    <td className={td}>{r.place}</td>
                    <td className={td}>{r.device}</td>
                    <td className={td}>{r.supervise}</td>
                    <td className={td}>{r.tag}</td>
                    <td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月11日確認）。SPI３公式サイトの「料金・プラン」「よくある質問」「テストセンター情報」「テストセンター よくある質問」の記載のみで整理しました。「料金ページの対象表示」は、料金・プランのページで各方式に付されている表示（大卒・中途・高卒）をそのまま記載したもので、その方式が他の採用区分で使えないという意味ではありません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            料金・プランのページで「中途」と表示されているのはインハウスCBTで、応募者が来社した際に企業のパソコンで受検し、SPIの実施・結果の確認・面接を1日で完了できると説明されています。一方、テストセンターについても、人事担当者向けのよくある質問で「中途採用にもご利用いただけます」と回答されています。転職の選考では、来社して受けるか、自宅で受けるか、テストセンターで受けるかのいずれもあり得ます。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">当サイト掲載企業の選考フローに見る適性検査（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、エンジニアの転職先として掲載している企業ページ96件の本文（選考フロー・よくある質問など）を対象に、「適性検査」「適性試験」「Webテスト」「WEBテスト」「SPI」「玉手箱」「GAB」「CAB」「TG-WEB」「性格検査」「能力検査」の語を検索しました。該当したのは20社（20.8％）で、検査名まで記載しているのは野村総合研究所（SPI形式）の1社でした。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>選考フローの一段階として適性検査・適性試験を記載している企業：8社</li>
            <li>「ポジションにより」「職種により」など、実施が条件付きと記載している企業：12社</li>
            <li>検査名まで記載している企業：1社（野村総合研究所。「一般にSPI形式と案内される」）</li>
          </ul>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>企業</th>
                  <th className={th}>当サイト企業ページの記載</th>
                  <th className={th}>区分</th>
                </tr>
              </thead>
              <tbody>
                {companyRows.map((r) => (
                  <tr key={r.href}>
                    <td className={td}>
                      <Link href={r.href} className="text-blue-600 hover:underline">{r.name}</Link>
                    </td>
                    <td className={td}>{r.wording}</td>
                    <td className={td}>{r.kind}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト集計（2026年12月11日）。当サイトの企業ページ（/company/ 配下の96ページ）の本文を上記の語で検索し（「Webテスト」は「WEBテスト」も含む。「適性」単独は企業文化への適性などの用例が多いため対象外としました）、該当したページの記載を「選考フローに記載」と「職種・ポジションによる」に分類しました。各企業ページの選考フローは、それぞれのページに記載した公式採用情報や公開情報をもとにしたもので、ページによっては転職メディアなどの公開情報を含みます。適性検査の記載がない企業ページも、適性検査を実施していないことを意味するものではありません。実際の選考内容は応募する求人ごとに異なるため、各社の募集要項と受検案内でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            集計の結果、当サイト掲載企業では、適性検査を「ポジションによる」「職種による」と記載している企業（12社）が、選考フローの一段階として記載している企業（8社）より多い結果でした。また、LINEヤフー・タイミー・フューチャーなどでは、Webテストや適性検査と並んで技術課題やコーディングテスト、スキル確認が挙げられています。エンジニア職の転職では、適性検査だけでなく技術面の確認と組み合わせて選考されることを前提に準備を進めるのが現実的です。
          </p>
        </section>

        <section id="prepare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">受検前に確認しておきたいこと</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            提供会社の公式情報から、受検者が事前に確認できる事項を整理しました。問題の傾向や解き方については、提供会社が公開していないため本記事では扱っていません。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">検査名と受検方式を受検案内で確認する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じSPI３でも、テストセンター・WEBテスティング・インハウスCBTでは受検場所や必要な機器が異なります。SPI３のテストセンターでは、企業から送られる案内メールのURLと企業別受検IDで手続きを行います。どの検査をどの方式で受けるのか、受検期限はいつかを、案内メールで最初に確認してください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">受検環境を整える</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>SPI３のWEBテスティング・インハウスCBTの推奨環境は、Windows 11またはmacOS 10.13以降のパソコン、Google Chrome・Microsoft Edge・Safari 7.0以上、1台あたり5Mbps相当以上の回線です。タブレット・スマートフォンでは受検できません。</li>
            <li>テストセンターでは、検査中に計算機を使用できません。オンライン会場では、シャープペンシルまたは鉛筆（ボールペン不可）と、A4白紙のメモ用紙2枚までを自分で用意します。</li>
            <li>テストセンターでは、顔写真付き・原本・有効期限内の本人確認書類が必要です。リアル会場ではこれに加えて受検票（受検予約完了画面の印刷など）が必要です。</li>
            <li>テストセンターでは遅刻すると受検できません。予約変更・取消は各ターム開始の1時間前まで受け付けています。欠席が2回になると、受検の予約や前回結果送信ができなくなります。</li>
          </ul>
          <h3 className="text-lg font-bold text-slate-800 mb-2">対策の考え方</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            SPI３の公式サイト（「SPI３の特長」ページのよくある質問）では、受検者が「対策本」を利用して事前学習を行った場合も、能力検査の得点には影響がないことを実験により確認していると記載されています。また、SPIの結果について「すべて高い方が良い」あるいは「極端な人はダメ」といった見かたは適切ではないとしています。テストセンターの受検者向けには、マイページに検査の仕組みや回答方法を練習するページが用意されており、初めて受検する人は必ず一度は見るよう案内されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            これらの記載を踏まえると、事前の準備としては、問題の暗記よりも、受検方式・画面操作・時間配分に慣れておくことと、当日の環境を整えておくことが中心になると考えられます。ただし、上記は提供会社の見解であり、他社の検査にも同様に当てはまるかは確認できていません。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            性格検査については、日本エス・エイチ・エルのOPQのように、複数の記述から最も近いもの・遠いものを選ぶ形式もあります。面接で話す内容と大きく食い違うと、かえって確認の質問が増えることも考えられます。自分の行動特性を事前に整理しておくことは、性格検査と面接の両方に役立ちます。整理の方法は<Link href="/knowledge/self-analysis/" className="text-blue-600 hover:underline">エンジニアの自己分析</Link>でご説明しています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">前回結果送信を使うかどうか</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            SPI３のテストセンター（オンライン会場を含む）で過去1年以内に受検したことがある場合は、前回の結果を別の企業に送信できます。送れるのは最新の結果のみで、それ以前の結果を選ぶことはできません。性格検査・能力検査・英語能力検査ごとに、送信するか受け直すかを選べます。送信手続きの完了後は取り消しできず、新たに受検したか前回結果を送信したかは企業に通知されないとされています。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">不正行為の扱い</h3>
          <p className="text-slate-600 leading-relaxed">
            SPI３のテストセンターでは、不正行為を発見した場合は、その場で受検を中断し、企業に連絡するとされています。他人の補助を受けること、禁止されているものを使用すること、問題を撮影・書き留めて持ち出すこと、自分以外の人のために受検すること（替え玉受検）などが不正行為として挙げられています。GABにはAIプロクタリング（監視機能）を搭載したWebGAB Secureが、TG-WEBにはAI監視型のWebテスト（TG-WEB eye）があり、自宅で受けるWebテストでも監視の仕組みが導入されています。
          </p>
        </section>

        <section id="fair" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">公正な採用選考と適性検査</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省の「公正な採用選考の基本」は、採用選考を「応募者の基本的人権を尊重すること」と「応募者の適性・能力に基づいた基準により行うこと」の2点を基本的な考え方として実施することが大切であるとしています。同ページは、本籍・出生地、家族、住宅状況、生活環境・家庭環境、宗教、支持政党、尊敬する人物、思想などの適性・能力に関係のない事項を、応募用紙や面接、作文の題材などで把握することは就職差別につながるおそれがあるとしています。同ページの中に適性検査そのものについての記載はありませんが、適性検査も採用選考の一部として、この考え方の対象になると考えられます。
          </p>
          <p className="text-slate-600 leading-relaxed">
            また、職業安定法第5条の5は、求人者や労働者の募集を行う者が求職者の個人情報を収集・保管・使用する際は、業務の目的の達成に必要な範囲内で、目的を明らかにして行わなければならないと定めています（本人の同意がある場合その他正当な事由がある場合を除く）。適性検査の結果の利用目的は、受検案内や応募時の個人情報の取扱いに関する説明で確認できます。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>エンジニア職の実技選考：<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト対策</Link></li>
            <li>技術面での質問への備え：<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接対策ガイド</Link></li>
            <li>強み・志向の整理：<Link href="/knowledge/self-analysis/" className="text-blue-600 hover:underline">エンジニアの自己分析</Link></li>
            <li>応募から内定までの日程の組み方：<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">エンジニア転職のスケジュール</Link></li>
            <li>自宅で受ける選考の通信環境：<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月11日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>リクルートマネジメントソリューションズ SPI公式サイト 総合トップ：<a href="https://www.spi.recruit.co.jp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.spi.recruit.co.jp/</a></li>
            <li>SPI３ 中途採用向け適性検査「SPI３-G」：<a href="https://www.spi.recruit.co.jp/spi3/service/spi3_g.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.spi.recruit.co.jp/spi3/service/spi3_g.html</a></li>
            <li>SPI３の特長：<a href="https://www.spi.recruit.co.jp/spi3/features/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.spi.recruit.co.jp/spi3/features/</a></li>
            <li>SPI３ 料金・プラン：<a href="https://www.spi.recruit.co.jp/spi3/charge/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.spi.recruit.co.jp/spi3/charge/</a></li>
            <li>SPI３ よくある質問：<a href="https://www.spi.recruit.co.jp/spi3/faq/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.spi.recruit.co.jp/spi3/faq/</a></li>
            <li>SPI３ テストセンター【人事・採用担当者向け】導入・運用ガイド：<a href="https://www.spi.recruit.co.jp/testcenter/guide/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.spi.recruit.co.jp/testcenter/guide/</a></li>
            <li>SPI３ テストセンター よくある質問：<a href="https://www.spi.recruit.co.jp/testcenter/faq.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.spi.recruit.co.jp/testcenter/faq.html</a></li>
            <li>日本エス・エイチ・エル アセスメント一覧：<a href="https://www.shl.co.jp/service/assessment/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.shl.co.jp/service/assessment/</a></li>
            <li>日本エス・エイチ・エル GAB：<a href="https://www.shl.co.jp/service/assessment/gab/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.shl.co.jp/service/assessment/gab/</a></li>
            <li>日本エス・エイチ・エル 玉手箱Ⅲ：<a href="https://www.shl.co.jp/service/assessment/tamatebako3/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.shl.co.jp/service/assessment/tamatebako3/</a></li>
            <li>日本エス・エイチ・エル CAB：<a href="https://www.shl.co.jp/service/assessment/cab/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.shl.co.jp/service/assessment/cab/</a></li>
            <li>日本エス・エイチ・エル 日本エス・エイチ・エルの強み：<a href="https://www.shl.co.jp/aboutus/strength/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.shl.co.jp/aboutus/strength/</a></li>
            <li>ヒューマネージ 適性アセスメント TG-WEB：<a href="https://www.humanage.co.jp/tg-web/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.humanage.co.jp/tg-web/</a></li>
            <li>厚生労働省「公正な採用選考の基本」：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/newpage_56780.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/newpage_56780.html</a></li>
            <li>e-Gov 法令API v2 職業安定法（第5条の5）：<a href="https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/api/2/law_data/322AC0000000141?asof=2026-12-11</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "コーディングテスト対策【頻出領域とLeetCode・AtCoder活用法】", href: "/knowledge/coding-test/" },
              { name: "エンジニア転職の技術面接対策【質問テーマと回答の組み立て方】", href: "/knowledge/tech-interview/" },
              { name: "エンジニアの自己分析【キャリア棚卸しワークシート】", href: "/knowledge/self-analysis/" },
              { name: "エンジニア転職のスケジュール【在職中・週次の進め方】", href: "/knowledge/timeline/" },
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
