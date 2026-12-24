import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "SESの見分け方｜求人票で見る欄と37号告示・疑義応答集38問で確かめる契約と実態【2026年】";
const DESCRIPTION =
  "求人がSES（客先常駐の準委任）かどうかを、求人票の明示事項と会社の公開情報から見分ける方法をご説明します。厚生労働省の37号告示の判断項目と疑義応答集38問を当サイトで集計し、面接で確かめる項目の対応表も掲載します。";
const URL = "/knowledge/ses-identify/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "law", label: "SES・派遣・請負は法令上どう区別されるか" },
  { id: "posting", label: "見分け方1：求人票のどの欄を見るか" },
  { id: "company", label: "見分け方2：会社の公開情報（人材サービス総合サイト）" },
  { id: "criteria", label: "37号告示の判断項目と面接で確かめる項目（当サイトの整理）" },
  { id: "qa", label: "疑義応答集38問の項目別集計（当サイト集計）" },
  { id: "scenes", label: "常駐先でよくある場面と判断の分かれ目" },
  { id: "multi", label: "多重下請と「使用者不明型」の見分け方" },
  { id: "related", label: "SESの働き方・転職の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "求人票だけでSESの求人かどうかは分かりますか？",
    a: "求人票だけで確定することはできませんが、手がかりは得られます。職業安定法施行規則第4条の2第3項により、派遣労働者として雇用する場合は「派遣労働者として雇用しようとする旨」を明示する必要があります。この記載がなく、就業場所（変更の範囲を含む）に「顧客先」「当社が指定する場所」などと書かれている場合は、派遣ではない形（準委任・請負）での客先常駐、つまりSESの可能性があります。最終的には面接で、配属の決め方と日々の指示を誰が出すかを確認することをおすすめします。",
  },
  {
    q: "SES（準委任）にも偽装請負の判断基準は当てはまりますか？",
    a: "当てはまります。厚生労働省の疑義応答集（第3集）Q1は、準委任契約で行われる場合でも、実態として発注者と受注者側の労働者との間に指揮命令関係があれば、契約の形式を問わず労働者派遣事業に該当すると回答しています。判断は契約形式ではなく、「労働者派遣事業と請負により行われる事業との区分に関する基準」（昭和61年労働省告示第37号）に基づいて実態に即して行われます。",
  },
  {
    q: "常駐先との面談（顔合わせ）は違法ですか？",
    a: "疑義応答集（第2集）問13は、発注者が請負労働者の職務経歴書を求めたり事前面談を行ったりすることは、一般的には配置の決定に影響を与えるため、労働者派遣事業または労働者供給事業と判断されることがあると回答しています。特に、面談などの結果で発注者が特定の者を指名したり就業を拒否したりする場合は、配置の決定・変更に関与していると判断されることになります。個別の事案が違法かどうかは、都道府県労働局が実態に即して判断します。",
  },
  {
    q: "スキルシートの提出は偽装請負に当たりますか？",
    a: "疑義応答集（第3集）Q7は、受注者側の技術力を判断する一環として、技術・技能レベルと経験年数等を記載したスキルシートの提出を求めても、個人を特定できるものではなく、発注者が個々の労働者を指名したり就業を拒否したりできるものでなければ、直ちに偽装請負と判断されるわけではないと回答しています。個人を特定できる形で提出され、それによって人選が行われる場合は、この前提から外れます。",
  },
  {
    q: "会社が労働者派遣事業の許可を持っているかはどこで調べられますか？",
    a: "厚生労働省の「人材サービス総合サイト」に、労働者派遣事業と職業紹介事業の許可を得た、または届出を行った事業所すべての情報が掲載されています。許可・届出受理番号、事業主名称・事業所名称、所在地などのほか、事業主が受けている行政処分の内容等も備考欄に掲載されます。ただし、許可があることだけでは、個別の求人が派遣か準委任かは分かりません。",
  },
  {
    q: "偽装請負かもしれないと思ったら、どこに相談すればよいですか？",
    a: "労働者派遣と請負の区分は、各都道府県労働局が実態に即して個別に判断します（厚生労働省の疑義応答集のページ）。東京労働局は、自分の使用者からではなく発注者から直接業務の指示や命令をされる場合は偽装請負である可能性が高いと説明し、相談窓口を案内しています。相談の前に、誰からどのような指示を受けたかを日付とともに記録しておくと、状況を説明しやすくなります。",
  },
];

const lawRows = [
  { type: "労働者派遣", who: "派遣先（受け入れ企業）", rule: "自己の雇用する労働者を、当該雇用関係の下に、かつ、他人の指揮命令を受けて、当該他人のために労働に従事させること（労働者派遣法第2条第1号）。事業として行うには厚生労働大臣の許可が必要（同法第5条）" },
  { type: "請負", who: "受注者（雇用主）", rule: "労働の結果としての仕事の完成を目的とするもの（民法第632条）。発注者と受注者側の労働者との間に指揮命令関係を生じない（疑義応答集第3集A1）" },
  { type: "準委任（SESの多く）", who: "受注者（雇用主）", rule: "一定の業務処理を委託する契約で、仕事の完成義務を負わない（中小企業庁ガイドライン質問7）。指揮命令関係を生じない点は請負と同様（疑義応答集第3集A1）" },
  { type: "労働者供給", who: "供給先", rule: "供給契約に基づいて労働者を他人の指揮命令を受けて労働に従事させること（労働者派遣を除く）。労働組合等が許可を受けて行う場合を除き禁止（職業安定法第4条・第44条）" },
];

const postingRows = [
  {
    field: "派遣労働者として雇用する旨",
    basis: "施行規則4条の2第3項第8号（派遣労働者として雇用しようとする場合に限り明示）",
    look: "「雇用形態：派遣労働者」などの記載があれば派遣の求人です。記載がないのに客先で働く求人は、準委任・請負での常駐（SES）の可能性があります",
  },
  {
    field: "就業の場所（変更の範囲を含む）",
    basis: "同項第3号。2024年4月1日から変更の範囲の明示が追加",
    look: "雇入れ直後・変更の範囲に「顧客先」「当社が指定する場所」「首都圏の取引先」などとあれば客先常駐の可能性があります。自社オフィスのみであれば常駐の可能性は低くなります",
  },
  {
    field: "従事すべき業務の内容（変更の範囲を含む）",
    basis: "同項第1号",
    look: "「顧客企業のシステム開発支援」「客先でのインフラ運用」など、顧客の業務を支援する書き方かどうか。自社製品・自社サービス名が書かれているかどうか",
  },
  {
    field: "労働者を雇用しようとする者の氏名又は名称",
    basis: "同項第7号",
    look: "雇用主になる会社です。業務内容に大手企業や官公庁の名前があっても、雇用主は募集者です。常駐先の名前と雇用主を混同しないようにします",
  },
  {
    field: "始業・終業の時刻、時間外労働の有無、休憩、休日",
    basis: "同項第4号",
    look: "「就業先に準ずる」「プロジェクトにより異なる」といった書き方は、常駐先によって勤務時間が変わる働き方の手がかりです（当サイトの見方）。勤怠の承認者は面接で確認します",
  },
];

const criteriaRows = [
  { no: "1号イ(1)", item: "業務の遂行方法に関する指示その他の管理を自ら行う", detail: "仕事の割り付け、順序、緩急の調整等", ask: "日々の作業の割り振りと優先順位は、誰が決めて誰から伝えられますか" },
  { no: "1号イ(2)", item: "業務の遂行に関する評価等に係る指示その他の管理を自ら行う", detail: "技術的な指導、勤惰点検、出来高査定等", ask: "人事評価は誰が、どのような情報をもとに行いますか" },
  { no: "1号ロ(1)", item: "始業・終業の時刻、休憩時間、休日、休暇等の管理を自ら行う（単なる把握を除く）", detail: "実施日時を事前に打ち合わせ、業務中は注文主から直接指示を受けないよう書面を作成し、事業主側の責任者を通じて指示しているか", ask: "勤怠の承認と休暇の申請は、どこに出しますか" },
  { no: "1号ロ(2)", item: "時間外労働・休日労働の指示その他の管理を自ら行う（単なる把握を除く）", detail: "事業主側の責任者が進捗をみて自ら決定しているか", ask: "残業や休日出勤は、誰が指示・承認しますか" },
  { no: "1号ハ(1)", item: "服務上の規律に関する指示その他の管理を自ら行う", detail: "入退場の規律、服装、職場秩序の保持等。安全衛生・機密保持などの合理的な理由による関与は直ちに否定されない", ask: "服装・入退館などのルールは、どの会社の規程で定められていますか" },
  { no: "1号ハ(2)", item: "労働者の配置等の決定及び変更を自ら行う", detail: "勤務場所、直接指揮命令する者等の決定・変更", ask: "配属先はどのように決まりますか。常駐先との面談はありますか" },
  { no: "2号イ", item: "業務の処理に要する資金をすべて自らの責任で調達・支弁する", detail: "事業運転資金等を自らの責任で調達・支弁しているか", ask: "（求職者が個別に確かめることは難しい項目です）" },
  { no: "2号ロ", item: "民法・商法その他の法律に規定された事業主としてのすべての責任を負う", detail: "損害賠償責任を契約に定めているか等", ask: "（求職者が個別に確かめることは難しい項目です）" },
  { no: "2号ハ", item: "自己の責任と負担で準備する機械・設備・材料等で処理する、又は自ら行う企画・専門的な技術・経験に基づいて処理する（単に肉体的な労働力を提供するものでない）", detail: "企画・専門的な技術・経験は、個々の労働者ではなく企業体として有するもの", ask: "チームとして業務を受けていますか。自社の管理責任者は現場にいますか" },
];

const qaRows = [
  { item: "業務の遂行方法の指示（1号イ(1)）", s1: 7, s2: 8, s3: 5, total: 20, example: "日常的な会話（第1集Q1）、打ち合わせへの同席（第2集問9）、メールのcc（第2集問10）、開発チーム内の技術的な議論（第3集Q5）" },
  { item: "配置の決定・変更（1号ハ(2)）", s1: 0, s2: 3, s3: 1, total: 4, example: "職務経歴書・事前面談（第2集問13）、スキルシート（第3集Q7）" },
  { item: "機械・設備・材料（2号ハ(1)）", s1: 3, s2: 0, s3: 0, total: 3, example: "作業場所の使用料（第1集Q13）" },
  { item: "適用範囲・その他", s1: 1, s2: 0, s3: 2, total: 3, example: "準委任・アジャイル型開発への適用（第3集Q1）、アジャイル型開発以外のシステム開発への適用（第3集Q8）" },
  { item: "労働時間の管理（1号ロ）", s1: 1, s2: 1, s3: 0, total: 2, example: "管理責任者が常駐しない場合（第2集問8）" },
  { item: "服務上の規律（1号ハ(1)）", s1: 1, s2: 1, s3: 0, total: 2, example: "発注者と同等の就業時間・服務規律（第2集問11）" },
  { item: "企画・専門的な技術・経験（2号ハ(2)）", s1: 0, s2: 2, s3: 0, total: 2, example: "受付案内業務（第2集問14）" },
  { item: "資金の調達・支弁（2号イ）", s1: 1, s2: 0, s3: 0, total: 1, example: "資材等の調達費用（第1集Q15）" },
  { item: "単なる労働力の提供（精算の形態、2号ハ）", s1: 1, s2: 0, s3: 0, total: 1, example: "投入した労働者の人数による精算（第1集Q8）" },
];

const sceneRows = [
  {
    scene: "常駐先との事前面談・職務経歴書の提出",
    ok: "（疑義応答集は、直ちに問題がないとする条件を示していません）",
    ng: "一般的には配置の決定に影響を与えるため、労働者派遣事業または労働者供給事業と判断されることがある。特定の者を指名・就業拒否する場合は配置の決定・変更への関与と判断",
    src: "第2集 問13",
  },
  {
    scene: "スキルシートの提出",
    ok: "個人を特定できず、発注者が個々の労働者を指名・就業拒否できないものであれば、直ちに偽装請負とはされない",
    ng: "発注者が特定の者を指名して従事させる、特定の者の就業を拒否する",
    src: "第3集 Q7",
  },
  {
    scene: "朝礼・打ち合わせへの同席",
    ok: "管理責任者自身の判断で請負労働者が同席しても、それのみで直ちに労働者派遣事業とはされない",
    ng: "作業の順序や割振り等の詳細な指示、作業方針の変更が日常的に指示される",
    src: "第2集 問9",
  },
  {
    scene: "依頼メールのcc送付・チャットやプロジェクト管理ツールへの参加",
    ok: "管理責任者の了解の下のcc送付、双方全員が参加するツールで対等に情報共有している",
    ng: "内容が実質的に詳細な作業指示である、発注者から請負労働者に直接返信を求める、ツール上で直接業務の遂行方法や労働時間等を指示する",
    src: "第2集 問10、第3集 Q6",
  },
  {
    scene: "発注者側の開発責任者（プロダクトオーナー等）からの説明",
    ok: "プロダクトバックログの詳細の説明や、開発の要件を明確にするための情報提供",
    ng: "説明や情報提供が、実態として業務の遂行方法や労働時間等に関する指示になっている",
    src: "第3集 Q4",
  },
  {
    scene: "コードレビュー・技術的な議論",
    ok: "対等な関係の下での技術的な議論や助言・提案で、受注者側の開発担当者が自律的に進めている",
    ng: "助言・提案や議論での言動が、実態として業務の遂行方法や労働時間等の指示になっている",
    src: "第3集 Q5",
  },
  {
    scene: "1人で常駐し、自社の管理責任者は巡回のみ",
    ok: "管理責任者が業務遂行の指示・労働者の管理を自ら的確に行っていれば、常駐していないことだけで直ちに労働者派遣事業とはされない",
    ng: "作業者が1人の場合はその作業者が管理責任者を兼任できない。発注者から管理責任者への注文が、実態として請負労働者への指揮命令となる場合は偽装請負と判断",
    src: "第2集 問8、第1集 Q4",
  },
  {
    scene: "進捗の遅れへの対応（作業の割り付け・順序の変更）",
    ok: "受注者が管理責任者を選任するなどして、受注者自ら指示を行う",
    ng: "発注者側の開発責任者や開発担当者が受注者側の開発担当者に直接指示する（管理責任者を選任していても偽装請負と判断）",
    src: "第3集 Q3",
  },
  {
    scene: "常駐先と同じ勤務時間・服務規律で働く",
    ok: "業務の効率化、施設管理・安全衛生管理の必要性等の合理的な理由があり、結果として発注者と同様になった場合は、それのみで直ちに労働者派遣事業とはされない",
    ng: "請負事業主が自己の就業規則・服務規律等に基づいて指揮命令していない",
    src: "第2集 問11",
  },
];

const tokyoRows = [
  { type: "代表型", text: "請負と言いながら、発注者が業務の細かい指示を労働者に出したり、出退勤・勤務時間の管理を行ったりしている" },
  { type: "形式だけ責任者型", text: "現場に形式的に責任者を置いているが、その責任者は発注者の指示を個々の労働者に伝えるだけで、発注者が指示をしているのと実態は同じ" },
  { type: "使用者不明型", text: "業者Aが業者Bに仕事を発注し、Bは別の業者Cに請けた仕事をそのまま出す。Cに雇用されている労働者がAの現場に行き、AやBの指示によって仕事をする" },
  { type: "一人請負型", text: "発注者と受託者の関係を請負契約と偽装したうえ、受託者と労働者の雇用契約も個人事業主という請負契約で偽装し、実態としては発注者の指示を受けて働いている" },
];

const interviewSample = `【面接で契約と実態を確かめる質問の作例（当サイト作成）】
1. 配属先はどのように決まりますか。常駐先の企業と面談をする運用はありますか。
2. 常駐先での日々の作業の割り振りは、御社の誰から伝えられますか。
3. 勤怠の承認、休暇の申請、残業の指示はどなたが行いますか。
4. 現場に御社の管理責任者（リーダー）はいらっしゃいますか。1人で常駐する案件はありますか。
5. 御社と常駐先の間に、別の会社が入る案件はありますか（契約の階層）。
6. 人事評価は、どなたがどのような情報をもとに行いますか。`;

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function SesIdentifyKnowledgePage() {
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
          { name: "SESの見分け方" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          SESの見分け方｜求人票で見る欄と37号告示・疑義応答集38問で確かめる契約と実態
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】SESの求人かどうかの見分け方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>求人票では「派遣労働者として雇用する旨」の有無と、就業場所の「変更の範囲」を見ます。派遣の記載がなく、就業場所に「顧客先」などとある求人は、準委任・請負での客先常駐（SES）の可能性があります。契約と実態が合っているかは、厚生労働省の37号告示が示す「指示・労働時間・配置を誰が管理するか」を面接で確かめることで判断の材料が得られます。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・派遣労働者として雇用する場合は、求人票でその旨の明示が必要です（職業安定法施行規則第4条の2第3項第8号）</li>
              <li>・準委任契約でも、実態として発注者から直接の指揮命令があれば労働者派遣事業に該当します（疑義応答集第3集Q1）</li>
              <li>・37号告示の判断項目は9つで、疑義応答集の全38問のうち20問が「業務の遂行方法の指示」に関するものでした（当サイト集計）</li>
              <li>・常駐先との事前面談は、一般的に配置の決定に影響を与えるため、労働者派遣事業等と判断されることがあるとされています（疑義応答集第2集問13）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          SES（システムエンジニアリングサービス）は法令上の用語ではなく、一般に、エンジニアを雇用する会社が準委任契約などで顧客の業務を受け、エンジニアが顧客先に常駐して働く形を指します。本記事では、応募前に「その求人がSESかどうか」を見分ける方法と、入社後に「契約と実態が合っているか」を確かめる観点を、職業安定法施行規則、労働者派遣法、厚生労働省の「労働者派遣事業と請負により行われる事業との区分に関する基準」（昭和61年労働省告示第37号。以下「37号告示」）と疑義応答集（第1集〜第3集）にもとづいて整理しました。SESの仕組みや年収の傾向は<Link href="/employment/ses/" className="text-blue-600 hover:underline">SESエンジニアの実態</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["e-Gov法令検索（職業安定法・同施行規則・労働者派遣法）", "厚生労働省「37号告示」「37号告示に関する疑義応答集（第1集〜第3集）」「労働者派遣・請負を適正に行うためのガイド」", "厚生労働省「人材サービス総合サイトについて」", "東京労働局「偽装請負について」", "中小企業庁「情報サービス・ソフトウェア産業における中小受託適正取引等の推進のためのガイドライン」"]}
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

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SES・派遣・請負は法令上どう区別されるか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            見分けるときの軸は、「誰がエンジニアに指揮命令するか」です。派遣では受け入れ企業（派遣先）が指揮命令し、請負・準委任では雇用主である受注者が指揮命令します。中小企業庁のガイドラインは、情報サービス・ソフトウェア産業の取引を一般的に「請負契約」「準委任契約」「労働者派遣契約」の3つの契約類型に分けています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>形態</th>
                  <th className={th}>指揮命令する者</th>
                  <th className={th}>法令・公的資料での定め</th>
                </tr>
              </thead>
              <tbody>
                {lawRows.map((r) => (
                  <tr key={r.type}>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.who}</td>
                    <td className={td}>{r.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令検索「労働者派遣事業の適正な運営の確保及び派遣労働者の保護等に関する法律」「職業安定法」、厚生労働省「37号告示に関する疑義応答集（第3集）」、中小企業庁「情報サービス・ソフトウェア産業における中小受託適正取引等の推進のためのガイドライン（令和7年12月改定）」。2026年11月29日確認。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            重要なのは、契約書の名前では決まらないことです。疑義応答集（第3集）Q1は、準委任契約で行われる場合でも、実態として発注者と受注者側の労働者との間に指揮命令関係がある場合は、契約の形式を問わず労働者派遣事業に該当すると回答しています。形式は請負・準委任で、実態が労働者派遣であるものが、いわゆる「偽装請負」です。準委任と請負の契約上の違い（完成責任・報酬）は<Link href="/employment/gyomu-itaku/" className="text-blue-600 hover:underline">業務委託エンジニアとは</Link>でご説明しています。
          </p>
        </section>

        <section id="posting" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">見分け方1：求人票のどの欄を見るか</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            求人票（募集要項）に書くべき事項は、職業安定法第5条の3と職業安定法施行規則第4条の2第3項で定められています。このうち、SESかどうかの手がかりになる欄を抜き出しました。明示事項の全体は<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link>をご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>求人票の欄</th>
                  <th className={th}>根拠（職業安定法施行規則）</th>
                  <th className={th}>SESかどうかの手がかり</th>
                </tr>
              </thead>
              <tbody>
                {postingRows.map((r) => (
                  <tr key={r.field}>
                    <td className={td}>{r.field}</td>
                    <td className={td}>{r.basis}</td>
                    <td className={td}>{r.look}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令検索「職業安定法施行規則」第4条の2第3項、厚生労働省リーフレット「求人企業の皆さま 募集時などに明示すべき労働条件が追加されます！」。2026年11月29日確認。「SESかどうかの手がかり」の列は当サイトの整理です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省のリーフレットは、派遣労働者として雇用する場合は「雇用形態：派遣労働者」というように派遣労働者として雇用することを示す必要があると説明しています。また、求人広告のスペースが足りない等のやむを得ない場合は一部を別途明示できますが、原則として面接などで求職者と最初に接触する時点までに、すべての労働条件を明示する必要があるとしています。求人票に就業場所が書かれていない場合は、最初の面談の時点で確認できます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            なお、就業場所が「顧客先」であっても、それだけで違法になるわけではありません。疑義応答集は、発注者の作業スペースで作業することや、発注者の労働者と混在していることだけをもって偽装請負と判断されるものではないとしています（第1集Q5）。客先常駐かどうかの判断と、契約と実態が合っているかの判断は、分けて考える必要があります。転勤の範囲の読み方は<Link href="/purpose/no-relocation/" className="text-blue-600 hover:underline">転勤なしのエンジニア求人の見極め方</Link>でも扱っています。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">見分け方2：会社の公開情報（人材サービス総合サイト）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            労働者派遣事業を行うには、厚生労働大臣の許可が必要です（労働者派遣法第5条）。許可の有無は、厚生労働省の「人材サービス総合サイト」で確認できます。厚生労働省の資料によると、このサイトには労働者派遣事業と職業紹介事業の許可を得た、または届出を行った事業所すべての情報が掲載されており、掲載項目は次の12項目です。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>労働局への申請内容等がそのまま反映される項目：許可・届出受理番号／受理年月日、事業主名称／事業所名称、事業所所在地／電話番号、備考（優良派遣事業者の認定番号、事業主が受けている行政処分の内容等）</li>
            <li>事業主が掲載を申し込める項目：事業所情報、労働者派遣事業の実績、派遣料金の額、派遣労働者の賃金の額、教育訓練その他事業運営の状況に関する情報、マージン率、得意とする職種、労使協定締結情報</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：厚生労働省「人材サービス総合サイトについて」（PDF）。2026年11月29日確認。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            見分けるときの使い方は次のとおりです（当サイトの整理）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>応募先の会社名で検索し、労働者派遣事業の許可があるかを確認します。許可がある会社は、派遣と準委任の両方の形で顧客先に人を送っている可能性があるため、面接で「この求人の契約形態は派遣か準委任か」を確認します。</li>
            <li>許可がない会社が派遣の形で働かせることはできません。許可のない会社の求人で、常駐先から直接の指示を受ける働き方が説明された場合は、契約と実態が合っていない可能性があります。</li>
            <li>備考欄に行政処分の内容が掲載されていないかを確認します。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            許可があることだけでは、個別の求人が派遣か準委任かは分かりません。会社の財務情報や事業内容の調べ方は<Link href="/knowledge/company-research/" className="text-blue-600 hover:underline">企業分析のやり方</Link>でご説明しています。
          </p>
        </section>

        <section id="criteria" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">37号告示の判断項目と面接で確かめる項目（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            37号告示第2条は、請負の形式で労働者を従事させる事業主であっても、次の各号のいずれにも該当する場合を除き、労働者派遣事業を行う事業主とすると定めています。第1号（労働力を自ら直接利用する）はイ・ロ・ハの各2項目で6項目、第2号（業務を相手方から独立して処理する）はイ・ロ・ハの3項目で、合わせて9項目です（当サイトで告示本文を数えました）。さらに第3条は、これらに該当していても、法の規定に違反することを免れるため故意に偽装されたものであって、真の目的が労働者派遣を業として行うことにあるときは、労働者派遣事業を行う事業主であることを免れないとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            9項目のそれぞれについて、厚生労働省のガイドに示された具体的判断基準と、求職者が面接で確かめられる質問を対応させました。質問の列は当サイトの整理であり、厚生労働省の資料に書かれたものではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>告示の号</th>
                  <th className={th}>判断項目（37号告示第2条）</th>
                  <th className={th}>具体的判断基準（厚生労働省のガイド）</th>
                  <th className={th}>面接で確かめる質問（当サイトの整理）</th>
                </tr>
              </thead>
              <tbody>
                {criteriaRows.map((r) => (
                  <tr key={r.no}>
                    <td className={td}>{r.no}</td>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.detail}</td>
                    <td className={td}>{r.ask}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「労働者派遣事業と請負により行われる事業との区分に関する基準」（昭和61年労働省告示第37号、最終改正 平成24年厚生労働省告示第518号）、同「労働者派遣・請負を適正に行うためのガイド」3〜6ページ。2026年11月29日確認。判断項目は要約しています。2号ハは(1)(2)のいずれかに該当すればよい項目です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ガイドは、具体的判断基準の「総合的に勘案して行う」について、いずれかの事項を事業主が自ら行わない場合でも、特段の合理的な理由が認められる場合は直ちに要件に該当しないとは判断しない趣旨と説明しています。1つの質問の答えだけで偽装請負かどうかを決めつけず、複数の項目を合わせて見ることが必要です。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">面接での質問の作例</h3>
          <pre className="bg-slate-900 text-slate-100 text-xs rounded-lg p-4 overflow-x-auto leading-6 whitespace-pre-wrap">{interviewSample}</pre>
          <p className="text-xs text-slate-500 mt-2">当サイトが作成した架空の例です。カジュアル面談の段階で聞きにくい場合は、内定後の条件面談で確認する方法もあります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            面談での聞き方は<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談の進め方</Link>、内定後に条件を比べる方法は<Link href="/knowledge/offer-compare/" className="text-blue-600 hover:underline">複数内定オファーの比較方法</Link>でご説明しています。
          </p>
        </section>

        <section id="qa" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">疑義応答集38問の項目別集計（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は37号告示の解釈を、疑義応答集として3集公開しています。問の数は第1集が15問、第2集が15問、第3集が8問で、合計38問です。第3集はアジャイル型開発を中心としたシステム開発の事例で、2026年5月25日にQ8（アジャイル型開発以外のシステム開発への適用）が追加されています。また、厚生労働省は令和3年5月13日付の事務連絡で、第1集のQ10・Q11（技術指導）の考え方はシステム開発を請負業務とする場合にも当てはまると回答しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            38問を、37号告示のどの判断項目を主に扱っているかで当サイトが分類しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>主に扱う判断項目</th>
                  <th className={th}>第1集</th>
                  <th className={th}>第2集</th>
                  <th className={th}>第3集</th>
                  <th className={th}>合計</th>
                  <th className={th}>問の例</th>
                </tr>
              </thead>
              <tbody>
                {qaRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.s1}</td>
                    <td className={td}>{r.s2}</td>
                    <td className={td}>{r.s3}</td>
                    <td className={td}>{r.total}</td>
                    <td className={td}>{r.example}</td>
                  </tr>
                ))}
                <tr>
                  <td className={td}>合計</td>
                  <td className={td}>15</td>
                  <td className={td}>15</td>
                  <td className={td}>8</td>
                  <td className={td}>38</td>
                  <td className={td}></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">集計方法：厚生労働省の疑義応答集（第1集・第2集・第3集）のPDFを2026年11月29日に取得してテキストに変換し、問を数えたうえで、各問の回答が根拠として挙げている37号告示の要件をもとに1問につき1項目に分類しました（当サイト実施）。複数の項目にかかわる問は、回答の中心となっている項目に分類しています。分類は当サイトの判断であり、厚生労働省によるものではありません。厚生労働省のガイド巻末の索引も参考にしました。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            38問のうち20問（約5割）が「業務の遂行方法の指示」にかかわる問で、会話・打ち合わせ・メール・技術的な議論など、日々のコミュニケーションが指揮命令に当たるかどうかが中心になっています。システム開発の現場で特に関係が深いのは、第3集の8問と、配置の決定にかかわる第2集問13（職務経歴書・事前面談）です。次の節で、常駐先でよくある場面に当てはめて整理します。アジャイル開発の進め方そのものは<Link href="/knowledge/agile/" className="text-blue-600 hover:underline">アジャイル開発とは</Link>をご覧ください。
          </p>
        </section>

        <section id="scenes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">常駐先でよくある場面と判断の分かれ目</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            疑義応答集の回答を、SESのエンジニアが常駐先で経験しやすい場面に当てはめました。「直ちに問題とされない例」と「偽装請負等と判断される例」は、いずれも疑義応答集の回答の要約です。場面の選び方と要約は当サイトによるもので、掲載されていない事例は各都道府県労働局が実態に即して個別に判断します。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>場面</th>
                  <th className={th}>直ちに問題とされない例</th>
                  <th className={th}>偽装請負等と判断される例</th>
                  <th className={th}>疑義応答集</th>
                </tr>
              </thead>
              <tbody>
                {sceneRows.map((r) => (
                  <tr key={r.scene}>
                    <td className={td}>{r.scene}</td>
                    <td className={td}>{r.ok}</td>
                    <td className={td}>{r.ng}</td>
                    <td className={td}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「37号告示に関する疑義応答集」（第1集・第2集・第3集）。2026年11月29日確認。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            労働者派遣法第26条第6項は、派遣（紹介予定派遣を除く）の受け入れ企業に対しても、派遣労働者を特定することを目的とする行為をしないよう努めることを求めています。派遣でも準委任でも、常駐先が人を選ぶ運用は法令や疑義応答集で問題とされうる点であり、面談の有無と、その結果で配属が決まるかどうかは確認しておく価値があります。
          </p>
        </section>

        <section id="multi" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">多重下請と「使用者不明型」の見分け方</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            中小企業庁のガイドラインは、情報サービス・ソフトウェア産業では「多重かつ不透明な請負関係が一般化して」いると記載しています。東京労働局は、偽装請負によく見られるパターンとして次の4つを挙げています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>類型</th>
                  <th className={th}>東京労働局の説明</th>
                </tr>
              </thead>
              <tbody>
                {tokyoRows.map((r) => (
                  <tr key={r.type}>
                    <td className={td}>{r.type}</td>
                    <td className={td}>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：東京労働局「偽装請負について」。2026年11月29日確認。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            多重下請の案件で確かめたいのは、契約の階層と、指示を出す会社の関係です。中小企業庁のガイドライン（質問9）は、準委任契約は民法上、原則として受注者による再委託ができないと解されており、発注者の承諾を得た場合は再委託できると説明しています。面接では「御社と常駐先の間に別の会社が入るか」「指示を出すのは常駐先か、間に入る会社か、自社か」を確認すると、使用者不明型に当たる働き方かどうかの判断材料になります（当サイトの整理）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            受け入れ側にも法令上の責任があります。労働者派遣法第24条の2は、許可を受けた派遣元事業主以外から労働者派遣の役務の提供を受けることを禁じています。また同法第40条の6は、法の適用を免れる目的で請負その他労働者派遣以外の名目で契約を締結し、同法第26条第1項の事項を定めずに労働者派遣の役務の提供を受けた場合などに、受け入れ側がその労働者に労働契約の申込みをしたものとみなすと定めています（受け入れ側が違反に当たることを知らず、かつ知らなかったことに過失がなかった場合を除きます）。個別の事案に当てはまるかどうかは、労働局や専門家にご相談ください。SIerの元請・下請の構造は<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link>で統計をもとにご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">SESの働き方・転職の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、SESの求人の見分け方と、契約と実態が合っているかの確かめ方に絞ってご説明しました。関連するテーマは次の記事で扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>SESの仕組み・年収傾向・会社選びのチェックポイント：<Link href="/employment/ses/" className="text-blue-600 hover:underline">SESエンジニアの実態</Link></li>
            <li>SESから自社開発・社内SEへの転職：<Link href="/industry/ses-exit/" className="text-blue-600 hover:underline">SESから脱出する方法</Link></li>
            <li>SES出身者の転職事例と定着率を公開している転職エージェント：<Link href="/review/cloudlink/" className="text-blue-600 hover:underline">AIdea Career（旧クラウドリンク）の評判</Link></li>
            <li>求人票の明示事項11項目：<Link href="/knowledge/job-posting/" className="text-blue-600 hover:underline">求人票の見方</Link></li>
            <li>準委任と請負の違い・偽装請負の基本：<Link href="/employment/gyomu-itaku/" className="text-blue-600 hover:underline">業務委託エンジニアとは</Link></li>
            <li>派遣で働く場合の正社員への道：<Link href="/employment/dispatch/" className="text-blue-600 hover:underline">派遣エンジニアから正社員になる道</Link></li>
            <li>受託開発の規模と下請構造：<Link href="/knowledge/sier/" className="text-blue-600 hover:underline">SIerとは</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「労働者派遣事業の適正な運営の確保及び派遣労働者の保護等に関する法律」（第2条・第5条・第24条の2・第26条・第40条の6）：https://laws.e-gov.go.jp/law/360AC0000000088</li>
            <li>e-Gov法令検索「職業安定法」（第4条・第5条の3・第44条）：https://laws.e-gov.go.jp/law/322AC0000000141</li>
            <li>e-Gov法令検索「職業安定法施行規則」（第4条の2）：https://laws.e-gov.go.jp/law/322M40002000012</li>
            <li>厚生労働省「労働者派遣事業と請負により行われる事業との区分に関する基準（37号告示）関係疑義応答集」：https://www.mhlw.go.jp/bunya/koyou/gigi_outou01.html</li>
            <li>厚生労働省「労働者派遣事業と請負により行われる事業との区分に関する基準」（PDF）：https://www.mhlw.go.jp/content/000780136.pdf</li>
            <li>厚生労働省「37号告示に関する疑義応答集」（PDF）：https://www.mhlw.go.jp/content/001328443.pdf</li>
            <li>厚生労働省「37号告示に関する疑義応答集（第2集）」（PDF）：https://www.mhlw.go.jp/content/000780138.pdf</li>
            <li>厚生労働省「37号告示に関する疑義応答集（第3集）」（PDF）：https://www.mhlw.go.jp/content/001704257.pdf</li>
            <li>厚生労働省「システム開発を請負業務とする場合の疑義応答集の取扱いについて」（令和3年5月13日事務連絡、PDF）：https://www.mhlw.go.jp/content/000780139.pdf</li>
            <li>厚生労働省・都道府県労働局「労働者派遣・請負を適正に行うためのガイド」（PDF）：https://www.mhlw.go.jp/content/001704200.pdf</li>
            <li>厚生労働省「人材サービス総合サイトについて」（PDF）：https://www.mhlw.go.jp/content/001371000.pdf</li>
            <li>厚生労働省「人材サービス総合サイト」：https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&amp;screenId=GICB101010</li>
            <li>厚生労働省リーフレット「求人企業の皆さま 募集時などに明示すべき労働条件が追加されます！」（PDF）：https://www.mhlw.go.jp/content/001114110.pdf</li>
            <li>東京労働局「偽装請負について」：https://jsite.mhlw.go.jp/tokyo-roudoukyoku/hourei_seido_tetsuzuki/roudousha_haken/001.html</li>
            <li>中小企業庁「受託適正取引等の推進のためのガイドライン」：https://www.chusho.meti.go.jp/keiei/torihiki/guideline.html</li>
            <li>中小企業庁「情報サービス・ソフトウェア産業における中小受託適正取引等の推進のためのガイドライン（令和7年12月改定）」（PDF）：https://www.chusho.meti.go.jp/keiei/torihiki/guideline/06_info-services_soft.pdf</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "SESエンジニアの実態", href: "/employment/ses/" },
              { name: "SESから脱出する方法", href: "/industry/ses-exit/" },
              { name: "求人票の見方", href: "/knowledge/job-posting/" },
              { name: "業務委託エンジニアとは", href: "/employment/gyomu-itaku/" },
              { name: "SIerとは", href: "/knowledge/sier/" },
              { name: "企業分析のやり方", href: "/knowledge/company-research/" },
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
