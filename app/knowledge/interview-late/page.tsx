import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "面接に遅刻しそうなときの連絡手順と遅延証明書の取り方｜東京圏46路線の朝の遅延日数と鉄道9社のWeb発行条件を比較【2026年】";
const DESCRIPTION =
  "面接に遅刻しそうなときの連絡手順と、遅延証明書の取り方を整理しました。国土交通省の令和6年度データから東京圏46路線で朝に10分を超える遅延が出た平日の割合を当サイトで計算し、JR東日本・東京メトロなど鉄道9社のWeb遅延証明書の発行条件を比較しています。";
const URL = "/knowledge/interview-late/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "steps", label: "遅刻しそうなときの連絡手順（当サイトの整理）" },
  { id: "certificate", label: "遅延証明書とは：路線の最大遅延を証明するもの" },
  { id: "compare", label: "鉄道9社のWeb遅延証明書の比較表（当サイト作成）" },
  { id: "mieruka", label: "東京圏46路線で朝に遅延が出た平日の割合（当サイト計算）" },
  { id: "cause", label: "遅延の原因（国土交通省の集計）" },
  { id: "prepare", label: "遅延に備えた当日の準備" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "面接に遅刻すると不合格になりますか？",
    a: "遅刻をどう評価するかは企業ごとの選考基準によるため、一律には言えません。遅刻と合否の関係を示す公的な統計も、当サイトでは確認できませんでした。遅れると分かった時点で面接の開始時刻より前に連絡し、到着見込みと理由を伝えたうえで、企業の指示（開始時刻の繰り下げ・日程の変更など）に従うことが、企業側の調整の負担を小さくするために重要です。",
  },
  {
    q: "電車の遅延で遅刻した場合、遅延証明書は必要ですか？",
    a: "提出を求めるかどうかは企業によります。求められた場合に備えて、利用した路線の遅延証明書を後から取得できるようにしておくと安心です。当サイトが確認した鉄道9社はいずれもWebで遅延証明書を掲載しており、掲載期間は当日から30日〜45日程度です。印刷するか画面を提示して使います。",
  },
  {
    q: "遅延証明書は何分以上の遅れで発行されますか？",
    a: "当サイトが確認した9社（JR東日本・東京メトロ・都営地下鉄・東急・東武・西武・京王・小田急・京急）は、いずれも5分以上（JR東日本は概ね5分以上）の遅れが対象です。表示は10分単位に切り上げる会社（JR東日本・東京メトロ・東武・西武）と、5分単位に切り上げる会社（都営地下鉄・京王・京急）があります。",
  },
  {
    q: "遅延証明書があれば、自分の乗った電車が遅れたことを証明できますか？",
    a: "できません。各社の案内では、Webの遅延証明書は路線や時間帯ごとに発生した最大の遅延時間を証明するもので、個々の列車の遅延時間や、利用者が乗車したことを証明するものではないとされています。乗車していない路線の証明書を遅刻の理由として示すことは、事実と異なる説明になるため控えてください。",
  },
  {
    q: "寝坊や乗り間違いなど、自分の都合で遅れる場合はどう連絡すればよいですか？",
    a: "電車遅延の場合と同じく、分かった時点で開始時刻より前に電話で連絡し、到着見込みを伝えます。理由は事実のとおり簡潔に伝え、交通機関の遅延など事実と異なる理由は用いないでください。",
  },
  {
    q: "Web面接（オンライン面接）に遅れそうな場合はどうすればよいですか？",
    a: "接続できない、アプリの更新が終わらないといった理由で開始に間に合わない場合も、開始時刻より前に電話かメールで連絡します。Zoom・Teams・Meetの動作環境と通信速度の目安、トラブル時の備えはWeb面接の対策のページでご説明しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

// 当サイト作成：各社公式の遅延証明書ページ（2026年12月14日確認。都営地下鉄のみ Wayback 保存版 2026年11月26日）
const certRows: {
  company: string;
  threshold: string;
  unit: string;
  band: string;
  period: string;
  paper: string;
}[] = [
  {
    company: "JR東日本",
    threshold: "概ね5分以上（在来線の普通列車）",
    unit: "10分単位で表示（5〜10分は「10分」、61分以上は「61分以上」）",
    band: "始発〜7時／7〜10時／10〜16時／16〜21時／21時〜終電",
    period: "過去45日分",
    paper: "Webページに記載なし。特急・臨時列車等は対象外",
  },
  {
    company: "東京メトロ",
    threshold: "5分以上",
    unit: "10分単位に切り上げ",
    band: "始発〜7時／7〜8時／8〜9時／9〜10時／10〜17時／17時〜終電",
    period: "当日から35日間",
    paper: "2026年4月1日から原則Webのみ（ホームページ・公式アプリ）",
  },
  {
    company: "都営地下鉄（東京都交通局）",
    threshold: "5分以上",
    unit: "5分単位に切り上げ",
    band: "始発〜10時／10時〜終電",
    period: "掲載から35日間",
    paper: "駅でも発行（Webと遅延時分が異なる場合あり）",
  },
  {
    company: "東急電鉄",
    threshold: "5分以上",
    unit: "Webページに記載なし",
    band: "始発〜10時／10時〜24時頃",
    period: "発生日を含め1か月間",
    paper: "Webページに記載なし",
  },
  {
    company: "東武鉄道",
    threshold: "5分以上",
    unit: "10分単位に切り上げ",
    band: "始発〜10時／10〜17時／17時〜終電",
    period: "当日から30日間",
    paper: "個々の列車のトラブルによる遅延は駅で状況を確認のうえ発行",
  },
  {
    company: "西武鉄道",
    threshold: "5分以上",
    unit: "10分単位に切り上げ",
    band: "始発〜9時／9〜17時／17時〜24時頃",
    period: "当日から35日間",
    paper: "2023年3月18日からWebでの発行のみ",
  },
  {
    company: "京王電鉄",
    threshold: "5分以上",
    unit: "5分単位に切り上げ",
    band: "京王線・井の頭線別、上下線別に始発〜10時／10〜17時／17〜24時",
    period: "当日を含む31日間",
    paper: "京王線・井の頭線の各駅では発行していない",
  },
  {
    company: "小田急電鉄",
    threshold: "到着が5分以上",
    unit: "Webページに記載なし",
    band: "駅別・上下線別の時間帯別（一覧は1時間ごと）",
    period: "当日から31日間",
    paper: "駅でも発行（Webと遅延時分が異なる場合あり）",
  },
  {
    company: "京急電鉄",
    threshold: "5分以上（品川〜横浜間、横浜以南、空港線内）",
    unit: "5分単位で切り上げ",
    band: "上下線別・区間別に始発〜9時／9〜16時／16時〜24時頃",
    period: "当日を含む31日間",
    paper: "駅でも発行（Webと遅延時分が異なる場合あり）。Webは印刷して利用",
  },
];

// 国土交通省「東京圏の鉄道路線の遅延『見える化』（令和6年度）」資料1-1（令和8年4月10日公表）
// total=平日20日間当たりの遅延証明書発行日数（合計）、u10=10分以下、m30=10分超〜30分以下、o30=30分超
// over10Pct・over30Pct は当サイト計算：(m30+o30)/20×100、o30/20×100（小数第1位）
const lineRows: {
  company: string;
  line: string;
  window: string;
  total: number;
  u10: number;
  m30: number;
  o30: number;
  over10Pct: number;
  over30Pct: number;
}[] = [
  { company: "JR東日本", line: "山手線（全線）", window: "初電〜10:00", total: 14.9, u10: 9.7, m30: 4.8, o30: 0.4, over10Pct: 26.0, over30Pct: 2.0 },
  { company: "JR東日本", line: "京浜東北線・根岸線（大宮〜大船）", window: "初電〜10:00", total: 18.3, u10: 10.3, m30: 7.5, o30: 0.5, over10Pct: 40.0, over30Pct: 2.5 },
  { company: "JR東日本", line: "中央快速線・中央本線（東京〜甲府）", window: "初電〜10:00", total: 18.3, u10: 8.3, m30: 7.9, o30: 2.0, over10Pct: 49.5, over30Pct: 10.0 },
  { company: "JR東日本", line: "東海道線（東京〜湯河原）", window: "初電〜10:00", total: 18.7, u10: 4.7, m30: 12.3, o30: 1.7, over10Pct: 70.0, over30Pct: 8.5 },
  { company: "JR東日本", line: "横須賀線・総武快速線（大船〜東京〜稲毛）", window: "初電〜10:00", total: 18.3, u10: 6.5, m30: 9.8, o30: 2.0, over10Pct: 59.0, over30Pct: 10.0 },
  { company: "JR東日本", line: "宇都宮線・高崎線（上野〜那須塩原・神保原）", window: "初電〜10:00", total: 18.3, u10: 8.4, m30: 8.0, o30: 1.9, over10Pct: 49.5, over30Pct: 9.5 },
  { company: "JR東日本", line: "中央・総武線各駅停車（三鷹〜千葉）", window: "初電〜10:00", total: 16.9, u10: 9.0, m30: 6.8, o30: 1.1, over10Pct: 39.5, over30Pct: 5.5 },
  { company: "JR東日本", line: "埼京線・川越線（大崎〜新宿〜武蔵高萩）", window: "初電〜10:00", total: 19.8, u10: 5.7, m30: 11.3, o30: 2.8, over10Pct: 70.5, over30Pct: 14.0 },
  { company: "JR東日本", line: "常磐快速線・常磐線（上野〜羽鳥）", window: "初電〜10:00", total: 11.6, u10: 7.6, m30: 3.8, o30: 0.3, over10Pct: 20.5, over30Pct: 1.5 },
  { company: "JR東日本", line: "常磐線各駅停車（綾瀬〜取手）", window: "初電〜10:00", total: 13.6, u10: 10.2, m30: 3.2, o30: 0.3, over10Pct: 17.5, over30Pct: 1.5 },
  { company: "JR東日本", line: "南武線（川崎〜立川）", window: "初電〜10:00", total: 10.9, u10: 8.5, m30: 2.1, o30: 0.3, over10Pct: 12.0, over30Pct: 1.5 },
  { company: "JR東日本", line: "横浜線（東神奈川〜八王子）", window: "初電〜10:00", total: 7.8, u10: 5.8, m30: 1.8, o30: 0.3, over10Pct: 10.5, over30Pct: 1.5 },
  { company: "JR東日本", line: "武蔵野線（府中本町〜西船橋）", window: "初電〜10:00", total: 11.3, u10: 7.6, m30: 3.4, o30: 0.3, over10Pct: 18.5, over30Pct: 1.5 },
  { company: "JR東日本", line: "青梅線", window: "初電〜10:00", total: 10.3, u10: 6.8, m30: 3.0, o30: 0.4, over10Pct: 17.0, over30Pct: 2.0 },
  { company: "JR東日本", line: "京葉線", window: "初電〜10:00", total: 14.3, u10: 6.7, m30: 6.8, o30: 0.8, over10Pct: 38.0, over30Pct: 4.0 },
  { company: "東武鉄道", line: "伊勢崎線", window: "初電〜10:00", total: 6.8, u10: 5.9, m30: 0.7, o30: 0.2, over10Pct: 4.5, over30Pct: 1.0 },
  { company: "東武鉄道", line: "野田線", window: "初電〜10:00", total: 2.6, u10: 2.3, m30: 0.2, o30: 0.1, over10Pct: 1.5, over30Pct: 0.5 },
  { company: "東武鉄道", line: "東上線", window: "初電〜10:00", total: 8.6, u10: 7.1, m30: 1.2, o30: 0.3, over10Pct: 7.5, over30Pct: 1.5 },
  { company: "西武鉄道", line: "池袋線", window: "初電〜9:00", total: 4.6, u10: 3.8, m30: 0.8, o30: 0.0, over10Pct: 4.0, over30Pct: 0.0 },
  { company: "西武鉄道", line: "新宿線", window: "初電〜9:00", total: 4.5, u10: 3.6, m30: 0.8, o30: 0.2, over10Pct: 5.0, over30Pct: 1.0 },
  { company: "京成電鉄", line: "京成本線（支線含む）", window: "初電〜10:00", total: 3.8, u10: 2.5, m30: 1.3, o30: 0.1, over10Pct: 7.0, over30Pct: 0.5 },
  { company: "京王電鉄", line: "京王線", window: "初電〜10:00", total: 6.3, u10: 4.3, m30: 1.5, o30: 0.6, over10Pct: 10.5, over30Pct: 3.0 },
  { company: "京王電鉄", line: "井の頭線", window: "初電〜10:00", total: 2.8, u10: 2.5, m30: 0.3, o30: 0.1, over10Pct: 2.0, over30Pct: 0.5 },
  { company: "小田急電鉄", line: "小田急線", window: "初電〜10:00", total: 12.7, u10: 9.2, m30: 2.2, o30: 1.3, over10Pct: 17.5, over30Pct: 6.5 },
  { company: "東急電鉄", line: "東横線", window: "初電〜9:00", total: 5.0, u10: 3.6, m30: 1.4, o30: 0.0, over10Pct: 7.0, over30Pct: 0.0 },
  { company: "東急電鉄", line: "目黒線", window: "初電〜9:00", total: 4.9, u10: 3.8, m30: 1.1, o30: 0.1, over10Pct: 6.0, over30Pct: 0.5 },
  { company: "東急電鉄", line: "田園都市線", window: "初電〜9:00", total: 3.6, u10: 2.6, m30: 0.8, o30: 0.2, over10Pct: 5.0, over30Pct: 1.0 },
  { company: "東急電鉄", line: "大井町線", window: "初電〜9:00", total: 1.3, u10: 1.1, m30: 0.3, o30: 0.0, over10Pct: 1.5, over30Pct: 0.0 },
  { company: "東急電鉄", line: "池上線", window: "初電〜9:00", total: 4.4, u10: 3.7, m30: 0.6, o30: 0.2, over10Pct: 4.0, over30Pct: 1.0 },
  { company: "東急電鉄", line: "多摩川線", window: "初電〜9:00", total: 1.4, u10: 1.2, m30: 0.2, o30: 0.1, over10Pct: 1.5, over30Pct: 0.5 },
  { company: "京急電鉄", line: "京急本線", window: "初電〜9:00", total: 5.5, u10: 4.3, m30: 1.2, o30: 0.1, over10Pct: 6.5, over30Pct: 0.5 },
  { company: "相模鉄道", line: "相鉄本線", window: "初電〜10:00", total: 13.8, u10: 13.3, m30: 0.5, o30: 0.1, over10Pct: 3.0, over30Pct: 0.5 },
  { company: "相模鉄道", line: "相鉄新横浜線", window: "初電〜10:00", total: 13.9, u10: 12.8, m30: 1.1, o30: 0.1, over10Pct: 6.0, over30Pct: 0.5 },
  { company: "東京メトロ", line: "銀座線", window: "初電〜10:00", total: 1.9, u10: 1.7, m30: 0.2, o30: 0.1, over10Pct: 1.5, over30Pct: 0.5 },
  { company: "東京メトロ", line: "丸ノ内線", window: "初電〜10:00", total: 8.3, u10: 6.3, m30: 1.8, o30: 0.3, over10Pct: 10.5, over30Pct: 1.5 },
  { company: "東京メトロ", line: "日比谷線", window: "初電〜10:00", total: 7.3, u10: 5.1, m30: 2.2, o30: 0.0, over10Pct: 11.0, over30Pct: 0.0 },
  { company: "東京メトロ", line: "東西線", window: "初電〜10:00", total: 16.0, u10: 11.4, m30: 4.3, o30: 0.3, over10Pct: 23.0, over30Pct: 1.5 },
  { company: "東京メトロ", line: "千代田線", window: "初電〜10:00", total: 16.6, u10: 11.3, m30: 4.8, o30: 0.5, over10Pct: 26.5, over30Pct: 2.5 },
  { company: "東京メトロ", line: "有楽町線", window: "初電〜10:00", total: 13.8, u10: 10.0, m30: 3.7, o30: 0.2, over10Pct: 19.5, over30Pct: 1.0 },
  { company: "東京メトロ", line: "半蔵門線", window: "初電〜10:00", total: 9.2, u10: 7.0, m30: 2.0, o30: 0.2, over10Pct: 11.0, over30Pct: 1.0 },
  { company: "東京メトロ", line: "南北線", window: "初電〜10:00", total: 11.0, u10: 7.8, m30: 3.0, o30: 0.2, over10Pct: 16.0, over30Pct: 1.0 },
  { company: "東京メトロ", line: "副都心線", window: "初電〜10:00", total: 15.1, u10: 10.5, m30: 4.3, o30: 0.3, over10Pct: 23.0, over30Pct: 1.5 },
  { company: "東京都交通局", line: "浅草線", window: "初電〜10:00", total: 5.2, u10: 2.8, m30: 2.1, o30: 0.3, over10Pct: 12.0, over30Pct: 1.5 },
  { company: "東京都交通局", line: "三田線", window: "初電〜10:00", total: 2.7, u10: 2.2, m30: 0.3, o30: 0.2, over10Pct: 2.5, over30Pct: 1.0 },
  { company: "東京都交通局", line: "新宿線", window: "初電〜10:00", total: 7.2, u10: 5.2, m30: 1.8, o30: 0.3, over10Pct: 10.5, over30Pct: 1.5 },
  { company: "東京都交通局", line: "大江戸線", window: "初電〜10:00", total: 6.5, u10: 6.3, m30: 0.3, o30: 0.0, over10Pct: 1.5, over30Pct: 0.0 },
];

export default function InterviewLatePage() {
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
          { name: "面接に遅刻しそうなとき" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          面接に遅刻しそうなときの連絡手順と遅延証明書の取り方｜東京圏46路線の朝の遅延日数と鉄道9社のWeb発行条件を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月14日 | 公式資料の確認日: 2026年12月14日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】面接に遅刻しそうなときの対応</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              面接に遅れると分かった時点で、面接の開始時刻より前に応募先（転職エージェント経由の場合は担当者）へ電話で連絡し、遅れる理由と到着見込みの時刻を伝えて、企業の指示に従います。電車の遅延が理由の場合は、各鉄道会社がWebで掲載する遅延証明書を後から取得できます。遅刻をどう評価するかは企業ごとに異なり、一律に不合格になるとは言えません。
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・当サイトが確認した鉄道9社は、いずれも5分以上の遅れを対象にWebで遅延証明書を掲載しており、掲載期間は当日から30日〜45日程度です</li>
              <li>・遅延証明書は路線・時間帯ごとの最大の遅延時間を証明するもので、個々の列車の遅れや乗車したことの証明ではありません（各社の案内）</li>
              <li>・国土交通省の令和6年度データを当サイトで計算すると、東京圏46路線の平均で、朝の時間帯に10分を超える遅延証明書が出た平日は17.5％でした</li>
              <li>・路線別では、埼京線・川越線が70.5％、東海道線が70.0％と高く、30分を超える遅延が出た平日も埼京線・川越線で14.0％ありました</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、面接に遅刻しそうなときの連絡の手順と、電車の遅延が理由の場合の遅延証明書の取り方を、鉄道各社の公式の案内と国土交通省の公表資料にもとづいて整理しています。鉄道9社のWeb遅延証明書の発行条件は当サイトで各社のページを確認して比較表にまとめ、東京圏の路線別の遅延の起きやすさは、国土交通省「東京圏の鉄道路線の遅延『見える化』（令和6年度）」の数値から当サイトで割合を計算しました。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          面接に出向く際の交通費の扱いは<Link href="/knowledge/interview-transportation-cost/" className="text-blue-600 hover:underline">面接の交通費は出る？</Link>で、オンラインで受ける面接の準備は<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月14日"
          sources={[
            "国土交通省「東京圏の鉄道路線の遅延『見える化』（令和6年度）」（令和8年4月10日公表）",
            "JR東日本・東京メトロ・東京都交通局・東急電鉄・東武鉄道・西武鉄道・京王電鉄・小田急電鉄・京急電鉄の遅延証明書ページ",
            "東京メトロ「遅延証明書配布方法の変更（原則紙発行の廃止）について」（2026年3月24日）",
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

        <section id="steps" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">遅刻しそうなときの連絡手順（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            遅刻への対応について、法令や公的機関が定めた手順はありません。当サイトでは、企業側が面接官の予定を組み直す時間を確保できるよう、次の順序で対応することをおすすめしています。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 space-y-2 mb-4">
            <li>
              <span className="font-medium text-slate-800">到着見込みを確認する</span>：乗換案内や鉄道会社の運行情報で、振替輸送や別経路を含めて到着できる時刻を確認します。見込みが立たない場合は、その旨を伝えます。
            </li>
            <li>
              <span className="font-medium text-slate-800">開始時刻より前に電話で連絡する</span>：連絡先は面接の案内メールや書面に記載された採用担当者です。転職エージェント経由で応募している場合は、エージェントの担当者にも連絡し、企業への連絡方法の指示を受けます。車内などで通話できない場合は、まずメールで第一報を送り、通話できる場所に移ってから電話します。
            </li>
            <li>
              <span className="font-medium text-slate-800">伝える内容を絞る</span>：氏名、面接の予定時刻、遅れる理由（例：利用している路線の遅延）、到着見込みの時刻、企業の都合に合わせて日程を変更できることの5点です。
            </li>
            <li>
              <span className="font-medium text-slate-800">企業の指示に従う</span>：開始時刻を繰り下げるか、日程を変更するか、オンラインに切り替えるかは企業が判断します。
            </li>
            <li>
              <span className="font-medium text-slate-800">到着後・面接後の対応</span>：受付で遅れたことを伝え、面接の冒頭でも簡潔におわびします。電車の遅延が理由の場合は、求められたときに提出できるよう遅延証明書を取得しておきます。
            </li>
          </ol>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-7 mb-4">
            <p className="font-bold text-slate-800 mb-1">電話で伝える内容の例</p>
            <p>
              「本日14時から面接のお約束をいただいております〇〇と申します。利用している〇〇線が遅れており、到着が14時20分ごろになる見込みです。大変申し訳ございません。ご都合が悪いようでしたら、日程の変更にも対応いたします。」
            </p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            遅刻の理由は事実のとおりに伝えてください。次の章のとおり、Webの遅延証明書は乗車したことを証明するものではないため、実際には利用していない路線の証明書を示すことは、事実と異なる説明になります。
          </p>
        </section>

        <section id="certificate" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">遅延証明書とは：路線の最大遅延を証明するもの</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            遅延証明書は、鉄道会社が列車の遅れを証明するために発行する書面です。現在は多くの会社がホームページやアプリに掲載しており、利用者は該当する路線・日付・時間帯のページを印刷するか、画面を提示して使います。東京メトロは2026年4月1日から紙での配布を原則終了し、西武鉄道は2023年3月18日からWebでの発行のみとしています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            各社の案内には、次の点が共通して記載されています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>路線（会社によっては上下線・区間・駅）と時間帯ごとに発生した<span className="font-medium">最大の遅延時間</span>を証明するもので、個々の列車の遅延時間を証明するものではない</li>
            <li>利用者がその列車に<span className="font-medium">乗車したことを証明するものではない</span></li>
            <li>駅で発行する遅延証明書とWebの遅延時分が異なる場合がある（都営地下鉄・小田急・京急など）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            国土交通省の「見える化」資料も、留意点として「各鉄道事業者で遅延証明書の発行条件に違いがある」「遅延証明書は、路線単位の最大遅延時間に基づいており、個々の列車の遅延時間や個々の利用者の遅延時間とは必ずしも一致しない」と記載しています。証明書の時間と実際に遅れた時間が一致しないことがあるため、企業への連絡では、自分が見込んでいる到着時刻を伝えることが大切です。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">鉄道9社のWeb遅延証明書の比較表（当サイト作成）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、首都圏の主な鉄道9社の遅延証明書のページを確認し、発行の対象となる遅れ、表示の単位、時間帯の区切り、掲載期間を同じ項目で比較しました。面接の時刻がどの時間帯に入るか、何日後まで取得できるかを確認する際の参考にしてください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>鉄道会社</th>
                  <th className={th}>対象となる遅れ</th>
                  <th className={th}>表示の単位</th>
                  <th className={th}>時間帯の区切り</th>
                  <th className={th}>Webの掲載期間</th>
                  <th className={th}>駅での発行・その他</th>
                </tr>
              </thead>
              <tbody>
                {certRows.map((r) => (
                  <tr key={r.company}>
                    <td className={td}>{r.company}</td>
                    <td className={td}>{r.threshold}</td>
                    <td className={td}>{r.unit}</td>
                    <td className={td}>{r.band}</td>
                    <td className={td}>{r.period}</td>
                    <td className={td}>{r.paper}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月14日確認）。各社の遅延証明書ページ（出典一覧）の記載をそのまま整理しました。都営地下鉄の公式ページはこの日、当サイトの環境から表示できなかったため、Internet Archive（Wayback Machine）の2026年11月26日の保存版で確認しています。「Webページに記載なし」は、確認したページに記載がなかったことを示し、その取り扱いがないことを意味するものではありません。相模鉄道・京成電鉄は公式の案内を確認できなかったため掲載していません。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            比べると、9社とも対象は5分以上の遅れですが、掲載期間は30日（東武）から45日分（JR東日本）まで差があり、時間帯の区切りも会社ごとに異なります。たとえば10時30分からの面接に向かう途中で遅れた場合、東京メトロでは「9時〜10時」と「10時〜17時」の2つの時間帯にまたがり、都営地下鉄・東急では「10時〜」の時間帯、西武では「9時〜17時」の時間帯の証明書が該当します。都営地下鉄の「10時から終電まで」の証明書は翌日の10時30分ごろが掲載の目安とされているため、面接当日に提出を求められた場合は、その旨を伝えて後日提出することになります。
          </p>
        </section>

        <section id="mieruka" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">東京圏46路線で朝に遅延が出た平日の割合（当サイト計算）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            国土交通省は、平成28年の交通政策審議会答申で遅延の発生状況を毎年公表し経年で確認できるようにするとされたことを受けて、東京圏の対象46路線について遅延証明書の発行状況を公表しています。令和8年4月10日に公表された令和6年度版は、各路線で令和6年度の平日1年間に遅延証明書を発行した日数を、1か月（平日20日間）当たりに換算したものです。集計の対象は各社の朝の時間帯（初電〜9時または初電〜10時）です。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、この日数を平日20日間で割り、朝の時間帯に「10分を超える遅延」と「30分を超える遅延」の遅延証明書が出た平日の割合を計算しました。46路線の平均では、何らかの遅延証明書が出た平日は50.0％（10.0日）、10分を超える遅延は17.5％（3.5日）、30分を超える遅延は2.5％（0.5日）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>事業者</th>
                  <th className={th}>路線</th>
                  <th className={th}>集計の時間帯</th>
                  <th className={th}>発行日数（20日当たり）</th>
                  <th className={th}>うち10分以下</th>
                  <th className={th}>うち10分超〜30分以下</th>
                  <th className={th}>うち30分超</th>
                  <th className={th}>10分超が出た平日の割合（当サイト計算）</th>
                  <th className={th}>30分超が出た平日の割合（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                {lineRows.map((r) => (
                  <tr key={r.company + r.line}>
                    <td className={td}>{r.company}</td>
                    <td className={td}>{r.line}</td>
                    <td className={td}>{r.window}</td>
                    <td className={td}>{r.total.toFixed(1)}日</td>
                    <td className={td}>{r.u10.toFixed(1)}日</td>
                    <td className={td}>{r.m30.toFixed(1)}日</td>
                    <td className={td}>{r.o30.toFixed(1)}日</td>
                    <td className={td}>{r.over10Pct.toFixed(1)}％</td>
                    <td className={td}>{r.over30Pct.toFixed(1)}％</td>
                  </tr>
                ))}
                <tr className="bg-slate-50">
                  <td className={td}>—</td>
                  <td className={td}>対象路線平均</td>
                  <td className={td}>—</td>
                  <td className={td}>10.0日</td>
                  <td className={td}>6.3日</td>
                  <td className={td}>3.0日</td>
                  <td className={td}>0.5日</td>
                  <td className={td}>17.5％</td>
                  <td className={td}>2.5％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：国土交通省「東京圏の鉄道路線の遅延『見える化』（令和6年度）」資料1-1「東京圏（対象路線46路線の路線別）における1ヶ月（平日20日間）当たりの遅延証明書発行日数状況（令和6年度）」。発行日数の4列は同資料の数値です。割合の2列は当サイト計算で、「10分超が出た平日の割合」＝（10分超〜30分以下の日数＋30分超の日数）÷20×100、「30分超が出た平日の割合」＝30分超の日数÷20×100（小数第2位を四捨五入）です。集計の時間帯は同資料の「発行時間帯（発行条件）」欄の値です。同資料は、遅延証明書の発行条件が事業者ごとに異なること、一部事業者の発行基準が前回調査から変更されていることを注記しており、事業者間の数値の比較には限界があります。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトの計算では、10分を超える遅延が出た平日の割合が高い路線は、埼京線・川越線（70.5％）、東海道線（70.0％）、横須賀線・総武快速線（59.0％）、中央快速線・中央本線と宇都宮線・高崎線（いずれも49.5％）でした。30分を超える遅延の割合も、埼京線・川越線（14.0％）、中央快速線・中央本線と横須賀線・総武快速線（いずれも10.0％）、宇都宮線・高崎線（9.5％）の順に高くなっています。一方、相鉄本線は遅延証明書の発行日数が13.8日と多いものの、その大半（13.3日）は10分以下で、10分を超える遅延が出た平日は3.0％でした。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            この割合は、路線全体で最も大きく遅れた時間にもとづく数値であり、特定の列車に乗った人がその時間だけ遅れる確率を示すものではありません。また、集計は朝の時間帯に限られ、昼や夕方の面接についての数値ではありません。ご自身の経路の遅延の起きやすさを把握する目安としてご利用ください。
          </p>
        </section>

        <section id="cause" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">遅延の原因（国土交通省の集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ資料の資料2は、10分未満の小規模な遅延（令和6年11月の平日20日間の延べ349件）と、30分以上の大規模な遅延（令和6年度の平日1年間の延べ309件）について、原因の割合を示しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>原因</th>
                  <th className={th}>小規模な遅延（10分未満）</th>
                  <th className={th}>大規模な遅延（30分以上）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={td}>旅客関係（乗降時間超過、急病人、ドア再開閉、線路内立入りなど）</td><td className={td}>63.9％</td><td className={td}>55.0％</td></tr>
                <tr><td className={td}>他社・他線区影響</td><td className={td}>23.2％</td><td className={td}>20.4％</td></tr>
                <tr><td className={td}>部外要因 計</td><td className={td}>約88％</td><td className={td}>約89％</td></tr>
                <tr><td className={td}>部内要因 計（鉄道係員・車両・土木電気施設など）</td><td className={td}>約11％</td><td className={td}>約9％</td></tr>
                <tr><td className={td}>災害による要因 計</td><td className={td}>約1％</td><td className={td}>約2％</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：国土交通省「東京圏の鉄道路線の遅延『見える化』（令和6年度）」資料2「東京圏における遅延の原因について」。部外要因には、表に示した2項目のほか運行妨害等とその他が含まれます。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            国土交通省は、小規模な遅延・大規模な遅延とも約9割が部外要因で、原因別では旅客関係が半数以上を占め、次いで他社・他線区の影響が約20％であるとまとめています。直通運転をしている路線では、乗り入れ先の路線で起きた遅れが波及することもあります。
          </p>
        </section>

        <section id="prepare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">遅延に備えた当日の準備</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上の計算のとおり、路線によっては朝に10分を超える遅延が平日の半数以上で起きています。当サイトでは、面接の当日に次の準備をしておくことをおすすめしています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>利用する路線の運行情報と、別の路線を使う経路（代替経路）を前日までに確認しておく</li>
            <li>上の表で10分超・30分超の割合が高い路線を使う場合は、その割合を目安に出発時刻を早める</li>
            <li>採用担当者の電話番号とメールアドレスを、すぐに発信できる状態にしておく（案内メールを手元に表示できるようにする）</li>
            <li>利用する鉄道会社の遅延証明書のページを確認し、時間帯の区切りと掲載期間を把握しておく</li>
            <li>オンライン面接の場合は、開始前に接続テストを済ませる（詳しくは<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link>）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            日程の変更により再度出向くことになった場合の交通費の扱いは、企業の規程によります。企業が負担する義務の有無や、ハローワークの紹介で遠方の面接を受ける場合の広域求職活動費は、<Link href="/knowledge/interview-transportation-cost/" className="text-blue-600 hover:underline">面接の交通費は出る？</Link>でご説明しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>面接の交通費の扱い：<Link href="/knowledge/interview-transportation-cost/" className="text-blue-600 hover:underline">面接の交通費は出る？</Link></li>
            <li>オンライン面接の環境と備え：<Link href="/knowledge/web-interview/" className="text-blue-600 hover:underline">Web面接の対策</Link></li>
            <li>転職エージェントの利用の流れ：<Link href="/knowledge/agent-first-meeting/" className="text-blue-600 hover:underline">転職エージェント初回面談の準備と流れ</Link></li>
            <li>面接の終盤の質問の準備：<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月14日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>国土交通省 報道発表資料「東京圏の鉄道路線の遅延『見える化』（令和６年度）」（令和8年4月10日）：<a href="https://www.mlit.go.jp/report/press/tetsudo01_hh_000247.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/tetsudo01_hh_000247.html</a></li>
            <li>国土交通省「東京圏の鉄道路線の遅延『見える化』（令和6年度）」（PDF）：<a href="https://www.mlit.go.jp/report/press/content/001995846.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mlit.go.jp/report/press/content/001995846.pdf</a></li>
            <li>JR東日本「遅延証明書」：<a href="https://traininfo.jreast.co.jp/delay_certificate/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://traininfo.jreast.co.jp/delay_certificate/</a></li>
            <li>東京メトロ「遅延証明書」：<a href="https://www.tokyometro.jp/delay/list/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tokyometro.jp/delay/list/index.html</a></li>
            <li>東京メトロ 遅延証明書の履歴（東西線の例）：<a href="https://www.tokyometro.jp/delay/history/tozai.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tokyometro.jp/delay/history/tozai.html</a></li>
            <li>東京メトロ「遅延証明書配布方法の変更（原則紙発行の廃止）について」（2026年3月24日、PDF）：<a href="https://www.tokyometro.jp/delay/pdf/info_20260113.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tokyometro.jp/delay/pdf/info_20260113.pdf</a></li>
            <li>東京都交通局「遅延証明書」（Internet Archive 2026年11月26日保存版で確認）：<a href="https://www.kotsu.metro.tokyo.jp/subway/schedule/delay.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.kotsu.metro.tokyo.jp/subway/schedule/delay.html</a></li>
            <li>東急電鉄「遅延証明書」：<a href="https://www.tokyu.co.jp/railway/delay/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tokyu.co.jp/railway/delay/</a></li>
            <li>東武鉄道「遅延証明書」：<a href="https://www.tobu.co.jp/railway/useful/delay/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.tobu.co.jp/railway/useful/delay/</a></li>
            <li>西武鉄道「遅延証明書」：<a href="https://www.seiburailway.jp/railway/delay/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.seiburailway.jp/railway/delay/</a></li>
            <li>京王電鉄「遅延証明書」：<a href="https://www.keio.co.jp/train/delay/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.keio.co.jp/train/delay/</a></li>
            <li>小田急電鉄「遅延証明書発行」：<a href="https://certificate.odakyu-rt.jp/delay/station_hp/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://certificate.odakyu-rt.jp/delay/station_hp/</a></li>
            <li>京急電鉄「京急線遅延証明書の発行」：<a href="https://delay.keikyu.co.jp/delay/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://delay.keikyu.co.jp/delay/</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "面接の交通費は出る？企業の負担・税金・広域求職活動費", href: "/knowledge/interview-transportation-cost/" },
              { name: "Web面接の対策｜Zoom・Teams・Meetの通信速度と環境を比較", href: "/knowledge/web-interview/" },
              { name: "転職エージェント初回面談の準備と流れ", href: "/knowledge/agent-first-meeting/" },
              { name: "面接の逆質問【エンジニア向け例文集・避けるべき質問】", href: "/knowledge/reverse-questions/" },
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
